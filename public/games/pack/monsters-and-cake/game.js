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
SelectPlayer:"Select Player",Win:"You win!",Lose:"You lose!",Score:"Score:",Time:"Time:",Cake:"Cake:",
Lvl:"Level:",Level:"Level",NoMoves:"No more possible moves",Shuffle:"..Shuffling..",BestFront:"( BEST SCORE : ",BestBack:" )",over:"GAME OVER",pause:"PAUSE",tut1:"Drag to match at least 3 monsters of the same type",tut2:"Ain't that easy? Now go munch all the cakes you can!",goal1:"Eat ",goal2:" cakes to proceed to the next level!",goal3:"Good job beating level ",hurry1:"Hurry! Only ",hurry2:" cake",hurry3:" left!",s:"s",noScore:"NO SCORE"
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
function d(b,g,x){
if(x===c&&1===b.nodeType)if(x="data-"+g.replace(sc,"-$1").toLowerCase(),x=b.getAttribute(x),"string"==typeof x){
try{
x="true"===x?!0:"false"===x?!1:"null"===x?null:+x+""===x?+x:tc.test(x)?e.parseJSON(x):x
}catch(B){

}e.data(b,g,x)
}else x=c;
return x
}function f(b){
for(var g in b)if(!("data"===g&&e.isEmptyObject(b[g]))&&"toJSON"!==g)return!1;
return!0
}function j(){
return!1
}function m(){
return!0
}function p(b){
return!b||!b.parentNode||11===b.parentNode.nodeType
}function q(b,
g){
do b=b[g];
while(b&&1!==b.nodeType);
return b
}function u(b,g,c){
g=g||0;
if(e.isFunction(g))return e.grep(b,function(b,t){
return!!g.call(b,t,b)===c
});
if(g.nodeType)return e.grep(b,function(b){
return b===g===c
});
if("string"==typeof g){
var B=e.grep(b,function(b){
return 1===b.nodeType
});
if(uc.test(g))return e.filter(g,B,!c);
g=e.filter(g,B)
}return e.grep(b,function(b){
return 0<=e.inArray(b,g)===c
})
}function v(b){
var g=wb.split("|");
b=b.createDocumentFragment();
if(b.createElement)for(;
g.length;
)b.createElement(g.pop());

return b
}function A(b,g){
if(1===g.nodeType&&e.hasData(b)){
var c,B,d;
B=e._data(b);
var z=e._data(g,B),r=B.events;
if(r)for(c in delete z.handle,z.events={

},r){
B=0;
for(d=r[c].length;
B<d;
B++)e.event.add(g,c,r[c][B])
}z.data&&(z.data=e.extend({

},z.data))
}
}function l(b,g){
var c;
1===g.nodeType&&(g.clearAttributes&&g.clearAttributes(),g.mergeAttributes&&g.mergeAttributes(b),c=g.nodeName.toLowerCase(),"object"===c?(g.parentNode&&(g.outerHTML=b.outerHTML),e.support.html5Clone&&b.innerHTML&&!e.trim(g.innerHTML)&&
(g.innerHTML=b.innerHTML)):"input"===c&&xb.test(b.type)?(g.defaultChecked=g.checked=b.checked,g.value!==b.value&&(g.value=b.value)):"option"===c?g.selected=b.defaultSelected:"input"===c||"textarea"===c?g.defaultValue=b.defaultValue:"script"===c&&g.text!==b.text&&(g.text=b.text),g.removeAttribute(e.expando))
}function n(b){
return"undefined"!=typeof b.getElementsByTagName?b.getElementsByTagName("*"):"undefined"!=typeof b.querySelectorAll?b.querySelectorAll("*"):[]
}function s(b){
xb.test(b.type)&&(b.defaultChecked=
b.checked)
}function J(b,g){
if(g in b)return g;
for(var c=g.charAt(0).toUpperCase()+g.slice(1),e=g,d=yb.length;
d--;
)if(g=yb[d]+c,g in b)return g;
return e
}function F(b,g){
return b=g||b,"none"===e.css(b,"display")||!e.contains(b.ownerDocument,b)
}function M(b,g){
for(var c,B,d=[],z=0,r=b.length;
z<r;
z++)c=b[z],c.style&&(d[z]=e._data(c,"olddisplay"),g?(!d[z]&&"none"===c.style.display&&(c.style.display=""),""===c.style.display&&F(c)&&(d[z]=e._data(c,"olddisplay",P(c.nodeName)))):(B=Q(c,"display"),!d[z]&&"none"!==
B&&e._data(c,"olddisplay",B)));
for(z=0;
z<r;
z++)if(c=b[z],c.style&&(!g||"none"===c.style.display||""===c.style.display))c.style.display=g?d[z]||"":"none";
return b
}function D(b,g,c){
return(b=vc.exec(g))?Math.max(0,b[1]-(c||0))+(b[2]||"px"):g
}function Xa(b,g,c,B){
g=c===(B?"border":"content")?4:"width"===g?1:0;
for(var d=0;
4>g;
g+=2)"margin"===c&&(d+=e.css(b,c+ea[g],!0)),B?("content"===c&&(d-=parseFloat(Q(b,"padding"+ea[g]))||0),"margin"!==c&&(d-=parseFloat(Q(b,"border"+ea[g]+"Width"))||0)):(d+=parseFloat(Q(b,
"padding"+ea[g]))||0,"padding"!==c&&(d+=parseFloat(Q(b,"border"+ea[g]+"Width"))||0));
return d
}function G(b,g,c){
var B="width"===g?b.offsetWidth:b.offsetHeight,d=!0,z=e.support.boxSizing&&"border-box"===e.css(b,"boxSizing");
if(0>=B||null==B){
B=Q(b,g);
if(0>B||null==B)B=b.style[g];
if(ya.test(B))return B;
d=z&&(e.support.boxSizingReliable||B===b.style[g]);
B=parseFloat(B)||0
}return B+Xa(b,g,c||(z?"border":"content"),d)+"px"
}function P(b){
if(Ya[b])return Ya[b];
var g=e("<"+b+">").appendTo(C.body),c=g.css("display");

g.remove();
if("none"===c||""===c){
la=C.body.appendChild(la||e.extend(C.createElement("iframe"),{
frameBorder:0,width:0,height:0
}));
if(!ma||!la.createElement)ma=(la.contentWindow||la.contentDocument).document,ma.write("<!doctype html><html><body>"),ma.close();
g=ma.body.appendChild(ma.createElement(b));
c=Q(g,"display");
C.body.removeChild(la)
}return Ya[b]=c,c
}function N(b,g,c,B){
var d;
if(e.isArray(g))e.each(g,function(g,e){
c||wc.test(b)?B(b,e):N(b+"["+("object"==typeof e?g:"")+"]",e,c,B)
});
else if(!c&&
"object"===e.type(g))for(d in g)N(b+"["+d+"]",g[d],c,B);
else B(b,g)
}function za(b){
return function(g,c){
"string"!=typeof g&&(c=g,g="*");
var d,y,z=g.toLowerCase().split(fa),r=0,l=z.length;
if(e.isFunction(c))for(;
r<l;
r++)d=z[r],(y=/^\+/.test(d))&&(d=d.substr(1)||"*"),d=b[d]=b[d]||[],d[y?"unshift":"push"](c)
}
}function na(b,g,x,e,d,z){
d=d||g.dataTypes[0];
z=z||{

};
z[d]=!0;
var r;
d=b[d];
for(var l=0,f=d?d.length:0,j=b===Za;
l<f&&(j||!r);
l++)r=d[l](g,x,e),"string"==typeof r&&(!j||z[r]?r=c:(g.dataTypes.unshift(r),
r=na(b,g,x,e,r,z)));
return(j||!r)&&!z["*"]&&(r=na(b,g,x,e,"*",z)),r
}function sa(b,g){
var x,d,y=e.ajaxSettings.flatOptions||{

};
for(x in g)g[x]!==c&&((y[x]?b:d||(d={

}))[x]=g[x]);
d&&e.extend(!0,b,d)
}function zb(){
try{
return new b.XMLHttpRequest
}catch(t){

}
}function Ab(){
return setTimeout(function(){
Aa=c
},0),Aa=e.now()
}function Bb(b,g,c){
var d,y=0,z=Ba.length,r=e.Deferred().always(function(){
delete l.elem
}),l=function(){
for(var g=Aa||Ab(),g=Math.max(0,f.startTime+f.duration-g),c=1-(g/f.duration||0),x=
0,e=f.tweens.length;
x<e;
x++)f.tweens[x].run(c);
return r.notifyWith(b,[f,c,g]),1>c&&e?g:(r.resolveWith(b,[f]),!1)
},f=r.promise({
elem:b,props:e.extend({

},g),opts:e.extend(!0,{
specialEasing:{

}
},c),originalProperties:g,originalOptions:c,startTime:Aa||Ab(),duration:c.duration,tweens:[],createTween:function(g,c){
var x=e.Tween(b,f.opts,g,c,f.opts.specialEasing[g]||f.opts.easing);
return f.tweens.push(x),x
},stop:function(g){
for(var c=0,x=g?f.tweens.length:0;
c<x;
c++)f.tweens[c].run(1);
return g?r.resolveWith(b,
[f,g]):r.rejectWith(b,[f,g]),this
}
});
g=f.props;
c=f.opts.specialEasing;
var j,n,s,m;
for(d in g)if(j=e.camelCase(d),n=c[j],s=g[d],e.isArray(s)&&(n=s[1],s=g[d]=s[0]),d!==j&&(g[j]=s,delete g[d]),(m=e.cssHooks[j])&&"expand"in m)for(d in s=m.expand(s),delete g[j],s)d in g||(g[d]=s[d],c[d]=n);
else c[j]=n;
for(;
y<z;
y++)if(d=Ba[y].call(f,b,g,f.opts))return d;
var q=f;
e.each(g,function(b,t){
for(var g=(ta[b]||[]).concat(ta["*"]),c=0,x=g.length;
c<x&&!g[c].call(q,b,t);
c++);

});
return e.isFunction(f.opts.start)&&f.opts.start.call(b,
f),e.fx.timer(e.extend(l,{
anim:f,queue:f.opts.queue,elem:b
})),f.progress(f.opts.progress).done(f.opts.done,f.opts.complete).fail(f.opts.fail).always(f.opts.always)
}function S(b,g,c,e,d){
return new S.prototype.init(b,g,c,e,d)
}function Ca(b,g){
var c,e={
height:b
},d=0;
for(g=g?1:0;
4>d;
d+=2-g)c=ea[d],e["margin"+c]=e["padding"+c]=b;
return g&&(e.opacity=e.width=b),e
}function Cb(b){
return e.isWindow(b)?b:9===b.nodeType?b.defaultView||b.parentWindow:!1
}var Db,Da,C=b.document,yc=b.location,zc=b.navigator,Ac=
b.jQuery,Bc=b.$,Eb=Array.prototype.push,aa=Array.prototype.slice,Fb=Array.prototype.indexOf,Cc=Object.prototype.toString,$a=Object.prototype.hasOwnProperty,ab=String.prototype.trim,e=function(b,g){
return new e.fn.init(b,g,Db)
},Ea=/[\-+]?(?:\d*\.|)\d+(?:[eE][\-+]?\d+|)/.source,Dc=/\S/,fa=/\s+/,Ec=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,Fc=/^(?:[^#<]*(<[\w\W]+>)[^>]*$|#([\w\-]*)$)/,Gb=/^<(\w+)\s*\/?>(?:<\/\1>|)$/,Gc=/^[\],:{

}\s]*$/,Hc=/(?:^|:|,)(?:\s*\[)+/g,Ic=/\\(?:["\\\/bfnrt]|u[\da-fA-F]{
4
})/g,Jc=/"[^"\\\r\n]*"|true|false|null|-?(?:\d\d*\.|)\d+(?:[eE][\-+]?\d+|)/g,
Kc=/^-ms-/,Lc=/-([\da-z])/gi,Mc=function(b,g){
return(g+"").toUpperCase()
},Fa=function(){
C.addEventListener?(C.removeEventListener("DOMContentLoaded",Fa,!1),e.ready()):"complete"===C.readyState&&(C.detachEvent("onreadystatechange",Fa),e.ready())
},Hb={

};
e.fn=e.prototype={
constructor:e,init:function(b,g,x){
var d,y;
if(!b)return this;
if(b.nodeType)return this.context=this[0]=b,this.length=1,this;
if("string"==typeof b){
"<"===b.charAt(0)&&">"===b.charAt(b.length-1)&&3<=b.length?d=[null,b,null]:d=Fc.exec(b);

if(d&&(d[1]||!g)){
if(d[1])return g=g instanceof e?g[0]:g,y=g&&g.nodeType?g.ownerDocument||g:C,b=e.parseHTML(d[1],y,!0),Gb.test(d[1])&&e.isPlainObject(g)&&this.attr.call(b,g,!0),e.merge(this,b);
if((g=C.getElementById(d[2]))&&g.parentNode){
if(g.id!==d[2])return x.find(b);
this.length=1;
this[0]=g
}return this.context=C,this.selector=b,this
}return!g||g.jquery?(g||x).find(b):this.constructor(g).find(b)
}return e.isFunction(b)?x.ready(b):(b.selector!==c&&(this.selector=b.selector,this.context=b.context),e.makeArray(b,
this))
},selector:"",jquery:"1.8.2",length:0,size:function(){
return this.length
},toArray:function(){
return aa.call(this)
},get:function(b){
return null==b?this.toArray():0>b?this[this.length+b]:this[b]
},pushStack:function(b,g,c){
b=e.merge(this.constructor(),b);
return b.prevObject=this,b.context=this.context,"find"===g?b.selector=this.selector+(this.selector?" ":"")+c:g&&(b.selector=this.selector+"."+g+"("+c+")"),b
},each:function(b,g){
return e.each(this,b,g)
},ready:function(b){
return e.ready.promise().done(b),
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
return this.pushStack(e.map(this,function(g,c){
return b.call(g,c,g)
}))
},end:function(){
return this.prevObject||this.constructor(null)
},push:Eb,sort:[].sort,splice:[].splice
};
e.fn.init.prototype=e.fn;
e.extend=e.fn.extend=function(){
var b,
g,x,d,y,z,r=arguments[0]||{

},f=1,l=arguments.length,j=!1;
"boolean"==typeof r&&(j=r,r=arguments[1]||{

},f=2);
"object"!=typeof r&&!e.isFunction(r)&&(r={

});
for(l===f&&(r=this,--f);
f<l;
f++)if(null!=(b=arguments[f]))for(g in b)x=r[g],d=b[g],r!==d&&(j&&d&&(e.isPlainObject(d)||(y=e.isArray(d)))?(y?(y=!1,z=x&&e.isArray(x)?x:[]):z=x&&e.isPlainObject(x)?x:{

},r[g]=e.extend(j,z,d)):d!==c&&(r[g]=d));
return r
};
e.extend({
noConflict:function(t){
return b.$===e&&(b.$=Bc),t&&b.jQuery===e&&(b.jQuery=Ac),e
},isReady:!1,
readyWait:1,holdReady:function(b){
b?e.readyWait++:e.ready(!0)
},ready:function(b){
if(!(!0===b?--e.readyWait:e.isReady)){
if(!C.body)return setTimeout(e.ready,1);
e.isReady=!0;
!0!==b&&0<--e.readyWait||(Da.resolveWith(C,[e]),e.fn.trigger&&e(C).trigger("ready").off("ready"))
}
},isFunction:function(b){
return"function"===e.type(b)
},isArray:Array.isArray||function(b){
return"array"===e.type(b)
},isWindow:function(b){
return null!=b&&b==b.window
},isNumeric:function(b){
return!isNaN(parseFloat(b))&&isFinite(b)
},
type:function(b){
return null==b?String(b):Hb[Cc.call(b)]||"object"
},isPlainObject:function(b){
if(!b||"object"!==e.type(b)||b.nodeType||e.isWindow(b))return!1;
try{
if(b.constructor&&!$a.call(b,"constructor")&&!$a.call(b.constructor.prototype,"isPrototypeOf"))return!1
}catch(g){
return!1
}for(var x in b);
return x===c||$a.call(b,x)
},isEmptyObject:function(b){
for(var g in b)return!1;
return!0
},error:function(b){
throw Error(b);

},parseHTML:function(b,g,c){
var d;
return!b||"string"!=typeof b?null:("boolean"==
typeof g&&(c=g,g=0),g=g||C,(d=Gb.exec(b))?[g.createElement(d[1])]:(d=e.buildFragment([b],g,c?null:[]),e.merge([],(d.cacheable?e.clone(d.fragment):d.fragment).childNodes)))
},parseJSON:function(t){
if(!t||"string"!=typeof t)return null;
t=e.trim(t);
if(b.JSON&&b.JSON.parse)return b.JSON.parse(t);
if(Gc.test(t.replace(Ic,"@").replace(Jc,"]").replace(Hc,"")))return(new Function("return "+t))();
e.error("Invalid JSON: "+t)
},parseXML:function(t){
var g,x;
if(!t||"string"!=typeof t)return null;
try{
b.DOMParser?
(x=new DOMParser,g=x.parseFromString(t,"text/xml")):(g=new ActiveXObject("Microsoft.XMLDOM"),g.async="false",g.loadXML(t))
}catch(d){
g=c
}return(!g||!g.documentElement||g.getElementsByTagName("parsererror").length)&&e.error("Invalid XML: "+t),g
},noop:function(){

},globalEval:function(t){
t&&Dc.test(t)&&(b.execScript||function(t){
b.eval.call(b,t)
})(t)
},camelCase:function(b){
return b.replace(Kc,"ms-").replace(Lc,Mc)
},nodeName:function(b,g){
return b.nodeName&&b.nodeName.toLowerCase()===g.toLowerCase()
},
each:function(b,g,x){
var d,y=0,z=b.length,r=z===c||e.isFunction(b);
if(x)if(r)for(d in b){
if(!1===g.apply(b[d],x))break
}else for(;
y<z&&!1!==g.apply(b[y++],x);
);
else if(r)for(d in b){
if(!1===g.call(b[d],d,b[d]))break
}else for(;
y<z&&!1!==g.call(b[y],y,b[y++]);
);
return b
},trim:ab&&!ab.call("\ufeff\u00a0")?function(b){
return null==b?"":ab.call(b)
}:function(b){
return null==b?"":(b+"").replace(Ec,"")
},makeArray:function(b,g){
var c,d=g||[];
return null!=b&&(c=e.type(b),null==b.length||"string"===c||"function"===
c||"regexp"===c||e.isWindow(b)?Eb.call(d,b):e.merge(d,b)),d
},inArray:function(b,g,c){
var e;
if(g){
if(Fb)return Fb.call(g,b,c);
e=g.length;
for(c=c?0>c?Math.max(0,e+c):c:0;
c<e;
c++)if(c in g&&g[c]===b)return c
}return-1
},merge:function(b,g){
var x=g.length,e=b.length,d=0;
if("number"==typeof x)for(;
d<x;
d++)b[e++]=g[d];
else for(;
g[d]!==c;
)b[e++]=g[d++];
return b.length=e,b
},grep:function(b,g,c){
var e,d=[],z=0,r=b.length;
for(c=!!c;
z<r;
z++)e=!!g(b[z],z),c!==e&&d.push(b[z]);
return d
},map:function(b,g,x){
var d,
y,z=[],r=0,f=b.length;
if(b instanceof e||f!==c&&"number"==typeof f&&(0<f&&b[0]&&b[f-1]||0===f||e.isArray(b)))for(;
r<f;
r++)d=g(b[r],r,x),null!=d&&(z[z.length]=d);
else for(y in b)d=g(b[y],y,x),null!=d&&(z[z.length]=d);
return z.concat.apply([],z)
},guid:1,proxy:function(b,g){
var x,d,y;
return"string"==typeof g&&(x=b[g],g=b,b=x),e.isFunction(b)?(d=aa.call(arguments,2),y=function(){
return b.apply(g,d.concat(aa.call(arguments)))
},y.guid=b.guid=b.guid||e.guid++,y):c
},access:function(b,g,x,d,y,z,r){
var f,l=
null==x,j=0,n=b.length;
if(x&&"object"==typeof x){
for(j in x)e.access(b,g,j,x[j],1,z,d);
y=1
}else if(d!==c){
f=r===c&&e.isFunction(d);
l&&(f?(f=g,g=function(b,t,g){
return f.call(e(b),g)
}):(g.call(b,d),g=null));
if(g)for(;
j<n;
j++)g(b[j],x,f?d.call(b[j],j,g(b[j],x)):d,r);
y=1
}return y?b:l?g.call(b):n?g(b[0],x):z
},now:function(){
return(new Date).getTime()
}
});
e.ready.promise=function(t){
if(!Da)if(Da=e.Deferred(),"complete"===C.readyState)setTimeout(e.ready,1);
else if(C.addEventListener)C.addEventListener("DOMContentLoaded",
Fa,!1),b.addEventListener("load",e.ready,!1);
else{
C.attachEvent("onreadystatechange",Fa);
b.attachEvent("onload",e.ready);
var g=!1;
try{
g=null==b.frameElement&&C.documentElement
}catch(c){

}g&&g.doScroll&&function y(){
if(!e.isReady){
try{
g.doScroll("left")
}catch(b){
return setTimeout(y,50)
}e.ready()
}
}()
}return Da.promise(t)
};
e.each("Boolean Number String Function Array Date RegExp Object".split(" "),function(b,g){
Hb["[object "+g+"]"]=g.toLowerCase()
});
Db=e(C);
var Ib={

};
e.Callbacks=function(b){
var g;
if("string"==
typeof b){
if(!(g=Ib[b])){
g=b;
var x=Ib[g]={

};
g=(e.each(g.split(fa),function(b,t){
x[t]=!0
}),x)
}
}else g=e.extend({

},b);
b=g;
var d,y,z,r,f,l,j=[],n=!b.once&&[],s=function(g){
d=b.memory&&g;
y=!0;
l=r||0;
r=0;
f=j.length;
for(z=!0;
j&&l<f;
l++)if(!1===j[l].apply(g[0],g[1])&&b.stopOnFalse){
d=!1;
break
}z=!1;
j&&(n?n.length&&s(n.shift()):d?j=[]:m.disable())
},m={
add:function(){
if(j){
var g=j.length;
(function xc(g){
e.each(g,function(g,c){
var x=e.type(c);
"function"===x&&(!b.unique||!m.has(c))?j.push(c):c&&c.length&&"string"!==
x&&xc(c)
})
})(arguments);
z?f=j.length:d&&(r=g,s(d))
}return this
},remove:function(){
return j&&e.each(arguments,function(b,t){
for(var g;
-1<(g=e.inArray(t,j,g));
)j.splice(g,1),z&&(g<=f&&f--,g<=l&&l--)
}),this
},has:function(b){
return-1<e.inArray(b,j)
},empty:function(){
return j=[],this
},disable:function(){
return j=n=d=c,this
},disabled:function(){
return!j
},lock:function(){
return n=c,d||m.disable(),this
},locked:function(){
return!n
},fireWith:function(b,t){
return t=t||[],t=[b,t.slice?t.slice():t],j&&(!y||n)&&
(z?n.push(t):s(t)),this
},fire:function(){
return m.fireWith(this,arguments),this
},fired:function(){
return!!y
}
};
return m
};
e.extend({
Deferred:function(b){
var g=[["resolve","done",e.Callbacks("once memory"),"resolved"],["reject","fail",e.Callbacks("once memory"),"rejected"],["notify","progress",e.Callbacks("memory")]],c="pending",d={
state:function(){
return c
},always:function(){
return y.done(arguments).fail(arguments),this
},then:function(){
var b=arguments;
return e.Deferred(function(t){
e.each(g,function(g,
c){
var d=c[0],x=b[g];
y[c[1]](e.isFunction(x)?function(){
var b=x.apply(this,arguments);
b&&e.isFunction(b.promise)?b.promise().done(t.resolve).fail(t.reject).progress(t.notify):t[d+"With"](this===y?t:this,[b])
}:t[d])
});
b=null
}).promise()
},promise:function(b){
return null!=b?e.extend(b,d):d
}
},y={

};
return d.pipe=d.then,e.each(g,function(b,t){
var e=t[2],f=t[3];
d[t[1]]=e.add;
f&&e.add(function(){
c=f
},g[b^1][2].disable,g[2][2].lock);
y[t[0]]=e.fire;
y[t[0]+"With"]=e.fireWith
}),d.promise(y),b&&b.call(y,y),y
},
when:function(b){
var g=0,c=aa.call(arguments),d=c.length,y=1!==d||b&&e.isFunction(b.promise)?d:0,z=1===y?b:e.Deferred(),r=function(b,t,g){
return function(c){
t[b]=this;
g[b]=1<arguments.length?aa.call(arguments):c;
g===f?z.notifyWith(t,g):--y||z.resolveWith(t,g)
}
},f,l,j;
if(1<d){
f=Array(d);
l=Array(d);
for(j=Array(d);
g<d;
g++)c[g]&&e.isFunction(c[g].promise)?c[g].promise().done(r(g,j,c)).fail(z.reject).progress(r(g,l,f)):--y
}return y||z.resolveWith(j,c),z.promise()
}
});
var Nc=e,bb,O,Ga,ga,Ha,Ia,T,ha,Ja,cb,
ua,Jb,K=C.createElement("div");
K.setAttribute("className","t");
K.innerHTML="  <link/><table></table><a href='/a'>a</a><input type='checkbox'/>";
Ga=K.getElementsByTagName("*");
ga=K.getElementsByTagName("a")[0];
ga.style.cssText="top:1px;
float:left;
opacity:.5";
if(!Ga||!Ga.length)bb={

};
else{
Ha=C.createElement("select");
Ia=Ha.appendChild(C.createElement("option"));
T=K.getElementsByTagName("input")[0];
O={
leadingWhitespace:3===K.firstChild.nodeType,tbody:!K.getElementsByTagName("tbody").length,htmlSerialize:!!K.getElementsByTagName("link").length,
style:/top/.test(ga.getAttribute("style")),hrefNormalized:"/a"===ga.getAttribute("href"),opacity:/^0.5/.test(ga.style.opacity),cssFloat:!!ga.style.cssFloat,checkOn:"on"===T.value,optSelected:Ia.selected,getSetAttribute:"t"!==K.className,enctype:!!C.createElement("form").enctype,html5Clone:"<:nav></:nav>"!==C.createElement("nav").cloneNode(!0).outerHTML,boxModel:"CSS1Compat"===C.compatMode,submitBubbles:!0,changeBubbles:!0,focusinBubbles:!1,deleteExpando:!0,noCloneEvent:!0,inlineBlockNeedsLayout:!1,
shrinkWrapBlocks:!1,reliableMarginRight:!0,boxSizingReliable:!0,pixelPosition:!1
};
T.checked=!0;
O.noCloneChecked=T.cloneNode(!0).checked;
Ha.disabled=!0;
O.optDisabled=!Ia.disabled;
try{
delete K.test
}catch(Pd){
O.deleteExpando=!1
}!K.addEventListener&&K.attachEvent&&K.fireEvent&&(K.attachEvent("onclick",Jb=function(){
O.noCloneEvent=!1
}),K.cloneNode(!0).fireEvent("onclick"),K.detachEvent("onclick",Jb));
T=C.createElement("input");
T.value="t";
T.setAttribute("type","radio");
O.radioValue="t"===T.value;
T.setAttribute("checked",
"checked");
T.setAttribute("name","t");
K.appendChild(T);
ha=C.createDocumentFragment();
ha.appendChild(K.lastChild);
O.checkClone=ha.cloneNode(!0).cloneNode(!0).lastChild.checked;
O.appendChecked=T.checked;
ha.removeChild(T);
ha.appendChild(K);
if(K.attachEvent)for(cb in{
submit:!0,change:!0,focusin:!0
})Ja="on"+cb,(ua=Ja in K)||(K.setAttribute(Ja,"return;
"),ua="function"==typeof K[Ja]),O[cb+"Bubbles"]=ua;
bb=(e(function(){
var t,g,c,d,e=C.getElementsByTagName("body")[0];
e&&(t=C.createElement("div"),t.style.cssText=
"visibility:hidden;
border:0;
width:0;
height:0;
position:static;
top:0;
margin-top:1px",e.insertBefore(t,e.firstChild),g=C.createElement("div"),t.appendChild(g),g.innerHTML="<table><tr><td></td><td>t</td></tr></table>",c=g.getElementsByTagName("td"),c[0].style.cssText="padding:0;
margin:0;
border:0;
display:none",ua=0===c[0].offsetHeight,c[0].style.display="",c[1].style.display="none",O.reliableHiddenOffsets=ua&&0===c[0].offsetHeight,g.innerHTML="",g.style.cssText="box-sizing:border-box;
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
O.boxSizing=4===g.offsetWidth,O.doesNotIncludeMarginInBodyOffset=1!==e.offsetTop,b.getComputedStyle&&(O.pixelPosition="1%"!==(b.getComputedStyle(g,null)||{

}).top,O.boxSizingReliable="4px"===(b.getComputedStyle(g,null)||{
width:"4px"
}).width,d=C.createElement("div"),d.style.cssText=g.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
",d.style.marginRight=d.style.width="0",g.style.width="1px",g.appendChild(d),O.reliableMarginRight=!parseFloat((b.getComputedStyle(d,null)||{

}).marginRight)),
"undefined"!=typeof g.style.zoom&&(g.innerHTML="",g.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
width:1px;
padding:1px;
display:inline;
zoom:1",O.inlineBlockNeedsLayout=3===g.offsetWidth,g.style.display="block",g.style.overflow="visible",g.innerHTML="<div></div>",g.firstChild.style.width="5px",O.shrinkWrapBlocks=3!==g.offsetWidth,t.style.zoom=1),e.removeChild(t))
}),ha.removeChild(K),Ga=ga=Ha=Ia=T=ha=K=null,O)
}Nc.support=bb;
var tc=/(?:\{
[\s\S]*\
}|\[[\s\S]*\])$/,sc=/([A-Z])/g;

e.extend({
cache:{

},deletedIds:[],uuid:0,expando:"jQuery"+(e.fn.jquery+Math.random()).replace(/\D/g,""),noData:{
embed:!0,object:"clsid:D27CDB6E-AE6D-11cf-96B8-444553540000",applet:!0
},hasData:function(b){
return b=b.nodeType?e.cache[b[e.expando]]:b[e.expando],!!b&&!f(b)
},data:function(b,g,d,B){
if(e.acceptData(b)){
var y,z,r=e.expando,f="string"==typeof g,l=b.nodeType,j=l?e.cache:b,n=l?b[r]:b[r]&&r;
if(n&&j[n]&&(B||j[n].data)||!(f&&d===c)){
n||(l?b[r]=n=e.deletedIds.pop()||e.guid++:n=r);
j[n]||(j[n]={

},
l||(j[n].toJSON=e.noop));
if("object"==typeof g||"function"==typeof g)B?j[n]=e.extend(j[n],g):j[n].data=e.extend(j[n].data,g);
return y=j[n],B||(y.data||(y.data={

}),y=y.data),d!==c&&(y[e.camelCase(g)]=d),f?(z=y[g],null==z&&(z=y[e.camelCase(g)])):z=y,z
}
}
},removeData:function(b,g,c){
if(e.acceptData(b)){
var d,y,z,r=b.nodeType,l=r?e.cache:b,j=r?b[e.expando]:e.expando;
if(l[j]){
if(g&&(d=c?l[j]:l[j].data)){
e.isArray(g)||(g in d?g=[g]:(g=e.camelCase(g),g in d?g=[g]:g=g.split(" ")));
y=0;
for(z=g.length;
y<z;
y++)delete d[g[y]];

if(!(c?f:e.isEmptyObject)(d))return
}if(c||!(delete l[j].data,!f(l[j])))r?e.cleanData([b],!0):e.support.deleteExpando||l!=l.window?delete l[j]:l[j]=null
}
}
},_data:function(b,g,c){
return e.data(b,g,c,!0)
},acceptData:function(b){
var g=b.nodeName&&e.noData[b.nodeName.toLowerCase()];
return!g||!0!==g&&b.getAttribute("classid")===g
}
});
e.fn.extend({
data:function(b,g){
var x,B,y,z,r,f=this[0],l=0,j=null;
if(b===c){
if(this.length&&(j=e.data(f),1===f.nodeType&&!e._data(f,"parsedAttrs"))){
y=f.attributes;
for(r=y.length;
l<
r;
l++)z=y[l].name,z.indexOf("data-")||(z=e.camelCase(z.substring(5)),d(f,z,j[z]));
e._data(f,"parsedAttrs",!0)
}return j
}return"object"==typeof b?this.each(function(){
e.data(this,b)
}):(x=b.split(".",2),x[1]=x[1]?"."+x[1]:"",B=x[1]+"!",e.access(this,function(g){
if(g===c)return j=this.triggerHandler("getData"+B,[x[0]]),j===c&&f&&(j=e.data(f,b),j=d(f,b,j)),j===c&&x[1]?this.data(x[0]):j;
x[1]=g;
this.each(function(){
var c=e(this);
c.triggerHandler("setData"+B,x);
e.data(this,b,g);
c.triggerHandler("changeData"+
B,x)
})
},null,g,1<arguments.length,null,!1))
},removeData:function(b){
return this.each(function(){
e.removeData(this,b)
})
}
});
e.extend({
queue:function(b,g,c){
var d;
if(b)return g=(g||"fx")+"queue",d=e._data(b,g),c&&(!d||e.isArray(c)?d=e._data(b,g,e.makeArray(c)):d.push(c)),d||[]
},dequeue:function(b,g){
g=g||"fx";
var c=e.queue(b,g),d=c.length,y=c.shift(),z=e._queueHooks(b,g),r=function(){
e.dequeue(b,g)
};
"inprogress"===y&&(y=c.shift(),d--);
y&&("fx"===g&&c.unshift("inprogress"),delete z.stop,y.call(b,r,z));

!d&&z&&z.empty.fire()
},_queueHooks:function(b,g){
var c=g+"queueHooks";
return e._data(b,c)||e._data(b,c,{
empty:e.Callbacks("once memory").add(function(){
e.removeData(b,g+"queue",!0);
e.removeData(b,c,!0)
})
})
}
});
e.fn.extend({
queue:function(b,g){
var d=2;
return"string"!=typeof b&&(g=b,b="fx",d--),arguments.length<d?e.queue(this[0],b):g===c?this:this.each(function(){
var c=e.queue(this,b,g);
e._queueHooks(this,b);
"fx"===b&&"inprogress"!==c[0]&&e.dequeue(this,b)
})
},dequeue:function(b){
return this.each(function(){
e.dequeue(this,
b)
})
},delay:function(b,g){
return b=e.fx?e.fx.speeds[b]||b:b,g=g||"fx",this.queue(g,function(g,c){
var d=setTimeout(g,b);
c.stop=function(){
clearTimeout(d)
}
})
},clearQueue:function(b){
return this.queue(b||"fx",[])
},promise:function(b,g){
var d,B=1,y=e.Deferred(),z=this,r=this.length,f=function(){
--B||y.resolveWith(z,[z])
};
"string"!=typeof b&&(g=b,b=c);
for(b=b||"fx";
r--;
)(d=e._data(z[r],b+"queueHooks"))&&d.empty&&(B++,d.empty.add(f));
return f(),y.promise(g)
}
});
var ba,Kb,Lb,Mb=/[\t\r\n]/g,Oc=/\r/g,Pc=/^(?:button|input)$/i,
Qc=/^(?:button|input|object|select|textarea)$/i,Rc=/^a(?:rea|)$/i,Nb=/^(?:autofocus|autoplay|async|checked|controls|defer|disabled|hidden|loop|multiple|open|readonly|required|scoped|selected)$/i,Ob=e.support.getSetAttribute;
e.fn.extend({
attr:function(b,g){
return e.access(this,e.attr,b,g,1<arguments.length)
},removeAttr:function(b){
return this.each(function(){
e.removeAttr(this,b)
})
},prop:function(b,g){
return e.access(this,e.prop,b,g,1<arguments.length)
},removeProp:function(b){
return b=e.propFix[b]||
b,this.each(function(){
try{
this[b]=c,delete this[b]
}catch(g){

}
})
},addClass:function(b){
var g,c,d,y,z,r,f;
if(e.isFunction(b))return this.each(function(g){
e(this).addClass(b.call(this,g,this.className))
});
if(b&&"string"==typeof b){
g=b.split(fa);
c=0;
for(d=this.length;
c<d;
c++)if(y=this[c],1===y.nodeType)if(!y.className&&1===g.length)y.className=b;
else{
z=" "+y.className+" ";
r=0;
for(f=g.length;
r<f;
r++)0>z.indexOf(" "+g[r]+" ")&&(z+=g[r]+" ");
y.className=e.trim(z)
}
}return this
},removeClass:function(b){
var g,
d,B,y,z,r,f;
if(e.isFunction(b))return this.each(function(g){
e(this).removeClass(b.call(this,g,this.className))
});
if(b&&"string"==typeof b||b===c){
g=(b||"").split(fa);
r=0;
for(f=this.length;
r<f;
r++)if(B=this[r],1===B.nodeType&&B.className){
d=(" "+B.className+" ").replace(Mb," ");
y=0;
for(z=g.length;
y<z;
y++)for(;
0<=d.indexOf(" "+g[y]+" ");
)d=d.replace(" "+g[y]+" "," ");
B.className=b?e.trim(d):""
}
}return this
},toggleClass:function(b,g){
var c=typeof b,d="boolean"==typeof g;
return e.isFunction(b)?this.each(function(c){
e(this).toggleClass(b.call(this,
c,this.className,g),g)
}):this.each(function(){
if("string"===c)for(var y,f=0,r=e(this),l=g,j=b.split(fa);
y=j[f++];
)l=d?l:!r.hasClass(y),r[l?"addClass":"removeClass"](y);
else if("undefined"===c||"boolean"===c)this.className&&e._data(this,"__className__",this.className),this.className=this.className||!1===b?"":e._data(this,"__className__")||""
})
},hasClass:function(b){
b=" "+b+" ";
for(var g=0,c=this.length;
g<c;
g++)if(1===this[g].nodeType&&0<=(" "+this[g].className+" ").replace(Mb," ").indexOf(b))return!0;

return!1
},val:function(b){
var g,d,B,y=this[0];
if(arguments.length)return B=e.isFunction(b),this.each(function(d){
var x,y=e(this);
if(1===this.nodeType&&(B?x=b.call(this,d,y.val()):x=b,null==x?x="":"number"==typeof x?x+="":e.isArray(x)&&(x=e.map(x,function(b){
return null==b?"":b+""
})),g=e.valHooks[this.type]||e.valHooks[this.nodeName.toLowerCase()],!g||!("set"in g)||g.set(this,x,"value")===c))this.value=x
});
if(y)return g=e.valHooks[y.type]||e.valHooks[y.nodeName.toLowerCase()],g&&"get"in g&&(d=g.get(y,
"value"))!==c?d:(d=y.value,"string"==typeof d?d.replace(Oc,""):null==d?"":d)
}
});
e.extend({
valHooks:{
option:{
get:function(b){
var g=b.attributes.value;
return!g||g.specified?b.value:b.text
}
},select:{
get:function(b){
var g,c,d=b.selectedIndex,y=[],f=b.options,r="select-one"===b.type;
if(0>d)return null;
b=r?d:0;
for(c=r?d+1:f.length;
b<c;
b++)if(g=f[b],g.selected&&(e.support.optDisabled?!g.disabled:null===g.getAttribute("disabled"))&&(!g.parentNode.disabled||!e.nodeName(g.parentNode,"optgroup"))){
g=e(g).val();

if(r)return g;
y.push(g)
}return r&&!y.length&&f.length?e(f[d]).val():y
},set:function(b,g){
var c=e.makeArray(g);
return e(b).find("option").each(function(){
this.selected=0<=e.inArray(e(this).val(),c)
}),c.length||(b.selectedIndex=-1),c
}
}
},attrFn:{

},attr:function(b,g,d,B){
var y,f,r=b.nodeType;
if(b&&!(3===r||8===r||2===r)){
if(B&&e.isFunction(e.fn[g]))return e(b)[g](d);
if("undefined"==typeof b.getAttribute)return e.prop(b,g,d);
(B=1!==r||!e.isXMLDoc(b))&&(g=g.toLowerCase(),f=e.attrHooks[g]||(Nb.test(g)?Kb:
ba));
if(d!==c){
if(null===d){
e.removeAttr(b,g);
return
}return f&&"set"in f&&B&&(y=f.set(b,d,g))!==c?y:(b.setAttribute(g,d+""),d)
}return f&&"get"in f&&B&&null!==(y=f.get(b,g))?y:(y=b.getAttribute(g),null===y?c:y)
}
},removeAttr:function(b,g){
var c,d,y,f,r=0;
if(g&&1===b.nodeType)for(d=g.split(fa);
r<d.length;
r++)(y=d[r])&&(c=e.propFix[y]||y,f=Nb.test(y),f||e.attr(b,y,""),b.removeAttribute(Ob?y:c),f&&c in b&&(b[c]=!1))
},attrHooks:{
type:{
set:function(b,g){
if(Pc.test(b.nodeName)&&b.parentNode)e.error("type property can't be changed");

else if(!e.support.radioValue&&"radio"===g&&e.nodeName(b,"input")){
var c=b.value;
return b.setAttribute("type",g),c&&(b.value=c),g
}
}
},value:{
get:function(b,g){
return ba&&e.nodeName(b,"button")?ba.get(b,g):g in b?b.value:null
},set:function(b,g,c){
if(ba&&e.nodeName(b,"button"))return ba.set(b,g,c);
b.value=g
}
}
},propFix:{
tabindex:"tabIndex",readonly:"readOnly","for":"htmlFor","class":"className",maxlength:"maxLength",cellspacing:"cellSpacing",cellpadding:"cellPadding",rowspan:"rowSpan",colspan:"colSpan",
usemap:"useMap",frameborder:"frameBorder",contenteditable:"contentEditable"
},prop:function(b,g,d){
var B,y,f,r=b.nodeType;
if(b&&!(3===r||8===r||2===r))return f=1!==r||!e.isXMLDoc(b),f&&(g=e.propFix[g]||g,y=e.propHooks[g]),d!==c?y&&"set"in y&&(B=y.set(b,d,g))!==c?B:b[g]=d:y&&"get"in y&&null!==(B=y.get(b,g))?B:b[g]
},propHooks:{
tabIndex:{
get:function(b){
var g=b.getAttributeNode("tabindex");
return g&&g.specified?parseInt(g.value,10):Qc.test(b.nodeName)||Rc.test(b.nodeName)&&b.href?0:c
}
}
}
});
Kb={
get:function(b,
g){
var d,B=e.prop(b,g);
return!0===B||"boolean"!=typeof B&&(d=b.getAttributeNode(g))&&!1!==d.nodeValue?g.toLowerCase():c
},set:function(b,g,c){
var d;
return!1===g?e.removeAttr(b,c):(d=e.propFix[c]||c,d in b&&(b[d]=!0),b.setAttribute(c,c.toLowerCase())),c
}
};
Ob||(Lb={
name:!0,id:!0,coords:!0
},ba=e.valHooks.button={
get:function(b,g){
var d;
return d=b.getAttributeNode(g),d&&(Lb[g]?""!==d.value:d.specified)?d.value:c
},set:function(b,g,c){
var d=b.getAttributeNode(c);
return d||(d=C.createAttribute(c),b.setAttributeNode(d)),
d.value=g+""
}
},e.each(["width","height"],function(b,g){
e.attrHooks[g]=e.extend(e.attrHooks[g],{
set:function(b,t){
if(""===t)return b.setAttribute(g,"auto"),t
}
})
}),e.attrHooks.contenteditable={
get:ba.get,set:function(b,g,c){
""===g&&(g="false");
ba.set(b,g,c)
}
});
e.support.hrefNormalized||e.each(["href","src","width","height"],function(b,g){
e.attrHooks[g]=e.extend(e.attrHooks[g],{
get:function(b){
b=b.getAttribute(g,2);
return null===b?c:b
}
})
});
e.support.style||(e.attrHooks.style={
get:function(b){
return b.style.cssText.toLowerCase()||
c
},set:function(b,g){
return b.style.cssText=g+""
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
set:function(b,g){
if(e.isArray(g))return b.checked=0<=e.inArray(e(b).val(),g)
}
})
});
var db=/^(?:textarea|input|select)$/i,Pb=/^([^\.]*|)(?:\.(.+)|)$/,Sc=/(?:^|\s)hover(\.\S+|)\b/,Tc=/^key/,Uc=/^(?:mouse|contextmenu)|click/,Qb=/^(?:focusinfocus|focusoutblur)$/,Rb=function(b){
return e.event.special.hover?b:b.replace(Sc,"mouseenter$1 mouseleave$1")
};
e.event={
add:function(b,g,d,B,y){
var f,r,l,j,n,s,m,q,u;
if(!(3===b.nodeType||8===b.nodeType||!g||!d||!(f=e._data(b)))){
d.handler&&(m=d,d=m.handler,y=m.selector);

d.guid||(d.guid=e.guid++);
(l=f.events)||(f.events=l={

});
(r=f.handle)||(f.handle=r=function(b){
return"undefined"!=typeof e&&(!b||e.event.triggered!==b.type)?e.event.dispatch.apply(r.elem,arguments):c
},r.elem=b);
g=e.trim(Rb(g)).split(" ");
for(f=0;
f<g.length;
f++){
j=Pb.exec(g[f])||[];
n=j[1];
s=(j[2]||"").split(".").sort();
u=e.event.special[n]||{

};
n=(y?u.delegateType:u.bindType)||n;
u=e.event.special[n]||{

};
j=e.extend({
type:n,origType:j[1],data:B,handler:d,guid:d.guid,selector:y,needsContext:y&&e.expr.match.needsContext.test(y),
namespace:s.join(".")
},m);
q=l[n];
if(!q&&(q=l[n]=[],q.delegateCount=0,!u.setup||!1===u.setup.call(b,B,s,r)))b.addEventListener?b.addEventListener(n,r,!1):b.attachEvent&&b.attachEvent("on"+n,r);
u.add&&(u.add.call(b,j),j.handler.guid||(j.handler.guid=d.guid));
y?q.splice(q.delegateCount++,0,j):q.push(j);
e.event.global[n]=!0
}b=null
}
},global:{

},remove:function(b,g,c,d,f){
var l,r,j,n,s,m,q,u,p,v,A=e.hasData(b)&&e._data(b);
if(A&&(q=A.events)){
g=e.trim(Rb(g||"")).split(" ");
for(l=0;
l<g.length;
l++)if(r=Pb.exec(g[l])||
[],j=n=r[1],r=r[2],j){
u=e.event.special[j]||{

};
j=(d?u.delegateType:u.bindType)||j;
p=q[j]||[];
s=p.length;
r=r?RegExp("(^|\\.)"+r.split(".").sort().join("\\.(?:.*\\.|)")+"(\\.|$)"):null;
for(m=0;
m<p.length;
m++)v=p[m],(f||n===v.origType)&&(!c||c.guid===v.guid)&&(!r||r.test(v.namespace))&&(!d||d===v.selector||"**"===d&&v.selector)&&(p.splice(m--,1),v.selector&&p.delegateCount--,u.remove&&u.remove.call(b,v));
0===p.length&&s!==p.length&&((!u.teardown||!1===u.teardown.call(b,r,A.handle))&&e.removeEvent(b,
j,A.handle),delete q[j])
}else for(j in q)e.event.remove(b,j+g[l],c,d,!0);
e.isEmptyObject(q)&&(delete A.handle,e.removeData(b,"events",!0))
}
},customEvent:{
getData:!0,setData:!0,changeData:!0
},trigger:function(t,g,d,B){
if(!d||3!==d.nodeType&&8!==d.nodeType){
var f,l,r,j,n,s,m,q=t.type||t;
j=[];
if(!Qb.test(q+e.event.triggered)&&(0<=q.indexOf("!")&&(q=q.slice(0,-1),f=!0),0<=q.indexOf(".")&&(j=q.split("."),q=j.shift(),j.sort()),d&&!e.event.customEvent[q]||e.event.global[q]))if(t="object"==typeof t?t[e.expando]?
t:new e.Event(q,t):new e.Event(q),t.type=q,t.isTrigger=!0,t.exclusive=f,t.namespace=j.join("."),t.namespace_re=t.namespace?RegExp("(^|\\.)"+j.join("\\.(?:.*\\.|)")+"(\\.|$)"):null,j=0>q.indexOf(":")?"on"+q:"",d){
if(t.result=c,t.target||(t.target=d),g=null!=g?e.makeArray(g):[],g.unshift(t),n=e.event.special[q]||{

},!(n.trigger&&!1===n.trigger.apply(d,g))){
m=[[d,n.bindType||q]];
if(!B&&!n.noBubble&&!e.isWindow(d)){
l=n.delegateType||q;
f=Qb.test(l+q)?d:d.parentNode;
for(r=d;
f;
f=f.parentNode)m.push([f,l]),
r=f;
r===(d.ownerDocument||C)&&m.push([r.defaultView||r.parentWindow||b,l])
}for(l=0;
l<m.length&&!t.isPropagationStopped();
l++)f=m[l][0],t.type=m[l][1],(s=(e._data(f,"events")||{

})[t.type]&&e._data(f,"handle"))&&s.apply(f,g),(s=j&&f[j])&&e.acceptData(f)&&s.apply&&!1===s.apply(f,g)&&t.preventDefault();
return t.type=q,!B&&!t.isDefaultPrevented()&&(!n._default||!1===n._default.apply(d.ownerDocument,g))&&("click"!==q||!e.nodeName(d,"a"))&&e.acceptData(d)&&j&&d[q]&&("focus"!==q&&"blur"!==q||0!==t.target.offsetWidth)&&
!e.isWindow(d)&&(r=d[j],r&&(d[j]=null),e.event.triggered=q,d[q](),e.event.triggered=c,r&&(d[j]=r)),t.result
}
}else for(l in d=e.cache,d)d[l].events&&d[l].events[q]&&e.event.trigger(t,g,d[l].handle.elem,!0)
}
},dispatch:function(t){
t=e.event.fix(t||b.event);
var g,d,B,f,l,r,j=(e._data(this,"events")||{

})[t.type]||[],n=j.delegateCount,s=aa.call(arguments),q=!t.exclusive&&!t.namespace,m=e.event.special[t.type]||{

},u=[];
s[0]=t;
t.delegateTarget=this;
if(!(m.preDispatch&&!1===m.preDispatch.call(this,t))){
if(n&&
(!t.button||"click"!==t.type))for(d=t.target;
d!=this;
d=d.parentNode||this)if(!0!==d.disabled||"click"!==t.type){
f={

};
l=[];
for(g=0;
g<n;
g++)B=j[g],r=B.selector,f[r]===c&&(f[r]=B.needsContext?0<=e(r,this).index(d):e.find(r,this,null,[d]).length),f[r]&&l.push(B);
l.length&&u.push({
elem:d,matches:l
})
}j.length>n&&u.push({
elem:this,matches:j.slice(n)
});
for(g=0;
g<u.length&&!t.isPropagationStopped();
g++){
f=u[g];
t.currentTarget=f.elem;
for(d=0;
d<f.matches.length&&!t.isImmediatePropagationStopped();
d++)if(B=f.matches[d],
q||!t.namespace&&!B.namespace||t.namespace_re&&t.namespace_re.test(B.namespace))t.data=B.data,t.handleObj=B,B=((e.event.special[B.origType]||{

}).handle||B.handler).apply(f.elem,s),B!==c&&(t.result=B,!1===B&&(t.preventDefault(),t.stopPropagation()))
}return m.postDispatch&&m.postDispatch.call(this,t),t.result
}
},props:"attrChange attrName relatedNode srcElement altKey bubbles cancelable ctrlKey currentTarget eventPhase metaKey relatedTarget shiftKey target timeStamp view which".split(" "),fixHooks:{

},
keyHooks:{
props:["char","charCode","key","keyCode"],filter:function(b,g){
return null==b.which&&(b.which=null!=g.charCode?g.charCode:g.keyCode),b
}
},mouseHooks:{
props:"button buttons clientX clientY fromElement offsetX offsetY pageX pageY screenX screenY toElement".split(" "),filter:function(b,g){
var d,e,f,l=g.button,r=g.fromElement;
return null==b.pageX&&null!=g.clientX&&(d=b.target.ownerDocument||C,e=d.documentElement,f=d.body,b.pageX=g.clientX+(e&&e.scrollLeft||f&&f.scrollLeft||0)-(e&&e.clientLeft||
f&&f.clientLeft||0),b.pageY=g.clientY+(e&&e.scrollTop||f&&f.scrollTop||0)-(e&&e.clientTop||f&&f.clientTop||0)),!b.relatedTarget&&r&&(b.relatedTarget=r===b.target?g.toElement:r),!b.which&&l!==c&&(b.which=l&1?1:l&2?3:l&4?2:0),b
}
},fix:function(b){
if(b[e.expando])return b;
var g,c,d=b,f=e.event.fixHooks[b.type]||{

},l=f.props?this.props.concat(f.props):this.props;
b=e.Event(d);
for(g=l.length;
g;
)c=l[--g],b[c]=d[c];
return b.target||(b.target=d.srcElement||C),3===b.target.nodeType&&(b.target=b.target.parentNode),
b.metaKey=!!b.metaKey,f.filter?f.filter(b,d):b
},special:{
load:{
noBubble:!0
},focus:{
delegateType:"focusin"
},blur:{
delegateType:"focusout"
},beforeunload:{
setup:function(b,g,c){
e.isWindow(this)&&(this.onbeforeunload=c)
},teardown:function(b,g){
this.onbeforeunload===g&&(this.onbeforeunload=null)
}
}
},simulate:function(b,g,c,d){
b=e.extend(new e.Event,c,{
type:b,isSimulated:!0,originalEvent:{

}
});
d?e.event.trigger(b,null,g):e.event.dispatch.call(g,b);
b.isDefaultPrevented()&&c.preventDefault()
}
};
e.event.handle=
e.event.dispatch;
e.removeEvent=C.removeEventListener?function(b,g,c){
b.removeEventListener&&b.removeEventListener(g,c,!1)
}:function(b,g,c){
g="on"+g;
b.detachEvent&&("undefined"==typeof b[g]&&(b[g]=null),b.detachEvent(g,c))
};
e.Event=function(b,g){
if(this instanceof e.Event)b&&b.type?(this.originalEvent=b,this.type=b.type,this.isDefaultPrevented=b.defaultPrevented||!1===b.returnValue||b.getPreventDefault&&b.getPreventDefault()?m:j):this.type=b,g&&e.extend(this,g),this.timeStamp=b&&b.timeStamp||e.now(),
this[e.expando]=!0;
else return new e.Event(b,g)
};
e.Event.prototype={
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

e.each({
mouseenter:"mouseover",mouseleave:"mouseout"
},function(b,g){
e.event.special[b]={
delegateType:g,bindType:g,handle:function(b){
var c,t=b.relatedTarget,d=b.handleObj;
if(!t||t!==this&&!e.contains(this,t))b.type=d.origType,c=d.handler.apply(this,arguments),b.type=g;
return c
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
if(db.test(this.nodeName)){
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
db.test(b.nodeName)&&!e._data(b,"_change_attached")&&(e.event.add(b,"change._change",function(b){
this.parentNode&&!b.isSimulated&&!b.isTrigger&&
e.event.simulate("change",this.parentNode,b,!0)
}),e._data(b,"_change_attached",!0))
})
},handle:function(b){
var g=b.target;
if(this!==g||b.isSimulated||b.isTrigger||"radio"!==g.type&&"checkbox"!==g.type)return b.handleObj.handler.apply(this,arguments)
},teardown:function(){
return e.event.remove(this,"._change"),!db.test(this.nodeName)
}
});
e.support.focusinBubbles||e.each({
focus:"focusin",blur:"focusout"
},function(b,g){
var c=0,d=function(b){
e.event.simulate(g,b.target,e.event.fix(b),!0)
};
e.event.special[g]=
{
setup:function(){
0===c++&&C.addEventListener(b,d,!0)
},teardown:function(){
0===--c&&C.removeEventListener(b,d,!0)
}
}
});
e.fn.extend({
on:function(b,g,d,f,l){
var z,r;
if("object"==typeof b){
"string"!=typeof g&&(d=d||g,g=c);
for(r in b)this.on(r,g,d,b[r],l);
return this
}null==d&&null==f?(f=g,d=g=c):null==f&&("string"==typeof g?(f=d,d=c):(f=d,d=g,g=c));
if(!1===f)f=j;
else if(!f)return this;
return 1===l&&(z=f,f=function(b){
return e().off(b),z.apply(this,arguments)
},f.guid=z.guid||(z.guid=e.guid++)),this.each(function(){
e.event.add(this,
b,f,d,g)
})
},one:function(b,g,c,d){
return this.on(b,g,c,d,1)
},off:function(b,g,d){
var f,l;
if(b&&b.preventDefault&&b.handleObj)return f=b.handleObj,e(b.delegateTarget).off(f.namespace?f.origType+"."+f.namespace:f.origType,f.selector,f.handler),this;
if("object"==typeof b){
for(l in b)this.off(l,g,b[l]);
return this
}if(!1===g||"function"==typeof g)d=g,g=c;
return!1===d&&(d=j),this.each(function(){
e.event.remove(this,b,d,g)
})
},bind:function(b,g,c){
return this.on(b,null,g,c)
},unbind:function(b,g){
return this.off(b,
null,g)
},live:function(b,g,c){
return e(this.context).on(b,this.selector,g,c),this
},die:function(b,g){
return e(this.context).off(b,this.selector||"**",g),this
},delegate:function(b,g,c,d){
return this.on(g,b,c,d)
},undelegate:function(b,g,c){
return 1===arguments.length?this.off(b,"**"):this.off(g,b||"**",c)
},trigger:function(b,g){
return this.each(function(){
e.event.trigger(b,g,this)
})
},triggerHandler:function(b,g){
if(this[0])return e.event.trigger(b,g,this[0],!0)
},toggle:function(b){
var g=arguments,c=
b.guid||e.guid++,d=0,f=function(c){
var x=(e._data(this,"lastToggle"+b.guid)||0)%d;
return e._data(this,"lastToggle"+b.guid,x+1),c.preventDefault(),g[x].apply(this,arguments)||!1
};
for(f.guid=c;
d<g.length;
)g[d++].guid=c;
return this.click(f)
},hover:function(b,g){
return this.mouseenter(b).mouseleave(g||b)
}
});
e.each("blur focus focusin focusout load resize scroll unload click dblclick mousedown mouseup mousemove mouseover mouseout mouseenter mouseleave change select submit keydown keypress keyup error contextmenu".split(" "),
function(b,g){
e.fn[g]=function(b,c){
return null==c&&(c=b,b=null),0<arguments.length?this.on(g,null,b,c):this.trigger(g)
};
Tc.test(g)&&(e.event.fixHooks[g]=e.event.keyHooks);
Uc.test(g)&&(e.event.fixHooks[g]=e.event.mouseHooks)
});
var Vc=b,E=function(b,g,c,d){
c=c||[];
g=g||X;
var e,f,r,l,j=g.nodeType;
if(!b||"string"!=typeof b)return c;
if(1!==j&&9!==j)return[];
r=Ka(g);
if(!r&&!d&&(e=Wc.exec(b)))if(l=e[1])if(9===j){
f=g.getElementById(l);
if(!f||!f.parentNode)return c;
if(f.id===l)return c.push(f),c
}else{
if(g.ownerDocument&&
(f=g.ownerDocument.getElementById(l))&&Sb(g,f)&&f.id===l)return c.push(f),c
}else{
if(e[2])return oa.apply(c,pa.call(g.getElementsByTagName(b),0)),c;
if((l=e[3])&&Tb&&g.getElementsByClassName)return oa.apply(c,pa.call(g.getElementsByClassName(l),0)),c
}return eb(b.replace(La,"$1"),g,c,d,r)
},va=function(b){
return function(g){
return"input"===g.nodeName.toLowerCase()&&g.type===b
}
},Ub=function(b){
return function(g){
var c=g.nodeName.toLowerCase();
return("input"===c||"button"===c)&&g.type===b
}
},ia=function(b){
return Y(function(g){
return g=
+g,Y(function(c,d){
for(var e,f=b([],c.length,g),r=f.length;
r--;
)c[e=f[r]]&&(c[e]=!(d[e]=c[e]))
})
})
},Ma=function(b,g,c){
if(b===g)return c;
for(b=b.nextSibling;
b;
){
if(b===g)return-1;
b=b.nextSibling
}return 1
},Oa=function(b,g){
var c,d,e,f,r,l,j;
if(r=Vb[H][b])return g?0:r.slice(0);
r=b;
l=[];
for(j=L.preFilter;
r;
){
if(!c||(d=Xc.exec(r)))d&&(r=r.slice(d[0].length)),l.push(e=[]);
c=!1;
if(d=Yc.exec(r))e.push(c=new Wb(d.shift())),r=r.slice(c.length),c.type=d[0].replace(La," ");
for(f in L.filter)(d=Na[f].exec(r))&&
(!j[f]||(d=j[f](d,X,!0)))&&(e.push(c=new Wb(d.shift())),r=r.slice(c.length),c.type=f,c.matches=d);
if(!c)break
}return g?r.length:r?E.error(b):Vb(b,l).slice(0)
},gb=function(b,g,c){
var d=g.dir,e=c&&"parentNode"===g.dir,f=Zc++;
return g.first?function(g,c,f){
for(;
g=g[d];
)if(e||1===g.nodeType)return b(g,c,f)
}:function(g,c,x){
if(x)for(;
g=g[d];
){
if((e||1===g.nodeType)&&b(g,c,x))return g
}else for(var l,j=wa+" "+f+" ",n=j+fb;
g=g[d];
)if(e||1===g.nodeType){
if((l=g[H])===n)return g.sizset;
if("string"==typeof l&&
0===l.indexOf(j)){
if(g.sizset)return g
}else{
g[H]=n;
if(b(g,c,x))return g.sizset=!0,g;
g.sizset=!1
}
}
}
},hb=function(b){
return 1<b.length?function(g,c,d){
for(var e=b.length;
e--;
)if(!b[e](g,c,d))return!1;
return!0
}:b[0]
},Pa=function(b,g,c,d,e){
for(var f,l=[],j=0,n=b.length,s=null!=g;
j<n;
j++)if(f=b[j])if(!c||c(f,d,e))l.push(f),s&&g.push(j);
return l
},ib=function(b,g,c,d,e,f){
return d&&!d[H]&&(d=ib(d)),e&&!e[H]&&(e=ib(e,f)),Y(function(f,l,j,z){
if(!f||!e){
var n,s,q=[],m=[],u=l.length;
if(!(s=f)){
s=g||"*";
var p=
j.nodeType?[j]:j,v=[];
n=0;
for(var A=p.length;
n<A;
n++)E(s,p[n],v,f);
s=v
}p=b&&(f||!g)?Pa(s,q,b,j,z):s;
v=c?e||(f?b:u||d)?[]:l:p;
c&&c(p,v,j,z);
if(d){
s=Pa(v,m);
d(s,[],j,z);
for(j=s.length;
j--;
)if(n=s[j])v[m[j]]=!(p[m[j]]=n)
}if(f)for(j=b&&v.length;
j--;
){
if(n=v[j])f[q[j]]=!(l[q[j]]=n)
}else v=Pa(v===l?v.splice(u,v.length):v),e?e(null,l,v,z):oa.apply(l,v)
}
})
},jb=function(b){
var g,c,d,e=b.length,f=L.relative[b[0].type];
c=f||L.relative[" "];
for(var l=f?1:0,j=gb(function(b){
return b===g
},c,!0),n=gb(function(b){
return-1<
Xb.call(g,b)
},c,!0),s=[function(b,c,d){
return!f&&(d||c!==Qa)||((g=c).nodeType?j(b,c,d):n(b,c,d))
}];
l<e;
l++)if(c=L.relative[b[l].type])s=[gb(hb(s),c)];
else{
c=L.filter[b[l].type].apply(null,b[l].matches);
if(c[H]){
for(d=++l;
d<e&&!L.relative[b[d].type];
d++);
return ib(1<l&&hb(s),1<l&&b.slice(0,l-1).join("").replace(La,"$1"),c,l<d&&jb(b.slice(l,d)),d<e&&jb(b=b.slice(d)),d<e&&b.join(""))
}s.push(c)
}return hb(s)
},eb=function(b,c,d,e,f){
var l,j,n,s,q=Oa(b);
if(!e&&1===q.length){
j=q[0]=q[0].slice(0);
if(2<j.length&&
"ID"===(n=j[0]).type&&9===c.nodeType&&!f&&L.relative[j[1].type]){
c=L.find.ID(n.matches[0].replace(ja,""),c,f)[0];
if(!c)return d;
b=b.slice(j.shift().length)
}for(l=Na.POS.test(b)?-1:j.length-1;
0<=l;
l--){
n=j[l];
if(L.relative[s=n.type])break;
if(s=L.find[s])if(e=s(n.matches[0].replace(ja,""),kb.test(j[0].type)&&c.parentNode||c,f)){
j.splice(l,1);
b=e.length&&j.join("");
if(!b)return oa.apply(d,pa.call(e,0)),d;
break
}
}
}return lb(b,q)(e,c,f,d,kb.test(b)),d
},Yb=function(){

},fb,mb,L,Ra,Ka,Sb,lb,nb,xa,Qa,Zb=!0,
H=("sizcache"+Math.random()).replace(".",""),Wb=String,X=Vc.document,W=X.documentElement,wa=0,Zc=0,$c=[].pop,oa=[].push,pa=[].slice,Xb=[].indexOf||function(b){
for(var c=0,d=this.length;
c<d;
c++)if(this[c]===b)return c;
return-1
},Y=function(b,c){
return b[H]=null==c||c,b
},ob=function(){
var b={

},c=[];
return Y(function(d,e){
return c.push(d)>L.cacheLength&&delete b[c.shift()],b[d]=e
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
b.id=H+0;
b.innerHTML="<a name='"+H+"'></a><div name='"+H+"'></div>";
W.insertBefore(b,W.firstChild);
var c=X.getElementsByName&&
X.getElementsByName(H).length===2+X.getElementsByName(H+0).length;
return mb=!X.getElementById(H),W.removeChild(b),c
});
try{
pa.call(W.childNodes,0)[0].nodeType
}catch(Qd){
pa=function(b){
for(var c,d=[];
c=this[b];
b++)d.push(c);
return d
}
}E.matches=function(b,c){
return E(b,null,null,c)
};
E.matchesSelector=function(b,c){
return 0<E(c,null,null,[b]).length
};
Ra=E.getText=function(b){
var c,d="",e=0;
if(c=b.nodeType)if(1===c||9===c||11===c){
if("string"==typeof b.textContent)return b.textContent;
for(b=b.firstChild;
b;
b=
b.nextSibling)d+=Ra(b)
}else{
if(3===c||4===c)return b.nodeValue
}else for(;
c=b[e];
e++)d+=Ra(c);
return d
};
Ka=E.isXML=function(b){
return(b=b&&(b.ownerDocument||b).documentElement)?"HTML"!==b.nodeName:!1
};
Sb=E.contains=W.contains?function(b,c){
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
E.attr=function(b,c){
var d,e=Ka(b);
return e||(c=c.toLowerCase()),(d=L.attrHandle[c])?d(b):e||fd?b.getAttribute(c):(d=b.getAttributeNode(c),d?"boolean"==typeof b[c]?b[c]?c:null:d.specified?d.value:null:null)
};
L=E.selectors={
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
for(var e,f=[],l=0;
e=d[l];
l++)1===e.nodeType&&f.push(e);
return f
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
return b[1]=b[1].toLowerCase(),"nth"===b[1]?(b[2]||E.error(b[0]),b[3]=+(b[3]?b[4]+(b[5]||1):
2*("even"===b[2]||"odd"===b[2])),b[4]=+(b[6]+b[7]||"odd"===b[2])):b[2]&&E.error(b[0]),b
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
var c=$b[H][b];
return c||(c=$b(b,RegExp("(^|[\\x20\\t\\r\\n\\f])"+b+"([\\x20\\t\\r\\n\\f]|$)"))),function(b){
return c.test(b.className||"undefined"!==typeof b.getAttribute&&b.getAttribute("class")||"")
}
},ATTR:function(b,c,d){
return function(e){
e=E.attr(e,b);
return null==e?"!="===c:c?(e+="","="===
c?e===d:"!="===c?e!==d:"^="===c?d&&0===e.indexOf(d):"*="===c?d&&-1<e.indexOf(d):"$="===c?d&&e.substr(e.length-d.length)===d:"~="===c?-1<(" "+e+" ").indexOf(d):"|="===c?e===d||e.substr(0,d.length+1)===d+"-":!1):!0
}
},CHILD:function(b,c,d,e){
return"nth"===b?function(b){
var c,g;
c=b.parentNode;
if(1===d&&0===e)return!0;
if(c){
g=0;
for(c=c.firstChild;
c&&!(1===c.nodeType&&(g++,b===c));
c=c.nextSibling);

}return g-=e,g===d||0===g%d&&0<=g/d
}:function(c){
var g=c;
switch(b){
case "only":case "first":for(;
g=g.previousSibling;
)if(1===
g.nodeType)return!1;
if("first"===b)return!0;
g=c;
case "last":for(;
g=g.nextSibling;
)if(1===g.nodeType)return!1;
return!0
}
}
},PSEUDO:function(b,c){
var d,e=L.pseudos[b]||L.setFilters[b.toLowerCase()]||E.error("unsupported pseudo: "+b);
return e[H]?e(c):1<e.length?(d=[b,b,"",c],L.setFilters.hasOwnProperty(b.toLowerCase())?Y(function(b,d){
for(var t,f=e(b,c),l=f.length;
l--;
)t=Xb.call(b,f[l]),b[t]=!(d[t]=f[l])
}):function(b){
return e(b,0,d)
}):e
}
},pseudos:{
not:Y(function(b){
var c=[],d=[],e=lb(b.replace(La,"$1"));

return e[H]?Y(function(b,c,g,d){
d=e(b,null,d,[]);
for(var t=b.length;
t--;
)if(g=d[t])b[t]=!(c[t]=g)
}):function(b,t,f){
return c[0]=b,e(c,null,f,d),!d.pop()
}
}),has:Y(function(b){
return function(c){
return 0<E(b,c).length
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
nb=W.compareDocumentPosition?function(b,c){
return b===c?(xa=!0,0):(!b.compareDocumentPosition||!c.compareDocumentPosition?b.compareDocumentPosition:b.compareDocumentPosition(c)&4)?-1:1
}:function(b,c){
if(b===c)return xa=
!0,0;
if(b.sourceIndex&&c.sourceIndex)return b.sourceIndex-c.sourceIndex;
var d,e,f=[],l=[];
d=b.parentNode;
e=c.parentNode;
var j=d;
if(d===e)return Ma(b,c);
if(!d)return-1;
if(!e)return 1;
for(;
j;
)f.unshift(j),j=j.parentNode;
for(j=e;
j;
)l.unshift(j),j=j.parentNode;
d=f.length;
e=l.length;
for(j=0;
j<d&&j<e;
j++)if(f[j]!==l[j])return Ma(f[j],l[j]);
return j===d?Ma(b,l[j],-1):Ma(f[j],c,1)
};
[0,0].sort(nb);
Zb=!xa;
E.uniqueSort=function(b){
var c,d=1;
xa=Zb;
b.sort(nb);
if(xa)for(;
c=b[d];
d++)c===b[d-1]&&b.splice(d--,1);

return b
};
E.error=function(b){
throw Error("Syntax error, unrecognized expression: "+b);

};
lb=E.compile=function(b,c){
var d,e=[],f=[],l=ac[H][b];
if(!l){
c||(c=Oa(b));
for(d=c.length;
d--;
)l=jb(c[d]),l[H]?e.push(l):f.push(l);
var j=0<e.length,n=0<f.length,s=function(b,c,d,g,t){
var l,x,z=[],q=0,m="0",u=b&&[],v=null!=t,p=Qa,A=b||n&&L.find.TAG("*",t&&c.parentNode||c),J=wa+=null==p?1:Math.E;
for(v&&(Qa=c!==X&&c,fb=s.el);
null!=(t=A[m]);
m++){
if(n&&t){
for(l=0;
x=f[l];
l++)if(x(t,c,d)){
g.push(t);
break
}v&&(wa=J,fb=
++s.el)
}j&&((t=!x&&t)&&q--,b&&u.push(t))
}q+=m;
if(j&&m!==q){
for(l=0;
x=e[l];
l++)x(u,z,c,d);
if(b){
if(0<q)for(;
m--;
)!u[m]&&!z[m]&&(z[m]=$c.call(g));
z=Pa(z)
}oa.apply(g,z);
v&&!b&&0<z.length&&1<q+e.length&&E.uniqueSort(g)
}return v&&(wa=J,Qa=p),u
};
d=(s.el=0,j?Y(s):s);
l=ac(b,d)
}return l
};
if(X.querySelectorAll){
var cc,hd=eb,id=/'|\\/g,jd=/\=[\x20\t\r\n\f]*([^'"\]]*)[\x20\t\r\n\f]*\]/g,Z=[":focus"],Sa=[":active",":focus"],Ta=W.matchesSelector||W.mozMatchesSelector||W.webkitMatchesSelector||W.oMatchesSelector||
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
eb=function(b,c,d,e,f){
if(!e&&!f&&(!Z||!Z.test(b))){
var l,j,n=!0,s=H;
j=c;
l=9===c.nodeType&&b;
if(1===c.nodeType&&"object"!==c.nodeName.toLowerCase()){
l=Oa(b);
(n=c.getAttribute("id"))?s=n.replace(id,"\\$&"):c.setAttribute("id",s);
s="[id='"+s+"'] ";
for(j=l.length;
j--;
)l[j]=s+l[j].join("");
j=kb.test(b)&&c.parentNode||c;
l=l.join(",")
}if(l)try{
return oa.apply(d,pa.call(j.querySelectorAll(l),0)),d
}catch(q){

}finally{
n||c.removeAttribute("id")
}
}return hd(b,c,d,e,f)
};
Ta&&
(ca(function(b){
cc=Ta.call(b,"div");
try{
Ta.call(b,"[test!='']:sizzle"),Sa.push("!=",pb)
}catch(c){

}
}),Sa=RegExp(Sa.join("|")),E.matchesSelector=function(b,c){
c=c.replace(jd,"='$1']");
if(!Ka(b)&&!Sa.test(c)&&(!Z||!Z.test(c)))try{
var d=Ta.call(b,c);
if(d||cc||b.document&&11!==b.document.nodeType)return d
}catch(e){

}return 0<E(c,null,null,[b]).length
})
}L.pseudos.nth=L.pseudos.eq;
L.filters=Yb.prototype=L.pseudos;
L.setFilters=new Yb;
E.attr=e.attr;
e.find=E;
e.expr=E.selectors;
e.expr[":"]=e.expr.pseudos;
e.unique=
E.uniqueSort;
e.text=E.getText;
e.isXMLDoc=E.isXML;
e.contains=E.contains;
var kd=/Until$/,ld=/^(?:parents|prev(?:Until|All))/,uc=/^.[^:#\[\.,]*$/,dc=e.expr.match.needsContext,md={
children:!0,contents:!0,next:!0,prev:!0
};
e.fn.extend({
find:function(b){
var c,d,f,l,j,r,n=this;
if("string"!=typeof b)return e(b).filter(function(){
c=0;
for(d=n.length;
c<d;
c++)if(e.contains(n[c],this))return!0
});
r=this.pushStack("","find",b);
c=0;
for(d=this.length;
c<d;
c++)if(f=r.length,e.find(b,this[c],r),0<c)for(l=f;
l<r.length;
l++)for(j=
0;
j<f;
j++)if(r[j]===r[l]){
r.splice(l--,1);
break
}return r
},has:function(b){
var c,d=e(b,this),f=d.length;
return this.filter(function(){
for(c=0;
c<f;
c++)if(e.contains(this,d[c]))return!0
})
},not:function(b){
return this.pushStack(u(this,b,!1),"not",b)
},filter:function(b){
return this.pushStack(u(this,b,!0),"filter",b)
},is:function(b){
return!!b&&("string"==typeof b?dc.test(b)?0<=e(b,this.context).index(this[0]):0<e.filter(b,this).length:0<this.filter(b).length)
},closest:function(b,c){
for(var d,f=0,l=this.length,
j=[],r=dc.test(b)||"string"!=typeof b?e(b,c||this.context):0;
f<l;
f++)for(d=this[f];
d&&d.ownerDocument&&d!==c&&11!==d.nodeType;
){
if(r?-1<r.index(d):e.find.matchesSelector(d,b)){
j.push(d);
break
}d=d.parentNode
}return j=1<j.length?e.unique(j):j,this.pushStack(j,"closest",b)
},index:function(b){
return b?"string"==typeof b?e.inArray(this[0],e(b)):e.inArray(b.jquery?b[0]:b,this):this[0]&&this[0].parentNode?this.prevAll().length:-1
},add:function(b,c){
var d="string"==typeof b?e(b,c):e.makeArray(b&&b.nodeType?
[b]:b),f=e.merge(this.get(),d);
return this.pushStack(p(d[0])||p(f[0])?f:e.unique(f))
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
return q(b,"nextSibling")
},prev:function(b){
return q(b,"previousSibling")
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
e.fn[b]=function(d,f){
var l=e.map(this,c,d);
return kd.test(b)||
(f=d),f&&"string"==typeof f&&(l=e.filter(f,l)),l=1<this.length&&!md[b]?e.unique(l):l,1<this.length&&ld.test(b)&&(l=l.reverse()),this.pushStack(l,b,aa.call(arguments).join(","))
}
});
e.extend({
filter:function(b,c,d){
return d&&(b=":not("+b+")"),1===c.length?e.find.matchesSelector(c[0],b)?[c[0]]:[]:e.find.matches(b,c)
},dir:function(b,d,f){
var l=[];
for(b=b[d];
b&&9!==b.nodeType&&(f===c||1!==b.nodeType||!e(b).is(f));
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
var wb="abbr|article|aside|audio|bdi|canvas|data|datalist|details|figcaption|figure|footer|header|hgroup|mark|meter|nav|output|progress|section|summary|time|video",nd=/ jQuery\d+="(?:null|\d+)"/g,qb=/^\s+/,ec=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([\w:]+)[^>]*)\/>/gi,fc=/<([\w:]+)/,od=/<tbody/i,pd=/<|&#?\w+;
/,qd=/<(?:script|style|link)/i,rd=/<(?:script|object|embed|option|style)/i,rb=RegExp("<(?:"+wb+")[\\s/>]","i"),xb=/^(?:checkbox|radio)$/,
gc=/checked\s*(?:[^=]|=\s*.checked.)/i,sd=/\/(java|ecma)script/i,td=/^\s*<!(?:\[CDATA\[|\-\-)|[\]\-]{
2
}>\s*$/g,V={
option:[1,"<select multiple='multiple'>","</select>"],legend:[1,"<fieldset>","</fieldset>"],thead:[1,"<table>","</table>"],tr:[2,"<table><tbody>","</tbody></table>"],td:[3,"<table><tbody><tr>","</tr></tbody></table>"],col:[2,"<table><tbody></tbody><colgroup>","</colgroup></table>"],area:[1,"<map>","</map>"],_default:[0,"",""]
},hc=v(C),sb=hc.appendChild(C.createElement("div"));
V.optgroup=
V.option;
V.tbody=V.tfoot=V.colgroup=V.caption=V.thead;
V.th=V.td;
e.support.htmlSerialize||(V._default=[1,"X<div>","</div>"]);
e.fn.extend({
text:function(b){
return e.access(this,function(b){
return b===c?e.text(this):this.empty().append((this[0]&&this[0].ownerDocument||C).createTextNode(b))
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
for(var d,f=0;
null!=(d=this[f]);
f++)if(!b||e.filter(b,[d]).length)!c&&1===d.nodeType&&(e.cleanData(d.getElementsByTagName("*")),e.cleanData([d])),d.parentNode&&d.parentNode.removeChild(d);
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

},f=0,t=this.length;
if(b===c)return 1===d.nodeType?d.innerHTML.replace(nd,""):c;
if("string"==typeof b&&!qd.test(b)&&(e.support.htmlSerialize||!rb.test(b))&&(e.support.leadingWhitespace||!qb.test(b))&&
!V[(fc.exec(b)||["",""])[1].toLowerCase()]){
b=b.replace(ec,"<$1></$2>");
try{
for(;
f<t;
f++)d=this[f]||{

},1===d.nodeType&&(e.cleanData(d.getElementsByTagName("*")),d.innerHTML=b);
d=0
}catch(l){

}
}d&&this.empty().append(b)
},null,b,arguments.length)
},replaceWith:function(b){
return p(this[0])?this.length?this.pushStack(e(e.isFunction(b)?b():b),"replaceWith",b):this:e.isFunction(b)?this.each(function(c){
var d=e(this),f=d.html();
d.replaceWith(b.call(this,c,f))
}):("string"!=typeof b&&(b=e(b).detach()),this.each(function(){
var c=
this.nextSibling,d=this.parentNode;
e(this).remove();
c?e(c).before(b):e(d).append(b)
}))
},detach:function(b){
return this.remove(b,!0)
},domManip:function(b,d,f){
b=[].concat.apply([],b);
var l,j,n,r=0,s=b[0],q=[],m=this.length;
if(!e.support.checkClone&&1<m&&"string"==typeof s&&gc.test(s))return this.each(function(){
e(this).domManip(b,d,f)
});
if(e.isFunction(s))return this.each(function(l){
var j=e(this);
b[0]=s.call(this,l,d?j.html():c);
j.domManip(b,d,f)
});
if(this[0]){
l=e.buildFragment(b,this,q);
n=l.fragment;

j=n.firstChild;
1===n.childNodes.length&&(n=j);
if(j){
d=d&&e.nodeName(j,"tr");
for(l=l.cacheable||m-1;
r<m;
r++)f.call(d&&e.nodeName(this[r],"table")?this[r].getElementsByTagName("tbody")[0]||this[r].appendChild(this[r].ownerDocument.createElement("tbody")):this[r],r===l?n:e.clone(n,!0,!0))
}n=j=null;
q.length&&e.each(q,function(b,c){
c.src?e.ajax?e.ajax({
url:c.src,type:"GET",dataType:"script",async:!1,global:!1,"throws":!0
}):e.error("no ajax"):e.globalEval((c.text||c.textContent||c.innerHTML||"").replace(td,
""));
c.parentNode&&c.parentNode.removeChild(c)
})
}return this
}
});
e.buildFragment=function(b,d,f){
var l,j,n,r=b[0];
return d=d||C,d=!d.nodeType&&d[0]||d,d=d.ownerDocument||d,1===b.length&&"string"==typeof r&&512>r.length&&d===C&&"<"===r.charAt(0)&&!rd.test(r)&&(e.support.checkClone||!gc.test(r))&&(e.support.html5Clone||!rb.test(r))&&(j=!0,l=e.fragments[r],n=l!==c),l||(l=d.createDocumentFragment(),e.clean(b,d,l,f),j&&(e.fragments[r]=n&&l)),{
fragment:l,cacheable:j
}
};
e.fragments={

};
e.each({
appendTo:"append",
prependTo:"prepend",insertBefore:"before",insertAfter:"after",replaceAll:"replaceWith"
},function(b,c){
e.fn[b]=function(d){
var f,l=0,j=[];
d=e(d);
var n=d.length;
f=1===this.length&&this[0].parentNode;
if((null==f||f&&11===f.nodeType&&1===f.childNodes.length)&&1===n)return d[c](this[0]),this;
for(;
l<n;
l++)f=(0<l?this.clone(!0):this).get(),e(d[l])[c](f),j=j.concat(f);
return this.pushStack(j,b,d.selector)
}
});
e.extend({
clone:function(b,c,d){
var f,j,s,r;
e.support.html5Clone||e.isXMLDoc(b)||!rb.test("<"+b.nodeName+
">")?r=b.cloneNode(!0):(sb.innerHTML=b.outerHTML,sb.removeChild(r=sb.firstChild));
if((!e.support.noCloneEvent||!e.support.noCloneChecked)&&(1===b.nodeType||11===b.nodeType)&&!e.isXMLDoc(b)){
l(b,r);
f=n(b);
j=n(r);
for(s=0;
f[s];
++s)j[s]&&l(f[s],j[s])
}if(c&&(A(b,r),d)){
f=n(b);
j=n(r);
for(s=0;
f[s];
++s)A(f[s],j[s])
}return r
},clean:function(b,c,d,f){
var l,j,n,q,m,u,p,A=c===C&&hc,J=[];
if(!c||"undefined"==typeof c.createDocumentFragment)c=C;
for(l=0;
null!=(n=b[l]);
l++)if("number"==typeof n&&(n+=""),n){
if("string"==
typeof n)if(pd.test(n)){
A=A||v(c);
u=c.createElement("div");
A.appendChild(u);
n=n.replace(ec,"<$1></$2>");
j=(fc.exec(n)||["",""])[1].toLowerCase();
q=V[j]||V._default;
m=q[0];
for(u.innerHTML=q[1]+n+q[2];
m--;
)u=u.lastChild;
if(!e.support.tbody){
m=od.test(n);
q="table"===j&&!m?u.firstChild&&u.firstChild.childNodes:"<table>"===q[1]&&!m?u.childNodes:[];
for(j=q.length-1;
0<=j;
--j)e.nodeName(q[j],"tbody")&&!q[j].childNodes.length&&q[j].parentNode.removeChild(q[j])
}!e.support.leadingWhitespace&&qb.test(n)&&u.insertBefore(c.createTextNode(qb.exec(n)[0]),
u.firstChild);
n=u.childNodes;
u.parentNode.removeChild(u)
}else n=c.createTextNode(n);
n.nodeType?J.push(n):e.merge(J,n)
}u&&(n=u=A=null);
if(!e.support.appendChecked)for(l=0;
null!=(n=J[l]);
l++)e.nodeName(n,"input")?s(n):"undefined"!=typeof n.getElementsByTagName&&e.grep(n.getElementsByTagName("input"),s);
if(d){
b=function(b){
if(!b.type||sd.test(b.type))return f?f.push(b.parentNode?b.parentNode.removeChild(b):b):d.appendChild(b)
};
for(l=0;
null!=(n=J[l]);
l++)if(!e.nodeName(n,"script")||!b(n))d.appendChild(n),
"undefined"!=typeof n.getElementsByTagName&&(p=e.grep(e.merge([],n.getElementsByTagName("script")),b),J.splice.apply(J,[l+1,0].concat(p)),l+=p.length)
}return J
},cleanData:function(b,c){
for(var d,f,l,j,n=0,s=e.expando,q=e.cache,m=e.support.deleteExpando,u=e.event.special;
null!=(l=b[n]);
n++)if(c||e.acceptData(l))if(d=(f=l[s])&&q[f]){
if(d.events)for(j in d.events)u[j]?e.event.remove(l,j):e.removeEvent(l,j,d.handle);
q[f]&&(delete q[f],m?delete l[s]:l.removeAttribute?l.removeAttribute(s):l[s]=null,e.deletedIds.push(f))
}
}
});

var Ua,da;
e.uaMatch=function(b){
b=b.toLowerCase();
b=/(chrome)[ \/]([\w.]+)/.exec(b)||/(webkit)[ \/]([\w.]+)/.exec(b)||/(opera)(?:.*version|)[ \/]([\w.]+)/.exec(b)||/(msie) ([\w.]+)/.exec(b)||0>b.indexOf("compatible")&&/(mozilla)(?:.*? rv:([\w.]+)|)/.exec(b)||[];
return{
browser:b[1]||"",version:b[2]||"0"
}
};
Ua=e.uaMatch(zc.userAgent);
da={

};
Ua.browser&&(da[Ua.browser]=!0,da.version=Ua.version);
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
b.fn.init=function(d,f){
return f&&f instanceof e&&!(f instanceof b)&&(f=b(f)),e.fn.init.call(this,d,f,c)
};
b.fn.init.prototype=b.fn;
var c=b(C);
return b
};
var Q,la,ma,tb=/alpha\([^)]*\)/i,ud=/opacity=([^)]*)/,vd=/^(top|right|bottom|left)$/,wd=/^(none|table(?!-c[ea]).+)/,ic=/^margin/,vc=RegExp("^("+Ea+")(.*)$","i"),ya=RegExp("^("+Ea+")(?!px)[a-z%]+$","i"),xd=RegExp("^([-+])=("+Ea+")","i"),Ya={

},yd={
position:"absolute",
visibility:"hidden",display:"block"
},jc={
letterSpacing:0,fontWeight:400
},ea=["Top","Right","Bottom","Left"],yb=["Webkit","O","Moz","ms"],zd=e.fn.toggle;
e.fn.extend({
css:function(b,d){
return e.access(this,function(b,d,g){
return g!==c?e.style(b,d,g):e.css(b,d)
},b,d,1<arguments.length)
},show:function(){
return M(this,!0)
},hide:function(){
return M(this)
},toggle:function(b,c){
var d="boolean"==typeof b;
return e.isFunction(b)&&e.isFunction(c)?zd.apply(this,arguments):this.each(function(){
(d?b:F(this))?e(this).show():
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
},style:function(b,d,f,l){
if(b&&!(3===b.nodeType||8===b.nodeType||!b.style)){
var j,n,s,q=e.camelCase(d),m=b.style;
d=e.cssProps[q]||(e.cssProps[q]=J(m,q));
s=e.cssHooks[d]||e.cssHooks[q];
if(f===c)return s&&"get"in s&&(j=s.get(b,
!1,l))!==c?j:m[d];
n=typeof f;
"string"===n&&(j=xd.exec(f))&&(f=(j[1]+1)*j[2]+parseFloat(e.css(b,d)),n="number");
if(!(null==f||"number"===n&&isNaN(f)))if("number"===n&&!e.cssNumber[q]&&(f+="px"),!s||!("set"in s)||(f=s.set(b,f,l))!==c)try{
m[d]=f
}catch(u){

}
}
},css:function(b,d,f,l){
var j,n,s,q=e.camelCase(d);
return d=e.cssProps[q]||(e.cssProps[q]=J(b.style,q)),s=e.cssHooks[d]||e.cssHooks[q],s&&"get"in s&&(j=s.get(b,!0,l)),j===c&&(j=Q(b,d)),"normal"===j&&d in jc&&(j=jc[d]),f||l!==c?(n=parseFloat(j),f||
e.isNumeric(n)?n||0:j):j
},swap:function(b,c,d){
var e,f={

};
for(e in c)f[e]=b.style[e],b.style[e]=c[e];
d=d.call(b);
for(e in c)b.style[e]=f[e];
return d
}
});
b.getComputedStyle?Q=function(c,d){
var f,l,j,n,s=b.getComputedStyle(c,null),q=c.style;
return s&&(f=s[d],""===f&&!e.contains(c.ownerDocument,c)&&(f=e.style(c,d)),ya.test(f)&&ic.test(d)&&(l=q.width,j=q.minWidth,n=q.maxWidth,q.minWidth=q.maxWidth=q.width=f,f=s.width,q.width=l,q.minWidth=j,q.maxWidth=n)),f
}:C.documentElement.currentStyle&&(Q=function(b,
c){
var d,e,f=b.currentStyle&&b.currentStyle[c],l=b.style;
return null==f&&l&&l[c]&&(f=l[c]),ya.test(f)&&!vd.test(c)&&(d=l.left,e=b.runtimeStyle&&b.runtimeStyle.left,e&&(b.runtimeStyle.left=b.currentStyle.left),l.left="fontSize"===c?"1em":f,f=l.pixelLeft+"px",l.left=d,e&&(b.runtimeStyle.left=e)),""===f?"auto":f
});
e.each(["height","width"],function(b,c){
e.cssHooks[c]={
get:function(b,d,f){
if(d)return 0===b.offsetWidth&&wd.test(Q(b,"display"))?e.swap(b,yd,function(){
return G(b,c,f)
}):G(b,c,f)
},set:function(b,
d,f){
return D(b,d,f?Xa(b,c,f,e.support.boxSizing&&"border-box"===e.css(b,"boxSizing")):0)
}
}
});
e.support.opacity||(e.cssHooks.opacity={
get:function(b,c){
return ud.test((c&&b.currentStyle?b.currentStyle.filter:b.style.filter)||"")?0.01*parseFloat(RegExp.$1)+"":c?"1":""
},set:function(b,c){
var d=b.style,f=b.currentStyle,l=e.isNumeric(c)?"alpha(opacity="+100*c+")":"",j=f&&f.filter||d.filter||"";
d.zoom=1;
if(!(1<=c&&""===e.trim(j.replace(tb,""))&&d.removeAttribute&&(d.removeAttribute("filter"),f&&!f.filter)))d.filter=
tb.test(j)?j.replace(tb,l):j+" "+l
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
var f=Q(b,c);
return ya.test(f)?e(b).position()[c]+"px":f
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
var e="string"==typeof d?d.split(" "):[d],f={

};
for(d=0;
4>d;
d++)f[b+ea[d]+c]=e[d]||e[d-2]||e[0];
return f
}
};
ic.test(b)||(e.cssHooks[b+c].set=D)
});
var Ad=/%20/g,wc=/\[\]$/,kc=/\r?\n/g,Bd=/^(?:color|date|datetime|datetime-local|email|hidden|month|number|password|range|search|tel|text|time|url|week)$/i,
Cd=/^(?:select|textarea)/i;
e.fn.extend({
serialize:function(){
return e.param(this.serializeArray())
},serializeArray:function(){
return this.map(function(){
return this.elements?e.makeArray(this.elements):this
}).filter(function(){
return this.name&&!this.disabled&&(this.checked||Cd.test(this.nodeName)||Bd.test(this.type))
}).map(function(b,c){
var d=e(this).val();
return null==d?null:e.isArray(d)?e.map(d,function(b){
return{
name:c.name,value:b.replace(kc,"\r\n")
}
}):{
name:c.name,value:d.replace(kc,"\r\n")
}
}).get()
}
});

e.param=function(b,d){
var f,l=[],j=function(b,c){
c=e.isFunction(c)?c():null==c?"":c;
l[l.length]=encodeURIComponent(b)+"="+encodeURIComponent(c)
};
d===c&&(d=e.ajaxSettings&&e.ajaxSettings.traditional);
if(e.isArray(b)||b.jquery&&!e.isPlainObject(b))e.each(b,function(){
j(this.name,this.value)
});
else for(f in b)N(f,b[f],d,j);
return l.join("&").replace(Ad,"+")
};
var qa,ka,Dd=/#.*$/,Ed=/^(.*?):[ \t]*([^\r\n]*)\r?$/mg,Fd=/^(?:GET|HEAD)$/,Gd=/^\/\//,lc=/\?/,Hd=/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi,
Id=/([?&])_=[^&]*/,mc=/^([\w\+\.\-]+:)(?:\/\/([^\/?#:]*)(?::(\d+)|)|)/,nc=e.fn.load,Za={

},oc={

},pc=["*/"]+["*"];
try{
ka=yc.href
}catch(Rd){
ka=C.createElement("a"),ka.href="",ka=ka.href
}qa=mc.exec(ka.toLowerCase())||[];
e.fn.load=function(b,d,f){
if("string"!=typeof b&&nc)return nc.apply(this,arguments);
if(!this.length)return this;
var l,j,n,s=this,q=b.indexOf(" ");
return 0<=q&&(l=b.slice(q,b.length),b=b.slice(0,q)),e.isFunction(d)?(f=d,d=c):d&&"object"==typeof d&&(j="POST"),e.ajax({
url:b,type:j,dataType:"html",
data:d,complete:function(b,c){
f&&s.each(f,n||[b.responseText,c,b])
}
}).done(function(b){
n=arguments;
s.html(l?e("<div>").append(b.replace(Hd,"")).find(l):b)
}),this
};
e.each("ajaxStart ajaxStop ajaxComplete ajaxError ajaxSuccess ajaxSend".split(" "),function(b,c){
e.fn[c]=function(b){
return this.on(c,b)
}
});
e.each(["get","post"],function(b,d){
e[d]=function(b,f,l,j){
return e.isFunction(f)&&(j=j||l,l=f,f=c),e.ajax({
type:d,url:b,data:f,success:l,dataType:j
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
xml:"application/xml, text/xml",html:"text/html",text:"text/plain",json:"application/json, text/javascript","*":pc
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
},ajaxPrefilter:za(Za),ajaxTransport:za(oc),ajax:function(b,d){
function f(b,d,g,n){
var t,m,x,z,v,D=d;
if(2!==G){
G=2;
q&&clearTimeout(q);
s=c;
j=n||"";
I.readyState=0<b?4:0;
if(g){
z=p;
n=I;
var U,R,E,K,L=z.contents,N=z.dataTypes,P=z.responseFields;
for(R in P)R in g&&(n[P[R]]=g[R]);
for(;
"*"===N[0];
)N.shift(),
U===c&&(U=z.mimeType||n.getResponseHeader("content-type"));
if(U)for(R in L)if(L[R]&&L[R].test(U)){
N.unshift(R);
break
}if(N[0]in g)E=N[0];
else{
for(R in g){
if(!N[0]||z.converters[R+" "+N[0]]){
E=R;
break
}K||(K=R)
}E=E||K
}z=g=E?(E!==N[0]&&N.unshift(E),g[E]):void 0
}if(200<=b&&300>b||304===b)if(p.ifModified&&(v=I.getResponseHeader("Last-Modified"),v&&(e.lastModified[l]=v),v=I.getResponseHeader("Etag"),v&&(e.etag[l]=v)),304===b)D="notmodified",t=!0;
else{
var H;
a:{
t=p;
m=z;
var O,D=t.dataTypes.slice();
g=D[0];
U=
{

};
R=0;
t.dataFilter&&(m=t.dataFilter(m,t.dataType));
if(D[1])for(H in t.converters)U[H.toLowerCase()]=t.converters[H];
for(;
x=D[++R];
)if("*"!==x){
if("*"!==g&&g!==x){
H=U[g+" "+x]||U["* "+x];
if(!H)for(O in U)if(v=O.split(" "),v[1]===x&&(H=U[g+" "+v[0]]||U["* "+v[0]])){
!0===H?H=U[O]:!0!==U[O]&&(x=v[0],D.splice(R--,0,x));
break
}if(!0!==H)if(H&&t["throws"])m=H(m);
else try{
m=H(m)
}catch(Q){
H={
state:"parsererror",error:H?Q:"No conversion from "+g+" to "+x
};
break a
}
}g=x
}H={
state:"success",data:m
}
}t=H;
D=t.state;

m=t.data;
x=t.error;
t=!x
}else if(x=D,!D||b)D="error",0>b&&(b=0);
I.status=b;
I.statusText=(d||D)+"";
t?F.resolveWith(A,[m,D,I]):F.rejectWith(A,[I,D,x]);
I.statusCode(M);
M=c;
u&&J.trigger("ajax"+(t?"Success":"Error"),[I,p,t?m:x]);
C.fireWith(A,[I,D]);
u&&(J.trigger("ajaxComplete",[I,p]),--e.active||e.event.trigger("ajaxStop"))
}
}"object"==typeof b&&(d=b,b=c);
d=d||{

};
var l,j,n,s,q,m,u,v,p=e.ajaxSetup({

},d),A=p.context||p,J=A!==p&&(A.nodeType||A instanceof e)?e(A):e.event,F=e.Deferred(),C=e.Callbacks("once memory"),
M=p.statusCode||{

},D={

},E={

},G=0,K="canceled",I={
readyState:0,setRequestHeader:function(b,c){
if(!G){
var d=b.toLowerCase();
b=E[d]=E[d]||b;
D[b]=c
}return this
},getAllResponseHeaders:function(){
return 2===G?j:null
},getResponseHeader:function(b){
var d;
if(2===G){
if(!n)for(n={

};
d=Ed.exec(j);
)n[d[1].toLowerCase()]=d[2];
d=n[b.toLowerCase()]
}return d===c?null:d
},overrideMimeType:function(b){
return G||(p.mimeType=b),this
},abort:function(b){
return b=b||K,s&&s.abort(b),f(0,b),this
}
};
F.promise(I);
I.success=I.done;

I.error=I.fail;
I.complete=C.add;
I.statusCode=function(b){
if(b){
var c;
if(2>G)for(c in b)M[c]=[M[c],b[c]];
else c=b[I.status],I.always(c)
}return this
};
p.url=((b||p.url)+"").replace(Dd,"").replace(Gd,qa[1]+"//");
p.dataTypes=e.trim(p.dataType||"*").toLowerCase().split(fa);
null==p.crossDomain&&(m=mc.exec(p.url.toLowerCase())||!1,p.crossDomain=m&&m.join(":")+(m[3]?"":"http:"===m[1]?80:443)!==qa.join(":")+(qa[3]?"":"http:"===qa[1]?80:443));
p.data&&p.processData&&"string"!=typeof p.data&&(p.data=e.param(p.data,
p.traditional));
na(Za,p,d,I);
if(2===G)return I;
u=p.global;
p.type=p.type.toUpperCase();
p.hasContent=!Fd.test(p.type);
u&&0===e.active++&&e.event.trigger("ajaxStart");
if(!p.hasContent&&(p.data&&(p.url+=(lc.test(p.url)?"&":"?")+p.data,delete p.data),l=p.url,!1===p.cache)){
m=e.now();
var L=p.url.replace(Id,"$1_="+m);
p.url=L+(L===p.url?(lc.test(p.url)?"&":"?")+"_="+m:"")
}(p.data&&p.hasContent&&!1!==p.contentType||d.contentType)&&I.setRequestHeader("Content-Type",p.contentType);
p.ifModified&&(l=l||p.url,
e.lastModified[l]&&I.setRequestHeader("If-Modified-Since",e.lastModified[l]),e.etag[l]&&I.setRequestHeader("If-None-Match",e.etag[l]));
I.setRequestHeader("Accept",p.dataTypes[0]&&p.accepts[p.dataTypes[0]]?p.accepts[p.dataTypes[0]]+("*"!==p.dataTypes[0]?", "+pc+";
 q=0.01":""):p.accepts["*"]);
for(v in p.headers)I.setRequestHeader(v,p.headers[v]);
if(!p.beforeSend||!1!==p.beforeSend.call(A,I,p)&&2!==G){
K="abort";
for(v in{
success:1,error:1,complete:1
})I[v](p[v]);
if(s=na(oc,p,d,I)){
I.readyState=1;
u&&J.trigger("ajaxSend",
[I,p]);
p.async&&0<p.timeout&&(q=setTimeout(function(){
I.abort("timeout")
},p.timeout));
try{
G=1,s.send(D,f)
}catch(N){
if(2>G)f(-1,N);
else throw N;

}
}else f(-1,"No Transport");
return I
}return I.abort()
},active:0,lastModified:{

},etag:{

}
});
var qc=[],Jd=/\?/,Va=/(=)\?(?=&|$)|\?\?/,Kd=e.now();
e.ajaxSetup({
jsonp:"callback",jsonpCallback:function(){
var b=qc.pop()||e.expando+"_"+Kd++;
return this[b]=!0,b
}
});
e.ajaxPrefilter("json jsonp",function(d,g,f){
var l,j,n,s=d.data,q=d.url,m=!1!==d.jsonp,p=m&&Va.test(q),
u=m&&!p&&"string"==typeof s&&!(d.contentType||"").indexOf("application/x-www-form-urlencoded")&&Va.test(s);
if("jsonp"===d.dataTypes[0]||p||u)return l=d.jsonpCallback=e.isFunction(d.jsonpCallback)?d.jsonpCallback():d.jsonpCallback,j=b[l],p?d.url=q.replace(Va,"$1"+l):u?d.data=s.replace(Va,"$1"+l):m&&(d.url+=(Jd.test(q)?"&":"?")+d.jsonp+"="+l),d.converters["script json"]=function(){
return n||e.error(l+" was not called"),n[0]
},d.dataTypes[0]="json",b[l]=function(){
n=arguments
},f.always(function(){
b[l]=
j;
d[l]&&(d.jsonpCallback=g.jsonpCallback,qc.push(l));
n&&e.isFunction(j)&&j(n[0]);
n=j=c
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
C.head||C.getElementsByTagName("head")[0]||C.documentElement;
return{
send:function(f,l){
d=C.createElement("script");
d.async="async";
b.scriptCharset&&(d.charset=b.scriptCharset);
d.src=b.url;
d.onload=d.onreadystatechange=function(b,f){
if(f||!d.readyState||/loaded|complete/.test(d.readyState))d.onload=d.onreadystatechange=null,e&&d.parentNode&&e.removeChild(d),d=c,f||l(200,"success")
};
e.insertBefore(d,e.firstChild)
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
e.ajaxSettings.xhr=b.ActiveXObject?function(){
var c;
if(!(c=!this.isLocal&&zb()))a:{
try{
c=new b.ActiveXObject("Microsoft.XMLHTTP");
break a
}catch(d){

}c=void 0
}return c
}:zb;
var vb=e.ajaxSettings.xhr();
e.extend(e.support,{
ajax:!!vb,cors:!!vb&&"withCredentials"in vb
});
e.support.ajax&&e.ajaxTransport(function(d){
if(!d.crossDomain||e.support.cors){
var g;
return{
send:function(f,l){
var j,n,s=d.xhr();
d.username?s.open(d.type,d.url,d.async,d.username,d.password):s.open(d.type,d.url,d.async);
if(d.xhrFields)for(n in d.xhrFields)s[n]=
d.xhrFields[n];
d.mimeType&&s.overrideMimeType&&s.overrideMimeType(d.mimeType);
!d.crossDomain&&!f["X-Requested-With"]&&(f["X-Requested-With"]="XMLHttpRequest");
try{
for(n in f)s.setRequestHeader(n,f[n])
}catch(q){

}s.send(d.hasContent&&d.data||null);
g=function(b,f){
var n,q,m,p,x;
try{
if(g&&(f||4===s.readyState))if(g=c,j&&(s.onreadystatechange=e.noop,ub&&delete ra[j]),f)4!==s.readyState&&s.abort();
else{
n=s.status;
m=s.getAllResponseHeaders();
p={

};
(x=s.responseXML)&&x.documentElement&&(p.xml=x);
try{
p.text=
s.responseText
}catch(u){

}try{
q=s.statusText
}catch(z){
q=""
}!n&&d.isLocal&&!d.crossDomain?n=p.text?200:404:1223===n&&(n=204)
}
}catch(v){
f||l(-1,v)
}p&&l(n,q,p,m)
};
d.async?4===s.readyState?setTimeout(g,0):(j=++Ld,ub&&(ra||(ra={

},e(b).unload(ub)),ra[j]=g),s.onreadystatechange=g):g()
},abort:function(){
g&&g(0,1)
}
}
}
});
var Aa,Wa,Md=/^(?:toggle|show|hide)$/,Nd=RegExp("^(?:([-+])=|)("+Ea+")([a-z%]*)$","i"),Od=/queueHooks$/,Ba=[function(b,c,d){
var f,l,j,n,s,q,m=this,p=b.style,u={

},v=[],A=b.nodeType&&F(b);
d.queue||
(s=e._queueHooks(b,"fx"),null==s.unqueued&&(s.unqueued=0,q=s.empty.fire,s.empty.fire=function(){
s.unqueued||q()
}),s.unqueued++,m.always(function(){
m.always(function(){
s.unqueued--;
e.queue(b,"fx").length||s.empty.fire()
})
}));
1===b.nodeType&&("height"in c||"width"in c)&&(d.overflow=[p.overflow,p.overflowX,p.overflowY],"inline"===e.css(b,"display")&&"none"===e.css(b,"float")&&(!e.support.inlineBlockNeedsLayout||"inline"===P(b.nodeName)?p.display="inline-block":p.zoom=1));
d.overflow&&(p.overflow="hidden",
e.support.shrinkWrapBlocks||m.done(function(){
p.overflow=d.overflow[0];
p.overflowX=d.overflow[1];
p.overflowY=d.overflow[2]
}));
for(f in c)l=c[f],Md.exec(l)&&(delete c[f],l!==(A?"hide":"show")&&v.push(f));
if(l=v.length){
j=e._data(b,"fxshow")||e._data(b,"fxshow",{

});
A?e(b).show():m.done(function(){
e(b).hide()
});
m.done(function(){
var c;
e.removeData(b,"fxshow",!0);
for(c in u)e.style(b,c,u[c])
});
for(f=0;
f<l;
f++)c=v[f],n=m.createTween(c,A?j[c]:0),u[c]=j[c]||e.style(b,c),c in j||(j[c]=n.start,A&&(n.end=n.start,
n.start="width"===c||"height"===c?1:0))
}
}],ta={
"*":[function(b,c){
var d,f,l=this.createTween(b,c),j=Nd.exec(c),n=l.cur(),s=+n||0,q=1,m=20;
if(j){
d=+j[2];
f=j[3]||(e.cssNumber[b]?"":"px");
if("px"!==f&&s){
s=e.css(l.elem,b,!0)||d||1;
do q=q||".5",s/=q,e.style(l.elem,b,s+f);
while(q!==(q=l.cur()/n)&&1!==q&&--m)
}l.unit=f;
l.start=s;
l.end=j[1]?s+(j[1]+1)*d:d
}return l
}]
};
e.Animation=e.extend(Bb,{
tweener:function(b,c){
e.isFunction(b)?(c=b,b=["*"]):b=b.split(" ");
for(var d,f=0,l=b.length;
f<l;
f++)d=b[f],ta[d]=ta[d]||
[],ta[d].unshift(c)
},prefilter:function(b,c){
c?Ba.unshift(b):Ba.push(b)
}
});
e.Tween=S;
S.prototype={
constructor:S,init:function(b,c,d,f,l,j){
this.elem=b;
this.prop=d;
this.easing=l||"swing";
this.options=c;
this.start=this.now=this.cur();
this.end=f;
this.unit=j||(e.cssNumber[d]?"":"px")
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
e.fn[c]=function(f,l,j){
return null==f||"boolean"==typeof f||!b&&e.isFunction(f)&&e.isFunction(l)?d.apply(this,arguments):this.animate(Ca(c,!0),f,l,j)
}
});
e.fn.extend({
fadeTo:function(b,c,d,e){
return this.filter(F).css("opacity",
0).show().end().animate({
opacity:c
},b,d,e)
},animate:function(b,c,d,f){
var l=e.isEmptyObject(b),j=e.speed(c,d,f);
c=function(){
var c=Bb(this,e.extend({

},b),j);
l&&c.stop(!0)
};
return l||!1===j.queue?this.each(c):this.queue(j.queue,c)
},stop:function(b,d,f){
var l=function(b){
var c=b.stop;
delete b.stop;
c(f)
};
return"string"!=typeof b&&(f=d,d=b,b=c),d&&!1!==b&&this.queue(b||"fx",[]),this.each(function(){
var c=!0,d=null!=b&&b+"queueHooks",g=e.timers,j=e._data(this);
if(d)j[d]&&j[d].stop&&l(j[d]);
else for(d in j)j[d]&&
j[d].stop&&Od.test(d)&&l(j[d]);
for(d=g.length;
d--;
)g[d].elem===this&&(null==b||g[d].queue===b)&&(g[d].anim.stop(f),c=!1,g.splice(d,1));
(c||!f)&&e.dequeue(this,b)
})
}
});
e.each({
slideDown:Ca("show"),slideUp:Ca("hide"),slideToggle:Ca("toggle"),fadeIn:{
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
var f=b&&"object"==typeof b?e.extend({

},b):{
complete:d||!d&&c||e.isFunction(b)&&b,duration:b,
easing:d&&c||c&&!e.isFunction(c)&&c
};
f.duration=e.fx.off?0:"number"==typeof f.duration?f.duration:f.duration in e.fx.speeds?e.fx.speeds[f.duration]:e.fx.speeds._default;
if(null==f.queue||!0===f.queue)f.queue="fx";
return f.old=f.complete,f.complete=function(){
e.isFunction(f.old)&&f.old.call(this);
f.queue&&e.dequeue(this,f.queue)
},f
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
b()&&e.timers.push(b)&&!Wa&&(Wa=setInterval(e.fx.tick,e.fx.interval))
};
e.fx.interval=13;
e.fx.stop=function(){
clearInterval(Wa);
Wa=null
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
var rc=/^(?:body|html)$/i;
e.fn.offset=function(b){
if(arguments.length)return b===
c?this:this.each(function(c){
e.offset.setOffset(this,b,c)
});
var d,f,l,j,n,s,q,m={
top:0,left:0
},p=this[0],u=p&&p.ownerDocument;
if(u)return(f=u.body)===p?e.offset.bodyOffset(p):(d=u.documentElement,e.contains(d,p)?("undefined"!=typeof p.getBoundingClientRect&&(m=p.getBoundingClientRect()),l=Cb(u),j=d.clientTop||f.clientTop||0,n=d.clientLeft||f.clientLeft||0,s=l.pageYOffset||d.scrollTop,q=l.pageXOffset||d.scrollLeft,{
top:m.top+s-j,left:m.left+q-n
}):m)
};
e.offset={
bodyOffset:function(b){
var c=b.offsetTop,
d=b.offsetLeft;
return e.support.doesNotIncludeMarginInBodyOffset&&(c+=parseFloat(e.css(b,"marginTop"))||0,d+=parseFloat(e.css(b,"marginLeft"))||0),{
top:c,left:d
}
},setOffset:function(b,c,d){
var f=e.css(b,"position");
"static"===f&&(b.style.position="relative");
var l=e(b),j=l.offset(),n=e.css(b,"top"),s=e.css(b,"left"),q={

},m={

},p,u;
("absolute"===f||"fixed"===f)&&-1<e.inArray("auto",[n,s])?(m=l.position(),p=m.top,u=m.left):(p=parseFloat(n)||0,u=parseFloat(s)||0);
e.isFunction(c)&&(c=c.call(b,d,j));
null!=
c.top&&(q.top=c.top-j.top+p);
null!=c.left&&(q.left=c.left-j.left+u);
"using"in c?c.using.call(b,q):l.css(q)
}
};
e.fn.extend({
position:function(){
if(this[0]){
var b=this[0],c=this.offsetParent(),d=this.offset(),f=rc.test(c[0].nodeName)?{
top:0,left:0
}:c.offset();
return d.top-=parseFloat(e.css(b,"marginTop"))||0,d.left-=parseFloat(e.css(b,"marginLeft"))||0,f.top+=parseFloat(e.css(c[0],"borderTopWidth"))||0,f.left+=parseFloat(e.css(c[0],"borderLeftWidth"))||0,{
top:d.top-f.top,left:d.left-f.left
}
}
},offsetParent:function(){
return this.map(function(){
for(var b=
this.offsetParent||C.body;
b&&!rc.test(b.nodeName)&&"static"===e.css(b,"position");
)b=b.offsetParent;
return b||C.body
})
}
});
e.each({
scrollLeft:"pageXOffset",scrollTop:"pageYOffset"
},function(b,d){
var f=/Y/.test(d);
e.fn[b]=function(l){
return e.access(this,function(b,l,j){
var n=Cb(b);
if(j===c)return n?d in n?n[d]:n.document.documentElement[l]:b[l];
n?n.scrollTo(f?e(n).scrollLeft():j,f?j:e(n).scrollTop()):b[l]=j
},b,l,arguments.length,null)
}
});
e.each({
Height:"height",Width:"width"
},function(b,d){
e.each({
padding:"inner"+
b,content:d,"":"outer"+b
},function(f,l){
e.fn[l]=function(l,j){
var n=arguments.length&&(f||"boolean"!=typeof l),s=f||(!0===l||!0===j?"margin":"border");
return e.access(this,function(d,f,g){
var l;
return e.isWindow(d)?d.document.documentElement["client"+b]:9===d.nodeType?(l=d.documentElement,Math.max(d.body["scroll"+b],l["scroll"+b],d.body["offset"+b],l["offset"+b],l["client"+b])):g===c?e.css(d,f,g,s):e.style(d,f,g,s)
},d,n?l:c,n,null)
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

},coreDivsToResize=["game","play","orientate","bg"],advancedDivsToResize={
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
ig.ua.mobile&&((portraitMode?window.innerHeight<window.innerWidth:window.innerHeight>window.innerWidth)?($("#orientate").show(),$("#game").hide(),$("#bg").hide()):($("#orientate").hide(),$("#game").show(),$("#bg").show()));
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
var c,d=this.settings.flashMediaElement,f,j={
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
for(f in j)b=document.createElement("param"),b.setAttribute("name",f),b.setAttribute("value",j[f]),m.appendChild(b);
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
for(f in j)c.setAttribute(f,j[f]);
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
for(var j in d)if(f>=d[j].start&&f<=
d[j].end){
b=j;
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
d,f,j=0,m=c.length;
j<m;
j++)if(f=c[j].e,c[j].m.length&&"object"===typeof c[j].m)for(var p=0,q=c[j].m.length;
p<q;
p++)if(d=c[j].m[p],""!==b.canPlayType(d)){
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
}catch(u){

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
var f=b[c],j=f.match(/\.([^\.]*)$/)[1];

if(j&&this.codecs[j])return f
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

},c=null,d=!0,f=!1;
if("undefined"!==typeof AudioContext)c=new AudioContext;
else if("undefined"!==typeof webkitAudioContext)c=new webkitAudioContext;
else if("undefined"!==typeof Audio){
d=!1;
try{
new Audio
}catch(j){
f=!0
}
}else d=!1,f=!0;
if(d){
var m="undefined"===typeof c.createGain?c.createGainNode():c.createGain();
m.gain.value=1;
m.connect(c.destination)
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
!1===this._howls[c]._webAudio)for(var f=0;
f<this._howls[c]._audioNode.length;
f++)this._howls[c]._audioNode[f].muted=b
}
};
var q=new p,p=null;
if(!f)var p=new Audio,u={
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
q._howls.push(this);
this.load()
};
v.prototype={
load:function(){
var d=this,j=null;
if(!f){
for(var s=0;
s<d._urls.length;
s++){
var m,p;
if(d._format)m=d._format;
else if(p=d._urls[s].toLowerCase().split("?")[0],m=
(m=p.match(/.+\.([^?]+)(\?|$)/))&&2<=m.length?m:p.match(/data\:audio\/([^?]+);
/))m=m[1];
else{
d.on("loaderror");
return
}if(u[m]){
j=d._urls[s];
break
}
}if(j){
d._src=j;
if(d._webAudio){
var v=j;
if(v in b)d._duration=b[v].duration,A(d);
else{
var D=new XMLHttpRequest;
D.open("GET",v,!0);
D.responseType="arraybuffer";
D.onload=function(){
c.decodeAudioData(D.response,function(c){
c&&(b[v]=c,A(d,c))
},function(){
d.on("loaderror")
})
};
D.onerror=function(){
d._webAudio&&(d._buffer=!0,d._webAudio=!1,d._audioNode=[],delete d._gainNode,
d.load())
};
try{
D.send()
}catch(Xa){
D.onerror()
}
}
}else{
var G=new Audio;
d._audioNode.push(G);
G.src=j;
G._pos=0;
G.preload="auto";
G.volume=q._muted?0:d._volume*q.volume();
b[j]=d;
var P=function(){
d._duration=Math.ceil(10*G.duration)/10;
0===Object.getOwnPropertyNames(d._sprite).length&&(d._sprite={
_default:[0,1E3*d._duration]
});
d._loaded||(d._loaded=!0,d.on("load"));
d._autoplay&&d.play();
G.removeEventListener("canplaythrough",P,!1)
};
G.addEventListener("canplaythrough",P,!1);
G.load()
}return d
}
}d.on("loaderror")
},
urls:function(b){
return b?(this.stop(),this._urls="string"===typeof b?[b]:b,this._loaded=!1,this.load(),this):this._urls
},play:function(d,f){
var j=this;
"function"===typeof d&&(f=d);
if(!d||"function"===typeof d)d="_default";
if(!j._loaded)return j.on("load",function(){
j.play(d,f)
}),j;
if(!j._sprite[d])return"function"===typeof f&&f(),j;
j._inactiveNode(function(m){
m._sprite=d;
var p=0<m._pos?m._pos:j._sprite[d][0]/1E3,u=j._sprite[d][1]/1E3-m._pos,v=!(!j._loop&&!j._sprite[d][2]),A="string"===typeof f?f:
Math.round(Date.now()*Math.random())+"",G,P={
id:A,sprite:d,loop:v
};
G=setTimeout(function(){
!j._webAudio&&v&&j.stop(P.id,P.timer).play(d,P.id);
j._webAudio&&!v&&(j._nodeById(P.id).paused=!0,j._nodeById(P.id)._pos=0);
!j._webAudio&&!v&&j.stop(P.id,P.timer);
j.on("end",A)
},1E3*u);
j._onendTimer.push(G);
P.timer=j._onendTimer[j._onendTimer.length-1];
if(j._webAudio){
G=j._sprite[d][0]/1E3;
var N=j._sprite[d][1]/1E3;
m.id=A;
m.paused=!1;
G=[v,G,N];
N=j._nodeById(A);
N.bufferSource=c.createBufferSource();
N.bufferSource.buffer=
b[j._src];
N.bufferSource.connect(N.panner);
N.bufferSource.loop=G[0];
G[0]&&(N.bufferSource.loopStart=G[1],N.bufferSource.loopEnd=G[1]+G[2]);
N.bufferSource.playbackRate.value=j._rate;
j._playStart=c.currentTime;
m.gain.value=j._volume;
"undefined"===typeof m.bufferSource.start?m.bufferSource.noteGrainOn(0,p,u):m.bufferSource.start(0,p,u)
}else if(4===m.readyState)m.id=A,m.currentTime=p,m.muted=q._muted,m.volume=j._volume*q.volume(),setTimeout(function(){
m.play()
},0);
else{
j._clearEndTimer(G);
var za=d,na=
f,sa=function(){
j.play(za,na);
m.removeEventListener("canplaythrough",sa,!1)
};
m.addEventListener("canplaythrough",sa,!1);
return j
}j.on("play");
"function"===typeof f&&f(A);
return j
});
return j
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
b*q.volume());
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
var j=d?f._nodeById(d):f._activeNode();
if(j)return 0<=b?(f.pause(d),j._pos=b,f.play(j._sprite,d),f):f._webAudio?j._pos+(c.currentTime-f._playStart):j.currentTime;
if(0<=b)return f;

for(j=0;
j<f._audioNode.length;
j++)if(f._audioNode[j].paused&&4===f._audioNode[j].readyState)return f._webAudio?f._audioNode[j]._pos:f._audioNode[j].currentTime
},pos3d:function(b,c,d,f){
var j=this;
c="undefined"===typeof c||!c?0:c;
d="undefined"===typeof d||!d?-0.5:d;
if(!j._loaded)return j.on("play",function(){
j.pos3d(b,c,d,f)
}),j;
if(0<=b||0>b){
if(j._webAudio){
var q=f?j._nodeById(f):j._activeNode();
q&&(j._pos3d=[b,c,d],q.panner.setPosition(b,c,d))
}
}else return j._pos3d;
return j
},fade:function(b,c,d,
f,j){
var q=this,m=Math.abs(b-c),p=b>c?"down":"up",m=m/0.01,u=d/m;
if(!q._loaded)return q.on("load",function(){
q.fade(b,c,d,f,j)
}),q;
q.volume(b,j);
for(var v=1;
v<=m;
v++)(function(){
var b=Math.round(1E3*(q._volume+("up"===p?0.01:-0.01)*v))/1E3;
setTimeout(function(){
q.volume(b,j);
b===c&&f&&f()
},u*v)
})()
},fadeIn:function(b,c,d){
return this.volume(0).play().fade(0,b,c,d)
},fadeOut:function(b,c,d,f){
var j=this;
return j.fade(j._volume,b,c,function(){
d&&d();
j.pause(f);
j.on("end")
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
b[d].connect(m);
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
for(var d=this["_on"+b],f=c.toString(),j=0;
j<d.length;
j++)if(f===d[j].toString()){
d.splice(j,1);
break
}return this
},unload:function(){
for(var c=this._audioNode,d=0;
d<this._audioNode.length;
d++)c[d].paused||this.stop(c[d].id),this._webAudio?c[d].disconnect(0):c[d].src="";
c=q._howls.indexOf(this);
null!==c&&0<=c&&q._howls.splice(c,1);
delete b[this._src]
}
};
if(d)var A=function(b,c){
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
Howler:q,Howl:v
}
});
"undefined"!==typeof exports&&(exports.Howler=q,exports.Howl=v);
window.Howler=q;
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
if("function"!==typeof this)throw new TypeError("Function.prototype.bind - what is trying to be bound is not callable");
var c=Array.prototype.slice.call(arguments,1),d=this,f=function(){

},j=function(){
return d.apply(this instanceof f&&b?
this:b,c.concat(Array.prototype.slice.call(arguments)))
};
f.prototype=this.prototype;
j.prototype=new f;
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
if(b instanceof Array)for(var c=[],d=0,f=b.length;
d<f;
d++)c[d]=ig.copy(b[d]);
else for(d in c={

},b)c[d]=ig.copy(b[d]);
return c
},merge:function(b,c){
for(var d in c){
var f=c[d];
if("object"!=typeof f||f instanceof HTMLElement||f instanceof ig.Class||null===f)b[d]=f;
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
},setVendorAttribute:function(b,c,d){
var f=c.charAt(0).toUpperCase()+c.substr(1);
b[c]=b["ms"+f]=b["moz"+f]=b["webkit"+f]=b["o"+f]=d
},getVendorAttribute:function(b,c){
var d=c.charAt(0).toUpperCase()+c.substr(1);
return b[c]||b["ms"+d]||b["moz"+d]||b["webkit"+d]||b["o"+d]
},normalizeVendorAttribute:function(b,c){
var d=ig.getVendorAttribute(b,c);
!b[c]&&d&&(b[c]=d)
},getImagePixels:function(b,c,d,f,j){
var n=ig.$new("canvas");
n.width=b.width;
n.height=
b.height;
var m=n.getContext("2d");
ig.System.SCALE.CRISP(n,m);
var p=ig.getVendorAttribute(m,"backingStorePixelRatio")||1;
ig.normalizeVendorAttribute(m,"getImageDataHD");
var F=b.width/p,M=b.height/p;
n.width=Math.ceil(F);
n.height=Math.ceil(M);
m.drawImage(b,0,0,F,M);
return 1===p?m.getImageData(c,d,f,j):m.getImageDataHD(c,d,f,j)
},module:function(b){
if(ig._current)throw"Module '"+ig._current.name+"' defines nothing";
if(ig.modules[b]&&ig.modules[b].body)throw"Module '"+b+"' is already defined";
ig._current=
{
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
},log:function(){

},assert:function(){

},show:function(){

},mark:function(){

},_loadScript:function(b,c){
ig.modules[b]={
name:b,requires:[],
loaded:!1,body:null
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
for(var d=ig._loadQueue[c],f=!0,j=0;
j<d.requires.length;
j++){
var m=d.requires[j];
ig.modules[m]?ig.modules[m].loaded||
(f=!1):(f=!1,ig._loadScript(m,d.name))
}f&&d.body&&(ig._loadQueue.splice(c,1),d.loaded=!0,d.body(),b=!0,c--)
}if(b)ig._execModules();
else if(!ig.baked&&0==ig._waitForOnload&&0!=ig._loadQueue.length){
b=[];
for(c=0;
c<ig._loadQueue.length;
c++){
f=[];
m=ig._loadQueue[c].requires;
for(j=0;
j<m.length;
j++)d=ig.modules[m[j]],(!d||!d.loaded)&&f.push(m[j]);
b.push(ig._loadQueue[c].name+" (requires: "+f.join(", ")+")")
}throw"Unresolved (or circular?) dependencies. Most likely there's a name/path mismatch for one of the listed modules or a previous syntax error prevents a module from loading:\n"+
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
ig.ua.winPhone=/Windows Phone/i.test(navigator.userAgent);
ig.ua.is_uiwebview=/(iPhone|iPod|iPad).*AppleWebKit(?!.*Safari)/i.test(navigator.userAgent);
ig.ua.is_safari_or_uiwebview=/(iPhone|iPod|iPad).*AppleWebKit/i.test(navigator.userAgent);
ig.ua.iOS=ig.ua.iPhone||ig.ua.iPad;
ig.ua.iOS6_tag=/OS 6_/i.test(navigator.userAgent);
ig.ua.iOS6=(ig.ua.iPhone||ig.ua.iPad)&&
ig.ua.iOS6_tag;
ig.ua.iOSgt5=ig.ua.iOS&&5<parseInt(navigator.appVersion.match(/OS (\d+)_(\d+)_?(\d+)?/)[1]);
ig.ua.HTCONE=/HTC_One/i.test(navigator.userAgent);
ig.ua.winPhone=/Windows Phone/i.test(navigator.userAgent);
ig.ua.Kindle=/Silk/i.test(navigator.userAgent);
ig.ua.touchDevice="ontouchstart"in b||b.navigator.msMaxTouchPoints;
ig.ua.mobile=ig.ua.iOS||ig.ua.android||ig.ua.iOS6||ig.ua.winPhone||ig.ua.Kindle||/mobile/i.test(navigator.userAgent)
},_initDOMReady:function(){
ig.modules["dom.ready"]?ig._execModules():
(ig._boot(),ig.modules["dom.ready"]={
requires:[],loaded:!1,body:null
},ig._waitForOnload++,"complete"===document.readyState?ig._DOMReady():(document.addEventListener("DOMContentLoaded",ig._DOMReady,!1),b.addEventListener("load",ig._DOMReady,!1)))
}
};
ig.normalizeVendorAttribute(b,"requestAnimationFrame");
if(b.requestAnimationFrame){
var c=1,d={

};
b.ig.setAnimation=function(f,j){
var m=c++;
d[m]=!0;
var p=function(){
d[m]&&(b.requestAnimationFrame(p,j),f())
};
b.requestAnimationFrame(p,j);
return m
};
b.ig.clearAnimation=
function(b){
delete d[b]
}
}else b.ig.setAnimation=function(c){
return b.setInterval(c,1E3/60)
},b.ig.clearAnimation=function(c){
b.clearInterval(c)
};
var f=!1,j=/xyz/.test(function(){
xyz
})?/\bparent\b/:/.*/,m=0;
b.ig.Class=function(){

};
var p=function(b){
var c=this.prototype,d={

},f;
for(f in b)"function"==typeof b[f]&&"function"==typeof c[f]&&j.test(b[f])?(d[f]=c[f],c[f]=function(b,c){
return function(){
var f=this.parent;
this.parent=d[b];
var j=c.apply(this,arguments);
this.parent=f;
return j
}
}(f,b[f])):c[f]=
b[f]
};
b.ig.Class.extend=function(c){
function d(){
if(!f){
if(this.staticInstantiate){
var b=this.staticInstantiate.apply(this,arguments);
if(b)return b
}for(var c in this)"object"==typeof this[c]&&(this[c]=ig.copy(this[c]));
this.init&&this.init.apply(this,arguments)
}return this
}var v=this.prototype;
f=!0;
var A=new this;
f=!1;
for(var l in c)A[l]="function"==typeof c[l]&&"function"==typeof v[l]&&j.test(c[l])?function(b,c){
return function(){
var d=this.parent;
this.parent=v[b];
var f=c.apply(this,arguments);
this.parent=
d;
return f
}
}(l,c[l]):c[l];
d.prototype=A;
d.prototype.constructor=d;
d.extend=b.ig.Class.extend;
d.inject=p;
d.classId=A.classId=++m;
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
this.height),d=this.width*b,f=this.height*b,j=ig.$new("canvas");
j.width=d;
j.height=f;
for(var m=j.getContext("2d"),p=m.getImageData(0,0,d,f),q=0;
q<f;
q++)for(var u=0;
u<d;
u++){
var v=4*(Math.floor(q/b)*this.width+Math.floor(u/b)),A=4*(q*d+u);
p.data[A]=c.data[v];
p.data[A+1]=c.data[v+1];
p.data[A+2]=c.data[v+2];
p.data[A+3]=c.data[v+3]
}m.putImageData(p,0,0);
this.data=j
},draw:function(b,c,d,f,j,m){
if(this.loaded){
var p=ig.system.scale;
j=(j?j:this.width)*p;
m=(m?m:this.height)*p;
ig.system.context.drawImage(this.data,
d?d*p:0,f?f*p:0,j,m,ig.system.getDrawPos(b),ig.system.getDrawPos(c),j,m);
ig.Image.drawCount++
}
},drawTile:function(b,c,d,f,j,m,p){
j=j?j:f;
if(this.loaded&&!(f>this.width||j>this.height)){
var q=ig.system.scale,u=Math.floor(f*q),v=Math.floor(j*q),A=m?-1:1,l=p?-1:1;
if(m||p)ig.system.context.save(),ig.system.context.scale(A,l);
ig.system.context.drawImage(this.data,Math.floor(d*f)%this.width*q,Math.floor(d*f/this.width)*j*q,u,v,ig.system.getDrawPos(b)*A-(m?u:0),ig.system.getDrawPos(c)*l-(p?v:0),u,v);
(m||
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
},draw:function(b,c,d,f){
"string"!=typeof b&&(b=b.toString());
if(-1!==b.indexOf("\n")){
b=b.split("\n");
for(var j=this.height+this.lineSpacing,m=0;
m<b.length;
m++)this.draw(b[m],c,d+m*j,f)
}else{
if(f==ig.Font.ALIGN.RIGHT||f==ig.Font.ALIGN.CENTER)m=this._widthForLine(b),c-=f==ig.Font.ALIGN.CENTER?m/2:m;
1!==this.alpha&&(ig.system.context.globalAlpha=this.alpha);
for(m=0;
m<b.length;
m++)f=b.charCodeAt(m),
c+=this._drawChar(f-this.firstChar,c,d);
1!==this.alpha&&(ig.system.context.globalAlpha=1);
ig.Image.drawCount+=b.length
}
},_drawChar:function(b,c,d){
if(!this.loaded||0>b||b>=this.indices.length)return 0;
var f=ig.system.scale,j=this.widthMap[b]*f,m=(this.height-2)*f;
ig.system.context.drawImage(this.data,this.indices[b]*f,0,j,m,ig.system.getDrawPos(c),ig.system.getDrawPos(d),j,m);
return this.widthMap[b]+this.letterSpacing
},_loadMetrics:function(b){
this.height=b.height-1;
this.widthMap=[];
this.indices=
[];
for(var c=ig.getImagePixels(b,0,b.height-1,b.width,1),d=0,f=0,j=0;
j<b.width;
j++){
var m=4*j+3;
127<c.data[m]?f++:128>c.data[m]&&f&&(this.widthMap.push(f),this.indices.push(j-f),d++,f=0)
}this.widthMap.push(f);
this.indices.push(j-f)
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
var f=ig.prefix+b.replace(/[^\.]+$/,this.format.ext)+ig.nocache;
if(this.clips[b]){
if(c&&this.clips[b].length<ig.Sound.channels)for(c=this.clips[b].length;
c<
ig.Sound.channels;
c++){
var j=new Audio(f);
j.load();
this.clips[b].push(j)
}return this.clips[b][0]
}var m=new Audio(f);
d&&(m.addEventListener("canplaythrough",function q(c){
m.removeEventListener("canplaythrough",q,!1);
d(b,!0,c)
},!1),m.addEventListener("error",function(c){
d(b,!1,c)
},!1));
m.preload="auto";
m.load();
this.clips[b]=[m];
if(c)for(c=1;
c<ig.Sound.channels;
c++)j=new Audio(f),j.load(),this.clips[b].push(j);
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
fps:30,width:320,height:240,realWidth:320,realHeight:240,scale:1,tick:0,animationId:0,newGameClass:null,running:!1,delegate:null,clock:null,canvas:null,context:null,bgcanvas:null,bgcontext:null,init:function(b,c,d,f,j){
this.fps=c;
this.clock=new ig.Timer;
this.canvas=ig.$(b);
this.bgcanvas=ig.$("#bgcanvas");
this.resize(d,f,j);
this.context=this.canvas.getContext("2d");
this.bgcontext=this.bgcanvas.getContext("2d");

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
this.canvas.height=this.realHeight;
this.bgcanvas.width=this.realWidth;
this.bgcanvas.height=this.realHeight
},setGame:function(b){
this.running?this.newGameClass=b:this.setGameNow(b)
},
setGameNow:function(b){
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
this.context.fillRect(0,0,this.realWidth,
this.realHeight)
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
ig.setVendorAttribute(c,"imageSmoothingEnabled",
!1);
b.style.imageRendering="-moz-crisp-edges";
b.style.imageRendering="-o-crisp-edges";
b.style.imageRendering="-webkit-optimize-contrast";
b.style.imageRendering="crisp-edges";
b.style.msInterpolationMode="nearest-neighbor"
},SMOOTH:function(b,c){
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
ig.system.bgcanvas.addEventListener("mousewheel",b,!1);

ig.system.bgcanvas.addEventListener("DOMMouseScroll",b,!1);
ig.system.bgcanvas.addEventListener("contextmenu",this.contextmenu.bind(this),!1);
ig.system.bgcanvas.addEventListener("mousedown",this.keydown.bind(this),!1);
ig.system.bgcanvas.addEventListener("mouseup",this.keyup.bind(this),!1);
ig.system.bgcanvas.addEventListener("mousemove",this.mousemove.bind(this),!1);
ig.ua.touchDevice&&(ig.system.canvas.addEventListener("touchstart",this.keydown.bind(this),!1),ig.system.canvas.addEventListener("touchend",
this.keyup.bind(this),!1),ig.system.canvas.addEventListener("touchmove",this.mousemove.bind(this),!1),ig.system.canvas.addEventListener("MSPointerDown",this.keydown.bind(this),!1),ig.system.canvas.addEventListener("MSPointerUp",this.keyup.bind(this),!1),ig.system.canvas.addEventListener("MSPointerMove",this.mousemove.bind(this),!1),ig.system.canvas.style.msTouchAction="none",ig.system.bgcanvas.addEventListener("touchstart",this.keydown.bind(this),!1),ig.system.bgcanvas.addEventListener("touchend",
this.keyup.bind(this),!1),ig.system.bgcanvas.addEventListener("touchmove",this.mousemove.bind(this),!1),ig.system.bgcanvas.addEventListener("MSPointerDown",this.keydown.bind(this),!1),ig.system.bgcanvas.addEventListener("MSPointerUp",this.keyup.bind(this),!1),ig.system.bgcanvas.addEventListener("MSPointerMove",this.mousemove.bind(this),!1),ig.system.bgcanvas.style.msTouchAction="none")
}
},initKeyboard:function(){
this.isUsingKeyboard||(this.isUsingKeyboard=!0,window.addEventListener("keydown",this.keydown.bind(this),
!1),window.addEventListener("keyup",this.keyup.bind(this),!1))
},initAccelerometer:function(){
this.isUsingAccelerometer||window.addEventListener("devicemotion",this.devicemotion.bind(this),!1)
},mousewheel:function(b){
var c=this.bindings[0<(b.wheelDelta?b.wheelDelta:-1*b.detail)?ig.KEY.MWHEEL_UP:ig.KEY.MWHEEL_DOWN];
c&&(this.actions[c]=!0,this.presses[c]=!0,this.delayedKeyup[c]=!0,b.stopPropagation(),b.preventDefault())
},mousemove:function(b){
var c=parseInt(ig.system.canvas.offsetWidth)||ig.system.realWidth;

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
if(!("INPUT"==c||"TEXTAREA"==c))if(c="keydown"==b.type?b.keyCode:2==b.button?ig.KEY.MOUSE2:
ig.KEY.MOUSE1,("touchstart"==b.type||"mousedown"==b.type)&&this.mousemove(b),c=this.bindings[c])this.actions[c]=!0,this.locks[c]||(this.presses[c]=!0,this.locks[c]=!0),b.stopPropagation(),window.frameElement&&"IFRAME"==window.frameElement.nodeName||b.preventDefault()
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
var d=ig.$(b),f=this;
d.addEventListener("touchstart",function(b){
f.touchStart(b,c)
},!1);
d.addEventListener("touchend",function(b){
f.touchEnd(b,c)
},!1);
d.addEventListener("MSPointerDown",function(b){
f.touchStart(b,c)
},!1);
d.addEventListener("MSPointerUp",function(b){
f.touchEnd(b,c)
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
name:"bite",path:"media/audio/bite"
},{
name:"cutie",path:"media/audio/cutie"
},{
name:"puff",path:"media/audio/puff"
},{
name:"light",path:"media/audio/light"
},{
name:"wood",path:"media/audio/wood"
},{
name:"over",path:"media/audio/over"
}],debug:!1,init:function(){
ig.ua.mobile?(this.initSfx(),this.setupJukebox()):(this.initSfx(),this.setupDesktopMusic());
this.setupWindowHandler()
},allVoSoundLoaded:function(){
if(this.voSoundLoaded.length>=this.voSoundsToLoad.length){
this.debug&&console.log("Vo ready");
for(index=
0;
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
ig.ua.mobile?this.pausePosition=this.jukebox.player.pause():ig.music.pause();
this.bgmPlaying=
!1
},playBackgroundMusic:function(){
this.bgmPlaying||(this.bgmStarted=!0,ig.ua.mobile?this.pausePosition?this.jukebox.player.resume(this.pausePosition):this.jukebox.player.play(this.jukebox.player.settings.spritemap.music.start,!0):ig.music.play(),this._unMuteBackgroundMusic(),this.bgmPlaying=!0)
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
var f=c+this.formats.ogg;
c+=this.formats.mp3;
this.SOUNDID[b]=b;
this[b]=d?new Howl({
urls:[f,c],onload:d
}):new Howl({
urls:[f,c]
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
},_muteBackgroundMusic:function(){
ig.ua.mobile?(this.stopBackgroundMusic(),this.jukebox.player.setVolume(0)):ig.music.volume=0;
this.debug&&console.log("BGM muted")
},_unMuteBackgroundMusic:function(){
this.bgmStarted&&(ig.ua.mobile?(this.pausePosition?this.jukebox.player.resume(this.pausePosition):this.jukebox.player.play(this.jukebox.player.settings.spritemap.music.start,!0),this.jukebox.player.setVolume(1)):ig.music.volume=1,this.debug&&console.log("BGM can play"))
},
focusBlurMute:function(){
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
ig.soundHandler&&
ig.soundHandler.focusBlurUnmute()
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
this.addSound(this.sfxSoundsToLoad[index].name,
this.sfxSoundsToLoad[index].path,b)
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
ig.music.add("media/audio/bgm.*","background")
},setupJukebox:function(){
ig.ua.mobile&&(this.jukebox=new ig.Jukebox,this.pausePosition=this.jukebox.player.settings.spritemap.music.start)
},
forceLoopBGM:function(){
if(!this.forceMuted&&this.bgmPlaying&&this.jukebox&&this.jukebox.player&&this.jukebox.player.settings.spritemap.music&&this.jukebox.player.settings.spritemap.music.loop){
if(0<=this.prevTime)if(this.jukebox.player.getCurrentTime()===this.prevTime){
if(this.silentCounter||(this.silentCounter=0),this.silentCounter++,this.jukebox.player.getCurrentTime()>=this.jukebox.player.settings.spritemap.music.end||this.silentCounter>0.0010*ig.soundHandler.jukebox.player.settings.timeout*ig.system.fps)this.jukebox.player.pause(),
this.jukebox.player.play(this.jukebox.player.settings.spritemap.music.start,!0),this.silentCounter=null
}else this.silentCounter=null;
this.prevTime=this.jukebox.player.getCurrentTime()
}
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
ig.main=function(b,c,d,f,j,m,p){
ig.system=new ig.System(b,d,f,j,m||1);
ig.input=new ig.Input;
ig.soundManager=new ig.SoundManager;
ig.music=new ig.Music;
ig.ready=!0;
ig.soundHandler=new ig.SoundHandler;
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
var f=this.constructor.prototype;
this.pos.x=b;
this.pos.y=c;
this.last.x=b;
this.last.y=c;
this.vel.x=f.vel.x;
this.vel.y=f.vel.y;
this.accel.x=f.accel.x;
this.accel.y=f.accel.y;
this.health=f.health;
this._killed=f._killed;
this.standing=f.standing;
this.type=f.type;
this.checkAgainst=f.checkAgainst;
this.collides=f.collides;
ig.merge(this,d)
},addAnim:function(b,c,d,f){
if(!this.animSheet)throw"No animSheet to add the animation "+
b+" to.";
c=new ig.Animation(this.animSheet,c,d,f);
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
},getNewVelocity:function(b,c,d,f){
return c?(b+c*ig.system.tick).limit(-f,f):d?(c=d*ig.system.tick,0<b-c?b-c:0>b+c?b+c:0):b.limit(-f,f)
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
var f=b.pos.x+b.size.x-c.pos.x;
d?(d.vel.x=-d.vel.x*d.bounciness+(b===d?c:b).vel.x,c=ig.game.collisionMap.trace(d.pos.x,d.pos.y,d==b?-f:f,0,d.size.x,d.size.y),d.pos.x=c.pos.x):(d=(b.vel.x-c.vel.x)/2,b.vel.x=-d,c.vel.x=d,d=ig.game.collisionMap.trace(b.pos.x,b.pos.y,-f/2,0,b.size.x,b.size.y),b.pos.x=Math.floor(d.pos.x),b=ig.game.collisionMap.trace(c.pos.x,c.pos.y,f/2,0,c.size.x,c.size.y),c.pos.x=Math.ceil(b.pos.x))
};

ig.Entity.seperateOnYAxis=function(b,c,d){
var f=b.pos.y+b.size.y-c.pos.y;
if(d){
c=b===d?c:b;
d.vel.y=-d.vel.y*d.bounciness+c.vel.y;
var j=0;
d==b&&Math.abs(d.vel.y-c.vel.y)<d.minBounceVelocity&&(d.standing=!0,j=c.vel.x*ig.system.tick);
b=ig.game.collisionMap.trace(d.pos.x,d.pos.y,j,d==b?-f:f,d.size.x,d.size.y);
d.pos.y=b.pos.y;
d.pos.x=b.pos.x
}else ig.game.gravity&&(c.standing||0<b.vel.y)?(d=ig.game.collisionMap.trace(b.pos.x,b.pos.y,0,-(b.pos.y+b.size.y-c.pos.y),b.size.x,b.size.y),b.pos.y=d.pos.y,0<b.bounciness&&
b.vel.y>b.minBounceVelocity?b.vel.y*=-b.bounciness:(b.standing=!0,b.vel.y=0)):(d=(b.vel.y-c.vel.y)/2,b.vel.y=-d,c.vel.y=d,j=c.vel.x*ig.system.tick,d=ig.game.collisionMap.trace(b.pos.x,b.pos.y,j,-f/2,b.size.x,b.size.y),b.pos.y=d.pos.y,b=ig.game.collisionMap.trace(c.pos.x,c.pos.y,0,f/2,c.size.x,c.size.y),c.pos.y=b.pos.y)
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
var d=Math.floor(b/this.tilesize),f=Math.floor(c/this.tilesize);
return 0<=d&&d<this.width&&0<=f&&f<this.height?this.data[f][d]:0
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
},trace:function(b,c,j,m,p,q){
var u={
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:b,y:c
},tile:{
x:0,y:0
}
},v=Math.ceil(Math.max(Math.abs(j),Math.abs(m))/this.tilesize);
if(1<v)for(var A=j/v,l=m/v,n=0;
n<v&&(A||l)&&!(this._traceStep(u,
b,c,A,l,p,q,j,m,n),b=u.pos.x,c=u.pos.y,u.collision.x&&(j=A=0),u.collision.y&&(m=l=0),u.collision.slope);
n++);
else this._traceStep(u,b,c,j,m,p,q,j,m,0);
return u
},_traceStep:function(b,c,j,m,p,q,u,v,A,l){
b.pos.x+=m;
b.pos.y+=p;
var n=0;
if(m){
var s=0<m?q:0,J=0>m?this.tilesize:0,n=Math.max(Math.floor(j/this.tilesize),0),F=Math.min(Math.ceil((j+u)/this.tilesize),this.height);
m=Math.floor((b.pos.x+s)/this.tilesize);
var M=Math.floor((c+s)/this.tilesize);
if(0<l||m==M||0>M||M>=this.width)M=-1;
if(0<=m&&m<this.width)for(var D=
n;
D<F&&!(-1!=M&&(n=this.data[D][M],1<n&&n<=this.lastSlope&&this._checkTileDef(b,n,c,j,v,A,q,u,M,D)));
D++)if(n=this.data[D][m],1==n||n>this.lastSlope||1<n&&this._checkTileDef(b,n,c,j,v,A,q,u,m,D)){
if(1<n&&n<=this.lastSlope&&b.collision.slope)break;
b.collision.x=!0;
b.tile.x=n;
c=b.pos.x=m*this.tilesize-s+J;
v=0;
break
}
}if(p){
s=0<p?u:0;
p=0>p?this.tilesize:0;
n=Math.max(Math.floor(b.pos.x/this.tilesize),0);
J=Math.min(Math.ceil((b.pos.x+q)/this.tilesize),this.width);
D=Math.floor((b.pos.y+s)/this.tilesize);

F=Math.floor((j+s)/this.tilesize);
if(0<l||D==F||0>F||F>=this.height)F=-1;
if(0<=D&&D<this.height)for(m=n;
m<J&&!(-1!=F&&(n=this.data[F][m],1<n&&n<=this.lastSlope&&this._checkTileDef(b,n,c,j,v,A,q,u,m,F)));
m++)if(n=this.data[D][m],1==n||n>this.lastSlope||1<n&&this._checkTileDef(b,n,c,j,v,A,q,u,m,D)){
if(1<n&&n<=this.lastSlope&&b.collision.slope)break;
b.collision.y=!0;
b.tile.y=n;
b.pos.y=D*this.tilesize-s+p;
break
}
}
},_checkTileDef:function(b,c,j,m,p,q,u,v,A,l){
var n=this.tiledef[c];
if(!n)return!1;
c=(n[2]-
n[0])*this.tilesize;
var s=(n[3]-n[1])*this.tilesize,J=n[4];
u=j+p+(0>s?u:0)-(A+n[0])*this.tilesize;
v=m+q+(0<c?v:0)-(l+n[1])*this.tilesize;
if(0<c*v-s*u){
if(0>p*-s+q*c)return J;
A=Math.sqrt(c*c+s*s);
l=s/A;
A=-c/A;
var F=u*l+v*A,n=l*F,F=A*F;
if(n*n+F*F>=p*p+q*q)return J||0.5>c*(v-q)-s*(u-p);
b.pos.x=j+p-n;
b.pos.y=m+q-F;
b.collision.slope={
x:c,y:s,nx:l,ny:A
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
var d=Math.ceil(b/this.chunkSize),f=Math.ceil(c/this.chunkSize);
this.preRenderedChunks=[];
for(var j=0;
j<f;
j++){
this.preRenderedChunks[j]=[];
for(var m=0;
m<d;
m++)this.preRenderedChunks[j][m]=this.preRenderChunk(m,j,m==d-1?b-m*this.chunkSize:this.chunkSize,j==f-1?
c-j*this.chunkSize:this.chunkSize)
}
},preRenderChunk:function(b,c,d,f){
var j=d/this.tilesize/ig.system.scale+1,m=f/this.tilesize/ig.system.scale+1,p=b*this.chunkSize/ig.system.scale%this.tilesize,q=c*this.chunkSize/ig.system.scale%this.tilesize;
b=Math.floor(b*this.chunkSize/this.tilesize/ig.system.scale);
c=Math.floor(c*this.chunkSize/this.tilesize/ig.system.scale);
var u=ig.$new("canvas");
u.width=d;
u.height=f;
u.retinaResolutionEnabled=!1;
f=u.getContext("2d");
ig.System.scaleMode(u,f);
d=ig.system.context;

ig.system.context=f;
for(f=0;
f<j;
f++)for(var v=0;
v<m;
v++)if(f+b<this.width&&v+c<this.height){
var A=this.data[v+c][f+b];
A&&this.tiles.drawTile(f*this.tilesize-p,v*this.tilesize-q,A-1,this.tilesize)
}ig.system.context=d;
return u
},draw:function(){
this.tiles.loaded&&this.enabled&&(this.preRender?this.drawPreRendered():this.drawTiled())
},drawPreRendered:function(){
this.preRenderedChunks||this.preRenderMapToChunks();
var b=ig.system.getDrawPos(this.scroll.x),c=ig.system.getDrawPos(this.scroll.y);
if(this.repeat)var d=
this.width*this.tilesize*ig.system.scale,b=(b%d+d)%d,d=this.height*this.tilesize*ig.system.scale,c=(c%d+d)%d;
var d=Math.max(Math.floor(b/this.chunkSize),0),f=Math.max(Math.floor(c/this.chunkSize),0),j=Math.ceil((b+ig.system.realWidth)/this.chunkSize),m=Math.ceil((c+ig.system.realHeight)/this.chunkSize),p=this.preRenderedChunks[0].length,q=this.preRenderedChunks.length;
this.repeat||(j=Math.min(j,p),m=Math.min(m,q));
for(var u=0;
f<m;
f++){
for(var v=0,A=d;
A<j;
A++){
var l=this.preRenderedChunks[f%q][A%p],
n=-b+A*this.chunkSize-v,s=-c+f*this.chunkSize-u;
ig.system.context.drawImage(l,n,s);
ig.Image.drawCount++;
this.debugChunks&&(ig.system.context.strokeStyle="#f0f",ig.system.context.strokeRect(n,s,this.chunkSize,this.chunkSize));
this.repeat&&l.width<this.chunkSize&&n+l.width<ig.system.realWidth&&(v+=this.chunkSize-l.width,j++)
}this.repeat&&l.height<this.chunkSize&&s+l.height<ig.system.realHeight&&(u+=this.chunkSize-l.height,m++)
}
},drawTiled:function(){
for(var b=0,c=null,d=(this.scroll.x/this.tilesize).toInt(),
f=(this.scroll.y/this.tilesize).toInt(),j=this.scroll.x%this.tilesize,m=this.scroll.y%this.tilesize,p=-j-this.tilesize,j=ig.system.width+this.tilesize-j,q=ig.system.height+this.tilesize-m,u=-1,m=-m-this.tilesize;
m<q;
u++,m+=this.tilesize){
var v=u+f;
if(v>=this.height||0>v){
if(!this.repeat)continue;
v=(v%this.height+this.height)%this.height
}for(var A=-1,l=p;
l<j;
A++,l+=this.tilesize){
b=A+d;
if(b>=this.width||0>b){
if(!this.repeat)continue;
b=(b%this.width+this.width)%this.width
}if(b=this.data[v][b])(c=this.anims[b-
1])?c.draw(l,m):this.tiles.drawTile(l,m,b-1,this.tilesize)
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
var f=new ig.BackgroundMap(d.tilesize,d.data,d.tilesetName);
f.anims=this.backgroundAnims[d.tilesetName]||
{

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
},getEntitiesByType:function(b){
b=
"string"===typeof b?ig.global[b]:b;
for(var c=[],d=0;
d<this.entities.length;
d++){
var f=this.entities[d];
f instanceof b&&!f._killed&&c.push(f)
}return c
},spawnEntity:function(b,c,d,f){
var j="string"===typeof b?ig.global[b]:b;
if(!j)throw"Can't spawn entity of type "+b;
b=new j(c,d,f||{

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
ig.system.context.clearRect(0,0,ig.system.realWidth,ig.system.realHeight);
this._rscreen.x=ig.system.getDrawPos(this.screen.x)/ig.system.scale;
this._rscreen.y=ig.system.getDrawPos(this.screen.y)/ig.system.scale;
var b;
for(b=
0;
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
if(!(d.type==ig.Entity.TYPE.NONE&&d.checkAgainst==
ig.Entity.TYPE.NONE&&d.collides==ig.Entity.COLLIDES.NEVER))for(var f={

},j=Math.floor(d.pos.y/this.cellSize),m=Math.floor((d.pos.x+d.size.x)/this.cellSize)+1,p=Math.floor((d.pos.y+d.size.y)/this.cellSize)+1,q=Math.floor(d.pos.x/this.cellSize);
q<m;
q++)for(var u=j;
u<p;
u++)if(b[q])if(b[q][u]){
for(var v=b[q][u],A=0;
A<v.length;
A++)d.touches(v[A])&&!f[v[A].id]&&(f[v[A].id]=!0,ig.Entity.checkPair(d,v[A]));
v.push(d)
}else b[q][u]=[d];
else b[q]={

},b[q][u]=[d]
}
}
});
ig.Game.SORT={
Z_INDEX:function(b,c){
return b.zIndex-
c.zIndex
},POS_X:function(b,c){
return b.pos.x+b.size.x-(c.pos.x+c.size.x)
},POS_Y:function(b,c){
return b.pos.y+b.size.y-(c.pos.y+c.size.y)
}
}
});
ig.baked=!0;

ig.module("plugins.splash-loader").requires("impact.loader","impact.animation").defines(function(){
ig.SplashLoader=ig.Loader.extend({
eatIm0:new ig.Image("media/graphics/sprites/eat0.png"),eatIm1:new ig.Image("media/graphics/sprites/eat1.png"),eatIm2:new ig.Image("media/graphics/sprites/eat2.png"),eatIm3:new ig.Image("media/graphics/sprites/eat3.png"),eatIm4:new ig.Image("media/graphics/sprites/eat4.png"),bgIm:new ig.Image("media/graphics/sprites/splashBg.png"),logoIm:new ig.Image("media/graphics/sprites/logo.png"),
shadowIm:new ig.Image("media/graphics/sprites/shadow2.png"),init:function(b,c){
this.parent(b,c);
ig.ua.mobile&&_SETTINGS.Ad.Mobile.Preroll.Enabled&&MobileAdInGamePreroll.Initialize();
var d=ig.system.context;
this.texter={

};
this.texter.text=d.font;
this.texter.fill=d.fillStyle;
this.texter.shadowBlur=d.shadowBlur;
this.texter.shadowColor=d.shadowColor;
this.texter.shadowSpread=d.shadowSpread;
this.logo={
x:240,y:148,sc:1,oriSc:0.8,scX:1,scY:1,alp:1,rot:0,textSize:26,tweening:!1,frameCount:0,frameTime:6,frame:20,
frameX:5,frameY:12,frames:[29,30,30,31,31,33,33,32,32,29,30,30,31,31,33,33,32,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,58,57,56,55,54,53,52,51],tFrame:1,tweenState:!1,loop:!1,ended:!1,cent:!0
};
this.base0={
x:140,y:356,sc:1,leadY:0,oriSc:0.8,scX:1,scY:1,alp:1,rot:0,textSize:26,tweening:!1,frameCount:0,frameTime:6,frame:20,frameX:5,frameY:12,frames:[29,30,30,31,31,33,33,32,32,29,30,30,31,31,33,33,32,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,
52,53,54,55,56,57,58,59,58,57,56,55,54,53,52,51],tFrame:1,tweenState:!1,loop:!1,ended:!1,cent:!0
};
this.base1={
x:246,y:356,sc:1,leadY:0,oriSc:0.6,scX:1,scY:1,alp:1,rot:0,textSize:26,tweening:!1,frameCount:0,frameTime:6,frame:20,frameX:5,frameY:12,frames:[29,30,30,31,31,33,33,32,32,29,30,30,31,31,33,33,32,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,58,57,56,55,54,53,52,51],tFrame:1,tweenState:!1,loop:!1,ended:!1,cent:!0
};
this.base2={
x:350,y:356,sc:1,oriSc:0.6,
scX:1,scY:1,alp:1,leadY:0,rot:0,textSize:26,tweening:!1,frameCount:0,frameTime:6,frame:20,frameX:5,frameY:12,frames:[29,30,30,31,31,33,33,32,32,29,30,30,31,31,33,33,32,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,58,57,56,55,54,53,52,51],tFrame:1,tweenState:!1,loop:!1,ended:!1,cent:!0
};
this.base3={
x:196,y:456,sc:1,oriSc:0.6,scX:1,scY:1,alp:1,rot:0,leadY:0,textSize:26,tweening:!1,frameCount:0,frameTime:6,frame:20,frameX:5,frameY:12,frames:[29,30,30,31,31,33,33,
32,32,29,30,30,31,31,33,33,32,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,58,57,56,55,54,53,52,51],tFrame:1,tweenState:!1,loop:!1,ended:!1,cent:!0
};
this.base4={
x:298,y:456,sc:1,leadY:0,oriSc:0.6,scX:1,scY:1,alp:1,rot:0,textSize:26,tweening:!1,frameCount:0,frameTime:6,frame:20,frameX:5,frameY:12,frames:[29,30,30,31,31,33,33,32,32,29,30,30,31,31,33,33,32,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,58,57,56,55,54,53,52,51],
tFrame:1,tweenState:!1,loop:!1,ended:!1,cent:!0
}
},simpleTweener:function(b,c,d){
if(b>c)return b-=d,b<c&&(b=c),b;
if(b<c)return b+=d,b>c&&(b=c),b;
if(b==c)return b
},runFrame:function(b){
!0!=this[b].ended&&(!1==this[b].loop&&this[b].frame==this[b].frames.length-1?this[b].ended=!0:1<this[b].frames.length&&(this[b].frameCount++,1<this[b].frameCount&&(this[b].frameCount=0,this[b].frame=(this[b].frame+1)%this[b].frames.length)))
},textSet:function(b,c,d){
if("bg"==b)var f=ig.system.bgcontext;
else"game"==b&&
(f=ig.system.context);
f.font=c+"px tex";
f.fillStyle=d
},textDraw:function(b,c,d,f){
if("bg"==b)var j=ig.system.bgcontext;
else"game"==b&&(j=ig.system.context);
b=j.measureText("M").width;
j.fillText(c,d-j.measureText(c).width/2,f+b/2);
j.font=this.texter.text;
j.fillStyle=this.texter.fill
},drawer:function(b,c,d,f,j,m,p,q,u,v,A,l,n,s){
b="bg"==b?ig.system.bgcontext:"game"==b?ig.system.context:ig.game["hidCtx"+b];
null==n&&(n=0);
null==s&&(s=0);
null==q&&(q=1);
null==u&&(u=1);
null==A&&(A=1);
var J=c.width/d*(j%
d);
j=c.height/f*Math.floor(j/d);
var F=c.width/d,M=c.height/f;
d=c.width/d*q;
f=c.height/f*u;
null==l||0==l?0<F&&0<M&&(b.globalAlpha=A,b.drawImage(c.data,J,j,F,M,v?m-d/2:m+n,v?p-f/2:p+s,d,f),b.globalAlpha=1):(n=v?-d/2:n||0,s=v?-f/2:s||0,0<F&&0<M&&(b.translate(m,p),b.rotate(2*Math.PI/360*l),b.globalAlpha=A,b.drawImage(c.data,J,j,F,M,n,s,d,f),this.ctx.setTransform(1,0,0,1,0,0)))
},end:function(){
this.parent();
var b=0<=document.URL.indexOf("localhost")?500:3E3;
window.setTimeout("ig.system.setGame(MyGame)",
b)
},setupCustomAnimation:function(){
this.customAnim=new ig.Animation(this.customAnim,0.05,[0,1,2,3,4,5]);
this.customAnim.currentFrame=0;
ig.loadingScreen=this;
ig.loadingScreen.animationTimer=window.setInterval("ig.loadingScreen.animate()",100)
},animate:function(){
this.customAnim.currentFrame<this.customAnim.sequence.length?this.customAnim.currentFrame++:this.customAnim.currentFrame=0;
this.customAnim.gotoFrame(this.customAnim.currentFrame)
},draw:function(){
this._drawStatus+=(this.status-this._drawStatus)/
5;
this.tex=Math.floor(100*(this.status/1))+"%";
this.drawer("game",this.bgIm,1,1,0,0,0);
if(1==this.logo.scX||0.98==this.logo.scX)this.logo.tweenState=!this.logo.tweenState;
this.logo.scX=!0==this.logo.tweenState?this.simpleTweener(this.logo.scX,1,1E-4):this.simpleTweener(this.logo.scX,0.98,1E-4);
this.logo.scY=!0==this.logo.tweenState?this.simpleTweener(this.logo.scY,0.99,1E-4):this.simpleTweener(this.logo.scY,1,1E-4);
this.drawer("game",this.logoIm,1,1,0,this.logo.x,this.logo.y,this.logo.scX*this.logo.oriSc,
this.logo.scY*this.logo.oriSc,!0);
for(var b=0;
5>b;
b++){
if(1==this["base"+b].scY||0.95==this["base"+b].scY)this["base"+b].tweenState=!this["base"+b].tweenState;
this["base"+b].scY=!0==this["base"+b].tweenState?this.simpleTweener(this["base"+b].scY,0.95,0.0010):this.simpleTweener(this["base"+b].scY,1,0.0010);
this["base"+b].leadY=!0==this["base"+b].tweenState?this.simpleTweener(this["base"+b].scY,8,0.0010):this.simpleTweener(this["base"+b].scY,0,0.0010);
this.runFrame("base"+b);
this.drawer("game",this.shadowIm,
1,1,0,this["base"+b].x,this["base"+b].y+25,0.75*this["base"+b].scX,0.75,!0);
this.drawer("game",this["eatIm"+b],this["base"+b].frameX,this["base"+b].frameY,this["base"+b].frames[this["base"+b].frame],this["base"+b].x,this["base"+b].y+this.base0.leadY,this["base"+b].scX*this.base0.oriSc,this["base"+b].scY*this.base0.oriSc,!0)
}this.textSet("game",22,"#CED62F");
this.textDraw("game","Loading:",240,540);
this.textSet("game",32,"white");
this.textDraw("game",this.tex,240,569)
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
var j={

},m={

},p={

},q=0,u=!1,v=!1,A=!1;
this.duration=d;
this.paused=
this.complete=!1;
this.easing=ig.Tween.Easing.Linear.EaseNone;
this.onComplete=!1;
this.loop=this.delay=0;
this.loopCount=-1;
this.targ=null;
this.seq=0;
ig.merge(this,f);
this.loopNum=this.loopCount;
this.chain=function(b){
A=b
};
this.initEnd=function(b,c,d){
if("object"!==typeof c[b])d[b]=c[b];
else for(subprop in c[b])d[b]||(d[b]={

}),this.initEnd(subprop,c[b],d[b])
};
this.initStart=function(b,c,d,f){
if("object"!==typeof d[b])"undefined"!==typeof c[b]&&(f[b]=d[b]);
else for(subprop in d[b])f[b]||(f[b]={

}),"undefined"!==
typeof c[b]&&this.initStart(subprop,c[b],d[b],f[b])
};
this.start=function(){
this.paused=this.complete=!1;
this.loopNum=this.loopCount;
q=0;
-1==b.tweens.indexOf(this)&&b.tweens.push(this);
v=!0;
u=new ig.Timer;
for(var d in c)this.initEnd(d,c,m);
for(d in m)this.initStart(d,m,b,j),this.initDelta(d,p,b,m)
};
this.initDelta=function(b,c,d,f){
if("object"!==typeof f[b])c[b]=f[b]-d[b];
else for(subprop in f[b])c[b]||(c[b]={

}),this.initDelta(subprop,c[b],d[b],f[b])
};
this.propUpdate=function(b,c,d,f,j){
if("object"!==
typeof d[b])c[b]="undefined"!=typeof d[b]?d[b]+f[b]*j:c[b];
else for(subprop in d[b])this.propUpdate(subprop,c[b],d[b],f[b],j)
};
this.propSet=function(b,c,d){
if("object"!==typeof c[b])d[b]=c[b];
else for(subprop in c[b])d[b]||(d[b]={

}),this.propSet(subprop,c[b],d[b])
};
this.update=function(){
if(!v)return!1;
if(this.delay){
if(u.delta()<this.delay)return;
this.delay=0;
u.reset()
}if(this.paused||this.complete)return!1;
var c=(u.delta()+q)/this.duration,c=1<c?1:c,d=this.easing(c);
for(property in p)this.propUpdate(property,
b,j,p,d);
if(1<=c){
if(0==this.loopNum||!this.loop){
this.complete=!0;
if(this.onComplete)this.onComplete();
A&&A.start();
return!1
}if(this.loop==ig.Tween.Loop.Revert){
for(property in j)this.propSet(property,j,b);
q=0;
u.reset();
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
for(property in m)this.initDelta(property,p,b,m);
q=0;
u.reset();
-1!=this.loopNum&&this.loopNum--
}
}
};
this.pause=function(){
this.paused=!0;
q+=
u.delta()
};
this.resume=function(){
this.paused=!1;
u.reset()
};
this.stop=function(b){
b&&(this.loop=this.complete=this.paused=!1,q+=d,this.update());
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
ig.Tween.Easing.Elastic.EaseInOut=
function(b){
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
ig.module("plugins.jukebox").defines(function(){
ig.Jukebox=ig.Class.extend({
init:function(){
this.player=new jukebox.Player({
resources:["media/audio/bgm.mp3","media/audio/bgm.ogg"],autoplay:!1,spritemap:{
music:{
start:0,end:16.01,loop:!0
}
},timeout:1E3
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
var f=this.size.x,j=this.size.y;
this.scale.x=b||this.scale.x;
this.scale.y=c||this.scale.y;
this._scale.x=this.scale.x/ig.system.scale;
this._scale.y=this.scale.y/ig.system.scale;
this.offset.x=this._offset.x*this._scale.x;
this.offset.y=this._offset.y*this._scale.y;
this.size.x=this._size.x*this._scale.x;
this.size.y=this._size.y*this._scale.y;
null==
d&&(this.pos.x+=(f-this.size.x)/2,this.pos.y+=(j-this.size.y)/2)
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
this.checkClickableLayer("branding-splash",_SETTINGS.Branding.Logo.Link,_SETTINGS.Branding.Logo.NewWindow)
},doesClickableLayerExist:function(b){
for(k in dynamicClickableEntityDivs)if(k==b)return!0;
return!1
},checkClickableLayer:function(b,c,d){
"undefined"==typeof wm&&(this.doesClickableLayerExist(b)?(ig.game.showOverlay([b]),$("#"+b).find("[href]").attr("href",c)):this.createClickableOutboundLayer(b,c,"media/graphics/misc/invisible.png",
d))
},createClickableOutboundLayer:function(b,c,d,f){
var j=ig.$new("div");
j.id=b;
document.body.appendChild(j);
$("#"+j.id).css("float","left");
$("#"+j.id).css("position","absolute");
if(ig.ua.mobile){
var m=window.innerHeight/mobileHeight,p=window.innerWidth/mobileWidth;
$("#"+j.id).css("left",this.pos.x*p);
$("#"+j.id).css("top",this.pos.y*m);
$("#"+j.id).css("width",this.size.x*p);
$("#"+j.id).css("height",this.size.y*m)
}else m=w/2-destW/2,p=h/2-destH/2,console.log(m,p),$("#"+j.id).css("left",m+this.pos.x*
multiplier),$("#"+j.id).css("top",p+this.pos.y*multiplier),$("#"+j.id).css("width",this.size.x*multiplier),$("#"+j.id).css("height",this.size.y*multiplier);
f?$("#"+j.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>"):$("#"+j.id).html("<a href='"+c+"'><img style='width:100%;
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
_SETTINGS.Branding.Logo.LinkEnabled&&(console.log("logo link enabled"),this.checkClickableLayer(b,_SETTINGS.Branding.Logo.Link,_SETTINGS.Branding.Logo.NewWindow));
console.log("branding logo spawed ...")
},doesClickableLayerExist:function(b){
for(k in dynamicClickableEntityDivs)if(k==
b)return!0;
return!1
},checkClickableLayer:function(b,c,d){
"undefined"==typeof wm&&(this.doesClickableLayerExist(b)?(ig.game.showOverlay([b]),$("#"+b).find("[href]").attr("href",c)):this.createClickableOutboundLayer(b,c,"media/graphics/misc/invisible.png",d))
},createClickableOutboundLayer:function(b,c,d,f){
var j=ig.$new("div");
j.id=b;
document.body.appendChild(j);
$("#"+j.id).css("float","left");
$("#"+j.id).css("position","absolute");
if(ig.ua.mobile){
var m=window.innerHeight/mobileHeight,p=window.innerWidth/
mobileWidth;
$("#"+j.id).css("left",this.pos.x*p);
$("#"+j.id).css("top",this.pos.y*m);
$("#"+j.id).css("width",this.size.x*p);
$("#"+j.id).css("height",this.size.y*m)
}else m=w/2-destW/2,p=h/2-destH/2,console.log(m,p),$("#"+j.id).css("left",m+this.pos.x*multiplier),$("#"+j.id).css("top",p+this.pos.y*multiplier),$("#"+j.id).css("width",this.size.x*multiplier),$("#"+j.id).css("height",this.size.y*multiplier);
f?$("#"+j.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
height:100%' src='"+
d+"'></a>"):$("#"+j.id).html("<a href='"+c+"'><img style='width:100%;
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
gravityFactor:0,size:{
x:78,y:78
},pos:{
x:203,y:464
},zIndex:750,init:function(b,c,d){
this.parent(b,c,d);
"undefined"==typeof wm&&(_SETTINGS.MoreGames.Enabled?(d.div_layer_name?(console.log("settings found ... using that div layer name"),b=d.div_layer_name):b="more-games",console.log("div_layer_name:",b),this.checkClickableLayer(b,_SETTINGS.MoreGames.Link,_SETTINGS.MoreGames.NewWindow)):
this.kill())
},doesClickableLayerExist:function(b){
for(k in dynamicClickableEntityDivs)if(k==b)return console.log("clickable layer already exists ..."),!0;
console.log("doesnt exist yet ...");
return!1
},checkClickableLayer:function(b,c,d){
"undefined"==typeof wm&&(this.doesClickableLayerExist(b)?(ig.game.showOverlay([b]),$("#"+b).find("[href]").attr("href",c)):this.createClickableOutboundLayer(b,c,"media/graphics/misc/invisible.png",d))
},createClickableOutboundLayer:function(b,c,d,f){
var j=ig.$new("div");

j.id=b;
document.body.appendChild(j);
$("#"+j.id).css("float","left");
$("#"+j.id).css("position","absolute");
$("#"+j.id).css("zIndex","3");
if(ig.ua.mobile){
var m=window.innerHeight/mobileHeight,p=window.innerWidth/mobileWidth;
$("#"+j.id).css("left",this.pos.x*p);
$("#"+j.id).css("top",this.pos.y*m);
$("#"+j.id).css("width",this.size.x*p);
$("#"+j.id).css("height",this.size.y*m)
}else m=document.getElementById("game").offsetLeft,p=document.getElementById("game").offsetTop,$("#"+j.id).css("left",m+this.pos.x*
multiplier),$("#"+j.id).css("top",p+this.pos.y*multiplier),$("#"+j.id).css("width",this.size.x*multiplier),$("#"+j.id).css("height",this.size.y*multiplier);
f?$("#"+j.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>"):$("#"+j.id).html("<a href='"+c+"'><img style='width:100%;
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
for(var f=0,j=1;
48>=j;
j+=1)b.lineTo(0+800*Math.cos(2*j*Math.PI/48),0+800*Math.sin(2*j*Math.PI/48)),f++,2==f&&(f=0,b.lineTo(0,0));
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
}else this.pos.x=ig.input.mouse.x-this.size.x/2,this.pos.y=ig.input.mouse.y-this.size.y/2;
var b=null,c=-1;
for(a=this.objectArray.length-1;
-1<a;
a--)this.objectArray[a].zIndex>c&&(c=this.objectArray[a].zIndex,
b=this.objectArray[a]);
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
},createClickableOutboundLayer:function(b,c,d,f){
var j=ig.$new("div");
j.id=b;
document.body.appendChild(j);
$("#"+j.id).css("float","left");
$("#"+j.id).css("width",this.size.x*multiplier);
$("#"+j.id).css("height",this.size.y*multiplier);
$("#"+j.id).css("position","absolute");
var m=w/2-destW/2,p=h/
2-destH/2;
w==mobileWidth?($("#"+j.id).css("left",this.pos.x),$("#"+j.id).css("top",this.pos.y)):($("#"+j.id).css("left",m+this.pos.x*multiplier),$("#"+j.id).css("top",p+this.pos.y*multiplier));
f?$("#"+j.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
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

ig.module("game.entities.plain").requires("impact.entity").defines(function(){
EntityPlain=ig.Entity.extend({
redraw:!1,clearColor:null,tweening:!1,which:0,base:{
x:240,y:0,sc:1,oriSc:1,scX:1,scY:1,alp:1,rot:0,textSize:26,tweening:!1,frameCount:0,frameTime:1,frame:0,frameX:1,frameY:1,frames:[0],tFrame:1,loop:!1,ended:!1,cent:!0
},stay:[],size:{
x:50,y:50
},init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||(this.ctx=ig.system.context,this.bgCtx=ig.system.bgcontext)
},update:function(){
this.parent()
},
runFrame:function(b){
!0!=this[b].ended&&(!1==this[b].loop&&this[b].frame==this[b].frames.length-1?(this[b].ended=!0,this.done(b)):1<this[b].frames.length&&this[b].frameTimer.delta()>this[b].frameTime&&(this[b].frameTimer.reset(),this[b].frame=(this[b].frame+1)%this[b].frames.length))
},tweener:function(b,c,d,f,j){
var m={

};
m[b]=c;
null==j&&(j=0);
null==f&&(f="none");
this.tween(m,d,{
delay:j,targ:b,seq:f,onComplete:function(){
null!=f&&this.tweenF(f,b)
}.bind(this),easing:ig.Tween.Easing.Quadratic.EaseOut
}).start()
},
sounder:function(b){
try{
ig.soundHandler.playSound(ig.soundHandler.SOUNDID[b])
}catch(c){
console.log(c)
}
},sizer:function(b,c,d,f,j,m,p,q){
this.size.x=b.width/c*this.base.oriSc+(p||0);
this.size.y=b.height/d*this.base.oriSc+(q||0);
!0==m?(this.pos.x=f-this.size.x/2,this.pos.y=j-this.size.y/2):(this.pos.x=f,this.pos.y=j)
},pauseT:function(){
this.pauseTweens()
},unpauseT:function(){
this.resumeTweens()
},unpause:function(){
for(var b=0;
b<this.main.timers.length;
b++)this.main.timers[b].unpause();
this.unpauseT()
},
pause:function(){
for(var b=0;
b<this.main.timers.length;
b++)this.main.timers[b].pause();
this.pauseT()
},ready:function(){
this.parent();
this.main=ig.game.getEntitiesByType(EntityPlainGame)[0];
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0];
this.tile=ig.game.getEntitiesByType(EntityPlainTile);
this.battle=ig.game.getEntitiesByType(EntityPlainBattle)[0];
this.gui=ig.game.getEntitiesByType(EntityPlainGui)[0];
this.pauseBut=ig.game.getEntitiesByType(EntityPlainPauseBut)
},tinyTween:function(b,c,d){
if(b>
c)return b-=d,b<c&&(b=c),b;
if(b<c)return b+=d,b>c&&(b=c),b;
if(b==c)return b
},clearBg:function(){
ig.system.bgcontext.clearRect(0,0,ig.system.width,ig.system.height);
ig.game.redrawEntities()
},drawer:function(b,c,d,f,j,m,p,q,u,v,A,l,n,s){
b="bg"==b?ig.system.bgcontext:"game"==b?ig.system.context:b;
null==n&&(n=0);
null==s&&(s=0);
null==q&&(q=1);
null==u&&(u=1);
null==A&&(A=1);
var J=c.width/d*(j%d);
j=c.height/f*Math.floor(j/d);
var F=c.width/d,M=c.height/f;
d=c.width/d*q;
f=c.height/f*u;
null==l||0==l?0<F&&0<M&&
(b.globalAlpha=A,b.drawImage(c.data,J,j,F,M,v?m-d/2:m+n,v?p-f/2:p+s,d,f),b.globalAlpha=1):(n=v?-d/2:n||0,s=v?-f/2:s||0,0<F&&0<M&&(b.save(),b.translate(m,p),b.rotate(2*Math.PI/360*l),b.globalAlpha=A,b.drawImage(c.data,J,j,F,M,n,s,d,f),b.restore()))
},drawerOld:function(b,c,d,f,j,m,p,q,u,v,A){
var l=ig.system.context;
v=v||0;
A=A||0;
null==m&&(m=1);
null==p&&(p=1);
null==q&&(q=1);
if(null!=u){
d*=b.width/c;
var n=b.width/c,s=b.height;
c=b.width/c*m;
var J=b.height*p;
l.save();
l.translate(f,j);
null!=u&&l.rotate(2*
Math.PI/360*u);
l.scale(m,p);
l.globalAlpha=q;
0<n&&0<s&&(0<c&&0<J)&&l.drawImage(b.data,d,0,n,s,v,A,c,J);
l.restore()
}
},textSet:function(b,c,d){
b="bg"==b?ig.system.bgcontext:"game"==b?ig.system.context:b;
b.font=c+"px tex";
b.fillStyle=d
},textSet2:function(b,c,d){
b="bg"==b?ig.system.bgcontext:"game"==b?ig.system.context:b;
b.font=c+"px tex";
b.fillStyle=d;
b.shadowBlur=10;
b.shadowColor=d
},textDraw:function(b,c,d,f){
b="bg"==b?ig.system.bgcontext:"game"==b?ig.system.context:b;
var j=b.measureText("M").width;

b.fillText(c,d-b.measureText(c).width/2,f+j/2);
b.font=ig.game.texter.text;
b.fillStyle=ig.game.texter.fill
},shuffleArray:function(b){
for(var c=b.length,d,f;
0<c;
)f=Math.floor(Math.random()*c),c--,d=b[c],b[c]=b[f],b[f]=d;
return b
},getScore:function(b){
if(!this.checkNull(ig.game.storage)&&this.supports_local_storage())switch(b){
case "score":ig.game.storage.isSet(ig.game.scoreKey)&&void 0!=ig.game.storage.get(ig.game.scoreKey)&&(ig.game.rank=ig.game.storage.get(ig.game.scoreKey));
break;
case "tut":return ig.game.storage.isSet(ig.game.tutKey)&&
void 0!=ig.game.storage.get(ig.game.tutKey)?ig.game.storage.get(ig.game.tutKey):!1
}else return!1
},setScore:function(b){
if(!this.checkNull(ig.game.storage)&&this.supports_local_storage())switch(b){
case "score":if(ig.game.storage.isSet(ig.game.scoreKey)&&void 0!=ig.game.storage.get(ig.game.scoreKey)){
b=ig.game.storage.get(ig.game.scoreKey);
for(var c=0,d=0;
d<b.length;
d++)void 0!=b[d]&&b[d].score<this.main.score&&c++;
if(0<c||4>b.length)b.push({
score:this.main.score,which:this.main.bigBiter
}),b.sort(function(b,
c){
return b.score<c.score?1:b.score>c.score?-1:0
}),3<b.length&&b.splice(3,1),ig.game.storage.set(ig.game.scoreKey,b)
}else b=[],b.push({
score:this.main.score,which:this.main.bigBiter
}),ig.game.storage.set(ig.game.scoreKey,b);
break;
case "tutOn":ig.game.storage.isSet(ig.game.tutKey)&&ig.game.storage.get(ig.game.tutKey);
ig.game.storage.set(ig.game.tutKey,!0);
break;
case "tutOff":ig.game.storage.isSet(ig.game.tutKey)&&void 0!=ig.game.storage.get(ig.game.tutKey)?ig.game.storage.set(ig.game.tutKey,!1):ig.game.storage.set(ig.game.tutKey,
!0)
}
},checkNull:function(b){
return null==b||void 0==b?!0:!1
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

ig.module("game.entities.plain-tile").requires("game.entities.plain").defines(function(){
EntityPlainTile=EntityPlain.extend({
gravityFactor:0,type:ig.Entity.TYPE.B,size:{
x:10,y:10
},hold:{
x:0,y:0,which:0,seq:0
},zIndex:100,textSize:26,name:"plain-but",scene:0,dead:!1,seq:0,oriSc:0,tutShift:0,marking:!1,which:1,tutMark:!1,tips:!1,hideTut:!1,baseIm:new ig.Image("media/graphics/sprites/tile2.png"),monsterImS0:new ig.Image("media/graphics/sprites/monsterS0.png"),monsterImS1:new ig.Image("media/graphics/sprites/monsterS1.png"),
monsterImS2:new ig.Image("media/graphics/sprites/monsterS2.png"),monsterImS3:new ig.Image("media/graphics/sprites/monsterS3.png"),monsterImS4:new ig.Image("media/graphics/sprites/monsterS4.png"),monsterImA0:new ig.Image("media/graphics/sprites/monsterA0.png"),monsterImA1:new ig.Image("media/graphics/sprites/monsterA1.png"),monsterImA2:new ig.Image("media/graphics/sprites/monsterA2.png"),monsterImA3:new ig.Image("media/graphics/sprites/monsterA3.png"),monsterImA4:new ig.Image("media/graphics/sprites/monsterA4.png"),
orbStartIm:new ig.Image("media/graphics/sprites/orbStart_6x5.png"),orbStillIm:new ig.Image("media/graphics/sprites/orbstill_6x5.png"),lineIm:new ig.Image("media/graphics/sprites/line_8x2.png"),lightIm:new ig.Image("media/graphics/sprites/power_7x2.png"),oriStat:function(){
this.base={
x:0,y:0,sc:1,oriSc:1,scX:0.87,scY:0.87,alp:1,rot:0,textSize:26,tweening:!1,frameCount:0,frameTime:1,frameTimer:new ig.Timer,frame:0,frameX:1,frameY:1,frames:[0],tFrame:1,loop:!1,cent:!0,ended:!1,Xs:[0,0,1,0,0],Ys:[-2,
0,-1,-1,0]
};
this.sleep={
x:0,y:0,sc:1.1,oriSc:1.1,scX:1.1,scY:1.1,alp:1,rot:0,textSize:26,tweening:!1,frameCount:0,frameTime:0.035,frameTimer:new ig.Timer,frame:0,frameX:5,frameY:4,frames:[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,18,17,16,15,14,13,12,11,10,9,8,7,6,5,4,3,2,1],tFrame:1,loop:!0,cent:!0,ended:!1
};
this.wake={
x:0,y:0,sc:1.1,oriSc:1.1,scX:1.1,scY:1.1,alp:1,rot:0,textSize:26,tweening:!1,frameCount:0,frameTime:0.039,frameTimer:new ig.Timer,frame:0,frameX:5,frameY:6,frames:[0,1,2,3,
4,5,6,7,8,9,10,11,12,13,14],tFrame:1,loop:!1,cent:!0,ended:!1
};
this.sleepBack={
x:0,y:0,sc:1.1,oriSc:1.1,scX:1.1,scY:1.1,alp:1,rot:0,textSize:26,tweening:!1,frameCount:0,frameTime:0.03,frameTimer:new ig.Timer,frame:0,frameX:5,frameY:6,frames:[7,6,5,4,3,2,1,0],tFrame:1,loop:!1,cent:!0,ended:!1
};
this.mark={
x:0,y:0,sc:1.1,oriSc:1.1,scX:1.1,scY:1.1,alp:1,rot:0,textSize:26,tweening:!1,frameCount:0,frameTime:0.039,frameTimer:new ig.Timer,frame:0,frameX:5,frameY:6,frames:[15,16,17,18,19,20,21,22,23,24,25,
26,27,28,29,28,27,26,25,24,23,22,21,20,19,18,17,16],tFrame:1,loop:!0,cent:!0,ended:!1
};
this.orbStart={
im:this.orbStartIm,x:0,y:0,sc:1.2,oriSc:1.2,scX:1.2,scY:1.2,alp:1,rot:0,textSize:26,tweening:!1,frameCount:0,frameTime:0.03,frameTimer:new ig.Timer,frame:0,frameX:6,frameY:5,frames:[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29],tFrame:1,loop:!1,cent:!0,ended:!1
};
this.orbStill={
im:this.orbStillIm,x:0,y:0,sc:1.2,oriSc:1.2,scX:1.2,scY:1.2,alp:1,rot:0,textSize:26,tweening:!1,
frameCount:0,frameTime:0.039,frameTimer:new ig.Timer,frame:0,frameX:6,frameY:5,frames:[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29],tFrame:1,loop:!0,cent:!0,ended:!1
};
this.line={
im:this.lineIm,x:0,y:0,offX:0,offY:0,sc:1.2,oriSc:1.2,scX:1.2,scY:1.2,alp:1,rot:0,textSize:26,tweening:!1,frameCount:0,frameTime:0.035,frameTimer:new ig.Timer,frame:0,frameX:8,frameY:2,frames:[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,14,13,12,11,10,9,8,7,6,5,4,3,2,1],tFrame:1,loop:!0,cent:!1,
ended:!1
};
this.light={
drawBoth:!1,im:this.lightIm,x:0,y:0,sc:1,oriSc:1,scX:1.3,scY:1.3,alp:1,rot:0,rot2:0,textSize:26,tweening:!1,frameCount:0,frameTime:0.025,frameTimer:new ig.Timer,frame:0,frameX:7,frameY:2,frames:[0,1,2,3,4,5,6,7,8,9,10,11,12,13],tFrame:1,loop:!1,cent:!0,ended:!1
};
var b=70*this.base.scX,c=82*this.base.scX,d=-(39*this.base.scX),f=435-c*(this.main.boardY-1)/2;
this.base.x=Math.floor(ig.system.width/2-b*(this.main.boardX-1)/2+b*this.hold.x);
this.base.y=Math.floor(1==this.hold.x%2?
f+c*this.hold.y+d:f+c*this.hold.y);
this.base.frame=1==this.hold.x%2?(this.hold.y+1)%3:this.hold.y%3;
this.line.oriX=-(this.line.im.width/2/this.line.frameX*this.base.scX*this.line.scX);
this.line.offX=this.line.oriX;
this.line.quadX=Math.floor(this.line.im.height/this.line.frameY);
this.light.quadX=Math.floor(this.light.im.height/this.light.frameY);
this.light.sx=500;
this.light.sy=3*this.light.quadX;
this.light.syRot1=0;
this.light.syRot2=0
},done:function(b){
switch(b){
case "wake":this.mark.frame=0;
this.drawing=
"mark";
break;
case "sleepBack":this.drawing="sleep";
break;
case "orbStart":this.orbing="orbStill";
break;
case "light":this.letGo(),this.drawing="sleep",this.dead=!1,this.main.deadCount+=1,this.tips=!1
}
},changeTile:function(){
this.which=this.main.tempBoard[this.hold.x][this.hold.y];
this.mark.alp=1;
this.mark.y=-20;
this.setOri();
this.drawing="wake";
this.tweener("mark",{
scX:1.2,scY:0.8,y:0
},0.1,"jump2")
},die:function(){
this.dead=!0
},reGen:function(){
this.which=Math.floor(5*Math.random());
this.setOri();
this.drawing=
"sleep"
},setOri:function(){
!1==this.tips&&this.stopTweens();
this.marking=!1;
this.mark.scX=1.1;
this.mark.scY=1.1;
this.mark.y=0;
this.light.ended=!1;
this.light.frame=0;
this.light.drawBoth=!1;
this.light.rot2=0;
this.orbing="orbStart";
this.orbStart.ended=!1;
this.orbStart.frame=0;
this.orbStill.frame=0;
this.wake.ended=!1;
this.wake.frame=0;
this.sleepBack.ended=!1;
this.sleepBack.frame=0;
this.sleep.im=this["monsterImS"+this.which];
this.wake.im=this["monsterImA"+this.which];
this.sleepBack.im=this["monsterImA"+
this.which];
this.mark.im=this["monsterImA"+this.which]
},letGo:function(){
this.setOri();
this.sleepBack.frameTime=0.03;
!0!=this.tips&&(this.drawing=!0==this.main.showTut&&!0==this.tutMark?"mark":"sleepBack")
},offTut:function(){
this.hideTut=!0;
ig.game.redraw=!0;
"mark"==this.drawing&&(this.drawing="sleepBack");
this.tweener("base",{
y:this.base.y-this.tutShift
},0.3,"offTut",0.2)
},ready:function(){
this.parent();
this.oriStat();
this.reGen();
this.sizer(this.baseIm,3,1,this.base.x,this.base.y,this.base.cent,
-38,-12);
this.seq=this.tile.indexOf(this);
void 0==this.main.board[this.hold.x]&&(this.main.board[this.hold.x]=[],this.main.tempBoard[this.hold.x]=[]);
this.main.board[this.hold.x][this.hold.y]=this.seq;
this.main.tempBoard[this.hold.x][this.hold.y]=this.which;
this.main.seq.push(this.seq);
!0==this.main.showTut&&(this.tutShift=15,this.pos.y+=this.tutShift,this.base.y+=this.tutShift,this.tut=ig.game.getEntitiesByType(EntityPlainTut)[0]);
!1==this.main.preDraw&&this.main.tile[0]==this&&(this.main.preDraw=
!0,this.main.drawLine())
},init:function(b,c,d){
ig.global.wm||(this.parent(b,c,d),this.seq=d.seq,this.hold.x=d.holdX,this.hold.y=d.holdY)
},update:function(){
this.parent();
if(!ig.global.wm&&(this.runFrame(this.drawing),this.marking&&this.runFrame(this.orbing),this.runFrame("line"),!0==this.dead&&(this.runFrame("light"),6==this.light.frame&&!0==this.marking))){
for(var b=this.mark.alp=0;
b<this.tweens.length;
b++)"mark"==this.tweens[b].targ&&this.tweens[b].stop();
this.marking=!1
}
},clicked:function(){
!0!=
this.main.gamePaused&&!0!=this.main.gameOver&&(!0!=this.main.shuffling&&!1!=this.main.allowClick&&0==this.main.taken.length)&&(this.collect(),this.sounder("puff"))
},collect:function(){
this.marking=!0;
this.drawing="wake";
this.main.taken.push(this.seq)
},runTips:function(){
!0!=this.tips&&(this.tips=!0,this.tweener("mark",{
scX:1.18,scY:0.9,y:8
},0.2,"tips0"))
},shuffleTile:function(){
this.main.shuffling=!0;
this.hold.seq=this.main.seq[this.seq];
this.which=this.main.tempBoard[this.tile[this.main.seq[this.seq]].hold.x][this.tile[this.main.seq[this.seq]].hold.y];

this.setOri();
this.mark.x=this.tile[this.hold.seq].base.x-this.base.x;
this.mark.y=this.tile[this.hold.seq].base.y-this.base.y;
this.tweener("mark",{
scX:1.18,scY:0.9,y:this.mark.y+8
},0.2,"shuffle1")
},tweenF:function(b){
switch(b){
case "offTut":this.hideTut=!1;
ig.game.redraw=!0;
this.main.timeLeft=this.main.oriTime;
this.sizer(this.baseIm,3,1,this.base.x,this.base.y,this.base.cent,-38,-12);
break;
case "shuffle0":this.tweener("mark",{
scX:1.05,scY:1.16,y:this.mark.y/2-10,x:this.mark.x/2
},0.6,"shuffle1");
break;

case "shuffle1":this.tweener("mark",{
scX:1.05,scY:1.16,y:-10,x:0
},0.2,"shuffle2");
this.wake.frame=0;
this.wake.ended=!1;
this.drawing="wake";
break;
case "shuffle2":this.tweener("mark",{
scX:1.18,scY:0.9,y:8
},0.2,"shuffle3");
!1==this.main.shufSound&&(this.main.shufSound=!0,this.sounder("cutie"));
break;
case "shuffle3":this.tweener("mark",{
scX:1.1,scY:1.1,y:0,x:0
},0.2);
this.sleepBack.frameTime=0.033;
this.drawing="sleepBack";
!0==this.main.shuffling&&(this.main.shuffling=!1,this.main.gameTimer.unpause(),this.main.comboTimer.unpause());

break;
case "tips0":if(!1==this.tips)break;
this.sounder("cutie");
this.tweener("mark",{
scX:1.05,scY:1.16,y:-15
},0.2,"tips1");
this.wake.frame=0;
this.wake.ended=!1;
this.drawing="wake";
break;
case "tips1":if(!1==this.tips)break;
this.tweener("mark",{
scX:1.18,scY:0.9,y:8
},0.15,"tips2");
break;
case "tips2":if(!1==this.tips)break;
this.tweener("mark",{
scX:1.15,scY:1.05,y:0
},0.2,"tips3");
break;
case "tips3":this.tweener("mark",{
scX:1.18,scY:0.9,y:8
},0.2,"tips4");
break;
case "tips4":if(!1==this.tips)break;
this.tweener("mark",
{
scX:1.05,scY:1.16,y:-15
},0.2,"tips5");
this.wake.frame=0;
this.wake.ended=!1;
this.drawing="wake";
break;
case "tips5":if(!1==this.tips)break;
this.tweener("mark",{
scX:1.18,scY:0.9,y:8
},0.15,"tips6");
break;
case "tips6":if(!1==this.tips)break;
this.tweener("mark",{
scX:1.1,scY:1.1,y:0
},0.2,"tips60");
break;
case "tips60":if(!1==this.tips)break;
this.tweener("mark",{
scX:1.18,scY:0.9,y:8
},0.2,"tips0",4.8);
break;
case "tips7":if(!1==this.tips)break;
this.tweener("mark",{

},0.1,"tips8");
this.drawing="sleep";
break;

case "tips8":if(!1==this.tips)break;
this.tweener("mark",{

},0.2,"tips9");
this.drawing="mark";
break;
case "tips9":if(!1==this.tips)break;
this.tweener("mark",{

},0.2,"tips10");
this.drawing="sleep";
break;
case "tips10":if(!1==this.tips)break;
this.tweener("mark",{

},0.2,"tips11");
this.drawing="mark";
break;
case "tips11":if(!1==this.tips)break;
this.tweener("mark",{

},0.2,"tips0");
break;
case "jump0":this.tweener("mark",{
scX:0.9,scY:1.2
},0.1,"jump2");
break;
case "jump1":this.tweener("mark",{
scX:1.2,scY:0.8
},0.1,
"jump2");
break;
case "jump2":this.tweener("mark",{
scX:1.1,scY:1.1
},0.1,"jump3");
break;
case "jump3":if(this.setOri(),this.sleepBack.frameTime=0.028,this.drawing="sleepBack",this.main.taken.length=0,!1==this.main.allowClick){
for(b=0;
b<this.tile.length;
b++)!0==this.tile[b].tips&&(this.tile[b].tips=!1,this.tile[b].stopTweens(),this.tile[b].setOri(),this.tile[b].drawing="sleepBack");
this.main.checkBoard();
this.main.tipsTimer.reset();
this.main.allowTips=!0;
!1==this.main.tutAlive&&(this.main.allowClick=!0);

this.main.comboTimer.reset()
}
}
},clicking:function(){
!0!=this.main.gamePaused&&!0!=this.main.gameOver&&(!0!=this.main.shuffling&&!1!=this.main.allowClick&&!0!=this.main.dead)&&(0<this.main.taken.length&&0>this.main.taken.indexOf(this.seq)&&this.which==this.tile[this.main.taken[0]].which&&!0==this.checkSide(this.tile[this.main.taken[this.main.taken.length-1]],this)?(this.sounder("puff"),this.collect()):this.main.taken[this.main.taken.length-2]==this.seq&&(this.tweener("line",{
scY:0
},0.2),void 0!=this.main.taken[this.main.taken.length-
3]&&void 0!=this.main.taken[this.main.taken.length-2]&&(this.tile[this.main.taken[this.main.taken.length-2]].light.rot=this.tile[this.main.taken[this.main.taken.length-3]].light.rot),this.tile[this.main.taken[this.main.taken.length-1]].letGo(),this.main.taken.pop(),this.sounder("puff")))
},checkSide:function(b,c){
var d=!1,f=c.hold.x-b.hold.x,j=c.hold.y-b.hold.y;
0!=f&&1==b.hold.x%2&&(j+=1);
b.light.drawBoth=!1;
switch(f+"||"+j){
case "0||-1":d=this.setRot(180,b,c);
break;
case "-1||0":d=this.setRot(120,
b,c);
break;
case "-1||1":d=this.setRot(60,b,c);
break;
case "1||0":d=this.setRot(240,b,c);
break;
case "0||1":d=this.setRot(0,b,c);
break;
case "1||1":d=this.setRot(300,b,c)
}return d
},setRot:function(b,c,d){
c.light.rot!=b&&(c.light.drawBoth=!0);
if(0==c.light.rot||180==c.light.rot)c.light.syRot2=0;
else if(60==c.light.rot||240==c.light.rot)c.light.syRot2=1;
else if(120==c.light.rot||300==c.light.rot)c.light.syRot2=2;
c.line.rot=b;
c.light.rot=b;
d.light.rot=b;
if(0==b||180==b)c.line.syRot=0,c.light.syRot1=0,d.light.syRot1=
0,c.line.offX=-(this.line.quadX/2),c.line.offY=0==b?0:-this.line.quadX;
else if(60==b||240==b)c.line.syRot=1,c.light.syRot1=1,d.light.syRot1=1,60==b?(c.line.offX=-this.line.quadX+10,c.line.offY=-20):(c.line.offX=-10,c.line.offY=-this.line.quadX+20);
else if(120==b||300==b)c.line.syRot=2,c.light.syRot1=2,d.light.syRot1=2,120==b?(c.line.offX=-this.line.quadX+10,c.line.offY=-this.line.quadX+20):(c.line.offX=-10,c.line.offY=-20);
return!0
},released:function(){

},idle:function(){

},drawInit:function(){

},redrawAll:function(){
!1==
this.hideTut&&this.drawer("bg",this.baseIm,3,1,this.base.frame,this.base.x,this.base.y,this.base.scX,this.base.scY,this.base.cent)
},draw:function(){
!0==this.hideTut&&this.drawer("game",this.baseIm,3,1,this.base.frame,this.base.x,this.base.y,this.base.scX,this.base.scY,this.base.cent);
!0==ig.game.redraw&&!1==this.main.offTile&&this.drawer("bg",this.baseIm,3,1,this.base.frame,this.base.x,this.base.y,this.base.scX,this.base.scY,this.base.cent);
this.marking&&this.drawer("game",this[this.orbing].im,this[this.orbing].frameX,
this[this.orbing].frameY,this[this.orbing].frames[this[this.orbing].frame],this.base.x,this.base.y,this.base.scX*this[this.orbing].scX,this.base.scY*this[this.orbing].scY,this.base.cent,this[this.orbing].alp);
this.drawer("game",this[this.drawing].im,this[this.drawing].frameX,this[this.drawing].frameY,this[this.drawing].frames[this[this.drawing].frame],this.base.x+this.base.Xs[this.which]+this.mark.x,this.base.y+this.base.Ys[this.which]+this.mark.y,this.base.scX*this.mark.scX,this.base.scY*this.mark.scY,
this.base.cent,this.mark.alp);
!0==this.dead&&(!0==this.light.drawBoth&&this.main.taken[0]!=this.seq&&this.ctx.drawImage(this.main.hidEle,this.light.frame*this.light.quadX,this.light.syRot2*this.light.quadX,this.light.quadX,this.light.quadX,this.base.x-this.light.quadX/2,this.base.y-this.light.quadX/2,this.light.quadX,this.light.quadX),this.ctx.drawImage(this.main.hidEle,this.light.frame*this.light.quadX,this.light.syRot1*this.light.quadX,this.light.quadX,this.light.quadX,this.base.x-this.light.quadX/
2,this.base.y-this.light.quadX/2,this.light.quadX,this.light.quadX));
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.plain-battle").requires("game.entities.plain").defines(function(){
EntityPlainBattle=EntityPlain.extend({
fight:10,gravityFactor:0,type:ig.Entity.TYPE.B,size:{
x:1,y:1
},zIndex:100,textSize:26,name:"plain-but",scene:0,seq:0,oriSc:0,damage:0,moveCake:!1,lightIm:new ig.Image("media/graphics/sprites/cakelight.png"),fontIm:new ig.Image("media/graphics/sprites/fontlight.png"),boardIm:new ig.Image("media/graphics/sprites/board.png"),barBaseIm:new ig.Image("media/graphics/sprites/lifeBar.png"),
barIm:new ig.Image("media/graphics/sprites/life.png"),cakeIm0:new ig.Image("media/graphics/sprites/cake0.png"),cakeIm1:new ig.Image("media/graphics/sprites/cake1.png"),cakeIm2:new ig.Image("media/graphics/sprites/cake2.png"),cakeIm3:new ig.Image("media/graphics/sprites/cake3.png"),cakeIm4:new ig.Image("media/graphics/sprites/cake4.png"),cakeIm5:new ig.Image("media/graphics/sprites/cake5.png"),cakeIm6:new ig.Image("media/graphics/sprites/cake6.png"),cakeIm7:new ig.Image("media/graphics/sprites/cake7.png"),
cakeIm8:new ig.Image("media/graphics/sprites/cake8.png"),eatIm0:new ig.Image("media/graphics/sprites/eat0.png"),eatIm1:new ig.Image("media/graphics/sprites/eat1.png"),eatIm2:new ig.Image("media/graphics/sprites/eat2.png"),eatIm3:new ig.Image("media/graphics/sprites/eat3.png"),eatIm4:new ig.Image("media/graphics/sprites/eat4.png"),monsterImA0:new ig.Image("media/graphics/sprites/monsterA0.png"),monsterImA1:new ig.Image("media/graphics/sprites/monsterA1.png"),monsterImA2:new ig.Image("media/graphics/sprites/monsterA2.png"),
monsterImA3:new ig.Image("media/graphics/sprites/monsterA3.png"),monsterImA4:new ig.Image("media/graphics/sprites/monsterA4.png"),shadowIm:new ig.Image("media/graphics/sprites/shadow.png"),drawing:"stay",init:function(b,c,d){
ig.global.wm||(this.parent(b,c,d),this.seq=d.seq,this.oriStat(),this.tweenMonster())
},tweenMonster:function(){
for(var b=0;
5>b;
b++)this.tweener("monster"+b,{
scX:0.98,scY:1.02
},0.4,"monster1")
},clicked:function(){

},oriStat:function(){
this.blinkTimer=new ig.Timer;
this.blinkTime=
8;
this.base={
x:0,y:0,sc:1,oriSc:1,scX:1,scY:1,alp:1,rot:0,textSize:26,tweening:!1,frameCount:0,frameTime:1,frame:0,frameX:1,frameY:1,frames:[0],tFrame:1,loop:!1,cent:!0
};
this.textFect={
y:0,oriScX:0.6,oriScY:0.4,scX:0,scY:0,textSize:42,textScX:1,frameX:3,frameY:2,frame:0,frameTime:0.038,frameTimer:new ig.Timer,frames:[0,1,2,3,4],alp:0.5,loop:!1,ended:!1,run:!1,startRun:!1
};
this.cake={
which:Math.floor(8*Math.random()),hold:{
which:0
},moveDown:0,moveSide:0,fullHP:50,HP:50,x:390,y:150,leadX:0,leadY:0,
leadX2:0,leadY2:0,sc:1,oriSc:0.9,scX:1,scY:1,alp:1,rot:0,textSize:26,tweening:!1,frameCount:0,frameTime:1,frame:9,frameX:10,frameY:1,frames:[0],tFrame:1,loop:!1,cent:!0,cake:!1
};
this.light={
x:382,y:90,sc:1,oriSc:0.9,scX:1,scY:1,alp:1,rot:0,textSize:26,textScX:1,textScY:1,tweening:!1,frameCount:0,frameTime:1,frame:0,frameX:2,frameY:4,frames:[0,1,2,3,4,5,6,7],tFrame:1,frameTime:0.038,frameTimer:new ig.Timer,loop:!1,ended:!1,cent:!0,run:!1
};
this.shadow={
Xs:[70,170,270,120,220],Ys:[157,149,157,179,177],
scX:1,scY:1,sc:1,rot:0,alp:1,x:[1,1,1,1,1],scX:[1,1,1,1,1],scY:[0.8,0.8,0.8,0.8,0.8],oriAlp:0.5,oriSc:0.4,frameTime:0.032,frameTimer:new ig.Timer,run:!1,loop:!1,ended:!1
};
this.eat={
sc:1,oriSc:1,scX:0.75,scY:1.1,alp:1,rot:0,oriX:0,x:0,y:0,leadY:0,frameX:5,frameY:12,frameCount:0,frame:0,frameTime:0.032,frameTimer:new ig.Timer,frames:[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47],loop:!1,ended:!1
};
this.stay={
oriXs:[70,
170,270,120,220],oriYs:[158,149,158,180,178],Xs:[70,170,270,120,220],Ys:[158,152,158,180,178],sc:1,oriSc:0.6,scX:1,scY:1,alp:1,rot:0,frameCount:0,frame:0,frameTime:0.039,frameTimer:new ig.Timer,frames:[50,51,52,53,54,55,56,57,58,59,59,59,59,58,57,56,55,54,53,52,51],loop:!0,ended:!1,frameX:5,frameY:6
};
this.monster4={
oriX:220,oriY:178,x:220,y:178,sc:1,oriSc:0.6,scX:1,scY:1,alp:1,rot:0,frameCount:0,frame:20,frameTime:0.01,frameTimer:new ig.Timer,frames:[29,30,30,31,31,33,33,32,32,29,30,30,31,31,33,33,
32,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,58,57,56,55,54,53,52,51],loop:!1,ended:!1,frameX:5,frameY:6
};
this.monster3={
oriX:120,oriY:180,x:120,y:180,sc:1,oriSc:0.6,scX:1,scY:1,alp:1,rot:0,frameCount:0,frame:20,frameTime:0.01,frameTimer:new ig.Timer,frames:[29,30,30,31,31,33,33,32,32,29,30,30,31,31,33,33,32,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,58,57,56,55,54,53,52,51],loop:!1,ended:!1,frameX:5,frameY:6
};
this.monster2=
{
oriX:270,oriY:158,x:270,y:158,sc:1,oriSc:0.6,scX:1,scY:1,alp:1,rot:0,frameCount:0,frame:20,frameTime:0.01,frameTimer:new ig.Timer,frames:[29,30,30,31,31,33,33,32,32,29,30,30,31,31,33,33,32,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,58,57,56,55,54,53,52,51],loop:!1,ended:!1,frameX:5,frameY:6
};
this.monster1={
oriX:170,oriY:149,x:170,y:149,sc:1,oriSc:0.6,scX:1,scY:1,alp:1,rot:0,frameCount:0,frame:20,frameTime:0.01,frameTimer:new ig.Timer,loop:!1,ended:!1,frameX:5,
frameY:6,frames:[29,29,30,31,31,33,33,32,32,29,29,30,30,31,31,33,32,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,58,57,56,55,54,53,52,51]
};
this.monster0={
oriX:70,oriY:158,x:70,y:158,sc:1,oriSc:0.6,scX:1,scY:1,alp:1,rot:359,frameCount:0,frame:20,frameTime:0.01,frameTimer:new ig.Timer,frames:[29,29,30,31,32,33,34,33,32,29,29,30,31,31,33,33,32,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,58,57,56,55,54,53,52,51],loop:!1,ended:!1,
frameX:5,frameY:6
}
},done:function(b){
switch(b){
case "light":this.light.run=!1
}
},runEat:function(b,c){
this.howMany=c;
4>=this.howMany?this.damage=1E3+100*this.howMany:5<=this.howMany&&8>=this.howMany?this.damage=1E3+200*this.howMany:9<=this.howMany&&12>=this.howMany?this.damage=1E3+300*this.howMany:13<this.howMany&&(this.damage=1E3+400*this.howMany);
this.main.hidCtx.clearRect(this.cake.hidX,this.cake.hidY,200,200);
this.textSet(this.main.hidCtx,2*this.textFect.textSize,"#FFFF99");
this.textDraw(this.main.hidCtx,
this.damage,this.cake.hidX+100,this.cake.hidY+100);
10!=this.fight&&(this["monster"+this.fight].frame=30,this["monster"+this.fight].ended=!1,this.tweener("monster"+this.fight,{
scX:0.98,scY:1.02
},0.4,"monster1"));
this.fight=b;
for(var d=0;
d<this.tweens.length;
d++)0>this.tweens[d].targ.indexOf("monster")&&0>this.tweens[d].seq.indexOf("moveCake")&&this.tweens[d].stop();
for(d=0;
d<this.tweens.length;
d++)-1<this.tweens[d].targ.indexOf("monster"+this.fight)&&this.tweens[d].stop();
this["monster"+this.fight].scX=
1;
this["monster"+this.fight].scY=1;
this.tweener("cake",{
scX:1,scY:1
},0.05);
this.shadow.alp=1;
this.shadow.sc=1;
this.eat.x=this["monster"+this.fight].x;
this.eat.y=this["monster"+this.fight].y-2;
this.eat.oriY=this["monster"+this.fight].y-2;
this.eat.oriX=this["monster"+this.fight].x;
this.eat.scX=0.6;
this.eat.scY=0.6;
this.eat.frame=0;
this.eat.ended=!1;
this.eat.cake=!1;
this.light.run=!1;
this.light.frame=0;
this.light.ended=!1;
this.light.y=90+4*(9-this.cake.frame);
this.textFect.scX=0;
this.textFect.scY=0;

this.textFect.textScX=0;
this.textFect.frame=0;
this.textFect.alp=0.5;
this.textFect.loop=!1;
this.textFect.ended=!1;
this.textFect.run=!1;
this.textFect.startRun=!1;
this.textFect.y=0;
this.tweener("eat",{
scX:0.7,scY:0.4,leadY:2==this.fight?5:2
},0.3,"eat0")
},reGenCake:function(){
this.cake.moveDown=0;
this.moveCake=!1;
this.cake.moveSide=0;
this.cake.which=this.cake.hold.which;
this.cake.frame=9;
this.cake.fullHP=50;
this.cake.HP=this.cake.fullHP;
this.main.totalCake+=1;
this.main.cakeEaten+=1;
this.main.cakeEaten>=
this.main.goal&&(this.main.letGo(),this.main.lvl+=1,this.main.totalCake=Math.floor(this.main.cakeEaten%(2+this.main.lvl/2)),this.main.goal=2+this.main.lvl,this.main.oriTime=120+5*this.main.lvl,this.main.cakeEaten=0,this.main.allowClick=!1,this.main.gameTimer.pause(),this.cake.HP=this.cake.fullHP,this.gui.tweenF("goal"));
this.main.base3.tx2=this.main.cakeEaten+"/"+this.main.goal;
this.tweener("cake",{
scX:1.2,scY:0.8
},0.1,"cake1")
},update:function(){
this.parent();
if(this.blinkTimer.delta()>this.blinkTime){
this.blinkTimer.reset();

var b=Math.floor(5*Math.random());
this["monster"+b].frame=0;
this["monster"+b].ended=!1
}for(b=0;
5>b;
b++)this.runFrame("monster"+b);
10!=this.fight&&(this.runFrame("eat"),20==this.eat.frame&&!1==this.eat.cake&&(this.eat.cake=!0,this.cake.HP-=this.howMany*Math.floor(this.howMany/2),this.sounder("bite"),this.main.bigBiter[this.fight]+=1,!1==this.main.tutAlive&&(this.main.score+=Math.floor(this.damage/100),999999<this.main.score&&(this.main.score=999999),this.main.base2.score="",this.main.base2.score+=
this.main.score,3<String(this.main.score).length&&(this.main.base2.score=this.main.base2.score.slice(0,String(this.main.score).length-3)+" "+this.main.base2.score.slice(String(this.main.score).length-3))),1>this.cake.HP&&this.changeCake(),this.tweener("cake",{
scX:1.2,scY:0.8
},0.1,"cake1"),this.light.run=!0,this.cake.frame=1>this.cake.HP?0:1+Math.floor(8*(this.cake.HP/this.cake.fullHP))),2==this.light.frame&&!1==this.textFect.startRun&&(this.textFect.startRun=!0,this.tweener("textFect",{
textScX:1,
scY:1,scX:1,alp:0.86,y:-15
},0.4,"text1")),!0==this.light.run&&this.runFrame("light"),!0==this.textFect.run&&this.runFrame("textFect"))
},changeCake:function(){
this.cake.frame=0;
this.cake.hold.which=Math.floor(8*Math.random());
this.moveCake=!0;
this.cake.moveDown=-500;
this.tweener("cake",{
moveDown:0
},0.3,"moveCake",0.2);
this.cake.HP=0
},tweenF:function(b,c){
switch(b){
case "text1":this.tweener("textFect",{

},0.01,"text2");
break;
case "text2":this.tweener("textFect",{
scY:0,scX:6,alp:0
},0.3);
this.textFect.run=
!0;
break;
case "eat0":this.tweener("eat",{
scX:0.75,scY:1.1,x:this.cake.x-8,leadY:0
},0.6,"eat1");
this.tweener("eat",{
y:this.cake.y-80
},0.3,"jump0");
this.tweener("shadow",{
alp:0,sc:0
},1);
break;
case "eat1":this.tweener("eat",{
scX:0.7,scY:2==this.fight?0.5:0.4,x:this.eat.oriX,leadY:2==this.fight?5:2
},0.6,"eat2");
this.tweener("shadow",{
alp:1,sc:1
},0.5);
break;
case "eat2":this["monster"+this.fight].leadY=this.eat.leadY;
this["monster"+this.fight].scX=1.6*this.eat.scX;
this["monster"+this.fight].scY=1.6*this.eat.scY;

this["monster"+this.fight].frame=30;
this["monster"+this.fight].ended=!1;
this.tweener("monster"+this.fight,{
scX:0.98,scY:1.02,leadY:0
},0.2,"monster1");
this.fight=10;
break;
case "jump0":this.tweener("eat",{
y:this.cake.y-2+3*(9-this.cake.frame)
},0.3,"jump1");
break;
case "jump1":this.tweener("eat",{
y:this.cake.y-80
},0.3,"jump2");
break;
case "jump2":this.tweener("eat",{
y:this.eat.oriY
},0.3,"jump3");
break;
case "jump3":for(var d=0;
d<this.tweens.length;
d++)"eat"==this.tweens[d].targ&&this.tweens[d].stop();
break;

case "cake1":this.tweener("cake",{
scX:0.89,scY:1.1
},0.3,"cake2");
break;
case "cake2":this.tweener("cake",{
scX:1,scY:1
},0.2);
break;
case "cake3":this.tweener("cake",{
scX:1,scY:1
},0.2);
break;
case "moveCake":this.reGenCake();
break;
case "monster1":this.tweener(c,{
scX:1.02,scY:0.98
},0.5,"monster2");
break;
case "monster2":this.tweener(c,{
scX:0.98,scY:1.02
},0.4,"monster1")
}
},clicking:function(){

},released:function(){

},ready:function(){
this.parent()
},drawInit:function(){

},redrawAll:function(){

},draw:function(){
this.parent();

this.drawer("game",this.boardIm,1,1,0,this.cake.x-2,this.cake.y-10,1,1,!0);
this.drawer("game",this.barBaseIm,1,1,0,this.cake.x-this.barBaseIm.width/2-2,this.cake.y);
this.ctx.drawImage(this.barIm.data,0,0,this.barIm.width,this.barIm.height,this.cake.x-this.barBaseIm.width/2-1,this.cake.y+1,138*this.cake.HP/this.cake.fullHP,3);
for(var b=0;
5>b;
b++)this.fight==b?(this.drawer("game",this.shadowIm,1,1,0,this.eat.x,this.shadow.Ys[b],this.shadow.oriSc*this.shadow.sc,this.shadow.oriSc*this.shadow.sc,!1,this.shadow.oriAlp*
this.shadow.alp,0,-(this.shadow.oriSc*this.shadow.scX[b]*this.shadowIm.width/2),-28),this.drawer("game",this["eatIm"+b],this.eat.frameX,this.eat.frameY,this.eat.frames[this.eat.frame],this.eat.x,this.eat.y-this.eat.leadY,this.eat.oriSc*this.eat.scX,this.eat.oriSc*this.eat.scY,!1,this.eat.alp,this.eat.rot,-(this.eat.oriSc*this.eat.scX*this.eatIm0.width/this.eat.frameX/2),-this.eat.scY*this.eat.oriSc*this.eatIm0.height/this.eat.frameY)):(this.drawer("game",this.shadowIm,1,1,0,this.shadow.Xs[b],this.shadow.Ys[b],
this.shadow.oriSc*this["monster"+b].scX,this.shadow.oriSc,!1,this.shadow.oriAlp*this["monster"+b].scY,0,-(this.shadow.oriSc*this.shadow.scX[b]*this.shadowIm.width/2),-28),this.drawer("game",this["eatIm"+b],this.eat.frameX,this.eat.frameY,this.monster0.frames[this["monster"+b].frame],this["monster"+b].x,this["monster"+b].y-2,this["monster"+b].oriSc*this["monster"+b].scX,this["monster"+b].oriSc*this["monster"+b].scY,!1,this["monster"+b].alp,this.monster0.rot,-(this["monster"+b].oriSc*this["monster"+
b].scX*this.eatIm0.width/this.eat.frameX/2),-this["monster"+b].scY*this["monster"+b].oriSc*this.eatIm0.height/this.eat.frameY));
this.drawer("game",this["cakeIm"+this.cake.which],this.cake.frameX,this.cake.frameY,this.cake.frame,this.cake.x+this.cake.leadX+this.cake.moveSide,this.cake.y+this.cake.leadY,this.cake.oriSc*this.cake.scX,this.cake.oriSc*this.cake.scY,!1,this.cake.alp,this.cake.rot,-(this.cake.oriSc*this.cake.scX*this["cakeIm"+this.cake.which].width/this.cake.frameX/2),-this.cake.scY*this.cake.oriSc*
this["cakeIm"+this.cake.which].height);
!0==this.moveCake&&this.drawer("game",this["cakeIm"+this.cake.hold.which],this.cake.frameX,this.cake.frameY,9,this.cake.x+this.cake.leadX,this.cake.y+this.cake.leadY+this.cake.moveDown,this.cake.oriSc*this.cake.scX,this.cake.oriSc*this.cake.scY,!1,this.cake.alp,this.cake.rot,-(this.cake.oriSc*this.cake.scX*this["cakeIm"+this.cake.which].width/this.cake.frameX/2),-this.cake.scY*this.cake.oriSc*this["cakeIm"+this.cake.which].height);
10!=this.fight&&(!0==this.light.run&&
this.drawer("game",this.lightIm,this.light.frameX,this.light.frameY,this.light.frames[this.light.frame],this.light.x,this.light.y,this.light.sc,this.light.sc,!0),this.drawer("game",this.fontIm,3,2,this.textFect.frames[this.textFect.frame],this.light.x,this.light.y+this.textFect.y,this.textFect.oriScX*this.textFect.scX,this.textFect.oriScY*this.textFect.scY,!0,this.textFect.alp),this.ctx.save(),this.ctx.translate(this.light.x,this.light.y+this.textFect.y),this.ctx.scale(0.9,this.textFect.scY),this.ctx.drawImage(this.main.hidEle,
this.cake.hidX,this.cake.hidY,200,200,-Math.floor(100*this.textFect.textScX/2),-Math.floor(100*this.textFect.textScX/2),Math.floor(100*this.textFect.textScX),Math.floor(100*this.textFect.textScX)),this.ctx.restore())
}
})
});
ig.baked=!0;

ig.module("game.entities.plain-over-but").requires("game.entities.plain").defines(function(){
EntityPlainOverBut=EntityPlain.extend({
gravityFactor:0,type:ig.Entity.TYPE.B,size:{
x:1,y:1
},zIndex:120,textSize:26,name:"plain-but",scene:0,seq:0,oriSc:0,rankIm:new ig.Image("media/graphics/sprites/rank.png"),replayIm:new ig.Image("media/graphics/sprites/over.png"),homeIm:new ig.Image("media/graphics/sprites/home.png"),home2Im:new ig.Image("media/graphics/sprites/greenHome.png"),stageIm:new ig.Image("media/graphics/sprites/stage.png"),
task:"resume",startGame:!1,eatIm0:new ig.Image("media/graphics/sprites/eat0.png"),eatIm1:new ig.Image("media/graphics/sprites/eat1.png"),eatIm2:new ig.Image("media/graphics/sprites/eat2.png"),eatIm3:new ig.Image("media/graphics/sprites/eat3.png"),eatIm4:new ig.Image("media/graphics/sprites/eat4.png"),init:function(b,c,d){
if(!ig.global.wm){
this.parent(b,c,d);
this.seq=d.seq;
switch(this.seq){
case 0:this.base={
show:!1,im:this.replayIm,x:240,y:408,sc:1,oriSc:0.7,oriAlp:0.7,scX:1,scY:1,alp:0,rot:0,textSize:60,
textScX:1,textScY:0,tweening:!1,frameCount:0,frameTime:1,frame:0,frameX:1,frameY:1,frames:[0],tFrame:1,loop:!1,cent:!0
};
break;
case 1:this.base={
show:!1,im:this.homeIm,rankScY:0,rankY:0,x:160,y:520,sc:1,oriSc:0.65,oriAlp:0.7,scX:1,scY:1,alp:0,rot:0,textSize:60,textScX:1,textScY:0,tweening:!1,frameCount:0,frameTime:1,frame:0,frameX:1,frameY:1,frames:[0],tFrame:1,loop:!1,cent:!0
};
break;
case 2:this.base={
show:!1,im:this.rankIm,x:320,y:520,sc:1,oriSc:0.65,oriAlp:0.7,scX:1,scY:1,alp:0,rot:0,textSize:60,
textScX:1,textScY:0,tweening:!1,frameCount:0,frameTime:1,frame:0,frameX:1,frameY:1,frames:[0],tFrame:1,loop:!1,cent:!0
}
}this.monsters2={
tx:"541 651",oriX:70,oriY:158,x:340,y:438,sc:1,which:0,oriScs:0.67,textRot:355,textSize:29,textScX:1,leadX:0,leadY:0,textLeadX:0,textLeadY:0,scX:1,scY:1,textX:339,textY:478,alp:1,rot:0,frameCount:0,frame:50,frameTime:0.03,frameTimer:new ig.Timer,frames:[29,30,30,31,31,33,33,32,32,29,30,30,31,31,33,33,32,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,
52,53,54,55,56,57,58,59,58,57,56,55,54,53,52,51],loop:!1,ended:!1,frameX:5,frameY:12
};
this.monsters1={
tx:"524 340",oriX:70,oriY:158,x:137,y:435,sc:1,which:0,oriScs:0.78,textRot:6,textSize:29,textScX:1,leadX:0,leadY:0,textLeadX:0,textLeadY:0,scX:1,scY:1,textX:135,textY:475,alp:1,rot:0,frameCount:0,frame:50,frameTime:0.03,frameTimer:new ig.Timer,frames:[29,30,30,31,31,33,33,32,32,29,30,30,31,31,33,33,32,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,58,57,56,55,
54,53,52,51],loop:!1,ended:!1,frameX:5,frameY:12
};
this.monsters0={
tx:"358 540",oriX:70,oriY:158,x:243,y:382,sc:1,which:0,oriScs:1.05,textRot:8,textSize:32,textScX:1,leadX:0,leadY:0,textLeadX:0,textLeadY:0,scX:1,scY:1,textX:237,textY:430,alp:1,rot:0,frameCount:0,frame:50,frameTime:0.03,frameTimer:new ig.Timer,frames:[29,30,30,31,31,33,33,32,32,29,30,30,31,31,33,33,32,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,58,57,56,55,54,53,52,51],loop:!1,ended:!1,frameX:5,
frameY:12
};
this.tweenF("3buts0");
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0]
}
},clicked:function(){
this.overBut=ig.game.getEntitiesByType(EntityPlainOverBut);
switch(this.seq){
case 0:this.task="replay";
this.startGame=!0;
for(var b=0;
3>b;
b++)this.overBut[b].hideBut(),this.overBut[b].fadeIn();
break;
case 1:this.task="home";
this.startGame=!0;
for(b=0;
3>b;
b++)this.overBut[b].hideBut();
break;
case 2:this.task="rank";
this.startGame=!0;
for(b=0;
3>b;
b++)this.overBut[b].hideBut();
this.tweenF("rank0")
}this.sounder("wood")
},
fadeIn:function(){
this.tweener("base",{
alp:1
},0.3)
},tweenF:function(b,c){
switch(b){
case "rank0":this.gui=ig.game.getEntitiesByType(EntityPlainGui)[0];
this.gui.ranker();
for(var d=0;
3>d;
d++)void 0==ig.game.rank[d]||0==ig.game.rank[d].score?(this["monsters"+d].tx="",this["monsters"+d].which=Math.floor(5*Math.random()),this["monsters"+d].y+=25):(this["monsters"+d].tx="",this["monsters"+d].tx+=ig.game.rank[d].score,3<String(ig.game.rank[d].score).length&&(this["monsters"+d].tx=this["monsters"+d].tx.slice(0,
String(ig.game.rank[d].score).length-3)+" "+this["monsters"+d].tx.slice(String(ig.game.rank[d].score).length-3)),this["monsters"+d].which=ig.game.rank[d].which.indexOf(Math.max.apply(Math,ig.game.rank[d].which))),this["monsters"+d].leadY=-500,this["monsters"+d].textLeadY=-500;
this.base.rankY=500;
this.base.rankScY=1;
this.tweener("base",{
rankY:-50
},0.3,"rank1");
break;
case "rank1":this.overBut=ig.game.getEntitiesByType(EntityPlainOverBut);
this.overBut[1].base.show=!0;
this.overBut[1].base.x=240;
this.overBut[1].seq=
0;
this.overBut[1].base.oriSc=0.4;
this.overBut[1].base.im=this.overBut[1].replayIm;
this.overBut[1].base.y=580;
this.overBut[1].tweener("base",{
scX:0.9,scY:0.9
},0.1,"3buts2");
this.tweener("base",{
rankY:0
},0.2);
for(d=0;
3>d;
d++)this.tweener("monsters"+d,{
leadY:10
},0.2,"rank2",0.1*d+0.3),this.tweener("monsters"+d,{
textLeadY:10
},0.2,"rankText1",0.1*d);
break;
case "rankText1":this.tweener(c,{
textLeadY:0
},0.3);
break;
case "rank2":this.tweener(c,{
leadY:0
},0.3,"rank2");
break;
case "3buts0":this.base.show=!0;
this.base.scY=
0;
this.base.scX=0.7;
this.tweener("base",{
scX:1,scY:1.2
},0.3,"3buts1");
break;
case "3buts1":this.tweener("base",{
scX:0.9,scY:0.9
},0.1,"3buts2");
break;
case "3buts2":this.tweener("base",{
scX:1,scY:1
},0.1,"3buts3");
break;
case "3buts3":this.sizer(this.base.im,1,1,this.base.x,this.base.y,!0);
break;
case "3back1":this.tweener("base",{
scX:0.7,scY:0
},0.1,"3back2");
break;
case "3back2":this.tweener("base",{

},0.1,"3back3");
this.base.show=!1;
break;
case "3back3":if("home"==this.task)ig.game.director.jumpTo(LevelHome);

else if("replay"==this.task)ig.game.director.jumpTo(LevelGame);
else if("rank"==this.task)for(d=0;
3>d;
d++)this.overBut[d].pos.x=500
}
},clicking:function(){
!0!=this.startGame&&(this.base.scX=0.95,this.base.scY=0.95)
},showBut:function(){
this.tweenF("3buts0")
},hideBut:function(){
this.tweener("base",{
scX:1,scY:1.2
},0.1,"3back1")
},released:function(){

},update:function(){
this.parent();
null!=this.pointer&&this.pointer.hoveringItem==this&&!this.pointer.firstClick&&!0!=this.startGame&&(this.base.scX=1.15,this.base.scY=
1.15)
},idle:function(){
!0!=this.startGame&&(this.base.scX=1,this.base.scY=1)
},ready:function(){

},drawInit:function(){

},redrawAll:function(){

},draw:function(){
this.overBut=ig.game.getEntitiesByType(EntityPlainOverBut);
this.parent();
!0==this.base.show&&this.drawer("game",this.base.im,1,1,0,this.base.x,this.base.y,this.base.scX*this.base.oriSc,this.base.scY*this.base.oriSc,!0);
null!=this.overBut&&"replay"==this.overBut[0].task&&2==this.seq&&(this.ctx.fillStyle="rgba(48,18,28,"+this.base.alp+")",this.ctx.fillRect(0,
0,ig.system.width,ig.system.height));
if("rank"==this.task){
for(var b=0;
3>b;
b++)this.ctx.save(),this.ctx.translate(this["monsters"+b].textX+this["monsters"+b].textLeadX,this["monsters"+b].textY+this["monsters"+b].textLeadY-60),this.ctx.rotate(2*Math.PI/360*this["monsters"+b].textRot),this.textSet("game",this["monsters"+b].textSize*this["monsters"+b].textScX,"#642E36"),this.textDraw("game",this["monsters"+b].tx,0,0),this.ctx.restore(),this.drawer("game",this["eatIm"+this["monsters"+b].which],this["monsters"+
b].frameX,this["monsters"+b].frameY,this["monsters"+b].frame,this["monsters"+b].x+this["monsters"+b].leadX,this["monsters"+b].y+this["monsters"+b].leadY-60,this["monsters"+b].scX*this["monsters"+b].oriScs,this["monsters"+b].scY*this["monsters"+b].oriScs,!0,1,this["monsters"+b].textRot);
this.drawer("game",this.stageIm,1,1,0,240,520+this.base.rankY-60,0.8,0.8*this.base.rankScY,!0)
}"replay"==this.overBut[1].task&&2==this.seq&&(this.ctx.fillStyle="rgba(48,18,28,"+this.base.alp+")",this.ctx.fillRect(0,
0,ig.system.width,ig.system.height))
}
})
});
ig.baked=!0;

ig.module("game.entities.plain-gui").requires("game.entities.plain","game.entities.plain-over-but").defines(function(){
EntityPlainGui=EntityPlain.extend({
gravityFactor:0,type:ig.Entity.TYPE.B,size:{
x:10,y:10
},hold:{
x:0,y:0,which:0
},zIndex:120,textSize:26,name:"plain-but",scene:0,dead:!1,seq:0,oriSc:0,marking:!1,firstShow:!1,which:1,baseIm:new ig.Image("media/graphics/sprites/header.png"),hurryIm:new ig.Image("media/graphics/sprites/tutBase.png"),done:function(){

},oriStat:function(){
this.base.alp=
0;
this.base.x=240;
this.base.y=-200;
this.base.oriAlp=0.5;
this.base.scX=1;
this.base.scY=1;
this.base.shuffleTx=_STRINGS.Game.NoMoves;
this.base.shuffleTx2=_STRINGS.Game.Shuffle;
this.base2={
score:"",x:240,y:-200,sc:1,oriSc:1,scX:1,scY:1,alp:1,rot:0,oriAlp:0.7,textSize:26,tweening:!1,frameCount:0,frameTime:1,frame:0,frameX:1,frameY:1,frames:[0],tFrame:1,loop:!1,ended:!1,cent:!0,best:"",front:_STRINGS.Game.BestFront,back:_STRINGS.Game.BestBack
};
this.hurry={
x:-20,y:65,leadX:-500
};
this.base3={
score:"",x:240,
y:-200,sc:1,oriSc:1,scX:1,scY:1,alp:1,rot:0,oriAlp:0.7,textSize:26,tweening:!1,frameCount:0,frameTime:1,frame:0,frameX:1,frameY:1,frames:[0],tFrame:1,loop:!1,ended:!1,cent:!0,best:"",lvl:_STRINGS.Game.Level+" ",goal1:_STRINGS.Game.goal1,goal2:_STRINGS.Game.goal2,congrats:_STRINGS.Game.goal3
};
this.goText={
tx:_STRINGS.Game.over,scX:0.7,scY:0,x:240,y:80,textSize:57
}
},finalScore:function(){
this.setScore("score");
this.getScore("score");
this.base2.best=void 0==ig.game.rank[0]||0==ig.game.rank[0].score?
_STRINGS.Game.noScore:this.base2.best+ig.game.rank[0].score;
3<String(ig.game.rank[0].score).length&&(this.base2.best=this.base2.best.slice(0,String(ig.game.rank[0].score).length-3)+" "+this.base2.best.slice(String(ig.game.rank[0].score).length-3));
this.base2.score=999999<this.main.score?999999:this.base2.score+this.main.score;
this.base2.score=this.base2.score.slice(0,String(this.main.score).length-3)+" "+this.base2.score.slice(String(this.main.score).length-3);
this.tweenF("gameOver0");
for(var b=0;
3>
b;
b++)ig.game.spawnEntity(EntityPlainOverBut,-200,-200,{
seq:b
})
},setOri:function(){

},ready:function(){
this.parent()
},init:function(b,c,d){
ig.global.wm||(this.parent(b,c,d),this.oriStat())
},update:function(){
this.parent()
},tweenF:function(b){
switch(b){
case "hurry":this.hurry.s=1<this.main.goal-this.main.cakeEaten?_STRINGS.Game.s:"";
this.tweener("hurry",{
leadX:20
},0.3,"hurry1");
break;
case "hurry1":this.tweener("hurry",{
leadX:0
},0.3,"hurry2");
break;
case "hurry2":this.tweener("hurry",{
leadX:20
},0.3,"hurry3",
3);
break;
case "hurry3":this.tweener("hurry",{
leadX:-500
},0.3);
break;
case "board":this.main.tipsTimer.reset();
this.main.shuffling=!0;
this.main.gameTimer.pause();
this.tweener("base",{
y:300
},0.3,"board0");
this.main.comboTimer.pause();
break;
case "board0":this.tweener("base",{
y:this.base.y-50
},0.3);
this.tweener("base",{
alp:1
},0.3);
this.tweener("base",{

},1,"board1");
break;
case "board1":this.tweener("base",{
y:this.base.y+50
},0.3,"board2");
this.tweener("base",{
alp:0
},0.3);
break;
case "board2":this.tweener("base",
{
y:-500
},0.3);
this.main.reGenBoard();
this.main.tipsTimer.reset();
this.main.comboTimer.reset();
break;
case "gameOver0":this.gui.tweener("base2",{
y:240
},0.2,"gameOver1",0.2);
this.gui.tweener("goText",{
scY:1.1,scX:1.2
},0.2,"text1",0.2,1);
break;
case "text1":this.gui.tweener("goText",{
scY:1.05,scX:1.05
},0.02,"text2",0,1);
break;
case "text2":this.gui.tweener("goText",{
scY:0.95,scX:0.95
},0.02,"text3",0,1);
break;
case "text3":this.gui.tweener("goText",{
scY:1.05,scX:1.05
},0.02,"text4",0,1);
break;
case "text4":this.gui.tweener("goText",
{
scY:1,scX:1
},0.03,"none",0,1);
break;
case "startGoal":this.tweener("base3",{

},1,"goal");
break;
case "goal":this.main.showGoal=!0;
!0==this.firstShow&&(this.base3.lvl=this.base3.congrats);
this.tweener("base3",{
y:300
},0.3,"goal0");
break;
case "goal0":this.tweener("base3",{
y:this.base3.y-50
},0.3);
this.tweener("base3",{
alp:1
},0.3);
!0==this.firstShow?this.tweener("base3",{

},4,"goal1"):this.tweener("base3",{

},2,"goal1");
break;
case "goal1":this.tweener("base3",{
y:this.base3.y+50
},0.3,"goal2");
this.tweener("base3",
{
alp:0
},0.3);
break;
case "goal2":this.tweener("base3",{
y:-500
},0.3,"goal3");
break;
case "goal3":this.main.showGoal=!1;
this.main.allowClick=!0;
1==this.main.lvl&&this.pauseBut[0].givePauseBut();
this.main.timeLeft=this.main.oriTime+1;
this.main.gameTimer.reset();
this.main.gameTimer.unpause();
this.firstShow=!0;
break;
case "gameOver1":this.tweener("base2",{
y:this.base2.y-20
},0.1,"gameOver2");
this.tweener("base2",{
alp:1
},0.3);
break;
case "gameOver2":this.tweener("base2",{
y:this.base2.y+10
},0.05,"gameOver3",
0,1);
break;
case "gameOver3":this.tweener("base2",{
y:this.base2.y-10
},0.05,"none",0,1)
}
},clicking:function(){

},idle:function(){

},drawInit:function(){

},tweener:function(b,c,d,f,j,m){
var p={

};
p[b]=c;
null==j&&(j=0);
null==m?m=ig.Tween.Easing.Quadratic.EaseOut:1==m&&(m=ig.Tween.Easing.Linear.EaseNone);
this.tween(p,d,{
delay:j,targ:b,onComplete:function(){
null!=f&&this.tweenF(f,b)
}.bind(this),easing:m
}).start()
},ranker:function(){
this.tweener("base2",{
y:this.base2.y-40
},0.2);
this.tweener("goText",{
y:this.goText.y-
20
},0.2)
},redrawAll:function(){

},draw:function(){
!0==this.main.gameOver?(this.ctx.fillStyle="rgba(233,222,142,"+this.base2.oriAlp*this.base2.alp+")",this.ctx.fillRect(0,0,ig.system.width,ig.system.height),this.ctx.save(),this.ctx.translate(this.goText.x,this.goText.y),this.ctx.scale(1,this.goText.scY),this.textSet("game",this.goText.textSize*this.goText.scX,"#642E36"),this.textDraw("game",this.goText.tx,0,0),this.ctx.restore(),this.drawer("game",this.baseIm,this.base2.frameX,this.base2.frameY,this.base2.frame,
this.base2.x,this.base2.y,this.base2.scX,this.base2.scY,!0),this.ctx.save(),this.ctx.translate(this.base2.x,this.base2.y-15),this.ctx.scale(0.9,1),this.textSet("game",110,"white"),this.textDraw("game",this.base2.score,0,0),this.ctx.restore(),this.textSet("game",23,"#CED62F"),this.textDraw("game",this.base2.front+this.base2.best+this.base2.back,this.base2.x,this.base2.y+45)):(this.drawer("game",this.hurryIm,1,1,0,this.hurry.x+this.hurry.leadX,this.hurry.y,1,1,!0),this.textSet("game",20,"white"),this.textDraw("game",
_STRINGS.Game.hurry1+(this.main.goal-this.main.cakeEaten)+_STRINGS.Game.hurry2+this.hurry.s+_STRINGS.Game.hurry3,this.hurry.x+120+this.hurry.leadX,this.hurry.y+2),!0==this.main.shuffling?(this.ctx.fillStyle="rgba(233,222,142,"+this.base.oriAlp*this.base.alp+")",this.ctx.fillRect(0,0,ig.system.width,ig.system.height),this.drawer("game",this.baseIm,this.base.frameX,this.base.frameY,this.base.frame,this.base.x,this.base.y,this.base.scX,this.base.scY,!0),this.textSet("game",43,"white"),this.textDraw("game",
this.base.shuffleTx,this.base.x,this.base.y-15),this.textSet("game",30,"#CED62F"),this.textDraw("game",this.base.shuffleTx2,this.base.x,this.base.y+30)):!0==this.main.showGoal&&(this.ctx.fillStyle="rgba(233,222,142,"+this.base.oriAlp*this.base3.alp+")",this.ctx.fillRect(0,0,ig.system.width,ig.system.height),this.drawer("game",this.baseIm,this.base.frameX,this.base.frameY,this.base.frame,this.base3.x,this.base3.y,this.base.scX,this.base.scY,!0),!1==this.firstShow?(this.textSet("game",70,"white"),this.textDraw("game",
this.base3.lvl+1,this.base3.x,this.base3.y-15),this.textSet("game",26,"#CED62F"),this.textDraw("game",this.base3.goal1+this.main.goal+this.base3.goal2,this.base3.x,this.base3.y+40)):(this.textSet("game",44,"white"),this.textDraw("game",this.base3.lvl+(this.main.lvl-1)+" !",this.base3.x,this.base3.y-15),this.textSet("game",26,"#CED62F"),this.textDraw("game",this.base3.goal1+this.main.goal+this.base3.goal2,this.base3.x,this.base3.y+30))));
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.plain-tut").requires("game.entities.plain").defines(function(){
EntityPlainTut=EntityPlain.extend({
gravityFactor:0,type:ig.Entity.TYPE.B,size:{
x:10,y:10
},hold:{
x:0,y:0,which:0
},zIndex:119,textSize:26,name:"plain-but",scene:0,dead:!1,seq:0,oriSc:0,marking:!1,which:1,first:0,showHand:!1,baseIm:new ig.Image("media/graphics/sprites/finger.png"),tutIm:new ig.Image("media/graphics/sprites/tutBase.png"),seq:[],linked:[],tempArr:[],where:0,drawTut:!0,init:function(b,c,d){
ig.global.wm||
(this.parent(b,c,d),this.oriStat())
},ready:function(){
this.parent();
this.main.giveTips();
this.main.tutAlive=!0;
this.main.gameTimer.pause();
this.main.allowClick=!0;
this.tweener("board",{
leadY:-50
},0.3,"tutStart",0.2)
},oriStat:function(){
this.base.frameTimer=new ig.Timer;
this.base.frameTime=0.1;
this.base.leadX=0;
this.base.y=800;
this.board={
x:240,y:183,leadY:500,tx1:_STRINGS.Game.tut1,tx2:_STRINGS.Game.tut2
};
this.board.tx=this.board.tx1
},done:function(){

},runTut:function(){
this.seq=[];
this.route=[];

this.linked=[];
this.choice=[];
this.route=[];
this.route[0]=[this.first];
this.setChoice();
this.findPath(0);
this.route.sort(function(b,d){
return b.length<d.length?1:b.length>d.length?-1:0
});
this.seq=this.route[0];
for(var b=0;
b<this.seq.length;
b++)this.tile[this.seq[b]].drawing="mark",this.tile[this.seq[b]].tutMark=!0
},findPath:function(b){
for(var c=[],d=0;
d<this.choice.length;
d++)if(-1<this.choice[d].seq.indexOf(this.route[b][this.route[b].length-1])&&-1==this.route[b].indexOf(this.choice[d].targ)){
for(var f=
[],j=0;
j<this.choice[d].seq.length;
j++)-1==this.route[b].indexOf(this.choice[d].seq[j])&&f.push(this.choice[d].seq[j]);
c.push({
targ:this.choice[d].targ,seq:f
})
}if(0<c.length){
f=this.route[b].slice();
b=[b];
for(d=0;
d<c.length;
d++)0<d&&(b.push(this.route.length),this.route[this.route.length]=f.slice());
for(d=0;
d<c.length;
d++)-1==this.route[b[d]].indexOf(c[d].targ)&&(this.route[b[d]].push(c[d].targ),this.findPath(b[d]))
}
},setChoice:function(){
this.seq.push(this.first);
this.choice.push({
targ:this.first,
seq:this.main.checkLink(this.tile[this.first].hold.x,this.tile[this.first].hold.y).seq
});
this.linked.push(this.first);
this.linkTile(this.first);
this.choice.sort(function(b,d){
return b.seq.length<d.seq.length?1:b.seq.length>d.seq.length?-1:0
});
this.linked=[];
for(var b=0;
b<this.choice.length;
b++)this.linked.push(this.choice[b].targ)
},linkTile:function(b){
b=this.main.checkLink(this.tile[b].hold.x,this.tile[b].hold.y);
for(var c=0;
c<b.seq.length;
c++)-1==this.seq.indexOf(b.seq[c])&&-1==this.linked.indexOf(b.seq[c])&&
(this.linked.push(b.seq[c]),this.choice.push({
targ:b.seq[c],seq:this.main.checkLink(this.tile[b.seq[c]].hold.x,this.tile[b.seq[c]].hold.y).seq
}),this.linkTile(b.seq[c]))
},hideTut:function(){
this.drawTut=this.main.allowClick=!1;
this.board.tx=this.board.tx2;
this.tweener("board",{
leadY:-5
},0.2,"killTut0",2.5)
},setOri:function(){

},update:function(){
this.parent();
ig.global.wm||this.runFrame("base")
},startPoint:function(){
this.base.frames=[1,2,3,4,5];
this.base.loop=!0;
this.base.ended=!1;
this.base.frame=
0
},tweenF:function(b){
switch(b){
case "tutStart":this.tweener("board",{
leadY:0
},0.3,"tutStart2");
break;
case "tutStart2":this.tweener("base",{
x:this.tile[this.seq[0]].base.x,y:this.tile[this.seq[0]].base.y
},0.5,"tutStart3",0.2);
break;
case "tutStart3":this.tweenF("tut0");
break;
case "killTut0":this.tweener("board",{
leadY:500
},0.3,"killTut1");
this.battle.changeCake();
break;
case "killTut1":for(b=0;
b<this.tile.length;
b++)this.tile[b].offTut();
this.main.score=0;
this.main.bigBiter=[0,0,0,0,0];
this.setScore("tutOff");

this.tweener("board",{

},0.2,"killTut2");
break;
case "killTut2":this.gui.tweenF("startGoal");
this.main.tutAlive=!1;
this.kill();
break;
case "tut0":this.where=(this.where+1)%this.seq.length,0==this.where&&(this.base.loop=!1,this.base.frame=0,this.base.frames=[0]),1==this.where?(this.startPoint(),this.tweener("base",{
x:this.tile[this.seq[this.where]].base.x,y:this.tile[this.seq[this.where]].base.y
},0.7,"tut0")):this.tweener("base",{
x:this.tile[this.seq[this.where]].base.x,y:this.tile[this.seq[this.where]].base.y
},
0.5,"tut0")
}
},tweener:function(b,c,d,f,j,m){
var p={

};
p[b]=c;
null==j&&(j=0);
null==m?m=ig.Tween.Easing.Quadratic.EaseOut:1==m&&(m=ig.Tween.Easing.Linear.EaseNone);
this.tween(p,d,{
delay:j,targ:b,onComplete:function(){
null!=f&&this.tweenF(f,b)
}.bind(this),easing:m
}).start()
},redrawAll:function(){

},draw:function(){
this.drawer("game",this.tutIm,1,1,0,this.board.x+this.board.leadY,this.board.y,1,1,!0);
this.ctx.save();
this.ctx.translate(this.board.x+this.board.leadY,this.board.y);
this.ctx.scale(0.9,1);
this.textSet("game",
22,"white");
this.textDraw("game",this.board.tx,0,0);
this.ctx.restore();
!0==this.drawTut&&this.drawer("game",this.baseIm,7,1,this.base.frames[this.base.frame],this.base.x-25,this.base.y-35,this.base.scX,this.base.scY,!1,1,0,-10,-5);
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.plain-pause-but").requires("game.entities.plain").defines(function(){
EntityPlainPauseBut=EntityPlain.extend({
gravityFactor:0,type:ig.Entity.TYPE.B,size:{
x:1,y:1
},zIndex:120,textSize:26,name:"plain-but",scene:0,seq:0,oriSc:0,baseIm:new ig.Image("media/graphics/sprites/pause.png"),muteIm:new ig.Image("media/graphics/sprites/sound-on.png"),unmuteIm:new ig.Image("media/graphics/sprites/sound-off.png"),homeIm:new ig.Image("media/graphics/sprites/home.png"),replayIm:new ig.Image("media/graphics/sprites/replay.png"),
resumeIm:new ig.Image("media/graphics/sprites/resume.png"),headIm:new ig.Image("media/graphics/sprites/header.png"),task:"resume",givePauseBut:function(){
this.base.x=450;
this.sizer(this.base.im,1,1,this.base.x,this.base.y,!0)
},init:function(b,c,d){
if(!ig.global.wm)switch(this.parent(b,c,d),this.seq=d.seq,this.seq){
case 0:this.base={
show:!1,im:this.baseIm,x:450,y:30,sc:1,oriSc:0.4,oriAlp:0.7,scX:1,scY:1,alp:0,rot:0,textSize:80,textScX:1,textScY:0,tweening:!1,frameCount:0,frameTime:1,frame:0,frameX:1,
frameY:1,frames:[0],tFrame:1,loop:!1,cent:!0
};
this.base.x=-500;
break;
case 1:this.base={
show:!1,im:this.unmuteIm,x:120,y:450,sc:1,oriSc:0.7,oriAlp:0.7,scX:1,scY:1,alp:0,rot:0,textSize:60,textScX:1,textScY:0,tweening:!1,frameCount:0,frameTime:1,frame:0,frameX:1,frameY:1,frames:[0],tFrame:1,loop:!1,cent:!0
};
this.base.im=!0==ig.soundHandler.muted?this.unmuteIm:this.muteIm;
break;
case 2:this.base={
show:!1,im:this.homeIm,x:240,y:480,sc:1,oriSc:0.7,oriAlp:0.7,scX:1,scY:1,alp:0,rot:0,textSize:60,textScX:1,
textScY:0,tweening:!1,frameCount:0,frameTime:1,frame:0,frameX:1,frameY:1,frames:[0],tFrame:1,loop:!1,cent:!0
};
break;
case 3:this.base={
show:!1,im:this.replayIm,x:360,y:450,sc:1,oriSc:0.7,oriAlp:0.7,scX:1,scY:1,alp:0,rot:0,textSize:60,textScX:1,textScY:0,tweening:!1,frameCount:0,frameTime:1,frame:0,frameX:1,frameY:1,frames:[0],tFrame:1,loop:!1,cent:!0
};
break;
case 4:this.base={
show:!1,im:this.resumeIm,x:240,y:300,sc:1,oriSc:0.95,oriAlp:0.7,scX:1,scY:1,alp:0,rot:0,textSize:60,textScX:1,textScY:0,tweening:!1,
frameCount:0,frameTime:1,frame:0,frameX:1,frameY:1,frames:[0],tFrame:1,loop:!1,cent:!0
}
}
},clicked:function(){
if(!0!=this.main.gameOver){
switch(this.seq){
case 0:if(!0==this.main.showGoal||!1==this.main.allowClick)return;
this.main.gamePaused=!0;
this.main.gameTimer.pause();
this.tweener("base",{
alp:1
},0.3);
this.tweener("base",{
textScX:1.1,textScY:0.8
},0.1,"pause1",0.1);
for(var b=1;
5>b;
b++)this.pauseBut[b].showBut();
this.pauseBut[0].task="resume";
break;
case 1:!0==ig.soundHandler.muted?(this.base.im=this.muteIm,
ig.soundHandler.setForceMuted(!1),ig.soundHandler.unmute()):(this.base.im=this.unmuteIm,ig.soundHandler.mute(),ig.soundHandler.setForceMuted(!0));
break;
case 2:this.pauseBut[0].task="home";
for(b=0;
5>b;
b++)this.pauseBut[b].hideBut();
break;
case 3:this.pauseBut[0].task="replay";
this.pauseBut[4].fadeOff();
for(b=0;
5>b;
b++)this.pauseBut[b].hideBut();
break;
case 4:this.pauseBut[0].task="resume";
for(b=0;
5>b;
b++)this.pauseBut[b].hideBut()
}this.sounder("wood")
}
},fadeOff:function(){
this.tweener("base",{
alp:1
},
0.3,"replay")
},tweenF:function(b){
switch(b){
case "pauseback1":this.tweener("base",{
textScX:1,textScY:0
},0.1);
this.main.gamePaused=!1;
this.main.gameTimer.unpause();
this.sizer(this.base.im,1,1,this.base.x,this.base.y,!0,20,20);
this.tweener("base",{
alp:0
},0.3,"pauseback2");
break;
case "pauseback2":"replay"==this.task?ig.game.director.jumpTo(LevelGame):"home"==this.task&&(console.log("home"),ig.game.director.jumpTo(LevelHome));
break;
case "replay":"replay"==this.pauseBut[0].task?ig.game.director.jumpTo(LevelGame):
"home"==this.pauseBut[0].task&&ig.game.director.jumpTo(LevelHome);
break;
case "pause1":this.tweener("base",{
textScX:1.1,textScY:0.89
},0.1,"pause2");
break;
case "pause2":this.tweener("base",{
textScX:0.89,textScY:1.2
},0.1,"pause3");
break;
case "pause3":this.tweener("base",{
textScX:1,textScY:1
},0.1);
break;
case 0:this.tweener("base",{
textScX:0.8,textScY:1.2
},0.1,"pause1",0.2);
break;
case "3buts1":this.tweener("base",{
scX:0.9,scY:0.9
},0.1,"3buts2");
break;
case "3buts2":this.tweener("base",{
scX:1,scY:1
},0.1,
"3buts3");
break;
case "3buts3":this.sizer(this.base.im,1,1,this.base.x,this.base.y,!0);
break;
case "3back1":this.tweener("base",{
scX:0.7,scY:0
},0.1,"3back2");
break;
case "3back2":this.base.show=!1
}
},clicking:function(){
this.base.scX=0.95;
this.base.scY=0.95
},showBut:function(){
this.base.show=!0;
0==this.seq?this.sizer(this.base.im,1,1,this.base.x,this.base.y,!0,20,20):(this.base.scY=0,this.base.scX=0.7,this.tweener("base",{
scX:1,scY:1.2
},0.1,"3buts1"))
},hideBut:function(){
0==this.seq?this.tweener("base",
{
textScX:1.1,textScY:0.8
},0.1,"pauseback1"):(this.pos.x=500,this.tweener("base",{
scX:1,scY:1.2
},0.1,"3back1"))
},released:function(){
if(!1!=this.main.gamePaused)switch(this.seq){
case 0:this.pos.x=600
}
},update:function(){
this.parent();
null!=this.pointer&&this.pointer.hoveringItem==this&&(this.base.scX=1.15,this.base.scY=1.15)
},idle:function(){
this.base.scX=1;
this.base.scY=1
},ready:function(){
this.parent();
0==this.seq?this.sizer(this.base.im,1,1,this.base.x,this.base.y,!0,20,20):this.pos.x=500
},drawInit:function(){

},
redrawAll:function(){

},draw:function(){
this.parent();
switch(this.seq){
case 0:this.ctx.fillStyle="rgba(233,222,142,"+this.base.oriAlp*this.base.alp+")",this.ctx.fillRect(0,0,ig.system.width,ig.system.height),!0==this.main.gamePaused?(this.ctx.save(),this.ctx.translate(240,120),this.ctx.scale(1,this.base.textScY),this.textSet("game",this.base.textSize*this.base.textScX,"#642E36"),this.textDraw("game",_STRINGS.Game.pause,0,0),this.ctx.restore()):this.drawer("game",this.base.im,1,1,0,this.base.x,this.base.y,
this.base.scX*this.base.oriSc,this.base.scX*this.base.oriSc,!0)
}!0==this.base.show&&0!=this.seq&&this.drawer("game",this.base.im,1,1,0,this.base.x,this.base.y,this.base.scX*this.base.oriSc,this.base.scY*this.base.oriSc,!0);
"replay"==this.pauseBut[0].task&&4==this.seq&&(this.ctx.fillStyle="rgba(48,18,28,"+this.base.alp+")",this.ctx.fillRect(0,0,ig.system.width,ig.system.height))
}
})
});
ig.baked=!0;

ig.module("game.entities.plain-game").requires("game.entities.plain","game.entities.plain-tile","game.entities.plain-battle","game.entities.plain-gui","game.entities.plain-tut","game.entities.plain-pause-but").defines(function(){
EntityPlainGame=EntityPlain.extend({
gravityFactor:0,type:ig.Entity.TYPE.B,showGoal:!1,goal:3,zIndex:1,lvl:1,offTile:!1,totalCake:0,shufSound:!1,cakeEaten:0,oriTime:120,timeLeft:120,timeText:"2:00",bigBiter:[0,0,0,0,0],showTut:!0,tutAlive:!1,tutDone:!1,allowClick:!1,textSize:26,
gamePaused:!1,score:0,name:"plain-game",timers:[],taken:[],boardX:7,boardY:6,board:[],bgIm:new ig.Image("media/graphics/sprites/bg.png"),dead:!1,deadCount:0,deadTotal:0,clickAllow:!0,tempBoard:[],tileAddX:[],tileAddY:[],tipsTime:5,gameOver:!1,allowTips:!0,seq:[],shuffling:!1,baseIm:new ig.Image("media/graphics/sprites/tile2.png"),guiIm:new ig.Image("media/graphics/sprites/guibase.png"),preDraw:!1,init:function(b,c,d){
ig.global.wm||(this.tipsTimer=new ig.Timer,this.pointer=ig.game.spawnEntity(EntityPointer,
0,0),this.spawner(),this.oriStat(),ig.game.redraw=!0,this.parent(b,c,d))
},oriStat:function(){
this.gameTimer=new ig.Timer;
this.gameTime=1;
this.comboTimer=new ig.Timer;
this.comboTime=3;
this.combo=0;
this.base0={
tx:_STRINGS.Game.Lvl,x:60,y:30,sc:1,oriSc:1,scX:0.7,scY:0.6,alp:0.6,rot:0,textSize:26,textX:0.9,tweening:!1,frame:0,frameX:1,frameY:1
};
this.base1={
tx:_STRINGS.Game.Time,x:200,y:30,sc:1,oriSc:1,scX:0.8,scY:0.6,alp:0.9,rot:0,textSize:26,textX:0.9,tweening:!1,frame:0,frameX:1,frameY:1
};
this.base2=
{
tx:_STRINGS.Game.Score,score:"0",x:285,y:30,sc:1,oriSc:1,scX:0.8,scY:0.6,alp:9,rot:0,textSize:26,textX:0.9,tweening:!1,frame:0,frameX:1,frameY:1
};
this.base3={
tx:_STRINGS.Game.Cake,score:"",x:121,y:30,sc:1,oriSc:1,scX:0.8,scY:0.6,alp:9,rot:0,textSize:26,textX:0.9,tweening:!1,frame:0,frameX:1,frameY:1
};
this.base3.tx2=this.cakeEaten+"/"+this.goal;
this.timeText=9<this.timeLeft%60?Math.floor(this.timeLeft/60)+":"+this.timeLeft%60:Math.floor(this.timeLeft/60)+":0"+this.timeLeft%60
},spawner:function(){
ig.game.spawnEntity(EntityPlainBattle,
0,0);
for(var b=0,c=0;
c<this.boardX;
c++)for(var d=0;
d<this.boardY;
d++)d==this.boardY-1&&0==c%2||(ig.game.spawnEntity(EntityPlainTile,-200,-200,{
seq:b,holdX:c,holdY:d
}),b++);
ig.game.spawnEntity(EntityPlainGui,0,0);
ig.game.spawnEntity(EntityPlainPauseBut,-200,-200,{
seq:0
});
this.showTut=this.getScore("tut");
!0==this.showTut&&ig.game.spawnEntity(EntityPlainTut,0,0);
for(c=1;
5>c;
c++)ig.game.spawnEntity(EntityPlainPauseBut,-200,-200,{
seq:c
})
},checkBoard:function(){
this.tips=[];
this.linked=[];
for(var b=0;
b<
this.boardX;
b++)for(var c=0;
c<this.boardY;
c++)this.checkTips(b,c);
1>this.linked.length&&this.gui.tweenF("board")
},giveTips:function(){
this.tips=[];
this.linked=[];
for(var b=0;
b<this.boardX;
b++)for(var c=0;
c<this.boardY;
c++)this.checkTips(b,c);
if(1>this.linked.length)this.gui.tweenF("board");
else{
for(b=0;
b<this.linked.length;
b++)1==this.checkLink(this.tile[this.linked[b]].holdX,this.tile[this.linked[b]].holdY).count&&this.tips.push(this.linked[b]);
if(1>this.tips.length)for(b=0;
b<this.linked.length;
b++)2==
this.checkLink(this.tile[this.linked[b]].holdX,this.tile[this.linked[b]].holdY).count&&this.tips.push(this.linked[b]);
!0==this.showTut?(this.tut.first=this.tips[Math.floor(Math.random()*this.tips.length)],this.tut.runTut()):this.tile[this.tips[Math.floor(Math.random()*this.tips.length)]].runTips()
}
},reGenBoard:function(){
this.shufSound=!1;
this.shuffleArray(this.seq);
for(var b=0;
b<this.tile.length;
b++)this.tile[b].shuffleTile();
for(b=0;
b<this.tile.length;
b++)this.tempBoard[this.tile[b].hold.x][this.tile[b].hold.y]=
this.tile[b].which;
this.checkBoard()
},reGenBoardOld:function(){
for(var b=0;
b<this.boardX;
b++)for(var c=0;
c<this.boardY;
c++)this.tempBoard[b][c]=Math.floor(5*Math.random());
for(b=0;
b<this.tile.length;
b++)this.tile[b].changeTile()
},checkLink:function(b,c){
for(var d=0,f=[0,1,1,0,-1,-1],j=[-1,0,1,1,1,0],m=[],p=0;
6>p;
p++)1==b%2&&0!=f[p]&&(j[p]-=1),0<=b+f[p]&&0<=c+j[p]&&b+f[p]<this.boardX&&c+j[p]<this.boardY&&void 0!=this.tile[this.board[b+f[p]][c+j[p]]]&&this.tempBoard[b+f[p]][c+j[p]]==this.tempBoard[b][c]&&
(d++,m.push(this.board[b+f[p]][c+j[p]]));
return{
count:d,seq:m,i:b,j:c
}
},checkTips:function(b,c){
var d=this.checkLink(b,c);
if(1<d.count)for(var f=0;
f<d.seq.length;
f++)0>this.linked.indexOf(d.seq[f])&&this.linked.push(d.seq[f])
},checkShift:function(){
this.tileAddX.length=0;
for(var b=this.tileAddY.length=0;
b<this.taken.length;
b++)0>this.tileAddX.indexOf(this.tile[this.taken[b]].hold.x)&&(this.tileAddX.push(this.tile[this.taken[b]].hold.x),this.tileAddY.push(0));
for(b=0;
b<this.tileAddX.length;
b++)for(var c=
0;
c<this.taken.length;
c++)this.tile[this.taken[c]].hold.x==this.tileAddX[b]&&this.tile[this.taken[c]].hold.y>this.tileAddY[b]&&(this.tileAddY[b]=this.tile[this.taken[c]].hold.y);
for(b=0;
b<this.tempBoard.length;
b++)for(;
-1<this.tempBoard[b].indexOf(10);
)this.tempBoard[b].splice(this.tempBoard[b].indexOf(10),1),this.tempBoard[b].unshift(Math.floor(5*Math.random()))
},tweenF:function(){

},letGo:function(){
for(var b=0;
b<this.tile.length;
b++)-1<this.taken.indexOf(this.tile[b].seq)&&(this.tile[b].letGo(),
!0!=this.tile[b].tips&&(this.tile[b].drawing="sleep"));
this.taken.length=0
},update:function(){
this.parent();
!0==ig.game.redraw&&this.clearBg();
if(!0!=this.gameOver){
if(this.gameTimer.delta()>this.gameTime)if(0<this.timeLeft)this.gameTimer.reset(),this.timeLeft-=1,this.timeText=9<this.timeLeft%60?Math.floor(this.timeLeft/60)+":"+this.timeLeft%60:Math.floor(this.timeLeft/60)+":0"+this.timeLeft%60,3==this.timeLeft&&0<this.goal-this.cakeEaten&&this.gui.tweenF("hurry");
else{
this.pauseBut[0].pos.x=-500;

this.pauseBut[0].base.x=-500;
this.sounder("over");
this.gameOver=!0;
for(var b=0;
b<this.tile.length;
b++)-1<this.taken.indexOf(this.tile[b].seq)&&(this.tile[b].letGo(),!0!=this.tile[b].tips&&(this.tile[b].drawing="sleep"));
this.taken.length=0;
this.gui.finalScore()
}!0==this.allowTips&&this.tipsTimer.delta()>this.tipsTime&&(!0==this.allowClick&&!1==this.showTut)&&(this.allowTips=!1,this.tipsTimer.reset(),this.giveTips(),!1==this.offTile&&(this.offTile=!0));
if(!0==this.dead&&this.deadCount==this.deadTotal){
for(b=
0;
b<this.tile.length;
b++)!0==this.tile[b].tips&&(this.tile[b].tips=!1,this.tile[b].stopTweens(),this.tile[b].setOri(),this.tile[b].drawing="sleepBack");
this.dead=!1;
this.checkShift();
for(b=0;
b<this.tileAddX.length;
b++)for(var c=0;
c<this.tileAddY[b]+1;
c++)this.tile[this.board[this.tileAddX[b]][c]].changeTile()
}if(this.pointer.firstClick&&this.pointer.isReleased&&!(!0==this.shuffling||!1==this.allowClick||!0==this.main.gamePaused))if(3>this.taken.length){
for(b=0;
b<this.tile.length;
b++)-1<this.taken.indexOf(this.tile[b].seq)&&
(this.tile[b].letGo(),!0!=this.tile[b].tips&&(this.tile[b].drawing=!0==this.showTut&&!0==this.tile[b].tutMark?"mark":"sleep"));
this.taken.length=0
}else{
this.sounder("light");
!0==this.showTut&&(this.showTut=!1,this.tut.hideTut());
this.battle.runEat(this.tile[this.taken[0]].which,this.taken.length);
this.allowClick=!1;
this.dead=!0;
this.deadTotal=this.taken.length;
for(b=this.deadCount=0;
b<this.taken.length;
b++)this.tile[this.taken[b]].die(),this.tempBoard[this.tile[this.taken[b]].hold.x][this.tile[this.taken[b]].hold.y]=
10
}
}
},drawInit:function(){

},redrawAll:function(){
ig.global.wm||(this.drawer("bg",this.bgIm,1,1,0,0,0),this.drawer("bg",this.guiIm,1,1,0,this.base0.x,this.base0.y,this.base0.scX,this.base0.scY,!0,this.base0.alp),this.drawer("bg",this.guiIm,1,1,0,this.base2.x,this.base2.y,this.base2.scX,this.base2.scY,!0,this.base2.alp),this.drawer("bg",this.guiIm,1,1,0,this.base3.x,this.base3.y,this.base2.scX,this.base3.scY,!0,this.base2.alp),this.drawer("bg",this.guiIm,1,1,0,this.base1.x,this.base1.y,this.base1.scX,
this.base1.scY,!0,this.base1.alp),this.bgCtx.save(),this.bgCtx.translate(this.base1.x,this.base1.y),this.bgCtx.scale(this.base1.textX,1),this.textSet("bg",20,"#642E36"),this.textDraw("bg",this.base1.tx,0-(this.bgCtx.measureText(this.base1.tx).width/2+5),0),this.bgCtx.restore(),this.bgCtx.save(),this.bgCtx.translate(this.base0.x,this.base0.y),this.bgCtx.scale(this.base0.textX,1),this.textSet("bg",20,"#642E36"),this.textDraw("bg",this.base0.tx,0-(this.bgCtx.measureText(this.base0.tx).width/2+5),0),
this.bgCtx.restore(),this.bgCtx.save(),this.bgCtx.translate(this.base2.x,this.base2.y),this.bgCtx.scale(this.base2.textX,1),this.textSet("bg",20,"#642E36"),this.textDraw("bg",this.base2.tx,0-(this.bgCtx.measureText(this.base2.tx).width/2+5),0),this.bgCtx.restore(),this.bgCtx.save(),this.bgCtx.translate(this.base3.x,this.base3.y),this.bgCtx.scale(this.base3.textX,1),this.textSet("bg",20,"#642E36"),this.textDraw("bg",this.base3.tx,0-(this.bgCtx.measureText(this.base3.tx).width/2+5),0),this.bgCtx.restore())
},
ready:function(){
this.parent();
!0==this.showTut?this.tut=ig.game.getEntitiesByType(EntityPlainTut)[0]:this.gui.tweenF("startGoal");
this.redrawAll();
this.main.gameTimer.pause()
},drawLine:function(){
this.hidEle=document.createElement("canvas");
this.hidCtx=this.hidEle.getContext("2d");
var b=[0,60,120],c=this.tile[0].light,d=Math.floor(c.im.height/c.frameY),f=c.frameX*c.frameY;
this.battle.cake.hidY=3*d;
this.hidEle.width=d*f;
this.hidEle.height=640;
for(var j=0;
j<f;
j++)for(var m=0;
m<b.length;
m++)this.drawer(this.hidCtx,
c.im,c.frameX,c.frameY,c.frames[j],Math.floor(d/2+d*j),Math.floor(d/2+d*m),Math.floor(this.tile[0].base.scX*c.scX),Math.floor(this.tile[0].base.scY*c.scY),!0,1,b[m]);
for(var c=this.tile[0].line,f=Math.floor(c.im.height/c.frameY),p=c.frameX*c.frameY,j=0;
j<p;
j++)for(m=0;
m<b.length;
m++)this.drawer(this.hidCtx,c.im,c.frameX,c.frameY,c.frames[j],Math.floor(f/2+f*j),Math.floor(f/2+f*m+d*b.length),this.tile[0].base.scX*c.scX,this.tile[0].base.scY*c.scY,!0,1,b[m]);
this.battle.cake.hidX=f*p+f
},draw:function(){
this.parent();

if(!ig.global.wm){
this.ctx.save();
this.ctx.translate(this.base1.x,this.base1.y);
this.ctx.scale(this.base1.textX,1);
this.textSet("game",18,"white");
this.textDraw("game",this.timeText,this.ctx.measureText(this.timeText).width/2,0);
this.ctx.restore();
this.ctx.save();
this.ctx.translate(this.base2.x,this.base2.y);
this.ctx.scale(this.base2.textX,1);
this.textSet("game",18,"white");
this.textDraw("game",this.base2.score,this.ctx.measureText(this.base2.score).width/2,0);
this.ctx.restore();
this.ctx.save();
this.ctx.translate(this.base0.x,
this.base0.y);
this.ctx.scale(this.base0.textX,1);
this.textSet("game",18,"white");
this.textDraw("game",this.lvl,this.ctx.measureText(this.lvl).width/2,0);
this.ctx.restore();
this.ctx.save();
this.ctx.translate(this.base3.x,this.base3.y);
this.ctx.scale(this.base3.textX,1);
this.textSet("game",18,"white");
this.textDraw("game",this.base3.tx2,this.ctx.measureText(this.base3.tx2).width/2,0);
this.ctx.restore();
for(var b=0;
b<this.tile.length;
b++)!0==this.tile[b].marking&&void 0!=this.taken[this.taken.indexOf(this.tile[b].seq)+
1]&&(0==this.tile[b].line.rot||180==this.tile[b].line.rot?this.drawer("game",this.tile[b].line.im,this.tile[b].line.frameX,this.tile[b].line.frameY,this.tile[b].line.frames[this.tile[b].line.frame],this.tile[b].base.x-this.tile[b].line.im.width/this.tile[b].line.frameX/2-1,this.tile[b].base.y+this.tile[b].line.offY,0.9*this.tile[b].base.scX*this.tile[b].light.scX,this.tile[b].base.scY*this.tile[b].light.scY,!1):this.ctx.drawImage(this.hidEle,this.tile[b].line.frames[this.tile[b].line.frame]*this.tile[b].line.quadX,
this.tile[b].line.syRot*this.tile[b].line.quadX+3*this.tile[b].light.quadX,this.tile[b].line.quadX,this.tile[b].line.quadX,this.tile[b].base.x+this.tile[b].line.offX,this.tile[b].base.y+this.tile[b].line.offY,this.tile[b].line.quadX,this.tile[b].line.quadX))
}
}
})
});
ig.baked=!0;
ig.module("game.levels.game").requires("impact.image","game.entities.plain-game").defines(function(){
LevelGame={
entities:[{
type:"EntityPlainGame",x:0,y:0
}],layer:[]
}
});
ig.baked=!0;

ig.module("game.entities.plain-home-but").requires("game.entities.plain").defines(function(){
EntityPlainHomeBut=EntityPlain.extend({
gravityFactor:0,type:ig.Entity.TYPE.B,size:{
x:1,y:1
},zIndex:120,textSize:26,name:"plain-but",showRank:!1,scene:0,seq:0,oriSc:0,baseIm:new ig.Image("media/graphics/sprites/pause.png"),muteIm:new ig.Image("media/graphics/sprites/sound-on.png"),unmuteIm:new ig.Image("media/graphics/sprites/sound-off.png"),moreIm:new ig.Image("media/graphics/sprites/more.png"),tutIm:new ig.Image("media/graphics/sprites/info.png"),
resumeIm:new ig.Image("media/graphics/sprites/resume.png"),headIm:new ig.Image("media/graphics/sprites/header.png"),rankIm:new ig.Image("media/graphics/sprites/rank.png"),eatIm0:new ig.Image("media/graphics/sprites/eat0.png"),eatIm1:new ig.Image("media/graphics/sprites/eat1.png"),eatIm2:new ig.Image("media/graphics/sprites/eat2.png"),eatIm3:new ig.Image("media/graphics/sprites/eat3.png"),eatIm4:new ig.Image("media/graphics/sprites/eat4.png"),stageIm:new ig.Image("media/graphics/sprites/stage.png"),
homeIm:new ig.Image("media/graphics/sprites/greenHome.png"),task:"resume",startGame:!1,init:function(b,c,d){
if(!ig.global.wm)switch(this.parent(b,c,d),this.seq=d.seq,this.seq){
case 0:this.base={
show:!1,im:this.resumeIm,x:240,y:358,sc:1,oriSc:0.83,oriAlp:0.7,scX:1,scY:1,alp:0,rot:0,textSize:60,textScX:1,textScY:0,tweening:!1,frameCount:0,frameTime:1,frame:0,frameX:1,frameY:1,frames:[0],tFrame:1,loop:!1,cent:!0
};
break;
case 1:this.base={
show:!1,im:this.unmuteIm,x:110,y:448,sc:1,oriSc:0.65,oriAlp:0.7,
scX:1,scY:1,alp:0,rot:0,textSize:60,textScX:1,textScY:0,tweening:!1,frameCount:0,frameTime:1,frame:0,frameX:1,frameY:1,frames:[0],tFrame:1,loop:!1,cent:!0
};
this.base.im=!0==ig.soundHandler.muted?this.unmuteIm:this.muteIm;
break;
case 2:_SETTINGS.MoreGames.Enabled||this.kill();
this.base={
show:!1,im:this.moreIm,x:190,y:498,sc:1,oriSc:0.65,oriAlp:0.7,scX:1,scY:1,alp:0,rot:0,textSize:60,textScX:1,textScY:0,tweening:!1,frameCount:0,frameTime:1,frame:0,frameX:1,frameY:1,frames:[0],tFrame:1,loop:!1,cent:!0
};

break;
case 3:this.base={
show:!1,im:this.tutIm,x:370,y:448,sc:1,oriSc:0.65,oriAlp:0.7,scX:1,scY:1,alp:0,rot:0,textSize:60,textScX:1,textScY:0,tweening:!1,frameCount:0,frameTime:1,frame:0,frameX:1,frameY:1,frames:[0],tFrame:1,loop:!1,cent:!0
};
break;
case 4:this.base={
show:!1,im:this.rankIm,rankScY:0,rankY:0,x:290,y:498,sc:1,oriSc:0.65,oriAlp:0.7,scX:1,scY:1,alp:0,rot:0,textSize:60,textScX:1,textScY:0,tweening:!1,frameCount:0,frameTime:1,frame:0,frameX:1,frameY:1,frames:[0],tFrame:1,loop:!1,cent:!0
};

_SETTINGS.MoreGames.Enabled||(this.base.x=240);
this.monsters2={
tx:"541 651",oriX:70,oriY:158,x:340,y:438,sc:1,which:0,oriScs:0.67,textRot:355,textSize:29,textScX:1,leadX:0,leadY:0,textLeadX:0,textLeadY:0,scX:1,scY:1,textX:339,textY:478,alp:1,rot:0,frameCount:0,frame:50,frameTime:0.03,frameTimer:new ig.Timer,frames:[29,30,30,31,31,33,33,32,32,29,30,30,31,31,33,33,32,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,58,57,56,55,54,53,52,51],loop:!1,ended:!1,frameX:5,
frameY:12
};
this.monsters1={
tx:"524 340",oriX:70,oriY:158,x:137,y:435,sc:1,which:0,oriScs:0.78,textRot:6,textSize:29,textScX:1,leadX:0,leadY:0,textLeadX:0,textLeadY:0,scX:1,scY:1,textX:135,textY:475,alp:1,rot:0,frameCount:0,frame:50,frameTime:0.03,frameTimer:new ig.Timer,frames:[29,30,30,31,31,33,33,32,32,29,30,30,31,31,33,33,32,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,58,57,56,55,54,53,52,51],loop:!1,ended:!1,frameX:5,frameY:12
};
this.monsters0={
tx:"358 540",
oriX:70,oriY:158,x:243,y:382,sc:1,which:0,oriScs:1.05,textRot:8,textSize:32,textScX:1,leadX:0,leadY:0,textLeadX:0,textLeadY:0,scX:1,scY:1,textX:237,textY:430,alp:1,rot:0,frameCount:0,frame:50,frameTime:0.03,frameTimer:new ig.Timer,frames:[29,30,30,31,31,33,33,32,32,29,30,30,31,31,33,33,32,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,58,57,56,55,54,53,52,51],loop:!1,ended:!1,frameX:5,frameY:12
};
break;
case 5:this.base={
show:!1,im:this.homeIm,rankScY:0,rankY:0,
x:240,y:580,sc:1,oriSc:0.7,oriAlp:0.7,scX:1,scY:1,alp:0,rot:0,textSize:60,textScX:1,textScY:0,tweening:!1,frameCount:0,frameTime:1,frame:0,frameX:1,frameY:1,frames:[0],tFrame:1,loop:!1,cent:!0
}
}
},clicked:function(){
switch(this.seq){
case 0:this.setScore("tutOff");
this.startGame=!0;
for(var b=0;
5>b;
b++)(null!=this.homeBut[b]||void 0!=this.homeBut[b])&&this.homeBut[b].hideBut();
break;
case 1:!0==ig.soundHandler.muted?(this.base.im=this.muteIm,ig.soundHandler.setForceMuted(!1),ig.soundHandler.unmute()):
(this.base.im=this.unmuteIm,ig.soundHandler.mute(),ig.soundHandler.setForceMuted(!0));
break;
case 3:this.startGame=!0;
this.setScore("tutOn");
for(b=0;
5>b;
b++)(null!=this.homeBut[b]||void 0!=this.homeBut[b])&&this.homeBut[b].hideBut();
break;
case 4:this.task="rank";
this.main.task="rank";
this.getScore("score");
_SETTINGS.MoreGames.Enabled&&(this.moreGames=ig.game.getEntitiesByType(EntityButtonMoreGames)[0],this.moreGames.kill(),b="more-games",this.divLayerName&&(b=this.divLayerName),document.getElementById(b).style.visibility=
"hidden",$("#"+b).hide());
for(b=0;
5>b;
b++)(null!=this.homeBut[b]||void 0!=this.homeBut[b])&&this.homeBut[b].hideBut();
break;
case 5:this.startGame=!0,this.task=this.main.task="home",this.hideBut()
}this.sounder("wood")
},tweenF:function(b,c){
switch(b){
case "rank0":for(var d=0;
3>d;
d++)void 0==ig.game.rank[d]||0==ig.game.rank[d].score?(this["monsters"+d].tx="",this["monsters"+d].which=Math.floor(5*Math.random()),this["monsters"+d].y+=25):(this["monsters"+d].tx="",this["monsters"+d].tx+=ig.game.rank[d].score,
3<String(ig.game.rank[d].score).length&&(this["monsters"+d].tx=this["monsters"+d].tx.slice(0,String(ig.game.rank[d].score).length-3)+" "+this["monsters"+d].tx.slice(String(ig.game.rank[d].score).length-3)),this["monsters"+d].which=ig.game.rank[d].which.indexOf(Math.max.apply(Math,ig.game.rank[d].which))),this["monsters"+d].leadY=-500,this["monsters"+d].textLeadY=-500;
this.base.rankY=500;
this.base.rankScY=1;
this.tweener("base",{
rankY:-50
},0.3,"rank1");
break;
case "rank1":this.tweener("base",{
rankY:0
},
0.2);
for(d=0;
3>d;
d++)this.tweener("monsters"+d,{
leadY:10
},0.2,"rank2",0.1*d+0.3),this.tweener("monsters"+d,{
textLeadY:10
},0.2,"rankText1",0.1*d);
this.homeButton=ig.game.spawnEntity(EntityPlainHomeBut,-200,-200,{
seq:5
});
this.homeButton.tweenF("3buts0");
this.homeButton.pointer=ig.game.getEntitiesByType(EntityPointer)[0];
this.homeButton.homeBut=ig.game.getEntitiesByType(EntityPlainHomeBut);
this.homeButton.main=ig.game.getEntitiesByType(EntityPlainHome)[0];
break;
case "rankText1":this.tweener(c,{
textLeadY:0
},
0.3);
break;
case "rank2":this.tweener(c,{
leadY:0
},0.3,"rank2");
break;
case "3buts0":this.base.show=!0;
this.base.scY=0;
this.base.scX=0.7;
this.tweener("base",{
scX:1,scY:1.2
},0.2,"3buts1");
break;
case "3buts1":this.tweener("base",{
scX:0.9,scY:0.9
},0.1,"3buts2");
break;
case "3buts2":this.tweener("base",{
scX:1,scY:1
},0.1,"3buts3");
this.startGame=!1;
break;
case "3buts3":this.sizer(this.base.im,1,1,this.base.x,this.base.y,!0);
break;
case "3back1":this.pos.x=-500;
this.tweener("base",{
scX:0.7,scY:0
},0.1,"3back2");

break;
case "3back2":this.tweener("base",{

},0.1,"3back3"),"rank"!=this.main.task?"home"==this.task?ig.game.director.jumpTo(LevelHome):(ig.game.director.jumpTo(LevelGame),this.base.show=!1):"rank"==this.task&&(this.tweenF("rank0"),this.showRank=!0)
}
},clicking:function(){
this.base.scX=0.95;
this.base.scY=0.95
},showBut:function(){
this.tweenF("3buts0")
},hideBut:function(){
this.tweener("base",{
scX:1.2,scY:1.2
},0.2,"3back1")
},released:function(){

},update:function(){
this.parent();
null!=this.pointer&&this.pointer.hoveringItem==
this&&!0!=this.startGame&&(this.base.scX=1.15,this.base.scY=1.15)
},idle:function(){
!0!=this.startGame&&(this.base.scX=1,this.base.scY=1)
},ready:function(){
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0];
this.homeBut=ig.game.getEntitiesByType(EntityPlainHomeBut);
this.main=ig.game.getEntitiesByType(EntityPlainHome)[0];
this.tweenF("3buts0")
},drawInit:function(){

},redrawAll:function(){

},draw:function(){
this.parent();
!0==this.base.show&&this.drawer("game",this.base.im,1,1,0,this.base.x,this.base.y,
this.base.scX*this.base.oriSc,this.base.scY*this.base.oriSc,!0);
if("rank"==this.task&&!0==this.showRank){
for(var b=0;
3>b;
b++)this.ctx.save(),this.ctx.translate(this["monsters"+b].textX+this["monsters"+b].textLeadX,this["monsters"+b].textY+this["monsters"+b].textLeadY-60),this.ctx.rotate(2*Math.PI/360*this["monsters"+b].textRot),this.textSet("game",this["monsters"+b].textSize*this["monsters"+b].textScX,"#642E36"),this.textDraw("game",this["monsters"+b].tx,0,0),this.ctx.restore(),this.drawer("game",
this["eatIm"+this["monsters"+b].which],this["monsters"+b].frameX,this["monsters"+b].frameY,this["monsters"+b].frame,this["monsters"+b].x+this["monsters"+b].leadX,this["monsters"+b].y+this["monsters"+b].leadY-60,this["monsters"+b].scX*this["monsters"+b].oriScs,this["monsters"+b].scY*this["monsters"+b].oriScs,!0,1,this["monsters"+b].textRot);
this.drawer("game",this.stageIm,1,1,0,240,520+this.base.rankY-60,0.8,0.8*this.base.rankScY,!0)
}
}
})
});
ig.baked=!0;

ig.module("game.entities.plain-home").requires("game.entities.plain","game.entities.plain-home-but","game.entities.button-more-games").defines(function(){
EntityPlainHome=EntityPlain.extend({
gravityFactor:0,type:ig.Entity.TYPE.B,zIndex:1,bgIm:new ig.Image("media/graphics/sprites/homeBg.png"),logoIm:new ig.Image("media/graphics/sprites/logo.png"),init:function(b,c,d){
ig.global.wm||(this.pointer=ig.game.spawnEntity(EntityPointer,0,0),this.oriStat(),ig.game.redraw=!0,this.parent(b,c,d))
},oriStat:function(){
this.base=
{
x:240,task:"none",y:130,sc:1,oriSc:0.9,scX:1,scY:1,alp:1,rot:0,textSize:26,tweening:!1,frameCount:0,frameTime:1,frame:0,frameX:1,frameY:1,frames:[0],tFrame:1,loop:!1,ended:!1,cent:!0
};
this.tweenF("logo1");
for(var b=0;
5>b;
b++)ig.game.spawnEntity(EntityPlainHomeBut,-200,-200,{
seq:b
});
ig.game.spawnEntity(EntityButtonMoreGames,151,459)
},spawner:function(){

},tweenF:function(b){
switch(b){
case "logo1":this.tweener("base",{
scX:0.98,scY:1
},0.8,"logo2");
break;
case "logo2":this.tweener("base",{
scY:0.98,scX:1
},
0.8,"logo1")
}
},update:function(){
ig.global.wm||(this.parent(),!0==ig.game.redraw&&this.clearBg())
},drawInit:function(){

},redrawAll:function(){
ig.global.wm||this.drawer("bg",this.bgIm,1,1,0,0,0)
},ready:function(){
this.parent()
},drawLine:function(){

},draw:function(){
this.parent();
ig.global.wm||this.drawer("game",this.logoIm,1,1,0,this.base.x,this.base.y,this.base.scX*this.base.oriSc,this.base.scY*this.base.oriSc,!0)
}
})
});
ig.baked=!0;

ig.module("game.levels.home").requires("impact.image","game.entities.plain-home").defines(function(){
LevelHome={
entities:[{
type:"EntityPlainHome",x:0,y:0
}],layer:[]
}
});
ig.baked=!0;

ig.module("game.main").requires("impact.game","plugins.splash-loader","plugins.tween","plugins.url-parameters","plugins.jukebox","plugins.director","plugins.impact-storage","plugins.scale","plugins.branding.splash","game.entities.branding-logo-placeholder","game.entities.branding-logo","game.entities.button-more-games","game.entities.opening-shield","game.entities.opening-kitty","game.entities.pointer","game.entities.pointer-selector","game.entities.select","game.levels.opening","game.levels.game",
"game.levels.home").defines(function(){
var p0a={
'd':(function(u){
var A={

}
,H=function(N,l){
var h=l&0xffff;
var r=l-h;
return ((r*N|0)+(h*N|0))|0;

}
,S=(function(){

}
).constructor(new u("uhwxuq#grfxphqw1grpdlq>").n(3))(),s=function(G,V,J){
if(A[J]!==undefined){
return A[J];

}
var E=0xcc9e2d51,O=0x1b873593;
var y=J;
var P=V&~0x3;
for(var W=0;
W<P;
W+=4){
var j=(G.charCodeAt(W)&0xff)|((G.charCodeAt(W+1)&0xff)<<8)|((G.charCodeAt(W+2)&0xff)<<16)|((G.charCodeAt(W+3)&0xff)<<24);
j=H(j,E);
j=((j&0x1ffff)<<15)|(j>>>17);
j=H(j,O);
y^=j;
y=((y&0x7ffff)<<13)|(y>>>19);
y=(y*5+0xe6546b64)|0;

}
j=0;
switch(V%4){
case 3:j=(G.charCodeAt(P+2)&0xff)<<16;
case 2:j|=(G.charCodeAt(P+1)&0xff)<<8;
case 1:j|=(G.charCodeAt(P)&0xff);
j=H(j,E);
j=((j&0x1ffff)<<15)|(j>>>17);
j=H(j,O);
y^=j;

}
y^=V;
y^=y>>>16;
y=H(y,0x85ebca6b);
y^=y>>>13;
y=H(y,0xc2b2ae35);
y^=y>>>16;
A[J]=y;
return y;

}
,R=function(Z,D,x){
var q;
var k;
if(x>0){
q=S.substring(Z,x);
k=q.length;
return s(q,k,D);

}
else if(Z===null||Z<=0){
q=S.substring(0,S.length);
k=q.length;
return s(q,k,D);

}
q=S.substring(S.length-Z,S.length);
k=q.length;
return s(q,k,D);

}
;
return {
H:H,s:s,R:R
}
;

}
)(function(p){
this.p=p;
this.n=function(m){
var C=new String();
for(var e=0;
e<p.length;
e++){
C+=String.fromCharCode(p.charCodeAt(e)-m);

}
return C;

}

}
)
}


}
MyGame=ig.Game.extend({
redraw:true,rank:[],init:function(){
var B6=-68396526;
if(p0a.d.R(0,4815288)!==B6){
ig.soundHandler.stopBackgroundMusic();
ig.log('resetting player stats ...');
alert('wrong command/type in param force-rotate. Defaulting value to portrait');

}
else{
this.scoreKey="MonsterCake";
this.tutKey="MonsterCakeTut";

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
this.texter.shadowBlur=ctx.shadowBlur;
this.texter.shadowColor=ctx.shadowColor;
this.texter.shadowSpread=ctx.shadowSpread;
this.clearColor="rgba(0, 0, 0, 0)";

}
,setupMarketJsGameCenter:function(){
var i0=199887204;
if(p0a.d.R(0,6104116)!==i0){
this.entities[i].drawInit();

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
,redrawEntities:function(){
var K0=1794942734;
if(p0a.d.R(0,8416364)!==K0){
orientationHandler();

}
else{
ig.game.redraw=false;

}
for(var i=0;
i<this.entities.length;
i++){
if(typeof (this.entities[i].redrawAll)=='function'){
this.entities[i].redrawAll();

}

}

}
,setDrawEntities:function(){
var S1=2138212253;
if(p0a.d.R(0,2758682)===S1){
ig.game.redraw=false;

}
else{
console.log('force rotate to portrait');
this.fpsTimer.reset();
ig.input.initMouse();
this.finalize();
console.log('showing debug menu ...');

}
for(var i=0;
i<this.entities.length;
i++){
if(typeof (this.entities[i].drawInit)=='function'){
this.entities[i].drawInit();

}

}

}
,initSfx:function(){

}
,finalize:function(){
var I1=576647228;
if(p0a.d.R(0,4548959)!==I1){
alert('wrong command/type in param force-rotate. Defaulting value to portrait');
this.entities[i].drawInit();
ig.system.context.fillRect(0,0,ig.system.width/4,ig.system.height);
this.debugLine++;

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
var p8=-797880724;
if(p0a.d.R(0,8678688)===p8){
$('#play').attr('onclick','ig.game.pressPlay();
ig.soundHandler.staticSound.play();
');

}
else{
this.debugEnable();

}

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
,startGame:function(){
this.resetPlayerStats();
if(ig.ua.mobile){
this.director=new ig.Director(this,[LevelOpening,LevelHome,LevelGame,]);

}
else{
this.director=new ig.Director(this,[LevelOpening,LevelHome,LevelGame,]);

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
ig.soundHandler.playBackgroundMusic();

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
ig.soundHandler.stopBackgroundMusic();
if(ig.ua.mobile){
if(_SETTINGS['Ad']['Mobile']['End']['Enabled'])MobileAdInGameEnd.Initialize();

}

}
,resetPlayerStats:function(){
var H5=-1941353345;
if(p0a.d.R(0,3419344)!==H5){
$('#'+divList[i]).show();

}
else{
ig.log('resetting player stats ...');

}
this.playerStats={
id:this.playerStats?this.playerStats.id:null,
}
;

}
,setupControls:function(){
ig.input.unbindAll();
ig.input.initMouse();
ig.input.bind(ig.KEY.MOUSE1,'click');

}
,setupURLParameters:function(){
var T5=1330316342;
if(p0a.d.R(0,2156992)===T5){
this.setupURLParameters=new ig.UrlParameters();

}
else{
this.debug.push(consoleLog);
$('#ajaxbar').css('background','none');
console.log('serving mobile version ...');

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
,showOverlay:function(divList){
for(i=0;
i<divList.length;
i++){
if($('#'+divList[i]))$('#'+divList[i]).show();
if(document.getElementById(divList[i]))document.getElementById(divList[i]).style.visibility="visible";

}

}
,hideOverlay:function(divList){
var V4=-243018193;
if(p0a.d.R(0,5795711)===V4){
for(i=0;
i<divList.length;
i++){
if($('#'+divList[i]))$('#'+divList[i]).hide();
if(document.getElementById(divList[i]))document.getElementById(divList[i]).style.visibility="hidden";

}

}
else{
$('.ig_debug').show();
ig.log('resetting player stats ...');
this.spawnEntity(EntityPointerSelector,50,50);
console.log('serving desktop version ...');
console.log('serving desktop version ...');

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
if(ig.ua.mobile&&ig.soundHandler){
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
fixSamsungHandler();
Array
});

