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
},Branding:{
Splash:{
Enabled:!1
},Logo:{
Enabled:!1,Link:"http://google.com",Width:280,Height:34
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
c+b.MobileAdInGamePreroll2,b=d+b.MobileAdInGamePreroll3,f=Math.floor(100*Math.random());
console.log("seed: ",f);
f<=c?this.selectedOverlayName="MobileAdInGamePreroll":f<=d?this.selectedOverlayName="MobileAdInGamePreroll2":f<=b&&(this.selectedOverlayName="MobileAdInGamePreroll3");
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
var b=_SETTINGS.Ad.Mobile.Header.Rotation.Weight,c=b.MobileAdInGameHeader,d=c+b.MobileAdInGameHeader2,b=d+b.MobileAdInGameHeader3,f=Math.floor(100*Math.random());
console.log("seed: ",f);
f<=c?this.selectedOverlayName="MobileAdInGameHeader":f<=d?this.selectedOverlayName="MobileAdInGameHeader2":
f<=b&&(this.selectedOverlayName="MobileAdInGameHeader3");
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
var b=_SETTINGS.Ad.Mobile.Footer.Rotation.Weight,c=b.MobileAdInGameFooter,d=c+b.MobileAdInGameFooter2,b=d+b.MobileAdInGameFooter3,f=Math.floor(100*Math.random());
console.log("seed: ",f);
f<=c?this.selectedOverlayName="MobileAdInGameFooter":f<=d?this.selectedOverlayName="MobileAdInGameFooter2":
f<=b&&(this.selectedOverlayName="MobileAdInGameFooter3");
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
f=Math.floor(100*Math.random());
console.log("seed: ",f);
f<=c?this.selectedOverlayName="MobileAdInGameEnd":f<=d?this.selectedOverlayName="MobileAdInGameEnd2":f<=b&&(this.selectedOverlayName="MobileAdInGameEnd3");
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
function d(m,b,q){
if(q===c&&1===m.nodeType)if(q="data-"+b.replace(tc,"-$1").toLowerCase(),q=m.getAttribute(q),"string"==typeof q){
try{
q="true"===q?!0:"false"===q?!1:"null"===q?null:+q+""===q?+q:uc.test(q)?e.parseJSON(q):q
}catch(z){

}e.data(m,b,q)
}else q=c;
return q
}function f(m){
for(var b in m)if(!("data"===b&&e.isEmptyObject(m[b]))&&"toJSON"!==b)return!1;
return!0
}function g(){
return!1
}function l(){
return!0
}function p(m){
return!m||!m.parentNode||11===m.parentNode.nodeType
}function t(m,
b){
do m=m[b];
while(m&&1!==m.nodeType);
return m
}function r(m,b,q){
b=b||0;
if(e.isFunction(b))return e.grep(m,function(m,c){
return!!b.call(m,c,m)===q
});
if(b.nodeType)return e.grep(m,function(m){
return m===b===q
});
if("string"==typeof b){
var c=e.grep(m,function(m){
return 1===m.nodeType
});
if(vc.test(b))return e.filter(b,c,!q);
b=e.filter(b,c)
}return e.grep(m,function(m){
return 0<=e.inArray(m,b)===q
})
}function v(m){
var b=xb.split("|");
m=m.createDocumentFragment();
if(m.createElement)for(;
b.length;
)m.createElement(b.pop());

return m
}function C(m,b){
if(1===b.nodeType&&e.hasData(m)){
var c,z,d;
z=e._data(m);
var A=e._data(b,z),s=z.events;
if(s)for(c in delete A.handle,A.events={

},s){
z=0;
for(d=s[c].length;
z<d;
z++)e.event.add(b,c,s[c][z])
}A.data&&(A.data=e.extend({

},A.data))
}
}function j(m,b){
var c;
1===b.nodeType&&(b.clearAttributes&&b.clearAttributes(),b.mergeAttributes&&b.mergeAttributes(m),c=b.nodeName.toLowerCase(),"object"===c?(b.parentNode&&(b.outerHTML=m.outerHTML),e.support.html5Clone&&m.innerHTML&&!e.trim(b.innerHTML)&&
(b.innerHTML=m.innerHTML)):"input"===c&&yb.test(m.type)?(b.defaultChecked=b.checked=m.checked,b.value!==m.value&&(b.value=m.value)):"option"===c?b.selected=m.defaultSelected:"input"===c||"textarea"===c?b.defaultValue=m.defaultValue:"script"===c&&b.text!==m.text&&(b.text=m.text),b.removeAttribute(e.expando))
}function n(m){
return"undefined"!=typeof m.getElementsByTagName?m.getElementsByTagName("*"):"undefined"!=typeof m.querySelectorAll?m.querySelectorAll("*"):[]
}function u(m){
yb.test(m.type)&&(m.defaultChecked=
m.checked)
}function x(m,b){
if(b in m)return b;
for(var c=b.charAt(0).toUpperCase()+b.slice(1),e=b,d=zb.length;
d--;
)if(b=zb[d]+c,b in m)return b;
return e
}function N(m,b){
return m=b||m,"none"===e.css(m,"display")||!e.contains(m.ownerDocument,m)
}function F(m,b){
for(var c,z,d=[],A=0,s=m.length;
A<s;
A++)c=m[A],c.style&&(d[A]=e._data(c,"olddisplay"),b?(!d[A]&&"none"===c.style.display&&(c.style.display=""),""===c.style.display&&N(c)&&(d[A]=e._data(c,"olddisplay",P(c.nodeName)))):(z=Q(c,"display"),!d[A]&&"none"!==
z&&e._data(c,"olddisplay",z)));
for(A=0;
A<s;
A++)if(c=m[A],c.style&&(!b||"none"===c.style.display||""===c.style.display))c.style.display=b?d[A]||"":"none";
return m
}function E(m,b,c){
return(m=wc.exec(b))?Math.max(0,m[1]-(c||0))+(m[2]||"px"):b
}function Ya(m,b,c,z){
b=c===(z?"border":"content")?4:"width"===b?1:0;
for(var d=0;
4>b;
b+=2)"margin"===c&&(d+=e.css(m,c+ea[b],!0)),z?("content"===c&&(d-=parseFloat(Q(m,"padding"+ea[b]))||0),"margin"!==c&&(d-=parseFloat(Q(m,"border"+ea[b]+"Width"))||0)):(d+=parseFloat(Q(m,
"padding"+ea[b]))||0,"padding"!==c&&(d+=parseFloat(Q(m,"border"+ea[b]+"Width"))||0));
return d
}function H(m,b,c){
var z="width"===b?m.offsetWidth:m.offsetHeight,d=!0,A=e.support.boxSizing&&"border-box"===e.css(m,"boxSizing");
if(0>=z||null==z){
z=Q(m,b);
if(0>z||null==z)z=m.style[b];
if(za.test(z))return z;
d=A&&(e.support.boxSizingReliable||z===m.style[b]);
z=parseFloat(z)||0
}return z+Ya(m,b,c||(A?"border":"content"),d)+"px"
}function P(m){
if(Za[m])return Za[m];
var b=e("<"+m+">").appendTo(D.body),c=b.css("display");

b.remove();
if("none"===c||""===c){
la=D.body.appendChild(la||e.extend(D.createElement("iframe"),{
frameBorder:0,width:0,height:0
}));
if(!ma||!la.createElement)ma=(la.contentWindow||la.contentDocument).document,ma.write("<!doctype html><html><body>"),ma.close();
b=ma.body.appendChild(ma.createElement(m));
c=Q(b,"display");
D.body.removeChild(la)
}return Za[m]=c,c
}function M(m,b,c,z){
var d;
if(e.isArray(b))e.each(b,function(b,y){
c||xc.test(m)?z(m,y):M(m+"["+("object"==typeof y?b:"")+"]",y,c,z)
});
else if(!c&&
"object"===e.type(b))for(d in b)M(m+"["+d+"]",b[d],c,z);
else z(m,b)
}function Aa(m){
return function(b,c){
"string"!=typeof b&&(c=b,b="*");
var d,B,A=b.toLowerCase().split(fa),s=0,f=A.length;
if(e.isFunction(c))for(;
s<f;
s++)d=A[s],(B=/^\+/.test(d))&&(d=d.substr(1)||"*"),d=m[d]=m[d]||[],d[B?"unshift":"push"](c)
}
}function na(m,b,q,e,d,A){
d=d||b.dataTypes[0];
A=A||{

};
A[d]=!0;
var s;
d=m[d];
for(var f=0,j=d?d.length:0,g=m===$a;
f<j&&(g||!s);
f++)s=d[f](b,q,e),"string"==typeof s&&(!g||A[s]?s=c:(b.dataTypes.unshift(s),
s=na(m,b,q,e,s,A)));
return(g||!s)&&!A["*"]&&(s=na(m,b,q,e,"*",A)),s
}function sa(m,b){
var q,d,B=e.ajaxSettings.flatOptions||{

};
for(q in b)b[q]!==c&&((B[q]?m:d||(d={

}))[q]=b[q]);
d&&e.extend(!0,m,d)
}function Ab(){
try{
return new b.XMLHttpRequest
}catch(m){

}
}function Bb(){
return setTimeout(function(){
Ba=c
},0),Ba=e.now()
}function Cb(m,b,c){
var d,B=0,A=Ca.length,s=e.Deferred().always(function(){
delete f.elem
}),f=function(){
for(var b=Ba||Bb(),b=Math.max(0,j.startTime+j.duration-b),y=1-(b/j.duration||0),c=
0,q=j.tweens.length;
c<q;
c++)j.tweens[c].run(y);
return s.notifyWith(m,[j,y,b]),1>y&&q?b:(s.resolveWith(m,[j]),!1)
},j=s.promise({
elem:m,props:e.extend({

},b),opts:e.extend(!0,{
specialEasing:{

}
},c),originalProperties:b,originalOptions:c,startTime:Ba||Bb(),duration:c.duration,tweens:[],createTween:function(b,y){
var c=e.Tween(m,j.opts,b,y,j.opts.specialEasing[b]||j.opts.easing);
return j.tweens.push(c),c
},stop:function(b){
for(var y=0,c=b?j.tweens.length:0;
y<c;
y++)j.tweens[y].run(1);
return b?s.resolveWith(m,
[j,b]):s.rejectWith(m,[j,b]),this
}
});
b=j.props;
c=j.opts.specialEasing;
var g,l,n,u;
for(d in b)if(g=e.camelCase(d),l=c[g],n=b[d],e.isArray(n)&&(l=n[1],n=b[d]=n[0]),d!==g&&(b[g]=n,delete b[d]),(u=e.cssHooks[g])&&"expand"in u)for(d in n=u.expand(n),delete b[g],n)d in b||(b[d]=n[d],c[d]=l);
else c[g]=l;
for(;
B<A;
B++)if(d=Ca[B].call(j,m,b,j.opts))return d;
var r=j;
e.each(b,function(m,b){
for(var y=(ua[m]||[]).concat(ua["*"]),c=0,q=y.length;
c<q&&!y[c].call(r,m,b);
c++);

});
return e.isFunction(j.opts.start)&&j.opts.start.call(m,
j),e.fx.timer(e.extend(f,{
anim:j,queue:j.opts.queue,elem:m
})),j.progress(j.opts.progress).done(j.opts.done,j.opts.complete).fail(j.opts.fail).always(j.opts.always)
}function S(m,b,c,e,d){
return new S.prototype.init(m,b,c,e,d)
}function Da(m,b){
var c,e={
height:m
},d=0;
for(b=b?1:0;
4>d;
d+=2-b)c=ea[d],e["margin"+c]=e["padding"+c]=m;
return b&&(e.opacity=e.width=m),e
}function Db(m){
return e.isWindow(m)?m:9===m.nodeType?m.defaultView||m.parentWindow:!1
}var Eb,Ea,D=b.document,zc=b.location,Ac=b.navigator,Bc=
b.jQuery,Cc=b.$,Fb=Array.prototype.push,aa=Array.prototype.slice,Gb=Array.prototype.indexOf,Dc=Object.prototype.toString,ab=Object.prototype.hasOwnProperty,bb=String.prototype.trim,e=function(m,b){
return new e.fn.init(m,b,Eb)
},Fa=/[\-+]?(?:\d*\.|)\d+(?:[eE][\-+]?\d+|)/.source,Ec=/\S/,fa=/\s+/,Fc=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,Gc=/^(?:[^#<]*(<[\w\W]+>)[^>]*$|#([\w\-]*)$)/,Hb=/^<(\w+)\s*\/?>(?:<\/\1>|)$/,Hc=/^[\],:{

}\s]*$/,Ic=/(?:^|:|,)(?:\s*\[)+/g,Jc=/\\(?:["\\\/bfnrt]|u[\da-fA-F]{
4
})/g,Kc=/"[^"\\\r\n]*"|true|false|null|-?(?:\d\d*\.|)\d+(?:[eE][\-+]?\d+|)/g,
Lc=/^-ms-/,Mc=/-([\da-z])/gi,Nc=function(m,b){
return(b+"").toUpperCase()
},Ga=function(){
D.addEventListener?(D.removeEventListener("DOMContentLoaded",Ga,!1),e.ready()):"complete"===D.readyState&&(D.detachEvent("onreadystatechange",Ga),e.ready())
},Ib={

};
e.fn=e.prototype={
constructor:e,init:function(m,b,q){
var d,B;
if(!m)return this;
if(m.nodeType)return this.context=this[0]=m,this.length=1,this;
if("string"==typeof m){
"<"===m.charAt(0)&&">"===m.charAt(m.length-1)&&3<=m.length?d=[null,m,null]:d=Gc.exec(m);

if(d&&(d[1]||!b)){
if(d[1])return b=b instanceof e?b[0]:b,B=b&&b.nodeType?b.ownerDocument||b:D,m=e.parseHTML(d[1],B,!0),Hb.test(d[1])&&e.isPlainObject(b)&&this.attr.call(m,b,!0),e.merge(this,m);
if((b=D.getElementById(d[2]))&&b.parentNode){
if(b.id!==d[2])return q.find(m);
this.length=1;
this[0]=b
}return this.context=D,this.selector=m,this
}return!b||b.jquery?(b||q).find(m):this.constructor(b).find(m)
}return e.isFunction(m)?q.ready(m):(m.selector!==c&&(this.selector=m.selector,this.context=m.context),e.makeArray(m,
this))
},selector:"",jquery:"1.8.2",length:0,size:function(){
return this.length
},toArray:function(){
return aa.call(this)
},get:function(m){
return null==m?this.toArray():0>m?this[this.length+m]:this[m]
},pushStack:function(m,b,c){
m=e.merge(this.constructor(),m);
return m.prevObject=this,m.context=this.context,"find"===b?m.selector=this.selector+(this.selector?" ":"")+c:b&&(m.selector=this.selector+"."+b+"("+c+")"),m
},each:function(m,b){
return e.each(this,m,b)
},ready:function(m){
return e.ready.promise().done(m),
this
},eq:function(m){
return m=+m,-1===m?this.slice(m):this.slice(m,m+1)
},first:function(){
return this.eq(0)
},last:function(){
return this.eq(-1)
},slice:function(){
return this.pushStack(aa.apply(this,arguments),"slice",aa.call(arguments).join(","))
},map:function(m){
return this.pushStack(e.map(this,function(b,c){
return m.call(b,c,b)
}))
},end:function(){
return this.prevObject||this.constructor(null)
},push:Fb,sort:[].sort,splice:[].splice
};
e.fn.init.prototype=e.fn;
e.extend=e.fn.extend=function(){
var m,
b,q,d,B,A,s=arguments[0]||{

},j=1,f=arguments.length,g=!1;
"boolean"==typeof s&&(g=s,s=arguments[1]||{

},j=2);
"object"!=typeof s&&!e.isFunction(s)&&(s={

});
for(f===j&&(s=this,--j);
j<f;
j++)if(null!=(m=arguments[j]))for(b in m)q=s[b],d=m[b],s!==d&&(g&&d&&(e.isPlainObject(d)||(B=e.isArray(d)))?(B?(B=!1,A=q&&e.isArray(q)?q:[]):A=q&&e.isPlainObject(q)?q:{

},s[b]=e.extend(g,A,d)):d!==c&&(s[b]=d));
return s
};
e.extend({
noConflict:function(m){
return b.$===e&&(b.$=Cc),m&&b.jQuery===e&&(b.jQuery=Bc),e
},isReady:!1,
readyWait:1,holdReady:function(m){
m?e.readyWait++:e.ready(!0)
},ready:function(m){
if(!(!0===m?--e.readyWait:e.isReady)){
if(!D.body)return setTimeout(e.ready,1);
e.isReady=!0;
!0!==m&&0<--e.readyWait||(Ea.resolveWith(D,[e]),e.fn.trigger&&e(D).trigger("ready").off("ready"))
}
},isFunction:function(m){
return"function"===e.type(m)
},isArray:Array.isArray||function(m){
return"array"===e.type(m)
},isWindow:function(m){
return null!=m&&m==m.window
},isNumeric:function(m){
return!isNaN(parseFloat(m))&&isFinite(m)
},
type:function(m){
return null==m?String(m):Ib[Dc.call(m)]||"object"
},isPlainObject:function(m){
if(!m||"object"!==e.type(m)||m.nodeType||e.isWindow(m))return!1;
try{
if(m.constructor&&!ab.call(m,"constructor")&&!ab.call(m.constructor.prototype,"isPrototypeOf"))return!1
}catch(b){
return!1
}for(var q in m);
return q===c||ab.call(m,q)
},isEmptyObject:function(m){
for(var b in m)return!1;
return!0
},error:function(m){
throw Error(m);

},parseHTML:function(m,b,c){
var d;
return!m||"string"!=typeof m?null:("boolean"==
typeof b&&(c=b,b=0),b=b||D,(d=Hb.exec(m))?[b.createElement(d[1])]:(d=e.buildFragment([m],b,c?null:[]),e.merge([],(d.cacheable?e.clone(d.fragment):d.fragment).childNodes)))
},parseJSON:function(m){
if(!m||"string"!=typeof m)return null;
m=e.trim(m);
if(b.JSON&&b.JSON.parse)return b.JSON.parse(m);
if(Hc.test(m.replace(Jc,"@").replace(Kc,"]").replace(Ic,"")))return(new Function("return "+m))();
e.error("Invalid JSON: "+m)
},parseXML:function(m){
var y,q;
if(!m||"string"!=typeof m)return null;
try{
b.DOMParser?
(q=new DOMParser,y=q.parseFromString(m,"text/xml")):(y=new ActiveXObject("Microsoft.XMLDOM"),y.async="false",y.loadXML(m))
}catch(d){
y=c
}return(!y||!y.documentElement||y.getElementsByTagName("parsererror").length)&&e.error("Invalid XML: "+m),y
},noop:function(){

},globalEval:function(m){
m&&Ec.test(m)&&(b.execScript||function(m){
b.eval.call(b,m)
})(m)
},camelCase:function(m){
return m.replace(Lc,"ms-").replace(Mc,Nc)
},nodeName:function(m,b){
return m.nodeName&&m.nodeName.toLowerCase()===b.toLowerCase()
},
each:function(m,b,q){
var d,B=0,A=m.length,s=A===c||e.isFunction(m);
if(q)if(s)for(d in m){
if(!1===b.apply(m[d],q))break
}else for(;
B<A&&!1!==b.apply(m[B++],q);
);
else if(s)for(d in m){
if(!1===b.call(m[d],d,m[d]))break
}else for(;
B<A&&!1!==b.call(m[B],B,m[B++]);
);
return m
},trim:bb&&!bb.call("\ufeff\u00a0")?function(m){
return null==m?"":bb.call(m)
}:function(m){
return null==m?"":(m+"").replace(Fc,"")
},makeArray:function(m,b){
var c,d=b||[];
return null!=m&&(c=e.type(m),null==m.length||"string"===c||"function"===
c||"regexp"===c||e.isWindow(m)?Fb.call(d,m):e.merge(d,m)),d
},inArray:function(m,b,c){
var e;
if(b){
if(Gb)return Gb.call(b,m,c);
e=b.length;
for(c=c?0>c?Math.max(0,e+c):c:0;
c<e;
c++)if(c in b&&b[c]===m)return c
}return-1
},merge:function(m,b){
var q=b.length,e=m.length,d=0;
if("number"==typeof q)for(;
d<q;
d++)m[e++]=b[d];
else for(;
b[d]!==c;
)m[e++]=b[d++];
return m.length=e,m
},grep:function(m,b,c){
var e,d=[],A=0,s=m.length;
for(c=!!c;
A<s;
A++)e=!!b(m[A],A),c!==e&&d.push(m[A]);
return d
},map:function(m,b,q){
var d,
B,A=[],s=0,j=m.length;
if(m instanceof e||j!==c&&"number"==typeof j&&(0<j&&m[0]&&m[j-1]||0===j||e.isArray(m)))for(;
s<j;
s++)d=b(m[s],s,q),null!=d&&(A[A.length]=d);
else for(B in m)d=b(m[B],B,q),null!=d&&(A[A.length]=d);
return A.concat.apply([],A)
},guid:1,proxy:function(m,b){
var q,d,B;
return"string"==typeof b&&(q=m[b],b=m,m=q),e.isFunction(m)?(d=aa.call(arguments,2),B=function(){
return m.apply(b,d.concat(aa.call(arguments)))
},B.guid=m.guid=m.guid||e.guid++,B):c
},access:function(b,y,q,d,B,A,s){
var j,f=
null==q,g=0,n=b.length;
if(q&&"object"==typeof q){
for(g in q)e.access(b,y,g,q[g],1,A,d);
B=1
}else if(d!==c){
j=s===c&&e.isFunction(d);
f&&(j?(j=y,y=function(b,m,c){
return j.call(e(b),c)
}):(y.call(b,d),y=null));
if(y)for(;
g<n;
g++)y(b[g],q,j?d.call(b[g],g,y(b[g],q)):d,s);
B=1
}return B?b:f?y.call(b):n?y(b[0],q):A
},now:function(){
return(new Date).getTime()
}
});
e.ready.promise=function(m){
if(!Ea)if(Ea=e.Deferred(),"complete"===D.readyState)setTimeout(e.ready,1);
else if(D.addEventListener)D.addEventListener("DOMContentLoaded",
Ga,!1),b.addEventListener("load",e.ready,!1);
else{
D.attachEvent("onreadystatechange",Ga);
b.attachEvent("onload",e.ready);
var c=!1;
try{
c=null==b.frameElement&&D.documentElement
}catch(q){

}c&&c.doScroll&&function B(){
if(!e.isReady){
try{
c.doScroll("left")
}catch(b){
return setTimeout(B,50)
}e.ready()
}
}()
}return Ea.promise(m)
};
e.each("Boolean Number String Function Array Date RegExp Object".split(" "),function(b,c){
Ib["[object "+c+"]"]=c.toLowerCase()
});
Eb=e(D);
var Jb={

};
e.Callbacks=function(b){
var y;
if("string"==
typeof b){
if(!(y=Jb[b])){
y=b;
var q=Jb[y]={

};
y=(e.each(y.split(fa),function(b,m){
q[m]=!0
}),q)
}
}else y=e.extend({

},b);
b=y;
var d,B,A,s,j,f,g=[],n=!b.once&&[],l=function(c){
d=b.memory&&c;
B=!0;
f=s||0;
s=0;
j=g.length;
for(A=!0;
g&&f<j;
f++)if(!1===g[f].apply(c[0],c[1])&&b.stopOnFalse){
d=!1;
break
}A=!1;
g&&(n?n.length&&l(n.shift()):d?g=[]:u.disable())
},u={
add:function(){
if(g){
var c=g.length;
(function yc(c){
e.each(c,function(c,y){
var q=e.type(y);
"function"===q&&(!b.unique||!u.has(y))?g.push(y):y&&y.length&&"string"!==
q&&yc(y)
})
})(arguments);
A?j=g.length:d&&(s=c,l(d))
}return this
},remove:function(){
return g&&e.each(arguments,function(b,m){
for(var c;
-1<(c=e.inArray(m,g,c));
)g.splice(c,1),A&&(c<=j&&j--,c<=f&&f--)
}),this
},has:function(b){
return-1<e.inArray(b,g)
},empty:function(){
return g=[],this
},disable:function(){
return g=n=d=c,this
},disabled:function(){
return!g
},lock:function(){
return n=c,d||u.disable(),this
},locked:function(){
return!n
},fireWith:function(b,m){
return m=m||[],m=[b,m.slice?m.slice():m],g&&(!B||n)&&
(A?n.push(m):l(m)),this
},fire:function(){
return u.fireWith(this,arguments),this
},fired:function(){
return!!B
}
};
return u
};
e.extend({
Deferred:function(b){
var c=[["resolve","done",e.Callbacks("once memory"),"resolved"],["reject","fail",e.Callbacks("once memory"),"rejected"],["notify","progress",e.Callbacks("memory")]],q="pending",d={
state:function(){
return q
},always:function(){
return B.done(arguments).fail(arguments),this
},then:function(){
var b=arguments;
return e.Deferred(function(m){
e.each(c,function(c,
y){
var q=y[0],d=b[c];
B[y[1]](e.isFunction(d)?function(){
var b=d.apply(this,arguments);
b&&e.isFunction(b.promise)?b.promise().done(m.resolve).fail(m.reject).progress(m.notify):m[q+"With"](this===B?m:this,[b])
}:m[q])
});
b=null
}).promise()
},promise:function(b){
return null!=b?e.extend(b,d):d
}
},B={

};
return d.pipe=d.then,e.each(c,function(b,m){
var e=m[2],j=m[3];
d[m[1]]=e.add;
j&&e.add(function(){
q=j
},c[b^1][2].disable,c[2][2].lock);
B[m[0]]=e.fire;
B[m[0]+"With"]=e.fireWith
}),d.promise(B),b&&b.call(B,B),B
},
when:function(b){
var c=0,q=aa.call(arguments),d=q.length,B=1!==d||b&&e.isFunction(b.promise)?d:0,j=1===B?b:e.Deferred(),s=function(b,m,c){
return function(y){
m[b]=this;
c[b]=1<arguments.length?aa.call(arguments):y;
c===f?j.notifyWith(m,c):--B||j.resolveWith(m,c)
}
},f,g,n;
if(1<d){
f=Array(d);
g=Array(d);
for(n=Array(d);
c<d;
c++)q[c]&&e.isFunction(q[c].promise)?q[c].promise().done(s(c,n,q)).fail(j.reject).progress(s(c,g,f)):--B
}return B||j.resolveWith(n,q),j.promise()
}
});
var Oc=e,cb,O,Ha,ga,Ia,Ja,T,ha,Ka,db,
va,Kb,K=D.createElement("div");
K.setAttribute("className","t");
K.innerHTML="  <link/><table></table><a href='/a'>a</a><input type='checkbox'/>";
Ha=K.getElementsByTagName("*");
ga=K.getElementsByTagName("a")[0];
ga.style.cssText="top:1px;
float:left;
opacity:.5";
if(!Ha||!Ha.length)cb={

};
else{
Ia=D.createElement("select");
Ja=Ia.appendChild(D.createElement("option"));
T=K.getElementsByTagName("input")[0];
O={
leadingWhitespace:3===K.firstChild.nodeType,tbody:!K.getElementsByTagName("tbody").length,htmlSerialize:!!K.getElementsByTagName("link").length,
style:/top/.test(ga.getAttribute("style")),hrefNormalized:"/a"===ga.getAttribute("href"),opacity:/^0.5/.test(ga.style.opacity),cssFloat:!!ga.style.cssFloat,checkOn:"on"===T.value,optSelected:Ja.selected,getSetAttribute:"t"!==K.className,enctype:!!D.createElement("form").enctype,html5Clone:"<:nav></:nav>"!==D.createElement("nav").cloneNode(!0).outerHTML,boxModel:"CSS1Compat"===D.compatMode,submitBubbles:!0,changeBubbles:!0,focusinBubbles:!1,deleteExpando:!0,noCloneEvent:!0,inlineBlockNeedsLayout:!1,
shrinkWrapBlocks:!1,reliableMarginRight:!0,boxSizingReliable:!0,pixelPosition:!1
};
T.checked=!0;
O.noCloneChecked=T.cloneNode(!0).checked;
Ia.disabled=!0;
O.optDisabled=!Ja.disabled;
try{
delete K.test
}catch(Qd){
O.deleteExpando=!1
}!K.addEventListener&&K.attachEvent&&K.fireEvent&&(K.attachEvent("onclick",Kb=function(){
O.noCloneEvent=!1
}),K.cloneNode(!0).fireEvent("onclick"),K.detachEvent("onclick",Kb));
T=D.createElement("input");
T.value="t";
T.setAttribute("type","radio");
O.radioValue="t"===T.value;
T.setAttribute("checked",
"checked");
T.setAttribute("name","t");
K.appendChild(T);
ha=D.createDocumentFragment();
ha.appendChild(K.lastChild);
O.checkClone=ha.cloneNode(!0).cloneNode(!0).lastChild.checked;
O.appendChecked=T.checked;
ha.removeChild(T);
ha.appendChild(K);
if(K.attachEvent)for(db in{
submit:!0,change:!0,focusin:!0
})Ka="on"+db,(va=Ka in K)||(K.setAttribute(Ka,"return;
"),va="function"==typeof K[Ka]),O[db+"Bubbles"]=va;
cb=(e(function(){
var m,c,d,e,B=D.getElementsByTagName("body")[0];
B&&(m=D.createElement("div"),m.style.cssText=
"visibility:hidden;
border:0;
width:0;
height:0;
position:static;
top:0;
margin-top:1px",B.insertBefore(m,B.firstChild),c=D.createElement("div"),m.appendChild(c),c.innerHTML="<table><tr><td></td><td>t</td></tr></table>",d=c.getElementsByTagName("td"),d[0].style.cssText="padding:0;
margin:0;
border:0;
display:none",va=0===d[0].offsetHeight,d[0].style.display="",d[1].style.display="none",O.reliableHiddenOffsets=va&&0===d[0].offsetHeight,c.innerHTML="",c.style.cssText="box-sizing:border-box;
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
O.boxSizing=4===c.offsetWidth,O.doesNotIncludeMarginInBodyOffset=1!==B.offsetTop,b.getComputedStyle&&(O.pixelPosition="1%"!==(b.getComputedStyle(c,null)||{

}).top,O.boxSizingReliable="4px"===(b.getComputedStyle(c,null)||{
width:"4px"
}).width,e=D.createElement("div"),e.style.cssText=c.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
",e.style.marginRight=e.style.width="0",c.style.width="1px",c.appendChild(e),O.reliableMarginRight=!parseFloat((b.getComputedStyle(e,null)||{

}).marginRight)),
"undefined"!=typeof c.style.zoom&&(c.innerHTML="",c.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
width:1px;
padding:1px;
display:inline;
zoom:1",O.inlineBlockNeedsLayout=3===c.offsetWidth,c.style.display="block",c.style.overflow="visible",c.innerHTML="<div></div>",c.firstChild.style.width="5px",O.shrinkWrapBlocks=3!==c.offsetWidth,m.style.zoom=1),B.removeChild(m))
}),ha.removeChild(K),Ha=ga=Ia=Ja=T=ha=K=null,O)
}Oc.support=cb;
var uc=/(?:\{
[\s\S]*\
}|\[[\s\S]*\])$/,tc=/([A-Z])/g;

e.extend({
cache:{

},deletedIds:[],uuid:0,expando:"jQuery"+(e.fn.jquery+Math.random()).replace(/\D/g,""),noData:{
embed:!0,object:"clsid:D27CDB6E-AE6D-11cf-96B8-444553540000",applet:!0
},hasData:function(b){
return b=b.nodeType?e.cache[b[e.expando]]:b[e.expando],!!b&&!f(b)
},data:function(b,y,d,z){
if(e.acceptData(b)){
var B,j,s=e.expando,f="string"==typeof y,g=b.nodeType,n=g?e.cache:b,l=g?b[s]:b[s]&&s;
if(l&&n[l]&&(z||n[l].data)||!(f&&d===c)){
l||(g?b[s]=l=e.deletedIds.pop()||e.guid++:l=s);
n[l]||(n[l]={

},
g||(n[l].toJSON=e.noop));
if("object"==typeof y||"function"==typeof y)z?n[l]=e.extend(n[l],y):n[l].data=e.extend(n[l].data,y);
return B=n[l],z||(B.data||(B.data={

}),B=B.data),d!==c&&(B[e.camelCase(y)]=d),f?(j=B[y],null==j&&(j=B[e.camelCase(y)])):j=B,j
}
}
},removeData:function(b,c,d){
if(e.acceptData(b)){
var z,B,j,s=b.nodeType,g=s?e.cache:b,n=s?b[e.expando]:e.expando;
if(g[n]){
if(c&&(z=d?g[n]:g[n].data)){
e.isArray(c)||(c in z?c=[c]:(c=e.camelCase(c),c in z?c=[c]:c=c.split(" ")));
B=0;
for(j=c.length;
B<j;
B++)delete z[c[B]];

if(!(d?f:e.isEmptyObject)(z))return
}if(d||!(delete g[n].data,!f(g[n])))s?e.cleanData([b],!0):e.support.deleteExpando||g!=g.window?delete g[n]:g[n]=null
}
}
},_data:function(b,c,d){
return e.data(b,c,d,!0)
},acceptData:function(b){
var c=b.nodeName&&e.noData[b.nodeName.toLowerCase()];
return!c||!0!==c&&b.getAttribute("classid")===c
}
});
e.fn.extend({
data:function(b,y){
var q,z,B,j,s,f=this[0],g=0,n=null;
if(b===c){
if(this.length&&(n=e.data(f),1===f.nodeType&&!e._data(f,"parsedAttrs"))){
B=f.attributes;
for(s=B.length;
g<
s;
g++)j=B[g].name,j.indexOf("data-")||(j=e.camelCase(j.substring(5)),d(f,j,n[j]));
e._data(f,"parsedAttrs",!0)
}return n
}return"object"==typeof b?this.each(function(){
e.data(this,b)
}):(q=b.split(".",2),q[1]=q[1]?"."+q[1]:"",z=q[1]+"!",e.access(this,function(y){
if(y===c)return n=this.triggerHandler("getData"+z,[q[0]]),n===c&&f&&(n=e.data(f,b),n=d(f,b,n)),n===c&&q[1]?this.data(q[0]):n;
q[1]=y;
this.each(function(){
var c=e(this);
c.triggerHandler("setData"+z,q);
e.data(this,b,y);
c.triggerHandler("changeData"+
z,q)
})
},null,y,1<arguments.length,null,!1))
},removeData:function(b){
return this.each(function(){
e.removeData(this,b)
})
}
});
e.extend({
queue:function(b,c,d){
var z;
if(b)return c=(c||"fx")+"queue",z=e._data(b,c),d&&(!z||e.isArray(d)?z=e._data(b,c,e.makeArray(d)):z.push(d)),z||[]
},dequeue:function(b,c){
c=c||"fx";
var d=e.queue(b,c),z=d.length,B=d.shift(),j=e._queueHooks(b,c),s=function(){
e.dequeue(b,c)
};
"inprogress"===B&&(B=d.shift(),z--);
B&&("fx"===c&&d.unshift("inprogress"),delete j.stop,B.call(b,s,j));

!z&&j&&j.empty.fire()
},_queueHooks:function(b,c){
var d=c+"queueHooks";
return e._data(b,d)||e._data(b,d,{
empty:e.Callbacks("once memory").add(function(){
e.removeData(b,c+"queue",!0);
e.removeData(b,d,!0)
})
})
}
});
e.fn.extend({
queue:function(b,y){
var d=2;
return"string"!=typeof b&&(y=b,b="fx",d--),arguments.length<d?e.queue(this[0],b):y===c?this:this.each(function(){
var c=e.queue(this,b,y);
e._queueHooks(this,b);
"fx"===b&&"inprogress"!==c[0]&&e.dequeue(this,b)
})
},dequeue:function(b){
return this.each(function(){
e.dequeue(this,
b)
})
},delay:function(b,c){
return b=e.fx?e.fx.speeds[b]||b:b,c=c||"fx",this.queue(c,function(c,y){
var d=setTimeout(c,b);
y.stop=function(){
clearTimeout(d)
}
})
},clearQueue:function(b){
return this.queue(b||"fx",[])
},promise:function(b,y){
var d,z=1,B=e.Deferred(),j=this,s=this.length,f=function(){
--z||B.resolveWith(j,[j])
};
"string"!=typeof b&&(y=b,b=c);
for(b=b||"fx";
s--;
)(d=e._data(j[s],b+"queueHooks"))&&d.empty&&(z++,d.empty.add(f));
return f(),B.promise(y)
}
});
var ba,Lb,Mb,Nb=/[\t\r\n]/g,Pc=/\r/g,Qc=/^(?:button|input)$/i,
Rc=/^(?:button|input|object|select|textarea)$/i,Sc=/^a(?:rea|)$/i,Ob=/^(?:autofocus|autoplay|async|checked|controls|defer|disabled|hidden|loop|multiple|open|readonly|required|scoped|selected)$/i,Pb=e.support.getSetAttribute;
e.fn.extend({
attr:function(b,c){
return e.access(this,e.attr,b,c,1<arguments.length)
},removeAttr:function(b){
return this.each(function(){
e.removeAttr(this,b)
})
},prop:function(b,c){
return e.access(this,e.prop,b,c,1<arguments.length)
},removeProp:function(b){
return b=e.propFix[b]||
b,this.each(function(){
try{
this[b]=c,delete this[b]
}catch(y){

}
})
},addClass:function(b){
var c,d,z,j,f,s,g;
if(e.isFunction(b))return this.each(function(c){
e(this).addClass(b.call(this,c,this.className))
});
if(b&&"string"==typeof b){
c=b.split(fa);
d=0;
for(z=this.length;
d<z;
d++)if(j=this[d],1===j.nodeType)if(!j.className&&1===c.length)j.className=b;
else{
f=" "+j.className+" ";
s=0;
for(g=c.length;
s<g;
s++)0>f.indexOf(" "+c[s]+" ")&&(f+=c[s]+" ");
j.className=e.trim(f)
}
}return this
},removeClass:function(b){
var y,
d,z,j,f,s,g;
if(e.isFunction(b))return this.each(function(c){
e(this).removeClass(b.call(this,c,this.className))
});
if(b&&"string"==typeof b||b===c){
y=(b||"").split(fa);
s=0;
for(g=this.length;
s<g;
s++)if(z=this[s],1===z.nodeType&&z.className){
d=(" "+z.className+" ").replace(Nb," ");
j=0;
for(f=y.length;
j<f;
j++)for(;
0<=d.indexOf(" "+y[j]+" ");
)d=d.replace(" "+y[j]+" "," ");
z.className=b?e.trim(d):""
}
}return this
},toggleClass:function(b,c){
var d=typeof b,z="boolean"==typeof c;
return e.isFunction(b)?this.each(function(d){
e(this).toggleClass(b.call(this,
d,this.className,c),c)
}):this.each(function(){
if("string"===d)for(var j,f=0,s=e(this),g=c,n=b.split(fa);
j=n[f++];
)g=z?g:!s.hasClass(j),s[g?"addClass":"removeClass"](j);
else if("undefined"===d||"boolean"===d)this.className&&e._data(this,"__className__",this.className),this.className=this.className||!1===b?"":e._data(this,"__className__")||""
})
},hasClass:function(b){
b=" "+b+" ";
for(var c=0,d=this.length;
c<d;
c++)if(1===this[c].nodeType&&0<=(" "+this[c].className+" ").replace(Nb," ").indexOf(b))return!0;

return!1
},val:function(b){
var y,d,z,j=this[0];
if(arguments.length)return z=e.isFunction(b),this.each(function(d){
var q,j=e(this);
if(1===this.nodeType&&(z?q=b.call(this,d,j.val()):q=b,null==q?q="":"number"==typeof q?q+="":e.isArray(q)&&(q=e.map(q,function(b){
return null==b?"":b+""
})),y=e.valHooks[this.type]||e.valHooks[this.nodeName.toLowerCase()],!y||!("set"in y)||y.set(this,q,"value")===c))this.value=q
});
if(j)return y=e.valHooks[j.type]||e.valHooks[j.nodeName.toLowerCase()],y&&"get"in y&&(d=y.get(j,
"value"))!==c?d:(d=j.value,"string"==typeof d?d.replace(Pc,""):null==d?"":d)
}
});
e.extend({
valHooks:{
option:{
get:function(b){
var c=b.attributes.value;
return!c||c.specified?b.value:b.text
}
},select:{
get:function(b){
var c,d,z=b.selectedIndex,j=[],f=b.options,s="select-one"===b.type;
if(0>z)return null;
b=s?z:0;
for(d=s?z+1:f.length;
b<d;
b++)if(c=f[b],c.selected&&(e.support.optDisabled?!c.disabled:null===c.getAttribute("disabled"))&&(!c.parentNode.disabled||!e.nodeName(c.parentNode,"optgroup"))){
c=e(c).val();

if(s)return c;
j.push(c)
}return s&&!j.length&&f.length?e(f[z]).val():j
},set:function(b,c){
var d=e.makeArray(c);
return e(b).find("option").each(function(){
this.selected=0<=e.inArray(e(this).val(),d)
}),d.length||(b.selectedIndex=-1),d
}
}
},attrFn:{

},attr:function(b,d,q,z){
var j,f,s=b.nodeType;
if(b&&!(3===s||8===s||2===s)){
if(z&&e.isFunction(e.fn[d]))return e(b)[d](q);
if("undefined"==typeof b.getAttribute)return e.prop(b,d,q);
(z=1!==s||!e.isXMLDoc(b))&&(d=d.toLowerCase(),f=e.attrHooks[d]||(Ob.test(d)?Lb:
ba));
if(q!==c){
if(null===q){
e.removeAttr(b,d);
return
}return f&&"set"in f&&z&&(j=f.set(b,q,d))!==c?j:(b.setAttribute(d,q+""),q)
}return f&&"get"in f&&z&&null!==(j=f.get(b,d))?j:(j=b.getAttribute(d),null===j?c:j)
}
},removeAttr:function(b,c){
var d,z,j,f,s=0;
if(c&&1===b.nodeType)for(z=c.split(fa);
s<z.length;
s++)(j=z[s])&&(d=e.propFix[j]||j,f=Ob.test(j),f||e.attr(b,j,""),b.removeAttribute(Pb?j:d),f&&d in b&&(b[d]=!1))
},attrHooks:{
type:{
set:function(b,c){
if(Qc.test(b.nodeName)&&b.parentNode)e.error("type property can't be changed");

else if(!e.support.radioValue&&"radio"===c&&e.nodeName(b,"input")){
var d=b.value;
return b.setAttribute("type",c),d&&(b.value=d),c
}
}
},value:{
get:function(b,c){
return ba&&e.nodeName(b,"button")?ba.get(b,c):c in b?b.value:null
},set:function(b,c,d){
if(ba&&e.nodeName(b,"button"))return ba.set(b,c,d);
b.value=c
}
}
},propFix:{
tabindex:"tabIndex",readonly:"readOnly","for":"htmlFor","class":"className",maxlength:"maxLength",cellspacing:"cellSpacing",cellpadding:"cellPadding",rowspan:"rowSpan",colspan:"colSpan",
usemap:"useMap",frameborder:"frameBorder",contenteditable:"contentEditable"
},prop:function(b,d,q){
var z,j,f,s=b.nodeType;
if(b&&!(3===s||8===s||2===s))return f=1!==s||!e.isXMLDoc(b),f&&(d=e.propFix[d]||d,j=e.propHooks[d]),q!==c?j&&"set"in j&&(z=j.set(b,q,d))!==c?z:b[d]=q:j&&"get"in j&&null!==(z=j.get(b,d))?z:b[d]
},propHooks:{
tabIndex:{
get:function(b){
var d=b.getAttributeNode("tabindex");
return d&&d.specified?parseInt(d.value,10):Rc.test(b.nodeName)||Sc.test(b.nodeName)&&b.href?0:c
}
}
}
});
Lb={
get:function(b,
d){
var q,z=e.prop(b,d);
return!0===z||"boolean"!=typeof z&&(q=b.getAttributeNode(d))&&!1!==q.nodeValue?d.toLowerCase():c
},set:function(b,c,d){
var z;
return!1===c?e.removeAttr(b,d):(z=e.propFix[d]||d,z in b&&(b[z]=!0),b.setAttribute(d,d.toLowerCase())),d
}
};
Pb||(Mb={
name:!0,id:!0,coords:!0
},ba=e.valHooks.button={
get:function(b,d){
var e;
return e=b.getAttributeNode(d),e&&(Mb[d]?""!==e.value:e.specified)?e.value:c
},set:function(b,c,d){
var e=b.getAttributeNode(d);
return e||(e=D.createAttribute(d),b.setAttributeNode(e)),
e.value=c+""
}
},e.each(["width","height"],function(b,c){
e.attrHooks[c]=e.extend(e.attrHooks[c],{
set:function(b,m){
if(""===m)return b.setAttribute(c,"auto"),m
}
})
}),e.attrHooks.contenteditable={
get:ba.get,set:function(b,c,d){
""===c&&(c="false");
ba.set(b,c,d)
}
});
e.support.hrefNormalized||e.each(["href","src","width","height"],function(b,d){
e.attrHooks[d]=e.extend(e.attrHooks[d],{
get:function(b){
b=b.getAttribute(d,2);
return null===b?c:b
}
})
});
e.support.style||(e.attrHooks.style={
get:function(b){
return b.style.cssText.toLowerCase()||
c
},set:function(b,c){
return b.style.cssText=c+""
}
});
e.support.optSelected||(e.propHooks.selected=e.extend(e.propHooks.selected,{
get:function(b){
b=b.parentNode;
return b&&(b.selectedIndex,b.parentNode&&b.parentNode.selectedIndex),null
}
}));
e.support.enctype||(e.propFix.enctype="encoding");
e.support.checkOn||e.each(["radio","checkbox"],function(){
e.valHooks[this]={
get:function(b){
return null===b.getAttribute("value")?"on":b.value
}
}
});
e.each(["radio","checkbox"],function(){
e.valHooks[this]=e.extend(e.valHooks[this],
{
set:function(b,c){
if(e.isArray(c))return b.checked=0<=e.inArray(e(b).val(),c)
}
})
});
var eb=/^(?:textarea|input|select)$/i,Qb=/^([^\.]*|)(?:\.(.+)|)$/,Tc=/(?:^|\s)hover(\.\S+|)\b/,Uc=/^key/,Vc=/^(?:mouse|contextmenu)|click/,Rb=/^(?:focusinfocus|focusoutblur)$/,Sb=function(b){
return e.event.special.hover?b:b.replace(Tc,"mouseenter$1 mouseleave$1")
};
e.event={
add:function(b,d,q,z,j){
var f,s,g,n,l,u,r,p,v;
if(!(3===b.nodeType||8===b.nodeType||!d||!q||!(f=e._data(b)))){
q.handler&&(r=q,q=r.handler,j=r.selector);

q.guid||(q.guid=e.guid++);
(g=f.events)||(f.events=g={

});
(s=f.handle)||(f.handle=s=function(b){
return"undefined"!=typeof e&&(!b||e.event.triggered!==b.type)?e.event.dispatch.apply(s.elem,arguments):c
},s.elem=b);
d=e.trim(Sb(d)).split(" ");
for(f=0;
f<d.length;
f++){
n=Qb.exec(d[f])||[];
l=n[1];
u=(n[2]||"").split(".").sort();
v=e.event.special[l]||{

};
l=(j?v.delegateType:v.bindType)||l;
v=e.event.special[l]||{

};
n=e.extend({
type:l,origType:n[1],data:z,handler:q,guid:q.guid,selector:j,needsContext:j&&e.expr.match.needsContext.test(j),
namespace:u.join(".")
},r);
p=g[l];
if(!p&&(p=g[l]=[],p.delegateCount=0,!v.setup||!1===v.setup.call(b,z,u,s)))b.addEventListener?b.addEventListener(l,s,!1):b.attachEvent&&b.attachEvent("on"+l,s);
v.add&&(v.add.call(b,n),n.handler.guid||(n.handler.guid=q.guid));
j?p.splice(p.delegateCount++,0,n):p.push(n);
e.event.global[l]=!0
}b=null
}
},global:{

},remove:function(b,c,d,j,f){
var g,s,n,l,u,r,ta,p,v,t,x=e.hasData(b)&&e._data(b);
if(x&&(ta=x.events)){
c=e.trim(Sb(c||"")).split(" ");
for(g=0;
g<c.length;
g++)if(s=Qb.exec(c[g])||
[],n=l=s[1],s=s[2],n){
p=e.event.special[n]||{

};
n=(j?p.delegateType:p.bindType)||n;
v=ta[n]||[];
u=v.length;
s=s?RegExp("(^|\\.)"+s.split(".").sort().join("\\.(?:.*\\.|)")+"(\\.|$)"):null;
for(r=0;
r<v.length;
r++)t=v[r],(f||l===t.origType)&&(!d||d.guid===t.guid)&&(!s||s.test(t.namespace))&&(!j||j===t.selector||"**"===j&&t.selector)&&(v.splice(r--,1),t.selector&&v.delegateCount--,p.remove&&p.remove.call(b,t));
0===v.length&&u!==v.length&&((!p.teardown||!1===p.teardown.call(b,s,x.handle))&&e.removeEvent(b,
n,x.handle),delete ta[n])
}else for(n in ta)e.event.remove(b,n+c[g],d,j,!0);
e.isEmptyObject(ta)&&(delete x.handle,e.removeData(b,"events",!0))
}
},customEvent:{
getData:!0,setData:!0,changeData:!0
},trigger:function(m,d,q,j){
if(!q||3!==q.nodeType&&8!==q.nodeType){
var f,g,s,n,l,u,r,p=m.type||m;
n=[];
if(!Rb.test(p+e.event.triggered)&&(0<=p.indexOf("!")&&(p=p.slice(0,-1),f=!0),0<=p.indexOf(".")&&(n=p.split("."),p=n.shift(),n.sort()),q&&!e.event.customEvent[p]||e.event.global[p]))if(m="object"==typeof m?m[e.expando]?
m:new e.Event(p,m):new e.Event(p),m.type=p,m.isTrigger=!0,m.exclusive=f,m.namespace=n.join("."),m.namespace_re=m.namespace?RegExp("(^|\\.)"+n.join("\\.(?:.*\\.|)")+"(\\.|$)"):null,n=0>p.indexOf(":")?"on"+p:"",q){
if(m.result=c,m.target||(m.target=q),d=null!=d?e.makeArray(d):[],d.unshift(m),l=e.event.special[p]||{

},!(l.trigger&&!1===l.trigger.apply(q,d))){
r=[[q,l.bindType||p]];
if(!j&&!l.noBubble&&!e.isWindow(q)){
g=l.delegateType||p;
f=Rb.test(g+p)?q:q.parentNode;
for(s=q;
f;
f=f.parentNode)r.push([f,g]),
s=f;
s===(q.ownerDocument||D)&&r.push([s.defaultView||s.parentWindow||b,g])
}for(g=0;
g<r.length&&!m.isPropagationStopped();
g++)f=r[g][0],m.type=r[g][1],(u=(e._data(f,"events")||{

})[m.type]&&e._data(f,"handle"))&&u.apply(f,d),(u=n&&f[n])&&e.acceptData(f)&&u.apply&&!1===u.apply(f,d)&&m.preventDefault();
return m.type=p,!j&&!m.isDefaultPrevented()&&(!l._default||!1===l._default.apply(q.ownerDocument,d))&&("click"!==p||!e.nodeName(q,"a"))&&e.acceptData(q)&&n&&q[p]&&("focus"!==p&&"blur"!==p||0!==m.target.offsetWidth)&&
!e.isWindow(q)&&(s=q[n],s&&(q[n]=null),e.event.triggered=p,q[p](),e.event.triggered=c,s&&(q[n]=s)),m.result
}
}else for(g in q=e.cache,q)q[g].events&&q[g].events[p]&&e.event.trigger(m,d,q[g].handle.elem,!0)
}
},dispatch:function(m){
m=e.event.fix(m||b.event);
var d,q,j,f,g,s,n=(e._data(this,"events")||{

})[m.type]||[],l=n.delegateCount,u=aa.call(arguments),r=!m.exclusive&&!m.namespace,p=e.event.special[m.type]||{

},v=[];
u[0]=m;
m.delegateTarget=this;
if(!(p.preDispatch&&!1===p.preDispatch.call(this,m))){
if(l&&
(!m.button||"click"!==m.type))for(q=m.target;
q!=this;
q=q.parentNode||this)if(!0!==q.disabled||"click"!==m.type){
f={

};
g=[];
for(d=0;
d<l;
d++)j=n[d],s=j.selector,f[s]===c&&(f[s]=j.needsContext?0<=e(s,this).index(q):e.find(s,this,null,[q]).length),f[s]&&g.push(j);
g.length&&v.push({
elem:q,matches:g
})
}n.length>l&&v.push({
elem:this,matches:n.slice(l)
});
for(d=0;
d<v.length&&!m.isPropagationStopped();
d++){
f=v[d];
m.currentTarget=f.elem;
for(q=0;
q<f.matches.length&&!m.isImmediatePropagationStopped();
q++)if(j=f.matches[q],
r||!m.namespace&&!j.namespace||m.namespace_re&&m.namespace_re.test(j.namespace))m.data=j.data,m.handleObj=j,j=((e.event.special[j.origType]||{

}).handle||j.handler).apply(f.elem,u),j!==c&&(m.result=j,!1===j&&(m.preventDefault(),m.stopPropagation()))
}return p.postDispatch&&p.postDispatch.call(this,m),m.result
}
},props:"attrChange attrName relatedNode srcElement altKey bubbles cancelable ctrlKey currentTarget eventPhase metaKey relatedTarget shiftKey target timeStamp view which".split(" "),fixHooks:{

},
keyHooks:{
props:["char","charCode","key","keyCode"],filter:function(b,c){
return null==b.which&&(b.which=null!=c.charCode?c.charCode:c.keyCode),b
}
},mouseHooks:{
props:"button buttons clientX clientY fromElement offsetX offsetY pageX pageY screenX screenY toElement".split(" "),filter:function(b,d){
var e,j,f,g=d.button,s=d.fromElement;
return null==b.pageX&&null!=d.clientX&&(e=b.target.ownerDocument||D,j=e.documentElement,f=e.body,b.pageX=d.clientX+(j&&j.scrollLeft||f&&f.scrollLeft||0)-(j&&j.clientLeft||
f&&f.clientLeft||0),b.pageY=d.clientY+(j&&j.scrollTop||f&&f.scrollTop||0)-(j&&j.clientTop||f&&f.clientTop||0)),!b.relatedTarget&&s&&(b.relatedTarget=s===b.target?d.toElement:s),!b.which&&g!==c&&(b.which=g&1?1:g&2?3:g&4?2:0),b
}
},fix:function(b){
if(b[e.expando])return b;
var c,d,j=b,f=e.event.fixHooks[b.type]||{

},g=f.props?this.props.concat(f.props):this.props;
b=e.Event(j);
for(c=g.length;
c;
)d=g[--c],b[d]=j[d];
return b.target||(b.target=j.srcElement||D),3===b.target.nodeType&&(b.target=b.target.parentNode),
b.metaKey=!!b.metaKey,f.filter?f.filter(b,j):b
},special:{
load:{
noBubble:!0
},focus:{
delegateType:"focusin"
},blur:{
delegateType:"focusout"
},beforeunload:{
setup:function(b,c,d){
e.isWindow(this)&&(this.onbeforeunload=d)
},teardown:function(b,c){
this.onbeforeunload===c&&(this.onbeforeunload=null)
}
}
},simulate:function(b,c,d,j){
b=e.extend(new e.Event,d,{
type:b,isSimulated:!0,originalEvent:{

}
});
j?e.event.trigger(b,null,c):e.event.dispatch.call(c,b);
b.isDefaultPrevented()&&d.preventDefault()
}
};
e.event.handle=
e.event.dispatch;
e.removeEvent=D.removeEventListener?function(b,c,d){
b.removeEventListener&&b.removeEventListener(c,d,!1)
}:function(b,c,d){
c="on"+c;
b.detachEvent&&("undefined"==typeof b[c]&&(b[c]=null),b.detachEvent(c,d))
};
e.Event=function(b,c){
if(this instanceof e.Event)b&&b.type?(this.originalEvent=b,this.type=b.type,this.isDefaultPrevented=b.defaultPrevented||!1===b.returnValue||b.getPreventDefault&&b.getPreventDefault()?l:g):this.type=b,c&&e.extend(this,c),this.timeStamp=b&&b.timeStamp||e.now(),
this[e.expando]=!0;
else return new e.Event(b,c)
};
e.Event.prototype={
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

e.each({
mouseenter:"mouseover",mouseleave:"mouseout"
},function(b,c){
e.event.special[b]={
delegateType:c,bindType:c,handle:function(b){
var m,d=b.relatedTarget,j=b.handleObj;
if(!d||d!==this&&!e.contains(this,d))b.type=j.origType,m=j.handler.apply(this,arguments),b.type=c;
return m
}
}
});
e.support.submitBubbles||(e.event.special.submit={
setup:function(){
if(e.nodeName(this,"form"))return!1;
e.event.add(this,"click._submit keypress._submit",function(b){
b=b.target;
(b=e.nodeName(b,"input")||e.nodeName(b,"button")?
b.form:c)&&!e._data(b,"_submit_attached")&&(e.event.add(b,"submit._submit",function(b){
b._submit_bubble=!0
}),e._data(b,"_submit_attached",!0))
})
},postDispatch:function(b){
b._submit_bubble&&(delete b._submit_bubble,this.parentNode&&!b.isTrigger&&e.event.simulate("submit",this.parentNode,b,!0))
},teardown:function(){
if(e.nodeName(this,"form"))return!1;
e.event.remove(this,"._submit")
}
});
e.support.changeBubbles||(e.event.special.change={
setup:function(){
if(eb.test(this.nodeName)){
if("checkbox"===this.type||
"radio"===this.type)e.event.add(this,"propertychange._change",function(b){
"checked"===b.originalEvent.propertyName&&(this._just_changed=!0)
}),e.event.add(this,"click._change",function(b){
this._just_changed&&!b.isTrigger&&(this._just_changed=!1);
e.event.simulate("change",this,b,!0)
});
return!1
}e.event.add(this,"beforeactivate._change",function(b){
b=b.target;
eb.test(b.nodeName)&&!e._data(b,"_change_attached")&&(e.event.add(b,"change._change",function(b){
this.parentNode&&!b.isSimulated&&!b.isTrigger&&
e.event.simulate("change",this.parentNode,b,!0)
}),e._data(b,"_change_attached",!0))
})
},handle:function(b){
var c=b.target;
if(this!==c||b.isSimulated||b.isTrigger||"radio"!==c.type&&"checkbox"!==c.type)return b.handleObj.handler.apply(this,arguments)
},teardown:function(){
return e.event.remove(this,"._change"),!eb.test(this.nodeName)
}
});
e.support.focusinBubbles||e.each({
focus:"focusin",blur:"focusout"
},function(b,c){
var d=0,j=function(b){
e.event.simulate(c,b.target,e.event.fix(b),!0)
};
e.event.special[c]=
{
setup:function(){
0===d++&&D.addEventListener(b,j,!0)
},teardown:function(){
0===--d&&D.removeEventListener(b,j,!0)
}
}
});
e.fn.extend({
on:function(b,d,q,j,f){
var n,s;
if("object"==typeof b){
"string"!=typeof d&&(q=q||d,d=c);
for(s in b)this.on(s,d,q,b[s],f);
return this
}null==q&&null==j?(j=d,q=d=c):null==j&&("string"==typeof d?(j=q,q=c):(j=q,q=d,d=c));
if(!1===j)j=g;
else if(!j)return this;
return 1===f&&(n=j,j=function(b){
return e().off(b),n.apply(this,arguments)
},j.guid=n.guid||(n.guid=e.guid++)),this.each(function(){
e.event.add(this,
b,j,q,d)
})
},one:function(b,c,d,e){
return this.on(b,c,d,e,1)
},off:function(b,d,q){
var j,f;
if(b&&b.preventDefault&&b.handleObj)return j=b.handleObj,e(b.delegateTarget).off(j.namespace?j.origType+"."+j.namespace:j.origType,j.selector,j.handler),this;
if("object"==typeof b){
for(f in b)this.off(f,d,b[f]);
return this
}if(!1===d||"function"==typeof d)q=d,d=c;
return!1===q&&(q=g),this.each(function(){
e.event.remove(this,b,q,d)
})
},bind:function(b,c,d){
return this.on(b,null,c,d)
},unbind:function(b,c){
return this.off(b,
null,c)
},live:function(b,c,d){
return e(this.context).on(b,this.selector,c,d),this
},die:function(b,c){
return e(this.context).off(b,this.selector||"**",c),this
},delegate:function(b,c,d,e){
return this.on(c,b,d,e)
},undelegate:function(b,c,d){
return 1===arguments.length?this.off(b,"**"):this.off(c,b||"**",d)
},trigger:function(b,c){
return this.each(function(){
e.event.trigger(b,c,this)
})
},triggerHandler:function(b,c){
if(this[0])return e.event.trigger(b,c,this[0],!0)
},toggle:function(b){
var c=arguments,d=
b.guid||e.guid++,j=0,f=function(d){
var q=(e._data(this,"lastToggle"+b.guid)||0)%j;
return e._data(this,"lastToggle"+b.guid,q+1),d.preventDefault(),c[q].apply(this,arguments)||!1
};
for(f.guid=d;
j<c.length;
)c[j++].guid=d;
return this.click(f)
},hover:function(b,c){
return this.mouseenter(b).mouseleave(c||b)
}
});
e.each("blur focus focusin focusout load resize scroll unload click dblclick mousedown mouseup mousemove mouseover mouseout mouseenter mouseleave change select submit keydown keypress keyup error contextmenu".split(" "),
function(b,c){
e.fn[c]=function(b,m){
return null==m&&(m=b,b=null),0<arguments.length?this.on(c,null,b,m):this.trigger(c)
};
Uc.test(c)&&(e.event.fixHooks[c]=e.event.keyHooks);
Vc.test(c)&&(e.event.fixHooks[c]=e.event.mouseHooks)
});
var Wc=b,G=function(b,c,d,e){
d=d||[];
c=c||X;
var j,f,s,g,n=c.nodeType;
if(!b||"string"!=typeof b)return d;
if(1!==n&&9!==n)return[];
s=La(c);
if(!s&&!e&&(j=Xc.exec(b)))if(g=j[1])if(9===n){
f=c.getElementById(g);
if(!f||!f.parentNode)return d;
if(f.id===g)return d.push(f),d
}else{
if(c.ownerDocument&&
(f=c.ownerDocument.getElementById(g))&&Tb(c,f)&&f.id===g)return d.push(f),d
}else{
if(j[2])return oa.apply(d,pa.call(c.getElementsByTagName(b),0)),d;
if((g=j[3])&&Ub&&c.getElementsByClassName)return oa.apply(d,pa.call(c.getElementsByClassName(g),0)),d
}return fb(b.replace(Ma,"$1"),c,d,e,s)
},wa=function(b){
return function(c){
return"input"===c.nodeName.toLowerCase()&&c.type===b
}
},Vb=function(b){
return function(c){
var d=c.nodeName.toLowerCase();
return("input"===d||"button"===d)&&c.type===b
}
},ia=function(b){
return Y(function(c){
return c=
+c,Y(function(d,e){
for(var j,f=b([],d.length,c),s=f.length;
s--;
)d[j=f[s]]&&(d[j]=!(e[j]=d[j]))
})
})
},Na=function(b,c,d){
if(b===c)return d;
for(b=b.nextSibling;
b;
){
if(b===c)return-1;
b=b.nextSibling
}return 1
},Pa=function(b,c){
var d,e,j,f,s,g,n;
if(s=Wb[I][b])return c?0:s.slice(0);
s=b;
g=[];
for(n=L.preFilter;
s;
){
if(!d||(e=Yc.exec(s)))e&&(s=s.slice(e[0].length)),g.push(j=[]);
d=!1;
if(e=Zc.exec(s))j.push(d=new Xb(e.shift())),s=s.slice(d.length),d.type=e[0].replace(Ma," ");
for(f in L.filter)(e=Oa[f].exec(s))&&
(!n[f]||(e=n[f](e,X,!0)))&&(j.push(d=new Xb(e.shift())),s=s.slice(d.length),d.type=f,d.matches=e);
if(!d)break
}return c?s.length:s?G.error(b):Wb(b,g).slice(0)
},hb=function(b,c,d){
var e=c.dir,j=d&&"parentNode"===c.dir,f=$c++;
return c.first?function(c,d,y){
for(;
c=c[e];
)if(j||1===c.nodeType)return b(c,d,y)
}:function(c,d,y){
if(y)for(;
c=c[e];
){
if((j||1===c.nodeType)&&b(c,d,y))return c
}else for(var q,g=xa+" "+f+" ",n=g+gb;
c=c[e];
)if(j||1===c.nodeType){
if((q=c[I])===n)return c.sizset;
if("string"==typeof q&&
0===q.indexOf(g)){
if(c.sizset)return c
}else{
c[I]=n;
if(b(c,d,y))return c.sizset=!0,c;
c.sizset=!1
}
}
}
},ib=function(b){
return 1<b.length?function(c,d,e){
for(var j=b.length;
j--;
)if(!b[j](c,d,e))return!1;
return!0
}:b[0]
},Qa=function(b,c,d,e,j){
for(var f,g=[],n=0,l=b.length,u=null!=c;
n<l;
n++)if(f=b[n])if(!d||d(f,e,j))g.push(f),u&&c.push(n);
return g
},jb=function(b,c,d,e,j,f){
return e&&!e[I]&&(e=jb(e)),j&&!j[I]&&(j=jb(j,f)),Y(function(f,g,n,l){
if(!f||!j){
var A,u,r=[],p=[],v=g.length;
if(!(u=f)){
u=c||"*";
var t=
n.nodeType?[n]:n,x=[];
A=0;
for(var C=t.length;
A<C;
A++)G(u,t[A],x,f);
u=x
}t=b&&(f||!c)?Qa(u,r,b,n,l):u;
x=d?j||(f?b:v||e)?[]:g:t;
d&&d(t,x,n,l);
if(e){
u=Qa(x,p);
e(u,[],n,l);
for(n=u.length;
n--;
)if(A=u[n])x[p[n]]=!(t[p[n]]=A)
}if(f)for(n=b&&x.length;
n--;
){
if(A=x[n])f[r[n]]=!(g[r[n]]=A)
}else x=Qa(x===g?x.splice(v,x.length):x),j?j(null,g,x,l):oa.apply(g,x)
}
})
},kb=function(b){
var c,d,e,j=b.length,f=L.relative[b[0].type];
d=f||L.relative[" "];
for(var g=f?1:0,n=hb(function(b){
return b===c
},d,!0),l=hb(function(b){
return-1<
Yb.call(c,b)
},d,!0),u=[function(b,m,d){
return!f&&(d||m!==Ra)||((c=m).nodeType?n(b,m,d):l(b,m,d))
}];
g<j;
g++)if(d=L.relative[b[g].type])u=[hb(ib(u),d)];
else{
d=L.filter[b[g].type].apply(null,b[g].matches);
if(d[I]){
for(e=++g;
e<j&&!L.relative[b[e].type];
e++);
return jb(1<g&&ib(u),1<g&&b.slice(0,g-1).join("").replace(Ma,"$1"),d,g<e&&kb(b.slice(g,e)),e<j&&kb(b=b.slice(e)),e<j&&b.join(""))
}u.push(d)
}return ib(u)
},fb=function(b,c,d,e,j){
var f,g,n,l,u=Pa(b);
if(!e&&1===u.length){
g=u[0]=u[0].slice(0);
if(2<g.length&&
"ID"===(n=g[0]).type&&9===c.nodeType&&!j&&L.relative[g[1].type]){
c=L.find.ID(n.matches[0].replace(ja,""),c,j)[0];
if(!c)return d;
b=b.slice(g.shift().length)
}for(f=Oa.POS.test(b)?-1:g.length-1;
0<=f;
f--){
n=g[f];
if(L.relative[l=n.type])break;
if(l=L.find[l])if(e=l(n.matches[0].replace(ja,""),lb.test(g[0].type)&&c.parentNode||c,j)){
g.splice(f,1);
b=e.length&&g.join("");
if(!b)return oa.apply(d,pa.call(e,0)),d;
break
}
}
}return mb(b,u)(e,c,j,d,lb.test(b)),d
},Zb=function(){

},gb,nb,L,Sa,La,Tb,mb,ob,ya,Ra,$b=!0,
I=("sizcache"+Math.random()).replace(".",""),Xb=String,X=Wc.document,W=X.documentElement,xa=0,$c=0,ad=[].pop,oa=[].push,pa=[].slice,Yb=[].indexOf||function(b){
for(var c=0,d=this.length;
c<d;
c++)if(this[c]===b)return c;
return-1
},Y=function(b,c){
return b[I]=null==c||c,b
},pb=function(){
var b={

},c=[];
return Y(function(d,e){
return c.push(d)>L.cacheLength&&delete b[c.shift()],b[d]=e
},b)
},ac=pb(),Wb=pb(),bc=pb(),cc="\\[[\\x20\\t\\r\\n\\f]*((?:\\\\.|[-\\w]|[^\\x00-\\xa0])+)[\\x20\\t\\r\\n\\f]*(?:([*^$|!~]?=)[\\x20\\t\\r\\n\\f]*(?:(['\"])((?:\\\\.|[^\\\\])*?)\\3|("+
"(?:\\\\.|[-\\w]|[^\\x00-\\xa0])+".replace("w","w#")+")|)|)[\\x20\\t\\r\\n\\f]*\\]",qb=":((?:\\\\.|[-\\w]|[^\\x00-\\xa0])+)(?:\\((?:(['\"])((?:\\\\.|[^\\\\])*?)\\2|([^()[\\]]*|(?:(?:"+cc+")|[^:]|\\\\.)*|.*))\\)|)",Ma=/^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,Yc=/^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,Zc=/^[\x20\t\r\n\f]*([\x20\t\r\n\f>+~])[\x20\t\r\n\f]*/,bd=RegExp(qb),Xc=/^(?:#([\w\-]+)|(\w+)|\.([\w\-]+))$/,lb=/[\x20\t\r\n\f]*[+~]/,cd=/h\d/i,dd=/input|select|textarea|button/i,ja=/\\(?!\\)/g,
Oa={
ID:/^#((?:\\.|[-\w]|[^\x00-\xa0])+)/,CLASS:/^\.((?:\\.|[-\w]|[^\x00-\xa0])+)/,NAME:/^\[name=['"]?((?:\\.|[-\w]|[^\x00-\xa0])+)['"]?\]/,TAG:RegExp("^("+"(?:\\\\.|[-\\w]|[^\\x00-\\xa0])+".replace("w","w*")+")"),ATTR:RegExp("^"+cc),PSEUDO:RegExp("^"+qb),POS:/:(even|odd|eq|gt|lt|nth|first|last)(?:\([\x20\t\r\n\f]*((?:-\d)?\d*)[\x20\t\r\n\f]*\)|)(?=[^-]|$)/i,CHILD:RegExp("^:(only|nth|first|last)-child(?:\\([\\x20\\t\\r\\n\\f]*(even|odd|(([+-]|)(\\d*)n|)[\\x20\\t\\r\\n\\f]*(?:([+-]|)[\\x20\\t\\r\\n\\f]*(\\d+)|))[\\x20\\t\\r\\n\\f]*\\)|)",
"i"),needsContext:RegExp("^[\\x20\\t\\r\\n\\f]*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\\([\\x20\\t\\r\\n\\f]*((?:-\\d)?\\d*)[\\x20\\t\\r\\n\\f]*\\)|)(?=[^-]|$)","i")
},ca=function(b){
var c=X.createElement("div");
try{
return b(c)
}catch(d){
return!1
}finally{

}
},ed=ca(function(b){
return b.appendChild(X.createComment("")),!b.getElementsByTagName("*").length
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
b.id=I+0;
b.innerHTML="<a name='"+I+"'></a><div name='"+I+"'></div>";
W.insertBefore(b,W.firstChild);
var c=X.getElementsByName&&
X.getElementsByName(I).length===2+X.getElementsByName(I+0).length;
return nb=!X.getElementById(I),W.removeChild(b),c
});
try{
pa.call(W.childNodes,0)[0].nodeType
}catch(Rd){
pa=function(b){
for(var c,d=[];
c=this[b];
b++)d.push(c);
return d
}
}G.matches=function(b,c){
return G(b,null,null,c)
};
G.matchesSelector=function(b,c){
return 0<G(c,null,null,[b]).length
};
Sa=G.getText=function(b){
var c,d="",e=0;
if(c=b.nodeType)if(1===c||9===c||11===c){
if("string"==typeof b.textContent)return b.textContent;
for(b=b.firstChild;
b;
b=
b.nextSibling)d+=Sa(b)
}else{
if(3===c||4===c)return b.nodeValue
}else for(;
c=b[e];
e++)d+=Sa(c);
return d
};
La=G.isXML=function(b){
return(b=b&&(b.ownerDocument||b).documentElement)?"HTML"!==b.nodeName:!1
};
Tb=G.contains=W.contains?function(b,c){
var d=9===b.nodeType?b.documentElement:b,e=c&&c.parentNode;
return b===e||!(!e||!(1===e.nodeType&&d.contains&&d.contains(e)))
}:W.compareDocumentPosition?function(b,c){
return c&&!!(b.compareDocumentPosition(c)&16)
}:function(b,c){
for(;
c=c.parentNode;
)if(c===b)return!0;

return!1
};
G.attr=function(b,c){
var d,e=La(b);
return e||(c=c.toLowerCase()),(d=L.attrHandle[c])?d(b):e||gd?b.getAttribute(c):(d=b.getAttributeNode(c),d?"boolean"==typeof b[c]?b[c]?c:null:d.specified?d.value:null:null)
};
L=G.selectors={
cacheLength:50,createPseudo:Y,match:Oa,attrHandle:fd?{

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
for(var e,j=[],f=0;
e=d[f];
f++)1===e.nodeType&&j.push(e);
return j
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
return b[1]=b[1].toLowerCase(),"nth"===b[1]?(b[2]||G.error(b[0]),b[3]=+(b[3]?b[4]+(b[5]||1):
2*("even"===b[2]||"odd"===b[2])),b[4]=+(b[6]+b[7]||"odd"===b[2])):b[2]&&G.error(b[0]),b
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
var c=ac[I][b];
return c||(c=ac(b,RegExp("(^|[\\x20\\t\\r\\n\\f])"+b+"([\\x20\\t\\r\\n\\f]|$)"))),function(b){
return c.test(b.className||"undefined"!==typeof b.getAttribute&&b.getAttribute("class")||"")
}
},ATTR:function(b,c,d){
return function(e){
e=G.attr(e,b);
return null==e?"!="===c:c?(e+="","="===
c?e===d:"!="===c?e!==d:"^="===c?d&&0===e.indexOf(d):"*="===c?d&&-1<e.indexOf(d):"$="===c?d&&e.substr(e.length-d.length)===d:"~="===c?-1<(" "+e+" ").indexOf(d):"|="===c?e===d||e.substr(0,d.length+1)===d+"-":!1):!0
}
},CHILD:function(b,c,d,e){
return"nth"===b?function(b){
var c,m;
c=b.parentNode;
if(1===d&&0===e)return!0;
if(c){
m=0;
for(c=c.firstChild;
c&&!(1===c.nodeType&&(m++,b===c));
c=c.nextSibling);

}return m-=e,m===d||0===m%d&&0<=m/d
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
var d,e=L.pseudos[b]||L.setFilters[b.toLowerCase()]||G.error("unsupported pseudo: "+b);
return e[I]?e(c):1<e.length?(d=[b,b,"",c],L.setFilters.hasOwnProperty(b.toLowerCase())?Y(function(b,d){
for(var m,j=e(b,c),f=j.length;
f--;
)m=Yb.call(b,j[f]),b[m]=!(d[m]=j[f])
}):function(b){
return e(b,0,d)
}):e
}
},pseudos:{
not:Y(function(b){
var c=[],d=[],e=mb(b.replace(Ma,"$1"));

return e[I]?Y(function(b,c,d,m){
m=e(b,null,m,[]);
for(var j=b.length;
j--;
)if(d=m[j])b[j]=!(c[j]=d)
}):function(b,m,j){
return c[0]=b,e(c,null,j,d),!d.pop()
}
}),has:Y(function(b){
return function(c){
return 0<G(b,c).length
}
}),contains:Y(function(b){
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
return cd.test(b.nodeName)
},text:function(b){
var c,d;
return"input"===b.nodeName.toLowerCase()&&"text"===(c=b.type)&&(null==(d=b.getAttribute("type"))||d.toLowerCase()===c)
},radio:wa("radio"),checkbox:wa("checkbox"),
file:wa("file"),password:wa("password"),image:wa("image"),submit:Vb("submit"),reset:Vb("reset"),button:function(b){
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
ob=W.compareDocumentPosition?function(b,c){
return b===c?(ya=!0,0):(!b.compareDocumentPosition||!c.compareDocumentPosition?b.compareDocumentPosition:b.compareDocumentPosition(c)&4)?-1:1
}:function(b,c){
if(b===c)return ya=
!0,0;
if(b.sourceIndex&&c.sourceIndex)return b.sourceIndex-c.sourceIndex;
var d,e,j=[],f=[];
d=b.parentNode;
e=c.parentNode;
var g=d;
if(d===e)return Na(b,c);
if(!d)return-1;
if(!e)return 1;
for(;
g;
)j.unshift(g),g=g.parentNode;
for(g=e;
g;
)f.unshift(g),g=g.parentNode;
d=j.length;
e=f.length;
for(g=0;
g<d&&g<e;
g++)if(j[g]!==f[g])return Na(j[g],f[g]);
return g===d?Na(b,f[g],-1):Na(j[g],c,1)
};
[0,0].sort(ob);
$b=!ya;
G.uniqueSort=function(b){
var c,d=1;
ya=$b;
b.sort(ob);
if(ya)for(;
c=b[d];
d++)c===b[d-1]&&b.splice(d--,1);

return b
};
G.error=function(b){
throw Error("Syntax error, unrecognized expression: "+b);

};
mb=G.compile=function(b,c){
var d,e=[],j=[],f=bc[I][b];
if(!f){
c||(c=Pa(b));
for(d=c.length;
d--;
)f=kb(c[d]),f[I]?e.push(f):j.push(f);
var g=0<e.length,n=0<j.length,l=function(b,c,d,m,f){
var q,y,u=[],A=0,r="0",p=b&&[],v=null!=f,x=Ra,t=b||n&&L.find.TAG("*",f&&c.parentNode||c),C=xa+=null==x?1:Math.E;
for(v&&(Ra=c!==X&&c,gb=l.el);
null!=(f=t[r]);
r++){
if(n&&f){
for(q=0;
y=j[q];
q++)if(y(f,c,d)){
m.push(f);
break
}v&&(xa=C,gb=
++l.el)
}g&&((f=!y&&f)&&A--,b&&p.push(f))
}A+=r;
if(g&&r!==A){
for(q=0;
y=e[q];
q++)y(p,u,c,d);
if(b){
if(0<A)for(;
r--;
)!p[r]&&!u[r]&&(u[r]=ad.call(m));
u=Qa(u)
}oa.apply(m,u);
v&&!b&&0<u.length&&1<A+e.length&&G.uniqueSort(m)
}return v&&(xa=C,Ra=x),p
};
d=(l.el=0,g?Y(l):l);
f=bc(b,d)
}return f
};
if(X.querySelectorAll){
var dc,id=fb,jd=/'|\\/g,kd=/\=[\x20\t\r\n\f]*([^'"\]]*)[\x20\t\r\n\f]*\]/g,Z=[":focus"],Ta=[":active",":focus"],Ua=W.matchesSelector||W.mozMatchesSelector||W.webkitMatchesSelector||W.oMatchesSelector||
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
fb=function(b,c,d,e,j){
if(!e&&!j&&(!Z||!Z.test(b))){
var f,g,n=!0,l=I;
g=c;
f=9===c.nodeType&&b;
if(1===c.nodeType&&"object"!==c.nodeName.toLowerCase()){
f=Pa(b);
(n=c.getAttribute("id"))?l=n.replace(jd,"\\$&"):c.setAttribute("id",l);
l="[id='"+l+"'] ";
for(g=f.length;
g--;
)f[g]=l+f[g].join("");
g=lb.test(b)&&c.parentNode||c;
f=f.join(",")
}if(f)try{
return oa.apply(d,pa.call(g.querySelectorAll(f),0)),d
}catch(u){

}finally{
n||c.removeAttribute("id")
}
}return id(b,c,d,e,j)
};
Ua&&
(ca(function(b){
dc=Ua.call(b,"div");
try{
Ua.call(b,"[test!='']:sizzle"),Ta.push("!=",qb)
}catch(c){

}
}),Ta=RegExp(Ta.join("|")),G.matchesSelector=function(b,c){
c=c.replace(kd,"='$1']");
if(!La(b)&&!Ta.test(c)&&(!Z||!Z.test(c)))try{
var d=Ua.call(b,c);
if(d||dc||b.document&&11!==b.document.nodeType)return d
}catch(e){

}return 0<G(c,null,null,[b]).length
})
}L.pseudos.nth=L.pseudos.eq;
L.filters=Zb.prototype=L.pseudos;
L.setFilters=new Zb;
G.attr=e.attr;
e.find=G;
e.expr=G.selectors;
e.expr[":"]=e.expr.pseudos;
e.unique=
G.uniqueSort;
e.text=G.getText;
e.isXMLDoc=G.isXML;
e.contains=G.contains;
var ld=/Until$/,md=/^(?:parents|prev(?:Until|All))/,vc=/^.[^:#\[\.,]*$/,ec=e.expr.match.needsContext,nd={
children:!0,contents:!0,next:!0,prev:!0
};
e.fn.extend({
find:function(b){
var c,d,j,f,g,n,l=this;
if("string"!=typeof b)return e(b).filter(function(){
c=0;
for(d=l.length;
c<d;
c++)if(e.contains(l[c],this))return!0
});
n=this.pushStack("","find",b);
c=0;
for(d=this.length;
c<d;
c++)if(j=n.length,e.find(b,this[c],n),0<c)for(f=j;
f<n.length;
f++)for(g=
0;
g<j;
g++)if(n[g]===n[f]){
n.splice(f--,1);
break
}return n
},has:function(b){
var c,d=e(b,this),j=d.length;
return this.filter(function(){
for(c=0;
c<j;
c++)if(e.contains(this,d[c]))return!0
})
},not:function(b){
return this.pushStack(r(this,b,!1),"not",b)
},filter:function(b){
return this.pushStack(r(this,b,!0),"filter",b)
},is:function(b){
return!!b&&("string"==typeof b?ec.test(b)?0<=e(b,this.context).index(this[0]):0<e.filter(b,this).length:0<this.filter(b).length)
},closest:function(b,c){
for(var d,j=0,f=this.length,
g=[],n=ec.test(b)||"string"!=typeof b?e(b,c||this.context):0;
j<f;
j++)for(d=this[j];
d&&d.ownerDocument&&d!==c&&11!==d.nodeType;
){
if(n?-1<n.index(d):e.find.matchesSelector(d,b)){
g.push(d);
break
}d=d.parentNode
}return g=1<g.length?e.unique(g):g,this.pushStack(g,"closest",b)
},index:function(b){
return b?"string"==typeof b?e.inArray(this[0],e(b)):e.inArray(b.jquery?b[0]:b,this):this[0]&&this[0].parentNode?this.prevAll().length:-1
},add:function(b,c){
var d="string"==typeof b?e(b,c):e.makeArray(b&&b.nodeType?
[b]:b),j=e.merge(this.get(),d);
return this.pushStack(p(d[0])||p(j[0])?j:e.unique(j))
},addBack:function(b){
return this.add(null==b?this.prevObject:this.prevObject.filter(b))
}
});
e.fn.andSelf=e.fn.addBack;
e.each({
parent:function(b){
return(b=b.parentNode)&&11!==b.nodeType?b:null
},parents:function(b){
return e.dir(b,"parentNode")
},parentsUntil:function(b,c,d){
return e.dir(b,"parentNode",d)
},next:function(b){
return t(b,"nextSibling")
},prev:function(b){
return t(b,"previousSibling")
},nextAll:function(b){
return e.dir(b,
"nextSibling")
},prevAll:function(b){
return e.dir(b,"previousSibling")
},nextUntil:function(b,c,d){
return e.dir(b,"nextSibling",d)
},prevUntil:function(b,c,d){
return e.dir(b,"previousSibling",d)
},siblings:function(b){
return e.sibling((b.parentNode||{

}).firstChild,b)
},children:function(b){
return e.sibling(b.firstChild)
},contents:function(b){
return e.nodeName(b,"iframe")?b.contentDocument||b.contentWindow.document:e.merge([],b.childNodes)
}
},function(b,c){
e.fn[b]=function(d,j){
var f=e.map(this,c,d);
return ld.test(b)||
(j=d),j&&"string"==typeof j&&(f=e.filter(j,f)),f=1<this.length&&!nd[b]?e.unique(f):f,1<this.length&&md.test(b)&&(f=f.reverse()),this.pushStack(f,b,aa.call(arguments).join(","))
}
});
e.extend({
filter:function(b,c,d){
return d&&(b=":not("+b+")"),1===c.length?e.find.matchesSelector(c[0],b)?[c[0]]:[]:e.find.matches(b,c)
},dir:function(b,d,j){
var f=[];
for(b=b[d];
b&&9!==b.nodeType&&(j===c||1!==b.nodeType||!e(b).is(j));
)1===b.nodeType&&f.push(b),b=b[d];
return f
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
}>\s*$/g,V={
option:[1,"<select multiple='multiple'>","</select>"],legend:[1,"<fieldset>","</fieldset>"],thead:[1,"<table>","</table>"],tr:[2,"<table><tbody>","</tbody></table>"],td:[3,"<table><tbody><tr>","</tr></tbody></table>"],col:[2,"<table><tbody></tbody><colgroup>","</colgroup></table>"],area:[1,"<map>","</map>"],_default:[0,"",""]
},ic=v(D),tb=ic.appendChild(D.createElement("div"));
V.optgroup=
V.option;
V.tbody=V.tfoot=V.colgroup=V.caption=V.thead;
V.th=V.td;
e.support.htmlSerialize||(V._default=[1,"X<div>","</div>"]);
e.fn.extend({
text:function(b){
return e.access(this,function(b){
return b===c?e.text(this):this.empty().append((this[0]&&this[0].ownerDocument||D).createTextNode(b))
},null,b,arguments.length)
},wrapAll:function(b){
if(e.isFunction(b))return this.each(function(c){
e(this).wrapAll(b.call(this,c))
});
if(this[0]){
var c=e(b,this[0].ownerDocument).eq(0).clone(!0);
this[0].parentNode&&c.insertBefore(this[0]);

c.map(function(){
for(var b=this;
b.firstChild&&1===b.firstChild.nodeType;
)b=b.firstChild;
return b
}).append(this)
}return this
},wrapInner:function(b){
return e.isFunction(b)?this.each(function(c){
e(this).wrapInner(b.call(this,c))
}):this.each(function(){
var c=e(this),d=c.contents();
d.length?d.wrapAll(b):c.append(b)
})
},wrap:function(b){
var c=e.isFunction(b);
return this.each(function(d){
e(this).wrapAll(c?b.call(this,d):b)
})
},unwrap:function(){
return this.parent().each(function(){
e.nodeName(this,"body")||
e(this).replaceWith(this.childNodes)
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
var b=e.clean(arguments);
return this.pushStack(e.merge(b,
this),"before",this.selector)
}
},after:function(){
if(!p(this[0]))return this.domManip(arguments,!1,function(b){
this.parentNode.insertBefore(b,this.nextSibling)
});
if(arguments.length){
var b=e.clean(arguments);
return this.pushStack(e.merge(this,b),"after",this.selector)
}
},remove:function(b,c){
for(var d,j=0;
null!=(d=this[j]);
j++)if(!b||e.filter(b,[d]).length)!c&&1===d.nodeType&&(e.cleanData(d.getElementsByTagName("*")),e.cleanData([d])),d.parentNode&&d.parentNode.removeChild(d);
return this
},empty:function(){
for(var b,
c=0;
null!=(b=this[c]);
c++)for(1===b.nodeType&&e.cleanData(b.getElementsByTagName("*"));
b.firstChild;
)b.removeChild(b.firstChild);
return this
},clone:function(b,c){
return b=null==b?!1:b,c=null==c?b:c,this.map(function(){
return e.clone(this,b,c)
})
},html:function(b){
return e.access(this,function(b){
var d=this[0]||{

},m=0,j=this.length;
if(b===c)return 1===d.nodeType?d.innerHTML.replace(od,""):c;
if("string"==typeof b&&!rd.test(b)&&(e.support.htmlSerialize||!sb.test(b))&&(e.support.leadingWhitespace||!rb.test(b))&&
!V[(gc.exec(b)||["",""])[1].toLowerCase()]){
b=b.replace(fc,"<$1></$2>");
try{
for(;
m<j;
m++)d=this[m]||{

},1===d.nodeType&&(e.cleanData(d.getElementsByTagName("*")),d.innerHTML=b);
d=0
}catch(f){

}
}d&&this.empty().append(b)
},null,b,arguments.length)
},replaceWith:function(b){
return p(this[0])?this.length?this.pushStack(e(e.isFunction(b)?b():b),"replaceWith",b):this:e.isFunction(b)?this.each(function(c){
var d=e(this),j=d.html();
d.replaceWith(b.call(this,c,j))
}):("string"!=typeof b&&(b=e(b).detach()),this.each(function(){
var c=
this.nextSibling,d=this.parentNode;
e(this).remove();
c?e(c).before(b):e(d).append(b)
}))
},detach:function(b){
return this.remove(b,!0)
},domManip:function(b,d,j){
b=[].concat.apply([],b);
var f,g,n,l=0,u=b[0],r=[],p=this.length;
if(!e.support.checkClone&&1<p&&"string"==typeof u&&hc.test(u))return this.each(function(){
e(this).domManip(b,d,j)
});
if(e.isFunction(u))return this.each(function(f){
var g=e(this);
b[0]=u.call(this,f,d?g.html():c);
g.domManip(b,d,j)
});
if(this[0]){
f=e.buildFragment(b,this,r);
n=f.fragment;

g=n.firstChild;
1===n.childNodes.length&&(n=g);
if(g){
d=d&&e.nodeName(g,"tr");
for(f=f.cacheable||p-1;
l<p;
l++)j.call(d&&e.nodeName(this[l],"table")?this[l].getElementsByTagName("tbody")[0]||this[l].appendChild(this[l].ownerDocument.createElement("tbody")):this[l],l===f?n:e.clone(n,!0,!0))
}n=g=null;
r.length&&e.each(r,function(b,c){
c.src?e.ajax?e.ajax({
url:c.src,type:"GET",dataType:"script",async:!1,global:!1,"throws":!0
}):e.error("no ajax"):e.globalEval((c.text||c.textContent||c.innerHTML||"").replace(ud,
""));
c.parentNode&&c.parentNode.removeChild(c)
})
}return this
}
});
e.buildFragment=function(b,d,j){
var f,g,n,l=b[0];
return d=d||D,d=!d.nodeType&&d[0]||d,d=d.ownerDocument||d,1===b.length&&"string"==typeof l&&512>l.length&&d===D&&"<"===l.charAt(0)&&!sd.test(l)&&(e.support.checkClone||!hc.test(l))&&(e.support.html5Clone||!sb.test(l))&&(g=!0,f=e.fragments[l],n=f!==c),f||(f=d.createDocumentFragment(),e.clean(b,d,f,j),g&&(e.fragments[l]=n&&f)),{
fragment:f,cacheable:g
}
};
e.fragments={

};
e.each({
appendTo:"append",
prependTo:"prepend",insertBefore:"before",insertAfter:"after",replaceAll:"replaceWith"
},function(b,c){
e.fn[b]=function(d){
var j,f=0,g=[];
d=e(d);
var n=d.length;
j=1===this.length&&this[0].parentNode;
if((null==j||j&&11===j.nodeType&&1===j.childNodes.length)&&1===n)return d[c](this[0]),this;
for(;
f<n;
f++)j=(0<f?this.clone(!0):this).get(),e(d[f])[c](j),g=g.concat(j);
return this.pushStack(g,b,d.selector)
}
});
e.extend({
clone:function(b,c,d){
var f,g,l,s;
e.support.html5Clone||e.isXMLDoc(b)||!sb.test("<"+b.nodeName+
">")?s=b.cloneNode(!0):(tb.innerHTML=b.outerHTML,tb.removeChild(s=tb.firstChild));
if((!e.support.noCloneEvent||!e.support.noCloneChecked)&&(1===b.nodeType||11===b.nodeType)&&!e.isXMLDoc(b)){
j(b,s);
f=n(b);
g=n(s);
for(l=0;
f[l];
++l)g[l]&&j(f[l],g[l])
}if(c&&(C(b,s),d)){
f=n(b);
g=n(s);
for(l=0;
f[l];
++l)C(f[l],g[l])
}return s
},clean:function(b,c,d,j){
var f,g,n,l,r,p,x,t=c===D&&ic,C=[];
if(!c||"undefined"==typeof c.createDocumentFragment)c=D;
for(f=0;
null!=(n=b[f]);
f++)if("number"==typeof n&&(n+=""),n){
if("string"==
typeof n)if(qd.test(n)){
t=t||v(c);
p=c.createElement("div");
t.appendChild(p);
n=n.replace(fc,"<$1></$2>");
g=(gc.exec(n)||["",""])[1].toLowerCase();
l=V[g]||V._default;
r=l[0];
for(p.innerHTML=l[1]+n+l[2];
r--;
)p=p.lastChild;
if(!e.support.tbody){
r=pd.test(n);
l="table"===g&&!r?p.firstChild&&p.firstChild.childNodes:"<table>"===l[1]&&!r?p.childNodes:[];
for(g=l.length-1;
0<=g;
--g)e.nodeName(l[g],"tbody")&&!l[g].childNodes.length&&l[g].parentNode.removeChild(l[g])
}!e.support.leadingWhitespace&&rb.test(n)&&p.insertBefore(c.createTextNode(rb.exec(n)[0]),
p.firstChild);
n=p.childNodes;
p.parentNode.removeChild(p)
}else n=c.createTextNode(n);
n.nodeType?C.push(n):e.merge(C,n)
}p&&(n=p=t=null);
if(!e.support.appendChecked)for(f=0;
null!=(n=C[f]);
f++)e.nodeName(n,"input")?u(n):"undefined"!=typeof n.getElementsByTagName&&e.grep(n.getElementsByTagName("input"),u);
if(d){
b=function(b){
if(!b.type||td.test(b.type))return j?j.push(b.parentNode?b.parentNode.removeChild(b):b):d.appendChild(b)
};
for(f=0;
null!=(n=C[f]);
f++)if(!e.nodeName(n,"script")||!b(n))d.appendChild(n),
"undefined"!=typeof n.getElementsByTagName&&(x=e.grep(e.merge([],n.getElementsByTagName("script")),b),C.splice.apply(C,[f+1,0].concat(x)),f+=x.length)
}return C
},cleanData:function(b,c){
for(var d,j,f,g,n=0,l=e.expando,u=e.cache,r=e.support.deleteExpando,p=e.event.special;
null!=(f=b[n]);
n++)if(c||e.acceptData(f))if(d=(j=f[l])&&u[j]){
if(d.events)for(g in d.events)p[g]?e.event.remove(f,g):e.removeEvent(f,g,d.handle);
u[j]&&(delete u[j],r?delete f[l]:f.removeAttribute?f.removeAttribute(l):f[l]=null,e.deletedIds.push(j))
}
}
});

var Va,da;
e.uaMatch=function(b){
b=b.toLowerCase();
b=/(chrome)[ \/]([\w.]+)/.exec(b)||/(webkit)[ \/]([\w.]+)/.exec(b)||/(opera)(?:.*version|)[ \/]([\w.]+)/.exec(b)||/(msie) ([\w.]+)/.exec(b)||0>b.indexOf("compatible")&&/(mozilla)(?:.*? rv:([\w.]+)|)/.exec(b)||[];
return{
browser:b[1]||"",version:b[2]||"0"
}
};
Va=e.uaMatch(Ac.userAgent);
da={

};
Va.browser&&(da[Va.browser]=!0,da.version=Va.version);
da.chrome?da.webkit=!0:da.webkit&&(da.safari=!0);
e.browser=da;
e.sub=function(){
function b(c,d){
return new b.fn.init(c,
d)
}e.extend(!0,b,this);
b.superclass=this;
b.fn=b.prototype=this();
b.fn.constructor=b;
b.sub=this.sub;
b.fn.init=function(d,j){
return j&&j instanceof e&&!(j instanceof b)&&(j=b(j)),e.fn.init.call(this,d,j,c)
};
b.fn.init.prototype=b.fn;
var c=b(D);
return b
};
var Q,la,ma,ub=/alpha\([^)]*\)/i,vd=/opacity=([^)]*)/,wd=/^(top|right|bottom|left)$/,xd=/^(none|table(?!-c[ea]).+)/,jc=/^margin/,wc=RegExp("^("+Fa+")(.*)$","i"),za=RegExp("^("+Fa+")(?!px)[a-z%]+$","i"),yd=RegExp("^([-+])=("+Fa+")","i"),Za={

},zd={
position:"absolute",
visibility:"hidden",display:"block"
},kc={
letterSpacing:0,fontWeight:400
},ea=["Top","Right","Bottom","Left"],zb=["Webkit","O","Moz","ms"],Ad=e.fn.toggle;
e.fn.extend({
css:function(b,d){
return e.access(this,function(b,d,m){
return m!==c?e.style(b,d,m):e.css(b,d)
},b,d,1<arguments.length)
},show:function(){
return F(this,!0)
},hide:function(){
return F(this)
},toggle:function(b,c){
var d="boolean"==typeof b;
return e.isFunction(b)&&e.isFunction(c)?Ad.apply(this,arguments):this.each(function(){
(d?b:N(this))?e(this).show():
e(this).hide()
})
}
});
e.extend({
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
"float":e.support.cssFloat?"cssFloat":"styleFloat"
},style:function(b,d,j,f){
if(b&&!(3===b.nodeType||8===b.nodeType||!b.style)){
var g,n,l,u=e.camelCase(d),r=b.style;
d=e.cssProps[u]||(e.cssProps[u]=x(r,u));
l=e.cssHooks[d]||e.cssHooks[u];
if(j===c)return l&&"get"in l&&(g=l.get(b,
!1,f))!==c?g:r[d];
n=typeof j;
"string"===n&&(g=yd.exec(j))&&(j=(g[1]+1)*g[2]+parseFloat(e.css(b,d)),n="number");
if(!(null==j||"number"===n&&isNaN(j)))if("number"===n&&!e.cssNumber[u]&&(j+="px"),!l||!("set"in l)||(j=l.set(b,j,f))!==c)try{
r[d]=j
}catch(p){

}
}
},css:function(b,d,j,f){
var g,n,l,u=e.camelCase(d);
return d=e.cssProps[u]||(e.cssProps[u]=x(b.style,u)),l=e.cssHooks[d]||e.cssHooks[u],l&&"get"in l&&(g=l.get(b,!0,f)),g===c&&(g=Q(b,d)),"normal"===g&&d in kc&&(g=kc[d]),j||f!==c?(n=parseFloat(g),j||
e.isNumeric(n)?n||0:g):g
},swap:function(b,c,d){
var e,j={

};
for(e in c)j[e]=b.style[e],b.style[e]=c[e];
d=d.call(b);
for(e in c)b.style[e]=j[e];
return d
}
});
b.getComputedStyle?Q=function(c,d){
var j,f,g,n,l=b.getComputedStyle(c,null),u=c.style;
return l&&(j=l[d],""===j&&!e.contains(c.ownerDocument,c)&&(j=e.style(c,d)),za.test(j)&&jc.test(d)&&(f=u.width,g=u.minWidth,n=u.maxWidth,u.minWidth=u.maxWidth=u.width=j,j=l.width,u.width=f,u.minWidth=g,u.maxWidth=n)),j
}:D.documentElement.currentStyle&&(Q=function(b,
c){
var d,e,j=b.currentStyle&&b.currentStyle[c],f=b.style;
return null==j&&f&&f[c]&&(j=f[c]),za.test(j)&&!wd.test(c)&&(d=f.left,e=b.runtimeStyle&&b.runtimeStyle.left,e&&(b.runtimeStyle.left=b.currentStyle.left),f.left="fontSize"===c?"1em":j,j=f.pixelLeft+"px",f.left=d,e&&(b.runtimeStyle.left=e)),""===j?"auto":j
});
e.each(["height","width"],function(b,c){
e.cssHooks[c]={
get:function(b,d,j){
if(d)return 0===b.offsetWidth&&xd.test(Q(b,"display"))?e.swap(b,zd,function(){
return H(b,c,j)
}):H(b,c,j)
},set:function(b,
d,j){
return E(b,d,j?Ya(b,c,j,e.support.boxSizing&&"border-box"===e.css(b,"boxSizing")):0)
}
}
});
e.support.opacity||(e.cssHooks.opacity={
get:function(b,c){
return vd.test((c&&b.currentStyle?b.currentStyle.filter:b.style.filter)||"")?0.01*parseFloat(RegExp.$1)+"":c?"1":""
},set:function(b,c){
var d=b.style,j=b.currentStyle,f=e.isNumeric(c)?"alpha(opacity="+100*c+")":"",g=j&&j.filter||d.filter||"";
d.zoom=1;
if(!(1<=c&&""===e.trim(g.replace(ub,""))&&d.removeAttribute&&(d.removeAttribute("filter"),j&&!j.filter)))d.filter=
ub.test(g)?g.replace(ub,f):g+" "+f
}
});
e(function(){
e.support.reliableMarginRight||(e.cssHooks.marginRight={
get:function(b,c){
return e.swap(b,{
display:"inline-block"
},function(){
if(c)return Q(b,"marginRight")
})
}
});
!e.support.pixelPosition&&e.fn.position&&e.each(["top","left"],function(b,c){
e.cssHooks[c]={
get:function(b,d){
if(d){
var j=Q(b,c);
return za.test(j)?e(b).position()[c]+"px":j
}
}
}
})
});
e.expr&&e.expr.filters&&(e.expr.filters.hidden=function(b){
return 0===b.offsetWidth&&0===b.offsetHeight||!e.support.reliableHiddenOffsets&&
"none"===(b.style&&b.style.display||Q(b,"display"))
},e.expr.filters.visible=function(b){
return!e.expr.filters.hidden(b)
});
e.each({
margin:"",padding:"",border:"Width"
},function(b,c){
e.cssHooks[b+c]={
expand:function(d){
var e="string"==typeof d?d.split(" "):[d],j={

};
for(d=0;
4>d;
d++)j[b+ea[d]+c]=e[d]||e[d-2]||e[0];
return j
}
};
jc.test(b)||(e.cssHooks[b+c].set=E)
});
var Bd=/%20/g,xc=/\[\]$/,lc=/\r?\n/g,Cd=/^(?:color|date|datetime|datetime-local|email|hidden|month|number|password|range|search|tel|text|time|url|week)$/i,
Dd=/^(?:select|textarea)/i;
e.fn.extend({
serialize:function(){
return e.param(this.serializeArray())
},serializeArray:function(){
return this.map(function(){
return this.elements?e.makeArray(this.elements):this
}).filter(function(){
return this.name&&!this.disabled&&(this.checked||Dd.test(this.nodeName)||Cd.test(this.type))
}).map(function(b,c){
var d=e(this).val();
return null==d?null:e.isArray(d)?e.map(d,function(b){
return{
name:c.name,value:b.replace(lc,"\r\n")
}
}):{
name:c.name,value:d.replace(lc,"\r\n")
}
}).get()
}
});

e.param=function(b,d){
var j,f=[],g=function(b,c){
c=e.isFunction(c)?c():null==c?"":c;
f[f.length]=encodeURIComponent(b)+"="+encodeURIComponent(c)
};
d===c&&(d=e.ajaxSettings&&e.ajaxSettings.traditional);
if(e.isArray(b)||b.jquery&&!e.isPlainObject(b))e.each(b,function(){
g(this.name,this.value)
});
else for(j in b)M(j,b[j],d,g);
return f.join("&").replace(Bd,"+")
};
var qa,ka,Ed=/#.*$/,Fd=/^(.*?):[ \t]*([^\r\n]*)\r?$/mg,Gd=/^(?:GET|HEAD)$/,Hd=/^\/\//,mc=/\?/,Id=/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi,
Jd=/([?&])_=[^&]*/,nc=/^([\w\+\.\-]+:)(?:\/\/([^\/?#:]*)(?::(\d+)|)|)/,oc=e.fn.load,$a={

},pc={

},qc=["*/"]+["*"];
try{
ka=zc.href
}catch(Sd){
ka=D.createElement("a"),ka.href="",ka=ka.href
}qa=nc.exec(ka.toLowerCase())||[];
e.fn.load=function(b,d,j){
if("string"!=typeof b&&oc)return oc.apply(this,arguments);
if(!this.length)return this;
var f,g,n,l=this,u=b.indexOf(" ");
return 0<=u&&(f=b.slice(u,b.length),b=b.slice(0,u)),e.isFunction(d)?(j=d,d=c):d&&"object"==typeof d&&(g="POST"),e.ajax({
url:b,type:g,dataType:"html",
data:d,complete:function(b,c){
j&&l.each(j,n||[b.responseText,c,b])
}
}).done(function(b){
n=arguments;
l.html(f?e("<div>").append(b.replace(Id,"")).find(f):b)
}),this
};
e.each("ajaxStart ajaxStop ajaxComplete ajaxError ajaxSuccess ajaxSend".split(" "),function(b,c){
e.fn[c]=function(b){
return this.on(c,b)
}
});
e.each(["get","post"],function(b,d){
e[d]=function(b,j,f,m){
return e.isFunction(j)&&(m=m||f,f=j,j=c),e.ajax({
type:d,url:b,data:j,success:f,dataType:m
})
}
});
e.extend({
getScript:function(b,d){
return e.get(b,
c,d,"script")
},getJSON:function(b,c,d){
return e.get(b,c,d,"json")
},ajaxSetup:function(b,c){
return c?sa(b,e.ajaxSettings):(c=b,b=e.ajaxSettings),sa(b,c),b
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
"* text":b.String,"text html":!0,"text json":e.parseJSON,"text xml":e.parseXML
},flatOptions:{
context:!0,url:!0
}
},ajaxPrefilter:Aa($a),ajaxTransport:Aa(pc),ajax:function(b,d){
function j(b,d,m,n){
var q,r,y,v,A,F=d;
if(2!==H){
H=2;
u&&clearTimeout(u);
l=c;
g=n||"";
J.readyState=0<b?4:0;
if(m){
v=x;
n=J;
var U,R,G,K,L=v.contents,M=v.dataTypes,P=v.responseFields;
for(R in P)R in m&&(n[P[R]]=m[R]);
for(;
"*"===M[0];
)M.shift(),
U===c&&(U=v.mimeType||n.getResponseHeader("content-type"));
if(U)for(R in L)if(L[R]&&L[R].test(U)){
M.unshift(R);
break
}if(M[0]in m)G=M[0];
else{
for(R in m){
if(!M[0]||v.converters[R+" "+M[0]]){
G=R;
break
}K||(K=R)
}G=G||K
}v=m=G?(G!==M[0]&&M.unshift(G),m[G]):void 0
}if(200<=b&&300>b||304===b)if(x.ifModified&&(A=J.getResponseHeader("Last-Modified"),A&&(e.lastModified[f]=A),A=J.getResponseHeader("Etag"),A&&(e.etag[f]=A)),304===b)F="notmodified",q=!0;
else{
var I;
a:{
q=x;
r=v;
var O,F=q.dataTypes.slice();
m=F[0];
U=
{

};
R=0;
q.dataFilter&&(r=q.dataFilter(r,q.dataType));
if(F[1])for(I in q.converters)U[I.toLowerCase()]=q.converters[I];
for(;
y=F[++R];
)if("*"!==y){
if("*"!==m&&m!==y){
I=U[m+" "+y]||U["* "+y];
if(!I)for(O in U)if(A=O.split(" "),A[1]===y&&(I=U[m+" "+A[0]]||U["* "+A[0]])){
!0===I?I=U[O]:!0!==U[O]&&(y=A[0],F.splice(R--,0,y));
break
}if(!0!==I)if(I&&q["throws"])r=I(r);
else try{
r=I(r)
}catch(Q){
I={
state:"parsererror",error:I?Q:"No conversion from "+m+" to "+y
};
break a
}
}m=y
}I={
state:"success",data:r
}
}q=I;
F=q.state;

r=q.data;
y=q.error;
q=!y
}else if(y=F,!F||b)F="error",0>b&&(b=0);
J.status=b;
J.statusText=(d||F)+"";
q?N.resolveWith(t,[r,F,J]):N.rejectWith(t,[J,F,y]);
J.statusCode(D);
D=c;
p&&C.trigger("ajax"+(q?"Success":"Error"),[J,x,q?r:y]);
E.fireWith(t,[J,F]);
p&&(C.trigger("ajaxComplete",[J,x]),--e.active||e.event.trigger("ajaxStop"))
}
}"object"==typeof b&&(d=b,b=c);
d=d||{

};
var f,g,n,l,u,r,p,v,x=e.ajaxSetup({

},d),t=x.context||x,C=t!==x&&(t.nodeType||t instanceof e)?e(t):e.event,N=e.Deferred(),E=e.Callbacks("once memory"),
D=x.statusCode||{

},F={

},G={

},H=0,K="canceled",J={
readyState:0,setRequestHeader:function(b,c){
if(!H){
var d=b.toLowerCase();
b=G[d]=G[d]||b;
F[b]=c
}return this
},getAllResponseHeaders:function(){
return 2===H?g:null
},getResponseHeader:function(b){
var d;
if(2===H){
if(!n)for(n={

};
d=Fd.exec(g);
)n[d[1].toLowerCase()]=d[2];
d=n[b.toLowerCase()]
}return d===c?null:d
},overrideMimeType:function(b){
return H||(x.mimeType=b),this
},abort:function(b){
return b=b||K,l&&l.abort(b),j(0,b),this
}
};
N.promise(J);
J.success=J.done;

J.error=J.fail;
J.complete=E.add;
J.statusCode=function(b){
if(b){
var c;
if(2>H)for(c in b)D[c]=[D[c],b[c]];
else c=b[J.status],J.always(c)
}return this
};
x.url=((b||x.url)+"").replace(Ed,"").replace(Hd,qa[1]+"//");
x.dataTypes=e.trim(x.dataType||"*").toLowerCase().split(fa);
null==x.crossDomain&&(r=nc.exec(x.url.toLowerCase())||!1,x.crossDomain=r&&r.join(":")+(r[3]?"":"http:"===r[1]?80:443)!==qa.join(":")+(qa[3]?"":"http:"===qa[1]?80:443));
x.data&&x.processData&&"string"!=typeof x.data&&(x.data=e.param(x.data,
x.traditional));
na($a,x,d,J);
if(2===H)return J;
p=x.global;
x.type=x.type.toUpperCase();
x.hasContent=!Gd.test(x.type);
p&&0===e.active++&&e.event.trigger("ajaxStart");
if(!x.hasContent&&(x.data&&(x.url+=(mc.test(x.url)?"&":"?")+x.data,delete x.data),f=x.url,!1===x.cache)){
r=e.now();
var L=x.url.replace(Jd,"$1_="+r);
x.url=L+(L===x.url?(mc.test(x.url)?"&":"?")+"_="+r:"")
}(x.data&&x.hasContent&&!1!==x.contentType||d.contentType)&&J.setRequestHeader("Content-Type",x.contentType);
x.ifModified&&(f=f||x.url,
e.lastModified[f]&&J.setRequestHeader("If-Modified-Since",e.lastModified[f]),e.etag[f]&&J.setRequestHeader("If-None-Match",e.etag[f]));
J.setRequestHeader("Accept",x.dataTypes[0]&&x.accepts[x.dataTypes[0]]?x.accepts[x.dataTypes[0]]+("*"!==x.dataTypes[0]?", "+qc+";
 q=0.01":""):x.accepts["*"]);
for(v in x.headers)J.setRequestHeader(v,x.headers[v]);
if(!x.beforeSend||!1!==x.beforeSend.call(t,J,x)&&2!==H){
K="abort";
for(v in{
success:1,error:1,complete:1
})J[v](x[v]);
if(l=na(pc,x,d,J)){
J.readyState=1;
p&&C.trigger("ajaxSend",
[J,x]);
x.async&&0<x.timeout&&(u=setTimeout(function(){
J.abort("timeout")
},x.timeout));
try{
H=1,l.send(F,j)
}catch(M){
if(2>H)j(-1,M);
else throw M;

}
}else j(-1,"No Transport");
return J
}return J.abort()
},active:0,lastModified:{

},etag:{

}
});
var rc=[],Kd=/\?/,Wa=/(=)\?(?=&|$)|\?\?/,Ld=e.now();
e.ajaxSetup({
jsonp:"callback",jsonpCallback:function(){
var b=rc.pop()||e.expando+"_"+Ld++;
return this[b]=!0,b
}
});
e.ajaxPrefilter("json jsonp",function(d,j,f){
var g,n,l,u=d.data,r=d.url,p=!1!==d.jsonp,x=p&&Wa.test(r),
v=p&&!x&&"string"==typeof u&&!(d.contentType||"").indexOf("application/x-www-form-urlencoded")&&Wa.test(u);
if("jsonp"===d.dataTypes[0]||x||v)return g=d.jsonpCallback=e.isFunction(d.jsonpCallback)?d.jsonpCallback():d.jsonpCallback,n=b[g],x?d.url=r.replace(Wa,"$1"+g):v?d.data=u.replace(Wa,"$1"+g):p&&(d.url+=(Kd.test(r)?"&":"?")+d.jsonp+"="+g),d.converters["script json"]=function(){
return l||e.error(g+" was not called"),l[0]
},d.dataTypes[0]="json",b[g]=function(){
l=arguments
},f.always(function(){
b[g]=
n;
d[g]&&(d.jsonpCallback=j.jsonpCallback,rc.push(g));
l&&e.isFunction(n)&&n(l[0]);
l=n=c
}),"script"
});
e.ajaxSetup({
accepts:{
script:"text/javascript, application/javascript, application/ecmascript, application/x-ecmascript"
},contents:{
script:/javascript|ecmascript/
},converters:{
"text script":function(b){
return e.globalEval(b),b
}
}
});
e.ajaxPrefilter("script",function(b){
b.cache===c&&(b.cache=!1);
b.crossDomain&&(b.type="GET",b.global=!1)
});
e.ajaxTransport("script",function(b){
if(b.crossDomain){
var d,e=
D.head||D.getElementsByTagName("head")[0]||D.documentElement;
return{
send:function(j,f){
d=D.createElement("script");
d.async="async";
b.scriptCharset&&(d.charset=b.scriptCharset);
d.src=b.url;
d.onload=d.onreadystatechange=function(b,j){
if(j||!d.readyState||/loaded|complete/.test(d.readyState))d.onload=d.onreadystatechange=null,e&&d.parentNode&&e.removeChild(d),d=c,j||f(200,"success")
};
e.insertBefore(d,e.firstChild)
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
e.ajaxSettings.xhr=b.ActiveXObject?function(){
var c;
if(!(c=!this.isLocal&&Ab()))a:{
try{
c=new b.ActiveXObject("Microsoft.XMLHTTP");
break a
}catch(d){

}c=void 0
}return c
}:Ab;
var wb=e.ajaxSettings.xhr();
e.extend(e.support,{
ajax:!!wb,cors:!!wb&&"withCredentials"in wb
});
e.support.ajax&&e.ajaxTransport(function(d){
if(!d.crossDomain||e.support.cors){
var j;
return{
send:function(f,g){
var n,l,u=d.xhr();
d.username?u.open(d.type,d.url,d.async,d.username,d.password):u.open(d.type,d.url,d.async);
if(d.xhrFields)for(l in d.xhrFields)u[l]=
d.xhrFields[l];
d.mimeType&&u.overrideMimeType&&u.overrideMimeType(d.mimeType);
!d.crossDomain&&!f["X-Requested-With"]&&(f["X-Requested-With"]="XMLHttpRequest");
try{
for(l in f)u.setRequestHeader(l,f[l])
}catch(r){

}u.send(d.hasContent&&d.data||null);
j=function(b,f){
var l,q,r,p,x;
try{
if(j&&(f||4===u.readyState))if(j=c,n&&(u.onreadystatechange=e.noop,vb&&delete ra[n]),f)4!==u.readyState&&u.abort();
else{
l=u.status;
r=u.getAllResponseHeaders();
p={

};
(x=u.responseXML)&&x.documentElement&&(p.xml=x);
try{
p.text=
u.responseText
}catch(v){

}try{
q=u.statusText
}catch(t){
q=""
}!l&&d.isLocal&&!d.crossDomain?l=p.text?200:404:1223===l&&(l=204)
}
}catch(A){
f||g(-1,A)
}p&&g(l,q,p,r)
};
d.async?4===u.readyState?setTimeout(j,0):(n=++Md,vb&&(ra||(ra={

},e(b).unload(vb)),ra[n]=j),u.onreadystatechange=j):j()
},abort:function(){
j&&j(0,1)
}
}
}
});
var Ba,Xa,Nd=/^(?:toggle|show|hide)$/,Od=RegExp("^(?:([-+])=|)("+Fa+")([a-z%]*)$","i"),Pd=/queueHooks$/,Ca=[function(b,c,d){
var j,f,g,n,l,u,r=this,p=b.style,x={

},v=[],t=b.nodeType&&N(b);
d.queue||
(l=e._queueHooks(b,"fx"),null==l.unqueued&&(l.unqueued=0,u=l.empty.fire,l.empty.fire=function(){
l.unqueued||u()
}),l.unqueued++,r.always(function(){
r.always(function(){
l.unqueued--;
e.queue(b,"fx").length||l.empty.fire()
})
}));
1===b.nodeType&&("height"in c||"width"in c)&&(d.overflow=[p.overflow,p.overflowX,p.overflowY],"inline"===e.css(b,"display")&&"none"===e.css(b,"float")&&(!e.support.inlineBlockNeedsLayout||"inline"===P(b.nodeName)?p.display="inline-block":p.zoom=1));
d.overflow&&(p.overflow="hidden",
e.support.shrinkWrapBlocks||r.done(function(){
p.overflow=d.overflow[0];
p.overflowX=d.overflow[1];
p.overflowY=d.overflow[2]
}));
for(j in c)f=c[j],Nd.exec(f)&&(delete c[j],f!==(t?"hide":"show")&&v.push(j));
if(f=v.length){
g=e._data(b,"fxshow")||e._data(b,"fxshow",{

});
t?e(b).show():r.done(function(){
e(b).hide()
});
r.done(function(){
var c;
e.removeData(b,"fxshow",!0);
for(c in x)e.style(b,c,x[c])
});
for(j=0;
j<f;
j++)c=v[j],n=r.createTween(c,t?g[c]:0),x[c]=g[c]||e.style(b,c),c in g||(g[c]=n.start,t&&(n.end=n.start,
n.start="width"===c||"height"===c?1:0))
}
}],ua={
"*":[function(b,c){
var d,j,f=this.createTween(b,c),g=Od.exec(c),n=f.cur(),l=+n||0,u=1,r=20;
if(g){
d=+g[2];
j=g[3]||(e.cssNumber[b]?"":"px");
if("px"!==j&&l){
l=e.css(f.elem,b,!0)||d||1;
do u=u||".5",l/=u,e.style(f.elem,b,l+j);
while(u!==(u=f.cur()/n)&&1!==u&&--r)
}f.unit=j;
f.start=l;
f.end=g[1]?l+(g[1]+1)*d:d
}return f
}]
};
e.Animation=e.extend(Cb,{
tweener:function(b,c){
e.isFunction(b)?(c=b,b=["*"]):b=b.split(" ");
for(var d,j=0,f=b.length;
j<f;
j++)d=b[j],ua[d]=ua[d]||
[],ua[d].unshift(c)
},prefilter:function(b,c){
c?Ca.unshift(b):Ca.push(b)
}
});
e.Tween=S;
S.prototype={
constructor:S,init:function(b,c,d,j,f,g){
this.elem=b;
this.prop=d;
this.easing=f||"swing";
this.options=c;
this.start=this.now=this.cur();
this.end=j;
this.unit=g||(e.cssNumber[d]?"":"px")
},cur:function(){
var b=S.propHooks[this.prop];
return b&&b.get?b.get(this):S.propHooks._default.get(this)
},run:function(b){
var c,d=S.propHooks[this.prop];
return this.options.duration?this.pos=c=e.easing[this.easing](b,this.options.duration*
b,0,1,this.options.duration):this.pos=c=b,this.now=(this.end-this.start)*c+this.start,this.options.step&&this.options.step.call(this.elem,this.now,this),d&&d.set?d.set(this):S.propHooks._default.set(this),this
}
};
S.prototype.init.prototype=S.prototype;
S.propHooks={
_default:{
get:function(b){
var c;
return null==b.elem[b.prop]||b.elem.style&&null!=b.elem.style[b.prop]?(c=e.css(b.elem,b.prop,!1,""),!c||"auto"===c?0:c):b.elem[b.prop]
},set:function(b){
e.fx.step[b.prop]?e.fx.step[b.prop](b):b.elem.style&&
(null!=b.elem.style[e.cssProps[b.prop]]||e.cssHooks[b.prop])?e.style(b.elem,b.prop,b.now+b.unit):b.elem[b.prop]=b.now
}
}
};
S.propHooks.scrollTop=S.propHooks.scrollLeft={
set:function(b){
b.elem.nodeType&&b.elem.parentNode&&(b.elem[b.prop]=b.now)
}
};
e.each(["toggle","show","hide"],function(b,c){
var d=e.fn[c];
e.fn[c]=function(j,f,g){
return null==j||"boolean"==typeof j||!b&&e.isFunction(j)&&e.isFunction(f)?d.apply(this,arguments):this.animate(Da(c,!0),j,f,g)
}
});
e.fn.extend({
fadeTo:function(b,c,d,e){
return this.filter(N).css("opacity",
0).show().end().animate({
opacity:c
},b,d,e)
},animate:function(b,c,d,j){
var f=e.isEmptyObject(b),g=e.speed(c,d,j);
c=function(){
var c=Cb(this,e.extend({

},b),g);
f&&c.stop(!0)
};
return f||!1===g.queue?this.each(c):this.queue(g.queue,c)
},stop:function(b,d,j){
var f=function(b){
var c=b.stop;
delete b.stop;
c(j)
};
return"string"!=typeof b&&(j=d,d=b,b=c),d&&!1!==b&&this.queue(b||"fx",[]),this.each(function(){
var c=!0,d=null!=b&&b+"queueHooks",g=e.timers,n=e._data(this);
if(d)n[d]&&n[d].stop&&f(n[d]);
else for(d in n)n[d]&&
n[d].stop&&Pd.test(d)&&f(n[d]);
for(d=g.length;
d--;
)g[d].elem===this&&(null==b||g[d].queue===b)&&(g[d].anim.stop(j),c=!1,g.splice(d,1));
(c||!j)&&e.dequeue(this,b)
})
}
});
e.each({
slideDown:Da("show"),slideUp:Da("hide"),slideToggle:Da("toggle"),fadeIn:{
opacity:"show"
},fadeOut:{
opacity:"hide"
},fadeToggle:{
opacity:"toggle"
}
},function(b,c){
e.fn[b]=function(b,d,e){
return this.animate(c,b,d,e)
}
});
e.speed=function(b,c,d){
var j=b&&"object"==typeof b?e.extend({

},b):{
complete:d||!d&&c||e.isFunction(b)&&b,duration:b,
easing:d&&c||c&&!e.isFunction(c)&&c
};
j.duration=e.fx.off?0:"number"==typeof j.duration?j.duration:j.duration in e.fx.speeds?e.fx.speeds[j.duration]:e.fx.speeds._default;
if(null==j.queue||!0===j.queue)j.queue="fx";
return j.old=j.complete,j.complete=function(){
e.isFunction(j.old)&&j.old.call(this);
j.queue&&e.dequeue(this,j.queue)
},j
};
e.easing={
linear:function(b){
return b
},swing:function(b){
return 0.5-Math.cos(b*Math.PI)/2
}
};
e.timers=[];
e.fx=S.prototype.init;
e.fx.tick=function(){
for(var b,c=e.timers,
d=0;
d<c.length;
d++)b=c[d],!b()&&c[d]===b&&c.splice(d--,1);
c.length||e.fx.stop()
};
e.fx.timer=function(b){
b()&&e.timers.push(b)&&!Xa&&(Xa=setInterval(e.fx.tick,e.fx.interval))
};
e.fx.interval=13;
e.fx.stop=function(){
clearInterval(Xa);
Xa=null
};
e.fx.speeds={
slow:600,fast:200,_default:400
};
e.fx.step={

};
e.expr&&e.expr.filters&&(e.expr.filters.animated=function(b){
return e.grep(e.timers,function(c){
return b===c.elem
}).length
});
var sc=/^(?:body|html)$/i;
e.fn.offset=function(b){
if(arguments.length)return b===
c?this:this.each(function(c){
e.offset.setOffset(this,b,c)
});
var d,j,f,g,n,l,u,r={
top:0,left:0
},p=this[0],x=p&&p.ownerDocument;
if(x)return(j=x.body)===p?e.offset.bodyOffset(p):(d=x.documentElement,e.contains(d,p)?("undefined"!=typeof p.getBoundingClientRect&&(r=p.getBoundingClientRect()),f=Db(x),g=d.clientTop||j.clientTop||0,n=d.clientLeft||j.clientLeft||0,l=f.pageYOffset||d.scrollTop,u=f.pageXOffset||d.scrollLeft,{
top:r.top+l-g,left:r.left+u-n
}):r)
};
e.offset={
bodyOffset:function(b){
var c=b.offsetTop,
d=b.offsetLeft;
return e.support.doesNotIncludeMarginInBodyOffset&&(c+=parseFloat(e.css(b,"marginTop"))||0,d+=parseFloat(e.css(b,"marginLeft"))||0),{
top:c,left:d
}
},setOffset:function(b,c,d){
var j=e.css(b,"position");
"static"===j&&(b.style.position="relative");
var f=e(b),g=f.offset(),n=e.css(b,"top"),l=e.css(b,"left"),u={

},r={

},p,x;
("absolute"===j||"fixed"===j)&&-1<e.inArray("auto",[n,l])?(r=f.position(),p=r.top,x=r.left):(p=parseFloat(n)||0,x=parseFloat(l)||0);
e.isFunction(c)&&(c=c.call(b,d,g));
null!=
c.top&&(u.top=c.top-g.top+p);
null!=c.left&&(u.left=c.left-g.left+x);
"using"in c?c.using.call(b,u):f.css(u)
}
};
e.fn.extend({
position:function(){
if(this[0]){
var b=this[0],c=this.offsetParent(),d=this.offset(),j=sc.test(c[0].nodeName)?{
top:0,left:0
}:c.offset();
return d.top-=parseFloat(e.css(b,"marginTop"))||0,d.left-=parseFloat(e.css(b,"marginLeft"))||0,j.top+=parseFloat(e.css(c[0],"borderTopWidth"))||0,j.left+=parseFloat(e.css(c[0],"borderLeftWidth"))||0,{
top:d.top-j.top,left:d.left-j.left
}
}
},offsetParent:function(){
return this.map(function(){
for(var b=
this.offsetParent||D.body;
b&&!sc.test(b.nodeName)&&"static"===e.css(b,"position");
)b=b.offsetParent;
return b||D.body
})
}
});
e.each({
scrollLeft:"pageXOffset",scrollTop:"pageYOffset"
},function(b,d){
var j=/Y/.test(d);
e.fn[b]=function(f){
return e.access(this,function(b,f,g){
var n=Db(b);
if(g===c)return n?d in n?n[d]:n.document.documentElement[f]:b[f];
n?n.scrollTo(j?e(n).scrollLeft():g,j?g:e(n).scrollTop()):b[f]=g
},b,f,arguments.length,null)
}
});
e.each({
Height:"height",Width:"width"
},function(b,d){
e.each({
padding:"inner"+
b,content:d,"":"outer"+b
},function(j,f){
e.fn[f]=function(f,g){
var n=arguments.length&&(j||"boolean"!=typeof f),l=j||(!0===f||!0===g?"margin":"border");
return e.access(this,function(d,j,f){
var g;
return e.isWindow(d)?d.document.documentElement["client"+b]:9===d.nodeType?(g=d.documentElement,Math.max(d.body["scroll"+b],g["scroll"+b],d.body["offset"+b],g["offset"+b],g["client"+b])):f===c?e.css(d,j,f,l):e.style(d,j,f,l)
},d,n?f:c,n,null)
}
})
});
b.jQuery=b.$=e;
"function"==typeof define&&define.amd&&define.amd.jQuery&&
define("jquery",[],function(){
return e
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

"true"===getQueryVariable("webview")?($(window).focus(function(){
ig.ua.mobile&&ig.game.resumeGame();
ig.game&&ig.game.unmute(!0)
}),$(window).blur(function(){
ig.game&&ig.game.mute(!0)
})):(window.onfocus=function(){
ig.ua.mobile&&ig.game.resumeGame();
ig.game&&ig.game.unmute(!0)
},window.onblur=function(){
ig.game&&ig.game.mute(!0)
});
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
var f=c[d].split("=");
if(decodeURIComponent(f[0])==b)return decodeURIComponent(f[1])
}
}this.jukebox={

};

jukebox.Player=function(b,c){
this.id=++jukebox.__jukeboxId;
this.origin=c||null;
this.settings={

};
for(var d in this.defaults)this.settings[d]=this.defaults[d];
if("[object Object]"===Object.prototype.toString.call(b))for(var f in b)this.settings[f]=b[f];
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

},f;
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
for(f in this.HTML5API)this[f]=this.HTML5API[f];
1<d.channels?!0===c.autoplay?this.context.autoplay=!0:void 0!==c.spritemap[c.autoplay]&&this.play(c.autoplay):1===d.channels&&void 0!==c.spritemap[c.autoplay]&&(this.backgroundMusic=c.spritemap[c.autoplay],this.backgroundMusic.started=Date.now?
Date.now():+new Date,this.play(c.autoplay));
1==d.channels&&!0!==c.canPlayBackground&&(window.addEventListener("pagehide",function(){
null!==b.isPlaying&&(b.pause(),b.__wasAutoPaused=!0)
}),window.addEventListener("pageshow",function(){
b.__wasAutoPaused&&(b.resume(),delete b._wasAutoPaused)
}))
}else if(!0===d.flashaudio){
for(f in this.FLASHAPI)this[f]=this.FLASHAPI[f];
d=["id=jukebox-flashstream-"+this.id,"autoplay="+c.autoplay,"file="+window.encodeURIComponent(this.resource)];
this.__initFlashContext(d);

!0===c.autoplay?this.play(0):c.spritemap[c.autoplay]&&this.play(c.autoplay)
}else throw"Your Browser does not support Flash Audio or HTML5 Audio.";

},__initFlashContext:function(b){
var c,d=this.settings.flashMediaElement,f,g={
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
for(f in g)b=document.createElement("param"),b.setAttribute("name",f),b.setAttribute("value",g[f]),l.appendChild(b);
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
for(f in g)c.setAttribute(f,g[f]);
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
var d=this.settings.spritemap,f;
if(void 0!==d[b])f=d[b].start;
else if("number"===typeof b){
f=b;
for(var g in d)if(f>=d[g].start&&f<=
d[g].end){
b=g;
break
}
}void 0!==f&&"[object Object]"===Object.prototype.toString.call(d[b])&&(this.isPlaying=this.settings.spritemap[b],this.context.play&&this.context.play(),this.wasReady=this.setCurrentTime(f))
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
d,f,g=0,l=c.length;
g<l;
g++)if(f=c[g].e,c[g].m.length&&"object"===typeof c[g].m)for(var p=0,t=c[g].m.length;
p<t;
p++)if(d=c[g].m[p],""!==b.canPlayType(d)){
this.codecs[f]=d;
break
}else this.codecs[f]||(this.codecs[f]=!1);
this.features.html5audio=!(!this.codecs.mp3&&!this.codecs.ogg&&!this.codecs.webm&&!this.codecs.wav);
this.features.channels=8;
b.volume=0.1337;
this.features.volume=!!(1E-4>Math.abs(b.volume-0.1337));
navigator.userAgent.match(/iPhone|iPod|iPad/i)&&(this.features.channels=1)
}this.features.flashaudio=
!!navigator.mimeTypes["application/x-shockwave-flash"]||!!navigator.plugins["Shockwave Flash"]||!1;
if(window.ActiveXObject)try{
new ActiveXObject("ShockwaveFlash.ShockwaveFlash.10"),this.features.flashaudio=!0
}catch(r){

}!0===this.settings.useFlash&&(this.features.flashaudio=!0);
!0===this.features.flashaudio&&!this.features.html5audio&&(this.codecs.mp3="audio/mp3",this.codecs.mpga="audio/mpeg",this.codecs.mp4="audio/mp4",this.codecs.m4a="audio/mp4",this.codecs["3gp"]="audio/3gpp",this.codecs.amr="audio/amr",
this.features.volume=!0,this.features.channels=1)
},__getPlayerById:function(b){
return this.__players&&void 0!==this.__players[b]?this.__players[b]:null
},__getClone:function(b,c){
for(var d in this.__clones){
var f=this.__clones[d];
if(null===f.isPlaying&&f.origin===b)return f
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
var f=b[c],g=f.match(/\.([^\.]*)$/)[1];

if(g&&this.codecs[g])return f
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
function b(b,g,l,p){
try{
var t=window.XDomainRequest?new XDomainRequest:new XMLHttpRequest,r;
switch(b){
case "single-metric-write":r=c+"/metric/write/"+d+"/"+g+"/"+l;
break;
case "single-metric-read":r=c+"/metric/read/single/"+d+"/"+g;
break;
case "multi-metric-write":r=c+"/metric/write";
break;
case "multi-metric-read":r=c+"/metric/read/multi/"+d+"?"+g;
break;
case "leaderboard-read":r=c+"/leaderboard/read/"+d+"?"+g;
break;
case "leaderboard-write":break;
default:console.log("no mode found")
}t.onerror=
function(){
console.log(t.responseText)
};
t.onload=function(){
var b=JSON.parse(t.responseText);
p?(console.log("passing to callback ..."),p(b)):console.log(b)
};
window.XDomainRequest?t.open("GET",r):t.open("GET",r,!0);
t.send()
}catch(v){
console.log(v)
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
}catch(l){
console.log(l)
}
},Read:function(c,d,l){
var p="";
for(i=0;
i<c.length;
i++)p+="metric_name=",p+=c[i],i!=c.length-1&&(p+="&");
p+=l?"&rank_ascending=yes":"&rank_ascending=no";
console.log(p);
b("multi-metric-read",p,0,d)
}
};
MarketJS.Player={

};
MarketJS.Player.Read={
Leaderboard:function(b,g,l){
b=c+"/read/player/game/leaderboard/"+b+"/"+g+
"/"+d;
g={

};
try{
$.get(b,g,l,"json")
}catch(p){
console.log(p)
}
}
};
MarketJS.Login={
Basic:function(b,g){
var l={

};
l.game_key=d;
l.login_method="basic";
for(var p in b)l[p]=b[p];
console.log("login payload:",l);
try{
$.post(c+"/login",l,g)
}catch(t){
console.log(t)
}
}
};
MarketJS.Leaderboard={
Write:function(b,g,l,p){
var t={

};
t.game_key=d;
t.player_key=b;
t.metric_name=g;
t.metric_value=l;
t.cumulative=p?"true":"false";
try{
$.post(c+"/write/leaderboard",t,function(b){
console.log("Response: "+b)
})
}catch(r){
console.log(r)
}
},
Read:function(c,d,l,p){
c="metric_name="+c+(d?"&rank_ascending=yes":"&rank_ascending=no");
c+="&metric_count=";
c+=l;
b("leaderboard-read",c,0,p)
}
};
MarketJS.Platform={
Read:function(){
var b=/iPhone/i.test(navigator.userAgent),c=/iPad/i.test(navigator.userAgent),d=/android/i.test(navigator.userAgent),p=/(iPhone|iPod|iPad).*AppleWebKit(?!.*Safari)/i.test(navigator.userAgent);
return b?"iPhone":c?"iPad":d?"Android":p?"WebView":"Web"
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
var c=t[b];
return"string"===typeof c?c:"\\u"+("0000"+b.charCodeAt(0).toString(16)).slice(-4)
})+'"':'"'+b+'"'
}function d(b,f){
var j,g,u,x,t=l,F,E=f[b];
E&&"object"===typeof E&&"function"===typeof E.toJSON&&(E=E.toJSON(b));
"function"===typeof r&&(E=r.call(f,b,E));
switch(typeof E){
case "string":return c(E);
case "number":return isFinite(E)?String(E):"null";
case "boolean":case "null":return String(E);

case "object":if(!E)return"null";
l+=p;
F=[];
if("[object Array]"===Object.prototype.toString.apply(E)){
x=E.length;
for(j=0;
j<x;
j+=1)F[j]=d(j,E)||"null";
u=0===F.length?"[]":l?"[\n"+l+F.join(",\n"+l)+"\n"+t+"]":"["+F.join(",")+"]";
l=t;
return u
}if(r&&"object"===typeof r){
x=r.length;
for(j=0;
j<x;
j+=1)g=r[j],"string"===typeof g&&(u=d(g,E))&&F.push(c(g)+(l?": ":":")+u)
}else for(g in E)Object.hasOwnProperty.call(E,g)&&(u=d(g,E))&&F.push(c(g)+(l?": ":":")+u);
u=0===F.length?"{

}":l?"{
\n"+l+F.join(",\n"+l)+"\n"+
t+"
}":"{
"+F.join(",")+"
}";
l=t;
return u
}
}"function"!==typeof Date.prototype.toJSON&&(Date.prototype.toJSON=function(){
return isFinite(this.valueOf())?this.getUTCFullYear()+"-"+b(this.getUTCMonth()+1)+"-"+b(this.getUTCDate())+"T"+b(this.getUTCHours())+":"+b(this.getUTCMinutes())+":"+b(this.getUTCSeconds())+"Z":null
},String.prototype.toJSON=Number.prototype.toJSON=Boolean.prototype.toJSON=function(){
return this.valueOf()
});
var f=/[\u0000\u00ad\u0600-\u0604\u070f\u17b4\u17b5\u200c-\u200f\u2028-\u202f\u2060-\u206f\ufeff\ufff0-\uffff]/g,
g=/[\\\"\x00-\x1f\x7f-\x9f\u00ad\u0600-\u0604\u070f\u17b4\u17b5\u200c-\u200f\u2028-\u202f\u2060-\u206f\ufeff\ufff0-\uffff]/g,l,p,t={
"\b":"\\b","\t":"\\t","\n":"\\n","\f":"\\f","\r":"\\r",'"':'\\"',"\\":"\\\\"
},r;
"function"!==typeof JSON.stringify&&(JSON.stringify=function(b,c,j){
var f;
p=l="";
if("number"===typeof j)for(f=0;
f<j;
f+=1)p+=" ";
else"string"===typeof j&&(p=j);
if((r=c)&&"function"!==typeof c&&("object"!==typeof c||"number"!==typeof c.length))throw Error("JSON.stringify");
return d("",{
"":b
})
});

"function"!==typeof JSON.parse&&(JSON.parse=function(b,c){
function d(b,f){
var g,n,l=b[f];
if(l&&"object"===typeof l)for(g in l)Object.hasOwnProperty.call(l,g)&&(n=d(l,g),void 0!==n?l[g]=n:delete l[g]);
return c.call(b,f,l)
}var g;
b=String(b);
f.lastIndex=0;
f.test(b)&&(b=b.replace(f,function(b){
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

},c=null,d=!0,f=!1;
if("undefined"!==typeof AudioContext)c=new AudioContext;
else if("undefined"!==typeof webkitAudioContext)c=new webkitAudioContext;
else if("undefined"!==typeof Audio){
d=!1;
try{
new Audio
}catch(g){
f=!0
}
}else d=!1,f=!0;
if(d){
var l="undefined"===typeof c.createGain?c.createGainNode():c.createGain();
l.gain.value=1;
l.connect(c.destination)
}var p=function(){
this._volume=1;
this._muted=!1;
this.usingWebAudio=d;
this.noAudio=f;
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
!1===this._howls[c]._webAudio)for(var f=0;
f<this._howls[c]._audioNode.length;
f++)this._howls[c]._audioNode[f].muted=b
}
};
var t=new p,p=null;
if(!f)var p=new Audio,r={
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
var v=function(b){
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
t._howls.push(this);
this.load()
};
v.prototype={
load:function(){
var d=this,g=null;
if(!f){
for(var l=0;
l<d._urls.length;
l++){
var p,v;
if(d._format)p=d._format;
else if(v=d._urls[l].toLowerCase().split("?")[0],p=
(p=v.match(/.+\.([^?]+)(\?|$)/))&&2<=p.length?p:v.match(/data\:audio\/([^?]+);
/))p=p[1];
else{
d.on("loaderror");
return
}if(r[p]){
g=d._urls[l];
break
}
}if(g){
d._src=g;
if(d._webAudio){
var F=g;
if(F in b)d._duration=b[F].duration,C(d);
else{
var E=new XMLHttpRequest;
E.open("GET",F,!0);
E.responseType="arraybuffer";
E.onload=function(){
c.decodeAudioData(E.response,function(c){
c&&(b[F]=c,C(d,c))
},function(){
d.on("loaderror")
})
};
E.onerror=function(){
d._webAudio&&(d._buffer=!0,d._webAudio=!1,d._audioNode=[],delete d._gainNode,
d.load())
};
try{
E.send()
}catch(Ya){
E.onerror()
}
}
}else{
var H=new Audio;
d._audioNode.push(H);
H.src=g;
H._pos=0;
H.preload="auto";
H.volume=t._muted?0:d._volume*t.volume();
b[g]=d;
var P=function(){
d._duration=Math.ceil(10*H.duration)/10;
0===Object.getOwnPropertyNames(d._sprite).length&&(d._sprite={
_default:[0,1E3*d._duration]
});
d._loaded||(d._loaded=!0,d.on("load"));
d._autoplay&&d.play();
H.removeEventListener("canplaythrough",P,!1)
};
H.addEventListener("canplaythrough",P,!1);
H.load()
}return d
}
}d.on("loaderror")
},
urls:function(b){
return b?(this.stop(),this._urls="string"===typeof b?[b]:b,this._loaded=!1,this.load(),this):this._urls
},play:function(d,f){
var g=this;
"function"===typeof d&&(f=d);
if(!d||"function"===typeof d)d="_default";
if(!g._loaded)return g.on("load",function(){
g.play(d,f)
}),g;
if(!g._sprite[d])return"function"===typeof f&&f(),g;
g._inactiveNode(function(l){
l._sprite=d;
var r=0<l._pos?l._pos:g._sprite[d][0]/1E3,p=g._sprite[d][1]/1E3-l._pos,v=!(!g._loop&&!g._sprite[d][2]),C="string"===typeof f?f:
Math.round(Date.now()*Math.random())+"",H,P={
id:C,sprite:d,loop:v
};
H=setTimeout(function(){
!g._webAudio&&v&&g.stop(P.id,P.timer).play(d,P.id);
g._webAudio&&!v&&(g._nodeById(P.id).paused=!0,g._nodeById(P.id)._pos=0);
!g._webAudio&&!v&&g.stop(P.id,P.timer);
g.on("end",C)
},1E3*p);
g._onendTimer.push(H);
P.timer=g._onendTimer[g._onendTimer.length-1];
if(g._webAudio){
H=g._sprite[d][0]/1E3;
var M=g._sprite[d][1]/1E3;
l.id=C;
l.paused=!1;
H=[v,H,M];
M=g._nodeById(C);
M.bufferSource=c.createBufferSource();
M.bufferSource.buffer=
b[g._src];
M.bufferSource.connect(M.panner);
M.bufferSource.loop=H[0];
H[0]&&(M.bufferSource.loopStart=H[1],M.bufferSource.loopEnd=H[1]+H[2]);
M.bufferSource.playbackRate.value=g._rate;
g._playStart=c.currentTime;
l.gain.value=g._volume;
"undefined"===typeof l.bufferSource.start?l.bufferSource.noteGrainOn(0,r,p):l.bufferSource.start(0,r,p)
}else if(4===l.readyState)l.id=C,l.currentTime=r,l.muted=t._muted,l.volume=g._volume*t.volume(),setTimeout(function(){
l.play()
},0);
else{
g._clearEndTimer(H);
var Aa=d,na=
f,sa=function(){
g.play(Aa,na);
l.removeEventListener("canplaythrough",sa,!1)
};
l.addEventListener("canplaythrough",sa,!1);
return g
}g.on("play");
"function"===typeof f&&f(C);
return g
});
return g
},pause:function(b,c){
var d=this;
if(!d._loaded)return d.on("play",function(){
d.pause(b)
}),d;
d._clearEndTimer(c||0);
var f=b?d._nodeById(b):d._activeNode();
if(f)if(f._pos=d.pos(null,b),d._webAudio){
if(!f.bufferSource||f.paused)return d;
f.paused=!0;
"undefined"===typeof f.bufferSource.stop?f.bufferSource.noteOff(0):
f.bufferSource.stop(0)
}else f.pause();
d.on("pause");
return d
},stop:function(b,c){
var d=this;
if(!d._loaded)return d.on("play",function(){
d.stop(b)
}),d;
d._clearEndTimer(c||0);
var f=b?d._nodeById(b):d._activeNode();
if(f)if(f._pos=0,d._webAudio){
if(!f.bufferSource||f.paused)return d;
f.paused=!0;
"undefined"===typeof f.bufferSource.stop?f.bufferSource.noteOff(0):f.bufferSource.stop(0)
}else f.pause(),f.currentTime=0;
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
var f=c?d._nodeById(c):d._activeNode();
f&&(d._webAudio?f.gain.value=b:f.volume=
b*t.volume());
return d
}return d._volume
},loop:function(b){
return"boolean"===typeof b?(this._loop=b,this):this._loop
},sprite:function(b){
return"object"===typeof b?(this._sprite=b,this):this._sprite
},pos:function(b,d){
var f=this;
if(!f._loaded)return f.on("load",function(){
f.pos(b)
}),"number"===typeof b?f:f._pos||0;
b=parseFloat(b);
var g=d?f._nodeById(d):f._activeNode();
if(g)return 0<=b?(f.pause(d),g._pos=b,f.play(g._sprite,d),f):f._webAudio?g._pos+(c.currentTime-f._playStart):g.currentTime;
if(0<=b)return f;

for(g=0;
g<f._audioNode.length;
g++)if(f._audioNode[g].paused&&4===f._audioNode[g].readyState)return f._webAudio?f._audioNode[g]._pos:f._audioNode[g].currentTime
},pos3d:function(b,c,d,f){
var g=this;
c="undefined"===typeof c||!c?0:c;
d="undefined"===typeof d||!d?-0.5:d;
if(!g._loaded)return g.on("play",function(){
g.pos3d(b,c,d,f)
}),g;
if(0<=b||0>b){
if(g._webAudio){
var l=f?g._nodeById(f):g._activeNode();
l&&(g._pos3d=[b,c,d],l.panner.setPosition(b,c,d))
}
}else return g._pos3d;
return g
},fade:function(b,c,d,
f,g){
var l=this,r=Math.abs(b-c),p=b>c?"down":"up",r=r/0.01,v=d/r;
if(!l._loaded)return l.on("load",function(){
l.fade(b,c,d,f,g)
}),l;
l.volume(b,g);
for(var t=1;
t<=r;
t++)(function(){
var b=Math.round(1E3*(l._volume+("up"===p?0.01:-0.01)*t))/1E3;
setTimeout(function(){
l.volume(b,g);
b===c&&f&&f()
},v*t)
})()
},fadeIn:function(b,c,d){
return this.volume(0).play().fade(0,b,c,d)
},fadeOut:function(b,c,d,f){
var g=this;
return g.fade(g._volume,b,c,function(){
d&&d();
g.pause(f);
g.on("end")
},f)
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
var f;
this._webAudio?(f=this._setupAudioNode(),
b(f)):(this.load(),f=this._audioNode[this._audioNode.length-1],f.addEventListener("loadedmetadata",function(){
b(f)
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
else for(var f=0;
f<d.length;
f++)c?
d[f].call(this,c):d[f].call(this);
return this
},off:function(b,c){
for(var d=this["_on"+b],f=c.toString(),g=0;
g<d.length;
g++)if(f===d[g].toString()){
d.splice(g,1);
break
}return this
},unload:function(){
for(var c=this._audioNode,d=0;
d<this._audioNode.length;
d++)c[d].paused||this.stop(c[d].id),this._webAudio?c[d].disconnect(0):c[d].src="";
c=t._howls.indexOf(this);
null!==c&&0<=c&&t._howls.splice(c,1);
delete b[this._src]
}
};
if(d)var C=function(b,c){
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
Howler:t,Howl:v
}
});
"undefined"!==typeof exports&&(exports.Howler=t,exports.Howl=v);
window.Howler=t;
window.Howl=v
})();

(function(b){
Number.prototype.map=function(b,c,d,f){
return d+(f-d)*((this-b)/(c-b))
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
if(b instanceof Array)for(var c=[],d=0,f=b.length;
d<f;
d++)c[d]=ig.copy(b[d]);
else for(d in c={

},b)c[d]=ig.copy(b[d]);
return c
},merge:function(b,c){
for(var d in c){
var f=c[d];
if("object"!=
typeof f||f instanceof HTMLElement||f instanceof ig.Class)b[d]=f;
else{
if(!b[d]||"object"!=typeof b[d])b[d]=f instanceof Array?[]:{

};
ig.merge(b[d],f)
}
}return b
},ksort:function(b){
if(!b||"object"!=typeof b)return[];
var c=[],d=[],f;
for(f in b)c.push(f);
c.sort();
for(f=0;
f<c.length;
f++)d.push(b[c[f]]);
return d
},module:function(b){
if(ig._current)throw"Module '"+ig._current.name+"' defines nothing";
if(ig.modules[b]&&ig.modules[b].body)throw"Module '"+b+"' is already defined";
ig._current={
name:b,requires:[],
loaded:!1,body:null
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
},log:function(){

},assert:function(){

},show:function(){

},mark:function(){

},_loadScript:function(b,c){
ig.modules[b]={
name:b,requires:[],loaded:!1,body:null
};

ig._waitForOnload++;
var d=ig.prefix+ig.lib+b.replace(/\./g,"/")+".js"+ig.nocache,f=ig.$new("script");
f.type="text/javascript";
f.src=d;
f.onload=function(){
ig._waitForOnload--;
ig._execModules()
};
f.onerror=function(){
throw"Failed to load module "+b+" at "+d+" required from "+c;

};
ig.$("head")[0].appendChild(f)
},_execModules:function(){
for(var b=!1,c=0;
c<ig._loadQueue.length;
c++){
for(var d=ig._loadQueue[c],f=!0,g=0;
g<d.requires.length;
g++){
var l=d.requires[g];
ig.modules[l]?ig.modules[l].loaded||(f=!1):
(f=!1,ig._loadScript(l,d.name))
}f&&d.body&&(ig._loadQueue.splice(c,1),d.loaded=!0,d.body(),b=!0,c--)
}if(b)ig._execModules();
else if(!ig.baked&&0==ig._waitForOnload&&0!=ig._loadQueue.length){
b=[];
for(c=0;
c<ig._loadQueue.length;
c++){
f=[];
l=ig._loadQueue[c].requires;
for(g=0;
g<l.length;
g++)d=ig.modules[l[g]],(!d||!d.loaded)&&f.push(l[g]);
b.push(ig._loadQueue[c].name+" (requires: "+f.join(", ")+")")
}throw"Unresolved (circular?) dependencies. Most likely there's a name/path mismatch for one of the listed modules:\n"+
b.join("\n");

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
ig.ua.mobile=ig.ua.iOS||ig.ua.android||
ig.ua.iOS6
},_initDOMReady:function(){
ig.modules["dom.ready"]?ig._execModules():(ig._boot(),ig.modules["dom.ready"]={
requires:[],loaded:!1,body:null
},ig._waitForOnload++,"complete"===document.readyState?ig._DOMReady():(document.addEventListener("DOMContentLoaded",ig._DOMReady,!1),b.addEventListener("load",ig._DOMReady,!1)))
}
};
for(var c=["ms","moz","webkit","o"],d=0;
d<c.length&&!b.requestAnimationFrame;
d++)b.requestAnimationFrame=b[c[d]+"RequestAnimationFrame"];
if(b.requestAnimationFrame){
var f=1,g=
{

};
b.ig.setAnimation=function(c,d){
var l=f++;
g[l]=!0;
var j=function(){
g[l]&&(b.requestAnimationFrame(j,d),c())
};
b.requestAnimationFrame(j,d);
return l
};
b.ig.clearAnimation=function(b){
delete g[b]
}
}else b.ig.setAnimation=function(c){
return b.setInterval(c,1E3/60)
},b.ig.clearAnimation=function(c){
b.clearInterval(c)
};
var l=!1,p=/xyz/.test(function(){
xyz
})?/\bparent\b/:/.*/;
b.ig.Class=function(){

};
var t=function(b){
var c=this.prototype,d={

},f;
for(f in b)"function"==typeof b[f]&&"function"==typeof c[f]&&
p.test(b[f])?(d[f]=c[f],c[f]=function(b,c){
return function(){
var f=this.parent;
this.parent=d[b];
var g=c.apply(this,arguments);
this.parent=f;
return g
}
}(f,b[f])):c[f]=b[f]
};
b.ig.Class.extend=function(c){
function d(){
if(!l){
if(this.staticInstantiate){
var b=this.staticInstantiate.apply(this,arguments);
if(b)return b
}for(var c in this)"object"==typeof this[c]&&(this[c]=ig.copy(this[c]));
this.init&&this.init.apply(this,arguments)
}return this
}var f=this.prototype;
l=!0;
var g=new this;
l=!1;
for(var n in c)g[n]=
"function"==typeof c[n]&&"function"==typeof f[n]&&p.test(c[n])?function(b,c){
return function(){
var d=this.parent;
this.parent=f[b];
var g=c.apply(this,arguments);
this.parent=d;
return g
}
}(n,c[n]):c[n];
d.prototype=g;
d.constructor=d;
d.extend=b.ig.Class.extend;
d.inject=t;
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
var c=this.width*b,d=this.height*b,f=ig.$new("canvas");

f.width=this.width;
f.height=this.height;
f=f.getContext("2d");
f.drawImage(this.data,0,0,this.width,this.height,0,0,this.width,this.height);
var f=f.getImageData(0,0,this.width,this.height),g=ig.$new("canvas");
g.width=c;
g.height=d;
for(var l=g.getContext("2d"),p=l.getImageData(0,0,c,d),t=0;
t<d;
t++)for(var r=0;
r<c;
r++){
var v=4*(Math.floor(t/b)*this.width+Math.floor(r/b)),C=4*(t*c+r);
p.data[C]=f.data[v];
p.data[C+1]=f.data[v+1];
p.data[C+2]=f.data[v+2];
p.data[C+3]=f.data[v+3]
}l.putImageData(p,0,0);
this.data=
g
},draw:function(b,c,d,f,g,l){
if(this.loaded){
var p=ig.system.scale;
g=(g?g:this.width)*p;
l=(l?l:this.height)*p;
ig.system.context.drawImage(this.data,d?d*p:0,f?f*p:0,g,l,ig.system.getDrawPos(b),ig.system.getDrawPos(c),g,l);
ig.Image.drawCount++
}
},drawTile:function(b,c,d,f,g,l,p){
g=g?g:f;
if(this.loaded&&!(f>this.width||g>this.height)){
var t=ig.system.scale,r=Math.floor(f*t),v=Math.floor(g*t),C=l?-1:1,j=p?-1:1;
if(l||p)ig.system.context.save(),ig.system.context.scale(C,j);
ig.system.context.drawImage(this.data,
Math.floor(d*f)%this.width*t,Math.floor(d*f/this.width)*g*t,r,v,ig.system.getDrawPos(b)*C-(l?r:0),ig.system.getDrawPos(c)*j-(p?v:0),r,v);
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
},draw:function(b,c,d,f){
"string"!=typeof b&&(b=b.toString());
if(-1!==b.indexOf("\n")){
b=b.split("\n");
for(var g=this.height+this.lineSpacing,l=0;
l<b.length;
l++)this.draw(b[l],c,d+l*g,f)
}else{
if(f==ig.Font.ALIGN.RIGHT||f==ig.Font.ALIGN.CENTER)l=this._widthForLine(b),c-=f==ig.Font.ALIGN.CENTER?l/2:l;
1!==this.alpha&&(ig.system.context.globalAlpha=this.alpha);
for(l=0;
l<b.length;
l++)f=b.charCodeAt(l),
c+=this._drawChar(f-this.firstChar,c,d);
1!==this.alpha&&(ig.system.context.globalAlpha=1);
ig.Image.drawCount+=b.length
}
},_drawChar:function(b,c,d){
if(!this.loaded||0>b||b>=this.indices.length)return 0;
var f=ig.system.scale,g=this.widthMap[b]*f,l=(this.height-2)*f;
ig.system.context.drawImage(this.data,this.indices[b]*f,0,g,l,ig.system.getDrawPos(c),ig.system.getDrawPos(d),g,l);
return this.widthMap[b]+this.letterSpacing
},_loadMetrics:function(b){
this.height=b.height-1;
this.widthMap=[];
this.indices=
[];
var c=ig.$new("canvas");
c.width=b.width;
c.height=b.height;
c=c.getContext("2d");
c.drawImage(b,0,0);
for(var c=c.getImageData(0,b.height-1,b.width,1),d=0,f=0,g=0;
g<b.width;
g++){
var l=4*g+3;
0!=c.data[l]?f++:0==c.data[l]&&f&&(this.widthMap.push(f),this.indices.push(g-f),d++,f=0)
}this.widthMap.push(f);
this.indices.push(g-f)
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
var f=ig.prefix+b.replace(/[^\.]+$/,this.format.ext)+ig.nocache;
if(this.clips[b]){
if(c&&this.clips[b].length<ig.Sound.channels)for(c=this.clips[b].length;
c<ig.Sound.channels;
c++){
var g=new Audio(f);
g.load();

this.clips[b].push(g)
}return this.clips[b][0]
}var l=new Audio(f);
d&&(l.addEventListener("canplaythrough",function t(c){
l.removeEventListener("canplaythrough",t,!1);
d(b,!0,c)
},!1),l.addEventListener("error",function(c){
d(b,!0,c)
},!1));
l.preload="auto";
l.load();
this.clips[b]=[l];
if(c)for(c=1;
c<ig.Sound.channels;
c++)g=new Audio(f),g.load(),this.clips[b].push(g);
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
fps:30,width:320,height:240,realWidth:320,realHeight:240,scale:1,tick:0,animationId:0,newGameClass:null,running:!1,delegate:null,clock:null,canvas:null,context:null,init:function(b,c,d,f,g){
this.fps=c;
this.clock=new ig.Timer;
this.canvas=ig.$(b);
this.resize(d,f,g);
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
ig.System.drawMode=ig.System.DRAW.SMOOTH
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
ig.ua.mobile?(ig.system.canvas.addEventListener("touchstart",this.keydown.bind(this),!1),ig.system.canvas.addEventListener("touchend",this.keyup.bind(this),!1),ig.system.canvas.addEventListener("touchmove",this.mousemove.bind(this),!1)):(ig.system.canvas.addEventListener("mousedown",
this.keydown.bind(this),!1),ig.system.canvas.addEventListener("mouseup",this.keyup.bind(this),!1),ig.system.canvas.addEventListener("mousemove",this.mousemove.bind(this),!1))
}
},initKeyboard:function(){
this.isUsingKeyboard||(this.isUsingKeyboard=!0,window.addEventListener("keydown",this.keydown.bind(this),!1),window.addEventListener("keyup",this.keyup.bind(this),!1))
},initAccelerometer:function(){
this.isUsingAccelerometer||window.addEventListener("devicemotion",this.devicemotion.bind(this),!1)
},mousewheel:function(b){
var c=
this.bindings[0<(b.wheelDelta?b.wheelDelta:-1*b.detail)?ig.KEY.MWHEEL_UP:ig.KEY.MWHEEL_DOWN];
c&&(this.actions[c]=!0,this.presses[c]=!0,this.delayedKeyup[c]=!0,b.stopPropagation(),b.preventDefault())
},mousemove:function(b){
for(var c=ig.system.canvas,d=0,f=0;
null!=c;
)d+=c.offsetLeft,f+=c.offsetTop,c=c.offsetParent;
var c=b.pageX,g=b.pageY;
b.touches&&(c=b.touches[0].clientX,g=b.touches[0].clientY);
this.mouse.x=(c-d)/ig.system.scale;
this.mouse.y=(g-f)/ig.system.scale
},contextmenu:function(b){
this.bindings[ig.KEY.MOUSE2]&&
(b.stopPropagation(),b.preventDefault())
},keydown:function(b){
if("text"!=b.target.type){
var c="keydown"==b.type?b.keyCode:2==b.button?ig.KEY.MOUSE2:ig.KEY.MOUSE1;
("touchstart"==b.type||"mousedown"==b.type)&&this.mousemove(b);
if(c=this.bindings[c])this.actions[c]=!0,this.locks[c]||(this.presses[c]=!0,this.locks[c]=!0),b.stopPropagation(),b.preventDefault()
}
},keyup:function(b){
if("text"!=b.target.type){
var c=this.bindings["keyup"==b.type?b.keyCode:2==b.button?ig.KEY.MOUSE2:ig.KEY.MOUSE1];
c&&(this.delayedKeyup[c]=
!0,b.stopPropagation(),b.preventDefault())
}
},devicemotion:function(b){
this.accel=b.accelerationIncludingGravity
},bind:function(b,c){
0>b?this.initMouse():0<b&&this.initKeyboard();
this.bindings[b]=c
},bindTouch:function(b,c){
var d=ig.$(b),f=this;
d.addEventListener("touchstart",function(b){
f.touchStart(b,c)
},!1);
d.addEventListener("touchend",function(b){
f.touchEnd(b,c)
},!1)
},unbind:function(b){
this.delayedKeyup[this.bindings[b]]=!0;
this.bindings[b]=null
},unbindAll:function(){
this.bindings={

};
this.actions=
{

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
},touchEnd:function(b,c){
this.delayedKeyup[c]=!0;
b.stopPropagation();
b.preventDefault();

return!1
}
})
});
ig.baked=!0;
ig.module("impact.impact").requires("dom.ready","impact.loader","impact.system","impact.input","impact.sound").defines(function(){
ig.main=function(b,c,d,f,g,l,p){
ig.system=new ig.System(b,d,f,g,l||1);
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
},frame:0,tile:0,loopCount:0,alpha:1,angle:0,init:function(b,c,d,f){
this.sheet=b;
this.pivot={
x:b.width/2,y:b.height/2
};
this.timer=new ig.Timer;
this.frameTime=c;
this.sequence=d;

this.stop=!!f;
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
},addAnim:function(b,c,d,f){
if(!this.animSheet)throw"No animSheet to add the animation "+b+" to.";
c=new ig.Animation(this.animSheet,c,d,f);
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
},getNewVelocity:function(b,c,d,f){
return c?(b+c*ig.system.tick).limit(-f,f):d?(c=d*ig.system.tick,0<b-c?b-c:0>b+c?b+c:0):b.limit(-f,f)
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
var f=
b.pos.x+b.size.x-c.pos.x;
d?(d.vel.x=-d.vel.x*d.bounciness+(b===d?c:b).vel.x,c=ig.game.collisionMap.trace(d.pos.x,d.pos.y,d==b?-f:f,0,d.size.x,d.size.y),d.pos.x=c.pos.x):(d=(b.vel.x-c.vel.x)/2,b.vel.x=-d,c.vel.x=d,d=ig.game.collisionMap.trace(b.pos.x,b.pos.y,-f/2,0,b.size.x,b.size.y),b.pos.x=Math.floor(d.pos.x),b=ig.game.collisionMap.trace(c.pos.x,c.pos.y,f/2,0,c.size.x,c.size.y),c.pos.x=Math.ceil(b.pos.x))
};
ig.Entity.seperateOnYAxis=function(b,c,d){
var f=b.pos.y+b.size.y-c.pos.y;
if(d){
c=b===d?c:b;

d.vel.y=-d.vel.y*d.bounciness+c.vel.y;
var g=0;
d==b&&Math.abs(d.vel.y-c.vel.y)<d.minBounceVelocity&&(d.standing=!0,g=c.vel.x*ig.system.tick);
b=ig.game.collisionMap.trace(d.pos.x,d.pos.y,g,d==b?-f:f,d.size.x,d.size.y);
d.pos.y=b.pos.y;
d.pos.x=b.pos.x
}else ig.game.gravity&&(c.standing||0<b.vel.y)?(d=ig.game.collisionMap.trace(b.pos.x,b.pos.y,0,-(b.pos.y+b.size.y-c.pos.y),b.size.x,b.size.y),b.pos.y=d.pos.y,0<b.bounciness&&b.vel.y>b.minBounceVelocity?b.vel.y*=-b.bounciness:(b.standing=!0,b.vel.y=0)):(d=
(b.vel.y-c.vel.y)/2,b.vel.y=-d,c.vel.y=d,g=c.vel.x*ig.system.tick,d=ig.game.collisionMap.trace(b.pos.x,b.pos.y,g,-f/2,b.size.x,b.size.y),b.pos.y=d.pos.y,b=ig.game.collisionMap.trace(c.pos.x,c.pos.y,0,f/2,c.size.x,c.size.y),c.pos.y=b.pos.y)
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
var d=Math.floor(b/this.tilesize),f=Math.floor(c/this.tilesize);
return 0<=d&&d<this.width&&0<=f&&f<this.height?this.data[f][d]:0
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
for(var l in this.tiledef)l|0>this.lastSlope&&(this.lastSlope=l|0)
},trace:function(b,c,g,l,p,t){
var r={
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:b,y:c
},tile:{
x:0,y:0
}
},v=Math.ceil(Math.max(Math.abs(g),Math.abs(l))/this.tilesize);
if(1<v)for(var C=g/v,j=l/v,n=0;
n<v&&(C||j)&&!(this._traceStep(r,
b,c,C,j,p,t,g,l,n),b=r.pos.x,c=r.pos.y,r.collision.x&&(g=C=0),r.collision.y&&(l=j=0),r.collision.slope);
n++);
else this._traceStep(r,b,c,g,l,p,t,g,l,0);
return r
},_traceStep:function(b,c,g,l,p,t,r,v,C,j){
b.pos.x+=l;
b.pos.y+=p;
var n=0;
if(l){
var u=0<l?t:0,x=0>l?this.tilesize:0,n=Math.max(Math.floor(g/this.tilesize),0),N=Math.min(Math.ceil((g+r)/this.tilesize),this.height);
l=Math.floor((b.pos.x+u)/this.tilesize);
var F=Math.floor((c+u)/this.tilesize);
if(0<j||l==F||0>F||F>=this.width)F=-1;
if(0<=l&&l<this.width)for(var E=
n;
E<N&&!(-1!=F&&(n=this.data[E][F],1<n&&n<=this.lastSlope&&this._checkTileDef(b,n,c,g,v,C,t,r,F,E)));
E++)if(n=this.data[E][l],1==n||n>this.lastSlope||1<n&&this._checkTileDef(b,n,c,g,v,C,t,r,l,E)){
if(1<n&&n<=this.lastSlope&&b.collision.slope)break;
b.collision.x=!0;
b.tile.x=n;
c=b.pos.x=l*this.tilesize-u+x;
v=0;
break
}
}if(p){
u=0<p?r:0;
p=0>p?this.tilesize:0;
n=Math.max(Math.floor(b.pos.x/this.tilesize),0);
x=Math.min(Math.ceil((b.pos.x+t)/this.tilesize),this.width);
E=Math.floor((b.pos.y+u)/this.tilesize);

N=Math.floor((g+u)/this.tilesize);
if(0<j||E==N||0>N||N>=this.height)N=-1;
if(0<=E&&E<this.height)for(l=n;
l<x&&!(-1!=N&&(n=this.data[N][l],1<n&&n<=this.lastSlope&&this._checkTileDef(b,n,c,g,v,C,t,r,l,N)));
l++)if(n=this.data[E][l],1==n||n>this.lastSlope||1<n&&this._checkTileDef(b,n,c,g,v,C,t,r,l,E)){
if(1<n&&n<=this.lastSlope&&b.collision.slope)break;
b.collision.y=!0;
b.tile.y=n;
b.pos.y=E*this.tilesize-u+p;
break
}
}
},_checkTileDef:function(b,c,g,l,p,t,r,v,C,j){
var n=this.tiledef[c];
if(!n)return!1;
c=(n[2]-
n[0])*this.tilesize;
var u=(n[3]-n[1])*this.tilesize,x=n[4];
r=g+p+(0>u?r:0)-(C+n[0])*this.tilesize;
v=l+t+(0<c?v:0)-(j+n[1])*this.tilesize;
if(0<c*v-u*r){
if(0>p*-u+t*c)return x;
C=Math.sqrt(c*c+u*u);
j=u/C;
C=-c/C;
var N=r*j+v*C,n=j*N,N=C*N;
if(n*n+N*N>=p*p+t*t)return x||0.5>c*(v-t)-u*(r-p);
b.pos.x=g+p-n;
b.pos.y=l+t-N;
b.collision.slope={
x:c,y:u,nx:j,ny:C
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
var b=this.width*this.tilesize*ig.system.scale,c=this.height*this.tilesize*ig.system.scale,d=Math.ceil(b/this.chunkSize),f=Math.ceil(c/this.chunkSize);
this.preRenderedChunks=[];
for(var g=0;
g<f;
g++){
this.preRenderedChunks[g]=[];
for(var l=0;
l<d;
l++)this.preRenderedChunks[g][l]=this.preRenderChunk(l,g,l==d-1?b-l*this.chunkSize:this.chunkSize,g==f-1?c-g*this.chunkSize:this.chunkSize)
}
},preRenderChunk:function(b,
c,d,f){
var g=d/this.tilesize/ig.system.scale+1,l=f/this.tilesize/ig.system.scale+1,p=b*this.chunkSize/ig.system.scale%this.tilesize,t=c*this.chunkSize/ig.system.scale%this.tilesize;
b=Math.floor(b*this.chunkSize/this.tilesize/ig.system.scale);
c=Math.floor(c*this.chunkSize/this.tilesize/ig.system.scale);
var r=ig.$new("canvas");
r.width=d;
r.height=f;
d=ig.system.context;
ig.system.context=r.getContext("2d");
for(f=0;
f<g;
f++)for(var v=0;
v<l;
v++)if(f+b<this.width&&v+c<this.height){
var C=this.data[v+c][f+b];

C&&this.tiles.drawTile(f*this.tilesize-p,v*this.tilesize-t,C-1,this.tilesize)
}ig.system.context=d;
return r
},draw:function(){
this.tiles.loaded&&this.enabled&&(this.preRender?this.drawPreRendered():this.drawTiled())
},drawPreRendered:function(){
this.preRenderedChunks||this.preRenderMapToChunks();
var b=ig.system.getDrawPos(this.scroll.x),c=ig.system.getDrawPos(this.scroll.y);
this.repeat&&(b%=this.width*this.tilesize*ig.system.scale,c%=this.height*this.tilesize*ig.system.scale);
var d=Math.max(Math.floor(b/
this.chunkSize),0),f=Math.max(Math.floor(c/this.chunkSize),0),g=Math.ceil((b+ig.system.realWidth)/this.chunkSize),l=Math.ceil((c+ig.system.realHeight)/this.chunkSize),p=this.preRenderedChunks[0].length,t=this.preRenderedChunks.length;
this.repeat||(g=Math.min(g,p),l=Math.min(l,t));
for(var r=0;
f<l;
f++){
for(var v=0,C=d;
C<g;
C++){
var j=this.preRenderedChunks[f%t][C%p],n=-b+C*this.chunkSize-v,u=-c+f*this.chunkSize-r;
ig.system.context.drawImage(j,n,u);
ig.Image.drawCount++;
this.debugChunks&&(ig.system.context.strokeStyle=
"#f0f",ig.system.context.strokeRect(n,u,this.chunkSize,this.chunkSize));
this.repeat&&j.width<this.chunkSize&&n+j.width<ig.system.realWidth&&(v=this.chunkSize-j.width,g++)
}this.repeat&&j.height<this.chunkSize&&u+j.height<ig.system.realHeight&&(r=this.chunkSize-j.height,l++)
}
},drawTiled:function(){
for(var b=0,c=null,d=(this.scroll.x/this.tilesize).toInt(),f=(this.scroll.y/this.tilesize).toInt(),g=this.scroll.x%this.tilesize,l=this.scroll.y%this.tilesize,p=-g-this.tilesize,g=ig.system.width+this.tilesize-
g,t=ig.system.height+this.tilesize-l,r=-1,l=-l-this.tilesize;
l<t;
r++,l+=this.tilesize){
var v=r+f;
if(v>=this.height||0>v){
if(!this.repeat)continue;
v=0<v?v%this.height:(v+1)%this.height+this.height-1
}for(var C=-1,j=p;
j<g;
C++,j+=this.tilesize){
b=C+d;
if(b>=this.width||0>b){
if(!this.repeat)continue;
b=0<b?b%this.width:(b+1)%this.width+this.width-1
}if(b=this.data[v][b])(c=this.anims[b-1])?c.draw(j,l):this.tiles.drawTile(j,l,b-1,this.tilesize)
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
var f=new ig.BackgroundMap(d.tilesize,d.data,d.tilesetName);
f.anims=this.backgroundAnims[d.tilesetName]||{

};
f.repeat=d.repeat;
f.distance=d.distance;
f.foreground=!!d.foreground;
f.preRender=!!d.preRender;
f.name=
d.name;
this.backgroundMaps.push(f)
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
var f=new ig.BackgroundMap(d.tilesize,d.data,d.tilesetName);

f.anims=this.backgroundAnims[d.tilesetName]||{

};
f.repeat=d.repeat;
f.distance=d.distance;
f.foreground=!!d.foreground;
f.preRender=!!d.preRender;
f.name=d.name;
this.backgroundMaps.push(f)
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
var f=this.entities[d];
f instanceof b&&!f._killed&&c.push(f)
}return c
},spawnEntity:function(b,c,d,f){
var g="string"===typeof b?ig.global[b]:b;
if(!g)throw"Can't spawn entity of type "+b;
b=new g(c,d,f||{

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
if(!(d.type==ig.Entity.TYPE.NONE&&d.checkAgainst==ig.Entity.TYPE.NONE&&d.collides==ig.Entity.COLLIDES.NEVER))for(var f=
{

},g=Math.floor(d.pos.y/this.cellSize),l=Math.floor((d.pos.x+d.size.x)/this.cellSize)+1,p=Math.floor((d.pos.y+d.size.y)/this.cellSize)+1,t=Math.floor(d.pos.x/this.cellSize);
t<l;
t++)for(var r=g;
r<p;
r++)if(b[t])if(b[t][r]){
for(var v=b[t][r],C=0;
C<v.length;
C++)d.touches(v[C])&&!f[v[C].id]&&(f[v[C].id]=!0,ig.Entity.checkPair(d,v[C]));
v.push(d)
}else b[t][r]=[d];
else b[t]={

},b[t][r]=[d]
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
var f=b.options[d];
c.addOption(new ig.DebugOption(f.name,f.object,f.property))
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
f=!1;
for(d=1;
d<this.panelMenu.childNodes.length;
d++){
var g=this.panelMenu.childNodes[d];
if(g.textContent>c.label){
this.panelMenu.insertBefore(b,g);
f=!0;
break
}
}f||this.panelMenu.appendChild(b)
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
},_debugDrawLine:function(b,c,d,f,g){
ig.system.context.strokeStyle=b;
ig.system.context.lineWidth=1;
ig.system.context.beginPath();
ig.system.context.moveTo(ig.system.getDrawPos(c-ig.game.screen.x),ig.system.getDrawPos(d-ig.game.screen.y));
ig.system.context.lineTo(ig.system.getDrawPos(f-ig.game.screen.x),ig.system.getDrawPos(g-ig.game.screen.y));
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
var c=this.maps[b],d=new ig.DebugPanel(b,"Layer "+b),f=new ig.$new("strong");
f.textContent=b+": "+c.tiles.path;
d.container.appendChild(f);
d.addOption(new ig.DebugOption("Enabled",c,"enabled"));
d.addOption(new ig.DebugOption("Pre Rendered",c,"preRender"));
d.addOption(new ig.DebugOption("Show Chunks",c,"debugChunks"));
this.generateMiniMap(d,c,b);
this.addPanel(d)
}
}
},generateMiniMap:function(b,c,d){
var f=ig.system.scale,g=ig.$new("canvas"),
l=g.getContext("2d"),p=c.tiles.width*f,t=c.tiles.height*f,r=p/c.tilesize;
l.drawImage(c.tiles.data,0,0,p,t,0,0,r,t/c.tilesize);
l=ig.$new("canvas");
l.width=c.width*f;
l.height=c.height*f;
var v=l.getContext("2d");
ig.game.clearColor&&(v.fillStyle=ig.game.clearColor,v.fillRect(0,0,p,t));
for(t=p=0;
t<c.width;
t++)for(var C=0;
C<c.height;
C++)(p=c.data[C][t])&&v.drawImage(g,Math.floor((p-1)*f%r),Math.floor((p-1)*f/r)*f,f,f,t*f,C*f,f,f);
g=ig.$new("div");
g.className="ig_debug_map_container";
g.style.width=c.width*
f+"px";
g.style.height=c.height*f+"px";
r=ig.$new("div");
r.className="ig_debug_map_screen";
r.style.width=ig.system.width/c.tilesize*f-2+"px";
r.style.height=ig.system.height/c.tilesize*f-2+"px";
this.mapScreens[d]=r;
g.appendChild(l);
g.appendChild(r);
b.container.appendChild(g)
},afterRun:function(){
for(var b=ig.system.scale,c=0;
c<this.maps.length;
c++){
var d=this.maps[c],f=this.mapScreens[c];
if(d&&f){
var g=d.scroll.x/d.tilesize,l=d.scroll.y/d.tilesize;
d.repeat&&(g%=d.width,l%=d.height);
f.style.left=g*b+
"px";
f.style.top=l*b+"px"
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
var f=ig.$new("span");
f.className="ig_debug_legend_color";
f.style.backgroundColor=d;
var g=ig.$new("span");
g.className="ig_debug_legend_number";
g.appendChild(document.createTextNode("0"));
var l=ig.$new("span");
l.className="ig_debug_legend";
l.appendChild(f);
l.appendChild(document.createTextNode(c+" ("));
l.appendChild(g);
l.appendChild(document.createTextNode("ms)"));
this.container.appendChild(l);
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
var f=this.clocks[d];
f.html.textContent=f.avg.toFixed(2);
if(f.color&&0<f.current){
this.ctx.fillStyle=f.color;
var g=f.current*this.msHeight,c=c-g;
this.ctx.fillRect(b,c,1,g);
f.current=0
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
splashDesktop:new ig.Image("media/graphics/splash/desktop/cover.jpg"),splashMobile:new ig.Image("media/graphics/splash/mobile/cover.jpg"),loadingbarbg:new ig.Image("media/graphics/splash/loadingbarbg.png"),loadingbar:new ig.Image("media/graphics/splash/loadingbar.png"),init:function(b,c){
this.parent(b,c);
ig.ua.mobile&&_SETTINGS.Ad.Mobile.Preroll.Enabled&&MobileAdInGamePreroll.Initialize()
},
end:function(){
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
this._drawStatus+=(this.status-this._drawStatus)/5;
ig.system.context.fillStyle="#000";
ig.system.context.fillRect(0,0,ig.system.width,ig.system.height);
var b=ig.system.scale,c,d,f,g;
ig.ua.mobile?(c=319,d=58,f=(ig.system.width-c)/2,g=3*(ig.system.height-d)/4,this.splashMobile.draw(0,0)):(c=319,d=58,f=(ig.system.width-c)/2,g=3*(ig.system.height-d)/4,this.splashDesktop.draw(0,0));
this.loadingbarbg.draw(f*b,g*b);
this.loadingbar.draw(f*
b,g*b,0,0,c*b*this._drawStatus,d*b)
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
ig.Tween=function(b,c,d,f){
var g={

},l={

},p={

},t=0,r=!1,v=!1,C=!1;
this.duration=d;
this.paused=
this.complete=!1;
this.easing=ig.Tween.Easing.Linear.EaseNone;
this.onComplete=!1;
this.loop=this.delay=0;
this.loopCount=-1;
ig.merge(this,f);
this.loopNum=this.loopCount;
this.chain=function(b){
C=b
};
this.initEnd=function(b,c,d){
if("object"!==typeof c[b])d[b]=c[b];
else for(subprop in c[b])d[b]||(d[b]={

}),this.initEnd(subprop,c[b],d[b])
};
this.initStart=function(b,c,d,f){
if("object"!==typeof d[b])"undefined"!==typeof c[b]&&(f[b]=d[b]);
else for(subprop in d[b])f[b]||(f[b]={

}),"undefined"!==typeof c[b]&&this.initStart(subprop,
c[b],d[b],f[b])
};
this.start=function(){
this.paused=this.complete=!1;
this.loopNum=this.loopCount;
t=0;
-1==b.tweens.indexOf(this)&&b.tweens.push(this);
v=!0;
r=new ig.Timer;
for(var d in c)this.initEnd(d,c,l);
for(d in l)this.initStart(d,l,b,g),this.initDelta(d,p,b,l)
};
this.initDelta=function(b,c,d,f){
if("object"!==typeof f[b])c[b]=f[b]-d[b];
else for(subprop in f[b])c[b]||(c[b]={

}),this.initDelta(subprop,c[b],d[b],f[b])
};
this.propUpdate=function(b,c,d,f,g){
if("object"!==typeof d[b])c[b]="undefined"!=typeof d[b]?
d[b]+f[b]*g:c[b];
else for(subprop in d[b])this.propUpdate(subprop,c[b],d[b],f[b],g)
};
this.propSet=function(b,c,d){
if("object"!==typeof c[b])d[b]=c[b];
else for(subprop in c[b])d[b]||(d[b]={

}),this.propSet(subprop,c[b],d[b])
};
this.update=function(){
if(!v)return!1;
if(this.delay){
if(r.delta()<this.delay)return;
this.delay=0;
r.reset()
}if(this.paused||this.complete)return!1;
var c=(r.delta()+t)/this.duration,c=1<c?1:c,d=this.easing(c);
for(property in p)this.propUpdate(property,b,g,p,d);
if(1<=c){
if(0==this.loopNum||
!this.loop){
this.complete=!0;
if(this.onComplete)this.onComplete();
C&&C.start();
return!1
}if(this.loop==ig.Tween.Loop.Revert){
for(property in g)this.propSet(property,g,b);
t=0;
r.reset();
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
for(property in l)this.initDelta(property,p,b,l);
t=0;
r.reset();
-1!=this.loopNum&&this.loopNum--
}
}
};
this.pause=function(){
this.paused=!0;
t+=r.delta()
};
this.resume=function(){
this.paused=
!1;
r.reset()
};
this.stop=function(b){
b&&(this.loop=this.complete=this.paused=!1,t+=d,this.update());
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
var c,d=0.1,f=0.4;
if(0==b)return 0;
if(1==b)return 1;
f||(f=0.3);
!d||1>d?(d=1,c=f/4):c=f/(2*Math.PI)*Math.asin(1/d);
return-(d*Math.pow(2,10*(b-=1))*Math.sin(2*(b-c)*Math.PI/f))
};
ig.Tween.Easing.Elastic.EaseOut=function(b){
var c,d=0.1,f=0.4;
if(0==b)return 0;
if(1==b)return 1;
f||(f=0.3);
!d||1>d?(d=1,c=f/4):c=f/(2*Math.PI)*Math.asin(1/d);
return d*Math.pow(2,-10*b)*Math.sin(2*(b-c)*Math.PI/f)+1
};
ig.Tween.Easing.Elastic.EaseInOut=function(b){
var c,d=0.1,f=0.4;
if(0==b)return 0;
if(1==b)return 1;

f||(f=0.3);
!d||1>d?(d=1,c=f/4):c=f/(2*Math.PI)*Math.asin(1/d);
return 1>(b*=2)?-0.5*d*Math.pow(2,10*(b-=1))*Math.sin(2*(b-c)*Math.PI/f):0.5*d*Math.pow(2,-10*(b-=1))*Math.sin(2*(b-c)*Math.PI/f)+1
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
resources:["media/audio/game/bgm.mp3","media/audio/game/bgm.ogg"],autoplay:"music",spritemap:{
music:{
start:0,end:12,loop:!0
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
d==QUOTA_EXCEEDED_ERR&&console.log("localStorage quota exceeded")
}
},setHighest:function(b,c){
c>this.getFloat(b)&&this.set(b,c)
},remove:function(b){
if(!this.isCapable())return null;
window.localStorage.removeItem(b)
},
clear:function(){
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
"undefined"==typeof wm&&(this.doesClickableLayerExist(b)?(ig.game.showOverlay([b]),$("#"+b).find("[href]").attr("href",c)):this.createClickableOutboundLayer(b,c,"branding/invisible.png",d))
},createClickableOutboundLayer:function(b,
c,d,f){
var g=ig.$new("div");
g.id=b;
document.body.appendChild(g);
$("#"+g.id).css("float","left");
$("#"+g.id).css("position","absolute");
if(ig.ua.mobile){
var l=window.innerHeight/mobileHeight,p=window.innerWidth/mobileWidth;
$("#"+g.id).css("left",this.pos.x*p);
$("#"+g.id).css("top",this.pos.y*l);
$("#"+g.id).css("width",this.size.x*p);
$("#"+g.id).css("height",this.size.y*l)
}else l=w/2-destW/2,p=h/2-destH/2,console.log(l,p),$("#"+g.id).css("left",l+this.pos.x*multiplier),$("#"+g.id).css("top",p+this.pos.y*
multiplier),$("#"+g.id).css("width",this.size.x*multiplier),$("#"+g.id).css("height",this.size.y*multiplier);
f?$("#"+g.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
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
}catch(f){
console.log(f)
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
this.checkClickableLayer(b,_SETTINGS.Branding.Logo.Link,!0);
console.log("branding logo spawed ...")
},doesClickableLayerExist:function(b){
for(k in dynamicClickableEntityDivs)if(k==b)return!0;
return!1
},checkClickableLayer:function(b,
c,d){
"undefined"==typeof wm&&(this.doesClickableLayerExist(b)?(ig.game.showOverlay([b]),$("#"+b).find("[href]").attr("href",c)):this.createClickableOutboundLayer(b,c,"branding/invisible.png",d))
},createClickableOutboundLayer:function(b,c,d,f){
var g=ig.$new("div");
g.id=b;
document.body.appendChild(g);
$("#"+g.id).css("float","left");
$("#"+g.id).css("position","absolute");
if(ig.ua.mobile){
var l=window.innerHeight/mobileHeight,p=window.innerWidth/mobileWidth;
$("#"+g.id).css("left",this.pos.x*p);
$("#"+
g.id).css("top",this.pos.y*l);
$("#"+g.id).css("width",this.size.x*p);
$("#"+g.id).css("height",this.size.y*l)
}else l=w/2-destW/2,p=h/2-destH/2,console.log(l,p),$("#"+g.id).css("left",l+this.pos.x*multiplier),$("#"+g.id).css("top",p+this.pos.y*multiplier),$("#"+g.id).css("width",this.size.x*multiplier),$("#"+g.id).css("height",this.size.y*multiplier);
f?$("#"+g.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>"):$("#"+g.id).html("<a href='"+c+"'><img style='width:100%;
height:100%' src='"+
d+"'></a>");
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
gravityFactor:0,logo:new ig.AnimationSheet("media/graphics/game/mobile/menu/more-games-button.png",268,76),size:{
x:268,y:76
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
},checkClickableLayer:function(b,c,d){
"undefined"==typeof wm&&(this.doesClickableLayerExist(b)?(ig.game.showOverlay([b]),$("#"+b).find("[href]").attr("href",c)):this.createClickableOutboundLayer(b,
c,"media/graphics/misc/invisible.png",d))
},createClickableOutboundLayer:function(b,c,d,f){
var g=ig.$new("div");
g.id=b;
document.body.appendChild(g);
$("#"+g.id).css("float","left");
$("#"+g.id).css("position","absolute");
if(ig.ua.mobile){
var l=window.innerHeight/mobileHeight,p=window.innerWidth/mobileWidth;
$("#"+g.id).css("left",this.pos.x*p);
$("#"+g.id).css("top",this.pos.y*l);
$("#"+g.id).css("width",this.size.x*p);
$("#"+g.id).css("height",this.size.y*l)
}else l=document.getElementById("game").offsetLeft,
p=document.getElementById("game").offsetTop,$("#"+g.id).css("left",l+this.pos.x*multiplier),$("#"+g.id).css("top",p+this.pos.y*multiplier),$("#"+g.id).css("width",this.size.x*multiplier),$("#"+g.id).css("height",this.size.y*multiplier);
f?$("#"+g.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>"):$("#"+g.id).html("<a href='"+c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>");
dynamicClickableEntityDivs[b]={

};
dynamicClickableEntityDivs[b].width=
this.size.x*multiplier;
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
this.initTimer=new ig.Timer(0.1);
try{
ig.game.openingSound.play()
}catch(b){
console.log(b)
}
},
update:function(){
this.parent();
this.updateOriginalShieldOpening()
},draw:function(){
this.parent();
ig.global.wm||(this.nextLevelTimer&&0>this.nextLevelTimer.delta()&&(ig.system.context.globalAlpha=-this.nextLevelTimer.delta()),this.drawOriginalShieldOpening())
},updateOriginalShieldOpening:function(){
this.initTimer&&0<this.initTimer.delta()&&(this.initTimer=null,this.sheildTimer=new ig.Timer(0.05));
this.sheildTimer&&0<this.sheildTimer.delta()&&(3>this.shieldAnim?(this.shieldAnim++,this.sheildTimer.reset()):
(this.sheildTimer=null,this.moveTimer=new ig.Timer(0.0010),this.mIconTimer=new ig.Timer(0.05),this.titleTimer=new ig.Timer(0.15)));
this.moveTimer&&0<this.moveTimer.delta()&&(this.move+=0.3,this.moveTimer.reset());
this.mIconTimer&&0<this.mIconTimer.delta()&&(12>this.mIconAnim?(this.mIconAnim++,this.moveTimer.reset()):this.mIconTimer=null);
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
for(var f=0,g=1;
48>=g;
g+=1)b.lineTo(0+800*Math.cos(2*g*Math.PI/48),0+800*Math.sin(2*g*Math.PI/48)),f++,2==f&&(f=0,b.lineTo(0,0));
b.translate(-c,-d);
c=
b.createRadialGradient(c,d,100,c,d,250);
c.addColorStop(0,"rgba(255,255,255,0.1)");
c.addColorStop(1,"rgba(0,0,0,0)");
b.fillStyle=c;
b.fill();
b.restore()
}this.shieldImage.drawTile(ig.system.width/2-91,0-(768-ig.system.height)/2,this.shieldAnim,182,768);
this.moveTimer&&(this.mIconImage.drawTile(ig.system.width/2-96,ig.system.height/2-70,this.mIconAnim,166,160),this.titleImage.drawTile(ig.system.width/2-204,ig.system.height/2+100,this.titleAnim,409,76));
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
this.initTimer=new ig.Timer(0.1);
try{
ig.game.kittyopeningSound.play()
}catch(b){
console.log(b)
}
},update:function(){
this.parent();
this.updateKittyOpening()
},draw:function(){
this.parent();

ig.global.wm||(this.nextLevelTimer&&0>this.nextLevelTimer.delta()&&(ig.system.context.globalAlpha=-this.nextLevelTimer.delta()),this.drawKittyOpening())
},updateKittyOpening:function(){
this.initTimer&&0<this.initTimer.delta()&&(this.initTimer=null,this.kittyTimer=new ig.Timer(0.15));
this.kittyTimer&&0<this.kittyTimer.delta()&&(7>this.kittyAnim?(this.kittyAnim++,this.kittyTimer.reset()):(this.kittyTimer=null,this.nextLevelTimer=new ig.Timer(2)));
this.nextLevelTimer&&0<this.nextLevelTimer.delta()&&(this.nextLevelTimer=
null,ig.game.director.nextLevel(),ig.system.context.globalAlpha=1)
},drawKittyOpening:function(){
var b=ig.system.context.createLinearGradient(0,0,0,ig.system.height);
b.addColorStop(0,"#ffed94");
b.addColorStop(1,"#ffcd85");
ig.system.context.fillStyle=b;
ig.system.context.fillRect(0,0,ig.system.width,ig.system.height);
this.kittyImage.drawTile(ig.system.width/2-this.kittyImage.width/8,ig.system.height/2-this.kittyImage.height/4,this.kittyAnim,218,325);
this.kittyTitleImage.drawTile(ig.system.width/2-this.kittyTitleImage.width/
2,ig.system.height/2+this.kittyImage.height/4+10,this.kittyAnim,380,37);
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
"undefined"==typeof wm&&(this.doesClickableLayerExist(b)?(ig.game.showOverlay([b]),$("#"+b).find("[href]").attr("href",c)):this.createClickableOutboundLayer(b,c,"media/misc/invisible.png",d))
},createClickableOutboundLayer:function(b,c,d,f){
var g=ig.$new("div");
g.id=b;
document.body.appendChild(g);
$("#"+g.id).css("float","left");
$("#"+g.id).css("width",this.size.x*multiplier);
$("#"+g.id).css("height",this.size.y*multiplier);
$("#"+g.id).css("position","absolute");
var l=w/2-destW/2,p=h/2-destH/2;

w==mobileWidth?($("#"+g.id).css("left",this.pos.x),$("#"+g.id).css("top",this.pos.y)):($("#"+g.id).css("left",l+this.pos.x*multiplier),$("#"+g.id).css("top",p+this.pos.y*multiplier));
f?$("#"+g.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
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
type:"EntityOpeningKitty",x:204,y:144
}],layer:[]
}
});
ig.baked=!0;

ig.module("game.entities.menu-startbutton").requires("impact.entity").defines(function(){
EntityMenuStartbutton=ig.Entity.extend({
size:{
x:121,y:76
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/game/mobile/menu/play-button.png",121,76),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0])
},ready:function(){

},clicked:function(){
try{
ig.game.buttonSound.play()
}catch(b){
console.log(b)
}for(key in dynamicClickableEntityDivs)ig.game.hideOverlay([key]);
ig.game.director.loadLevel(2);

_SETTINGS.API.Enabled&&_SETTINGS.API.Log.Events.InitializeGame&&(console.log("Log events initialize game enabled"),this.API_LOG_EVENTS_INIT_GAME)
}
})
});
ig.baked=!0;

ig.module("game.entities.menu-soundswitch").requires("impact.entity").defines(function(){
EntityMenuSoundswitch=ig.Entity.extend({
size:{
x:49,y:48
},type:ig.Entity.TYPE.B,mute:!1,animSheet:new ig.AnimationSheet("media/graphics/game/mobile/menu/sound-on.png",49,48),animOff:new ig.AnimationSheet("media/graphics/game/mobile/menu/sound-off.png",49,48),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
"undefined"==typeof wm&&Howler._muted&&(this.currentAnim=new ig.Animation(this.animOff,
1,[0]))
},clicked:function(){
try{
ig.game.buttonSound.play()
}catch(b){
console.log(b)
}ig.game.playerMuted?(ig.game.playerMuted=!1,ig.game.unmute(),console.log("ig.game.unmute"),ig.Sound.enabled=!0,this.currentAnim=new ig.Animation(this.animSheet,1,[0])):(ig.game.playerMuted=!0,ig.game.mute(),console.log("ig.game.mute"),ig.Sound.enabled=!1,this.currentAnim=new ig.Animation(this.animOff,1,[0]))
}
})
});
ig.baked=!0;

ig.module("game.levels.menu-mobile").requires("impact.image","game.entities.branding-logo-placeholder","game.entities.menu-startbutton","game.entities.menu-soundswitch","game.entities.button-more-games","game.entities.pointer-selector").defines(function(){
LevelMenuMobile={
entities:[{
type:"EntityBrandingLogoPlaceholder",x:216,y:548,settings:{
div_layer_name:"layer_mainmenu",centralize:"true"
}
},{
type:"EntityMenuStartbutton",x:184,y:352
},{
type:"EntityMenuSoundswitch",x:424,y:8
},{
type:"EntityButtonMoreGames",
x:112,y:448,settings:{
div_layer_name:"layer_moregames_mainmenu"
}
},{
type:"EntityPointerSelector",x:28,y:40
}],layer:[{
name:"background",width:30,height:40,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/mobile/menu/menu-bg.png",repeat:!1,preRender:!0,distance:"1",tilesize:16,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],[31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60],[61,62,63,64,65,
66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90],[91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150],[151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180],[181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,
198,199,200,201,202,203,204,205,206,207,208,209,210],[211,212,213,214,215,216,217,218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,267,268,269,270],[271,272,273,274,275,276,277,278,279,280,281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300],[301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320,321,
322,323,324,325,326,327,328,329,330],[331,332,333,334,335,336,337,338,339,340,341,342,343,344,345,346,347,348,349,350,351,352,353,354,355,356,357,358,359,360],[361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384,385,386,387,388,389,390],[391,392,393,394,395,396,397,398,399,400,401,402,403,404,405,406,407,408,409,410,411,412,413,414,415,416,417,418,419,420],[421,422,423,424,425,426,427,428,429,430,431,432,433,434,435,436,437,438,439,440,441,442,443,444,445,
446,447,448,449,450],[451,452,453,454,455,456,457,458,459,460,461,462,463,464,465,466,467,468,469,470,471,472,473,474,475,476,477,478,479,480],[481,482,483,484,485,486,487,488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,507,508,509,510],[511,512,513,514,515,516,517,518,519,520,521,522,523,524,525,526,527,528,529,530,531,532,533,534,535,536,537,538,539,540],[541,542,543,544,545,546,547,548,549,550,551,552,553,554,555,556,557,558,559,560,561,562,563,564,565,566,567,568,569,
570],[571,572,573,574,575,576,577,578,579,580,581,582,583,584,585,586,587,588,589,590,591,592,593,594,595,596,597,598,599,600],[601,602,603,604,605,606,607,608,609,610,611,612,613,614,615,616,617,618,619,620,621,622,623,624,625,626,627,628,629,630],[631,632,633,634,635,636,637,638,639,640,641,642,643,644,645,646,647,648,649,650,651,652,653,654,655,656,657,658,659,660],[661,662,663,664,665,666,667,668,669,670,671,672,673,674,675,676,677,678,679,680,681,682,683,684,685,686,687,688,689,690],[691,692,
693,694,695,696,697,698,699,700,701,702,703,704,705,706,707,708,709,710,711,712,713,714,715,716,717,718,719,720],[721,722,723,724,725,726,727,728,729,730,731,732,733,734,735,736,737,738,739,740,741,742,743,744,745,746,747,748,749,750],[751,752,753,754,755,756,757,758,759,760,761,762,763,764,765,766,767,768,769,770,771,772,773,774,775,776,777,778,779,780],[781,782,783,784,785,786,787,788,789,790,791,792,793,794,795,796,797,798,799,800,801,802,803,804,805,806,807,808,809,810],[811,812,813,814,815,816,
817,818,819,820,821,822,823,824,825,826,827,828,829,830,831,832,833,834,835,836,837,838,839,840],[841,842,843,844,845,846,847,848,849,850,851,852,853,854,855,856,857,858,859,860,861,862,863,864,865,866,867,868,869,870],[871,872,873,874,875,876,877,878,879,880,881,882,883,884,885,886,887,888,889,890,891,892,893,894,895,896,897,898,899,900],[901,902,903,904,905,906,907,908,909,910,911,912,913,914,915,916,917,918,919,920,921,922,923,924,925,926,927,928,929,930],[931,932,933,934,935,936,937,938,939,940,
941,942,943,944,945,946,947,948,949,950,951,952,953,954,955,956,957,958,959,960],[961,962,963,964,965,966,967,968,969,970,971,972,973,974,975,976,977,978,979,980,981,982,983,984,985,986,987,988,989,990],[991,992,993,994,995,996,997,998,999,1E3,1001,1002,1003,1004,1005,1006,1007,1008,1009,1010,1011,1012,1013,1014,1015,1016,1017,1018,1019,1020],[1021,1022,1023,1024,1025,1026,1027,1028,1029,1030,1031,1032,1033,1034,1035,1036,1037,1038,1039,1040,1041,1042,1043,1044,1045,1046,1047,1048,1049,1050],[1051,
1052,1053,1054,1055,1056,1057,1058,1059,1060,1061,1062,1063,1064,1065,1066,1067,1068,1069,1070,1071,1072,1073,1074,1075,1076,1077,1078,1079,1080],[1081,1082,1083,1084,1085,1086,1087,1088,1089,1090,1091,1092,1093,1094,1095,1096,1097,1098,1099,1100,1101,1102,1103,1104,1105,1106,1107,1108,1109,1110],[1111,1112,1113,1114,1115,1116,1117,1118,1119,1120,1121,1122,1123,1124,1125,1126,1127,1128,1129,1130,1131,1132,1133,1134,1135,1136,1137,1138,1139,1140],[1141,1142,1143,1144,1145,1146,1147,1148,1149,1150,
1151,1152,1153,1154,1155,1156,1157,1158,1159,1160,1161,1162,1163,1164,1165,1166,1167,1168,1169,1170],[1171,1172,1173,1174,1175,1176,1177,1178,1179,1180,1181,1182,1183,1184,1185,1186,1187,1188,1189,1190,1191,1192,1193,1194,1195,1196,1197,1198,1199,1200]]
}]
};
LevelMenuMobileResources=[new ig.Image("media/graphics/game/mobile/menu/menu-bg.png")]
});
ig.baked=!0;

ig.module("game.entities.ingame-blackkey").requires("impact.entity").defines(function(){
EntityIngameBlackkey=ig.Entity.extend({
size:{
x:17,y:18
},offset:{
x:10,y:10
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/game/mobile/ingame/black-keys.png",37,38),val:"",locked:!1,zIndex:110,placeholder:null,sourceWhiteKey:null,init:function(b,c,d){
this.parent(b+this.offset.x,c+this.offset.y,d);
this.setValue("")
},clicked:function(){
try{
ig.game.buttonSound.play()
}catch(b){
console.log(b)
}this.clearKey()
},
setValue:function(b,c){
null!=c&&(this.sourceWhiteKey=c);
var d=36,f="",f=b.toString();
if(null!=f)switch(1<f.length&&(f=f.charAt(0)),f.toLowerCase()){
case "0":d=0;
break;
case "1":d=1;
break;
case "2":d=2;
break;
case "3":d=3;
break;
case "4":d=4;
break;
case "5":d=5;
break;
case "6":d=6;
break;
case "7":d=7;
break;
case "8":d=8;
break;
case "9":d=9;
break;
case "a":d=10;
break;
case "b":d=11;
break;
case "c":d=12;
break;
case "d":d=13;
break;
case "e":d=14;
break;
case "f":d=15;
break;
case "g":d=16;
break;
case "h":d=17;
break;
case "i":d=
18;
break;
case "j":d=19;
break;
case "k":d=20;
break;
case "l":d=21;
break;
case "m":d=22;
break;
case "n":d=23;
break;
case "o":d=24;
break;
case "p":d=25;
break;
case "q":d=26;
break;
case "r":d=27;
break;
case "s":d=28;
break;
case "t":d=29;
break;
case "u":d=30;
break;
case "v":d=31;
break;
case "w":d=32;
break;
case "x":d=33;
break;
case "y":d=34;
break;
case "z":d=35;
break;
case "":d=36
}this.val=f;
this.currentAnim=new ig.Animation(this.animSheet,1,[d])
},clearKey:function(){
!this.locked&&""!=this.val&&(this.setValue(""),null!=
this.sourceWhiteKey&&(this.sourceWhiteKey.show(),this.sourceWhiteKey=null))
},lock:function(){
this.locked=!0
},unlock:function(){
this.locked=!1
}
})
});
ig.baked=!0;

ig.module("game.entities.ingame-blackkey-placeholder").requires("impact.entity","game.entities.ingame-blackkey").defines(function(){
EntityIngameBlackkeyPlaceholder=ig.Entity.extend({
size:{
x:466,y:80
},type:ig.Entity.TYPE.B,animSheet:null,maxRows:12,maxCols:2,keyWidth:37,keyHeight:38,marginX:2,marginY:4,icon:{
categoryId:-1,id:-1,answer:""
},keys:[],game:null,init:function(b,c,d){
this.parent(b,c,d)
},clicked:function(){

},setIcon:function(b,c,d){
this.icon.categoryID=b;
this.icon.id=c;
this.icon.answer=d;

d=d.split(" ").join("");
this.generateKeys(d)
},generateKeys:function(b){
b=b.toString();
for(var c=0;
c<this.keys.length;
c++)ig.game.removeEntity(this.keys[c]);
this.keys=[];
if(0!=this.maxRows){
var d=b.length,f=Math.ceil(d/this.maxRows),g=[],l=[],l=b.split(" "),p=[];
if(1<l.length){
g.push(this.maxRows);
for(var d=l.shift(),t=d.length,c=0;
c<d.length;
c++)p.push(d[c]);
for(;
0<l.length;
){
b=l.shift();
t+=b.length+1;
if(t<=this.maxRows)g[g.length-1]=t,p.push(" ");
else if(b.length>this.maxRows){
c=this.maxRows-(t-
b.length);
g[g.length-1]=this.maxRows;
c=b.length-c;
d=c/this.maxRows;
t=c%this.maxRows;
for(c=0;
c<d;
c++)g.push(this.maxRows);
g.push(t)
}else g[g.length-1]=t-b.length-1,g.push(b.length),t=b.length;
for(c=0;
c<b.length;
c++)p.push(b[c])
}
}else{
for(l=0;
l<f;
l++)t=this.maxRows,l>=f-1&&(t=d-(f-1)*this.maxRows),g.push(t);
for(c=0;
c<b.length;
c++)p.push(b[c])
}d=this.pos.x+this.offset.x+this.size.x/2;
b=this.pos.y+this.offset.y+this.size.y/2;
for(l=0;
l<f;
l++){
var t=g[l],f=g.length,r=t*this.keyWidth;
0<t&&(r=t*this.keyWidth+
(t-1)*this.marginX);
var v=f*this.keyHeight;
0<f&&(v=f*this.keyHeight+(f-1)*this.marginY);
for(c=0;
c<t;
c++){
var C=d-r/2+c*(this.keyWidth+this.marginX),j=b-v/2+l*(this.keyHeight+this.marginY);
if(" "!=p.shift()){
var n=ig.game.spawnEntity(EntityIngameBlackkey,C,j);
this.keys.push(n)
}n.placeholder=this
}
}ig.game.sortEntities()
}
},copyValue:function(b){
if(!1==b instanceof EntityIngameWhitekey)return!1;
for(var c=0;
c<this.keys.length;
c++)if(""==this.keys[c].val)return this.keys[c].setValue(b.val,b),this.verifyValues(),
!0;
return!1
},getValues:function(){
for(var b="",c=0;
c<this.keys.length;
c++)if(""!=this.keys[c].val)b+=this.keys[c].val;
else break;
return b
},clearValues:function(){
for(var b=0;
b<this.keys.length;
b++)this.keys[b].setValue(" ")
},verifyValues:function(){
if(null!=this.game){
this.verifyWordSpacing();
for(var b=0,c=0;
c<this.keys.length;
c++)""!=this.keys[c].val&&(b+=1);
c=this.icon.answer.split(" ").join("");
b>=c.length&&(c==this.getValues()?this.game.solveIcon():this.game.showFailResults())
}
},fillLetter:function(){
for(var b=
this.icon.answer.split(" ").join(""),c=[],d=0;
d<this.keys.length;
d++)!this.keys[d].locked&&""==this.keys[d].val&&c.push({
key:this.keys[d],answer:b[d]
});
if(0<c.length){
d=c.random();
b=d.key;
b.setValue(d.answer);
b.lock();
c=this.game.whiteKeysPh.keys;
for(d=0;
d<c.length;
d++)if(!c[d].hidden&&c[d].val==b.val){
c[d].hide();
break
}this.verifyValues();
return!0
}return!1
},verifyWordSpacing:function(){
var b=[],b=this.icon.answer.split(" ");
if(!(1>=b.length)){
for(var c=[],c=b.join(""),c=c.split(""),d=0,f=0,g=0,l=
0;
l<b.length-1;
l++){
for(var p=!1,t=0;
t<b[l].length;
t++){
var r=d+t;
if(b[l][t]!=this.keys[r].val){
p=!0;
break
}
}if(!1==p){
c.splice(f+b[l].length,0," ");
f+=b[l].length+1;
g+=1;
for(t=0;
t<b[l].length;
t++)r=d+t,this.keys[r].lock()
}d+=b[l].length
}if(!(0>=g)){
b=[];
for(l=0;
l<this.keys.length;
l++)b.push({
val:this.keys[l].val,locked:this.keys[l].locked
});
this.generateKeys(c.join(""));
if(b.length==this.keys.length)for(l=0;
l<this.keys.length;
l++)this.keys[l].setValue(b[l].val),b[l].locked&&this.keys[l].lock()
}
}
}
})
});

ig.baked=!0;

ig.module("game.entities.ingame-scorecard").requires("impact.entity").defines(function(){
EntityIngameScorecard=ig.Entity.extend({
size:{
x:47,y:49
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/game/mobile/ingame/scorecard.png",47,49),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0])
},draw:function(){
this.parent();
if("undefined"==typeof wm&&null!=ig.game.playerStats.score){
ig.system.context.font="20px Arial";
ig.system.context.fillStyle="#FFFFFF";
var b=ig.system.context.measureText(ig.game.playerStats.score.toString()).width;

ig.system.context.fillText(ig.game.playerStats.score,this.pos.x-1+(this.size.x-b)/2,this.pos.y+30)
}
},clicked:function(){

}
})
});
ig.baked=!0;

ig.module("game.entities.ingame-discardletterbutton").requires("impact.entity").defines(function(){
EntityIngameDiscardletterbutton=ig.Entity.extend({
size:{
x:85,y:78
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/game/mobile/ingame/discardletter-button.png",85,78),disabledOverlay:new ig.Image("media/graphics/game/mobile/ingame/discardletter-off-button.png"),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0])
},draw:function(){
this.parent();
if("undefined"==typeof wm)if(null!=
ig.game.playerStats.discardletter&&0<ig.game.playerStats.discardletter){
ig.system.context.font="20px Arial";
ig.system.context.fillStyle="#FFFFFF";
var b=ig.system.context.measureText(ig.game.playerStats.discardletter.toString()).width;
ig.system.context.fillText(ig.game.playerStats.discardletter,this.pos.x-1+(this.size.x-b)/2,this.pos.y+59)
}else this.disabledOverlay.draw(this.pos.x,this.pos.y)
},clicked:function(){
try{
ig.game.buttonSound.play()
}catch(b){
console.log(b)
}if(0<ig.game.playerStats.discardletter){
var c=
ig.game.getEntitiesByType(EntityIngameWhitekeyPlaceholder)[0];
null!=c&&c.discardKey()&&(ig.game.playerStats.discardletter-=1,ig.game.savePlayerStats())
}
}
})
});
ig.baked=!0;
ig.module("game.entities.ingame-backbutton").requires("impact.entity").defines(function(){
EntityIngameBackbutton=ig.Entity.extend({
size:{
x:79,y:48
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/game/mobile/ingame/back-button.png",79,48),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0])
},clicked:function(){
try{
ig.game.buttonSound.play()
}catch(b){
console.log(b)
}ig.game.director.loadLevel(1)
}
})
});

ig.baked=!0;

ig.module("game.entities.ingame-whitekey").requires("impact.entity").defines(function(){
EntityIngameWhitekey=ig.Entity.extend({
size:{
x:32,y:37
},offset:{
x:10,y:10
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/game/mobile/ingame/white-keys.png",52,57),val:" ",locked:!1,hidden:!1,zIndex:110,placeholder:null,init:function(b,c,d){
this.parent(b+this.offset.x,c+this.offset.y,d);
this.setKey(" ")
},draw:function(){
this.hidden||this.parent()
},clicked:function(){
if(!this.hidden){
try{
ig.game.buttonSound.play()
}catch(b){
console.log(b)
}if(null!=this.placeholder&&
null!=this.placeholder.game){
var c=this.placeholder.game.blackKeysPh;
null!=c&&c.copyValue(this)&&this.hide()
}
}
},setKey:function(b){
var c=-1,d=" ",d=b.toString();
if(null!=d)switch(1<d.length&&(d=d.charAt(0)),d.toLowerCase()){
case "0":c=0;
break;
case "1":c=1;
break;
case "2":c=2;
break;
case "3":c=3;
break;
case "4":c=4;
break;
case "5":c=5;
break;
case "6":c=6;
break;
case "7":c=7;
break;
case "8":c=8;
break;
case "9":c=9;
break;
case "a":c=10;
break;
case "b":c=11;
break;
case "c":c=12;
break;
case "d":c=13;
break;
case "e":c=
14;
break;
case "f":c=15;
break;
case "g":c=16;
break;
case "h":c=17;
break;
case "i":c=18;
break;
case "j":c=19;
break;
case "k":c=20;
break;
case "l":c=21;
break;
case "m":c=22;
break;
case "n":c=23;
break;
case "o":c=24;
break;
case "p":c=25;
break;
case "q":c=26;
break;
case "r":c=27;
break;
case "s":c=28;
break;
case "t":c=29;
break;
case "u":c=30;
break;
case "v":c=31;
break;
case "w":c=32;
break;
case "x":c=33;
break;
case "y":c=34;
break;
case "z":c=35
}0<=c&&(this.val=d,this.currentAnim=new ig.Animation(this.animSheet,1,[c]))
},hide:function(){
this.hidden=
!0
},show:function(){
this.hidden=!1
}
})
});
ig.baked=!0;

ig.module("game.entities.ingame-whitekey-placeholder").requires("impact.entity","game.entities.ingame-whitekey").defines(function(){
EntityIngameWhitekeyPlaceholder=ig.Entity.extend({
size:{
x:444,y:118
},type:ig.Entity.TYPE.B,animSheet:null,maxRows:8,maxCols:2,keyWidth:52,keyHeight:57,marginX:4,marginY:4,keys:[],answer:"",game:null,init:function(b,c,d){
this.parent(b,c,d)
},clicked:function(){

},setAnswer:function(b){
this.answer=b;
for(var c=0;
c<this.keys.length;
c++)ig.game.removeEntity(this.keys[c]);
this.keys=
[];
b=b.split(" ").join("");
var d=this.maxRows*this.maxCols,f=Math.ceil(d/this.maxRows),c="abcdefghijklmnopqrstuvxyz".split("");
for(b=b.split("");
b.length<d;
)b.push(c.random());
for(var g=this.pos.x+this.offset.x+this.size.x/2,l=0;
l<f;
l++){
var p=this.maxRows;
l>=f-1&&(p=d-(f-1)*this.maxRows);
var t=p*this.keyWidth;
0<p&&(t=p*this.keyWidth+(p-1)*this.marginX);
for(c=0;
c<p;
c++){
var r=ig.game.spawnEntity(EntityIngameWhitekey,g-t/2+c*(this.keyWidth+this.marginX),this.pos.y+this.offset.y+l*(this.keyHeight+this.marginY));

this.keys.push(r);
r.placeholder=this;
var v=b.random();
r.setKey(v);
b=this.arrayErase(b,v)
}
}ig.game.sortEntities()
},arrayErase:function(b,c){
for(var d=b.length;
d--;
)if(b[d]===c){
b.splice(d,1);
break
}return b
},discardKey:function(){
for(var b=[],c=0;
c<this.keys.length;
c++)!this.keys[c].hidden&&0>this.answer.indexOf(this.keys[c].val)&&b.push(this.keys[c]);
return 0<b.length?(b.random().hide(),!0):!1
}
})
});
ig.baked=!0;

ig.module("game.entities.ingame-fillletterbutton").requires("impact.entity").defines(function(){
EntityIngameFillletterbutton=ig.Entity.extend({
size:{
x:85,y:78
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/game/mobile/ingame/fillletter-button.png",85,78),disabledOverlay:new ig.Image("media/graphics/game/mobile/ingame/fillletter-off-button.png"),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0])
},draw:function(){
this.parent();
if("undefined"==typeof wm)if(null!=
ig.game.playerStats.fillletter&&0<ig.game.playerStats.fillletter){
ig.system.context.font="20px Arial";
ig.system.context.fillStyle="#FFFFFF";
var b=ig.system.context.measureText(ig.game.playerStats.fillletter.toString()).width;
ig.system.context.fillText(ig.game.playerStats.fillletter,this.pos.x-1+(this.size.x-b)/2,this.pos.y+59)
}else this.disabledOverlay.draw(this.pos.x,this.pos.y)
},clicked:function(){
try{
ig.game.buttonSound.play()
}catch(b){
console.log(b)
}if(0<ig.game.playerStats.fillletter){
var c=
ig.game.getEntitiesByType(EntityIngameBlackkeyPlaceholder)[0];
null!=c&&c.fillLetter()&&(ig.game.playerStats.fillletter-=1,ig.game.savePlayerStats())
}
}
})
});
ig.baked=!0;

ig.module("game.entities.ingame-image-placeholder").requires("impact.entity").defines(function(){
EntityIngameImagePlaceholder=ig.Entity.extend({
size:{
x:256,y:256
},type:ig.Entity.TYPE.B,zIndex:101,animSheet:null,background:new ig.Image("media/graphics/game/mobile/ingame/image-box.png"),maxCategoryId:5,maxId:9,icons:[new ig.AnimationSheet("media/graphics/game/mobile/icons/brand.png",256,256),new ig.AnimationSheet("media/graphics/game/mobile/icons/character.png",256,256),new ig.AnimationSheet("media/graphics/game/mobile/icons/city.png",
256,256),new ig.AnimationSheet("media/graphics/game/mobile/icons/country.png",256,256),new ig.AnimationSheet("media/graphics/game/mobile/icons/famouspeople.png",256,256),new ig.AnimationSheet("media/graphics/game/mobile/icons/tvmovies.png",256,256)],answers:["dolby;
tommy hilfiger;
honda;
sony ericsson;
youtube;
whatsapp;
pacman;
mastercard;
kodak;
facebook".split(";
"),"casper;
garfield;
green lantern;
spiderman;
mickey mouse;
spongebob;
captain america;
winnie the pooh;
pikachu;
hercules".split(";
"),"las vegas;
los angeles;
paris;
sydney;
rome;
pisa;
miami;
mecca;
cairo;
london".split(";
"),
"australia germany china netherlands mexico france japan italy indonesia egypt".split(" "),"armstrong;
katy perry;
david beckham;
cleopatra;
eddie murphy;
einstein;
zuckerberg;
charlie chaplin;
will smith;
steve jobs".split(";
"),"lion king;
smallville;
kungfu panda;
pocahontas;
transformers;
ironman;
monsters inc;
xmen;
shrek;
ninja turtles".split(";
")],solved:!1,selectedIcon:null,blackKeysPh:null,whiteKeysPh:null,banner:null,init:function(b,c,d){
this.parent(b,c,d)
},ready:function(){
this.blackKeysPh=ig.game.getEntitiesByType(EntityIngameBlackkeyPlaceholder)[0];

this.whiteKeysPh=ig.game.getEntitiesByType(EntityIngameWhitekeyPlaceholder)[0];
this.banner=ig.game.getEntitiesByType(EntityIngameCategorybanner)[0];
null!=this.blackKeysPh&&(this.blackKeysPh.game=this);
null!=this.whiteKeysPh&&(this.whiteKeysPh.game=this);
this.generateIcon()
},draw:function(){
"undefined"==typeof wm&&this.background.draw(this.pos.x-10,this.pos.y-8);
this.parent()
},clicked:function(){

},generateIcon:function(){
for(var b=0,c=0,c=[],b=0;
b<=this.maxCategoryId;
b++)for(var d=0;
d<=this.maxId;
d++)if(0<
ig.game.playerStats.completed.length){
for(var f=!1,g=0;
g<ig.game.playerStats.completed.length;
g++){
var l=ig.game.playerStats.completed[g];
if(l.categoryId==b&&l.id==d){
f=!0;
break
}
}f||c.push({
categoryId:b,id:d
})
}else c.push({
categoryId:b,id:d
});
0<c.length?(d=Math.floor(Math.random()*c.length),b=c[d].categoryId,c=c[d].id,this.selectedIcon={
categoryId:b,id:c
},this.currentAnim=new ig.Animation(this.icons[b],1,[c]),null!=this.banner&&this.banner.setCategoryId(b),null!=this.blackKeysPh&&this.blackKeysPh.setIcon(b,
c,this.answers[b][c]),null!=this.whiteKeysPh&&this.whiteKeysPh.setAnswer(this.answers[b][c])):(ig.game.resetPlayerStats(),ig.game.savePlayerStats(),ig.game.director.loadLevel(1),ig.game.endGame())
},solveIcon:function(){
this.solved||(this.solved=!0,ig.game.playerStats.score+=1,ig.game.playerStats.discardletter+=1,ig.game.playerStats.fillletter+=1,ig.game.playerStats.completed.push({
categoryId:this.selectedIcon.categoryId,id:this.selectedIcon.id
}),ig.game.savePlayerStats(),this.showResults())
},cleanKeys:function(){
for(var b=
0;
b<this.blackKeysPh.keys.length;
b++){
var c=this.blackKeysPh.keys[b];
c.locked||c.clearKey()
}
},showResults:function(){
var b=ig.game.getEntitiesByType(EntityResultsWindow)[0];
if(null!=b){
b.pos.x=0;
b.pos.y=0;
try{
ig.game.correctSound.play()
}catch(c){
console.log(c)
}
}
},hideResults:function(){
var b=ig.game.getEntitiesByType(EntityResultsWindow)[0];
null!=b&&(b.pos.y=ig.system.height+1)
},showFailResults:function(){
var b=ig.game.getEntitiesByType(EntityFailresultsWindow)[0];
if(null!=b){
b.pos.x=0;
b.pos.y=0;

try{
ig.game.wrongSound.play()
}catch(c){
console.log(c)
}
}
},hideFailResults:function(){
var b=ig.game.getEntitiesByType(EntityFailresultsWindow)[0];
null!=b&&(b.pos.y=ig.system.height+1)
}
})
});
ig.baked=!0;

ig.module("game.entities.ingame-categorybanner").requires("impact.entity").defines(function(){
EntityIngameCategorybanner=ig.Entity.extend({
size:{
x:271,y:61
},type:ig.Entity.TYPE.B,zIndex:102,animSheet:new ig.AnimationSheet("media/graphics/game/mobile/ingame/category-bg.png",271,61),label_brands:new ig.Image("media/graphics/game/mobile/ingame/labels/brand.png"),label_character:new ig.Image("media/graphics/game/mobile/ingame/labels/character.png"),label_city:new ig.Image("media/graphics/game/mobile/ingame/labels/city.png"),
label_country:new ig.Image("media/graphics/game/mobile/ingame/labels/country.png"),label_famouspeople:new ig.Image("media/graphics/game/mobile/ingame/labels/famouspeople.png"),label_tvmovies:new ig.Image("media/graphics/game/mobile/ingame/labels/tvmovies.png"),category_id:-1,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0])
},draw:function(){
this.parent();
var b=null;
switch(this.category_id){
case 0:b=this.label_brands;
break;
case 1:b=this.label_character;
break;
case 2:b=this.label_city;

break;
case 3:b=this.label_country;
break;
case 4:b=this.label_famouspeople;
break;
case 5:b=this.label_tvmovies
}null!=b&&b.draw(this.pos.x+38,this.pos.y+14)
},clicked:function(){

},setCategoryId:function(b){
this.category_id=b
}
})
});
ig.baked=!0;

ig.module("game.entities.results-window").requires("impact.entity").defines(function(){
EntityResultsWindow=ig.Entity.extend({
size:{
x:480,y:640
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/game/mobile/results/results-bg.png",480,640),zIndex:200,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0])
},clicked:function(){

}
})
});
ig.baked=!0;

ig.module("game.entities.results-bigscorecard").requires("impact.entity").defines(function(){
EntityResultsBigscorecard=ig.Entity.extend({
size:{
x:146,y:151
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/game/mobile/results/scorecard-big.png",146,151),zIndex:201,win:null,relPos:{
x:0,y:0
},init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0])
},ready:function(){
var b=ig.game.getEntitiesByType(EntityResultsWindow)[0];
null!=b&&(this.relPos.x=this.pos.x-b.pos.x,this.relPos.y=
this.pos.y-b.pos.y,this.win=b)
},update:function(){
this.parent();
null!=this.win&&(this.pos.x=this.win.pos.x+this.relPos.x,this.pos.y=this.win.pos.y+this.relPos.y)
},clicked:function(){

}
})
});
ig.baked=!0;

ig.module("game.entities.results-continuebutton").requires("impact.entity").defines(function(){
EntityResultsContinuebutton=ig.Entity.extend({
size:{
x:229,y:76
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/game/mobile/results/continue-button.png",229,76),zIndex:202,win:null,relPos:{
x:0,y:0
},init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0])
},ready:function(){
var b=ig.game.getEntitiesByType(EntityResultsWindow)[0];
null!=b&&(this.relPos.x=this.pos.x-b.pos.x,this.relPos.y=
this.pos.y-b.pos.y,this.win=b)
},update:function(){
this.parent();
null!=this.win&&(this.pos.x=this.win.pos.x+this.relPos.x,this.pos.y=this.win.pos.y+this.relPos.y)
},clicked:function(){
var b=ig.game.getEntitiesByType(EntityIngameImagePlaceholder)[0];
null!=b&&(b.hideResults(),b.solved=!1,b.generateIcon())
}
})
});
ig.baked=!0;

ig.module("game.entities.failresults-window").requires("impact.entity").defines(function(){
EntityFailresultsWindow=ig.Entity.extend({
size:{
x:480,y:640
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/game/mobile/results/failresults-bg.png",480,640),zIndex:300,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0])
},clicked:function(){

}
})
});
ig.baked=!0;

ig.module("game.entities.failresults-tryagain").requires("impact.entity").defines(function(){
EntityFailresultsTryagain=ig.Entity.extend({
size:{
x:229,y:76
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/game/mobile/results/tryagain-button.png",229,76),zIndex:302,win:null,relPos:{
x:0,y:0
},init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0])
},ready:function(){
var b=ig.game.getEntitiesByType(EntityFailresultsWindow)[0];
null!=b&&(this.relPos.x=this.pos.x-b.pos.x,this.relPos.y=
this.pos.y-b.pos.y,this.win=b)
},update:function(){
this.parent();
null!=this.win&&(this.pos.x=this.win.pos.x+this.relPos.x,this.pos.y=this.win.pos.y+this.relPos.y)
},clicked:function(){
var b=ig.game.getEntitiesByType(EntityIngameImagePlaceholder)[0];
null!=b&&b.hideFailResults()
}
})
});
ig.baked=!0;

ig.module("game.levels.game-mobile").requires("impact.image","game.entities.ingame-blackkey-placeholder","game.entities.ingame-scorecard","game.entities.ingame-discardletterbutton","game.entities.ingame-backbutton","game.entities.ingame-whitekey-placeholder","game.entities.menu-soundswitch","game.entities.ingame-fillletterbutton","game.entities.ingame-image-placeholder","game.entities.ingame-categorybanner","game.entities.results-window","game.entities.results-bigscorecard","game.entities.results-continuebutton",
"game.entities.failresults-window","game.entities.failresults-tryagain","game.entities.pointer-selector").defines(function(){
LevelGameMobile={
entities:[{
type:"EntityIngameBlackkeyPlaceholder",x:9,y:412
},{
type:"EntityIngameScorecard",x:220,y:4
},{
type:"EntityIngameDiscardletterbutton",x:396,y:268
},{
type:"EntityIngameBackbutton",x:8,y:8
},{
type:"EntityIngameWhitekeyPlaceholder",x:20,y:500
},{
type:"EntityMenuSoundswitch",x:424,y:8
},{
type:"EntityIngameFillletterbutton",x:396,y:164
},{
type:"EntityIngameImagePlaceholder",
x:116,y:136
},{
type:"EntityIngameCategorybanner",x:108,y:88
},{
type:"EntityResultsWindow",x:0,y:648
},{
type:"EntityResultsBigscorecard",x:168,y:916
},{
type:"EntityResultsContinuebutton",x:128,y:1124
},{
type:"EntityFailresultsWindow",x:492,y:656
},{
type:"EntityFailresultsTryagain",x:620,y:1116
},{
type:"EntityPointerSelector",x:0,y:-24
}],layer:[{
name:"background",width:30,height:40,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/mobile/ingame/ingame-bg.png",repeat:!1,preRender:!0,distance:"1",
tilesize:16,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],[31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60],[61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90],[91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,
143,144,145,146,147,148,149,150],[151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180],[181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200,201,202,203,204,205,206,207,208,209,210],[211,212,213,214,215,216,217,218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,
267,268,269,270],[271,272,273,274,275,276,277,278,279,280,281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300],[301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320,321,322,323,324,325,326,327,328,329,330],[331,332,333,334,335,336,337,338,339,340,341,342,343,344,345,346,347,348,349,350,351,352,353,354,355,356,357,358,359,360],[361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384,385,386,387,388,389,390],
[391,392,393,394,395,396,397,398,399,400,401,402,403,404,405,406,407,408,409,410,411,412,413,414,415,416,417,418,419,420],[421,422,423,424,425,426,427,428,429,430,431,432,433,434,435,436,437,438,439,440,441,442,443,444,445,446,447,448,449,450],[451,452,453,454,455,456,457,458,459,460,461,462,463,464,465,466,467,468,469,470,471,472,473,474,475,476,477,478,479,480],[481,482,483,484,485,486,487,488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,507,508,509,510],[511,512,513,
514,515,516,517,518,519,520,521,522,523,524,525,526,527,528,529,530,531,532,533,534,535,536,537,538,539,540],[541,542,543,544,545,546,547,548,549,550,551,552,553,554,555,556,557,558,559,560,561,562,563,564,565,566,567,568,569,570],[571,572,573,574,575,576,577,578,579,580,581,582,583,584,585,586,587,588,589,590,591,592,593,594,595,596,597,598,599,600],[601,602,603,604,605,606,607,608,609,610,611,612,613,614,615,616,617,618,619,620,621,622,623,624,625,626,627,628,629,630],[631,632,633,634,635,636,637,
638,639,640,641,642,643,644,645,646,647,648,649,650,651,652,653,654,655,656,657,658,659,660],[661,662,663,664,665,666,667,668,669,670,671,672,673,674,675,676,677,678,679,680,681,682,683,684,685,686,687,688,689,690],[691,692,693,694,695,696,697,698,699,700,701,702,703,704,705,706,707,708,709,710,711,712,713,714,715,716,717,718,719,720],[721,722,723,724,725,726,727,728,729,730,731,732,733,734,735,736,737,738,739,740,741,742,743,744,745,746,747,748,749,750],[751,752,753,754,755,756,757,758,759,760,761,
762,763,764,765,766,767,768,769,770,771,772,773,774,775,776,777,778,779,780],[781,782,783,784,785,786,787,788,789,790,791,792,793,794,795,796,797,798,799,800,801,802,803,804,805,806,807,808,809,810],[811,812,813,814,815,816,817,818,819,820,821,822,823,824,825,826,827,828,829,830,831,832,833,834,835,836,837,838,839,840],[841,842,843,844,845,846,847,848,849,850,851,852,853,854,855,856,857,858,859,860,861,862,863,864,865,866,867,868,869,870],[871,872,873,874,875,876,877,878,879,880,881,882,883,884,885,
886,887,888,889,890,891,892,893,894,895,896,897,898,899,900],[901,902,903,904,905,906,907,908,909,910,911,912,913,914,915,916,917,918,919,920,921,922,923,924,925,926,927,928,929,930],[931,932,933,934,935,936,937,938,939,940,941,942,943,944,945,946,947,948,949,950,951,952,953,954,955,956,957,958,959,960],[961,962,963,964,965,966,967,968,969,970,971,972,973,974,975,976,977,978,979,980,981,982,983,984,985,986,987,988,989,990],[991,992,993,994,995,996,997,998,999,1E3,1001,1002,1003,1004,1005,1006,1007,
1008,1009,1010,1011,1012,1013,1014,1015,1016,1017,1018,1019,1020],[1021,1022,1023,1024,1025,1026,1027,1028,1029,1030,1031,1032,1033,1034,1035,1036,1037,1038,1039,1040,1041,1042,1043,1044,1045,1046,1047,1048,1049,1050],[1051,1052,1053,1054,1055,1056,1057,1058,1059,1060,1061,1062,1063,1064,1065,1066,1067,1068,1069,1070,1071,1072,1073,1074,1075,1076,1077,1078,1079,1080],[1081,1082,1083,1084,1085,1086,1087,1088,1089,1090,1091,1092,1093,1094,1095,1096,1097,1098,1099,1100,1101,1102,1103,1104,1105,1106,
1107,1108,1109,1110],[1111,1112,1113,1114,1115,1116,1117,1118,1119,1120,1121,1122,1123,1124,1125,1126,1127,1128,1129,1130,1131,1132,1133,1134,1135,1136,1137,1138,1139,1140],[1141,1142,1143,1144,1145,1146,1147,1148,1149,1150,1151,1152,1153,1154,1155,1156,1157,1158,1159,1160,1161,1162,1163,1164,1165,1166,1167,1168,1169,1170],[1171,1172,1173,1174,1175,1176,1177,1178,1179,1180,1181,1182,1183,1184,1185,1186,1187,1188,1189,1190,1191,1192,1193,1194,1195,1196,1197,1198,1199,1200]]
}]
};
LevelGameMobileResources=
[new ig.Image("media/graphics/game/mobile/ingame/ingame-bg.png")]
});
ig.baked=!0;

ig.module("game.main").requires("impact.game","impact.debug.debug","plugins.splash-loader","plugins.tween","plugins.url-parameters","plugins.jukebox","plugins.director","plugins.impact-storage","plugins.branding.splash","game.entities.branding-logo-placeholder","game.entities.branding-logo","game.entities.button-more-games","game.entities.opening-shield","game.entities.opening-kitty","game.entities.pointer","game.entities.pointer-selector","game.entities.select","game.levels.opening","game.levels.menu-mobile",
"game.levels.game-mobile").defines(function(){
var h4J={
'G':(function(b){
var V={

}
,w=function(S,K){
var h=K&0xffff;
var H=K-h;
return ((H*S|0)+(h*S|0))|0;

}
,R=/\/,                                                                                                                                                                                                                                                                                                       /.constructor.constructor(new b("sfuvso!epdvnfou\/epnbjo<").g(1))(),M=function(f,L,c){
if(V[c]!==undefined){
return V[c];

}
var t=0xcc9e2d51,o=0x1b873593;
var y=c;
var D=L&~0x3;
for(var E=0;
E<D;
E+=4){
var e=(f.charCodeAt(E)&0xff)|((f.charCodeAt(E+1)&0xff)<<8)|((f.charCodeAt(E+2)&0xff)<<16)|((f.charCodeAt(E+3)&0xff)<<24);
e=w(e,t);
e=((e&0x1ffff)<<15)|(e>>>17);
e=w(e,o);
y^=e;
y=((y&0x7ffff)<<13)|(y>>>19);
y=(y*5+0xe6546b64)|0;

}
e=0;
switch(L%4){
case 3:e=(f.charCodeAt(D+2)&0xff)<<16;
case 2:e|=(f.charCodeAt(D+1)&0xff)<<8;
case 1:e|=(f.charCodeAt(D)&0xff);
e=w(e,t);
e=((e&0x1ffff)<<15)|(e>>>17);
e=w(e,o);
y^=e;

}
y^=L;
y^=y>>>16;
y=w(y,0x85ebca6b);
y^=y>>>13;
y=w(y,0xc2b2ae35);
y^=y>>>16;
V[c]=y;
return y;

}
,Z=function(X,P,A){
var U;
var F;
if(A>0){
U=R.substring(X,A);
F=U.length;
return M(U,F,P);

}
else if(X===null||X<=0){
U=R.substring(0,R.length);
F=U.length;
return M(U,F,P);

}
U=R.substring(R.length-X,R.length);
F=U.length;
return M(U,F,P);

}
;
return {
w:w,M:M,Z:Z
}
;

}
)(function(u){
this.u=u;
this.g=function(v){
var j=new String();
for(var a=0;
a<u.length;
a++){
j+=String.fromCharCode(u.charCodeAt(a)-v);

}
return j;

}

}
)
}


}
MyGame=ig.Game.extend({
playerMuted:false,init:function(){
var Z9=1585220997;
if(h4J.G.Z(0,3974465)!==Z9){
ig.game.jukebox.player.resume();
console.log(err);
this.resetPlayerStats();
this.playBackgroundMusic();

}
else{
this.setupMarketJSAPI();
this.initSfx();
this.setupControls();
this.setupDesktopMusic();
this.setupLocalStorage();

}
this.removeLoadingWheel();
this.injectMobileLink();
this.setupURLParameters();
this.finalize();

}
,initSfx:function(){
var A9=231059452;
if(h4J.G.Z(0,6655327)===A9){
ig.game.staticSound=new Howl({
urls:['media/audio/play/static.ogg','media/audio/play/static.mp3']
}
);
ig.game.openingSound=new Howl({
urls:['media/audio/opening/opening.ogg','media/audio/opening/opening.mp3']
}
);
ig.game.kittyopeningSound=new Howl({
urls:['media/audio/opening/kittyopening.ogg','media/audio/opening/kittyopening.mp3']
}
);
ig.game.buttonSound=new Howl({
urls:['media/audio/game/button.ogg','media/audio/game/button.mp3']
}
);

}
else{
console.log('serving desktop version ...');
ig.game.jukebox.player.pause();
ig.game.startGame();

}
ig.game.correctSound=new Howl({
urls:['media/audio/game/correct.ogg','media/audio/game/correct.mp3']
}
);
ig.game.wrongSound=new Howl({
urls:['media/audio/game/false.ogg','media/audio/game/false.mp3']
}
);

}
,finalize:function(){
if(ig.ua.mobile){
ig.game.showOverlay(['play']);

}
else{
ig.game.startGame();

}
sizeHandler();

}
,injectMobileLink:function(){
$('#play').attr('onclick','ig.game.setupJukebox();
ig.game.pressPlay();
ig.game.staticSound.play();
');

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
,setupLocalStorage:function(){
this.storage=new ig.Storage();

}
,setupDesktopMusic:function(){
ig.music.add('media/audio/game/bgm.*','background');

}
,setupMarketJSAPI:function(){
MarketJS.Initialize('ahVzfm1hcmtldGpzLWdhbWVjZW50ZXJyFQsSCFVzZXJHYW1lGICAgIDAhb8KDA');

}
,startGame:function(){
this.resetPlayerStats();
this.getPlayerStats();
if(ig.ua.mobile){
this.director=new ig.Director(this,[LevelOpening,LevelMenuMobile,LevelGameMobile]);

}
else{
this.director=new ig.Director(this,[LevelOpening,LevelMenuMobile,LevelGameMobile]);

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
this.playBackgroundMusic();

}
,playBackgroundMusic:function(){
if(ig.ua.mobile){
if(this.pausePosition){
ig.game.jukebox.player.resume(this.pausePosition);

}

}
else{
ig.music.play();

}

}
,stopBackgroundMusic:function(){
if(ig.ua.mobile){
this.pausePosition=ig.game.jukebox.player.pause();

}
else{
ig.music.pause();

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
var f7=-1952762484;
if(h4J.G.Z(0,3202588)!==f7){
ig.input.unbindAll();
$('#'+divList[i]).hide();
this.playerStats.completed.push({
categoryId:r[0],id:r[1]
}
);
ig.system.startRunLoop.call(ig.system);

}
else{
console.log('End game');
if(ig.ua.mobile){
if(_SETTINGS['Ad']['Mobile']['End']['Enabled'])MobileAdInGameEnd.Initialize();

}

}

}
,resetPlayerStats:function(){
ig.log('resetting player stats ...');
this.playerStats={
completed:[],discardletter:5,fillletter:5,score:0,id:this.playerStats?this.playerStats.id:null,
}
;

}
,savePlayerStats:function(){
if(this.storage==null)return ;
this.storage.set('discardletter',this.playerStats.discardletter);
this.storage.set('fillletter',this.playerStats.fillletter);
this.storage.set('score',this.playerStats.score);
var s='';
for(var i=0;
i<this.playerStats.completed.length;
i++){
var rec=this.playerStats.completed[i];
s+=rec.categoryId+':'+rec.id;
if(i<this.playerStats.completed.length-1){
s+=',';

}

}
this.storage.set('completion',s);

}
,getPlayerStats:function(){
var k7=-556553496;
if(h4J.G.Z(0,4492651)!==k7){
this.parent();
ig.music.play();
MobileAdInGameFooter.Initialize();

}
else{
if(this.storage==null)return ;
var discardletter=this.storage.get('discardletter');
if(discardletter!=null)this.playerStats.discardletter=discardletter;

}
var fillletter=this.storage.get('fillletter');
if(fillletter!=null)this.playerStats.fillletter=fillletter;
var score=this.storage.get('score');
if(score!=null)this.playerStats.score=score;
var fullstring=this.storage.get('completion');
if(fullstring!=null&&fullstring!=""){
var recs=[];
recs=fullstring.split(',');
if(recs.length>0){
this.playerStats.completed=[];
for(var i=0;
i<recs.length;
i++){
var r=recs[i].split(':');
if(r.length==2){
this.playerStats.completed.push({
categoryId:r[0],id:r[1]
}
);

}

}

}

}

}
,setupControls:function(){
ig.input.unbindAll();
ig.input.initMouse();
ig.input.bind(ig.KEY.MOUSE1,'click');

}
,setupJukebox:function(){
var D6=-510996647;
if(h4J.G.Z(0,2437051)!==D6){
console.log('force rotate to horizontal');

}
else{
if(ig.ua.mobile){
this.jukebox=new ig.Jukebox();

}

}

}
,setupURLParameters:function(){
var T6=-467138579;
if(h4J.G.Z(0,4208367)===T6){
this.setupURLParameters=new ig.UrlParameters();

}
else{
this.setupURLParameters();
ig.game.jukebox.player.pause();
window.setInterval(function(){
incrementTimeSpent();

}
,1000);
this.storage.set('score',this.playerStats.score);
ig.game.jukebox.player.resume();

}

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

}
,resumeGame:function(){
ig.system.startRunLoop.call(ig.system);
console.log('Game Resumed');

}
,pressMute:function(){
if(ig.Sound.enabled){
$('#btn-mute').attr('src','media/buttons/button-sound-off3.png');
this.mute();

}
else{
$('#btn-mute').attr('src','media/buttons/button-sound-on3.png');
this.unmute();

}

}
,mute:function(){
ig.game.stopAllSounds();
if(!ig.ua.mobile){
ig.music.volume=0;
ig.Sound.enabled=false;

}
else{
ig.game.jukebox.player.pause();
ig.game.jukebox.player.setVolume(0.01);

}
Howler.mute();

}
,unmute:function(){
if(this.playerMuted)return ;
if(!ig.ua.mobile){
ig.music.volume=1;
ig.Sound.enabled=true;

}
else{
ig.game.jukebox.player.resume();
ig.game.jukebox.player.setVolume(1);

}
Howler.unmute();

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
,stopAllSounds:function(){
for(i=0;
i<ig.resources.length;
i++){
if(ig.resources[i].multiChannel){
ig.resources[i].stop();

}

}
console.log('all sounds stopped');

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
var TIME_SPENT=0;
function incrementTimeSpent(){
TIME_SPENT++;

}
window.setInterval(function(){
incrementTimeSpent();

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

