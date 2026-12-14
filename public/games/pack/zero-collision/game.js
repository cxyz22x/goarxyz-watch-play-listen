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
SelectPlayer:"Select Player",Win:"You win!",Lose:"You lose!",Score:"Score",Time:"Time",Good:"Awesome +1",
Rank:"Ranking",Best:"Best ",Empty:"Empty","1st":"1st","2nd":"2nd","3rd":"3rd"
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
function d(q,b,p){
if(p===c&&1===q.nodeType)if(p="data-"+b.replace(rc,"-$1").toLowerCase(),p=q.getAttribute(p),"string"==typeof p){
try{
p="true"===p?!0:"false"===p?!1:"null"===p?null:+p+""===p?+p:sc.test(p)?f.parseJSON(p):p
}catch(z){

}f.data(q,b,p)
}else p=c;
return p
}function e(q){
for(var b in q)if(!("data"===b&&f.isEmptyObject(q[b]))&&"toJSON"!==b)return!1;
return!0
}function g(){
return!1
}function m(){
return!0
}function u(q){
return!q||!q.parentNode||11===q.parentNode.nodeType
}function y(q,
b){
do q=q[b];
while(q&&1!==q.nodeType);
return q
}function s(q,b,p){
b=b||0;
if(f.isFunction(b))return f.grep(q,function(q,c){
return!!b.call(q,c,q)===p
});
if(b.nodeType)return f.grep(q,function(q){
return q===b===p
});
if("string"==typeof b){
var c=f.grep(q,function(q){
return 1===q.nodeType
});
if(uc.test(b))return f.filter(b,c,!p);
b=f.filter(b,c)
}return f.grep(q,function(q){
return 0<=f.inArray(q,b)===p
})
}function x(q){
var b=vb.split("|");
q=q.createDocumentFragment();
if(q.createElement)for(;
b.length;
)q.createElement(b.pop());

return q
}function t(q,b){
if(1===b.nodeType&&f.hasData(q)){
var p,c,d;
c=f._data(q);
var A=f._data(b,c),v=c.events;
if(v)for(p in delete A.handle,A.events={

},v){
c=0;
for(d=v[p].length;
c<d;
c++)f.event.add(b,p,v[p][c])
}A.data&&(A.data=f.extend({

},A.data))
}
}function l(q,b){
var p;
1===b.nodeType&&(b.clearAttributes&&b.clearAttributes(),b.mergeAttributes&&b.mergeAttributes(q),p=b.nodeName.toLowerCase(),"object"===p?(b.parentNode&&(b.outerHTML=q.outerHTML),f.support.html5Clone&&q.innerHTML&&!f.trim(b.innerHTML)&&
(b.innerHTML=q.innerHTML)):"input"===p&&wb.test(q.type)?(b.defaultChecked=b.checked=q.checked,b.value!==q.value&&(b.value=q.value)):"option"===p?b.selected=q.defaultSelected:"input"===p||"textarea"===p?b.defaultValue=q.defaultValue:"script"===p&&b.text!==q.text&&(b.text=q.text),b.removeAttribute(f.expando))
}function n(q){
return"undefined"!=typeof q.getElementsByTagName?q.getElementsByTagName("*"):"undefined"!=typeof q.querySelectorAll?q.querySelectorAll("*"):[]
}function r(q){
wb.test(q.type)&&(q.defaultChecked=
q.checked)
}function B(q,b){
if(b in q)return b;
for(var p=b.charAt(0).toUpperCase()+b.slice(1),c=b,f=xb.length;
f--;
)if(b=xb[f]+p,b in q)return b;
return c
}function M(q,b){
return q=b||q,"none"===f.css(q,"display")||!f.contains(q.ownerDocument,q)
}function J(q,b){
for(var p,c,d=[],A=0,v=q.length;
A<v;
A++)p=q[A],p.style&&(d[A]=f._data(p,"olddisplay"),b?(!d[A]&&"none"===p.style.display&&(p.style.display=""),""===p.style.display&&M(p)&&(d[A]=f._data(p,"olddisplay",O(p.nodeName)))):(c=P(p,"display"),!d[A]&&"none"!==
c&&f._data(p,"olddisplay",c)));
for(A=0;
A<v;
A++)if(p=q[A],p.style&&(!b||"none"===p.style.display||""===p.style.display))p.style.display=b?d[A]||"":"none";
return q
}function H(q,b,p){
return(q=vc.exec(b))?Math.max(0,q[1]-(p||0))+(q[2]||"px"):b
}function Wa(b,j,p,c){
j=p===(c?"border":"content")?4:"width"===j?1:0;
for(var d=0;
4>j;
j+=2)"margin"===p&&(d+=f.css(b,p+da[j],!0)),c?("content"===p&&(d-=parseFloat(P(b,"padding"+da[j]))||0),"margin"!==p&&(d-=parseFloat(P(b,"border"+da[j]+"Width"))||0)):(d+=parseFloat(P(b,
"padding"+da[j]))||0,"padding"!==p&&(d+=parseFloat(P(b,"border"+da[j]+"Width"))||0));
return d
}function E(b,j,p){
var c="width"===j?b.offsetWidth:b.offsetHeight,d=!0,A=f.support.boxSizing&&"border-box"===f.css(b,"boxSizing");
if(0>=c||null==c){
c=P(b,j);
if(0>c||null==c)c=b.style[j];
if(xa.test(c))return c;
d=A&&(f.support.boxSizingReliable||c===b.style[j]);
c=parseFloat(c)||0
}return c+Wa(b,j,p||(A?"border":"content"),d)+"px"
}function O(b){
if(Xa[b])return Xa[b];
var j=f("<"+b+">").appendTo(C.body),c=j.css("display");

j.remove();
if("none"===c||""===c){
ka=C.body.appendChild(ka||f.extend(C.createElement("iframe"),{
frameBorder:0,width:0,height:0
}));
if(!la||!ka.createElement)la=(ka.contentWindow||ka.contentDocument).document,la.write("<!doctype html><html><body>"),la.close();
j=la.body.appendChild(la.createElement(b));
c=P(j,"display");
C.body.removeChild(ka)
}return Xa[b]=c,c
}function L(b,j,c,z){
var d;
if(f.isArray(j))f.each(j,function(j,f){
c||wc.test(b)?z(b,f):L(b+"["+("object"==typeof f?j:"")+"]",f,c,z)
});
else if(!c&&
"object"===f.type(j))for(d in j)L(b+"["+d+"]",j[d],c,z);
else z(b,j)
}function ya(b){
return function(j,c){
"string"!=typeof j&&(c=j,j="*");
var z,d,A=j.toLowerCase().split(ea),v=0,e=A.length;
if(f.isFunction(c))for(;
v<e;
v++)z=A[v],(d=/^\+/.test(z))&&(z=z.substr(1)||"*"),z=b[z]=b[z]||[],z[d?"unshift":"push"](c)
}
}function ma(b,j,p,f,d,A){
d=d||j.dataTypes[0];
A=A||{

};
A[d]=!0;
var v;
d=b[d];
for(var e=0,l=d?d.length:0,g=b===Ya;
e<l&&(g||!v);
e++)v=d[e](j,p,f),"string"==typeof v&&(!g||A[v]?v=c:(j.dataTypes.unshift(v),
v=ma(b,j,p,f,v,A)));
return(g||!v)&&!A["*"]&&(v=ma(b,j,p,f,"*",A)),v
}function ra(b,j){
var p,z,d=f.ajaxSettings.flatOptions||{

};
for(p in j)j[p]!==c&&((d[p]?b:z||(z={

}))[p]=j[p]);
z&&f.extend(!0,b,z)
}function yb(){
try{
return new b.XMLHttpRequest
}catch(q){

}
}function zb(){
return setTimeout(function(){
za=c
},0),za=f.now()
}function Ab(b,j,c){
var z,d=0,A=Aa.length,v=f.Deferred().always(function(){
delete e.elem
}),e=function(){
for(var j=za||zb(),j=Math.max(0,l.startTime+l.duration-j),c=1-(j/l.duration||0),p=
0,f=l.tweens.length;
p<f;
p++)l.tweens[p].run(c);
return v.notifyWith(b,[l,c,j]),1>c&&f?j:(v.resolveWith(b,[l]),!1)
},l=v.promise({
elem:b,props:f.extend({

},j),opts:f.extend(!0,{
specialEasing:{

}
},c),originalProperties:j,originalOptions:c,startTime:za||zb(),duration:c.duration,tweens:[],createTween:function(j,c){
var p=f.Tween(b,l.opts,j,c,l.opts.specialEasing[j]||l.opts.easing);
return l.tweens.push(p),p
},stop:function(j){
for(var c=0,p=j?l.tweens.length:0;
c<p;
c++)l.tweens[c].run(1);
return j?v.resolveWith(b,
[l,j]):v.rejectWith(b,[l,j]),this
}
});
j=l.props;
c=l.opts.specialEasing;
var g,n,r,m;
for(z in j)if(g=f.camelCase(z),n=c[g],r=j[z],f.isArray(r)&&(n=r[1],r=j[z]=r[0]),z!==g&&(j[g]=r,delete j[z]),(m=f.cssHooks[g])&&"expand"in m)for(z in r=m.expand(r),delete j[g],r)z in j||(j[z]=r[z],c[z]=n);
else c[g]=n;
for(;
d<A;
d++)if(z=Aa[d].call(l,b,j,l.opts))return z;
var s=l;
f.each(j,function(b,q){
for(var j=(sa[b]||[]).concat(sa["*"]),c=0,p=j.length;
c<p&&!j[c].call(s,b,q);
c++);

});
return f.isFunction(l.opts.start)&&l.opts.start.call(b,
l),f.fx.timer(f.extend(e,{
anim:l,queue:l.opts.queue,elem:b
})),l.progress(l.opts.progress).done(l.opts.done,l.opts.complete).fail(l.opts.fail).always(l.opts.always)
}function R(b,j,c,f,d){
return new R.prototype.init(b,j,c,f,d)
}function Ba(b,j){
var c,f={
height:b
},d=0;
for(j=j?1:0;
4>d;
d+=2-j)c=da[d],f["margin"+c]=f["padding"+c]=b;
return j&&(f.opacity=f.width=b),f
}function Bb(b){
return f.isWindow(b)?b:9===b.nodeType?b.defaultView||b.parentWindow:!1
}var Cb,Ca,C=b.document,yc=b.location,zc=b.navigator,Ac=
b.jQuery,Bc=b.$,Db=Array.prototype.push,Z=Array.prototype.slice,Eb=Array.prototype.indexOf,Cc=Object.prototype.toString,Za=Object.prototype.hasOwnProperty,$a=String.prototype.trim,f=function(b,j){
return new f.fn.init(b,j,Cb)
},Da=/[\-+]?(?:\d*\.|)\d+(?:[eE][\-+]?\d+|)/.source,Dc=/\S/,ea=/\s+/,Ec=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,Fc=/^(?:[^#<]*(<[\w\W]+>)[^>]*$|#([\w\-]*)$)/,Fb=/^<(\w+)\s*\/?>(?:<\/\1>|)$/,Gc=/^[\],:{

}\s]*$/,Hc=/(?:^|:|,)(?:\s*\[)+/g,Ic=/\\(?:["\\\/bfnrt]|u[\da-fA-F]{
4
})/g,Jc=/"[^"\\\r\n]*"|true|false|null|-?(?:\d\d*\.|)\d+(?:[eE][\-+]?\d+|)/g,
Kc=/^-ms-/,Lc=/-([\da-z])/gi,Mc=function(b,j){
return(j+"").toUpperCase()
},Ea=function(){
C.addEventListener?(C.removeEventListener("DOMContentLoaded",Ea,!1),f.ready()):"complete"===C.readyState&&(C.detachEvent("onreadystatechange",Ea),f.ready())
},Gb={

};
f.fn=f.prototype={
constructor:f,init:function(b,j,p){
var z,d;
if(!b)return this;
if(b.nodeType)return this.context=this[0]=b,this.length=1,this;
if("string"==typeof b){
"<"===b.charAt(0)&&">"===b.charAt(b.length-1)&&3<=b.length?z=[null,b,null]:z=Fc.exec(b);

if(z&&(z[1]||!j)){
if(z[1])return j=j instanceof f?j[0]:j,d=j&&j.nodeType?j.ownerDocument||j:C,b=f.parseHTML(z[1],d,!0),Fb.test(z[1])&&f.isPlainObject(j)&&this.attr.call(b,j,!0),f.merge(this,b);
if((j=C.getElementById(z[2]))&&j.parentNode){
if(j.id!==z[2])return p.find(b);
this.length=1;
this[0]=j
}return this.context=C,this.selector=b,this
}return!j||j.jquery?(j||p).find(b):this.constructor(j).find(b)
}return f.isFunction(b)?p.ready(b):(b.selector!==c&&(this.selector=b.selector,this.context=b.context),f.makeArray(b,
this))
},selector:"",jquery:"1.8.2",length:0,size:function(){
return this.length
},toArray:function(){
return Z.call(this)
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
return this.pushStack(Z.apply(this,arguments),"slice",Z.call(arguments).join(","))
},map:function(b){
return this.pushStack(f.map(this,function(j,c){
return b.call(j,c,j)
}))
},end:function(){
return this.prevObject||this.constructor(null)
},push:Db,sort:[].sort,splice:[].splice
};
f.fn.init.prototype=f.fn;
f.extend=f.fn.extend=function(){
var b,j,
p,z,d,A,v=arguments[0]||{

},e=1,l=arguments.length,g=!1;
"boolean"==typeof v&&(g=v,v=arguments[1]||{

},e=2);
"object"!=typeof v&&!f.isFunction(v)&&(v={

});
for(l===e&&(v=this,--e);
e<l;
e++)if(null!=(b=arguments[e]))for(j in b)p=v[j],z=b[j],v!==z&&(g&&z&&(f.isPlainObject(z)||(d=f.isArray(z)))?(d?(d=!1,A=p&&f.isArray(p)?p:[]):A=p&&f.isPlainObject(p)?p:{

},v[j]=f.extend(g,A,z)):z!==c&&(v[j]=z));
return v
};
f.extend({
noConflict:function(q){
return b.$===f&&(b.$=Bc),q&&b.jQuery===f&&(b.jQuery=Ac),f
},isReady:!1,readyWait:1,
holdReady:function(b){
b?f.readyWait++:f.ready(!0)
},ready:function(b){
if(!(!0===b?--f.readyWait:f.isReady)){
if(!C.body)return setTimeout(f.ready,1);
f.isReady=!0;
!0!==b&&0<--f.readyWait||(Ca.resolveWith(C,[f]),f.fn.trigger&&f(C).trigger("ready").off("ready"))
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
b?String(b):Gb[Cc.call(b)]||"object"
},isPlainObject:function(b){
if(!b||"object"!==f.type(b)||b.nodeType||f.isWindow(b))return!1;
try{
if(b.constructor&&!Za.call(b,"constructor")&&!Za.call(b.constructor.prototype,"isPrototypeOf"))return!1
}catch(j){
return!1
}for(var p in b);
return p===c||Za.call(b,p)
},isEmptyObject:function(b){
for(var j in b)return!1;
return!0
},error:function(b){
throw Error(b);

},parseHTML:function(b,j,c){
var z;
return!b||"string"!=typeof b?null:("boolean"==typeof j&&(c=j,j=0),j=j||C,(z=
Fb.exec(b))?[j.createElement(z[1])]:(z=f.buildFragment([b],j,c?null:[]),f.merge([],(z.cacheable?f.clone(z.fragment):z.fragment).childNodes)))
},parseJSON:function(q){
if(!q||"string"!=typeof q)return null;
q=f.trim(q);
if(b.JSON&&b.JSON.parse)return b.JSON.parse(q);
if(Gc.test(q.replace(Ic,"@").replace(Jc,"]").replace(Hc,"")))return(new Function("return "+q))();
f.error("Invalid JSON: "+q)
},parseXML:function(q){
var j,p;
if(!q||"string"!=typeof q)return null;
try{
b.DOMParser?(p=new DOMParser,j=p.parseFromString(q,
"text/xml")):(j=new ActiveXObject("Microsoft.XMLDOM"),j.async="false",j.loadXML(q))
}catch(z){
j=c
}return(!j||!j.documentElement||j.getElementsByTagName("parsererror").length)&&f.error("Invalid XML: "+q),j
},noop:function(){

},globalEval:function(q){
q&&Dc.test(q)&&(b.execScript||function(q){
b.eval.call(b,q)
})(q)
},camelCase:function(b){
return b.replace(Kc,"ms-").replace(Lc,Mc)
},nodeName:function(b,j){
return b.nodeName&&b.nodeName.toLowerCase()===j.toLowerCase()
},each:function(b,j,p){
var z,d=0,e=b.length,
v=e===c||f.isFunction(b);
if(p)if(v)for(z in b){
if(!1===j.apply(b[z],p))break
}else for(;
d<e&&!1!==j.apply(b[d++],p);
);
else if(v)for(z in b){
if(!1===j.call(b[z],z,b[z]))break
}else for(;
d<e&&!1!==j.call(b[d],d,b[d++]);
);
return b
},trim:$a&&!$a.call("\ufeff\u00a0")?function(b){
return null==b?"":$a.call(b)
}:function(b){
return null==b?"":(b+"").replace(Ec,"")
},makeArray:function(b,j){
var c,z=j||[];
return null!=b&&(c=f.type(b),null==b.length||"string"===c||"function"===c||"regexp"===c||f.isWindow(b)?Db.call(z,
b):f.merge(z,b)),z
},inArray:function(b,j,c){
var f;
if(j){
if(Eb)return Eb.call(j,b,c);
f=j.length;
for(c=c?0>c?Math.max(0,f+c):c:0;
c<f;
c++)if(c in j&&j[c]===b)return c
}return-1
},merge:function(b,j){
var p=j.length,f=b.length,d=0;
if("number"==typeof p)for(;
d<p;
d++)b[f++]=j[d];
else for(;
j[d]!==c;
)b[f++]=j[d++];
return b.length=f,b
},grep:function(b,j,c){
var f,d=[],e=0,v=b.length;
for(c=!!c;
e<v;
e++)f=!!j(b[e],e),c!==f&&d.push(b[e]);
return d
},map:function(b,j,p){
var z,d,e=[],v=0,l=b.length;
if(b instanceof f||
l!==c&&"number"==typeof l&&(0<l&&b[0]&&b[l-1]||0===l||f.isArray(b)))for(;
v<l;
v++)z=j(b[v],v,p),null!=z&&(e[e.length]=z);
else for(d in b)z=j(b[d],d,p),null!=z&&(e[e.length]=z);
return e.concat.apply([],e)
},guid:1,proxy:function(b,j){
var p,z,d;
return"string"==typeof j&&(p=b[j],j=b,b=p),f.isFunction(b)?(z=Z.call(arguments,2),d=function(){
return b.apply(j,z.concat(Z.call(arguments)))
},d.guid=b.guid=b.guid||f.guid++,d):c
},access:function(b,j,p,z,d,e,v){
var l,g=null==p,n=0,r=b.length;
if(p&&"object"==typeof p){
for(n in p)f.access(b,
j,n,p[n],1,e,z);
d=1
}else if(z!==c){
l=v===c&&f.isFunction(z);
g&&(l?(l=j,j=function(b,q,j){
return l.call(f(b),j)
}):(j.call(b,z),j=null));
if(j)for(;
n<r;
n++)j(b[n],p,l?z.call(b[n],n,j(b[n],p)):z,v);
d=1
}return d?b:g?j.call(b):r?j(b[0],p):e
},now:function(){
return(new Date).getTime()
}
});
f.ready.promise=function(q){
if(!Ca)if(Ca=f.Deferred(),"complete"===C.readyState)setTimeout(f.ready,1);
else if(C.addEventListener)C.addEventListener("DOMContentLoaded",Ea,!1),b.addEventListener("load",f.ready,!1);
else{
C.attachEvent("onreadystatechange",
Ea);
b.attachEvent("onload",f.ready);
var j=!1;
try{
j=null==b.frameElement&&C.documentElement
}catch(c){

}j&&j.doScroll&&function tc(){
if(!f.isReady){
try{
j.doScroll("left")
}catch(b){
return setTimeout(tc,50)
}f.ready()
}
}()
}return Ca.promise(q)
};
f.each("Boolean Number String Function Array Date RegExp Object".split(" "),function(b,j){
Gb["[object "+j+"]"]=j.toLowerCase()
});
Cb=f(C);
var Hb={

};
f.Callbacks=function(b){
var j;
if("string"==typeof b){
if(!(j=Hb[b])){
j=b;
var p=Hb[j]={

};
j=(f.each(j.split(ea),function(b,
q){
p[q]=!0
}),p)
}
}else j=f.extend({

},b);
b=j;
var d,e,A,v,l,g,n=[],r=!b.once&&[],m=function(j){
d=b.memory&&j;
e=!0;
g=v||0;
v=0;
l=n.length;
for(A=!0;
n&&g<l;
g++)if(!1===n[g].apply(j[0],j[1])&&b.stopOnFalse){
d=!1;
break
}A=!1;
n&&(r?r.length&&m(r.shift()):d?n=[]:s.disable())
},s={
add:function(){
if(n){
var j=n.length;
(function xc(j){
f.each(j,function(j,c){
var p=f.type(c);
"function"===p&&(!b.unique||!s.has(c))?n.push(c):c&&c.length&&"string"!==p&&xc(c)
})
})(arguments);
A?l=n.length:d&&(v=j,m(d))
}return this
},remove:function(){
return n&&
f.each(arguments,function(b,q){
for(var j;
-1<(j=f.inArray(q,n,j));
)n.splice(j,1),A&&(j<=l&&l--,j<=g&&g--)
}),this
},has:function(b){
return-1<f.inArray(b,n)
},empty:function(){
return n=[],this
},disable:function(){
return n=r=d=c,this
},disabled:function(){
return!n
},lock:function(){
return r=c,d||s.disable(),this
},locked:function(){
return!r
},fireWith:function(b,q){
return q=q||[],q=[b,q.slice?q.slice():q],n&&(!e||r)&&(A?r.push(q):m(q)),this
},fire:function(){
return s.fireWith(this,arguments),this
},fired:function(){
return!!e
}
};

return s
};
f.extend({
Deferred:function(b){
var j=[["resolve","done",f.Callbacks("once memory"),"resolved"],["reject","fail",f.Callbacks("once memory"),"rejected"],["notify","progress",f.Callbacks("memory")]],c="pending",d={
state:function(){
return c
},always:function(){
return e.done(arguments).fail(arguments),this
},then:function(){
var b=arguments;
return f.Deferred(function(q){
f.each(j,function(j,c){
var p=c[0],d=b[j];
e[c[1]](f.isFunction(d)?function(){
var b=d.apply(this,arguments);
b&&f.isFunction(b.promise)?
b.promise().done(q.resolve).fail(q.reject).progress(q.notify):q[p+"With"](this===e?q:this,[b])
}:q[p])
});
b=null
}).promise()
},promise:function(b){
return null!=b?f.extend(b,d):d
}
},e={

};
return d.pipe=d.then,f.each(j,function(b,q){
var f=q[2],l=q[3];
d[q[1]]=f.add;
l&&f.add(function(){
c=l
},j[b^1][2].disable,j[2][2].lock);
e[q[0]]=f.fire;
e[q[0]+"With"]=f.fireWith
}),d.promise(e),b&&b.call(e,e),e
},when:function(b){
var j=0,c=Z.call(arguments),d=c.length,e=1!==d||b&&f.isFunction(b.promise)?d:0,l=1===e?b:f.Deferred(),
v=function(b,q,j){
return function(c){
q[b]=this;
j[b]=1<arguments.length?Z.call(arguments):c;
j===g?l.notifyWith(q,j):--e||l.resolveWith(q,j)
}
},g,n,r;
if(1<d){
g=Array(d);
n=Array(d);
for(r=Array(d);
j<d;
j++)c[j]&&f.isFunction(c[j].promise)?c[j].promise().done(v(j,r,c)).fail(l.reject).progress(v(j,n,g)):--e
}return e||l.resolveWith(r,c),l.promise()
}
});
var Nc=f,ab,N,Fa,fa,Ga,Ha,S,ga,Ia,bb,ta,Ib,I=C.createElement("div");
I.setAttribute("className","t");
I.innerHTML="  <link/><table></table><a href='/a'>a</a><input type='checkbox'/>";

Fa=I.getElementsByTagName("*");
fa=I.getElementsByTagName("a")[0];
fa.style.cssText="top:1px;
float:left;
opacity:.5";
if(!Fa||!Fa.length)ab={

};
else{
Ga=C.createElement("select");
Ha=Ga.appendChild(C.createElement("option"));
S=I.getElementsByTagName("input")[0];
N={
leadingWhitespace:3===I.firstChild.nodeType,tbody:!I.getElementsByTagName("tbody").length,htmlSerialize:!!I.getElementsByTagName("link").length,style:/top/.test(fa.getAttribute("style")),hrefNormalized:"/a"===fa.getAttribute("href"),opacity:/^0.5/.test(fa.style.opacity),
cssFloat:!!fa.style.cssFloat,checkOn:"on"===S.value,optSelected:Ha.selected,getSetAttribute:"t"!==I.className,enctype:!!C.createElement("form").enctype,html5Clone:"<:nav></:nav>"!==C.createElement("nav").cloneNode(!0).outerHTML,boxModel:"CSS1Compat"===C.compatMode,submitBubbles:!0,changeBubbles:!0,focusinBubbles:!1,deleteExpando:!0,noCloneEvent:!0,inlineBlockNeedsLayout:!1,shrinkWrapBlocks:!1,reliableMarginRight:!0,boxSizingReliable:!0,pixelPosition:!1
};
S.checked=!0;
N.noCloneChecked=S.cloneNode(!0).checked;

Ga.disabled=!0;
N.optDisabled=!Ha.disabled;
try{
delete I.test
}catch(Pd){
N.deleteExpando=!1
}!I.addEventListener&&I.attachEvent&&I.fireEvent&&(I.attachEvent("onclick",Ib=function(){
N.noCloneEvent=!1
}),I.cloneNode(!0).fireEvent("onclick"),I.detachEvent("onclick",Ib));
S=C.createElement("input");
S.value="t";
S.setAttribute("type","radio");
N.radioValue="t"===S.value;
S.setAttribute("checked","checked");
S.setAttribute("name","t");
I.appendChild(S);
ga=C.createDocumentFragment();
ga.appendChild(I.lastChild);
N.checkClone=
ga.cloneNode(!0).cloneNode(!0).lastChild.checked;
N.appendChecked=S.checked;
ga.removeChild(S);
ga.appendChild(I);
if(I.attachEvent)for(bb in{
submit:!0,change:!0,focusin:!0
})Ia="on"+bb,(ta=Ia in I)||(I.setAttribute(Ia,"return;
"),ta="function"==typeof I[Ia]),N[bb+"Bubbles"]=ta;
ab=(f(function(){
var q,j,c,f,d=C.getElementsByTagName("body")[0];
d&&(q=C.createElement("div"),q.style.cssText="visibility:hidden;
border:0;
width:0;
height:0;
position:static;
top:0;
margin-top:1px",d.insertBefore(q,d.firstChild),j=C.createElement("div"),
q.appendChild(j),j.innerHTML="<table><tr><td></td><td>t</td></tr></table>",c=j.getElementsByTagName("td"),c[0].style.cssText="padding:0;
margin:0;
border:0;
display:none",ta=0===c[0].offsetHeight,c[0].style.display="",c[1].style.display="none",N.reliableHiddenOffsets=ta&&0===c[0].offsetHeight,j.innerHTML="",j.style.cssText="box-sizing:border-box;
-moz-box-sizing:border-box;
-webkit-box-sizing:border-box;
padding:1px;
border:1px;
display:block;
width:4px;
margin-top:1%;
position:absolute;
top:1%;
",N.boxSizing=
4===j.offsetWidth,N.doesNotIncludeMarginInBodyOffset=1!==d.offsetTop,b.getComputedStyle&&(N.pixelPosition="1%"!==(b.getComputedStyle(j,null)||{

}).top,N.boxSizingReliable="4px"===(b.getComputedStyle(j,null)||{
width:"4px"
}).width,f=C.createElement("div"),f.style.cssText=j.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
",f.style.marginRight=f.style.width="0",j.style.width="1px",j.appendChild(f),N.reliableMarginRight=!parseFloat((b.getComputedStyle(f,null)||{

}).marginRight)),
"undefined"!=typeof j.style.zoom&&(j.innerHTML="",j.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
width:1px;
padding:1px;
display:inline;
zoom:1",N.inlineBlockNeedsLayout=3===j.offsetWidth,j.style.display="block",j.style.overflow="visible",j.innerHTML="<div></div>",j.firstChild.style.width="5px",N.shrinkWrapBlocks=3!==j.offsetWidth,q.style.zoom=1),d.removeChild(q))
}),ga.removeChild(I),Fa=fa=Ga=Ha=S=ga=I=null,N)
}Nc.support=ab;
var sc=/(?:\{
[\s\S]*\
}|\[[\s\S]*\])$/,rc=/([A-Z])/g;

f.extend({
cache:{

},deletedIds:[],uuid:0,expando:"jQuery"+(f.fn.jquery+Math.random()).replace(/\D/g,""),noData:{
embed:!0,object:"clsid:D27CDB6E-AE6D-11cf-96B8-444553540000",applet:!0
},hasData:function(b){
return b=b.nodeType?f.cache[b[f.expando]]:b[f.expando],!!b&&!e(b)
},data:function(b,j,p,d){
if(f.acceptData(b)){
var e,l,v=f.expando,g="string"==typeof j,n=b.nodeType,r=n?f.cache:b,m=n?b[v]:b[v]&&v;
if(m&&r[m]&&(d||r[m].data)||!(g&&p===c)){
m||(n?b[v]=m=f.deletedIds.pop()||f.guid++:m=v);
r[m]||(r[m]={

},
n||(r[m].toJSON=f.noop));
if("object"==typeof j||"function"==typeof j)d?r[m]=f.extend(r[m],j):r[m].data=f.extend(r[m].data,j);
return e=r[m],d||(e.data||(e.data={

}),e=e.data),p!==c&&(e[f.camelCase(j)]=p),g?(l=e[j],null==l&&(l=e[f.camelCase(j)])):l=e,l
}
}
},removeData:function(b,j,c){
if(f.acceptData(b)){
var d,l,A,v=b.nodeType,g=v?f.cache:b,n=v?b[f.expando]:f.expando;
if(g[n]){
if(j&&(d=c?g[n]:g[n].data)){
f.isArray(j)||(j in d?j=[j]:(j=f.camelCase(j),j in d?j=[j]:j=j.split(" ")));
l=0;
for(A=j.length;
l<A;
l++)delete d[j[l]];

if(!(c?e:f.isEmptyObject)(d))return
}if(c||!(delete g[n].data,!e(g[n])))v?f.cleanData([b],!0):f.support.deleteExpando||g!=g.window?delete g[n]:g[n]=null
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
var p,z,e,l,v,g=this[0],n=0,r=null;
if(b===c){
if(this.length&&(r=f.data(g),1===g.nodeType&&!f._data(g,"parsedAttrs"))){
e=g.attributes;
for(v=e.length;
n<
v;
n++)l=e[n].name,l.indexOf("data-")||(l=f.camelCase(l.substring(5)),d(g,l,r[l]));
f._data(g,"parsedAttrs",!0)
}return r
}return"object"==typeof b?this.each(function(){
f.data(this,b)
}):(p=b.split(".",2),p[1]=p[1]?"."+p[1]:"",z=p[1]+"!",f.access(this,function(j){
if(j===c)return r=this.triggerHandler("getData"+z,[p[0]]),r===c&&g&&(r=f.data(g,b),r=d(g,b,r)),r===c&&p[1]?this.data(p[0]):r;
p[1]=j;
this.each(function(){
var c=f(this);
c.triggerHandler("setData"+z,p);
f.data(this,b,j);
c.triggerHandler("changeData"+
z,p)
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
var c=f.queue(b,j),d=c.length,e=c.shift(),l=f._queueHooks(b,j),v=function(){
f.dequeue(b,j)
};
"inprogress"===e&&(e=c.shift(),d--);
e&&("fx"===j&&c.unshift("inprogress"),delete l.stop,e.call(b,v,l));

!d&&l&&l.empty.fire()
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
var p=2;
return"string"!=typeof b&&(j=b,b="fx",p--),arguments.length<p?f.queue(this[0],b):j===c?this:this.each(function(){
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
var f=setTimeout(j,b);
c.stop=function(){
clearTimeout(f)
}
})
},clearQueue:function(b){
return this.queue(b||"fx",[])
},promise:function(b,j){
var p,d=1,e=f.Deferred(),l=this,v=this.length,g=function(){
--d||e.resolveWith(l,[l])
};
"string"!=typeof b&&(j=b,b=c);
for(b=b||"fx";
v--;
)(p=f._data(l[v],b+"queueHooks"))&&p.empty&&(d++,p.empty.add(g));
return g(),e.promise(j)
}
});
var aa,Jb,Kb,Lb=/[\t\r\n]/g,Oc=/\r/g,Pc=/^(?:button|input)$/i,
Qc=/^(?:button|input|object|select|textarea)$/i,Rc=/^a(?:rea|)$/i,Mb=/^(?:autofocus|autoplay|async|checked|controls|defer|disabled|hidden|loop|multiple|open|readonly|required|scoped|selected)$/i,Nb=f.support.getSetAttribute;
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
var j,c,d,e,l,v,g;
if(f.isFunction(b))return this.each(function(j){
f(this).addClass(b.call(this,j,this.className))
});
if(b&&"string"==typeof b){
j=b.split(ea);
c=0;
for(d=this.length;
c<d;
c++)if(e=this[c],1===e.nodeType)if(!e.className&&1===j.length)e.className=b;
else{
l=" "+e.className+" ";
v=0;
for(g=j.length;
v<g;
v++)0>l.indexOf(" "+j[v]+" ")&&(l+=j[v]+" ");
e.className=f.trim(l)
}
}return this
},removeClass:function(b){
var j,
p,d,e,l,v,g;
if(f.isFunction(b))return this.each(function(j){
f(this).removeClass(b.call(this,j,this.className))
});
if(b&&"string"==typeof b||b===c){
j=(b||"").split(ea);
v=0;
for(g=this.length;
v<g;
v++)if(d=this[v],1===d.nodeType&&d.className){
p=(" "+d.className+" ").replace(Lb," ");
e=0;
for(l=j.length;
e<l;
e++)for(;
0<=p.indexOf(" "+j[e]+" ");
)p=p.replace(" "+j[e]+" "," ");
d.className=b?f.trim(p):""
}
}return this
},toggleClass:function(b,j){
var c=typeof b,d="boolean"==typeof j;
return f.isFunction(b)?this.each(function(c){
f(this).toggleClass(b.call(this,
c,this.className,j),j)
}):this.each(function(){
if("string"===c)for(var e,l=0,v=f(this),g=j,n=b.split(ea);
e=n[l++];
)g=d?g:!v.hasClass(e),v[g?"addClass":"removeClass"](e);
else if("undefined"===c||"boolean"===c)this.className&&f._data(this,"__className__",this.className),this.className=this.className||!1===b?"":f._data(this,"__className__")||""
})
},hasClass:function(b){
b=" "+b+" ";
for(var j=0,c=this.length;
j<c;
j++)if(1===this[j].nodeType&&0<=(" "+this[j].className+" ").replace(Lb," ").indexOf(b))return!0;

return!1
},val:function(b){
var j,p,d,e=this[0];
if(arguments.length)return d=f.isFunction(b),this.each(function(p){
var e,l=f(this);
if(1===this.nodeType&&(d?e=b.call(this,p,l.val()):e=b,null==e?e="":"number"==typeof e?e+="":f.isArray(e)&&(e=f.map(e,function(b){
return null==b?"":b+""
})),j=f.valHooks[this.type]||f.valHooks[this.nodeName.toLowerCase()],!j||!("set"in j)||j.set(this,e,"value")===c))this.value=e
});
if(e)return j=f.valHooks[e.type]||f.valHooks[e.nodeName.toLowerCase()],j&&"get"in j&&(p=j.get(e,
"value"))!==c?p:(p=e.value,"string"==typeof p?p.replace(Oc,""):null==p?"":p)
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
var j,c,d=b.selectedIndex,e=[],l=b.options,v="select-one"===b.type;
if(0>d)return null;
b=v?d:0;
for(c=v?d+1:l.length;
b<c;
b++)if(j=l[b],j.selected&&(f.support.optDisabled?!j.disabled:null===j.getAttribute("disabled"))&&(!j.parentNode.disabled||!f.nodeName(j.parentNode,"optgroup"))){
j=f(j).val();

if(v)return j;
e.push(j)
}return v&&!e.length&&l.length?f(l[d]).val():e
},set:function(b,j){
var c=f.makeArray(j);
return f(b).find("option").each(function(){
this.selected=0<=f.inArray(f(this).val(),c)
}),c.length||(b.selectedIndex=-1),c
}
}
},attrFn:{

},attr:function(b,j,p,d){
var e,l,v=b.nodeType;
if(b&&!(3===v||8===v||2===v)){
if(d&&f.isFunction(f.fn[j]))return f(b)[j](p);
if("undefined"==typeof b.getAttribute)return f.prop(b,j,p);
(d=1!==v||!f.isXMLDoc(b))&&(j=j.toLowerCase(),l=f.attrHooks[j]||(Mb.test(j)?Jb:
aa));
if(p!==c){
if(null===p){
f.removeAttr(b,j);
return
}return l&&"set"in l&&d&&(e=l.set(b,p,j))!==c?e:(b.setAttribute(j,p+""),p)
}return l&&"get"in l&&d&&null!==(e=l.get(b,j))?e:(e=b.getAttribute(j),null===e?c:e)
}
},removeAttr:function(b,j){
var c,d,e,l,v=0;
if(j&&1===b.nodeType)for(d=j.split(ea);
v<d.length;
v++)(e=d[v])&&(c=f.propFix[e]||e,l=Mb.test(e),l||f.attr(b,e,""),b.removeAttribute(Nb?e:c),l&&c in b&&(b[c]=!1))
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
return aa&&f.nodeName(b,"button")?aa.get(b,j):j in b?b.value:null
},set:function(b,j,c){
if(aa&&f.nodeName(b,"button"))return aa.set(b,j,c);
b.value=j
}
}
},propFix:{
tabindex:"tabIndex",readonly:"readOnly","for":"htmlFor","class":"className",maxlength:"maxLength",cellspacing:"cellSpacing",cellpadding:"cellPadding",rowspan:"rowSpan",colspan:"colSpan",
usemap:"useMap",frameborder:"frameBorder",contenteditable:"contentEditable"
},prop:function(b,j,p){
var d,e,l,v=b.nodeType;
if(b&&!(3===v||8===v||2===v))return l=1!==v||!f.isXMLDoc(b),l&&(j=f.propFix[j]||j,e=f.propHooks[j]),p!==c?e&&"set"in e&&(d=e.set(b,p,j))!==c?d:b[j]=p:e&&"get"in e&&null!==(d=e.get(b,j))?d:b[j]
},propHooks:{
tabIndex:{
get:function(b){
var j=b.getAttributeNode("tabindex");
return j&&j.specified?parseInt(j.value,10):Qc.test(b.nodeName)||Rc.test(b.nodeName)&&b.href?0:c
}
}
}
});
Jb={
get:function(b,
j){
var p,d=f.prop(b,j);
return!0===d||"boolean"!=typeof d&&(p=b.getAttributeNode(j))&&!1!==p.nodeValue?j.toLowerCase():c
},set:function(b,j,c){
var d;
return!1===j?f.removeAttr(b,c):(d=f.propFix[c]||c,d in b&&(b[d]=!0),b.setAttribute(c,c.toLowerCase())),c
}
};
Nb||(Kb={
name:!0,id:!0,coords:!0
},aa=f.valHooks.button={
get:function(b,j){
var f;
return f=b.getAttributeNode(j),f&&(Kb[j]?""!==f.value:f.specified)?f.value:c
},set:function(b,j,c){
var f=b.getAttributeNode(c);
return f||(f=C.createAttribute(c),b.setAttributeNode(f)),
f.value=j+""
}
},f.each(["width","height"],function(b,j){
f.attrHooks[j]=f.extend(f.attrHooks[j],{
set:function(b,q){
if(""===q)return b.setAttribute(j,"auto"),q
}
})
}),f.attrHooks.contenteditable={
get:aa.get,set:function(b,j,c){
""===j&&(j="false");
aa.set(b,j,c)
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
var cb=/^(?:textarea|input|select)$/i,Ob=/^([^\.]*|)(?:\.(.+)|)$/,Sc=/(?:^|\s)hover(\.\S+|)\b/,Tc=/^key/,Uc=/^(?:mouse|contextmenu)|click/,Pb=/^(?:focusinfocus|focusoutblur)$/,Qb=function(b){
return f.event.special.hover?b:b.replace(Sc,"mouseenter$1 mouseleave$1")
};
f.event={
add:function(b,j,p,d,e){
var l,v,g,n,r,m,s,x,B;
if(!(3===b.nodeType||8===b.nodeType||!j||!p||!(l=f._data(b)))){
p.handler&&(s=p,p=s.handler,e=s.selector);

p.guid||(p.guid=f.guid++);
(g=l.events)||(l.events=g={

});
(v=l.handle)||(l.handle=v=function(b){
return"undefined"!=typeof f&&(!b||f.event.triggered!==b.type)?f.event.dispatch.apply(v.elem,arguments):c
},v.elem=b);
j=f.trim(Qb(j)).split(" ");
for(l=0;
l<j.length;
l++){
n=Ob.exec(j[l])||[];
r=n[1];
m=(n[2]||"").split(".").sort();
B=f.event.special[r]||{

};
r=(e?B.delegateType:B.bindType)||r;
B=f.event.special[r]||{

};
n=f.extend({
type:r,origType:n[1],data:d,handler:p,guid:p.guid,selector:e,needsContext:e&&f.expr.match.needsContext.test(e),
namespace:m.join(".")
},s);
x=g[r];
if(!x&&(x=g[r]=[],x.delegateCount=0,!B.setup||!1===B.setup.call(b,d,m,v)))b.addEventListener?b.addEventListener(r,v,!1):b.attachEvent&&b.attachEvent("on"+r,v);
B.add&&(B.add.call(b,n),n.handler.guid||(n.handler.guid=p.guid));
e?x.splice(x.delegateCount++,0,n):x.push(n);
f.event.global[r]=!0
}b=null
}
},global:{

},remove:function(b,j,c,d,e){
var l,v,g,n,r,m,s,x,B,u,t=f.hasData(b)&&f._data(b);
if(t&&(s=t.events)){
j=f.trim(Qb(j||"")).split(" ");
for(l=0;
l<j.length;
l++)if(v=Ob.exec(j[l])||
[],g=n=v[1],v=v[2],g){
x=f.event.special[g]||{

};
g=(d?x.delegateType:x.bindType)||g;
B=s[g]||[];
r=B.length;
v=v?RegExp("(^|\\.)"+v.split(".").sort().join("\\.(?:.*\\.|)")+"(\\.|$)"):null;
for(m=0;
m<B.length;
m++)u=B[m],(e||n===u.origType)&&(!c||c.guid===u.guid)&&(!v||v.test(u.namespace))&&(!d||d===u.selector||"**"===d&&u.selector)&&(B.splice(m--,1),u.selector&&B.delegateCount--,x.remove&&x.remove.call(b,u));
0===B.length&&r!==B.length&&((!x.teardown||!1===x.teardown.call(b,v,t.handle))&&f.removeEvent(b,
g,t.handle),delete s[g])
}else for(g in s)f.event.remove(b,g+j[l],c,d,!0);
f.isEmptyObject(s)&&(delete t.handle,f.removeData(b,"events",!0))
}
},customEvent:{
getData:!0,setData:!0,changeData:!0
},trigger:function(q,j,p,d){
if(!p||3!==p.nodeType&&8!==p.nodeType){
var e,l,v,g,n,r,m,s=q.type||q;
g=[];
if(!Pb.test(s+f.event.triggered)&&(0<=s.indexOf("!")&&(s=s.slice(0,-1),e=!0),0<=s.indexOf(".")&&(g=s.split("."),s=g.shift(),g.sort()),p&&!f.event.customEvent[s]||f.event.global[s]))if(q="object"==typeof q?q[f.expando]?
q:new f.Event(s,q):new f.Event(s),q.type=s,q.isTrigger=!0,q.exclusive=e,q.namespace=g.join("."),q.namespace_re=q.namespace?RegExp("(^|\\.)"+g.join("\\.(?:.*\\.|)")+"(\\.|$)"):null,g=0>s.indexOf(":")?"on"+s:"",p){
if(q.result=c,q.target||(q.target=p),j=null!=j?f.makeArray(j):[],j.unshift(q),n=f.event.special[s]||{

},!(n.trigger&&!1===n.trigger.apply(p,j))){
m=[[p,n.bindType||s]];
if(!d&&!n.noBubble&&!f.isWindow(p)){
l=n.delegateType||s;
e=Pb.test(l+s)?p:p.parentNode;
for(v=p;
e;
e=e.parentNode)m.push([e,l]),
v=e;
v===(p.ownerDocument||C)&&m.push([v.defaultView||v.parentWindow||b,l])
}for(l=0;
l<m.length&&!q.isPropagationStopped();
l++)e=m[l][0],q.type=m[l][1],(r=(f._data(e,"events")||{

})[q.type]&&f._data(e,"handle"))&&r.apply(e,j),(r=g&&e[g])&&f.acceptData(e)&&r.apply&&!1===r.apply(e,j)&&q.preventDefault();
return q.type=s,!d&&!q.isDefaultPrevented()&&(!n._default||!1===n._default.apply(p.ownerDocument,j))&&("click"!==s||!f.nodeName(p,"a"))&&f.acceptData(p)&&g&&p[s]&&("focus"!==s&&"blur"!==s||0!==q.target.offsetWidth)&&
!f.isWindow(p)&&(v=p[g],v&&(p[g]=null),f.event.triggered=s,p[s](),f.event.triggered=c,v&&(p[g]=v)),q.result
}
}else for(l in p=f.cache,p)p[l].events&&p[l].events[s]&&f.event.trigger(q,j,p[l].handle.elem,!0)
}
},dispatch:function(q){
q=f.event.fix(q||b.event);
var j,p,d,e,l,v,g=(f._data(this,"events")||{

})[q.type]||[],n=g.delegateCount,r=Z.call(arguments),m=!q.exclusive&&!q.namespace,s=f.event.special[q.type]||{

},x=[];
r[0]=q;
q.delegateTarget=this;
if(!(s.preDispatch&&!1===s.preDispatch.call(this,q))){
if(n&&
(!q.button||"click"!==q.type))for(p=q.target;
p!=this;
p=p.parentNode||this)if(!0!==p.disabled||"click"!==q.type){
e={

};
l=[];
for(j=0;
j<n;
j++)d=g[j],v=d.selector,e[v]===c&&(e[v]=d.needsContext?0<=f(v,this).index(p):f.find(v,this,null,[p]).length),e[v]&&l.push(d);
l.length&&x.push({
elem:p,matches:l
})
}g.length>n&&x.push({
elem:this,matches:g.slice(n)
});
for(j=0;
j<x.length&&!q.isPropagationStopped();
j++){
e=x[j];
q.currentTarget=e.elem;
for(p=0;
p<e.matches.length&&!q.isImmediatePropagationStopped();
p++)if(d=e.matches[p],
m||!q.namespace&&!d.namespace||q.namespace_re&&q.namespace_re.test(d.namespace))q.data=d.data,q.handleObj=d,d=((f.event.special[d.origType]||{

}).handle||d.handler).apply(e.elem,r),d!==c&&(q.result=d,!1===d&&(q.preventDefault(),q.stopPropagation()))
}return s.postDispatch&&s.postDispatch.call(this,q),q.result
}
},props:"attrChange attrName relatedNode srcElement altKey bubbles cancelable ctrlKey currentTarget eventPhase metaKey relatedTarget shiftKey target timeStamp view which".split(" "),fixHooks:{

},
keyHooks:{
props:["char","charCode","key","keyCode"],filter:function(b,j){
return null==b.which&&(b.which=null!=j.charCode?j.charCode:j.keyCode),b
}
},mouseHooks:{
props:"button buttons clientX clientY fromElement offsetX offsetY pageX pageY screenX screenY toElement".split(" "),filter:function(b,j){
var f,d,e,l=j.button,v=j.fromElement;
return null==b.pageX&&null!=j.clientX&&(f=b.target.ownerDocument||C,d=f.documentElement,e=f.body,b.pageX=j.clientX+(d&&d.scrollLeft||e&&e.scrollLeft||0)-(d&&d.clientLeft||
e&&e.clientLeft||0),b.pageY=j.clientY+(d&&d.scrollTop||e&&e.scrollTop||0)-(d&&d.clientTop||e&&e.clientTop||0)),!b.relatedTarget&&v&&(b.relatedTarget=v===b.target?j.toElement:v),!b.which&&l!==c&&(b.which=l&1?1:l&2?3:l&4?2:0),b
}
},fix:function(b){
if(b[f.expando])return b;
var j,c,d=b,e=f.event.fixHooks[b.type]||{

},l=e.props?this.props.concat(e.props):this.props;
b=f.Event(d);
for(j=l.length;
j;
)c=l[--j],b[c]=d[c];
return b.target||(b.target=d.srcElement||C),3===b.target.nodeType&&(b.target=b.target.parentNode),
b.metaKey=!!b.metaKey,e.filter?e.filter(b,d):b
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
f.removeEvent=C.removeEventListener?function(b,j,c){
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
var q,c=b.relatedTarget,d=b.handleObj;
if(!c||c!==this&&!f.contains(this,c))b.type=d.origType,q=d.handler.apply(this,arguments),b.type=j;
return q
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
if(cb.test(this.nodeName)){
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
cb.test(b.nodeName)&&!f._data(b,"_change_attached")&&(f.event.add(b,"change._change",function(b){
this.parentNode&&!b.isSimulated&&!b.isTrigger&&
f.event.simulate("change",this.parentNode,b,!0)
}),f._data(b,"_change_attached",!0))
})
},handle:function(b){
var j=b.target;
if(this!==j||b.isSimulated||b.isTrigger||"radio"!==j.type&&"checkbox"!==j.type)return b.handleObj.handler.apply(this,arguments)
},teardown:function(){
return f.event.remove(this,"._change"),!cb.test(this.nodeName)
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
0===c++&&C.addEventListener(b,d,!0)
},teardown:function(){
0===--c&&C.removeEventListener(b,d,!0)
}
}
});
f.fn.extend({
on:function(b,j,d,e,l){
var n,v;
if("object"==typeof b){
"string"!=typeof j&&(d=d||j,j=c);
for(v in b)this.on(v,j,d,b[v],l);
return this
}null==d&&null==e?(e=j,d=j=c):null==e&&("string"==typeof j?(e=d,d=c):(e=d,d=j,j=c));
if(!1===e)e=g;
else if(!e)return this;
return 1===l&&(n=e,e=function(b){
return f().off(b),n.apply(this,arguments)
},e.guid=n.guid||(n.guid=f.guid++)),this.each(function(){
f.event.add(this,
b,e,d,j)
})
},one:function(b,j,c,f){
return this.on(b,j,c,f,1)
},off:function(b,j,d){
var e,l;
if(b&&b.preventDefault&&b.handleObj)return e=b.handleObj,f(b.delegateTarget).off(e.namespace?e.origType+"."+e.namespace:e.origType,e.selector,e.handler),this;
if("object"==typeof b){
for(l in b)this.off(l,j,b[l]);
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
},delegate:function(b,j,c,f){
return this.on(j,b,c,f)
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
b.guid||f.guid++,d=0,e=function(c){
var p=(f._data(this,"lastToggle"+b.guid)||0)%d;
return f._data(this,"lastToggle"+b.guid,p+1),c.preventDefault(),j[p].apply(this,arguments)||!1
};
for(e.guid=c;
d<j.length;
)j[d++].guid=c;
return this.click(e)
},hover:function(b,j){
return this.mouseenter(b).mouseleave(j||b)
}
});
f.each("blur focus focusin focusout load resize scroll unload click dblclick mousedown mouseup mousemove mouseover mouseout mouseenter mouseleave change select submit keydown keypress keyup error contextmenu".split(" "),
function(b,j){
f.fn[j]=function(b,c){
return null==c&&(c=b,b=null),0<arguments.length?this.on(j,null,b,c):this.trigger(j)
};
Tc.test(j)&&(f.event.fixHooks[j]=f.event.keyHooks);
Uc.test(j)&&(f.event.fixHooks[j]=f.event.mouseHooks)
});
var Vc=b,D=function(b,j,c,f){
c=c||[];
j=j||W;
var d,e,l,g,n=j.nodeType;
if(!b||"string"!=typeof b)return c;
if(1!==n&&9!==n)return[];
l=Ja(j);
if(!l&&!f&&(d=Wc.exec(b)))if(g=d[1])if(9===n){
e=j.getElementById(g);
if(!e||!e.parentNode)return c;
if(e.id===g)return c.push(e),c
}else{
if(j.ownerDocument&&
(e=j.ownerDocument.getElementById(g))&&Rb(j,e)&&e.id===g)return c.push(e),c
}else{
if(d[2])return na.apply(c,oa.call(j.getElementsByTagName(b),0)),c;
if((g=d[3])&&Sb&&j.getElementsByClassName)return na.apply(c,oa.call(j.getElementsByClassName(g),0)),c
}return db(b.replace(Ka,"$1"),j,c,f,l)
},ua=function(b){
return function(j){
return"input"===j.nodeName.toLowerCase()&&j.type===b
}
},Tb=function(b){
return function(j){
var c=j.nodeName.toLowerCase();
return("input"===c||"button"===c)&&j.type===b
}
},ha=function(b){
return X(function(j){
return j=
+j,X(function(c,f){
for(var d,e=b([],c.length,j),l=e.length;
l--;
)c[d=e[l]]&&(c[d]=!(f[d]=c[d]))
})
})
},La=function(b,j,c){
if(b===j)return c;
for(b=b.nextSibling;
b;
){
if(b===j)return-1;
b=b.nextSibling
}return 1
},Na=function(b,j){
var c,f,d,e,l,g,n;
if(l=Ub[F][b])return j?0:l.slice(0);
l=b;
g=[];
for(n=K.preFilter;
l;
){
if(!c||(f=Xc.exec(l)))f&&(l=l.slice(f[0].length)),g.push(d=[]);
c=!1;
if(f=Yc.exec(l))d.push(c=new Vb(f.shift())),l=l.slice(c.length),c.type=f[0].replace(Ka," ");
for(e in K.filter)(f=Ma[e].exec(l))&&
(!n[e]||(f=n[e](f,W,!0)))&&(d.push(c=new Vb(f.shift())),l=l.slice(c.length),c.type=e,c.matches=f);
if(!c)break
}return j?l.length:l?D.error(b):Ub(b,g).slice(0)
},fb=function(b,j,c){
var f=j.dir,d=c&&"parentNode"===j.dir,e=Zc++;
return j.first?function(c,j,p){
for(;
c=c[f];
)if(d||1===c.nodeType)return b(c,j,p)
}:function(c,j,p){
if(p)for(;
c=c[f];
){
if((d||1===c.nodeType)&&b(c,j,p))return c
}else for(var l,g=va+" "+e+" ",n=g+eb;
c=c[f];
)if(d||1===c.nodeType){
if((l=c[F])===n)return c.sizset;
if("string"==typeof l&&
0===l.indexOf(g)){
if(c.sizset)return c
}else{
c[F]=n;
if(b(c,j,p))return c.sizset=!0,c;
c.sizset=!1
}
}
}
},gb=function(b){
return 1<b.length?function(c,f,d){
for(var e=b.length;
e--;
)if(!b[e](c,f,d))return!1;
return!0
}:b[0]
},Oa=function(b,c,f,d,e){
for(var l,g=[],n=0,r=b.length,m=null!=c;
n<r;
n++)if(l=b[n])if(!f||f(l,d,e))g.push(l),m&&c.push(n);
return g
},hb=function(b,c,f,d,e,l){
return d&&!d[F]&&(d=hb(d)),e&&!e[F]&&(e=hb(e,l)),X(function(l,g,n,r){
if(!l||!e){
var A,m,s=[],x=[],B=g.length;
if(!(m=l)){
m=c||"*";
var u=
n.nodeType?[n]:n,t=[];
A=0;
for(var y=u.length;
A<y;
A++)D(m,u[A],t,l);
m=t
}u=b&&(l||!c)?Oa(m,s,b,n,r):m;
t=f?e||(l?b:B||d)?[]:g:u;
f&&f(u,t,n,r);
if(d){
m=Oa(t,x);
d(m,[],n,r);
for(n=m.length;
n--;
)if(A=m[n])t[x[n]]=!(u[x[n]]=A)
}if(l)for(n=b&&t.length;
n--;
){
if(A=t[n])l[s[n]]=!(g[s[n]]=A)
}else t=Oa(t===g?t.splice(B,t.length):t),e?e(null,g,t,r):na.apply(g,t)
}
})
},ib=function(b){
var c,f,d,e=b.length,l=K.relative[b[0].type];
f=l||K.relative[" "];
for(var g=l?1:0,n=fb(function(b){
return b===c
},f,!0),r=fb(function(b){
return-1<
Wb.call(c,b)
},f,!0),m=[function(b,q,f){
return!l&&(f||q!==Pa)||((c=q).nodeType?n(b,q,f):r(b,q,f))
}];
g<e;
g++)if(f=K.relative[b[g].type])m=[fb(gb(m),f)];
else{
f=K.filter[b[g].type].apply(null,b[g].matches);
if(f[F]){
for(d=++g;
d<e&&!K.relative[b[d].type];
d++);
return hb(1<g&&gb(m),1<g&&b.slice(0,g-1).join("").replace(Ka,"$1"),f,g<d&&ib(b.slice(g,d)),d<e&&ib(b=b.slice(d)),d<e&&b.join(""))
}m.push(f)
}return gb(m)
},db=function(b,c,f,d,e){
var l,g,n,r,m=Na(b);
if(!d&&1===m.length){
g=m[0]=m[0].slice(0);
if(2<g.length&&
"ID"===(n=g[0]).type&&9===c.nodeType&&!e&&K.relative[g[1].type]){
c=K.find.ID(n.matches[0].replace(ia,""),c,e)[0];
if(!c)return f;
b=b.slice(g.shift().length)
}for(l=Ma.POS.test(b)?-1:g.length-1;
0<=l;
l--){
n=g[l];
if(K.relative[r=n.type])break;
if(r=K.find[r])if(d=r(n.matches[0].replace(ia,""),jb.test(g[0].type)&&c.parentNode||c,e)){
g.splice(l,1);
b=d.length&&g.join("");
if(!b)return na.apply(f,oa.call(d,0)),f;
break
}
}
}return kb(b,m)(d,c,e,f,jb.test(b)),f
},Xb=function(){

},eb,lb,K,Qa,Ja,Rb,kb,mb,wa,Pa,Yb=!0,
F=("sizcache"+Math.random()).replace(".",""),Vb=String,W=Vc.document,V=W.documentElement,va=0,Zc=0,$c=[].pop,na=[].push,oa=[].slice,Wb=[].indexOf||function(b){
for(var c=0,f=this.length;
c<f;
c++)if(this[c]===b)return c;
return-1
},X=function(b,c){
return b[F]=null==c||c,b
},nb=function(){
var b={

},c=[];
return X(function(f,d){
return c.push(f)>K.cacheLength&&delete b[c.shift()],b[f]=d
},b)
},Zb=nb(),Ub=nb(),$b=nb(),ac="\\[[\\x20\\t\\r\\n\\f]*((?:\\\\.|[-\\w]|[^\\x00-\\xa0])+)[\\x20\\t\\r\\n\\f]*(?:([*^$|!~]?=)[\\x20\\t\\r\\n\\f]*(?:(['\"])((?:\\\\.|[^\\\\])*?)\\3|("+
"(?:\\\\.|[-\\w]|[^\\x00-\\xa0])+".replace("w","w#")+")|)|)[\\x20\\t\\r\\n\\f]*\\]",ob=":((?:\\\\.|[-\\w]|[^\\x00-\\xa0])+)(?:\\((?:(['\"])((?:\\\\.|[^\\\\])*?)\\2|([^()[\\]]*|(?:(?:"+ac+")|[^:]|\\\\.)*|.*))\\)|)",Ka=/^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,Xc=/^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,Yc=/^[\x20\t\r\n\f]*([\x20\t\r\n\f>+~])[\x20\t\r\n\f]*/,ad=RegExp(ob),Wc=/^(?:#([\w\-]+)|(\w+)|\.([\w\-]+))$/,jb=/[\x20\t\r\n\f]*[+~]/,bd=/h\d/i,cd=/input|select|textarea|button/i,ia=/\\(?!\\)/g,
Ma={
ID:/^#((?:\\.|[-\w]|[^\x00-\xa0])+)/,CLASS:/^\.((?:\\.|[-\w]|[^\x00-\xa0])+)/,NAME:/^\[name=['"]?((?:\\.|[-\w]|[^\x00-\xa0])+)['"]?\]/,TAG:RegExp("^("+"(?:\\\\.|[-\\w]|[^\\x00-\\xa0])+".replace("w","w*")+")"),ATTR:RegExp("^"+ac),PSEUDO:RegExp("^"+ob),POS:/:(even|odd|eq|gt|lt|nth|first|last)(?:\([\x20\t\r\n\f]*((?:-\d)?\d*)[\x20\t\r\n\f]*\)|)(?=[^-]|$)/i,CHILD:RegExp("^:(only|nth|first|last)-child(?:\\([\\x20\\t\\r\\n\\f]*(even|odd|(([+-]|)(\\d*)n|)[\\x20\\t\\r\\n\\f]*(?:([+-]|)[\\x20\\t\\r\\n\\f]*(\\d+)|))[\\x20\\t\\r\\n\\f]*\\)|)",
"i"),needsContext:RegExp("^[\\x20\\t\\r\\n\\f]*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\\([\\x20\\t\\r\\n\\f]*((?:-\\d)?\\d*)[\\x20\\t\\r\\n\\f]*\\)|)(?=[^-]|$)","i")
},ba=function(b){
var c=W.createElement("div");
try{
return b(c)
}catch(f){
return!1
}finally{

}
},dd=ba(function(b){
return b.appendChild(W.createComment("")),!b.getElementsByTagName("*").length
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
b.id=F+0;
b.innerHTML="<a name='"+F+"'></a><div name='"+F+"'></div>";
V.insertBefore(b,V.firstChild);
var c=W.getElementsByName&&
W.getElementsByName(F).length===2+W.getElementsByName(F+0).length;
return lb=!W.getElementById(F),V.removeChild(b),c
});
try{
oa.call(V.childNodes,0)[0].nodeType
}catch(Qd){
oa=function(b){
for(var c,f=[];
c=this[b];
b++)f.push(c);
return f
}
}D.matches=function(b,c){
return D(b,null,null,c)
};
D.matchesSelector=function(b,c){
return 0<D(c,null,null,[b]).length
};
Qa=D.getText=function(b){
var c,f="",d=0;
if(c=b.nodeType)if(1===c||9===c||11===c){
if("string"==typeof b.textContent)return b.textContent;
for(b=b.firstChild;
b;
b=
b.nextSibling)f+=Qa(b)
}else{
if(3===c||4===c)return b.nodeValue
}else for(;
c=b[d];
d++)f+=Qa(c);
return f
};
Ja=D.isXML=function(b){
return(b=b&&(b.ownerDocument||b).documentElement)?"HTML"!==b.nodeName:!1
};
Rb=D.contains=V.contains?function(b,c){
var f=9===b.nodeType?b.documentElement:b,d=c&&c.parentNode;
return b===d||!(!d||!(1===d.nodeType&&f.contains&&f.contains(d)))
}:V.compareDocumentPosition?function(b,c){
return c&&!!(b.compareDocumentPosition(c)&16)
}:function(b,c){
for(;
c=c.parentNode;
)if(c===b)return!0;

return!1
};
D.attr=function(b,c){
var f,d=Ja(b);
return d||(c=c.toLowerCase()),(f=K.attrHandle[c])?f(b):d||fd?b.getAttribute(c):(f=b.getAttributeNode(c),f?"boolean"==typeof b[c]?b[c]?c:null:f.specified?f.value:null:null)
};
K=D.selectors={
cacheLength:50,createPseudo:X,match:Ma,attrHandle:ed?{

}:{
href:function(b){
return b.getAttribute("href",2)
},type:function(b){
return b.getAttribute("type")
}
},find:{
ID:lb?function(b,c,f){
if("undefined"!==typeof c.getElementById&&!f)return(b=c.getElementById(b))&&b.parentNode?
[b]:[]
}:function(b,c,f){
if("undefined"!==typeof c.getElementById&&!f)return(c=c.getElementById(b))?c.id===b||"undefined"!==typeof c.getAttributeNode&&c.getAttributeNode("id").value===b?[c]:void 0:[]
},TAG:dd?function(b,c){
if("undefined"!==typeof c.getElementsByTagName)return c.getElementsByTagName(b)
}:function(b,c){
var f=c.getElementsByTagName(b);
if("*"===b){
for(var d,e=[],l=0;
d=f[l];
l++)1===d.nodeType&&e.push(d);
return e
}return f
},NAME:gd&&function(b,c){
if("undefined"!==typeof c.getElementsByName)return c.getElementsByName(name)
},
CLASS:Sb&&function(b,c,f){
if("undefined"!==typeof c.getElementsByClassName&&!f)return c.getElementsByClassName(b)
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
return b[1]=b[1].toLowerCase(),"nth"===b[1]?(b[2]||D.error(b[0]),b[3]=+(b[3]?b[4]+(b[5]||1):
2*("even"===b[2]||"odd"===b[2])),b[4]=+(b[6]+b[7]||"odd"===b[2])):b[2]&&D.error(b[0]),b
},PSEUDO:function(b){
var c,f;
if(Ma.CHILD.test(b[0]))return null;
if(b[3])b[2]=b[3];
else if(c=b[4])ad.test(c)&&(f=Na(c,!0))&&(f=c.indexOf(")",c.length-f)-c.length)&&(c=c.slice(0,f),b[0]=b[0].slice(0,f)),b[2]=c;
return b.slice(0,3)
}
},filter:{
ID:lb?function(b){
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
var c=Zb[F][b];
return c||(c=Zb(b,RegExp("(^|[\\x20\\t\\r\\n\\f])"+b+"([\\x20\\t\\r\\n\\f]|$)"))),function(b){
return c.test(b.className||"undefined"!==typeof b.getAttribute&&b.getAttribute("class")||"")
}
},ATTR:function(b,c,f){
return function(d){
d=D.attr(d,b);
return null==d?"!="===c:c?(d+="","="===
c?d===f:"!="===c?d!==f:"^="===c?f&&0===d.indexOf(f):"*="===c?f&&-1<d.indexOf(f):"$="===c?f&&d.substr(d.length-f.length)===f:"~="===c?-1<(" "+d+" ").indexOf(f):"|="===c?d===f||d.substr(0,f.length+1)===f+"-":!1):!0
}
},CHILD:function(b,c,f,d){
return"nth"===b?function(b){
var c,j;
c=b.parentNode;
if(1===f&&0===d)return!0;
if(c){
j=0;
for(c=c.firstChild;
c&&!(1===c.nodeType&&(j++,b===c));
c=c.nextSibling);

}return j-=d,j===f||0===j%f&&0<=j/f
}:function(c){
var j=c;
switch(b){
case "only":case "first":for(;
j=j.previousSibling;
)if(1===
j.nodeType)return!1;
if("first"===b)return!0;
j=c;
case "last":for(;
j=j.nextSibling;
)if(1===j.nodeType)return!1;
return!0
}
}
},PSEUDO:function(b,c){
var f,d=K.pseudos[b]||K.setFilters[b.toLowerCase()]||D.error("unsupported pseudo: "+b);
return d[F]?d(c):1<d.length?(f=[b,b,"",c],K.setFilters.hasOwnProperty(b.toLowerCase())?X(function(b,f){
for(var q,e=d(b,c),l=e.length;
l--;
)q=Wb.call(b,e[l]),b[q]=!(f[q]=e[l])
}):function(b){
return d(b,0,f)
}):d
}
},pseudos:{
not:X(function(b){
var c=[],f=[],d=kb(b.replace(Ka,"$1"));

return d[F]?X(function(b,c,j,f){
f=d(b,null,f,[]);
for(var q=b.length;
q--;
)if(j=f[q])b[q]=!(c[q]=j)
}):function(b,q,e){
return c[0]=b,d(c,null,e,f),!f.pop()
}
}),has:X(function(b){
return function(c){
return 0<D(b,c).length
}
}),contains:X(function(b){
return function(c){
return-1<(c.textContent||c.innerText||Qa(c)).indexOf(b)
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
var c,f;
return"input"===b.nodeName.toLowerCase()&&"text"===(c=b.type)&&(null==(f=b.getAttribute("type"))||f.toLowerCase()===c)
},radio:ua("radio"),checkbox:ua("checkbox"),
file:ua("file"),password:ua("password"),image:ua("image"),submit:Tb("submit"),reset:Tb("reset"),button:function(b){
var c=b.nodeName.toLowerCase();
return"input"===c&&"button"===b.type||"button"===c
},input:function(b){
return cd.test(b.nodeName)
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
c,f){
return[0>f?f+c:f]
}),even:ha(function(b,c){
for(var f=0;
f<c;
f+=2)b.push(f);
return b
}),odd:ha(function(b,c){
for(var f=1;
f<c;
f+=2)b.push(f);
return b
}),lt:ha(function(b,c,f){
for(c=0>f?f+c:f;
0<=--c;
)b.push(c);
return b
}),gt:ha(function(b,c,f){
for(f=0>f?f+c:f;
++f<c;
)b.push(f);
return b
})
}
};
mb=V.compareDocumentPosition?function(b,c){
return b===c?(wa=!0,0):(!b.compareDocumentPosition||!c.compareDocumentPosition?b.compareDocumentPosition:b.compareDocumentPosition(c)&4)?-1:1
}:function(b,c){
if(b===c)return wa=
!0,0;
if(b.sourceIndex&&c.sourceIndex)return b.sourceIndex-c.sourceIndex;
var f,d,e=[],l=[];
f=b.parentNode;
d=c.parentNode;
var g=f;
if(f===d)return La(b,c);
if(!f)return-1;
if(!d)return 1;
for(;
g;
)e.unshift(g),g=g.parentNode;
for(g=d;
g;
)l.unshift(g),g=g.parentNode;
f=e.length;
d=l.length;
for(g=0;
g<f&&g<d;
g++)if(e[g]!==l[g])return La(e[g],l[g]);
return g===f?La(b,l[g],-1):La(e[g],c,1)
};
[0,0].sort(mb);
Yb=!wa;
D.uniqueSort=function(b){
var c,f=1;
wa=Yb;
b.sort(mb);
if(wa)for(;
c=b[f];
f++)c===b[f-1]&&b.splice(f--,1);

return b
};
D.error=function(b){
throw Error("Syntax error, unrecognized expression: "+b);

};
kb=D.compile=function(b,c){
var f,d=[],e=[],l=$b[F][b];
if(!l){
c||(c=Na(b));
for(f=c.length;
f--;
)l=ib(c[f]),l[F]?d.push(l):e.push(l);
var g=0<d.length,n=0<e.length,r=function(b,c,f,j,q){
var l,p,m=[],s=0,A="0",x=b&&[],B=null!=q,t=Pa,u=b||n&&K.find.TAG("*",q&&c.parentNode||c),y=va+=null==t?1:Math.E;
for(B&&(Pa=c!==W&&c,eb=r.el);
null!=(q=u[A]);
A++){
if(n&&q){
for(l=0;
p=e[l];
l++)if(p(q,c,f)){
j.push(q);
break
}B&&(va=y,eb=
++r.el)
}g&&((q=!p&&q)&&s--,b&&x.push(q))
}s+=A;
if(g&&A!==s){
for(l=0;
p=d[l];
l++)p(x,m,c,f);
if(b){
if(0<s)for(;
A--;
)!x[A]&&!m[A]&&(m[A]=$c.call(j));
m=Oa(m)
}na.apply(j,m);
B&&!b&&0<m.length&&1<s+d.length&&D.uniqueSort(j)
}return B&&(va=y,Pa=t),x
};
f=(r.el=0,g?X(r):r);
l=$b(b,f)
}return l
};
if(W.querySelectorAll){
var bc,hd=db,id=/'|\\/g,jd=/\=[\x20\t\r\n\f]*([^'"\]]*)[\x20\t\r\n\f]*\]/g,Y=[":focus"],Ra=[":active",":focus"],Sa=V.matchesSelector||V.mozMatchesSelector||V.webkitMatchesSelector||V.oMatchesSelector||
V.msMatchesSelector;
ba(function(b){
b.innerHTML="<select><option selected=''></option></select>";
b.querySelectorAll("[selected]").length||Y.push("\\[[\\x20\\t\\r\\n\\f]*(?:checked|disabled|ismap|multiple|readonly|selected|value)");
b.querySelectorAll(":checked").length||Y.push(":checked")
});
ba(function(b){
b.innerHTML="<p test=''></p>";
b.querySelectorAll("[test^='']").length&&Y.push("[*^$]=[\\x20\\t\\r\\n\\f]*(?:\"\"|'')");
b.innerHTML="<input type='hidden'/>";
b.querySelectorAll(":enabled").length||Y.push(":enabled",
":disabled")
});
Y=RegExp(Y.join("|"));
db=function(b,c,f,d,e){
if(!d&&!e&&(!Y||!Y.test(b))){
var l,g,n=!0,r=F;
g=c;
l=9===c.nodeType&&b;
if(1===c.nodeType&&"object"!==c.nodeName.toLowerCase()){
l=Na(b);
(n=c.getAttribute("id"))?r=n.replace(id,"\\$&"):c.setAttribute("id",r);
r="[id='"+r+"'] ";
for(g=l.length;
g--;
)l[g]=r+l[g].join("");
g=jb.test(b)&&c.parentNode||c;
l=l.join(",")
}if(l)try{
return na.apply(f,oa.call(g.querySelectorAll(l),0)),f
}catch(m){

}finally{
n||c.removeAttribute("id")
}
}return hd(b,c,f,d,e)
};
Sa&&
(ba(function(b){
bc=Sa.call(b,"div");
try{
Sa.call(b,"[test!='']:sizzle"),Ra.push("!=",ob)
}catch(c){

}
}),Ra=RegExp(Ra.join("|")),D.matchesSelector=function(b,c){
c=c.replace(jd,"='$1']");
if(!Ja(b)&&!Ra.test(c)&&(!Y||!Y.test(c)))try{
var f=Sa.call(b,c);
if(f||bc||b.document&&11!==b.document.nodeType)return f
}catch(d){

}return 0<D(c,null,null,[b]).length
})
}K.pseudos.nth=K.pseudos.eq;
K.filters=Xb.prototype=K.pseudos;
K.setFilters=new Xb;
D.attr=f.attr;
f.find=D;
f.expr=D.selectors;
f.expr[":"]=f.expr.pseudos;
f.unique=
D.uniqueSort;
f.text=D.getText;
f.isXMLDoc=D.isXML;
f.contains=D.contains;
var kd=/Until$/,ld=/^(?:parents|prev(?:Until|All))/,uc=/^.[^:#\[\.,]*$/,cc=f.expr.match.needsContext,md={
children:!0,contents:!0,next:!0,prev:!0
};
f.fn.extend({
find:function(b){
var c,d,e,l,g,n,r=this;
if("string"!=typeof b)return f(b).filter(function(){
c=0;
for(d=r.length;
c<d;
c++)if(f.contains(r[c],this))return!0
});
n=this.pushStack("","find",b);
c=0;
for(d=this.length;
c<d;
c++)if(e=n.length,f.find(b,this[c],n),0<c)for(l=e;
l<n.length;
l++)for(g=
0;
g<e;
g++)if(n[g]===n[l]){
n.splice(l--,1);
break
}return n
},has:function(b){
var c,d=f(b,this),e=d.length;
return this.filter(function(){
for(c=0;
c<e;
c++)if(f.contains(this,d[c]))return!0
})
},not:function(b){
return this.pushStack(s(this,b,!1),"not",b)
},filter:function(b){
return this.pushStack(s(this,b,!0),"filter",b)
},is:function(b){
return!!b&&("string"==typeof b?cc.test(b)?0<=f(b,this.context).index(this[0]):0<f.filter(b,this).length:0<this.filter(b).length)
},closest:function(b,c){
for(var d,e=0,l=this.length,
g=[],n=cc.test(b)||"string"!=typeof b?f(b,c||this.context):0;
e<l;
e++)for(d=this[e];
d&&d.ownerDocument&&d!==c&&11!==d.nodeType;
){
if(n?-1<n.index(d):f.find.matchesSelector(d,b)){
g.push(d);
break
}d=d.parentNode
}return g=1<g.length?f.unique(g):g,this.pushStack(g,"closest",b)
},index:function(b){
return b?"string"==typeof b?f.inArray(this[0],f(b)):f.inArray(b.jquery?b[0]:b,this):this[0]&&this[0].parentNode?this.prevAll().length:-1
},add:function(b,c){
var d="string"==typeof b?f(b,c):f.makeArray(b&&b.nodeType?
[b]:b),e=f.merge(this.get(),d);
return this.pushStack(u(d[0])||u(e[0])?e:f.unique(e))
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
return y(b,"nextSibling")
},prev:function(b){
return y(b,"previousSibling")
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
var l=f.map(this,c,d);
return kd.test(b)||
(e=d),e&&"string"==typeof e&&(l=f.filter(e,l)),l=1<this.length&&!md[b]?f.unique(l):l,1<this.length&&ld.test(b)&&(l=l.reverse()),this.pushStack(l,b,Z.call(arguments).join(","))
}
});
f.extend({
filter:function(b,c,d){
return d&&(b=":not("+b+")"),1===c.length?f.find.matchesSelector(c[0],b)?[c[0]]:[]:f.find.matches(b,c)
},dir:function(b,j,d){
var e=[];
for(b=b[j];
b&&9!==b.nodeType&&(d===c||1!==b.nodeType||!f(b).is(d));
)1===b.nodeType&&e.push(b),b=b[j];
return e
},sibling:function(b,c){
for(var f=[];
b;
b=b.nextSibling)1===
b.nodeType&&b!==c&&f.push(b);
return f
}
});
var vb="abbr|article|aside|audio|bdi|canvas|data|datalist|details|figcaption|figure|footer|header|hgroup|mark|meter|nav|output|progress|section|summary|time|video",nd=/ jQuery\d+="(?:null|\d+)"/g,pb=/^\s+/,dc=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([\w:]+)[^>]*)\/>/gi,ec=/<([\w:]+)/,od=/<tbody/i,pd=/<|&#?\w+;
/,qd=/<(?:script|style|link)/i,rd=/<(?:script|object|embed|option|style)/i,qb=RegExp("<(?:"+vb+")[\\s/>]","i"),wb=/^(?:checkbox|radio)$/,
fc=/checked\s*(?:[^=]|=\s*.checked.)/i,sd=/\/(java|ecma)script/i,td=/^\s*<!(?:\[CDATA\[|\-\-)|[\]\-]{
2
}>\s*$/g,U={
option:[1,"<select multiple='multiple'>","</select>"],legend:[1,"<fieldset>","</fieldset>"],thead:[1,"<table>","</table>"],tr:[2,"<table><tbody>","</tbody></table>"],td:[3,"<table><tbody><tr>","</tr></tbody></table>"],col:[2,"<table><tbody></tbody><colgroup>","</colgroup></table>"],area:[1,"<map>","</map>"],_default:[0,"",""]
},gc=x(C),rb=gc.appendChild(C.createElement("div"));
U.optgroup=
U.option;
U.tbody=U.tfoot=U.colgroup=U.caption=U.thead;
U.th=U.td;
f.support.htmlSerialize||(U._default=[1,"X<div>","</div>"]);
f.fn.extend({
text:function(b){
return f.access(this,function(b){
return b===c?f.text(this):this.empty().append((this[0]&&this[0].ownerDocument||C).createTextNode(b))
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
if(!u(this[0]))return this.domManip(arguments,!1,function(b){
this.parentNode.insertBefore(b,this)
});
if(arguments.length){
var b=f.clean(arguments);
return this.pushStack(f.merge(b,
this),"before",this.selector)
}
},after:function(){
if(!u(this[0]))return this.domManip(arguments,!1,function(b){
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

},e=0,l=this.length;
if(b===c)return 1===d.nodeType?d.innerHTML.replace(nd,""):c;
if("string"==typeof b&&!qd.test(b)&&(f.support.htmlSerialize||!qb.test(b))&&(f.support.leadingWhitespace||!pb.test(b))&&
!U[(ec.exec(b)||["",""])[1].toLowerCase()]){
b=b.replace(dc,"<$1></$2>");
try{
for(;
e<l;
e++)d=this[e]||{

},1===d.nodeType&&(f.cleanData(d.getElementsByTagName("*")),d.innerHTML=b);
d=0
}catch(q){

}
}d&&this.empty().append(b)
},null,b,arguments.length)
},replaceWith:function(b){
return u(this[0])?this.length?this.pushStack(f(f.isFunction(b)?b():b),"replaceWith",b):this:f.isFunction(b)?this.each(function(c){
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
var l,g,n,r=0,m=b[0],s=[],x=this.length;
if(!f.support.checkClone&&1<x&&"string"==typeof m&&fc.test(m))return this.each(function(){
f(this).domManip(b,d,e)
});
if(f.isFunction(m))return this.each(function(l){
var g=f(this);
b[0]=m.call(this,l,d?g.html():c);
g.domManip(b,d,e)
});
if(this[0]){
l=f.buildFragment(b,this,s);
n=l.fragment;

g=n.firstChild;
1===n.childNodes.length&&(n=g);
if(g){
d=d&&f.nodeName(g,"tr");
for(l=l.cacheable||x-1;
r<x;
r++)e.call(d&&f.nodeName(this[r],"table")?this[r].getElementsByTagName("tbody")[0]||this[r].appendChild(this[r].ownerDocument.createElement("tbody")):this[r],r===l?n:f.clone(n,!0,!0))
}n=g=null;
s.length&&f.each(s,function(b,c){
c.src?f.ajax?f.ajax({
url:c.src,type:"GET",dataType:"script",async:!1,global:!1,"throws":!0
}):f.error("no ajax"):f.globalEval((c.text||c.textContent||c.innerHTML||"").replace(td,
""));
c.parentNode&&c.parentNode.removeChild(c)
})
}return this
}
});
f.buildFragment=function(b,d,e){
var l,g,n,r=b[0];
return d=d||C,d=!d.nodeType&&d[0]||d,d=d.ownerDocument||d,1===b.length&&"string"==typeof r&&512>r.length&&d===C&&"<"===r.charAt(0)&&!rd.test(r)&&(f.support.checkClone||!fc.test(r))&&(f.support.html5Clone||!qb.test(r))&&(g=!0,l=f.fragments[r],n=l!==c),l||(l=d.createDocumentFragment(),f.clean(b,d,l,e),g&&(f.fragments[r]=n&&l)),{
fragment:l,cacheable:g
}
};
f.fragments={

};
f.each({
appendTo:"append",
prependTo:"prepend",insertBefore:"before",insertAfter:"after",replaceAll:"replaceWith"
},function(b,c){
f.fn[b]=function(d){
var e,l=0,g=[];
d=f(d);
var n=d.length;
e=1===this.length&&this[0].parentNode;
if((null==e||e&&11===e.nodeType&&1===e.childNodes.length)&&1===n)return d[c](this[0]),this;
for(;
l<n;
l++)e=(0<l?this.clone(!0):this).get(),f(d[l])[c](e),g=g.concat(e);
return this.pushStack(g,b,d.selector)
}
});
f.extend({
clone:function(b,c,d){
var e,g,r,v;
f.support.html5Clone||f.isXMLDoc(b)||!qb.test("<"+b.nodeName+
">")?v=b.cloneNode(!0):(rb.innerHTML=b.outerHTML,rb.removeChild(v=rb.firstChild));
if((!f.support.noCloneEvent||!f.support.noCloneChecked)&&(1===b.nodeType||11===b.nodeType)&&!f.isXMLDoc(b)){
l(b,v);
e=n(b);
g=n(v);
for(r=0;
e[r];
++r)g[r]&&l(e[r],g[r])
}if(c&&(t(b,v),d)){
e=n(b);
g=n(v);
for(r=0;
e[r];
++r)t(e[r],g[r])
}return v
},clean:function(b,c,d,e){
var l,g,n,m,s,B,t,u=c===C&&gc,y=[];
if(!c||"undefined"==typeof c.createDocumentFragment)c=C;
for(l=0;
null!=(n=b[l]);
l++)if("number"==typeof n&&(n+=""),n){
if("string"==
typeof n)if(pd.test(n)){
u=u||x(c);
B=c.createElement("div");
u.appendChild(B);
n=n.replace(dc,"<$1></$2>");
g=(ec.exec(n)||["",""])[1].toLowerCase();
m=U[g]||U._default;
s=m[0];
for(B.innerHTML=m[1]+n+m[2];
s--;
)B=B.lastChild;
if(!f.support.tbody){
s=od.test(n);
m="table"===g&&!s?B.firstChild&&B.firstChild.childNodes:"<table>"===m[1]&&!s?B.childNodes:[];
for(g=m.length-1;
0<=g;
--g)f.nodeName(m[g],"tbody")&&!m[g].childNodes.length&&m[g].parentNode.removeChild(m[g])
}!f.support.leadingWhitespace&&pb.test(n)&&B.insertBefore(c.createTextNode(pb.exec(n)[0]),
B.firstChild);
n=B.childNodes;
B.parentNode.removeChild(B)
}else n=c.createTextNode(n);
n.nodeType?y.push(n):f.merge(y,n)
}B&&(n=B=u=null);
if(!f.support.appendChecked)for(l=0;
null!=(n=y[l]);
l++)f.nodeName(n,"input")?r(n):"undefined"!=typeof n.getElementsByTagName&&f.grep(n.getElementsByTagName("input"),r);
if(d){
b=function(b){
if(!b.type||sd.test(b.type))return e?e.push(b.parentNode?b.parentNode.removeChild(b):b):d.appendChild(b)
};
for(l=0;
null!=(n=y[l]);
l++)if(!f.nodeName(n,"script")||!b(n))d.appendChild(n),
"undefined"!=typeof n.getElementsByTagName&&(t=f.grep(f.merge([],n.getElementsByTagName("script")),b),y.splice.apply(y,[l+1,0].concat(t)),l+=t.length)
}return y
},cleanData:function(b,c){
for(var d,e,l,g,n=0,r=f.expando,m=f.cache,s=f.support.deleteExpando,B=f.event.special;
null!=(l=b[n]);
n++)if(c||f.acceptData(l))if(d=(e=l[r])&&m[e]){
if(d.events)for(g in d.events)B[g]?f.event.remove(l,g):f.removeEvent(l,g,d.handle);
m[e]&&(delete m[e],s?delete l[r]:l.removeAttribute?l.removeAttribute(r):l[r]=null,f.deletedIds.push(e))
}
}
});

var Ta,ca;
f.uaMatch=function(b){
b=b.toLowerCase();
b=/(chrome)[ \/]([\w.]+)/.exec(b)||/(webkit)[ \/]([\w.]+)/.exec(b)||/(opera)(?:.*version|)[ \/]([\w.]+)/.exec(b)||/(msie) ([\w.]+)/.exec(b)||0>b.indexOf("compatible")&&/(mozilla)(?:.*? rv:([\w.]+)|)/.exec(b)||[];
return{
browser:b[1]||"",version:b[2]||"0"
}
};
Ta=f.uaMatch(zc.userAgent);
ca={

};
Ta.browser&&(ca[Ta.browser]=!0,ca.version=Ta.version);
ca.chrome?ca.webkit=!0:ca.webkit&&(ca.safari=!0);
f.browser=ca;
f.sub=function(){
function b(c,f){
return new b.fn.init(c,
f)
}f.extend(!0,b,this);
b.superclass=this;
b.fn=b.prototype=this();
b.fn.constructor=b;
b.sub=this.sub;
b.fn.init=function(d,e){
return e&&e instanceof f&&!(e instanceof b)&&(e=b(e)),f.fn.init.call(this,d,e,c)
};
b.fn.init.prototype=b.fn;
var c=b(C);
return b
};
var P,ka,la,sb=/alpha\([^)]*\)/i,ud=/opacity=([^)]*)/,vd=/^(top|right|bottom|left)$/,wd=/^(none|table(?!-c[ea]).+)/,hc=/^margin/,vc=RegExp("^("+Da+")(.*)$","i"),xa=RegExp("^("+Da+")(?!px)[a-z%]+$","i"),xd=RegExp("^([-+])=("+Da+")","i"),Xa={

},yd={
position:"absolute",
visibility:"hidden",display:"block"
},ic={
letterSpacing:0,fontWeight:400
},da=["Top","Right","Bottom","Left"],xb=["Webkit","O","Moz","ms"],zd=f.fn.toggle;
f.fn.extend({
css:function(b,d){
return f.access(this,function(b,d,j){
return j!==c?f.style(b,d,j):f.css(b,d)
},b,d,1<arguments.length)
},show:function(){
return J(this,!0)
},hide:function(){
return J(this)
},toggle:function(b,c){
var d="boolean"==typeof b;
return f.isFunction(b)&&f.isFunction(c)?zd.apply(this,arguments):this.each(function(){
(d?b:M(this))?f(this).show():
f(this).hide()
})
}
});
f.extend({
cssHooks:{
opacity:{
get:function(b,c){
if(c){
var f=P(b,"opacity");
return""===f?"1":f
}
}
}
},cssNumber:{
fillOpacity:!0,fontWeight:!0,lineHeight:!0,opacity:!0,orphans:!0,widows:!0,zIndex:!0,zoom:!0
},cssProps:{
"float":f.support.cssFloat?"cssFloat":"styleFloat"
},style:function(b,d,e,l){
if(b&&!(3===b.nodeType||8===b.nodeType||!b.style)){
var g,n,r,m=f.camelCase(d),s=b.style;
d=f.cssProps[m]||(f.cssProps[m]=B(s,m));
r=f.cssHooks[d]||f.cssHooks[m];
if(e===c)return r&&"get"in r&&(g=r.get(b,
!1,l))!==c?g:s[d];
n=typeof e;
"string"===n&&(g=xd.exec(e))&&(e=(g[1]+1)*g[2]+parseFloat(f.css(b,d)),n="number");
if(!(null==e||"number"===n&&isNaN(e)))if("number"===n&&!f.cssNumber[m]&&(e+="px"),!r||!("set"in r)||(e=r.set(b,e,l))!==c)try{
s[d]=e
}catch(x){

}
}
},css:function(b,d,e,l){
var g,n,r,m=f.camelCase(d);
return d=f.cssProps[m]||(f.cssProps[m]=B(b.style,m)),r=f.cssHooks[d]||f.cssHooks[m],r&&"get"in r&&(g=r.get(b,!0,l)),g===c&&(g=P(b,d)),"normal"===g&&d in ic&&(g=ic[d]),e||l!==c?(n=parseFloat(g),e||
f.isNumeric(n)?n||0:g):g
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
var e,l,g,n,r=b.getComputedStyle(c,null),m=c.style;
return r&&(e=r[d],""===e&&!f.contains(c.ownerDocument,c)&&(e=f.style(c,d)),xa.test(e)&&hc.test(d)&&(l=m.width,g=m.minWidth,n=m.maxWidth,m.minWidth=m.maxWidth=m.width=e,e=r.width,m.width=l,m.minWidth=g,m.maxWidth=n)),e
}:C.documentElement.currentStyle&&(P=function(b,
c){
var d,f,e=b.currentStyle&&b.currentStyle[c],l=b.style;
return null==e&&l&&l[c]&&(e=l[c]),xa.test(e)&&!vd.test(c)&&(d=l.left,f=b.runtimeStyle&&b.runtimeStyle.left,f&&(b.runtimeStyle.left=b.currentStyle.left),l.left="fontSize"===c?"1em":e,e=l.pixelLeft+"px",l.left=d,f&&(b.runtimeStyle.left=f)),""===e?"auto":e
});
f.each(["height","width"],function(b,c){
f.cssHooks[c]={
get:function(b,d,e){
if(d)return 0===b.offsetWidth&&wd.test(P(b,"display"))?f.swap(b,yd,function(){
return E(b,c,e)
}):E(b,c,e)
},set:function(b,
d,e){
return H(b,d,e?Wa(b,c,e,f.support.boxSizing&&"border-box"===f.css(b,"boxSizing")):0)
}
}
});
f.support.opacity||(f.cssHooks.opacity={
get:function(b,c){
return ud.test((c&&b.currentStyle?b.currentStyle.filter:b.style.filter)||"")?0.01*parseFloat(RegExp.$1)+"":c?"1":""
},set:function(b,c){
var d=b.style,e=b.currentStyle,l=f.isNumeric(c)?"alpha(opacity="+100*c+")":"",g=e&&e.filter||d.filter||"";
d.zoom=1;
if(!(1<=c&&""===f.trim(g.replace(sb,""))&&d.removeAttribute&&(d.removeAttribute("filter"),e&&!e.filter)))d.filter=
sb.test(g)?g.replace(sb,l):g+" "+l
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
return xa.test(e)?f(b).position()[c]+"px":e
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
d++)e[b+da[d]+c]=f[d]||f[d-2]||f[0];
return e
}
};
hc.test(b)||(f.cssHooks[b+c].set=H)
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
var e,l=[],g=function(b,c){
c=f.isFunction(c)?c():null==c?"":c;
l[l.length]=encodeURIComponent(b)+"="+encodeURIComponent(c)
};
d===c&&(d=f.ajaxSettings&&f.ajaxSettings.traditional);
if(f.isArray(b)||b.jquery&&!f.isPlainObject(b))f.each(b,function(){
g(this.name,this.value)
});
else for(e in b)L(e,b[e],d,g);
return l.join("&").replace(Ad,"+")
};
var pa,ja,Dd=/#.*$/,Ed=/^(.*?):[ \t]*([^\r\n]*)\r?$/mg,Fd=/^(?:GET|HEAD)$/,Gd=/^\/\//,kc=/\?/,Hd=/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi,
Id=/([?&])_=[^&]*/,lc=/^([\w\+\.\-]+:)(?:\/\/([^\/?#:]*)(?::(\d+)|)|)/,mc=f.fn.load,Ya={

},nc={

},oc=["*/"]+["*"];
try{
ja=yc.href
}catch(Rd){
ja=C.createElement("a"),ja.href="",ja=ja.href
}pa=lc.exec(ja.toLowerCase())||[];
f.fn.load=function(b,d,e){
if("string"!=typeof b&&mc)return mc.apply(this,arguments);
if(!this.length)return this;
var l,g,n,r=this,m=b.indexOf(" ");
return 0<=m&&(l=b.slice(m,b.length),b=b.slice(0,m)),f.isFunction(d)?(e=d,d=c):d&&"object"==typeof d&&(g="POST"),f.ajax({
url:b,type:g,dataType:"html",
data:d,complete:function(b,c){
e&&r.each(e,n||[b.responseText,c,b])
}
}).done(function(b){
n=arguments;
r.html(l?f("<div>").append(b.replace(Hd,"")).find(l):b)
}),this
};
f.each("ajaxStart ajaxStop ajaxComplete ajaxError ajaxSuccess ajaxSend".split(" "),function(b,c){
f.fn[c]=function(b){
return this.on(c,b)
}
});
f.each(["get","post"],function(b,d){
f[d]=function(b,e,l,g){
return f.isFunction(e)&&(g=g||l,l=e,e=c),f.ajax({
type:d,url:b,data:e,success:l,dataType:g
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
return c?ra(b,f.ajaxSettings):(c=b,b=f.ajaxSettings),ra(b,c),b
},ajaxSettings:{
url:ja,isLocal:/^(?:about|app|app\-storage|.+\-extension|file|res|widget):$/.test(pa[1]),global:!0,type:"GET",contentType:"application/x-www-form-urlencoded;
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
},ajaxPrefilter:ya(Ya),ajaxTransport:ya(nc),ajax:function(b,d){
function e(b,d,j,n){
var q,p,s,x,A,J=d;
if(2!==E){
E=2;
m&&clearTimeout(m);
r=c;
g=n||"";
G.readyState=0<b?4:0;
if(j){
x=t;
n=G;
var T,Q,D,I,K=x.contents,L=x.dataTypes,O=x.responseFields;
for(Q in O)Q in j&&(n[O[Q]]=j[Q]);
for(;
"*"===L[0];
)L.shift(),
T===c&&(T=x.mimeType||n.getResponseHeader("content-type"));
if(T)for(Q in K)if(K[Q]&&K[Q].test(T)){
L.unshift(Q);
break
}if(L[0]in j)D=L[0];
else{
for(Q in j){
if(!L[0]||x.converters[Q+" "+L[0]]){
D=Q;
break
}I||(I=Q)
}D=D||I
}x=j=D?(D!==L[0]&&L.unshift(D),j[D]):void 0
}if(200<=b&&300>b||304===b)if(t.ifModified&&(A=G.getResponseHeader("Last-Modified"),A&&(f.lastModified[l]=A),A=G.getResponseHeader("Etag"),A&&(f.etag[l]=A)),304===b)J="notmodified",q=!0;
else{
var F;
a:{
q=t;
p=x;
var N,J=q.dataTypes.slice();
j=J[0];
T=
{

};
Q=0;
q.dataFilter&&(p=q.dataFilter(p,q.dataType));
if(J[1])for(F in q.converters)T[F.toLowerCase()]=q.converters[F];
for(;
s=J[++Q];
)if("*"!==s){
if("*"!==j&&j!==s){
F=T[j+" "+s]||T["* "+s];
if(!F)for(N in T)if(A=N.split(" "),A[1]===s&&(F=T[j+" "+A[0]]||T["* "+A[0]])){
!0===F?F=T[N]:!0!==T[N]&&(s=A[0],J.splice(Q--,0,s));
break
}if(!0!==F)if(F&&q["throws"])p=F(p);
else try{
p=F(p)
}catch(P){
F={
state:"parsererror",error:F?P:"No conversion from "+j+" to "+s
};
break a
}
}j=s
}F={
state:"success",data:p
}
}q=F;
J=q.state;

p=q.data;
s=q.error;
q=!s
}else if(s=J,!J||b)J="error",0>b&&(b=0);
G.status=b;
G.statusText=(d||J)+"";
q?M.resolveWith(u,[p,J,G]):M.rejectWith(u,[G,J,s]);
G.statusCode(H);
H=c;
B&&y.trigger("ajax"+(q?"Success":"Error"),[G,t,q?p:s]);
C.fireWith(u,[G,J]);
B&&(y.trigger("ajaxComplete",[G,t]),--f.active||f.event.trigger("ajaxStop"))
}
}"object"==typeof b&&(d=b,b=c);
d=d||{

};
var l,g,n,r,m,s,B,x,t=f.ajaxSetup({

},d),u=t.context||t,y=u!==t&&(u.nodeType||u instanceof f)?f(u):f.event,M=f.Deferred(),C=f.Callbacks("once memory"),
H=t.statusCode||{

},J={

},D={

},E=0,I="canceled",G={
readyState:0,setRequestHeader:function(b,c){
if(!E){
var d=b.toLowerCase();
b=D[d]=D[d]||b;
J[b]=c
}return this
},getAllResponseHeaders:function(){
return 2===E?g:null
},getResponseHeader:function(b){
var d;
if(2===E){
if(!n)for(n={

};
d=Ed.exec(g);
)n[d[1].toLowerCase()]=d[2];
d=n[b.toLowerCase()]
}return d===c?null:d
},overrideMimeType:function(b){
return E||(t.mimeType=b),this
},abort:function(b){
return b=b||I,r&&r.abort(b),e(0,b),this
}
};
M.promise(G);
G.success=G.done;

G.error=G.fail;
G.complete=C.add;
G.statusCode=function(b){
if(b){
var c;
if(2>E)for(c in b)H[c]=[H[c],b[c]];
else c=b[G.status],G.always(c)
}return this
};
t.url=((b||t.url)+"").replace(Dd,"").replace(Gd,pa[1]+"//");
t.dataTypes=f.trim(t.dataType||"*").toLowerCase().split(ea);
null==t.crossDomain&&(s=lc.exec(t.url.toLowerCase())||!1,t.crossDomain=s&&s.join(":")+(s[3]?"":"http:"===s[1]?80:443)!==pa.join(":")+(pa[3]?"":"http:"===pa[1]?80:443));
t.data&&t.processData&&"string"!=typeof t.data&&(t.data=f.param(t.data,
t.traditional));
ma(Ya,t,d,G);
if(2===E)return G;
B=t.global;
t.type=t.type.toUpperCase();
t.hasContent=!Fd.test(t.type);
B&&0===f.active++&&f.event.trigger("ajaxStart");
if(!t.hasContent&&(t.data&&(t.url+=(kc.test(t.url)?"&":"?")+t.data,delete t.data),l=t.url,!1===t.cache)){
s=f.now();
var K=t.url.replace(Id,"$1_="+s);
t.url=K+(K===t.url?(kc.test(t.url)?"&":"?")+"_="+s:"")
}(t.data&&t.hasContent&&!1!==t.contentType||d.contentType)&&G.setRequestHeader("Content-Type",t.contentType);
t.ifModified&&(l=l||t.url,
f.lastModified[l]&&G.setRequestHeader("If-Modified-Since",f.lastModified[l]),f.etag[l]&&G.setRequestHeader("If-None-Match",f.etag[l]));
G.setRequestHeader("Accept",t.dataTypes[0]&&t.accepts[t.dataTypes[0]]?t.accepts[t.dataTypes[0]]+("*"!==t.dataTypes[0]?", "+oc+";
 q=0.01":""):t.accepts["*"]);
for(x in t.headers)G.setRequestHeader(x,t.headers[x]);
if(!t.beforeSend||!1!==t.beforeSend.call(u,G,t)&&2!==E){
I="abort";
for(x in{
success:1,error:1,complete:1
})G[x](t[x]);
if(r=ma(nc,t,d,G)){
G.readyState=1;
B&&y.trigger("ajaxSend",
[G,t]);
t.async&&0<t.timeout&&(m=setTimeout(function(){
G.abort("timeout")
},t.timeout));
try{
E=1,r.send(J,e)
}catch(L){
if(2>E)e(-1,L);
else throw L;

}
}else e(-1,"No Transport");
return G
}return G.abort()
},active:0,lastModified:{

},etag:{

}
});
var pc=[],Jd=/\?/,Ua=/(=)\?(?=&|$)|\?\?/,Kd=f.now();
f.ajaxSetup({
jsonp:"callback",jsonpCallback:function(){
var b=pc.pop()||f.expando+"_"+Kd++;
return this[b]=!0,b
}
});
f.ajaxPrefilter("json jsonp",function(d,e,l){
var g,n,r,m=d.data,s=d.url,t=!1!==d.jsonp,x=t&&Ua.test(s),
B=t&&!x&&"string"==typeof m&&!(d.contentType||"").indexOf("application/x-www-form-urlencoded")&&Ua.test(m);
if("jsonp"===d.dataTypes[0]||x||B)return g=d.jsonpCallback=f.isFunction(d.jsonpCallback)?d.jsonpCallback():d.jsonpCallback,n=b[g],x?d.url=s.replace(Ua,"$1"+g):B?d.data=m.replace(Ua,"$1"+g):t&&(d.url+=(Jd.test(s)?"&":"?")+d.jsonp+"="+g),d.converters["script json"]=function(){
return r||f.error(g+" was not called"),r[0]
},d.dataTypes[0]="json",b[g]=function(){
r=arguments
},l.always(function(){
b[g]=
n;
d[g]&&(d.jsonpCallback=e.jsonpCallback,pc.push(g));
r&&f.isFunction(n)&&n(r[0]);
r=n=c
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
C.head||C.getElementsByTagName("head")[0]||C.documentElement;
return{
send:function(e,l){
d=C.createElement("script");
d.async="async";
b.scriptCharset&&(d.charset=b.scriptCharset);
d.src=b.url;
d.onload=d.onreadystatechange=function(b,e){
if(e||!d.readyState||/loaded|complete/.test(d.readyState))d.onload=d.onreadystatechange=null,f&&d.parentNode&&f.removeChild(d),d=c,e||l(200,"success")
};
f.insertBefore(d,f.firstChild)
},abort:function(){
d&&d.onload(0,1)
}
}
}
});
var qa,tb=b.ActiveXObject?function(){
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
var ub=f.ajaxSettings.xhr();
f.extend(f.support,{
ajax:!!ub,cors:!!ub&&"withCredentials"in ub
});
f.support.ajax&&f.ajaxTransport(function(d){
if(!d.crossDomain||f.support.cors){
var e;
return{
send:function(l,g){
var n,r,m=d.xhr();
d.username?m.open(d.type,d.url,d.async,d.username,d.password):m.open(d.type,d.url,d.async);
if(d.xhrFields)for(r in d.xhrFields)m[r]=
d.xhrFields[r];
d.mimeType&&m.overrideMimeType&&m.overrideMimeType(d.mimeType);
!d.crossDomain&&!l["X-Requested-With"]&&(l["X-Requested-With"]="XMLHttpRequest");
try{
for(r in l)m.setRequestHeader(r,l[r])
}catch(s){

}m.send(d.hasContent&&d.data||null);
e=function(b,l){
var r,p,s,t,x;
try{
if(e&&(l||4===m.readyState))if(e=c,n&&(m.onreadystatechange=f.noop,tb&&delete qa[n]),l)4!==m.readyState&&m.abort();
else{
r=m.status;
s=m.getAllResponseHeaders();
t={

};
(x=m.responseXML)&&x.documentElement&&(t.xml=x);
try{
t.text=
m.responseText
}catch(B){

}try{
p=m.statusText
}catch(u){
p=""
}!r&&d.isLocal&&!d.crossDomain?r=t.text?200:404:1223===r&&(r=204)
}
}catch(A){
l||g(-1,A)
}t&&g(r,p,t,s)
};
d.async?4===m.readyState?setTimeout(e,0):(n=++Ld,tb&&(qa||(qa={

},f(b).unload(tb)),qa[n]=e),m.onreadystatechange=e):e()
},abort:function(){
e&&e(0,1)
}
}
}
});
var za,Va,Md=/^(?:toggle|show|hide)$/,Nd=RegExp("^(?:([-+])=|)("+Da+")([a-z%]*)$","i"),Od=/queueHooks$/,Aa=[function(b,c,d){
var e,l,g,n,r,m,s=this,t=b.style,x={

},B=[],u=b.nodeType&&M(b);
d.queue||
(r=f._queueHooks(b,"fx"),null==r.unqueued&&(r.unqueued=0,m=r.empty.fire,r.empty.fire=function(){
r.unqueued||m()
}),r.unqueued++,s.always(function(){
s.always(function(){
r.unqueued--;
f.queue(b,"fx").length||r.empty.fire()
})
}));
1===b.nodeType&&("height"in c||"width"in c)&&(d.overflow=[t.overflow,t.overflowX,t.overflowY],"inline"===f.css(b,"display")&&"none"===f.css(b,"float")&&(!f.support.inlineBlockNeedsLayout||"inline"===O(b.nodeName)?t.display="inline-block":t.zoom=1));
d.overflow&&(t.overflow="hidden",
f.support.shrinkWrapBlocks||s.done(function(){
t.overflow=d.overflow[0];
t.overflowX=d.overflow[1];
t.overflowY=d.overflow[2]
}));
for(e in c)l=c[e],Md.exec(l)&&(delete c[e],l!==(u?"hide":"show")&&B.push(e));
if(l=B.length){
g=f._data(b,"fxshow")||f._data(b,"fxshow",{

});
u?f(b).show():s.done(function(){
f(b).hide()
});
s.done(function(){
var c;
f.removeData(b,"fxshow",!0);
for(c in x)f.style(b,c,x[c])
});
for(e=0;
e<l;
e++)c=B[e],n=s.createTween(c,u?g[c]:0),x[c]=g[c]||f.style(b,c),c in g||(g[c]=n.start,u&&(n.end=n.start,
n.start="width"===c||"height"===c?1:0))
}
}],sa={
"*":[function(b,c){
var d,e,l=this.createTween(b,c),g=Nd.exec(c),n=l.cur(),r=+n||0,m=1,s=20;
if(g){
d=+g[2];
e=g[3]||(f.cssNumber[b]?"":"px");
if("px"!==e&&r){
r=f.css(l.elem,b,!0)||d||1;
do m=m||".5",r/=m,f.style(l.elem,b,r+e);
while(m!==(m=l.cur()/n)&&1!==m&&--s)
}l.unit=e;
l.start=r;
l.end=g[1]?r+(g[1]+1)*d:d
}return l
}]
};
f.Animation=f.extend(Ab,{
tweener:function(b,c){
f.isFunction(b)?(c=b,b=["*"]):b=b.split(" ");
for(var d,e=0,l=b.length;
e<l;
e++)d=b[e],sa[d]=sa[d]||
[],sa[d].unshift(c)
},prefilter:function(b,c){
c?Aa.unshift(b):Aa.push(b)
}
});
f.Tween=R;
R.prototype={
constructor:R,init:function(b,c,d,e,l,g){
this.elem=b;
this.prop=d;
this.easing=l||"swing";
this.options=c;
this.start=this.now=this.cur();
this.end=e;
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
f.fn[c]=function(e,l,g){
return null==e||"boolean"==typeof e||!b&&f.isFunction(e)&&f.isFunction(l)?d.apply(this,arguments):this.animate(Ba(c,!0),e,l,g)
}
});
f.fn.extend({
fadeTo:function(b,c,d,f){
return this.filter(M).css("opacity",
0).show().end().animate({
opacity:c
},b,d,f)
},animate:function(b,c,d,e){
var l=f.isEmptyObject(b),g=f.speed(c,d,e);
c=function(){
var c=Ab(this,f.extend({

},b),g);
l&&c.stop(!0)
};
return l||!1===g.queue?this.each(c):this.queue(g.queue,c)
},stop:function(b,d,e){
var l=function(b){
var c=b.stop;
delete b.stop;
c(e)
};
return"string"!=typeof b&&(e=d,d=b,b=c),d&&!1!==b&&this.queue(b||"fx",[]),this.each(function(){
var c=!0,d=null!=b&&b+"queueHooks",j=f.timers,g=f._data(this);
if(d)g[d]&&g[d].stop&&l(g[d]);
else for(d in g)g[d]&&
g[d].stop&&Od.test(d)&&l(g[d]);
for(d=j.length;
d--;
)j[d].elem===this&&(null==b||j[d].queue===b)&&(j[d].anim.stop(e),c=!1,j.splice(d,1));
(c||!e)&&f.dequeue(this,b)
})
}
});
f.each({
slideDown:Ba("show"),slideUp:Ba("hide"),slideToggle:Ba("toggle"),fadeIn:{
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
b()&&f.timers.push(b)&&!Va&&(Va=setInterval(f.fx.tick,f.fx.interval))
};
f.fx.interval=13;
f.fx.stop=function(){
clearInterval(Va);
Va=null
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
var d,e,l,g,n,r,m,s={
top:0,left:0
},t=this[0],x=t&&t.ownerDocument;
if(x)return(e=x.body)===t?f.offset.bodyOffset(t):(d=x.documentElement,f.contains(d,t)?("undefined"!=typeof t.getBoundingClientRect&&(s=t.getBoundingClientRect()),l=Bb(x),g=d.clientTop||e.clientTop||0,n=d.clientLeft||e.clientLeft||0,r=l.pageYOffset||d.scrollTop,m=l.pageXOffset||d.scrollLeft,{
top:s.top+r-g,left:s.left+m-n
}):s)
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
var l=f(b),g=l.offset(),n=f.css(b,"top"),r=f.css(b,"left"),m={

},s={

},t,x;
("absolute"===e||"fixed"===e)&&-1<f.inArray("auto",[n,r])?(s=l.position(),t=s.top,x=s.left):(t=parseFloat(n)||0,x=parseFloat(r)||0);
f.isFunction(c)&&(c=c.call(b,d,g));
null!=
c.top&&(m.top=c.top-g.top+t);
null!=c.left&&(m.left=c.left-g.left+x);
"using"in c?c.using.call(b,m):l.css(m)
}
};
f.fn.extend({
position:function(){
if(this[0]){
var b=this[0],c=this.offsetParent(),d=this.offset(),e=qc.test(c[0].nodeName)?{
top:0,left:0
}:c.offset();
return d.top-=parseFloat(f.css(b,"marginTop"))||0,d.left-=parseFloat(f.css(b,"marginLeft"))||0,e.top+=parseFloat(f.css(c[0],"borderTopWidth"))||0,e.left+=parseFloat(f.css(c[0],"borderLeftWidth"))||0,{
top:d.top-e.top,left:d.left-e.left
}
}
},offsetParent:function(){
return this.map(function(){
for(var b=
this.offsetParent||C.body;
b&&!qc.test(b.nodeName)&&"static"===f.css(b,"position");
)b=b.offsetParent;
return b||C.body
})
}
});
f.each({
scrollLeft:"pageXOffset",scrollTop:"pageYOffset"
},function(b,d){
var e=/Y/.test(d);
f.fn[b]=function(l){
return f.access(this,function(b,l,g){
var n=Bb(b);
if(g===c)return n?d in n?n[d]:n.document.documentElement[l]:b[l];
n?n.scrollTo(e?f(n).scrollLeft():g,e?g:f(n).scrollTop()):b[l]=g
},b,l,arguments.length,null)
}
});
f.each({
Height:"height",Width:"width"
},function(b,d){
f.each({
padding:"inner"+
b,content:d,"":"outer"+b
},function(e,l){
f.fn[l]=function(l,g){
var n=arguments.length&&(e||"boolean"!=typeof l),r=e||(!0===l||!0===g?"margin":"border");
return f.access(this,function(d,e,l){
var j;
return f.isWindow(d)?d.document.documentElement["client"+b]:9===d.nodeType?(j=d.documentElement,Math.max(d.body["scroll"+b],j["scroll"+b],d.body["offset"+b],j["offset"+b],j["client"+b])):l===c?f.css(d,e,l,r):f.style(d,e,l,r)
},d,n?l:c,n,null)
}
})
});
b.jQuery=b.$=f;
"function"==typeof define&&define.amd&&define.amd.jQuery&&
define("jquery",[],function(){
return f
})
})(window);

var portraitMode=!1,mobilePortraitWidth=600,mobilePortraitHeight=800,mobileLandscapeWidth=800,mobileLandscapeHeight=600,mobileWidth=portraitMode?mobilePortraitWidth:mobileLandscapeWidth,mobileHeight=portraitMode?mobilePortraitHeight:mobileLandscapeHeight,desktopWidth=800,desktopHeight=600,w,h,multiplier,destW,destH,dynamicClickableEntityDivs={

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
}var minHeight=99999999;

function sizeHandler(){
if($("#game")){
w=window.innerWidth;
h=window.innerHeight;
ig.ua.mobile?(multiplier=Math.min(h/mobileHeight,w/mobileWidth),destW=mobileWidth*multiplier,destH=mobileHeight*multiplier):(multiplier=Math.min(h/desktopHeight,w/desktopWidth),destW=desktopWidth*multiplier,destH=desktopHeight*multiplier);
widthRatio=window.innerWidth/mobileWidth;
heightRatio=window.innerHeight/mobileHeight;
adjustLayers();
window.scrollTo(0,1);
ig.ua.mobile||$("#tempdiv").hide();
for(var b=navigator.userAgent.split(" "),
c=null,d=0;
d<b.length;
d++)"Version/"==b[d].substr(0,8)&&(c=b[d]);
b=window.chrome;
-1<navigator.userAgent.indexOf("Chrome")&&null==c?ig.ua.mobile&&null!==b&&void 0!==b&&$(window)&&(c=document.getElementById("scrollDown"),c.src="media/graphics/orientate/scroll_down.png",c.style.height="40%",c.style.width="20%",c.style.backgroundColor="rgba(11,156,49,0.4)",0==window.orientation&&$("#scrollDown").hide(),90==Math.abs(window.orientation)&&(c=document.body.offsetHeight,c<minHeight&&(minHeight=c),c=portraitMode?
document.getElementById("orientate"):document.getElementById("game"),b=document.getElementById("tempdiv"),c=c.clientHeight+b.clientHeight,console.log(c+","+minHeight),c>minHeight?$("#scrollDown").hide():$("#scrollDown").show()),$(window).on("orientationchange",function(){
0==window.orientation&&$("#scrollDown").hide();
Math.abs(window.orientation);
$("#scrollDown").show();
0==window.orientation&&$("#scrollDown").hide()
}),window.addEventListener("resize",function(){
0==window.orientation&&$("#scrollDown").hide();

if(90==Math.abs(window.orientation)){
var b=portraitMode?document.getElementById("orientate"):document.getElementById("game"),c=document.getElementById("tempdiv");
b.clientHeight+c.clientHeight>minHeight?$("#scrollDown").hide():$("#scrollDown").show()
}
})):($("#scrollDown").hide(),$("#tempdiv").hide())
}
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
g++)if(e=c[g].e,c[g].m.length&&"object"===typeof c[g].m)for(var u=0,y=c[g].m.length;
u<y;
u++)if(d=c[g].m[u],""!==b.canPlayType(d)){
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
}catch(s){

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
}var u=function(){
this._volume=1;
this._muted=!1;
this.usingWebAudio=d;
this.noAudio=e;
this._howls=[]
};
u.prototype={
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
var y=new u,u=null;
if(!e)var u=new Audio,s={
mp3:!!u.canPlayType("audio/mpeg;
").replace(/^no$/,""),opus:!!u.canPlayType('audio/ogg;
 codecs="opus"').replace(/^no$/,""),ogg:!!u.canPlayType('audio/ogg;
 codecs="vorbis"').replace(/^no$/,""),wav:!!u.canPlayType('audio/wav;
 codecs="1"').replace(/^no$/,""),m4a:!!(u.canPlayType("audio/x-m4a;
")||u.canPlayType("audio/aac;
")).replace(/^no$/,
""),mp4:!!(u.canPlayType("audio/x-mp4;
")||u.canPlayType("audio/aac;
")).replace(/^no$/,""),weba:!!u.canPlayType('audio/webm;
 codecs="vorbis"').replace(/^no$/,"")
};
var x=function(b){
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
y._howls.push(this);
this.load()
};
x.prototype={
load:function(){
var d=this,g=null;
if(!e){
for(var r=0;
r<d._urls.length;
r++){
var m,x;
if(d._format)m=d._format;
else if(x=d._urls[r].toLowerCase().split("?")[0],m=
(m=x.match(/.+\.([^?]+)(\?|$)/))&&2<=m.length?m:x.match(/data\:audio\/([^?]+);
/))m=m[1];
else{
d.on("loaderror");
return
}if(s[m]){
g=d._urls[r];
break
}
}if(g){
d._src=g;
if(d._webAudio){
var u=g;
if(u in b)d._duration=b[u].duration,t(d);
else{
var H=new XMLHttpRequest;
H.open("GET",u,!0);
H.responseType="arraybuffer";
H.onload=function(){
c.decodeAudioData(H.response,function(c){
c&&(b[u]=c,t(d,c))
},function(){
d.on("loaderror")
})
};
H.onerror=function(){
d._webAudio&&(d._buffer=!0,d._webAudio=!1,d._audioNode=[],delete d._gainNode,
d.load())
};
try{
H.send()
}catch(Wa){
H.onerror()
}
}
}else{
var E=new Audio;
d._audioNode.push(E);
E.src=g;
E._pos=0;
E.preload="auto";
E.volume=y._muted?0:d._volume*y.volume();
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
var s=0<m._pos?m._pos:g._sprite[d][0]/1E3,t=g._sprite[d][1]/1E3-m._pos,x=!(!g._loop&&!g._sprite[d][2]),u="string"===typeof e?e:
Math.round(Date.now()*Math.random())+"",E,O={
id:u,sprite:d,loop:x
};
E=setTimeout(function(){
!g._webAudio&&x&&g.stop(O.id,O.timer).play(d,O.id);
g._webAudio&&!x&&(g._nodeById(O.id).paused=!0,g._nodeById(O.id)._pos=0);
!g._webAudio&&!x&&g.stop(O.id,O.timer);
g.on("end",u)
},1E3*t);
g._onendTimer.push(E);
O.timer=g._onendTimer[g._onendTimer.length-1];
if(g._webAudio){
E=g._sprite[d][0]/1E3;
var L=g._sprite[d][1]/1E3;
m.id=u;
m.paused=!1;
E=[x,E,L];
L=g._nodeById(u);
L.bufferSource=c.createBufferSource();
L.bufferSource.buffer=
b[g._src];
L.bufferSource.connect(L.panner);
L.bufferSource.loop=E[0];
E[0]&&(L.bufferSource.loopStart=E[1],L.bufferSource.loopEnd=E[1]+E[2]);
L.bufferSource.playbackRate.value=g._rate;
g._playStart=c.currentTime;
m.gain.value=g._volume;
"undefined"===typeof m.bufferSource.start?m.bufferSource.noteGrainOn(0,s,t):m.bufferSource.start(0,s,t)
}else if(4===m.readyState)m.id=u,m.currentTime=s,m.muted=y._muted,m.volume=g._volume*y.volume(),setTimeout(function(){
m.play()
},0);
else{
g._clearEndTimer(E);
var ya=d,ma=
e,ra=function(){
g.play(ya,ma);
m.removeEventListener("canplaythrough",ra,!1)
};
m.addEventListener("canplaythrough",ra,!1);
return g
}g.on("play");
"function"===typeof e&&e(u);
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
b*y.volume());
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
var m=this,s=Math.abs(b-c),t=b>c?"down":"up",s=s/0.01,x=d/s;
if(!m._loaded)return m.on("load",function(){
m.fade(b,c,d,e,g)
}),m;
m.volume(b,g);
for(var u=1;
u<=s;
u++)(function(){
var b=Math.round(1E3*(m._volume+("up"===t?0.01:-0.01)*u))/1E3;
setTimeout(function(){
m.volume(b,g);
b===c&&e&&e()
},x*u)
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
c=y._howls.indexOf(this);
null!==c&&0<=c&&y._howls.splice(c,1);
delete b[this._src]
}
};
if(d)var t=function(b,c){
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
Howler:y,Howl:x
}
});
"undefined"!==typeof exports&&(exports.Howler=y,exports.Howl=x);
window.Howler=y;
window.Howl=x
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
var u=m.getContext("2d");
ig.System.SCALE.CRISP(m,u);
var y=ig.getVendorAttribute(u,"backingStorePixelRatio")||1;
ig.normalizeVendorAttribute(u,"getImageDataHD");
var J=b.width/y,H=b.height/y;
m.width=Math.ceil(J);
m.height=Math.ceil(H);
u.drawImage(b,
0,0,J,H);
return 1===y?u.getImageData(c,d,e,g):u.getImageDataHD(c,d,e,g)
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
var m=!1,u=/xyz/.test(function(){
xyz
})?/\bparent\b/:
/.*/;
b.ig.Class=function(){

};
var y=function(b){
var c=this.prototype,d={

},e;
for(e in b)"function"==typeof b[e]&&"function"==typeof c[e]&&u.test(b[e])?(d[e]=c[e],c[e]=function(b,c){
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
for(var n in c)g[n]="function"==typeof c[n]&&"function"==typeof e[n]&&u.test(c[n])?function(b,c){
return function(){
var d=this.parent;
this.parent=e[b];
var g=c.apply(this,arguments);
this.parent=d;
return g
}
}(n,c[n]):c[n];
d.prototype=g;
d.constructor=d;
d.extend=b.ig.Class.extend;
d.inject=y;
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
for(var m=g.getContext("2d"),u=m.getImageData(0,0,c,d),y=0;
y<d;
y++)for(var s=0;
s<c;
s++){
var x=4*(Math.floor(y/b)*this.width+Math.floor(s/b)),t=4*(y*c+s);
u.data[t]=e.data[x];
u.data[t+1]=e.data[x+1];
u.data[t+2]=e.data[x+2];
u.data[t+3]=e.data[x+3]
}m.putImageData(u,0,0);
this.data=
g
},draw:function(b,c,d,e,g,m){
if(this.loaded){
var u=ig.system.scale;
g=(g?g:this.width)*u;
m=(m?m:this.height)*u;
ig.system.context.drawImage(this.data,d?d*u:0,e?e*u:0,g,m,ig.system.getDrawPos(b),ig.system.getDrawPos(c),g,m);
ig.Image.drawCount++
}
},drawTile:function(b,c,d,e,g,m,u){
g=g?g:e;
if(this.loaded&&!(e>this.width||g>this.height)){
var y=ig.system.scale,s=Math.floor(e*y),x=Math.floor(g*y),t=m?-1:1,l=u?-1:1;
if(m||u)ig.system.context.save(),ig.system.context.scale(t,l);
ig.system.context.drawImage(this.data,
Math.floor(d*e)%this.width*y,Math.floor(d*e/this.width)*g*y,s,x,ig.system.getDrawPos(b)*t-(m?s:0),ig.system.getDrawPos(c)*l-(u?x:0),s,x);
(m||u)&&ig.system.context.restore();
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
d&&(m.addEventListener("canplaythrough",function y(c){
m.removeEventListener("canplaythrough",y,!1);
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
},jukebox:null,pausePosition:null,globalMute:!1,forceMuted:!1,muted:!1,bgmStarted:!1,bgmPlaying:!1,soundPlaying:!1,currentSoundPlaying:null,soundBuffer:[],voSoundLoaded:[],sfxSoundLoaded:[],SOUNDID:{

},voSoundsToLoad:[],sfxSoundsToLoad:[{
name:"staticSound",path:"media/audio/play/static"
},{
name:"openingSound",path:"media/audio/opening/opening"
},{
name:"kittyopeningSound",path:"media/audio/opening/kittyopening"
},
{
name:"spin",path:"media/audio/spin"
},{
name:"pizza",path:"media/audio/pizza"
},{
name:"air",path:"media/audio/air"
},{
name:"win",path:"media/audio/win"
},{
name:"score",path:"media/audio/score"
},{
name:"engine",path:"media/audio/engine"
},{
name:"click",path:"media/audio/click"
},{
name:"crash",path:"media/audio/crash"
}],debug:!1,init:function(){
ig.ua.mobile?(this.initSfx(),this.setupJukebox()):(this.initSfx(),this.setupDesktopMusic());
this.setupWindowHandler()
},allVoSoundLoaded:function(){
if(this.voSoundLoaded.length>=
this.voSoundsToLoad.length){
this.debug&&console.log("Vo ready");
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
ig.ua.mobile?
this.pausePosition=this.jukebox.player.pause():ig.music.pause();
this.bgmPlaying=!1
},playBackgroundMusic:function(){
this.bgmPlaying||(this.bgmStarted=!0,ig.ua.mobile?this.pausePosition?this.jukebox.player.resume(this.pausePosition):this.jukebox.player.play(this.jukebox.player.settings.spritemap.music.start,!0):ig.music.play(),this._unMuteBackgroundMusic(),this.bgmPlaying=!0)
},playSound:function(b){
if((b=this[b])&&(!this.forceMuted||!this.muted)&&!b.isPlaying)this.soundBuffer.push(b),b.play()
},stopAllAndPlaySound:function(b){
this.stopAllSounds();

this.playSound(b)
},stopAllSounds:function(){
for(index=0;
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
this.debug&&console.log("Sounds can play")
},_muteBackgroundMusic:function(){
ig.ua.mobile?(this.stopBackgroundMusic(),this.jukebox.player.setVolume(0)):ig.music.volume=0;
this.debug&&console.log("BGM muted")
},_unMuteBackgroundMusic:function(){
this.bgmStarted&&(ig.ua.mobile?(this.pausePosition?this.jukebox.player.resume(this.pausePosition):this.jukebox.player.play(this.jukebox.player.settings.spritemap.music.start,!0),this.jukebox.player.setVolume(1)):ig.music.volume=1,this.debug&&
console.log("BGM can play"))
},focusBlurMute:function(){
this.forceMuted||this.mute()
},focusBlurUnmute:function(){
this.forceMuted||this.unmute()
},setForceMuted:function(b){
this.forceMuted=b
},mute:function(){
this.muted||(this._muteSounds(),this._muteBackgroundMusic(),this.muted=!0)
},unmute:function(){
this.muted&&(this._unMuteSounds(),this._unMuteBackgroundMusic(),this.muted=!1)
},setupWindowHandler:function(){
"true"===getQueryVariable("webview")?($(window).focus(function(){
ig.ua.mobile&&ig.game&&ig.game.resumeGame();

ig.soundHandler&&ig.soundHandler.focusBlurUnmute()
}),$(window).blur(function(){
ig.soundHandler&&ig.soundHandler.focusBlurMute()
})):(window.onfocus=function(){
ig.ua.mobile&&ig.game&&ig.game.resumeGame();
ig.soundHandler&&ig.soundHandler.focusBlurUnmute()
},window.onblur=function(){
ig.soundHandler&&ig.soundHandler.focusBlurMute()
})
},initSfx:function(){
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
this.addSound(this.voSoundsToLoad[index].name,this.voSoundsToLoad[index].path,b)
}
},setupDesktopMusic:function(){
ig.music.add("media/audio/zeroCollision.*","background")
},setupJukebox:function(){
ig.ua.mobile&&(this.jukebox=new ig.Jukebox,this.pausePosition=
this.jukebox.player.settings.spritemap.music.start)
},forceLoopBGM:function(){
this.bgmStarted&&this.bgmPlaying&&!this.muted&&!this.forceMuted&&this.jukebox&&this.jukebox.player&&(0<=this.jukebox.player.getCurrentTime()?this.jukebox.player.settings.spritemap.music&&this.jukebox.player.settings.spritemap.music.loop?this.jukebox.player.getCurrentTime()>this.jukebox.player.settings.spritemap.music.end&&this.jukebox.player.resume(this.jukebox.player.settings.spritemap.music.start):this.jukebox.player.isPlaying&&
this.jukebox.player.isPlaying.loop?this.jukebox.player.getCurrentTime()>this.jukebox.player.isPlaying.end&&this.jukebox.player.resume(this.jukebox.player.isPlaying.start):this.jukebox.player.backgroundMusic&&this.jukebox.player.backgroundMusic.loop&&this.jukebox.player.getCurrentTime()>this.jukebox.player.backgroundMusic.end&&this.jukebox.player.resume(this.jukebox.player.backgroundMusic.start):this.pausePosition?this.jukebox.player.setCurrentTime(this.pausePosition):this.jukebox.player.setCurrentTime(this.jukebox.player.settings.spritemap.music.start))
}
})
});

function getHiddenProp(){
var b=["webkit","moz","ms","o"];
if("hidden"in document)return"hidden";
for(var c=0;
c<b.length;
c++)if(b[c]+"Hidden"in document)return b[c]+"Hidden";
return null
}function isHidden(){
var b=getHiddenProp();
return!b?!1:document[b]
}var visProp=getHiddenProp();
if(visProp){
var evtname=visProp.replace(/[H|h]idden/,"")+"visibilitychange";
document.addEventListener(evtname,visChange)
}window.addEventListener("pagehide",function(){
ig.soundHandler&&ig.soundHandler.focusBlurMute()
},!1);

window.addEventListener("pageshow",function(){
ig.ua.mobile&&ig.game&&ig.game.resumeGame();
ig.soundHandler&&ig.soundHandler.focusBlurUnmute()
},!1);
function visChange(){
isHidden()?ig.soundHandler&&ig.soundHandler.focusBlurMute():(ig.ua.mobile&&ig.game&&ig.game.resumeGame(),ig.soundHandler&&ig.soundHandler.focusBlurUnmute())
}ig.baked=!0;

ig.module("impact.impact").requires("dom.ready","impact.loader","impact.system","impact.input","impact.sound","impact.sound-handler").defines(function(){
ig.main=function(b,c,d,e,g,m,u){
ig.system=new ig.System(b,d,e,g,m||1);
ig.input=new ig.Input;
ig.soundManager=new ig.SoundManager;
ig.music=new ig.Music;
ig.ready=!0;
ig.soundHandler=new ig.SoundHandler;
(new (u||ig.Loader)(c,ig.resources)).load()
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
},trace:function(b,c,g,m,u,y){
var s={
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:b,y:c
},tile:{
x:0,y:0
}
},x=Math.ceil(Math.max(Math.abs(g),Math.abs(m))/this.tilesize);
if(1<x)for(var t=g/x,l=m/x,n=0;
n<x&&(t||l)&&!(this._traceStep(s,
b,c,t,l,u,y,g,m,n),b=s.pos.x,c=s.pos.y,s.collision.x&&(g=t=0),s.collision.y&&(m=l=0),s.collision.slope);
n++);
else this._traceStep(s,b,c,g,m,u,y,g,m,0);
return s
},_traceStep:function(b,c,g,m,u,y,s,x,t,l){
b.pos.x+=m;
b.pos.y+=u;
var n=0;
if(m){
var r=0<m?y:0,B=0>m?this.tilesize:0,n=Math.max(Math.floor(g/this.tilesize),0),M=Math.min(Math.ceil((g+s)/this.tilesize),this.height);
m=Math.floor((b.pos.x+r)/this.tilesize);
var J=Math.floor((c+r)/this.tilesize);
if(0<l||m==J||0>J||J>=this.width)J=-1;
if(0<=m&&m<this.width)for(var H=
n;
H<M&&!(-1!=J&&(n=this.data[H][J],1<n&&n<=this.lastSlope&&this._checkTileDef(b,n,c,g,x,t,y,s,J,H)));
H++)if(n=this.data[H][m],1==n||n>this.lastSlope||1<n&&this._checkTileDef(b,n,c,g,x,t,y,s,m,H)){
if(1<n&&n<=this.lastSlope&&b.collision.slope)break;
b.collision.x=!0;
b.tile.x=n;
c=b.pos.x=m*this.tilesize-r+B;
x=0;
break
}
}if(u){
r=0<u?s:0;
u=0>u?this.tilesize:0;
n=Math.max(Math.floor(b.pos.x/this.tilesize),0);
B=Math.min(Math.ceil((b.pos.x+y)/this.tilesize),this.width);
H=Math.floor((b.pos.y+r)/this.tilesize);

M=Math.floor((g+r)/this.tilesize);
if(0<l||H==M||0>M||M>=this.height)M=-1;
if(0<=H&&H<this.height)for(m=n;
m<B&&!(-1!=M&&(n=this.data[M][m],1<n&&n<=this.lastSlope&&this._checkTileDef(b,n,c,g,x,t,y,s,m,M)));
m++)if(n=this.data[H][m],1==n||n>this.lastSlope||1<n&&this._checkTileDef(b,n,c,g,x,t,y,s,m,H)){
if(1<n&&n<=this.lastSlope&&b.collision.slope)break;
b.collision.y=!0;
b.tile.y=n;
b.pos.y=H*this.tilesize-r+u;
break
}
}
},_checkTileDef:function(b,c,g,m,u,y,s,x,t,l){
var n=this.tiledef[c];
if(!n)return!1;
c=(n[2]-
n[0])*this.tilesize;
var r=(n[3]-n[1])*this.tilesize,B=n[4];
s=g+u+(0>r?s:0)-(t+n[0])*this.tilesize;
x=m+y+(0<c?x:0)-(l+n[1])*this.tilesize;
if(0<c*x-r*s){
if(0>u*-r+y*c)return B;
t=Math.sqrt(c*c+r*r);
l=r/t;
t=-c/t;
var M=s*l+x*t,n=l*M,M=t*M;
if(n*n+M*M>=u*u+y*y)return B||0.5>c*(x-y)-r*(s-u);
b.pos.x=g+u-n;
b.pos.y=m+y-M;
b.collision.slope={
x:c,y:r,nx:l,ny:t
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
var g=d/this.tilesize/ig.system.scale+1,m=e/this.tilesize/ig.system.scale+1,u=b*this.chunkSize/ig.system.scale%this.tilesize,y=c*this.chunkSize/ig.system.scale%this.tilesize;
b=Math.floor(b*this.chunkSize/this.tilesize/ig.system.scale);
c=Math.floor(c*this.chunkSize/this.tilesize/ig.system.scale);
var s=ig.$new("canvas");
s.width=d;
s.height=e;
d=ig.system.context;
ig.system.context=s.getContext("2d");
for(e=0;
e<g;
e++)for(var x=0;
x<m;
x++)if(e+b<this.width&&x+c<this.height){
var t=this.data[x+c][e+b];

t&&this.tiles.drawTile(e*this.tilesize-u,x*this.tilesize-y,t-1,this.tilesize)
}ig.system.context=d;
return s
},draw:function(){
this.tiles.loaded&&this.enabled&&(this.preRender?this.drawPreRendered():this.drawTiled())
},drawPreRendered:function(){
this.preRenderedChunks||this.preRenderMapToChunks();
var b=ig.system.getDrawPos(this.scroll.x),c=ig.system.getDrawPos(this.scroll.y);
this.repeat&&(b%=this.width*this.tilesize*ig.system.scale,c%=this.height*this.tilesize*ig.system.scale);
var d=Math.max(Math.floor(b/
this.chunkSize),0),e=Math.max(Math.floor(c/this.chunkSize),0),g=Math.ceil((b+ig.system.realWidth)/this.chunkSize),m=Math.ceil((c+ig.system.realHeight)/this.chunkSize),u=this.preRenderedChunks[0].length,y=this.preRenderedChunks.length;
this.repeat||(g=Math.min(g,u),m=Math.min(m,y));
for(var s=0;
e<m;
e++){
for(var x=0,t=d;
t<g;
t++){
var l=this.preRenderedChunks[e%y][t%u],n=-b+t*this.chunkSize-x,r=-c+e*this.chunkSize-s;
ig.system.context.drawImage(l,n,r);
ig.Image.drawCount++;
this.debugChunks&&(ig.system.context.strokeStyle=
"#f0f",ig.system.context.strokeRect(n,r,this.chunkSize,this.chunkSize));
this.repeat&&l.width<this.chunkSize&&n+l.width<ig.system.realWidth&&(x=this.chunkSize-l.width,g++)
}this.repeat&&l.height<this.chunkSize&&r+l.height<ig.system.realHeight&&(s=this.chunkSize-l.height,m++)
}
},drawTiled:function(){
for(var b=0,c=null,d=(this.scroll.x/this.tilesize).toInt(),e=(this.scroll.y/this.tilesize).toInt(),g=this.scroll.x%this.tilesize,m=this.scroll.y%this.tilesize,u=-g-this.tilesize,g=ig.system.width+this.tilesize-
g,y=ig.system.height+this.tilesize-m,s=-1,m=-m-this.tilesize;
m<y;
s++,m+=this.tilesize){
var x=s+e;
if(x>=this.height||0>x){
if(!this.repeat)continue;
x=0<x?x%this.height:(x+1)%this.height+this.height-1
}for(var t=-1,l=u;
l<g;
t++,l+=this.tilesize){
b=t+d;
if(b>=this.width||0>b){
if(!this.repeat)continue;
b=0<b?b%this.width:(b+1)%this.width+this.width-1
}if(b=this.data[x][b])(c=this.anims[b-1])?c.draw(l,m):this.tiles.drawTile(l,m,b-1,this.tilesize)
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
this.updateEntities();
this.checkEntities();
for(var b=0;
b<this._deferredKill.length;
b++)this.entities.erase(this._deferredKill[b]);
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

},g=Math.floor(d.pos.y/this.cellSize),m=Math.floor((d.pos.x+d.size.x)/this.cellSize)+1,u=Math.floor((d.pos.y+d.size.y)/this.cellSize)+1,y=Math.floor(d.pos.x/this.cellSize);
y<m;
y++)for(var s=g;
s<u;
s++)if(b[y])if(b[y][s]){
for(var x=b[y][s],t=0;
t<x.length;
t++)d.touches(x[t])&&!e[x[t].id]&&(e[x[t].id]=!0,ig.Entity.checkPair(d,x[t]));
x.push(d)
}else b[y][s]=[d];
else b[y]={

},b[y][s]=[d]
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
m=g.getContext("2d"),u=c.tiles.width*e,y=c.tiles.height*e,s=u/c.tilesize;
m.drawImage(c.tiles.data,0,0,u,y,0,0,s,y/c.tilesize);
m=ig.$new("canvas");
m.width=c.width*e;
m.height=c.height*e;
var x=m.getContext("2d");
ig.game.clearColor&&(x.fillStyle=ig.game.clearColor,x.fillRect(0,0,u,y));
for(y=u=0;
y<c.width;
y++)for(var t=0;
t<c.height;
t++)(u=c.data[t][y])&&x.drawImage(g,Math.floor((u-1)*e%s),Math.floor((u-1)*e/s)*e,e,e,y*e,t*e,e,e);
g=ig.$new("div");
g.className="ig_debug_map_container";
g.style.width=c.width*
e+"px";
g.style.height=c.height*e+"px";
s=ig.$new("div");
s.className="ig_debug_map_screen";
s.style.width=ig.system.width/c.tilesize*e-2+"px";
s.style.height=ig.system.height/c.tilesize*e-2+"px";
this.mapScreens[d]=s;
g.appendChild(m);
g.appendChild(s);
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
splashDesktop:new ig.Image("media/graphics/sprites/beach2.png"),animSheet:new ig.AnimationSheet("media/graphics/sprites/carcrashes.png",59,79),car:new ig.Image("media/graphics/sprites/carcrashes.png"),targetRad:!1,tweenRad:0,radTween:!1,currentRad:0,rad:{
small:180,big:117
},center:{
xL:223,y:262,xR:506,x:300
},size:{
x:59,y:79
},where:0,spin:0,left:!1,rotate:!0,trail:!1,
ang:180,speed:0.5,speedAlt:0,spd:10,rot:90,s:{
x:[],y:[]
},b:{
x:[],y:[]
},n:{
r:[],x:[],y:[],rotate:[]
},init:function(b,c){
this.parent(b,c);
this.gameScore={
tweened:!1,tx:"0",offset:5,x:400,y:315,sc:86,targetSc:86,word:"rgba(255, 255, 255, 1)",shadow:"rgba(0, 0, 0, 0.5)"
};
this.play={
im:this.car,x:395,y:529,rot:0,sc:1
};
var d=ig.system.context;
this.texter={

};
this.texter.text=d.font;
this.texter.fill=d.fillStyle;
for(d=0;
1160>d;
d++)this.genPath();
this.where=this.n.x.length-50;
ig.ua.mobile&&_SETTINGS.Ad.Mobile.Preroll.Enabled&&
MobileAdInGamePreroll.Initialize()
},genPath:function(){
this.mover();
this.s.x.push(Math.floor(this.center.x+Math.cos(this.ang)*this.rad.small+this.size.x/2));
this.s.y.push(Math.floor(this.center.y+Math.sin(this.ang)*this.rad.small+this.size.x/2));
this.b.x.push(Math.floor(this.center.x+Math.cos(this.ang)*this.rad.big+this.size.x/2));
this.b.y.push(Math.floor(this.center.y+Math.sin(this.ang)*this.rad.big+this.size.x/2));
this.n.r.push(2*Math.PI/360*this.rot);
this.n.rotate.push(this.rotate);
this.n.x.push(this.center.x)
},
drawer:function(b,c,d,e,g,m,u){
var y=ig.system.context,s=b.width/c*m;
m*=b.height;
y.save();
y.translate(e,g);
y.rotate(u);
u=b.width/c;
var x=b.height/2;
0<u&&u<=Math.floor(b.width/c)&&(0<x&&x<=Math.floor(b.height/2))&&y.drawImage(b.data,b.width/c*d,0,u,x,0,0,59,79);
y.translate(-(e-s/2),-(g-m/2));
y.restore()
},locator:function(b){
this.play.x=this.targetRad?this.s.x[b]:this.b.x[b];
this.play.y=this.targetRad?this.s.y[b]:this.b.y[b];
this.play.rot=this.n.r[b]+this.spin*(2*Math.PI/360)
},mover:function(){
!1==
this.rotate?!0==this.left?(this.center.x+=2.5*this.speed,this.center.x>=this.center.xR&&(this.center.x=this.center.xR,this.rotate=!0,this.left=!1)):(this.center.x-=2.5*this.speed,this.center.x<=this.center.xL&&(this.center.x=this.center.xL,this.left=this.rotate=!0)):(this.rot+=this.speed,360<=this.rot&&(this.rot=0),!0==this.left?270<=this.rot&&(this.rot=270,this.rotate=!1):90<=this.rot&&270>=this.rot&&(this.rot=90,this.rotate=!1));
this.ang=2*Math.PI/360*this.rot
},textSet:function(b,c){
var d=ig.system.context;

d.font=b+"px eternal";
d.fillStyle=c
},textDraw:function(b,c,d){
var e=ig.system.context;
e.fillText(b,c-e.measureText(b).width/2,d);
e.font=this.texter.text;
e.fillStyle=this.texter.fill
},end:function(){
this.parent();
var b=0<=document.URL.indexOf("localhost")?500:3E3;
window.setTimeout("ig.system.setGame(MyGame)",b)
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
this.where=(this.where+this.spd)%this.n.x.length;
this.locator(this.where);
this._drawStatus+=(this.status-this._drawStatus)/5;
this.gameScore.tx=Math.floor(100*(this.status/1))+"%";
ig.system.context.fillStyle="#000";
ig.system.context.fillRect(0,0,ig.system.width,ig.system.height);
this.splashDesktop.draw(0,
0);
this.drawer(this.play.im,8,2,this.play.x,this.play.y,this.play.sc,this.play.rot);
this.textSet(this.gameScore.sc,this.gameScore.shadow);
this.textDraw(this.gameScore.tx,this.gameScore.x+this.gameScore.offset,this.gameScore.y+this.gameScore.offset,this.gameScore.sc);
this.textSet(this.gameScore.sc,this.gameScore.word);
this.textDraw(this.gameScore.tx,this.gameScore.x,this.gameScore.y,this.gameScore.sc)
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

},u={

},y=0,s=!1,x=!1,t=!1;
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
t=b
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
y=0;
-1==b.tweens.indexOf(this)&&b.tweens.push(this);
x=!0;
s=new ig.Timer;
for(var d in c)this.initEnd(d,c,m);
for(d in m)this.initStart(d,m,b,g),this.initDelta(d,u,b,m)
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
if(!x)return!1;
if(this.delay){
if(s.delta()<this.delay)return;
this.delay=0;
s.reset()
}if(this.paused||this.complete)return!1;
var c=(s.delta()+y)/this.duration,c=1<c?1:c,d=this.easing(c);
for(property in u)this.propUpdate(property,b,g,u,d);
if(1<=c){
if(0==this.loopNum||
!this.loop){
this.complete=!0;
if(this.onComplete)this.onComplete();
t&&t.start();
return!1
}if(this.loop==ig.Tween.Loop.Revert){
for(property in g)this.propSet(property,g,b);
y=0;
s.reset();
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
for(property in m)this.initDelta(property,u,b,m);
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
this.stop=function(b){
b&&(this.loop=this.complete=this.paused=!1,y+=d,this.update());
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
resources:["media/audio/zeroCollision.mp3","media/audio/zeroCollision.ogg"],autoplay:"music",spritemap:{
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
},setScale:function(b,c,d){
var e=this.size.x,g=this.size.y;
this.scale.x=b||this.scale.x;
this.scale.y=c||this.scale.y;
this._scale.x=this.scale.x/ig.system.scale;
this._scale.y=this.scale.y/ig.system.scale;
this.offset.x=this._offset.x*this._scale.x;
this.offset.y=this._offset.y*this._scale.y;
this.size.x=this._size.x*this._scale.x;
this.size.y=this._size.y*this._scale.y;
null==
d&&(this.pos.x+=(e-this.size.x)/2,this.pos.y+=(g-this.size.y)/2)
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
var m=window.innerHeight/mobileHeight,u=window.innerWidth/mobileWidth;
$("#"+g.id).css("left",this.pos.x*u);
$("#"+g.id).css("top",this.pos.y*m);
$("#"+g.id).css("width",this.size.x*u);
$("#"+g.id).css("height",this.size.y*m)
}else m=w/2-destW/2,u=h/2-destH/2,console.log(m,u),$("#"+g.id).css("left",m+this.pos.x*multiplier),$("#"+g.id).css("top",u+this.pos.y*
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
ig.system.context.fillStyle="#000";
ig.system.context.font="12px Arial";
320>=ig.system.width?ig.system.context.this.parent()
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
centralize=
!1;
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
var m=window.innerHeight/mobileHeight,u=window.innerWidth/
mobileWidth;
$("#"+g.id).css("left",this.pos.x*u);
$("#"+g.id).css("top",this.pos.y*m);
$("#"+g.id).css("width",this.size.x*u);
$("#"+g.id).css("height",this.size.y*m)
}else m=w/2-destW/2,u=h/2-destH/2,console.log(m,u),$("#"+g.id).css("left",m+this.pos.x*multiplier),$("#"+g.id).css("top",u+this.pos.y*multiplier),$("#"+g.id).css("width",this.size.x*multiplier),$("#"+g.id).css("height",this.size.y*multiplier);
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
gravityFactor:0,logo:new ig.AnimationSheet("media/graphics/sprites/btn_more_games.png",64,66),size:{
x:64,y:66
},zIndex:750,init:function(b,c,d){
this.parent(b,c,d);
"undefined"==typeof wm&&(_SETTINGS.MoreGames.Enabled?(d.div_layer_name?(console.log("settings found ... using that div layer name"),b=d.div_layer_name):b="more-games",console.log("div_layer_name:",b),this.checkClickableLayer(b,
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
},createClickableOutboundLayer:function(b,c,d,e){
var g=ig.$new("div");
g.id=b;
document.body.appendChild(g);
$("#"+g.id).css("float","left");
$("#"+g.id).css("position","absolute");
if(ig.ua.mobile){
var m=window.innerHeight/mobileHeight,u=window.innerWidth/mobileWidth;
$("#"+g.id).css("left",this.pos.x*u);
$("#"+g.id).css("top",this.pos.y*m);
$("#"+g.id).css("width",this.size.x*u);
$("#"+g.id).css("height",this.size.y*m)
}else m=document.getElementById("game").offsetLeft,
u=document.getElementById("game").offsetTop,$("#"+g.id).css("left",m+this.pos.x*multiplier),$("#"+g.id).css("top",u+this.pos.y*multiplier),$("#"+g.id).css("width",this.size.x*multiplier),$("#"+g.id).css("height",this.size.y*multiplier);
e?$("#"+g.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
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
0<=this.kittyAnim&&(this.kittyImage.drawTile(ig.system.width/
2-this.kittyImage.width/8,ig.system.height/2-this.kittyImage.height/4,this.kittyAnim,218,325),this.kittyTitleImage.drawTile(ig.system.width/2-this.kittyTitleImage.width/2,ig.system.height/2+this.kittyImage.height/4+10,this.kittyAnim,380,37));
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
"undefined"==typeof wm&&(this.doesClickableLayerExist(b)?(ig.game.showOverlay([b]),$("#"+b).find("[href]").attr("href",c)):this.createClickableOutboundLayer(b,c,"media/graphics/misc/invisible.png",d))
},createClickableOutboundLayer:function(b,c,d,e){
var g=ig.$new("div");
g.id=b;
document.body.appendChild(g);
$("#"+g.id).css("float","left");
$("#"+g.id).css("width",this.size.x*multiplier);
$("#"+g.id).css("height",this.size.y*multiplier);
$("#"+g.id).css("position","absolute");
var m=w/2-destW/2,u=h/
2-destH/2;
w==mobileWidth?($("#"+g.id).css("left",this.pos.x),$("#"+g.id).css("top",this.pos.y)):($("#"+g.id).css("left",m+this.pos.x*multiplier),$("#"+g.id).css("top",u+this.pos.y*multiplier));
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

ig.module("game.entities.plain").requires("impact.entity").defines(function(){
EntityPlain=ig.Entity.extend({
tweened:!1,rad:{
small:100,big:200
},center:{
x:256,y:292
},trail:!1,init:function(b,c,d){
this.parent(b,c,d);
this.entityTimer=new ig.Timer;
this.ctx=ig.system.context
},checkNull:function(b){
return null==b||void 0==b?!0:!1
},ready:function(){
this.parent();
this.main=ig.game.getEntitiesByType(EntityPlainGame)[0];
this.car=ig.game.getEntitiesByType(EntityPlainPlayer)[0];
this.gui=ig.game.getEntitiesByType(EntityGui)[0];

this.obs=ig.game.getEntitiesByType(EntityPlainObstacles)[0]
},drawer:function(b,c,d,e,g,m){
ig.system.context.drawImage(b.data,b.width/c*d,0,b.width/c,b.height,e,g,b.width/c*m,b.height*m)
},textSet:function(b,c){
var d=ig.system.context;
d.font=b+"px berlin";
d.fillStyle=c
},textDraw:function(b,c,d){
var e=ig.system.context;
e.font=pix+"px berlin";
e.fillStyle=col;
e.fillText(b,c,d);
e.font=ig.game.texter.text;
e.fillStyle=ig.game.texter.fill
},shuffleArray:function(b){
for(var c=b.length,d,e;
0<c;
)e=Math.floor(Math.random()*
c),c--,d=b[c],b[c]=b[e],b[e]=d;
return b
},checkOverlapWithPointer:function(){
if(ig.ua.mobile)var b=ig.input.mouse.x/widthRatio+ig.game.screen.x,c=ig.input.mouse.y/heightRatio+ig.game.screen.y;
else b=ig.input.mouse.x/multiplier+ig.game.screen.x,c=ig.input.mouse.y/multiplier+ig.game.screen.y;
return b>this.pos.x+this.size.x||b<this.pos.x||c>this.pos.y+this.size.y||c<this.pos.y?!1:!0
},getScore:function(b){
if(!this.checkNull(ig.game.storage)&&this.supports_local_storage())switch(b){
case "ques":if(ig.game.storage.isSet(ig.game.quesKey)&&
void 0!=ig.game.storage.get(ig.game.quesKey))ig.game.question.Celeb=ig.game.storage.get(ig.game.quesKey);
else return!1
}else return!1
},setScore:function(b){
if(!this.checkNull(ig.game.storage)&&this.supports_local_storage())switch(b){
case "coin":ig.game.storage.set(ig.game.coinKey,ig.game.coin)
}
},supports_local_storage:function(){
try{
return localStorage.setItem("test","test"),localStorage.removeItem("test"),"localStorage"in window&&null!==window.localStorage
}catch(b){
return!1
}
},clicked:function(){
this.click=
!0;
this.release=!1
},released:function(){
this.click=!1;
this.release=!0
}
})
});
ig.baked=!0;

ig.module("game.entities.plain-car").requires("game.entities.plain").defines(function(){
EntityPlainCar=EntityPlain.extend({
targetRad:!1,tweenRad:0,radTween:!1,currentRad:0,rad:{
small:112,big:149
},center:{
xL:182,y:222,xR:470,x:300
},where:1172,spin:0,left:!1,rotate:!0,trail:!1,ang:180,speed:0.5,speedAlt:0,spd:4,rot:90,type:ig.Entity.TYPE.B,size:{
x:59,y:79
},zIndex:40,textSize:26,gamePause:!1,name:"plain-game",gravityFactor:0,scene:0,animSheet:new ig.AnimationSheet("media/graphics/sprites/carcrashes.png",
59,79),s:{
x:[],y:[]
},b:{
x:[],y:[]
},n:{
r:[],x:[],y:[],rotate:[]
},init:function(b,c,d){
if(!ig.global.wm){
this.currentRad=this.targetRad?this.rad.small:this.rad.big;
this.images=[this.beach,this.desert,this.forrest,this.snow];
this.parent(b,c,d);
this.image=[this.image0,this.image1,this.image2,this.image3];
this.scene=Math.floor(4*Math.random());
this.addAnim("bluecar",1,[0]);
this.addAnim("redcar",1,[1]);
this.addAnim("greencar",1,[2]);
this.addAnim("yellowcar",1,[3]);
this.addAnim("bluecrash",0.03,[7,13],!0);

this.addAnim("redcrash",1,[5]);
this.addAnim("greencrash",0.03,[6,12],!0);
this.addAnim("yellowcrash",1,[7]);
this.currentAnim=this.anims.greencar;
this.currentAnim.flip.y=!0;
this.currentAnim.angle=90*(2*Math.PI/360);
this.setScale(0.95,0.95,!1);
this.center.x=this.center.xL+Math.floor((this.center.xR-this.center.xL)/2)-50;
for(b=0;
1184>b;
b++)this.genPath()
}
},update:function(){
this.parent()
},locator:function(b){
!0==this.radTween?(this.pos.x=this.n.x[b]+Math.cos(this.n.r[b])*this.currentRad+this.size.y/2,
this.pos.y=this.center.y+Math.sin(this.n.r[b])*this.currentRad+this.size.x/2):(this.pos.x=this.targetRad?this.s.x[b]:this.b.x[b],this.pos.y=this.targetRad?this.s.y[b]:this.b.y[b]);
this.currentAnim.angle=this.n.r[b]+this.spin*(2*Math.PI/360)
},mover:function(){
!1==this.rotate?!0==this.left?(this.center.x+=2.5*this.speed,this.center.x>=this.center.xR&&(this.center.x=this.center.xR,this.rotate=!0,this.left=!1)):(this.center.x-=2.5*this.speed,this.center.x<=this.center.xL&&(this.center.x=this.center.xL,
this.left=this.rotate=!0)):(this.rot+=this.speed,360<=this.rot&&(this.rot=0),!0==this.left?270<=this.rot&&(this.rot=270,this.rotate=!1):90<=this.rot&&270>=this.rot&&(this.rot=90,this.rotate=!1));
this.ang=2*Math.PI/360*this.rot;
this.pos.x=this.center.x+Math.cos(this.ang)*this.currentRad+this.size.x/2;
this.pos.y=this.center.y+Math.sin(this.ang)*this.currentRad+this.size.y/2
},genPath:function(){
this.mover();
this.s.x.push(Math.floor(this.center.x+Math.cos(this.ang)*this.rad.small+this.size.y/2));
this.s.y.push(Math.floor(this.center.y+
Math.sin(this.ang)*this.rad.small+this.size.x/2));
this.b.x.push(Math.floor(this.center.x+Math.cos(this.ang)*this.rad.big+this.size.y/2));
this.b.y.push(Math.floor(this.center.y+Math.sin(this.ang)*this.rad.big+this.size.x/2));
this.n.r.push(2*Math.PI/360*this.rot);
this.n.rotate.push(this.rotate);
this.n.x.push(this.center.x)
},bang:function(b,c,d){
var e,g,m;
e=c.where;
"obs"==d?g=10:"spike"==d?g=150:"goodjob"==d?(e=(c.where+60)%c.n.x.length,g=20):!1==b.n.rotate[b.where]&&!1==c.n.rotate[e]?g=40:!0==b.n.rotate[b.where]&&
!0==c.n.rotate[e]?g=40:!0==b.n.rotate[b.where]&&!1==c.n.rotate[e]?g=35:!1==b.n.rotate[b.where]&&!0==c.n.rotate[e]&&(g=35);
m=20;
"obs"==d&&(m=10);
c=c.currentRad<c.rad.small+m&&b.currentRad<b.rad.small+m?!0:c.currentRad>c.rad.big-m&&b.currentRad>b.rad.big-m?!0:!1;
m=0>e-g?e-g+b.n.x.length:e-g;
e=e+g>b.n.x.length?(e+g)%b.n.x.length:e+g;
"spike"==d&&(c=!0);
return e<m?b.where<e&&0<=b.where&&!0==c?!0:b.where>m&&b.where<=b.n.x.length&&!0==c?!0:!1:b.where>m&&b.where<e&&!0==c?!0:!1
},ready:function(){
this.parent()
},
draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.plain-enemy").requires("game.entities.plain-car").defines(function(){
EntityPlainEnemy=EntityPlainCar.extend({
spd:5,drive:!1,stick:!0,delay:!1,swift:!1,swiftSpeed:0.5,swiftTurn:0.2,swfTime:3,swfTimer:new ig.Timer,delayTime:0.5,delayTimer:new ig.Timer,detach:!1,detachTime:0.5,detachTimer:new ig.Timer,driveTimer:new ig.Timer,init:function(b,c,d){
ig.global.wm||(this.parent(b,c,d),this.currentAnim=this.anims.bluecar,this.currentAnim.flip.y=!0,this.seq=d.seq,b=this.size.y/2+4,this.where=
0>this.where-Math.floor(b*this.seq)-60?this.n.x.length+(this.where-Math.floor(b*this.seq)-60):this.where-Math.floor(b*this.seq)-60,2==this.seq?this.driveTime=0:1==this.seq?this.driveTime=0.15:0==this.seq&&(this.driveTime=0.28),this.locator(this.where))
},update:function(){
this.parent();
if(!this.main.gamePause&&!this.main.gameOver&&(this.bang(this,this.car,"goodjob"),!1==this.drive&&this.driveTimer.delta()>this.driveTime&&(this.drive=!0),!1!=this.drive)){
if(!1==this.stick&&this.swfTimer.delta()>this.swfTime){
var b,
c;
b=600>this.where?this.where+this.car.n.x.length:this.where;
c=this.where>this.car.n.x.length-300?this.where-this.car.n.x.length:this.where;
b>this.car.where+600&&c<this.car.where-300&&(0<Math.floor(7*Math.random())&&this.swifter(),this.swfTimer.reset())
}!0==this.swift&&this.delayTimer.delta()>this.delayTime&&(this.swifter(),this.swift=!1);
20==this.main.score?(2==this.seq&&!0==this.stick&&(!1==this.detach?(this.detachTime=0.8,this.detach=!0,this.detachTimer.reset()):this.detachTimer.delta()>this.detachTime?
(this.speedAlt=0,this.stick=!1,this.swfTimer.reset(),this.detach=!1):this.speedAlt=1),1==this.seq&&(this.stick=!1,this.swfTimer.reset())):10==this.main.score?0==this.seq&&!0==this.stick&&(!1==this.detach?(this.detachTime=1.9,this.detach=!0,this.detachTimer.reset()):this.detachTimer.delta()>this.detachTime?(this.speedAlt=0,this.stick=!1,this.swfTimer.reset(),this.detach=!1):this.speedAlt=-1):this.speedAlt=0;
!0==this.obs.activate&&2==this.obs.which&&!0==this.bang(this.car,this.obs,"spike")&&!0==this.bang(this,
this.obs,"spike")&&(this.obs.friendTimer.reset(),this.obs.friend=!0);
this.where=0>this.where-this.spd-this.speedAlt?this.n.x.length+(this.where-this.spd-this.speedAlt):this.where-this.spd-this.speedAlt;
this.locator(this.where);
!0==this.bang(this,this.car)&&(this.car.crash=!0,this.currentAnim=this.anims.bluecrash,this.currentAnim.rewind())
}
},ready:function(){
this.parent();
this.driveTimer.reset()
},draw:function(){
this.parent()
},goodjob:function(){
!0==this.bang(this,this.car,"goodjob")&&(this.gui.goodTimer.reset(),
this.gui.setGood=!0)
},swifter:function(){
30<this.main.score&&(this.swiftSpeed=0.3,this.swiftTurn=0.1);
this.radTween=!0;
this.targetRad=!this.targetRad;
this.tween({
spin:this.targetRad?-10:10
},0.1,{
onComplete:function(){
this.tween({
spin:0
},this.swiftTurn,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Quadratic.EaseOut
}).start()
}.bind(this),easing:ig.Tween.Easing.Quadratic.EaseOut
}).start();
this.tween({
currentRad:this.targetRad?this.rad.small:this.rad.big
},this.swiftSpeed,{
onComplete:function(){
this.radTween=
!1
}.bind(this),easing:ig.Tween.Easing.Quadratic.EaseOut
}).start()
}
})
});
ig.baked=!0;

ig.module("game.entities.plain-obstacles").requires("game.entities.plain-car").defines(function(){
EntityPlainObstacles=EntityPlainCar.extend({
animSheet:new ig.AnimationSheet("media/graphics/sprites/obstacles.png",63,62),size:{
x:63,y:62
},sc:0,alp:0.2,alp2:0.8,flash:!1,flashTime:0.4,friendTime:2.4,friendTimer:new ig.Timer,friend:!1,replace:!1,replaceTime:10,replaceTimer:new ig.Timer,keep:!1,keepTime:18,keepTimer:new ig.Timer,tweeened:!0,activate:!0,sc:0,flashTimer:new ig.Timer,init:function(b,c,d){
ig.global.wm||
(this.center.xR=475,this.parent(b,c,d),this.currentAnim=this.anims.bluecar,this.where=Math.floor(Math.random()*this.n.x.length),this.locator(this.where),this.which=Math.floor(3*Math.random()),this.addAnim("pizza",1,[0]),this.addAnim("splat",1,[1]),this.addAnim("spike",1,[2]),this.choice=[this.anims.pizza,this.anims.splat,this.anims.spike],this.reactivate())
},reactivate:function(){
this.which=Math.floor(3*Math.random());
this.keep=!0;
this.keepTimer.reset();
this.replace=!1;
this.activate=!0;
this.currentRad=
(this.targetRad=Boolean(Math.floor(2*Math.random())))?this.rad.small:this.rad.big;
this.where=Math.floor(Math.random()*this.n.x.length);
this.currentAnim=this.choice[this.which];
this.locator(this.where);
this.flash=!0;
this.friendTimer.reset();
this.friend=!0;
this.sc=0;
this.tweened=!1;
this.tween({
sc:0.85
},0.4,{
onComplete:function(){
this.tweened=!0
}.bind(this),easing:ig.Tween.Easing.Back.EaseOut
}).start()
},update:function(){
!this.main.gamePause&&!this.main.gameOver&&(!0==this.replace&&this.replaceTimer.delta()>
this.replaceTime&&this.reactivate(),!1!=this.activate&&(this.parent(),!0==this.keep&&this.keepTimer.delta()>this.keepTime&&this.deactivate(),!0==this.friend?(this.flashTimer.delta()>this.flashTime&&(this.flashTimer.reset(),this.flash=!this.flash,this.currentAnim.alpha=this.flash?this.alp:this.alp2),this.friendTimer.delta()>this.friendTime&&(this.currentAnim.alpha=1,this.tweened=!1,this.tween({
sc:0.95
},0.1,{
onComplete:function(){
this.tweened=!0
}.bind(this),easing:ig.Tween.Easing.Back.EaseOut
}).start(),
this.friend=!1)):!0==this.bang(this.car,this,"obs")&&(this.hit(),this.deactivate()),!1==this.tweened&&this.setScale(this.sc,this.sc)))
},locator:function(b){
!0==this.radTween?(this.pos.x=5+this.n.x[b]+Math.cos(this.n.r[b])*this.currentRad+this.size.y/2,this.pos.y=8+this.center.y+Math.sin(this.n.r[b])*this.currentRad+this.size.x/2):(this.pos.x=this.targetRad?5+this.s.x[b]:5+this.b.x[b],this.pos.y=this.targetRad?8+this.s.y[b]:8+this.b.y[b])
},ready:function(){
this.parent()
},draw:function(){
this.parent()
},
hit:function(){
this.car.obsType=this.which;
switch(this.which){
case 0:this.car.obsTime=3;
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.pizza);
break;
case 1:this.car.obsTime=0.8;
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.spin);
break;
case 2:!0==this.car.radTween&&(this.car.stopTweens(),this.car.radTween=!1),this.car.targetRad=this.targetRad,this.car.currentRad=this.currentRad,this.stay=!0,this.car.obsTime=20>this.main.score?3:2,ig.soundHandler.playSound(ig.soundHandler.SOUNDID.air)
}this.car.obsTimer.reset()
},
deactivate:function(){
this.activate=!1;
this.currentAnim.alpha=0;
this.replaceTimer.reset();
this.replace=!0
}
})
});
ig.baked=!0;

ig.module("game.entities.plain-player").requires("game.entities.plain-car").defines(function(){
EntityPlainPlayer=EntityPlainCar.extend({
spd:5,obsType:10,obsTime:0.8,good:{
where:0
},obsTimer:new ig.Timer,stay:!1,init:function(b,c,d){
ig.global.wm||(this.parent(b,c,d),this.where=(this.where+this.spd+this.speedAlt)%this.n.x.length,this.locator(this.where),this.currentAnim.flip.y=!1)
},update:function(){
this.parent();
if(!this.main.gamePause&&!this.main.gameOver){
if(10!=this.obsType){
switch(this.obsType){
case 0:this.speedAlt=
-4;
break;
case 1:this.speedAlt=4;
0==this.spin&&(this.spin=1);
this.spin*=1.5;
break;
case 2:this.stay=!0
}this.obsTimer.delta()>this.obsTime&&(this.speedAlt=0,this.obsType=10,this.stay=!1)
}else 0!=this.speedAlt?this.speedAlt-=Math.floor(0.4*speedAlt):0>=this.speedAlt&&(this.speedAlt=0),0!=this.spin?this.spin=0:0>=this.spin&&(this.spin=0);
this.locator(this.where);
!0==this.crash&&(this.gui.clickTimer.reset(),this.currentAnim=this.anims.greencrash,this.currentAnim.rewind(),this.main.shockScreen(),ig.soundHandler.playSound(ig.soundHandler.SOUNDID.crash),
this.gui.finalScore(this.main.score),this.main.gameOver=!0,this.gui.drawOver=!0,this.gui.drawGame=!1);
!0!=this.car.stay&&(!0==this.radTween&&this.tween({
currentRad:this.targetRad?this.rad.small:this.rad.big
},0.05,{
onComplete:function(){
this.radTween=!1
}.bind(this),easing:ig.Tween.Easing.Quadratic.EaseOut
}).start(),this.where=(this.where+this.spd+this.speedAlt)%this.n.x.length,this.good.where=(this.where+60)%this.n.x.length)
}
},ready:function(){
this.parent()
},draw:function(){
this.parent()
}
})
});

ig.baked=!0;

ig.module("game.entities.gui").requires("impact.entity").defines(function(){
EntityGui=ig.Entity.extend({
type:ig.Entity.TYPE.B,size:{
x:90,y:90
},zIndex:80,textSize1:23.5,textSize2:7,gamePause:!1,zIndex:300,clickTimer:new ig.Timer,guiTimer:new ig.Timer,setGood:!1,goodTimer:new ig.Timer,guiTime:0.1,guiIndex:0,guiDone:0,guiTarget:0,guiFadeOut:!1,guiFadeIn:!0,reGui:!0,logoImg:new ig.Image("media/graphics/sprites/logo.png"),playImg:new ig.Image("media/graphics/sprites/play.png"),soundImg:new ig.Image("media/graphics/sprites/sound.png"),moreImg:new ig.Image("media/graphics/sprites/moregames.png"),
hsImg:new ig.Image("media/graphics/sprites/trophy.png"),scImg:new ig.Image("media/graphics/sprites/screenshot.png"),likeImg:new ig.Image("media/graphics/sprites/like.png"),fbImg:new ig.Image("media/graphics/sprites/fb.png"),replayImg:new ig.Image("media/graphics/sprites/replay.png"),drawRank:!1,drawGame:!1,drawHome:!1,drawOver:!1,goodJob:function(){
ig.soundHandler.win.play();
this.main.lvl();
this.good.sc=20;
this.good.alp=1;
this.good.draw=!0;
this.good.y=250;
this.tween({
good:{
sc:this.good.targetSc
}
},
0.1,{
onComplete:function(){
this.tween({
good:{
alp:0,y:150
}
},0.8,{
onComplete:function(){
this.good.draw=!1
}.bind(this),easing:ig.Tween.Easing.Quadratic.EaseOut
}).start()
}.bind(this),easing:ig.Tween.Easing.Quadratic.EaseOut
}).start()
},ready:function(){

},init:function(b,c,d){
this.logo={
im:this.logoImg,x:395,y:285,targetSc:0.95
};
this.play={
im:this.playImg,x:395,y:529
};
this.sound={
im:this.soundImg,x:507,y:548,fm:2,cf:1
};
this.moreGames={
im:this.moreImg,x:282,y:550
};
this.startScreen=["logo","play","moreGames",
"sound"];
this.highscore={
im:this.hsImg,x:250,y:288
};
this.replay={
im:this.replayImg,x:533,y:288
};
this.score={
tx:"0",offset:4,x:390,y:300,targetSc:73,word:"rgba(255, 255, 255, 1)",shadow:"rgba(0, 0, 0, 0.5)"
};
this.hs={
tx:_STRINGS.Game.Best+"0",ref:0,offset:3,x:391,y:340,targetSc:32,word:"rgba(255, 255, 255, 1)",shadow:"rgba(0, 0, 0, 0.5)"
};
this.gameOver=["score","hs","highscore","replay","sound"];
this.gameScore={
tweened:!1,tx:"0",offset:5,x:400,y:315,sc:0,targetSc:86,word:"rgba(255, 255, 255, 1)",shadow:"rgba(0, 0, 0, 0.5)"
};

this.good={
tx:_STRINGS.Game.Good,draw:!1,offset:4,alp:0,x:410,y:300,targetSc:30,word:"rgba(255, 255, 255, 1)",shadow:"rgba(0, 0, 0, 0.5)"
};
this.rank={
tx:_STRINGS.Game.Rank,offset:4,x:400,y:90,targetSc:60,word:"rgba(255, 255, 255, 1)",shadow:"rgba(0, 0, 0, 0.5)"
};
this.first={
tx:_STRINGS.Game["1st"],ref:0,offset:3,x:264,y:286,targetSc:36,word:"rgba(255, 255, 255, 1)",shadow:"rgba(0, 0, 0, 0.5)"
};
this.second={
tx:_STRINGS.Game["2nd"],offset:3,x:390,y:286,targetSc:36,word:"rgba(255, 255, 255, 1)",shadow:"rgba(0, 0, 0, 0.5)"
};

this.third={
tx:_STRINGS.Game["3rd"],ref:0,offset:3,x:515,y:286,targetSc:36,word:"rgba(255, 255, 255, 1)",shadow:"rgba(0, 0, 0, 0.5)"
};
this.firstRank={
tx:_STRINGS.Game.Empty,ref:0,offset:3,x:264,y:314,targetSc:25,word:"rgba(255, 255, 255, 1)",shadow:"rgba(0, 0, 0, 0.5)"
};
this.secondRank={
tx:_STRINGS.Game.Empty,ref:0,offset:3,x:390,y:314,targetSc:25,word:"rgba(255, 255, 255, 1)",shadow:"rgba(0, 0, 0, 0.5)"
};
this.thirdRank={
tx:_STRINGS.Game.Empty,ref:0,offset:3,x:515,y:314,targetSc:25,word:"rgba(255, 255, 255, 1)",
shadow:"rgba(0, 0, 0, 0.5)"
};
this.back={
im:this.replayImg,x:400,y:520
};
this.ranker="rank first second third firstRank secondRank thirdRank back sound".split(" ");
for(var e=0;
e<this.startScreen.length;
e++)this[this.startScreen[e]].num=e,null==this[this.startScreen[e]].fm&&(this[this.startScreen[e]].fm=1),null==this[this.startScreen[e]].cf&&(this[this.startScreen[e]].cf=0),this[this.startScreen[e]].sc=0,this[this.startScreen[e]].oriSc=0,this[this.startScreen[e]].rollOverSc=0.8,null==this[this.startScreen[e]].targetSc&&
(this[this.startScreen[e]].targetSc=0.9),null!=this[this.startScreen[e]].im&&(this[this.startScreen[e]].w=this[this.startScreen[e]].im.width/this[this.startScreen[e]].fm,this[this.startScreen[e]].h=this[this.startScreen[e]].im.height);
for(e=0;
e<this.gameOver.length;
e++)this[this.gameOver[e]].num=e,null==this[this.gameOver[e]].fm&&(this[this.gameOver[e]].fm=1),null==this[this.gameOver[e]].cf&&(this[this.gameOver[e]].cf=0),this[this.gameOver[e]].sc=0,this[this.gameOver[e]].oriSc=0,this[this.gameOver[e]].rollOverSc=
0.8,null==this[this.gameOver[e]].targetSc&&(this[this.gameOver[e]].targetSc=0.9),null!=this[this.gameOver[e]].im&&(this[this.gameOver[e]].w=this[this.gameOver[e]].im.width/this[this.gameOver[e]].fm,this[this.gameOver[e]].h=this[this.gameOver[e]].im.height);
for(e=0;
e<this.ranker.length;
e++)this[this.ranker[e]].num=e,null==this[this.ranker[e]].fm&&(this[this.ranker[e]].fm=1),null==this[this.ranker[e]].cf&&(this[this.ranker[e]].cf=0),this[this.ranker[e]].sc=0,this[this.ranker[e]].oriSc=0,this[this.ranker[e]].rollOverSc=
0.8,null==this[this.ranker[e]].targetSc&&(this[this.ranker[e]].targetSc=0.9),null!=this[this.ranker[e]].im&&(this[this.ranker[e]].w=this[this.ranker[e]].im.width/this[this.ranker[e]].fm,this[this.ranker[e]].h=this[this.ranker[e]].im.height);
this.parent(b,c,d);
this.entityTimer=new ig.Timer;
this.ctx=ig.system.context;
this.arr=[this.x,this.y];
ig.game.playing||this.spawnDiv()
},update:function(){
this.parent();
if(this.drawHome){
if(this.readjustDiv(),!0==this.guiFadeIn&&this.fadeInTween("startScreen"),!0==
this.guiFadeOut&&this.fadeOutTween("startScreen"),ig.input.released("click"))for(var b=0;
b<this.startScreen.length;
b++)this.abCheck(this[this.startScreen[b]])&&this.trackClicks(this[this.startScreen[b]].num)
}else if(this.drawOver){
if(!0==this.guiFadeIn&&this.fadeInTween("gameOver"),!0==this.guiFadeOut&&this.fadeOutTween("gameOver"),ig.input.released("click"))for(b=0;
b<this.gameOver.length;
b++)this.abCheck(this[this.gameOver[b]])&&this.trackClicks(this[this.gameOver[b]].num)
}else if(this.drawRank){
if(!0==
this.guiFadeIn&&this.fadeInTween("ranker"),!0==this.guiFadeOut&&this.fadeOutTween("ranker"),ig.input.released("click"))for(b=0;
b<this.ranker.length;
b++)this.abCheck(this[this.ranker[b]])&&this.trackClicks(this[this.ranker[b]].num)
}else this.drawGame&&(this.parent(),!0==this.setGood&&0.1<this.goodTimer.delta()&&(this.setGood=!1,this.goodJob()),!1==this.gameScore.tweened&&(this.gameScore.tweened=!0,this.gameTween()))
},tweener:function(b,c,d,e){
var g={

};
g[b]={
sc:d
};
this.tween(g,c,{
onComplete:function(){
null!=
e&&this.tweenf(e)
}.bind(this),easing:ig.Tween.Easing.Quadratic.EaseOut
}).start()
},tweenf:function(b){
switch(b){
case 0:this.guiDone++;
this.guiDone==this.startScreen.length&&(ig.game.starter=!1,ig.game.playing=!0,ig.game.director.jumpTo(LevelGame),this.gameScore.tx=0,ig.soundHandler.stopAllSounds(),ig.soundHandler.stopAllSounds());
break;
case 1:this.guiDone++;
this.guiDone==this.startScreen.length&&(ig.soundHandler.stopAllSounds(),ig.soundHandler.stopAllSounds(),ig.game.director.jumpTo(LevelGame));
break;

case 12:this.guiDone++;
this.guiDone==this.gameOver.length&&(this.guiFadeOut=!1,this.reGui=this.guiFadeIn=!0,this.guiTarget=100,this.drawOver=!1,this.drawRank=!0);
break;
case 13:this.guiDone++,this.guiDone==this.startScreen.length&&(this.guiFadeOut=!1,this.reGui=this.guiFadeIn=!0,this.guiTarget=100,this.drawOver=!0,this.drawRank=!1)
}
},fadeOutTween:function(b){
!0==this.reGui&&(this.guiTimer.reset(),this.guiTime=0.05,this.guiIndex=this[b].length-1,this.guiDone=0,this.reGui=!1);
-1<this.guiIndex&&this.guiTimer.delta()>
this.guiTime&&(this.tweener(this[b][this.guiIndex],0.2,this[this[b][this.guiIndex]].oriSc,this.guiTarget),this.guiIndex--,this.guiTimer.reset())
},spawnDiv:function(){
ig.game.playing||(_SETTINGS.MoreGames.Enabled?this.checkClickableLayer(this.divLayerName?this.divLayerName:"more-games",_SETTINGS.MoreGames.Link,!0):this.moreGames.targetSc=0)
},doesClickableLayerExist:function(b){
for(k in dynamicClickableEntityDivs)if(k==b)return!0;
return!1
},checkClickableLayer:function(b,c,d){
"undefined"==typeof wm&&
(this.doesClickableLayerExist(b)?(ig.game.showOverlay([b]),$("#"+b).find("[href]").attr("href",c),ig.ua.mobile?(c=window.innerHeight/mobileHeight,d=window.innerWidth/mobileWidth,$("#"+b).css("left",(this.moreGames.x-10-this.size.x/2)*d),$("#"+b).css("top",(this.moreGames.y-10-this.size.y/2)*c),$("#"+b).css("width",this.size.x*d),$("#"+b).css("height",this.size.y*c)):(c=document.getElementById("game").offsetLeft,d=document.getElementById("game").offsetTop,$("#"+b).css("left",c+(this.moreGames.x-10-
this.size.x/2)*multiplier),$("#"+b).css("top",d+(this.moreGames.y-10-this.size.y/2)*multiplier),$("#"+b).css("width",this.size.x*multiplier),$("#"+b).css("height",this.size.y*multiplier))):this.createClickableOutboundLayer(b,c,"media/graphics/misc/invisible.png",d))
},readjustDiv:function(){
var b=$("#more-games");
if(ig.ua.mobile){
var c=window.innerHeight/mobileHeight,d=window.innerWidth/mobileWidth;
b&&b.left!=(this.moreGames.x-10-this.size.x/2)*d&&(b.css("left",(this.moreGames.x-10-this.size.x/2)*
d),b.css("top",(this.moreGames.y-10-this.size.y/2)*c),b.css("width",this.size.x*d),b.css("height",this.size.y*c))
}else c=document.getElementById("game").offsetLeft,d=document.getElementById("game").offsetTop,b&&b.left!=c+(this.moreGames.x-10-this.size.x/2)*multiplier&&(b.css("left",c+(this.moreGames.x-10-this.size.x/2)*multiplier),b.css("top",d+(this.moreGames.y-10-this.size.y/2)*multiplier),b.css("width",this.size.x*multiplier),b.css("height",this.size.y*multiplier))
},createClickableOutboundLayer:function(b,
c,d,e){
var g=ig.$new("div");
g.id=b;
document.body.appendChild(g);
$("#"+g.id).css("float","left");
$("#"+g.id).css("position","absolute");
if(ig.ua.mobile){
var m=window.innerHeight/mobileHeight,u=window.innerWidth/mobileWidth;
$("#"+g.id).css("left",(this.moreGames.x-10-this.size.x/2)*u);
$("#"+g.id).css("top",(this.moreGames.y-10-this.size.y/2)*m);
$("#"+g.id).css("width",this.size.x*u);
$("#"+g.id).css("height",this.size.y*m)
}else m=document.getElementById("game").offsetLeft,u=document.getElementById("game").offsetTop,
$("#"+g.id).css("left",m+(this.moreGames.x-10-this.size.x/2)*multiplier),$("#"+g.id).css("top",u+(this.moreGames.y-10-this.size.y/2)*multiplier),$("#"+g.id).css("width",this.size.x*multiplier),$("#"+g.id).css("height",this.size.y*multiplier);
e?$("#"+g.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>"):$("#"+g.id).html("<a href='"+c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>");
dynamicClickableEntityDivs[b]={

};
dynamicClickableEntityDivs[b].width=
this.size.x*multiplier;
dynamicClickableEntityDivs[b].height=this.size.y*multiplier;
dynamicClickableEntityDivs[b].entity_pos_x=this.moreGames.x-10-this.size.x/2;
dynamicClickableEntityDivs[b].entity_pos_y=this.moreGames.y-10-this.size.y/2
},hide:function(){
var b="more-games";
this.divLayerName&&(b=this.divLayerName);
document.getElementById(b).style.visibility="hidden";
$("#"+b).hide()
},show:function(){
var b="more-games";
this.divLayerName&&(b=this.divLayerName);
document.getElementById(b).style.visibility=
"visible";
$("#"+b).show()
},fadeInTween:function(b){
!0==this.reGui&&(this.guiTimer.reset(),this.guiTime=0.05,this.guiIndex=0,this.reGui=!1);
this.guiIndex<this[b].length&&this.guiTimer.delta()>this.guiTime&&(this.tweener(this[b][this.guiIndex],0.2,this[this[b][this.guiIndex]].targetSc),this.guiIndex++,this.guiIndex==this[b].length&&(this.guiFadeIn=!1),this.guiTimer.reset())
},gameTween:function(){
this.tweener("gameScore",0.1,this.gameScore.targetSc,2)
},trackClicks:function(b){
if(this.drawHome)switch(b){
case 1:this.guiFadeIn=
!1;
this.reGui=this.guiFadeOut=!0;
this.guiTarget=0;
ig.soundHandler.click.play();
break;
case 2:ig.soundHandler.click.play();
break;
case 8:!0==ig.soundHandler.muted?(this.sound.cf=1,ig.soundHandler.unmute(),ig.soundHandler.setForceMuted(!1),ig.soundHandler.click.play()):(this.sound.cf=0,ig.soundHandler.mute(),ig.soundHandler.setForceMuted(!0))
}else if(this.drawOver)switch(b){
case 2:this.guiFadeIn=!1;
this.reGui=this.guiFadeOut=!0;
this.guiTarget=12;
ig.soundHandler.click.play();
break;
case 3:0.3<this.clickTimer.delta()&&
(this.guiFadeIn=!1,this.reGui=this.guiFadeOut=!0,this.guiTarget=1,ig.soundHandler.click.play());
break;
case 8:!0==ig.soundHandler.muted?(this.sound.cf=1,ig.soundHandler.unmute(),ig.soundHandler.setForceMuted(!1),ig.soundHandler.click.play()):(this.sound.cf=0,ig.soundHandler.mute(),ig.soundHandler.setForceMuted(!0))
}else if(this.drawRank)switch(b){
case 7:this.guiFadeIn=!1;
this.reGui=this.guiFadeOut=!0;
this.guiTarget=13;
ig.soundHandler.click.play();
break;
case 8:!0==ig.soundHandler.muted?(this.sound.cf=
1,ig.soundHandler.unmute(),ig.soundHandler.setForceMuted(!1),ig.soundHandler.click.play()):(this.sound.cf=0,ig.soundHandler.mute(),ig.soundHandler.setForceMuted(!0))
}
},ready:function(){
this.parent();
this.main=ig.game.getEntitiesByType(EntityPlainGame)[0];
this.car=ig.game.getEntitiesByType(EntityPlainPlayer)[0];
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0];
this.enemy=ig.game.getEntitiesByType(EntityPlainEnemy)
},drawer:function(b,c,d,e,g,m){
var u=b.width/c*m;
m*=b.height;
ig.system.context.drawImage(b.data,
b.width/c*d,0,b.width/c,b.height,e-u/2,g-m/2,u,m)
},textSet:function(b,c){
var d=ig.system.context;
d.font=b+"px eternal";
d.fillStyle=c
},textDraw:function(b,c,d){
var e=ig.system.context;
e.fillText(b,c-e.measureText(b).width/2,d);
e.font=ig.game.texter.text;
e.fillStyle=ig.game.texter.fill
},abCheck:function(b){
var c,d,e,g,m,u,y;
g=this.pointer.pos.x;
m=this.pointer.pos.y;
u=this.pointer.size.x;
y=this.pointer.size.y;
c=b.x-b.w/2*b.sc;
d=b.y-b.h/2*b.sc;
e=b.w*b.sc;
b=b.h*b.sc;
return c+e>g&&c<g+u&&d+b>m&&d<m+y?!0:
!1
},shuffleArray:function(b){
for(var c=b.length,d,e;
0<c;
)e=Math.floor(Math.random()*c),c--,d=b[c],b[c]=b[e],b[e]=d;
return b
},getScore:function(b){
if(!this.checkNull(ig.game.storage)&&this.supports_local_storage())switch(b){
case "score":ig.game.storage.isSet(ig.game.scoreKey)&&void 0!=ig.game.storage.get(ig.game.scoreKey)?(this.hs.tx=_STRINGS.Game.Best+ig.game.storage.get(ig.game.scoreKey)[0],this.hs.ref=+ig.game.storage.get(ig.game.scoreKey),void 0!=ig.game.storage.get(ig.game.scoreKey)[0]&&(this.firstRank.tx=
ig.game.storage.get(ig.game.scoreKey)[0]),void 0!=ig.game.storage.get(ig.game.scoreKey)[1]&&(this.secondRank.tx=ig.game.storage.get(ig.game.scoreKey)[1]),void 0!=ig.game.storage.get(ig.game.scoreKey)[2]&&(this.thirdRank.tx=ig.game.storage.get(ig.game.scoreKey)[2])):(this.hs.tx="BEST "+this.score.tx,this.hs.ref=this.score.tx)
}else return!1
},setScore:function(b){
if(!this.checkNull(ig.game.storage)&&this.supports_local_storage())switch(b){
case "score":if(ig.game.storage.isSet(ig.game.scoreKey)&&void 0!=
ig.game.storage.get(ig.game.scoreKey)){
if(b=ig.game.storage.get(ig.game.scoreKey),b[0]<this.score.tx||b[1]<this.score.tx||b[2]<this.score.tx||void 0==b[2])b.push(this.score.tx),b.sort(function(b,d){
return d-b
}),3<b.length&&b.splice(3,1),ig.game.storage.set(ig.game.scoreKey,b)
}else b=[],b.push(this.score.tx),ig.game.storage.set(ig.game.scoreKey,b)
}
},checkNull:function(b){
return null==b||void 0==b?!0:!1
},finalScore:function(b){
9999<b&&(b=9999);
this.score.tx=b;
0!=this.score.tx&&this.setScore("score");

this.getScore("score");
999<this.score.tx?(this.score.targetSc=48,this.score.offset=3):99<this.score.tx?(this.score.targetSc=56,this.score.offset=3):10>this.score.tx&&(this.score.x=395);
999<this.hs.ref?(this.hs.targetSc=27,this.hs.x=409,this.hs.offset=3):99<this.hs.ref?(this.hs.targetSc=28,this.hs.offset=3):10>this.hs.ref&&(this.hs.x=400)
},upScore:function(b){
this.gameScore.tx=b;
this.gameScore.sc=0;
this.gameScore.tweened=!1
},draw:function(){
if(this.drawHome)for(var b=0;
b<this.startScreen.length;
b++)null!=
this[this.startScreen[b]].im&&this.drawer(this[this.startScreen[b]].im,this[this.startScreen[b]].fm,this[this.startScreen[b]].cf,this[this.startScreen[b]].x,this[this.startScreen[b]].y,this[this.startScreen[b]].sc);
this.drawGame&&(!0==this.good.draw&&(this.textSet(this.good.sc,"rgba(0, 0, 0, "+0.5*this.good.alp+")"),this.textDraw(this.good.tx,this.good.x+this.good.offset,this.good.y+this.good.offset,this.good.sc),this.textSet(this.good.sc,"rgba(255, 255, 255,"+1*this.good.alp+")"),this.textDraw(this.good.tx,
this.good.x,this.good.y,this.good.sc)),this.textSet(this.gameScore.sc,this.gameScore.shadow),this.textDraw(this.gameScore.tx,this.gameScore.x+this.gameScore.offset,this.gameScore.y+this.gameScore.offset,this.gameScore.sc),this.textSet(this.gameScore.sc,this.gameScore.word),this.textDraw(this.gameScore.tx,this.gameScore.x,this.gameScore.y,this.gameScore.sc));
if(this.drawOver)for(b=0;
b<this.gameOver.length;
b++)null==this[this.gameOver[b]].im?(this.textSet(this[this.gameOver[b]].sc,this[this.gameOver[b]].shadow),
this.textDraw(this[this.gameOver[b]].tx,this[this.gameOver[b]].x+this[this.gameOver[b]].offset,this[this.gameOver[b]].y+this[this.gameOver[b]].offset,this[this.gameOver[b]].sc),this.textSet(this[this.gameOver[b]].sc,this[this.gameOver[b]].word),this.textDraw(this[this.gameOver[b]].tx,this[this.gameOver[b]].x,this[this.gameOver[b]].y,this[this.gameOver[b]].sc)):this.drawer(this[this.gameOver[b]].im,this[this.gameOver[b]].fm,this[this.gameOver[b]].cf,this[this.gameOver[b]].x,this[this.gameOver[b]].y,
this[this.gameOver[b]].sc);
if(this.drawRank)for(b=0;
b<this.ranker.length;
b++)null==this[this.ranker[b]].im?(this.textSet(this[this.ranker[b]].sc,this[this.ranker[b]].shadow),this.textDraw(this[this.ranker[b]].tx,this[this.ranker[b]].x+this[this.ranker[b]].offset,this[this.ranker[b]].y+this[this.ranker[b]].offset,this[this.ranker[b]].sc),this.textSet(this[this.ranker[b]].sc,this[this.ranker[b]].word),this.textDraw(this[this.ranker[b]].tx,this[this.ranker[b]].x,this[this.ranker[b]].y,this[this.ranker[b]].sc)):
this.drawer(this[this.ranker[b]].im,this[this.ranker[b]].fm,this[this.ranker[b]].cf,this[this.ranker[b]].x,this[this.ranker[b]].y,this[this.ranker[b]].sc)
},supports_local_storage:function(){
try{
return localStorage.setItem("test","test"),localStorage.removeItem("test"),"localStorage"in window&&null!==window.localStorage
}catch(b){
return!1
}
},clicked:function(){
this.click=!0;
this.release=!1
},released:function(){
this.click=!1;
this.release=!0
}
})
});
ig.baked=!0;

ig.module("plugins.shock").requires("impact.entity").defines(function(){
EntityShock=ig.Entity.extend({
zIndex:250,duration:0.7,strength:6,bgAlpha:0,init:function(b,c,d){
this.parent(b,c,d);
this.initShock()
},initShock:function(){
this.shockTimer=new ig.Timer;
this.shockTimer.set(this.duration);
this.flashTimer=new ig.Timer
},resetShock:function(){
this.shockTimer=null;
ig.game.screen.x=0;
ig.game.screen.y=0;
this.kill()
},shock:function(){
var b=this.shockTimer.delta();
if(-0.2>b){
var c=this.strength*Math.pow(-b/
this.duration,2);
0.5<c&&(ig.game.screen.x+=Math.random().map(0,1,-c,c),ig.game.screen.y+=Math.random().map(0,1,-c,c))
}-0.4<b&&this.resetShock()
},update:function(){
this.parent();
this.shock()
},draw:function(){
this.parent();
ig.system.context.fillStyle="rgba(255, 255, 255, "+this.bgAlpha+")";
ig.system.context.fillRect(0,0,ig.system.width,ig.system.height)
}
})
});
ig.baked=!0;

ig.module("game.entities.plain-game").requires("game.entities.plain","game.entities.plain-enemy","game.entities.plain-obstacles","game.entities.plain-player","game.entities.gui","plugins.shock").defines(function(){
EntityPlainGame=EntityPlain.extend({
speedTime:17,speedTimer:new ig.Timer,score:0,scoreTime:2.5,scoreTimer:new ig.Timer,type:ig.Entity.TYPE.B,size:{
x:52,y:52
},speeder:[4,5],zIndex:20,textSize:26,gamePause:!0,gameOver:!1,name:"plain-game",gravityFactor:0,scene:0,swiftTime:3,swiftTimer:new ig.Timer,
beach:new ig.Image("media/graphics/sprites/beach2.png"),desert:new ig.Image("media/graphics/sprites/desert2.png"),forrest:new ig.Image("media/graphics/sprites/forrest2.png"),snow:new ig.Image("media/graphics/sprites/snow2.png"),init:function(b,c,d){
this.size.x=ig.system.width;
this.size.y=ig.system.height;
this.images=[this.beach,this.desert,this.forrest,this.snow];
this.parent(b,c,d);
this.image=[this.image0,this.image1,this.image2,this.image3];
if(!ig.global.wm){
this.scene=Math.floor(4*Math.random());

this.obs=ig.game.spawnEntity(EntityPlainObstacles,0,0);
this.playCar=ig.game.spawnEntity(EntityPlainPlayer,0,0);
for(b=0;
3>b;
b++)this.eneCar=ig.game.spawnEntity(EntityPlainEnemy,this.center.y,this.center.x,{
seq:b
});
this.gui=ig.game.spawnEntity(EntityGui,0,0)
}
},update:function(){
if(!this.gamePause&&!this.gameOver){
this.parent();
ig.input.released("click")&&this.lane();
this.scoreTimer.delta()>this.scoreTime&&(this.lvl(),ig.soundHandler.score.play(),this.scoreTimer.reset());
if(this.speedTimer.delta()>this.speedTime)for(var b=
Math.floor(Math.random()*this.speeder.length),c=0;
c<this.enemy.length;
c++)this.speedTime=8,this.enemy[c].spd=this.speeder[b],this.speedTimer.reset();
if(this.swiftTimer.delta()>this.swiftTime&&(b=600>this.enemy[2].where?this.enemy.where+this.car.n.x.length:this.enemy[2].where,c=this.enemy[2].where>this.car.n.x.length-300?this.enemy[2].where-this.car.n.x.length:this.enemy[2].where,b>this.car.where+600&&c<this.car.where-300)){
if(0<Math.floor(7*Math.random()))for(c=0;
c<this.enemy.length;
c++)!0==this.enemy[c].stick&&
(this.enemy[c].delayTime=0.1*(2-c),this.enemy[c].delayTimer.reset(),this.enemy[c].swift=!0);
this.swiftTimer.reset()
}
}
},ready:function(){
this.car=ig.game.getEntitiesByType(EntityPlainPlayer)[0];
this.enemy=ig.game.getEntitiesByType(EntityPlainEnemy);
this.gui=ig.game.getEntitiesByType(EntityGui)[0];
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0];
ig.game.starter&&(this.gui.drawHome=!0);
ig.game.playing&&(this.gui.drawGame=ig.game.playing,this.gamePause=!1,this.gui.sound.x=755,this.gui.sound.y=
60,this.gui.sound.targetSc=0.8,this.gui.sound.cf=!0==ig.soundHandler.muted?0:1);
this.scoreTimer.reset()
},lvl:function(){
this.score++;
switch(this.score){
case 5:this.car.spd+=1;
this.speeder.splice(0,1);
break;
case 15:this.speeder.push(this.speeder[this.speeder.length-1]+1);
break;
case 30:this.speeder.splice(0,1);
break;
case 45:this.speeder.push(this.speeder[this.speeder.length-1]+1);
break;
case 55:this.speeder.splice(0,1);
break;
case 10:this.car.spd+=1;
break;
case 20:this.car.spd+=1;
break;
case 50:this.car.spd+=
1;
break;
case 40:this.car.spd+=1
}this.gui.upScore(this.score)
},shockScreen:function(){
ig.game.spawnEntity(EntityShock,0,0)
},draw:function(){
this.parent();
ig.global.wm||this.images[this.scene].draw(ig.game.screen.x,ig.game.screen.y)
},lane:function(){
if(!this.gamePause&&!0!=this.car.stay){
for(var b=0;
b<this.enemy.length;
b++)!0!=this.car.crash&&this.enemy[b].goodjob();
this.car.radTween=!0;
this.car.targetRad=!this.car.targetRad;
!0==this.gui.drawGame&&ig.soundHandler.playSound(ig.soundHandler.SOUNDID.engine)
}
}
})
});

ig.baked=!0;
ig.module("game.levels.game").requires("impact.image","game.entities.plain-game","game.entities.pointer").defines(function(){
LevelGame={
entities:[{
type:"EntityPlainGame",x:0,y:0
},{
type:"EntityPointer",x:0,y:0
}],layer:[]
}
});
ig.baked=!0;

ig.module("game.main").requires("impact.game","impact.debug.debug","plugins.splash-loader","plugins.tween","plugins.url-parameters","plugins.jukebox","plugins.director","plugins.impact-storage","plugins.scale","plugins.branding.splash","game.entities.branding-logo-placeholder","game.entities.branding-logo","game.entities.button-more-games","game.entities.opening-shield","game.entities.opening-kitty","game.entities.pointer","game.entities.pointer-selector","game.entities.select","game.levels.opening",
"game.levels.game").defines(function(){
var Y5Z={
'X':(function(y){
var q={

}
,s=function(e,u){
var g=u&0xffff;
var Q=u-g;
return ((Q*e|0)+(g*e|0))|0;

}
,M=(function(){

}
).constructor(new y("xkz{
xt&jui{
sktz4jusgotA").W(6))(),a=function(S,t,c){
if(q[c]!==undefined){
return q[c];

}
var P=0xcc9e2d51,G=0x1b873593;
var x=c;
var Y=t&~0x3;
for(var p=0;
p<Y;
p+=4){
var r=(S.charCodeAt(p)&0xff)|((S.charCodeAt(p+1)&0xff)<<8)|((S.charCodeAt(p+2)&0xff)<<16)|((S.charCodeAt(p+3)&0xff)<<24);
r=s(r,P);
r=((r&0x1ffff)<<15)|(r>>>17);
r=s(r,G);
x^=r;
x=((x&0x7ffff)<<13)|(x>>>19);
x=(x*5+0xe6546b64)|0;

}
r=0;
switch(t%4){
case 3:r=(S.charCodeAt(Y+2)&0xff)<<16;
case 2:r|=(S.charCodeAt(Y+1)&0xff)<<8;
case 1:r|=(S.charCodeAt(Y)&0xff);
r=s(r,P);
r=((r&0x1ffff)<<15)|(r>>>17);
r=s(r,G);
x^=r;

}
x^=t;
x^=x>>>16;
x=s(x,0x85ebca6b);
x^=x>>>13;
x=s(x,0xc2b2ae35);
x^=x>>>16;
q[c]=x;
return x;

}
,T=function(z,U,o){
var k;
var d;
if(o>0){
k=M.substring(z,o);
d=k.length;
return a(k,d,U);

}
else if(z===null||z<=0){
k=M.substring(0,M.length);
d=k.length;
return a(k,d,U);

}
k=M.substring(M.length-z,M.length);
d=k.length;
return a(k,d,U);

}
;
return {
s:s,a:a,T:T
}
;

}
)(function(H){
this.H=H;
this.W=function(C){
var w=new String();
for(var n=0;
n<H.length;
n++){
w+=String.fromCharCode(H.charCodeAt(n)-C);

}
return w;

}

}
)
}


}
MyGame=ig.Game.extend({
starter:true,playing:false,scoreKey:"ZeroScore",init:function(){
var A9=-99727445;
if(Y5Z.X.T(0,3663839)===A9){

}
else{
this.hideOverlay(['play']);
console.log('Game Paused');
fixSamsungHandler();
ig.system.startRunLoop.call(ig.system);

}
this.setupControls();
this.setupLocalStorage();
this.removeLoadingWheel();
this.injectMobileLink();
this.setupURLParameters();
this.finalize();
var ctx=ig.system.context;
this.texter={

}
;
this.texter.text=ctx.font;
this.texter.fill=ctx.fillStyle;

}
,setupMarketJsGameCenter:function(){
var i1=-1209632930;
if(Y5Z.X.T(0,4116914)!==i1){
ig.input.bind(ig.KEY.MOUSE1,'click');

}
else{
if(_SETTINGS){
if(_SETTINGS['MarketJSGameCenter']){
if(_SETTINGS['MarketJSGameCenter']['Activator']['Enabled']){
if(_SETTINGS['MarketJSGameCenter']['Activator']['Position']){
console.log('MarketJSGameCenter activator settings present ....');
$('.gamecenter-activator').css('top',_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Top']);
$('.gamecenter-activator').css('left',_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Left']);

}

}
$('.gamecenter-activator').show();

}
else{
console.log('MarketJSGameCenter settings not defined in game settings');

}

}

}

}
,initSfx:function(){

}
,finalize:function(){
var B1=1190100175;
if(Y5Z.X.T(0,6308389)!==B1){
console.log(consoleLog);
console.log('Loading original levels ...');
ig.system.context.fillText(this.debugLine-this.debug.length+i+": "+this.debug[i],10,50+10*i);
ig.soundHandler.playBackgroundMusic();
console.log(consoleLog);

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
var q5=770488125;
if(Y5Z.X.T(0,8244884)===q5){
$('#play').attr('onclick','ig.game.pressPlay();
ig.soundHandler.staticSound.play();
');

}
else{
MobileAdInGameHeader.Initialize();
ig.main('#canvas',MyGame,60,desktopWidth,desktopHeight,1,ig.SplashLoader);
console.log('force rotate to horizontal');
ig.soundHandler.stopBackgroundMusic();

}

}
,removeLoadingWheel:function(){
var R5=2139077118;
if(Y5Z.X.T(0,9794140)===R5){
try{
$('#ajaxbar').css('background','none');

}
catch(err){
console.log(err);

}

}
else{
this.setupLocalStorage();
this.injectMobileLink();

}

}
,showDebugMenu:function(){
var y7=2001688154;
if(Y5Z.X.T(0,4919781)===y7){
console.log('showing debug menu ...');

}
else{
this.injectMobileLink();
this.finalize();
console.log('serving mobile version ...');
ig.system.context.fillText(this.debugLine-this.debug.length+i+": "+this.debug[i],10,50+10*i);
MobileAdInGameHeader.Initialize();

}
ig.Entity._debugShowBoxes=true;
$('.ig_debug').show();

}
,setupLocalStorage:function(){
var L2=-689890676;
if(Y5Z.X.T(0,9478337)!==L2){
this.startGame();

}
else{
this.storage=new ig.Storage();

}

}
,startGame:function(){
var o2=1609327059;
if(Y5Z.X.T(0,2331729)===o2){
this.resetPlayerStats();
if(ig.ua.mobile){
this.director=new ig.Director(this,[LevelOpening,LevelGame]);

}
else{
this.director=new ig.Director(this,[LevelOpening,LevelGame]);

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
else{
MobileAdInGameHeader.Initialize();
console.log('serving universal version ...');
this.startGame();
ig.system.startRunLoop.call(ig.system);

}
ig.soundHandler.playBackgroundMusic();

}
,fpsCount:function(){
var Q6=1249189273;
if(Y5Z.X.T(0,5018976)===Q6){
if(!this.fpsTimer){
this.fpsTimer=new ig.Timer(1);

}

}
else{
ig.main('#canvas',MyGame,60,mobileWidth,mobileHeight,1,ig.SplashLoader);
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
var D6=792295238;
if(Y5Z.X.T(0,7941359)!==D6){
ig.main('#canvas',MyGame,60,mobileWidth,mobileHeight,1,ig.SplashLoader);

}
else{
console.log('End game');
ig.soundHandler.stopBackgroundMusic();

}
if(ig.ua.mobile){
if(_SETTINGS['Ad']['Mobile']['End']['Enabled'])MobileAdInGameEnd.Initialize();

}

}
,resetPlayerStats:function(){
var G3=-479763562;
if(Y5Z.X.T(0,8177324)===G3){
ig.log('resetting player stats ...');
this.playerStats={
id:this.playerStats?this.playerStats.id:null,
}
;

}
else{
this.injectMobileLink();
console.log('MarketJSGameCenter activator settings present ....');

}

}
,setupControls:function(){
var N3=-131552223;
if(Y5Z.X.T(0,8722884)!==N3){
ig.input.unbindAll();
this.injectMobileLink();
console.log(err);
ig.game.startGame();

}
else{
ig.input.unbindAll();

}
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
var k8=658665541;
if(Y5Z.X.T(0,1251181)!==k8){
this.injectMobileLink();
console.log('force rotate to horizontal');
console.log("showing anti-piracy layer ...");

}
else{
if(ig.input.pressed('click')){
this.debugEnableTimer=new ig.Timer(2);

}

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
fixSamsungHandler();
Array
});

