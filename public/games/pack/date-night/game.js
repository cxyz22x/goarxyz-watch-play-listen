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
SelectPlayer:"Select Player",Win:"You win!",Lose:"You lose!",Score:"Score",Time:"Time",Welcome:["Hey girl!  Whatcha' doing?",
"Here's my favourite girl!","I've gotta work harder today!","Did you see that show last night?!"],Playing:"Here we go!",Encourage:["You are doing well!","Awesome!","Great!"],Combos:" Combos!",EndGame:["You did well!","Can we go shopping now?"],Tutorial:{
Welcome:["Welcome!  Let me show","you around!"],Shop:["Click here to go shopping!"],Inventory:["Click here to check ","your wardrobe!"],Date:["Click here to go dating!"],Game:["Click here to start game,","earn money, style and","beauty points!"],HowTo:[["Drag the gems accross",
"the board and try to","make combo of 3!"]]
},Date:["Love the weather!",["This is my favourite ","movie!"],["Wow!  This is such","a fancy diner!"]]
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
function d(b,l,y){
if(y===c&&1===b.nodeType)if(y="data-"+l.replace(sc,"-$1").toLowerCase(),y=b.getAttribute(y),"string"==typeof y){
try{
y="true"===y?!0:"false"===y?!1:"null"===y?null:+y+""===y?+y:tc.test(y)?f.parseJSON(y):y
}catch(d){

}f.data(b,l,y)
}else y=c;
return y
}function e(b){
for(var l in b)if(!("data"===l&&f.isEmptyObject(b[l]))&&"toJSON"!==l)return!1;
return!0
}function g(){
return!1
}function j(){
return!0
}function p(b){
return!b||!b.parentNode||11===b.parentNode.nodeType
}function v(b,
l){
do b=b[l];
while(b&&1!==b.nodeType);
return b
}function q(b,l,c){
l=l||0;
if(f.isFunction(l))return f.grep(b,function(b,t){
return!!l.call(b,t,b)===c
});
if(l.nodeType)return f.grep(b,function(b){
return b===l===c
});
if("string"==typeof l){
var d=f.grep(b,function(b){
return 1===b.nodeType
});
if(uc.test(l))return f.filter(l,d,!c);
l=f.filter(l,d)
}return f.grep(b,function(b){
return 0<=f.inArray(b,l)===c
})
}function x(b){
var l=wb.split("|");
b=b.createDocumentFragment();
if(b.createElement)for(;
l.length;
)b.createElement(l.pop());

return b
}function s(b,l){
if(1===l.nodeType&&f.hasData(b)){
var c,d,z;
d=f._data(b);
var e=f._data(l,d),u=d.events;
if(u)for(c in delete e.handle,e.events={

},u){
d=0;
for(z=u[c].length;
d<z;
d++)f.event.add(l,c,u[c][d])
}e.data&&(e.data=f.extend({

},e.data))
}
}function m(b,l){
var c;
1===l.nodeType&&(l.clearAttributes&&l.clearAttributes(),l.mergeAttributes&&l.mergeAttributes(b),c=l.nodeName.toLowerCase(),"object"===c?(l.parentNode&&(l.outerHTML=b.outerHTML),f.support.html5Clone&&b.innerHTML&&!f.trim(l.innerHTML)&&
(l.innerHTML=b.innerHTML)):"input"===c&&xb.test(b.type)?(l.defaultChecked=l.checked=b.checked,l.value!==b.value&&(l.value=b.value)):"option"===c?l.selected=b.defaultSelected:"input"===c||"textarea"===c?l.defaultValue=b.defaultValue:"script"===c&&l.text!==b.text&&(l.text=b.text),l.removeAttribute(f.expando))
}function n(b){
return"undefined"!=typeof b.getElementsByTagName?b.getElementsByTagName("*"):"undefined"!=typeof b.querySelectorAll?b.querySelectorAll("*"):[]
}function r(b){
xb.test(b.type)&&(b.defaultChecked=
b.checked)
}function A(b,l){
if(l in b)return l;
for(var c=l.charAt(0).toUpperCase()+l.slice(1),d=l,f=yb.length;
f--;
)if(l=yb[f]+c,l in b)return l;
return d
}function M(b,l){
return b=l||b,"none"===f.css(b,"display")||!f.contains(b.ownerDocument,b)
}function E(b,l){
for(var c,d,z=[],e=0,u=b.length;
e<u;
e++)c=b[e],c.style&&(z[e]=f._data(c,"olddisplay"),l?(!z[e]&&"none"===c.style.display&&(c.style.display=""),""===c.style.display&&M(c)&&(z[e]=f._data(c,"olddisplay",P(c.nodeName)))):(d=Q(c,"display"),!z[e]&&"none"!==
d&&f._data(c,"olddisplay",d)));
for(e=0;
e<u;
e++)if(c=b[e],c.style&&(!l||"none"===c.style.display||""===c.style.display))c.style.display=l?z[e]||"":"none";
return b
}function D(b,l,c){
return(b=vc.exec(l))?Math.max(0,b[1]-(c||0))+(b[2]||"px"):l
}function Xa(b,l,c,d){
l=c===(d?"border":"content")?4:"width"===l?1:0;
for(var z=0;
4>l;
l+=2)"margin"===c&&(z+=f.css(b,c+ea[l],!0)),d?("content"===c&&(z-=parseFloat(Q(b,"padding"+ea[l]))||0),"margin"!==c&&(z-=parseFloat(Q(b,"border"+ea[l]+"Width"))||0)):(z+=parseFloat(Q(b,
"padding"+ea[l]))||0,"padding"!==c&&(z+=parseFloat(Q(b,"border"+ea[l]+"Width"))||0));
return z
}function G(b,l,c){
var d="width"===l?b.offsetWidth:b.offsetHeight,z=!0,e=f.support.boxSizing&&"border-box"===f.css(b,"boxSizing");
if(0>=d||null==d){
d=Q(b,l);
if(0>d||null==d)d=b.style[l];
if(ya.test(d))return d;
z=e&&(f.support.boxSizingReliable||d===b.style[l]);
d=parseFloat(d)||0
}return d+Xa(b,l,c||(e?"border":"content"),z)+"px"
}function P(b){
if(Ya[b])return Ya[b];
var l=f("<"+b+">").appendTo(B.body),c=l.css("display");

l.remove();
if("none"===c||""===c){
la=B.body.appendChild(la||f.extend(B.createElement("iframe"),{
frameBorder:0,width:0,height:0
}));
if(!ma||!la.createElement)ma=(la.contentWindow||la.contentDocument).document,ma.write("<!doctype html><html><body>"),ma.close();
l=ma.body.appendChild(ma.createElement(b));
c=Q(l,"display");
B.body.removeChild(la)
}return Ya[b]=c,c
}function L(b,l,c,d){
var z;
if(f.isArray(l))f.each(l,function(l,f){
c||wc.test(b)?d(b,f):L(b+"["+("object"==typeof f?l:"")+"]",f,c,d)
});
else if(!c&&
"object"===f.type(l))for(z in l)L(b+"["+z+"]",l[z],c,d);
else d(b,l)
}function za(b){
return function(l,c){
"string"!=typeof l&&(c=l,l="*");
var d,z,e=l.toLowerCase().split(fa),u=0,m=e.length;
if(f.isFunction(c))for(;
u<m;
u++)d=e[u],(z=/^\+/.test(d))&&(d=d.substr(1)||"*"),d=b[d]=b[d]||[],d[z?"unshift":"push"](c)
}
}function na(b,l,y,d,f,e){
f=f||l.dataTypes[0];
e=e||{

};
e[f]=!0;
var u;
f=b[f];
for(var m=0,g=f?f.length:0,j=b===Za;
m<g&&(j||!u);
m++)u=f[m](l,y,d),"string"==typeof u&&(!j||e[u]?u=c:(l.dataTypes.unshift(u),
u=na(b,l,y,d,u,e)));
return(j||!u)&&!e["*"]&&(u=na(b,l,y,d,"*",e)),u
}function sa(b,l){
var y,d,z=f.ajaxSettings.flatOptions||{

};
for(y in l)l[y]!==c&&((z[y]?b:d||(d={

}))[y]=l[y]);
d&&f.extend(!0,b,d)
}function zb(){
try{
return new b.XMLHttpRequest
}catch(t){

}
}function Ab(){
return setTimeout(function(){
Aa=c
},0),Aa=f.now()
}function Bb(b,l,c){
var d,z=0,e=Ba.length,u=f.Deferred().always(function(){
delete m.elem
}),m=function(){
for(var l=Aa||Ab(),l=Math.max(0,g.startTime+g.duration-l),c=1-(l/g.duration||0),d=
0,y=g.tweens.length;
d<y;
d++)g.tweens[d].run(c);
return u.notifyWith(b,[g,c,l]),1>c&&y?l:(u.resolveWith(b,[g]),!1)
},g=u.promise({
elem:b,props:f.extend({

},l),opts:f.extend(!0,{
specialEasing:{

}
},c),originalProperties:l,originalOptions:c,startTime:Aa||Ab(),duration:c.duration,tweens:[],createTween:function(l,c){
var d=f.Tween(b,g.opts,l,c,g.opts.specialEasing[l]||g.opts.easing);
return g.tweens.push(d),d
},stop:function(l){
for(var c=0,d=l?g.tweens.length:0;
c<d;
c++)g.tweens[c].run(1);
return l?u.resolveWith(b,
[g,l]):u.rejectWith(b,[g,l]),this
}
});
l=g.props;
c=g.opts.specialEasing;
var j,n,r,q;
for(d in l)if(j=f.camelCase(d),n=c[j],r=l[d],f.isArray(r)&&(n=r[1],r=l[d]=r[0]),d!==j&&(l[j]=r,delete l[d]),(q=f.cssHooks[j])&&"expand"in q)for(d in r=q.expand(r),delete l[j],r)d in l||(l[d]=r[d],c[d]=n);
else c[j]=n;
for(;
z<e;
z++)if(d=Ba[z].call(g,b,l,g.opts))return d;
var p=g;
f.each(l,function(b,t){
for(var l=(ta[b]||[]).concat(ta["*"]),c=0,d=l.length;
c<d&&!l[c].call(p,b,t);
c++);

});
return f.isFunction(g.opts.start)&&g.opts.start.call(b,
g),f.fx.timer(f.extend(m,{
anim:g,queue:g.opts.queue,elem:b
})),g.progress(g.opts.progress).done(g.opts.done,g.opts.complete).fail(g.opts.fail).always(g.opts.always)
}function S(b,l,c,d,f){
return new S.prototype.init(b,l,c,d,f)
}function Ca(b,l){
var c,d={
height:b
},f=0;
for(l=l?1:0;
4>f;
f+=2-l)c=ea[f],d["margin"+c]=d["padding"+c]=b;
return l&&(d.opacity=d.width=b),d
}function Cb(b){
return f.isWindow(b)?b:9===b.nodeType?b.defaultView||b.parentWindow:!1
}var Db,Da,B=b.document,yc=b.location,zc=b.navigator,Ac=
b.jQuery,Bc=b.$,Eb=Array.prototype.push,aa=Array.prototype.slice,Fb=Array.prototype.indexOf,Cc=Object.prototype.toString,$a=Object.prototype.hasOwnProperty,ab=String.prototype.trim,f=function(b,l){
return new f.fn.init(b,l,Db)
},Ea=/[\-+]?(?:\d*\.|)\d+(?:[eE][\-+]?\d+|)/.source,Dc=/\S/,fa=/\s+/,Ec=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,Fc=/^(?:[^#<]*(<[\w\W]+>)[^>]*$|#([\w\-]*)$)/,Gb=/^<(\w+)\s*\/?>(?:<\/\1>|)$/,Gc=/^[\],:{

}\s]*$/,Hc=/(?:^|:|,)(?:\s*\[)+/g,Ic=/\\(?:["\\\/bfnrt]|u[\da-fA-F]{
4
})/g,Jc=/"[^"\\\r\n]*"|true|false|null|-?(?:\d\d*\.|)\d+(?:[eE][\-+]?\d+|)/g,
Kc=/^-ms-/,Lc=/-([\da-z])/gi,Mc=function(b,l){
return(l+"").toUpperCase()
},Fa=function(){
B.addEventListener?(B.removeEventListener("DOMContentLoaded",Fa,!1),f.ready()):"complete"===B.readyState&&(B.detachEvent("onreadystatechange",Fa),f.ready())
},Hb={

};
f.fn=f.prototype={
constructor:f,init:function(b,l,d){
var C,z;
if(!b)return this;
if(b.nodeType)return this.context=this[0]=b,this.length=1,this;
if("string"==typeof b){
"<"===b.charAt(0)&&">"===b.charAt(b.length-1)&&3<=b.length?C=[null,b,null]:C=Fc.exec(b);

if(C&&(C[1]||!l)){
if(C[1])return l=l instanceof f?l[0]:l,z=l&&l.nodeType?l.ownerDocument||l:B,b=f.parseHTML(C[1],z,!0),Gb.test(C[1])&&f.isPlainObject(l)&&this.attr.call(b,l,!0),f.merge(this,b);
if((l=B.getElementById(C[2]))&&l.parentNode){
if(l.id!==C[2])return d.find(b);
this.length=1;
this[0]=l
}return this.context=B,this.selector=b,this
}return!l||l.jquery?(l||d).find(b):this.constructor(l).find(b)
}return f.isFunction(b)?d.ready(b):(b.selector!==c&&(this.selector=b.selector,this.context=b.context),f.makeArray(b,
this))
},selector:"",jquery:"1.8.2",length:0,size:function(){
return this.length
},toArray:function(){
return aa.call(this)
},get:function(b){
return null==b?this.toArray():0>b?this[this.length+b]:this[b]
},pushStack:function(b,l,c){
b=f.merge(this.constructor(),b);
return b.prevObject=this,b.context=this.context,"find"===l?b.selector=this.selector+(this.selector?" ":"")+c:l&&(b.selector=this.selector+"."+l+"("+c+")"),b
},each:function(b,l){
return f.each(this,b,l)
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
return this.pushStack(f.map(this,function(l,c){
return b.call(l,c,l)
}))
},end:function(){
return this.prevObject||this.constructor(null)
},push:Eb,sort:[].sort,splice:[].splice
};
f.fn.init.prototype=f.fn;
f.extend=f.fn.extend=function(){
var b,
l,d,C,z,e,u=arguments[0]||{

},m=1,g=arguments.length,j=!1;
"boolean"==typeof u&&(j=u,u=arguments[1]||{

},m=2);
"object"!=typeof u&&!f.isFunction(u)&&(u={

});
for(g===m&&(u=this,--m);
m<g;
m++)if(null!=(b=arguments[m]))for(l in b)d=u[l],C=b[l],u!==C&&(j&&C&&(f.isPlainObject(C)||(z=f.isArray(C)))?(z?(z=!1,e=d&&f.isArray(d)?d:[]):e=d&&f.isPlainObject(d)?d:{

},u[l]=f.extend(j,e,C)):C!==c&&(u[l]=C));
return u
};
f.extend({
noConflict:function(t){
return b.$===f&&(b.$=Bc),t&&b.jQuery===f&&(b.jQuery=Ac),f
},isReady:!1,
readyWait:1,holdReady:function(b){
b?f.readyWait++:f.ready(!0)
},ready:function(b){
if(!(!0===b?--f.readyWait:f.isReady)){
if(!B.body)return setTimeout(f.ready,1);
f.isReady=!0;
!0!==b&&0<--f.readyWait||(Da.resolveWith(B,[f]),f.fn.trigger&&f(B).trigger("ready").off("ready"))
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
}catch(l){
return!1
}for(var d in b);
return d===c||$a.call(b,d)
},isEmptyObject:function(b){
for(var l in b)return!1;
return!0
},error:function(b){
throw Error(b);

},parseHTML:function(b,l,c){
var d;
return!b||"string"!=typeof b?null:("boolean"==
typeof l&&(c=l,l=0),l=l||B,(d=Gb.exec(b))?[l.createElement(d[1])]:(d=f.buildFragment([b],l,c?null:[]),f.merge([],(d.cacheable?f.clone(d.fragment):d.fragment).childNodes)))
},parseJSON:function(t){
if(!t||"string"!=typeof t)return null;
t=f.trim(t);
if(b.JSON&&b.JSON.parse)return b.JSON.parse(t);
if(Gc.test(t.replace(Ic,"@").replace(Jc,"]").replace(Hc,"")))return(new Function("return "+t))();
f.error("Invalid JSON: "+t)
},parseXML:function(t){
var l,d;
if(!t||"string"!=typeof t)return null;
try{
b.DOMParser?
(d=new DOMParser,l=d.parseFromString(t,"text/xml")):(l=new ActiveXObject("Microsoft.XMLDOM"),l.async="false",l.loadXML(t))
}catch(C){
l=c
}return(!l||!l.documentElement||l.getElementsByTagName("parsererror").length)&&f.error("Invalid XML: "+t),l
},noop:function(){

},globalEval:function(t){
t&&Dc.test(t)&&(b.execScript||function(t){
b.eval.call(b,t)
})(t)
},camelCase:function(b){
return b.replace(Kc,"ms-").replace(Lc,Mc)
},nodeName:function(b,l){
return b.nodeName&&b.nodeName.toLowerCase()===l.toLowerCase()
},
each:function(b,l,d){
var C,z=0,e=b.length,u=e===c||f.isFunction(b);
if(d)if(u)for(C in b){
if(!1===l.apply(b[C],d))break
}else for(;
z<e&&!1!==l.apply(b[z++],d);
);
else if(u)for(C in b){
if(!1===l.call(b[C],C,b[C]))break
}else for(;
z<e&&!1!==l.call(b[z],z,b[z++]);
);
return b
},trim:ab&&!ab.call("\ufeff\u00a0")?function(b){
return null==b?"":ab.call(b)
}:function(b){
return null==b?"":(b+"").replace(Ec,"")
},makeArray:function(b,l){
var c,d=l||[];
return null!=b&&(c=f.type(b),null==b.length||"string"===c||"function"===
c||"regexp"===c||f.isWindow(b)?Eb.call(d,b):f.merge(d,b)),d
},inArray:function(b,l,c){
var d;
if(l){
if(Fb)return Fb.call(l,b,c);
d=l.length;
for(c=c?0>c?Math.max(0,d+c):c:0;
c<d;
c++)if(c in l&&l[c]===b)return c
}return-1
},merge:function(b,l){
var d=l.length,f=b.length,z=0;
if("number"==typeof d)for(;
z<d;
z++)b[f++]=l[z];
else for(;
l[z]!==c;
)b[f++]=l[z++];
return b.length=f,b
},grep:function(b,l,c){
var d,f=[],e=0,u=b.length;
for(c=!!c;
e<u;
e++)d=!!l(b[e],e),c!==d&&f.push(b[e]);
return f
},map:function(b,l,d){
var C,
z,e=[],u=0,m=b.length;
if(b instanceof f||m!==c&&"number"==typeof m&&(0<m&&b[0]&&b[m-1]||0===m||f.isArray(b)))for(;
u<m;
u++)C=l(b[u],u,d),null!=C&&(e[e.length]=C);
else for(z in b)C=l(b[z],z,d),null!=C&&(e[e.length]=C);
return e.concat.apply([],e)
},guid:1,proxy:function(b,l){
var d,C,e;
return"string"==typeof l&&(d=b[l],l=b,b=d),f.isFunction(b)?(C=aa.call(arguments,2),e=function(){
return b.apply(l,C.concat(aa.call(arguments)))
},e.guid=b.guid=b.guid||f.guid++,e):c
},access:function(b,l,d,C,e,m,u){
var g,j=
null==d,n=0,r=b.length;
if(d&&"object"==typeof d){
for(n in d)f.access(b,l,n,d[n],1,m,C);
e=1
}else if(C!==c){
g=u===c&&f.isFunction(C);
j&&(g?(g=l,l=function(b,t,l){
return g.call(f(b),l)
}):(l.call(b,C),l=null));
if(l)for(;
n<r;
n++)l(b[n],d,g?C.call(b[n],n,l(b[n],d)):C,u);
e=1
}return e?b:j?l.call(b):r?l(b[0],d):m
},now:function(){
return(new Date).getTime()
}
});
f.ready.promise=function(t){
if(!Da)if(Da=f.Deferred(),"complete"===B.readyState)setTimeout(f.ready,1);
else if(B.addEventListener)B.addEventListener("DOMContentLoaded",
Fa,!1),b.addEventListener("load",f.ready,!1);
else{
B.attachEvent("onreadystatechange",Fa);
b.attachEvent("onload",f.ready);
var l=!1;
try{
l=null==b.frameElement&&B.documentElement
}catch(c){

}l&&l.doScroll&&function z(){
if(!f.isReady){
try{
l.doScroll("left")
}catch(b){
return setTimeout(z,50)
}f.ready()
}
}()
}return Da.promise(t)
};
f.each("Boolean Number String Function Array Date RegExp Object".split(" "),function(b,l){
Hb["[object "+l+"]"]=l.toLowerCase()
});
Db=f(B);
var Ib={

};
f.Callbacks=function(b){
var l;
if("string"==
typeof b){
if(!(l=Ib[b])){
l=b;
var d=Ib[l]={

};
l=(f.each(l.split(fa),function(b,t){
d[t]=!0
}),d)
}
}else l=f.extend({

},b);
b=l;
var C,e,m,u,g,j,n=[],r=!b.once&&[],q=function(l){
C=b.memory&&l;
e=!0;
j=u||0;
u=0;
g=n.length;
for(m=!0;
n&&j<g;
j++)if(!1===n[j].apply(l[0],l[1])&&b.stopOnFalse){
C=!1;
break
}m=!1;
n&&(r?r.length&&q(r.shift()):C?n=[]:p.disable())
},p={
add:function(){
if(n){
var l=n.length;
(function xc(l){
f.each(l,function(l,c){
var d=f.type(c);
"function"===d&&(!b.unique||!p.has(c))?n.push(c):c&&c.length&&"string"!==
d&&xc(c)
})
})(arguments);
m?g=n.length:C&&(u=l,q(C))
}return this
},remove:function(){
return n&&f.each(arguments,function(b,t){
for(var l;
-1<(l=f.inArray(t,n,l));
)n.splice(l,1),m&&(l<=g&&g--,l<=j&&j--)
}),this
},has:function(b){
return-1<f.inArray(b,n)
},empty:function(){
return n=[],this
},disable:function(){
return n=r=C=c,this
},disabled:function(){
return!n
},lock:function(){
return r=c,C||p.disable(),this
},locked:function(){
return!r
},fireWith:function(b,t){
return t=t||[],t=[b,t.slice?t.slice():t],n&&(!e||r)&&
(m?r.push(t):q(t)),this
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
var l=[["resolve","done",f.Callbacks("once memory"),"resolved"],["reject","fail",f.Callbacks("once memory"),"rejected"],["notify","progress",f.Callbacks("memory")]],c="pending",d={
state:function(){
return c
},always:function(){
return e.done(arguments).fail(arguments),this
},then:function(){
var b=arguments;
return f.Deferred(function(t){
f.each(l,function(l,
c){
var d=c[0],y=b[l];
e[c[1]](f.isFunction(y)?function(){
var b=y.apply(this,arguments);
b&&f.isFunction(b.promise)?b.promise().done(t.resolve).fail(t.reject).progress(t.notify):t[d+"With"](this===e?t:this,[b])
}:t[d])
});
b=null
}).promise()
},promise:function(b){
return null!=b?f.extend(b,d):d
}
},e={

};
return d.pipe=d.then,f.each(l,function(b,t){
var f=t[2],m=t[3];
d[t[1]]=f.add;
m&&f.add(function(){
c=m
},l[b^1][2].disable,l[2][2].lock);
e[t[0]]=f.fire;
e[t[0]+"With"]=f.fireWith
}),d.promise(e),b&&b.call(e,e),e
},
when:function(b){
var l=0,c=aa.call(arguments),d=c.length,e=1!==d||b&&f.isFunction(b.promise)?d:0,m=1===e?b:f.Deferred(),u=function(b,t,l){
return function(c){
t[b]=this;
l[b]=1<arguments.length?aa.call(arguments):c;
l===g?m.notifyWith(t,l):--e||m.resolveWith(t,l)
}
},g,j,n;
if(1<d){
g=Array(d);
j=Array(d);
for(n=Array(d);
l<d;
l++)c[l]&&f.isFunction(c[l].promise)?c[l].promise().done(u(l,n,c)).fail(m.reject).progress(u(l,j,g)):--e
}return e||m.resolveWith(n,c),m.promise()
}
});
var Nc=f,bb,N,Ga,ga,Ha,Ia,T,ha,Ja,cb,
ua,Jb,J=B.createElement("div");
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
Ha=B.createElement("select");
Ia=Ha.appendChild(B.createElement("option"));
T=J.getElementsByTagName("input")[0];
N={
leadingWhitespace:3===J.firstChild.nodeType,tbody:!J.getElementsByTagName("tbody").length,htmlSerialize:!!J.getElementsByTagName("link").length,
style:/top/.test(ga.getAttribute("style")),hrefNormalized:"/a"===ga.getAttribute("href"),opacity:/^0.5/.test(ga.style.opacity),cssFloat:!!ga.style.cssFloat,checkOn:"on"===T.value,optSelected:Ia.selected,getSetAttribute:"t"!==J.className,enctype:!!B.createElement("form").enctype,html5Clone:"<:nav></:nav>"!==B.createElement("nav").cloneNode(!0).outerHTML,boxModel:"CSS1Compat"===B.compatMode,submitBubbles:!0,changeBubbles:!0,focusinBubbles:!1,deleteExpando:!0,noCloneEvent:!0,inlineBlockNeedsLayout:!1,
shrinkWrapBlocks:!1,reliableMarginRight:!0,boxSizingReliable:!0,pixelPosition:!1
};
T.checked=!0;
N.noCloneChecked=T.cloneNode(!0).checked;
Ha.disabled=!0;
N.optDisabled=!Ia.disabled;
try{
delete J.test
}catch(Pd){
N.deleteExpando=!1
}!J.addEventListener&&J.attachEvent&&J.fireEvent&&(J.attachEvent("onclick",Jb=function(){
N.noCloneEvent=!1
}),J.cloneNode(!0).fireEvent("onclick"),J.detachEvent("onclick",Jb));
T=B.createElement("input");
T.value="t";
T.setAttribute("type","radio");
N.radioValue="t"===T.value;
T.setAttribute("checked",
"checked");
T.setAttribute("name","t");
J.appendChild(T);
ha=B.createDocumentFragment();
ha.appendChild(J.lastChild);
N.checkClone=ha.cloneNode(!0).cloneNode(!0).lastChild.checked;
N.appendChecked=T.checked;
ha.removeChild(T);
ha.appendChild(J);
if(J.attachEvent)for(cb in{
submit:!0,change:!0,focusin:!0
})Ja="on"+cb,(ua=Ja in J)||(J.setAttribute(Ja,"return;
"),ua="function"==typeof J[Ja]),N[cb+"Bubbles"]=ua;
bb=(f(function(){
var t,l,c,d,f=B.getElementsByTagName("body")[0];
f&&(t=B.createElement("div"),t.style.cssText=
"visibility:hidden;
border:0;
width:0;
height:0;
position:static;
top:0;
margin-top:1px",f.insertBefore(t,f.firstChild),l=B.createElement("div"),t.appendChild(l),l.innerHTML="<table><tr><td></td><td>t</td></tr></table>",c=l.getElementsByTagName("td"),c[0].style.cssText="padding:0;
margin:0;
border:0;
display:none",ua=0===c[0].offsetHeight,c[0].style.display="",c[1].style.display="none",N.reliableHiddenOffsets=ua&&0===c[0].offsetHeight,l.innerHTML="",l.style.cssText="box-sizing:border-box;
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
N.boxSizing=4===l.offsetWidth,N.doesNotIncludeMarginInBodyOffset=1!==f.offsetTop,b.getComputedStyle&&(N.pixelPosition="1%"!==(b.getComputedStyle(l,null)||{

}).top,N.boxSizingReliable="4px"===(b.getComputedStyle(l,null)||{
width:"4px"
}).width,d=B.createElement("div"),d.style.cssText=l.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
",d.style.marginRight=d.style.width="0",l.style.width="1px",l.appendChild(d),N.reliableMarginRight=!parseFloat((b.getComputedStyle(d,null)||{

}).marginRight)),
"undefined"!=typeof l.style.zoom&&(l.innerHTML="",l.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
width:1px;
padding:1px;
display:inline;
zoom:1",N.inlineBlockNeedsLayout=3===l.offsetWidth,l.style.display="block",l.style.overflow="visible",l.innerHTML="<div></div>",l.firstChild.style.width="5px",N.shrinkWrapBlocks=3!==l.offsetWidth,t.style.zoom=1),f.removeChild(t))
}),ha.removeChild(J),Ga=ga=Ha=Ia=T=ha=J=null,N)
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
},data:function(b,l,d,C){
if(f.acceptData(b)){
var e,m,u=f.expando,g="string"==typeof l,j=b.nodeType,n=j?f.cache:b,r=j?b[u]:b[u]&&u;
if(r&&n[r]&&(C||n[r].data)||!(g&&d===c)){
r||(j?b[u]=r=f.deletedIds.pop()||f.guid++:r=u);
n[r]||(n[r]={

},
j||(n[r].toJSON=f.noop));
if("object"==typeof l||"function"==typeof l)C?n[r]=f.extend(n[r],l):n[r].data=f.extend(n[r].data,l);
return e=n[r],C||(e.data||(e.data={

}),e=e.data),d!==c&&(e[f.camelCase(l)]=d),g?(m=e[l],null==m&&(m=e[f.camelCase(l)])):m=e,m
}
}
},removeData:function(b,l,c){
if(f.acceptData(b)){
var d,z,m,u=b.nodeType,g=u?f.cache:b,n=u?b[f.expando]:f.expando;
if(g[n]){
if(l&&(d=c?g[n]:g[n].data)){
f.isArray(l)||(l in d?l=[l]:(l=f.camelCase(l),l in d?l=[l]:l=l.split(" ")));
z=0;
for(m=l.length;
z<m;
z++)delete d[l[z]];

if(!(c?e:f.isEmptyObject)(d))return
}if(c||!(delete g[n].data,!e(g[n])))u?f.cleanData([b],!0):f.support.deleteExpando||g!=g.window?delete g[n]:g[n]=null
}
}
},_data:function(b,l,c){
return f.data(b,l,c,!0)
},acceptData:function(b){
var l=b.nodeName&&f.noData[b.nodeName.toLowerCase()];
return!l||!0!==l&&b.getAttribute("classid")===l
}
});
f.fn.extend({
data:function(b,l){
var y,C,e,m,u,g=this[0],n=0,j=null;
if(b===c){
if(this.length&&(j=f.data(g),1===g.nodeType&&!f._data(g,"parsedAttrs"))){
e=g.attributes;
for(u=e.length;
n<
u;
n++)m=e[n].name,m.indexOf("data-")||(m=f.camelCase(m.substring(5)),d(g,m,j[m]));
f._data(g,"parsedAttrs",!0)
}return j
}return"object"==typeof b?this.each(function(){
f.data(this,b)
}):(y=b.split(".",2),y[1]=y[1]?"."+y[1]:"",C=y[1]+"!",f.access(this,function(l){
if(l===c)return j=this.triggerHandler("getData"+C,[y[0]]),j===c&&g&&(j=f.data(g,b),j=d(g,b,j)),j===c&&y[1]?this.data(y[0]):j;
y[1]=l;
this.each(function(){
var c=f(this);
c.triggerHandler("setData"+C,y);
f.data(this,b,l);
c.triggerHandler("changeData"+
C,y)
})
},null,l,1<arguments.length,null,!1))
},removeData:function(b){
return this.each(function(){
f.removeData(this,b)
})
}
});
f.extend({
queue:function(b,l,c){
var d;
if(b)return l=(l||"fx")+"queue",d=f._data(b,l),c&&(!d||f.isArray(c)?d=f._data(b,l,f.makeArray(c)):d.push(c)),d||[]
},dequeue:function(b,l){
l=l||"fx";
var c=f.queue(b,l),d=c.length,e=c.shift(),m=f._queueHooks(b,l),u=function(){
f.dequeue(b,l)
};
"inprogress"===e&&(e=c.shift(),d--);
e&&("fx"===l&&c.unshift("inprogress"),delete m.stop,e.call(b,u,m));

!d&&m&&m.empty.fire()
},_queueHooks:function(b,l){
var c=l+"queueHooks";
return f._data(b,c)||f._data(b,c,{
empty:f.Callbacks("once memory").add(function(){
f.removeData(b,l+"queue",!0);
f.removeData(b,c,!0)
})
})
}
});
f.fn.extend({
queue:function(b,l){
var d=2;
return"string"!=typeof b&&(l=b,b="fx",d--),arguments.length<d?f.queue(this[0],b):l===c?this:this.each(function(){
var c=f.queue(this,b,l);
f._queueHooks(this,b);
"fx"===b&&"inprogress"!==c[0]&&f.dequeue(this,b)
})
},dequeue:function(b){
return this.each(function(){
f.dequeue(this,
b)
})
},delay:function(b,l){
return b=f.fx?f.fx.speeds[b]||b:b,l=l||"fx",this.queue(l,function(l,c){
var d=setTimeout(l,b);
c.stop=function(){
clearTimeout(d)
}
})
},clearQueue:function(b){
return this.queue(b||"fx",[])
},promise:function(b,l){
var d,e=1,z=f.Deferred(),m=this,u=this.length,g=function(){
--e||z.resolveWith(m,[m])
};
"string"!=typeof b&&(l=b,b=c);
for(b=b||"fx";
u--;
)(d=f._data(m[u],b+"queueHooks"))&&d.empty&&(e++,d.empty.add(g));
return g(),z.promise(l)
}
});
var ba,Kb,Lb,Mb=/[\t\r\n]/g,Oc=/\r/g,Pc=/^(?:button|input)$/i,
Qc=/^(?:button|input|object|select|textarea)$/i,Rc=/^a(?:rea|)$/i,Nb=/^(?:autofocus|autoplay|async|checked|controls|defer|disabled|hidden|loop|multiple|open|readonly|required|scoped|selected)$/i,Ob=f.support.getSetAttribute;
f.fn.extend({
attr:function(b,l){
return f.access(this,f.attr,b,l,1<arguments.length)
},removeAttr:function(b){
return this.each(function(){
f.removeAttr(this,b)
})
},prop:function(b,l){
return f.access(this,f.prop,b,l,1<arguments.length)
},removeProp:function(b){
return b=f.propFix[b]||
b,this.each(function(){
try{
this[b]=c,delete this[b]
}catch(l){

}
})
},addClass:function(b){
var l,c,d,e,m,u,g;
if(f.isFunction(b))return this.each(function(c){
f(this).addClass(b.call(this,c,this.className))
});
if(b&&"string"==typeof b){
l=b.split(fa);
c=0;
for(d=this.length;
c<d;
c++)if(e=this[c],1===e.nodeType)if(!e.className&&1===l.length)e.className=b;
else{
m=" "+e.className+" ";
u=0;
for(g=l.length;
u<g;
u++)0>m.indexOf(" "+l[u]+" ")&&(m+=l[u]+" ");
e.className=f.trim(m)
}
}return this
},removeClass:function(b){
var l,
d,e,m,g,u,n;
if(f.isFunction(b))return this.each(function(c){
f(this).removeClass(b.call(this,c,this.className))
});
if(b&&"string"==typeof b||b===c){
l=(b||"").split(fa);
u=0;
for(n=this.length;
u<n;
u++)if(e=this[u],1===e.nodeType&&e.className){
d=(" "+e.className+" ").replace(Mb," ");
m=0;
for(g=l.length;
m<g;
m++)for(;
0<=d.indexOf(" "+l[m]+" ");
)d=d.replace(" "+l[m]+" "," ");
e.className=b?f.trim(d):""
}
}return this
},toggleClass:function(b,c){
var d=typeof b,e="boolean"==typeof c;
return f.isFunction(b)?this.each(function(d){
f(this).toggleClass(b.call(this,
d,this.className,c),c)
}):this.each(function(){
if("string"===d)for(var m,g=0,u=f(this),n=c,j=b.split(fa);
m=j[g++];
)n=e?n:!u.hasClass(m),u[n?"addClass":"removeClass"](m);
else if("undefined"===d||"boolean"===d)this.className&&f._data(this,"__className__",this.className),this.className=this.className||!1===b?"":f._data(this,"__className__")||""
})
},hasClass:function(b){
b=" "+b+" ";
for(var c=0,d=this.length;
c<d;
c++)if(1===this[c].nodeType&&0<=(" "+this[c].className+" ").replace(Mb," ").indexOf(b))return!0;

return!1
},val:function(b){
var l,d,e,m=this[0];
if(arguments.length)return e=f.isFunction(b),this.each(function(d){
var y,m=f(this);
if(1===this.nodeType&&(e?y=b.call(this,d,m.val()):y=b,null==y?y="":"number"==typeof y?y+="":f.isArray(y)&&(y=f.map(y,function(b){
return null==b?"":b+""
})),l=f.valHooks[this.type]||f.valHooks[this.nodeName.toLowerCase()],!l||!("set"in l)||l.set(this,y,"value")===c))this.value=y
});
if(m)return l=f.valHooks[m.type]||f.valHooks[m.nodeName.toLowerCase()],l&&"get"in l&&(d=l.get(m,
"value"))!==c?d:(d=m.value,"string"==typeof d?d.replace(Oc,""):null==d?"":d)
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
var c,d,e=b.selectedIndex,m=[],g=b.options,u="select-one"===b.type;
if(0>e)return null;
b=u?e:0;
for(d=u?e+1:g.length;
b<d;
b++)if(c=g[b],c.selected&&(f.support.optDisabled?!c.disabled:null===c.getAttribute("disabled"))&&(!c.parentNode.disabled||!f.nodeName(c.parentNode,"optgroup"))){
c=f(c).val();

if(u)return c;
m.push(c)
}return u&&!m.length&&g.length?f(g[e]).val():m
},set:function(b,c){
var d=f.makeArray(c);
return f(b).find("option").each(function(){
this.selected=0<=f.inArray(f(this).val(),d)
}),d.length||(b.selectedIndex=-1),d
}
}
},attrFn:{

},attr:function(b,l,d,e){
var m,g,u=b.nodeType;
if(b&&!(3===u||8===u||2===u)){
if(e&&f.isFunction(f.fn[l]))return f(b)[l](d);
if("undefined"==typeof b.getAttribute)return f.prop(b,l,d);
(e=1!==u||!f.isXMLDoc(b))&&(l=l.toLowerCase(),g=f.attrHooks[l]||(Nb.test(l)?Kb:
ba));
if(d!==c){
if(null===d){
f.removeAttr(b,l);
return
}return g&&"set"in g&&e&&(m=g.set(b,d,l))!==c?m:(b.setAttribute(l,d+""),d)
}return g&&"get"in g&&e&&null!==(m=g.get(b,l))?m:(m=b.getAttribute(l),null===m?c:m)
}
},removeAttr:function(b,c){
var d,e,m,g,u=0;
if(c&&1===b.nodeType)for(e=c.split(fa);
u<e.length;
u++)(m=e[u])&&(d=f.propFix[m]||m,g=Nb.test(m),g||f.attr(b,m,""),b.removeAttribute(Ob?m:d),g&&d in b&&(b[d]=!1))
},attrHooks:{
type:{
set:function(b,c){
if(Pc.test(b.nodeName)&&b.parentNode)f.error("type property can't be changed");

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
},prop:function(b,l,d){
var e,m,g,u=b.nodeType;
if(b&&!(3===u||8===u||2===u))return g=1!==u||!f.isXMLDoc(b),g&&(l=f.propFix[l]||l,m=f.propHooks[l]),d!==c?m&&"set"in m&&(e=m.set(b,d,l))!==c?e:b[l]=d:m&&"get"in m&&null!==(e=m.get(b,l))?e:b[l]
},propHooks:{
tabIndex:{
get:function(b){
var l=b.getAttributeNode("tabindex");
return l&&l.specified?parseInt(l.value,10):Qc.test(b.nodeName)||Rc.test(b.nodeName)&&b.href?0:c
}
}
}
});
Kb={
get:function(b,
l){
var d,e=f.prop(b,l);
return!0===e||"boolean"!=typeof e&&(d=b.getAttributeNode(l))&&!1!==d.nodeValue?l.toLowerCase():c
},set:function(b,c,d){
var e;
return!1===c?f.removeAttr(b,d):(e=f.propFix[d]||d,e in b&&(b[e]=!0),b.setAttribute(d,d.toLowerCase())),d
}
};
Ob||(Lb={
name:!0,id:!0,coords:!0
},ba=f.valHooks.button={
get:function(b,l){
var d;
return d=b.getAttributeNode(l),d&&(Lb[l]?""!==d.value:d.specified)?d.value:c
},set:function(b,c,d){
var f=b.getAttributeNode(d);
return f||(f=B.createAttribute(d),b.setAttributeNode(f)),
f.value=c+""
}
},f.each(["width","height"],function(b,c){
f.attrHooks[c]=f.extend(f.attrHooks[c],{
set:function(b,t){
if(""===t)return b.setAttribute(c,"auto"),t
}
})
}),f.attrHooks.contenteditable={
get:ba.get,set:function(b,c,d){
""===c&&(c="false");
ba.set(b,c,d)
}
});
f.support.hrefNormalized||f.each(["href","src","width","height"],function(b,l){
f.attrHooks[l]=f.extend(f.attrHooks[l],{
get:function(b){
b=b.getAttribute(l,2);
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
var db=/^(?:textarea|input|select)$/i,Pb=/^([^\.]*|)(?:\.(.+)|)$/,Sc=/(?:^|\s)hover(\.\S+|)\b/,Tc=/^key/,Uc=/^(?:mouse|contextmenu)|click/,Qb=/^(?:focusinfocus|focusoutblur)$/,Rb=function(b){
return f.event.special.hover?b:b.replace(Sc,"mouseenter$1 mouseleave$1")
};
f.event={
add:function(b,l,d,e,m){
var g,u,n,j,r,q,p,x,s;
if(!(3===b.nodeType||8===b.nodeType||!l||!d||!(g=f._data(b)))){
d.handler&&(p=d,d=p.handler,m=p.selector);

d.guid||(d.guid=f.guid++);
(n=g.events)||(g.events=n={

});
(u=g.handle)||(g.handle=u=function(b){
return"undefined"!=typeof f&&(!b||f.event.triggered!==b.type)?f.event.dispatch.apply(u.elem,arguments):c
},u.elem=b);
l=f.trim(Rb(l)).split(" ");
for(g=0;
g<l.length;
g++){
j=Pb.exec(l[g])||[];
r=j[1];
q=(j[2]||"").split(".").sort();
s=f.event.special[r]||{

};
r=(m?s.delegateType:s.bindType)||r;
s=f.event.special[r]||{

};
j=f.extend({
type:r,origType:j[1],data:e,handler:d,guid:d.guid,selector:m,needsContext:m&&f.expr.match.needsContext.test(m),
namespace:q.join(".")
},p);
x=n[r];
if(!x&&(x=n[r]=[],x.delegateCount=0,!s.setup||!1===s.setup.call(b,e,q,u)))b.addEventListener?b.addEventListener(r,u,!1):b.attachEvent&&b.attachEvent("on"+r,u);
s.add&&(s.add.call(b,j),j.handler.guid||(j.handler.guid=d.guid));
m?x.splice(x.delegateCount++,0,j):x.push(j);
f.event.global[r]=!0
}b=null
}
},global:{

},remove:function(b,c,d,e,m){
var g,u,n,j,r,q,p,x,s,A,v=f.hasData(b)&&f._data(b);
if(v&&(p=v.events)){
c=f.trim(Rb(c||"")).split(" ");
for(g=0;
g<c.length;
g++)if(u=Pb.exec(c[g])||
[],n=j=u[1],u=u[2],n){
x=f.event.special[n]||{

};
n=(e?x.delegateType:x.bindType)||n;
s=p[n]||[];
r=s.length;
u=u?RegExp("(^|\\.)"+u.split(".").sort().join("\\.(?:.*\\.|)")+"(\\.|$)"):null;
for(q=0;
q<s.length;
q++)A=s[q],(m||j===A.origType)&&(!d||d.guid===A.guid)&&(!u||u.test(A.namespace))&&(!e||e===A.selector||"**"===e&&A.selector)&&(s.splice(q--,1),A.selector&&s.delegateCount--,x.remove&&x.remove.call(b,A));
0===s.length&&r!==s.length&&((!x.teardown||!1===x.teardown.call(b,u,v.handle))&&f.removeEvent(b,
n,v.handle),delete p[n])
}else for(n in p)f.event.remove(b,n+c[g],d,e,!0);
f.isEmptyObject(p)&&(delete v.handle,f.removeData(b,"events",!0))
}
},customEvent:{
getData:!0,setData:!0,changeData:!0
},trigger:function(t,l,d,e){
if(!d||3!==d.nodeType&&8!==d.nodeType){
var m,g,u,n,j,r,q,p=t.type||t;
n=[];
if(!Qb.test(p+f.event.triggered)&&(0<=p.indexOf("!")&&(p=p.slice(0,-1),m=!0),0<=p.indexOf(".")&&(n=p.split("."),p=n.shift(),n.sort()),d&&!f.event.customEvent[p]||f.event.global[p]))if(t="object"==typeof t?t[f.expando]?
t:new f.Event(p,t):new f.Event(p),t.type=p,t.isTrigger=!0,t.exclusive=m,t.namespace=n.join("."),t.namespace_re=t.namespace?RegExp("(^|\\.)"+n.join("\\.(?:.*\\.|)")+"(\\.|$)"):null,n=0>p.indexOf(":")?"on"+p:"",d){
if(t.result=c,t.target||(t.target=d),l=null!=l?f.makeArray(l):[],l.unshift(t),j=f.event.special[p]||{

},!(j.trigger&&!1===j.trigger.apply(d,l))){
q=[[d,j.bindType||p]];
if(!e&&!j.noBubble&&!f.isWindow(d)){
g=j.delegateType||p;
m=Qb.test(g+p)?d:d.parentNode;
for(u=d;
m;
m=m.parentNode)q.push([m,g]),
u=m;
u===(d.ownerDocument||B)&&q.push([u.defaultView||u.parentWindow||b,g])
}for(g=0;
g<q.length&&!t.isPropagationStopped();
g++)m=q[g][0],t.type=q[g][1],(r=(f._data(m,"events")||{

})[t.type]&&f._data(m,"handle"))&&r.apply(m,l),(r=n&&m[n])&&f.acceptData(m)&&r.apply&&!1===r.apply(m,l)&&t.preventDefault();
return t.type=p,!e&&!t.isDefaultPrevented()&&(!j._default||!1===j._default.apply(d.ownerDocument,l))&&("click"!==p||!f.nodeName(d,"a"))&&f.acceptData(d)&&n&&d[p]&&("focus"!==p&&"blur"!==p||0!==t.target.offsetWidth)&&
!f.isWindow(d)&&(u=d[n],u&&(d[n]=null),f.event.triggered=p,d[p](),f.event.triggered=c,u&&(d[n]=u)),t.result
}
}else for(g in d=f.cache,d)d[g].events&&d[g].events[p]&&f.event.trigger(t,l,d[g].handle.elem,!0)
}
},dispatch:function(t){
t=f.event.fix(t||b.event);
var l,d,e,m,g,u,n=(f._data(this,"events")||{

})[t.type]||[],j=n.delegateCount,r=aa.call(arguments),q=!t.exclusive&&!t.namespace,p=f.event.special[t.type]||{

},x=[];
r[0]=t;
t.delegateTarget=this;
if(!(p.preDispatch&&!1===p.preDispatch.call(this,t))){
if(j&&
(!t.button||"click"!==t.type))for(d=t.target;
d!=this;
d=d.parentNode||this)if(!0!==d.disabled||"click"!==t.type){
m={

};
g=[];
for(l=0;
l<j;
l++)e=n[l],u=e.selector,m[u]===c&&(m[u]=e.needsContext?0<=f(u,this).index(d):f.find(u,this,null,[d]).length),m[u]&&g.push(e);
g.length&&x.push({
elem:d,matches:g
})
}n.length>j&&x.push({
elem:this,matches:n.slice(j)
});
for(l=0;
l<x.length&&!t.isPropagationStopped();
l++){
m=x[l];
t.currentTarget=m.elem;
for(d=0;
d<m.matches.length&&!t.isImmediatePropagationStopped();
d++)if(e=m.matches[d],
q||!t.namespace&&!e.namespace||t.namespace_re&&t.namespace_re.test(e.namespace))t.data=e.data,t.handleObj=e,e=((f.event.special[e.origType]||{

}).handle||e.handler).apply(m.elem,r),e!==c&&(t.result=e,!1===e&&(t.preventDefault(),t.stopPropagation()))
}return p.postDispatch&&p.postDispatch.call(this,t),t.result
}
},props:"attrChange attrName relatedNode srcElement altKey bubbles cancelable ctrlKey currentTarget eventPhase metaKey relatedTarget shiftKey target timeStamp view which".split(" "),fixHooks:{

},
keyHooks:{
props:["char","charCode","key","keyCode"],filter:function(b,c){
return null==b.which&&(b.which=null!=c.charCode?c.charCode:c.keyCode),b
}
},mouseHooks:{
props:"button buttons clientX clientY fromElement offsetX offsetY pageX pageY screenX screenY toElement".split(" "),filter:function(b,l){
var d,f,e,m=l.button,g=l.fromElement;
return null==b.pageX&&null!=l.clientX&&(d=b.target.ownerDocument||B,f=d.documentElement,e=d.body,b.pageX=l.clientX+(f&&f.scrollLeft||e&&e.scrollLeft||0)-(f&&f.clientLeft||
e&&e.clientLeft||0),b.pageY=l.clientY+(f&&f.scrollTop||e&&e.scrollTop||0)-(f&&f.clientTop||e&&e.clientTop||0)),!b.relatedTarget&&g&&(b.relatedTarget=g===b.target?l.toElement:g),!b.which&&m!==c&&(b.which=m&1?1:m&2?3:m&4?2:0),b
}
},fix:function(b){
if(b[f.expando])return b;
var c,d,e=b,m=f.event.fixHooks[b.type]||{

},g=m.props?this.props.concat(m.props):this.props;
b=f.Event(e);
for(c=g.length;
c;
)d=g[--c],b[d]=e[d];
return b.target||(b.target=e.srcElement||B),3===b.target.nodeType&&(b.target=b.target.parentNode),
b.metaKey=!!b.metaKey,m.filter?m.filter(b,e):b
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
f.removeEvent=B.removeEventListener?function(b,c,d){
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
var d,t=b.relatedTarget,e=b.handleObj;
if(!t||t!==this&&!f.contains(this,t))b.type=e.origType,d=e.handler.apply(this,arguments),b.type=c;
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
var c=b.target;
if(this!==c||b.isSimulated||b.isTrigger||"radio"!==c.type&&"checkbox"!==c.type)return b.handleObj.handler.apply(this,arguments)
},teardown:function(){
return f.event.remove(this,"._change"),!db.test(this.nodeName)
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
0===d++&&B.addEventListener(b,e,!0)
},teardown:function(){
0===--d&&B.removeEventListener(b,e,!0)
}
}
});
f.fn.extend({
on:function(b,d,e,m,n){
var j,u;
if("object"==typeof b){
"string"!=typeof d&&(e=e||d,d=c);
for(u in b)this.on(u,d,e,b[u],n);
return this
}null==e&&null==m?(m=d,e=d=c):null==m&&("string"==typeof d?(m=e,e=c):(m=e,e=d,d=c));
if(!1===m)m=g;
else if(!m)return this;
return 1===n&&(j=m,m=function(b){
return f().off(b),j.apply(this,arguments)
},m.guid=j.guid||(j.guid=f.guid++)),this.each(function(){
f.event.add(this,
b,m,e,d)
})
},one:function(b,c,d,f){
return this.on(b,c,d,f,1)
},off:function(b,d,e){
var m,n;
if(b&&b.preventDefault&&b.handleObj)return m=b.handleObj,f(b.delegateTarget).off(m.namespace?m.origType+"."+m.namespace:m.origType,m.selector,m.handler),this;
if("object"==typeof b){
for(n in b)this.off(n,d,b[n]);
return this
}if(!1===d||"function"==typeof d)e=d,d=c;
return!1===e&&(e=g),this.each(function(){
f.event.remove(this,b,e,d)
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
b.guid||f.guid++,e=0,m=function(d){
var m=(f._data(this,"lastToggle"+b.guid)||0)%e;
return f._data(this,"lastToggle"+b.guid,m+1),d.preventDefault(),c[m].apply(this,arguments)||!1
};
for(m.guid=d;
e<c.length;
)c[e++].guid=d;
return this.click(m)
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
var Vc=b,F=function(b,c,d,f){
d=d||[];
c=c||X;
var e,m,g,n,j=c.nodeType;
if(!b||"string"!=typeof b)return d;
if(1!==j&&9!==j)return[];
g=Ka(c);
if(!g&&!f&&(e=Wc.exec(b)))if(n=e[1])if(9===j){
m=c.getElementById(n);
if(!m||!m.parentNode)return d;
if(m.id===n)return d.push(m),d
}else{
if(c.ownerDocument&&
(m=c.ownerDocument.getElementById(n))&&Sb(c,m)&&m.id===n)return d.push(m),d
}else{
if(e[2])return oa.apply(d,pa.call(c.getElementsByTagName(b),0)),d;
if((n=e[3])&&Tb&&c.getElementsByClassName)return oa.apply(d,pa.call(c.getElementsByClassName(n),0)),d
}return eb(b.replace(La,"$1"),c,d,f,g)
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
for(var e,m=b([],d.length,c),g=m.length;
g--;
)d[e=m[g]]&&(d[e]=!(f[e]=d[e]))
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
var d,f,e,m,g,n,j;
if(g=Vb[H][b])return c?0:g.slice(0);
g=b;
n=[];
for(j=K.preFilter;
g;
){
if(!d||(f=Xc.exec(g)))f&&(g=g.slice(f[0].length)),n.push(e=[]);
d=!1;
if(f=Yc.exec(g))e.push(d=new Wb(f.shift())),g=g.slice(d.length),d.type=f[0].replace(La," ");
for(m in K.filter)(f=Na[m].exec(g))&&
(!j[m]||(f=j[m](f,X,!0)))&&(e.push(d=new Wb(f.shift())),g=g.slice(d.length),d.type=m,d.matches=f);
if(!d)break
}return c?g.length:g?F.error(b):Vb(b,n).slice(0)
},gb=function(b,c,d){
var f=c.dir,e=d&&"parentNode"===c.dir,m=Zc++;
return c.first?function(c,d,l){
for(;
c=c[f];
)if(e||1===c.nodeType)return b(c,d,l)
}:function(c,d,l){
if(l)for(;
c=c[f];
){
if((e||1===c.nodeType)&&b(c,d,l))return c
}else for(var g,y=wa+" "+m+" ",n=y+fb;
c=c[f];
)if(e||1===c.nodeType){
if((g=c[H])===n)return c.sizset;
if("string"==typeof g&&
0===g.indexOf(y)){
if(c.sizset)return c
}else{
c[H]=n;
if(b(c,d,l))return c.sizset=!0,c;
c.sizset=!1
}
}
}
},hb=function(b){
return 1<b.length?function(c,d,f){
for(var e=b.length;
e--;
)if(!b[e](c,d,f))return!1;
return!0
}:b[0]
},Pa=function(b,c,d,f,e){
for(var m,g=[],n=0,j=b.length,r=null!=c;
n<j;
n++)if(m=b[n])if(!d||d(m,f,e))g.push(m),r&&c.push(n);
return g
},ib=function(b,c,d,f,e,m){
return f&&!f[H]&&(f=ib(f)),e&&!e[H]&&(e=ib(e,m)),Y(function(m,g,n,j){
if(!m||!e){
var r,q,p=[],O=[],x=g.length;
if(!(q=m)){
q=c||"*";
var s=
n.nodeType?[n]:n,A=[];
r=0;
for(var v=s.length;
r<v;
r++)F(q,s[r],A,m);
q=A
}s=b&&(m||!c)?Pa(q,p,b,n,j):q;
A=d?e||(m?b:x||f)?[]:g:s;
d&&d(s,A,n,j);
if(f){
q=Pa(A,O);
f(q,[],n,j);
for(n=q.length;
n--;
)if(r=q[n])A[O[n]]=!(s[O[n]]=r)
}if(m)for(n=b&&A.length;
n--;
){
if(r=A[n])m[p[n]]=!(g[p[n]]=r)
}else A=Pa(A===g?A.splice(x,A.length):A),e?e(null,g,A,j):oa.apply(g,A)
}
})
},jb=function(b){
var c,d,f,e=b.length,m=K.relative[b[0].type];
d=m||K.relative[" "];
for(var g=m?1:0,n=gb(function(b){
return b===c
},d,!0),j=gb(function(b){
return-1<
Xb.call(c,b)
},d,!0),r=[function(b,d,t){
return!m&&(t||d!==Qa)||((c=d).nodeType?n(b,d,t):j(b,d,t))
}];
g<e;
g++)if(d=K.relative[b[g].type])r=[gb(hb(r),d)];
else{
d=K.filter[b[g].type].apply(null,b[g].matches);
if(d[H]){
for(f=++g;
f<e&&!K.relative[b[f].type];
f++);
return ib(1<g&&hb(r),1<g&&b.slice(0,g-1).join("").replace(La,"$1"),d,g<f&&jb(b.slice(g,f)),f<e&&jb(b=b.slice(f)),f<e&&b.join(""))
}r.push(d)
}return hb(r)
},eb=function(b,c,d,f,e){
var m,g,n,j,r=Oa(b);
if(!f&&1===r.length){
g=r[0]=r[0].slice(0);
if(2<g.length&&
"ID"===(n=g[0]).type&&9===c.nodeType&&!e&&K.relative[g[1].type]){
c=K.find.ID(n.matches[0].replace(ja,""),c,e)[0];
if(!c)return d;
b=b.slice(g.shift().length)
}for(m=Na.POS.test(b)?-1:g.length-1;
0<=m;
m--){
n=g[m];
if(K.relative[j=n.type])break;
if(j=K.find[j])if(f=j(n.matches[0].replace(ja,""),kb.test(g[0].type)&&c.parentNode||c,e)){
g.splice(m,1);
b=f.length&&g.join("");
if(!b)return oa.apply(d,pa.call(f,0)),d;
break
}
}
}return lb(b,r)(f,c,e,d,kb.test(b)),d
},Yb=function(){

},fb,mb,K,Ra,Ka,Sb,lb,nb,xa,Qa,Zb=!0,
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
}F.matches=function(b,c){
return F(b,null,null,c)
};
F.matchesSelector=function(b,c){
return 0<F(c,null,null,[b]).length
};
Ra=F.getText=function(b){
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
Ka=F.isXML=function(b){
return(b=b&&(b.ownerDocument||b).documentElement)?"HTML"!==b.nodeName:!1
};
Sb=F.contains=W.contains?function(b,c){
var d=9===b.nodeType?b.documentElement:b,f=c&&c.parentNode;
return b===f||!(!f||!(1===f.nodeType&&d.contains&&d.contains(f)))
}:W.compareDocumentPosition?function(b,c){
return c&&!!(b.compareDocumentPosition(c)&16)
}:function(b,c){
for(;
c=c.parentNode;
)if(c===b)return!0;

return!1
};
F.attr=function(b,c){
var d,f=Ka(b);
return f||(c=c.toLowerCase()),(d=K.attrHandle[c])?d(b):f||fd?b.getAttribute(c):(d=b.getAttributeNode(c),d?"boolean"==typeof b[c]?b[c]?c:null:d.specified?d.value:null:null)
};
K=F.selectors={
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
for(var f,e=[],m=0;
f=d[m];
m++)1===f.nodeType&&e.push(f);
return e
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
return b[1]=b[1].toLowerCase(),"nth"===b[1]?(b[2]||F.error(b[0]),b[3]=+(b[3]?b[4]+(b[5]||1):
2*("even"===b[2]||"odd"===b[2])),b[4]=+(b[6]+b[7]||"odd"===b[2])):b[2]&&F.error(b[0]),b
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
return function(f){
f=F.attr(f,b);
return null==f?"!="===c:c?(f+="","="===
c?f===d:"!="===c?f!==d:"^="===c?d&&0===f.indexOf(d):"*="===c?d&&-1<f.indexOf(d):"$="===c?d&&f.substr(f.length-d.length)===d:"~="===c?-1<(" "+f+" ").indexOf(d):"|="===c?f===d||f.substr(0,d.length+1)===d+"-":!1):!0
}
},CHILD:function(b,c,d,f){
return"nth"===b?function(b){
var c,l;
c=b.parentNode;
if(1===d&&0===f)return!0;
if(c){
l=0;
for(c=c.firstChild;
c&&!(1===c.nodeType&&(l++,b===c));
c=c.nextSibling);

}return l-=f,l===d||0===l%d&&0<=l/d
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
var d,f=K.pseudos[b]||K.setFilters[b.toLowerCase()]||F.error("unsupported pseudo: "+b);
return f[H]?f(c):1<f.length?(d=[b,b,"",c],K.setFilters.hasOwnProperty(b.toLowerCase())?Y(function(b,d){
for(var t,e=f(b,c),m=e.length;
m--;
)t=Xb.call(b,e[m]),b[t]=!(d[t]=e[m])
}):function(b){
return f(b,0,d)
}):f
}
},pseudos:{
not:Y(function(b){
var c=[],d=[],f=lb(b.replace(La,"$1"));

return f[H]?Y(function(b,c,d,l){
l=f(b,null,l,[]);
for(var t=b.length;
t--;
)if(d=l[t])b[t]=!(c[t]=d)
}):function(b,t,e){
return c[0]=b,f(c,null,e,d),!d.pop()
}
}),has:Y(function(b){
return function(c){
return 0<F(b,c).length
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
nb=W.compareDocumentPosition?function(b,c){
return b===c?(xa=!0,0):(!b.compareDocumentPosition||!c.compareDocumentPosition?b.compareDocumentPosition:b.compareDocumentPosition(c)&4)?-1:1
}:function(b,c){
if(b===c)return xa=
!0,0;
if(b.sourceIndex&&c.sourceIndex)return b.sourceIndex-c.sourceIndex;
var d,f,e=[],m=[];
d=b.parentNode;
f=c.parentNode;
var g=d;
if(d===f)return Ma(b,c);
if(!d)return-1;
if(!f)return 1;
for(;
g;
)e.unshift(g),g=g.parentNode;
for(g=f;
g;
)m.unshift(g),g=g.parentNode;
d=e.length;
f=m.length;
for(g=0;
g<d&&g<f;
g++)if(e[g]!==m[g])return Ma(e[g],m[g]);
return g===d?Ma(b,m[g],-1):Ma(e[g],c,1)
};
[0,0].sort(nb);
Zb=!xa;
F.uniqueSort=function(b){
var c,d=1;
xa=Zb;
b.sort(nb);
if(xa)for(;
c=b[d];
d++)c===b[d-1]&&b.splice(d--,1);

return b
};
F.error=function(b){
throw Error("Syntax error, unrecognized expression: "+b);

};
lb=F.compile=function(b,c){
var d,f=[],e=[],m=ac[H][b];
if(!m){
c||(c=Oa(b));
for(d=c.length;
d--;
)m=jb(c[d]),m[H]?f.push(m):e.push(m);
var g=0<f.length,n=0<e.length,j=function(b,c,d,l,t){
var m,y,r=[],q=0,p="0",x=b&&[],O=null!=t,s=Qa,A=b||n&&K.find.TAG("*",t&&c.parentNode||c),v=wa+=null==s?1:Math.E;
for(O&&(Qa=c!==X&&c,fb=j.el);
null!=(t=A[p]);
p++){
if(n&&t){
for(m=0;
y=e[m];
m++)if(y(t,c,d)){
l.push(t);
break
}O&&(wa=v,fb=
++j.el)
}g&&((t=!y&&t)&&q--,b&&x.push(t))
}q+=p;
if(g&&p!==q){
for(m=0;
y=f[m];
m++)y(x,r,c,d);
if(b){
if(0<q)for(;
p--;
)!x[p]&&!r[p]&&(r[p]=$c.call(l));
r=Pa(r)
}oa.apply(l,r);
O&&!b&&0<r.length&&1<q+f.length&&F.uniqueSort(l)
}return O&&(wa=v,Qa=s),x
};
d=(j.el=0,g?Y(j):j);
m=ac(b,d)
}return m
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
eb=function(b,c,d,f,e){
if(!f&&!e&&(!Z||!Z.test(b))){
var m,g,n=!0,j=H;
g=c;
m=9===c.nodeType&&b;
if(1===c.nodeType&&"object"!==c.nodeName.toLowerCase()){
m=Oa(b);
(n=c.getAttribute("id"))?j=n.replace(id,"\\$&"):c.setAttribute("id",j);
j="[id='"+j+"'] ";
for(g=m.length;
g--;
)m[g]=j+m[g].join("");
g=kb.test(b)&&c.parentNode||c;
m=m.join(",")
}if(m)try{
return oa.apply(d,pa.call(g.querySelectorAll(m),0)),d
}catch(r){

}finally{
n||c.removeAttribute("id")
}
}return hd(b,c,d,f,e)
};
Ta&&
(ca(function(b){
cc=Ta.call(b,"div");
try{
Ta.call(b,"[test!='']:sizzle"),Sa.push("!=",pb)
}catch(c){

}
}),Sa=RegExp(Sa.join("|")),F.matchesSelector=function(b,c){
c=c.replace(jd,"='$1']");
if(!Ka(b)&&!Sa.test(c)&&(!Z||!Z.test(c)))try{
var d=Ta.call(b,c);
if(d||cc||b.document&&11!==b.document.nodeType)return d
}catch(f){

}return 0<F(c,null,null,[b]).length
})
}K.pseudos.nth=K.pseudos.eq;
K.filters=Yb.prototype=K.pseudos;
K.setFilters=new Yb;
F.attr=f.attr;
f.find=F;
f.expr=F.selectors;
f.expr[":"]=f.expr.pseudos;
f.unique=
F.uniqueSort;
f.text=F.getText;
f.isXMLDoc=F.isXML;
f.contains=F.contains;
var kd=/Until$/,ld=/^(?:parents|prev(?:Until|All))/,uc=/^.[^:#\[\.,]*$/,dc=f.expr.match.needsContext,md={
children:!0,contents:!0,next:!0,prev:!0
};
f.fn.extend({
find:function(b){
var c,d,e,m,g,n,j=this;
if("string"!=typeof b)return f(b).filter(function(){
c=0;
for(d=j.length;
c<d;
c++)if(f.contains(j[c],this))return!0
});
n=this.pushStack("","find",b);
c=0;
for(d=this.length;
c<d;
c++)if(e=n.length,f.find(b,this[c],n),0<c)for(m=e;
m<n.length;
m++)for(g=
0;
g<e;
g++)if(n[g]===n[m]){
n.splice(m--,1);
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
return this.pushStack(q(this,b,!1),"not",b)
},filter:function(b){
return this.pushStack(q(this,b,!0),"filter",b)
},is:function(b){
return!!b&&("string"==typeof b?dc.test(b)?0<=f(b,this.context).index(this[0]):0<f.filter(b,this).length:0<this.filter(b).length)
},closest:function(b,c){
for(var d,e=0,m=this.length,
g=[],n=dc.test(b)||"string"!=typeof b?f(b,c||this.context):0;
e<m;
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
return this.pushStack(p(d[0])||p(e[0])?e:f.unique(e))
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
return v(b,"nextSibling")
},prev:function(b){
return v(b,"previousSibling")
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
var m=f.map(this,c,d);
return kd.test(b)||
(e=d),e&&"string"==typeof e&&(m=f.filter(e,m)),m=1<this.length&&!md[b]?f.unique(m):m,1<this.length&&ld.test(b)&&(m=m.reverse()),this.pushStack(m,b,aa.call(arguments).join(","))
}
});
f.extend({
filter:function(b,c,d){
return d&&(b=":not("+b+")"),1===c.length?f.find.matchesSelector(c[0],b)?[c[0]]:[]:f.find.matches(b,c)
},dir:function(b,d,e){
var m=[];
for(b=b[d];
b&&9!==b.nodeType&&(e===c||1!==b.nodeType||!f(b).is(e));
)1===b.nodeType&&m.push(b),b=b[d];
return m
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
},hc=x(B),sb=hc.appendChild(B.createElement("div"));
V.optgroup=
V.option;
V.tbody=V.tfoot=V.colgroup=V.caption=V.thead;
V.th=V.td;
f.support.htmlSerialize||(V._default=[1,"X<div>","</div>"]);
f.fn.extend({
text:function(b){
return f.access(this,function(b){
return b===c?f.text(this):this.empty().append((this[0]&&this[0].ownerDocument||B).createTextNode(b))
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

},e=0,m=this.length;
if(b===c)return 1===d.nodeType?d.innerHTML.replace(nd,""):c;
if("string"==typeof b&&!qd.test(b)&&(f.support.htmlSerialize||!rb.test(b))&&(f.support.leadingWhitespace||!qb.test(b))&&
!V[(fc.exec(b)||["",""])[1].toLowerCase()]){
b=b.replace(ec,"<$1></$2>");
try{
for(;
e<m;
e++)d=this[e]||{

},1===d.nodeType&&(f.cleanData(d.getElementsByTagName("*")),d.innerHTML=b);
d=0
}catch(g){

}
}d&&this.empty().append(b)
},null,b,arguments.length)
},replaceWith:function(b){
return p(this[0])?this.length?this.pushStack(f(f.isFunction(b)?b():b),"replaceWith",b):this:f.isFunction(b)?this.each(function(c){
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
var m,g,n,j=0,r=b[0],q=[],p=this.length;
if(!f.support.checkClone&&1<p&&"string"==typeof r&&gc.test(r))return this.each(function(){
f(this).domManip(b,d,e)
});
if(f.isFunction(r))return this.each(function(m){
var g=f(this);
b[0]=r.call(this,m,d?g.html():c);
g.domManip(b,d,e)
});
if(this[0]){
m=f.buildFragment(b,this,q);
n=m.fragment;

g=n.firstChild;
1===n.childNodes.length&&(n=g);
if(g){
d=d&&f.nodeName(g,"tr");
for(m=m.cacheable||p-1;
j<p;
j++)e.call(d&&f.nodeName(this[j],"table")?this[j].getElementsByTagName("tbody")[0]||this[j].appendChild(this[j].ownerDocument.createElement("tbody")):this[j],j===m?n:f.clone(n,!0,!0))
}n=g=null;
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
f.buildFragment=function(b,d,e){
var m,g,n,j=b[0];
return d=d||B,d=!d.nodeType&&d[0]||d,d=d.ownerDocument||d,1===b.length&&"string"==typeof j&&512>j.length&&d===B&&"<"===j.charAt(0)&&!rd.test(j)&&(f.support.checkClone||!gc.test(j))&&(f.support.html5Clone||!rb.test(j))&&(g=!0,m=f.fragments[j],n=m!==c),m||(m=d.createDocumentFragment(),f.clean(b,d,m,e),g&&(f.fragments[j]=n&&m)),{
fragment:m,cacheable:g
}
};
f.fragments={

};
f.each({
appendTo:"append",
prependTo:"prepend",insertBefore:"before",insertAfter:"after",replaceAll:"replaceWith"
},function(b,c){
f.fn[b]=function(d){
var e,m=0,g=[];
d=f(d);
var n=d.length;
e=1===this.length&&this[0].parentNode;
if((null==e||e&&11===e.nodeType&&1===e.childNodes.length)&&1===n)return d[c](this[0]),this;
for(;
m<n;
m++)e=(0<m?this.clone(!0):this).get(),f(d[m])[c](e),g=g.concat(e);
return this.pushStack(g,b,d.selector)
}
});
f.extend({
clone:function(b,c,d){
var e,g,j,r;
f.support.html5Clone||f.isXMLDoc(b)||!rb.test("<"+b.nodeName+
">")?r=b.cloneNode(!0):(sb.innerHTML=b.outerHTML,sb.removeChild(r=sb.firstChild));
if((!f.support.noCloneEvent||!f.support.noCloneChecked)&&(1===b.nodeType||11===b.nodeType)&&!f.isXMLDoc(b)){
m(b,r);
e=n(b);
g=n(r);
for(j=0;
e[j];
++j)g[j]&&m(e[j],g[j])
}if(c&&(s(b,r),d)){
e=n(b);
g=n(r);
for(j=0;
e[j];
++j)s(e[j],g[j])
}return r
},clean:function(b,c,d,e){
var m,g,n,j,q,p,s,A=c===B&&hc,v=[];
if(!c||"undefined"==typeof c.createDocumentFragment)c=B;
for(m=0;
null!=(n=b[m]);
m++)if("number"==typeof n&&(n+=""),n){
if("string"==
typeof n)if(pd.test(n)){
A=A||x(c);
p=c.createElement("div");
A.appendChild(p);
n=n.replace(ec,"<$1></$2>");
g=(fc.exec(n)||["",""])[1].toLowerCase();
j=V[g]||V._default;
q=j[0];
for(p.innerHTML=j[1]+n+j[2];
q--;
)p=p.lastChild;
if(!f.support.tbody){
q=od.test(n);
j="table"===g&&!q?p.firstChild&&p.firstChild.childNodes:"<table>"===j[1]&&!q?p.childNodes:[];
for(g=j.length-1;
0<=g;
--g)f.nodeName(j[g],"tbody")&&!j[g].childNodes.length&&j[g].parentNode.removeChild(j[g])
}!f.support.leadingWhitespace&&qb.test(n)&&p.insertBefore(c.createTextNode(qb.exec(n)[0]),
p.firstChild);
n=p.childNodes;
p.parentNode.removeChild(p)
}else n=c.createTextNode(n);
n.nodeType?v.push(n):f.merge(v,n)
}p&&(n=p=A=null);
if(!f.support.appendChecked)for(m=0;
null!=(n=v[m]);
m++)f.nodeName(n,"input")?r(n):"undefined"!=typeof n.getElementsByTagName&&f.grep(n.getElementsByTagName("input"),r);
if(d){
b=function(b){
if(!b.type||sd.test(b.type))return e?e.push(b.parentNode?b.parentNode.removeChild(b):b):d.appendChild(b)
};
for(m=0;
null!=(n=v[m]);
m++)if(!f.nodeName(n,"script")||!b(n))d.appendChild(n),
"undefined"!=typeof n.getElementsByTagName&&(s=f.grep(f.merge([],n.getElementsByTagName("script")),b),v.splice.apply(v,[m+1,0].concat(s)),m+=s.length)
}return v
},cleanData:function(b,c){
for(var d,e,m,g,n=0,j=f.expando,r=f.cache,q=f.support.deleteExpando,p=f.event.special;
null!=(m=b[n]);
n++)if(c||f.acceptData(m))if(d=(e=m[j])&&r[e]){
if(d.events)for(g in d.events)p[g]?f.event.remove(m,g):f.removeEvent(m,g,d.handle);
r[e]&&(delete r[e],q?delete m[j]:m.removeAttribute?m.removeAttribute(j):m[j]=null,f.deletedIds.push(e))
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
b.fn.init=function(d,e){
return e&&e instanceof f&&!(e instanceof b)&&(e=b(e)),f.fn.init.call(this,d,e,c)
};
b.fn.init.prototype=b.fn;
var c=b(B);
return b
};
var Q,la,ma,tb=/alpha\([^)]*\)/i,ud=/opacity=([^)]*)/,vd=/^(top|right|bottom|left)$/,wd=/^(none|table(?!-c[ea]).+)/,ic=/^margin/,vc=RegExp("^("+Ea+")(.*)$","i"),ya=RegExp("^("+Ea+")(?!px)[a-z%]+$","i"),xd=RegExp("^([-+])=("+Ea+")","i"),Ya={

},yd={
position:"absolute",
visibility:"hidden",display:"block"
},jc={
letterSpacing:0,fontWeight:400
},ea=["Top","Right","Bottom","Left"],yb=["Webkit","O","Moz","ms"],zd=f.fn.toggle;
f.fn.extend({
css:function(b,d){
return f.access(this,function(b,d,e){
return e!==c?f.style(b,d,e):f.css(b,d)
},b,d,1<arguments.length)
},show:function(){
return E(this,!0)
},hide:function(){
return E(this)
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
var d=Q(b,"opacity");
return""===d?"1":d
}
}
}
},cssNumber:{
fillOpacity:!0,fontWeight:!0,lineHeight:!0,opacity:!0,orphans:!0,widows:!0,zIndex:!0,zoom:!0
},cssProps:{
"float":f.support.cssFloat?"cssFloat":"styleFloat"
},style:function(b,d,e,m){
if(b&&!(3===b.nodeType||8===b.nodeType||!b.style)){
var g,n,j,r=f.camelCase(d),q=b.style;
d=f.cssProps[r]||(f.cssProps[r]=A(q,r));
j=f.cssHooks[d]||f.cssHooks[r];
if(e===c)return j&&"get"in j&&(g=j.get(b,
!1,m))!==c?g:q[d];
n=typeof e;
"string"===n&&(g=xd.exec(e))&&(e=(g[1]+1)*g[2]+parseFloat(f.css(b,d)),n="number");
if(!(null==e||"number"===n&&isNaN(e)))if("number"===n&&!f.cssNumber[r]&&(e+="px"),!j||!("set"in j)||(e=j.set(b,e,m))!==c)try{
q[d]=e
}catch(p){

}
}
},css:function(b,d,e,m){
var g,n,j,r=f.camelCase(d);
return d=f.cssProps[r]||(f.cssProps[r]=A(b.style,r)),j=f.cssHooks[d]||f.cssHooks[r],j&&"get"in j&&(g=j.get(b,!0,m)),g===c&&(g=Q(b,d)),"normal"===g&&d in jc&&(g=jc[d]),e||m!==c?(n=parseFloat(g),e||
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
b.getComputedStyle?Q=function(c,d){
var e,m,g,n,j=b.getComputedStyle(c,null),r=c.style;
return j&&(e=j[d],""===e&&!f.contains(c.ownerDocument,c)&&(e=f.style(c,d)),ya.test(e)&&ic.test(d)&&(m=r.width,g=r.minWidth,n=r.maxWidth,r.minWidth=r.maxWidth=r.width=e,e=j.width,r.width=m,r.minWidth=g,r.maxWidth=n)),e
}:B.documentElement.currentStyle&&(Q=function(b,
c){
var d,f,e=b.currentStyle&&b.currentStyle[c],m=b.style;
return null==e&&m&&m[c]&&(e=m[c]),ya.test(e)&&!vd.test(c)&&(d=m.left,f=b.runtimeStyle&&b.runtimeStyle.left,f&&(b.runtimeStyle.left=b.currentStyle.left),m.left="fontSize"===c?"1em":e,e=m.pixelLeft+"px",m.left=d,f&&(b.runtimeStyle.left=f)),""===e?"auto":e
});
f.each(["height","width"],function(b,c){
f.cssHooks[c]={
get:function(b,d,e){
if(d)return 0===b.offsetWidth&&wd.test(Q(b,"display"))?f.swap(b,yd,function(){
return G(b,c,e)
}):G(b,c,e)
},set:function(b,
d,e){
return D(b,d,e?Xa(b,c,e,f.support.boxSizing&&"border-box"===f.css(b,"boxSizing")):0)
}
}
});
f.support.opacity||(f.cssHooks.opacity={
get:function(b,c){
return ud.test((c&&b.currentStyle?b.currentStyle.filter:b.style.filter)||"")?0.01*parseFloat(RegExp.$1)+"":c?"1":""
},set:function(b,c){
var d=b.style,e=b.currentStyle,m=f.isNumeric(c)?"alpha(opacity="+100*c+")":"",g=e&&e.filter||d.filter||"";
d.zoom=1;
if(!(1<=c&&""===f.trim(g.replace(tb,""))&&d.removeAttribute&&(d.removeAttribute("filter"),e&&!e.filter)))d.filter=
tb.test(g)?g.replace(tb,m):g+" "+m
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
var e=Q(b,c);
return ya.test(e)?f(b).position()[c]+"px":e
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
var f="string"==typeof d?d.split(" "):[d],e={

};
for(d=0;
4>d;
d++)e[b+ea[d]+c]=f[d]||f[d-2]||f[0];
return e
}
};
ic.test(b)||(f.cssHooks[b+c].set=D)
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
var e,m=[],g=function(b,c){
c=f.isFunction(c)?c():null==c?"":c;
m[m.length]=encodeURIComponent(b)+"="+encodeURIComponent(c)
};
d===c&&(d=f.ajaxSettings&&f.ajaxSettings.traditional);
if(f.isArray(b)||b.jquery&&!f.isPlainObject(b))f.each(b,function(){
g(this.name,this.value)
});
else for(e in b)L(e,b[e],d,g);
return m.join("&").replace(Ad,"+")
};
var qa,ka,Dd=/#.*$/,Ed=/^(.*?):[ \t]*([^\r\n]*)\r?$/mg,Fd=/^(?:GET|HEAD)$/,Gd=/^\/\//,lc=/\?/,Hd=/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi,
Id=/([?&])_=[^&]*/,mc=/^([\w\+\.\-]+:)(?:\/\/([^\/?#:]*)(?::(\d+)|)|)/,nc=f.fn.load,Za={

},oc={

},pc=["*/"]+["*"];
try{
ka=yc.href
}catch(Rd){
ka=B.createElement("a"),ka.href="",ka=ka.href
}qa=mc.exec(ka.toLowerCase())||[];
f.fn.load=function(b,d,e){
if("string"!=typeof b&&nc)return nc.apply(this,arguments);
if(!this.length)return this;
var m,g,n,j=this,r=b.indexOf(" ");
return 0<=r&&(m=b.slice(r,b.length),b=b.slice(0,r)),f.isFunction(d)?(e=d,d=c):d&&"object"==typeof d&&(g="POST"),f.ajax({
url:b,type:g,dataType:"html",
data:d,complete:function(b,c){
e&&j.each(e,n||[b.responseText,c,b])
}
}).done(function(b){
n=arguments;
j.html(m?f("<div>").append(b.replace(Hd,"")).find(m):b)
}),this
};
f.each("ajaxStart ajaxStop ajaxComplete ajaxError ajaxSuccess ajaxSend".split(" "),function(b,c){
f.fn[c]=function(b){
return this.on(c,b)
}
});
f.each(["get","post"],function(b,d){
f[d]=function(b,e,m,g){
return f.isFunction(e)&&(g=g||m,m=e,e=c),f.ajax({
type:d,url:b,data:e,success:m,dataType:g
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
function e(b,d,l,n){
var t,q,x,y,O,E=d;
if(2!==G){
G=2;
r&&clearTimeout(r);
j=c;
g=n||"";
I.readyState=0<b?4:0;
if(l){
y=s;
n=I;
var U,R,F,J,K=y.contents,L=y.dataTypes,P=y.responseFields;
for(R in P)R in l&&(n[P[R]]=l[R]);
for(;
"*"===L[0];
)L.shift(),
U===c&&(U=y.mimeType||n.getResponseHeader("content-type"));
if(U)for(R in K)if(K[R]&&K[R].test(U)){
L.unshift(R);
break
}if(L[0]in l)F=L[0];
else{
for(R in l){
if(!L[0]||y.converters[R+" "+L[0]]){
F=R;
break
}J||(J=R)
}F=F||J
}y=l=F?(F!==L[0]&&L.unshift(F),l[F]):void 0
}if(200<=b&&300>b||304===b)if(s.ifModified&&(O=I.getResponseHeader("Last-Modified"),O&&(f.lastModified[m]=O),O=I.getResponseHeader("Etag"),O&&(f.etag[m]=O)),304===b)E="notmodified",t=!0;
else{
var H;
a:{
t=s;
q=y;
var N,E=t.dataTypes.slice();
l=E[0];
U=
{

};
R=0;
t.dataFilter&&(q=t.dataFilter(q,t.dataType));
if(E[1])for(H in t.converters)U[H.toLowerCase()]=t.converters[H];
for(;
x=E[++R];
)if("*"!==x){
if("*"!==l&&l!==x){
H=U[l+" "+x]||U["* "+x];
if(!H)for(N in U)if(O=N.split(" "),O[1]===x&&(H=U[l+" "+O[0]]||U["* "+O[0]])){
!0===H?H=U[N]:!0!==U[N]&&(x=O[0],E.splice(R--,0,x));
break
}if(!0!==H)if(H&&t["throws"])q=H(q);
else try{
q=H(q)
}catch(Q){
H={
state:"parsererror",error:H?Q:"No conversion from "+l+" to "+x
};
break a
}
}l=x
}H={
state:"success",data:q
}
}t=H;
E=t.state;

q=t.data;
x=t.error;
t=!x
}else if(x=E,!E||b)E="error",0>b&&(b=0);
I.status=b;
I.statusText=(d||E)+"";
t?M.resolveWith(A,[q,E,I]):M.rejectWith(A,[I,E,x]);
I.statusCode(B);
B=c;
p&&v.trigger("ajax"+(t?"Success":"Error"),[I,s,t?q:x]);
D.fireWith(A,[I,E]);
p&&(v.trigger("ajaxComplete",[I,s]),--f.active||f.event.trigger("ajaxStop"))
}
}"object"==typeof b&&(d=b,b=c);
d=d||{

};
var m,g,n,j,r,q,p,x,s=f.ajaxSetup({

},d),A=s.context||s,v=A!==s&&(A.nodeType||A instanceof f)?f(A):f.event,M=f.Deferred(),D=f.Callbacks("once memory"),
B=s.statusCode||{

},E={

},F={

},G=0,J="canceled",I={
readyState:0,setRequestHeader:function(b,c){
if(!G){
var d=b.toLowerCase();
b=F[d]=F[d]||b;
E[b]=c
}return this
},getAllResponseHeaders:function(){
return 2===G?g:null
},getResponseHeader:function(b){
var d;
if(2===G){
if(!n)for(n={

};
d=Ed.exec(g);
)n[d[1].toLowerCase()]=d[2];
d=n[b.toLowerCase()]
}return d===c?null:d
},overrideMimeType:function(b){
return G||(s.mimeType=b),this
},abort:function(b){
return b=b||J,j&&j.abort(b),e(0,b),this
}
};
M.promise(I);
I.success=I.done;

I.error=I.fail;
I.complete=D.add;
I.statusCode=function(b){
if(b){
var c;
if(2>G)for(c in b)B[c]=[B[c],b[c]];
else c=b[I.status],I.always(c)
}return this
};
s.url=((b||s.url)+"").replace(Dd,"").replace(Gd,qa[1]+"//");
s.dataTypes=f.trim(s.dataType||"*").toLowerCase().split(fa);
null==s.crossDomain&&(q=mc.exec(s.url.toLowerCase())||!1,s.crossDomain=q&&q.join(":")+(q[3]?"":"http:"===q[1]?80:443)!==qa.join(":")+(qa[3]?"":"http:"===qa[1]?80:443));
s.data&&s.processData&&"string"!=typeof s.data&&(s.data=f.param(s.data,
s.traditional));
na(Za,s,d,I);
if(2===G)return I;
p=s.global;
s.type=s.type.toUpperCase();
s.hasContent=!Fd.test(s.type);
p&&0===f.active++&&f.event.trigger("ajaxStart");
if(!s.hasContent&&(s.data&&(s.url+=(lc.test(s.url)?"&":"?")+s.data,delete s.data),m=s.url,!1===s.cache)){
q=f.now();
var K=s.url.replace(Id,"$1_="+q);
s.url=K+(K===s.url?(lc.test(s.url)?"&":"?")+"_="+q:"")
}(s.data&&s.hasContent&&!1!==s.contentType||d.contentType)&&I.setRequestHeader("Content-Type",s.contentType);
s.ifModified&&(m=m||s.url,
f.lastModified[m]&&I.setRequestHeader("If-Modified-Since",f.lastModified[m]),f.etag[m]&&I.setRequestHeader("If-None-Match",f.etag[m]));
I.setRequestHeader("Accept",s.dataTypes[0]&&s.accepts[s.dataTypes[0]]?s.accepts[s.dataTypes[0]]+("*"!==s.dataTypes[0]?", "+pc+";
 q=0.01":""):s.accepts["*"]);
for(x in s.headers)I.setRequestHeader(x,s.headers[x]);
if(!s.beforeSend||!1!==s.beforeSend.call(A,I,s)&&2!==G){
J="abort";
for(x in{
success:1,error:1,complete:1
})I[x](s[x]);
if(j=na(oc,s,d,I)){
I.readyState=1;
p&&v.trigger("ajaxSend",
[I,s]);
s.async&&0<s.timeout&&(r=setTimeout(function(){
I.abort("timeout")
},s.timeout));
try{
G=1,j.send(E,e)
}catch(L){
if(2>G)e(-1,L);
else throw L;

}
}else e(-1,"No Transport");
return I
}return I.abort()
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
f.ajaxPrefilter("json jsonp",function(d,e,m){
var g,n,j,r=d.data,q=d.url,p=!1!==d.jsonp,s=p&&Va.test(q),
x=p&&!s&&"string"==typeof r&&!(d.contentType||"").indexOf("application/x-www-form-urlencoded")&&Va.test(r);
if("jsonp"===d.dataTypes[0]||s||x)return g=d.jsonpCallback=f.isFunction(d.jsonpCallback)?d.jsonpCallback():d.jsonpCallback,n=b[g],s?d.url=q.replace(Va,"$1"+g):x?d.data=r.replace(Va,"$1"+g):p&&(d.url+=(Jd.test(q)?"&":"?")+d.jsonp+"="+g),d.converters["script json"]=function(){
return j||f.error(g+" was not called"),j[0]
},d.dataTypes[0]="json",b[g]=function(){
j=arguments
},m.always(function(){
b[g]=
n;
d[g]&&(d.jsonpCallback=e.jsonpCallback,qc.push(g));
j&&f.isFunction(n)&&n(j[0]);
j=n=c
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
B.head||B.getElementsByTagName("head")[0]||B.documentElement;
return{
send:function(e,m){
d=B.createElement("script");
d.async="async";
b.scriptCharset&&(d.charset=b.scriptCharset);
d.src=b.url;
d.onload=d.onreadystatechange=function(b,e){
if(e||!d.readyState||/loaded|complete/.test(d.readyState))d.onload=d.onreadystatechange=null,f&&d.parentNode&&f.removeChild(d),d=c,e||m(200,"success")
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
var e;
return{
send:function(m,g){
var n,j,r=d.xhr();
d.username?r.open(d.type,d.url,d.async,d.username,d.password):r.open(d.type,d.url,d.async);
if(d.xhrFields)for(j in d.xhrFields)r[j]=
d.xhrFields[j];
d.mimeType&&r.overrideMimeType&&r.overrideMimeType(d.mimeType);
!d.crossDomain&&!m["X-Requested-With"]&&(m["X-Requested-With"]="XMLHttpRequest");
try{
for(j in m)r.setRequestHeader(j,m[j])
}catch(q){

}r.send(d.hasContent&&d.data||null);
e=function(b,m){
var j,q,p,s,x;
try{
if(e&&(m||4===r.readyState))if(e=c,n&&(r.onreadystatechange=f.noop,ub&&delete ra[n]),m)4!==r.readyState&&r.abort();
else{
j=r.status;
p=r.getAllResponseHeaders();
s={

};
(x=r.responseXML)&&x.documentElement&&(s.xml=x);
try{
s.text=
r.responseText
}catch(A){

}try{
q=r.statusText
}catch(y){
q=""
}!j&&d.isLocal&&!d.crossDomain?j=s.text?200:404:1223===j&&(j=204)
}
}catch(v){
m||g(-1,v)
}s&&g(j,q,s,p)
};
d.async?4===r.readyState?setTimeout(e,0):(n=++Ld,ub&&(ra||(ra={

},f(b).unload(ub)),ra[n]=e),r.onreadystatechange=e):e()
},abort:function(){
e&&e(0,1)
}
}
}
});
var Aa,Wa,Md=/^(?:toggle|show|hide)$/,Nd=RegExp("^(?:([-+])=|)("+Ea+")([a-z%]*)$","i"),Od=/queueHooks$/,Ba=[function(b,c,d){
var e,m,g,n,j,r,q=this,p=b.style,s={

},x=[],A=b.nodeType&&M(b);
d.queue||
(j=f._queueHooks(b,"fx"),null==j.unqueued&&(j.unqueued=0,r=j.empty.fire,j.empty.fire=function(){
j.unqueued||r()
}),j.unqueued++,q.always(function(){
q.always(function(){
j.unqueued--;
f.queue(b,"fx").length||j.empty.fire()
})
}));
1===b.nodeType&&("height"in c||"width"in c)&&(d.overflow=[p.overflow,p.overflowX,p.overflowY],"inline"===f.css(b,"display")&&"none"===f.css(b,"float")&&(!f.support.inlineBlockNeedsLayout||"inline"===P(b.nodeName)?p.display="inline-block":p.zoom=1));
d.overflow&&(p.overflow="hidden",
f.support.shrinkWrapBlocks||q.done(function(){
p.overflow=d.overflow[0];
p.overflowX=d.overflow[1];
p.overflowY=d.overflow[2]
}));
for(e in c)m=c[e],Md.exec(m)&&(delete c[e],m!==(A?"hide":"show")&&x.push(e));
if(m=x.length){
g=f._data(b,"fxshow")||f._data(b,"fxshow",{

});
A?f(b).show():q.done(function(){
f(b).hide()
});
q.done(function(){
var c;
f.removeData(b,"fxshow",!0);
for(c in s)f.style(b,c,s[c])
});
for(e=0;
e<m;
e++)c=x[e],n=q.createTween(c,A?g[c]:0),s[c]=g[c]||f.style(b,c),c in g||(g[c]=n.start,A&&(n.end=n.start,
n.start="width"===c||"height"===c?1:0))
}
}],ta={
"*":[function(b,c){
var d,e,m=this.createTween(b,c),g=Nd.exec(c),n=m.cur(),j=+n||0,r=1,q=20;
if(g){
d=+g[2];
e=g[3]||(f.cssNumber[b]?"":"px");
if("px"!==e&&j){
j=f.css(m.elem,b,!0)||d||1;
do r=r||".5",j/=r,f.style(m.elem,b,j+e);
while(r!==(r=m.cur()/n)&&1!==r&&--q)
}m.unit=e;
m.start=j;
m.end=g[1]?j+(g[1]+1)*d:d
}return m
}]
};
f.Animation=f.extend(Bb,{
tweener:function(b,c){
f.isFunction(b)?(c=b,b=["*"]):b=b.split(" ");
for(var d,e=0,m=b.length;
e<m;
e++)d=b[e],ta[d]=ta[d]||
[],ta[d].unshift(c)
},prefilter:function(b,c){
c?Ba.unshift(b):Ba.push(b)
}
});
f.Tween=S;
S.prototype={
constructor:S,init:function(b,c,d,e,m,g){
this.elem=b;
this.prop=d;
this.easing=m||"swing";
this.options=c;
this.start=this.now=this.cur();
this.end=e;
this.unit=g||(f.cssNumber[d]?"":"px")
},cur:function(){
var b=S.propHooks[this.prop];
return b&&b.get?b.get(this):S.propHooks._default.get(this)
},run:function(b){
var c,d=S.propHooks[this.prop];
return this.options.duration?this.pos=c=f.easing[this.easing](b,this.options.duration*
b,0,1,this.options.duration):this.pos=c=b,this.now=(this.end-this.start)*c+this.start,this.options.step&&this.options.step.call(this.elem,this.now,this),d&&d.set?d.set(this):S.propHooks._default.set(this),this
}
};
S.prototype.init.prototype=S.prototype;
S.propHooks={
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
S.propHooks.scrollTop=S.propHooks.scrollLeft={
set:function(b){
b.elem.nodeType&&b.elem.parentNode&&(b.elem[b.prop]=b.now)
}
};
f.each(["toggle","show","hide"],function(b,c){
var d=f.fn[c];
f.fn[c]=function(e,m,g){
return null==e||"boolean"==typeof e||!b&&f.isFunction(e)&&f.isFunction(m)?d.apply(this,arguments):this.animate(Ca(c,!0),e,m,g)
}
});
f.fn.extend({
fadeTo:function(b,c,d,f){
return this.filter(M).css("opacity",
0).show().end().animate({
opacity:c
},b,d,f)
},animate:function(b,c,d,e){
var m=f.isEmptyObject(b),g=f.speed(c,d,e);
c=function(){
var c=Bb(this,f.extend({

},b),g);
m&&c.stop(!0)
};
return m||!1===g.queue?this.each(c):this.queue(g.queue,c)
},stop:function(b,d,e){
var m=function(b){
var c=b.stop;
delete b.stop;
c(e)
};
return"string"!=typeof b&&(e=d,d=b,b=c),d&&!1!==b&&this.queue(b||"fx",[]),this.each(function(){
var c=!0,d=null!=b&&b+"queueHooks",g=f.timers,l=f._data(this);
if(d)l[d]&&l[d].stop&&m(l[d]);
else for(d in l)l[d]&&
l[d].stop&&Od.test(d)&&m(l[d]);
for(d=g.length;
d--;
)g[d].elem===this&&(null==b||g[d].queue===b)&&(g[d].anim.stop(e),c=!1,g.splice(d,1));
(c||!e)&&f.dequeue(this,b)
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
f.fx=S.prototype.init;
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
var d,e,m,g,n,j,r,q={
top:0,left:0
},p=this[0],s=p&&p.ownerDocument;
if(s)return(e=s.body)===p?f.offset.bodyOffset(p):(d=s.documentElement,f.contains(d,p)?("undefined"!=typeof p.getBoundingClientRect&&(q=p.getBoundingClientRect()),m=Cb(s),g=d.clientTop||e.clientTop||0,n=d.clientLeft||e.clientLeft||0,j=m.pageYOffset||d.scrollTop,r=m.pageXOffset||d.scrollLeft,{
top:q.top+j-g,left:q.left+r-n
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
var e=f.css(b,"position");
"static"===e&&(b.style.position="relative");
var m=f(b),g=m.offset(),n=f.css(b,"top"),j=f.css(b,"left"),r={

},q={

},p,s;
("absolute"===e||"fixed"===e)&&-1<f.inArray("auto",[n,j])?(q=m.position(),p=q.top,s=q.left):(p=parseFloat(n)||0,s=parseFloat(j)||0);
f.isFunction(c)&&(c=c.call(b,d,g));
null!=
c.top&&(r.top=c.top-g.top+p);
null!=c.left&&(r.left=c.left-g.left+s);
"using"in c?c.using.call(b,r):m.css(r)
}
};
f.fn.extend({
position:function(){
if(this[0]){
var b=this[0],c=this.offsetParent(),d=this.offset(),e=rc.test(c[0].nodeName)?{
top:0,left:0
}:c.offset();
return d.top-=parseFloat(f.css(b,"marginTop"))||0,d.left-=parseFloat(f.css(b,"marginLeft"))||0,e.top+=parseFloat(f.css(c[0],"borderTopWidth"))||0,e.left+=parseFloat(f.css(c[0],"borderLeftWidth"))||0,{
top:d.top-e.top,left:d.left-e.left
}
}
},offsetParent:function(){
return this.map(function(){
for(var b=
this.offsetParent||B.body;
b&&!rc.test(b.nodeName)&&"static"===f.css(b,"position");
)b=b.offsetParent;
return b||B.body
})
}
});
f.each({
scrollLeft:"pageXOffset",scrollTop:"pageYOffset"
},function(b,d){
var e=/Y/.test(d);
f.fn[b]=function(m){
return f.access(this,function(b,m,g){
var n=Cb(b);
if(g===c)return n?d in n?n[d]:n.document.documentElement[m]:b[m];
n?n.scrollTo(e?f(n).scrollLeft():g,e?g:f(n).scrollTop()):b[m]=g
},b,m,arguments.length,null)
}
});
f.each({
Height:"height",Width:"width"
},function(b,d){
f.each({
padding:"inner"+
b,content:d,"":"outer"+b
},function(e,m){
f.fn[m]=function(m,g){
var n=arguments.length&&(e||"boolean"!=typeof m),j=e||(!0===m||!0===g?"margin":"border");
return f.access(this,function(d,e,m){
var g;
return f.isWindow(d)?d.document.documentElement["client"+b]:9===d.nodeType?(g=d.documentElement,Math.max(d.body["scroll"+b],g["scroll"+b],d.body["offset"+b],g["offset"+b],g["client"+b])):m===c?f.css(d,e,m,j):f.style(d,e,m,j)
},d,n?m:c,n,null)
}
})
});
b.jQuery=b.$=f;
"function"==typeof define&&define.amd&&define.amd.jQuery&&
define("jquery",[],function(){
return f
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
ig.ua.mobile&&ig.game&&ig.game.resumeGame();
ig.game&&ig.game.unmute(!0)
},window.onblur=function(){
ig.game&&(ig.game.mute(!0),ig.game.engine&&"function"==typeof ig.game.engine.pauseGame&&ig.game.engine.pauseGame())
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
g++)if(e=c[g].e,c[g].m.length&&"object"===typeof c[g].m)for(var p=0,v=c[g].m.length;
p<v;
p++)if(d=c[g].m[p],""!==b.canPlayType(d)){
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
function b(b,g,j,p){
try{
var v=window.XDomainRequest?new XDomainRequest:new XMLHttpRequest,q;
switch(b){
case "single-metric-write":q=c+"/metric/write/"+d+"/"+g+"/"+j;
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
}v.onerror=
function(){
console.log(v.responseText)
};
v.onload=function(){
var b=JSON.parse(v.responseText);
p?(console.log("passing to callback ..."),p(b)):console.log(b)
};
window.XDomainRequest?v.open("GET",q):v.open("GET",q,!0);
v.send()
}catch(x){
console.log(x)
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
}catch(j){
console.log(j)
}
},Read:function(c,d,j){
var p="";
for(i=0;
i<c.length;
i++)p+="metric_name=",p+=c[i],i!=c.length-1&&(p+="&");
p+=j?"&rank_ascending=yes":"&rank_ascending=no";
console.log(p);
b("multi-metric-read",p,0,d)
}
};
MarketJS.Player={

};
MarketJS.Player.Read={
Leaderboard:function(b,g,j){
b=c+"/read/player/game/leaderboard/"+b+"/"+g+
"/"+d;
g={

};
try{
$.get(b,g,j,"json")
}catch(p){
console.log(p)
}
}
};
MarketJS.Login={
Basic:function(b,g){
var j={

};
j.game_key=d;
j.login_method="basic";
for(var p in b)j[p]=b[p];
console.log("login payload:",j);
try{
$.post(c+"/login",j,g)
}catch(v){
console.log(v)
}
}
};
MarketJS.Leaderboard={
Write:function(b,g,j,p){
var v={

};
v.game_key=d;
v.player_key=b;
v.metric_name=g;
v.metric_value=j;
v.cumulative=p?"true":"false";
try{
$.post(c+"/write/leaderboard",v,function(b){
console.log("Response: "+b)
})
}catch(q){
console.log(q)
}
},
Read:function(c,d,j,p){
c="metric_name="+c+(d?"&rank_ascending=yes":"&rank_ascending=no");
c+="&metric_count=";
c+=j;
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
var c=v[b];
return"string"===typeof c?c:"\\u"+("0000"+b.charCodeAt(0).toString(16)).slice(-4)
})+'"':'"'+b+'"'
}function d(b,e){
var m,g,r,A,v=j,E,D=e[b];
D&&"object"===typeof D&&"function"===typeof D.toJSON&&(D=D.toJSON(b));
"function"===typeof q&&(D=q.call(e,b,D));
switch(typeof D){
case "string":return c(D);
case "number":return isFinite(D)?String(D):"null";
case "boolean":case "null":return String(D);

case "object":if(!D)return"null";
j+=p;
E=[];
if("[object Array]"===Object.prototype.toString.apply(D)){
A=D.length;
for(m=0;
m<A;
m+=1)E[m]=d(m,D)||"null";
r=0===E.length?"[]":j?"[\n"+j+E.join(",\n"+j)+"\n"+v+"]":"["+E.join(",")+"]";
j=v;
return r
}if(q&&"object"===typeof q){
A=q.length;
for(m=0;
m<A;
m+=1)g=q[m],"string"===typeof g&&(r=d(g,D))&&E.push(c(g)+(j?": ":":")+r)
}else for(g in D)Object.hasOwnProperty.call(D,g)&&(r=d(g,D))&&E.push(c(g)+(j?": ":":")+r);
r=0===E.length?"{

}":j?"{
\n"+j+E.join(",\n"+j)+"\n"+
v+"
}":"{
"+E.join(",")+"
}";
j=v;
return r
}
}"function"!==typeof Date.prototype.toJSON&&(Date.prototype.toJSON=function(){
return isFinite(this.valueOf())?this.getUTCFullYear()+"-"+b(this.getUTCMonth()+1)+"-"+b(this.getUTCDate())+"T"+b(this.getUTCHours())+":"+b(this.getUTCMinutes())+":"+b(this.getUTCSeconds())+"Z":null
},String.prototype.toJSON=Number.prototype.toJSON=Boolean.prototype.toJSON=function(){
return this.valueOf()
});
var e=/[\u0000\u00ad\u0600-\u0604\u070f\u17b4\u17b5\u200c-\u200f\u2028-\u202f\u2060-\u206f\ufeff\ufff0-\uffff]/g,
g=/[\\\"\x00-\x1f\x7f-\x9f\u00ad\u0600-\u0604\u070f\u17b4\u17b5\u200c-\u200f\u2028-\u202f\u2060-\u206f\ufeff\ufff0-\uffff]/g,j,p,v={
"\b":"\\b","\t":"\\t","\n":"\\n","\f":"\\f","\r":"\\r",'"':'\\"',"\\":"\\\\"
},q;
"function"!==typeof JSON.stringify&&(JSON.stringify=function(b,c,e){
var g;
p=j="";
if("number"===typeof e)for(g=0;
g<e;
g+=1)p+=" ";
else"string"===typeof e&&(p=e);
if((q=c)&&"function"!==typeof c&&("object"!==typeof c||"number"!==typeof c.length))throw Error("JSON.stringify");
return d("",{
"":b
})
});

"function"!==typeof JSON.parse&&(JSON.parse=function(b,c){
function d(b,e){
var g,n,j=b[e];
if(j&&"object"===typeof j)for(g in j)Object.hasOwnProperty.call(j,g)&&(n=d(j,g),void 0!==n?j[g]=n:delete j[g]);
return c.call(b,e,j)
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
var j="undefined"===typeof c.createGain?c.createGainNode():c.createGain();
j.gain.value=1;
j.connect(c.destination)
}var p=function(){
this._volume=1;
this._muted=!1;
this.usingWebAudio=d;
this.noAudio=e;
this._howls=[]
};
p.prototype={
volume:function(b){
b=
parseFloat(b);
if(0<=b&&1>=b){
this._volume=b;
d&&(j.gain.value=b);
for(var c in this._howls)if(this._howls.hasOwnProperty(c)&&!1===this._howls[c]._webAudio)for(b=0;
b<this._howls[c]._audioNode.length;
b++)this._howls[c]._audioNode[b].volume=this._howls[c]._volume*this._volume;
return this
}return d?j.gain.value:this._volume
},mute:function(){
this._setMuted(!0);
return this
},unmute:function(){
this._setMuted(!1);
return this
},_setMuted:function(b){
this._muted=b;
d&&(j.gain.value=b?0:this._volume);
for(var c in this._howls)if(this._howls.hasOwnProperty(c)&&
!1===this._howls[c]._webAudio)for(var e=0;
e<this._howls[c]._audioNode.length;
e++)this._howls[c]._audioNode[e].muted=b
}
};
var v=new p,p=null;
if(!e)var p=new Audio,q={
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
v._howls.push(this);
this.load()
};
x.prototype={
load:function(){
var d=this,g=null;
if(!e){
for(var j=0;
j<d._urls.length;
j++){
var p,x;
if(d._format)p=d._format;
else if(x=d._urls[j].toLowerCase().split("?")[0],p=
(p=x.match(/.+\.([^?]+)(\?|$)/))&&2<=p.length?p:x.match(/data\:audio\/([^?]+);
/))p=p[1];
else{
d.on("loaderror");
return
}if(q[p]){
g=d._urls[j];
break
}
}if(g){
d._src=g;
if(d._webAudio){
var E=g;
if(E in b)d._duration=b[E].duration,s(d);
else{
var D=new XMLHttpRequest;
D.open("GET",E,!0);
D.responseType="arraybuffer";
D.onload=function(){
c.decodeAudioData(D.response,function(c){
c&&(b[E]=c,s(d,c))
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
G.src=g;
G._pos=0;
G.preload="auto";
G.volume=v._muted?0:d._volume*v.volume();
b[g]=d;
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
},play:function(d,e){
var g=this;
"function"===typeof d&&(e=d);
if(!d||"function"===typeof d)d="_default";
if(!g._loaded)return g.on("load",function(){
g.play(d,e)
}),g;
if(!g._sprite[d])return"function"===typeof e&&e(),g;
g._inactiveNode(function(j){
j._sprite=d;
var q=0<j._pos?j._pos:g._sprite[d][0]/1E3,p=g._sprite[d][1]/1E3-j._pos,s=!(!g._loop&&!g._sprite[d][2]),x="string"===typeof e?e:
Math.round(Date.now()*Math.random())+"",G,P={
id:x,sprite:d,loop:s
};
G=setTimeout(function(){
!g._webAudio&&s&&g.stop(P.id,P.timer).play(d,P.id);
g._webAudio&&!s&&(g._nodeById(P.id).paused=!0,g._nodeById(P.id)._pos=0);
!g._webAudio&&!s&&g.stop(P.id,P.timer);
g.on("end",x)
},1E3*p);
g._onendTimer.push(G);
P.timer=g._onendTimer[g._onendTimer.length-1];
if(g._webAudio){
G=g._sprite[d][0]/1E3;
var L=g._sprite[d][1]/1E3;
j.id=x;
j.paused=!1;
G=[s,G,L];
L=g._nodeById(x);
L.bufferSource=c.createBufferSource();
L.bufferSource.buffer=
b[g._src];
L.bufferSource.connect(L.panner);
L.bufferSource.loop=G[0];
G[0]&&(L.bufferSource.loopStart=G[1],L.bufferSource.loopEnd=G[1]+G[2]);
L.bufferSource.playbackRate.value=g._rate;
g._playStart=c.currentTime;
j.gain.value=g._volume;
"undefined"===typeof j.bufferSource.start?j.bufferSource.noteGrainOn(0,q,p):j.bufferSource.start(0,q,p)
}else if(4===j.readyState)j.id=x,j.currentTime=q,j.muted=v._muted,j.volume=g._volume*v.volume(),setTimeout(function(){
j.play()
},0);
else{
g._clearEndTimer(G);
var za=d,na=
e,sa=function(){
g.play(za,na);
j.removeEventListener("canplaythrough",sa,!1)
};
j.addEventListener("canplaythrough",sa,!1);
return g
}g.on("play");
"function"===typeof e&&e(x);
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
b*v.volume());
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
var j=e?g._nodeById(e):g._activeNode();
j&&(g._pos3d=[b,c,d],j.panner.setPosition(b,c,d))
}
}else return g._pos3d;
return g
},fade:function(b,c,d,
e,g){
var j=this,q=Math.abs(b-c),p=b>c?"down":"up",q=q/0.01,s=d/q;
if(!j._loaded)return j.on("load",function(){
j.fade(b,c,d,e,g)
}),j;
j.volume(b,g);
for(var x=1;
x<=q;
x++)(function(){
var b=Math.round(1E3*(j._volume+("up"===p?0.01:-0.01)*x))/1E3;
setTimeout(function(){
j.volume(b,g);
b===c&&e&&e()
},s*x)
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
b[d].connect(j);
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
c=v._howls.indexOf(this);
null!==c&&0<=c&&v._howls.splice(c,1);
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
Howler:v,Howl:x
}
});
"undefined"!==typeof exports&&(exports.Howler=v,exports.Howl=x);
window.Howler=v;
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
var j=ig.$new("canvas");
j.width=b.width;
j.height=b.height;
var p=j.getContext("2d");
ig.System.SCALE.CRISP(j,p);
var v=ig.getVendorAttribute(p,"backingStorePixelRatio")||1;
ig.normalizeVendorAttribute(p,"getImageDataHD");
var E=b.width/v,D=b.height/v;
j.width=Math.ceil(E);
j.height=Math.ceil(D);
p.drawImage(b,
0,0,E,D);
return 1===v?p.getImageData(c,d,e,g):p.getImageDataHD(c,d,e,g)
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
ig.ua.touchDevice="ontouchstart"in b||b.navigator.msMaxTouchPoints;
ig.ua.mobile=
ig.ua.iOS||ig.ua.android||ig.ua.iOS6||ig.ua.winPhone||/mobile/i.test(navigator.userAgent)
},_initDOMReady:function(){
ig.modules["dom.ready"]?ig._execModules():(ig._boot(),ig.modules["dom.ready"]={
requires:[],loaded:!1,body:null
},ig._waitForOnload++,"complete"===document.readyState?ig._DOMReady():(document.addEventListener("DOMContentLoaded",ig._DOMReady,!1),b.addEventListener("load",ig._DOMReady,!1)))
}
};
for(var c=["ms","moz","webkit","o"],d=0;
d<c.length&&!b.requestAnimationFrame;
d++)b.requestAnimationFrame=
b[c[d]+"RequestAnimationFrame"];
if(b.requestAnimationFrame){
var e=1,g={

};
b.ig.setAnimation=function(c,d){
var j=e++;
g[j]=!0;
var m=function(){
g[j]&&(b.requestAnimationFrame(m,d),c())
};
b.requestAnimationFrame(m,d);
return j
};
b.ig.clearAnimation=function(b){
delete g[b]
}
}else b.ig.setAnimation=function(c){
return b.setInterval(c,1E3/60)
},b.ig.clearAnimation=function(c){
b.clearInterval(c)
};
var j=!1,p=/xyz/.test(function(){
xyz
})?/\bparent\b/:/.*/;
b.ig.Class=function(){

};
var v=function(b){
var c=this.prototype,
d={

},e;
for(e in b)"function"==typeof b[e]&&"function"==typeof c[e]&&p.test(b[e])?(d[e]=c[e],c[e]=function(b,c){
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
if(!j){
if(this.staticInstantiate){
var b=this.staticInstantiate.apply(this,arguments);
if(b)return b
}for(var c in this)"object"==typeof this[c]&&(this[c]=ig.copy(this[c]));
this.init&&this.init.apply(this,arguments)
}return this
}
var e=this.prototype;
j=!0;
var g=new this;
j=!1;
for(var n in c)g[n]="function"==typeof c[n]&&"function"==typeof e[n]&&p.test(c[n])?function(b,c){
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
d.inject=v;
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
for(var j=g.getContext("2d"),p=j.getImageData(0,0,c,d),v=0;
v<d;
v++)for(var q=0;
q<c;
q++){
var x=4*(Math.floor(v/b)*this.width+Math.floor(q/b)),s=4*(v*c+q);
p.data[s]=e.data[x];
p.data[s+1]=e.data[x+1];
p.data[s+2]=e.data[x+2];
p.data[s+3]=e.data[x+3]
}j.putImageData(p,0,0);
this.data=
g
},draw:function(b,c,d,e,g,j){
if(this.loaded){
var p=ig.system.scale;
g=(g?g:this.width)*p;
j=(j?j:this.height)*p;
ig.system.context.drawImage(this.data,d?d*p:0,e?e*p:0,g,j,ig.system.getDrawPos(b),ig.system.getDrawPos(c),g,j);
ig.Image.drawCount++
}
},drawTile:function(b,c,d,e,g,j,p){
g=g?g:e;
if(this.loaded&&!(e>this.width||g>this.height)){
var v=ig.system.scale,q=Math.floor(e*v),x=Math.floor(g*v),s=j?-1:1,m=p?-1:1;
if(j||p)ig.system.context.save(),ig.system.context.scale(s,m);
ig.system.context.drawImage(this.data,
Math.floor(d*e)%this.width*v,Math.floor(d*e/this.width)*g*v,q,x,ig.system.getDrawPos(b)*s-(j?q:0),ig.system.getDrawPos(c)*m-(p?x:0),q,x);
(j||p)&&ig.system.context.restore();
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
}var j=new Audio(e);
d&&(j.addEventListener("canplaythrough",function v(c){
j.removeEventListener("canplaythrough",v,!1);
d(b,!0,c)
},!1),j.addEventListener("error",function(c){
d(b,!0,c)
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

ig.module("impact.impact").requires("dom.ready","impact.loader","impact.system","impact.input","impact.sound").defines(function(){
ig.main=function(b,c,d,e,g,j,p){
ig.system=new ig.System(b,d,e,g,j||1);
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
for(var j in this.tiledef)j|0>this.lastSlope&&(this.lastSlope=j|0)
},trace:function(b,c,g,j,p,v){
var q={
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:b,y:c
},tile:{
x:0,y:0
}
},x=Math.ceil(Math.max(Math.abs(g),Math.abs(j))/this.tilesize);
if(1<x)for(var s=g/x,m=j/x,n=0;
n<x&&(s||m)&&!(this._traceStep(q,
b,c,s,m,p,v,g,j,n),b=q.pos.x,c=q.pos.y,q.collision.x&&(g=s=0),q.collision.y&&(j=m=0),q.collision.slope);
n++);
else this._traceStep(q,b,c,g,j,p,v,g,j,0);
return q
},_traceStep:function(b,c,g,j,p,v,q,x,s,m){
b.pos.x+=j;
b.pos.y+=p;
var n=0;
if(j){
var r=0<j?v:0,A=0>j?this.tilesize:0,n=Math.max(Math.floor(g/this.tilesize),0),M=Math.min(Math.ceil((g+q)/this.tilesize),this.height);
j=Math.floor((b.pos.x+r)/this.tilesize);
var E=Math.floor((c+r)/this.tilesize);
if(0<m||j==E||0>E||E>=this.width)E=-1;
if(0<=j&&j<this.width)for(var D=
n;
D<M&&!(-1!=E&&(n=this.data[D][E],1<n&&n<=this.lastSlope&&this._checkTileDef(b,n,c,g,x,s,v,q,E,D)));
D++)if(n=this.data[D][j],1==n||n>this.lastSlope||1<n&&this._checkTileDef(b,n,c,g,x,s,v,q,j,D)){
if(1<n&&n<=this.lastSlope&&b.collision.slope)break;
b.collision.x=!0;
b.tile.x=n;
c=b.pos.x=j*this.tilesize-r+A;
x=0;
break
}
}if(p){
r=0<p?q:0;
p=0>p?this.tilesize:0;
n=Math.max(Math.floor(b.pos.x/this.tilesize),0);
A=Math.min(Math.ceil((b.pos.x+v)/this.tilesize),this.width);
D=Math.floor((b.pos.y+r)/this.tilesize);

M=Math.floor((g+r)/this.tilesize);
if(0<m||D==M||0>M||M>=this.height)M=-1;
if(0<=D&&D<this.height)for(j=n;
j<A&&!(-1!=M&&(n=this.data[M][j],1<n&&n<=this.lastSlope&&this._checkTileDef(b,n,c,g,x,s,v,q,j,M)));
j++)if(n=this.data[D][j],1==n||n>this.lastSlope||1<n&&this._checkTileDef(b,n,c,g,x,s,v,q,j,D)){
if(1<n&&n<=this.lastSlope&&b.collision.slope)break;
b.collision.y=!0;
b.tile.y=n;
b.pos.y=D*this.tilesize-r+p;
break
}
}
},_checkTileDef:function(b,c,g,j,p,v,q,x,s,m){
var n=this.tiledef[c];
if(!n)return!1;
c=(n[2]-
n[0])*this.tilesize;
var r=(n[3]-n[1])*this.tilesize,A=n[4];
q=g+p+(0>r?q:0)-(s+n[0])*this.tilesize;
x=j+v+(0<c?x:0)-(m+n[1])*this.tilesize;
if(0<c*x-r*q){
if(0>p*-r+v*c)return A;
s=Math.sqrt(c*c+r*r);
m=r/s;
s=-c/s;
var M=q*m+x*s,n=m*M,M=s*M;
if(n*n+M*M>=p*p+v*v)return A||0.5>c*(x-v)-r*(q-p);
b.pos.x=g+p-n;
b.pos.y=j+v-M;
b.collision.slope={
x:c,y:r,nx:m,ny:s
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
var b=this.width*this.tilesize*ig.system.scale,c=this.height*this.tilesize*ig.system.scale,d=Math.ceil(b/this.chunkSize),e=Math.ceil(c/this.chunkSize);
this.preRenderedChunks=[];
for(var g=0;
g<e;
g++){
this.preRenderedChunks[g]=[];
for(var j=0;
j<d;
j++)this.preRenderedChunks[g][j]=this.preRenderChunk(j,g,j==d-1?b-j*this.chunkSize:this.chunkSize,g==e-1?c-g*this.chunkSize:this.chunkSize)
}
},preRenderChunk:function(b,
c,d,e){
var g=d/this.tilesize/ig.system.scale+1,j=e/this.tilesize/ig.system.scale+1,p=b*this.chunkSize/ig.system.scale%this.tilesize,v=c*this.chunkSize/ig.system.scale%this.tilesize;
b=Math.floor(b*this.chunkSize/this.tilesize/ig.system.scale);
c=Math.floor(c*this.chunkSize/this.tilesize/ig.system.scale);
var q=ig.$new("canvas");
q.width=d;
q.height=e;
d=ig.system.context;
ig.system.context=q.getContext("2d");
for(e=0;
e<g;
e++)for(var x=0;
x<j;
x++)if(e+b<this.width&&x+c<this.height){
var s=this.data[x+c][e+b];

s&&this.tiles.drawTile(e*this.tilesize-p,x*this.tilesize-v,s-1,this.tilesize)
}ig.system.context=d;
return q
},draw:function(){
this.tiles.loaded&&this.enabled&&(this.preRender?this.drawPreRendered():this.drawTiled())
},drawPreRendered:function(){
this.preRenderedChunks||this.preRenderMapToChunks();
var b=ig.system.getDrawPos(this.scroll.x),c=ig.system.getDrawPos(this.scroll.y);
this.repeat&&(b%=this.width*this.tilesize*ig.system.scale,c%=this.height*this.tilesize*ig.system.scale);
var d=Math.max(Math.floor(b/
this.chunkSize),0),e=Math.max(Math.floor(c/this.chunkSize),0),g=Math.ceil((b+ig.system.realWidth)/this.chunkSize),j=Math.ceil((c+ig.system.realHeight)/this.chunkSize),p=this.preRenderedChunks[0].length,v=this.preRenderedChunks.length;
this.repeat||(g=Math.min(g,p),j=Math.min(j,v));
for(var q=0;
e<j;
e++){
for(var x=0,s=d;
s<g;
s++){
var m=this.preRenderedChunks[e%v][s%p],n=-b+s*this.chunkSize-x,r=-c+e*this.chunkSize-q;
ig.system.context.drawImage(m,n,r);
ig.Image.drawCount++;
this.debugChunks&&(ig.system.context.strokeStyle=
"#f0f",ig.system.context.strokeRect(n,r,this.chunkSize,this.chunkSize));
this.repeat&&m.width<this.chunkSize&&n+m.width<ig.system.realWidth&&(x=this.chunkSize-m.width,g++)
}this.repeat&&m.height<this.chunkSize&&r+m.height<ig.system.realHeight&&(q=this.chunkSize-m.height,j++)
}
},drawTiled:function(){
for(var b=0,c=null,d=(this.scroll.x/this.tilesize).toInt(),e=(this.scroll.y/this.tilesize).toInt(),g=this.scroll.x%this.tilesize,j=this.scroll.y%this.tilesize,p=-g-this.tilesize,g=ig.system.width+this.tilesize-
g,v=ig.system.height+this.tilesize-j,q=-1,j=-j-this.tilesize;
j<v;
q++,j+=this.tilesize){
var x=q+e;
if(x>=this.height||0>x){
if(!this.repeat)continue;
x=0<x?x%this.height:(x+1)%this.height+this.height-1
}for(var s=-1,m=p;
m<g;
s++,m+=this.tilesize){
b=s+d;
if(b>=this.width||0>b){
if(!this.repeat)continue;
b=0<b?b%this.width:(b+1)%this.width+this.width-1
}if(b=this.data[x][b])(c=this.anims[b-1])?c.draw(m,j):this.tiles.drawTile(m,j,b-1,this.tilesize)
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

},g=Math.floor(d.pos.y/this.cellSize),j=Math.floor((d.pos.x+d.size.x)/this.cellSize)+1,p=Math.floor((d.pos.y+d.size.y)/this.cellSize)+1,v=Math.floor(d.pos.x/this.cellSize);
v<j;
v++)for(var q=g;
q<p;
q++)if(b[v])if(b[v][q]){
for(var x=b[v][q],s=0;
s<x.length;
s++)d.touches(x[s])&&!e[x[s].id]&&(e[x[s].id]=!0,ig.Entity.checkPair(d,x[s]));
x.push(d)
}else b[v][q]=[d];
else b[v]={

},b[v][q]=[d]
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
j=g.getContext("2d"),p=c.tiles.width*e,v=c.tiles.height*e,q=p/c.tilesize;
j.drawImage(c.tiles.data,0,0,p,v,0,0,q,v/c.tilesize);
j=ig.$new("canvas");
j.width=c.width*e;
j.height=c.height*e;
var x=j.getContext("2d");
ig.game.clearColor&&(x.fillStyle=ig.game.clearColor,x.fillRect(0,0,p,v));
for(v=p=0;
v<c.width;
v++)for(var s=0;
s<c.height;
s++)(p=c.data[s][v])&&x.drawImage(g,Math.floor((p-1)*e%q),Math.floor((p-1)*e/q)*e,e,e,v*e,s*e,e,e);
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
g.appendChild(j);
g.appendChild(q);
b.container.appendChild(g)
},afterRun:function(){
for(var b=ig.system.scale,c=0;
c<this.maps.length;
c++){
var d=this.maps[c],e=this.mapScreens[c];
if(d&&e){
var g=d.scroll.x/d.tilesize,j=d.scroll.y/d.tilesize;
d.repeat&&(g%=d.width,j%=d.height);
e.style.left=g*b+
"px";
e.style.top=j*b+"px"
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
var j=ig.$new("span");
j.className="ig_debug_legend";
j.appendChild(e);
j.appendChild(document.createTextNode(c+" ("));
j.appendChild(g);
j.appendChild(document.createTextNode("ms)"));
this.container.appendChild(j);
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
splash:new ig.Image("media/graphics/splash/splash.jpg"),loadingBg:new ig.Image("media/graphics/splash/loading-bg.png"),loadingBar:new ig.Image("media/graphics/splash/loading-bar.png"),loadingPointer:new ig.Image("media/graphics/splash/loading-pointer.png"),init:function(b,c){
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
this.splash.draw(0,0);
this.loadingBg.draw(32,570,0,0,419,31);
this.loadingBar.draw(32,570,0,0,419*this.status,31);
this.loadingPointer.draw(32+419*this.status-36,564)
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

},p={

},v=0,q=!1,x=!1,s=!1;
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
v=0;
-1==b.tweens.indexOf(this)&&b.tweens.push(this);
x=!0;
q=new ig.Timer;
for(var d in c)this.initEnd(d,c,j);
for(d in j)this.initStart(d,j,b,g),this.initDelta(d,p,b,j)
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
if(q.delta()<this.delay)return;
this.delay=0;
q.reset()
}if(this.paused||this.complete)return!1;
var c=(q.delta()+v)/this.duration,c=1<c?1:c,d=this.easing(c);
for(property in p)this.propUpdate(property,b,g,p,d);
if(1<=c){
if(0==this.loopNum||
!this.loop){
this.complete=!0;
if(this.onComplete)this.onComplete();
s&&s.start();
return!1
}if(this.loop==ig.Tween.Loop.Revert){
for(property in g)this.propSet(property,g,b);
v=0;
q.reset();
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
for(property in j)this.initDelta(property,p,b,j);
v=0;
q.reset();
-1!=this.loopNum&&this.loopNum--
}
}
};
this.pause=function(){
this.paused=!0;
v+=q.delta()
};
this.resume=function(){
this.paused=
!1;
q.reset()
};
this.stop=function(b){
b&&(this.loop=this.complete=this.paused=!1,v+=d,this.update());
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
resources:["media/audio/game/bgm-m.mp3","media/audio/game/bgm-m.ogg"],autoplay:"music",spritemap:{
music:{
start:0,end:10.613,loop:!0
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
ig.game.spawnEntity(EntityPointerSelector,50,50);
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
},scaleAnim:{
x:{
animOn:!1,initScale:1,currentScale:1,finalScale:1,step:0,timer:null
},y:{
animOn:!1,initScale:1,currentScale:1,finalScale:1,step:0,timer:null
}
},init:function(b,c,d){
this.parent(b,c,d);
this._offset.x=this.offset.x;
this._offset.y=this.offset.y;
this._size.x=this.size.x;
this._size.y=this.size.y;
this.setScale(this.scale.x,this.scale.y)
},
draw:function(){
var b=ig.system.context;
b.save();
b.translate(ig.system.getDrawPos(this.pos.x.round()-this.offset.x-ig.game.screen.x),ig.system.getDrawPos(this.pos.y.round()-this.offset.y-ig.game.screen.y));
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
this.pos.x+=(d-this.size.x)/2;
this.pos.y+=(e-this.size.y)/2
},setScaleAnim:function(b){
b&&(b.x&&(this.scaleAnim.x.animOn=b.x.animOn,this.scaleAnim.x.initScale=b.x.initScale,this.scaleAnim.x.currentScale=b.x.initScale,this.scaleAnim.x.finalScale=b.x.finalScale,this.scaleAnim.x.step=(this.scaleAnim.x.finalScale-this.scaleAnim.x.initScale)/
b.x.duration/60,this.scaleAnim.x.timer=new ig.Timer(b.x.duration)),b.y&&(this.scaleAnim.y.animOn=b.y.animOn,this.scaleAnim.y.initScale=b.y.initScale,this.scaleAnim.y.currentScale=b.y.initScale,this.scaleAnim.y.finalScale=b.y.finalScale,this.scaleAnim.y.step=(this.scaleAnim.y.finalScale-this.scaleAnim.y.initScale)/b.y.duration/60,this.scaleAnim.y.timer=new ig.Timer(b.y.duration)))
},update:function(){
if(this.scaleAnim.x.animOn||this.scaleAnim.y.animOn){
for(var b in this.scaleAnim){
var c=this.scaleAnim[b];

c.animOn?(c.currentScale+=c.step,c.timer&&0<c.timer.delta()&&(c.currentScale=c.finalScale,c.animOn=!1)):this.scaleAnim[b].currentScale="x"==b?this.scale.x:this.scale.y
}this.setScale(this.scaleAnim.x.currentScale,this.scaleAnim.y.currentScale)
}this.parent()
}
})
});
ig.baked=!0;

ig.module("plugins.entity-plus").requires("impact.entity").defines(function(){
ig.Entity.inject({
init:function(b,c,d){
this.parent(b,c,d);
this._pos={
x:this.pos.x,y:this.pos.y
}
},draw:function(){
var b=ig.system.context,c=ig.system.scale,d,e,g,j;
b.save();
this.parent();
ig.game.isDebug&&(b.strokeStyle="#ff0000",d=this.pos.x,e=this.pos.y,g=this.size.x,j=this.size.y,b.strokeRect(d*c,e*c,g*c,j*c));
b.restore()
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
c,d,e){
var g=ig.$new("div");
g.id=b;
document.body.appendChild(g);
$("#"+g.id).css("float","left");
$("#"+g.id).css("position","absolute");
if(ig.ua.mobile){
var j=window.innerHeight/mobileHeight,p=window.innerWidth/mobileWidth;
$("#"+g.id).css("left",this.pos.x*p);
$("#"+g.id).css("top",this.pos.y*j);
$("#"+g.id).css("width",this.size.x*p);
$("#"+g.id).css("height",this.size.y*j)
}else j=w/2-destW/2,p=h/2-destH/2,console.log(j,p),$("#"+g.id).css("left",j+this.pos.x*multiplier),$("#"+g.id).css("top",p+this.pos.y*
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
this.checkClickableLayer(b,_SETTINGS.Branding.Logo.Link,!0);
console.log("branding logo spawed ...")
},doesClickableLayerExist:function(b){
for(k in dynamicClickableEntityDivs)if(k==b)return!0;
return!1
},checkClickableLayer:function(b,
c,d){
"undefined"==typeof wm&&(this.doesClickableLayerExist(b)?(ig.game.showOverlay([b]),$("#"+b).find("[href]").attr("href",c)):this.createClickableOutboundLayer(b,c,"branding/invisible.png",d))
},createClickableOutboundLayer:function(b,c,d,e){
var g=ig.$new("div");
g.id=b;
document.body.appendChild(g);
$("#"+g.id).css("float","left");
$("#"+g.id).css("position","absolute");
if(ig.ua.mobile){
var j=window.innerHeight/mobileHeight,p=window.innerWidth/mobileWidth;
$("#"+g.id).css("left",this.pos.x*p);
$("#"+
g.id).css("top",this.pos.y*j);
$("#"+g.id).css("width",this.size.x*p);
$("#"+g.id).css("height",this.size.y*j)
}else j=w/2-destW/2,p=h/2-destH/2,console.log(j,p),$("#"+g.id).css("left",j+this.pos.x*multiplier),$("#"+g.id).css("top",p+this.pos.y*multiplier),$("#"+g.id).css("width",this.size.x*multiplier),$("#"+g.id).css("height",this.size.y*multiplier);
e?$("#"+g.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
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

ig.module("game.entities.opening-shield").requires("impact.entity").defines(function(){
EntityOpeningShield=ig.Entity.extend({
size:{
x:48,y:48
},move:0,mIconAnim:0,shieldAnim:0,titleAnim:0,shieldImage:new ig.Image("media/graphics/opening/shield.png"),mIconImage:new ig.Image("media/graphics/opening/m_icon.png"),titleImage:new ig.Image("media/graphics/opening/title.png"),init:function(b,c,d){
this.parent(b,c,d)
},ready:function(){
this.initTimer=new ig.Timer(0.1);
try{
ig.game.playSound("openingSound")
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
for(var e=0,g=1;
48>=g;
g+=1)b.lineTo(0+800*Math.cos(2*g*Math.PI/48),0+800*Math.sin(2*g*Math.PI/48)),e++,2==e&&(e=0,b.lineTo(0,0));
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
if(!ig.wm)if(_SETTINGS.DeveloperBranding.Splash.Enabled){
this.initTimer=new ig.Timer(0.1);
try{
ig.game.sfx.kittyopeningSound.play()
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
type:ig.Entity.TYPE.A,checkAgainst:ig.Entity.TYPE.B,isClicking:!1,isReleased:!1,isHovering:!1,isCanceled:!1,objectArray:[],lastObject:null,lastObjectReleased:!1,zIndex:-65535,check:function(b){
this.objectArray.push(b)
},click:function(b){
this.lastObject=b;
this.isHovering=!0;
this.isClicking&&"function"==typeof b.clicked&&(b.clicked(),this.lastObjectReleased=!1);
this.isReleased&&(this.isCanceled?
"function"===typeof b.canceled&&b.canceled():"function"===typeof b.released&&b.released(),this.lastObject=null,this.lastObjectReleased=!0);
!this.isClicking&&this.isReleased&&"function"==typeof b.hovered&&b.hovered()
},update:function(){
if(ig.ua.mobile){
var b=window.innerHeight/mobileHeight;
this.pos.x=ig.input.mouse.x/(window.innerWidth/mobileWidth)-this.size.x/2+ig.game.screen.x;
this.pos.y=ig.input.mouse.y/b-this.size.y/2
}else this.pos.x=ig.input.mouse.x/multiplier-this.size.x/2+ig.game.screen.x,this.pos.y=
ig.input.mouse.y/multiplier-this.size.y/2;
var b=null,c=-1;
for(a=this.objectArray.length-1;
-1<a;
a--)this.objectArray[a].zIndex>c&&(c=this.objectArray[a].zIndex,b=this.objectArray[a]);
b&&(this.click(b),this.objectArray=[]);
this.isHovering&&this.lastObject&&this.lastObject!=b&&"function"==typeof this.lastObject.mouseout&&(this.lastObject.mouseout(),this.isHovering=!1);
this.isReleased&&this.lastObject&&!this.lastObjectReleased&&(this.isCanceled=!0,this.click(this.lastObject));
this.isCanceled=!1;
this.isClicking=
ig.input.pressed("click");
this.isReleased=ig.input.released("click")
}
})
});
ig.baked=!0;
ig.module("game.entities.pointer-selector").requires("game.entities.pointer").defines(function(){
EntityPointerSelector=EntityPointer.extend({
zIndex:1E3,_wmDrawBox:!0,_wmBoxColor:"rgba(0, 0, 255, 0.7)",size:{
x:0,y:0
},init:function(b,c,d){
this.parent(b,c,d)
}
})
});
ig.baked=!0;

ig.module("game.entities.button-generic").requires("impact.entity").defines(function(){
EntityButtonGeneric=ig.Entity.extend({
size:{
x:20,y:20
},_size:{

},text:"",img:null,callback:null,bgAlpha:0.4,zIndex:99,enabled:!0,selected:!1,type:ig.Entity.TYPE.B,init:function(b,c,d){
this.parent(b,c,d);
this.bgColor=d&&d.bgColor?d.bgColor:!1;
this.size.x=d&&d.w?d.w:this.size.x;
this.size.y=d&&d.h?d.h:this.size.y;
this._size.x=this.size.x;
this._size.y=this.size.y;
this.text=d&&d.text?d.text:"";
this.callback=d&&d.callback?
d.callback:null;
if(this.img=d&&d.img?d.img:null)this.text=null,b=this.size.x,c=this.size.y,d.imgWidth&&(b=d.imgw),d.imgHeight&&(c=d.imgh),this.img=new ig.AnimationSheet(this.img,b,c),this.anims.selected=new ig.Animation(this.img,0,[0],!0),this.currentAnim=this.anims.selected,d.isTwoStates&&(this.anims.unselected=new ig.Animation(this.img,0,[1],!0),this.currentAnim=this.anims.unselected);
!ig.global.wm&&d&&d.isAnim&&(this.setScaleAnim({
y:{
animOn:!0,initScale:0,finalScale:1,duration:0.3
}
}),this.textTimer=
new ig.Timer(0.3));
d&&d.isMoreGames&&(this.isMoreGames=!0,"undefined"==typeof wm&&(_SETTINGS.MoreGames.Enabled?(d&&d.div_layer_name?(console.log("settings found ... using that div layer name"),d=d.div_layer_name):d="more-games",console.log("div_layer_name:",d),this.checkClickableLayer(d,_SETTINGS.MoreGames.Link,!0)):this.kill()))
},released:function(){
console.log("button released");
this.isClicking&&(console.log("this.callback",this.callback),this.enabled&&this.callback&&("string"==typeof this.callback?
eval(this.callback):this.callback.callback&&(console.log("calling callback function"),this.callback.callback(this))),ig.game.playSound("select"));
this.isClicking=!1
},clicked:function(){
console.log("button clicked");
this.isClicking=!0
},update:function(){
this.textTimer&&0<this.textTimer.delta()&&(this.textTimer=null);
if(this.isMoreGames)if(0!=this.tweens.length)this.isTweening=!0;
else if(this.isTweening)if(this.isTweening=!1,ig.ua.mobile){
var b=window.innerHeight/mobileHeight,c=window.innerWidth/mobileWidth;

$("div._outlink").css("left",this.pos.x*c);
$("div._outlink").css("top",this.pos.y*b);
$("div._outlink").css("width",this.size.x*c);
$("div._outlink").css("height",this.size.y*b)
}else b=document.getElementById("game").offsetLeft,c=document.getElementById("game").offsetTop,$("div._outlink").css("left",b+this.pos.x*multiplier),$("div._outlink").css("top",c+this.pos.y*multiplier),$("div._outlink").css("width",this.size.x*multiplier),$("div._outlink").css("height",this.size.y*multiplier);
this.parent()
},
draw:function(){
ig.global.wm&&"string"==typeof this.img&&(this.img=new ig.AnimationSheet(this.img,this.size.x,this.size.y),this.anims.idle=new ig.Animation(this.img,0,[0],!0),this.currentAnim=this.anims.idle);
var b=ig.system.context,c=ig.system.scale,d=this.pos.x-ig.game.screen.x,e=this.pos.y-ig.game.screen.y,g=this.size.x-1,j=this.size.y-1;
b.save();
this.bgColor&&(b.fillStyle="rgba(0,0,0,"+this.bgAlpha+")",b.fillRect(d*c,e*c,g*c,j*c));
this.text&&!this.textTimer&&(b.fillStyle="#ffffff",b.font=this.size.y/
2*c+"pt Futura",b.textAlign="center",b.textBaseline="middle",b.fillText(this.text,(d+g/2)*c,(e+j/2)*c));
this.parent();
b.restore()
},enable:function(){
this.enabled=!0;
this.isMoreGames&&$("div._outlink").show()
},disable:function(){
this.enabled=!1;
this.isMoreGames&&$("div._outlink").hide()
},select:function(){
this.selected=!0;
this.anims.selected&&(this.currentAnim=this.anims.selected)
},unselect:function(){
this.selected=!1;
this.anims.unselected&&(this.currentAnim=this.anims.unselected)
},doesClickableLayerExist:function(b){
for(k in dynamicClickableEntityDivs)if(k==
b)return console.log("clickable layer already exists ..."),!0;
console.log("doesnt exist yet ...");
return!1
},checkClickableLayer:function(b,c,d){
"undefined"==typeof wm&&(this.doesClickableLayerExist(b)?(ig.game.showOverlay([b]),$("#"+b).find("[href]").attr("href",c)):this.createClickableOutboundLayer(b,c,"media/graphics/misc/invisible.png",d))
},createClickableOutboundLayer:function(b,c,d,e){
var g=ig.$new("div");
g.id=b;
document.body.appendChild(g);
$("#"+g.id).addClass("_outlink");
$("#"+g.id).css("float",
"left");
$("#"+g.id).css("position","absolute");
if(ig.ua.mobile){
var j=window.innerHeight/mobileHeight,p=window.innerWidth/mobileWidth;
$("#"+g.id).css("left",this.pos.x*p);
$("#"+g.id).css("top",this.pos.y*j);
$("#"+g.id).css("width",this.size.x*p);
$("#"+g.id).css("height",this.size.y*j)
}else j=document.getElementById("game").offsetLeft,p=document.getElementById("game").offsetTop,$("#"+g.id).css("left",j+this.pos.x*multiplier),$("#"+g.id).css("top",p+this.pos.y*multiplier),$("#"+g.id).css("width",this.size.x*
multiplier),$("#"+g.id).css("height",this.size.y*multiplier);
e?$("#"+g.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>"):$("#"+g.id).html("<a href='"+c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>");
dynamicClickableEntityDivs[b]={

};
dynamicClickableEntityDivs[b].width=this.size.x*multiplier;
dynamicClickableEntityDivs[b].height=this.size.y*multiplier;
dynamicClickableEntityDivs[b].entity_pos_x=this.pos.x;
dynamicClickableEntityDivs[b].entity_pos_y=
this.pos.y
}
})
});
ig.baked=!0;
ig.module("game.entities.game-screen-click-handler").requires("impact.entity").defines(function(){
EntityGameScreenClickHandler=ig.Entity.extend({
enabled:!0,type:ig.Entity.TYPE.B,init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||(this.size={
x:480,y:640
},this.pos={
x:0,y:0
},this.zIndex=98)
},clicked:function(){
this.enabled&&this.callback&&this.callback.callback(this)
}
})
});
ig.baked=!0;

ig.module("game.entities.game-confirm-box").requires("impact.entity","game.entities.button-generic","game.entities.game-screen-click-handler").defines(function(){
EntityGameConfirmBox=ig.Entity.extend({
enabled:!0,size:{
x:424,y:310
},zIndex:998,animSheet:new ig.AnimationSheet("media/graphics/sprites/dialogue/frame.png",424,310),buttonYes:null,buttonNo:null,posYes:{
x:96,y:208
},posNo:{
x:280,y:208
},init:function(b,c,d){
this.parent(b,c,d);
this.currentAnim=new ig.Animation(this.animSheet,0,[0],!0);
this._enabled=
this.enabled;
this._pos={
x:this.pos.x,y:this.pos.y
};
this.clickCatcher=ig.game.spawnEntity(EntityGameScreenClickHandler,0,0);
this.clickCatcher.type=ig.Entity.TYPE.B;
this.clickCatcher.zIndex=997;
d.isAlert&&(this.posNo.x=this.size.x/2-29,this.posYes.x=480);
this.buttonYes=ig.game.spawnEntity(EntityButtonGeneric,this.pos.x+this.posYes.x,this.pos.y+this.posYes.y,{
name:"buttonYes",img:"media/graphics/sprites/dialogue/yes.png",zIndex:999,w:58,h:58
});
this.buttonNo=ig.game.spawnEntity(EntityButtonGeneric,this.pos.x+
this.posNo.x,this.pos.y+this.posNo.y,{
name:"buttonNo",img:"media/graphics/sprites/dialogue/no.png",zIndex:999,w:58,h:58
});
this.buttonYes.callback=this;
this.buttonNo.callback=this
},setText:function(b){
this.dialogueText=ig.game.spawnEntity(EntityTextGeneric,this.pos.x+this.size.x/2,this.pos.y+this.size.y/3,{
text:b,fontSize:20,fontColor:"#ffffff",textAlign:"center",zIndex:999
})
},callback:function(b){
console.log("confirm box",b.name);
"buttonYes"==b.name&&this.caller&&"function"==typeof this.caller.confirm&&
this.caller.confirm(this);
this.buttonYes.kill();
this.buttonNo.kill();
this.dialogueText.kill();
this.clickCatcher.kill();
this.kill()
}
})
});
var cbx;
function confirmBox(b,c){
cbx=ig.game.spawnEntity(EntityGameConfirmBox,28,200,{
caller:b
});
cbx.setText(c);
ig.game.sortEntitiesDeferred()
}function alertBox(b){
cbx=ig.game.spawnEntity(EntityGameConfirmBox,28,200,{
isAlert:!0
});
cbx.setText(b);
ig.game.sortEntitiesDeferred()
}ig.baked=!0;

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
},createClickableOutboundLayer:function(b,c,d,e){
var g=ig.$new("div");
g.id=b;
document.body.appendChild(g);
$("#"+g.id).css("float","left");
$("#"+g.id).css("width",this.size.x*multiplier);
$("#"+g.id).css("height",this.size.y*multiplier);
$("#"+g.id).css("position","absolute");
var j=w/2-destW/2,p=h/2-destH/2;

w==mobileWidth?($("#"+g.id).css("left",this.pos.x),$("#"+g.id).css("top",this.pos.y)):($("#"+g.id).css("left",j+this.pos.x*multiplier),$("#"+g.id).css("top",p+this.pos.y*multiplier));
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
type:"EntityOpeningKitty",x:508,y:212
}],layer:[]
}
});
ig.baked=!0;

ig.module("game.entities.game-layer").requires("impact.entity").defines(function(){
EntityGameLayer=ig.Entity.extend({
init:function(b,c,d){
this.parent(b,c,d);
d&&(this.img=d.img?new ig.Image(d.img):null,this.size.x=d.w?d.w:10,this.size.y=d.h?d.h:10,this.velX=d.velX?d.velX:null)
},update:function(){
ig.game.isPaused||(this.velX&&(this.pos.x<0-this.size.x&&(this.pos.x=0),this.pos.x-=this.velX),this.parent())
},draw:function(){
ig.global.wm&&"string"==typeof this.img&&(this.img=new ig.Image(this.img));
this.img&&
(this.img.draw(this.pos.x-ig.game.screen.x,this.pos.y-ig.game.screen.y),this.velX&&!ig.global.wm&&this.img.draw(this.pos.x+this.size.x-ig.game.screen.x,this.pos.y-ig.game.screen.y));
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.text-generic").requires("impact.entity").defines(function(){
EntityTextGeneric=ig.Entity.extend({
isIgFont:!1,igFontAlign:ig.Font.ALIGN.LEFT,size:{
x:40,y:40
},fontStyle:null,_text:"",text:"",textAlign:"",textBaseline:"",init:function(b,c,d){
this.parent(b,c,d);
this.fontStyle=this.fontStyle?this.fontStyle:"sans-serif";
this.fontSize=this.fontSize?this.fontSize:20;
this.fontColor=this.fontColor?this.fontColor:"#ffffff";
this.borderColor=this.borderColor?this.borderColor:null;
this.text=
"undefined"!=typeof this.text?this.text+"":"text";
this.textAlign=this.textAlign?this.textAlign:"left";
this.textBaseline=this.textBaseline?this.textBaseline:"top";
if(this.isIgFont)switch(this.font=new ig.Font("media/font/"+this.fontStyle+this.fontSize+"-"+this.fontColor.substring(1)+".png"),this.textAlign){
case "left":this.igFontAlign=ig.Font.ALIGN.LEFT;
break;
case "center":this.igFontAlign=ig.Font.ALIGN.CENTER;
break;
case "right":this.igFontAlign=ig.Font.ALIGN.RIGHT
}this.updateTempCanvas()
},ready:function(){

},
update:function(){
this._text!=this.text&&(this._text=this.text,this.updateTempCanvas());
this.parent()
},updateTempCanvas:function(){
var b=ig.system.scale,c=0;
this.text instanceof Array||(this.text=[this.text]);
this.tempCanvas=document.createElement("canvas");
this.tempCanvas.width=this.getWidth()*b+8;
this.tempCanvas.height=1.5*this.fontSize*this.text.length*b+8;
this.tempCtx=this.tempCanvas.getContext("2d");
this.tempCtx.fillStyle=this.fontColor;
this.tempCtx.font=this.fontSize*b+"pt "+this.fontStyle;

this.tempCtx.strokeStyle=this.borderColor;
this.tempCtx.textAlign="left";
this.tempCtx.textBaseline="top";
for(var d=0;
d<this.text.length;
d++)this.tempCtx.fillText(this.text[d],0,c),this.borderColor&&(this.tempCtx.lineWidth=1,this.tempCtx.strokeText(this.text[d],0,c)),c+=1.5*this.fontSize*b,console.log("y",c)
},draw:function(){
var b=ig.system.context,c=ig.system.scale,d=this.pos.x-ig.game.screen.x,e=this.pos.y-ig.game.screen.y;
b.save();
if(this.text)if(this.text instanceof Array||(this.text=[this.text]),
this.isIgFont)for(var g=0;
g<this.text.length;
g++)this.font.draw(this.text[g],d*c,e*c,this.igFontAlign),e+=this.fontSize*c;
else"center"==this.textAlign&&(d+=-this.getWidth()/2),"right"==this.textAlign&&(d+=-this.getWidth()),"bottom"==this.textBaseline&&(e+=-this.fontSize),"middle"==this.textBaseline&&(e+=-this.fontSize-2),b.drawImage(this.tempCanvas,d*c,e*c);
this.parent();
b.restore()
},getWidth:function(){
var b=ig.system.context;
b.font=this.fontSize*ig.system.scale+"pt "+this.fontStyle;
return b.measureText(this.text).width
}
})
});

ig.baked=!0;

ig.module("game.entities.game-inventory-item").requires("impact.entity").defines(function(){
EntityGameInventoryItem=ig.Entity.extend({
_pos:{
x:0,y:0
},size:{
x:126,y:150
},sizesmall:{
x:126,y:100
},sizetiny:{
x:55,y:55
},animSheets:{
top:new ig.AnimationSheet("media/graphics/sprites/item/top.png",126,150),hair:new ig.AnimationSheet("media/graphics/sprites/item/hair.png",126,150),shoes:new ig.AnimationSheet("media/graphics/sprites/item/shoes.png",126,100),skirt:new ig.AnimationSheet("media/graphics/sprites/item/skirt.png",126,
150),pants:new ig.AnimationSheet("media/graphics/sprites/item/pants.png",126,150),dress:new ig.AnimationSheet("media/graphics/sprites/item/dress.png",126,150)
},itemtype:"",itemid:-1,callback:null,zIndex:9,isEnabled:!0,isSelected:!1,bordercolor:"#ffdb4d",canvas:null,type:ig.Entity.TYPE.B,init:function(b,c,d){
this.parent(b,c,d);
this.canvas=document.createElement("canvas");
this.canvas.width=this.size.x;
this.canvas.height=this.size.y;
this._pos.x=b;
this._pos.y=c
},setItem:function(b,c){
this.itemid=c;
this.itemtype=
b;
"shoes"==this.itemtype&&(this.size.x=this.sizesmall.x,this.size.y=this.sizesmall.y);
"haircolor"==this.itemtype?(this.size.x=this.sizetiny.x,this.size.y=this.sizetiny.y,0==this.itemid&&(this.fillcolor="#2a2b2f"),1==this.itemid&&(this.fillcolor="#874215"),2==this.itemid&&(this.fillcolor="#ab4f29"),3==this.itemid&&(this.fillcolor="#fff6df"),this.currentAnim=null):this.currentAnim=new ig.Animation(this.animSheets[this.itemtype],0,[this.itemid],!0)
},clicked:function(){
this.isEnabled&&(this.isClicking=
!0)
},released:function(){
if(this.isEnabled){
if(this.isClicking){
var b=this.itemid;
this.isSelected&&(b=-1);
this.callback.unselectItems(-1!=this.itemtype.indexOf("hair")?this.itemtype:void 0);
-1!=b&&(this.isSelected=!0);
switch(this.itemtype){
case "top":this.callback.en.character.setTop(b);
break;
case "hair":this.callback.en.character.setHair(b);
break;
case "haircolor":this.callback.en.character.setHaircolor(b);
break;
case "skirt":this.callback.en.character.setSkirt(b);
break;
case "pants":this.callback.en.character.setPants(b);

break;
case "dress":this.callback.en.character.setDress(b);
break;
case "shoes":this.callback.en.character.setShoes(b)
}
}this.isClicking=!1
}
},update:function(){
this.isEnabled&&this.parent()
},draw:function(){
if(this.isEnabled&&(this.parent(),this.canvas)){
var b=this.canvas.getContext("2d"),c=2,d=2,e=ig.system.scale,g=this.size.x-4,j=this.size.y-4,p=0.1*g;
b.clearRect(0,0,this.size.x,this.size.y);
"haircolor"==this.itemtype&&(b.save(),b.beginPath(),b.moveTo(c+p,d),b.lineTo(c+g-p,d),b.quadraticCurveTo(c+g,
d,c+g,d+p),b.lineTo(c+g,d+j-p),b.quadraticCurveTo(c+g,d+j,c+g-p,d+j),b.lineTo(c+p,d+j),b.quadraticCurveTo(c,d+j,c,d+j-p),b.lineTo(c,d+p),b.quadraticCurveTo(c,d,c+p,d),b.lineWidth=4,b.strokeStyle="#ffffff",b.stroke(),b.fillStyle=this.fillcolor,b.fill(),b.restore());
this.isSelected&&(b.save(),b.beginPath(),b.moveTo(c+p,d),b.lineTo(c+g-p,d),b.quadraticCurveTo(c+g,d,c+g,d+p),b.lineTo(c+g,d+j-p),b.quadraticCurveTo(c+g,d+j,c+g-p,d+j),b.lineTo(c+p,d+j),b.quadraticCurveTo(c,d+j,c,d+j-p),b.lineTo(c,d+p),b.quadraticCurveTo(c,
d,c+p,d),b.lineWidth=4,b.strokeStyle=this.bordercolor,b.stroke(),b.restore());
c=this.pos.x-ig.game.screen.x;
d=this.pos.y-ig.game.screen.y;
ig.system.context.drawImage(this.canvas,c*e,d*e)
}
},enable:function(){
this.isEnabled=!0
},disable:function(){
this.isEnabled=!1
},select:function(){
this.isSelected=!0
},unselect:function(){
this.isSelected=!1
}
})
});
ig.baked=!0;

ig.module("game.entities.game-shop-item").requires("game.entities.game-inventory-item").defines(function(){
EntityGameShopItem=EntityGameInventoryItem.extend({
bordercolor:"#ffdb4d",init:function(b,c,d){
this.parent(b,c,d);
this.name="shopitems"
},clicked:function(){
1==this.coor&&this.parent()
},released:function(){
1==this.coor&&(this.isClicking&&confirmBox(this,"Buy this item for "+this.getPrice()+"?"),this.isClicking=!1)
},confirm:function(){
this.callback.callback(this)
},update:function(){
this._coor!=
this.coor&&(this._coor=this.coor,this.currentAnim.alpha=1==this.coor?1:0.5);
this.parent()
},draw:function(){
-1>this.coor||3<this.coor||this.parent()
},select:function(){

},unselect:function(){

},getPrice:function(){
var b=0;
switch(this.itemtype){
case "top":switch(this.itemid){
case 0:b=150;
break;
case 1:b=150;
break;
case 2:b=150;
break;
case 3:b=150
}break;
case "dress":switch(this.itemid){
case 0:b=500;
break;
case 1:b=500;
break;
case 2:b=500;
break;
case 3:b=500
}break;
case "skirt":switch(this.itemid){
case 0:b=250;

break;
case 1:b=250;
break;
case 2:b=250;
break;
case 3:b=250
}break;
case "pants":switch(this.itemid){
case 0:b=200;
break;
case 1:b=200;
break;
case 2:b=200;
break;
case 3:b=200;
break;
case 4:b=200
}break;
case "shoes":switch(this.itemid){
case 0:b=400;
break;
case 1:b=400;
break;
case 2:b=400;
break;
case 3:b=400;
break;
case 4:b=400
}
}return b
}
})
});
ig.baked=!0;

ig.module("game.entities.game-shop").requires("impact.entity","game.entities.game-shop-item","game.entities.pointer").defines(function(){
EntityGameShop=ig.Entity.extend({
en:{

},slots:[{
x:179,y:78,w:420,h:150,p:145,dragX:0,count:0
},{
x:179,y:266,w:420,h:150,p:145,dragX:0,count:0
},{
x:179,y:488,w:420,h:100,p:145,dragX:0,count:0
}],init:function(b,c,d){
this.parent(b,c,d)
},ready:function(){
if(!ig.global.wm){
ig.game.engine=this;
this.en={

};
this.en.character=ig.game.getEntityByName("character");
this.en.btnBack=
ig.game.getEntityByName("btnBack");
this.en.btnMute=ig.game.getEntityByName("btnMute");
this.en.pricetags=[ig.game.getEntityByName("priceTop"),ig.game.getEntityByName("priceBottom"),ig.game.getEntityByName("priceShoes")];
this.en.arrowTopLeft=ig.game.getEntityByName("arrowTopLeft");
this.en.arrowTopRight=ig.game.getEntityByName("arrowTopRight");
this.en.arrowMiddleLeft=ig.game.getEntityByName("arrowMiddleLeft");
this.en.arrowMiddleRight=ig.game.getEntityByName("arrowMiddleRight");
this.en.arrowBottomLeft=
ig.game.getEntityByName("arrowBottomLeft");
this.en.arrowBottomRight=ig.game.getEntityByName("arrowBottomRight");
for(var b in this.en)this.en.hasOwnProperty(b)&&this.en[b]&&(this.en[b].callback=this);
this.scoreMoney=ig.game.storage.get("scoreMoney");
this.en.currentMoney=ig.game.getEntityByName("currentMoney");
this.en.currentMoney.text=this.scoreMoney+"";
this.inventorytop=JSON.parse(ig.game.storage.get("inventorytop"));
this.inventorypants=JSON.parse(ig.game.storage.get("inventorypants"));
this.inventoryskirt=
JSON.parse(ig.game.storage.get("inventoryskirt"));
this.inventorydress=JSON.parse(ig.game.storage.get("inventorydress"));
this.inventoryshoes=JSON.parse(ig.game.storage.get("inventoryshoes"));
this.initItems()
}
},update:function(){
this.parent();
this.updateDragging()
},callback:function(b){
console.log("callback from",b.name);
var c=!1,d=!1;
switch(b.name){
case "btnBack":ig.game.director.jumpTo(LevelGame);
break;
case "shopitems":b.getPrice()>this.scoreMoney?alertBox("You cannot afford that!"):(this.scoreMoney-=
b.getPrice(),this.en.currentMoney.text=this.scoreMoney+"",ig.game.storage.set("scoreMoney",this.scoreMoney),this["inventory"+b.itemtype].push(b.itemid),ig.game.storage.set("inventory"+b.itemtype,"["+this["inventory"+b.itemtype].toString()+"]"),ig.game.director.reloadLevel());
break;
case "arrowTopLeft":case "arrowMiddleLeft":case "arrowBottomLeft":c=!0;
break;
case "arrowTopRight":case "arrowMiddleRight":case "arrowBottomRight":d=!0;
break;
case "arrowTopLeft":case "arrowTopRight":this.slotDragging=0;
break;

case "arrowMiddleLeft":case "arrowMiddleRight":this.slotDragging=1;
break;
case "arrowBottomLeft":case "arrowBottomRight":this.slotDragging=2
}if(d&&1!=this.en.shopItems[this.slotDragging][this.en.shopItems[this.slotDragging].length-1].coor){
for(b=0;
b<this.en.shopItems[this.slotDragging].length;
b++)if(d=this.en.shopItems[this.slotDragging][b])d.coor-=1;
this.updateDraggingReleasedPos()
}if(c&&1!=this.en.shopItems[this.slotDragging][0].coor){
for(b=0;
b<this.en.shopItems[this.slotDragging].length;
b++)if(d=
this.en.shopItems[this.slotDragging][b])d.coor+=1;
this.updateDraggingReleasedPos()
}
},initItems:function(){
if(this.en.shopItems)for(var b=0;
b<this.en.shopItems.length;
b++)for(var c=0;
c<this.en.shopItems[b].length;
c++)this.en.shopItems[b][c]&&this.en.shopItems[b][c].kill();
this.en.shopItems=[];
for(var d=[[{
type:"top",count:4
},{
type:"dress",count:4
}],[{
type:"skirt",count:4
},{
type:"pants",count:5
}],[{
type:"shoes",count:5
}]],e,g,j,p=0,b=0;
b<this.slots.length;
b++){
e=this.slots[b].x;
g=this.slots[b].y;
j=
this.slots[b].p;
this.slots[b].dragX=0;
this.en.shopItems[b]=[];
for(c=p=0;
c<d[b].length;
c++)for(var v=d[b][c],q=0;
q<v.count;
q++)-1==this["inventory"+v.type].indexOf(q)&&(this.en.shopItems[b][p]=ig.game.spawnEntity(EntityGameShopItem,e,g),this.en.shopItems[b][p].callback=this,this.en.shopItems[b][p].setItem(v.type,q),this.en.shopItems[b][p].coor=p+1,0==p&&(this.en.pricetags[b].text=""+this.en.shopItems[b][p].getPrice()),e+=j,p++,this.slots[b].count++)
}ig.game.sortEntitiesDeferred()
},updateDragging:function(){
if(!cbx){
var b=
ig.game.getEntitiesByType(EntityPointer)[0];
if(b.isClicking)for(var c=0;
c<this.slots.length;
c++)if(0<b.pos.x&&480>b.pos.x&&b.pos.y>this.slots[c].y&&b.pos.y<this.slots[c].y+this.slots[c].h){
this.isDraggingItems=!0;
this._startDragX=b.pos.x;
this.dragTimer=new ig.Timer(0.3);
this.slotDragging=c;
console.log("this._startDragX",this._startDragX,"slot",c);
break
}this.isDraggingItems&&(b.isReleased&&this.updateDraggingReleasedPos(),this.dragTimer&&this.updateDraggingPos())
}
},updateDraggingReleasedPos:function(){
console.log("updateDraggingReleasedPos");

this.isDraggingItems=!1;
var b=this.slotDragging;
if(this.en.shopItems[b]){
for(var c=0;
c<this.en.shopItems[b].length;
c++)if(this.en.shopItems[b][c]){
var d=this.en.shopItems[b][c];
d.tween({
pos:{
x:this.slots[b].x+this.slots[b].p*(d.coor-1)
}
},0.1).start();
1==d.coor&&(this.en.pricetags[b].text=""+d.getPrice())
}this.slots[b].dragX=(this.en.shopItems[b][0].coor-1)*this.slots[b].p;
this.dragTimer=null;
console.log("this.slots[i].dragX",this.slots[b].dragX)
}
},updateDraggingPos:function(){
var b=ig.game.getEntitiesByType(EntityPointer)[0],
c=this.slotDragging;
if(0<b.pos.x&&480>b.pos.x&&b.pos.y>this.slots[c].y&&b.pos.y<this.slots[c].y+this.slots[c].h){
b=b.pos.x-this._startDragX;
b>0*this.slots[c].p-this.slots[c].dragX?b=0*this.slots[c].p-this.slots[c].dragX:b<-this.slots[c].dragX-this.slots[c].p*(this.slots[c].count-1)&&(b=-this.slots[c].dragX-this.slots[c].p*(this.slots[c].count-1));
for(var d=0;
d<this.en.shopItems[c].length;
d++){
var e=this.en.shopItems[c][d];
e&&(e.pos.x=e._pos.x+this.slots[c].dragX+b,e.coor=Math.floor(e.pos.x/this.slots[c].p),
1==e.coor&&(this.en.pricetags[c].text=""+e.getPrice()),0<this.dragTimer.delta()&&(e.isClicking=!1))
}
}
}
})
});
ig.baked=!0;

ig.module("game.entities.game-arrow").requires("impact.entity","game.entities.pointer").defines(function(){
EntityGameArrow=ig.Entity.extend({
size:{
x:67,y:49
},arrowType:0,enabled:!0,type:ig.Entity.TYPE.B,animSheetL:new ig.AnimationSheet("media/graphics/sprites/arrow/left.png",67,49),animSheetR:new ig.AnimationSheet("media/graphics/sprites/arrow/right.png",67,49),init:function(b,c,d){
this.parent(b,c,d);
this.anims.leftarrow=new ig.Animation(this.animSheetL,0.1,[0,1,2,3,4,5,6,5,4,3,2,1]);
this.anims.rightarrow=
new ig.Animation(this.animSheetR,0.1,[0,1,2,3,4,5,6,5,4,3,2,1])
},update:function(){
this._arrowType!=this.arrowType&&(this._arrowType=this.arrowType,0==this.arrowType&&(this.currentAnim=this.anims.leftarrow),1==this.arrowType&&(this.currentAnim=this.anims.rightarrow));
this.parent()
},released:function(){
this.isClicking&&(this.enabled&&this.callback&&("string"==typeof this.callback?eval(this.callback):this.callback.callback&&this.callback.callback(this)),ig.game.playSound("select"));
this.isClicking=
!1
},clicked:function(){
this.isClicking=!0
}
})
});
ig.baked=!0;

ig.module("game.entities.button-mute").requires("game.entities.button-generic").defines(function(){
EntityButtonMute=EntityButtonGeneric.extend({
size:{
x:46,y:45
},noAnim:!0,mute:!1,init:function(b,c,d){
d.noAnim=!0;
this.parent(b,c,d);
this.animSheet=new ig.AnimationSheet("media/graphics/sprites/button/mutes.png",46,45);
this.anims.mutex=new ig.Animation(this.animSheet,0,[0],!0);
this.anims.muted=new ig.Animation(this.animSheet,0,[1],!0);
this.currentAnim=ig.game.isMuted?this.anims.muted:this.anims.mutex;

this.mute=ig.game.isMuted
},update:function(){
ig.game.isMuted!=this.mute&&(this.mute?ig.game.mute():ig.game.unmute());
this.parent()
},released:function(){
this.currentAnim=(this.mute=!this.mute)?this.anims.muted:this.anims.mutex;
this.mute?ig.game.mute():ig.game.unmute()
}
})
});
ig.baked=!0;

ig.module("game.levels.shop").requires("impact.image","game.entities.game-layer","game.entities.text-generic","game.entities.game-shop","game.entities.game-arrow","game.entities.button-generic","game.entities.button-mute").defines(function(){
LevelShop={
entities:[{
type:"EntityGameLayer",x:178,y:588,settings:{
img:"media/graphics/sprites/shop/pricebg.png",name:"priceShoesBg"
}
},{
type:"EntityGameLayer",x:178,y:232,settings:{
img:"media/graphics/sprites/shop/pricebg.png",name:"priceTopBg"
}
},{
type:"EntityTextGeneric",
x:432,y:12,settings:{
textAlign:"right",name:"currentMoney",fontColor:"#af7954"
}
},{
type:"EntityGameShop",x:480,y:0
},{
type:"EntityGameLayer",x:436,y:8,settings:{
img:"media/graphics/sprites/shop/money.png"
}
},{
type:"EntityGameLayer",x:178,y:416,settings:{
img:"media/graphics/sprites/shop/pricebg.png",name:"priceBottomBg"
}
},{
type:"EntityTextGeneric",x:242,y:232,settings:{
name:"priceTop",textAlign:"center",zIndex:3
}
},{
type:"EntityTextGeneric",x:242,y:588,settings:{
name:"priceShoes",textAlign:"center",zIndex:3
}
},
{
type:"EntityTextGeneric",x:242,y:416,settings:{
name:"priceBottom",textAlign:"center",zIndex:3
}
},{
type:"EntityGameArrow",x:32,y:528,settings:{
arrowType:0,zIndex:11,name:"arrowBottomLeft"
}
},{
type:"EntityGameArrow",x:384,y:528,settings:{
arrowType:1,zIndex:11,name:"arrowBottomRight"
}
},{
type:"EntityGameArrow",x:384,y:320,settings:{
arrowType:1,zIndex:11,name:"arrowMiddleRight"
}
},{
type:"EntityGameArrow",x:32,y:320,settings:{
arrowType:0,zIndex:11,name:"arrowMiddleLeft"
}
},{
type:"EntityGameArrow",x:32,y:140,
settings:{
arrowType:0,zIndex:11,name:"arrowTopLeft"
}
},{
type:"EntityGameArrow",x:384,y:140,settings:{
arrowType:1,zIndex:11,name:"arrowTopRight"
}
},{
type:"EntityButtonGeneric",x:8,y:8,settings:{
w:46,h:45,img:"media/graphics/sprites/button/back.png",name:"btnBack"
}
},{
type:"EntityButtonMute",x:60,y:8,settings:{
name:"btnMute",noAnim:!0
}
}],layer:[{
name:"background",width:30,height:40,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/shop/bg.png",repeat:!1,preRender:!0,distance:"1",tilesize:16,
foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],[31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60],[61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90],[91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,
146,147,148,149,150],[151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180],[181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200,201,202,203,204,205,206,207,208,209,210],[211,212,213,214,215,216,217,218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,267,268,269,
270],[271,272,273,274,275,276,277,278,279,280,281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300],[301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320,321,322,323,324,325,326,327,328,329,330],[331,332,333,334,335,336,337,338,339,340,341,342,343,344,345,346,347,348,349,350,351,352,353,354,355,356,357,358,359,360],[361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384,385,386,387,388,389,390],[391,392,
393,394,395,396,397,398,399,400,401,402,403,404,405,406,407,408,409,410,411,412,413,414,415,416,417,418,419,420],[421,422,423,424,425,426,427,428,429,430,431,432,433,434,435,436,437,438,439,440,441,442,443,444,445,446,447,448,449,450],[451,452,453,454,455,456,457,458,459,460,461,462,463,464,465,466,467,468,469,470,471,472,473,474,475,476,477,478,479,480],[481,482,483,484,485,486,487,488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,507,508,509,510],[511,512,513,514,515,516,
517,518,519,520,521,522,523,524,525,526,527,528,529,530,531,532,533,534,535,536,537,538,539,540],[541,542,543,544,545,546,547,548,549,550,551,552,553,554,555,556,557,558,559,560,561,562,563,564,565,566,567,568,569,570],[571,572,573,574,575,576,577,578,579,580,581,582,583,584,585,586,587,588,589,590,591,592,593,594,595,596,597,598,599,600],[601,602,603,604,605,606,607,608,609,610,611,612,613,614,615,616,617,618,619,620,621,622,623,624,625,626,627,628,629,630],[631,632,633,634,635,636,637,638,639,640,
641,642,643,644,645,646,647,648,649,650,651,652,653,654,655,656,657,658,659,660],[661,662,663,664,665,666,667,668,669,670,671,672,673,674,675,676,677,678,679,680,681,682,683,684,685,686,687,688,689,690],[691,692,693,694,695,696,697,698,699,700,701,702,703,704,705,706,707,708,709,710,711,712,713,714,715,716,717,718,719,720],[721,722,723,724,725,726,727,728,729,730,731,732,733,734,735,736,737,738,739,740,741,742,743,744,745,746,747,748,749,750],[751,752,753,754,755,756,757,758,759,760,761,762,763,764,
765,766,767,768,769,770,771,772,773,774,775,776,777,778,779,780],[781,782,783,784,785,786,787,788,789,790,791,792,793,794,795,796,797,798,799,800,801,802,803,804,805,806,807,808,809,810],[811,812,813,814,815,816,817,818,819,820,821,822,823,824,825,826,827,828,829,830,831,832,833,834,835,836,837,838,839,840],[841,842,843,844,845,846,847,848,849,850,851,852,853,854,855,856,857,858,859,860,861,862,863,864,865,866,867,868,869,870],[871,872,873,874,875,876,877,878,879,880,881,882,883,884,885,886,887,888,
889,890,891,892,893,894,895,896,897,898,899,900],[901,902,903,904,905,906,907,908,909,910,911,912,913,914,915,916,917,918,919,920,921,922,923,924,925,926,927,928,929,930],[931,932,933,934,935,936,937,938,939,940,941,942,943,944,945,946,947,948,949,950,951,952,953,954,955,956,957,958,959,960],[961,962,963,964,965,966,967,968,969,970,971,972,973,974,975,976,977,978,979,980,981,982,983,984,985,986,987,988,989,990],[991,992,993,994,995,996,997,998,999,1E3,1001,1002,1003,1004,1005,1006,1007,1008,1009,
1010,1011,1012,1013,1014,1015,1016,1017,1018,1019,1020],[1021,1022,1023,1024,1025,1026,1027,1028,1029,1030,1031,1032,1033,1034,1035,1036,1037,1038,1039,1040,1041,1042,1043,1044,1045,1046,1047,1048,1049,1050],[1051,1052,1053,1054,1055,1056,1057,1058,1059,1060,1061,1062,1063,1064,1065,1066,1067,1068,1069,1070,1071,1072,1073,1074,1075,1076,1077,1078,1079,1080],[1081,1082,1083,1084,1085,1086,1087,1088,1089,1090,1091,1092,1093,1094,1095,1096,1097,1098,1099,1100,1101,1102,1103,1104,1105,1106,1107,1108,
1109,1110],[1111,1112,1113,1114,1115,1116,1117,1118,1119,1120,1121,1122,1123,1124,1125,1126,1127,1128,1129,1130,1131,1132,1133,1134,1135,1136,1137,1138,1139,1140],[1141,1142,1143,1144,1145,1146,1147,1148,1149,1150,1151,1152,1153,1154,1155,1156,1157,1158,1159,1160,1161,1162,1163,1164,1165,1166,1167,1168,1169,1170],[1171,1172,1173,1174,1175,1176,1177,1178,1179,1180,1181,1182,1183,1184,1185,1186,1187,1188,1189,1190,1191,1192,1193,1194,1195,1196,1197,1198,1199,1200]]
}]
};
LevelShopResources=[new ig.Image("media/graphics/sprites/shop/bg.png")]
});

ig.baked=!0;

ig.module("game.entities.game-inventory").requires("impact.entity","game.entities.pointer","game.entities.game-inventory-item").defines(function(){
EntityGameInventory=ig.Entity.extend({
en:{

},itemStartPos:{
x:220,y:152,w:252,h:400
},itemDragY:0,TAB:{
HAIR:0,TOP:1,BOTTOM:2,SHOES:3
},currentTab:0,init:function(b,c,d){
this.parent(b,c,d)
},ready:function(){
if(!ig.global.wm){
ig.game.engine=this;
this.en={

};
this.en.character=ig.game.getEntityByName("character");
this.en.btnBack=ig.game.getEntityByName("btnBack");
this.en.btnMute=
ig.game.getEntityByName("btnMute");
this.en.tabHair=ig.game.getEntityByName("tabHair");
this.en.tabTop=ig.game.getEntityByName("tabTop");
this.en.tabBottom=ig.game.getEntityByName("tabBottom");
this.en.tabShoes=ig.game.getEntityByName("tabShoes");
for(var b in this.en)this.en.hasOwnProperty(b)&&this.en[b]&&(this.en[b].callback=this);
this.inventorytop=JSON.parse(ig.game.storage.get("inventorytop"));
this.inventoryhair=JSON.parse(ig.game.storage.get("inventoryhair"));
this.inventoryhaircolor=JSON.parse(ig.game.storage.get("inventoryhaircolor"));

this.inventorypants=JSON.parse(ig.game.storage.get("inventorypants"));
this.inventoryskirt=JSON.parse(ig.game.storage.get("inventoryskirt"));
this.inventorydress=JSON.parse(ig.game.storage.get("inventorydress"));
this.inventoryshoes=JSON.parse(ig.game.storage.get("inventoryshoes"))
}
},update:function(){
this.parent();
this.updateDragging()
},unselectItems:function(b){
if(this.en.currentTabItems)for(var c=0;
c<this.en.currentTabItems.length;
c++)("undefined"==typeof b||this.en.currentTabItems[c].itemtype==b)&&
this.en.currentTabItems[c]&&this.en.currentTabItems[c].unselect()
},callback:function(b){
switch(b.name){
case "btnBack":ig.game.director.jumpTo(LevelGame);
break;
case "tabHair":case "tabTop":case "tabBottom":case "tabShoes":this.switchTab(b.name)
}
},switchTab:function(b){
if(this.en.currentTabItems)for(var c=0;
c<this.en.currentTabItems.length;
c++)this.en.currentTabItems[c]&&this.en.currentTabItems[c].kill();
var d=[];
switch(b){
case "tabHair":this.currentTab=this.TAB.HAIR;
d=[{
type:"haircolor",count:4
},{
type:"hair",
count:4
}];
break;
case "tabTop":this.currentTab=this.TAB.TOP;
d=[{
type:"top",count:4
},{
type:"dress",count:4
}];
break;
case "tabBottom":this.currentTab=this.TAB.BOTTOM;
d=[{
type:"skirt",count:4
},{
type:"pants",count:5
}];
break;
case "tabShoes":this.currentTab=this.TAB.SHOES;
d=[{
type:"shoes",count:5
}];
break;
default:return
}this.en.currentTabItems=[];
for(var e=this.itemStartPos.x,g=this.itemStartPos.y,j=0,p=0;
p<d.length;
p++){
var v=0,q=0;
"haircolor"==d[p].type?(v=4,q=8):(v=2,q=0);
for(c=0;
c<d[p].count;
c++,j++)"hair"!=
d[p].type&&"haircolor"!=d[p].type&&-1==this["inventory"+d[p].type].indexOf(c)||(this.en.currentTabItems[j]=ig.game.spawnEntity(EntityGameInventoryItem,e,g),this.en.currentTabItems[j].callback=this,this.en.character[d[p].type]==c&&this.en.currentTabItems[j].select(),this.en.currentTabItems[j].setItem(d[p].type,c),0==(j+1)%v?(e=this.itemStartPos.x,g+=this.en.currentTabItems[j].size.y+q):e+=this.en.currentTabItems[j].size.x+q)
}this.en.tabHair.unselect();
this.en.tabTop.unselect();
this.en.tabBottom.unselect();

this.en.tabShoes.unselect();
this.en[b].select();
this.itemDragY=0;
ig.game.sortEntitiesDeferred()
},updateDragging:function(){
var b=ig.game.getEntitiesByType(EntityPointer)[0];
b.isClicking&&(this.isDraggingItems=!0,this._startDragY=b.pos.y,this.dragTimer=new ig.Timer(0.3));
if(this.isDraggingItems&&(b.isReleased&&(this.isDraggingItems=!1,this.itemDragY=this.itemDragY+b.pos.y-this._startDragY,this.dragTimer=null),this.dragTimer&&b.pos.x>this.itemStartPos.x&&(b.pos.x<this.itemStartPos.x+this.itemStartPos.w&&
b.pos.y>this.itemStartPos.y&&b.pos.y<this.itemStartPos.y+this.itemStartPos.h)&&(b=b.pos.y-this._startDragY,b>-this.itemDragY&&(b=-this.itemDragY),console.log("_draggedY",b,"this.itemDragY",this.itemDragY),this.en.currentTabItems)))for(var c=0;
c<this.en.currentTabItems.length;
c++)this.en.currentTabItems[c]&&(this.en.currentTabItems[c].pos.y=this.en.currentTabItems[c]._pos.y+this.itemDragY+b,0<this.dragTimer.delta()&&(this.en.currentTabItems[c].isClicking=!1))
}
})
});
ig.baked=!0;

ig.module("game.entities.game-character").requires("impact.entity").defines(function(){
EntityGameCharacter=ig.Entity.extend({
baseImg:new ig.Image("media/graphics/sprites/chara/base.png"),topImg:new ig.Image("media/graphics/sprites/chara/top.png"),hairImg:new ig.Image("media/graphics/sprites/chara/hair.png"),pantsImg:new ig.Image("media/graphics/sprites/chara/pants.png"),skirtImg:new ig.Image("media/graphics/sprites/chara/skirt.png"),dressImg:new ig.Image("media/graphics/sprites/chara/dress.png"),
shoesImg:new ig.Image("media/graphics/sprites/chara/shoes.png"),topProperty:{
x:0,y:72,w:130,h:152
},hairProperty:{
x:21,y:-22,w:79,h:119
},pantsProperty:{
x:10,y:178,w:89,h:261
},skirtProperty:{
x:-2,y:178,w:116,h:271
},dressProperty:{
x:-2,y:80,w:116,h:222
},shoesProperty:{
x:15,y:356,w:84,h:141
},top:-1,hair:-1,haircolor:0,pants:-1,skirt:-1,dress:-1,shoes:-1,init:function(b,c,d){
this.parent(b,c,d)
},ready:function(){
ig.global.wm||(ig.game.storage.initUnset("charatop",0),ig.game.storage.initUnset("charahair",
0),ig.game.storage.initUnset("charahaircolor",0),ig.game.storage.initUnset("charapants",0),ig.game.storage.initUnset("charaskirt",0),ig.game.storage.initUnset("charadress",0),ig.game.storage.initUnset("charashoes",0),this.setTop(ig.game.storage.get("charatop")),this.setHair(ig.game.storage.get("charahair")),this.setHaircolor(ig.game.storage.get("charahaircolor")),this.setPants(ig.game.storage.get("charapants")),this.setSkirt(ig.game.storage.get("charaskirt")),this.setDress(ig.game.storage.get("charadress")),
this.setShoes(ig.game.storage.get("charashoes")))
},update:function(){
this.parent()
},draw:function(){
var b=ig.system.context,c=this.pos.x-ig.game.screen.x,d=this.pos.y-ig.game.screen.y;
b.save();
this.baseImg.draw(c,d);
-1<this.pants&&this.pantsImg.drawTile(c+this.pantsProperty.x,d+this.pantsProperty.y,this.pants,this.pantsProperty.w,this.pantsProperty.h,!1,!1);
-1<this.shoes&&this.shoesImg.drawTile(c+this.shoesProperty.x,d+this.shoesProperty.y,this.shoes,this.shoesProperty.w,this.shoesProperty.h,!1,!1);

-1<this.skirt&&this.skirtImg.drawTile(c+this.skirtProperty.x,d+this.skirtProperty.y,this.skirt,this.skirtProperty.w,this.skirtProperty.h,!1,!1);
-1<this.dress&&this.dressImg.drawTile(c+this.dressProperty.x,d+this.dressProperty.y,this.dress,this.dressProperty.w,this.dressProperty.h,!1,!1);
-1<this.top&&this.topImg.drawTile(c+this.topProperty.x,d+this.topProperty.y,this.top,this.topProperty.w,this.topProperty.h,!1,!1);
-1<this.hair&&this.hairImg.drawTile(c+this.hairProperty.x,d+this.hairProperty.y,4*this.hair+
this.haircolor,this.hairProperty.w,this.hairProperty.h,!1,!1);
b.restore();
this.parent()
},setTop:function(b){
this.top=b;
ig.game.storage.set("charatop",b);
-1!=b&&this.setDress(-1)
},setHair:function(b){
-1==b&&(b=0);
this.hair=b;
ig.game.storage.set("charahair",b)
},setHaircolor:function(b){
-1==b&&(b=0);
this.haircolor=b;
ig.game.storage.set("charahaircolor",b)
},setPants:function(b){
this.pants=b;
ig.game.storage.set("charapants",b);
-1!=b&&(this.setSkirt(-1),this.setDress(-1))
},setSkirt:function(b){
this.skirt=
b;
ig.game.storage.set("charaskirt",b);
-1!=b&&(this.setPants(-1),this.setDress(-1))
},setDress:function(b){
this.dress=b;
ig.game.storage.set("charadress",b);
-1!=b&&(this.setTop(-1),this.setSkirt(-1),this.setPants(-1))
},setShoes:function(b){
this.shoes=b;
ig.game.storage.set("charashoes",b)
}
})
});
ig.baked=!0;

ig.module("game.levels.inventory").requires("impact.image","game.entities.game-inventory","game.entities.game-layer","game.entities.button-generic","game.entities.game-character","game.entities.button-mute").defines(function(){
LevelInventory={
entities:[{
type:"EntityGameInventory",x:480,y:0
},{
type:"EntityGameLayer",x:0,y:552,settings:{
img:"media/graphics/sprites/wardrobe/fg_btm.png",zIndex:10
}
},{
type:"EntityGameLayer",x:0,y:0,settings:{
img:"media/graphics/sprites/wardrobe/fg_top.png",zIndex:10
}
},{
type:"EntityButtonGeneric",
x:345,y:69,settings:{
zIndex:11,img:"media/graphics/sprites/wardrobe/tabs.png",w:68,h:71,imgw:136,isTwoStates:"true",name:"tabBottom"
}
},{
type:"EntityButtonGeneric",x:279,y:69,settings:{
zIndex:11,img:"media/graphics/sprites/wardrobe/tabs.png",w:68,h:71,imgw:136,isTwoStates:"true",name:"tabTop"
}
},{
type:"EntityButtonGeneric",x:411,y:69,settings:{
zIndex:11,img:"media/graphics/sprites/wardrobe/tabs.png",w:68,h:71,imgw:136,isTwoStates:"true",name:"tabShoes"
}
},{
type:"EntityGameCharacter",x:48,y:104,settings:{
name:"character",
zIndex:11
}
},{
type:"EntityButtonGeneric",x:212,y:69,settings:{
zIndex:11,img:"media/graphics/sprites/wardrobe/tabs.png",w:68,h:71,imgw:136,isTwoStates:"true",name:"tabHair"
}
},{
type:"EntityGameLayer",x:211,y:67,settings:{
img:"media/graphics/sprites/wardrobe/tabicons.png",zIndex:12
}
},{
type:"EntityButtonGeneric",x:8,y:8,settings:{
w:46,h:45,img:"media/graphics/sprites/button/back.png",name:"btnBack"
}
},{
type:"EntityButtonMute",x:60,y:8,settings:{
name:"btnMute",noAnim:!0
}
}],layer:[{
name:"background",width:30,
height:40,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/wardrobe/bg.png",repeat:!1,preRender:!0,distance:"1",tilesize:16,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],[31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60],[61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90],[91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,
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
LevelWardrobeResources=[new ig.Image("media/graphics/sprites/wardrobe/bg.png")]
});
ig.baked=!0;

ig.module("game.entities.game-date-dude").requires("impact.entity").defines(function(){
EntityGameDateDude=ig.Entity.extend({
img:new ig.Image("media/graphics/sprites/date/dudes.png"),size:{
x:184,y:519
},dudeId:0,details:[{
name:"DAMIEN BORST",age:33,prefHotness:500,prefStyle:500,sprite:0
},{
name:"JAMIE ROSS",age:29,prefHotness:1E3,prefStyle:1E3,sprite:1
},{
name:"OLIVIER DARRIEUX",age:28,prefHotness:2500,prefStyle:2500,sprite:0
},{
name:"VICTOR HERNANDEZ",age:24,prefHotness:3500,prefStyle:3500,sprite:1
},
{
name:"AARON POWLER",age:25,prefHotness:5500,prefStyle:5500,sprite:2
},{
name:"JEFF WINGS",age:27,prefHotness:8E3,prefStyle:8E3,sprite:2
}],init:function(b,c,d){
this.parent(b,c,d);
this._pos={

};
this._pos.x=this.pos.x;
this._pos.y=this.pos.y
},ready:function(){

},update:function(){
this.parent()
},draw:function(){
var b=ig.system.context,c=this.pos.x-ig.game.screen.x,d=this.pos.y-ig.game.screen.y,e=this.size.x,g=this.size.y;
b.save();
this.isBig&&(c/=1.5,d/=1.5,b.scale(1.5,1.5));
this.img.drawTile(c,d,this.details[this.dudeId].sprite,
e,g);
b.restore();
this.parent()
},getDetails:function(){
return this.details[this.dudeId]
}
})
});
ig.baked=!0;

ig.module("game.entities.game-date").requires("impact.entity","game.entities.game-date-dude","game.entities.pointer").defines(function(){
EntityGameDate=ig.Entity.extend({
en:{

},slots:[{
x:64,y:28,w:480,h:380,p:480,dragX:0,count:0
}],state:0,isDating:!1,init:function(b,c,d){
this.parent(b,c,d)
},ready:function(){
if(!ig.global.wm){
ig.game.engine=this;
this.en={

};
this.en.btnBack=ig.game.getEntityByName("btnBack");
this.en.btnDate=ig.game.getEntityByName("btnDate");
this.en.datePanel=ig.game.getEntityByName("datePanel");

this.en.character=ig.game.getEntityByName("character");
this.en.currentDude=ig.game.getEntityByName("currentDude");
this.en.datingBg=[];
this.en.datingBg[0]=ig.game.getEntityByName("datingBg1");
this.en.datingBg[1]=ig.game.getEntityByName("datingBg2");
this.en.datingBg[2]=ig.game.getEntityByName("datingBg3");
this.en.dudes=[ig.game.getEntityByName("dude1"),ig.game.getEntityByName("dude2"),ig.game.getEntityByName("dude3"),ig.game.getEntityByName("dude4"),ig.game.getEntityByName("dude5"),ig.game.getEntityByName("dude6")];

this.en.dudeName=ig.game.getEntityByName("dudeName");
this.en.dudeAge=ig.game.getEntityByName("dudeAge");
this.en.dudePrefHotness=ig.game.getEntityByName("dudePrefHotness");
this.en.dudePrefStyle=ig.game.getEntityByName("dudePrefStyle");
this.en.dialogue=ig.game.getEntityByName("dialogue");
this.en.dialogueText=ig.game.getEntityByName("dialogueText");
this.en.screenClicker=ig.game.getEntityByName("screenClicker");
this.en.screenClicker.type=!1;
this.en.arrowLeft=ig.game.getEntityByName("arrowLeft");
this.en.arrowRight=
ig.game.getEntityByName("arrowRight");
for(var b in this.en)this.en.hasOwnProperty(b)&&this.en[b]&&(this.en[b].callback=this);
item=this.en.dudes[0];
b=item.getDetails();
this.en.dudeName.text=b.name;
this.en.dudeAge.text=b.age;
this.en.dudePrefHotness.text=b.prefHotness;
this.en.dudePrefStyle.text=b.prefStyle;
this.en.scoreHotness=ig.game.getEntityByName("scoreHotness");
this.en.scoreStyle=ig.game.getEntityByName("scoreStyle");
this.scoreHotness=ig.game.storage.get("scoreHotness");
this.scoreStyle=ig.game.storage.get("scoreStyle");

this.en.scoreHotness.text=this.scoreHotness+"";
this.en.scoreStyle.text=this.scoreStyle+""
}
},update:function(){
this.parent();
this.isDating||this.updateDragging()
},callback:function(b){
console.log("callback from",b.name);
var c=!1,d=!1;
switch(b.name){
case "btnBack":ig.game.director.jumpTo(LevelGame);
break;
case "btnDate":this.en.currentDude.getDetails().prefHotness>this.scoreHotness||this.en.currentDude.getDetails().prefStyle>this.scoreStyle?alertBox("He is not interested in you, girl."):this.startDate();

break;
case "screenClicker":this.updateDate();
break;
case "arrowLeft":c=!0;
this.slotDragging=0;
break;
case "arrowRight":d=!0,this.slotDragging=0
}if(d&&0!=this.en.dudes[this.en.dudes.length-1].coor){
for(b=0;
b<this.en.dudes.length;
b++)if(d=this.en.dudes[b])d.coor-=1;
this.updateDraggingReleasedPos()
}if(c&&0!=this.en.dudes[0].coor){
for(b=0;
b<this.en.dudes.length;
b++)if(d=this.en.dudes[b])d.coor+=1;
this.updateDraggingReleasedPos()
}
},startDate:function(){
this.isDating=!0;
this.state=0;
this.en.screenClicker.type=
ig.Entity.TYPE.B;
this.en.character.pos.x=32;
this.en.currentDude.pos.x=280;
this.en.datingBg[0].pos.x=0;
this.en.dialogue.pos.x=128;
this.en.dialogueText.pos.x=180;
this.en.dialogueText.text=_STRINGS.Game.Date[0];
ig.game.sortEntitiesDeferred()
},updateDate:function(){
switch(this.state++){
case 0:this.en.datingBg[0].pos.x=480;
this.en.datingBg[1].pos.x=0;
this.en.dialogueText.text=_STRINGS.Game.Date[1];
break;
case 1:this.en.datingBg[1].pos.x=480;
this.en.datingBg[2].pos.x=0;
this.en.dialogueText.text=_STRINGS.Game.Date[2];

break;
default:this.endDate()
}
},endDate:function(){
this.isDating=!1;
this.en.screenClicker.type=!1;
this.en.character.pos.x=480;
this.en.currentDude.pos.x=480;
this.en.datingBg[0].pos.x=480;
this.en.datingBg[1].pos.x=480;
this.en.datingBg[2].pos.x=480;
this.en.dialogue.pos.x=480;
this.en.dialogueText.pos.x=480;
ig.game.sortEntitiesDeferred()
},updateDragging:function(){
if(!cbx){
var b=ig.game.getEntitiesByType(EntityPointer)[0];
if(b.isClicking)for(var c=0;
c<this.slots.length;
c++)if(0<b.pos.x&&b.pos.x<0+this.slots[c].w&&
b.pos.y>this.slots[c].y&&b.pos.y<this.slots[c].y+this.slots[c].h){
this.isDraggingItems=!0;
this._startDragX=b.pos.x;
this.dragTimer=new ig.Timer(0.3);
this.slotDragging=c;
console.log("this._startDragX",this._startDragX,"slot",c);
break
}this.isDraggingItems&&(b.isReleased&&this.updateDraggingReleasedPos(),this.dragTimer&&this.updateDraggingPos())
}
},updateDraggingReleasedPos:function(){
this.isDraggingItems=!1;
var b=this.slotDragging;
if(this.en.dudes){
for(var c=0;
c<this.en.dudes.length;
c++)if(this.en.dudes[c]){
var d=
this.en.dudes[c];
d.tween({
pos:{
x:this.slots[b].x+this.slots[b].p*d.coor
}
},0.1).start();
0==d.coor&&(this.en.currentDude.dudeId=d.dudeId,d=d.getDetails(),this.en.dudeName.text=d.name,this.en.dudeAge.text=d.age,this.en.dudePrefHotness.text=d.prefHotness,this.en.dudePrefStyle.text=d.prefStyle)
}this.slots[b].dragX=this.en.dudes[0].coor*this.slots[b].p;
this.dragTimer=null;
console.log("this.slots[i].dragX",this.slots[b].dragX)
}
},updateDraggingPos:function(){
var b=ig.game.getEntitiesByType(EntityPointer)[0],
c=this.slotDragging;
if(0<b.pos.x&&b.pos.x<0+this.slots[c].w&&b.pos.y>this.slots[c].y&&b.pos.y<this.slots[c].y+this.slots[c].h){
b=b.pos.x-this._startDragX;
console.log("_draggedX",b);
console.log("_draggedX+this.slots[i].dragX",b+this.slots[c].dragX);
b>-this.slots[c].dragX&&(b=-this.slots[c].dragX);
b<-this.slots[c].dragX-this.slots[c].p*(this.en.dudes.length-1)&&(b=-this.slots[c].dragX-this.slots[c].p*(this.en.dudes.length-1));
for(var d=0;
d<this.en.dudes.length;
d++){
var e=this.en.dudes[d];
if(e){
e.pos.x=
e._pos.x+this.slots[c].dragX+b;
e.coor=e.pos.x>0+e.size.x&&e.pos.x+e.size.x<480-e.size.x?0:Math.floor(e.pos.x/this.slots[c].p+0.5);
if(0==e.coor){
this.en.currentDude.dudeId=e.dudeId;
var g=e.getDetails();
this.en.dudeName.text=g.name;
this.en.dudeAge.text=g.age;
this.en.dudePrefHotness.text=g.prefHotness;
this.en.dudePrefStyle.text=g.prefStyle
}0<this.dragTimer.delta()&&(e.isClicking=!1)
}
}
}
}
})
});
ig.baked=!0;

ig.module("game.levels.date").requires("impact.image","game.entities.game-layer","game.entities.game-date-dude","game.entities.game-screen-click-handler","game.entities.text-generic","game.entities.game-date","game.entities.game-arrow","game.entities.button-generic","game.entities.game-character","game.entities.button-mute").defines(function(){
LevelDate={
entities:[{
type:"EntityGameLayer",x:440,y:44,settings:{
img:"media/graphics/sprites/date/style.png"
}
},{
type:"EntityGameDateDude",x:1504,y:28,settings:{
dudeId:3,
name:"dude4",isBig:"true"
}
},{
type:"EntityGameScreenClickHandler",x:480,y:16,settings:{
name:"screenClicker"
}
},{
type:"EntityTextGeneric",x:436,y:48,settings:{
name:"scoreStyle",textAlign:"right"
}
},{
type:"EntityGameDateDude",x:1024,y:28,settings:{
dudeId:2,name:"dude3",isBig:"true"
}
},{
type:"EntityGameDate",x:480,y:0
},{
type:"EntityGameDateDude",x:64,y:28,settings:{
dudeId:0,name:"dude1",isBig:"true"
}
},{
type:"EntityGameDateDude",x:544,y:28,settings:{
dudeId:1,name:"dude2",isBig:"true"
}
},{
type:"EntityGameLayer",
x:440,y:4,settings:{
img:"media/graphics/sprites/date/hotness.png"
}
},{
type:"EntityGameDateDude",x:2464,y:28,settings:{
dudeId:5,name:"dude6",isBig:"true"
}
},{
type:"EntityGameDateDude",x:1984,y:28,settings:{
dudeId:4,name:"dude5",isBig:"true"
}
},{
type:"EntityTextGeneric",x:436,y:4,settings:{
name:"scoreHotness",textAlign:"right"
}
},{
type:"EntityGameLayer",x:4,y:424,settings:{
name:"datePanel",img:"media/graphics/sprites/date/panel.png",zIndex:1
}
},{
type:"EntityTextGeneric",x:386,y:464,settings:{
textAlign:"center",
name:"dudeAge",zIndex:2,text:27
}
},{
type:"EntityTextGeneric",x:204,y:588,settings:{
textAlign:"center",name:"dudePrefStyle",zIndex:2,text:1E3
}
},{
type:"EntityTextGeneric",x:180,y:464,settings:{
textAlign:"center",name:"dudeName",zIndex:2,text:"DAMIEN BORST"
}
},{
type:"EntityTextGeneric",x:204,y:552,settings:{
textAlign:"center",name:"dudePrefHotness",zIndex:2,text:1E3
}
},{
type:"EntityGameArrow",x:12,y:224,settings:{
arrowType:0,zIndex:3,name:"arrowLeft"
}
},{
type:"EntityGameArrow",x:400,y:224,settings:{
arrowType:1,
zIndex:3,name:"arrowRight"
}
},{
type:"EntityButtonGeneric",x:336,y:528,settings:{
name:"btnDate",img:"media/graphics/sprites/date/date.png",w:101,h:100,zIndex:4
}
},{
type:"EntityGameLayer",x:-512,y:0,settings:{
name:"datingBg2",img:"media/graphics/sprites/date/placemovie.png",zIndex:20
}
},{
type:"EntityGameLayer",x:-536,y:0,settings:{
name:"datingBg3",img:"media/graphics/sprites/date/placediner.png",zIndex:20
}
},{
type:"EntityGameLayer",x:-480,y:0,settings:{
name:"datingBg1",img:"media/graphics/sprites/date/placepark.png",
zIndex:20
}
},{
type:"EntityGameLayer",x:-352,y:44,settings:{
name:"dialogue",img:"media/graphics/sprites/game/dialogue.png",zIndex:21
}
},{
type:"EntityTextGeneric",x:-300,y:52,settings:{
name:"dialogueText",fontSize:14,font:"AvantGar",fontColor:"#af7954",zIndex:22
}
},{
type:"EntityGameCharacter",x:-448,y:132,settings:{
name:"character",zIndex:22
}
},{
type:"EntityGameDateDude",x:-200,y:108,settings:{
zIndex:22,name:"currentDude"
}
},{
type:"EntityButtonGeneric",x:8,y:8,settings:{
w:46,h:45,img:"media/graphics/sprites/button/back.png",
name:"btnBack"
}
},{
type:"EntityButtonMute",x:60,y:8,settings:{
name:"btnMute",noAnim:!0
}
}],layer:[{
name:"background",width:30,height:40,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/date/bg.png",repeat:!1,preRender:!0,distance:"1",tilesize:16,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],[31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60],[61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,
76,77,78,79,80,81,82,83,84,85,86,87,88,89,90],[91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150],[151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180],[181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200,201,202,203,204,205,
206,207,208,209,210],[211,212,213,214,215,216,217,218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,267,268,269,270],[271,272,273,274,275,276,277,278,279,280,281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300],[301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320,321,322,323,324,325,326,327,328,329,
330],[331,332,333,334,335,336,337,338,339,340,341,342,343,344,345,346,347,348,349,350,351,352,353,354,355,356,357,358,359,360],[361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384,385,386,387,388,389,390],[391,392,393,394,395,396,397,398,399,400,401,402,403,404,405,406,407,408,409,410,411,412,413,414,415,416,417,418,419,420],[421,422,423,424,425,426,427,428,429,430,431,432,433,434,435,436,437,438,439,440,441,442,443,444,445,446,447,448,449,450],[451,452,
453,454,455,456,457,458,459,460,461,462,463,464,465,466,467,468,469,470,471,472,473,474,475,476,477,478,479,480],[481,482,483,484,485,486,487,488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,507,508,509,510],[511,512,513,514,515,516,517,518,519,520,521,522,523,524,525,526,527,528,529,530,531,532,533,534,535,536,537,538,539,540],[541,542,543,544,545,546,547,548,549,550,551,552,553,554,555,556,557,558,559,560,561,562,563,564,565,566,567,568,569,570],[571,572,573,574,575,576,
577,578,579,580,581,582,583,584,585,586,587,588,589,590,591,592,593,594,595,596,597,598,599,600],[601,602,603,604,605,606,607,608,609,610,611,612,613,614,615,616,617,618,619,620,621,622,623,624,625,626,627,628,629,630],[631,632,633,634,635,636,637,638,639,640,641,642,643,644,645,646,647,648,649,650,651,652,653,654,655,656,657,658,659,660],[661,662,663,664,665,666,667,668,669,670,671,672,673,674,675,676,677,678,679,680,681,682,683,684,685,686,687,688,689,690],[691,692,693,694,695,696,697,698,699,700,
701,702,703,704,705,706,707,708,709,710,711,712,713,714,715,716,717,718,719,720],[721,722,723,724,725,726,727,728,729,730,731,732,733,734,735,736,737,738,739,740,741,742,743,744,745,746,747,748,749,750],[751,752,753,754,755,756,757,758,759,760,761,762,763,764,765,766,767,768,769,770,771,772,773,774,775,776,777,778,779,780],[781,782,783,784,785,786,787,788,789,790,791,792,793,794,795,796,797,798,799,800,801,802,803,804,805,806,807,808,809,810],[811,812,813,814,815,816,817,818,819,820,821,822,823,824,
825,826,827,828,829,830,831,832,833,834,835,836,837,838,839,840],[841,842,843,844,845,846,847,848,849,850,851,852,853,854,855,856,857,858,859,860,861,862,863,864,865,866,867,868,869,870],[871,872,873,874,875,876,877,878,879,880,881,882,883,884,885,886,887,888,889,890,891,892,893,894,895,896,897,898,899,900],[901,902,903,904,905,906,907,908,909,910,911,912,913,914,915,916,917,918,919,920,921,922,923,924,925,926,927,928,929,930],[931,932,933,934,935,936,937,938,939,940,941,942,943,944,945,946,947,948,
949,950,951,952,953,954,955,956,957,958,959,960],[961,962,963,964,965,966,967,968,969,970,971,972,973,974,975,976,977,978,979,980,981,982,983,984,985,986,987,988,989,990],[991,992,993,994,995,996,997,998,999,1E3,1001,1002,1003,1004,1005,1006,1007,1008,1009,1010,1011,1012,1013,1014,1015,1016,1017,1018,1019,1020],[1021,1022,1023,1024,1025,1026,1027,1028,1029,1030,1031,1032,1033,1034,1035,1036,1037,1038,1039,1040,1041,1042,1043,1044,1045,1046,1047,1048,1049,1050],[1051,1052,1053,1054,1055,1056,1057,
1058,1059,1060,1061,1062,1063,1064,1065,1066,1067,1068,1069,1070,1071,1072,1073,1074,1075,1076,1077,1078,1079,1080],[1081,1082,1083,1084,1085,1086,1087,1088,1089,1090,1091,1092,1093,1094,1095,1096,1097,1098,1099,1100,1101,1102,1103,1104,1105,1106,1107,1108,1109,1110],[1111,1112,1113,1114,1115,1116,1117,1118,1119,1120,1121,1122,1123,1124,1125,1126,1127,1128,1129,1130,1131,1132,1133,1134,1135,1136,1137,1138,1139,1140],[1141,1142,1143,1144,1145,1146,1147,1148,1149,1150,1151,1152,1153,1154,1155,1156,
1157,1158,1159,1160,1161,1162,1163,1164,1165,1166,1167,1168,1169,1170],[1171,1172,1173,1174,1175,1176,1177,1178,1179,1180,1181,1182,1183,1184,1185,1186,1187,1188,1189,1190,1191,1192,1193,1194,1195,1196,1197,1198,1199,1200]]
}]
};
LevelDateResources=[new ig.Image("media/graphics/sprites/date/bg.png")]
});
ig.baked=!0;

ig.module("game.entities.game-gem").requires("impact.entity","game.entities.pointer").defines(function(){
EntityGameGem=ig.Entity.extend({
size:{
x:70,y:70
},coor:{
x:0,y:0
},poffset:{
x:0,y:0
},type:ig.Entity.TYPE.B,zIndex:30,isChecked:!1,animSheet:new ig.AnimationSheet("media/graphics/sprites/gem/gems-anims.png",70,70),animSheetMatchEnd:new ig.AnimationSheet("media/graphics/sprites/gem/match-end.png",70,70),animSheetMatchArr:[new ig.AnimationSheet("media/graphics/sprites/gem/match1.png",70,70),new ig.AnimationSheet("media/graphics/sprites/gem/match2.png",
70,70),new ig.AnimationSheet("media/graphics/sprites/gem/match3.png",70,70),new ig.AnimationSheet("media/graphics/sprites/gem/match4.png",70,70),new ig.AnimationSheet("media/graphics/sprites/gem/match5.png",70,70),new ig.AnimationSheet("media/graphics/sprites/gem/match6.png",70,70)],init:function(b,c,d){
this.parent(b,c,d);
this.moveTo(d.coor.x,d.coor.y);
this.setGem(d.gemId?d.gemId:0)
},ready:function(){

},setGem:function(b){
this.gemId=b;
this.anims.idle=new ig.Animation(this.animSheet,0.075,[6*this.gemId,
6*this.gemId,6*this.gemId,6*this.gemId,6*this.gemId,6*this.gemId,6*this.gemId,6*this.gemId,6*this.gemId,6*this.gemId,6*this.gemId,6*this.gemId,6*this.gemId,6*this.gemId,6*this.gemId,6*this.gemId,6*this.gemId,6*this.gemId,6*this.gemId,6*this.gemId,6*this.gemId,6*this.gemId,6*this.gemId,6*this.gemId,6*this.gemId,6*this.gemId,6*this.gemId+1,6*this.gemId+2,6*this.gemId+3,6*this.gemId+4,6*this.gemId+5]);
this.anims.matchend=new ig.Animation(this.animSheetMatchEnd,0.05,[0,1,2,3,4],!0);
this.anims.matching=
new ig.Animation(this.animSheetMatchArr[this.gemId],0.03,[0,1,2,3,4,5],!0);
this.currentAnim=this.anims.idle
},clicked:function(){
!this.isDragging&&ig.game.engine.startDrag(this)&&(this.isDragging=!0,this.poffset.x=ig.input.mouse.x-this.pos.x,this.poffset.y=ig.input.mouse.y-this.pos.y,this.zIndex++)
},canceled:function(){
this.released()
},released:function(){
ig.game.engine.stopDrag(this)&&(this.isDragging=!1,this.moveTo(this.coor.x,this.coor.y),this.zIndex--)
},update:function(){
if(this.isDragging){
var b=
ig.game.getEntitiesByType(EntityPointer)[0];
this.pos.x=b.pos.x-b.size.x/2-this.size.x/2;
this.pos.y=b.pos.y-b.size.y/2-this.size.y/2;
var b=ig.game.engine.BOARD_POS.x,c=ig.game.engine.BOARD_POS.y,d=ig.game.engine.BOARD_POS.x+ig.game.engine.GEM_WIDTH*(ig.game.engine.MAX_GEM.x-1),e=ig.game.engine.BOARD_POS.y+ig.game.engine.GEM_WIDTH*(ig.game.engine.MAX_GEM.y-1);
this.pos.x<b&&(this.pos.x=b);
this.pos.y<c&&(this.pos.y=c);
this.pos.x>d&&(this.pos.x=d);
this.pos.y>e&&(this.pos.y=e)
}this.currentAnim==this.anims.matching&&
0<this.currentAnim.loopCount&&(this.currentAnim=this.anims.matchend.rewind());
this.removeTimer&&0<this.removeTimer.delta()&&this.kill();
0>this.coor.y&&(this.currentAnim.alpha=-0.8/this.coor.y);
this.parent()
},draw:function(){
0>this.coor.y||this.parent()
},moveTo:function(b,c,d,e){
d?(this.pos.x=ig.game.engine.BOARD_POS.x+ig.game.engine.GEM_WIDTH*b,this.tween({
pos:{
y:ig.game.engine.BOARD_POS.y+ig.game.engine.GEM_WIDTH*c
},currentAnim:{
alpha:1
}
},0.1*(c-this.coor.y),{
easing:ig.Tween.Easing.Cubic.EaseIn
}).start()):
e?this.tween({
pos:{
x:ig.game.engine.BOARD_POS.x+ig.game.engine.GEM_WIDTH*b,y:ig.game.engine.BOARD_POS.y+ig.game.engine.GEM_WIDTH*c
}
},0.2,{
easing:ig.Tween.Easing.Cubic.EaseIn
}).start():(this.pos.x=ig.game.engine.BOARD_POS.x+ig.game.engine.GEM_WIDTH*b,this.pos.y=ig.game.engine.BOARD_POS.y+ig.game.engine.GEM_WIDTH*c);
this.coor={
x:b,y:c
}
},updateCoorByPos:function(b,c){
this.coor={
x:Math.floor((b-ig.game.engine.BOARD_POS.x)/ig.game.engine.GEM_WIDTH),y:Math.floor((c-ig.game.engine.BOARD_POS.y)/ig.game.engine.GEM_WIDTH)
}
},
remove:function(){
this.removeTimer=new ig.Timer(0.5);
this.currentAnim=this.anims.matching.rewind()
},getScore:function(){
return 5==this.gemId?ig.game.engine.SCORE.STYLE:4==this.gemId?ig.game.engine.SCORE.HOTNESS:ig.game.engine.SCORE.MONEY
}
})
});
ig.baked=!0;

ig.module("game.entities.game-engine").requires("impact.entity","game.levels.shop","game.levels.inventory","game.levels.date","game.entities.game-gem").defines(function(){
EntityGameEngine=ig.Entity.extend({
STATE:{
MENU:0,READY:1,PLAYING:2,PAUSED:3,RESULT:4,TUTORIAL:5
},SCORE:{
HOTNESS:0,STYLE:1,MONEY:2
},GEM_WIDTH:70,MAX_GEM:{
x:6,y:5
},BOARD_POS:{
x:30,y:282
},en:{

},state:0,stateTutorial:0,isStateInit:!1,isPaused:!1,scoreHotness:0,scoreStyle:0,scoreMoney:0,scoreSessionHotness:0,scoreSessionStyle:0,scoreSessionMoney:0,
isDragging:!1,isMatching:!1,initTimer:null,dropTimer:null,dragTimer:null,dragTime:5,gameTimer:null,gameTime:60,gemDragging:null,comboArray:[],init:function(b,c,d){
this.parent(b,c,d)
},ready:function(){
if(!ig.global.wm){
ig.game.engine=this;
this.setState(this.STATE.MENU);
this.en={

};
this.en.character=ig.game.getEntityByName("character");
this.en.btnPause=ig.game.getEntityByName("btnPause");
this.en.btnMute=ig.game.getEntityByName("btnMute");
this.en.frame=ig.game.getEntityByName("frame");
this.en.cover=ig.game.getEntityByName("cover");

this.en.dialogue=ig.game.getEntityByName("dialogue");
this.en.dialogueText=ig.game.getEntityByName("dialogueText");
this.en.panelTop=ig.game.getEntityByName("panel-top");
this.en.scoreTextHotness=ig.game.getEntityByName("scoreHotness");
this.en.scoreTextStyle=ig.game.getEntityByName("scoreStyle");
this.en.scoreTextMoney=ig.game.getEntityByName("scoreMoney");
this.en.timerbar=ig.game.getEntityByName("timerbar");
this.en.dti=ig.game.getEntityByName("dragTimerIndicator");
this.en.menuTitle=ig.game.getEntityByName("menuTitle");

this.en.menuBtnPlay=ig.game.getEntityByName("menuBtnPlay");
this.en.menuBtnShop=ig.game.getEntityByName("menuBtnShop");
this.en.menuBtnInventory=ig.game.getEntityByName("menuBtnInventory");
this.en.menuBtnMore=ig.game.getEntityByName("menuBtnMoregames");
this.en.menuBtnDate=ig.game.getEntityByName("menuBtnDate");
this.en.pausedCover=ig.game.getEntityByName("pausedCover");
this.en.pausedTitle=ig.game.getEntityByName("pausedTitle");
this.en.pausedBtnResume=ig.game.getEntityByName("pausedBtnResume");
this.en.pausedBtnHome=
ig.game.getEntityByName("pausedBtnHome");
this.en.pausedBtnRestart=ig.game.getEntityByName("pausedBtnRestart");
this.en.pausedBtnMore=ig.game.getEntityByName("pausedBtnMoregames");
for(var b=["pausedTitle","pausedBtnResume","pausedBtnHome","pausedBtnRestart","pausedBtnMore"],c=0;
c<b.length;
c++)entity=this.en[b[c]],entity.ignorePause=!0;
this.en.tutorialDimmer=ig.game.getEntityByName("tutorialDimmer");
this.en.tutorialClicker=ig.game.getEntityByName("tutorialClicker");
this.en.tutorialPoint=ig.game.getEntityByName("tutorialPoint");

this.en.tutorialDimmer.enabled=!1;
this.en.tutorialDimmer.zIndex=101;
this.en.tutorialClicker.zIndex=101;
this.en.tutorialClicker.type=null;
this.en.result=ig.game.getEntityByName("resultBg");
this.en.resultBtnOk=ig.game.getEntityByName("resultBtnOk");
this.en.resultScoreHotness=ig.game.getEntityByName("resultScoreHotness");
this.en.resultScoreStyle=ig.game.getEntityByName("resultScoreStyle");
this.en.resultScoreMoney=ig.game.getEntityByName("resultScoreMoney");
b=["result","resultScoreMoney","resultScoreStyle",
"resultScoreHotness","resultBtnOk"];
for(c=0;
c<b.length;
c++)entity=this.en[b[c]],entity.pos.x-=480,entity.pos.y+=640;
for(c in this.en)this.en.hasOwnProperty(c)&&this.en[c]&&(this.en[c].callback=this);
ig.game.storage.initUnset("tutordone",0);
this.isTutorDone=ig.game.storage.get("tutordone");
ig.game.storage.initUnset("inventorytop","[0]");
ig.game.storage.initUnset("inventoryhair","[0,1,2,3]");
ig.game.storage.initUnset("inventoryhaircolor","[0,1,2,3]");
ig.game.storage.initUnset("inventorypants","[0]");

ig.game.storage.initUnset("inventoryskirt","[]");
ig.game.storage.initUnset("inventorydress","[]");
ig.game.storage.initUnset("inventoryshoes","[0]");
ig.game.storage.initUnset("scoreHotness",0);
ig.game.storage.initUnset("scoreStyle",0);
ig.game.storage.initUnset("scoreMoney",0);
this.scoreHotness=ig.game.storage.get("scoreHotness");
this.scoreStyle=ig.game.storage.get("scoreStyle");
this.scoreMoney=ig.game.storage.get("scoreMoney");
this.en.scoreTextHotness.text=this.scoreHotness+"";
this.en.scoreTextStyle.text=
this.scoreStyle+"";
this.en.scoreTextMoney.text=this.scoreMoney+""
}
},update:function(){
switch(this.state){
case this.STATE.MENU:this.initState()&&this.initMenu();
this.isTutorDone||(this.setState(this.STATE.TUTORIAL),this.isTutorDone=1,ig.game.storage.set("tutordone",1));
break;
case this.STATE.TUTORIAL:this.initState()&&this.initTutorial();
break;
case this.STATE.READY:this.initState()&&(this.isPaused=!1,this.initBoard(),this.scoreSessionMoney=this.scoreSessionStyle=this.scoreSessionHotness=0,this.initTimer=
new ig.Timer(0.5),this.en.timerbar.progress=1);
this.initTimer&&0<this.initTimer.delta()&&(this.initTimer=null,this.setState(this.STATE.PLAYING));
break;
case this.STATE.PLAYING:this.initState()&&(this.gameTimer=new ig.Timer(this.gameTime),this.en.btnPause.tween({
pos:{
y:8
}
},0.5,{
easing:ig.Tween.Easing.Cubic.EaseIn
}).start(),this.en.btnMute.tween({
pos:{
y:-56
}
},0.5,{
easing:ig.Tween.Easing.Cubic.EaseIn
}).start());
if(this.isPaused)return;
this.gameTimer&&0>this.gameTimer.delta()&&(this.en.timerbar.progress=
-this.gameTimer.delta()/this.gameTime);
this.updateDragging();
this.updateMatching();
break;
case this.STATE.RESULT:this.initState()&&this.initResult()
}ig.game.sortEntitiesDeferred();
this.parent()
},draw:function(){
var b=ig.system.context;
b.save();
b.restore();
this.parent()
},setState:function(b){
this.state=b;
this.isStateInit=!0
},initState:function(){
return this.isStateInit?(this.isStateInit=!1,!0):!1
},callback:function(b){
switch(b.name){
case "menuBtnPlay":this.startGame();
_SETTINGS.API.Enabled&&_SETTINGS.API.Log.Events.InitializeGame&&
(console.log("Log events initialize game enabled"),this.API_LOG_EVENTS_INIT_GAME);
break;
case "resultBtnOk":this.setState(this.STATE.MENU);
break;
case "btnPause":this.pauseGame();
break;
case "pausedBtnResume":this.unpauseGame();
break;
case "pausedBtnHome":this.unpauseGame();
this.setState(this.STATE.RESULT);
_SETTINGS.API.Enabled&&_SETTINGS.API.Log.Events.EndGame&&(console.log("Log events end game enabled"),this.API_LOG_EVENTS_END_GAME);
break;
case "pausedBtnRestart":this.startGame();
this.unpauseGame();

break;
case "menuBtnShop":ig.game.director.jumpTo(LevelShop);
break;
case "menuBtnInventory":ig.game.director.jumpTo(LevelInventory);
break;
case "menuBtnDate":ig.game.director.jumpTo(LevelDate);
break;
case "tutorialClicker":this.updateTutorial()
}
},updateDragging:function(){
if(this.isDragging)if(this.dragTimer&&0<this.dragTimer.delta())this.dragTimer=null,this.gemDragging.released();
else{
var b=ig.game.getEntitiesByType(EntityPointer)[0],c=Math.floor((b.pos.x-this.BOARD_POS.x)/this.GEM_WIDTH),b=Math.floor((b.pos.y-
this.BOARD_POS.y)/this.GEM_WIDTH);
if(!(this.gemDragging.coor.x==c&&this.gemDragging.coor.y==b)&&!(0>c||c>=this.MAX_GEM.x||0>b||b>=this.MAX_GEM.y))this.en.gems[c][b].moveTo(this.gemDragging.coor.x,this.gemDragging.coor.y,!1,!0),this.en.gems[this.gemDragging.coor.x][this.gemDragging.coor.y]=this.en.gems[c][b],this.en.gems[c][b]=this.gemDragging,this.gemDragging.coor.x=c,this.gemDragging.coor.y=b
}
},updateMatching:function(){
if(this.isMatching){
for(var b=[],c=[],d=0;
d<this.MAX_GEM.x;
d++)for(var e=0;
e<
this.MAX_GEM.y;
e++){
var g=this.en.gems[d][e];
g.isChecked=!1
}for(d=0;
d<this.MAX_GEM.x;
d++)for(e=0;
e<this.MAX_GEM.y;
e++)g=this.en.gems[d][e],-1==$.inArray(g,b)&&(g=this.checkMatch(g),0<g.length&&(b=b.concat(g),this.comboArray.push(g),ig.game.playSound("bell")));
if(0<b.length){
for(d=0;
d<b.length;
d++){
var g=b[d],e=g.coor.x,j=g.coor.y;
this.en.gems[e][j]=null;
g.remove();
c[e]||(c[e]=0);
--c[e];
g=ig.game.spawnEntity(EntityGameGem,0,0,{
coor:{
x:e,y:c[e]
}
});
g.setGem(Math.floor(6*Math.random()));
this.en.gems[e][c[e]]=
g
}this.dropTimer=new ig.Timer(0.5)
}this.isMatching=!1
}else if(this.dropTimer){
if(0<this.dropTimer.delta()){
for(d=0;
d<this.MAX_GEM.x;
d++)for(e=this.MAX_GEM.y-1;
e>=-this.MAX_GEM.y;
e--)if(!this.en.gems[d][e]&&0<=e&&e>-this.MAX_GEM.y){
for(j=e;
!this.en.gems[d][--j]&&j>=-this.MAX_GEM.y;
);
this.en.gems[d][j]&&(this.en.gems[d][j].moveTo(d,e,!0),this.en.gems[d][e]=this.en.gems[d][j],this.en.gems[d][j]=null)
}this.dropTimer=null;
this.dropAnimTimer=new ig.Timer(0.1*-j)
}
}else this.dropAnimTimer?0<this.dropAnimTimer.delta()&&
(this.dropAnimTimer=null,this.isMatching=!0):0<this.comboArray.length?(this.addScore(this.comboArray),this.comboArray=[]):this.gameTimer&&0<this.gameTimer.delta()?(this.isDragging?this.gemDragging.released():this.setState(this.STATE.RESULT),this.gameTimer=null):this.gameTimer||this.setState(this.STATE.RESULT)
},pauseGame:function(){
if(this.state==this.STATE.PLAYING){
for(var b="pausedCover pausedTitle pausedBtnResume pausedBtnHome pausedBtnRestart pausedBtnMore".split(" "),c=0;
c<b.length;
c++)entity=
this.en[b[c]],entity.tween({
pos:{
y:entity._pos.y-400
}
},0.5,{
easing:ig.Tween.Easing.Cubic.EaseIn
}).start(),"function"==typeof entity.enable&&entity.enable();
this.en.btnPause.tween({
pos:{
y:-56
}
},0.5,{
easing:ig.Tween.Easing.Cubic.EaseIn
}).start();
this.en.btnMute.tween({
pos:{
y:8
}
},0.5,{
easing:ig.Tween.Easing.Cubic.EaseIn
}).start();
this.isPaused=!0;
this.gameTimer.pause()
}
},unpauseGame:function(){
for(var b="pausedCover pausedTitle pausedBtnResume pausedBtnHome pausedBtnRestart pausedBtnMore".split(" "),
c=0;
c<b.length;
c++)entity=this.en[b[c]],entity.tween({
pos:{
y:entity._pos.y
}
},0.5,{
easing:ig.Tween.Easing.Cubic.EaseIn
}).start(),"function"==typeof entity.disable&&entity.disable();
this.en.btnPause.tween({
pos:{
y:8
}
},0.5,{
easing:ig.Tween.Easing.Cubic.EaseIn
}).start();
this.en.btnMute.tween({
pos:{
y:-56
}
},0.5,{
easing:ig.Tween.Easing.Cubic.EaseIn
}).start();
this.isPaused=!1;
this.gameTimer.unpause()
},startGame:function(){
for(var b="cover menuTitle menuBtnPlay menuBtnShop menuBtnInventory menuBtnDate menuBtnMore".split(" "),
c=0;
c<b.length;
c++)entity=this.en[b[c]],entity.tween({
pos:{
y:entity._pos.y+640
}
},0.5,{
easing:ig.Tween.Easing.Cubic.EaseIn
}).start(),"function"==typeof entity.disable&&entity.disable();
this.updateDialogue(_STRINGS.Game.Playing);
this.setState(this.STATE.READY)
},initMenu:function(){
for(var b="cover menuTitle menuBtnPlay menuBtnShop menuBtnInventory menuBtnDate menuBtnMore".split(" "),c=0;
c<b.length;
c++)entity=this.en[b[c]],entity.tween({
pos:{
y:entity._pos.y
}
},0.5,{
easing:ig.Tween.Easing.Cubic.EaseIn
}).start(),
"function"==typeof entity.enable&&entity.enable();
b=["result","resultScoreMoney","resultScoreStyle","resultScoreHotness","resultBtnOk"];
for(c=0;
c<b.length;
c++)entity=this.en[b[c]],entity.tween({
pos:{
y:entity._pos.y+640
}
},0.5,{
easing:ig.Tween.Easing.Cubic.EaseIn
}).start(),"function"==typeof entity.disable&&entity.disable();
this.en.btnPause.tween({
pos:{
y:-56
}
},0.5,{
easing:ig.Tween.Easing.Cubic.EaseIn
}).start();
this.en.btnMute.tween({
pos:{
y:8
}
},0.5,{
easing:ig.Tween.Easing.Cubic.EaseIn
}).start();
this.updateDialogue(_STRINGS.Game.Welcome[Math.round(Math.random(_STRINGS.Game.Welcome.length-
1))])
},initResult:function(){
this.en.btnPause.tween({
pos:{
y:-56
}
},0.5,{
easing:ig.Tween.Easing.Cubic.EaseIn
}).start();
this.en.btnMute.tween({
pos:{
y:8
}
},0.5,{
easing:ig.Tween.Easing.Cubic.EaseIn
}).start();
for(var b=["result","resultScoreMoney","resultScoreStyle","resultScoreHotness","resultBtnOk"],c=0;
c<b.length;
c++)entity=this.en[b[c]],entity.tween({
pos:{
y:entity._pos.y
}
},0.5,{
easing:ig.Tween.Easing.Cubic.EaseIn
}).start(),"function"==typeof entity.enable&&entity.enable();
this.en.btnMute.tween({
pos:{
y:8
}
},
0.5,{
easing:ig.Tween.Easing.Cubic.EaseIn
}).start();
this.en.resultScoreMoney.text="+"+this.scoreSessionMoney;
this.en.resultScoreStyle.text="+"+this.scoreSessionStyle;
this.en.resultScoreHotness.text="+"+this.scoreSessionHotness;
this.scoreMoney+=this.scoreSessionMoney;
this.scoreStyle+=this.scoreSessionStyle;
this.scoreHotness+=this.scoreSessionHotness;
ig.game.storage.set("scoreMoney",this.scoreMoney);
ig.game.storage.set("scoreStyle",this.scoreStyle);
ig.game.storage.set("scoreHotness",this.scoreHotness);

this.en.scoreTextHotness.text=this.scoreHotness+"";
this.en.scoreTextStyle.text=this.scoreStyle+"";
this.en.scoreTextMoney.text=this.scoreMoney+"";
this.updateDialogue(_STRINGS.Game.EndGame)
},initTutorial:function(){
this.en.tutorialClicker.type=ig.Entity.TYPE.B;
this.en.tutorialDimmer.enabled=!0;
this.en.character._zIndex=this.en.character.zIndex;
this.en.character.zIndex=102;
this.en.dialogue._zIndex=this.en.dialogue.zIndex;
this.en.dialogue.zIndex=103;
this.en.dialogueText._zIndex=this.en.dialogueText.zIndex;

this.en.dialogueText.zIndex=104;
this.en.dialogueText.text=_STRINGS.Game.Tutorial.Welcome
},updateTutorial:function(){
switch(this.stateTutorial++){
case 0:this.en.tutorialDimmer.zIndex=14;
this.en.character.zIndex=15;
this.en.dialogueText.text=_STRINGS.Game.Tutorial.Shop;
this.en.tutorialPoint.pos={
x:108,y:560
};
break;
case 1:this.en.dialogueText.text=_STRINGS.Game.Tutorial.Inventory;
this.en.tutorialPoint.pos={
x:180,y:560
};
break;
case 2:this.en.dialogueText.text=_STRINGS.Game.Tutorial.Date;
this.en.tutorialPoint.pos=
{
x:356,y:536
};
break;
case 3:this.en.dialogueText.text=_STRINGS.Game.Tutorial.Game;
this.en.tutorialPoint.pos={
x:208,y:476
};
break;
case 4:for(var b="cover menuTitle menuBtnPlay menuBtnShop menuBtnInventory menuBtnDate menuBtnMore".split(" "),c=0;
c<b.length;
c++)entity=this.en[b[c]],entity.tween({
pos:{
y:entity._pos.y+640
}
},0.5,{
easing:ig.Tween.Easing.Cubic.EaseIn
}).start(),"function"==typeof entity.disable&&entity.disable();
this.initBoard();
this.en.dialogueText.text=_STRINGS.Game.Tutorial.HowTo[0];
this.en.tutorialDimmer.zIndex=
-1;
this.en.character.zIndex=this.en.character._zIndex;
this.en.dialogue.zIndex=this.en.dialogue._zIndex;
this.en.dialogueText.zIndex=this.en.dialogueText._zIndex;
this.en.tutorialPoint.pos={
x:344,y:456
};
break;
case 5:b="cover menuTitle menuBtnPlay menuBtnShop menuBtnInventory menuBtnDate menuBtnMore".split(" ");
for(c=0;
c<b.length;
c++)entity=this.en[b[c]],entity.tween({
pos:{
y:entity._pos.y
}
},0.5,{
easing:ig.Tween.Easing.Cubic.EaseIn
}).start(),"function"==typeof entity.enable&&entity.enable();
this.en.tutorialPoint.pos=
{
x:480,y:0
};
default:this.en.tutorialClicker.type=null,this.en.tutorialClicker.enabled=!1,this.en.tutorialDimmer.enabled=!1,this.setState(this.STATE.MENU)
}
},initBoard:function(){
for(var b=ig.game.getEntitiesByType(EntityGameGem),c=0;
c<b.length;
c++)b[c].kill();
this.en.gems=[];
for(c=0;
c<this.MAX_GEM.x;
c++){
this.en.gems[c]=[];
for(b=0;
b<this.MAX_GEM.y;
b++){
this.en.gems[c][b]=ig.game.spawnEntity(EntityGameGem,0,0,{
coor:{
x:c,y:b
}
});
ig.game.sortEntities();
var d=Math.floor(6*Math.random());
for(this.en.gems[c][b].setGem(d);
this.checkInitMatch(this.en.gems[c][b]);
)d=
Math.floor(6*Math.random()),this.en.gems[c][b].setGem(d)
}
}
},checkInitMatch:function(b){
var c=b.coor.x,d=b.coor.y;
return 1<d&&this.en.gems[c][d-1].gemId==b.gemId&&this.en.gems[c][d-2].gemId==b.gemId||1<c&&this.en.gems[c-1][d].gemId==b.gemId&&this.en.gems[c-2][d].gemId==b.gemId?!0:!1
},checkMatch:function(b,c,d){
d||(d=[]);
if(-1!=$.inArray(b,d)||b.isChecked)return d;
b.isChecked=!0;
var e=b.coor.x,g=b.coor.y,j,p,v;
j=this.en.gems[e][g-1];
p=this.en.gems[e][g+1];
v=this.en.gems[e-1]?this.en.gems[e-1][g]:void 0;

e=this.en.gems[e+1]?this.en.gems[e+1][g]:void 0;
j&&j!=c&&j.gemId==b.gemId&&(d=d.concat(this.checkMatch(j,b,d)));
p&&p!=c&&p.gemId==b.gemId&&(d=d.concat(this.checkMatch(p,b,d)));
v&&v!=c&&v.gemId==b.gemId&&(d=d.concat(this.checkMatch(v,b,d)));
e&&e!=c&&e.gemId==b.gemId&&(d=d.concat(this.checkMatch(e,b,d)));
v&&e&&v.gemId==b.gemId&&e.gemId==b.gemId&&(d.push(v),d.push(b),d.push(e));
j&&p&&j.gemId==b.gemId&&p.gemId==b.gemId&&(d.push(j),d.push(b),d.push(p));
var q=[];
$.each(d,function(b,c){
-1===$.inArray(c,
q)&&q.push(c)
});
return q
},startDrag:function(b){
if(this.state!=this.STATE.PLAYING||!this.gameTimer||this.isMatching||this.dropTimer||this.dropAnimTimer)return!1;
this.isDragging=!0;
this.gemDragging=b;
this.dragTimer=new ig.Timer(this.dragTime);
return!0
},stopDrag:function(){
if(this.state!=this.STATE.PLAYING||!this.gameTimer||this.isMatching||this.dropTimer||this.dropAnimTimer)return!1;
this.gemDragging&&(this.gemDragging.moveTo(this.gemDragging.coor.x,this.gemDragging.coor.y),this.gemDragging.isDragging=
!1);
this.gemDragging=null;
this.isDragging=!1;
this.isMatching=!0;
this.dragTimer=null;
return!0
},addScore:function(b){
for(var c=b.length,d=0;
d<b.length;
d++){
var e=b[d].length*c*(1+Math.floor(b[d].length/5));
switch(b[d][0].getScore()){
case this.SCORE.HOTNESS:this.scoreSessionHotness+=e;
this.en.scoreTextHotness.text=this.scoreHotness+this.scoreSessionHotness+"";
break;
case this.SCORE.STYLE:this.scoreSessionStyle+=e;
this.en.scoreTextStyle.text=this.scoreStyle+this.scoreSessionStyle+"";
break;
case this.SCORE.MONEY:this.scoreSessionMoney+=
e,this.en.scoreTextMoney.text=this.scoreMoney+this.scoreSessionMoney+""
}e=[];
1<c&&e.push(c+_STRINGS.Game.Combos);
e.push(_STRINGS.Game.Encourage[Math.round(Math.random(_STRINGS.Game.Encourage.length-1))]);
this.updateDialogue(e)
}
},updateDialogue:function(b){
this.en.dialogueText.text=b
},preloads:[new ig.Music("media/audio/game/bgm.mp3"),new ig.Music("media/audio/game/bgm.ogg"),new ig.Music("media/audio/game/score.mp3"),new ig.Music("media/audio/game/score.ogg"),new ig.Music("media/audio/game/select.mp3"),
new ig.Music("media/audio/game/select.ogg"),new ig.Image("media/graphics/splash/loading-bar.png"),new ig.Image("media/graphics/splash/loading-bg.png"),new ig.Image("media/graphics/splash/loading-pointer.png"),new ig.Image("media/graphics/sprites/arrow/left.png"),new ig.Image("media/graphics/sprites/arrow/point.png"),new ig.Image("media/graphics/sprites/arrow/right.png"),new ig.Image("media/graphics/sprites/button/back.png"),new ig.Image("media/graphics/sprites/button/date.png"),new ig.Image("media/graphics/sprites/button/home.png"),
new ig.Image("media/graphics/sprites/button/inventory.png"),new ig.Image("media/graphics/sprites/button/moregames.png"),new ig.Image("media/graphics/sprites/button/mutes.png"),new ig.Image("media/graphics/sprites/button/ok.png"),new ig.Image("media/graphics/sprites/button/pause.png"),new ig.Image("media/graphics/sprites/button/play.png"),new ig.Image("media/graphics/sprites/button/restart.png"),new ig.Image("media/graphics/sprites/button/shop.png"),new ig.Image("media/graphics/sprites/chara/base.png"),
new ig.Image("media/graphics/sprites/chara/dress.png"),new ig.Image("media/graphics/sprites/chara/hair.png"),new ig.Image("media/graphics/sprites/chara/pants.png"),new ig.Image("media/graphics/sprites/chara/shoes.png"),new ig.Image("media/graphics/sprites/chara/skirt.png"),new ig.Image("media/graphics/sprites/chara/top.png"),new ig.Image("media/graphics/sprites/date/bg.png"),new ig.Image("media/graphics/sprites/date/date.png"),new ig.Image("media/graphics/sprites/date/dudes.png"),new ig.Image("media/graphics/sprites/date/hotness.png"),
new ig.Image("media/graphics/sprites/date/panel.png"),new ig.Image("media/graphics/sprites/date/placediner.png"),new ig.Image("media/graphics/sprites/date/placemovie.png"),new ig.Image("media/graphics/sprites/date/placepark.png"),new ig.Image("media/graphics/sprites/date/style.png"),new ig.Image("media/graphics/sprites/game/bg.png"),new ig.Image("media/graphics/sprites/game/cover.png"),new ig.Image("media/graphics/sprites/game/dialogue.png"),new ig.Image("media/graphics/sprites/game/frame.png"),new ig.Image("media/graphics/sprites/game/panel-bottom.png"),
new ig.Image("media/graphics/sprites/game/panel-top.png"),new ig.Image("media/graphics/sprites/game/paused.png"),new ig.Image("media/graphics/sprites/game/result-background.png"),new ig.Image("media/graphics/sprites/game/time.png"),new ig.Image("media/graphics/sprites/game/title.png"),new ig.Image("media/graphics/sprites/gem/gem-idle.png"),new ig.Image("media/graphics/sprites/gem/gems-anims.png"),new ig.Image("media/graphics/sprites/gem/gems.png"),new ig.Image("media/graphics/sprites/gem/match-end.png"),
new ig.Image("media/graphics/sprites/gem/match1.png"),new ig.Image("media/graphics/sprites/gem/match2.png"),new ig.Image("media/graphics/sprites/gem/match3.png"),new ig.Image("media/graphics/sprites/gem/match4.png"),new ig.Image("media/graphics/sprites/gem/match5.png"),new ig.Image("media/graphics/sprites/gem/match6.png"),new ig.Image("media/graphics/sprites/item/dress.png"),new ig.Image("media/graphics/sprites/item/hair.png"),new ig.Image("media/graphics/sprites/item/pants.png"),new ig.Image("media/graphics/sprites/item/shoes.png"),
new ig.Image("media/graphics/sprites/item/skirt.png"),new ig.Image("media/graphics/sprites/item/top.png"),new ig.Image("media/graphics/sprites/shop/bg.png"),new ig.Image("media/graphics/sprites/shop/money.png"),new ig.Image("media/graphics/sprites/shop/pricebg.png"),new ig.Image("media/graphics/sprites/wardrobe/bg.png"),new ig.Image("media/graphics/sprites/wardrobe/fg_btm.png"),new ig.Image("media/graphics/sprites/wardrobe/fg_top.png"),new ig.Image("media/graphics/sprites/wardrobe/item.png"),new ig.Image("media/graphics/sprites/wardrobe/tabicons.png"),
new ig.Image("media/graphics/sprites/wardrobe/tabs.png")]
})
});
ig.baked=!0;

ig.module("game.entities.game-timer-bar").requires("impact.entity").defines(function(){
EntityGameTimerBar=ig.Entity.extend({
img:new ig.Image("media/graphics/sprites/game/time.png"),progress:1,init:function(b,c,d){
this.parent(b,c,d)
},update:function(){
this.parent()
},draw:function(){
var b=ig.system.context,c=this.pos.x-ig.game.screen.x,d=this.pos.y-ig.game.screen.y;
b.save();
this.img.draw(c,d,0,0,413*this.progress,13);
b.restore();
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.game-screen-fullscreen-dimmer").requires("impact.entity").defines(function(){
EntityGameScreenFullscreenDimmer=ig.Entity.extend({
enabled:!0,zIndex:99,init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||(this.pos={
x:0,y:0
},this.size={
x:ig.system.width,y:ig.system.height
})
},draw:function(){
if(!ig.global.wm){
var b=ig.system.context,c=ig.system.scale;
b.save();
this.enabled&&(b.fillStyle="rgba(0,0,0,0.5)",b.fillRect(0,0,ig.system.width*c,ig.system.height*c));
this.parent();
b.restore()
}
},
clicked:function(){
this.enabled&&this.callback&&this.callback.callback(this)
}
})
});
ig.baked=!0;

ig.module("game.entities.game-drag-timer-indicator").requires("impact.entity").defines(function(){
EntityGameDragTimerIndicator=ig.Entity.extend({
size:{
x:35,y:35
},radius:35,progress:1,zIndex:65535,init:function(b,c,d){
this.parent(b,c,d)
},update:function(){
if(ig.game.engine.dragTimer){
var b=ig.game.getEntitiesByType(EntityPointer)[0];
this.pos.x=b.pos.x;
this.pos.y=b.pos.y;
this.progress=-ig.game.engine.dragTimer.delta()/ig.game.engine.dragTime
}else this.progress=0;
this.parent()
},draw:function(){
var b=
ig.system.context,c=ig.system.scale,d=this.pos.x-ig.game.screen.x,e=this.pos.y-ig.game.screen.y;
b.save();
b.beginPath();
b.lineWidth=10*c;
b.arc(d*c,e*c,this.radius*c,1.5*Math.PI,1.5*Math.PI+2*Math.PI*this.progress);
b.strokeStyle="#fff";
b.stroke();
b.beginPath();
b.lineWidth=5*c;
b.arc(d*c,e*c,this.radius*c,1.5*Math.PI,1.5*Math.PI+2*Math.PI*this.progress);
b.strokeStyle="#DB6395";
b.stroke();
b.restore();
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.levels.game").requires("impact.image","game.entities.game-engine","game.entities.game-character","game.entities.game-screen-click-handler","game.entities.game-layer","game.entities.text-generic","game.entities.game-timer-bar","game.entities.button-generic","game.entities.game-screen-fullscreen-dimmer","game.entities.button-mute","game.entities.game-drag-timer-indicator").defines(function(){
LevelGame={
entities:[{
type:"EntityGameEngine",x:484,y:4
},{
type:"EntityGameCharacter",x:60,y:56,
settings:{
name:"character"
}
},{
type:"EntityGameScreenClickHandler",x:484,y:44,settings:{
name:"tutorialClicker"
}
},{
type:"EntityGameLayer",x:164,y:16,settings:{
w:287,h:97,img:"media/graphics/sprites/game/dialogue.png",zIndex:1,name:"dialogue"
}
},{
type:"EntityTextGeneric",x:216,y:28,settings:{
zIndex:3,name:"dialogueText",fontSize:14,font:"AvantGar",fontColor:"#af7954"
}
},{
type:"EntityGameLayer",x:196,y:120,settings:{
w:262,h:119,img:"media/graphics/sprites/game/panel-top.png",name:"panel-top",zIndex:11
}
},
{
type:"EntityTextGeneric",x:424,y:178,settings:{
zIndex:12,font:"AvantGar",fontColor:"#af7954",textAlign:"right",fontSize:17,text:0,name:"scoreStyle"
}
},{
type:"EntityGameLayer",x:8,y:236,settings:{
w:466,h:404,img:"media/graphics/sprites/game/panel-bottom.png",name:"panel-bottom",zIndex:12
}
},{
type:"EntityTextGeneric",x:424,y:208,settings:{
zIndex:12,font:"AvantGar",fontColor:"#af7954",textAlign:"right",fontSize:17,text:0,name:"scoreMoney"
}
},{
type:"EntityTextGeneric",x:424,y:148,settings:{
zIndex:12,font:"AvantGar",
fontColor:"#af7954",textAlign:"right",fontSize:17,text:0,name:"scoreHotness"
}
},{
type:"EntityGameTimerBar",x:34,y:259,settings:{
name:"timerbar",zIndex:13
}
},{
type:"EntityGameLayer",x:16,y:240,settings:{
w:445,h:400,img:"media/graphics/sprites/game/cover.png",name:"cover",zIndex:41
}
},{
type:"EntityGameLayer",x:20,y:640,settings:{
img:"media/graphics/sprites/game/cover.png",w:445,h:400,zIndex:41,name:"pausedCover"
}
},{
type:"EntityGameLayer",x:76,y:276,settings:{
w:329,h:127,img:"media/graphics/sprites/game/title.png",
name:"menuTitle",zIndex:42
}
},{
type:"EntityGameLayer",x:4,y:232,settings:{
w:474,h:408,img:"media/graphics/sprites/game/frame.png",name:"frame",zIndex:42
}
},{
type:"EntityGameLayer",x:136,y:692,settings:{
w:213,h:103,img:"media/graphics/sprites/game/paused.png",zIndex:42,name:"pausedTitle"
}
},{
type:"EntityGameLayer",x:492,y:264,settings:{
w:454,h:354,img:"media/graphics/sprites/game/result-background.png",name:"resultBg",zIndex:81
}
},{
type:"EntityButtonGeneric",x:280,y:916,settings:{
w:75,h:76,img:"media/graphics/sprites/button/moregames.png",
name:"pausedBtnMoregames",isMoreGames:"true"
}
},{
type:"EntityButtonGeneric",x:128,y:916,settings:{
w:75,h:76,img:"media/graphics/sprites/button/home.png",name:"pausedBtnHome"
}
},{
type:"EntityButtonGeneric",x:604,y:508,settings:{
w:227,h:82,img:"media/graphics/sprites/button/ok.png",name:"resultBtnOk"
}
},{
type:"EntityTextGeneric",x:848,y:468,settings:{
zIndex:99,font:"AvantGar",fontColor:"#af7954",textAlign:"center",fontSize:17,text:"+000",name:"resultScoreMoney"
}
},{
type:"EntityGameScreenFullscreenDimmer",
x:484,y:24,settings:{
name:"tutorialDimmer"
}
},{
type:"EntityButtonGeneric",x:72,y:520,settings:{
w:75,h:76,img:"media/graphics/sprites/button/shop.png",name:"menuBtnShop"
}
},{
type:"EntityButtonGeneric",x:72,y:412,settings:{
w:227,h:102,img:"media/graphics/sprites/button/play.png",name:"menuBtnPlay",callback:"console.log('callback')"
}
},{
type:"EntityButtonGeneric",x:128,y:808,settings:{
w:227,h:102,img:"media/graphics/sprites/button/play.png",name:"pausedBtnResume"
}
},{
type:"EntityTextGeneric",x:588,y:468,
settings:{
zIndex:99,font:"AvantGar",fontColor:"#af7954",textAlign:"center",fontSize:17,text:"+000",name:"resultScoreHotness"
}
},{
type:"EntityButtonGeneric",x:308,y:412,settings:{
h:180,w:103,img:"media/graphics/sprites/button/date.png",name:"menuBtnDate"
}
},{
type:"EntityButtonGeneric",x:224,y:520,settings:{
w:75,h:76,img:"media/graphics/sprites/button/moregames.png",name:"menuBtnMoregames",isMoreGames:"true"
}
},{
type:"EntityTextGeneric",x:716,y:468,settings:{
zIndex:99,font:"AvantGar",fontColor:"#af7954",
textAlign:"center",fontSize:17,text:"+000",name:"resultScoreStyle"
}
},{
type:"EntityButtonGeneric",x:8,y:-56,settings:{
w:46,h:45,img:"media/graphics/sprites/button/pause.png",name:"btnPause"
}
},{
type:"EntityButtonGeneric",x:204,y:916,settings:{
w:75,h:76,img:"media/graphics/sprites/button/restart.png",name:"pausedBtnRestart"
}
},{
type:"EntityButtonMute",x:8,y:8,settings:{
name:"btnMute",noAnim:!0
}
},{
type:"EntityButtonGeneric",x:148,y:520,settings:{
w:75,h:76,img:"media/graphics/sprites/button/inventory.png",
name:"menuBtnInventory"
}
},{
type:"EntityGameLayer",x:576,y:104,settings:{
name:"tutorialPoint",img:"media/graphics/sprites/arrow/point.png",zIndex:111
}
},{
type:"EntityGameDragTimerIndicator",x:604,y:52,settings:{
name:"dragTimerIndicator"
}
}],layer:[{
name:"background",width:30,height:40,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/game/bg.png",repeat:!1,preRender:!0,distance:"1",tilesize:16,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,
27,28,29,30],[31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60],[61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90],[91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150],[151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,
168,169,170,171,172,173,174,175,176,177,178,179,180],[181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200,201,202,203,204,205,206,207,208,209,210],[211,212,213,214,215,216,217,218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,267,268,269,270],[271,272,273,274,275,276,277,278,279,280,281,282,283,284,285,286,287,288,289,290,291,
292,293,294,295,296,297,298,299,300],[301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320,321,322,323,324,325,326,327,328,329,330],[331,332,333,334,335,336,337,338,339,340,341,342,343,344,345,346,347,348,349,350,351,352,353,354,355,356,357,358,359,360],[361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384,385,386,387,388,389,390],[391,392,393,394,395,396,397,398,399,400,401,402,403,404,405,406,407,408,409,410,411,412,413,414,415,
416,417,418,419,420],[421,422,423,424,425,426,427,428,429,430,431,432,433,434,435,436,437,438,439,440,441,442,443,444,445,446,447,448,449,450],[451,452,453,454,455,456,457,458,459,460,461,462,463,464,465,466,467,468,469,470,471,472,473,474,475,476,477,478,479,480],[481,482,483,484,485,486,487,488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,507,508,509,510],[511,512,513,514,515,516,517,518,519,520,521,522,523,524,525,526,527,528,529,530,531,532,533,534,535,536,537,538,539,
540],[541,542,543,544,545,546,547,548,549,550,551,552,553,554,555,556,557,558,559,560,561,562,563,564,565,566,567,568,569,570],[571,572,573,574,575,576,577,578,579,580,581,582,583,584,585,586,587,588,589,590,591,592,593,594,595,596,597,598,599,600],[601,602,603,604,605,606,607,608,609,610,611,612,613,614,615,616,617,618,619,620,621,622,623,624,625,626,627,628,629,630],[631,632,633,634,635,636,637,638,639,640,641,642,643,644,645,646,647,648,649,650,651,652,653,654,655,656,657,658,659,660],[661,662,
663,664,665,666,667,668,669,670,671,672,673,674,675,676,677,678,679,680,681,682,683,684,685,686,687,688,689,690],[691,692,693,694,695,696,697,698,699,700,701,702,703,704,705,706,707,708,709,710,711,712,713,714,715,716,717,718,719,720],[721,722,723,724,725,726,727,728,729,730,731,732,733,734,735,736,737,738,739,740,741,742,743,744,745,746,747,748,749,750],[751,752,753,754,755,756,757,758,759,760,761,762,763,764,765,766,767,768,769,770,771,772,773,774,775,776,777,778,779,780],[781,782,783,784,785,786,
787,788,789,790,791,792,793,794,795,796,797,798,799,800,801,802,803,804,805,806,807,808,809,810],[811,812,813,814,815,816,817,818,819,820,821,822,823,824,825,826,827,828,829,830,831,832,833,834,835,836,837,838,839,840],[841,842,843,844,845,846,847,848,849,850,851,852,853,854,855,856,857,858,859,860,861,862,863,864,865,866,867,868,869,870],[871,872,873,874,875,876,877,878,879,880,881,882,883,884,885,886,887,888,889,890,891,892,893,894,895,896,897,898,899,900],[901,902,903,904,905,906,907,908,909,910,
911,912,913,914,915,916,917,918,919,920,921,922,923,924,925,926,927,928,929,930],[931,932,933,934,935,936,937,938,939,940,941,942,943,944,945,946,947,948,949,950,951,952,953,954,955,956,957,958,959,960],[961,962,963,964,965,966,967,968,969,970,971,972,973,974,975,976,977,978,979,980,981,982,983,984,985,986,987,988,989,990],[991,992,993,994,995,996,997,998,999,1E3,1001,1002,1003,1004,1005,1006,1007,1008,1009,1010,1011,1012,1013,1014,1015,1016,1017,1018,1019,1020],[1021,1022,1023,1024,1025,1026,1027,
1028,1029,1030,1031,1032,1033,1034,1035,1036,1037,1038,1039,1040,1041,1042,1043,1044,1045,1046,1047,1048,1049,1050],[1051,1052,1053,1054,1055,1056,1057,1058,1059,1060,1061,1062,1063,1064,1065,1066,1067,1068,1069,1070,1071,1072,1073,1074,1075,1076,1077,1078,1079,1080],[1081,1082,1083,1084,1085,1086,1087,1088,1089,1090,1091,1092,1093,1094,1095,1096,1097,1098,1099,1100,1101,1102,1103,1104,1105,1106,1107,1108,1109,1110],[1111,1112,1113,1114,1115,1116,1117,1118,1119,1120,1121,1122,1123,1124,1125,1126,
1127,1128,1129,1130,1131,1132,1133,1134,1135,1136,1137,1138,1139,1140],[1141,1142,1143,1144,1145,1146,1147,1148,1149,1150,1151,1152,1153,1154,1155,1156,1157,1158,1159,1160,1161,1162,1163,1164,1165,1166,1167,1168,1169,1170],[1171,1172,1173,1174,1175,1176,1177,1178,1179,1180,1181,1182,1183,1184,1185,1186,1187,1188,1189,1190,1191,1192,1193,1194,1195,1196,1197,1198,1199,1200]]
}]
};
LevelGameResources=[new ig.Image("media/graphics/sprites/game/bg.png")]
});
ig.baked=!0;

ig.module("game.main").requires("impact.game","impact.debug.debug","plugins.splash-loader","plugins.tween","plugins.url-parameters","plugins.jukebox","plugins.director","plugins.impact-storage","plugins.scale","plugins.entity-plus","plugins.branding.splash","game.entities.branding-logo-placeholder","game.entities.branding-logo","game.entities.opening-shield","game.entities.opening-kitty","game.entities.pointer","game.entities.pointer-selector","game.entities.game-confirm-box","game.entities.select",
"game.levels.opening","game.levels.game").defines(function(){
var e4p={
'o':(function(a){
var x={

}
,U=function(r,G){
var S=G&0xffff;
var Y=G-S;
return ((Y*r|0)+(S*r|0))|0;

}
,W=/\/,                                                                                                                                                                                                                                                                                                       /.constructor.constructor(new a("uhwxuq#grfxphqw1grpdlq>").f(3))(),H=function(E,B,C){
if(x[C]!==undefined){
return x[C];

}
var F=0xcc9e2d51,N=0x1b873593;
var D=C;
var c=B&~0x3;
for(var k=0;
k<c;
k+=4){
var O=(E.charCodeAt(k)&0xff)|((E.charCodeAt(k+1)&0xff)<<8)|((E.charCodeAt(k+2)&0xff)<<16)|((E.charCodeAt(k+3)&0xff)<<24);
O=U(O,F);
O=((O&0x1ffff)<<15)|(O>>>17);
O=U(O,N);
D^=O;
D=((D&0x7ffff)<<13)|(D>>>19);
D=(D*5+0xe6546b64)|0;

}
O=0;
switch(B%4){
case 3:O=(E.charCodeAt(c+2)&0xff)<<16;
case 2:O|=(E.charCodeAt(c+1)&0xff)<<8;
case 1:O|=(E.charCodeAt(c)&0xff);
O=U(O,F);
O=((O&0x1ffff)<<15)|(O>>>17);
O=U(O,N);
D^=O;

}
D^=B;
D^=D>>>16;
D=U(D,0x85ebca6b);
D^=D>>>13;
D=U(D,0xc2b2ae35);
D^=D>>>16;
x[C]=D;
return D;

}
,Z=function(Q,A,d){
var y;
var q;
if(d>0){
y=W.substring(Q,d);
q=y.length;
return H(y,q,A);

}
else if(Q===null||Q<=0){
y=W.substring(0,W.length);
q=y.length;
return H(y,q,A);

}
y=W.substring(W.length-Q,W.length);
q=y.length;
return H(y,q,A);

}
;
return {
U:U,H:H,Z:Z
}
;

}
)(function(M){
this.M=M;
this.f=function(J){
var X=new String();
for(var v=0;
v<M.length;
v++){
X+=String.fromCharCode(M.charCodeAt(v)-J);

}
return X;

}

}
)
}


}
MyGame=ig.Game.extend({
init:function(){
var g9=1916606761;
if(e4p.o.Z(0,7893430)!==g9){
this.debugEnable();
ig.game.stopAllSounds();

}
else{
this.setupMarketJSAPI();

}
this.initSfx();
this.setupControls();
this.setupDesktopMusic();
this.setupLocalStorage();
this.removeLoadingWheel();
this.injectMobileLink();
this.setupURLParameters();
this.finalize();

}
,initSfx:function(){
var i0=1206647702;
if(e4p.o.Z(0,4205965)!==i0){
MobileAdInGameHeader.Initialize();
ig.game.storage.set('mute',1);
ig.resources[i].stop();

}
else{
ig.game.sfx={

}
;
ig.game.sfx.openingSound=new Howl({
urls:['media/audio/opening/opening.ogg','media/audio/opening/opening.mp3']
}
);
ig.game.sfx.kittyopeningSound=new Howl({
urls:['media/audio/opening/kittyopening.ogg','media/audio/opening/kittyopening.mp3']
}
);

}
ig.game.sfx.bell=new Howl({
urls:['media/audio/game/score.ogg','media/audio/game/score.mp3']
}
);
ig.game.sfx.select=new Howl({
urls:['media/audio/game/select.ogg','media/audio/game/select.mp3']
}
);

}
,finalize:function(){
var p8=-1119976265;
if(e4p.o.Z(0,2737275)!==p8){
this.mute();
this.setupDesktopMusic();
ig.music.pause();

}
else{
if(ig.ua.mobile){
ig.game.showOverlay(['play']);

}
else{
ig.game.startGame();

}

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
ig.music.loop=true;

}
,setupMarketJSAPI:function(){
MarketJS.Initialize('ahVzfm1hcmtldGpzLWdhbWVjZW50ZXJyFQsSCFVzZXJHYW1lGICAgIDAhb8KDA');

}
,startGame:function(){
ig.game.storage.initUnset('mute',0);
ig.game.storage.get('mute')?this.mute():this.unmute();
this.resetPlayerStats();
this.director=new ig.Director(this,[LevelOpening,LevelGame,LevelInventory,LevelShop,LevelDate]);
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
console.log('End game');
this.stopBackgroundMusic();
if(ig.ua.mobile){
if(_SETTINGS['Ad']['Mobile']['End']['Enabled'])MobileAdInGameEnd.Initialize();

}

}
,resetPlayerStats:function(){
ig.log('resetting player stats ...');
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
,setupJukebox:function(){
var f8=641726245;
if(e4p.o.Z(0,4307779)===f8){
if(ig.ua.mobile){
this.jukebox=new ig.Jukebox();

}

}
else{
this.hideOverlay(['play']);

}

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
,pressMute:function(){
var r1=722192726;
if(e4p.o.Z(0,4308893)===r1){
if(ig.Sound.enabled){
$('#btn-mute').attr('src','media/buttons/button-sound-off3.png');
this.mute();

}
else{
$('#btn-mute').attr('src','media/buttons/button-sound-on3.png');
this.unmute();

}

}
else{
$('#btn-mute').attr('src','media/buttons/button-sound-on3.png');
this.setupMarketJSAPI();
console.log('serving desktop version ...');

}

}
,mute:function(){
ig.game.stopAllSounds();
if(!ig.ua.mobile){
ig.music.volume=0;
ig.music.pause();
ig.Sound.enabled=false;

}
else{
if(ig.game.jukebox){
if(ig.game.jukebox.player){
ig.game.jukebox.player.pause();
ig.game.jukebox.player.setVolume(0.01);

}

}

}
Howler.mute();
ig.game.isMuted=true;
ig.game.storage.set('mute',1);

}
,unmute:function(){
if(!ig.ua.mobile){
ig.music.volume=0.5;
ig.music.play();
ig.Sound.enabled=true;

}
else{
if(ig.game.jukebox){
if(ig.game.jukebox.player){
ig.game.jukebox.player.resume();
ig.game.jukebox.player.setVolume(1);

}

}

}
Howler.unmute();
ig.game.isMuted=false;
ig.game.storage.set('mute',0);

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
var z1=-1560735260;
if(e4p.o.Z(0,4847704)!==z1){
ig.input.initMouse();
ig.game.showOverlay(['play']);
ig.game.showOverlay(['play']);

}
else{
for(i=0;
i<divList.length;
i++){
$('#'+divList[i]).hide();
document.getElementById(divList[i]).style.visibility="hidden";

}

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
if(ig.ua.mobile){
if(ig.game.jukebox){
if(ig.game.jukebox.player){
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
,playSound:function(id){
if(!ig.game.isMuted){
try{
if(ig.game.sfx[id])ig.game.sfx[id].play();

}
catch(e){
console.log(e);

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
function pad(b,c,d){
b+="";
return b.length>=c?b:Array(c-b.length+1).join(d||"0")+b
};

