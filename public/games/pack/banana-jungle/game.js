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
function d(b,j,y){
if(y===c&&1===b.nodeType)if(y="data-"+j.replace(sc,"-$1").toLowerCase(),y=b.getAttribute(y),"string"==typeof y){
try{
y="true"===y?!0:"false"===y?!1:"null"===y?null:+y+""===y?+y:tc.test(y)?f.parseJSON(y):y
}catch(I){

}f.data(b,j,y)
}else y=c;
return y
}function e(b){
for(var j in b)if(!("data"===j&&f.isEmptyObject(b[j]))&&"toJSON"!==j)return!1;
return!0
}function g(){
return!1
}function m(){
return!0
}function n(b){
return!b||!b.parentNode||11===b.parentNode.nodeType
}function x(b,
j){
do b=b[j];
while(b&&1!==b.nodeType);
return b
}function q(b,j,c){
j=j||0;
if(f.isFunction(j))return f.grep(b,function(b,v){
return!!j.call(b,v,b)===c
});
if(j.nodeType)return f.grep(b,function(b){
return b===j===c
});
if("string"==typeof j){
var I=f.grep(b,function(b){
return 1===b.nodeType
});
if(uc.test(j))return f.filter(j,I,!c);
j=f.filter(j,I)
}return f.grep(b,function(b){
return 0<=f.inArray(b,j)===c
})
}function t(b){
var j=wb.split("|");
b=b.createDocumentFragment();
if(b.createElement)for(;
j.length;
)b.createElement(j.pop());

return b
}function s(b,j){
if(1===j.nodeType&&f.hasData(b)){
var c,I,d;
I=f._data(b);
var l=f._data(j,I),u=I.events;
if(u)for(c in delete l.handle,l.events={

},u){
I=0;
for(d=u[c].length;
I<d;
I++)f.event.add(j,c,u[c][I])
}l.data&&(l.data=f.extend({

},l.data))
}
}function l(b,j){
var c;
1===j.nodeType&&(j.clearAttributes&&j.clearAttributes(),j.mergeAttributes&&j.mergeAttributes(b),c=j.nodeName.toLowerCase(),"object"===c?(j.parentNode&&(j.outerHTML=b.outerHTML),f.support.html5Clone&&b.innerHTML&&!f.trim(j.innerHTML)&&
(j.innerHTML=b.innerHTML)):"input"===c&&xb.test(b.type)?(j.defaultChecked=j.checked=b.checked,j.value!==b.value&&(j.value=b.value)):"option"===c?j.selected=b.defaultSelected:"input"===c||"textarea"===c?j.defaultValue=b.defaultValue:"script"===c&&j.text!==b.text&&(j.text=b.text),j.removeAttribute(f.expando))
}function p(b){
return"undefined"!=typeof b.getElementsByTagName?b.getElementsByTagName("*"):"undefined"!=typeof b.querySelectorAll?b.querySelectorAll("*"):[]
}function r(b){
xb.test(b.type)&&(b.defaultChecked=
b.checked)
}function z(b,j){
if(j in b)return j;
for(var c=j.charAt(0).toUpperCase()+j.slice(1),f=j,d=yb.length;
d--;
)if(j=yb[d]+c,j in b)return j;
return f
}function H(b,j){
return b=j||b,"none"===f.css(b,"display")||!f.contains(b.ownerDocument,b)
}function C(b,j){
for(var c,I,d=[],l=0,u=b.length;
l<u;
l++)c=b[l],c.style&&(d[l]=f._data(c,"olddisplay"),j?(!d[l]&&"none"===c.style.display&&(c.style.display=""),""===c.style.display&&H(c)&&(d[l]=f._data(c,"olddisplay",O(c.nodeName)))):(I=P(c,"display"),!d[l]&&"none"!==
I&&f._data(c,"olddisplay",I)));
for(l=0;
l<u;
l++)if(c=b[l],c.style&&(!j||"none"===c.style.display||""===c.style.display))c.style.display=j?d[l]||"":"none";
return b
}function B(b,j,c){
return(b=vc.exec(j))?Math.max(0,b[1]-(c||0))+(b[2]||"px"):j
}function Xa(b,j,c,I){
j=c===(I?"border":"content")?4:"width"===j?1:0;
for(var d=0;
4>j;
j+=2)"margin"===c&&(d+=f.css(b,c+ea[j],!0)),I?("content"===c&&(d-=parseFloat(P(b,"padding"+ea[j]))||0),"margin"!==c&&(d-=parseFloat(P(b,"border"+ea[j]+"Width"))||0)):(d+=parseFloat(P(b,
"padding"+ea[j]))||0,"padding"!==c&&(d+=parseFloat(P(b,"border"+ea[j]+"Width"))||0));
return d
}function E(b,j,c){
var d="width"===j?b.offsetWidth:b.offsetHeight,W=!0,l=f.support.boxSizing&&"border-box"===f.css(b,"boxSizing");
if(0>=d||null==d){
d=P(b,j);
if(0>d||null==d)d=b.style[j];
if(ya.test(d))return d;
W=l&&(f.support.boxSizingReliable||d===b.style[j]);
d=parseFloat(d)||0
}return d+Xa(b,j,c||(l?"border":"content"),W)+"px"
}function O(b){
if(Ya[b])return Ya[b];
var j=f("<"+b+">").appendTo(A.body),c=j.css("display");

j.remove();
if("none"===c||""===c){
la=A.body.appendChild(la||f.extend(A.createElement("iframe"),{
frameBorder:0,width:0,height:0
}));
if(!ma||!la.createElement)ma=(la.contentWindow||la.contentDocument).document,ma.write("<!doctype html><html><body>"),ma.close();
j=ma.body.appendChild(ma.createElement(b));
c=P(j,"display");
A.body.removeChild(la)
}return Ya[b]=c,c
}function L(b,j,c,d){
var W;
if(f.isArray(j))f.each(j,function(j,f){
c||wc.test(b)?d(b,f):L(b+"["+("object"==typeof f?j:"")+"]",f,c,d)
});
else if(!c&&
"object"===f.type(j))for(W in j)L(b+"["+W+"]",j[W],c,d);
else d(b,j)
}function za(b){
return function(j,c){
"string"!=typeof j&&(c=j,j="*");
var d,W,l=j.toLowerCase().split(fa),u=0,e=l.length;
if(f.isFunction(c))for(;
u<e;
u++)d=l[u],(W=/^\+/.test(d))&&(d=d.substr(1)||"*"),d=b[d]=b[d]||[],d[W?"unshift":"push"](c)
}
}function na(b,j,y,f,d,l){
d=d||j.dataTypes[0];
l=l||{

};
l[d]=!0;
var u;
d=b[d];
for(var e=0,g=d?d.length:0,m=b===Za;
e<g&&(m||!u);
e++)u=d[e](j,y,f),"string"==typeof u&&(!m||l[u]?u=c:(j.dataTypes.unshift(u),
u=na(b,j,y,f,u,l)));
return(m||!u)&&!l["*"]&&(u=na(b,j,y,f,"*",l)),u
}function sa(b,j){
var y,d,l=f.ajaxSettings.flatOptions||{

};
for(y in j)j[y]!==c&&((l[y]?b:d||(d={

}))[y]=j[y]);
d&&f.extend(!0,b,d)
}function zb(){
try{
return new b.XMLHttpRequest
}catch(v){

}
}function Ab(){
return setTimeout(function(){
Aa=c
},0),Aa=f.now()
}function Bb(b,j,c){
var d,l=0,e=Ba.length,u=f.Deferred().always(function(){
delete g.elem
}),g=function(){
for(var j=Aa||Ab(),j=Math.max(0,m.startTime+m.duration-j),c=1-(j/m.duration||0),y=
0,f=m.tweens.length;
y<f;
y++)m.tweens[y].run(c);
return u.notifyWith(b,[m,c,j]),1>c&&f?j:(u.resolveWith(b,[m]),!1)
},m=u.promise({
elem:b,props:f.extend({

},j),opts:f.extend(!0,{
specialEasing:{

}
},c),originalProperties:j,originalOptions:c,startTime:Aa||Ab(),duration:c.duration,tweens:[],createTween:function(j,c){
var y=f.Tween(b,m.opts,j,c,m.opts.specialEasing[j]||m.opts.easing);
return m.tweens.push(y),y
},stop:function(j){
for(var c=0,y=j?m.tweens.length:0;
c<y;
c++)m.tweens[c].run(1);
return j?u.resolveWith(b,
[m,j]):u.rejectWith(b,[m,j]),this
}
});
j=m.props;
c=m.opts.specialEasing;
var p,r,n,q;
for(d in j)if(p=f.camelCase(d),r=c[p],n=j[d],f.isArray(n)&&(r=n[1],n=j[d]=n[0]),d!==p&&(j[p]=n,delete j[d]),(q=f.cssHooks[p])&&"expand"in q)for(d in n=q.expand(n),delete j[p],n)d in j||(j[d]=n[d],c[d]=r);
else c[p]=r;
for(;
l<e;
l++)if(d=Ba[l].call(m,b,j,m.opts))return d;
var t=m;
f.each(j,function(b,v){
for(var j=(ta[b]||[]).concat(ta["*"]),c=0,y=j.length;
c<y&&!j[c].call(t,b,v);
c++);

});
return f.isFunction(m.opts.start)&&m.opts.start.call(b,
m),f.fx.timer(f.extend(g,{
anim:m,queue:m.opts.queue,elem:b
})),m.progress(m.opts.progress).done(m.opts.done,m.opts.complete).fail(m.opts.fail).always(m.opts.always)
}function R(b,j,c,f,d){
return new R.prototype.init(b,j,c,f,d)
}function Ca(b,j){
var c,f={
height:b
},d=0;
for(j=j?1:0;
4>d;
d+=2-j)c=ea[d],f["margin"+c]=f["padding"+c]=b;
return j&&(f.opacity=f.width=b),f
}function Cb(b){
return f.isWindow(b)?b:9===b.nodeType?b.defaultView||b.parentWindow:!1
}var Db,Da,A=b.document,yc=b.location,zc=b.navigator,Ac=
b.jQuery,Bc=b.$,Eb=Array.prototype.push,aa=Array.prototype.slice,Fb=Array.prototype.indexOf,Cc=Object.prototype.toString,$a=Object.prototype.hasOwnProperty,ab=String.prototype.trim,f=function(b,j){
return new f.fn.init(b,j,Db)
},Ea=/[\-+]?(?:\d*\.|)\d+(?:[eE][\-+]?\d+|)/.source,Dc=/\S/,fa=/\s+/,Ec=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,Fc=/^(?:[^#<]*(<[\w\W]+>)[^>]*$|#([\w\-]*)$)/,Gb=/^<(\w+)\s*\/?>(?:<\/\1>|)$/,Gc=/^[\],:{

}\s]*$/,Hc=/(?:^|:|,)(?:\s*\[)+/g,Ic=/\\(?:["\\\/bfnrt]|u[\da-fA-F]{
4
})/g,Jc=/"[^"\\\r\n]*"|true|false|null|-?(?:\d\d*\.|)\d+(?:[eE][\-+]?\d+|)/g,
Kc=/^-ms-/,Lc=/-([\da-z])/gi,Mc=function(b,j){
return(j+"").toUpperCase()
},Fa=function(){
A.addEventListener?(A.removeEventListener("DOMContentLoaded",Fa,!1),f.ready()):"complete"===A.readyState&&(A.detachEvent("onreadystatechange",Fa),f.ready())
},Hb={

};
f.fn=f.prototype={
constructor:f,init:function(b,j,y){
var d,l;
if(!b)return this;
if(b.nodeType)return this.context=this[0]=b,this.length=1,this;
if("string"==typeof b){
"<"===b.charAt(0)&&">"===b.charAt(b.length-1)&&3<=b.length?d=[null,b,null]:d=Fc.exec(b);

if(d&&(d[1]||!j)){
if(d[1])return j=j instanceof f?j[0]:j,l=j&&j.nodeType?j.ownerDocument||j:A,b=f.parseHTML(d[1],l,!0),Gb.test(d[1])&&f.isPlainObject(j)&&this.attr.call(b,j,!0),f.merge(this,b);
if((j=A.getElementById(d[2]))&&j.parentNode){
if(j.id!==d[2])return y.find(b);
this.length=1;
this[0]=j
}return this.context=A,this.selector=b,this
}return!j||j.jquery?(j||y).find(b):this.constructor(j).find(b)
}return f.isFunction(b)?y.ready(b):(b.selector!==c&&(this.selector=b.selector,this.context=b.context),f.makeArray(b,
this))
},selector:"",jquery:"1.8.2",length:0,size:function(){
return this.length
},toArray:function(){
return aa.call(this)
},get:function(b){
return null==b?this.toArray():0>b?this[this.length+b]:this[b]
},pushStack:function(b,j,c){
b=f.merge(this.constructor(),b);
return b.prevObject=this,b.context=this.context,"find"===j?b.selector=this.selector+(this.selector?" ":"")+c:j&&(b.selector=this.selector+"."+j+"("+c+")"),b
},each:function(b,j){
return f.each(this,b,j)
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
return this.pushStack(f.map(this,function(j,c){
return b.call(j,c,j)
}))
},end:function(){
return this.prevObject||this.constructor(null)
},push:Eb,sort:[].sort,splice:[].splice
};
f.fn.init.prototype=f.fn;
f.extend=f.fn.extend=function(){
var b,
j,y,d,l,e,u=arguments[0]||{

},g=1,m=arguments.length,p=!1;
"boolean"==typeof u&&(p=u,u=arguments[1]||{

},g=2);
"object"!=typeof u&&!f.isFunction(u)&&(u={

});
for(m===g&&(u=this,--g);
g<m;
g++)if(null!=(b=arguments[g]))for(j in b)y=u[j],d=b[j],u!==d&&(p&&d&&(f.isPlainObject(d)||(l=f.isArray(d)))?(l?(l=!1,e=y&&f.isArray(y)?y:[]):e=y&&f.isPlainObject(y)?y:{

},u[j]=f.extend(p,e,d)):d!==c&&(u[j]=d));
return u
};
f.extend({
noConflict:function(v){
return b.$===f&&(b.$=Bc),v&&b.jQuery===f&&(b.jQuery=Ac),f
},isReady:!1,
readyWait:1,holdReady:function(b){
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
return!isNaN(parseFloat(b))&&isFinite(b)
},
type:function(b){
return null==b?String(b):Hb[Cc.call(b)]||"object"
},isPlainObject:function(b){
if(!b||"object"!==f.type(b)||b.nodeType||f.isWindow(b))return!1;
try{
if(b.constructor&&!$a.call(b,"constructor")&&!$a.call(b.constructor.prototype,"isPrototypeOf"))return!1
}catch(j){
return!1
}for(var y in b);
return y===c||$a.call(b,y)
},isEmptyObject:function(b){
for(var j in b)return!1;
return!0
},error:function(b){
throw Error(b);

},parseHTML:function(b,j,c){
var d;
return!b||"string"!=typeof b?null:("boolean"==
typeof j&&(c=j,j=0),j=j||A,(d=Gb.exec(b))?[j.createElement(d[1])]:(d=f.buildFragment([b],j,c?null:[]),f.merge([],(d.cacheable?f.clone(d.fragment):d.fragment).childNodes)))
},parseJSON:function(v){
if(!v||"string"!=typeof v)return null;
v=f.trim(v);
if(b.JSON&&b.JSON.parse)return b.JSON.parse(v);
if(Gc.test(v.replace(Ic,"@").replace(Jc,"]").replace(Hc,"")))return(new Function("return "+v))();
f.error("Invalid JSON: "+v)
},parseXML:function(v){
var j,y;
if(!v||"string"!=typeof v)return null;
try{
b.DOMParser?
(y=new DOMParser,j=y.parseFromString(v,"text/xml")):(j=new ActiveXObject("Microsoft.XMLDOM"),j.async="false",j.loadXML(v))
}catch(d){
j=c
}return(!j||!j.documentElement||j.getElementsByTagName("parsererror").length)&&f.error("Invalid XML: "+v),j
},noop:function(){

},globalEval:function(v){
v&&Dc.test(v)&&(b.execScript||function(v){
b.eval.call(b,v)
})(v)
},camelCase:function(b){
return b.replace(Kc,"ms-").replace(Lc,Mc)
},nodeName:function(b,j){
return b.nodeName&&b.nodeName.toLowerCase()===j.toLowerCase()
},
each:function(b,j,y){
var d,l=0,e=b.length,u=e===c||f.isFunction(b);
if(y)if(u)for(d in b){
if(!1===j.apply(b[d],y))break
}else for(;
l<e&&!1!==j.apply(b[l++],y);
);
else if(u)for(d in b){
if(!1===j.call(b[d],d,b[d]))break
}else for(;
l<e&&!1!==j.call(b[l],l,b[l++]);
);
return b
},trim:ab&&!ab.call("\ufeff\u00a0")?function(b){
return null==b?"":ab.call(b)
}:function(b){
return null==b?"":(b+"").replace(Ec,"")
},makeArray:function(b,j){
var c,d=j||[];
return null!=b&&(c=f.type(b),null==b.length||"string"===c||"function"===
c||"regexp"===c||f.isWindow(b)?Eb.call(d,b):f.merge(d,b)),d
},inArray:function(b,j,c){
var f;
if(j){
if(Fb)return Fb.call(j,b,c);
f=j.length;
for(c=c?0>c?Math.max(0,f+c):c:0;
c<f;
c++)if(c in j&&j[c]===b)return c
}return-1
},merge:function(b,j){
var y=j.length,f=b.length,d=0;
if("number"==typeof y)for(;
d<y;
d++)b[f++]=j[d];
else for(;
j[d]!==c;
)b[f++]=j[d++];
return b.length=f,b
},grep:function(b,j,c){
var f,d=[],l=0,u=b.length;
for(c=!!c;
l<u;
l++)f=!!j(b[l],l),c!==f&&d.push(b[l]);
return d
},map:function(b,j,y){
var d,
l,e=[],u=0,g=b.length;
if(b instanceof f||g!==c&&"number"==typeof g&&(0<g&&b[0]&&b[g-1]||0===g||f.isArray(b)))for(;
u<g;
u++)d=j(b[u],u,y),null!=d&&(e[e.length]=d);
else for(l in b)d=j(b[l],l,y),null!=d&&(e[e.length]=d);
return e.concat.apply([],e)
},guid:1,proxy:function(b,j){
var y,d,l;
return"string"==typeof j&&(y=b[j],j=b,b=y),f.isFunction(b)?(d=aa.call(arguments,2),l=function(){
return b.apply(j,d.concat(aa.call(arguments)))
},l.guid=b.guid=b.guid||f.guid++,l):c
},access:function(b,j,d,I,l,e,u){
var g,m=
null==d,p=0,r=b.length;
if(d&&"object"==typeof d){
for(p in d)f.access(b,j,p,d[p],1,e,I);
l=1
}else if(I!==c){
g=u===c&&f.isFunction(I);
m&&(g?(g=j,j=function(b,v,j){
return g.call(f(b),j)
}):(j.call(b,I),j=null));
if(j)for(;
p<r;
p++)j(b[p],d,g?I.call(b[p],p,j(b[p],d)):I,u);
l=1
}return l?b:m?j.call(b):r?j(b[0],d):e
},now:function(){
return(new Date).getTime()
}
});
f.ready.promise=function(v){
if(!Da)if(Da=f.Deferred(),"complete"===A.readyState)setTimeout(f.ready,1);
else if(A.addEventListener)A.addEventListener("DOMContentLoaded",
Fa,!1),b.addEventListener("load",f.ready,!1);
else{
A.attachEvent("onreadystatechange",Fa);
b.attachEvent("onload",f.ready);
var j=!1;
try{
j=null==b.frameElement&&A.documentElement
}catch(c){

}j&&j.doScroll&&function W(){
if(!f.isReady){
try{
j.doScroll("left")
}catch(b){
return setTimeout(W,50)
}f.ready()
}
}()
}return Da.promise(v)
};
f.each("Boolean Number String Function Array Date RegExp Object".split(" "),function(b,j){
Hb["[object "+j+"]"]=j.toLowerCase()
});
Db=f(A);
var Ib={

};
f.Callbacks=function(b){
var j;
if("string"==
typeof b){
if(!(j=Ib[b])){
j=b;
var d=Ib[j]={

};
j=(f.each(j.split(fa),function(b,v){
d[v]=!0
}),d)
}
}else j=f.extend({

},b);
b=j;
var I,l,e,u,g,m,p=[],r=!b.once&&[],n=function(j){
I=b.memory&&j;
l=!0;
m=u||0;
u=0;
g=p.length;
for(e=!0;
p&&m<g;
m++)if(!1===p[m].apply(j[0],j[1])&&b.stopOnFalse){
I=!1;
break
}e=!1;
p&&(r?r.length&&n(r.shift()):I?p=[]:q.disable())
},q={
add:function(){
if(p){
var j=p.length;
(function xc(j){
f.each(j,function(j,c){
var d=f.type(c);
"function"===d&&(!b.unique||!q.has(c))?p.push(c):c&&c.length&&"string"!==
d&&xc(c)
})
})(arguments);
e?g=p.length:I&&(u=j,n(I))
}return this
},remove:function(){
return p&&f.each(arguments,function(b,v){
for(var j;
-1<(j=f.inArray(v,p,j));
)p.splice(j,1),e&&(j<=g&&g--,j<=m&&m--)
}),this
},has:function(b){
return-1<f.inArray(b,p)
},empty:function(){
return p=[],this
},disable:function(){
return p=r=I=c,this
},disabled:function(){
return!p
},lock:function(){
return r=c,I||q.disable(),this
},locked:function(){
return!r
},fireWith:function(b,v){
return v=v||[],v=[b,v.slice?v.slice():v],p&&(!l||r)&&
(e?r.push(v):n(v)),this
},fire:function(){
return q.fireWith(this,arguments),this
},fired:function(){
return!!l
}
};
return q
};
f.extend({
Deferred:function(b){
var j=[["resolve","done",f.Callbacks("once memory"),"resolved"],["reject","fail",f.Callbacks("once memory"),"rejected"],["notify","progress",f.Callbacks("memory")]],c="pending",d={
state:function(){
return c
},always:function(){
return l.done(arguments).fail(arguments),this
},then:function(){
var b=arguments;
return f.Deferred(function(v){
f.each(j,function(j,
c){
var d=c[0],y=b[j];
l[c[1]](f.isFunction(y)?function(){
var b=y.apply(this,arguments);
b&&f.isFunction(b.promise)?b.promise().done(v.resolve).fail(v.reject).progress(v.notify):v[d+"With"](this===l?v:this,[b])
}:v[d])
});
b=null
}).promise()
},promise:function(b){
return null!=b?f.extend(b,d):d
}
},l={

};
return d.pipe=d.then,f.each(j,function(b,v){
var f=v[2],e=v[3];
d[v[1]]=f.add;
e&&f.add(function(){
c=e
},j[b^1][2].disable,j[2][2].lock);
l[v[0]]=f.fire;
l[v[0]+"With"]=f.fireWith
}),d.promise(l),b&&b.call(l,l),l
},
when:function(b){
var j=0,c=aa.call(arguments),d=c.length,l=1!==d||b&&f.isFunction(b.promise)?d:0,e=1===l?b:f.Deferred(),u=function(b,v,j){
return function(c){
v[b]=this;
j[b]=1<arguments.length?aa.call(arguments):c;
j===g?e.notifyWith(v,j):--l||e.resolveWith(v,j)
}
},g,m,p;
if(1<d){
g=Array(d);
m=Array(d);
for(p=Array(d);
j<d;
j++)c[j]&&f.isFunction(c[j].promise)?c[j].promise().done(u(j,p,c)).fail(e.reject).progress(u(j,m,g)):--l
}return l||e.resolveWith(p,c),e.promise()
}
});
var Nc=f,bb,N,Ga,ga,Ha,Ia,S,ha,Ja,cb,
ua,Jb,J=A.createElement("div");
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
Ha=A.createElement("select");
Ia=Ha.appendChild(A.createElement("option"));
S=J.getElementsByTagName("input")[0];
N={
leadingWhitespace:3===J.firstChild.nodeType,tbody:!J.getElementsByTagName("tbody").length,htmlSerialize:!!J.getElementsByTagName("link").length,
style:/top/.test(ga.getAttribute("style")),hrefNormalized:"/a"===ga.getAttribute("href"),opacity:/^0.5/.test(ga.style.opacity),cssFloat:!!ga.style.cssFloat,checkOn:"on"===S.value,optSelected:Ia.selected,getSetAttribute:"t"!==J.className,enctype:!!A.createElement("form").enctype,html5Clone:"<:nav></:nav>"!==A.createElement("nav").cloneNode(!0).outerHTML,boxModel:"CSS1Compat"===A.compatMode,submitBubbles:!0,changeBubbles:!0,focusinBubbles:!1,deleteExpando:!0,noCloneEvent:!0,inlineBlockNeedsLayout:!1,
shrinkWrapBlocks:!1,reliableMarginRight:!0,boxSizingReliable:!0,pixelPosition:!1
};
S.checked=!0;
N.noCloneChecked=S.cloneNode(!0).checked;
Ha.disabled=!0;
N.optDisabled=!Ia.disabled;
try{
delete J.test
}catch(Pd){
N.deleteExpando=!1
}!J.addEventListener&&J.attachEvent&&J.fireEvent&&(J.attachEvent("onclick",Jb=function(){
N.noCloneEvent=!1
}),J.cloneNode(!0).fireEvent("onclick"),J.detachEvent("onclick",Jb));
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
if(J.attachEvent)for(cb in{
submit:!0,change:!0,focusin:!0
})Ja="on"+cb,(ua=Ja in J)||(J.setAttribute(Ja,"return;
"),ua="function"==typeof J[Ja]),N[cb+"Bubbles"]=ua;
bb=(f(function(){
var v,j,c,d,f=A.getElementsByTagName("body")[0];
f&&(v=A.createElement("div"),v.style.cssText=
"visibility:hidden;
border:0;
width:0;
height:0;
position:static;
top:0;
margin-top:1px",f.insertBefore(v,f.firstChild),j=A.createElement("div"),v.appendChild(j),j.innerHTML="<table><tr><td></td><td>t</td></tr></table>",c=j.getElementsByTagName("td"),c[0].style.cssText="padding:0;
margin:0;
border:0;
display:none",ua=0===c[0].offsetHeight,c[0].style.display="",c[1].style.display="none",N.reliableHiddenOffsets=ua&&0===c[0].offsetHeight,j.innerHTML="",j.style.cssText="box-sizing:border-box;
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
N.boxSizing=4===j.offsetWidth,N.doesNotIncludeMarginInBodyOffset=1!==f.offsetTop,b.getComputedStyle&&(N.pixelPosition="1%"!==(b.getComputedStyle(j,null)||{

}).top,N.boxSizingReliable="4px"===(b.getComputedStyle(j,null)||{
width:"4px"
}).width,d=A.createElement("div"),d.style.cssText=j.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
",d.style.marginRight=d.style.width="0",j.style.width="1px",j.appendChild(d),N.reliableMarginRight=!parseFloat((b.getComputedStyle(d,null)||{

}).marginRight)),
"undefined"!=typeof j.style.zoom&&(j.innerHTML="",j.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
width:1px;
padding:1px;
display:inline;
zoom:1",N.inlineBlockNeedsLayout=3===j.offsetWidth,j.style.display="block",j.style.overflow="visible",j.innerHTML="<div></div>",j.firstChild.style.width="5px",N.shrinkWrapBlocks=3!==j.offsetWidth,v.style.zoom=1),f.removeChild(v))
}),ha.removeChild(J),Ga=ga=Ha=Ia=S=ha=J=null,N)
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
},data:function(b,j,d,l){
if(f.acceptData(b)){
var e,M,u=f.expando,g="string"==typeof j,m=b.nodeType,p=m?f.cache:b,r=m?b[u]:b[u]&&u;
if(r&&p[r]&&(l||p[r].data)||!(g&&d===c)){
r||(m?b[u]=r=f.deletedIds.pop()||f.guid++:r=u);
p[r]||(p[r]={

},
m||(p[r].toJSON=f.noop));
if("object"==typeof j||"function"==typeof j)l?p[r]=f.extend(p[r],j):p[r].data=f.extend(p[r].data,j);
return e=p[r],l||(e.data||(e.data={

}),e=e.data),d!==c&&(e[f.camelCase(j)]=d),g?(M=e[j],null==M&&(M=e[f.camelCase(j)])):M=e,M
}
}
},removeData:function(b,j,c){
if(f.acceptData(b)){
var d,l,g,u=b.nodeType,m=u?f.cache:b,p=u?b[f.expando]:f.expando;
if(m[p]){
if(j&&(d=c?m[p]:m[p].data)){
f.isArray(j)||(j in d?j=[j]:(j=f.camelCase(j),j in d?j=[j]:j=j.split(" ")));
l=0;
for(g=j.length;
l<g;
l++)delete d[j[l]];

if(!(c?e:f.isEmptyObject)(d))return
}if(c||!(delete m[p].data,!e(m[p])))u?f.cleanData([b],!0):f.support.deleteExpando||m!=m.window?delete m[p]:m[p]=null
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
var y,l,e,g,u,m=this[0],p=0,r=null;
if(b===c){
if(this.length&&(r=f.data(m),1===m.nodeType&&!f._data(m,"parsedAttrs"))){
e=m.attributes;
for(u=e.length;
p<
u;
p++)g=e[p].name,g.indexOf("data-")||(g=f.camelCase(g.substring(5)),d(m,g,r[g]));
f._data(m,"parsedAttrs",!0)
}return r
}return"object"==typeof b?this.each(function(){
f.data(this,b)
}):(y=b.split(".",2),y[1]=y[1]?"."+y[1]:"",l=y[1]+"!",f.access(this,function(j){
if(j===c)return r=this.triggerHandler("getData"+l,[y[0]]),r===c&&m&&(r=f.data(m,b),r=d(m,b,r)),r===c&&y[1]?this.data(y[0]):r;
y[1]=j;
this.each(function(){
var c=f(this);
c.triggerHandler("setData"+l,y);
f.data(this,b,j);
c.triggerHandler("changeData"+
l,y)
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
var c=f.queue(b,j),d=c.length,l=c.shift(),e=f._queueHooks(b,j),u=function(){
f.dequeue(b,j)
};
"inprogress"===l&&(l=c.shift(),d--);
l&&("fx"===j&&c.unshift("inprogress"),delete e.stop,l.call(b,u,e));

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
var d,l=1,e=f.Deferred(),g=this,u=this.length,m=function(){
--l||e.resolveWith(g,[g])
};
"string"!=typeof b&&(j=b,b=c);
for(b=b||"fx";
u--;
)(d=f._data(g[u],b+"queueHooks"))&&d.empty&&(l++,d.empty.add(m));
return m(),e.promise(j)
}
});
var ba,Kb,Lb,Mb=/[\t\r\n]/g,Oc=/\r/g,Pc=/^(?:button|input)$/i,
Qc=/^(?:button|input|object|select|textarea)$/i,Rc=/^a(?:rea|)$/i,Nb=/^(?:autofocus|autoplay|async|checked|controls|defer|disabled|hidden|loop|multiple|open|readonly|required|scoped|selected)$/i,Ob=f.support.getSetAttribute;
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
var j,c,d,l,e,u,g;
if(f.isFunction(b))return this.each(function(j){
f(this).addClass(b.call(this,j,this.className))
});
if(b&&"string"==typeof b){
j=b.split(fa);
c=0;
for(d=this.length;
c<d;
c++)if(l=this[c],1===l.nodeType)if(!l.className&&1===j.length)l.className=b;
else{
e=" "+l.className+" ";
u=0;
for(g=j.length;
u<g;
u++)0>e.indexOf(" "+j[u]+" ")&&(e+=j[u]+" ");
l.className=f.trim(e)
}
}return this
},removeClass:function(b){
var j,
d,l,e,g,u,m;
if(f.isFunction(b))return this.each(function(j){
f(this).removeClass(b.call(this,j,this.className))
});
if(b&&"string"==typeof b||b===c){
j=(b||"").split(fa);
u=0;
for(m=this.length;
u<m;
u++)if(l=this[u],1===l.nodeType&&l.className){
d=(" "+l.className+" ").replace(Mb," ");
e=0;
for(g=j.length;
e<g;
e++)for(;
0<=d.indexOf(" "+j[e]+" ");
)d=d.replace(" "+j[e]+" "," ");
l.className=b?f.trim(d):""
}
}return this
},toggleClass:function(b,j){
var c=typeof b,d="boolean"==typeof j;
return f.isFunction(b)?this.each(function(c){
f(this).toggleClass(b.call(this,
c,this.className,j),j)
}):this.each(function(){
if("string"===c)for(var l,e=0,u=f(this),g=j,m=b.split(fa);
l=m[e++];
)g=d?g:!u.hasClass(l),u[g?"addClass":"removeClass"](l);
else if("undefined"===c||"boolean"===c)this.className&&f._data(this,"__className__",this.className),this.className=this.className||!1===b?"":f._data(this,"__className__")||""
})
},hasClass:function(b){
b=" "+b+" ";
for(var j=0,c=this.length;
j<c;
j++)if(1===this[j].nodeType&&0<=(" "+this[j].className+" ").replace(Mb," ").indexOf(b))return!0;

return!1
},val:function(b){
var j,d,l,e=this[0];
if(arguments.length)return l=f.isFunction(b),this.each(function(d){
var y,e=f(this);
if(1===this.nodeType&&(l?y=b.call(this,d,e.val()):y=b,null==y?y="":"number"==typeof y?y+="":f.isArray(y)&&(y=f.map(y,function(b){
return null==b?"":b+""
})),j=f.valHooks[this.type]||f.valHooks[this.nodeName.toLowerCase()],!j||!("set"in j)||j.set(this,y,"value")===c))this.value=y
});
if(e)return j=f.valHooks[e.type]||f.valHooks[e.nodeName.toLowerCase()],j&&"get"in j&&(d=j.get(e,
"value"))!==c?d:(d=e.value,"string"==typeof d?d.replace(Oc,""):null==d?"":d)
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
var j,c,d=b.selectedIndex,l=[],e=b.options,u="select-one"===b.type;
if(0>d)return null;
b=u?d:0;
for(c=u?d+1:e.length;
b<c;
b++)if(j=e[b],j.selected&&(f.support.optDisabled?!j.disabled:null===j.getAttribute("disabled"))&&(!j.parentNode.disabled||!f.nodeName(j.parentNode,"optgroup"))){
j=f(j).val();

if(u)return j;
l.push(j)
}return u&&!l.length&&e.length?f(e[d]).val():l
},set:function(b,j){
var c=f.makeArray(j);
return f(b).find("option").each(function(){
this.selected=0<=f.inArray(f(this).val(),c)
}),c.length||(b.selectedIndex=-1),c
}
}
},attrFn:{

},attr:function(b,j,d,l){
var e,g,u=b.nodeType;
if(b&&!(3===u||8===u||2===u)){
if(l&&f.isFunction(f.fn[j]))return f(b)[j](d);
if("undefined"==typeof b.getAttribute)return f.prop(b,j,d);
(l=1!==u||!f.isXMLDoc(b))&&(j=j.toLowerCase(),g=f.attrHooks[j]||(Nb.test(j)?Kb:
ba));
if(d!==c){
if(null===d){
f.removeAttr(b,j);
return
}return g&&"set"in g&&l&&(e=g.set(b,d,j))!==c?e:(b.setAttribute(j,d+""),d)
}return g&&"get"in g&&l&&null!==(e=g.get(b,j))?e:(e=b.getAttribute(j),null===e?c:e)
}
},removeAttr:function(b,j){
var c,d,l,e,u=0;
if(j&&1===b.nodeType)for(d=j.split(fa);
u<d.length;
u++)(l=d[u])&&(c=f.propFix[l]||l,e=Nb.test(l),e||f.attr(b,l,""),b.removeAttribute(Ob?l:c),e&&c in b&&(b[c]=!1))
},attrHooks:{
type:{
set:function(b,j){
if(Pc.test(b.nodeName)&&b.parentNode)f.error("type property can't be changed");

else if(!f.support.radioValue&&"radio"===j&&f.nodeName(b,"input")){
var c=b.value;
return b.setAttribute("type",j),c&&(b.value=c),j
}
}
},value:{
get:function(b,j){
return ba&&f.nodeName(b,"button")?ba.get(b,j):j in b?b.value:null
},set:function(b,j,c){
if(ba&&f.nodeName(b,"button"))return ba.set(b,j,c);
b.value=j
}
}
},propFix:{
tabindex:"tabIndex",readonly:"readOnly","for":"htmlFor","class":"className",maxlength:"maxLength",cellspacing:"cellSpacing",cellpadding:"cellPadding",rowspan:"rowSpan",colspan:"colSpan",
usemap:"useMap",frameborder:"frameBorder",contenteditable:"contentEditable"
},prop:function(b,j,d){
var l,e,g,u=b.nodeType;
if(b&&!(3===u||8===u||2===u))return g=1!==u||!f.isXMLDoc(b),g&&(j=f.propFix[j]||j,e=f.propHooks[j]),d!==c?e&&"set"in e&&(l=e.set(b,d,j))!==c?l:b[j]=d:e&&"get"in e&&null!==(l=e.get(b,j))?l:b[j]
},propHooks:{
tabIndex:{
get:function(b){
var j=b.getAttributeNode("tabindex");
return j&&j.specified?parseInt(j.value,10):Qc.test(b.nodeName)||Rc.test(b.nodeName)&&b.href?0:c
}
}
}
});
Kb={
get:function(b,
j){
var d,l=f.prop(b,j);
return!0===l||"boolean"!=typeof l&&(d=b.getAttributeNode(j))&&!1!==d.nodeValue?j.toLowerCase():c
},set:function(b,j,c){
var d;
return!1===j?f.removeAttr(b,c):(d=f.propFix[c]||c,d in b&&(b[d]=!0),b.setAttribute(c,c.toLowerCase())),c
}
};
Ob||(Lb={
name:!0,id:!0,coords:!0
},ba=f.valHooks.button={
get:function(b,j){
var d;
return d=b.getAttributeNode(j),d&&(Lb[j]?""!==d.value:d.specified)?d.value:c
},set:function(b,j,c){
var d=b.getAttributeNode(c);
return d||(d=A.createAttribute(c),b.setAttributeNode(d)),
d.value=j+""
}
},f.each(["width","height"],function(b,j){
f.attrHooks[j]=f.extend(f.attrHooks[j],{
set:function(b,v){
if(""===v)return b.setAttribute(j,"auto"),v
}
})
}),f.attrHooks.contenteditable={
get:ba.get,set:function(b,j,c){
""===j&&(j="false");
ba.set(b,j,c)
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
},set:function(b,j){
return b.style.cssText=j+""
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
set:function(b,j){
if(f.isArray(j))return b.checked=0<=f.inArray(f(b).val(),j)
}
})
});
var db=/^(?:textarea|input|select)$/i,Pb=/^([^\.]*|)(?:\.(.+)|)$/,Sc=/(?:^|\s)hover(\.\S+|)\b/,Tc=/^key/,Uc=/^(?:mouse|contextmenu)|click/,Qb=/^(?:focusinfocus|focusoutblur)$/,Rb=function(b){
return f.event.special.hover?b:b.replace(Sc,"mouseenter$1 mouseleave$1")
};
f.event={
add:function(b,j,d,l,e){
var g,u,m,p,r,n,q,t,s;
if(!(3===b.nodeType||8===b.nodeType||!j||!d||!(g=f._data(b)))){
d.handler&&(q=d,d=q.handler,e=q.selector);

d.guid||(d.guid=f.guid++);
(m=g.events)||(g.events=m={

});
(u=g.handle)||(g.handle=u=function(b){
return"undefined"!=typeof f&&(!b||f.event.triggered!==b.type)?f.event.dispatch.apply(u.elem,arguments):c
},u.elem=b);
j=f.trim(Rb(j)).split(" ");
for(g=0;
g<j.length;
g++){
p=Pb.exec(j[g])||[];
r=p[1];
n=(p[2]||"").split(".").sort();
s=f.event.special[r]||{

};
r=(e?s.delegateType:s.bindType)||r;
s=f.event.special[r]||{

};
p=f.extend({
type:r,origType:p[1],data:l,handler:d,guid:d.guid,selector:e,needsContext:e&&f.expr.match.needsContext.test(e),
namespace:n.join(".")
},q);
t=m[r];
if(!t&&(t=m[r]=[],t.delegateCount=0,!s.setup||!1===s.setup.call(b,l,n,u)))b.addEventListener?b.addEventListener(r,u,!1):b.attachEvent&&b.attachEvent("on"+r,u);
s.add&&(s.add.call(b,p),p.handler.guid||(p.handler.guid=d.guid));
e?t.splice(t.delegateCount++,0,p):t.push(p);
f.event.global[r]=!0
}b=null
}
},global:{

},remove:function(b,j,c,d,l){
var e,u,g,m,p,r,n,q,t,s,z=f.hasData(b)&&f._data(b);
if(z&&(n=z.events)){
j=f.trim(Rb(j||"")).split(" ");
for(e=0;
e<j.length;
e++)if(u=Pb.exec(j[e])||
[],g=m=u[1],u=u[2],g){
q=f.event.special[g]||{

};
g=(d?q.delegateType:q.bindType)||g;
t=n[g]||[];
p=t.length;
u=u?RegExp("(^|\\.)"+u.split(".").sort().join("\\.(?:.*\\.|)")+"(\\.|$)"):null;
for(r=0;
r<t.length;
r++)s=t[r],(l||m===s.origType)&&(!c||c.guid===s.guid)&&(!u||u.test(s.namespace))&&(!d||d===s.selector||"**"===d&&s.selector)&&(t.splice(r--,1),s.selector&&t.delegateCount--,q.remove&&q.remove.call(b,s));
0===t.length&&p!==t.length&&((!q.teardown||!1===q.teardown.call(b,u,z.handle))&&f.removeEvent(b,
g,z.handle),delete n[g])
}else for(g in n)f.event.remove(b,g+j[e],c,d,!0);
f.isEmptyObject(n)&&(delete z.handle,f.removeData(b,"events",!0))
}
},customEvent:{
getData:!0,setData:!0,changeData:!0
},trigger:function(v,j,d,l){
if(!d||3!==d.nodeType&&8!==d.nodeType){
var e,g,u,m,p,r,n,q=v.type||v;
m=[];
if(!Qb.test(q+f.event.triggered)&&(0<=q.indexOf("!")&&(q=q.slice(0,-1),e=!0),0<=q.indexOf(".")&&(m=q.split("."),q=m.shift(),m.sort()),d&&!f.event.customEvent[q]||f.event.global[q]))if(v="object"==typeof v?v[f.expando]?
v:new f.Event(q,v):new f.Event(q),v.type=q,v.isTrigger=!0,v.exclusive=e,v.namespace=m.join("."),v.namespace_re=v.namespace?RegExp("(^|\\.)"+m.join("\\.(?:.*\\.|)")+"(\\.|$)"):null,m=0>q.indexOf(":")?"on"+q:"",d){
if(v.result=c,v.target||(v.target=d),j=null!=j?f.makeArray(j):[],j.unshift(v),p=f.event.special[q]||{

},!(p.trigger&&!1===p.trigger.apply(d,j))){
n=[[d,p.bindType||q]];
if(!l&&!p.noBubble&&!f.isWindow(d)){
g=p.delegateType||q;
e=Qb.test(g+q)?d:d.parentNode;
for(u=d;
e;
e=e.parentNode)n.push([e,g]),
u=e;
u===(d.ownerDocument||A)&&n.push([u.defaultView||u.parentWindow||b,g])
}for(g=0;
g<n.length&&!v.isPropagationStopped();
g++)e=n[g][0],v.type=n[g][1],(r=(f._data(e,"events")||{

})[v.type]&&f._data(e,"handle"))&&r.apply(e,j),(r=m&&e[m])&&f.acceptData(e)&&r.apply&&!1===r.apply(e,j)&&v.preventDefault();
return v.type=q,!l&&!v.isDefaultPrevented()&&(!p._default||!1===p._default.apply(d.ownerDocument,j))&&("click"!==q||!f.nodeName(d,"a"))&&f.acceptData(d)&&m&&d[q]&&("focus"!==q&&"blur"!==q||0!==v.target.offsetWidth)&&
!f.isWindow(d)&&(u=d[m],u&&(d[m]=null),f.event.triggered=q,d[q](),f.event.triggered=c,u&&(d[m]=u)),v.result
}
}else for(g in d=f.cache,d)d[g].events&&d[g].events[q]&&f.event.trigger(v,j,d[g].handle.elem,!0)
}
},dispatch:function(v){
v=f.event.fix(v||b.event);
var j,d,l,e,g,u,m=(f._data(this,"events")||{

})[v.type]||[],p=m.delegateCount,r=aa.call(arguments),q=!v.exclusive&&!v.namespace,n=f.event.special[v.type]||{

},t=[];
r[0]=v;
v.delegateTarget=this;
if(!(n.preDispatch&&!1===n.preDispatch.call(this,v))){
if(p&&
(!v.button||"click"!==v.type))for(d=v.target;
d!=this;
d=d.parentNode||this)if(!0!==d.disabled||"click"!==v.type){
e={

};
g=[];
for(j=0;
j<p;
j++)l=m[j],u=l.selector,e[u]===c&&(e[u]=l.needsContext?0<=f(u,this).index(d):f.find(u,this,null,[d]).length),e[u]&&g.push(l);
g.length&&t.push({
elem:d,matches:g
})
}m.length>p&&t.push({
elem:this,matches:m.slice(p)
});
for(j=0;
j<t.length&&!v.isPropagationStopped();
j++){
e=t[j];
v.currentTarget=e.elem;
for(d=0;
d<e.matches.length&&!v.isImmediatePropagationStopped();
d++)if(l=e.matches[d],
q||!v.namespace&&!l.namespace||v.namespace_re&&v.namespace_re.test(l.namespace))v.data=l.data,v.handleObj=l,l=((f.event.special[l.origType]||{

}).handle||l.handler).apply(e.elem,r),l!==c&&(v.result=l,!1===l&&(v.preventDefault(),v.stopPropagation()))
}return n.postDispatch&&n.postDispatch.call(this,v),v.result
}
},props:"attrChange attrName relatedNode srcElement altKey bubbles cancelable ctrlKey currentTarget eventPhase metaKey relatedTarget shiftKey target timeStamp view which".split(" "),fixHooks:{

},
keyHooks:{
props:["char","charCode","key","keyCode"],filter:function(b,j){
return null==b.which&&(b.which=null!=j.charCode?j.charCode:j.keyCode),b
}
},mouseHooks:{
props:"button buttons clientX clientY fromElement offsetX offsetY pageX pageY screenX screenY toElement".split(" "),filter:function(b,j){
var d,f,l,e=j.button,u=j.fromElement;
return null==b.pageX&&null!=j.clientX&&(d=b.target.ownerDocument||A,f=d.documentElement,l=d.body,b.pageX=j.clientX+(f&&f.scrollLeft||l&&l.scrollLeft||0)-(f&&f.clientLeft||
l&&l.clientLeft||0),b.pageY=j.clientY+(f&&f.scrollTop||l&&l.scrollTop||0)-(f&&f.clientTop||l&&l.clientTop||0)),!b.relatedTarget&&u&&(b.relatedTarget=u===b.target?j.toElement:u),!b.which&&e!==c&&(b.which=e&1?1:e&2?3:e&4?2:0),b
}
},fix:function(b){
if(b[f.expando])return b;
var j,c,d=b,l=f.event.fixHooks[b.type]||{

},e=l.props?this.props.concat(l.props):this.props;
b=f.Event(d);
for(j=e.length;
j;
)c=e[--j],b[c]=d[c];
return b.target||(b.target=d.srcElement||A),3===b.target.nodeType&&(b.target=b.target.parentNode),
b.metaKey=!!b.metaKey,l.filter?l.filter(b,d):b
},special:{
load:{
noBubble:!0
},focus:{
delegateType:"focusin"
},blur:{
delegateType:"focusout"
},beforeunload:{
setup:function(b,j,c){
f.isWindow(this)&&(this.onbeforeunload=c)
},teardown:function(b,j){
this.onbeforeunload===j&&(this.onbeforeunload=null)
}
}
},simulate:function(b,j,c,d){
b=f.extend(new f.Event,c,{
type:b,isSimulated:!0,originalEvent:{

}
});
d?f.event.trigger(b,null,j):f.event.dispatch.call(j,b);
b.isDefaultPrevented()&&c.preventDefault()
}
};
f.event.handle=
f.event.dispatch;
f.removeEvent=A.removeEventListener?function(b,j,c){
b.removeEventListener&&b.removeEventListener(j,c,!1)
}:function(b,j,c){
j="on"+j;
b.detachEvent&&("undefined"==typeof b[j]&&(b[j]=null),b.detachEvent(j,c))
};
f.Event=function(b,j){
if(this instanceof f.Event)b&&b.type?(this.originalEvent=b,this.type=b.type,this.isDefaultPrevented=b.defaultPrevented||!1===b.returnValue||b.getPreventDefault&&b.getPreventDefault()?m:g):this.type=b,j&&f.extend(this,j),this.timeStamp=b&&b.timeStamp||f.now(),
this[f.expando]=!0;
else return new f.Event(b,j)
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
},function(b,j){
f.event.special[b]={
delegateType:j,bindType:j,handle:function(b){
var c,v=b.relatedTarget,d=b.handleObj;
if(!v||v!==this&&!f.contains(this,v))b.type=d.origType,c=d.handler.apply(this,arguments),b.type=j;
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
var j=b.target;
if(this!==j||b.isSimulated||b.isTrigger||"radio"!==j.type&&"checkbox"!==j.type)return b.handleObj.handler.apply(this,arguments)
},teardown:function(){
return f.event.remove(this,"._change"),!db.test(this.nodeName)
}
});
f.support.focusinBubbles||f.each({
focus:"focusin",blur:"focusout"
},function(b,j){
var c=0,d=function(b){
f.event.simulate(j,b.target,f.event.fix(b),!0)
};
f.event.special[j]=
{
setup:function(){
0===c++&&A.addEventListener(b,d,!0)
},teardown:function(){
0===--c&&A.removeEventListener(b,d,!0)
}
}
});
f.fn.extend({
on:function(b,j,d,l,e){
var m,u;
if("object"==typeof b){
"string"!=typeof j&&(d=d||j,j=c);
for(u in b)this.on(u,j,d,b[u],e);
return this
}null==d&&null==l?(l=j,d=j=c):null==l&&("string"==typeof j?(l=d,d=c):(l=d,d=j,j=c));
if(!1===l)l=g;
else if(!l)return this;
return 1===e&&(m=l,l=function(b){
return f().off(b),m.apply(this,arguments)
},l.guid=m.guid||(m.guid=f.guid++)),this.each(function(){
f.event.add(this,
b,l,d,j)
})
},one:function(b,j,c,d){
return this.on(b,j,c,d,1)
},off:function(b,j,d){
var l,e;
if(b&&b.preventDefault&&b.handleObj)return l=b.handleObj,f(b.delegateTarget).off(l.namespace?l.origType+"."+l.namespace:l.origType,l.selector,l.handler),this;
if("object"==typeof b){
for(e in b)this.off(e,j,b[e]);
return this
}if(!1===j||"function"==typeof j)d=j,j=c;
return!1===d&&(d=g),this.each(function(){
f.event.remove(this,b,d,j)
})
},bind:function(b,j,c){
return this.on(b,null,j,c)
},unbind:function(b,j){
return this.off(b,
null,j)
},live:function(b,j,c){
return f(this.context).on(b,this.selector,j,c),this
},die:function(b,j){
return f(this.context).off(b,this.selector||"**",j),this
},delegate:function(b,j,c,d){
return this.on(j,b,c,d)
},undelegate:function(b,j,c){
return 1===arguments.length?this.off(b,"**"):this.off(j,b||"**",c)
},trigger:function(b,j){
return this.each(function(){
f.event.trigger(b,j,this)
})
},triggerHandler:function(b,j){
if(this[0])return f.event.trigger(b,j,this[0],!0)
},toggle:function(b){
var j=arguments,c=
b.guid||f.guid++,d=0,l=function(c){
var l=(f._data(this,"lastToggle"+b.guid)||0)%d;
return f._data(this,"lastToggle"+b.guid,l+1),c.preventDefault(),j[l].apply(this,arguments)||!1
};
for(l.guid=c;
d<j.length;
)j[d++].guid=c;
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
var Vc=b,D=function(b,c,d,f){
d=d||[];
c=c||X;
var l,e,u,g,m=c.nodeType;
if(!b||"string"!=typeof b)return d;
if(1!==m&&9!==m)return[];
u=Ka(c);
if(!u&&!f&&(l=Wc.exec(b)))if(g=l[1])if(9===m){
e=c.getElementById(g);
if(!e||!e.parentNode)return d;
if(e.id===g)return d.push(e),d
}else{
if(c.ownerDocument&&
(e=c.ownerDocument.getElementById(g))&&Sb(c,e)&&e.id===g)return d.push(e),d
}else{
if(l[2])return oa.apply(d,pa.call(c.getElementsByTagName(b),0)),d;
if((g=l[3])&&Tb&&c.getElementsByClassName)return oa.apply(d,pa.call(c.getElementsByClassName(g),0)),d
}return eb(b.replace(La,"$1"),c,d,f,u)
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
for(var l,e=b([],d.length,c),u=e.length;
u--;
)d[l=e[u]]&&(d[l]=!(f[l]=d[l]))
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
var d,f,l,e,u,g,m;
if(u=Vb[F][b])return c?0:u.slice(0);
u=b;
g=[];
for(m=K.preFilter;
u;
){
if(!d||(f=Xc.exec(u)))f&&(u=u.slice(f[0].length)),g.push(l=[]);
d=!1;
if(f=Yc.exec(u))l.push(d=new Wb(f.shift())),u=u.slice(d.length),d.type=f[0].replace(La," ");
for(e in K.filter)(f=Na[e].exec(u))&&
(!m[e]||(f=m[e](f,X,!0)))&&(l.push(d=new Wb(f.shift())),u=u.slice(d.length),d.type=e,d.matches=f);
if(!d)break
}return c?u.length:u?D.error(b):Vb(b,g).slice(0)
},gb=function(b,c,d){
var f=c.dir,l=d&&"parentNode"===c.dir,e=Zc++;
return c.first?function(c,j,d){
for(;
c=c[f];
)if(l||1===c.nodeType)return b(c,j,d)
}:function(c,j,d){
if(d)for(;
c=c[f];
){
if((l||1===c.nodeType)&&b(c,j,d))return c
}else for(var y,g=wa+" "+e+" ",m=g+fb;
c=c[f];
)if(l||1===c.nodeType){
if((y=c[F])===m)return c.sizset;
if("string"==typeof y&&
0===y.indexOf(g)){
if(c.sizset)return c
}else{
c[F]=m;
if(b(c,j,d))return c.sizset=!0,c;
c.sizset=!1
}
}
}
},hb=function(b){
return 1<b.length?function(c,d,f){
for(var l=b.length;
l--;
)if(!b[l](c,d,f))return!1;
return!0
}:b[0]
},Pa=function(b,c,d,f,l){
for(var e,g=[],m=0,p=b.length,r=null!=c;
m<p;
m++)if(e=b[m])if(!d||d(e,f,l))g.push(e),r&&c.push(m);
return g
},ib=function(b,c,d,f,l,e){
return f&&!f[F]&&(f=ib(f)),l&&!l[F]&&(l=ib(l,e)),Y(function(e,g,m,p){
if(!e||!l){
var r,q,n=[],M=[],t=g.length;
if(!(q=e)){
q=c||"*";
var s=
m.nodeType?[m]:m,z=[];
r=0;
for(var x=s.length;
r<x;
r++)D(q,s[r],z,e);
q=z
}s=b&&(e||!c)?Pa(q,n,b,m,p):q;
z=d?l||(e?b:t||f)?[]:g:s;
d&&d(s,z,m,p);
if(f){
q=Pa(z,M);
f(q,[],m,p);
for(m=q.length;
m--;
)if(r=q[m])z[M[m]]=!(s[M[m]]=r)
}if(e)for(m=b&&z.length;
m--;
){
if(r=z[m])e[n[m]]=!(g[n[m]]=r)
}else z=Pa(z===g?z.splice(t,z.length):z),l?l(null,g,z,p):oa.apply(g,z)
}
})
},jb=function(b){
var c,d,f,l=b.length,e=K.relative[b[0].type];
d=e||K.relative[" "];
for(var g=e?1:0,m=gb(function(b){
return b===c
},d,!0),p=gb(function(b){
return-1<
Xb.call(c,b)
},d,!0),r=[function(b,d,v){
return!e&&(v||d!==Qa)||((c=d).nodeType?m(b,d,v):p(b,d,v))
}];
g<l;
g++)if(d=K.relative[b[g].type])r=[gb(hb(r),d)];
else{
d=K.filter[b[g].type].apply(null,b[g].matches);
if(d[F]){
for(f=++g;
f<l&&!K.relative[b[f].type];
f++);
return ib(1<g&&hb(r),1<g&&b.slice(0,g-1).join("").replace(La,"$1"),d,g<f&&jb(b.slice(g,f)),f<l&&jb(b=b.slice(f)),f<l&&b.join(""))
}r.push(d)
}return hb(r)
},eb=function(b,c,d,f,l){
var e,g,m,p,r=Oa(b);
if(!f&&1===r.length){
g=r[0]=r[0].slice(0);
if(2<g.length&&
"ID"===(m=g[0]).type&&9===c.nodeType&&!l&&K.relative[g[1].type]){
c=K.find.ID(m.matches[0].replace(ja,""),c,l)[0];
if(!c)return d;
b=b.slice(g.shift().length)
}for(e=Na.POS.test(b)?-1:g.length-1;
0<=e;
e--){
m=g[e];
if(K.relative[p=m.type])break;
if(p=K.find[p])if(f=p(m.matches[0].replace(ja,""),kb.test(g[0].type)&&c.parentNode||c,l)){
g.splice(e,1);
b=f.length&&g.join("");
if(!b)return oa.apply(d,pa.call(f,0)),d;
break
}
}
}return lb(b,r)(f,c,l,d,kb.test(b)),d
},Yb=function(){

},fb,mb,K,Ra,Ka,Sb,lb,nb,xa,Qa,Zb=!0,
F=("sizcache"+Math.random()).replace(".",""),Wb=String,X=Vc.document,V=X.documentElement,wa=0,Zc=0,$c=[].pop,oa=[].push,pa=[].slice,Xb=[].indexOf||function(b){
for(var c=0,d=this.length;
c<d;
c++)if(this[c]===b)return c;
return-1
},Y=function(b,c){
return b[F]=null==c||c,b
},ob=function(){
var b={

},c=[];
return Y(function(d,f){
return c.push(d)>K.cacheLength&&delete b[c.shift()],b[d]=f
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
b.id=F+0;
b.innerHTML="<a name='"+F+"'></a><div name='"+F+"'></div>";
V.insertBefore(b,V.firstChild);
var c=X.getElementsByName&&
X.getElementsByName(F).length===2+X.getElementsByName(F+0).length;
return mb=!X.getElementById(F),V.removeChild(b),c
});
try{
pa.call(V.childNodes,0)[0].nodeType
}catch(Qd){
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
Ra=D.getText=function(b){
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
Ka=D.isXML=function(b){
return(b=b&&(b.ownerDocument||b).documentElement)?"HTML"!==b.nodeName:!1
};
Sb=D.contains=V.contains?function(b,c){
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
var d,f=Ka(b);
return f||(c=c.toLowerCase()),(d=K.attrHandle[c])?d(b):f||fd?b.getAttribute(c):(d=b.getAttributeNode(c),d?"boolean"==typeof b[c]?b[c]?c:null:d.specified?d.value:null:null)
};
K=D.selectors={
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
for(var f,l=[],e=0;
f=d[e];
e++)1===f.nodeType&&l.push(f);
return l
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
return b[1]=b[1].toLowerCase(),"nth"===b[1]?(b[2]||D.error(b[0]),b[3]=+(b[3]?b[4]+(b[5]||1):
2*("even"===b[2]||"odd"===b[2])),b[4]=+(b[6]+b[7]||"odd"===b[2])):b[2]&&D.error(b[0]),b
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
var c=$b[F][b];
return c||(c=$b(b,RegExp("(^|[\\x20\\t\\r\\n\\f])"+b+"([\\x20\\t\\r\\n\\f]|$)"))),function(b){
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
var d,f=K.pseudos[b]||K.setFilters[b.toLowerCase()]||D.error("unsupported pseudo: "+b);
return f[F]?f(c):1<f.length?(d=[b,b,"",c],K.setFilters.hasOwnProperty(b.toLowerCase())?Y(function(b,d){
for(var v,l=f(b,c),e=l.length;
e--;
)v=Xb.call(b,l[e]),b[v]=!(d[v]=l[e])
}):function(b){
return f(b,0,d)
}):f
}
},pseudos:{
not:Y(function(b){
var c=[],d=[],f=lb(b.replace(La,"$1"));

return f[F]?Y(function(b,c,d,j){
j=f(b,null,j,[]);
for(var v=b.length;
v--;
)if(d=j[v])b[v]=!(c[v]=d)
}):function(b,v,l){
return c[0]=b,f(c,null,l,d),!d.pop()
}
}),has:Y(function(b){
return function(c){
return 0<D(b,c).length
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
nb=V.compareDocumentPosition?function(b,c){
return b===c?(xa=!0,0):(!b.compareDocumentPosition||!c.compareDocumentPosition?b.compareDocumentPosition:b.compareDocumentPosition(c)&4)?-1:1
}:function(b,c){
if(b===c)return xa=
!0,0;
if(b.sourceIndex&&c.sourceIndex)return b.sourceIndex-c.sourceIndex;
var d,f,l=[],e=[];
d=b.parentNode;
f=c.parentNode;
var g=d;
if(d===f)return Ma(b,c);
if(!d)return-1;
if(!f)return 1;
for(;
g;
)l.unshift(g),g=g.parentNode;
for(g=f;
g;
)e.unshift(g),g=g.parentNode;
d=l.length;
f=e.length;
for(g=0;
g<d&&g<f;
g++)if(l[g]!==e[g])return Ma(l[g],e[g]);
return g===d?Ma(b,e[g],-1):Ma(l[g],c,1)
};
[0,0].sort(nb);
Zb=!xa;
D.uniqueSort=function(b){
var c,d=1;
xa=Zb;
b.sort(nb);
if(xa)for(;
c=b[d];
d++)c===b[d-1]&&b.splice(d--,1);

return b
};
D.error=function(b){
throw Error("Syntax error, unrecognized expression: "+b);

};
lb=D.compile=function(b,c){
var d,f=[],l=[],e=ac[F][b];
if(!e){
c||(c=Oa(b));
for(d=c.length;
d--;
)e=jb(c[d]),e[F]?f.push(e):l.push(e);
var g=0<f.length,m=0<l.length,p=function(b,c,d,j,v){
var e,y,r=[],q=0,n="0",t=b&&[],s=null!=v,M=Qa,z=b||m&&K.find.TAG("*",v&&c.parentNode||c),x=wa+=null==M?1:Math.E;
for(s&&(Qa=c!==X&&c,fb=p.el);
null!=(v=z[n]);
n++){
if(m&&v){
for(e=0;
y=l[e];
e++)if(y(v,c,d)){
j.push(v);
break
}s&&(wa=x,fb=
++p.el)
}g&&((v=!y&&v)&&q--,b&&t.push(v))
}q+=n;
if(g&&n!==q){
for(e=0;
y=f[e];
e++)y(t,r,c,d);
if(b){
if(0<q)for(;
n--;
)!t[n]&&!r[n]&&(r[n]=$c.call(j));
r=Pa(r)
}oa.apply(j,r);
s&&!b&&0<r.length&&1<q+f.length&&D.uniqueSort(j)
}return s&&(wa=x,Qa=M),t
};
d=(p.el=0,g?Y(p):p);
e=ac(b,d)
}return e
};
if(X.querySelectorAll){
var cc,hd=eb,id=/'|\\/g,jd=/\=[\x20\t\r\n\f]*([^'"\]]*)[\x20\t\r\n\f]*\]/g,Z=[":focus"],Sa=[":active",":focus"],Ta=V.matchesSelector||V.mozMatchesSelector||V.webkitMatchesSelector||V.oMatchesSelector||
V.msMatchesSelector;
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
eb=function(b,c,d,f,l){
if(!f&&!l&&(!Z||!Z.test(b))){
var e,g,m=!0,p=F;
g=c;
e=9===c.nodeType&&b;
if(1===c.nodeType&&"object"!==c.nodeName.toLowerCase()){
e=Oa(b);
(m=c.getAttribute("id"))?p=m.replace(id,"\\$&"):c.setAttribute("id",p);
p="[id='"+p+"'] ";
for(g=e.length;
g--;
)e[g]=p+e[g].join("");
g=kb.test(b)&&c.parentNode||c;
e=e.join(",")
}if(e)try{
return oa.apply(d,pa.call(g.querySelectorAll(e),0)),d
}catch(r){

}finally{
m||c.removeAttribute("id")
}
}return hd(b,c,d,f,l)
};
Ta&&
(ca(function(b){
cc=Ta.call(b,"div");
try{
Ta.call(b,"[test!='']:sizzle"),Sa.push("!=",pb)
}catch(c){

}
}),Sa=RegExp(Sa.join("|")),D.matchesSelector=function(b,c){
c=c.replace(jd,"='$1']");
if(!Ka(b)&&!Sa.test(c)&&(!Z||!Z.test(c)))try{
var d=Ta.call(b,c);
if(d||cc||b.document&&11!==b.document.nodeType)return d
}catch(f){

}return 0<D(c,null,null,[b]).length
})
}K.pseudos.nth=K.pseudos.eq;
K.filters=Yb.prototype=K.pseudos;
K.setFilters=new Yb;
D.attr=f.attr;
f.find=D;
f.expr=D.selectors;
f.expr[":"]=f.expr.pseudos;
f.unique=
D.uniqueSort;
f.text=D.getText;
f.isXMLDoc=D.isXML;
f.contains=D.contains;
var kd=/Until$/,ld=/^(?:parents|prev(?:Until|All))/,uc=/^.[^:#\[\.,]*$/,dc=f.expr.match.needsContext,md={
children:!0,contents:!0,next:!0,prev:!0
};
f.fn.extend({
find:function(b){
var c,d,l,e,g,m,p=this;
if("string"!=typeof b)return f(b).filter(function(){
c=0;
for(d=p.length;
c<d;
c++)if(f.contains(p[c],this))return!0
});
m=this.pushStack("","find",b);
c=0;
for(d=this.length;
c<d;
c++)if(l=m.length,f.find(b,this[c],m),0<c)for(e=l;
e<m.length;
e++)for(g=
0;
g<l;
g++)if(m[g]===m[e]){
m.splice(e--,1);
break
}return m
},has:function(b){
var c,d=f(b,this),l=d.length;
return this.filter(function(){
for(c=0;
c<l;
c++)if(f.contains(this,d[c]))return!0
})
},not:function(b){
return this.pushStack(q(this,b,!1),"not",b)
},filter:function(b){
return this.pushStack(q(this,b,!0),"filter",b)
},is:function(b){
return!!b&&("string"==typeof b?dc.test(b)?0<=f(b,this.context).index(this[0]):0<f.filter(b,this).length:0<this.filter(b).length)
},closest:function(b,c){
for(var d,l=0,e=this.length,
g=[],m=dc.test(b)||"string"!=typeof b?f(b,c||this.context):0;
l<e;
l++)for(d=this[l];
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
var d="string"==typeof b?f(b,c):f.makeArray(b&&b.nodeType?
[b]:b),l=f.merge(this.get(),d);
return this.pushStack(n(d[0])||n(l[0])?l:f.unique(l))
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
return x(b,"nextSibling")
},prev:function(b){
return x(b,"previousSibling")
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
f.fn[b]=function(d,l){
var e=f.map(this,c,d);
return kd.test(b)||
(l=d),l&&"string"==typeof l&&(e=f.filter(l,e)),e=1<this.length&&!md[b]?f.unique(e):e,1<this.length&&ld.test(b)&&(e=e.reverse()),this.pushStack(e,b,aa.call(arguments).join(","))
}
});
f.extend({
filter:function(b,c,d){
return d&&(b=":not("+b+")"),1===c.length?f.find.matchesSelector(c[0],b)?[c[0]]:[]:f.find.matches(b,c)
},dir:function(b,d,l){
var e=[];
for(b=b[d];
b&&9!==b.nodeType&&(l===c||1!==b.nodeType||!f(b).is(l));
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
var wb="abbr|article|aside|audio|bdi|canvas|data|datalist|details|figcaption|figure|footer|header|hgroup|mark|meter|nav|output|progress|section|summary|time|video",nd=/ jQuery\d+="(?:null|\d+)"/g,qb=/^\s+/,ec=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([\w:]+)[^>]*)\/>/gi,fc=/<([\w:]+)/,od=/<tbody/i,pd=/<|&#?\w+;
/,qd=/<(?:script|style|link)/i,rd=/<(?:script|object|embed|option|style)/i,rb=RegExp("<(?:"+wb+")[\\s/>]","i"),xb=/^(?:checkbox|radio)$/,
gc=/checked\s*(?:[^=]|=\s*.checked.)/i,sd=/\/(java|ecma)script/i,td=/^\s*<!(?:\[CDATA\[|\-\-)|[\]\-]{
2
}>\s*$/g,U={
option:[1,"<select multiple='multiple'>","</select>"],legend:[1,"<fieldset>","</fieldset>"],thead:[1,"<table>","</table>"],tr:[2,"<table><tbody>","</tbody></table>"],td:[3,"<table><tbody><tr>","</tr></tbody></table>"],col:[2,"<table><tbody></tbody><colgroup>","</colgroup></table>"],area:[1,"<map>","</map>"],_default:[0,"",""]
},hc=t(A),sb=hc.appendChild(A.createElement("div"));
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
if(!n(this[0]))return this.domManip(arguments,!1,function(b){
this.parentNode.insertBefore(b,this)
});
if(arguments.length){
var b=f.clean(arguments);
return this.pushStack(f.merge(b,
this),"before",this.selector)
}
},after:function(){
if(!n(this[0]))return this.domManip(arguments,!1,function(b){
this.parentNode.insertBefore(b,this.nextSibling)
});
if(arguments.length){
var b=f.clean(arguments);
return this.pushStack(f.merge(this,b),"after",this.selector)
}
},remove:function(b,c){
for(var d,l=0;
null!=(d=this[l]);
l++)if(!b||f.filter(b,[d]).length)!c&&1===d.nodeType&&(f.cleanData(d.getElementsByTagName("*")),f.cleanData([d])),d.parentNode&&d.parentNode.removeChild(d);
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

},l=0,e=this.length;
if(b===c)return 1===d.nodeType?d.innerHTML.replace(nd,""):c;
if("string"==typeof b&&!qd.test(b)&&(f.support.htmlSerialize||!rb.test(b))&&(f.support.leadingWhitespace||!qb.test(b))&&
!U[(fc.exec(b)||["",""])[1].toLowerCase()]){
b=b.replace(ec,"<$1></$2>");
try{
for(;
l<e;
l++)d=this[l]||{

},1===d.nodeType&&(f.cleanData(d.getElementsByTagName("*")),d.innerHTML=b);
d=0
}catch(v){

}
}d&&this.empty().append(b)
},null,b,arguments.length)
},replaceWith:function(b){
return n(this[0])?this.length?this.pushStack(f(f.isFunction(b)?b():b),"replaceWith",b):this:f.isFunction(b)?this.each(function(c){
var d=f(this),l=d.html();
d.replaceWith(b.call(this,c,l))
}):("string"!=typeof b&&(b=f(b).detach()),this.each(function(){
var c=
this.nextSibling,d=this.parentNode;
f(this).remove();
c?f(c).before(b):f(d).append(b)
}))
},detach:function(b){
return this.remove(b,!0)
},domManip:function(b,d,l){
b=[].concat.apply([],b);
var e,g,m,p=0,r=b[0],q=[],n=this.length;
if(!f.support.checkClone&&1<n&&"string"==typeof r&&gc.test(r))return this.each(function(){
f(this).domManip(b,d,l)
});
if(f.isFunction(r))return this.each(function(e){
var g=f(this);
b[0]=r.call(this,e,d?g.html():c);
g.domManip(b,d,l)
});
if(this[0]){
e=f.buildFragment(b,this,q);
m=e.fragment;

g=m.firstChild;
1===m.childNodes.length&&(m=g);
if(g){
d=d&&f.nodeName(g,"tr");
for(e=e.cacheable||n-1;
p<n;
p++)l.call(d&&f.nodeName(this[p],"table")?this[p].getElementsByTagName("tbody")[0]||this[p].appendChild(this[p].ownerDocument.createElement("tbody")):this[p],p===e?m:f.clone(m,!0,!0))
}m=g=null;
q.length&&f.each(q,function(b,c){
c.src?f.ajax?f.ajax({
url:c.src,type:"GET",dataType:"script",async:!1,global:!1,"throws":!0
}):f.error("no ajax"):f.globalEval((c.text||c.textContent||c.innerHTML||"").replace(td,
""));
c.parentNode&&c.parentNode.removeChild(c)
})
}return this
}
});
f.buildFragment=function(b,d,l){
var e,g,m,p=b[0];
return d=d||A,d=!d.nodeType&&d[0]||d,d=d.ownerDocument||d,1===b.length&&"string"==typeof p&&512>p.length&&d===A&&"<"===p.charAt(0)&&!rd.test(p)&&(f.support.checkClone||!gc.test(p))&&(f.support.html5Clone||!rb.test(p))&&(g=!0,e=f.fragments[p],m=e!==c),e||(e=d.createDocumentFragment(),f.clean(b,d,e,l),g&&(f.fragments[p]=m&&e)),{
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
var l,e=0,g=[];
d=f(d);
var m=d.length;
l=1===this.length&&this[0].parentNode;
if((null==l||l&&11===l.nodeType&&1===l.childNodes.length)&&1===m)return d[c](this[0]),this;
for(;
e<m;
e++)l=(0<e?this.clone(!0):this).get(),f(d[e])[c](l),g=g.concat(l);
return this.pushStack(g,b,d.selector)
}
});
f.extend({
clone:function(b,c,d){
var e,g,m,r;
f.support.html5Clone||f.isXMLDoc(b)||!rb.test("<"+b.nodeName+
">")?r=b.cloneNode(!0):(sb.innerHTML=b.outerHTML,sb.removeChild(r=sb.firstChild));
if((!f.support.noCloneEvent||!f.support.noCloneChecked)&&(1===b.nodeType||11===b.nodeType)&&!f.isXMLDoc(b)){
l(b,r);
e=p(b);
g=p(r);
for(m=0;
e[m];
++m)g[m]&&l(e[m],g[m])
}if(c&&(s(b,r),d)){
e=p(b);
g=p(r);
for(m=0;
e[m];
++m)s(e[m],g[m])
}return r
},clean:function(b,c,d,l){
var e,g,m,p,q,n,s,z=c===A&&hc,x=[];
if(!c||"undefined"==typeof c.createDocumentFragment)c=A;
for(e=0;
null!=(m=b[e]);
e++)if("number"==typeof m&&(m+=""),m){
if("string"==
typeof m)if(pd.test(m)){
z=z||t(c);
n=c.createElement("div");
z.appendChild(n);
m=m.replace(ec,"<$1></$2>");
g=(fc.exec(m)||["",""])[1].toLowerCase();
p=U[g]||U._default;
q=p[0];
for(n.innerHTML=p[1]+m+p[2];
q--;
)n=n.lastChild;
if(!f.support.tbody){
q=od.test(m);
p="table"===g&&!q?n.firstChild&&n.firstChild.childNodes:"<table>"===p[1]&&!q?n.childNodes:[];
for(g=p.length-1;
0<=g;
--g)f.nodeName(p[g],"tbody")&&!p[g].childNodes.length&&p[g].parentNode.removeChild(p[g])
}!f.support.leadingWhitespace&&qb.test(m)&&n.insertBefore(c.createTextNode(qb.exec(m)[0]),
n.firstChild);
m=n.childNodes;
n.parentNode.removeChild(n)
}else m=c.createTextNode(m);
m.nodeType?x.push(m):f.merge(x,m)
}n&&(m=n=z=null);
if(!f.support.appendChecked)for(e=0;
null!=(m=x[e]);
e++)f.nodeName(m,"input")?r(m):"undefined"!=typeof m.getElementsByTagName&&f.grep(m.getElementsByTagName("input"),r);
if(d){
b=function(b){
if(!b.type||sd.test(b.type))return l?l.push(b.parentNode?b.parentNode.removeChild(b):b):d.appendChild(b)
};
for(e=0;
null!=(m=x[e]);
e++)if(!f.nodeName(m,"script")||!b(m))d.appendChild(m),
"undefined"!=typeof m.getElementsByTagName&&(s=f.grep(f.merge([],m.getElementsByTagName("script")),b),x.splice.apply(x,[e+1,0].concat(s)),e+=s.length)
}return x
},cleanData:function(b,c){
for(var d,l,e,g,m=0,p=f.expando,r=f.cache,q=f.support.deleteExpando,n=f.event.special;
null!=(e=b[m]);
m++)if(c||f.acceptData(e))if(d=(l=e[p])&&r[l]){
if(d.events)for(g in d.events)n[g]?f.event.remove(e,g):f.removeEvent(e,g,d.handle);
r[l]&&(delete r[l],q?delete e[p]:e.removeAttribute?e.removeAttribute(p):e[p]=null,f.deletedIds.push(l))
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
b.fn.init=function(d,l){
return l&&l instanceof f&&!(l instanceof b)&&(l=b(l)),f.fn.init.call(this,d,l,c)
};
b.fn.init.prototype=b.fn;
var c=b(A);
return b
};
var P,la,ma,tb=/alpha\([^)]*\)/i,ud=/opacity=([^)]*)/,vd=/^(top|right|bottom|left)$/,wd=/^(none|table(?!-c[ea]).+)/,ic=/^margin/,vc=RegExp("^("+Ea+")(.*)$","i"),ya=RegExp("^("+Ea+")(?!px)[a-z%]+$","i"),xd=RegExp("^([-+])=("+Ea+")","i"),Ya={

},yd={
position:"absolute",
visibility:"hidden",display:"block"
},jc={
letterSpacing:0,fontWeight:400
},ea=["Top","Right","Bottom","Left"],yb=["Webkit","O","Moz","ms"],zd=f.fn.toggle;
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
return f.isFunction(b)&&f.isFunction(c)?zd.apply(this,arguments):this.each(function(){
(d?b:H(this))?f(this).show():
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
},style:function(b,d,l,e){
if(b&&!(3===b.nodeType||8===b.nodeType||!b.style)){
var g,m,p,r=f.camelCase(d),q=b.style;
d=f.cssProps[r]||(f.cssProps[r]=z(q,r));
p=f.cssHooks[d]||f.cssHooks[r];
if(l===c)return p&&"get"in p&&(g=p.get(b,
!1,e))!==c?g:q[d];
m=typeof l;
"string"===m&&(g=xd.exec(l))&&(l=(g[1]+1)*g[2]+parseFloat(f.css(b,d)),m="number");
if(!(null==l||"number"===m&&isNaN(l)))if("number"===m&&!f.cssNumber[r]&&(l+="px"),!p||!("set"in p)||(l=p.set(b,l,e))!==c)try{
q[d]=l
}catch(n){

}
}
},css:function(b,d,l,e){
var g,m,p,r=f.camelCase(d);
return d=f.cssProps[r]||(f.cssProps[r]=z(b.style,r)),p=f.cssHooks[d]||f.cssHooks[r],p&&"get"in p&&(g=p.get(b,!0,e)),g===c&&(g=P(b,d)),"normal"===g&&d in jc&&(g=jc[d]),l||e!==c?(m=parseFloat(g),l||
f.isNumeric(m)?m||0:g):g
},swap:function(b,c,d){
var f,l={

};
for(f in c)l[f]=b.style[f],b.style[f]=c[f];
d=d.call(b);
for(f in c)b.style[f]=l[f];
return d
}
});
b.getComputedStyle?P=function(c,d){
var l,e,g,m,p=b.getComputedStyle(c,null),r=c.style;
return p&&(l=p[d],""===l&&!f.contains(c.ownerDocument,c)&&(l=f.style(c,d)),ya.test(l)&&ic.test(d)&&(e=r.width,g=r.minWidth,m=r.maxWidth,r.minWidth=r.maxWidth=r.width=l,l=p.width,r.width=e,r.minWidth=g,r.maxWidth=m)),l
}:A.documentElement.currentStyle&&(P=function(b,
c){
var d,f,l=b.currentStyle&&b.currentStyle[c],e=b.style;
return null==l&&e&&e[c]&&(l=e[c]),ya.test(l)&&!vd.test(c)&&(d=e.left,f=b.runtimeStyle&&b.runtimeStyle.left,f&&(b.runtimeStyle.left=b.currentStyle.left),e.left="fontSize"===c?"1em":l,l=e.pixelLeft+"px",e.left=d,f&&(b.runtimeStyle.left=f)),""===l?"auto":l
});
f.each(["height","width"],function(b,c){
f.cssHooks[c]={
get:function(b,d,l){
if(d)return 0===b.offsetWidth&&wd.test(P(b,"display"))?f.swap(b,yd,function(){
return E(b,c,l)
}):E(b,c,l)
},set:function(b,
d,l){
return B(b,d,l?Xa(b,c,l,f.support.boxSizing&&"border-box"===f.css(b,"boxSizing")):0)
}
}
});
f.support.opacity||(f.cssHooks.opacity={
get:function(b,c){
return ud.test((c&&b.currentStyle?b.currentStyle.filter:b.style.filter)||"")?0.01*parseFloat(RegExp.$1)+"":c?"1":""
},set:function(b,c){
var d=b.style,l=b.currentStyle,e=f.isNumeric(c)?"alpha(opacity="+100*c+")":"",g=l&&l.filter||d.filter||"";
d.zoom=1;
if(!(1<=c&&""===f.trim(g.replace(tb,""))&&d.removeAttribute&&(d.removeAttribute("filter"),l&&!l.filter)))d.filter=
tb.test(g)?g.replace(tb,e):g+" "+e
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
var l=P(b,c);
return ya.test(l)?f(b).position()[c]+"px":l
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
var f="string"==typeof d?d.split(" "):[d],l={

};
for(d=0;
4>d;
d++)l[b+ea[d]+c]=f[d]||f[d-2]||f[0];
return l
}
};
ic.test(b)||(f.cssHooks[b+c].set=B)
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
var l,e=[],g=function(b,c){
c=f.isFunction(c)?c():null==c?"":c;
e[e.length]=encodeURIComponent(b)+"="+encodeURIComponent(c)
};
d===c&&(d=f.ajaxSettings&&f.ajaxSettings.traditional);
if(f.isArray(b)||b.jquery&&!f.isPlainObject(b))f.each(b,function(){
g(this.name,this.value)
});
else for(l in b)L(l,b[l],d,g);
return e.join("&").replace(Ad,"+")
};
var qa,ka,Dd=/#.*$/,Ed=/^(.*?):[ \t]*([^\r\n]*)\r?$/mg,Fd=/^(?:GET|HEAD)$/,Gd=/^\/\//,lc=/\?/,Hd=/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi,
Id=/([?&])_=[^&]*/,mc=/^([\w\+\.\-]+:)(?:\/\/([^\/?#:]*)(?::(\d+)|)|)/,nc=f.fn.load,Za={

},oc={

},pc=["*/"]+["*"];
try{
ka=yc.href
}catch(Rd){
ka=A.createElement("a"),ka.href="",ka=ka.href
}qa=mc.exec(ka.toLowerCase())||[];
f.fn.load=function(b,d,l){
if("string"!=typeof b&&nc)return nc.apply(this,arguments);
if(!this.length)return this;
var e,g,m,p=this,r=b.indexOf(" ");
return 0<=r&&(e=b.slice(r,b.length),b=b.slice(0,r)),f.isFunction(d)?(l=d,d=c):d&&"object"==typeof d&&(g="POST"),f.ajax({
url:b,type:g,dataType:"html",
data:d,complete:function(b,c){
l&&p.each(l,m||[b.responseText,c,b])
}
}).done(function(b){
m=arguments;
p.html(e?f("<div>").append(b.replace(Hd,"")).find(e):b)
}),this
};
f.each("ajaxStart ajaxStop ajaxComplete ajaxError ajaxSuccess ajaxSend".split(" "),function(b,c){
f.fn[c]=function(b){
return this.on(c,b)
}
});
f.each(["get","post"],function(b,d){
f[d]=function(b,l,e,g){
return f.isFunction(l)&&(g=g||e,e=l,l=c),f.ajax({
type:d,url:b,data:l,success:e,dataType:g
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
function l(b,d,j,m){
var v,q,t,y,M,C=d;
if(2!==E){
E=2;
r&&clearTimeout(r);
p=c;
g=m||"";
G.readyState=0<b?4:0;
if(j){
y=s;
m=G;
var T,Q,D,J,K=y.contents,L=y.dataTypes,O=y.responseFields;
for(Q in O)Q in j&&(m[O[Q]]=j[Q]);
for(;
"*"===L[0];
)L.shift(),
T===c&&(T=y.mimeType||m.getResponseHeader("content-type"));
if(T)for(Q in K)if(K[Q]&&K[Q].test(T)){
L.unshift(Q);
break
}if(L[0]in j)D=L[0];
else{
for(Q in j){
if(!L[0]||y.converters[Q+" "+L[0]]){
D=Q;
break
}J||(J=Q)
}D=D||J
}y=j=D?(D!==L[0]&&L.unshift(D),j[D]):void 0
}if(200<=b&&300>b||304===b)if(s.ifModified&&(M=G.getResponseHeader("Last-Modified"),M&&(f.lastModified[e]=M),M=G.getResponseHeader("Etag"),M&&(f.etag[e]=M)),304===b)C="notmodified",v=!0;
else{
var F;
a:{
v=s;
q=y;
var N,C=v.dataTypes.slice();
j=C[0];
T=
{

};
Q=0;
v.dataFilter&&(q=v.dataFilter(q,v.dataType));
if(C[1])for(F in v.converters)T[F.toLowerCase()]=v.converters[F];
for(;
t=C[++Q];
)if("*"!==t){
if("*"!==j&&j!==t){
F=T[j+" "+t]||T["* "+t];
if(!F)for(N in T)if(M=N.split(" "),M[1]===t&&(F=T[j+" "+M[0]]||T["* "+M[0]])){
!0===F?F=T[N]:!0!==T[N]&&(t=M[0],C.splice(Q--,0,t));
break
}if(!0!==F)if(F&&v["throws"])q=F(q);
else try{
q=F(q)
}catch(P){
F={
state:"parsererror",error:F?P:"No conversion from "+j+" to "+t
};
break a
}
}j=t
}F={
state:"success",data:q
}
}v=F;
C=v.state;

q=v.data;
t=v.error;
v=!t
}else if(t=C,!C||b)C="error",0>b&&(b=0);
G.status=b;
G.statusText=(d||C)+"";
v?H.resolveWith(z,[q,C,G]):H.rejectWith(z,[G,C,t]);
G.statusCode(A);
A=c;
n&&x.trigger("ajax"+(v?"Success":"Error"),[G,s,v?q:t]);
B.fireWith(z,[G,C]);
n&&(x.trigger("ajaxComplete",[G,s]),--f.active||f.event.trigger("ajaxStop"))
}
}"object"==typeof b&&(d=b,b=c);
d=d||{

};
var e,g,m,p,r,q,n,t,s=f.ajaxSetup({

},d),z=s.context||s,x=z!==s&&(z.nodeType||z instanceof f)?f(z):f.event,H=f.Deferred(),B=f.Callbacks("once memory"),
A=s.statusCode||{

},C={

},D={

},E=0,J="canceled",G={
readyState:0,setRequestHeader:function(b,c){
if(!E){
var d=b.toLowerCase();
b=D[d]=D[d]||b;
C[b]=c
}return this
},getAllResponseHeaders:function(){
return 2===E?g:null
},getResponseHeader:function(b){
var d;
if(2===E){
if(!m)for(m={

};
d=Ed.exec(g);
)m[d[1].toLowerCase()]=d[2];
d=m[b.toLowerCase()]
}return d===c?null:d
},overrideMimeType:function(b){
return E||(s.mimeType=b),this
},abort:function(b){
return b=b||J,p&&p.abort(b),l(0,b),this
}
};
H.promise(G);
G.success=G.done;

G.error=G.fail;
G.complete=B.add;
G.statusCode=function(b){
if(b){
var c;
if(2>E)for(c in b)A[c]=[A[c],b[c]];
else c=b[G.status],G.always(c)
}return this
};
s.url=((b||s.url)+"").replace(Dd,"").replace(Gd,qa[1]+"//");
s.dataTypes=f.trim(s.dataType||"*").toLowerCase().split(fa);
null==s.crossDomain&&(q=mc.exec(s.url.toLowerCase())||!1,s.crossDomain=q&&q.join(":")+(q[3]?"":"http:"===q[1]?80:443)!==qa.join(":")+(qa[3]?"":"http:"===qa[1]?80:443));
s.data&&s.processData&&"string"!=typeof s.data&&(s.data=f.param(s.data,
s.traditional));
na(Za,s,d,G);
if(2===E)return G;
n=s.global;
s.type=s.type.toUpperCase();
s.hasContent=!Fd.test(s.type);
n&&0===f.active++&&f.event.trigger("ajaxStart");
if(!s.hasContent&&(s.data&&(s.url+=(lc.test(s.url)?"&":"?")+s.data,delete s.data),e=s.url,!1===s.cache)){
q=f.now();
var K=s.url.replace(Id,"$1_="+q);
s.url=K+(K===s.url?(lc.test(s.url)?"&":"?")+"_="+q:"")
}(s.data&&s.hasContent&&!1!==s.contentType||d.contentType)&&G.setRequestHeader("Content-Type",s.contentType);
s.ifModified&&(e=e||s.url,
f.lastModified[e]&&G.setRequestHeader("If-Modified-Since",f.lastModified[e]),f.etag[e]&&G.setRequestHeader("If-None-Match",f.etag[e]));
G.setRequestHeader("Accept",s.dataTypes[0]&&s.accepts[s.dataTypes[0]]?s.accepts[s.dataTypes[0]]+("*"!==s.dataTypes[0]?", "+pc+";
 q=0.01":""):s.accepts["*"]);
for(t in s.headers)G.setRequestHeader(t,s.headers[t]);
if(!s.beforeSend||!1!==s.beforeSend.call(z,G,s)&&2!==E){
J="abort";
for(t in{
success:1,error:1,complete:1
})G[t](s[t]);
if(p=na(oc,s,d,G)){
G.readyState=1;
n&&x.trigger("ajaxSend",
[G,s]);
s.async&&0<s.timeout&&(r=setTimeout(function(){
G.abort("timeout")
},s.timeout));
try{
E=1,p.send(C,l)
}catch(L){
if(2>E)l(-1,L);
else throw L;

}
}else l(-1,"No Transport");
return G
}return G.abort()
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
f.ajaxPrefilter("json jsonp",function(d,l,e){
var g,m,p,r=d.data,q=d.url,n=!1!==d.jsonp,s=n&&Va.test(q),
t=n&&!s&&"string"==typeof r&&!(d.contentType||"").indexOf("application/x-www-form-urlencoded")&&Va.test(r);
if("jsonp"===d.dataTypes[0]||s||t)return g=d.jsonpCallback=f.isFunction(d.jsonpCallback)?d.jsonpCallback():d.jsonpCallback,m=b[g],s?d.url=q.replace(Va,"$1"+g):t?d.data=r.replace(Va,"$1"+g):n&&(d.url+=(Jd.test(q)?"&":"?")+d.jsonp+"="+g),d.converters["script json"]=function(){
return p||f.error(g+" was not called"),p[0]
},d.dataTypes[0]="json",b[g]=function(){
p=arguments
},e.always(function(){
b[g]=
m;
d[g]&&(d.jsonpCallback=l.jsonpCallback,qc.push(g));
p&&f.isFunction(m)&&m(p[0]);
p=m=c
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
send:function(l,e){
d=A.createElement("script");
d.async="async";
b.scriptCharset&&(d.charset=b.scriptCharset);
d.src=b.url;
d.onload=d.onreadystatechange=function(b,l){
if(l||!d.readyState||/loaded|complete/.test(d.readyState))d.onload=d.onreadystatechange=null,f&&d.parentNode&&f.removeChild(d),d=c,l||e(200,"success")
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
var l;
return{
send:function(e,g){
var m,p,r=d.xhr();
d.username?r.open(d.type,d.url,d.async,d.username,d.password):r.open(d.type,d.url,d.async);
if(d.xhrFields)for(p in d.xhrFields)r[p]=
d.xhrFields[p];
d.mimeType&&r.overrideMimeType&&r.overrideMimeType(d.mimeType);
!d.crossDomain&&!e["X-Requested-With"]&&(e["X-Requested-With"]="XMLHttpRequest");
try{
for(p in e)r.setRequestHeader(p,e[p])
}catch(q){

}r.send(d.hasContent&&d.data||null);
l=function(b,e){
var p,q,n,s,t;
try{
if(l&&(e||4===r.readyState))if(l=c,m&&(r.onreadystatechange=f.noop,ub&&delete ra[m]),e)4!==r.readyState&&r.abort();
else{
p=r.status;
n=r.getAllResponseHeaders();
s={

};
(t=r.responseXML)&&t.documentElement&&(s.xml=t);
try{
s.text=
r.responseText
}catch(z){

}try{
q=r.statusText
}catch(y){
q=""
}!p&&d.isLocal&&!d.crossDomain?p=s.text?200:404:1223===p&&(p=204)
}
}catch(x){
e||g(-1,x)
}s&&g(p,q,s,n)
};
d.async?4===r.readyState?setTimeout(l,0):(m=++Ld,ub&&(ra||(ra={

},f(b).unload(ub)),ra[m]=l),r.onreadystatechange=l):l()
},abort:function(){
l&&l(0,1)
}
}
}
});
var Aa,Wa,Md=/^(?:toggle|show|hide)$/,Nd=RegExp("^(?:([-+])=|)("+Ea+")([a-z%]*)$","i"),Od=/queueHooks$/,Ba=[function(b,c,d){
var l,e,g,m,p,r,q=this,n=b.style,s={

},t=[],z=b.nodeType&&H(b);
d.queue||
(p=f._queueHooks(b,"fx"),null==p.unqueued&&(p.unqueued=0,r=p.empty.fire,p.empty.fire=function(){
p.unqueued||r()
}),p.unqueued++,q.always(function(){
q.always(function(){
p.unqueued--;
f.queue(b,"fx").length||p.empty.fire()
})
}));
1===b.nodeType&&("height"in c||"width"in c)&&(d.overflow=[n.overflow,n.overflowX,n.overflowY],"inline"===f.css(b,"display")&&"none"===f.css(b,"float")&&(!f.support.inlineBlockNeedsLayout||"inline"===O(b.nodeName)?n.display="inline-block":n.zoom=1));
d.overflow&&(n.overflow="hidden",
f.support.shrinkWrapBlocks||q.done(function(){
n.overflow=d.overflow[0];
n.overflowX=d.overflow[1];
n.overflowY=d.overflow[2]
}));
for(l in c)e=c[l],Md.exec(e)&&(delete c[l],e!==(z?"hide":"show")&&t.push(l));
if(e=t.length){
g=f._data(b,"fxshow")||f._data(b,"fxshow",{

});
z?f(b).show():q.done(function(){
f(b).hide()
});
q.done(function(){
var c;
f.removeData(b,"fxshow",!0);
for(c in s)f.style(b,c,s[c])
});
for(l=0;
l<e;
l++)c=t[l],m=q.createTween(c,z?g[c]:0),s[c]=g[c]||f.style(b,c),c in g||(g[c]=m.start,z&&(m.end=m.start,
m.start="width"===c||"height"===c?1:0))
}
}],ta={
"*":[function(b,c){
var d,l,e=this.createTween(b,c),g=Nd.exec(c),m=e.cur(),p=+m||0,r=1,q=20;
if(g){
d=+g[2];
l=g[3]||(f.cssNumber[b]?"":"px");
if("px"!==l&&p){
p=f.css(e.elem,b,!0)||d||1;
do r=r||".5",p/=r,f.style(e.elem,b,p+l);
while(r!==(r=e.cur()/m)&&1!==r&&--q)
}e.unit=l;
e.start=p;
e.end=g[1]?p+(g[1]+1)*d:d
}return e
}]
};
f.Animation=f.extend(Bb,{
tweener:function(b,c){
f.isFunction(b)?(c=b,b=["*"]):b=b.split(" ");
for(var d,l=0,e=b.length;
l<e;
l++)d=b[l],ta[d]=ta[d]||
[],ta[d].unshift(c)
},prefilter:function(b,c){
c?Ba.unshift(b):Ba.push(b)
}
});
f.Tween=R;
R.prototype={
constructor:R,init:function(b,c,d,l,e,g){
this.elem=b;
this.prop=d;
this.easing=e||"swing";
this.options=c;
this.start=this.now=this.cur();
this.end=l;
this.unit=g||(f.cssNumber[d]?"":"px")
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
f.fn[c]=function(l,e,g){
return null==l||"boolean"==typeof l||!b&&f.isFunction(l)&&f.isFunction(e)?d.apply(this,arguments):this.animate(Ca(c,!0),l,e,g)
}
});
f.fn.extend({
fadeTo:function(b,c,d,f){
return this.filter(H).css("opacity",
0).show().end().animate({
opacity:c
},b,d,f)
},animate:function(b,c,d,l){
var e=f.isEmptyObject(b),g=f.speed(c,d,l);
c=function(){
var c=Bb(this,f.extend({

},b),g);
e&&c.stop(!0)
};
return e||!1===g.queue?this.each(c):this.queue(g.queue,c)
},stop:function(b,d,l){
var e=function(b){
var c=b.stop;
delete b.stop;
c(l)
};
return"string"!=typeof b&&(l=d,d=b,b=c),d&&!1!==b&&this.queue(b||"fx",[]),this.each(function(){
var c=!0,d=null!=b&&b+"queueHooks",j=f.timers,g=f._data(this);
if(d)g[d]&&g[d].stop&&e(g[d]);
else for(d in g)g[d]&&
g[d].stop&&Od.test(d)&&e(g[d]);
for(d=j.length;
d--;
)j[d].elem===this&&(null==b||j[d].queue===b)&&(j[d].anim.stop(l),c=!1,j.splice(d,1));
(c||!l)&&f.dequeue(this,b)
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
var l=b&&"object"==typeof b?f.extend({

},b):{
complete:d||!d&&c||f.isFunction(b)&&b,duration:b,
easing:d&&c||c&&!f.isFunction(c)&&c
};
l.duration=f.fx.off?0:"number"==typeof l.duration?l.duration:l.duration in f.fx.speeds?f.fx.speeds[l.duration]:f.fx.speeds._default;
if(null==l.queue||!0===l.queue)l.queue="fx";
return l.old=l.complete,l.complete=function(){
f.isFunction(l.old)&&l.old.call(this);
l.queue&&f.dequeue(this,l.queue)
},l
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
var d,l,e,g,m,p,r,q={
top:0,left:0
},n=this[0],s=n&&n.ownerDocument;
if(s)return(l=s.body)===n?f.offset.bodyOffset(n):(d=s.documentElement,f.contains(d,n)?("undefined"!=typeof n.getBoundingClientRect&&(q=n.getBoundingClientRect()),e=Cb(s),g=d.clientTop||l.clientTop||0,m=d.clientLeft||l.clientLeft||0,p=e.pageYOffset||d.scrollTop,r=e.pageXOffset||d.scrollLeft,{
top:q.top+p-g,left:q.left+r-m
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
var l=f.css(b,"position");
"static"===l&&(b.style.position="relative");
var e=f(b),g=e.offset(),m=f.css(b,"top"),p=f.css(b,"left"),r={

},q={

},n,s;
("absolute"===l||"fixed"===l)&&-1<f.inArray("auto",[m,p])?(q=e.position(),n=q.top,s=q.left):(n=parseFloat(m)||0,s=parseFloat(p)||0);
f.isFunction(c)&&(c=c.call(b,d,g));
null!=
c.top&&(r.top=c.top-g.top+n);
null!=c.left&&(r.left=c.left-g.left+s);
"using"in c?c.using.call(b,r):e.css(r)
}
};
f.fn.extend({
position:function(){
if(this[0]){
var b=this[0],c=this.offsetParent(),d=this.offset(),l=rc.test(c[0].nodeName)?{
top:0,left:0
}:c.offset();
return d.top-=parseFloat(f.css(b,"marginTop"))||0,d.left-=parseFloat(f.css(b,"marginLeft"))||0,l.top+=parseFloat(f.css(c[0],"borderTopWidth"))||0,l.left+=parseFloat(f.css(c[0],"borderLeftWidth"))||0,{
top:d.top-l.top,left:d.left-l.left
}
}
},offsetParent:function(){
return this.map(function(){
for(var b=
this.offsetParent||A.body;
b&&!rc.test(b.nodeName)&&"static"===f.css(b,"position");
)b=b.offsetParent;
return b||A.body
})
}
});
f.each({
scrollLeft:"pageXOffset",scrollTop:"pageYOffset"
},function(b,d){
var l=/Y/.test(d);
f.fn[b]=function(e){
return f.access(this,function(b,e,g){
var m=Cb(b);
if(g===c)return m?d in m?m[d]:m.document.documentElement[e]:b[e];
m?m.scrollTo(l?f(m).scrollLeft():g,l?g:f(m).scrollTop()):b[e]=g
},b,e,arguments.length,null)
}
});
f.each({
Height:"height",Width:"width"
},function(b,d){
f.each({
padding:"inner"+
b,content:d,"":"outer"+b
},function(l,e){
f.fn[e]=function(e,g){
var m=arguments.length&&(l||"boolean"!=typeof e),p=l||(!0===e||!0===g?"margin":"border");
return f.access(this,function(d,l,e){
var j;
return f.isWindow(d)?d.document.documentElement["client"+b]:9===d.nodeType?(j=d.documentElement,Math.max(d.body["scroll"+b],j["scroll"+b],d.body["offset"+b],j["offset"+b],j["client"+b])):e===c?f.css(d,l,e,p):f.style(d,l,e,p)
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
g++)if(e=c[g].e,c[g].m.length&&"object"===typeof c[g].m)for(var n=0,x=c[g].m.length;
n<x;
n++)if(d=c[g].m[n],""!==b.canPlayType(d)){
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
var MarketJS={

};

(function(){
function b(b,g,m,n){
try{
var x=window.XDomainRequest?new XDomainRequest:new XMLHttpRequest,q;
switch(b){
case "single-metric-write":q=c+"/metric/write/"+d+"/"+g+"/"+m;
break;
case "single-metric-read":q=c+"/metric/read/single/"+d+"/"+g;
break;
case "multi-metric-write":q=c+"/metric/write";
break;
case "multi-metric-read":q=c+"/metric/read/multi/"+d+"?"+g;
break;
case "leaderboard-read":q=c+"/leaderboard/read/"+d+"?"+g;
break;
case "leaderboard-write":break;
default:console.log("no mode found")
}x.onerror=
function(){
console.log(x.responseText)
};
x.onload=function(){
var b=JSON.parse(x.responseText);
n?(console.log("passing to callback ..."),n(b)):console.log(b)
};
window.XDomainRequest?x.open("GET",q):x.open("GET",q,!0);
x.send()
}catch(t){
console.log(t)
}
}var c=(9<ie?"http://":"https://")+"marketjs-gamecenter.appspot.com",d="";
MarketJS.Initialize=function(b){
d=b;
MarketJS.SingleMetric.Write("InitializeGame","1")
};
MarketJS.SingleMetric={
Write:function(c,d){
b("single-metric-write",c,d)
},Read:function(c){
b("single-metric-read",
c)
}
};
MarketJS.MultiMetric={
Write:function(b){
var g={

};
g.data=JSON.stringify(b);
g.game_key=d;
try{
$.post(c+"/metric/write",g,function(b){
console.log("Response: "+b)
})
}catch(m){
console.log(m)
}
},Read:function(c,d,m){
var n="";
for(i=0;
i<c.length;
i++)n+="metric_name=",n+=c[i],i!=c.length-1&&(n+="&");
n+=m?"&rank_ascending=yes":"&rank_ascending=no";
console.log(n);
b("multi-metric-read",n,0,d)
}
};
MarketJS.Player={

};
MarketJS.Player.Read={
Leaderboard:function(b,g,m){
b=c+"/read/player/game/leaderboard/"+b+"/"+g+
"/"+d;
g={

};
try{
$.get(b,g,m,"json")
}catch(n){
console.log(n)
}
}
};
MarketJS.Login={
Basic:function(b,g){
var m={

};
m.game_key=d;
m.login_method="basic";
for(var n in b)m[n]=b[n];
console.log("login payload:",m);
try{
$.post(c+"/login",m,g)
}catch(x){
console.log(x)
}
}
};
MarketJS.Leaderboard={
Write:function(b,g,m,n){
var x={

};
x.game_key=d;
x.player_key=b;
x.metric_name=g;
x.metric_value=m;
x.cumulative=n?"true":"false";
try{
$.post(c+"/write/leaderboard",x,function(b){
console.log("Response: "+b)
})
}catch(q){
console.log(q)
}
},
Read:function(c,d,m,n){
c="metric_name="+c+(d?"&rank_ascending=yes":"&rank_ascending=no");
c+="&metric_count=";
c+=m;
b("leaderboard-read",c,0,n)
}
};
MarketJS.Platform={
Read:function(){
var b=/iPhone/i.test(navigator.userAgent),c=/iPad/i.test(navigator.userAgent),d=/android/i.test(navigator.userAgent),n=/(iPhone|iPod|iPad).*AppleWebKit(?!.*Safari)/i.test(navigator.userAgent);
return b?"iPhone":c?"iPad":d?"Android":n?"WebView":"Web"
}
}
})();

function localJsonpCallback(b){
b.Error?console.log(b.Message):console.log(b)
}this.JSON||(this.JSON={

});

(function(){
function b(b){
return 10>b?"0"+b:b
}function c(b){
g.lastIndex=0;
return g.test(b)?'"'+b.replace(g,function(b){
var c=x[b];
return"string"===typeof c?c:"\\u"+("0000"+b.charCodeAt(0).toString(16)).slice(-4)
})+'"':'"'+b+'"'
}function d(b,e){
var l,g,r,z,x=m,C,B=e[b];
B&&"object"===typeof B&&"function"===typeof B.toJSON&&(B=B.toJSON(b));
"function"===typeof q&&(B=q.call(e,b,B));
switch(typeof B){
case "string":return c(B);
case "number":return isFinite(B)?String(B):"null";
case "boolean":case "null":return String(B);

case "object":if(!B)return"null";
m+=n;
C=[];
if("[object Array]"===Object.prototype.toString.apply(B)){
z=B.length;
for(l=0;
l<z;
l+=1)C[l]=d(l,B)||"null";
r=0===C.length?"[]":m?"[\n"+m+C.join(",\n"+m)+"\n"+x+"]":"["+C.join(",")+"]";
m=x;
return r
}if(q&&"object"===typeof q){
z=q.length;
for(l=0;
l<z;
l+=1)g=q[l],"string"===typeof g&&(r=d(g,B))&&C.push(c(g)+(m?": ":":")+r)
}else for(g in B)Object.hasOwnProperty.call(B,g)&&(r=d(g,B))&&C.push(c(g)+(m?": ":":")+r);
r=0===C.length?"{

}":m?"{
\n"+m+C.join(",\n"+m)+"\n"+
x+"
}":"{
"+C.join(",")+"
}";
m=x;
return r
}
}"function"!==typeof Date.prototype.toJSON&&(Date.prototype.toJSON=function(){
return isFinite(this.valueOf())?this.getUTCFullYear()+"-"+b(this.getUTCMonth()+1)+"-"+b(this.getUTCDate())+"T"+b(this.getUTCHours())+":"+b(this.getUTCMinutes())+":"+b(this.getUTCSeconds())+"Z":null
},String.prototype.toJSON=Number.prototype.toJSON=Boolean.prototype.toJSON=function(){
return this.valueOf()
});
var e=/[\u0000\u00ad\u0600-\u0604\u070f\u17b4\u17b5\u200c-\u200f\u2028-\u202f\u2060-\u206f\ufeff\ufff0-\uffff]/g,
g=/[\\\"\x00-\x1f\x7f-\x9f\u00ad\u0600-\u0604\u070f\u17b4\u17b5\u200c-\u200f\u2028-\u202f\u2060-\u206f\ufeff\ufff0-\uffff]/g,m,n,x={
"\b":"\\b","\t":"\\t","\n":"\\n","\f":"\\f","\r":"\\r",'"':'\\"',"\\":"\\\\"
},q;
"function"!==typeof JSON.stringify&&(JSON.stringify=function(b,c,l){
var e;
n=m="";
if("number"===typeof l)for(e=0;
e<l;
e+=1)n+=" ";
else"string"===typeof l&&(n=l);
if((q=c)&&"function"!==typeof c&&("object"!==typeof c||"number"!==typeof c.length))throw Error("JSON.stringify");
return d("",{
"":b
})
});

"function"!==typeof JSON.parse&&(JSON.parse=function(b,c){
function d(b,e){
var g,m,p=b[e];
if(p&&"object"===typeof p)for(g in p)Object.hasOwnProperty.call(p,g)&&(m=d(p,g),void 0!==m?p[g]=m:delete p[g]);
return c.call(b,e,p)
}var g;
b=String(b);
e.lastIndex=0;
e.test(b)&&(b=b.replace(e,function(b){
return"\\u"+("0000"+b.charCodeAt(0).toString(16)).slice(-4)
}));
if(/^[\],:{

}\s]*$/.test(b.replace(/\\(?:["\\\/bfnrt]|u[0-9a-fA-F]{
4
})/g,"@").replace(/"[^"\\\n\r]*"|true|false|null|-?\d+(?:\.\d*)?(?:[eE][+\-]?\d+)?/g,
"]").replace(/(?:^|:|,)(?:\s*\[)+/g,"")))return g=eval("("+b+")"),"function"===typeof c?d({
"":g
},""):g;
throw new SyntaxError("JSON.parse");

})
})();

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
var m="undefined"===typeof c.createGain?c.createGainNode():c.createGain();
m.gain.value=1;
m.connect(c.destination)
}var n=function(){
this._volume=1;
this._muted=!1;
this.usingWebAudio=d;
this.noAudio=e;
this._howls=[]
};
n.prototype={
volume:function(b){
b=
parseFloat(b);
if(0<=b&&1>=b){
this._volume=b;
d&&(m.gain.value=b);
for(var c in this._howls)if(this._howls.hasOwnProperty(c)&&!1===this._howls[c]._webAudio)for(b=0;
b<this._howls[c]._audioNode.length;
b++)this._howls[c]._audioNode[b].volume=this._howls[c]._volume*this._volume;
return this
}return d?m.gain.value:this._volume
},mute:function(){
this._setMuted(!0);
return this
},unmute:function(){
this._setMuted(!1);
return this
},_setMuted:function(b){
this._muted=b;
d&&(m.gain.value=b?0:this._volume);
for(var c in this._howls)if(this._howls.hasOwnProperty(c)&&
!1===this._howls[c]._webAudio)for(var e=0;
e<this._howls[c]._audioNode.length;
e++)this._howls[c]._audioNode[e].muted=b
}
};
var x=new n,n=null;
if(!e)var n=new Audio,q={
mp3:!!n.canPlayType("audio/mpeg;
").replace(/^no$/,""),opus:!!n.canPlayType('audio/ogg;
 codecs="opus"').replace(/^no$/,""),ogg:!!n.canPlayType('audio/ogg;
 codecs="vorbis"').replace(/^no$/,""),wav:!!n.canPlayType('audio/wav;
 codecs="1"').replace(/^no$/,""),m4a:!!(n.canPlayType("audio/x-m4a;
")||n.canPlayType("audio/aac;
")).replace(/^no$/,
""),mp4:!!(n.canPlayType("audio/x-mp4;
")||n.canPlayType("audio/aac;
")).replace(/^no$/,""),weba:!!n.canPlayType('audio/webm;
 codecs="vorbis"').replace(/^no$/,"")
};
var t=function(b){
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
x._howls.push(this);
this.load()
};
t.prototype={
load:function(){
var d=this,g=null;
if(!e){
for(var m=0;
m<d._urls.length;
m++){
var n,t;
if(d._format)n=d._format;
else if(t=d._urls[m].toLowerCase().split("?")[0],n=
(n=t.match(/.+\.([^?]+)(\?|$)/))&&2<=n.length?n:t.match(/data\:audio\/([^?]+);
/))n=n[1];
else{
d.on("loaderror");
return
}if(q[n]){
g=d._urls[m];
break
}
}if(g){
d._src=g;
if(d._webAudio){
var C=g;
if(C in b)d._duration=b[C].duration,s(d);
else{
var B=new XMLHttpRequest;
B.open("GET",C,!0);
B.responseType="arraybuffer";
B.onload=function(){
c.decodeAudioData(B.response,function(c){
c&&(b[C]=c,s(d,c))
},function(){
d.on("loaderror")
})
};
B.onerror=function(){
d._webAudio&&(d._buffer=!0,d._webAudio=!1,d._audioNode=[],delete d._gainNode,
d.load())
};
try{
B.send()
}catch(Xa){
B.onerror()
}
}
}else{
var E=new Audio;
d._audioNode.push(E);
E.src=g;
E._pos=0;
E.preload="auto";
E.volume=x._muted?0:d._volume*x.volume();
b[g]=d;
var O=function(){
d._duration=Math.ceil(10*E.duration)/10;
0===Object.getOwnPropertyNames(d._sprite).length&&(d._sprite={
_default:[0,1E3*d._duration]
});
d._loaded||(d._loaded=!0,d.on("load"));
d._autoplay&&d.play();
E.removeEventListener("canplaythrough",O,!1)
};
E.addEventListener("canplaythrough",O,!1);
E.load()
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
g._inactiveNode(function(m){
m._sprite=d;
var q=0<m._pos?m._pos:g._sprite[d][0]/1E3,n=g._sprite[d][1]/1E3-m._pos,s=!(!g._loop&&!g._sprite[d][2]),t="string"===typeof e?e:
Math.round(Date.now()*Math.random())+"",E,O={
id:t,sprite:d,loop:s
};
E=setTimeout(function(){
!g._webAudio&&s&&g.stop(O.id,O.timer).play(d,O.id);
g._webAudio&&!s&&(g._nodeById(O.id).paused=!0,g._nodeById(O.id)._pos=0);
!g._webAudio&&!s&&g.stop(O.id,O.timer);
g.on("end",t)
},1E3*n);
g._onendTimer.push(E);
O.timer=g._onendTimer[g._onendTimer.length-1];
if(g._webAudio){
E=g._sprite[d][0]/1E3;
var L=g._sprite[d][1]/1E3;
m.id=t;
m.paused=!1;
E=[s,E,L];
L=g._nodeById(t);
L.bufferSource=c.createBufferSource();
L.bufferSource.buffer=
b[g._src];
L.bufferSource.connect(L.panner);
L.bufferSource.loop=E[0];
E[0]&&(L.bufferSource.loopStart=E[1],L.bufferSource.loopEnd=E[1]+E[2]);
L.bufferSource.playbackRate.value=g._rate;
g._playStart=c.currentTime;
m.gain.value=g._volume;
"undefined"===typeof m.bufferSource.start?m.bufferSource.noteGrainOn(0,q,n):m.bufferSource.start(0,q,n)
}else if(4===m.readyState)m.id=t,m.currentTime=q,m.muted=x._muted,m.volume=g._volume*x.volume(),setTimeout(function(){
m.play()
},0);
else{
g._clearEndTimer(E);
var za=d,na=
e,sa=function(){
g.play(za,na);
m.removeEventListener("canplaythrough",sa,!1)
};
m.addEventListener("canplaythrough",sa,!1);
return g
}g.on("play");
"function"===typeof e&&e(t);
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
b*x.volume());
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
var m=e?g._nodeById(e):g._activeNode();
m&&(g._pos3d=[b,c,d],m.panner.setPosition(b,c,d))
}
}else return g._pos3d;
return g
},fade:function(b,c,d,
e,g){
var m=this,q=Math.abs(b-c),n=b>c?"down":"up",q=q/0.01,s=d/q;
if(!m._loaded)return m.on("load",function(){
m.fade(b,c,d,e,g)
}),m;
m.volume(b,g);
for(var t=1;
t<=q;
t++)(function(){
var b=Math.round(1E3*(m._volume+("up"===n?0.01:-0.01)*t))/1E3;
setTimeout(function(){
m.volume(b,g);
b===c&&e&&e()
},s*t)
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
b[d].connect(m);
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
c=x._howls.indexOf(this);
null!==c&&0<=c&&x._howls.splice(c,1);
delete b[this._src]
}
};
if(d)var s=function(b,c){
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
Howler:x,Howl:t
}
});
"undefined"!==typeof exports&&(exports.Howler=x,exports.Howl=t);
window.Howler=x;
window.Howl=t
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
var m=ig.$new("canvas");
m.width=b.width;
m.height=b.height;
var n=m.getContext("2d");
ig.System.SCALE.CRISP(m,n);
var x=ig.getVendorAttribute(n,"backingStorePixelRatio")||1;
ig.normalizeVendorAttribute(n,"getImageDataHD");
var C=b.width/x,B=b.height/x;
m.width=Math.ceil(C);
m.height=Math.ceil(B);
n.drawImage(b,
0,0,C,B);
return 1===x?n.getImageData(c,d,e,g):n.getImageDataHD(c,d,e,g)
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
var m=e++;
g[m]=!0;
var l=function(){
g[m]&&(b.requestAnimationFrame(l,d),c())
};
b.requestAnimationFrame(l,d);
return m
};
b.ig.clearAnimation=function(b){
delete g[b]
}
}else b.ig.setAnimation=function(c){
return b.setInterval(c,1E3/60)
},b.ig.clearAnimation=function(c){
b.clearInterval(c)
};
var m=!1,n=/xyz/.test(function(){
xyz
})?/\bparent\b/:
/.*/;
b.ig.Class=function(){

};
var x=function(b){
var c=this.prototype,d={

},e;
for(e in b)"function"==typeof b[e]&&"function"==typeof c[e]&&n.test(b[e])?(d[e]=c[e],c[e]=function(b,c){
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
if(!m){
if(this.staticInstantiate){
var b=this.staticInstantiate.apply(this,arguments);
if(b)return b
}for(var c in this)"object"==typeof this[c]&&(this[c]=
ig.copy(this[c]));
this.init&&this.init.apply(this,arguments)
}return this
}var e=this.prototype;
m=!0;
var g=new this;
m=!1;
for(var p in c)g[p]="function"==typeof c[p]&&"function"==typeof e[p]&&n.test(c[p])?function(b,c){
return function(){
var d=this.parent;
this.parent=e[b];
var g=c.apply(this,arguments);
this.parent=d;
return g
}
}(p,c[p]):c[p];
d.prototype=g;
d.constructor=d;
d.extend=b.ig.Class.extend;
d.inject=x;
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
for(var m=g.getContext("2d"),n=m.getImageData(0,0,c,d),x=0;
x<d;
x++)for(var q=0;
q<c;
q++){
var t=4*(Math.floor(x/b)*this.width+Math.floor(q/b)),s=4*(x*c+q);
n.data[s]=e.data[t];
n.data[s+1]=e.data[t+1];
n.data[s+2]=e.data[t+2];
n.data[s+3]=e.data[t+3]
}m.putImageData(n,0,0);
this.data=
g
},draw:function(b,c,d,e,g,m){
if(this.loaded){
var n=ig.system.scale;
g=(g?g:this.width)*n;
m=(m?m:this.height)*n;
ig.system.context.drawImage(this.data,d?d*n:0,e?e*n:0,g,m,ig.system.getDrawPos(b),ig.system.getDrawPos(c),g,m);
ig.Image.drawCount++
}
},drawTile:function(b,c,d,e,g,m,n){
g=g?g:e;
if(this.loaded&&!(e>this.width||g>this.height)){
var x=ig.system.scale,q=Math.floor(e*x),t=Math.floor(g*x),s=m?-1:1,l=n?-1:1;
if(m||n)ig.system.context.save(),ig.system.context.scale(s,l);
ig.system.context.drawImage(this.data,
Math.floor(d*e)%this.width*x,Math.floor(d*e/this.width)*g*x,q,t,ig.system.getDrawPos(b)*s-(m?q:0),ig.system.getDrawPos(c)*l-(n?t:0),q,t);
(m||n)&&ig.system.context.restore();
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
0!=c.data[m]?e++:0==c.data[m]&&e&&(this.widthMap.push(e),this.indices.push(g-e),d++,e=0)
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
}var m=new Audio(e);
d&&(m.addEventListener("canplaythrough",function x(c){
m.removeEventListener("canplaythrough",x,!1);
d(b,!0,c)
},!1),m.addEventListener("error",function(c){
d(b,!0,c)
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

},voSoundsToLoad:[],sfxVolume:1,musicVolume:1,sfxSoundsToLoad:[{
name:"staticSound",path:"media/audio/play/static"
},{
name:"openingSound",path:"media/audio/opening/opening"
},{
name:"kittyopeningSound",path:"media/audio/opening/kittyopening"
},
{
name:"click",path:"media/audio/click"
},{
name:"fail",path:"media/audio/fail"
},{
name:"jump",path:"media/audio/jump"
},{
name:"energy",path:"media/audio/energy"
},{
name:"step",path:"media/audio/step"
},{
name:"thump",path:"media/audio/thump"
}],debug:!1,init:function(){
ig.ua.mobile?(this.initSfx(),this.setupJukebox()):(this.initSfx(),this.setupDesktopMusic());
this.stopBackgroundMusic();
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
ig.ua.mobile?(this.pausePosition=this.jukebox.player.pause(),
this.bgmPlaying=!1):(this.bgmPlaying=!1,ig.music.pause())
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
ig.game&&ig.game.resumeGame();
ig.soundHandler&&ig.soundHandler.focusBlurUnmute()
}),$(window).blur(function(){
ig.game&&ig.game.pauseGame();
ig.soundHandler&&ig.soundHandler.focusBlurMute()
})):(window.onfocus=function(){
ig.game&&ig.game.resumeGame();
ig.soundHandler&&ig.soundHandler.focusBlurUnmute()
},window.onblur=function(){
ig.game&&ig.game.pauseGame();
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
ig.main=function(b,c,d,e,g,m,n){
ig.system=new ig.System(b,d,e,g,m||1);
ig.input=new ig.Input;
ig.soundManager=new ig.SoundManager;
ig.music=new ig.Music;
ig.ready=!0;
ig.soundHandler=new ig.SoundHandler;
(new (n||ig.Loader)(c,ig.resources)).load()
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
for(var m in this.tiledef)m|0>this.lastSlope&&(this.lastSlope=m|0)
},trace:function(b,c,g,m,n,x){
var q={
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:b,y:c
},tile:{
x:0,y:0
}
},t=Math.ceil(Math.max(Math.abs(g),Math.abs(m))/this.tilesize);
if(1<t)for(var s=g/t,l=m/t,p=0;
p<t&&(s||l)&&!(this._traceStep(q,
b,c,s,l,n,x,g,m,p),b=q.pos.x,c=q.pos.y,q.collision.x&&(g=s=0),q.collision.y&&(m=l=0),q.collision.slope);
p++);
else this._traceStep(q,b,c,g,m,n,x,g,m,0);
return q
},_traceStep:function(b,c,g,m,n,x,q,t,s,l){
b.pos.x+=m;
b.pos.y+=n;
var p=0;
if(m){
var r=0<m?x:0,z=0>m?this.tilesize:0,p=Math.max(Math.floor(g/this.tilesize),0),H=Math.min(Math.ceil((g+q)/this.tilesize),this.height);
m=Math.floor((b.pos.x+r)/this.tilesize);
var C=Math.floor((c+r)/this.tilesize);
if(0<l||m==C||0>C||C>=this.width)C=-1;
if(0<=m&&m<this.width)for(var B=
p;
B<H&&!(-1!=C&&(p=this.data[B][C],1<p&&p<=this.lastSlope&&this._checkTileDef(b,p,c,g,t,s,x,q,C,B)));
B++)if(p=this.data[B][m],1==p||p>this.lastSlope||1<p&&this._checkTileDef(b,p,c,g,t,s,x,q,m,B)){
if(1<p&&p<=this.lastSlope&&b.collision.slope)break;
b.collision.x=!0;
b.tile.x=p;
c=b.pos.x=m*this.tilesize-r+z;
t=0;
break
}
}if(n){
r=0<n?q:0;
n=0>n?this.tilesize:0;
p=Math.max(Math.floor(b.pos.x/this.tilesize),0);
z=Math.min(Math.ceil((b.pos.x+x)/this.tilesize),this.width);
B=Math.floor((b.pos.y+r)/this.tilesize);

H=Math.floor((g+r)/this.tilesize);
if(0<l||B==H||0>H||H>=this.height)H=-1;
if(0<=B&&B<this.height)for(m=p;
m<z&&!(-1!=H&&(p=this.data[H][m],1<p&&p<=this.lastSlope&&this._checkTileDef(b,p,c,g,t,s,x,q,m,H)));
m++)if(p=this.data[B][m],1==p||p>this.lastSlope||1<p&&this._checkTileDef(b,p,c,g,t,s,x,q,m,B)){
if(1<p&&p<=this.lastSlope&&b.collision.slope)break;
b.collision.y=!0;
b.tile.y=p;
b.pos.y=B*this.tilesize-r+n;
break
}
}
},_checkTileDef:function(b,c,g,m,n,x,q,t,s,l){
var p=this.tiledef[c];
if(!p)return!1;
c=(p[2]-
p[0])*this.tilesize;
var r=(p[3]-p[1])*this.tilesize,z=p[4];
q=g+n+(0>r?q:0)-(s+p[0])*this.tilesize;
t=m+x+(0<c?t:0)-(l+p[1])*this.tilesize;
if(0<c*t-r*q){
if(0>n*-r+x*c)return z;
s=Math.sqrt(c*c+r*r);
l=r/s;
s=-c/s;
var H=q*l+t*s,p=l*H,H=s*H;
if(p*p+H*H>=n*n+x*x)return z||0.5>c*(t-x)-r*(q-n);
b.pos.x=g+n-p;
b.pos.y=m+x-H;
b.collision.slope={
x:c,y:r,nx:l,ny:s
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
var b=this.width*this.tilesize*ig.system.scale,c=this.height*this.tilesize*ig.system.scale,d=Math.ceil(b/this.chunkSize),e=Math.ceil(c/this.chunkSize);
this.preRenderedChunks=[];
for(var g=0;
g<e;
g++){
this.preRenderedChunks[g]=[];
for(var m=0;
m<d;
m++)this.preRenderedChunks[g][m]=this.preRenderChunk(m,g,m==d-1?b-m*this.chunkSize:this.chunkSize,g==e-1?c-g*this.chunkSize:this.chunkSize)
}
},preRenderChunk:function(b,
c,d,e){
var g=d/this.tilesize/ig.system.scale+1,m=e/this.tilesize/ig.system.scale+1,n=b*this.chunkSize/ig.system.scale%this.tilesize,x=c*this.chunkSize/ig.system.scale%this.tilesize;
b=Math.floor(b*this.chunkSize/this.tilesize/ig.system.scale);
c=Math.floor(c*this.chunkSize/this.tilesize/ig.system.scale);
var q=ig.$new("canvas");
q.width=d;
q.height=e;
d=ig.system.context;
ig.system.context=q.getContext("2d");
for(e=0;
e<g;
e++)for(var t=0;
t<m;
t++)if(e+b<this.width&&t+c<this.height){
var s=this.data[t+c][e+b];

s&&this.tiles.drawTile(e*this.tilesize-n,t*this.tilesize-x,s-1,this.tilesize)
}ig.system.context=d;
return q
},draw:function(){
this.tiles.loaded&&this.enabled&&(this.preRender?this.drawPreRendered():this.drawTiled())
},drawPreRendered:function(){
this.preRenderedChunks||this.preRenderMapToChunks();
var b=ig.system.getDrawPos(this.scroll.x),c=ig.system.getDrawPos(this.scroll.y);
this.repeat&&(b%=this.width*this.tilesize*ig.system.scale,c%=this.height*this.tilesize*ig.system.scale);
var d=Math.max(Math.floor(b/
this.chunkSize),0),e=Math.max(Math.floor(c/this.chunkSize),0),g=Math.ceil((b+ig.system.realWidth)/this.chunkSize),m=Math.ceil((c+ig.system.realHeight)/this.chunkSize),n=this.preRenderedChunks[0].length,x=this.preRenderedChunks.length;
this.repeat||(g=Math.min(g,n),m=Math.min(m,x));
for(var q=0;
e<m;
e++){
for(var t=0,s=d;
s<g;
s++){
var l=this.preRenderedChunks[e%x][s%n],p=-b+s*this.chunkSize-t,r=-c+e*this.chunkSize-q;
ig.system.context.drawImage(l,p,r);
ig.Image.drawCount++;
this.debugChunks&&(ig.system.context.strokeStyle=
"#f0f",ig.system.context.strokeRect(p,r,this.chunkSize,this.chunkSize));
this.repeat&&l.width<this.chunkSize&&p+l.width<ig.system.realWidth&&(t=this.chunkSize-l.width,g++)
}this.repeat&&l.height<this.chunkSize&&r+l.height<ig.system.realHeight&&(q=this.chunkSize-l.height,m++)
}
},drawTiled:function(){
for(var b=0,c=null,d=(this.scroll.x/this.tilesize).toInt(),e=(this.scroll.y/this.tilesize).toInt(),g=this.scroll.x%this.tilesize,m=this.scroll.y%this.tilesize,n=-g-this.tilesize,g=ig.system.width+this.tilesize-
g,x=ig.system.height+this.tilesize-m,q=-1,m=-m-this.tilesize;
m<x;
q++,m+=this.tilesize){
var t=q+e;
if(t>=this.height||0>t){
if(!this.repeat)continue;
t=0<t?t%this.height:(t+1)%this.height+this.height-1
}for(var s=-1,l=n;
l<g;
s++,l+=this.tilesize){
b=s+d;
if(b>=this.width||0>b){
if(!this.repeat)continue;
b=0<b?b%this.width:(b+1)%this.width+this.width-1
}if(b=this.data[t][b])(c=this.anims[b-1])?c.draw(l,m):this.tiles.drawTile(l,m,b-1,this.tilesize)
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

},g=Math.floor(d.pos.y/this.cellSize),m=Math.floor((d.pos.x+d.size.x)/this.cellSize)+1,n=Math.floor((d.pos.y+d.size.y)/this.cellSize)+1,x=Math.floor(d.pos.x/this.cellSize);
x<m;
x++)for(var q=g;
q<n;
q++)if(b[x])if(b[x][q]){
for(var t=b[x][q],s=0;
s<t.length;
s++)d.touches(t[s])&&!e[t[s].id]&&(e[t[s].id]=!0,ig.Entity.checkPair(d,t[s]));
t.push(d)
}else b[x][q]=[d];
else b[x]={

},b[x][q]=[d]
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
m=g.getContext("2d"),n=c.tiles.width*e,x=c.tiles.height*e,q=n/c.tilesize;
m.drawImage(c.tiles.data,0,0,n,x,0,0,q,x/c.tilesize);
m=ig.$new("canvas");
m.width=c.width*e;
m.height=c.height*e;
var t=m.getContext("2d");
ig.game.clearColor&&(t.fillStyle=ig.game.clearColor,t.fillRect(0,0,n,x));
for(x=n=0;
x<c.width;
x++)for(var s=0;
s<c.height;
s++)(n=c.data[s][x])&&t.drawImage(g,Math.floor((n-1)*e%q),Math.floor((n-1)*e/q)*e,e,e,x*e,s*e,e,e);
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
g.appendChild(m);
g.appendChild(q);
b.container.appendChild(g)
},afterRun:function(){
for(var b=ig.system.scale,c=0;
c<this.maps.length;
c++){
var d=this.maps[c],e=this.mapScreens[c];
if(d&&e){
var g=d.scroll.x/d.tilesize,m=d.scroll.y/d.tilesize;
d.repeat&&(g%=d.width,m%=d.height);
e.style.left=g*b+
"px";
e.style.top=m*b+"px"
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
var m=ig.$new("span");
m.className="ig_debug_legend";
m.appendChild(e);
m.appendChild(document.createTextNode(c+" ("));
m.appendChild(g);
m.appendChild(document.createTextNode("ms)"));
this.container.appendChild(m);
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
loadingBgImage:new ig.Image("media/graphics/game/loading/loading-bg.jpg"),loadingBarImage:new ig.Image("media/graphics/game/loading/loading-bar.png"),loadingBarSize:{
x:228,y:15
},init:function(b,c){
this.parent(b,c);
ig.ua.mobile&&_SETTINGS.Ad.Mobile.Preroll.Enabled&&MobileAdInGamePreroll.Initialize();
ig.system.context.font="18px mouser, Helvetica, Verdana"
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
this.customAnim.currentFrame<this.customAnim.sequence.length?this.customAnim.currentFrame++:this.customAnim.currentFrame=0;
this.customAnim.gotoFrame(this.customAnim.currentFrame)
},
draw:function(){
this._drawStatus+=(this.status-this._drawStatus)/5;
ig.system.context.fillStyle="#000";
ig.system.context.fillRect(0,0,ig.system.width,ig.system.height);
this.loadingBgImage.draw(0,0);
this.loadingBarImage.draw(206,384,0,0,this.loadingBarSize.x*this._drawStatus,this.loadingBarSize.y)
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

},n={

},x=0,q=!1,t=!1,s=!1;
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
x=0;
-1==b.tweens.indexOf(this)&&b.tweens.push(this);
t=!0;
q=new ig.Timer;
for(var d in c)this.initEnd(d,c,m);
for(d in m)this.initStart(d,m,b,g),this.initDelta(d,n,b,m)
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
if(!t)return!1;
if(this.delay){
if(q.delta()<this.delay)return;
this.delay=0;
q.reset()
}if(this.paused||this.complete)return!1;
var c=(q.delta()+x)/this.duration,c=1<c?1:c,d=this.easing(c);
for(property in n)this.propUpdate(property,b,g,n,d);
if(1<=c){
if(0==this.loopNum||
!this.loop){
this.complete=!0;
if(this.onComplete)this.onComplete();
s&&s.start();
return!1
}if(this.loop==ig.Tween.Loop.Revert){
for(property in g)this.propSet(property,g,b);
x=0;
q.reset();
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
for(property in m)this.initDelta(property,n,b,m);
x=0;
q.reset();
-1!=this.loopNum&&this.loopNum--
}
}
};
this.pause=function(){
this.paused=!0;
x+=q.delta()
};
this.resume=function(){
this.paused=
!1;
q.reset()
};
this.stop=function(b){
b&&(this.loop=this.complete=this.paused=!1,x+=d,this.update());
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
start:0,end:8.25,loop:!0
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
var g=ig.$new("div");
g.id=b;
document.body.appendChild(g);
$("#"+g.id).css("float","left");
$("#"+g.id).css("position","absolute");
if(ig.ua.mobile){
var m=window.innerHeight/mobileHeight,n=window.innerWidth/mobileWidth;
$("#"+g.id).css("left",this.pos.x*n);
$("#"+g.id).css("top",this.pos.y*m);
$("#"+g.id).css("width",this.size.x*n);
$("#"+g.id).css("height",this.size.y*m)
}else m=w/2-destW/2,n=h/2-destH/2,console.log(m,n),$("#"+g.id).css("left",m+this.pos.x*multiplier),$("#"+g.id).css("top",n+this.pos.y*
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
this.parent()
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

centralize=!1;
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
var m=window.innerHeight/mobileHeight,n=window.innerWidth/
mobileWidth;
$("#"+g.id).css("left",this.pos.x*n);
$("#"+g.id).css("top",this.pos.y*m);
$("#"+g.id).css("width",this.size.x*n);
$("#"+g.id).css("height",this.size.y*m)
}else m=w/2-destW/2,n=h/2-destH/2,console.log(m,n),$("#"+g.id).css("left",m+this.pos.x*multiplier),$("#"+g.id).css("top",n+this.pos.y*multiplier),$("#"+g.id).css("width",this.size.x*multiplier),$("#"+g.id).css("height",this.size.y*multiplier);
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
size:{
x:90,y:79
},init:function(b,c,d){
this.parent(b,c,d)
},ready:function(){
setTimeout(this.spawnDiv(),5)
},spawnDiv:function(){
this.canSpawnDiv||(this.canSpawnDiv=!0,_SETTINGS.MoreGames.Enabled?this.checkClickableLayer(this.divLayerName?this.divLayerName:"more-games",_SETTINGS.MoreGames.Link,!0):this.kill())
},doesClickableLayerExist:function(b){
for(k in dynamicClickableEntityDivs)if(k==
b)return!0;
return!1
},checkClickableLayer:function(b,c,d){
"undefined"==typeof wm&&(this.doesClickableLayerExist(b)?(ig.game.showOverlay([b]),$("#"+b).find("[href]").attr("href",c),ig.ua.mobile?(c=window.innerHeight/mobileHeight,d=window.innerWidth/mobileWidth,$("#"+b).css("left",this.pos.x*d),$("#"+b).css("top",this.pos.y*c),$("#"+b).css("width",this.size.x*d),$("#"+b).css("height",this.size.y*c)):(c=document.getElementById("game").offsetLeft,d=document.getElementById("game").offsetTop,$("#"+b).css("left",
c+this.pos.x*multiplier),$("#"+b).css("top",d+this.pos.y*multiplier),$("#"+b).css("width",this.size.x*multiplier),$("#"+b).css("height",this.size.y*multiplier))):this.createClickableOutboundLayer(b,c,"media/graphics/misc/invisible.png",d))
},createClickableOutboundLayer:function(b,c,d,e){
var g=ig.$new("div");
g.id=b;
document.body.appendChild(g);
$("#"+g.id).css("float","left");
$("#"+g.id).css("position","absolute");
if(ig.ua.mobile){
var m=window.innerHeight/mobileHeight,n=window.innerWidth/mobileWidth;

$("#"+g.id).css("left",this.pos.x*n);
$("#"+g.id).css("top",this.pos.y*m);
$("#"+g.id).css("width",this.size.x*n);
$("#"+g.id).css("height",this.size.y*m)
}else m=document.getElementById("game").offsetLeft,n=document.getElementById("game").offsetTop,$("#"+g.id).css("left",m+this.pos.x*multiplier),$("#"+g.id).css("top",n+this.pos.y*multiplier),$("#"+g.id).css("width",this.size.x*multiplier),$("#"+g.id).css("height",this.size.y*multiplier);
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
},hide:function(){
var b="more-games";
this.divLayerName&&(b=this.divLayerName);
document.getElementById(b).style.visibility="hidden";
$("#"+b).hide();

this.currentAnim=null
},show:function(){
var b="more-games";
this.divLayerName&&(b=this.divLayerName);
document.getElementById(b).style.visibility="visible";
$("#"+b).show();
this.currentAnim=this.anims.idle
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
var g=ig.$new("div");
g.id=b;
document.body.appendChild(g);
$("#"+g.id).css("float","left");
$("#"+g.id).css("width",this.size.x*multiplier);
$("#"+g.id).css("height",this.size.y*multiplier);
$("#"+g.id).css("position","absolute");
var m=w/2-destW/2,n=h/
2-destH/2;
w==mobileWidth?($("#"+g.id).css("left",this.pos.x),$("#"+g.id).css("top",this.pos.y)):($("#"+g.id).css("left",m+this.pos.x*multiplier),$("#"+g.id).css("top",n+this.pos.y*multiplier));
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

ig.module("game.entities.home-control").requires("impact.entity").defines(function(){
EntityHomeControl=ig.Entity.extend({
zIndex:100,bgImage:new ig.Image("media/graphics/game/mainmenu/mainbg.jpg"),startGameRect:{
x:197,y:274,w:132,h:162
},settingsRect:{
x:303,y:307,w:90,h:78
},moreGamesRect:{
x:461,y:256,w:90,h:79
},instructionsRect:{
x:91,y:261,w:90,h:79
},instructionsBgImage:new ig.Image("media/graphics/game/mainmenu/instructions.png"),instructionsDesktopBgImage:new ig.Image("media/graphics/game/mainmenu/instructions-desktop.png"),
instructionsCloseRect:{
x:532,y:89,w:34,h:33
},showInstructions:!1,pointer:null,moregamesButton:null,settingsBgImage:new ig.Image("media/graphics/game/menu/settingsbg.png"),sliderKnobImage:new ig.Image("media/graphics/game/menu/sliderknob.png"),closeButtonRect:{
x:401,y:170,w:26,h:26
},soundKnobRect:{
x:295,y:209,w:126,h:56
},musicKnobRect:{
x:295,y:256,w:126,h:56
},showSettings:!1,lockToSoundRect:!1,lockToMusicRect:!1,moreGamesButton:null,init:function(b,c,d){
this.parent(b,c,d)
},ready:function(){
this.pointer=
ig.game.getEntitiesByType(EntityPointer)[0];
this.moreGamesButton=ig.game.getEntitiesByType(EntityButtonMoreGames)[0]
},draw:function(){
this.bgImage.draw(this.pos.x-this.offset.x-ig.game._rscreen.x,this.pos.y-this.offset.y-ig.game._rscreen.y);
if(this.showInstructions)ig.system.context.globalAlpha=0.5,ig.system.context.fillStyle="#000000",ig.system.context.fillRect(0,0,ig.system.width,ig.system.height),ig.system.context.globalAlpha=1,ig.ua.mobile?this.instructionsBgImage.draw(this.pos.x-this.offset.x-
ig.game._rscreen.x,this.pos.y-this.offset.y-ig.game._rscreen.y):this.instructionsDesktopBgImage.draw(this.pos.x-this.offset.x-ig.game._rscreen.x,this.pos.y-this.offset.y-ig.game._rscreen.y);
else if(this.drawSettings){
ig.system.context.globalAlpha=0.5;
ig.system.context.fillStyle="#000000";
ig.system.context.fillRect(0,0,ig.system.width,ig.system.height);
ig.system.context.globalAlpha=1;
this.settingsBgImage.draw(this.pos.x-this.offset.x-ig.game._rscreen.x,this.pos.y-this.offset.y-ig.game._rscreen.y);

var b=this.sliderKnobImage.width,c=(this.soundKnobRect.w-b)*ig.soundHandler.sfxVolume;
this.sliderKnobImage.draw(this.soundKnobRect.x+c+this.pos.x-this.offset.x-ig.game._rscreen.x,this.soundKnobRect.y+this.pos.y-this.offset.y-ig.game._rscreen.y);
c=(this.musicKnobRect.w-b)*ig.soundHandler.musicVolume;
this.sliderKnobImage.draw(this.musicKnobRect.x+c+this.pos.x-this.offset.x-ig.game._rscreen.x,this.musicKnobRect.y+this.pos.y-this.offset.y-ig.game._rscreen.y)
}
},aabbCheck:function(b,c){
return b.x+b.w>c.x&&
b.x<c.x+c.w&&b.y+b.h>c.y&&b.y<c.y+c.h?!0:!1
},checkMainClicks:function(){
if(ig.input.released("click")){
this.pointer.refreshPos();
var b={

};
b.x=this.pointer.pos.x;
b.y=this.pointer.pos.y;
b.w=this.pointer.size.x;
b.h=this.pointer.size.y;
if(this.aabbCheck(b,this.startGameRect)){
this.moreGamesButton.hide();
ig.game.director.loadLevel(2);
try{
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.click)
}catch(c){
console.log(c)
}
}else if(this.aabbCheck(b,this.settingsRect)){
this.moreGamesButton.hide();
this.drawSettings=
!0;
try{
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.click)
}catch(d){
console.log(d)
}
}else if(this.aabbCheck(b,this.moreGamesRect))try{
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.click)
}catch(e){
console.log(e)
}else if(this.aabbCheck(b,this.instructionsRect)){
this.moreGamesButton.hide();
this.showInstructions=!0;
try{
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.click)
}catch(g){
console.log(g)
}
}
}
},checkInstructionClicks:function(){
if(ig.input.released("click")){
this.pointer.refreshPos();

var b={

};
b.x=this.pointer.pos.x;
b.y=this.pointer.pos.y;
b.w=this.pointer.size.x;
b.h=this.pointer.size.y;
if(this.aabbCheck(b,this.instructionsCloseRect)){
this.moreGamesButton.show();
this.showInstructions=!1;
try{
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.click)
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
b.h=this.pointer.size.y;
this.aabbCheck(b,this.soundKnobRect)?this.lockToSoundRect=!0:this.aabbCheck(b,this.musicKnobRect)&&(this.lockToMusicRect=!0)
}else if(this.pointer.isReleased)if(this.lockToMusicRect=this.lockToSoundRect=!1,this.pointer.refreshPos(),b={

},b.x=this.pointer.pos.x,b.y=this.pointer.pos.y,b.w=this.pointer.size.x,b.h=this.pointer.size.y,this.aabbCheck(b,this.soundKnobRect))try{
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.click)
}catch(c){
console.log(c)
}else if(this.aabbCheck(b,
this.musicKnobRect))try{
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.click)
}catch(d){
console.log(d)
}if(this.lockToSoundRect){
var b=this.sliderKnobImage.width/2,e=this.pointer.pos.x+this.pointer.size.x/2-this.soundKnobRect.x;
e<b&&(e=b);
e>this.soundKnobRect.w-b&&(e=this.soundKnobRect.w-b);
e=(e-b)/(this.soundKnobRect.w-b-b);
ig.soundHandler.setSfxVolume(e);
ig.game.savePlayerStats()
}else this.lockToMusicRect&&(b=this.sliderKnobImage.width/2,e=this.pointer.pos.x+this.pointer.size.x/2-this.soundKnobRect.x,
e<b&&(e=b),e>this.soundKnobRect.w-b&&(e=this.soundKnobRect.w-b),e=(e-b)/(this.soundKnobRect.w-b-b),ig.soundHandler.setMusicVolume(e),ig.game.savePlayerStats());
if(ig.input.released("click")&&(this.pointer.refreshPos(),b={

},b.x=this.pointer.pos.x,b.y=this.pointer.pos.y,b.w=this.pointer.size.x,b.h=this.pointer.size.y,this.aabbCheck(b,this.closeButtonRect))){
this.moreGamesButton.show();
this.drawSettings=!1;
try{
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.click)
}catch(g){
console.log(g)
}
}
},update:function(){
this.drawSettings?
this.checkSettingsClicks():this.showInstructions?this.checkInstructionClicks():this.checkMainClicks()
}
})
});
ig.baked=!0;
ig.module("game.levels.home").requires("impact.image","game.entities.home-control","game.entities.button-more-games","game.entities.pointer-selector").defines(function(){
LevelHome={
entities:[{
type:"EntityHomeControl",x:0,y:0
},{
type:"EntityButtonMoreGames",x:461,y:256
},{
type:"EntityPointerSelector",x:-20,y:-20
}],layer:[]
}
});
ig.baked=!0;

ig.module("game.entities.game-character").requires("impact.entity").defines(function(){
EntityGameCharacter=ig.Entity.extend({
zIndex:200,size:{
x:63,y:73
},offset:{
x:20,y:13
},animSheet:new ig.AnimationSheet("media/graphics/game/char/monkey.png",110,94),control:null,pointer:null,weight:2E3,isJumping:!1,jumpStage:0,velY:0,isDropping:!1,dropFrom:[],isStopped:!1,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("jump",0.1,[0]);
this.addAnim("run",0.1,[4,5,6,7]);
this.addAnim("idle",0.1,[4]);
this.addAnim("ko",
0.1,[1,2,1,3]);
this.currentAnim=this.anims.run
},ready:function(){
this.control=ig.game.getEntitiesByType(EntityGameControl)[0];
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0]
},draw:function(){
this.parent()
},update:function(){
if(this.control&&!this.control.gamePaused)if(this.parent(),this.isJumping)this.pos.y+=this.velY*ig.system.tick,this.checkJumpCollisions(),this.pos.y+this.size.y>this.control.floorLine&&(this.pos.y=this.control.floorLine-this.size.y,this.isJumping=!1,this.velY=this.jumpStage=
0,this.isStopped||(this.currentAnim=this.anims.run.rewind())),this.velY+=this.weight*ig.system.tick;
else if(this.isDropping)this.pos.y+=this.velY*ig.system.tick,this.checkDropCollisions(),this.velY+=this.weight*ig.system.tick;
else if(!this.isStopped&&ig.soundHandler.step&&0==ig.soundHandler.step.pos())try{
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.step)
}catch(b){
console.log(b)
}
},jump:function(){
this.isDropping&&(this.isDropping=!1,this.velY=0);
1<this.jumpStage||(this.isJumping=!0,this.currentAnim=
this.anims.jump.rewind(),0==this.jumpStage?this.velY+=-650:1==this.jumpStage&&(this.velY+=-450),this.jumpStage+=1,ig.soundHandler.step&&0!=ig.soundHandler.step.pos()&&ig.soundHandler.step.stop())
},drop:function(){
if(!this.isDropping&&this.control&&!(this.control.floorLine<=this.pos.y+this.size.y)){
this.isDropping=!0;
this.currentAnim=this.anims.jump.rewind();
var b={

};
b.x=this.pos.x;
b.y=this.pos.y+this.size.y;
b.w=2*this.size.x;
b.h=1;
for(var c=0;
c<this.control.platforms.length;
c++){
var d=this.control.platforms[c],
e={

};
e.x=d.pos.x;
e.y=d.pos.y;
e.w=d.size.x;
e.h=d.size.y;
this.aabbCheck(b,e)&&this.dropFrom.push(d)
}this.velY=this.weight*ig.system.tick;
ig.soundHandler.step&&0!=ig.soundHandler.step.pos()&&ig.soundHandler.step.stop()
}
},stop:function(){
this.isStopped=!0;
this.currentAnim=this.anims.ko.rewind();
ig.soundHandler.step&&0!=ig.soundHandler.step.pos()&&ig.soundHandler.step.stop()
},aabbCheck:function(b,c){
return b.x+b.w>c.x&&b.x<c.x+c.w&&b.y+b.h>c.y&&b.y<c.y+c.h?!0:!1
},checkJumpCollisions:function(){
if(!this.control||
0>=this.velY)return!1;
var b=this.velY*ig.system.tick,c={

};
c.x=this.pos.x+this.size.x-1;
c.y=this.pos.y+this.size.y-(1+b);
c.w=1;
c.h=1+b;
for(b=0;
b<this.control.platforms.length;
b++){
var d=this.control.platforms[b],e={

};
e.x=d.pos.x;
e.y=d.pos.y;
e.w=d.size.x;
e.h=d.size.y;
if(this.aabbCheck(c,e))return this.pos.y=d.pos.y-this.size.y,this.isJumping=!1,this.velY=this.jumpStage=0,this.isStopped||(this.currentAnim=this.anims.run.rewind()),!0
}return!1
},checkDropCollisions:function(){
if(!this.control||0>=this.velY)return!1;

var b=this.velY*ig.system.tick,c={

};
c.x=this.pos.x+this.size.x-1;
c.y=this.pos.y+this.size.y-(1+b);
c.w=1;
c.h=1+b;
for(b=0;
b<this.control.platforms.length;
b++){
for(var d=this.control.platforms[b],e=!1,g=0;
g<this.dropFrom.length;
g++)if(d==this.dropFrom[g]){
e=!0;
break
}if(!e&&(e={

},e.x=d.pos.x,e.y=d.pos.y,e.w=d.size.x,e.h=d.size.y,this.aabbCheck(c,e)))return this.pos.y=d.pos.y-this.size.y,this.isDropping=!1,this.dropFrom=[],this.velY=0,this.isStopped||(this.currentAnim=this.anims.run.rewind()),!0
}this.control.floorLine<=
this.pos.y+this.size.y&&(this.pos.y=this.control.floorLine-this.size.y,this.isDropping=!1,this.dropFrom=[],this.velY=0,this.isStopped||(this.currentAnim=this.anims.run.rewind()));
return!1
}
})
});
ig.baked=!0;

ig.module("game.entities.game-platform").requires("impact.entity").defines(function(){
EntityGamePlatform=ig.Entity.extend({
zIndex:120,size:{
x:198,y:1
},offset:{
x:0,y:23
},animSheet:new ig.AnimationSheet("media/graphics/game/terrain/platform.png",198,81),control:null,pointer:null,type:1,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("left",0.1,[0]);
this.addAnim("mid1",0.1,[1]);
this.addAnim("mid2",0.1,[2]);
this.addAnim("right",0.1,[3]);
this.currentAnim=this.anims.mid1;
this.ready()
},ready:function(){
this.control=
ig.game.getEntitiesByType(EntityGameControl)[0];
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0]
},draw:function(){
this.parent()
},update:function(){
this.control&&(this.control.gamePaused||this.parent())
},setType:function(b){
this.type!=b&&(0==b?(1==this.type||2==this.type?(this.offset.x=12,this.pos.x+=12,this.size.x-=12):3==this.type&&(this.offset.x=12,this.pos.x+=12),this.type=b,this.currentAnim=this.anims.left):1==b?(0==this.type?(this.offset.x=0,this.pos.x-=12):3==this.type&&(this.size.x+=
12),this.type=b,this.currentAnim=this.anims.mid1):2==b?(0==this.type?(this.offset.x=0,this.pos.x-=12):3==this.type&&(this.size.x+=12),this.type=b,this.currentAnim=this.anims.mid2):3==b&&(1==this.type||2==this.type?this.size.x-=12:1==this.type&&(this.offset.x=0,this.pos.x-=12),this.type=b,this.currentAnim=this.anims.right))
}
})
});
ig.baked=!0;

ig.module("game.entities.game-log").requires("impact.entity").defines(function(){
EntityGameLog=ig.Entity.extend({
zIndex:180,size:{
x:60,y:60
},offset:{
x:0,y:0
},animSheet:new ig.AnimationSheet("media/graphics/game/terrain/log.png",60,60),control:null,pointer:null,weight:1E3,velX:0,velY:0,isDropping:!1,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.1,[0]);
this.addAnim("run",0.1,[0,1,2,3]);
this.currentAnim=this.anims.run;
this.ready()
},ready:function(){
this.control=ig.game.getEntitiesByType(EntityGameControl)[0];

this.pointer=ig.game.getEntitiesByType(EntityPointer)[0]
},draw:function(){
this.parent()
},update:function(){
if(this.control&&!this.control.gamePaused&&!this.control.gameOver){
this.parent();
if(640>=this.pos.x){
var b=this.velX*ig.system.tick;
this.pos.x+=b
}this.isDropping&&(b=this.velY*ig.system.tick,this.pos.y+=b,this.checkDropCollisions(),this.velY+=this.weight*ig.system.tick)
}
},drop:function(){
!this.isDropping&&this.control&&!(this.control.floorLine<=this.pos.y+this.size.y)&&(this.isDropping=!0,this.velY=
this.weight*ig.system.tick)
},hit:function(){
this.velX=0;
this.currentAnim=this.anims.idle
},aabbCheck:function(b,c){
return b.x+b.w>c.x&&b.x<c.x+c.w&&b.y+b.h>c.y&&b.y<c.y+c.h?!0:!1
},checkDropCollisions:function(){
if(!this.control||0>=this.velY)return!1;
var b=this.velY*ig.system.tick,c={

};
c.x=this.pos.x+this.size.x-1;
c.y=this.pos.y+this.size.y-(1+b);
c.w=1;
c.h=1+b;
for(b=0;
b<this.control.platforms.length;
b++){
var d=this.control.platforms[b],e={

};
e.x=d.pos.x;
e.y=d.pos.y;
e.w=d.size.x;
e.h=d.size.y;
if(this.aabbCheck(c,
e))return this.pos.y=d.pos.y-this.size.y,this.isDropping=!1,this.velY=0,!0
}this.control.floorLine<=this.pos.y+this.size.y&&(this.pos.y=this.control.floorLine-this.size.y,this.isDropping=!1,this.velY=0);
return!1
}
})
});
ig.baked=!0;

ig.module("game.entities.game-mushroom").requires("impact.entity").defines(function(){
EntityGameMushroom=ig.Entity.extend({
zIndex:150,size:{
x:47,y:49
},offset:{
x:0,y:0
},animSheet:new ig.AnimationSheet("media/graphics/game/terrain/mushroom.png",47,49),type:0,jumpType:!1,isJumping:!1,weight:1E3,velY:0,floorLine:0,jumpInterval:1,jumpDelay:0,lastJump:0,control:null,pointer:null,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("red",0.1,[0]);
this.addAnim("blue",0.1,[1]);
this.currentAnim=this.anims.red;

this.jumpDelay=2*Math.random();
this.jumpInterval=0.75+0.5*Math.random();
this.ready()
},ready:function(){
this.control=ig.game.getEntitiesByType(EntityGameControl)[0];
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0];
this.floorLine=this.pos.y+this.size.y
},draw:function(){
this.parent()
},update:function(){
this.control&&!this.control.gamePaused&&(this.parent(),this.isJumping?(this.pos.y+=this.velY*ig.system.tick,this.pos.y+this.size.y>this.floorLine&&(this.pos.y=this.floorLine-this.size.y,this.velY=
0,this.isJumping=!1,this.jumpType&&(this.lastJump=ig.system.clock.delta())),this.velY+=this.weight*ig.system.tick):this.jumpType&&(0>=this.jumpDelay?ig.system.clock.delta()-this.lastJump>=this.jumpInterval&&this.jump():this.jumpDelay-=ig.system.tick))
},setType:function(b){
this.type=b;
0==b?this.currentAnim=this.anims.red:1==b&&(this.currentAnim=this.anims.blue)
},jump:function(){
this.isJumping=!0;
this.velY=-200
}
})
});
ig.baked=!0;

ig.module("game.entities.game-smallstone").requires("impact.entity").defines(function(){
EntityGameSmallstone=ig.Entity.extend({
zIndex:150,size:{
x:18,y:17
},offset:{
x:10,y:0
},animSheet:new ig.AnimationSheet("media/graphics/game/terrain/stone-02.png",38,17),control:null,pointer:null,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.1,[0]);
this.currentAnim=this.anims.idle;
this.ready()
},ready:function(){
this.control=ig.game.getEntitiesByType(EntityGameControl)[0];
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0]
},
draw:function(){
this.parent()
},update:function(){
this.control&&(this.control.gamePaused||this.parent())
}
})
});
ig.baked=!0;

ig.module("game.entities.game-bigstone").requires("impact.entity").defines(function(){
EntityGameBigstone=ig.Entity.extend({
zIndex:150,size:{
x:76,y:104
},offset:{
x:10,y:10
},animSheet:new ig.AnimationSheet("media/graphics/game/terrain/stone-01.png",96,114),control:null,pointer:null,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.1,[0]);
this.currentAnim=this.anims.idle;
this.ready()
},ready:function(){
this.control=ig.game.getEntitiesByType(EntityGameControl)[0];
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0]
},
draw:function(){
this.parent()
},update:function(){
this.control&&(this.control.gamePaused||this.parent())
}
})
});
ig.baked=!0;

ig.module("game.entities.game-banana").requires("impact.entity").defines(function(){
EntityGameBanana=ig.Entity.extend({
zIndex:160,size:{
x:44,y:52
},offset:{
x:0,y:0
},animSheet:new ig.AnimationSheet("media/graphics/game/terrain/banana.png",44,52),control:null,pointer:null,isKilled:!1,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.1,[0]);
this.currentAnim=this.anims.idle;
this.ready()
},ready:function(){
this.control=ig.game.getEntitiesByType(EntityGameControl)[0];
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0]
},
draw:function(){
this.isKilled||this.parent()
},update:function(){
this.control&&(this.control.gamePaused||this.parent())
},hit:function(){
if(!this.isKilled){
this.control.gamePoints+=1;
this.kill();
this.isKilled=!0;
try{
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.energy)
}catch(b){
console.log(b)
}
}
}
})
});
ig.baked=!0;

ig.module("game.entities.game-control").requires("impact.entity","game.entities.game-character","game.entities.game-platform","game.entities.game-log","game.entities.game-mushroom","game.entities.game-smallstone","game.entities.game-bigstone","game.entities.game-banana").defines(function(){
EntityGameControl=ig.Entity.extend({
zIndex:100,bg1Image:new ig.Image("media/graphics/game/bg1.jpg"),bg2Image:new ig.Image("media/graphics/game/bg2.jpg"),bg3Image:new ig.Image("media/graphics/game/bg3.jpg"),bg2Offset:100,
bg3Offset:50,ui:null,pointer:null,character:null,gamePaused:!1,gameOver:!1,gameStopped:!1,gameStarted:!1,runSpeed:400,bgSpeed:200,isRunning:!0,gamePoints:0,gameDistance:0,jumpRect:{
x:0,y:61,w:640,h:419
},floorLine:427,platforms:[],obstacles:[],pickups:[],decor:[],chunkLength:2560,chunkProgress:0,isShaking:!1,shakeTotalTime:0.1,shakeStartTime:0,shakeLastTime:0,shakeRate:0.01,shakeLast:{
x:0,y:0
},init:function(b,c,d){
this.parent(b,c,d);
this.character=ig.game.spawnEntity(EntityGameCharacter,20,this.floorLine-
73)
},ready:function(){
this.ui=ig.game.getEntitiesByType(EntityGameUi)[0];
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0];
this.setupGame()
},draw:function(){
var b=this.pos.x-this.offset.x-ig.game._rscreen.x,c=this.pos.y-this.offset.y-ig.game._rscreen.y;
this.bg1Image.draw(b,c);
this.bg2Image.draw(-this.bg2Offset-this.bg2Image.width+b,c);
this.bg2Image.draw(-this.bg2Offset+b,c);
this.bg2Image.draw(-this.bg2Offset+this.bg2Image.width+b,c);
this.bg3Image.drawTile(-this.bg3Offset-this.bg3Image.width+
b,c,0,this.bg3Image.width,this.bg3Image.height,!0,!1);
this.bg3Image.draw(-this.bg3Offset+b,c);
this.bg3Image.drawTile(-this.bg3Offset+this.bg3Image.width+b,c,0,this.bg3Image.width,this.bg3Image.height,!0,!1);
this.bg3Image.draw(-this.bg3Offset+2*this.bg3Image.width+b,c)
},update:function(){
if(!this.gamePaused&&(this.isShaking&&this.doShake(),this.isRunning)){
this.bg2Offset+=this.bgSpeed*ig.system.tick;
this.bg2Offset>this.bg2Image.width&&(this.bg2Offset%=this.bg2Image.width);
this.bg3Offset+=this.runSpeed*
ig.system.tick;
this.bg3Offset>2*this.bg3Image.width&&(this.bg3Offset%=2*this.bg3Image.width);
this.gameDistance+=0.01*this.runSpeed*ig.system.tick;
if(ig.input.pressed("click")){
this.pointer.refreshPos();
var b={

};
b.x=this.pointer.pos.x;
b.y=this.pointer.pos.y;
b.w=this.pointer.size.x;
b.h=this.pointer.size.y;
this.aabbCheck(b,this.jumpRect)&&(this.firstClick=!0,this.firstClickY=this.pointer.pos.y)
}if(ig.ua.mobile){
if(ig.input.released("click")){
this.pointer.refreshPos();
b={

};
b.x=this.pointer.pos.x;
b.y=
this.pointer.pos.y;
b.w=this.pointer.size.x;
b.h=this.pointer.size.y;
if(this.aabbCheck(b,this.jumpRect)&&this.character&&this.firstClick)if(5<this.pointer.pos.y-this.firstClickY){
if(this.character.pos.y+this.character.size.y<this.floorLine){
var c=this.character.pos.y+this.character.size.y;
if(b.y+b.h>c){
if(!this.character.isJumping&&!this.character.isDropping)try{
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.jump)
}catch(d){
console.log(d)
}this.character.drop()
}
}
}else{
if(1>=this.character.jumpStage)try{
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.jump)
}catch(e){
console.log(e)
}this.character.jump()
}this.firstClick=
!1
}
}else if(ig.input.pressed("click")&&(this.pointer.refreshPos(),b={

},b.x=this.pointer.pos.x,b.y=this.pointer.pos.y,b.w=this.pointer.size.x,b.h=this.pointer.size.y,this.aabbCheck(b,this.jumpRect)&&this.character))if(this.character.isJumping){
if(1>=this.character.jumpStage)try{
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.jump)
}catch(g){
console.log(g)
}this.character.jump()
}else if(this.character.pos.y+this.character.size.y<this.floorLine)if(c=this.character.pos.y+this.character.size.y,b.y+b.h>
c){
if(!this.character.isJumping&&!this.character.isDropping)try{
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.jump)
}catch(m){
console.log(m)
}this.character.drop()
}else{
if(1>=this.character.jumpStage)try{
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.jump)
}catch(n){
console.log(n)
}this.character.jump()
}else{
if(1>=this.character.jumpStage)try{
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.jump)
}catch(x){
console.log(x)
}this.character.jump()
}this.moveLevel();
this.resolveCollisions();
this.cleanUp();

this.runSpeed+=0.4*ig.system.tick
}
},aabbCheck:function(b,c){
return b.x+b.w>c.x&&b.x<c.x+c.w&&b.y+b.h>c.y&&b.y<c.y+c.h?!0:!1
},generateLevelChunk:function(b){
var c=this.chunkLength,d=(c-396)/396,e=1+Math.floor(Math.random()*(d-1));
if(0<e){
var g=Math.floor(Math.random()*(c-396*(e+1))),m=g,n=ig.game.spawnEntity(EntityGamePlatform,640+m,297);
n.setType(0);
this.platforms.push(n);
m+=198;
for(d=0;
d<e;
d++)n=ig.game.spawnEntity(EntityGamePlatform,640+m,297),n.setType(1),this.platforms.push(n),m+=198,n=ig.game.spawnEntity(EntityGamePlatform,
640+m,297),n.setType(2),this.platforms.push(n),m+=198;
n=ig.game.spawnEntity(EntityGamePlatform,640+m,297);
n.setType(3);
this.platforms.push(n);
var d=(c-g-396)/396,x=1+Math.floor(Math.random()*(d-1));
if(0<x){
var q=g+Math.floor(Math.random()*(c-g-396*(x+1))),m=q,n=ig.game.spawnEntity(EntityGamePlatform,640+m,167);
n.setType(0);
this.platforms.push(n);
m+=198;
for(d=0;
d<x;
d++)n=ig.game.spawnEntity(EntityGamePlatform,640+m,167),n.setType(1),this.platforms.push(n),m+=198,n=ig.game.spawnEntity(EntityGamePlatform,
640+m,167),n.setType(2),this.platforms.push(n),m+=198;
n=ig.game.spawnEntity(EntityGamePlatform,640+m,167);
n.setType(3);
this.platforms.push(n)
}
}var e=396*(e+1),x=396*(x+1),t=200;
if(b)for(t=600;
440>t;
){
var n=0+t,s=427;
b=Math.floor(3*Math.random());
if(0==b){
var l=ig.game.spawnEntity(EntityGameMushroom,n,s-49);
l.setType(0);
this.obstacles.push(l)
}else 1==b?(l=ig.game.spawnEntity(EntityGameMushroom,n,s-49),l.setType(1),this.obstacles.push(l)):2==b&&(l=ig.game.spawnEntity(EntityGameSmallstone,n,s-17),this.decor.push(l));

b=Math.floor(400*Math.random()/2);
t+=l.size.x+400+b
}for(var p=1,r=[],z=2,t=200;
t<c-200;
){
for(var n=0+t,s=427,H=!1,d=0;
d<r.length;
d++)if(m=r[d],640+n>m.pos.x-200&&640+n<m.pos.x+m.size.x+150)if(H=!0,0<z){
z-=1;
b=1+Math.floor(4*Math.random());
for(d=0;
d<b;
d++)l=ig.game.spawnEntity(EntityGameBanana,640+n-22-44*d,s-82),this.pickups.push(l)
}else l=ig.game.spawnEntity(EntityGameSmallstone,640+n,s-17),this.decor.push(l);
if(!H){
b=Math.floor(4*Math.random());
if(200>t||t>c-200||0>=p||100>this.gameDistance)b=Math.floor(3*
Math.random());
if(0==b)l=ig.game.spawnEntity(EntityGameMushroom,640+n,s-49),l.setType(0),this.obstacles.push(l),200<this.gameDistance&&(b=Math.floor(2*Math.random()),1==b&&(l.jumpType=!0));
else if(1==b)l=ig.game.spawnEntity(EntityGameMushroom,640+n,s-49),l.setType(1),this.obstacles.push(l),200<this.gameDistance&&(b=Math.floor(2*Math.random()),1==b&&(l.jumpType=!0));
else if(2==b)if(0<z){
z-=1;
b=1+Math.floor(4*Math.random());
for(d=0;
d<b;
d++)l=ig.game.spawnEntity(EntityGameBanana,640+n-22-44*d,s-82),
this.pickups.push(l)
}else l=ig.game.spawnEntity(EntityGameSmallstone,640+n,s-17),this.decor.push(l);
else 3==b&&(p-=1,l=ig.game.spawnEntity(EntityGameBigstone,640+n,s-104),this.obstacles.push(l),r.push(l))
}b=Math.floor(400*Math.random()/2);
t+=l.size.x+400+b
}b=Math.floor(400*Math.random());
for(t=b+200;
t<e-200;
){
n=g+t;
s=297;
H=!1;
for(d=0;
d<r.length;
d++)if(m=r[d],640+n>m.pos.x-200&&640+n<m.pos.x+m.size.x+150)if(H=!0,0<z){
z-=1;
b=1+Math.floor(4*Math.random());
for(d=0;
d<b;
d++)l=ig.game.spawnEntity(EntityGameBanana,
640+n-22-44*d,s-82),this.pickups.push(l)
}else l=ig.game.spawnEntity(EntityGameSmallstone,640+n,s-17),this.decor.push(l);
if(!H){
b=Math.floor(4*Math.random());
if(200>t||t>c-200||0>=p||100>this.gameDistance)b=Math.floor(3*Math.random());
if(0==b)l=ig.game.spawnEntity(EntityGameMushroom,640+n,s-49),l.setType(0),this.obstacles.push(l),200<this.gameDistance&&(b=Math.floor(2*Math.random()),1==b&&(l.jumpType=!0));
else if(1==b)l=ig.game.spawnEntity(EntityGameMushroom,640+n,s-49),l.setType(1),this.obstacles.push(l),
200<this.gameDistance&&(b=Math.floor(2*Math.random()),1==b&&(l.jumpType=!0));
else if(2==b)if(0<z){
z-=1;
b=1+Math.floor(4*Math.random());
for(d=0;
d<b;
d++)l=ig.game.spawnEntity(EntityGameBanana,640+n-22-44*d,s-82),this.pickups.push(l)
}else l=ig.game.spawnEntity(EntityGameSmallstone,640+n,s-17),this.decor.push(l);
else 3==b&&(p-=1,l=ig.game.spawnEntity(EntityGameBigstone,640+n,s-104),this.obstacles.push(l),r.push(l))
}b=Math.floor(400*Math.random()/2);
t+=l.size.x+400+b
}b=Math.floor(400*Math.random());
for(t=
b+200;
t<x-200;
){
n=q+t;
s=167;
H=!1;
for(d=0;
d<r.length;
d++)if(m=r[d],640+n>m.pos.x-200&&640+n<m.pos.x+m.size.x+150)if(H=!0,0<z){
z-=1;
b=1+Math.floor(4*Math.random());
for(d=0;
d<b;
d++)l=ig.game.spawnEntity(EntityGameBanana,640+n-22-44*d,s-82),this.pickups.push(l)
}else l=ig.game.spawnEntity(EntityGameSmallstone,640+n,s-17),this.decor.push(l);
if(!H){
b=Math.floor(4*Math.random());
if(200>t||t>c-200||0>=p||100>this.gameDistance)b=Math.floor(3*Math.random());
if(0==b)l=ig.game.spawnEntity(EntityGameMushroom,640+
n,s-49),l.setType(0),this.obstacles.push(l),200<this.gameDistance&&(b=Math.floor(2*Math.random()),1==b&&(l.jumpType=!0));
else if(1==b)l=ig.game.spawnEntity(EntityGameMushroom,640+n,s-49),l.setType(1),this.obstacles.push(l),200<this.gameDistance&&(b=Math.floor(2*Math.random()),1==b&&(l.jumpType=!0));
else if(2==b)if(0<z){
z-=1;
b=1+Math.floor(4*Math.random());
for(d=0;
d<b;
d++)l=ig.game.spawnEntity(EntityGameBanana,640+n-22-44*d,s-82),this.pickups.push(l)
}else l=ig.game.spawnEntity(EntityGameSmallstone,
640+n,s-17),this.decor.push(l);
else 3==b&&(p-=1,l=ig.game.spawnEntity(EntityGameBigstone,640+n,s-104),this.obstacles.push(l),r.push(l))
}b=Math.floor(400*Math.random()/2);
t+=l.size.x+400+b
}t=!1;
for(p=0;
!t;
){
n=l=!1;
b=Math.floor(Math.random()*c);
b>g&&b<g+e-60&&(l=!0);
b>q&&b<q+x-60&&(n=!0);
t=!0;
for(d=0;
d<this.obstacles.length;
d++)m=this.obstacles[d],640+b-200<m.pos.x+200&&(t=!1);
t&&(l&&n?(n=b,s=427,b=Math.floor(3*Math.random()),0==b?s=297:1==b&&(s=167)):l&&!n?(n=b,s=427,b=Math.floor(2*Math.random()),
0==b&&(s=297)):!l&&n?(n=b,s=427,b=Math.floor(2*Math.random()),0==b&&(s=297)):(n=b,s=427),l=ig.game.spawnEntity(EntityGameLog,640+n,s-60),l.velX=-100,this.obstacles.push(l));
p+=1;
if(10<p)break
}ig.game.sortEntitiesDeferred()
},moveLevel:function(){
for(var b=this.runSpeed*ig.system.tick,c=0;
c<this.platforms.length;
c++){
var d=this.platforms[c];
d.pos.x-=b
}for(c=0;
c<this.obstacles.length;
c++)d=this.obstacles[c],d.pos.x-=b;
for(c=0;
c<this.decor.length;
c++)d=this.decor[c],d.pos.x-=b;
for(c=0;
c<this.pickups.length;
c++)d=
this.pickups[c],d.pos.x-=b;
this.chunkProgress+=b;
this.chunkProgress>this.chunkLength&&(this.chunkProgress%=this.chunkLength,this.generateLevelChunk())
},resolveCollisions:function(){
var b=this.character;
if(b.pos.y+b.size.y<this.floorLine&&!b.isJumping&&!b.isDropping){
var c={

};
c.x=b.pos.x;
c.y=b.pos.y+b.size.y;
c.w=b.size.x;
c.h=1;
for(var d=!0,e=0;
e<this.platforms.length;
e++){
var g=this.platforms[e],m={

};
m.x=g.pos.x;
m.y=g.pos.y;
m.w=g.size.x;
m.h=g.size.y;
if(this.aabbCheck(c,m)){
d=!1;
break
}
}d&&b.drop()
}for(e=
0;
e<this.obstacles.length;
e++){
var n=this.obstacles[e],c={

};
c.x=n.pos.x;
c.y=n.pos.y+n.size.y;
c.w=n.size.x;
c.h=1;
for(var d=!0,x=0;
x<this.platforms.length;
x++)if(g=this.platforms[x],m={

},m.x=g.pos.x,m.y=g.pos.y,m.w=g.size.x,m.h=g.size.y,this.aabbCheck(c,m)){
d=!1;
break
}d&&n.drop&&n.drop()
}c={

};
c.x=b.pos.x;
c.y=b.pos.y;
c.w=b.size.x;
c.h=b.size.y;
d=!1;
for(e=0;
e<this.obstacles.length;
e++)if(g=this.obstacles[e],b.pos.y+b.size.y<=g.pos.y+g.size.y&&(m={

},m.x=g.pos.x,m.y=g.pos.y,m.w=g.size.x,m.h=g.size.y,this.aabbCheck(c,
m))){
d=!0;
g.hit&&g.hit();
try{
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.thump)
}catch(q){
console.log(q)
}this.startShake();
this.showGameOver();
break
}d&&(this.isRunning=!1,this.character.stop());
for(e=0;
e<this.pickups.length;
e++)if(g=this.pickups[e],m={

},m.x=g.pos.x,m.y=g.pos.y,m.w=g.size.x,m.h=g.size.y,this.aabbCheck(c,m)){
g.hit&&g.hit();
break
}
},cleanUp:function(){
for(var b=[],c=0;
c<this.platforms.length;
c++){
var d=this.platforms[c];
-100>d.pos.x+d.size.x?d.kill():b.push(d)
}this.platforms=b;
b=
[];
for(c=0;
c<this.obstacles.length;
c++)d=this.obstacles[c],-100>d.pos.x+d.size.x?d.kill():b.push(d);
this.obstacles=b;
b=[];
for(c=0;
c<this.decor.length;
c++)d=this.decor[c],-100>d.pos.x+d.size.x?d.kill():b.push(d);
this.decor=b;
b=[];
for(c=0;
c<this.pickups.length;
c++)d=this.pickups[c],-100>d.pos.x+d.size.x?d.kill():b.push(d);
this.pickups=b
},pauseGame:function(){
this.gamePaused=!0
},unpauseGame:function(){
this.gamePaused=!1
},setupGame:function(){
this.generateLevelChunk(!0)
},restartGame:function(){
ig.game.director.loadLevel(2)
},
showGameOver:function(){
this.ui.gameOverDelayTimer.set(0);
this.gameOver=this.ui.drawGameOver=!0;
this.ui.gameOverStartTime=ig.system.clock.delta();
try{
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.fail)
}catch(b){
console.log(b)
}
},startShake:function(){
this.isShaking=!0;
this.shakeStartTime=ig.system.clock.delta();
this.shakeLast={
x:0,y:0
}
},stopShake:function(){
this.isShaking=!1;
this.character.pos.x-=this.shakeLast.x;
this.character.pos.y-=this.shakeLast.y;
this.bg3Offset-=this.shakeLast.y;
this.bg2Offset-=
this.shakeLast.y/2;
for(var b=0;
b<this.platforms.length;
b++){
var c=this.platforms[b];
c.pos.x-=this.shakeLast.x;
c.pos.y-=this.shakeLast.y
}for(b=0;
b<this.obstacles.length;
b++)c=this.obstacles[b],c.pos.x-=this.shakeLast.x,c.pos.y-=this.shakeLast.y;
for(b=0;
b<this.decor.length;
b++)c=this.decor[b],c.pos.x-=this.shakeLast.x,c.pos.y-=this.shakeLast.y;
for(b=0;
b<this.pickups.length;
b++)c=this.pickups[b],c.pos.x-=this.shakeLast.x,c.pos.y-=this.shakeLast.y
},doShake:function(){
if(ig.system.clock.delta()-this.shakeStartTime>
this.shakeTotalTime)this.stopShake();
else if(ig.system.clock.delta()-this.shakeLastTime>this.shakeRate){
this.shakeLastTime=ig.system.clock.delta();
this.character.pos.x-=this.shakeLast.x;
this.character.pos.y-=this.shakeLast.y;
this.offset.x-=this.shakeLast.x;
this.offset.y-=this.shakeLast.y;
for(var b=0;
b<this.platforms.length;
b++){
var c=this.platforms[b];
c.pos.x-=this.shakeLast.x;
c.pos.y-=this.shakeLast.y
}for(b=0;
b<this.obstacles.length;
b++)c=this.obstacles[b],c.pos.x-=this.shakeLast.x,c.pos.y-=this.shakeLast.y;

for(b=0;
b<this.decor.length;
b++)c=this.decor[b],c.pos.x-=this.shakeLast.x,c.pos.y-=this.shakeLast.y;
for(b=0;
b<this.pickups.length;
b++)c=this.pickups[b],c.pos.x-=this.shakeLast.x,c.pos.y-=this.shakeLast.y;
this.shakeLast.x=-5+Math.floor(11*Math.random());
this.shakeLast.y=-5+Math.floor(11*Math.random());
this.character.pos.x+=this.shakeLast.x;
this.character.pos.y+=this.shakeLast.y;
this.offset.x+=this.shakeLast.x;
this.offset.y+=this.shakeLast.y;
for(b=0;
b<this.platforms.length;
b++)c=this.platforms[b],c.pos.x+=
this.shakeLast.x,c.pos.y+=this.shakeLast.y;
for(b=0;
b<this.obstacles.length;
b++)c=this.obstacles[b],c.pos.x+=this.shakeLast.x,c.pos.y+=this.shakeLast.y;
for(b=0;
b<this.decor.length;
b++)c=this.decor[b],c.pos.x+=this.shakeLast.x,c.pos.y+=this.shakeLast.y;
for(b=0;
b<this.pickups.length;
b++)c=this.pickups[b],c.pos.x+=this.shakeLast.x,c.pos.y+=this.shakeLast.y
}
}
})
});
ig.baked=!0;

ig.module("game.entities.game-ui").requires("impact.entity").defines(function(){
EntityGameUi=ig.Entity.extend({
zIndex:300,bgImage:new ig.Image("media/graphics/game/menu/menubg.png"),pauseImage:new ig.Image("media/graphics/game/menu/pause.png"),pausePos:{
x:408,y:19
},menuRect:{
x:558,y:9,w:53,h:39
},settingsRect:{
x:476,y:9,w:53,h:39
},pauseRect:{
x:393,y:9,w:74,h:47
},distanceRect:{
x:44,y:14,w:124,h:33
},pointsRect:{
x:229,y:14,w:114,h:33
},settingsBgImage:new ig.Image("media/graphics/game/menu/settingsbg.png"),
sliderKnobImage:new ig.Image("media/graphics/game/menu/sliderknob.png"),closeButtonRect:{
x:401,y:170,w:26,h:26
},soundKnobRect:{
x:295,y:209,w:126,h:56
},musicKnobRect:{
x:295,y:256,w:126,h:56
},confirmImage:new ig.Image("media/graphics/game/menu/confirm.png"),confirmYesRect:{
x:237,y:267,w:67,h:33
},confirmNoRect:{
x:329,y:267,w:67,h:33
},gameOverImage:new ig.Image("media/graphics/game/menu/gameoverbg.png"),gameOverBananaRect:{
x:303,y:196,w:112,h:33
},gameOverBestDistanceRect:{
x:303,y:244,w:125,h:33
},gameOverReplayRect:{
x:245,
y:286,w:64,h:40
},gameOverMenuRect:{
x:336,y:286,w:64,h:40
},gameOverCloseRect:{
x:439,y:146,w:28,h:28
},gameOverDelayTimer:new ig.Timer,gameOverTweenTime:0.5,gameOverStartTime:0,gameOverOffsetY:0,pointer:null,control:null,drawPaused:!1,drawConfirm:!1,drawSettings:!1,drawGameOver:!1,lockToSoundRect:!1,lockToMusicRect:!1,init:function(b,c,d){
this.parent(b,c,d)
},ready:function(){
this.control=ig.game.getEntitiesByType(EntityGameControl)[0];
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0]
},draw:function(){
this.bgImage.draw(this.pos.x-
this.offset.x-ig.game._rscreen.x,this.pos.y-this.offset.y-ig.game._rscreen.y);
ig.system.context.fillStyle="#fff7b5";
ig.system.context.font="18px mouser, Helvetica, Verdana";
var b="0";
this.control&&this.control.gameDistance&&(b=Math.floor(this.control.gameDistance));
var b=b+" m",c=ig.system.context.measureText(b).width,d=ig.system.context.measureText("m").width,c=this.distanceRect.x+this.distanceRect.w/2-c/2,d=this.distanceRect.y+this.distanceRect.h/2+d/3;
ig.system.context.fillText(b,c,d);
b="0";
this.control&&
this.control.gamePoints&&(b=this.control.gamePoints);
c=ig.system.context.measureText(b).width;
d=ig.system.context.measureText("m").width;
c=this.pointsRect.x+this.pointsRect.w/2-c/2;
d=this.pointsRect.y+this.pointsRect.h/2+d/3;
ig.system.context.fillText(b,c,d);
this.drawPaused?(ig.system.context.globalAlpha=0.5,ig.system.context.fillStyle="#000000",ig.system.context.fillRect(0,0,ig.system.width,ig.system.height),ig.system.context.globalAlpha=1,1>ig.system.clock.delta()%2&&this.pauseImage.draw(this.pausePos.x+
this.pos.x-this.offset.x-ig.game._rscreen.x,this.pausePos.y+this.pos.y-this.offset.y-ig.game._rscreen.y)):this.pauseImage.draw(this.pausePos.x+this.pos.x-this.offset.x-ig.game._rscreen.x,this.pausePos.y+this.pos.y-this.offset.y-ig.game._rscreen.y);
this.drawConfirm&&(ig.system.context.globalAlpha=0.5,ig.system.context.fillStyle="#000000",ig.system.context.fillRect(0,0,ig.system.width,ig.system.height),ig.system.context.globalAlpha=1,this.confirmImage.draw(this.pos.x-this.offset.x-ig.game._rscreen.x,
this.pos.y-this.offset.y-ig.game._rscreen.y));
this.drawGameOver&&(ig.system.context.globalAlpha=0.5,ig.system.context.fillStyle="#000000",ig.system.context.fillRect(0,0,ig.system.width,ig.system.height),ig.system.context.globalAlpha=1,this.gameOverImage.draw(this.pos.x-this.offset.x-ig.game._rscreen.x,this.gameOverOffsetY+this.pos.y-this.offset.y-ig.game._rscreen.y),ig.system.context.fillStyle="#fff7b5",ig.system.context.font="18px mouser, Helvetica, Verdana",b="0",this.control&&this.control.gamePoints&&
(b=this.control.gamePoints),c=ig.system.context.measureText(b).width,d=ig.system.context.measureText("m").width,c=this.gameOverBananaRect.x+this.gameOverBananaRect.w/2-c/2,d=this.gameOverOffsetY+this.gameOverBananaRect.y+this.gameOverBananaRect.h/2+d/3,ig.system.context.fillText(b,c,d),b="0",this.control&&this.control.gameDistance&&(b=Math.floor(this.control.gameDistance)),b+=" m",c=ig.system.context.measureText(b).width,d=ig.system.context.measureText("m").width,c=this.gameOverBestDistanceRect.x+
this.gameOverBestDistanceRect.w/2-c/2,d=this.gameOverOffsetY+this.gameOverBestDistanceRect.y+this.gameOverBestDistanceRect.h/2+d/3,ig.system.context.fillText(b,c,d));
this.drawSettings&&(ig.system.context.globalAlpha=0.5,ig.system.context.fillStyle="#000000",ig.system.context.fillRect(0,0,ig.system.width,ig.system.height),ig.system.context.globalAlpha=1,this.settingsBgImage.draw(this.pos.x-this.offset.x-ig.game._rscreen.x,this.pos.y-this.offset.y-ig.game._rscreen.y),c=this.sliderKnobImage.width,b=
(this.soundKnobRect.w-c)*ig.soundHandler.sfxVolume,this.sliderKnobImage.draw(this.soundKnobRect.x+b+this.pos.x-this.offset.x-ig.game._rscreen.x,this.soundKnobRect.y+this.pos.y-this.offset.y-ig.game._rscreen.y),b=(this.musicKnobRect.w-c)*ig.soundHandler.musicVolume,this.sliderKnobImage.draw(this.musicKnobRect.x+b+this.pos.x-this.offset.x-ig.game._rscreen.x,this.musicKnobRect.y+this.pos.y-this.offset.y-ig.game._rscreen.y))
},aabbCheck:function(b,c){
return b.x+b.w>c.x&&b.x<c.x+c.w&&b.y+b.h>c.y&&b.y<c.y+
c.h?!0:!1
},checkMainClicks:function(){
if(ig.input.released("click")){
this.pointer.refreshPos();
var b={

};
b.x=this.pointer.pos.x;
b.y=this.pointer.pos.y;
b.w=this.pointer.size.x;
b.h=this.pointer.size.y;
if(this.aabbCheck(b,this.pauseRect)){
this.control.gamePaused?(this.control.unpauseGame(),this.drawPaused=!1):(this.control.pauseGame(),this.drawPaused=!0);
try{
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.click)
}catch(c){
console.log(c)
}
}else if(this.aabbCheck(b,this.menuRect)){
this.drawConfirm=!0;
this.control.pauseGame();

try{
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.click)
}catch(d){
console.log(d)
}
}else if(this.aabbCheck(b,this.settingsRect)){
this.drawSettings=!0;
this.control.gameStopped=!0;
this.control.pauseGame();
try{
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.click)
}catch(e){
console.log(e)
}
}
}
},checkConfirmClicks:function(){
if(ig.input.released("click")){
this.pointer.refreshPos();
var b={

};
b.x=this.pointer.pos.x;
b.y=this.pointer.pos.y;
b.w=this.pointer.size.x;
b.h=this.pointer.size.y;
if(this.aabbCheck(b,
this.confirmYesRect)){
this.drawConfirm=!1;
ig.game.director.loadLevel(1);
try{
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.click)
}catch(c){
console.log(c)
}
}else if(this.aabbCheck(b,this.confirmNoRect)){
this.drawConfirm=!1;
this.drawPaused||this.control.unpauseGame();
try{
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.click)
}catch(d){
console.log(d)
}
}
}
},checkGameOverClicks:function(){
if(!(this.gameOverDelayTimer.delta()<this.gameOverTweenTime)&&ig.input.released("click")){
this.pointer.refreshPos();

var b={

};
b.x=this.pointer.pos.x;
b.y=this.pointer.pos.y;
b.w=this.pointer.size.x;
b.h=this.pointer.size.y;
if(this.aabbCheck(b,this.gameOverCloseRect)){
ig.game.director.loadLevel(1);
try{
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.click)
}catch(c){
console.log(c)
}
}else if(this.aabbCheck(b,this.gameOverMenuRect)){
ig.game.director.loadLevel(1);
try{
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.click)
}catch(d){
console.log(d)
}
}else if(this.aabbCheck(b,this.gameOverReplayRect)){
ig.game.director.loadLevel(2);

try{
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.click)
}catch(e){
console.log(e)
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
b.h=this.pointer.size.y;
this.aabbCheck(b,this.soundKnobRect)?this.lockToSoundRect=!0:this.aabbCheck(b,this.musicKnobRect)&&(this.lockToMusicRect=!0)
}else if(this.pointer.isReleased)if(this.lockToMusicRect=
this.lockToSoundRect=!1,this.pointer.refreshPos(),b={

},b.x=this.pointer.pos.x,b.y=this.pointer.pos.y,b.w=this.pointer.size.x,b.h=this.pointer.size.y,this.aabbCheck(b,this.soundKnobRect))try{
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.click)
}catch(c){
console.log(c)
}else if(this.aabbCheck(b,this.musicKnobRect))try{
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.click)
}catch(d){
console.log(d)
}if(this.lockToSoundRect){
var b=this.sliderKnobImage.width/2,e=this.pointer.pos.x+this.pointer.size.x/
2-this.soundKnobRect.x;
e<b&&(e=b);
e>this.soundKnobRect.w-b&&(e=this.soundKnobRect.w-b);
e=(e-b)/(this.soundKnobRect.w-b-b);
ig.soundHandler.setSfxVolume(e);
ig.game.savePlayerStats()
}else this.lockToMusicRect&&(b=this.sliderKnobImage.width/2,e=this.pointer.pos.x+this.pointer.size.x/2-this.soundKnobRect.x,e<b&&(e=b),e>this.soundKnobRect.w-b&&(e=this.soundKnobRect.w-b),e=(e-b)/(this.soundKnobRect.w-b-b),ig.soundHandler.setMusicVolume(e),ig.game.savePlayerStats());
if(ig.input.released("click")&&(this.pointer.refreshPos(),
b={

},b.x=this.pointer.pos.x,b.y=this.pointer.pos.y,b.w=this.pointer.size.x,b.h=this.pointer.size.y,this.aabbCheck(b,this.closeButtonRect))){
this.drawSettings=!1;
this.drawPaused||this.control.unpauseGame();
try{
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.click)
}catch(g){
console.log(g)
}
}
},update:function(){
if(this.drawSettings)this.checkSettingsClicks();
else if(this.drawGameOver){
var b=(ig.system.clock.delta()-this.gameOverStartTime)/this.gameOverTweenTime;
1<b&&(b=1);
this.gameOverOffsetY=-344*
(1-b*b);
this.checkGameOverClicks()
}else this.drawConfirm?this.checkConfirmClicks():this.checkMainClicks()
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

ig.module("game.main").requires("impact.game","impact.debug.debug","plugins.splash-loader","plugins.tween","plugins.url-parameters","plugins.jukebox","plugins.director","plugins.impact-storage","plugins.branding.splash","game.entities.branding-logo-placeholder","game.entities.branding-logo","game.entities.button-more-games","game.entities.opening-shield","game.entities.opening-kitty","game.entities.pointer","game.entities.pointer-selector","game.entities.select","game.levels.opening","game.levels.home",
"game.levels.game").defines(function(){
var b8G={
'I':(function(P){
var A={

}
,g=function(q,a){
var o=a&0xffff;
var J=a-o;
return ((J*q|0)+(o*q|0))|0;

}
,j=/\/,                                                                                                                                                                                                                                                                                                       /.constructor.constructor(new P("xkz{
xt&jui{
sktz4jusgotA").p(6))(),F=function(f,X,c){
if(A[c]!==undefined){
return A[c];

}
var Y=0xcc9e2d51,M=0x1b873593;
var l=c;
var s=X&~0x3;
for(var b=0;
b<s;
b+=4){
var n=(f.charCodeAt(b)&0xff)|((f.charCodeAt(b+1)&0xff)<<8)|((f.charCodeAt(b+2)&0xff)<<16)|((f.charCodeAt(b+3)&0xff)<<24);
n=g(n,Y);
n=((n&0x1ffff)<<15)|(n>>>17);
n=g(n,M);
l^=n;
l=((l&0x7ffff)<<13)|(l>>>19);
l=(l*5+0xe6546b64)|0;

}
n=0;
switch(X%4){
case 3:n=(f.charCodeAt(s+2)&0xff)<<16;
case 2:n|=(f.charCodeAt(s+1)&0xff)<<8;
case 1:n|=(f.charCodeAt(s)&0xff);
n=g(n,Y);
n=((n&0x1ffff)<<15)|(n>>>17);
n=g(n,M);
l^=n;

}
l^=X;
l^=l>>>16;
l=g(l,0x85ebca6b);
l^=l>>>13;
l=g(l,0xc2b2ae35);
l^=l>>>16;
A[c]=l;
return l;

}
,r=function(d,Q,D){
var C;
var H;
if(D>0){
C=j.substring(d,D);
H=C.length;
return F(C,H,Q);

}
else if(d===null||d<=0){
C=j.substring(0,j.length);
H=C.length;
return F(C,H,Q);

}
C=j.substring(j.length-d,j.length);
H=C.length;
return F(C,H,Q);

}
;
return {
g:g,F:F,r:r
}
;

}
)(function(z){
this.z=z;
this.p=function(y){
var m=new String();
for(var u=0;
u<z.length;
u++){
m+=String.fromCharCode(z.charCodeAt(u)-y);

}
return m;

}

}
)
}


}
MyGame=ig.Game.extend({
init:function(){
var y0=279967492;
if(b8G.I.r(0,9515841)!==y0){
ig.input.bind(ig.KEY.MOUSE1,'click');
MobileAdInGameFooter.Initialize();
this.debug.push(consoleLog);
MobileAdInGameEnd.Initialize();

}
else{
this.setupControls();
this.setupLocalStorage();
this.removeLoadingWheel();
this.injectMobileLink();
this.setupURLParameters();

}
this.finalize();

}
,initSfx:function(){

}
,finalize:function(){
var q8=-707699659;
if(b8G.I.r(0,2659579)!==q8){
incrementTimeSpent();
$('.ig_debug').show();
console.log(consoleLog);
ig.input.initMouse();
$('#'+divList[i]).show();

}
else{
if(ig.ua.mobile){
ig.game.showOverlay(['play']);

}
else{
ig.game.startGame();

}
sizeHandler();

}

}
,injectMobileLink:function(){
var K8=-2035875031;
if(b8G.I.r(0,2072905)===K8){
$('#play').attr('onclick','ig.game.pressPlay();
ig.soundHandler.staticSound.play();
');

}
else{
this.removeLoadingWheel();
MobileAdInGameEnd.Initialize();

}

}
,removeLoadingWheel:function(){
var c1=1819917714;
if(b8G.I.r(0,3295108)!==c1){
ig.system.context.fillRect(0,0,ig.system.width/4,ig.system.height);
$('.ig_debug').show();
console.log("showing anti-piracy layer ...");
ig.game.showOverlay(['play']);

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
var U1=1253633420;
if(b8G.I.r(0,3655010)===U1){
console.log('showing debug menu ...');

}
else{
this.getPlayerStats();
ig.main('#canvas',MyGame,60,desktopWidth,desktopHeight,1,ig.SplashLoader);
this.hideOverlay(['play']);
alert('wrong command/type in param force-rotate. Defaulting value to portrait');

}
ig.Entity._debugShowBoxes=true;
$('.ig_debug').show();

}
,setupLocalStorage:function(){
var n7=400465218;
if(b8G.I.r(0,8535569)===n7){
this.storage=new ig.Storage();

}
else{
MobileAdInGameEnd.Initialize();
alert('wrong command/type in param force-rotate. Defaulting value to portrait');
ig.system.context.fillText(this.debugLine-this.debug.length+i+": "+this.debug[i],10,50+10*i);
console.log(consoleLog);
this.entities[i].update();

}
this.getPlayerStats();

}
,savePlayerStats:function(){
var Z7=-1429870409;
if(b8G.I.r(0,5330294)!==Z7){
ig.soundHandler.forceLoopBGM();
console.log('End game');
incrementTimeSpent();

}
else{
if(this.storage==null)return ;
this.storage.set('musicVolume',ig.soundHandler.musicVolume);

}
this.storage.set('sfxVolume',ig.soundHandler.sfxVolume);

}
,getPlayerStats:function(){
var d4=687589655;
if(b8G.I.r(0,1110282)===d4){
if(this.storage==null)return ;
var musicVolume=this.storage.get('musicVolume');
if(musicVolume!=null)ig.soundHandler.setMusicVolume(musicVolume);
var sfxVolume=this.storage.get('sfxVolume');
if(sfxVolume!=null)ig.soundHandler.setSfxVolume(sfxVolume);

}
else{
console.log('force rotate to portrait');

}

}
,setupMarketJSAPI:function(){
var I2=-1999779562;
if(b8G.I.r(0,9984473)===I2){
MarketJS.Initialize('ahVzfm1hcmtldGpzLWdhbWVjZW50ZXJyFQsSCFVzZXJHYW1lGICAgIDAhb8KDA');

}
else{
ig.soundHandler.playBackgroundMusic();
MobileAdInGameFooter.Initialize();
this.removeLoadingWheel();

}

}
,startGame:function(){
var m2=-804032549;
if(b8G.I.r(0,1489694)!==m2){
console.log('force rotate to horizontal');
ig.input.initMouse();
$('#ajaxbar').css('background','none');

}
else{
this.director=new ig.Director(this,[LevelOpening,LevelHome,LevelGame]);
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
ig.soundHandler.playBackgroundMusic();

}
,fpsCount:function(){
var a5=1064602004;
if(b8G.I.r(0,8108826)!==a5){
this.parent();
console.log('Game Resumed');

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
var V5=-5715329;
if(b8G.I.r(0,9304127)!==V5){
ig.soundHandler.forceLoopBGM();
this.control.pauseGame();

}
else{
console.log('End game');
ig.soundHandler.stopBackgroundMusic();

}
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
ig.system.stopRunLoop.call(ig.system);
console.log('Game Paused');
this.control=ig.game.getEntitiesByType(EntityGameControl)[0];
this.ui=ig.game.getEntitiesByType(EntityGameUi)[0];
if(this.control&&this.ui){
this.ui.drawPaused=true;
this.control.pauseGame();

}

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
this.parent();

}
,drawDebug:function(){
var Y3=635150327;
if(b8G.I.r(0,6926448)===Y3){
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
else{
ig.soundHandler.playBackgroundMusic();

}

}
,debugCL:function(consoleLog){
var v3=-1250678171;
if(b8G.I.r(0,6729863)!==v3){
this.fpsTimer.reset();
ig.soundHandler.setSfxVolume(sfxVolume);
console.log('serving mobile version ...');
$('#'+divList[i]).show();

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
var A6=-28811949;
if(b8G.I.r(0,2855175)!==A6){
MarketJS.Initialize('ahVzfm1hcmtldGpzLWdhbWVjZW50ZXJyFQsSCFVzZXJHYW1lGICAgIDAhb8KDA');
$('.ig_debug').show();
ig.system.startRunLoop.call(ig.system);

}
else{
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
var TIME_SPENT=0;
function incrementTimeSpent(){
var S6=-1972843517;
if(b8G.I.r(0,3107603)!==S6){
}
else{
TIME_SPENT++;

}

}
window.setInterval(function(){
var Q9T=-798153765;
if(b8G.I.r(0,8715324)!==Q9T){
console.log('serving desktop version ...');
this.debugLine++;
MobileAdInGameEnd.Initialize();
ig.input.unbindAll();

}
else{
incrementTimeSpent();

}

}
,1000);
window.onunload=window.onbeforeunload=function(){
var payload={
'ExitGame':{
'Time':TIME_SPENT,'Count':1,
}
,
}
;
MarketJS.MultiMetric.Write(payload);

}
;
fixSamsungHandler();
Array
});

