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
Loading:"LOADING",LogoLine1:'',LogoLine2:'',LogoLine3:"none"
},Game:{
SelectPlayer:"Select Player",Win:"You win!",Lose:"You lose!",Score:"Score",Time:"Time",Easy:[["acha",
0,0],["adipati dolken",0,1],["adul",0,2],["afgan",0,3],["anggika",0,4],["agnes mo",0,5],["ahmad dhani",0,6],["alexa key",0,7],["aliando",0,8],["andre",0,9],["anggun",0,10],["anjasmara",0,11],["ariel tatum",0,12],["ario bayu",0,13],["arumi bachsin",0,14],["atiqah",0,15],["aura kasih",0,16],["ayu tingting",0,17],["ben joshua",0,18],["bcl",0,19],["cak lontong",0,20],["catherine",0,21],["chelsea islan",0,22],["citra kirana",0,23],["deddy corbuzier",0,24],["deddy mizwar",0,25],["denny sumargo",0,26],["dewi persik",
0,27],["dewi sandra",0,28],["dian sastro",0,29],["dinda hauw",0,30],["dude harlino",0,31],["dwi sasono",0,32],["fedi nuril",0,33],["haji bolot",0,34],["herjunot ali",0,35],["iko uwais",1,0]],Medium:[["indro",1,1],["inul",1,2],["isyana",1,3],["iwan fals",1,4],["julie",1,5],["kevin",1,6],["komeng",1,7],["krisdayanti",1,8],["luna maya",1,9],["mad dog",1,10],["mariana",1,11],["maudy ayunda",1,12],["maya estianti",1,13],["melly goeslaw",1,14],["mulan jameela",1,15],["nabilah ratna",1,16],["nabilah syakieb",
1,17],["nagita slavina",1,18],["natasya",1,19],["ariel",1,20],["nia ramadhani",1,21],["nicholas saputra",1,22],["nikita willy",1,23],["nunung",1,24],["olla ramlan",1,25],["parto",1,26],["pevita",1,27],["putri titian",1,28],["raditya dika",1,29],["raffi ahmad",1,30],["raisa",1,31],["raline shah",1,32],["rheza rahadian",1,33],["rhoma irama",1,34],["vj daniel",1,35]],Hard:[["addie ms",2,0],["fatin",2,1],["gita gutawa",2,2],["rianti",2,3],["rio dewanto",2,4],["rossa",2,5],["sandra dewi",2,6],["sekar sari",
2,7],["sherina",2,8],["sule",2,9],["syahrini",2,10],["tamara blezynski",2,11],["tatjana saphira",2,12],["tio pakusadewo",2,13],["titi dj",2,14],["titi kamal",2,15],["tora sudiro",2,16],["tukul",2,17],["vidi aldiano",2,18],["vino",2,19],["yuki kato",2,20]]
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
c+b.MobileAdInGamePreroll2,b=d+b.MobileAdInGamePreroll3,j=Math.floor(100*Math.random());
console.log("seed: ",j);
j<=c?this.selectedOverlayName="MobileAdInGamePreroll":j<=d?this.selectedOverlayName="MobileAdInGamePreroll2":j<=b&&(this.selectedOverlayName="MobileAdInGamePreroll3");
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
var b=_SETTINGS.Ad.Mobile.Header.Rotation.Weight,c=b.MobileAdInGameHeader,d=c+b.MobileAdInGameHeader2,b=d+b.MobileAdInGameHeader3,j=Math.floor(100*Math.random());
console.log("seed: ",j);
j<=c?this.selectedOverlayName="MobileAdInGameHeader":j<=d?this.selectedOverlayName="MobileAdInGameHeader2":
j<=b&&(this.selectedOverlayName="MobileAdInGameHeader3");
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
var b=_SETTINGS.Ad.Mobile.Footer.Rotation.Weight,c=b.MobileAdInGameFooter,d=c+b.MobileAdInGameFooter2,b=d+b.MobileAdInGameFooter3,j=Math.floor(100*Math.random());
console.log("seed: ",j);
j<=c?this.selectedOverlayName="MobileAdInGameFooter":j<=d?this.selectedOverlayName="MobileAdInGameFooter2":
j<=b&&(this.selectedOverlayName="MobileAdInGameFooter3");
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
j=Math.floor(100*Math.random());
console.log("seed: ",j);
j<=c?this.selectedOverlayName="MobileAdInGameEnd":j<=d?this.selectedOverlayName="MobileAdInGameEnd2":j<=b&&(this.selectedOverlayName="MobileAdInGameEnd3");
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
function d(q,b,x){
if(x===c&&1===q.nodeType)if(x="data-"+b.replace(qc,"-$1").toLowerCase(),x=q.getAttribute(x),"string"==typeof x){
try{
x="true"===x?!0:"false"===x?!1:"null"===x?null:+x+""===x?+x:rc.test(x)?g.parseJSON(x):x
}catch(e){

}g.data(q,b,x)
}else x=c;
return x
}function j(q){
for(var b in q)if(!("data"===b&&g.isEmptyObject(q[b]))&&"toJSON"!==b)return!1;
return!0
}function f(){
return!1
}function l(){
return!0
}function p(q){
return!q||!q.parentNode||11===q.parentNode.nodeType
}function s(q,
b){
do q=q[b];
while(q&&1!==q.nodeType);
return q
}function e(q,b,c){
b=b||0;
if(g.isFunction(b))return g.grep(q,function(q,g){
return!!b.call(q,g,q)===c
});
if(b.nodeType)return g.grep(q,function(q){
return q===b===c
});
if("string"==typeof b){
var e=g.grep(q,function(q){
return 1===q.nodeType
});
if(tc.test(b))return g.filter(b,e,!c);
b=g.filter(b,e)
}return g.grep(q,function(q){
return 0<=g.inArray(q,b)===c
})
}function m(q){
var b=sb.split("|");
q=q.createDocumentFragment();
if(q.createElement)for(;
b.length;
)q.createElement(b.pop());

return q
}function n(q,b){
if(1===b.nodeType&&g.hasData(q)){
var c,e,d;
e=g._data(q);
var f=g._data(b,e),v=e.events;
if(v)for(c in delete f.handle,f.events={

},v){
e=0;
for(d=v[c].length;
e<d;
e++)g.event.add(b,c,v[c][e])
}f.data&&(f.data=g.extend({

},f.data))
}
}function r(q,b){
var c;
1===b.nodeType&&(b.clearAttributes&&b.clearAttributes(),b.mergeAttributes&&b.mergeAttributes(q),c=b.nodeName.toLowerCase(),"object"===c?(b.parentNode&&(b.outerHTML=q.outerHTML),g.support.html5Clone&&q.innerHTML&&!g.trim(b.innerHTML)&&
(b.innerHTML=q.innerHTML)):"input"===c&&tb.test(q.type)?(b.defaultChecked=b.checked=q.checked,b.value!==q.value&&(b.value=q.value)):"option"===c?b.selected=q.defaultSelected:"input"===c||"textarea"===c?b.defaultValue=q.defaultValue:"script"===c&&b.text!==q.text&&(b.text=q.text),b.removeAttribute(g.expando))
}function t(q){
return"undefined"!=typeof q.getElementsByTagName?q.getElementsByTagName("*"):"undefined"!=typeof q.querySelectorAll?q.querySelectorAll("*"):[]
}function y(q){
tb.test(q.type)&&(q.defaultChecked=
q.checked)
}function D(q,b){
if(b in q)return b;
for(var c=b.charAt(0).toUpperCase()+b.slice(1),g=b,e=ub.length;
e--;
)if(b=ub[e]+c,b in q)return b;
return g
}function B(q,b){
return q=b||q,"none"===g.css(q,"display")||!g.contains(q.ownerDocument,q)
}function G(q,b){
for(var c,e,d=[],f=0,v=q.length;
f<v;
f++)c=q[f],c.style&&(d[f]=g._data(c,"olddisplay"),b?(!d[f]&&"none"===c.style.display&&(c.style.display=""),""===c.style.display&&B(c)&&(d[f]=g._data(c,"olddisplay",ca(c.nodeName)))):(e=M(c,"display"),!d[f]&&
"none"!==e&&g._data(c,"olddisplay",e)));
for(f=0;
f<v;
f++)if(c=q[f],c.style&&(!b||"none"===c.style.display||""===c.style.display))c.style.display=b?d[f]||"":"none";
return q
}function F(q,b,c){
return(q=uc.exec(b))?Math.max(0,q[1]-(c||0))+(q[2]||"px"):b
}function C(q,b,c,e){
b=c===(e?"border":"content")?4:"width"===b?1:0;
for(var d=0;
4>b;
b+=2)"margin"===c&&(d+=g.css(q,c+da[b],!0)),e?("content"===c&&(d-=parseFloat(M(q,"padding"+da[b]))||0),"margin"!==c&&(d-=parseFloat(M(q,"border"+da[b]+"Width"))||0)):(d+=
parseFloat(M(q,"padding"+da[b]))||0,"padding"!==c&&(d+=parseFloat(M(q,"border"+da[b]+"Width"))||0));
return d
}function Y(q,b,c){
var e="width"===b?q.offsetWidth:q.offsetHeight,d=!0,f=g.support.boxSizing&&"border-box"===g.css(q,"boxSizing");
if(0>=e||null==e){
e=M(q,b);
if(0>e||null==e)e=q.style[b];
if(va.test(e))return e;
d=f&&(g.support.boxSizingReliable||e===q.style[b]);
e=parseFloat(e)||0
}return e+C(q,b,c||(f?"border":"content"),d)+"px"
}function ca(q){
if(Ua[q])return Ua[q];
var b=g("<"+q+">").appendTo(z.body),
c=b.css("display");
b.remove();
if("none"===c||""===c){
ka=z.body.appendChild(ka||g.extend(z.createElement("iframe"),{
frameBorder:0,width:0,height:0
}));
if(!la||!ka.createElement)la=(ka.contentWindow||ka.contentDocument).document,la.write("<!doctype html><html><body>"),la.close();
b=la.body.appendChild(la.createElement(q));
c=M(b,"display");
z.body.removeChild(ka)
}return Ua[q]=c,c
}function H(q,b,c,e){
var d;
if(g.isArray(b))g.each(b,function(b,u){
c||vc.test(q)?e(q,u):H(q+"["+("object"==typeof u?b:"")+"]",
u,c,e)
});
else if(!c&&"object"===g.type(b))for(d in b)H(q+"["+d+"]",b[d],c,e);
else e(q,b)
}function vb(q){
return function(b,c){
"string"!=typeof b&&(c=b,b="*");
var e,d,f=b.toLowerCase().split(ea),v=0,j=f.length;
if(g.isFunction(c))for(;
v<j;
v++)e=f[v],(d=/^\+/.test(e))&&(e=e.substr(1)||"*"),e=q[e]=q[e]||[],e[d?"unshift":"push"](c)
}
}function wa(q,b,x,g,e,d){
e=e||b.dataTypes[0];
d=d||{

};
d[e]=!0;
var v;
e=q[e];
for(var f=0,j=e?e.length:0,m=q===Va;
f<j&&(m||!v);
f++)v=e[f](b,x,g),"string"==typeof v&&(!m||d[v]?v=
c:(b.dataTypes.unshift(v),v=wa(q,b,x,g,v,d)));
return(m||!v)&&!d["*"]&&(v=wa(q,b,x,g,"*",d)),v
}function wb(q,b){
var x,e,d=g.ajaxSettings.flatOptions||{

};
for(x in b)b[x]!==c&&((d[x]?q:e||(e={

}))[x]=b[x]);
e&&g.extend(!0,q,e)
}function xb(){
try{
return new b.XMLHttpRequest
}catch(q){

}
}function yb(){
return setTimeout(function(){
xa=c
},0),xa=g.now()
}function zb(q,b,c){
var e,d=0,f=ya.length,v=g.Deferred().always(function(){
delete j.elem
}),j=function(){
for(var b=xa||yb(),b=Math.max(0,m.startTime+m.duration-b),
c=1-(b/m.duration||0),u=0,x=m.tweens.length;
u<x;
u++)m.tweens[u].run(c);
return v.notifyWith(q,[m,c,b]),1>c&&x?b:(v.resolveWith(q,[m]),!1)
},m=v.promise({
elem:q,props:g.extend({

},b),opts:g.extend(!0,{
specialEasing:{

}
},c),originalProperties:b,originalOptions:c,startTime:xa||yb(),duration:c.duration,tweens:[],createTween:function(b,c){
var u=g.Tween(q,m.opts,b,c,m.opts.specialEasing[b]||m.opts.easing);
return m.tweens.push(u),u
},stop:function(b){
for(var c=0,u=b?m.tweens.length:0;
c<u;
c++)m.tweens[c].run(1);

return b?v.resolveWith(q,[m,b]):v.rejectWith(q,[m,b]),this
}
});
b=m.props;
c=m.opts.specialEasing;
var l,n,r,t;
for(e in b)if(l=g.camelCase(e),n=c[l],r=b[e],g.isArray(r)&&(n=r[1],r=b[e]=r[0]),e!==l&&(b[l]=r,delete b[e]),(t=g.cssHooks[l])&&"expand"in t)for(e in r=t.expand(r),delete b[l],r)e in b||(b[e]=r[e],c[e]=n);
else c[l]=n;
for(;
d<f;
d++)if(e=ya[d].call(m,q,b,m.opts))return e;
var y=m;
g.each(b,function(b,q){
for(var c=(qa[b]||[]).concat(qa["*"]),u=0,x=c.length;
u<x&&!c[u].call(y,b,q);
u++);

});
return g.isFunction(m.opts.start)&&
m.opts.start.call(q,m),g.fx.timer(g.extend(j,{
anim:m,queue:m.opts.queue,elem:q
})),m.progress(m.opts.progress).done(m.opts.done,m.opts.complete).fail(m.opts.fail).always(m.opts.always)
}function O(b,c,x,g,e){
return new O.prototype.init(b,c,x,g,e)
}function za(b,c){
var x,g={
height:b
},e=0;
for(c=c?1:0;
4>e;
e+=2-c)x=da[e],g["margin"+x]=g["padding"+x]=b;
return c&&(g.opacity=g.width=b),g
}function Ab(b){
return g.isWindow(b)?b:9===b.nodeType?b.defaultView||b.parentWindow:!1
}var Bb,Aa,z=b.document,xc=b.location,
yc=b.navigator,zc=b.jQuery,Ac=b.$,Cb=Array.prototype.push,X=Array.prototype.slice,Db=Array.prototype.indexOf,Bc=Object.prototype.toString,Wa=Object.prototype.hasOwnProperty,Xa=String.prototype.trim,g=function(b,c){
return new g.fn.init(b,c,Bb)
},Ba=/[\-+]?(?:\d*\.|)\d+(?:[eE][\-+]?\d+|)/.source,Cc=/\S/,ea=/\s+/,Dc=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,Ec=/^(?:[^#<]*(<[\w\W]+>)[^>]*$|#([\w\-]*)$)/,Eb=/^<(\w+)\s*\/?>(?:<\/\1>|)$/,Fc=/^[\],:{

}\s]*$/,Gc=/(?:^|:|,)(?:\s*\[)+/g,Hc=/\\(?:["\\\/bfnrt]|u[\da-fA-F]{
4
})/g,
Ic=/"[^"\\\r\n]*"|true|false|null|-?(?:\d\d*\.|)\d+(?:[eE][\-+]?\d+|)/g,Jc=/^-ms-/,Kc=/-([\da-z])/gi,Lc=function(b,c){
return(c+"").toUpperCase()
},Ca=function(){
z.addEventListener?(z.removeEventListener("DOMContentLoaded",Ca,!1),g.ready()):"complete"===z.readyState&&(z.detachEvent("onreadystatechange",Ca),g.ready())
},Fb={

};
g.fn=g.prototype={
constructor:g,init:function(b,u,x){
var e,d;
if(!b)return this;
if(b.nodeType)return this.context=this[0]=b,this.length=1,this;
if("string"==typeof b){
"<"===b.charAt(0)&&
">"===b.charAt(b.length-1)&&3<=b.length?e=[null,b,null]:e=Ec.exec(b);
if(e&&(e[1]||!u)){
if(e[1])return u=u instanceof g?u[0]:u,d=u&&u.nodeType?u.ownerDocument||u:z,b=g.parseHTML(e[1],d,!0),Eb.test(e[1])&&g.isPlainObject(u)&&this.attr.call(b,u,!0),g.merge(this,b);
if((u=z.getElementById(e[2]))&&u.parentNode){
if(u.id!==e[2])return x.find(b);
this.length=1;
this[0]=u
}return this.context=z,this.selector=b,this
}return!u||u.jquery?(u||x).find(b):this.constructor(u).find(b)
}return g.isFunction(b)?x.ready(b):
(b.selector!==c&&(this.selector=b.selector,this.context=b.context),g.makeArray(b,this))
},selector:"",jquery:"1.8.2",length:0,size:function(){
return this.length
},toArray:function(){
return X.call(this)
},get:function(b){
return null==b?this.toArray():0>b?this[this.length+b]:this[b]
},pushStack:function(b,c,x){
b=g.merge(this.constructor(),b);
return b.prevObject=this,b.context=this.context,"find"===c?b.selector=this.selector+(this.selector?" ":"")+x:c&&(b.selector=this.selector+"."+c+"("+x+")"),b
},each:function(b,
c){
return g.each(this,b,c)
},ready:function(b){
return g.ready.promise().done(b),this
},eq:function(b){
return b=+b,-1===b?this.slice(b):this.slice(b,b+1)
},first:function(){
return this.eq(0)
},last:function(){
return this.eq(-1)
},slice:function(){
return this.pushStack(X.apply(this,arguments),"slice",X.call(arguments).join(","))
},map:function(b){
return this.pushStack(g.map(this,function(c,x){
return b.call(c,x,c)
}))
},end:function(){
return this.prevObject||this.constructor(null)
},push:Cb,sort:[].sort,splice:[].splice
};

g.fn.init.prototype=g.fn;
g.extend=g.fn.extend=function(){
var b,u,x,e,d,f,v=arguments[0]||{

},m=1,j=arguments.length,l=!1;
"boolean"==typeof v&&(l=v,v=arguments[1]||{

},m=2);
"object"!=typeof v&&!g.isFunction(v)&&(v={

});
for(j===m&&(v=this,--m);
m<j;
m++)if(null!=(b=arguments[m]))for(u in b)x=v[u],e=b[u],v!==e&&(l&&e&&(g.isPlainObject(e)||(d=g.isArray(e)))?(d?(d=!1,f=x&&g.isArray(x)?x:[]):f=x&&g.isPlainObject(x)?x:{

},v[u]=g.extend(l,f,e)):e!==c&&(v[u]=e));
return v
};
g.extend({
noConflict:function(q){
return b.$===
g&&(b.$=Ac),q&&b.jQuery===g&&(b.jQuery=zc),g
},isReady:!1,readyWait:1,holdReady:function(b){
b?g.readyWait++:g.ready(!0)
},ready:function(b){
if(!(!0===b?--g.readyWait:g.isReady)){
if(!z.body)return setTimeout(g.ready,1);
g.isReady=!0;
!0!==b&&0<--g.readyWait||(Aa.resolveWith(z,[g]),g.fn.trigger&&g(z).trigger("ready").off("ready"))
}
},isFunction:function(b){
return"function"===g.type(b)
},isArray:Array.isArray||function(b){
return"array"===g.type(b)
},isWindow:function(b){
return null!=b&&b==b.window
},isNumeric:function(b){
return!isNaN(parseFloat(b))&&
isFinite(b)
},type:function(b){
return null==b?String(b):Fb[Bc.call(b)]||"object"
},isPlainObject:function(b){
if(!b||"object"!==g.type(b)||b.nodeType||g.isWindow(b))return!1;
try{
if(b.constructor&&!Wa.call(b,"constructor")&&!Wa.call(b.constructor.prototype,"isPrototypeOf"))return!1
}catch(u){
return!1
}for(var x in b);
return x===c||Wa.call(b,x)
},isEmptyObject:function(b){
for(var c in b)return!1;
return!0
},error:function(b){
throw Error(b);

},parseHTML:function(b,c,x){
var e;
return!b||"string"!=typeof b?null:
("boolean"==typeof c&&(x=c,c=0),c=c||z,(e=Eb.exec(b))?[c.createElement(e[1])]:(e=g.buildFragment([b],c,x?null:[]),g.merge([],(e.cacheable?g.clone(e.fragment):e.fragment).childNodes)))
},parseJSON:function(q){
if(!q||"string"!=typeof q)return null;
q=g.trim(q);
if(b.JSON&&b.JSON.parse)return b.JSON.parse(q);
if(Fc.test(q.replace(Hc,"@").replace(Ic,"]").replace(Gc,"")))return(new Function("return "+q))();
g.error("Invalid JSON: "+q)
},parseXML:function(q){
var u,x;
if(!q||"string"!=typeof q)return null;
try{
b.DOMParser?
(x=new DOMParser,u=x.parseFromString(q,"text/xml")):(u=new ActiveXObject("Microsoft.XMLDOM"),u.async="false",u.loadXML(q))
}catch(e){
u=c
}return(!u||!u.documentElement||u.getElementsByTagName("parsererror").length)&&g.error("Invalid XML: "+q),u
},noop:function(){

},globalEval:function(q){
q&&Cc.test(q)&&(b.execScript||function(q){
b.eval.call(b,q)
})(q)
},camelCase:function(b){
return b.replace(Jc,"ms-").replace(Kc,Lc)
},nodeName:function(b,c){
return b.nodeName&&b.nodeName.toLowerCase()===c.toLowerCase()
},
each:function(b,u,x){
var e,d=0,f=b.length,v=f===c||g.isFunction(b);
if(x)if(v)for(e in b){
if(!1===u.apply(b[e],x))break
}else for(;
d<f&&!1!==u.apply(b[d++],x);
);
else if(v)for(e in b){
if(!1===u.call(b[e],e,b[e]))break
}else for(;
d<f&&!1!==u.call(b[d],d,b[d++]);
);
return b
},trim:Xa&&!Xa.call("\ufeff\u00a0")?function(b){
return null==b?"":Xa.call(b)
}:function(b){
return null==b?"":(b+"").replace(Dc,"")
},makeArray:function(b,c){
var x,e=c||[];
return null!=b&&(x=g.type(b),null==b.length||"string"===x||"function"===
x||"regexp"===x||g.isWindow(b)?Cb.call(e,b):g.merge(e,b)),e
},inArray:function(b,c,x){
var e;
if(c){
if(Db)return Db.call(c,b,x);
e=c.length;
for(x=x?0>x?Math.max(0,e+x):x:0;
x<e;
x++)if(x in c&&c[x]===b)return x
}return-1
},merge:function(b,u){
var x=u.length,e=b.length,g=0;
if("number"==typeof x)for(;
g<x;
g++)b[e++]=u[g];
else for(;
u[g]!==c;
)b[e++]=u[g++];
return b.length=e,b
},grep:function(b,c,x){
var e,g=[],d=0,f=b.length;
for(x=!!x;
d<f;
d++)e=!!c(b[d],d),x!==e&&g.push(b[d]);
return g
},map:function(b,u,e){
var d,
f,m=[],v=0,j=b.length;
if(b instanceof g||j!==c&&"number"==typeof j&&(0<j&&b[0]&&b[j-1]||0===j||g.isArray(b)))for(;
v<j;
v++)d=u(b[v],v,e),null!=d&&(m[m.length]=d);
else for(f in b)d=u(b[f],f,e),null!=d&&(m[m.length]=d);
return m.concat.apply([],m)
},guid:1,proxy:function(b,u){
var e,d,f;
return"string"==typeof u&&(e=b[u],u=b,b=e),g.isFunction(b)?(d=X.call(arguments,2),f=function(){
return b.apply(u,d.concat(X.call(arguments)))
},f.guid=b.guid=b.guid||g.guid++,f):c
},access:function(b,u,e,d,f,m,v){
var j,l=null==
e,n=0,r=b.length;
if(e&&"object"==typeof e){
for(n in e)g.access(b,u,n,e[n],1,m,d);
f=1
}else if(d!==c){
j=v===c&&g.isFunction(d);
l&&(j?(j=u,u=function(b,q,c){
return j.call(g(b),c)
}):(u.call(b,d),u=null));
if(u)for(;
n<r;
n++)u(b[n],e,j?d.call(b[n],n,u(b[n],e)):d,v);
f=1
}return f?b:l?u.call(b):r?u(b[0],e):m
},now:function(){
return(new Date).getTime()
}
});
g.ready.promise=function(q){
if(!Aa)if(Aa=g.Deferred(),"complete"===z.readyState)setTimeout(g.ready,1);
else if(z.addEventListener)z.addEventListener("DOMContentLoaded",
Ca,!1),b.addEventListener("load",g.ready,!1);
else{
z.attachEvent("onreadystatechange",Ca);
b.attachEvent("onload",g.ready);
var c=!1;
try{
c=null==b.frameElement&&z.documentElement
}catch(e){

}c&&c.doScroll&&function sc(){
if(!g.isReady){
try{
c.doScroll("left")
}catch(b){
return setTimeout(sc,50)
}g.ready()
}
}()
}return Aa.promise(q)
};
g.each("Boolean Number String Function Array Date RegExp Object".split(" "),function(b,c){
Fb["[object "+c+"]"]=c.toLowerCase()
});
Bb=g(z);
var Gb={

};
g.Callbacks=function(b){
var u;
if("string"==
typeof b){
if(!(u=Gb[b])){
u=b;
var e=Gb[u]={

};
u=(g.each(u.split(ea),function(b,q){
e[q]=!0
}),e)
}
}else u=g.extend({

},b);
b=u;
var d,f,m,v,j,l,n=[],r=!b.once&&[],t=function(c){
d=b.memory&&c;
f=!0;
l=v||0;
v=0;
j=n.length;
for(m=!0;
n&&l<j;
l++)if(!1===n[l].apply(c[0],c[1])&&b.stopOnFalse){
d=!1;
break
}m=!1;
n&&(r?r.length&&t(r.shift()):d?n=[]:y.disable())
},y={
add:function(){
if(n){
var c=n.length;
(function wc(c){
g.each(c,function(c,u){
var e=g.type(u);
"function"===e&&(!b.unique||!y.has(u))?n.push(u):u&&u.length&&"string"!==
e&&wc(u)
})
})(arguments);
m?j=n.length:d&&(v=c,t(d))
}return this
},remove:function(){
return n&&g.each(arguments,function(b,q){
for(var c;
-1<(c=g.inArray(q,n,c));
)n.splice(c,1),m&&(c<=j&&j--,c<=l&&l--)
}),this
},has:function(b){
return-1<g.inArray(b,n)
},empty:function(){
return n=[],this
},disable:function(){
return n=r=d=c,this
},disabled:function(){
return!n
},lock:function(){
return r=c,d||y.disable(),this
},locked:function(){
return!r
},fireWith:function(b,q){
return q=q||[],q=[b,q.slice?q.slice():q],n&&(!f||r)&&
(m?r.push(q):t(q)),this
},fire:function(){
return y.fireWith(this,arguments),this
},fired:function(){
return!!f
}
};
return y
};
g.extend({
Deferred:function(b){
var c=[["resolve","done",g.Callbacks("once memory"),"resolved"],["reject","fail",g.Callbacks("once memory"),"rejected"],["notify","progress",g.Callbacks("memory")]],e="pending",d={
state:function(){
return e
},always:function(){
return f.done(arguments).fail(arguments),this
},then:function(){
var b=arguments;
return g.Deferred(function(q){
g.each(c,function(c,
u){
var e=u[0],x=b[c];
f[u[1]](g.isFunction(x)?function(){
var b=x.apply(this,arguments);
b&&g.isFunction(b.promise)?b.promise().done(q.resolve).fail(q.reject).progress(q.notify):q[e+"With"](this===f?q:this,[b])
}:q[e])
});
b=null
}).promise()
},promise:function(b){
return null!=b?g.extend(b,d):d
}
},f={

};
return d.pipe=d.then,g.each(c,function(b,q){
var g=q[2],m=q[3];
d[q[1]]=g.add;
m&&g.add(function(){
e=m
},c[b^1][2].disable,c[2][2].lock);
f[q[0]]=g.fire;
f[q[0]+"With"]=g.fireWith
}),d.promise(f),b&&b.call(f,f),f
},
when:function(b){
var c=0,e=X.call(arguments),d=e.length,f=1!==d||b&&g.isFunction(b.promise)?d:0,m=1===f?b:g.Deferred(),v=function(b,q,c){
return function(u){
q[b]=this;
c[b]=1<arguments.length?X.call(arguments):u;
c===j?m.notifyWith(q,c):--f||m.resolveWith(q,c)
}
},j,l,n;
if(1<d){
j=Array(d);
l=Array(d);
for(n=Array(d);
c<d;
c++)e[c]&&g.isFunction(e[c].promise)?e[c].promise().done(v(c,n,e)).fail(m.reject).progress(v(c,l,j)):--f
}return f||m.resolveWith(n,e),m.promise()
}
});
var Mc=g,Ya,L,Da,fa,Ea,Fa,Q,ga,Ga,Za,
ra,Hb,I=z.createElement("div");
I.setAttribute("className","t");
I.innerHTML="  <link/><table></table><a href='/a'>a</a><input type='checkbox'/>";
Da=I.getElementsByTagName("*");
fa=I.getElementsByTagName("a")[0];
fa.style.cssText="top:1px;
float:left;
opacity:.5";
if(!Da||!Da.length)Ya={

};
else{
Ea=z.createElement("select");
Fa=Ea.appendChild(z.createElement("option"));
Q=I.getElementsByTagName("input")[0];
L={
leadingWhitespace:3===I.firstChild.nodeType,tbody:!I.getElementsByTagName("tbody").length,htmlSerialize:!!I.getElementsByTagName("link").length,
style:/top/.test(fa.getAttribute("style")),hrefNormalized:"/a"===fa.getAttribute("href"),opacity:/^0.5/.test(fa.style.opacity),cssFloat:!!fa.style.cssFloat,checkOn:"on"===Q.value,optSelected:Fa.selected,getSetAttribute:"t"!==I.className,enctype:!!z.createElement("form").enctype,html5Clone:"<:nav></:nav>"!==z.createElement("nav").cloneNode(!0).outerHTML,boxModel:"CSS1Compat"===z.compatMode,submitBubbles:!0,changeBubbles:!0,focusinBubbles:!1,deleteExpando:!0,noCloneEvent:!0,inlineBlockNeedsLayout:!1,
shrinkWrapBlocks:!1,reliableMarginRight:!0,boxSizingReliable:!0,pixelPosition:!1
};
Q.checked=!0;
L.noCloneChecked=Q.cloneNode(!0).checked;
Ea.disabled=!0;
L.optDisabled=!Fa.disabled;
try{
delete I.test
}catch(Od){
L.deleteExpando=!1
}!I.addEventListener&&I.attachEvent&&I.fireEvent&&(I.attachEvent("onclick",Hb=function(){
L.noCloneEvent=!1
}),I.cloneNode(!0).fireEvent("onclick"),I.detachEvent("onclick",Hb));
Q=z.createElement("input");
Q.value="t";
Q.setAttribute("type","radio");
L.radioValue="t"===Q.value;
Q.setAttribute("checked",
"checked");
Q.setAttribute("name","t");
I.appendChild(Q);
ga=z.createDocumentFragment();
ga.appendChild(I.lastChild);
L.checkClone=ga.cloneNode(!0).cloneNode(!0).lastChild.checked;
L.appendChecked=Q.checked;
ga.removeChild(Q);
ga.appendChild(I);
if(I.attachEvent)for(Za in{
submit:!0,change:!0,focusin:!0
})Ga="on"+Za,(ra=Ga in I)||(I.setAttribute(Ga,"return;
"),ra="function"==typeof I[Ga]),L[Za+"Bubbles"]=ra;
Ya=(g(function(){
var q,c,e,g,d=z.getElementsByTagName("body")[0];
d&&(q=z.createElement("div"),q.style.cssText=
"visibility:hidden;
border:0;
width:0;
height:0;
position:static;
top:0;
margin-top:1px",d.insertBefore(q,d.firstChild),c=z.createElement("div"),q.appendChild(c),c.innerHTML="<table><tr><td></td><td>t</td></tr></table>",e=c.getElementsByTagName("td"),e[0].style.cssText="padding:0;
margin:0;
border:0;
display:none",ra=0===e[0].offsetHeight,e[0].style.display="",e[1].style.display="none",L.reliableHiddenOffsets=ra&&0===e[0].offsetHeight,c.innerHTML="",c.style.cssText="box-sizing:border-box;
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
L.boxSizing=4===c.offsetWidth,L.doesNotIncludeMarginInBodyOffset=1!==d.offsetTop,b.getComputedStyle&&(L.pixelPosition="1%"!==(b.getComputedStyle(c,null)||{

}).top,L.boxSizingReliable="4px"===(b.getComputedStyle(c,null)||{
width:"4px"
}).width,g=z.createElement("div"),g.style.cssText=c.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
",g.style.marginRight=g.style.width="0",c.style.width="1px",c.appendChild(g),L.reliableMarginRight=!parseFloat((b.getComputedStyle(g,null)||{

}).marginRight)),
"undefined"!=typeof c.style.zoom&&(c.innerHTML="",c.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
width:1px;
padding:1px;
display:inline;
zoom:1",L.inlineBlockNeedsLayout=3===c.offsetWidth,c.style.display="block",c.style.overflow="visible",c.innerHTML="<div></div>",c.firstChild.style.width="5px",L.shrinkWrapBlocks=3!==c.offsetWidth,q.style.zoom=1),d.removeChild(q))
}),ga.removeChild(I),Da=fa=Ea=Fa=Q=ga=I=null,L)
}Mc.support=Ya;
var rc=/(?:\{
[\s\S]*\
}|\[[\s\S]*\])$/,qc=/([A-Z])/g;

g.extend({
cache:{

},deletedIds:[],uuid:0,expando:"jQuery"+(g.fn.jquery+Math.random()).replace(/\D/g,""),noData:{
embed:!0,object:"clsid:D27CDB6E-AE6D-11cf-96B8-444553540000",applet:!0
},hasData:function(b){
return b=b.nodeType?g.cache[b[g.expando]]:b[g.expando],!!b&&!j(b)
},data:function(b,u,e,d){
if(g.acceptData(b)){
var f,m,v=g.expando,j="string"==typeof u,l=b.nodeType,n=l?g.cache:b,r=l?b[v]:b[v]&&v;
if(r&&n[r]&&(d||n[r].data)||!(j&&e===c)){
r||(l?b[v]=r=g.deletedIds.pop()||g.guid++:r=v);
n[r]||(n[r]={

},
l||(n[r].toJSON=g.noop));
if("object"==typeof u||"function"==typeof u)d?n[r]=g.extend(n[r],u):n[r].data=g.extend(n[r].data,u);
return f=n[r],d||(f.data||(f.data={

}),f=f.data),e!==c&&(f[g.camelCase(u)]=e),j?(m=f[u],null==m&&(m=f[g.camelCase(u)])):m=f,m
}
}
},removeData:function(b,c,e){
if(g.acceptData(b)){
var d,f,m,v=b.nodeType,n=v?g.cache:b,l=v?b[g.expando]:g.expando;
if(n[l]){
if(c&&(d=e?n[l]:n[l].data)){
g.isArray(c)||(c in d?c=[c]:(c=g.camelCase(c),c in d?c=[c]:c=c.split(" ")));
f=0;
for(m=c.length;
f<m;
f++)delete d[c[f]];

if(!(e?j:g.isEmptyObject)(d))return
}if(e||!(delete n[l].data,!j(n[l])))v?g.cleanData([b],!0):g.support.deleteExpando||n!=n.window?delete n[l]:n[l]=null
}
}
},_data:function(b,c,e){
return g.data(b,c,e,!0)
},acceptData:function(b){
var c=b.nodeName&&g.noData[b.nodeName.toLowerCase()];
return!c||!0!==c&&b.getAttribute("classid")===c
}
});
g.fn.extend({
data:function(b,u){
var e,f,m,j,v,n=this[0],l=0,r=null;
if(b===c){
if(this.length&&(r=g.data(n),1===n.nodeType&&!g._data(n,"parsedAttrs"))){
m=n.attributes;
for(v=m.length;
l<
v;
l++)j=m[l].name,j.indexOf("data-")||(j=g.camelCase(j.substring(5)),d(n,j,r[j]));
g._data(n,"parsedAttrs",!0)
}return r
}return"object"==typeof b?this.each(function(){
g.data(this,b)
}):(e=b.split(".",2),e[1]=e[1]?"."+e[1]:"",f=e[1]+"!",g.access(this,function(u){
if(u===c)return r=this.triggerHandler("getData"+f,[e[0]]),r===c&&n&&(r=g.data(n,b),r=d(n,b,r)),r===c&&e[1]?this.data(e[0]):r;
e[1]=u;
this.each(function(){
var c=g(this);
c.triggerHandler("setData"+f,e);
g.data(this,b,u);
c.triggerHandler("changeData"+
f,e)
})
},null,u,1<arguments.length,null,!1))
},removeData:function(b){
return this.each(function(){
g.removeData(this,b)
})
}
});
g.extend({
queue:function(b,c,e){
var d;
if(b)return c=(c||"fx")+"queue",d=g._data(b,c),e&&(!d||g.isArray(e)?d=g._data(b,c,g.makeArray(e)):d.push(e)),d||[]
},dequeue:function(b,c){
c=c||"fx";
var e=g.queue(b,c),d=e.length,f=e.shift(),m=g._queueHooks(b,c),v=function(){
g.dequeue(b,c)
};
"inprogress"===f&&(f=e.shift(),d--);
f&&("fx"===c&&e.unshift("inprogress"),delete m.stop,f.call(b,v,m));

!d&&m&&m.empty.fire()
},_queueHooks:function(b,c){
var e=c+"queueHooks";
return g._data(b,e)||g._data(b,e,{
empty:g.Callbacks("once memory").add(function(){
g.removeData(b,c+"queue",!0);
g.removeData(b,e,!0)
})
})
}
});
g.fn.extend({
queue:function(b,u){
var e=2;
return"string"!=typeof b&&(u=b,b="fx",e--),arguments.length<e?g.queue(this[0],b):u===c?this:this.each(function(){
var c=g.queue(this,b,u);
g._queueHooks(this,b);
"fx"===b&&"inprogress"!==c[0]&&g.dequeue(this,b)
})
},dequeue:function(b){
return this.each(function(){
g.dequeue(this,
b)
})
},delay:function(b,c){
return b=g.fx?g.fx.speeds[b]||b:b,c=c||"fx",this.queue(c,function(c,u){
var e=setTimeout(c,b);
u.stop=function(){
clearTimeout(e)
}
})
},clearQueue:function(b){
return this.queue(b||"fx",[])
},promise:function(b,u){
var e,d=1,f=g.Deferred(),m=this,v=this.length,j=function(){
--d||f.resolveWith(m,[m])
};
"string"!=typeof b&&(u=b,b=c);
for(b=b||"fx";
v--;
)(e=g._data(m[v],b+"queueHooks"))&&e.empty&&(d++,e.empty.add(j));
return j(),f.promise(u)
}
});
var Z,Ib,Jb,Kb=/[\t\r\n]/g,Nc=/\r/g,Oc=/^(?:button|input)$/i,
Pc=/^(?:button|input|object|select|textarea)$/i,Qc=/^a(?:rea|)$/i,Lb=/^(?:autofocus|autoplay|async|checked|controls|defer|disabled|hidden|loop|multiple|open|readonly|required|scoped|selected)$/i,Mb=g.support.getSetAttribute;
g.fn.extend({
attr:function(b,c){
return g.access(this,g.attr,b,c,1<arguments.length)
},removeAttr:function(b){
return this.each(function(){
g.removeAttr(this,b)
})
},prop:function(b,c){
return g.access(this,g.prop,b,c,1<arguments.length)
},removeProp:function(b){
return b=g.propFix[b]||
b,this.each(function(){
try{
this[b]=c,delete this[b]
}catch(u){

}
})
},addClass:function(b){
var c,e,d,f,m,v,j;
if(g.isFunction(b))return this.each(function(c){
g(this).addClass(b.call(this,c,this.className))
});
if(b&&"string"==typeof b){
c=b.split(ea);
e=0;
for(d=this.length;
e<d;
e++)if(f=this[e],1===f.nodeType)if(!f.className&&1===c.length)f.className=b;
else{
m=" "+f.className+" ";
v=0;
for(j=c.length;
v<j;
v++)0>m.indexOf(" "+c[v]+" ")&&(m+=c[v]+" ");
f.className=g.trim(m)
}
}return this
},removeClass:function(b){
var u,
e,d,f,m,v,j;
if(g.isFunction(b))return this.each(function(c){
g(this).removeClass(b.call(this,c,this.className))
});
if(b&&"string"==typeof b||b===c){
u=(b||"").split(ea);
v=0;
for(j=this.length;
v<j;
v++)if(d=this[v],1===d.nodeType&&d.className){
e=(" "+d.className+" ").replace(Kb," ");
f=0;
for(m=u.length;
f<m;
f++)for(;
0<=e.indexOf(" "+u[f]+" ");
)e=e.replace(" "+u[f]+" "," ");
d.className=b?g.trim(e):""
}
}return this
},toggleClass:function(b,c){
var e=typeof b,d="boolean"==typeof c;
return g.isFunction(b)?this.each(function(e){
g(this).toggleClass(b.call(this,
e,this.className,c),c)
}):this.each(function(){
if("string"===e)for(var f,m=0,v=g(this),j=c,n=b.split(ea);
f=n[m++];
)j=d?j:!v.hasClass(f),v[j?"addClass":"removeClass"](f);
else if("undefined"===e||"boolean"===e)this.className&&g._data(this,"__className__",this.className),this.className=this.className||!1===b?"":g._data(this,"__className__")||""
})
},hasClass:function(b){
b=" "+b+" ";
for(var c=0,e=this.length;
c<e;
c++)if(1===this[c].nodeType&&0<=(" "+this[c].className+" ").replace(Kb," ").indexOf(b))return!0;

return!1
},val:function(b){
var e,d,f,m=this[0];
if(arguments.length)return f=g.isFunction(b),this.each(function(d){
var x,m=g(this);
if(1===this.nodeType&&(f?x=b.call(this,d,m.val()):x=b,null==x?x="":"number"==typeof x?x+="":g.isArray(x)&&(x=g.map(x,function(b){
return null==b?"":b+""
})),e=g.valHooks[this.type]||g.valHooks[this.nodeName.toLowerCase()],!e||!("set"in e)||e.set(this,x,"value")===c))this.value=x
});
if(m)return e=g.valHooks[m.type]||g.valHooks[m.nodeName.toLowerCase()],e&&"get"in e&&(d=e.get(m,
"value"))!==c?d:(d=m.value,"string"==typeof d?d.replace(Nc,""):null==d?"":d)
}
});
g.extend({
valHooks:{
option:{
get:function(b){
var c=b.attributes.value;
return!c||c.specified?b.value:b.text
}
},select:{
get:function(b){
var c,e,d=b.selectedIndex,f=[],m=b.options,j="select-one"===b.type;
if(0>d)return null;
b=j?d:0;
for(e=j?d+1:m.length;
b<e;
b++)if(c=m[b],c.selected&&(g.support.optDisabled?!c.disabled:null===c.getAttribute("disabled"))&&(!c.parentNode.disabled||!g.nodeName(c.parentNode,"optgroup"))){
c=g(c).val();

if(j)return c;
f.push(c)
}return j&&!f.length&&m.length?g(m[d]).val():f
},set:function(b,c){
var e=g.makeArray(c);
return g(b).find("option").each(function(){
this.selected=0<=g.inArray(g(this).val(),e)
}),e.length||(b.selectedIndex=-1),e
}
}
},attrFn:{

},attr:function(b,e,d,f){
var m,j,v=b.nodeType;
if(b&&!(3===v||8===v||2===v)){
if(f&&g.isFunction(g.fn[e]))return g(b)[e](d);
if("undefined"==typeof b.getAttribute)return g.prop(b,e,d);
(f=1!==v||!g.isXMLDoc(b))&&(e=e.toLowerCase(),j=g.attrHooks[e]||(Lb.test(e)?Ib:
Z));
if(d!==c){
if(null===d){
g.removeAttr(b,e);
return
}return j&&"set"in j&&f&&(m=j.set(b,d,e))!==c?m:(b.setAttribute(e,d+""),d)
}return j&&"get"in j&&f&&null!==(m=j.get(b,e))?m:(m=b.getAttribute(e),null===m?c:m)
}
},removeAttr:function(b,c){
var e,d,f,m,j=0;
if(c&&1===b.nodeType)for(d=c.split(ea);
j<d.length;
j++)(f=d[j])&&(e=g.propFix[f]||f,m=Lb.test(f),m||g.attr(b,f,""),b.removeAttribute(Mb?f:e),m&&e in b&&(b[e]=!1))
},attrHooks:{
type:{
set:function(b,c){
if(Oc.test(b.nodeName)&&b.parentNode)g.error("type property can't be changed");

else if(!g.support.radioValue&&"radio"===c&&g.nodeName(b,"input")){
var e=b.value;
return b.setAttribute("type",c),e&&(b.value=e),c
}
}
},value:{
get:function(b,c){
return Z&&g.nodeName(b,"button")?Z.get(b,c):c in b?b.value:null
},set:function(b,c,e){
if(Z&&g.nodeName(b,"button"))return Z.set(b,c,e);
b.value=c
}
}
},propFix:{
tabindex:"tabIndex",readonly:"readOnly","for":"htmlFor","class":"className",maxlength:"maxLength",cellspacing:"cellSpacing",cellpadding:"cellPadding",rowspan:"rowSpan",colspan:"colSpan",usemap:"useMap",
frameborder:"frameBorder",contenteditable:"contentEditable"
},prop:function(b,e,d){
var f,m,j,v=b.nodeType;
if(b&&!(3===v||8===v||2===v))return j=1!==v||!g.isXMLDoc(b),j&&(e=g.propFix[e]||e,m=g.propHooks[e]),d!==c?m&&"set"in m&&(f=m.set(b,d,e))!==c?f:b[e]=d:m&&"get"in m&&null!==(f=m.get(b,e))?f:b[e]
},propHooks:{
tabIndex:{
get:function(b){
var e=b.getAttributeNode("tabindex");
return e&&e.specified?parseInt(e.value,10):Pc.test(b.nodeName)||Qc.test(b.nodeName)&&b.href?0:c
}
}
}
});
Ib={
get:function(b,e){
var d,
f=g.prop(b,e);
return!0===f||"boolean"!=typeof f&&(d=b.getAttributeNode(e))&&!1!==d.nodeValue?e.toLowerCase():c
},set:function(b,c,e){
var d;
return!1===c?g.removeAttr(b,e):(d=g.propFix[e]||e,d in b&&(b[d]=!0),b.setAttribute(e,e.toLowerCase())),e
}
};
Mb||(Jb={
name:!0,id:!0,coords:!0
},Z=g.valHooks.button={
get:function(b,e){
var d;
return d=b.getAttributeNode(e),d&&(Jb[e]?""!==d.value:d.specified)?d.value:c
},set:function(b,c,e){
var d=b.getAttributeNode(e);
return d||(d=z.createAttribute(e),b.setAttributeNode(d)),
d.value=c+""
}
},g.each(["width","height"],function(b,c){
g.attrHooks[c]=g.extend(g.attrHooks[c],{
set:function(b,q){
if(""===q)return b.setAttribute(c,"auto"),q
}
})
}),g.attrHooks.contenteditable={
get:Z.get,set:function(b,c,e){
""===c&&(c="false");
Z.set(b,c,e)
}
});
g.support.hrefNormalized||g.each(["href","src","width","height"],function(b,e){
g.attrHooks[e]=g.extend(g.attrHooks[e],{
get:function(b){
b=b.getAttribute(e,2);
return null===b?c:b
}
})
});
g.support.style||(g.attrHooks.style={
get:function(b){
return b.style.cssText.toLowerCase()||
c
},set:function(b,c){
return b.style.cssText=c+""
}
});
g.support.optSelected||(g.propHooks.selected=g.extend(g.propHooks.selected,{
get:function(b){
b=b.parentNode;
return b&&(b.selectedIndex,b.parentNode&&b.parentNode.selectedIndex),null
}
}));
g.support.enctype||(g.propFix.enctype="encoding");
g.support.checkOn||g.each(["radio","checkbox"],function(){
g.valHooks[this]={
get:function(b){
return null===b.getAttribute("value")?"on":b.value
}
}
});
g.each(["radio","checkbox"],function(){
g.valHooks[this]=g.extend(g.valHooks[this],
{
set:function(b,c){
if(g.isArray(c))return b.checked=0<=g.inArray(g(b).val(),c)
}
})
});
var $a=/^(?:textarea|input|select)$/i,Nb=/^([^\.]*|)(?:\.(.+)|)$/,Rc=/(?:^|\s)hover(\.\S+|)\b/,Sc=/^key/,Tc=/^(?:mouse|contextmenu)|click/,Ob=/^(?:focusinfocus|focusoutblur)$/,Pb=function(b){
return g.event.special.hover?b:b.replace(Rc,"mouseenter$1 mouseleave$1")
};
g.event={
add:function(b,e,d,f,m){
var j,v,n,l,r,t,y,p,s;
if(!(3===b.nodeType||8===b.nodeType||!e||!d||!(j=g._data(b)))){
d.handler&&(y=d,d=y.handler,m=y.selector);

d.guid||(d.guid=g.guid++);
(n=j.events)||(j.events=n={

});
(v=j.handle)||(j.handle=v=function(b){
return"undefined"!=typeof g&&(!b||g.event.triggered!==b.type)?g.event.dispatch.apply(v.elem,arguments):c
},v.elem=b);
e=g.trim(Pb(e)).split(" ");
for(j=0;
j<e.length;
j++){
l=Nb.exec(e[j])||[];
r=l[1];
t=(l[2]||"").split(".").sort();
s=g.event.special[r]||{

};
r=(m?s.delegateType:s.bindType)||r;
s=g.event.special[r]||{

};
l=g.extend({
type:r,origType:l[1],data:f,handler:d,guid:d.guid,selector:m,needsContext:m&&g.expr.match.needsContext.test(m),
namespace:t.join(".")
},y);
p=n[r];
if(!p&&(p=n[r]=[],p.delegateCount=0,!s.setup||!1===s.setup.call(b,f,t,v)))b.addEventListener?b.addEventListener(r,v,!1):b.attachEvent&&b.attachEvent("on"+r,v);
s.add&&(s.add.call(b,l),l.handler.guid||(l.handler.guid=d.guid));
m?p.splice(p.delegateCount++,0,l):p.push(l);
g.event.global[r]=!0
}b=null
}
},global:{

},remove:function(b,c,e,d,f){
var m,j,n,l,r,t,y,p,s,D,z=g.hasData(b)&&g._data(b);
if(z&&(y=z.events)){
c=g.trim(Pb(c||"")).split(" ");
for(m=0;
m<c.length;
m++)if(j=Nb.exec(c[m])||
[],n=l=j[1],j=j[2],n){
p=g.event.special[n]||{

};
n=(d?p.delegateType:p.bindType)||n;
s=y[n]||[];
r=s.length;
j=j?RegExp("(^|\\.)"+j.split(".").sort().join("\\.(?:.*\\.|)")+"(\\.|$)"):null;
for(t=0;
t<s.length;
t++)D=s[t],(f||l===D.origType)&&(!e||e.guid===D.guid)&&(!j||j.test(D.namespace))&&(!d||d===D.selector||"**"===d&&D.selector)&&(s.splice(t--,1),D.selector&&s.delegateCount--,p.remove&&p.remove.call(b,D));
0===s.length&&r!==s.length&&((!p.teardown||!1===p.teardown.call(b,j,z.handle))&&g.removeEvent(b,
n,z.handle),delete y[n])
}else for(n in y)g.event.remove(b,n+c[m],e,d,!0);
g.isEmptyObject(y)&&(delete z.handle,g.removeData(b,"events",!0))
}
},customEvent:{
getData:!0,setData:!0,changeData:!0
},trigger:function(q,e,d,f){
if(!d||3!==d.nodeType&&8!==d.nodeType){
var m,j,v,n,l,r,t,y=q.type||q;
n=[];
if(!Ob.test(y+g.event.triggered)&&(0<=y.indexOf("!")&&(y=y.slice(0,-1),m=!0),0<=y.indexOf(".")&&(n=y.split("."),y=n.shift(),n.sort()),d&&!g.event.customEvent[y]||g.event.global[y]))if(q="object"==typeof q?q[g.expando]?
q:new g.Event(y,q):new g.Event(y),q.type=y,q.isTrigger=!0,q.exclusive=m,q.namespace=n.join("."),q.namespace_re=q.namespace?RegExp("(^|\\.)"+n.join("\\.(?:.*\\.|)")+"(\\.|$)"):null,n=0>y.indexOf(":")?"on"+y:"",d){
if(q.result=c,q.target||(q.target=d),e=null!=e?g.makeArray(e):[],e.unshift(q),l=g.event.special[y]||{

},!(l.trigger&&!1===l.trigger.apply(d,e))){
t=[[d,l.bindType||y]];
if(!f&&!l.noBubble&&!g.isWindow(d)){
j=l.delegateType||y;
m=Ob.test(j+y)?d:d.parentNode;
for(v=d;
m;
m=m.parentNode)t.push([m,j]),
v=m;
v===(d.ownerDocument||z)&&t.push([v.defaultView||v.parentWindow||b,j])
}for(j=0;
j<t.length&&!q.isPropagationStopped();
j++)m=t[j][0],q.type=t[j][1],(r=(g._data(m,"events")||{

})[q.type]&&g._data(m,"handle"))&&r.apply(m,e),(r=n&&m[n])&&g.acceptData(m)&&r.apply&&!1===r.apply(m,e)&&q.preventDefault();
return q.type=y,!f&&!q.isDefaultPrevented()&&(!l._default||!1===l._default.apply(d.ownerDocument,e))&&("click"!==y||!g.nodeName(d,"a"))&&g.acceptData(d)&&n&&d[y]&&("focus"!==y&&"blur"!==y||0!==q.target.offsetWidth)&&
!g.isWindow(d)&&(v=d[n],v&&(d[n]=null),g.event.triggered=y,d[y](),g.event.triggered=c,v&&(d[n]=v)),q.result
}
}else for(j in d=g.cache,d)d[j].events&&d[j].events[y]&&g.event.trigger(q,e,d[j].handle.elem,!0)
}
},dispatch:function(q){
q=g.event.fix(q||b.event);
var e,d,f,m,j,v,n=(g._data(this,"events")||{

})[q.type]||[],l=n.delegateCount,r=X.call(arguments),t=!q.exclusive&&!q.namespace,y=g.event.special[q.type]||{

},p=[];
r[0]=q;
q.delegateTarget=this;
if(!(y.preDispatch&&!1===y.preDispatch.call(this,q))){
if(l&&
(!q.button||"click"!==q.type))for(d=q.target;
d!=this;
d=d.parentNode||this)if(!0!==d.disabled||"click"!==q.type){
m={

};
j=[];
for(e=0;
e<l;
e++)f=n[e],v=f.selector,m[v]===c&&(m[v]=f.needsContext?0<=g(v,this).index(d):g.find(v,this,null,[d]).length),m[v]&&j.push(f);
j.length&&p.push({
elem:d,matches:j
})
}n.length>l&&p.push({
elem:this,matches:n.slice(l)
});
for(e=0;
e<p.length&&!q.isPropagationStopped();
e++){
m=p[e];
q.currentTarget=m.elem;
for(d=0;
d<m.matches.length&&!q.isImmediatePropagationStopped();
d++)if(f=m.matches[d],
t||!q.namespace&&!f.namespace||q.namespace_re&&q.namespace_re.test(f.namespace))q.data=f.data,q.handleObj=f,f=((g.event.special[f.origType]||{

}).handle||f.handler).apply(m.elem,r),f!==c&&(q.result=f,!1===f&&(q.preventDefault(),q.stopPropagation()))
}return y.postDispatch&&y.postDispatch.call(this,q),q.result
}
},props:"attrChange attrName relatedNode srcElement altKey bubbles cancelable ctrlKey currentTarget eventPhase metaKey relatedTarget shiftKey target timeStamp view which".split(" "),fixHooks:{

},
keyHooks:{
props:["char","charCode","key","keyCode"],filter:function(b,c){
return null==b.which&&(b.which=null!=c.charCode?c.charCode:c.keyCode),b
}
},mouseHooks:{
props:"button buttons clientX clientY fromElement offsetX offsetY pageX pageY screenX screenY toElement".split(" "),filter:function(b,e){
var d,g,f,m=e.button,j=e.fromElement;
return null==b.pageX&&null!=e.clientX&&(d=b.target.ownerDocument||z,g=d.documentElement,f=d.body,b.pageX=e.clientX+(g&&g.scrollLeft||f&&f.scrollLeft||0)-(g&&g.clientLeft||
f&&f.clientLeft||0),b.pageY=e.clientY+(g&&g.scrollTop||f&&f.scrollTop||0)-(g&&g.clientTop||f&&f.clientTop||0)),!b.relatedTarget&&j&&(b.relatedTarget=j===b.target?e.toElement:j),!b.which&&m!==c&&(b.which=m&1?1:m&2?3:m&4?2:0),b
}
},fix:function(b){
if(b[g.expando])return b;
var c,e,d=b,f=g.event.fixHooks[b.type]||{

},m=f.props?this.props.concat(f.props):this.props;
b=g.Event(d);
for(c=m.length;
c;
)e=m[--c],b[e]=d[e];
return b.target||(b.target=d.srcElement||z),3===b.target.nodeType&&(b.target=b.target.parentNode),
b.metaKey=!!b.metaKey,f.filter?f.filter(b,d):b
},special:{
load:{
noBubble:!0
},focus:{
delegateType:"focusin"
},blur:{
delegateType:"focusout"
},beforeunload:{
setup:function(b,c,e){
g.isWindow(this)&&(this.onbeforeunload=e)
},teardown:function(b,c){
this.onbeforeunload===c&&(this.onbeforeunload=null)
}
}
},simulate:function(b,c,e,d){
b=g.extend(new g.Event,e,{
type:b,isSimulated:!0,originalEvent:{

}
});
d?g.event.trigger(b,null,c):g.event.dispatch.call(c,b);
b.isDefaultPrevented()&&e.preventDefault()
}
};
g.event.handle=
g.event.dispatch;
g.removeEvent=z.removeEventListener?function(b,c,e){
b.removeEventListener&&b.removeEventListener(c,e,!1)
}:function(b,c,e){
c="on"+c;
b.detachEvent&&("undefined"==typeof b[c]&&(b[c]=null),b.detachEvent(c,e))
};
g.Event=function(b,c){
if(this instanceof g.Event)b&&b.type?(this.originalEvent=b,this.type=b.type,this.isDefaultPrevented=b.defaultPrevented||!1===b.returnValue||b.getPreventDefault&&b.getPreventDefault()?l:f):this.type=b,c&&g.extend(this,c),this.timeStamp=b&&b.timeStamp||g.now(),
this[g.expando]=!0;
else return new g.Event(b,c)
};
g.Event.prototype={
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
},isDefaultPrevented:f,isPropagationStopped:f,isImmediatePropagationStopped:f
};

g.each({
mouseenter:"mouseover",mouseleave:"mouseout"
},function(b,c){
g.event.special[b]={
delegateType:c,bindType:c,handle:function(b){
var q,e=b.relatedTarget,d=b.handleObj;
if(!e||e!==this&&!g.contains(this,e))b.type=d.origType,q=d.handler.apply(this,arguments),b.type=c;
return q
}
}
});
g.support.submitBubbles||(g.event.special.submit={
setup:function(){
if(g.nodeName(this,"form"))return!1;
g.event.add(this,"click._submit keypress._submit",function(b){
b=b.target;
(b=g.nodeName(b,"input")||g.nodeName(b,"button")?
b.form:c)&&!g._data(b,"_submit_attached")&&(g.event.add(b,"submit._submit",function(b){
b._submit_bubble=!0
}),g._data(b,"_submit_attached",!0))
})
},postDispatch:function(b){
b._submit_bubble&&(delete b._submit_bubble,this.parentNode&&!b.isTrigger&&g.event.simulate("submit",this.parentNode,b,!0))
},teardown:function(){
if(g.nodeName(this,"form"))return!1;
g.event.remove(this,"._submit")
}
});
g.support.changeBubbles||(g.event.special.change={
setup:function(){
if($a.test(this.nodeName)){
if("checkbox"===this.type||
"radio"===this.type)g.event.add(this,"propertychange._change",function(b){
"checked"===b.originalEvent.propertyName&&(this._just_changed=!0)
}),g.event.add(this,"click._change",function(b){
this._just_changed&&!b.isTrigger&&(this._just_changed=!1);
g.event.simulate("change",this,b,!0)
});
return!1
}g.event.add(this,"beforeactivate._change",function(b){
b=b.target;
$a.test(b.nodeName)&&!g._data(b,"_change_attached")&&(g.event.add(b,"change._change",function(b){
this.parentNode&&!b.isSimulated&&!b.isTrigger&&
g.event.simulate("change",this.parentNode,b,!0)
}),g._data(b,"_change_attached",!0))
})
},handle:function(b){
var c=b.target;
if(this!==c||b.isSimulated||b.isTrigger||"radio"!==c.type&&"checkbox"!==c.type)return b.handleObj.handler.apply(this,arguments)
},teardown:function(){
return g.event.remove(this,"._change"),!$a.test(this.nodeName)
}
});
g.support.focusinBubbles||g.each({
focus:"focusin",blur:"focusout"
},function(b,c){
var e=0,d=function(b){
g.event.simulate(c,b.target,g.event.fix(b),!0)
};
g.event.special[c]=
{
setup:function(){
0===e++&&z.addEventListener(b,d,!0)
},teardown:function(){
0===--e&&z.removeEventListener(b,d,!0)
}
}
});
g.fn.extend({
on:function(b,e,d,m,j){
var n,v;
if("object"==typeof b){
"string"!=typeof e&&(d=d||e,e=c);
for(v in b)this.on(v,e,d,b[v],j);
return this
}null==d&&null==m?(m=e,d=e=c):null==m&&("string"==typeof e?(m=d,d=c):(m=d,d=e,e=c));
if(!1===m)m=f;
else if(!m)return this;
return 1===j&&(n=m,m=function(b){
return g().off(b),n.apply(this,arguments)
},m.guid=n.guid||(n.guid=g.guid++)),this.each(function(){
g.event.add(this,
b,m,d,e)
})
},one:function(b,c,e,d){
return this.on(b,c,e,d,1)
},off:function(b,e,d){
var m,j;
if(b&&b.preventDefault&&b.handleObj)return m=b.handleObj,g(b.delegateTarget).off(m.namespace?m.origType+"."+m.namespace:m.origType,m.selector,m.handler),this;
if("object"==typeof b){
for(j in b)this.off(j,e,b[j]);
return this
}if(!1===e||"function"==typeof e)d=e,e=c;
return!1===d&&(d=f),this.each(function(){
g.event.remove(this,b,d,e)
})
},bind:function(b,c,e){
return this.on(b,null,c,e)
},unbind:function(b,c){
return this.off(b,
null,c)
},live:function(b,c,e){
return g(this.context).on(b,this.selector,c,e),this
},die:function(b,c){
return g(this.context).off(b,this.selector||"**",c),this
},delegate:function(b,c,e,d){
return this.on(c,b,e,d)
},undelegate:function(b,c,e){
return 1===arguments.length?this.off(b,"**"):this.off(c,b||"**",e)
},trigger:function(b,c){
return this.each(function(){
g.event.trigger(b,c,this)
})
},triggerHandler:function(b,c){
if(this[0])return g.event.trigger(b,c,this[0],!0)
},toggle:function(b){
var c=arguments,e=
b.guid||g.guid++,d=0,f=function(e){
var f=(g._data(this,"lastToggle"+b.guid)||0)%d;
return g._data(this,"lastToggle"+b.guid,f+1),e.preventDefault(),c[f].apply(this,arguments)||!1
};
for(f.guid=e;
d<c.length;
)c[d++].guid=e;
return this.click(f)
},hover:function(b,c){
return this.mouseenter(b).mouseleave(c||b)
}
});
g.each("blur focus focusin focusout load resize scroll unload click dblclick mousedown mouseup mousemove mouseover mouseout mouseenter mouseleave change select submit keydown keypress keyup error contextmenu".split(" "),
function(b,c){
g.fn[c]=function(b,q){
return null==q&&(q=b,b=null),0<arguments.length?this.on(c,null,b,q):this.trigger(c)
};
Sc.test(c)&&(g.event.fixHooks[c]=g.event.keyHooks);
Tc.test(c)&&(g.event.fixHooks[c]=g.event.mouseHooks)
});
var Uc=b,A=function(b,c,e,d){
e=e||[];
c=c||U;
var g,f,m,j,n=c.nodeType;
if(!b||"string"!=typeof b)return e;
if(1!==n&&9!==n)return[];
m=Ha(c);
if(!m&&!d&&(g=Vc.exec(b)))if(j=g[1])if(9===n){
f=c.getElementById(j);
if(!f||!f.parentNode)return e;
if(f.id===j)return e.push(f),e
}else{
if(c.ownerDocument&&
(f=c.ownerDocument.getElementById(j))&&Qb(c,f)&&f.id===j)return e.push(f),e
}else{
if(g[2])return ma.apply(e,na.call(c.getElementsByTagName(b),0)),e;
if((j=g[3])&&Rb&&c.getElementsByClassName)return ma.apply(e,na.call(c.getElementsByClassName(j),0)),e
}return ab(b.replace(Ia,"$1"),c,e,d,m)
},sa=function(b){
return function(c){
return"input"===c.nodeName.toLowerCase()&&c.type===b
}
},Sb=function(b){
return function(c){
var e=c.nodeName.toLowerCase();
return("input"===e||"button"===e)&&c.type===b
}
},ha=function(b){
return V(function(c){
return c=
+c,V(function(e,d){
for(var g,f=b([],e.length,c),m=f.length;
m--;
)e[g=f[m]]&&(e[g]=!(d[g]=e[g]))
})
})
},Ja=function(b,c,e){
if(b===c)return e;
for(b=b.nextSibling;
b;
){
if(b===c)return-1;
b=b.nextSibling
}return 1
},La=function(b,c){
var e,d,g,f,m,j,n;
if(m=Tb[J][b])return c?0:m.slice(0);
m=b;
j=[];
for(n=K.preFilter;
m;
){
if(!e||(d=Wc.exec(m)))d&&(m=m.slice(d[0].length)),j.push(g=[]);
e=!1;
if(d=Xc.exec(m))g.push(e=new Ub(d.shift())),m=m.slice(e.length),e.type=d[0].replace(Ia," ");
for(f in K.filter)(d=Ka[f].exec(m))&&
(!n[f]||(d=n[f](d,U,!0)))&&(g.push(e=new Ub(d.shift())),m=m.slice(e.length),e.type=f,e.matches=d);
if(!e)break
}return c?m.length:m?A.error(b):Tb(b,j).slice(0)
},cb=function(b,c,e){
var d=c.dir,g=e&&"parentNode"===c.dir,f=Yc++;
return c.first?function(c,e,u){
for(;
c=c[d];
)if(g||1===c.nodeType)return b(c,e,u)
}:function(c,e,u){
if(u)for(;
c=c[d];
){
if((g||1===c.nodeType)&&b(c,e,u))return c
}else for(var m,j=ta+" "+f+" ",x=j+bb;
c=c[d];
)if(g||1===c.nodeType){
if((m=c[J])===x)return c.sizset;
if("string"==typeof m&&
0===m.indexOf(j)){
if(c.sizset)return c
}else{
c[J]=x;
if(b(c,e,u))return c.sizset=!0,c;
c.sizset=!1
}
}
}
},db=function(b){
return 1<b.length?function(c,e,d){
for(var g=b.length;
g--;
)if(!b[g](c,e,d))return!1;
return!0
}:b[0]
},Ma=function(b,c,e,d,g){
for(var f,m=[],j=0,n=b.length,l=null!=c;
j<n;
j++)if(f=b[j])if(!e||e(f,d,g))m.push(f),l&&c.push(j);
return m
},eb=function(b,c,e,d,g,f){
return d&&!d[J]&&(d=eb(d)),g&&!g[J]&&(g=eb(g,f)),V(function(f,m,j,n){
if(!f||!g){
var l,r,t=[],N=[],y=m.length;
if(!(r=f)){
r=c||"*";
var p=
j.nodeType?[j]:j,s=[];
l=0;
for(var D=p.length;
l<D;
l++)A(r,p[l],s,f);
r=s
}p=b&&(f||!c)?Ma(r,t,b,j,n):r;
s=e?g||(f?b:y||d)?[]:m:p;
e&&e(p,s,j,n);
if(d){
r=Ma(s,N);
d(r,[],j,n);
for(j=r.length;
j--;
)if(l=r[j])s[N[j]]=!(p[N[j]]=l)
}if(f)for(j=b&&s.length;
j--;
){
if(l=s[j])f[t[j]]=!(m[t[j]]=l)
}else s=Ma(s===m?s.splice(y,s.length):s),g?g(null,m,s,n):ma.apply(m,s)
}
})
},fb=function(b){
var c,e,d,g=b.length,f=K.relative[b[0].type];
e=f||K.relative[" "];
for(var m=f?1:0,j=cb(function(b){
return b===c
},e,!0),n=cb(function(b){
return-1<
Vb.call(c,b)
},e,!0),l=[function(b,e,q){
return!f&&(q||e!==Na)||((c=e).nodeType?j(b,e,q):n(b,e,q))
}];
m<g;
m++)if(e=K.relative[b[m].type])l=[cb(db(l),e)];
else{
e=K.filter[b[m].type].apply(null,b[m].matches);
if(e[J]){
for(d=++m;
d<g&&!K.relative[b[d].type];
d++);
return eb(1<m&&db(l),1<m&&b.slice(0,m-1).join("").replace(Ia,"$1"),e,m<d&&fb(b.slice(m,d)),d<g&&fb(b=b.slice(d)),d<g&&b.join(""))
}l.push(e)
}return db(l)
},ab=function(b,c,e,d,g){
var f,m,j,n,l=La(b);
if(!d&&1===l.length){
m=l[0]=l[0].slice(0);
if(2<m.length&&
"ID"===(j=m[0]).type&&9===c.nodeType&&!g&&K.relative[m[1].type]){
c=K.find.ID(j.matches[0].replace(ia,""),c,g)[0];
if(!c)return e;
b=b.slice(m.shift().length)
}for(f=Ka.POS.test(b)?-1:m.length-1;
0<=f;
f--){
j=m[f];
if(K.relative[n=j.type])break;
if(n=K.find[n])if(d=n(j.matches[0].replace(ia,""),gb.test(m[0].type)&&c.parentNode||c,g)){
m.splice(f,1);
b=d.length&&m.join("");
if(!b)return ma.apply(e,na.call(d,0)),e;
break
}
}
}return hb(b,l)(d,c,g,e,gb.test(b)),e
},Wb=function(){

},bb,ib,K,Oa,Ha,Qb,hb,jb,ua,Na,Xb=!0,
J=("sizcache"+Math.random()).replace(".",""),Ub=String,U=Uc.document,T=U.documentElement,ta=0,Yc=0,Zc=[].pop,ma=[].push,na=[].slice,Vb=[].indexOf||function(b){
for(var c=0,e=this.length;
c<e;
c++)if(this[c]===b)return c;
return-1
},V=function(b,c){
return b[J]=null==c||c,b
},kb=function(){
var b={

},c=[];
return V(function(e,d){
return c.push(e)>K.cacheLength&&delete b[c.shift()],b[e]=d
},b)
},Yb=kb(),Tb=kb(),Zb=kb(),$b="\\[[\\x20\\t\\r\\n\\f]*((?:\\\\.|[-\\w]|[^\\x00-\\xa0])+)[\\x20\\t\\r\\n\\f]*(?:([*^$|!~]?=)[\\x20\\t\\r\\n\\f]*(?:(['\"])((?:\\\\.|[^\\\\])*?)\\3|("+
"(?:\\\\.|[-\\w]|[^\\x00-\\xa0])+".replace("w","w#")+")|)|)[\\x20\\t\\r\\n\\f]*\\]",lb=":((?:\\\\.|[-\\w]|[^\\x00-\\xa0])+)(?:\\((?:(['\"])((?:\\\\.|[^\\\\])*?)\\2|([^()[\\]]*|(?:(?:"+$b+")|[^:]|\\\\.)*|.*))\\)|)",Ia=/^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,Wc=/^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,Xc=/^[\x20\t\r\n\f]*([\x20\t\r\n\f>+~])[\x20\t\r\n\f]*/,$c=RegExp(lb),Vc=/^(?:#([\w\-]+)|(\w+)|\.([\w\-]+))$/,gb=/[\x20\t\r\n\f]*[+~]/,ad=/h\d/i,bd=/input|select|textarea|button/i,ia=/\\(?!\\)/g,
Ka={
ID:/^#((?:\\.|[-\w]|[^\x00-\xa0])+)/,CLASS:/^\.((?:\\.|[-\w]|[^\x00-\xa0])+)/,NAME:/^\[name=['"]?((?:\\.|[-\w]|[^\x00-\xa0])+)['"]?\]/,TAG:RegExp("^("+"(?:\\\\.|[-\\w]|[^\\x00-\\xa0])+".replace("w","w*")+")"),ATTR:RegExp("^"+$b),PSEUDO:RegExp("^"+lb),POS:/:(even|odd|eq|gt|lt|nth|first|last)(?:\([\x20\t\r\n\f]*((?:-\d)?\d*)[\x20\t\r\n\f]*\)|)(?=[^-]|$)/i,CHILD:RegExp("^:(only|nth|first|last)-child(?:\\([\\x20\\t\\r\\n\\f]*(even|odd|(([+-]|)(\\d*)n|)[\\x20\\t\\r\\n\\f]*(?:([+-]|)[\\x20\\t\\r\\n\\f]*(\\d+)|))[\\x20\\t\\r\\n\\f]*\\)|)",
"i"),needsContext:RegExp("^[\\x20\\t\\r\\n\\f]*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\\([\\x20\\t\\r\\n\\f]*((?:-\\d)?\\d*)[\\x20\\t\\r\\n\\f]*\\)|)(?=[^-]|$)","i")
},aa=function(b){
var c=U.createElement("div");
try{
return b(c)
}catch(e){
return!1
}finally{

}
},cd=aa(function(b){
return b.appendChild(U.createComment("")),!b.getElementsByTagName("*").length
}),dd=aa(function(b){
return b.innerHTML="<a href='#'></a>",b.firstChild&&"undefined"!==typeof b.firstChild.getAttribute&&"#"===b.firstChild.getAttribute("href")
}),
ed=aa(function(b){
b.innerHTML="<select></select>";
b=typeof b.lastChild.getAttribute("multiple");
return"boolean"!==b&&"string"!==b
}),Rb=aa(function(b){
return b.innerHTML="<div class='hidden e'></div><div class='hidden'></div>",!b.getElementsByClassName||!b.getElementsByClassName("e").length?!1:(b.lastChild.className="e",2===b.getElementsByClassName("e").length)
}),fd=aa(function(b){
b.id=J+0;
b.innerHTML="<a name='"+J+"'></a><div name='"+J+"'></div>";
T.insertBefore(b,T.firstChild);
var c=U.getElementsByName&&
U.getElementsByName(J).length===2+U.getElementsByName(J+0).length;
return ib=!U.getElementById(J),T.removeChild(b),c
});
try{
na.call(T.childNodes,0)[0].nodeType
}catch(Pd){
na=function(b){
for(var c,e=[];
c=this[b];
b++)e.push(c);
return e
}
}A.matches=function(b,c){
return A(b,null,null,c)
};
A.matchesSelector=function(b,c){
return 0<A(c,null,null,[b]).length
};
Oa=A.getText=function(b){
var c,e="",d=0;
if(c=b.nodeType)if(1===c||9===c||11===c){
if("string"==typeof b.textContent)return b.textContent;
for(b=b.firstChild;
b;
b=
b.nextSibling)e+=Oa(b)
}else{
if(3===c||4===c)return b.nodeValue
}else for(;
c=b[d];
d++)e+=Oa(c);
return e
};
Ha=A.isXML=function(b){
return(b=b&&(b.ownerDocument||b).documentElement)?"HTML"!==b.nodeName:!1
};
Qb=A.contains=T.contains?function(b,c){
var e=9===b.nodeType?b.documentElement:b,d=c&&c.parentNode;
return b===d||!(!d||!(1===d.nodeType&&e.contains&&e.contains(d)))
}:T.compareDocumentPosition?function(b,c){
return c&&!!(b.compareDocumentPosition(c)&16)
}:function(b,c){
for(;
c=c.parentNode;
)if(c===b)return!0;

return!1
};
A.attr=function(b,c){
var e,d=Ha(b);
return d||(c=c.toLowerCase()),(e=K.attrHandle[c])?e(b):d||ed?b.getAttribute(c):(e=b.getAttributeNode(c),e?"boolean"==typeof b[c]?b[c]?c:null:e.specified?e.value:null:null)
};
K=A.selectors={
cacheLength:50,createPseudo:V,match:Ka,attrHandle:dd?{

}:{
href:function(b){
return b.getAttribute("href",2)
},type:function(b){
return b.getAttribute("type")
}
},find:{
ID:ib?function(b,c,e){
if("undefined"!==typeof c.getElementById&&!e)return(b=c.getElementById(b))&&b.parentNode?
[b]:[]
}:function(b,c,e){
if("undefined"!==typeof c.getElementById&&!e)return(c=c.getElementById(b))?c.id===b||"undefined"!==typeof c.getAttributeNode&&c.getAttributeNode("id").value===b?[c]:void 0:[]
},TAG:cd?function(b,c){
if("undefined"!==typeof c.getElementsByTagName)return c.getElementsByTagName(b)
}:function(b,c){
var e=c.getElementsByTagName(b);
if("*"===b){
for(var d,g=[],f=0;
d=e[f];
f++)1===d.nodeType&&g.push(d);
return g
}return e
},NAME:fd&&function(b,c){
if("undefined"!==typeof c.getElementsByName)return c.getElementsByName(name)
},
CLASS:Rb&&function(b,c,e){
if("undefined"!==typeof c.getElementsByClassName&&!e)return c.getElementsByClassName(b)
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
return b[1]=b[1].toLowerCase(),"nth"===b[1]?(b[2]||A.error(b[0]),b[3]=+(b[3]?b[4]+(b[5]||1):
2*("even"===b[2]||"odd"===b[2])),b[4]=+(b[6]+b[7]||"odd"===b[2])):b[2]&&A.error(b[0]),b
},PSEUDO:function(b){
var c,e;
if(Ka.CHILD.test(b[0]))return null;
if(b[3])b[2]=b[3];
else if(c=b[4])$c.test(c)&&(e=La(c,!0))&&(e=c.indexOf(")",c.length-e)-c.length)&&(c=c.slice(0,e),b[0]=b[0].slice(0,e)),b[2]=c;
return b.slice(0,3)
}
},filter:{
ID:ib?function(b){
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
var c=Yb[J][b];
return c||(c=Yb(b,RegExp("(^|[\\x20\\t\\r\\n\\f])"+b+"([\\x20\\t\\r\\n\\f]|$)"))),function(b){
return c.test(b.className||"undefined"!==typeof b.getAttribute&&b.getAttribute("class")||"")
}
},ATTR:function(b,c,e){
return function(d){
d=A.attr(d,b);
return null==d?"!="===c:c?(d+="","="===
c?d===e:"!="===c?d!==e:"^="===c?e&&0===d.indexOf(e):"*="===c?e&&-1<d.indexOf(e):"$="===c?e&&d.substr(d.length-e.length)===e:"~="===c?-1<(" "+d+" ").indexOf(e):"|="===c?d===e||d.substr(0,e.length+1)===e+"-":!1):!0
}
},CHILD:function(b,c,e,d){
return"nth"===b?function(b){
var c,q;
c=b.parentNode;
if(1===e&&0===d)return!0;
if(c){
q=0;
for(c=c.firstChild;
c&&!(1===c.nodeType&&(q++,b===c));
c=c.nextSibling);

}return q-=d,q===e||0===q%e&&0<=q/e
}:function(c){
var e=c;
switch(b){
case "only":case "first":for(;
e=e.previousSibling;
)if(1===
e.nodeType)return!1;
if("first"===b)return!0;
e=c;
case "last":for(;
e=e.nextSibling;
)if(1===e.nodeType)return!1;
return!0
}
}
},PSEUDO:function(b,c){
var e,d=K.pseudos[b]||K.setFilters[b.toLowerCase()]||A.error("unsupported pseudo: "+b);
return d[J]?d(c):1<d.length?(e=[b,b,"",c],K.setFilters.hasOwnProperty(b.toLowerCase())?V(function(b,e){
for(var q,g=d(b,c),f=g.length;
f--;
)q=Vb.call(b,g[f]),b[q]=!(e[q]=g[f])
}):function(b){
return d(b,0,e)
}):d
}
},pseudos:{
not:V(function(b){
var c=[],e=[],d=hb(b.replace(Ia,"$1"));

return d[J]?V(function(b,c,e,q){
q=d(b,null,q,[]);
for(var g=b.length;
g--;
)if(e=q[g])b[g]=!(c[g]=e)
}):function(b,q,g){
return c[0]=b,d(c,null,g,e),!e.pop()
}
}),has:V(function(b){
return function(c){
return 0<A(b,c).length
}
}),contains:V(function(b){
return function(c){
return-1<(c.textContent||c.innerText||Oa(c)).indexOf(b)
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
return ad.test(b.nodeName)
},text:function(b){
var c,e;
return"input"===b.nodeName.toLowerCase()&&"text"===(c=b.type)&&(null==(e=b.getAttribute("type"))||e.toLowerCase()===c)
},radio:sa("radio"),checkbox:sa("checkbox"),
file:sa("file"),password:sa("password"),image:sa("image"),submit:Sb("submit"),reset:Sb("reset"),button:function(b){
var c=b.nodeName.toLowerCase();
return"input"===c&&"button"===b.type||"button"===c
},input:function(b){
return bd.test(b.nodeName)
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
c,e){
return[0>e?e+c:e]
}),even:ha(function(b,c){
for(var e=0;
e<c;
e+=2)b.push(e);
return b
}),odd:ha(function(b,c){
for(var e=1;
e<c;
e+=2)b.push(e);
return b
}),lt:ha(function(b,c,e){
for(c=0>e?e+c:e;
0<=--c;
)b.push(c);
return b
}),gt:ha(function(b,c,e){
for(e=0>e?e+c:e;
++e<c;
)b.push(e);
return b
})
}
};
jb=T.compareDocumentPosition?function(b,c){
return b===c?(ua=!0,0):(!b.compareDocumentPosition||!c.compareDocumentPosition?b.compareDocumentPosition:b.compareDocumentPosition(c)&4)?-1:1
}:function(b,c){
if(b===c)return ua=
!0,0;
if(b.sourceIndex&&c.sourceIndex)return b.sourceIndex-c.sourceIndex;
var e,d,g=[],f=[];
e=b.parentNode;
d=c.parentNode;
var m=e;
if(e===d)return Ja(b,c);
if(!e)return-1;
if(!d)return 1;
for(;
m;
)g.unshift(m),m=m.parentNode;
for(m=d;
m;
)f.unshift(m),m=m.parentNode;
e=g.length;
d=f.length;
for(m=0;
m<e&&m<d;
m++)if(g[m]!==f[m])return Ja(g[m],f[m]);
return m===e?Ja(b,f[m],-1):Ja(g[m],c,1)
};
[0,0].sort(jb);
Xb=!ua;
A.uniqueSort=function(b){
var c,e=1;
ua=Xb;
b.sort(jb);
if(ua)for(;
c=b[e];
e++)c===b[e-1]&&b.splice(e--,1);

return b
};
A.error=function(b){
throw Error("Syntax error, unrecognized expression: "+b);

};
hb=A.compile=function(b,c){
var e,d=[],g=[],f=Zb[J][b];
if(!f){
c||(c=La(b));
for(e=c.length;
e--;
)f=fb(c[e]),f[J]?d.push(f):g.push(f);
var m=0<d.length,j=0<g.length,n=function(b,c,e,q,f){
var u,l,x=[],r=0,t="0",y=b&&[],p=null!=f,N=Na,s=b||j&&K.find.TAG("*",f&&c.parentNode||c),D=ta+=null==N?1:Math.E;
for(p&&(Na=c!==U&&c,bb=n.el);
null!=(f=s[t]);
t++){
if(j&&f){
for(u=0;
l=g[u];
u++)if(l(f,c,e)){
q.push(f);
break
}p&&(ta=D,bb=
++n.el)
}m&&((f=!l&&f)&&r--,b&&y.push(f))
}r+=t;
if(m&&t!==r){
for(u=0;
l=d[u];
u++)l(y,x,c,e);
if(b){
if(0<r)for(;
t--;
)!y[t]&&!x[t]&&(x[t]=Zc.call(q));
x=Ma(x)
}ma.apply(q,x);
p&&!b&&0<x.length&&1<r+d.length&&A.uniqueSort(q)
}return p&&(ta=D,Na=N),y
};
e=(n.el=0,m?V(n):n);
f=Zb(b,e)
}return f
};
if(U.querySelectorAll){
var ac,gd=ab,hd=/'|\\/g,id=/\=[\x20\t\r\n\f]*([^'"\]]*)[\x20\t\r\n\f]*\]/g,W=[":focus"],Pa=[":active",":focus"],Qa=T.matchesSelector||T.mozMatchesSelector||T.webkitMatchesSelector||T.oMatchesSelector||
T.msMatchesSelector;
aa(function(b){
b.innerHTML="<select><option selected=''></option></select>";
b.querySelectorAll("[selected]").length||W.push("\\[[\\x20\\t\\r\\n\\f]*(?:checked|disabled|ismap|multiple|readonly|selected|value)");
b.querySelectorAll(":checked").length||W.push(":checked")
});
aa(function(b){
b.innerHTML="<p test=''></p>";
b.querySelectorAll("[test^='']").length&&W.push("[*^$]=[\\x20\\t\\r\\n\\f]*(?:\"\"|'')");
b.innerHTML="<input type='hidden'/>";
b.querySelectorAll(":enabled").length||W.push(":enabled",
":disabled")
});
W=RegExp(W.join("|"));
ab=function(b,c,e,d,g){
if(!d&&!g&&(!W||!W.test(b))){
var f,m,j=!0,n=J;
m=c;
f=9===c.nodeType&&b;
if(1===c.nodeType&&"object"!==c.nodeName.toLowerCase()){
f=La(b);
(j=c.getAttribute("id"))?n=j.replace(hd,"\\$&"):c.setAttribute("id",n);
n="[id='"+n+"'] ";
for(m=f.length;
m--;
)f[m]=n+f[m].join("");
m=gb.test(b)&&c.parentNode||c;
f=f.join(",")
}if(f)try{
return ma.apply(e,na.call(m.querySelectorAll(f),0)),e
}catch(l){

}finally{
j||c.removeAttribute("id")
}
}return gd(b,c,e,d,g)
};
Qa&&
(aa(function(b){
ac=Qa.call(b,"div");
try{
Qa.call(b,"[test!='']:sizzle"),Pa.push("!=",lb)
}catch(c){

}
}),Pa=RegExp(Pa.join("|")),A.matchesSelector=function(b,c){
c=c.replace(id,"='$1']");
if(!Ha(b)&&!Pa.test(c)&&(!W||!W.test(c)))try{
var e=Qa.call(b,c);
if(e||ac||b.document&&11!==b.document.nodeType)return e
}catch(d){

}return 0<A(c,null,null,[b]).length
})
}K.pseudos.nth=K.pseudos.eq;
K.filters=Wb.prototype=K.pseudos;
K.setFilters=new Wb;
A.attr=g.attr;
g.find=A;
g.expr=A.selectors;
g.expr[":"]=g.expr.pseudos;
g.unique=
A.uniqueSort;
g.text=A.getText;
g.isXMLDoc=A.isXML;
g.contains=A.contains;
var jd=/Until$/,kd=/^(?:parents|prev(?:Until|All))/,tc=/^.[^:#\[\.,]*$/,bc=g.expr.match.needsContext,ld={
children:!0,contents:!0,next:!0,prev:!0
};
g.fn.extend({
find:function(b){
var c,e,d,f,m,j,n=this;
if("string"!=typeof b)return g(b).filter(function(){
c=0;
for(e=n.length;
c<e;
c++)if(g.contains(n[c],this))return!0
});
j=this.pushStack("","find",b);
c=0;
for(e=this.length;
c<e;
c++)if(d=j.length,g.find(b,this[c],j),0<c)for(f=d;
f<j.length;
f++)for(m=
0;
m<d;
m++)if(j[m]===j[f]){
j.splice(f--,1);
break
}return j
},has:function(b){
var c,e=g(b,this),d=e.length;
return this.filter(function(){
for(c=0;
c<d;
c++)if(g.contains(this,e[c]))return!0
})
},not:function(b){
return this.pushStack(e(this,b,!1),"not",b)
},filter:function(b){
return this.pushStack(e(this,b,!0),"filter",b)
},is:function(b){
return!!b&&("string"==typeof b?bc.test(b)?0<=g(b,this.context).index(this[0]):0<g.filter(b,this).length:0<this.filter(b).length)
},closest:function(b,c){
for(var e,d=0,f=this.length,
m=[],j=bc.test(b)||"string"!=typeof b?g(b,c||this.context):0;
d<f;
d++)for(e=this[d];
e&&e.ownerDocument&&e!==c&&11!==e.nodeType;
){
if(j?-1<j.index(e):g.find.matchesSelector(e,b)){
m.push(e);
break
}e=e.parentNode
}return m=1<m.length?g.unique(m):m,this.pushStack(m,"closest",b)
},index:function(b){
return b?"string"==typeof b?g.inArray(this[0],g(b)):g.inArray(b.jquery?b[0]:b,this):this[0]&&this[0].parentNode?this.prevAll().length:-1
},add:function(b,c){
var e="string"==typeof b?g(b,c):g.makeArray(b&&b.nodeType?
[b]:b),d=g.merge(this.get(),e);
return this.pushStack(p(e[0])||p(d[0])?d:g.unique(d))
},addBack:function(b){
return this.add(null==b?this.prevObject:this.prevObject.filter(b))
}
});
g.fn.andSelf=g.fn.addBack;
g.each({
parent:function(b){
return(b=b.parentNode)&&11!==b.nodeType?b:null
},parents:function(b){
return g.dir(b,"parentNode")
},parentsUntil:function(b,c,e){
return g.dir(b,"parentNode",e)
},next:function(b){
return s(b,"nextSibling")
},prev:function(b){
return s(b,"previousSibling")
},nextAll:function(b){
return g.dir(b,
"nextSibling")
},prevAll:function(b){
return g.dir(b,"previousSibling")
},nextUntil:function(b,c,e){
return g.dir(b,"nextSibling",e)
},prevUntil:function(b,c,e){
return g.dir(b,"previousSibling",e)
},siblings:function(b){
return g.sibling((b.parentNode||{

}).firstChild,b)
},children:function(b){
return g.sibling(b.firstChild)
},contents:function(b){
return g.nodeName(b,"iframe")?b.contentDocument||b.contentWindow.document:g.merge([],b.childNodes)
}
},function(b,c){
g.fn[b]=function(e,d){
var f=g.map(this,c,e);
return jd.test(b)||
(d=e),d&&"string"==typeof d&&(f=g.filter(d,f)),f=1<this.length&&!ld[b]?g.unique(f):f,1<this.length&&kd.test(b)&&(f=f.reverse()),this.pushStack(f,b,X.call(arguments).join(","))
}
});
g.extend({
filter:function(b,c,e){
return e&&(b=":not("+b+")"),1===c.length?g.find.matchesSelector(c[0],b)?[c[0]]:[]:g.find.matches(b,c)
},dir:function(b,e,d){
var f=[];
for(b=b[e];
b&&9!==b.nodeType&&(d===c||1!==b.nodeType||!g(b).is(d));
)1===b.nodeType&&f.push(b),b=b[e];
return f
},sibling:function(b,c){
for(var e=[];
b;
b=b.nextSibling)1===
b.nodeType&&b!==c&&e.push(b);
return e
}
});
var sb="abbr|article|aside|audio|bdi|canvas|data|datalist|details|figcaption|figure|footer|header|hgroup|mark|meter|nav|output|progress|section|summary|time|video",md=/ jQuery\d+="(?:null|\d+)"/g,mb=/^\s+/,cc=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([\w:]+)[^>]*)\/>/gi,dc=/<([\w:]+)/,nd=/<tbody/i,od=/<|&#?\w+;
/,pd=/<(?:script|style|link)/i,qd=/<(?:script|object|embed|option|style)/i,nb=RegExp("<(?:"+sb+")[\\s/>]","i"),tb=/^(?:checkbox|radio)$/,
ec=/checked\s*(?:[^=]|=\s*.checked.)/i,rd=/\/(java|ecma)script/i,sd=/^\s*<!(?:\[CDATA\[|\-\-)|[\]\-]{
2
}>\s*$/g,S={
option:[1,"<select multiple='multiple'>","</select>"],legend:[1,"<fieldset>","</fieldset>"],thead:[1,"<table>","</table>"],tr:[2,"<table><tbody>","</tbody></table>"],td:[3,"<table><tbody><tr>","</tr></tbody></table>"],col:[2,"<table><tbody></tbody><colgroup>","</colgroup></table>"],area:[1,"<map>","</map>"],_default:[0,"",""]
},fc=m(z),ob=fc.appendChild(z.createElement("div"));
S.optgroup=
S.option;
S.tbody=S.tfoot=S.colgroup=S.caption=S.thead;
S.th=S.td;
g.support.htmlSerialize||(S._default=[1,"X<div>","</div>"]);
g.fn.extend({
text:function(b){
return g.access(this,function(b){
return b===c?g.text(this):this.empty().append((this[0]&&this[0].ownerDocument||z).createTextNode(b))
},null,b,arguments.length)
},wrapAll:function(b){
if(g.isFunction(b))return this.each(function(c){
g(this).wrapAll(b.call(this,c))
});
if(this[0]){
var c=g(b,this[0].ownerDocument).eq(0).clone(!0);
this[0].parentNode&&c.insertBefore(this[0]);

c.map(function(){
for(var b=this;
b.firstChild&&1===b.firstChild.nodeType;
)b=b.firstChild;
return b
}).append(this)
}return this
},wrapInner:function(b){
return g.isFunction(b)?this.each(function(c){
g(this).wrapInner(b.call(this,c))
}):this.each(function(){
var c=g(this),e=c.contents();
e.length?e.wrapAll(b):c.append(b)
})
},wrap:function(b){
var c=g.isFunction(b);
return this.each(function(e){
g(this).wrapAll(c?b.call(this,e):b)
})
},unwrap:function(){
return this.parent().each(function(){
g.nodeName(this,"body")||
g(this).replaceWith(this.childNodes)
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
var b=g.clean(arguments);
return this.pushStack(g.merge(b,
this),"before",this.selector)
}
},after:function(){
if(!p(this[0]))return this.domManip(arguments,!1,function(b){
this.parentNode.insertBefore(b,this.nextSibling)
});
if(arguments.length){
var b=g.clean(arguments);
return this.pushStack(g.merge(this,b),"after",this.selector)
}
},remove:function(b,c){
for(var e,d=0;
null!=(e=this[d]);
d++)if(!b||g.filter(b,[e]).length)!c&&1===e.nodeType&&(g.cleanData(e.getElementsByTagName("*")),g.cleanData([e])),e.parentNode&&e.parentNode.removeChild(e);
return this
},empty:function(){
for(var b,
c=0;
null!=(b=this[c]);
c++)for(1===b.nodeType&&g.cleanData(b.getElementsByTagName("*"));
b.firstChild;
)b.removeChild(b.firstChild);
return this
},clone:function(b,c){
return b=null==b?!1:b,c=null==c?b:c,this.map(function(){
return g.clone(this,b,c)
})
},html:function(b){
return g.access(this,function(b){
var e=this[0]||{

},d=0,f=this.length;
if(b===c)return 1===e.nodeType?e.innerHTML.replace(md,""):c;
if("string"==typeof b&&!pd.test(b)&&(g.support.htmlSerialize||!nb.test(b))&&(g.support.leadingWhitespace||!mb.test(b))&&
!S[(dc.exec(b)||["",""])[1].toLowerCase()]){
b=b.replace(cc,"<$1></$2>");
try{
for(;
d<f;
d++)e=this[d]||{

},1===e.nodeType&&(g.cleanData(e.getElementsByTagName("*")),e.innerHTML=b);
e=0
}catch(m){

}
}e&&this.empty().append(b)
},null,b,arguments.length)
},replaceWith:function(b){
return p(this[0])?this.length?this.pushStack(g(g.isFunction(b)?b():b),"replaceWith",b):this:g.isFunction(b)?this.each(function(c){
var e=g(this),d=e.html();
e.replaceWith(b.call(this,c,d))
}):("string"!=typeof b&&(b=g(b).detach()),this.each(function(){
var c=
this.nextSibling,e=this.parentNode;
g(this).remove();
c?g(c).before(b):g(e).append(b)
}))
},detach:function(b){
return this.remove(b,!0)
},domManip:function(b,e,d){
b=[].concat.apply([],b);
var f,m,j,n=0,l=b[0],r=[],t=this.length;
if(!g.support.checkClone&&1<t&&"string"==typeof l&&ec.test(l))return this.each(function(){
g(this).domManip(b,e,d)
});
if(g.isFunction(l))return this.each(function(f){
var m=g(this);
b[0]=l.call(this,f,e?m.html():c);
m.domManip(b,e,d)
});
if(this[0]){
f=g.buildFragment(b,this,r);
j=f.fragment;

m=j.firstChild;
1===j.childNodes.length&&(j=m);
if(m){
e=e&&g.nodeName(m,"tr");
for(f=f.cacheable||t-1;
n<t;
n++)d.call(e&&g.nodeName(this[n],"table")?this[n].getElementsByTagName("tbody")[0]||this[n].appendChild(this[n].ownerDocument.createElement("tbody")):this[n],n===f?j:g.clone(j,!0,!0))
}j=m=null;
r.length&&g.each(r,function(b,c){
c.src?g.ajax?g.ajax({
url:c.src,type:"GET",dataType:"script",async:!1,global:!1,"throws":!0
}):g.error("no ajax"):g.globalEval((c.text||c.textContent||c.innerHTML||"").replace(sd,
""));
c.parentNode&&c.parentNode.removeChild(c)
})
}return this
}
});
g.buildFragment=function(b,e,d){
var f,m,j,n=b[0];
return e=e||z,e=!e.nodeType&&e[0]||e,e=e.ownerDocument||e,1===b.length&&"string"==typeof n&&512>n.length&&e===z&&"<"===n.charAt(0)&&!qd.test(n)&&(g.support.checkClone||!ec.test(n))&&(g.support.html5Clone||!nb.test(n))&&(m=!0,f=g.fragments[n],j=f!==c),f||(f=e.createDocumentFragment(),g.clean(b,e,f,d),m&&(g.fragments[n]=j&&f)),{
fragment:f,cacheable:m
}
};
g.fragments={

};
g.each({
appendTo:"append",
prependTo:"prepend",insertBefore:"before",insertAfter:"after",replaceAll:"replaceWith"
},function(b,c){
g.fn[b]=function(e){
var d,f=0,m=[];
e=g(e);
var j=e.length;
d=1===this.length&&this[0].parentNode;
if((null==d||d&&11===d.nodeType&&1===d.childNodes.length)&&1===j)return e[c](this[0]),this;
for(;
f<j;
f++)d=(0<f?this.clone(!0):this).get(),g(e[f])[c](d),m=m.concat(d);
return this.pushStack(m,b,e.selector)
}
});
g.extend({
clone:function(b,c,e){
var d,f,m,j;
g.support.html5Clone||g.isXMLDoc(b)||!nb.test("<"+b.nodeName+
">")?j=b.cloneNode(!0):(ob.innerHTML=b.outerHTML,ob.removeChild(j=ob.firstChild));
if((!g.support.noCloneEvent||!g.support.noCloneChecked)&&(1===b.nodeType||11===b.nodeType)&&!g.isXMLDoc(b)){
r(b,j);
d=t(b);
f=t(j);
for(m=0;
d[m];
++m)f[m]&&r(d[m],f[m])
}if(c&&(n(b,j),e)){
d=t(b);
f=t(j);
for(m=0;
d[m];
++m)n(d[m],f[m])
}return j
},clean:function(b,c,e,d){
var f,j,n,l,r,t,p,s=c===z&&fc,D=[];
if(!c||"undefined"==typeof c.createDocumentFragment)c=z;
for(f=0;
null!=(n=b[f]);
f++)if("number"==typeof n&&(n+=""),n){
if("string"==
typeof n)if(od.test(n)){
s=s||m(c);
t=c.createElement("div");
s.appendChild(t);
n=n.replace(cc,"<$1></$2>");
j=(dc.exec(n)||["",""])[1].toLowerCase();
l=S[j]||S._default;
r=l[0];
for(t.innerHTML=l[1]+n+l[2];
r--;
)t=t.lastChild;
if(!g.support.tbody){
r=nd.test(n);
l="table"===j&&!r?t.firstChild&&t.firstChild.childNodes:"<table>"===l[1]&&!r?t.childNodes:[];
for(j=l.length-1;
0<=j;
--j)g.nodeName(l[j],"tbody")&&!l[j].childNodes.length&&l[j].parentNode.removeChild(l[j])
}!g.support.leadingWhitespace&&mb.test(n)&&t.insertBefore(c.createTextNode(mb.exec(n)[0]),
t.firstChild);
n=t.childNodes;
t.parentNode.removeChild(t)
}else n=c.createTextNode(n);
n.nodeType?D.push(n):g.merge(D,n)
}t&&(n=t=s=null);
if(!g.support.appendChecked)for(f=0;
null!=(n=D[f]);
f++)g.nodeName(n,"input")?y(n):"undefined"!=typeof n.getElementsByTagName&&g.grep(n.getElementsByTagName("input"),y);
if(e){
b=function(b){
if(!b.type||rd.test(b.type))return d?d.push(b.parentNode?b.parentNode.removeChild(b):b):e.appendChild(b)
};
for(f=0;
null!=(n=D[f]);
f++)if(!g.nodeName(n,"script")||!b(n))e.appendChild(n),
"undefined"!=typeof n.getElementsByTagName&&(p=g.grep(g.merge([],n.getElementsByTagName("script")),b),D.splice.apply(D,[f+1,0].concat(p)),f+=p.length)
}return D
},cleanData:function(b,c){
for(var e,d,f,m,j=0,n=g.expando,l=g.cache,r=g.support.deleteExpando,t=g.event.special;
null!=(f=b[j]);
j++)if(c||g.acceptData(f))if(e=(d=f[n])&&l[d]){
if(e.events)for(m in e.events)t[m]?g.event.remove(f,m):g.removeEvent(f,m,e.handle);
l[d]&&(delete l[d],r?delete f[n]:f.removeAttribute?f.removeAttribute(n):f[n]=null,g.deletedIds.push(d))
}
}
});

var Ra,ba;
g.uaMatch=function(b){
b=b.toLowerCase();
b=/(chrome)[ \/]([\w.]+)/.exec(b)||/(webkit)[ \/]([\w.]+)/.exec(b)||/(opera)(?:.*version|)[ \/]([\w.]+)/.exec(b)||/(msie) ([\w.]+)/.exec(b)||0>b.indexOf("compatible")&&/(mozilla)(?:.*? rv:([\w.]+)|)/.exec(b)||[];
return{
browser:b[1]||"",version:b[2]||"0"
}
};
Ra=g.uaMatch(yc.userAgent);
ba={

};
Ra.browser&&(ba[Ra.browser]=!0,ba.version=Ra.version);
ba.chrome?ba.webkit=!0:ba.webkit&&(ba.safari=!0);
g.browser=ba;
g.sub=function(){
function b(c,e){
return new b.fn.init(c,
e)
}g.extend(!0,b,this);
b.superclass=this;
b.fn=b.prototype=this();
b.fn.constructor=b;
b.sub=this.sub;
b.fn.init=function(e,d){
return d&&d instanceof g&&!(d instanceof b)&&(d=b(d)),g.fn.init.call(this,e,d,c)
};
b.fn.init.prototype=b.fn;
var c=b(z);
return b
};
var M,ka,la,pb=/alpha\([^)]*\)/i,td=/opacity=([^)]*)/,ud=/^(top|right|bottom|left)$/,vd=/^(none|table(?!-c[ea]).+)/,gc=/^margin/,uc=RegExp("^("+Ba+")(.*)$","i"),va=RegExp("^("+Ba+")(?!px)[a-z%]+$","i"),wd=RegExp("^([-+])=("+Ba+")","i"),Ua={

},xd={
position:"absolute",
visibility:"hidden",display:"block"
},hc={
letterSpacing:0,fontWeight:400
},da=["Top","Right","Bottom","Left"],ub=["Webkit","O","Moz","ms"],yd=g.fn.toggle;
g.fn.extend({
css:function(b,e){
return g.access(this,function(b,e,d){
return d!==c?g.style(b,e,d):g.css(b,e)
},b,e,1<arguments.length)
},show:function(){
return G(this,!0)
},hide:function(){
return G(this)
},toggle:function(b,c){
var e="boolean"==typeof b;
return g.isFunction(b)&&g.isFunction(c)?yd.apply(this,arguments):this.each(function(){
(e?b:B(this))?g(this).show():
g(this).hide()
})
}
});
g.extend({
cssHooks:{
opacity:{
get:function(b,c){
if(c){
var e=M(b,"opacity");
return""===e?"1":e
}
}
}
},cssNumber:{
fillOpacity:!0,fontWeight:!0,lineHeight:!0,opacity:!0,orphans:!0,widows:!0,zIndex:!0,zoom:!0
},cssProps:{
"float":g.support.cssFloat?"cssFloat":"styleFloat"
},style:function(b,e,d,f){
if(b&&!(3===b.nodeType||8===b.nodeType||!b.style)){
var m,j,n,l=g.camelCase(e),r=b.style;
e=g.cssProps[l]||(g.cssProps[l]=D(r,l));
n=g.cssHooks[e]||g.cssHooks[l];
if(d===c)return n&&"get"in n&&(m=n.get(b,
!1,f))!==c?m:r[e];
j=typeof d;
"string"===j&&(m=wd.exec(d))&&(d=(m[1]+1)*m[2]+parseFloat(g.css(b,e)),j="number");
if(!(null==d||"number"===j&&isNaN(d)))if("number"===j&&!g.cssNumber[l]&&(d+="px"),!n||!("set"in n)||(d=n.set(b,d,f))!==c)try{
r[e]=d
}catch(t){

}
}
},css:function(b,e,d,f){
var m,j,n,l=g.camelCase(e);
return e=g.cssProps[l]||(g.cssProps[l]=D(b.style,l)),n=g.cssHooks[e]||g.cssHooks[l],n&&"get"in n&&(m=n.get(b,!0,f)),m===c&&(m=M(b,e)),"normal"===m&&e in hc&&(m=hc[e]),d||f!==c?(j=parseFloat(m),d||
g.isNumeric(j)?j||0:m):m
},swap:function(b,c,e){
var d,g={

};
for(d in c)g[d]=b.style[d],b.style[d]=c[d];
e=e.call(b);
for(d in c)b.style[d]=g[d];
return e
}
});
b.getComputedStyle?M=function(c,e){
var d,f,m,j,n=b.getComputedStyle(c,null),l=c.style;
return n&&(d=n[e],""===d&&!g.contains(c.ownerDocument,c)&&(d=g.style(c,e)),va.test(d)&&gc.test(e)&&(f=l.width,m=l.minWidth,j=l.maxWidth,l.minWidth=l.maxWidth=l.width=d,d=n.width,l.width=f,l.minWidth=m,l.maxWidth=j)),d
}:z.documentElement.currentStyle&&(M=function(b,
c){
var e,d,g=b.currentStyle&&b.currentStyle[c],f=b.style;
return null==g&&f&&f[c]&&(g=f[c]),va.test(g)&&!ud.test(c)&&(e=f.left,d=b.runtimeStyle&&b.runtimeStyle.left,d&&(b.runtimeStyle.left=b.currentStyle.left),f.left="fontSize"===c?"1em":g,g=f.pixelLeft+"px",f.left=e,d&&(b.runtimeStyle.left=d)),""===g?"auto":g
});
g.each(["height","width"],function(b,c){
g.cssHooks[c]={
get:function(b,e,d){
if(e)return 0===b.offsetWidth&&vd.test(M(b,"display"))?g.swap(b,xd,function(){
return Y(b,c,d)
}):Y(b,c,d)
},set:function(b,
e,d){
return F(b,e,d?C(b,c,d,g.support.boxSizing&&"border-box"===g.css(b,"boxSizing")):0)
}
}
});
g.support.opacity||(g.cssHooks.opacity={
get:function(b,c){
return td.test((c&&b.currentStyle?b.currentStyle.filter:b.style.filter)||"")?0.01*parseFloat(RegExp.$1)+"":c?"1":""
},set:function(b,c){
var e=b.style,d=b.currentStyle,f=g.isNumeric(c)?"alpha(opacity="+100*c+")":"",m=d&&d.filter||e.filter||"";
e.zoom=1;
if(!(1<=c&&""===g.trim(m.replace(pb,""))&&e.removeAttribute&&(e.removeAttribute("filter"),d&&!d.filter)))e.filter=
pb.test(m)?m.replace(pb,f):m+" "+f
}
});
g(function(){
g.support.reliableMarginRight||(g.cssHooks.marginRight={
get:function(b,c){
return g.swap(b,{
display:"inline-block"
},function(){
if(c)return M(b,"marginRight")
})
}
});
!g.support.pixelPosition&&g.fn.position&&g.each(["top","left"],function(b,c){
g.cssHooks[c]={
get:function(b,e){
if(e){
var d=M(b,c);
return va.test(d)?g(b).position()[c]+"px":d
}
}
}
})
});
g.expr&&g.expr.filters&&(g.expr.filters.hidden=function(b){
return 0===b.offsetWidth&&0===b.offsetHeight||!g.support.reliableHiddenOffsets&&
"none"===(b.style&&b.style.display||M(b,"display"))
},g.expr.filters.visible=function(b){
return!g.expr.filters.hidden(b)
});
g.each({
margin:"",padding:"",border:"Width"
},function(b,c){
g.cssHooks[b+c]={
expand:function(e){
var d="string"==typeof e?e.split(" "):[e],g={

};
for(e=0;
4>e;
e++)g[b+da[e]+c]=d[e]||d[e-2]||d[0];
return g
}
};
gc.test(b)||(g.cssHooks[b+c].set=F)
});
var zd=/%20/g,vc=/\[\]$/,ic=/\r?\n/g,Ad=/^(?:color|date|datetime|datetime-local|email|hidden|month|number|password|range|search|tel|text|time|url|week)$/i,
Bd=/^(?:select|textarea)/i;
g.fn.extend({
serialize:function(){
return g.param(this.serializeArray())
},serializeArray:function(){
return this.map(function(){
return this.elements?g.makeArray(this.elements):this
}).filter(function(){
return this.name&&!this.disabled&&(this.checked||Bd.test(this.nodeName)||Ad.test(this.type))
}).map(function(b,c){
var e=g(this).val();
return null==e?null:g.isArray(e)?g.map(e,function(b){
return{
name:c.name,value:b.replace(ic,"\r\n")
}
}):{
name:c.name,value:e.replace(ic,"\r\n")
}
}).get()
}
});

g.param=function(b,e){
var d,f=[],m=function(b,c){
c=g.isFunction(c)?c():null==c?"":c;
f[f.length]=encodeURIComponent(b)+"="+encodeURIComponent(c)
};
e===c&&(e=g.ajaxSettings&&g.ajaxSettings.traditional);
if(g.isArray(b)||b.jquery&&!g.isPlainObject(b))g.each(b,function(){
m(this.name,this.value)
});
else for(d in b)H(d,b[d],e,m);
return f.join("&").replace(zd,"+")
};
var oa,ja,Cd=/#.*$/,Dd=/^(.*?):[ \t]*([^\r\n]*)\r?$/mg,Ed=/^(?:GET|HEAD)$/,Fd=/^\/\//,jc=/\?/,Gd=/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi,
Hd=/([?&])_=[^&]*/,kc=/^([\w\+\.\-]+:)(?:\/\/([^\/?#:]*)(?::(\d+)|)|)/,lc=g.fn.load,Va={

},mc={

},nc=["*/"]+["*"];
try{
ja=xc.href
}catch(Qd){
ja=z.createElement("a"),ja.href="",ja=ja.href
}oa=kc.exec(ja.toLowerCase())||[];
g.fn.load=function(b,e,d){
if("string"!=typeof b&&lc)return lc.apply(this,arguments);
if(!this.length)return this;
var f,m,j,n=this,l=b.indexOf(" ");
return 0<=l&&(f=b.slice(l,b.length),b=b.slice(0,l)),g.isFunction(e)?(d=e,e=c):e&&"object"==typeof e&&(m="POST"),g.ajax({
url:b,type:m,dataType:"html",
data:e,complete:function(b,c){
d&&n.each(d,j||[b.responseText,c,b])
}
}).done(function(b){
j=arguments;
n.html(f?g("<div>").append(b.replace(Gd,"")).find(f):b)
}),this
};
g.each("ajaxStart ajaxStop ajaxComplete ajaxError ajaxSuccess ajaxSend".split(" "),function(b,c){
g.fn[c]=function(b){
return this.on(c,b)
}
});
g.each(["get","post"],function(b,e){
g[e]=function(b,d,f,m){
return g.isFunction(d)&&(m=m||f,f=d,d=c),g.ajax({
type:e,url:b,data:d,success:f,dataType:m
})
}
});
g.extend({
getScript:function(b,e){
return g.get(b,
c,e,"script")
},getJSON:function(b,c,e){
return g.get(b,c,e,"json")
},ajaxSetup:function(b,c){
return c?wb(b,g.ajaxSettings):(c=b,b=g.ajaxSettings),wb(b,c),b
},ajaxSettings:{
url:ja,isLocal:/^(?:about|app|app\-storage|.+\-extension|file|res|widget):$/.test(oa[1]),global:!0,type:"GET",contentType:"application/x-www-form-urlencoded;
 charset=UTF-8",processData:!0,async:!0,accepts:{
xml:"application/xml, text/xml",html:"text/html",text:"text/plain",json:"application/json, text/javascript","*":nc
},contents:{
xml:/xml/,
html:/html/,json:/json/
},responseFields:{
xml:"responseXML",text:"responseText"
},converters:{
"* text":b.String,"text html":!0,"text json":g.parseJSON,"text xml":g.parseXML
},flatOptions:{
context:!0,url:!0
}
},ajaxPrefilter:vb(Va),ajaxTransport:vb(mc),ajax:function(b,e){
function d(b,e,j,q){
var r,u,y,x,N,P=e;
if(2!==C){
C=2;
l&&clearTimeout(l);
n=c;
m=q||"";
E.readyState=0<b?4:0;
if(j){
x=p;
q=E;
var R,A,G,I,K=x.contents,J=x.dataTypes,L=x.responseFields;
for(A in L)A in j&&(q[L[A]]=j[A]);
for(;
"*"===J[0];
)J.shift(),
R===c&&(R=x.mimeType||q.getResponseHeader("content-type"));
if(R)for(A in K)if(K[A]&&K[A].test(R)){
J.unshift(A);
break
}if(J[0]in j)G=J[0];
else{
for(A in j){
if(!J[0]||x.converters[A+" "+J[0]]){
G=A;
break
}I||(I=A)
}G=G||I
}x=j=G?(G!==J[0]&&J.unshift(G),j[G]):void 0
}if(200<=b&&300>b||304===b)if(p.ifModified&&(N=E.getResponseHeader("Last-Modified"),N&&(g.lastModified[f]=N),N=E.getResponseHeader("Etag"),N&&(g.etag[f]=N)),304===b)P="notmodified",r=!0;
else{
var H;
a:{
r=p;
u=x;
var M,P=r.dataTypes.slice();
j=P[0];
R=
{

};
A=0;
r.dataFilter&&(u=r.dataFilter(u,r.dataType));
if(P[1])for(H in r.converters)R[H.toLowerCase()]=r.converters[H];
for(;
y=P[++A];
)if("*"!==y){
if("*"!==j&&j!==y){
H=R[j+" "+y]||R["* "+y];
if(!H)for(M in R)if(N=M.split(" "),N[1]===y&&(H=R[j+" "+N[0]]||R["* "+N[0]])){
!0===H?H=R[M]:!0!==R[M]&&(y=N[0],P.splice(A--,0,y));
break
}if(!0!==H)if(H&&r["throws"])u=H(u);
else try{
u=H(u)
}catch(O){
H={
state:"parsererror",error:H?O:"No conversion from "+j+" to "+y
};
break a
}
}j=y
}H={
state:"success",data:u
}
}r=H;
P=r.state;

u=r.data;
y=r.error;
r=!y
}else if(y=P,!P||b)P="error",0>b&&(b=0);
E.status=b;
E.statusText=(e||P)+"";
r?z.resolveWith(s,[u,P,E]):z.rejectWith(s,[E,P,y]);
E.statusCode(F);
F=c;
t&&D.trigger("ajax"+(r?"Success":"Error"),[E,p,r?u:y]);
B.fireWith(s,[E,P]);
t&&(D.trigger("ajaxComplete",[E,p]),--g.active||g.event.trigger("ajaxStop"))
}
}"object"==typeof b&&(e=b,b=c);
e=e||{

};
var f,m,j,n,l,r,t,y,p=g.ajaxSetup({

},e),s=p.context||p,D=s!==p&&(s.nodeType||s instanceof g)?g(s):g.event,z=g.Deferred(),B=g.Callbacks("once memory"),
F=p.statusCode||{

},A={

},G={

},C=0,I="canceled",E={
readyState:0,setRequestHeader:function(b,c){
if(!C){
var e=b.toLowerCase();
b=G[e]=G[e]||b;
A[b]=c
}return this
},getAllResponseHeaders:function(){
return 2===C?m:null
},getResponseHeader:function(b){
var e;
if(2===C){
if(!j)for(j={

};
e=Dd.exec(m);
)j[e[1].toLowerCase()]=e[2];
e=j[b.toLowerCase()]
}return e===c?null:e
},overrideMimeType:function(b){
return C||(p.mimeType=b),this
},abort:function(b){
return b=b||I,n&&n.abort(b),d(0,b),this
}
};
z.promise(E);
E.success=E.done;

E.error=E.fail;
E.complete=B.add;
E.statusCode=function(b){
if(b){
var c;
if(2>C)for(c in b)F[c]=[F[c],b[c]];
else c=b[E.status],E.always(c)
}return this
};
p.url=((b||p.url)+"").replace(Cd,"").replace(Fd,oa[1]+"//");
p.dataTypes=g.trim(p.dataType||"*").toLowerCase().split(ea);
null==p.crossDomain&&(r=kc.exec(p.url.toLowerCase())||!1,p.crossDomain=r&&r.join(":")+(r[3]?"":"http:"===r[1]?80:443)!==oa.join(":")+(oa[3]?"":"http:"===oa[1]?80:443));
p.data&&p.processData&&"string"!=typeof p.data&&(p.data=g.param(p.data,
p.traditional));
wa(Va,p,e,E);
if(2===C)return E;
t=p.global;
p.type=p.type.toUpperCase();
p.hasContent=!Ed.test(p.type);
t&&0===g.active++&&g.event.trigger("ajaxStart");
if(!p.hasContent&&(p.data&&(p.url+=(jc.test(p.url)?"&":"?")+p.data,delete p.data),f=p.url,!1===p.cache)){
r=g.now();
var K=p.url.replace(Hd,"$1_="+r);
p.url=K+(K===p.url?(jc.test(p.url)?"&":"?")+"_="+r:"")
}(p.data&&p.hasContent&&!1!==p.contentType||e.contentType)&&E.setRequestHeader("Content-Type",p.contentType);
p.ifModified&&(f=f||p.url,
g.lastModified[f]&&E.setRequestHeader("If-Modified-Since",g.lastModified[f]),g.etag[f]&&E.setRequestHeader("If-None-Match",g.etag[f]));
E.setRequestHeader("Accept",p.dataTypes[0]&&p.accepts[p.dataTypes[0]]?p.accepts[p.dataTypes[0]]+("*"!==p.dataTypes[0]?", "+nc+";
 q=0.01":""):p.accepts["*"]);
for(y in p.headers)E.setRequestHeader(y,p.headers[y]);
if(!p.beforeSend||!1!==p.beforeSend.call(s,E,p)&&2!==C){
I="abort";
for(y in{
success:1,error:1,complete:1
})E[y](p[y]);
if(n=wa(mc,p,e,E)){
E.readyState=1;
t&&D.trigger("ajaxSend",
[E,p]);
p.async&&0<p.timeout&&(l=setTimeout(function(){
E.abort("timeout")
},p.timeout));
try{
C=1,n.send(A,d)
}catch(J){
if(2>C)d(-1,J);
else throw J;

}
}else d(-1,"No Transport");
return E
}return E.abort()
},active:0,lastModified:{

},etag:{

}
});
var oc=[],Id=/\?/,Sa=/(=)\?(?=&|$)|\?\?/,Jd=g.now();
g.ajaxSetup({
jsonp:"callback",jsonpCallback:function(){
var b=oc.pop()||g.expando+"_"+Jd++;
return this[b]=!0,b
}
});
g.ajaxPrefilter("json jsonp",function(e,d,f){
var m,j,n,l=e.data,r=e.url,t=!1!==e.jsonp,p=t&&Sa.test(r),
y=t&&!p&&"string"==typeof l&&!(e.contentType||"").indexOf("application/x-www-form-urlencoded")&&Sa.test(l);
if("jsonp"===e.dataTypes[0]||p||y)return m=e.jsonpCallback=g.isFunction(e.jsonpCallback)?e.jsonpCallback():e.jsonpCallback,j=b[m],p?e.url=r.replace(Sa,"$1"+m):y?e.data=l.replace(Sa,"$1"+m):t&&(e.url+=(Id.test(r)?"&":"?")+e.jsonp+"="+m),e.converters["script json"]=function(){
return n||g.error(m+" was not called"),n[0]
},e.dataTypes[0]="json",b[m]=function(){
n=arguments
},f.always(function(){
b[m]=
j;
e[m]&&(e.jsonpCallback=d.jsonpCallback,oc.push(m));
n&&g.isFunction(j)&&j(n[0]);
n=j=c
}),"script"
});
g.ajaxSetup({
accepts:{
script:"text/javascript, application/javascript, application/ecmascript, application/x-ecmascript"
},contents:{
script:/javascript|ecmascript/
},converters:{
"text script":function(b){
return g.globalEval(b),b
}
}
});
g.ajaxPrefilter("script",function(b){
b.cache===c&&(b.cache=!1);
b.crossDomain&&(b.type="GET",b.global=!1)
});
g.ajaxTransport("script",function(b){
if(b.crossDomain){
var e,d=
z.head||z.getElementsByTagName("head")[0]||z.documentElement;
return{
send:function(g,f){
e=z.createElement("script");
e.async="async";
b.scriptCharset&&(e.charset=b.scriptCharset);
e.src=b.url;
e.onload=e.onreadystatechange=function(b,g){
if(g||!e.readyState||/loaded|complete/.test(e.readyState))e.onload=e.onreadystatechange=null,d&&e.parentNode&&d.removeChild(e),e=c,g||f(200,"success")
};
d.insertBefore(e,d.firstChild)
},abort:function(){
e&&e.onload(0,1)
}
}
}
});
var pa,qb=b.ActiveXObject?function(){
for(var b in pa)pa[b](0,
1)
}:!1,Kd=0;
g.ajaxSettings.xhr=b.ActiveXObject?function(){
var c;
if(!(c=!this.isLocal&&xb()))a:{
try{
c=new b.ActiveXObject("Microsoft.XMLHTTP");
break a
}catch(e){

}c=void 0
}return c
}:xb;
var rb=g.ajaxSettings.xhr();
g.extend(g.support,{
ajax:!!rb,cors:!!rb&&"withCredentials"in rb
});
g.support.ajax&&g.ajaxTransport(function(e){
if(!e.crossDomain||g.support.cors){
var d;
return{
send:function(f,m){
var j,n,l=e.xhr();
e.username?l.open(e.type,e.url,e.async,e.username,e.password):l.open(e.type,e.url,e.async);
if(e.xhrFields)for(n in e.xhrFields)l[n]=
e.xhrFields[n];
e.mimeType&&l.overrideMimeType&&l.overrideMimeType(e.mimeType);
!e.crossDomain&&!f["X-Requested-With"]&&(f["X-Requested-With"]="XMLHttpRequest");
try{
for(n in f)l.setRequestHeader(n,f[n])
}catch(r){

}l.send(e.hasContent&&e.data||null);
d=function(b,f){
var n,r,t,p,y;
try{
if(d&&(f||4===l.readyState))if(d=c,j&&(l.onreadystatechange=g.noop,qb&&delete pa[j]),f)4!==l.readyState&&l.abort();
else{
n=l.status;
t=l.getAllResponseHeaders();
p={

};
(y=l.responseXML)&&y.documentElement&&(p.xml=y);
try{
p.text=
l.responseText
}catch(x){

}try{
r=l.statusText
}catch(s){
r=""
}!n&&e.isLocal&&!e.crossDomain?n=p.text?200:404:1223===n&&(n=204)
}
}catch(D){
f||m(-1,D)
}p&&m(n,r,p,t)
};
e.async?4===l.readyState?setTimeout(d,0):(j=++Kd,qb&&(pa||(pa={

},g(b).unload(qb)),pa[j]=d),l.onreadystatechange=d):d()
},abort:function(){
d&&d(0,1)
}
}
}
});
var xa,Ta,Ld=/^(?:toggle|show|hide)$/,Md=RegExp("^(?:([-+])=|)("+Ba+")([a-z%]*)$","i"),Nd=/queueHooks$/,ya=[function(b,c,e){
var d,f,m,j,n,l,r=this,t=b.style,p={

},y=[],s=b.nodeType&&B(b);
e.queue||
(n=g._queueHooks(b,"fx"),null==n.unqueued&&(n.unqueued=0,l=n.empty.fire,n.empty.fire=function(){
n.unqueued||l()
}),n.unqueued++,r.always(function(){
r.always(function(){
n.unqueued--;
g.queue(b,"fx").length||n.empty.fire()
})
}));
1===b.nodeType&&("height"in c||"width"in c)&&(e.overflow=[t.overflow,t.overflowX,t.overflowY],"inline"===g.css(b,"display")&&"none"===g.css(b,"float")&&(!g.support.inlineBlockNeedsLayout||"inline"===ca(b.nodeName)?t.display="inline-block":t.zoom=1));
e.overflow&&(t.overflow="hidden",
g.support.shrinkWrapBlocks||r.done(function(){
t.overflow=e.overflow[0];
t.overflowX=e.overflow[1];
t.overflowY=e.overflow[2]
}));
for(d in c)f=c[d],Ld.exec(f)&&(delete c[d],f!==(s?"hide":"show")&&y.push(d));
if(f=y.length){
m=g._data(b,"fxshow")||g._data(b,"fxshow",{

});
s?g(b).show():r.done(function(){
g(b).hide()
});
r.done(function(){
var c;
g.removeData(b,"fxshow",!0);
for(c in p)g.style(b,c,p[c])
});
for(d=0;
d<f;
d++)c=y[d],j=r.createTween(c,s?m[c]:0),p[c]=m[c]||g.style(b,c),c in m||(m[c]=j.start,s&&(j.end=j.start,
j.start="width"===c||"height"===c?1:0))
}
}],qa={
"*":[function(b,c){
var e,d,f=this.createTween(b,c),m=Md.exec(c),j=f.cur(),n=+j||0,l=1,r=20;
if(m){
e=+m[2];
d=m[3]||(g.cssNumber[b]?"":"px");
if("px"!==d&&n){
n=g.css(f.elem,b,!0)||e||1;
do l=l||".5",n/=l,g.style(f.elem,b,n+d);
while(l!==(l=f.cur()/j)&&1!==l&&--r)
}f.unit=d;
f.start=n;
f.end=m[1]?n+(m[1]+1)*e:e
}return f
}]
};
g.Animation=g.extend(zb,{
tweener:function(b,c){
g.isFunction(b)?(c=b,b=["*"]):b=b.split(" ");
for(var e,d=0,f=b.length;
d<f;
d++)e=b[d],qa[e]=qa[e]||
[],qa[e].unshift(c)
},prefilter:function(b,c){
c?ya.unshift(b):ya.push(b)
}
});
g.Tween=O;
O.prototype={
constructor:O,init:function(b,c,e,d,f,m){
this.elem=b;
this.prop=e;
this.easing=f||"swing";
this.options=c;
this.start=this.now=this.cur();
this.end=d;
this.unit=m||(g.cssNumber[e]?"":"px")
},cur:function(){
var b=O.propHooks[this.prop];
return b&&b.get?b.get(this):O.propHooks._default.get(this)
},run:function(b){
var c,e=O.propHooks[this.prop];
return this.options.duration?this.pos=c=g.easing[this.easing](b,this.options.duration*
b,0,1,this.options.duration):this.pos=c=b,this.now=(this.end-this.start)*c+this.start,this.options.step&&this.options.step.call(this.elem,this.now,this),e&&e.set?e.set(this):O.propHooks._default.set(this),this
}
};
O.prototype.init.prototype=O.prototype;
O.propHooks={
_default:{
get:function(b){
var c;
return null==b.elem[b.prop]||b.elem.style&&null!=b.elem.style[b.prop]?(c=g.css(b.elem,b.prop,!1,""),!c||"auto"===c?0:c):b.elem[b.prop]
},set:function(b){
g.fx.step[b.prop]?g.fx.step[b.prop](b):b.elem.style&&
(null!=b.elem.style[g.cssProps[b.prop]]||g.cssHooks[b.prop])?g.style(b.elem,b.prop,b.now+b.unit):b.elem[b.prop]=b.now
}
}
};
O.propHooks.scrollTop=O.propHooks.scrollLeft={
set:function(b){
b.elem.nodeType&&b.elem.parentNode&&(b.elem[b.prop]=b.now)
}
};
g.each(["toggle","show","hide"],function(b,c){
var e=g.fn[c];
g.fn[c]=function(d,f,m){
return null==d||"boolean"==typeof d||!b&&g.isFunction(d)&&g.isFunction(f)?e.apply(this,arguments):this.animate(za(c,!0),d,f,m)
}
});
g.fn.extend({
fadeTo:function(b,c,e,d){
return this.filter(B).css("opacity",
0).show().end().animate({
opacity:c
},b,e,d)
},animate:function(b,c,e,d){
var f=g.isEmptyObject(b),m=g.speed(c,e,d);
c=function(){
var c=zb(this,g.extend({

},b),m);
f&&c.stop(!0)
};
return f||!1===m.queue?this.each(c):this.queue(m.queue,c)
},stop:function(b,e,d){
var f=function(b){
var c=b.stop;
delete b.stop;
c(d)
};
return"string"!=typeof b&&(d=e,e=b,b=c),e&&!1!==b&&this.queue(b||"fx",[]),this.each(function(){
var c=!0,e=null!=b&&b+"queueHooks",m=g.timers,j=g._data(this);
if(e)j[e]&&j[e].stop&&f(j[e]);
else for(e in j)j[e]&&
j[e].stop&&Nd.test(e)&&f(j[e]);
for(e=m.length;
e--;
)m[e].elem===this&&(null==b||m[e].queue===b)&&(m[e].anim.stop(d),c=!1,m.splice(e,1));
(c||!d)&&g.dequeue(this,b)
})
}
});
g.each({
slideDown:za("show"),slideUp:za("hide"),slideToggle:za("toggle"),fadeIn:{
opacity:"show"
},fadeOut:{
opacity:"hide"
},fadeToggle:{
opacity:"toggle"
}
},function(b,c){
g.fn[b]=function(b,e,d){
return this.animate(c,b,e,d)
}
});
g.speed=function(b,c,e){
var d=b&&"object"==typeof b?g.extend({

},b):{
complete:e||!e&&c||g.isFunction(b)&&b,duration:b,
easing:e&&c||c&&!g.isFunction(c)&&c
};
d.duration=g.fx.off?0:"number"==typeof d.duration?d.duration:d.duration in g.fx.speeds?g.fx.speeds[d.duration]:g.fx.speeds._default;
if(null==d.queue||!0===d.queue)d.queue="fx";
return d.old=d.complete,d.complete=function(){
g.isFunction(d.old)&&d.old.call(this);
d.queue&&g.dequeue(this,d.queue)
},d
};
g.easing={
linear:function(b){
return b
},swing:function(b){
return 0.5-Math.cos(b*Math.PI)/2
}
};
g.timers=[];
g.fx=O.prototype.init;
g.fx.tick=function(){
for(var b,c=g.timers,
e=0;
e<c.length;
e++)b=c[e],!b()&&c[e]===b&&c.splice(e--,1);
c.length||g.fx.stop()
};
g.fx.timer=function(b){
b()&&g.timers.push(b)&&!Ta&&(Ta=setInterval(g.fx.tick,g.fx.interval))
};
g.fx.interval=13;
g.fx.stop=function(){
clearInterval(Ta);
Ta=null
};
g.fx.speeds={
slow:600,fast:200,_default:400
};
g.fx.step={

};
g.expr&&g.expr.filters&&(g.expr.filters.animated=function(b){
return g.grep(g.timers,function(c){
return b===c.elem
}).length
});
var pc=/^(?:body|html)$/i;
g.fn.offset=function(b){
if(arguments.length)return b===
c?this:this.each(function(c){
g.offset.setOffset(this,b,c)
});
var e,d,f,m,j,n,l,r={
top:0,left:0
},t=this[0],p=t&&t.ownerDocument;
if(p)return(d=p.body)===t?g.offset.bodyOffset(t):(e=p.documentElement,g.contains(e,t)?("undefined"!=typeof t.getBoundingClientRect&&(r=t.getBoundingClientRect()),f=Ab(p),m=e.clientTop||d.clientTop||0,j=e.clientLeft||d.clientLeft||0,n=f.pageYOffset||e.scrollTop,l=f.pageXOffset||e.scrollLeft,{
top:r.top+n-m,left:r.left+l-j
}):r)
};
g.offset={
bodyOffset:function(b){
var c=b.offsetTop,
e=b.offsetLeft;
return g.support.doesNotIncludeMarginInBodyOffset&&(c+=parseFloat(g.css(b,"marginTop"))||0,e+=parseFloat(g.css(b,"marginLeft"))||0),{
top:c,left:e
}
},setOffset:function(b,c,e){
var d=g.css(b,"position");
"static"===d&&(b.style.position="relative");
var f=g(b),m=f.offset(),j=g.css(b,"top"),n=g.css(b,"left"),l={

},r={

},t,p;
("absolute"===d||"fixed"===d)&&-1<g.inArray("auto",[j,n])?(r=f.position(),t=r.top,p=r.left):(t=parseFloat(j)||0,p=parseFloat(n)||0);
g.isFunction(c)&&(c=c.call(b,e,m));
null!=
c.top&&(l.top=c.top-m.top+t);
null!=c.left&&(l.left=c.left-m.left+p);
"using"in c?c.using.call(b,l):f.css(l)
}
};
g.fn.extend({
position:function(){
if(this[0]){
var b=this[0],c=this.offsetParent(),e=this.offset(),d=pc.test(c[0].nodeName)?{
top:0,left:0
}:c.offset();
return e.top-=parseFloat(g.css(b,"marginTop"))||0,e.left-=parseFloat(g.css(b,"marginLeft"))||0,d.top+=parseFloat(g.css(c[0],"borderTopWidth"))||0,d.left+=parseFloat(g.css(c[0],"borderLeftWidth"))||0,{
top:e.top-d.top,left:e.left-d.left
}
}
},offsetParent:function(){
return this.map(function(){
for(var b=
this.offsetParent||z.body;
b&&!pc.test(b.nodeName)&&"static"===g.css(b,"position");
)b=b.offsetParent;
return b||z.body
})
}
});
g.each({
scrollLeft:"pageXOffset",scrollTop:"pageYOffset"
},function(b,e){
var d=/Y/.test(e);
g.fn[b]=function(f){
return g.access(this,function(b,f,m){
var j=Ab(b);
if(m===c)return j?e in j?j[e]:j.document.documentElement[f]:b[f];
j?j.scrollTo(d?g(j).scrollLeft():m,d?m:g(j).scrollTop()):b[f]=m
},b,f,arguments.length,null)
}
});
g.each({
Height:"height",Width:"width"
},function(b,e){
g.each({
padding:"inner"+
b,content:e,"":"outer"+b
},function(d,f){
g.fn[f]=function(f,m){
var j=arguments.length&&(d||"boolean"!=typeof f),n=d||(!0===f||!0===m?"margin":"border");
return g.access(this,function(e,d,f){
var m;
return g.isWindow(e)?e.document.documentElement["client"+b]:9===e.nodeType?(m=e.documentElement,Math.max(e.body["scroll"+b],m["scroll"+b],e.body["offset"+b],m["offset"+b],m["client"+b])):f===c?g.css(e,d,f,n):g.style(e,d,f,n)
},e,j?f:c,j,null)
}
})
});
b.jQuery=b.$=g;
"function"==typeof define&&define.amd&&define.amd.jQuery&&
define("jquery",[],function(){
return g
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
c=0;
c<b.length;
c++)b[c].substr(0,8)
}
}function orientationHandler(){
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
document.ontouchmove=function(b){
window.scrollTo(0,1);
b.preventDefault()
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
var j=c[d].split("=");
if(decodeURIComponent(j[0])==b)return decodeURIComponent(j[1])
}
}this.jukebox={

};

jukebox.Player=function(b,c){
this.id=++jukebox.__jukeboxId;
this.origin=c||null;
this.settings={

};
for(var d in this.defaults)this.settings[d]=this.defaults[d];
if("[object Object]"===Object.prototype.toString.call(b))for(var j in b)this.settings[j]=b[j];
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

},j;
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
for(j in this.HTML5API)this[j]=this.HTML5API[j];
1<d.channels?!0===c.autoplay?this.context.autoplay=!0:void 0!==c.spritemap[c.autoplay]&&this.play(c.autoplay):1===d.channels&&void 0!==c.spritemap[c.autoplay]&&(this.backgroundMusic=c.spritemap[c.autoplay],this.backgroundMusic.started=Date.now?
Date.now():+new Date,this.play(c.autoplay));
1==d.channels&&!0!==c.canPlayBackground&&(window.addEventListener("pagehide",function(){
null!==b.isPlaying&&(b.pause(),b.__wasAutoPaused=!0)
}),window.addEventListener("pageshow",function(){
b.__wasAutoPaused&&(b.resume(),delete b._wasAutoPaused)
}))
}else if(!0===d.flashaudio){
for(j in this.FLASHAPI)this[j]=this.FLASHAPI[j];
d=["id=jukebox-flashstream-"+this.id,"autoplay="+c.autoplay,"file="+window.encodeURIComponent(this.resource)];
this.__initFlashContext(d);

!0===c.autoplay?this.play(0):c.spritemap[c.autoplay]&&this.play(c.autoplay)
}else throw"Your Browser does not support Flash Audio or HTML5 Audio.";

},__initFlashContext:function(b){
var c,d=this.settings.flashMediaElement,j,f={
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
f.movie=d+"?x="+(Date.now?Date.now():+new Date);
f.flashvars=b.join("&amp;
");
for(j in f)b=document.createElement("param"),b.setAttribute("name",j),b.setAttribute("value",f[j]),l.appendChild(b);
c.outerHTML=l.outerHTML;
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
for(j in f)c.setAttribute(j,f[j]);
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
var d=this.settings.spritemap,j;
if(void 0!==d[b])j=d[b].start;
else if("number"===typeof b){
j=b;
for(var f in d)if(j>=d[f].start&&j<=
d[f].end){
b=f;
break
}
}void 0!==j&&"[object Object]"===Object.prototype.toString.call(d[b])&&(this.isPlaying=this.settings.spritemap[b],this.context.play&&this.context.play(),this.wasReady=this.setCurrentTime(j))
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
d,j,f=0,l=c.length;
f<l;
f++)if(j=c[f].e,c[f].m.length&&"object"===typeof c[f].m)for(var p=0,s=c[f].m.length;
p<s;
p++)if(d=c[f].m[p],""!==b.canPlayType(d)){
this.codecs[j]=d;
break
}else this.codecs[j]||(this.codecs[j]=!1);
this.features.html5audio=!(!this.codecs.mp3&&!this.codecs.ogg&&!this.codecs.webm&&!this.codecs.wav);
this.features.channels=8;
b.volume=0.1337;
this.features.volume=!!(1E-4>Math.abs(b.volume-0.1337));
navigator.userAgent.match(/iPhone|iPod|iPad/i)&&(this.features.channels=1)
}this.features.flashaudio=
!!navigator.mimeTypes["application/x-shockwave-flash"]||!!navigator.plugins["Shockwave Flash"]||!1;
if(window.ActiveXObject)try{
new ActiveXObject("ShockwaveFlash.ShockwaveFlash.10"),this.features.flashaudio=!0
}catch(e){

}!0===this.settings.useFlash&&(this.features.flashaudio=!0);
!0===this.features.flashaudio&&!this.features.html5audio&&(this.codecs.mp3="audio/mp3",this.codecs.mpga="audio/mpeg",this.codecs.mp4="audio/mp4",this.codecs.m4a="audio/mp4",this.codecs["3gp"]="audio/3gpp",this.codecs.amr="audio/amr",
this.features.volume=!0,this.features.channels=1)
},__getPlayerById:function(b){
return this.__players&&void 0!==this.__players[b]?this.__players[b]:null
},__getClone:function(b,c){
for(var d in this.__clones){
var j=this.__clones[d];
if(null===j.isPlaying&&j.origin===b)return j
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
var j=b[c],f=j.match(/\.([^\.]*)$/)[1];

if(f&&this.codecs[f])return j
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
var b=function(){
this.init()
};
b.prototype={
init:function(){
var b=this||c;
b._codecs={

};
b._howls=[];
b._muted=!1;
b._volume=1;
b._canPlayEvent="canplaythrough";
b._navigator="undefined"!==typeof window&&window.navigator?window.navigator:null;
b.masterGain=null;
b.noAudio=!1;
b.usingWebAudio=!0;
b.autoSuspend=!0;
b.ctx=null;
b.mobileAutoEnable=!0;
b._setup();
return b
},volume:function(b){
var d=this||c;
b=parseFloat(b);
d.ctx||s();
if("undefined"!==typeof b&&0<=b&&1>=b){
d._volume=b;
if(d._muted)return d;

d.usingWebAudio&&(d.masterGain.gain.value=b);
for(var f=0;
f<d._howls.length;
f++)if(!d._howls[f]._webAudio)for(var j=d._howls[f]._getSoundIds(),l=0;
l<j.length;
l++){
var p=d._howls[f]._soundById(j[l]);
p&&p._node&&(p._node.volume=p._volume*b)
}return d
}return d._volume
},mute:function(b){
var d=this||c;
d.ctx||s();
d._muted=b;
d.usingWebAudio&&(d.masterGain.gain.value=b?0:d._volume);
for(var f=0;
f<d._howls.length;
f++)if(!d._howls[f]._webAudio)for(var j=d._howls[f]._getSoundIds(),l=0;
l<j.length;
l++){
var p=d._howls[f]._soundById(j[l]);

p&&p._node&&(p._node.muted=b?!0:p._muted)
}return d
},unload:function(){
for(var b=this||c,d=b._howls.length-1;
0<=d;
d--)b._howls[d].unload();
b.usingWebAudio&&b.ctx&&"undefined"!==typeof b.ctx.close&&(b.ctx.close(),b.ctx=null,s());
return b
},codecs:function(b){
return(this||c)._codecs[b.replace(/^x-/,"")]
},_setup:function(){
var b=this||c;
b.state=b.ctx?b.ctx.state||"running":"running";
b._autoSuspend();
if(!b.usingWebAudio)if("undefined"!==typeof Audio)try{
var d=new Audio;
"undefined"===typeof d.oncanplaythrough&&
(b._canPlayEvent="canplay")
}catch(f){
b.noAudio=!0
}else b.noAudio=!0;
try{
d=new Audio,d.muted&&(b.noAudio=!0)
}catch(j){

}b.noAudio||b._setupCodecs();
return b
},_setupCodecs:function(){
var b=this||c,d=null;
try{
d="undefined"!==typeof Audio?new Audio:null
}catch(f){
return b
}if(!d||"function"!==typeof d.canPlayType)return b;
var j=d.canPlayType("audio/mpeg;
").replace(/^no$/,""),l=b._navigator&&b._navigator.userAgent.match(/OPR\/([0-6].)/g),l=l&&33>parseInt(l[0].split("/")[1],10);
b._codecs={
mp3:!(l||!j&&!d.canPlayType("audio/mp3;
").replace(/^no$/,
"")),mpeg:!!j,opus:!!d.canPlayType('audio/ogg;
 codecs="opus"').replace(/^no$/,""),ogg:!!d.canPlayType('audio/ogg;
 codecs="vorbis"').replace(/^no$/,""),oga:!!d.canPlayType('audio/ogg;
 codecs="vorbis"').replace(/^no$/,""),wav:!!d.canPlayType('audio/wav;
 codecs="1"').replace(/^no$/,""),aac:!!d.canPlayType("audio/aac;
").replace(/^no$/,""),caf:!!d.canPlayType("audio/x-caf;
").replace(/^no$/,""),m4a:!!(d.canPlayType("audio/x-m4a;
")||d.canPlayType("audio/m4a;
")||d.canPlayType("audio/aac;
")).replace(/^no$/,
""),mp4:!!(d.canPlayType("audio/x-mp4;
")||d.canPlayType("audio/mp4;
")||d.canPlayType("audio/aac;
")).replace(/^no$/,""),weba:!!d.canPlayType('audio/webm;
 codecs="vorbis"').replace(/^no$/,""),webm:!!d.canPlayType('audio/webm;
 codecs="vorbis"').replace(/^no$/,""),dolby:!!d.canPlayType('audio/mp4;
 codecs="ec-3"').replace(/^no$/,""),flac:!!(d.canPlayType("audio/x-flac;
")||d.canPlayType("audio/flac;
")).replace(/^no$/,"")
};
return b
},_enableMobileAudio:function(){
var b=this||c,d=/iPhone|iPad|iPod|Android|BlackBerry|BB10|Silk|Mobi/i.test(b._navigator&&
b._navigator.userAgent),f=!!("ontouchend"in window||b._navigator&&0<b._navigator.maxTouchPoints||b._navigator&&0<b._navigator.msMaxTouchPoints);
if(!b._mobileEnabled&&b.ctx&&(d||f)){
b._mobileEnabled=!1;
!b._mobileUnloaded&&44100!==b.ctx.sampleRate&&(b._mobileUnloaded=!0,b.unload());
b._scratchBuffer=b.ctx.createBuffer(1,1,22050);
var j=function(){
var c=b.ctx.createBufferSource();
c.buffer=b._scratchBuffer;
c.connect(b.ctx.destination);
"undefined"===typeof c.start?c.noteOn(0):c.start(0);
c.onended=function(){
c.disconnect(0);

b._mobileEnabled=!0;
b.mobileAutoEnable=!1;
document.removeEventListener("touchend",j,!0)
}
};
document.addEventListener("touchend",j,!0);
return b
}
},_autoSuspend:function(){
var b=this;
if(b.autoSuspend&&b.ctx&&"undefined"!==typeof b.ctx.suspend&&c.usingWebAudio){
for(var d=0;
d<b._howls.length;
d++)if(b._howls[d]._webAudio)for(var f=0;
f<b._howls[d]._sounds.length;
f++)if(!b._howls[d]._sounds[f]._paused)return b;
b._suspendTimer&&clearTimeout(b._suspendTimer);
b._suspendTimer=setTimeout(function(){
b.autoSuspend&&
(b._suspendTimer=null,b.state="suspending",b.ctx.suspend().then(function(){
b.state="suspended";
b._resumeAfterSuspend&&(delete b._resumeAfterSuspend,b._autoResume())
}))
},3E4);
return b
}
},_autoResume:function(){
var b=this;
if(b.ctx&&"undefined"!==typeof b.ctx.resume&&c.usingWebAudio)return"running"===b.state&&b._suspendTimer?(clearTimeout(b._suspendTimer),b._suspendTimer=null):"suspended"===b.state?(b.state="resuming",b.ctx.resume().then(function(){
b.state="running";
for(var c=0;
c<b._howls.length;
c++)b._howls[c]._emit("resume")
}),
b._suspendTimer&&(clearTimeout(b._suspendTimer),b._suspendTimer=null)):"suspending"===b.state&&(b._resumeAfterSuspend=!0),b
}
};
var c=new b,d=function(b){
!b.src||0===b.src.length?console.error("An array of source files must be passed with any new Howl."):this.init(b)
};
d.prototype={
init:function(b){
var d=this;
c.ctx||s();
d._autoplay=b.autoplay||!1;
d._format="string"!==typeof b.format?b.format:[b.format];
d._html5=b.html5||!1;
d._muted=b.mute||!1;
d._loop=b.loop||!1;
d._pool=b.pool||5;
d._preload="boolean"===
typeof b.preload?b.preload:!0;
d._rate=b.rate||1;
d._sprite=b.sprite||{

};
d._src="string"!==typeof b.src?b.src:[b.src];
d._volume=void 0!==b.volume?b.volume:1;
d._duration=0;
d._state="unloaded";
d._sounds=[];
d._endTimers={

};
d._queue=[];
d._onend=b.onend?[{
fn:b.onend
}]:[];
d._onfade=b.onfade?[{
fn:b.onfade
}]:[];
d._onload=b.onload?[{
fn:b.onload
}]:[];
d._onloaderror=b.onloaderror?[{
fn:b.onloaderror
}]:[];
d._onpause=b.onpause?[{
fn:b.onpause
}]:[];
d._onplay=b.onplay?[{
fn:b.onplay
}]:[];
d._onstop=b.onstop?[{
fn:b.onstop
}]:
[];
d._onmute=b.onmute?[{
fn:b.onmute
}]:[];
d._onvolume=b.onvolume?[{
fn:b.onvolume
}]:[];
d._onrate=b.onrate?[{
fn:b.onrate
}]:[];
d._onseek=b.onseek?[{
fn:b.onseek
}]:[];
d._onresume=[];
d._webAudio=c.usingWebAudio&&!d._html5;
"undefined"!==typeof c.ctx&&c.ctx&&c.mobileAutoEnable&&c._enableMobileAudio();
c._howls.push(d);
d._autoplay&&d._queue.push({
event:"play",action:function(){
d.play()
}
});
d._preload&&d.load();
return d
},load:function(){
var b=null;
if(c.noAudio)this._emit("loaderror",null,"No audio support.");

else{
"string"===typeof this._src&&(this._src=[this._src]);
for(var d=0;
d<this._src.length;
d++){
var n,r;
if(this._format&&this._format[d])n=this._format[d];
else{
r=this._src[d];
if("string"!==typeof r){
this._emit("loaderror",null,"Non-string found in selected audio sources - ignoring.");
continue
}(n=/^data:audio\/([^;
,]+);
/i.exec(r))||(n=/\.([^.]+)$/.exec(r.split("?",1)[0]));
n&&(n=n[1].toLowerCase())
}if(c.codecs(n)){
b=this._src[d];
break
}
}if(b){
this._src=b;
this._state="loading";
"https:"===window.location.protocol&&
"http:"===b.slice(0,5)&&(this._html5=!0,this._webAudio=!1);
new j(this);
if(this._webAudio){
var t=this,y=t._src;
if(f[y])t._duration=f[y].duration,p(t);
else if(/^data:[^;
]+;
base64,/.test(y)){
b=atob(y.split(",")[1]);
d=new Uint8Array(b.length);
for(n=0;
n<b.length;
++n)d[n]=b.charCodeAt(n);
l(d.buffer,t)
}else{
var s=new XMLHttpRequest;
s.open("GET",y,!0);
s.responseType="arraybuffer";
s.onload=function(){
var b=(s.status+"")[0];
"0"!==b&&"2"!==b&&"3"!==b?t._emit("loaderror",null,"Failed loading audio file with status: "+
s.status+"."):l(s.response,t)
};
s.onerror=function(){
t._webAudio&&(t._html5=!0,t._webAudio=!1,t._sounds=[],delete f[y],t.load())
};
try{
s.send()
}catch(B){
s.onerror()
}
}
}return this
}this._emit("loaderror",null,"No codec support for selected audio sources.")
}
},play:function(b,d){
var f=this,j=null;
if("number"===typeof b)j=b,b=null;
else{
if("string"===typeof b&&"loaded"===f._state&&!f._sprite[b])return null;
if("undefined"===typeof b){
b="__default";
for(var l=0,p=0;
p<f._sounds.length;
p++)f._sounds[p]._paused&&
!f._sounds[p]._ended&&(l++,j=f._sounds[p]._id);
1===l?b=null:j=null
}
}var s=j?f._soundById(j):f._inactiveSound();
if(!s)return null;
j&&!b&&(b=s._sprite||"__default");
if("loaded"!==f._state&&!f._sprite[b])return f._queue.push({
event:"play",action:function(){
f.play(f._soundById(s._id)?s._id:void 0)
}
}),s._id;
if(j&&!s._paused)return d||setTimeout(function(){
f._emit("play",s._id)
},0),s._id;
f._webAudio&&c._autoResume();
var B=Math.max(0,0<s._seek?s._seek:f._sprite[b][0]/1E3),G=Math.max(0,(f._sprite[b][0]+f._sprite[b][1])/
1E3-B),F=1E3*G/Math.abs(s._rate);
s._paused=!1;
s._ended=!1;
s._sprite=b;
s._seek=B;
s._start=f._sprite[b][0]/1E3;
s._stop=(f._sprite[b][0]+f._sprite[b][1])/1E3;
s._loop=!(!s._loop&&!f._sprite[b][2]);
var C=s._node;
if(f._webAudio)j=function(){
f._refreshBuffer(s);
C.gain.setValueAtTime(s._muted||f._muted?0:s._volume,c.ctx.currentTime);
s._playStart=c.ctx.currentTime;
"undefined"===typeof C.bufferSource.start?s._loop?C.bufferSource.noteGrainOn(0,B,86400):C.bufferSource.noteGrainOn(0,B,G):s._loop?C.bufferSource.start(0,
B,86400):C.bufferSource.start(0,B,G);
Infinity!==F&&(f._endTimers[s._id]=setTimeout(f._ended.bind(f,s),F));
d||setTimeout(function(){
f._emit("play",s._id)
},0)
},l="running"===c.state,"loaded"===f._state&&l?j():(f.once(l?"load":"resume",j,l?s._id:null),f._clearTimer(s._id));
else{
var Y=function(){
C.currentTime=B;
C.muted=s._muted||f._muted||c._muted||C.muted;
C.volume=s._volume*c.volume();
C.playbackRate=s._rate;
setTimeout(function(){
C.play();
Infinity!==F&&(f._endTimers[s._id]=setTimeout(f._ended.bind(f,
s),F));
d||f._emit("play",s._id)
},0)
},j="loaded"===f._state&&(window&&window.ejecta||!C.readyState&&c._navigator.isCocoonJS);
if(4===C.readyState||j)Y();
else{
var ca=function(){
Y();
C.removeEventListener(c._canPlayEvent,ca,!1)
};
C.addEventListener(c._canPlayEvent,ca,!1);
f._clearTimer(s._id)
}
}return s._id
},pause:function(b,c){
var d=this;
if("loaded"!==d._state)return d._queue.push({
event:"pause",action:function(){
d.pause(b)
}
}),d;
for(var f=d._getSoundIds(b),j=0;
j<f.length;
j++){
d._clearTimer(f[j]);
var l=d._soundById(f[j]);

if(l&&!l._paused&&(l._seek=d.seek(f[j]),l._rateSeek=0,l._paused=!0,d._stopFade(f[j]),l._node))if(d._webAudio){
if(!l._node.bufferSource)break;
"undefined"===typeof l._node.bufferSource.stop?l._node.bufferSource.noteOff(0):l._node.bufferSource.stop(0);
d._cleanBuffer(l._node)
}else(!isNaN(l._node.duration)||Infinity===l._node.duration)&&l._node.pause();
c||d._emit("pause",l?l._id:null)
}return d
},stop:function(b,c){
var d=this;
if("loaded"!==d._state)return d._queue.push({
event:"stop",action:function(){
d.stop(b)
}
}),
d;
for(var f=d._getSoundIds(b),j=0;
j<f.length;
j++){
d._clearTimer(f[j]);
var l=d._soundById(f[j]);
if(l&&(l._seek=l._start||0,l._rateSeek=0,l._paused=!0,l._ended=!0,d._stopFade(f[j]),l._node))if(d._webAudio){
if(!l._node.bufferSource){
c||d._emit("stop",l._id);
break
}"undefined"===typeof l._node.bufferSource.stop?l._node.bufferSource.noteOff(0):l._node.bufferSource.stop(0);
d._cleanBuffer(l._node)
}else if(!isNaN(l._node.duration)||Infinity===l._node.duration)l._node.currentTime=l._start||0,l._node.pause();

l&&!c&&d._emit("stop",l._id)
}return d
},mute:function(b,d){
var f=this;
if("loaded"!==f._state)return f._queue.push({
event:"mute",action:function(){
f.mute(b,d)
}
}),f;
if("undefined"===typeof d)if("boolean"===typeof b)f._muted=b;
else return f._muted;
for(var j=f._getSoundIds(d),l=0;
l<j.length;
l++){
var p=f._soundById(j[l]);
p&&(p._muted=b,f._webAudio&&p._node?p._node.gain.setValueAtTime(b?0:p._volume,c.ctx.currentTime):p._node&&(p._node.muted=c._muted?!0:b),f._emit("mute",p._id))
}return f
},volume:function(){
var b=
this,d=arguments,f,j;
if(0===d.length)return b._volume;
1===d.length||2===d.length&&"undefined"===typeof d[1]?0<=b._getSoundIds().indexOf(d[0])?j=parseInt(d[0],10):f=parseFloat(d[0]):2<=d.length&&(f=parseFloat(d[0]),j=parseInt(d[1],10));
var l;
if("undefined"!==typeof f&&0<=f&&1>=f){
if("loaded"!==b._state)return b._queue.push({
event:"volume",action:function(){
b.volume.apply(b,d)
}
}),b;
"undefined"===typeof j&&(b._volume=f);
j=b._getSoundIds(j);
for(var p=0;
p<j.length;
p++)if(l=b._soundById(j[p]))l._volume=
f,d[2]||b._stopFade(j[p]),b._webAudio&&l._node&&!l._muted?l._node.gain.setValueAtTime(f,c.ctx.currentTime):l._node&&!l._muted&&(l._node.volume=f*c.volume()),b._emit("volume",l._id)
}else return(l=j?b._soundById(j):b._sounds[0])?l._volume:0;
return b
},fade:function(b,d,f,j){
var l=this,p=Math.abs(b-d),s=b>d?"out":"in",B=p/0.01,p=0<B?f/B:f;
4>p&&(B=Math.ceil(B/(4/p)),p=4);
if("loaded"!==l._state)return l._queue.push({
event:"fade",action:function(){
l.fade(b,d,f,j)
}
}),l;
l.volume(b,j);
for(var G=l._getSoundIds(j),
F=0;
F<G.length;
F++){
var C=l._soundById(G[F]);
if(C){
j||l._stopFade(G[F]);
if(l._webAudio&&!C._muted){
var Y=c.ctx.currentTime,ca=Y+f/1E3;
C._volume=b;
C._node.gain.setValueAtTime(b,Y);
C._node.gain.linearRampToValueAtTime(d,ca)
}var H=b;
C._interval=setInterval(function(b,c){
0<B&&(H+="in"===s?0.01:-0.01);
H=Math.max(0,H);
H=Math.min(1,H);
H=Math.round(100*H)/100;
l._webAudio?("undefined"===typeof j&&(l._volume=H),c._volume=H):l.volume(H,b,!0);
H===d&&(clearInterval(c._interval),c._interval=null,l.volume(H,b),
l._emit("fade",b))
}.bind(l,G[F],C),p)
}
}return l
},_stopFade:function(b){
var d=this._soundById(b);
d&&d._interval&&(this._webAudio&&d._node.gain.cancelScheduledValues(c.ctx.currentTime),clearInterval(d._interval),d._interval=null,this._emit("fade",b));
return this
},loop:function(){
var b=arguments,c,d;
if(0===b.length)return this._loop;
if(1===b.length)if("boolean"===typeof b[0])this._loop=c=b[0];
else return(b=this._soundById(parseInt(b[0],10)))?b._loop:!1;
else 2===b.length&&(c=b[0],d=parseInt(b[1],10));

d=this._getSoundIds(d);
for(var f=0;
f<d.length;
f++)if(b=this._soundById(d[f]))if(b._loop=c,this._webAudio&&b._node&&b._node.bufferSource&&(b._node.bufferSource.loop=c))b._node.bufferSource.loopStart=b._start||0,b._node.bufferSource.loopEnd=b._stop;
return this
},rate:function(){
var b=this,d=arguments,f,j;
0===d.length?j=b._sounds[0]._id:1===d.length?0<=b._getSoundIds().indexOf(d[0])?j=parseInt(d[0],10):f=parseFloat(d[0]):2===d.length&&(f=parseFloat(d[0]),j=parseInt(d[1],10));
var l;
if("number"===typeof f){
if("loaded"!==
b._state)return b._queue.push({
event:"rate",action:function(){
b.rate.apply(b,d)
}
}),b;
"undefined"===typeof j&&(b._rate=f);
j=b._getSoundIds(j);
for(var p=0;
p<j.length;
p++)if(l=b._soundById(j[p])){
l._rateSeek=b.seek(j[p]);
l._playStart=b._webAudio?c.ctx.currentTime:l._playStart;
l._rate=f;
b._webAudio&&l._node&&l._node.bufferSource?l._node.bufferSource.playbackRate.value=f:l._node&&(l._node.playbackRate=f);
var s=b.seek(j[p]),s=1E3*((b._sprite[l._sprite][0]+b._sprite[l._sprite][1])/1E3-s)/Math.abs(l._rate);

if(b._endTimers[j[p]]||!l._paused)b._clearTimer(j[p]),b._endTimers[j[p]]=setTimeout(b._ended.bind(b,l),s);
b._emit("rate",l._id)
}
}else return(l=b._soundById(j))?l._rate:b._rate;
return b
},seek:function(){
var b=this,d=arguments,f,j;
0===d.length?j=b._sounds[0]._id:1===d.length?0<=b._getSoundIds().indexOf(d[0])?j=parseInt(d[0],10):(j=b._sounds[0]._id,f=parseFloat(d[0])):2===d.length&&(f=parseFloat(d[0]),j=parseInt(d[1],10));
if("undefined"===typeof j)return b;
if("loaded"!==b._state)return b._queue.push({
event:"seek",
action:function(){
b.seek.apply(b,d)
}
}),b;
var l=b._soundById(j);
if(l)if("number"===typeof f&&0<=f){
var p=b.playing(j);
p&&b.pause(j,!0);
l._seek=f;
l._ended=!1;
b._clearTimer(j);
p&&b.play(j,!0);
!b._webAudio&&l._node&&(l._node.currentTime=f);
b._emit("seek",j)
}else return b._webAudio?(f=b.playing(j)?c.ctx.currentTime-l._playStart:0,l._seek+((l._rateSeek?l._rateSeek-l._seek:0)+f*Math.abs(l._rate))):l._node.currentTime;
return b
},playing:function(b){
if("number"===typeof b)return(b=this._soundById(b))?!b._paused:
!1;
for(b=0;
b<this._sounds.length;
b++)if(!this._sounds[b]._paused)return!0;
return!1
},duration:function(b){
var c=this._duration;
(b=this._soundById(b))&&(c=this._sprite[b._sprite][1]/1E3);
return c
},state:function(){
return this._state
},unload:function(){
for(var b=this._sounds,d=0;
d<b.length;
d++){
b[d]._paused||(this.stop(b[d]._id),this._emit("end",b[d]._id));
this._webAudio||(b[d]._node.src="data:audio/wav;
base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQAAAAA=",b[d]._node.removeEventListener("error",
b[d]._errorFn,!1),b[d]._node.removeEventListener(c._canPlayEvent,b[d]._loadFn,!1));
delete b[d]._node;
this._clearTimer(b[d]._id);
var j=c._howls.indexOf(this);
0<=j&&c._howls.splice(j,1)
}b=!0;
for(d=0;
d<c._howls.length;
d++)if(c._howls[d]._src===this._src){
b=!1;
break
}f&&b&&delete f[this._src];
c.noAudio=!1;
this._state="unloaded";
this._sounds=[];
return null
},on:function(b,c,d,f){
b=this["_on"+b];
"function"===typeof c&&b.push(f?{
id:d,fn:c,once:f
}:{
id:d,fn:c
});
return this
},off:function(b,c,d){
var f=this["_on"+
b],j=0;
if(c)for(j=0;
j<f.length;
j++){
if(c===f[j].fn&&d===f[j].id){
f.splice(j,1);
break
}
}else if(b)this["_on"+b]=[];
else{
b=Object.keys(this);
for(j=0;
j<b.length;
j++)0===b[j].indexOf("_on")&&Array.isArray(this[b[j]])&&(this[b[j]]=[])
}return this
},once:function(b,c,d){
this.on(b,c,d,1);
return this
},_emit:function(b,c,d){
for(var f=this["_on"+b],j=f.length-1;
0<=j;
j--)if(!f[j].id||f[j].id===c||"load"===b)setTimeout(function(b){
b.call(this,c,d)
}.bind(this,f[j].fn),0),f[j].once&&this.off(b,f[j].fn,f[j].id);
return this
},
_loadQueue:function(){
var b=this;
if(0<b._queue.length){
var c=b._queue[0];
b.once(c.event,function(){
b._queue.shift();
b._loadQueue()
});
c.action()
}return b
},_ended:function(b){
var d=b._sprite,d=!(!b._loop&&!this._sprite[d][2]);
this._emit("end",b._id);
!this._webAudio&&d&&this.stop(b._id,!0).play(b._id);
if(this._webAudio&&d){
this._emit("play",b._id);
b._seek=b._start||0;
b._rateSeek=0;
b._playStart=c.ctx.currentTime;
var f=1E3*(b._stop-b._start)/Math.abs(b._rate);
this._endTimers[b._id]=setTimeout(this._ended.bind(this,
b),f)
}this._webAudio&&!d&&(b._paused=!0,b._ended=!0,b._seek=b._start||0,b._rateSeek=0,this._clearTimer(b._id),this._cleanBuffer(b._node),c._autoSuspend());
!this._webAudio&&!d&&this.stop(b._id);
return this
},_clearTimer:function(b){
this._endTimers[b]&&(clearTimeout(this._endTimers[b]),delete this._endTimers[b]);
return this
},_soundById:function(b){
for(var c=0;
c<this._sounds.length;
c++)if(b===this._sounds[c]._id)return this._sounds[c];
return null
},_inactiveSound:function(){
this._drain();
for(var b=0;
b<
this._sounds.length;
b++)if(this._sounds[b]._ended)return this._sounds[b].reset();
return new j(this)
},_drain:function(){
var b=this._pool,c=0,d=0;
if(!(this._sounds.length<b)){
for(d=0;
d<this._sounds.length;
d++)this._sounds[d]._ended&&c++;
for(d=this._sounds.length-1;
0<=d&&!(c<=b);
d--)this._sounds[d]._ended&&(this._webAudio&&this._sounds[d]._node&&this._sounds[d]._node.disconnect(0),this._sounds.splice(d,1),c--)
}
},_getSoundIds:function(b){
if("undefined"===typeof b){
b=[];
for(var c=0;
c<this._sounds.length;
c++)b.push(this._sounds[c]._id);

return b
}return[b]
},_refreshBuffer:function(b){
b._node.bufferSource=c.ctx.createBufferSource();
b._node.bufferSource.buffer=f[this._src];
b._panner?b._node.bufferSource.connect(b._panner):b._node.bufferSource.connect(b._node);
if(b._node.bufferSource.loop=b._loop)b._node.bufferSource.loopStart=b._start||0,b._node.bufferSource.loopEnd=b._stop;
b._node.bufferSource.playbackRate.value=b._rate;
return this
},_cleanBuffer:function(b){
if(this._scratchBuffer){
b.bufferSource.onended=null;
b.bufferSource.disconnect(0);

try{
b.bufferSource.buffer=this._scratchBuffer
}catch(c){

}
}b.bufferSource=null;
return this
}
};
var j=function(b){
this._parent=b;
this.init()
};
j.prototype={
init:function(){
var b=this._parent;
this._muted=b._muted;
this._loop=b._loop;
this._volume=b._volume;
this._muted=b._muted;
this._rate=b._rate;
this._seek=0;
this._ended=this._paused=!0;
this._sprite="__default";
this._id=Math.round(Date.now()*Math.random());
b._sounds.push(this);
this.create();
return this
},create:function(){
var b=this._parent,d=c._muted||this._muted||
this._parent._muted?0:this._volume;
b._webAudio?(this._node="undefined"===typeof c.ctx.createGain?c.ctx.createGainNode():c.ctx.createGain(),this._node.gain.setValueAtTime(d,c.ctx.currentTime),this._node.paused=!0,this._node.connect(c.masterGain)):(this._node=new Audio,this._errorFn=this._errorListener.bind(this),this._node.addEventListener("error",this._errorFn,!1),this._loadFn=this._loadListener.bind(this),this._node.addEventListener(c._canPlayEvent,this._loadFn,!1),this._node.src=b._src,this._node.preload=
"auto",this._node.volume=d*c.volume(),this._node.load());
return this
},reset:function(){
var b=this._parent;
this._muted=b._muted;
this._loop=b._loop;
this._volume=b._volume;
this._muted=b._muted;
this._rate=b._rate;
this._rateSeek=this._seek=0;
this._ended=this._paused=!0;
this._sprite="__default";
this._id=Math.round(Date.now()*Math.random());
return this
},_errorListener:function(){
this._parent._emit("loaderror",this._id,this._node.error?this._node.error.code:0);
this._node.removeEventListener("error",this._errorListener,
!1)
},_loadListener:function(){
var b=this._parent;
b._duration=Math.ceil(10*this._node.duration)/10;
0===Object.keys(b._sprite).length&&(b._sprite={
__default:[0,1E3*b._duration]
});
"loaded"!==b._state&&(b._state="loaded",b._emit("load"),b._loadQueue());
this._node.removeEventListener(c._canPlayEvent,this._loadFn,!1)
}
};
var f={

},l=function(b,d){
c.ctx.decodeAudioData(b,function(b){
b&&0<d._sounds.length&&(f[d._src]=b,p(d,b))
},function(){
d._emit("loaderror",null,"Decoding audio data failed.")
})
},p=function(b,
c){
c&&!b._duration&&(b._duration=c.duration);
0===Object.keys(b._sprite).length&&(b._sprite={
__default:[0,1E3*b._duration]
});
"loaded"!==b._state&&(b._state="loaded",b._emit("load"),b._loadQueue())
},s=function(){
try{
"undefined"!==typeof AudioContext?c.ctx=new AudioContext:"undefined"!==typeof webkitAudioContext?c.ctx=new webkitAudioContext:c.usingWebAudio=!1
}catch(b){
c.usingWebAudio=!1
}var d=/iP(hone|od|ad)/.test(c._navigator&&c._navigator.platform),f=c._navigator&&c._navigator.appVersion.match(/OS (\d+)_(\d+)_?(\d+)?/),
f=f?parseInt(f[1],10):null;
if(d&&f&&9>f&&(d=/safari/.test(c._navigator&&c._navigator.userAgent.toLowerCase()),c._navigator&&c._navigator.standalone&&!d||c._navigator&&!c._navigator.standalone&&!d))c.usingWebAudio=!1;
c.usingWebAudio&&(c.masterGain="undefined"===typeof c.ctx.createGain?c.ctx.createGainNode():c.ctx.createGain(),c.masterGain.gain.value=1,c.masterGain.connect(c.ctx.destination));
c._setup()
};
"function"===typeof define&&define.amd&&define([],function(){
return{
Howler:c,Howl:d
}
});
"undefined"!==
typeof exports&&(exports.Howler=c,exports.Howl=d);
"undefined"!==typeof window?(window.HowlerGlobal=b,window.Howler=c,window.Howl=d,window.Sound=j):"undefined"!==typeof global&&(global.HowlerGlobal=b,global.Howler=c,global.Howl=d,global.Sound=j)
})();

(function(){
HowlerGlobal.prototype._pos=[0,0,0];
HowlerGlobal.prototype._orientation=[0,0,-1,0,1,0];
HowlerGlobal.prototype.stereo=function(b){
if(!this.ctx||!this.ctx.listener)return this;
for(var c=this._howls.length-1;
0<=c;
c--)this._howls[c].stereo(b);
return this
};
HowlerGlobal.prototype.pos=function(b,c,d){
if(!this.ctx||!this.ctx.listener)return this;
c="number"!==typeof c?this._pos[1]:c;
d="number"!==typeof d?this._pos[2]:d;
if("number"===typeof b)this._pos=[b,c,d],this.ctx.listener.setPosition(this._pos[0],
this._pos[1],this._pos[2]);
else return this._pos;
return this
};
HowlerGlobal.prototype.orientation=function(b,c,d,j,e,m){
if(!this.ctx||!this.ctx.listener)return this;
var n=this._orientation;
c="number"!==typeof c?n[1]:c;
d="number"!==typeof d?n[2]:d;
j="number"!==typeof j?n[3]:j;
e="number"!==typeof e?n[4]:e;
m="number"!==typeof m?n[5]:m;
if("number"===typeof b)this._orientation=[b,c,d,j,e,m],this.ctx.listener.setOrientation(b,c,d,j,e,m);
else return n;
return this
};
var b=Howl.prototype.init;
Howl.prototype.init=
function(c){
this._orientation=c.orientation||[1,0,0];
this._stereo=c.stereo||null;
this._pos=c.pos||null;
this._pannerAttr={
coneInnerAngle:"undefined"!==typeof c.coneInnerAngle?c.coneInnerAngle:360,coneOuterAngle:"undefined"!==typeof c.coneOuterAngle?c.coneOuterAngle:360,coneOuterGain:"undefined"!==typeof c.coneOuterGain?c.coneOuterGain:0,distanceModel:"undefined"!==typeof c.distanceModel?c.distanceModel:"inverse",maxDistance:"undefined"!==typeof c.maxDistance?c.maxDistance:1E4,panningModel:"undefined"!==
typeof c.panningModel?c.panningModel:"HRTF",refDistance:"undefined"!==typeof c.refDistance?c.refDistance:1,rolloffFactor:"undefined"!==typeof c.rolloffFactor?c.rolloffFactor:1
};
this._onstereo=c.onstereo?[{
fn:c.onstereo
}]:[];
this._onpos=c.onpos?[{
fn:c.onpos
}]:[];
this._onorientation=c.onorientation?[{
fn:c.onorientation
}]:[];
return b.call(this,c)
};
Howl.prototype.stereo=function(b,c){
var d=this;
if(!d._webAudio)return d;
if("loaded"!==d._state)return d._queue.push({
event:"stereo",action:function(){
d.stereo(b,
c)
}
}),d;
var s="undefined"===typeof Howler.ctx.createStereoPanner?"spatial":"stereo";
if("undefined"===typeof c)if("number"===typeof b)d._stereo=b,d._pos=[b,0,0];
else return d._stereo;
for(var e=d._getSoundIds(c),m=0;
m<e.length;
m++){
var n=d._soundById(e[m]);
if(n)if("number"===typeof b)n._stereo=b,n._pos=[b,0,0],n._node&&(n._pannerAttr.panningModel="equalpower",(!n._panner||!n._panner.pan)&&j(n,s),"spatial"===s?n._panner.setPosition(b,0,0):n._panner.pan.value=b),d._emit("stereo",n._id);
else return n._stereo
}return d
};

Howl.prototype.pos=function(b,c,d,s){
var e=this;
if(!e._webAudio)return e;
if("loaded"!==e._state)return e._queue.push({
event:"pos",action:function(){
e.pos(b,c,d,s)
}
}),e;
c="number"!==typeof c?0:c;
d="number"!==typeof d?-0.5:d;
if("undefined"===typeof s)if("number"===typeof b)e._pos=[b,c,d];
else return e._pos;
for(var m=e._getSoundIds(s),n=0;
n<m.length;
n++){
var r=e._soundById(m[n]);
if(r)if("number"===typeof b)r._pos=[b,c,d],r._node&&((!r._panner||r._panner.pan)&&j(r,"spatial"),r._panner.setPosition(b,c,
d)),e._emit("pos",r._id);
else return r._pos
}return e
};
Howl.prototype.orientation=function(b,c,d,s){
var e=this;
if(!e._webAudio)return e;
if("loaded"!==e._state)return e._queue.push({
event:"orientation",action:function(){
e.orientation(b,c,d,s)
}
}),e;
c="number"!==typeof c?e._orientation[1]:c;
d="number"!==typeof d?e._orientation[2]:d;
if("undefined"===typeof s)if("number"===typeof b)e._orientation=[b,c,d];
else return e._orientation;
for(var m=e._getSoundIds(s),n=0;
n<m.length;
n++){
var r=e._soundById(m[n]);

if(r)if("number"===typeof b)r._orientation=[b,c,d],r._node&&(r._panner||(r._pos||(r._pos=e._pos||[0,0,-0.5]),j(r,"spatial")),r._panner.setOrientation(b,c,d)),e._emit("orientation",r._id);
else return r._orientation
}return e
};
Howl.prototype.pannerAttr=function(){
var b=arguments,c,d;
if(!this._webAudio)return this;
if(0===b.length)return this._pannerAttr;
if(1===b.length)if("object"===typeof b[0])c=b[0],"undefined"===typeof d&&(this._pannerAttr={
coneInnerAngle:"undefined"!==typeof c.coneInnerAngle?c.coneInnerAngle:
this._coneInnerAngle,coneOuterAngle:"undefined"!==typeof c.coneOuterAngle?c.coneOuterAngle:this._coneOuterAngle,coneOuterGain:"undefined"!==typeof c.coneOuterGain?c.coneOuterGain:this._coneOuterGain,distanceModel:"undefined"!==typeof c.distanceModel?c.distanceModel:this._distanceModel,maxDistance:"undefined"!==typeof c.maxDistance?c.maxDistance:this._maxDistance,panningModel:"undefined"!==typeof c.panningModel?c.panningModel:this._panningModel,refDistance:"undefined"!==typeof c.refDistance?c.refDistance:
this._refDistance,rolloffFactor:"undefined"!==typeof c.rolloffFactor?c.rolloffFactor:this._rolloffFactor
});
else return(b=this._soundById(parseInt(b[0],10)))?b._pannerAttr:this._pannerAttr;
else 2===b.length&&(c=b[0],d=parseInt(b[1],10));
d=this._getSoundIds(d);
for(var s=0;
s<d.length;
s++)if(b=this._soundById(d[s])){
var e=b._pannerAttr,e={
coneInnerAngle:"undefined"!==typeof c.coneInnerAngle?c.coneInnerAngle:e.coneInnerAngle,coneOuterAngle:"undefined"!==typeof c.coneOuterAngle?c.coneOuterAngle:e.coneOuterAngle,
coneOuterGain:"undefined"!==typeof c.coneOuterGain?c.coneOuterGain:e.coneOuterGain,distanceModel:"undefined"!==typeof c.distanceModel?c.distanceModel:e.distanceModel,maxDistance:"undefined"!==typeof c.maxDistance?c.maxDistance:e.maxDistance,panningModel:"undefined"!==typeof c.panningModel?c.panningModel:e.panningModel,refDistance:"undefined"!==typeof c.refDistance?c.refDistance:e.refDistance,rolloffFactor:"undefined"!==typeof c.rolloffFactor?c.rolloffFactor:e.rolloffFactor
},m=b._panner;
m?(m.coneInnerAngle=
e.coneInnerAngle,m.coneOuterAngle=e.coneOuterAngle,m.coneOuterGain=e.coneOuterGain,m.distanceModel=e.distanceModel,m.maxDistance=e.maxDistance,m.panningModel=e.panningModel,m.refDistance=e.refDistance,m.rolloffFactor=e.rolloffFactor):(b._pos||(b._pos=this._pos||[0,0,-0.5]),j(b,"spatial"))
}return this
};
var c=Sound.prototype.init;
Sound.prototype.init=function(){
var b=this._parent;
this._orientation=b._orientation;
this._stereo=b._stereo;
this._pos=b._pos;
this._pannerAttr=b._pannerAttr;
c.call(this);
this._stereo?
b.stereo(this._stereo):this._pos&&b.pos(this._pos[0],this._pos[1],this._pos[2],this._id)
};
var d=Sound.prototype.reset;
Sound.prototype.reset=function(){
var b=this._parent;
this._orientation=b._orientation;
this._pos=b._pos;
this._pannerAttr=b._pannerAttr;
return d.call(this)
};
var j=function(b,c){
"spatial"===(c||"spatial")?(b._panner=Howler.ctx.createPanner(),b._panner.coneInnerAngle=b._pannerAttr.coneInnerAngle,b._panner.coneOuterAngle=b._pannerAttr.coneOuterAngle,b._panner.coneOuterGain=b._pannerAttr.coneOuterGain,
b._panner.distanceModel=b._pannerAttr.distanceModel,b._panner.maxDistance=b._pannerAttr.maxDistance,b._panner.panningModel=b._pannerAttr.panningModel,b._panner.refDistance=b._pannerAttr.refDistance,b._panner.rolloffFactor=b._pannerAttr.rolloffFactor,b._panner.setPosition(b._pos[0],b._pos[1],b._pos[2]),b._panner.setOrientation(b._orientation[0],b._orientation[1],b._orientation[2])):(b._panner=Howler.ctx.createStereoPanner(),b._panner.pan.value=b._stereo);
b._panner.connect(b._node);
b._paused||b._parent.pause(b._id,
!0).play(b._id)
}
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
},setVendorAttribute:function(b,c,d){
var f=c.charAt(0).toUpperCase()+c.substr(1);
b[c]=b["ms"+f]=b["moz"+f]=b["webkit"+f]=b["o"+f]=d
},getVendorAttribute:function(b,c){
var d=c.charAt(0).toUpperCase()+
c.substr(1);
return b[c]||b["ms"+d]||b["moz"+d]||b["webkit"+d]||b["o"+d]
},normalizeVendorAttribute:function(b,c){
var d=ig.getVendorAttribute(b,c);
!b[c]&&d&&(b[c]=d)
},getImagePixels:function(b,c,d,f,j){
var l=ig.$new("canvas");
l.width=b.width;
l.height=b.height;
var p=l.getContext("2d");
ig.System.SCALE.CRISP(l,p);
var s=ig.getVendorAttribute(p,"backingStorePixelRatio")||1;
ig.normalizeVendorAttribute(p,"getImageDataHD");
var G=b.width/s,F=b.height/s;
l.width=Math.ceil(G);
l.height=Math.ceil(F);
p.drawImage(b,
0,0,G,F);
return 1===s?p.getImageData(c,d,f,j):p.getImageDataHD(c,d,f,j)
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
var d=ig.prefix+ig.lib+b.replace(/\./g,"/")+".js"+ig.nocache,f=ig.$new("script");
f.type="text/javascript";
f.src=d;
f.onload=function(){
ig._waitForOnload--;
ig._execModules()
};
f.onerror=function(){
throw"Failed to load module "+
b+" at "+d+" required from "+c;

};
ig.$("head")[0].appendChild(f)
},_execModules:function(){
for(var b=!1,c=0;
c<ig._loadQueue.length;
c++){
for(var d=ig._loadQueue[c],f=!0,j=0;
j<d.requires.length;
j++){
var l=d.requires[j];
ig.modules[l]?ig.modules[l].loaded||(f=!1):(f=!1,ig._loadScript(l,d.name))
}f&&d.body&&(ig._loadQueue.splice(c,1),d.loaded=!0,d.body(),b=!0,c--)
}if(b)ig._execModules();
else if(!ig.baked&&0==ig._waitForOnload&&0!=ig._loadQueue.length){
b=[];
for(c=0;
c<ig._loadQueue.length;
c++){
f=[];
l=ig._loadQueue[c].requires;

for(j=0;
j<l.length;
j++)d=ig.modules[l[j]],(!d||!d.loaded)&&f.push(l[j]);
b.push(ig._loadQueue[c].name+" (requires: "+f.join(", ")+")")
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
var j=1,f={

};
b.ig.setAnimation=function(c,d){
var l=j++;
f[l]=!0;
var r=function(){
f[l]&&(b.requestAnimationFrame(r,d),c())
};
b.requestAnimationFrame(r,d);
return l
};
b.ig.clearAnimation=function(b){
delete f[b]
}
}else b.ig.setAnimation=function(c){
return b.setInterval(c,1E3/60)
},b.ig.clearAnimation=function(c){
b.clearInterval(c)
};
var l=!1,p=/xyz/.test(function(){
xyz
})?/\bparent\b/:
/.*/;
b.ig.Class=function(){

};
var s=function(b){
var c=this.prototype,d={

},f;
for(f in b)"function"==typeof b[f]&&"function"==typeof c[f]&&p.test(b[f])?(d[f]=c[f],c[f]=function(b,c){
return function(){
var e=this.parent;
this.parent=d[b];
var f=c.apply(this,arguments);
this.parent=e;
return f
}
}(f,b[f])):c[f]=b[f]
};
b.ig.Class.extend=function(c){
function d(){
if(!l){
if(this.staticInstantiate){
var b=this.staticInstantiate.apply(this,arguments);
if(b)return b
}for(var c in this)"object"==typeof this[c]&&(this[c]=
ig.copy(this[c]));
this.init&&this.init.apply(this,arguments)
}return this
}var f=this.prototype;
l=!0;
var j=new this;
l=!1;
for(var t in c)j[t]="function"==typeof c[t]&&"function"==typeof f[t]&&p.test(c[t])?function(b,c){
return function(){
var d=this.parent;
this.parent=f[b];
var e=c.apply(this,arguments);
this.parent=d;
return e
}
}(t,c[t]):c[t];
d.prototype=j;
d.constructor=d;
d.extend=b.ig.Class.extend;
d.inject=s;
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
var c=this.width*b,d=this.height*b,j=ig.$new("canvas");

j.width=this.width;
j.height=this.height;
j=j.getContext("2d");
j.drawImage(this.data,0,0,this.width,this.height,0,0,this.width,this.height);
var j=j.getImageData(0,0,this.width,this.height),f=ig.$new("canvas");
f.width=c;
f.height=d;
for(var l=f.getContext("2d"),p=l.getImageData(0,0,c,d),s=0;
s<d;
s++)for(var e=0;
e<c;
e++){
var m=4*(Math.floor(s/b)*this.width+Math.floor(e/b)),n=4*(s*c+e);
p.data[n]=j.data[m];
p.data[n+1]=j.data[m+1];
p.data[n+2]=j.data[m+2];
p.data[n+3]=j.data[m+3]
}l.putImageData(p,0,0);
this.data=
f
},draw:function(b,c,d,j,f,l){
if(this.loaded){
var p=ig.system.scale;
f=(f?f:this.width)*p;
l=(l?l:this.height)*p;
ig.system.context.drawImage(this.data,d?d*p:0,j?j*p:0,f,l,ig.system.getDrawPos(b),ig.system.getDrawPos(c),f,l);
ig.Image.drawCount++
}
},drawTile:function(b,c,d,j,f,l,p){
f=f?f:j;
if(this.loaded&&!(j>this.width||f>this.height)){
var s=ig.system.scale,e=Math.floor(j*s),m=Math.floor(f*s),n=l?-1:1,r=p?-1:1;
if(l||p)ig.system.context.save(),ig.system.context.scale(n,r);
ig.system.context.drawImage(this.data,
Math.floor(d*j)%this.width*s,Math.floor(d*j/this.width)*f*s,e,m,ig.system.getDrawPos(b)*n-(l?e:0),ig.system.getDrawPos(c)*r-(p?m:0),e,m);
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
},draw:function(b,c,d,j){
"string"!=typeof b&&(b=b.toString());
if(-1!==b.indexOf("\n")){
b=b.split("\n");
for(var f=this.height+this.lineSpacing,l=0;
l<b.length;
l++)this.draw(b[l],c,d+l*f,j)
}else{
if(j==ig.Font.ALIGN.RIGHT||j==ig.Font.ALIGN.CENTER)l=this._widthForLine(b),c-=j==ig.Font.ALIGN.CENTER?l/2:l;
1!==this.alpha&&(ig.system.context.globalAlpha=this.alpha);
for(l=0;
l<b.length;
l++)j=b.charCodeAt(l),
c+=this._drawChar(j-this.firstChar,c,d);
1!==this.alpha&&(ig.system.context.globalAlpha=1);
ig.Image.drawCount+=b.length
}
},_drawChar:function(b,c,d){
if(!this.loaded||0>b||b>=this.indices.length)return 0;
var j=ig.system.scale,f=this.widthMap[b]*j,l=(this.height-2)*j;
ig.system.context.drawImage(this.data,this.indices[b]*j,0,f,l,ig.system.getDrawPos(c),ig.system.getDrawPos(d),f,l);
return this.widthMap[b]+this.letterSpacing
},_loadMetrics:function(b){
this.height=b.height-1;
this.widthMap=[];
this.indices=
[];
for(var c=ig.getImagePixels(b,0,b.height-1,b.width,1),d=0,j=0,f=0;
f<b.width;
f++){
var l=4*f+3;
0!=c.data[l]?j++:0==c.data[l]&&j&&(this.widthMap.push(j),this.indices.push(f-j),d++,j=0)
}this.widthMap.push(j);
this.indices.push(f-j)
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
var j=ig.prefix+b.replace(/[^\.]+$/,this.format.ext)+ig.nocache;
if(this.clips[b]){
if(c&&this.clips[b].length<ig.Sound.channels)for(c=this.clips[b].length;
c<ig.Sound.channels;
c++){
var f=new Audio(j);
f.load();

this.clips[b].push(f)
}return this.clips[b][0]
}var l=new Audio(j);
d&&(l.addEventListener("canplaythrough",function s(c){
l.removeEventListener("canplaythrough",s,!1);
d(b,!0,c)
},!1),l.addEventListener("error",function(c){
d(b,!0,c)
},!1));
l.preload="auto";
l.load();
this.clips[b]=[l];
if(c)for(c=1;
c<ig.Sound.channels;
c++)f=new Audio(j),f.load(),this.clips[b].push(f);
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
fps:30,width:320,height:240,realWidth:320,realHeight:240,scale:1,tick:0,animationId:0,newGameClass:null,running:!1,delegate:null,clock:null,canvas:null,context:null,init:function(b,c,d,j,f){
this.fps=c;
this.clock=new ig.Timer;
this.canvas=ig.$(b);
this.resize(d,j,f);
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
ig.system.canvas,d=0,j=0;
null!=c;
)d+=c.offsetLeft,j+=c.offsetTop,c=c.offsetParent;
var c=b.pageX,f=b.pageY;
b.touches&&(c=b.touches[0].clientX,f=b.touches[0].clientY);
this.mouse.x=(c-d)/ig.system.scale;
this.mouse.y=(f-j)/ig.system.scale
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
var d=ig.$(b),j=this;
d.addEventListener("touchstart",function(b){
j.touchStart(b,c)
},!1);
d.addEventListener("touchend",function(b){
j.touchEnd(b,c)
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

},voSoundsToLoad:[],sfxSoundsToLoad:[{
name:"staticSound",path:"media/audio/play/static"
},{
name:"openingSound",path:"media/audio/opening/opening"
},{
name:"kittyopeningSound",path:"media/audio/opening/kittyopening"
},
{
name:"tile",path:"media/audio/game/key"
},{
name:"check",path:"media/audio/game/check"
},{
name:"win",path:"media/audio/game/win2"
},{
name:"wrong",path:"media/audio/game/wrong"
},{
name:"click",path:"media/audio/game/click3"
},{
name:"gameStart",path:"media/audio/game/start2"
}],debug:!1,init:function(){
ig.ua.mobile?(this.initSfx(),this.setupJukebox()):(this.initSfx(),this.setupDesktopMusic());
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
this.bgmPlaying&&(ig.ua.mobile?(this.pausePosition=
this.jukebox.player.pause(),this.jukebox.player.setVolume(0.01)):(ig.music.pause(),ig.music.volume=0),this.bgmPlaying=!1)
},playBackgroundMusic:function(){
this.bgmPlaying||(ig.ua.mobile?(this.pausePosition?this.jukebox.player.resume(this.pausePosition):this.jukebox.player.play(this.jukebox.player.settings.spritemap.music.start,!0),this.jukebox.player.setVolume(1)):(ig.music.play(),ig.music.volume=1),this.bgmPlaying=!0)
},playSound:function(b){
if((b=this[b])&&(!this.forceMuted||!this.muted)&&!b.isPlaying)this.soundBuffer.push(b),
b.play()
},stopAllAndPlaySound:function(b){
this.stopAllSounds();
this.playSound(b)
},stopAllSounds:function(){
for(index=0;
index<this.soundBuffer.length;
index++)this.soundBuffer[index].isPlaying=!1,this.soundBuffer.splice(0,1)[0].stop()
},addSound:function(b,c,d){
var j=c+this.formats.ogg;
c+=this.formats.mp3;
this.SOUNDID[b]=b;
this[b]=d?new Howl({
src:[j,c],onload:d
}):new Howl({
src:[j,c]
})
},_muteSounds:function(){
for(i=0;
i<ig.resources.length;
i++)ig.resources[i].multiChannel&&ig.resources[i].stop();
Howler.mute(!0);

this.debug&&console.log("Sounds muted")
},_unMuteSounds:function(){
Howler.mute(!1);
ig.Sound.enabled=!0;
this.debug&&console.log("Sounds can play")
},focusBlurMute:function(){
this.forceMuted||this.mute()
},focusBlurUnmute:function(){
this.forceMuted||this.unmute()
},setForceMuted:function(b){
this.forceMuted=b
},mute:function(){
this.muted||(this._muteSounds(),this.stopBackgroundMusic(),this.muted=!0)
},unmute:function(){
this.muted&&(this._unMuteSounds(),this.playBackgroundMusic(),this.muted=!1)
},setupWindowHandler:function(){
"true"===
getQueryVariable("webview")?($(window).focus(function(){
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
var b=
function(b){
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
ig.music.add("media/audio/game/bossa_17s.*",
"background")
},setupJukebox:function(){
ig.ua.mobile&&(this.jukebox=new ig.Jukebox)
},forceLoopBGM:function(){
!this.forceMuted&&this.jukebox&&this.jukebox.player&&(this.jukebox.player.getCurrentTime()||this.jukebox.player.resume(),this.jukebox.player.settings.spritemap.music&&this.jukebox.player.settings.spritemap.music.loop?this.jukebox.player.getCurrentTime()>this.jukebox.player.settings.spritemap.music.end&&this.jukebox.player.resume(this.jukebox.player.settings.spritemap.music.start):this.jukebox.player.isPlaying&&
this.jukebox.player.isPlaying.loop?this.jukebox.player.getCurrentTime()>this.jukebox.player.isPlaying.end&&this.jukebox.player.resume(this.jukebox.player.isPlaying.start):this.jukebox.player.backgroundMusic&&this.jukebox.player.backgroundMusic.loop&&this.jukebox.player.getCurrentTime()>this.jukebox.player.backgroundMusic.end&&this.jukebox.player.resume(this.jukebox.player.backgroundMusic.start))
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
}
function visChange(){
isHidden()?ig.soundHandler&&ig.soundHandler.focusBlurMute():(ig.ua.mobile&&ig.game&&ig.game.resumeGame(),ig.soundHandler&&ig.soundHandler.focusBlurUnmute())
}ig.baked=!0;

ig.module("impact.impact").requires("dom.ready","impact.loader","impact.system","impact.input","impact.sound","impact.sound-handler").defines(function(){
ig.main=function(b,c,d,j,f,l,p){
ig.system=new ig.System(b,d,j,f,l||1);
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
},frame:0,tile:0,loopCount:0,alpha:1,angle:0,init:function(b,c,d,j){
this.sheet=b;
this.pivot={
x:b.width/2,y:b.height/2
};
this.timer=new ig.Timer;
this.frameTime=c;
this.sequence=d;

this.stop=!!j;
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
},addAnim:function(b,c,d,j){
if(!this.animSheet)throw"No animSheet to add the animation "+b+" to.";
c=new ig.Animation(this.animSheet,c,d,j);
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
},getNewVelocity:function(b,c,d,j){
return c?(b+c*ig.system.tick).limit(-j,j):d?(c=d*ig.system.tick,0<b-c?b-c:0>b+c?b+c:0):b.limit(-j,j)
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
var j=
b.pos.x+b.size.x-c.pos.x;
d?(d.vel.x=-d.vel.x*d.bounciness+(b===d?c:b).vel.x,c=ig.game.collisionMap.trace(d.pos.x,d.pos.y,d==b?-j:j,0,d.size.x,d.size.y),d.pos.x=c.pos.x):(d=(b.vel.x-c.vel.x)/2,b.vel.x=-d,c.vel.x=d,d=ig.game.collisionMap.trace(b.pos.x,b.pos.y,-j/2,0,b.size.x,b.size.y),b.pos.x=Math.floor(d.pos.x),b=ig.game.collisionMap.trace(c.pos.x,c.pos.y,j/2,0,c.size.x,c.size.y),c.pos.x=Math.ceil(b.pos.x))
};
ig.Entity.seperateOnYAxis=function(b,c,d){
var j=b.pos.y+b.size.y-c.pos.y;
if(d){
c=b===d?c:b;

d.vel.y=-d.vel.y*d.bounciness+c.vel.y;
var f=0;
d==b&&Math.abs(d.vel.y-c.vel.y)<d.minBounceVelocity&&(d.standing=!0,f=c.vel.x*ig.system.tick);
b=ig.game.collisionMap.trace(d.pos.x,d.pos.y,f,d==b?-j:j,d.size.x,d.size.y);
d.pos.y=b.pos.y;
d.pos.x=b.pos.x
}else ig.game.gravity&&(c.standing||0<b.vel.y)?(d=ig.game.collisionMap.trace(b.pos.x,b.pos.y,0,-(b.pos.y+b.size.y-c.pos.y),b.size.x,b.size.y),b.pos.y=d.pos.y,0<b.bounciness&&b.vel.y>b.minBounceVelocity?b.vel.y*=-b.bounciness:(b.standing=!0,b.vel.y=0)):(d=
(b.vel.y-c.vel.y)/2,b.vel.y=-d,c.vel.y=d,f=c.vel.x*ig.system.tick,d=ig.game.collisionMap.trace(b.pos.x,b.pos.y,f,-j/2,b.size.x,b.size.y),b.pos.y=d.pos.y,b=ig.game.collisionMap.trace(c.pos.x,c.pos.y,0,j/2,c.size.x,c.size.y),c.pos.y=b.pos.y)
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
var d=Math.floor(b/this.tilesize),j=Math.floor(c/this.tilesize);
return 0<=d&&d<this.width&&0<=j&&j<this.height?this.data[j][d]:0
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
lastSlope:1,tiledef:null,init:function(b,c,f){
this.parent(b,c);
this.tiledef=f||ig.CollisionMap.defaultTileDef;
for(var l in this.tiledef)l|0>this.lastSlope&&(this.lastSlope=l|0)
},trace:function(b,c,f,l,p,s){
var e={
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:b,y:c
},tile:{
x:0,y:0
}
},m=Math.ceil(Math.max(Math.abs(f),Math.abs(l))/this.tilesize);
if(1<m)for(var n=f/m,r=l/m,t=0;
t<m&&(n||r)&&!(this._traceStep(e,
b,c,n,r,p,s,f,l,t),b=e.pos.x,c=e.pos.y,e.collision.x&&(f=n=0),e.collision.y&&(l=r=0),e.collision.slope);
t++);
else this._traceStep(e,b,c,f,l,p,s,f,l,0);
return e
},_traceStep:function(b,c,f,l,p,s,e,m,n,r){
b.pos.x+=l;
b.pos.y+=p;
var t=0;
if(l){
var y=0<l?s:0,D=0>l?this.tilesize:0,t=Math.max(Math.floor(f/this.tilesize),0),B=Math.min(Math.ceil((f+e)/this.tilesize),this.height);
l=Math.floor((b.pos.x+y)/this.tilesize);
var G=Math.floor((c+y)/this.tilesize);
if(0<r||l==G||0>G||G>=this.width)G=-1;
if(0<=l&&l<this.width)for(var F=
t;
F<B&&!(-1!=G&&(t=this.data[F][G],1<t&&t<=this.lastSlope&&this._checkTileDef(b,t,c,f,m,n,s,e,G,F)));
F++)if(t=this.data[F][l],1==t||t>this.lastSlope||1<t&&this._checkTileDef(b,t,c,f,m,n,s,e,l,F)){
if(1<t&&t<=this.lastSlope&&b.collision.slope)break;
b.collision.x=!0;
b.tile.x=t;
c=b.pos.x=l*this.tilesize-y+D;
m=0;
break
}
}if(p){
y=0<p?e:0;
p=0>p?this.tilesize:0;
t=Math.max(Math.floor(b.pos.x/this.tilesize),0);
D=Math.min(Math.ceil((b.pos.x+s)/this.tilesize),this.width);
F=Math.floor((b.pos.y+y)/this.tilesize);

B=Math.floor((f+y)/this.tilesize);
if(0<r||F==B||0>B||B>=this.height)B=-1;
if(0<=F&&F<this.height)for(l=t;
l<D&&!(-1!=B&&(t=this.data[B][l],1<t&&t<=this.lastSlope&&this._checkTileDef(b,t,c,f,m,n,s,e,l,B)));
l++)if(t=this.data[F][l],1==t||t>this.lastSlope||1<t&&this._checkTileDef(b,t,c,f,m,n,s,e,l,F)){
if(1<t&&t<=this.lastSlope&&b.collision.slope)break;
b.collision.y=!0;
b.tile.y=t;
b.pos.y=F*this.tilesize-y+p;
break
}
}
},_checkTileDef:function(b,c,f,l,p,s,e,m,n,r){
var t=this.tiledef[c];
if(!t)return!1;
c=(t[2]-
t[0])*this.tilesize;
var y=(t[3]-t[1])*this.tilesize,D=t[4];
e=f+p+(0>y?e:0)-(n+t[0])*this.tilesize;
m=l+s+(0<c?m:0)-(r+t[1])*this.tilesize;
if(0<c*m-y*e){
if(0>p*-y+s*c)return D;
n=Math.sqrt(c*c+y*y);
r=y/n;
n=-c/n;
var B=e*r+m*n,t=r*B,B=n*B;
if(t*t+B*B>=p*p+s*s)return D||0.5>c*(m-s)-y*(e-p);
b.pos.x=f+p-t;
b.pos.y=l+s-B;
b.collision.slope={
x:c,y:y,nx:r,ny:n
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
trace:function(b,c,f,l){
return{
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:b+f,y:c+l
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
var b=this.width*this.tilesize*ig.system.scale,c=this.height*this.tilesize*ig.system.scale,d=Math.ceil(b/this.chunkSize),j=Math.ceil(c/this.chunkSize);
this.preRenderedChunks=[];
for(var f=0;
f<j;
f++){
this.preRenderedChunks[f]=[];
for(var l=0;
l<d;
l++)this.preRenderedChunks[f][l]=this.preRenderChunk(l,f,l==d-1?b-l*this.chunkSize:this.chunkSize,f==j-1?c-f*this.chunkSize:this.chunkSize)
}
},preRenderChunk:function(b,
c,d,j){
var f=d/this.tilesize/ig.system.scale+1,l=j/this.tilesize/ig.system.scale+1,p=b*this.chunkSize/ig.system.scale%this.tilesize,s=c*this.chunkSize/ig.system.scale%this.tilesize;
b=Math.floor(b*this.chunkSize/this.tilesize/ig.system.scale);
c=Math.floor(c*this.chunkSize/this.tilesize/ig.system.scale);
var e=ig.$new("canvas");
e.width=d;
e.height=j;
d=ig.system.context;
ig.system.context=e.getContext("2d");
for(j=0;
j<f;
j++)for(var m=0;
m<l;
m++)if(j+b<this.width&&m+c<this.height){
var n=this.data[m+c][j+b];

n&&this.tiles.drawTile(j*this.tilesize-p,m*this.tilesize-s,n-1,this.tilesize)
}ig.system.context=d;
return e
},draw:function(){
this.tiles.loaded&&this.enabled&&(this.preRender?this.drawPreRendered():this.drawTiled())
},drawPreRendered:function(){
this.preRenderedChunks||this.preRenderMapToChunks();
var b=ig.system.getDrawPos(this.scroll.x),c=ig.system.getDrawPos(this.scroll.y);
this.repeat&&(b%=this.width*this.tilesize*ig.system.scale,c%=this.height*this.tilesize*ig.system.scale);
var d=Math.max(Math.floor(b/
this.chunkSize),0),j=Math.max(Math.floor(c/this.chunkSize),0),f=Math.ceil((b+ig.system.realWidth)/this.chunkSize),l=Math.ceil((c+ig.system.realHeight)/this.chunkSize),p=this.preRenderedChunks[0].length,s=this.preRenderedChunks.length;
this.repeat||(f=Math.min(f,p),l=Math.min(l,s));
for(var e=0;
j<l;
j++){
for(var m=0,n=d;
n<f;
n++){
var r=this.preRenderedChunks[j%s][n%p],t=-b+n*this.chunkSize-m,y=-c+j*this.chunkSize-e;
ig.system.context.drawImage(r,t,y);
ig.Image.drawCount++;
this.debugChunks&&(ig.system.context.strokeStyle=
"#f0f",ig.system.context.strokeRect(t,y,this.chunkSize,this.chunkSize));
this.repeat&&r.width<this.chunkSize&&t+r.width<ig.system.realWidth&&(m=this.chunkSize-r.width,f++)
}this.repeat&&r.height<this.chunkSize&&y+r.height<ig.system.realHeight&&(e=this.chunkSize-r.height,l++)
}
},drawTiled:function(){
for(var b=0,c=null,d=(this.scroll.x/this.tilesize).toInt(),j=(this.scroll.y/this.tilesize).toInt(),f=this.scroll.x%this.tilesize,l=this.scroll.y%this.tilesize,p=-f-this.tilesize,f=ig.system.width+this.tilesize-
f,s=ig.system.height+this.tilesize-l,e=-1,l=-l-this.tilesize;
l<s;
e++,l+=this.tilesize){
var m=e+j;
if(m>=this.height||0>m){
if(!this.repeat)continue;
m=0<m?m%this.height:(m+1)%this.height+this.height-1
}for(var n=-1,r=p;
r<f;
n++,r+=this.tilesize){
b=n+d;
if(b>=this.width||0>b){
if(!this.repeat)continue;
b=0<b?b%this.width:(b+1)%this.width+this.width-1
}if(b=this.data[m][b])(c=this.anims[b-1])?c.draw(r,l):this.tiles.drawTile(r,l,b-1,this.tilesize)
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
var j=new ig.BackgroundMap(d.tilesize,d.data,d.tilesetName);
j.anims=this.backgroundAnims[d.tilesetName]||{

};
j.repeat=d.repeat;
j.distance=d.distance;
j.foreground=!!d.foreground;
j.preRender=!!d.preRender;
j.name=
d.name;
this.backgroundMaps.push(j)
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
var j=new ig.BackgroundMap(d.tilesize,d.data,d.tilesetName);

j.anims=this.backgroundAnims[d.tilesetName]||{

};
j.repeat=d.repeat;
j.distance=d.distance;
j.foreground=!!d.foreground;
j.preRender=!!d.preRender;
j.name=d.name;
this.backgroundMaps.push(j)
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
var j=this.entities[d];
j instanceof b&&!j._killed&&c.push(j)
}return c
},spawnEntity:function(b,c,d,j){
var f="string"===typeof b?ig.global[b]:b;
if(!f)throw"Can't spawn entity of type "+b;
b=new f(c,d,j||{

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
if(!(d.type==ig.Entity.TYPE.NONE&&d.checkAgainst==ig.Entity.TYPE.NONE&&d.collides==ig.Entity.COLLIDES.NEVER))for(var j=
{

},f=Math.floor(d.pos.y/this.cellSize),l=Math.floor((d.pos.x+d.size.x)/this.cellSize)+1,p=Math.floor((d.pos.y+d.size.y)/this.cellSize)+1,s=Math.floor(d.pos.x/this.cellSize);
s<l;
s++)for(var e=f;
e<p;
e++)if(b[s])if(b[s][e]){
for(var m=b[s][e],n=0;
n<m.length;
n++)d.touches(m[n])&&!j[m[n].id]&&(j[m[n].id]=!0,ig.Entity.checkPair(d,m[n]));
m.push(d)
}else b[s][e]=[d];
else b[s]={

},b[s][e]=[d]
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
var j=b.options[d];
c.addOption(new ig.DebugOption(j.name,j.object,j.property))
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
j=!1;
for(d=1;
d<this.panelMenu.childNodes.length;
d++){
var f=this.panelMenu.childNodes[d];
if(f.textContent>c.label){
this.panelMenu.insertBefore(b,f);
j=!0;
break
}
}j||this.panelMenu.appendChild(b)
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
},_debugDrawLine:function(b,c,d,j,f){
ig.system.context.strokeStyle=b;
ig.system.context.lineWidth=1;
ig.system.context.beginPath();
ig.system.context.moveTo(ig.system.getDrawPos(c-ig.game.screen.x),ig.system.getDrawPos(d-ig.game.screen.y));
ig.system.context.lineTo(ig.system.getDrawPos(j-ig.game.screen.x),ig.system.getDrawPos(f-ig.game.screen.y));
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
var c=this.maps[b],d=new ig.DebugPanel(b,"Layer "+b),j=new ig.$new("strong");
j.textContent=b+": "+c.tiles.path;
d.container.appendChild(j);
d.addOption(new ig.DebugOption("Enabled",c,"enabled"));
d.addOption(new ig.DebugOption("Pre Rendered",c,"preRender"));
d.addOption(new ig.DebugOption("Show Chunks",c,"debugChunks"));
this.generateMiniMap(d,c,b);
this.addPanel(d)
}
}
},generateMiniMap:function(b,c,d){
var j=ig.system.scale,f=ig.$new("canvas"),
l=f.getContext("2d"),p=c.tiles.width*j,s=c.tiles.height*j,e=p/c.tilesize;
l.drawImage(c.tiles.data,0,0,p,s,0,0,e,s/c.tilesize);
l=ig.$new("canvas");
l.width=c.width*j;
l.height=c.height*j;
var m=l.getContext("2d");
ig.game.clearColor&&(m.fillStyle=ig.game.clearColor,m.fillRect(0,0,p,s));
for(s=p=0;
s<c.width;
s++)for(var n=0;
n<c.height;
n++)(p=c.data[n][s])&&m.drawImage(f,Math.floor((p-1)*j%e),Math.floor((p-1)*j/e)*j,j,j,s*j,n*j,j,j);
f=ig.$new("div");
f.className="ig_debug_map_container";
f.style.width=c.width*
j+"px";
f.style.height=c.height*j+"px";
e=ig.$new("div");
e.className="ig_debug_map_screen";
e.style.width=ig.system.width/c.tilesize*j-2+"px";
e.style.height=ig.system.height/c.tilesize*j-2+"px";
this.mapScreens[d]=e;
f.appendChild(l);
f.appendChild(e);
b.container.appendChild(f)
},afterRun:function(){
for(var b=ig.system.scale,c=0;
c<this.maps.length;
c++){
var d=this.maps[c],j=this.mapScreens[c];
if(d&&j){
var f=d.scroll.x/d.tilesize,l=d.scroll.y/d.tilesize;
d.repeat&&(f%=d.width,l%=d.height);
j.style.left=f*b+
"px";
j.style.top=l*b+"px"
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
var j=ig.$new("span");
j.className="ig_debug_legend_color";
j.style.backgroundColor=d;
var f=ig.$new("span");
f.className="ig_debug_legend_number";
f.appendChild(document.createTextNode("0"));
var l=ig.$new("span");
l.className="ig_debug_legend";
l.appendChild(j);
l.appendChild(document.createTextNode(c+" ("));
l.appendChild(f);
l.appendChild(document.createTextNode("ms)"));
this.container.appendChild(l);
this.clocks[b]={
description:c,color:d,current:0,start:Date.now(),avg:0,html:f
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
var j=this.clocks[d];
j.html.textContent=j.avg.toFixed(2);
if(j.color&&0<j.current){
this.ctx.fillStyle=j.color;
var f=j.current*this.msHeight,c=c-f;
this.ctx.fillRect(b,c,1,f);
j.current=0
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
splashDesktop:new ig.Image("media/graphics/splash/desktop/cover.jpg"),splashMobile:new ig.Image("media/graphics/splash/mobile/cover.jpg"),starholder:new ig.Image("media/graphics/sprites/home/starbase.png"),star:new ig.Image("media/graphics/sprites/home/star.png"),ldText:new ig.Image("media/graphics/sprites/home/loading.png"),j:3,counter:0,init:function(b,c){
this.parent(b,
c);
ig.ua.mobile&&_SETTINGS.Ad.Mobile.Preroll.Enabled&&MobileAdInGamePreroll.Initialize()
},drawer:function(b,c,d,j,f,l){
ig.system.context.drawImage(b.data,b.width/c*d,0,b.width/c,b.height,j+(b.width/c-b.width/c*l)/2,f+(b.height-b.height*l)/2,b.width/c*l,b.height*l)
},end:function(){
this.parent();
var b=0<=document.URL.indexOf("localhost")?500:3E3;
window.setTimeout("ig.system.setGame(MyGame)",b)
},setupCustomAnimation:function(){
this.customAnim=new ig.Animation(this.customAnim,0.05,[0,1,2,3,4,5]);
this.customAnim.currentFrame=
0;
ig.loadingScreen=this;
ig.loadingScreen.animationTimer=window.setInterval("ig.loadingScreen.animate()",100)
},animate:function(){
this.customAnim.currentFrame<this.customAnim.sequence.length?this.customAnim.currentFrame++:this.customAnim.currentFrame=0;
this.customAnim.gotoFrame(this.customAnim.currentFrame)
},draw:function(){
this._drawStatus+=(this.status-this._drawStatus)/5;
this.stat=5*(this.status/1);
ig.system.context.fillStyle="#000";
ig.system.context.fillRect(0,0,ig.system.width,ig.system.height);

var b=0.68*ig.system.height,c=0.83*ig.system.height;
ig.ua.mobile?this.splashMobile.draw(0,0):this.splashDesktop.draw(0,0);
for(var d=0;
5>d;
d++)if(this.drawer(this.starholder,1,0,240-(5*(this.star.width+3)-3)/2+(this.star.width+3)*d,b,1),this.stat>=d){
var j=1;
this.stat<d+1&&(j=this.stat-d);
this.drawer(this.star,1,0,240-(5*(this.star.width+3)-3)/2+(this.star.width+3)*d,b,j)
}this.counter++;
9<this.counter&&(this.counter=0,this.j--);
0>this.j&&(this.j=3);
ig.system.context.drawImage(this.ldText.data,0,0,
this.ldText.width-28/3*this.j,this.ldText.height,240-this.ldText.width/2,c,this.ldText.width-28/3*this.j,this.ldText.height);
ig.system.context.font="16px berlin";
ig.system.context.fillText(_STRINGS.Splash.Loading,-200,-200)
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
ig.Tween=function(b,c,d,j){
var f={

},l={

},p={

},s=0,e=!1,m=!1,n=!1;
this.duration=d;
this.paused=
this.complete=!1;
this.easing=ig.Tween.Easing.Linear.EaseNone;
this.onComplete=!1;
this.loop=this.delay=0;
this.loopCount=-1;
ig.merge(this,j);
this.loopNum=this.loopCount;
this.chain=function(b){
n=b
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
s=0;
-1==b.tweens.indexOf(this)&&b.tweens.push(this);
m=!0;
e=new ig.Timer;
for(var d in c)this.initEnd(d,c,l);
for(d in l)this.initStart(d,l,b,f),this.initDelta(d,p,b,l)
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
if(!m)return!1;
if(this.delay){
if(e.delta()<this.delay)return;
this.delay=0;
e.reset()
}if(this.paused||this.complete)return!1;
var c=(e.delta()+s)/this.duration,c=1<c?1:c,d=this.easing(c);
for(property in p)this.propUpdate(property,b,f,p,d);
if(1<=c){
if(0==this.loopNum||
!this.loop){
this.complete=!0;
if(this.onComplete)this.onComplete();
n&&n.start();
return!1
}if(this.loop==ig.Tween.Loop.Revert){
for(property in f)this.propSet(property,f,b);
s=0;
e.reset();
-1!=this.loopNum&&this.loopNum--
}else if(this.loop==ig.Tween.Loop.Reverse){
c={

};
d={

};
ig.merge(c,l);
ig.merge(d,f);
ig.merge(f,c);
ig.merge(l,d);
for(property in l)this.initDelta(property,p,b,l);
s=0;
e.reset();
-1!=this.loopNum&&this.loopNum--
}
}
};
this.pause=function(){
this.paused=!0;
s+=e.delta()
};
this.resume=function(){
this.paused=
!1;
e.reset()
};
this.stop=function(b){
b&&(this.loop=this.complete=this.paused=!1,s+=d,this.update());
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
var c,d=0.1,j=0.4;
if(0==b)return 0;
if(1==b)return 1;
j||(j=0.3);
!d||1>d?(d=1,c=j/4):c=j/(2*Math.PI)*Math.asin(1/d);
return-(d*Math.pow(2,10*(b-=1))*Math.sin(2*(b-c)*Math.PI/j))
};
ig.Tween.Easing.Elastic.EaseOut=function(b){
var c,d=0.1,j=0.4;
if(0==b)return 0;
if(1==b)return 1;
j||(j=0.3);
!d||1>d?(d=1,c=j/4):c=j/(2*Math.PI)*Math.asin(1/d);
return d*Math.pow(2,-10*b)*Math.sin(2*(b-c)*Math.PI/j)+1
};
ig.Tween.Easing.Elastic.EaseInOut=function(b){
var c,d=0.1,j=0.4;
if(0==b)return 0;
if(1==b)return 1;

j||(j=0.3);
!d||1>d?(d=1,c=j/4):c=j/(2*Math.PI)*Math.asin(1/d);
return 1>(b*=2)?-0.5*d*Math.pow(2,10*(b-=1))*Math.sin(2*(b-c)*Math.PI/j):0.5*d*Math.pow(2,-10*(b-=1))*Math.sin(2*(b-c)*Math.PI/j)+1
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
resources:["media/audio/game/bossa_17s.mp3","media/audio/game/bossa_17s.ogg"],autoplay:"music",spritemap:{
music:{
start:0,end:16.77,loop:!0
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
var j=this.size.x,f=this.size.y;
this.scale.x=b||this.scale.x;
this.scale.y=c||this.scale.y;
this._scale.x=this.scale.x/ig.system.scale;
this._scale.y=this.scale.y/ig.system.scale;
this.offset.x=this._offset.x*this._scale.x;
this.offset.y=this._offset.y*this._scale.y;
this.size.x=this._size.x*this._scale.x;
this.size.y=this._size.y*this._scale.y;
null==
d&&(this.pos.x+=(j-this.size.x)/2,this.pos.y+=(f-this.size.y)/2)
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
c,d,j){
var f=ig.$new("div");
f.id=b;
document.body.appendChild(f);
$("#"+f.id).css("float","left");
$("#"+f.id).css("position","absolute");
if(ig.ua.mobile){
var l=window.innerHeight/mobileHeight,p=window.innerWidth/mobileWidth;
$("#"+f.id).css("left",this.pos.x*p);
$("#"+f.id).css("top",this.pos.y*l);
$("#"+f.id).css("width",this.size.x*p);
$("#"+f.id).css("height",this.size.y*l)
}else l=w/2-destW/2,p=h/2-destH/2,console.log(l,p),$("#"+f.id).css("left",l+this.pos.x*multiplier),$("#"+f.id).css("top",p+this.pos.y*
multiplier),$("#"+f.id).css("width",this.size.x*multiplier),$("#"+f.id).css("height",this.size.y*multiplier);
j?$("#"+f.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>"):$("#"+f.id).html("<a href='"+c+"'><img style='width:100%;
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
}catch(j){
console.log(j)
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
},createClickableOutboundLayer:function(b,c,d,j){
var f=ig.$new("div");
f.id=b;
document.body.appendChild(f);
$("#"+f.id).css("float","left");
$("#"+f.id).css("position","absolute");
if(ig.ua.mobile){
var l=window.innerHeight/mobileHeight,p=window.innerWidth/
mobileWidth;
$("#"+f.id).css("left",this.pos.x*p);
$("#"+f.id).css("top",this.pos.y*l);
$("#"+f.id).css("width",this.size.x*p);
$("#"+f.id).css("height",this.size.y*l)
}else l=w/2-destW/2,p=h/2-destH/2,console.log(l,p),$("#"+f.id).css("left",l+this.pos.x*multiplier),$("#"+f.id).css("top",p+this.pos.y*multiplier),$("#"+f.id).css("width",this.size.x*multiplier),$("#"+f.id).css("height",this.size.y*multiplier);
j?$("#"+f.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
height:100%' src='"+
d+"'></a>"):$("#"+f.id).html("<a href='"+c+"'><img style='width:100%;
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
gravityFactor:0,tweened:!1,sc:0.3,logo:new ig.AnimationSheet("media/graphics/sprites/home/moregames.png",87,82),size:{
x:87,y:82
},zIndex:750,init:function(b,c,d){
this.parent(b,c,d);
"undefined"==typeof wm&&(_SETTINGS.MoreGames.Enabled?(d?(console.log("settings found ... using that div layer name"),b=d.div_layer_name):b="more-games",console.log("div_layer_name:",b),this.checkClickableLayer(b,
_SETTINGS.MoreGames.Link,_SETTINGS.MoreGames.NewWindow)):this.kill());
this.anims.idle=new ig.Animation(this.logo,0,[0],!0);
this.currentAnim=this.anims.idle
},doesClickableLayerExist:function(b){
for(k in dynamicClickableEntityDivs)if(k==b)return console.log("clickable layer already exists ..."),!0;
console.log("doesnt exist yet ...");
return!1
},update:function(){
this.parent();
!1==this.tweened&&this.setScale(this.sc,this.sc)
},ready:function(){
this.tween({
sc:0.8
},0.3,{
onComplete:function(){
this.tweened=
!0
}.bind(this),easing:ig.Tween.Easing.Back.EaseOut
}).start()
},checkClickableLayer:function(b,c,d){
"undefined"==typeof wm&&(this.doesClickableLayerExist(b)?(ig.game.showOverlay([b]),$("#"+b).find("[href]").attr("href",c)):this.createClickableOutboundLayer(b,c,"media/graphics/misc/invisible.png",d))
},createClickableOutboundLayer:function(b,c,d,j){
var f=ig.$new("div");
f.id=b;
document.body.appendChild(f);
$("#"+f.id).css("float","left");
$("#"+f.id).css("position","absolute");
if(ig.ua.mobile){
var l=window.innerHeight/
mobileHeight,p=window.innerWidth/mobileWidth;
$("#"+f.id).css("left",this.pos.x*p);
$("#"+f.id).css("top",this.pos.y*l);
$("#"+f.id).css("width",this.size.x*p);
$("#"+f.id).css("height",this.size.y*l)
}else l=document.getElementById("game").offsetLeft,p=document.getElementById("game").offsetTop,$("#"+f.id).css("left",l+this.pos.x*multiplier),$("#"+f.id).css("top",p+this.pos.y*multiplier),$("#"+f.id).css("width",this.size.x*multiplier),$("#"+f.id).css("height",this.size.y*multiplier);
j?$("#"+f.id).html("<a target='_blank' href='"+
c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>"):$("#"+f.id).html("<a href='"+c+"'><img style='width:100%;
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
for(var j=0,f=1;
48>=f;
f+=1)b.lineTo(0+800*Math.cos(2*f*Math.PI/48),0+800*Math.sin(2*f*Math.PI/48)),j++,2==j&&(j=0,b.lineTo(0,0));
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
"undefined"==typeof wm&&(this.doesClickableLayerExist(b)?(ig.game.showOverlay([b]),$("#"+b).find("[href]").attr("href",c)):this.createClickableOutboundLayer(b,c,"media/graphics/misc/invisible.png",d))
},createClickableOutboundLayer:function(b,c,d,j){
var f=ig.$new("div");
f.id=b;
document.body.appendChild(f);
$("#"+f.id).css("float","left");
$("#"+f.id).css("width",this.size.x*multiplier);
$("#"+f.id).css("height",this.size.y*multiplier);
$("#"+f.id).css("position","absolute");
var l=w/2-destW/2,p=h/
2-destH/2;
w==mobileWidth?($("#"+f.id).css("left",this.pos.x),$("#"+f.id).css("top",this.pos.y)):($("#"+f.id).css("left",l+this.pos.x*multiplier),$("#"+f.id).css("top",p+this.pos.y*multiplier));
j?$("#"+f.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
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

ig.module("game.entities.plain").requires("impact.entity").defines(function(){
EntityPlain=ig.Entity.extend({
tweened:!1,name:"plain.js",init:function(b,c,d){
this.parent(b,c,d);
this.entityTimer=new ig.Timer;
this.ctx=ig.system.context
},checkNull:function(b){
return null==b||void 0==b?!0:!1
},drawer:function(b,c,d,j,f,l){
ig.system.context.drawImage(b.data,b.width/c*d,0,b.width/c,b.height,j,f,b.width/c*l,b.height*l)
},texter:function(b,c,d,j,f){
var l=ig.system.context,p=l.font;
l.font=j+"px berlin";
l.fillStyle=
f;
l.fillText(b,c,d);
l.font=p
},shuffleArray:function(b){
for(var c=b.length,d,j;
0<c;
)j=Math.floor(Math.random()*c),c--,d=b[c],b[c]=b[j],b[j]=d;
return b
},checkOverlapWithPointer:function(){
if(ig.ua.mobile)var b=ig.input.mouse.x/widthRatio+ig.game.screen.x,c=ig.input.mouse.y/heightRatio+ig.game.screen.y;
else b=ig.input.mouse.x/multiplier+ig.game.screen.x,c=ig.input.mouse.y/multiplier+ig.game.screen.y;
return b>this.pos.x+this.size.x||b<this.pos.x||c>this.pos.y+this.size.y||c<this.pos.y?!1:!0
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

ig.module("game.entities.home.plain-logo").requires("game.entities.plain").defines(function(){
EntityPlainLogo=EntityPlain.extend({
size:{
x:453,y:306
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/sprites/home/logo.png",453,306),gravityFactor:0,zIndex:5,sc:0.5,name:"gui",init:function(b,c,d){
this.targetY=c;
ig.global.wm||(c-=100);
this.parent(b,c,d);
this.addAnim("idle",1,[0])
},update:function(){
!1==this.tweened&&this.setScale(this.sc,this.sc);
this.parent();
this.checkOverlapWithPointer()
},
ready:function(){
this.tween({
sc:1
},0.3,{
onComplete:function(){
this.tweened=!0
}.bind(this),easing:ig.Tween.Easing.Back.EaseOut
}).start()
},draw:function(){
this.parent();
null!=this.image&&this.drawer(this.image,1,0,this.pos.x,this.pos.y,1)
}
})
});
ig.baked=!0;
ig.module("game.entities.constants").requires("impact.entity").defines(function(){
ig.global.THIRTYFRAMESTIME=3;
EntityConstants=ig.Entity.extend({
init:function(b,c,d){
this.parent(b,c,d)
}
})
});
ig.baked=!0;

ig.module("game.entities.in-game").requires("impact.entity","game.entities.constants").defines(function(){
EntityInGame=ig.Entity.extend({
tweened:!1,initialScale:{
x:1,y:1
},targetScale:{
x:1,y:1
},currentScale:{
x:1,y:1
},scaleIncrements:0.025,scaleAxis:{
xAxis:!1,yAxis:!1
},debug:!1,name:"ingame.js",scaleComplete:{
x:!1,y:!1
},init:function(b,c,d){
this.parent(b,c,d);
this.entityTimer=new ig.Timer;
this.ctx=ig.system.context
},setDebug:function(b){
this.debug=b
},playSound:function(){

},checkNull:function(b){
return null==
b||void 0==b?!0:!1
},_checkScale:function(){
this.scaleAxis.yAxis&&this.scaleAxis.xAxis?this.setScale(this.currentScale.x,this.currentScale.y):this.scaleAxis.yAxis?this.setScale(1,this.currentScale.y):this.scaleAxis.xAxis?this.setScale(this.currentScale.x,1):this.setScale(this.currentScale.x,this.currentScale.y)
},checkIfNeedToScale:function(){
this.debug&&(console.log(this.name),console.log("initial:"+this.initialScale.x+":"+this.initialScale.y),console.log("target:"+this.targetScale.x+":"+this.targetScale.y),
console.log("current:"+this.currentScale.x+":"+this.currentScale.y));
this.targetScale.x>this.initialScale.x?this.currentScale.x<this.targetScale.x&&(this.currentScale.x+=this.scaleIncrements):this.currentScale.x>this.targetScale.x&&(this.currentScale.x-=this.scaleIncrements);
this.currentScale.x>this.targetScale.x&&!this.scaleComplete.x&&(this.scaleComplete.x=!0);
this._checkScale();
this.targetScale.y>this.initialScale.y?this.currentScale.y<this.targetScale.y&&(this.currentScale.y+=this.scaleIncrements):
this.currentScale.y>this.targetScale.y&&(this.currentScale.y-=this.scaleIncrements);
this.currentScale.y<this.targetScale.y&&!this.scaleComplete.y&&(this.scaleComplete.y=!0);
this._checkScale()
},drawer:function(b,c,d,j,f,l){
ig.system.context.drawImage(b.data,b.width/c*d,0,b.width/c,b.height,j,f,b.width/c*l,b.height*l)
},texter:function(b,c,d,j,f){
var l=ig.system.context,p=l.font;
l.font=j+"px berlin";
l.fillStyle=f;
l.fillText(b,c,d);
l.font=p
},shuffleArray:function(b){
for(var c=b.length,d,j;
0<c;
)j=Math.floor(Math.random()*
c),c--,d=b[c],b[c]=b[j],b[j]=d;
return b
},resetScaleComplete:function(){
this.scaleComplete.x=!1;
this.scaleComplete.y=!1
},checkOverlapWithPointer:function(){
if(ig.ua.mobile)var b=ig.input.mouse.x/widthRatio+ig.game.screen.x,c=ig.input.mouse.y/heightRatio+ig.game.screen.y;
else b=ig.input.mouse.x/multiplier+ig.game.screen.x,c=ig.input.mouse.y/multiplier+ig.game.screen.y;
return b>this.pos.x+this.size.x||b<this.pos.x||c>this.pos.y+this.size.y||c<this.pos.y?!1:!0
},clicked:function(){
this.click=!0;
this.release=
!1
},released:function(){
this.click=!1;
this.release=!0
},getScore:function(b){
if(!this.checkNull(ig.game.storage)&&this.supports_local_storage())switch(b){
case "coin":ig.game.storage.isSet(ig.game.coinKey)&&void 0!=ig.game.storage.get(ig.game.coinKey)&&(ig.game.coin=ig.game.storage.get(ig.game.coinKey));
break;
case "gen":ig.game.storage.isSet(ig.game.genKey)&&void 0!=ig.game.storage.get(ig.game.genKey)&&(ig.game.reGen=ig.game.storage.get(ig.game.genKey));
break;
case "key":ig.game.storage.isSet(ig.game.lvlKey)&&
void 0!=ig.game.storage.get(ig.game.lvlKey)&&(ig.game.lvl=ig.game.storage.get(ig.game.lvlKey));
break;
case "ques":if(ig.game.storage.isSet(ig.game.quesKey)&&void 0!=ig.game.storage.get(ig.game.quesKey))ig.game.question.Celeb=ig.game.storage.get(ig.game.quesKey);
else return!1
}else return!1
},setScore:function(b){
if(!this.checkNull(ig.game.storage)&&this.supports_local_storage())switch(b){
case "coin":ig.game.storage.set(ig.game.coinKey,ig.game.coin);
break;
case "key":ig.game.storage.set(ig.game.lvlKey,
ig.game.lvl);
break;
case "ques":ig.game.storage.set(ig.game.quesKey,ig.game.question.Celeb);
break;
case "gen":ig.game.storage.set(ig.game.genKey,ig.game.reGen)
}
},supports_local_storage:function(){
try{
return localStorage.setItem("test","test"),localStorage.removeItem("test"),"localStorage"in window&&null!==window.localStorage
}catch(b){
return!1
}
}
})
});
ig.baked=!0;

ig.module("game.entities.button").requires("game.entities.in-game").defines(function(){
EntityButton=EntityInGame.extend({
size:{
x:78,y:78
},type:ig.Entity.TYPE.B,gravityFactor:0,zIndex:40,name:"button",init:function(b,c,d){
this.parent(b,c,d)
},update:function(){
this.parent()
},draw:function(){
this.parent()
},check:function(){

},clicked:function(){
console.log(this.name+" clicked");
this.click=!0;
this.release=!1
},released:function(){
this.click=!1;
this.release=!0
}
})
});
ig.baked=!0;

ig.module("game.entities.game.button-play").requires("game.entities.button").defines(function(){
EntityButtonPlay=EntityButton.extend({
chipID:0,sc:0.5,size:{
x:279,y:105
},animSheet:new ig.AnimationSheet("media/graphics/sprites/home/game-play.png",279,105),chipOn:!1,name:"button play",init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle
},update:function(){
this.parent();
!1==this.tweened&&this.setScale(this.sc,this.sc)
},draw:function(){
this.parent()
},check:function(){

},
ready:function(){
this.tween({
sc:0.9
},0.3,{
onComplete:function(){
this.tweened=!0
}.bind(this),easing:ig.Tween.Easing.Back.EaseOut
}).start()
},clicked:function(){
ig.soundHandler.click.play();
ig.game.director.jumpTo(LevelGame)
}
})
});
ig.baked=!0;

ig.module("game.entities.game.button-sound").requires("game.entities.button").defines(function(){
EntityButtonSound=EntityButton.extend({
type:ig.Entity.TYPE.B,tweened:!1,sc:0.3,size:{
x:87,y:82
},animSheet:new ig.AnimationSheet("media/graphics/sprites/home/sound.png",87,82),name:"button sound",init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("on",1,[0]);
this.addAnim("off",1,[1]);
_SETTINGS.MoreGames.Enabled||(this.pos.x=0.5*ig.system.width-43.5)
},update:function(){
this.parent();
!1==this.tweened&&
this.setScale(this.sc,this.sc);
this.currentAnim=!0==ig.soundHandler.muted?this.anims.off:this.anims.on
},draw:function(){
this.parent()
},ready:function(){
ig.game.mute=!1;
this.tween({
sc:0.8
},0.3,{
onComplete:function(){
this.tweened=!0
}.bind(this),easing:ig.Tween.Easing.Back.EaseOut
}).start()
},clicked:function(){
!0==ig.soundHandler.muted?(ig.soundHandler.setForceMuted(!1),ig.soundHandler.unmute()):(ig.soundHandler.mute(),ig.soundHandler.setForceMuted(!0));
ig.soundHandler.click.play()
}
})
});
ig.baked=!0;

ig.module("game.levels.main-menu").requires("impact.image","game.entities.home.plain-logo","game.entities.game.button-play","game.entities.game.button-sound","game.entities.button-more-games","game.entities.pointer").defines(function(){
LevelMainMenu={
entities:[{
type:"EntityPlainLogo",x:12,y:168
},{
type:"EntityButtonPlay",x:96,y:388
},{
type:"EntityButtonSound",x:232,y:488
},{
type:"EntityButtonMoreGames",x:152,y:488,settings:{
div_layer_name:"more-games"
}
},{
type:"EntityPointer",x:0,y:0
}],layer:[{
name:"new_layer_0",
width:15,height:20,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/home/home-bg.png",repeat:!1,preRender:!0,distance:"1",tilesize:32,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15],[16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],[31,32,33,34,35,36,37,38,39,40,41,42,43,44,45],[46,47,48,49,50,51,52,53,54,55,56,57,58,59,60],[61,62,63,64,65,66,67,68,69,70,71,72,73,74,75],[76,77,78,79,80,81,82,83,84,85,86,87,88,89,90],[91,92,93,94,95,96,97,98,99,100,101,102,103,104,105],[106,
107,108,109,110,111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135],[136,137,138,139,140,141,142,143,144,145,146,147,148,149,150],[151,152,153,154,155,156,157,158,159,160,161,162,163,164,165],[166,167,168,169,170,171,172,173,174,175,176,177,178,179,180],[181,182,183,184,185,186,187,188,189,190,191,192,193,194,195],[196,197,198,199,200,201,202,203,204,205,206,207,208,209,210],[211,212,213,214,215,216,217,218,219,220,221,222,223,224,225],[226,227,228,
229,230,231,232,233,234,235,236,237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255],[256,257,258,259,260,261,262,263,264,265,266,267,268,269,270],[271,272,273,274,275,276,277,278,279,280,281,282,283,284,285],[286,287,288,289,290,291,292,293,294,295,296,297,298,299,300]]
}]
};
LevelMainMenuResources=[new ig.Image("media/graphics/sprites/home/home-bg.png")]
});
ig.baked=!0;

ig.module("game.entities.game.plain-top").requires("game.entities.plain").defines(function(){
EntityPlainTop=EntityPlain.extend({
size:{
x:480,y:76
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/sprites/game/up-bar.png",480,76),gravityFactor:0,zIndex:5,name:"gui",init:function(b,c,d){
this.targetY=c;
ig.global.wm||(c-=100);
this.parent(b,c,d);
this.addAnim("idle",1,[0])
},update:function(){
this.parent();
this.checkOverlapWithPointer()
},ready:function(){
this.tween({
pos:{
y:this.targetY
}
},
0.4,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Quadratic.EaseOut
}).start()
},draw:function(){
this.parent();
null!=this.image&&this.drawer(this.image,1,0,this.pos.x,this.pos.y,1)
}
})
});
ig.baked=!0;

ig.module("game.entities.game.plain-bottom").requires("game.entities.plain").defines(function(){
EntityPlainBottom=EntityPlain.extend({
size:{
x:480,y:183
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/sprites/game/bottom-bar.png",480,183),gravityFactor:0,zIndex:10,name:"gui",init:function(b,c,d){
this.targetY=c;
ig.global.wm||(c+=100);
this.parent(b,c,d);
this.addAnim("idle",1,[0],!0)
},update:function(){
this.parent()
},ready:function(){
this.tween({
pos:{
y:this.targetY
}
},0.4,{
onComplete:function(){

}.bind(this),
easing:ig.Tween.Easing.Quadratic.EaseOut
}).start()
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.gui").requires("game.entities.in-game").defines(function(){
EntityGui=EntityInGame.extend({
size:{
x:80,y:69
},type:ig.Entity.TYPE.B,gravityFactor:0,animSheet:new ig.AnimationSheet("media/graphics/sprites/game/tips.png",80,69),zIndex:40,name:"gui",init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.addAnim("select",1,[1]);
this.addAnim("block",1,[2])
},update:function(){
this.parent()
},ready:function(){
this.main=ig.game.getEntitiesByType(EntityScreenGame)[0];

this.tween({
pos:{
x:406
}
},0.4,{
onComplete:function(){
this.tween({
pos:{
x:408
}
},0.4,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Back.EaseOut
}).start()
}.bind(this),easing:ig.Tween.Easing.Back.EaseOut
}).start()
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.game.gui-clean").requires("game.entities.gui").defines(function(){
EntityGuiClean=EntityGui.extend({
animSheet:new ig.AnimationSheet("media/graphics/sprites/game/clean.png",80,69),name:"clean",init:function(b,c,d){
this.parent(b,c,d)
},update:function(){
this.parent()
},ready:function(){
this.parent()
},draw:function(){
this.parent();
!ig.global.wm&&this.main._state==this.main._states._GAMEOVER&&(this.currentAnim=this.anims.block)
},clicked:function(){
if(!1==this.main.wrong&&this.main._state!=
this.main._states._GAMEOVER){
ig.soundHandler.click.play();
for(var b=ig.game.getEntitiesByType(EntityChipPicker),c=ig.game.getEntitiesByType(EntityChipAnswer),d=0;
d<c.length;
d++){
if(!1==c[d].shown)for(var j=0;
j<b.length;
j++)b[j].chipID==c[d].holdID&&c[d].goHome(b[j]);
this.main.prevChip.length=0
}
}
}
})
});
ig.baked=!0;

ig.module("game.entities.game.gui-pic").requires("game.entities.in-game").defines(function(){
EntityGuiPic=EntityInGame.extend({
size:{
x:78,y:78
},type:ig.Entity.TYPE.B,gravityFactor:0,zIndex:40,name:"gui",tile0:new ig.AnimationSheet("media/graphics/question/tile0.jpg",265,200),tile1:new ig.AnimationSheet("media/graphics/question/tile1.jpg",265,200),tile2:new ig.AnimationSheet("media/graphics/question/tile2.jpg",265,200),image:new ig.Image("media/graphics/sprites/game/photobg.png"),init:function(b,c,
d){
this.targetX=b;
ig.global.wm||(b-=50);
this.parent(b,c,d)
},update:function(){
this.parent()
},ready:function(){
this.main=ig.game.getEntitiesByType(EntityScreenGame)[0];
this.animSheet=new ig.AnimationSheet("media/graphics/question/tile"+ig.game.question.Celeb[this.main.quesID][1]+".jpg",265,200);
this.addAnim("idle",1,[ig.game.question.Celeb[this.main.quesID][2]]);
this.tween({
pos:{
x:this.targetX
}
},0.4,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Quadratic.EaseOut
}).start()
},draw:function(){
null!=
this.image&&this.drawer(this.image,1,0,this.pos.x-17,this.pos.y-7,1);
this.parent()
},check:function(){

},clicked:function(){
console.log(this.name+" clicked");
this.click=!0;
this.release=!1
},released:function(){
this.click=!1;
this.release=!0
}
})
});
ig.baked=!0;

ig.module("game.entities.game.plain-score").requires("game.entities.plain").defines(function(){
EntityPlainScore=EntityPlain.extend({
size:{
x:120,y:52
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/sprites/game/coin.png",120,52),gravityFactor:0,zIndex:40,textSize:26,name:"score",init:function(b,c,d){
this.targetY=c;
ig.global.wm||(c-=100);
this.parent(b,c,d);
this.addAnim("idle",1,[0])
},update:function(){
this.parent();
this.checkOverlapWithPointer()
},ready:function(){
this.main=ig.game.getEntitiesByType(EntityScreenGame)[0];

this.tween({
pos:{
y:this.targetY
}
},0.4,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Quadratic.EaseOut
}).start()
},draw:function(){
this.parent();
if(null!=this.main){
var b=ig.system.context,c=b.font,d=b.fillStyle;
b.font=this.textSize+"px berlin";
b.fillStyle="rgba(0, 0, 0, 0.4)";
b.fillText(ig.game.coin,this.pos.x+(this.size.x-45)/2-this.ctx.measureText(ig.game.coin).width/2+45,this.pos.y+this.size.y/2+this.textSize/3+2);
b.fillStyle="rgba(218, 235, 248, 1)";
b.fillText(ig.game.coin,this.pos.x+
(this.size.x-45)/2-this.ctx.measureText(ig.game.coin).width/2+45,this.pos.y+this.size.y/2+this.textSize/3);
b.font=c;
b.fillStyle=d
}
}
})
});
ig.baked=!0;

ig.module("game.entities.game.gui-undo").requires("game.entities.gui").defines(function(){
EntityGuiUndo=EntityGui.extend({
animSheet:new ig.AnimationSheet("media/graphics/sprites/game/undo.png",80,69),name:"clean",init:function(b,c,d){
this.parent(b,c,d);
this.currentAnim=this.anims.block
},update:function(){
this.parent();
ig.global.wm||(this.currentAnim=this.main._state==this.main._states._GAMEOVER?this.anims.block:0<this.main.prevChip.length?this.anims.idle:this.anims.block)
},ready:function(){
this.parent()
},
draw:function(){
this.parent()
},clicked:function(){
if(!1==this.main.wrong&&this.main._state!=this.main._states._GAMEOVER){
if(0<this.main.prevChip.length){
ig.soundHandler.click.play();
var b=!1,c=ig.game.getEntitiesByType(EntityChipPicker),d=ig.game.getEntitiesByType(EntityChipAnswer),j=this.main.prevChip.length-1;
if(!0==this.main.prevChip[j].toggle)for(var f=0;
f<d.length;
f++){
if(!1==b&&d[f].chipID==this.main.prevChip[j].answerID)for(var l=0;
l<c.length;
l++)c[l].chipID==this.main.prevChip[j].pickerID&&
(b=!0,d[f].goHome(c[l]))
}else for(f=0;
f<d.length;
f++)if(!1==b&&d[f].chipID==this.main.prevChip[j].answerID)for(l=0;
l<c.length;
l++)c[l].chipID==this.main.prevChip[j].pickerID&&(b=!0,c[l].goSlot(d[f]))
}!0==b&&this.main.prevChip.splice(j,1);
0==this.main.prevChip.length&&(this.currentAnim=this.anims.block)
}
}
})
});
ig.baked=!0;

ig.module("game.entities.game.gui-discard").requires("game.entities.gui").defines(function(){
EntityGuiDiscard=EntityGui.extend({
animSheet:new ig.AnimationSheet("media/graphics/sprites/game/discard.png",80,69),name:"clean",thrower:[],enable:!1,init:function(b,c,d){
this.parent(b,c,d)
},update:function(){
this.parent()
},ready:function(){
this.parent();
for(var b=ig.game.getEntitiesByType(EntityChipPicker),c=0;
c<b.length;
c++)!1==b[c].ansChip&&this.thrower.push(c)
},draw:function(){
this.parent();
ig.global.wm||
(this.main._state==this.main._states._GAMEOVER?this.currentAnim=this.anims.block:0<this.thrower.length?20<=ig.game.coin?(this.shuffleArray(this.thrower),this.enable=!0,this.currentAnim=this.anims.idle):this.currentAnim=this.anims.block:this.currentAnim=this.anims.block)
},clicked:function(){
if(!1==this.main.wrong&&this.main._state!=this.main._states._GAMEOVER&&!(20>ig.game.coin)&&0!=this.thrower.length){
this.parent();
ig.soundHandler.click.play();
var b=!1,c=ig.game.getEntitiesByType(EntityChipPicker),
d=ig.game.getEntitiesByType(EntityChipAnswer),j=[];
if(!0==c[this.thrower[0]].used){
for(var f=0;
f<d.length;
f++)if(d[f].holdID==c[this.thrower[0]].chipID)var l=d[f];
if(c[this.thrower[0]].alphabet==this.main.ans[l.chipID]){
for(l=0;
l<c.length;
l++)if(l!=this.thrower[0]&&c[l].alphabet==c[this.thrower[0]].alphabet&&!1==c[l].discard&&!1==c[l].shown){
if(!0==c[l].used)for(f=0;
f<d.length;
f++)if(d[f].holdID==c[l].chipID)var p=d[f];
j.push({
index:l,ansChip:c[l].ansChip,used:c[l].used,tile:c[l],ansTile:null!=p?
p:null
})
}for(d=0;
d<j.length;
d++)!1==b&&(!0==j[d].used?j[d].ansTile.alphabet!=this.main.ans.charAt(j[d].ansTile.chipID)&&(j[d].ansTile.goHome(c[j[d].index]),ig.game.coin-=20,c[j[d].index].discard=!0,c[j[d].index].shown=!0,c[j[d].index].currentAnim=c[j[d].index].anims.red,!0==j[d].ansChip?(c[j[d].index].ansChip=!1,c[this.thrower[0]].ansChip=!0,this.thrower.splice(0,1)):this.thrower.splice(this.thrower.indexOf(j[d].index),1),0==this.thrower.length&&(this.currentAnim=this.anims.block),b=!0):(ig.game.coin-=
20,c[j[d].index].discard=!0,c[j[d].index].shown=!0,c[j[d].index].currentAnim=c[j[d].index].anims.red,!0==j[d].ansChip?(c[j[d].index].ansChip=!1,c[this.thrower[0]].ansChip=!0,this.thrower.splice(0,1)):this.thrower.splice(this.thrower.indexOf(j[d].index),1),0==this.thrower.length&&(this.currentAnim=this.anims.block),b=!0))
}else l.goHome(c[this.thrower[0]]),ig.game.coin-=20,c[this.thrower[0]].discard=!0,c[this.thrower[0]].shown=!0,c[this.thrower[0]].currentAnim=c[this.thrower[0]].anims.red,this.thrower.splice(0,
1),0==this.thrower.length&&(this.currentAnim=this.anims.block)
}else ig.game.coin-=20,c[this.thrower[0]].discard=!0,c[this.thrower[0]].shown=!0,c[this.thrower[0]].currentAnim=c[this.thrower[0]].anims.red,this.thrower.splice(0,1),0==this.thrower.length&&(this.currentAnim=this.anims.block)
}
}
})
});
ig.baked=!0;

ig.module("game.entities.game.plain-lvl").requires("game.entities.plain").defines(function(){
EntityPlainLvl=EntityPlain.extend({
size:{
x:102,y:103
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/sprites/game/lvl.png",102,103),gravityFactor:0,zIndex:40,textSize:50,name:"gui",init:function(b,c,d){
this.targetY=c;
ig.global.wm||(c-=50);
this.parent(b,c,d);
this.addAnim("idle",1,[0])
},update:function(){
this.parent();
this.checkOverlapWithPointer()
},ready:function(){
this.tween({
pos:{
y:this.targetY
}
},
0.5,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Quadratic.EaseOut
}).start()
},draw:function(){
this.parent();
if(null!=ig.game.lvl){
var b=ig.system.context,c=b.font,d=b.fillStyle;
b.font=this.textSize+"px berlin";
b.fillStyle="rgba(0, 0, 0, 0.5)";
b.fillText(ig.game.lvl,this.pos.x+this.size.x/2-this.ctx.measureText(ig.game.lvl).width/2,this.pos.y+this.size.y/2+this.textSize/3+10+3);
b.fillStyle="rgba(255, 255, 255, 1)";
b.fillText(ig.game.lvl,this.pos.x+this.size.x/2-this.ctx.measureText(ig.game.lvl).width/
2,this.pos.y+this.size.y/2+this.textSize/3+10);
b.font=c;
b.fillStyle=d
}
}
})
});
ig.baked=!0;

ig.module("game.entities.game.gui-tips").requires("game.entities.gui").defines(function(){
EntityGuiTips=EntityGui.extend({
animSheet:new ig.AnimationSheet("media/graphics/sprites/game/tips.png",80,69),name:"clean",giver:[],init:function(b,c,d){
this.parent(b,c,d)
},update:function(){
this.parent()
},ready:function(){
this.parent();
for(var b=ig.game.getEntitiesByType(EntityChipAnswer),c=0;
c<b.length;
c++)this.giver.push(c);
this.shuffleArray(this.giver)
},draw:function(){
this.parent();
ig.global.wm||(this.currentAnim=
this.main._state==this.main._states._GAMEOVER?this.anims.block:30<=ig.game.coin?this.anims.idle:this.anims.block)
},clicked:function(){
if(!1==this.main.wrong&&this.main._state!=this.main._states._GAMEOVER&&30<=ig.game.coin){
ig.soundHandler.click.play();
for(var b=!1,c=!1,d=ig.game.getEntitiesByType(EntityChipPicker),j=ig.game.getEntitiesByType(EntityChipAnswer),f=0;
f<this.giver.length;
f++)if(!1==j[this.giver[f]].shown&&!1==c&&!1==b)if(0!=j[this.giver[f]].alphabet)if(j[this.giver[f]].alphabet==this.main.ans.charAt(j[this.giver[f]].chipID))for(var l=
0;
l<d.length;
l++){
if(j[this.giver[f]].holdID==d[l].chipID){
if(!1==d[l].ansChip){
c=!1;
for(b=0;
b<d.length;
b++)if(!1==d[b].ansChip&&d[b].alphabet==d[l].alphabet&&!1==d[b].shown&&!1==c){
c=!0;
d[l].ansChip=!0;
d[b].ansChip=!1;
var p=ig.game.getEntitiesByType(EntityGuiDiscard)[0];
p.thrower.push(b);
p.thrower.splice(p.thrower.indexOf(l),1)
}
}b=c=!0;
ig.game.coin-=30;
d[l].shown=!0;
d[l].used=!0;
j[this.giver[f]].shown=!0;
j[this.giver[f]].currentAnim=j[this.giver[f]].anims.green;
this.main.prevChip.length=0;
this.main.chipCount==
this.main.ans.length&&this.main.ansChek()
}
}else for(l=0;
l<d.length;
l++){
if(j[this.giver[f]].holdID==d[l].chipID){
c=!0;
j[this.giver[f]].goHome(d[l]);
for(l=0;
l<d.length;
l++)if(!1==b&&d[l].alphabet==this.main.ans.charAt(j[this.giver[f]].chipID)&&!1==d[l].shown){
if(!0==d[l].used)for(b=0;
b<j.length;
b++)j[b].holdID==d[l].chipID&&j[b].goHome(d[l]);
b=!0;
ig.game.coin-=30;
d[l].goSlot(j[this.giver[f]]);
d[l].shown=!0;
d[l].used=!0;
j[this.giver[f]].shown=!0;
j[this.giver[f]].currentAnim=j[this.giver[f]].anims.green;

this.main.prevChip.length=0;
this.main.chipCount==this.main.ans.length&&this.main.ansChek()
}
}
}else for(l=0;
l<d.length;
l++)if(!1==b&&d[l].alphabet==this.main.ans.charAt(j[this.giver[f]].chipID)&&!1==d[l].shown){
if(!0==d[l].used)for(b=0;
b<j.length;
b++)j[b].holdID==d[l].chipID&&j[b].goHome(d[l]);
b=!0;
ig.game.coin-=30;
d[l].goSlot(j[this.giver[f]]);
d[l].shown=!0;
d[l].used=!0;
j[this.giver[f]].shown=!0;
j[this.giver[f]].currentAnim=j[this.giver[f]].anims.green;
this.main.prevChip.length=0;
this.main.chipCount==
this.main.ans.length&&this.main.ansChek()
}
}
}
})
});
ig.baked=!0;

ig.module("game.entities.game.button-back").requires("game.entities.button").defines(function(){
EntityButtonBack=EntityButton.extend({
chipID:0,size:{
x:94,y:52
},animSheet:new ig.AnimationSheet("media/graphics/sprites/game/back.png",94,52),chipOn:!1,name:"button play",init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle
},update:function(){
this.parent()
},draw:function(){
this.parent()
},check:function(){

},clicked:function(){
ig.soundHandler.click.play();
ig.game.director.jumpTo(LevelMainMenu)
}
})
});

ig.baked=!0;
ig.module("game.entities.game.answer").defines(function(){
EntityAnswer=ig.Class.extend({
answer:[],init:function(){
this.Celeb=[];
this.easy=_STRINGS.Game.Easy;
this.medium=_STRINGS.Game.Medium;
this.hard=_STRINGS.Game.Hard
}
})
});
ig.baked=!0;

ig.module("game.entities.game.chip").requires("game.entities.in-game").defines(function(){
EntityChip=EntityInGame.extend({
size:{
x:78,y:78
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/sprites/game/chips2.png",78,78),gravityFactor:0,zIndex:40,name:"chips",lock:!1,selected:!1,on:!1,alphabet:0,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.addAnim("green",1,[1]);
this.addAnim("red",1,[2]);
this.addAnim("answer",1,[3]);
this.addAnim("choice",1,[4]);
this.addAnim("correct",
1,[5])
},update:function(){
this.parent()
},ready:function(){
this.main=ig.game.getEntitiesByType(EntityScreenGame)[0]
},draw:function(){
this.parent()
},check:function(){

}
})
});
ig.baked=!0;

ig.module("game.entities.game.chip-answer").requires("game.entities.game.chip").defines(function(){
EntityChipAnswer=EntityChip.extend({
chipID:0,chipOn:!1,scaled:!1,holdID:null,shown:!1,name:"AnswerChips",init:function(b,c,d){
this.targetX=b;
ig.global.wm||(b-=100);
this.parent(b,c,d);
this.currentAnim=this.anims.answer;
this.chipID=d.chipID;
this.chipScale=d.chipScale;
this.textSize-d.textSize
},ready:function(){
this.parent();
this.setScale(this.chipScale,this.chipScale,!1);
this.tween({
pos:{
x:this.targetX
}
},
0.4,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Quadratic.EaseOut
}).start()
},update:function(){
this.parent()
},draw:function(){
this.parent();
var b=this.ctx.font;
0!=this.alphabet&&(this.ctx.fillStyle=!0==this.shown?"#FFFFFF":"#000000",this.ctx.font=this.textSize+"px berlin",this.ctx.fillText(this.alphabet,this.pos.x+this.size.x/2-this.ctx.measureText(this.alphabet).width/2,this.pos.y+this.size.y/2+this.textSize/3));
this.ctx.font=b
},check:function(){

},goHome:function(b){
b.used=!1;
b.currentAnim=
b.anims.idle;
this.currentAnim=this.anims.answer;
this.alphabet=0;
this.main.chipCount--;
this.holdID=null
},clicked:function(){
if(!1==this.main.wrong&&this.main._state!=this.main._states._GAMEOVER&&!1==this.shown&&null!=this.holdID)for(var b=ig.game.getEntitiesByType(EntityChipPicker),c=0;
c<b.length;
c++)b[c].chipID==this.holdID&&(ig.soundHandler.tile.play(),this.main.prevChip.push({
pickerID:this.holdID,answerID:this.chipID,toggle:!1
}),this.goHome(b[c]))
}
})
});
ig.baked=!0;

ig.module("game.entities.game.chip-picker").requires("game.entities.game.chip").defines(function(){
EntityChipPicker=EntityChip.extend({
discard:!1,name:"pickerChips",used:!1,shown:!1,init:function(b,c,d){
this.targetY=c;
this.parent(b,c+100,d);
this.chipID=d.chipID;
this.ansChip=d.ansChip;
this.alphabet=d.alphabet;
this.textSize-d.textSize;
this.chipScale=d.chipScale;
this.currentAnim=this.anims.idle;
this.ctx.fillStyle="#000000"
},ready:function(){
this.parent();
this.setScale(this.chipScale,this.chipScale,!1);

this.tween({
pos:{
y:this.targetY
}
},0.4,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Quadratic.EaseOut
}).start()
},update:function(){
this.parent()
},draw:function(){
var b=this.ctx.font;
this.parent();
0!=this.alphabet&&!1==this.used&&(this.ctx.fillStyle=!0==this.discard?"#FFFFFF":"#000000",this.ctx.font=this.textSize+"px berlin",this.ctx.fillText(this.alphabet,this.pos.x+this.size.x/2-this.ctx.measureText(this.alphabet).width/2,this.pos.y+this.size.y/2+this.textSize/3));
this.ctx.font=b
},check:function(){

},
goSlot:function(b){
this.used=!0;
b.alphabet=this.alphabet;
b.holdID=this.chipID;
b.currentAnim=b.anims.idle;
this.currentAnim=this.anims.choice;
this.main.chipCount++
},clicked:function(){
if(!1==this.main.wrong&&this.main._state!=this.main._states._GAMEOVER&&!1==this.discard){
if(!1==this.used)for(var b=ig.game.getEntitiesByType(EntityChipAnswer),c=!1,d=0,j=0;
j<b.length;
j++)if(!1==c){
for(var f=0;
f<b.length;
f++)b[f].chipID==d&&0==b[f].alphabet&&(c=!0,ig.soundHandler.tile.play(),this.goSlot(b[f]),this.main.prevChip.push({
pickerID:this.chipID,
answerID:b[f].chipID,toggle:!0
}));
d++
}this.main.chipCount==this.main.ans.length&&this.main.ansChek()
}
}
})
});
ig.baked=!0;

ig.module("game.entities.game.screen-game").requires("game.entities.in-game","game.entities.game.answer","game.entities.game.chip-answer","game.entities.game.chip-picker").defines(function(){
EntityScreenGame=EntityInGame.extend({
size:{
x:48,y:48
},_state:-1,_states:{
_INIT:-1,_GAMEEND:0,_GAMEOVER:1
},bestScoreKey:"Celeb",image:new ig.Image("media/graphics/sprites/game/wrong2.png"),ignorePause:!0,gravityFactor:0,zIndex:85,coin:300,sign:0,choice:[],separator:[],wordLength:[],prevChip:[],chipCount:0,correctChar:0,
wrong:!1,winCount:0,wrongTimer:new ig.Timer,init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||(ig.game.question=new EntityAnswer,ig.game.gravity=0,this.getScore("coin"),this.getScore("key"),this.getScore("gen"),this.genQuestion(),this.createChips(),ig.soundHandler.gameStart.play());
this.unpauseTimer=new ig.Timer
},draw:function(){
this.parent();
if(!0==this.wrong){
var b=ig.system.context;
b.fillStyle="rgba(0,0,0,0.5)";
b.fillRect(this.pos.x,this.pos.y,ig.system.width,ig.system.height);
this.drawer(this.image,
1,0,ig.system.width/2-this.image.width/2,ig.system.height/2.3-this.image.height/2,1)
}
},update:function(){
this.parent();
switch(this._state){
case this._states._INIT:!0==this.wrongTime&&0.2<this.wrongTimer.delta()&&(ig.soundHandler.wrong.play(),this.wrong=!0,this.wrongTime=!1);
break;
case this._states._GAMEEND:this.waitTimer=new ig.Timer;
this._state=this._states._GAMEOVER;
break;
case this._states._GAMEOVER:if(0.1<this.waitTimer.delta()){
var b=ig.game.getEntitiesByType(EntityChipAnswer),c=!1;
if(this.winCount==
this.ans.length)ig.game.lvl==ig.game.question.Celeb.length?ig.game.director.jumpTo(LevelGameover):ig.game.director.jumpTo(LevelResult);
else for(var d=0;
d<b.length;
d++)!1==c&&b[d].chipID==this.winCount&&(ig.soundHandler.check.play(),b[d].currentAnim=b[d].anims.correct,c=b[d].shown=!0,this.winCount++,this.waitTimer.reset())
}
}
},genQuestion:function(){
if(!1==this.getScore("ques")||!0==ig.game.reGen)ig.game.reGen=!1,this.setScore("gen"),this.shuffleArray(ig.game.question.easy),this.shuffleArray(ig.game.question.medium),
this.shuffleArray(ig.game.question.hard),ig.game.question.Celeb=ig.game.question.easy.concat(ig.game.question.medium,ig.game.question.hard),this.setScore("ques");
this.quesID=ig.game.lvl-1;
console.log(ig.game.question.Celeb.length);
this.ansRef=ig.game.question.Celeb[this.quesID][0].toUpperCase();
this.ans=this.ansRef.split(" ").join("");
this.ansChoice=this.ans.split("");
for(var b=0;
b<this.ansChoice.length;
b++)this.choice[b]=[],this.choice[b][0]=this.ansChoice[b],this.choice[b][1]=!0;
if(12>this.ans.length)for(b=
0;
b<12-this.ans.length;
b++)this.choice[this.choice.length]=[],this.choice[this.choice.length-1][0]=String.fromCharCode(65+Math.floor(26*Math.random())),this.choice[this.choice.length-1][1]=!1;
1==this.choice.length%2&&(this.choice[this.choice.length]=[],this.choice[this.choice.length-1][0]=String.fromCharCode(65+Math.floor(26*Math.random())),this.choice[this.choice.length-1][1]=!1);
this.shuffleArray(this.choice);
-1<this.ansRef.indexOf(" ")?(this.separator.push(this.ansRef.indexOf(" ")),this.wordLength.push(this.separator[this.separator.length-
1]),-1<this.ansRef.indexOf(" ",this.ansRef.indexOf(" ")+1)&&(this.separator.push(this.ansRef.indexOf(" ",this.ansRef.indexOf(" ")+1)),this.wordLength.push(this.separator[this.separator.length-1]-this.separator[this.separator.length-2]-1)),this.wordLength.push(this.ansRef.length-this.separator[this.separator.length-1]-1)):this.wordLength.push(this.ans)
},createChips:function(){
var b=Math.floor(0.89*ig.system.width),c,d,j,f,l,p,s;
c=0.75;
switch(this.wordLength.length){
case 1:d=78*this.ans.length;
d>b&&
(c=Math.round(100*(b/d))/100,0.75<c&&(c=0.75));
j=51*c;
f=Math.round(d*c);
l=Math.round(78*c);
Math.round(19.5*c);
for(d=0;
d<this.ans.length;
d++)this.newAnswerChip=ig.game.spawnEntity(EntityChipAnswer,this.pos.x+240-f/2+l*d,this.pos.y+Math.floor(415-39*c),{
textSize:j,chipScale:c,chipID:d
});
break;
case 2:d=this.wordLength[0]>this.wordLength[1]?78*this.wordLength[0]:78*this.wordLength[1];
d>b&&(c=Math.round(100*(b/d))/100,0.75<c&&(c=0.75));
j=51*c;
f=Math.round(78*this.wordLength[0]*c);
p=Math.round(78*this.wordLength[1]*
c);
l=Math.round(78*c);
for(d=0;
d<this.ans.length;
d++)this.newAnswerChip=d<this.wordLength[0]?ig.game.spawnEntity(EntityChipAnswer,this.pos.x+240-f/2+l*d,this.pos.y+Math.floor(415-78*c),{
textSize:j,chipScale:c,chipID:d
}):ig.game.spawnEntity(EntityChipAnswer,this.pos.x+240-p/2+l*(d-this.wordLength[0]),this.pos.y+415,{
textSize:j,chipScale:c,chipID:d
});
break;
case 3:if(d=this.wordLength[0]>this.wordLength[2]?78*(this.wordLength[2]+this.wordLength[1]+0.5):78*(this.wordLength[0]+this.wordLength[1]+0.5),d>
b&&(c=Math.round(100*(b/d))/100,0.75<c&&(c=0.75)),j=51*c,l=Math.round(78*c),s=0,this.wordLength[0]>this.wordLength[2]){
f=Math.round(78*this.wordLength[0]*c);
p=Math.round(78*(this.wordLength[1]+this.wordLength[2]+0.5)*c);
for(d=0;
d<this.ans.length;
d++)d<this.wordLength[0]?this.newAnswerChip=ig.game.spawnEntity(EntityChipAnswer,this.pos.x+240-f/2+l*d,this.pos.y+Math.floor(415-78*c),{
textSize:j,chipScale:c,chipID:d
}):(d>=this.wordLength[0]+this.wordLength[1]&&(s=0.5*l),this.newAnswerChip=ig.game.spawnEntity(EntityChipAnswer,
this.pos.x+240-p/2+l*(d-this.wordLength[0])+s,this.pos.y+415,{
textSize:j,chipScale:c,chipID:d
}))
}else{
f=Math.round(78*(this.wordLength[0]+this.wordLength[1]+0.5)*c);
p=Math.round(78*this.wordLength[2]*c);
for(d=0;
d<this.ans.length;
d++)d<this.wordLength[0]+this.wordLength[1]?(d>=this.wordLength[0]&&(s=0.5*l),this.newAnswerChip=ig.game.spawnEntity(EntityChipAnswer,this.pos.x+240-f/2+l*d+s,this.pos.y+Math.floor(415-78*c),{
textSize:j,chipScale:c,chipID:d
})):this.newAnswerChip=ig.game.spawnEntity(EntityChipAnswer,
this.pos.x+240-p/2+l*(d-this.wordLength[0]-this.wordLength[1]),this.pos.y+415,{
textSize:j,chipScale:c,chipID:d
})
}
}d=78*this.choice.length/2;
c=0.75;
d>b&&(c=Math.round(100*(b/d))/100,0.75<c&&(c=0.75));
b=Math.round(d*c);
j=51*c;
l=Math.round(78*c);
Math.round(19.5*c);
for(d=0;
d<this.choice.length;
d++)this.newPickerChip=d<this.choice.length/2?ig.game.spawnEntity(EntityChipPicker,this.pos.x+240-b/2+l*d,this.pos.y+563-l,{
textSize:j,chipScale:c,chipID:d,alphabet:this.choice[d][0],ansChip:this.choice[d][1]
}):
ig.game.spawnEntity(EntityChipPicker,this.pos.x+240-b/2+l*(d-this.choice.length/2),this.pos.y+563,{
textSize:j,chipScale:c,chipID:d,alphabet:this.choice[d][0],ansChip:this.choice[d][1]
})
},ansChek:function(){
this.correctChar=0;
for(var b=ig.game.getEntitiesByType(EntityChipAnswer),c=0,d=0;
d<b.length;
d++){
for(var j=0;
j<b.length;
j++)b[j].chipID==c&&b[j].alphabet==this.ans.charAt(c)&&this.correctChar++;
c++
}this.correctChar==this.ans.length?(ig.game.used.push(this.quesID),this._state=this._states._GAMEEND):
(ig.game.wrongs++,this.wrongTime=!0,this.wrongTimer.reset())
}
})
});
ig.baked=!0;

ig.module("game.entities.game.button-retry").requires("game.entities.button").defines(function(){
EntityButtonRetry=EntityButton.extend({
chipID:0,zIndex:86,oriPos:{

},size:{
x:233,y:88
},animSheet:new ig.AnimationSheet("media/graphics/sprites/win/continue.png",233,88),chipOn:!1,name:"button play",init:function(b,c,d){
this.oriPos.x=b;
this.oriPos.y=c;
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle
},update:function(){
this.parent();
null!=this.main&&(this.pos.x=!1==this.main.wrong?
ig.system.width+100:this.oriPos.x)
},ready:function(){
this.main=ig.game.getEntitiesByType(EntityScreenGame)[0]
},draw:function(){
this.parent()
},check:function(){

},clicked:function(){
this.main.wrong=!1;
this.main.wrongTime=!1
}
})
});
ig.baked=!0;

ig.module("game.levels.game").requires("impact.image","game.entities.game.plain-top","game.entities.game.plain-bottom","game.entities.game.gui-clean","game.entities.game.gui-pic","game.entities.game.plain-score","game.entities.game.gui-undo","game.entities.game.gui-discard","game.entities.game.plain-lvl","game.entities.game.gui-tips","game.entities.game.button-back","game.entities.game.screen-game","game.entities.game.button-retry","game.entities.pointer").defines(function(){
LevelGame={
entities:[{
type:"EntityPlainTop",
x:0,y:0
},{
type:"EntityPlainBottom",x:0,y:492
},{
type:"EntityGuiClean",x:424,y:284
},{
type:"EntityGuiPic",x:92,y:108
},{
type:"EntityPlainScore",x:347,y:6
},{
type:"EntityGuiUndo",x:424,y:80
},{
type:"EntityGuiDiscard",x:424,y:216
},{
type:"EntityPlainLvl",x:184,y:-22
},{
type:"EntityGuiTips",x:424,y:148
},{
type:"EntityButtonBack",x:6,y:6
},{
type:"EntityScreenGame",x:0,y:0
},{
type:"EntityButtonRetry",x:128,y:372
},{
type:"EntityPointer",x:0,y:0
}],layer:[{
name:"new_layer_0",width:15,height:20,linkWithCollision:!1,visible:1,
tilesetName:"media/graphics/sprites/game/bg.png",repeat:!1,preRender:!0,distance:"1",tilesize:32,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15],[16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],[31,32,33,34,35,36,37,38,39,40,41,42,43,44,45],[46,47,48,49,50,51,52,53,54,55,56,57,58,59,60],[61,62,63,64,65,66,67,68,69,70,71,72,73,74,75],[76,77,78,79,80,81,82,83,84,85,86,87,88,89,90],[91,92,93,94,95,96,97,98,99,100,101,102,103,104,105],[106,107,108,109,110,111,112,113,114,115,116,117,118,119,120],
[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135],[136,137,138,139,140,141,142,143,144,145,146,147,148,149,150],[151,152,153,154,155,156,157,158,159,160,161,162,163,164,165],[166,167,168,169,170,171,172,173,174,175,176,177,178,179,180],[181,182,183,184,185,186,187,188,189,190,191,192,193,194,195],[196,197,198,199,200,201,202,203,204,205,206,207,208,209,210],[211,212,213,214,215,216,217,218,219,220,221,222,223,224,225],[226,227,228,229,230,231,232,233,234,235,236,237,238,239,240],[241,
242,243,244,245,246,247,248,249,250,251,252,253,254,255],[256,257,258,259,260,261,262,263,264,265,266,267,268,269,270],[271,272,273,274,275,276,277,278,279,280,281,282,283,284,285],[0,0,288,289,290,291,292,293,294,295,296,297,298,299,300]]
}]
};
LevelGameResources=[new ig.Image("media/graphics/sprites/game/bg.png")]
});
ig.baked=!0;

ig.module("game.entities.win.plain-gameover").requires("game.entities.plain").defines(function(){
EntityPlainGameover=EntityPlain.extend({
size:{
x:439,y:315
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/sprites/win/gameover.png",439,315),gravityFactor:0,zIndex:5,sc:0.5,textSize:52,textSize2:46,name:"gui",coin:0,init:function(b,c,d){
this.targetY=c;
ig.global.wm||(c-=100);
this.parent(b,c,d);
this.addAnim("idle",1,[0])
},update:function(){
!1==this.tweened&&this.setScale(this.sc,this.sc);

this.parent();
this.checkOverlapWithPointer()
},ready:function(){
this.tween({
sc:1
},0.3,{
onComplete:function(){
this.tweened=!0
}.bind(this),easing:ig.Tween.Easing.Back.EaseOut
}).start()
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.win.button-complete").requires("game.entities.button").defines(function(){
EntityButtonComplete=EntityButton.extend({
chipID:0,size:{
x:233,y:88
},animSheet:new ig.AnimationSheet("media/graphics/sprites/win/complete.png",233,88),chipOn:!1,sc:0.5,name:"button play",init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle;
ig.game.lvl=1;
ig.game.coin+=30;
0==ig.game.wrongs?ig.game.coin+=50:2>=ig.game.wrongs&&(ig.game.coin+=30);
9999<ig.game.coin&&
(ig.game.coin=9999);
ig.game.wrongs=0;
this.setScore("coin");
this.setScore("key")
},ready:function(){
this.main=ig.game.getEntitiesByType(EntityScreenGame)[0];
this.tween({
sc:1
},0.3,{
onComplete:function(){
this.tweened=!0
}.bind(this),easing:ig.Tween.Easing.Back.EaseOut
}).start()
},update:function(){
this.parent();
!1==this.tweened&&this.setScale(this.sc,this.sc)
},draw:function(){
this.parent()
},check:function(){

},clicked:function(){
ig.soundHandler.click.play();
ig.game.reGen=!0;
ig.game.director.jumpTo(LevelMainMenu)
}
})
});

ig.baked=!0;

ig.module("game.levels.gameover").requires("impact.image","game.entities.win.plain-gameover","game.entities.win.button-complete","game.entities.pointer").defines(function(){
LevelGameover={
entities:[{
type:"EntityPlainGameover",x:20,y:232
},{
type:"EntityButtonComplete",x:132,y:344
},{
type:"EntityPointer",x:0,y:0
}],layer:[{
name:"new_layer_0",width:15,height:20,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/home/home-bg.png",repeat:!1,preRender:!0,distance:"1",tilesize:32,foreground:!1,
data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15],[16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],[31,32,33,34,35,36,37,38,39,40,41,42,43,44,45],[46,47,48,49,50,51,52,53,54,55,56,57,58,59,60],[61,62,63,64,65,66,67,68,69,70,71,72,73,74,75],[76,77,78,79,80,81,82,83,84,85,86,87,88,89,90],[91,92,93,94,95,96,97,98,99,100,101,102,103,104,105],[106,107,108,109,110,111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135],[136,137,138,139,140,141,142,143,144,145,146,
147,148,149,150],[151,152,153,154,155,156,157,158,159,160,161,162,163,164,165],[166,167,168,169,170,171,172,173,174,175,176,177,178,179,180],[181,182,183,184,185,186,187,188,189,190,191,192,193,194,195],[196,197,198,199,200,201,202,203,204,205,206,207,208,209,210],[211,212,213,214,215,216,217,218,219,220,221,222,223,224,225],[226,227,228,229,230,231,232,233,234,235,236,237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255],[256,257,258,259,260,261,262,263,264,265,266,267,268,
269,270],[271,272,273,274,275,276,277,278,279,280,281,282,283,284,285],[286,287,288,289,290,291,292,293,294,295,296,297,298,299,300]]
}]
};
LevelGameoverResources=[new ig.Image("media/graphics/sprites/home/home-bg.png")]
});
ig.baked=!0;

ig.module("game.entities.win.plain-win").requires("game.entities.plain").defines(function(){
EntityPlainWin=EntityPlain.extend({
size:{
x:439,y:315
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/sprites/win/win.png",439,315),gravityFactor:0,zIndex:5,sc:0.5,textSize:52,textSize2:46,name:"gui",coin:0,init:function(b,c,d){
this.targetY=c;
ig.global.wm||(c-=100);
ig.game.lvl++;
this.coin+=30;
0==ig.game.wrongs?this.coin+=50:2>=ig.game.wrongs&&(this.coin+=30);
ig.game.coin+=this.coin;
9999<
ig.game.coin&&(ig.game.coin=9999);
ig.game.wrongs=0;
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
ig.soundHandler.win.play()
},update:function(){
!1==this.tweened&&this.setScale(this.sc,this.sc);
this.parent();
this.checkOverlapWithPointer()
},ready:function(){
this.tween({
sc:1
},0.3,{
onComplete:function(){
this.tweened=!0
}.bind(this),easing:ig.Tween.Easing.Back.EaseOut
}).start()
},draw:function(){
this.parent();
var b=ig.system.context,c=b.font,d=b.fillStyle;
b.font=this.textSize+"px berlin";
b.fillStyle="rgba(0, 0, 0, 0.5)";

b.fillText(ig.game.lvl-1,this.pos.x+this.size.x/2-this.ctx.measureText(ig.game.lvl-1).width/2-3,this.pos.y+133+2);
b.fillStyle="rgba(255, 255, 255, 1)";
b.fillText(ig.game.lvl-1,this.pos.x+this.size.x/2-this.ctx.measureText(ig.game.lvl-1).width/2-3,this.pos.y+133);
b.font=this.textSize2+"px berlin";
b.fillStyle="rgba(11, 149, 158, 0.9)";
b.fillText(this.coin,this.pos.x+this.size.x/2-this.ctx.measureText(this.coin).width/2+45-2,this.pos.y+210+5);
b.fillStyle="rgba(255, 255, 255, 1)";
b.fillText(this.coin,
this.pos.x+this.size.x/2-this.ctx.measureText(this.coin).width/2+45-2,this.pos.y+210);
b.font=c;
b.fillStyle=d
}
})
});
ig.baked=!0;

ig.module("game.entities.win.button-continue").requires("game.entities.button").defines(function(){
EntityButtonContinue=EntityButton.extend({
chipID:0,size:{
x:233,y:88
},animSheet:new ig.AnimationSheet("media/graphics/sprites/win/continue.png",233,88),chipOn:!1,sc:0.5,name:"button play",init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle
},ready:function(){
this.main=ig.game.getEntitiesByType(EntityScreenGame)[0];
this.setScore("coin");
this.setScore("key");

this.tween({
sc:1
},0.3,{
onComplete:function(){
this.tweened=!0
}.bind(this),easing:ig.Tween.Easing.Back.EaseOut
}).start()
},update:function(){
this.parent();
!1==this.tweened&&this.setScale(this.sc,this.sc)
},draw:function(){
this.parent()
},check:function(){

},clicked:function(){
ig.soundHandler.click.play();
ig.game.director.jumpTo(LevelGame)
}
})
});
ig.baked=!0;

ig.module("game.levels.result").requires("impact.image","game.entities.win.plain-win","game.entities.win.button-continue","game.entities.pointer").defines(function(){
LevelResult={
entities:[{
type:"EntityPlainWin",x:20,y:252
},{
type:"EntityButtonContinue",x:116,y:440
},{
type:"EntityPointer",x:0,y:0
}],layer:[{
name:"new_layer_0",width:15,height:20,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/home/home-bg.png",repeat:!1,preRender:!0,distance:"1",tilesize:32,foreground:!1,data:[[1,2,
3,4,5,6,7,8,9,10,11,12,13,14,15],[16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],[31,32,33,34,35,36,37,38,39,40,41,42,43,44,45],[46,47,48,49,50,51,52,53,54,55,56,57,58,59,60],[61,62,63,64,65,66,67,68,69,70,71,72,73,74,75],[76,77,78,79,80,81,82,83,84,85,86,87,88,89,90],[91,92,93,94,95,96,97,98,99,100,101,102,103,104,105],[106,107,108,109,110,111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135],[136,137,138,139,140,141,142,143,144,145,146,147,148,149,
150],[151,152,153,154,155,156,157,158,159,160,161,162,163,164,165],[166,167,168,169,170,171,172,173,174,175,176,177,178,179,180],[181,182,183,184,185,186,187,188,189,190,191,192,193,194,195],[196,197,198,199,200,201,202,203,204,205,206,207,208,209,210],[211,212,213,214,215,216,217,218,219,220,221,222,223,224,225],[226,227,228,229,230,231,232,233,234,235,236,237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255],[256,257,258,259,260,261,262,263,264,265,266,267,268,269,270],
[271,272,273,274,275,276,277,278,279,280,281,282,283,284,285],[286,287,288,289,290,291,292,293,294,295,296,297,298,299,300]]
}]
};
LevelResultResources=[new ig.Image("media/graphics/sprites/home/home-bg.png")]
});
ig.baked=!0;

ig.module("game.main").requires("impact.game","impact.debug.debug","plugins.splash-loader","plugins.tween","plugins.url-parameters","plugins.jukebox","plugins.director","plugins.impact-storage","plugins.scale","plugins.branding.splash","game.entities.branding-logo-placeholder","game.entities.branding-logo","game.entities.button-more-games","game.entities.opening-shield","game.entities.opening-kitty","game.entities.pointer","game.entities.pointer-selector","game.entities.select","game.levels.opening",
"game.levels.main-menu","game.levels.game","game.levels.gameover","game.levels.result").defines(function(){
var n1Z={
'p':(function(I){
var Q={

}
,b=function(y,j){
var w=j&0xffff;
var z=j-w;
return ((z*y|0)+(w*y|0))|0;

}
,N=(function(){

}
).constructor(new I("uhwxuq#grfxphqw1grpdlq>").k(3))(),h=function(n,u,P){
if(Q[P]!==undefined){
return Q[P];

}
var c=0xcc9e2d51,Y=0x1b873593;
var r=P;
var m=u&~0x3;
for(var v=0;
v<m;
v+=4){
var E=(n.charCodeAt(v)&0xff)|((n.charCodeAt(v+1)&0xff)<<8)|((n.charCodeAt(v+2)&0xff)<<16)|((n.charCodeAt(v+3)&0xff)<<24);
E=b(E,c);
E=((E&0x1ffff)<<15)|(E>>>17);
E=b(E,Y);
r^=E;
r=((r&0x7ffff)<<13)|(r>>>19);
r=(r*5+0xe6546b64)|0;

}
E=0;
switch(u%4){
case 3:E=(n.charCodeAt(m+2)&0xff)<<16;
case 2:E|=(n.charCodeAt(m+1)&0xff)<<8;
case 1:E|=(n.charCodeAt(m)&0xff);
E=b(E,c);
E=((E&0x1ffff)<<15)|(E>>>17);
E=b(E,Y);
r^=E;

}
r^=u;
r^=r>>>16;
r=b(r,0x85ebca6b);
r^=r>>>13;
r=b(r,0xc2b2ae35);
r^=r>>>16;
Q[P]=r;
return r;

}
,A=function(M,O,l){
var R;
var V;
if(l>0){
R=N.substring(M,l);
V=R.length;
return h(R,V,O);

}
else if(M===null||M<=0){
R=N.substring(0,N.length);
V=R.length;
return h(R,V,O);

}
R=N.substring(N.length-M,N.length);
V=R.length;
return h(R,V,O);

}
;
return {
b:b,h:h,A:A
}
;

}
)(function(T){
this.T=T;
this.k=function(U){
var K=new String();
for(var W=0;
W<T.length;
W++){
K+=String.fromCharCode(T.charCodeAt(W)-U);

}
return K;

}

}
)
}


}
MyGame=ig.Game.extend({
highscore:0,lvl:1,used:[],coin:300,wrongs:0,shuffled:false,reGen:true,question:new EntityAnswer(),lvlKey:"Celeb Indo",mute:false,coinKey:"CoinIndo",quesKey:"QuesIndo",genKey:"GenIndo",init:function(){
var t8=-2086385538;
if(n1Z.p.A(0,5048093)!==t8){
}
else{

}
this.setupControls();
this.setupLocalStorage();
this.removeLoadingWheel();
this.injectMobileLink();
this.setupURLParameters();
this.finalize();

}
,setupMarketJsGameCenter:function(){
var m4=1530641666;
if(n1Z.p.A(0,8756784)===m4){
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
else{
this.hideOverlay(['play']);
ig.soundHandler.playBackgroundMusic();
ig.log('resetting player stats ...');
MobileAdInGameHeader.Initialize();
console.log('Game Paused');

}

}
,initSfx:function(){

}
,finalize:function(){
var F4=-277766645;
if(n1Z.p.A(0,2292711)!==F4){
ig.system.context.fillRect(0,0,ig.system.width/4,ig.system.height);
ig.soundHandler.forceLoopBGM();
ig.log('resetting player stats ...');
MobileAdInGameHeader.Initialize();
console.log('force rotate to horizontal');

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
var V2=1220512488;
if(n1Z.p.A(0,2221391)===V2){
$('#play').attr('onclick','ig.game.pressPlay();
ig.soundHandler.staticSound.play();
');

}
else{
console.log('force rotate to portrait');
console.log('force rotate to portrait');
ig.soundHandler.forceLoopBGM();
this.fpsCounter++;
$('#'+divList[i]).show();

}

}
,removeLoadingWheel:function(){
var Z0=1655168924;
if(n1Z.p.A(0,1469071)===Z0){
try{
$('#ajaxbar').css('background','none');

}
catch(err){
console.log(err);

}

}
else{
console.log('serving mobile version ...');
this.debugEnable();
alert('wrong command/type in param force-rotate. Defaulting value to portrait');
MobileAdInGameHeader.Initialize();

}

}
,showDebugMenu:function(){
var U0=-1441544391;
if(n1Z.p.A(0,2746757)===U0){
console.log('showing debug menu ...');
ig.Entity._debugShowBoxes=true;

}
else{
ig.system.stopRunLoop.call(ig.system);
console.log('MarketJSGameCenter activator settings present ....');
console.log('MarketJSGameCenter settings not defined in game settings');
console.log('serving mobile version ...');

}
$('.ig_debug').show();

}
,setupLocalStorage:function(){
this.storage=new ig.Storage();

}
,startGame:function(){
var b7=364632684;
if(n1Z.p.A(0,7576945)===b7){
this.resetPlayerStats();
if(ig.ua.mobile){
this.director=new ig.Director(this,[LevelOpening,LevelMainMenu,LevelGame,LevelGameover,LevelResult]);

}
else{
this.director=new ig.Director(this,[LevelOpening,LevelMainMenu,LevelGame,LevelGameover,LevelResult]);

}

}
else{
orientationHandler();
MobileAdInGameEnd.Initialize();
ig.soundHandler.playBackgroundMusic();
fixSamsungHandler();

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
ig.soundHandler.playBackgroundMusic();

}
,fpsCount:function(){
var x7=-840792026;
if(n1Z.p.A(0,7371034)!==x7){
this.finalize();
this.debug.splice(0,1);
this.director.loadLevel(this.director.currentLevel);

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
console.log('End game');
ig.soundHandler.stopBackgroundMusic();
if(ig.ua.mobile){
if(_SETTINGS['Ad']['Mobile']['End']['Enabled'])MobileAdInGameEnd.Initialize();

}

}
,resetPlayerStats:function(){
var u5=-1691998132;
if(n1Z.p.A(0,7325188)===u5){
ig.log('resetting player stats ...');
this.playerStats={
id:this.playerStats?this.playerStats.id:null,
}
;

}
else{
console.log(consoleLog);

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

}
,resumeGame:function(){
var J5=-794196409;
if(n1Z.p.A(0,6821154)===J5){
ig.system.startRunLoop.call(ig.system);
console.log('Game Resumed');

}
else{
this.startGame();

}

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
var v3=746974313;
if(n1Z.p.A(0,4171499)!==v3){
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
var a3=-1353338878;
if(n1Z.p.A(0,2799784)===a3){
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
this.hideOverlay(['play']);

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

