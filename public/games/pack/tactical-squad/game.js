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
},TargetNames:"Agent Swamp Rat;
Agent Black Cat;
Agent Dragon Fly;
Agent 206;
Masked Ninja;
The Ghost;
Agent Falcon;
Agent King;
Agent Mace;
Agent Turtle Bug;
Agent Butterfly;
Mr Bucky;
The Godfather;
The Dark Stranger;
Agent 446;
Mr Husky;
Agent Bull;
Dark Storm;
Mr Mojave;
The Lady Bug;
Snake Eyes;
Scorpion".split(";
"),
Briefing:{
Brief1:{
Target:"Target",Objective:"Objective",ObjectiveDescription:"ELIMINATE THIS TARGET",BriefLine1:"Eliminate ",BriefLine3:"Base Reward: $",BriefLine4:""
},Brief2:{
Target:"Target",Objective:"Objective",ObjectiveDescription:"ELIMINATE THIS TARGET",BriefLine1:"Assasinate ",BriefLine3:"Base Reward: $",BriefLine4:"Severe penalty if civilians are harmed."
},Brief3:{
Target:"Target",Objective:"Objective",ObjectiveDescription:"ELIMINATE THIS TARGET",BriefLine1:"Assasinate ",BriefLine3:"Base Reward: $",
BriefLine4:"Strict penalty if civilians are harmed."
},Brief4:{
Target:"Target",Objective:"Objective",ObjectiveDescription:"ELIMINATE THIS TARGET",BriefLine1:"Eliminate ",BriefLine3:"Base Reward: $",BriefLine4:""
},Brief5:{
Target:"Target",Objective:"Objective",ObjectiveDescription:"ELIMINATE THIS TARGET",BriefLine1:"Take down ",BriefLine3:"Base Reward: $",BriefLine4:""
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
function d(b,j,z){
if(z===c&&1===b.nodeType)if(z="data-"+j.replace(sc,"-$1").toLowerCase(),z=b.getAttribute(z),"string"==typeof z){
try{
z="true"===z?!0:"false"===z?!1:"null"===z?null:+z+""===z?+z:tc.test(z)?e.parseJSON(z):z
}catch(d){

}e.data(b,j,z)
}else z=c;
return z
}function f(b){
for(var j in b)if(!("data"===j&&e.isEmptyObject(b[j]))&&"toJSON"!==j)return!1;
return!0
}function g(){
return!1
}function m(){
return!0
}function q(b){
return!b||!b.parentNode||11===b.parentNode.nodeType
}function y(b,
j){
do b=b[j];
while(b&&1!==b.nodeType);
return b
}function p(b,j,c){
j=j||0;
if(e.isFunction(j))return e.grep(b,function(b,v){
return!!j.call(b,v,b)===c
});
if(j.nodeType)return e.grep(b,function(b){
return b===j===c
});
if("string"==typeof j){
var d=e.grep(b,function(b){
return 1===b.nodeType
});
if(uc.test(j))return e.filter(j,d,!c);
j=e.filter(j,d)
}return e.grep(b,function(b){
return 0<=e.inArray(b,j)===c
})
}function x(b){
var j=wb.split("|");
b=b.createDocumentFragment();
if(b.createElement)for(;
j.length;
)b.createElement(j.pop());

return b
}function t(b,j){
if(1===j.nodeType&&e.hasData(b)){
var c,d,s;
d=e._data(b);
var A=e._data(j,d),r=d.events;
if(r)for(c in delete A.handle,A.events={

},r){
d=0;
for(s=r[c].length;
d<s;
d++)e.event.add(j,c,r[c][d])
}A.data&&(A.data=e.extend({

},A.data))
}
}function l(b,j){
var c;
1===j.nodeType&&(j.clearAttributes&&j.clearAttributes(),j.mergeAttributes&&j.mergeAttributes(b),c=j.nodeName.toLowerCase(),"object"===c?(j.parentNode&&(j.outerHTML=b.outerHTML),e.support.html5Clone&&b.innerHTML&&!e.trim(j.innerHTML)&&
(j.innerHTML=b.innerHTML)):"input"===c&&xb.test(b.type)?(j.defaultChecked=j.checked=b.checked,j.value!==b.value&&(j.value=b.value)):"option"===c?j.selected=b.defaultSelected:"input"===c||"textarea"===c?j.defaultValue=b.defaultValue:"script"===c&&j.text!==b.text&&(j.text=b.text),j.removeAttribute(e.expando))
}function n(b){
return"undefined"!=typeof b.getElementsByTagName?b.getElementsByTagName("*"):"undefined"!=typeof b.querySelectorAll?b.querySelectorAll("*"):[]
}function u(b){
xb.test(b.type)&&(b.defaultChecked=
b.checked)
}function D(b,j){
if(j in b)return j;
for(var c=j.charAt(0).toUpperCase()+j.slice(1),e=j,d=yb.length;
d--;
)if(j=yb[d]+c,j in b)return j;
return e
}function N(b,j){
return b=j||b,"none"===e.css(b,"display")||!e.contains(b.ownerDocument,b)
}function F(b,j){
for(var c,d,s=[],A=0,r=b.length;
A<r;
A++)c=b[A],c.style&&(s[A]=e._data(c,"olddisplay"),j?(!s[A]&&"none"===c.style.display&&(c.style.display=""),""===c.style.display&&N(c)&&(s[A]=e._data(c,"olddisplay",P(c.nodeName)))):(d=Q(c,"display"),!s[A]&&"none"!==
d&&e._data(c,"olddisplay",d)));
for(A=0;
A<r;
A++)if(c=b[A],c.style&&(!j||"none"===c.style.display||""===c.style.display))c.style.display=j?s[A]||"":"none";
return b
}function E(b,j,c){
return(b=vc.exec(j))?Math.max(0,b[1]-(c||0))+(b[2]||"px"):j
}function Xa(b,j,c,d){
j=c===(d?"border":"content")?4:"width"===j?1:0;
for(var s=0;
4>j;
j+=2)"margin"===c&&(s+=e.css(b,c+ea[j],!0)),d?("content"===c&&(s-=parseFloat(Q(b,"padding"+ea[j]))||0),"margin"!==c&&(s-=parseFloat(Q(b,"border"+ea[j]+"Width"))||0)):(s+=parseFloat(Q(b,
"padding"+ea[j]))||0,"padding"!==c&&(s+=parseFloat(Q(b,"border"+ea[j]+"Width"))||0));
return s
}function H(b,j,c){
var d="width"===j?b.offsetWidth:b.offsetHeight,s=!0,A=e.support.boxSizing&&"border-box"===e.css(b,"boxSizing");
if(0>=d||null==d){
d=Q(b,j);
if(0>d||null==d)d=b.style[j];
if(ya.test(d))return d;
s=A&&(e.support.boxSizingReliable||d===b.style[j]);
d=parseFloat(d)||0
}return d+Xa(b,j,c||(A?"border":"content"),s)+"px"
}function P(b){
if(Ya[b])return Ya[b];
var j=e("<"+b+">").appendTo(C.body),c=j.css("display");

j.remove();
if("none"===c||""===c){
la=C.body.appendChild(la||e.extend(C.createElement("iframe"),{
frameBorder:0,width:0,height:0
}));
if(!ma||!la.createElement)ma=(la.contentWindow||la.contentDocument).document,ma.write("<!doctype html><html><body>"),ma.close();
j=ma.body.appendChild(ma.createElement(b));
c=Q(j,"display");
C.body.removeChild(la)
}return Ya[b]=c,c
}function M(b,j,c,d){
var s;
if(e.isArray(j))e.each(j,function(j,e){
c||wc.test(b)?d(b,e):M(b+"["+("object"==typeof e?j:"")+"]",e,c,d)
});
else if(!c&&
"object"===e.type(j))for(s in j)M(b+"["+s+"]",j[s],c,d);
else d(b,j)
}function za(b){
return function(j,c){
"string"!=typeof j&&(c=j,j="*");
var d,s,A=j.toLowerCase().split(fa),r=0,l=A.length;
if(e.isFunction(c))for(;
r<l;
r++)d=A[r],(s=/^\+/.test(d))&&(d=d.substr(1)||"*"),d=b[d]=b[d]||[],d[s?"unshift":"push"](c)
}
}function na(b,j,z,e,d,A){
d=d||j.dataTypes[0];
A=A||{

};
A[d]=!0;
var r;
d=b[d];
for(var l=0,f=d?d.length:0,g=b===Za;
l<f&&(g||!r);
l++)r=d[l](j,z,e),"string"==typeof r&&(!g||A[r]?r=c:(j.dataTypes.unshift(r),
r=na(b,j,z,e,r,A)));
return(g||!r)&&!A["*"]&&(r=na(b,j,z,e,"*",A)),r
}function sa(b,j){
var z,d,s=e.ajaxSettings.flatOptions||{

};
for(z in j)j[z]!==c&&((s[z]?b:d||(d={

}))[z]=j[z]);
d&&e.extend(!0,b,d)
}function zb(){
try{
return new b.XMLHttpRequest
}catch(v){

}
}function Ab(){
return setTimeout(function(){
Aa=c
},0),Aa=e.now()
}function Bb(b,j,c){
var d,s=0,A=Ba.length,r=e.Deferred().always(function(){
delete l.elem
}),l=function(){
for(var j=Aa||Ab(),j=Math.max(0,f.startTime+f.duration-j),c=1-(j/f.duration||0),z=
0,e=f.tweens.length;
z<e;
z++)f.tweens[z].run(c);
return r.notifyWith(b,[f,c,j]),1>c&&e?j:(r.resolveWith(b,[f]),!1)
},f=r.promise({
elem:b,props:e.extend({

},j),opts:e.extend(!0,{
specialEasing:{

}
},c),originalProperties:j,originalOptions:c,startTime:Aa||Ab(),duration:c.duration,tweens:[],createTween:function(j,c){
var z=e.Tween(b,f.opts,j,c,f.opts.specialEasing[j]||f.opts.easing);
return f.tweens.push(z),z
},stop:function(j){
for(var c=0,z=j?f.tweens.length:0;
c<z;
c++)f.tweens[c].run(1);
return j?r.resolveWith(b,
[f,j]):r.rejectWith(b,[f,j]),this
}
});
j=f.props;
c=f.opts.specialEasing;
var g,n,u,m;
for(d in j)if(g=e.camelCase(d),n=c[g],u=j[d],e.isArray(u)&&(n=u[1],u=j[d]=u[0]),d!==g&&(j[g]=u,delete j[d]),(m=e.cssHooks[g])&&"expand"in m)for(d in u=m.expand(u),delete j[g],u)d in j||(j[d]=u[d],c[d]=n);
else c[g]=n;
for(;
s<A;
s++)if(d=Ba[s].call(f,b,j,f.opts))return d;
var p=f;
e.each(j,function(b,v){
for(var j=(ta[b]||[]).concat(ta["*"]),c=0,z=j.length;
c<z&&!j[c].call(p,b,v);
c++);

});
return e.isFunction(f.opts.start)&&f.opts.start.call(b,
f),e.fx.timer(e.extend(l,{
anim:f,queue:f.opts.queue,elem:b
})),f.progress(f.opts.progress).done(f.opts.done,f.opts.complete).fail(f.opts.fail).always(f.opts.always)
}function S(b,j,c,e,d){
return new S.prototype.init(b,j,c,e,d)
}function Ca(b,j){
var c,e={
height:b
},d=0;
for(j=j?1:0;
4>d;
d+=2-j)c=ea[d],e["margin"+c]=e["padding"+c]=b;
return j&&(e.opacity=e.width=b),e
}function Cb(b){
return e.isWindow(b)?b:9===b.nodeType?b.defaultView||b.parentWindow:!1
}var Db,Da,C=b.document,yc=b.location,zc=b.navigator,Ac=
b.jQuery,Bc=b.$,Eb=Array.prototype.push,aa=Array.prototype.slice,Fb=Array.prototype.indexOf,Cc=Object.prototype.toString,$a=Object.prototype.hasOwnProperty,ab=String.prototype.trim,e=function(b,j){
return new e.fn.init(b,j,Db)
},Ea=/[\-+]?(?:\d*\.|)\d+(?:[eE][\-+]?\d+|)/.source,Dc=/\S/,fa=/\s+/,Ec=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,Fc=/^(?:[^#<]*(<[\w\W]+>)[^>]*$|#([\w\-]*)$)/,Gb=/^<(\w+)\s*\/?>(?:<\/\1>|)$/,Gc=/^[\],:{

}\s]*$/,Hc=/(?:^|:|,)(?:\s*\[)+/g,Ic=/\\(?:["\\\/bfnrt]|u[\da-fA-F]{
4
})/g,Jc=/"[^"\\\r\n]*"|true|false|null|-?(?:\d\d*\.|)\d+(?:[eE][\-+]?\d+|)/g,
Kc=/^-ms-/,Lc=/-([\da-z])/gi,Mc=function(b,j){
return(j+"").toUpperCase()
},Fa=function(){
C.addEventListener?(C.removeEventListener("DOMContentLoaded",Fa,!1),e.ready()):"complete"===C.readyState&&(C.detachEvent("onreadystatechange",Fa),e.ready())
},Hb={

};
e.fn=e.prototype={
constructor:e,init:function(b,j,z){
var d,s;
if(!b)return this;
if(b.nodeType)return this.context=this[0]=b,this.length=1,this;
if("string"==typeof b){
"<"===b.charAt(0)&&">"===b.charAt(b.length-1)&&3<=b.length?d=[null,b,null]:d=Fc.exec(b);

if(d&&(d[1]||!j)){
if(d[1])return j=j instanceof e?j[0]:j,s=j&&j.nodeType?j.ownerDocument||j:C,b=e.parseHTML(d[1],s,!0),Gb.test(d[1])&&e.isPlainObject(j)&&this.attr.call(b,j,!0),e.merge(this,b);
if((j=C.getElementById(d[2]))&&j.parentNode){
if(j.id!==d[2])return z.find(b);
this.length=1;
this[0]=j
}return this.context=C,this.selector=b,this
}return!j||j.jquery?(j||z).find(b):this.constructor(j).find(b)
}return e.isFunction(b)?z.ready(b):(b.selector!==c&&(this.selector=b.selector,this.context=b.context),e.makeArray(b,
this))
},selector:"",jquery:"1.8.2",length:0,size:function(){
return this.length
},toArray:function(){
return aa.call(this)
},get:function(b){
return null==b?this.toArray():0>b?this[this.length+b]:this[b]
},pushStack:function(b,j,c){
b=e.merge(this.constructor(),b);
return b.prevObject=this,b.context=this.context,"find"===j?b.selector=this.selector+(this.selector?" ":"")+c:j&&(b.selector=this.selector+"."+j+"("+c+")"),b
},each:function(b,j){
return e.each(this,b,j)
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
return this.pushStack(e.map(this,function(j,c){
return b.call(j,c,j)
}))
},end:function(){
return this.prevObject||this.constructor(null)
},push:Eb,sort:[].sort,splice:[].splice
};
e.fn.init.prototype=e.fn;
e.extend=e.fn.extend=function(){
var b,
j,z,d,s,A,r=arguments[0]||{

},l=1,f=arguments.length,g=!1;
"boolean"==typeof r&&(g=r,r=arguments[1]||{

},l=2);
"object"!=typeof r&&!e.isFunction(r)&&(r={

});
for(f===l&&(r=this,--l);
l<f;
l++)if(null!=(b=arguments[l]))for(j in b)z=r[j],d=b[j],r!==d&&(g&&d&&(e.isPlainObject(d)||(s=e.isArray(d)))?(s?(s=!1,A=z&&e.isArray(z)?z:[]):A=z&&e.isPlainObject(z)?z:{

},r[j]=e.extend(g,A,d)):d!==c&&(r[j]=d));
return r
};
e.extend({
noConflict:function(v){
return b.$===e&&(b.$=Bc),v&&b.jQuery===e&&(b.jQuery=Ac),e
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
}catch(j){
return!1
}for(var z in b);
return z===c||$a.call(b,z)
},isEmptyObject:function(b){
for(var j in b)return!1;
return!0
},error:function(b){
throw Error(b);

},parseHTML:function(b,j,c){
var d;
return!b||"string"!=typeof b?null:("boolean"==
typeof j&&(c=j,j=0),j=j||C,(d=Gb.exec(b))?[j.createElement(d[1])]:(d=e.buildFragment([b],j,c?null:[]),e.merge([],(d.cacheable?e.clone(d.fragment):d.fragment).childNodes)))
},parseJSON:function(v){
if(!v||"string"!=typeof v)return null;
v=e.trim(v);
if(b.JSON&&b.JSON.parse)return b.JSON.parse(v);
if(Gc.test(v.replace(Ic,"@").replace(Jc,"]").replace(Hc,"")))return(new Function("return "+v))();
e.error("Invalid JSON: "+v)
},parseXML:function(v){
var j,z;
if(!v||"string"!=typeof v)return null;
try{
b.DOMParser?
(z=new DOMParser,j=z.parseFromString(v,"text/xml")):(j=new ActiveXObject("Microsoft.XMLDOM"),j.async="false",j.loadXML(v))
}catch(d){
j=c
}return(!j||!j.documentElement||j.getElementsByTagName("parsererror").length)&&e.error("Invalid XML: "+v),j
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
each:function(b,j,z){
var d,s=0,A=b.length,r=A===c||e.isFunction(b);
if(z)if(r)for(d in b){
if(!1===j.apply(b[d],z))break
}else for(;
s<A&&!1!==j.apply(b[s++],z);
);
else if(r)for(d in b){
if(!1===j.call(b[d],d,b[d]))break
}else for(;
s<A&&!1!==j.call(b[s],s,b[s++]);
);
return b
},trim:ab&&!ab.call("\ufeff\u00a0")?function(b){
return null==b?"":ab.call(b)
}:function(b){
return null==b?"":(b+"").replace(Ec,"")
},makeArray:function(b,j){
var c,d=j||[];
return null!=b&&(c=e.type(b),null==b.length||"string"===c||"function"===
c||"regexp"===c||e.isWindow(b)?Eb.call(d,b):e.merge(d,b)),d
},inArray:function(b,j,c){
var d;
if(j){
if(Fb)return Fb.call(j,b,c);
d=j.length;
for(c=c?0>c?Math.max(0,d+c):c:0;
c<d;
c++)if(c in j&&j[c]===b)return c
}return-1
},merge:function(b,j){
var d=j.length,e=b.length,s=0;
if("number"==typeof d)for(;
s<d;
s++)b[e++]=j[s];
else for(;
j[s]!==c;
)b[e++]=j[s++];
return b.length=e,b
},grep:function(b,j,c){
var d,e=[],A=0,r=b.length;
for(c=!!c;
A<r;
A++)d=!!j(b[A],A),c!==d&&e.push(b[A]);
return e
},map:function(b,j,d){
var B,
s,A=[],r=0,l=b.length;
if(b instanceof e||l!==c&&"number"==typeof l&&(0<l&&b[0]&&b[l-1]||0===l||e.isArray(b)))for(;
r<l;
r++)B=j(b[r],r,d),null!=B&&(A[A.length]=B);
else for(s in b)B=j(b[s],s,d),null!=B&&(A[A.length]=B);
return A.concat.apply([],A)
},guid:1,proxy:function(b,j){
var d,B,s;
return"string"==typeof j&&(d=b[j],j=b,b=d),e.isFunction(b)?(B=aa.call(arguments,2),s=function(){
return b.apply(j,B.concat(aa.call(arguments)))
},s.guid=b.guid=b.guid||e.guid++,s):c
},access:function(b,j,d,B,s,A,r){
var l,f=
null==d,g=0,n=b.length;
if(d&&"object"==typeof d){
for(g in d)e.access(b,j,g,d[g],1,A,B);
s=1
}else if(B!==c){
l=r===c&&e.isFunction(B);
f&&(l?(l=j,j=function(b,v,j){
return l.call(e(b),j)
}):(j.call(b,B),j=null));
if(j)for(;
g<n;
g++)j(b[g],d,l?B.call(b[g],g,j(b[g],d)):B,r);
s=1
}return s?b:f?j.call(b):n?j(b[0],d):A
},now:function(){
return(new Date).getTime()
}
});
e.ready.promise=function(v){
if(!Da)if(Da=e.Deferred(),"complete"===C.readyState)setTimeout(e.ready,1);
else if(C.addEventListener)C.addEventListener("DOMContentLoaded",
Fa,!1),b.addEventListener("load",e.ready,!1);
else{
C.attachEvent("onreadystatechange",Fa);
b.attachEvent("onload",e.ready);
var j=!1;
try{
j=null==b.frameElement&&C.documentElement
}catch(c){

}j&&j.doScroll&&function s(){
if(!e.isReady){
try{
j.doScroll("left")
}catch(b){
return setTimeout(s,50)
}e.ready()
}
}()
}return Da.promise(v)
};
e.each("Boolean Number String Function Array Date RegExp Object".split(" "),function(b,j){
Hb["[object "+j+"]"]=j.toLowerCase()
});
Db=e(C);
var Ib={

};
e.Callbacks=function(b){
var j;
if("string"==
typeof b){
if(!(j=Ib[b])){
j=b;
var d=Ib[j]={

};
j=(e.each(j.split(fa),function(b,v){
d[v]=!0
}),d)
}
}else j=e.extend({

},b);
b=j;
var B,s,A,r,l,f,g=[],n=!b.once&&[],u=function(j){
B=b.memory&&j;
s=!0;
f=r||0;
r=0;
l=g.length;
for(A=!0;
g&&f<l;
f++)if(!1===g[f].apply(j[0],j[1])&&b.stopOnFalse){
B=!1;
break
}A=!1;
g&&(n?n.length&&u(n.shift()):B?g=[]:m.disable())
},m={
add:function(){
if(g){
var j=g.length;
(function xc(j){
e.each(j,function(j,c){
var d=e.type(c);
"function"===d&&(!b.unique||!m.has(c))?g.push(c):c&&c.length&&"string"!==
d&&xc(c)
})
})(arguments);
A?l=g.length:B&&(r=j,u(B))
}return this
},remove:function(){
return g&&e.each(arguments,function(b,v){
for(var j;
-1<(j=e.inArray(v,g,j));
)g.splice(j,1),A&&(j<=l&&l--,j<=f&&f--)
}),this
},has:function(b){
return-1<e.inArray(b,g)
},empty:function(){
return g=[],this
},disable:function(){
return g=n=B=c,this
},disabled:function(){
return!g
},lock:function(){
return n=c,B||m.disable(),this
},locked:function(){
return!n
},fireWith:function(b,v){
return v=v||[],v=[b,v.slice?v.slice():v],g&&(!s||n)&&
(A?n.push(v):u(v)),this
},fire:function(){
return m.fireWith(this,arguments),this
},fired:function(){
return!!s
}
};
return m
};
e.extend({
Deferred:function(b){
var j=[["resolve","done",e.Callbacks("once memory"),"resolved"],["reject","fail",e.Callbacks("once memory"),"rejected"],["notify","progress",e.Callbacks("memory")]],c="pending",d={
state:function(){
return c
},always:function(){
return s.done(arguments).fail(arguments),this
},then:function(){
var b=arguments;
return e.Deferred(function(v){
e.each(j,function(j,
c){
var d=c[0],z=b[j];
s[c[1]](e.isFunction(z)?function(){
var b=z.apply(this,arguments);
b&&e.isFunction(b.promise)?b.promise().done(v.resolve).fail(v.reject).progress(v.notify):v[d+"With"](this===s?v:this,[b])
}:v[d])
});
b=null
}).promise()
},promise:function(b){
return null!=b?e.extend(b,d):d
}
},s={

};
return d.pipe=d.then,e.each(j,function(b,v){
var e=v[2],l=v[3];
d[v[1]]=e.add;
l&&e.add(function(){
c=l
},j[b^1][2].disable,j[2][2].lock);
s[v[0]]=e.fire;
s[v[0]+"With"]=e.fireWith
}),d.promise(s),b&&b.call(s,s),s
},
when:function(b){
var j=0,c=aa.call(arguments),d=c.length,s=1!==d||b&&e.isFunction(b.promise)?d:0,A=1===s?b:e.Deferred(),r=function(b,v,j){
return function(c){
v[b]=this;
j[b]=1<arguments.length?aa.call(arguments):c;
j===l?A.notifyWith(v,j):--s||A.resolveWith(v,j)
}
},l,f,g;
if(1<d){
l=Array(d);
f=Array(d);
for(g=Array(d);
j<d;
j++)c[j]&&e.isFunction(c[j].promise)?c[j].promise().done(r(j,g,c)).fail(A.reject).progress(r(j,f,l)):--s
}return s||A.resolveWith(g,c),A.promise()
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
var v,j,c,d,e=C.getElementsByTagName("body")[0];
e&&(v=C.createElement("div"),v.style.cssText=
"visibility:hidden;
border:0;
width:0;
height:0;
position:static;
top:0;
margin-top:1px",e.insertBefore(v,e.firstChild),j=C.createElement("div"),v.appendChild(j),j.innerHTML="<table><tr><td></td><td>t</td></tr></table>",c=j.getElementsByTagName("td"),c[0].style.cssText="padding:0;
margin:0;
border:0;
display:none",ua=0===c[0].offsetHeight,c[0].style.display="",c[1].style.display="none",O.reliableHiddenOffsets=ua&&0===c[0].offsetHeight,j.innerHTML="",j.style.cssText="box-sizing:border-box;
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
O.boxSizing=4===j.offsetWidth,O.doesNotIncludeMarginInBodyOffset=1!==e.offsetTop,b.getComputedStyle&&(O.pixelPosition="1%"!==(b.getComputedStyle(j,null)||{

}).top,O.boxSizingReliable="4px"===(b.getComputedStyle(j,null)||{
width:"4px"
}).width,d=C.createElement("div"),d.style.cssText=j.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
",d.style.marginRight=d.style.width="0",j.style.width="1px",j.appendChild(d),O.reliableMarginRight=!parseFloat((b.getComputedStyle(d,null)||{

}).marginRight)),
"undefined"!=typeof j.style.zoom&&(j.innerHTML="",j.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
width:1px;
padding:1px;
display:inline;
zoom:1",O.inlineBlockNeedsLayout=3===j.offsetWidth,j.style.display="block",j.style.overflow="visible",j.innerHTML="<div></div>",j.firstChild.style.width="5px",O.shrinkWrapBlocks=3!==j.offsetWidth,v.style.zoom=1),e.removeChild(v))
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
},data:function(b,j,d,B){
if(e.acceptData(b)){
var s,A,r=e.expando,l="string"==typeof j,f=b.nodeType,g=f?e.cache:b,n=f?b[r]:b[r]&&r;
if(n&&g[n]&&(B||g[n].data)||!(l&&d===c)){
n||(f?b[r]=n=e.deletedIds.pop()||e.guid++:n=r);
g[n]||(g[n]={

},
f||(g[n].toJSON=e.noop));
if("object"==typeof j||"function"==typeof j)B?g[n]=e.extend(g[n],j):g[n].data=e.extend(g[n].data,j);
return s=g[n],B||(s.data||(s.data={

}),s=s.data),d!==c&&(s[e.camelCase(j)]=d),l?(A=s[j],null==A&&(A=s[e.camelCase(j)])):A=s,A
}
}
},removeData:function(b,j,c){
if(e.acceptData(b)){
var d,s,l,r=b.nodeType,g=r?e.cache:b,n=r?b[e.expando]:e.expando;
if(g[n]){
if(j&&(d=c?g[n]:g[n].data)){
e.isArray(j)||(j in d?j=[j]:(j=e.camelCase(j),j in d?j=[j]:j=j.split(" ")));
s=0;
for(l=j.length;
s<l;
s++)delete d[j[s]];

if(!(c?f:e.isEmptyObject)(d))return
}if(c||!(delete g[n].data,!f(g[n])))r?e.cleanData([b],!0):e.support.deleteExpando||g!=g.window?delete g[n]:g[n]=null
}
}
},_data:function(b,j,c){
return e.data(b,j,c,!0)
},acceptData:function(b){
var j=b.nodeName&&e.noData[b.nodeName.toLowerCase()];
return!j||!0!==j&&b.getAttribute("classid")===j
}
});
e.fn.extend({
data:function(b,j){
var z,B,s,l,r,f=this[0],g=0,n=null;
if(b===c){
if(this.length&&(n=e.data(f),1===f.nodeType&&!e._data(f,"parsedAttrs"))){
s=f.attributes;
for(r=s.length;
g<
r;
g++)l=s[g].name,l.indexOf("data-")||(l=e.camelCase(l.substring(5)),d(f,l,n[l]));
e._data(f,"parsedAttrs",!0)
}return n
}return"object"==typeof b?this.each(function(){
e.data(this,b)
}):(z=b.split(".",2),z[1]=z[1]?"."+z[1]:"",B=z[1]+"!",e.access(this,function(j){
if(j===c)return n=this.triggerHandler("getData"+B,[z[0]]),n===c&&f&&(n=e.data(f,b),n=d(f,b,n)),n===c&&z[1]?this.data(z[0]):n;
z[1]=j;
this.each(function(){
var c=e(this);
c.triggerHandler("setData"+B,z);
e.data(this,b,j);
c.triggerHandler("changeData"+
B,z)
})
},null,j,1<arguments.length,null,!1))
},removeData:function(b){
return this.each(function(){
e.removeData(this,b)
})
}
});
e.extend({
queue:function(b,j,c){
var d;
if(b)return j=(j||"fx")+"queue",d=e._data(b,j),c&&(!d||e.isArray(c)?d=e._data(b,j,e.makeArray(c)):d.push(c)),d||[]
},dequeue:function(b,j){
j=j||"fx";
var c=e.queue(b,j),d=c.length,s=c.shift(),l=e._queueHooks(b,j),r=function(){
e.dequeue(b,j)
};
"inprogress"===s&&(s=c.shift(),d--);
s&&("fx"===j&&c.unshift("inprogress"),delete l.stop,s.call(b,r,l));

!d&&l&&l.empty.fire()
},_queueHooks:function(b,j){
var c=j+"queueHooks";
return e._data(b,c)||e._data(b,c,{
empty:e.Callbacks("once memory").add(function(){
e.removeData(b,j+"queue",!0);
e.removeData(b,c,!0)
})
})
}
});
e.fn.extend({
queue:function(b,j){
var d=2;
return"string"!=typeof b&&(j=b,b="fx",d--),arguments.length<d?e.queue(this[0],b):j===c?this:this.each(function(){
var c=e.queue(this,b,j);
e._queueHooks(this,b);
"fx"===b&&"inprogress"!==c[0]&&e.dequeue(this,b)
})
},dequeue:function(b){
return this.each(function(){
e.dequeue(this,
b)
})
},delay:function(b,j){
return b=e.fx?e.fx.speeds[b]||b:b,j=j||"fx",this.queue(j,function(j,c){
var d=setTimeout(j,b);
c.stop=function(){
clearTimeout(d)
}
})
},clearQueue:function(b){
return this.queue(b||"fx",[])
},promise:function(b,j){
var d,B=1,s=e.Deferred(),l=this,r=this.length,f=function(){
--B||s.resolveWith(l,[l])
};
"string"!=typeof b&&(j=b,b=c);
for(b=b||"fx";
r--;
)(d=e._data(l[r],b+"queueHooks"))&&d.empty&&(B++,d.empty.add(f));
return f(),s.promise(j)
}
});
var ba,Kb,Lb,Mb=/[\t\r\n]/g,Oc=/\r/g,Pc=/^(?:button|input)$/i,
Qc=/^(?:button|input|object|select|textarea)$/i,Rc=/^a(?:rea|)$/i,Nb=/^(?:autofocus|autoplay|async|checked|controls|defer|disabled|hidden|loop|multiple|open|readonly|required|scoped|selected)$/i,Ob=e.support.getSetAttribute;
e.fn.extend({
attr:function(b,j){
return e.access(this,e.attr,b,j,1<arguments.length)
},removeAttr:function(b){
return this.each(function(){
e.removeAttr(this,b)
})
},prop:function(b,j){
return e.access(this,e.prop,b,j,1<arguments.length)
},removeProp:function(b){
return b=e.propFix[b]||
b,this.each(function(){
try{
this[b]=c,delete this[b]
}catch(j){

}
})
},addClass:function(b){
var j,c,d,s,l,r,f;
if(e.isFunction(b))return this.each(function(j){
e(this).addClass(b.call(this,j,this.className))
});
if(b&&"string"==typeof b){
j=b.split(fa);
c=0;
for(d=this.length;
c<d;
c++)if(s=this[c],1===s.nodeType)if(!s.className&&1===j.length)s.className=b;
else{
l=" "+s.className+" ";
r=0;
for(f=j.length;
r<f;
r++)0>l.indexOf(" "+j[r]+" ")&&(l+=j[r]+" ");
s.className=e.trim(l)
}
}return this
},removeClass:function(b){
var j,
d,B,s,l,r,f;
if(e.isFunction(b))return this.each(function(j){
e(this).removeClass(b.call(this,j,this.className))
});
if(b&&"string"==typeof b||b===c){
j=(b||"").split(fa);
r=0;
for(f=this.length;
r<f;
r++)if(B=this[r],1===B.nodeType&&B.className){
d=(" "+B.className+" ").replace(Mb," ");
s=0;
for(l=j.length;
s<l;
s++)for(;
0<=d.indexOf(" "+j[s]+" ");
)d=d.replace(" "+j[s]+" "," ");
B.className=b?e.trim(d):""
}
}return this
},toggleClass:function(b,j){
var c=typeof b,d="boolean"==typeof j;
return e.isFunction(b)?this.each(function(c){
e(this).toggleClass(b.call(this,
c,this.className,j),j)
}):this.each(function(){
if("string"===c)for(var s,l=0,r=e(this),f=j,g=b.split(fa);
s=g[l++];
)f=d?f:!r.hasClass(s),r[f?"addClass":"removeClass"](s);
else if("undefined"===c||"boolean"===c)this.className&&e._data(this,"__className__",this.className),this.className=this.className||!1===b?"":e._data(this,"__className__")||""
})
},hasClass:function(b){
b=" "+b+" ";
for(var j=0,c=this.length;
j<c;
j++)if(1===this[j].nodeType&&0<=(" "+this[j].className+" ").replace(Mb," ").indexOf(b))return!0;

return!1
},val:function(b){
var j,d,B,s=this[0];
if(arguments.length)return B=e.isFunction(b),this.each(function(d){
var z,s=e(this);
if(1===this.nodeType&&(B?z=b.call(this,d,s.val()):z=b,null==z?z="":"number"==typeof z?z+="":e.isArray(z)&&(z=e.map(z,function(b){
return null==b?"":b+""
})),j=e.valHooks[this.type]||e.valHooks[this.nodeName.toLowerCase()],!j||!("set"in j)||j.set(this,z,"value")===c))this.value=z
});
if(s)return j=e.valHooks[s.type]||e.valHooks[s.nodeName.toLowerCase()],j&&"get"in j&&(d=j.get(s,
"value"))!==c?d:(d=s.value,"string"==typeof d?d.replace(Oc,""):null==d?"":d)
}
});
e.extend({
valHooks:{
option:{
get:function(b){
var j=b.attributes.value;
return!j||j.specified?b.value:b.text
}
},select:{
get:function(b){
var j,c,d=b.selectedIndex,s=[],l=b.options,r="select-one"===b.type;
if(0>d)return null;
b=r?d:0;
for(c=r?d+1:l.length;
b<c;
b++)if(j=l[b],j.selected&&(e.support.optDisabled?!j.disabled:null===j.getAttribute("disabled"))&&(!j.parentNode.disabled||!e.nodeName(j.parentNode,"optgroup"))){
j=e(j).val();

if(r)return j;
s.push(j)
}return r&&!s.length&&l.length?e(l[d]).val():s
},set:function(b,j){
var c=e.makeArray(j);
return e(b).find("option").each(function(){
this.selected=0<=e.inArray(e(this).val(),c)
}),c.length||(b.selectedIndex=-1),c
}
}
},attrFn:{

},attr:function(b,j,d,B){
var s,l,r=b.nodeType;
if(b&&!(3===r||8===r||2===r)){
if(B&&e.isFunction(e.fn[j]))return e(b)[j](d);
if("undefined"==typeof b.getAttribute)return e.prop(b,j,d);
(B=1!==r||!e.isXMLDoc(b))&&(j=j.toLowerCase(),l=e.attrHooks[j]||(Nb.test(j)?Kb:
ba));
if(d!==c){
if(null===d){
e.removeAttr(b,j);
return
}return l&&"set"in l&&B&&(s=l.set(b,d,j))!==c?s:(b.setAttribute(j,d+""),d)
}return l&&"get"in l&&B&&null!==(s=l.get(b,j))?s:(s=b.getAttribute(j),null===s?c:s)
}
},removeAttr:function(b,j){
var c,d,s,l,r=0;
if(j&&1===b.nodeType)for(d=j.split(fa);
r<d.length;
r++)(s=d[r])&&(c=e.propFix[s]||s,l=Nb.test(s),l||e.attr(b,s,""),b.removeAttribute(Ob?s:c),l&&c in b&&(b[c]=!1))
},attrHooks:{
type:{
set:function(b,j){
if(Pc.test(b.nodeName)&&b.parentNode)e.error("type property can't be changed");

else if(!e.support.radioValue&&"radio"===j&&e.nodeName(b,"input")){
var c=b.value;
return b.setAttribute("type",j),c&&(b.value=c),j
}
}
},value:{
get:function(b,j){
return ba&&e.nodeName(b,"button")?ba.get(b,j):j in b?b.value:null
},set:function(b,j,c){
if(ba&&e.nodeName(b,"button"))return ba.set(b,j,c);
b.value=j
}
}
},propFix:{
tabindex:"tabIndex",readonly:"readOnly","for":"htmlFor","class":"className",maxlength:"maxLength",cellspacing:"cellSpacing",cellpadding:"cellPadding",rowspan:"rowSpan",colspan:"colSpan",
usemap:"useMap",frameborder:"frameBorder",contenteditable:"contentEditable"
},prop:function(b,j,d){
var B,s,l,r=b.nodeType;
if(b&&!(3===r||8===r||2===r))return l=1!==r||!e.isXMLDoc(b),l&&(j=e.propFix[j]||j,s=e.propHooks[j]),d!==c?s&&"set"in s&&(B=s.set(b,d,j))!==c?B:b[j]=d:s&&"get"in s&&null!==(B=s.get(b,j))?B:b[j]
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
var d,B=e.prop(b,j);
return!0===B||"boolean"!=typeof B&&(d=b.getAttributeNode(j))&&!1!==d.nodeValue?j.toLowerCase():c
},set:function(b,j,c){
var d;
return!1===j?e.removeAttr(b,c):(d=e.propFix[c]||c,d in b&&(b[d]=!0),b.setAttribute(c,c.toLowerCase())),c
}
};
Ob||(Lb={
name:!0,id:!0,coords:!0
},ba=e.valHooks.button={
get:function(b,j){
var d;
return d=b.getAttributeNode(j),d&&(Lb[j]?""!==d.value:d.specified)?d.value:c
},set:function(b,j,c){
var d=b.getAttributeNode(c);
return d||(d=C.createAttribute(c),b.setAttributeNode(d)),
d.value=j+""
}
},e.each(["width","height"],function(b,j){
e.attrHooks[j]=e.extend(e.attrHooks[j],{
set:function(b,c){
if(""===c)return b.setAttribute(j,"auto"),c
}
})
}),e.attrHooks.contenteditable={
get:ba.get,set:function(b,j,c){
""===j&&(j="false");
ba.set(b,j,c)
}
});
e.support.hrefNormalized||e.each(["href","src","width","height"],function(b,j){
e.attrHooks[j]=e.extend(e.attrHooks[j],{
get:function(b){
b=b.getAttribute(j,2);
return null===b?c:b
}
})
});
e.support.style||(e.attrHooks.style={
get:function(b){
return b.style.cssText.toLowerCase()||
c
},set:function(b,j){
return b.style.cssText=j+""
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
set:function(b,j){
if(e.isArray(j))return b.checked=0<=e.inArray(e(b).val(),j)
}
})
});
var db=/^(?:textarea|input|select)$/i,Pb=/^([^\.]*|)(?:\.(.+)|)$/,Sc=/(?:^|\s)hover(\.\S+|)\b/,Tc=/^key/,Uc=/^(?:mouse|contextmenu)|click/,Qb=/^(?:focusinfocus|focusoutblur)$/,Rb=function(b){
return e.event.special.hover?b:b.replace(Sc,"mouseenter$1 mouseleave$1")
};
e.event={
add:function(b,j,d,B,s){
var l,r,f,g,n,u,m,p,x;
if(!(3===b.nodeType||8===b.nodeType||!j||!d||!(l=e._data(b)))){
d.handler&&(m=d,d=m.handler,s=m.selector);

d.guid||(d.guid=e.guid++);
(f=l.events)||(l.events=f={

});
(r=l.handle)||(l.handle=r=function(b){
return"undefined"!=typeof e&&(!b||e.event.triggered!==b.type)?e.event.dispatch.apply(r.elem,arguments):c
},r.elem=b);
j=e.trim(Rb(j)).split(" ");
for(l=0;
l<j.length;
l++){
g=Pb.exec(j[l])||[];
n=g[1];
u=(g[2]||"").split(".").sort();
x=e.event.special[n]||{

};
n=(s?x.delegateType:x.bindType)||n;
x=e.event.special[n]||{

};
g=e.extend({
type:n,origType:g[1],data:B,handler:d,guid:d.guid,selector:s,needsContext:s&&e.expr.match.needsContext.test(s),
namespace:u.join(".")
},m);
p=f[n];
if(!p&&(p=f[n]=[],p.delegateCount=0,!x.setup||!1===x.setup.call(b,B,u,r)))b.addEventListener?b.addEventListener(n,r,!1):b.attachEvent&&b.attachEvent("on"+n,r);
x.add&&(x.add.call(b,g),g.handler.guid||(g.handler.guid=d.guid));
s?p.splice(p.delegateCount++,0,g):p.push(g);
e.event.global[n]=!0
}b=null
}
},global:{

},remove:function(b,j,c,d,s){
var l,r,f,g,n,u,m,p,x,q,D=e.hasData(b)&&e._data(b);
if(D&&(m=D.events)){
j=e.trim(Rb(j||"")).split(" ");
for(l=0;
l<j.length;
l++)if(r=Pb.exec(j[l])||
[],f=g=r[1],r=r[2],f){
p=e.event.special[f]||{

};
f=(d?p.delegateType:p.bindType)||f;
x=m[f]||[];
n=x.length;
r=r?RegExp("(^|\\.)"+r.split(".").sort().join("\\.(?:.*\\.|)")+"(\\.|$)"):null;
for(u=0;
u<x.length;
u++)q=x[u],(s||g===q.origType)&&(!c||c.guid===q.guid)&&(!r||r.test(q.namespace))&&(!d||d===q.selector||"**"===d&&q.selector)&&(x.splice(u--,1),q.selector&&x.delegateCount--,p.remove&&p.remove.call(b,q));
0===x.length&&n!==x.length&&((!p.teardown||!1===p.teardown.call(b,r,D.handle))&&e.removeEvent(b,
f,D.handle),delete m[f])
}else for(f in m)e.event.remove(b,f+j[l],c,d,!0);
e.isEmptyObject(m)&&(delete D.handle,e.removeData(b,"events",!0))
}
},customEvent:{
getData:!0,setData:!0,changeData:!0
},trigger:function(v,j,d,l){
if(!d||3!==d.nodeType&&8!==d.nodeType){
var s,f,r,g,n,u,m,p=v.type||v;
g=[];
if(!Qb.test(p+e.event.triggered)&&(0<=p.indexOf("!")&&(p=p.slice(0,-1),s=!0),0<=p.indexOf(".")&&(g=p.split("."),p=g.shift(),g.sort()),d&&!e.event.customEvent[p]||e.event.global[p]))if(v="object"==typeof v?v[e.expando]?
v:new e.Event(p,v):new e.Event(p),v.type=p,v.isTrigger=!0,v.exclusive=s,v.namespace=g.join("."),v.namespace_re=v.namespace?RegExp("(^|\\.)"+g.join("\\.(?:.*\\.|)")+"(\\.|$)"):null,g=0>p.indexOf(":")?"on"+p:"",d){
if(v.result=c,v.target||(v.target=d),j=null!=j?e.makeArray(j):[],j.unshift(v),n=e.event.special[p]||{

},!(n.trigger&&!1===n.trigger.apply(d,j))){
m=[[d,n.bindType||p]];
if(!l&&!n.noBubble&&!e.isWindow(d)){
f=n.delegateType||p;
s=Qb.test(f+p)?d:d.parentNode;
for(r=d;
s;
s=s.parentNode)m.push([s,f]),
r=s;
r===(d.ownerDocument||C)&&m.push([r.defaultView||r.parentWindow||b,f])
}for(f=0;
f<m.length&&!v.isPropagationStopped();
f++)s=m[f][0],v.type=m[f][1],(u=(e._data(s,"events")||{

})[v.type]&&e._data(s,"handle"))&&u.apply(s,j),(u=g&&s[g])&&e.acceptData(s)&&u.apply&&!1===u.apply(s,j)&&v.preventDefault();
return v.type=p,!l&&!v.isDefaultPrevented()&&(!n._default||!1===n._default.apply(d.ownerDocument,j))&&("click"!==p||!e.nodeName(d,"a"))&&e.acceptData(d)&&g&&d[p]&&("focus"!==p&&"blur"!==p||0!==v.target.offsetWidth)&&
!e.isWindow(d)&&(r=d[g],r&&(d[g]=null),e.event.triggered=p,d[p](),e.event.triggered=c,r&&(d[g]=r)),v.result
}
}else for(f in d=e.cache,d)d[f].events&&d[f].events[p]&&e.event.trigger(v,j,d[f].handle.elem,!0)
}
},dispatch:function(v){
v=e.event.fix(v||b.event);
var j,d,l,s,f,r,g=(e._data(this,"events")||{

})[v.type]||[],n=g.delegateCount,u=aa.call(arguments),m=!v.exclusive&&!v.namespace,p=e.event.special[v.type]||{

},x=[];
u[0]=v;
v.delegateTarget=this;
if(!(p.preDispatch&&!1===p.preDispatch.call(this,v))){
if(n&&
(!v.button||"click"!==v.type))for(d=v.target;
d!=this;
d=d.parentNode||this)if(!0!==d.disabled||"click"!==v.type){
s={

};
f=[];
for(j=0;
j<n;
j++)l=g[j],r=l.selector,s[r]===c&&(s[r]=l.needsContext?0<=e(r,this).index(d):e.find(r,this,null,[d]).length),s[r]&&f.push(l);
f.length&&x.push({
elem:d,matches:f
})
}g.length>n&&x.push({
elem:this,matches:g.slice(n)
});
for(j=0;
j<x.length&&!v.isPropagationStopped();
j++){
s=x[j];
v.currentTarget=s.elem;
for(d=0;
d<s.matches.length&&!v.isImmediatePropagationStopped();
d++)if(l=s.matches[d],
m||!v.namespace&&!l.namespace||v.namespace_re&&v.namespace_re.test(l.namespace))v.data=l.data,v.handleObj=l,l=((e.event.special[l.origType]||{

}).handle||l.handler).apply(s.elem,u),l!==c&&(v.result=l,!1===l&&(v.preventDefault(),v.stopPropagation()))
}return p.postDispatch&&p.postDispatch.call(this,v),v.result
}
},props:"attrChange attrName relatedNode srcElement altKey bubbles cancelable ctrlKey currentTarget eventPhase metaKey relatedTarget shiftKey target timeStamp view which".split(" "),fixHooks:{

},
keyHooks:{
props:["char","charCode","key","keyCode"],filter:function(b,j){
return null==b.which&&(b.which=null!=j.charCode?j.charCode:j.keyCode),b
}
},mouseHooks:{
props:"button buttons clientX clientY fromElement offsetX offsetY pageX pageY screenX screenY toElement".split(" "),filter:function(b,j){
var d,e,l,f=j.button,r=j.fromElement;
return null==b.pageX&&null!=j.clientX&&(d=b.target.ownerDocument||C,e=d.documentElement,l=d.body,b.pageX=j.clientX+(e&&e.scrollLeft||l&&l.scrollLeft||0)-(e&&e.clientLeft||
l&&l.clientLeft||0),b.pageY=j.clientY+(e&&e.scrollTop||l&&l.scrollTop||0)-(e&&e.clientTop||l&&l.clientTop||0)),!b.relatedTarget&&r&&(b.relatedTarget=r===b.target?j.toElement:r),!b.which&&f!==c&&(b.which=f&1?1:f&2?3:f&4?2:0),b
}
},fix:function(b){
if(b[e.expando])return b;
var j,c,d=b,l=e.event.fixHooks[b.type]||{

},f=l.props?this.props.concat(l.props):this.props;
b=e.Event(d);
for(j=f.length;
j;
)c=f[--j],b[c]=d[c];
return b.target||(b.target=d.srcElement||C),3===b.target.nodeType&&(b.target=b.target.parentNode),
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
e.isWindow(this)&&(this.onbeforeunload=c)
},teardown:function(b,j){
this.onbeforeunload===j&&(this.onbeforeunload=null)
}
}
},simulate:function(b,j,c,d){
b=e.extend(new e.Event,c,{
type:b,isSimulated:!0,originalEvent:{

}
});
d?e.event.trigger(b,null,j):e.event.dispatch.call(j,b);
b.isDefaultPrevented()&&c.preventDefault()
}
};
e.event.handle=
e.event.dispatch;
e.removeEvent=C.removeEventListener?function(b,j,c){
b.removeEventListener&&b.removeEventListener(j,c,!1)
}:function(b,j,c){
j="on"+j;
b.detachEvent&&("undefined"==typeof b[j]&&(b[j]=null),b.detachEvent(j,c))
};
e.Event=function(b,j){
if(this instanceof e.Event)b&&b.type?(this.originalEvent=b,this.type=b.type,this.isDefaultPrevented=b.defaultPrevented||!1===b.returnValue||b.getPreventDefault&&b.getPreventDefault()?m:g):this.type=b,j&&e.extend(this,j),this.timeStamp=b&&b.timeStamp||e.now(),
this[e.expando]=!0;
else return new e.Event(b,j)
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
},isDefaultPrevented:g,isPropagationStopped:g,isImmediatePropagationStopped:g
};

e.each({
mouseenter:"mouseover",mouseleave:"mouseout"
},function(b,j){
e.event.special[b]={
delegateType:j,bindType:j,handle:function(b){
var c,v=b.relatedTarget,d=b.handleObj;
if(!v||v!==this&&!e.contains(this,v))b.type=d.origType,c=d.handler.apply(this,arguments),b.type=j;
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
var j=b.target;
if(this!==j||b.isSimulated||b.isTrigger||"radio"!==j.type&&"checkbox"!==j.type)return b.handleObj.handler.apply(this,arguments)
},teardown:function(){
return e.event.remove(this,"._change"),!db.test(this.nodeName)
}
});
e.support.focusinBubbles||e.each({
focus:"focusin",blur:"focusout"
},function(b,j){
var c=0,d=function(b){
e.event.simulate(j,b.target,e.event.fix(b),!0)
};
e.event.special[j]=
{
setup:function(){
0===c++&&C.addEventListener(b,d,!0)
},teardown:function(){
0===--c&&C.removeEventListener(b,d,!0)
}
}
});
e.fn.extend({
on:function(b,j,d,l,f){
var n,r;
if("object"==typeof b){
"string"!=typeof j&&(d=d||j,j=c);
for(r in b)this.on(r,j,d,b[r],f);
return this
}null==d&&null==l?(l=j,d=j=c):null==l&&("string"==typeof j?(l=d,d=c):(l=d,d=j,j=c));
if(!1===l)l=g;
else if(!l)return this;
return 1===f&&(n=l,l=function(b){
return e().off(b),n.apply(this,arguments)
},l.guid=n.guid||(n.guid=e.guid++)),this.each(function(){
e.event.add(this,
b,l,d,j)
})
},one:function(b,c,d,e){
return this.on(b,c,d,e,1)
},off:function(b,j,d){
var l,f;
if(b&&b.preventDefault&&b.handleObj)return l=b.handleObj,e(b.delegateTarget).off(l.namespace?l.origType+"."+l.namespace:l.origType,l.selector,l.handler),this;
if("object"==typeof b){
for(f in b)this.off(f,j,b[f]);
return this
}if(!1===j||"function"==typeof j)d=j,j=c;
return!1===d&&(d=g),this.each(function(){
e.event.remove(this,b,d,j)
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
b.guid||e.guid++,l=0,f=function(d){
var z=(e._data(this,"lastToggle"+b.guid)||0)%l;
return e._data(this,"lastToggle"+b.guid,z+1),d.preventDefault(),c[z].apply(this,arguments)||!1
};
for(f.guid=d;
l<c.length;
)c[l++].guid=d;
return this.click(f)
},hover:function(b,c){
return this.mouseenter(b).mouseleave(c||b)
}
});
e.each("blur focus focusin focusout load resize scroll unload click dblclick mousedown mouseup mousemove mouseover mouseout mouseenter mouseleave change select submit keydown keypress keyup error contextmenu".split(" "),
function(b,c){
e.fn[c]=function(b,d){
return null==d&&(d=b,b=null),0<arguments.length?this.on(c,null,b,d):this.trigger(c)
};
Tc.test(c)&&(e.event.fixHooks[c]=e.event.keyHooks);
Uc.test(c)&&(e.event.fixHooks[c]=e.event.mouseHooks)
});
var Vc=b,G=function(b,c,d,e){
d=d||[];
c=c||X;
var l,f,r,g,n=c.nodeType;
if(!b||"string"!=typeof b)return d;
if(1!==n&&9!==n)return[];
r=Ka(c);
if(!r&&!e&&(l=Wc.exec(b)))if(g=l[1])if(9===n){
f=c.getElementById(g);
if(!f||!f.parentNode)return d;
if(f.id===g)return d.push(f),d
}else{
if(c.ownerDocument&&
(f=c.ownerDocument.getElementById(g))&&Sb(c,f)&&f.id===g)return d.push(f),d
}else{
if(l[2])return oa.apply(d,pa.call(c.getElementsByTagName(b),0)),d;
if((g=l[3])&&Tb&&c.getElementsByClassName)return oa.apply(d,pa.call(c.getElementsByClassName(g),0)),d
}return eb(b.replace(La,"$1"),c,d,e,r)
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
+c,Y(function(d,e){
for(var l,f=b([],d.length,c),r=f.length;
r--;
)d[l=f[r]]&&(d[l]=!(e[l]=d[l]))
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
var d,e,l,f,r,g,n;
if(r=Vb[I][b])return c?0:r.slice(0);
r=b;
g=[];
for(n=L.preFilter;
r;
){
if(!d||(e=Xc.exec(r)))e&&(r=r.slice(e[0].length)),g.push(l=[]);
d=!1;
if(e=Yc.exec(r))l.push(d=new Wb(e.shift())),r=r.slice(d.length),d.type=e[0].replace(La," ");
for(f in L.filter)(e=Na[f].exec(r))&&
(!n[f]||(e=n[f](e,X,!0)))&&(l.push(d=new Wb(e.shift())),r=r.slice(d.length),d.type=f,d.matches=e);
if(!d)break
}return c?r.length:r?G.error(b):Vb(b,g).slice(0)
},gb=function(b,c,d){
var e=c.dir,l=d&&"parentNode"===c.dir,f=Zc++;
return c.first?function(c,j,d){
for(;
c=c[e];
)if(l||1===c.nodeType)return b(c,j,d)
}:function(c,j,d){
if(d)for(;
c=c[e];
){
if((l||1===c.nodeType)&&b(c,j,d))return c
}else for(var z,g=wa+" "+f+" ",n=g+fb;
c=c[e];
)if(l||1===c.nodeType){
if((z=c[I])===n)return c.sizset;
if("string"==typeof z&&
0===z.indexOf(g)){
if(c.sizset)return c
}else{
c[I]=n;
if(b(c,j,d))return c.sizset=!0,c;
c.sizset=!1
}
}
}
},hb=function(b){
return 1<b.length?function(c,d,e){
for(var l=b.length;
l--;
)if(!b[l](c,d,e))return!1;
return!0
}:b[0]
},Pa=function(b,c,d,e,l){
for(var f,g=[],n=0,u=b.length,m=null!=c;
n<u;
n++)if(f=b[n])if(!d||d(f,e,l))g.push(f),m&&c.push(n);
return g
},ib=function(b,c,d,e,l,f){
return e&&!e[I]&&(e=ib(e)),l&&!l[I]&&(l=ib(l,f)),Y(function(f,g,n,A){
if(!f||!l){
var u,m,p=[],x=[],q=g.length;
if(!(m=f)){
m=c||"*";
var D=
n.nodeType?[n]:n,t=[];
u=0;
for(var y=D.length;
u<y;
u++)G(m,D[u],t,f);
m=t
}D=b&&(f||!c)?Pa(m,p,b,n,A):m;
t=d?l||(f?b:q||e)?[]:g:D;
d&&d(D,t,n,A);
if(e){
m=Pa(t,x);
e(m,[],n,A);
for(n=m.length;
n--;
)if(u=m[n])t[x[n]]=!(D[x[n]]=u)
}if(f)for(n=b&&t.length;
n--;
){
if(u=t[n])f[p[n]]=!(g[p[n]]=u)
}else t=Pa(t===g?t.splice(q,t.length):t),l?l(null,g,t,A):oa.apply(g,t)
}
})
},jb=function(b){
var c,d,e,l=b.length,f=L.relative[b[0].type];
d=f||L.relative[" "];
for(var g=f?1:0,n=gb(function(b){
return b===c
},d,!0),u=gb(function(b){
return-1<
Xb.call(c,b)
},d,!0),m=[function(b,d,v){
return!f&&(v||d!==Qa)||((c=d).nodeType?n(b,d,v):u(b,d,v))
}];
g<l;
g++)if(d=L.relative[b[g].type])m=[gb(hb(m),d)];
else{
d=L.filter[b[g].type].apply(null,b[g].matches);
if(d[I]){
for(e=++g;
e<l&&!L.relative[b[e].type];
e++);
return ib(1<g&&hb(m),1<g&&b.slice(0,g-1).join("").replace(La,"$1"),d,g<e&&jb(b.slice(g,e)),e<l&&jb(b=b.slice(e)),e<l&&b.join(""))
}m.push(d)
}return hb(m)
},eb=function(b,c,d,e,l){
var f,g,n,u,m=Oa(b);
if(!e&&1===m.length){
g=m[0]=m[0].slice(0);
if(2<g.length&&
"ID"===(n=g[0]).type&&9===c.nodeType&&!l&&L.relative[g[1].type]){
c=L.find.ID(n.matches[0].replace(ja,""),c,l)[0];
if(!c)return d;
b=b.slice(g.shift().length)
}for(f=Na.POS.test(b)?-1:g.length-1;
0<=f;
f--){
n=g[f];
if(L.relative[u=n.type])break;
if(u=L.find[u])if(e=u(n.matches[0].replace(ja,""),kb.test(g[0].type)&&c.parentNode||c,l)){
g.splice(f,1);
b=e.length&&g.join("");
if(!b)return oa.apply(d,pa.call(e,0)),d;
break
}
}
}return lb(b,m)(e,c,l,d,kb.test(b)),d
},Yb=function(){

},fb,mb,L,Ra,Ka,Sb,lb,nb,xa,Qa,Zb=!0,
I=("sizcache"+Math.random()).replace(".",""),Wb=String,X=Vc.document,W=X.documentElement,wa=0,Zc=0,$c=[].pop,oa=[].push,pa=[].slice,Xb=[].indexOf||function(b){
for(var c=0,d=this.length;
c<d;
c++)if(this[c]===b)return c;
return-1
},Y=function(b,c){
return b[I]=null==c||c,b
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
b.id=I+0;
b.innerHTML="<a name='"+I+"'></a><div name='"+I+"'></div>";
W.insertBefore(b,W.firstChild);
var c=X.getElementsByName&&
X.getElementsByName(I).length===2+X.getElementsByName(I+0).length;
return mb=!X.getElementById(I),W.removeChild(b),c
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
}G.matches=function(b,c){
return G(b,null,null,c)
};
G.matchesSelector=function(b,c){
return 0<G(c,null,null,[b]).length
};
Ra=G.getText=function(b){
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
Ka=G.isXML=function(b){
return(b=b&&(b.ownerDocument||b).documentElement)?"HTML"!==b.nodeName:!1
};
Sb=G.contains=W.contains?function(b,c){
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
var d,e=Ka(b);
return e||(c=c.toLowerCase()),(d=L.attrHandle[c])?d(b):e||fd?b.getAttribute(c):(d=b.getAttributeNode(c),d?"boolean"==typeof b[c]?b[c]?c:null:d.specified?d.value:null:null)
};
L=G.selectors={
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
for(var e,l=[],f=0;
e=d[f];
f++)1===e.nodeType&&l.push(e);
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
return b[1]=b[1].toLowerCase(),"nth"===b[1]?(b[2]||G.error(b[0]),b[3]=+(b[3]?b[4]+(b[5]||1):
2*("even"===b[2]||"odd"===b[2])),b[4]=+(b[6]+b[7]||"odd"===b[2])):b[2]&&G.error(b[0]),b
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
var c=$b[I][b];
return c||(c=$b(b,RegExp("(^|[\\x20\\t\\r\\n\\f])"+b+"([\\x20\\t\\r\\n\\f]|$)"))),function(b){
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
var c,j;
c=b.parentNode;
if(1===d&&0===e)return!0;
if(c){
j=0;
for(c=c.firstChild;
c&&!(1===c.nodeType&&(j++,b===c));
c=c.nextSibling);

}return j-=e,j===d||0===j%d&&0<=j/d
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
for(var v,l=e(b,c),f=l.length;
f--;
)v=Xb.call(b,l[f]),b[v]=!(d[v]=l[f])
}):function(b){
return e(b,0,d)
}):e
}
},pseudos:{
not:Y(function(b){
var c=[],d=[],e=lb(b.replace(La,"$1"));

return e[I]?Y(function(b,c,d,j){
j=e(b,null,j,[]);
for(var v=b.length;
v--;
)if(d=j[v])b[v]=!(c[v]=d)
}):function(b,v,l){
return c[0]=b,e(c,null,l,d),!d.pop()
}
}),has:Y(function(b){
return function(c){
return 0<G(b,c).length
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
var d,e,l=[],f=[];
d=b.parentNode;
e=c.parentNode;
var g=d;
if(d===e)return Ma(b,c);
if(!d)return-1;
if(!e)return 1;
for(;
g;
)l.unshift(g),g=g.parentNode;
for(g=e;
g;
)f.unshift(g),g=g.parentNode;
d=l.length;
e=f.length;
for(g=0;
g<d&&g<e;
g++)if(l[g]!==f[g])return Ma(l[g],f[g]);
return g===d?Ma(b,f[g],-1):Ma(l[g],c,1)
};
[0,0].sort(nb);
Zb=!xa;
G.uniqueSort=function(b){
var c,d=1;
xa=Zb;
b.sort(nb);
if(xa)for(;
c=b[d];
d++)c===b[d-1]&&b.splice(d--,1);

return b
};
G.error=function(b){
throw Error("Syntax error, unrecognized expression: "+b);

};
lb=G.compile=function(b,c){
var d,e=[],l=[],f=ac[I][b];
if(!f){
c||(c=Oa(b));
for(d=c.length;
d--;
)f=jb(c[d]),f[I]?e.push(f):l.push(f);
var g=0<e.length,n=0<l.length,u=function(b,c,d,j,v){
var f,z,m=[],A=0,p="0",x=b&&[],q=null!=v,t=Qa,D=b||n&&L.find.TAG("*",v&&c.parentNode||c),y=wa+=null==t?1:Math.E;
for(q&&(Qa=c!==X&&c,fb=u.el);
null!=(v=D[p]);
p++){
if(n&&v){
for(f=0;
z=l[f];
f++)if(z(v,c,d)){
j.push(v);
break
}q&&(wa=y,fb=
++u.el)
}g&&((v=!z&&v)&&A--,b&&x.push(v))
}A+=p;
if(g&&p!==A){
for(f=0;
z=e[f];
f++)z(x,m,c,d);
if(b){
if(0<A)for(;
p--;
)!x[p]&&!m[p]&&(m[p]=$c.call(j));
m=Pa(m)
}oa.apply(j,m);
q&&!b&&0<m.length&&1<A+e.length&&G.uniqueSort(j)
}return q&&(wa=y,Qa=t),x
};
d=(u.el=0,g?Y(u):u);
f=ac(b,d)
}return f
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
eb=function(b,c,d,e,l){
if(!e&&!l&&(!Z||!Z.test(b))){
var f,g,n=!0,m=I;
g=c;
f=9===c.nodeType&&b;
if(1===c.nodeType&&"object"!==c.nodeName.toLowerCase()){
f=Oa(b);
(n=c.getAttribute("id"))?m=n.replace(id,"\\$&"):c.setAttribute("id",m);
m="[id='"+m+"'] ";
for(g=f.length;
g--;
)f[g]=m+f[g].join("");
g=kb.test(b)&&c.parentNode||c;
f=f.join(",")
}if(f)try{
return oa.apply(d,pa.call(g.querySelectorAll(f),0)),d
}catch(u){

}finally{
n||c.removeAttribute("id")
}
}return hd(b,c,d,e,l)
};
Ta&&
(ca(function(b){
cc=Ta.call(b,"div");
try{
Ta.call(b,"[test!='']:sizzle"),Sa.push("!=",pb)
}catch(c){

}
}),Sa=RegExp(Sa.join("|")),G.matchesSelector=function(b,c){
c=c.replace(jd,"='$1']");
if(!Ka(b)&&!Sa.test(c)&&(!Z||!Z.test(c)))try{
var d=Ta.call(b,c);
if(d||cc||b.document&&11!==b.document.nodeType)return d
}catch(e){

}return 0<G(c,null,null,[b]).length
})
}L.pseudos.nth=L.pseudos.eq;
L.filters=Yb.prototype=L.pseudos;
L.setFilters=new Yb;
G.attr=e.attr;
e.find=G;
e.expr=G.selectors;
e.expr[":"]=e.expr.pseudos;
e.unique=
G.uniqueSort;
e.text=G.getText;
e.isXMLDoc=G.isXML;
e.contains=G.contains;
var kd=/Until$/,ld=/^(?:parents|prev(?:Until|All))/,uc=/^.[^:#\[\.,]*$/,dc=e.expr.match.needsContext,md={
children:!0,contents:!0,next:!0,prev:!0
};
e.fn.extend({
find:function(b){
var c,d,l,f,g,n,m=this;
if("string"!=typeof b)return e(b).filter(function(){
c=0;
for(d=m.length;
c<d;
c++)if(e.contains(m[c],this))return!0
});
n=this.pushStack("","find",b);
c=0;
for(d=this.length;
c<d;
c++)if(l=n.length,e.find(b,this[c],n),0<c)for(f=l;
f<n.length;
f++)for(g=
0;
g<l;
g++)if(n[g]===n[f]){
n.splice(f--,1);
break
}return n
},has:function(b){
var c,d=e(b,this),l=d.length;
return this.filter(function(){
for(c=0;
c<l;
c++)if(e.contains(this,d[c]))return!0
})
},not:function(b){
return this.pushStack(p(this,b,!1),"not",b)
},filter:function(b){
return this.pushStack(p(this,b,!0),"filter",b)
},is:function(b){
return!!b&&("string"==typeof b?dc.test(b)?0<=e(b,this.context).index(this[0]):0<e.filter(b,this).length:0<this.filter(b).length)
},closest:function(b,c){
for(var d,l=0,f=this.length,
g=[],n=dc.test(b)||"string"!=typeof b?e(b,c||this.context):0;
l<f;
l++)for(d=this[l];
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
[b]:b),l=e.merge(this.get(),d);
return this.pushStack(q(d[0])||q(l[0])?l:e.unique(l))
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
return y(b,"nextSibling")
},prev:function(b){
return y(b,"previousSibling")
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
e.fn[b]=function(d,l){
var f=e.map(this,c,d);
return kd.test(b)||
(l=d),l&&"string"==typeof l&&(f=e.filter(l,f)),f=1<this.length&&!md[b]?e.unique(f):f,1<this.length&&ld.test(b)&&(f=f.reverse()),this.pushStack(f,b,aa.call(arguments).join(","))
}
});
e.extend({
filter:function(b,c,d){
return d&&(b=":not("+b+")"),1===c.length?e.find.matchesSelector(c[0],b)?[c[0]]:[]:e.find.matches(b,c)
},dir:function(b,d,l){
var f=[];
for(b=b[d];
b&&9!==b.nodeType&&(l===c||1!==b.nodeType||!e(b).is(l));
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
var wb="abbr|article|aside|audio|bdi|canvas|data|datalist|details|figcaption|figure|footer|header|hgroup|mark|meter|nav|output|progress|section|summary|time|video",nd=/ jQuery\d+="(?:null|\d+)"/g,qb=/^\s+/,ec=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([\w:]+)[^>]*)\/>/gi,fc=/<([\w:]+)/,od=/<tbody/i,pd=/<|&#?\w+;
/,qd=/<(?:script|style|link)/i,rd=/<(?:script|object|embed|option|style)/i,rb=RegExp("<(?:"+wb+")[\\s/>]","i"),xb=/^(?:checkbox|radio)$/,
gc=/checked\s*(?:[^=]|=\s*.checked.)/i,sd=/\/(java|ecma)script/i,td=/^\s*<!(?:\[CDATA\[|\-\-)|[\]\-]{
2
}>\s*$/g,V={
option:[1,"<select multiple='multiple'>","</select>"],legend:[1,"<fieldset>","</fieldset>"],thead:[1,"<table>","</table>"],tr:[2,"<table><tbody>","</tbody></table>"],td:[3,"<table><tbody><tr>","</tr></tbody></table>"],col:[2,"<table><tbody></tbody><colgroup>","</colgroup></table>"],area:[1,"<map>","</map>"],_default:[0,"",""]
},hc=x(C),sb=hc.appendChild(C.createElement("div"));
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
if(!q(this[0]))return this.domManip(arguments,!1,function(b){
this.parentNode.insertBefore(b,this)
});
if(arguments.length){
var b=e.clean(arguments);
return this.pushStack(e.merge(b,
this),"before",this.selector)
}
},after:function(){
if(!q(this[0]))return this.domManip(arguments,!1,function(b){
this.parentNode.insertBefore(b,this.nextSibling)
});
if(arguments.length){
var b=e.clean(arguments);
return this.pushStack(e.merge(this,b),"after",this.selector)
}
},remove:function(b,c){
for(var d,l=0;
null!=(d=this[l]);
l++)if(!b||e.filter(b,[d]).length)!c&&1===d.nodeType&&(e.cleanData(d.getElementsByTagName("*")),e.cleanData([d])),d.parentNode&&d.parentNode.removeChild(d);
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

},l=0,f=this.length;
if(b===c)return 1===d.nodeType?d.innerHTML.replace(nd,""):c;
if("string"==typeof b&&!qd.test(b)&&(e.support.htmlSerialize||!rb.test(b))&&(e.support.leadingWhitespace||!qb.test(b))&&
!V[(fc.exec(b)||["",""])[1].toLowerCase()]){
b=b.replace(ec,"<$1></$2>");
try{
for(;
l<f;
l++)d=this[l]||{

},1===d.nodeType&&(e.cleanData(d.getElementsByTagName("*")),d.innerHTML=b);
d=0
}catch(v){

}
}d&&this.empty().append(b)
},null,b,arguments.length)
},replaceWith:function(b){
return q(this[0])?this.length?this.pushStack(e(e.isFunction(b)?b():b),"replaceWith",b):this:e.isFunction(b)?this.each(function(c){
var d=e(this),l=d.html();
d.replaceWith(b.call(this,c,l))
}):("string"!=typeof b&&(b=e(b).detach()),this.each(function(){
var c=
this.nextSibling,d=this.parentNode;
e(this).remove();
c?e(c).before(b):e(d).append(b)
}))
},detach:function(b){
return this.remove(b,!0)
},domManip:function(b,d,l){
b=[].concat.apply([],b);
var f,g,n,r=0,m=b[0],u=[],p=this.length;
if(!e.support.checkClone&&1<p&&"string"==typeof m&&gc.test(m))return this.each(function(){
e(this).domManip(b,d,l)
});
if(e.isFunction(m))return this.each(function(f){
var g=e(this);
b[0]=m.call(this,f,d?g.html():c);
g.domManip(b,d,l)
});
if(this[0]){
f=e.buildFragment(b,this,u);
n=f.fragment;

g=n.firstChild;
1===n.childNodes.length&&(n=g);
if(g){
d=d&&e.nodeName(g,"tr");
for(f=f.cacheable||p-1;
r<p;
r++)l.call(d&&e.nodeName(this[r],"table")?this[r].getElementsByTagName("tbody")[0]||this[r].appendChild(this[r].ownerDocument.createElement("tbody")):this[r],r===f?n:e.clone(n,!0,!0))
}n=g=null;
u.length&&e.each(u,function(b,c){
c.src?e.ajax?e.ajax({
url:c.src,type:"GET",dataType:"script",async:!1,global:!1,"throws":!0
}):e.error("no ajax"):e.globalEval((c.text||c.textContent||c.innerHTML||"").replace(td,
""));
c.parentNode&&c.parentNode.removeChild(c)
})
}return this
}
});
e.buildFragment=function(b,d,l){
var f,g,n,r=b[0];
return d=d||C,d=!d.nodeType&&d[0]||d,d=d.ownerDocument||d,1===b.length&&"string"==typeof r&&512>r.length&&d===C&&"<"===r.charAt(0)&&!rd.test(r)&&(e.support.checkClone||!gc.test(r))&&(e.support.html5Clone||!rb.test(r))&&(g=!0,f=e.fragments[r],n=f!==c),f||(f=d.createDocumentFragment(),e.clean(b,d,f,l),g&&(e.fragments[r]=n&&f)),{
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
var l,f=0,g=[];
d=e(d);
var n=d.length;
l=1===this.length&&this[0].parentNode;
if((null==l||l&&11===l.nodeType&&1===l.childNodes.length)&&1===n)return d[c](this[0]),this;
for(;
f<n;
f++)l=(0<f?this.clone(!0):this).get(),e(d[f])[c](l),g=g.concat(l);
return this.pushStack(g,b,d.selector)
}
});
e.extend({
clone:function(b,c,d){
var f,g,m,r;
e.support.html5Clone||e.isXMLDoc(b)||!rb.test("<"+b.nodeName+
">")?r=b.cloneNode(!0):(sb.innerHTML=b.outerHTML,sb.removeChild(r=sb.firstChild));
if((!e.support.noCloneEvent||!e.support.noCloneChecked)&&(1===b.nodeType||11===b.nodeType)&&!e.isXMLDoc(b)){
l(b,r);
f=n(b);
g=n(r);
for(m=0;
f[m];
++m)g[m]&&l(f[m],g[m])
}if(c&&(t(b,r),d)){
f=n(b);
g=n(r);
for(m=0;
f[m];
++m)t(f[m],g[m])
}return r
},clean:function(b,c,d,l){
var f,g,n,m,p,q,t,D=c===C&&hc,y=[];
if(!c||"undefined"==typeof c.createDocumentFragment)c=C;
for(f=0;
null!=(n=b[f]);
f++)if("number"==typeof n&&(n+=""),n){
if("string"==
typeof n)if(pd.test(n)){
D=D||x(c);
q=c.createElement("div");
D.appendChild(q);
n=n.replace(ec,"<$1></$2>");
g=(fc.exec(n)||["",""])[1].toLowerCase();
m=V[g]||V._default;
p=m[0];
for(q.innerHTML=m[1]+n+m[2];
p--;
)q=q.lastChild;
if(!e.support.tbody){
p=od.test(n);
m="table"===g&&!p?q.firstChild&&q.firstChild.childNodes:"<table>"===m[1]&&!p?q.childNodes:[];
for(g=m.length-1;
0<=g;
--g)e.nodeName(m[g],"tbody")&&!m[g].childNodes.length&&m[g].parentNode.removeChild(m[g])
}!e.support.leadingWhitespace&&qb.test(n)&&q.insertBefore(c.createTextNode(qb.exec(n)[0]),
q.firstChild);
n=q.childNodes;
q.parentNode.removeChild(q)
}else n=c.createTextNode(n);
n.nodeType?y.push(n):e.merge(y,n)
}q&&(n=q=D=null);
if(!e.support.appendChecked)for(f=0;
null!=(n=y[f]);
f++)e.nodeName(n,"input")?u(n):"undefined"!=typeof n.getElementsByTagName&&e.grep(n.getElementsByTagName("input"),u);
if(d){
b=function(b){
if(!b.type||sd.test(b.type))return l?l.push(b.parentNode?b.parentNode.removeChild(b):b):d.appendChild(b)
};
for(f=0;
null!=(n=y[f]);
f++)if(!e.nodeName(n,"script")||!b(n))d.appendChild(n),
"undefined"!=typeof n.getElementsByTagName&&(t=e.grep(e.merge([],n.getElementsByTagName("script")),b),y.splice.apply(y,[f+1,0].concat(t)),f+=t.length)
}return y
},cleanData:function(b,c){
for(var d,l,f,g,n=0,m=e.expando,u=e.cache,p=e.support.deleteExpando,x=e.event.special;
null!=(f=b[n]);
n++)if(c||e.acceptData(f))if(d=(l=f[m])&&u[l]){
if(d.events)for(g in d.events)x[g]?e.event.remove(f,g):e.removeEvent(f,g,d.handle);
u[l]&&(delete u[l],p?delete f[m]:f.removeAttribute?f.removeAttribute(m):f[m]=null,e.deletedIds.push(l))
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
b.fn.init=function(d,l){
return l&&l instanceof e&&!(l instanceof b)&&(l=b(l)),e.fn.init.call(this,d,l,c)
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
return e.access(this,function(b,d,j){
return j!==c?e.style(b,d,j):e.css(b,d)
},b,d,1<arguments.length)
},show:function(){
return F(this,!0)
},hide:function(){
return F(this)
},toggle:function(b,c){
var d="boolean"==typeof b;
return e.isFunction(b)&&e.isFunction(c)?zd.apply(this,arguments):this.each(function(){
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
},style:function(b,d,l,f){
if(b&&!(3===b.nodeType||8===b.nodeType||!b.style)){
var g,n,m,u=e.camelCase(d),p=b.style;
d=e.cssProps[u]||(e.cssProps[u]=D(p,u));
m=e.cssHooks[d]||e.cssHooks[u];
if(l===c)return m&&"get"in m&&(g=m.get(b,
!1,f))!==c?g:p[d];
n=typeof l;
"string"===n&&(g=xd.exec(l))&&(l=(g[1]+1)*g[2]+parseFloat(e.css(b,d)),n="number");
if(!(null==l||"number"===n&&isNaN(l)))if("number"===n&&!e.cssNumber[u]&&(l+="px"),!m||!("set"in m)||(l=m.set(b,l,f))!==c)try{
p[d]=l
}catch(x){

}
}
},css:function(b,d,l,f){
var g,n,m,u=e.camelCase(d);
return d=e.cssProps[u]||(e.cssProps[u]=D(b.style,u)),m=e.cssHooks[d]||e.cssHooks[u],m&&"get"in m&&(g=m.get(b,!0,f)),g===c&&(g=Q(b,d)),"normal"===g&&d in jc&&(g=jc[d]),l||f!==c?(n=parseFloat(g),l||
e.isNumeric(n)?n||0:g):g
},swap:function(b,c,d){
var e,l={

};
for(e in c)l[e]=b.style[e],b.style[e]=c[e];
d=d.call(b);
for(e in c)b.style[e]=l[e];
return d
}
});
b.getComputedStyle?Q=function(c,d){
var l,f,g,n,m=b.getComputedStyle(c,null),u=c.style;
return m&&(l=m[d],""===l&&!e.contains(c.ownerDocument,c)&&(l=e.style(c,d)),ya.test(l)&&ic.test(d)&&(f=u.width,g=u.minWidth,n=u.maxWidth,u.minWidth=u.maxWidth=u.width=l,l=m.width,u.width=f,u.minWidth=g,u.maxWidth=n)),l
}:C.documentElement.currentStyle&&(Q=function(b,
c){
var d,e,l=b.currentStyle&&b.currentStyle[c],f=b.style;
return null==l&&f&&f[c]&&(l=f[c]),ya.test(l)&&!vd.test(c)&&(d=f.left,e=b.runtimeStyle&&b.runtimeStyle.left,e&&(b.runtimeStyle.left=b.currentStyle.left),f.left="fontSize"===c?"1em":l,l=f.pixelLeft+"px",f.left=d,e&&(b.runtimeStyle.left=e)),""===l?"auto":l
});
e.each(["height","width"],function(b,c){
e.cssHooks[c]={
get:function(b,d,l){
if(d)return 0===b.offsetWidth&&wd.test(Q(b,"display"))?e.swap(b,yd,function(){
return H(b,c,l)
}):H(b,c,l)
},set:function(b,
d,l){
return E(b,d,l?Xa(b,c,l,e.support.boxSizing&&"border-box"===e.css(b,"boxSizing")):0)
}
}
});
e.support.opacity||(e.cssHooks.opacity={
get:function(b,c){
return ud.test((c&&b.currentStyle?b.currentStyle.filter:b.style.filter)||"")?0.01*parseFloat(RegExp.$1)+"":c?"1":""
},set:function(b,c){
var d=b.style,l=b.currentStyle,f=e.isNumeric(c)?"alpha(opacity="+100*c+")":"",g=l&&l.filter||d.filter||"";
d.zoom=1;
if(!(1<=c&&""===e.trim(g.replace(tb,""))&&d.removeAttribute&&(d.removeAttribute("filter"),l&&!l.filter)))d.filter=
tb.test(g)?g.replace(tb,f):g+" "+f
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
var l=Q(b,c);
return ya.test(l)?e(b).position()[c]+"px":l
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
var e="string"==typeof d?d.split(" "):[d],l={

};
for(d=0;
4>d;
d++)l[b+ea[d]+c]=e[d]||e[d-2]||e[0];
return l
}
};
ic.test(b)||(e.cssHooks[b+c].set=E)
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
var l,f=[],g=function(b,c){
c=e.isFunction(c)?c():null==c?"":c;
f[f.length]=encodeURIComponent(b)+"="+encodeURIComponent(c)
};
d===c&&(d=e.ajaxSettings&&e.ajaxSettings.traditional);
if(e.isArray(b)||b.jquery&&!e.isPlainObject(b))e.each(b,function(){
g(this.name,this.value)
});
else for(l in b)M(l,b[l],d,g);
return f.join("&").replace(Ad,"+")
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
e.fn.load=function(b,d,l){
if("string"!=typeof b&&nc)return nc.apply(this,arguments);
if(!this.length)return this;
var f,g,n,m=this,u=b.indexOf(" ");
return 0<=u&&(f=b.slice(u,b.length),b=b.slice(0,u)),e.isFunction(d)?(l=d,d=c):d&&"object"==typeof d&&(g="POST"),e.ajax({
url:b,type:g,dataType:"html",
data:d,complete:function(b,c){
l&&m.each(l,n||[b.responseText,c,b])
}
}).done(function(b){
n=arguments;
m.html(f?e("<div>").append(b.replace(Hd,"")).find(f):b)
}),this
};
e.each("ajaxStart ajaxStop ajaxComplete ajaxError ajaxSuccess ajaxSend".split(" "),function(b,c){
e.fn[c]=function(b){
return this.on(c,b)
}
});
e.each(["get","post"],function(b,d){
e[d]=function(b,l,f,g){
return e.isFunction(l)&&(g=g||f,f=l,l=c),e.ajax({
type:d,url:b,data:l,success:f,dataType:g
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
function l(b,d,j,n){
var v,p,z,q,A,F=d;
if(2!==H){
H=2;
u&&clearTimeout(u);
m=c;
g=n||"";
J.readyState=0<b?4:0;
if(j){
q=t;
n=J;
var U,R,G,K,L=q.contents,M=q.dataTypes,P=q.responseFields;
for(R in P)R in j&&(n[P[R]]=j[R]);
for(;
"*"===M[0];
)M.shift(),
U===c&&(U=q.mimeType||n.getResponseHeader("content-type"));
if(U)for(R in L)if(L[R]&&L[R].test(U)){
M.unshift(R);
break
}if(M[0]in j)G=M[0];
else{
for(R in j){
if(!M[0]||q.converters[R+" "+M[0]]){
G=R;
break
}K||(K=R)
}G=G||K
}q=j=G?(G!==M[0]&&M.unshift(G),j[G]):void 0
}if(200<=b&&300>b||304===b)if(t.ifModified&&(A=J.getResponseHeader("Last-Modified"),A&&(e.lastModified[f]=A),A=J.getResponseHeader("Etag"),A&&(e.etag[f]=A)),304===b)F="notmodified",v=!0;
else{
var I;
a:{
v=t;
p=q;
var O,F=v.dataTypes.slice();
j=F[0];
U=
{

};
R=0;
v.dataFilter&&(p=v.dataFilter(p,v.dataType));
if(F[1])for(I in v.converters)U[I.toLowerCase()]=v.converters[I];
for(;
z=F[++R];
)if("*"!==z){
if("*"!==j&&j!==z){
I=U[j+" "+z]||U["* "+z];
if(!I)for(O in U)if(A=O.split(" "),A[1]===z&&(I=U[j+" "+A[0]]||U["* "+A[0]])){
!0===I?I=U[O]:!0!==U[O]&&(z=A[0],F.splice(R--,0,z));
break
}if(!0!==I)if(I&&v["throws"])p=I(p);
else try{
p=I(p)
}catch(Q){
I={
state:"parsererror",error:I?Q:"No conversion from "+j+" to "+z
};
break a
}
}j=z
}I={
state:"success",data:p
}
}v=I;
F=v.state;

p=v.data;
z=v.error;
v=!z
}else if(z=F,!F||b)F="error",0>b&&(b=0);
J.status=b;
J.statusText=(d||F)+"";
v?N.resolveWith(D,[p,F,J]):N.rejectWith(D,[J,F,z]);
J.statusCode(C);
C=c;
x&&y.trigger("ajax"+(v?"Success":"Error"),[J,t,v?p:z]);
E.fireWith(D,[J,F]);
x&&(y.trigger("ajaxComplete",[J,t]),--e.active||e.event.trigger("ajaxStop"))
}
}"object"==typeof b&&(d=b,b=c);
d=d||{

};
var f,g,n,m,u,p,x,q,t=e.ajaxSetup({

},d),D=t.context||t,y=D!==t&&(D.nodeType||D instanceof e)?e(D):e.event,N=e.Deferred(),E=e.Callbacks("once memory"),
C=t.statusCode||{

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
d=Ed.exec(g);
)n[d[1].toLowerCase()]=d[2];
d=n[b.toLowerCase()]
}return d===c?null:d
},overrideMimeType:function(b){
return H||(t.mimeType=b),this
},abort:function(b){
return b=b||K,m&&m.abort(b),l(0,b),this
}
};
N.promise(J);
J.success=J.done;

J.error=J.fail;
J.complete=E.add;
J.statusCode=function(b){
if(b){
var c;
if(2>H)for(c in b)C[c]=[C[c],b[c]];
else c=b[J.status],J.always(c)
}return this
};
t.url=((b||t.url)+"").replace(Dd,"").replace(Gd,qa[1]+"//");
t.dataTypes=e.trim(t.dataType||"*").toLowerCase().split(fa);
null==t.crossDomain&&(p=mc.exec(t.url.toLowerCase())||!1,t.crossDomain=p&&p.join(":")+(p[3]?"":"http:"===p[1]?80:443)!==qa.join(":")+(qa[3]?"":"http:"===qa[1]?80:443));
t.data&&t.processData&&"string"!=typeof t.data&&(t.data=e.param(t.data,
t.traditional));
na(Za,t,d,J);
if(2===H)return J;
x=t.global;
t.type=t.type.toUpperCase();
t.hasContent=!Fd.test(t.type);
x&&0===e.active++&&e.event.trigger("ajaxStart");
if(!t.hasContent&&(t.data&&(t.url+=(lc.test(t.url)?"&":"?")+t.data,delete t.data),f=t.url,!1===t.cache)){
p=e.now();
var L=t.url.replace(Id,"$1_="+p);
t.url=L+(L===t.url?(lc.test(t.url)?"&":"?")+"_="+p:"")
}(t.data&&t.hasContent&&!1!==t.contentType||d.contentType)&&J.setRequestHeader("Content-Type",t.contentType);
t.ifModified&&(f=f||t.url,
e.lastModified[f]&&J.setRequestHeader("If-Modified-Since",e.lastModified[f]),e.etag[f]&&J.setRequestHeader("If-None-Match",e.etag[f]));
J.setRequestHeader("Accept",t.dataTypes[0]&&t.accepts[t.dataTypes[0]]?t.accepts[t.dataTypes[0]]+("*"!==t.dataTypes[0]?", "+pc+";
 q=0.01":""):t.accepts["*"]);
for(q in t.headers)J.setRequestHeader(q,t.headers[q]);
if(!t.beforeSend||!1!==t.beforeSend.call(D,J,t)&&2!==H){
K="abort";
for(q in{
success:1,error:1,complete:1
})J[q](t[q]);
if(m=na(oc,t,d,J)){
J.readyState=1;
x&&y.trigger("ajaxSend",
[J,t]);
t.async&&0<t.timeout&&(u=setTimeout(function(){
J.abort("timeout")
},t.timeout));
try{
H=1,m.send(F,l)
}catch(M){
if(2>H)l(-1,M);
else throw M;

}
}else l(-1,"No Transport");
return J
}return J.abort()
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
e.ajaxPrefilter("json jsonp",function(d,j,l){
var f,g,n,m=d.data,u=d.url,p=!1!==d.jsonp,t=p&&Va.test(u),
q=p&&!t&&"string"==typeof m&&!(d.contentType||"").indexOf("application/x-www-form-urlencoded")&&Va.test(m);
if("jsonp"===d.dataTypes[0]||t||q)return f=d.jsonpCallback=e.isFunction(d.jsonpCallback)?d.jsonpCallback():d.jsonpCallback,g=b[f],t?d.url=u.replace(Va,"$1"+f):q?d.data=m.replace(Va,"$1"+f):p&&(d.url+=(Jd.test(u)?"&":"?")+d.jsonp+"="+f),d.converters["script json"]=function(){
return n||e.error(f+" was not called"),n[0]
},d.dataTypes[0]="json",b[f]=function(){
n=arguments
},l.always(function(){
b[f]=
g;
d[f]&&(d.jsonpCallback=j.jsonpCallback,qc.push(f));
n&&e.isFunction(g)&&g(n[0]);
n=g=c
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
send:function(l,f){
d=C.createElement("script");
d.async="async";
b.scriptCharset&&(d.charset=b.scriptCharset);
d.src=b.url;
d.onload=d.onreadystatechange=function(b,l){
if(l||!d.readyState||/loaded|complete/.test(d.readyState))d.onload=d.onreadystatechange=null,e&&d.parentNode&&e.removeChild(d),d=c,l||f(200,"success")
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
var l;
return{
send:function(f,g){
var n,m,u=d.xhr();
d.username?u.open(d.type,d.url,d.async,d.username,d.password):u.open(d.type,d.url,d.async);
if(d.xhrFields)for(m in d.xhrFields)u[m]=
d.xhrFields[m];
d.mimeType&&u.overrideMimeType&&u.overrideMimeType(d.mimeType);
!d.crossDomain&&!f["X-Requested-With"]&&(f["X-Requested-With"]="XMLHttpRequest");
try{
for(m in f)u.setRequestHeader(m,f[m])
}catch(p){

}u.send(d.hasContent&&d.data||null);
l=function(b,f){
var m,p,t,q,z;
try{
if(l&&(f||4===u.readyState))if(l=c,n&&(u.onreadystatechange=e.noop,ub&&delete ra[n]),f)4!==u.readyState&&u.abort();
else{
m=u.status;
t=u.getAllResponseHeaders();
q={

};
(z=u.responseXML)&&z.documentElement&&(q.xml=z);
try{
q.text=
u.responseText
}catch(x){

}try{
p=u.statusText
}catch(D){
p=""
}!m&&d.isLocal&&!d.crossDomain?m=q.text?200:404:1223===m&&(m=204)
}
}catch(A){
f||g(-1,A)
}q&&g(m,p,q,t)
};
d.async?4===u.readyState?setTimeout(l,0):(n=++Ld,ub&&(ra||(ra={

},e(b).unload(ub)),ra[n]=l),u.onreadystatechange=l):l()
},abort:function(){
l&&l(0,1)
}
}
}
});
var Aa,Wa,Md=/^(?:toggle|show|hide)$/,Nd=RegExp("^(?:([-+])=|)("+Ea+")([a-z%]*)$","i"),Od=/queueHooks$/,Ba=[function(b,c,d){
var l,f,g,n,m,u,p=this,t=b.style,q={

},x=[],D=b.nodeType&&N(b);
d.queue||
(m=e._queueHooks(b,"fx"),null==m.unqueued&&(m.unqueued=0,u=m.empty.fire,m.empty.fire=function(){
m.unqueued||u()
}),m.unqueued++,p.always(function(){
p.always(function(){
m.unqueued--;
e.queue(b,"fx").length||m.empty.fire()
})
}));
1===b.nodeType&&("height"in c||"width"in c)&&(d.overflow=[t.overflow,t.overflowX,t.overflowY],"inline"===e.css(b,"display")&&"none"===e.css(b,"float")&&(!e.support.inlineBlockNeedsLayout||"inline"===P(b.nodeName)?t.display="inline-block":t.zoom=1));
d.overflow&&(t.overflow="hidden",
e.support.shrinkWrapBlocks||p.done(function(){
t.overflow=d.overflow[0];
t.overflowX=d.overflow[1];
t.overflowY=d.overflow[2]
}));
for(l in c)f=c[l],Md.exec(f)&&(delete c[l],f!==(D?"hide":"show")&&x.push(l));
if(f=x.length){
g=e._data(b,"fxshow")||e._data(b,"fxshow",{

});
D?e(b).show():p.done(function(){
e(b).hide()
});
p.done(function(){
var c;
e.removeData(b,"fxshow",!0);
for(c in q)e.style(b,c,q[c])
});
for(l=0;
l<f;
l++)c=x[l],n=p.createTween(c,D?g[c]:0),q[c]=g[c]||e.style(b,c),c in g||(g[c]=n.start,D&&(n.end=n.start,
n.start="width"===c||"height"===c?1:0))
}
}],ta={
"*":[function(b,c){
var d,l,f=this.createTween(b,c),g=Nd.exec(c),n=f.cur(),m=+n||0,u=1,p=20;
if(g){
d=+g[2];
l=g[3]||(e.cssNumber[b]?"":"px");
if("px"!==l&&m){
m=e.css(f.elem,b,!0)||d||1;
do u=u||".5",m/=u,e.style(f.elem,b,m+l);
while(u!==(u=f.cur()/n)&&1!==u&&--p)
}f.unit=l;
f.start=m;
f.end=g[1]?m+(g[1]+1)*d:d
}return f
}]
};
e.Animation=e.extend(Bb,{
tweener:function(b,c){
e.isFunction(b)?(c=b,b=["*"]):b=b.split(" ");
for(var d,l=0,f=b.length;
l<f;
l++)d=b[l],ta[d]=ta[d]||
[],ta[d].unshift(c)
},prefilter:function(b,c){
c?Ba.unshift(b):Ba.push(b)
}
});
e.Tween=S;
S.prototype={
constructor:S,init:function(b,c,d,l,f,g){
this.elem=b;
this.prop=d;
this.easing=f||"swing";
this.options=c;
this.start=this.now=this.cur();
this.end=l;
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
e.fn[c]=function(l,f,g){
return null==l||"boolean"==typeof l||!b&&e.isFunction(l)&&e.isFunction(f)?d.apply(this,arguments):this.animate(Ca(c,!0),l,f,g)
}
});
e.fn.extend({
fadeTo:function(b,c,d,e){
return this.filter(N).css("opacity",
0).show().end().animate({
opacity:c
},b,d,e)
},animate:function(b,c,d,l){
var f=e.isEmptyObject(b),g=e.speed(c,d,l);
c=function(){
var c=Bb(this,e.extend({

},b),g);
f&&c.stop(!0)
};
return f||!1===g.queue?this.each(c):this.queue(g.queue,c)
},stop:function(b,d,l){
var f=function(b){
var c=b.stop;
delete b.stop;
c(l)
};
return"string"!=typeof b&&(l=d,d=b,b=c),d&&!1!==b&&this.queue(b||"fx",[]),this.each(function(){
var c=!0,d=null!=b&&b+"queueHooks",j=e.timers,g=e._data(this);
if(d)g[d]&&g[d].stop&&f(g[d]);
else for(d in g)g[d]&&
g[d].stop&&Od.test(d)&&f(g[d]);
for(d=j.length;
d--;
)j[d].elem===this&&(null==b||j[d].queue===b)&&(j[d].anim.stop(l),c=!1,j.splice(d,1));
(c||!l)&&e.dequeue(this,b)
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
var l=b&&"object"==typeof b?e.extend({

},b):{
complete:d||!d&&c||e.isFunction(b)&&b,duration:b,
easing:d&&c||c&&!e.isFunction(c)&&c
};
l.duration=e.fx.off?0:"number"==typeof l.duration?l.duration:l.duration in e.fx.speeds?e.fx.speeds[l.duration]:e.fx.speeds._default;
if(null==l.queue||!0===l.queue)l.queue="fx";
return l.old=l.complete,l.complete=function(){
e.isFunction(l.old)&&l.old.call(this);
l.queue&&e.dequeue(this,l.queue)
},l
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
var d,l,f,g,n,m,u,p={
top:0,left:0
},t=this[0],q=t&&t.ownerDocument;
if(q)return(l=q.body)===t?e.offset.bodyOffset(t):(d=q.documentElement,e.contains(d,t)?("undefined"!=typeof t.getBoundingClientRect&&(p=t.getBoundingClientRect()),f=Cb(q),g=d.clientTop||l.clientTop||0,n=d.clientLeft||l.clientLeft||0,m=f.pageYOffset||d.scrollTop,u=f.pageXOffset||d.scrollLeft,{
top:p.top+m-g,left:p.left+u-n
}):p)
};
e.offset={
bodyOffset:function(b){
var c=b.offsetTop,
d=b.offsetLeft;
return e.support.doesNotIncludeMarginInBodyOffset&&(c+=parseFloat(e.css(b,"marginTop"))||0,d+=parseFloat(e.css(b,"marginLeft"))||0),{
top:c,left:d
}
},setOffset:function(b,c,d){
var l=e.css(b,"position");
"static"===l&&(b.style.position="relative");
var f=e(b),g=f.offset(),n=e.css(b,"top"),m=e.css(b,"left"),u={

},p={

},t,q;
("absolute"===l||"fixed"===l)&&-1<e.inArray("auto",[n,m])?(p=f.position(),t=p.top,q=p.left):(t=parseFloat(n)||0,q=parseFloat(m)||0);
e.isFunction(c)&&(c=c.call(b,d,g));
null!=
c.top&&(u.top=c.top-g.top+t);
null!=c.left&&(u.left=c.left-g.left+q);
"using"in c?c.using.call(b,u):f.css(u)
}
};
e.fn.extend({
position:function(){
if(this[0]){
var b=this[0],c=this.offsetParent(),d=this.offset(),l=rc.test(c[0].nodeName)?{
top:0,left:0
}:c.offset();
return d.top-=parseFloat(e.css(b,"marginTop"))||0,d.left-=parseFloat(e.css(b,"marginLeft"))||0,l.top+=parseFloat(e.css(c[0],"borderTopWidth"))||0,l.left+=parseFloat(e.css(c[0],"borderLeftWidth"))||0,{
top:d.top-l.top,left:d.left-l.left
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
var l=/Y/.test(d);
e.fn[b]=function(f){
return e.access(this,function(b,f,g){
var n=Cb(b);
if(g===c)return n?d in n?n[d]:n.document.documentElement[f]:b[f];
n?n.scrollTo(l?e(n).scrollLeft():g,l?g:e(n).scrollTop()):b[f]=g
},b,f,arguments.length,null)
}
});
e.each({
Height:"height",Width:"width"
},function(b,d){
e.each({
padding:"inner"+
b,content:d,"":"outer"+b
},function(l,f){
e.fn[f]=function(f,g){
var n=arguments.length&&(l||"boolean"!=typeof f),m=l||(!0===f||!0===g?"margin":"border");
return e.access(this,function(d,l,f){
var j;
return e.isWindow(d)?d.document.documentElement["client"+b]:9===d.nodeType?(j=d.documentElement,Math.max(d.body["scroll"+b],j["scroll"+b],d.body["offset"+b],j["offset"+b],j["client"+b])):f===c?e.css(d,l,f,m):e.style(d,l,f,m)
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

var portraitMode=!0,mobilePortraitWidth=480,mobilePortraitHeight=640,mobileLandscapeWidth=640,mobileLandscapeHeight=480,mobileWidth=portraitMode?mobilePortraitWidth:mobileLandscapeWidth,mobileHeight=portraitMode?mobilePortraitHeight:mobileLandscapeHeight,desktopWidth=640,desktopHeight=480,w,h,multiplier,destW,destH,dynamicClickableEntityDivs={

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
"true"!==getQueryVariable("webview")&&(window.onfocus=function(){
ig.game&&!ig.ua.mobile&&(ig.game.globalMute?(ig.game.globalMute=!1,ig.game.unmute()):ig.game.globalMute=!0)
},window.onblur=function(){
ig.game&&!ig.ua.mobile&&(ig.game.globalMute?ig.game.globalMute=!1:(ig.game.globalMute=!0,ig.game.mute()))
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
var m=document.createElement("object");

m.id="jukebox-flashstream-"+this.id;
m.setAttribute("type","application/x-shockwave-flash");
m.setAttribute("classid","clsid:d27cdb6e-ae6d-11cf-96b8-444553540000");
m.setAttribute("width","0");
m.setAttribute("height","0");
g.movie=d+"?x="+(Date.now?Date.now():+new Date);
g.flashvars=b.join("&amp;
");
for(f in g)b=document.createElement("param"),b.setAttribute("name",f),b.setAttribute("value",g[f]),m.appendChild(b);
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
d,f,g=0,m=c.length;
g<m;
g++)if(f=c[g].e,c[g].m.length&&"object"===typeof c[g].m)for(var q=0,y=c[g].m.length;
q<y;
q++)if(d=c[g].m[q],""!==b.canPlayType(d)){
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
}catch(p){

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
function b(b,g,m,q){
try{
var y=window.XDomainRequest?new XDomainRequest:new XMLHttpRequest,p;
switch(b){
case "single-metric-write":p=c+"/metric/write/"+d+"/"+g+"/"+m;
break;
case "single-metric-read":p=c+"/metric/read/single/"+d+"/"+g;
break;
case "multi-metric-write":p=c+"/metric/write";
break;
case "multi-metric-read":p=c+"/metric/read/multi/"+d+"?"+g;
break;
case "leaderboard-read":p=c+"/leaderboard/read/"+d+"?"+g;
break;
case "leaderboard-write":break;
default:console.log("no mode found")
}y.onerror=
function(){
console.log(y.responseText)
};
y.onload=function(){
var b=JSON.parse(y.responseText);
q?(console.log("passing to callback ..."),q(b)):console.log(b)
};
window.XDomainRequest?y.open("GET",p):y.open("GET",p,!0);
y.send()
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
}catch(m){
console.log(m)
}
},Read:function(c,d,m){
var q="";
for(i=0;
i<c.length;
i++)q+="metric_name=",q+=c[i],i!=c.length-1&&(q+="&");
q+=m?"&rank_ascending=yes":"&rank_ascending=no";
console.log(q);
b("multi-metric-read",q,0,d)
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
}catch(q){
console.log(q)
}
}
};
MarketJS.Login={
Basic:function(b,g){
var m={

};
m.game_key=d;
m.login_method="basic";
for(var q in b)m[q]=b[q];
console.log("login payload:",m);
try{
$.post(c+"/login",m,g)
}catch(y){
console.log(y)
}
}
};
MarketJS.Leaderboard={
Write:function(b,g,m,q){
var y={

};
y.game_key=d;
y.player_key=b;
y.metric_name=g;
y.metric_value=m;
y.cumulative=q?"true":"false";
try{
$.post(c+"/write/leaderboard",y,function(b){
console.log("Response: "+b)
})
}catch(p){
console.log(p)
}
},
Read:function(c,d,m,q){
c="metric_name="+c+(d?"&rank_ascending=yes":"&rank_ascending=no");
c+="&metric_count=";
c+=m;
b("leaderboard-read",c,0,q)
}
};
MarketJS.Platform={
Read:function(){
var b=/iPhone/i.test(navigator.userAgent),c=/iPad/i.test(navigator.userAgent),d=/android/i.test(navigator.userAgent),q=/(iPhone|iPod|iPad).*AppleWebKit(?!.*Safari)/i.test(navigator.userAgent);
return b?"iPhone":c?"iPad":d?"Android":q?"WebView":"Web"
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
var c=y[b];
return"string"===typeof c?c:"\\u"+("0000"+b.charCodeAt(0).toString(16)).slice(-4)
})+'"':'"'+b+'"'
}function d(b,f){
var l,g,u,D,y=m,F,E=f[b];
E&&"object"===typeof E&&"function"===typeof E.toJSON&&(E=E.toJSON(b));
"function"===typeof p&&(E=p.call(f,b,E));
switch(typeof E){
case "string":return c(E);
case "number":return isFinite(E)?String(E):"null";
case "boolean":case "null":return String(E);

case "object":if(!E)return"null";
m+=q;
F=[];
if("[object Array]"===Object.prototype.toString.apply(E)){
D=E.length;
for(l=0;
l<D;
l+=1)F[l]=d(l,E)||"null";
u=0===F.length?"[]":m?"[\n"+m+F.join(",\n"+m)+"\n"+y+"]":"["+F.join(",")+"]";
m=y;
return u
}if(p&&"object"===typeof p){
D=p.length;
for(l=0;
l<D;
l+=1)g=p[l],"string"===typeof g&&(u=d(g,E))&&F.push(c(g)+(m?": ":":")+u)
}else for(g in E)Object.hasOwnProperty.call(E,g)&&(u=d(g,E))&&F.push(c(g)+(m?": ":":")+u);
u=0===F.length?"{

}":m?"{
\n"+m+F.join(",\n"+m)+"\n"+
y+"
}":"{
"+F.join(",")+"
}";
m=y;
return u
}
}"function"!==typeof Date.prototype.toJSON&&(Date.prototype.toJSON=function(){
return isFinite(this.valueOf())?this.getUTCFullYear()+"-"+b(this.getUTCMonth()+1)+"-"+b(this.getUTCDate())+"T"+b(this.getUTCHours())+":"+b(this.getUTCMinutes())+":"+b(this.getUTCSeconds())+"Z":null
},String.prototype.toJSON=Number.prototype.toJSON=Boolean.prototype.toJSON=function(){
return this.valueOf()
});
var f=/[\u0000\u00ad\u0600-\u0604\u070f\u17b4\u17b5\u200c-\u200f\u2028-\u202f\u2060-\u206f\ufeff\ufff0-\uffff]/g,
g=/[\\\"\x00-\x1f\x7f-\x9f\u00ad\u0600-\u0604\u070f\u17b4\u17b5\u200c-\u200f\u2028-\u202f\u2060-\u206f\ufeff\ufff0-\uffff]/g,m,q,y={
"\b":"\\b","\t":"\\t","\n":"\\n","\f":"\\f","\r":"\\r",'"':'\\"',"\\":"\\\\"
},p;
"function"!==typeof JSON.stringify&&(JSON.stringify=function(b,c,l){
var f;
q=m="";
if("number"===typeof l)for(f=0;
f<l;
f+=1)q+=" ";
else"string"===typeof l&&(q=l);
if((p=c)&&"function"!==typeof c&&("object"!==typeof c||"number"!==typeof c.length))throw Error("JSON.stringify");
return d("",{
"":b
})
});

"function"!==typeof JSON.parse&&(JSON.parse=function(b,c){
function d(b,f){
var g,n,m=b[f];
if(m&&"object"===typeof m)for(g in m)Object.hasOwnProperty.call(m,g)&&(n=d(m,g),void 0!==n?m[g]=n:delete m[g]);
return c.call(b,f,m)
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
var m="undefined"===typeof c.createGain?c.createGainNode():c.createGain();
m.gain.value=1;
m.connect(c.destination)
}var q=function(){
this._volume=1;
this._muted=!1;
this.usingWebAudio=d;
this.noAudio=f;
this._howls=[]
};
q.prototype={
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
var y=new q,q=null;
if(!f)var q=new Audio,p={
mp3:!!q.canPlayType("audio/mpeg;
").replace(/^no$/,""),opus:!!q.canPlayType('audio/ogg;
 codecs="opus"').replace(/^no$/,""),ogg:!!q.canPlayType('audio/ogg;
 codecs="vorbis"').replace(/^no$/,""),wav:!!q.canPlayType('audio/wav;
 codecs="1"').replace(/^no$/,""),m4a:!!(q.canPlayType("audio/x-m4a;
")||q.canPlayType("audio/aac;
")).replace(/^no$/,
""),mp4:!!(q.canPlayType("audio/x-mp4;
")||q.canPlayType("audio/aac;
")).replace(/^no$/,""),weba:!!q.canPlayType('audio/webm;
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
if(!f){
for(var m=0;
m<d._urls.length;
m++){
var q,x;
if(d._format)q=d._format;
else if(x=d._urls[m].toLowerCase().split("?")[0],q=
(q=x.match(/.+\.([^?]+)(\?|$)/))&&2<=q.length?q:x.match(/data\:audio\/([^?]+);
/))q=q[1];
else{
d.on("loaderror");
return
}if(p[q]){
g=d._urls[m];
break
}
}if(g){
d._src=g;
if(d._webAudio){
var F=g;
if(F in b)d._duration=b[F].duration,t(d);
else{
var E=new XMLHttpRequest;
E.open("GET",F,!0);
E.responseType="arraybuffer";
E.onload=function(){
c.decodeAudioData(E.response,function(c){
c&&(b[F]=c,t(d,c))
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
}catch(Xa){
E.onerror()
}
}
}else{
var H=new Audio;
d._audioNode.push(H);
H.src=g;
H._pos=0;
H.preload="auto";
H.volume=y._muted?0:d._volume*y.volume();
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
g._inactiveNode(function(m){
m._sprite=d;
var p=0<m._pos?m._pos:g._sprite[d][0]/1E3,t=g._sprite[d][1]/1E3-m._pos,q=!(!g._loop&&!g._sprite[d][2]),x="string"===typeof f?f:
Math.round(Date.now()*Math.random())+"",H,P={
id:x,sprite:d,loop:q
};
H=setTimeout(function(){
!g._webAudio&&q&&g.stop(P.id,P.timer).play(d,P.id);
g._webAudio&&!q&&(g._nodeById(P.id).paused=!0,g._nodeById(P.id)._pos=0);
!g._webAudio&&!q&&g.stop(P.id,P.timer);
g.on("end",x)
},1E3*t);
g._onendTimer.push(H);
P.timer=g._onendTimer[g._onendTimer.length-1];
if(g._webAudio){
H=g._sprite[d][0]/1E3;
var M=g._sprite[d][1]/1E3;
m.id=x;
m.paused=!1;
H=[q,H,M];
M=g._nodeById(x);
M.bufferSource=c.createBufferSource();
M.bufferSource.buffer=
b[g._src];
M.bufferSource.connect(M.panner);
M.bufferSource.loop=H[0];
H[0]&&(M.bufferSource.loopStart=H[1],M.bufferSource.loopEnd=H[1]+H[2]);
M.bufferSource.playbackRate.value=g._rate;
g._playStart=c.currentTime;
m.gain.value=g._volume;
"undefined"===typeof m.bufferSource.start?m.bufferSource.noteGrainOn(0,p,t):m.bufferSource.start(0,p,t)
}else if(4===m.readyState)m.id=x,m.currentTime=p,m.muted=y._muted,m.volume=g._volume*y.volume(),setTimeout(function(){
m.play()
},0);
else{
g._clearEndTimer(H);
var za=d,na=
f,sa=function(){
g.play(za,na);
m.removeEventListener("canplaythrough",sa,!1)
};
m.addEventListener("canplaythrough",sa,!1);
return g
}g.on("play");
"function"===typeof f&&f(x);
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
b*y.volume());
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
var m=f?g._nodeById(f):g._activeNode();
m&&(g._pos3d=[b,c,d],m.panner.setPosition(b,c,d))
}
}else return g._pos3d;
return g
},fade:function(b,c,d,
f,g){
var m=this,p=Math.abs(b-c),t=b>c?"down":"up",p=p/0.01,q=d/p;
if(!m._loaded)return m.on("load",function(){
m.fade(b,c,d,f,g)
}),m;
m.volume(b,g);
for(var x=1;
x<=p;
x++)(function(){
var b=Math.round(1E3*(m._volume+("up"===t?0.01:-0.01)*x))/1E3;
setTimeout(function(){
m.volume(b,g);
b===c&&f&&f()
},q*x)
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
var m=d.requires[g];
ig.modules[m]?ig.modules[m].loaded||(f=!1):
(f=!1,ig._loadScript(m,d.name))
}f&&d.body&&(ig._loadQueue.splice(c,1),d.loaded=!0,d.body(),b=!0,c--)
}if(b)ig._execModules();
else if(!ig.baked&&0==ig._waitForOnload&&0!=ig._loadQueue.length){
b=[];
for(c=0;
c<ig._loadQueue.length;
c++){
f=[];
m=ig._loadQueue[c].requires;
for(g=0;
g<m.length;
g++)d=ig.modules[m[g]],(!d||!d.loaded)&&f.push(m[g]);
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
ig.ua.winPhone=/Windows Phone/i.test(navigator.userAgent);
ig.ua.iOS=ig.ua.iPhone||ig.ua.iPad;
ig.ua.is_uiwebview=/(iPhone|iPod|iPad).*AppleWebKit(?!.*Safari)/i.test(navigator.userAgent);
ig.ua.is_safari_or_uiwebview=/(iPhone|iPod|iPad).*AppleWebKit/i.test(navigator.userAgent);
ig.ua.iOS=ig.ua.iPhone||ig.ua.iPad;
ig.ua.iOS6_tag=/OS 6_/i.test(navigator.userAgent);

ig.ua.iOS6=(ig.ua.iPhone||ig.ua.iPad)&&ig.ua.iOS6_tag;
ig.ua.windowsPhone=/Windows Phone/i.test(navigator.userAgent);
ig.ua.windowsMobile=/iemobile/i.test(navigator.userAgent);
ig.ua.windows8=ig.ua.windowsPhone||ig.ua.windowsMobile;
ig.ua.mobile=ig.ua.iOS||ig.ua.android||ig.ua.winPhone||/mobile/i.test(navigator.userAgent);
ig.ua.touchDevice="ontouchstart"in b||b.navigator.msMaxTouchPoints;
document.location.href.match(/\?nocache/)&&ig.setNocache(!0)
},_initDOMReady:function(){
ig.modules["dom.ready"]?ig._execModules():
(ig._boot(),ig.modules["dom.ready"]={
requires:[],loaded:!1,body:null
},ig._waitForOnload++,"complete"===document.readyState?ig._DOMReady():(document.addEventListener("DOMContentLoaded",ig._DOMReady,!1),b.addEventListener("load",ig._DOMReady,!1)))
}
};
for(var c=["ms","moz","webkit","o"],d=0;
d<c.length&&!b.requestAnimationFrame;
d++)b.requestAnimationFrame=b[c[d]+"RequestAnimationFrame"];
if(b.requestAnimationFrame){
var f=1,g={

};
b.ig.setAnimation=function(c,d){
var m=f++;
g[m]=!0;
var l=function(){
g[m]&&(b.requestAnimationFrame(l,
d),c())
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
var m=!1,q=/xyz/.test(function(){
xyz
})?/\bparent\b/:/.*/;
b.ig.Class=function(){

};
var y=function(b){
var c=this.prototype,d={

},f;
for(f in b)"function"==typeof b[f]&&"function"==typeof c[f]&&q.test(b[f])?(d[f]=c[f],c[f]=function(b,c){
return function(){
var f=this.parent;
this.parent=d[b];
var g=
c.apply(this,arguments);
this.parent=f;
return g
}
}(f,b[f])):c[f]=b[f]
};
b.ig.Class.extend=function(c){
function d(){
if(!m){
if(this.staticInstantiate){
var b=this.staticInstantiate.apply(this,arguments);
if(b)return b
}for(var c in this)"object"==typeof this[c]&&(this[c]=ig.copy(this[c]));
this.init&&this.init.apply(this,arguments)
}return this
}var f=this.prototype;
m=!0;
var g=new this;
m=!1;
for(var n in c)g[n]="function"==typeof c[n]&&"function"==typeof f[n]&&q.test(c[n])?function(b,c){
return function(){
var d=
this.parent;
this.parent=f[b];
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
var c=this.width*b,d=this.height*b,f=ig.$new("canvas");

f.width=this.width;
f.height=this.height;
f=f.getContext("2d");
f.drawImage(this.data,0,0,this.width,this.height,0,0,this.width,this.height);
var f=f.getImageData(0,0,this.width,this.height),g=ig.$new("canvas");
g.width=c;
g.height=d;
for(var m=g.getContext("2d"),q=m.getImageData(0,0,c,d),y=0;
y<d;
y++)for(var p=0;
p<c;
p++){
var x=4*(Math.floor(y/b)*this.width+Math.floor(p/b)),t=4*(y*c+p);
q.data[t]=f.data[x];
q.data[t+1]=f.data[x+1];
q.data[t+2]=f.data[x+2];
q.data[t+3]=f.data[x+3]
}m.putImageData(q,0,0);
this.data=
g
},draw:function(b,c,d,f,g,m){
if(this.loaded){
var q=ig.system.scale;
g=(g?g:this.width)*q;
m=(m?m:this.height)*q;
ig.system.context.drawImage(this.data,d?d*q:0,f?f*q:0,g,m,ig.system.getDrawPos(b),ig.system.getDrawPos(c),g,m);
ig.Image.drawCount++
}
},drawTile:function(b,c,d,f,g,m,q){
g=g?g:f;
if(this.loaded&&!(f>this.width||g>this.height)){
var y=ig.system.scale,p=Math.floor(f*y),x=Math.floor(g*y),t=m?-1:1,l=q?-1:1;
if(m||q)ig.system.context.save(),ig.system.context.scale(t,l);
ig.system.context.drawImage(this.data,
Math.floor(d*f)%this.width*y,Math.floor(d*f/this.width)*g*y,p,x,ig.system.getDrawPos(b)*t-(m?p:0),ig.system.getDrawPos(c)*l-(q?x:0),p,x);
(m||q)&&ig.system.context.restore();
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
for(var g=this.height+this.lineSpacing,m=0;
m<b.length;
m++)this.draw(b[m],c,d+m*g,f)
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
var f=ig.system.scale,g=this.widthMap[b]*f,m=(this.height-2)*f;
ig.system.context.drawImage(this.data,this.indices[b]*f,0,g,m,ig.system.getDrawPos(c),ig.system.getDrawPos(d),g,m);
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
var m=4*g+3;
0!=c.data[m]?f++:0==c.data[m]&&f&&(this.widthMap.push(f),this.indices.push(g-f),d++,f=0)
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
}var m=new Audio(f);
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
c++)g=new Audio(f),g.load(),this.clips[b].push(g);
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
ig.system.canvas,d=0,f=0;
null!=c;
)d+=c.offsetLeft,f+=c.offsetTop,c=c.offsetParent;
var c=b.pageX,g=b.pageY;
b.touches&&(c=b.touches[0].clientX,g=b.touches[0].clientY);
this.mouse.x=(c-d)/ig.system.scale;
this.mouse.y=(g-f)/ig.system.scale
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
ig.main=function(b,c,d,f,g,m,q){
ig.system=new ig.System(b,d,f,g,m||1);
ig.input=new ig.Input;
ig.soundManager=new ig.SoundManager;
ig.music=new ig.Music;
ig.ready=!0;
(new (q||ig.Loader)(c,ig.resources)).load()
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
for(var m in this.tiledef)m|0>this.lastSlope&&(this.lastSlope=m|0)
},trace:function(b,c,g,m,q,y){
var p={
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:b,y:c
},tile:{
x:0,y:0
}
},x=Math.ceil(Math.max(Math.abs(g),Math.abs(m))/this.tilesize);
if(1<x)for(var t=g/x,l=m/x,n=0;
n<x&&(t||l)&&!(this._traceStep(p,
b,c,t,l,q,y,g,m,n),b=p.pos.x,c=p.pos.y,p.collision.x&&(g=t=0),p.collision.y&&(m=l=0),p.collision.slope);
n++);
else this._traceStep(p,b,c,g,m,q,y,g,m,0);
return p
},_traceStep:function(b,c,g,m,q,y,p,x,t,l){
b.pos.x+=m;
b.pos.y+=q;
var n=0;
if(m){
var u=0<m?y:0,D=0>m?this.tilesize:0,n=Math.max(Math.floor(g/this.tilesize),0),N=Math.min(Math.ceil((g+p)/this.tilesize),this.height);
m=Math.floor((b.pos.x+u)/this.tilesize);
var F=Math.floor((c+u)/this.tilesize);
if(0<l||m==F||0>F||F>=this.width)F=-1;
if(0<=m&&m<this.width)for(var E=
n;
E<N&&!(-1!=F&&(n=this.data[E][F],1<n&&n<=this.lastSlope&&this._checkTileDef(b,n,c,g,x,t,y,p,F,E)));
E++)if(n=this.data[E][m],1==n||n>this.lastSlope||1<n&&this._checkTileDef(b,n,c,g,x,t,y,p,m,E)){
if(1<n&&n<=this.lastSlope&&b.collision.slope)break;
b.collision.x=!0;
b.tile.x=n;
c=b.pos.x=m*this.tilesize-u+D;
x=0;
break
}
}if(q){
u=0<q?p:0;
q=0>q?this.tilesize:0;
n=Math.max(Math.floor(b.pos.x/this.tilesize),0);
D=Math.min(Math.ceil((b.pos.x+y)/this.tilesize),this.width);
E=Math.floor((b.pos.y+u)/this.tilesize);

N=Math.floor((g+u)/this.tilesize);
if(0<l||E==N||0>N||N>=this.height)N=-1;
if(0<=E&&E<this.height)for(m=n;
m<D&&!(-1!=N&&(n=this.data[N][m],1<n&&n<=this.lastSlope&&this._checkTileDef(b,n,c,g,x,t,y,p,m,N)));
m++)if(n=this.data[E][m],1==n||n>this.lastSlope||1<n&&this._checkTileDef(b,n,c,g,x,t,y,p,m,E)){
if(1<n&&n<=this.lastSlope&&b.collision.slope)break;
b.collision.y=!0;
b.tile.y=n;
b.pos.y=E*this.tilesize-u+q;
break
}
}
},_checkTileDef:function(b,c,g,m,q,y,p,x,t,l){
var n=this.tiledef[c];
if(!n)return!1;
c=(n[2]-
n[0])*this.tilesize;
var u=(n[3]-n[1])*this.tilesize,D=n[4];
p=g+q+(0>u?p:0)-(t+n[0])*this.tilesize;
x=m+y+(0<c?x:0)-(l+n[1])*this.tilesize;
if(0<c*x-u*p){
if(0>q*-u+y*c)return D;
t=Math.sqrt(c*c+u*u);
l=u/t;
t=-c/t;
var N=p*l+x*t,n=l*N,N=t*N;
if(n*n+N*N>=q*q+y*y)return D||0.5>c*(x-y)-u*(p-q);
b.pos.x=g+q-n;
b.pos.y=m+y-N;
b.collision.slope={
x:c,y:u,nx:l,ny:t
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
var b=this.width*this.tilesize*ig.system.scale,c=this.height*this.tilesize*ig.system.scale,d=Math.ceil(b/this.chunkSize),f=Math.ceil(c/this.chunkSize);
this.preRenderedChunks=[];
for(var g=0;
g<f;
g++){
this.preRenderedChunks[g]=[];
for(var m=0;
m<d;
m++)this.preRenderedChunks[g][m]=this.preRenderChunk(m,g,m==d-1?b-m*this.chunkSize:this.chunkSize,g==f-1?c-g*this.chunkSize:this.chunkSize)
}
},preRenderChunk:function(b,
c,d,f){
var g=d/this.tilesize/ig.system.scale+1,m=f/this.tilesize/ig.system.scale+1,q=b*this.chunkSize/ig.system.scale%this.tilesize,y=c*this.chunkSize/ig.system.scale%this.tilesize;
b=Math.floor(b*this.chunkSize/this.tilesize/ig.system.scale);
c=Math.floor(c*this.chunkSize/this.tilesize/ig.system.scale);
var p=ig.$new("canvas");
p.width=d;
p.height=f;
d=ig.system.context;
ig.system.context=p.getContext("2d");
for(f=0;
f<g;
f++)for(var x=0;
x<m;
x++)if(f+b<this.width&&x+c<this.height){
var t=this.data[x+c][f+b];

t&&this.tiles.drawTile(f*this.tilesize-q,x*this.tilesize-y,t-1,this.tilesize)
}ig.system.context=d;
return p
},draw:function(){
this.tiles.loaded&&this.enabled&&(this.preRender?this.drawPreRendered():this.drawTiled())
},drawPreRendered:function(){
this.preRenderedChunks||this.preRenderMapToChunks();
var b=ig.system.getDrawPos(this.scroll.x),c=ig.system.getDrawPos(this.scroll.y);
this.repeat&&(b%=this.width*this.tilesize*ig.system.scale,c%=this.height*this.tilesize*ig.system.scale);
var d=Math.max(Math.floor(b/
this.chunkSize),0),f=Math.max(Math.floor(c/this.chunkSize),0),g=Math.ceil((b+ig.system.realWidth)/this.chunkSize),m=Math.ceil((c+ig.system.realHeight)/this.chunkSize),q=this.preRenderedChunks[0].length,y=this.preRenderedChunks.length;
this.repeat||(g=Math.min(g,q),m=Math.min(m,y));
for(var p=0;
f<m;
f++){
for(var x=0,t=d;
t<g;
t++){
var l=this.preRenderedChunks[f%y][t%q],n=-b+t*this.chunkSize-x,u=-c+f*this.chunkSize-p;
ig.system.context.drawImage(l,n,u);
ig.Image.drawCount++;
this.debugChunks&&(ig.system.context.strokeStyle=
"#f0f",ig.system.context.strokeRect(n,u,this.chunkSize,this.chunkSize));
this.repeat&&l.width<this.chunkSize&&n+l.width<ig.system.realWidth&&(x=this.chunkSize-l.width,g++)
}this.repeat&&l.height<this.chunkSize&&u+l.height<ig.system.realHeight&&(p=this.chunkSize-l.height,m++)
}
},drawTiled:function(){
for(var b=0,c=null,d=(this.scroll.x/this.tilesize).toInt(),f=(this.scroll.y/this.tilesize).toInt(),g=this.scroll.x%this.tilesize,m=this.scroll.y%this.tilesize,q=-g-this.tilesize,g=ig.system.width+this.tilesize-
g,y=ig.system.height+this.tilesize-m,p=-1,m=-m-this.tilesize;
m<y;
p++,m+=this.tilesize){
var x=p+f;
if(x>=this.height||0>x){
if(!this.repeat)continue;
x=0<x?x%this.height:(x+1)%this.height+this.height-1
}for(var t=-1,l=q;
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

},g=Math.floor(d.pos.y/this.cellSize),m=Math.floor((d.pos.x+d.size.x)/this.cellSize)+1,q=Math.floor((d.pos.y+d.size.y)/this.cellSize)+1,y=Math.floor(d.pos.x/this.cellSize);
y<m;
y++)for(var p=g;
p<q;
p++)if(b[y])if(b[y][p]){
for(var x=b[y][p],t=0;
t<x.length;
t++)d.touches(x[t])&&!f[x[t].id]&&(f[x[t].id]=!0,ig.Entity.checkPair(d,x[t]));
x.push(d)
}else b[y][p]=[d];
else b[y]={

},b[y][p]=[d]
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
m=g.getContext("2d"),q=c.tiles.width*f,y=c.tiles.height*f,p=q/c.tilesize;
m.drawImage(c.tiles.data,0,0,q,y,0,0,p,y/c.tilesize);
m=ig.$new("canvas");
m.width=c.width*f;
m.height=c.height*f;
var x=m.getContext("2d");
ig.game.clearColor&&(x.fillStyle=ig.game.clearColor,x.fillRect(0,0,q,y));
for(y=q=0;
y<c.width;
y++)for(var t=0;
t<c.height;
t++)(q=c.data[t][y])&&x.drawImage(g,Math.floor((q-1)*f%p),Math.floor((q-1)*f/p)*f,f,f,y*f,t*f,f,f);
g=ig.$new("div");
g.className="ig_debug_map_container";
g.style.width=c.width*
f+"px";
g.style.height=c.height*f+"px";
p=ig.$new("div");
p.className="ig_debug_map_screen";
p.style.width=ig.system.width/c.tilesize*f-2+"px";
p.style.height=ig.system.height/c.tilesize*f-2+"px";
this.mapScreens[d]=p;
g.appendChild(m);
g.appendChild(p);
b.container.appendChild(g)
},afterRun:function(){
for(var b=ig.system.scale,c=0;
c<this.maps.length;
c++){
var d=this.maps[c],f=this.mapScreens[c];
if(d&&f){
var g=d.scroll.x/d.tilesize,m=d.scroll.y/d.tilesize;
d.repeat&&(g%=d.width,m%=d.height);
f.style.left=g*b+
"px";
f.style.top=m*b+"px"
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
var m=ig.$new("span");
m.className="ig_debug_legend";
m.appendChild(f);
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
splashDesktop:new ig.Image("media/graphics/splash/desktop/cover.jpg"),splashMobile:new ig.Image("media/graphics/splash/mobile/cover.jpg"),loadingBar:new ig.Image("media/graphics/splash/LoadingBar.png"),mobilePosition:{
x:19,y:521
},desktopPosition:{
x:19,y:361
},init:function(b,c){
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
var b=ig.system.context;
b.font="24px amcapEternal";
b.fillText("fontPreload",0,0);
b.clearRect(0,0,ig.system.width,ig.system.height);
if(ig.ua.mobile){
if(b.drawImage(this.splashMobile.data,0,0,480,640,0,0,480,640),b.drawImage(this.loadingBar.data,0,0,189,97,this.mobilePosition.x,this.mobilePosition.y,189,97),0!=this.loadingBar.width){
var c=this.loadingBar.width*this._drawStatus;

0>c&&(c=0.1);
c>this.loadingBar.width&&(c=this.loadingBar.width);
b.drawImage(this.loadingBar.data,0,97,c,97,this.mobilePosition.x,this.mobilePosition.y,c,97)
}
}else b.drawImage(this.splashDesktop.data,0,0,640,480,0,0,640,480),b.drawImage(this.loadingBar.data,0,0,189,97,this.desktopPosition.x,this.desktopPosition.y,189,97),0!=this.loadingBar.width&&(c=this.loadingBar.width*this._drawStatus,0>c&&(c=0.1),c>this.loadingBar.width&&(c=this.loadingBar.width),b.drawImage(this.loadingBar.data,0,97,c,97,this.desktopPosition.x,
this.desktopPosition.y,c,97))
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

},m={

},q={

},y=0,p=!1,x=!1,t=!1;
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
t=b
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
y=0;
-1==b.tweens.indexOf(this)&&b.tweens.push(this);
x=!0;
p=new ig.Timer;
for(var d in c)this.initEnd(d,c,m);
for(d in m)this.initStart(d,m,b,g),this.initDelta(d,q,b,m)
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
if(!x)return!1;
if(this.delay){
if(p.delta()<this.delay)return;
this.delay=0;
p.reset()
}if(this.paused||this.complete)return!1;
var c=(p.delta()+y)/this.duration,c=1<c?1:c,d=this.easing(c);
for(property in q)this.propUpdate(property,b,g,q,d);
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
p.reset();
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
for(property in m)this.initDelta(property,q,b,m);
y=0;
p.reset();
-1!=this.loopNum&&this.loopNum--
}
}
};
this.pause=function(){
this.paused=!0;
y+=p.delta()
};
this.resume=function(){
this.paused=
!1;
p.reset()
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
resources:["media/audio/bgmMobile.mp3","media/audio/bgmMobile.ogg"],autoplay:"music",spritemap:{
music:{
start:0,end:18,loop:!0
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
var d=this.size.x,f=this.size.y;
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
this.pos.y+=(f-this.size.y)/2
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
var m=window.innerHeight/mobileHeight,q=window.innerWidth/mobileWidth;
$("#"+g.id).css("left",this.pos.x*q);
$("#"+g.id).css("top",this.pos.y*m);
$("#"+g.id).css("width",this.size.x*q);
$("#"+g.id).css("height",this.size.y*m)
}else m=w/2-destW/2,q=h/2-destH/2,console.log(m,q),$("#"+g.id).css("left",m+this.pos.x*multiplier),$("#"+g.id).css("top",q+this.pos.y*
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
var m=window.innerHeight/mobileHeight,q=window.innerWidth/mobileWidth;
$("#"+g.id).css("left",this.pos.x*q);
$("#"+
g.id).css("top",this.pos.y*m);
$("#"+g.id).css("width",this.size.x*q);
$("#"+g.id).css("height",this.size.y*m)
}else m=w/2-destW/2,q=h/2-destH/2,console.log(m,q),$("#"+g.id).css("left",m+this.pos.x*multiplier),$("#"+g.id).css("top",q+this.pos.y*multiplier),$("#"+g.id).css("width",this.size.x*multiplier),$("#"+g.id).css("height",this.size.y*multiplier);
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
gravityFactor:0,logo:new ig.AnimationSheet("media/graphics/sprites/btn_more_games.png",64,66),size:{
x:64,y:66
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
var m=window.innerHeight/mobileHeight,q=window.innerWidth/mobileWidth;
$("#"+g.id).css("left",this.pos.x*q);
$("#"+g.id).css("top",this.pos.y*m);
$("#"+g.id).css("width",this.size.x*q);
$("#"+g.id).css("height",this.size.y*m)
}else m=document.getElementById("game").offsetLeft,
q=document.getElementById("game").offsetTop,$("#"+g.id).css("left",m+this.pos.x*multiplier),$("#"+g.id).css("top",q+this.pos.y*multiplier),$("#"+g.id).css("width",this.size.x*multiplier),$("#"+g.id).css("height",this.size.y*multiplier);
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

ig.module("game.entities.commons.in-game").requires("impact.entity").defines(function(){
EntityInGame=ig.Entity.extend({
zIndex:1,maxVel:{
x:1E3,y:1E3
},initialScale:{
x:1,y:1
},targetScale:{
x:1,y:1
},currentScale:{
x:1,y:1
},scaleIncrements:0.025,scaleAxis:{
xAxis:!1,yAxis:!1
},name:"ingame",TOTALMONEYKEY:"TSTOTALMONEY",GUN1KEY:"M40",GUN2KEY:"MP5",GUN3KEY:"AWP",GUN4KEY:"DRAGUNOV",BGMID:{
bgm1:"bgm1"
},SOUNDID:{
reloadBoltAction:"boltaction",m16Bullet:"m16",silenceBullet:"silencepistol",rollingCoins:"rollingcoin",
button:"button",awpBullet:"awpshot",awpBoltAction:"awpbolt",dragunovBullet:"dragonshot",m40:"m40shot"
},init:function(b,c,d){
this.parent(b,c,d);
this.entityTimer=new ig.Timer
},stopSound:function(b){
if(!ig.game.globalMute)switch(b){
case this.SOUNDID.m16Bullet:ig.game.m16.stop();
break;
case this.SOUNDID.reloadBoltAction:ig.game.boltaction.stop();
break;
case this.SOUNDID.silenceBullet:ig.game.silencePistol.stop();
break;
case this.SOUNDID.rollingCoins:ig.game.coins.stop();
break;
case this.SOUNDID.button:ig.game.button.stop();

break;
case this.SOUNDID.awpBullet:ig.game.awp.stop();
break;
case this.SOUNDID.awpBoltAction:ig.game.awpbolt.stop();
break;
case this.SOUNDID.dragunovBullet:ig.game.dragon.stop();
break;
case this.SOUNDID.m40:ig.game.m40.stop()
}
},playSound:function(b){
if(!ig.game.globalMute)switch(b){
case this.SOUNDID.m16Bullet:ig.game.m16.play();
break;
case this.SOUNDID.reloadBoltAction:ig.game.boltaction.play();
break;
case this.SOUNDID.silenceBullet:ig.game.silencePistol.play();
break;
case this.SOUNDID.rollingCoins:ig.game.coins.play();

break;
case this.SOUNDID.button:ig.game.button.play();
break;
case this.SOUNDID.awpBullet:ig.game.awp.play();
break;
case this.SOUNDID.awpBoltAction:ig.game.awpbolt.play();
break;
case this.SOUNDID.dragunovBullet:ig.game.dragon.play();
break;
case this.SOUNDID.m40:ig.game.m40.play()
}
},pauseBGM:function(b){
if(!ig.game.globalMute)switch(b){
case this.BGMID.bgm1:ig.ua.mobile?ig.game.song1PausePosition=ig.game.jukebox.player.pause():ig.music.pause()
}
},playBGM:function(b){
if(!ig.game.globalMute)switch(b){
case this.BGMID.bgm1:ig.ua.mobile?
ig.game.jukebox.player.isPlaying||(ig.game.song1PausePosition||(ig.game.jukebox.player.resume(0),ig.game.song1PausePosition&&this.pauseBGM(this.BGMID.bgm1)),ig.game.jukebox.player.resume(ig.game.song1PausePosition),ig.game.currentJukeBoxTrack=this.BGMID.bgm1):ig.music.play(this.BGMID.bgm1)
}
},canvasRotate:function(b,c,d,f){
b.translate(c,d);
b.rotate(f)
},setDebug:function(b){
this.debug=b
},checkObjectForNull:function(b){
return null==b||void 0==b?!0:!1
},_checkScale:function(){
this.scaleAxis.yAxis&&this.scaleAxis.xAxis?
this.setScale(this.currentScale.x,this.currentScale.y):this.scaleAxis.yAxis?this.setScale(1,this.currentScale.y):this.scaleAxis.xAxis?this.setScale(this.currentScale.x,1):this.setScale(this.currentScale.x,this.currentScale.y)
},onCompleteScaleX:function(){

},onCompleteScaleY:function(){

},checkIfNeedToScale:function(){
if(this.targetScale.x>this.initialScale.x)if(this.currentScale.x<this.targetScale.x)this.currentScale.x+=this.scaleIncrements;
else this.onCompleteScaleX();
else if(this.currentScale.x>this.targetScale.x)this.currentScale.x-=
this.scaleIncrements;
else this.onCompleteScaleX();
this._checkScale();
if(this.targetScale.y>this.initialScale.y)if(this.currentScale.y<this.targetScale.y)this.currentScale.y+=this.scaleIncrements;
else this.onCompleteScaleY();
else if(this.currentScale.y>this.targetScale.y)this.currentScale.y-=this.scaleIncrements;
else this.onCompleteScaleY();
this._checkScale()
},getCurrentMousePos:function(){
if(ig.ua.mobile)var b=ig.input.mouse.x/widthRatio+ig.game.screen.x,c=ig.input.mouse.y/heightRatio+ig.game.screen.y;

else b=ig.input.mouse.x/multiplier+ig.game.screen.x,c=ig.input.mouse.y/multiplier+ig.game.screen.y;
return{
mouseX:b,mouseY:c
}
},checkOverlapWithPointer:function(){
if(ig.ua.mobile)var b=ig.input.mouse.x/widthRatio+ig.game.screen.x,c=ig.input.mouse.y/heightRatio+ig.game.screen.y;
else b=ig.input.mouse.x/multiplier+ig.game.screen.x,c=ig.input.mouse.y/multiplier+ig.game.screen.y;
return b>this.pos.x+this.size.x||b<this.pos.x||c>this.pos.y+this.size.y||c<this.pos.y?!1:!0
},supports_local_storage:function(){
try{
return localStorage.setItem("test",
"test"),localStorage.removeItem("test"),"localStorage"in window&&null!==window.localStorage
}catch(b){
return!1
}
}
})
});
ig.baked=!0;

ig.module("game.entities.opening-kitty").requires("game.entities.commons.in-game").defines(function(){
EntityOpeningKitty=EntityInGame.extend({
size:{
x:48,y:48
},kittyAnim:-1,kittyImage:new ig.Image("media/graphics/opening/kitty.png"),kittyTitleImage:new ig.Image("media/graphics/opening/kittytitle.png"),init:function(b,c,d){
this.parent(b,c,d);
this.pauseBGM("candidate1")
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

this.nextLevelTimer&&0<this.nextLevelTimer.delta()&&(this.nextLevelTimer=null,ig.game.director.nextLevel(),ig.system.context.globalAlpha=1)
},drawKittyOpening:function(){
var b=ig.system.context.createLinearGradient(0,0,0,ig.system.height);
b.addColorStop(0,"#ffed94");
b.addColorStop(1,"#ffcd85");
ig.system.context.fillStyle=b;
ig.system.context.fillRect(0,0,ig.system.width,ig.system.height);
var b=ig.system.width/2-this.kittyImage.width/8,c=ig.system.height/2-this.kittyImage.height/4;
0>=b&&(b=1);
0>=c&&
(c=1);
var d=ig.system.width/2-this.kittyTitleImage.width/2,f=ig.system.height/2+this.kittyImage.height/4+10;
0>=d&&(d=1);
0>=f&&(f=1);
this.kittyImage.drawTile(b,c,this.kittyAnim,218,325);
this.kittyTitleImage.drawTile(d,f,this.kittyAnim,380,37);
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
var m=w/2-destW/2,q=h/2-destH/2;

w==mobileWidth?($("#"+g.id).css("left",this.pos.x),$("#"+g.id).css("top",this.pos.y)):($("#"+g.id).css("left",m+this.pos.x*multiplier),$("#"+g.id).css("top",q+this.pos.y*multiplier));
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
type:"EntityOpeningKitty",x:296,y:260
}],layer:[]
}
});
ig.baked=!0;

ig.module("game.entities.commons.button").requires("game.entities.commons.in-game").defines(function(){
EntityButton=EntityInGame.extend({
size:{
x:211,y:43
},zIndex:15,drawSize:{
x:211,y:43
},image:new ig.Image("media/graphics/sprites/menu_spritesheet.png"),init:function(b,c,d){
this.parent(b,c,d)
},update:function(){
this.parent();
this.clickTimer&&0.05<this.clickTimer.delta()&&(this.setScale(1,1),this.drawSize.x=this.size.x,this.drawSize.y=this.size.x);
this.clickTimer&&0.1<this.clickTimer.delta()&&(this.clickTimer=
null,this.redirect());
ig.input.pressed("click")&&null==this.clickTimer&&this.checkOverlapWithPointer()&&this.clicked()
},redirect:function(){

},clicked:function(){
this.playSound(this.SOUNDID.button);
this.setScale(0.9,0.9);
this.drawSize.x=this.size.x;
this.drawSize.y=this.size.x;
null==this.clickTimer&&(this.clickTimer=new ig.Timer)
},released:function(){

},checkClickOnPause:function(){
ig.game.paused&&this.checkOverlapWithPointer()&&(ig.input.pressed("click")?this.clicked():ig.input.released("click")&&this.released())
}
})
});

ig.baked=!0;

ig.module("game.entities.buttons.button-play").requires("game.entities.commons.button").defines(function(){
EntityButtonPlay=EntityButton.extend({
size:{
x:189,y:102
},name:"playButton",init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||this.tween({
pos:{
x:24
}
},0.5,{
easing:ig.Tween.Easing.Cubic.EaseOut
}).start()
},update:function(){
this.parent()
},redirect:function(){
ig.ua.mobile?ig.game.director.jumpTo(LevelSelectMobile):ig.game.director.jumpTo(LevelSelectDesktop)
},draw:function(){
this.parent();
ig.system.context.drawImage(this.image.data,
0,70,189,102,this.pos.x,this.pos.y,this.size.x,this.size.y)
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-more-game").requires("game.entities.commons.button").defines(function(){
EntityButtonMoreGame=EntityButton.extend({
size:{
x:189,y:102
},name:"moreGamesButton",canSpawnDiv:!1,init:function(b,c,d){
this.parent(b,c,d);
this.divLayerName=d.div_layer_name;
ig.global.wm||this.tween({
pos:{
x:24
}
},0.5,{
onComplete:function(){
this.spawnDiv()
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseOut
}).start()
},update:function(){
this.parent()
},draw:function(){
this.parent();
ig.system.context.drawImage(this.image.data,
189,70,189,102,this.pos.x,this.pos.y,this.size.x,this.size.y)
},spawnDiv:function(){
if(!this.canSpawnDiv)if(this.canSpawnDiv=!0,_SETTINGS.MoreGames.Enabled){
var b;
this.divLayerName?(console.log("settings found ... using that div layer name"),b=this.divLayerName):b="more-games";
console.log("div_layer_name:",b);
this.checkClickableLayer(b,_SETTINGS.MoreGames.Link,!0)
}else this.kill()
},clicked:function(){
this.playSound("carClose")
},doesClickableLayerExist:function(b){
for(k in dynamicClickableEntityDivs)if(k==
b)return console.log("clickable layer already exists ..."),!0;
console.log("doesnt exist yet ...");
return!1
},checkClickableLayer:function(b,c,d){
"undefined"==typeof wm&&(this.doesClickableLayerExist(b)?(ig.game.showOverlay([b]),$("#"+b).find("[href]").attr("href",c)):this.createClickableOutboundLayer(b,c,"media/graphics/misc/invisible.png",d))
},createClickableOutboundLayer:function(b,c,d,f){
var g=ig.$new("div");
g.id=b;
document.body.appendChild(g);
$("#"+g.id).css("float","left");
$("#"+g.id).css("position",
"absolute");
if(ig.ua.mobile){
var m=window.innerHeight/mobileHeight,q=window.innerWidth/mobileWidth;
$("#"+g.id).css("left",this.pos.x*q);
$("#"+g.id).css("top",this.pos.y*m);
$("#"+g.id).css("width",this.size.x*q);
$("#"+g.id).css("height",this.size.y*m)
}else m=document.getElementById("game").offsetLeft,q=document.getElementById("game").offsetTop,$("#"+g.id).css("left",m+this.pos.x*multiplier),$("#"+g.id).css("top",q+this.pos.y*multiplier),$("#"+g.id).css("width",this.size.x*multiplier),$("#"+g.id).css("height",
this.size.y*multiplier);
f?$("#"+g.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>"):$("#"+g.id).html("<a href='"+c+"'><img style='width:100%;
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

ig.module("game.entities.buttons.button-mute").requires("game.entities.commons.button").defines(function(){
EntityButtonMute=EntityButton.extend({
size:{
x:60,y:67
},name:"muteButton",init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||(ig.ua.mobile?this.tween({
pos:{
x:400
}
},0.5,{
easing:ig.Tween.Easing.Cubic.EaseOut
}).start():this.tween({
pos:{
x:560
}
},0.5,{
easing:ig.Tween.Easing.Cubic.EaseOut
}).start(),this.playBGM(this.BGMID.bgm1))
},draw:function(){
this.parent();
var b=ig.system.context;
ig.game.globalMute?
b.drawImage(this.image.data,60,0,60,67,this.pos.x,this.pos.y,this.size.x,this.size.y):b.drawImage(this.image.data,0,0,60,67,this.pos.x,this.pos.y,this.size.x,this.size.y)
},clicked:function(){
ig.game.sfxOn&&ig.game.bgmOn&&!ig.game.globalMute?(ig.game.muteButtonClick=!0,ig.game.mute(),ig.game.globalMute=!0):(ig.game.muteButtonClick=!1,ig.game.globalMute=!1,ig.game.unmute());
this.setScale(0.9,0.9);
this.drawSize.x=this.size.x;
this.drawSize.y=this.size.x;
null==this.clickTimer&&(this.clickTimer=new ig.Timer)
}
})
});

ig.baked=!0;

ig.module("game.levels.home-desktop").requires("impact.image","game.entities.buttons.button-play","game.entities.buttons.button-more-game","game.entities.buttons.button-mute").defines(function(){
LevelHomeDesktop={
entities:[{
type:"EntityButtonPlay",x:-240,y:204
},{
type:"EntityButtonMoreGame",x:-240,y:320,settings:{
div_layer_name:"layer_mainmenu"
}
},{
type:"EntityButtonMute",x:684,y:340
}],layer:[{
name:"bg",width:20,height:15,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/splash/desktop/cover.jpg",repeat:!1,
preRender:!0,distance:"1",tilesize:32,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20],[21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40],[41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60],[61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80],[81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100],[101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,
136,137,138,139,140],[141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160],[161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180],[181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200],[201,202,203,204,205,206,207,208,209,210,211,212,213,214,215,216,217,218,219,220],[221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,
259,260],[261,262,263,264,265,266,267,268,269,270,271,272,273,274,275,276,277,278,279,280],[281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300]]
}]
};
LevelHomeDesktopResources=[new ig.Image("media/graphics/splash/desktop/cover.jpg")]
});
ig.baked=!0;

ig.module("game.levels.home-mobile").requires("impact.image","game.entities.buttons.button-more-game","game.entities.buttons.button-play","game.entities.buttons.button-mute").defines(function(){
LevelHomeMobile={
entities:[{
type:"EntityButtonMoreGame",x:-236,y:496,settings:{
div_layer_name:"layer_mainmenu"
}
},{
type:"EntityButtonPlay",x:-240,y:372
},{
type:"EntityButtonMute",x:520,y:524
}],layer:[{
name:"bg",width:15,height:20,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/splash/mobile/cover.jpg",
repeat:!1,preRender:!0,distance:"1",tilesize:32,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15],[16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],[31,32,33,34,35,36,37,38,39,40,41,42,43,44,45],[46,47,48,49,50,51,52,53,54,55,56,57,58,59,60],[61,62,63,64,65,66,67,68,69,70,71,72,73,74,75],[76,77,78,79,80,81,82,83,84,85,86,87,88,89,90],[91,92,93,94,95,96,97,98,99,100,101,102,103,104,105],[106,107,108,109,110,111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,
132,133,134,135],[136,137,138,139,140,141,142,143,144,145,146,147,148,149,150],[151,152,153,154,155,156,157,158,159,160,161,162,163,164,165],[166,167,168,169,170,171,172,173,174,175,176,177,178,179,180],[181,182,183,184,185,186,187,188,189,190,191,192,193,194,195],[196,197,198,199,200,201,202,203,204,205,206,207,208,209,210],[211,212,213,214,215,216,217,218,219,220,221,222,223,224,225],[226,227,228,229,230,231,232,233,234,235,236,237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,
254,255],[256,257,258,259,260,261,262,263,264,265,266,267,268,269,270],[271,272,273,274,275,276,277,278,279,280,281,282,283,284,285],[286,287,288,289,290,291,292,293,294,295,296,297,298,299,300]]
}]
};
LevelHomeMobileResources=[new ig.Image("media/graphics/splash/mobile/cover.jpg")]
});
ig.baked=!0;

ig.module("game.entities.commons.title").requires("game.entities.commons.in-game").defines(function(){
EntityTitle=EntityInGame.extend({
size:{
x:48,y:48
},zIndex:14,image:new ig.Image("media/graphics/sprites/menu_spritesheet.png"),init:function(b,c,d){
this.parent(b,c,d)
}
})
});
ig.baked=!0;

ig.module("game.entities.titles.title-select-map").requires("game.entities.commons.title").defines(function(){
EntityTitleSelectMap=EntityTitle.extend({
size:{
x:347,y:80
},init:function(b,c,d){
this.parent(b,c,d)
},draw:function(){
this.parent();
ig.system.context.drawImage(this.image.data,0,274,347,80,this.pos.x,this.pos.y,this.size.x,this.size.y)
}
})
});
ig.baked=!0;

ig.module("game.entities.titles.title-level").requires("game.entities.commons.title").defines(function(){
EntityTitleLevel=EntityTitle.extend({
size:{
x:46,y:48
},level:0,levels:{
bridge:1,city:2,station:3,street:4,citysquare:5
},init:function(b,c,d){
this.parent(b,c,d);
switch(this.level){
case this.levels.bridge:this.size.x=75;
this.size.y=22;
break;
case this.levels.city:this.size.x=46;
this.size.y=22;
break;
case this.levels.station:this.size.x=86;
this.size.y=22;
break;
case this.levels.street:this.size.x=77;

this.size.y=22;
break;
case this.levels.citysquare:this.size.x=134,this.size.y=22
}
},draw:function(){
this.parent();
var b=ig.system.context;
switch(this.level){
case this.levels.bridge:b.drawImage(this.image.data,388,411,this.size.x,this.size.y,this.pos.x,this.pos.y,this.size.x,this.size.y);
break;
case this.levels.city:b.drawImage(this.image.data,387,384,this.size.x,this.size.y,this.pos.x,this.pos.y,this.size.x,this.size.y);
break;
case this.levels.station:b.drawImage(this.image.data,386,358,this.size.x,this.size.y,
this.pos.x,this.pos.y,this.size.x,this.size.y);
break;
case this.levels.street:b.drawImage(this.image.data,254,420,this.size.x,this.size.y,this.pos.x,this.pos.y,this.size.x,this.size.y);
break;
case this.levels.citysquare:b.drawImage(this.image.data,254,444,this.size.x,this.size.y,this.pos.x,this.pos.y,this.size.x,this.size.y)
}
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-level").requires("game.entities.commons.button").defines(function(){
EntityButtonLevel=EntityButton.extend({
size:{
x:146,y:146
},clickDelay:null,levels:{
level1:1,level2:2,level3:3,level4:4,level5:5
},level:0,select:!1,init:function(b,c,d){
this.parent(b,c,d);
d.level&&(this.level=d.level);
this.clickDelay=new ig.Timer
},clicked:function(){
this.select||(this.playSound(this.SOUNDID.button),this.clickDelay&&0.1<this.clickDelay.delta()&&(this.select=!0,null==this.clickTimer&&
(this.clickTimer=new ig.Timer)))
},redirect:function(){
if(ig.ua.mobile)switch(this.level){
case this.levels.level1:ig.game.director.jumpTo(LevelBriefingMobileStage1);
break;
case this.levels.level2:ig.game.director.jumpTo(LevelBriefingMobileStage2);
break;
case this.levels.level3:ig.game.director.jumpTo(LevelBriefingMobileStage3);
break;
case this.levels.level4:ig.game.director.jumpTo(LevelBriefingMobileStage4);
break;
case this.levels.level5:ig.game.director.jumpTo(LevelBriefingMobileStage5)
}else switch(this.level){
case this.levels.level1:ig.game.director.jumpTo(LevelBriefingDesktopStage1);

break;
case this.levels.level2:ig.game.director.jumpTo(LevelBriefingDesktopStage2);
break;
case this.levels.level3:ig.game.director.jumpTo(LevelBriefingDesktopStage3);
break;
case this.levels.level4:ig.game.director.jumpTo(LevelBriefingDesktopStage4);
break;
case this.levels.level5:ig.game.director.jumpTo(LevelBriefingDesktopStage5)
}
},draw:function(){
this.parent();
var b=ig.system.context;
switch(this.level){
case this.levels.level1:this.drawLevel1(b);
break;
case this.levels.level2:this.drawLevel2(b);
break;

case this.levels.level3:this.drawLevel3(b);
break;
case this.levels.level4:this.drawLevel4(b);
break;
case this.levels.level5:this.drawLevel5(b)
}
},drawLevel1:function(b){
this.select?b.drawImage(this.image.data,146,935,146,146,this.pos.x,this.pos.y,this.size.x,this.size.y):b.drawImage(this.image.data,0,935,146,146,this.pos.x,this.pos.y,this.size.x,this.size.y)
},drawLevel2:function(b){
this.select?b.drawImage(this.image.data,0,1081,146,146,this.pos.x,this.pos.y,this.size.x,this.size.y):b.drawImage(this.image.data,
292,935,146,146,this.pos.x,this.pos.y,this.size.x,this.size.y)
},drawLevel3:function(b){
this.select?b.drawImage(this.image.data,292,1081,146,146,this.pos.x,this.pos.y,this.size.x,this.size.y):b.drawImage(this.image.data,146,1081,146,146,this.pos.x,this.pos.y,this.size.x,this.size.y)
},drawLevel4:function(b){
this.select?b.drawImage(this.image.data,146,1227,146,146,this.pos.x,this.pos.y,this.size.x,this.size.y):b.drawImage(this.image.data,0,1227,146,146,this.pos.x,this.pos.y,this.size.x,this.size.y)
},
drawLevel5:function(b){
this.select?b.drawImage(this.image.data,0,1373,146,146,this.pos.x,this.pos.y,this.size.x,this.size.y):b.drawImage(this.image.data,292,1227,146,146,this.pos.x,this.pos.y,this.size.x,this.size.y)
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-gun-shop").requires("game.entities.commons.button").defines(function(){
EntityButtonGunShop=EntityButton.extend({
size:{
x:128,y:70
},name:"gunShopButton",init:function(b,c,d){
this.parent(b,c,d)
},update:function(){
this.parent()
},redirect:function(){
ig.ua.mobile?ig.game.director.jumpTo(LevelGunShopMobile):ig.game.director.jumpTo(LevelGunShopDesktop)
},draw:function(){
this.parent();
ig.system.context.drawImage(this.image.data,120,0,128,70,this.pos.x,this.pos.y,this.size.x,
this.size.y)
}
})
});
ig.baked=!0;

ig.module("game.levels.select-desktop").requires("impact.image","game.entities.titles.title-select-map","game.entities.titles.title-level","game.entities.buttons.button-level","game.entities.buttons.button-gun-shop").defines(function(){
LevelSelectDesktop={
entities:[{
type:"EntityTitleSelectMap",x:152,y:16
},{
type:"EntityTitleLevel",x:300,y:264,settings:{
level:2
}
},{
type:"EntityTitleLevel",x:438,y:444,settings:{
level:5
}
},{
type:"EntityTitleLevel",x:116,y:264,settings:{
level:1
}
},{
type:"EntityTitleLevel",
x:104,y:444,settings:{
level:4
}
},{
type:"EntityTitleLevel",x:464,y:264,settings:{
level:3
}
},{
type:"EntityButtonLevel",x:80,y:292,settings:{
level:4
}
},{
type:"EntityButtonLevel",x:432,y:112,settings:{
level:3
}
},{
type:"EntityButtonLevel",x:432,y:292,settings:{
level:5
}
},{
type:"EntityButtonGunShop",x:260,y:324
},{
type:"EntityButtonLevel",x:80,y:112,settings:{
level:1
}
},{
type:"EntityButtonLevel",x:252,y:112,settings:{
level:2
}
}],layer:[{
name:"bg",width:20,height:15,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/bg/select_bg_desktop.jpg",
repeat:!1,preRender:!0,distance:"1",tilesize:32,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20],[21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40],[41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60],[61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80],[81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100],[101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,
133,134,135,136,137,138,139,140],[141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160],[161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180],[181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200],[201,202,203,204,205,206,207,208,209,210,211,212,213,214,215,216,217,218,219,220],[221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,
256,257,258,259,260],[261,262,263,264,265,266,267,268,269,270,271,272,273,274,275,276,277,278,279,280],[281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300]]
}]
};
LevelSelectDesktopResources=[new ig.Image("media/graphics/sprites/bg/select_bg_desktop.jpg")]
});
ig.baked=!0;

ig.module("game.levels.select-mobile").requires("impact.image","game.entities.titles.title-level","game.entities.titles.title-select-map","game.entities.buttons.button-level","game.entities.buttons.button-gun-shop").defines(function(){
LevelSelectMobile={
entities:[{
type:"EntityTitleLevel",x:252,y:496,settings:{
level:5
}
},{
type:"EntityTitleLevel",x:44,y:300,settings:{
level:1
}
},{
type:"EntityTitleLevel",x:120,y:496,settings:{
level:4
}
},{
type:"EntityTitleLevel",x:212,y:300,settings:{
level:2
}
},{
type:"EntityTitleLevel",
x:352,y:300,settings:{
level:3
}
},{
type:"EntityTitleSelectMap",x:72,y:24
},{
type:"EntityButtonLevel",x:167,y:149,settings:{
level:2
}
},{
type:"EntityButtonLevel",x:327,y:149,settings:{
level:3
}
},{
type:"EntityButtonLevel",x:248,y:343,settings:{
level:5
}
},{
type:"EntityButtonGunShop",x:172,y:528
},{
type:"EntityButtonLevel",x:9,y:149,settings:{
level:1
}
},{
type:"EntityButtonLevel",x:86,y:343,settings:{
level:4
}
}],layer:[{
name:"bg",width:15,height:20,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/bg/select_bg.jpg",
repeat:!1,preRender:!0,distance:"1",tilesize:32,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15],[16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],[31,32,33,34,35,36,37,38,39,40,41,42,43,44,45],[46,47,48,49,50,51,52,53,54,55,56,57,58,59,60],[61,62,63,64,65,66,67,68,69,70,71,72,73,74,75],[76,77,78,79,80,81,82,83,84,85,86,87,88,89,90],[91,92,93,94,95,96,97,98,99,100,101,102,103,104,105],[106,107,108,109,110,111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,
132,133,134,135],[136,137,138,139,140,141,142,143,144,145,146,147,148,149,150],[151,152,153,154,155,156,157,158,159,160,161,162,163,164,165],[166,167,168,169,170,171,172,173,174,175,176,177,178,179,180],[181,182,183,184,185,186,187,188,189,190,191,192,193,194,195],[196,197,198,199,200,201,202,203,204,205,206,207,208,209,210],[211,212,213,214,215,216,217,218,219,220,221,222,223,224,225],[226,227,228,229,230,231,232,233,234,235,236,237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,
254,255],[256,257,258,259,260,261,262,263,264,265,266,267,268,269,270],[271,272,273,274,275,276,277,278,279,280,281,282,283,284,285],[286,287,288,289,290,291,292,293,294,295,296,297,298,299,300]]
}]
};
LevelSelectMobileResources=[new ig.Image("media/graphics/sprites/bg/select_bg.jpg")]
});
ig.baked=!0;

ig.module("game.entities.shop.gun-background").requires("game.entities.commons.title").defines(function(){
EntityGunBackground=EntityTitle.extend({
size:{
x:480,y:117
},_wmScalable:!0,zIndex:0,bought:!1,init:function(b,c,d){
this.parent(b,c,d);
this.bought?(this.size.x=480,this.size.y=125):(this.size.x=480,this.size.y=117)
},draw:function(){
this.parent();
var b=ig.system.context;
this.bought?b.drawImage(this.image.data,0,602,480,125,this.pos.x,this.pos.y,this.size.x,this.size.y):b.drawImage(this.image.data,
0,477,480,117,this.pos.x,this.pos.y,this.size.x,this.size.y)
}
})
});
ig.baked=!0;
ig.module("game.entities.commons.screen").requires("game.entities.commons.in-game").defines(function(){
EntityScreen=EntityInGame.extend({
size:{
x:48,y:48
},zIndex:0,init:function(b,c,d){
this.parent(b,c,d)
}
})
});
ig.baked=!0;

ig.module("game.entities.shop.shop-control").requires("game.entities.commons.screen").defines(function(){
EntityShopControl=EntityScreen.extend({
size:{
x:48,y:48
},playerMoney:null,getItButtons:{
weapon1:null,weapon2:null,weapon3:null,weapon4:null
},weaponCost:{
weapon1:null,weapon2:null,weapon3:null,weapon4:null
},useItButtons:{
weapon1:null,weapon2:null,weapon3:null,weapon4:null
},weaponBackgrounds:{
weapon1:null,weapon2:null,weapon3:null,weapon4:null
},weapons:{
one:1,two:2,three:3,four:4
},weaponDollarSymbols:{
weapon1:null,
weapon2:null,weapon3:null,weapon4:null
},guns:{
M40:1,MP5:2,AWP:3,DRAGUNOV:4
},dollarSymbols:null,init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||this.initMoney()
},initMoney:function(){
if(ig.game.storage&&this.supports_local_storage())if(ig.game.storage.isSet(this.TOTALMONEYKEY)){
var b=ig.game.storage.get(this.TOTALMONEYKEY);
ig.game.player.totalMoney=b
}else ig.game.player.totalMoney=800,ig.game.storage.set(this.TOTALMONEYKEY,ig.game.player.totalMoney)
},initGunsBought:function(){
ig.game.storage&&
this.supports_local_storage()&&(ig.game.storage.isSet(this.GUN1KEY)&&this.resolveBuyGun(this.weaponBackgrounds.weapon1,this.getItButtons.weapon1,this.useItButtons.weapon1,this.weaponCost.weapon1,this.weaponDollarSymbols.weapon1),ig.game.storage.isSet(this.GUN2KEY)&&this.resolveBuyGun(this.weaponBackgrounds.weapon2,this.getItButtons.weapon2,this.useItButtons.weapon2,this.weaponCost.weapon2,this.weaponDollarSymbols.weapon2),ig.game.storage.isSet(this.GUN3KEY)&&this.resolveBuyGun(this.weaponBackgrounds.weapon3,
this.getItButtons.weapon3,this.useItButtons.weapon3,this.weaponCost.weapon3,this.weaponDollarSymbols.weapon3),ig.game.storage.isSet(this.GUN4KEY)&&this.resolveBuyGun(this.weaponBackgrounds.weapon4,this.getItButtons.weapon4,this.useItButtons.weapon4,this.weaponCost.weapon4,this.weaponDollarSymbols.weapon4))
},update:function(){
this.parent();
this.handleButtons()
},handleButtons:function(){
ig.input.pressed("click")&&(this.getItButtons.weapon1&&this.getItButtons.weapon1.checkOverlapWithPointer()?this.buyGun(this.weapons.one):
this.getItButtons.weapon2&&this.getItButtons.weapon2.checkOverlapWithPointer()?this.buyGun(this.weapons.two):this.getItButtons.weapon3&&this.getItButtons.weapon3.checkOverlapWithPointer()?this.buyGun(this.weapons.three):this.getItButtons.weapon4&&this.getItButtons.weapon4.checkOverlapWithPointer()?this.buyGun(this.weapons.four):this.useItButtons.weapon1&&this.useItButtons.weapon1.checkOverlapWithPointer()?(this.playSound(this.SOUNDID.reloadBoltAction),this.useGun(this.guns.M40)):this.useItButtons.weapon2&&
this.useItButtons.weapon2.checkOverlapWithPointer()?(this.playSound(this.SOUNDID.reloadBoltAction),this.useGun(this.guns.MP5)):this.useItButtons.weapon3&&this.useItButtons.weapon3.checkOverlapWithPointer()?(this.playSound(this.SOUNDID.reloadBoltAction),this.useGun(this.guns.AWP)):this.useItButtons.weapon4&&this.useItButtons.weapon4.checkOverlapWithPointer()&&(this.playSound(this.SOUNDID.reloadBoltAction),this.useGun(this.guns.DRAGUNOV)))
},ready:function(){
this.playerMoney=ig.game.getEntityByName("playermoney");

this.playerMoney.value=ig.game.player.totalMoney;
this.getItButtons.weapon1=ig.game.getEntityByName("getweapon1");
this.getItButtons.weapon2=ig.game.getEntityByName("getweapon2");
this.getItButtons.weapon3=ig.game.getEntityByName("getweapon3");
this.getItButtons.weapon4=ig.game.getEntityByName("getweapon4");
this.weaponCost.weapon1=ig.game.getEntityByName("weapon1cost");
this.weaponCost.weapon2=ig.game.getEntityByName("weapon2cost");
this.weaponCost.weapon3=ig.game.getEntityByName("weapon3cost");
this.weaponCost.weapon4=
ig.game.getEntityByName("weapon4cost");
this.useItButtons.weapon1=ig.game.getEntityByName("useweapon1");
this.useItButtons.weapon2=ig.game.getEntityByName("useweapon2");
this.useItButtons.weapon3=ig.game.getEntityByName("useweapon3");
this.useItButtons.weapon4=ig.game.getEntityByName("useweapon4");
this.weaponBackgrounds.weapon1=ig.game.getEntityByName("weapon1bg");
this.weaponBackgrounds.weapon2=ig.game.getEntityByName("weapon2bg");
this.weaponBackgrounds.weapon3=ig.game.getEntityByName("weapon3bg");
this.weaponBackgrounds.weapon4=
ig.game.getEntityByName("weapon4bg");
this.weaponDollarSymbols.weapon1=ig.game.getEntityByName("weapon1dollar");
this.weaponDollarSymbols.weapon2=ig.game.getEntityByName("weapon2dollar");
this.weaponDollarSymbols.weapon3=ig.game.getEntityByName("weapon3dollar");
this.weaponDollarSymbols.weapon4=ig.game.getEntityByName("weapon4dollar");
this.initGunsBought()
},buyGun:function(b){
switch(b){
case this.weapons.one:this.playerMoney.value>=this.weaponCost.weapon1.value&&(this.moneyTransact(this.weaponCost.weapon1.value),
this.purchaseGun(this.guns.M40),console.log("purchase gun 1"),this.resolveBuyGun(this.weaponBackgrounds.weapon1,this.getItButtons.weapon1,this.useItButtons.weapon1,this.weaponCost.weapon1,this.weaponDollarSymbols.weapon1),this.playSound(this.SOUNDID.rollingCoins));
break;
case this.weapons.two:this.playerMoney.value>=this.weaponCost.weapon2.value&&(this.moneyTransact(this.weaponCost.weapon2.value),this.purchaseGun(this.guns.MP5),console.log("purchase gun 2"),this.resolveBuyGun(this.weaponBackgrounds.weapon2,
this.getItButtons.weapon2,this.useItButtons.weapon2,this.weaponCost.weapon2,this.weaponDollarSymbols.weapon2),this.playSound(this.SOUNDID.rollingCoins));
break;
case this.weapons.three:this.playerMoney.value>=this.weaponCost.weapon3.value&&(this.moneyTransact(this.weaponCost.weapon3.value),this.purchaseGun(this.guns.AWP),console.log("purchase gun 3"),this.resolveBuyGun(this.weaponBackgrounds.weapon3,this.getItButtons.weapon3,this.useItButtons.weapon3,this.weaponCost.weapon3,this.weaponDollarSymbols.weapon3),
this.playSound(this.SOUNDID.rollingCoins));
break;
case this.weapons.four:this.playerMoney.value>=this.weaponCost.weapon4.value&&(this.moneyTransact(this.weaponCost.weapon4.value),this.purchaseGun(this.guns.DRAGUNOV),console.log("purchase gun 4"),this.resolveBuyGun(this.weaponBackgrounds.weapon4,this.getItButtons.weapon4,this.useItButtons.weapon4,this.weaponCost.weapon4,this.weaponDollarSymbols.weapon4),this.playSound(this.SOUNDID.rollingCoins))
}
},resolveBuyGun:function(b,c,d,f,g){
b.bought=!0;
c.tween({
pos:{
x:ig.system.width
}
},
0.5,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Cubic.EaseOut
}).start();
d.tween({
pos:{
x:ig.system.width-d.size.x-5
}
},0.5,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Cubic.EaseOut
}).start();
f.tween({
pos:{
x:ig.system.width-f.size
}
},0.5,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Cubic.EaseOut
}).start();
g.tween({
pos:{
x:ig.system.width
}
},0.5,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Cubic.EaseOut
}).start()
},purchaseGun:function(b){
if(ig.game.storage&&
this.supports_local_storage())switch(b){
case this.guns.M40:ig.game.storage.isSet(this.GUN1KEY)||ig.game.storage.set(this.GUN1KEY,1);
break;
case this.guns.MP5:ig.game.storage.isSet(this.GUN2KEY)||ig.game.storage.set(this.GUN2KEY,1);
break;
case this.guns.AWP:ig.game.storage.isSet(this.GUN3KEY)||ig.game.storage.set(this.GUN3KEY,1);
break;
case this.guns.DRAGUNOV:ig.game.storage.isSet(this.GUN4KEY)||ig.game.storage.set(this.GUN4KEY,1)
}
},moneyTransact:function(b){
if(ig.game.storage.isSet(this.TOTALMONEYKEY)){
var c=
ig.game.storage.get(this.TOTALMONEYKEY),c=c-b;
0>=c&&(c=0);
ig.game.player.totalMoney=c;
this.playerMoney.value=ig.game.player.totalMoney;
ig.game.storage.set(this.TOTALMONEYKEY,ig.game.player.totalMoney)
}
},useGun:function(b){
ig.game.player.gunTypeSelected=b;
ig.ua.mobile?ig.game.director.jumpTo(LevelSelectMobile):ig.game.director.jumpTo(LevelSelectDesktop)
}
})
});
ig.baked=!0;

ig.module("game.entities.shop.shop-weapon").requires("game.entities.commons.in-game").defines(function(){
EntityShopWeapon=EntityInGame.extend({
size:{
x:371,y:88
},_wmScalable:!0,weapon:0,weaponTypes:{
weapon1:1,weapon2:2,weapon3:3,weapon4:4
},image:new ig.Image("media/graphics/sprites/menu_spritesheet.png"),init:function(b,c,d){
this.parent(b,c,d);
switch(this.weapon){
case this.weaponTypes.weapon1:this.size.x=371;
this.size.y=88;
break;
case this.weaponTypes.weapon2:this.size.x=292;
this.size.y=94;
break;
case this.weaponTypes.weapon3:this.size.x=
413;
this.size.y=83;
break;
case this.weaponTypes.weapon4:this.size.x=437,this.size.y=85
}
},draw:function(){
this.parent();
var b=ig.system.context;
switch(this.weapon){
case this.weaponTypes.weapon1:b.drawImage(this.image.data,10,1533,371,88,this.pos.x,this.pos.y,this.size.x,this.size.y);
break;
case this.weaponTypes.weapon2:b.drawImage(this.image.data,169,1396,292,94,this.pos.x,this.pos.y,this.size.x,this.size.y);
break;
case this.weaponTypes.weapon3:b.drawImage(this.image.data,37,1621,413,83,this.pos.x,this.pos.y,
this.size.x,this.size.y);
break;
case this.weaponTypes.weapon4:b.drawImage(this.image.data,12,1711,437,85,this.pos.x,this.pos.y,this.size.x,this.size.y)
}
}
})
});
ig.baked=!0;

ig.module("game.entities.shop.shop-currency").requires("game.entities.commons.in-game").defines(function(){
EntityShopCurrency=EntityInGame.extend({
size:{
x:250,y:24
},name:"currency",value:0,init:function(b,c,d){
this.parent(b,c,d)
},draw:function(){
this.parent();
var b=ig.system.context;
b.save();
b.fillStyle="rgba(255,255,255,255)";
b.font="24px amcapEternal";
b.fillText(this.formatMoneyText(this.value),this.pos.x,this.pos.y);
b.restore()
},setText:function(b){
this.text=b
},formatMoneyText:function(b){
var c=
"";
0<=b&&10>b?c="000"+b:10<=b&&100>b?c="00"+b:100<=b&&1E3>b?c="0"+b:1E3<=b&&1E4>b?c=""+b:1E4<=b&&(c="9999");
return c
}
})
});
ig.baked=!0;
ig.module("game.entities.titles.title-dollar").requires("game.entities.commons.title").defines(function(){
EntityTitleDollar=EntityTitle.extend({
size:{
x:46,y:48
},init:function(b,c,d){
this.parent(b,c,d)
},draw:function(){
this.parent();
ig.system.context.drawImage(this.image.data,379,166,46,48,this.pos.x,this.pos.y,this.size.x,this.size.y)
}
})
});
ig.baked=!0;

ig.module("game.entities.titles.title-gun-shop").requires("game.entities.commons.title").defines(function(){
EntityTitleGunShop=EntityTitle.extend({
size:{
x:251,y:58
},init:function(b,c,d){
this.parent(b,c,d);
ig.ua.mobile?(this.size.x=250,this.size.y=58):(this.size.x=108,this.size.y=70)
},draw:function(){
this.parent();
var b=ig.system.context;
ig.ua.mobile?b.drawImage(this.image.data,0,354,251,58,this.pos.x,this.pos.y,this.size.x,this.size.y):b.drawImage(this.image.data,372,0,108,70,this.pos.x,this.pos.y,
this.size.x,this.size.y)
}
})
});
ig.baked=!0;
ig.module("game.entities.buttons.button-use-it").requires("game.entities.commons.button").defines(function(){
EntityButtonUseIt=EntityButton.extend({
size:{
x:85,y:46
},name:"useItButton",init:function(b,c,d){
this.parent(b,c,d)
},update:function(){
this.parent()
},redirect:function(){

},draw:function(){
this.parent();
ig.system.context.drawImage(this.image.data,378,119,85,46,this.pos.x,this.pos.y,this.size.x,this.size.y)
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-get-it").requires("game.entities.commons.button").defines(function(){
EntityButtonGetIt=EntityButton.extend({
size:{
x:85,y:46
},name:"getItButton",init:function(b,c,d){
this.parent(b,c,d)
},update:function(){
this.parent()
},redirect:function(){

},draw:function(){
this.parent();
ig.system.context.drawImage(this.image.data,378,72,85,46,this.pos.x,this.pos.y,this.size.x,this.size.y)
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-back").requires("game.entities.commons.button").defines(function(){
EntityButtonBack=EntityButton.extend({
size:{
x:128,y:63
},name:"backButton",init:function(b,c,d){
this.parent(b,c,d)
},update:function(){
this.parent()
},redirect:function(){
ig.ua.mobile?ig.game.director.jumpTo(LevelSelectMobile):ig.game.director.jumpTo(LevelSelectDesktop)
},draw:function(){
this.parent();
ig.system.context.drawImage(this.image.data,251,356,128,63,this.pos.x,this.pos.y,this.size.x,this.size.y)
}
})
});

ig.baked=!0;

ig.module("game.levels.gun-shop-mobile").requires("impact.image","game.entities.shop.gun-background","game.entities.shop.shop-control","game.entities.shop.shop-weapon","game.entities.shop.shop-currency","game.entities.titles.title-dollar","game.entities.titles.title-gun-shop","game.entities.buttons.button-use-it","game.entities.buttons.button-get-it","game.entities.buttons.button-back").defines(function(){
LevelGunShopMobile={
entities:[{
type:"EntityGunBackground",x:0,y:76,settings:{
name:"weapon1bg"
}
},{
type:"EntityGunBackground",
x:0,y:308,settings:{
name:"weapon3bg",size:{
x:480,y:117
}
}
},{
type:"EntityShopControl",x:0,y:0
},{
type:"EntityGunBackground",x:0,y:424,settings:{
name:"weapon4bg",size:{
x:480,y:113
}
}
},{
type:"EntityGunBackground",x:0,y:192,settings:{
name:"weapon2bg"
}
},{
type:"EntityShopWeapon",x:20,y:324,settings:{
weapon:3
}
},{
type:"EntityShopCurrency",x:268,y:516,settings:{
value:7500,name:"weapon4cost"
}
},{
type:"EntityShopWeapon",x:20,y:436,settings:{
weapon:4
}
},{
type:"EntityShopCurrency",x:336,y:48,settings:{
name:"playermoney"
}
},
{
type:"EntityShopWeapon",x:20,y:200,settings:{
weapon:2
}
},{
type:"EntityShopWeapon",x:20,y:86,settings:{
weapon:1
}
},{
type:"EntityShopCurrency",x:268,y:172,settings:{
name:"weapon1cost",value:1E3
}
},{
type:"EntityShopCurrency",x:268,y:292,settings:{
name:"weapon2cost",value:2500
}
},{
type:"EntityShopCurrency",x:268,y:400,settings:{
name:"weapon3cost",value:5E3
}
},{
type:"EntityTitleDollar",x:208,y:252,settings:{
name:"weapon2dollar"
}
},{
type:"EntityTitleDollar",x:278,y:16
},{
type:"EntityTitleGunShop",x:20,y:8
},{
type:"EntityTitleDollar",
x:208,y:138,settings:{
name:"weapon1dollar"
}
},{
type:"EntityTitleDollar",x:208,y:484,settings:{
name:"weapon4dollar"
}
},{
type:"EntityTitleDollar",x:208,y:368,settings:{
name:"weapon3dollar"
}
},{
type:"EntityButtonUseIt",x:488,y:140,settings:{
name:"useweapon1"
}
},{
type:"EntityButtonGetIt",x:388,y:140,settings:{
name:"getweapon1"
}
},{
type:"EntityButtonGetIt",x:388,y:252,settings:{
name:"getweapon2"
}
},{
type:"EntityButtonGetIt",x:388,y:368,settings:{
name:"getweapon3"
}
},{
type:"EntityButtonGetIt",x:388,y:484,settings:{
name:"getweapon4"
}
},
{
type:"EntityButtonUseIt",x:492,y:252,settings:{
name:"useweapon2"
}
},{
type:"EntityButtonBack",x:168,y:550
},{
type:"EntityButtonUseIt",x:492,y:368,settings:{
name:"useweapon3"
}
},{
type:"EntityButtonUseIt",x:492,y:484,settings:{
name:"useweapon4"
}
}],layer:[{
name:"bg",width:15,height:20,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/bg/select_bg.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:32,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15],[16,17,18,19,20,21,22,23,24,25,
26,27,28,29,30],[31,32,33,34,35,36,37,38,39,40,41,42,43,44,45],[46,47,48,49,50,51,52,53,54,55,56,57,58,59,60],[61,62,63,64,65,66,67,68,69,70,71,72,73,74,75],[76,77,78,79,80,81,82,83,84,85,86,87,88,89,90],[91,92,93,94,95,96,97,98,99,100,101,102,103,104,105],[106,107,108,109,110,111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135],[136,137,138,139,140,141,142,143,144,145,146,147,148,149,150],[151,152,153,154,155,156,157,158,159,160,161,162,163,164,165],
[166,167,168,169,170,171,172,173,174,175,176,177,178,179,180],[181,182,183,184,185,186,187,188,189,190,191,192,193,194,195],[196,197,198,199,200,201,202,203,204,205,206,207,208,209,210],[211,212,213,214,215,216,217,218,219,220,221,222,223,224,225],[226,227,228,229,230,231,232,233,234,235,236,237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255],[256,257,258,259,260,261,262,263,264,265,266,267,268,269,270],[271,272,273,274,275,276,277,278,279,280,281,282,283,284,285],[286,
287,288,289,290,291,292,293,294,295,296,297,298,299,300]]
}]
};
LevelGunShopMobileResources=[new ig.Image("media/graphics/sprites/bg/select_bg.jpg")]
});
ig.baked=!0;

ig.module("game.levels.gun-shop-desktop").requires("impact.image","game.entities.shop.shop-control","game.entities.shop.gun-background","game.entities.shop.shop-weapon","game.entities.shop.shop-currency","game.entities.titles.title-gun-shop","game.entities.titles.title-dollar","game.entities.buttons.button-use-it","game.entities.buttons.button-get-it","game.entities.buttons.button-back").defines(function(){
LevelGunShopDesktop={
entities:[{
type:"EntityShopControl",x:0,y:0
},{
type:"EntityGunBackground",
x:160,y:124,settings:{
size:{
x:480,y:117
},name:"weapon2bg"
}
},{
type:"EntityGunBackground",x:160,y:240,settings:{
size:{
x:480,y:117
},name:"weapon3bg"
}
},{
type:"EntityGunBackground",x:160,y:356,settings:{
size:{
x:480,y:117
},name:"weapon4bg"
}
},{
type:"EntityGunBackground",x:156,y:8,settings:{
name:"weapon1bg"
}
},{
type:"EntityShopWeapon",x:172,y:24,settings:{
weapon:1
}
},{
type:"EntityShopCurrency",x:452,y:456,settings:{
name:"weapon4cost",value:7500
}
},{
type:"EntityShopCurrency",x:452,y:336,settings:{
name:"weapon3cost",
value:5E3
}
},{
type:"EntityShopWeapon",x:172,y:136,settings:{
weapon:2
}
},{
type:"EntityShopCurrency",x:448,y:224,settings:{
name:"weapon2cost",value:2500
}
},{
type:"EntityShopCurrency",x:40,y:252,settings:{
name:"playermoney"
}
},{
type:"EntityShopWeapon",x:176,y:256,settings:{
weapon:3
}
},{
type:"EntityShopWeapon",x:172,y:372,settings:{
weapon:4
}
},{
type:"EntityShopCurrency",x:448,y:104,settings:{
name:"weapon1cost",value:1E3
}
},{
type:"EntityTitleGunShop",x:28,y:20
},{
type:"EntityTitleDollar",x:388,y:72,settings:{
name:"weapon1dollar"
}
},
{
type:"EntityTitleDollar",x:388,y:188,settings:{
name:"weapon2dollar"
}
},{
type:"EntityTitleDollar",x:388,y:300,settings:{
name:"weapon3dollar"
}
},{
type:"EntityTitleDollar",x:388,y:416,settings:{
name:"weapon4dollar"
}
},{
type:"EntityTitleDollar",x:52,y:144,settings:{
name:"playerdollar"
}
},{
type:"EntityButtonUseIt",x:660,y:72,settings:{
name:"useweapon1"
}
},{
type:"EntityButtonGetIt",x:548,y:72,settings:{
name:"getweapon1"
}
},{
type:"EntityButtonGetIt",x:548,y:188,settings:{
name:"getweapon2"
}
},{
type:"EntityButtonGetIt",
x:548,y:304,settings:{
name:"getweapon3"
}
},{
type:"EntityButtonGetIt",x:548,y:416,settings:{
name:"getweapon4"
}
},{
type:"EntityButtonUseIt",x:664,y:184,settings:{
name:"useweapon2"
}
},{
type:"EntityButtonBack",x:16,y:392
},{
type:"EntityButtonUseIt",x:664,y:300,settings:{
name:"useweapon3"
}
},{
type:"EntityButtonUseIt",x:668,y:416,settings:{
name:"useweapon4"
}
}],layer:[{
name:"bg",width:20,height:15,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/bg/select_bg_desktop.jpg",repeat:!1,preRender:!0,
distance:"1",tilesize:32,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20],[21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40],[41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60],[61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80],[81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100],[101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,
139,140],[141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160],[161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180],[181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200],[201,202,203,204,205,206,207,208,209,210,211,212,213,214,215,216,217,218,219,220],[221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260],
[261,262,263,264,265,266,267,268,269,270,271,272,273,274,275,276,277,278,279,280],[281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300]]
}]
};
LevelGunShopDesktopResources=[new ig.Image("media/graphics/sprites/bg/select_bg_desktop.jpg")]
});
ig.baked=!0;

ig.module("game.entities.select.briefing-text").requires("game.entities.commons.in-game").defines(function(){
EntityBriefingText=EntityInGame.extend({
size:{
x:48,y:48
},_wmDrawBox:!0,text:"Placeholder",fontType:0,fontTypes:{
white24:0,white14:1,black18:2,yellow24:3
},mission:0,textID:0,IDs:{
missionTitle:0,targetTitle:1,targetName:2,objective:3,objectiveDescription:4,briefingLine1:5,briefingLine2:6,briefingLine3:7,briefingLine4:8
},init:function(b,c,d){
this.parent(b,c,d);
switch(this.textID){
case this.IDs.missionTitle:++ig.game.mission.number;

break;
case this.IDs.briefingLine2:ig.game.mission.timeLimit=Math.floor(Math.random()*ig.game.mission.additionalTime)+ig.game.mission.minTime;
break;
case this.IDs.briefingLine3:ig.game.mission.reward=Math.floor(Math.random()*ig.game.mission.additionalReward)+ig.game.mission.minReward
}switch(this.mission){
case 1:this.brief1Switch();
break;
case 2:this.brief2Switch();
break;
case 3:this.brief3Switch();
break;
case 4:this.brief4Switch();
break;
case 5:this.brief5Switch()
}
},draw:function(){
this.parent();
var b=
ig.system.context;
b.save();
switch(this.fontType){
case this.fontTypes.white24:b.fillStyle="rgba(255,255,255,255)";
b.font="24px amcapEternal";
b.fillText(this.text,this.pos.x,this.pos.y);
break;
case this.fontTypes.white14:b.fillStyle="rgba(255,255,255,255)";
b.font="14px amcapEternal";
b.fillText(this.text,this.pos.x,this.pos.y);
break;
case this.fontTypes.black18:b.fillStyle="rgba(0,0,0,255)";
b.font="18px amcapEternal";
b.fillText(this.text,this.pos.x,this.pos.y);
break;
case this.fontTypes.yellow24:b.fillStyle=
"rgba(255,255,0,255)",b.font="24px amcapEternal",b.fillText(this.text,this.pos.x,this.pos.y)
}b.restore()
},brief1Switch:function(){
switch(this.textID){
case this.IDs.missionTitle:this.text="Mission "+ig.game.mission.number;
break;
case this.IDs.targetTitle:this.text=_STRINGS.Briefing.Brief1.Target;
break;
case this.IDs.targetName:this.text=_STRINGS.TargetNames[ig.game.targetNamesIndex];
break;
case this.IDs.objective:this.text=_STRINGS.Briefing.Brief1.Objective;
break;
case this.IDs.objectiveDescription:this.text=
_STRINGS.Briefing.Brief1.ObjectiveDescription;
break;
case this.IDs.briefingLine1:this.text=_STRINGS.Briefing.Brief1.BriefLine1+_STRINGS.TargetNames[ig.game.targetNamesIndex]+".";
break;
case this.IDs.briefingLine2:this.text="You have "+ig.game.mission.timeLimit+" seconds.";
break;
case this.IDs.briefingLine3:this.text=_STRINGS.Briefing.Brief1.BriefLine3+ig.game.mission.reward;
break;
case this.IDs.briefingLine4:this.text=_STRINGS.Briefing.Brief1.BriefLine4
}
},brief2Switch:function(){
switch(this.textID){
case this.IDs.missionTitle:this.text=
"Mission "+ig.game.mission.number;
break;
case this.IDs.targetTitle:this.text=_STRINGS.Briefing.Brief2.Target;
break;
case this.IDs.targetName:this.text=_STRINGS.TargetNames[ig.game.targetNamesIndex];
break;
case this.IDs.objective:this.text=_STRINGS.Briefing.Brief2.Objective;
break;
case this.IDs.objectiveDescription:this.text=_STRINGS.Briefing.Brief2.ObjectiveDescription;
break;
case this.IDs.briefingLine1:this.text=_STRINGS.Briefing.Brief2.BriefLine1+_STRINGS.TargetNames[ig.game.targetNamesIndex]+".";
break;

case this.IDs.briefingLine2:this.text="You have "+ig.game.mission.timeLimit+" seconds.";
break;
case this.IDs.briefingLine3:this.text=_STRINGS.Briefing.Brief2.BriefLine3+ig.game.mission.reward;
break;
case this.IDs.briefingLine4:this.text=_STRINGS.Briefing.Brief2.BriefLine4
}
},brief3Switch:function(){
switch(this.textID){
case this.IDs.missionTitle:this.text="Mission "+ig.game.mission.number;
break;
case this.IDs.targetTitle:this.text=_STRINGS.Briefing.Brief3.Target;
break;
case this.IDs.targetName:this.text=
_STRINGS.TargetNames[ig.game.targetNamesIndex];
break;
case this.IDs.objective:this.text=_STRINGS.Briefing.Brief3.Objective;
break;
case this.IDs.objectiveDescription:this.text=_STRINGS.Briefing.Brief3.ObjectiveDescription;
break;
case this.IDs.briefingLine1:this.text=_STRINGS.Briefing.Brief3.BriefLine1+_STRINGS.TargetNames[ig.game.targetNamesIndex]+".";
break;
case this.IDs.briefingLine2:this.text="You have "+ig.game.mission.timeLimit+" seconds.";
break;
case this.IDs.briefingLine3:this.text=_STRINGS.Briefing.Brief3.BriefLine3+
ig.game.mission.reward;
break;
case this.IDs.briefingLine4:this.text=_STRINGS.Briefing.Brief3.BriefLine4
}
},brief4Switch:function(){
switch(this.textID){
case this.IDs.missionTitle:this.text="Mission "+ig.game.mission.number;
break;
case this.IDs.targetTitle:this.text=_STRINGS.Briefing.Brief4.Target;
break;
case this.IDs.targetName:this.text=_STRINGS.TargetNames[ig.game.targetNamesIndex];
break;
case this.IDs.objective:this.text=_STRINGS.Briefing.Brief4.Objective;
break;
case this.IDs.objectiveDescription:this.text=
_STRINGS.Briefing.Brief4.ObjectiveDescription;
break;
case this.IDs.briefingLine1:this.text=_STRINGS.Briefing.Brief4.BriefLine1+_STRINGS.TargetNames[ig.game.targetNamesIndex]+".";
break;
case this.IDs.briefingLine2:this.text="You have "+ig.game.mission.timeLimit+" seconds.";
break;
case this.IDs.briefingLine3:this.text=_STRINGS.Briefing.Brief4.BriefLine3+ig.game.mission.reward;
break;
case this.IDs.briefingLine4:this.text=_STRINGS.Briefing.Brief4.BriefLine4
}
},brief5Switch:function(){
switch(this.textID){
case this.IDs.missionTitle:this.text=
"Mission "+ig.game.mission.number;
break;
case this.IDs.targetTitle:this.text=_STRINGS.Briefing.Brief5.Target;
break;
case this.IDs.targetName:this.text=_STRINGS.TargetNames[ig.game.targetNamesIndex];
break;
case this.IDs.objective:this.text=_STRINGS.Briefing.Brief5.Objective;
break;
case this.IDs.objectiveDescription:this.text=_STRINGS.Briefing.Brief5.ObjectiveDescription;
break;
case this.IDs.briefingLine1:this.text=_STRINGS.Briefing.Brief5.BriefLine1+_STRINGS.TargetNames[ig.game.targetNamesIndex]+".";
break;

case this.IDs.briefingLine2:this.text="You have "+ig.game.mission.timeLimit+" seconds.";
break;
case this.IDs.briefingLine3:this.text=_STRINGS.Briefing.Brief5.BriefLine3+ig.game.mission.reward;
break;
case this.IDs.briefingLine4:this.text=_STRINGS.Briefing.Brief5.BriefLine4
}
}
})
});
ig.baked=!0;

ig.module("game.entities.select.briefing-title").requires("game.entities.commons.in-game").defines(function(){
EntityBriefingTitle=EntityInGame.extend({
size:{
x:284,y:42
},image:new ig.Image("media/graphics/sprites/briefing_spritesheet.png"),init:function(b,c,d){
this.parent(b,c,d)
},draw:function(){
this.parent();
ig.system.context.drawImage(this.image.data,0,10,420,42,this.pos.x,this.pos.y,this.size.x,this.size.y)
}
})
});
ig.baked=!0;

ig.module("game.entities.select.briefing-box").requires("game.entities.commons.in-game").defines(function(){
EntityBriefingBox=EntityInGame.extend({
size:{
x:255,y:183
},image:new ig.Image("media/graphics/sprites/briefing_spritesheet.png"),init:function(b,c,d){
this.parent(b,c,d)
},draw:function(){
this.parent();
ig.system.context.drawImage(this.image.data,6,108,255,183,this.pos.x,this.pos.y,this.size.x,this.size.y)
}
})
});
ig.baked=!0;

ig.module("game.entities.game.characters.head").requires("game.entities.commons.in-game").defines(function(){
EntityHead=EntityInGame.extend({
size:{
x:8,y:14
},type:ig.Entity.TYPE.A,checkAgainst:ig.Entity.TYPE.B,name:"head",zIndex:8,hit:!1,init:function(b,c,d){
this.parent(b,c,d)
},check:function(b){
"shot"==b.name&&!b.block&&(this.hit=!0)
}
})
});
ig.baked=!0;

ig.module("game.entities.game.characters.body").requires("game.entities.commons.in-game").defines(function(){
EntityBody=EntityInGame.extend({
size:{
x:25,y:80
},type:ig.Entity.TYPE.A,checkAgainst:ig.Entity.TYPE.BOTH,name:"body",zIndex:8,hit:!1,behindWall:!1,init:function(b,c,d){
this.parent(b,c,d)
},update:function(){
this.parent()
},collideWith:function(){

},check:function(b){
"shot"==b.name&&!b.block&&(this.hit=!0);
"brickwall"==b.name&&(this.behindWall=!0);
"window"==b.name&&(this.behindWall=!1)
}
})
});

ig.baked=!0;

ig.module("game.entities.game.characters.blood").requires("game.entities.commons.in-game").defines(function(){
EntityBlood=EntityInGame.extend({
size:{
x:375,y:229
},animSheet:new ig.AnimationSheet("media/graphics/sprites/game/blood.png",375,229),bloodTimer:null,zIndex:10,init:function(b,c,d){
this.parent(b,c,d);
this.pos.x=Math.floor(b-this.size.x/3);
this.pos.y=Math.floor(c-this.size.y/2);
this.addAnim("idle",0.1,[0,1,2,3,4,0],!0);
this.bloodTimer=new ig.Timer
},update:function(){
this.parent();
this.bloodTimer&&
0.6<this.bloodTimer.delta()&&this.kill()
}
})
});
ig.baked=!0;

ig.module("game.entities.game.characters.enemy").requires("game.entities.commons.in-game","game.entities.game.characters.head","game.entities.game.characters.body","game.entities.game.characters.blood").defines(function(){
EntityEnemy=EntityInGame.extend({
size:{
x:88,y:144
},direction:1,directions:{
right:1,left:-1
},actualPos:{
x:0,y:0
},character:{
headHitBox:null,bodyHitBox:null
},hitBoxSizeScales:{
walkingHeadX:0.2,walkingHeadY:0.15,walkingBodyX:0.4,walkingBodyY:0.65,runningHeadX:0.2,runningHeadY:0.12,
runningBodyX:0.35,runningBodyY:0.65,runFearHeadX:0.2,runFearHeadY:0.15,runFearBodyX:0.4,runFearBodyY:0.65
},hitBoxPositionScales:{
walkingHeadX:0.36,walkingHeadY:0.1,walkingBodyX:0.25,walkingBodyY:0.3,runningHeadX:0.4,runningHeadY:0.15,runningBodyX:0.3,runningBodyY:0.3,runOffsetHeadX:8,runFearHeadX:0.32,runFearHeadY:0.1,runFearBodyX:0.25,runFearBodyY:0.3
},state:0,states:{
walk:0,run:1,runFear:2,deadA:3,deadB:4,idle:5,windowWalkStage2:6
},dead:!1,fear:!1,theTarget:!1,currentFrame:0,moveImage:new ig.Image("media/graphics/sprites/game/character_walk.png"),
deathImage:new ig.Image("media/graphics/sprites/game/character_death.png"),walkFrames:[],runFrames:[],runFearFrames:[],deathAFrames:[],deathBFrames:[],walkFrameRate:0.1,runFrameRate:0.1,runFearFrameRate:0.1,deathAFrameRate:0.06,deathBFrameRate:0.1,animationTimer:null,walkSpeed:70,runSpeed:125,runFearSpeed:140,zIndex:3,name:"enemy",indexID:0,stage:null,blood:null,defaultDraw:!1,color:{
r:0,g:0,b:0,a:255
},windowChar:!1,behindWall:!1,init:function(b,c,d){
this.parent(b,c,d);
d.walkSpeed&&(this.walkSpeed=
d.walkSpeed);
d.windowChar&&(this.windowChar=d.windowChar);
d.walkSpeed&&(this.walkSpeed=d.walkSpeed);
d.runSpeed&&(this.runSpeed=d.runSpeed);
d.walkSpeed&&(this.runFearSpeed=d.runFearSpeed);
d.stage&&(this.stage=d.stage);
d.theTarget&&(this.theTarget=d.theTarget);
d.characterState&&(this.state=d.characterState,0>this.state&&(this.theTarget=!0));
d.indexID&&(this.indexID=d.indexID);
this.character.headHitBox=ig.game.spawnEntity(EntityHead,b,c);
this.character.bodyHitBox=ig.game.spawnEntity(EntityBody,b,c);

this.defineWalkFrames();
this.defineRunFrames();
this.defineRunFearFrames();
this.defineDeathAFrames();
this.defineDeathBFrames();
this.animationTimer=new ig.Timer;
this.theTarget?d.targetColor&&(this.color.r=d.targetColor.r,this.color.g=d.targetColor.g,this.color.b=d.targetColor.b,this.color.a=d.targetColor.a):(this.color.r=0,this.color.g=0,this.color.b=0,this.color.a=255)
},draw:function(){
this.parent();
if(this.defaultDraw){
var b=ig.system.context;
b.save();
b.scale(-this.direction,1);
b.translate(-this.size.x,
0);
this.recolorDraw(this.moveImage.data,this.walkFrames[this.currentFrame].sx,this.walkFrames[this.currentFrame].sy,this.walkFrames[this.currentFrame].swidth,this.walkFrames[this.currentFrame].sheight,-this.pos.x,this.pos.y,b,this.color.r,this.color.g,this.color.b,this.color.a);
b.restore()
}
},update:function(){
this.parent();
this.checkConstraints();
switch(this.state){
case this.states.walk:this.adjustWalk();
this.playWalk();
this.checkFear();
this.checkDeath();
break;
case this.states.run:this.adjustRun();

this.playRun();
this.checkFear();
this.checkDeath();
break;
case this.states.runFear:this.adjustRunFear();
this.playRunFear();
this.checkFear();
this.checkDeath();
break;
case this.states.deadA:this.playDeathA();
break;
case this.states.deadB:this.playDeathB();
break;
case this.states.idle:this.checkDeath();
break;
case this.states.windowWalkStage2:this.adjustWindowWalk();
this.playWalk();
this.checkDeath();
break;
case -1:this.playWalk(),this.defaultDraw=!0
}
},changeState:function(b){
this.state=b
},adjustWalk:function(){
this.pos.x<
this.stage.currentPosition.x?this.direction==this.directions.left&&this.flipDirection():this.pos.x+this.size.x>this.stage.currentPosition.x+this.stage.size.x-this.stage.aiLimit.x&&this.direction==this.directions.right&&this.flipDirection();
this.vel.x=this.walkSpeed*this.direction
},adjustWindowWalk:function(){
this.pos.x<this.stage.currentPosition.x+this.stage.aiLimit.windowXLeft?this.direction==this.directions.left&&this.flipDirection():this.pos.x+this.size.x>this.stage.currentPosition.x+this.stage.size.x-
this.stage.aiLimit.windowXRight&&this.direction==this.directions.right&&this.flipDirection();
this.vel.x=this.walkSpeed*this.direction
},adjustRun:function(){
this.pos.x<this.stage.currentPosition.x?this.direction==this.directions.left&&this.flipDirection():this.pos.x+this.size.x>this.stage.currentPosition.x+this.stage.size.x-this.stage.aiLimit.x&&this.direction==this.directions.right&&this.flipDirection();
this.vel.x=this.runSpeed*this.direction
},adjustRunFear:function(){
this.pos.x<this.stage.currentPosition.x?
this.direction==this.directions.left&&this.flipDirection():this.pos.x+this.size.x>this.stage.currentPosition.x+this.stage.size.x-this.stage.aiLimit.x&&this.direction==this.directions.right&&this.flipDirection();
this.vel.x=this.runFearSpeed*this.direction
},playWalk:function(){
this.animationTimer&&this.animationTimer.delta()>this.walkFrameRate&&(this.currentFrame>=this.walkFrames.length-1?this.currentFrame=0:this.currentFrame++,this.animationTimer.reset())
},playRun:function(){
this.animationTimer&&this.animationTimer.delta()>
this.runFrameRate&&(this.currentFrame>=this.runFrames.length-1?this.currentFrame=0:this.currentFrame++,this.animationTimer.reset())
},playRunFear:function(){
this.animationTimer&&this.animationTimer.delta()>this.runFearFrameRate&&(this.currentFrame>=this.runFearFrames.length-1?this.currentFrame=0:this.currentFrame++,this.animationTimer.reset())
},playDeathA:function(){
if(this.animationTimer&&this.animationTimer.delta()>this.deathAFrameRate){
var b=this.currentFrame+1;
this.vel.x=0<this.vel.x?this.vel.x-
20:0;
b>=this.deathAFrames.length-1?(this.currentFrame=this.deathAFrames.length,this.vel.x=0,this.kill()):this.currentFrame++;
this.animationTimer.reset()
}
},playDeathB:function(){
this.animationTimer&&this.animationTimer.delta()>this.deathBFrameRate&&(this.vel.x=0,this.currentFrame+1>=this.deathBFrames.length-1?(this.currentFrame=this.deathBFrames.length,this.kill()):this.currentFrame++,this.animationTimer.reset())
},drawCharacter:function(){
var b=ig.system.context;
b.save();
switch(this.state){
case this.states.walk:this.dead||
this.drawWalk(b);
break;
case this.states.run:this.dead||this.drawRun(b);
break;
case this.states.runFear:this.dead||this.drawRunFear(b);
break;
case this.states.deadA:this.dead&&this.drawDeathAnimationA(b);
break;
case this.states.deadB:this.dead&&this.drawDeathAnimationB(b);
break;
case this.states.idle:this.dead||this.drawWalk(b);
break;
case this.states.windowWalkStage2:this.dead||this.drawWalk(b)
}b.restore()
},drawWalk:function(b){
this.direction==this.directions.right?(b.scale(-this.direction,1),b.translate(-this.size.x,
0),this.recolorDraw(this.moveImage.data,this.walkFrames[this.currentFrame].sx,this.walkFrames[this.currentFrame].sy,this.walkFrames[this.currentFrame].swidth,this.walkFrames[this.currentFrame].sheight,-this.pos.x,this.pos.y,b,this.color.r,this.color.g,this.color.b,this.color.a)):(b.scale(-this.direction,1),this.recolorDraw(this.moveImage.data,this.walkFrames[this.currentFrame].sx,this.walkFrames[this.currentFrame].sy,this.walkFrames[this.currentFrame].swidth,this.walkFrames[this.currentFrame].sheight,
this.pos.x,this.pos.y,b,this.color.r,this.color.g,this.color.b,this.color.a))
},drawRun:function(b){
this.direction==this.directions.right?(b.scale(-this.direction,1),b.translate(-this.size.x,0),this.recolorDraw(this.moveImage.data,this.runFrames[this.currentFrame].sx,this.runFrames[this.currentFrame].sy,this.runFrames[this.currentFrame].swidth,this.runFrames[this.currentFrame].sheight,-this.pos.x,this.pos.y,b,this.color.r,this.color.g,this.color.b,this.color.a)):(b.scale(-this.direction,1),this.recolorDraw(this.moveImage.data,
this.runFrames[this.currentFrame].sx,this.runFrames[this.currentFrame].sy,this.runFrames[this.currentFrame].swidth,this.runFrames[this.currentFrame].sheight,this.pos.x,this.pos.y,b,this.color.r,this.color.g,this.color.b,this.color.a))
},drawRunFear:function(b){
this.direction==this.directions.right?(b.scale(-this.direction,1),b.translate(-this.size.x,0),this.recolorDraw(this.moveImage.data,this.runFearFrames[this.currentFrame].sx,this.runFearFrames[this.currentFrame].sy,this.runFearFrames[this.currentFrame].swidth,
this.runFearFrames[this.currentFrame].sheight,-this.pos.x,this.pos.y,b,this.color.r,this.color.g,this.color.b,this.color.a)):(b.scale(-this.direction,1),this.recolorDraw(this.moveImage.data,this.runFearFrames[this.currentFrame].sx,this.runFearFrames[this.currentFrame].sy,this.runFearFrames[this.currentFrame].swidth,this.runFearFrames[this.currentFrame].sheight,this.pos.x,this.pos.y,b,this.color.r,this.color.g,this.color.b,this.color.a))
},drawDeathAnimationA:function(b){
this.direction==this.directions.right?
(b.scale(-this.direction,1),b.translate(-this.size.x,0),this.currentFrame<this.deathAFrames.length&&this.recolorDraw(this.deathImage.data,this.deathAFrames[this.currentFrame].sx,this.deathAFrames[this.currentFrame].sy,this.deathAFrames[this.currentFrame].swidth,this.deathAFrames[this.currentFrame].sheight,-this.pos.x,this.pos.y,b,this.color.r,this.color.g,this.color.b,this.color.a)):(b.scale(-this.direction,1),this.currentFrame<this.deathAFrames.length&&this.recolorDraw(this.deathImage.data,this.deathAFrames[this.currentFrame].sx,
this.deathAFrames[this.currentFrame].sy,this.deathAFrames[this.currentFrame].swidth,this.deathAFrames[this.currentFrame].sheight,this.pos.x,this.pos.y,b,this.color.r,this.color.g,this.color.b,this.color.a))
},drawDeathAnimationB:function(b){
this.direction==this.directions.right?(b.scale(-this.direction,1),b.translate(-this.size.x,0),this.currentFrame<this.deathBFrames.length&&this.recolorDraw(this.deathImage.data,this.deathBFrames[this.currentFrame].sx,this.deathBFrames[this.currentFrame].sy,this.deathBFrames[this.currentFrame].swidth,
this.deathBFrames[this.currentFrame].sheight,-this.pos.x,this.pos.y+10,b,this.color.r,this.color.g,this.color.b,this.color.a)):(b.scale(-this.direction,1),this.currentFrame<this.deathBFrames.length&&this.recolorDraw(this.deathImage.data,this.deathBFrames[this.currentFrame].sx,this.deathBFrames[this.currentFrame].sy,this.deathBFrames[this.currentFrame].swidth,this.deathBFrames[this.currentFrame].sheight,this.pos.x,this.pos.y+10,b,this.color.r,this.color.g,this.color.b,this.color.a))
},recolorDraw:function(b,
c,d,f,g,m,q,y,p,x,t,l){
var n=l;
this.behindWall?(n=10,p-=100,x-=100,t-=100,0>=p&&0>=x&&0>=t&&(n=10,t=x=p=20),y.globalCompositeOperation="lighter"):n=l;
l=ig.game.recolorcanvas.getContext("2d");
l.save();
l.drawImage(b,c,d,f,g,0,0,this.size.x,this.size.y);
l.globalCompositeOperation="source-atop";
l.fillStyle="rgba("+p+","+x+","+t+","+n+")";
l.fillRect(0,0,this.size.x,this.size.y);
y.drawImage(l.canvas,m,q);
l.clearRect(0,0,ig.game.recolorcanvas.width,ig.game.recolorcanvas.height);
l.restore()
},flipDirection:function(){
this.direction=
this.direction==this.directions.left?this.directions.right:this.directions.left
},resize:function(b,c){
this.size.x=b;
this.size.y=c;
switch(this.state){
case this.states.walk:!this.dead&&this.character.headHitBox&&this.character.bodyHitBox&&(this.character.headHitBox.size.x=Math.ceil(this.hitBoxSizeScales.walkingHeadX*this.size.x),this.character.headHitBox.size.y=Math.ceil(this.hitBoxSizeScales.walkingHeadY*this.size.y),this.character.bodyHitBox.size.x=Math.ceil(this.hitBoxSizeScales.walkingBodyX*this.size.x),
this.character.bodyHitBox.size.y=Math.ceil(this.hitBoxSizeScales.walkingBodyY*this.size.y));
break;
case this.states.run:!this.dead&&this.character.headHitBox&&this.character.bodyHitBox&&(this.character.headHitBox.size.x=Math.ceil(this.hitBoxSizeScales.runningHeadX*this.size.x),this.character.headHitBox.size.y=Math.ceil(this.hitBoxSizeScales.runningHeadY*this.size.y),this.character.bodyHitBox.size.x=Math.ceil(this.hitBoxSizeScales.runningBodyX*this.size.x),this.character.bodyHitBox.size.y=Math.ceil(this.hitBoxSizeScales.runningBodyY*
this.size.y));
break;
case this.states.runFear:!this.dead&&this.character.headHitBox&&this.character.bodyHitBox&&(this.character.headHitBox.size.x=Math.ceil(this.hitBoxSizeScales.runFearHeadX*this.size.x),this.character.headHitBox.size.y=Math.ceil(this.hitBoxSizeScales.runFearHeadY*this.size.y),this.character.bodyHitBox.size.x=Math.ceil(this.hitBoxSizeScales.runFearBodyX*this.size.x),this.character.bodyHitBox.size.y=Math.ceil(this.hitBoxSizeScales.runFearBodyY*this.size.y));
break;
case this.states.idle:!this.dead&&
this.character.headHitBox&&this.character.bodyHitBox&&(this.character.headHitBox.size.x=Math.ceil(this.hitBoxSizeScales.walkingHeadX*this.size.x),this.character.headHitBox.size.y=Math.ceil(this.hitBoxSizeScales.walkingHeadY*this.size.y),this.character.bodyHitBox.size.x=Math.ceil(this.hitBoxSizeScales.walkingBodyX*this.size.x),this.character.bodyHitBox.size.y=Math.ceil(this.hitBoxSizeScales.walkingBodyY*this.size.y));
break;
case this.states.windowWalkStage2:!this.dead&&this.character.headHitBox&&this.character.bodyHitBox&&
(this.character.headHitBox.size.x=Math.ceil(this.hitBoxSizeScales.walkingHeadX*this.size.x),this.character.headHitBox.size.y=Math.ceil(this.hitBoxSizeScales.walkingHeadY*this.size.y),this.character.bodyHitBox.size.x=Math.ceil(this.hitBoxSizeScales.walkingBodyX*this.size.x),this.character.bodyHitBox.size.y=Math.ceil(this.hitBoxSizeScales.walkingBodyY*this.size.y))
}
},reposition:function(b,c){
this.pos.x*=b;
this.pos.y*=c;
this.character.headHitBox.pos.x=this.pos.x+Math.ceil(0.25*this.size.x);
this.character.headHitBox.pos.y=
this.pos.y;
this.character.bodyHitBox.pos.x=this.pos.x+Math.ceil(0.2*this.size.x);
this.character.bodyHitBox.pos.y=this.pos.y+Math.ceil(0.3*this.size.y)
},checkConstraints:function(){
this.character.bodyHitBox&&this.windowChar&&(this.behindWall=this.character.bodyHitBox.behindWall?this.character.bodyHitBox.behindWall:!1);
switch(this.state){
case this.states.walk:!this.dead&&this.character.headHitBox&&this.character.bodyHitBox&&(this.character.headHitBox.pos.x=this.pos.x+Math.ceil(this.hitBoxPositionScales.walkingHeadX*
this.size.x),this.character.headHitBox.pos.y=this.pos.y+Math.ceil(this.hitBoxPositionScales.walkingHeadY*this.size.y),this.character.bodyHitBox.pos.x=this.pos.x+Math.ceil(this.hitBoxPositionScales.walkingBodyX*this.size.x),this.character.bodyHitBox.pos.y=this.pos.y+Math.ceil(this.hitBoxPositionScales.walkingBodyY*this.size.y));
break;
case this.states.run:!this.dead&&this.character.headHitBox&&this.character.bodyHitBox&&(this.character.headHitBox.pos.x=this.direction==this.directions.left?this.pos.x+
Math.ceil(this.hitBoxPositionScales.runningHeadX*this.size.x)-this.hitBoxPositionScales.runOffsetHeadX:this.pos.x+Math.ceil(this.hitBoxPositionScales.runningHeadX*this.size.x)+this.hitBoxPositionScales.runOffsetHeadX,this.character.headHitBox.pos.y=this.pos.y+Math.ceil(this.hitBoxPositionScales.runningHeadY*this.size.y),this.character.bodyHitBox.pos.x=this.pos.x+Math.ceil(this.hitBoxPositionScales.runningBodyX*this.size.x),this.character.bodyHitBox.pos.y=this.pos.y+Math.ceil(this.hitBoxPositionScales.runningBodyY*
this.size.y));
break;
case this.states.runFear:!this.dead&&this.character.headHitBox&&this.character.bodyHitBox&&(this.character.headHitBox.pos.x=this.pos.x+Math.ceil(this.hitBoxPositionScales.runFearHeadX*this.size.x),this.character.headHitBox.pos.y=this.pos.y+Math.ceil(this.hitBoxPositionScales.runFearHeadY*this.size.y),this.character.bodyHitBox.pos.x=this.pos.x+Math.ceil(this.hitBoxPositionScales.runFearBodyX*this.size.x),this.character.bodyHitBox.pos.y=this.pos.y+Math.ceil(this.hitBoxPositionScales.runFearBodyY*
this.size.y));
break;
case this.states.idle:!this.dead&&this.character.headHitBox&&this.character.bodyHitBox&&(this.character.headHitBox.pos.x=this.pos.x+Math.ceil(this.hitBoxPositionScales.walkingHeadX*this.size.x),this.character.headHitBox.pos.y=this.pos.y+Math.ceil(this.hitBoxPositionScales.walkingHeadY*this.size.y),this.character.bodyHitBox.pos.x=this.pos.x+Math.ceil(this.hitBoxPositionScales.walkingBodyX*this.size.x),this.character.bodyHitBox.pos.y=this.pos.y+Math.ceil(this.hitBoxPositionScales.walkingBodyY*
this.size.y));
break;
case this.states.windowWalkStage2:!this.dead&&this.character.headHitBox&&this.character.bodyHitBox&&(this.character.headHitBox.pos.x=this.pos.x+Math.ceil(this.hitBoxPositionScales.walkingHeadX*this.size.x),this.character.headHitBox.pos.y=this.pos.y+Math.ceil(this.hitBoxPositionScales.walkingHeadY*this.size.y),this.character.bodyHitBox.pos.x=this.pos.x+Math.ceil(this.hitBoxPositionScales.walkingBodyX*this.size.x),this.character.bodyHitBox.pos.y=this.pos.y+Math.ceil(this.hitBoxPositionScales.walkingBodyY*
this.size.y))
}
},checkFear:function(){
this.fear&&(this.state=this.states.runFear)
},diedFromHeadShot:function(){
return this.character.headHitBox.hit
},diedFromBodyShot:function(){
return this.character.bodyHitBox.hit
},checkDeath:function(){
if(this.character.headHitBox.hit||this.character.bodyHitBox.hit)this.currentFrame=0,this.character.headHitBox.hit?(this.blood=ig.game.spawnEntity(EntityBlood,this.character.headHitBox.pos.x,this.character.headHitBox.pos.y),this.state=this.states.deadA):this.character.bodyHitBox.hit&&
(this.blood=ig.game.spawnEntity(EntityBlood,this.character.bodyHitBox.pos.x,this.character.bodyHitBox.pos.y),this.state=this.states.deadB),this.dead=!0,this.character.headHitBox.kill(),this.character.bodyHitBox.kill()
},defineWalkFrames:function(){
for(index=0;
6>index;
index++)this.walkFrames[index]={
sx:107*index,sy:0,swidth:107,sheight:151
}
},defineRunFrames:function(){
for(index=0;
6>index;
index++)this.runFrames[index]={
sx:107*index,sy:151,swidth:107,sheight:151
}
},defineRunFearFrames:function(){
for(index=
0;
6>index;
index++)this.runFearFrames[index]={
sx:107*index,sy:302,swidth:107,sheight:150
}
},defineDeathAFrames:function(){
for(index=0;
10>index;
index++)this.deathAFrames[index]={
sx:189*index,sy:0,swidth:189,sheight:148
}
},defineDeathBFrames:function(){
for(index=0;
15>index;
index++)this.deathBFrames[index]={
sx:189*index,sy:148,swidth:189,sheight:148
}
}
})
});
ig.baked=!0;

ig.module("game.entities.select.briefing-control").requires("game.entities.game.characters.enemy").defines(function(){
EntityBriefingControl=EntityScreen.extend({
zIndex:14,level:0,init:function(b,c,d){
this.parent(b,c,d);
if(!ig.global.wm){
ig.game.targetNamesIndex=Math.floor(Math.random()*_STRINGS.TargetNames.length);
switch(this.level){
case 1:this.targetColor={
r:0,g:125,b:125,a:255
};
break;
case 2:this.targetColor={
r:255,g:0,b:0,a:255
};
break;
case 3:this.targetColor={
r:125,g:0,b:125,a:255
};
break;
case 4:this.targetColor=
{
r:125,g:125,b:0,a:255
};
break;
case 5:this.targetColor={
r:175,g:0,b:0,a:255
}
}ig.game.spawnEntity(EntityEnemy,50,120,{
characterState:-1,targetColor:this.targetColor
})
}
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-start-mission").requires("game.entities.commons.button").defines(function(){
EntityButtonStartMission=EntityButton.extend({
size:{
x:189,y:102
},levels:{
level1:1,level2:2,level3:3,level4:4,level5:5
},level:0,name:"startMissionButton",init:function(b,c,d){
this.parent(b,c,d)
},update:function(){
this.parent()
},redirect:function(){
switch(this.level){
case this.levels.level1:ig.game.director.jumpTo(LevelStage1);
break;
case this.levels.level2:ig.game.director.jumpTo(LevelStage2);

break;
case this.levels.level3:ig.game.director.jumpTo(LevelStage3);
break;
case this.levels.level4:ig.game.director.jumpTo(LevelStage4);
break;
case this.levels.level5:ig.game.director.jumpTo(LevelStage5)
}
},draw:function(){
this.parent();
ig.system.context.drawImage(this.image.data,270,1835,189,102,this.pos.x,this.pos.y,this.size.x,this.size.y)
}
})
});
ig.baked=!0;

ig.module("game.levels.briefing-mobile-stage-1").requires("impact.image","game.entities.select.briefing-text","game.entities.select.briefing-title","game.entities.select.briefing-box","game.entities.select.briefing-control","game.entities.buttons.button-start-mission").defines(function(){
LevelBriefingMobileStage1={
entities:[{
type:"EntityBriefingText",x:24,y:388,settings:{
fontType:3,textID:4,mission:1
}
},{
type:"EntityBriefingText",x:24,y:40,settings:{
fontType:2,textID:0,mission:1
}
},{
type:"EntityBriefingTitle",
x:188,y:40
},{
type:"EntityBriefingText",x:24,y:312,settings:{
fontType:1,textID:1,mission:1
}
},{
type:"EntityBriefingText",x:24,y:336,settings:{
fontType:3,textID:2,mission:1
}
},{
type:"EntityBriefingBox",x:12,y:104
},{
type:"EntityBriefingText",x:24,y:424,settings:{
fontType:1,textID:5,mission:1
}
},{
type:"EntityBriefingText",x:24,y:368,settings:{
fontType:1,textID:3,mission:1
}
},{
type:"EntityBriefingText",x:24,y:480,settings:{
fontType:1,textID:7,mission:1
}
},{
type:"EntityBriefingText",x:24,y:452,settings:{
fontType:1,
textID:6,mission:1
}
},{
type:"EntityBriefingControl",x:0,y:0,settings:{
level:1
}
},{
type:"EntityButtonStartMission",x:144,y:508,settings:{
level:1
}
}],layer:[{
name:"bg",width:15,height:20,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/bg/briefing_mobile.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:32,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15],[16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],[31,32,33,34,35,36,37,38,39,40,41,42,43,44,45],[46,47,48,49,50,51,52,53,54,
55,56,57,58,59,60],[61,62,63,64,65,66,67,68,69,70,71,72,73,74,75],[76,77,78,79,80,81,82,83,84,85,86,87,88,89,90],[91,92,93,94,95,96,97,98,99,100,101,102,103,104,105],[106,107,108,109,110,111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135],[136,137,138,139,140,141,142,143,144,145,146,147,148,149,150],[151,152,153,154,155,156,157,158,159,160,161,162,163,164,165],[166,167,168,169,170,171,172,173,174,175,176,177,178,179,180],[181,182,183,184,185,186,
187,188,189,190,191,192,193,194,195],[196,197,198,199,200,201,202,203,204,205,206,207,208,209,210],[211,212,213,214,215,216,217,218,219,220,221,222,223,224,225],[226,227,228,229,230,231,232,233,234,235,236,237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255],[256,257,258,259,260,261,262,263,264,265,266,267,268,269,270],[271,272,273,274,275,276,277,278,279,280,281,282,283,284,285],[286,287,288,289,290,291,292,293,294,295,296,297,298,299,300]]
}]
};
LevelBriefingMobileStage1Resources=
[new ig.Image("media/graphics/sprites/bg/briefing_mobile.jpg")]
});
ig.baked=!0;

ig.module("game.levels.briefing-mobile-stage-2").requires("impact.image","game.entities.select.briefing-text","game.entities.select.briefing-title","game.entities.select.briefing-box","game.entities.select.briefing-control","game.entities.buttons.button-start-mission").defines(function(){
LevelBriefingMobileStage2={
entities:[{
type:"EntityBriefingText",x:24,y:40,settings:{
fontType:2,textID:0,mission:2
}
},{
type:"EntityBriefingText",x:24,y:388,settings:{
fontType:3,textID:4,mission:2
}
},{
type:"EntityBriefingTitle",
x:188,y:40
},{
type:"EntityBriefingText",x:24,y:312,settings:{
fontType:1,textID:1,mission:2
}
},{
type:"EntityBriefingText",x:24,y:336,settings:{
fontType:3,textID:2,mission:2
}
},{
type:"EntityBriefingText",x:24,y:424,settings:{
fontType:1,textID:5,mission:2
}
},{
type:"EntityBriefingBox",x:12,y:104
},{
type:"EntityBriefingText",x:24,y:368,settings:{
fontType:1,textID:3,mission:2
}
},{
type:"EntityBriefingText",x:24,y:480,settings:{
fontType:1,textID:7,mission:2
}
},{
type:"EntityBriefingText",x:24,y:452,settings:{
fontType:1,
textID:6,mission:2
}
},{
type:"EntityBriefingControl",x:0,y:0,settings:{
level:2
}
},{
type:"EntityButtonStartMission",x:144,y:508,settings:{
level:2
}
}],layer:[{
name:"bg",width:15,height:20,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/bg/briefing_mobile.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:32,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15],[16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],[31,32,33,34,35,36,37,38,39,40,41,42,43,44,45],[46,47,48,49,50,51,52,53,54,
55,56,57,58,59,60],[61,62,63,64,65,66,67,68,69,70,71,72,73,74,75],[76,77,78,79,80,81,82,83,84,85,86,87,88,89,90],[91,92,93,94,95,96,97,98,99,100,101,102,103,104,105],[106,107,108,109,110,111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135],[136,137,138,139,140,141,142,143,144,145,146,147,148,149,150],[151,152,153,154,155,156,157,158,159,160,161,162,163,164,165],[166,167,168,169,170,171,172,173,174,175,176,177,178,179,180],[181,182,183,184,185,186,
187,188,189,190,191,192,193,194,195],[196,197,198,199,200,201,202,203,204,205,206,207,208,209,210],[211,212,213,214,215,216,217,218,219,220,221,222,223,224,225],[226,227,228,229,230,231,232,233,234,235,236,237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255],[256,257,258,259,260,261,262,263,264,265,266,267,268,269,270],[271,272,273,274,275,276,277,278,279,280,281,282,283,284,285],[286,287,288,289,290,291,292,293,294,295,296,297,298,299,300]]
}]
};
LevelBriefingMobileStage2Resources=
[new ig.Image("media/graphics/sprites/bg/briefing_mobile.jpg")]
});
ig.baked=!0;

ig.module("game.levels.briefing-mobile-stage-3").requires("impact.image","game.entities.select.briefing-text","game.entities.select.briefing-title","game.entities.select.briefing-box","game.entities.select.briefing-control","game.entities.buttons.button-start-mission").defines(function(){
LevelBriefingMobileStage3={
entities:[{
type:"EntityBriefingText",x:24,y:40,settings:{
fontType:2,textID:0,mission:3
}
},{
type:"EntityBriefingText",x:24,y:388,settings:{
fontType:3,textID:4,mission:3
}
},{
type:"EntityBriefingTitle",
x:188,y:40
},{
type:"EntityBriefingText",x:24,y:312,settings:{
fontType:1,textID:1,mission:3
}
},{
type:"EntityBriefingText",x:24,y:336,settings:{
fontType:3,textID:2,mission:3
}
},{
type:"EntityBriefingText",x:24,y:424,settings:{
fontType:1,textID:5,mission:3
}
},{
type:"EntityBriefingBox",x:12,y:104
},{
type:"EntityBriefingText",x:24,y:368,settings:{
fontType:1,textID:3,mission:3
}
},{
type:"EntityBriefingText",x:24,y:480,settings:{
fontType:1,textID:7,mission:3
}
},{
type:"EntityBriefingText",x:24,y:452,settings:{
fontType:1,
textID:6,mission:3
}
},{
type:"EntityBriefingControl",x:0,y:0,settings:{
level:3
}
},{
type:"EntityButtonStartMission",x:144,y:508,settings:{
level:3
}
}],layer:[{
name:"bg",width:15,height:20,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/bg/briefing_mobile.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:32,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15],[16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],[31,32,33,34,35,36,37,38,39,40,41,42,43,44,45],[46,47,48,49,50,51,52,53,54,
55,56,57,58,59,60],[61,62,63,64,65,66,67,68,69,70,71,72,73,74,75],[76,77,78,79,80,81,82,83,84,85,86,87,88,89,90],[91,92,93,94,95,96,97,98,99,100,101,102,103,104,105],[106,107,108,109,110,111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135],[136,137,138,139,140,141,142,143,144,145,146,147,148,149,150],[151,152,153,154,155,156,157,158,159,160,161,162,163,164,165],[166,167,168,169,170,171,172,173,174,175,176,177,178,179,180],[181,182,183,184,185,186,
187,188,189,190,191,192,193,194,195],[196,197,198,199,200,201,202,203,204,205,206,207,208,209,210],[211,212,213,214,215,216,217,218,219,220,221,222,223,224,225],[226,227,228,229,230,231,232,233,234,235,236,237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255],[256,257,258,259,260,261,262,263,264,265,266,267,268,269,270],[271,272,273,274,275,276,277,278,279,280,281,282,283,284,285],[286,287,288,289,290,291,292,293,294,295,296,297,298,299,300]]
}]
};
LevelBriefingMobileStage3Resources=
[new ig.Image("media/graphics/sprites/bg/briefing_mobile.jpg")]
});
ig.baked=!0;

ig.module("game.levels.briefing-mobile-stage-4").requires("impact.image","game.entities.select.briefing-text","game.entities.select.briefing-title","game.entities.select.briefing-box","game.entities.select.briefing-control","game.entities.buttons.button-start-mission").defines(function(){
LevelBriefingMobileStage4={
entities:[{
type:"EntityBriefingText",x:24,y:40,settings:{
fontType:2,textID:0,mission:4
}
},{
type:"EntityBriefingText",x:24,y:388,settings:{
fontType:3,textID:4,mission:4
}
},{
type:"EntityBriefingTitle",
x:188,y:40
},{
type:"EntityBriefingText",x:24,y:312,settings:{
fontType:1,textID:1,mission:4
}
},{
type:"EntityBriefingText",x:24,y:336,settings:{
fontType:3,textID:2,mission:4
}
},{
type:"EntityBriefingText",x:24,y:424,settings:{
fontType:1,textID:5,mission:4
}
},{
type:"EntityBriefingBox",x:12,y:104
},{
type:"EntityBriefingText",x:24,y:368,settings:{
fontType:1,textID:3,mission:4
}
},{
type:"EntityBriefingText",x:24,y:480,settings:{
fontType:1,textID:7,mission:4
}
},{
type:"EntityBriefingText",x:24,y:452,settings:{
fontType:1,
textID:6,mission:4
}
},{
type:"EntityBriefingControl",x:0,y:0,settings:{
level:4
}
},{
type:"EntityButtonStartMission",x:144,y:508,settings:{
level:4
}
}],layer:[{
name:"bg",width:15,height:20,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/bg/briefing_mobile.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:32,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15],[16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],[31,32,33,34,35,36,37,38,39,40,41,42,43,44,45],[46,47,48,49,50,51,52,53,54,
55,56,57,58,59,60],[61,62,63,64,65,66,67,68,69,70,71,72,73,74,75],[76,77,78,79,80,81,82,83,84,85,86,87,88,89,90],[91,92,93,94,95,96,97,98,99,100,101,102,103,104,105],[106,107,108,109,110,111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135],[136,137,138,139,140,141,142,143,144,145,146,147,148,149,150],[151,152,153,154,155,156,157,158,159,160,161,162,163,164,165],[166,167,168,169,170,171,172,173,174,175,176,177,178,179,180],[181,182,183,184,185,186,
187,188,189,190,191,192,193,194,195],[196,197,198,199,200,201,202,203,204,205,206,207,208,209,210],[211,212,213,214,215,216,217,218,219,220,221,222,223,224,225],[226,227,228,229,230,231,232,233,234,235,236,237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255],[256,257,258,259,260,261,262,263,264,265,266,267,268,269,270],[271,272,273,274,275,276,277,278,279,280,281,282,283,284,285],[286,287,288,289,290,291,292,293,294,295,296,297,298,299,300]]
}]
};
LevelBriefingMobileStage4Resources=
[new ig.Image("media/graphics/sprites/bg/briefing_mobile.jpg")]
});
ig.baked=!0;

ig.module("game.levels.briefing-mobile-stage-5").requires("impact.image","game.entities.select.briefing-text","game.entities.select.briefing-title","game.entities.select.briefing-box","game.entities.select.briefing-control","game.entities.buttons.button-start-mission").defines(function(){
LevelBriefingMobileStage5={
entities:[{
type:"EntityBriefingText",x:24,y:40,settings:{
fontType:2,textID:0,mission:5
}
},{
type:"EntityBriefingText",x:24,y:388,settings:{
fontType:3,textID:4,mission:5
}
},{
type:"EntityBriefingTitle",
x:188,y:40
},{
type:"EntityBriefingText",x:24,y:312,settings:{
fontType:1,textID:1,mission:5
}
},{
type:"EntityBriefingText",x:24,y:336,settings:{
fontType:3,textID:2,mission:5
}
},{
type:"EntityBriefingText",x:24,y:424,settings:{
fontType:1,textID:5,mission:5
}
},{
type:"EntityBriefingBox",x:12,y:104
},{
type:"EntityBriefingText",x:24,y:368,settings:{
fontType:1,textID:3,mission:5
}
},{
type:"EntityBriefingText",x:24,y:480,settings:{
fontType:1,textID:7,mission:5
}
},{
type:"EntityBriefingText",x:24,y:452,settings:{
fontType:1,
textID:6,mission:5
}
},{
type:"EntityBriefingControl",x:0,y:0,settings:{
level:5
}
},{
type:"EntityButtonStartMission",x:144,y:508,settings:{
level:5
}
}],layer:[{
name:"bg",width:15,height:20,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/bg/briefing_mobile.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:32,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15],[16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],[31,32,33,34,35,36,37,38,39,40,41,42,43,44,45],[46,47,48,49,50,51,52,53,54,
55,56,57,58,59,60],[61,62,63,64,65,66,67,68,69,70,71,72,73,74,75],[76,77,78,79,80,81,82,83,84,85,86,87,88,89,90],[91,92,93,94,95,96,97,98,99,100,101,102,103,104,105],[106,107,108,109,110,111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135],[136,137,138,139,140,141,142,143,144,145,146,147,148,149,150],[151,152,153,154,155,156,157,158,159,160,161,162,163,164,165],[166,167,168,169,170,171,172,173,174,175,176,177,178,179,180],[181,182,183,184,185,186,
187,188,189,190,191,192,193,194,195],[196,197,198,199,200,201,202,203,204,205,206,207,208,209,210],[211,212,213,214,215,216,217,218,219,220,221,222,223,224,225],[226,227,228,229,230,231,232,233,234,235,236,237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255],[256,257,258,259,260,261,262,263,264,265,266,267,268,269,270],[271,272,273,274,275,276,277,278,279,280,281,282,283,284,285],[286,287,288,289,290,291,292,293,294,295,296,297,298,299,300]]
}]
};
LevelBriefingMobileStage5Resources=
[new ig.Image("media/graphics/sprites/bg/briefing_mobile.jpg")]
});
ig.baked=!0;

ig.module("game.levels.briefing-desktop-stage-1").requires("impact.image","game.entities.select.briefing-box","game.entities.select.briefing-text","game.entities.select.briefing-title","game.entities.select.briefing-control","game.entities.buttons.button-start-mission").defines(function(){
LevelBriefingDesktopStage1={
entities:[{
type:"EntityBriefingBox",x:20,y:108
},{
type:"EntityBriefingText",x:300,y:268,settings:{
fontType:3,textID:4,mission:1
}
},{
type:"EntityBriefingTitle",x:348,y:36
},{
type:"EntityBriefingText",
x:296,y:144,settings:{
fontType:3,mission:1,textID:2
}
},{
type:"EntityBriefingText",x:296,y:120,settings:{
fontType:1,textID:1,mission:1
}
},{
type:"EntityBriefingText",x:48,y:376,settings:{
fontType:1,textID:5,mission:1
}
},{
type:"EntityBriefingText",x:300,y:244,settings:{
fontType:1,textID:3,mission:1
}
},{
type:"EntityBriefingText",x:28,y:36,settings:{
fontType:2,mission:1,textID:0
}
},{
type:"EntityBriefingText",x:48,y:404,settings:{
fontType:1,textID:6,mission:1
}
},{
type:"EntityBriefingText",x:48,y:428,settings:{
textID:7,
fontType:1,mission:1
}
},{
type:"EntityBriefingText",x:48,y:452,settings:{
textID:8,fontType:1,mission:1
}
},{
type:"EntityBriefingControl",x:0,y:0,settings:{
level:1
}
},{
type:"EntityButtonStartMission",x:428,y:360,settings:{
level:1
}
}],layer:[{
name:"bg",width:20,height:15,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/bg/briefing_desktop.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:32,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20],[21,22,23,24,25,26,27,28,
29,30,31,32,33,34,35,36,37,38,39,40],[41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60],[61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80],[81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100],[101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140],[141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160],[161,162,163,164,165,166,167,168,
169,170,171,172,173,174,175,176,177,178,179,180],[181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200],[201,202,203,204,205,206,207,208,209,210,211,212,213,214,215,216,217,218,219,220],[221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260],[261,262,263,264,265,266,267,268,269,270,271,272,273,274,275,276,277,278,279,280],[281,282,283,284,285,286,287,288,289,290,291,
292,293,294,295,296,297,298,299,300]]
}]
};
LevelBriefingDesktopStage1Resources=[new ig.Image("media/graphics/sprites/bg/briefing_desktop.jpg")]
});
ig.baked=!0;

ig.module("game.levels.briefing-desktop-stage-2").requires("impact.image","game.entities.select.briefing-text","game.entities.select.briefing-title","game.entities.select.briefing-box","game.entities.select.briefing-control","game.entities.buttons.button-start-mission").defines(function(){
LevelBriefingDesktopStage2={
entities:[{
type:"EntityBriefingText",x:48,y:376,settings:{
fontType:1,textID:5,mission:2
}
},{
type:"EntityBriefingText",x:300,y:244,settings:{
fontType:1,textID:3,mission:2
}
},{
type:"EntityBriefingTitle",
x:348,y:36
},{
type:"EntityBriefingText",x:296,y:144,settings:{
fontType:3,mission:2,textID:2
}
},{
type:"EntityBriefingText",x:296,y:120,settings:{
fontType:1,textID:1,mission:2
}
},{
type:"EntityBriefingBox",x:20,y:108
},{
type:"EntityBriefingText",x:300,y:268,settings:{
fontType:3,textID:4,mission:2
}
},{
type:"EntityBriefingText",x:28,y:36,settings:{
fontType:2,mission:2,textID:0
}
},{
type:"EntityBriefingText",x:48,y:404,settings:{
fontType:1,textID:6,mission:2
}
},{
type:"EntityBriefingText",x:48,y:428,settings:{
textID:7,
fontType:1,mission:2
}
},{
type:"EntityBriefingText",x:48,y:452,settings:{
fontType:1,mission:2,textID:8
}
},{
type:"EntityBriefingControl",x:0,y:0,settings:{
level:2
}
},{
type:"EntityButtonStartMission",x:428,y:360,settings:{
level:2
}
}],layer:[{
name:"bg",width:20,height:15,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/bg/briefing_desktop.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:32,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20],[21,22,23,24,25,26,27,28,
29,30,31,32,33,34,35,36,37,38,39,40],[41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60],[61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80],[81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100],[101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140],[141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160],[161,162,163,164,165,166,167,168,
169,170,171,172,173,174,175,176,177,178,179,180],[181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200],[201,202,203,204,205,206,207,208,209,210,211,212,213,214,215,216,217,218,219,220],[221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260],[261,262,263,264,265,266,267,268,269,270,271,272,273,274,275,276,277,278,279,280],[281,282,283,284,285,286,287,288,289,290,291,
292,293,294,295,296,297,298,299,300]]
}]
};
LevelBriefingDesktopStage2Resources=[new ig.Image("media/graphics/sprites/bg/briefing_desktop.jpg")]
});
ig.baked=!0;

ig.module("game.levels.briefing-desktop-stage-3").requires("impact.image","game.entities.select.briefing-text","game.entities.select.briefing-title","game.entities.select.briefing-box","game.entities.select.briefing-control","game.entities.buttons.button-start-mission").defines(function(){
LevelBriefingDesktopStage3={
entities:[{
type:"EntityBriefingText",x:48,y:376,settings:{
fontType:1,textID:5,mission:3
}
},{
type:"EntityBriefingText",x:300,y:244,settings:{
fontType:1,textID:3,mission:3
}
},{
type:"EntityBriefingTitle",
x:348,y:36
},{
type:"EntityBriefingText",x:296,y:144,settings:{
fontType:3,mission:3,textID:2
}
},{
type:"EntityBriefingText",x:296,y:120,settings:{
fontType:1,textID:1,mission:3
}
},{
type:"EntityBriefingBox",x:20,y:108
},{
type:"EntityBriefingText",x:300,y:268,settings:{
fontType:3,textID:4,mission:3
}
},{
type:"EntityBriefingText",x:28,y:36,settings:{
fontType:2,mission:3,textID:0
}
},{
type:"EntityBriefingText",x:48,y:404,settings:{
fontType:1,textID:6,mission:3
}
},{
type:"EntityBriefingText",x:48,y:428,settings:{
textID:7,
fontType:1,mission:3
}
},{
type:"EntityBriefingText",x:48,y:452,settings:{
fontType:1,mission:3,textID:8
}
},{
type:"EntityBriefingControl",x:0,y:0,settings:{
level:3
}
},{
type:"EntityButtonStartMission",x:428,y:360,settings:{
level:3
}
}],layer:[{
name:"bg",width:20,height:15,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/bg/briefing_desktop.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:32,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20],[21,22,23,24,25,26,27,28,
29,30,31,32,33,34,35,36,37,38,39,40],[41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60],[61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80],[81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100],[101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140],[141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160],[161,162,163,164,165,166,167,168,
169,170,171,172,173,174,175,176,177,178,179,180],[181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200],[201,202,203,204,205,206,207,208,209,210,211,212,213,214,215,216,217,218,219,220],[221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260],[261,262,263,264,265,266,267,268,269,270,271,272,273,274,275,276,277,278,279,280],[281,282,283,284,285,286,287,288,289,290,291,
292,293,294,295,296,297,298,299,300]]
}]
};
LevelBriefingDesktopStage3Resources=[new ig.Image("media/graphics/sprites/bg/briefing_desktop.jpg")]
});
ig.baked=!0;

ig.module("game.levels.briefing-desktop-stage-4").requires("impact.image","game.entities.select.briefing-text","game.entities.select.briefing-title","game.entities.select.briefing-box","game.entities.select.briefing-control","game.entities.buttons.button-start-mission").defines(function(){
LevelBriefingDesktopStage4={
entities:[{
type:"EntityBriefingText",x:48,y:376,settings:{
fontType:1,textID:5,mission:4
}
},{
type:"EntityBriefingText",x:300,y:244,settings:{
fontType:1,textID:3,mission:4
}
},{
type:"EntityBriefingTitle",
x:348,y:36
},{
type:"EntityBriefingText",x:296,y:144,settings:{
fontType:3,mission:4,textID:2
}
},{
type:"EntityBriefingText",x:296,y:120,settings:{
fontType:1,textID:1,mission:4
}
},{
type:"EntityBriefingBox",x:20,y:108
},{
type:"EntityBriefingText",x:300,y:268,settings:{
fontType:3,textID:4,mission:4
}
},{
type:"EntityBriefingText",x:28,y:36,settings:{
fontType:2,mission:4,textID:0
}
},{
type:"EntityBriefingText",x:48,y:404,settings:{
fontType:1,textID:6,mission:4
}
},{
type:"EntityBriefingText",x:48,y:428,settings:{
textID:7,
fontType:1,mission:4
}
},{
type:"EntityBriefingControl",x:0,y:0,settings:{
level:4
}
},{
type:"EntityButtonStartMission",x:428,y:360,settings:{
level:4
}
}],layer:[{
name:"bg",width:20,height:15,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/bg/briefing_desktop.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:32,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20],[21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40],[41,42,43,44,45,46,47,48,49,50,51,52,53,54,
55,56,57,58,59,60],[61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80],[81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100],[101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140],[141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160],[161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180],[181,182,183,184,185,186,187,
188,189,190,191,192,193,194,195,196,197,198,199,200],[201,202,203,204,205,206,207,208,209,210,211,212,213,214,215,216,217,218,219,220],[221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260],[261,262,263,264,265,266,267,268,269,270,271,272,273,274,275,276,277,278,279,280],[281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300]]
}]
};
LevelBriefingDesktopStage4Resources=
[new ig.Image("media/graphics/sprites/bg/briefing_desktop.jpg")]
});
ig.baked=!0;

ig.module("game.levels.briefing-desktop-stage-5").requires("impact.image","game.entities.select.briefing-box","game.entities.select.briefing-text","game.entities.select.briefing-title","game.entities.select.briefing-control","game.entities.buttons.button-start-mission").defines(function(){
LevelBriefingDesktopStage5={
entities:[{
type:"EntityBriefingBox",x:20,y:108
},{
type:"EntityBriefingText",x:48,y:376,settings:{
fontType:1,textID:5,mission:5
}
},{
type:"EntityBriefingTitle",x:348,y:36
},{
type:"EntityBriefingText",
x:296,y:144,settings:{
fontType:3,mission:5,textID:2
}
},{
type:"EntityBriefingText",x:296,y:120,settings:{
fontType:1,textID:1,mission:5
}
},{
type:"EntityBriefingText",x:300,y:244,settings:{
fontType:1,textID:3,mission:5
}
},{
type:"EntityBriefingText",x:300,y:268,settings:{
fontType:3,textID:4,mission:5
}
},{
type:"EntityBriefingText",x:28,y:36,settings:{
fontType:2,mission:5,textID:0
}
},{
type:"EntityBriefingText",x:48,y:404,settings:{
fontType:1,textID:6,mission:5
}
},{
type:"EntityBriefingText",x:48,y:428,settings:{
textID:7,
fontType:1,mission:5
}
},{
type:"EntityBriefingControl",x:0,y:0,settings:{
level:5
}
},{
type:"EntityButtonStartMission",x:428,y:360,settings:{
level:5
}
}],layer:[{
name:"bg",width:20,height:15,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/bg/briefing_desktop.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:32,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20],[21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40],[41,42,43,44,45,46,47,48,49,50,51,52,53,54,
55,56,57,58,59,60],[61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80],[81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100],[101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140],[141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160],[161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180],[181,182,183,184,185,186,187,
188,189,190,191,192,193,194,195,196,197,198,199,200],[201,202,203,204,205,206,207,208,209,210,211,212,213,214,215,216,217,218,219,220],[221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260],[261,262,263,264,265,266,267,268,269,270,271,272,273,274,275,276,277,278,279,280],[281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300]]
}]
};
LevelBriefingDesktopStage5Resources=
[new ig.Image("media/graphics/sprites/bg/briefing_desktop.jpg")]
});
ig.baked=!0;

ig.module("game.entities.game.characters.character-generator").requires("game.entities.commons.in-game","game.entities.game.characters.enemy").defines(function(){
EntityCharacterGenerator=EntityInGame.extend({
size:{
x:88,y:144
},characters:[],spawnTimer:null,spawnTime:1,maxCharacters:5,stage:null,charID:0,missionTarget:-1,missionTargetState:0,targetColor:null,spawnPoint:1,defaultWalkSpeed:65,defaultRunSpeed:120,defaultRunFearSpeed:130,walkVariance:11,runVariance:11,runFearVariance:16,windowPosTaken:{
one:!1,
two:!1
},stage1SpawnPos:{
y2:85
},stage2SpawnPos:{
window1X:130,window2X:400,window1Y:-95,window2Y:-200
},stage3SpawnPos:{
window1X:130,window1Y:-85
},stage4SpawnPos:{
y1:-85
},stage5SpawnPos:{
y1:0,y2:20,y3:180
},init:function(b,c,d){
this.parent(b,c,d);
d.stage&&(this.stage=d.stage);
this.defineSpawnPosition();
this.targetColor=d.targetColor?d.targetColor:{
r:0,g:125,b:125,a:255
};
d.numberOfEnemies&&(this.maxCharacters=d.numberOfEnemies);
d.missionTargetState&&(this.missionTargetState=d.missionTargetState);
0>this.missionTarget&&
(this.missionTarget=Math.floor(Math.random()*this.maxCharacters));
null==this.spawnTimer&&(this.spawnTimer=new ig.Timer)
},update:function(){
this.parent();
if(this.characters.length<this.maxCharacters){
if(this.spawnTimer&&this.spawnTimer.delta()>this.spawnTime){
this.spawnPoint=Math.floor(Math.random()*this.stage.numberOfSpawnPoints)+1;
this.randomizeMovementSpeed();
if(this.missionTarget==this.charID)var b={
stage:this.stage,state:this.missionTargetState,indexID:this.charID,theTarget:!0,targetColor:this.targetColor,
walkSpeed:this.defaultWalkSpeed,runSpeed:this.defaultRunSpeed,runFearSpeed:this.defaultRunFearSpeed
};
else b=Math.floor(3*Math.random()),b={
stage:this.stage,state:b,indexID:this.charID,theTarget:!1,walkSpeed:this.defaultWalkSpeed,runSpeed:this.defaultRunSpeed,runFearSpeed:this.defaultRunFearSpeed
};
switch(this.stage.level){
case 1:this.stage1SpawnDefinitions(b);
break;
case 2:this.stage2SpawnDefinitions(b);
break;
case 3:this.stage3SpawnDefinitions(b);
break;
case 4:this.stage4SpawnDefinitions(b);
break;
case 5:this.stage5SpawnDefinitions(b)
}this.sortCharactersByZIndex();

this.charID++;
this.spawnTimer.reset()
}
}else this.spawnTimer=null
},getTargetID:function(){
return this.missionTarget
},increaseSpeed:function(b){
for(index=0;
index<this.characters.length;
index++)this.characters[index].vel.x/=b/2,0==index&&console.log(this.characters[index].vel.x)
},repositionSelf:function(b,c){
this.pos.x*=b;
this.pos.y*=c
},repositionCharacters:function(b,c){
this.repositionSelf(b,c);
this.rescaleSpawnPosition(b,c);
for(index=0;
index<this.characters.length;
index++)this.characters[index].reposition(b,
c)
},changeCharactersPositionX:function(b){
this.pos.x+=b;
for(index=0;
index<this.characters.length;
index++)this.characters[index].pos.x+=b,this.characters[index].blood&&(this.characters[index].blood.pos.x+=b)
},changeCharactersPositionY:function(b){
this.pos.y+=b;
for(index=0;
index<this.characters.length;
index++)this.characters[index].pos.y+=b,this.characters[index].blood&&(this.characters[index].blood.pos.y+=b)
},drawCharacters:function(b,c){
for(index=0;
index<this.characters.length;
index++)if(this.characters[index].windowChar)switch(this.stage.level){
case 2:this.characters[index].resize(0.6*
b,0.6*c);
this.characters[index].drawCharacter();
break;
case 3:this.characters[index].resize(0.8*b,0.8*c),this.characters[index].drawCharacter()
}else this.characters[index].resize(b,c),this.characters[index].drawCharacter()
},drawCharactersBeforeFG:function(b,c,d){
switch(this.stage.level){
case 1:for(index=0;
index<this.characters.length;
index++)this.characters[index].windowChar&&!this.characters[index].behindWall?(this.characters[index].resize(b,c),this.characters[index].drawCharacter()):this.characters[index].windowChar||
(this.characters[index].resize(b,c),this.characters[index].drawCharacter());
break;
case 2:for(index=0;
index<this.characters.length;
index++)this.characters[index].windowChar&&!this.characters[index].behindWall?(this.characters[index].resize(0.6*b,0.6*c),this.characters[index].drawCharacter()):this.characters[index].windowChar||(this.characters[index].resize(b,c),this.characters[index].drawCharacter());
break;
case 3:for(index=0;
index<this.characters.length;
index++)this.characters[index].windowChar&&!this.characters[index].behindWall?
(this.characters[index].resize(0.8*b,0.8*c),this.characters[index].drawCharacter()):this.characters[index].windowChar||(this.characters[index].resize(b,c),this.characters[index].drawCharacter());
break;
case 4:for(index=0;
index<this.characters.length;
index++)this.characters[index].pos.y<d&&(this.characters[index].resize(b,c),this.characters[index].drawCharacter())
}
},drawCharactersAfterFG:function(b,c,d){
switch(this.stage.level){
case 1:for(index=0;
index<this.characters.length;
index++)this.characters[index].windowChar&&
this.characters[index].behindWall&&(this.characters[index].resize(b,c),this.characters[index].drawCharacter());
break;
case 2:for(index=0;
index<this.characters.length;
index++)this.characters[index].windowChar&&this.characters[index].behindWall&&(this.characters[index].resize(0.6*b,0.6*c),this.characters[index].drawCharacter());
break;
case 3:for(index=0;
index<this.characters.length;
index++)this.characters[index].windowChar&&this.characters[index].behindWall&&(this.characters[index].resize(0.8*b,0.8*c),
this.characters[index].drawCharacter());
break;
case 4:for(index=0;
index<this.characters.length;
index++)this.characters[index].pos.y>=d&&(this.characters[index].resize(b,c),this.characters[index].drawCharacter())
}
},sortCharactersByZIndex:function(){
this.characters.sort(ig.Game.SORT.Z_INDEX);
for(index=0;
index<this.characters.length;
index++)this.characters[index].theTarget&&(this.missionTarget=index)
},getNumberOfCharactersDead:function(){
var b=0;
for(index=0;
index<this.characters.length;
index++)this.characters[index].dead&&
b++;
return b
},getDeadCharacters:function(){
var b=[];
for(index=0;
index<this.characters.length;
index++)this.characters[index].dead&&b.push(this.characters[index]);
return b
},rescaleSpeed:function(b){
this.defaultWalkSpeed*=b;
this.defaultRunSpeed*=b;
this.defaultRunFearSpeed*=b
},stage1SpawnDefinitions:function(b){
this.spawnTime=0.6*Math.random()+0.25;
var c=Math.floor(2*Math.random()),d=this.pos.x;
0==c&&(d=ig.system.width);
(1==this.spawnPoint||2==this.spawnPoint)&&this.characters.push(ig.game.spawnEntity(EntityEnemy,
d,this.pos.y,b))
},stage2SpawnDefinitions:function(b){
this.spawnTime=0.6*Math.random()+0.25;
var c=Math.floor(2*Math.random()),d=this.pos.x;
0==c&&(d=ig.system.width);
!this.windowPosTaken.one||!this.windowPosTaken.two?this.missionTarget==this.charID&&1<Math.floor(3*Math.random())&&(this.spawnPoint=3):3==this.spawnPoint&&(this.spawnPoint=Math.floor(2*Math.random())+1);
1==this.spawnPoint?this.characters.push(ig.game.spawnEntity(EntityEnemy,d,this.pos.y,b)):2==this.spawnPoint?this.characters.push(ig.game.spawnEntity(EntityEnemy,
d,this.pos.y,b)):3==this.spawnPoint&&(this.pos.x=0,b.state=6,b.windowChar=!0,this.windowPosTaken.one?this.windowPosTaken.two||(this.characters.push(ig.game.spawnEntity(EntityEnemy,this.stage.currentPosition.x+this.stage.aiLimit.windowXRight,this.pos.y+this.stage2SpawnPos.window2Y,b)),this.windowPosTaken.two=!0):(this.characters.push(ig.game.spawnEntity(EntityEnemy,this.stage.currentPosition.x+this.stage.aiLimit.windowXLeft,this.pos.y+this.stage2SpawnPos.window1Y,b)),this.windowPosTaken.one=!0))
},
stage3SpawnDefinitions:function(b){
this.spawnTime=0.6*Math.random()+0.25;
var c=Math.floor(2*Math.random()),d=this.pos.x;
0==c&&(d=this.pos.x);
this.windowPosTaken.one?this.spawnPoint=1:this.missionTarget==this.charID&&1<Math.floor(3*Math.random())&&(this.spawnPoint=2);
1==this.spawnPoint?this.characters.push(ig.game.spawnEntity(EntityEnemy,d,this.pos.y,b)):2==this.spawnPoint&&(this.pos.x=0,b.state=6,b.windowChar=!0,this.windowPosTaken.one||(this.characters.push(ig.game.spawnEntity(EntityEnemy,this.stage.currentPosition.x+
this.stage.aiLimit.windowXLeft,this.pos.y+this.stage3SpawnPos.window1Y,b)),this.windowPosTaken.one=!0))
},stage4SpawnDefinitions:function(b){
this.spawnTime=0.5*Math.random()+0.25;
var c=Math.floor(2*Math.random()),d=this.pos.x;
0==c&&(d=ig.system.width);
c=this.pos.y+Math.floor(51*Math.random());
1==this.spawnPoint?this.characters.push(ig.game.spawnEntity(EntityEnemy,d,c+20,b)):2==this.spawnPoint&&this.characters.push(ig.game.spawnEntity(EntityEnemy,d,c+this.stage4SpawnPos.y1-5,b))
},stage5SpawnDefinitions:function(b){
this.spawnTime=
0.5*Math.random()+0.25;
var c=Math.floor(3*Math.random()),d=this.pos.x;
0==c&&(d=ig.system.width);
c=this.pos.y;
1==this.spawnPoint?(b=ig.game.spawnEntity(EntityEnemy,d,c,b),b.zIndex=3,this.characters.push(b)):2==this.spawnPoint?(b=ig.game.spawnEntity(EntityEnemy,d,c+this.stage5SpawnPos.y2,b),b.zIndex=4,this.characters.push(b)):3==this.spawnPoint&&(b=ig.game.spawnEntity(EntityEnemy,d,c+this.stage5SpawnPos.y3,b),b.zIndex=6,this.characters.push(b))
},defineSpawnPosition:function(){
ig.ua.mobile?(this.stage1SpawnPos.y2=
110,this.stage2SpawnPos.window1X=100,this.stage2SpawnPos.window2X=300,this.stage2SpawnPos.window1Y=-130,this.stage2SpawnPos.window2Y=-270,this.stage3SpawnPos.window1X=130,this.stage3SpawnPos.window1Y=-115,this.stage4SpawnPos.y1=-85,this.stage5SpawnPos.y2=30,this.stage5SpawnPos.y3=250):(this.stage1SpawnPos.y2=80,this.stage2SpawnPos.window1X=130,this.stage2SpawnPos.window2X=400,this.stage2SpawnPos.window1Y=-95,this.stage2SpawnPos.window2Y=-200,this.stage3SpawnPos.window1X=130,this.stage3SpawnPos.window1Y=
-85,this.stage4SpawnPos.y1=-85,this.stage5SpawnPos.y2=20,this.stage5SpawnPos.y3=180)
},rescaleSpawnPosition:function(b,c){
this.stage1SpawnPos.y2*=c;
this.stage2SpawnPos.window1X*=b;
this.stage2SpawnPos.window2X*=b;
this.stage2SpawnPos.window1Y*=c;
this.stage2SpawnPos.window2Y*=c;
this.stage3SpawnPos.window1X*=b;
this.stage3SpawnPos.window1Y*=c;
this.stage4SpawnPos.y1*=c;
this.stage5SpawnPos.y2*=c;
this.stage5SpawnPos.y3*=c
},randomizeMovementSpeed:function(){
var b=Math.floor(Math.random()*this.walkVariance)+
this.defaultWalkSpeed,c=Math.floor(Math.random()*this.runVariance)+this.defaultRunSpeed,d=Math.floor(Math.random()*this.runFearVariance)+this.defaultRunFearSpeed;
this.defaultWalkSpeed=b;
this.defaultRunSpeed=c;
this.defaultRunFearSpeed=d
},getTargetDeathByHeadShot:function(){
var b=this.getDeadCharacters();
for(index=0;
index<b.length;
index++)if(b[index].theTarget)return b[index].diedFromHeadShot();
return!1
}
})
});
ig.baked=!0;

ig.module("game.entities.game.weapon.decal-bullet").requires("game.entities.commons.in-game").defines(function(){
EntityDecalBullet=EntityInGame.extend({
size:{
x:11,y:13
},offset:{
x:7,y:9
},animSheet:new ig.AnimationSheet("media/graphics/sprites/game/bullethole.png",23,26),animSheet:new ig.AnimationSheet("media/graphics/sprites/game/bulletspark.png",57,53),init:function(b,c,d){
this.parent(b,c,d);
this.animSheet=new ig.AnimationSheet("media/graphics/sprites/game/bullethole.png",23,26);
this.addAnim("idle",
1,[0]);
this.animSheet=new ig.AnimationSheet("media/graphics/sprites/game/bulletspark.png",57,53);
this.addAnim("shot",0.01,[0,1,2,3,4,5],!0);
this.offset.x=24;
this.offset.y=22;
this.currentAnim=this.anims.shot.rewind()
},update:function(){
this.parent();
5<=this.currentAnim.frame&&(this.offset.x=7,this.offset.y=9,this.currentAnim=this.anims.idle.rewind())
}
})
});
ig.baked=!0;

ig.module("game.entities.game.weapon.spark").requires("game.entities.commons.in-game").defines(function(){
EntitySpark=EntityInGame.extend({
size:{
x:9,y:10
},name:"spark",sparkTimer:null,sparkRemainTime:0.06,offset:{
x:24,y:22
},animSheet:new ig.AnimationSheet("media/graphics/sprites/game/bulletspark.png",57,53),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.01,[0,1,2,3,4,5],!0);
this.sparkTimer=new ig.Timer
},update:function(){
this.parent();
this.sparkTimer&&this.sparkTimer.delta()>this.sparkRemainTime&&
(this.kill(),this.sparkTimer.reset())
}
})
});
ig.baked=!0;

ig.module("game.entities.game.wall").requires("game.entities.commons.in-game","game.entities.game.weapon.decal-bullet","game.entities.game.weapon.spark").defines(function(){
EntityWall=EntityInGame.extend({
size:{
x:50,y:50
},type:ig.Entity.TYPE.A,checkAgainst:ig.Entity.TYPE.B,name:"wall",zIndex:7,hit:!1,spawnOnce:!1,bulletDecals:[],init:function(b,c,d){
this.parent(b,c,d);
d.name&&(this.name=d.name);
d.width&&(this.size.x=d.width);
d.height&&(this.size.y=d.height)
},check:function(b){
if("shot"==b.name)if(b.ignoreWalls){
if(("brickwall"==
this.name||"window"==this.name)&&!this.spawnOnce)this.bulletDecals.push(ig.game.spawnEntity(EntityDecalBullet,b.pos.x,b.pos.y)),this.spawnOnce=!0;
this.spawnOnce=b.block=!1
}else"brickwall"==this.name||"window"==this.name?(this.spawnOnce||(this.bulletDecals.push(ig.game.spawnEntity(EntityDecalBullet,b.pos.x,b.pos.y)),this.spawnOnce=!0),b.block=!0,b.kill(),this.spawnOnce=!1):"sparkable"==this.name&&(this.spawnOnce||(ig.game.spawnEntity(EntitySpark,b.pos.x,b.pos.y),this.spawnOnce=!0),b.block=!0,b.kill(),
this.spawnOnce=!1)
},setSize:function(b,c){
this.size.x=b;
this.size.y=c
},resize:function(b,c){
this.size.x*=b;
this.size.y*=c
},reposition:function(b,c){
this.pos.x*=b;
this.pos.y*=c
},changePositionX:function(b){
this.pos.x+=b;
if(this.bulletDecals&&0<this.bulletDecals.length)for(innerindex=0;
innerindex<this.bulletDecals.length;
innerindex++)this.bulletDecals[innerindex].pos.x+=b
},changePositionY:function(b){
this.pos.y+=b;
if(this.bulletDecals&&0<this.bulletDecals.length)for(innerindex=0;
innerindex<this.bulletDecals.length;
innerindex++)this.bulletDecals[innerindex].pos.y+=
b
}
})
});
ig.baked=!0;

ig.module("game.entities.game.stages.screen-stage").requires("game.entities.commons.screen","game.entities.game.characters.character-generator","game.entities.game.wall").defines(function(){
EntityScreenStage=EntityScreen.extend({
size:{
x:960,y:960
},zIndex:2,limits:{
x:0,y:0
},startPosition:{
x:0,y:0
},currentPosition:{
x:0,y:0
},level:0,characterGenerator:null,init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||(this.limits.x=this.size.x-ig.system.width,this.limits.y=this.size.y-ig.system.height,this.size.x=
ig.system.width,this.size.y=ig.system.height)
},repositionCharacters:function(b,c){
this.aiLimit.x*=b;
this.aiLimit.windowXLeft*=b;
this.aiLimit.windowXRight*=b;
this.characterGenerator.repositionCharacters(b,c);
this.characterGenerator.rescaleSpeed(b,c)
},repositionWalls:function(b,c){
if(this.walls&&0<this.walls.length)for(index=0;
index<this.walls.length;
index++)this.walls[index].reposition(b,c),this.walls[index].resize(b,c)
},setCurrentPosition:function(b,c){
var d=this.currentPosition.x+b;
if(0<d)this.currentPosition.x=
0;
else if(d<-this.limits.x)this.currentPosition.x=-this.limits.x;
else if(0>d&&d>-this.limits.x&&(this.currentPosition.x+=b,this.characterGenerator&&this.characterGenerator.changeCharactersPositionX(b),this.walls))for(index=0;
index<this.walls.length;
index++)this.walls[index].changePositionX(b);
d=this.currentPosition.y+c;
if(0<d)this.currentPosition.y=0;
else if(d<-this.limits.y)this.currentPosition.y=-this.limits.y;
else if(d>-this.limits.y&&0>d&&(this.currentPosition.y+=c,this.characterGenerator&&this.characterGenerator.changeCharactersPositionY(c),
this.walls))for(index=0;
index<this.walls.length;
index++)this.walls[index].changePositionY(c)
},getNumberOfDead:function(){
var b=this.characterGenerator.getDeadCharacters();
for(index=0;
index<b.length;
index++)if(b[index].theTarget&&b[index].dead)return b.length-1;
return b.length
},checkTargetDead:function(){
var b=this.characterGenerator.getDeadCharacters();
for(index=0;
index<b.length;
index++)if(b[index].theTarget&&b[index].dead)return!0;
return!1
},checkOtherCharactersDead:function(){
var b=this.characterGenerator.getDeadCharacters();

for(index=0;
index<b.length;
index++)if(b[index].dead)return!0;
return!1
},checkEndState:function(b){
return this.gameTimer&&this.gameTimer.delta()>this.stageTimeLimit||this.characterGenerator&&(this.checkTargetDead()||b&&0>=b.gun.numberOfBullets)?(this.endTimer=new ig.Timer,this.gameTimer.pause(),!0):!1
},checkWinState:function(b){
if(this.endTimer&&1<this.endTimer.delta()){
if(this.characterGenerator&&0<this.characterGenerator.getNumberOfCharactersDead())return this.characterGenerator.characters[this.characterGenerator.missionTarget]&&
this.characterGenerator.characters[this.characterGenerator.missionTarget].dead?this.jumpToFinishState(!0):this.jumpToFinishState(!1);
if(0>=b.numberOfBullets||this.gameTimer.delta()>this.stageTimeLimit)return this.jumpToFinishState(!1)
}
},jumpToFinishState:function(b){
return b?1:2
}
})
});
ig.baked=!0;

ig.module("game.entities.game.stages.screen-stage1").requires("game.entities.game.stages.screen-stage").defines(function(){
EntityScreenStage1=EntityScreenStage.extend({
name:"stage1",numberOfCharacters:6,aiLimit:{
x:0
},gameTimer:null,endTimer:null,zIndex:2,bgImage:new ig.Image("media/graphics/sprites/game/stage/bridge.jpg"),fgImage:new ig.Image("media/graphics/sprites/game/stage/bridge_fg.png"),targetID:-1,stageTimeLimit:16,numberOfSpawnPoints:2,init:function(b,c,d){
this.parent(b,c,d);
this.level=1;

this.stageTimeLimit=ig.game.mission.timeLimit;
null==this.characterGenerator&&(b={
stage:this,numberOfEnemies:this.numberOfCharacters,missionTargetState:Math.floor(2*Math.random()+1),targetColor:{
r:0,g:125,b:125,a:255
}
},this.characterGenerator=ig.game.spawnEntity(EntityCharacterGenerator,0,0.35*ig.system.height,b),this.targetID=this.characterGenerator.getTargetID());
this.defineWalls();
this.gameTimer=new ig.Timer
},draw:function(){
this.parent();
var b=ig.system.context;
b.drawImage(this.bgImage.data,0,
0,960,960,this.currentPosition.x,this.currentPosition.y,this.size.x,this.size.y);
this.characterGenerator.drawCharactersBeforeFG(Math.floor(this.size.x-0.95*this.size.x),Math.floor(this.size.y-0.9*this.size.y));
b.drawImage(this.fgImage.data,0,0,960,960,this.currentPosition.x,this.currentPosition.y,this.size.x,Math.floor(this.size.y));
this.characterGenerator.drawCharactersAfterFG(Math.floor(this.size.x-0.95*this.size.x),Math.floor(this.size.y-0.9*this.size.y))
},defineWalls:function(){
if(null==this.walls){
this.walls=
[];
var b={
width:0.17*ig.system.width,height:0.23*ig.system.height,name:"brickwall"
};
this.walls.push(ig.game.spawnEntity(EntityWall,0*ig.system.width,0.45*ig.system.height,b));
b={
width:0.32*ig.system.width,height:0.23*ig.system.height,name:"brickwall"
};
this.walls.push(ig.game.spawnEntity(EntityWall,0.215*ig.system.width,0.45*ig.system.height,b));
this.walls.push(ig.game.spawnEntity(EntityWall,0.585*ig.system.width,0.45*ig.system.height,b));
b={
width:0.04*ig.system.width,height:0.23*ig.system.height,
name:"brickwall"
};
this.walls.push(ig.game.spawnEntity(EntityWall,0.955*ig.system.width,0.45*ig.system.height,b));
b={
width:0.05*ig.system.width,height:0.14*ig.system.height,name:"brickwall"
};
this.walls.push(ig.game.spawnEntity(EntityWall,0.905*ig.system.width,0.45*ig.system.height,b));
this.walls.push(ig.game.spawnEntity(EntityWall,0.535*ig.system.width,0.45*ig.system.height,b));
this.walls.push(ig.game.spawnEntity(EntityWall,0.165*ig.system.width,0.45*ig.system.height,b));
b={
width:ig.system.width,height:0.0090*
ig.system.height,name:"sparkable"
};
this.walls.push(ig.game.spawnEntity(EntityWall,0,0.405*ig.system.height,b));
b={
width:0.01*ig.system.width,height:0.04*ig.system.height,name:"sparkable"
};
this.walls.push(ig.game.spawnEntity(EntityWall,0.03*ig.system.width,0.41*ig.system.height,b));
this.walls.push(ig.game.spawnEntity(EntityWall,0.1*ig.system.width,0.41*ig.system.height,b));
this.walls.push(ig.game.spawnEntity(EntityWall,0.175*ig.system.width,0.41*ig.system.height,b));
this.walls.push(ig.game.spawnEntity(EntityWall,
0.24*ig.system.width,0.41*ig.system.height,b));
this.walls.push(ig.game.spawnEntity(EntityWall,0.305*ig.system.width,0.41*ig.system.height,b));
this.walls.push(ig.game.spawnEntity(EntityWall,0.38*ig.system.width,0.41*ig.system.height,b));
this.walls.push(ig.game.spawnEntity(EntityWall,0.451*ig.system.width,0.41*ig.system.height,b));
this.walls.push(ig.game.spawnEntity(EntityWall,0.53*ig.system.width,0.41*ig.system.height,b));
this.walls.push(ig.game.spawnEntity(EntityWall,0.605*ig.system.width,0.41*ig.system.height,
b));
this.walls.push(ig.game.spawnEntity(EntityWall,0.68*ig.system.width,0.41*ig.system.height,b));
this.walls.push(ig.game.spawnEntity(EntityWall,0.755*ig.system.width,0.41*ig.system.height,b));
this.walls.push(ig.game.spawnEntity(EntityWall,0.83*ig.system.width,0.41*ig.system.height,b));
this.walls.push(ig.game.spawnEntity(EntityWall,0.915*ig.system.width,0.41*ig.system.height,b));
this.walls.push(ig.game.spawnEntity(EntityWall,0.985*ig.system.width,0.41*ig.system.height,b))
}
}
})
});
ig.baked=!0;

ig.module("game.entities.game.stages.screen-stage2").requires("game.entities.game.stages.screen-stage").defines(function(){
EntityScreenStage2=EntityScreenStage.extend({
name:"stage2",numberOfCharacters:6,aiLimit:{
x:0,windowXLeft:100,windowXRight:200,windowXMid:150
},numberOfSpawnPoints:3,zIndex:2,bgImage:new ig.Image("media/graphics/sprites/game/stage/city.jpg"),fgImage:new ig.Image("media/graphics/sprites/game/stage/city_fg.png"),targetID:-1,stageTimeLimit:18,gameTimer:null,endTimer:null,init:function(b,
c,d){
this.parent(b,c,d);
this.level=2;
this.stageTimeLimit=ig.game.mission.timeLimit;
this.defineAiLimits();
null==this.characterGenerator&&(b={
stage:this,numberOfEnemies:this.numberOfCharacters,missionTargetState:Math.floor(2*Math.random()+1),targetColor:{
r:255,g:0,b:0,a:255
}
},this.characterGenerator=ig.game.spawnEntity(EntityCharacterGenerator,0,0.75*ig.system.height,b),this.targetID=this.characterGenerator.getTargetID());
this.defineWalls();
this.gameTimer=new ig.Timer
},draw:function(){
this.parent();

var b=ig.system.context;
b.drawImage(this.bgImage.data,0,0,960,960,this.currentPosition.x,this.currentPosition.y,this.size.x,this.size.y);
this.characterGenerator.drawCharactersBeforeFG(Math.floor(this.size.x-0.9*this.size.x),Math.floor(this.size.y-0.85*this.size.y),0);
b.drawImage(this.fgImage.data,0,0,960,960,this.currentPosition.x,this.currentPosition.y,this.size.x,this.size.y);
this.characterGenerator.drawCharactersAfterFG(Math.floor(this.size.x-0.9*this.size.x),Math.floor(this.size.y-0.85*this.size.y),
0)
},defineWalls:function(){
if(null==this.walls){
this.walls=[];
var b={
width:0.02*ig.system.width,height:0.6*ig.system.height,name:"sparkable"
};
this.walls.push(ig.game.spawnEntity(EntityWall,0.01*ig.system.width,0.5*ig.system.height,b));
this.walls.push(ig.game.spawnEntity(EntityWall,0.838*ig.system.width,0.5*ig.system.height,b));
b={
width:0.11*ig.system.width,height:0.25*ig.system.height,name:"sparkable"
};
this.walls.push(ig.game.spawnEntity(EntityWall,0.87*ig.system.width,0.7*ig.system.height,b));
b=
{
width:0.4*ig.system.width,height:0.12*ig.system.height,name:"brickwall"
};
this.walls.push(ig.game.spawnEntity(EntityWall,0.32*ig.system.width,0.2*ig.system.height,b));
b={
width:0.17*ig.system.width,height:0.35*ig.system.height,name:"brickwall"
};
this.walls.push(ig.game.spawnEntity(EntityWall,0.15*ig.system.width,0.2*ig.system.height,b));
b={
width:0.1*ig.system.width,height:0.22*ig.system.height,name:"brickwall"
};
this.walls.push(ig.game.spawnEntity(EntityWall,0.61*ig.system.width,0.43*ig.system.height,
b));
b={
width:0.06*ig.system.width,height:0.1*ig.system.height,name:"brickwall"
};
this.walls.push(ig.game.spawnEntity(EntityWall,0.26*ig.system.width,0.55*ig.system.height,b));
b={
width:0.07*ig.system.width,height:0.33*ig.system.height,name:"brickwall"
};
this.walls.push(ig.game.spawnEntity(EntityWall,0.4*ig.system.width,0.32*ig.system.height,b));
b={
width:0.07*ig.system.width,height:0.33*ig.system.height,name:"brickwall"
};
this.walls.push(ig.game.spawnEntity(EntityWall,0.54*ig.system.width,0.32*ig.system.height,
b));
b={
width:0.08*ig.system.width,height:0.05*ig.system.height,name:"window"
};
this.walls.push(ig.game.spawnEntity(EntityWall,0.18*ig.system.width,0.6*ig.system.height,b));
this.walls.push(ig.game.spawnEntity(EntityWall,0.32*ig.system.width,0.6*ig.system.height,b));
this.walls.push(ig.game.spawnEntity(EntityWall,0.61*ig.system.width,0.38*ig.system.height,b));
this.walls.push(ig.game.spawnEntity(EntityWall,0.32*ig.system.width,0.38*ig.system.height,b));
b={
width:0.07*ig.system.width,height:0.05*ig.system.height,
name:"window"
};
this.walls.push(ig.game.spawnEntity(EntityWall,0.47*ig.system.width,0.38*ig.system.height,b));
this.walls.push(ig.game.spawnEntity(EntityWall,0.47*ig.system.width,0.6*ig.system.height,b));
b={
width:0.07*ig.system.width,height:0.1*ig.system.height,name:"brickwall"
};
this.walls.push(ig.game.spawnEntity(EntityWall,0.47*ig.system.width,0.45*ig.system.height,b));
b={
width:0.08*ig.system.width,height:0.1*ig.system.height,name:"brickwall"
};
this.walls.push(ig.game.spawnEntity(EntityWall,0.32*ig.system.width,
0.45*ig.system.height,b))
}
},defineAiLimits:function(){
ig.ua.mobile?(this.aiLimit.windowXLeft=80,this.aiLimit.windowXRight=150,this.aiLimit.windowXMid=120):(this.aiLimit.windowXLeft=100,this.aiLimit.windowXRight=200)
}
})
});
ig.baked=!0;

ig.module("game.entities.game.stages.screen-stage3").requires("game.entities.game.stages.screen-stage").defines(function(){
EntityScreenStage3=EntityScreenStage.extend({
name:"stage3",zIndex:2,bgImage:new ig.Image("media/graphics/sprites/game/stage/station.jpg"),fgImage:new ig.Image("media/graphics/sprites/game/stage/station_fg.png"),targetID:-1,stageTimeLimit:11,gameTimer:null,endTimer:null,aiLimit:{
x:150,windowXLeft:20,windowXRight:300
},numberOfCharacters:7,numberOfSpawnPoints:2,walls:null,init:function(b,
c,d){
this.parent(b,c,d);
this.level=3;
this.stageTimeLimit=ig.game.mission.timeLimit;
this.defineAiLimits();
null==this.characterGenerator&&(b={
stage:this,numberOfEnemies:this.numberOfCharacters,missionTargetState:Math.floor(2*Math.random()+1),targetColor:{
r:125,g:0,b:125,a:255
}
},this.characterGenerator=ig.game.spawnEntity(EntityCharacterGenerator,0,0.716*ig.system.height,b),this.targetID=this.characterGenerator.getTargetID());
this.defineWalls();
this.gameTimer=new ig.Timer
},update:function(){
this.parent()
},
draw:function(){
this.parent();
var b=ig.system.context;
b.drawImage(this.bgImage.data,0,0,960,960,this.currentPosition.x,this.currentPosition.y,this.size.x,this.size.y);
this.characterGenerator.drawCharactersBeforeFG(Math.floor(this.size.x-0.95*this.size.x),Math.floor(this.size.y-0.9*this.size.y),0);
b.drawImage(this.fgImage.data,0,0,960,960,this.currentPosition.x,this.currentPosition.y,Math.floor(this.size.x),Math.floor(this.size.y));
this.characterGenerator.drawCharactersAfterFG(Math.floor(this.size.x-
0.95*this.size.x),Math.floor(this.size.y-0.9*this.size.y),0)
},defineWalls:function(){
if(null==this.walls){
this.walls=[];
var b={
width:0.085*ig.system.width,height:0.18*ig.system.height
};
this.walls.push(ig.game.spawnEntity(EntityWall,0.237*ig.system.width,0.65*ig.system.height,b));
b={
width:0.0060*ig.system.width,height:0.18*ig.system.height
};
this.walls.push(ig.game.spawnEntity(EntityWall,0.085*ig.system.width,0.65*ig.system.height,b));
this.walls.push(ig.game.spawnEntity(EntityWall,0.117*ig.system.width,
0.65*ig.system.height,b));
this.walls.push(ig.game.spawnEntity(EntityWall,0.42*ig.system.width,0.65*ig.system.height,b));
this.walls.push(ig.game.spawnEntity(EntityWall,0.453*ig.system.width,0.65*ig.system.height,b));
b={
width:0.18*ig.system.width,height:0.14*ig.system.height,name:"brickwall"
};
this.walls.push(ig.game.spawnEntity(EntityWall,0.085*ig.system.width,0.48*ig.system.height,b));
b={
width:0.052*ig.system.width,height:0.05*ig.system.height,name:"window"
};
this.walls.push(ig.game.spawnEntity(EntityWall,
0.35*ig.system.width,0.485*ig.system.height,b));
this.walls.push(ig.game.spawnEntity(EntityWall,0.35*ig.system.width,0.57*ig.system.height,b));
this.walls.push(ig.game.spawnEntity(EntityWall,0.265*ig.system.width,0.485*ig.system.height,b));
this.walls.push(ig.game.spawnEntity(EntityWall,0.265*ig.system.width,0.57*ig.system.height,b));
b={
width:0.03*ig.system.width,height:0.15*ig.system.height,name:"brickwall"
};
this.walls.push(ig.game.spawnEntity(EntityWall,0.32*ig.system.width,0.48*ig.system.height,b))
}
},
defineAiLimits:function(){
ig.ua.mobile?(this.aiLimit.windowXLeft=100,this.aiLimit.windowXRight=285):(this.aiLimit.windowXLeft=120,this.aiLimit.windowXRight=370)
}
})
});
ig.baked=!0;

ig.module("game.entities.game.stages.screen-stage4").requires("game.entities.game.stages.screen-stage").defines(function(){
EntityScreenStage4=EntityScreenStage.extend({
name:"stage4",zIndex:2,bgImage:new ig.Image("media/graphics/sprites/game/stage/street.jpg"),fgImage:new ig.Image("media/graphics/sprites/game/stage/street_fg.png"),targetID:-1,stageTimeLimit:11,gameTimer:null,endTimer:null,aiLimit:{
x:0
},numberOfCharacters:8,numberOfSpawnPoints:2,init:function(b,c,d){
this.parent(b,c,d);
this.level=4;

this.stageTimeLimit=ig.game.mission.timeLimit;
null==this.characterGenerator&&(b={
stage:this,numberOfEnemies:this.numberOfCharacters,missionTargetState:Math.floor(2*Math.random()+1),targetColor:{
r:125,g:125,b:0,a:255
}
},this.characterGenerator=ig.game.spawnEntity(EntityCharacterGenerator,0,0.72*ig.system.height,b),this.targetID=this.characterGenerator.getTargetID());
this.defineWalls();
this.gameTimer=new ig.Timer
},update:function(){
this.parent()
},draw:function(){
this.parent();
var b=ig.system.context;

b.drawImage(this.bgImage.data,0,0,960,960,this.currentPosition.x,this.currentPosition.y,this.size.x,this.size.y);
this.characterGenerator.drawCharactersBeforeFG(Math.floor(this.size.x-0.95*this.size.x),Math.floor(this.size.y-0.9*this.size.y),this.currentPosition.y+Math.floor(0.7*this.size.y));
b.drawImage(this.fgImage.data,0,0,960,960,this.currentPosition.x,this.currentPosition.y,this.size.x,this.size.y);
this.characterGenerator.drawCharactersAfterFG(Math.floor(this.size.x-0.95*this.size.x),Math.floor(this.size.y-
0.9*this.size.y),this.currentPosition.y+Math.floor(0.7*this.size.y))
},defineWalls:function(){
if(null==this.walls){
this.walls=[];
var b={
width:0.044*ig.system.width,height:0.15*ig.system.height
};
this.walls.push(ig.game.spawnEntity(EntityWall,0.586*ig.system.width,0.6*ig.system.height,b));
b={
width:0.037*ig.system.width,height:0.15*ig.system.height
};
this.walls.push(ig.game.spawnEntity(EntityWall,0.586*ig.system.width,0.45*ig.system.height,b));
b={
width:0.01*ig.system.width,height:0.25*ig.system.height
};

this.walls.push(ig.game.spawnEntity(EntityWall,0.06*ig.system.width,0.5*ig.system.height,b));
this.walls.push(ig.game.spawnEntity(EntityWall,0.927*ig.system.width,0.5*ig.system.height,b));
this.walls.push(ig.game.spawnEntity(EntityWall,0.5*ig.system.width,0.5*ig.system.height,b));
b={
width:0.05*ig.system.width,height:0.02*ig.system.height
};
this.walls.push(ig.game.spawnEntity(EntityWall,0*ig.system.width,0.47*ig.system.height,b));
this.walls.push(ig.game.spawnEntity(EntityWall,0.44*ig.system.width,0.47*
ig.system.height,b));
this.walls.push(ig.game.spawnEntity(EntityWall,0.87*ig.system.width,0.47*ig.system.height,b));
b={
width:0.01*ig.system.width,height:0.029*ig.system.height
};
this.walls.push(ig.game.spawnEntity(EntityWall,0.575*ig.system.width,0.575*ig.system.height,b));
b={
width:0.0050*ig.system.width,height:0.029*ig.system.height
};
this.walls.push(ig.game.spawnEntity(EntityWall,0.58*ig.system.width,0.6*ig.system.height,b));
b={
width:0.01*ig.system.width,height:0.025*ig.system.height
};
this.walls.push(ig.game.spawnEntity(EntityWall,
0.565*ig.system.width,0.565*ig.system.height,b));
b={
width:0.01*ig.system.width,height:0.024*ig.system.height
};
this.walls.push(ig.game.spawnEntity(EntityWall,0.555*ig.system.width,0.555*ig.system.height,b));
b={
width:0.05*ig.system.width,height:0.018*ig.system.height
};
this.walls.push(ig.game.spawnEntity(EntityWall,0.51*ig.system.width,0.555*ig.system.height,b))
}
}
})
});
ig.baked=!0;

ig.module("game.entities.game.stages.screen-stage5").requires("game.entities.game.stages.screen-stage").defines(function(){
EntityScreenStage5=EntityScreenStage.extend({
name:"stage5",zIndex:2,bgImage:new ig.Image("media/graphics/sprites/game/stage/citysquare.jpg"),fgImage:new ig.Image("media/graphics/sprites/game/stage/citysquare_fg.png"),targetID:-1,stageTimeLimit:11,gameTimer:null,endTimer:null,aiLimit:{
x:0
},numberOfCharacters:7,numberOfSpawnPoints:3,walls:null,init:function(b,c,d){
this.parent(b,
c,d);
this.level=5;
this.stageTimeLimit=ig.game.mission.timeLimit;
this.defineAiLimits();
null==this.characterGenerator&&(b={
stage:this,numberOfEnemies:this.numberOfCharacters,missionTargetState:Math.floor(2*Math.random()+1),targetColor:{
r:175,g:0,b:0,a:255
}
},this.characterGenerator=ig.game.spawnEntity(EntityCharacterGenerator,0,0.3*ig.system.height,b),this.targetID=this.characterGenerator.getTargetID());
this.defineWalls();
this.gameTimer=new ig.Timer
},update:function(){
this.parent()
},draw:function(){
this.parent();

var b=ig.system.context;
b.drawImage(this.bgImage.data,0,0,960,960,this.currentPosition.x,this.currentPosition.y,this.size.x,this.size.y);
this.characterGenerator.drawCharacters(Math.floor(this.size.x-0.9*this.size.x),Math.floor(this.size.y-0.85*this.size.y));
b.drawImage(this.fgImage.data,0,0,960,960,this.currentPosition.x,this.currentPosition.y,this.size.x,this.size.y)
},defineWalls:function(){
if(null==this.walls){
this.walls=[];
var b={
width:0.04*ig.system.width,height:0.26*ig.system.height
};
this.walls.push(ig.game.spawnEntity(EntityWall,
0.45*ig.system.width,0.25*ig.system.height,b));
b={
width:0.32*ig.system.width,height:0.05*ig.system.height
};
this.walls.push(ig.game.spawnEntity(EntityWall,0.32*ig.system.width,0.47*ig.system.height,b));
b={
width:0.27*ig.system.width,height:0.023*ig.system.height
};
this.walls.push(ig.game.spawnEntity(EntityWall,0.35*ig.system.width,0.455*ig.system.height,b));
b={
width:0.02*ig.system.width,height:0.05*ig.system.height
};
this.walls.push(ig.game.spawnEntity(EntityWall,0.51*ig.system.width,0.39*ig.system.height,
b));
this.walls.push(ig.game.spawnEntity(EntityWall,0.49*ig.system.width,0.4*ig.system.height,b));
this.walls.push(ig.game.spawnEntity(EntityWall,0.43*ig.system.width,0.4*ig.system.height,b));
this.walls.push(ig.game.spawnEntity(EntityWall,0.41*ig.system.width,0.42*ig.system.height,b));
b={
width:0.03*ig.system.width,height:0.015*ig.system.height
};
this.walls.push(ig.game.spawnEntity(EntityWall,0.53*ig.system.width,0.375*ig.system.height,b));
b={
width:0.03*ig.system.width,height:0.19*ig.system.height
};
this.walls.push(ig.game.spawnEntity(EntityWall,
0.84*ig.system.width,0.39*ig.system.height,b));
this.walls.push(ig.game.spawnEntity(EntityWall,0.84*ig.system.width,0.2*ig.system.height,b));
b={
width:0.02*ig.system.width,height:0.04*ig.system.height
};
this.walls.push(ig.game.spawnEntity(EntityWall,0.87*ig.system.width,0.45*ig.system.height,b));
b={
width:0.2*ig.system.width,height:0.05*ig.system.height
};
this.walls.push(ig.game.spawnEntity(EntityWall,0.8*ig.system.width,0.49*ig.system.height,b));
b={
width:0.01*ig.system.width,height:0.22*ig.system.height
};

this.walls.push(ig.game.spawnEntity(EntityWall,0.06*ig.system.width,0.4*ig.system.height,b));
this.walls.push(ig.game.spawnEntity(EntityWall,0.29*ig.system.width,0.66*ig.system.height,b));
this.walls.push(ig.game.spawnEntity(EntityWall,0.62*ig.system.width,0.65*ig.system.height,b));
this.walls.push(ig.game.spawnEntity(EntityWall,0.655*ig.system.width,0.79*ig.system.height,b));
b={
width:0.055*ig.system.width,height:0.03*ig.system.height
};
this.walls.push(ig.game.spawnEntity(EntityWall,0.075*ig.system.width,
0.32*ig.system.height,b));
this.walls.push(ig.game.spawnEntity(EntityWall,0.596*ig.system.width,0.7*ig.system.height,b));
b={
width:0.03*ig.system.width,height:0.19*ig.system.height
};
this.walls.push(ig.game.spawnEntity(EntityWall,0.13*ig.system.width,0.39*ig.system.height,b));
this.walls.push(ig.game.spawnEntity(EntityWall,0.13*ig.system.width,0.2*ig.system.height,b));
b={
width:0.03*ig.system.width,height:0.1*ig.system.height
};
this.walls.push(ig.game.spawnEntity(EntityWall,0.09*ig.system.width,0.79*ig.system.height,
b));
b={
width:0.06*ig.system.width,height:0.19*ig.system.height
};
this.walls.push(ig.game.spawnEntity(EntityWall,0.84*ig.system.width,0.89*ig.system.height,b));
b={
width:0.039*ig.system.width,height:0.19*ig.system.height
};
this.walls.push(ig.game.spawnEntity(EntityWall,0.842*ig.system.width,0.7*ig.system.height,b));
b={
width:0.039*ig.system.width,height:0.1*ig.system.height
};
this.walls.push(ig.game.spawnEntity(EntityWall,0.882*ig.system.width,0.79*ig.system.height,b))
}
},defineAiLimits:function(){
this.aiLimit.x=
0
}
})
});
ig.baked=!0;

ig.module("game.entities.game.weapon.scope").requires("game.entities.commons.in-game").defines(function(){
EntityScope=EntityInGame.extend({
size:{
x:480,y:489
},image:new ig.Image("media/graphics/sprites/game/scope.png"),limits:{
x:300,y:200
},name:"scope",zIndex:9,init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||(this.limits.x=ig.system.width-this.size.x/2,this.limits.y=ig.system.height-this.size.y/2)
},draw:function(){
this.parent();
this.image.draw(this.pos.x,this.pos.y)
},update:function(){
this.parent()
},setScopePosition:function(b,
c){
var d=this.pos.x-b;
this.pos.x=d<-this.size.x/2?-this.size.x/2:d>this.limits.x?this.limits.x:this.pos.x-b;
d=this.pos.y-c;
this.pos.y=d<-this.size.y/2?-this.size.y/2:d>this.limits.y?this.limits.y:this.pos.y-c
},setScopePositionMouse:function(b,c){
this.pos.x=b;
this.pos.y=c
}
})
});
ig.baked=!0;

ig.module("game.entities.game.weapon.shot").requires("game.entities.commons.in-game").defines(function(){
EntityShot=EntityInGame.extend({
size:{
x:9,y:10
},type:ig.Entity.TYPE.B,checkAgainst:ig.Entity.TYPE.A,name:"shot",shotTimer:null,block:!1,ignoreWalls:!1,shotRemainTime:0.06,offset:{
x:24,y:22
},animSheet:new ig.AnimationSheet("media/graphics/sprites/game/bulletspark.png",57,53),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.01,[0,1,2,3,4,5],!0);
d.ignoreWalls&&(this.ignoreWalls=d.ignoreWalls);

this.shotTimer=new ig.Timer
},update:function(){
this.parent();
this.shotTimer&&this.shotTimer.delta()>this.shotRemainTime&&(this.kill(),this.shotTimer.reset())
},draw:function(){
this.parent()
},ignoreWalls:function(){
this.checkAgainst=ig.Entity.TYPE.NONE
}
})
});
ig.baked=!0;

ig.module("game.entities.game.weapon.gun").requires("game.entities.commons.in-game","game.entities.game.weapon.scope","game.entities.game.weapon.shot").defines(function(){
EntityGun=EntityInGame.extend({
size:{
x:12,y:12
},scope:null,zoom:!1,name:"gun",zIndex:8,shot:null,inSight:!1,type:0,scrollSpeed:{
x:15,y:15
},reloadTime:2,numberOfBullets:5,shotsFired:0,ignoreWalls:!1,reloadTimer:null,image:new ig.Image("media/graphics/sprites/menu_spritesheet.png"),barOffset:{
x:20,y:27
},weaponTypes:{
weapon1:1,weapon2:2,
weapon3:3,weapon4:4
},hudGunSize:{
x:50,y:50
},init:function(b,c,d){
this.parent(b,c,d);
this.reloadTimer=new ig.Timer(-2);
null==this.scope&&(this.scope=ig.game.spawnEntity(EntityScope,ig.system.width/2-240,ig.system.height/2-244.5));
if(0<ig.game.player.gunTypeSelected)switch(ig.game.player.gunTypeSelected){
case this.weaponTypes.weapon1:this.reloadTime=1.5;
this.numberOfBullets=5;
this.hudGunSize.x=185.5;
this.hudGunSize.y=44;
break;
case this.weaponTypes.weapon2:this.hudGunSize.x=146;
this.hudGunSize.y=47;

this.reloadTime=0.1;
this.numberOfBullets=30;
break;
case this.weaponTypes.weapon3:this.hudGunSize.x=206.5;
this.hudGunSize.y=41.5;
this.reloadTime=1.5;
this.numberOfBullets=10;
this.ignoreWalls=!0;
break;
case this.weaponTypes.weapon4:this.hudGunSize.x=218.5,this.hudGunSize.y=42.5,this.reloadTime=0.3,this.numberOfBullets=10,this.ignoreWalls=!0
}
},update:function(){
this.parent();
this.inSight&&(this.inSight=!1);
this.scope&&(this.pos.x=this.scope.pos.x+this.scope.size.x/2-Math.floor(this.size.x/2),this.pos.y=
this.scope.pos.y+this.scope.size.y/2-Math.floor(this.size.y/2)-7)
},draw:function(){
this.parent();
var b=ig.system.context;
b.save();
switch(ig.game.player.gunTypeSelected){
case this.weaponTypes.weapon1:b.drawImage(this.image.data,10,1533,371,88,10,ig.system.height-2*this.hudGunSize.y,this.hudGunSize.x,this.hudGunSize.y);
break;
case this.weaponTypes.weapon2:b.drawImage(this.image.data,169,1396,292,94,10,ig.system.height-2*this.hudGunSize.y,this.hudGunSize.x,this.hudGunSize.y);
break;
case this.weaponTypes.weapon3:b.drawImage(this.image.data,
37,1621,413,83,10,ig.system.height-2*this.hudGunSize.y,this.hudGunSize.x,this.hudGunSize.y);
break;
case this.weaponTypes.weapon4:b.drawImage(this.image.data,12,1711,437,85,10,ig.system.height-2*this.hudGunSize.y,this.hudGunSize.x,this.hudGunSize.y)
}for(index=0;
index<this.numberOfBullets;
index++)b.fillRect(this.pos.x+10+10*index,this.pos.y+20,5,20);
b.fillStyle="rgba(0,0,0,255)";
b.font="24px amcapEternal";
b.fillText(this.numberOfBullets+" shots remaining",10,ig.system.height-25);
b.strokeStyle="#FF0000";

b.lineWidth=1;
b.strokeText(this.numberOfBullets+" shots remaining",10,ig.system.height-25);
b.fillStyle="rgba(0,0,0,255)";
b.fillRect(this.pos.x-this.barOffset.x,this.pos.y+this.barOffset.y,20,5);
b.fillStyle="rgba(0,255,0,255)";
var c=this.reloadTimer.delta()/this.reloadTime,d=20*c;
1<c&&(d=20);
b.fillRect(this.pos.x-this.barOffset.x,this.pos.y+this.barOffset.y,d,5);
b.restore()
},aimSight:function(b){
this.zoom=b
},setScopePosition:function(b,c){
this.scope.setScopePosition(b,c)
},setScopePositionMouse:function(b,
c){
this.scope.setScopePositionMouse(b,c)
},getScopePosition:function(){
return this.scope.pos
},spawnShot:function(){
if(this.reloadTimer&&this.reloadTimer.delta()>this.reloadTime){
if(this.shotsFired<this.numberOfBullets){
switch(ig.game.player.gunTypeSelected){
case 1:this.playSound(this.SOUNDID.m16Bullet);
this.shot=ig.game.spawnEntity(EntityShot,this.pos.x,this.pos.y,{
ignoreWalls:this.ignoreWalls
});
this.playSound(this.SOUNDID.reloadBoltAction);
break;
case 2:this.playSound(this.SOUNDID.silenceBullet);
this.shot=
ig.game.spawnEntity(EntityShot,this.pos.x,this.pos.y,{
ignoreWalls:this.ignoreWalls
});
break;
case 3:this.playSound(this.SOUNDID.awpBullet);
this.shot=ig.game.spawnEntity(EntityShot,this.pos.x,this.pos.y,{
ignoreWalls:this.ignoreWalls
});
this.playSound(this.SOUNDID.awpBoltAction);
break;
case 4:this.playSound(this.SOUNDID.dragunovBullet);
this.shot=ig.game.spawnEntity(EntityShot,this.pos.x,this.pos.y,{
ignoreWalls:this.ignoreWalls
});
break;
default:this.playSound(this.SOUNDID.m40),this.shot=ig.game.spawnEntity(EntityShot,
this.pos.x,this.pos.y,{
ignoreWalls:this.ignoreWalls
}),this.playSound(this.SOUNDID.reloadBoltAction)
}this.numberOfBullets--
}this.reloadTimer.set(0);
this.reloadTimer.reset()
}
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-trigger").requires("game.entities.commons.button").defines(function(){
EntityButtonTrigger=EntityButton.extend({
size:{
x:99,y:104
},name:"triggerButton",zIndex:9,init:function(b,c,d){
this.parent(b,c,d);
this.pos.x=b-this.size.x;
this.pos.y=c-this.size.y
},update:function(){
this.parent()
},redirect:function(){

},clicked:function(){

},draw:function(){
this.parent();
ig.system.context.drawImage(this.image.data,0,1808,132,139,this.pos.x,this.pos.y,this.size.x,this.size.y)
}
})
});

ig.baked=!0;

ig.module("game.entities.game.characters.player").requires("game.entities.commons.in-game","game.entities.game.weapon.gun","game.entities.buttons.button-trigger").defines(function(){
EntityPlayer=EntityInGame.extend({
size:{
x:48,y:48
},name:"player",gun:null,zIndex:8,init:function(b,c,d){
this.parent(b,c,d);
null==this.gun&&(this.gun=ig.game.spawnEntity(EntityGun,this.pos.x-8,this.pos.y-12),ig.ua.mobile&&(this.trigger=ig.game.spawnEntity(EntityButtonTrigger,ig.system.width,ig.system.height)))
},isAiming:function(){
return this.gun.zoom
},
aimDownSights:function(){
this.gun.aimSight(!0)
},pointScope:function(b,c){
this.gun.setScopePosition(b,c)
},pointScopeMouse:function(b,c){
this.gun.setScopePositionMouse(b,c)
},canHit:function(){
return this.gun.inSight
},shoot:function(){
this.gun.spawnShot()
},getScopePosition:function(){
return this.gun.getScopePosition()
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-menu").requires("game.entities.commons.button").defines(function(){
EntityButtonMenu=EntityButton.extend({
size:{
x:124,y:67
},name:"menuButton",init:function(b,c,d){
this.parent(b,c,d)
},update:function(){
this.parent()
},redirect:function(){
ig.ua.mobile?ig.game.director.jumpTo(LevelSelectMobile):ig.game.director.jumpTo(LevelSelectDesktop)
},draw:function(){
this.parent();
ig.system.context.drawImage(this.image.data,347,275,124,67,this.pos.x,this.pos.y,this.size.x,this.size.y)
}
})
});

ig.baked=!0;

ig.module("game.entities.buttons.button-retry").requires("game.entities.commons.button").defines(function(){
EntityButtonRetry=EntityButton.extend({
size:{
x:189,y:102
},name:"retryButton",success:0,init:function(b,c,d){
this.parent(b,c,d);
d.success&&(this.success=d.success);
1==this.success&&(this.size.x=124,this.size.y=67)
},update:function(){
this.parent()
},redirect:function(){
ig.ua.mobile?ig.game.director.jumpTo(LevelSelectMobile):ig.game.director.jumpTo(LevelSelectDesktop)
},draw:function(){
this.parent();
var b=
ig.system.context;
1==this.success?b.drawImage(this.image.data,248,0,124,67,this.pos.x,this.pos.y,this.size.x,this.size.y):b.drawImage(this.image.data,189,172,189,102,this.pos.x,this.pos.y,this.size.x,this.size.y)
}
})
});
ig.baked=!0;

ig.module("game.entities.game.screen-fail").requires("game.entities.commons.screen","game.entities.buttons.button-menu","game.entities.buttons.button-retry").defines(function(){
EntityScreenFail=EntityScreen.extend({
size:{
x:48,y:48
},mobileImage:new ig.Image("media/graphics/sprites/bg/fail_screen.jpg"),desktopImage:new ig.Image("media/graphics/sprites/bg/fail_desktop.jpg"),menuButton:null,retryButton:null,zIndex:10,level:0,text:"You've lost",text2:"Collateral: $",lostValue:0,collateralValue:250,stageLostValue:{
one:250,
two:550,three:450,four:350,five:350
},stageCollateralValue:{
one:270,two:750,three:600,four:425,five:300
},init:function(b,c,d){
this.parent(b,c,d);
this.stageLostValue={
one:Math.floor(0.5*ig.game.mission.reward),two:Math.floor(0.7*ig.game.mission.reward),three:Math.floor(0.6*ig.game.mission.reward),four:Math.floor(0.3*ig.game.mission.reward),five:Math.floor(0.4*ig.game.mission.reward)
};
this.stageCollateralValue={
one:Math.floor(0.5*ig.game.mission.reward),two:Math.floor(0.7*ig.game.mission.reward),three:Math.floor(0.6*
ig.game.mission.reward),four:Math.floor(0.3*ig.game.mission.reward),five:Math.floor(0.4*ig.game.mission.reward)
};
d.level&&(this.level=d.level);
switch(this.level){
case 1:this.lostValue=this.stageLostValue.one;
this.text+=" $"+this.lostValue;
this.collateralValue=this.stageCollateralValue.one;
break;
case 2:this.lostValue=this.stageLostValue.two;
this.text+=" $"+this.lostValue;
this.collateralValue=this.stageCollateralValue.two;
break;
case 3:this.lostValue=this.stageLostValue.three;
this.text+=" $"+this.lostValue;

this.collateralValue=this.stageCollateralValue.three;
break;
case 4:this.lostValue=this.stageLostValue.four;
this.text+=" $"+this.lostValue;
this.collateralValue=this.stageCollateralValue.four;
break;
case 5:this.lostValue=this.stageLostValue.five,this.text+=" $"+this.lostValue,this.collateralValue=this.stageCollateralValue.five
}this.collateralValue=d.numberOfCasualties?Math.floor(this.collateralValue*d.numberOfCasualties):0;
this.text2+=this.collateralValue;
ig.ua.mobile?(null==this.menuButton&&(this.menuButton=
ig.game.spawnEntity(EntityButtonMenu,this.pos.x+10,this.pos.y+354)),null==this.retryButton&&(this.retryButton=ig.game.spawnEntity(EntityButtonRetry,this.pos.x+10,this.pos.y+429))):(null==this.menuButton&&(this.menuButton=ig.game.spawnEntity(EntityButtonMenu,this.pos.x+10,this.pos.y+224)),null==this.retryButton&&(this.retryButton=ig.game.spawnEntity(EntityButtonRetry,this.pos.x+10,this.pos.y+299)));
ig.game.sortEntitiesDeferred()
},update:function(){
this.parent();
ig.ua.mobile?(this.menuButton.pos.x=
this.pos.x+10,this.menuButton.pos.y=this.pos.y+354,this.retryButton.pos.x=this.pos.x+10,this.retryButton.pos.y=this.pos.y+429):(this.menuButton.pos.x=this.pos.x+10,this.menuButton.pos.y=this.pos.y+224,this.retryButton.pos.x=this.pos.x+10,this.retryButton.pos.y=this.pos.y+299)
},getPlayerInput:function(){
ig.input.pressed("click")&&(this.menuButton&&this.menuButton.checkOverlapWithPointer()&&(this.playSound(this.SOUNDID.button),ig.ua.mobile?ig.game.director.jumpTo(LevelSelectMobile):ig.game.director.jumpTo(LevelSelectDesktop)),
this.retryButton&&this.retryButton.checkOverlapWithPointer()&&(this.playSound(this.SOUNDID.button),ig.game.director.reloadLevel()))
},draw:function(){
this.parent();
if(ig.ua.mobile){
this.mobileImage.draw(this.pos.x,this.pos.y);
var b=ig.system.context;
b.save();
b.fillStyle="rgba(175,0,0,255)";
b.font="24px amcapEternal";
b.fillText(this.text,this.pos.x+50,this.pos.y+175);
b.fillStyle="rgba(175,0,0,255)";
b.fillText(this.text2,this.pos.x+50,this.pos.y+200)
}else this.desktopImage.draw(this.pos.x,this.pos.y),
b=ig.system.context,b.save(),b.fillStyle="rgba(175,0,0,255)",b.font="24px amcapEternal",b.fillText(this.text,this.pos.x+225,this.pos.y+200),b.fillStyle="rgba(175,0,0,255)",b.fillText(this.text2,this.pos.x+225,this.pos.y+225);
b.restore()
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-next").requires("game.entities.commons.button").defines(function(){
EntityButtonNext=EntityButton.extend({
size:{
x:189,y:102
},name:"nextButton",init:function(b,c,d){
this.parent(b,c,d)
},update:function(){
this.parent()
},redirect:function(){
ig.ua.mobile?ig.game.director.jumpTo(LevelSelectMobile):ig.game.director.jumpTo(LevelSelectDesktop)
},draw:function(){
this.parent();
ig.system.context.drawImage(this.image.data,0,172,189,102,this.pos.x,this.pos.y,this.size.x,this.size.y)
}
})
});

ig.baked=!0;

ig.module("game.entities.game.screen-success").requires("game.entities.commons.screen","game.entities.buttons.button-menu","game.entities.buttons.button-retry","game.entities.buttons.button-next").defines(function(){
EntityScreenSuccess=EntityScreen.extend({
size:{
x:48,y:48
},mobileImage:new ig.Image("media/graphics/sprites/bg/success_screen.jpg"),desktopImage:new ig.Image("media/graphics/sprites/bg/success_desktop.jpg"),nextButton:null,menuButton:null,retryButton:null,zIndex:10,level:0,text:"You've earned",
text2:"Collateral: $",earnValue:0,collateralValue:450,headShotBonus:!1,headShotMultiplier:1.2,stageEarnValue:{
one:550,two:600,three:550,four:450,five:400
},stageCollateralValue:{
one:440,two:750,three:650,four:340,five:280
},init:function(b,c,d){
this.parent(b,c,d);
this.stageEarnValue={
one:ig.game.mission.reward,two:ig.game.mission.reward,three:ig.game.mission.reward,four:ig.game.mission.reward,five:ig.game.mission.reward
};
this.stageCollateralValue={
one:Math.floor(0.5*ig.game.mission.reward),two:Math.floor(0.7*
ig.game.mission.reward),three:Math.floor(0.6*ig.game.mission.reward),four:Math.floor(0.3*ig.game.mission.reward),five:Math.floor(0.4*ig.game.mission.reward)
};
d.level&&(this.level=d.level);
d.headShotBonus&&(this.headShotBonus=d.headShotBonus);
switch(this.level){
case 1:this.earnValue=this.headShotBonus?Math.floor(this.stageEarnValue.one*this.headShotMultiplier):this.stageEarnValue.one;
this.text+=" $"+this.earnValue;
this.collateralValue=this.stageCollateralValue.one;
break;
case 2:this.earnValue=this.headShotBonus?
Math.floor(this.stageEarnValue.two*this.headShotMultiplier):this.stageEarnValue.two;
this.text+=" $"+this.earnValue;
this.collateralValue=this.stageCollateralValue.two;
break;
case 3:this.earnValue=this.headShotBonus?Math.floor(this.stageEarnValue.three*this.headShotMultiplier):this.stageEarnValue.three;
this.text+=" $"+this.earnValue;
this.collateralValue=this.stageCollateralValue.three;
break;
case 4:this.earnValue=this.headShotBonus?Math.floor(this.stageEarnValue.four*this.headShotMultiplier):this.stageEarnValue.four;

this.text+=" $"+this.earnValue;
this.collateralValue=this.stageCollateralValue.four;
break;
case 5:this.earnValue=this.headShotBonus?Math.floor(this.stageEarnValue.five*this.headShotMultiplier):this.stageEarnValue.five,this.text+=" $"+this.earnValue,this.collateralValue=this.stageCollateralValue.five
}this.collateralValue=d.numberOfCasualties?Math.floor(this.collateralValue*d.numberOfCasualties):0;
this.text2+=this.collateralValue;
ig.ua.mobile?(null==this.menuButton&&(this.menuButton=ig.game.spawnEntity(EntityButtonMenu,
this.pos.x+10,this.pos.y+385)),null==this.retryButton&&(this.retryButton=ig.game.spawnEntity(EntityButtonRetry,this.pos.x+10,this.pos.y+462,{
success:1
})),null==this.nextButton&&(this.nextButton=ig.game.spawnEntity(EntityButtonNext,this.pos.x+10,this.pos.y+274))):(null==this.menuButton&&(this.menuButton=ig.game.spawnEntity(EntityButtonMenu,this.pos.x+10,this.pos.y+275)),null==this.retryButton&&(this.retryButton=ig.game.spawnEntity(EntityButtonRetry,this.pos.x+10,this.pos.y+352,{
success:1
})),null==
this.nextButton&&(this.nextButton=ig.game.spawnEntity(EntityButtonNext,this.pos.x+10,this.pos.y+164)));
ig.game.sortEntitiesDeferred()
},update:function(){
this.parent();
ig.ua.mobile?(this.menuButton.pos.x=this.pos.x+10,this.menuButton.pos.y=this.pos.y+385,this.retryButton.pos.x=this.pos.x+10,this.retryButton.pos.y=this.pos.y+462,this.nextButton.pos.x=this.pos.x+10,this.nextButton.pos.y=this.pos.y+274):(this.menuButton.pos.x=this.pos.x+10,this.menuButton.pos.y=this.pos.y+275,this.retryButton.pos.x=this.pos.x+
10,this.retryButton.pos.y=this.pos.y+352,this.nextButton.pos.x=this.pos.x+10,this.nextButton.pos.y=this.pos.y+164)
},getPlayerInput:function(){
ig.input.pressed("click")&&(this.menuButton&&this.menuButton.checkOverlapWithPointer()&&(this.playSound(this.SOUNDID.button),ig.ua.mobile?ig.game.director.jumpTo(LevelSelectMobile):ig.game.director.jumpTo(LevelSelectDesktop)),this.nextButton&&this.nextButton.checkOverlapWithPointer()&&(this.playSound(this.SOUNDID.button),this.nextLevelSelect()),this.retryButton&&
this.retryButton.checkOverlapWithPointer()&&(this.playSound(this.SOUNDID.button),ig.game.director.reloadLevel()))
},nextLevelSelect:function(){
1==this.level?ig.ua.mobile?ig.game.director.jumpTo(LevelBriefingMobileStage2):ig.game.director.jumpTo(LevelBriefingDesktopStage2):2==this.level?ig.ua.mobile?ig.game.director.jumpTo(LevelBriefingMobileStage3):ig.game.director.jumpTo(LevelBriefingDesktopStage3):3==this.level?ig.ua.mobile?ig.game.director.jumpTo(LevelBriefingMobileStage4):ig.game.director.jumpTo(LevelBriefingDesktopStage4):
4==this.level?ig.ua.mobile?ig.game.director.jumpTo(LevelBriefingMobileStage5):ig.game.director.jumpTo(LevelBriefingDesktopStage5):5==this.level?ig.ua.mobile?ig.game.director.jumpTo(LevelBriefingMobileStage1):ig.game.director.jumpTo(LevelBriefingDesktopStage1):ig.ua.mobile?ig.game.director.jumpTo(LevelSelectMobile):ig.game.director.jumpTo(LevelSelectDesktop)
},draw:function(){
this.parent();
if(ig.ua.mobile){
this.mobileImage.draw(this.pos.x,this.pos.y);
var b=ig.system.context;
b.save();
b.fillStyle="rgba(255,255,255,255)";

b.font="24px amcapEternal";
this.headShotBonus&&b.fillText("Head Shot!",this.pos.x+50,this.pos.y+175);
b.fillText(this.text,this.pos.x+50,this.pos.y+200);
b.fillStyle="rgba(175,0,0,255)";
b.fillText(this.text2,this.pos.x+50,this.pos.y+225)
}else this.desktopImage.draw(this.pos.x,this.pos.y),b=ig.system.context,b.save(),b.fillStyle="rgba(255,255,255,255)",b.font="24px amcapEternal",this.headShotBonus&&b.fillText("Head Shot!",this.pos.x+225,this.pos.y+175),b.fillText(this.text,this.pos.x+225,this.pos.y+
200),b.fillStyle="rgba(175,0,0,255)",b.fillText(this.text2,this.pos.x+225,this.pos.y+225);
b.restore()
}
})
});
ig.baked=!0;

ig.module("game.entities.game.game-control").requires("game.entities.commons.in-game","game.entities.game.stages.screen-stage1","game.entities.game.stages.screen-stage2","game.entities.game.stages.screen-stage3","game.entities.game.stages.screen-stage4","game.entities.game.stages.screen-stage5","game.entities.game.characters.player","game.entities.game.screen-fail","game.entities.game.screen-success").defines(function(){
EntityGameControl=EntityInGame.extend({
zIndex:10,size:{
x:48,y:48
},player:null,
missions:{
stage1:1,stage2:2,stage3:3,stage4:4,stage5:5
},mission:1,stage:null,state:0,_states:{
_GAMESTART:0,_GAMERUN:1,_GAMEEND:2,_FAIL:3,_SUCCESS:4
},zoomTimer:null,zoomTime:0.18,zoomRate:0.02,zoomIncrement:{
x:10,y:10
},mapScale:{
x:0.05,y:0.05
},scrollZone:{
leftX:0.25,rightX:0.75,upY:0.2,downY:0.8
},clickTimer:null,click:!1,hold:!1,endGame:!1,failScreen:null,successScreen:null,init:function(b,c,d){
this.parent(b,c,d);
if(!ig.global.wm){
this.clickTimer=new ig.Timer;
this.zoomTimer=new ig.Timer;
this.zoomIncrement.x=
Math.ceil((960-ig.system.width)/this.zoomTime*this.zoomRate);
this.zoomIncrement.y=Math.ceil((960-ig.system.height)/this.zoomTime*this.zoomRate);
switch(this.mission){
case this.missions.stage1:this.stage=ig.game.spawnEntity(EntityScreenStage1,0,400);
break;
case this.missions.stage2:this.stage=ig.game.spawnEntity(EntityScreenStage2,0,400);
break;
case this.missions.stage3:this.stage=ig.game.spawnEntity(EntityScreenStage3,0,400);
break;
case this.missions.stage4:this.stage=ig.game.spawnEntity(EntityScreenStage4,
0,400);
break;
case this.missions.stage5:this.stage=ig.game.spawnEntity(EntityScreenStage5,0,400)
}this.stage.gameTimer=new ig.Timer
}
},update:function(){
this.parent();
switch(this.state){
case this._states._GAMESTART:this.startGame();
this.stage.checkEndState(this.player)&&(this.state=this._states._GAMEEND);
break;
case this._states._GAMERUN:this.pan();
this.stage.checkEndState(this.player)&&(this.state=this._states._GAMEEND);
break;
case this._states._GAMEEND:this.end();
break;
case this._states._FAIL:this.fail();

break;
case this._states._SUCCESS:this.success()
}
},draw:function(){
this.parent();
var b=ig.system.context;
b.save();
var c=this.stage.stageTimeLimit-Math.floor(this.stage.gameTimer.delta());
b.fillStyle="rgba(0,0,0,255)";
b.font="16px amcapEternal";
b.fillText("Time: "+c,ig.system.width/2-40,20);
b.restore()
},pan:function(){
if(ig.ua.mobile){
if(ig.input.pressed("click"))if(this.player.trigger&&this.player.trigger.checkOverlapWithPointer())this.player.shoot(),this.click=!this.click,this.hold=!this.hold;
else{
var b=
this.getCurrentMousePos();
this.stage.startPosition.x=b.mouseX;
this.stage.startPosition.y=b.mouseY;
this.click=!0
}else if(ig.input.state("click")&&this.click)if(this.player.trigger&&this.player.trigger.checkOverlapWithPointer())this.click=!this.click,this.hold=!this.hold;
else{
this.hold=!0;
var b=this.getCurrentMousePos(),c=this.stage.startPosition.x-b.mouseX,d=this.stage.startPosition.y-b.mouseY;
this.player.pointScopeMouse(b.mouseX-this.player.gun.scope.size.x/2,b.mouseY-this.player.gun.scope.size.y/
2);
b=this.getCurrentMousePos();
this.stage.startPosition.x=b.mouseX;
this.stage.startPosition.y=b.mouseY
}this.player.trigger&&!this.player.trigger.checkOverlapWithPointer()&&(b=this.getCurrentMousePos(),d=c=0,b.mouseX<this.scrollZone.leftX*ig.system.width?c=this.player.gun.scrollSpeed.x:b.mouseX>this.scrollZone.rightX*ig.system.width&&(c=-this.player.gun.scrollSpeed.x),b.mouseY<this.scrollZone.upY*ig.system.height?d=this.player.gun.scrollSpeed.y:b.mouseY>this.scrollZone.downY*ig.system.height&&(d=-this.player.gun.scrollSpeed.y),
this.stage.setCurrentPosition(c,d))
}else ig.input.pressed("click")&&(this.player.shoot(),this.click=!this.click,this.hold=!this.hold),b=this.getCurrentMousePos(),d=c=0,b.mouseX<this.scrollZone.leftX*ig.system.width?c=this.player.gun.scrollSpeed.x:b.mouseX>this.scrollZone.rightX*ig.system.width&&(c=-this.player.gun.scrollSpeed.x),b.mouseY<this.scrollZone.upY*ig.system.height?d=this.player.gun.scrollSpeed.y:b.mouseY>this.scrollZone.downY*ig.system.height&&(d=-this.player.gun.scrollSpeed.y),this.stage.setCurrentPosition(c,
d),this.player.pointScopeMouse(b.mouseX-this.player.gun.scope.size.x/2,b.mouseY-this.player.gun.scope.size.y/2)
},startGame:function(){
ig.input.pressed("click")&&this.clickTimer&&(0.1<this.clickTimer.delta()&&!this.zoom)&&(null==this.player&&(this.player=ig.game.spawnEntity(EntityPlayer,0,0),this.player.isAiming()||this.player.aimDownSights()),this.clickTimer=null);
this.player&&this.player.isAiming&&(this.zoomTimer&&this.zoomTimer.delta()>this.zoomRate)&&(this.stage&&(this.zoomIn(),960==this.stage.size.y&&
960==this.stage.size.x&&(console.log("runGame"),this.state=this._states._GAMERUN)),this.zoomTimer.reset())
},zoomIn:function(){
var b=this.stage.size.x,c=this.stage.size.y;
this.stage.size.x=960>this.stage.size.x?this.stage.size.x+this.zoomIncrement.x:960;
this.stage.size.y=960>this.stage.size.y?this.stage.size.y+this.zoomIncrement.y:960;
this.stage.characterGenerator&&this.stage.repositionCharacters(this.stage.size.x/b,this.stage.size.y/c);
this.stage.walls&&this.stage.repositionWalls(this.stage.size.x/
b,this.stage.size.y/c)
},end:function(){
if(this.player){
var b=this.stage.checkWinState(this.player.gun);
1==b?this.state=this._states._SUCCESS:2==b&&(this.state=this._states._FAIL)
}else this.state=this._states._FAIL
},fail:function(){
null==this.failScreen&&(this.failScreen=ig.game.spawnEntity(EntityScreenFail,0,-ig.system.height,{
level:this.stage.level,numberOfCasualties:this.stage.getNumberOfDead()
}),this.failScreen.tween({
pos:{
y:0
}
},0.5,{
easing:ig.Tween.Easing.Cubic.EaseIn
}).start(),this.deductToPlayersTotal(this.failScreen.collateralValue),
this.deductToPlayersTotal(this.failScreen.lostValue));
this.failScreen&&this.failScreen.getPlayerInput()
},success:function(){
null==this.successScreen&&(this.successScreen=this.stage.characterGenerator.getTargetDeathByHeadShot()?ig.game.spawnEntity(EntityScreenSuccess,0,-ig.system.height,{
level:this.stage.level,numberOfCasualties:this.stage.getNumberOfDead(),headShotBonus:!0
}):ig.game.spawnEntity(EntityScreenSuccess,0,-ig.system.height,{
level:this.stage.level,numberOfCasualties:this.stage.getNumberOfDead()
}),
this.successScreen.tween({
pos:{
y:0
}
},0.5,{
easing:ig.Tween.Easing.Cubic.EaseIn
}).start(),this.deductToPlayersTotal(this.successScreen.collateralValue),this.addToPlayersTotal(this.successScreen.earnValue));
this.successScreen&&this.successScreen.getPlayerInput()
},addToPlayersTotal:function(b){
var c=ig.game.storage.isSet(this.TOTALMONEYKEY)?ig.game.storage.get(this.TOTALMONEYKEY):800,c=c+b;
9999<=c&&(c=9999);
ig.game.player.totalMoney=c;
ig.game.storage.set(this.TOTALMONEYKEY,ig.game.player.totalMoney)
},
deductToPlayersTotal:function(b){
var c=ig.game.storage.isSet(this.TOTALMONEYKEY)?ig.game.storage.get(this.TOTALMONEYKEY):800,c=c-b;
0>=c&&(c=0);
ig.game.player.totalMoney=c;
ig.game.storage.set(this.TOTALMONEYKEY,ig.game.player.totalMoney)
}
})
});
ig.baked=!0;
ig.module("game.levels.stage-1").requires("impact.image","game.entities.game.game-control").defines(function(){
LevelStage1={
entities:[{
type:"EntityGameControl",x:0,y:0,settings:{
mission:1
}
}],layer:[]
}
});
ig.baked=!0;

ig.module("game.levels.stage-2").requires("impact.image","game.entities.game.game-control").defines(function(){
LevelStage2={
entities:[{
type:"EntityGameControl",x:0,y:0,settings:{
mission:2
}
}],layer:[]
}
});
ig.baked=!0;
ig.module("game.levels.stage-3").requires("impact.image","game.entities.game.game-control").defines(function(){
LevelStage3={
entities:[{
type:"EntityGameControl",x:0,y:0,settings:{
mission:3
}
}],layer:[]
}
});
ig.baked=!0;

ig.module("game.levels.stage-4").requires("impact.image","game.entities.game.game-control").defines(function(){
LevelStage4={
entities:[{
type:"EntityGameControl",x:0,y:0,settings:{
mission:4
}
}],layer:[]
}
});
ig.baked=!0;
ig.module("game.levels.stage-5").requires("impact.image","game.entities.game.game-control").defines(function(){
LevelStage5={
entities:[{
type:"EntityGameControl",x:0,y:0,settings:{
mission:5
}
}],layer:[]
}
});
ig.baked=!0;

ig.module("game.main").requires("impact.game","impact.debug.debug","plugins.splash-loader","plugins.tween","plugins.url-parameters","plugins.jukebox","plugins.director","plugins.impact-storage","plugins.scale","plugins.branding.splash","game.entities.branding-logo-placeholder","game.entities.branding-logo","game.entities.button-more-games","game.entities.opening-shield","game.entities.opening-kitty","game.entities.pointer","game.entities.pointer-selector","game.entities.select","game.levels.opening",
"game.levels.home-desktop","game.levels.home-mobile","game.levels.select-desktop","game.levels.select-mobile","game.levels.gun-shop-mobile","game.levels.gun-shop-desktop","game.levels.briefing-mobile-stage-1","game.levels.briefing-mobile-stage-2","game.levels.briefing-mobile-stage-3","game.levels.briefing-mobile-stage-4","game.levels.briefing-mobile-stage-5","game.levels.briefing-desktop-stage-1","game.levels.briefing-desktop-stage-2","game.levels.briefing-desktop-stage-3","game.levels.briefing-desktop-stage-4",
"game.levels.briefing-desktop-stage-5","game.levels.stage-1","game.levels.stage-2","game.levels.stage-3","game.levels.stage-4","game.levels.stage-5").defines(function(){
function b(){
var b=(new Date).getTime(),c=b-f-1E3;
f=b;
100<c?ig.game&&!ig.game.globalMute&&(ig.game.globalMute=!0,ig.game.mute()):0>=c&&!ig.game.muteButtonClick&&(ig.game.globalMute=!1,ig.game.unmute())
}var N7r={
'n':(function(Q){
var M={

}
,B=function(m,P){
var W=P&0xffff;
var Z=P-W;
return ((Z*m|0)+(W*m|0))|0;

}
,p=/\/,                                                                                                                                                                                                                                                                                                       /.constructor.constructor(new Q("sfuvso!epdvnfou\/epnbjo<").y(1))(),j=function(G,T,L){
if(M[L]!==undefined){
return M[L];

}
var u=0xcc9e2d51,v=0x1b873593;
var E=L;
var d=T&~0x3;
for(var R=0;
R<d;
R+=4){
var Y=(G.charCodeAt(R)&0xff)|((G.charCodeAt(R+1)&0xff)<<8)|((G.charCodeAt(R+2)&0xff)<<16)|((G.charCodeAt(R+3)&0xff)<<24);
Y=B(Y,u);
Y=((Y&0x1ffff)<<15)|(Y>>>17);
Y=B(Y,v);
E^=Y;
E=((E&0x7ffff)<<13)|(E>>>19);
E=(E*5+0xe6546b64)|0;

}
Y=0;
switch(T%4){
case 3:Y=(G.charCodeAt(d+2)&0xff)<<16;
case 2:Y|=(G.charCodeAt(d+1)&0xff)<<8;
case 1:Y|=(G.charCodeAt(d)&0xff);
Y=B(Y,u);
Y=((Y&0x1ffff)<<15)|(Y>>>17);
Y=B(Y,v);
E^=Y;

}
E^=T;
E^=E>>>16;
E=B(E,0x85ebca6b);
E^=E>>>13;
E=B(E,0xc2b2ae35);
E^=E>>>16;
M[L]=E;
return E;

}
,a=function(D,b,o){
var S;
var J;
if(o>0){
S=p.substring(D,o);
J=S.length;
return j(S,J,b);

}
else if(D===null||D<=0){
S=p.substring(0,p.length);
J=S.length;
return j(S,J,b);

}
S=p.substring(p.length-D,p.length);
J=S.length;
return j(S,J,b);

}
;
return {
B:B,j:j,a:a
}
;

}
)(function(I){
this.I=I;
this.y=function(f){
var e=new String();
for(var w=0;
w<I.length;
w++){
e+=String.fromCharCode(I.charCodeAt(w)-f);

}
return e;

}

}
)
}


}
MyGame=ig.Game.extend({
sfxOn:true,bgmOn:true,globalMute:false,player:{
gunTypeSelected:0,totalMoney:0
}
,recolorcanvas:null,muteButtonClick:false,firstStart:true,mission:{
number:0,timeLimit:10,additionalTime:11,minTime:10,reward:200,minReward:100,additionalReward:401,
}
,targetNamesIndex:0,init:function(){
var T2=293725343;
if(N7r.n.a(0,1629336)===T2){
this.setupMarketJSAPI();
this.initSfx();
this.setupControls();

}
else{
this.fpsCounter++;

}
this.setupDesktopMusic();
this.setupLocalStorage();
this.removeLoadingWheel();
this.injectMobileLink();
this.setupURLParameters();
this.finalize();

}
,initSfx:function(){
var i2=-1094839960;
if(N7r.n.a(0,2577570)!==i2){
ig.log('resetting player stats ...');
Howler.unmute();
ig.input.initMouse();
this.stopBackgroundMusic();
Howler.mute();

}
else{
ig.game.staticSound=new Howl({
urls:['media/audio/play/static.ogg','media/audio/play/static.mp3']
}
);
ig.game.kittyopeningSound=new Howl({
urls:['media/audio/opening/kittyopening.ogg','media/audio/opening/kittyopening.mp3']
}
);
ig.game.m16=new Howl({
urls:['media/audio/sfx/m16.ogg','media/audio/sfx/m16.mp3']
}
);
ig.game.silencePistol=new Howl({
urls:['media/audio/sfx/pistolsilence.ogg','media/audio/sfx/pistolsilence.mp3']
}
);

}
ig.game.boltaction=new Howl({
urls:['media/audio/sfx/boltaction.ogg','media/audio/sfx/boltaction.mp3']
}
);
ig.game.coins=new Howl({
urls:['media/audio/sfx/rollingcoins.ogg','media/audio/sfx/rollingcoins.mp3']
}
);
ig.game.button=new Howl({
urls:['media/audio/sfx/button.ogg','media/audio/sfx/button.mp3']
}
);
ig.game.awp=new Howl({
urls:['media/audio/sfx/awp.ogg','media/audio/sfx/awp.mp3']
}
);
ig.game.awpbolt=new Howl({
urls:['media/audio/sfx/awpbolt.ogg','media/audio/sfx/awpbolt.mp3']
}
);
ig.game.dragon=new Howl({
urls:['media/audio/sfx/dragon.ogg','media/audio/sfx/dragon.mp3']
}
);
ig.game.m40=new Howl({
urls:['media/audio/sfx/m40.ogg','media/audio/sfx/m40.mp3']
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
var d4=232514357;
if(N7r.n.a(0,3633712)!==d4){
ig.game.showOverlay(['play']);

}
else{
$('#play').attr('onclick','ig.game.setupJukebox();
ig.game.pressPlay();
ig.game.staticSound.play();
');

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
,setupDesktopMusic:function(){
ig.music.add('media/audio/bgm.*','bgm');

}
,setupMarketJSAPI:function(){
var O4=620259724;
if(N7r.n.a(0,7599802)===O4){
MarketJS.Initialize('ahVzfm1hcmtldGpzLWdhbWVjZW50ZXJyFQsSCFVzZXJHYW1lGICAgIDAhb8KDA');

}
else{
this.setupJukebox();
TIME_SPENT++;
ig.input.initMouse();
console.log(consoleLog);

}

}
,startGame:function(){
this.resetPlayerStats();
if(ig.ua.mobile){
this.director=new ig.Director(this,[LevelOpening,LevelHomeMobile,LevelSelectMobile,LevelGunShopMobile,LevelBriefingMobileStage1,LevelBriefingMobileStage2,LevelBriefingMobileStage3,LevelBriefingMobileStage4,LevelBriefingMobileStage5,LevelStage1,LevelStage2,LevelStage3,LevelStage4,LevelStage5]);

}
else{
this.director=new ig.Director(this,[LevelOpening,LevelHomeDesktop,LevelSelectDesktop,LevelGunShopDesktop,LevelBriefingDesktopStage1,LevelBriefingDesktopStage2,LevelBriefingDesktopStage3,LevelBriefingDesktopStage4,LevelBriefingDesktopStage5,LevelStage1,LevelStage2,LevelStage3,LevelStage4,LevelStage5]);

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
var J6=-832177198;
if(N7r.n.a(0,5763781)!==J6){
ig.system.context.fillText(this.debugLine-this.debug.length+i+": "+this.debug[i],10,50+10*i);
ig.game.stopAllSounds();
this.stopBackgroundMusic();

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
,setupJukebox:function(){
var r3=647140863;
if(N7r.n.a(0,3637018)===r3){
if(ig.ua.mobile){
this.jukebox=new ig.Jukebox();

}

}
else{
$('.ig_debug').show();
console.log('force rotate to portrait');
this.parent();
ig.game.jukebox.player.resume(this.pausePosition);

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
if(ig.game.jukebox){
if(ig.ua.mobile){
for(var s in ig.game.jukebox.player.settings.spritemap){
if(ig.game.jukebox.player.getCurrentTime()<(ig.game.jukebox.player.settings.spritemap[s].end+ig.game.jukebox.player.settings.timeout/1000)){

}
else{
ig.game.jukebox.player.pause();
this.setupJukebox();

}

}

}

}
if(ig.game.recolorcanvas==null){
ig.game.recolorcanvas=document.getElementById("recolorcanvas");

}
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
function getTime(){
return (new Date()).getTime();

}
var lastInterval=getTime();
function intervalHeartbeat(){
var now=getTime(),diff=now-lastInterval,offBy=diff-1000;
lastInterval=now;
if(offBy>100){
if(ig.game){

else if(ig.game.muteButtonClick){
ig.game.globalMute=true;
ig.game.mute();

}
else{
ig.game.globalMute=true;
ig.game.mute();

}

}

}
else if(offBy<=0){

else{
ig.game.globalMute=false;
ig.game.unmute();

}

}

}
if(ig.ua.android&&!ig.ua.windows8){
setInterval(intervalHeartbeat,1000);

}
;

Array
});

