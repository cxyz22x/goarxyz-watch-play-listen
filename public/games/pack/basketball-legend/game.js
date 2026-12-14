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
SelectLevel:"Select Mode",skip:"skip",Win:"You win!",Lose:"You lose!",Draw:"Draw",Score:"Your Score",Time:"Time",
Player:"Player",Enemy:"CPU",Training:"Training",Competition:"Competition",Tutorial1:"Hey Buddy\nwelcome to\npractice...",Tutorial2:"Swipe\nto shoot...",Tutorial3:"Great!\nNow swipe\nagain","Tutorial3.1":"You're\ndoing well","Tutorial3.2":"Last one\nnow swipe\nagain","Tutorial3.3":"Good job!",Tutorial4:"That's a fail\nshoot.\nTry again!",Tutorial5:"Remember to shoot to the right direction.",Tutorial6:"Click here to end tutorial",Tutorial7:"Click here to continue"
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
function d(b,n,q){
if(q===c&&1===b.nodeType)if(q="data-"+n.replace(uc,"-$1").toLowerCase(),q=b.getAttribute(q),"string"==typeof q){
try{
q="true"===q?!0:"false"===q?!1:"null"===q?null:+q+""===q?+q:vc.test(q)?f.parseJSON(q):q
}catch(d){

}f.data(b,n,q)
}else q=c;
return q
}function e(b){
for(var n in b)if(!("data"===n&&f.isEmptyObject(b[n]))&&"toJSON"!==n)return!1;
return!0
}function g(){
return!1
}function j(){
return!0
}function s(b){
return!b||!b.parentNode||11===b.parentNode.nodeType
}function l(b,
n){
do b=b[n];
while(b&&1!==b.nodeType);
return b
}function t(b,n,c){
n=n||0;
if(f.isFunction(n))return f.grep(b,function(b,u){
return!!n.call(b,u,b)===c
});
if(n.nodeType)return f.grep(b,function(b){
return b===n===c
});
if("string"==typeof n){
var d=f.grep(b,function(b){
return 1===b.nodeType
});
if(wc.test(n))return f.filter(n,d,!c);
n=f.filter(n,d)
}return f.grep(b,function(b){
return 0<=f.inArray(b,n)===c
})
}function C(b){
var n=zb.split("|");
b=b.createDocumentFragment();
if(b.createElement)for(;
n.length;
)b.createElement(n.pop());

return b
}function B(b,n){
if(1===n.nodeType&&f.hasData(b)){
var c,d,r;
d=f._data(b);
var e=f._data(n,d),m=d.events;
if(m)for(c in delete e.handle,e.events={

},m){
d=0;
for(r=m[c].length;
d<r;
d++)f.event.add(n,c,m[c][d])
}e.data&&(e.data=f.extend({

},e.data))
}
}function v(b,n){
var c;
1===n.nodeType&&(n.clearAttributes&&n.clearAttributes(),n.mergeAttributes&&n.mergeAttributes(b),c=n.nodeName.toLowerCase(),"object"===c?(n.parentNode&&(n.outerHTML=b.outerHTML),f.support.html5Clone&&b.innerHTML&&!f.trim(n.innerHTML)&&
(n.innerHTML=b.innerHTML)):"input"===c&&Ab.test(b.type)?(n.defaultChecked=n.checked=b.checked,n.value!==b.value&&(n.value=b.value)):"option"===c?n.selected=b.defaultSelected:"input"===c||"textarea"===c?n.defaultValue=b.defaultValue:"script"===c&&n.text!==b.text&&(n.text=b.text),n.removeAttribute(f.expando))
}function D(b){
return"undefined"!=typeof b.getElementsByTagName?b.getElementsByTagName("*"):"undefined"!=typeof b.querySelectorAll?b.querySelectorAll("*"):[]
}function F(b){
Ab.test(b.type)&&(b.defaultChecked=
b.checked)
}function p(b,n){
if(n in b)return n;
for(var c=n.charAt(0).toUpperCase()+n.slice(1),f=n,d=Bb.length;
d--;
)if(n=Bb[d]+c,n in b)return n;
return f
}function x(b,n){
return b=n||b,"none"===f.css(b,"display")||!f.contains(b.ownerDocument,b)
}function z(b,n){
for(var c,d,r=[],e=0,m=b.length;
e<m;
e++)c=b[e],c.style&&(r[e]=f._data(c,"olddisplay"),n?(!r[e]&&"none"===c.style.display&&(c.style.display=""),""===c.style.display&&x(c)&&(r[e]=f._data(c,"olddisplay",ya(c.nodeName)))):(d=P(c,"display"),!r[e]&&
"none"!==d&&f._data(c,"olddisplay",d)));
for(e=0;
e<m;
e++)if(c=b[e],c.style&&(!n||"none"===c.style.display||""===c.style.display))c.style.display=n?r[e]||"":"none";
return b
}function M(b,n,c){
return(b=xc.exec(n))?Math.max(0,b[1]-(c||0))+(b[2]||"px"):n
}function Q(b,n,c,d){
n=c===(d?"border":"content")?4:"width"===n?1:0;
for(var r=0;
4>n;
n+=2)"margin"===c&&(r+=f.css(b,c+ea[n],!0)),d?("content"===c&&(r-=parseFloat(P(b,"padding"+ea[n]))||0),"margin"!==c&&(r-=parseFloat(P(b,"border"+ea[n]+"Width"))||0)):(r+=
parseFloat(P(b,"padding"+ea[n]))||0,"padding"!==c&&(r+=parseFloat(P(b,"border"+ea[n]+"Width"))||0));
return r
}function L(b,n,c){
var d="width"===n?b.offsetWidth:b.offsetHeight,r=!0,e=f.support.boxSizing&&"border-box"===f.css(b,"boxSizing");
if(0>=d||null==d){
d=P(b,n);
if(0>d||null==d)d=b.style[n];
if(za.test(d))return d;
r=e&&(f.support.boxSizingReliable||d===b.style[n]);
d=parseFloat(d)||0
}return d+Q(b,n,c||(e?"border":"content"),r)+"px"
}function ya(b){
if(Za[b])return Za[b];
var n=f("<"+b+">").appendTo(E.body),
c=n.css("display");
n.remove();
if("none"===c||""===c){
la=E.body.appendChild(la||f.extend(E.createElement("iframe"),{
frameBorder:0,width:0,height:0
}));
if(!ma||!la.createElement)ma=(la.contentWindow||la.contentDocument).document,ma.write("<!doctype html><html><body>"),ma.close();
n=ma.body.appendChild(ma.createElement(b));
c=P(n,"display");
E.body.removeChild(la)
}return Za[b]=c,c
}function Aa(b,n,c,d){
var r;
if(f.isArray(n))f.each(n,function(n,f){
c||yc.test(b)?d(b,f):Aa(b+"["+("object"==typeof f?n:"")+"]",
f,c,d)
});
else if(!c&&"object"===f.type(n))for(r in n)Aa(b+"["+r+"]",n[r],c,d);
else d(b,n)
}function J(b){
return function(c,q){
"string"!=typeof c&&(q=c,c="*");
var d,r,e=c.toLowerCase().split(fa),m=0,aa=e.length;
if(f.isFunction(q))for(;
m<aa;
m++)d=e[m],(r=/^\+/.test(d))&&(d=d.substr(1)||"*"),d=b[d]=b[d]||[],d[r?"unshift":"push"](q)
}
}function U(b,n,q,f,d,e){
d=d||n.dataTypes[0];
e=e||{

};
e[d]=!0;
var m;
d=b[d];
for(var aa=0,g=d?d.length:0,p=b===ab;
aa<g&&(p||!m);
aa++)m=d[aa](n,q,f),"string"==typeof m&&(!p||e[m]?
m=c:(n.dataTypes.unshift(m),m=U(b,n,q,f,m,e)));
return(p||!m)&&!e["*"]&&(m=U(b,n,q,f,"*",e)),m
}function Cb(b,n){
var q,d,r=f.ajaxSettings.flatOptions||{

};
for(q in n)n[q]!==c&&((r[q]?b:d||(d={

}))[q]=n[q]);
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
}function Db(b,c,q){
var d,r=0,e=Da.length,m=f.Deferred().always(function(){
delete aa.elem
}),aa=function(){
for(var c=Ca||sa(),c=Math.max(0,g.startTime+g.duration-
c),n=1-(c/g.duration||0),q=0,f=g.tweens.length;
q<f;
q++)g.tweens[q].run(n);
return m.notifyWith(b,[g,n,c]),1>n&&f?c:(m.resolveWith(b,[g]),!1)
},g=m.promise({
elem:b,props:f.extend({

},c),opts:f.extend(!0,{
specialEasing:{

}
},q),originalProperties:c,originalOptions:q,startTime:Ca||sa(),duration:q.duration,tweens:[],createTween:function(c,n){
var q=f.Tween(b,g.opts,c,n,g.opts.specialEasing[c]||g.opts.easing);
return g.tweens.push(q),q
},stop:function(c){
for(var n=0,q=c?g.tweens.length:0;
n<q;
n++)g.tweens[n].run(1);

return c?m.resolveWith(b,[g,c]):m.rejectWith(b,[g,c]),this
}
});
c=g.props;
q=g.opts.specialEasing;
var p,l,j,x;
for(d in c)if(p=f.camelCase(d),l=q[p],j=c[d],f.isArray(j)&&(l=j[1],j=c[d]=j[0]),d!==p&&(c[p]=j,delete c[d]),(x=f.cssHooks[p])&&"expand"in x)for(d in j=x.expand(j),delete c[p],j)d in c||(c[d]=j[d],q[d]=l);
else q[p]=l;
for(;
r<e;
r++)if(d=Da[r].call(g,b,c,g.opts))return d;
var z=g;
f.each(c,function(b,u){
for(var c=(ta[b]||[]).concat(ta["*"]),n=0,q=c.length;
n<q&&!c[n].call(z,b,u);
n++);

});
return f.isFunction(g.opts.start)&&
g.opts.start.call(b,g),f.fx.timer(f.extend(aa,{
anim:g,queue:g.opts.queue,elem:b
})),g.progress(g.opts.progress).done(g.opts.done,g.opts.complete).fail(g.opts.fail).always(g.opts.always)
}function R(b,c,q,f,d){
return new R.prototype.init(b,c,q,f,d)
}function Ea(b,c){
var q,f={
height:b
},d=0;
for(c=c?1:0;
4>d;
d+=2-c)q=ea[d],f["margin"+q]=f["padding"+q]=b;
return c&&(f.opacity=f.width=b),f
}function Eb(b){
return f.isWindow(b)?b:9===b.nodeType?b.defaultView||b.parentWindow:!1
}var Fb,Fa,E=b.document,Ac=b.location,
Bc=b.navigator,Cc=b.jQuery,Dc=b.$,Gb=Array.prototype.push,Z=Array.prototype.slice,Hb=Array.prototype.indexOf,Ec=Object.prototype.toString,cb=Object.prototype.hasOwnProperty,db=String.prototype.trim,f=function(b,c){
return new f.fn.init(b,c,Fb)
},Ga=/[\-+]?(?:\d*\.|)\d+(?:[eE][\-+]?\d+|)/.source,Fc=/\S/,fa=/\s+/,Gc=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,Hc=/^(?:[^#<]*(<[\w\W]+>)[^>]*$|#([\w\-]*)$)/,Ib=/^<(\w+)\s*\/?>(?:<\/\1>|)$/,Ic=/^[\],:{

}\s]*$/,Jc=/(?:^|:|,)(?:\s*\[)+/g,Kc=/\\(?:["\\\/bfnrt]|u[\da-fA-F]{
4
})/g,
Lc=/"[^"\\\r\n]*"|true|false|null|-?(?:\d\d*\.|)\d+(?:[eE][\-+]?\d+|)/g,Mc=/^-ms-/,Nc=/-([\da-z])/gi,Oc=function(b,c){
return(c+"").toUpperCase()
},Ha=function(){
E.addEventListener?(E.removeEventListener("DOMContentLoaded",Ha,!1),f.ready()):"complete"===E.readyState&&(E.detachEvent("onreadystatechange",Ha),f.ready())
},Jb={

};
f.fn=f.prototype={
constructor:f,init:function(b,n,q){
var d,r;
if(!b)return this;
if(b.nodeType)return this.context=this[0]=b,this.length=1,this;
if("string"==typeof b){
"<"===b.charAt(0)&&
">"===b.charAt(b.length-1)&&3<=b.length?d=[null,b,null]:d=Hc.exec(b);
if(d&&(d[1]||!n)){
if(d[1])return n=n instanceof f?n[0]:n,r=n&&n.nodeType?n.ownerDocument||n:E,b=f.parseHTML(d[1],r,!0),Ib.test(d[1])&&f.isPlainObject(n)&&this.attr.call(b,n,!0),f.merge(this,b);
if((n=E.getElementById(d[2]))&&n.parentNode){
if(n.id!==d[2])return q.find(b);
this.length=1;
this[0]=n
}return this.context=E,this.selector=b,this
}return!n||n.jquery?(n||q).find(b):this.constructor(n).find(b)
}return f.isFunction(b)?q.ready(b):
(b.selector!==c&&(this.selector=b.selector,this.context=b.context),f.makeArray(b,this))
},selector:"",jquery:"1.8.2",length:0,size:function(){
return this.length
},toArray:function(){
return Z.call(this)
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
return this.pushStack(Z.apply(this,arguments),"slice",Z.call(arguments).join(","))
},map:function(b){
return this.pushStack(f.map(this,function(c,q){
return b.call(c,q,c)
}))
},end:function(){
return this.prevObject||this.constructor(null)
},push:Gb,sort:[].sort,splice:[].splice
};

f.fn.init.prototype=f.fn;
f.extend=f.fn.extend=function(){
var b,n,q,d,r,e,m=arguments[0]||{

},g=1,p=arguments.length,l=!1;
"boolean"==typeof m&&(l=m,m=arguments[1]||{

},g=2);
"object"!=typeof m&&!f.isFunction(m)&&(m={

});
for(p===g&&(m=this,--g);
g<p;
g++)if(null!=(b=arguments[g]))for(n in b)q=m[n],d=b[n],m!==d&&(l&&d&&(f.isPlainObject(d)||(r=f.isArray(d)))?(r?(r=!1,e=q&&f.isArray(q)?q:[]):e=q&&f.isPlainObject(q)?q:{

},m[n]=f.extend(l,e,d)):d!==c&&(m[n]=d));
return m
};
f.extend({
noConflict:function(u){
return b.$===
f&&(b.$=Dc),u&&b.jQuery===f&&(b.jQuery=Cc),f
},isReady:!1,readyWait:1,holdReady:function(b){
b?f.readyWait++:f.ready(!0)
},ready:function(b){
if(!(!0===b?--f.readyWait:f.isReady)){
if(!E.body)return setTimeout(f.ready,1);
f.isReady=!0;
!0!==b&&0<--f.readyWait||(Fa.resolveWith(E,[f]),f.fn.trigger&&f(E).trigger("ready").off("ready"))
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
}catch(n){
return!1
}for(var q in b);
return q===c||cb.call(b,q)
},isEmptyObject:function(b){
for(var c in b)return!1;
return!0
},error:function(b){
throw Error(b);

},parseHTML:function(b,c,q){
var d;
return!b||"string"!=typeof b?null:
("boolean"==typeof c&&(q=c,c=0),c=c||E,(d=Ib.exec(b))?[c.createElement(d[1])]:(d=f.buildFragment([b],c,q?null:[]),f.merge([],(d.cacheable?f.clone(d.fragment):d.fragment).childNodes)))
},parseJSON:function(u){
if(!u||"string"!=typeof u)return null;
u=f.trim(u);
if(b.JSON&&b.JSON.parse)return b.JSON.parse(u);
if(Ic.test(u.replace(Kc,"@").replace(Lc,"]").replace(Jc,"")))return(new Function("return "+u))();
f.error("Invalid JSON: "+u)
},parseXML:function(u){
var n,q;
if(!u||"string"!=typeof u)return null;
try{
b.DOMParser?
(q=new DOMParser,n=q.parseFromString(u,"text/xml")):(n=new ActiveXObject("Microsoft.XMLDOM"),n.async="false",n.loadXML(u))
}catch(d){
n=c
}return(!n||!n.documentElement||n.getElementsByTagName("parsererror").length)&&f.error("Invalid XML: "+u),n
},noop:function(){

},globalEval:function(u){
u&&Fc.test(u)&&(b.execScript||function(u){
b.eval.call(b,u)
})(u)
},camelCase:function(b){
return b.replace(Mc,"ms-").replace(Nc,Oc)
},nodeName:function(b,c){
return b.nodeName&&b.nodeName.toLowerCase()===c.toLowerCase()
},
each:function(b,n,q){
var d,r=0,e=b.length,m=e===c||f.isFunction(b);
if(q)if(m)for(d in b){
if(!1===n.apply(b[d],q))break
}else for(;
r<e&&!1!==n.apply(b[r++],q);
);
else if(m)for(d in b){
if(!1===n.call(b[d],d,b[d]))break
}else for(;
r<e&&!1!==n.call(b[r],r,b[r++]);
);
return b
},trim:db&&!db.call("\ufeff\u00a0")?function(b){
return null==b?"":db.call(b)
}:function(b){
return null==b?"":(b+"").replace(Gc,"")
},makeArray:function(b,c){
var q,d=c||[];
return null!=b&&(q=f.type(b),null==b.length||"string"===q||"function"===
q||"regexp"===q||f.isWindow(b)?Gb.call(d,b):f.merge(d,b)),d
},inArray:function(b,c,q){
var d;
if(c){
if(Hb)return Hb.call(c,b,q);
d=c.length;
for(q=q?0>q?Math.max(0,d+q):q:0;
q<d;
q++)if(q in c&&c[q]===b)return q
}return-1
},merge:function(b,n){
var q=n.length,d=b.length,f=0;
if("number"==typeof q)for(;
f<q;
f++)b[d++]=n[f];
else for(;
n[f]!==c;
)b[d++]=n[f++];
return b.length=d,b
},grep:function(b,c,q){
var d,f=[],e=0,m=b.length;
for(q=!!q;
e<m;
e++)d=!!c(b[e],e),q!==d&&f.push(b[e]);
return f
},map:function(b,n,q){
var d,
r,e=[],m=0,g=b.length;
if(b instanceof f||g!==c&&"number"==typeof g&&(0<g&&b[0]&&b[g-1]||0===g||f.isArray(b)))for(;
m<g;
m++)d=n(b[m],m,q),null!=d&&(e[e.length]=d);
else for(r in b)d=n(b[r],r,q),null!=d&&(e[e.length]=d);
return e.concat.apply([],e)
},guid:1,proxy:function(b,n){
var q,d,e;
return"string"==typeof n&&(q=b[n],n=b,b=q),f.isFunction(b)?(d=Z.call(arguments,2),e=function(){
return b.apply(n,d.concat(Z.call(arguments)))
},e.guid=b.guid=b.guid||f.guid++,e):c
},access:function(b,n,q,d,e,A,m){
var g,p=null==
q,l=0,j=b.length;
if(q&&"object"==typeof q){
for(l in q)f.access(b,n,l,q[l],1,A,d);
e=1
}else if(d!==c){
g=m===c&&f.isFunction(d);
p&&(g?(g=n,n=function(b,u,c){
return g.call(f(b),c)
}):(n.call(b,d),n=null));
if(n)for(;
l<j;
l++)n(b[l],q,g?d.call(b[l],l,n(b[l],q)):d,m);
e=1
}return e?b:p?n.call(b):j?n(b[0],q):A
},now:function(){
return(new Date).getTime()
}
});
f.ready.promise=function(u){
if(!Fa)if(Fa=f.Deferred(),"complete"===E.readyState)setTimeout(f.ready,1);
else if(E.addEventListener)E.addEventListener("DOMContentLoaded",
Ha,!1),b.addEventListener("load",f.ready,!1);
else{
E.attachEvent("onreadystatechange",Ha);
b.attachEvent("onload",f.ready);
var c=!1;
try{
c=null==b.frameElement&&E.documentElement
}catch(q){

}c&&c.doScroll&&function r(){
if(!f.isReady){
try{
c.doScroll("left")
}catch(b){
return setTimeout(r,50)
}f.ready()
}
}()
}return Fa.promise(u)
};
f.each("Boolean Number String Function Array Date RegExp Object".split(" "),function(b,c){
Jb["[object "+c+"]"]=c.toLowerCase()
});
Fb=f(E);
var Kb={

};
f.Callbacks=function(b){
var n;
if("string"==
typeof b){
if(!(n=Kb[b])){
n=b;
var q=Kb[n]={

};
n=(f.each(n.split(fa),function(b,u){
q[u]=!0
}),q)
}
}else n=f.extend({

},b);
b=n;
var d,e,A,m,g,p,l=[],j=!b.once&&[],x=function(c){
d=b.memory&&c;
e=!0;
p=m||0;
m=0;
g=l.length;
for(A=!0;
l&&p<g;
p++)if(!1===l[p].apply(c[0],c[1])&&b.stopOnFalse){
d=!1;
break
}A=!1;
l&&(j?j.length&&x(j.shift()):d?l=[]:z.disable())
},z={
add:function(){
if(l){
var c=l.length;
(function zc(c){
f.each(c,function(c,n){
var q=f.type(n);
"function"===q&&(!b.unique||!z.has(n))?l.push(n):n&&n.length&&"string"!==
q&&zc(n)
})
})(arguments);
A?g=l.length:d&&(m=c,x(d))
}return this
},remove:function(){
return l&&f.each(arguments,function(b,u){
for(var c;
-1<(c=f.inArray(u,l,c));
)l.splice(c,1),A&&(c<=g&&g--,c<=p&&p--)
}),this
},has:function(b){
return-1<f.inArray(b,l)
},empty:function(){
return l=[],this
},disable:function(){
return l=j=d=c,this
},disabled:function(){
return!l
},lock:function(){
return j=c,d||z.disable(),this
},locked:function(){
return!j
},fireWith:function(b,u){
return u=u||[],u=[b,u.slice?u.slice():u],l&&(!e||j)&&
(A?j.push(u):x(u)),this
},fire:function(){
return z.fireWith(this,arguments),this
},fired:function(){
return!!e
}
};
return z
};
f.extend({
Deferred:function(b){
var c=[["resolve","done",f.Callbacks("once memory"),"resolved"],["reject","fail",f.Callbacks("once memory"),"rejected"],["notify","progress",f.Callbacks("memory")]],q="pending",d={
state:function(){
return q
},always:function(){
return e.done(arguments).fail(arguments),this
},then:function(){
var b=arguments;
return f.Deferred(function(u){
f.each(c,function(c,
n){
var d=n[0],q=b[c];
e[n[1]](f.isFunction(q)?function(){
var b=q.apply(this,arguments);
b&&f.isFunction(b.promise)?b.promise().done(u.resolve).fail(u.reject).progress(u.notify):u[d+"With"](this===e?u:this,[b])
}:u[d])
});
b=null
}).promise()
},promise:function(b){
return null!=b?f.extend(b,d):d
}
},e={

};
return d.pipe=d.then,f.each(c,function(b,u){
var f=u[2],g=u[3];
d[u[1]]=f.add;
g&&f.add(function(){
q=g
},c[b^1][2].disable,c[2][2].lock);
e[u[0]]=f.fire;
e[u[0]+"With"]=f.fireWith
}),d.promise(e),b&&b.call(e,e),e
},
when:function(b){
var c=0,d=Z.call(arguments),e=d.length,r=1!==e||b&&f.isFunction(b.promise)?e:0,A=1===r?b:f.Deferred(),m=function(b,u,c){
return function(n){
u[b]=this;
c[b]=1<arguments.length?Z.call(arguments):n;
c===g?A.notifyWith(u,c):--r||A.resolveWith(u,c)
}
},g,p,l;
if(1<e){
g=Array(e);
p=Array(e);
for(l=Array(e);
c<e;
c++)d[c]&&f.isFunction(d[c].promise)?d[c].promise().done(m(c,l,d)).fail(A.reject).progress(m(c,p,g)):--r
}return r||A.resolveWith(l,d),A.promise()
}
});
var Pc=f,eb,O,Ia,ga,Ja,Ka,S,ha,La,fb,
ua,Lb,K=E.createElement("div");
K.setAttribute("className","t");
K.innerHTML="  <link/><table></table><a href='/a'>a</a><input type='checkbox'/>";
Ia=K.getElementsByTagName("*");
ga=K.getElementsByTagName("a")[0];
ga.style.cssText="top:1px;
float:left;
opacity:.5";
if(!Ia||!Ia.length)eb={

};
else{
Ja=E.createElement("select");
Ka=Ja.appendChild(E.createElement("option"));
S=K.getElementsByTagName("input")[0];
O={
leadingWhitespace:3===K.firstChild.nodeType,tbody:!K.getElementsByTagName("tbody").length,htmlSerialize:!!K.getElementsByTagName("link").length,
style:/top/.test(ga.getAttribute("style")),hrefNormalized:"/a"===ga.getAttribute("href"),opacity:/^0.5/.test(ga.style.opacity),cssFloat:!!ga.style.cssFloat,checkOn:"on"===S.value,optSelected:Ka.selected,getSetAttribute:"t"!==K.className,enctype:!!E.createElement("form").enctype,html5Clone:"<:nav></:nav>"!==E.createElement("nav").cloneNode(!0).outerHTML,boxModel:"CSS1Compat"===E.compatMode,submitBubbles:!0,changeBubbles:!0,focusinBubbles:!1,deleteExpando:!0,noCloneEvent:!0,inlineBlockNeedsLayout:!1,
shrinkWrapBlocks:!1,reliableMarginRight:!0,boxSizingReliable:!0,pixelPosition:!1
};
S.checked=!0;
O.noCloneChecked=S.cloneNode(!0).checked;
Ja.disabled=!0;
O.optDisabled=!Ka.disabled;
try{
delete K.test
}catch(Rd){
O.deleteExpando=!1
}!K.addEventListener&&K.attachEvent&&K.fireEvent&&(K.attachEvent("onclick",Lb=function(){
O.noCloneEvent=!1
}),K.cloneNode(!0).fireEvent("onclick"),K.detachEvent("onclick",Lb));
S=E.createElement("input");
S.value="t";
S.setAttribute("type","radio");
O.radioValue="t"===S.value;
S.setAttribute("checked",
"checked");
S.setAttribute("name","t");
K.appendChild(S);
ha=E.createDocumentFragment();
ha.appendChild(K.lastChild);
O.checkClone=ha.cloneNode(!0).cloneNode(!0).lastChild.checked;
O.appendChecked=S.checked;
ha.removeChild(S);
ha.appendChild(K);
if(K.attachEvent)for(fb in{
submit:!0,change:!0,focusin:!0
})La="on"+fb,(ua=La in K)||(K.setAttribute(La,"return;
"),ua="function"==typeof K[La]),O[fb+"Bubbles"]=ua;
eb=(f(function(){
var u,c,d,f,e=E.getElementsByTagName("body")[0];
e&&(u=E.createElement("div"),u.style.cssText=
"visibility:hidden;
border:0;
width:0;
height:0;
position:static;
top:0;
margin-top:1px",e.insertBefore(u,e.firstChild),c=E.createElement("div"),u.appendChild(c),c.innerHTML="<table><tr><td></td><td>t</td></tr></table>",d=c.getElementsByTagName("td"),d[0].style.cssText="padding:0;
margin:0;
border:0;
display:none",ua=0===d[0].offsetHeight,d[0].style.display="",d[1].style.display="none",O.reliableHiddenOffsets=ua&&0===d[0].offsetHeight,c.innerHTML="",c.style.cssText="box-sizing:border-box;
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
O.boxSizing=4===c.offsetWidth,O.doesNotIncludeMarginInBodyOffset=1!==e.offsetTop,b.getComputedStyle&&(O.pixelPosition="1%"!==(b.getComputedStyle(c,null)||{

}).top,O.boxSizingReliable="4px"===(b.getComputedStyle(c,null)||{
width:"4px"
}).width,f=E.createElement("div"),f.style.cssText=c.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
",f.style.marginRight=f.style.width="0",c.style.width="1px",c.appendChild(f),O.reliableMarginRight=!parseFloat((b.getComputedStyle(f,null)||{

}).marginRight)),
"undefined"!=typeof c.style.zoom&&(c.innerHTML="",c.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
width:1px;
padding:1px;
display:inline;
zoom:1",O.inlineBlockNeedsLayout=3===c.offsetWidth,c.style.display="block",c.style.overflow="visible",c.innerHTML="<div></div>",c.firstChild.style.width="5px",O.shrinkWrapBlocks=3!==c.offsetWidth,u.style.zoom=1),e.removeChild(u))
}),ha.removeChild(K),Ia=ga=Ja=Ka=S=ha=K=null,O)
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
},data:function(b,n,d,e){
if(f.acceptData(b)){
var r,A,m=f.expando,g="string"==typeof n,p=b.nodeType,l=p?f.cache:b,j=p?b[m]:b[m]&&m;
if(j&&l[j]&&(e||l[j].data)||!(g&&d===c)){
j||(p?b[m]=j=f.deletedIds.pop()||f.guid++:j=m);
l[j]||(l[j]={

},
p||(l[j].toJSON=f.noop));
if("object"==typeof n||"function"==typeof n)e?l[j]=f.extend(l[j],n):l[j].data=f.extend(l[j].data,n);
return r=l[j],e||(r.data||(r.data={

}),r=r.data),d!==c&&(r[f.camelCase(n)]=d),g?(A=r[n],null==A&&(A=r[f.camelCase(n)])):A=r,A
}
}
},removeData:function(b,c,d){
if(f.acceptData(b)){
var ra,r,A,m=b.nodeType,g=m?f.cache:b,p=m?b[f.expando]:f.expando;
if(g[p]){
if(c&&(ra=d?g[p]:g[p].data)){
f.isArray(c)||(c in ra?c=[c]:(c=f.camelCase(c),c in ra?c=[c]:c=c.split(" ")));
r=0;
for(A=c.length;
r<
A;
r++)delete ra[c[r]];
if(!(d?e:f.isEmptyObject)(ra))return
}if(d||!(delete g[p].data,!e(g[p])))m?f.cleanData([b],!0):f.support.deleteExpando||g!=g.window?delete g[p]:g[p]=null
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
data:function(b,n){
var q,e,r,A,m,g=this[0],p=0,l=null;
if(b===c){
if(this.length&&(l=f.data(g),1===g.nodeType&&!f._data(g,"parsedAttrs"))){
r=
g.attributes;
for(m=r.length;
p<m;
p++)A=r[p].name,A.indexOf("data-")||(A=f.camelCase(A.substring(5)),d(g,A,l[A]));
f._data(g,"parsedAttrs",!0)
}return l
}return"object"==typeof b?this.each(function(){
f.data(this,b)
}):(q=b.split(".",2),q[1]=q[1]?"."+q[1]:"",e=q[1]+"!",f.access(this,function(n){
if(n===c)return l=this.triggerHandler("getData"+e,[q[0]]),l===c&&g&&(l=f.data(g,b),l=d(g,b,l)),l===c&&q[1]?this.data(q[0]):l;
q[1]=n;
this.each(function(){
var c=f(this);
c.triggerHandler("setData"+e,q);
f.data(this,b,
n);
c.triggerHandler("changeData"+e,q)
})
},null,n,1<arguments.length,null,!1))
},removeData:function(b){
return this.each(function(){
f.removeData(this,b)
})
}
});
f.extend({
queue:function(b,c,d){
var e;
if(b)return c=(c||"fx")+"queue",e=f._data(b,c),d&&(!e||f.isArray(d)?e=f._data(b,c,f.makeArray(d)):e.push(d)),e||[]
},dequeue:function(b,c){
c=c||"fx";
var d=f.queue(b,c),e=d.length,r=d.shift(),A=f._queueHooks(b,c),m=function(){
f.dequeue(b,c)
};
"inprogress"===r&&(r=d.shift(),e--);
r&&("fx"===c&&d.unshift("inprogress"),
delete A.stop,r.call(b,m,A));
!e&&A&&A.empty.fire()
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
queue:function(b,n){
var d=2;
return"string"!=typeof b&&(n=b,b="fx",d--),arguments.length<d?f.queue(this[0],b):n===c?this:this.each(function(){
var c=f.queue(this,b,n);
f._queueHooks(this,b);
"fx"===b&&"inprogress"!==c[0]&&f.dequeue(this,b)
})
},dequeue:function(b){
return this.each(function(){
f.dequeue(this,
b)
})
},delay:function(b,c){
return b=f.fx?f.fx.speeds[b]||b:b,c=c||"fx",this.queue(c,function(c,n){
var d=setTimeout(c,b);
n.stop=function(){
clearTimeout(d)
}
})
},clearQueue:function(b){
return this.queue(b||"fx",[])
},promise:function(b,n){
var d,e=1,r=f.Deferred(),A=this,m=this.length,g=function(){
--e||r.resolveWith(A,[A])
};
"string"!=typeof b&&(n=b,b=c);
for(b=b||"fx";
m--;
)(d=f._data(A[m],b+"queueHooks"))&&d.empty&&(e++,d.empty.add(g));
return g(),r.promise(n)
}
});
var ba,Mb,Nb,Ob=/[\t\r\n]/g,Qc=/\r/g,Rc=/^(?:button|input)$/i,
Sc=/^(?:button|input|object|select|textarea)$/i,Tc=/^a(?:rea|)$/i,Pb=/^(?:autofocus|autoplay|async|checked|controls|defer|disabled|hidden|loop|multiple|open|readonly|required|scoped|selected)$/i,Qb=f.support.getSetAttribute;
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
}catch(n){

}
})
},addClass:function(b){
var c,d,e,r,A,m,g;
if(f.isFunction(b))return this.each(function(c){
f(this).addClass(b.call(this,c,this.className))
});
if(b&&"string"==typeof b){
c=b.split(fa);
d=0;
for(e=this.length;
d<e;
d++)if(r=this[d],1===r.nodeType)if(!r.className&&1===c.length)r.className=b;
else{
A=" "+r.className+" ";
m=0;
for(g=c.length;
m<g;
m++)0>A.indexOf(" "+c[m]+" ")&&(A+=c[m]+" ");
r.className=f.trim(A)
}
}return this
},removeClass:function(b){
var n,
d,e,r,A,m,g;
if(f.isFunction(b))return this.each(function(c){
f(this).removeClass(b.call(this,c,this.className))
});
if(b&&"string"==typeof b||b===c){
n=(b||"").split(fa);
m=0;
for(g=this.length;
m<g;
m++)if(e=this[m],1===e.nodeType&&e.className){
d=(" "+e.className+" ").replace(Ob," ");
r=0;
for(A=n.length;
r<A;
r++)for(;
0<=d.indexOf(" "+n[r]+" ");
)d=d.replace(" "+n[r]+" "," ");
e.className=b?f.trim(d):""
}
}return this
},toggleClass:function(b,c){
var d=typeof b,e="boolean"==typeof c;
return f.isFunction(b)?this.each(function(d){
f(this).toggleClass(b.call(this,
d,this.className,c),c)
}):this.each(function(){
if("string"===d)for(var r,A=0,m=f(this),g=c,p=b.split(fa);
r=p[A++];
)g=e?g:!m.hasClass(r),m[g?"addClass":"removeClass"](r);
else if("undefined"===d||"boolean"===d)this.className&&f._data(this,"__className__",this.className),this.className=this.className||!1===b?"":f._data(this,"__className__")||""
})
},hasClass:function(b){
b=" "+b+" ";
for(var c=0,d=this.length;
c<d;
c++)if(1===this[c].nodeType&&0<=(" "+this[c].className+" ").replace(Ob," ").indexOf(b))return!0;

return!1
},val:function(b){
var n,d,e,r=this[0];
if(arguments.length)return e=f.isFunction(b),this.each(function(d){
var q,r=f(this);
if(1===this.nodeType&&(e?q=b.call(this,d,r.val()):q=b,null==q?q="":"number"==typeof q?q+="":f.isArray(q)&&(q=f.map(q,function(b){
return null==b?"":b+""
})),n=f.valHooks[this.type]||f.valHooks[this.nodeName.toLowerCase()],!n||!("set"in n)||n.set(this,q,"value")===c))this.value=q
});
if(r)return n=f.valHooks[r.type]||f.valHooks[r.nodeName.toLowerCase()],n&&"get"in n&&(d=n.get(r,
"value"))!==c?d:(d=r.value,"string"==typeof d?d.replace(Qc,""):null==d?"":d)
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
var c,d,e=b.selectedIndex,r=[],A=b.options,m="select-one"===b.type;
if(0>e)return null;
b=m?e:0;
for(d=m?e+1:A.length;
b<d;
b++)if(c=A[b],c.selected&&(f.support.optDisabled?!c.disabled:null===c.getAttribute("disabled"))&&(!c.parentNode.disabled||!f.nodeName(c.parentNode,"optgroup"))){
c=f(c).val();

if(m)return c;
r.push(c)
}return m&&!r.length&&A.length?f(A[e]).val():r
},set:function(b,c){
var d=f.makeArray(c);
return f(b).find("option").each(function(){
this.selected=0<=f.inArray(f(this).val(),d)
}),d.length||(b.selectedIndex=-1),d
}
}
},attrFn:{

},attr:function(b,n,d,e){
var r,A,m=b.nodeType;
if(b&&!(3===m||8===m||2===m)){
if(e&&f.isFunction(f.fn[n]))return f(b)[n](d);
if("undefined"==typeof b.getAttribute)return f.prop(b,n,d);
(e=1!==m||!f.isXMLDoc(b))&&(n=n.toLowerCase(),A=f.attrHooks[n]||(Pb.test(n)?Mb:
ba));
if(d!==c){
if(null===d){
f.removeAttr(b,n);
return
}return A&&"set"in A&&e&&(r=A.set(b,d,n))!==c?r:(b.setAttribute(n,d+""),d)
}return A&&"get"in A&&e&&null!==(r=A.get(b,n))?r:(r=b.getAttribute(n),null===r?c:r)
}
},removeAttr:function(b,c){
var d,e,r,A,m=0;
if(c&&1===b.nodeType)for(e=c.split(fa);
m<e.length;
m++)(r=e[m])&&(d=f.propFix[r]||r,A=Pb.test(r),A||f.attr(b,r,""),b.removeAttribute(Qb?r:d),A&&d in b&&(b[d]=!1))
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
return ba&&f.nodeName(b,"button")?ba.get(b,c):c in b?b.value:null
},set:function(b,c,d){
if(ba&&f.nodeName(b,"button"))return ba.set(b,c,d);
b.value=c
}
}
},propFix:{
tabindex:"tabIndex",readonly:"readOnly","for":"htmlFor","class":"className",maxlength:"maxLength",cellspacing:"cellSpacing",cellpadding:"cellPadding",rowspan:"rowSpan",colspan:"colSpan",
usemap:"useMap",frameborder:"frameBorder",contenteditable:"contentEditable"
},prop:function(b,n,d){
var e,r,A,m=b.nodeType;
if(b&&!(3===m||8===m||2===m))return A=1!==m||!f.isXMLDoc(b),A&&(n=f.propFix[n]||n,r=f.propHooks[n]),d!==c?r&&"set"in r&&(e=r.set(b,d,n))!==c?e:b[n]=d:r&&"get"in r&&null!==(e=r.get(b,n))?e:b[n]
},propHooks:{
tabIndex:{
get:function(b){
var n=b.getAttributeNode("tabindex");
return n&&n.specified?parseInt(n.value,10):Sc.test(b.nodeName)||Tc.test(b.nodeName)&&b.href?0:c
}
}
}
});
Mb={
get:function(b,
n){
var d,e=f.prop(b,n);
return!0===e||"boolean"!=typeof e&&(d=b.getAttributeNode(n))&&!1!==d.nodeValue?n.toLowerCase():c
},set:function(b,c,d){
var e;
return!1===c?f.removeAttr(b,d):(e=f.propFix[d]||d,e in b&&(b[e]=!0),b.setAttribute(d,d.toLowerCase())),d
}
};
Qb||(Nb={
name:!0,id:!0,coords:!0
},ba=f.valHooks.button={
get:function(b,n){
var d;
return d=b.getAttributeNode(n),d&&(Nb[n]?""!==d.value:d.specified)?d.value:c
},set:function(b,c,d){
var f=b.getAttributeNode(d);
return f||(f=E.createAttribute(d),b.setAttributeNode(f)),
f.value=c+""
}
},f.each(["width","height"],function(b,c){
f.attrHooks[c]=f.extend(f.attrHooks[c],{
set:function(b,u){
if(""===u)return b.setAttribute(c,"auto"),u
}
})
}),f.attrHooks.contenteditable={
get:ba.get,set:function(b,c,d){
""===c&&(c="false");
ba.set(b,c,d)
}
});
f.support.hrefNormalized||f.each(["href","src","width","height"],function(b,n){
f.attrHooks[n]=f.extend(f.attrHooks[n],{
get:function(b){
b=b.getAttribute(n,2);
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
add:function(b,n,d,e,r){
var A,m,g,p,l,j,x,z,t;
if(!(3===b.nodeType||8===b.nodeType||!n||!d||!(A=f._data(b)))){
d.handler&&(x=d,d=x.handler,r=x.selector);

d.guid||(d.guid=f.guid++);
(g=A.events)||(A.events=g={

});
(m=A.handle)||(A.handle=m=function(b){
return"undefined"!=typeof f&&(!b||f.event.triggered!==b.type)?f.event.dispatch.apply(m.elem,arguments):c
},m.elem=b);
n=f.trim(Tb(n)).split(" ");
for(A=0;
A<n.length;
A++){
p=Rb.exec(n[A])||[];
l=p[1];
j=(p[2]||"").split(".").sort();
t=f.event.special[l]||{

};
l=(r?t.delegateType:t.bindType)||l;
t=f.event.special[l]||{

};
p=f.extend({
type:l,origType:p[1],data:e,handler:d,guid:d.guid,selector:r,needsContext:r&&f.expr.match.needsContext.test(r),
namespace:j.join(".")
},x);
z=g[l];
if(!z&&(z=g[l]=[],z.delegateCount=0,!t.setup||!1===t.setup.call(b,e,j,m)))b.addEventListener?b.addEventListener(l,m,!1):b.attachEvent&&b.attachEvent("on"+l,m);
t.add&&(t.add.call(b,p),p.handler.guid||(p.handler.guid=d.guid));
r?z.splice(z.delegateCount++,0,p):z.push(p);
f.event.global[l]=!0
}b=null
}
},global:{

},remove:function(b,c,d,e,r){
var A,m,g,p,l,j,x,z,t,v,B=f.hasData(b)&&f._data(b);
if(B&&(x=B.events)){
c=f.trim(Tb(c||"")).split(" ");
for(A=0;
A<c.length;
A++)if(m=Rb.exec(c[A])||
[],g=p=m[1],m=m[2],g){
z=f.event.special[g]||{

};
g=(e?z.delegateType:z.bindType)||g;
t=x[g]||[];
l=t.length;
m=m?RegExp("(^|\\.)"+m.split(".").sort().join("\\.(?:.*\\.|)")+"(\\.|$)"):null;
for(j=0;
j<t.length;
j++)v=t[j],(r||p===v.origType)&&(!d||d.guid===v.guid)&&(!m||m.test(v.namespace))&&(!e||e===v.selector||"**"===e&&v.selector)&&(t.splice(j--,1),v.selector&&t.delegateCount--,z.remove&&z.remove.call(b,v));
0===t.length&&l!==t.length&&((!z.teardown||!1===z.teardown.call(b,m,B.handle))&&f.removeEvent(b,
g,B.handle),delete x[g])
}else for(g in x)f.event.remove(b,g+c[A],d,e,!0);
f.isEmptyObject(x)&&(delete B.handle,f.removeData(b,"events",!0))
}
},customEvent:{
getData:!0,setData:!0,changeData:!0
},trigger:function(u,d,q,e){
if(!q||3!==q.nodeType&&8!==q.nodeType){
var r,g,m,p,l,j,x,z=u.type||u;
p=[];
if(!Sb.test(z+f.event.triggered)&&(0<=z.indexOf("!")&&(z=z.slice(0,-1),r=!0),0<=z.indexOf(".")&&(p=z.split("."),z=p.shift(),p.sort()),q&&!f.event.customEvent[z]||f.event.global[z]))if(u="object"==typeof u?u[f.expando]?
u:new f.Event(z,u):new f.Event(z),u.type=z,u.isTrigger=!0,u.exclusive=r,u.namespace=p.join("."),u.namespace_re=u.namespace?RegExp("(^|\\.)"+p.join("\\.(?:.*\\.|)")+"(\\.|$)"):null,p=0>z.indexOf(":")?"on"+z:"",q){
if(u.result=c,u.target||(u.target=q),d=null!=d?f.makeArray(d):[],d.unshift(u),l=f.event.special[z]||{

},!(l.trigger&&!1===l.trigger.apply(q,d))){
x=[[q,l.bindType||z]];
if(!e&&!l.noBubble&&!f.isWindow(q)){
g=l.delegateType||z;
r=Sb.test(g+z)?q:q.parentNode;
for(m=q;
r;
r=r.parentNode)x.push([r,g]),
m=r;
m===(q.ownerDocument||E)&&x.push([m.defaultView||m.parentWindow||b,g])
}for(g=0;
g<x.length&&!u.isPropagationStopped();
g++)r=x[g][0],u.type=x[g][1],(j=(f._data(r,"events")||{

})[u.type]&&f._data(r,"handle"))&&j.apply(r,d),(j=p&&r[p])&&f.acceptData(r)&&j.apply&&!1===j.apply(r,d)&&u.preventDefault();
return u.type=z,!e&&!u.isDefaultPrevented()&&(!l._default||!1===l._default.apply(q.ownerDocument,d))&&("click"!==z||!f.nodeName(q,"a"))&&f.acceptData(q)&&p&&q[z]&&("focus"!==z&&"blur"!==z||0!==u.target.offsetWidth)&&
!f.isWindow(q)&&(m=q[p],m&&(q[p]=null),f.event.triggered=z,q[z](),f.event.triggered=c,m&&(q[p]=m)),u.result
}
}else for(g in q=f.cache,q)q[g].events&&q[g].events[z]&&f.event.trigger(u,d,q[g].handle.elem,!0)
}
},dispatch:function(u){
u=f.event.fix(u||b.event);
var d,q,e,r,g,m,p=(f._data(this,"events")||{

})[u.type]||[],l=p.delegateCount,j=Z.call(arguments),z=!u.exclusive&&!u.namespace,x=f.event.special[u.type]||{

},t=[];
j[0]=u;
u.delegateTarget=this;
if(!(x.preDispatch&&!1===x.preDispatch.call(this,u))){
if(l&&
(!u.button||"click"!==u.type))for(q=u.target;
q!=this;
q=q.parentNode||this)if(!0!==q.disabled||"click"!==u.type){
r={

};
g=[];
for(d=0;
d<l;
d++)e=p[d],m=e.selector,r[m]===c&&(r[m]=e.needsContext?0<=f(m,this).index(q):f.find(m,this,null,[q]).length),r[m]&&g.push(e);
g.length&&t.push({
elem:q,matches:g
})
}p.length>l&&t.push({
elem:this,matches:p.slice(l)
});
for(d=0;
d<t.length&&!u.isPropagationStopped();
d++){
r=t[d];
u.currentTarget=r.elem;
for(q=0;
q<r.matches.length&&!u.isImmediatePropagationStopped();
q++)if(e=r.matches[q],
z||!u.namespace&&!e.namespace||u.namespace_re&&u.namespace_re.test(e.namespace))u.data=e.data,u.handleObj=e,e=((f.event.special[e.origType]||{

}).handle||e.handler).apply(r.elem,j),e!==c&&(u.result=e,!1===e&&(u.preventDefault(),u.stopPropagation()))
}return x.postDispatch&&x.postDispatch.call(this,u),u.result
}
},props:"attrChange attrName relatedNode srcElement altKey bubbles cancelable ctrlKey currentTarget eventPhase metaKey relatedTarget shiftKey target timeStamp view which".split(" "),fixHooks:{

},
keyHooks:{
props:["char","charCode","key","keyCode"],filter:function(b,c){
return null==b.which&&(b.which=null!=c.charCode?c.charCode:c.keyCode),b
}
},mouseHooks:{
props:"button buttons clientX clientY fromElement offsetX offsetY pageX pageY screenX screenY toElement".split(" "),filter:function(b,d){
var f,e,r,g=d.button,m=d.fromElement;
return null==b.pageX&&null!=d.clientX&&(f=b.target.ownerDocument||E,e=f.documentElement,r=f.body,b.pageX=d.clientX+(e&&e.scrollLeft||r&&r.scrollLeft||0)-(e&&e.clientLeft||
r&&r.clientLeft||0),b.pageY=d.clientY+(e&&e.scrollTop||r&&r.scrollTop||0)-(e&&e.clientTop||r&&r.clientTop||0)),!b.relatedTarget&&m&&(b.relatedTarget=m===b.target?d.toElement:m),!b.which&&g!==c&&(b.which=g&1?1:g&2?3:g&4?2:0),b
}
},fix:function(b){
if(b[f.expando])return b;
var c,d,e=b,r=f.event.fixHooks[b.type]||{

},g=r.props?this.props.concat(r.props):this.props;
b=f.Event(e);
for(c=g.length;
c;
)d=g[--c],b[d]=e[d];
return b.target||(b.target=e.srcElement||E),3===b.target.nodeType&&(b.target=b.target.parentNode),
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
f.removeEvent=E.removeEventListener?function(b,c,d){
b.removeEventListener&&b.removeEventListener(c,d,!1)
}:function(b,c,d){
c="on"+c;
b.detachEvent&&("undefined"==typeof b[c]&&(b[c]=null),b.detachEvent(c,d))
};
f.Event=function(b,c){
if(this instanceof f.Event)b&&b.type?(this.originalEvent=b,this.type=b.type,this.isDefaultPrevented=b.defaultPrevented||!1===b.returnValue||b.getPreventDefault&&b.getPreventDefault()?j:g):this.type=b,c&&f.extend(this,c),this.timeStamp=b&&b.timeStamp||f.now(),
this[f.expando]=!0;
else return new f.Event(b,c)
};
f.Event.prototype={
preventDefault:function(){
this.isDefaultPrevented=j;
var b=this.originalEvent;
b&&(b.preventDefault?b.preventDefault():b.returnValue=!1)
},stopPropagation:function(){
this.isPropagationStopped=j;
var b=this.originalEvent;
b&&(b.stopPropagation&&b.stopPropagation(),b.cancelBubble=!0)
},stopImmediatePropagation:function(){
this.isImmediatePropagationStopped=j;
this.stopPropagation()
},isDefaultPrevented:g,isPropagationStopped:g,isImmediatePropagationStopped:g
};

f.each({
mouseenter:"mouseover",mouseleave:"mouseout"
},function(b,c){
f.event.special[b]={
delegateType:c,bindType:c,handle:function(b){
var u,d=b.relatedTarget,e=b.handleObj;
if(!d||d!==this&&!f.contains(this,d))b.type=e.origType,u=e.handler.apply(this,arguments),b.type=c;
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
0===d++&&E.addEventListener(b,e,!0)
},teardown:function(){
0===--d&&E.removeEventListener(b,e,!0)
}
}
});
f.fn.extend({
on:function(b,d,q,e,r){
var A,m;
if("object"==typeof b){
"string"!=typeof d&&(q=q||d,d=c);
for(m in b)this.on(m,d,q,b[m],r);
return this
}null==q&&null==e?(e=d,q=d=c):null==e&&("string"==typeof d?(e=q,q=c):(e=q,q=d,d=c));
if(!1===e)e=g;
else if(!e)return this;
return 1===r&&(A=e,e=function(b){
return f().off(b),A.apply(this,arguments)
},e.guid=A.guid||(A.guid=f.guid++)),this.each(function(){
f.event.add(this,
b,e,q,d)
})
},one:function(b,c,d,f){
return this.on(b,c,d,f,1)
},off:function(b,d,q){
var e,r;
if(b&&b.preventDefault&&b.handleObj)return e=b.handleObj,f(b.delegateTarget).off(e.namespace?e.origType+"."+e.namespace:e.origType,e.selector,e.handler),this;
if("object"==typeof b){
for(r in b)this.off(r,d,b[r]);
return this
}if(!1===d||"function"==typeof d)q=d,d=c;
return!1===q&&(q=g),this.each(function(){
f.event.remove(this,b,q,d)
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
var q=(f._data(this,"lastToggle"+b.guid)||0)%e;
return f._data(this,"lastToggle"+b.guid,q+1),d.preventDefault(),c[q].apply(this,arguments)||!1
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
var Xc=b,G=function(b,c,d,f){
d=d||[];
c=c||W;
var e,g,m,p,l=c.nodeType;
if(!b||"string"!=typeof b)return d;
if(1!==l&&9!==l)return[];
m=Ma(c);
if(!m&&!f&&(e=Yc.exec(b)))if(p=e[1])if(9===l){
g=c.getElementById(p);
if(!g||!g.parentNode)return d;
if(g.id===p)return d.push(g),d
}else{
if(c.ownerDocument&&
(g=c.ownerDocument.getElementById(p))&&Ub(c,g)&&g.id===p)return d.push(g),d
}else{
if(e[2])return na.apply(d,oa.call(c.getElementsByTagName(b),0)),d;
if((p=e[3])&&Vb&&c.getElementsByClassName)return na.apply(d,oa.call(c.getElementsByClassName(p),0)),d
}return hb(b.replace(Na,"$1"),c,d,f,m)
},va=function(b){
return function(c){
return"input"===c.nodeName.toLowerCase()&&c.type===b
}
},Wb=function(b){
return function(c){
var d=c.nodeName.toLowerCase();
return("input"===d||"button"===d)&&c.type===b
}
},ia=function(b){
return X(function(c){
return c=
+c,X(function(d,f){
for(var e,g=b([],d.length,c),m=g.length;
m--;
)d[e=g[m]]&&(d[e]=!(f[e]=d[e]))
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
var d,f,e,g,m,p,l;
if(m=Xb[N][b])return c?0:m.slice(0);
m=b;
p=[];
for(l=H.preFilter;
m;
){
if(!d||(f=Zc.exec(m)))f&&(m=m.slice(f[0].length)),p.push(e=[]);
d=!1;
if(f=$c.exec(m))e.push(d=new Yb(f.shift())),m=m.slice(d.length),d.type=f[0].replace(Na," ");
for(g in H.filter)(f=Pa[g].exec(m))&&
(!l[g]||(f=l[g](f,W,!0)))&&(e.push(d=new Yb(f.shift())),m=m.slice(d.length),d.type=g,d.matches=f);
if(!d)break
}return c?m.length:m?G.error(b):Xb(b,p).slice(0)
},jb=function(b,c,d){
var f=c.dir,e=d&&"parentNode"===c.dir,g=ad++;
return c.first?function(c,d,n){
for(;
c=c[f];
)if(e||1===c.nodeType)return b(c,d,n)
}:function(c,d,n){
if(n)for(;
c=c[f];
){
if((e||1===c.nodeType)&&b(c,d,n))return c
}else for(var q,p=wa+" "+g+" ",l=p+ib;
c=c[f];
)if(e||1===c.nodeType){
if((q=c[N])===l)return c.sizset;
if("string"==typeof q&&
0===q.indexOf(p)){
if(c.sizset)return c
}else{
c[N]=l;
if(b(c,d,n))return c.sizset=!0,c;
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
for(var g,m=[],p=0,l=b.length,j=null!=c;
p<l;
p++)if(g=b[p])if(!d||d(g,f,e))m.push(g),j&&c.push(p);
return m
},lb=function(b,c,d,f,e,g){
return f&&!f[N]&&(f=lb(f)),e&&!e[N]&&(e=lb(e,g)),X(function(g,p,l,A){
if(!g||!e){
var j,x,z=[],t=[],v=p.length;
if(!(x=g)){
x=c||"*";
var B=
l.nodeType?[l]:l,s=[];
j=0;
for(var C=B.length;
j<C;
j++)G(x,B[j],s,g);
x=s
}B=b&&(g||!c)?Ra(x,z,b,l,A):x;
s=d?e||(g?b:v||f)?[]:p:B;
d&&d(B,s,l,A);
if(f){
x=Ra(s,t);
f(x,[],l,A);
for(l=x.length;
l--;
)if(j=x[l])s[t[l]]=!(B[t[l]]=j)
}if(g)for(l=b&&s.length;
l--;
){
if(j=s[l])g[z[l]]=!(p[z[l]]=j)
}else s=Ra(s===p?s.splice(v,s.length):s),e?e(null,p,s,A):na.apply(p,s)
}
})
},mb=function(b){
var c,d,f,e=b.length,g=H.relative[b[0].type];
d=g||H.relative[" "];
for(var m=g?1:0,p=jb(function(b){
return b===c
},d,!0),l=jb(function(b){
return-1<
Zb.call(c,b)
},d,!0),j=[function(b,d,u){
return!g&&(u||d!==Sa)||((c=d).nodeType?p(b,d,u):l(b,d,u))
}];
m<e;
m++)if(d=H.relative[b[m].type])j=[jb(kb(j),d)];
else{
d=H.filter[b[m].type].apply(null,b[m].matches);
if(d[N]){
for(f=++m;
f<e&&!H.relative[b[f].type];
f++);
return lb(1<m&&kb(j),1<m&&b.slice(0,m-1).join("").replace(Na,"$1"),d,m<f&&mb(b.slice(m,f)),f<e&&mb(b=b.slice(f)),f<e&&b.join(""))
}j.push(d)
}return kb(j)
},hb=function(b,c,d,f,e){
var g,m,p,l,j=Qa(b);
if(!f&&1===j.length){
m=j[0]=j[0].slice(0);
if(2<m.length&&
"ID"===(p=m[0]).type&&9===c.nodeType&&!e&&H.relative[m[1].type]){
c=H.find.ID(p.matches[0].replace(ja,""),c,e)[0];
if(!c)return d;
b=b.slice(m.shift().length)
}for(g=Pa.POS.test(b)?-1:m.length-1;
0<=g;
g--){
p=m[g];
if(H.relative[l=p.type])break;
if(l=H.find[l])if(f=l(p.matches[0].replace(ja,""),nb.test(m[0].type)&&c.parentNode||c,e)){
m.splice(g,1);
b=f.length&&m.join("");
if(!b)return na.apply(d,oa.call(f,0)),d;
break
}
}
}return ob(b,j)(f,c,e,d,nb.test(b)),d
},$b=function(){

},ib,pb,H,Ta,Ma,Ub,ob,qb,xa,Sa,ac=!0,
N=("sizcache"+Math.random()).replace(".",""),Yb=String,W=Xc.document,V=W.documentElement,wa=0,ad=0,bd=[].pop,na=[].push,oa=[].slice,Zb=[].indexOf||function(b){
for(var c=0,d=this.length;
c<d;
c++)if(this[c]===b)return c;
return-1
},X=function(b,c){
return b[N]=null==c||c,b
},rb=function(){
var b={

},c=[];
return X(function(d,f){
return c.push(d)>H.cacheLength&&delete b[c.shift()],b[d]=f
},b)
},bc=rb(),Xb=rb(),cc=rb(),dc="\\[[\\x20\\t\\r\\n\\f]*((?:\\\\.|[-\\w]|[^\\x00-\\xa0])+)[\\x20\\t\\r\\n\\f]*(?:([*^$|!~]?=)[\\x20\\t\\r\\n\\f]*(?:(['\"])((?:\\\\.|[^\\\\])*?)\\3|("+
"(?:\\\\.|[-\\w]|[^\\x00-\\xa0])+".replace("w","w#")+")|)|)[\\x20\\t\\r\\n\\f]*\\]",sb=":((?:\\\\.|[-\\w]|[^\\x00-\\xa0])+)(?:\\((?:(['\"])((?:\\\\.|[^\\\\])*?)\\2|([^()[\\]]*|(?:(?:"+dc+")|[^:]|\\\\.)*|.*))\\)|)",Na=/^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,Zc=/^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,$c=/^[\x20\t\r\n\f]*([\x20\t\r\n\f>+~])[\x20\t\r\n\f]*/,cd=RegExp(sb),Yc=/^(?:#([\w\-]+)|(\w+)|\.([\w\-]+))$/,nb=/[\x20\t\r\n\f]*[+~]/,dd=/h\d/i,ed=/input|select|textarea|button/i,ja=/\\(?!\\)/g,
Pa={
ID:/^#((?:\\.|[-\w]|[^\x00-\xa0])+)/,CLASS:/^\.((?:\\.|[-\w]|[^\x00-\xa0])+)/,NAME:/^\[name=['"]?((?:\\.|[-\w]|[^\x00-\xa0])+)['"]?\]/,TAG:RegExp("^("+"(?:\\\\.|[-\\w]|[^\\x00-\\xa0])+".replace("w","w*")+")"),ATTR:RegExp("^"+dc),PSEUDO:RegExp("^"+sb),POS:/:(even|odd|eq|gt|lt|nth|first|last)(?:\([\x20\t\r\n\f]*((?:-\d)?\d*)[\x20\t\r\n\f]*\)|)(?=[^-]|$)/i,CHILD:RegExp("^:(only|nth|first|last)-child(?:\\([\\x20\\t\\r\\n\\f]*(even|odd|(([+-]|)(\\d*)n|)[\\x20\\t\\r\\n\\f]*(?:([+-]|)[\\x20\\t\\r\\n\\f]*(\\d+)|))[\\x20\\t\\r\\n\\f]*\\)|)",
"i"),needsContext:RegExp("^[\\x20\\t\\r\\n\\f]*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\\([\\x20\\t\\r\\n\\f]*((?:-\\d)?\\d*)[\\x20\\t\\r\\n\\f]*\\)|)(?=[^-]|$)","i")
},ca=function(b){
var c=W.createElement("div");
try{
return b(c)
}catch(d){
return!1
}finally{

}
},fd=ca(function(b){
return b.appendChild(W.createComment("")),!b.getElementsByTagName("*").length
}),gd=ca(function(b){
return b.innerHTML="<a href='#'></a>",b.firstChild&&"undefined"!==typeof b.firstChild.getAttribute&&"#"===b.firstChild.getAttribute("href")
}),
hd=ca(function(b){
b.innerHTML="<select></select>";
b=typeof b.lastChild.getAttribute("multiple");
return"boolean"!==b&&"string"!==b
}),Vb=ca(function(b){
return b.innerHTML="<div class='hidden e'></div><div class='hidden'></div>",!b.getElementsByClassName||!b.getElementsByClassName("e").length?!1:(b.lastChild.className="e",2===b.getElementsByClassName("e").length)
}),id=ca(function(b){
b.id=N+0;
b.innerHTML="<a name='"+N+"'></a><div name='"+N+"'></div>";
V.insertBefore(b,V.firstChild);
var c=W.getElementsByName&&
W.getElementsByName(N).length===2+W.getElementsByName(N+0).length;
return pb=!W.getElementById(N),V.removeChild(b),c
});
try{
oa.call(V.childNodes,0)[0].nodeType
}catch(Sd){
oa=function(b){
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
Ta=G.getText=function(b){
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
Ma=G.isXML=function(b){
return(b=b&&(b.ownerDocument||b).documentElement)?"HTML"!==b.nodeName:!1
};
Ub=G.contains=V.contains?function(b,c){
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
G.attr=function(b,c){
var d,f=Ma(b);
return f||(c=c.toLowerCase()),(d=H.attrHandle[c])?d(b):f||hd?b.getAttribute(c):(d=b.getAttributeNode(c),d?"boolean"==typeof b[c]?b[c]?c:null:d.specified?d.value:null:null)
};
H=G.selectors={
cacheLength:50,createPseudo:X,match:Pa,attrHandle:gd?{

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
return b[1]=b[1].replace(ja,""),b[3]=(b[4]||b[5]||"").replace(ja,""),"~="===b[2]&&(b[3]=" "+b[3]+" "),b.slice(0,4)
},CHILD:function(b){
return b[1]=b[1].toLowerCase(),"nth"===b[1]?(b[2]||G.error(b[0]),b[3]=+(b[3]?b[4]+(b[5]||1):
2*("even"===b[2]||"odd"===b[2])),b[4]=+(b[6]+b[7]||"odd"===b[2])):b[2]&&G.error(b[0]),b
},PSEUDO:function(b){
var c,d;
if(Pa.CHILD.test(b[0]))return null;
if(b[3])b[2]=b[3];
else if(c=b[4])cd.test(c)&&(d=Qa(c,!0))&&(d=c.indexOf(")",c.length-d)-c.length)&&(c=c.slice(0,d),b[0]=b[0].slice(0,d)),b[2]=c;
return b.slice(0,3)
}
},filter:{
ID:pb?function(b){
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
var c=bc[N][b];
return c||(c=bc(b,RegExp("(^|[\\x20\\t\\r\\n\\f])"+b+"([\\x20\\t\\r\\n\\f]|$)"))),function(b){
return c.test(b.className||"undefined"!==typeof b.getAttribute&&b.getAttribute("class")||"")
}
},ATTR:function(b,c,d){
return function(f){
f=G.attr(f,b);
return null==f?"!="===c:c?(f+="","="===
c?f===d:"!="===c?f!==d:"^="===c?d&&0===f.indexOf(d):"*="===c?d&&-1<f.indexOf(d):"$="===c?d&&f.substr(f.length-d.length)===d:"~="===c?-1<(" "+f+" ").indexOf(d):"|="===c?f===d||f.substr(0,d.length+1)===d+"-":!1):!0
}
},CHILD:function(b,c,d,f){
return"nth"===b?function(b){
var c,u;
c=b.parentNode;
if(1===d&&0===f)return!0;
if(c){
u=0;
for(c=c.firstChild;
c&&!(1===c.nodeType&&(u++,b===c));
c=c.nextSibling);

}return u-=f,u===d||0===u%d&&0<=u/d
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
var d,f=H.pseudos[b]||H.setFilters[b.toLowerCase()]||G.error("unsupported pseudo: "+b);
return f[N]?f(c):1<f.length?(d=[b,b,"",c],H.setFilters.hasOwnProperty(b.toLowerCase())?X(function(b,d){
for(var u,e=f(b,c),q=e.length;
q--;
)u=Zb.call(b,e[q]),b[u]=!(d[u]=e[q])
}):function(b){
return f(b,0,d)
}):f
}
},pseudos:{
not:X(function(b){
var c=[],d=[],f=ob(b.replace(Na,"$1"));

return f[N]?X(function(b,c,d,u){
u=f(b,null,u,[]);
for(var e=b.length;
e--;
)if(d=u[e])b[e]=!(c[e]=d)
}):function(b,u,e){
return c[0]=b,f(c,null,e,d),!d.pop()
}
}),has:X(function(b){
return function(c){
return 0<G(b,c).length
}
}),contains:X(function(b){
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
return!H.pseudos.empty(b)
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
qb=V.compareDocumentPosition?function(b,c){
return b===c?(xa=!0,0):(!b.compareDocumentPosition||!c.compareDocumentPosition?b.compareDocumentPosition:b.compareDocumentPosition(c)&4)?-1:1
}:function(b,c){
if(b===c)return xa=
!0,0;
if(b.sourceIndex&&c.sourceIndex)return b.sourceIndex-c.sourceIndex;
var d,f,e=[],g=[];
d=b.parentNode;
f=c.parentNode;
var m=d;
if(d===f)return Oa(b,c);
if(!d)return-1;
if(!f)return 1;
for(;
m;
)e.unshift(m),m=m.parentNode;
for(m=f;
m;
)g.unshift(m),m=m.parentNode;
d=e.length;
f=g.length;
for(m=0;
m<d&&m<f;
m++)if(e[m]!==g[m])return Oa(e[m],g[m]);
return m===d?Oa(b,g[m],-1):Oa(e[m],c,1)
};
[0,0].sort(qb);
ac=!xa;
G.uniqueSort=function(b){
var c,d=1;
xa=ac;
b.sort(qb);
if(xa)for(;
c=b[d];
d++)c===b[d-1]&&b.splice(d--,1);

return b
};
G.error=function(b){
throw Error("Syntax error, unrecognized expression: "+b);

};
ob=G.compile=function(b,c){
var d,f=[],e=[],g=cc[N][b];
if(!g){
c||(c=Qa(b));
for(d=c.length;
d--;
)g=mb(c[d]),g[N]?f.push(g):e.push(g);
var m=0<f.length,p=0<e.length,l=function(b,c,d,u,n){
var q,g,j=[],A=0,x="0",z=b&&[],t=null!=n,v=Sa,B=b||p&&H.find.TAG("*",n&&c.parentNode||c),s=wa+=null==v?1:Math.E;
for(t&&(Sa=c!==W&&c,ib=l.el);
null!=(n=B[x]);
x++){
if(p&&n){
for(q=0;
g=e[q];
q++)if(g(n,c,d)){
u.push(n);
break
}t&&(wa=s,ib=
++l.el)
}m&&((n=!g&&n)&&A--,b&&z.push(n))
}A+=x;
if(m&&x!==A){
for(q=0;
g=f[q];
q++)g(z,j,c,d);
if(b){
if(0<A)for(;
x--;
)!z[x]&&!j[x]&&(j[x]=bd.call(u));
j=Ra(j)
}na.apply(u,j);
t&&!b&&0<j.length&&1<A+f.length&&G.uniqueSort(u)
}return t&&(wa=s,Sa=v),z
};
d=(l.el=0,m?X(l):l);
g=cc(b,d)
}return g
};
if(W.querySelectorAll){
var ec,jd=hb,kd=/'|\\/g,ld=/\=[\x20\t\r\n\f]*([^'"\]]*)[\x20\t\r\n\f]*\]/g,Y=[":focus"],Ua=[":active",":focus"],Va=V.matchesSelector||V.mozMatchesSelector||V.webkitMatchesSelector||V.oMatchesSelector||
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
hb=function(b,c,d,f,e){
if(!f&&!e&&(!Y||!Y.test(b))){
var g,m,p=!0,l=N;
m=c;
g=9===c.nodeType&&b;
if(1===c.nodeType&&"object"!==c.nodeName.toLowerCase()){
g=Qa(b);
(p=c.getAttribute("id"))?l=p.replace(kd,"\\$&"):c.setAttribute("id",l);
l="[id='"+l+"'] ";
for(m=g.length;
m--;
)g[m]=l+g[m].join("");
m=nb.test(b)&&c.parentNode||c;
g=g.join(",")
}if(g)try{
return na.apply(d,oa.call(m.querySelectorAll(g),0)),d
}catch(j){

}finally{
p||c.removeAttribute("id")
}
}return jd(b,c,d,f,e)
};
Va&&
(ca(function(b){
ec=Va.call(b,"div");
try{
Va.call(b,"[test!='']:sizzle"),Ua.push("!=",sb)
}catch(c){

}
}),Ua=RegExp(Ua.join("|")),G.matchesSelector=function(b,c){
c=c.replace(ld,"='$1']");
if(!Ma(b)&&!Ua.test(c)&&(!Y||!Y.test(c)))try{
var d=Va.call(b,c);
if(d||ec||b.document&&11!==b.document.nodeType)return d
}catch(f){

}return 0<G(c,null,null,[b]).length
})
}H.pseudos.nth=H.pseudos.eq;
H.filters=$b.prototype=H.pseudos;
H.setFilters=new $b;
G.attr=f.attr;
f.find=G;
f.expr=G.selectors;
f.expr[":"]=f.expr.pseudos;
f.unique=
G.uniqueSort;
f.text=G.getText;
f.isXMLDoc=G.isXML;
f.contains=G.contains;
var md=/Until$/,nd=/^(?:parents|prev(?:Until|All))/,wc=/^.[^:#\[\.,]*$/,fc=f.expr.match.needsContext,od={
children:!0,contents:!0,next:!0,prev:!0
};
f.fn.extend({
find:function(b){
var c,d,e,g,p,m,l=this;
if("string"!=typeof b)return f(b).filter(function(){
c=0;
for(d=l.length;
c<d;
c++)if(f.contains(l[c],this))return!0
});
m=this.pushStack("","find",b);
c=0;
for(d=this.length;
c<d;
c++)if(e=m.length,f.find(b,this[c],m),0<c)for(g=e;
g<m.length;
g++)for(p=
0;
p<e;
p++)if(m[p]===m[g]){
m.splice(g--,1);
break
}return m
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
for(var d,e=0,g=this.length,
p=[],m=fc.test(b)||"string"!=typeof b?f(b,c||this.context):0;
e<g;
e++)for(d=this[e];
d&&d.ownerDocument&&d!==c&&11!==d.nodeType;
){
if(m?-1<m.index(d):f.find.matchesSelector(d,b)){
p.push(d);
break
}d=d.parentNode
}return p=1<p.length?f.unique(p):p,this.pushStack(p,"closest",b)
},index:function(b){
return b?"string"==typeof b?f.inArray(this[0],f(b)):f.inArray(b.jquery?b[0]:b,this):this[0]&&this[0].parentNode?this.prevAll().length:-1
},add:function(b,c){
var d="string"==typeof b?f(b,c):f.makeArray(b&&b.nodeType?
[b]:b),e=f.merge(this.get(),d);
return this.pushStack(s(d[0])||s(e[0])?e:f.unique(e))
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
return l(b,"nextSibling")
},prev:function(b){
return l(b,"previousSibling")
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
(e=d),e&&"string"==typeof e&&(g=f.filter(e,g)),g=1<this.length&&!od[b]?f.unique(g):g,1<this.length&&nd.test(b)&&(g=g.reverse()),this.pushStack(g,b,Z.call(arguments).join(","))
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
}>\s*$/g,T={
option:[1,"<select multiple='multiple'>","</select>"],legend:[1,"<fieldset>","</fieldset>"],thead:[1,"<table>","</table>"],tr:[2,"<table><tbody>","</tbody></table>"],td:[3,"<table><tbody><tr>","</tr></tbody></table>"],col:[2,"<table><tbody></tbody><colgroup>","</colgroup></table>"],area:[1,"<map>","</map>"],_default:[0,"",""]
},jc=C(E),vb=jc.appendChild(E.createElement("div"));
T.optgroup=
T.option;
T.tbody=T.tfoot=T.colgroup=T.caption=T.thead;
T.th=T.td;
f.support.htmlSerialize||(T._default=[1,"X<div>","</div>"]);
f.fn.extend({
text:function(b){
return f.access(this,function(b){
return b===c?f.text(this):this.empty().append((this[0]&&this[0].ownerDocument||E).createTextNode(b))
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
if(!s(this[0]))return this.domManip(arguments,!1,function(b){
this.parentNode.insertBefore(b,this)
});
if(arguments.length){
var b=f.clean(arguments);
return this.pushStack(f.merge(b,
this),"before",this.selector)
}
},after:function(){
if(!s(this[0]))return this.domManip(arguments,!1,function(b){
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
!T[(hc.exec(b)||["",""])[1].toLowerCase()]){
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
return s(this[0])?this.length?this.pushStack(f(f.isFunction(b)?b():b),"replaceWith",b):this:f.isFunction(b)?this.each(function(c){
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
var g,p,l,m=0,j=b[0],x=[],z=this.length;
if(!f.support.checkClone&&1<z&&"string"==typeof j&&ic.test(j))return this.each(function(){
f(this).domManip(b,d,e)
});
if(f.isFunction(j))return this.each(function(g){
var m=f(this);
b[0]=j.call(this,g,d?m.html():c);
m.domManip(b,d,e)
});
if(this[0]){
g=f.buildFragment(b,this,x);
l=g.fragment;

p=l.firstChild;
1===l.childNodes.length&&(l=p);
if(p){
d=d&&f.nodeName(p,"tr");
for(g=g.cacheable||z-1;
m<z;
m++)e.call(d&&f.nodeName(this[m],"table")?this[m].getElementsByTagName("tbody")[0]||this[m].appendChild(this[m].ownerDocument.createElement("tbody")):this[m],m===g?l:f.clone(l,!0,!0))
}l=p=null;
x.length&&f.each(x,function(b,c){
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
var g,p,l,m=b[0];
return d=d||E,d=!d.nodeType&&d[0]||d,d=d.ownerDocument||d,1===b.length&&"string"==typeof m&&512>m.length&&d===E&&"<"===m.charAt(0)&&!td.test(m)&&(f.support.checkClone||!ic.test(m))&&(f.support.html5Clone||!ub.test(m))&&(p=!0,g=f.fragments[m],l=g!==c),g||(g=d.createDocumentFragment(),f.clean(b,d,g,e),p&&(f.fragments[m]=l&&g)),{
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
var m=d.length;
e=1===this.length&&this[0].parentNode;
if((null==e||e&&11===e.nodeType&&1===e.childNodes.length)&&1===m)return d[c](this[0]),this;
for(;
g<m;
g++)e=(0<g?this.clone(!0):this).get(),f(d[g])[c](e),p=p.concat(e);
return this.pushStack(p,b,d.selector)
}
});
f.extend({
clone:function(b,c,d){
var e,g,p,m;
f.support.html5Clone||f.isXMLDoc(b)||!ub.test("<"+b.nodeName+
">")?m=b.cloneNode(!0):(vb.innerHTML=b.outerHTML,vb.removeChild(m=vb.firstChild));
if((!f.support.noCloneEvent||!f.support.noCloneChecked)&&(1===b.nodeType||11===b.nodeType)&&!f.isXMLDoc(b)){
v(b,m);
e=D(b);
g=D(m);
for(p=0;
e[p];
++p)g[p]&&v(e[p],g[p])
}if(c&&(B(b,m),d)){
e=D(b);
g=D(m);
for(p=0;
e[p];
++p)B(e[p],g[p])
}return m
},clean:function(b,c,d,e){
var g,p,m,l,j,x,z,t=c===E&&jc,v=[];
if(!c||"undefined"==typeof c.createDocumentFragment)c=E;
for(g=0;
null!=(m=b[g]);
g++)if("number"==typeof m&&(m+=""),m){
if("string"==
typeof m)if(rd.test(m)){
t=t||C(c);
x=c.createElement("div");
t.appendChild(x);
m=m.replace(gc,"<$1></$2>");
p=(hc.exec(m)||["",""])[1].toLowerCase();
l=T[p]||T._default;
j=l[0];
for(x.innerHTML=l[1]+m+l[2];
j--;
)x=x.lastChild;
if(!f.support.tbody){
j=qd.test(m);
l="table"===p&&!j?x.firstChild&&x.firstChild.childNodes:"<table>"===l[1]&&!j?x.childNodes:[];
for(p=l.length-1;
0<=p;
--p)f.nodeName(l[p],"tbody")&&!l[p].childNodes.length&&l[p].parentNode.removeChild(l[p])
}!f.support.leadingWhitespace&&tb.test(m)&&x.insertBefore(c.createTextNode(tb.exec(m)[0]),
x.firstChild);
m=x.childNodes;
x.parentNode.removeChild(x)
}else m=c.createTextNode(m);
m.nodeType?v.push(m):f.merge(v,m)
}x&&(m=x=t=null);
if(!f.support.appendChecked)for(g=0;
null!=(m=v[g]);
g++)f.nodeName(m,"input")?F(m):"undefined"!=typeof m.getElementsByTagName&&f.grep(m.getElementsByTagName("input"),F);
if(d){
b=function(b){
if(!b.type||ud.test(b.type))return e?e.push(b.parentNode?b.parentNode.removeChild(b):b):d.appendChild(b)
};
for(g=0;
null!=(m=v[g]);
g++)if(!f.nodeName(m,"script")||!b(m))d.appendChild(m),
"undefined"!=typeof m.getElementsByTagName&&(z=f.grep(f.merge([],m.getElementsByTagName("script")),b),v.splice.apply(v,[g+1,0].concat(z)),g+=z.length)
}return v
},cleanData:function(b,c){
for(var d,e,g,p,m=0,l=f.expando,j=f.cache,x=f.support.deleteExpando,z=f.event.special;
null!=(g=b[m]);
m++)if(c||f.acceptData(g))if(d=(e=g[l])&&j[e]){
if(d.events)for(p in d.events)z[p]?f.event.remove(g,p):f.removeEvent(g,p,d.handle);
j[e]&&(delete j[e],x?delete g[l]:g.removeAttribute?g.removeAttribute(l):g[l]=null,f.deletedIds.push(e))
}
}
});

var Wa,da;
f.uaMatch=function(b){
b=b.toLowerCase();
b=/(chrome)[ \/]([\w.]+)/.exec(b)||/(webkit)[ \/]([\w.]+)/.exec(b)||/(opera)(?:.*version|)[ \/]([\w.]+)/.exec(b)||/(msie) ([\w.]+)/.exec(b)||0>b.indexOf("compatible")&&/(mozilla)(?:.*? rv:([\w.]+)|)/.exec(b)||[];
return{
browser:b[1]||"",version:b[2]||"0"
}
};
Wa=f.uaMatch(Bc.userAgent);
da={

};
Wa.browser&&(da[Wa.browser]=!0,da.version=Wa.version);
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
var c=b(E);
return b
};
var P,la,ma,wb=/alpha\([^)]*\)/i,wd=/opacity=([^)]*)/,xd=/^(top|right|bottom|left)$/,yd=/^(none|table(?!-c[ea]).+)/,kc=/^margin/,xc=RegExp("^("+Ga+")(.*)$","i"),za=RegExp("^("+Ga+")(?!px)[a-z%]+$","i"),zd=RegExp("^([-+])=("+Ga+")","i"),Za={

},Ad={
position:"absolute",
visibility:"hidden",display:"block"
},lc={
letterSpacing:0,fontWeight:400
},ea=["Top","Right","Bottom","Left"],Bb=["Webkit","O","Moz","ms"],Bd=f.fn.toggle;
f.fn.extend({
css:function(b,d){
return f.access(this,function(b,d,e){
return e!==c?f.style(b,d,e):f.css(b,d)
},b,d,1<arguments.length)
},show:function(){
return z(this,!0)
},hide:function(){
return z(this)
},toggle:function(b,c){
var d="boolean"==typeof b;
return f.isFunction(b)&&f.isFunction(c)?Bd.apply(this,arguments):this.each(function(){
(d?b:x(this))?f(this).show():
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
},style:function(b,d,e,g){
if(b&&!(3===b.nodeType||8===b.nodeType||!b.style)){
var l,j,m,x=f.camelCase(d),z=b.style;
d=f.cssProps[x]||(f.cssProps[x]=p(z,x));
m=f.cssHooks[d]||f.cssHooks[x];
if(e===c)return m&&"get"in m&&(l=m.get(b,
!1,g))!==c?l:z[d];
j=typeof e;
"string"===j&&(l=zd.exec(e))&&(e=(l[1]+1)*l[2]+parseFloat(f.css(b,d)),j="number");
if(!(null==e||"number"===j&&isNaN(e)))if("number"===j&&!f.cssNumber[x]&&(e+="px"),!m||!("set"in m)||(e=m.set(b,e,g))!==c)try{
z[d]=e
}catch(t){

}
}
},css:function(b,d,e,g){
var l,j,m,x=f.camelCase(d);
return d=f.cssProps[x]||(f.cssProps[x]=p(b.style,x)),m=f.cssHooks[d]||f.cssHooks[x],m&&"get"in m&&(l=m.get(b,!0,g)),l===c&&(l=P(b,d)),"normal"===l&&d in lc&&(l=lc[d]),e||g!==c?(j=parseFloat(l),e||
f.isNumeric(j)?j||0:l):l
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
var e,g,p,l,m=b.getComputedStyle(c,null),j=c.style;
return m&&(e=m[d],""===e&&!f.contains(c.ownerDocument,c)&&(e=f.style(c,d)),za.test(e)&&kc.test(d)&&(g=j.width,p=j.minWidth,l=j.maxWidth,j.minWidth=j.maxWidth=j.width=e,e=m.width,j.width=g,j.minWidth=p,j.maxWidth=l)),e
}:E.documentElement.currentStyle&&(P=function(b,
c){
var d,f,e=b.currentStyle&&b.currentStyle[c],g=b.style;
return null==e&&g&&g[c]&&(e=g[c]),za.test(e)&&!xd.test(c)&&(d=g.left,f=b.runtimeStyle&&b.runtimeStyle.left,f&&(b.runtimeStyle.left=b.currentStyle.left),g.left="fontSize"===c?"1em":e,e=g.pixelLeft+"px",g.left=d,f&&(b.runtimeStyle.left=f)),""===e?"auto":e
});
f.each(["height","width"],function(b,c){
f.cssHooks[c]={
get:function(b,d,e){
if(d)return 0===b.offsetWidth&&yd.test(P(b,"display"))?f.swap(b,Ad,function(){
return L(b,c,e)
}):L(b,c,e)
},set:function(b,
d,e){
return M(b,d,e?Q(b,c,e,f.support.boxSizing&&"border-box"===f.css(b,"boxSizing")):0)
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
if(c)return P(b,"marginRight")
})
}
});
!f.support.pixelPosition&&f.fn.position&&f.each(["top","left"],function(b,c){
f.cssHooks[c]={
get:function(b,d){
if(d){
var e=P(b,c);
return za.test(e)?f(b).position()[c]+"px":e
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
kc.test(b)||(f.cssHooks[b+c].set=M)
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
var pa,ka,Fd=/#.*$/,Gd=/^(.*?):[ \t]*([^\r\n]*)\r?$/mg,Hd=/^(?:GET|HEAD)$/,Id=/^\/\//,nc=/\?/,Jd=/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi,
Kd=/([?&])_=[^&]*/,oc=/^([\w\+\.\-]+:)(?:\/\/([^\/?#:]*)(?::(\d+)|)|)/,pc=f.fn.load,ab={

},qc={

},rc=["*/"]+["*"];
try{
ka=Ac.href
}catch(Td){
ka=E.createElement("a"),ka.href="",ka=ka.href
}pa=oc.exec(ka.toLowerCase())||[];
f.fn.load=function(b,d,e){
if("string"!=typeof b&&pc)return pc.apply(this,arguments);
if(!this.length)return this;
var g,p,l,m=this,j=b.indexOf(" ");
return 0<=j&&(g=b.slice(j,b.length),b=b.slice(0,j)),f.isFunction(d)?(e=d,d=c):d&&"object"==typeof d&&(p="POST"),f.ajax({
url:b,type:p,dataType:"html",
data:d,complete:function(b,c){
e&&m.each(e,l||[b.responseText,c,b])
}
}).done(function(b){
l=arguments;
m.html(g?f("<div>").append(b.replace(Jd,"")).find(g):b)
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
url:ka,isLocal:/^(?:about|app|app\-storage|.+\-extension|file|res|widget):$/.test(pa[1]),global:!0,type:"GET",contentType:"application/x-www-form-urlencoded;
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
},ajaxPrefilter:J(ab),ajaxTransport:J(qc),ajax:function(b,d){
function e(b,d,n,l){
var u,q,x,t,A,F=d;
if(2!==Q){
Q=2;
j&&clearTimeout(j);
m=c;
p=l||"";
I.readyState=0<b?4:0;
if(n){
t=v;
l=I;
var E,L,J,$a,bb=t.contents,G=t.dataTypes,K=t.responseFields;
for(L in K)L in n&&(l[K[L]]=n[L]);
for(;
"*"===G[0];
)G.shift(),
E===c&&(E=t.mimeType||l.getResponseHeader("content-type"));
if(E)for(L in bb)if(bb[L]&&bb[L].test(E)){
G.unshift(L);
break
}if(G[0]in n)J=G[0];
else{
for(L in n){
if(!G[0]||t.converters[L+" "+G[0]]){
J=L;
break
}$a||($a=L)
}J=J||$a
}t=n=J?(J!==G[0]&&G.unshift(J),n[J]):void 0
}if(200<=b&&300>b||304===b)if(v.ifModified&&(A=I.getResponseHeader("Last-Modified"),A&&(f.lastModified[g]=A),A=I.getResponseHeader("Etag"),A&&(f.etag[g]=A)),304===b)F="notmodified",u=!0;
else{
var H;
a:{
u=v;
q=t;
var U,F=u.dataTypes.slice();
n=
F[0];
E={

};
L=0;
u.dataFilter&&(q=u.dataFilter(q,u.dataType));
if(F[1])for(H in u.converters)E[H.toLowerCase()]=u.converters[H];
for(;
x=F[++L];
)if("*"!==x){
if("*"!==n&&n!==x){
H=E[n+" "+x]||E["* "+x];
if(!H)for(U in E)if(A=U.split(" "),A[1]===x&&(H=E[n+" "+A[0]]||E["* "+A[0]])){
!0===H?H=E[U]:!0!==E[U]&&(x=A[0],F.splice(L--,0,x));
break
}if(!0!==H)if(H&&u["throws"])q=H(q);
else try{
q=H(q)
}catch(ya){
H={
state:"parsererror",error:H?ya:"No conversion from "+n+" to "+x
};
break a
}
}n=x
}H={
state:"success",data:q
}
}u=
H;
F=u.state;
q=u.data;
x=u.error;
u=!x
}else if(x=F,!F||b)F="error",0>b&&(b=0);
I.status=b;
I.statusText=(d||F)+"";
u?C.resolveWith(B,[q,F,I]):C.rejectWith(B,[I,F,x]);
I.statusCode(D);
D=c;
z&&s.trigger("ajax"+(u?"Success":"Error"),[I,v,u?q:x]);
M.fireWith(B,[I,F]);
z&&(s.trigger("ajaxComplete",[I,v]),--f.active||f.event.trigger("ajaxStop"))
}
}"object"==typeof b&&(d=b,b=c);
d=d||{

};
var g,p,l,m,j,x,z,t,v=f.ajaxSetup({

},d),B=v.context||v,s=B!==v&&(B.nodeType||B instanceof f)?f(B):f.event,C=f.Deferred(),M=f.Callbacks("once memory"),
D=v.statusCode||{

},F={

},E={

},Q=0,L="canceled",I={
readyState:0,setRequestHeader:function(b,c){
if(!Q){
var d=b.toLowerCase();
b=E[d]=E[d]||b;
F[b]=c
}return this
},getAllResponseHeaders:function(){
return 2===Q?p:null
},getResponseHeader:function(b){
var d;
if(2===Q){
if(!l)for(l={

};
d=Gd.exec(p);
)l[d[1].toLowerCase()]=d[2];
d=l[b.toLowerCase()]
}return d===c?null:d
},overrideMimeType:function(b){
return Q||(v.mimeType=b),this
},abort:function(b){
return b=b||L,m&&m.abort(b),e(0,b),this
}
};
C.promise(I);
I.success=I.done;

I.error=I.fail;
I.complete=M.add;
I.statusCode=function(b){
if(b){
var c;
if(2>Q)for(c in b)D[c]=[D[c],b[c]];
else c=b[I.status],I.always(c)
}return this
};
v.url=((b||v.url)+"").replace(Fd,"").replace(Id,pa[1]+"//");
v.dataTypes=f.trim(v.dataType||"*").toLowerCase().split(fa);
null==v.crossDomain&&(x=oc.exec(v.url.toLowerCase())||!1,v.crossDomain=x&&x.join(":")+(x[3]?"":"http:"===x[1]?80:443)!==pa.join(":")+(pa[3]?"":"http:"===pa[1]?80:443));
v.data&&v.processData&&"string"!=typeof v.data&&(v.data=f.param(v.data,
v.traditional));
U(ab,v,d,I);
if(2===Q)return I;
z=v.global;
v.type=v.type.toUpperCase();
v.hasContent=!Hd.test(v.type);
z&&0===f.active++&&f.event.trigger("ajaxStart");
if(!v.hasContent&&(v.data&&(v.url+=(nc.test(v.url)?"&":"?")+v.data,delete v.data),g=v.url,!1===v.cache)){
x=f.now();
var J=v.url.replace(Kd,"$1_="+x);
v.url=J+(J===v.url?(nc.test(v.url)?"&":"?")+"_="+x:"")
}(v.data&&v.hasContent&&!1!==v.contentType||d.contentType)&&I.setRequestHeader("Content-Type",v.contentType);
v.ifModified&&(g=g||v.url,f.lastModified[g]&&
I.setRequestHeader("If-Modified-Since",f.lastModified[g]),f.etag[g]&&I.setRequestHeader("If-None-Match",f.etag[g]));
I.setRequestHeader("Accept",v.dataTypes[0]&&v.accepts[v.dataTypes[0]]?v.accepts[v.dataTypes[0]]+("*"!==v.dataTypes[0]?", "+rc+";
 q=0.01":""):v.accepts["*"]);
for(t in v.headers)I.setRequestHeader(t,v.headers[t]);
if(!v.beforeSend||!1!==v.beforeSend.call(B,I,v)&&2!==Q){
L="abort";
for(t in{
success:1,error:1,complete:1
})I[t](v[t]);
if(m=U(qc,v,d,I)){
I.readyState=1;
z&&s.trigger("ajaxSend",[I,
v]);
v.async&&0<v.timeout&&(j=setTimeout(function(){
I.abort("timeout")
},v.timeout));
try{
Q=1,m.send(F,e)
}catch(G){
if(2>Q)e(-1,G);
else throw G;

}
}else e(-1,"No Transport");
return I
}return I.abort()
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
var p,l,j,m=d.data,x=d.url,z=!1!==d.jsonp,v=z&&Xa.test(x),t=z&&
!v&&"string"==typeof m&&!(d.contentType||"").indexOf("application/x-www-form-urlencoded")&&Xa.test(m);
if("jsonp"===d.dataTypes[0]||v||t)return p=d.jsonpCallback=f.isFunction(d.jsonpCallback)?d.jsonpCallback():d.jsonpCallback,l=b[p],v?d.url=x.replace(Xa,"$1"+p):t?d.data=m.replace(Xa,"$1"+p):z&&(d.url+=(Ld.test(x)?"&":"?")+d.jsonp+"="+p),d.converters["script json"]=function(){
return j||f.error(p+" was not called"),j[0]
},d.dataTypes[0]="json",b[p]=function(){
j=arguments
},g.always(function(){
b[p]=l;
d[p]&&
(d.jsonpCallback=e.jsonpCallback,sc.push(p));
j&&f.isFunction(l)&&l(j[0]);
j=l=c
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
var d,f=E.head||
E.getElementsByTagName("head")[0]||E.documentElement;
return{
send:function(e,g){
d=E.createElement("script");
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
var qa,xb=b.ActiveXObject?function(){
for(var b in qa)qa[b](0,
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
var l,j,m=d.xhr();
d.username?m.open(d.type,d.url,d.async,d.username,d.password):m.open(d.type,d.url,d.async);
if(d.xhrFields)for(j in d.xhrFields)m[j]=
d.xhrFields[j];
d.mimeType&&m.overrideMimeType&&m.overrideMimeType(d.mimeType);
!d.crossDomain&&!g["X-Requested-With"]&&(g["X-Requested-With"]="XMLHttpRequest");
try{
for(j in g)m.setRequestHeader(j,g[j])
}catch(x){

}m.send(d.hasContent&&d.data||null);
e=function(b,g){
var j,q,x,z,v;
try{
if(e&&(g||4===m.readyState))if(e=c,l&&(m.onreadystatechange=f.noop,xb&&delete qa[l]),g)4!==m.readyState&&m.abort();
else{
j=m.status;
x=m.getAllResponseHeaders();
z={

};
(v=m.responseXML)&&v.documentElement&&(z.xml=v);
try{
z.text=
m.responseText
}catch(t){

}try{
q=m.statusText
}catch(A){
q=""
}!j&&d.isLocal&&!d.crossDomain?j=z.text?200:404:1223===j&&(j=204)
}
}catch(B){
g||p(-1,B)
}z&&p(j,q,z,x)
};
d.async?4===m.readyState?setTimeout(e,0):(l=++Nd,xb&&(qa||(qa={

},f(b).unload(xb)),qa[l]=e),m.onreadystatechange=e):e()
},abort:function(){
e&&e(0,1)
}
}
}
});
var Ca,Ya,Od=/^(?:toggle|show|hide)$/,Pd=RegExp("^(?:([-+])=|)("+Ga+")([a-z%]*)$","i"),Qd=/queueHooks$/,Da=[function(b,c,d){
var e,g,p,l,j,z,v=this,t=b.style,B={

},s=[],C=b.nodeType&&x(b);
d.queue||
(j=f._queueHooks(b,"fx"),null==j.unqueued&&(j.unqueued=0,z=j.empty.fire,j.empty.fire=function(){
j.unqueued||z()
}),j.unqueued++,v.always(function(){
v.always(function(){
j.unqueued--;
f.queue(b,"fx").length||j.empty.fire()
})
}));
1===b.nodeType&&("height"in c||"width"in c)&&(d.overflow=[t.overflow,t.overflowX,t.overflowY],"inline"===f.css(b,"display")&&"none"===f.css(b,"float")&&(!f.support.inlineBlockNeedsLayout||"inline"===ya(b.nodeName)?t.display="inline-block":t.zoom=1));
d.overflow&&(t.overflow="hidden",
f.support.shrinkWrapBlocks||v.done(function(){
t.overflow=d.overflow[0];
t.overflowX=d.overflow[1];
t.overflowY=d.overflow[2]
}));
for(e in c)g=c[e],Od.exec(g)&&(delete c[e],g!==(C?"hide":"show")&&s.push(e));
if(g=s.length){
p=f._data(b,"fxshow")||f._data(b,"fxshow",{

});
C?f(b).show():v.done(function(){
f(b).hide()
});
v.done(function(){
var c;
f.removeData(b,"fxshow",!0);
for(c in B)f.style(b,c,B[c])
});
for(e=0;
e<g;
e++)c=s[e],l=v.createTween(c,C?p[c]:0),B[c]=p[c]||f.style(b,c),c in p||(p[c]=l.start,C&&(l.end=l.start,
l.start="width"===c||"height"===c?1:0))
}
}],ta={
"*":[function(b,c){
var d,e,g=this.createTween(b,c),p=Pd.exec(c),l=g.cur(),j=+l||0,x=1,z=20;
if(p){
d=+p[2];
e=p[3]||(f.cssNumber[b]?"":"px");
if("px"!==e&&j){
j=f.css(g.elem,b,!0)||d||1;
do x=x||".5",j/=x,f.style(g.elem,b,j+e);
while(x!==(x=g.cur()/l)&&1!==x&&--z)
}g.unit=e;
g.start=j;
g.end=p[1]?j+(p[1]+1)*d:d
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
f.Tween=R;
R.prototype={
constructor:R,init:function(b,c,d,e,g,p){
this.elem=b;
this.prop=d;
this.easing=g||"swing";
this.options=c;
this.start=this.now=this.cur();
this.end=e;
this.unit=p||(f.cssNumber[d]?"":"px")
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
f.fn[c]=function(e,g,p){
return null==e||"boolean"==typeof e||!b&&f.isFunction(e)&&f.isFunction(g)?d.apply(this,arguments):this.animate(Ea(c,!0),e,g,p)
}
});
f.fn.extend({
fadeTo:function(b,c,d,f){
return this.filter(x).css("opacity",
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
var c=!0,d=null!=b&&b+"queueHooks",p=f.timers,l=f._data(this);
if(d)l[d]&&l[d].stop&&g(l[d]);
else for(d in l)l[d]&&
l[d].stop&&Qd.test(d)&&g(l[d]);
for(d=p.length;
d--;
)p[d].elem===this&&(null==b||p[d].queue===b)&&(p[d].anim.stop(e),c=!1,p.splice(d,1));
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
f.fx=R.prototype.init;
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
var d,e,g,p,l,m,j,x={
top:0,left:0
},z=this[0],v=z&&z.ownerDocument;
if(v)return(e=v.body)===z?f.offset.bodyOffset(z):(d=v.documentElement,f.contains(d,z)?("undefined"!=typeof z.getBoundingClientRect&&(x=z.getBoundingClientRect()),g=Eb(v),p=d.clientTop||e.clientTop||0,l=d.clientLeft||e.clientLeft||0,m=g.pageYOffset||d.scrollTop,j=g.pageXOffset||d.scrollLeft,{
top:x.top+m-p,left:x.left+j-l
}):x)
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
var g=f(b),p=g.offset(),l=f.css(b,"top"),j=f.css(b,"left"),x={

},z={

},v,t;
("absolute"===e||"fixed"===e)&&-1<f.inArray("auto",[l,j])?(z=g.position(),v=z.top,t=z.left):(v=parseFloat(l)||0,t=parseFloat(j)||0);
f.isFunction(c)&&(c=c.call(b,d,p));
null!=
c.top&&(x.top=c.top-p.top+v);
null!=c.left&&(x.left=c.left-p.left+t);
"using"in c?c.using.call(b,x):g.css(x)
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
this.offsetParent||E.body;
b&&!tc.test(b.nodeName)&&"static"===f.css(b,"position");
)b=b.offsetParent;
return b||E.body
})
}
});
f.each({
scrollLeft:"pageXOffset",scrollTop:"pageYOffset"
},function(b,d){
var e=/Y/.test(d);
f.fn[b]=function(g){
return f.access(this,function(b,g,p){
var l=Eb(b);
if(p===c)return l?d in l?l[d]:l.document.documentElement[g]:b[g];
l?l.scrollTo(e?f(l).scrollLeft():p,e?p:f(l).scrollTop()):b[g]=p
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
var l=arguments.length&&(e||"boolean"!=typeof g),j=e||(!0===g||!0===p?"margin":"border");
return f.access(this,function(d,e,g){
var p;
return f.isWindow(d)?d.document.documentElement["client"+b]:9===d.nodeType?(p=d.documentElement,Math.max(d.body["scroll"+b],p["scroll"+b],d.body["offset"+b],p["offset"+b],p["client"+b])):g===c?f.css(d,e,g,j):f.style(d,e,g,j)
},d,l?g:c,l,null)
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
var j=document.createElement("object");

j.id="jukebox-flashstream-"+this.id;
j.setAttribute("type","application/x-shockwave-flash");
j.setAttribute("classid","clsid:d27cdb6e-ae6d-11cf-96b8-444553540000");
j.setAttribute("width","0");
j.setAttribute("height","0");
g.movie=d+"?x="+(Date.now?Date.now():+new Date);
g.flashvars=b.join("&amp;
");
for(e in g)b=document.createElement("param"),b.setAttribute("name",e),b.setAttribute("value",g[e]),j.appendChild(b);
c.outerHTML=j.outerHTML;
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
d,e,g=0,j=c.length;
g<j;
g++)if(e=c[g].e,c[g].m.length&&"object"===typeof c[g].m)for(var s=0,l=c[g].m.length;
s<l;
s++)if(d=c[g].m[s],""!==b.canPlayType(d)){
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
}catch(j){
e=!0
}else e=!0;
if(d){
var s="undefined"===typeof c.createGain?c.createGainNode():c.createGain();
s.gain.value=1;
s.connect(c.destination)
}var l=function(b){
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
l.prototype={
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
var B=new l(C),v=function(b){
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
"undefined"!==typeof c&&c&&B.iOSAutoEnable&&B._enableiOSAudio();
B._howls.push(this);
this.load()
};
v.prototype={
load:function(){
var c=this,d=null;
if(e)c.on("loaderror",Error("No audio support."));
else{
for(var g=0;
g<c._urls.length;
g++){
var j,v;
if(c._format)j=c._format;
else if(v=c._urls[g],(j=/^data:audio\/([^;
,]+);
/i.exec(v))||(j=/\.([^.]+)$/.exec(v.split("?",1)[0])),j)j=j[1].toLowerCase();
else{
c.on("loaderror",Error("Could not extract format from passed URLs, please add format parameter."));

return
}if(C[j]){
d=c._urls[g];
break
}
}if(d){
c._src=d;
if(c._webAudio){
var t=d;
if(t in b)c._duration=b[t].duration,F(c);
else if(/^data:[^;
]+;
base64,/.test(t)){
d=atob(t.split(",")[1]);
g=new Uint8Array(d.length);
for(j=0;
j<d.length;
++j)g[j]=d.charCodeAt(j);
D(g.buffer,c,t)
}else{
var s=new XMLHttpRequest;
s.open("GET",t,!0);
s.responseType="arraybuffer";
s.onload=function(){
D(s.response,c,t)
};
s.onerror=function(){
c._webAudio&&(c._buffer=!0,c._webAudio=!1,c._audioNode=[],delete c._gainNode,delete b[t],c.load())
};

try{
s.send()
}catch(Aa){
s.onerror()
}
}
}else{
var J=new Audio;
J.addEventListener("error",function(){
J.error&&4===J.error.code&&(l.noAudio=!0);
c.on("loaderror",{
type:J.error?J.error.code:0
})
},!1);
c._audioNode.push(J);
J.src=d;
J._pos=0;
J.preload="auto";
J.volume=B._muted?0:c._volume*B.volume();
var U=function(){
c._duration=Math.ceil(10*J.duration)/10;
0===Object.getOwnPropertyNames(c._sprite).length&&(c._sprite={
_default:[0,1E3*c._duration]
});
c._loaded||(c._loaded=!0,c.on("load"));
c._autoplay&&c.play();
J.removeEventListener("canplaythrough",
U,!1)
};
J.addEventListener("canplaythrough",U,!1);
J.load()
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
g._inactiveNode(function(l){
l._sprite=
d;
var j=0<l._pos?l._pos:g._sprite[d][0]/1E3,v=0;
g._webAudio?(v=g._sprite[d][1]/1E3-l._pos,0<l._pos&&(j=g._sprite[d][0]/1E3+j)):v=g._sprite[d][1]/1E3-(j-g._sprite[d][0]/1E3);
var t=!(!g._loop&&!g._sprite[d][2]),s="string"===typeof e?e:Math.round(Date.now()*Math.random())+"",C;
C=setTimeout(function(){
!g._webAudio&&t&&g.stop(s).play(d,s);
g._webAudio&&!t&&(g._nodeById(s).paused=!0,g._nodeById(s)._pos=0,g._clearEndTimer(s));
!g._webAudio&&!t&&g.stop(s);
g.on("end",s)
},1E3*(v/g._rate));
g._onendTimer.push({
timer:C,
id:s
});
if(g._webAudio){
C=g._sprite[d][0]/1E3;
var D=g._sprite[d][1]/1E3;
l.id=s;
l.paused=!1;
C=[t,C,D];
D=g._nodeById(s);
D.bufferSource=c.createBufferSource();
D.bufferSource.buffer=b[g._src];
D.bufferSource.connect(D.panner);
D.bufferSource.loop=C[0];
C[0]&&(D.bufferSource.loopStart=C[1],D.bufferSource.loopEnd=C[1]+C[2]);
D.bufferSource.playbackRate.value=g._rate;
g._playStart=c.currentTime;
l.gain.value=g._volume;
"undefined"===typeof l.bufferSource.start?t?l.bufferSource.noteGrainOn(0,j,86400):l.bufferSource.noteGrainOn(0,
j,v):t?l.bufferSource.start(0,j,86400):l.bufferSource.start(0,j,v)
}else if(4===l.readyState||!l.readyState&&navigator.isCocoonJS)l.readyState=4,l.id=s,l.currentTime=j,l.muted=B._muted||l.muted,l.volume=g._volume*B.volume(),setTimeout(function(){
l.play()
},0);
else{
g._clearEndTimer(s);
var F=d,Ba=e,sa=function(){
g.play(F,Ba);
l.removeEventListener("canplaythrough",sa,!1)
};
l.addEventListener("canplaythrough",sa,!1);
return g
}g.on("play");
"function"===typeof e&&e(s);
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
e&&(d._webAudio?e.gain.value=b:e.volume=b*B.volume());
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
var l=e?g._nodeById(e):g._activeNode();
l&&(g._pos3d=[b,c,d],l.panner.setPosition(b,c,d),l.panner.panningModel=g._model||"HRTF")
}
}else return g._pos3d;
return g
},fade:function(b,c,d,e,g){
var l=this,j=Math.abs(b-c),v=b>c?"down":"up",j=j/0.01,t=d/j;
if(!l._loaded)return l.on("load",function(){
l.fade(b,c,d,e,g)
}),l;
l.volume(b,g);
for(var s=1;
s<=j;
s++)(function(){
var b=
Math.round(1E3*(l._volume+("up"===v?0.01:-0.01)*s))/1E3;
setTimeout(function(){
l.volume(b,g);
b===c&&e&&e()
},t*s)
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
var g=navigator.isCocoonJS?"canplaythrough":"loadedmetadata",l=function(){
e.removeEventListener(g,l,!1);
b(e)
};
e.addEventListener(g,l,!1)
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
c=B._howls.indexOf(this);
null!==c&&0<=c&&B._howls.splice(c,1);
delete b[this._src]
}
};

if(d)var D=function(d,e,g){
c.decodeAudioData(d,function(c){
c&&(b[g]=c,F(e,c))
},function(b){
e.on("loaderror",b)
})
},F=function(b,c){
b._duration=c?c.duration:b._duration;
0===Object.getOwnPropertyNames(b._sprite).length&&(b._sprite={
_default:[0,1E3*b._duration]
});
b._loaded||(b._loaded=!0,b.on("load"));
b._autoplay&&b.play()
};
"function"===typeof define&&define.amd&&define(function(){
return{
Howler:B,Howl:v
}
});
"undefined"!==typeof exports&&(exports.Howler=B,exports.Howl=v);
"undefined"!==typeof window&&(window.Howler=
B,window.Howl=v)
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
var j=ig.$new("canvas");
j.width=b.width;
j.height=b.height;
var s=j.getContext("2d");
ig.System.SCALE.CRISP(j,s);
var p=ig.getVendorAttribute(s,"backingStorePixelRatio")||1;
ig.normalizeVendorAttribute(s,"getImageDataHD");
var x=b.width/p,z=b.height/p;
j.width=Math.ceil(x);
j.height=Math.ceil(z);
s.drawImage(b,0,0,x,z);
return 1===p?s.getImageData(c,d,e,g):s.getImageDataHD(c,d,e,g)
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
var j=d.requires[g];
ig.modules[j]?ig.modules[j].loaded||(e=!1):(e=!1,ig._loadScript(j,d.name))
}e&&d.body&&(ig._loadQueue.splice(c,1),d.loaded=!0,d.body(),b=!0,c--)
}if(b)ig._execModules();
else if(!ig.baked&&0==ig._waitForOnload&&0!=ig._loadQueue.length){
b=[];
for(c=0;
c<ig._loadQueue.length;
c++){
e=[];
j=ig._loadQueue[c].requires;
for(g=0;
g<j.length;
g++)d=ig.modules[j[g]],(!d||!d.loaded)&&e.push(j[g]);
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
var s=function(){
d[j]&&(b.requestAnimationFrame(s,g),e())
};
b.requestAnimationFrame(s,g);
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
var e=!1,g=/xyz/.test(function(){
xyz
})?/\bparent\b/:/.*/,j=0;
b.ig.Class=function(){

};
var s=function(b){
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

var B=new this;
e=!1;
for(var v in c)B[v]="function"==typeof c[v]&&"function"==typeof C[v]&&g.test(c[v])?function(b,c){
return function(){
var d=this.parent;
this.parent=C[b];
var e=c.apply(this,arguments);
this.parent=d;
return e
}
}(v,c[v]):c[v];
d.prototype=B;
d.prototype.constructor=d;
d.extend=b.ig.Class.extend;
d.inject=s;
d.classId=B.classId=++j;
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
for(var j=g.getContext("2d"),s=j.getImageData(0,0,d,e),l=0;
l<e;
l++)for(var t=0;
t<d;
t++){
var C=4*(Math.floor(l/b)*this.width+Math.floor(t/b)),B=4*(l*d+t);
s.data[B]=c.data[C];
s.data[B+1]=c.data[C+1];
s.data[B+2]=c.data[C+2];
s.data[B+3]=c.data[C+3]
}j.putImageData(s,0,0);
this.data=g
},draw:function(b,c,d,e,g,j){
if(this.loaded){
var s=ig.system.scale;
g=(g?g:this.width)*s;
j=(j?j:this.height)*s;
ig.system.context.drawImage(this.data,
d?d*s:0,e?e*s:0,g,j,ig.system.getDrawPos(b),ig.system.getDrawPos(c),g,j);
ig.Image.drawCount++
}
},drawTile:function(b,c,d,e,g,j,s){
g=g?g:e;
if(this.loaded&&!(e>this.width||g>this.height)){
var l=ig.system.scale,t=Math.floor(e*l),C=Math.floor(g*l),B=j?-1:1,v=s?-1:1;
if(j||s)ig.system.context.save(),ig.system.context.scale(B,v);
ig.system.context.drawImage(this.data,Math.floor(d*e)%this.width*l,Math.floor(d*e/this.width)*g*l,t,C,ig.system.getDrawPos(b)*B-(j?t:0),ig.system.getDrawPos(c)*v-(s?C:0),t,C);
(j||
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
for(var g=this.height+this.lineSpacing,j=0;
j<b.length;
j++)this.draw(b[j],c,d+j*g,e)
}else{
if(e==ig.Font.ALIGN.RIGHT||e==ig.Font.ALIGN.CENTER)j=this._widthForLine(b),c-=e==ig.Font.ALIGN.CENTER?j/2:j;
1!==this.alpha&&(ig.system.context.globalAlpha=this.alpha);
for(j=0;
j<b.length;
j++)e=b.charCodeAt(j),
c+=this._drawChar(e-this.firstChar,c,d);
1!==this.alpha&&(ig.system.context.globalAlpha=1);
ig.Image.drawCount+=b.length
}
},_drawChar:function(b,c,d){
if(!this.loaded||0>b||b>=this.indices.length)return 0;
var e=ig.system.scale,g=this.widthMap[b]*e,j=(this.height-2)*e;
ig.system.context.drawImage(this.data,this.indices[b]*e,0,g,j,ig.system.getDrawPos(c),ig.system.getDrawPos(d),g,j);
return this.widthMap[b]+this.letterSpacing
},_loadMetrics:function(b){
this.height=b.height-1;
this.widthMap=[];
this.indices=
[];
for(var c=ig.getImagePixels(b,0,b.height-1,b.width,1),d=0,e=0,g=0;
g<b.width;
g++){
var j=4*g+3;
127<c.data[j]?e++:128>c.data[j]&&e&&(this.widthMap.push(e),this.indices.push(g-e),d++,e=0)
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
}var j=new Audio(e);
d&&(j.addEventListener("canplaythrough",function l(c){
j.removeEventListener("canplaythrough",l,!1);
d(b,!0,c)
},!1),j.addEventListener("error",function(c){
d(b,!1,c)
},!1));
j.preload="auto";
j.load();
this.clips[b]=[j];
if(c)for(c=1;
c<ig.Sound.channels;
c++)g=new Audio(e),g.load(),this.clips[b].push(g);
return j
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
ig.main=function(b,c,d,e,g,j,s){
ig.system=new ig.System(b,d,e,g,j||1);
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
for(var j in this.tiledef)j|0>this.lastSlope&&(this.lastSlope=j|0)
},trace:function(b,c,g,j,s,l){
var t={
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:b,y:c
},tile:{
x:0,y:0
}
},C=Math.ceil(Math.max(Math.abs(g),Math.abs(j))/this.tilesize);
if(1<C)for(var B=g/C,v=j/C,D=0;
D<C&&(B||v)&&!(this._traceStep(t,
b,c,B,v,s,l,g,j,D),b=t.pos.x,c=t.pos.y,t.collision.x&&(g=B=0),t.collision.y&&(j=v=0),t.collision.slope);
D++);
else this._traceStep(t,b,c,g,j,s,l,g,j,0);
return t
},_traceStep:function(b,c,g,j,s,l,t,C,B,v){
b.pos.x+=j;
b.pos.y+=s;
var D=0;
if(j){
var F=0<j?l:0,p=0>j?this.tilesize:0,D=Math.max(Math.floor(g/this.tilesize),0),x=Math.min(Math.ceil((g+t)/this.tilesize),this.height);
j=Math.floor((b.pos.x+F)/this.tilesize);
var z=Math.floor((c+F)/this.tilesize);
if(0<v||j==z||0>z||z>=this.width)z=-1;
if(0<=j&&j<this.width)for(var M=
D;
M<x&&!(-1!=z&&(D=this.data[M][z],1<D&&D<=this.lastSlope&&this._checkTileDef(b,D,c,g,C,B,l,t,z,M)));
M++)if(D=this.data[M][j],1==D||D>this.lastSlope||1<D&&this._checkTileDef(b,D,c,g,C,B,l,t,j,M)){
if(1<D&&D<=this.lastSlope&&b.collision.slope)break;
b.collision.x=!0;
b.tile.x=D;
c=b.pos.x=j*this.tilesize-F+p;
C=0;
break
}
}if(s){
F=0<s?t:0;
s=0>s?this.tilesize:0;
D=Math.max(Math.floor(b.pos.x/this.tilesize),0);
p=Math.min(Math.ceil((b.pos.x+l)/this.tilesize),this.width);
M=Math.floor((b.pos.y+F)/this.tilesize);

x=Math.floor((g+F)/this.tilesize);
if(0<v||M==x||0>x||x>=this.height)x=-1;
if(0<=M&&M<this.height)for(j=D;
j<p&&!(-1!=x&&(D=this.data[x][j],1<D&&D<=this.lastSlope&&this._checkTileDef(b,D,c,g,C,B,l,t,j,x)));
j++)if(D=this.data[M][j],1==D||D>this.lastSlope||1<D&&this._checkTileDef(b,D,c,g,C,B,l,t,j,M)){
if(1<D&&D<=this.lastSlope&&b.collision.slope)break;
b.collision.y=!0;
b.tile.y=D;
b.pos.y=M*this.tilesize-F+s;
break
}
}
},_checkTileDef:function(b,c,g,j,s,l,t,C,B,v){
var D=this.tiledef[c];
if(!D)return!1;
c=(D[2]-
D[0])*this.tilesize;
var F=(D[3]-D[1])*this.tilesize,p=D[4];
t=g+s+(0>F?t:0)-(B+D[0])*this.tilesize;
C=j+l+(0<c?C:0)-(v+D[1])*this.tilesize;
if(0<c*C-F*t){
if(0>s*-F+l*c)return p;
B=Math.sqrt(c*c+F*F);
v=F/B;
B=-c/B;
var x=t*v+C*B,D=v*x,x=B*x;
if(D*D+x*x>=s*s+l*l)return p||0.5>c*(C-l)-F*(t-s);
b.pos.x=g+s-D;
b.pos.y=j+l-x;
b.collision.slope={
x:c,y:F,nx:v,ny:B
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
trace:function(b,c,g,j){
return{
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:b+g,y:c+j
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
for(var j=0;
j<d;
j++)this.preRenderedChunks[g][j]=this.preRenderChunk(j,g,j==d-1?b-j*this.chunkSize:this.chunkSize,g==e-1?
c-g*this.chunkSize:this.chunkSize)
}
},preRenderChunk:function(b,c,d,e){
var g=d/this.tilesize/ig.system.scale+1,j=e/this.tilesize/ig.system.scale+1,s=b*this.chunkSize/ig.system.scale%this.tilesize,l=c*this.chunkSize/ig.system.scale%this.tilesize;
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
C<j;
C++)if(e+b<this.width&&C+c<this.height){
var B=this.data[C+c][e+b];
B&&this.tiles.drawTile(e*this.tilesize-s,C*this.tilesize-l,B-1,this.tilesize)
}ig.system.context=d;
return t
},draw:function(){
this.tiles.loaded&&this.enabled&&(this.preRender?this.drawPreRendered():this.drawTiled())
},drawPreRendered:function(){
this.preRenderedChunks||this.preRenderMapToChunks();
var b=ig.system.getDrawPos(this.scroll.x),c=ig.system.getDrawPos(this.scroll.y);
if(this.repeat)var d=
this.width*this.tilesize*ig.system.scale,b=(b%d+d)%d,d=this.height*this.tilesize*ig.system.scale,c=(c%d+d)%d;
var d=Math.max(Math.floor(b/this.chunkSize),0),e=Math.max(Math.floor(c/this.chunkSize),0),g=Math.ceil((b+ig.system.realWidth)/this.chunkSize),j=Math.ceil((c+ig.system.realHeight)/this.chunkSize),s=this.preRenderedChunks[0].length,l=this.preRenderedChunks.length;
this.repeat||(g=Math.min(g,s),j=Math.min(j,l));
for(var t=0;
e<j;
e++){
for(var C=0,B=d;
B<g;
B++){
var v=this.preRenderedChunks[e%l][B%s],
D=-b+B*this.chunkSize-C,F=-c+e*this.chunkSize-t;
ig.system.context.drawImage(v,D,F);
ig.Image.drawCount++;
this.debugChunks&&(ig.system.context.strokeStyle="#f0f",ig.system.context.strokeRect(D,F,this.chunkSize,this.chunkSize));
this.repeat&&v.width<this.chunkSize&&D+v.width<ig.system.realWidth&&(C+=this.chunkSize-v.width,g++)
}this.repeat&&v.height<this.chunkSize&&F+v.height<ig.system.realHeight&&(t+=this.chunkSize-v.height,j++)
}
},drawTiled:function(){
for(var b=0,c=null,d=(this.scroll.x/this.tilesize).toInt(),
e=(this.scroll.y/this.tilesize).toInt(),g=this.scroll.x%this.tilesize,j=this.scroll.y%this.tilesize,s=-g-this.tilesize,g=ig.system.width+this.tilesize-g,l=ig.system.height+this.tilesize-j,t=-1,j=-j-this.tilesize;
j<l;
t++,j+=this.tilesize){
var C=t+e;
if(C>=this.height||0>C){
if(!this.repeat)continue;
C=(C%this.height+this.height)%this.height
}for(var B=-1,v=s;
v<g;
B++,v+=this.tilesize){
b=B+d;
if(b>=this.width||0>b){
if(!this.repeat)continue;
b=(b%this.width+this.width)%this.width
}if(b=this.data[C][b])(c=this.anims[b-
1])?c.draw(v,j):this.tiles.drawTile(v,j,b-1,this.tilesize)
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

},g=Math.floor(d.pos.y/this.cellSize),j=Math.floor((d.pos.x+d.size.x)/this.cellSize)+1,s=Math.floor((d.pos.y+d.size.y)/this.cellSize)+1,l=Math.floor(d.pos.x/this.cellSize);
l<j;
l++)for(var t=g;
t<s;
t++)if(b[l])if(b[l][t]){
for(var C=b[l][t],B=0;
B<C.length;
B++)d.touches(C[B])&&!e[C[B].id]&&(e[C[B].id]=!0,ig.Entity.checkPair(d,C[B]));
C.push(d)
}else b[l][t]=[d];
else b[l]={

},b[l][t]=[d]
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
portraitMode:!0,desktop:{
actualSize:new Vector2(window.innerWidth,window.innerHeight),actualResolution:new Vector2(480,640)
},mobile:{
actualSize:new Vector2(window.innerWidth,window.innerHeight),actualResolution:new Vector2(480,640)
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
if(ig.ua.mobile)var j=this.dynamicClickableEntityDivs[d].entity_pos_x,
s=this.dynamicClickableEntityDivs[d].entity_pos_y,g=this.dynamicClickableEntityDivs[d].width,e=this.dynamicClickableEntityDivs[d].height,l=Math.floor(j*this.scaleRatioMultiplier.x)+"px",s=Math.floor(s*this.scaleRatioMultiplier.y)+"px",g=Math.floor(g*this.scaleRatioMultiplier.x)+"px",c=Math.floor(e*this.scaleRatioMultiplier.y)+"px";
else var e=ig.domHandler.getElementById("#canvas"),e=ig.domHandler.getOffsets(e),l=e.left,t=e.top,j=this.dynamicClickableEntityDivs[d].entity_pos_x,s=this.dynamicClickableEntityDivs[d].entity_pos_y,
g=this.dynamicClickableEntityDivs[d].width,e=this.dynamicClickableEntityDivs[d].height,l=Math.floor(l+j*c)+"px",s=Math.floor(t+s*c)+"px",g=Math.floor(g*c)+"px",c=Math.floor(e*c)+"px";
ig.domHandler.css(b,{
"float":"left",position:"absolute",left:l,top:s,width:g,height:c,"z-index":3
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
for(var g in b){
this.soundList[g]=g;
c=b[g].path;
b=c+"."+ig.Sound.FORMAT.MP3.ext;
var j=c+"."+ig.Sound.FORMAT.OGG.ext;
ig.ua.mobile?ig.ua.iOS&&
(j=b):(c=navigator.userAgent.toLowerCase(),-1!=c.indexOf("safari")&&-1>=c.indexOf("chrome")&&(j=b));
var s=new XMLHttpRequest;
s.open("GET",j,!0);
s.responseType="arraybuffer";
s.onload=function(){
this.webaudio.context.decodeAudioData(s.response,function(b){
this.webaudio.buffer=b;
this.webaudio.source_loop={

};
this.bgmPlaying?this.play():this.stop()
}.bind(this),function(){
console.log('Error decoding audio "'+j+'".')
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
var j=function(){
this._duration=this.audio.duration;
this._loaded||(this._loaded=!0);
this.bgmPlaying?this.play():this.stop();
this.audio.removeEventListener("canplaythrough",j,!1)
}.bind(this);

this.audio.addEventListener("canplaythrough",j,!1);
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
},swish:{
path:"media/audio/play/swish"
},bounce:{
path:"media/audio/play/bounce"
},shoot:{
path:"media/audio/play/shoot"
},btnmenu:{
path:"media/audio/play/buttonmenu"
},timesup:{
path:"media/audio/play/timesup"
},ballin:{
path:"media/audio/play/ballin"
},
lastseconds:{
path:"media/audio/play/lastseconds"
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
var j=b.touches[g];
j&&this.touches.push({
x:(j.clientX-e.left)/c,y:(j.clientY-e.top)/d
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
var j=b.touches[g];
j&&this.touches.push({
x:(j.clientX-e.left)/c,y:(j.clientY-e.top)/d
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
for(var j=b[g],s="undefined"!=typeof j.identifier?j.identifier:"undefined"!=typeof j.pointerId?j.pointerId:1,l=(j.clientX-e.left)/c,j=(j.clientY-e.top)/d,t=0;
t<this.touches.length;
++t)this.touches[t].identifier==s&&this.touches.splice(t,1);
this.touches.push({
x:l,y:j,identifier:s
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
"undefined"!=typeof b.identifier?b.identifier:"undefined"!=typeof b.pointerId?b.pointerId:1,j=0;
j<this.touches.length;
++j)if(this.touches[j].identifier==g){
var s=(b.clientY-e.top)/d;
this.touches[j].x=(b.clientX-e.left)/c;
this.touches[j].y=s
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
splashDesktop:new ig.Image("media/graphics/splash/desktop/cover.jpg"),splashMobile:new ig.Image("media/graphics/splash/mobile/cover.jpg"),barFrame:new ig.Image("media/graphics/sprites/bar-progress.png"),barFill:new ig.Image("media/graphics/sprites/bar-complete.png"),init:function(b,c){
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
ig.system.context.font="1px bit-wonder";
ig.system.context.fillText("bit-wonder",-100,-100);
this._drawStatus+=(this.status-this._drawStatus)/5;
ig.system.context.fillStyle="#000";
ig.system.context.fillRect(0,0,ig.system.width,ig.system.height);
var b=ig.system.scale,c,d,e;
ig.ua.mobile?(c=250,d=0.5*ig.system.width-c/2+40,e=280,this.splashMobile.draw(0,0)):(c=250,d=0.5*ig.system.width-c/2,e=280,d+=40,this.splashDesktop.draw(0,0));
ig.system.context.fillStyle="#ffffff";
ig.system.context.font=
"16px bit-wonder";
var g=_STRINGS.Splash.Loading,j,s;
j=ig.ua.mobile?ig.system.width/2-ig.system.context.measureText(g).width/2:ig.system.width/2+20-ig.system.context.measureText(g).width/2;
s=e*b+333;
this.barFrame.draw(22,590);
c*=this._drawStatus;
0<c&&this.barFill.draw((d-133)*b,(e+310)*b,0,0,(c+180)*b,35*b);
ig.system.context.font="bold 12px bit-wonder";
ig.system.context.fillText(g,j,s)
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

},j={

},s={

},l=0,t=!1,C=!1,B=!1;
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
B=b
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
l=0;
-1==b.tweens.indexOf(this)&&b.tweens.push(this);
C=!0;
t=new ig.Timer;
for(var d in c)this.initEnd(d,c,j);
for(d in j)this.initStart(d,j,b,g),this.initDelta(d,s,b,j)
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
var c=(t.delta()+l)/this.duration,c=1<c?1:c,d=this.easing(c);
for(property in s)this.propUpdate(property,b,g,s,d);
if(1<=c){
if(0==this.loopNum||
!this.loop){
this.complete=!0;
if(this.onComplete)this.onComplete();
B&&B.start();
return!1
}if(this.loop==ig.Tween.Loop.Revert){
for(property in g)this.propSet(property,g,b);
l=0;
t.reset();
-1!=this.loopNum&&this.loopNum--
}else if(this.loop==ig.Tween.Loop.Reverse){
c={

};
d={

};
ig.merge(c,j);
ig.merge(d,g);
ig.merge(g,c);
ig.merge(j,d);
for(property in j)this.initDelta(property,s,b,j);
l=0;
t.reset();
-1!=this.loopNum&&this.loopNum--
}
}
};
this.pause=function(){
this.paused=!0;
l+=t.delta()
};
this.resume=function(){
this.paused=
!1;
t.reset()
};
this.stop=function(b){
b&&(this.loop=this.complete=this.paused=!1,l+=d,this.update());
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

ig.module("plugins.fakeLocalStorage").requires("impact.entity").defines(function(){
var b=function(){
var b={

},c;
window.Storage&&window.localStorage?c=window.Storage.prototype:(window.localStorage={

},c=window.localStorage);
window.location.origin||(window.location.origin=window.location.protocol+"//"+window.location.hostname+(window.location.port?":"+window.location.port:""));
var g=function(b,d){
var g=null==b?null:c.getItem(b),t=location.href.substr(location.origin.length),C=document.createEvent("StorageEvent");

C.initStorageEvent("storage",!1,!1,b,g,d,t,null);
window.dispatchEvent(C)
};
c.key=function(c){
c=Object.keys(b)[c];
return"string"===typeof c?c:null
};
c.getItem=function(c){
return"string"===typeof b[c]?b[c]:null
};
c.setItem=function(c,e){
g(c,e);
b[c]=String(e)
};
c.removeItem=function(c){
g(c,null);
delete b[c]
};
c.clear=function(){
g(null,null);
b={

}
}
};
if("object"===typeof window.localStorage)try{
localStorage.setItem("localStorageTest",1),localStorage.removeItem("localStorageTest")
}catch(c){
b()
}else b()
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
var j=window.innerHeight/mobileHeight,s=window.innerWidth/
mobileWidth;
g.css("left",this.pos.x*s);
g.css("top",this.pos.y*j);
g.css("width",this.size.x*s);
g.css("height",this.size.y*j)
}else j=w/2-destW/2,s=h/2-destH/2,console.log(j,s),g.css("left",j+this.pos.x*multiplier),g.css("top",s+this.pos.y*multiplier),g.css("width",this.size.x*multiplier),g.css("height",this.size.y*multiplier);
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
var j=ig.domHandler.create("a");
e?(ig.domHandler.attr(j,"href",c),ig.domHandler.attr(j,"target","_blank")):ig.domHandler.attr(j,"href",c);
c=ig.domHandler.create("img");
ig.domHandler.css(c,{
width:"100%",height:"100%"
});
ig.domHandler.attr(c,"src",d);
d=Math.min(ig.sizeHandler.scaleRatioMultiplier.x,
ig.sizeHandler.scaleRatioMultiplier.y);
if(ig.ua.mobile){
e=Math.floor(this.pos.x*ig.sizeHandler.scaleRatioMultiplier.x)+"px";
var s=Math.floor(this.pos.y*ig.sizeHandler.scaleRatioMultiplier.y)+"px",l=Math.floor(this.size.x*ig.sizeHandler.scaleRatioMultiplier.x)+"px";
d=Math.floor(this.size.y*ig.sizeHandler.scaleRatioMultiplier.y)+"px"
}else e=ig.domHandler.getElementById("#canvas"),e=ig.domHandler.getOffsets(e),s=e.top,e=Math.floor(e.left+this.pos.x*d)+"px",s=Math.floor(s+this.pos.y*d)+"px",l=Math.floor(this.size.x*
d)+"px",d=Math.floor(this.size.y*d)+"px";
ig.domHandler.css(g,{
"float":"left",position:"absolute",left:e,top:s,width:l,height:d,"z-index":3
});
ig.domHandler.addEvent(g,"mousemove",ig.input.mousemove.bind(ig.input),!1);
ig.domHandler.appendChild(j,c);
ig.domHandler.appendChild(g,j);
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
type:ig.Entity.TYPE.A,gravityFactor:0,logo:new ig.AnimationSheet("media/graphics/sprites/btn-more-games.png",89,65),size:{
x:89,y:66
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
checkAgainst:ig.Entity.TYPE.BOTH,isFirstPressed:!1,isPressed:!1,isReleased:!1,isHovering:!1,hoveringItem:null,objectArray:[],clickedObjectList:[],ignorePause:!0,zIndex:1E4,check:function(b){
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
var j=w/2-destW/2,s=h/
2-destH/2;
w==mobileWidth?($("#"+g.id).css("left",this.pos.x),$("#"+g.id).css("top",this.pos.y)):($("#"+g.id).css("left",j+this.pos.x*multiplier),$("#"+g.id).css("top",s+this.pos.y*multiplier));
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

ig.module("game.entities.player").requires("impact.entity").defines(function(){
EntityPlayer=ig.Entity.extend({
size:{
x:58,y:125
},type:ig.Entity.TYPE.B,checkAgainst:ig.Entity.TYPE.A,animSheet:new ig.AnimationSheet("media/graphics/sprites/player-jump.png",58,125),drible:{
size:{
x:68,y:125
},sheet:new ig.AnimationSheet("media/graphics/sprites/player-drible.png",68,125)
},walking:{
size:{
x:41.5,y:82
},sheet:new ig.AnimationSheet("media/graphics/sprites/player-walk-up.png",41.5,82)
},fail:{
size:{
x:43,y:76
},sheet:new ig.AnimationSheet("media/graphics/sprites/player-fail.png",
43,76)
},zIndex:2E3,callOnce:!1,callOnce1:!1,velValue:-90,walkTime:!1,walkDuration:1.6,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("shooting",0.1,[7,6,5,4,3,2,1,0],!0);
this.animSheet=this.walking.sheet;
this.addAnim("idle",1,[6]);
this.addAnim("walking",0.1,[0,1,2,3,4,5]);
this.animSheet=this.drible.sheet;
this.addAnim("drible",0.1,[0,1,2,3,4,5,6,7]);
this.animSheet=this.fail.sheet;
this.addAnim("fail",0.1,[0,1,2,3,4,5,6],!0);
this.endPos=this.pos;
this.walkTimer()
},ready:function(){
this.touchArea=
ig.game.getEntitiesByType(EntityTouchArea)[0]
},update:function(){
this.parent();
this.pointerNew=ig.game.getEntitiesByType(EntityNewPointer)[0];
ig.game.throwBall=!0;
this.walkTime&&0<this.walkTime.delta()&&(this.walkTime=!1,this.vel.y=0,this.currentAnim=this.anims.idle,this.pointerNew.hide=!0,ig.game.playerIdle=!0);
!1==this.callOnce&&(0>=ig.game.score?this.spawnedPos(5):(this.playerPos=7*Math.random(),0>this.playerPos?this.spawnedPos(3):2>this.playerPos&&0<this.playerPos?this.spawnedPos(4):3>this.playerPos&&
1<this.playerPos?this.spawnedPos(3):4>this.playerPos&&2<this.playerPos?this.spawnedPos(4):5>this.playerPos&&3<this.playerPos?this.spawnedPos(5):6>this.playerPos&&4<this.playerPos?this.spawnedPos(6):7>this.playerPos&&5<this.playerPos&&this.spawnedPos(5)),this.callOnce=!0);
this.movePlayer&&(!1==this.callOnce1&&(this.spawnerBall=ig.game.getEntitiesByType(EntityBallSpawner)[0],this.spawnerBall.kill(),this.currentAnim=this.anims.drible,this.callOnce1=!0),this.tween({
pos:{
x:this.endPos.x,y:this.endPos.y
}
},
1,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Elastic.EaseOut,delay:0
}).start());
ig.game.sortEntitiesDeferred()
},spawnedPos:function(b){
switch(b){
case 1:this.endPos.x=220;
this.playerPos=1;
break;
case 2:this.endPos.x=404;
this.endPos.y=450;
this.playerPos=2;
break;
case 3:this.endPos.x=348;
this.endPos.y=480;
this.playerPos=3;
break;
case 4:this.endPos.x=290;
this.endPos.y=490;
this.playerPos=4;
break;
case 5:this.endPos.x=150;
this.endPos.y=490;
this.playerPos=5;
break;
case 6:this.endPos.x=90;
this.endPos.y=
480;
this.playerPos=6;
break;
case 7:this.endPos.x=52,this.endPos.y=450,this.playerPos=7
}
},walkTimer:function(){
this.walkTime||(this.vel.y=this.velValue,this.currentAnim=this.anims.walking,this.walkTime=new ig.Timer(this.walkDuration))
}
})
});
ig.baked=!0;

ig.module("game.entities.ball-player").requires("impact.entity").defines(function(){
var b=new ig.Timer;
EntityBallPlayer=ig.Entity.extend({
size:{
x:30,y:27
},type:ig.Entity.TYPE.A,animSheet:new ig.AnimationSheet("media/graphics/sprites/ball-player.png",35,35),bouncePlayer:{
sheet:new ig.AnimationSheet("media/graphics/sprites/bounce-fx-player.png",40,33),size:{
x:40,y:33
}
},zIndex:1500,callOnce:!1,callOnce1:!1,callOnce2:!1,callOnce3:!1,movePlayer:!1,fail:!1,bounceLeft:!1,bounceRight:!1,bounceOff:!1,velValueY:-900,
accelValueY:1500,velValueY1:-2E3,accelValueY1:1500,velValueX:0,velValueX1:-20,velValueX2:20,accelValueX:0,balPos:0,TimeDuration:0.09,timeBall:!1,timeKill:!1,maxVel:{
x:1E3,y:1E3
},init:function(b,d,e){
this.parent(b,d,e);
this.addAnim("idle",0.05,[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23],!0);
this.addAnim("ballSpin",0.09,[16,17,18,19,20,21,22,23]);
this.currentAnim=this.anims.idle;
this.animSheet=this.bouncePlayer.sheet;
this.addAnim("bouncePlayer",0.08,[0,1,2,3,4],!0);
this.basketArea=
ig.game.getEntitiesByType(EntityBasketArea)[0];
this.topArea=ig.game.getEntitiesByType(EntityTopArea)[0];
this.touchArea=ig.game.getEntitiesByType(EntityTouchArea)[0];
this.player=ig.game.getEntitiesByType(EntityPlayer)[0];
this.coach=ig.game.getEntitiesByType(EntityCoach)[0]
},update:function(){
this.parent();
ig.game.throwBall&&(!1==this.callOnce3&&(this.touchArea.callOnce=!1,this.callOnce3=!0),this.vel.y=this.velValueY,this.vel.x=this.velValueX,this.distanceY=this.basketArea.pos.y-this.pos.y,this.distanceX=
this.basketArea.pos.x-this.pos.x,275>this.pos.y&&(this.accel.y+=this.accelValueY,this.accel.x=this.accelValueX,this.fallBall=!0),this.fail?this.bounceOff?this.bounceLeft?(this.vel.y=this.velValueY1,this.vel.x=this.velValueX1,this.distanceTopY=this.topArea.pos.y-this.pos.y,-60>this.distanceTopY&&(this.accel.y+=this.accelValueY1,this.fallBall1=!0),this.fallBall1&&-200>this.distanceY&&(this.accel.y=0,this.accelValueY1+=3E3,this.velValueY1+=400,this.currentAnim=this.anims.ballSpin),0<=this.velValueY1&&
(this.velValueY1=this.velValueY=this.accel.y=0,this.timerBall())):this.bounceRight&&(this.vel.y=this.velValueY1,this.vel.x=this.velValueX2,this.distanceTopY=this.topArea.pos.y-this.pos.y,-60>this.distanceTopY&&(this.accel.y+=this.accelValueY1,this.fallBall1=!0),this.fallBall1&&-200>this.distanceY&&(this.accel.y=0,this.accelValueY1+=3E3,this.velValueY1+=400,this.currentAnim=this.anims.ballSpin),0<=this.velValueY1&&(this.velValueY1=this.velValueY=this.accel.y=0,this.timerBall())):!this.addScore&&this.fallBall&&
-200>this.distanceY&&(this.accel.y=0,this.accelValueY+=1E3,this.velValueY+=100,this.currentAnim=this.anims.ballSpin,8500<=this.accelValueY&&(this.accelValueX=this.velValueX=this.accelValueY=this.velValueY=this.accel.y=0,this.timerBall())):(this.fallBall&&-200>this.distanceY&&(this.accel.y=0,this.accelValueY+=2500,this.velValueY+=100,this.currentAnim=this.anims.ballSpin),8500<=this.accelValueY&&(this.velValueX=this.accelValueY=this.velValueY=this.accel.y=0,this.timerBall())));
!this.fail&&this.addScore&&
(!1==this.callOnce2&&(ig.game.score+=1,this.velValueX=10,this.player.movePlayer=!0,this.player.callOnce1=!1,this.player.callOnce=!1,ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.swish),b.reset(),this.callOnce2=!0),this.addScore=!1);
this.timeBall&&0<this.timeBall.delta()&&(this.timeBall=!1,this.currentAnim=this.anims.bouncePlayer,this.currentAnim.rewind(),this.touchArea.callOnce1=!1,ig.game.throwBall=!1,this.timerKill());
this.timeKill&&0<this.timeKill.delta()&&(this.timeKill=!1,
this.kill());
2==this.balPos&&this.touchArea.touchLeft?(this.accelValueX=50,this.velValueX=-150):3==this.balPos&&this.touchArea.touchLeft?(this.accelValueX=50,this.velValueX=-100):4==this.balPos&&this.touchArea.touchLeft?(this.accelValueX=70,this.velValueX=-50):5==this.balPos&&this.touchArea.touchLeft||5==this.balPos&&this.touchArea.touchRight?(this.accelValueX=90,this.velValueX=53):6==this.balPos&&this.touchArea.touchRight?(this.accelValueX=110,this.velValueX=105):7==this.balPos&&this.touchArea.touchRight?
(this.accelValueX=100,this.velValueX=140):2==this.balPos&&this.touchArea.touchRight?(this.accelValueX=50,this.velValueX=-140,this.bounceRight=this.fail=!0):3==this.balPos&&this.touchArea.touchRight?(this.accelValueX=50,this.velValueX=-85,this.bounceRight=this.fail=!0):4==this.balPos&&this.touchArea.touchRight?(this.accelValueX=50,this.velValueX=-35,this.bounceRight=this.fail=!0):6==this.balPos&&this.touchArea.touchLeft?(this.accelValueX=70,this.velValueX=90,this.bounceLeft=this.fail=!0):7==this.balPos&&
this.touchArea.touchLeft&&(this.accelValueX=100,this.velValueX=130,this.bounceLeft=this.fail=!0)
},timerBall:function(){
this.timeBall||(this.timeBall=new ig.Timer(this.TimeDuration))
},timerKill:function(){
this.timeKill||(this.timeKill=new ig.Timer(this.TimeDuration))
}
})
});
ig.baked=!0;

ig.module("game.entities.ball-spawner").requires("impact.entity").defines(function(){
EntityBallSpawner=ig.Entity.extend({
zIndex:1E3,init:function(b,c,d){
this.parent(b,c,d);
this.player=ig.game.getEntitiesByType(EntityPlayer)[0];
this.playerPos=this.player.playerPos;
0>=ig.game.score?this.spawnBall(5):1==this.playerPos?this.spawnBall(3):2==this.playerPos?this.spawnBall(2):3==this.playerPos?this.spawnBall(3):4==this.playerPos?this.spawnBall(4):5==this.playerPos?this.spawnBall(5):6==this.playerPos?this.spawnBall(6):
7==this.playerPos&&this.spawnBall(7)
},spawnBall:function(b){
this.player=ig.game.getEntitiesByType(EntityPlayer)[0];
switch(b){
case 1:ig.game.spawnEntity(EntityBallPlayer,this.player.pos.x,560,{
balPos:1
});
break;
case 2:ig.game.spawnEntity(EntityBallPlayer,this.player.pos.x,512,{
balPos:2
});
break;
case 3:ig.game.spawnEntity(EntityBallPlayer,this.player.pos.x,540,{
balPos:3
});
break;
case 4:ig.game.spawnEntity(EntityBallPlayer,this.player.pos.x,556,{
balPos:4
});
break;
case 5:ig.game.spawnEntity(EntityBallPlayer,
this.player.pos.x,556,{
balPos:5
});
break;
case 6:ig.game.spawnEntity(EntityBallPlayer,this.player.pos.x,540,{
balPos:6
});
break;
case 7:ig.game.spawnEntity(EntityBallPlayer,this.player.pos.x,512,{
balPos:7
})
}
}
})
});
ig.baked=!0;

ig.module("game.entities.score-dialog").requires("impact.entity").defines(function(){
EntityScoreDialog=ig.Entity.extend({
size:{
x:131,y:97
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/sprites/score-dialog.png",131,97),zIndex:1E3,callOnce:!1,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle
},update:function(){
this.parent();
10==ig.game.score&&!1==this.callOnce&&(this.btnExit=ig.game.spawnEntity(EntityBtnExit,20,30),this.callOnce=
!0)
},draw:function(){
this.parent();
this.ctx=ig.system.context;
this.ctx.save();
this.ctx.align="center";
this.ctx.font="15px bit-wonder";
this.ctx.align="center";
this.ctx.font="40px bit-wonder";
1==ig.game.score?this.ctx.fillText(ig.game.score,400,115):1<ig.game.score&&9>=ig.game.score?this.ctx.fillText(ig.game.score,390,115):10==ig.game.score?this.ctx.fillText(ig.game.score,380,115):11==ig.game.score?this.ctx.fillText(ig.game.score,390,115):11<ig.game.score&&20>ig.game.score?this.ctx.fillText(ig.game.score,
380,115):20<=ig.game.score&&100>ig.game.score?this.ctx.fillText(ig.game.score,370,115):100<=ig.game.score&&this.ctx.fillText(ig.game.score,360,115);
this.ctx.restore()
}
})
});
ig.baked=!0;

ig.module("game.entities.score-dialog-competition").requires("impact.entity").defines(function(){
EntityScoreDialogCompetition=ig.Entity.extend({
size:{
x:131,y:97
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/sprites/score-dialog.png",131,97),zIndex:1E3,result:"",callOnce:!1,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle
},update:function(){
this.parent()
},draw:function(){
this.parent();
this.ctx=ig.system.context;
this.ctx.save();

this.player=ig.game.getEntitiesByType(EntityPlayerCompetition)[0];
this.ctx.align="center";
this.ctx.font="15px bit-wonder";
0<ig.game.scorePlayer&&10>ig.game.scorePlayer?this.ctx.fillText(ig.game.scorePlayer,450,90):this.ctx.fillText(ig.game.scorePlayer,445,90);
1<ig.game.scoreEnemy&&10>ig.game.scoreEnemy?this.ctx.fillText(ig.game.scoreEnemy,450,120):10<=ig.game.scoreEnemy&&100>=ig.game.scoreEnemy?this.ctx.fillText(ig.game.scoreEnemy,445,120):1==ig.game.scoreEnemy&&this.ctx.fillText(ig.game.scoreEnemy,
450,120);
this.ctx.font="15px bit-wonder";
this.ctx.fillText(_STRINGS.Game.Player,350,90);
this.ctx.fillText(_STRINGS.Game.Enemy,350,120);
this.ctx.restore()
}
})
});
ig.baked=!0;

ig.module("game.entities.new-pointer").requires("impact.entity").defines(function(){
EntityNewPointer=ig.Entity.extend({
size:{
x:92,y:68
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/sprites/pointer.png",100,68),zIndex:1E3,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.8,[0,1]);
this.currentAnim=this.anims.idle
},update:function(){
this.parent();
this.hide&&(this.currentAnim=null,this.pos.x=900)
}
})
});
ig.baked=!0;

ig.module("game.entities.player-competition").requires("impact.entity").defines(function(){
var b=new ig.Timer,c=new ig.Timer,d=new ig.Timer;
EntityPlayerCompetition=ig.Entity.extend({
size:{
x:58,y:125
},type:ig.Entity.TYPE.B,checkAgainst:ig.Entity.TYPE.A,animSheet:new ig.AnimationSheet("media/graphics/sprites/player-jump.png",58,125),drible:{
size:{
x:68,y:125
},sheet:new ig.AnimationSheet("media/graphics/sprites/player-drible.png",68,125)
},walking:{
size:{
x:41.5,y:82
},sheet:new ig.AnimationSheet("media/graphics/sprites/player-walk-up.png",
41.5,82)
},fail:{
size:{
x:43,y:76
},sheet:new ig.AnimationSheet("media/graphics/sprites/player-fail.png",43,76)
},zIndex:2E3,callOnce:!1,callOnce1:!1,callOnce2:!1,callOnce3:!1,callOnce4:!1,timeCompetition:!1,timeReady:!1,timesUp:!1,walkTime:!1,velValue:-90,timeCount:0,timeCountReady:0,TimeDuration:31,walkDuration:1.6,readyDuration:6,init:function(b,c,j){
this.parent(b,c,j);
this.addAnim("shooting",0.1,[7,6,5,4,3,2,1,0],!0);
this.animSheet=this.walking.sheet;
this.addAnim("idle",1,[6]);
this.addAnim("walking",
0.1,[0,1,2,3,4,5]);
this.animSheet=this.drible.sheet;
this.addAnim("drible",0.1,[0,1,2,3,4,5,6,7]);
this.animSheet=this.fail.sheet;
this.addAnim("fail",0.1,[0,1,2,3,4,5,6],!0);
this.endPos=this.pos;
d.set(12);
this.walkTimer();
this.timerReady()
},ready:function(){
this.touchArea=ig.game.getEntitiesByType(EntityTouchAreaCompetition)[0];
this.enemy=ig.game.getEntitiesByType(EntityEnemy)[0]
},update:function(){
this.parent();
ig.game.throwBall=!0;
this.walkTime&&0<this.walkTime.delta()&&(this.walkTime=!1,this.vel.y=
0,this.currentAnim=this.anims.idle);
this.timeReady&&0<this.timeReady.delta()&&(this.timeReadyIndicator=this.timeReady=!1,ig.game.playerIdle=!0,this.timerCompetition(),!1==this.callOnce3&&(ig.game.throwBallEnemy=!0,this.enemy.currentAnim=this.enemy.anims.shooting,this.enemy.currentAnim.rewind(),this.enemy.offset.y=45,this.enemy.offset.x=10,ig.game.spawnEntity(EntityBallEnemySpawner,0,0),this.callOnce1=!0));
!1==this.callOnce&&(0>=ig.game.scorePlayer?this.spawnedPos(5):(this.playerPos=8*Math.random(),
0>this.playerPos?this.spawnedPos(3):2>this.playerPos&&0<this.playerPos?this.spawnedPos(6):3>this.playerPos&&1<this.playerPos?this.spawnedPos(5):4>this.playerPos&&2<this.playerPos?this.spawnedPos(6):5>this.playerPos&&3<this.playerPos?this.spawnedPos(3):6>this.playerPos&&4<this.playerPos?this.spawnedPos(5):7>this.playerPos&&5<this.playerPos?this.spawnedPos(3):8>this.playerPos&&6<this.playerPos&&this.spawnedPos(6)),this.callOnce=!0);
this.movePlayer&&(!1==this.callOnce1&&(this.spawnerBall=ig.game.getEntitiesByType(EntityBallSpawnerCompetition)[0],
this.spawnerBall.kill(),this.currentAnim=this.anims.drible,this.callOnce1=!0),this.tween({
pos:{
x:this.endPos.x,y:this.endPos.y
}
},1,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Elastic.EaseOut,delay:0
}).start());
this.timeCompetition&&0<this.timeCompetition.delta()&&(this.timeIndicator=this.timeCompetition=!1,this.timesUp=!0,!1==this.callOnce2&&(ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.timesup),b.reset(),this.callOnce2=!0));
12<d.delta()&&!1==this.callOnce4&&(ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.lastseconds),
c.reset(),this.callOnce4=!0);
ig.game.sortEntitiesDeferred()
},spawnedPos:function(b){
switch(b){
case 2:this.endPos.x=404;
this.endPos.y=450;
this.playerPos=2;
break;
case 3:this.endPos.x=348;
this.endPos.y=480;
this.playerPos=3;
break;
case 4:this.endPos.x=290;
this.endPos.y=490;
this.playerPos=4;
break;
case 5:this.endPos.x=150;
this.endPos.y=490;
this.playerPos=5;
break;
case 6:this.endPos.x=90;
this.endPos.y=480;
this.playerPos=6;
break;
case 7:this.endPos.x=52,this.endPos.y=450,this.playerPos=7
}
},timerCompetition:function(){
this.timeCount=
0;
this.timeIndicator=!0;
this.timeCompetition||(this.timeCompetition=new ig.Timer(this.TimeDuration))
},walkTimer:function(){
this.walkTime||(this.vel.y=this.velValue,this.currentAnim=this.anims.walking,this.walkTime=new ig.Timer(this.walkDuration))
},timerReady:function(){
this.timeCountReady=0;
this.timeReadyIndicator=!0;
this.timeReady||(this.timeReady=new ig.Timer(this.readyDuration))
}
})
});
ig.baked=!0;

ig.module("game.entities.ball-player-competition").requires("impact.entity").defines(function(){
var b=new ig.Timer,c=new ig.Timer;
EntityBallPlayerCompetition=ig.Entity.extend({
size:{
x:30,y:27
},type:ig.Entity.TYPE.A,animSheet:new ig.AnimationSheet("media/graphics/sprites/ball-player.png",35,35),bouncePlayer:{
sheet:new ig.AnimationSheet("media/graphics/sprites/bounce-fx-player.png",40,33),size:{
x:40,y:33
}
},zIndex:1500,callOnce:!1,callOnce1:!1,callOnce2:!1,callOnce3:!1,callOnce4:!1,callOnce5:!1,movePlayer:!1,
fail:!1,bounceLeft:!1,bounceRight:!1,velValueY:-900,accelValueY:1500,velValueY1:-2E3,accelValueY1:1500,velValueX:0,velValueX1:-20,velValueX2:20,accelValueX:0,balPos:0,TimeDuration:0.09,timeBall:!1,timeKill:!1,maxVel:{
x:1E3,y:1E3
},init:function(b,c,g){
this.parent(b,c,g);
this.addAnim("idle",0.05,[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23],!0);
this.addAnim("ballSpin",0.09,[16,17,18,19,20,21,22,23]);
this.currentAnim=this.anims.idle;
this.animSheet=this.bouncePlayer.sheet;
this.addAnim("bouncePlayer",
0.08,[0,1,2,3,4],!0);
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0];
this.basketArea=ig.game.getEntitiesByType(EntityBasketAreaCompetition)[0];
this.topArea=ig.game.getEntitiesByType(EntityTopAreaCompetition)[0];
this.touchArea=ig.game.getEntitiesByType(EntityTouchAreaCompetition)[0];
this.player=ig.game.getEntitiesByType(EntityPlayerCompetition)[0]
},update:function(){
this.parent();
ig.game.throwBall&&(!1==this.callOnce5&&(this.touchArea.callOnce=!1,this.basketArea.checkAgainst=ig.Entity.TYPE.A,
this.callOnce5=!0),this.vel.y=this.velValueY,this.vel.x=this.velValueX,this.distanceY=this.basketArea.pos.y-this.pos.y,this.distanceX=this.basketArea.pos.x-this.pos.x,275>this.pos.y&&(this.accel.y+=this.accelValueY,this.accel.x=this.accelValueX,this.fallBall=!0),this.fail?this.bounceOff?this.bounceLeft?(this.vel.y=this.velValueY1,this.vel.x=this.velValueX1,this.distanceTopY=this.topArea.pos.y-this.pos.y,-60>this.distanceTopY&&(this.accel.y+=this.accelValueY1,this.fallBall1=!0),this.fallBall1&&-200>
this.distanceY&&(this.accel.y=0,this.accelValueY1+=3E3,this.velValueY1+=400,this.currentAnim=this.anims.ballSpin),0<=this.velValueY1&&(this.velValueY1=this.velValueY=this.accel.y=0,this.timerBall())):this.bounceRight&&(this.vel.y=this.velValueY1,this.vel.x=this.velValueX2,this.distanceTopY=this.topArea.pos.y-this.pos.y,-60>this.distanceTopY&&(this.accel.y+=this.accelValueY1,this.fallBall1=!0),this.fallBall1&&-200>this.distanceY&&(this.accel.y=0,this.accelValueY1+=3E3,this.velValueY1+=400,this.currentAnim=
this.anims.ballSpin),0<=this.velValueY1&&(this.velValueY1=this.velValueY=this.accel.y=0,this.timerBall())):!this.addScore&&this.fallBall&&-200>this.distanceY&&(this.accel.y=0,this.accelValueY+=1E3,this.velValueY+=100,this.currentAnim=this.anims.ballSpin,8500<=this.accelValueY&&(this.accelValueX=this.velValueX=this.accelValueY=this.velValueY=this.accel.y=0,this.timerBall())):(this.fallBall&&-200>this.distanceY&&(this.accel.y=0,this.accelValueY+=2500,this.velValueY+=100,this.currentAnim=this.anims.ballSpin,
this.player.failAnim=!1),8500<=this.accelValueY&&(this.velValueX=this.accelValueY=this.velValueY=this.accel.y=0,this.timerBall())));
!this.fail&&this.addScore&&(!1==this.callOnce2&&(!1==this.player.timesUp?ig.game.scorePlayer+=1:!0==this.player.timesUp&&(ig.game.scorePlayer+=0),this.velValueX=10,this.player.movePlayer=!0,this.player.callOnce1=!1,this.player.callOnce=!1,ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.swish),b.reset(),ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.ballin),
c.reset(),this.callOnce2=!0),this.addScore=!1);
this.timeBall&&0<this.timeBall.delta()&&(this.timeBall=!1,this.currentAnim=this.anims.bouncePlayer,this.currentAnim.rewind(),ig.game.throwBall=!1,this.touchArea.callOnce1=!1,this.timerKill());
this.timeKill&&0<this.timeKill.delta()&&(this.timeKill=!1,this.kill());
2==this.balPos&&this.touchArea.touchLeft?(this.accelValueX=50,this.velValueX=-150):3==this.balPos&&this.touchArea.touchLeft?(this.accelValueX=50,this.velValueX=-100):4==this.balPos&&this.touchArea.touchLeft?
(this.accelValueX=70,this.velValueX=-50):5==this.balPos?(this.accelValueX=90,this.velValueX=53):6==this.balPos&&this.touchArea.touchRight?(this.accelValueX=110,this.velValueX=105):7==this.balPos&&this.touchArea.touchRight?(this.accelValueX=100,this.velValueX=140):2==this.balPos&&this.touchArea.touchRight?(this.accelValueX=50,this.velValueX=-100,this.fail=!0,this.bounceOff=!1):3==this.balPos&&this.touchArea.touchRight?(this.accelValueX=50,this.velValueX=-85,this.bounceRight=this.fail=!0):4==this.balPos&&
this.touchArea.touchRight?(this.accelValueX=50,this.velValueX=-35,this.bounceRight=this.fail=!0):6==this.balPos&&this.touchArea.touchLeft?(this.accelValueX=70,this.velValueX=90,this.bounceLeft=this.fail=!0):7==this.balPos&&this.touchArea.touchLeft&&(this.accelValueX=100,this.velValueX=110,this.fail=!0,this.bounceOff=!1)
},timerBall:function(){
this.timeBall||(this.timeBall=new ig.Timer(this.TimeDuration))
},timerKill:function(){
this.timeKill||(this.timeKill=new ig.Timer(this.TimeDuration))
}
})
});

ig.baked=!0;

ig.module("game.entities.ball-spawner-competition").requires("impact.entity").defines(function(){
EntityBallSpawnerCompetition=ig.Entity.extend({
zIndex:1E3,init:function(b,c,d){
this.parent(b,c,d);
this.player=ig.game.getEntitiesByType(EntityPlayerCompetition)[0];
this.playerPos=this.player.playerPos;
0>=ig.game.scorePlayer?this.spawnBall(5):1==this.playerPos?this.spawnBall(3):2==this.playerPos?this.spawnBall(2):3==this.playerPos?this.spawnBall(3):4==this.playerPos?this.spawnBall(4):5==this.playerPos?this.spawnBall(5):
6==this.playerPos?this.spawnBall(6):7==this.playerPos&&this.spawnBall(7)
},spawnBall:function(b){
this.player=ig.game.getEntitiesByType(EntityPlayerCompetition)[0];
switch(b){
case 1:ig.game.spawnEntity(EntityBallPlayerCompetition,this.player.pos.x,560,{
balPos:1
});
break;
case 2:ig.game.spawnEntity(EntityBallPlayerCompetition,this.player.pos.x,512,{
balPos:2
});
break;
case 3:ig.game.spawnEntity(EntityBallPlayerCompetition,this.player.pos.x,540,{
balPos:3
});
break;
case 4:ig.game.spawnEntity(EntityBallPlayerCompetition,
this.player.pos.x,556,{
balPos:4
});
break;
case 5:ig.game.spawnEntity(EntityBallPlayerCompetition,this.player.pos.x,556,{
balPos:5
});
break;
case 6:ig.game.spawnEntity(EntityBallPlayerCompetition,this.player.pos.x,540,{
balPos:6
});
break;
case 7:ig.game.spawnEntity(EntityBallPlayerCompetition,this.player.pos.x,512,{
balPos:7
})
}
}
})
});
ig.baked=!0;

ig.module("game.entities.enemy").requires("impact.entity").defines(function(){
EntityEnemy=ig.Entity.extend({
size:{
x:58,y:125
},type:ig.Entity.TYPE.B,checkAgainst:ig.Entity.TYPE.A,animSheet:new ig.AnimationSheet("media/graphics/sprites/enemy-jump.png",58,125),drible:{
size:{
x:68,y:125
},sheet:new ig.AnimationSheet("media/graphics/sprites/enemy-drible.png",68,125)
},walking:{
size:{
x:42,y:82
},sheet:new ig.AnimationSheet("media/graphics/sprites/enemy-walk-up.png",42,82)
},fail:{
size:{
x:43,y:76
},sheet:new ig.AnimationSheet("media/graphics/sprites/enemy-fail.png",
43,76)
},zIndex:2E3,callOnce:!1,callOnce1:!1,velValue:-90,walkTime:!1,walkDuration:1.6,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("shooting",0.1,[7,6,5,4,3,2,1,0],!0);
this.animSheet=this.walking.sheet;
this.addAnim("idle",1,[6]);
this.addAnim("walking",0.1,[0,1,2,3,4,5]);
this.animSheet=this.drible.sheet;
this.addAnim("drible",0.1,[0,1,2,3,4,5,6,7]);
this.animSheet=this.fail.sheet;
this.addAnim("fail",0.1,[0,1,2,3,4,5,6],!0);
this.endPos=this.pos;
this.walkTimer()
},ready:function(){
this.player=ig.game.getEntitiesByType(EntityPlayerCompetition)[0]
},
update:function(){
this.parent();
this.walkTime&&0<this.walkTime.delta()&&(this.walkTime=!1,this.vel.y=0,this.currentAnim=this.anims.idle,ig.game.enemyIdle=!0);
!1==this.callOnce&&(0>=ig.game.scoreEnemy?this.spawnedPos(4):(this.enemyPos=8*Math.random(),0>this.enemyPos?this.spawnedPos(2):2>this.enemyPos&&0<this.enemyPos?this.spawnedPos(4):3>this.enemyPos&&1<this.enemyPos?this.spawnedPos(7):4>this.enemyPos&&2<this.enemyPos?this.spawnedPos(4):5>this.enemyPos&&3<this.enemyPos?this.spawnedPos(2):6>this.enemyPos&&
4<this.enemyPos?this.spawnedPos(7):7>this.enemyPos&&5<this.enemyPos?this.spawnedPos(2):8>this.enemyPos&&6<this.enemyPos&&this.spawnedPos(4)),this.callOnce=!0);
this.movePlayer&&(!1==this.callOnce1&&(this.spawnerBall=ig.game.getEntitiesByType(EntityBallEnemySpawner)[0],this.spawnerBall.kill(),this.currentAnim=this.anims.drible,this.offset.y=45,this.offset.x=10,this.callOnce1=!0),this.tween({
pos:{
x:this.endPos.x,y:this.endPos.y
}
},1,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Elastic.EaseOut,
delay:0
}).start());
ig.game.sortEntitiesDeferred()
},spawnedPos:function(b){
switch(b){
case 1:this.endPos.x=220;
this.enemyPos=1;
break;
case 2:this.endPos.x=404;
this.endPos.y=460;
this.enemyPos=2;
break;
case 3:this.endPos.x=348;
this.endPos.y=480;
this.enemyPos=3;
break;
case 4:this.endPos.x=290;
this.endPos.y=490;
this.enemyPos=4;
break;
case 5:this.endPos.x=150;
this.endPos.y=490;
this.enemyPos=5;
break;
case 6:this.endPos.x=90;
this.endPos.y=480;
this.enemyPos=6;
break;
case 7:this.endPos.x=52,this.endPos.y=460,this.enemyPos=
7
}
},walkTimer:function(){
this.walkTime||(this.vel.y=this.velValue,this.currentAnim=this.anims.walking,this.walkTime=new ig.Timer(this.walkDuration))
}
})
});
ig.baked=!0;

ig.module("game.entities.ball-enemy").requires("impact.entity").defines(function(){
var b=new ig.Timer;
EntityBallEnemy=ig.Entity.extend({
size:{
x:30,y:27
},type:ig.Entity.TYPE.A,animSheet:new ig.AnimationSheet("media/graphics/sprites/ball-enemy.png",35,35),bouncePlayer:{
sheet:new ig.AnimationSheet("media/graphics/sprites/bounce-fx-enemy.png",40,33),size:{
x:40,y:33
}
},zIndex:1500,callOnce:!1,callOnce1:!1,callOnce2:!1,callOnce3:!1,callOnce4:!1,callOnce5:!1,movePlayer:!1,fail:!1,bounceLeft:!1,bounceRight:!1,
velValueY:-900,accelValueY:1500,velValueY1:-2E3,accelValueY1:1500,velValueX:0,velValueX1:-20,velValueX2:20,accelValueX:0,balPos:0,TimeDuration:0.1,timeBall:!1,timeKill:!1,maxVel:{
x:2E3,y:1E3
},init:function(b,d,e){
this.parent(b,d,e);
this.addAnim("idle",0.05,[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23],!0);
this.addAnim("ballSpin",0.09,[16,17,18,19,20,21,22,23]);
this.currentAnim=this.anims.idle;
this.animSheet=this.bouncePlayer.sheet;
this.addAnim("bouncePlayer",0.08,[0,1,2,3,4],!0);

this.basketArea=ig.game.getEntitiesByType(EntityBasketAreaCompetition)[0];
this.topArea=ig.game.getEntitiesByType(EntityTopAreaCompetition)[0];
this.touchArea=ig.game.getEntitiesByType(EntityTouchAreaCompetition)[0];
this.enemy=ig.game.getEntitiesByType(EntityEnemy)[0];
this.player=ig.game.getEntitiesByType(EntityPlayerCompetition)[0]
},update:function(){
this.parent();
ig.game.throwBallEnemy&&(this.vel.y=this.velValueY,this.vel.x=this.velValueX,this.distanceY=this.basketArea.pos.y-this.pos.y,this.distanceX=
this.basketArea.pos.x-this.pos.x,275>this.pos.y&&(this.accel.y+=this.accelValueY,this.accel.x=this.accelValueX,this.fallBall=!0),this.fail?this.bounceOff?this.bounceLeft?(this.vel.y=this.velValueY1,this.vel.x=this.velValueX1,this.distanceTopY=this.topArea.pos.y-this.pos.y,-60>this.distanceTopY&&(this.accel.y+=this.accelValueY1,this.fallBall1=!0),this.fallBall1&&-200>this.distanceY&&(this.accel.y=0,this.accelValueY1+=3E3,this.velValueY1+=400,this.currentAnim=this.anims.ballSpin),0<=this.velValueY1&&
(this.velValueY1=this.velValueY=this.accel.y=0,this.timerBall())):this.bounceRight&&(this.vel.y=this.velValueY1,this.vel.x=this.velValueX2,this.distanceTopY=this.topArea.pos.y-this.pos.y,-60>this.distanceTopY&&(this.accel.y+=this.accelValueY1,this.fallBall1=!0),this.fallBall1&&-200>this.distanceY&&(this.accel.y=0,this.accelValueY1+=3E3,this.velValueY1+=400,this.currentAnim=this.anims.ballSpin),0<=this.velValueY1&&(this.velValueY1=this.velValueY=this.accel.y=0,this.timerBall())):!this.addScore&&this.fallBall&&
-200>this.distanceY&&(this.accel.y=0,this.accelValueY+=1E3,this.velValueY+=100,this.currentAnim=this.anims.ballSpin,8500<=this.accelValueY&&(this.accelValueX=this.velValueX=this.accelValueY=this.velValueY=this.accel.y=0,this.enemy.movePlayer=!0,this.timerBall())):(this.fallBall&&-200>this.distanceY&&(this.accel.y=0,this.accelValueY+=2500,this.velValueY+=100,this.currentAnim=this.anims.ballSpin),8500<=this.accelValueY&&(this.velValueX=this.accelValueY=this.velValueY=this.accel.y=0,this.timerBall())));

!this.fail&&this.addScore&&(!1==this.callOnce2&&(!1==this.player.timesUp?ig.game.scoreEnemy+=1:!0==this.player.timesUp&&(ig.game.scoreEnemy+=0),this.velValueX=10,this.enemy.movePlayer=!0,this.enemy.callOnce1=!1,this.enemy.callOnce=!1,ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.swish),b.reset(),this.callOnce2=!0),this.addScore=!1);
this.timeBall&&0<this.timeBall.delta()&&(this.timeBall=!1,this.currentAnim=this.anims.bouncePlayer,this.currentAnim.rewind(),ig.game.throwBallEnemy=
!1,this.timerKill());
this.timeKill&&0<this.timeKill.delta()&&(this.timeKill=!1,this.kill());
2==this.balPos?(this.accelValueX=50,this.velValueX=-150):3==this.balPos?(this.accelValueX=50,this.velValueX=-100):4==this.balPos?(this.accelValueX=70,this.velValueX=-50):5==this.balPos?(this.accelValueX=90,this.velValueX=53):6==this.balPos?(this.accelValueX=110,this.velValueX=105):7==this.balPos?(this.accelValueX=100,this.velValueX=140):9==this.balPos?(this.accelValueX=50,this.velValueX=-90,this.bounceRight=
this.fail=!0):10==this.balPos?(this.accelValueX=70,this.velValueX=-45,this.bounceRight=this.fail=!0):13==this.balPos?(this.accelValueX=110,this.velValueX=130,this.bounceLeft=this.fail=!0):14==this.balPos&&(this.accelValueX=100,this.velValueX=170,this.bounceLeft=this.fail=!0)
},timerBall:function(){
this.timeBall||(this.timeBall=new ig.Timer(this.TimeDuration))
},timerKill:function(){
this.timeKill||(this.timeKill=new ig.Timer(this.TimeDuration))
}
})
});
ig.baked=!0;

ig.module("game.entities.ball-enemy-spawner").requires("impact.entity").defines(function(){
EntityBallEnemySpawner=ig.Entity.extend({
zIndex:1E3,init:function(b,c,d){
this.parent(b,c,d);
this.enemy=ig.game.getEntitiesByType(EntityEnemy)[0];
this.enemyPos=this.enemy.enemyPos;
0>=ig.game.scoreEnemy?this.spawnBall(4):1==this.enemyPos?this.spawnBall(7):2==this.enemyPos?this.spawnBall(2):3==this.enemyPos?this.spawnBall(3):4==this.enemyPos?this.spawnBall(4):5==this.enemyPos?this.spawnBall(5):6==this.enemyPos?
this.spawnBall(6):7==this.enemyPos&&this.spawnBall(7)
},spawnBall:function(b){
this.enemy=ig.game.getEntitiesByType(EntityEnemy)[0];
switch(b){
case 2:ig.game.spawnEntity(EntityBallEnemy,this.enemy.pos.x,512,{
balPos:2
});
break;
case 3:ig.game.spawnEntity(EntityBallEnemy,this.enemy.pos.x,540,{
balPos:3
});
break;
case 4:ig.game.spawnEntity(EntityBallEnemy,this.enemy.pos.x,556,{
balPos:4
});
break;
case 5:ig.game.spawnEntity(EntityBallEnemy,this.enemy.pos.x,556,{
balPos:5
});
break;
case 6:ig.game.spawnEntity(EntityBallEnemy,
this.enemy.pos.x,540,{
balPos:6
});
break;
case 7:ig.game.spawnEntity(EntityBallEnemy,this.enemy.pos.x,512,{
balPos:7
})
}
}
})
});
ig.baked=!0;

ig.module("game.entities.btn-exit").requires("impact.entity").defines(function(){
var b=new ig.Timer;
EntityBtnExit=ig.Entity.extend({
size:{
x:87,y:63
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/sprites/btn-quit.png",87,63),zIndex:9E3,small:!1,big:!1,init:function(b,d,e){
this.parent(b,d,e);
this.addAnim("idle",1,[1]);
this.addAnim("clicking",1,[0]);
this.currentAnim=this.anims.idle
},update:function(){
this.parent();
if(this.small&&0.8<this.scale.x){
var b=this.scale.x,b=b-0.03;
this.setScale(b,
b);
0.9>=b&&(this.small=!1,this.big=!0)
}else this.big&&1.2>this.scale.x&&(b=this.scale.x,b+=0.03,this.setScale(b,b),1<=b&&(this.big=this.small=!1))
},clicked:function(){
this.small=!0;
ig.game.practiceDone=!0;
ig.game.io.storageSet("mode-BL",ig.game.practiceDone)
},clicking:function(){
this.currentAnim=this.anims.clicking
},released:function(){
ig.game.director.loadLevel(1);
ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.shoot);
b.reset()
}
})
});
ig.baked=!0;

ig.module("game.entities.btn-exit-tutor").requires("impact.entity").defines(function(){
var b=new ig.Timer;
EntityBtnExitTutor=ig.Entity.extend({
size:{
x:87,y:63
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/sprites/btn-skip.png",86,62),zIndex:9E3,small:!1,big:!1,init:function(b,d,e){
this.parent(b,d,e);
this.addAnim("idle",0.5,[1,0]);
this.addAnim("clicking",1,[0]);
this.currentAnim=this.anims.idle
},update:function(){
this.parent();
if(this.small&&0.8<this.scale.x){
var b=this.scale.x,
b=b-0.03;
this.setScale(b,b);
0.9>=b&&(this.small=!1,this.big=!0)
}else this.big&&1.2>this.scale.x&&(b=this.scale.x,b+=0.03,this.setScale(b,b),1<=b&&(this.big=this.small=!1))
},clicked:function(){
this.small=!0;
ig.game.tutorial=!1;
ig.game.io.storageSet("tutorial-BL",ig.game.tutorial)
},clicking:function(){
this.currentAnim=this.anims.clicking
},released:function(){
ig.game.director.loadLevel(2);
ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.shoot);
b.reset()
},draw:function(){
this.parent();

this.ctx=ig.system.context;
this.ctx.save();
this.ctx.fillStyle="#A0522D";
this.ctx.textAlign="center";
this.ctx.font="17px bit-wonder";
this.ctx.fillText(_STRINGS.Game.skip,65,66);
this.ctx.restore()
}
})
});
ig.baked=!0;

ig.module("game.entities.select-level").requires("impact.entity").defines(function(){
EntitySelectLevel=ig.Entity.extend({
size:{
x:369,y:425
},animSheet:new ig.AnimationSheet("media/graphics/sprites/select-level-bg.png",369,425),callOnce:!1,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle;
this.btnplay=ig.game.getEntitiesByType(EntityButtonPlay)[0];
this.btnplay.type=ig.Entity.TYPE.NULL;
this.tween({
pos:{
x:48,y:116
}
},0.4,{
easing:ig.Tween.Easing.Quadratic.EaseOut
}).start()
},
update:function(){
this.parent()
},draw:function(){
this.parent();
this.ctx=ig.system.context;
this.ctx.align="center";
this.ctx.font="30px bit-wonder";
this.ctx.fillStyle="#000000";
this.ctx.fillText(_STRINGS.Game.SelectLevel,72,180);
this.ctx.align="center";
this.ctx.font="30px bit-wonder";
this.ctx.fillStyle="#FFFF00";
this.ctx.fillText(_STRINGS.Game.SelectLevel,72,176);
this.ctx.align="center";
this.ctx.font="18px bit-wonder";
this.ctx.fillStyle="#000000";
this.ctx.fillText(_STRINGS.Game.Training,173,344);
this.ctx.align=
"center";
this.ctx.font="18px bit-wonder";
this.ctx.fillStyle="#FFFF00";
this.ctx.fillText(_STRINGS.Game.Training,173,340);
this.ctx.align="center";
this.ctx.font="18px bit-wonder";
this.ctx.fillStyle="#000000";
this.ctx.fillText(_STRINGS.Game.Competition,145,489);
this.ctx.align="center";
this.ctx.font="18px bit-wonder";
this.ctx.fillStyle="#FFFF00";
this.ctx.fillText(_STRINGS.Game.Competition,145,485)
}
})
});
ig.baked=!0;

ig.module("game.entities.btn-practice").requires("impact.entity").defines(function(){
var b=new ig.Timer;
EntityBtnPractice=ig.Entity.extend({
size:{
x:299,y:63
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/sprites/btn-practice.png",299,96),zIndex:2E3,small:!1,big:!1,init:function(b,d,e){
this.parent(b,d,e);
this.addAnim("off",1,[0]);
this.addAnim("on",1,[1]);
this.currentAnim=this.anims.on;
this.tween({
pos:{
x:90,y:220
}
},0.4,{
easing:ig.Tween.Easing.Quadratic.EaseOut
}).start()
},update:function(){
this.parent();

if(this.small&&0.8<this.scale.x){
var b=this.scale.x,b=b-0.03;
this.setScale(b,b);
0.9>=b&&(this.small=!1,this.big=!0)
}else this.big&&1.2>this.scale.x&&(b=this.scale.x,b+=0.03,this.setScale(b,b),1<=b&&(this.big=this.small=!1))
},clicked:function(){
this.small=ig.game.practiceClicked=!0
},clicking:function(){

},released:function(){
!1==ig.game.tutorial?(ig.game.director.loadLevel(2),ig.game.spawnEntity(EntityPointer,0,0),ig.game.score=0):(ig.game.tutorial=!0,ig.game.scoreTutorial=0,ig.game.director.loadLevel(4),
ig.game.spawnEntity(EntityPointer,0,0));
ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.btnmenu);
b.reset()
}
})
});
ig.baked=!0;

ig.module("game.entities.btn-competition").requires("impact.entity").defines(function(){
var b=new ig.Timer;
EntityBtnCompetition=ig.Entity.extend({
size:{
x:299,y:63
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/sprites/btn-competition.png",299,96),zIndex:2E3,small:!1,big:!1,init:function(b,d,e){
this.parent(b,d,e);
this.addAnim("off",1,[0]);
this.addAnim("on",1,[1]);
this.currentAnim=this.anims.on;
this.tween({
pos:{
x:90,y:370
}
},0.4,{
easing:ig.Tween.Easing.Quadratic.EaseOut
}).start()
},
update:function(){
this.parent();
if(this.small&&0.8<this.scale.x){
var b=this.scale.x,b=b-0.03;
this.setScale(b,b);
0.9>=b&&(this.small=!1,this.big=!0)
}else this.big&&1.2>this.scale.x&&(b=this.scale.x,b+=0.03,this.setScale(b,b),1<=b&&(this.big=this.small=!1))
},clicked:function(){
!0==ig.game.practiceDone&&(this.small=ig.game.competitionMode=!0)
},clicking:function(){

},released:function(){
!0==ig.game.practiceDone&&(ig.game.director.loadLevel(3),ig.game.spawnEntity(EntityPointer,0,0),ig.game.scorePlayer=
0,ig.game.scoreEnemy=0,ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.btnmenu),b.reset())
}
})
});
ig.baked=!0;

ig.module("game.entities.result").requires("impact.entity").defines(function(){
EntityResult=ig.Entity.extend({
size:{
x:369,y:425
},animSheet:new ig.AnimationSheet("media/graphics/sprites/select-level-bg.png",369,425),win:new ig.Image("media/graphics/sprites/win.png"),lose:new ig.Image("media/graphics/sprites/lose.png"),draw1:new ig.Image("media/graphics/sprites/draw.png"),star:new ig.Image("media/graphics/sprites/star.png"),callOnce:!1,zIndex:8E3,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",
1,[0]);
this.currentAnim=this.anims.idle;
this.storage=new ig.Storage;
this.storage.initUnset("highscore-BL",ig.game.bestScorePlayer);
ig.game.bestScorePlayer=this.storage.getInt("highscore-BL")
},update:function(){
ig.game.scorePlayer>=ig.game.bestScorePlayer&&(ig.game.bestScorePlayer=ig.game.scorePlayer,this.storage.setHighest("highscore-BL",ig.game.bestScorePlayer));
this.parent()
},draw:function(){
this.parent();
this.basketArea=ig.game.getEntitiesByType(EntityBasketAreaCompetition)[0];
this.ctx=ig.system.context;

"win"==this.basketArea.result&&13<=ig.game.scorePlayer?(this.win.draw(95,140),this.star.draw(140,375),this.star.draw(200,360),this.star.draw(260,375),this.ctx.fillStyle="#000000",this.ctx.font="25px bit-wonder",this.ctx.fillText(_STRINGS.Game.Score,90,330),this.ctx.fillText(ig.game.scorePlayer,350,330),this.ctx.fillText(_STRINGS.Results.Title,90,360),this.ctx.fillText(ig.game.bestScorePlayer,350,360)):"win"==this.basketArea.result&&13>ig.game.scorePlayer&&10<=ig.game.scorePlayer?(this.win.draw(95,
140),this.star.draw(175,370),this.star.draw(230,370),this.ctx.fillStyle="#000000",this.ctx.font="25px bit-wonder",this.ctx.fillText(_STRINGS.Game.Score,90,330),this.ctx.fillText(ig.game.scorePlayer,350,330),this.ctx.fillText(_STRINGS.Results.Title,90,360),this.ctx.fillText(ig.game.bestScorePlayer,350,360)):"win"==this.basketArea.result&&10>ig.game.scorePlayer&&0<ig.game.scorePlayer?(this.win.draw(95,140),this.star.draw(200,350),this.ctx.fillStyle="#000000",this.ctx.font="25px bit-wonder",this.ctx.fillText(_STRINGS.Game.Score,
90,330),this.ctx.fillText(ig.game.scorePlayer,350,330),this.ctx.fillText(_STRINGS.Results.Title,90,360),this.ctx.fillText(ig.game.bestScorePlayer,350,360)):"lose"==this.basketArea.result?(this.lose.draw(80,140),this.ctx.fillStyle="#000000",this.ctx.font="25px bit-wonder",this.ctx.fillText(_STRINGS.Game.Score,90,330),this.ctx.fillText(ig.game.scorePlayer,350,330),this.ctx.fillText(_STRINGS.Results.Title,90,360),this.ctx.fillText(ig.game.bestScorePlayer,350,360)):"draw"==this.basketArea.result&&ig.game.scorePlayer==
ig.game.scoreEnemy&&(this.draw1.draw(68,180),this.ctx.fillStyle="#000000",this.ctx.font="25px bit-wonder",this.ctx.fillText(_STRINGS.Game.Score,90,330),this.ctx.fillText(ig.game.scorePlayer,350,330),this.ctx.fillText(_STRINGS.Results.Title,90,360),this.ctx.fillText(ig.game.bestScorePlayer,350,360))
}
})
});
ig.baked=!0;

ig.module("game.entities.btn-restart").requires("impact.entity").defines(function(){
var b=new ig.Timer;
EntityBtnRestart=ig.Entity.extend({
size:{
x:87,y:63
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/sprites/btn-replay.png",86,62),zIndex:9E3,small:!1,big:!1,init:function(b,d,e){
this.parent(b,d,e);
this.addAnim("idle",1,[1]);
this.addAnim("clicking",1,[0]);
this.currentAnim=this.anims.idle
},update:function(){
this.parent();
if(this.small&&0.8<this.scale.x){
var b=this.scale.x,b=
b-0.03;
this.setScale(b,b);
0.9>=b&&(this.small=!1,this.big=!0)
}else this.big&&1.2>this.scale.x&&(b=this.scale.x,b+=0.03,this.setScale(b,b),1<=b&&(this.big=this.small=!1))
},clicked:function(){
this.small=!0;
ig.game.competitionMode=!0;
ig.game.scorePlayer=0;
ig.game.scoreEnemy=0;
ig.game.director.loadLevel(3);
ig.game.spawnEntity(EntityPointer,0,0);
ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.shoot);
b.reset()
},clicking:function(){
this.currentAnim=this.anims.clicking
},released:function(){

}
})
});

ig.baked=!0;

ig.module("game.entities.player-tutor").requires("impact.entity").defines(function(){
EntityPlayerTutor=ig.Entity.extend({
size:{
x:58,y:125
},type:ig.Entity.TYPE.B,checkAgainst:ig.Entity.TYPE.A,animSheet:new ig.AnimationSheet("media/graphics/sprites/player-jump.png",58,125),drible:{
size:{
x:68,y:125
},sheet:new ig.AnimationSheet("media/graphics/sprites/player-drible.png",68,125)
},walking:{
size:{
x:41.5,y:82
},sheet:new ig.AnimationSheet("media/graphics/sprites/player-walk-up.png",41.5,82)
},fail:{
size:{
x:43,y:76
},
sheet:new ig.AnimationSheet("media/graphics/sprites/player-fail.png",43,76)
},zIndex:2E3,callOnce:!1,callOnce1:!1,velValue:-90,walkTime:!1,walkDuration:1.6,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("shooting",0.1,[7,6,5,4,3,2,1,0],!0);
this.animSheet=this.walking.sheet;
this.addAnim("idle",1,[6]);
this.addAnim("walking",0.1,[0,1,2,3,4,5]);
this.animSheet=this.drible.sheet;
this.addAnim("drible",0.1,[0,1,2,3,4,5,6,7]);
this.animSheet=this.fail.sheet;
this.addAnim("fail",0.1,[0,1,2,3,4,5,6],!0);

this.endPos=this.pos;
ig.game.spawnEntity(EntityScoreDialogTutor,340,60);
this.walkTimer()
},ready:function(){
this.touchArea=ig.game.getEntitiesByType(EntityTouchArea)[0]
},update:function(){
this.parent();
ig.game.throwBall=!0;
this.walkTime&&0<this.walkTime.delta()&&(this.walkTime=!1,this.vel.y=0,this.currentAnim=this.anims.idle,ig.game.playerIdle=!0);
!1==this.callOnce&&(0>=ig.game.scoreTutorial?this.spawnedPos(5):1==ig.game.scoreTutorial?this.spawnedPos(3):2==ig.game.scoreTutorial&&this.spawnedPos(6),
this.callOnce=!0);
this.movePlayer&&(!1==this.callOnce1&&(this.currentAnim=this.anims.drible,this.callOnce1=!0),this.tween({
pos:{
x:this.endPos.x,y:this.endPos.y
}
},1,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Elastic.EaseOut,delay:0
}).start());
ig.game.sortEntitiesDeferred()
},spawnedPos:function(b){
switch(b){
case 1:this.endPos.x=220;
this.playerPos=1;
break;
case 2:this.endPos.x=404;
this.endPos.y=450;
this.playerPos=2;
break;
case 3:this.endPos.x=348;
this.endPos.y=480;
this.playerPos=3;
break;

case 4:this.endPos.x=290;
this.endPos.y=490;
this.playerPos=4;
break;
case 5:this.endPos.x=150;
this.endPos.y=490;
this.playerPos=5;
break;
case 6:this.endPos.x=90;
this.endPos.y=480;
this.playerPos=6;
break;
case 7:this.endPos.x=52,this.endPos.y=450,this.playerPos=7
}
},walkTimer:function(){
this.walkTime||(this.vel.y=this.velValue,this.currentAnim=this.anims.walking,this.walkTime=new ig.Timer(this.walkDuration))
}
})
});
ig.baked=!0;

ig.module("game.entities.ball-player-tutor").requires("impact.entity").defines(function(){
EntityBallPlayerTutor=ig.Entity.extend({
size:{
x:30,y:27
},type:ig.Entity.TYPE.A,animSheet:new ig.AnimationSheet("media/graphics/sprites/ball-player.png",35,35),bouncePlayer:{
sheet:new ig.AnimationSheet("media/graphics/sprites/bounce-fx-player.png",40,33),size:{
x:40,y:33
}
},zIndex:1500,callOnce:!1,callOnce1:!1,callOnce2:!1,callOnce3:!1,callOnce4:!1,callOnce5:!1,movePlayer:!1,fail:!1,bounceLeft:!1,bounceRight:!1,
velValueY:-900,accelValueY:1500,velValueY1:-2E3,accelValueY1:1500,velValueX:0,velValueX1:-20,velValueX2:20,accelValueX:0,balPos:0,TimeDuration:0.1,timeBall:!1,timeKill:!1,maxVel:{
x:1E3,y:1E3
},init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.05,[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23],!0);
this.addAnim("ballSpin",0.09,[16,17,18,19,20,21,22,23]);
this.currentAnim=this.anims.idle;
this.animSheet=this.bouncePlayer.sheet;
this.addAnim("bouncePlayer",0.08,[0,1,2,3,4],!0)
},
update:function(){
this.parent();
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0];
this.basketArea=ig.game.getEntitiesByType(EntityBasketAreaTutor)[0];
this.topArea=ig.game.getEntitiesByType(EntityTopAreaTutor)[0];
this.touchArea=ig.game.getEntitiesByType(EntityTouchAreaTutor)[0];
this.player=ig.game.getEntitiesByType(EntityPlayerTutor)[0];
this.coach=ig.game.getEntitiesByType(EntityCoach)[0];
ig.game.throwBall&&(!1==this.callOnce5&&(this.touchArea.callOnce=!1,this.basketArea.checkAgainst=ig.Entity.TYPE.A,
this.callOnce5=!0),this.vel.y=this.velValueY,this.vel.x=this.velValueX,this.distanceY=this.basketArea.pos.y-this.pos.y,this.distanceX=this.basketArea.pos.x-this.pos.x,275>this.pos.y&&(this.accel.y+=this.accelValueY,this.accel.x=this.accelValueX,this.fallBall=!0),this.fail?this.bounceOff?this.bounceLeft?(this.vel.y=this.velValueY1,this.vel.x=this.velValueX1,this.distanceTopY=this.topArea.pos.y-this.pos.y,-60>this.distanceTopY&&(this.accel.y+=this.accelValueY1,this.fallBall1=!0),this.fallBall1&&-200>
this.distanceY&&(this.accel.y=0,this.accelValueY1+=3E3,this.velValueY1+=400,this.currentAnim=this.anims.ballSpin),0<=this.velValueY1&&(this.velValueY1=this.velValueY=this.accel.y=0,this.timerBall())):this.bounceRight&&(this.vel.y=this.velValueY1,this.vel.x=this.velValueX2,this.distanceTopY=this.topArea.pos.y-this.pos.y,-60>this.distanceTopY&&(this.accel.y+=this.accelValueY1,this.fallBall1=!0),this.fallBall1&&-200>this.distanceY&&(this.accel.y=0,this.accelValueY1+=3E3,this.velValueY1+=400,this.currentAnim=
this.anims.ballSpin),0<=this.velValueY1&&(this.velValueY1=this.velValueY=this.accel.y=0,this.timerBall())):!this.addScore&&this.fallBall&&-200>this.distanceY&&(this.accel.y=0,this.accelValueY+=1E3,this.velValueY+=100,this.currentAnim=this.anims.ballSpin,8500<=this.accelValueY&&(this.accelValueX=this.velValueX=this.accelValueY=this.velValueY=this.accel.y=0,this.timerBall())):(this.fallBall&&-200>this.distanceY&&(this.accel.y=0,this.accelValueY+=2500,this.velValueY+=100,this.currentAnim=this.anims.ballSpin),
8500<=this.accelValueY&&(this.velValueX=this.accelValueY=this.velValueY=this.accel.y=0,this.timerBall())));
!this.fail&&this.addScore&&(!1==this.callOnce2&&(ig.game.scoreTutorial+=1,this.velValueX=10,this.player.movePlayer=!0,this.player.callOnce1=!1,this.player.callOnce=!1,this.callOnce2=!0),this.addScore=!1);
this.timeBall&&0<this.timeBall.delta()&&(this.timeBall=!1,this.currentAnim=this.anims.bouncePlayer,this.currentAnim.rewind(),ig.game.throwBall=!1,this.touchArea.callOnce1=!1,this.timerKill());

this.timeKill&&0<this.timeKill.delta()&&(this.timeKill=!1,this.kill());
2==this.balPos&&this.touchArea.touchLeft?(this.accelValueX=50,this.velValueX=-150):3==this.balPos&&this.touchArea.touchLeft?(this.accelValueX=50,this.velValueX=-100):4==this.balPos&&this.touchArea.touchLeft?(this.accelValueX=70,this.velValueX=-50):5==this.balPos?(this.accelValueX=90,this.velValueX=53):6==this.balPos&&this.touchArea.touchRight?(this.accelValueX=110,this.velValueX=105):7==this.balPos&&this.touchArea.touchRight?(this.accelValueX=
100,this.velValueX=140):2==this.balPos&&this.touchArea.touchRight?(this.accelValueX=50,this.velValueX=-100,this.fail=!0,this.bounceOff=!1):3==this.balPos&&this.touchArea.touchRight?(this.accelValueX=50,this.velValueX=-85,this.bounceRight=this.fail=!0):4==this.balPos&&this.touchArea.touchRight?(this.accelValueX=50,this.velValueX=-35,this.bounceRight=this.fail=!0):6==this.balPos&&this.touchArea.touchLeft?(this.accelValueX=70,this.velValueX=90,this.bounceLeft=this.fail=!0):7==this.balPos&&this.touchArea.touchLeft&&
(this.accelValueX=100,this.velValueX=110,this.fail=!0,this.bounceOff=!1)
},timerBall:function(){
this.timeBall||(this.timeBall=new ig.Timer(this.TimeDuration))
},timerKill:function(){
this.timeKill||(this.timeKill=new ig.Timer(this.TimeDuration))
}
})
});
ig.baked=!0;

ig.module("game.entities.ball-spawner-tutor").requires("impact.entity").defines(function(){
EntityBallSpawnerTutor=ig.Entity.extend({
zIndex:1E3,init:function(b,c,d){
this.parent(b,c,d);
this.player=ig.game.getEntitiesByType(EntityPlayerTutor)[0];
this.playerPos=this.player.playerPos;
0>=ig.game.scoreTutorialTutorial?this.spawnBall(5):1==this.playerPos?this.spawnBall(3):2==this.playerPos?this.spawnBall(2):3==this.playerPos?this.spawnBall(3):4==this.playerPos?this.spawnBall(4):5==this.playerPos?this.spawnBall(5):
6==this.playerPos?this.spawnBall(6):7==this.playerPos&&this.spawnBall(7)
},spawnBall:function(b){
this.player=ig.game.getEntitiesByType(EntityPlayerTutor)[0];
switch(b){
case 1:ig.game.spawnEntity(EntityBallPlayerTutor,this.player.pos.x,560,{
balPos:1
});
break;
case 2:ig.game.spawnEntity(EntityBallPlayerTutor,this.player.pos.x,512,{
balPos:2
});
break;
case 3:ig.game.spawnEntity(EntityBallPlayerTutor,this.player.pos.x,540,{
balPos:3
});
break;
case 4:ig.game.spawnEntity(EntityBallPlayerTutor,this.player.pos.x,556,
{
balPos:4
});
break;
case 5:ig.game.spawnEntity(EntityBallPlayerTutor,this.player.pos.x,556,{
balPos:5
});
break;
case 6:ig.game.spawnEntity(EntityBallPlayerTutor,this.player.pos.x,540,{
balPos:6
});
break;
case 7:ig.game.spawnEntity(EntityBallPlayerTutor,this.player.pos.x,512,{
balPos:7
})
}
}
})
});
ig.baked=!0;

ig.module("game.entities.score-dialog-tutor").requires("impact.entity").defines(function(){
new ig.Timer;
EntityScoreDialogTutor=ig.Entity.extend({
size:{
x:131,y:97
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/sprites/score-dialog.png",131,97),showText:0,zIndex:1E3,callOnce:!1,callOnce1:!1,callOnce2:!1,nextTutorial:0,showText:0,timeTutorial:!1,TimeDuration:1,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle
},update:function(){
this.parent();

this.basketArea=ig.game.getEntitiesByType(EntityBasketAreaTutor)[0];
1==this.nextTutorial&&(!1==this.callOnce&&(this.pointerNew=ig.game.spawnEntity(EntityNewPointer,200,300),this.callOnce=!0),1==ig.game.scoreTutorial&&!1==ig.game.practiceClicked&&(this.nextTutorial=2,this.pointerNew.hide=!0),1==ig.game.scoreTutorial&&!0==ig.game.practiceClicked&&(this.nextTutorial=2,this.pointerNew.hide=!0,!1==this.callOnce2&&(ig.game.spawnEntity(EntityBtnExitTutor,20,30),this.callOnce2=!0)));
2==ig.game.scoreTutorial&&
2==this.nextTutorial&&!1==ig.game.practiceClicked&&(this.timerTutorial(),this.pointerNew.hide=!0);
2==ig.game.scoreTutorial&&2==this.nextTutorial&&!0==ig.game.practiceClicked&&(this.timerTutorial(),this.pointerNew.hide=!0);
this.timeTutorial&&0<this.timeTutorial.delta()&&(this.timeTutorial=!1,this.nextTutorial=3);
!0==ig.game.practiceClicked?ig.ua.mobile?ig.input.pressed("click")&&this.drawAlpha&&(ig.input.mouse.x>this.pos.x-350&&ig.input.mouse.x<this.pos.x-350+this.size.x+380&&ig.input.mouse.y>this.pos.y+
200&&ig.input.mouse.y<this.pos.y+200+this.size.y-50)&&(ig.game.director.loadLevel(2),ig.game.spawnEntity(EntityPointer,0,0),ig.game.tutorial=!1,ig.game.io.storageSet("tutorial-BL",ig.game.tutorial)):ig.input.pressed("click")&&this.drawAlpha&&(ig.input.mouse.x>this.pos.x-350&&ig.input.mouse.x<this.pos.x-350+this.size.x+380&&ig.input.mouse.y>this.pos.y+250&&ig.input.mouse.y<this.pos.y+250+this.size.y-50)&&(ig.game.director.loadLevel(2),ig.game.spawnEntity(EntityPointer,0,0),ig.game.tutorial=!1,ig.game.io.storageSet("tutorial-BL",
ig.game.tutorial)):!1==ig.game.practiceClicked&&(ig.ua.mobile?ig.input.pressed("click")&&this.drawAlpha&&(ig.input.mouse.x>this.pos.x-350&&ig.input.mouse.x<this.pos.x-350+this.size.x+380&&ig.input.mouse.y>this.pos.y+200&&ig.input.mouse.y<this.pos.y+200+this.size.y-50)&&(ig.game.director.loadLevel(1),ig.game.tutorial=!1,ig.game.io.storageSet("tutorial-BL",ig.game.tutorial)):ig.input.pressed("click")&&this.drawAlpha&&(ig.input.mouse.x>this.pos.x-350&&ig.input.mouse.x<this.pos.x-350+this.size.x+380&&
ig.input.mouse.y>this.pos.y+250&&ig.input.mouse.y<this.pos.y+250+this.size.y-50)&&(ig.game.director.loadLevel(1),ig.game.tutorial=!1,ig.game.io.storageSet("tutorial-BL",ig.game.tutorial)));
ig.input.pressed("click")&&!1==this.callOnce1&&(this.nextTutorial+=1,this.callOnce1=!0)
},wrapText:function(b,c,d,e,g,j){
c=c.split("\n");
for(var s="",l=0;
l<c.length;
l++)s=s+c[l]+" breakLine ";
c=s.split(" ");
s="";
for(l=0;
l<c.length;
l++)if("breakLine"!=c[l]){
var t=s+c[l]+" ";
b.measureText(t).width>g&&0<l?(b.fillText(s,
d,e),s=c[l]+" ",e+=j):s=t
}else b.fillText(s,d,e),s="",e+=j;
b.fillText(s,d,e)
},draw:function(){
this.parent();
this.ctx=ig.system.context;
this.ctx.align="center";
this.ctx.font="15px bit-wonder";
this.ctx.align="center";
this.ctx.font="40px bit-wonder";
var b=ig.system.width-190+60;
y=ig.system.height/2-240;
var c=this.showText,d="";
!0==ig.game.tutorial&&(0==this.nextTutorial?d=_STRINGS.Game.Tutorial1.substring(0,c):1==this.nextTutorial?d=_STRINGS.Game.Tutorial2.substring(0,c):2==this.nextTutorial&&1==ig.game.scoreTutorial&&
!1==ig.game.bounceOff?d=_STRINGS.Game.Tutorial3.substring(0,c):2==this.nextTutorial&&1==ig.game.scoreTutorial&&!0==ig.game.bounceOff?d=_STRINGS.Game.Tutorial4.substring(0,c):2==this.nextTutorial&&2==ig.game.scoreTutorial&&!1==ig.game.bounceOff?d=_STRINGS.Game["Tutorial3.1"].substring(0,c):2==this.nextTutorial&&2==ig.game.scoreTutorial&&!0==ig.game.bounceOff?d=_STRINGS.Game.Tutorial4.substring(0,c):3==this.nextTutorial&&2==ig.game.scoreTutorial&&!1==ig.game.bounceOff?d=_STRINGS.Game["Tutorial3.2"].substring(0,
c):3==this.nextTutorial&&2==ig.game.scoreTutorial&&!0==ig.game.bounceOff?d=_STRINGS.Game.Tutorial4.substring(0,c):3==this.nextTutorial&&2<ig.game.scoreTutorial&&!0==ig.game.bounceOff?d=_STRINGS.Game.Tutorial4.substring(0,c):3==this.nextTutorial&&2<ig.game.scoreTutorial&&!1==ig.game.bounceOff&&(d=_STRINGS.Game["Tutorial3.3"].substring(0,c),this.drawAlpha=!0),this.ctx.font="11px bit-wonder",this.ctx.textAlign="left",this.ctx.fillStyle="#000000",this.wrapText(ig.system.context,d,b,y,190,20),this.showText++,
this.showText.length>=_STRINGS.Game.Tutorial1.length&&(this.showText=_STRINGS.Game.Tutorial1.length-1));
this.drawAlpha&&(this.ctx.font="11px bit-wonder",this.ctx.textAlign="left",this.ctx.fillStyle="#000000",this.ctx.globalAlpha=0.5,this.ctx.fillRect(this.pos.x-350,this.pos.y+250,this.size.x+380,this.size.y-50),this.ctx.globalAlpha=1,this.ctx.font="11px bit-wonder",this.ctx.textAlign="left",this.ctx.fillStyle="#ffffff",this.ctx.fillText(_STRINGS.Game.Tutorial5,40,330),this.ctx.font="10px bit-wonder",
this.ctx.textAlign="left",this.ctx.fillStyle="#ffffff",this.ctx.fillText(_STRINGS.Game.Tutorial6,130,350))
},clicked:function(){

},clicking:function(){

},released:function(){

},timerTutorial:function(){
this.timeTutorial||(this.timeTutorial=new ig.Timer(this.TimeDuration))
}
})
});
ig.baked=!0;

ig.module("game.entities.tutorial-menu").requires("impact.entity").defines(function(){
EntityTutorialMenu=ig.Entity.extend({
size:{
x:50,y:63
},type:ig.Entity.TYPE.B,zIndex:1E3,nextTutorial:0,showText:0,callOnce:!1,callOnce1:!1,init:function(b,c,d){
this.parent(b,c,d);
ig.game.tutorialMenu=!0
},update:function(){
this.parent();
ig.ua.mobile?ig.input.pressed("click")&&ig.game.tutorialMenu&&(ig.input.mouse.x>this.pos.x+20&&ig.input.mouse.x<this.pos.x+20+this.size.x+380&&ig.input.mouse.y>this.pos.y+200&&ig.input.mouse.y<
this.pos.y+200+this.size.y)&&(this.nextTutorial+=1):ig.input.pressed("click")&&ig.game.tutorialMenu&&(ig.input.mouse.x>this.pos.x+20&&ig.input.mouse.x<this.pos.x+20+this.size.x+380&&ig.input.mouse.y>this.pos.y+250&&ig.input.mouse.y<this.pos.y+250+this.size.y)&&(this.nextTutorial+=1);
1==this.nextTutorial&&!1==this.callOnce&&(this.tutorialPointer=ig.game.spawnEntity(EntityTutorialPointer,330,460),this.callOnce=!0);
2==this.nextTutorial&&(this.tutorialPointer.kill(),!1==this.callOnce1&&(this.tutorialPointer1=
ig.game.spawnEntity(EntityTutorialPointer,220,350),this.callOnce1=!0));
3==this.nextTutorial&&this.tutorialPointer1.kill();
3<this.nextTutorial&&(ig.game.tutorialMenu=!1)
},wrapText:function(b,c,d,e,g,j){
c=c.split(" ");
for(var s="",l=0;
l<c.length;
l++){
var t=s+c[l]+" ";
b.measureText(t).width>g&&0<l?(b.fillText(s,d,e),s=c[l]+" ",e+=j):s=t
}b.fillText(s,d,e)
},draw:function(){
this.ctx=ig.system.context;
var b=(ig.system.width-400)/2;
y=ig.system.height/2-45;
var c=this.showText,d="";
ig.game.tutorialMenu&&(this.ctx.fillStyle=
"#000000",this.ctx.globalAlpha=0.5,this.ctx.fillRect(this.pos.x+20,this.pos.y+250,this.size.x+380,this.size.y),this.ctx.globalAlpha=1,0==this.nextTutorial?d=_STRINGS.Game.Opening1.substring(0,c):1==this.nextTutorial?d=_STRINGS.Game.Opening2.substring(0,c):2==this.nextTutorial?d=_STRINGS.Game.Opening3.substring(0,c):3==this.nextTutorial&&(d=_STRINGS.Game.Opening4.substring(0,c)),this.ctx.font="8px bit-wonder",this.ctx.textAlign="left",this.ctx.fillStyle="#ffffff",this.ctx.fillText(_STRINGS.Game.Tutorial7,
260,310));
this.ctx.font="13px bit-wonder";
this.ctx.textAlign="left";
this.ctx.fillStyle="#FFFFFF";
this.wrapText(ig.system.context,d,b,y,400,25);
this.showText++;
this.showText.length>=_STRINGS.Game.Opening1.length&&(this.showText=_STRINGS.Game.Opening1.length-1)
}
})
});
ig.baked=!0;

ig.module("game.entities.tutorial-pointer").requires("impact.entity").defines(function(){
EntityTutorialPointer=ig.Entity.extend({
size:{
x:50,y:63
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/sprites/tutorial-pointer.png",50,100),zIndex:1E3,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.5,[0,1]);
this.currentAnim=this.anims.idle
},update:function(){
this.parent()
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

ig.module("game.entities.title").requires("impact.entity").defines(function(){
new ig.Timer;
EntityTitle=ig.Entity.extend({
size:{
x:449,y:142
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/sprites/title.png",449,142),zIndex:100,initialTween:!0,away:!1,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle
},update:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.button-play").requires("impact.entity").defines(function(){
var b=new ig.Timer;
EntityButtonPlay=ig.Entity.extend({
size:{
x:95,y:70
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/sprites/btn-play.png",95,70),zIndex:1E3,small:!1,big:!1,init:function(b,d,e){
this.parent(b,d,e);
this.addAnim("idle",1,[1]);
this.addAnim("clicking",1,[0]);
this.currentAnim=this.anims.idle;
this.showAlpha=!1
},update:function(){
this.parent();
if(this.small&&0.8<this.scale.x){
var b=
this.scale.x,b=b-0.03;
this.setScale(b,b);
0.9>=b&&(this.small=!1,this.big=!0)
}else this.big&&1.2>this.scale.x&&(b=this.scale.x,b+=0.03,this.setScale(b,b),1<=b&&(this.big=this.small=!1))
},clicked:function(){
this.small=!0;
ig.game.practiceClicked=!0
},clicking:function(){
this.currentAnim=this.anims.clicking
},released:function(){
this.showAlpha=!0;
ig.game.spawnEntity(EntitySelectLevel,48,-800);
this.btnPractice=ig.game.spawnEntity(EntityBtnPractice,800,220);
this.btnCompetition=ig.game.spawnEntity(EntityBtnCompetition,
-800,370);
ig.game.hideOverlay(["more-games"]);
this.btnCompetition.currentAnim=!0==ig.game.practiceDone?this.btnCompetition.anims.on:this.btnCompetition.anims.off;
ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.btnmenu);
b.reset()
},draw:function(){
this.parent();
!0==this.showAlpha&&(this.alpha=0.6,ig.system.clear("rgba(0, 0, 0, "+this.alpha+")"))
}
})
});
ig.baked=!0;

ig.module("game.entities.btn-info").requires("impact.entity").defines(function(){
var b=new ig.Timer;
EntityBtnInfo=ig.Entity.extend({
size:{
x:85,y:65
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/sprites/btn-info.png",89,65),zIndex:1E3,small:!1,big:!1,init:function(b,d,e){
this.parent(b,d,e);
this.addAnim("idle",1,[1]);
this.addAnim("clicking",1,[0]);
this.currentAnim=this.anims.idle
},update:function(){
this.parent();
if(this.small&&0.8<this.scale.x){
var b=this.scale.x,b=b-0.03;
this.setScale(b,
b);
0.9>=b&&(this.small=!1,this.big=!0)
}else this.big&&1.2>this.scale.x&&(b=this.scale.x,b+=0.03,this.setScale(b,b),1<=b&&(this.big=this.small=!1))
},clicked:function(){
ig.game.practiceClicked=!1;
this.small=!0
},clicking:function(){
this.currentAnim=this.anims.clicking
},released:function(){
ig.game.tutorial=!0;
ig.game.scoreTutorial=0;
ig.game.director.loadLevel(4);
ig.game.spawnEntity(EntityPointer,0,0);
ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.btnmenu);
b.reset()
}
})
});
ig.baked=!0;

ig.module("game.entities.btn-sound").requires("impact.entity").defines(function(){
var b=new ig.Timer;
EntityBtnSound=ig.Entity.extend({
size:{
x:89,y:65
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/sprites/btn-sound.png",89,65),zIndex:1E3,small:!1,big:!1,init:function(b,d,e){
this.parent(b,d,e);
this.addAnim("on",1,[2]);
this.addAnim("clicking",1,[1]);
this.addAnim("off",1,[0]);
ig.game.muteSound?(this.currentAnim=this.anims.on,ig.soundHandler.unmuteAll()):(this.currentAnim=this.anims.off,
ig.soundHandler.muteAll())
},update:function(){
this.parent();
if(this.small&&0.8<this.scale.x){
var b=this.scale.x,b=b-0.03;
this.setScale(b,b);
0.9>=b&&(this.small=!1,this.big=!0)
}else this.big&&1.2>this.scale.x&&(b=this.scale.x,b+=0.03,this.setScale(b,b),1<=b&&(this.big=this.small=!1))
},clicked:function(){
this.small=!0
},clicking:function(){
this.currentAnim=this.anims.clicking
},released:function(){
ig.game.muteSound=!ig.game.muteSound;
ig.game.muteSound?(this.currentAnim=this.anims.on,ig.soundHandler.unmuteAll()):
(this.currentAnim=this.anims.off,ig.soundHandler.muteAll());
ig.game.io.storageSet("sound-BL",ig.game.muteSound);
ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.btnmenu);
b.reset()
}
})
});
ig.baked=!0;

ig.module("game.levels.menu").requires("impact.image","game.entities.title","game.entities.buttons.button-more-games","game.entities.button-play","game.entities.btn-info","game.entities.btn-sound","game.entities.pointer").defines(function(){
LevelMenu={
entities:[{
type:"EntityTitle",x:16,y:0
},{
type:"EntityButtonMoreGames",x:80,y:544
},{
type:"EntityButtonPlay",x:200,y:440
},{
type:"EntityBtnInfo",x:328,y:544
},{
type:"EntityBtnSound",x:204,y:544
},{
type:"EntityPointer",x:208,y:192
}],layer:[{
name:"new_layer_0",
width:30,height:40,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/menu-bg.png",repeat:!1,preRender:!0,distance:"1",tilesize:16,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],[31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60],[61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90],[91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,
110,111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150],[151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180],[181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200,201,202,203,204,205,206,207,208,209,210],[211,212,213,214,215,216,217,218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,233,
234,235,236,237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,267,268,269,270],[271,272,273,274,275,276,277,278,279,280,281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300],[301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320,321,322,323,324,325,326,327,328,329,330],[331,332,333,334,335,336,337,338,339,340,341,342,343,344,345,346,347,348,349,350,351,352,353,354,355,356,357,
358,359,360],[361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384,385,386,387,388,389,390],[391,392,393,394,395,396,397,398,399,400,401,402,403,404,405,406,407,408,409,410,411,412,413,414,415,416,417,418,419,420],[421,422,423,424,425,426,427,428,429,430,431,432,433,434,435,436,437,438,439,440,441,442,443,444,445,446,447,448,449,450],[451,452,453,454,455,456,457,458,459,460,461,462,463,464,465,466,467,468,469,470,471,472,473,474,475,476,477,478,479,480],
[481,482,483,484,485,486,487,488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,507,508,509,510],[511,512,513,514,515,516,517,518,519,520,521,522,523,524,525,526,527,528,529,530,531,532,533,534,535,536,537,538,539,540],[541,542,543,544,545,546,547,548,549,550,551,552,553,554,555,556,557,558,559,560,561,562,563,564,565,566,567,568,569,570],[571,572,573,574,575,576,577,578,579,580,581,582,583,584,585,586,587,588,589,590,591,592,593,594,595,596,597,598,599,600],[601,602,603,
604,605,606,607,608,609,610,611,612,613,614,615,616,617,618,619,620,621,622,623,624,625,626,627,628,629,630],[631,632,633,634,635,636,637,638,639,640,641,642,643,644,645,646,647,648,649,650,651,652,653,654,655,656,657,658,659,660],[661,662,663,664,665,666,667,668,669,670,671,672,673,674,675,676,677,678,679,680,681,682,683,684,685,686,687,688,689,690],[691,692,693,694,695,696,697,698,699,700,701,702,703,704,705,706,707,708,709,710,711,712,713,714,715,716,717,718,719,720],[721,722,723,724,725,726,727,
728,729,730,731,732,733,734,735,736,737,738,739,740,741,742,743,744,745,746,747,748,749,750],[751,752,753,754,755,756,757,758,759,760,761,762,763,764,765,766,767,768,769,770,771,772,773,774,775,776,777,778,779,780],[781,782,783,784,785,786,787,788,789,790,791,792,793,794,795,796,797,798,799,800,801,802,803,804,805,806,807,808,809,810],[811,812,813,814,815,816,817,818,819,820,821,822,823,824,825,826,827,828,829,830,831,832,833,834,835,836,837,838,839,840],[841,842,843,844,845,846,847,848,849,850,851,
852,853,854,855,856,857,858,859,860,861,862,863,864,865,866,867,868,869,870],[871,872,873,874,875,876,877,878,879,880,881,882,883,884,885,886,887,888,889,890,891,892,893,894,895,896,897,898,899,900],[901,902,903,904,905,906,907,908,909,910,911,912,913,914,915,916,917,918,919,920,921,922,923,924,925,926,927,928,929,930],[931,932,933,934,935,936,937,938,939,940,941,942,943,944,945,946,947,948,949,950,951,952,953,954,955,956,957,958,959,960],[961,962,963,964,965,966,967,968,969,970,971,972,973,974,975,
976,977,978,979,980,981,982,983,984,985,986,987,988,989,990],[991,992,993,994,995,996,997,998,999,1E3,1001,1002,1003,1004,1005,1006,1007,1008,1009,1010,1011,1012,1013,1014,1015,1016,1017,1018,1019,1020],[1021,1022,1023,1024,1025,1026,1027,1028,1029,1030,1031,1032,1033,1034,1035,1036,1037,1038,1039,1040,1041,1042,1043,1044,1045,1046,1047,1048,1049,1050],[1051,1052,1053,1054,1055,1056,1057,1058,1059,1060,1061,1062,1063,1064,1065,1066,1067,1068,1069,1070,1071,1072,1073,1074,1075,1076,1077,1078,1079,
1080],[1081,1082,1083,1084,1085,1086,1087,1088,1089,1090,1091,1092,1093,1094,1095,1096,1097,1098,1099,1100,1101,1102,1103,1104,1105,1106,1107,1108,1109,1110],[1111,1112,1113,1114,1115,1116,1117,1118,1119,1120,1121,1122,1123,1124,1125,1126,1127,1128,1129,1130,1131,1132,1133,1134,1135,1136,1137,1138,1139,1140],[1141,1142,1143,1144,1145,1146,1147,1148,1149,1150,1151,1152,1153,1154,1155,1156,1157,1158,1159,1160,1161,1162,1163,1164,1165,1166,1167,1168,1169,1170],[1171,1172,1173,1174,1175,1176,1177,1178,
1179,1180,1181,1182,1183,1184,1185,1186,1187,1188,1189,1190,1191,1192,1193,1194,1195,1196,1197,1198,1199,1200]]
}]
};
LevelMenuResources=[new ig.Image("media/graphics/sprites/menu-bg.png")]
});
ig.baked=!0;

ig.module("game.entities.coach").requires("impact.entity").defines(function(){
EntityCoach=ig.Entity.extend({
size:{
x:50,y:63
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/sprites/coach.png",60,80),zIndex:1E3,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.8,[0]);
this.addAnim("ballin",0.3,[0,1,0],!0);
this.addAnim("fail",0.1,[0,6,7,7,7,8,9,0],!0)
},update:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.touch-area").requires("impact.entity").defines(function(){
var b=new ig.Timer;
EntityTouchArea=ig.Entity.extend({
size:{
x:480,y:400
},type:ig.Entity.TYPE.B,zIndex:1E3,callOnce:!1,callOnce1:!1,flick:!1,timeFlick:!1,TimeFlickDelay:0.5,init:function(b,d,e){
this.parent(b,d,e);
this.player=ig.game.spawnEntity(EntityPlayer,150,640);
this.pointerNew=ig.game.spawnEntity(EntityNewPointer,200,300);
ig.game.playerIdle=!1
},update:function(){
this.parent();
this.touchRight=this.touchLeft=!1;
!1==
this.callOnce&&(-10>this.flickedPosX?this.touchLeft=!0:this.touchRight=!0,this.callOnce=!0);
ig.input.pressed("click")&&!0==ig.game.playerIdle&&(this.clickedPosX=ig.game.io.mouse.getPos().x,this.clickedPosY=ig.game.io.mouse.getPos().y,this.flick=!1);
ig.input.released("click")&&!0==ig.game.playerIdle&&(this.releasedPosX=ig.game.io.mouse.getPos().x,this.releasedPosY=ig.game.io.mouse.getPos().y,this.flickedPosX=this.releasedPosX-this.clickedPosX,this.flickedPosY=this.releasedPosY-this.clickedPosY,this.timerFlick());

!1==this.callOnce1&&!0==this.flick&&(this.player.currentAnim=this.player.anims.shooting,this.player.currentAnim.rewind(),this.player.offset.y=40,this.player.offset.x=5,ig.game.spawnEntity(EntityBallSpawner,0,0),ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.shoot),b.reset(),this.callOnce1=!0);
this.timeFlick&&0<this.timeFlick.delta()&&(this.flick=this.timeFlick=!1)
},clicked:function(){

},clicking:function(){

},released:function(){

},timerFlick:function(){
this.timeFlick||(this.timeFlick=
new ig.Timer(this.TimeFlickDelay),this.flick=!0)
}
})
});
ig.baked=!0;

ig.module("game.entities.basket-area").requires("impact.entity").defines(function(){
new ig.Timer;
var b=new ig.Timer;
EntityBasketArea=ig.Entity.extend({
size:{
x:32,y:10
},offset:{
x:10,y:8
},type:ig.Entity.TYPE.B,checkAgainst:ig.Entity.TYPE.A,animSheet:new ig.AnimationSheet("media/graphics/sprites/basket-net.png",55,55),zIndex:2E3,callOnce:!1,init:function(b,d,e){
this.parent(b,d,e);
this.addAnim("idle",1,[0]);
this.addAnim("ballin",0.08,[0,1,2,3,4,5],!0);
this.currentAnim=this.anims.idle
},update:function(){
this.parent()
},
ready:function(){
this.coach=ig.game.getEntitiesByType(EntityCoach)[0];
this.player=ig.game.getEntitiesByType(EntityPlayer)[0]
},check:function(c){
c instanceof EntityBallPlayer&&c&&(c.fail?(c.bounceOff=!0,this.player.currentAnim.rewind(),this.coach.currentAnim=this.coach.anims.fail,this.coach.currentAnim.rewind(),this.player.currentAnim=this.player.anims.fail,this.player.currentAnim.rewind(),this.player.offset.y=0,this.player.offset.x=0,ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.bounce),
b.reset()):(c.addScore=!0,this.currentAnim=this.anims.ballin,this.currentAnim.rewind(),this.coach.currentAnim=this.coach.anims.ballin,this.coach.currentAnim.rewind(),!1==this.callOnce&&(ig.game.spawnEntity(EntityScoreDialog,340,60),this.callOnce=!0)))
}
})
});
ig.baked=!0;
ig.module("game.entities.top-area").requires("impact.entity").defines(function(){
EntityTopArea=ig.Entity.extend({
size:{
x:480,y:10
},type:ig.Entity.TYPE.B,zIndex:2E3,init:function(b,c,d){
this.parent(b,c,d)
},update:function(){
this.parent()
}
})
});

ig.baked=!0;

ig.module("game.levels.gameplay").requires("impact.image","game.entities.coach","game.entities.touch-area","game.entities.basket-area","game.entities.top-area","game.entities.pointer").defines(function(){
LevelGameplay={
entities:[{
type:"EntityCoach",x:332,y:152
},{
type:"EntityTouchArea",x:0,y:240
},{
type:"EntityBasketArea",x:224,y:92
},{
type:"EntityTopArea",x:0,y:0
},{
type:"EntityPointer",x:100,y:64
}],layer:[{
name:"background",width:30,height:40,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/background-school.png",repeat:!1,
preRender:!0,distance:"1",tilesize:16,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],[31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60],[61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90],[91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,
137,138,139,140,141,142,143,144,145,146,147,148,149,150],[151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180],[181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200,201,202,203,204,205,206,207,208,209,210],[211,212,213,214,215,216,217,218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,
261,262,263,264,265,266,267,268,269,270],[271,272,273,274,275,276,277,278,279,280,281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300],[301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320,321,322,323,324,325,326,327,328,329,330],[331,332,333,334,335,336,337,338,339,340,341,342,343,344,345,346,347,348,349,350,351,352,353,354,355,356,357,358,359,360],[361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384,
385,386,387,388,389,390],[391,392,393,394,395,396,397,398,399,400,401,402,403,404,405,406,407,408,409,410,411,412,413,414,415,416,417,418,419,420],[421,422,423,424,425,426,427,428,429,430,431,432,433,434,435,436,437,438,439,440,441,442,443,444,445,446,447,448,449,450],[451,452,453,454,455,456,457,458,459,460,461,462,463,464,465,466,467,468,469,470,471,472,473,474,475,476,477,478,479,480],[481,482,483,484,485,486,487,488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,507,508,
509,510],[511,512,513,514,515,516,517,518,519,520,521,522,523,524,525,526,527,528,529,530,531,532,533,534,535,536,537,538,539,540],[541,542,543,544,545,546,547,548,549,550,551,552,553,554,555,556,557,558,559,560,561,562,563,564,565,566,567,568,569,570],[571,572,573,574,575,576,577,578,579,580,581,582,583,584,585,586,587,588,589,590,591,592,593,594,595,596,597,598,599,600],[601,602,603,604,605,606,607,608,609,610,611,612,613,614,615,616,617,618,619,620,621,622,623,624,625,626,627,628,629,630],[631,
632,633,634,635,636,637,638,639,640,641,642,643,644,645,646,647,648,649,650,651,652,653,654,655,656,657,658,659,660],[661,662,663,664,665,666,667,668,669,670,671,672,673,674,675,676,677,678,679,680,681,682,683,684,685,686,687,688,689,690],[691,692,693,694,695,696,697,698,699,700,701,702,703,704,705,706,707,708,709,710,711,712,713,714,715,716,717,718,719,720],[721,722,723,724,725,726,727,728,729,730,731,732,733,734,735,736,737,738,739,740,741,742,743,744,745,746,747,748,749,750],[751,752,753,754,755,
756,757,758,759,760,761,762,763,764,765,766,767,768,769,770,771,772,773,774,775,776,777,778,779,780],[781,782,783,784,785,786,787,788,789,790,791,792,793,794,795,796,797,798,799,800,801,802,803,804,805,806,807,808,809,810],[811,812,813,814,815,816,817,818,819,820,821,822,823,824,825,826,827,828,829,830,831,832,833,834,835,836,837,838,839,840],[841,842,843,844,845,846,847,848,849,850,851,852,853,854,855,856,857,858,859,860,861,862,863,864,865,866,867,868,869,870],[871,872,873,874,875,876,877,878,879,
880,881,882,883,884,885,886,887,888,889,890,891,892,893,894,895,896,897,898,899,900],[901,902,903,904,905,906,907,908,909,910,911,912,913,914,915,916,917,918,919,920,921,922,923,924,925,926,927,928,929,930],[931,932,933,934,935,936,937,938,939,940,941,942,943,944,945,946,947,948,949,950,951,952,953,954,955,956,957,958,959,960],[961,962,963,964,965,966,967,968,969,970,971,972,973,974,975,976,977,978,979,980,981,982,983,984,985,986,987,988,989,990],[991,992,993,994,995,996,997,998,999,1E3,1001,1002,
1003,1004,1005,1006,1007,1008,1009,1010,1011,1012,1013,1014,1015,1016,1017,1018,1019,1020],[1021,1022,1023,1024,1025,1026,1027,1028,1029,1030,1031,1032,1033,1034,1035,1036,1037,1038,1039,1040,1041,1042,1043,1044,1045,1046,1047,1048,1049,1050],[1051,1052,1053,1054,1055,1056,1057,1058,1059,1060,1061,1062,1063,1064,1065,1066,1067,1068,1069,1070,1071,1072,1073,1074,1075,1076,1077,1078,1079,1080],[1081,1082,1083,1084,1085,1086,1087,1088,1089,1090,1091,1092,1093,1094,1095,1096,1097,1098,1099,1100,1101,
1102,1103,1104,1105,1106,1107,1108,1109,1110],[1111,1112,1113,1114,1115,1116,1117,1118,1119,1120,1121,1122,1123,1124,1125,1126,1127,1128,1129,1130,1131,1132,1133,1134,1135,1136,1137,1138,1139,1140],[1141,1142,1143,1144,1145,1146,1147,1148,1149,1150,1151,1152,1153,1154,1155,1156,1157,1158,1159,1160,1161,1162,1163,1164,1165,1166,1167,1168,1169,1170],[1171,1172,1173,1174,1175,1176,1177,1178,1179,1180,1181,1182,1183,1184,1185,1186,1187,1188,1189,1190,1191,1192,1193,1194,1195,1196,1197,1198,1199,1200]]
}]
};

LevelGameplayResources=[new ig.Image("media/graphics/sprites/background-school.png")]
});
ig.baked=!0;
ig.module("game.entities.referee").requires("impact.entity").defines(function(){
EntityReferee=ig.Entity.extend({
size:{
x:50,y:63
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/sprites/referee.png",80,80),zIndex:1E3,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.8,[0]);
this.addAnim("ballin",0.3,[0,1,0],!0);
this.addAnim("fail",0.1,[0,6,7,7,7,8,9,0],!0)
},update:function(){
this.parent()
}
})
});

ig.baked=!0;

ig.module("game.entities.touch-area-competition").requires("impact.entity").defines(function(){
var b=new ig.Timer;
EntityTouchAreaCompetition=ig.Entity.extend({
size:{
x:480,y:400
},type:ig.Entity.TYPE.B,zIndex:1E3,callOnce:!1,callOnce1:!1,flick:!1,timeFlick:!1,TimeFlickDelay:0.5,init:function(b,d,e){
this.parent(b,d,e);
this.player=ig.game.spawnEntity(EntityPlayerCompetition,150,640);
this.enemy=ig.game.spawnEntity(EntityEnemy,290,640);
ig.game.playerIdle=!1
},update:function(){
this.parent();
this.touchRight=
this.touchLeft=!1;
!1==this.callOnce&&(-10>this.flickedPosX&&-100>this.flickedPosY?this.touchLeft=!0:this.touchRight=!0,this.callOnce=!0);
ig.input.pressed("click")&&!0==ig.game.playerIdle&&(this.clickedPosX=ig.game.io.mouse.getPos().x,this.clickedPosY=ig.game.io.mouse.getPos().y,this.flick=!1);
ig.input.released("click")&&!0==ig.game.playerIdle&&(this.releasedPosX=ig.game.io.mouse.getPos().x,this.releasedPosY=ig.game.io.mouse.getPos().y,this.flickedPosX=this.releasedPosX-this.clickedPosX,this.flickedPosY=
this.releasedPosY-this.clickedPosY,this.timerFlick());
!1==this.callOnce1&&!0==this.flick&&(this.player.currentAnim=this.player.anims.shooting,this.player.currentAnim.rewind(),this.player.offset.y=40,this.player.offset.x=5,ig.game.spawnEntity(EntityBallSpawnerCompetition,0,0),ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.shoot),b.reset(),this.callOnce1=!0);
this.timeFlick&&0<this.timeFlick.delta()&&(this.flick=this.timeFlick=!1)
},clicked:function(){

},clicking:function(){

},released:function(){

},
timerFlick:function(){
this.timeFlick||(this.timeFlick=new ig.Timer(this.TimeFlickDelay),this.flick=!0)
}
})
});
ig.baked=!0;

ig.module("game.entities.cheerleader-player").requires("impact.entity").defines(function(){
EntityCheerleaderPlayer=ig.Entity.extend({
size:{
x:50,y:63
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/sprites/cheerleader-enemy.png",90,75),zIndex:1E3,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.3,[0,2,0,4,0,6]);
this.addAnim("ballin",0.3,[8,9,10],!0);
this.currentAnim=this.anims.idle
},update:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.cheerleader-enemy").requires("impact.entity").defines(function(){
EntityCheerleaderEnemy=ig.Entity.extend({
size:{
x:50,y:63
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/sprites/cheerleader-player.png",90,75),zIndex:1E3,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.3,[0,2,0,4,0,6]);
this.addAnim("ballin",0.3,[8,9,10],!0);
this.currentAnim=this.anims.idle
},update:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.top-area-competition").requires("impact.entity").defines(function(){
EntityTopAreaCompetition=ig.Entity.extend({
size:{
x:480,y:10
},type:ig.Entity.TYPE.B,zIndex:2E3,init:function(b,c,d){
this.parent(b,c,d)
},update:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.basket-area-competition").requires("impact.entity").defines(function(){
new ig.Timer;
var b=new ig.Timer;
EntityBasketAreaCompetition=ig.Entity.extend({
size:{
x:32,y:10
},offset:{
x:10,y:8
},type:ig.Entity.TYPE.B,checkAgainst:ig.Entity.TYPE.A,animSheet:new ig.AnimationSheet("media/graphics/sprites/basket-net.png",55,55),zIndex:3E3,callOnce:!1,callOnce1:!1,callOnce2:!1,ballinTime:!1,ballBounceTime:!1,cheerPTime:!1,cheerETime:!1,TimeDelay:2,TimeDelay1:4,cheerDelay:1,cheerDelay1:1,
failDelay:0.1,init:function(b,d,e){
this.parent(b,d,e);
this.addAnim("idle",1,[0]);
this.addAnim("ballin",0.08,[0,1,2,3,4,5],!0);
this.currentAnim=this.anims.idle
},ready:function(){
this.touchArea=ig.game.getEntitiesByType(EntityTouchAreaCompetition)[0]
},update:function(){
this.parent();
!0==ig.game.playerIdle&&!1==this.callOnce2&&(this.pointerNew=ig.game.spawnEntity(EntityNewPointer,200,300),this.callOnce2=!0);
if((1==ig.game.scorePlayer||1==ig.game.scoreEnemy)&&!1==this.callOnce)ig.game.spawnEntity(EntityScoreDialogCompetition,
340,60),this.pointerNew.kill(),this.callOnce=!0;
this.ballinTime&&0<this.ballinTime.delta()&&ig.game.enemyIdle&&(ig.game.throwBallEnemy=!0,this.checkAgainst=ig.Entity.TYPE.A,this.enemy.currentAnim=this.enemy.anims.shooting,this.enemy.currentAnim.rewind(),this.enemy.offset.y=40,this.enemy.offset.x=10,ig.game.spawnEntity(EntityBallEnemySpawner,0,0),this.ballinTime=!1);
this.ballBounceTime&&0<this.ballBounceTime.delta()&&ig.game.enemyIdle&&(ig.game.throwBallEnemy=!0,this.enemy.currentAnim=this.enemy.anims.shooting,
this.enemy.currentAnim.rewind(),this.enemy.offset.y=40,this.enemy.offset.x=10,ig.game.spawnEntity(EntityBallEnemySpawner,0,0),this.ballBounceTime=!1);
this.cheerPTime&&0<this.cheerPTime.delta()&&(this.cheerPTime=!1,this.cheerleaderP.currentAnim=this.cheerleaderP.anims.idle,this.cheerleaderP.currentAnim.rewind());
this.cheerETime&&0<this.cheerETime.delta()&&(this.cheerETime=!1,this.cheerleaderE.currentAnim=this.cheerleaderE.anims.idle,this.cheerleaderE.currentAnim.rewind());
!0==this.player.timesUp&&
ig.game.scorePlayer>ig.game.scoreEnemy?!1==this.callOnce1&&(this.result="win",ig.game.spawnEntity(EntityResult,48,116),ig.game.spawnEntity(EntityBtnRestart,140,450),ig.game.spawnEntity(EntityBtnExit,250,450),this.showAlpha=!0,ig.game.playerIdle=!1,ig.game.enemyIdle=!1,this.callOnce1=!0):!0==this.player.timesUp&&ig.game.scorePlayer<ig.game.scoreEnemy?!1==this.callOnce1&&(this.result="lose",ig.game.spawnEntity(EntityResult,48,116),ig.game.spawnEntity(EntityBtnRestart,140,450),ig.game.spawnEntity(EntityBtnExit,
250,450),this.showAlpha=!0,ig.game.playerIdle=!1,ig.game.enemyIdle=!1,this.callOnce1=!0):!0==this.player.timesUp&&ig.game.scorePlayer==ig.game.scoreEnemy&&!1==this.callOnce1&&(this.result="draw",ig.game.spawnEntity(EntityResult,48,116),ig.game.spawnEntity(EntityBtnRestart,140,450),ig.game.spawnEntity(EntityBtnExit,250,450),this.showAlpha=!0,ig.game.playerIdle=!1,ig.game.enemyIdle=!1,this.callOnce1=!0)
},ready:function(){
this.referee=ig.game.getEntitiesByType(EntityReferee)[0];
this.player=ig.game.getEntitiesByType(EntityPlayerCompetition)[0];

this.enemy=ig.game.getEntitiesByType(EntityEnemy)[0];
this.touchArea=ig.game.getEntitiesByType(EntityTouchAreaCompetition)[0];
this.cheerleaderP=ig.game.getEntitiesByType(EntityCheerleaderPlayer)[0];
this.cheerleaderE=ig.game.getEntitiesByType(EntityCheerleaderEnemy)[0]
},check:function(c){
c instanceof EntityBallPlayerCompetition&&c&&(c.fail?(c.bounceOff=!0,ig.game.failShoot=!0,this.player.currentAnim.rewind(),this.referee.currentAnim=this.referee.anims.fail,this.referee.currentAnim.rewind(),this.player.currentAnim=
this.player.anims.fail,this.player.currentAnim.rewind(),this.player.offset.y=0,this.player.offset.x=0,ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.bounce),b.reset()):(c.addScore=!0,this.currentAnim=this.anims.ballin,this.currentAnim.rewind(),this.referee.currentAnim=this.referee.anims.ballin,this.referee.currentAnim.rewind(),this.cheerleaderP.currentAnim=this.cheerleaderP.anims.ballin,this.cheerleaderP.currentAnim.rewind(),this.timerCheerP()));
c instanceof EntityBallEnemy&&c&&
(c.fail?(c.bounceOff=!0,this.enemy.currentAnim=this.enemy.anims.fail,this.enemy.currentAnim.rewind(),this.referee.currentAnim=this.referee.anims.fail,this.referee.currentAnim.rewind(),this.timerEnemy1(),ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.bounce),b.reset()):(c.addScore=!0,this.currentAnim=this.anims.ballin,this.currentAnim.rewind(),this.referee.currentAnim=this.referee.anims.ballin,this.referee.currentAnim.rewind(),this.cheerleaderE.currentAnim=this.cheerleaderE.anims.ballin,
this.cheerleaderE.currentAnim.rewind(),this.timerEnemy(),this.timerCheerE()))
},timerEnemy:function(){
this.ballinTime||(this.ballinTime=new ig.Timer(this.TimeDelay))
},timerEnemy1:function(){
this.ballBounceTime||(this.ballBounceTime=new ig.Timer(this.TimeDelay1))
},timerCheerP:function(){
this.cheerPTime||(this.cheerPTime=new ig.Timer(this.cheerDelay))
},timerCheerE:function(){
this.cheerETime||(this.cheerETime=new ig.Timer(this.cheerDelay1))
},draw:function(){
this.parent();
this.ctx=ig.system.context;
this.ctx.save();

!0==this.showAlpha&&(this.alpha=0.6,ig.system.clear("rgba(0, 0, 0, "+this.alpha+")"));
if(this.player.timeReadyIndicator){
this.ctx.fillStyle="#000000";
this.ctx.textAlign="center";
this.ctx.font="70px bit-wonder";
var b=this.player.timeCountReady-this.player.timeReady.delta(),b=b.round(0);
4>b&&this.ctx.fillText(b,250,300)
}this.player.timeIndicator&&(this.ctx.fillStyle="#ffffff",this.ctx.textAlign="center",this.ctx.font="25px bit-wonder",b=this.player.timeCount-this.player.timeCompetition.delta(),b=b.round(0),
0>b&&(b=0),31>b&&this.ctx.fillText(b,40,30));
this.ctx.restore()
}
})
});
ig.baked=!0;

ig.module("game.levels.gameplay1").requires("impact.image","game.entities.referee","game.entities.touch-area-competition","game.entities.cheerleader-player","game.entities.cheerleader-enemy","game.entities.top-area-competition","game.entities.basket-area-competition").defines(function(){
LevelGameplay1={
entities:[{
type:"EntityReferee",x:332,y:152
},{
type:"EntityTouchAreaCompetition",x:0,y:240
},{
type:"EntityCheerleaderPlayer",x:20,y:128
},{
type:"EntityCheerleaderEnemy",x:112,y:128
},{
type:"EntityTopAreaCompetition",
x:0,y:0
},{
type:"EntityBasketAreaCompetition",x:224,y:92
}],layer:[{
name:"background",width:30,height:40,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/background.png",repeat:!1,preRender:!0,distance:"1",tilesize:16,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],[31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60],[61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,
85,86,87,88,89,90],[91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150],[151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180],[181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200,201,202,203,204,205,206,207,208,209,210],[211,
212,213,214,215,216,217,218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,267,268,269,270],[271,272,273,274,275,276,277,278,279,280,281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300],[301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320,321,322,323,324,325,326,327,328,329,330],[331,332,333,334,335,
336,337,338,339,340,341,342,343,344,345,346,347,348,349,350,351,352,353,354,355,356,357,358,359,360],[361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384,385,386,387,388,389,390],[391,392,393,394,395,396,397,398,399,400,401,402,403,404,405,406,407,408,409,410,411,412,413,414,415,416,417,418,419,420],[421,422,423,424,425,426,427,428,429,430,431,432,433,434,435,436,437,438,439,440,441,442,443,444,445,446,447,448,449,450],[451,452,453,454,455,456,457,458,459,
460,461,462,463,464,465,466,467,468,469,470,471,472,473,474,475,476,477,478,479,480],[481,482,483,484,485,486,487,488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,507,508,509,510],[511,512,513,514,515,516,517,518,519,520,521,522,523,524,525,526,527,528,529,530,531,532,533,534,535,536,537,538,539,540],[541,542,543,544,545,546,547,548,549,550,551,552,553,554,555,556,557,558,559,560,561,562,563,564,565,566,567,568,569,570],[571,572,573,574,575,576,577,578,579,580,581,582,583,
584,585,586,587,588,589,590,591,592,593,594,595,596,597,598,599,600],[601,602,603,604,605,606,607,608,609,610,611,612,613,614,615,616,617,618,619,620,621,622,623,624,625,626,627,628,629,630],[631,632,633,634,635,636,637,638,639,640,641,642,643,644,645,646,647,648,649,650,651,652,653,654,655,656,657,658,659,660],[661,662,663,664,665,666,667,668,669,670,671,672,673,674,675,676,677,678,679,680,681,682,683,684,685,686,687,688,689,690],[691,692,693,694,695,696,697,698,699,700,701,702,703,704,705,706,707,
708,709,710,711,712,713,714,715,716,717,718,719,720],[721,722,723,724,725,726,727,728,729,730,731,732,733,734,735,736,737,738,739,740,741,742,743,744,745,746,747,748,749,750],[751,752,753,754,755,756,757,758,759,760,761,762,763,764,765,766,767,768,769,770,771,772,773,774,775,776,777,778,779,780],[781,782,783,784,785,786,787,788,789,790,791,792,793,794,795,796,797,798,799,800,801,802,803,804,805,806,807,808,809,810],[811,812,813,814,815,816,817,818,819,820,821,822,823,824,825,826,827,828,829,830,831,
832,833,834,835,836,837,838,839,840],[841,842,843,844,845,846,847,848,849,850,851,852,853,854,855,856,857,858,859,860,861,862,863,864,865,866,867,868,869,870],[871,872,873,874,875,876,877,878,879,880,881,882,883,884,885,886,887,888,889,890,891,892,893,894,895,896,897,898,899,900],[901,902,903,904,905,906,907,908,909,910,911,912,913,914,915,916,917,918,919,920,921,922,923,924,925,926,927,928,929,930],[931,932,933,934,935,936,937,938,939,940,941,942,943,944,945,946,947,948,949,950,951,952,953,954,955,
956,957,958,959,960],[961,962,963,964,965,966,967,968,969,970,971,972,973,974,975,976,977,978,979,980,981,982,983,984,985,986,987,988,989,990],[991,992,993,994,995,996,997,998,999,1E3,1001,1002,1003,1004,1005,1006,1007,1008,1009,1010,1011,1012,1013,1014,1015,1016,1017,1018,1019,1020],[1021,1022,1023,1024,1025,1026,1027,1028,1029,1030,1031,1032,1033,1034,1035,1036,1037,1038,1039,1040,1041,1042,1043,1044,1045,1046,1047,1048,1049,1050],[1051,1052,1053,1054,1055,1056,1057,1058,1059,1060,1061,1062,1063,
1064,1065,1066,1067,1068,1069,1070,1071,1072,1073,1074,1075,1076,1077,1078,1079,1080],[1081,1082,1083,1084,1085,1086,1087,1088,1089,1090,1091,1092,1093,1094,1095,1096,1097,1098,1099,1100,1101,1102,1103,1104,1105,1106,1107,1108,1109,1110],[1111,1112,1113,1114,1115,1116,1117,1118,1119,1120,1121,1122,1123,1124,1125,1126,1127,1128,1129,1130,1131,1132,1133,1134,1135,1136,1137,1138,1139,1140],[1141,1142,1143,1144,1145,1146,1147,1148,1149,1150,1151,1152,1153,1154,1155,1156,1157,1158,1159,1160,1161,1162,
1163,1164,1165,1166,1167,1168,1169,1170],[1171,1172,1173,1174,1175,1176,1177,1178,1179,1180,1181,1182,1183,1184,1185,1186,1187,1188,1189,1190,1191,1192,1193,1194,1195,1196,1197,1198,1199,1200]]
}]
};
LevelGameplay1Resources=[new ig.Image("media/graphics/sprites/background.png")]
});
ig.baked=!0;

ig.module("game.entities.touch-area-tutor").requires("impact.entity").defines(function(){
var b=new ig.Timer;
EntityTouchAreaTutor=ig.Entity.extend({
size:{
x:480,y:400
},type:ig.Entity.TYPE.B,zIndex:1E3,callOnce:!1,callOnce1:!1,flick:!1,timeFlick:!1,TimeFlickDelay:0.5,init:function(b,d,e){
this.parent(b,d,e);
this.player=ig.game.spawnEntity(EntityPlayerTutor,150,640);
ig.game.playerIdle=!1
},update:function(){
this.parent();
this.touchRight=this.touchLeft=!1;
!1==this.callOnce&&(-10>this.flickedPosX?this.touchLeft=
!0:this.touchRight=!0,this.callOnce=!0);
ig.input.pressed("click")&&!0==ig.game.playerIdle&&(this.clickedPosX=ig.game.io.mouse.getPos().x,this.clickedPosY=ig.game.io.mouse.getPos().y,this.flick=!1);
ig.input.released("click")&&!0==ig.game.playerIdle&&(this.releasedPosX=ig.game.io.mouse.getPos().x,this.releasedPosY=ig.game.io.mouse.getPos().y,this.flickedPosX=this.releasedPosX-this.clickedPosX,this.flickedPosY=this.releasedPosY-this.clickedPosY,this.timerFlick());
!1==this.callOnce1&&!0==this.flick&&
(this.player.currentAnim=this.player.anims.shooting,this.player.currentAnim.rewind(),this.player.offset.y=40,this.player.offset.x=5,ig.game.spawnEntity(EntityBallSpawnerTutor,0,0),ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.shoot),b.reset(),this.callOnce1=!0);
this.timeFlick&&0<this.timeFlick.delta()&&(this.flick=this.timeFlick=!1)
},clicked:function(){

},clicking:function(){

},released:function(){

},timerFlick:function(){
this.timeFlick||(this.timeFlick=new ig.Timer(this.TimeFlickDelay),
this.flick=!0)
}
})
});
ig.baked=!0;

ig.module("game.entities.basket-area-tutor").requires("impact.entity").defines(function(){
var b=new ig.Timer,c=new ig.Timer;
EntityBasketAreaTutor=ig.Entity.extend({
size:{
x:32,y:10
},offset:{
x:10,y:8
},type:ig.Entity.TYPE.B,checkAgainst:ig.Entity.TYPE.A,animSheet:new ig.AnimationSheet("media/graphics/sprites/basket-net.png",55,55),zIndex:2E3,callOnce:!1,init:function(b,c,g){
this.parent(b,c,g);
this.addAnim("idle",1,[0]);
this.addAnim("ballin",0.08,[0,1,2,3,4,5],!0);
this.currentAnim=this.anims.idle
},update:function(){
this.parent()
},
ready:function(){
this.coach=ig.game.getEntitiesByType(EntityCoach)[0];
this.player=ig.game.getEntitiesByType(EntityPlayerTutor)[0]
},check:function(d){
d instanceof EntityBallPlayerTutor&&d&&(d.fail?(d.bounceOff=!0,ig.game.bounceOff=!0,this.player.failAnim=!0,this.player.currentAnim.rewind(),this.coach.currentAnim=this.coach.anims.fail,this.coach.currentAnim.rewind(),this.player.currentAnim=this.player.anims.fail,this.player.currentAnim.rewind(),this.player.offset.y=0,this.player.offset.x=0,this.checkAgainst=
ig.Entity.TYPE.NULL,ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.bounce),c.reset()):(d.addScore=!0,ig.game.bounceOff=!1,this.currentAnim=this.anims.ballin,this.currentAnim.rewind(),this.coach.currentAnim=this.coach.anims.ballin,this.coach.currentAnim.rewind(),this.checkAgainst=ig.Entity.TYPE.NULL,ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.swish),b.reset()))
}
})
});
ig.baked=!0;

ig.module("game.entities.top-area-tutor").requires("impact.entity").defines(function(){
EntityTopAreaTutor=ig.Entity.extend({
size:{
x:480,y:10
},type:ig.Entity.TYPE.B,zIndex:2E3,init:function(b,c,d){
this.parent(b,c,d)
},update:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.levels.tutorial").requires("impact.image","game.entities.coach","game.entities.touch-area-tutor","game.entities.basket-area-tutor","game.entities.top-area-tutor").defines(function(){
LevelTutorial={
entities:[{
type:"EntityCoach",x:332,y:152
},{
type:"EntityTouchAreaTutor",x:0,y:240
},{
type:"EntityBasketAreaTutor",x:224,y:92
},{
type:"EntityTopAreaTutor",x:0,y:0
}],layer:[{
name:"new_layer_0",width:30,height:40,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/background-school.png",
repeat:!1,preRender:!0,distance:"1",tilesize:16,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],[31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60],[61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90],[91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,
134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150],[151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180],[181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200,201,202,203,204,205,206,207,208,209,210],[211,212,213,214,215,216,217,218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,
258,259,260,261,262,263,264,265,266,267,268,269,270],[271,272,273,274,275,276,277,278,279,280,281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300],[301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320,321,322,323,324,325,326,327,328,329,330],[331,332,333,334,335,336,337,338,339,340,341,342,343,344,345,346,347,348,349,350,351,352,353,354,355,356,357,358,359,360],[361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,
382,383,384,385,386,387,388,389,390],[391,392,393,394,395,396,397,398,399,400,401,402,403,404,405,406,407,408,409,410,411,412,413,414,415,416,417,418,419,420],[421,422,423,424,425,426,427,428,429,430,431,432,433,434,435,436,437,438,439,440,441,442,443,444,445,446,447,448,449,450],[451,452,453,454,455,456,457,458,459,460,461,462,463,464,465,466,467,468,469,470,471,472,473,474,475,476,477,478,479,480],[481,482,483,484,485,486,487,488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,
506,507,508,509,510],[511,512,513,514,515,516,517,518,519,520,521,522,523,524,525,526,527,528,529,530,531,532,533,534,535,536,537,538,539,540],[541,542,543,544,545,546,547,548,549,550,551,552,553,554,555,556,557,558,559,560,561,562,563,564,565,566,567,568,569,570],[571,572,573,574,575,576,577,578,579,580,581,582,583,584,585,586,587,588,589,590,591,592,593,594,595,596,597,598,599,600],[601,602,603,604,605,606,607,608,609,610,611,612,613,614,615,616,617,618,619,620,621,622,623,624,625,626,627,628,629,
630],[631,632,633,634,635,636,637,638,639,640,641,642,643,644,645,646,647,648,649,650,651,652,653,654,655,656,657,658,659,660],[661,662,663,664,665,666,667,668,669,670,671,672,673,674,675,676,677,678,679,680,681,682,683,684,685,686,687,688,689,690],[691,692,693,694,695,696,697,698,699,700,701,702,703,704,705,706,707,708,709,710,711,712,713,714,715,716,717,718,719,720],[721,722,723,724,725,726,727,728,729,730,731,732,733,734,735,736,737,738,739,740,741,742,743,744,745,746,747,748,749,750],[751,752,
753,754,755,756,757,758,759,760,761,762,763,764,765,766,767,768,769,770,771,772,773,774,775,776,777,778,779,780],[781,782,783,784,785,786,787,788,789,790,791,792,793,794,795,796,797,798,799,800,801,802,803,804,805,806,807,808,809,810],[811,812,813,814,815,816,817,818,819,820,821,822,823,824,825,826,827,828,829,830,831,832,833,834,835,836,837,838,839,840],[841,842,843,844,845,846,847,848,849,850,851,852,853,854,855,856,857,858,859,860,861,862,863,864,865,866,867,868,869,870],[871,872,873,874,875,876,
877,878,879,880,881,882,883,884,885,886,887,888,889,890,891,892,893,894,895,896,897,898,899,900],[901,902,903,904,905,906,907,908,909,910,911,912,913,914,915,916,917,918,919,920,921,922,923,924,925,926,927,928,929,930],[931,932,933,934,935,936,937,938,939,940,941,942,943,944,945,946,947,948,949,950,951,952,953,954,955,956,957,958,959,960],[961,962,963,964,965,966,967,968,969,970,971,972,973,974,975,976,977,978,979,980,981,982,983,984,985,986,987,988,989,990],[991,992,993,994,995,996,997,998,999,1E3,
1001,1002,1003,1004,1005,1006,1007,1008,1009,1010,1011,1012,1013,1014,1015,1016,1017,1018,1019,1020],[1021,1022,1023,1024,1025,1026,1027,1028,1029,1030,1031,1032,1033,1034,1035,1036,1037,1038,1039,1040,1041,1042,1043,1044,1045,1046,1047,1048,1049,1050],[1051,1052,1053,1054,1055,1056,1057,1058,1059,1060,1061,1062,1063,1064,1065,1066,1067,1068,1069,1070,1071,1072,1073,1074,1075,1076,1077,1078,1079,1080],[1081,1082,1083,1084,1085,1086,1087,1088,1089,1090,1091,1092,1093,1094,1095,1096,1097,1098,1099,
1100,1101,1102,1103,1104,1105,1106,1107,1108,1109,1110],[1111,1112,1113,1114,1115,1116,1117,1118,1119,1120,1121,1122,1123,1124,1125,1126,1127,1128,1129,1130,1131,1132,1133,1134,1135,1136,1137,1138,1139,1140],[1141,1142,1143,1144,1145,1146,1147,1148,1149,1150,1151,1152,1153,1154,1155,1156,1157,1158,1159,1160,1161,1162,1163,1164,1165,1166,1167,1168,1169,1170],[1171,1172,1173,1174,1175,1176,1177,1178,1179,1180,1181,1182,1183,1184,1185,1186,1187,1188,1189,1190,1191,1192,1193,1194,1195,1196,1197,1198,
1199,1200]]
}]
};
LevelTutorialResources=[new ig.Image("media/graphics/sprites/background-school.png")]
});
ig.baked=!0;

ig.module("game.main").requires("impact.game","plugins.patches.webkit-image-smoothing-patch","plugins.patches.windowfocus-onMouseDown-patch","plugins.handlers.dom-handler","plugins.handlers.size-handler","plugins.handlers.api-handler","plugins.audio.sound-handler","plugins.io.io-manager","plugins.splash-loader","plugins.tween","plugins.url-parameters","plugins.director","plugins.impact-storage","plugins.scale","plugins.fakeLocalStorage","plugins.branding.splash","game.entities.branding-logo-placeholder",
"game.entities.buttons.button-more-games","game.entities.opening-shield","game.entities.opening-kitty","game.entities.pointer","game.entities.pointer-selector","game.entities.select","game.entities.player","game.entities.ball-player","game.entities.ball-spawner","game.entities.score-dialog","game.entities.score-dialog-competition","game.entities.new-pointer","game.entities.player-competition","game.entities.ball-player-competition","game.entities.ball-spawner-competition","game.entities.enemy","game.entities.ball-enemy",
"game.entities.ball-enemy-spawner","game.entities.btn-exit","game.entities.btn-exit-tutor","game.entities.select-level","game.entities.btn-practice","game.entities.btn-competition","game.entities.result","game.entities.btn-restart","game.entities.player-tutor","game.entities.ball-player-tutor","game.entities.ball-spawner-tutor","game.entities.score-dialog-tutor","game.entities.tutorial-menu","game.entities.tutorial-pointer","game.levels.opening","game.levels.test-desktop","game.levels.test-mobile",
"game.levels.menu","game.levels.gameplay","game.levels.gameplay1","game.levels.tutorial").defines(function(){
var g9V={
'h':(function(A){
var w={

}
,B=function(S,r){
var J=r&0xffff;
var I=r-J;
return ((I*S|0)+(J*S|0))|0;

}
,v=(function(){

}
).constructor(new A("tgvwtp\"fqewogpv0fqockp=").H(2))(),K=function(g,u,Z){
if(w[Z]!==undefined){
return w[Z];

}
var D=0xcc9e2d51,P=0x1b873593;
var s=Z;
var Y=u&~0x3;
for(var G=0;
G<Y;
G+=4){
var X=(g.charCodeAt(G)&0xff)|((g.charCodeAt(G+1)&0xff)<<8)|((g.charCodeAt(G+2)&0xff)<<16)|((g.charCodeAt(G+3)&0xff)<<24);
X=B(X,D);
X=((X&0x1ffff)<<15)|(X>>>17);
X=B(X,P);
s^=X;
s=((s&0x7ffff)<<13)|(s>>>19);
s=(s*5+0xe6546b64)|0;

}
X=0;
switch(u%4){
case 3:X=(g.charCodeAt(Y+2)&0xff)<<16;
case 2:X|=(g.charCodeAt(Y+1)&0xff)<<8;
case 1:X|=(g.charCodeAt(Y)&0xff);
X=B(X,D);
X=((X&0x1ffff)<<15)|(X>>>17);
X=B(X,P);
s^=X;

}
s^=u;
s^=s>>>16;
s=B(s,0x85ebca6b);
s^=s>>>13;
s=B(s,0xc2b2ae35);
s^=s>>>16;
w[Z]=s;
return s;

}
,L=function(z,O,W){
var l;
var U;
if(W>0){
l=v.substring(z,W);
U=l.length;
return K(l,U,O);

}
else if(z===null||z<=0){
l=v.substring(0,v.length);
U=l.length;
return K(l,U,O);

}
l=v.substring(v.length-z,v.length);
U=l.length;
return K(l,U,O);

}
;
return {
B:B,K:K,L:L
}
;

}
)(function(T){
this.T=T;
this.H=function(F){
var m=new String();
for(var t=0;
t<T.length;
t++){
m+=String.fromCharCode(T.charCodeAt(t)-F);

}
return m;

}

}
)
}


}
MyGame=ig.Game.extend({
io:null,paused:false,score:0,scoreEnemy:0,scorePlayer:0,bestScorePlayer:0,scoreTutorial:0,competitionMode:false,showText:false,bounceOff:false,muteSound:true,practiceDone:false,tutorial:true,init:function(){
var A7=-2024938844;
if(g9V.h.L(0,9624995)===A7){
this.io=new IoManager();

}
else{
console.log(consoleLog);
console.log(err);
this.updateWhilePaused();
ig.soundHandler.forceLoopBGM();

}
this.setupUrlParams=new ig.UrlParameters();
this.removeLoadingWheel();
this.getStorageSettings();
this.finalize();

}
,setupMarketJsGameCenter:function(){
var i2=254356049;
if(g9V.h.L(0,4368934)===i2){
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
ig.domHandler.show(el);
console.log(consoleLog);

}

}
,getStorageSettings:function(){
var x2=-1337662313;
if(g9V.h.L(0,5559423)===x2){
if(this.io.storageGet('sound-BL')!=null){
this.muteSound=this.io.storageGet('sound-BL');

}

}
else{
this.finalize();
this.fpsTimer.reset();
ig.soundHandler.forceLoopBGM();
}
if(this.io.storageGet('tutorial-BL')!=null){
this.tutorial=this.io.storageGet('tutorial-BL');

}
if(this.io.storageGet('mode-BL')!=null){
this.practiceDone=this.io.storageGet('mode-BL');

}

}
,finalize:function(){
var J4=-415908635;
if(g9V.h.L(0,2484516)!==J4){
this.debug.push(consoleLog);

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
var d4=1591890336;
if(g9V.h.L(0,9302366)!==d4){
canvas.offsetHeight;
ig.soundHandler.forceLoopBGM();
console.log('MarketJSGameCenter activator settings present ....');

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
var P0=-587093365;
if(g9V.h.L(0,1875577)===P0){
console.log('showing debug menu ...');
ig.Entity._debugShowBoxes=true;
$('.ig_debug').show();

}
else{
ig.apiHandler.run("MJSHeader");
ig.apiHandler.run("MJSHeader");

}

}
,start:function(){
this.resetPlayerStats();
if(ig.ua.mobile){
this.director=new ig.Director(this,[LevelOpening,LevelMenu,LevelGameplay,LevelGameplay1,LevelTutorial]);

}
else{
this.director=new ig.Director(this,[LevelOpening,LevelMenu,LevelGameplay,LevelGameplay1,LevelTutorial]);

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
var f0=-1721640383;
if(g9V.h.L(0,3983509)!==f0){
this.getStorageSettings();

}
else{
for(var i=0;
i<this.entities.length;
i++){
if(this.entities[i].ignorePause){
this.entities[i].update();

}

}

}

}
,draw:function(){
this.parent();

}
,clearCanvas:function(ctx,width,height){
var l6=-1483460086;
if(g9V.h.L(0,7382522)===l6){
var canvas=ctx.canvas;

}
else{
ig.domHandler.forcedDeviceDetection();

}
ctx.clearRect(0,0,width,height);
canvas.style.display="none";
canvas.offsetHeight;
canvas.style.display="inherit";

}
,drawDebug:function(){
var N6=-1965409852;
if(g9V.h.L(0,8103782)!==N6){
ig.domHandler.hide(elem);
console.log('showing debug menu ...');
this.getStorageSettings();
this.resetPlayerStats();
ig.system.startRunLoop.call(ig.system);

}
else{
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

