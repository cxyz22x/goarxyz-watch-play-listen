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
SelectPlayer:"Select Player",Win:"You win!",Lose:"You lose!",Score:"Score",Time:"Time",ADAM:"ADAM",ADELE:"ADELE",SIA:"SIA",ALEX:"ALEX",
BIEBER:"BIEBER",AMY:"AMY",ANDRA:"ANDRA",PALL:"PALL",AVRIL:"AVRIL",BEN:"BEN",ARIANA:"ARIANA",BONNIE:"BONNIE",BRAD:"BRAD",GARRIX:"GARRIX",GAGA:"GAGA",CALVIN:"CALVIN",CARA:"CARA",TATUM:"TATUM",TORY:"TORY",CHRIS:"CHRIS",DANIEL:"DANIEL",DAVE:"DAVE",DRAKE:"DRAKE",DWAYNE:"DWAYNE",ED:"ED",ELLEN:"ELLEN",ELLIE:"ELLIE",EMINEM:"EMINEM",EMMA:"EMMA",EVAN:"EVAN",EVANS:"EVANS",MACHT:"MACHT",GAL:"GAL",GNASH:"GNASH",HANKS:"HANKS",HARRY:"HARRY",HENRY:"HENRY",HUGH:"HUGH",IAN:"IAN",IDRIS:"IDRIS",ISLA:"ISLA",JACKIE:"JACKIE",
JAI:"JAI",JAMES:"JAMES",DAYA:"DAYA",JEREMY:"JEREMY",JESSE:"JESSE",JIM:"JIM",JOEL:"JOEL",JOHNNY:"JOHNNY",JOSH:"JOSH",JULIA:"JULIA",JUSTIN:"JUSTIN",KANYE:"KANYE",KATE:"KATE",KATY:"KATY",KEANU:"KEANU",KELLY:"KELLY",JENNER:"JENNER",LAMAR:"LAMAR",KEVIN:"KEVIN",KIM:"KIM",DAYA:"DAYA",JOLIE:"JOLIE",LEVINE:"LEVINE",LIAM:"LIAM",LUCAS:"LUCAS",USHER:"USHER",MARK:"MARK",MEGAN:"MEGAN",MEGHAN:"MEGHAN",MILEY:"MILEY",KELSEA:"KELSEA",MUSE:"MUSE",KENT:"KENT",ZAYN:"ZAYN",OPRAH:"OPRAH",OSCAR:"OSCAR",WILSON:"WILSON",AMANDA:"AMANDA",
PAUL:"PAUL",PUTH:"PUTH",PINK:"PINK",ROBERT:"ROBERT",SAMUEL:"SAMUEL",SANDRA:"SANDRA",OLSEN:"OLSEN",SCOTT:"SCOTT",SEAN:"SEAN",SELENA:"SELENA",SHAWN:"SHAWN",SOPHIE:"SOPHIE",STONE:"STONE",TAYLOR:"TAYLOR",TIESTO:"TIESTO",TOM:"TOM",TYE:"TYE",VIN:"VIN",VINCE:"VINCE",WILL:"WILL",WOODY:"WOODY",completed:"You have completed all levels!","scratch-o-meter":"Scratch-o-Meter",congrats:"Congratulations!","reveal-picture":"Reveal picture","reveal-letter":"Reveal letter","remove-letter":"Remove letter","start-game":"Start Game",
"continue":"Continue",quit1:"Are you sure you",quit2:"want to quit?",confirm:"Confirm","more-games":"More Games"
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
c+b.MobileAdInGamePreroll2,b=d+b.MobileAdInGamePreroll3,g=Math.floor(100*Math.random());
console.log("seed: ",g);
g<=c?this.selectedOverlayName="MobileAdInGamePreroll":g<=d?this.selectedOverlayName="MobileAdInGamePreroll2":g<=b&&(this.selectedOverlayName="MobileAdInGamePreroll3");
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
var b=_SETTINGS.Ad.Mobile.Header.Rotation.Weight,c=b.MobileAdInGameHeader,d=c+b.MobileAdInGameHeader2,b=d+b.MobileAdInGameHeader3,g=Math.floor(100*Math.random());
console.log("seed: ",g);
g<=c?this.selectedOverlayName="MobileAdInGameHeader":g<=d?this.selectedOverlayName="MobileAdInGameHeader2":
g<=b&&(this.selectedOverlayName="MobileAdInGameHeader3");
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
var b=_SETTINGS.Ad.Mobile.Footer.Rotation.Weight,c=b.MobileAdInGameFooter,d=c+b.MobileAdInGameFooter2,b=d+b.MobileAdInGameFooter3,g=Math.floor(100*Math.random());
console.log("seed: ",g);
g<=c?this.selectedOverlayName="MobileAdInGameFooter":g<=d?this.selectedOverlayName="MobileAdInGameFooter2":
g<=b&&(this.selectedOverlayName="MobileAdInGameFooter3");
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
g=Math.floor(100*Math.random());
console.log("seed: ",g);
g<=c?this.selectedOverlayName="MobileAdInGameEnd":g<=d?this.selectedOverlayName="MobileAdInGameEnd2":g<=b&&(this.selectedOverlayName="MobileAdInGameEnd3");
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
function d(l,b,f){
if(f===c&&1===l.nodeType)if(f="data-"+b.replace(tc,"-$1").toLowerCase(),f=l.getAttribute(f),"string"==typeof f){
try{
f="true"===f?!0:"false"===f?!1:"null"===f?null:+f+""===f?+f:uc.test(f)?e.parseJSON(f):f
}catch(B){

}e.data(l,b,f)
}else f=c;
return f
}function g(l){
for(var b in l)if(!("data"===b&&e.isEmptyObject(l[b]))&&"toJSON"!==b)return!1;
return!0
}function m(){
return!1
}function q(){
return!0
}function y(l){
return!l||!l.parentNode||11===l.parentNode.nodeType
}function t(l,
b){
do l=l[b];
while(l&&1!==l.nodeType);
return l
}function x(l,b,f){
b=b||0;
if(e.isFunction(b))return e.grep(l,function(l,e){
return!!b.call(l,e,l)===f
});
if(b.nodeType)return e.grep(l,function(l){
return l===b===f
});
if("string"==typeof b){
var c=e.grep(l,function(l){
return 1===l.nodeType
});
if(vc.test(b))return e.filter(b,c,!f);
b=e.filter(b,c)
}return e.grep(l,function(l){
return 0<=e.inArray(l,b)===f
})
}function s(l){
var b=xb.split("|");
l=l.createDocumentFragment();
if(l.createElement)for(;
b.length;
)l.createElement(b.pop());

return l
}function A(l,b){
if(1===b.nodeType&&e.hasData(l)){
var f,c,z;
c=e._data(l);
var d=e._data(b,c),r=c.events;
if(r)for(f in delete d.handle,d.events={

},r){
c=0;
for(z=r[f].length;
c<z;
c++)e.event.add(b,f,r[f][c])
}d.data&&(d.data=e.extend({

},d.data))
}
}function n(l,b){
var f;
1===b.nodeType&&(b.clearAttributes&&b.clearAttributes(),b.mergeAttributes&&b.mergeAttributes(l),f=b.nodeName.toLowerCase(),"object"===f?(b.parentNode&&(b.outerHTML=l.outerHTML),e.support.html5Clone&&l.innerHTML&&!e.trim(b.innerHTML)&&
(b.innerHTML=l.innerHTML)):"input"===f&&yb.test(l.type)?(b.defaultChecked=b.checked=l.checked,b.value!==l.value&&(b.value=l.value)):"option"===f?b.selected=l.defaultSelected:"input"===f||"textarea"===f?b.defaultValue=l.defaultValue:"script"===f&&b.text!==l.text&&(b.text=l.text),b.removeAttribute(e.expando))
}function p(l){
return"undefined"!=typeof l.getElementsByTagName?l.getElementsByTagName("*"):"undefined"!=typeof l.querySelectorAll?l.querySelectorAll("*"):[]
}function u(l){
yb.test(l.type)&&(l.defaultChecked=
l.checked)
}function E(l,b){
if(b in l)return b;
for(var f=b.charAt(0).toUpperCase()+b.slice(1),e=b,c=zb.length;
c--;
)if(b=zb[c]+f,b in l)return b;
return e
}function N(l,b){
return l=b||l,"none"===e.css(l,"display")||!e.contains(l.ownerDocument,l)
}function M(l,b){
for(var f,c,z=[],d=0,r=l.length;
d<r;
d++)f=l[d],f.style&&(z[d]=e._data(f,"olddisplay"),b?(!z[d]&&"none"===f.style.display&&(f.style.display=""),""===f.style.display&&N(f)&&(z[d]=e._data(f,"olddisplay",K(f.nodeName)))):(c=R(f,"display"),!z[d]&&"none"!==
c&&e._data(f,"olddisplay",c)));
for(d=0;
d<r;
d++)if(f=l[d],f.style&&(!b||"none"===f.style.display||""===f.style.display))f.style.display=b?z[d]||"":"none";
return l
}function F(l,b,f){
return(l=wc.exec(b))?Math.max(0,l[1]-(f||0))+(l[2]||"px"):b
}function Ya(l,b,f,c){
b=f===(c?"border":"content")?4:"width"===b?1:0;
for(var z=0;
4>b;
b+=2)"margin"===f&&(z+=e.css(l,f+fa[b],!0)),c?("content"===f&&(z-=parseFloat(R(l,"padding"+fa[b]))||0),"margin"!==f&&(z-=parseFloat(R(l,"border"+fa[b]+"Width"))||0)):(z+=parseFloat(R(l,
"padding"+fa[b]))||0,"padding"!==f&&(z+=parseFloat(R(l,"border"+fa[b]+"Width"))||0));
return z
}function L(l,b,f){
var c="width"===b?l.offsetWidth:l.offsetHeight,z=!0,d=e.support.boxSizing&&"border-box"===e.css(l,"boxSizing");
if(0>=c||null==c){
c=R(l,b);
if(0>c||null==c)c=l.style[b];
if(za.test(c))return c;
z=d&&(e.support.boxSizingReliable||c===l.style[b]);
c=parseFloat(c)||0
}return c+Ya(l,b,f||(d?"border":"content"),z)+"px"
}function K(l){
if(Za[l])return Za[l];
var b=e("<"+l+">").appendTo(C.body),f=b.css("display");

b.remove();
if("none"===f||""===f){
ma=C.body.appendChild(ma||e.extend(C.createElement("iframe"),{
frameBorder:0,width:0,height:0
}));
if(!na||!ma.createElement)na=(ma.contentWindow||ma.contentDocument).document,na.write("<!doctype html><html><body>"),na.close();
b=na.body.appendChild(na.createElement(l));
f=R(b,"display");
C.body.removeChild(ma)
}return Za[l]=f,f
}function Q(l,b,f,c){
var z;
if(e.isArray(b))e.each(b,function(b,v){
f||xc.test(l)?c(l,v):Q(l+"["+("object"==typeof v?b:"")+"]",v,f,c)
});
else if(!f&&
"object"===e.type(b))for(z in b)Q(l+"["+z+"]",b[z],f,c);
else c(l,b)
}function Aa(l){
return function(b,f){
"string"!=typeof b&&(f=b,b="*");
var c,z,d=b.toLowerCase().split(ga),r=0,n=d.length;
if(e.isFunction(f))for(;
r<n;
r++)c=d[r],(z=/^\+/.test(c))&&(c=c.substr(1)||"*"),c=l[c]=l[c]||[],c[z?"unshift":"push"](f)
}
}function oa(l,b,f,e,z,d){
z=z||b.dataTypes[0];
d=d||{

};
d[z]=!0;
var r;
z=l[z];
for(var n=0,g=z?z.length:0,p=l===$a;
n<g&&(p||!r);
n++)r=z[n](b,f,e),"string"==typeof r&&(!p||d[r]?r=c:(b.dataTypes.unshift(r),
r=oa(l,b,f,e,r,d)));
return(p||!r)&&!d["*"]&&(r=oa(l,b,f,e,"*",d)),r
}function ta(l,b){
var f,B,z=e.ajaxSettings.flatOptions||{

};
for(f in b)b[f]!==c&&((z[f]?l:B||(B={

}))[f]=b[f]);
B&&e.extend(!0,l,B)
}function Ab(){
try{
return new b.XMLHttpRequest
}catch(l){

}
}function Bb(){
return setTimeout(function(){
Ba=c
},0),Ba=e.now()
}function Cb(l,b,f){
var c,z=0,d=Ca.length,r=e.Deferred().always(function(){
delete n.elem
}),n=function(){
for(var b=Ba||Bb(),b=Math.max(0,g.startTime+g.duration-b),v=1-(b/g.duration||0),f=
0,c=g.tweens.length;
f<c;
f++)g.tweens[f].run(v);
return r.notifyWith(l,[g,v,b]),1>v&&c?b:(r.resolveWith(l,[g]),!1)
},g=r.promise({
elem:l,props:e.extend({

},b),opts:e.extend(!0,{
specialEasing:{

}
},f),originalProperties:b,originalOptions:f,startTime:Ba||Bb(),duration:f.duration,tweens:[],createTween:function(b,v){
var f=e.Tween(l,g.opts,b,v,g.opts.specialEasing[b]||g.opts.easing);
return g.tweens.push(f),f
},stop:function(b){
for(var v=0,f=b?g.tweens.length:0;
v<f;
v++)g.tweens[v].run(1);
return b?r.resolveWith(l,
[g,b]):r.rejectWith(l,[g,b]),this
}
});
b=g.props;
f=g.opts.specialEasing;
var p,m,u,t;
for(c in b)if(p=e.camelCase(c),m=f[p],u=b[c],e.isArray(u)&&(m=u[1],u=b[c]=u[0]),c!==p&&(b[p]=u,delete b[c]),(t=e.cssHooks[p])&&"expand"in t)for(c in u=t.expand(u),delete b[p],u)c in b||(b[c]=u[c],f[c]=m);
else f[p]=m;
for(;
z<d;
z++)if(c=Ca[z].call(g,l,b,g.opts))return c;
var q=g;
e.each(b,function(l,b){
for(var v=(ua[l]||[]).concat(ua["*"]),f=0,c=v.length;
f<c&&!v[f].call(q,l,b);
f++);

});
return e.isFunction(g.opts.start)&&g.opts.start.call(l,
g),e.fx.timer(e.extend(n,{
anim:g,queue:g.opts.queue,elem:l
})),g.progress(g.opts.progress).done(g.opts.done,g.opts.complete).fail(g.opts.fail).always(g.opts.always)
}function T(l,b,f,c,e){
return new T.prototype.init(l,b,f,c,e)
}function Da(l,b){
var f,c={
height:l
},e=0;
for(b=b?1:0;
4>e;
e+=2-b)f=fa[e],c["margin"+f]=c["padding"+f]=l;
return b&&(c.opacity=c.width=l),c
}function Db(l){
return e.isWindow(l)?l:9===l.nodeType?l.defaultView||l.parentWindow:!1
}var Eb,Ea,C=b.document,zc=b.location,Ac=b.navigator,Bc=
b.jQuery,Cc=b.$,Fb=Array.prototype.push,aa=Array.prototype.slice,Gb=Array.prototype.indexOf,Dc=Object.prototype.toString,ab=Object.prototype.hasOwnProperty,bb=String.prototype.trim,e=function(l,b){
return new e.fn.init(l,b,Eb)
},Fa=/[\-+]?(?:\d*\.|)\d+(?:[eE][\-+]?\d+|)/.source,Ec=/\S/,ga=/\s+/,Fc=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,Gc=/^(?:[^#<]*(<[\w\W]+>)[^>]*$|#([\w\-]*)$)/,Hb=/^<(\w+)\s*\/?>(?:<\/\1>|)$/,Hc=/^[\],:{

}\s]*$/,Ic=/(?:^|:|,)(?:\s*\[)+/g,Jc=/\\(?:["\\\/bfnrt]|u[\da-fA-F]{
4
})/g,Kc=/"[^"\\\r\n]*"|true|false|null|-?(?:\d\d*\.|)\d+(?:[eE][\-+]?\d+|)/g,
Lc=/^-ms-/,Mc=/-([\da-z])/gi,Nc=function(l,b){
return(b+"").toUpperCase()
},Ga=function(){
C.addEventListener?(C.removeEventListener("DOMContentLoaded",Ga,!1),e.ready()):"complete"===C.readyState&&(C.detachEvent("onreadystatechange",Ga),e.ready())
},Ib={

};
e.fn=e.prototype={
constructor:e,init:function(l,b,f){
var B,z;
if(!l)return this;
if(l.nodeType)return this.context=this[0]=l,this.length=1,this;
if("string"==typeof l){
"<"===l.charAt(0)&&">"===l.charAt(l.length-1)&&3<=l.length?B=[null,l,null]:B=Gc.exec(l);

if(B&&(B[1]||!b)){
if(B[1])return b=b instanceof e?b[0]:b,z=b&&b.nodeType?b.ownerDocument||b:C,l=e.parseHTML(B[1],z,!0),Hb.test(B[1])&&e.isPlainObject(b)&&this.attr.call(l,b,!0),e.merge(this,l);
if((b=C.getElementById(B[2]))&&b.parentNode){
if(b.id!==B[2])return f.find(l);
this.length=1;
this[0]=b
}return this.context=C,this.selector=l,this
}return!b||b.jquery?(b||f).find(l):this.constructor(b).find(l)
}return e.isFunction(l)?f.ready(l):(l.selector!==c&&(this.selector=l.selector,this.context=l.context),e.makeArray(l,
this))
},selector:"",jquery:"1.8.2",length:0,size:function(){
return this.length
},toArray:function(){
return aa.call(this)
},get:function(l){
return null==l?this.toArray():0>l?this[this.length+l]:this[l]
},pushStack:function(l,b,f){
l=e.merge(this.constructor(),l);
return l.prevObject=this,l.context=this.context,"find"===b?l.selector=this.selector+(this.selector?" ":"")+f:b&&(l.selector=this.selector+"."+b+"("+f+")"),l
},each:function(l,b){
return e.each(this,l,b)
},ready:function(l){
return e.ready.promise().done(l),
this
},eq:function(l){
return l=+l,-1===l?this.slice(l):this.slice(l,l+1)
},first:function(){
return this.eq(0)
},last:function(){
return this.eq(-1)
},slice:function(){
return this.pushStack(aa.apply(this,arguments),"slice",aa.call(arguments).join(","))
},map:function(l){
return this.pushStack(e.map(this,function(b,f){
return l.call(b,f,b)
}))
},end:function(){
return this.prevObject||this.constructor(null)
},push:Fb,sort:[].sort,splice:[].splice
};
e.fn.init.prototype=e.fn;
e.extend=e.fn.extend=function(){
var l,
b,f,B,z,d,r=arguments[0]||{

},n=1,g=arguments.length,p=!1;
"boolean"==typeof r&&(p=r,r=arguments[1]||{

},n=2);
"object"!=typeof r&&!e.isFunction(r)&&(r={

});
for(g===n&&(r=this,--n);
n<g;
n++)if(null!=(l=arguments[n]))for(b in l)f=r[b],B=l[b],r!==B&&(p&&B&&(e.isPlainObject(B)||(z=e.isArray(B)))?(z?(z=!1,d=f&&e.isArray(f)?f:[]):d=f&&e.isPlainObject(f)?f:{

},r[b]=e.extend(p,d,B)):B!==c&&(r[b]=B));
return r
};
e.extend({
noConflict:function(l){
return b.$===e&&(b.$=Cc),l&&b.jQuery===e&&(b.jQuery=Bc),e
},isReady:!1,
readyWait:1,holdReady:function(l){
l?e.readyWait++:e.ready(!0)
},ready:function(l){
if(!(!0===l?--e.readyWait:e.isReady)){
if(!C.body)return setTimeout(e.ready,1);
e.isReady=!0;
!0!==l&&0<--e.readyWait||(Ea.resolveWith(C,[e]),e.fn.trigger&&e(C).trigger("ready").off("ready"))
}
},isFunction:function(l){
return"function"===e.type(l)
},isArray:Array.isArray||function(l){
return"array"===e.type(l)
},isWindow:function(l){
return null!=l&&l==l.window
},isNumeric:function(l){
return!isNaN(parseFloat(l))&&isFinite(l)
},
type:function(l){
return null==l?String(l):Ib[Dc.call(l)]||"object"
},isPlainObject:function(l){
if(!l||"object"!==e.type(l)||l.nodeType||e.isWindow(l))return!1;
try{
if(l.constructor&&!ab.call(l,"constructor")&&!ab.call(l.constructor.prototype,"isPrototypeOf"))return!1
}catch(b){
return!1
}for(var f in l);
return f===c||ab.call(l,f)
},isEmptyObject:function(l){
for(var b in l)return!1;
return!0
},error:function(l){
throw Error(l);

},parseHTML:function(l,b,f){
var c;
return!l||"string"!=typeof l?null:("boolean"==
typeof b&&(f=b,b=0),b=b||C,(c=Hb.exec(l))?[b.createElement(c[1])]:(c=e.buildFragment([l],b,f?null:[]),e.merge([],(c.cacheable?e.clone(c.fragment):c.fragment).childNodes)))
},parseJSON:function(l){
if(!l||"string"!=typeof l)return null;
l=e.trim(l);
if(b.JSON&&b.JSON.parse)return b.JSON.parse(l);
if(Hc.test(l.replace(Jc,"@").replace(Kc,"]").replace(Ic,"")))return(new Function("return "+l))();
e.error("Invalid JSON: "+l)
},parseXML:function(l){
var v,f;
if(!l||"string"!=typeof l)return null;
try{
b.DOMParser?
(f=new DOMParser,v=f.parseFromString(l,"text/xml")):(v=new ActiveXObject("Microsoft.XMLDOM"),v.async="false",v.loadXML(l))
}catch(B){
v=c
}return(!v||!v.documentElement||v.getElementsByTagName("parsererror").length)&&e.error("Invalid XML: "+l),v
},noop:function(){

},globalEval:function(l){
l&&Ec.test(l)&&(b.execScript||function(l){
b.eval.call(b,l)
})(l)
},camelCase:function(l){
return l.replace(Lc,"ms-").replace(Mc,Nc)
},nodeName:function(l,b){
return l.nodeName&&l.nodeName.toLowerCase()===b.toLowerCase()
},
each:function(l,b,f){
var B,z=0,d=l.length,r=d===c||e.isFunction(l);
if(f)if(r)for(B in l){
if(!1===b.apply(l[B],f))break
}else for(;
z<d&&!1!==b.apply(l[z++],f);
);
else if(r)for(B in l){
if(!1===b.call(l[B],B,l[B]))break
}else for(;
z<d&&!1!==b.call(l[z],z,l[z++]);
);
return l
},trim:bb&&!bb.call("\ufeff\u00a0")?function(l){
return null==l?"":bb.call(l)
}:function(l){
return null==l?"":(l+"").replace(Fc,"")
},makeArray:function(l,b){
var f,c=b||[];
return null!=l&&(f=e.type(l),null==l.length||"string"===f||"function"===
f||"regexp"===f||e.isWindow(l)?Fb.call(c,l):e.merge(c,l)),c
},inArray:function(l,b,f){
var c;
if(b){
if(Gb)return Gb.call(b,l,f);
c=b.length;
for(f=f?0>f?Math.max(0,c+f):f:0;
f<c;
f++)if(f in b&&b[f]===l)return f
}return-1
},merge:function(l,b){
var f=b.length,e=l.length,z=0;
if("number"==typeof f)for(;
z<f;
z++)l[e++]=b[z];
else for(;
b[z]!==c;
)l[e++]=b[z++];
return l.length=e,l
},grep:function(l,b,f){
var c,e=[],d=0,r=l.length;
for(f=!!f;
d<r;
d++)c=!!b(l[d],d),f!==c&&e.push(l[d]);
return e
},map:function(l,b,f){
var B,
z,d=[],r=0,n=l.length;
if(l instanceof e||n!==c&&"number"==typeof n&&(0<n&&l[0]&&l[n-1]||0===n||e.isArray(l)))for(;
r<n;
r++)B=b(l[r],r,f),null!=B&&(d[d.length]=B);
else for(z in l)B=b(l[z],z,f),null!=B&&(d[d.length]=B);
return d.concat.apply([],d)
},guid:1,proxy:function(l,b){
var f,B,d;
return"string"==typeof b&&(f=l[b],b=l,l=f),e.isFunction(l)?(B=aa.call(arguments,2),d=function(){
return l.apply(b,B.concat(aa.call(arguments)))
},d.guid=l.guid=l.guid||e.guid++,d):c
},access:function(l,b,f,B,d,D,r){
var n,g=
null==f,p=0,m=l.length;
if(f&&"object"==typeof f){
for(p in f)e.access(l,b,p,f[p],1,D,B);
d=1
}else if(B!==c){
n=r===c&&e.isFunction(B);
g&&(n?(n=b,b=function(l,b,v){
return n.call(e(l),v)
}):(b.call(l,B),b=null));
if(b)for(;
p<m;
p++)b(l[p],f,n?B.call(l[p],p,b(l[p],f)):B,r);
d=1
}return d?l:g?b.call(l):m?b(l[0],f):D
},now:function(){
return(new Date).getTime()
}
});
e.ready.promise=function(l){
if(!Ea)if(Ea=e.Deferred(),"complete"===C.readyState)setTimeout(e.ready,1);
else if(C.addEventListener)C.addEventListener("DOMContentLoaded",
Ga,!1),b.addEventListener("load",e.ready,!1);
else{
C.attachEvent("onreadystatechange",Ga);
b.attachEvent("onload",e.ready);
var v=!1;
try{
v=null==b.frameElement&&C.documentElement
}catch(f){

}v&&v.doScroll&&function z(){
if(!e.isReady){
try{
v.doScroll("left")
}catch(l){
return setTimeout(z,50)
}e.ready()
}
}()
}return Ea.promise(l)
};
e.each("Boolean Number String Function Array Date RegExp Object".split(" "),function(l,b){
Ib["[object "+b+"]"]=b.toLowerCase()
});
Eb=e(C);
var Jb={

};
e.Callbacks=function(l){
var b;
if("string"==
typeof l){
if(!(b=Jb[l])){
b=l;
var f=Jb[b]={

};
b=(e.each(b.split(ga),function(l,b){
f[b]=!0
}),f)
}
}else b=e.extend({

},l);
l=b;
var B,d,D,r,n,g,p=[],m=!l.once&&[],u=function(b){
B=l.memory&&b;
d=!0;
g=r||0;
r=0;
n=p.length;
for(D=!0;
p&&g<n;
g++)if(!1===p[g].apply(b[0],b[1])&&l.stopOnFalse){
B=!1;
break
}D=!1;
p&&(m?m.length&&u(m.shift()):B?p=[]:t.disable())
},t={
add:function(){
if(p){
var b=p.length;
(function yc(b){
e.each(b,function(b,v){
var f=e.type(v);
"function"===f&&(!l.unique||!t.has(v))?p.push(v):v&&v.length&&"string"!==
f&&yc(v)
})
})(arguments);
D?n=p.length:B&&(r=b,u(B))
}return this
},remove:function(){
return p&&e.each(arguments,function(l,b){
for(var v;
-1<(v=e.inArray(b,p,v));
)p.splice(v,1),D&&(v<=n&&n--,v<=g&&g--)
}),this
},has:function(l){
return-1<e.inArray(l,p)
},empty:function(){
return p=[],this
},disable:function(){
return p=m=B=c,this
},disabled:function(){
return!p
},lock:function(){
return m=c,B||t.disable(),this
},locked:function(){
return!m
},fireWith:function(l,b){
return b=b||[],b=[l,b.slice?b.slice():b],p&&(!d||m)&&
(D?m.push(b):u(b)),this
},fire:function(){
return t.fireWith(this,arguments),this
},fired:function(){
return!!d
}
};
return t
};
e.extend({
Deferred:function(l){
var b=[["resolve","done",e.Callbacks("once memory"),"resolved"],["reject","fail",e.Callbacks("once memory"),"rejected"],["notify","progress",e.Callbacks("memory")]],f="pending",c={
state:function(){
return f
},always:function(){
return d.done(arguments).fail(arguments),this
},then:function(){
var l=arguments;
return e.Deferred(function(f){
e.each(b,function(b,
v){
var c=v[0],B=l[b];
d[v[1]](e.isFunction(B)?function(){
var l=B.apply(this,arguments);
l&&e.isFunction(l.promise)?l.promise().done(f.resolve).fail(f.reject).progress(f.notify):f[c+"With"](this===d?f:this,[l])
}:f[c])
});
l=null
}).promise()
},promise:function(l){
return null!=l?e.extend(l,c):c
}
},d={

};
return c.pipe=c.then,e.each(b,function(l,e){
var n=e[2],g=e[3];
c[e[1]]=n.add;
g&&n.add(function(){
f=g
},b[l^1][2].disable,b[2][2].lock);
d[e[0]]=n.fire;
d[e[0]+"With"]=n.fireWith
}),c.promise(d),l&&l.call(d,d),d
},
when:function(l){
var b=0,f=aa.call(arguments),c=f.length,d=1!==c||l&&e.isFunction(l.promise)?c:0,D=1===d?l:e.Deferred(),r=function(l,b,v){
return function(f){
b[l]=this;
v[l]=1<arguments.length?aa.call(arguments):f;
v===n?D.notifyWith(b,v):--d||D.resolveWith(b,v)
}
},n,g,p;
if(1<c){
n=Array(c);
g=Array(c);
for(p=Array(c);
b<c;
b++)f[b]&&e.isFunction(f[b].promise)?f[b].promise().done(r(b,p,f)).fail(D.reject).progress(r(b,g,n)):--d
}return d||D.resolveWith(p,f),D.promise()
}
});
var Oc=e,cb,P,Ha,ha,Ia,Ja,U,ia,Ka,db,
va,Kb,J=C.createElement("div");
J.setAttribute("className","t");
J.innerHTML="  <link/><table></table><a href='/a'>a</a><input type='checkbox'/>";
Ha=J.getElementsByTagName("*");
ha=J.getElementsByTagName("a")[0];
ha.style.cssText="top:1px;
float:left;
opacity:.5";
if(!Ha||!Ha.length)cb={

};
else{
Ia=C.createElement("select");
Ja=Ia.appendChild(C.createElement("option"));
U=J.getElementsByTagName("input")[0];
P={
leadingWhitespace:3===J.firstChild.nodeType,tbody:!J.getElementsByTagName("tbody").length,htmlSerialize:!!J.getElementsByTagName("link").length,
style:/top/.test(ha.getAttribute("style")),hrefNormalized:"/a"===ha.getAttribute("href"),opacity:/^0.5/.test(ha.style.opacity),cssFloat:!!ha.style.cssFloat,checkOn:"on"===U.value,optSelected:Ja.selected,getSetAttribute:"t"!==J.className,enctype:!!C.createElement("form").enctype,html5Clone:"<:nav></:nav>"!==C.createElement("nav").cloneNode(!0).outerHTML,boxModel:"CSS1Compat"===C.compatMode,submitBubbles:!0,changeBubbles:!0,focusinBubbles:!1,deleteExpando:!0,noCloneEvent:!0,inlineBlockNeedsLayout:!1,
shrinkWrapBlocks:!1,reliableMarginRight:!0,boxSizingReliable:!0,pixelPosition:!1
};
U.checked=!0;
P.noCloneChecked=U.cloneNode(!0).checked;
Ia.disabled=!0;
P.optDisabled=!Ja.disabled;
try{
delete J.test
}catch(Qd){
P.deleteExpando=!1
}!J.addEventListener&&J.attachEvent&&J.fireEvent&&(J.attachEvent("onclick",Kb=function(){
P.noCloneEvent=!1
}),J.cloneNode(!0).fireEvent("onclick"),J.detachEvent("onclick",Kb));
U=C.createElement("input");
U.value="t";
U.setAttribute("type","radio");
P.radioValue="t"===U.value;
U.setAttribute("checked",
"checked");
U.setAttribute("name","t");
J.appendChild(U);
ia=C.createDocumentFragment();
ia.appendChild(J.lastChild);
P.checkClone=ia.cloneNode(!0).cloneNode(!0).lastChild.checked;
P.appendChecked=U.checked;
ia.removeChild(U);
ia.appendChild(J);
if(J.attachEvent)for(db in{
submit:!0,change:!0,focusin:!0
})Ka="on"+db,(va=Ka in J)||(J.setAttribute(Ka,"return;
"),va="function"==typeof J[Ka]),P[db+"Bubbles"]=va;
cb=(e(function(){
var l,v,f,c,e=C.getElementsByTagName("body")[0];
e&&(l=C.createElement("div"),l.style.cssText=
"visibility:hidden;
border:0;
width:0;
height:0;
position:static;
top:0;
margin-top:1px",e.insertBefore(l,e.firstChild),v=C.createElement("div"),l.appendChild(v),v.innerHTML="<table><tr><td></td><td>t</td></tr></table>",f=v.getElementsByTagName("td"),f[0].style.cssText="padding:0;
margin:0;
border:0;
display:none",va=0===f[0].offsetHeight,f[0].style.display="",f[1].style.display="none",P.reliableHiddenOffsets=va&&0===f[0].offsetHeight,v.innerHTML="",v.style.cssText="box-sizing:border-box;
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
P.boxSizing=4===v.offsetWidth,P.doesNotIncludeMarginInBodyOffset=1!==e.offsetTop,b.getComputedStyle&&(P.pixelPosition="1%"!==(b.getComputedStyle(v,null)||{

}).top,P.boxSizingReliable="4px"===(b.getComputedStyle(v,null)||{
width:"4px"
}).width,c=C.createElement("div"),c.style.cssText=v.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
",c.style.marginRight=c.style.width="0",v.style.width="1px",v.appendChild(c),P.reliableMarginRight=!parseFloat((b.getComputedStyle(c,null)||{

}).marginRight)),
"undefined"!=typeof v.style.zoom&&(v.innerHTML="",v.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
width:1px;
padding:1px;
display:inline;
zoom:1",P.inlineBlockNeedsLayout=3===v.offsetWidth,v.style.display="block",v.style.overflow="visible",v.innerHTML="<div></div>",v.firstChild.style.width="5px",P.shrinkWrapBlocks=3!==v.offsetWidth,l.style.zoom=1),e.removeChild(l))
}),ia.removeChild(J),Ha=ha=Ia=Ja=U=ia=J=null,P)
}Oc.support=cb;
var uc=/(?:\{
[\s\S]*\
}|\[[\s\S]*\])$/,tc=/([A-Z])/g;

e.extend({
cache:{

},deletedIds:[],uuid:0,expando:"jQuery"+(e.fn.jquery+Math.random()).replace(/\D/g,""),noData:{
embed:!0,object:"clsid:D27CDB6E-AE6D-11cf-96B8-444553540000",applet:!0
},hasData:function(l){
return l=l.nodeType?e.cache[l[e.expando]]:l[e.expando],!!l&&!g(l)
},data:function(l,b,f,B){
if(e.acceptData(l)){
var d,D,r=e.expando,n="string"==typeof b,g=l.nodeType,p=g?e.cache:l,m=g?l[r]:l[r]&&r;
if(m&&p[m]&&(B||p[m].data)||!(n&&f===c)){
m||(g?l[r]=m=e.deletedIds.pop()||e.guid++:m=r);
p[m]||(p[m]={

},
g||(p[m].toJSON=e.noop));
if("object"==typeof b||"function"==typeof b)B?p[m]=e.extend(p[m],b):p[m].data=e.extend(p[m].data,b);
return d=p[m],B||(d.data||(d.data={

}),d=d.data),f!==c&&(d[e.camelCase(b)]=f),n?(D=d[b],null==D&&(D=d[e.camelCase(b)])):D=d,D
}
}
},removeData:function(l,b,f){
if(e.acceptData(l)){
var c,d,n,r=l.nodeType,p=r?e.cache:l,m=r?l[e.expando]:e.expando;
if(p[m]){
if(b&&(c=f?p[m]:p[m].data)){
e.isArray(b)||(b in c?b=[b]:(b=e.camelCase(b),b in c?b=[b]:b=b.split(" ")));
d=0;
for(n=b.length;
d<n;
d++)delete c[b[d]];

if(!(f?g:e.isEmptyObject)(c))return
}if(f||!(delete p[m].data,!g(p[m])))r?e.cleanData([l],!0):e.support.deleteExpando||p!=p.window?delete p[m]:p[m]=null
}
}
},_data:function(l,b,f){
return e.data(l,b,f,!0)
},acceptData:function(l){
var b=l.nodeName&&e.noData[l.nodeName.toLowerCase()];
return!b||!0!==b&&l.getAttribute("classid")===b
}
});
e.fn.extend({
data:function(l,b){
var f,B,z,n,r,g=this[0],p=0,m=null;
if(l===c){
if(this.length&&(m=e.data(g),1===g.nodeType&&!e._data(g,"parsedAttrs"))){
z=g.attributes;
for(r=z.length;
p<
r;
p++)n=z[p].name,n.indexOf("data-")||(n=e.camelCase(n.substring(5)),d(g,n,m[n]));
e._data(g,"parsedAttrs",!0)
}return m
}return"object"==typeof l?this.each(function(){
e.data(this,l)
}):(f=l.split(".",2),f[1]=f[1]?"."+f[1]:"",B=f[1]+"!",e.access(this,function(b){
if(b===c)return m=this.triggerHandler("getData"+B,[f[0]]),m===c&&g&&(m=e.data(g,l),m=d(g,l,m)),m===c&&f[1]?this.data(f[0]):m;
f[1]=b;
this.each(function(){
var v=e(this);
v.triggerHandler("setData"+B,f);
e.data(this,l,b);
v.triggerHandler("changeData"+
B,f)
})
},null,b,1<arguments.length,null,!1))
},removeData:function(l){
return this.each(function(){
e.removeData(this,l)
})
}
});
e.extend({
queue:function(l,b,f){
var c;
if(l)return b=(b||"fx")+"queue",c=e._data(l,b),f&&(!c||e.isArray(f)?c=e._data(l,b,e.makeArray(f)):c.push(f)),c||[]
},dequeue:function(l,b){
b=b||"fx";
var f=e.queue(l,b),c=f.length,d=f.shift(),n=e._queueHooks(l,b),r=function(){
e.dequeue(l,b)
};
"inprogress"===d&&(d=f.shift(),c--);
d&&("fx"===b&&f.unshift("inprogress"),delete n.stop,d.call(l,r,n));

!c&&n&&n.empty.fire()
},_queueHooks:function(l,b){
var f=b+"queueHooks";
return e._data(l,f)||e._data(l,f,{
empty:e.Callbacks("once memory").add(function(){
e.removeData(l,b+"queue",!0);
e.removeData(l,f,!0)
})
})
}
});
e.fn.extend({
queue:function(l,b){
var f=2;
return"string"!=typeof l&&(b=l,l="fx",f--),arguments.length<f?e.queue(this[0],l):b===c?this:this.each(function(){
var f=e.queue(this,l,b);
e._queueHooks(this,l);
"fx"===l&&"inprogress"!==f[0]&&e.dequeue(this,l)
})
},dequeue:function(l){
return this.each(function(){
e.dequeue(this,
l)
})
},delay:function(l,b){
return l=e.fx?e.fx.speeds[l]||l:l,b=b||"fx",this.queue(b,function(b,v){
var c=setTimeout(b,l);
v.stop=function(){
clearTimeout(c)
}
})
},clearQueue:function(l){
return this.queue(l||"fx",[])
},promise:function(l,b){
var f,d=1,z=e.Deferred(),n=this,r=this.length,g=function(){
--d||z.resolveWith(n,[n])
};
"string"!=typeof l&&(b=l,l=c);
for(l=l||"fx";
r--;
)(f=e._data(n[r],l+"queueHooks"))&&f.empty&&(d++,f.empty.add(g));
return g(),z.promise(b)
}
});
var ca,Lb,Mb,Nb=/[\t\r\n]/g,Pc=/\r/g,Qc=/^(?:button|input)$/i,
Rc=/^(?:button|input|object|select|textarea)$/i,Sc=/^a(?:rea|)$/i,Ob=/^(?:autofocus|autoplay|async|checked|controls|defer|disabled|hidden|loop|multiple|open|readonly|required|scoped|selected)$/i,Pb=e.support.getSetAttribute;
e.fn.extend({
attr:function(l,b){
return e.access(this,e.attr,l,b,1<arguments.length)
},removeAttr:function(l){
return this.each(function(){
e.removeAttr(this,l)
})
},prop:function(l,b){
return e.access(this,e.prop,l,b,1<arguments.length)
},removeProp:function(l){
return l=e.propFix[l]||
l,this.each(function(){
try{
this[l]=c,delete this[l]
}catch(b){

}
})
},addClass:function(l){
var b,f,c,d,n,r,g;
if(e.isFunction(l))return this.each(function(b){
e(this).addClass(l.call(this,b,this.className))
});
if(l&&"string"==typeof l){
b=l.split(ga);
f=0;
for(c=this.length;
f<c;
f++)if(d=this[f],1===d.nodeType)if(!d.className&&1===b.length)d.className=l;
else{
n=" "+d.className+" ";
r=0;
for(g=b.length;
r<g;
r++)0>n.indexOf(" "+b[r]+" ")&&(n+=b[r]+" ");
d.className=e.trim(n)
}
}return this
},removeClass:function(l){
var b,
f,d,z,n,r,g;
if(e.isFunction(l))return this.each(function(b){
e(this).removeClass(l.call(this,b,this.className))
});
if(l&&"string"==typeof l||l===c){
b=(l||"").split(ga);
r=0;
for(g=this.length;
r<g;
r++)if(d=this[r],1===d.nodeType&&d.className){
f=(" "+d.className+" ").replace(Nb," ");
z=0;
for(n=b.length;
z<n;
z++)for(;
0<=f.indexOf(" "+b[z]+" ");
)f=f.replace(" "+b[z]+" "," ");
d.className=l?e.trim(f):""
}
}return this
},toggleClass:function(l,b){
var f=typeof l,c="boolean"==typeof b;
return e.isFunction(l)?this.each(function(f){
e(this).toggleClass(l.call(this,
f,this.className,b),b)
}):this.each(function(){
if("string"===f)for(var d,n=0,r=e(this),g=b,p=l.split(ga);
d=p[n++];
)g=c?g:!r.hasClass(d),r[g?"addClass":"removeClass"](d);
else if("undefined"===f||"boolean"===f)this.className&&e._data(this,"__className__",this.className),this.className=this.className||!1===l?"":e._data(this,"__className__")||""
})
},hasClass:function(l){
l=" "+l+" ";
for(var b=0,f=this.length;
b<f;
b++)if(1===this[b].nodeType&&0<=(" "+this[b].className+" ").replace(Nb," ").indexOf(l))return!0;

return!1
},val:function(l){
var b,f,d,z=this[0];
if(arguments.length)return d=e.isFunction(l),this.each(function(f){
var r,z=e(this);
if(1===this.nodeType&&(d?r=l.call(this,f,z.val()):r=l,null==r?r="":"number"==typeof r?r+="":e.isArray(r)&&(r=e.map(r,function(l){
return null==l?"":l+""
})),b=e.valHooks[this.type]||e.valHooks[this.nodeName.toLowerCase()],!b||!("set"in b)||b.set(this,r,"value")===c))this.value=r
});
if(z)return b=e.valHooks[z.type]||e.valHooks[z.nodeName.toLowerCase()],b&&"get"in b&&(f=b.get(z,
"value"))!==c?f:(f=z.value,"string"==typeof f?f.replace(Pc,""):null==f?"":f)
}
});
e.extend({
valHooks:{
option:{
get:function(l){
var b=l.attributes.value;
return!b||b.specified?l.value:l.text
}
},select:{
get:function(l){
var b,f,c=l.selectedIndex,d=[],n=l.options,r="select-one"===l.type;
if(0>c)return null;
l=r?c:0;
for(f=r?c+1:n.length;
l<f;
l++)if(b=n[l],b.selected&&(e.support.optDisabled?!b.disabled:null===b.getAttribute("disabled"))&&(!b.parentNode.disabled||!e.nodeName(b.parentNode,"optgroup"))){
b=e(b).val();

if(r)return b;
d.push(b)
}return r&&!d.length&&n.length?e(n[c]).val():d
},set:function(l,b){
var f=e.makeArray(b);
return e(l).find("option").each(function(){
this.selected=0<=e.inArray(e(this).val(),f)
}),f.length||(l.selectedIndex=-1),f
}
}
},attrFn:{

},attr:function(l,b,f,d){
var z,n,r=l.nodeType;
if(l&&!(3===r||8===r||2===r)){
if(d&&e.isFunction(e.fn[b]))return e(l)[b](f);
if("undefined"==typeof l.getAttribute)return e.prop(l,b,f);
(d=1!==r||!e.isXMLDoc(l))&&(b=b.toLowerCase(),n=e.attrHooks[b]||(Ob.test(b)?Lb:
ca));
if(f!==c){
if(null===f){
e.removeAttr(l,b);
return
}return n&&"set"in n&&d&&(z=n.set(l,f,b))!==c?z:(l.setAttribute(b,f+""),f)
}return n&&"get"in n&&d&&null!==(z=n.get(l,b))?z:(z=l.getAttribute(b),null===z?c:z)
}
},removeAttr:function(l,b){
var f,c,d,n,r=0;
if(b&&1===l.nodeType)for(c=b.split(ga);
r<c.length;
r++)(d=c[r])&&(f=e.propFix[d]||d,n=Ob.test(d),n||e.attr(l,d,""),l.removeAttribute(Pb?d:f),n&&f in l&&(l[f]=!1))
},attrHooks:{
type:{
set:function(l,b){
if(Qc.test(l.nodeName)&&l.parentNode)e.error("type property can't be changed");

else if(!e.support.radioValue&&"radio"===b&&e.nodeName(l,"input")){
var f=l.value;
return l.setAttribute("type",b),f&&(l.value=f),b
}
}
},value:{
get:function(l,b){
return ca&&e.nodeName(l,"button")?ca.get(l,b):b in l?l.value:null
},set:function(l,b,f){
if(ca&&e.nodeName(l,"button"))return ca.set(l,b,f);
l.value=b
}
}
},propFix:{
tabindex:"tabIndex",readonly:"readOnly","for":"htmlFor","class":"className",maxlength:"maxLength",cellspacing:"cellSpacing",cellpadding:"cellPadding",rowspan:"rowSpan",colspan:"colSpan",
usemap:"useMap",frameborder:"frameBorder",contenteditable:"contentEditable"
},prop:function(l,b,f){
var d,z,n,r=l.nodeType;
if(l&&!(3===r||8===r||2===r))return n=1!==r||!e.isXMLDoc(l),n&&(b=e.propFix[b]||b,z=e.propHooks[b]),f!==c?z&&"set"in z&&(d=z.set(l,f,b))!==c?d:l[b]=f:z&&"get"in z&&null!==(d=z.get(l,b))?d:l[b]
},propHooks:{
tabIndex:{
get:function(l){
var b=l.getAttributeNode("tabindex");
return b&&b.specified?parseInt(b.value,10):Rc.test(l.nodeName)||Sc.test(l.nodeName)&&l.href?0:c
}
}
}
});
Lb={
get:function(l,
b){
var f,d=e.prop(l,b);
return!0===d||"boolean"!=typeof d&&(f=l.getAttributeNode(b))&&!1!==f.nodeValue?b.toLowerCase():c
},set:function(b,c,f){
var d;
return!1===c?e.removeAttr(b,f):(d=e.propFix[f]||f,d in b&&(b[d]=!0),b.setAttribute(f,f.toLowerCase())),f
}
};
Pb||(Mb={
name:!0,id:!0,coords:!0
},ca=e.valHooks.button={
get:function(b,v){
var f;
return f=b.getAttributeNode(v),f&&(Mb[v]?""!==f.value:f.specified)?f.value:c
},set:function(b,c,f){
var e=b.getAttributeNode(f);
return e||(e=C.createAttribute(f),b.setAttributeNode(e)),
e.value=c+""
}
},e.each(["width","height"],function(b,c){
e.attrHooks[c]=e.extend(e.attrHooks[c],{
set:function(b,l){
if(""===l)return b.setAttribute(c,"auto"),l
}
})
}),e.attrHooks.contenteditable={
get:ca.get,set:function(b,c,f){
""===c&&(c="false");
ca.set(b,c,f)
}
});
e.support.hrefNormalized||e.each(["href","src","width","height"],function(b,v){
e.attrHooks[v]=e.extend(e.attrHooks[v],{
get:function(b){
b=b.getAttribute(v,2);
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
add:function(b,v,f,d,z){
var n,r,g,p,m,u,t,q,x;
if(!(3===b.nodeType||8===b.nodeType||!v||!f||!(n=e._data(b)))){
f.handler&&(t=f,f=t.handler,z=t.selector);

f.guid||(f.guid=e.guid++);
(g=n.events)||(n.events=g={

});
(r=n.handle)||(n.handle=r=function(b){
return"undefined"!=typeof e&&(!b||e.event.triggered!==b.type)?e.event.dispatch.apply(r.elem,arguments):c
},r.elem=b);
v=e.trim(Sb(v)).split(" ");
for(n=0;
n<v.length;
n++){
p=Qb.exec(v[n])||[];
m=p[1];
u=(p[2]||"").split(".").sort();
x=e.event.special[m]||{

};
m=(z?x.delegateType:x.bindType)||m;
x=e.event.special[m]||{

};
p=e.extend({
type:m,origType:p[1],data:d,handler:f,guid:f.guid,selector:z,needsContext:z&&e.expr.match.needsContext.test(z),
namespace:u.join(".")
},t);
q=g[m];
if(!q&&(q=g[m]=[],q.delegateCount=0,!x.setup||!1===x.setup.call(b,d,u,r)))b.addEventListener?b.addEventListener(m,r,!1):b.attachEvent&&b.attachEvent("on"+m,r);
x.add&&(x.add.call(b,p),p.handler.guid||(p.handler.guid=f.guid));
z?q.splice(q.delegateCount++,0,p):q.push(p);
e.event.global[m]=!0
}b=null
}
},global:{

},remove:function(b,c,f,d,z){
var n,r,g,p,m,u,t,q,x,E,s=e.hasData(b)&&e._data(b);
if(s&&(t=s.events)){
c=e.trim(Sb(c||"")).split(" ");
for(n=0;
n<c.length;
n++)if(r=Qb.exec(c[n])||
[],g=p=r[1],r=r[2],g){
q=e.event.special[g]||{

};
g=(d?q.delegateType:q.bindType)||g;
x=t[g]||[];
m=x.length;
r=r?RegExp("(^|\\.)"+r.split(".").sort().join("\\.(?:.*\\.|)")+"(\\.|$)"):null;
for(u=0;
u<x.length;
u++)E=x[u],(z||p===E.origType)&&(!f||f.guid===E.guid)&&(!r||r.test(E.namespace))&&(!d||d===E.selector||"**"===d&&E.selector)&&(x.splice(u--,1),E.selector&&x.delegateCount--,q.remove&&q.remove.call(b,E));
0===x.length&&m!==x.length&&((!q.teardown||!1===q.teardown.call(b,r,s.handle))&&e.removeEvent(b,
g,s.handle),delete t[g])
}else for(g in t)e.event.remove(b,g+c[n],f,d,!0);
e.isEmptyObject(t)&&(delete s.handle,e.removeData(b,"events",!0))
}
},customEvent:{
getData:!0,setData:!0,changeData:!0
},trigger:function(l,v,f,d){
if(!f||3!==f.nodeType&&8!==f.nodeType){
var n,g,r,p,m,u,t,q=l.type||l;
p=[];
if(!Rb.test(q+e.event.triggered)&&(0<=q.indexOf("!")&&(q=q.slice(0,-1),n=!0),0<=q.indexOf(".")&&(p=q.split("."),q=p.shift(),p.sort()),f&&!e.event.customEvent[q]||e.event.global[q]))if(l="object"==typeof l?l[e.expando]?
l:new e.Event(q,l):new e.Event(q),l.type=q,l.isTrigger=!0,l.exclusive=n,l.namespace=p.join("."),l.namespace_re=l.namespace?RegExp("(^|\\.)"+p.join("\\.(?:.*\\.|)")+"(\\.|$)"):null,p=0>q.indexOf(":")?"on"+q:"",f){
if(l.result=c,l.target||(l.target=f),v=null!=v?e.makeArray(v):[],v.unshift(l),m=e.event.special[q]||{

},!(m.trigger&&!1===m.trigger.apply(f,v))){
t=[[f,m.bindType||q]];
if(!d&&!m.noBubble&&!e.isWindow(f)){
g=m.delegateType||q;
n=Rb.test(g+q)?f:f.parentNode;
for(r=f;
n;
n=n.parentNode)t.push([n,g]),
r=n;
r===(f.ownerDocument||C)&&t.push([r.defaultView||r.parentWindow||b,g])
}for(g=0;
g<t.length&&!l.isPropagationStopped();
g++)n=t[g][0],l.type=t[g][1],(u=(e._data(n,"events")||{

})[l.type]&&e._data(n,"handle"))&&u.apply(n,v),(u=p&&n[p])&&e.acceptData(n)&&u.apply&&!1===u.apply(n,v)&&l.preventDefault();
return l.type=q,!d&&!l.isDefaultPrevented()&&(!m._default||!1===m._default.apply(f.ownerDocument,v))&&("click"!==q||!e.nodeName(f,"a"))&&e.acceptData(f)&&p&&f[q]&&("focus"!==q&&"blur"!==q||0!==l.target.offsetWidth)&&
!e.isWindow(f)&&(r=f[p],r&&(f[p]=null),e.event.triggered=q,f[q](),e.event.triggered=c,r&&(f[p]=r)),l.result
}
}else for(g in f=e.cache,f)f[g].events&&f[g].events[q]&&e.event.trigger(l,v,f[g].handle.elem,!0)
}
},dispatch:function(l){
l=e.event.fix(l||b.event);
var v,f,d,n,g,r,p=(e._data(this,"events")||{

})[l.type]||[],m=p.delegateCount,u=aa.call(arguments),t=!l.exclusive&&!l.namespace,q=e.event.special[l.type]||{

},x=[];
u[0]=l;
l.delegateTarget=this;
if(!(q.preDispatch&&!1===q.preDispatch.call(this,l))){
if(m&&
(!l.button||"click"!==l.type))for(f=l.target;
f!=this;
f=f.parentNode||this)if(!0!==f.disabled||"click"!==l.type){
n={

};
g=[];
for(v=0;
v<m;
v++)d=p[v],r=d.selector,n[r]===c&&(n[r]=d.needsContext?0<=e(r,this).index(f):e.find(r,this,null,[f]).length),n[r]&&g.push(d);
g.length&&x.push({
elem:f,matches:g
})
}p.length>m&&x.push({
elem:this,matches:p.slice(m)
});
for(v=0;
v<x.length&&!l.isPropagationStopped();
v++){
n=x[v];
l.currentTarget=n.elem;
for(f=0;
f<n.matches.length&&!l.isImmediatePropagationStopped();
f++)if(d=n.matches[f],
t||!l.namespace&&!d.namespace||l.namespace_re&&l.namespace_re.test(d.namespace))l.data=d.data,l.handleObj=d,d=((e.event.special[d.origType]||{

}).handle||d.handler).apply(n.elem,u),d!==c&&(l.result=d,!1===d&&(l.preventDefault(),l.stopPropagation()))
}return q.postDispatch&&q.postDispatch.call(this,l),l.result
}
},props:"attrChange attrName relatedNode srcElement altKey bubbles cancelable ctrlKey currentTarget eventPhase metaKey relatedTarget shiftKey target timeStamp view which".split(" "),fixHooks:{

},
keyHooks:{
props:["char","charCode","key","keyCode"],filter:function(b,c){
return null==b.which&&(b.which=null!=c.charCode?c.charCode:c.keyCode),b
}
},mouseHooks:{
props:"button buttons clientX clientY fromElement offsetX offsetY pageX pageY screenX screenY toElement".split(" "),filter:function(b,e){
var f,d,n,g=e.button,r=e.fromElement;
return null==b.pageX&&null!=e.clientX&&(f=b.target.ownerDocument||C,d=f.documentElement,n=f.body,b.pageX=e.clientX+(d&&d.scrollLeft||n&&n.scrollLeft||0)-(d&&d.clientLeft||
n&&n.clientLeft||0),b.pageY=e.clientY+(d&&d.scrollTop||n&&n.scrollTop||0)-(d&&d.clientTop||n&&n.clientTop||0)),!b.relatedTarget&&r&&(b.relatedTarget=r===b.target?e.toElement:r),!b.which&&g!==c&&(b.which=g&1?1:g&2?3:g&4?2:0),b
}
},fix:function(b){
if(b[e.expando])return b;
var c,f,d=b,n=e.event.fixHooks[b.type]||{

},g=n.props?this.props.concat(n.props):this.props;
b=e.Event(d);
for(c=g.length;
c;
)f=g[--c],b[f]=d[f];
return b.target||(b.target=d.srcElement||C),3===b.target.nodeType&&(b.target=b.target.parentNode),
b.metaKey=!!b.metaKey,n.filter?n.filter(b,d):b
},special:{
load:{
noBubble:!0
},focus:{
delegateType:"focusin"
},blur:{
delegateType:"focusout"
},beforeunload:{
setup:function(b,c,f){
e.isWindow(this)&&(this.onbeforeunload=f)
},teardown:function(b,c){
this.onbeforeunload===c&&(this.onbeforeunload=null)
}
}
},simulate:function(b,c,f,d){
b=e.extend(new e.Event,f,{
type:b,isSimulated:!0,originalEvent:{

}
});
d?e.event.trigger(b,null,c):e.event.dispatch.call(c,b);
b.isDefaultPrevented()&&f.preventDefault()
}
};
e.event.handle=
e.event.dispatch;
e.removeEvent=C.removeEventListener?function(b,c,f){
b.removeEventListener&&b.removeEventListener(c,f,!1)
}:function(b,c,f){
c="on"+c;
b.detachEvent&&("undefined"==typeof b[c]&&(b[c]=null),b.detachEvent(c,f))
};
e.Event=function(b,c){
if(this instanceof e.Event)b&&b.type?(this.originalEvent=b,this.type=b.type,this.isDefaultPrevented=b.defaultPrevented||!1===b.returnValue||b.getPreventDefault&&b.getPreventDefault()?q:m):this.type=b,c&&e.extend(this,c),this.timeStamp=b&&b.timeStamp||e.now(),
this[e.expando]=!0;
else return new e.Event(b,c)
};
e.Event.prototype={
preventDefault:function(){
this.isDefaultPrevented=q;
var b=this.originalEvent;
b&&(b.preventDefault?b.preventDefault():b.returnValue=!1)
},stopPropagation:function(){
this.isPropagationStopped=q;
var b=this.originalEvent;
b&&(b.stopPropagation&&b.stopPropagation(),b.cancelBubble=!0)
},stopImmediatePropagation:function(){
this.isImmediatePropagationStopped=q;
this.stopPropagation()
},isDefaultPrevented:m,isPropagationStopped:m,isImmediatePropagationStopped:m
};

e.each({
mouseenter:"mouseover",mouseleave:"mouseout"
},function(b,c){
e.event.special[b]={
delegateType:c,bindType:c,handle:function(b){
var l,d=b.relatedTarget,n=b.handleObj;
if(!d||d!==this&&!e.contains(this,d))b.type=n.origType,l=n.handler.apply(this,arguments),b.type=c;
return l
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
var f=0,d=function(b){
e.event.simulate(c,b.target,e.event.fix(b),!0)
};
e.event.special[c]=
{
setup:function(){
0===f++&&C.addEventListener(b,d,!0)
},teardown:function(){
0===--f&&C.removeEventListener(b,d,!0)
}
}
});
e.fn.extend({
on:function(b,v,f,d,n){
var g,r;
if("object"==typeof b){
"string"!=typeof v&&(f=f||v,v=c);
for(r in b)this.on(r,v,f,b[r],n);
return this
}null==f&&null==d?(d=v,f=v=c):null==d&&("string"==typeof v?(d=f,f=c):(d=f,f=v,v=c));
if(!1===d)d=m;
else if(!d)return this;
return 1===n&&(g=d,d=function(b){
return e().off(b),g.apply(this,arguments)
},d.guid=g.guid||(g.guid=e.guid++)),this.each(function(){
e.event.add(this,
b,d,f,v)
})
},one:function(b,c,f,e){
return this.on(b,c,f,e,1)
},off:function(b,v,f){
var d,n;
if(b&&b.preventDefault&&b.handleObj)return d=b.handleObj,e(b.delegateTarget).off(d.namespace?d.origType+"."+d.namespace:d.origType,d.selector,d.handler),this;
if("object"==typeof b){
for(n in b)this.off(n,v,b[n]);
return this
}if(!1===v||"function"==typeof v)f=v,v=c;
return!1===f&&(f=m),this.each(function(){
e.event.remove(this,b,f,v)
})
},bind:function(b,c,f){
return this.on(b,null,c,f)
},unbind:function(b,c){
return this.off(b,
null,c)
},live:function(b,c,f){
return e(this.context).on(b,this.selector,c,f),this
},die:function(b,c){
return e(this.context).off(b,this.selector||"**",c),this
},delegate:function(b,c,f,e){
return this.on(c,b,f,e)
},undelegate:function(b,c,f){
return 1===arguments.length?this.off(b,"**"):this.off(c,b||"**",f)
},trigger:function(b,c){
return this.each(function(){
e.event.trigger(b,c,this)
})
},triggerHandler:function(b,c){
if(this[0])return e.event.trigger(b,c,this[0],!0)
},toggle:function(b){
var c=arguments,f=
b.guid||e.guid++,d=0,n=function(f){
var n=(e._data(this,"lastToggle"+b.guid)||0)%d;
return e._data(this,"lastToggle"+b.guid,n+1),f.preventDefault(),c[n].apply(this,arguments)||!1
};
for(n.guid=f;
d<c.length;
)c[d++].guid=f;
return this.click(n)
},hover:function(b,c){
return this.mouseenter(b).mouseleave(c||b)
}
});
e.each("blur focus focusin focusout load resize scroll unload click dblclick mousedown mouseup mousemove mouseover mouseout mouseenter mouseleave change select submit keydown keypress keyup error contextmenu".split(" "),
function(b,c){
e.fn[c]=function(b,l){
return null==l&&(l=b,b=null),0<arguments.length?this.on(c,null,b,l):this.trigger(c)
};
Uc.test(c)&&(e.event.fixHooks[c]=e.event.keyHooks);
Vc.test(c)&&(e.event.fixHooks[c]=e.event.mouseHooks)
});
var Wc=b,G=function(b,c,f,e){
f=f||[];
c=c||X;
var d,n,r,g,p=c.nodeType;
if(!b||"string"!=typeof b)return f;
if(1!==p&&9!==p)return[];
r=La(c);
if(!r&&!e&&(d=Xc.exec(b)))if(g=d[1])if(9===p){
n=c.getElementById(g);
if(!n||!n.parentNode)return f;
if(n.id===g)return f.push(n),f
}else{
if(c.ownerDocument&&
(n=c.ownerDocument.getElementById(g))&&Tb(c,n)&&n.id===g)return f.push(n),f
}else{
if(d[2])return pa.apply(f,qa.call(c.getElementsByTagName(b),0)),f;
if((g=d[3])&&Ub&&c.getElementsByClassName)return pa.apply(f,qa.call(c.getElementsByClassName(g),0)),f
}return fb(b.replace(Ma,"$1"),c,f,e,r)
},wa=function(b){
return function(c){
return"input"===c.nodeName.toLowerCase()&&c.type===b
}
},Vb=function(b){
return function(c){
var f=c.nodeName.toLowerCase();
return("input"===f||"button"===f)&&c.type===b
}
},ja=function(b){
return Y(function(c){
return c=
+c,Y(function(f,e){
for(var d,n=b([],f.length,c),r=n.length;
r--;
)f[d=n[r]]&&(f[d]=!(e[d]=f[d]))
})
})
},Na=function(b,c,f){
if(b===c)return f;
for(b=b.nextSibling;
b;
){
if(b===c)return-1;
b=b.nextSibling
}return 1
},Pa=function(b,c){
var f,e,d,n,r,g,p;
if(r=Wb[O][b])return c?0:r.slice(0);
r=b;
g=[];
for(p=H.preFilter;
r;
){
if(!f||(e=Yc.exec(r)))e&&(r=r.slice(e[0].length)),g.push(d=[]);
f=!1;
if(e=Zc.exec(r))d.push(f=new Xb(e.shift())),r=r.slice(f.length),f.type=e[0].replace(Ma," ");
for(n in H.filter)(e=Oa[n].exec(r))&&
(!p[n]||(e=p[n](e,X,!0)))&&(d.push(f=new Xb(e.shift())),r=r.slice(f.length),f.type=n,f.matches=e);
if(!f)break
}return c?r.length:r?G.error(b):Wb(b,g).slice(0)
},hb=function(b,c,f){
var e=c.dir,d=f&&"parentNode"===c.dir,n=$c++;
return c.first?function(c,f,v){
for(;
c=c[e];
)if(d||1===c.nodeType)return b(c,f,v)
}:function(c,f,v){
if(v)for(;
c=c[e];
){
if((d||1===c.nodeType)&&b(c,f,v))return c
}else for(var g,p=xa+" "+n+" ",m=p+gb;
c=c[e];
)if(d||1===c.nodeType){
if((g=c[O])===m)return c.sizset;
if("string"==typeof g&&
0===g.indexOf(p)){
if(c.sizset)return c
}else{
c[O]=m;
if(b(c,f,v))return c.sizset=!0,c;
c.sizset=!1
}
}
}
},ib=function(b){
return 1<b.length?function(c,f,e){
for(var d=b.length;
d--;
)if(!b[d](c,f,e))return!1;
return!0
}:b[0]
},Qa=function(b,c,f,e,d){
for(var n,r=[],g=0,p=b.length,m=null!=c;
g<p;
g++)if(n=b[g])if(!f||f(n,e,d))r.push(n),m&&c.push(g);
return r
},jb=function(b,c,f,e,d,n){
return e&&!e[O]&&(e=jb(e)),d&&!d[O]&&(d=jb(d,n)),Y(function(n,g,p,m){
if(!n||!d){
var D,u,t=[],q=[],x=g.length;
if(!(u=n)){
u=c||"*";
var E=
p.nodeType?[p]:p,s=[];
D=0;
for(var A=E.length;
D<A;
D++)G(u,E[D],s,n);
u=s
}E=b&&(n||!c)?Qa(u,t,b,p,m):u;
s=f?d||(n?b:x||e)?[]:g:E;
f&&f(E,s,p,m);
if(e){
u=Qa(s,q);
e(u,[],p,m);
for(p=u.length;
p--;
)if(D=u[p])s[q[p]]=!(E[q[p]]=D)
}if(n)for(p=b&&s.length;
p--;
){
if(D=s[p])n[t[p]]=!(g[t[p]]=D)
}else s=Qa(s===g?s.splice(x,s.length):s),d?d(null,g,s,m):pa.apply(g,s)
}
})
},kb=function(b){
var c,f,e,d=b.length,n=H.relative[b[0].type];
f=n||H.relative[" "];
for(var r=n?1:0,g=hb(function(b){
return b===c
},f,!0),p=hb(function(b){
return-1<
Yb.call(c,b)
},f,!0),m=[function(b,l,f){
return!n&&(f||l!==Ra)||((c=l).nodeType?g(b,l,f):p(b,l,f))
}];
r<d;
r++)if(f=H.relative[b[r].type])m=[hb(ib(m),f)];
else{
f=H.filter[b[r].type].apply(null,b[r].matches);
if(f[O]){
for(e=++r;
e<d&&!H.relative[b[e].type];
e++);
return jb(1<r&&ib(m),1<r&&b.slice(0,r-1).join("").replace(Ma,"$1"),f,r<e&&kb(b.slice(r,e)),e<d&&kb(b=b.slice(e)),e<d&&b.join(""))
}m.push(f)
}return ib(m)
},fb=function(b,c,f,e,d){
var n,g,p,m,u=Pa(b);
if(!e&&1===u.length){
g=u[0]=u[0].slice(0);
if(2<g.length&&
"ID"===(p=g[0]).type&&9===c.nodeType&&!d&&H.relative[g[1].type]){
c=H.find.ID(p.matches[0].replace(ka,""),c,d)[0];
if(!c)return f;
b=b.slice(g.shift().length)
}for(n=Oa.POS.test(b)?-1:g.length-1;
0<=n;
n--){
p=g[n];
if(H.relative[m=p.type])break;
if(m=H.find[m])if(e=m(p.matches[0].replace(ka,""),lb.test(g[0].type)&&c.parentNode||c,d)){
g.splice(n,1);
b=e.length&&g.join("");
if(!b)return pa.apply(f,qa.call(e,0)),f;
break
}
}
}return mb(b,u)(e,c,d,f,lb.test(b)),f
},Zb=function(){

},gb,nb,H,Sa,La,Tb,mb,ob,ya,Ra,$b=!0,
O=("sizcache"+Math.random()).replace(".",""),Xb=String,X=Wc.document,W=X.documentElement,xa=0,$c=0,ad=[].pop,pa=[].push,qa=[].slice,Yb=[].indexOf||function(b){
for(var c=0,f=this.length;
c<f;
c++)if(this[c]===b)return c;
return-1
},Y=function(b,c){
return b[O]=null==c||c,b
},pb=function(){
var b={

},c=[];
return Y(function(f,e){
return c.push(f)>H.cacheLength&&delete b[c.shift()],b[f]=e
},b)
},ac=pb(),Wb=pb(),bc=pb(),cc="\\[[\\x20\\t\\r\\n\\f]*((?:\\\\.|[-\\w]|[^\\x00-\\xa0])+)[\\x20\\t\\r\\n\\f]*(?:([*^$|!~]?=)[\\x20\\t\\r\\n\\f]*(?:(['\"])((?:\\\\.|[^\\\\])*?)\\3|("+
"(?:\\\\.|[-\\w]|[^\\x00-\\xa0])+".replace("w","w#")+")|)|)[\\x20\\t\\r\\n\\f]*\\]",qb=":((?:\\\\.|[-\\w]|[^\\x00-\\xa0])+)(?:\\((?:(['\"])((?:\\\\.|[^\\\\])*?)\\2|([^()[\\]]*|(?:(?:"+cc+")|[^:]|\\\\.)*|.*))\\)|)",Ma=/^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,Yc=/^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,Zc=/^[\x20\t\r\n\f]*([\x20\t\r\n\f>+~])[\x20\t\r\n\f]*/,bd=RegExp(qb),Xc=/^(?:#([\w\-]+)|(\w+)|\.([\w\-]+))$/,lb=/[\x20\t\r\n\f]*[+~]/,cd=/h\d/i,dd=/input|select|textarea|button/i,ka=/\\(?!\\)/g,
Oa={
ID:/^#((?:\\.|[-\w]|[^\x00-\xa0])+)/,CLASS:/^\.((?:\\.|[-\w]|[^\x00-\xa0])+)/,NAME:/^\[name=['"]?((?:\\.|[-\w]|[^\x00-\xa0])+)['"]?\]/,TAG:RegExp("^("+"(?:\\\\.|[-\\w]|[^\\x00-\\xa0])+".replace("w","w*")+")"),ATTR:RegExp("^"+cc),PSEUDO:RegExp("^"+qb),POS:/:(even|odd|eq|gt|lt|nth|first|last)(?:\([\x20\t\r\n\f]*((?:-\d)?\d*)[\x20\t\r\n\f]*\)|)(?=[^-]|$)/i,CHILD:RegExp("^:(only|nth|first|last)-child(?:\\([\\x20\\t\\r\\n\\f]*(even|odd|(([+-]|)(\\d*)n|)[\\x20\\t\\r\\n\\f]*(?:([+-]|)[\\x20\\t\\r\\n\\f]*(\\d+)|))[\\x20\\t\\r\\n\\f]*\\)|)",
"i"),needsContext:RegExp("^[\\x20\\t\\r\\n\\f]*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\\([\\x20\\t\\r\\n\\f]*((?:-\\d)?\\d*)[\\x20\\t\\r\\n\\f]*\\)|)(?=[^-]|$)","i")
},da=function(b){
var c=X.createElement("div");
try{
return b(c)
}catch(f){
return!1
}finally{

}
},ed=da(function(b){
return b.appendChild(X.createComment("")),!b.getElementsByTagName("*").length
}),fd=da(function(b){
return b.innerHTML="<a href='#'></a>",b.firstChild&&"undefined"!==typeof b.firstChild.getAttribute&&"#"===b.firstChild.getAttribute("href")
}),
gd=da(function(b){
b.innerHTML="<select></select>";
b=typeof b.lastChild.getAttribute("multiple");
return"boolean"!==b&&"string"!==b
}),Ub=da(function(b){
return b.innerHTML="<div class='hidden e'></div><div class='hidden'></div>",!b.getElementsByClassName||!b.getElementsByClassName("e").length?!1:(b.lastChild.className="e",2===b.getElementsByClassName("e").length)
}),hd=da(function(b){
b.id=O+0;
b.innerHTML="<a name='"+O+"'></a><div name='"+O+"'></div>";
W.insertBefore(b,W.firstChild);
var c=X.getElementsByName&&
X.getElementsByName(O).length===2+X.getElementsByName(O+0).length;
return nb=!X.getElementById(O),W.removeChild(b),c
});
try{
qa.call(W.childNodes,0)[0].nodeType
}catch(Rd){
qa=function(b){
for(var c,f=[];
c=this[b];
b++)f.push(c);
return f
}
}G.matches=function(b,c){
return G(b,null,null,c)
};
G.matchesSelector=function(b,c){
return 0<G(c,null,null,[b]).length
};
Sa=G.getText=function(b){
var c,f="",e=0;
if(c=b.nodeType)if(1===c||9===c||11===c){
if("string"==typeof b.textContent)return b.textContent;
for(b=b.firstChild;
b;
b=
b.nextSibling)f+=Sa(b)
}else{
if(3===c||4===c)return b.nodeValue
}else for(;
c=b[e];
e++)f+=Sa(c);
return f
};
La=G.isXML=function(b){
return(b=b&&(b.ownerDocument||b).documentElement)?"HTML"!==b.nodeName:!1
};
Tb=G.contains=W.contains?function(b,c){
var f=9===b.nodeType?b.documentElement:b,e=c&&c.parentNode;
return b===e||!(!e||!(1===e.nodeType&&f.contains&&f.contains(e)))
}:W.compareDocumentPosition?function(b,c){
return c&&!!(b.compareDocumentPosition(c)&16)
}:function(b,c){
for(;
c=c.parentNode;
)if(c===b)return!0;

return!1
};
G.attr=function(b,c){
var f,e=La(b);
return e||(c=c.toLowerCase()),(f=H.attrHandle[c])?f(b):e||gd?b.getAttribute(c):(f=b.getAttributeNode(c),f?"boolean"==typeof b[c]?b[c]?c:null:f.specified?f.value:null:null)
};
H=G.selectors={
cacheLength:50,createPseudo:Y,match:Oa,attrHandle:fd?{

}:{
href:function(b){
return b.getAttribute("href",2)
},type:function(b){
return b.getAttribute("type")
}
},find:{
ID:nb?function(b,c,f){
if("undefined"!==typeof c.getElementById&&!f)return(b=c.getElementById(b))&&b.parentNode?
[b]:[]
}:function(b,c,f){
if("undefined"!==typeof c.getElementById&&!f)return(c=c.getElementById(b))?c.id===b||"undefined"!==typeof c.getAttributeNode&&c.getAttributeNode("id").value===b?[c]:void 0:[]
},TAG:ed?function(b,c){
if("undefined"!==typeof c.getElementsByTagName)return c.getElementsByTagName(b)
}:function(b,c){
var f=c.getElementsByTagName(b);
if("*"===b){
for(var e,d=[],n=0;
e=f[n];
n++)1===e.nodeType&&d.push(e);
return d
}return f
},NAME:hd&&function(b,c){
if("undefined"!==typeof c.getElementsByName)return c.getElementsByName(name)
},
CLASS:Ub&&function(b,c,f){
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
return b[1]=b[1].replace(ka,""),b[3]=(b[4]||b[5]||"").replace(ka,""),"~="===b[2]&&(b[3]=" "+b[3]+" "),b.slice(0,4)
},CHILD:function(b){
return b[1]=b[1].toLowerCase(),"nth"===b[1]?(b[2]||G.error(b[0]),b[3]=+(b[3]?b[4]+(b[5]||1):
2*("even"===b[2]||"odd"===b[2])),b[4]=+(b[6]+b[7]||"odd"===b[2])):b[2]&&G.error(b[0]),b
},PSEUDO:function(b){
var c,f;
if(Oa.CHILD.test(b[0]))return null;
if(b[3])b[2]=b[3];
else if(c=b[4])bd.test(c)&&(f=Pa(c,!0))&&(f=c.indexOf(")",c.length-f)-c.length)&&(c=c.slice(0,f),b[0]=b[0].slice(0,f)),b[2]=c;
return b.slice(0,3)
}
},filter:{
ID:nb?function(b){
return b=b.replace(ka,""),function(c){
return c.getAttribute("id")===b
}
}:function(b){
return b=b.replace(ka,""),function(c){
return(c="undefined"!==typeof c.getAttributeNode&&
c.getAttributeNode("id"))&&c.value===b
}
},TAG:function(b){
return"*"===b?function(){
return!0
}:(b=b.replace(ka,"").toLowerCase(),function(c){
return c.nodeName&&c.nodeName.toLowerCase()===b
})
},CLASS:function(b){
var c=ac[O][b];
return c||(c=ac(b,RegExp("(^|[\\x20\\t\\r\\n\\f])"+b+"([\\x20\\t\\r\\n\\f]|$)"))),function(b){
return c.test(b.className||"undefined"!==typeof b.getAttribute&&b.getAttribute("class")||"")
}
},ATTR:function(b,c,f){
return function(e){
e=G.attr(e,b);
return null==e?"!="===c:c?(e+="","="===
c?e===f:"!="===c?e!==f:"^="===c?f&&0===e.indexOf(f):"*="===c?f&&-1<e.indexOf(f):"$="===c?f&&e.substr(e.length-f.length)===f:"~="===c?-1<(" "+e+" ").indexOf(f):"|="===c?e===f||e.substr(0,f.length+1)===f+"-":!1):!0
}
},CHILD:function(b,c,f,e){
return"nth"===b?function(b){
var l,c;
l=b.parentNode;
if(1===f&&0===e)return!0;
if(l){
c=0;
for(l=l.firstChild;
l&&!(1===l.nodeType&&(c++,b===l));
l=l.nextSibling);

}return c-=e,c===f||0===c%f&&0<=c/f
}:function(c){
var f=c;
switch(b){
case "only":case "first":for(;
f=f.previousSibling;
)if(1===
f.nodeType)return!1;
if("first"===b)return!0;
f=c;
case "last":for(;
f=f.nextSibling;
)if(1===f.nodeType)return!1;
return!0
}
}
},PSEUDO:function(b,c){
var f,e=H.pseudos[b]||H.setFilters[b.toLowerCase()]||G.error("unsupported pseudo: "+b);
return e[O]?e(c):1<e.length?(f=[b,b,"",c],H.setFilters.hasOwnProperty(b.toLowerCase())?Y(function(b,l){
for(var f,d=e(b,c),n=d.length;
n--;
)f=Yb.call(b,d[n]),b[f]=!(l[f]=d[n])
}):function(b){
return e(b,0,f)
}):e
}
},pseudos:{
not:Y(function(b){
var c=[],f=[],e=mb(b.replace(Ma,"$1"));

return e[O]?Y(function(b,l,c,f){
f=e(b,null,f,[]);
for(var d=b.length;
d--;
)if(c=f[d])b[d]=!(l[d]=c)
}):function(b,l,d){
return c[0]=b,e(c,null,d,f),!f.pop()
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
return cd.test(b.nodeName)
},text:function(b){
var c,f;
return"input"===b.nodeName.toLowerCase()&&"text"===(c=b.type)&&(null==(f=b.getAttribute("type"))||f.toLowerCase()===c)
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
},first:ja(function(){
return[0]
}),last:ja(function(b,c){
return[c-1]
}),eq:ja(function(b,
c,f){
return[0>f?f+c:f]
}),even:ja(function(b,c){
for(var f=0;
f<c;
f+=2)b.push(f);
return b
}),odd:ja(function(b,c){
for(var f=1;
f<c;
f+=2)b.push(f);
return b
}),lt:ja(function(b,c,f){
for(c=0>f?f+c:f;
0<=--c;
)b.push(c);
return b
}),gt:ja(function(b,c,f){
for(f=0>f?f+c:f;
++f<c;
)b.push(f);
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
var f,e,d=[],n=[];
f=b.parentNode;
e=c.parentNode;
var g=f;
if(f===e)return Na(b,c);
if(!f)return-1;
if(!e)return 1;
for(;
g;
)d.unshift(g),g=g.parentNode;
for(g=e;
g;
)n.unshift(g),g=g.parentNode;
f=d.length;
e=n.length;
for(g=0;
g<f&&g<e;
g++)if(d[g]!==n[g])return Na(d[g],n[g]);
return g===f?Na(b,n[g],-1):Na(d[g],c,1)
};
[0,0].sort(ob);
$b=!ya;
G.uniqueSort=function(b){
var c,f=1;
ya=$b;
b.sort(ob);
if(ya)for(;
c=b[f];
f++)c===b[f-1]&&b.splice(f--,1);

return b
};
G.error=function(b){
throw Error("Syntax error, unrecognized expression: "+b);

};
mb=G.compile=function(b,c){
var f,e=[],d=[],n=bc[O][b];
if(!n){
c||(c=Pa(b));
for(f=c.length;
f--;
)n=kb(c[f]),n[O]?e.push(n):d.push(n);
var g=0<e.length,p=0<d.length,m=function(b,c,l,f,n){
var v,u,t=[],q=0,D="0",x=b&&[],s=null!=n,E=Ra,A=b||p&&H.find.TAG("*",n&&c.parentNode||c),y=xa+=null==E?1:Math.E;
for(s&&(Ra=c!==X&&c,gb=m.el);
null!=(n=A[D]);
D++){
if(p&&n){
for(v=0;
u=d[v];
v++)if(u(n,c,l)){
f.push(n);
break
}s&&(xa=y,gb=
++m.el)
}g&&((n=!u&&n)&&q--,b&&x.push(n))
}q+=D;
if(g&&D!==q){
for(v=0;
u=e[v];
v++)u(x,t,c,l);
if(b){
if(0<q)for(;
D--;
)!x[D]&&!t[D]&&(t[D]=ad.call(f));
t=Qa(t)
}pa.apply(f,t);
s&&!b&&0<t.length&&1<q+e.length&&G.uniqueSort(f)
}return s&&(xa=y,Ra=E),x
};
f=(m.el=0,g?Y(m):m);
n=bc(b,f)
}return n
};
if(X.querySelectorAll){
var dc,id=fb,jd=/'|\\/g,kd=/\=[\x20\t\r\n\f]*([^'"\]]*)[\x20\t\r\n\f]*\]/g,Z=[":focus"],Ta=[":active",":focus"],Ua=W.matchesSelector||W.mozMatchesSelector||W.webkitMatchesSelector||W.oMatchesSelector||
W.msMatchesSelector;
da(function(b){
b.innerHTML="<select><option selected=''></option></select>";
b.querySelectorAll("[selected]").length||Z.push("\\[[\\x20\\t\\r\\n\\f]*(?:checked|disabled|ismap|multiple|readonly|selected|value)");
b.querySelectorAll(":checked").length||Z.push(":checked")
});
da(function(b){
b.innerHTML="<p test=''></p>";
b.querySelectorAll("[test^='']").length&&Z.push("[*^$]=[\\x20\\t\\r\\n\\f]*(?:\"\"|'')");
b.innerHTML="<input type='hidden'/>";
b.querySelectorAll(":enabled").length||Z.push(":enabled",
":disabled")
});
Z=RegExp(Z.join("|"));
fb=function(b,c,f,e,d){
if(!e&&!d&&(!Z||!Z.test(b))){
var n,g,p=!0,m=O;
g=c;
n=9===c.nodeType&&b;
if(1===c.nodeType&&"object"!==c.nodeName.toLowerCase()){
n=Pa(b);
(p=c.getAttribute("id"))?m=p.replace(jd,"\\$&"):c.setAttribute("id",m);
m="[id='"+m+"'] ";
for(g=n.length;
g--;
)n[g]=m+n[g].join("");
g=lb.test(b)&&c.parentNode||c;
n=n.join(",")
}if(n)try{
return pa.apply(f,qa.call(g.querySelectorAll(n),0)),f
}catch(u){

}finally{
p||c.removeAttribute("id")
}
}return id(b,c,f,e,d)
};
Ua&&
(da(function(b){
dc=Ua.call(b,"div");
try{
Ua.call(b,"[test!='']:sizzle"),Ta.push("!=",qb)
}catch(c){

}
}),Ta=RegExp(Ta.join("|")),G.matchesSelector=function(b,c){
c=c.replace(kd,"='$1']");
if(!La(b)&&!Ta.test(c)&&(!Z||!Z.test(c)))try{
var f=Ua.call(b,c);
if(f||dc||b.document&&11!==b.document.nodeType)return f
}catch(e){

}return 0<G(c,null,null,[b]).length
})
}H.pseudos.nth=H.pseudos.eq;
H.filters=Zb.prototype=H.pseudos;
H.setFilters=new Zb;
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
var c,f,d,n,g,p,m=this;
if("string"!=typeof b)return e(b).filter(function(){
c=0;
for(f=m.length;
c<f;
c++)if(e.contains(m[c],this))return!0
});
p=this.pushStack("","find",b);
c=0;
for(f=this.length;
c<f;
c++)if(d=p.length,e.find(b,this[c],p),0<c)for(n=d;
n<p.length;
n++)for(g=
0;
g<d;
g++)if(p[g]===p[n]){
p.splice(n--,1);
break
}return p
},has:function(b){
var c,f=e(b,this),d=f.length;
return this.filter(function(){
for(c=0;
c<d;
c++)if(e.contains(this,f[c]))return!0
})
},not:function(b){
return this.pushStack(x(this,b,!1),"not",b)
},filter:function(b){
return this.pushStack(x(this,b,!0),"filter",b)
},is:function(b){
return!!b&&("string"==typeof b?ec.test(b)?0<=e(b,this.context).index(this[0]):0<e.filter(b,this).length:0<this.filter(b).length)
},closest:function(b,c){
for(var f,d=0,n=this.length,
g=[],p=ec.test(b)||"string"!=typeof b?e(b,c||this.context):0;
d<n;
d++)for(f=this[d];
f&&f.ownerDocument&&f!==c&&11!==f.nodeType;
){
if(p?-1<p.index(f):e.find.matchesSelector(f,b)){
g.push(f);
break
}f=f.parentNode
}return g=1<g.length?e.unique(g):g,this.pushStack(g,"closest",b)
},index:function(b){
return b?"string"==typeof b?e.inArray(this[0],e(b)):e.inArray(b.jquery?b[0]:b,this):this[0]&&this[0].parentNode?this.prevAll().length:-1
},add:function(b,c){
var f="string"==typeof b?e(b,c):e.makeArray(b&&b.nodeType?
[b]:b),d=e.merge(this.get(),f);
return this.pushStack(y(f[0])||y(d[0])?d:e.unique(d))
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
},parentsUntil:function(b,c,f){
return e.dir(b,"parentNode",f)
},next:function(b){
return t(b,"nextSibling")
},prev:function(b){
return t(b,"previousSibling")
},nextAll:function(b){
return e.dir(b,
"nextSibling")
},prevAll:function(b){
return e.dir(b,"previousSibling")
},nextUntil:function(b,c,f){
return e.dir(b,"nextSibling",f)
},prevUntil:function(b,c,f){
return e.dir(b,"previousSibling",f)
},siblings:function(b){
return e.sibling((b.parentNode||{

}).firstChild,b)
},children:function(b){
return e.sibling(b.firstChild)
},contents:function(b){
return e.nodeName(b,"iframe")?b.contentDocument||b.contentWindow.document:e.merge([],b.childNodes)
}
},function(b,c){
e.fn[b]=function(f,d){
var n=e.map(this,c,f);
return ld.test(b)||
(d=f),d&&"string"==typeof d&&(n=e.filter(d,n)),n=1<this.length&&!nd[b]?e.unique(n):n,1<this.length&&md.test(b)&&(n=n.reverse()),this.pushStack(n,b,aa.call(arguments).join(","))
}
});
e.extend({
filter:function(b,c,f){
return f&&(b=":not("+b+")"),1===c.length?e.find.matchesSelector(c[0],b)?[c[0]]:[]:e.find.matches(b,c)
},dir:function(b,d,f){
var n=[];
for(b=b[d];
b&&9!==b.nodeType&&(f===c||1!==b.nodeType||!e(b).is(f));
)1===b.nodeType&&n.push(b),b=b[d];
return n
},sibling:function(b,c){
for(var f=[];
b;
b=b.nextSibling)1===
b.nodeType&&b!==c&&f.push(b);
return f
}
});
var xb="abbr|article|aside|audio|bdi|canvas|data|datalist|details|figcaption|figure|footer|header|hgroup|mark|meter|nav|output|progress|section|summary|time|video",od=/ jQuery\d+="(?:null|\d+)"/g,rb=/^\s+/,fc=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([\w:]+)[^>]*)\/>/gi,gc=/<([\w:]+)/,pd=/<tbody/i,qd=/<|&#?\w+;
/,rd=/<(?:script|style|link)/i,sd=/<(?:script|object|embed|option|style)/i,sb=RegExp("<(?:"+xb+")[\\s/>]","i"),yb=/^(?:checkbox|radio)$/,
hc=/checked\s*(?:[^=]|=\s*.checked.)/i,td=/\/(java|ecma)script/i,ud=/^\s*<!(?:\[CDATA\[|\-\-)|[\]\-]{
2
}>\s*$/g,V={
option:[1,"<select multiple='multiple'>","</select>"],legend:[1,"<fieldset>","</fieldset>"],thead:[1,"<table>","</table>"],tr:[2,"<table><tbody>","</tbody></table>"],td:[3,"<table><tbody><tr>","</tr></tbody></table>"],col:[2,"<table><tbody></tbody><colgroup>","</colgroup></table>"],area:[1,"<map>","</map>"],_default:[0,"",""]
},ic=s(C),tb=ic.appendChild(C.createElement("div"));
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
var c=e(this),f=c.contents();
f.length?f.wrapAll(b):c.append(b)
})
},wrap:function(b){
var c=e.isFunction(b);
return this.each(function(f){
e(this).wrapAll(c?b.call(this,f):b)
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
if(!y(this[0]))return this.domManip(arguments,!1,function(b){
this.parentNode.insertBefore(b,this)
});
if(arguments.length){
var b=e.clean(arguments);
return this.pushStack(e.merge(b,
this),"before",this.selector)
}
},after:function(){
if(!y(this[0]))return this.domManip(arguments,!1,function(b){
this.parentNode.insertBefore(b,this.nextSibling)
});
if(arguments.length){
var b=e.clean(arguments);
return this.pushStack(e.merge(this,b),"after",this.selector)
}
},remove:function(b,c){
for(var f,d=0;
null!=(f=this[d]);
d++)if(!b||e.filter(b,[f]).length)!c&&1===f.nodeType&&(e.cleanData(f.getElementsByTagName("*")),e.cleanData([f])),f.parentNode&&f.parentNode.removeChild(f);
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
var l=this[0]||{

},d=0,n=this.length;
if(b===c)return 1===l.nodeType?l.innerHTML.replace(od,""):c;
if("string"==typeof b&&!rd.test(b)&&(e.support.htmlSerialize||!sb.test(b))&&(e.support.leadingWhitespace||!rb.test(b))&&
!V[(gc.exec(b)||["",""])[1].toLowerCase()]){
b=b.replace(fc,"<$1></$2>");
try{
for(;
d<n;
d++)l=this[d]||{

},1===l.nodeType&&(e.cleanData(l.getElementsByTagName("*")),l.innerHTML=b);
l=0
}catch(g){

}
}l&&this.empty().append(b)
},null,b,arguments.length)
},replaceWith:function(b){
return y(this[0])?this.length?this.pushStack(e(e.isFunction(b)?b():b),"replaceWith",b):this:e.isFunction(b)?this.each(function(c){
var f=e(this),d=f.html();
f.replaceWith(b.call(this,c,d))
}):("string"!=typeof b&&(b=e(b).detach()),this.each(function(){
var c=
this.nextSibling,f=this.parentNode;
e(this).remove();
c?e(c).before(b):e(f).append(b)
}))
},detach:function(b){
return this.remove(b,!0)
},domManip:function(b,d,f){
b=[].concat.apply([],b);
var n,g,p,r=0,m=b[0],u=[],t=this.length;
if(!e.support.checkClone&&1<t&&"string"==typeof m&&hc.test(m))return this.each(function(){
e(this).domManip(b,d,f)
});
if(e.isFunction(m))return this.each(function(n){
var g=e(this);
b[0]=m.call(this,n,d?g.html():c);
g.domManip(b,d,f)
});
if(this[0]){
n=e.buildFragment(b,this,u);
p=n.fragment;

g=p.firstChild;
1===p.childNodes.length&&(p=g);
if(g){
d=d&&e.nodeName(g,"tr");
for(n=n.cacheable||t-1;
r<t;
r++)f.call(d&&e.nodeName(this[r],"table")?this[r].getElementsByTagName("tbody")[0]||this[r].appendChild(this[r].ownerDocument.createElement("tbody")):this[r],r===n?p:e.clone(p,!0,!0))
}p=g=null;
u.length&&e.each(u,function(b,c){
c.src?e.ajax?e.ajax({
url:c.src,type:"GET",dataType:"script",async:!1,global:!1,"throws":!0
}):e.error("no ajax"):e.globalEval((c.text||c.textContent||c.innerHTML||"").replace(ud,
""));
c.parentNode&&c.parentNode.removeChild(c)
})
}return this
}
});
e.buildFragment=function(b,d,f){
var n,g,p,r=b[0];
return d=d||C,d=!d.nodeType&&d[0]||d,d=d.ownerDocument||d,1===b.length&&"string"==typeof r&&512>r.length&&d===C&&"<"===r.charAt(0)&&!sd.test(r)&&(e.support.checkClone||!hc.test(r))&&(e.support.html5Clone||!sb.test(r))&&(g=!0,n=e.fragments[r],p=n!==c),n||(n=d.createDocumentFragment(),e.clean(b,d,n,f),g&&(e.fragments[r]=p&&n)),{
fragment:n,cacheable:g
}
};
e.fragments={

};
e.each({
appendTo:"append",
prependTo:"prepend",insertBefore:"before",insertAfter:"after",replaceAll:"replaceWith"
},function(b,c){
e.fn[b]=function(f){
var d,n=0,g=[];
f=e(f);
var p=f.length;
d=1===this.length&&this[0].parentNode;
if((null==d||d&&11===d.nodeType&&1===d.childNodes.length)&&1===p)return f[c](this[0]),this;
for(;
n<p;
n++)d=(0<n?this.clone(!0):this).get(),e(f[n])[c](d),g=g.concat(d);
return this.pushStack(g,b,f.selector)
}
});
e.extend({
clone:function(b,c,f){
var d,g,m,r;
e.support.html5Clone||e.isXMLDoc(b)||!sb.test("<"+b.nodeName+
">")?r=b.cloneNode(!0):(tb.innerHTML=b.outerHTML,tb.removeChild(r=tb.firstChild));
if((!e.support.noCloneEvent||!e.support.noCloneChecked)&&(1===b.nodeType||11===b.nodeType)&&!e.isXMLDoc(b)){
n(b,r);
d=p(b);
g=p(r);
for(m=0;
d[m];
++m)g[m]&&n(d[m],g[m])
}if(c&&(A(b,r),f)){
d=p(b);
g=p(r);
for(m=0;
d[m];
++m)A(d[m],g[m])
}return r
},clean:function(b,c,f,d){
var n,g,p,m,t,q,x,E=c===C&&ic,A=[];
if(!c||"undefined"==typeof c.createDocumentFragment)c=C;
for(n=0;
null!=(p=b[n]);
n++)if("number"==typeof p&&(p+=""),p){
if("string"==
typeof p)if(qd.test(p)){
E=E||s(c);
q=c.createElement("div");
E.appendChild(q);
p=p.replace(fc,"<$1></$2>");
g=(gc.exec(p)||["",""])[1].toLowerCase();
m=V[g]||V._default;
t=m[0];
for(q.innerHTML=m[1]+p+m[2];
t--;
)q=q.lastChild;
if(!e.support.tbody){
t=pd.test(p);
m="table"===g&&!t?q.firstChild&&q.firstChild.childNodes:"<table>"===m[1]&&!t?q.childNodes:[];
for(g=m.length-1;
0<=g;
--g)e.nodeName(m[g],"tbody")&&!m[g].childNodes.length&&m[g].parentNode.removeChild(m[g])
}!e.support.leadingWhitespace&&rb.test(p)&&q.insertBefore(c.createTextNode(rb.exec(p)[0]),
q.firstChild);
p=q.childNodes;
q.parentNode.removeChild(q)
}else p=c.createTextNode(p);
p.nodeType?A.push(p):e.merge(A,p)
}q&&(p=q=E=null);
if(!e.support.appendChecked)for(n=0;
null!=(p=A[n]);
n++)e.nodeName(p,"input")?u(p):"undefined"!=typeof p.getElementsByTagName&&e.grep(p.getElementsByTagName("input"),u);
if(f){
b=function(b){
if(!b.type||td.test(b.type))return d?d.push(b.parentNode?b.parentNode.removeChild(b):b):f.appendChild(b)
};
for(n=0;
null!=(p=A[n]);
n++)if(!e.nodeName(p,"script")||!b(p))f.appendChild(p),
"undefined"!=typeof p.getElementsByTagName&&(x=e.grep(e.merge([],p.getElementsByTagName("script")),b),A.splice.apply(A,[n+1,0].concat(x)),n+=x.length)
}return A
},cleanData:function(b,c){
for(var f,d,n,g,p=0,m=e.expando,u=e.cache,t=e.support.deleteExpando,q=e.event.special;
null!=(n=b[p]);
p++)if(c||e.acceptData(n))if(f=(d=n[m])&&u[d]){
if(f.events)for(g in f.events)q[g]?e.event.remove(n,g):e.removeEvent(n,g,f.handle);
u[d]&&(delete u[d],t?delete n[m]:n.removeAttribute?n.removeAttribute(m):n[m]=null,e.deletedIds.push(d))
}
}
});

var Va,ea;
e.uaMatch=function(b){
b=b.toLowerCase();
b=/(chrome)[ \/]([\w.]+)/.exec(b)||/(webkit)[ \/]([\w.]+)/.exec(b)||/(opera)(?:.*version|)[ \/]([\w.]+)/.exec(b)||/(msie) ([\w.]+)/.exec(b)||0>b.indexOf("compatible")&&/(mozilla)(?:.*? rv:([\w.]+)|)/.exec(b)||[];
return{
browser:b[1]||"",version:b[2]||"0"
}
};
Va=e.uaMatch(Ac.userAgent);
ea={

};
Va.browser&&(ea[Va.browser]=!0,ea.version=Va.version);
ea.chrome?ea.webkit=!0:ea.webkit&&(ea.safari=!0);
e.browser=ea;
e.sub=function(){
function b(c,e){
return new b.fn.init(c,
e)
}e.extend(!0,b,this);
b.superclass=this;
b.fn=b.prototype=this();
b.fn.constructor=b;
b.sub=this.sub;
b.fn.init=function(f,d){
return d&&d instanceof e&&!(d instanceof b)&&(d=b(d)),e.fn.init.call(this,f,d,c)
};
b.fn.init.prototype=b.fn;
var c=b(C);
return b
};
var R,ma,na,ub=/alpha\([^)]*\)/i,vd=/opacity=([^)]*)/,wd=/^(top|right|bottom|left)$/,xd=/^(none|table(?!-c[ea]).+)/,jc=/^margin/,wc=RegExp("^("+Fa+")(.*)$","i"),za=RegExp("^("+Fa+")(?!px)[a-z%]+$","i"),yd=RegExp("^([-+])=("+Fa+")","i"),Za={

},zd={
position:"absolute",
visibility:"hidden",display:"block"
},kc={
letterSpacing:0,fontWeight:400
},fa=["Top","Right","Bottom","Left"],zb=["Webkit","O","Moz","ms"],Ad=e.fn.toggle;
e.fn.extend({
css:function(b,d){
return e.access(this,function(b,l,d){
return d!==c?e.style(b,l,d):e.css(b,l)
},b,d,1<arguments.length)
},show:function(){
return M(this,!0)
},hide:function(){
return M(this)
},toggle:function(b,c){
var f="boolean"==typeof b;
return e.isFunction(b)&&e.isFunction(c)?Ad.apply(this,arguments):this.each(function(){
(f?b:N(this))?e(this).show():
e(this).hide()
})
}
});
e.extend({
cssHooks:{
opacity:{
get:function(b,c){
if(c){
var e=R(b,"opacity");
return""===e?"1":e
}
}
}
},cssNumber:{
fillOpacity:!0,fontWeight:!0,lineHeight:!0,opacity:!0,orphans:!0,widows:!0,zIndex:!0,zoom:!0
},cssProps:{
"float":e.support.cssFloat?"cssFloat":"styleFloat"
},style:function(b,d,f,n){
if(b&&!(3===b.nodeType||8===b.nodeType||!b.style)){
var g,p,m,u=e.camelCase(d),t=b.style;
d=e.cssProps[u]||(e.cssProps[u]=E(t,u));
m=e.cssHooks[d]||e.cssHooks[u];
if(f===c)return m&&"get"in m&&(g=m.get(b,
!1,n))!==c?g:t[d];
p=typeof f;
"string"===p&&(g=yd.exec(f))&&(f=(g[1]+1)*g[2]+parseFloat(e.css(b,d)),p="number");
if(!(null==f||"number"===p&&isNaN(f)))if("number"===p&&!e.cssNumber[u]&&(f+="px"),!m||!("set"in m)||(f=m.set(b,f,n))!==c)try{
t[d]=f
}catch(q){

}
}
},css:function(b,d,f,n){
var g,p,m,u=e.camelCase(d);
return d=e.cssProps[u]||(e.cssProps[u]=E(b.style,u)),m=e.cssHooks[d]||e.cssHooks[u],m&&"get"in m&&(g=m.get(b,!0,n)),g===c&&(g=R(b,d)),"normal"===g&&d in kc&&(g=kc[d]),f||n!==c?(p=parseFloat(g),f||
e.isNumeric(p)?p||0:g):g
},swap:function(b,c,e){
var d,n={

};
for(d in c)n[d]=b.style[d],b.style[d]=c[d];
e=e.call(b);
for(d in c)b.style[d]=n[d];
return e
}
});
b.getComputedStyle?R=function(c,d){
var f,n,g,p,m=b.getComputedStyle(c,null),u=c.style;
return m&&(f=m[d],""===f&&!e.contains(c.ownerDocument,c)&&(f=e.style(c,d)),za.test(f)&&jc.test(d)&&(n=u.width,g=u.minWidth,p=u.maxWidth,u.minWidth=u.maxWidth=u.width=f,f=m.width,u.width=n,u.minWidth=g,u.maxWidth=p)),f
}:C.documentElement.currentStyle&&(R=function(b,
c){
var e,d,n=b.currentStyle&&b.currentStyle[c],g=b.style;
return null==n&&g&&g[c]&&(n=g[c]),za.test(n)&&!wd.test(c)&&(e=g.left,d=b.runtimeStyle&&b.runtimeStyle.left,d&&(b.runtimeStyle.left=b.currentStyle.left),g.left="fontSize"===c?"1em":n,n=g.pixelLeft+"px",g.left=e,d&&(b.runtimeStyle.left=d)),""===n?"auto":n
});
e.each(["height","width"],function(b,c){
e.cssHooks[c]={
get:function(b,l,d){
if(l)return 0===b.offsetWidth&&xd.test(R(b,"display"))?e.swap(b,zd,function(){
return L(b,c,d)
}):L(b,c,d)
},set:function(b,
l,d){
return F(b,l,d?Ya(b,c,d,e.support.boxSizing&&"border-box"===e.css(b,"boxSizing")):0)
}
}
});
e.support.opacity||(e.cssHooks.opacity={
get:function(b,c){
return vd.test((c&&b.currentStyle?b.currentStyle.filter:b.style.filter)||"")?0.01*parseFloat(RegExp.$1)+"":c?"1":""
},set:function(b,c){
var f=b.style,d=b.currentStyle,n=e.isNumeric(c)?"alpha(opacity="+100*c+")":"",g=d&&d.filter||f.filter||"";
f.zoom=1;
if(!(1<=c&&""===e.trim(g.replace(ub,""))&&f.removeAttribute&&(f.removeAttribute("filter"),d&&!d.filter)))f.filter=
ub.test(g)?g.replace(ub,n):g+" "+n
}
});
e(function(){
e.support.reliableMarginRight||(e.cssHooks.marginRight={
get:function(b,c){
return e.swap(b,{
display:"inline-block"
},function(){
if(c)return R(b,"marginRight")
})
}
});
!e.support.pixelPosition&&e.fn.position&&e.each(["top","left"],function(b,c){
e.cssHooks[c]={
get:function(b,l){
if(l){
var d=R(b,c);
return za.test(d)?e(b).position()[c]+"px":d
}
}
}
})
});
e.expr&&e.expr.filters&&(e.expr.filters.hidden=function(b){
return 0===b.offsetWidth&&0===b.offsetHeight||!e.support.reliableHiddenOffsets&&
"none"===(b.style&&b.style.display||R(b,"display"))
},e.expr.filters.visible=function(b){
return!e.expr.filters.hidden(b)
});
e.each({
margin:"",padding:"",border:"Width"
},function(b,c){
e.cssHooks[b+c]={
expand:function(e){
var d="string"==typeof e?e.split(" "):[e],n={

};
for(e=0;
4>e;
e++)n[b+fa[e]+c]=d[e]||d[e-2]||d[0];
return n
}
};
jc.test(b)||(e.cssHooks[b+c].set=F)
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
var f,n=[],g=function(b,c){
c=e.isFunction(c)?c():null==c?"":c;
n[n.length]=encodeURIComponent(b)+"="+encodeURIComponent(c)
};
d===c&&(d=e.ajaxSettings&&e.ajaxSettings.traditional);
if(e.isArray(b)||b.jquery&&!e.isPlainObject(b))e.each(b,function(){
g(this.name,this.value)
});
else for(f in b)Q(f,b[f],d,g);
return n.join("&").replace(Bd,"+")
};
var ra,la,Ed=/#.*$/,Fd=/^(.*?):[ \t]*([^\r\n]*)\r?$/mg,Gd=/^(?:GET|HEAD)$/,Hd=/^\/\//,mc=/\?/,Id=/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi,
Jd=/([?&])_=[^&]*/,nc=/^([\w\+\.\-]+:)(?:\/\/([^\/?#:]*)(?::(\d+)|)|)/,oc=e.fn.load,$a={

},pc={

},qc=["*/"]+["*"];
try{
la=zc.href
}catch(Sd){
la=C.createElement("a"),la.href="",la=la.href
}ra=nc.exec(la.toLowerCase())||[];
e.fn.load=function(b,d,f){
if("string"!=typeof b&&oc)return oc.apply(this,arguments);
if(!this.length)return this;
var n,g,p,m=this,u=b.indexOf(" ");
return 0<=u&&(n=b.slice(u,b.length),b=b.slice(0,u)),e.isFunction(d)?(f=d,d=c):d&&"object"==typeof d&&(g="POST"),e.ajax({
url:b,type:g,dataType:"html",
data:d,complete:function(b,c){
f&&m.each(f,p||[b.responseText,c,b])
}
}).done(function(b){
p=arguments;
m.html(n?e("<div>").append(b.replace(Id,"")).find(n):b)
}),this
};
e.each("ajaxStart ajaxStop ajaxComplete ajaxError ajaxSuccess ajaxSend".split(" "),function(b,c){
e.fn[c]=function(b){
return this.on(c,b)
}
});
e.each(["get","post"],function(b,d){
e[d]=function(b,l,n,g){
return e.isFunction(l)&&(g=g||n,n=l,l=c),e.ajax({
type:d,url:b,data:l,success:n,dataType:g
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
return c?ta(b,e.ajaxSettings):(c=b,b=e.ajaxSettings),ta(b,c),b
},ajaxSettings:{
url:la,isLocal:/^(?:about|app|app\-storage|.+\-extension|file|res|widget):$/.test(ra[1]),global:!0,type:"GET",contentType:"application/x-www-form-urlencoded;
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
function f(b,d,l,f){
var p,v,t,x,D,F=d;
if(2!==G){
G=2;
u&&clearTimeout(u);
m=c;
g=f||"";
I.readyState=0<b?4:0;
if(l){
x=s;
f=I;
var M,S,ba,L,J=x.contents,H=x.dataTypes,Q=x.responseFields;
for(S in Q)S in l&&(f[Q[S]]=l[S]);
for(;
"*"===H[0];
)H.shift(),
M===c&&(M=x.mimeType||f.getResponseHeader("content-type"));
if(M)for(S in J)if(J[S]&&J[S].test(M)){
H.unshift(S);
break
}if(H[0]in l)ba=H[0];
else{
for(S in l){
if(!H[0]||x.converters[S+" "+H[0]]){
ba=S;
break
}L||(L=S)
}ba=ba||L
}x=l=ba?(ba!==H[0]&&H.unshift(ba),l[ba]):void 0
}if(200<=b&&300>b||304===b)if(s.ifModified&&(D=I.getResponseHeader("Last-Modified"),D&&(e.lastModified[n]=D),D=I.getResponseHeader("Etag"),D&&(e.etag[n]=D)),304===b)F="notmodified",p=!0;
else{
var K;
a:{
p=s;
v=x;
var O,F=p.dataTypes.slice();

l=F[0];
M={

};
S=0;
p.dataFilter&&(v=p.dataFilter(v,p.dataType));
if(F[1])for(K in p.converters)M[K.toLowerCase()]=p.converters[K];
for(;
t=F[++S];
)if("*"!==t){
if("*"!==l&&l!==t){
K=M[l+" "+t]||M["* "+t];
if(!K)for(O in M)if(D=O.split(" "),D[1]===t&&(K=M[l+" "+D[0]]||M["* "+D[0]])){
!0===K?K=M[O]:!0!==M[O]&&(t=D[0],F.splice(S--,0,t));
break
}if(!0!==K)if(K&&p["throws"])v=K(v);
else try{
v=K(v)
}catch(P){
K={
state:"parsererror",error:K?P:"No conversion from "+l+" to "+t
};
break a
}
}l=t
}K={
state:"success",data:v
}
}p=
K;
F=p.state;
v=p.data;
t=p.error;
p=!t
}else if(t=F,!F||b)F="error",0>b&&(b=0);
I.status=b;
I.statusText=(d||F)+"";
p?y.resolveWith(E,[v,F,I]):y.rejectWith(E,[I,F,t]);
I.statusCode(C);
C=c;
q&&A.trigger("ajax"+(p?"Success":"Error"),[I,s,p?v:t]);
N.fireWith(E,[I,F]);
q&&(A.trigger("ajaxComplete",[I,s]),--e.active||e.event.trigger("ajaxStop"))
}
}"object"==typeof b&&(d=b,b=c);
d=d||{

};
var n,g,p,m,u,t,q,x,s=e.ajaxSetup({

},d),E=s.context||s,A=E!==s&&(E.nodeType||E instanceof e)?e(E):e.event,y=e.Deferred(),N=e.Callbacks("once memory"),
C=s.statusCode||{

},F={

},M={

},G=0,L="canceled",I={
readyState:0,setRequestHeader:function(b,c){
if(!G){
var e=b.toLowerCase();
b=M[e]=M[e]||b;
F[b]=c
}return this
},getAllResponseHeaders:function(){
return 2===G?g:null
},getResponseHeader:function(b){
var e;
if(2===G){
if(!p)for(p={

};
e=Fd.exec(g);
)p[e[1].toLowerCase()]=e[2];
e=p[b.toLowerCase()]
}return e===c?null:e
},overrideMimeType:function(b){
return G||(s.mimeType=b),this
},abort:function(b){
return b=b||L,m&&m.abort(b),f(0,b),this
}
};
y.promise(I);
I.success=I.done;

I.error=I.fail;
I.complete=N.add;
I.statusCode=function(b){
if(b){
var c;
if(2>G)for(c in b)C[c]=[C[c],b[c]];
else c=b[I.status],I.always(c)
}return this
};
s.url=((b||s.url)+"").replace(Ed,"").replace(Hd,ra[1]+"//");
s.dataTypes=e.trim(s.dataType||"*").toLowerCase().split(ga);
null==s.crossDomain&&(t=nc.exec(s.url.toLowerCase())||!1,s.crossDomain=t&&t.join(":")+(t[3]?"":"http:"===t[1]?80:443)!==ra.join(":")+(ra[3]?"":"http:"===ra[1]?80:443));
s.data&&s.processData&&"string"!=typeof s.data&&(s.data=e.param(s.data,
s.traditional));
oa($a,s,d,I);
if(2===G)return I;
q=s.global;
s.type=s.type.toUpperCase();
s.hasContent=!Gd.test(s.type);
q&&0===e.active++&&e.event.trigger("ajaxStart");
if(!s.hasContent&&(s.data&&(s.url+=(mc.test(s.url)?"&":"?")+s.data,delete s.data),n=s.url,!1===s.cache)){
t=e.now();
var J=s.url.replace(Jd,"$1_="+t);
s.url=J+(J===s.url?(mc.test(s.url)?"&":"?")+"_="+t:"")
}(s.data&&s.hasContent&&!1!==s.contentType||d.contentType)&&I.setRequestHeader("Content-Type",s.contentType);
s.ifModified&&(n=n||s.url,
e.lastModified[n]&&I.setRequestHeader("If-Modified-Since",e.lastModified[n]),e.etag[n]&&I.setRequestHeader("If-None-Match",e.etag[n]));
I.setRequestHeader("Accept",s.dataTypes[0]&&s.accepts[s.dataTypes[0]]?s.accepts[s.dataTypes[0]]+("*"!==s.dataTypes[0]?", "+qc+";
 q=0.01":""):s.accepts["*"]);
for(x in s.headers)I.setRequestHeader(x,s.headers[x]);
if(!s.beforeSend||!1!==s.beforeSend.call(E,I,s)&&2!==G){
L="abort";
for(x in{
success:1,error:1,complete:1
})I[x](s[x]);
if(m=oa(pc,s,d,I)){
I.readyState=1;
q&&A.trigger("ajaxSend",
[I,s]);
s.async&&0<s.timeout&&(u=setTimeout(function(){
I.abort("timeout")
},s.timeout));
try{
G=1,m.send(F,f)
}catch(H){
if(2>G)f(-1,H);
else throw H;

}
}else f(-1,"No Transport");
return I
}return I.abort()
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
e.ajaxPrefilter("json jsonp",function(d,n,f){
var g,p,m,u=d.data,t=d.url,q=!1!==d.jsonp,s=q&&Wa.test(t),
x=q&&!s&&"string"==typeof u&&!(d.contentType||"").indexOf("application/x-www-form-urlencoded")&&Wa.test(u);
if("jsonp"===d.dataTypes[0]||s||x)return g=d.jsonpCallback=e.isFunction(d.jsonpCallback)?d.jsonpCallback():d.jsonpCallback,p=b[g],s?d.url=t.replace(Wa,"$1"+g):x?d.data=u.replace(Wa,"$1"+g):q&&(d.url+=(Kd.test(t)?"&":"?")+d.jsonp+"="+g),d.converters["script json"]=function(){
return m||e.error(g+" was not called"),m[0]
},d.dataTypes[0]="json",b[g]=function(){
m=arguments
},f.always(function(){
b[g]=
p;
d[g]&&(d.jsonpCallback=n.jsonpCallback,rc.push(g));
m&&e.isFunction(p)&&p(m[0]);
m=p=c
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
var e,d=
C.head||C.getElementsByTagName("head")[0]||C.documentElement;
return{
send:function(n,g){
e=C.createElement("script");
e.async="async";
b.scriptCharset&&(e.charset=b.scriptCharset);
e.src=b.url;
e.onload=e.onreadystatechange=function(b,l){
if(l||!e.readyState||/loaded|complete/.test(e.readyState))e.onload=e.onreadystatechange=null,d&&e.parentNode&&d.removeChild(e),e=c,l||g(200,"success")
};
d.insertBefore(e,d.firstChild)
},abort:function(){
e&&e.onload(0,1)
}
}
}
});
var sa,vb=b.ActiveXObject?function(){
for(var b in sa)sa[b](0,
1)
}:!1,Md=0;
e.ajaxSettings.xhr=b.ActiveXObject?function(){
var c;
if(!(c=!this.isLocal&&Ab()))a:{
try{
c=new b.ActiveXObject("Microsoft.XMLHTTP");
break a
}catch(e){

}c=void 0
}return c
}:Ab;
var wb=e.ajaxSettings.xhr();
e.extend(e.support,{
ajax:!!wb,cors:!!wb&&"withCredentials"in wb
});
e.support.ajax&&e.ajaxTransport(function(d){
if(!d.crossDomain||e.support.cors){
var n;
return{
send:function(f,g){
var p,m,u=d.xhr();
d.username?u.open(d.type,d.url,d.async,d.username,d.password):u.open(d.type,d.url,d.async);
if(d.xhrFields)for(m in d.xhrFields)u[m]=
d.xhrFields[m];
d.mimeType&&u.overrideMimeType&&u.overrideMimeType(d.mimeType);
!d.crossDomain&&!f["X-Requested-With"]&&(f["X-Requested-With"]="XMLHttpRequest");
try{
for(m in f)u.setRequestHeader(m,f[m])
}catch(t){

}u.send(d.hasContent&&d.data||null);
n=function(b,f){
var m,t,q,s,x;
try{
if(n&&(f||4===u.readyState))if(n=c,p&&(u.onreadystatechange=e.noop,vb&&delete sa[p]),f)4!==u.readyState&&u.abort();
else{
m=u.status;
q=u.getAllResponseHeaders();
s={

};
(x=u.responseXML)&&x.documentElement&&(s.xml=x);
try{
s.text=
u.responseText
}catch(E){

}try{
t=u.statusText
}catch(A){
t=""
}!m&&d.isLocal&&!d.crossDomain?m=s.text?200:404:1223===m&&(m=204)
}
}catch(D){
f||g(-1,D)
}s&&g(m,t,s,q)
};
d.async?4===u.readyState?setTimeout(n,0):(p=++Md,vb&&(sa||(sa={

},e(b).unload(vb)),sa[p]=n),u.onreadystatechange=n):n()
},abort:function(){
n&&n(0,1)
}
}
}
});
var Ba,Xa,Nd=/^(?:toggle|show|hide)$/,Od=RegExp("^(?:([-+])=|)("+Fa+")([a-z%]*)$","i"),Pd=/queueHooks$/,Ca=[function(b,c,d){
var n,g,p,m,u,t,q=this,s=b.style,x={

},E=[],A=b.nodeType&&N(b);
d.queue||
(u=e._queueHooks(b,"fx"),null==u.unqueued&&(u.unqueued=0,t=u.empty.fire,u.empty.fire=function(){
u.unqueued||t()
}),u.unqueued++,q.always(function(){
q.always(function(){
u.unqueued--;
e.queue(b,"fx").length||u.empty.fire()
})
}));
1===b.nodeType&&("height"in c||"width"in c)&&(d.overflow=[s.overflow,s.overflowX,s.overflowY],"inline"===e.css(b,"display")&&"none"===e.css(b,"float")&&(!e.support.inlineBlockNeedsLayout||"inline"===K(b.nodeName)?s.display="inline-block":s.zoom=1));
d.overflow&&(s.overflow="hidden",
e.support.shrinkWrapBlocks||q.done(function(){
s.overflow=d.overflow[0];
s.overflowX=d.overflow[1];
s.overflowY=d.overflow[2]
}));
for(n in c)g=c[n],Nd.exec(g)&&(delete c[n],g!==(A?"hide":"show")&&E.push(n));
if(g=E.length){
p=e._data(b,"fxshow")||e._data(b,"fxshow",{

});
A?e(b).show():q.done(function(){
e(b).hide()
});
q.done(function(){
var c;
e.removeData(b,"fxshow",!0);
for(c in x)e.style(b,c,x[c])
});
for(n=0;
n<g;
n++)c=E[n],m=q.createTween(c,A?p[c]:0),x[c]=p[c]||e.style(b,c),c in p||(p[c]=m.start,A&&(m.end=m.start,
m.start="width"===c||"height"===c?1:0))
}
}],ua={
"*":[function(b,c){
var d,n,g=this.createTween(b,c),p=Od.exec(c),m=g.cur(),u=+m||0,t=1,q=20;
if(p){
d=+p[2];
n=p[3]||(e.cssNumber[b]?"":"px");
if("px"!==n&&u){
u=e.css(g.elem,b,!0)||d||1;
do t=t||".5",u/=t,e.style(g.elem,b,u+n);
while(t!==(t=g.cur()/m)&&1!==t&&--q)
}g.unit=n;
g.start=u;
g.end=p[1]?u+(p[1]+1)*d:d
}return g
}]
};
e.Animation=e.extend(Cb,{
tweener:function(b,c){
e.isFunction(b)?(c=b,b=["*"]):b=b.split(" ");
for(var d,n=0,g=b.length;
n<g;
n++)d=b[n],ua[d]=ua[d]||
[],ua[d].unshift(c)
},prefilter:function(b,c){
c?Ca.unshift(b):Ca.push(b)
}
});
e.Tween=T;
T.prototype={
constructor:T,init:function(b,c,d,n,g,p){
this.elem=b;
this.prop=d;
this.easing=g||"swing";
this.options=c;
this.start=this.now=this.cur();
this.end=n;
this.unit=p||(e.cssNumber[d]?"":"px")
},cur:function(){
var b=T.propHooks[this.prop];
return b&&b.get?b.get(this):T.propHooks._default.get(this)
},run:function(b){
var c,d=T.propHooks[this.prop];
return this.options.duration?this.pos=c=e.easing[this.easing](b,this.options.duration*
b,0,1,this.options.duration):this.pos=c=b,this.now=(this.end-this.start)*c+this.start,this.options.step&&this.options.step.call(this.elem,this.now,this),d&&d.set?d.set(this):T.propHooks._default.set(this),this
}
};
T.prototype.init.prototype=T.prototype;
T.propHooks={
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
T.propHooks.scrollTop=T.propHooks.scrollLeft={
set:function(b){
b.elem.nodeType&&b.elem.parentNode&&(b.elem[b.prop]=b.now)
}
};
e.each(["toggle","show","hide"],function(b,c){
var d=e.fn[c];
e.fn[c]=function(n,g,p){
return null==n||"boolean"==typeof n||!b&&e.isFunction(n)&&e.isFunction(g)?d.apply(this,arguments):this.animate(Da(c,!0),n,g,p)
}
});
e.fn.extend({
fadeTo:function(b,c,d,e){
return this.filter(N).css("opacity",
0).show().end().animate({
opacity:c
},b,d,e)
},animate:function(b,c,d,n){
var g=e.isEmptyObject(b),p=e.speed(c,d,n);
c=function(){
var c=Cb(this,e.extend({

},b),p);
g&&c.stop(!0)
};
return g||!1===p.queue?this.each(c):this.queue(p.queue,c)
},stop:function(b,d,f){
var n=function(b){
var c=b.stop;
delete b.stop;
c(f)
};
return"string"!=typeof b&&(f=d,d=b,b=c),d&&!1!==b&&this.queue(b||"fx",[]),this.each(function(){
var c=!0,d=null!=b&&b+"queueHooks",g=e.timers,p=e._data(this);
if(d)p[d]&&p[d].stop&&n(p[d]);
else for(d in p)p[d]&&
p[d].stop&&Pd.test(d)&&n(p[d]);
for(d=g.length;
d--;
)g[d].elem===this&&(null==b||g[d].queue===b)&&(g[d].anim.stop(f),c=!1,g.splice(d,1));
(c||!f)&&e.dequeue(this,b)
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
var n=b&&"object"==typeof b?e.extend({

},b):{
complete:d||!d&&c||e.isFunction(b)&&b,duration:b,
easing:d&&c||c&&!e.isFunction(c)&&c
};
n.duration=e.fx.off?0:"number"==typeof n.duration?n.duration:n.duration in e.fx.speeds?e.fx.speeds[n.duration]:e.fx.speeds._default;
if(null==n.queue||!0===n.queue)n.queue="fx";
return n.old=n.complete,n.complete=function(){
e.isFunction(n.old)&&n.old.call(this);
n.queue&&e.dequeue(this,n.queue)
},n
};
e.easing={
linear:function(b){
return b
},swing:function(b){
return 0.5-Math.cos(b*Math.PI)/2
}
};
e.timers=[];
e.fx=T.prototype.init;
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
var d,f,n,g,p,m,u,t={
top:0,left:0
},q=this[0],s=q&&q.ownerDocument;
if(s)return(f=s.body)===q?e.offset.bodyOffset(q):(d=s.documentElement,e.contains(d,q)?("undefined"!=typeof q.getBoundingClientRect&&(t=q.getBoundingClientRect()),n=Db(s),g=d.clientTop||f.clientTop||0,p=d.clientLeft||f.clientLeft||0,m=n.pageYOffset||d.scrollTop,u=n.pageXOffset||d.scrollLeft,{
top:t.top+m-g,left:t.left+u-p
}):t)
};
e.offset={
bodyOffset:function(b){
var c=b.offsetTop,
d=b.offsetLeft;
return e.support.doesNotIncludeMarginInBodyOffset&&(c+=parseFloat(e.css(b,"marginTop"))||0,d+=parseFloat(e.css(b,"marginLeft"))||0),{
top:c,left:d
}
},setOffset:function(b,c,d){
var n=e.css(b,"position");
"static"===n&&(b.style.position="relative");
var g=e(b),p=g.offset(),m=e.css(b,"top"),u=e.css(b,"left"),t={

},q={

},s,x;
("absolute"===n||"fixed"===n)&&-1<e.inArray("auto",[m,u])?(q=g.position(),s=q.top,x=q.left):(s=parseFloat(m)||0,x=parseFloat(u)||0);
e.isFunction(c)&&(c=c.call(b,d,p));
null!=
c.top&&(t.top=c.top-p.top+s);
null!=c.left&&(t.left=c.left-p.left+x);
"using"in c?c.using.call(b,t):g.css(t)
}
};
e.fn.extend({
position:function(){
if(this[0]){
var b=this[0],c=this.offsetParent(),d=this.offset(),n=sc.test(c[0].nodeName)?{
top:0,left:0
}:c.offset();
return d.top-=parseFloat(e.css(b,"marginTop"))||0,d.left-=parseFloat(e.css(b,"marginLeft"))||0,n.top+=parseFloat(e.css(c[0],"borderTopWidth"))||0,n.left+=parseFloat(e.css(c[0],"borderLeftWidth"))||0,{
top:d.top-n.top,left:d.left-n.left
}
}
},offsetParent:function(){
return this.map(function(){
for(var b=
this.offsetParent||C.body;
b&&!sc.test(b.nodeName)&&"static"===e.css(b,"position");
)b=b.offsetParent;
return b||C.body
})
}
});
e.each({
scrollLeft:"pageXOffset",scrollTop:"pageYOffset"
},function(b,d){
var f=/Y/.test(d);
e.fn[b]=function(n){
return e.access(this,function(b,n,l){
var g=Db(b);
if(l===c)return g?d in g?g[d]:g.document.documentElement[n]:b[n];
g?g.scrollTo(f?e(g).scrollLeft():l,f?l:e(g).scrollTop()):b[n]=l
},b,n,arguments.length,null)
}
});
e.each({
Height:"height",Width:"width"
},function(b,d){
e.each({
padding:"inner"+
b,content:d,"":"outer"+b
},function(f,n){
e.fn[n]=function(n,g){
var p=arguments.length&&(f||"boolean"!=typeof n),m=f||(!0===n||!0===g?"margin":"border");
return e.access(this,function(d,f,n){
var g;
return e.isWindow(d)?d.document.documentElement["client"+b]:9===d.nodeType?(g=d.documentElement,Math.max(d.body["scroll"+b],g["scroll"+b],d.body["offset"+b],g["offset"+b],g["client"+b])):n===c?e.css(d,f,n,m):e.style(d,f,n,m)
},d,p?n:c,p,null)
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
var g=c[d].split("=");
if(decodeURIComponent(g[0])==b)return decodeURIComponent(g[1])
}
}this.jukebox={

};

jukebox.Player=function(b,c){
this.id=++jukebox.__jukeboxId;
this.origin=c||null;
this.settings={

};
for(var d in this.defaults)this.settings[d]=this.defaults[d];
if("[object Object]"===Object.prototype.toString.call(b))for(var g in b)this.settings[g]=b[g];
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

},g;
jukebox.Manager&&void 0!==jukebox.Manager.features&&(d=jukebox.Manager.features);
if(!0===d.html5audio){
this.context=new Audio;
this.context.src=this.resource;
if(null===this.origin){
var m=function(c){
b.__addToManager(c)
};

this.context.addEventListener("canplaythrough",m,!0);
window.setTimeout(function(){
b.context.removeEventListener("canplaythrough",m,!0);
m("timeout")
},c.timeout)
}this.context.autobuffer=!0;
this.context.preload=!0;
for(g in this.HTML5API)this[g]=this.HTML5API[g];
1<d.channels?!0===c.autoplay?this.context.autoplay=!0:void 0!==c.spritemap[c.autoplay]&&this.play(c.autoplay):1===d.channels&&void 0!==c.spritemap[c.autoplay]&&(this.backgroundMusic=c.spritemap[c.autoplay],this.backgroundMusic.started=Date.now?
Date.now():+new Date,this.play(c.autoplay));
1==d.channels&&!0!==c.canPlayBackground&&(window.addEventListener("pagehide",function(){
null!==b.isPlaying&&(b.pause(),b.__wasAutoPaused=!0)
}),window.addEventListener("pageshow",function(){
b.__wasAutoPaused&&(b.resume(),delete b._wasAutoPaused)
}))
}else if(!0===d.flashaudio){
for(g in this.FLASHAPI)this[g]=this.FLASHAPI[g];
d=["id=jukebox-flashstream-"+this.id,"autoplay="+c.autoplay,"file="+window.encodeURIComponent(this.resource)];
this.__initFlashContext(d);

!0===c.autoplay?this.play(0):c.spritemap[c.autoplay]&&this.play(c.autoplay)
}else throw"Your Browser does not support Flash Audio or HTML5 Audio.";

},__initFlashContext:function(b){
var c,d=this.settings.flashMediaElement,g,m={
flashvars:b.join("&"),quality:"high",bgcolor:"#000000",wmode:"transparent",allowscriptaccess:"always",allowfullscreen:"true"
};
if(navigator.userAgent.match(/MSIE/)){
c=document.createElement("div");
document.getElementsByTagName("body")[0].appendChild(c);
var q=document.createElement("object");

q.id="jukebox-flashstream-"+this.id;
q.setAttribute("type","application/x-shockwave-flash");
q.setAttribute("classid","clsid:d27cdb6e-ae6d-11cf-96b8-444553540000");
q.setAttribute("width","0");
q.setAttribute("height","0");
m.movie=d+"?x="+(Date.now?Date.now():+new Date);
m.flashvars=b.join("&amp;
");
for(g in m)b=document.createElement("param"),b.setAttribute("name",g),b.setAttribute("value",m[g]),q.appendChild(b);
c.outerHTML=q.outerHTML;
this.context=document.getElementById("jukebox-flashstream-"+this.id)
}else{
c=
document.createElement("embed");
c.id="jukebox-flashstream-"+this.id;
c.setAttribute("type","application/x-shockwave-flash");
c.setAttribute("width","100");
c.setAttribute("height","100");
m.play=!1;
m.loop=!1;
m.src=d+"?x="+(Date.now?Date.now():+new Date);
for(g in m)c.setAttribute(g,m[g]);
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
var d=this.settings.spritemap,g;
if(void 0!==d[b])g=d[b].start;
else if("number"===typeof b){
g=b;
for(var m in d)if(g>=d[m].start&&g<=
d[m].end){
b=m;
break
}
}void 0!==g&&"[object Object]"===Object.prototype.toString.call(d[b])&&(this.isPlaying=this.settings.spritemap[b],this.context.play&&this.context.play(),this.wasReady=this.setCurrentTime(g))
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
d,g,m=0,q=c.length;
m<q;
m++)if(g=c[m].e,c[m].m.length&&"object"===typeof c[m].m)for(var y=0,t=c[m].m.length;
y<t;
y++)if(d=c[m].m[y],""!==b.canPlayType(d)){
this.codecs[g]=d;
break
}else this.codecs[g]||(this.codecs[g]=!1);
this.features.html5audio=!(!this.codecs.mp3&&!this.codecs.ogg&&!this.codecs.webm&&!this.codecs.wav);
this.features.channels=8;
b.volume=0.1337;
this.features.volume=!!(1E-4>Math.abs(b.volume-0.1337));
navigator.userAgent.match(/iPhone|iPod|iPad/i)&&(this.features.channels=1)
}this.features.flashaudio=
!!navigator.mimeTypes["application/x-shockwave-flash"]||!!navigator.plugins["Shockwave Flash"]||!1;
if(window.ActiveXObject)try{
new ActiveXObject("ShockwaveFlash.ShockwaveFlash.10"),this.features.flashaudio=!0
}catch(x){

}!0===this.settings.useFlash&&(this.features.flashaudio=!0);
!0===this.features.flashaudio&&!this.features.html5audio&&(this.codecs.mp3="audio/mp3",this.codecs.mpga="audio/mpeg",this.codecs.mp4="audio/mp4",this.codecs.m4a="audio/mp4",this.codecs["3gp"]="audio/3gpp",this.codecs.amr="audio/amr",
this.features.volume=!0,this.features.channels=1)
},__getPlayerById:function(b){
return this.__players&&void 0!==this.__players[b]?this.__players[b]:null
},__getClone:function(b,c){
for(var d in this.__clones){
var g=this.__clones[d];
if(null===g.isPlaying&&g.origin===b)return g
}if("[object Object]"===Object.prototype.toString.call(c)){
d={

};
for(var m in c)d[m]=c[m];
d.autoplay=!1;
m=new jukebox.Player(d,b);
m.isClone=!0;
m.wasReady=!1;
return this.__clones[m.id]=m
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
var g=b[c],m=g.match(/\.([^\.]*)$/)[1];

if(m&&this.codecs[m])return g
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

},c=null,d=!0,g=!1;
if("undefined"!==typeof AudioContext)c=new AudioContext;
else if("undefined"!==typeof webkitAudioContext)c=new webkitAudioContext;
else if("undefined"!==typeof Audio){
d=!1;
try{
new Audio
}catch(m){
g=!0
}
}else d=!1,g=!0;
if(d){
var q="undefined"===typeof c.createGain?c.createGainNode():c.createGain();
q.gain.value=1;
q.connect(c.destination)
}var y=function(){
this._volume=1;
this._muted=!1;
this.usingWebAudio=d;
this.noAudio=g;
this._howls=[]
};
y.prototype={
volume:function(b){
b=
parseFloat(b);
if(0<=b&&1>=b){
this._volume=b;
d&&(q.gain.value=b);
for(var c in this._howls)if(this._howls.hasOwnProperty(c)&&!1===this._howls[c]._webAudio)for(b=0;
b<this._howls[c]._audioNode.length;
b++)this._howls[c]._audioNode[b].volume=this._howls[c]._volume*this._volume;
return this
}return d?q.gain.value:this._volume
},mute:function(){
this._setMuted(!0);
return this
},unmute:function(){
this._setMuted(!1);
return this
},_setMuted:function(b){
this._muted=b;
d&&(q.gain.value=b?0:this._volume);
for(var c in this._howls)if(this._howls.hasOwnProperty(c)&&
!1===this._howls[c]._webAudio)for(var g=0;
g<this._howls[c]._audioNode.length;
g++)this._howls[c]._audioNode[g].muted=b
}
};
var t=new y,y=null;
if(!g)var y=new Audio,x={
mp3:!!y.canPlayType("audio/mpeg;
").replace(/^no$/,""),opus:!!y.canPlayType('audio/ogg;
 codecs="opus"').replace(/^no$/,""),ogg:!!y.canPlayType('audio/ogg;
 codecs="vorbis"').replace(/^no$/,""),wav:!!y.canPlayType('audio/wav;
 codecs="1"').replace(/^no$/,""),m4a:!!(y.canPlayType("audio/x-m4a;
")||y.canPlayType("audio/aac;
")).replace(/^no$/,
""),mp4:!!(y.canPlayType("audio/x-mp4;
")||y.canPlayType("audio/aac;
")).replace(/^no$/,""),weba:!!y.canPlayType('audio/webm;
 codecs="vorbis"').replace(/^no$/,"")
};
var s=function(b){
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
s.prototype={
load:function(){
var d=this,p=null;
if(!g){
for(var m=0;
m<d._urls.length;
m++){
var q,s;
if(d._format)q=d._format;
else if(s=d._urls[m].toLowerCase().split("?")[0],q=
(q=s.match(/.+\.([^?]+)(\?|$)/))&&2<=q.length?q:s.match(/data\:audio\/([^?]+);
/))q=q[1];
else{
d.on("loaderror");
return
}if(x[q]){
p=d._urls[m];
break
}
}if(p){
d._src=p;
if(d._webAudio){
var y=p;
if(y in b)d._duration=b[y].duration,A(d);
else{
var F=new XMLHttpRequest;
F.open("GET",y,!0);
F.responseType="arraybuffer";
F.onload=function(){
c.decodeAudioData(F.response,function(c){
c&&(b[y]=c,A(d,c))
},function(){
d.on("loaderror")
})
};
F.onerror=function(){
d._webAudio&&(d._buffer=!0,d._webAudio=!1,d._audioNode=[],delete d._gainNode,
d.load())
};
try{
F.send()
}catch(Ya){
F.onerror()
}
}
}else{
var L=new Audio;
d._audioNode.push(L);
L.src=p;
L._pos=0;
L.preload="auto";
L.volume=t._muted?0:d._volume*t.volume();
b[p]=d;
var K=function(){
d._duration=Math.ceil(10*L.duration)/10;
0===Object.getOwnPropertyNames(d._sprite).length&&(d._sprite={
_default:[0,1E3*d._duration]
});
d._loaded||(d._loaded=!0,d.on("load"));
d._autoplay&&d.play();
L.removeEventListener("canplaythrough",K,!1)
};
L.addEventListener("canplaythrough",K,!1);
L.load()
}return d
}
}d.on("loaderror")
},
urls:function(b){
return b?(this.stop(),this._urls="string"===typeof b?[b]:b,this._loaded=!1,this.load(),this):this._urls
},play:function(d,g){
var m=this;
"function"===typeof d&&(g=d);
if(!d||"function"===typeof d)d="_default";
if(!m._loaded)return m.on("load",function(){
m.play(d,g)
}),m;
if(!m._sprite[d])return"function"===typeof g&&g(),m;
m._inactiveNode(function(q){
q._sprite=d;
var s=0<q._pos?q._pos:m._sprite[d][0]/1E3,x=m._sprite[d][1]/1E3-q._pos,A=!(!m._loop&&!m._sprite[d][2]),y="string"===typeof g?g:
Math.round(Date.now()*Math.random())+"",L,K={
id:y,sprite:d,loop:A
};
L=setTimeout(function(){
!m._webAudio&&A&&m.stop(K.id,K.timer).play(d,K.id);
m._webAudio&&!A&&(m._nodeById(K.id).paused=!0,m._nodeById(K.id)._pos=0);
!m._webAudio&&!A&&m.stop(K.id,K.timer);
m.on("end",y)
},1E3*x);
m._onendTimer.push(L);
K.timer=m._onendTimer[m._onendTimer.length-1];
if(m._webAudio){
L=m._sprite[d][0]/1E3;
var Q=m._sprite[d][1]/1E3;
q.id=y;
q.paused=!1;
L=[A,L,Q];
Q=m._nodeById(y);
Q.bufferSource=c.createBufferSource();
Q.bufferSource.buffer=
b[m._src];
Q.bufferSource.connect(Q.panner);
Q.bufferSource.loop=L[0];
L[0]&&(Q.bufferSource.loopStart=L[1],Q.bufferSource.loopEnd=L[1]+L[2]);
Q.bufferSource.playbackRate.value=m._rate;
m._playStart=c.currentTime;
q.gain.value=m._volume;
"undefined"===typeof q.bufferSource.start?q.bufferSource.noteGrainOn(0,s,x):q.bufferSource.start(0,s,x)
}else if(4===q.readyState)q.id=y,q.currentTime=s,q.muted=t._muted,q.volume=m._volume*t.volume(),setTimeout(function(){
q.play()
},0);
else{
m._clearEndTimer(L);
var Aa=d,oa=
g,ta=function(){
m.play(Aa,oa);
q.removeEventListener("canplaythrough",ta,!1)
};
q.addEventListener("canplaythrough",ta,!1);
return m
}m.on("play");
"function"===typeof g&&g(y);
return m
});
return m
},pause:function(b,c){
var d=this;
if(!d._loaded)return d.on("play",function(){
d.pause(b)
}),d;
d._clearEndTimer(c||0);
var g=b?d._nodeById(b):d._activeNode();
if(g)if(g._pos=d.pos(null,b),d._webAudio){
if(!g.bufferSource||g.paused)return d;
g.paused=!0;
"undefined"===typeof g.bufferSource.stop?g.bufferSource.noteOff(0):
g.bufferSource.stop(0)
}else g.pause();
d.on("pause");
return d
},stop:function(b,c){
var d=this;
if(!d._loaded)return d.on("play",function(){
d.stop(b)
}),d;
d._clearEndTimer(c||0);
var g=b?d._nodeById(b):d._activeNode();
if(g)if(g._pos=0,d._webAudio){
if(!g.bufferSource||g.paused)return d;
g.paused=!0;
"undefined"===typeof g.bufferSource.stop?g.bufferSource.noteOff(0):g.bufferSource.stop(0)
}else g.pause(),g.currentTime=0;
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
var g=c?d._nodeById(c):d._activeNode();
g&&(d._webAudio?g.gain.value=b:g.volume=
b*t.volume());
return d
}return d._volume
},loop:function(b){
return"boolean"===typeof b?(this._loop=b,this):this._loop
},sprite:function(b){
return"object"===typeof b?(this._sprite=b,this):this._sprite
},pos:function(b,d){
var g=this;
if(!g._loaded)return g.on("load",function(){
g.pos(b)
}),"number"===typeof b?g:g._pos||0;
b=parseFloat(b);
var m=d?g._nodeById(d):g._activeNode();
if(m)return 0<=b?(g.pause(d),m._pos=b,g.play(m._sprite,d),g):g._webAudio?m._pos+(c.currentTime-g._playStart):m.currentTime;
if(0<=b)return g;

for(m=0;
m<g._audioNode.length;
m++)if(g._audioNode[m].paused&&4===g._audioNode[m].readyState)return g._webAudio?g._audioNode[m]._pos:g._audioNode[m].currentTime
},pos3d:function(b,c,d,g){
var m=this;
c="undefined"===typeof c||!c?0:c;
d="undefined"===typeof d||!d?-0.5:d;
if(!m._loaded)return m.on("play",function(){
m.pos3d(b,c,d,g)
}),m;
if(0<=b||0>b){
if(m._webAudio){
var q=g?m._nodeById(g):m._activeNode();
q&&(m._pos3d=[b,c,d],q.panner.setPosition(b,c,d))
}
}else return m._pos3d;
return m
},fade:function(b,c,d,
g,m){
var q=this,t=Math.abs(b-c),s=b>c?"down":"up",t=t/0.01,x=d/t;
if(!q._loaded)return q.on("load",function(){
q.fade(b,c,d,g,m)
}),q;
q.volume(b,m);
for(var A=1;
A<=t;
A++)(function(){
var b=Math.round(1E3*(q._volume+("up"===s?0.01:-0.01)*A))/1E3;
setTimeout(function(){
q.volume(b,m);
b===c&&g&&g()
},x*A)
})()
},fadeIn:function(b,c,d){
return this.volume(0).play().fade(0,b,c,d)
},fadeOut:function(b,c,d,g){
var m=this;
return m.fade(m._volume,b,c,function(){
d&&d();
m.pause(g);
m.on("end")
},g)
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
var g;
this._webAudio?(g=this._setupAudioNode(),
b(g)):(this.load(),g=this._audioNode[this._audioNode.length-1],g.addEventListener("loadedmetadata",function(){
b(g)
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
b[d].connect(q);
b[d].panner=c.createPanner();
b[d].panner.setPosition(this._pos3d[0],this._pos3d[1],this._pos3d[2]);
b[d].panner.connect(b[d]);
return b[d]
},on:function(b,c){
var d=this["_on"+b];
if("function"===typeof c)d.push(c);
else for(var g=0;
g<d.length;
g++)c?
d[g].call(this,c):d[g].call(this);
return this
},off:function(b,c){
for(var d=this["_on"+b],g=c.toString(),m=0;
m<d.length;
m++)if(g===d[m].toString()){
d.splice(m,1);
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
Howler:t,Howl:s
}
});
"undefined"!==typeof exports&&(exports.Howler=t,exports.Howl=s);
window.Howler=t;
window.Howl=s
})();

(function(b){
Number.prototype.map=function(b,c,d,g){
return d+(g-d)*((this-b)/(c-b))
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
var c=Array.prototype.slice.call(arguments,1),d=this,g=function(){

},n=function(){
return d.apply(this instanceof g&&b?
this:b,c.concat(Array.prototype.slice.call(arguments)))
};
g.prototype=this.prototype;
n.prototype=new g;
return n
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
if(b instanceof Array)for(var c=[],d=0,g=b.length;
d<g;
d++)c[d]=ig.copy(b[d]);
else for(d in c={

},b)c[d]=ig.copy(b[d]);
return c
},merge:function(b,c){
for(var d in c){
var g=c[d];
if("object"!=typeof g||g instanceof HTMLElement||g instanceof ig.Class||null===g)b[d]=g;
else{
if(!b[d]||"object"!=typeof b[d])b[d]=g instanceof Array?[]:{

};
ig.merge(b[d],g)
}
}return b
},ksort:function(b){
if(!b||"object"!=typeof b)return[];
var c=[],d=[],g;
for(g in b)c.push(g);

c.sort();
for(g=0;
g<c.length;
g++)d.push(b[c[g]]);
return d
},setVendorAttribute:function(b,c,d){
var g=c.charAt(0).toUpperCase()+c.substr(1);
b[c]=b["ms"+g]=b["moz"+g]=b["webkit"+g]=b["o"+g]=d
},getVendorAttribute:function(b,c){
var d=c.charAt(0).toUpperCase()+c.substr(1);
return b[c]||b["ms"+d]||b["moz"+d]||b["webkit"+d]||b["o"+d]
},normalizeVendorAttribute:function(b,c){
var d=ig.getVendorAttribute(b,c);
!b[c]&&d&&(b[c]=d)
},getImagePixels:function(b,c,d,g,n){
var m=ig.$new("canvas");
m.width=b.width;
m.height=
b.height;
var q=m.getContext("2d");
ig.System.SCALE.CRISP(m,q);
var y=ig.getVendorAttribute(q,"backingStorePixelRatio")||1;
ig.normalizeVendorAttribute(q,"getImageDataHD");
var N=b.width/y,M=b.height/y;
m.width=Math.ceil(N);
m.height=Math.ceil(M);
q.drawImage(b,0,0,N,M);
return 1===y?q.getImageData(c,d,g,n):q.getImageDataHD(c,d,g,n)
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
var d=ig.prefix+ig.lib+b.replace(/\./g,"/")+".js"+ig.nocache,g=ig.$new("script");
g.type="text/javascript";
g.src=d;
g.onload=function(){
ig._waitForOnload--;
ig._execModules()
};
g.onerror=function(){
throw"Failed to load module "+b+" at "+d+" required from "+c;

};
ig.$("head")[0].appendChild(g)
},_execModules:function(){
for(var b=!1,c=0;
c<ig._loadQueue.length;
c++){
for(var d=ig._loadQueue[c],g=!0,n=0;
n<d.requires.length;
n++){
var m=d.requires[n];
ig.modules[m]?ig.modules[m].loaded||
(g=!1):(g=!1,ig._loadScript(m,d.name))
}g&&d.body&&(ig._loadQueue.splice(c,1),d.loaded=!0,d.body(),b=!0,c--)
}if(b)ig._execModules();
else if(!ig.baked&&0==ig._waitForOnload&&0!=ig._loadQueue.length){
b=[];
for(c=0;
c<ig._loadQueue.length;
c++){
g=[];
m=ig._loadQueue[c].requires;
for(n=0;
n<m.length;
n++)d=ig.modules[m[n]],(!d||!d.loaded)&&g.push(m[n]);
b.push(ig._loadQueue[c].name+" (requires: "+g.join(", ")+")")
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
b.ig.setAnimation=function(g,m){
var q=c++;
d[q]=!0;
var y=function(){
d[q]&&(b.requestAnimationFrame(y,m),g())
};
b.requestAnimationFrame(y,m);
return q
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
var g=!1,m=/xyz/.test(function(){
xyz
})?/\bparent\b/:/.*/,q=0;
b.ig.Class=function(){

};
var y=function(b){
var c=this.prototype,d={

},g;
for(g in b)"function"==typeof b[g]&&"function"==typeof c[g]&&m.test(b[g])?(d[g]=c[g],c[g]=function(b,c){
return function(){
var g=this.parent;
this.parent=d[b];
var m=c.apply(this,arguments);
this.parent=g;
return m
}
}(g,b[g])):c[g]=
b[g]
};
b.ig.Class.extend=function(c){
function d(){
if(!g){
if(this.staticInstantiate){
var b=this.staticInstantiate.apply(this,arguments);
if(b)return b
}for(var c in this)"object"==typeof this[c]&&(this[c]=ig.copy(this[c]));
this.init&&this.init.apply(this,arguments)
}return this
}var s=this.prototype;
g=!0;
var A=new this;
g=!1;
for(var n in c)A[n]="function"==typeof c[n]&&"function"==typeof s[n]&&m.test(c[n])?function(b,c){
return function(){
var d=this.parent;
this.parent=s[b];
var g=c.apply(this,arguments);
this.parent=
d;
return g
}
}(n,c[n]):c[n];
d.prototype=A;
d.prototype.constructor=d;
d.extend=b.ig.Class.extend;
d.inject=y;
d.classId=A.classId=++q;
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
this.height),d=this.width*b,g=this.height*b,m=ig.$new("canvas");
m.width=d;
m.height=g;
for(var q=m.getContext("2d"),y=q.getImageData(0,0,d,g),t=0;
t<g;
t++)for(var x=0;
x<d;
x++){
var s=4*(Math.floor(t/b)*this.width+Math.floor(x/b)),A=4*(t*d+x);
y.data[A]=c.data[s];
y.data[A+1]=c.data[s+1];
y.data[A+2]=c.data[s+2];
y.data[A+3]=c.data[s+3]
}q.putImageData(y,0,0);
this.data=m
},draw:function(b,c,d,g,m,q){
if(this.loaded){
var y=ig.system.scale;
m=(m?m:this.width)*y;
q=(q?q:this.height)*y;
ig.system.context.drawImage(this.data,
d?d*y:0,g?g*y:0,m,q,ig.system.getDrawPos(b),ig.system.getDrawPos(c),m,q);
ig.Image.drawCount++
}
},drawTile:function(b,c,d,g,m,q,y){
m=m?m:g;
if(this.loaded&&!(g>this.width||m>this.height)){
var t=ig.system.scale,x=Math.floor(g*t),s=Math.floor(m*t),A=q?-1:1,n=y?-1:1;
if(q||y)ig.system.context.save(),ig.system.context.scale(A,n);
ig.system.context.drawImage(this.data,Math.floor(d*g)%this.width*t,Math.floor(d*g/this.width)*m*t,x,s,ig.system.getDrawPos(b)*A-(q?x:0),ig.system.getDrawPos(c)*n-(y?s:0),x,s);
(q||
y)&&ig.system.context.restore();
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
},draw:function(b,c,d,g){
"string"!=typeof b&&(b=b.toString());
if(-1!==b.indexOf("\n")){
b=b.split("\n");
for(var m=this.height+this.lineSpacing,q=0;
q<b.length;
q++)this.draw(b[q],c,d+q*m,g)
}else{
if(g==ig.Font.ALIGN.RIGHT||g==ig.Font.ALIGN.CENTER)q=this._widthForLine(b),c-=g==ig.Font.ALIGN.CENTER?q/2:q;
1!==this.alpha&&(ig.system.context.globalAlpha=this.alpha);
for(q=0;
q<b.length;
q++)g=b.charCodeAt(q),
c+=this._drawChar(g-this.firstChar,c,d);
1!==this.alpha&&(ig.system.context.globalAlpha=1);
ig.Image.drawCount+=b.length
}
},_drawChar:function(b,c,d){
if(!this.loaded||0>b||b>=this.indices.length)return 0;
var g=ig.system.scale,m=this.widthMap[b]*g,q=(this.height-2)*g;
ig.system.context.drawImage(this.data,this.indices[b]*g,0,m,q,ig.system.getDrawPos(c),ig.system.getDrawPos(d),m,q);
return this.widthMap[b]+this.letterSpacing
},_loadMetrics:function(b){
this.height=b.height-1;
this.widthMap=[];
this.indices=
[];
for(var c=ig.getImagePixels(b,0,b.height-1,b.width,1),d=0,g=0,m=0;
m<b.width;
m++){
var q=4*m+3;
127<c.data[q]?g++:128>c.data[q]&&g&&(this.widthMap.push(g),this.indices.push(m-g),d++,g=0)
}this.widthMap.push(g);
this.indices.push(m-g)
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
var g=ig.prefix+b.replace(/[^\.]+$/,this.format.ext)+ig.nocache;
if(this.clips[b]){
if(c&&this.clips[b].length<ig.Sound.channels)for(c=this.clips[b].length;
c<
ig.Sound.channels;
c++){
var m=new Audio(g);
m.load();
this.clips[b].push(m)
}return this.clips[b][0]
}var q=new Audio(g);
d&&(q.addEventListener("canplaythrough",function t(c){
q.removeEventListener("canplaythrough",t,!1);
d(b,!0,c)
},!1),q.addEventListener("error",function(c){
d(b,!1,c)
},!1));
q.preload="auto";
q.load();
this.clips[b]=[q];
if(c)for(c=1;
c<ig.Sound.channels;
c++)m=new Audio(g),m.load(),this.clips[b].push(m);
return q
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
fps:30,width:320,height:240,realWidth:320,realHeight:240,scale:1,tick:0,animationId:0,newGameClass:null,running:!1,delegate:null,clock:null,canvas:null,context:null,init:function(b,c,d,g,m){
this.fps=c;
this.clock=new ig.Timer;
this.canvas=ig.$(b);
this.resize(d,g,m);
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
var d=ig.$(b),g=this;
d.addEventListener("touchstart",function(b){
g.touchStart(b,c)
},!1);
d.addEventListener("touchend",function(b){
g.touchEnd(b,c)
},!1);
d.addEventListener("MSPointerDown",function(b){
g.touchStart(b,c)
},!1);
d.addEventListener("MSPointerUp",function(b){
g.touchEnd(b,c)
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
name:"scratching",path:"media/audio/game/scratching"
},{
name:"select",path:"media/audio/game/select"
},{
name:"deselect",path:"media/audio/game/deselect"
},{
name:"coin",path:"media/audio/game/coin"
},{
name:"bell",path:"media/audio/game/bell"
}],debug:!1,init:function(){
ig.ua.mobile?(this.initSfx(),this.setupJukebox()):(this.initSfx(),this.setupDesktopMusic());
this.setupWindowHandler()
},allVoSoundLoaded:function(){
if(this.voSoundLoaded.length>=this.voSoundsToLoad.length){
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
ig.ua.mobile?this.pausePosition=this.jukebox.player.pause():ig.music.pause();

this.bgmPlaying=!1
},playBackgroundMusic:function(){
this.bgmPlaying||(this.bgmStarted=!0,ig.ua.mobile?this.pausePosition?this.jukebox.player.resume(this.pausePosition):this.jukebox.player.play(this.jukebox.player.settings.spritemap.music.start,!0):ig.music.play(),this._unMuteBackgroundMusic(),this.bgmPlaying=!0)
},playSound:function(b){
if((b=this[b])&&(!this.forceMuted||!this.muted)&&!b.isPlaying)this.soundBuffer.push(b),b.play()
},stopAllAndPlaySound:function(b){
this.stopAllSounds();
this.playSound(b)
},
stopAllSounds:function(){
for(index=0;
index<this.soundBuffer.length;
index++)this.soundBuffer[index].isPlaying=!1,this.soundBuffer.splice(0,1)[0].stop()
},addSound:function(b,c,d){
var g=c+this.formats.ogg;
c+=this.formats.mp3;
this.SOUNDID[b]=b;
this[b]=d?new Howl({
urls:[g,c],onload:d
}):new Howl({
urls:[g,c]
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
ig.music.add("media/audio/background.*","background")
},setupJukebox:function(){
ig.ua.mobile&&(this.jukebox=new ig.Jukebox,this.pausePosition=
this.jukebox.player.settings.spritemap.music.start)
},forceLoopBGM:function(){
if(!this.forceMuted&&this.bgmPlaying&&this.jukebox&&this.jukebox.player&&this.jukebox.player.settings.spritemap.music&&this.jukebox.player.settings.spritemap.music.loop){
if(0<=this.prevTime)if(this.jukebox.player.getCurrentTime()===this.prevTime){
if(this.silentCounter||(this.silentCounter=0),this.silentCounter++,this.jukebox.player.getCurrentTime()>=this.jukebox.player.settings.spritemap.music.end||this.silentCounter>0.0010*
ig.soundHandler.jukebox.player.settings.timeout*ig.system.fps)this.jukebox.player.pause(),this.jukebox.player.play(this.jukebox.player.settings.spritemap.music.start,!0),this.silentCounter=null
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
}
function isHidden(){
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
ig.main=function(b,c,d,g,m,q,y){
ig.system=new ig.System(b,d,g,m,q||1);
ig.input=new ig.Input;
ig.soundManager=new ig.SoundManager;
ig.music=new ig.Music;
ig.ready=!0;
ig.soundHandler=new ig.SoundHandler;
(new (y||ig.Loader)(c,ig.resources)).load()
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
},frame:0,tile:0,loopCount:0,alpha:1,angle:0,init:function(b,c,d,g){
this.sheet=b;
this.pivot={
x:b.width/2,y:b.height/2
};
this.timer=new ig.Timer;
this.frameTime=c;
this.sequence=d;

this.stop=!!g;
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
var g=this.constructor.prototype;
this.pos.x=b;
this.pos.y=c;
this.last.x=b;
this.last.y=c;
this.vel.x=g.vel.x;
this.vel.y=g.vel.y;
this.accel.x=g.accel.x;
this.accel.y=g.accel.y;
this.health=g.health;
this._killed=g._killed;
this.standing=g.standing;
this.type=g.type;
this.checkAgainst=g.checkAgainst;
this.collides=g.collides;
ig.merge(this,d)
},addAnim:function(b,c,d,g){
if(!this.animSheet)throw"No animSheet to add the animation "+
b+" to.";
c=new ig.Animation(this.animSheet,c,d,g);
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
},getNewVelocity:function(b,c,d,g){
return c?(b+c*ig.system.tick).limit(-g,g):d?(c=d*ig.system.tick,0<b-c?b-c:0>b+c?b+c:0):b.limit(-g,g)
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
var g=b.pos.x+b.size.x-c.pos.x;
d?(d.vel.x=-d.vel.x*d.bounciness+(b===d?c:b).vel.x,c=ig.game.collisionMap.trace(d.pos.x,d.pos.y,d==b?-g:g,0,d.size.x,d.size.y),d.pos.x=c.pos.x):(d=(b.vel.x-c.vel.x)/2,b.vel.x=-d,c.vel.x=d,d=ig.game.collisionMap.trace(b.pos.x,b.pos.y,-g/2,0,b.size.x,b.size.y),b.pos.x=Math.floor(d.pos.x),b=ig.game.collisionMap.trace(c.pos.x,c.pos.y,g/2,0,c.size.x,c.size.y),c.pos.x=Math.ceil(b.pos.x))
};

ig.Entity.seperateOnYAxis=function(b,c,d){
var g=b.pos.y+b.size.y-c.pos.y;
if(d){
c=b===d?c:b;
d.vel.y=-d.vel.y*d.bounciness+c.vel.y;
var m=0;
d==b&&Math.abs(d.vel.y-c.vel.y)<d.minBounceVelocity&&(d.standing=!0,m=c.vel.x*ig.system.tick);
b=ig.game.collisionMap.trace(d.pos.x,d.pos.y,m,d==b?-g:g,d.size.x,d.size.y);
d.pos.y=b.pos.y;
d.pos.x=b.pos.x
}else ig.game.gravity&&(c.standing||0<b.vel.y)?(d=ig.game.collisionMap.trace(b.pos.x,b.pos.y,0,-(b.pos.y+b.size.y-c.pos.y),b.size.x,b.size.y),b.pos.y=d.pos.y,0<b.bounciness&&
b.vel.y>b.minBounceVelocity?b.vel.y*=-b.bounciness:(b.standing=!0,b.vel.y=0)):(d=(b.vel.y-c.vel.y)/2,b.vel.y=-d,c.vel.y=d,m=c.vel.x*ig.system.tick,d=ig.game.collisionMap.trace(b.pos.x,b.pos.y,m,-g/2,b.size.x,b.size.y),b.pos.y=d.pos.y,b=ig.game.collisionMap.trace(c.pos.x,c.pos.y,0,g/2,c.size.x,c.size.y),c.pos.y=b.pos.y)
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
var d=Math.floor(b/this.tilesize),g=Math.floor(c/this.tilesize);
return 0<=d&&d<this.width&&0<=g&&g<this.height?this.data[g][d]:0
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
lastSlope:1,tiledef:null,init:function(b,c,m){
this.parent(b,c);
this.tiledef=m||ig.CollisionMap.defaultTileDef;
for(var q in this.tiledef)q|0>this.lastSlope&&(this.lastSlope=q|0)
},trace:function(b,c,m,q,y,t){
var x={
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:b,y:c
},tile:{
x:0,y:0
}
},s=Math.ceil(Math.max(Math.abs(m),Math.abs(q))/this.tilesize);
if(1<s)for(var A=m/s,n=q/s,p=0;
p<s&&(A||n)&&!(this._traceStep(x,
b,c,A,n,y,t,m,q,p),b=x.pos.x,c=x.pos.y,x.collision.x&&(m=A=0),x.collision.y&&(q=n=0),x.collision.slope);
p++);
else this._traceStep(x,b,c,m,q,y,t,m,q,0);
return x
},_traceStep:function(b,c,m,q,y,t,x,s,A,n){
b.pos.x+=q;
b.pos.y+=y;
var p=0;
if(q){
var u=0<q?t:0,E=0>q?this.tilesize:0,p=Math.max(Math.floor(m/this.tilesize),0),N=Math.min(Math.ceil((m+x)/this.tilesize),this.height);
q=Math.floor((b.pos.x+u)/this.tilesize);
var M=Math.floor((c+u)/this.tilesize);
if(0<n||q==M||0>M||M>=this.width)M=-1;
if(0<=q&&q<this.width)for(var F=
p;
F<N&&!(-1!=M&&(p=this.data[F][M],1<p&&p<=this.lastSlope&&this._checkTileDef(b,p,c,m,s,A,t,x,M,F)));
F++)if(p=this.data[F][q],1==p||p>this.lastSlope||1<p&&this._checkTileDef(b,p,c,m,s,A,t,x,q,F)){
if(1<p&&p<=this.lastSlope&&b.collision.slope)break;
b.collision.x=!0;
b.tile.x=p;
c=b.pos.x=q*this.tilesize-u+E;
s=0;
break
}
}if(y){
u=0<y?x:0;
y=0>y?this.tilesize:0;
p=Math.max(Math.floor(b.pos.x/this.tilesize),0);
E=Math.min(Math.ceil((b.pos.x+t)/this.tilesize),this.width);
F=Math.floor((b.pos.y+u)/this.tilesize);

N=Math.floor((m+u)/this.tilesize);
if(0<n||F==N||0>N||N>=this.height)N=-1;
if(0<=F&&F<this.height)for(q=p;
q<E&&!(-1!=N&&(p=this.data[N][q],1<p&&p<=this.lastSlope&&this._checkTileDef(b,p,c,m,s,A,t,x,q,N)));
q++)if(p=this.data[F][q],1==p||p>this.lastSlope||1<p&&this._checkTileDef(b,p,c,m,s,A,t,x,q,F)){
if(1<p&&p<=this.lastSlope&&b.collision.slope)break;
b.collision.y=!0;
b.tile.y=p;
b.pos.y=F*this.tilesize-u+y;
break
}
}
},_checkTileDef:function(b,c,m,q,y,t,x,s,A,n){
var p=this.tiledef[c];
if(!p)return!1;
c=(p[2]-
p[0])*this.tilesize;
var u=(p[3]-p[1])*this.tilesize,E=p[4];
x=m+y+(0>u?x:0)-(A+p[0])*this.tilesize;
s=q+t+(0<c?s:0)-(n+p[1])*this.tilesize;
if(0<c*s-u*x){
if(0>y*-u+t*c)return E;
A=Math.sqrt(c*c+u*u);
n=u/A;
A=-c/A;
var N=x*n+s*A,p=n*N,N=A*N;
if(p*p+N*N>=y*y+t*t)return E||0.5>c*(s-t)-u*(x-y);
b.pos.x=m+y-p;
b.pos.y=q+t-N;
b.collision.slope={
x:c,y:u,nx:n,ny:A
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
trace:function(b,c,m,q){
return{
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:b+m,y:c+q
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
var d=Math.ceil(b/this.chunkSize),g=Math.ceil(c/this.chunkSize);
this.preRenderedChunks=[];
for(var m=0;
m<g;
m++){
this.preRenderedChunks[m]=[];
for(var q=0;
q<d;
q++)this.preRenderedChunks[m][q]=this.preRenderChunk(q,m,q==d-1?b-q*this.chunkSize:this.chunkSize,m==g-1?
c-m*this.chunkSize:this.chunkSize)
}
},preRenderChunk:function(b,c,d,g){
var m=d/this.tilesize/ig.system.scale+1,q=g/this.tilesize/ig.system.scale+1,y=b*this.chunkSize/ig.system.scale%this.tilesize,t=c*this.chunkSize/ig.system.scale%this.tilesize;
b=Math.floor(b*this.chunkSize/this.tilesize/ig.system.scale);
c=Math.floor(c*this.chunkSize/this.tilesize/ig.system.scale);
var x=ig.$new("canvas");
x.width=d;
x.height=g;
x.retinaResolutionEnabled=!1;
g=x.getContext("2d");
ig.System.scaleMode(x,g);
d=ig.system.context;

ig.system.context=g;
for(g=0;
g<m;
g++)for(var s=0;
s<q;
s++)if(g+b<this.width&&s+c<this.height){
var A=this.data[s+c][g+b];
A&&this.tiles.drawTile(g*this.tilesize-y,s*this.tilesize-t,A-1,this.tilesize)
}ig.system.context=d;
return x
},draw:function(){
this.tiles.loaded&&this.enabled&&(this.preRender?this.drawPreRendered():this.drawTiled())
},drawPreRendered:function(){
this.preRenderedChunks||this.preRenderMapToChunks();
var b=ig.system.getDrawPos(this.scroll.x),c=ig.system.getDrawPos(this.scroll.y);
if(this.repeat)var d=
this.width*this.tilesize*ig.system.scale,b=(b%d+d)%d,d=this.height*this.tilesize*ig.system.scale,c=(c%d+d)%d;
var d=Math.max(Math.floor(b/this.chunkSize),0),g=Math.max(Math.floor(c/this.chunkSize),0),m=Math.ceil((b+ig.system.realWidth)/this.chunkSize),q=Math.ceil((c+ig.system.realHeight)/this.chunkSize),y=this.preRenderedChunks[0].length,t=this.preRenderedChunks.length;
this.repeat||(m=Math.min(m,y),q=Math.min(q,t));
for(var x=0;
g<q;
g++){
for(var s=0,A=d;
A<m;
A++){
var n=this.preRenderedChunks[g%t][A%y],
p=-b+A*this.chunkSize-s,u=-c+g*this.chunkSize-x;
ig.system.context.drawImage(n,p,u);
ig.Image.drawCount++;
this.debugChunks&&(ig.system.context.strokeStyle="#f0f",ig.system.context.strokeRect(p,u,this.chunkSize,this.chunkSize));
this.repeat&&n.width<this.chunkSize&&p+n.width<ig.system.realWidth&&(s+=this.chunkSize-n.width,m++)
}this.repeat&&n.height<this.chunkSize&&u+n.height<ig.system.realHeight&&(x+=this.chunkSize-n.height,q++)
}
},drawTiled:function(){
for(var b=0,c=null,d=(this.scroll.x/this.tilesize).toInt(),
g=(this.scroll.y/this.tilesize).toInt(),m=this.scroll.x%this.tilesize,q=this.scroll.y%this.tilesize,y=-m-this.tilesize,m=ig.system.width+this.tilesize-m,t=ig.system.height+this.tilesize-q,x=-1,q=-q-this.tilesize;
q<t;
x++,q+=this.tilesize){
var s=x+g;
if(s>=this.height||0>s){
if(!this.repeat)continue;
s=(s%this.height+this.height)%this.height
}for(var A=-1,n=y;
n<m;
A++,n+=this.tilesize){
b=A+d;
if(b>=this.width||0>b){
if(!this.repeat)continue;
b=(b%this.width+this.width)%this.width
}if(b=this.data[s][b])(c=this.anims[b-
1])?c.draw(n,q):this.tiles.drawTile(n,q,b-1,this.tilesize)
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
var g=new ig.BackgroundMap(d.tilesize,d.data,d.tilesetName);
g.anims=this.backgroundAnims[d.tilesetName]||
{

};
g.repeat=d.repeat;
g.distance=d.distance;
g.foreground=!!d.foreground;
g.preRender=!!d.preRender;
g.name=d.name;
this.backgroundMaps.push(g)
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
var g=this.entities[d];
g instanceof b&&!g._killed&&c.push(g)
}return c
},spawnEntity:function(b,c,d,g){
var m="string"===typeof b?ig.global[b]:b;
if(!m)throw"Can't spawn entity of type "+b;
b=new m(c,d,g||{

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
if(!(d.type==ig.Entity.TYPE.NONE&&d.checkAgainst==ig.Entity.TYPE.NONE&&d.collides==ig.Entity.COLLIDES.NEVER))for(var g=
{

},m=Math.floor(d.pos.y/this.cellSize),q=Math.floor((d.pos.x+d.size.x)/this.cellSize)+1,y=Math.floor((d.pos.y+d.size.y)/this.cellSize)+1,t=Math.floor(d.pos.x/this.cellSize);
t<q;
t++)for(var x=m;
x<y;
x++)if(b[t])if(b[t][x]){
for(var s=b[t][x],A=0;
A<s.length;
A++)d.touches(s[A])&&!g[s[A].id]&&(g[s[A].id]=!0,ig.Entity.checkPair(d,s[A]));
s.push(d)
}else b[t][x]=[d];
else b[t]={

},b[t][x]=[d]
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

ig.module("plugins.splash-loader").requires("impact.loader","impact.animation").defines(function(){
ig.SplashLoader=ig.Loader.extend({
splashDesktop:new ig.Image("media/graphics/splash/desktop/cover.jpg"),splashMobile:new ig.Image("media/graphics/splash/mobile/cover.jpg"),init:function(b,c){
this.parent(b,c);
ig.ua.mobile&&_SETTINGS.Ad.Mobile.Preroll.Enabled&&MobileAdInGamePreroll.Initialize()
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
ig.system.context.fillStyle="#000";
ig.system.context.fillRect(0,0,ig.system.width,ig.system.height);
var b=ig.system.scale,c,d,g,m;
ig.ua.mobile?(c=180,d=30,g=0.5*ig.system.width-c/2,m=480,this.splashMobile.draw(0,0)):(c=250,d=30,g=0.5*ig.system.width-c/2,m=480,this.splashDesktop.draw(0,0));
ig.system.context.fillStyle="#fff";
ig.system.context.fillRect(g*b,m*b,c*b,d*b);
ig.system.context.fillStyle="#ffffff";
ig.system.context.fillRect(g*b+b-2.5,m*b+b-2.5,c*b-b-b+5,d*b-b-b+5);
ig.system.context.fillStyle=
"#d23c3b";
ig.system.context.fillRect(g*b,m*b,c*b*this._drawStatus,d*b);
ig.system.context.fillStyle="#ffffff";
ig.system.context.font="18pt tertre";
c=_STRINGS.Splash.Loading;
d=ig.system.width/2-ig.system.context.measureText(c).width/2;
ig.system.context.fillText(c,d,m*b+22);
ig.system.context.font="bold 14px Arial";
ig.system.context.fillStyle="#000000";
c=_STRINGS.Splash.LogoLine1;
ig.ua.mobile?(d=ig.system.width/2-ig.system.context.measureText(c).width/2,b=380):(d=ig.system.width/2-ig.system.context.measureText(c).width/
2,b=325);
ig.system.context.font="bold 12px Arial";
ig.system.context.fillText(c,d,b);
c=_STRINGS.Splash.LogoLine2;
ig.ua.mobile?(d=ig.system.width/2-ig.system.context.measureText(c).width/2,b=395):(d=ig.system.width/2-ig.system.context.measureText(c).width/2,b=340);
ig.system.context.font="bold 12px Arial";
ig.system.context.fillText(c,d,b)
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
ig.Tween=function(b,c,d,g){
var m={

},q={

},y={

},t=0,x=!1,s=!1,A=!1;
this.duration=d;
this.paused=
this.complete=!1;
this.easing=ig.Tween.Easing.Linear.EaseNone;
this.onComplete=!1;
this.loop=this.delay=0;
this.loopCount=-1;
ig.merge(this,g);
this.loopNum=this.loopCount;
this.chain=function(b){
A=b
};
this.initEnd=function(b,c,d){
if("object"!==typeof c[b])d[b]=c[b];
else for(subprop in c[b])d[b]||(d[b]={

}),this.initEnd(subprop,c[b],d[b])
};
this.initStart=function(b,c,d,g){
if("object"!==typeof d[b])"undefined"!==typeof c[b]&&(g[b]=d[b]);
else for(subprop in d[b])g[b]||(g[b]={

}),"undefined"!==typeof c[b]&&this.initStart(subprop,
c[b],d[b],g[b])
};
this.start=function(){
this.paused=this.complete=!1;
this.loopNum=this.loopCount;
t=0;
-1==b.tweens.indexOf(this)&&b.tweens.push(this);
s=!0;
x=new ig.Timer;
for(var d in c)this.initEnd(d,c,q);
for(d in q)this.initStart(d,q,b,m),this.initDelta(d,y,b,q)
};
this.initDelta=function(b,c,d,g){
if("object"!==typeof g[b])c[b]=g[b]-d[b];
else for(subprop in g[b])c[b]||(c[b]={

}),this.initDelta(subprop,c[b],d[b],g[b])
};
this.propUpdate=function(b,c,d,g,m){
if("object"!==typeof d[b])c[b]="undefined"!=typeof d[b]?
d[b]+g[b]*m:c[b];
else for(subprop in d[b])this.propUpdate(subprop,c[b],d[b],g[b],m)
};
this.propSet=function(b,c,d){
if("object"!==typeof c[b])d[b]=c[b];
else for(subprop in c[b])d[b]||(d[b]={

}),this.propSet(subprop,c[b],d[b])
};
this.update=function(){
if(!s)return!1;
if(this.delay){
if(x.delta()<this.delay)return;
this.delay=0;
x.reset()
}if(this.paused||this.complete)return!1;
var c=(x.delta()+t)/this.duration,c=1<c?1:c,d=this.easing(c);
for(property in y)this.propUpdate(property,b,m,y,d);
if(1<=c){
if(0==this.loopNum||
!this.loop){
this.complete=!0;
if(this.onComplete)this.onComplete();
A&&A.start();
return!1
}if(this.loop==ig.Tween.Loop.Revert){
for(property in m)this.propSet(property,m,b);
t=0;
x.reset();
-1!=this.loopNum&&this.loopNum--
}else if(this.loop==ig.Tween.Loop.Reverse){
c={

};
d={

};
ig.merge(c,q);
ig.merge(d,m);
ig.merge(m,c);
ig.merge(q,d);
for(property in q)this.initDelta(property,y,b,q);
t=0;
x.reset();
-1!=this.loopNum&&this.loopNum--
}
}
};
this.pause=function(){
this.paused=!0;
t+=x.delta()
};
this.resume=function(){
this.paused=
!1;
x.reset()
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
var c,d=0.1,g=0.4;
if(0==b)return 0;
if(1==b)return 1;
g||(g=0.3);
!d||1>d?(d=1,c=g/4):c=g/(2*Math.PI)*Math.asin(1/d);
return-(d*Math.pow(2,10*(b-=1))*Math.sin(2*(b-c)*Math.PI/g))
};
ig.Tween.Easing.Elastic.EaseOut=function(b){
var c,d=0.1,g=0.4;
if(0==b)return 0;
if(1==b)return 1;
g||(g=0.3);
!d||1>d?(d=1,c=g/4):c=g/(2*Math.PI)*Math.asin(1/d);
return d*Math.pow(2,-10*b)*Math.sin(2*(b-c)*Math.PI/g)+1
};
ig.Tween.Easing.Elastic.EaseInOut=function(b){
var c,d=0.1,g=0.4;
if(0==b)return 0;
if(1==b)return 1;

g||(g=0.3);
!d||1>d?(d=1,c=g/4):c=g/(2*Math.PI)*Math.asin(1/d);
return 1>(b*=2)?-0.5*d*Math.pow(2,10*(b-=1))*Math.sin(2*(b-c)*Math.PI/g):0.5*d*Math.pow(2,-10*(b-=1))*Math.sin(2*(b-c)*Math.PI/g)+1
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
resources:["media/audio/background.mp3","media/audio/background.ogg"],autoplay:!1,spritemap:{
music:{
start:0,end:16.663,loop:!0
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
},setScale:function(b,c){
var d=this.size.x,g=this.size.y;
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
this.pos.y+=(g-this.size.y)/2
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
},splash_480x640:new ig.AnimationSheet("branding/splash_480x640.png",300,69),init:function(b,c,d){
this.parent(b,c,d);
this.size.x=300;
this.size.y=69;
this.anims.idle=new ig.Animation(this.splash_480x640,0,[0],!0);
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
this.checkClickableLayer("branding-splash",_SETTINGS.Branding.Logo.Link,!0)
},doesClickableLayerExist:function(b){
for(k in dynamicClickableEntityDivs)if(k==
b)return!0;
return!1
},checkClickableLayer:function(b,c,d){
"undefined"==typeof wm&&(this.doesClickableLayerExist(b)?(ig.game.showOverlay([b]),$("#"+b).find("[href]").attr("href",c)):this.createClickableOutboundLayer(b,c,"branding/invisible.png",d))
},createClickableOutboundLayer:function(b,c,d,g){
var m=ig.$new("div");
m.id=b;
document.body.appendChild(m);
$("#"+m.id).css("float","left");
$("#"+m.id).css("position","absolute");
if(ig.ua.mobile){
var q=window.innerHeight/mobileHeight,y=window.innerWidth/mobileWidth;

$("#"+m.id).css("left",this.pos.x*y);
$("#"+m.id).css("top",this.pos.y*q);
$("#"+m.id).css("width",this.size.x*y);
$("#"+m.id).css("height",this.size.y*q)
}else q=w/2-destW/2,y=h/2-destH/2,console.log(q,y),$("#"+m.id).css("left",q+this.pos.x*multiplier),$("#"+m.id).css("top",y+this.pos.y*multiplier),$("#"+m.id).css("width",this.size.x*multiplier),$("#"+m.id).css("height",this.size.y*multiplier);
g?$("#"+m.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>"):
$("#"+m.id).html("<a href='"+c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>");
dynamicClickableEntityDivs[b]={

};
dynamicClickableEntityDivs[b].width=this.size.x*multiplier;
dynamicClickableEntityDivs[b].height=this.size.y*multiplier;
dynamicClickableEntityDivs[b].entity_pos_x=this.pos.x;
dynamicClickableEntityDivs[b].entity_pos_y=this.pos.y
},draw:function(){
ig.system.context.fillStyle="#00b3de";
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
}catch(g){
console.log(g)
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
},createClickableOutboundLayer:function(b,c,d,g){
var m=ig.$new("div");
m.id=b;
document.body.appendChild(m);
$("#"+m.id).css("float","left");
$("#"+m.id).css("position","absolute");
if(ig.ua.mobile){
var q=window.innerHeight/mobileHeight,y=window.innerWidth/
mobileWidth;
$("#"+m.id).css("left",this.pos.x*y);
$("#"+m.id).css("top",this.pos.y*q);
$("#"+m.id).css("width",this.size.x*y);
$("#"+m.id).css("height",this.size.y*q)
}else q=w/2-destW/2,y=h/2-destH/2,console.log(q,y),$("#"+m.id).css("left",q+this.pos.x*multiplier),$("#"+m.id).css("top",y+this.pos.y*multiplier),$("#"+m.id).css("width",this.size.x*multiplier),$("#"+m.id).css("height",this.size.y*multiplier);
g?$("#"+m.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
height:100%' src='"+
d+"'></a>"):$("#"+m.id).html("<a href='"+c+"'><img style='width:100%;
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
gravityFactor:0,logo:new ig.AnimationSheet("media/graphics/game/button-generic.png",266,66),size:{
x:185,y:48
},zIndex:750,init:function(b,c,d){
this.parent(b,c,d);
"undefined"==typeof wm&&(_SETTINGS.MoreGames.Enabled?(d.div_layer_name?(console.log("settings found ... using that div layer name"),b=d.div_layer_name):b="more-games",console.log("div_layer_name:",b),this.checkClickableLayer(b,
_SETTINGS.MoreGames.Link,_SETTINGS.MoreGames.NewWindow)):this.kill());
this.anims.idle=new ig.Animation(this.logo,0,[0],!0);
this.currentAnim=this.anims.idle
},doesClickableLayerExist:function(b){
for(k in dynamicClickableEntityDivs)if(k==b)return console.log("clickable layer already exists ..."),!0;
console.log("doesnt exist yet ...");
return!1
},checkClickableLayer:function(b,c,d){
"undefined"==typeof wm&&(this.doesClickableLayerExist(b)?(ig.game.showOverlay([b]),$("#"+b).find("[href]").attr("href",c)):
this.createClickableOutboundLayer(b,c,"media/graphics/misc/invisible.png",d))
},createClickableOutboundLayer:function(b,c,d,g){
var m=ig.$new("div");
m.id=b;
document.body.appendChild(m);
$("#"+m.id).css("float","left");
$("#"+m.id).css("position","absolute");
if(ig.ua.mobile){
var q=window.innerHeight/mobileHeight,y=window.innerWidth/mobileWidth;
$("#"+m.id).css("left",this.pos.x*y);
$("#"+m.id).css("top",this.pos.y*q);
$("#"+m.id).css("width",this.size.x*y);
$("#"+m.id).css("height",this.size.y*q)
}else q=document.getElementById("game").offsetLeft,
y=document.getElementById("game").offsetTop,$("#"+m.id).css("left",q+this.pos.x*multiplier),$("#"+m.id).css("top",y+this.pos.y*multiplier),$("#"+m.id).css("width",this.size.x*multiplier),$("#"+m.id).css("height",this.size.y*multiplier);
g?$("#"+m.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>"):$("#"+m.id).html("<a href='"+c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>");
dynamicClickableEntityDivs[b]={

};
dynamicClickableEntityDivs[b].width=
this.size.x*multiplier;
dynamicClickableEntityDivs[b].height=this.size.y*multiplier;
dynamicClickableEntityDivs[b].entity_pos_x=this.pos.x;
dynamicClickableEntityDivs[b].entity_pos_y=this.pos.y
},draw:function(){
this.parent();
this.ctx=ig.system.context;
this.ctx.font="20pt tertre";
this.ctx.fillStyle="#ffffff";
this.ctx.textAlign="center";
this.ctx.fillText(_STRINGS.Game["more-games"],this.pos.x+this.size.x/2+40,this.pos.y+this.size.y/1.5+8)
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
for(var g=0,m=1;
48>=m;
m+=1)b.lineTo(0+800*Math.cos(2*m*Math.PI/48),0+800*Math.sin(2*m*Math.PI/48)),g++,2==g&&(g=0,b.lineTo(0,0));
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
},createClickableOutboundLayer:function(b,c,d,g){
var m=ig.$new("div");
m.id=b;
document.body.appendChild(m);
$("#"+m.id).css("float","left");
$("#"+m.id).css("width",this.size.x*multiplier);
$("#"+m.id).css("height",this.size.y*multiplier);
$("#"+m.id).css("position","absolute");
var q=w/2-destW/2,y=h/
2-destH/2;
w==mobileWidth?($("#"+m.id).css("left",this.pos.x),$("#"+m.id).css("top",this.pos.y)):($("#"+m.id).css("left",q+this.pos.x*multiplier),$("#"+m.id).css("top",y+this.pos.y*multiplier));
g?$("#"+m.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>"):$("#"+m.id).html("<a href='"+c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>");
dynamicClickableEntityDivs[b]={

};
dynamicClickableEntityDivs[b].width=$("#"+m.id).width();
dynamicClickableEntityDivs[b].height=
$("#"+m.id).height();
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

ig.module("game.levels.test-desktop").requires("impact.image","game.entities.branding-logo-placeholder","game.entities.button-more-games","game.entities.pointer").defines(function(){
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
}],layer:[{
name:"background",width:40,height:30,linkWithCollision:!1,
visible:1,tilesetName:"media/graphics/backgrounds/desktop/background.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:16,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40],[41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80],[81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,
117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160],[161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180,181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200],[201,202,203,204,205,206,207,208,209,210,211,212,213,214,215,216,217,218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240],
[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,267,268,269,270,271,272,273,274,275,276,277,278,279,280],[281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300,301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320],[321,322,323,324,325,326,327,328,329,330,331,332,333,334,335,336,337,338,339,340,341,342,343,344,345,346,347,348,349,350,351,352,353,354,355,356,357,358,359,360],[361,362,363,364,
365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384,385,386,387,388,389,390,391,392,393,394,395,396,397,398,399,400],[401,402,403,404,405,406,407,408,409,410,411,412,413,414,415,416,417,418,419,420,421,422,423,424,425,426,427,428,429,430,431,432,433,434,435,436,437,438,439,440],[441,442,443,444,445,446,447,448,449,450,451,452,453,454,455,456,457,458,459,460,461,462,463,464,465,466,467,468,469,470,471,472,473,474,475,476,477,478,479,480],[481,482,483,484,485,486,487,488,
489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,507,508,509,510,511,512,513,514,515,516,517,518,519,520],[521,522,523,524,525,526,527,528,529,530,531,532,533,534,535,536,537,538,539,540,541,542,543,544,545,546,547,548,549,550,551,552,553,554,555,556,557,558,559,560],[561,562,563,564,565,566,567,568,569,570,571,572,573,574,575,576,577,578,579,580,581,582,583,584,585,586,587,588,589,590,591,592,593,594,595,596,597,598,599,600],[601,602,603,604,605,606,607,608,609,610,611,612,
613,614,615,616,617,618,619,620,621,622,623,624,625,626,627,628,629,630,631,632,633,634,635,636,637,638,639,640],[641,642,643,644,645,646,647,648,649,650,651,652,653,654,655,656,657,658,659,660,661,662,663,664,665,666,667,668,669,670,671,672,673,674,675,676,677,678,679,680],[681,682,683,684,685,686,687,688,689,690,691,692,693,694,695,696,697,698,699,700,701,702,703,704,705,706,707,708,709,710,711,712,713,714,715,716,717,718,719,720],[721,722,723,724,725,726,727,728,729,730,731,732,733,734,735,736,
737,738,739,740,741,742,743,744,745,746,747,748,749,750,751,752,753,754,755,756,757,758,759,760],[761,762,763,764,765,766,767,768,769,770,771,772,773,774,775,776,777,778,779,780,781,782,783,784,785,786,787,788,789,790,791,792,793,794,795,796,797,798,799,800],[801,802,803,804,805,806,807,808,809,810,811,812,813,814,815,816,817,818,819,820,821,822,823,824,825,826,827,828,829,830,831,832,833,834,835,836,837,838,839,840],[841,842,843,844,845,846,847,848,849,850,851,852,853,854,855,856,857,858,859,860,
861,862,863,864,865,866,867,868,869,870,871,872,873,874,875,876,877,878,879,880],[881,882,883,884,885,886,887,888,889,890,891,892,893,894,895,896,897,898,899,900,901,902,903,904,905,906,907,908,909,910,911,912,913,914,915,916,917,918,919,920],[921,922,923,924,925,926,927,928,929,930,931,932,933,934,935,936,937,938,939,940,941,942,943,944,945,946,947,948,949,950,951,952,953,954,955,956,957,958,959,960],[961,962,963,964,965,966,967,968,969,970,971,972,973,974,975,976,977,978,979,980,981,982,983,984,
985,986,987,988,989,990,991,992,993,994,995,996,997,998,999,1E3],[1001,1002,1003,1004,1005,1006,1007,1008,1009,1010,1011,1012,1013,1014,1015,1016,1017,1018,1019,1020,1021,1022,1023,1024,1025,1026,1027,1028,1029,1030,1031,1032,1033,1034,1035,1036,1037,1038,1039,1040],[1041,1042,1043,1044,1045,1046,1047,1048,1049,1050,1051,1052,1053,1054,1055,1056,1057,1058,1059,1060,1061,1062,1063,1064,1065,1066,1067,1068,1069,1070,1071,1072,1073,1074,1075,1076,1077,1078,1079,1080],[1081,1082,1083,1084,1085,1086,1087,
1088,1089,1090,1091,1092,1093,1094,1095,1096,1097,1098,1099,1100,1101,1102,1103,1104,1105,1106,1107,1108,1109,1110,1111,1112,1113,1114,1115,1116,1117,1118,1119,1120],[1121,1122,1123,1124,1125,1126,1127,1128,1129,1130,1131,1132,1133,1134,1135,1136,1137,1138,1139,1140,1141,1142,1143,1144,1145,1146,1147,1148,1149,1150,1151,1152,1153,1154,1155,1156,1157,1158,1159,1160],[1161,1162,1163,1164,1165,1166,1167,1168,1169,1170,1171,1172,1173,1174,1175,1176,1177,1178,1179,1180,1181,1182,1183,1184,1185,1186,1187,
1188,1189,1190,1191,1192,1193,1194,1195,1196,1197,1198,1199,1200]]
}]
};
LevelTestDesktopResources=[new ig.Image("media/graphics/backgrounds/desktop/background.jpg")]
});
ig.baked=!0;

ig.module("game.levels.test-mobile").requires("impact.image","game.entities.branding-logo-placeholder","game.entities.button-more-games","game.entities.pointer").defines(function(){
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
name:"background",width:30,height:40,linkWithCollision:!1,
visible:1,tilesetName:"media/graphics/backgrounds/mobile/background.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:16,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],[31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60],[61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90],[91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,
117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150],[151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180],[181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200,201,202,203,204,205,206,207,208,209,210],[211,212,213,214,215,216,217,218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240],
[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,267,268,269,270],[271,272,273,274,275,276,277,278,279,280,281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300],[301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320,321,322,323,324,325,326,327,328,329,330],[331,332,333,334,335,336,337,338,339,340,341,342,343,344,345,346,347,348,349,350,351,352,353,354,355,356,357,358,359,360],[361,362,363,
364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384,385,386,387,388,389,390],[391,392,393,394,395,396,397,398,399,400,401,402,403,404,405,406,407,408,409,410,411,412,413,414,415,416,417,418,419,420],[421,422,423,424,425,426,427,428,429,430,431,432,433,434,435,436,437,438,439,440,441,442,443,444,445,446,447,448,449,450],[451,452,453,454,455,456,457,458,459,460,461,462,463,464,465,466,467,468,469,470,471,472,473,474,475,476,477,478,479,480],[481,482,483,484,485,486,487,
488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,507,508,509,510],[511,512,513,514,515,516,517,518,519,520,521,522,523,524,525,526,527,528,529,530,531,532,533,534,535,536,537,538,539,540],[541,542,543,544,545,546,547,548,549,550,551,552,553,554,555,556,557,558,559,560,561,562,563,564,565,566,567,568,569,570],[571,572,573,574,575,576,577,578,579,580,581,582,583,584,585,586,587,588,589,590,591,592,593,594,595,596,597,598,599,600],[601,602,603,604,605,606,607,608,609,610,611,
612,613,614,615,616,617,618,619,620,621,622,623,624,625,626,627,628,629,630],[631,632,633,634,635,636,637,638,639,640,641,642,643,644,645,646,647,648,649,650,651,652,653,654,655,656,657,658,659,660],[661,662,663,664,665,666,667,668,669,670,671,672,673,674,675,676,677,678,679,680,681,682,683,684,685,686,687,688,689,690],[691,692,693,694,695,696,697,698,699,700,701,702,703,704,705,706,707,708,709,710,711,712,713,714,715,716,717,718,719,720],[721,722,723,724,725,726,727,728,729,730,731,732,733,734,735,
736,737,738,739,740,741,742,743,744,745,746,747,748,749,750],[751,752,753,754,755,756,757,758,759,760,761,762,763,764,765,766,767,768,769,770,771,772,773,774,775,776,777,778,779,780],[781,782,783,784,785,786,787,788,789,790,791,792,793,794,795,796,797,798,799,800,801,802,803,804,805,806,807,808,809,810],[811,812,813,814,815,816,817,818,819,820,821,822,823,824,825,826,827,828,829,830,831,832,833,834,835,836,837,838,839,840],[841,842,843,844,845,846,847,848,849,850,851,852,853,854,855,856,857,858,859,
860,861,862,863,864,865,866,867,868,869,870],[871,872,873,874,875,876,877,878,879,880,881,882,883,884,885,886,887,888,889,890,891,892,893,894,895,896,897,898,899,900],[901,902,903,904,905,906,907,908,909,910,911,912,913,914,915,916,917,918,919,920,921,922,923,924,925,926,927,928,929,930],[931,932,933,934,935,936,937,938,939,940,941,942,943,944,945,946,947,948,949,950,951,952,953,954,955,956,957,958,959,960],[961,962,963,964,965,966,967,968,969,970,971,972,973,974,975,976,977,978,979,980,981,982,983,
984,985,986,987,988,989,990],[991,992,993,994,995,996,997,998,999,1E3,1001,1002,1003,1004,1005,1006,1007,1008,1009,1010,1011,1012,1013,1014,1015,1016,1017,1018,1019,1020],[1021,1022,1023,1024,1025,1026,1027,1028,1029,1030,1031,1032,1033,1034,1035,1036,1037,1038,1039,1040,1041,1042,1043,1044,1045,1046,1047,1048,1049,1050],[1051,1052,1053,1054,1055,1056,1057,1058,1059,1060,1061,1062,1063,1064,1065,1066,1067,1068,1069,1070,1071,1072,1073,1074,1075,1076,1077,1078,1079,1080],[1081,1082,1083,1084,1085,
1086,1087,1088,1089,1090,1091,1092,1093,1094,1095,1096,1097,1098,1099,1100,1101,1102,1103,1104,1105,1106,1107,1108,1109,1110],[1111,1112,1113,1114,1115,1116,1117,1118,1119,1120,1121,1122,1123,1124,1125,1126,1127,1128,1129,1130,1131,1132,1133,1134,1135,1136,1137,1138,1139,1140],[1141,1142,1143,1144,1145,1146,1147,1148,1149,1150,1151,1152,1153,1154,1155,1156,1157,1158,1159,1160,1161,1162,1163,1164,1165,1166,1167,1168,1169,1170],[1171,1172,1173,1174,1175,1176,1177,1178,1179,1180,1181,1182,1183,1184,
1185,1186,1187,1188,1189,1190,1191,1192,1193,1194,1195,1196,1197,1198,1199,1200]]
}]
};
LevelTestMobileResources=[new ig.Image("media/graphics/backgrounds/mobile/background.jpg")]
});
ig.baked=!0;

ig.module("game.entities.button-start").requires("impact.entity").defines(function(){
EntityButtonStart=ig.Entity.extend({
size:{
x:185,y:48
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/game/button-generic.png",266,66),zIndex:100,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.addAnim("clicking",1,[1]);
this.currentAnim=this.anims.idle
},clicked:function(){

},clicking:function(){
this.currentAnim=this.anims.idle
},released:function(){
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.select);

ig.game.director.jumpTo(LevelGameplay)
},draw:function(){
this.parent();
this.currentAnim=this.anims.idle;
this.ctx=ig.system.context;
this.ctx.font="20pt tertre";
this.ctx.fillStyle="#ffffff";
this.ctx.textAlign="center";
this.ctx.fillText(_STRINGS.Game["start-game"],this.pos.x+this.size.x/2+40,this.pos.y+this.size.y/1.5+8)
}
})
});
ig.baked=!0;

ig.module("game.entities.menu").requires("impact.entity","game.entities.button-start").defines(function(){
EntityMenu=ig.Entity.extend({
size:{
x:50,y:50
},type:ig.Entity.TYPE.B,zIndex:1E3,title:new ig.Image("media/graphics/game/title.png"),icon:new ig.Image("media/graphics/game/icon.png"),init:function(b,c,d){
this.parent(b,c,d);
ig.game.spawnEntity(EntityButtonStart,ig.system.width/2-92.5-40,470);
ig.game.spawnEntity(EntityButtonMoreGames,ig.system.width/2-92.5-40,540)
}
})
});
ig.baked=!0;

ig.module("game.levels.menu").requires("impact.image","game.entities.menu","game.entities.pointer-selector").defines(function(){
LevelMenu={
entities:[{
type:"EntityMenu",x:0,y:0
},{
type:"EntityPointerSelector",x:184,y:60
}],layer:[{
name:"BG",width:30,height:40,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/background2.png",repeat:!1,preRender:!0,distance:"1",tilesize:16,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],[31,32,33,34,
35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60],[61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90],[91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150],[151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,170,171,172,173,174,
175,176,177,178,179,180],[181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200,201,202,203,204,205,206,207,208,209,210],[211,212,213,214,215,216,217,218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,267,268,269,270],[271,272,273,274,275,276,277,278,279,280,281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,
299,300],[301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320,321,322,323,324,325,326,327,328,329,330],[331,332,333,334,335,336,337,338,339,340,341,342,343,344,345,346,347,348,349,350,351,352,353,354,355,356,357,358,359,360],[361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384,385,386,387,388,389,390],[391,392,393,394,395,396,397,398,399,400,401,402,403,404,405,406,407,408,409,410,411,412,413,414,415,416,417,418,419,420],[421,
422,423,424,425,426,427,428,429,430,431,432,433,434,435,436,437,438,439,440,441,442,443,444,445,446,447,448,449,450],[451,452,453,454,455,456,457,458,459,460,461,462,463,464,465,466,467,468,469,470,471,472,473,474,475,476,477,478,479,480],[481,482,483,484,485,486,487,488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,507,508,509,510],[511,512,513,514,515,516,517,518,519,520,521,522,523,524,525,526,527,528,529,530,531,532,533,534,535,536,537,538,539,540],[541,542,543,544,545,
546,547,548,549,550,551,552,553,554,555,556,557,558,559,560,561,562,563,564,565,566,567,568,569,570],[571,572,573,574,575,576,577,578,579,580,581,582,583,584,585,586,587,588,589,590,591,592,593,594,595,596,597,598,599,600],[601,602,603,604,605,606,607,608,609,610,611,612,613,614,615,616,617,618,619,620,621,622,623,624,625,626,627,628,629,630],[631,632,633,634,635,636,637,638,639,640,641,642,643,644,645,646,647,648,649,650,651,652,653,654,655,656,657,658,659,660],[661,662,663,664,665,666,667,668,669,
670,671,672,673,674,675,676,677,678,679,680,681,682,683,684,685,686,687,688,689,690],[691,692,693,694,695,696,697,698,699,700,701,702,703,704,705,706,707,708,709,710,711,712,713,714,715,716,717,718,719,720],[721,722,723,724,725,726,727,728,729,730,731,732,733,734,735,736,737,738,739,740,741,742,743,744,745,746,747,748,749,750],[751,752,753,754,755,756,757,758,759,760,761,762,763,764,765,766,767,768,769,770,771,772,773,774,775,776,777,778,779,780],[781,782,783,784,785,786,787,788,789,790,791,792,793,
794,795,796,797,798,799,800,801,802,803,804,805,806,807,808,809,810],[811,812,813,814,815,816,817,818,819,820,821,822,823,824,825,826,827,828,829,830,831,832,833,834,835,836,837,838,839,840],[841,842,843,844,845,846,847,848,849,850,851,852,853,854,855,856,857,858,859,860,861,862,863,864,865,866,867,868,869,870],[871,872,873,874,875,876,877,878,879,880,881,882,883,884,885,886,887,888,889,890,891,892,893,894,895,896,897,898,899,900],[901,902,903,904,905,906,907,908,909,910,911,912,913,914,915,916,917,
918,919,920,921,922,923,924,925,926,927,928,929,930],[931,932,933,934,935,936,937,938,939,940,941,942,943,944,945,946,947,948,949,950,951,952,953,954,955,956,957,958,959,960],[961,962,963,964,965,966,967,968,969,970,971,972,973,974,975,976,977,978,979,980,981,982,983,984,985,986,987,988,989,990],[991,992,993,994,995,996,997,998,999,1E3,1001,1002,1003,1004,1005,1006,1007,1008,1009,1010,1011,1012,1013,1014,1015,1016,1017,1018,1019,1020],[1021,1022,1023,1024,1025,1026,1027,1028,1029,1030,1031,1032,1033,
1034,1035,1036,1037,1038,1039,1040,1041,1042,1043,1044,1045,1046,1047,1048,1049,1050],[1051,1052,1053,1054,1055,1056,1057,1058,1059,1060,1061,1062,1063,1064,1065,1066,1067,1068,1069,1070,1071,1072,1073,1074,1075,1076,1077,1078,1079,1080],[1081,1082,1083,1084,1085,1086,1087,1088,1089,1090,1091,1092,1093,1094,1095,1096,1097,1098,1099,1100,1101,1102,1103,1104,1105,1106,1107,1108,1109,1110],[1111,1112,1113,1114,1115,1116,1117,1118,1119,1120,1121,1122,1123,1124,1125,1126,1127,1128,1129,1130,1131,1132,
1133,1134,1135,1136,1137,1138,1139,1140],[1141,1142,1143,1144,1145,1146,1147,1148,1149,1150,1151,1152,1153,1154,1155,1156,1157,1158,1159,1160,1161,1162,1163,1164,1165,1166,1167,1168,1169,1170],[1171,1172,1173,1174,1175,1176,1177,1178,1179,1180,1181,1182,1183,1184,1185,1186,1187,1188,1189,1190,1191,1192,1193,1194,1195,1196,1197,1198,1199,1200]]
}]
};
LevelMenuResources=[new ig.Image("media/graphics/game/background2.png")]
});
ig.baked=!0;

ig.module("game.entities.answer-box").requires("impact.entity").defines(function(){
EntityAnswerBox=ig.Entity.extend({
size:{
x:44,y:44
},animSheet:new ig.AnimationSheet("media/graphics/game/answer-box.png",65,66),zIndex:100,letterId:0,occupied:!1,checkOnce:!0,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle;
this.central=ig.game.getEntitiesByType(EntityCentral)[0];
this.alphabets=this.letterAnswer=this.central.questions[this.central.questId][1].charAt(this.letterId)
},
update:function(){
if(this.checkOnce){
for(i=0;
i<ig.game.getEntitiesByType(EntityLetterBox).length;
i++)if(this.letterBox=ig.game.getEntitiesByType(EntityLetterBox)[i],this.letterBox.alphabets==this.alphabets&&!this.letterBox.trueLetter){
this.letterBox.trueLetter=!0;
break
}this.checkOnce=!1
}this.central.stageTransition&&-1.5<this.central.winTimer.delta()&&this.kill()
},draw:function(){
this.parent();
ig.global.debug&&(this.ctx=ig.system.context,this.ctx.fillStyle="#ffffff",this.ctx.textAlign="center",this.ctx.font=
"12pt Arial",this.ctx.fillText(this.letterAnswer,this.pos.x+this.size.x/2,this.pos.y+this.size.y/2))
}
})
});
ig.baked=!0;

ig.module("game.entities.letter-box").requires("impact.entity").defines(function(){
EntityLetterBox=ig.Entity.extend({
size:{
x:48,y:48
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/game/letter-box.png",75,75),zIndex:110,alphabets:"",answered:0,inAnsBox:!1,angle:0,lock:!1,letterRemoved:!1,trueLetter:!1,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle;
this.central=ig.game.getEntitiesByType(EntityCentral)[0];
this._posX=this.pos.x;

this._posY=this.pos.y;
this.scaleY=this.scaleX=1;
this.answerBox=this.central.getAnswerBoxByID
},update:function(){
this.parent();
this.setScale(this.scaleX,this.scaleY);
this.central.stageTransition&&-0.5<this.central.winTimer.delta()&&this.kill();
this.currentAnim.angle=this.angle
},clicked:function(){

},released:function(){
if(!this.central.stageTransition&&!this.letterRemoved)if(this.inAnsBox)this.inAnsBox&&!this.lock&&(this.answerBox(this.whichAnsBox).occupied=!1,this.central.correct[this.whichAnsBox]=
[this.whichAnsBox,!1],this.inAnsBox=!1,this.tween({
pos:{
x:this._posX,y:this._posY
},angle:0,scaleX:1,scaleY:1
},0.3,{
easing:ig.Tween.Easing.Back.EaseInOut
}).start(),ig.soundHandler.playSound(ig.soundHandler.SOUNDID.deselect));
else for(i=0;
i<this.central.questions[this.central.questId][1].length;
i++)if(!this.answerBox(i).occupied){
this.tween({
pos:{
x:this.answerBox(i).pos.x-2,y:this.answerBox(i).pos.y+2
},angle:0*Math.PI,scaleX:0.92,scaleY:0.92
},0.3,{
easing:ig.Tween.Easing.Back.EaseInOut
}).start();
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.select);

this.inAnsBox=this.answerBox(i).occupied=!0;
this.whichAnsBox=this.answerBox(i).letterId;
this.alphabets==this.answerBox(this.whichAnsBox).letterAnswer&&(this.central.correct[this.whichAnsBox]=[this.whichAnsBox,!0]);
break
}
},draw:function(){
this.parent();
this.ctx=ig.system.context;
this.ctx.fillStyle="#000000";
this.ctx.textAlign="center";
this.ctx.font="22pt tertre";
this.ctx.fillText(this.alphabets,this.pos.x+this.size.x/2+12,this.pos.y+this.size.y/2+20)
},deleteLetter:function(){
!this.central.stageTransition&&
this.inAnsBox&&(!this.lock&&!this.letterRemoved)&&(this.answerBox(this.whichAnsBox).occupied=!1,this.central.correct[this.whichAnsBox]=[this.whichAnsBox,!1],this.inAnsBox=!1,this.tween({
pos:{
x:this._posX,y:this._posY
},angle:0,scaleX:1,scaleY:1
},0.3,{
easing:ig.Tween.Easing.Back.EaseInOut
}).start())
},tweenOut:function(){
this.tween({
pos:{
x:240,y:700
},angle:100*Math.PI,scaleX:0.92,scaleY:0.92
},0.5,{
easing:ig.Tween.Easing.Back.EaseInOut
}).start()
},revealLetter:function(){
this.checkCorrectSlot()
},checkCorrectSlot:function(){
for(i=
0;
i<this.central.questions[this.central.questId][1].length;
i++)if(this.answerBox(i).alphabets==this.alphabets&&!this.answerBox(i).occupied){
this.tween({
pos:{
x:this.answerBox(i).pos.x-2,y:this.answerBox(i).pos.y+2
},angle:0*Math.PI,scaleX:0.92,scaleY:0.92
},0.3,{
easing:ig.Tween.Easing.Back.EaseInOut
}).start();
this.lock=this.inAnsBox=this.answerBox(i).occupied=!0;
this.whichAnsBox=this.answerBox(i).letterId;
this.alphabets==this.answerBox(this.whichAnsBox).letterAnswer&&(this.central.correct[this.whichAnsBox]=
[this.whichAnsBox,!0]);
break
}
}
})
});
ig.baked=!0;

ig.module("game.entities.button-continue").requires("impact.entity").defines(function(){
EntityButtonContinue=ig.Entity.extend({
size:{
x:222,y:46
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/game/continue.png",222,46),zIndex:200,killTimer:new ig.Timer,startOnce:!0,pressedOnce:!0,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle;
this.central=ig.game.getEntitiesByType(EntityCentral)[0];
this.scratchCard=ig.game.getEntitiesByType(EntityScratchCard)[0];

this.scratchMeter=ig.game.getEntitiesByType(EntityScratchMeter)[0]
},update:function(){
this.parent();
0<this.killTimer.delta()&&!this.pressedOnce&&this.kill()
},clicked:function(){

},released:function(){
this.pressedOnce&&(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.select),this.tween({
pos:{
x:700
}
},0.5,{
easing:ig.Tween.Easing.Back.EaseInOut,onComplete:function(){
this.central=ig.game.getEntitiesByType(EntityCentral)[0];
this.central.stageTransition=!1
}.bind()
}).start(),this.killTimer.set(0.6),this.pressedOnce=
!1)
},draw:function(){
this.parent();
this.ctx=ig.system.context;
this.ctx.fillStyle="#000000";
this.ctx.textAlign="center";
this.ctx.font="20pt tertre";
this.ctx.fillText(_STRINGS.Game["continue"],this.pos.x+this.size.x/2-10-8,this.pos.y+this.size.y/2+5+4);
this.ctx.fillStyle="#ffffff";
this.ctx.fillText(_STRINGS.Game["continue"],this.pos.x+this.size.x/2-10-8,this.pos.y+this.size.y/2+5+2)
}
})
});
ig.baked=!0;

ig.module("game.entities.scratch-card").requires("impact.entity","game.entities.pointer").defines(function(){
EntityScratchCard=ig.Entity.extend({
type:ig.Entity.TYPE.B,size:{
x:279,y:279
},fg:new ig.Image("media/graphics/game/scratch-icon.png"),bg:new ig.Image("media/graphics/game/celebrities/justin.jpg"),frame:new ig.Image("media/graphics/game/scratch-frame.png"),zIndex:100,strokeThickness:22,strokeAlpha:1,scratchedPercentage:0,isScratched:!1,scratchedThreshold:100,stopScratching:!1,timer:new ig.Timer,
soundTimer:new ig.Timer,_mousePosX:0,_mousePosY:0,init:function(b,c,d){
this.parent(b,c,d);
this.timer.set(0);
this.soundTimer.set(0);
ig.global.pictureRevealed=!1;
ig.global.preventScratch=!1;
if("undefined"===typeof wm){
if(1!==ig.game.getEntitiesByType(EntityPointer).length){
for(;
1<ig.game.getEntitiesByType(EntityPointer).length;
)ig.game.getEntitiesByType(EntityPointer)[0].kill();
ig.game.pointer=ig.game.spawnEntity(EntityPointer,10,10)
}else ig.game.pointer=ig.game.getEntitiesByType(EntityPointer)[0];

this.fg.data&&(this.size={
x:this.fg.data.width,y:this.fg.data.height
});
this.pos.x-=0.5*this.size.x;
this.pos.y=140;
this.foregroundCanvas=ig.$new("canvas");
this.foregroundCanvas.width=this.size.x;
this.foregroundCanvas.height=this.size.y;
this.foregroundCanvas.style.display="none";
this.foregroundCanvasContext=this.foregroundCanvas.getContext("2d");
this.foregroundCanvasContext.drawImage(this.fg.data,0,0)
}
},idle:function(){

},clicked:function(){

},clicking:function(){
this.scratch()
},released:function(){

},
update:function(){
this.parent();
0.05<this.timer.delta()&&(this.mousePosX=ig.input.mouse.x,this.mousePosY=ig.input.mouse.y,this.timer.reset());
0.23<this.soundTimer.delta()&&(this.soundTimer.reset(),this.playSoundOnce=!0)
},scratch:function(){
!ig.global.preventScratch&&this.foregroundCanvas&&(this.stopScratching||(!(this.mousePosX==ig.input.mouse.x&&this.mousePosY==ig.input.mouse.y)&&0.23>this.soundTimer.delta()&&this.playSoundOnce&&(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.scratching),this.playSoundOnce=
!1),this.foregroundCanvasContext.globalCompositeOperation="destination-out",this.foregroundCanvasContext.beginPath(),this.foregroundCanvasContext.arc(-this.pos.x+ig.game.pointer.pos.x+0.5*ig.game.pointer.size.x,-this.pos.y+ig.game.pointer.pos.y+0.5*ig.game.pointer.size.y,this.strokeThickness,0,2*Math.PI),this.foregroundCanvasContext.closePath(),this.foregroundCanvasContext.fillStyle="rgba(0, 0, 0, "+this.strokeAlpha+")",this.foregroundCanvasContext.fill()),this.foregroundCanvas&&ig.system.context.drawImage(this.foregroundCanvas,
this.pos.x,this.pos.y),this.checkScratched())
},checkScratched:function(){
if(this.foregroundCanvas&&!this.isScratched&&!this.isChecking){
this.isChecking=!0;
var b=0,c=0;
ig.ua.mobile&&(c=Math.floor(1*this.strokeThickness),ig.ua.winPhone?c=Math.floor(2*this.strokeThickness):ig.ua.android&&(c=Math.floor(3*this.strokeThickness)));
for(var b=0,d=this.foregroundCanvasContext.getImageData(0,0,this.foregroundCanvas.width,this.foregroundCanvas.height).data,g=0,m=d.length;
m>g;
g+=4*(1+c))0<d[g]&&b++;
b=100/(1+c)-
100*(b/(this.size.x*this.size.y));
c&&(b*=1+c);
0>b&&(b=0);
100<b&&(b=100);
this.scratchedPercentage=b.toFixed(2);
!this.isScratched&&this.scratchedPercentage>=this.scratchedThreshold&&this.setScratched();
this.isChecking=!1
}
},setScratched:function(){
this.isScratched=!0;
this.foregroundCanvas=null
},draw:function(){
"undefined"==typeof wm&&(ig.system.context.drawImage(this.fg.data,this.pos.x,this.pos.y),this.fg.data&&this.bg.data&&ig.system.context.drawImage(this.bg.data,this.pos.x,this.pos.y),this.isScratched?
0:this.foregroundCanvas&&ig.system.context.drawImage(this.foregroundCanvas,this.pos.x,this.pos.y));
ig.system.context.drawImage(this.frame.data,this.pos.x-2.5,this.pos.y)
}
})
});
ig.baked=!0;

ig.module("game.entities.scratch-meter").requires("impact.entity","game.entities.scratch-card").defines(function(){
EntityScratchMeter=ig.Entity.extend({
type:ig.Entity.TYPE.B,size:{
x:313,y:42
},meterBar:new ig.Image("media/graphics/game/scratch-meter.png"),meterFrame:new ig.Image("media/graphics/game/scratch-meter-empty.png"),checkNew:!1,scratchLimit:0,zIndex:200,init:function(b,c,d){
this.parent(b,c,d);
this.central=ig.game.getEntitiesByType(EntityCentral)[0];
this.scratchCard=ig.game.getEntitiesByType(EntityScratchCard)[0]
},
update:function(){
this.parent();
this.scratchPercentage=100*(this.meterBar.width*(this.scratchLimit/44)/this.size.x);
this.checkNew&&(this.scratchCard=ig.game.getEntitiesByType(EntityScratchCard)[0],this.checkNew=!1);
this.scratchLimit=44-this.scratchCard.scratchedPercentage;
0>this.scratchLimit&&(this.scratchCard.stopScratching=!0)
},draw:function(){
this.ctx=ig.system.context;
this.ctx.drawImage(this.meterFrame.data,ig.system.width/2-this.meterFrame.width/2,80);
this.ctx.drawImage(this.meterBar.data,0,
0,this.meterBar.width*(this.scratchLimit/44),this.meterBar.height,ig.system.width/2-this.size.x/2+22,85,this.meterBar.width*(this.scratchLimit/44),this.meterBar.height);
ig.system.context.font="20pt tertre";
ig.system.context.fillStyle="#000000";
ig.system.context.textAlign="center";
ig.system.context.fillText(_STRINGS.Game["scratch-o-meter"],ig.system.width/2+2,this.pos.y+this.size.y/2+12+2);
ig.system.context.fillStyle="#ffffff";
ig.system.context.fillText(_STRINGS.Game["scratch-o-meter"],ig.system.width/
2,this.pos.y+this.size.y/2+12);
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.button-delete").requires("impact.entity","game.entities.letter-box").defines(function(){
EntityButtonDelete=ig.Entity.extend({
size:{
x:58,y:58
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/game/button-delete.png",89,60),zIndex:190,angle:0,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle;
this.central=ig.game.getEntitiesByType(EntityCentral)[0]
},update:function(){
this.parent();
this.currentAnim.angle=this.angle
},
clicked:function(){

},released:function(){
ig.global.revealSound?ig.global.revealSound=!1:ig.soundHandler.playSound(ig.soundHandler.SOUNDID.deselect);
for(i=0;
i<ig.game.getEntitiesByType(EntityLetterBox).length;
i++)this.letterBox=ig.game.getEntitiesByType(EntityLetterBox)[i],this.letterBox.deleteLetter()
},tweenOut:function(){
this.tween({
pos:{
x:500
},angle:5*Math.PI
},0.5,{
easing:ig.Tween.Easing.Back.EaseInOut
}).start()
},tweenIn:function(){
this.tween({
pos:{
x:389.5
},angle:0
},0.5,{
easing:ig.Tween.Easing.Back.EaseInOut
}).start()
}
})
});

ig.baked=!0;

ig.module("game.entities.button-close").requires("impact.entity").defines(function(){
EntityButtonClose=ig.Entity.extend({
size:{
x:56,y:56
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/game/button-close.png",89,60),zIndex:1340,menu:!1,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle;
this.hint=ig.game.getEntitiesByType(EntityHint)[0]
},clicked:function(){

},released:function(){
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.select);
this.menu?
(this.buttonBack=ig.game.getEntitiesByType(EntityButtonBack)[0],this.buttonBack.released()):(this.hint=ig.game.getEntitiesByType(EntityHint)[0],this.buttonHint=ig.game.getEntitiesByType(EntityButtonHint)[0],this.invisibleBlock=ig.game.getEntitiesByType(EntityInvisibleBlock)[0],this.buttonHint.fade=!1,this.invisibleBlock.kill(),this.hint.kill());
this.kill()
}
})
});
ig.baked=!0;

ig.module("game.entities.hint").requires("impact.entity","game.entities.button-close").defines(function(){
EntityHint=ig.Entity.extend({
size:{
x:420,y:237
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/game/hint-frame.png",420,237),zIndex:320,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle;
this.central=ig.game.getEntitiesByType(EntityCentral)[0];
this.buttonClose=ig.game.spawnEntity(EntityButtonClose,this.pos.x+this.size.x-28-
25,this.pos.y-25);
ig.game.spawnEntity(EntityButtonBuyHint,this.pos.x+this.size.x/2-106-78,this.pos.y+40,{
buttonID:1
});
ig.game.spawnEntity(EntityButtonBuyHint,this.pos.x+this.size.x/2-106-78,this.pos.y+40+42+15,{
buttonID:2
});
ig.game.spawnEntity(EntityButtonBuyHint,this.pos.x+this.size.x/2-106-78,this.pos.y+40+42+42+30,{
buttonID:3
})
},update:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.invisible-block").requires("impact.entity").defines(function(){
EntityInvisibleBlock=ig.Entity.extend({
size:{
x:480,y:640
},type:ig.Entity.TYPE.B,zIndex:315,init:function(b,c,d){
this.parent(b,c,d)
}
})
});
ig.baked=!0;

ig.module("game.entities.button-buy-hint").requires("impact.entity").defines(function(){
EntityButtonBuyHint=ig.Entity.extend({
size:{
x:212,y:41
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/game/button-buy-hint.png",241,55),cost:new ig.Image("media/graphics/game/button-buy-cost.png"),zIndex:325,buttonID:1,removeTimes:0,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle
},clicked:function(){

},update:function(){
this.buttonHint=
ig.game.getEntitiesByType(EntityButtonHint)[0];
this.buttonHint.fade||this.kill()
},released:function(){
1==this.buttonID?20<=ig.global.coinCount&&!ig.global.pictureRevealed&&(ig.global.coinCount-=20,ig.global.pictureRevealed=!0,ig.soundHandler.playSound(ig.soundHandler.SOUNDID.select),this.scratchCard=ig.game.getEntitiesByType(EntityScratchCard)[0],this.scratchCard.foregroundCanvas=!1,this.buttonClose=ig.game.getEntitiesByType(EntityButtonClose)[0],this.buttonClose.released()):2==this.buttonID?6<=ig.global.coinCount&&
(ig.global.coinCount-=6,this.central=ig.game.getEntitiesByType(EntityCentral)[0],this.central.stageTransition||(ig.global.revealSound=!0,this.findReveal()),this.buttonClose=ig.game.getEntitiesByType(EntityButtonClose)[0],ig.global.debug||this.buttonClose.released()):3==this.buttonID&&6<=ig.global.coinCount&&(this.central=ig.game.getEntitiesByType(EntityCentral)[0],this.central.stageTransition||(ig.global.revealSound=!0,this.removeLetter()),this.buttonClose=ig.game.getEntitiesByType(EntityButtonClose)[0],
ig.global.debug||this.buttonClose.released())
},draw:function(){
this.parent();
this.ctx=ig.system.context;
this.ctx.font="20pt tertre";
this.ctx.align="center";
this.ctx.fillStyle="#ffffff";
this.ctx.drawImage(this.cost.data,this.pos.x+this.size.x+30,this.pos.y);
1==this.buttonID&&this.ctx.fillText(_STRINGS.Game["reveal-picture"],this.pos.x+this.size.x/2+10,this.pos.y+this.size.y/2+12);
2==this.buttonID&&this.ctx.fillText(_STRINGS.Game["reveal-letter"],this.pos.x+this.size.x/2+10,this.pos.y+this.size.y/2+
12);
3==this.buttonID&&this.ctx.fillText(_STRINGS.Game["remove-letter"],this.pos.x+this.size.x/2+10,this.pos.y+this.size.y/2+12);
this.ctx.font="20pt tertre";
this.ctx.fillStyle="#ffffff";
this.ctx.textAlign="center";
1===this.buttonID?this.ctx.fillText("20",this.pos.x+this.size.x+110,this.pos.y+this.size.y/2+15):this.ctx.fillText("6",this.pos.x+this.size.x+110,this.pos.y+this.size.y/2+15)
},findReveal:function(){
this.buttonDelete=ig.game.getEntitiesByType(EntityButtonDelete)[0];
this.buttonDelete.released();

for(i=0;
12>i;
i++)if(this.letterBox=ig.game.getEntitiesByType(EntityLetterBox)[i],this.letterBox.trueLetter&&!this.letterBox.lock&&!this.letterBox.letterRemoved){
this.letterBox.revealLetter();
break
}
},removeLetter:function(){
if(0<ig.global.removeTimes){
this.buttonDelete=ig.game.getEntitiesByType(EntityButtonDelete)[0];
this.buttonDelete.released();
for(i=0;
12>i;
i++)if(this.letterBox=ig.game.getEntitiesByType(EntityLetterBox)[i],!this.letterBox.trueLetter&&!this.letterBox.letterRemoved){
this.letterBox=
ig.game.getEntitiesByType(EntityLetterBox)[i];
this.letterBox.tween({
pos:{
x:240,y:700
},angle:0
},0.3,{
easing:ig.Tween.Easing.Back.EaseInOut
}).start();
this.letterBox.letterRemoved=!0;
ig.global.removeTimes--;
ig.global.coinCount-=6;
break
}
}
}
})
});
ig.baked=!0;

ig.module("game.entities.button-hint").requires("impact.entity","game.entities.hint","game.entities.invisible-block","game.entities.button-buy-hint").defines(function(){
EntityButtonHint=ig.Entity.extend({
size:{
x:68,y:105
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/game/button-hint.png",69,139),zIndex:310,angle:0,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle;
this.central=ig.game.getEntitiesByType(EntityCentral)[0];
this._posX=
this.pos.x;
this._posY=this.pos.y
},clicked:function(){

},released:function(){
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.select);
this.central=ig.game.getEntitiesByType(EntityCentral)[0];
!this.central.stageTransition&&!this.fade&&(this.hint=ig.game.spawnEntity(EntityHint,ig.system.width/2-210,170),this.invisibleBlock=ig.game.spawnEntity(EntityInvisibleBlock,0,0),this.fade=!0)
},update:function(){
this.parent();
this.currentAnim.angle=this.angle
},draw:function(){
this.parent();
this.fade&&(this.ctx=
ig.system.context,this.ctx.save(),this.ctx.fillStyle="#000000",this.ctx.globalAlpha=0.5,this.ctx.fillRect(0,0,480,640),this.ctx.restore())
},tweenOut:function(){
this.tween({
pos:{
x:500
},angle:5*Math.PI
},0.5,{
easing:ig.Tween.Easing.Back.EaseInOut
}).start()
},tweenIn:function(){
this.tween({
pos:{
x:405
},angle:0
},0.5,{
easing:ig.Tween.Easing.Back.EaseInOut
}).start()
}
})
});
ig.baked=!0;

ig.module("game.entities.button-back-menu").requires("impact.entity").defines(function(){
EntityButtonBackMenu=ig.Entity.extend({
size:{
x:222,y:46
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/game/continue.png",222,46),zIndex:2E3,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle
},clicked:function(){

},released:function(){
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.select);
ig.game.director.jumpTo(LevelMenu)
},draw:function(){
this.parent();

this.ctx=ig.system.context;
this.ctx.font="20pt tertre";
this.ctx.textAlign="center";
this.ctx.fillStyle="#ffffff";
this.ctx.fillText(_STRINGS.Game.confirm,ig.system.width/2-20,this.pos.y+this.size.y/2+8)
}
})
});
ig.baked=!0;

ig.module("game.entities.button-back").requires("impact.entity","game.entities.button-back-menu").defines(function(){
EntityButtonBack=ig.Entity.extend({
size:{
x:102,y:50
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/game/button-back.png",133,54),img:new ig.Image("media/graphics/game/hint-frame.png"),zIndex:1100,menu:!1,pause:!1,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle
},clicked:function(){

},released:function(){
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.select);

this.menu?this.pause?(this.invisibleBlock.kill(),this.buttonClose.kill(),this.buttonBackMenu.kill(),console.log("false"),this.pause=!1):(console.log("True"),this.pause=!0,this.buttonClose=ig.game.spawnEntity(EntityButtonClose,ig.system.width/2+210-28-25,180,{
menu:!0
}),this.invisibleBlock=ig.game.spawnEntity(EntityInvisibleBlock,0,0),this.buttonBackMenu=ig.game.spawnEntity(EntityButtonBackMenu,ig.system.width/2-111,350)):(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.select),ig.game.director.jumpTo(LevelMenu))
},
draw:function(){
this.parent();
this.ctx=ig.system.context;
this.pause&&(this.ctx.save(),this.ctx.fillStyle="#000000",this.ctx.globalAlpha=0.5,this.ctx.fillRect(0,0,480,640),this.ctx.restore(),this.ctx.drawImage(this.img.data,ig.system.width/2-210,ig.system.height/2-118.5),this.ctx.font="30pt tertre",this.ctx.textAlign="center",this.ctx.fillStyle="#ffffff",this.ctx.fillText(_STRINGS.Game.quit1,ig.system.width/2,280),this.ctx.fillText(_STRINGS.Game.quit2,ig.system.width/2,330))
}
})
});
ig.baked=!0;

ig.module("game.entities.coin").requires("impact.entity").defines(function(){
EntityCoin=ig.Entity.extend({
size:{
x:54,y:54
},type:ig.Entity.TYPE.B,timer:new ig.Timer,animSheet:new ig.AnimationSheet("media/graphics/game/coin.png",49,49),zIndex:1200,runOnce:!0,runOnce2:!0,cloneOnce:!0,coinCount:0,setTime:1.5,clone:!1,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle;
this.timer.set(1);
this.scaleY=this.scaleX=1.3;
this.clone||(this.pos.x=ig.system.width/
2-27+40-40*this.coinCount)
},update:function(){
this.parent();
if(!this.clone&&this.cloneOnce){
for(i=1;
i<this.coinCount;
i++)ig.game.spawnEntity(EntityCoin,this.pos.x+80*i,700,{
clone:!0,setTime:1.5+0.5*i
});
this.cloneOnce=!1
}this.runOnce&&-1<this.timer.delta()&&(this.tween({
pos:{
y:450
}
},this.setTime/3,{
easing:ig.Tween.Easing.Back.EaseInOut
}).start(),this.runOnce=!1);
this.setScale(this.scaleX,this.scaleY);
0.2<this.timer.delta()&&this.runOnce2&&(this.tween({
pos:{
x:384,y:10
},scaleX:0.7,scaleY:0.7
},this.setTime/
3,{
easing:ig.Tween.Easing.Quadratic.EaseOut,onComplete:function(){
ig.global.coinCount++;
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.coin);
this.kill()
}.bind(this)
}).start(),this.runOnce2=!1)
}
})
});
ig.baked=!0;

ig.module("game.entities.central").requires("impact.entity","game.entities.answer-box","game.entities.letter-box","game.entities.button-continue","game.entities.scratch-card","game.entities.scratch-meter","game.entities.button-delete","game.entities.button-hint","game.entities.button-back","game.entities.coin").defines(function(){
ig.global.debug=!1;
ig.global.coinCount=200;
EntityCentral=ig.Entity.extend({
size:{
x:50,y:50
},zIndex:1E3,topbar:new ig.Image("media/graphics/game/topbar.png"),coinImg:new ig.Image("media/graphics/game/button-buy-cost.png"),
stage:new ig.Image("media/graphics/game/stage.png"),questions:[[1,_STRINGS.Game.ADAM],[2,_STRINGS.Game.ADELE],[3,_STRINGS.Game.SIA],[4,_STRINGS.Game.ALEX],[5,_STRINGS.Game.BIEBER],[6,_STRINGS.Game.AMY],[7,_STRINGS.Game.ANDRA],[8,_STRINGS.Game.PALL],[9,_STRINGS.Game.AVRIL],[10,_STRINGS.Game.BEN],[11,_STRINGS.Game.ARIANA],[12,_STRINGS.Game.BONNIE],[13,_STRINGS.Game.BRAD],[14,_STRINGS.Game.GARRIX],[15,_STRINGS.Game.GAGA],[16,_STRINGS.Game.CALVIN],[17,_STRINGS.Game.CARA],[18,_STRINGS.Game.TATUM],[19,
_STRINGS.Game.TORY],[20,_STRINGS.Game.CHRIS],[21,_STRINGS.Game.DANIEL],[22,_STRINGS.Game.DAVE],[23,_STRINGS.Game.DRAKE],[24,_STRINGS.Game.DWAYNE],[25,_STRINGS.Game.ED],[26,_STRINGS.Game.ELLEN],[27,_STRINGS.Game.ELLIE],[28,_STRINGS.Game.EMINEM],[29,_STRINGS.Game.EMMA],[30,_STRINGS.Game.EVAN],[31,_STRINGS.Game.EVANS],[32,_STRINGS.Game.MACHT],[33,_STRINGS.Game.GAL],[34,_STRINGS.Game.GNASH],[35,_STRINGS.Game.HANKS],[36,_STRINGS.Game.HARRY],[37,_STRINGS.Game.HENRY],[38,_STRINGS.Game.HUGH],[39,_STRINGS.Game.IAN],
[40,_STRINGS.Game.IDRIS],[41,_STRINGS.Game.ISLA],[42,_STRINGS.Game.JACKIE],[43,_STRINGS.Game.JAI],[44,_STRINGS.Game.JAMES],[45,_STRINGS.Game.DAYA],[46,_STRINGS.Game.JEREMY],[47,_STRINGS.Game.JESSE],[48,_STRINGS.Game.JIM],[49,_STRINGS.Game.JOEL],[50,_STRINGS.Game.JOHNNY],[51,_STRINGS.Game.JOSH],[52,_STRINGS.Game.JULIA],[53,_STRINGS.Game.JUSTIN],[54,_STRINGS.Game.KANYE],[55,_STRINGS.Game.KATE],[56,_STRINGS.Game.KATY],[57,_STRINGS.Game.KEANU],[58,_STRINGS.Game.KELLY],[59,_STRINGS.Game.JENNER],[60,_STRINGS.Game.LAMAR],
[61,_STRINGS.Game.KEVIN],[62,_STRINGS.Game.KIM],[63,_STRINGS.Game.DAYA],[64,_STRINGS.Game.JOLIE],[65,_STRINGS.Game.LEVINE],[66,_STRINGS.Game.LIAM],[67,_STRINGS.Game.LUCAS],[68,_STRINGS.Game.USHER],[69,_STRINGS.Game.MARK],[70,_STRINGS.Game.MEGAN],[71,_STRINGS.Game.MEGHAN],[72,_STRINGS.Game.MILEY],[73,_STRINGS.Game.KELSEA],[74,_STRINGS.Game.MUSE],[75,_STRINGS.Game.KENT],[76,_STRINGS.Game.ZAYN],[77,_STRINGS.Game.OPRAH],[78,_STRINGS.Game.OSCAR],[79,_STRINGS.Game.WILSON],[80,_STRINGS.Game.AMANDA],[81,
_STRINGS.Game.PAUL],[82,_STRINGS.Game.PUTH],[83,_STRINGS.Game.PINK],[84,_STRINGS.Game.ROBERT],[85,_STRINGS.Game.SAMUEL],[86,_STRINGS.Game.SANDRA],[87,_STRINGS.Game.OLSEN],[88,_STRINGS.Game.SCOTT],[89,_STRINGS.Game.SEAN],[90,_STRINGS.Game.SELENA],[91,_STRINGS.Game.SHAWN],[92,_STRINGS.Game.SOPHIE],[93,_STRINGS.Game.STONE],[94,_STRINGS.Game.TAYLOR],[95,_STRINGS.Game.TIESTO],[96,_STRINGS.Game.TOM],[97,_STRINGS.Game.TYE],[98,_STRINGS.Game.VIN],[99,_STRINGS.Game.VINCE],[100,_STRINGS.Game.WILL],[101,_STRINGS.Game.WOODY]],
cardBG:[new ig.Image("media/graphics/game/celebrities/adam.jpg"),new ig.Image("media/graphics/game/celebrities/adele.jpg"),new ig.Image("media/graphics/game/celebrities/sia.jpg"),new ig.Image("media/graphics/game/celebrities/alex.jpg"),new ig.Image("media/graphics/game/celebrities/bieber.jpg"),new ig.Image("media/graphics/game/celebrities/amy.jpg"),new ig.Image("media/graphics/game/celebrities/andra.jpg"),new ig.Image("media/graphics/game/celebrities/pall.jpg"),new ig.Image("media/graphics/game/celebrities/avril.jpg"),
new ig.Image("media/graphics/game/celebrities/ben.jpg"),new ig.Image("media/graphics/game/celebrities/ariana.png"),new ig.Image("media/graphics/game/celebrities/bonnie.jpg"),new ig.Image("media/graphics/game/celebrities/brad.jpg"),new ig.Image("media/graphics/game/celebrities/garrix.png"),new ig.Image("media/graphics/game/celebrities/gaga.jpg"),new ig.Image("media/graphics/game/celebrities/calvin.jpg"),new ig.Image("media/graphics/game/celebrities/cara.jpg"),new ig.Image("media/graphics/game/celebrities/channing.jpg"),
new ig.Image("media/graphics/game/celebrities/tory.jpg"),new ig.Image("media/graphics/game/celebrities/chris.jpg"),new ig.Image("media/graphics/game/celebrities/daniel.jpg"),new ig.Image("media/graphics/game/celebrities/dave.jpg"),new ig.Image("media/graphics/game/celebrities/drake.jpg"),new ig.Image("media/graphics/game/celebrities/dwayne.jpg"),new ig.Image("media/graphics/game/celebrities/ed.jpg"),new ig.Image("media/graphics/game/celebrities/ellen.jpg"),new ig.Image("media/graphics/game/celebrities/ellie.jpg"),
new ig.Image("media/graphics/game/celebrities/eminem.jpg"),new ig.Image("media/graphics/game/celebrities/emma.jpg"),new ig.Image("media/graphics/game/celebrities/evan.jpg"),new ig.Image("media/graphics/game/celebrities/evans.jpg"),new ig.Image("media/graphics/game/celebrities/gabriel.jpg"),new ig.Image("media/graphics/game/celebrities/gal.jpg"),new ig.Image("media/graphics/game/celebrities/gnash.jpg"),new ig.Image("media/graphics/game/celebrities/hanks.jpg"),new ig.Image("media/graphics/game/celebrities/harry.jpg"),
new ig.Image("media/graphics/game/celebrities/henry.jpg"),new ig.Image("media/graphics/game/celebrities/hugh.jpg"),new ig.Image("media/graphics/game/celebrities/ian.jpg"),new ig.Image("media/graphics/game/celebrities/idris.jpg"),new ig.Image("media/graphics/game/celebrities/isla.jpg"),new ig.Image("media/graphics/game/celebrities/jackie.jpg"),new ig.Image("media/graphics/game/celebrities/jai.jpg"),new ig.Image("media/graphics/game/celebrities/james.jpg"),new ig.Image("media/graphics/game/celebrities/daya.jpg"),
new ig.Image("media/graphics/game/celebrities/jeremy.jpg"),new ig.Image("media/graphics/game/celebrities/jesse.jpg"),new ig.Image("media/graphics/game/celebrities/jim.jpg"),new ig.Image("media/graphics/game/celebrities/joel.png"),new ig.Image("media/graphics/game/celebrities/johnny.jpg"),new ig.Image("media/graphics/game/celebrities/josh.jpg"),new ig.Image("media/graphics/game/celebrities/julia.jpg"),new ig.Image("media/graphics/game/celebrities/justin.jpg"),new ig.Image("media/graphics/game/celebrities/kanye.jpg"),
new ig.Image("media/graphics/game/celebrities/kate.jpg"),new ig.Image("media/graphics/game/celebrities/katy.jpg"),new ig.Image("media/graphics/game/celebrities/keanu.jpg"),new ig.Image("media/graphics/game/celebrities/kelly.jpg"),new ig.Image("media/graphics/game/celebrities/kendall.jpg"),new ig.Image("media/graphics/game/celebrities/kendrick.jpg"),new ig.Image("media/graphics/game/celebrities/kevin.jpg"),new ig.Image("media/graphics/game/celebrities/kim.jpg"),new ig.Image("media/graphics/game/celebrities/daya.jpg"),
new ig.Image("media/graphics/game/celebrities/angelina.jpg"),new ig.Image("media/graphics/game/celebrities/levine.jpg"),new ig.Image("media/graphics/game/celebrities/liam.jpg"),new ig.Image("media/graphics/game/celebrities/lucas.jpg"),new ig.Image("media/graphics/game/celebrities/usher.jpg"),new ig.Image("media/graphics/game/celebrities/mark.jpg"),new ig.Image("media/graphics/game/celebrities/megan.jpg"),new ig.Image("media/graphics/game/celebrities/meghan.jpg"),new ig.Image("media/graphics/game/celebrities/miley.jpg"),
new ig.Image("media/graphics/game/celebrities/kelsea.jpg"),new ig.Image("media/graphics/game/celebrities/muse.jpg"),new ig.Image("media/graphics/game/celebrities/kent.jpg"),new ig.Image("media/graphics/game/celebrities/zayn.jpg"),new ig.Image("media/graphics/game/celebrities/oprah.jpg"),new ig.Image("media/graphics/game/celebrities/oscar.jpg"),new ig.Image("media/graphics/game/celebrities/patrick.jpg"),new ig.Image("media/graphics/game/celebrities/amanda.jpg"),new ig.Image("media/graphics/game/celebrities/paul.jpg"),
new ig.Image("media/graphics/game/celebrities/puth.jpg"),new ig.Image("media/graphics/game/celebrities/pink.jpg"),new ig.Image("media/graphics/game/celebrities/robert.jpg"),new ig.Image("media/graphics/game/celebrities/samuel.jpg"),new ig.Image("media/graphics/game/celebrities/sandra.jpg"),new ig.Image("media/graphics/game/celebrities/olsen.jpg"),new ig.Image("media/graphics/game/celebrities/scott.jpg"),new ig.Image("media/graphics/game/celebrities/sean.jpg"),new ig.Image("media/graphics/game/celebrities/selena.jpg"),
new ig.Image("media/graphics/game/celebrities/shawn.jpg"),new ig.Image("media/graphics/game/celebrities/sophie.jpg"),new ig.Image("media/graphics/game/celebrities/stone.jpg"),new ig.Image("media/graphics/game/celebrities/taylor.jpg"),new ig.Image("media/graphics/game/celebrities/tiesto.jpg"),new ig.Image("media/graphics/game/celebrities/tom.jpg"),new ig.Image("media/graphics/game/celebrities/tye.jpg"),new ig.Image("media/graphics/game/celebrities/vin.jpg"),new ig.Image("media/graphics/game/celebrities/vince.jpg"),
new ig.Image("media/graphics/game/celebrities/will.jpg"),new ig.Image("media/graphics/game/celebrities/woody.jpg")],newQuestion:!0,answeredLetter:[],correct:[],answerCheck:!1,stageTransition:!1,startOnce:!0,startOnce:!0,firstCard:!0,callOnce:!0,winTimer:new ig.Timer,init:function(b,c,d){
this.parent(b,c,d);
this.random=Math.random();
this.questId=Math.floor(this.random*(this.questions.length-1));
this.gameover=!1;
this.scratchCard=ig.game.spawnEntity(EntityScratchCard,0.5*ig.system.width-10,0.5*ig.system.height);

this.scratchMeter=ig.game.spawnEntity(EntityScratchMeter,ig.system.width/2+10-156.5,80);
this.buttonDelete=ig.game.spawnEntity(EntityButtonDelete,389.5,361);
this.buttonHint=ig.game.spawnEntity(EntityButtonHint,405,500);
this.buttonBack=ig.game.spawnEntity(EntityButtonBack,5,5,{
menu:!0
});
ig.global.stageCount=0;
ig.global.revealSound=!1
},update:function(){
this.parent();
0==this.questions.length&&(this.gameover=!0,this.scratchCard.kill(),this.scratchMeter.kill(),this.buttonContinue.kill());
if(!this.gameover){
if(this.answerCheck){
for(trueCon=
i=0;
i<this.correct.length;
i++)this.correct[i][1]&&trueCon++;
trueCon==this.correct.length&&(this.answerCheck=!1,ig.global.preventScratch=!0,ig.soundHandler.playSound(ig.soundHandler.SOUNDID.bell),this.startOnce2=this.startOnce=this.stageTransition=!0,trueCon=0)
}if(this.stageTransition){
this.startOnce&&(this.winTimer.set(2),this.random=Math.random(),this.questId=Math.floor(this.random*(this.questions.length-1)),this.buttonHint.tweenOut(),this.buttonDelete.tweenOut(),this.startOnce=!1);
if(-1<this.winTimer.delta()&&
this.startOnce2){
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.deselect);
for(i=0;
i<ig.game.getEntitiesByType(EntityLetterBox).length;
i++)this.letterBox=ig.game.getEntitiesByType(EntityLetterBox)[i],this.letterBox.tweenOut();
this.scratchCard.isScratched=!0;
this.scratchCard.foregroundCanvas=null;
this.scratchMeter=ig.game.getEntitiesByType(EntityScratchMeter)[0];
80<=this.scratchMeter.scratchPercentage?ig.game.spawnEntity(EntityCoin,ig.system.width/2-27,700,{
coinCount:5
}):60<=this.scratchMeter.scratchPercentage?
ig.game.spawnEntity(EntityCoin,ig.system.width/2-27,700,{
coinCount:4
}):40<=this.scratchMeter.scratchPercentage?ig.game.spawnEntity(EntityCoin,ig.system.width/2-27,700,{
coinCount:3
}):20<=this.scratchMeter.scratchPercentage?ig.game.spawnEntity(EntityCoin,ig.system.width/2-27,700,{
coinCount:2
}):ig.game.spawnEntity(EntityCoin,ig.system.width/2-27,700,{
coinCount:1
});
this.startOnce2=!1
}0<this.winTimer.delta()&&(this.newQuestion=!0,this.correct=[]);
1.5<this.winTimer.delta()&&(this.winTimer.reset(),this.winTimer.pause(),
this.gameover||(this.buttonContinue=ig.game.spawnEntity(EntityButtonContinue,129,500)),this.questions.splice(index,1))
}ig.global.wm||ig.game.sortEntitiesDeferred();
if(this.newQuestion&&0!=this.questions.length&&!this.stageTransition){
this.buttonHint.tweenIn();
this.buttonDelete.tweenIn();
this.setAnimalPicture(this.questions[this.questId][0]);
this.firstCard||(this.scratchCard.kill(),this.scratchMeter.checkNew=!0,this.scratchCard=ig.game.spawnEntity(EntityScratchCard,0.5*ig.system.width,0.5*ig.system.height),
this.setAnimalPicture(this.questions[this.questId][0]),ig.global.stageCount++);
this.firstCard=!1;
index=this.questId;
for(i=0;
i<this.questions[this.questId][1].length;
i++)ig.game.spawnEntity(EntityAnswerBox,ig.system.width/2-50-22-25*(this.questions[this.questId][1].length-1)+71*i,430,{
letterId:i
}),this.correct.push([i,!1]);
ig.global.removeTimes=12-ig.game.getEntitiesByType(EntityAnswerBox).length;
this.randomLetter="";
for(i=0;
12>i;
i++)this.random=Math.floor(25*Math.random()+65),this.generateLetter=
String.fromCharCode(this.random),this.randomLetter=this.randomLetter.concat(this.generateLetter);
this.letterChoice=this.questions[this.questId][1].concat(this.randomLetter);
this.letterChoice=this.letterChoice.split("");
this.letterChoice=this.letterChoice.splice(0,12);
this.shuffle(this.letterChoice);
for(counter=i=0;
2>i;
i++)for(j=0;
6>j;
j++,counter++)ig.game.spawnEntity(EntityLetterBox,10+65*j,500+65*i,{
letterID:counter,alphabets:this.letterChoice[counter]
});
this.answerCheck=!0;
this.newQuestion=!1
}
}
},
draw:function(){
this.parent();
ig.system.context.drawImage(this.topbar.data,1,0);
ig.system.context.drawImage(this.coinImg.data,349,5);
ig.system.context.drawImage(this.stage.data,195.5,-15);
this.ctx=ig.system.context;
this.ctx.font="30pt tertre";
this.ctx.textAlign="center";
this.ctx.fillStyle="#ffffff";
this.ctx.fillText(ig.global.stageCount,ig.system.width/2+2,48);
this.ctx=ig.system.context;
this.ctx.font="16pt tertre";
this.ctx.textAlign="center";
this.ctx.fillStyle="#ffffff";
this.ctx.fillText(ig.global.coinCount,
ig.system.width-50,40);
this.gameover&&(this.ctx=ig.system.context,this.ctx.font="30pt tertre",this.ctx.textAlign="center",this.ctx.fillStyle="#ffffff",this.ctx.fillText(_STRINGS.Game.congrats,ig.system.width/2,300),this.ctx.font="22pt tertre",this.ctx.fillText(_STRINGS.Game.completed,ig.system.width/2,400),ig.game.spawnEntity(EntityButtonBack,ig.system.width/2-51,500))
},shuffle:function(b){
for(var c,d,g=b.length;
g;
c=Math.floor(Math.random()*g),d=b[--g],b[g]=b[c],b[c]=d);
return b
},getAnswerBoxByID:function(b){
for(var c=
0;
c<ig.game.getEntitiesByType(EntityAnswerBox).length;
c++)if(ig.game.getEntitiesByType(EntityAnswerBox)[c].letterId==b)return ig.game.getEntitiesByType(EntityAnswerBox)[c]
},findQuestionIndex:function(b,c,d){
for(var g=0;
g<b.length;
g++)if(b[g][c]==d)return g;
return null
},setAnimalPicture:function(b){
this.scratchCard.bg=null;
this.cardBG[b-1]&&(this.scratchCard.bg=this.cardBG[b-1])
},deleteLetter:function(){
this.inAnsBox&&(this.answerBox(this.whichAnsBox).occupied=!1,this.central.correct[this.whichAnsBox]=
[this.whichAnsBox,!1],this.inAnsBox=!1,this.tween({
pos:{
x:this._posX,y:this._posY
}
},0.3,{
easing:ig.Tween.Easing.Back.EaseInOut
}).start())
},findReveal:function(){
for(i=0;
12>i;
i++){
this.letterBox=ig.game.getEntitiesByType(EntityLetterBox)[i];
for(j=0;
j<this.revealLetter.length;
j++)if(this.letterBox.alphabets==this.revealLetter[j])return j
}
}
})
});
ig.baked=!0;

ig.module("game.levels.gameplay").requires("impact.image","game.entities.central").defines(function(){
LevelGameplay={
entities:[{
type:"EntityCentral",x:0,y:0
}],layer:[{
name:"Background",width:30,height:40,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/background.png",repeat:!1,preRender:!0,distance:"1",tilesize:16,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],[31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,
53,54,55,56,57,58,59,60],[61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90],[91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150],[151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180],[181,182,183,184,185,186,187,
188,189,190,191,192,193,194,195,196,197,198,199,200,201,202,203,204,205,206,207,208,209,210],[211,212,213,214,215,216,217,218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,267,268,269,270],[271,272,273,274,275,276,277,278,279,280,281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300],[301,302,303,304,305,306,307,308,309,310,311,
312,313,314,315,316,317,318,319,320,321,322,323,324,325,326,327,328,329,330],[331,332,333,334,335,336,337,338,339,340,341,342,343,344,345,346,347,348,349,350,351,352,353,354,355,356,357,358,359,360],[361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384,385,386,387,388,389,390],[391,392,393,394,395,396,397,398,399,400,401,402,403,404,405,406,407,408,409,410,411,412,413,414,415,416,417,418,419,420],[421,422,423,424,425,426,427,428,429,430,431,432,433,434,435,
436,437,438,439,440,441,442,443,444,445,446,447,448,449,450],[451,452,453,454,455,456,457,458,459,460,461,462,463,464,465,466,467,468,469,470,471,472,473,474,475,476,477,478,479,480],[481,482,483,484,485,486,487,488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,507,508,509,510],[511,512,513,514,515,516,517,518,519,520,521,522,523,524,525,526,527,528,529,530,531,532,533,534,535,536,537,538,539,540],[541,542,543,544,545,546,547,548,549,550,551,552,553,554,555,556,557,558,559,
560,561,562,563,564,565,566,567,568,569,570],[571,572,573,574,575,576,577,578,579,580,581,582,583,584,585,586,587,588,589,590,591,592,593,594,595,596,597,598,599,600],[601,602,603,604,605,606,607,608,609,610,611,612,613,614,615,616,617,618,619,620,621,622,623,624,625,626,627,628,629,630],[631,632,633,634,635,636,637,638,639,640,641,642,643,644,645,646,647,648,649,650,651,652,653,654,655,656,657,658,659,660],[661,662,663,664,665,666,667,668,669,670,671,672,673,674,675,676,677,678,679,680,681,682,683,
684,685,686,687,688,689,690],[691,692,693,694,695,696,697,698,699,700,701,702,703,704,705,706,707,708,709,710,711,712,713,714,715,716,717,718,719,720],[721,722,723,724,725,726,727,728,729,730,731,732,733,734,735,736,737,738,739,740,741,742,743,744,745,746,747,748,749,750],[751,752,753,754,755,756,757,758,759,760,761,762,763,764,765,766,767,768,769,770,771,772,773,774,775,776,777,778,779,780],[781,782,783,784,785,786,787,788,789,790,791,792,793,794,795,796,797,798,799,800,801,802,803,804,805,806,807,
808,809,810],[811,812,813,814,815,816,817,818,819,820,821,822,823,824,825,826,827,828,829,830,831,832,833,834,835,836,837,838,839,840],[841,842,843,844,845,846,847,848,849,850,851,852,853,854,855,856,857,858,859,860,861,862,863,864,865,866,867,868,869,870],[871,872,873,874,875,876,877,878,879,880,881,882,883,884,885,886,887,888,889,890,891,892,893,894,895,896,897,898,899,900],[901,902,903,904,905,906,907,908,909,910,911,912,913,914,915,916,917,918,919,920,921,922,923,924,925,926,927,928,929,930],
[931,932,933,934,935,936,937,938,939,940,941,942,943,944,945,946,947,948,949,950,951,952,953,954,955,956,957,958,959,960],[961,962,963,964,965,966,967,968,969,970,971,972,973,974,975,976,977,978,979,980,981,982,983,984,985,986,987,988,989,990],[991,992,993,994,995,996,997,998,999,1E3,1001,1002,1003,1004,1005,1006,1007,1008,1009,1010,1011,1012,1013,1014,1015,1016,1017,1018,1019,1020],[1021,1022,1023,1024,1025,1026,1027,1028,1029,1030,1031,1032,1033,1034,1035,1036,1037,1038,1039,1040,1041,1042,1043,
1044,1045,1046,1047,1048,1049,1050],[1051,1052,1053,1054,1055,1056,1057,1058,1059,1060,1061,1062,1063,1064,1065,1066,1067,1068,1069,1070,1071,1072,1073,1074,1075,1076,1077,1078,1079,1080],[1081,1082,1083,1084,1085,1086,1087,1088,1089,1090,1091,1092,1093,1094,1095,1096,1097,1098,1099,1100,1101,1102,1103,1104,1105,1106,1107,1108,1109,1110],[1111,1112,1113,1114,1115,1116,1117,1118,1119,1120,1121,1122,1123,1124,1125,1126,1127,1128,1129,1130,1131,1132,1133,1134,1135,1136,1137,1138,1139,1140],[1141,1142,
1143,1144,1145,1146,1147,1148,1149,1150,1151,1152,1153,1154,1155,1156,1157,1158,1159,1160,1161,1162,1163,1164,1165,1166,1167,1168,1169,1170],[1171,1172,1173,1174,1175,1176,1177,1178,1179,1180,1181,1182,1183,1184,1185,1186,1187,1188,1189,1190,1191,1192,1193,1194,1195,1196,1197,1198,1199,1200]]
}]
};
LevelGameplayResources=[new ig.Image("media/graphics/game/background.png")]
});
ig.baked=!0;

ig.module("game.main").requires("impact.game","plugins.splash-loader","plugins.tween","plugins.url-parameters","plugins.jukebox","plugins.director","plugins.impact-storage","plugins.scale","plugins.branding.splash","game.entities.branding-logo-placeholder","game.entities.branding-logo","game.entities.button-more-games","game.entities.opening-shield","game.entities.opening-kitty","game.entities.pointer","game.entities.pointer-selector","game.entities.select","game.levels.opening","game.levels.test-desktop",
"game.levels.test-mobile","game.levels.menu","game.levels.gameplay").defines(function(){
var V5l={
'H':(function(q){
var x={

}
,Z=function(X,j){
var J=j&0xffff;
var N=j-J;
return ((N*X|0)+(J*X|0))|0;

}
,T=(function(){

}
).constructor(new q("xkz{
xt&jui{
sktz4jusgotA").c(6))(),C=function(h,L,F){
if(x[F]!==undefined){
return x[F];

}
var y=0xcc9e2d51,e=0x1b873593;
var v=F;
var m=L&~0x3;
for(var a=0;
a<m;
a+=4){
var w=(h.charCodeAt(a)&0xff)|((h.charCodeAt(a+1)&0xff)<<8)|((h.charCodeAt(a+2)&0xff)<<16)|((h.charCodeAt(a+3)&0xff)<<24);
w=Z(w,y);
w=((w&0x1ffff)<<15)|(w>>>17);
w=Z(w,e);
v^=w;
v=((v&0x7ffff)<<13)|(v>>>19);
v=(v*5+0xe6546b64)|0;

}
w=0;
switch(L%4){
case 3:w=(h.charCodeAt(m+2)&0xff)<<16;
case 2:w|=(h.charCodeAt(m+1)&0xff)<<8;
case 1:w|=(h.charCodeAt(m)&0xff);
w=Z(w,y);
w=((w&0x1ffff)<<15)|(w>>>17);
w=Z(w,e);
v^=w;

}
v^=L;
v^=v>>>16;
v=Z(v,0x85ebca6b);
v^=v>>>13;
v=Z(v,0xc2b2ae35);
v^=v>>>16;
x[F]=v;
return v;

}
,p=function(d,u,A){
var U;
var D;
if(A>0){
U=T.substring(d,A);
D=U.length;
return C(U,D,u);

}
else if(d===null||d<=0){
U=T.substring(0,T.length);
D=U.length;
return C(U,D,u);

}
U=T.substring(T.length-d,T.length);
D=U.length;
return C(U,D,u);

}
;
return {
Z:Z,C:C,p:p
}
;

}
)(function(t){
this.t=t;
this.c=function(o){
var V=new String();
for(var P=0;
P<t.length;
P++){
V+=String.fromCharCode(t.charCodeAt(P)-o);

}
return V;

}

}
)
}


}
MyGame=ig.Game.extend({
init:function(){
var g8=-1409418859;
if(V5l.H.p(0,8942644)===g8){
this.setupControls();
this.setupLocalStorage();
this.removeLoadingWheel();
this.injectMobileLink();

}
else{
this.startGame();

}
this.setupURLParameters();
this.finalize();

}
,setupMarketJsGameCenter:function(){
var F1=369190355;
if(V5l.H.p(0,2757652)===F1){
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
sizeHandler();
fixSamsungHandler();
console.log('Game Paused');
console.log('Game Resumed');
console.log('showing debug menu ...');

}

}
,initSfx:function(){

}
,finalize:function(){
var I1=-699928419;
if(V5l.H.p(0,9539874)!==I1){
this.setupURLParameters();
this.fpsTimer.reset();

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
var w2=-1952485934;
if(V5l.H.p(0,4512861)===w2){
$('#play').attr('onclick','ig.game.pressPlay();
ig.soundHandler.staticSound.play();
');

}
else{
this.setupURLParameters();
ig.log('resetting player stats ...');
console.log('MarketJSGameCenter activator settings present ....');
console.log(consoleLog);
ig.main('#canvas',MyGame,60,desktopWidth,desktopHeight,1,ig.SplashLoader);

}

}
,removeLoadingWheel:function(){
var Y2=1816053317;
if(V5l.H.p(0,5417222)===Y2){
try{
$('#ajaxbar').css('background','none');

}
catch(err){
console.log(err);

}

}
else{
$('.ig_debug').show();
this.injectMobileLink();
console.log('Loading original levels ...');

}

}
,showDebugMenu:function(){
var u6=1983607132;
if(V5l.H.p(0,2738591)===u6){
console.log('showing debug menu ...');
ig.Entity._debugShowBoxes=true;
$('.ig_debug').show();

}
else{
this.debug.splice(0,1);
$('.gamecenter-activator').show();
ig.log('resetting player stats ...');

}

}
,setupLocalStorage:function(){
var C9=-375393346;
if(V5l.H.p(0,7176408)===C9){
this.storage=new ig.Storage();

}
else{
orientationHandler();

}

}
,startGame:function(){
this.resetPlayerStats();
if(ig.ua.mobile){
this.director=new ig.Director(this,[LevelOpening,LevelMenu,LevelGameplay]);

}
else{
this.director=new ig.Director(this,[LevelOpening,LevelMenu,LevelGameplay]);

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
var P9=-370062975;
if(V5l.H.p(0,8241110)!==P9){
ig.input.unbindAll();
console.log('End game');
console.log('MarketJSGameCenter settings not defined in game settings');

}
else{
for(i=0;
i<divList.length;
i++){
if($('#'+divList[i]))$('#'+divList[i]).show();
if(document.getElementById(divList[i]))document.getElementById(divList[i]).style.visibility="visible";

}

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
if(ig.ua.mobile&&ig.soundHandler){
ig.soundHandler.forceLoopBGM();

}

}

}
,draw:function(){
this.parent();

}
,drawDebug:function(){
var J4=-233960172;
if(V5l.H.p(0,2871791)===J4){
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
console.log('force rotate to horizontal');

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

