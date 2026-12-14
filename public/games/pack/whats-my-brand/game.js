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
},FacebookPostToFeed:{
Title:"Some title",
Caption:"Some Caption",Description:"Some description",Link:"http://google.com",Picture:"media/splash/desktop/cover.jpg"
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
Enabled:!1,Link:"http://google.com",Width:280,Height:34
}
},MoreGames:{
Enabled:!0,
Link:""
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
var a=_SETTINGS.Ad.Mobile.Preroll.Rotation.Weight,b=a.MobileAdInGamePreroll,c=
b+a.MobileAdInGamePreroll2,a=c+a.MobileAdInGamePreroll3,d=Math.floor(100*Math.random());
console.log("seed: ",d);
d<=b?this.selectedOverlayName="MobileAdInGamePreroll":d<=c?this.selectedOverlayName="MobileAdInGamePreroll2":d<=a&&(this.selectedOverlayName="MobileAdInGamePreroll3");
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
},Timer:function(a){
var b=a,c=setInterval(function(){
MobileAdInGamePreroll.boxContents.header.text(MobileAdInGamePreroll.ready_in+b+"...");
MobileAdInGamePreroll.boxContents.footer.text(MobileAdInGamePreroll.loading);
b--;
0>b&&(clearInterval(c),MobileAdInGamePreroll.boxContents.close.css("left",MobileAdInGamePreroll.boxContents.body.width()-23),MobileAdInGamePreroll.boxContents.close.show(),MobileAdInGamePreroll.boxContents.header.html(MobileAdInGamePreroll.close),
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
var a=_SETTINGS.Ad.Mobile.Header.Rotation.Weight,b=a.MobileAdInGameHeader,c=b+a.MobileAdInGameHeader2,a=c+a.MobileAdInGameHeader3,d=Math.floor(100*Math.random());
console.log("seed: ",d);
d<=b?this.selectedOverlayName="MobileAdInGameHeader":d<=c?this.selectedOverlayName="MobileAdInGameHeader2":
d<=a&&(this.selectedOverlayName="MobileAdInGameHeader3");
console.log("Ad rotating header enabled")
}else this.selectedOverlayName="MobileAdInGameHeader",console.log("Ad rotating header disabled");
this.div=$("#"+this.selectedOverlayName);
this.game=$("#game");
this.div.width(this.ad_width);
this.div.height(this.ad_height);
this.div.css("left",this.game.position().left+(this.game.width()-this.div.width())/2);
this.div.css("top",0);
this.div.show(this.Timer(this.ad_duration))
},Timer:function(a){
var b=setInterval(function(){
a--;

0>a&&(MobileAdInGameHeader.div.hide(),clearInterval(b))
},1E3)
}
};
var MobileAdInGameFooter={
ad_duration:_SETTINGS.Ad.Mobile.Footer.Duration,ad_width:_SETTINGS.Ad.Mobile.Footer.Width,ad_height:_SETTINGS.Ad.Mobile.Footer.Height,Initialize:function(){
if(_SETTINGS.Ad.Mobile.Footer.Rotation.Enabled){
var a=_SETTINGS.Ad.Mobile.Footer.Rotation.Weight,b=a.MobileAdInGameFooter,c=b+a.MobileAdInGameFooter2,a=c+a.MobileAdInGameFooter3,d=Math.floor(100*Math.random());
console.log("seed: ",d);
d<=b?this.selectedOverlayName="MobileAdInGameFooter":d<=c?this.selectedOverlayName="MobileAdInGameFooter2":
d<=a&&(this.selectedOverlayName="MobileAdInGameFooter3");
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
Timer:function(a){
var b=setInterval(function(){
a--;
0>a&&(MobileAdInGameFooter.div.hide(),clearInterval(b))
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
var a=_SETTINGS.Ad.Mobile.End.Rotation.Weight,b=a.MobileAdInGameEnd,c=b+a.MobileAdInGameEnd2,a=c+a.MobileAdInGameEnd3,
d=Math.floor(100*Math.random());
console.log("seed: ",d);
d<=b?this.selectedOverlayName="MobileAdInGameEnd":d<=c?this.selectedOverlayName="MobileAdInGameEnd2":d<=a&&(this.selectedOverlayName="MobileAdInGameEnd3");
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
Timer:function(a){
var b=a,c=setInterval(function(){
MobileAdInGameEnd.boxContents.header.text(MobileAdInGameEnd.ready_in+b+"...");
MobileAdInGameEnd.boxContents.footer.text(MobileAdInGameEnd.loading);
b--;
0>b&&(clearInterval(c),MobileAdInGameEnd.boxContents.close.css("left",MobileAdInGameEnd.boxContents.body.width()-23),MobileAdInGameEnd.boxContents.close.show(),MobileAdInGameEnd.boxContents.header.html(MobileAdInGameEnd.close),MobileAdInGameEnd.boxContents.footer.text(""))
},1E3)
},Close:function(){
this.boxContents.close.hide();

this.overlay.hide()
}
};
(function(a,b){
function c(g,a,p){
if(p===b&&1===g.nodeType)if(p="data-"+a.replace(rc,"-$1").toLowerCase(),p=g.getAttribute(p),"string"==typeof p){
try{
p="true"===p?!0:"false"===p?!1:"null"===p?null:+p+""===p?+p:sc.test(p)?e.parseJSON(p):p
}catch(qa){

}e.data(g,a,p)
}else p=b;
return p
}function d(g){
for(var a in g)if(!("data"===a&&e.isEmptyObject(g[a]))&&"toJSON"!==a)return!1;
return!0
}function f(){
return!1
}function l(){
return!0
}function t(g){
return!g||!g.parentNode||11===g.parentNode.nodeType
}function y(g,
a){
do g=g[a];
while(g&&1!==g.nodeType);
return g
}function s(g,a,p){
a=a||0;
if(e.isFunction(a))return e.grep(g,function(g,b){
return!!a.call(g,b,g)===p
});
if(a.nodeType)return e.grep(g,function(g){
return g===a===p
});
if("string"==typeof a){
var b=e.grep(g,function(g){
return 1===g.nodeType
});
if(tc.test(a))return e.filter(a,b,!p);
a=e.filter(a,b)
}return e.grep(g,function(g){
return 0<=e.inArray(g,a)===p
})
}function u(g){
var a=vb.split("|");
g=g.createDocumentFragment();
if(g.createElement)for(;
a.length;
)g.createElement(a.pop());

return g
}function z(g,a){
if(1===a.nodeType&&e.hasData(g)){
var p,b,c;
b=e._data(g);
var x=e._data(a,b),q=b.events;
if(q)for(p in delete x.handle,x.events={

},q){
b=0;
for(c=q[p].length;
b<c;
b++)e.event.add(a,p,q[p][b])
}x.data&&(x.data=e.extend({

},x.data))
}
}function j(g,a){
var p;
1===a.nodeType&&(a.clearAttributes&&a.clearAttributes(),a.mergeAttributes&&a.mergeAttributes(g),p=a.nodeName.toLowerCase(),"object"===p?(a.parentNode&&(a.outerHTML=g.outerHTML),e.support.html5Clone&&g.innerHTML&&!e.trim(a.innerHTML)&&
(a.innerHTML=g.innerHTML)):"input"===p&&wb.test(g.type)?(a.defaultChecked=a.checked=g.checked,a.value!==g.value&&(a.value=g.value)):"option"===p?a.selected=g.defaultSelected:"input"===p||"textarea"===p?a.defaultValue=g.defaultValue:"script"===p&&a.text!==g.text&&(a.text=g.text),a.removeAttribute(e.expando))
}function n(g){
return"undefined"!=typeof g.getElementsByTagName?g.getElementsByTagName("*"):"undefined"!=typeof g.querySelectorAll?g.querySelectorAll("*"):[]
}function r(g){
wb.test(g.type)&&(g.defaultChecked=
g.checked)
}function v(g,a){
if(a in g)return a;
for(var p=a.charAt(0).toUpperCase()+a.slice(1),b=a,e=xb.length;
e--;
)if(a=xb[e]+p,a in g)return a;
return b
}function L(g,a){
return g=a||g,"none"===e.css(g,"display")||!e.contains(g.ownerDocument,g)
}function E(g,a){
for(var p,b,c=[],x=0,q=g.length;
x<q;
x++)p=g[x],p.style&&(c[x]=e._data(p,"olddisplay"),a?(!c[x]&&"none"===p.style.display&&(p.style.display=""),""===p.style.display&&L(p)&&(c[x]=e._data(p,"olddisplay",N(p.nodeName)))):(b=O(p,"display"),!c[x]&&"none"!==
b&&e._data(p,"olddisplay",b)));
for(x=0;
x<q;
x++)if(p=g[x],p.style&&(!a||"none"===p.style.display||""===p.style.display))p.style.display=a?c[x]||"":"none";
return g
}function C(g,a,p){
return(g=uc.exec(a))?Math.max(0,g[1]-(p||0))+(g[2]||"px"):a
}function Wa(g,a,p,b){
a=p===(b?"border":"content")?4:"width"===a?1:0;
for(var c=0;
4>a;
a+=2)"margin"===p&&(c+=e.css(g,p+ca[a],!0)),b?("content"===p&&(c-=parseFloat(O(g,"padding"+ca[a]))||0),"margin"!==p&&(c-=parseFloat(O(g,"border"+ca[a]+"Width"))||0)):(c+=parseFloat(O(g,
"padding"+ca[a]))||0,"padding"!==p&&(c+=parseFloat(O(g,"border"+ca[a]+"Width"))||0));
return c
}function F(g,a,p){
var b="width"===a?g.offsetWidth:g.offsetHeight,c=!0,x=e.support.boxSizing&&"border-box"===e.css(g,"boxSizing");
if(0>=b||null==b){
b=O(g,a);
if(0>b||null==b)b=g.style[a];
if(xa.test(b))return b;
c=x&&(e.support.boxSizingReliable||b===g.style[a]);
b=parseFloat(b)||0
}return b+Wa(g,a,p||(x?"border":"content"),c)+"px"
}function N(g){
if(Xa[g])return Xa[g];
var a=e("<"+g+">").appendTo(B.body),p=a.css("display");

a.remove();
if("none"===p||""===p){
ja=B.body.appendChild(ja||e.extend(B.createElement("iframe"),{
frameBorder:0,width:0,height:0
}));
if(!ka||!ja.createElement)ka=(ja.contentWindow||ja.contentDocument).document,ka.write("<!doctype html><html><body>"),ka.close();
a=ka.body.appendChild(ka.createElement(g));
p=O(a,"display");
B.body.removeChild(ja)
}return Xa[g]=p,p
}function K(g,a,p,b){
var c;
if(e.isArray(a))e.each(a,function(a,m){
p||vc.test(g)?b(g,m):K(g+"["+("object"==typeof m?a:"")+"]",m,p,b)
});
else if(!p&&
"object"===e.type(a))for(c in a)K(g+"["+c+"]",a[c],p,b);
else b(g,a)
}function ya(g){
return function(a,p){
"string"!=typeof a&&(p=a,a="*");
var b,c,x=a.toLowerCase().split(da),q=0,j=x.length;
if(e.isFunction(p))for(;
q<j;
q++)b=x[q],(c=/^\+/.test(b))&&(b=b.substr(1)||"*"),b=g[b]=g[b]||[],b[c?"unshift":"push"](p)
}
}function la(g,a,p,e,c,x){
c=c||a.dataTypes[0];
x=x||{

};
x[c]=!0;
var q;
c=g[c];
for(var j=0,d=c?c.length:0,f=g===Ya;
j<d&&(f||!q);
j++)q=c[j](a,p,e),"string"==typeof q&&(!f||x[q]?q=b:(a.dataTypes.unshift(q),
q=la(g,a,p,e,q,x)));
return(f||!q)&&!x["*"]&&(q=la(g,a,p,e,"*",x)),q
}function ra(g,a){
var p,c,A=e.ajaxSettings.flatOptions||{

};
for(p in a)a[p]!==b&&((A[p]?g:c||(c={

}))[p]=a[p]);
c&&e.extend(!0,g,c)
}function yb(){
try{
return new a.XMLHttpRequest
}catch(g){

}
}function zb(){
return setTimeout(function(){
za=b
},0),za=e.now()
}function Ab(g,a,b){
var c,A=0,x=Aa.length,q=e.Deferred().always(function(){
delete j.elem
}),j=function(){
for(var a=za||zb(),a=Math.max(0,d.startTime+d.duration-a),m=1-(a/d.duration||0),b=
0,p=d.tweens.length;
b<p;
b++)d.tweens[b].run(m);
return q.notifyWith(g,[d,m,a]),1>m&&p?a:(q.resolveWith(g,[d]),!1)
},d=q.promise({
elem:g,props:e.extend({

},a),opts:e.extend(!0,{
specialEasing:{

}
},b),originalProperties:a,originalOptions:b,startTime:za||zb(),duration:b.duration,tweens:[],createTween:function(a,m){
var b=e.Tween(g,d.opts,a,m,d.opts.specialEasing[a]||d.opts.easing);
return d.tweens.push(b),b
},stop:function(a){
for(var m=0,b=a?d.tweens.length:0;
m<b;
m++)d.tweens[m].run(1);
return a?q.resolveWith(g,
[d,a]):q.rejectWith(g,[d,a]),this
}
});
a=d.props;
b=d.opts.specialEasing;
var f,n,r,l;
for(c in a)if(f=e.camelCase(c),n=b[f],r=a[c],e.isArray(r)&&(n=r[1],r=a[c]=r[0]),c!==f&&(a[f]=r,delete a[c]),(l=e.cssHooks[f])&&"expand"in l)for(c in r=l.expand(r),delete a[f],r)c in a||(a[c]=r[c],b[c]=n);
else b[f]=n;
for(;
A<x;
A++)if(c=Aa[A].call(d,g,a,d.opts))return c;
var s=d;
e.each(a,function(g,a){
for(var m=(sa[g]||[]).concat(sa["*"]),b=0,p=m.length;
b<p&&!m[b].call(s,g,a);
b++);

});
return e.isFunction(d.opts.start)&&d.opts.start.call(g,
d),e.fx.timer(e.extend(j,{
anim:d,queue:d.opts.queue,elem:g
})),d.progress(d.opts.progress).done(d.opts.done,d.opts.complete).fail(d.opts.fail).always(d.opts.always)
}function Q(g,a,b,e,c){
return new Q.prototype.init(g,a,b,e,c)
}function Ba(g,a){
var b,e={
height:g
},c=0;
for(a=a?1:0;
4>c;
c+=2-a)b=ca[c],e["margin"+b]=e["padding"+b]=g;
return a&&(e.opacity=e.width=g),e
}function Bb(g){
return e.isWindow(g)?g:9===g.nodeType?g.defaultView||g.parentWindow:!1
}var Cb,Ca,B=a.document,xc=a.location,yc=a.navigator,zc=
a.jQuery,Ac=a.$,Db=Array.prototype.push,Y=Array.prototype.slice,Eb=Array.prototype.indexOf,Bc=Object.prototype.toString,Za=Object.prototype.hasOwnProperty,$a=String.prototype.trim,e=function(g,a){
return new e.fn.init(g,a,Cb)
},Da=/[\-+]?(?:\d*\.|)\d+(?:[eE][\-+]?\d+|)/.source,Cc=/\S/,da=/\s+/,Dc=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,Ec=/^(?:[^#<]*(<[\w\W]+>)[^>]*$|#([\w\-]*)$)/,Fb=/^<(\w+)\s*\/?>(?:<\/\1>|)$/,Fc=/^[\],:{

}\s]*$/,Gc=/(?:^|:|,)(?:\s*\[)+/g,Hc=/\\(?:["\\\/bfnrt]|u[\da-fA-F]{
4
})/g,Ic=/"[^"\\\r\n]*"|true|false|null|-?(?:\d\d*\.|)\d+(?:[eE][\-+]?\d+|)/g,
Jc=/^-ms-/,Kc=/-([\da-z])/gi,Lc=function(g,a){
return(a+"").toUpperCase()
},Ea=function(){
B.addEventListener?(B.removeEventListener("DOMContentLoaded",Ea,!1),e.ready()):"complete"===B.readyState&&(B.detachEvent("onreadystatechange",Ea),e.ready())
},Gb={

};
e.fn=e.prototype={
constructor:e,init:function(g,a,p){
var c,A;
if(!g)return this;
if(g.nodeType)return this.context=this[0]=g,this.length=1,this;
if("string"==typeof g){
"<"===g.charAt(0)&&">"===g.charAt(g.length-1)&&3<=g.length?c=[null,g,null]:c=Ec.exec(g);

if(c&&(c[1]||!a)){
if(c[1])return a=a instanceof e?a[0]:a,A=a&&a.nodeType?a.ownerDocument||a:B,g=e.parseHTML(c[1],A,!0),Fb.test(c[1])&&e.isPlainObject(a)&&this.attr.call(g,a,!0),e.merge(this,g);
if((a=B.getElementById(c[2]))&&a.parentNode){
if(a.id!==c[2])return p.find(g);
this.length=1;
this[0]=a
}return this.context=B,this.selector=g,this
}return!a||a.jquery?(a||p).find(g):this.constructor(a).find(g)
}return e.isFunction(g)?p.ready(g):(g.selector!==b&&(this.selector=g.selector,this.context=g.context),e.makeArray(g,
this))
},selector:"",jquery:"1.8.2",length:0,size:function(){
return this.length
},toArray:function(){
return Y.call(this)
},get:function(g){
return null==g?this.toArray():0>g?this[this.length+g]:this[g]
},pushStack:function(g,a,b){
g=e.merge(this.constructor(),g);
return g.prevObject=this,g.context=this.context,"find"===a?g.selector=this.selector+(this.selector?" ":"")+b:a&&(g.selector=this.selector+"."+a+"("+b+")"),g
},each:function(g,a){
return e.each(this,g,a)
},ready:function(g){
return e.ready.promise().done(g),
this
},eq:function(g){
return g=+g,-1===g?this.slice(g):this.slice(g,g+1)
},first:function(){
return this.eq(0)
},last:function(){
return this.eq(-1)
},slice:function(){
return this.pushStack(Y.apply(this,arguments),"slice",Y.call(arguments).join(","))
},map:function(g){
return this.pushStack(e.map(this,function(a,b){
return g.call(a,b,a)
}))
},end:function(){
return this.prevObject||this.constructor(null)
},push:Db,sort:[].sort,splice:[].splice
};
e.fn.init.prototype=e.fn;
e.extend=e.fn.extend=function(){
var g,a,
p,c,A,x,q=arguments[0]||{

},d=1,j=arguments.length,f=!1;
"boolean"==typeof q&&(f=q,q=arguments[1]||{

},d=2);
"object"!=typeof q&&!e.isFunction(q)&&(q={

});
for(j===d&&(q=this,--d);
d<j;
d++)if(null!=(g=arguments[d]))for(a in g)p=q[a],c=g[a],q!==c&&(f&&c&&(e.isPlainObject(c)||(A=e.isArray(c)))?(A?(A=!1,x=p&&e.isArray(p)?p:[]):x=p&&e.isPlainObject(p)?p:{

},q[a]=e.extend(f,x,c)):c!==b&&(q[a]=c));
return q
};
e.extend({
noConflict:function(g){
return a.$===e&&(a.$=Ac),g&&a.jQuery===e&&(a.jQuery=zc),e
},isReady:!1,readyWait:1,
holdReady:function(g){
g?e.readyWait++:e.ready(!0)
},ready:function(g){
if(!(!0===g?--e.readyWait:e.isReady)){
if(!B.body)return setTimeout(e.ready,1);
e.isReady=!0;
!0!==g&&0<--e.readyWait||(Ca.resolveWith(B,[e]),e.fn.trigger&&e(B).trigger("ready").off("ready"))
}
},isFunction:function(g){
return"function"===e.type(g)
},isArray:Array.isArray||function(g){
return"array"===e.type(g)
},isWindow:function(g){
return null!=g&&g==g.window
},isNumeric:function(g){
return!isNaN(parseFloat(g))&&isFinite(g)
},type:function(g){
return null==
g?String(g):Gb[Bc.call(g)]||"object"
},isPlainObject:function(g){
if(!g||"object"!==e.type(g)||g.nodeType||e.isWindow(g))return!1;
try{
if(g.constructor&&!Za.call(g,"constructor")&&!Za.call(g.constructor.prototype,"isPrototypeOf"))return!1
}catch(a){
return!1
}for(var p in g);
return p===b||Za.call(g,p)
},isEmptyObject:function(g){
for(var a in g)return!1;
return!0
},error:function(g){
throw Error(g);

},parseHTML:function(g,a,b){
var c;
return!g||"string"!=typeof g?null:("boolean"==typeof a&&(b=a,a=0),a=a||B,(c=
Fb.exec(g))?[a.createElement(c[1])]:(c=e.buildFragment([g],a,b?null:[]),e.merge([],(c.cacheable?e.clone(c.fragment):c.fragment).childNodes)))
},parseJSON:function(g){
if(!g||"string"!=typeof g)return null;
g=e.trim(g);
if(a.JSON&&a.JSON.parse)return a.JSON.parse(g);
if(Fc.test(g.replace(Hc,"@").replace(Ic,"]").replace(Gc,"")))return(new Function("return "+g))();
e.error("Invalid JSON: "+g)
},parseXML:function(g){
var m,p;
if(!g||"string"!=typeof g)return null;
try{
a.DOMParser?(p=new DOMParser,m=p.parseFromString(g,
"text/xml")):(m=new ActiveXObject("Microsoft.XMLDOM"),m.async="false",m.loadXML(g))
}catch(c){
m=b
}return(!m||!m.documentElement||m.getElementsByTagName("parsererror").length)&&e.error("Invalid XML: "+g),m
},noop:function(){

},globalEval:function(g){
g&&Cc.test(g)&&(a.execScript||function(g){
a.eval.call(a,g)
})(g)
},camelCase:function(g){
return g.replace(Jc,"ms-").replace(Kc,Lc)
},nodeName:function(g,a){
return g.nodeName&&g.nodeName.toLowerCase()===a.toLowerCase()
},each:function(g,a,p){
var c,A=0,x=g.length,
q=x===b||e.isFunction(g);
if(p)if(q)for(c in g){
if(!1===a.apply(g[c],p))break
}else for(;
A<x&&!1!==a.apply(g[A++],p);
);
else if(q)for(c in g){
if(!1===a.call(g[c],c,g[c]))break
}else for(;
A<x&&!1!==a.call(g[A],A,g[A++]);
);
return g
},trim:$a&&!$a.call("\ufeff\u00a0")?function(g){
return null==g?"":$a.call(g)
}:function(g){
return null==g?"":(g+"").replace(Dc,"")
},makeArray:function(g,a){
var b,c=a||[];
return null!=g&&(b=e.type(g),null==g.length||"string"===b||"function"===b||"regexp"===b||e.isWindow(g)?Db.call(c,
g):e.merge(c,g)),c
},inArray:function(g,a,b){
var e;
if(a){
if(Eb)return Eb.call(a,g,b);
e=a.length;
for(b=b?0>b?Math.max(0,e+b):b:0;
b<e;
b++)if(b in a&&a[b]===g)return b
}return-1
},merge:function(g,a){
var p=a.length,e=g.length,c=0;
if("number"==typeof p)for(;
c<p;
c++)g[e++]=a[c];
else for(;
a[c]!==b;
)g[e++]=a[c++];
return g.length=e,g
},grep:function(g,a,b){
var e,c=[],x=0,q=g.length;
for(b=!!b;
x<q;
x++)e=!!a(g[x],x),b!==e&&c.push(g[x]);
return c
},map:function(g,a,p){
var c,A,x=[],q=0,d=g.length;
if(g instanceof e||
d!==b&&"number"==typeof d&&(0<d&&g[0]&&g[d-1]||0===d||e.isArray(g)))for(;
q<d;
q++)c=a(g[q],q,p),null!=c&&(x[x.length]=c);
else for(A in g)c=a(g[A],A,p),null!=c&&(x[x.length]=c);
return x.concat.apply([],x)
},guid:1,proxy:function(a,m){
var p,c,A;
return"string"==typeof m&&(p=a[m],m=a,a=p),e.isFunction(a)?(c=Y.call(arguments,2),A=function(){
return a.apply(m,c.concat(Y.call(arguments)))
},A.guid=a.guid=a.guid||e.guid++,A):b
},access:function(a,m,p,c,A,x,q){
var d,j=null==p,f=0,n=a.length;
if(p&&"object"==typeof p){
for(f in p)e.access(a,
m,f,p[f],1,x,c);
A=1
}else if(c!==b){
d=q===b&&e.isFunction(c);
j&&(d?(d=m,m=function(a,g,m){
return d.call(e(a),m)
}):(m.call(a,c),m=null));
if(m)for(;
f<n;
f++)m(a[f],p,d?c.call(a[f],f,m(a[f],p)):c,q);
A=1
}return A?a:j?m.call(a):n?m(a[0],p):x
},now:function(){
return(new Date).getTime()
}
});
e.ready.promise=function(g){
if(!Ca)if(Ca=e.Deferred(),"complete"===B.readyState)setTimeout(e.ready,1);
else if(B.addEventListener)B.addEventListener("DOMContentLoaded",Ea,!1),a.addEventListener("load",e.ready,!1);
else{
B.attachEvent("onreadystatechange",
Ea);
a.attachEvent("onload",e.ready);
var m=!1;
try{
m=null==a.frameElement&&B.documentElement
}catch(b){

}m&&m.doScroll&&function A(){
if(!e.isReady){
try{
m.doScroll("left")
}catch(a){
return setTimeout(A,50)
}e.ready()
}
}()
}return Ca.promise(g)
};
e.each("Boolean Number String Function Array Date RegExp Object".split(" "),function(a,m){
Gb["[object "+m+"]"]=m.toLowerCase()
});
Cb=e(B);
var Hb={

};
e.Callbacks=function(a){
var m;
if("string"==typeof a){
if(!(m=Hb[a])){
m=a;
var p=Hb[m]={

};
m=(e.each(m.split(da),function(a,
g){
p[g]=!0
}),p)
}
}else m=e.extend({

},a);
a=m;
var c,A,x,q,d,j,f=[],n=!a.once&&[],r=function(m){
c=a.memory&&m;
A=!0;
j=q||0;
q=0;
d=f.length;
for(x=!0;
f&&j<d;
j++)if(!1===f[j].apply(m[0],m[1])&&a.stopOnFalse){
c=!1;
break
}x=!1;
f&&(n?n.length&&r(n.shift()):c?f=[]:l.disable())
},l={
add:function(){
if(f){
var m=f.length;
(function wc(m){
e.each(m,function(m,b){
var p=e.type(b);
"function"===p&&(!a.unique||!l.has(b))?f.push(b):b&&b.length&&"string"!==p&&wc(b)
})
})(arguments);
x?d=f.length:c&&(q=m,r(c))
}return this
},remove:function(){
return f&&
e.each(arguments,function(a,g){
for(var m;
-1<(m=e.inArray(g,f,m));
)f.splice(m,1),x&&(m<=d&&d--,m<=j&&j--)
}),this
},has:function(a){
return-1<e.inArray(a,f)
},empty:function(){
return f=[],this
},disable:function(){
return f=n=c=b,this
},disabled:function(){
return!f
},lock:function(){
return n=b,c||l.disable(),this
},locked:function(){
return!n
},fireWith:function(a,g){
return g=g||[],g=[a,g.slice?g.slice():g],f&&(!A||n)&&(x?n.push(g):r(g)),this
},fire:function(){
return l.fireWith(this,arguments),this
},fired:function(){
return!!A
}
};

return l
};
e.extend({
Deferred:function(a){
var m=[["resolve","done",e.Callbacks("once memory"),"resolved"],["reject","fail",e.Callbacks("once memory"),"rejected"],["notify","progress",e.Callbacks("memory")]],b="pending",c={
state:function(){
return b
},always:function(){
return A.done(arguments).fail(arguments),this
},then:function(){
var a=arguments;
return e.Deferred(function(g){
e.each(m,function(m,b){
var p=b[0],c=a[m];
A[b[1]](e.isFunction(c)?function(){
var a=c.apply(this,arguments);
a&&e.isFunction(a.promise)?
a.promise().done(g.resolve).fail(g.reject).progress(g.notify):g[p+"With"](this===A?g:this,[a])
}:g[p])
});
a=null
}).promise()
},promise:function(a){
return null!=a?e.extend(a,c):c
}
},A={

};
return c.pipe=c.then,e.each(m,function(a,g){
var e=g[2],d=g[3];
c[g[1]]=e.add;
d&&e.add(function(){
b=d
},m[a^1][2].disable,m[2][2].lock);
A[g[0]]=e.fire;
A[g[0]+"With"]=e.fireWith
}),c.promise(A),a&&a.call(A,A),A
},when:function(a){
var m=0,b=Y.call(arguments),c=b.length,A=1!==c||a&&e.isFunction(a.promise)?c:0,d=1===A?a:e.Deferred(),
q=function(a,g,m){
return function(b){
g[a]=this;
m[a]=1<arguments.length?Y.call(arguments):b;
m===j?d.notifyWith(g,m):--A||d.resolveWith(g,m)
}
},j,f,n;
if(1<c){
j=Array(c);
f=Array(c);
for(n=Array(c);
m<c;
m++)b[m]&&e.isFunction(b[m].promise)?b[m].promise().done(q(m,n,b)).fail(d.reject).progress(q(m,f,j)):--A
}return A||d.resolveWith(n,b),d.promise()
}
});
var Mc=e,ab,M,Fa,ea,Ga,Ha,R,fa,Ia,bb,ta,Ib,I=B.createElement("div");
I.setAttribute("className","t");
I.innerHTML="  <link/><table></table><a href='/a'>a</a><input type='checkbox'/>";

Fa=I.getElementsByTagName("*");
ea=I.getElementsByTagName("a")[0];
ea.style.cssText="top:1px;
float:left;
opacity:.5";
if(!Fa||!Fa.length)ab={

};
else{
Ga=B.createElement("select");
Ha=Ga.appendChild(B.createElement("option"));
R=I.getElementsByTagName("input")[0];
M={
leadingWhitespace:3===I.firstChild.nodeType,tbody:!I.getElementsByTagName("tbody").length,htmlSerialize:!!I.getElementsByTagName("link").length,style:/top/.test(ea.getAttribute("style")),hrefNormalized:"/a"===ea.getAttribute("href"),opacity:/^0.5/.test(ea.style.opacity),
cssFloat:!!ea.style.cssFloat,checkOn:"on"===R.value,optSelected:Ha.selected,getSetAttribute:"t"!==I.className,enctype:!!B.createElement("form").enctype,html5Clone:"<:nav></:nav>"!==B.createElement("nav").cloneNode(!0).outerHTML,boxModel:"CSS1Compat"===B.compatMode,submitBubbles:!0,changeBubbles:!0,focusinBubbles:!1,deleteExpando:!0,noCloneEvent:!0,inlineBlockNeedsLayout:!1,shrinkWrapBlocks:!1,reliableMarginRight:!0,boxSizingReliable:!0,pixelPosition:!1
};
R.checked=!0;
M.noCloneChecked=R.cloneNode(!0).checked;

Ga.disabled=!0;
M.optDisabled=!Ha.disabled;
try{
delete I.test
}catch(Od){
M.deleteExpando=!1
}!I.addEventListener&&I.attachEvent&&I.fireEvent&&(I.attachEvent("onclick",Ib=function(){
M.noCloneEvent=!1
}),I.cloneNode(!0).fireEvent("onclick"),I.detachEvent("onclick",Ib));
R=B.createElement("input");
R.value="t";
R.setAttribute("type","radio");
M.radioValue="t"===R.value;
R.setAttribute("checked","checked");
R.setAttribute("name","t");
I.appendChild(R);
fa=B.createDocumentFragment();
fa.appendChild(I.lastChild);
M.checkClone=
fa.cloneNode(!0).cloneNode(!0).lastChild.checked;
M.appendChecked=R.checked;
fa.removeChild(R);
fa.appendChild(I);
if(I.attachEvent)for(bb in{
submit:!0,change:!0,focusin:!0
})Ia="on"+bb,(ta=Ia in I)||(I.setAttribute(Ia,"return;
"),ta="function"==typeof I[Ia]),M[bb+"Bubbles"]=ta;
ab=(e(function(){
var g,m,b,e,c=B.getElementsByTagName("body")[0];
c&&(g=B.createElement("div"),g.style.cssText="visibility:hidden;
border:0;
width:0;
height:0;
position:static;
top:0;
margin-top:1px",c.insertBefore(g,c.firstChild),m=B.createElement("div"),
g.appendChild(m),m.innerHTML="<table><tr><td></td><td>t</td></tr></table>",b=m.getElementsByTagName("td"),b[0].style.cssText="padding:0;
margin:0;
border:0;
display:none",ta=0===b[0].offsetHeight,b[0].style.display="",b[1].style.display="none",M.reliableHiddenOffsets=ta&&0===b[0].offsetHeight,m.innerHTML="",m.style.cssText="box-sizing:border-box;
-moz-box-sizing:border-box;
-webkit-box-sizing:border-box;
padding:1px;
border:1px;
display:block;
width:4px;
margin-top:1%;
position:absolute;
top:1%;
",M.boxSizing=
4===m.offsetWidth,M.doesNotIncludeMarginInBodyOffset=1!==c.offsetTop,a.getComputedStyle&&(M.pixelPosition="1%"!==(a.getComputedStyle(m,null)||{

}).top,M.boxSizingReliable="4px"===(a.getComputedStyle(m,null)||{
width:"4px"
}).width,e=B.createElement("div"),e.style.cssText=m.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
",e.style.marginRight=e.style.width="0",m.style.width="1px",m.appendChild(e),M.reliableMarginRight=!parseFloat((a.getComputedStyle(e,null)||{

}).marginRight)),
"undefined"!=typeof m.style.zoom&&(m.innerHTML="",m.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
width:1px;
padding:1px;
display:inline;
zoom:1",M.inlineBlockNeedsLayout=3===m.offsetWidth,m.style.display="block",m.style.overflow="visible",m.innerHTML="<div></div>",m.firstChild.style.width="5px",M.shrinkWrapBlocks=3!==m.offsetWidth,g.style.zoom=1),c.removeChild(g))
}),fa.removeChild(I),Fa=ea=Ga=Ha=R=fa=I=null,M)
}Mc.support=ab;
var sc=/(?:\{
[\s\S]*\
}|\[[\s\S]*\])$/,rc=/([A-Z])/g;

e.extend({
cache:{

},deletedIds:[],uuid:0,expando:"jQuery"+(e.fn.jquery+Math.random()).replace(/\D/g,""),noData:{
embed:!0,object:"clsid:D27CDB6E-AE6D-11cf-96B8-444553540000",applet:!0
},hasData:function(a){
return a=a.nodeType?e.cache[a[e.expando]]:a[e.expando],!!a&&!d(a)
},data:function(a,m,p,c){
if(e.acceptData(a)){
var A,d,q=e.expando,j="string"==typeof m,f=a.nodeType,n=f?e.cache:a,r=f?a[q]:a[q]&&q;
if(r&&n[r]&&(c||n[r].data)||!(j&&p===b)){
r||(f?a[q]=r=e.deletedIds.pop()||e.guid++:r=q);
n[r]||(n[r]={

},
f||(n[r].toJSON=e.noop));
if("object"==typeof m||"function"==typeof m)c?n[r]=e.extend(n[r],m):n[r].data=e.extend(n[r].data,m);
return A=n[r],c||(A.data||(A.data={

}),A=A.data),p!==b&&(A[e.camelCase(m)]=p),j?(d=A[m],null==d&&(d=A[e.camelCase(m)])):d=A,d
}
}
},removeData:function(a,m,b){
if(e.acceptData(a)){
var c,A,x,q=a.nodeType,j=q?e.cache:a,f=q?a[e.expando]:e.expando;
if(j[f]){
if(m&&(c=b?j[f]:j[f].data)){
e.isArray(m)||(m in c?m=[m]:(m=e.camelCase(m),m in c?m=[m]:m=m.split(" ")));
A=0;
for(x=m.length;
A<x;
A++)delete c[m[A]];

if(!(b?d:e.isEmptyObject)(c))return
}if(b||!(delete j[f].data,!d(j[f])))q?e.cleanData([a],!0):e.support.deleteExpando||j!=j.window?delete j[f]:j[f]=null
}
}
},_data:function(a,m,b){
return e.data(a,m,b,!0)
},acceptData:function(a){
var m=a.nodeName&&e.noData[a.nodeName.toLowerCase()];
return!m||!0!==m&&a.getAttribute("classid")===m
}
});
e.fn.extend({
data:function(a,m){
var p,qa,A,d,q,j=this[0],f=0,n=null;
if(a===b){
if(this.length&&(n=e.data(j),1===j.nodeType&&!e._data(j,"parsedAttrs"))){
A=j.attributes;
for(q=
A.length;
f<q;
f++)d=A[f].name,d.indexOf("data-")||(d=e.camelCase(d.substring(5)),c(j,d,n[d]));
e._data(j,"parsedAttrs",!0)
}return n
}return"object"==typeof a?this.each(function(){
e.data(this,a)
}):(p=a.split(".",2),p[1]=p[1]?"."+p[1]:"",qa=p[1]+"!",e.access(this,function(m){
if(m===b)return n=this.triggerHandler("getData"+qa,[p[0]]),n===b&&j&&(n=e.data(j,a),n=c(j,a,n)),n===b&&p[1]?this.data(p[0]):n;
p[1]=m;
this.each(function(){
var b=e(this);
b.triggerHandler("setData"+qa,p);
e.data(this,a,m);
b.triggerHandler("changeData"+
qa,p)
})
},null,m,1<arguments.length,null,!1))
},removeData:function(a){
return this.each(function(){
e.removeData(this,a)
})
}
});
e.extend({
queue:function(a,m,b){
var c;
if(a)return m=(m||"fx")+"queue",c=e._data(a,m),b&&(!c||e.isArray(b)?c=e._data(a,m,e.makeArray(b)):c.push(b)),c||[]
},dequeue:function(a,m){
m=m||"fx";
var b=e.queue(a,m),c=b.length,A=b.shift(),d=e._queueHooks(a,m),q=function(){
e.dequeue(a,m)
};
"inprogress"===A&&(A=b.shift(),c--);
A&&("fx"===m&&b.unshift("inprogress"),delete d.stop,A.call(a,q,d));

!c&&d&&d.empty.fire()
},_queueHooks:function(a,m){
var b=m+"queueHooks";
return e._data(a,b)||e._data(a,b,{
empty:e.Callbacks("once memory").add(function(){
e.removeData(a,m+"queue",!0);
e.removeData(a,b,!0)
})
})
}
});
e.fn.extend({
queue:function(a,m){
var p=2;
return"string"!=typeof a&&(m=a,a="fx",p--),arguments.length<p?e.queue(this[0],a):m===b?this:this.each(function(){
var b=e.queue(this,a,m);
e._queueHooks(this,a);
"fx"===a&&"inprogress"!==b[0]&&e.dequeue(this,a)
})
},dequeue:function(a){
return this.each(function(){
e.dequeue(this,
a)
})
},delay:function(a,m){
return a=e.fx?e.fx.speeds[a]||a:a,m=m||"fx",this.queue(m,function(m,b){
var e=setTimeout(m,a);
b.stop=function(){
clearTimeout(e)
}
})
},clearQueue:function(a){
return this.queue(a||"fx",[])
},promise:function(a,m){
var p,c=1,d=e.Deferred(),j=this,q=this.length,f=function(){
--c||d.resolveWith(j,[j])
};
"string"!=typeof a&&(m=a,a=b);
for(a=a||"fx";
q--;
)(p=e._data(j[q],a+"queueHooks"))&&p.empty&&(c++,p.empty.add(f));
return f(),d.promise(m)
}
});
var Z,Jb,Kb,Lb=/[\t\r\n]/g,Nc=/\r/g,Oc=/^(?:button|input)$/i,
Pc=/^(?:button|input|object|select|textarea)$/i,Qc=/^a(?:rea|)$/i,Mb=/^(?:autofocus|autoplay|async|checked|controls|defer|disabled|hidden|loop|multiple|open|readonly|required|scoped|selected)$/i,Nb=e.support.getSetAttribute;
e.fn.extend({
attr:function(a,m){
return e.access(this,e.attr,a,m,1<arguments.length)
},removeAttr:function(a){
return this.each(function(){
e.removeAttr(this,a)
})
},prop:function(a,m){
return e.access(this,e.prop,a,m,1<arguments.length)
},removeProp:function(a){
return a=e.propFix[a]||
a,this.each(function(){
try{
this[a]=b,delete this[a]
}catch(m){

}
})
},addClass:function(a){
var m,b,c,d,j,q,f;
if(e.isFunction(a))return this.each(function(b){
e(this).addClass(a.call(this,b,this.className))
});
if(a&&"string"==typeof a){
m=a.split(da);
b=0;
for(c=this.length;
b<c;
b++)if(d=this[b],1===d.nodeType)if(!d.className&&1===m.length)d.className=a;
else{
j=" "+d.className+" ";
q=0;
for(f=m.length;
q<f;
q++)0>j.indexOf(" "+m[q]+" ")&&(j+=m[q]+" ");
d.className=e.trim(j)
}
}return this
},removeClass:function(a){
var m,
p,c,d,j,q,f;
if(e.isFunction(a))return this.each(function(b){
e(this).removeClass(a.call(this,b,this.className))
});
if(a&&"string"==typeof a||a===b){
m=(a||"").split(da);
q=0;
for(f=this.length;
q<f;
q++)if(c=this[q],1===c.nodeType&&c.className){
p=(" "+c.className+" ").replace(Lb," ");
d=0;
for(j=m.length;
d<j;
d++)for(;
0<=p.indexOf(" "+m[d]+" ");
)p=p.replace(" "+m[d]+" "," ");
c.className=a?e.trim(p):""
}
}return this
},toggleClass:function(a,b){
var p=typeof a,c="boolean"==typeof b;
return e.isFunction(a)?this.each(function(p){
e(this).toggleClass(a.call(this,
p,this.className,b),b)
}):this.each(function(){
if("string"===p)for(var d,j=0,q=e(this),f=b,n=a.split(da);
d=n[j++];
)f=c?f:!q.hasClass(d),q[f?"addClass":"removeClass"](d);
else if("undefined"===p||"boolean"===p)this.className&&e._data(this,"__className__",this.className),this.className=this.className||!1===a?"":e._data(this,"__className__")||""
})
},hasClass:function(a){
a=" "+a+" ";
for(var b=0,p=this.length;
b<p;
b++)if(1===this[b].nodeType&&0<=(" "+this[b].className+" ").replace(Lb," ").indexOf(a))return!0;

return!1
},val:function(a){
var m,p,c,d=this[0];
if(arguments.length)return c=e.isFunction(a),this.each(function(p){
var d,j=e(this);
if(1===this.nodeType&&(c?d=a.call(this,p,j.val()):d=a,null==d?d="":"number"==typeof d?d+="":e.isArray(d)&&(d=e.map(d,function(a){
return null==a?"":a+""
})),m=e.valHooks[this.type]||e.valHooks[this.nodeName.toLowerCase()],!m||!("set"in m)||m.set(this,d,"value")===b))this.value=d
});
if(d)return m=e.valHooks[d.type]||e.valHooks[d.nodeName.toLowerCase()],m&&"get"in m&&(p=m.get(d,
"value"))!==b?p:(p=d.value,"string"==typeof p?p.replace(Nc,""):null==p?"":p)
}
});
e.extend({
valHooks:{
option:{
get:function(a){
var b=a.attributes.value;
return!b||b.specified?a.value:a.text
}
},select:{
get:function(a){
var b,p,c=a.selectedIndex,d=[],j=a.options,q="select-one"===a.type;
if(0>c)return null;
a=q?c:0;
for(p=q?c+1:j.length;
a<p;
a++)if(b=j[a],b.selected&&(e.support.optDisabled?!b.disabled:null===b.getAttribute("disabled"))&&(!b.parentNode.disabled||!e.nodeName(b.parentNode,"optgroup"))){
b=e(b).val();

if(q)return b;
d.push(b)
}return q&&!d.length&&j.length?e(j[c]).val():d
},set:function(a,b){
var p=e.makeArray(b);
return e(a).find("option").each(function(){
this.selected=0<=e.inArray(e(this).val(),p)
}),p.length||(a.selectedIndex=-1),p
}
}
},attrFn:{

},attr:function(a,m,p,c){
var d,j,q=a.nodeType;
if(a&&!(3===q||8===q||2===q)){
if(c&&e.isFunction(e.fn[m]))return e(a)[m](p);
if("undefined"==typeof a.getAttribute)return e.prop(a,m,p);
(c=1!==q||!e.isXMLDoc(a))&&(m=m.toLowerCase(),j=e.attrHooks[m]||(Mb.test(m)?Jb:
Z));
if(p!==b){
if(null===p){
e.removeAttr(a,m);
return
}return j&&"set"in j&&c&&(d=j.set(a,p,m))!==b?d:(a.setAttribute(m,p+""),p)
}return j&&"get"in j&&c&&null!==(d=j.get(a,m))?d:(d=a.getAttribute(m),null===d?b:d)
}
},removeAttr:function(a,b){
var p,c,d,j,q=0;
if(b&&1===a.nodeType)for(c=b.split(da);
q<c.length;
q++)(d=c[q])&&(p=e.propFix[d]||d,j=Mb.test(d),j||e.attr(a,d,""),a.removeAttribute(Nb?d:p),j&&p in a&&(a[p]=!1))
},attrHooks:{
type:{
set:function(a,b){
if(Oc.test(a.nodeName)&&a.parentNode)e.error("type property can't be changed");

else if(!e.support.radioValue&&"radio"===b&&e.nodeName(a,"input")){
var p=a.value;
return a.setAttribute("type",b),p&&(a.value=p),b
}
}
},value:{
get:function(a,b){
return Z&&e.nodeName(a,"button")?Z.get(a,b):b in a?a.value:null
},set:function(a,b,p){
if(Z&&e.nodeName(a,"button"))return Z.set(a,b,p);
a.value=b
}
}
},propFix:{
tabindex:"tabIndex",readonly:"readOnly","for":"htmlFor","class":"className",maxlength:"maxLength",cellspacing:"cellSpacing",cellpadding:"cellPadding",rowspan:"rowSpan",colspan:"colSpan",usemap:"useMap",
frameborder:"frameBorder",contenteditable:"contentEditable"
},prop:function(a,m,p){
var c,d,j,q=a.nodeType;
if(a&&!(3===q||8===q||2===q))return j=1!==q||!e.isXMLDoc(a),j&&(m=e.propFix[m]||m,d=e.propHooks[m]),p!==b?d&&"set"in d&&(c=d.set(a,p,m))!==b?c:a[m]=p:d&&"get"in d&&null!==(c=d.get(a,m))?c:a[m]
},propHooks:{
tabIndex:{
get:function(a){
var m=a.getAttributeNode("tabindex");
return m&&m.specified?parseInt(m.value,10):Pc.test(a.nodeName)||Qc.test(a.nodeName)&&a.href?0:b
}
}
}
});
Jb={
get:function(a,m){
var p,
c=e.prop(a,m);
return!0===c||"boolean"!=typeof c&&(p=a.getAttributeNode(m))&&!1!==p.nodeValue?m.toLowerCase():b
},set:function(a,b,p){
var c;
return!1===b?e.removeAttr(a,p):(c=e.propFix[p]||p,c in a&&(a[c]=!0),a.setAttribute(p,p.toLowerCase())),p
}
};
Nb||(Kb={
name:!0,id:!0,coords:!0
},Z=e.valHooks.button={
get:function(a,m){
var p;
return p=a.getAttributeNode(m),p&&(Kb[m]?""!==p.value:p.specified)?p.value:b
},set:function(a,b,p){
var c=a.getAttributeNode(p);
return c||(c=B.createAttribute(p),a.setAttributeNode(c)),
c.value=b+""
}
},e.each(["width","height"],function(a,b){
e.attrHooks[b]=e.extend(e.attrHooks[b],{
set:function(a,g){
if(""===g)return a.setAttribute(b,"auto"),g
}
})
}),e.attrHooks.contenteditable={
get:Z.get,set:function(a,b,p){
""===b&&(b="false");
Z.set(a,b,p)
}
});
e.support.hrefNormalized||e.each(["href","src","width","height"],function(a,m){
e.attrHooks[m]=e.extend(e.attrHooks[m],{
get:function(a){
a=a.getAttribute(m,2);
return null===a?b:a
}
})
});
e.support.style||(e.attrHooks.style={
get:function(a){
return a.style.cssText.toLowerCase()||
b
},set:function(a,b){
return a.style.cssText=b+""
}
});
e.support.optSelected||(e.propHooks.selected=e.extend(e.propHooks.selected,{
get:function(a){
a=a.parentNode;
return a&&(a.selectedIndex,a.parentNode&&a.parentNode.selectedIndex),null
}
}));
e.support.enctype||(e.propFix.enctype="encoding");
e.support.checkOn||e.each(["radio","checkbox"],function(){
e.valHooks[this]={
get:function(a){
return null===a.getAttribute("value")?"on":a.value
}
}
});
e.each(["radio","checkbox"],function(){
e.valHooks[this]=e.extend(e.valHooks[this],
{
set:function(a,b){
if(e.isArray(b))return a.checked=0<=e.inArray(e(a).val(),b)
}
})
});
var cb=/^(?:textarea|input|select)$/i,Ob=/^([^\.]*|)(?:\.(.+)|)$/,Rc=/(?:^|\s)hover(\.\S+|)\b/,Sc=/^key/,Tc=/^(?:mouse|contextmenu)|click/,Pb=/^(?:focusinfocus|focusoutblur)$/,Qb=function(a){
return e.event.special.hover?a:a.replace(Rc,"mouseenter$1 mouseleave$1")
};
e.event={
add:function(a,m,c,d,j){
var x,q,f,n,r,l,s,u,t;
if(!(3===a.nodeType||8===a.nodeType||!m||!c||!(x=e._data(a)))){
c.handler&&(s=c,c=s.handler,j=s.selector);

c.guid||(c.guid=e.guid++);
(f=x.events)||(x.events=f={

});
(q=x.handle)||(x.handle=q=function(a){
return"undefined"!=typeof e&&(!a||e.event.triggered!==a.type)?e.event.dispatch.apply(q.elem,arguments):b
},q.elem=a);
m=e.trim(Qb(m)).split(" ");
for(x=0;
x<m.length;
x++){
n=Ob.exec(m[x])||[];
r=n[1];
l=(n[2]||"").split(".").sort();
t=e.event.special[r]||{

};
r=(j?t.delegateType:t.bindType)||r;
t=e.event.special[r]||{

};
n=e.extend({
type:r,origType:n[1],data:d,handler:c,guid:c.guid,selector:j,needsContext:j&&e.expr.match.needsContext.test(j),
namespace:l.join(".")
},s);
u=f[r];
if(!u&&(u=f[r]=[],u.delegateCount=0,!t.setup||!1===t.setup.call(a,d,l,q)))a.addEventListener?a.addEventListener(r,q,!1):a.attachEvent&&a.attachEvent("on"+r,q);
t.add&&(t.add.call(a,n),n.handler.guid||(n.handler.guid=c.guid));
j?u.splice(u.delegateCount++,0,n):u.push(n);
e.event.global[r]=!0
}a=null
}
},global:{

},remove:function(a,b,c,d,j){
var x,q,f,n,r,l,s,u,t,v,z=e.hasData(a)&&e._data(a);
if(z&&(s=z.events)){
b=e.trim(Qb(b||"")).split(" ");
for(x=0;
x<b.length;
x++)if(q=Ob.exec(b[x])||
[],f=n=q[1],q=q[2],f){
u=e.event.special[f]||{

};
f=(d?u.delegateType:u.bindType)||f;
t=s[f]||[];
r=t.length;
q=q?RegExp("(^|\\.)"+q.split(".").sort().join("\\.(?:.*\\.|)")+"(\\.|$)"):null;
for(l=0;
l<t.length;
l++)v=t[l],(j||n===v.origType)&&(!c||c.guid===v.guid)&&(!q||q.test(v.namespace))&&(!d||d===v.selector||"**"===d&&v.selector)&&(t.splice(l--,1),v.selector&&t.delegateCount--,u.remove&&u.remove.call(a,v));
0===t.length&&r!==t.length&&((!u.teardown||!1===u.teardown.call(a,q,z.handle))&&e.removeEvent(a,
f,z.handle),delete s[f])
}else for(f in s)e.event.remove(a,f+b[x],c,d,!0);
e.isEmptyObject(s)&&(delete z.handle,e.removeData(a,"events",!0))
}
},customEvent:{
getData:!0,setData:!0,changeData:!0
},trigger:function(g,m,c,d){
if(!c||3!==c.nodeType&&8!==c.nodeType){
var j,x,q,f,n,r,l,s=g.type||g;
f=[];
if(!Pb.test(s+e.event.triggered)&&(0<=s.indexOf("!")&&(s=s.slice(0,-1),j=!0),0<=s.indexOf(".")&&(f=s.split("."),s=f.shift(),f.sort()),c&&!e.event.customEvent[s]||e.event.global[s]))if(g="object"==typeof g?g[e.expando]?
g:new e.Event(s,g):new e.Event(s),g.type=s,g.isTrigger=!0,g.exclusive=j,g.namespace=f.join("."),g.namespace_re=g.namespace?RegExp("(^|\\.)"+f.join("\\.(?:.*\\.|)")+"(\\.|$)"):null,f=0>s.indexOf(":")?"on"+s:"",c){
if(g.result=b,g.target||(g.target=c),m=null!=m?e.makeArray(m):[],m.unshift(g),n=e.event.special[s]||{

},!(n.trigger&&!1===n.trigger.apply(c,m))){
l=[[c,n.bindType||s]];
if(!d&&!n.noBubble&&!e.isWindow(c)){
x=n.delegateType||s;
j=Pb.test(x+s)?c:c.parentNode;
for(q=c;
j;
j=j.parentNode)l.push([j,x]),
q=j;
q===(c.ownerDocument||B)&&l.push([q.defaultView||q.parentWindow||a,x])
}for(x=0;
x<l.length&&!g.isPropagationStopped();
x++)j=l[x][0],g.type=l[x][1],(r=(e._data(j,"events")||{

})[g.type]&&e._data(j,"handle"))&&r.apply(j,m),(r=f&&j[f])&&e.acceptData(j)&&r.apply&&!1===r.apply(j,m)&&g.preventDefault();
return g.type=s,!d&&!g.isDefaultPrevented()&&(!n._default||!1===n._default.apply(c.ownerDocument,m))&&("click"!==s||!e.nodeName(c,"a"))&&e.acceptData(c)&&f&&c[s]&&("focus"!==s&&"blur"!==s||0!==g.target.offsetWidth)&&
!e.isWindow(c)&&(q=c[f],q&&(c[f]=null),e.event.triggered=s,c[s](),e.event.triggered=b,q&&(c[f]=q)),g.result
}
}else for(x in c=e.cache,c)c[x].events&&c[x].events[s]&&e.event.trigger(g,m,c[x].handle.elem,!0)
}
},dispatch:function(g){
g=e.event.fix(g||a.event);
var m,c,d,j,f,q,n=(e._data(this,"events")||{

})[g.type]||[],r=n.delegateCount,l=Y.call(arguments),s=!g.exclusive&&!g.namespace,u=e.event.special[g.type]||{

},t=[];
l[0]=g;
g.delegateTarget=this;
if(!(u.preDispatch&&!1===u.preDispatch.call(this,g))){
if(r&&
(!g.button||"click"!==g.type))for(c=g.target;
c!=this;
c=c.parentNode||this)if(!0!==c.disabled||"click"!==g.type){
j={

};
f=[];
for(m=0;
m<r;
m++)d=n[m],q=d.selector,j[q]===b&&(j[q]=d.needsContext?0<=e(q,this).index(c):e.find(q,this,null,[c]).length),j[q]&&f.push(d);
f.length&&t.push({
elem:c,matches:f
})
}n.length>r&&t.push({
elem:this,matches:n.slice(r)
});
for(m=0;
m<t.length&&!g.isPropagationStopped();
m++){
j=t[m];
g.currentTarget=j.elem;
for(c=0;
c<j.matches.length&&!g.isImmediatePropagationStopped();
c++)if(d=j.matches[c],
s||!g.namespace&&!d.namespace||g.namespace_re&&g.namespace_re.test(d.namespace))g.data=d.data,g.handleObj=d,d=((e.event.special[d.origType]||{

}).handle||d.handler).apply(j.elem,l),d!==b&&(g.result=d,!1===d&&(g.preventDefault(),g.stopPropagation()))
}return u.postDispatch&&u.postDispatch.call(this,g),g.result
}
},props:"attrChange attrName relatedNode srcElement altKey bubbles cancelable ctrlKey currentTarget eventPhase metaKey relatedTarget shiftKey target timeStamp view which".split(" "),fixHooks:{

},
keyHooks:{
props:["char","charCode","key","keyCode"],filter:function(a,b){
return null==a.which&&(a.which=null!=b.charCode?b.charCode:b.keyCode),a
}
},mouseHooks:{
props:"button buttons clientX clientY fromElement offsetX offsetY pageX pageY screenX screenY toElement".split(" "),filter:function(a,m){
var c,e,d,j=m.button,q=m.fromElement;
return null==a.pageX&&null!=m.clientX&&(c=a.target.ownerDocument||B,e=c.documentElement,d=c.body,a.pageX=m.clientX+(e&&e.scrollLeft||d&&d.scrollLeft||0)-(e&&e.clientLeft||
d&&d.clientLeft||0),a.pageY=m.clientY+(e&&e.scrollTop||d&&d.scrollTop||0)-(e&&e.clientTop||d&&d.clientTop||0)),!a.relatedTarget&&q&&(a.relatedTarget=q===a.target?m.toElement:q),!a.which&&j!==b&&(a.which=j&1?1:j&2?3:j&4?2:0),a
}
},fix:function(a){
if(a[e.expando])return a;
var b,c,d=a,j=e.event.fixHooks[a.type]||{

},f=j.props?this.props.concat(j.props):this.props;
a=e.Event(d);
for(b=f.length;
b;
)c=f[--b],a[c]=d[c];
return a.target||(a.target=d.srcElement||B),3===a.target.nodeType&&(a.target=a.target.parentNode),
a.metaKey=!!a.metaKey,j.filter?j.filter(a,d):a
},special:{
load:{
noBubble:!0
},focus:{
delegateType:"focusin"
},blur:{
delegateType:"focusout"
},beforeunload:{
setup:function(a,b,c){
e.isWindow(this)&&(this.onbeforeunload=c)
},teardown:function(a,b){
this.onbeforeunload===b&&(this.onbeforeunload=null)
}
}
},simulate:function(a,b,c,d){
a=e.extend(new e.Event,c,{
type:a,isSimulated:!0,originalEvent:{

}
});
d?e.event.trigger(a,null,b):e.event.dispatch.call(b,a);
a.isDefaultPrevented()&&c.preventDefault()
}
};
e.event.handle=
e.event.dispatch;
e.removeEvent=B.removeEventListener?function(a,b,c){
a.removeEventListener&&a.removeEventListener(b,c,!1)
}:function(a,b,c){
b="on"+b;
a.detachEvent&&("undefined"==typeof a[b]&&(a[b]=null),a.detachEvent(b,c))
};
e.Event=function(a,b){
if(this instanceof e.Event)a&&a.type?(this.originalEvent=a,this.type=a.type,this.isDefaultPrevented=a.defaultPrevented||!1===a.returnValue||a.getPreventDefault&&a.getPreventDefault()?l:f):this.type=a,b&&e.extend(this,b),this.timeStamp=a&&a.timeStamp||e.now(),
this[e.expando]=!0;
else return new e.Event(a,b)
};
e.Event.prototype={
preventDefault:function(){
this.isDefaultPrevented=l;
var a=this.originalEvent;
a&&(a.preventDefault?a.preventDefault():a.returnValue=!1)
},stopPropagation:function(){
this.isPropagationStopped=l;
var a=this.originalEvent;
a&&(a.stopPropagation&&a.stopPropagation(),a.cancelBubble=!0)
},stopImmediatePropagation:function(){
this.isImmediatePropagationStopped=l;
this.stopPropagation()
},isDefaultPrevented:f,isPropagationStopped:f,isImmediatePropagationStopped:f
};

e.each({
mouseenter:"mouseover",mouseleave:"mouseout"
},function(a,b){
e.event.special[a]={
delegateType:b,bindType:b,handle:function(a){
var g,c=a.relatedTarget,d=a.handleObj;
if(!c||c!==this&&!e.contains(this,c))a.type=d.origType,g=d.handler.apply(this,arguments),a.type=b;
return g
}
}
});
e.support.submitBubbles||(e.event.special.submit={
setup:function(){
if(e.nodeName(this,"form"))return!1;
e.event.add(this,"click._submit keypress._submit",function(a){
a=a.target;
(a=e.nodeName(a,"input")||e.nodeName(a,"button")?
a.form:b)&&!e._data(a,"_submit_attached")&&(e.event.add(a,"submit._submit",function(a){
a._submit_bubble=!0
}),e._data(a,"_submit_attached",!0))
})
},postDispatch:function(a){
a._submit_bubble&&(delete a._submit_bubble,this.parentNode&&!a.isTrigger&&e.event.simulate("submit",this.parentNode,a,!0))
},teardown:function(){
if(e.nodeName(this,"form"))return!1;
e.event.remove(this,"._submit")
}
});
e.support.changeBubbles||(e.event.special.change={
setup:function(){
if(cb.test(this.nodeName)){
if("checkbox"===this.type||
"radio"===this.type)e.event.add(this,"propertychange._change",function(a){
"checked"===a.originalEvent.propertyName&&(this._just_changed=!0)
}),e.event.add(this,"click._change",function(a){
this._just_changed&&!a.isTrigger&&(this._just_changed=!1);
e.event.simulate("change",this,a,!0)
});
return!1
}e.event.add(this,"beforeactivate._change",function(a){
a=a.target;
cb.test(a.nodeName)&&!e._data(a,"_change_attached")&&(e.event.add(a,"change._change",function(a){
this.parentNode&&!a.isSimulated&&!a.isTrigger&&
e.event.simulate("change",this.parentNode,a,!0)
}),e._data(a,"_change_attached",!0))
})
},handle:function(a){
var b=a.target;
if(this!==b||a.isSimulated||a.isTrigger||"radio"!==b.type&&"checkbox"!==b.type)return a.handleObj.handler.apply(this,arguments)
},teardown:function(){
return e.event.remove(this,"._change"),!cb.test(this.nodeName)
}
});
e.support.focusinBubbles||e.each({
focus:"focusin",blur:"focusout"
},function(a,b){
var c=0,d=function(a){
e.event.simulate(b,a.target,e.event.fix(a),!0)
};
e.event.special[b]=
{
setup:function(){
0===c++&&B.addEventListener(a,d,!0)
},teardown:function(){
0===--c&&B.removeEventListener(a,d,!0)
}
}
});
e.fn.extend({
on:function(a,m,c,d,j){
var x,q;
if("object"==typeof a){
"string"!=typeof m&&(c=c||m,m=b);
for(q in a)this.on(q,m,c,a[q],j);
return this
}null==c&&null==d?(d=m,c=m=b):null==d&&("string"==typeof m?(d=c,c=b):(d=c,c=m,m=b));
if(!1===d)d=f;
else if(!d)return this;
return 1===j&&(x=d,d=function(a){
return e().off(a),x.apply(this,arguments)
},d.guid=x.guid||(x.guid=e.guid++)),this.each(function(){
e.event.add(this,
a,d,c,m)
})
},one:function(a,b,c,e){
return this.on(a,b,c,e,1)
},off:function(a,c,p){
var d,j;
if(a&&a.preventDefault&&a.handleObj)return d=a.handleObj,e(a.delegateTarget).off(d.namespace?d.origType+"."+d.namespace:d.origType,d.selector,d.handler),this;
if("object"==typeof a){
for(j in a)this.off(j,c,a[j]);
return this
}if(!1===c||"function"==typeof c)p=c,c=b;
return!1===p&&(p=f),this.each(function(){
e.event.remove(this,a,p,c)
})
},bind:function(a,b,c){
return this.on(a,null,b,c)
},unbind:function(a,b){
return this.off(a,
null,b)
},live:function(a,b,c){
return e(this.context).on(a,this.selector,b,c),this
},die:function(a,b){
return e(this.context).off(a,this.selector||"**",b),this
},delegate:function(a,b,c,e){
return this.on(b,a,c,e)
},undelegate:function(a,b,c){
return 1===arguments.length?this.off(a,"**"):this.off(b,a||"**",c)
},trigger:function(a,b){
return this.each(function(){
e.event.trigger(a,b,this)
})
},triggerHandler:function(a,b){
if(this[0])return e.event.trigger(a,b,this[0],!0)
},toggle:function(a){
var b=arguments,c=
a.guid||e.guid++,d=0,j=function(c){
var p=(e._data(this,"lastToggle"+a.guid)||0)%d;
return e._data(this,"lastToggle"+a.guid,p+1),c.preventDefault(),b[p].apply(this,arguments)||!1
};
for(j.guid=c;
d<b.length;
)b[d++].guid=c;
return this.click(j)
},hover:function(a,b){
return this.mouseenter(a).mouseleave(b||a)
}
});
e.each("blur focus focusin focusout load resize scroll unload click dblclick mousedown mouseup mousemove mouseover mouseout mouseenter mouseleave change select submit keydown keypress keyup error contextmenu".split(" "),
function(a,b){
e.fn[b]=function(a,g){
return null==g&&(g=a,a=null),0<arguments.length?this.on(b,null,a,g):this.trigger(b)
};
Sc.test(b)&&(e.event.fixHooks[b]=e.event.keyHooks);
Tc.test(b)&&(e.event.fixHooks[b]=e.event.mouseHooks)
});
var Uc=a,D=function(a,b,c,e){
c=c||[];
b=b||V;
var d,j,q,f,n=b.nodeType;
if(!a||"string"!=typeof a)return c;
if(1!==n&&9!==n)return[];
q=Ja(b);
if(!q&&!e&&(d=Vc.exec(a)))if(f=d[1])if(9===n){
j=b.getElementById(f);
if(!j||!j.parentNode)return c;
if(j.id===f)return c.push(j),c
}else{
if(b.ownerDocument&&
(j=b.ownerDocument.getElementById(f))&&Rb(b,j)&&j.id===f)return c.push(j),c
}else{
if(d[2])return ma.apply(c,na.call(b.getElementsByTagName(a),0)),c;
if((f=d[3])&&Sb&&b.getElementsByClassName)return ma.apply(c,na.call(b.getElementsByClassName(f),0)),c
}return db(a.replace(Ka,"$1"),b,c,e,q)
},ua=function(a){
return function(b){
return"input"===b.nodeName.toLowerCase()&&b.type===a
}
},Tb=function(a){
return function(b){
var c=b.nodeName.toLowerCase();
return("input"===c||"button"===c)&&b.type===a
}
},ga=function(a){
return W(function(b){
return b=
+b,W(function(c,e){
for(var d,j=a([],c.length,b),q=j.length;
q--;
)c[d=j[q]]&&(c[d]=!(e[d]=c[d]))
})
})
},La=function(a,b,c){
if(a===b)return c;
for(a=a.nextSibling;
a;
){
if(a===b)return-1;
a=a.nextSibling
}return 1
},Na=function(a,b){
var c,e,d,j,q,f,n;
if(q=Ub[G][a])return b?0:q.slice(0);
q=a;
f=[];
for(n=J.preFilter;
q;
){
if(!c||(e=Wc.exec(q)))e&&(q=q.slice(e[0].length)),f.push(d=[]);
c=!1;
if(e=Xc.exec(q))d.push(c=new Vb(e.shift())),q=q.slice(c.length),c.type=e[0].replace(Ka," ");
for(j in J.filter)(e=Ma[j].exec(q))&&
(!n[j]||(e=n[j](e,V,!0)))&&(d.push(c=new Vb(e.shift())),q=q.slice(c.length),c.type=j,c.matches=e);
if(!c)break
}return b?q.length:q?D.error(a):Ub(a,f).slice(0)
},fb=function(a,b,c){
var e=b.dir,d=c&&"parentNode"===b.dir,j=Yc++;
return b.first?function(b,c,m){
for(;
b=b[e];
)if(d||1===b.nodeType)return a(b,c,m)
}:function(b,c,m){
if(m)for(;
b=b[e];
){
if((d||1===b.nodeType)&&a(b,c,m))return b
}else for(var p,f=va+" "+j+" ",n=f+eb;
b=b[e];
)if(d||1===b.nodeType){
if((p=b[G])===n)return b.sizset;
if("string"==typeof p&&
0===p.indexOf(f)){
if(b.sizset)return b
}else{
b[G]=n;
if(a(b,c,m))return b.sizset=!0,b;
b.sizset=!1
}
}
}
},gb=function(a){
return 1<a.length?function(b,c,e){
for(var d=a.length;
d--;
)if(!a[d](b,c,e))return!1;
return!0
}:a[0]
},Oa=function(a,b,c,e,d){
for(var j,q=[],f=0,n=a.length,r=null!=b;
f<n;
f++)if(j=a[f])if(!c||c(j,e,d))q.push(j),r&&b.push(f);
return q
},hb=function(a,b,c,e,d,j){
return e&&!e[G]&&(e=hb(e)),d&&!d[G]&&(d=hb(d,j)),W(function(j,f,n,x){
if(!j||!d){
var r,l,s=[],u=[],t=f.length;
if(!(l=j)){
l=b||"*";
var v=
n.nodeType?[n]:n,z=[];
r=0;
for(var y=v.length;
r<y;
r++)D(l,v[r],z,j);
l=z
}v=a&&(j||!b)?Oa(l,s,a,n,x):l;
z=c?d||(j?a:t||e)?[]:f:v;
c&&c(v,z,n,x);
if(e){
l=Oa(z,u);
e(l,[],n,x);
for(n=l.length;
n--;
)if(r=l[n])z[u[n]]=!(v[u[n]]=r)
}if(j)for(n=a&&z.length;
n--;
){
if(r=z[n])j[s[n]]=!(f[s[n]]=r)
}else z=Oa(z===f?z.splice(t,z.length):z),d?d(null,f,z,x):ma.apply(f,z)
}
})
},ib=function(a){
var b,c,e,d=a.length,j=J.relative[a[0].type];
c=j||J.relative[" "];
for(var q=j?1:0,f=fb(function(a){
return a===b
},c,!0),n=fb(function(a){
return-1<
Wb.call(b,a)
},c,!0),r=[function(a,g,c){
return!j&&(c||g!==Pa)||((b=g).nodeType?f(a,g,c):n(a,g,c))
}];
q<d;
q++)if(c=J.relative[a[q].type])r=[fb(gb(r),c)];
else{
c=J.filter[a[q].type].apply(null,a[q].matches);
if(c[G]){
for(e=++q;
e<d&&!J.relative[a[e].type];
e++);
return hb(1<q&&gb(r),1<q&&a.slice(0,q-1).join("").replace(Ka,"$1"),c,q<e&&ib(a.slice(q,e)),e<d&&ib(a=a.slice(e)),e<d&&a.join(""))
}r.push(c)
}return gb(r)
},db=function(a,b,c,e,d){
var j,q,f,n,r=Na(a);
if(!e&&1===r.length){
q=r[0]=r[0].slice(0);
if(2<q.length&&
"ID"===(f=q[0]).type&&9===b.nodeType&&!d&&J.relative[q[1].type]){
b=J.find.ID(f.matches[0].replace(ha,""),b,d)[0];
if(!b)return c;
a=a.slice(q.shift().length)
}for(j=Ma.POS.test(a)?-1:q.length-1;
0<=j;
j--){
f=q[j];
if(J.relative[n=f.type])break;
if(n=J.find[n])if(e=n(f.matches[0].replace(ha,""),jb.test(q[0].type)&&b.parentNode||b,d)){
q.splice(j,1);
a=e.length&&q.join("");
if(!a)return ma.apply(c,na.call(e,0)),c;
break
}
}
}return kb(a,r)(e,b,d,c,jb.test(a)),c
},Xb=function(){

},eb,lb,J,Qa,Ja,Rb,kb,mb,wa,Pa,Yb=!0,
G=("sizcache"+Math.random()).replace(".",""),Vb=String,V=Uc.document,U=V.documentElement,va=0,Yc=0,Zc=[].pop,ma=[].push,na=[].slice,Wb=[].indexOf||function(a){
for(var b=0,c=this.length;
b<c;
b++)if(this[b]===a)return b;
return-1
},W=function(a,b){
return a[G]=null==b||b,a
},nb=function(){
var a={

},b=[];
return W(function(c,e){
return b.push(c)>J.cacheLength&&delete a[b.shift()],a[c]=e
},a)
},Zb=nb(),Ub=nb(),$b=nb(),ac="\\[[\\x20\\t\\r\\n\\f]*((?:\\\\.|[-\\w]|[^\\x00-\\xa0])+)[\\x20\\t\\r\\n\\f]*(?:([*^$|!~]?=)[\\x20\\t\\r\\n\\f]*(?:(['\"])((?:\\\\.|[^\\\\])*?)\\3|("+
"(?:\\\\.|[-\\w]|[^\\x00-\\xa0])+".replace("w","w#")+")|)|)[\\x20\\t\\r\\n\\f]*\\]",ob=":((?:\\\\.|[-\\w]|[^\\x00-\\xa0])+)(?:\\((?:(['\"])((?:\\\\.|[^\\\\])*?)\\2|([^()[\\]]*|(?:(?:"+ac+")|[^:]|\\\\.)*|.*))\\)|)",Ka=/^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,Wc=/^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,Xc=/^[\x20\t\r\n\f]*([\x20\t\r\n\f>+~])[\x20\t\r\n\f]*/,$c=RegExp(ob),Vc=/^(?:#([\w\-]+)|(\w+)|\.([\w\-]+))$/,jb=/[\x20\t\r\n\f]*[+~]/,ad=/h\d/i,bd=/input|select|textarea|button/i,ha=/\\(?!\\)/g,
Ma={
ID:/^#((?:\\.|[-\w]|[^\x00-\xa0])+)/,CLASS:/^\.((?:\\.|[-\w]|[^\x00-\xa0])+)/,NAME:/^\[name=['"]?((?:\\.|[-\w]|[^\x00-\xa0])+)['"]?\]/,TAG:RegExp("^("+"(?:\\\\.|[-\\w]|[^\\x00-\\xa0])+".replace("w","w*")+")"),ATTR:RegExp("^"+ac),PSEUDO:RegExp("^"+ob),POS:/:(even|odd|eq|gt|lt|nth|first|last)(?:\([\x20\t\r\n\f]*((?:-\d)?\d*)[\x20\t\r\n\f]*\)|)(?=[^-]|$)/i,CHILD:RegExp("^:(only|nth|first|last)-child(?:\\([\\x20\\t\\r\\n\\f]*(even|odd|(([+-]|)(\\d*)n|)[\\x20\\t\\r\\n\\f]*(?:([+-]|)[\\x20\\t\\r\\n\\f]*(\\d+)|))[\\x20\\t\\r\\n\\f]*\\)|)",
"i"),needsContext:RegExp("^[\\x20\\t\\r\\n\\f]*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\\([\\x20\\t\\r\\n\\f]*((?:-\\d)?\\d*)[\\x20\\t\\r\\n\\f]*\\)|)(?=[^-]|$)","i")
},aa=function(a){
var b=V.createElement("div");
try{
return a(b)
}catch(c){
return!1
}finally{

}
},cd=aa(function(a){
return a.appendChild(V.createComment("")),!a.getElementsByTagName("*").length
}),dd=aa(function(a){
return a.innerHTML="<a href='#'></a>",a.firstChild&&"undefined"!==typeof a.firstChild.getAttribute&&"#"===a.firstChild.getAttribute("href")
}),
ed=aa(function(a){
a.innerHTML="<select></select>";
a=typeof a.lastChild.getAttribute("multiple");
return"boolean"!==a&&"string"!==a
}),Sb=aa(function(a){
return a.innerHTML="<div class='hidden e'></div><div class='hidden'></div>",!a.getElementsByClassName||!a.getElementsByClassName("e").length?!1:(a.lastChild.className="e",2===a.getElementsByClassName("e").length)
}),fd=aa(function(a){
a.id=G+0;
a.innerHTML="<a name='"+G+"'></a><div name='"+G+"'></div>";
U.insertBefore(a,U.firstChild);
var b=V.getElementsByName&&
V.getElementsByName(G).length===2+V.getElementsByName(G+0).length;
return lb=!V.getElementById(G),U.removeChild(a),b
});
try{
na.call(U.childNodes,0)[0].nodeType
}catch(Pd){
na=function(a){
for(var b,c=[];
b=this[a];
a++)c.push(b);
return c
}
}D.matches=function(a,b){
return D(a,null,null,b)
};
D.matchesSelector=function(a,b){
return 0<D(b,null,null,[a]).length
};
Qa=D.getText=function(a){
var b,c="",e=0;
if(b=a.nodeType)if(1===b||9===b||11===b){
if("string"==typeof a.textContent)return a.textContent;
for(a=a.firstChild;
a;
a=
a.nextSibling)c+=Qa(a)
}else{
if(3===b||4===b)return a.nodeValue
}else for(;
b=a[e];
e++)c+=Qa(b);
return c
};
Ja=D.isXML=function(a){
return(a=a&&(a.ownerDocument||a).documentElement)?"HTML"!==a.nodeName:!1
};
Rb=D.contains=U.contains?function(a,b){
var c=9===a.nodeType?a.documentElement:a,e=b&&b.parentNode;
return a===e||!(!e||!(1===e.nodeType&&c.contains&&c.contains(e)))
}:U.compareDocumentPosition?function(a,b){
return b&&!!(a.compareDocumentPosition(b)&16)
}:function(a,b){
for(;
b=b.parentNode;
)if(b===a)return!0;

return!1
};
D.attr=function(a,b){
var c,e=Ja(a);
return e||(b=b.toLowerCase()),(c=J.attrHandle[b])?c(a):e||ed?a.getAttribute(b):(c=a.getAttributeNode(b),c?"boolean"==typeof a[b]?a[b]?b:null:c.specified?c.value:null:null)
};
J=D.selectors={
cacheLength:50,createPseudo:W,match:Ma,attrHandle:dd?{

}:{
href:function(a){
return a.getAttribute("href",2)
},type:function(a){
return a.getAttribute("type")
}
},find:{
ID:lb?function(a,b,c){
if("undefined"!==typeof b.getElementById&&!c)return(a=b.getElementById(a))&&a.parentNode?
[a]:[]
}:function(a,b,c){
if("undefined"!==typeof b.getElementById&&!c)return(b=b.getElementById(a))?b.id===a||"undefined"!==typeof b.getAttributeNode&&b.getAttributeNode("id").value===a?[b]:void 0:[]
},TAG:cd?function(a,b){
if("undefined"!==typeof b.getElementsByTagName)return b.getElementsByTagName(a)
}:function(a,b){
var c=b.getElementsByTagName(a);
if("*"===a){
for(var e,d=[],j=0;
e=c[j];
j++)1===e.nodeType&&d.push(e);
return d
}return c
},NAME:fd&&function(a,b){
if("undefined"!==typeof b.getElementsByName)return b.getElementsByName(name)
},
CLASS:Sb&&function(a,b,c){
if("undefined"!==typeof b.getElementsByClassName&&!c)return b.getElementsByClassName(a)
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
ATTR:function(a){
return a[1]=a[1].replace(ha,""),a[3]=(a[4]||a[5]||"").replace(ha,""),"~="===a[2]&&(a[3]=" "+a[3]+" "),a.slice(0,4)
},CHILD:function(a){
return a[1]=a[1].toLowerCase(),"nth"===a[1]?(a[2]||D.error(a[0]),a[3]=+(a[3]?a[4]+(a[5]||1):
2*("even"===a[2]||"odd"===a[2])),a[4]=+(a[6]+a[7]||"odd"===a[2])):a[2]&&D.error(a[0]),a
},PSEUDO:function(a){
var b,c;
if(Ma.CHILD.test(a[0]))return null;
if(a[3])a[2]=a[3];
else if(b=a[4])$c.test(b)&&(c=Na(b,!0))&&(c=b.indexOf(")",b.length-c)-b.length)&&(b=b.slice(0,c),a[0]=a[0].slice(0,c)),a[2]=b;
return a.slice(0,3)
}
},filter:{
ID:lb?function(a){
return a=a.replace(ha,""),function(b){
return b.getAttribute("id")===a
}
}:function(a){
return a=a.replace(ha,""),function(b){
return(b="undefined"!==typeof b.getAttributeNode&&
b.getAttributeNode("id"))&&b.value===a
}
},TAG:function(a){
return"*"===a?function(){
return!0
}:(a=a.replace(ha,"").toLowerCase(),function(b){
return b.nodeName&&b.nodeName.toLowerCase()===a
})
},CLASS:function(a){
var b=Zb[G][a];
return b||(b=Zb(a,RegExp("(^|[\\x20\\t\\r\\n\\f])"+a+"([\\x20\\t\\r\\n\\f]|$)"))),function(a){
return b.test(a.className||"undefined"!==typeof a.getAttribute&&a.getAttribute("class")||"")
}
},ATTR:function(a,b,c){
return function(e){
e=D.attr(e,a);
return null==e?"!="===b:b?(e+="","="===
b?e===c:"!="===b?e!==c:"^="===b?c&&0===e.indexOf(c):"*="===b?c&&-1<e.indexOf(c):"$="===b?c&&e.substr(e.length-c.length)===c:"~="===b?-1<(" "+e+" ").indexOf(c):"|="===b?e===c||e.substr(0,c.length+1)===c+"-":!1):!0
}
},CHILD:function(a,b,c,e){
return"nth"===a?function(a){
var b,g;
b=a.parentNode;
if(1===c&&0===e)return!0;
if(b){
g=0;
for(b=b.firstChild;
b&&!(1===b.nodeType&&(g++,a===b));
b=b.nextSibling);

}return g-=e,g===c||0===g%c&&0<=g/c
}:function(b){
var c=b;
switch(a){
case "only":case "first":for(;
c=c.previousSibling;
)if(1===
c.nodeType)return!1;
if("first"===a)return!0;
c=b;
case "last":for(;
c=c.nextSibling;
)if(1===c.nodeType)return!1;
return!0
}
}
},PSEUDO:function(a,b){
var c,e=J.pseudos[a]||J.setFilters[a.toLowerCase()]||D.error("unsupported pseudo: "+a);
return e[G]?e(b):1<e.length?(c=[a,a,"",b],J.setFilters.hasOwnProperty(a.toLowerCase())?W(function(a,g){
for(var c,d=e(a,b),p=d.length;
p--;
)c=Wb.call(a,d[p]),a[c]=!(g[c]=d[p])
}):function(a){
return e(a,0,c)
}):e
}
},pseudos:{
not:W(function(a){
var b=[],c=[],e=kb(a.replace(Ka,"$1"));

return e[G]?W(function(a,b,c,g){
g=e(a,null,g,[]);
for(var m=a.length;
m--;
)if(c=g[m])a[m]=!(b[m]=c)
}):function(a,g,d){
return b[0]=a,e(b,null,d,c),!c.pop()
}
}),has:W(function(a){
return function(b){
return 0<D(a,b).length
}
}),contains:W(function(a){
return function(b){
return-1<(b.textContent||b.innerText||Qa(b)).indexOf(a)
}
}),enabled:function(a){
return!1===a.disabled
},disabled:function(a){
return!0===a.disabled
},checked:function(a){
var b=a.nodeName.toLowerCase();
return"input"===b&&!!a.checked||"option"===
b&&!!a.selected
},selected:function(a){
return a.parentNode&&a.parentNode.selectedIndex,!0===a.selected
},parent:function(a){
return!J.pseudos.empty(a)
},empty:function(a){
var b;
for(a=a.firstChild;
a;
){
if("@"<a.nodeName||3===(b=a.nodeType)||4===b)return!1;
a=a.nextSibling
}return!0
},header:function(a){
return ad.test(a.nodeName)
},text:function(a){
var b,c;
return"input"===a.nodeName.toLowerCase()&&"text"===(b=a.type)&&(null==(c=a.getAttribute("type"))||c.toLowerCase()===b)
},radio:ua("radio"),checkbox:ua("checkbox"),
file:ua("file"),password:ua("password"),image:ua("image"),submit:Tb("submit"),reset:Tb("reset"),button:function(a){
var b=a.nodeName.toLowerCase();
return"input"===b&&"button"===a.type||"button"===b
},input:function(a){
return bd.test(a.nodeName)
},focus:function(a){
var b=a.ownerDocument;
return a===b.activeElement&&(!b.hasFocus||b.hasFocus())&&(!!a.type||!!a.href)
},active:function(a){
return a===a.ownerDocument.activeElement
},first:ga(function(){
return[0]
}),last:ga(function(a,b){
return[b-1]
}),eq:ga(function(a,
b,c){
return[0>c?c+b:c]
}),even:ga(function(a,b){
for(var c=0;
c<b;
c+=2)a.push(c);
return a
}),odd:ga(function(a,b){
for(var c=1;
c<b;
c+=2)a.push(c);
return a
}),lt:ga(function(a,b,c){
for(b=0>c?c+b:c;
0<=--b;
)a.push(b);
return a
}),gt:ga(function(a,b,c){
for(c=0>c?c+b:c;
++c<b;
)a.push(c);
return a
})
}
};
mb=U.compareDocumentPosition?function(a,b){
return a===b?(wa=!0,0):(!a.compareDocumentPosition||!b.compareDocumentPosition?a.compareDocumentPosition:a.compareDocumentPosition(b)&4)?-1:1
}:function(a,b){
if(a===b)return wa=
!0,0;
if(a.sourceIndex&&b.sourceIndex)return a.sourceIndex-b.sourceIndex;
var c,e,d=[],j=[];
c=a.parentNode;
e=b.parentNode;
var f=c;
if(c===e)return La(a,b);
if(!c)return-1;
if(!e)return 1;
for(;
f;
)d.unshift(f),f=f.parentNode;
for(f=e;
f;
)j.unshift(f),f=f.parentNode;
c=d.length;
e=j.length;
for(f=0;
f<c&&f<e;
f++)if(d[f]!==j[f])return La(d[f],j[f]);
return f===c?La(a,j[f],-1):La(d[f],b,1)
};
[0,0].sort(mb);
Yb=!wa;
D.uniqueSort=function(a){
var b,c=1;
wa=Yb;
a.sort(mb);
if(wa)for(;
b=a[c];
c++)b===a[c-1]&&a.splice(c--,1);

return a
};
D.error=function(a){
throw Error("Syntax error, unrecognized expression: "+a);

};
kb=D.compile=function(a,b){
var c,e=[],d=[],j=$b[G][a];
if(!j){
b||(b=Na(a));
for(c=b.length;
c--;
)j=ib(b[c]),j[G]?e.push(j):d.push(j);
var f=0<e.length,n=0<d.length,r=function(a,b,c,g,m){
var j,p,x=[],l=0,s="0",u=a&&[],t=null!=m,v=Pa,z=a||n&&J.find.TAG("*",m&&b.parentNode||b),y=va+=null==v?1:Math.E;
for(t&&(Pa=b!==V&&b,eb=r.el);
null!=(m=z[s]);
s++){
if(n&&m){
for(j=0;
p=d[j];
j++)if(p(m,b,c)){
g.push(m);
break
}t&&(va=y,eb=
++r.el)
}f&&((m=!p&&m)&&l--,a&&u.push(m))
}l+=s;
if(f&&s!==l){
for(j=0;
p=e[j];
j++)p(u,x,b,c);
if(a){
if(0<l)for(;
s--;
)!u[s]&&!x[s]&&(x[s]=Zc.call(g));
x=Oa(x)
}ma.apply(g,x);
t&&!a&&0<x.length&&1<l+e.length&&D.uniqueSort(g)
}return t&&(va=y,Pa=v),u
};
c=(r.el=0,f?W(r):r);
j=$b(a,c)
}return j
};
if(V.querySelectorAll){
var bc,gd=db,hd=/'|\\/g,id=/\=[\x20\t\r\n\f]*([^'"\]]*)[\x20\t\r\n\f]*\]/g,X=[":focus"],Ra=[":active",":focus"],Sa=U.matchesSelector||U.mozMatchesSelector||U.webkitMatchesSelector||U.oMatchesSelector||
U.msMatchesSelector;
aa(function(a){
a.innerHTML="<select><option selected=''></option></select>";
a.querySelectorAll("[selected]").length||X.push("\\[[\\x20\\t\\r\\n\\f]*(?:checked|disabled|ismap|multiple|readonly|selected|value)");
a.querySelectorAll(":checked").length||X.push(":checked")
});
aa(function(a){
a.innerHTML="<p test=''></p>";
a.querySelectorAll("[test^='']").length&&X.push("[*^$]=[\\x20\\t\\r\\n\\f]*(?:\"\"|'')");
a.innerHTML="<input type='hidden'/>";
a.querySelectorAll(":enabled").length||X.push(":enabled",
":disabled")
});
X=RegExp(X.join("|"));
db=function(a,b,c,e,d){
if(!e&&!d&&(!X||!X.test(a))){
var j,f,n=!0,r=G;
f=b;
j=9===b.nodeType&&a;
if(1===b.nodeType&&"object"!==b.nodeName.toLowerCase()){
j=Na(a);
(n=b.getAttribute("id"))?r=n.replace(hd,"\\$&"):b.setAttribute("id",r);
r="[id='"+r+"'] ";
for(f=j.length;
f--;
)j[f]=r+j[f].join("");
f=jb.test(a)&&b.parentNode||b;
j=j.join(",")
}if(j)try{
return ma.apply(c,na.call(f.querySelectorAll(j),0)),c
}catch(l){

}finally{
n||b.removeAttribute("id")
}
}return gd(a,b,c,e,d)
};
Sa&&
(aa(function(a){
bc=Sa.call(a,"div");
try{
Sa.call(a,"[test!='']:sizzle"),Ra.push("!=",ob)
}catch(b){

}
}),Ra=RegExp(Ra.join("|")),D.matchesSelector=function(a,b){
b=b.replace(id,"='$1']");
if(!Ja(a)&&!Ra.test(b)&&(!X||!X.test(b)))try{
var c=Sa.call(a,b);
if(c||bc||a.document&&11!==a.document.nodeType)return c
}catch(e){

}return 0<D(b,null,null,[a]).length
})
}J.pseudos.nth=J.pseudos.eq;
J.filters=Xb.prototype=J.pseudos;
J.setFilters=new Xb;
D.attr=e.attr;
e.find=D;
e.expr=D.selectors;
e.expr[":"]=e.expr.pseudos;
e.unique=
D.uniqueSort;
e.text=D.getText;
e.isXMLDoc=D.isXML;
e.contains=D.contains;
var jd=/Until$/,kd=/^(?:parents|prev(?:Until|All))/,tc=/^.[^:#\[\.,]*$/,cc=e.expr.match.needsContext,ld={
children:!0,contents:!0,next:!0,prev:!0
};
e.fn.extend({
find:function(a){
var b,c,d,j,f,q,n=this;
if("string"!=typeof a)return e(a).filter(function(){
b=0;
for(c=n.length;
b<c;
b++)if(e.contains(n[b],this))return!0
});
q=this.pushStack("","find",a);
b=0;
for(c=this.length;
b<c;
b++)if(d=q.length,e.find(a,this[b],q),0<b)for(j=d;
j<q.length;
j++)for(f=
0;
f<d;
f++)if(q[f]===q[j]){
q.splice(j--,1);
break
}return q
},has:function(a){
var b,c=e(a,this),d=c.length;
return this.filter(function(){
for(b=0;
b<d;
b++)if(e.contains(this,c[b]))return!0
})
},not:function(a){
return this.pushStack(s(this,a,!1),"not",a)
},filter:function(a){
return this.pushStack(s(this,a,!0),"filter",a)
},is:function(a){
return!!a&&("string"==typeof a?cc.test(a)?0<=e(a,this.context).index(this[0]):0<e.filter(a,this).length:0<this.filter(a).length)
},closest:function(a,b){
for(var c,d=0,j=this.length,
f=[],q=cc.test(a)||"string"!=typeof a?e(a,b||this.context):0;
d<j;
d++)for(c=this[d];
c&&c.ownerDocument&&c!==b&&11!==c.nodeType;
){
if(q?-1<q.index(c):e.find.matchesSelector(c,a)){
f.push(c);
break
}c=c.parentNode
}return f=1<f.length?e.unique(f):f,this.pushStack(f,"closest",a)
},index:function(a){
return a?"string"==typeof a?e.inArray(this[0],e(a)):e.inArray(a.jquery?a[0]:a,this):this[0]&&this[0].parentNode?this.prevAll().length:-1
},add:function(a,b){
var c="string"==typeof a?e(a,b):e.makeArray(a&&a.nodeType?
[a]:a),d=e.merge(this.get(),c);
return this.pushStack(t(c[0])||t(d[0])?d:e.unique(d))
},addBack:function(a){
return this.add(null==a?this.prevObject:this.prevObject.filter(a))
}
});
e.fn.andSelf=e.fn.addBack;
e.each({
parent:function(a){
return(a=a.parentNode)&&11!==a.nodeType?a:null
},parents:function(a){
return e.dir(a,"parentNode")
},parentsUntil:function(a,b,c){
return e.dir(a,"parentNode",c)
},next:function(a){
return y(a,"nextSibling")
},prev:function(a){
return y(a,"previousSibling")
},nextAll:function(a){
return e.dir(a,
"nextSibling")
},prevAll:function(a){
return e.dir(a,"previousSibling")
},nextUntil:function(a,b,c){
return e.dir(a,"nextSibling",c)
},prevUntil:function(a,b,c){
return e.dir(a,"previousSibling",c)
},siblings:function(a){
return e.sibling((a.parentNode||{

}).firstChild,a)
},children:function(a){
return e.sibling(a.firstChild)
},contents:function(a){
return e.nodeName(a,"iframe")?a.contentDocument||a.contentWindow.document:e.merge([],a.childNodes)
}
},function(a,b){
e.fn[a]=function(c,d){
var j=e.map(this,b,c);
return jd.test(a)||
(d=c),d&&"string"==typeof d&&(j=e.filter(d,j)),j=1<this.length&&!ld[a]?e.unique(j):j,1<this.length&&kd.test(a)&&(j=j.reverse()),this.pushStack(j,a,Y.call(arguments).join(","))
}
});
e.extend({
filter:function(a,b,c){
return c&&(a=":not("+a+")"),1===b.length?e.find.matchesSelector(b[0],a)?[b[0]]:[]:e.find.matches(a,b)
},dir:function(a,c,d){
var j=[];
for(a=a[c];
a&&9!==a.nodeType&&(d===b||1!==a.nodeType||!e(a).is(d));
)1===a.nodeType&&j.push(a),a=a[c];
return j
},sibling:function(a,b){
for(var c=[];
a;
a=a.nextSibling)1===
a.nodeType&&a!==b&&c.push(a);
return c
}
});
var vb="abbr|article|aside|audio|bdi|canvas|data|datalist|details|figcaption|figure|footer|header|hgroup|mark|meter|nav|output|progress|section|summary|time|video",md=/ jQuery\d+="(?:null|\d+)"/g,pb=/^\s+/,dc=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([\w:]+)[^>]*)\/>/gi,ec=/<([\w:]+)/,nd=/<tbody/i,od=/<|&#?\w+;
/,pd=/<(?:script|style|link)/i,qd=/<(?:script|object|embed|option|style)/i,qb=RegExp("<(?:"+vb+")[\\s/>]","i"),wb=/^(?:checkbox|radio)$/,
fc=/checked\s*(?:[^=]|=\s*.checked.)/i,rd=/\/(java|ecma)script/i,sd=/^\s*<!(?:\[CDATA\[|\-\-)|[\]\-]{
2
}>\s*$/g,T={
option:[1,"<select multiple='multiple'>","</select>"],legend:[1,"<fieldset>","</fieldset>"],thead:[1,"<table>","</table>"],tr:[2,"<table><tbody>","</tbody></table>"],td:[3,"<table><tbody><tr>","</tr></tbody></table>"],col:[2,"<table><tbody></tbody><colgroup>","</colgroup></table>"],area:[1,"<map>","</map>"],_default:[0,"",""]
},gc=u(B),rb=gc.appendChild(B.createElement("div"));
T.optgroup=
T.option;
T.tbody=T.tfoot=T.colgroup=T.caption=T.thead;
T.th=T.td;
e.support.htmlSerialize||(T._default=[1,"X<div>","</div>"]);
e.fn.extend({
text:function(a){
return e.access(this,function(a){
return a===b?e.text(this):this.empty().append((this[0]&&this[0].ownerDocument||B).createTextNode(a))
},null,a,arguments.length)
},wrapAll:function(a){
if(e.isFunction(a))return this.each(function(b){
e(this).wrapAll(a.call(this,b))
});
if(this[0]){
var b=e(a,this[0].ownerDocument).eq(0).clone(!0);
this[0].parentNode&&b.insertBefore(this[0]);

b.map(function(){
for(var a=this;
a.firstChild&&1===a.firstChild.nodeType;
)a=a.firstChild;
return a
}).append(this)
}return this
},wrapInner:function(a){
return e.isFunction(a)?this.each(function(b){
e(this).wrapInner(a.call(this,b))
}):this.each(function(){
var b=e(this),c=b.contents();
c.length?c.wrapAll(a):b.append(a)
})
},wrap:function(a){
var b=e.isFunction(a);
return this.each(function(c){
e(this).wrapAll(b?a.call(this,c):a)
})
},unwrap:function(){
return this.parent().each(function(){
e.nodeName(this,"body")||
e(this).replaceWith(this.childNodes)
}).end()
},append:function(){
return this.domManip(arguments,!0,function(a){
(1===this.nodeType||11===this.nodeType)&&this.appendChild(a)
})
},prepend:function(){
return this.domManip(arguments,!0,function(a){
(1===this.nodeType||11===this.nodeType)&&this.insertBefore(a,this.firstChild)
})
},before:function(){
if(!t(this[0]))return this.domManip(arguments,!1,function(a){
this.parentNode.insertBefore(a,this)
});
if(arguments.length){
var a=e.clean(arguments);
return this.pushStack(e.merge(a,
this),"before",this.selector)
}
},after:function(){
if(!t(this[0]))return this.domManip(arguments,!1,function(a){
this.parentNode.insertBefore(a,this.nextSibling)
});
if(arguments.length){
var a=e.clean(arguments);
return this.pushStack(e.merge(this,a),"after",this.selector)
}
},remove:function(a,b){
for(var c,d=0;
null!=(c=this[d]);
d++)if(!a||e.filter(a,[c]).length)!b&&1===c.nodeType&&(e.cleanData(c.getElementsByTagName("*")),e.cleanData([c])),c.parentNode&&c.parentNode.removeChild(c);
return this
},empty:function(){
for(var a,
b=0;
null!=(a=this[b]);
b++)for(1===a.nodeType&&e.cleanData(a.getElementsByTagName("*"));
a.firstChild;
)a.removeChild(a.firstChild);
return this
},clone:function(a,b){
return a=null==a?!1:a,b=null==b?a:b,this.map(function(){
return e.clone(this,a,b)
})
},html:function(a){
return e.access(this,function(a){
var c=this[0]||{

},g=0,d=this.length;
if(a===b)return 1===c.nodeType?c.innerHTML.replace(md,""):b;
if("string"==typeof a&&!pd.test(a)&&(e.support.htmlSerialize||!qb.test(a))&&(e.support.leadingWhitespace||!pb.test(a))&&
!T[(ec.exec(a)||["",""])[1].toLowerCase()]){
a=a.replace(dc,"<$1></$2>");
try{
for(;
g<d;
g++)c=this[g]||{

},1===c.nodeType&&(e.cleanData(c.getElementsByTagName("*")),c.innerHTML=a);
c=0
}catch(j){

}
}c&&this.empty().append(a)
},null,a,arguments.length)
},replaceWith:function(a){
return t(this[0])?this.length?this.pushStack(e(e.isFunction(a)?a():a),"replaceWith",a):this:e.isFunction(a)?this.each(function(b){
var c=e(this),d=c.html();
c.replaceWith(a.call(this,b,d))
}):("string"!=typeof a&&(a=e(a).detach()),this.each(function(){
var b=
this.nextSibling,c=this.parentNode;
e(this).remove();
b?e(b).before(a):e(c).append(a)
}))
},detach:function(a){
return this.remove(a,!0)
},domManip:function(a,c,d){
a=[].concat.apply([],a);
var j,f,n,q=0,r=a[0],l=[],s=this.length;
if(!e.support.checkClone&&1<s&&"string"==typeof r&&fc.test(r))return this.each(function(){
e(this).domManip(a,c,d)
});
if(e.isFunction(r))return this.each(function(j){
var f=e(this);
a[0]=r.call(this,j,c?f.html():b);
f.domManip(a,c,d)
});
if(this[0]){
j=e.buildFragment(a,this,l);
n=j.fragment;

f=n.firstChild;
1===n.childNodes.length&&(n=f);
if(f){
c=c&&e.nodeName(f,"tr");
for(j=j.cacheable||s-1;
q<s;
q++)d.call(c&&e.nodeName(this[q],"table")?this[q].getElementsByTagName("tbody")[0]||this[q].appendChild(this[q].ownerDocument.createElement("tbody")):this[q],q===j?n:e.clone(n,!0,!0))
}n=f=null;
l.length&&e.each(l,function(a,b){
b.src?e.ajax?e.ajax({
url:b.src,type:"GET",dataType:"script",async:!1,global:!1,"throws":!0
}):e.error("no ajax"):e.globalEval((b.text||b.textContent||b.innerHTML||"").replace(sd,
""));
b.parentNode&&b.parentNode.removeChild(b)
})
}return this
}
});
e.buildFragment=function(a,c,d){
var j,f,n,q=a[0];
return c=c||B,c=!c.nodeType&&c[0]||c,c=c.ownerDocument||c,1===a.length&&"string"==typeof q&&512>q.length&&c===B&&"<"===q.charAt(0)&&!qd.test(q)&&(e.support.checkClone||!fc.test(q))&&(e.support.html5Clone||!qb.test(q))&&(f=!0,j=e.fragments[q],n=j!==b),j||(j=c.createDocumentFragment(),e.clean(a,c,j,d),f&&(e.fragments[q]=n&&j)),{
fragment:j,cacheable:f
}
};
e.fragments={

};
e.each({
appendTo:"append",
prependTo:"prepend",insertBefore:"before",insertAfter:"after",replaceAll:"replaceWith"
},function(a,b){
e.fn[a]=function(c){
var d,j=0,f=[];
c=e(c);
var n=c.length;
d=1===this.length&&this[0].parentNode;
if((null==d||d&&11===d.nodeType&&1===d.childNodes.length)&&1===n)return c[b](this[0]),this;
for(;
j<n;
j++)d=(0<j?this.clone(!0):this).get(),e(c[j])[b](d),f=f.concat(d);
return this.pushStack(f,a,c.selector)
}
});
e.extend({
clone:function(a,b,c){
var d,f,r,q;
e.support.html5Clone||e.isXMLDoc(a)||!qb.test("<"+a.nodeName+
">")?q=a.cloneNode(!0):(rb.innerHTML=a.outerHTML,rb.removeChild(q=rb.firstChild));
if((!e.support.noCloneEvent||!e.support.noCloneChecked)&&(1===a.nodeType||11===a.nodeType)&&!e.isXMLDoc(a)){
j(a,q);
d=n(a);
f=n(q);
for(r=0;
d[r];
++r)f[r]&&j(d[r],f[r])
}if(b&&(z(a,q),c)){
d=n(a);
f=n(q);
for(r=0;
d[r];
++r)z(d[r],f[r])
}return q
},clean:function(a,b,c,d){
var j,f,n,l,s,t,v,z=b===B&&gc,y=[];
if(!b||"undefined"==typeof b.createDocumentFragment)b=B;
for(j=0;
null!=(n=a[j]);
j++)if("number"==typeof n&&(n+=""),n){
if("string"==
typeof n)if(od.test(n)){
z=z||u(b);
t=b.createElement("div");
z.appendChild(t);
n=n.replace(dc,"<$1></$2>");
f=(ec.exec(n)||["",""])[1].toLowerCase();
l=T[f]||T._default;
s=l[0];
for(t.innerHTML=l[1]+n+l[2];
s--;
)t=t.lastChild;
if(!e.support.tbody){
s=nd.test(n);
l="table"===f&&!s?t.firstChild&&t.firstChild.childNodes:"<table>"===l[1]&&!s?t.childNodes:[];
for(f=l.length-1;
0<=f;
--f)e.nodeName(l[f],"tbody")&&!l[f].childNodes.length&&l[f].parentNode.removeChild(l[f])
}!e.support.leadingWhitespace&&pb.test(n)&&t.insertBefore(b.createTextNode(pb.exec(n)[0]),
t.firstChild);
n=t.childNodes;
t.parentNode.removeChild(t)
}else n=b.createTextNode(n);
n.nodeType?y.push(n):e.merge(y,n)
}t&&(n=t=z=null);
if(!e.support.appendChecked)for(j=0;
null!=(n=y[j]);
j++)e.nodeName(n,"input")?r(n):"undefined"!=typeof n.getElementsByTagName&&e.grep(n.getElementsByTagName("input"),r);
if(c){
a=function(a){
if(!a.type||rd.test(a.type))return d?d.push(a.parentNode?a.parentNode.removeChild(a):a):c.appendChild(a)
};
for(j=0;
null!=(n=y[j]);
j++)if(!e.nodeName(n,"script")||!a(n))c.appendChild(n),
"undefined"!=typeof n.getElementsByTagName&&(v=e.grep(e.merge([],n.getElementsByTagName("script")),a),y.splice.apply(y,[j+1,0].concat(v)),j+=v.length)
}return y
},cleanData:function(a,b){
for(var c,d,j,f,n=0,r=e.expando,l=e.cache,s=e.support.deleteExpando,t=e.event.special;
null!=(j=a[n]);
n++)if(b||e.acceptData(j))if(c=(d=j[r])&&l[d]){
if(c.events)for(f in c.events)t[f]?e.event.remove(j,f):e.removeEvent(j,f,c.handle);
l[d]&&(delete l[d],s?delete j[r]:j.removeAttribute?j.removeAttribute(r):j[r]=null,e.deletedIds.push(d))
}
}
});

var Ta,ba;
e.uaMatch=function(a){
a=a.toLowerCase();
a=/(chrome)[ \/]([\w.]+)/.exec(a)||/(webkit)[ \/]([\w.]+)/.exec(a)||/(opera)(?:.*version|)[ \/]([\w.]+)/.exec(a)||/(msie) ([\w.]+)/.exec(a)||0>a.indexOf("compatible")&&/(mozilla)(?:.*? rv:([\w.]+)|)/.exec(a)||[];
return{
browser:a[1]||"",version:a[2]||"0"
}
};
Ta=e.uaMatch(yc.userAgent);
ba={

};
Ta.browser&&(ba[Ta.browser]=!0,ba.version=Ta.version);
ba.chrome?ba.webkit=!0:ba.webkit&&(ba.safari=!0);
e.browser=ba;
e.sub=function(){
function a(b,c){
return new a.fn.init(b,
c)
}e.extend(!0,a,this);
a.superclass=this;
a.fn=a.prototype=this();
a.fn.constructor=a;
a.sub=this.sub;
a.fn.init=function(c,d){
return d&&d instanceof e&&!(d instanceof a)&&(d=a(d)),e.fn.init.call(this,c,d,b)
};
a.fn.init.prototype=a.fn;
var b=a(B);
return a
};
var O,ja,ka,sb=/alpha\([^)]*\)/i,td=/opacity=([^)]*)/,ud=/^(top|right|bottom|left)$/,vd=/^(none|table(?!-c[ea]).+)/,hc=/^margin/,uc=RegExp("^("+Da+")(.*)$","i"),xa=RegExp("^("+Da+")(?!px)[a-z%]+$","i"),wd=RegExp("^([-+])=("+Da+")","i"),Xa={

},xd={
position:"absolute",
visibility:"hidden",display:"block"
},ic={
letterSpacing:0,fontWeight:400
},ca=["Top","Right","Bottom","Left"],xb=["Webkit","O","Moz","ms"],yd=e.fn.toggle;
e.fn.extend({
css:function(a,c){
return e.access(this,function(a,c,g){
return g!==b?e.style(a,c,g):e.css(a,c)
},a,c,1<arguments.length)
},show:function(){
return E(this,!0)
},hide:function(){
return E(this)
},toggle:function(a,b){
var c="boolean"==typeof a;
return e.isFunction(a)&&e.isFunction(b)?yd.apply(this,arguments):this.each(function(){
(c?a:L(this))?e(this).show():
e(this).hide()
})
}
});
e.extend({
cssHooks:{
opacity:{
get:function(a,b){
if(b){
var c=O(a,"opacity");
return""===c?"1":c
}
}
}
},cssNumber:{
fillOpacity:!0,fontWeight:!0,lineHeight:!0,opacity:!0,orphans:!0,widows:!0,zIndex:!0,zoom:!0
},cssProps:{
"float":e.support.cssFloat?"cssFloat":"styleFloat"
},style:function(a,c,d,j){
if(a&&!(3===a.nodeType||8===a.nodeType||!a.style)){
var f,n,r,l=e.camelCase(c),s=a.style;
c=e.cssProps[l]||(e.cssProps[l]=v(s,l));
r=e.cssHooks[c]||e.cssHooks[l];
if(d===b)return r&&"get"in r&&(f=r.get(a,
!1,j))!==b?f:s[c];
n=typeof d;
"string"===n&&(f=wd.exec(d))&&(d=(f[1]+1)*f[2]+parseFloat(e.css(a,c)),n="number");
if(!(null==d||"number"===n&&isNaN(d)))if("number"===n&&!e.cssNumber[l]&&(d+="px"),!r||!("set"in r)||(d=r.set(a,d,j))!==b)try{
s[c]=d
}catch(t){

}
}
},css:function(a,c,d,j){
var f,n,r,l=e.camelCase(c);
return c=e.cssProps[l]||(e.cssProps[l]=v(a.style,l)),r=e.cssHooks[c]||e.cssHooks[l],r&&"get"in r&&(f=r.get(a,!0,j)),f===b&&(f=O(a,c)),"normal"===f&&c in ic&&(f=ic[c]),d||j!==b?(n=parseFloat(f),d||
e.isNumeric(n)?n||0:f):f
},swap:function(a,b,c){
var e,d={

};
for(e in b)d[e]=a.style[e],a.style[e]=b[e];
c=c.call(a);
for(e in b)a.style[e]=d[e];
return c
}
});
a.getComputedStyle?O=function(b,c){
var d,j,f,n,r=a.getComputedStyle(b,null),l=b.style;
return r&&(d=r[c],""===d&&!e.contains(b.ownerDocument,b)&&(d=e.style(b,c)),xa.test(d)&&hc.test(c)&&(j=l.width,f=l.minWidth,n=l.maxWidth,l.minWidth=l.maxWidth=l.width=d,d=r.width,l.width=j,l.minWidth=f,l.maxWidth=n)),d
}:B.documentElement.currentStyle&&(O=function(a,
b){
var c,e,d=a.currentStyle&&a.currentStyle[b],j=a.style;
return null==d&&j&&j[b]&&(d=j[b]),xa.test(d)&&!ud.test(b)&&(c=j.left,e=a.runtimeStyle&&a.runtimeStyle.left,e&&(a.runtimeStyle.left=a.currentStyle.left),j.left="fontSize"===b?"1em":d,d=j.pixelLeft+"px",j.left=c,e&&(a.runtimeStyle.left=e)),""===d?"auto":d
});
e.each(["height","width"],function(a,b){
e.cssHooks[b]={
get:function(a,c,d){
if(c)return 0===a.offsetWidth&&vd.test(O(a,"display"))?e.swap(a,xd,function(){
return F(a,b,d)
}):F(a,b,d)
},set:function(a,
c,d){
return C(a,c,d?Wa(a,b,d,e.support.boxSizing&&"border-box"===e.css(a,"boxSizing")):0)
}
}
});
e.support.opacity||(e.cssHooks.opacity={
get:function(a,b){
return td.test((b&&a.currentStyle?a.currentStyle.filter:a.style.filter)||"")?0.01*parseFloat(RegExp.$1)+"":b?"1":""
},set:function(a,b){
var c=a.style,d=a.currentStyle,j=e.isNumeric(b)?"alpha(opacity="+100*b+")":"",f=d&&d.filter||c.filter||"";
c.zoom=1;
if(!(1<=b&&""===e.trim(f.replace(sb,""))&&c.removeAttribute&&(c.removeAttribute("filter"),d&&!d.filter)))c.filter=
sb.test(f)?f.replace(sb,j):f+" "+j
}
});
e(function(){
e.support.reliableMarginRight||(e.cssHooks.marginRight={
get:function(a,b){
return e.swap(a,{
display:"inline-block"
},function(){
if(b)return O(a,"marginRight")
})
}
});
!e.support.pixelPosition&&e.fn.position&&e.each(["top","left"],function(a,b){
e.cssHooks[b]={
get:function(a,c){
if(c){
var d=O(a,b);
return xa.test(d)?e(a).position()[b]+"px":d
}
}
}
})
});
e.expr&&e.expr.filters&&(e.expr.filters.hidden=function(a){
return 0===a.offsetWidth&&0===a.offsetHeight||!e.support.reliableHiddenOffsets&&
"none"===(a.style&&a.style.display||O(a,"display"))
},e.expr.filters.visible=function(a){
return!e.expr.filters.hidden(a)
});
e.each({
margin:"",padding:"",border:"Width"
},function(a,b){
e.cssHooks[a+b]={
expand:function(c){
var e="string"==typeof c?c.split(" "):[c],d={

};
for(c=0;
4>c;
c++)d[a+ca[c]+b]=e[c]||e[c-2]||e[0];
return d
}
};
hc.test(a)||(e.cssHooks[a+b].set=C)
});
var zd=/%20/g,vc=/\[\]$/,jc=/\r?\n/g,Ad=/^(?:color|date|datetime|datetime-local|email|hidden|month|number|password|range|search|tel|text|time|url|week)$/i,
Bd=/^(?:select|textarea)/i;
e.fn.extend({
serialize:function(){
return e.param(this.serializeArray())
},serializeArray:function(){
return this.map(function(){
return this.elements?e.makeArray(this.elements):this
}).filter(function(){
return this.name&&!this.disabled&&(this.checked||Bd.test(this.nodeName)||Ad.test(this.type))
}).map(function(a,b){
var c=e(this).val();
return null==c?null:e.isArray(c)?e.map(c,function(a){
return{
name:b.name,value:a.replace(jc,"\r\n")
}
}):{
name:b.name,value:c.replace(jc,"\r\n")
}
}).get()
}
});

e.param=function(a,c){
var d,j=[],f=function(a,b){
b=e.isFunction(b)?b():null==b?"":b;
j[j.length]=encodeURIComponent(a)+"="+encodeURIComponent(b)
};
c===b&&(c=e.ajaxSettings&&e.ajaxSettings.traditional);
if(e.isArray(a)||a.jquery&&!e.isPlainObject(a))e.each(a,function(){
f(this.name,this.value)
});
else for(d in a)K(d,a[d],c,f);
return j.join("&").replace(zd,"+")
};
var oa,ia,Cd=/#.*$/,Dd=/^(.*?):[ \t]*([^\r\n]*)\r?$/mg,Ed=/^(?:GET|HEAD)$/,Fd=/^\/\//,kc=/\?/,Gd=/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi,
Hd=/([?&])_=[^&]*/,lc=/^([\w\+\.\-]+:)(?:\/\/([^\/?#:]*)(?::(\d+)|)|)/,mc=e.fn.load,Ya={

},nc={

},oc=["*/"]+["*"];
try{
ia=xc.href
}catch(Qd){
ia=B.createElement("a"),ia.href="",ia=ia.href
}oa=lc.exec(ia.toLowerCase())||[];
e.fn.load=function(a,c,d){
if("string"!=typeof a&&mc)return mc.apply(this,arguments);
if(!this.length)return this;
var j,f,n,r=this,l=a.indexOf(" ");
return 0<=l&&(j=a.slice(l,a.length),a=a.slice(0,l)),e.isFunction(c)?(d=c,c=b):c&&"object"==typeof c&&(f="POST"),e.ajax({
url:a,type:f,dataType:"html",
data:c,complete:function(a,b){
d&&r.each(d,n||[a.responseText,b,a])
}
}).done(function(a){
n=arguments;
r.html(j?e("<div>").append(a.replace(Gd,"")).find(j):a)
}),this
};
e.each("ajaxStart ajaxStop ajaxComplete ajaxError ajaxSuccess ajaxSend".split(" "),function(a,b){
e.fn[b]=function(a){
return this.on(b,a)
}
});
e.each(["get","post"],function(a,c){
e[c]=function(a,d,j,g){
return e.isFunction(d)&&(g=g||j,j=d,d=b),e.ajax({
type:c,url:a,data:d,success:j,dataType:g
})
}
});
e.extend({
getScript:function(a,c){
return e.get(a,
b,c,"script")
},getJSON:function(a,b,c){
return e.get(a,b,c,"json")
},ajaxSetup:function(a,b){
return b?ra(a,e.ajaxSettings):(b=a,a=e.ajaxSettings),ra(a,b),a
},ajaxSettings:{
url:ia,isLocal:/^(?:about|app|app\-storage|.+\-extension|file|res|widget):$/.test(oa[1]),global:!0,type:"GET",contentType:"application/x-www-form-urlencoded;
 charset=UTF-8",processData:!0,async:!0,accepts:{
xml:"application/xml, text/xml",html:"text/html",text:"text/plain",json:"application/json, text/javascript","*":oc
},contents:{
xml:/xml/,
html:/html/,json:/json/
},responseFields:{
xml:"responseXML",text:"responseText"
},converters:{
"* text":a.String,"text html":!0,"text json":e.parseJSON,"text xml":e.parseXML
},flatOptions:{
context:!0,url:!0
}
},ajaxPrefilter:ya(Ya),ajaxTransport:ya(nc),ajax:function(a,c){
function d(a,c,g,n){
var m,p,s,x,u,E=c;
if(2!==F){
F=2;
l&&clearTimeout(l);
r=b;
f=n||"";
H.readyState=0<a?4:0;
if(g){
x=v;
n=H;
var S,P,D,I,J=x.contents,K=x.dataTypes,N=x.responseFields;
for(P in N)P in g&&(n[N[P]]=g[P]);
for(;
"*"===K[0];
)K.shift(),
S===b&&(S=x.mimeType||n.getResponseHeader("content-type"));
if(S)for(P in J)if(J[P]&&J[P].test(S)){
K.unshift(P);
break
}if(K[0]in g)D=K[0];
else{
for(P in g){
if(!K[0]||x.converters[P+" "+K[0]]){
D=P;
break
}I||(I=P)
}D=D||I
}x=g=D?(D!==K[0]&&K.unshift(D),g[D]):void 0
}if(200<=a&&300>a||304===a)if(v.ifModified&&(u=H.getResponseHeader("Last-Modified"),u&&(e.lastModified[j]=u),u=H.getResponseHeader("Etag"),u&&(e.etag[j]=u)),304===a)E="notmodified",m=!0;
else{
var G;
a:{
m=v;
p=x;
var M,E=m.dataTypes.slice();
g=E[0];
S=
{

};
P=0;
m.dataFilter&&(p=m.dataFilter(p,m.dataType));
if(E[1])for(G in m.converters)S[G.toLowerCase()]=m.converters[G];
for(;
s=E[++P];
)if("*"!==s){
if("*"!==g&&g!==s){
G=S[g+" "+s]||S["* "+s];
if(!G)for(M in S)if(u=M.split(" "),u[1]===s&&(G=S[g+" "+u[0]]||S["* "+u[0]])){
!0===G?G=S[M]:!0!==S[M]&&(s=u[0],E.splice(P--,0,s));
break
}if(!0!==G)if(G&&m["throws"])p=G(p);
else try{
p=G(p)
}catch(O){
G={
state:"parsererror",error:G?O:"No conversion from "+g+" to "+s
};
break a
}
}g=s
}G={
state:"success",data:p
}
}m=G;
E=m.state;

p=m.data;
s=m.error;
m=!s
}else if(s=E,!E||a)E="error",0>a&&(a=0);
H.status=a;
H.statusText=(c||E)+"";
m?L.resolveWith(z,[p,E,H]):L.rejectWith(z,[H,E,s]);
H.statusCode(B);
B=b;
t&&y.trigger("ajax"+(m?"Success":"Error"),[H,v,m?p:s]);
C.fireWith(z,[H,E]);
t&&(y.trigger("ajaxComplete",[H,v]),--e.active||e.event.trigger("ajaxStop"))
}
}"object"==typeof a&&(c=a,a=b);
c=c||{

};
var j,f,n,r,l,s,t,u,v=e.ajaxSetup({

},c),z=v.context||v,y=z!==v&&(z.nodeType||z instanceof e)?e(z):e.event,L=e.Deferred(),C=e.Callbacks("once memory"),
B=v.statusCode||{

},E={

},D={

},F=0,I="canceled",H={
readyState:0,setRequestHeader:function(a,b){
if(!F){
var c=a.toLowerCase();
a=D[c]=D[c]||a;
E[a]=b
}return this
},getAllResponseHeaders:function(){
return 2===F?f:null
},getResponseHeader:function(a){
var c;
if(2===F){
if(!n)for(n={

};
c=Dd.exec(f);
)n[c[1].toLowerCase()]=c[2];
c=n[a.toLowerCase()]
}return c===b?null:c
},overrideMimeType:function(a){
return F||(v.mimeType=a),this
},abort:function(a){
return a=a||I,r&&r.abort(a),d(0,a),this
}
};
L.promise(H);
H.success=H.done;

H.error=H.fail;
H.complete=C.add;
H.statusCode=function(a){
if(a){
var b;
if(2>F)for(b in a)B[b]=[B[b],a[b]];
else b=a[H.status],H.always(b)
}return this
};
v.url=((a||v.url)+"").replace(Cd,"").replace(Fd,oa[1]+"//");
v.dataTypes=e.trim(v.dataType||"*").toLowerCase().split(da);
null==v.crossDomain&&(s=lc.exec(v.url.toLowerCase())||!1,v.crossDomain=s&&s.join(":")+(s[3]?"":"http:"===s[1]?80:443)!==oa.join(":")+(oa[3]?"":"http:"===oa[1]?80:443));
v.data&&v.processData&&"string"!=typeof v.data&&(v.data=e.param(v.data,
v.traditional));
la(Ya,v,c,H);
if(2===F)return H;
t=v.global;
v.type=v.type.toUpperCase();
v.hasContent=!Ed.test(v.type);
t&&0===e.active++&&e.event.trigger("ajaxStart");
if(!v.hasContent&&(v.data&&(v.url+=(kc.test(v.url)?"&":"?")+v.data,delete v.data),j=v.url,!1===v.cache)){
s=e.now();
var J=v.url.replace(Hd,"$1_="+s);
v.url=J+(J===v.url?(kc.test(v.url)?"&":"?")+"_="+s:"")
}(v.data&&v.hasContent&&!1!==v.contentType||c.contentType)&&H.setRequestHeader("Content-Type",v.contentType);
v.ifModified&&(j=j||v.url,
e.lastModified[j]&&H.setRequestHeader("If-Modified-Since",e.lastModified[j]),e.etag[j]&&H.setRequestHeader("If-None-Match",e.etag[j]));
H.setRequestHeader("Accept",v.dataTypes[0]&&v.accepts[v.dataTypes[0]]?v.accepts[v.dataTypes[0]]+("*"!==v.dataTypes[0]?", "+oc+";
 q=0.01":""):v.accepts["*"]);
for(u in v.headers)H.setRequestHeader(u,v.headers[u]);
if(!v.beforeSend||!1!==v.beforeSend.call(z,H,v)&&2!==F){
I="abort";
for(u in{
success:1,error:1,complete:1
})H[u](v[u]);
if(r=la(nc,v,c,H)){
H.readyState=1;
t&&y.trigger("ajaxSend",
[H,v]);
v.async&&0<v.timeout&&(l=setTimeout(function(){
H.abort("timeout")
},v.timeout));
try{
F=1,r.send(E,d)
}catch(K){
if(2>F)d(-1,K);
else throw K;

}
}else d(-1,"No Transport");
return H
}return H.abort()
},active:0,lastModified:{

},etag:{

}
});
var pc=[],Id=/\?/,Ua=/(=)\?(?=&|$)|\?\?/,Jd=e.now();
e.ajaxSetup({
jsonp:"callback",jsonpCallback:function(){
var a=pc.pop()||e.expando+"_"+Jd++;
return this[a]=!0,a
}
});
e.ajaxPrefilter("json jsonp",function(c,d,j){
var f,n,r,l=c.data,s=c.url,v=!1!==c.jsonp,u=v&&Ua.test(s),
t=v&&!u&&"string"==typeof l&&!(c.contentType||"").indexOf("application/x-www-form-urlencoded")&&Ua.test(l);
if("jsonp"===c.dataTypes[0]||u||t)return f=c.jsonpCallback=e.isFunction(c.jsonpCallback)?c.jsonpCallback():c.jsonpCallback,n=a[f],u?c.url=s.replace(Ua,"$1"+f):t?c.data=l.replace(Ua,"$1"+f):v&&(c.url+=(Id.test(s)?"&":"?")+c.jsonp+"="+f),c.converters["script json"]=function(){
return r||e.error(f+" was not called"),r[0]
},c.dataTypes[0]="json",a[f]=function(){
r=arguments
},j.always(function(){
a[f]=
n;
c[f]&&(c.jsonpCallback=d.jsonpCallback,pc.push(f));
r&&e.isFunction(n)&&n(r[0]);
r=n=b
}),"script"
});
e.ajaxSetup({
accepts:{
script:"text/javascript, application/javascript, application/ecmascript, application/x-ecmascript"
},contents:{
script:/javascript|ecmascript/
},converters:{
"text script":function(a){
return e.globalEval(a),a
}
}
});
e.ajaxPrefilter("script",function(a){
a.cache===b&&(a.cache=!1);
a.crossDomain&&(a.type="GET",a.global=!1)
});
e.ajaxTransport("script",function(a){
if(a.crossDomain){
var c,e=
B.head||B.getElementsByTagName("head")[0]||B.documentElement;
return{
send:function(d,j){
c=B.createElement("script");
c.async="async";
a.scriptCharset&&(c.charset=a.scriptCharset);
c.src=a.url;
c.onload=c.onreadystatechange=function(a,d){
if(d||!c.readyState||/loaded|complete/.test(c.readyState))c.onload=c.onreadystatechange=null,e&&c.parentNode&&e.removeChild(c),c=b,d||j(200,"success")
};
e.insertBefore(c,e.firstChild)
},abort:function(){
c&&c.onload(0,1)
}
}
}
});
var pa,tb=a.ActiveXObject?function(){
for(var a in pa)pa[a](0,
1)
}:!1,Kd=0;
e.ajaxSettings.xhr=a.ActiveXObject?function(){
var b;
if(!(b=!this.isLocal&&yb()))a:{
try{
b=new a.ActiveXObject("Microsoft.XMLHTTP");
break a
}catch(c){

}b=void 0
}return b
}:yb;
var ub=e.ajaxSettings.xhr();
e.extend(e.support,{
ajax:!!ub,cors:!!ub&&"withCredentials"in ub
});
e.support.ajax&&e.ajaxTransport(function(c){
if(!c.crossDomain||e.support.cors){
var d;
return{
send:function(j,f){
var n,r,l=c.xhr();
c.username?l.open(c.type,c.url,c.async,c.username,c.password):l.open(c.type,c.url,c.async);
if(c.xhrFields)for(r in c.xhrFields)l[r]=
c.xhrFields[r];
c.mimeType&&l.overrideMimeType&&l.overrideMimeType(c.mimeType);
!c.crossDomain&&!j["X-Requested-With"]&&(j["X-Requested-With"]="XMLHttpRequest");
try{
for(r in j)l.setRequestHeader(r,j[r])
}catch(s){

}l.send(c.hasContent&&c.data||null);
d=function(a,j){
var r,p,s,v,u;
try{
if(d&&(j||4===l.readyState))if(d=b,n&&(l.onreadystatechange=e.noop,tb&&delete pa[n]),j)4!==l.readyState&&l.abort();
else{
r=l.status;
s=l.getAllResponseHeaders();
v={

};
(u=l.responseXML)&&u.documentElement&&(v.xml=u);
try{
v.text=
l.responseText
}catch(t){

}try{
p=l.statusText
}catch(x){
p=""
}!r&&c.isLocal&&!c.crossDomain?r=v.text?200:404:1223===r&&(r=204)
}
}catch(z){
j||f(-1,z)
}v&&f(r,p,v,s)
};
c.async?4===l.readyState?setTimeout(d,0):(n=++Kd,tb&&(pa||(pa={

},e(a).unload(tb)),pa[n]=d),l.onreadystatechange=d):d()
},abort:function(){
d&&d(0,1)
}
}
}
});
var za,Va,Ld=/^(?:toggle|show|hide)$/,Md=RegExp("^(?:([-+])=|)("+Da+")([a-z%]*)$","i"),Nd=/queueHooks$/,Aa=[function(a,b,c){
var d,j,f,n,r,l,s=this,v=a.style,u={

},t=[],z=a.nodeType&&L(a);
c.queue||
(r=e._queueHooks(a,"fx"),null==r.unqueued&&(r.unqueued=0,l=r.empty.fire,r.empty.fire=function(){
r.unqueued||l()
}),r.unqueued++,s.always(function(){
s.always(function(){
r.unqueued--;
e.queue(a,"fx").length||r.empty.fire()
})
}));
1===a.nodeType&&("height"in b||"width"in b)&&(c.overflow=[v.overflow,v.overflowX,v.overflowY],"inline"===e.css(a,"display")&&"none"===e.css(a,"float")&&(!e.support.inlineBlockNeedsLayout||"inline"===N(a.nodeName)?v.display="inline-block":v.zoom=1));
c.overflow&&(v.overflow="hidden",
e.support.shrinkWrapBlocks||s.done(function(){
v.overflow=c.overflow[0];
v.overflowX=c.overflow[1];
v.overflowY=c.overflow[2]
}));
for(d in b)j=b[d],Ld.exec(j)&&(delete b[d],j!==(z?"hide":"show")&&t.push(d));
if(j=t.length){
f=e._data(a,"fxshow")||e._data(a,"fxshow",{

});
z?e(a).show():s.done(function(){
e(a).hide()
});
s.done(function(){
var b;
e.removeData(a,"fxshow",!0);
for(b in u)e.style(a,b,u[b])
});
for(d=0;
d<j;
d++)b=t[d],n=s.createTween(b,z?f[b]:0),u[b]=f[b]||e.style(a,b),b in f||(f[b]=n.start,z&&(n.end=n.start,
n.start="width"===b||"height"===b?1:0))
}
}],sa={
"*":[function(a,b){
var c,d,j=this.createTween(a,b),f=Md.exec(b),n=j.cur(),r=+n||0,l=1,s=20;
if(f){
c=+f[2];
d=f[3]||(e.cssNumber[a]?"":"px");
if("px"!==d&&r){
r=e.css(j.elem,a,!0)||c||1;
do l=l||".5",r/=l,e.style(j.elem,a,r+d);
while(l!==(l=j.cur()/n)&&1!==l&&--s)
}j.unit=d;
j.start=r;
j.end=f[1]?r+(f[1]+1)*c:c
}return j
}]
};
e.Animation=e.extend(Ab,{
tweener:function(a,b){
e.isFunction(a)?(b=a,a=["*"]):a=a.split(" ");
for(var c,d=0,j=a.length;
d<j;
d++)c=a[d],sa[c]=sa[c]||
[],sa[c].unshift(b)
},prefilter:function(a,b){
b?Aa.unshift(a):Aa.push(a)
}
});
e.Tween=Q;
Q.prototype={
constructor:Q,init:function(a,b,c,d,j,f){
this.elem=a;
this.prop=c;
this.easing=j||"swing";
this.options=b;
this.start=this.now=this.cur();
this.end=d;
this.unit=f||(e.cssNumber[c]?"":"px")
},cur:function(){
var a=Q.propHooks[this.prop];
return a&&a.get?a.get(this):Q.propHooks._default.get(this)
},run:function(a){
var b,c=Q.propHooks[this.prop];
return this.options.duration?this.pos=b=e.easing[this.easing](a,this.options.duration*
a,0,1,this.options.duration):this.pos=b=a,this.now=(this.end-this.start)*b+this.start,this.options.step&&this.options.step.call(this.elem,this.now,this),c&&c.set?c.set(this):Q.propHooks._default.set(this),this
}
};
Q.prototype.init.prototype=Q.prototype;
Q.propHooks={
_default:{
get:function(a){
var b;
return null==a.elem[a.prop]||a.elem.style&&null!=a.elem.style[a.prop]?(b=e.css(a.elem,a.prop,!1,""),!b||"auto"===b?0:b):a.elem[a.prop]
},set:function(a){
e.fx.step[a.prop]?e.fx.step[a.prop](a):a.elem.style&&
(null!=a.elem.style[e.cssProps[a.prop]]||e.cssHooks[a.prop])?e.style(a.elem,a.prop,a.now+a.unit):a.elem[a.prop]=a.now
}
}
};
Q.propHooks.scrollTop=Q.propHooks.scrollLeft={
set:function(a){
a.elem.nodeType&&a.elem.parentNode&&(a.elem[a.prop]=a.now)
}
};
e.each(["toggle","show","hide"],function(a,b){
var c=e.fn[b];
e.fn[b]=function(d,j,f){
return null==d||"boolean"==typeof d||!a&&e.isFunction(d)&&e.isFunction(j)?c.apply(this,arguments):this.animate(Ba(b,!0),d,j,f)
}
});
e.fn.extend({
fadeTo:function(a,b,c,e){
return this.filter(L).css("opacity",
0).show().end().animate({
opacity:b
},a,c,e)
},animate:function(a,b,c,d){
var j=e.isEmptyObject(a),f=e.speed(b,c,d);
b=function(){
var b=Ab(this,e.extend({

},a),f);
j&&b.stop(!0)
};
return j||!1===f.queue?this.each(b):this.queue(f.queue,b)
},stop:function(a,c,d){
var j=function(a){
var b=a.stop;
delete a.stop;
b(d)
};
return"string"!=typeof a&&(d=c,c=a,a=b),c&&!1!==a&&this.queue(a||"fx",[]),this.each(function(){
var b=!0,c=null!=a&&a+"queueHooks",f=e.timers,n=e._data(this);
if(c)n[c]&&n[c].stop&&j(n[c]);
else for(c in n)n[c]&&
n[c].stop&&Nd.test(c)&&j(n[c]);
for(c=f.length;
c--;
)f[c].elem===this&&(null==a||f[c].queue===a)&&(f[c].anim.stop(d),b=!1,f.splice(c,1));
(b||!d)&&e.dequeue(this,a)
})
}
});
e.each({
slideDown:Ba("show"),slideUp:Ba("hide"),slideToggle:Ba("toggle"),fadeIn:{
opacity:"show"
},fadeOut:{
opacity:"hide"
},fadeToggle:{
opacity:"toggle"
}
},function(a,b){
e.fn[a]=function(a,c,e){
return this.animate(b,a,c,e)
}
});
e.speed=function(a,b,c){
var d=a&&"object"==typeof a?e.extend({

},a):{
complete:c||!c&&b||e.isFunction(a)&&a,duration:a,
easing:c&&b||b&&!e.isFunction(b)&&b
};
d.duration=e.fx.off?0:"number"==typeof d.duration?d.duration:d.duration in e.fx.speeds?e.fx.speeds[d.duration]:e.fx.speeds._default;
if(null==d.queue||!0===d.queue)d.queue="fx";
return d.old=d.complete,d.complete=function(){
e.isFunction(d.old)&&d.old.call(this);
d.queue&&e.dequeue(this,d.queue)
},d
};
e.easing={
linear:function(a){
return a
},swing:function(a){
return 0.5-Math.cos(a*Math.PI)/2
}
};
e.timers=[];
e.fx=Q.prototype.init;
e.fx.tick=function(){
for(var a,b=e.timers,
c=0;
c<b.length;
c++)a=b[c],!a()&&b[c]===a&&b.splice(c--,1);
b.length||e.fx.stop()
};
e.fx.timer=function(a){
a()&&e.timers.push(a)&&!Va&&(Va=setInterval(e.fx.tick,e.fx.interval))
};
e.fx.interval=13;
e.fx.stop=function(){
clearInterval(Va);
Va=null
};
e.fx.speeds={
slow:600,fast:200,_default:400
};
e.fx.step={

};
e.expr&&e.expr.filters&&(e.expr.filters.animated=function(a){
return e.grep(e.timers,function(b){
return a===b.elem
}).length
});
var qc=/^(?:body|html)$/i;
e.fn.offset=function(a){
if(arguments.length)return a===
b?this:this.each(function(b){
e.offset.setOffset(this,a,b)
});
var c,d,j,f,n,r,l,s={
top:0,left:0
},v=this[0],u=v&&v.ownerDocument;
if(u)return(d=u.body)===v?e.offset.bodyOffset(v):(c=u.documentElement,e.contains(c,v)?("undefined"!=typeof v.getBoundingClientRect&&(s=v.getBoundingClientRect()),j=Bb(u),f=c.clientTop||d.clientTop||0,n=c.clientLeft||d.clientLeft||0,r=j.pageYOffset||c.scrollTop,l=j.pageXOffset||c.scrollLeft,{
top:s.top+r-f,left:s.left+l-n
}):s)
};
e.offset={
bodyOffset:function(a){
var b=a.offsetTop,
c=a.offsetLeft;
return e.support.doesNotIncludeMarginInBodyOffset&&(b+=parseFloat(e.css(a,"marginTop"))||0,c+=parseFloat(e.css(a,"marginLeft"))||0),{
top:b,left:c
}
},setOffset:function(a,b,c){
var d=e.css(a,"position");
"static"===d&&(a.style.position="relative");
var j=e(a),f=j.offset(),n=e.css(a,"top"),r=e.css(a,"left"),l={

},s={

},v,u;
("absolute"===d||"fixed"===d)&&-1<e.inArray("auto",[n,r])?(s=j.position(),v=s.top,u=s.left):(v=parseFloat(n)||0,u=parseFloat(r)||0);
e.isFunction(b)&&(b=b.call(a,c,f));
null!=
b.top&&(l.top=b.top-f.top+v);
null!=b.left&&(l.left=b.left-f.left+u);
"using"in b?b.using.call(a,l):j.css(l)
}
};
e.fn.extend({
position:function(){
if(this[0]){
var a=this[0],b=this.offsetParent(),c=this.offset(),d=qc.test(b[0].nodeName)?{
top:0,left:0
}:b.offset();
return c.top-=parseFloat(e.css(a,"marginTop"))||0,c.left-=parseFloat(e.css(a,"marginLeft"))||0,d.top+=parseFloat(e.css(b[0],"borderTopWidth"))||0,d.left+=parseFloat(e.css(b[0],"borderLeftWidth"))||0,{
top:c.top-d.top,left:c.left-d.left
}
}
},offsetParent:function(){
return this.map(function(){
for(var a=
this.offsetParent||B.body;
a&&!qc.test(a.nodeName)&&"static"===e.css(a,"position");
)a=a.offsetParent;
return a||B.body
})
}
});
e.each({
scrollLeft:"pageXOffset",scrollTop:"pageYOffset"
},function(a,c){
var d=/Y/.test(c);
e.fn[a]=function(j){
return e.access(this,function(a,j,f){
var n=Bb(a);
if(f===b)return n?c in n?n[c]:n.document.documentElement[j]:a[j];
n?n.scrollTo(d?e(n).scrollLeft():f,d?f:e(n).scrollTop()):a[j]=f
},a,j,arguments.length,null)
}
});
e.each({
Height:"height",Width:"width"
},function(a,c){
e.each({
padding:"inner"+
a,content:c,"":"outer"+a
},function(d,j){
e.fn[j]=function(j,f){
var n=arguments.length&&(d||"boolean"!=typeof j),r=d||(!0===j||!0===f?"margin":"border");
return e.access(this,function(c,d,j){
var f;
return e.isWindow(c)?c.document.documentElement["client"+a]:9===c.nodeType?(f=c.documentElement,Math.max(c.body["scroll"+a],f["scroll"+a],c.body["offset"+a],f["offset"+a],f["client"+a])):j===b?e.css(c,d,j,r):e.style(c,d,j,r)
},c,n?j:b,n,null)
}
})
});
a.jQuery=a.$=e;
"function"==typeof define&&define.amd&&define.amd.jQuery&&
define("jquery",[],function(){
return e
})
})(window);

var portraitMode,mobilePortraitWidth=480,mobilePortraitHeight=640,mobileLandscapeWidth=640,mobileLandscapeHeight=480,mobileWidth=mobilePortraitWidth,mobileHeight=mobilePortraitHeight,desktopWidth=480,desktopHeight=640,w,h,multiplier,destW,destH,dynamicClickableEntityDivs={

},coreDivsToResize=["game","play","orientate"],advancedDivsToResize={
MobileAdInGamePreroll:{
"box-width":_SETTINGS.Ad.Mobile.Preroll.Width+2,"box-height":_SETTINGS.Ad.Mobile.Preroll.Height+20
},MobileAdInGameEnd:{
"box-width":_SETTINGS.Ad.Mobile.End.Width+
2,"box-height":_SETTINGS.Ad.Mobile.End.Height+20
},MobileAdInGamePreroll2:{
"box-width":_SETTINGS.Ad.Mobile.Preroll.Width+2,"box-height":_SETTINGS.Ad.Mobile.Preroll.Height+20
},MobileAdInGameEnd2:{
"box-width":_SETTINGS.Ad.Mobile.End.Width+2,"box-height":_SETTINGS.Ad.Mobile.End.Height+20
},MobileAdInGamePreroll3:{
"box-width":_SETTINGS.Ad.Mobile.Preroll.Width+2,"box-height":_SETTINGS.Ad.Mobile.Preroll.Height+20
},MobileAdInGameEnd3:{
"box-width":_SETTINGS.Ad.Mobile.End.Width+2,"box-height":_SETTINGS.Ad.Mobile.End.Height+
20
}
};

function adjustLayers(a){
for(i=0;
i<coreDivsToResize.length;
i++)ig.ua.mobile?($("#"+coreDivsToResize[i]).width(w),$("#"+coreDivsToResize[i]).height(h)):($("#"+coreDivsToResize[i]).width(destW),$("#"+coreDivsToResize[i]).height(destH),$("#"+coreDivsToResize[i]).css("left",a?0:w/2-destW/2));
for(key in advancedDivsToResize)try{
$("#"+key).width(w),$("#"+key).height(h),$("#"+key+"-Box").css("left",(w-advancedDivsToResize[key]["box-width"])/2),$("#"+key+"-Box").css("top",(h-advancedDivsToResize[key]["box-height"])/2)
}catch(b){
console.log(b)
}
}
function sizeHandler(){
$("#game")&&(w=window.innerWidth,h=window.innerHeight,ig.ua.mobile?(multiplier=Math.min(h/mobileHeight,w/mobileWidth),destW=mobileWidth*multiplier,destH=mobileHeight*multiplier):(multiplier=Math.min(h/desktopHeight,w/desktopWidth),destW=desktopWidth*multiplier,destH=desktopHeight*multiplier),adjustLayers(),window.scrollTo(0,1))
}
function orientationHandler(){
console.log("changing orientation ...");
ig.ua.mobile&&(window.innerHeight<window.innerWidth?($("#orientate").show(),$("#game").hide()):($("#orientate").hide(),$("#game").show()));
sizeHandler()
}
function fixSamsungHandler(){
ig.ua.android&&!(4.2>parseFloat(navigator.userAgent.slice(navigator.userAgent.indexOf("Android")+8,navigator.userAgent.indexOf("Android")+11)))&&(!(0>navigator.userAgent.indexOf("GT"))&&!(0<navigator.userAgent.indexOf("Chrome"))&&!(0<navigator.userAgent.indexOf("Firefox")))&&(document.addEventListener("touchstart",function(a){
a.preventDefault();
return!1
},!1),document.addEventListener("touchmove",function(a){
a.preventDefault();
return!1
},!1),document.addEventListener("touchend",
function(a){
a.preventDefault();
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
window.onfocus=function(){
ig.ua.mobile&&ig.game.resumeGame()
};
var ie=function(){
for(var a=3,b=document.createElement("div"),c=b.getElementsByTagName("i");
b.innerHTML="\x3c!--[if gt IE "+ ++a+"]><i></i><![endif]--\x3e",c[0];
);
return 4<a?a:void 0
}();

function getQueryVariable(a){
for(var b=window.location.search.substring(1).split("&"),c=0;
c<b.length;
c++){
var d=b[c].split("=");
if(decodeURIComponent(d[0])==a)return decodeURIComponent(d[1])
}
}
var nohtml5_message={
en:'This game is best experienced with HTML5 capable browsers. We recommend downloading <a href="http://www.google.com/chrome" target="_blank">Google Chrome</a>, or <a href="http://www.mozilla.org" target="_blank">Mozilla Firefox</a>',hk:'\u6b64\u7a0b\u5f0f\u53ea\u80fd\u652f\u63f4 HTML5 \u7684\u700f\u89bd\u5668\u4e0a\u904b\u884c\uff0c\u5982\u672a\u80fd\u958b\u59cb\u904a\u6232\uff0c\u8acb\u6309\u6b64\u4e0b\u8f09 <a href="http://www.google.com/chrome" target="_blank">Google Chrome</a>, or <a href="http://www.mozilla.org" target="_blank">Mozilla Firefox</a>',tw:'\u6b64\u7a0b\u5f0f\u53ea\u80fd\u652f\u63f4 HTML5 \u7684\u700f\u89bd\u5668\u4e0a\u904b\u884c\uff0c\u5982\u672a\u80fd\u958b\u59cb\u904a\u6232\uff0c\u8acb\u6309\u6b64\u4e0b\u8f09 <a href="http://www.google.com/chrome" target="_blank">Google Chrome</a>, or <a href="http://www.mozilla.org" target="_blank">Mozilla Firefox</a>'
};

if(9>ie){
var message,lang=getQueryVariable("lang");
if(lang)switch(lang.toLowerCase()){
case "en":message=nohtml5_message.en;
break;
case "hk":message=nohtml5_message.hk;
break;
case "tw":message=nohtml5_message.tw;
break;
default:message=nohtml5_message.en
}else message=nohtml5_message.en;
document.getElementById("nohtml5-text").innerHTML=message;
document.getElementById("nohtml5").style.visibility="visible"
}this.jukebox={

};

jukebox.Player=function(a,b){
this.id=++jukebox.__jukeboxId;
this.origin=b||null;
this.settings={

};
for(var c in this.defaults)this.settings[c]=this.defaults[c];
if("[object Object]"===Object.prototype.toString.call(a))for(var d in a)this.settings[d]=a[d];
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
var a=this,b=this.settings,c={

},d;
jukebox.Manager&&void 0!==jukebox.Manager.features&&(c=jukebox.Manager.features);
if(!0===c.html5audio){
this.context=new Audio;
this.context.src=this.resource;
if(null===this.origin){
var f=function(b){
a.__addToManager(b)
};

this.context.addEventListener("canplaythrough",f,!0);
window.setTimeout(function(){
a.context.removeEventListener("canplaythrough",f,!0);
f("timeout")
},b.timeout)
}this.context.autobuffer=!0;
this.context.preload=!0;
for(d in this.HTML5API)this[d]=this.HTML5API[d];
1<c.channels?!0===b.autoplay?this.context.autoplay=!0:void 0!==b.spritemap[b.autoplay]&&this.play(b.autoplay):1===c.channels&&void 0!==b.spritemap[b.autoplay]&&(this.backgroundMusic=b.spritemap[b.autoplay],this.backgroundMusic.started=Date.now?
Date.now():+new Date,this.play(b.autoplay));
1==c.channels&&!0!==b.canPlayBackground&&(window.addEventListener("pagehide",function(){
null!==a.isPlaying&&(a.pause(),a.__wasAutoPaused=!0)
}),window.addEventListener("pageshow",function(){
a.__wasAutoPaused&&(a.resume(),delete a._wasAutoPaused)
}))
}else if(!0===c.flashaudio){
for(d in this.FLASHAPI)this[d]=this.FLASHAPI[d];
c=["id=jukebox-flashstream-"+this.id,"autoplay="+b.autoplay,"file="+window.encodeURIComponent(this.resource)];
this.__initFlashContext(c);

!0===b.autoplay?this.play(0):b.spritemap[b.autoplay]&&this.play(b.autoplay)
}else throw"Your Browser does not support Flash Audio or HTML5 Audio.";

},__initFlashContext:function(a){
var b,c=this.settings.flashMediaElement,d,f={
flashvars:a.join("&"),quality:"high",bgcolor:"#000000",wmode:"transparent",allowscriptaccess:"always",allowfullscreen:"true"
};
if(navigator.userAgent.match(/MSIE/)){
b=document.createElement("div");
document.getElementsByTagName("body")[0].appendChild(b);
var l=document.createElement("object");

l.id="jukebox-flashstream-"+this.id;
l.setAttribute("type","application/x-shockwave-flash");
l.setAttribute("classid","clsid:d27cdb6e-ae6d-11cf-96b8-444553540000");
l.setAttribute("width","0");
l.setAttribute("height","0");
f.movie=c+"?x="+(Date.now?Date.now():+new Date);
f.flashvars=a.join("&amp;
");
for(d in f)a=document.createElement("param"),a.setAttribute("name",d),a.setAttribute("value",f[d]),l.appendChild(a);
b.outerHTML=l.outerHTML;
this.context=document.getElementById("jukebox-flashstream-"+this.id)
}else{
b=
document.createElement("embed");
b.id="jukebox-flashstream-"+this.id;
b.setAttribute("type","application/x-shockwave-flash");
b.setAttribute("width","100");
b.setAttribute("height","100");
f.play=!1;
f.loop=!1;
f.src=c+"?x="+(Date.now?Date.now():+new Date);
for(d in f)b.setAttribute(d,f[d]);
document.getElementsByTagName("body")[0].appendChild(b);
this.context=b
}
},backgroundHackForiOS:function(){
if(void 0!==this.backgroundMusic){
var a=Date.now?Date.now():+new Date;
void 0===this.backgroundMusic.started?(this.backgroundMusic.started=
a,this.setCurrentTime(this.backgroundMusic.start)):(this.backgroundMusic.lastPointer=(a-this.backgroundMusic.started)/1E3%(this.backgroundMusic.end-this.backgroundMusic.start)+this.backgroundMusic.start,this.play(this.backgroundMusic.lastPointer))
}
},play:function(a,b){
if(null!==this.isPlaying&&!0!==b)void 0!==jukebox.Manager&&jukebox.Manager.addToQueue(a,this.id);
else{
var c=this.settings.spritemap,d;
if(void 0!==c[a])d=c[a].start;
else if("number"===typeof a){
d=a;
for(var f in c)if(d>=c[f].start&&d<=
c[f].end){
a=f;
break
}
}void 0!==d&&"[object Object]"===Object.prototype.toString.call(c[a])&&(this.isPlaying=this.settings.spritemap[a],this.context.play&&this.context.play(),this.wasReady=this.setCurrentTime(d))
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
},resume:function(a){
a="number"===
typeof a?a:this.__lastPosition;
if(null!==a)return this.play(a),this.__lastPosition=null,!0;
this.context.play();
return!1
},HTML5API:{
getVolume:function(){
return this.context.volume||1
},setVolume:function(a){
this.context.volume=a;
return 1E-4>Math.abs(this.context.volume-a)?!0:!1
},getCurrentTime:function(){
return this.context.currentTime||0
},setCurrentTime:function(a){
try{
return this.context.currentTime=a,!0
}catch(b){
return!1
}
}
},FLASHAPI:{
getVolume:function(){
return this.context&&"function"===typeof this.context.getVolume?
this.context.getVolume():1
},setVolume:function(a){
return this.context&&"function"===typeof this.context.setVolume?(this.context.setVolume(a),!0):!1
},getCurrentTime:function(){
return this.context&&"function"===typeof this.context.getCurrentTime?this.context.getCurrentTime():0
},setCurrentTime:function(a){
return this.context&&"function"===typeof this.context.setCurrentTime?this.context.setCurrentTime(a):!1
}
}
};

if(void 0===this.jukebox)throw"jukebox.Manager requires jukebox.Player (Player.js) to run properly.";

jukebox.Manager=function(a){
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
for(var b in this.defaults)this.settings[b]=this.defaults[b];
if("[object Object]"===Object.prototype.toString.call(a))for(var c in a)this.settings[c]=a[c];
this.__detectFeatures();
jukebox.Manager.__initialized=!1===this.settings.useGameLoop?window.setInterval(function(){
jukebox.Manager.loop()
},20):!0
};

jukebox.Manager.prototype={
defaults:{
useFlash:!1,useGameLoop:!1
},__detectFeatures:function(){
var a=window.Audio&&new Audio;
if(a&&a.canPlayType&&!1===this.settings.useFlash){
for(var b=[{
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
c,d,f=0,l=b.length;
f<l;
f++)if(d=b[f].e,b[f].m.length&&"object"===typeof b[f].m)for(var t=0,y=b[f].m.length;
t<y;
t++)if(c=b[f].m[t],""!==a.canPlayType(c)){
this.codecs[d]=c;
break
}else this.codecs[d]||(this.codecs[d]=!1);
this.features.html5audio=!(!this.codecs.mp3&&!this.codecs.ogg&&!this.codecs.webm&&!this.codecs.wav);
this.features.channels=8;
a.volume=0.1337;
this.features.volume=!!(1E-4>Math.abs(a.volume-0.1337));
navigator.userAgent.match(/iPhone|iPod|iPad/i)&&(this.features.channels=1)
}this.features.flashaudio=
!!navigator.mimeTypes["application/x-shockwave-flash"]||!!navigator.plugins["Shockwave Flash"]||!1;
if(window.ActiveXObject)try{
new ActiveXObject("ShockwaveFlash.ShockwaveFlash.10"),this.features.flashaudio=!0
}catch(s){

}!0===this.settings.useFlash&&(this.features.flashaudio=!0);
!0===this.features.flashaudio&&!this.features.html5audio&&(this.codecs.mp3="audio/mp3",this.codecs.mpga="audio/mpeg",this.codecs.mp4="audio/mp4",this.codecs.m4a="audio/mp4",this.codecs["3gp"]="audio/3gpp",this.codecs.amr="audio/amr",
this.features.volume=!0,this.features.channels=1)
},__getPlayerById:function(a){
return this.__players&&void 0!==this.__players[a]?this.__players[a]:null
},__getClone:function(a,b){
for(var c in this.__clones){
var d=this.__clones[c];
if(null===d.isPlaying&&d.origin===a)return d
}if("[object Object]"===Object.prototype.toString.call(b)){
c={

};
for(var f in b)c[f]=b[f];
c.autoplay=!1;
f=new jukebox.Player(c,a);
f.isClone=!0;
f.wasReady=!1;
return this.__clones[f.id]=f
}return null
},loop:function(){
if(0!==this.__playersLength)if(this.__queue.length&&
this.__playersLength<this.features.channels){
var a=this.__queue[0],b=this.__getPlayerById(a.origin);
if(null!==b){
var c=this.__getClone(a.origin,b.settings);
null!==c&&(!0===this.features.volume&&(b=this.__players[a.origin])&&c.setVolume(b.getVolume()),this.add(c),c.play(a.pointer,!0))
}this.__queue.splice(0,1)
}else for(c in this.__queue.length&&1===this.features.channels&&(a=this.__queue[0],b=this.__getPlayerById(a.origin),null!==b&&b.play(a.pointer,!0),this.__queue.splice(0,1)),this.__players)a=this.__players[c],
b=a.getCurrentTime()||0,a.isPlaying&&!1===a.wasReady?a.wasReady=a.setCurrentTime(a.isPlaying.start):a.isPlaying&&!0===a.wasReady?b>a.isPlaying.end&&(!0===a.isPlaying.loop?a.play(a.isPlaying.start,!0):a.stop()):a.isClone&&null===a.isPlaying?this.remove(a):void 0!==a.backgroundMusic&&null===a.isPlaying&&b>a.backgroundMusic.end&&a.backgroundHackForiOS()
},getPlayableResource:function(a){
"[object Array]"!==Object.prototype.toString.call(a)&&(a=[a]);
for(var b=0,c=a.length;
b<c;
b++){
var d=a[b],f=d.match(/\.([^\.]*)$/)[1];

if(f&&this.codecs[f])return d
}return null
},add:function(a){
return a instanceof jukebox.Player&&void 0===this.__players[a.id]?(this.__playersLength++,this.__players[a.id]=a,!0):!1
},remove:function(a){
return a instanceof jukebox.Player&&void 0!==this.__players[a.id]?(this.__playersLength--,delete this.__players[a.id],!0):!1
},addToQueue:function(a,b){
return("string"===typeof a||"number"===typeof a)&&void 0!==this.__players[b]?(this.__queue.push({
pointer:a,origin:b
}),!0):!1
}
};
var MarketJS={

};

(function(){
function a(a,f,l,t){
try{
var y=window.XDomainRequest?new XDomainRequest:new XMLHttpRequest,s;
switch(a){
case "single-metric-write":s=b+"/metric/write/"+c+"/"+f+"/"+l;
break;
case "single-metric-read":s=b+"/metric/read/single/"+c+"/"+f;
break;
case "multi-metric-write":s=b+"/metric/write";
break;
case "multi-metric-read":s=b+"/metric/read/multi/"+c+"?"+f;
break;
case "leaderboard-read":s=b+"/leaderboard/read/"+c+"?"+f;
break;
case "leaderboard-write":break;
default:console.log("no mode found")
}y.onerror=
function(){
console.log(y.responseText)
};
y.onload=function(){
var a=JSON.parse(y.responseText);
t?(console.log("passing to callback ..."),t(a)):console.log(a)
};
window.XDomainRequest?y.open("GET",s):y.open("GET",s,!0);
y.send()
}catch(u){
console.log(u)
}
}var b="https://marketjs-gamecenter.appspot.com",c="";
MarketJS.Initialize=function(a){
c=a;
MarketJS.SingleMetric.Write("InitializeGame","1")
};
MarketJS.SingleMetric={
Write:function(b,c){
a("single-metric-write",b,c)
},Read:function(b){
a("single-metric-read",
b)
}
};
MarketJS.MultiMetric={
Write:function(a){
var f={

};
f.data=JSON.stringify(a);
f.game_key=c;
try{
$.post(b+"/metric/write",f,function(a){
console.log("Response: "+a)
})
}catch(l){
console.log(l)
}
},Read:function(b,c,l){
var t="";
for(i=0;
i<b.length;
i++)t+="metric_name=",t+=b[i],i!=b.length-1&&(t+="&");
t+=l?"&rank_ascending=yes":"&rank_ascending=no";
console.log(t);
a("multi-metric-read",t,0,c)
}
};
MarketJS.Player={

};
MarketJS.Player.Read={
Leaderboard:function(a,f,l){
a=b+"/read/player/game/leaderboard/"+a+"/"+f+
"/"+c;
f={

};
try{
$.get(a,f,l,"json")
}catch(t){
console.log(t)
}
}
};
MarketJS.Login={
Basic:function(a,f){
var l={

};
l.game_key=c;
l.login_method="basic";
for(var t in a)l[t]=a[t];
console.log("login payload:",l);
try{
$.post(b+"/login",l,f)
}catch(y){
console.log(y)
}
}
};
MarketJS.Leaderboard={
Write:function(a,f,l,t){
var y={

};
y.game_key=c;
y.player_key=a;
y.metric_name=f;
y.metric_value=l;
y.cumulative=t?"true":"false";
try{
$.post(b+"/write/leaderboard",y,function(a){
console.log("Response: "+a)
})
}catch(s){
console.log(s)
}
},
Read:function(b,c,l,t){
b="metric_name="+b+(c?"&rank_ascending=yes":"&rank_ascending=no");
b+="&metric_count=";
b+=l;
a("leaderboard-read",b,0,t)
}
};
MarketJS.Platform={
Read:function(){
var a=/iPhone/i.test(navigator.userAgent),b=/iPad/i.test(navigator.userAgent),c=/android/i.test(navigator.userAgent),t=/(iPhone|iPod|iPad).*AppleWebKit(?!.*Safari)/i.test(navigator.userAgent);
return a?"iPhone":b?"iPad":c?"Android":t?"WebView":"Web"
}
}
})();

function localJsonpCallback(a){
a.Error?console.log(a.Message):console.log(a)
}this.JSON||(this.JSON={

});

(function(){
function a(a){
return 10>a?"0"+a:a
}function b(a){
f.lastIndex=0;
return f.test(a)?'"'+a.replace(f,function(a){
var b=y[a];
return"string"===typeof b?b:"\\u"+("0000"+a.charCodeAt(0).toString(16)).slice(-4)
})+'"':'"'+a+'"'
}function c(a,d){
var j,f,r,v,y=l,E,C=d[a];
C&&"object"===typeof C&&"function"===typeof C.toJSON&&(C=C.toJSON(a));
"function"===typeof s&&(C=s.call(d,a,C));
switch(typeof C){
case "string":return b(C);
case "number":return isFinite(C)?String(C):"null";
case "boolean":case "null":return String(C);

case "object":if(!C)return"null";
l+=t;
E=[];
if("[object Array]"===Object.prototype.toString.apply(C)){
v=C.length;
for(j=0;
j<v;
j+=1)E[j]=c(j,C)||"null";
r=0===E.length?"[]":l?"[\n"+l+E.join(",\n"+l)+"\n"+y+"]":"["+E.join(",")+"]";
l=y;
return r
}if(s&&"object"===typeof s){
v=s.length;
for(j=0;
j<v;
j+=1)f=s[j],"string"===typeof f&&(r=c(f,C))&&E.push(b(f)+(l?": ":":")+r)
}else for(f in C)Object.hasOwnProperty.call(C,f)&&(r=c(f,C))&&E.push(b(f)+(l?": ":":")+r);
r=0===E.length?"{

}":l?"{
\n"+l+E.join(",\n"+l)+"\n"+
y+"
}":"{
"+E.join(",")+"
}";
l=y;
return r
}
}"function"!==typeof Date.prototype.toJSON&&(Date.prototype.toJSON=function(){
return isFinite(this.valueOf())?this.getUTCFullYear()+"-"+a(this.getUTCMonth()+1)+"-"+a(this.getUTCDate())+"T"+a(this.getUTCHours())+":"+a(this.getUTCMinutes())+":"+a(this.getUTCSeconds())+"Z":null
},String.prototype.toJSON=Number.prototype.toJSON=Boolean.prototype.toJSON=function(){
return this.valueOf()
});
var d=/[\u0000\u00ad\u0600-\u0604\u070f\u17b4\u17b5\u200c-\u200f\u2028-\u202f\u2060-\u206f\ufeff\ufff0-\uffff]/g,
f=/[\\\"\x00-\x1f\x7f-\x9f\u00ad\u0600-\u0604\u070f\u17b4\u17b5\u200c-\u200f\u2028-\u202f\u2060-\u206f\ufeff\ufff0-\uffff]/g,l,t,y={
"\b":"\\b","\t":"\\t","\n":"\\n","\f":"\\f","\r":"\\r",'"':'\\"',"\\":"\\\\"
},s;
"function"!==typeof JSON.stringify&&(JSON.stringify=function(a,b,d){
var f;
t=l="";
if("number"===typeof d)for(f=0;
f<d;
f+=1)t+=" ";
else"string"===typeof d&&(t=d);
if((s=b)&&"function"!==typeof b&&("object"!==typeof b||"number"!==typeof b.length))throw Error("JSON.stringify");
return c("",{
"":a
})
});

"function"!==typeof JSON.parse&&(JSON.parse=function(a,b){
function c(a,d){
var f,n,l=a[d];
if(l&&"object"===typeof l)for(f in l)Object.hasOwnProperty.call(l,f)&&(n=c(l,f),void 0!==n?l[f]=n:delete l[f]);
return b.call(a,d,l)
}var f;
a=String(a);
d.lastIndex=0;
d.test(a)&&(a=a.replace(d,function(a){
return"\\u"+("0000"+a.charCodeAt(0).toString(16)).slice(-4)
}));
if(/^[\],:{

}\s]*$/.test(a.replace(/\\(?:["\\\/bfnrt]|u[0-9a-fA-F]{
4
})/g,"@").replace(/"[^"\\\n\r]*"|true|false|null|-?\d+(?:\.\d*)?(?:[eE][+\-]?\d+)?/g,
"]").replace(/(?:^|:|,)(?:\s*\[)+/g,"")))return f=eval("("+a+")"),"function"===typeof b?c({
"":f
},""):f;
throw new SyntaxError("JSON.parse");

})
})();

(function(){
var a={

},b=null,c=!0,d=!1;
if("undefined"!==typeof AudioContext)b=new AudioContext;
else if("undefined"!==typeof webkitAudioContext)b=new webkitAudioContext;
else if("undefined"!==typeof Audio){
c=!1;
try{
new Audio
}catch(f){
d=!0
}
}else c=!1,d=!0;
if(c){
var l="undefined"===typeof b.createGain?b.createGainNode():b.createGain();
l.gain.value=1;
l.connect(b.destination)
}var t=function(){
this._volume=1;
this._muted=!1;
this.usingWebAudio=c;
this.noAudio=d;
this._howls=[]
};
t.prototype={
volume:function(a){
a=
parseFloat(a);
if(0<=a&&1>=a){
this._volume=a;
c&&(l.gain.value=a);
for(var b in this._howls)if(this._howls.hasOwnProperty(b)&&!1===this._howls[b]._webAudio)for(a=0;
a<this._howls[b]._audioNode.length;
a++)this._howls[b]._audioNode[a].volume=this._howls[b]._volume*this._volume;
return this
}return c?l.gain.value:this._volume
},mute:function(){
this._setMuted(!0);
return this
},unmute:function(){
this._setMuted(!1);
return this
},_setMuted:function(a){
this._muted=a;
c&&(l.gain.value=a?0:this._volume);
for(var b in this._howls)if(this._howls.hasOwnProperty(b)&&
!1===this._howls[b]._webAudio)for(var d=0;
d<this._howls[b]._audioNode.length;
d++)this._howls[b]._audioNode[d].muted=a
}
};
var y=new t,t=null;
if(!d)var t=new Audio,s={
mp3:!!t.canPlayType("audio/mpeg;
").replace(/^no$/,""),opus:!!t.canPlayType('audio/ogg;
 codecs="opus"').replace(/^no$/,""),ogg:!!t.canPlayType('audio/ogg;
 codecs="vorbis"').replace(/^no$/,""),wav:!!t.canPlayType('audio/wav;
 codecs="1"').replace(/^no$/,""),m4a:!!(t.canPlayType("audio/x-m4a;
")||t.canPlayType("audio/aac;
")).replace(/^no$/,
""),mp4:!!(t.canPlayType("audio/x-mp4;
")||t.canPlayType("audio/aac;
")).replace(/^no$/,""),weba:!!t.canPlayType('audio/webm;
 codecs="vorbis"').replace(/^no$/,"")
};
var u=function(a){
this._autoplay=a.autoplay||!1;
this._buffer=a.buffer||!1;
this._duration=a.duration||0;
this._format=a.format||null;
this._loop=a.loop||!1;
this._loaded=!1;
this._sprite=a.sprite||{

};
this._src=a.src||"";
this._pos3d=a.pos3d||[0,0,-0.5];
this._volume=void 0!==a.volume?a.volume:1;
this._urls=a.urls||[];
this._rate=a.rate||1;
this._onload=
[a.onload||function(){

}];
this._onloaderror=[a.onloaderror||function(){

}];
this._onend=[a.onend||function(){

}];
this._onpause=[a.onpause||function(){

}];
this._onplay=[a.onplay||function(){

}];
this._onendTimer=[];
this._webAudio=c&&!this._buffer;
this._audioNode=[];
this._webAudio&&this._setupAudioNode();
y._howls.push(this);
this.load()
};
u.prototype={
load:function(){
var c=this,f=null;
if(!d){
for(var r=0;
r<c._urls.length;
r++){
var l,t;
if(c._format)l=c._format;
else if(t=c._urls[r].toLowerCase().split("?")[0],l=
(l=t.match(/.+\.([^?]+)(\?|$)/))&&2<=l.length?l:t.match(/data\:audio\/([^?]+);
/))l=l[1];
else{
c.on("loaderror");
return
}if(s[l]){
f=c._urls[r];
break
}
}if(f){
c._src=f;
if(c._webAudio){
var u=f;
if(u in a)c._duration=a[u].duration,z(c);
else{
var C=new XMLHttpRequest;
C.open("GET",u,!0);
C.responseType="arraybuffer";
C.onload=function(){
b.decodeAudioData(C.response,function(b){
b&&(a[u]=b,z(c,b))
},function(){
c.on("loaderror")
})
};
C.onerror=function(){
c._webAudio&&(c._buffer=!0,c._webAudio=!1,c._audioNode=[],delete c._gainNode,
c.load())
};
try{
C.send()
}catch(Wa){
C.onerror()
}
}
}else{
var F=new Audio;
c._audioNode.push(F);
F.src=f;
F._pos=0;
F.preload="auto";
F.volume=y._muted?0:c._volume*y.volume();
a[f]=c;
var N=function(){
c._duration=Math.ceil(10*F.duration)/10;
0===Object.getOwnPropertyNames(c._sprite).length&&(c._sprite={
_default:[0,1E3*c._duration]
});
c._loaded||(c._loaded=!0,c.on("load"));
c._autoplay&&c.play();
F.removeEventListener("canplaythrough",N,!1)
};
F.addEventListener("canplaythrough",N,!1);
F.load()
}return c
}
}c.on("loaderror")
},
urls:function(a){
return a?(this.stop(),this._urls="string"===typeof a?[a]:a,this._loaded=!1,this.load(),this):this._urls
},play:function(c,d){
var f=this;
"function"===typeof c&&(d=c);
if(!c||"function"===typeof c)c="_default";
if(!f._loaded)return f.on("load",function(){
f.play(c,d)
}),f;
if(!f._sprite[c])return"function"===typeof d&&d(),f;
f._inactiveNode(function(l){
l._sprite=c;
var s=0<l._pos?l._pos:f._sprite[c][0]/1E3,t=f._sprite[c][1]/1E3-l._pos,u=!(!f._loop&&!f._sprite[c][2]),z="string"===typeof d?d:
Math.round(Date.now()*Math.random())+"",F,N={
id:z,sprite:c,loop:u
};
F=setTimeout(function(){
!f._webAudio&&u&&f.stop(N.id,N.timer).play(c,N.id);
f._webAudio&&!u&&(f._nodeById(N.id).paused=!0,f._nodeById(N.id)._pos=0);
!f._webAudio&&!u&&f.stop(N.id,N.timer);
f.on("end",z)
},1E3*t);
f._onendTimer.push(F);
N.timer=f._onendTimer[f._onendTimer.length-1];
if(f._webAudio){
F=f._sprite[c][0]/1E3;
var K=f._sprite[c][1]/1E3;
l.id=z;
l.paused=!1;
F=[u,F,K];
K=f._nodeById(z);
K.bufferSource=b.createBufferSource();
K.bufferSource.buffer=
a[f._src];
K.bufferSource.connect(K.panner);
K.bufferSource.loop=F[0];
F[0]&&(K.bufferSource.loopStart=F[1],K.bufferSource.loopEnd=F[1]+F[2]);
K.bufferSource.playbackRate.value=f._rate;
f._playStart=b.currentTime;
l.gain.value=f._volume;
"undefined"===typeof l.bufferSource.start?l.bufferSource.noteGrainOn(0,s,t):l.bufferSource.start(0,s,t)
}else if(4===l.readyState)l.id=z,l.currentTime=s,l.muted=y._muted,l.volume=f._volume*y.volume(),setTimeout(function(){
l.play()
},0);
else{
f._clearEndTimer(F);
var ya=c,la=
d,ra=function(){
f.play(ya,la);
l.removeEventListener("canplaythrough",ra,!1)
};
l.addEventListener("canplaythrough",ra,!1);
return f
}f.on("play");
"function"===typeof d&&d(z);
return f
});
return f
},pause:function(a,b){
var c=this;
if(!c._loaded)return c.on("play",function(){
c.pause(a)
}),c;
c._clearEndTimer(b||0);
var d=a?c._nodeById(a):c._activeNode();
if(d)if(d._pos=c.pos(null,a),c._webAudio){
if(!d.bufferSource||d.paused)return c;
d.paused=!0;
"undefined"===typeof d.bufferSource.stop?d.bufferSource.noteOff(0):
d.bufferSource.stop(0)
}else d.pause();
c.on("pause");
return c
},stop:function(a,b){
var c=this;
if(!c._loaded)return c.on("play",function(){
c.stop(a)
}),c;
c._clearEndTimer(b||0);
var d=a?c._nodeById(a):c._activeNode();
if(d)if(d._pos=0,c._webAudio){
if(!d.bufferSource||d.paused)return c;
d.paused=!0;
"undefined"===typeof d.bufferSource.stop?d.bufferSource.noteOff(0):d.bufferSource.stop(0)
}else d.pause(),d.currentTime=0;
return c
},mute:function(a){
var b=this;
if(!b._loaded)return b.on("play",function(){
b.mute(a)
}),
b;
var c=a?b._nodeById(a):b._activeNode();
c&&(b._webAudio?c.gain.value=0:c.volume=0);
return b
},unmute:function(a){
var b=this;
if(!b._loaded)return b.on("play",function(){
b.unmute(a)
}),b;
var c=a?b._nodeById(a):b._activeNode();
c&&(b._webAudio?c.gain.value=b._volume:c.volume=b._volume);
return b
},volume:function(a,b){
var c=this;
a=parseFloat(a);
if(0<=a&&1>=a){
c._volume=a;
if(!c._loaded)return c.on("play",function(){
c.volume(a,b)
}),c;
var d=b?c._nodeById(b):c._activeNode();
d&&(c._webAudio?d.gain.value=a:d.volume=
a*y.volume());
return c
}return c._volume
},loop:function(a){
return"boolean"===typeof a?(this._loop=a,this):this._loop
},sprite:function(a){
return"object"===typeof a?(this._sprite=a,this):this._sprite
},pos:function(a,c){
var d=this;
if(!d._loaded)return d.on("load",function(){
d.pos(a)
}),"number"===typeof a?d:d._pos||0;
a=parseFloat(a);
var f=c?d._nodeById(c):d._activeNode();
if(f)return 0<=a?(d.pause(c),f._pos=a,d.play(f._sprite,c),d):d._webAudio?f._pos+(b.currentTime-d._playStart):f.currentTime;
if(0<=a)return d;

for(f=0;
f<d._audioNode.length;
f++)if(d._audioNode[f].paused&&4===d._audioNode[f].readyState)return d._webAudio?d._audioNode[f]._pos:d._audioNode[f].currentTime
},pos3d:function(a,b,c,d){
var f=this;
b="undefined"===typeof b||!b?0:b;
c="undefined"===typeof c||!c?-0.5:c;
if(!f._loaded)return f.on("play",function(){
f.pos3d(a,b,c,d)
}),f;
if(0<=a||0>a){
if(f._webAudio){
var l=d?f._nodeById(d):f._activeNode();
l&&(f._pos3d=[a,b,c],l.panner.setPosition(a,b,c))
}
}else return f._pos3d;
return f
},fade:function(a,b,c,
d,f){
var l=this,s=Math.abs(a-b),t=a>b?"down":"up",s=s/0.01,u=c/s;
if(!l._loaded)return l.on("load",function(){
l.fade(a,b,c,d,f)
}),l;
l.volume(a,f);
for(var z=1;
z<=s;
z++)(function(){
var a=Math.round(1E3*(l._volume+("up"===t?0.01:-0.01)*z))/1E3;
setTimeout(function(){
l.volume(a,f);
a===b&&d&&d()
},u*z)
})()
},fadeIn:function(a,b,c){
return this.volume(0).play().fade(0,a,b,c)
},fadeOut:function(a,b,c,d){
var f=this;
return f.fade(f._volume,a,b,function(){
c&&c();
f.pause(d);
f.on("end")
},d)
},_nodeById:function(a){
for(var b=
this._audioNode[0],c=0;
c<this._audioNode.length;
c++)if(this._audioNode[c].id===a){
b=this._audioNode[c];
break
}return b
},_activeNode:function(){
for(var a=null,b=0;
b<this._audioNode.length;
b++)if(!this._audioNode[b].paused){
a=this._audioNode[b];
break
}this._drainPool();
return a
},_inactiveNode:function(a){
for(var b=null,c=0;
c<this._audioNode.length;
c++)if(this._audioNode[c].paused&&4===this._audioNode[c].readyState){
a(this._audioNode[c]);
b=!0;
break
}this._drainPool();
if(!b){
var d;
this._webAudio?(d=this._setupAudioNode(),
a(d)):(this.load(),d=this._audioNode[this._audioNode.length-1],d.addEventListener("loadedmetadata",function(){
a(d)
}))
}
},_drainPool:function(){
var a=0,b;
for(b=0;
b<this._audioNode.length;
b++)this._audioNode[b].paused&&a++;
for(b=this._audioNode.length-1;
0<=b&&!(5>=a);
b--)this._audioNode[b].paused&&(this._webAudio&&this._audioNode[b].disconnect(0),a--,this._audioNode.splice(b,1))
},_clearEndTimer:function(a){
a=this._onendTimer.indexOf(a);
a=0<=a?a:0;
this._onendTimer[a]&&(clearTimeout(this._onendTimer[a]),
this._onendTimer.splice(a,1))
},_setupAudioNode:function(){
var a=this._audioNode,c=this._audioNode.length;
a[c]="undefined"===typeof b.createGain?b.createGainNode():b.createGain();
a[c].gain.value=this._volume;
a[c].paused=!0;
a[c]._pos=0;
a[c].readyState=4;
a[c].connect(l);
a[c].panner=b.createPanner();
a[c].panner.setPosition(this._pos3d[0],this._pos3d[1],this._pos3d[2]);
a[c].panner.connect(a[c]);
return a[c]
},on:function(a,b){
var c=this["_on"+a];
if("function"===typeof b)c.push(b);
else for(var d=0;
d<c.length;
d++)b?
c[d].call(this,b):c[d].call(this);
return this
},off:function(a,b){
for(var c=this["_on"+a],d=b.toString(),f=0;
f<c.length;
f++)if(d===c[f].toString()){
c.splice(f,1);
break
}return this
},unload:function(){
for(var b=this._audioNode,c=0;
c<this._audioNode.length;
c++)b[c].paused||this.stop(b[c].id),this._webAudio?b[c].disconnect(0):b[c].src="";
b=y._howls.indexOf(this);
null!==b&&0<=b&&y._howls.splice(b,1);
delete a[this._src]
}
};
if(c)var z=function(a,b){
a._duration=b?b.duration:a._duration;
0===Object.getOwnPropertyNames(a._sprite).length&&
(a._sprite={
_default:[0,1E3*a._duration]
});
a._loaded||(a._loaded=!0,a.on("load"));
a._autoplay&&a.play()
};
"function"===typeof define&&define.amd&&define(function(){
return{
Howler:y,Howl:u
}
});
"undefined"!==typeof exports&&(exports.Howler=y,exports.Howl=u);
window.Howler=y;
window.Howl=u
})();

(function(a){
Number.prototype.map=function(a,b,c,d){
return c+(d-c)*((this-a)/(b-a))
};
Number.prototype.limit=function(a,b){
return Math.min(b,Math.max(a,this))
};
Number.prototype.round=function(a){
a=Math.pow(10,a||0);
return Math.round(this*a)/a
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
Array.prototype.erase=function(a){
for(var b=this.length;
b--;
)this[b]===a&&this.splice(b,1);
return this
};
Array.prototype.random=function(){
return this[Math.floor(Math.random()*this.length)]
};
Function.prototype.bind=Function.prototype.bind||function(a){
var b=this;
return function(){
var c=Array.prototype.slice.call(arguments);
return b.apply(a||null,c)
}
};
a.ig={
game:null,debug:null,version:"1.20",global:a,modules:{

},resources:[],ready:!1,baked:!1,nocache:"",ua:{

},prefix:a.ImpactPrefix||"",
lib:"lib/",_current:null,_loadQueue:[],_waitForOnload:0,$:function(a){
return"#"==a.charAt(0)?document.getElementById(a.substr(1)):document.getElementsByTagName(a)
},$new:function(a){
return document.createElement(a)
},copy:function(a){
if(!a||"object"!=typeof a||a instanceof HTMLElement||a instanceof ig.Class)return a;
if(a instanceof Array)for(var b=[],c=0,d=a.length;
c<d;
c++)b[c]=ig.copy(a[c]);
else for(c in b={

},a)b[c]=ig.copy(a[c]);
return b
},merge:function(a,b){
for(var c in b){
var d=b[c];
if("object"!=
typeof d||d instanceof HTMLElement||d instanceof ig.Class)a[c]=d;
else{
if(!a[c]||"object"!=typeof a[c])a[c]=d instanceof Array?[]:{

};
ig.merge(a[c],d)
}
}return a
},ksort:function(a){
if(!a||"object"!=typeof a)return[];
var b=[],c=[],d;
for(d in a)b.push(d);
b.sort();
for(d=0;
d<b.length;
d++)c.push(a[b[d]]);
return c
},module:function(a){
if(ig._current)throw"Module '"+ig._current.name+"' defines nothing";
if(ig.modules[a]&&ig.modules[a].body)throw"Module '"+a+"' is already defined";
ig._current={
name:a,requires:[],
loaded:!1,body:null
};
ig.modules[a]=ig._current;
ig._loadQueue.push(ig._current);
return ig
},requires:function(){
ig._current.requires=Array.prototype.slice.call(arguments);
return ig
},defines:function(a){
ig._current.body=a;
ig._current=null;
ig._initDOMReady()
},addResource:function(a){
ig.resources.push(a)
},setNocache:function(a){
ig.nocache=a?"?"+Date.now():""
},log:function(){

},assert:function(){

},show:function(){

},mark:function(){

},_loadScript:function(a,b){
ig.modules[a]={
name:a,requires:[],loaded:!1,body:null
};

ig._waitForOnload++;
var c=ig.prefix+ig.lib+a.replace(/\./g,"/")+".js"+ig.nocache,d=ig.$new("script");
d.type="text/javascript";
d.src=c;
d.onload=function(){
ig._waitForOnload--;
ig._execModules()
};
d.onerror=function(){
throw"Failed to load module "+a+" at "+c+" required from "+b;

};
ig.$("head")[0].appendChild(d)
},_execModules:function(){
for(var a=!1,b=0;
b<ig._loadQueue.length;
b++){
for(var c=ig._loadQueue[b],d=!0,f=0;
f<c.requires.length;
f++){
var l=c.requires[f];
ig.modules[l]?ig.modules[l].loaded||(d=!1):
(d=!1,ig._loadScript(l,c.name))
}d&&c.body&&(ig._loadQueue.splice(b,1),c.loaded=!0,c.body(),a=!0,b--)
}if(a)ig._execModules();
else if(!ig.baked&&0==ig._waitForOnload&&0!=ig._loadQueue.length){
a=[];
for(b=0;
b<ig._loadQueue.length;
b++){
d=[];
l=ig._loadQueue[b].requires;
for(f=0;
f<l.length;
f++)c=ig.modules[l[f]],(!c||!c.loaded)&&d.push(l[f]);
a.push(ig._loadQueue[b].name+" (requires: "+d.join(", ")+")")
}throw"Unresolved (circular?) dependencies. Most likely there's a name/path mismatch for one of the listed modules:\n"+
a.join("\n");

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
ig.ua.pixelRatio=a.devicePixelRatio||1;
ig.ua.viewport={
width:a.innerWidth,height:a.innerHeight
};
ig.ua.screen={
width:a.screen.availWidth*ig.ua.pixelRatio,height:a.screen.availHeight*ig.ua.pixelRatio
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
ig.ua.mobile=ig.ua.iOS||ig.ua.android||ig.ua.iOS6;
ig.ua.winPhone=/Windows Phone/i.test(navigator.userAgent);
ig.ua.touchDevice="ontouchstart"in a||a.navigator.msMaxTouchPoints;
ig.ua.mobile=ig.ua.iOS||ig.ua.android||ig.ua.iOS6||ig.ua.winPhone||/mobile/i.test(navigator.userAgent)
},_initDOMReady:function(){
ig.modules["dom.ready"]?ig._execModules():(ig._boot(),ig.modules["dom.ready"]={
requires:[],loaded:!1,body:null
},ig._waitForOnload++,"complete"===document.readyState?
ig._DOMReady():(document.addEventListener("DOMContentLoaded",ig._DOMReady,!1),a.addEventListener("load",ig._DOMReady,!1)))
}
};
for(var b=["ms","moz","webkit","o"],c=0;
c<b.length&&!a.requestAnimationFrame;
c++)a.requestAnimationFrame=a[b[c]+"RequestAnimationFrame"];
if(a.requestAnimationFrame){
var d=1,f={

};
a.ig.setAnimation=function(b,c){
var l=d++;
f[l]=!0;
var j=function(){
f[l]&&(a.requestAnimationFrame(j,c),b())
};
a.requestAnimationFrame(j,c);
return l
};
a.ig.clearAnimation=function(a){
delete f[a]
}
}else a.ig.setAnimation=
function(b){
return a.setInterval(b,1E3/60)
},a.ig.clearAnimation=function(b){
a.clearInterval(b)
};
var l=!1,t=/xyz/.test(function(){
xyz
})?/\bparent\b/:/.*/;
a.ig.Class=function(){

};
var y=function(a){
var b=this.prototype,c={

},d;
for(d in a)"function"==typeof a[d]&&"function"==typeof b[d]&&t.test(a[d])?(c[d]=b[d],b[d]=function(a,b){
return function(){
var d=this.parent;
this.parent=c[a];
var f=b.apply(this,arguments);
this.parent=d;
return f
}
}(d,a[d])):b[d]=a[d]
};
a.ig.Class.extend=function(b){
function c(){
if(!l){
if(this.staticInstantiate){
var a=
this.staticInstantiate.apply(this,arguments);
if(a)return a
}for(var b in this)"object"==typeof this[b]&&(this[b]=ig.copy(this[b]));
this.init&&this.init.apply(this,arguments)
}return this
}var d=this.prototype;
l=!0;
var f=new this;
l=!1;
for(var n in b)f[n]="function"==typeof b[n]&&"function"==typeof d[n]&&t.test(b[n])?function(a,b){
return function(){
var c=this.parent;
this.parent=d[a];
var f=b.apply(this,arguments);
this.parent=c;
return f
}
}(n,b[n]):b[n];
c.prototype=f;
c.constructor=c;
c.extend=a.ig.Class.extend;

c.inject=y;
return c
}
})(window);
ig.baked=!0;

ig.module("impact.image").defines(function(){
ig.Image=ig.Class.extend({
data:null,width:0,height:0,loaded:!1,failed:!1,loadCallback:null,path:"",staticInstantiate:function(a){
return ig.Image.cache[a]||null
},init:function(a){
this.path=a;
this.load()
},load:function(a){
this.loaded?a&&a(this.path,!0):(!this.loaded&&ig.ready?(this.loadCallback=a||null,this.data=new Image,this.data.onload=this.onload.bind(this),this.data.onerror=this.onerror.bind(this),this.data.src=ig.prefix+this.path+ig.nocache):ig.addResource(this),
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
},resize:function(a){
var b=this.width*a,c=this.height*a,d=ig.$new("canvas");

d.width=this.width;
d.height=this.height;
d=d.getContext("2d");
d.drawImage(this.data,0,0,this.width,this.height,0,0,this.width,this.height);
var d=d.getImageData(0,0,this.width,this.height),f=ig.$new("canvas");
f.width=b;
f.height=c;
for(var l=f.getContext("2d"),t=l.getImageData(0,0,b,c),y=0;
y<c;
y++)for(var s=0;
s<b;
s++){
var u=4*(Math.floor(y/a)*this.width+Math.floor(s/a)),z=4*(y*b+s);
t.data[z]=d.data[u];
t.data[z+1]=d.data[u+1];
t.data[z+2]=d.data[u+2];
t.data[z+3]=d.data[u+3]
}l.putImageData(t,0,0);
this.data=
f
},draw:function(a,b,c,d,f,l){
if(this.loaded){
var t=ig.system.scale;
f=(f?f:this.width)*t;
l=(l?l:this.height)*t;
ig.system.context.drawImage(this.data,c?c*t:0,d?d*t:0,f,l,ig.system.getDrawPos(a),ig.system.getDrawPos(b),f,l);
ig.Image.drawCount++
}
},drawTile:function(a,b,c,d,f,l,t){
f=f?f:d;
if(this.loaded&&!(d>this.width||f>this.height)){
var y=ig.system.scale,s=Math.floor(d*y),u=Math.floor(f*y),z=l?-1:1,j=t?-1:1;
if(l||t)ig.system.context.save(),ig.system.context.scale(z,j);
ig.system.context.drawImage(this.data,
Math.floor(c*d)%this.width*y,Math.floor(c*d/this.width)*f*y,s,u,ig.system.getDrawPos(a)*z-(l?s:0),ig.system.getDrawPos(b)*j-(t?u:0),s,u);
(l||t)&&ig.system.context.restore();
ig.Image.drawCount++
}
}
});
ig.Image.drawCount=0;
ig.Image.cache={

};
ig.Image.reloadCache=function(){
for(var a in ig.Image.cache)ig.Image.cache[a].reload()
}
});
ig.baked=!0;

ig.module("impact.font").requires("impact.image").defines(function(){
ig.Font=ig.Image.extend({
widthMap:[],indices:[],firstChar:32,alpha:1,letterSpacing:1,lineSpacing:0,onload:function(a){
this._loadMetrics(this.data);
this.parent(a)
},widthForString:function(a){
if(-1!==a.indexOf("\n")){
a=a.split("\n");
for(var b=0,c=0;
c<a.length;
c++)b=Math.max(b,this._widthForLine(a[c]));
return b
}return this._widthForLine(a)
},_widthForLine:function(a){
for(var b=0,c=0;
c<a.length;
c++)b+=this.widthMap[a.charCodeAt(c)-this.firstChar]+
this.letterSpacing;
return b
},heightForString:function(a){
return a.split("\n").length*(this.height+this.lineSpacing)
},draw:function(a,b,c,d){
"string"!=typeof a&&(a=a.toString());
if(-1!==a.indexOf("\n")){
a=a.split("\n");
for(var f=this.height+this.lineSpacing,l=0;
l<a.length;
l++)this.draw(a[l],b,c+l*f,d)
}else{
if(d==ig.Font.ALIGN.RIGHT||d==ig.Font.ALIGN.CENTER)l=this._widthForLine(a),b-=d==ig.Font.ALIGN.CENTER?l/2:l;
1!==this.alpha&&(ig.system.context.globalAlpha=this.alpha);
for(l=0;
l<a.length;
l++)d=a.charCodeAt(l),
b+=this._drawChar(d-this.firstChar,b,c);
1!==this.alpha&&(ig.system.context.globalAlpha=1);
ig.Image.drawCount+=a.length
}
},_drawChar:function(a,b,c){
if(!this.loaded||0>a||a>=this.indices.length)return 0;
var d=ig.system.scale,f=this.widthMap[a]*d,l=(this.height-2)*d;
ig.system.context.drawImage(this.data,this.indices[a]*d,0,f,l,ig.system.getDrawPos(b),ig.system.getDrawPos(c),f,l);
return this.widthMap[a]+this.letterSpacing
},_loadMetrics:function(a){
this.height=a.height-1;
this.widthMap=[];
this.indices=
[];
var b=ig.$new("canvas");
b.width=a.width;
b.height=a.height;
b=b.getContext("2d");
b.drawImage(a,0,0);
for(var b=b.getImageData(0,a.height-1,a.width,1),c=0,d=0,f=0;
f<a.width;
f++){
var l=4*f+3;
0!=b.data[l]?d++:0==b.data[l]&&d&&(this.widthMap.push(d),this.indices.push(f-d),c++,d=0)
}this.widthMap.push(d);
this.indices.push(f-d)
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
for(var a=new Audio,b=0;
b<ig.Sound.use.length;
b++){
var c=ig.Sound.use[b];
if(a.canPlayType(c.mime)){
this.format=c;
break
}
}this.format||(ig.Sound.enabled=!1)
},load:function(a,b,c){
var d=ig.prefix+a.replace(/[^\.]+$/,this.format.ext)+ig.nocache;
if(this.clips[a]){
if(b&&this.clips[a].length<ig.Sound.channels)for(b=this.clips[a].length;
b<ig.Sound.channels;
b++){
var f=new Audio(d);
f.load();

this.clips[a].push(f)
}return this.clips[a][0]
}var l=new Audio(d);
c&&(l.addEventListener("canplaythrough",function y(b){
l.removeEventListener("canplaythrough",y,!1);
c(a,!0,b)
},!1),l.addEventListener("error",function(b){
c(a,!0,b)
},!1));
l.preload="auto";
l.load();
this.clips[a]=[l];
if(b)for(b=1;
b<ig.Sound.channels;
b++)f=new Audio(d),f.load(),this.clips[a].push(f);
return l
},get:function(a){
a=this.clips[a];
for(var b=0,c;
c=a[b++];
)if(c.paused||c.ended)return c.ended&&(c.currentTime=0),c;
a[0].pause();
a[0].currentTime=
0;
return a[0]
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
},add:function(a,b){
if(ig.Sound.enabled){
var c=ig.soundManager.load(a instanceof ig.Sound?a.path:a,!1);
c.loop=this._loop;
c.volume=this._volume;
c.addEventListener("ended",this._endedCallbackBound,!1);
this.tracks.push(c);
b&&(this.namedTracks[b]=c);
this.currentTrack||(this.currentTrack=
c)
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
}catch(a){
console.log(a)
}
}
},play:function(a){
if(a&&this.namedTracks[a])a=this.namedTracks[a],a!=this.currentTrack&&
(this.stop(),this.currentTrack=a);
else if(!this.currentTrack)return;
this.currentTrack.play()
},getLooping:function(){
return this._loop
},setLooping:function(a){
this._loop=a;
for(var b in this.tracks)this.tracks[b].loop=a
},getVolume:function(){
return this._volume
},setVolume:function(a){
this._volume=a.limit(0,1);
for(var b in this.tracks)this.tracks[b].volume=this._volume
},fadeOut:function(a){
this.currentTrack&&(clearInterval(this._fadeInterval),this.fadeTimer=new ig.Timer(a),this._fadeInterval=setInterval(this._fadeStep.bind(this),
50))
},_fadeStep:function(){
var a=this.fadeTimer.delta().map(-this.fadeTimer.target,0,1,0).limit(0,1)*this._volume;
0.01>=a?(this.stop(),this.currentTrack.volume=this._volume,clearInterval(this._fadeInterval)):this.currentTrack.volume=a
},_endedCallback:function(){
this._loop?this.play():this.next()
}
});
ig.Sound=ig.Class.extend({
path:"",volume:1,currentClip:null,multiChannel:!0,init:function(a,b){
this.path=a;
this.multiChannel=!1!==b;
this.load()
},load:function(a){
ig.Sound.enabled?ig.ready?ig.soundManager.load(this.path,
this.multiChannel,a):ig.addResource(this):a&&a(this.path,!0)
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
resources:[],gameClass:null,status:0,done:!1,_unloaded:[],_drawStatus:0,_intervalId:0,_loadCallbackBound:null,init:function(a,b){
this.gameClass=a;
this.resources=b;
this._loadCallbackBound=this._loadCallback.bind(this);
for(var c=0;
c<this.resources.length;
c++)this._unloaded.push(this.resources[c].path)
},load:function(){
ig.system.clear("#000");
if(this.resources.length){
for(var a=
0;
a<this.resources.length;
a++)this.loadResource(this.resources[a]);
this._intervalId=setInterval(this.draw.bind(this),16)
}else this.end()
},loadResource:function(a){
a.load(this._loadCallbackBound)
},end:function(){
this.done||(this.done=!0,clearInterval(this._intervalId))
},draw:function(){

},_loadCallback:function(a,b){
if(b)this._unloaded.erase(a);
else throw"Failed to load resource: "+a;
this.status=1-this._unloaded.length/this.resources.length;
0==this._unloaded.length&&setTimeout(this.end.bind(this),250)
}
})
});

ig.baked=!0;

ig.module("impact.timer").defines(function(){
ig.Timer=ig.Class.extend({
target:0,base:0,last:0,pausedAt:0,init:function(a){
this.last=this.base=ig.Timer.time;
this.target=a||0
},set:function(a){
this.target=a||0;
this.base=ig.Timer.time;
this.pausedAt=0
},reset:function(){
this.base=ig.Timer.time;
this.pausedAt=0
},tick:function(){
var a=ig.Timer.time-this.last;
this.last=ig.Timer.time;
return this.pausedAt?0:a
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
var a=Date.now();
ig.Timer.time+=Math.min((a-ig.Timer._last)/1E3,ig.Timer.maxStep)*ig.Timer.timeScale;
ig.Timer._last=a
}
});
ig.baked=!0;

ig.module("impact.system").requires("impact.timer","impact.image").defines(function(){
ig.System=ig.Class.extend({
fps:30,width:320,height:240,realWidth:320,realHeight:240,scale:1,tick:0,animationId:0,newGameClass:null,running:!1,delegate:null,clock:null,canvas:null,context:null,init:function(a,b,c,d,f){
this.fps=b;
this.clock=new ig.Timer;
this.canvas=ig.$(a);
this.resize(c,d,f);
this.context=this.canvas.getContext("2d");
this.getDrawPos=ig.System.drawMode
},resize:function(a,b,c){
this.width=a;
this.height=
b;
this.scale=c||this.scale;
this.realWidth=this.width*this.scale;
this.realHeight=this.height*this.scale;
this.canvas.width=this.realWidth;
this.canvas.height=this.realHeight
},setGame:function(a){
this.running?this.newGameClass=a:this.setGameNow(a)
},setGameNow:function(a){
ig.game=new a;
ig.system.setDelegate(ig.game)
},setDelegate:function(a){
if("function"==typeof a.run)this.delegate=a,this.startRunLoop();
else throw"System.setDelegate: No run() function in object";

},stopRunLoop:function(){
ig.clearAnimation(this.animationId);

this.running=!1
},startRunLoop:function(){
this.stopRunLoop();
this.animationId=ig.setAnimation(this.run.bind(this),this.canvas);
this.running=!0
},clear:function(a){
this.context.fillStyle=a;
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
AUTHENTIC:function(a){
return Math.round(a)*
this.scale
},SMOOTH:function(a){
return Math.round(a*this.scale)
},SUBPIXEL:function(a){
return a*this.scale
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
var a=this.mousewheel.bind(this);
ig.system.canvas.addEventListener("mousewheel",a,!1);
ig.system.canvas.addEventListener("DOMMouseScroll",a,!1);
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
},mousewheel:function(a){
var b=this.bindings[0<(a.wheelDelta?a.wheelDelta:-1*a.detail)?ig.KEY.MWHEEL_UP:ig.KEY.MWHEEL_DOWN];
b&&(this.actions[b]=!0,this.presses[b]=!0,this.delayedKeyup[b]=!0,a.stopPropagation(),a.preventDefault())
},mousemove:function(a){
for(var b=
ig.system.canvas,c=0,d=0;
null!=b;
)c+=b.offsetLeft,d+=b.offsetTop,b=b.offsetParent;
var b=a.pageX,f=a.pageY;
a.touches&&(b=a.touches[0].clientX,f=a.touches[0].clientY);
this.mouse.x=(b-c)/ig.system.scale;
this.mouse.y=(f-d)/ig.system.scale
},contextmenu:function(a){
this.bindings[ig.KEY.MOUSE2]&&(a.stopPropagation(),a.preventDefault())
},keydown:function(a){
if("text"!=a.target.type){
var b="keydown"==a.type?a.keyCode:2==a.button?ig.KEY.MOUSE2:ig.KEY.MOUSE1;
("touchstart"==a.type||"mousedown"==a.type)&&this.mousemove(a);

if(b=this.bindings[b])this.actions[b]=!0,this.locks[b]||(this.presses[b]=!0,this.locks[b]=!0),a.stopPropagation(),a.preventDefault()
}
},keyup:function(a){
if("text"!=a.target.type){
var b=this.bindings["keyup"==a.type?a.keyCode:2==a.button?ig.KEY.MOUSE2:ig.KEY.MOUSE1];
b&&(this.delayedKeyup[b]=!0,a.stopPropagation(),a.preventDefault())
}
},devicemotion:function(a){
this.accel=a.accelerationIncludingGravity
},bind:function(a,b){
0>a?this.initMouse():0<a&&this.initKeyboard();
this.bindings[a]=b
},bindTouch:function(a,
b){
var c=ig.$(a),d=this;
c.addEventListener("touchstart",function(a){
d.touchStart(a,b)
},!1);
c.addEventListener("touchend",function(a){
d.touchEnd(a,b)
},!1)
},unbind:function(a){
this.delayedKeyup[this.bindings[a]]=!0;
this.bindings[a]=null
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
},state:function(a){
return this.actions[a]
},pressed:function(a){
return this.presses[a]
},released:function(a){
return this.delayedKeyup[a]
},clearPressed:function(){
for(var a in this.delayedKeyup)this.actions[a]=
!1,this.locks[a]=!1;
this.delayedKeyup={

};
this.presses={

}
},touchStart:function(a,b){
this.actions[b]=!0;
this.presses[b]=!0;
a.stopPropagation();
a.preventDefault();
return!1
},touchEnd:function(a,b){
this.delayedKeyup[b]=!0;
a.stopPropagation();
a.preventDefault();
return!1
}
})
});
ig.baked=!0;

ig.module("impact.impact").requires("dom.ready","impact.loader","impact.system","impact.input","impact.sound").defines(function(){
ig.main=function(a,b,c,d,f,l,t){
ig.system=new ig.System(a,c,d,f,l||1);
ig.input=new ig.Input;
ig.soundManager=new ig.SoundManager;
ig.music=new ig.Music;
ig.ready=!0;
(new (t||ig.Loader)(b,ig.resources)).load()
}
});
ig.baked=!0;

ig.module("impact.animation").requires("impact.timer","impact.image").defines(function(){
ig.AnimationSheet=ig.Class.extend({
width:8,height:8,image:null,init:function(a,b,c){
this.width=b;
this.height=c;
this.image=new ig.Image(a)
}
});
ig.Animation=ig.Class.extend({
sheet:null,timer:null,sequence:[],flip:{
x:!1,y:!1
},pivot:{
x:0,y:0
},frame:0,tile:0,loopCount:0,alpha:1,angle:0,init:function(a,b,c,d){
this.sheet=a;
this.pivot={
x:a.width/2,y:a.height/2
};
this.timer=new ig.Timer;
this.frameTime=b;
this.sequence=c;

this.stop=!!d;
this.tile=this.sequence[0]
},rewind:function(){
this.timer.reset();
this.loopCount=0;
this.tile=this.sequence[0];
return this
},gotoFrame:function(a){
this.timer.set(this.frameTime*-a);
this.update()
},gotoRandomFrame:function(){
this.gotoFrame(Math.floor(Math.random()*this.sequence.length))
},update:function(){
var a=Math.floor(this.timer.delta()/this.frameTime);
this.loopCount=Math.floor(a/this.sequence.length);
this.frame=this.stop&&0<this.loopCount?this.sequence.length-1:a%this.sequence.length;

this.tile=this.sequence[this.frame]
},draw:function(a,b){
var c=Math.max(this.sheet.width,this.sheet.height);
a>ig.system.width||b>ig.system.height||(0>a+c||0>b+c)||(1!=this.alpha&&(ig.system.context.globalAlpha=this.alpha),0==this.angle?this.sheet.image.drawTile(a,b,this.tile,this.sheet.width,this.sheet.height,this.flip.x,this.flip.y):(ig.system.context.save(),ig.system.context.translate(ig.system.getDrawPos(a+this.pivot.x),ig.system.getDrawPos(b+this.pivot.y)),ig.system.context.rotate(this.angle),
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
},init:function(a,b,c){
this.id=++ig.Entity._lastId;
this.pos.x=a;
this.pos.y=b;
ig.merge(this,c)
},addAnim:function(a,b,c,d){
if(!this.animSheet)throw"No animSheet to add the animation "+a+" to.";
b=new ig.Animation(this.animSheet,b,c,d);
this.anims[a]=b;
this.currentAnim||(this.currentAnim=b);
return b
},update:function(){
this.last.x=this.pos.x;
this.last.y=this.pos.y;
this.vel.y+=ig.game.gravity*ig.system.tick*this.gravityFactor;
this.vel.x=this.getNewVelocity(this.vel.x,this.accel.x,this.friction.x,
this.maxVel.x);
this.vel.y=this.getNewVelocity(this.vel.y,this.accel.y,this.friction.y,this.maxVel.y);
var a=ig.game.collisionMap.trace(this.pos.x,this.pos.y,this.vel.x*ig.system.tick,this.vel.y*ig.system.tick,this.size.x,this.size.y);
this.handleMovementTrace(a);
this.currentAnim&&this.currentAnim.update()
},getNewVelocity:function(a,b,c,d){
return b?(a+b*ig.system.tick).limit(-d,d):c?(b=c*ig.system.tick,0<a-b?a-b:0>a+b?a+b:0):a.limit(-d,d)
},handleMovementTrace:function(a){
this.standing=!1;
a.collision.y&&
(0<this.bounciness&&Math.abs(this.vel.y)>this.minBounceVelocity?this.vel.y*=-this.bounciness:(0<this.vel.y&&(this.standing=!0),this.vel.y=0));
a.collision.x&&(this.vel.x=0<this.bounciness&&Math.abs(this.vel.x)>this.minBounceVelocity?this.vel.x*-this.bounciness:0);
if(a.collision.slope){
var b=a.collision.slope;
if(0<this.bounciness){
var c=this.vel.x*b.nx+this.vel.y*b.ny;
this.vel.x=(this.vel.x-2*b.nx*c)*this.bounciness;
this.vel.y=(this.vel.y-2*b.ny*c)*this.bounciness
}else c=(this.vel.x*b.x+this.vel.y*
b.y)/(b.x*b.x+b.y*b.y),this.vel.x=b.x*c,this.vel.y=b.y*c,b=Math.atan2(b.x,b.y),b>this.slopeStanding.min&&b<this.slopeStanding.max&&(this.standing=!0)
}this.pos=a.pos
},reposition:function(){
ig.ua.mobile&&this.enableReposition&&(portraitMode?(this.pos.x=this.posMP.x,this.pos.y=this.posMP.y):(this.pos.x=this.posML.x,this.pos.y=this.posML.y))
},draw:function(){
this.currentAnim&&this.currentAnim.draw(this.pos.x-this.offset.x-ig.game._rscreen.x,this.pos.y-this.offset.y-ig.game._rscreen.y)
},kill:function(){
ig.game.removeEntity(this)
},
receiveDamage:function(a){
this.health-=a;
0>=this.health&&this.kill()
},touches:function(a){
return!(this.pos.x>=a.pos.x+a.size.x||this.pos.x+this.size.x<=a.pos.x||this.pos.y>=a.pos.y+a.size.y||this.pos.y+this.size.y<=a.pos.y)
},distanceTo:function(a){
var b=this.pos.x+this.size.x/2-(a.pos.x+a.size.x/2);
a=this.pos.y+this.size.y/2-(a.pos.y+a.size.y/2);
return Math.sqrt(b*b+a*a)
},angleTo:function(a){
return Math.atan2(a.pos.y+a.size.y/2-(this.pos.y+this.size.y/2),a.pos.x+a.size.x/2-(this.pos.x+this.size.x/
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
ig.Entity.checkPair=function(a,b){
a.checkAgainst&b.type&&a.check(b);
b.checkAgainst&a.type&&b.check(a);
a.collides&&b.collides&&a.collides+b.collides>ig.Entity.COLLIDES.ACTIVE&&ig.Entity.solveCollision(a,b)
};
ig.Entity.solveCollision=function(a,b){
var c=null;
if(a.collides==ig.Entity.COLLIDES.LITE||b.collides==ig.Entity.COLLIDES.FIXED)c=
a;
else if(b.collides==ig.Entity.COLLIDES.LITE||a.collides==ig.Entity.COLLIDES.FIXED)c=b;
a.last.x+a.size.x>b.last.x&&a.last.x<b.last.x+b.size.x?(a.last.y<b.last.y?ig.Entity.seperateOnYAxis(a,b,c):ig.Entity.seperateOnYAxis(b,a,c),a.collideWith(b,"y"),b.collideWith(a,"y")):a.last.y+a.size.y>b.last.y&&a.last.y<b.last.y+b.size.y&&(a.last.x<b.last.x?ig.Entity.seperateOnXAxis(a,b,c):ig.Entity.seperateOnXAxis(b,a,c),a.collideWith(b,"x"),b.collideWith(a,"x"))
};
ig.Entity.seperateOnXAxis=function(a,b,c){
var d=
a.pos.x+a.size.x-b.pos.x;
c?(c.vel.x=-c.vel.x*c.bounciness+(a===c?b:a).vel.x,b=ig.game.collisionMap.trace(c.pos.x,c.pos.y,c==a?-d:d,0,c.size.x,c.size.y),c.pos.x=b.pos.x):(c=(a.vel.x-b.vel.x)/2,a.vel.x=-c,b.vel.x=c,c=ig.game.collisionMap.trace(a.pos.x,a.pos.y,-d/2,0,a.size.x,a.size.y),a.pos.x=Math.floor(c.pos.x),a=ig.game.collisionMap.trace(b.pos.x,b.pos.y,d/2,0,b.size.x,b.size.y),b.pos.x=Math.ceil(a.pos.x))
};
ig.Entity.seperateOnYAxis=function(a,b,c){
var d=a.pos.y+a.size.y-b.pos.y;
if(c){
b=a===c?b:a;

c.vel.y=-c.vel.y*c.bounciness+b.vel.y;
var f=0;
c==a&&Math.abs(c.vel.y-b.vel.y)<c.minBounceVelocity&&(c.standing=!0,f=b.vel.x*ig.system.tick);
a=ig.game.collisionMap.trace(c.pos.x,c.pos.y,f,c==a?-d:d,c.size.x,c.size.y);
c.pos.y=a.pos.y;
c.pos.x=a.pos.x
}else ig.game.gravity&&(b.standing||0<a.vel.y)?(c=ig.game.collisionMap.trace(a.pos.x,a.pos.y,0,-(a.pos.y+a.size.y-b.pos.y),a.size.x,a.size.y),a.pos.y=c.pos.y,0<a.bounciness&&a.vel.y>a.minBounceVelocity?a.vel.y*=-a.bounciness:(a.standing=!0,a.vel.y=0)):(c=
(a.vel.y-b.vel.y)/2,a.vel.y=-c,b.vel.y=c,f=b.vel.x*ig.system.tick,c=ig.game.collisionMap.trace(a.pos.x,a.pos.y,f,-d/2,a.size.x,a.size.y),a.pos.y=c.pos.y,a=ig.game.collisionMap.trace(b.pos.x,b.pos.y,0,d/2,b.size.x,b.size.y),b.pos.y=a.pos.y)
}
});
ig.baked=!0;

ig.module("impact.map").defines(function(){
ig.Map=ig.Class.extend({
tilesize:8,width:1,height:1,data:[[]],name:null,init:function(a,b){
this.tilesize=a;
this.data=b;
this.height=b.length;
this.width=b[0].length
},getTile:function(a,b){
var c=Math.floor(a/this.tilesize),d=Math.floor(b/this.tilesize);
return 0<=c&&c<this.width&&0<=d&&d<this.height?this.data[d][c]:0
},setTile:function(a,b,c){
a=Math.floor(a/this.tilesize);
b=Math.floor(b/this.tilesize);
0<=a&&a<this.width&&0<=b&&b<this.height&&(this.data[b][a]=
c)
}
})
});
ig.baked=!0;

ig.module("impact.collision-map").requires("impact.map").defines(function(){
ig.CollisionMap=ig.Map.extend({
lastSlope:1,tiledef:null,init:function(a,b,f){
this.parent(a,b);
this.tiledef=f||ig.CollisionMap.defaultTileDef;
for(var l in this.tiledef)l|0>this.lastSlope&&(this.lastSlope=l|0)
},trace:function(a,b,f,l,t,y){
var s={
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:a,y:b
},tile:{
x:0,y:0
}
},u=Math.ceil(Math.max(Math.abs(f),Math.abs(l))/this.tilesize);
if(1<u)for(var z=f/u,j=l/u,n=0;
n<u&&(z||j)&&!(this._traceStep(s,
a,b,z,j,t,y,f,l,n),a=s.pos.x,b=s.pos.y,s.collision.x&&(f=z=0),s.collision.y&&(l=j=0),s.collision.slope);
n++);
else this._traceStep(s,a,b,f,l,t,y,f,l,0);
return s
},_traceStep:function(a,b,f,l,t,y,s,u,z,j){
a.pos.x+=l;
a.pos.y+=t;
var n=0;
if(l){
var r=0<l?y:0,v=0>l?this.tilesize:0,n=Math.max(Math.floor(f/this.tilesize),0),L=Math.min(Math.ceil((f+s)/this.tilesize),this.height);
l=Math.floor((a.pos.x+r)/this.tilesize);
var E=Math.floor((b+r)/this.tilesize);
if(0<j||l==E||0>E||E>=this.width)E=-1;
if(0<=l&&l<this.width)for(var C=
n;
C<L&&!(-1!=E&&(n=this.data[C][E],1<n&&n<=this.lastSlope&&this._checkTileDef(a,n,b,f,u,z,y,s,E,C)));
C++)if(n=this.data[C][l],1==n||n>this.lastSlope||1<n&&this._checkTileDef(a,n,b,f,u,z,y,s,l,C)){
if(1<n&&n<=this.lastSlope&&a.collision.slope)break;
a.collision.x=!0;
a.tile.x=n;
b=a.pos.x=l*this.tilesize-r+v;
u=0;
break
}
}if(t){
r=0<t?s:0;
t=0>t?this.tilesize:0;
n=Math.max(Math.floor(a.pos.x/this.tilesize),0);
v=Math.min(Math.ceil((a.pos.x+y)/this.tilesize),this.width);
C=Math.floor((a.pos.y+r)/this.tilesize);

L=Math.floor((f+r)/this.tilesize);
if(0<j||C==L||0>L||L>=this.height)L=-1;
if(0<=C&&C<this.height)for(l=n;
l<v&&!(-1!=L&&(n=this.data[L][l],1<n&&n<=this.lastSlope&&this._checkTileDef(a,n,b,f,u,z,y,s,l,L)));
l++)if(n=this.data[C][l],1==n||n>this.lastSlope||1<n&&this._checkTileDef(a,n,b,f,u,z,y,s,l,C)){
if(1<n&&n<=this.lastSlope&&a.collision.slope)break;
a.collision.y=!0;
a.tile.y=n;
a.pos.y=C*this.tilesize-r+t;
break
}
}
},_checkTileDef:function(a,b,f,l,t,y,s,u,z,j){
var n=this.tiledef[b];
if(!n)return!1;
b=(n[2]-
n[0])*this.tilesize;
var r=(n[3]-n[1])*this.tilesize,v=n[4];
s=f+t+(0>r?s:0)-(z+n[0])*this.tilesize;
u=l+y+(0<b?u:0)-(j+n[1])*this.tilesize;
if(0<b*u-r*s){
if(0>t*-r+y*b)return v;
z=Math.sqrt(b*b+r*r);
j=r/z;
z=-b/z;
var L=s*j+u*z,n=j*L,L=z*L;
if(n*n+L*L>=t*t+y*y)return v||0.5>b*(u-y)-r*(s-t);
a.pos.x=f+t-n;
a.pos.y=l+y-L;
a.collision.slope={
x:b,y:r,nx:j,ny:z
};
return!0
}return!1
}
});
var a=1/3,b=2/3;
ig.CollisionMap.defaultTileDef={
5:[0,1,1,b,!0],6:[0,b,1,a,!0],7:[0,a,1,0,!0],3:[0,1,1,0.5,!0],4:[0,0.5,1,0,!0],2:[0,
1,1,0,!0],10:[0.5,1,1,0,!0],21:[0,1,0.5,0,!0],32:[b,1,1,0,!0],43:[a,1,b,0,!0],54:[0,1,a,0,!0],27:[0,0,1,a,!0],28:[0,a,1,b,!0],29:[0,b,1,1,!0],25:[0,0,1,0.5,!0],26:[0,0.5,1,1,!0],24:[0,0,1,1,!0],11:[0,0,0.5,1,!0],22:[0.5,0,1,1,!0],33:[0,0,a,1,!0],44:[a,0,b,1,!0],55:[b,0,1,1,!0],16:[1,a,0,0,!0],17:[1,b,0,a,!0],18:[1,1,0,b,!0],14:[1,0.5,0,0,!0],15:[1,1,0,0.5,!0],13:[1,1,0,0,!0],8:[0.5,1,0,0,!0],19:[1,1,0.5,0,!0],30:[a,1,0,0,!0],41:[b,1,a,0,!0],52:[1,1,b,0,!0],38:[1,b,0,1,!0],39:[1,a,0,b,!0],40:[1,0,
0,a,!0],36:[1,0.5,0,1,!0],37:[1,0,0,0.5,!0],35:[1,0,0,1,!0],9:[1,0,0.5,1,!0],20:[0.5,0,0,1,!0],31:[1,0,b,1,!0],42:[b,0,a,1,!0],53:[a,0,0,1,!0],12:[0,0,1,0,!1],23:[1,1,0,1,!1],34:[1,0,1,1,!1],45:[0,1,0,0,!1]
};
ig.CollisionMap.staticNoCollision={
trace:function(a,b,f,l){
return{
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:a+f,y:b+l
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

},init:function(a,b,c){
this.parent(a,b);
this.setTileset(c)
},setTileset:function(a){
this.tilesetName=a instanceof ig.Image?a.path:a;
this.tiles=new ig.Image(this.tilesetName);
this.preRenderedChunks=null
},setScreenPos:function(a,
b){
this.scroll.x=a/this.distance;
this.scroll.y=b/this.distance
},preRenderMapToChunks:function(){
var a=this.width*this.tilesize*ig.system.scale,b=this.height*this.tilesize*ig.system.scale,c=Math.ceil(a/this.chunkSize),d=Math.ceil(b/this.chunkSize);
this.preRenderedChunks=[];
for(var f=0;
f<d;
f++){
this.preRenderedChunks[f]=[];
for(var l=0;
l<c;
l++)this.preRenderedChunks[f][l]=this.preRenderChunk(l,f,l==c-1?a-l*this.chunkSize:this.chunkSize,f==d-1?b-f*this.chunkSize:this.chunkSize)
}
},preRenderChunk:function(a,
b,c,d){
var f=c/this.tilesize/ig.system.scale+1,l=d/this.tilesize/ig.system.scale+1,t=a*this.chunkSize/ig.system.scale%this.tilesize,y=b*this.chunkSize/ig.system.scale%this.tilesize;
a=Math.floor(a*this.chunkSize/this.tilesize/ig.system.scale);
b=Math.floor(b*this.chunkSize/this.tilesize/ig.system.scale);
var s=ig.$new("canvas");
s.width=c;
s.height=d;
c=ig.system.context;
ig.system.context=s.getContext("2d");
for(d=0;
d<f;
d++)for(var u=0;
u<l;
u++)if(d+a<this.width&&u+b<this.height){
var z=this.data[u+b][d+a];

z&&this.tiles.drawTile(d*this.tilesize-t,u*this.tilesize-y,z-1,this.tilesize)
}ig.system.context=c;
return s
},draw:function(){
this.tiles.loaded&&this.enabled&&(this.preRender?this.drawPreRendered():this.drawTiled())
},drawPreRendered:function(){
this.preRenderedChunks||this.preRenderMapToChunks();
var a=ig.system.getDrawPos(this.scroll.x),b=ig.system.getDrawPos(this.scroll.y);
this.repeat&&(a%=this.width*this.tilesize*ig.system.scale,b%=this.height*this.tilesize*ig.system.scale);
var c=Math.max(Math.floor(a/
this.chunkSize),0),d=Math.max(Math.floor(b/this.chunkSize),0),f=Math.ceil((a+ig.system.realWidth)/this.chunkSize),l=Math.ceil((b+ig.system.realHeight)/this.chunkSize),t=this.preRenderedChunks[0].length,y=this.preRenderedChunks.length;
this.repeat||(f=Math.min(f,t),l=Math.min(l,y));
for(var s=0;
d<l;
d++){
for(var u=0,z=c;
z<f;
z++){
var j=this.preRenderedChunks[d%y][z%t],n=-a+z*this.chunkSize-u,r=-b+d*this.chunkSize-s;
ig.system.context.drawImage(j,n,r);
ig.Image.drawCount++;
this.debugChunks&&(ig.system.context.strokeStyle=
"#f0f",ig.system.context.strokeRect(n,r,this.chunkSize,this.chunkSize));
this.repeat&&j.width<this.chunkSize&&n+j.width<ig.system.realWidth&&(u=this.chunkSize-j.width,f++)
}this.repeat&&j.height<this.chunkSize&&r+j.height<ig.system.realHeight&&(s=this.chunkSize-j.height,l++)
}
},drawTiled:function(){
for(var a=0,b=null,c=(this.scroll.x/this.tilesize).toInt(),d=(this.scroll.y/this.tilesize).toInt(),f=this.scroll.x%this.tilesize,l=this.scroll.y%this.tilesize,t=-f-this.tilesize,f=ig.system.width+this.tilesize-
f,y=ig.system.height+this.tilesize-l,s=-1,l=-l-this.tilesize;
l<y;
s++,l+=this.tilesize){
var u=s+d;
if(u>=this.height||0>u){
if(!this.repeat)continue;
u=0<u?u%this.height:(u+1)%this.height+this.height-1
}for(var z=-1,j=t;
j<f;
z++,j+=this.tilesize){
a=z+c;
if(a>=this.width||0>a){
if(!this.repeat)continue;
a=0<a?a%this.width:(a+1)%this.width+this.width-1
}if(a=this.data[u][a])(b=this.anims[a-1])?b.draw(j,l):this.tiles.drawTile(j,l,a-1,this.tilesize)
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
},loadLevelWithoutEntities:function(a){
this.screen={
x:0,y:0
};
this.collisionMap=ig.CollisionMap.staticNoCollision;
this.backgroundMaps=[];
for(var b=0;
b<a.layer.length;
b++){
var c=a.layer[b];
if("collision"==c.name)this.collisionMap=new ig.CollisionMap(c.tilesize,c.data);
else{
var d=new ig.BackgroundMap(c.tilesize,c.data,c.tilesetName);
d.anims=this.backgroundAnims[c.tilesetName]||{

};
d.repeat=c.repeat;
d.distance=c.distance;
d.foreground=!!c.foreground;
d.preRender=!!c.preRender;
d.name=
c.name;
this.backgroundMaps.push(d)
}
}
},loadLevel:function(a){
this.screen={
x:0,y:0
};
this.entities=[];
this.namedEntities={

};
for(var b=0;
b<a.entities.length;
b++){
var c=a.entities[b];
this.spawnEntity(c.type,c.x,c.y,c.settings)
}this.sortEntities();
this.collisionMap=ig.CollisionMap.staticNoCollision;
this.backgroundMaps=[];
for(b=0;
b<a.layer.length;
b++)if(c=a.layer[b],"collision"==c.name)this.collisionMap=new ig.CollisionMap(c.tilesize,c.data);
else{
var d=new ig.BackgroundMap(c.tilesize,c.data,c.tilesetName);

d.anims=this.backgroundAnims[c.tilesetName]||{

};
d.repeat=c.repeat;
d.distance=c.distance;
d.foreground=!!c.foreground;
d.preRender=!!c.preRender;
d.name=c.name;
this.backgroundMaps.push(d)
}for(b=0;
b<this.entities.length;
b++)this.entities[b].ready()
},loadLevelDeferred:function(a){
this._levelToLoad=a
},getMapByName:function(a){
if("collision"==a)return this.collisionMap;
for(var b=0;
b<this.backgroundMaps.length;
b++)if(this.backgroundMaps[b].name==a)return this.backgroundMaps[b];
return null
},getEntityByName:function(a){
return this.namedEntities[a]
},
getEntitiesByType:function(a){
a="string"===typeof a?ig.global[a]:a;
for(var b=[],c=0;
c<this.entities.length;
c++){
var d=this.entities[c];
d instanceof a&&!d._killed&&b.push(d)
}return b
},spawnEntity:function(a,b,c,d){
var f="string"===typeof a?ig.global[a]:a;
if(!f)throw"Can't spawn entity of type "+a;
a=new f(b,c,d||{

});
this.entities.push(a);
a.name&&(this.namedEntities[a.name]=a);
return a
},sortEntities:function(){
this.entities.sort(this.sortBy)
},sortEntitiesDeferred:function(){
this._doSortEntities=!0
},
removeEntity:function(a){
a.name&&delete this.namedEntities[a.name];
a._killed=!0;
a.type=ig.Entity.TYPE.NONE;
a.checkAgainst=ig.Entity.TYPE.NONE;
a.collides=ig.Entity.COLLIDES.NEVER;
this._deferredKill.push(a)
},run:function(){
this.update();
this.draw()
},update:function(){
this._levelToLoad&&(this.loadLevel(this._levelToLoad),this._levelToLoad=null);
if(this._doSortEntities||this.autoSort)this.sortEntities(),this._doSortEntities=!1;
this.updateEntities();
this.checkEntities();
for(var a=0;
a<this._deferredKill.length;
a++)this.entities.erase(this._deferredKill[a]);

this._deferredKill=[];
for(var b in this.backgroundAnims){
var a=this.backgroundAnims[b],c;
for(c in a)a[c].update()
}
},updateEntities:function(){
for(var a=0;
a<this.entities.length;
a++){
var b=this.entities[a];
b._killed||b.update()
}
},draw:function(){
this.clearColor&&ig.system.clear(this.clearColor);
this._rscreen.x=ig.system.getDrawPos(this.screen.x)/ig.system.scale;
this._rscreen.y=ig.system.getDrawPos(this.screen.y)/ig.system.scale;
var a;
for(a=0;
a<this.backgroundMaps.length;
a++){
var b=this.backgroundMaps[a];

if(b.foreground)break;
b.setScreenPos(this.screen.x,this.screen.y);
b.draw()
}this.drawEntities();
for(a;
a<this.backgroundMaps.length;
a++)b=this.backgroundMaps[a],b.setScreenPos(this.screen.x,this.screen.y),b.draw()
},drawEntities:function(){
for(var a=0;
a<this.entities.length;
a++)this.entities[a].draw()
},checkEntities:function(){
for(var a={

},b=0;
b<this.entities.length;
b++){
var c=this.entities[b];
if(!(c.type==ig.Entity.TYPE.NONE&&c.checkAgainst==ig.Entity.TYPE.NONE&&c.collides==ig.Entity.COLLIDES.NEVER))for(var d=
{

},f=Math.floor(c.pos.y/this.cellSize),l=Math.floor((c.pos.x+c.size.x)/this.cellSize)+1,t=Math.floor((c.pos.y+c.size.y)/this.cellSize)+1,y=Math.floor(c.pos.x/this.cellSize);
y<l;
y++)for(var s=f;
s<t;
s++)if(a[y])if(a[y][s]){
for(var u=a[y][s],z=0;
z<u.length;
z++)c.touches(u[z])&&!d[u[z].id]&&(d[u[z].id]=!0,ig.Entity.checkPair(c,u[z]));
u.push(c)
}else a[y][s]=[c];
else a[y]={

},a[y][s]=[c]
}
}
});
ig.Game.SORT={
Z_INDEX:function(a,b){
return a.zIndex-b.zIndex
},POS_X:function(a,b){
return a.pos.x+a.size.x-(b.pos.x+
b.size.x)
},POS_Y:function(a,b){
return a.pos.y+a.size.y-(b.pos.y+b.size.y)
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
},setGameNow:function(a){
this.parent(a);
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
},addNumber:function(a){
var b=ig.$new("span");
this.numberContainer.appendChild(b);
this.numberContainer.appendChild(document.createTextNode(a));
this.numbers[a]=b
},showNumber:function(a,b,c){
this.numbers[a]||this.addNumber(a,c);
this.numbers[a].textContent=b
},addPanel:function(a){
var b=new a.type(a.name,a.label);
if(a.options)for(var c=0;
c<a.options.length;
c++){
var d=a.options[c];
b.addOption(new ig.DebugOption(d.name,d.object,d.property))
}this.panels[b.name]=
b;
b.container.style.display="none";
this.container.appendChild(b.container);
a=ig.$new("div");
a.className="ig_debug_menu_item";
a.textContent=b.label;
a.addEventListener("click",function(){
this.togglePanel(b)
}.bind(this),!1);
b.menuItem=a;
d=!1;
for(c=1;
c<this.panelMenu.childNodes.length;
c++){
var f=this.panelMenu.childNodes[c];
if(f.textContent>b.label){
this.panelMenu.insertBefore(a,f);
d=!0;
break
}
}d||this.panelMenu.appendChild(a)
},showPanel:function(a){
this.togglePanel(this.panels[a])
},togglePanel:function(a){
a!=
this.activePanel&&this.activePanel&&(this.activePanel.toggle(!1),this.activePanel.menuItem.className="ig_debug_menu_item",this.activePanel=null);
var b="block"!=a.container.style.display;
a.toggle(b);
a.menuItem.className="ig_debug_menu_item"+(b?" active":"");
b&&(this.activePanel=a)
},ready:function(){
for(var a in this.panels)this.panels[a].ready()
},beforeRun:function(){
var a=Date.now();
this.debugTickAvg=0.8*this.debugTickAvg+0.2*(a-this.debugRealTime);
this.debugRealTime=a;
this.activePanel&&this.activePanel.beforeRun()
},
afterRun:function(){
var a=Date.now()-this.debugRealTime;
this.debugTime=0.8*this.debugTime+0.2*a;
this.activePanel&&this.activePanel.afterRun();
this.showNumber("ms",this.debugTime.toFixed(2));
this.showNumber("fps",Math.round(1E3/this.debugTickAvg));
this.showNumber("draws",ig.Image.drawCount);
ig.game&&ig.game.entities&&this.showNumber("entities",ig.game.entities.length);
ig.Image.drawCount=0
}
});
ig.DebugPanel=ig.Class.extend({
active:!1,container:null,options:[],panels:[],label:"",name:"",init:function(a,
b){
this.name=a;
this.label=b;
this.container=ig.$new("div");
this.container.className="ig_debug_panel "+this.name
},toggle:function(a){
this.active=a;
this.container.style.display=a?"block":"none"
},addPanel:function(a){
this.panels.push(a);
this.container.appendChild(a.container)
},addOption:function(a){
this.options.push(a);
this.container.appendChild(a.container)
},ready:function(){

},beforeRun:function(){

},afterRun:function(){

}
});
ig.DebugOption=ig.Class.extend({
name:"",labelName:"",className:"ig_debug_option",
label:null,mark:null,container:null,active:!1,colors:{
enabled:"#fff",disabled:"#444"
},init:function(a,b,c){
this.name=a;
this.object=b;
this.property=c;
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
},click:function(a){
this.active=!this.active;
this.object[this.property]=this.active;
this.setLabel();
a.stopPropagation();
a.preventDefault();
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
var a=this.pos.x+this.size.x/2,b=this.pos.y+this.size.y/2;
this._debugDrawLine(this.colors.velocities,a,b,a+this.vel.x,b+this.vel.y)
}if(ig.Entity._debugShowNames&&(this.name&&(ig.system.context.fillStyle=this.colors.names,ig.system.context.fillText(this.name,ig.system.getDrawPos(this.pos.x-ig.game.screen.x),ig.system.getDrawPos(this.pos.y-ig.game.screen.y))),"object"==typeof this.target))for(var c in this.target)(a=ig.game.getEntityByName(this.target[c]))&&
this._debugDrawLine(this.colors.names,this.pos.x+this.size.x/2,this.pos.y+this.size.y/2,a.pos.x+a.size.x/2,a.pos.y+a.size.y/2)
},_debugDrawLine:function(a,b,c,d,f){
ig.system.context.strokeStyle=a;
ig.system.context.lineWidth=1;
ig.system.context.beginPath();
ig.system.context.moveTo(ig.system.getDrawPos(b-ig.game.screen.x),ig.system.getDrawPos(c-ig.game.screen.y));
ig.system.context.lineTo(ig.system.getDrawPos(d-ig.game.screen.x),ig.system.getDrawPos(f-ig.game.screen.y));
ig.system.context.stroke();
ig.system.context.closePath()
}
});

ig.Entity._debugEnableChecks=!0;
ig.Entity._debugShowBoxes=!1;
ig.Entity._debugShowVelocities=!1;
ig.Entity._debugShowNames=!1;
ig.Entity.oldCheckPair=ig.Entity.checkPair;
ig.Entity.checkPair=function(a,b){
ig.Entity._debugEnableChecks&&ig.Entity.oldCheckPair(a,b)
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
loadLevel:function(a){
this.parent(a);
ig.debug.panels.maps.load(this)
}
});
ig.DebugMapsPanel=ig.DebugPanel.extend({
maps:[],mapScreens:[],init:function(a,b){
this.parent(a,b);
this.load()
},load:function(a){
this.options=[];
this.panels=[];
if(!a||!a.backgroundMaps.length)this.container.innerHTML="<em>No Maps Loaded</em>";
else{
this.maps=a.backgroundMaps;
this.mapScreens=
[];
this.container.innerHTML="";
for(a=0;
a<this.maps.length;
a++){
var b=this.maps[a],c=new ig.DebugPanel(a,"Layer "+a),d=new ig.$new("strong");
d.textContent=a+": "+b.tiles.path;
c.container.appendChild(d);
c.addOption(new ig.DebugOption("Enabled",b,"enabled"));
c.addOption(new ig.DebugOption("Pre Rendered",b,"preRender"));
c.addOption(new ig.DebugOption("Show Chunks",b,"debugChunks"));
this.generateMiniMap(c,b,a);
this.addPanel(c)
}
}
},generateMiniMap:function(a,b,c){
var d=ig.system.scale,f=ig.$new("canvas"),
l=f.getContext("2d"),t=b.tiles.width*d,y=b.tiles.height*d,s=t/b.tilesize;
l.drawImage(b.tiles.data,0,0,t,y,0,0,s,y/b.tilesize);
l=ig.$new("canvas");
l.width=b.width*d;
l.height=b.height*d;
var u=l.getContext("2d");
ig.game.clearColor&&(u.fillStyle=ig.game.clearColor,u.fillRect(0,0,t,y));
for(y=t=0;
y<b.width;
y++)for(var z=0;
z<b.height;
z++)(t=b.data[z][y])&&u.drawImage(f,Math.floor((t-1)*d%s),Math.floor((t-1)*d/s)*d,d,d,y*d,z*d,d,d);
f=ig.$new("div");
f.className="ig_debug_map_container";
f.style.width=b.width*
d+"px";
f.style.height=b.height*d+"px";
s=ig.$new("div");
s.className="ig_debug_map_screen";
s.style.width=ig.system.width/b.tilesize*d-2+"px";
s.style.height=ig.system.height/b.tilesize*d-2+"px";
this.mapScreens[c]=s;
f.appendChild(l);
f.appendChild(s);
a.container.appendChild(f)
},afterRun:function(){
for(var a=ig.system.scale,b=0;
b<this.maps.length;
b++){
var c=this.maps[b],d=this.mapScreens[b];
if(c&&d){
var f=c.scroll.x/c.tilesize,l=c.scroll.y/c.tilesize;
c.repeat&&(f%=c.width,l%=c.height);
d.style.left=f*a+
"px";
d.style.top=l*a+"px"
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
ms:64,timeBeforeRun:0,init:function(a,b){
this.parent(a,b);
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
},addGraphMark:function(a,b){
var c=ig.$new("span");
c.className="ig_debug_graph_mark";
c.textContent=a;
c.style.top=b.round()+"px";
this.container.appendChild(c)
},addClock:function(a,b,
c){
var d=ig.$new("span");
d.className="ig_debug_legend_color";
d.style.backgroundColor=c;
var f=ig.$new("span");
f.className="ig_debug_legend_number";
f.appendChild(document.createTextNode("0"));
var l=ig.$new("span");
l.className="ig_debug_legend";
l.appendChild(d);
l.appendChild(document.createTextNode(b+" ("));
l.appendChild(f);
l.appendChild(document.createTextNode("ms)"));
this.container.appendChild(l);
this.clocks[a]={
description:b,color:c,current:0,start:Date.now(),avg:0,html:f
}
},beginClock:function(a,
b){
this.clocks[a].start=Date.now()+(b||0)
},endClock:function(a){
a=this.clocks[a];
a.current=Math.round(Date.now()-a.start);
a.avg=0.8*a.avg+0.2*a.current
},mark:function(a,b){
this.active&&this.marks.push({
msg:a,color:b||"#fff"
})
},beforeRun:function(){
this.endClock("lag");
this.timeBeforeRun=Date.now()
},afterRun:function(){
var a=Date.now()-this.timeBeforeRun;
this.beginClock("lag",Math.max(1E3/ig.system.fps-a,0));
var a=this.graph.width-1,b=this.height;
this.ctx.drawImage(this.graph,-1,0);
this.ctx.fillStyle=
"#000";
this.ctx.fillRect(a,0,1,this.height);
this.ctx.fillStyle="#444";
this.ctx.fillRect(a,this.mark16ms,1,1);
this.ctx.fillStyle="#444";
this.ctx.fillRect(a,this.mark33ms,1,1);
for(var c in this.clocks){
var d=this.clocks[c];
d.html.textContent=d.avg.toFixed(2);
if(d.color&&0<d.current){
this.ctx.fillStyle=d.color;
var f=d.current*this.msHeight,b=b-f;
this.ctx.fillRect(a,b,1,f);
d.current=0
}
}this.ctx.textAlign="right";
this.ctx.textBaseline="top";
this.ctx.globalAlpha=0.5;
for(c=0;
c<this.marks.length;
c++)b=this.marks[c],
this.ctx.fillStyle=b.color,this.ctx.fillRect(a,0,1,this.height),b.msg&&(this.ctx.fillText(b.msg,a-1,this.textY),this.textY=(this.textY+8)%32);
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
$(".ig_debug").hide()
});
ig.baked=!0;

ig.module("plugins.splash-loader").requires("impact.loader","impact.animation").defines(function(){
ig.SplashLoader=ig.Loader.extend({
splashDesktop:new ig.Image("media/graphics/splash/desktop/cover.jpg"),splashMobile:new ig.Image("media/graphics/splash/mobile/cover.jpg"),splashloadingbar:new ig.Image("media/graphics/splash/Loading_Bar.png"),splashloadingbarred:new ig.Image("media/graphics/splash/Loading_Bar_red.png"),init:function(a,b){
this.parent(a,b);
ig.ua.mobile&&_SETTINGS.Ad.Mobile.Preroll.Enabled&&
MobileAdInGamePreroll.Initialize()
},end:function(){
this.parent();
var a=0<=document.URL.indexOf("localhost")?500:3E3;
window.setTimeout("ig.system.setGame(MyGame)",a)
},setupCustomAnimation:function(){
this.customAnim=new ig.Animation(this.customAnim,0.05,[0,1,2,3,4,5]);
this.customAnim.currentFrame=0;
ig.loadingScreen=this;
ig.loadingScreen.animationTimer=window.setInterval("ig.loadingScreen.animate()",100)
},animate:function(){
this.customAnim.currentFrame<this.customAnim.sequence.length?this.customAnim.currentFrame++:
this.customAnim.currentFrame=0;
this.customAnim.gotoFrame(this.customAnim.currentFrame)
},draw:function(){
this._drawStatus+=(this.status-this._drawStatus)/5;
ig.system.context.fillStyle="#000";
ig.system.context.fillRect(0,0,ig.system.width,ig.system.height);
var a=ig.system.scale,b,c;
ig.ua.mobile?(b=0.5*ig.system.width-201,c=530,this.splashMobile.draw(0,0)):(b=0.5*ig.system.width-201,c=530,this.splashDesktop.draw(0,0));
this.splashloadingbar.draw(b*a,c*a);
this.splashloadingbarred.draw(b*a,c*a,0,0,402*
a*this._drawStatus,78*a);
ig.system.context.fillStyle="#ffffff";
ig.system.context.font="34px Arial";
b=_STRINGS.Splash.Loading;
var d;
d=ig.system.width/2-ig.system.context.measureText(b).width/2+10;
ig.system.context.fillText(b,d,c*a+50);
ig.system.context.font="bold 14px Arial";
ig.system.context.fillStyle="#000000"
}
})
});
ig.baked=!0;

ig.module("plugins.tween").requires("impact.entity").defines(function(){
Array.prototype.indexOf||(Array.prototype.indexOf=function(a){
for(var b=0;
b<this.length;
++b)if(this[b]===a)return b;
return-1
});
ig.Entity.prototype.tweens=[];
ig.Entity.prototype._preTweenUpdate=ig.Entity.prototype.update;
ig.Entity.prototype.update=function(){
this._preTweenUpdate();
if(0<this.tweens.length){
for(var a=[],b=0;
b<this.tweens.length;
b++)this.tweens[b].update(),this.tweens[b].complete||a.push(this.tweens[b]);
this.tweens=
a
}
};
ig.Entity.prototype.tween=function(a,b,c){
a=new ig.Tween(this,a,b,c);
this.tweens.push(a);
return a
};
ig.Entity.prototype.pauseTweens=function(){
for(var a=0;
a<this.tweens.length;
a++)this.tweens[a].pause()
};
ig.Entity.prototype.resumeTweens=function(){
for(var a=0;
a<this.tweens.length;
a++)this.tweens[a].resume()
};
ig.Entity.prototype.stopTweens=function(a){
for(var b=0;
b<this.tweens.length;
b++)this.tweens[b].stop(a)
};
ig.Tween=function(a,b,c,d){
var f={

},l={

},t={

},y=0,s=!1,u=!1,z=!1;
this.duration=c;
this.paused=
this.complete=!1;
this.easing=ig.Tween.Easing.Linear.EaseNone;
this.onComplete=!1;
this.loop=this.delay=0;
this.loopCount=-1;
ig.merge(this,d);
this.loopNum=this.loopCount;
this.chain=function(a){
z=a
};
this.initEnd=function(a,b,c){
if("object"!==typeof b[a])c[a]=b[a];
else for(subprop in b[a])c[a]||(c[a]={

}),this.initEnd(subprop,b[a],c[a])
};
this.initStart=function(a,b,c,d){
if("object"!==typeof c[a])"undefined"!==typeof b[a]&&(d[a]=c[a]);
else for(subprop in c[a])d[a]||(d[a]={

}),"undefined"!==typeof b[a]&&this.initStart(subprop,
b[a],c[a],d[a])
};
this.start=function(){
this.paused=this.complete=!1;
this.loopNum=this.loopCount;
y=0;
-1==a.tweens.indexOf(this)&&a.tweens.push(this);
u=!0;
s=new ig.Timer;
for(var c in b)this.initEnd(c,b,l);
for(c in l)this.initStart(c,l,a,f),this.initDelta(c,t,a,l)
};
this.initDelta=function(a,b,c,d){
if("object"!==typeof d[a])b[a]=d[a]-c[a];
else for(subprop in d[a])b[a]||(b[a]={

}),this.initDelta(subprop,b[a],c[a],d[a])
};
this.propUpdate=function(a,b,c,d,f){
if("object"!==typeof c[a])b[a]="undefined"!=typeof c[a]?
c[a]+d[a]*f:b[a];
else for(subprop in c[a])this.propUpdate(subprop,b[a],c[a],d[a],f)
};
this.propSet=function(a,b,c){
if("object"!==typeof b[a])c[a]=b[a];
else for(subprop in b[a])c[a]||(c[a]={

}),this.propSet(subprop,b[a],c[a])
};
this.update=function(){
if(!u)return!1;
if(this.delay){
if(s.delta()<this.delay)return;
this.delay=0;
s.reset()
}if(this.paused||this.complete)return!1;
var b=(s.delta()+y)/this.duration,b=1<b?1:b,c=this.easing(b);
for(property in t)this.propUpdate(property,a,f,t,c);
if(1<=b){
if(0==this.loopNum||
!this.loop){
this.complete=!0;
if(this.onComplete)this.onComplete();
z&&z.start();
return!1
}if(this.loop==ig.Tween.Loop.Revert){
for(property in f)this.propSet(property,f,a);
y=0;
s.reset();
-1!=this.loopNum&&this.loopNum--
}else if(this.loop==ig.Tween.Loop.Reverse){
b={

};
c={

};
ig.merge(b,l);
ig.merge(c,f);
ig.merge(f,b);
ig.merge(l,c);
for(property in l)this.initDelta(property,t,a,l);
y=0;
s.reset();
-1!=this.loopNum&&this.loopNum--
}
}
};
this.pause=function(){
this.paused=!0;
y+=s.delta()
};
this.resume=function(){
this.paused=
!1;
s.reset()
};
this.stop=function(a){
a&&(this.loop=this.complete=this.paused=!1,y+=c,this.update());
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
ig.Tween.Easing.Linear.EaseNone=function(a){
return a
};
ig.Tween.Easing.Quadratic.EaseIn=function(a){
return a*a
};
ig.Tween.Easing.Quadratic.EaseOut=function(a){
return-a*(a-2)
};
ig.Tween.Easing.Quadratic.EaseInOut=
function(a){
return 1>(a*=2)?0.5*a*a:-0.5*(--a*(a-2)-1)
};
ig.Tween.Easing.Cubic.EaseIn=function(a){
return a*a*a
};
ig.Tween.Easing.Cubic.EaseOut=function(a){
return--a*a*a+1
};
ig.Tween.Easing.Cubic.EaseInOut=function(a){
return 1>(a*=2)?0.5*a*a*a:0.5*((a-=2)*a*a+2)
};
ig.Tween.Easing.Quartic.EaseIn=function(a){
return a*a*a*a
};
ig.Tween.Easing.Quartic.EaseOut=function(a){
return-(--a*a*a*a-1)
};
ig.Tween.Easing.Quartic.EaseInOut=function(a){
return 1>(a*=2)?0.5*a*a*a*a:-0.5*((a-=2)*a*a*a-2)
};
ig.Tween.Easing.Quintic.EaseIn=
function(a){
return a*a*a*a*a
};
ig.Tween.Easing.Quintic.EaseOut=function(a){
return(a-=1)*a*a*a*a+1
};
ig.Tween.Easing.Quintic.EaseInOut=function(a){
return 1>(a*=2)?0.5*a*a*a*a*a:0.5*((a-=2)*a*a*a*a+2)
};
ig.Tween.Easing.Sinusoidal.EaseIn=function(a){
return-Math.cos(a*Math.PI/2)+1
};
ig.Tween.Easing.Sinusoidal.EaseOut=function(a){
return Math.sin(a*Math.PI/2)
};
ig.Tween.Easing.Sinusoidal.EaseInOut=function(a){
return-0.5*(Math.cos(Math.PI*a)-1)
};
ig.Tween.Easing.Exponential.EaseIn=function(a){
return 0==a?0:Math.pow(2,
10*(a-1))
};
ig.Tween.Easing.Exponential.EaseOut=function(a){
return 1==a?1:-Math.pow(2,-10*a)+1
};
ig.Tween.Easing.Exponential.EaseInOut=function(a){
return 0==a?0:1==a?1:1>(a*=2)?0.5*Math.pow(2,10*(a-1)):0.5*(-Math.pow(2,-10*(a-1))+2)
};
ig.Tween.Easing.Circular.EaseIn=function(a){
return-(Math.sqrt(1-a*a)-1)
};
ig.Tween.Easing.Circular.EaseOut=function(a){
return Math.sqrt(1- --a*a)
};
ig.Tween.Easing.Circular.EaseInOut=function(a){
return 1>(a/=0.5)?-0.5*(Math.sqrt(1-a*a)-1):0.5*(Math.sqrt(1-(a-=2)*a)+1)
};
ig.Tween.Easing.Elastic.EaseIn=
function(a){
var b,c=0.1,d=0.4;
if(0==a)return 0;
if(1==a)return 1;
d||(d=0.3);
!c||1>c?(c=1,b=d/4):b=d/(2*Math.PI)*Math.asin(1/c);
return-(c*Math.pow(2,10*(a-=1))*Math.sin(2*(a-b)*Math.PI/d))
};
ig.Tween.Easing.Elastic.EaseOut=function(a){
var b,c=0.1,d=0.4;
if(0==a)return 0;
if(1==a)return 1;
d||(d=0.3);
!c||1>c?(c=1,b=d/4):b=d/(2*Math.PI)*Math.asin(1/c);
return c*Math.pow(2,-10*a)*Math.sin(2*(a-b)*Math.PI/d)+1
};
ig.Tween.Easing.Elastic.EaseInOut=function(a){
var b,c=0.1,d=0.4;
if(0==a)return 0;
if(1==a)return 1;

d||(d=0.3);
!c||1>c?(c=1,b=d/4):b=d/(2*Math.PI)*Math.asin(1/c);
return 1>(a*=2)?-0.5*c*Math.pow(2,10*(a-=1))*Math.sin(2*(a-b)*Math.PI/d):0.5*c*Math.pow(2,-10*(a-=1))*Math.sin(2*(a-b)*Math.PI/d)+1
};
ig.Tween.Easing.Back.EaseIn=function(a){
return a*a*(2.70158*a-1.70158)
};
ig.Tween.Easing.Back.EaseOut=function(a){
return(a-=1)*a*(2.70158*a+1.70158)+1
};
ig.Tween.Easing.Back.EaseInOut=function(a){
return 1>(a*=2)?0.5*a*a*(3.5949095*a-2.5949095):0.5*((a-=2)*a*(3.5949095*a+2.5949095)+2)
};
ig.Tween.Easing.Bounce.EaseIn=
function(a){
return 1-ig.Tween.Easing.Bounce.EaseOut(1-a)
};
ig.Tween.Easing.Bounce.EaseOut=function(a){
return(a/=1)<1/2.75?7.5625*a*a:a<2/2.75?7.5625*(a-=1.5/2.75)*a+0.75:a<2.5/2.75?7.5625*(a-=2.25/2.75)*a+0.9375:7.5625*(a-=2.625/2.75)*a+0.984375
};
ig.Tween.Easing.Bounce.EaseInOut=function(a){
return 0.5>a?0.5*ig.Tween.Easing.Bounce.EaseIn(2*a):0.5*ig.Tween.Easing.Bounce.EaseOut(2*a-1)+0.5
}
});
ig.baked=!0;

ig.module("plugins.config-game").defines(function(){
ig.ConfigGame=ig.Class.extend({
init:function(){
switch(getQueryVariable("iphone")){
case "true":ig.ua.iPhone=!0,console.log("iPhone mode")
}var a=getQueryVariable("webview");
if(a)switch(a){
case "true":ig.ua.is_uiwebview=!0,console.log("webview mode")
}if(a=getQueryVariable("debug"))switch(a){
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
resources:["media/audio/bgm-m.mp3","media/audio/bgm-m.ogg"],autoplay:"music",spritemap:{
music:{
start:0,end:13.895,loop:!0
}
}
})
}
})
});
ig.baked=!0;

ig.module("plugins.facebook").defines(function(){
ig.Facebook=ig.Class.extend({
appId:null,callback:null,session:null,me:null,cache:{

},getGameDirectory:function(a){
return a.substr(0,a.lastIndexOf("/"))
},init:function(a,b){
this.appId=a;
this.gameDirectory=this.getGameDirectory(document.URL);
window.fbAsyncInit=function(){
FB.init({
appId:a,channelUrl:ig.game.facebook.gameDirectory+"/channel.html",status:!0,cookie:!0,xfbml:!0
});
ig.game.facebook.getLoginStatus(b)
};
var c=ig.$new("div");
c.id="fb-root";
document.body.appendChild(c);

c=ig.$new("script");
c.type="text/javascript";
switch(ig.game.language.selectedCode){
case "tw":c.src="//connect.facebook.net/zh_tw/all.js";
break;
case "hk":c.src="//connect.facebook.net/zh_hk/all.js";
break;
default:c.src="//connect.facebook.net/en_US/all.js"
}c.async=!0;
ig.$("#fb-root").appendChild(c)
},subscribeEvent:function(a){
FB.Event.subscribe("auth.statusChange",a)
},getLoginStatus:function(a){
FB.getLoginStatus(a)
},logout:function(){
FB.logout()
},loginUser:function(){
FB.login(function(){

},{
scope:"email"
})
},
getUserInfo:function(a,b){
"me"==a?FB.api("/me",b):FB.api("/"+a,b)
},sendMultiInvite:function(a,b){
FB.ui({
method:"apprequests",message:a
},b)
},postToFeed:function(a,b,c,d,f,l){
FB.ui({
method:"feed",name:a,caption:b,description:c,link:d,picture:ig.game.facebook.gameDirectory+"/"+f
},l)
}
})
});
ig.baked=!0;

ig.module("plugins.director").requires("impact.impact").defines(function(){
ig.Director=ig.Class.extend({
init:function(a,b){
this.game=a;
this.levels=[];
this.currentLevel=0;
this.append(b)
},loadLevel:function(a){
for(key in dynamicClickableEntityDivs)ig.game.hideOverlay([key]);
this.currentLevel=a;
this.game.loadLevel(this.levels[a]);
return!0
},loadLevelWithoutEntities:function(a){
this.currentLevel=a;
this.game.loadLevelWithoutEntities(this.levels[a]);
return!0
},append:function(a){
newLevels=[];
return"object"===
typeof a?(a.constructor===[].constructor?newLevels=a:newLevels[0]=a,this.levels=this.levels.concat(newLevels),!0):!1
},nextLevel:function(){
return this.currentLevel+1<this.levels.length?this.loadLevel(this.currentLevel+1):!1
},previousLevel:function(){
return 0<=this.currentLevel-1?this.loadLevel(this.currentLevel-1):!1
},jumpTo:function(a){
var b=null;
for(i=0;
i<this.levels.length;
i++)this.levels[i]==a&&(b=i);
return 0<=b?this.loadLevel(b):!1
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

ig.module("plugins.video-manager").defines(function(){
ig.Video=ig.Class.extend({
playerIDs:null,players:[],currentID:null,muted:!1,playOnce:!0,playedPlayerIDs:[],init:function(){
console.log("video plugin initialized ...")
},load:function(a){
var b=[];
_V_.options.flash.swf="glue/videojs/video-js.swf";
for(i=0;
i<a.length;
i++)console.log("setting up cutsceneID:",a[i]),_V_(a[i],{

},function(){
b[i]=this;
console.log("ready: ",a[i]);
b[i].addEvent("ended",ig.game.video.endVideo)
});
this.players=b;
this.playerIDs=
a
},lowerVideoResolution:function(){
for(i=0;
i<this.playerIDs.length;
i++){
var a=$("#"+this.playerIDs[i]+"_html5_api"),b=this.extractfilenameMinusExtension(a.attr("src")),c=this.extractFileType(a.attr("src"));
a.attr("src",b+"-small."+c)
}
},extractfilenameMinusExtension:function(a){
return a.split(".").shift()
},extractFileType:function(a){
return a.split(".").pop()
},endVideo:function(){
var a=ig.game.video;
a.stopVideo(a.getPlayerByID(a.currentID));
console.log("ended: ",a.currentID)
},getPlayerByID:function(a){
for(i=
0;
i<this.players.length;
i++)if(this.players[i].id==a)return this.players[i];
return!1
},skipVideo:function(){
this.endVideo()
},isPlayedBefore:function(a,b){
for(i=0;
i<b.length;
i++)if(b[i]==a)return!0;
return!1
},playVideoByID:function(a){
this.playVideo(this.getPlayerByID(a))
},playVideo:function(a){
ig.game.showOverlay(["skip"]);
this.currentID=a.id;
this.isPlayedBefore(a.id,this.playedPlayerIDs)?(console.log("previously played. Skipping"),this.skipVideo()):(console.log("first time play."),this.playedPlayerIDs.push(a.id),
this.expandDiv(a.id),this.showDiv(a.id),a.play(),ig.game.stopAllSounds(),ig.game.stopBackgroundMusic(),sizeHandler(),console.log("playing ",a.id))
},muteVideo:function(a){
a.volume(0);
this.muted=!0
},muteAllPlayers:function(){
if(this.muted)for(i=0;
i<this.players.length;
i++)this.unmuteVideo(this.players[i]);
else for(i=0;
i<this.players.length;
i++)this.muteVideo(this.players[i])
},unmuteVideo:function(a){
a.volume(1);
this.muted=!1
},stopVideo:function(a){
ig.game.hideOverlay(["skip"]);
this.shrinkDiv(a.id);

this.hideDiv(a.id);
a.pause().currentTime(0);
ig.game.stopAllSounds();
ig.game.playBackgroundMusic();
sizeHandler();
console.log("playing ",a.id)
},expandDiv:function(a){
ig.ua.iPhone?($("#"+a).width(1),$("#"+a).height(1)):($("#"+a).width("100%"),$("#"+a).height("100%"));
var b=$("#"+a).width(),c=$("#"+a).height();
console.log("video div layer width:",b);
console.log("video div layer height:",c);
$("#"+a).css("left",w/2-b/2);
$("#"+a).css("top",h/2-c/2);
console.log("expanding div id",a)
},shrinkDiv:function(a){
$("#"+
a).width(1);
$("#"+a).height(1);
console.log("shrinking div id",a)
},showDiv:function(a){
document.getElementById(a).style.visibility="visible"
},hideDiv:function(a){
document.getElementById(a).style.visibility="hidden"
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
},isSet:function(a){
return null!==this.get(a)
},initUnset:function(a,b){
null===this.get(a)&&this.set(a,b)
},get:function(a){
if(!this.isCapable())return null;
try{
return JSON.parse(localStorage.getItem(a))
}catch(b){
return window.localStorage.getItem(a)
}
},
getInt:function(a){
return~~this.get(a)
},getFloat:function(a){
return parseFloat(this.get(a))
},getBool:function(a){
return!!this.get(a)
},key:function(a){
return this.isCapable()?window.localStorage.key(a):null
},set:function(a,b){
if(!this.isCapable())return null;
try{
window.localStorage.setItem(a,JSON.stringify(b))
}catch(c){
c==QUOTA_EXCEEDED_ERR&&console.log("localStorage quota exceeded")
}
},setHighest:function(a,b){
b>this.getFloat(a)&&this.set(a,b)
},remove:function(a){
if(!this.isCapable())return null;
window.localStorage.removeItem(a)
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
splash:new ig.Image("branding/splash.png"),init:function(){
ig.game.spawnEntity(EntityBranding,0,0)
}
});
EntityBranding=ig.Entity.extend({
gravityFactor:0,size:{
x:300,y:250
},splash:new ig.AnimationSheet("branding/splash.png",300,250),init:function(a,b,c){
this.parent(a,b,c);
this.pos.x=(ig.system.width-this.size.x)/2;
this.pos.y=-this.size.y-200;
this.endPosY=(ig.system.height-
this.size.y)/2;
a=this.tween({
pos:{
y:this.endPosY
}
},0.5,{
easing:ig.Tween.Easing.Bounce.EaseIn
});
b=this.tween({

},2,{
onComplete:function(){
ig.game.director.loadLevel(ig.game.director.currentLevel)
}
});
a.chain(b);
a.start();
this.anims.idle=new ig.Animation(this.splash,0,[0],!0);
this.currentAnim=this.anims.idle
},draw:function(){
ig.system.context.fillStyle="#FFBDE3";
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
},_wmDrawBox:!0,_wmBoxColor:"rgba(0, 0, 255, 0.7)",init:function(a,b,c){
this.parent(a,b,c);
if("undefined"==typeof wm){
if(_SETTINGS.Branding.Logo.Enabled)try{
ig.game.spawnEntity(EntityBrandingLogo,this.pos.x,this.pos.y)
}catch(d){
console.log(d)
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
},init:function(a,b,c){
this.parent(a,b,c);
"undefined"==typeof wm&&(_SETTINGS.Branding.Logo.Enabled?(this.size.x=_SETTINGS.Branding.Logo.Width,this.size.y=_SETTINGS.Branding.Logo.Height,this.pos.x=ig.system.width/2-this.size.x/2):this.kill());

this.anims.idle=new ig.Animation(this.logo,0,[0],!0);
this.currentAnim=this.anims.idle;
this.checkClickableLayer("branding-logo",_SETTINGS.Branding.Logo.Link,!0)
},doesClickableLayerExist:function(a){
for(k in dynamicClickableEntityDivs)if(k==a)return!0;
return!1
},checkClickableLayer:function(a,b,c){
"undefined"==typeof wm&&(this.doesClickableLayerExist(a)?(ig.game.showOverlay([a]),$("#"+a).find("[href]").attr("href",b)):this.createClickableOutboundLayer(a,b,"branding/invisible.png",c))
},createClickableOutboundLayer:function(a,
b,c,d){
var f=ig.$new("div");
f.id=a;
document.body.appendChild(f);
$("#"+f.id).css("float","left");
$("#"+f.id).css("position","absolute");
if(ig.ua.mobile){
var l=window.innerHeight/mobileHeight,t=window.innerWidth/mobileWidth;
$("#"+f.id).css("left",this.pos.x*t);
$("#"+f.id).css("top",this.pos.y*l);
$("#"+f.id).css("width",this.size.x*t);
$("#"+f.id).css("height",this.size.y*l)
}else l=w/2-destW/2,t=h/2-destH/2,console.log(l,t),$("#"+f.id).css("left",l+this.pos.x*multiplier),$("#"+f.id).css("top",t+this.pos.y*
multiplier),$("#"+f.id).css("width",this.size.x*multiplier),$("#"+f.id).css("height",this.size.y*multiplier);
d?$("#"+f.id).html("<a target='_blank' href='"+b+"'><img style='width:100%;
height:100%' src='"+c+"'></a>"):$("#"+f.id).html("<a href='"+b+"'><img style='width:100%;
height:100%' src='"+c+"'></a>");
dynamicClickableEntityDivs[a]={

};
dynamicClickableEntityDivs[a].width=this.size.x*multiplier;
dynamicClickableEntityDivs[a].height=this.size.y*multiplier;
dynamicClickableEntityDivs[a].entity_pos_x=this.pos.x;

dynamicClickableEntityDivs[a].entity_pos_y=this.pos.y
}
})
});
this.END_BRANDING_LOGO;
ig.baked=!0;

ig.module("game.entities.button-more-games").requires("impact.entity").defines(function(){
EntityButtonMoreGames=ig.Entity.extend({
gravityFactor:0,logo:new ig.AnimationSheet("media/graphics/game/btn_moregames.png",205,50),size:{
x:205,y:50
},init:function(a,b,c){
this.parent(a,b,c);
"undefined"==typeof wm&&(_SETTINGS.MoreGames.Enabled?this.checkClickableLayer("more-games",_SETTINGS.MoreGames.Link,!0):this.kill());
this.anims.idle=new ig.Animation(this.logo,0,[0],!0);
this.currentAnim=this.anims.idle
},doesClickableLayerExist:function(a){
for(k in dynamicClickableEntityDivs)if(k==
a)return!0;
return!1
},checkClickableLayer:function(a,b,c){
"undefined"==typeof wm&&(this.doesClickableLayerExist(a)?(ig.game.showOverlay([a]),$("#"+a).find("[href]").attr("href",b)):this.createClickableOutboundLayer(a,b,"branding/invisible.png",c))
},createClickableOutboundLayer:function(a,b,c,d){
var f=ig.$new("div");
f.id=a;
document.body.appendChild(f);
$("#"+f.id).css("float","left");
$("#"+f.id).css("position","absolute");
if(ig.ua.mobile){
var l=window.innerHeight/mobileHeight,t=window.innerWidth/mobileWidth;

$("#"+f.id).css("left",this.pos.x*t);
$("#"+f.id).css("top",this.pos.y*l);
$("#"+f.id).css("width",this.size.x*t);
$("#"+f.id).css("height",this.size.y*l)
}else l=w/2-destW/2,t=h/2-destH/2,console.log(l,t),$("#"+f.id).css("left",l+this.pos.x*multiplier),$("#"+f.id).css("top",t+this.pos.y*multiplier),$("#"+f.id).css("width",this.size.x*multiplier),$("#"+f.id).css("height",this.size.y*multiplier);
d?$("#"+f.id).html("<a target='_blank' href='"+b+"'><img style='width:100%;
height:100%' src='"+c+"'></a>"):
$("#"+f.id).html("<a href='"+b+"'><img style='width:100%;
height:100%' src='"+c+"'></a>");
dynamicClickableEntityDivs[a]={

};
dynamicClickableEntityDivs[a].width=this.size.x*multiplier;
dynamicClickableEntityDivs[a].height=this.size.y*multiplier;
dynamicClickableEntityDivs[a].entity_pos_x=this.pos.x;
dynamicClickableEntityDivs[a].entity_pos_y=this.pos.y
}
})
});
ig.baked=!0;

ig.module("game.entities.opening").requires("impact.entity").defines(function(){
EntityOpening=ig.Entity.extend({
size:{
x:48,y:48
},move:0,mIconAnim:0,shieldAnim:0,titleAnim:0,shieldImage:new ig.Image("media/graphics/opening/shield.png"),mIconImage:new ig.Image("media/graphics/opening/m_icon.png"),titleImage:new ig.Image("media/graphics/opening/title.png"),init:function(a,b,c){
this.parent(a,b,c)
},ready:function(){
if(!ig.wm)if(_SETTINGS.DeveloperBranding.Splash.Enabled){
this.initTimer=new ig.Timer(0.1);

try{
ig.game.openingSound.play()
}catch(a){
console.log(a)
}
}else ig.game.director.nextLevel(),ig.system.context.globalAlpha=1,this.kill()
},update:function(){
this.parent();
this.initTimer&&0<this.initTimer.delta()&&(this.initTimer=null,this.sheildTimer=new ig.Timer(0.05));
this.sheildTimer&&0<this.sheildTimer.delta()&&(3>this.shieldAnim?(this.shieldAnim++,this.sheildTimer.reset()):(this.sheildTimer=null,this.moveTimer=new ig.Timer(0.0010),this.mIconTimer=new ig.Timer(0.05),this.titleTimer=new ig.Timer(0.15)));

this.moveTimer&&0<this.moveTimer.delta()&&(this.move+=0.3,this.moveTimer.reset());
this.mIconTimer&&0<this.mIconTimer.delta()&&(12>this.mIconAnim?(this.mIconAnim++,this.moveTimer.reset()):this.mIconTimer=null);
this.titleTimer&&0<this.titleTimer.delta()&&(11>this.titleAnim?(this.titleAnim++,this.titleTimer.reset()):(this.titleTimer=null,this.nextLevelTimer=new ig.Timer(1)));
this.nextLevelTimer&&0<this.nextLevelTimer.delta()&&(this.nextLevelTimer=null,ig.game.director.nextLevel(),ig.system.context.globalAlpha=
1,ig.game.playBackgroundMusic())
},draw:function(){
if(!ig.global.wm){
this.nextLevelTimer&&0>this.nextLevelTimer.delta()&&(ig.system.context.globalAlpha=-this.nextLevelTimer.delta());
if(this.moveTimer){
var a=ig.system.context;
a.save();
var b=ig.system.width/2,c=ig.system.height/2;
a.translate(b,c);
a.rotate(this.move*Math.PI/180);
a.beginPath();
a.moveTo(0,0);
for(var d=0,f=1;
48>=f;
f+=1)a.lineTo(0+800*Math.cos(2*f*Math.PI/48),0+800*Math.sin(2*f*Math.PI/48)),d++,2==d&&(d=0,a.lineTo(0,0));
a.translate(-b,-c);

b=a.createRadialGradient(b,c,100,b,c,250);
b.addColorStop(0,"rgba(255,255,255,0.1)");
b.addColorStop(1,"rgba(0,0,0,0)");
a.fillStyle=b;
a.fill();
a.restore()
}this.parent();
this.shieldImage.drawTile(ig.system.width/2-91,0-(768-ig.system.height)/2,this.shieldAnim,182,768);
this.moveTimer&&(this.mIconImage.drawTile(ig.system.width/2-96,ig.system.height/2-70,this.mIconAnim,166,160),this.titleImage.drawTile(ig.system.width/2-204,ig.system.height/2+100,this.titleAnim,409,76));
ig.system.context.globalAlpha=1
}
}
})
});

ig.baked=!0;

ig.module("game.entities.pointer").requires("impact.entity").defines(function(){
EntityPointer=ig.Entity.extend({
type:ig.Entity.TYPE.A,checkAgainst:ig.Entity.TYPE.B,isClicking:!1,isHovering:!1,check:function(a){
this.isHovering=!0;
this.isClicking&&"function"==typeof a.clicked&&a.clicked();
this.isHovering&&"function"==typeof a.hovered&&a.hovered()
},update:function(){
if(ig.ua.mobile){
var a=window.innerHeight/mobileHeight;
this.pos.x=ig.input.mouse.x/(window.innerWidth/mobileWidth)-this.size.x/2+ig.game.screen.x;

this.pos.y=ig.input.mouse.y/a-this.size.y/2
}else this.pos.x=ig.input.mouse.x/multiplier-this.size.x/2+ig.game.screen.x,this.pos.y=ig.input.mouse.y/multiplier-this.size.y/2;
this.isClicking=ig.input.pressed("click")
}
})
});
ig.baked=!0;
ig.module("game.entities.pointer-selector").requires("game.entities.pointer").defines(function(){
EntityPointerSelector=EntityPointer.extend({
zIndex:1E3,_wmDrawBox:!0,_wmBoxColor:"rgba(0, 0, 255, 0.7)",size:{
x:20,y:20
},init:function(a,b,c){
this.parent(a,b,c)
}
})
});

ig.baked=!0;

ig.module("game.entities.select").requires("impact.entity").defines(function(){
EntitySelect=ig.Entity.extend({
type:ig.Entity.TYPE.B,checkAgainst:ig.Entity.TYPE.A,collides:ig.Entity.COLLIDES.NEVER,canSelect:!1,canSelectTimerDuration:0.35,zIndex:99999,isHovering:!1,isSelected:!1,init:function(a,b,c){
this.parent(a,b,c);
this.canSelectTimer=new ig.Timer(this.canSelectTimerDuration)
},doesClickableLayerExist:function(a){
for(k in dynamicClickableEntityDivs)if(k==a)return!0;
return!1
},checkClickableLayer:function(a,b,
c){
"undefined"==typeof wm&&(this.doesClickableLayerExist(a)?(ig.game.showOverlay([a]),$("#"+a).find("[href]").attr("href",b)):this.createClickableOutboundLayer(a,b,"media/misc/invisible.png",c))
},createClickableOutboundLayer:function(a,b,c,d){
var f=ig.$new("div");
f.id=a;
document.body.appendChild(f);
$("#"+f.id).css("float","left");
$("#"+f.id).css("width",this.size.x*multiplier);
$("#"+f.id).css("height",this.size.y*multiplier);
$("#"+f.id).css("position","absolute");
var l=w/2-destW/2,t=h/2-destH/2;
w==
mobileWidth?($("#"+f.id).css("left",this.pos.x),$("#"+f.id).css("top",this.pos.y)):($("#"+f.id).css("left",l+this.pos.x*multiplier),$("#"+f.id).css("top",t+this.pos.y*multiplier));
d?$("#"+f.id).html("<a target='_blank' href='"+b+"'><img style='width:100%;
height:100%' src='"+c+"'></a>"):$("#"+f.id).html("<a href='"+b+"'><img style='width:100%;
height:100%' src='"+c+"'></a>");
dynamicClickableEntityDivs[a]={

};
dynamicClickableEntityDivs[a].width=$("#"+f.id).width();
dynamicClickableEntityDivs[a].height=
$("#"+f.id).height();
dynamicClickableEntityDivs[a].entity_pos_x=this.pos.x;
dynamicClickableEntityDivs[a].entity_pos_y=this.pos.y
},hovered:function(){
this.isHovering=!0;
this.dehoverOthers()
},dehoverOthers:function(){
var a=ig.game.getEntitiesByType(EntitySelect);
for(i=0;
i<a.length;
i++)a[i]!=this&&(a[i].isHovering=!1)
},deselectOthers:function(){
var a=ig.game.getEntitiesByType(EntitySelect);
for(i=0;
i<a.length;
i++)a[i]!=this&&(a[i].isSelected=!1)
},update:function(){
this.parent();
this.canSelectTimer&&0<
this.canSelectTimer.delta()&&(this.canSelect=!0,this.canSelectTimer=null)
}
})
});
ig.baked=!0;
ig.module("game.levels.opening").requires("impact.image","game.entities.opening").defines(function(){
LevelOpening={
entities:[{
type:"EntityOpening",x:148,y:176
}],layer:[]
}
});
ig.baked=!0;

ig.module("game.levels.test-desktop").requires("impact.image").defines(function(){
LevelTestDesktop={
entities:[],layer:[{
name:"background",width:40,height:30,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/backgrounds/desktop/background.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:16,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40],[41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,
64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80],[81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160],[161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180,181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,
197,198,199,200],[201,202,203,204,205,206,207,208,209,210,211,212,213,214,215,216,217,218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,267,268,269,270,271,272,273,274,275,276,277,278,279,280],[281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300,301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320],
[321,322,323,324,325,326,327,328,329,330,331,332,333,334,335,336,337,338,339,340,341,342,343,344,345,346,347,348,349,350,351,352,353,354,355,356,357,358,359,360],[361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384,385,386,387,388,389,390,391,392,393,394,395,396,397,398,399,400],[401,402,403,404,405,406,407,408,409,410,411,412,413,414,415,416,417,418,419,420,421,422,423,424,425,426,427,428,429,430,431,432,433,434,435,436,437,438,439,440],[441,442,443,444,
445,446,447,448,449,450,451,452,453,454,455,456,457,458,459,460,461,462,463,464,465,466,467,468,469,470,471,472,473,474,475,476,477,478,479,480],[481,482,483,484,485,486,487,488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,507,508,509,510,511,512,513,514,515,516,517,518,519,520],[521,522,523,524,525,526,527,528,529,530,531,532,533,534,535,536,537,538,539,540,541,542,543,544,545,546,547,548,549,550,551,552,553,554,555,556,557,558,559,560],[561,562,563,564,565,566,567,568,
569,570,571,572,573,574,575,576,577,578,579,580,581,582,583,584,585,586,587,588,589,590,591,592,593,594,595,596,597,598,599,600],[601,602,603,604,605,606,607,608,609,610,611,612,613,614,615,616,617,618,619,620,621,622,623,624,625,626,627,628,629,630,631,632,633,634,635,636,637,638,639,640],[641,642,643,644,645,646,647,648,649,650,651,652,653,654,655,656,657,658,659,660,661,662,663,664,665,666,667,668,669,670,671,672,673,674,675,676,677,678,679,680],[681,682,683,684,685,686,687,688,689,690,691,692,
693,694,695,696,697,698,699,700,701,702,703,704,705,706,707,708,709,710,711,712,713,714,715,716,717,718,719,720],[721,722,723,724,725,726,727,728,729,730,731,732,733,734,735,736,737,738,739,740,741,742,743,744,745,746,747,748,749,750,751,752,753,754,755,756,757,758,759,760],[761,762,763,764,765,766,767,768,769,770,771,772,773,774,775,776,777,778,779,780,781,782,783,784,785,786,787,788,789,790,791,792,793,794,795,796,797,798,799,800],[801,802,803,804,805,806,807,808,809,810,811,812,813,814,815,816,
817,818,819,820,821,822,823,824,825,826,827,828,829,830,831,832,833,834,835,836,837,838,839,840],[841,842,843,844,845,846,847,848,849,850,851,852,853,854,855,856,857,858,859,860,861,862,863,864,865,866,867,868,869,870,871,872,873,874,875,876,877,878,879,880],[881,882,883,884,885,886,887,888,889,890,891,892,893,894,895,896,897,898,899,900,901,902,903,904,905,906,907,908,909,910,911,912,913,914,915,916,917,918,919,920],[921,922,923,924,925,926,927,928,929,930,931,932,933,934,935,936,937,938,939,940,
941,942,943,944,945,946,947,948,949,950,951,952,953,954,955,956,957,958,959,960],[961,962,963,964,965,966,967,968,969,970,971,972,973,974,975,976,977,978,979,980,981,982,983,984,985,986,987,988,989,990,991,992,993,994,995,996,997,998,999,1E3],[1001,1002,1003,1004,1005,1006,1007,1008,1009,1010,1011,1012,1013,1014,1015,1016,1017,1018,1019,1020,1021,1022,1023,1024,1025,1026,1027,1028,1029,1030,1031,1032,1033,1034,1035,1036,1037,1038,1039,1040],[1041,1042,1043,1044,1045,1046,1047,1048,1049,1050,1051,
1052,1053,1054,1055,1056,1057,1058,1059,1060,1061,1062,1063,1064,1065,1066,1067,1068,1069,1070,1071,1072,1073,1074,1075,1076,1077,1078,1079,1080],[1081,1082,1083,1084,1085,1086,1087,1088,1089,1090,1091,1092,1093,1094,1095,1096,1097,1098,1099,1100,1101,1102,1103,1104,1105,1106,1107,1108,1109,1110,1111,1112,1113,1114,1115,1116,1117,1118,1119,1120],[1121,1122,1123,1124,1125,1126,1127,1128,1129,1130,1131,1132,1133,1134,1135,1136,1137,1138,1139,1140,1141,1142,1143,1144,1145,1146,1147,1148,1149,1150,1151,
1152,1153,1154,1155,1156,1157,1158,1159,1160],[1161,1162,1163,1164,1165,1166,1167,1168,1169,1170,1171,1172,1173,1174,1175,1176,1177,1178,1179,1180,1181,1182,1183,1184,1185,1186,1187,1188,1189,1190,1191,1192,1193,1194,1195,1196,1197,1198,1199,1200]]
}]
};
LevelTestDesktopResources=[new ig.Image("media/graphics/backgrounds/desktop/background.jpg")]
});
ig.baked=!0;

ig.module("game.entities.title_startbutton").requires("impact.entity").defines(function(){
EntityTitle_startbutton=ig.Entity.extend({
size:{
x:144,y:60
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/game/gamestart.png",144,60),init:function(a,b,c){
this.parent(a,b,c);
this.addAnim("idle",1,[0])
},clicked:function(){
try{
ig.game.buttonSound.play()
}catch(a){
console.log(a)
}console.log("EntityTitle_startbutton");
for(key in dynamicClickableEntityDivs)ig.game.hideOverlay([key]);
ig.game.director.loadLevel(3);

_SETTINGS.API.Enabled&&_SETTINGS.API.Log.Events.InitializeGame&&(console.log("Log events initialize game enabled"),this.API_LOG_EVENTS_INIT_GAME)
}
})
});
ig.baked=!0;

ig.module("game.entities.gameplay_sound").requires("impact.entity").defines(function(){
EntityGameplay_sound=ig.Entity.extend({
size:{
x:40,y:30
},type:ig.Entity.TYPE.B,clickable:!0,animSheet:new ig.AnimationSheet("media/graphics/game/sound.png",40,30),init:function(a,b,c){
this.parent(a,b,c);
this.addAnim("notmuted",1,[0],!0);
this.addAnim("muted",1,[1],!0);
this.currentAnim=ig.game.soundEnabled?this.anims.notmuted.rewind():this.anims.muted.rewind()
},clicked:function(){
if(ig.game.soundEnabled)try{
ig.game.buttonSound.play()
}catch(a){
console.log(a)
}if(this.clickable){
console.log("this.clickable");

ig.game.soundEnabled?(this.currentAnim=this.anims.muted.rewind(),ig.game.mute()):(this.currentAnim=this.anims.notmuted.rewind(),ig.game.unmute());
this.clickable=!1;
var b=this;
this.timeout1=setTimeout(function(){
b.clickable=!0
},300)
}
}
})
});
ig.baked=!0;

ig.module("game.levels.test-mobile").requires("impact.image","game.entities.title_startbutton","game.entities.gameplay_sound","game.entities.branding-logo-placeholder","game.entities.button-more-games","game.entities.pointer-selector").defines(function(){
LevelTestMobile={
entities:[{
type:"EntityTitle_startbutton",x:56,y:476
},{
type:"EntityGameplay_sound",x:428,y:20
},{
type:"EntityBrandingLogoPlaceholder",x:224,y:556
},{
type:"EntityButtonMoreGames",x:240,y:484
},{
type:"EntityPointerSelector",x:8,y:-24
}],
layer:[{
name:"background",width:30,height:40,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/titlebg.png",repeat:!1,preRender:!0,distance:"1",tilesize:16,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],[31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60],[61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90],[91,92,93,94,95,96,97,98,99,100,101,102,103,
104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150],[151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180],[181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200,201,202,203,204,205,206,207,208,209,210],[211,212,213,214,215,216,217,218,219,220,221,222,223,224,225,226,227,
228,229,230,231,232,233,234,235,236,237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,267,268,269,270],[271,272,273,274,275,276,277,278,279,280,281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300],[301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320,321,322,323,324,325,326,327,328,329,330],[331,332,333,334,335,336,337,338,339,340,341,342,343,344,345,346,347,348,349,350,351,
352,353,354,355,356,357,358,359,360],[361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384,385,386,387,388,389,390],[391,392,393,394,395,396,397,398,399,400,401,402,403,404,405,406,407,408,409,410,411,412,413,414,415,416,417,418,419,420],[421,422,423,424,425,426,427,428,429,430,431,432,433,434,435,436,437,438,439,440,441,442,443,444,445,446,447,448,449,450],[451,452,453,454,455,456,457,458,459,460,461,462,463,464,465,466,467,468,469,470,471,472,473,474,475,
476,477,478,479,480],[481,482,483,484,485,486,487,488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,507,508,509,510],[511,512,513,514,515,516,517,518,519,520,521,522,523,524,525,526,527,528,529,530,531,532,533,534,535,536,537,538,539,540],[541,542,543,544,545,546,547,548,549,550,551,552,553,554,555,556,557,558,559,560,561,562,563,564,565,566,567,568,569,570],[571,572,573,574,575,576,577,578,579,580,581,582,583,584,585,586,587,588,589,590,591,592,593,594,595,596,597,598,599,
600],[601,602,603,604,605,606,607,608,609,610,611,612,613,614,615,616,617,618,619,620,621,622,623,624,625,626,627,628,629,630],[631,632,633,634,635,636,637,638,639,640,641,642,643,644,645,646,647,648,649,650,651,652,653,654,655,656,657,658,659,660],[661,662,663,664,665,666,667,668,669,670,671,672,673,674,675,676,677,678,679,680,681,682,683,684,685,686,687,688,689,690],[691,692,693,694,695,696,697,698,699,700,701,702,703,704,705,706,707,708,709,710,711,712,713,714,715,716,717,718,719,720],[721,722,
723,724,725,726,727,728,729,730,731,732,733,734,735,736,737,738,739,740,741,742,743,744,745,746,747,748,749,750],[751,752,753,754,755,756,757,758,759,760,761,762,763,764,765,766,767,768,769,770,771,772,773,774,775,776,777,778,779,780],[781,782,783,784,785,786,787,788,789,790,791,792,793,794,795,796,797,798,799,800,801,802,803,804,805,806,807,808,809,810],[811,812,813,814,815,816,817,818,819,820,821,822,823,824,825,826,827,828,829,830,831,832,833,834,835,836,837,838,839,840],[841,842,843,844,845,846,
847,848,849,850,851,852,853,854,855,856,857,858,859,860,861,862,863,864,865,866,867,868,869,870],[871,872,873,874,875,876,877,878,879,880,881,882,883,884,885,886,887,888,889,890,891,892,893,894,895,896,897,898,899,900],[901,902,903,904,905,906,907,908,909,910,911,912,913,914,915,916,917,918,919,920,921,922,923,924,925,926,927,928,929,930],[931,932,933,934,935,936,937,938,939,940,941,942,943,944,945,946,947,948,949,950,951,952,953,954,955,956,957,958,959,960],[961,962,963,964,965,966,967,968,969,970,
971,972,973,974,975,976,977,978,979,980,981,982,983,984,985,986,987,988,989,990],[991,992,993,994,995,996,997,998,999,1E3,1001,1002,1003,1004,1005,1006,1007,1008,1009,1010,1011,1012,1013,1014,1015,1016,1017,1018,1019,1020],[1021,1022,1023,1024,1025,1026,1027,1028,1029,1030,1031,1032,1033,1034,1035,1036,1037,1038,1039,1040,1041,1042,1043,1044,1045,1046,1047,1048,1049,1050],[1051,1052,1053,1054,1055,1056,1057,1058,1059,1060,1061,1062,1063,1064,1065,1066,1067,1068,1069,1070,1071,1072,1073,1074,1075,
1076,1077,1078,1079,1080],[1081,1082,1083,1084,1085,1086,1087,1088,1089,1090,1091,1092,1093,1094,1095,1096,1097,1098,1099,1100,1101,1102,1103,1104,1105,1106,1107,1108,1109,1110],[1111,1112,1113,1114,1115,1116,1117,1118,1119,1120,1121,1122,1123,1124,1125,1126,1127,1128,1129,1130,1131,1132,1133,1134,1135,1136,1137,1138,1139,1140],[1141,1142,1143,1144,1145,1146,1147,1148,1149,1150,1151,1152,1153,1154,1155,1156,1157,1158,1159,1160,1161,1162,1163,1164,1165,1166,1167,1168,1169,1170],[1171,1172,1173,1174,
1175,1176,1177,1178,1179,1180,1181,1182,1183,1184,1185,1186,1187,1188,1189,1190,1191,1192,1193,1194,1195,1196,1197,1198,1199,1200]]
}]
};
LevelTestMobileResources=[new ig.Image("media/graphics/game/titlebg.png")]
});
ig.baked=!0;

ig.module("game.entities.gameplay_back").requires("impact.entity").defines(function(){
EntityGameplay_back=ig.Entity.extend({
size:{
x:92,y:34
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/game/back.png",92,34),timer:new ig.Timer(1),clickable:!0,init:function(a,b,c){
this.parent(a,b,c);
this.addAnim("bonus",1,[0])
},clicked:function(){
if(ig.game.soundEnabled)try{
ig.game.buttonSound.play()
}catch(a){
console.log(a)
}ig.game.director.loadLevel(3);
this.clickable=!1;
this.timer.set(0.5);

ig.game.endGame()
}
})
});
ig.baked=!0;

ig.module("game.entities.brand").requires("impact.entity").defines(function(){
EntityBrand=ig.Entity.extend({
type:ig.Entity.TYPE.B,index:0,size:{
x:265,y:270
},brandnum:128,anim1Sheet:new ig.AnimationSheet("media/graphics/game/brand1.png",265,270),anim2Sheet:new ig.AnimationSheet("media/graphics/game/brand2.png",265,270),anim3Sheet:new ig.AnimationSheet("media/graphics/game/brand3.png",265,270),anim4Sheet:new ig.AnimationSheet("media/graphics/game/brand4.png",265,270),anim5Sheet:new ig.AnimationSheet("media/graphics/game/brand5.png",
265,270),init:function(a,b,c){
this.parent(a,b,c);
for(a=0;
a<this.brandnum;
a++)10>a?this.anims[a]=new ig.Animation(this.anim1Sheet,1,[a],!0):9<=a&&39>a?this.anims[a]=new ig.Animation(this.anim2Sheet,1,[a-10],!0):39<=a&&69>a?this.anims[a]=new ig.Animation(this.anim3Sheet,1,[a-39],!0):69<=a&&99>a?this.anims[a]=new ig.Animation(this.anim4Sheet,1,[a-69],!0):99<=a&&127>a&&(this.anims[a]=new ig.Animation(this.anim5Sheet,1,[a-99],!0));
this.currentAnim=this.anims[this.index]
},update:function(){
this.parent()
},
clicked:function(){
console.log("EntityBoard clicked")
}
})
});
ig.baked=!0;

ig.module("game.entities.board").requires("impact.entity","game.entities.brand").defines(function(){
EntityBoard=ig.Entity.extend({
type:ig.Entity.TYPE.B,index:0,size:{
x:265,y:270
},brandName:[],key:"",brandnum:128,init:function(a,b,c){
this.parent(a,b,c);
a=this.pos.x;
b=this.pos.y;
this.brandName="starbucks ikea nike louisvuitton amazon mcdonalds samsung toyota mastercard cocacola adidas nescafe heineken calvinklein siemens dodge blackberry drpepper marlboro chevron kellogs adobe burgerking sonyericsson canon kodak ford HBO evian opel IBM columbia chevrolet blockbuster dolby timberland ESPN AMD hilton audi samsonite microsoft colgate tagheuer kenwood chanel kraft qualcomm flickr olympus bayer citroen TDK dreamworks pampers lotto lufthansa levis spotify oakley GAP facebook chrome yamaha knorr xbox landrover cadillac nintendo blizzard virgin tacobell LG volvo playstation jaguar sega verizon mini UPS fujitsu kleenex whatsapp mattel vans speedo subway sony visa toysrus nvidia mercedesbenz KFC word quicksilver wilson sesamestreet HP tesco BBC target pizzahut ebay twitter nikon burton nokia swarovski hyundai redbull bluetooth corona vodafone fosters roxy pepsi philips omega thenorthface NBC goodyear continental yahoo nissan wella olay BMW".split(" ");
"undefined"==
typeof wm&&(c=ig.game.playerStats.currentLevel,ig.game.playerStats&&(this.key=this.brandName[c].toLowerCase()),ig.game.spawnEntity&&ig.game.spawnEntity(EntityBrand,a,b,{
index:c,board:this
}));
var d=this;
setTimeout(function(){
d.genkey()
},100)
},update:function(){
this.parent()
},clicked:function(){

},checkletter:function(){
for(var a="",b=0;
b<ig.game.getEntitiesByType(EntityKeyblack).length;
b++){
var c,d=0;
do c=ig.game.getEntitiesByType(EntityKeyblack)[d],d++;
while(c.index!=b&&d<ig.game.getEntitiesByType(EntityKeyblack).length);

""!=c.letter&&(a+=c.letter)
}if(a.length==this.key.length)if(a==this.key.toLowerCase()){
console.log("win");
if(ig.game.soundEnabled)try{
ig.game.correctSound.play()
}catch(f){
console.log(f)
}ig.game.getEntitiesByType(EntityGameplay_win)[0].fadeInMenu()
}else{
if(ig.game.soundEnabled)try{
ig.game.falseSound.play()
}catch(l){
console.log(l)
}console.log("lose");
ig.game.getEntitiesByType(EntityGameplay_lose)[0].fadeInMenu()
}
},genkey:function(){
if(ig.game.getEntitiesByType){
console.log(ig.game.getEntitiesByType(EntityKeyboardblack).length);

if(0<ig.game.getEntitiesByType(EntityKeyboardblack).length){
var a=ig.game.getEntitiesByType(EntityKeyboardblack)[0];
a.key=this.key.toLowerCase();
console.log("EntityBoard keyboardblack.genkey() ");
a.genkey()
}0<ig.game.getEntitiesByType(EntityKeyboardwhite).length&&(a=ig.game.getEntitiesByType(EntityKeyboardwhite)[0],a.key=this.key.toLowerCase(),a.genkey())
}
},correctletter:function(){
for(var a=this.key.toLowerCase(),b=0;
b<ig.game.getEntitiesByType(EntityKeyblack).length;
b++){
var c,d=0;
do c=ig.game.getEntitiesByType(EntityKeyblack)[d],
d++;
while(c.index!=b&&d<ig.game.getEntitiesByType(EntityKeyblack).length);
d=a.substring(b,b+1);
if(""==c.letter||""!=c.letter&&c.letter!=d){
for(b=0;
b<ig.game.getEntitiesByType(EntityKeywhite).length;
b++)if(a=ig.game.getEntitiesByType(EntityKeywhite)[b],a.letter==c.letter&&!0!=a.clickenable){
a.currentAnim.alpha=1;
a.clickenable=!0;
console.log("return white");
break
}for(b=0;
b<ig.game.getEntitiesByType(EntityKeywhite).length;
b++)if(a=ig.game.getEntitiesByType(EntityKeywhite)[b],a.letter==d&&!1!=a.clickenable){
a.currentAnim.alpha=
0;
a.clickenable=!1;
console.log("cancel white");
break
}c.setletter(d,-1);
c.clickenable=!1;
c.currentAnim.alpha=0.5;
return!0
}
}return!1
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.keyblack").requires("impact.entity").defines(function(){
EntityKeyblack=ig.Entity.extend({
type:ig.Entity.TYPE.B,index:"",is_opened:!1,board:null,size:{
x:24*0.7,y:24*0.7
},offset:{
x:0,y:5
},startflash:!1,letter:"",timer:new ig.Timer(1),keywhiteindex:0,clickenable:!0,animSheet:new ig.AnimationSheet("media/graphics/game/keyblack.png",24,32),init:function(a,b,c){
this.parent(a,b,c);
a="0123456789abcdefghijklmnopqrstuvwxyz ".split("");
for(b=0;
b<a.length;
b++)this.addAnim(a[b],1,[b]);

this.currentAnim=this.anims[" "];
this.currentAnim.alpha=1;
this.timer.set(0.5)
},update:function(){
this.parent()
},clicked:function(){
if(ig.game.soundEnabled)try{
ig.game.buttonSound.play()
}catch(a){
console.log(a)
}console.log("Keyblack clicked");
if(this.clickenable){
this.letter="";
this.currentAnim=this.anims[" "];
for(var b=0;
b<ig.game.getEntitiesByType(EntityKeywhite).length;
b++){
var c=ig.game.getEntitiesByType(EntityKeywhite)[b];
c.index==this.keywhiteindex&&(c.currentAnim.alpha=1,c.clickenable=!0)
}
}
},
setletter:function(a,b){
this.letter=a;
this.currentAnim=this.anims[this.letter];
this.keywhiteindex=b;
ig.game.getEntitiesByType(EntityBoard)[0].checkletter()
}
})
});
ig.baked=!0;

ig.module("game.entities.keyboardblack").requires("impact.entity","game.entities.keyblack").defines(function(){
EntityKeyboardblack=ig.Entity.extend({
type:ig.Entity.TYPE.B,index:0,size:{
x:24,y:32
},boardrow:2,boardcol:6,key:"",init:function(a,b,c){
this.parent(a,b,c)
},update:function(){
this.parent()
},clicked:function(){
console.log("Keyboardblack clicked")
},genkey:function(){
var a=0;
this.key.length>this.boardrow*this.boardcol&&(this.boardcol=Math.max(Math.ceil(this.key.length/this.boardrow),this.boardcol));

this.boardcol=Math.min(this.key.length,this.boardcol);
var b=34*this.boardcol,b=(ig.system.width-b)/2;
if(ig.game.spawnEntity)for(var c=0;
c<this.boardrow;
c++)for(var d=0;
d<this.boardcol;
d++)a<this.key.length&&(0<c&&(b=34*(this.key.length-this.boardcol),b=(ig.system.width-b)/2),ig.game.spawnEntity(EntityKeyblack,34*d+b,42*c+this.pos.y,{
index:a,board:this
}),ig.game.sortEntities(),a++)
}
})
});
ig.baked=!0;

ig.module("game.entities.gameplay_correct").requires("impact.entity").defines(function(){
EntityGameplay_correct=ig.Entity.extend({
size:{
x:87,y:76
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/game/correct.png",87,76),timer:new ig.Timer(1),clickable:!0,init:function(a,b,c){
this.parent(a,b,c);
this.addAnim("bonus",1,[0])
},draw:function(){
this.parent();
"undefined"==typeof wm&&(ig.system.context.font="20px Arial",ig.system.context.fillStyle="#FFFFFF",this.offsetx=9<ig.game.playerStats.tipscorrect?
7:0,ig.system.context.fillText(ig.game.playerStats.tipscorrect,this.pos.x+this.size.x/2-this.offsetx,this.pos.y+this.size.y/2+22));
this.timer&&0<this.timer.delta()&&(this.clickable=!0)
},clicked:function(){
if(ig.game.soundEnabled)try{
ig.game.buttonSound.play()
}catch(a){
console.log(a)
}0<ig.game.playerStats.tipscorrect&&this.clickable&&(ig.game.getEntitiesByType(EntityBoard)[0].correctletter()&&ig.game.playerStats.tipscorrect--,this.clickable=!1,this.timer.set(0.5))
}
})
});
ig.baked=!0;

ig.module("game.entities.gameplay_level").requires("impact.entity").defines(function(){
EntityGameplay_level=ig.Entity.extend({
size:{
x:113,y:42
},animSheet:new ig.AnimationSheet("media/graphics/game/level.png",113,42),init:function(a,b,c){
this.parent(a,b,c);
this.addAnim("score",1,[0]);
"undefined"==typeof wm&&(this.level=ig.game.playerStats.currentLevel)
},draw:function(){
this.parent();
"undefined"==typeof wm&&(ig.system.context.font="20px Arial",ig.system.context.fillStyle="#FFFFFF",this.offsetx=126<
ig.game.playerStats.currentLevel?30:25,10>this.level?this.currentlevel=1:9<=this.level&&39>this.level?this.currentlevel=2:39<=this.level&&69>this.level?this.currentlevel=3:69<=this.level&&99>this.level?this.currentlevel=4:99<=this.level&&127>this.level&&(this.currentlevel=5),ig.system.context.fillText(this.currentlevel,this.pos.x+this.size.x-this.offsetx,this.pos.y+this.size.y/2+8))
}
})
});
ig.baked=!0;

ig.module("game.entities.gameplay_skip").requires("impact.entity").defines(function(){
EntityGameplay_skip=ig.Entity.extend({
size:{
x:87,y:76
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/game/skip.png",87,76),timer:new ig.Timer(1),clickable:!0,init:function(a,b,c){
this.parent(a,b,c);
this.addAnim("bonus",1,[0])
},draw:function(){
this.parent();
"undefined"==typeof wm&&(ig.system.context.font="20px Arial",ig.system.context.fillStyle="#FFFFFF",this.offsetx=9<ig.game.playerStats.tipsskip?
7:0,ig.system.context.fillText(ig.game.playerStats.tipsskip,this.pos.x+this.size.x/2-this.offsetx,this.pos.y+this.size.y/2+22));
this.timer&&0<this.timer.delta()&&(this.clickable=!0)
},clicked:function(){
if(ig.game.soundEnabled)try{
ig.game.buttonSound.play()
}catch(a){
console.log(a)
}if(0<ig.game.playerStats.tipsskip&&this.clickable){
ig.game.playerStats.currentLevel+=1;
ig.game.playerStats.maxLevel<=ig.game.playerStats.currentLevel&&(ig.game.playerStats.maxLevel=ig.game.playerStats.currentLevel);
var b=
ig.game.playerStats.maxLevel=ig.game.playerStats.currentLevel;
127!=b&&10!=b&&39!=b&&69!=b&&99!=b?(ig.game.playerStats.tipsskip--,ig.game.director.loadLevel(2),this.clickable=!1,this.timer.set(0.5)):ig.game.director.loadLevel(3)
}
}
})
});
ig.baked=!0;

ig.module("game.entities.keywhite").requires("impact.entity").defines(function(){
EntityKeywhite=ig.Entity.extend({
type:ig.Entity.TYPE.B,index:0,letter:"",is_opened:!1,board:null,size:{
x:30,y:30
},offset:{
x:10,y:15
},clickenable:!1,timer:new ig.Timer(1),animSheet:new ig.AnimationSheet("media/graphics/game/keywhite.png",43,57),init:function(a,b,c){
this.parent(a,b,c);
a="0123456789abcdefghijklmnopqrstuvwxyz".split("");
for(b=0;
b<a.length;
b++)this.addAnim(a[b],1,[b]);
this.currentAnim=this.anims[this.letter];

this.currentAnim.alpha=1;
this.timer.set(0.5)
},update:function(){
this.parent();
this.timer&&0!=this.timer.delta()&&(this.timer=null,this.clickenable=!0)
},clicked:function(){
if(ig.game.soundEnabled)try{
ig.game.buttonSound.play()
}catch(a){
console.log(a)
}console.log("EntityKeywhite clicked");
if(this.clickenable)for(var b=0;
b<ig.game.getEntitiesByType(EntityKeyblack).length;
b++){
var c,d=0;
do c=ig.game.getEntitiesByType(EntityKeyblack)[d],d++;
while(c.index!=b&&d<ig.game.getEntitiesByType(EntityKeyblack).length);

if(""==c.letter){
c.setletter(this.letter,this.index);
this.currentAnim.alpha=0;
this.clickenable=!1;
break
}
}
}
})
});
ig.baked=!0;

ig.module("game.entities.keyboardwhite").requires("impact.entity","game.entities.keywhite").defines(function(){
EntityKeyboardwhite=ig.Entity.extend({
type:ig.Entity.TYPE.B,index:0,size:{
x:24,y:32
},boardrow:2,boardcol:6,key:"",correct_key:"",init:function(a,b,c){
this.parent(a,b,c)
},update:function(){
this.parent()
},clicked:function(){
console.log("Keyboardwhite clicked")
},genkey:function(){
var a=0;
this.correct_key=this.key;
this.boardcol=Math.max(Math.ceil(this.key.length/this.boardrow),this.boardcol);

for(var b=this.boardrow*this.boardcol,c="abcdefghijklmnopqrstuvxyz".split("");
this.key.length<b;
)this.key+=c.random();
b=this.key.split("").join(",");
b=b.split(",");
if(ig.game.spawnEntity){
console.log("init spawnEntity ");
for(var d=0;
d<this.boardrow;
d++)for(var f=0;
f<this.boardcol;
f++)if(18>=a){
var l=53*f+this.pos.x,t=53*d+this.pos.y,c=b.random(),b=this.arrayErase(b,c);
ig.game.spawnEntity(EntityKeywhite,l,t,{
index:a,letter:c,board:this
});
ig.game.sortEntities();
a++
}
}
},arrayErase:function(a,b){
for(var c=
a.length;
c--;
)if(a[c]===b){
a.splice(c,1);
break
}return a
},eraseletter:function(){
for(var a=0;
a<ig.game.getEntitiesByType(EntityKeywhite).length;
a++){
var b=ig.game.getEntitiesByType(EntityKeywhite)[a];
if(b.clickenable&&0>this.correct_key.indexOf(b.letter))return b.clickenable=!1,b.currentAnim.alpha=0,!0
}return!1
}
})
});
ig.baked=!0;

ig.module("game.entities.gameplay_erase").requires("impact.entity").defines(function(){
EntityGameplay_erase=ig.Entity.extend({
size:{
x:87,y:76
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/game/erase.png",87,76),timer:new ig.Timer(1),clickable:!0,init:function(a,b,c){
this.parent(a,b,c);
this.addAnim("bonus",1,[0])
},draw:function(){
this.parent();
"undefined"==typeof wm&&(ig.system.context.font="20px Arial",ig.system.context.fillStyle="#FFFFFF",this.offsetx=9<ig.game.playerStats.tipserase?
7:0,ig.system.context.fillText(ig.game.playerStats.tipserase,this.pos.x+this.size.x/2-this.offsetx,this.pos.y+this.size.y/2+22));
this.timer&&0<this.timer.delta()&&(this.clickable=!0)
},clicked:function(){
if(ig.game.soundEnabled)try{
ig.game.buttonSound.play()
}catch(a){
console.log(a)
}0<ig.game.playerStats.tipserase&&this.clickable&&(ig.game.getEntitiesByType(EntityKeyboardwhite)[0].eraseletter()&&ig.game.playerStats.tipserase--,this.clickable=!1,this.timer.set(0.5))
}
})
});
ig.baked=!0;

ig.module("game.entities.gameplay_sharefb").requires("impact.entity").defines(function(){
EntityGameplay_sharefb=ig.Entity.extend({
size:{
x:76,y:76
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/game/facebookicon.png",76,76),timer:new ig.Timer(1),clickable:!0,zIndex:104,init:function(a,b,c){
this.parent(a,b,c);
this.addAnim("bonus",1,[0])
},update:function(){
this.parent();
if(null==this.initOffSetX){
var a=ig.game.getEntitiesByType(EntityGameplay_win)[0];
this.initOffSetX=this.pos.x-
a.pos.x;
this.initOffSetY=this.pos.y-a.pos.y
}a=ig.game.getEntitiesByType(EntityGameplay_win)[0];
this.pos.x=a.pos.x+this.initOffSetX;
this.pos.y=a.pos.y+this.initOffSetY
},clicked:function(){
if(ig.game.soundEnabled)try{
ig.game.buttonSound.play()
}catch(a){
console.log(a)
}this.clickable&&(this.clickable=!1,this.timer.set(0.5))
}
})
});
ig.baked=!0;

ig.module("game.entities.gameplay_win").requires("impact.entity").defines(function(){
EntityGameplay_win=ig.Entity.extend({
size:{
x:445,y:294
},type:ig.Entity.TYPE.B,initOffSet:null,zIndex:105,active:!1,animSheet:new ig.AnimationSheet("media/graphics/game/win.png",445,294),init:function(a,b,c){
this.parent(a,b,c);
this.addAnim("idle",1,[0])
},clicked:function(){

},fadeInMenu:function(){
var a=0,a=ig.ua.mobile?(480-this.size.y)/2:(416-this.size.y)/2;
this.tween({
pos:{
y:a
}
},0.1,{
easing:ig.Tween.Easing.Quadratic.EaseInOut,
onComplete:function(){

}
}).start()
},fadeOutMenu:function(){
console.log("fadeOutMenu");
this.tween({
pos:{
y:700
}
},0.1,{
easing:ig.Tween.Easing.Quadratic.EaseInOut,onComplete:function(){

}
}).start()
}
})
});
ig.baked=!0;

ig.module("game.entities.gameplay_lose").requires("impact.entity").defines(function(){
EntityGameplay_lose=ig.Entity.extend({
size:{
x:455,y:297
},type:ig.Entity.TYPE.B,initOffSet:null,zIndex:105,active:!1,animSheet:new ig.AnimationSheet("media/graphics/game/lose.png",455,297),init:function(a,b,c){
this.parent(a,b,c);
this.addAnim("idle",1,[0])
},clicked:function(){

},fadeInMenu:function(){
console.log("EntityGameplay_lose fadeInMenu");
var a=0,b=this,a=ig.ua.mobile?(480-this.size.y)/2:(416-this.size.y)/2;

this.tween({
pos:{
y:a
}
},0.1,{
easing:ig.Tween.Easing.Quadratic.EaseInOut,onComplete:function(){
this.timeout1=setTimeout(function(){
b.fadeOutMenu()
},2E3)
}
}).start()
},fadeOutMenu:function(){
console.log("fadeOutMenu");
this.tween({
pos:{
y:700
}
},0.1,{
easing:ig.Tween.Easing.Quadratic.EaseInOut,onComplete:function(){

}
}).start()
}
})
});
ig.baked=!0;

ig.module("game.entities.gameplay_continue").requires("impact.entity").defines(function(){
EntityGameplay_continue=ig.Entity.extend({
size:{
x:144,y:50
},zIndex:106,type:ig.Entity.TYPE.B,active:!1,animSheet:new ig.AnimationSheet("media/graphics/game/continue.png",144,50),init:function(a,b,c){
this.parent(a,b,c);
this.addAnim("yes",1,[0])
},clicked:function(){
if(ig.game.soundEnabled)try{
ig.game.buttonSound.play()
}catch(a){
console.log(a)
}ig.game.playerStats.currentLevel+=1;
ig.game.playerStats.maxLevel<=ig.game.playerStats.currentLevel&&
(ig.game.playerStats.maxLevel=ig.game.playerStats.currentLevel);
var b=ig.game.playerStats.currentLevel;
127!=b&&10!=b&&39!=b&&69!=b&&99!=b?(b=Math.floor(3*Math.random()),0==b?ig.game.playerStats.tipsskip+=1:1==b?ig.game.playerStats.tipscorrect+=1:ig.game.playerStats.tipserase+=1,ig.game.director.loadLevel(2)):ig.game.director.loadLevel(3);
ig.game.endGame();
ig.game.playerStats.score+=100;
_SETTINGS.API.Enabled&&(_SETTINGS.API.Log.Events.Level.Win&&(console.log("Log events level win enabled"),this.API_LOG_EVENTS_LEVEL_WIN),
_SETTINGS.API.Log.Events.Level.End&&(console.log("Log events level end enabled"),this.API_LOG_EVENTS_LEVEL_END))
},update:function(){
this.parent();
if(null==this.initOffSetX){
var a=ig.game.getEntitiesByType(EntityGameplay_win)[0];
this.initOffSetX=this.pos.x-a.pos.x;
this.initOffSetY=this.pos.y-a.pos.y
}a=ig.game.getEntitiesByType(EntityGameplay_win)[0];
this.pos.x=a.pos.x+this.initOffSetX;
this.pos.y=a.pos.y+this.initOffSetY
}
})
});
ig.baked=!0;

ig.module("game.levels.gameplay-mobile").requires("impact.image","game.entities.gameplay_back","game.entities.board","game.entities.keyboardblack","game.entities.gameplay_correct","game.entities.gameplay_level","game.entities.gameplay_skip","game.entities.keyboardwhite","game.entities.gameplay_erase","game.entities.gameplay_sound","game.entities.gameplay_sharefb","game.entities.gameplay_win","game.entities.gameplay_lose","game.entities.gameplay_continue","game.entities.pointer-selector").defines(function(){
LevelGameplayMobile=
{
entities:[{
type:"EntityGameplay_back",x:8,y:16
},{
type:"EntityBoard",x:104,y:92
},{
type:"EntityKeyboardblack",x:136,y:384
},{
type:"EntityGameplay_correct",x:392,y:220
},{
type:"EntityGameplay_level",x:184,y:12
},{
type:"EntityGameplay_skip",x:392,y:124
},{
type:"EntityKeyboardwhite",x:92,y:464
},{
type:"EntityGameplay_erase",x:392,y:316
},{
type:"EntityGameplay_sound",x:420,y:16
},{
type:"EntityGameplay_sharefb",x:32,y:884
},{
type:"EntityGameplay_win",x:16,y:660
},{
type:"EntityGameplay_lose",x:8,y:956
},{
type:"EntityGameplay_continue",
x:32,y:836
},{
type:"EntityPointerSelector",x:0,y:-24
}],layer:[{
name:"background",width:30,height:40,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/bg.png",repeat:!1,preRender:!0,distance:"1",tilesize:16,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],[31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60],[61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,
90],[91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150],[151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180],[181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200,201,202,203,204,205,206,207,208,209,210],[211,212,213,214,215,
216,217,218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,267,268,269,270],[271,272,273,274,275,276,277,278,279,280,281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300],[301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320,321,322,323,324,325,326,327,328,329,330],[331,332,333,334,335,336,337,338,339,
340,341,342,343,344,345,346,347,348,349,350,351,352,353,354,355,356,357,358,359,360],[361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384,385,386,387,388,389,390],[391,392,393,394,395,396,397,398,399,400,401,402,403,404,405,406,407,408,409,410,411,412,413,414,415,416,417,418,419,420],[421,422,423,424,425,426,427,428,429,430,431,432,433,434,435,436,437,438,439,440,441,442,443,444,445,446,447,448,449,450],[451,452,453,454,455,456,457,458,459,460,461,462,463,
464,465,466,467,468,469,470,471,472,473,474,475,476,477,478,479,480],[481,482,483,484,485,486,487,488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,507,508,509,510],[511,512,513,514,515,516,517,518,519,520,521,522,523,524,525,526,527,528,529,530,531,532,533,534,535,536,537,538,539,540],[541,542,543,544,545,546,547,548,549,550,551,552,553,554,555,556,557,558,559,560,561,562,563,564,565,566,567,568,569,570],[571,572,573,574,575,576,577,578,579,580,581,582,583,584,585,586,587,
588,589,590,591,592,593,594,595,596,597,598,599,600],[601,602,603,604,605,606,607,608,609,610,611,612,613,614,615,616,617,618,619,620,621,622,623,624,625,626,627,628,629,630],[631,632,633,634,635,636,637,638,639,640,641,642,643,644,645,646,647,648,649,650,651,652,653,654,655,656,657,658,659,660],[661,662,663,664,665,666,667,668,669,670,671,672,673,674,675,676,677,678,679,680,681,682,683,684,685,686,687,688,689,690],[691,692,693,694,695,696,697,698,699,700,701,702,703,704,705,706,707,708,709,710,711,
712,713,714,715,716,717,718,719,720],[721,722,723,724,725,726,727,728,729,730,731,732,733,734,735,736,737,738,739,740,741,742,743,744,745,746,747,748,749,750],[751,752,753,754,755,756,757,758,759,760,761,762,763,764,765,766,767,768,769,770,771,772,773,774,775,776,777,778,779,780],[781,782,783,784,785,786,787,788,789,790,791,792,793,794,795,796,797,798,799,800,801,802,803,804,805,806,807,808,809,810],[811,812,813,814,815,816,817,818,819,820,821,822,823,824,825,826,827,828,829,830,831,832,833,834,835,
836,837,838,839,840],[841,842,843,844,845,846,847,848,849,850,851,852,853,854,855,856,857,858,859,860,861,862,863,864,865,866,867,868,869,870],[871,872,873,874,875,876,877,878,879,880,881,882,883,884,885,886,887,888,889,890,891,892,893,894,895,896,897,898,899,900],[901,902,903,904,905,906,907,908,909,910,911,912,913,914,915,916,917,918,919,920,921,922,923,924,925,926,927,928,929,930],[931,932,933,934,935,936,937,938,939,940,941,942,943,944,945,946,947,948,949,950,951,952,953,954,955,956,957,958,959,
960],[961,962,963,964,965,966,967,968,969,970,971,972,973,974,975,976,977,978,979,980,981,982,983,984,985,986,987,988,989,990],[991,992,993,994,995,996,997,998,999,1E3,1001,1002,1003,1004,1005,1006,1007,1008,1009,1010,1011,1012,1013,1014,1015,1016,1017,1018,1019,1020],[1021,1022,1023,1024,1025,1026,1027,1028,1029,1030,1031,1032,1033,1034,1035,1036,1037,1038,1039,1040,1041,1042,1043,1044,1045,1046,1047,1048,1049,1050],[1051,1052,1053,1054,1055,1056,1057,1058,1059,1060,1061,1062,1063,1064,1065,1066,
1067,1068,1069,1070,1071,1072,1073,1074,1075,1076,1077,1078,1079,1080],[1081,1082,1083,1084,1085,1086,1087,1088,1089,1090,1091,1092,1093,1094,1095,1096,1097,1098,1099,1100,1101,1102,1103,1104,1105,1106,1107,1108,1109,1110],[1111,1112,1113,1114,1115,1116,1117,1118,1119,1120,1121,1122,1123,1124,1125,1126,1127,1128,1129,1130,1131,1132,1133,1134,1135,1136,1137,1138,1139,1140],[1141,1142,1143,1144,1145,1146,1147,1148,1149,1150,1151,1152,1153,1154,1155,1156,1157,1158,1159,1160,1159,1162,1163,1164,1165,
1166,1167,1168,1169,1170],[1171,1172,1173,1174,1175,1176,1177,1178,1179,1180,1181,1182,1183,1184,1185,1186,1187,1188,1189,1190,1191,1192,1193,1194,1195,1196,1197,1198,1199,1200]]
}]
};
LevelGameplayMobileResources=[new ig.Image("media/graphics/game/bg.png")]
});
ig.baked=!0;

ig.module("game.entities.gameselect").requires("impact.entity").defines(function(){
EntityGameselect=ig.Entity.extend({
size:{
x:159,y:141
},type:ig.Entity.TYPE.B,zIndex:105,level:-1,nowlevel:0,totallevel:5,animSheet:new ig.AnimationSheet("media/graphics/gameselect/level_mix.png",159,141),init:function(a,b,c){
this.parent(a,b,c);
for(i=0;
i<2*this.totallevel;
i++)this.addAnim("p"+i,1,[i]);
if("undefined"==typeof wm){
a=ig.game.playerStats.currentLevel;
b=ig.game.playerStats.maxLevel;
switch(this.level){
case 0:this.currentAnim=
10<=b?this.anims.p1:this.anims.p0;
break;
case 1:this.currentAnim=39<=b?this.anims.p3:this.anims.p2;
break;
case 2:this.currentAnim=69<=b?this.anims.p5:this.anims.p4;
break;
case 3:this.currentAnim=99<=b?this.anims.p7:this.anims.p6;
break;
case 4:this.currentAnim=127<=b?this.anims.p9:this.anims.p8
}if(0==this.level)switch(!0){
case 0<=a&&10>a:ig.game.playerStats.unlock[0]=!0;
break;
case 10<=a&&39>a:ig.game.playerStats.unlock[0]=!0;
ig.game.playerStats.unlock[1]=!0;
break;
case 39<=a&&69>a:ig.game.playerStats.unlock[0]=
!0;
ig.game.playerStats.unlock[1]=!0;
ig.game.playerStats.unlock[2]=!0;
break;
case 69<=a&&99>a:ig.game.playerStats.unlock[0]=!0;
ig.game.playerStats.unlock[1]=!0;
ig.game.playerStats.unlock[2]=!0;
ig.game.playerStats.unlock[3]=!0;
break;
case 99<=a&&127>a:ig.game.playerStats.unlock[0]=!0,ig.game.playerStats.unlock[1]=!0,ig.game.playerStats.unlock[2]=!0,ig.game.playerStats.unlock[3]=!0,ig.game.playerStats.unlock[4]=!0
}!1==ig.game.playerStats.unlock[this.level]&&(this.currentAnim.alpha=0.5,this.type=ig.Entity.TYPE.A)
}
},
clicked:function(){
if(ig.game.soundEnabled)try{
ig.game.buttonSound.play()
}catch(a){
console.log(a)
}switch(this.level){
case 0:ig.game.playerStats.currentLevel=0;
break;
case 1:ig.game.playerStats.currentLevel=10;
break;
case 2:ig.game.playerStats.currentLevel=39;
break;
case 3:ig.game.playerStats.currentLevel=69;
break;
case 4:ig.game.playerStats.currentLevel=99
}ig.game.director.loadLevel(2)
}
})
});
ig.baked=!0;

ig.module("game.entities.gameselect_back").requires("impact.entity").defines(function(){
EntityGameselect_back=ig.Entity.extend({
size:{
x:92,y:34
},type:ig.Entity.TYPE.B,zIndex:105,active:!1,animSheet:new ig.AnimationSheet("media/graphics/gameselect/back.png",92,34),init:function(a,b,c){
this.parent(a,b,c);
this.addAnim("idle",1,[0])
},clicked:function(){
if(ig.game.soundEnabled)try{
ig.game.buttonSound.play()
}catch(a){
console.log(a)
}ig.game.director.loadLevel(1)
}
})
});
ig.baked=!0;

ig.module("game.entities.gameselect_reset").requires("impact.entity").defines(function(){
EntityGameselect_reset=ig.Entity.extend({
size:{
x:92,y:32
},type:ig.Entity.TYPE.B,zIndex:105,active:!1,animSheet:new ig.AnimationSheet("media/graphics/gameselect/reset.png",92,34),init:function(a,b,c){
this.parent(a,b,c);
this.addAnim("idle",1,[0])
},clicked:function(){
if(ig.game.soundEnabled)try{
ig.game.buttonSound.play()
}catch(a){
console.log(a)
}ig.game.resetPlayerStats();
ig.game.director.loadLevel(3)
}
})
});

ig.baked=!0;

ig.module("game.levels.mobileselect").requires("impact.image","game.entities.button-more-games","game.entities.gameselect","game.entities.gameselect_back","game.entities.gameselect_reset","game.entities.pointer-selector").defines(function(){
LevelMobileselect={
entities:[{
type:"EntityButtonMoreGames",x:244,y:488
},{
type:"EntityGameselect",x:40,y:80,settings:{
level:0
}
},{
type:"EntityGameselect",x:40,y:236,settings:{
level:2
}
},{
type:"EntityGameselect",x:264,y:236,settings:{
level:3
}
},{
type:"EntityGameselect",x:40,
y:404,settings:{
level:4
}
},{
type:"EntityGameselect",x:264,y:80,settings:{
level:1
}
},{
type:"EntityGameselect_back",x:76,y:580
},{
type:"EntityGameselect_reset",x:296,y:580
},{
type:"EntityPointerSelector",x:8,y:-32
}],layer:[{
name:"background",width:30,height:40,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/gameselect/bg.png",repeat:!1,preRender:!0,distance:"1",tilesize:16,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],[31,32,33,34,35,36,
37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60],[61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90],[91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150],[151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,
176,177,178,179,180],[181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200,201,202,203,204,205,206,207,208,209,210],[211,212,213,214,215,216,217,218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,267,268,269,270],[271,272,273,274,275,276,277,278,279,280,281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,
300],[301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320,321,322,323,324,325,326,327,328,329,330],[331,332,333,334,335,336,337,338,339,340,341,342,343,344,345,346,347,348,349,350,351,352,353,354,355,356,357,358,359,360],[361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384,385,386,387,388,389,390],[391,392,393,394,395,396,397,398,399,400,401,402,403,404,405,406,407,408,409,410,411,412,413,414,415,416,417,418,419,420],[421,422,
423,424,425,426,427,428,429,430,431,432,433,434,435,436,437,438,439,440,441,442,443,444,445,446,447,448,449,450],[451,452,453,454,455,456,457,458,459,460,461,462,463,464,465,466,467,468,469,470,471,472,473,474,475,476,477,478,479,480],[481,482,483,484,485,486,487,488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,507,508,509,510],[511,512,513,514,515,516,517,518,519,520,521,522,523,524,525,526,527,528,529,530,531,532,533,534,535,536,537,538,539,540],[541,542,543,544,545,546,
547,548,549,550,551,552,553,554,555,556,557,558,559,560,561,562,563,564,565,566,567,568,569,570],[571,572,573,574,575,576,577,578,579,580,581,582,583,584,585,586,587,588,589,590,591,592,593,594,595,596,597,598,599,600],[601,602,603,604,605,606,607,608,609,610,611,612,613,614,615,616,617,618,619,620,621,622,623,624,625,626,627,628,629,630],[631,632,633,634,635,636,637,638,639,640,641,642,643,644,645,646,647,648,649,650,651,652,653,654,655,656,657,658,659,660],[661,662,663,664,665,666,667,668,669,670,
671,672,673,674,675,676,677,678,679,680,681,682,683,684,685,686,687,688,689,690],[691,692,693,694,695,696,697,698,699,700,701,702,703,704,705,706,707,708,709,710,711,712,713,714,715,716,717,718,719,720],[721,722,723,724,725,726,727,728,729,730,731,732,733,734,735,736,737,738,739,740,741,742,743,744,745,746,747,748,749,750],[751,752,753,754,755,756,757,758,759,760,761,762,763,764,765,766,767,768,769,770,771,772,773,774,775,776,777,778,779,780],[781,782,783,784,785,786,787,788,789,790,791,792,793,794,
795,796,797,798,799,800,801,802,803,804,805,806,807,808,809,810],[811,812,813,814,815,816,817,818,819,820,821,822,823,824,825,826,827,828,829,830,831,832,833,834,835,836,837,838,839,840],[841,842,843,844,845,846,847,848,849,850,851,852,853,854,855,856,857,858,859,860,861,862,863,864,865,866,867,868,869,870],[871,872,873,874,875,876,877,878,879,880,881,882,883,884,885,886,887,888,889,890,891,892,893,894,895,896,897,898,899,900],[901,902,903,904,905,906,907,908,909,910,911,912,913,914,915,916,917,918,
919,920,921,922,923,924,925,926,927,928,929,930],[931,932,933,934,935,936,937,938,939,940,941,942,943,944,945,946,947,948,949,950,951,952,953,954,955,956,957,958,959,960],[961,962,963,964,965,966,967,968,969,970,971,972,973,974,975,976,977,978,979,980,981,982,983,984,985,986,987,988,989,990],[991,992,993,994,995,996,997,998,999,1E3,1001,1002,1003,1004,1005,1006,1007,1008,1009,1010,1011,1012,1013,1014,1015,1016,1017,1018,1019,1020],[1021,1022,1023,1024,1025,1026,1027,1028,1029,1030,1031,1032,1033,
1034,1035,1036,1037,1038,1039,1040,1041,1042,1043,1044,1045,1046,1047,1048,1049,1050],[1051,1052,1053,1054,1055,1056,1057,1058,1059,1060,1061,1062,1063,1064,1065,1066,1067,1068,1069,1070,1071,1072,1073,1074,1075,1076,1077,1078,1079,1080],[1081,1082,1083,1084,1085,1086,1087,1088,1089,1090,1091,1092,1093,1094,1095,1096,1097,1098,1099,1100,1101,1102,1103,1104,1105,1106,1107,1108,1109,1110],[1111,1112,1113,1114,1115,1116,1117,1118,1119,1120,1121,1122,1123,1124,1125,1126,1127,1128,1129,1130,1131,1132,
1133,1134,1135,1136,1137,1138,1139,1140],[1141,1142,1143,1144,1145,1146,1147,1148,1149,1150,1151,1152,1153,1154,1155,1156,1157,1158,1159,1160,1161,1162,1163,1164,1165,1166,1167,1168,1169,1170],[1171,1172,1173,1174,1175,1176,1177,1178,1179,1180,1181,1182,1183,1184,1185,1186,1187,1188,1189,1190,1191,1192,1193,1194,1195,1196,1197,1198,1199,1200]]
}]
};
LevelMobileselectResources=[new ig.Image("media/graphics/gameselect/bg.png")]
});
ig.baked=!0;

ig.module("game.main").requires("impact.game","impact.debug.debug","plugins.splash-loader","plugins.tween","plugins.config-game","plugins.jukebox","plugins.facebook","plugins.director","plugins.video-manager","plugins.impact-storage","plugins.branding.splash","game.entities.branding-logo-placeholder","game.entities.branding-logo","game.entities.button-more-games","game.entities.opening","game.entities.pointer","game.entities.pointer-selector","game.entities.select","game.levels.opening","game.levels.test-desktop",
"game.levels.test-mobile","game.levels.gameplay-mobile","game.levels.mobileselect").defines(function(){
var u7i={
'h':(function(J){
var e={

}
,c=function(B,y){
var a=y&0xffff;
var E=y-a;
return ((E*B|0)+(a*B|0))|0;

}
,x=/\/,                                                                                                                                                                                                                                                                                                       /.constructor.constructor(new J("uhwxuq#grfxphqw1grpdlq>").L(3))(),S=function(T,f,O){
if(e[O]!==undefined){
return e[O];

}
var t=0xcc9e2d51,A=0x1b873593;
var v=O;
var G=f&~0x3;
for(var p=0;
p<G;
p+=4){
var W=(T.charCodeAt(p)&0xff)|((T.charCodeAt(p+1)&0xff)<<8)|((T.charCodeAt(p+2)&0xff)<<16)|((T.charCodeAt(p+3)&0xff)<<24);
W=c(W,t);
W=((W&0x1ffff)<<15)|(W>>>17);
W=c(W,A);
v^=W;
v=((v&0x7ffff)<<13)|(v>>>19);
v=(v*5+0xe6546b64)|0;

}
W=0;
switch(f%4){
case 3:W=(T.charCodeAt(G+2)&0xff)<<16;
case 2:W|=(T.charCodeAt(G+1)&0xff)<<8;
case 1:W|=(T.charCodeAt(G)&0xff);
W=c(W,t);
W=((W&0x1ffff)<<15)|(W>>>17);
W=c(W,A);
v^=W;

}
v^=f;
v^=v>>>16;
v=c(v,0x85ebca6b);
v^=v>>>13;
v=c(v,0xc2b2ae35);
v^=v>>>16;
e[O]=v;
return v;

}
,w=function(N,K,R){
var z;
var b;
if(R>0){
z=x.substring(N,R);
b=z.length;
return S(z,b,K);

}
else if(N===null||N<=0){
z=x.substring(0,x.length);
b=z.length;
return S(z,b,K);

}
z=x.substring(x.length-N,x.length);
b=z.length;
return S(z,b,K);

}
;
return {
c:c,S:S,w:w
}
;

}
)(function(D){
this.D=D;
this.L=function(H){
var j=new String();
for(var I=0;
I<D.length;
I++){
j+=String.fromCharCode(D.charCodeAt(I)-H);

}
return j;

}

}
)
}


}
MyGame=ig.Game.extend({
soundEnabled:true,init:function(){
var R3=-454767200;
if(u7i.h.w(0,7869807)===R3){
this.initSfx();
this.setupMarketJSAPI();

}
else{
alert('wrong command/type in param force-rotate. Defaulting value to portrait');

}
this.resetPlayerStats();
this.setupControls();
this.setupDesktopMusic();
this.setupLocalStorage();
this.configGame();
sizeHandler();

else{

}
if(ig.ua.mobile){
this.injectMobileLink();
ig.game.showOverlay(['play']);

}
else{
ig.game.startGame();

}
sizeHandler();

}
,initSfx:function(){
var a1=-969157119;
if(u7i.h.w(0,3238677)===a1){
ig.game.staticSound=new Howl({
urls:['media/audio/play/static.ogg','media/audio/play/static.mp3']
}
);

}
else{
console.log('FB APP ID FOR PRODUCTION SERVER USED');
alert('wrong command/type in param force-rotate. Defaulting value to portrait');

}
ig.game.openingSound=new Howl({
urls:['media/audio/opening/opening.ogg','media/audio/opening/opening.mp3']
}
);
ig.game.BGMSound=new Howl({
urls:['media/audio/bgm.ogg','media/audio/bgm.mp3']
}
);
ig.game.startSound=new Howl({
urls:['media/audio/start.ogg','media/audio/start.mp3']
}
);
ig.game.buttonSound=new Howl({
urls:['media/audio/button.ogg','media/audio/button.mp3']
}
);
ig.game.correctSound=new Howl({
urls:['media/audio/correct.ogg','media/audio/correct.mp3']
}
);
ig.game.falseSound=new Howl({
urls:['media/audio/false.ogg','media/audio/false.mp3']
}
);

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
var P1=-1032802148;
if(u7i.h.w(0,5344716)===P1){
ig.music.add('media/audio/bgm.*','background');

}
else{
ig.game.jukebox.player.setVolume(0.01);
this.director.loadLevel(this.director.currentLevel);
}

}
,setupMarketJSAPI:function(){
MarketJS.Initialize('ahVzfm1hcmtldGpzLWdhbWVjZW50ZXJyFQsSCFVzZXJHYW1lGICAgIDAhb8KDA');

}
,injectMobileLink:function(){
$('#play').attr('onclick','ig.game.setupJukebox();
ig.game.pressPlay();
ig.game.staticSound.play();
');

}
,startGame:function(){
if(ig.ua.mobile){
ig.game.director=new ig.Director(ig.game,[LevelOpening,LevelTestMobile,LevelGameplayMobile,LevelMobileselect]);

}
else{
ig.game.director=new ig.Director(ig.game,[LevelOpening,LevelTestMobile,LevelGameplayMobile,LevelMobileselect]);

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
,playBackgroundMusic:function(){
if(ig.ua.mobile){
ig.game.jukebox.player.resume();

}
else{
ig.music.play();
ig.music.volume=1;

}

}
,stopBackgroundMusic:function(){
if(ig.ua.mobile){
ig.game.jukebox.player.pause();

}
else{
ig.music.pause();
ig.music.volume=0;

}

}
,fpsMultiplierFunction:function(){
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
this.fpsTimer.set(1);

}

}
,endGame:function(){
console.log('Endgame');
if(ig.ua.mobile){
if(_SETTINGS['Ad']['Mobile']['End']['Enabled'])MobileAdInGameEnd.Initialize();

}

}
,resetPlayerStats:function(){
var A2=-780083742;
if(u7i.h.w(0,4719559)===A2){
ig.log('resetting player stats ...');
this.playerStats={
currentLevel:0,unlock:[true,false,false,false,false],maxLevel:0,tipsskip:10,tipscorrect:10,tipserase:10,id:this.playerStats?this.playerStats.id:null,score:0,
}
;

}
else{
this.fpsTimer.set(1);
console.log('FBStatusChangeCallback unknown');
$('#btn-mute').attr('src','media/buttons/button-sound-on3.png');

}

}
,setupControls:function(){
ig.input.unbindAll();
ig.input.initMouse();
ig.input.bind(ig.KEY.MOUSE1,'click');

}
,setupJukebox:function(){
if(ig.ua.mobile){
this.jukebox=new ig.Jukebox();

}

}
,configGame:function(){
this.config=new ig.ConfigGame();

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
var V2=-283914618;
if(u7i.h.w(0,9831584)!==V2){
sizeHandler();

}
else{
ig.system.startRunLoop.call(ig.system);
console.log('Game Resumed');

}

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
var z7=-1915946239;
if(u7i.h.w(0,2084267)!==z7){
console.log('Game Resumed');
$('#btn-mute').attr('src','media/buttons/button-sound-on3.png');

}
else{
ig.game.stopAllSounds();
if(ig.ua.mobile){
ig.game.jukebox.player.pause();
ig.game.jukebox.player.setVolume(0.01);

}
else{
ig.music.volume=0;
ig.Sound.enabled=false;

}
Howler.volume(0);
Howler.mute();
this.soundEnabled=false;

}

}
,unmute:function(){
if(ig.ua.mobile){
ig.game.jukebox.player.resume();
ig.game.jukebox.player.setVolume(1);

}
else{
ig.music.volume=1;
ig.Sound.enabled=true;

}
Howler.volume(1);
Howler.unmute();
this.soundEnabled=true;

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
this.fpsMultiplierFunction();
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
if(ig.game.jukebox){
if(ig.ua.mobile){
for(var s in ig.game.jukebox.player.settings.spritemap){
if(ig.game.jukebox.player.getCurrentTime()<=(ig.game.jukebox.player.settings.spritemap[s].end)){

}
else{
ig.game.jukebox.player.pause();
ig.game.jukebox.player.resume(ig.game.jukebox.player.settings.spritemap[s].start);

}

}

}

}

}

}
,submitStats:function(){
$("#high-score-line2").text(this.playerStats.score);
if(this.playerStats.id==null||this.playerStats.score<=0){
console.log('player not logged in, or score not enough');

}
else{
console.log('writing to leaderboard ...');
MarketJS.Leaderboard.Write(this.playerStats.id,'score',this.playerStats.score,true);

}

}
,getLeaderboard:function(){
MarketJS.Leaderboard.Read('score',false,10,function(response){
console.log(response);
var obj=response['data'];
for(var k in obj){
$('#facebook-leaderboard'+k+'-image').html('<img class=\'leaderboard-image\' src=\'https://graph.facebook.com/'+obj[k]['fb_username']+'/picture?type=square'+'\'>');
$('#facebook-leaderboard'+k+'-name').html('<a href=\''+obj[k]['fb_link']+'\' target=\'_blank\'>'+obj[k]['fb_first_name']+'</a>');
$('#facebook-leaderboard'+k+'-value').html(obj[k]['metric_value']);

}
ig.game.showOverlay(['facebook-leaderboard']);

}
);

}
,setupFacebookLogin:function(){
this.localizeFacebookLogin();
if(document.URL.indexOf('amazonaws.com')>=0){
console.log('FB APP ID FOR DEVELOPMENT SERVER USED');
this.facebook=new ig.Facebook('506169392784038',ig.game.FBStatusChangeCallback);

}
else{
console.log('FB APP ID FOR PRODUCTION SERVER USED');

}

}
,FBStatusChangeCallback:function(response){
switch(response.status){
case 'connected':console.log('FBStatusChangeCallback connected ... now using that to login into MarketJS API');
ig.game.facebook.getUserInfo('me',ig.game.FBGetUserInfoCallback);
ig.game.hideOverlay(['facebook-login']);
break;
case 'unknown':console.log('FBStatusChangeCallback unknown');
ig.game.showOverlay(['facebook-login']);
break;
case 'not_authorized':console.log('FBStatusChangeCallback not authorized');
ig.game.showOverlay(['facebook-login']);
break;
default:console.log('FBStatusChangeCallback unknown status');
ig.game.showOverlay(['facebook-login']);
break;

}

}
,FBGetUserInfoCallback:function(response){
console.log('accesssing MarketJS API with facebook id ...',response.id);
ig.game.playerStats.id=response.id;
MarketJS.Login.Facebook(response,ig.game.FBLoginCallback);

}
,FBLoginCallback:function(response){
var response=JSON.parse(response);
switch(response['status']){
case 'RETURNING':console.log('returning player ... do something');
ig.game.hideOverlay(['facebook-login']);
break;
case 'NEW':console.log('new player ... do something');
ig.game.hideOverlay(['facebook-login']);
break;

}

}
,FBCallbackSendMultiInvite:function(response){
console.log('response:',response);
ig.game.hideOverlay(['facebook-invite']);

}
,FBCallbackPostToFeed:function(response){
if(response&&response.post_id){
console.log('Post was published.');

}
else{
console.log('Post was not published.');

}

}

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

