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
Loading:"Loading",LogoLine1:"",LogoLine2:"",LogoLine3:"none"
},Game:{
Coach:{
"0":"COACH : <br> WELLCOME... LET'S <br> PRACTISE JAVELIN",1:"COACH : TRY TO <br> THROW SPEAR <br> BETWEEN THE GREEN <br> FLAG AND RED FLAG",
2:"COACH : YOU PASSED <br> THE RED FLAG, <br> WATCH YOUR STEP!!!",3:"COACH : THROW AFTER <br> THE GREEN FLAG,<br> TRY AGAIN !!!",4:"COACH : TOO WEAK, <br> TRY HARDER, AND <br> FIX YOUR TECHNIQUE",5:"COACH : GOOD... TRY<br> AGAIN, YOU ARE<br> GETTING BETTER",6:"COACH : VERY GOOD... <br> YOUR TECHNIQUE IS <br> LOOKING GOOD NOW",7:"COACH : GREAT... <br> NICE THROW. YOU <br> DESERVE TO JOIN THE <br> OLYMPICS",8:"COACH : AMAZING... <br> VERY LONG THROW,<br> YOU WILL BE <br> A CHAMPION",9:"COACH : BRAVO... <br> THIS WILL BE <br> A GOLD MEDAL",
10:"COACH : FAIL... <br> TRY AGAIN."
},Players:[{
distance:103.42,name:"TOMMY",id:1
},{
distance:102.21,name:"JESSICA",id:2
},{
distance:99.82,name:"ANDREY",id:3
},{
distance:95.18,name:"JULIENE",id:4
},{
distance:99.01,name:"MARK",id:5
},{
distance:98.64,name:"TONY",id:6
},{
distance:87.32,name:"ALLEN",id:7
},{
distance:84.34,name:"MARIO",id:8
},{
distance:76.56,name:"ANDREA",id:9
},{
distance:69.67,name:"FRANK",id:10
},{
distance:92.64,name:"PETER",id:11
},{
distance:89.32,name:"SIMON",id:12
},{
distance:84.34,name:"OSCAR",
id:13
},{
distance:72.56,name:"SUSAN",id:14
},{
distance:79.67,name:"SANCHES",id:15
}],HelpMobile:{
"0":"WELCOME<br> <br> LET'S LEARN HOW TO PLAY<br> TAP TO CONTINUE",1:"TAP FOOT BUTTON<br> ALTERNATELY TO MAKE<br> PLAYER RUN",2:"TAP THROW BUTTON<br> TO RELEASE SPEAR",3:"THROW SPEAR BETWEEN<br> GREEN FLAG AND RED FLAG"
},HelpDesktop:{
"0":"WELCOME<br> <br> LET'S LEARN HOW TO PLAY<br> CLICK TO CONTINUE",1:"PRESS LEFT AND RIGHT<br> ARROW KEY ALTERNATELY<br>  TO MAKE PLAYER RUN",2:"PRESS SPACE BUTTON<br> TO RELEASE SPEAR",
3:"THROW SPEAR BETWEEN<br> GREEN FLAG AND RED FLAG"
},failThrow:{
1:"FAIL!!!<br> YOU PASSED THE RED FLAG",2:"FAIL!!!<br> YOU RELEASED BEFORE THE GREEN FLAG",3:"FAIL!!!<br> YOUR SPEAR IS OUT OF BOUNDS"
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
function d(b,n,t){
if(t===c&&1===b.nodeType)if(t="data-"+n.replace(sc,"-$1").toLowerCase(),t=b.getAttribute(t),"string"==typeof t){
try{
t="true"===t?!0:"false"===t?!1:"null"===t?null:+t+""===t?+t:tc.test(t)?f.parseJSON(t):t
}catch(d){

}f.data(b,n,t)
}else t=c;
return t
}function e(b){
for(var n in b)if(!("data"===n&&f.isEmptyObject(b[n]))&&"toJSON"!==n)return!1;
return!0
}function g(){
return!1
}function m(){
return!0
}function x(b){
return!b||!b.parentNode||11===b.parentNode.nodeType
}function p(b,
n){
do b=b[n];
while(b&&1!==b.nodeType);
return b
}function v(b,n,c){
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
if(uc.test(n))return f.filter(n,d,!c);
n=f.filter(n,d)
}return f.grep(b,function(b){
return 0<=f.inArray(b,n)===c
})
}function C(b){
var n=xb.split("|");
b=b.createDocumentFragment();
if(b.createElement)for(;
n.length;
)b.createElement(n.pop());

return b
}function s(b,n){
if(1===n.nodeType&&f.hasData(b)){
var c,d,r;
d=f._data(b);
var z=f._data(n,d),l=d.events;
if(l)for(c in delete z.handle,z.events={

},l){
d=0;
for(r=l[c].length;
d<r;
d++)f.event.add(n,c,l[c][d])
}z.data&&(z.data=f.extend({

},z.data))
}
}function A(b,n){
var c;
1===n.nodeType&&(n.clearAttributes&&n.clearAttributes(),n.mergeAttributes&&n.mergeAttributes(b),c=n.nodeName.toLowerCase(),"object"===c?(n.parentNode&&(n.outerHTML=b.outerHTML),f.support.html5Clone&&b.innerHTML&&!f.trim(n.innerHTML)&&
(n.innerHTML=b.innerHTML)):"input"===c&&yb.test(b.type)?(n.defaultChecked=n.checked=b.checked,n.value!==b.value&&(n.value=b.value)):"option"===c?n.selected=b.defaultSelected:"input"===c||"textarea"===c?n.defaultValue=b.defaultValue:"script"===c&&n.text!==b.text&&(n.text=b.text),n.removeAttribute(f.expando))
}function E(b){
return"undefined"!=typeof b.getElementsByTagName?b.getElementsByTagName("*"):"undefined"!=typeof b.querySelectorAll?b.querySelectorAll("*"):[]
}function F(b){
yb.test(b.type)&&(b.defaultChecked=
b.checked)
}function j(b,n){
if(n in b)return n;
for(var c=n.charAt(0).toUpperCase()+n.slice(1),f=n,d=zb.length;
d--;
)if(n=zb[d]+c,n in b)return n;
return f
}function q(b,n){
return b=n||b,"none"===f.css(b,"display")||!f.contains(b.ownerDocument,b)
}function B(b,n){
for(var c,d,r=[],z=0,l=b.length;
z<l;
z++)c=b[z],c.style&&(r[z]=f._data(c,"olddisplay"),n?(!r[z]&&"none"===c.style.display&&(c.style.display=""),""===c.style.display&&q(c)&&(r[z]=f._data(c,"olddisplay",wa(c.nodeName)))):(d=P(c,"display"),!r[z]&&
"none"!==d&&f._data(c,"olddisplay",d)));
for(z=0;
z<l;
z++)if(c=b[z],c.style&&(!n||"none"===c.style.display||""===c.style.display))c.style.display=n?r[z]||"":"none";
return b
}function M(b,n,c){
return(b=vc.exec(n))?Math.max(0,b[1]-(c||0))+(b[2]||"px"):n
}function Q(b,n,c,d){
n=c===(d?"border":"content")?4:"width"===n?1:0;
for(var r=0;
4>n;
n+=2)"margin"===c&&(r+=f.css(b,c+da[n],!0)),d?("content"===c&&(r-=parseFloat(P(b,"padding"+da[n]))||0),"margin"!==c&&(r-=parseFloat(P(b,"border"+da[n]+"Width"))||0)):(r+=
parseFloat(P(b,"padding"+da[n]))||0,"padding"!==c&&(r+=parseFloat(P(b,"border"+da[n]+"Width"))||0));
return r
}function L(b,n,c){
var d="width"===n?b.offsetWidth:b.offsetHeight,r=!0,z=f.support.boxSizing&&"border-box"===f.css(b,"boxSizing");
if(0>=d||null==d){
d=P(b,n);
if(0>d||null==d)d=b.style[n];
if(xa.test(d))return d;
r=z&&(f.support.boxSizingReliable||d===b.style[n]);
d=parseFloat(d)||0
}return d+Q(b,n,c||(z?"border":"content"),r)+"px"
}function wa(b){
if(Xa[b])return Xa[b];
var n=f("<"+b+">").appendTo(D.body),
c=n.css("display");
n.remove();
if("none"===c||""===c){
ka=D.body.appendChild(ka||f.extend(D.createElement("iframe"),{
frameBorder:0,width:0,height:0
}));
if(!la||!ka.createElement)la=(ka.contentWindow||ka.contentDocument).document,la.write("<!doctype html><html><body>"),la.close();
n=la.body.appendChild(la.createElement(b));
c=P(n,"display");
D.body.removeChild(ka)
}return Xa[b]=c,c
}function ya(b,n,c,d){
var r;
if(f.isArray(n))f.each(n,function(n,f){
c||wc.test(b)?d(b,f):ya(b+"["+("object"==typeof f?n:"")+"]",
f,c,d)
});
else if(!c&&"object"===f.type(n))for(r in n)ya(b+"["+r+"]",n[r],c,d);
else d(b,n)
}function J(b){
return function(n,c){
"string"!=typeof n&&(c=n,n="*");
var d,r,z=n.toLowerCase().split(ea),l=0,e=z.length;
if(f.isFunction(c))for(;
l<e;
l++)d=z[l],(r=/^\+/.test(d))&&(d=d.substr(1)||"*"),d=b[d]=b[d]||[],d[r?"unshift":"push"](c)
}
}function U(b,n,t,f,d,z){
d=d||n.dataTypes[0];
z=z||{

};
z[d]=!0;
var l;
d=b[d];
for(var e=0,j=d?d.length:0,g=b===Za;
e<j&&(g||!l);
e++)l=d[e](n,t,f),"string"==typeof l&&(!g||z[l]?l=
c:(n.dataTypes.unshift(l),l=U(b,n,t,f,l,z)));
return(g||!l)&&!z["*"]&&(l=U(b,n,t,f,"*",z)),l
}function Ab(b,n){
var t,d,r=f.ajaxSettings.flatOptions||{

};
for(t in n)n[t]!==c&&((r[t]?b:d||(d={

}))[t]=n[t]);
d&&f.extend(!0,b,d)
}function za(){
try{
return new b.XMLHttpRequest
}catch(u){

}
}function qa(){
return setTimeout(function(){
Aa=c
},0),Aa=f.now()
}function Bb(b,n,c){
var d,r=0,z=Ba.length,l=f.Deferred().always(function(){
delete e.elem
}),e=function(){
for(var n=Aa||qa(),n=Math.max(0,j.startTime+j.duration-n),
c=1-(n/j.duration||0),t=0,d=j.tweens.length;
t<d;
t++)j.tweens[t].run(c);
return l.notifyWith(b,[j,c,n]),1>c&&d?n:(l.resolveWith(b,[j]),!1)
},j=l.promise({
elem:b,props:f.extend({

},n),opts:f.extend(!0,{
specialEasing:{

}
},c),originalProperties:n,originalOptions:c,startTime:Aa||qa(),duration:c.duration,tweens:[],createTween:function(n,c){
var t=f.Tween(b,j.opts,n,c,j.opts.specialEasing[n]||j.opts.easing);
return j.tweens.push(t),t
},stop:function(n){
for(var c=0,t=n?j.tweens.length:0;
c<t;
c++)j.tweens[c].run(1);

return n?l.resolveWith(b,[j,n]):l.rejectWith(b,[j,n]),this
}
});
n=j.props;
c=j.opts.specialEasing;
var g,p,q,m;
for(d in n)if(g=f.camelCase(d),p=c[g],q=n[d],f.isArray(q)&&(p=q[1],q=n[d]=q[0]),d!==g&&(n[g]=q,delete n[d]),(m=f.cssHooks[g])&&"expand"in m)for(d in q=m.expand(q),delete n[g],q)d in n||(n[d]=q[d],c[d]=p);
else c[g]=p;
for(;
r<z;
r++)if(d=Ba[r].call(j,b,n,j.opts))return d;
var B=j;
f.each(n,function(b,u){
for(var n=(ra[b]||[]).concat(ra["*"]),c=0,t=n.length;
c<t&&!n[c].call(B,b,u);
c++);

});
return f.isFunction(j.opts.start)&&
j.opts.start.call(b,j),f.fx.timer(f.extend(e,{
anim:j,queue:j.opts.queue,elem:b
})),j.progress(j.opts.progress).done(j.opts.done,j.opts.complete).fail(j.opts.fail).always(j.opts.always)
}function R(b,n,c,d,f){
return new R.prototype.init(b,n,c,d,f)
}function Ca(b,n){
var c,d={
height:b
},f=0;
for(n=n?1:0;
4>f;
f+=2-n)c=da[f],d["margin"+c]=d["padding"+c]=b;
return n&&(d.opacity=d.width=b),d
}function Cb(b){
return f.isWindow(b)?b:9===b.nodeType?b.defaultView||b.parentWindow:!1
}var Db,Da,D=b.document,yc=b.location,
zc=b.navigator,Ac=b.jQuery,Bc=b.$,Eb=Array.prototype.push,Z=Array.prototype.slice,Fb=Array.prototype.indexOf,Cc=Object.prototype.toString,ab=Object.prototype.hasOwnProperty,bb=String.prototype.trim,f=function(b,c){
return new f.fn.init(b,c,Db)
},Ea=/[\-+]?(?:\d*\.|)\d+(?:[eE][\-+]?\d+|)/.source,Dc=/\S/,ea=/\s+/,Ec=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,Fc=/^(?:[^#<]*(<[\w\W]+>)[^>]*$|#([\w\-]*)$)/,Gb=/^<(\w+)\s*\/?>(?:<\/\1>|)$/,Gc=/^[\],:{

}\s]*$/,Hc=/(?:^|:|,)(?:\s*\[)+/g,Ic=/\\(?:["\\\/bfnrt]|u[\da-fA-F]{
4
})/g,
Jc=/"[^"\\\r\n]*"|true|false|null|-?(?:\d\d*\.|)\d+(?:[eE][\-+]?\d+|)/g,Kc=/^-ms-/,Lc=/-([\da-z])/gi,Mc=function(b,c){
return(c+"").toUpperCase()
},Fa=function(){
D.addEventListener?(D.removeEventListener("DOMContentLoaded",Fa,!1),f.ready()):"complete"===D.readyState&&(D.detachEvent("onreadystatechange",Fa),f.ready())
},Hb={

};
f.fn=f.prototype={
constructor:f,init:function(b,n,t){
var d,r;
if(!b)return this;
if(b.nodeType)return this.context=this[0]=b,this.length=1,this;
if("string"==typeof b){
"<"===b.charAt(0)&&
">"===b.charAt(b.length-1)&&3<=b.length?d=[null,b,null]:d=Fc.exec(b);
if(d&&(d[1]||!n)){
if(d[1])return n=n instanceof f?n[0]:n,r=n&&n.nodeType?n.ownerDocument||n:D,b=f.parseHTML(d[1],r,!0),Gb.test(d[1])&&f.isPlainObject(n)&&this.attr.call(b,n,!0),f.merge(this,b);
if((n=D.getElementById(d[2]))&&n.parentNode){
if(n.id!==d[2])return t.find(b);
this.length=1;
this[0]=n
}return this.context=D,this.selector=b,this
}return!n||n.jquery?(n||t).find(b):this.constructor(n).find(b)
}return f.isFunction(b)?t.ready(b):
(b.selector!==c&&(this.selector=b.selector,this.context=b.context),f.makeArray(b,this))
},selector:"",jquery:"1.8.2",length:0,size:function(){
return this.length
},toArray:function(){
return Z.call(this)
},get:function(b){
return null==b?this.toArray():0>b?this[this.length+b]:this[b]
},pushStack:function(b,c,t){
b=f.merge(this.constructor(),b);
return b.prevObject=this,b.context=this.context,"find"===c?b.selector=this.selector+(this.selector?" ":"")+t:c&&(b.selector=this.selector+"."+c+"("+t+")"),b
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
return this.pushStack(f.map(this,function(c,t){
return b.call(c,t,c)
}))
},end:function(){
return this.prevObject||this.constructor(null)
},push:Eb,sort:[].sort,splice:[].splice
};

f.fn.init.prototype=f.fn;
f.extend=f.fn.extend=function(){
var b,n,t,d,r,z,l=arguments[0]||{

},e=1,j=arguments.length,g=!1;
"boolean"==typeof l&&(g=l,l=arguments[1]||{

},e=2);
"object"!=typeof l&&!f.isFunction(l)&&(l={

});
for(j===e&&(l=this,--e);
e<j;
e++)if(null!=(b=arguments[e]))for(n in b)t=l[n],d=b[n],l!==d&&(g&&d&&(f.isPlainObject(d)||(r=f.isArray(d)))?(r?(r=!1,z=t&&f.isArray(t)?t:[]):z=t&&f.isPlainObject(t)?t:{

},l[n]=f.extend(g,z,d)):d!==c&&(l[n]=d));
return l
};
f.extend({
noConflict:function(u){
return b.$===
f&&(b.$=Bc),u&&b.jQuery===f&&(b.jQuery=Ac),f
},isReady:!1,readyWait:1,holdReady:function(b){
b?f.readyWait++:f.ready(!0)
},ready:function(b){
if(!(!0===b?--f.readyWait:f.isReady)){
if(!D.body)return setTimeout(f.ready,1);
f.isReady=!0;
!0!==b&&0<--f.readyWait||(Da.resolveWith(D,[f]),f.fn.trigger&&f(D).trigger("ready").off("ready"))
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
return null==b?String(b):Hb[Cc.call(b)]||"object"
},isPlainObject:function(b){
if(!b||"object"!==f.type(b)||b.nodeType||f.isWindow(b))return!1;
try{
if(b.constructor&&!ab.call(b,"constructor")&&!ab.call(b.constructor.prototype,"isPrototypeOf"))return!1
}catch(n){
return!1
}for(var t in b);
return t===c||ab.call(b,t)
},isEmptyObject:function(b){
for(var c in b)return!1;
return!0
},error:function(b){
throw Error(b);

},parseHTML:function(b,c,t){
var d;
return!b||"string"!=typeof b?null:
("boolean"==typeof c&&(t=c,c=0),c=c||D,(d=Gb.exec(b))?[c.createElement(d[1])]:(d=f.buildFragment([b],c,t?null:[]),f.merge([],(d.cacheable?f.clone(d.fragment):d.fragment).childNodes)))
},parseJSON:function(u){
if(!u||"string"!=typeof u)return null;
u=f.trim(u);
if(b.JSON&&b.JSON.parse)return b.JSON.parse(u);
if(Gc.test(u.replace(Ic,"@").replace(Jc,"]").replace(Hc,"")))return(new Function("return "+u))();
f.error("Invalid JSON: "+u)
},parseXML:function(u){
var n,t;
if(!u||"string"!=typeof u)return null;
try{
b.DOMParser?
(t=new DOMParser,n=t.parseFromString(u,"text/xml")):(n=new ActiveXObject("Microsoft.XMLDOM"),n.async="false",n.loadXML(u))
}catch(d){
n=c
}return(!n||!n.documentElement||n.getElementsByTagName("parsererror").length)&&f.error("Invalid XML: "+u),n
},noop:function(){

},globalEval:function(u){
u&&Dc.test(u)&&(b.execScript||function(u){
b.eval.call(b,u)
})(u)
},camelCase:function(b){
return b.replace(Kc,"ms-").replace(Lc,Mc)
},nodeName:function(b,c){
return b.nodeName&&b.nodeName.toLowerCase()===c.toLowerCase()
},
each:function(b,n,t){
var d,r=0,z=b.length,l=z===c||f.isFunction(b);
if(t)if(l)for(d in b){
if(!1===n.apply(b[d],t))break
}else for(;
r<z&&!1!==n.apply(b[r++],t);
);
else if(l)for(d in b){
if(!1===n.call(b[d],d,b[d]))break
}else for(;
r<z&&!1!==n.call(b[r],r,b[r++]);
);
return b
},trim:bb&&!bb.call("\ufeff\u00a0")?function(b){
return null==b?"":bb.call(b)
}:function(b){
return null==b?"":(b+"").replace(Ec,"")
},makeArray:function(b,c){
var t,d=c||[];
return null!=b&&(t=f.type(b),null==b.length||"string"===t||"function"===
t||"regexp"===t||f.isWindow(b)?Eb.call(d,b):f.merge(d,b)),d
},inArray:function(b,c,d){
var f;
if(c){
if(Fb)return Fb.call(c,b,d);
f=c.length;
for(d=d?0>d?Math.max(0,f+d):d:0;
d<f;
d++)if(d in c&&c[d]===b)return d
}return-1
},merge:function(b,n){
var d=n.length,f=b.length,r=0;
if("number"==typeof d)for(;
r<d;
r++)b[f++]=n[r];
else for(;
n[r]!==c;
)b[f++]=n[r++];
return b.length=f,b
},grep:function(b,c,d){
var f,r=[],z=0,l=b.length;
for(d=!!d;
z<l;
z++)f=!!c(b[z],z),d!==f&&r.push(b[z]);
return r
},map:function(b,n,d){
var y,
r,z=[],l=0,e=b.length;
if(b instanceof f||e!==c&&"number"==typeof e&&(0<e&&b[0]&&b[e-1]||0===e||f.isArray(b)))for(;
l<e;
l++)y=n(b[l],l,d),null!=y&&(z[z.length]=y);
else for(r in b)y=n(b[r],r,d),null!=y&&(z[z.length]=y);
return z.concat.apply([],z)
},guid:1,proxy:function(b,n){
var d,y,r;
return"string"==typeof n&&(d=b[n],n=b,b=d),f.isFunction(b)?(y=Z.call(arguments,2),r=function(){
return b.apply(n,y.concat(Z.call(arguments)))
},r.guid=b.guid=b.guid||f.guid++,r):c
},access:function(b,n,d,y,r,z,l){
var e,j=null==
d,g=0,q=b.length;
if(d&&"object"==typeof d){
for(g in d)f.access(b,n,g,d[g],1,z,y);
r=1
}else if(y!==c){
e=l===c&&f.isFunction(y);
j&&(e?(e=n,n=function(b,u,c){
return e.call(f(b),c)
}):(n.call(b,y),n=null));
if(n)for(;
g<q;
g++)n(b[g],d,e?y.call(b[g],g,n(b[g],d)):y,l);
r=1
}return r?b:j?n.call(b):q?n(b[0],d):z
},now:function(){
return(new Date).getTime()
}
});
f.ready.promise=function(u){
if(!Da)if(Da=f.Deferred(),"complete"===D.readyState)setTimeout(f.ready,1);
else if(D.addEventListener)D.addEventListener("DOMContentLoaded",
Fa,!1),b.addEventListener("load",f.ready,!1);
else{
D.attachEvent("onreadystatechange",Fa);
b.attachEvent("onload",f.ready);
var c=!1;
try{
c=null==b.frameElement&&D.documentElement
}catch(d){

}c&&c.doScroll&&function r(){
if(!f.isReady){
try{
c.doScroll("left")
}catch(b){
return setTimeout(r,50)
}f.ready()
}
}()
}return Da.promise(u)
};
f.each("Boolean Number String Function Array Date RegExp Object".split(" "),function(b,c){
Hb["[object "+c+"]"]=c.toLowerCase()
});
Db=f(D);
var Ib={

};
f.Callbacks=function(b){
var n;
if("string"==
typeof b){
if(!(n=Ib[b])){
n=b;
var d=Ib[n]={

};
n=(f.each(n.split(ea),function(b,u){
d[u]=!0
}),d)
}
}else n=f.extend({

},b);
b=n;
var y,r,e,l,j,g,q=[],p=!b.once&&[],m=function(c){
y=b.memory&&c;
r=!0;
g=l||0;
l=0;
j=q.length;
for(e=!0;
q&&g<j;
g++)if(!1===q[g].apply(c[0],c[1])&&b.stopOnFalse){
y=!1;
break
}e=!1;
q&&(p?p.length&&m(p.shift()):y?q=[]:B.disable())
},B={
add:function(){
if(q){
var c=q.length;
(function xc(c){
f.each(c,function(c,n){
var d=f.type(n);
"function"===d&&(!b.unique||!B.has(n))?q.push(n):n&&n.length&&"string"!==
d&&xc(n)
})
})(arguments);
e?j=q.length:y&&(l=c,m(y))
}return this
},remove:function(){
return q&&f.each(arguments,function(b,u){
for(var c;
-1<(c=f.inArray(u,q,c));
)q.splice(c,1),e&&(c<=j&&j--,c<=g&&g--)
}),this
},has:function(b){
return-1<f.inArray(b,q)
},empty:function(){
return q=[],this
},disable:function(){
return q=p=y=c,this
},disabled:function(){
return!q
},lock:function(){
return p=c,y||B.disable(),this
},locked:function(){
return!p
},fireWith:function(b,u){
return u=u||[],u=[b,u.slice?u.slice():u],q&&(!r||p)&&
(e?p.push(u):m(u)),this
},fire:function(){
return B.fireWith(this,arguments),this
},fired:function(){
return!!r
}
};
return B
};
f.extend({
Deferred:function(b){
var c=[["resolve","done",f.Callbacks("once memory"),"resolved"],["reject","fail",f.Callbacks("once memory"),"rejected"],["notify","progress",f.Callbacks("memory")]],d="pending",y={
state:function(){
return d
},always:function(){
return r.done(arguments).fail(arguments),this
},then:function(){
var b=arguments;
return f.Deferred(function(u){
f.each(c,function(c,
n){
var d=n[0],t=b[c];
r[n[1]](f.isFunction(t)?function(){
var b=t.apply(this,arguments);
b&&f.isFunction(b.promise)?b.promise().done(u.resolve).fail(u.reject).progress(u.notify):u[d+"With"](this===r?u:this,[b])
}:u[d])
});
b=null
}).promise()
},promise:function(b){
return null!=b?f.extend(b,y):y
}
},r={

};
return y.pipe=y.then,f.each(c,function(b,u){
var f=u[2],e=u[3];
y[u[1]]=f.add;
e&&f.add(function(){
d=e
},c[b^1][2].disable,c[2][2].lock);
r[u[0]]=f.fire;
r[u[0]+"With"]=f.fireWith
}),y.promise(r),b&&b.call(r,r),r
},
when:function(b){
var c=0,d=Z.call(arguments),y=d.length,r=1!==y||b&&f.isFunction(b.promise)?y:0,e=1===r?b:f.Deferred(),l=function(b,u,c){
return function(n){
u[b]=this;
c[b]=1<arguments.length?Z.call(arguments):n;
c===j?e.notifyWith(u,c):--r||e.resolveWith(u,c)
}
},j,g,q;
if(1<y){
j=Array(y);
g=Array(y);
for(q=Array(y);
c<y;
c++)d[c]&&f.isFunction(d[c].promise)?d[c].promise().done(l(c,q,d)).fail(e.reject).progress(l(c,g,j)):--r
}return r||e.resolveWith(q,d),e.promise()
}
});
var Nc=f,cb,O,Ga,fa,Ha,Ia,S,ga,Ja,db,
sa,Jb,K=D.createElement("div");
K.setAttribute("className","t");
K.innerHTML="  <link/><table></table><a href='/a'>a</a><input type='checkbox'/>";
Ga=K.getElementsByTagName("*");
fa=K.getElementsByTagName("a")[0];
fa.style.cssText="top:1px;
float:left;
opacity:.5";
if(!Ga||!Ga.length)cb={

};
else{
Ha=D.createElement("select");
Ia=Ha.appendChild(D.createElement("option"));
S=K.getElementsByTagName("input")[0];
O={
leadingWhitespace:3===K.firstChild.nodeType,tbody:!K.getElementsByTagName("tbody").length,htmlSerialize:!!K.getElementsByTagName("link").length,
style:/top/.test(fa.getAttribute("style")),hrefNormalized:"/a"===fa.getAttribute("href"),opacity:/^0.5/.test(fa.style.opacity),cssFloat:!!fa.style.cssFloat,checkOn:"on"===S.value,optSelected:Ia.selected,getSetAttribute:"t"!==K.className,enctype:!!D.createElement("form").enctype,html5Clone:"<:nav></:nav>"!==D.createElement("nav").cloneNode(!0).outerHTML,boxModel:"CSS1Compat"===D.compatMode,submitBubbles:!0,changeBubbles:!0,focusinBubbles:!1,deleteExpando:!0,noCloneEvent:!0,inlineBlockNeedsLayout:!1,
shrinkWrapBlocks:!1,reliableMarginRight:!0,boxSizingReliable:!0,pixelPosition:!1
};
S.checked=!0;
O.noCloneChecked=S.cloneNode(!0).checked;
Ha.disabled=!0;
O.optDisabled=!Ia.disabled;
try{
delete K.test
}catch(Pd){
O.deleteExpando=!1
}!K.addEventListener&&K.attachEvent&&K.fireEvent&&(K.attachEvent("onclick",Jb=function(){
O.noCloneEvent=!1
}),K.cloneNode(!0).fireEvent("onclick"),K.detachEvent("onclick",Jb));
S=D.createElement("input");
S.value="t";
S.setAttribute("type","radio");
O.radioValue="t"===S.value;
S.setAttribute("checked",
"checked");
S.setAttribute("name","t");
K.appendChild(S);
ga=D.createDocumentFragment();
ga.appendChild(K.lastChild);
O.checkClone=ga.cloneNode(!0).cloneNode(!0).lastChild.checked;
O.appendChecked=S.checked;
ga.removeChild(S);
ga.appendChild(K);
if(K.attachEvent)for(db in{
submit:!0,change:!0,focusin:!0
})Ja="on"+db,(sa=Ja in K)||(K.setAttribute(Ja,"return;
"),sa="function"==typeof K[Ja]),O[db+"Bubbles"]=sa;
cb=(f(function(){
var u,c,d,f,r=D.getElementsByTagName("body")[0];
r&&(u=D.createElement("div"),u.style.cssText=
"visibility:hidden;
border:0;
width:0;
height:0;
position:static;
top:0;
margin-top:1px",r.insertBefore(u,r.firstChild),c=D.createElement("div"),u.appendChild(c),c.innerHTML="<table><tr><td></td><td>t</td></tr></table>",d=c.getElementsByTagName("td"),d[0].style.cssText="padding:0;
margin:0;
border:0;
display:none",sa=0===d[0].offsetHeight,d[0].style.display="",d[1].style.display="none",O.reliableHiddenOffsets=sa&&0===d[0].offsetHeight,c.innerHTML="",c.style.cssText="box-sizing:border-box;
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
O.boxSizing=4===c.offsetWidth,O.doesNotIncludeMarginInBodyOffset=1!==r.offsetTop,b.getComputedStyle&&(O.pixelPosition="1%"!==(b.getComputedStyle(c,null)||{

}).top,O.boxSizingReliable="4px"===(b.getComputedStyle(c,null)||{
width:"4px"
}).width,f=D.createElement("div"),f.style.cssText=c.style.cssText="padding:0;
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
zoom:1",O.inlineBlockNeedsLayout=3===c.offsetWidth,c.style.display="block",c.style.overflow="visible",c.innerHTML="<div></div>",c.firstChild.style.width="5px",O.shrinkWrapBlocks=3!==c.offsetWidth,u.style.zoom=1),r.removeChild(u))
}),ga.removeChild(K),Ga=fa=Ha=Ia=S=ga=K=null,O)
}Nc.support=cb;
var tc=/(?:\{
[\s\S]*\
}|\[[\s\S]*\])$/,sc=/([A-Z])/g;

f.extend({
cache:{

},deletedIds:[],uuid:0,expando:"jQuery"+(f.fn.jquery+Math.random()).replace(/\D/g,""),noData:{
embed:!0,object:"clsid:D27CDB6E-AE6D-11cf-96B8-444553540000",applet:!0
},hasData:function(b){
return b=b.nodeType?f.cache[b[f.expando]]:b[f.expando],!!b&&!e(b)
},data:function(b,n,d,y){
if(f.acceptData(b)){
var r,e,l=f.expando,j="string"==typeof n,g=b.nodeType,q=g?f.cache:b,p=g?b[l]:b[l]&&l;
if(p&&q[p]&&(y||q[p].data)||!(j&&d===c)){
p||(g?b[l]=p=f.deletedIds.pop()||f.guid++:p=l);
q[p]||(q[p]={

},
g||(q[p].toJSON=f.noop));
if("object"==typeof n||"function"==typeof n)y?q[p]=f.extend(q[p],n):q[p].data=f.extend(q[p].data,n);
return r=q[p],y||(r.data||(r.data={

}),r=r.data),d!==c&&(r[f.camelCase(n)]=d),j?(e=r[n],null==e&&(e=r[f.camelCase(n)])):e=r,e
}
}
},removeData:function(b,c,d){
if(f.acceptData(b)){
var y,r,z,l=b.nodeType,j=l?f.cache:b,g=l?b[f.expando]:f.expando;
if(j[g]){
if(c&&(y=d?j[g]:j[g].data)){
f.isArray(c)||(c in y?c=[c]:(c=f.camelCase(c),c in y?c=[c]:c=c.split(" ")));
r=0;
for(z=c.length;
r<z;
r++)delete y[c[r]];

if(!(d?e:f.isEmptyObject)(y))return
}if(d||!(delete j[g].data,!e(j[g])))l?f.cleanData([b],!0):f.support.deleteExpando||j!=j.window?delete j[g]:j[g]=null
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
var t,y,r,e,l,j=this[0],g=0,q=null;
if(b===c){
if(this.length&&(q=f.data(j),1===j.nodeType&&!f._data(j,"parsedAttrs"))){
r=j.attributes;
for(l=r.length;
g<
l;
g++)e=r[g].name,e.indexOf("data-")||(e=f.camelCase(e.substring(5)),d(j,e,q[e]));
f._data(j,"parsedAttrs",!0)
}return q
}return"object"==typeof b?this.each(function(){
f.data(this,b)
}):(t=b.split(".",2),t[1]=t[1]?"."+t[1]:"",y=t[1]+"!",f.access(this,function(n){
if(n===c)return q=this.triggerHandler("getData"+y,[t[0]]),q===c&&j&&(q=f.data(j,b),q=d(j,b,q)),q===c&&t[1]?this.data(t[0]):q;
t[1]=n;
this.each(function(){
var c=f(this);
c.triggerHandler("setData"+y,t);
f.data(this,b,n);
c.triggerHandler("changeData"+
y,t)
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
var y;
if(b)return c=(c||"fx")+"queue",y=f._data(b,c),d&&(!y||f.isArray(d)?y=f._data(b,c,f.makeArray(d)):y.push(d)),y||[]
},dequeue:function(b,c){
c=c||"fx";
var d=f.queue(b,c),y=d.length,r=d.shift(),e=f._queueHooks(b,c),l=function(){
f.dequeue(b,c)
};
"inprogress"===r&&(r=d.shift(),y--);
r&&("fx"===c&&d.unshift("inprogress"),delete e.stop,r.call(b,l,e));

!y&&e&&e.empty.fire()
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
var d,y=1,r=f.Deferred(),e=this,l=this.length,j=function(){
--y||r.resolveWith(e,[e])
};
"string"!=typeof b&&(n=b,b=c);
for(b=b||"fx";
l--;
)(d=f._data(e[l],b+"queueHooks"))&&d.empty&&(y++,d.empty.add(j));
return j(),r.promise(n)
}
});
var aa,Kb,Lb,Mb=/[\t\r\n]/g,Oc=/\r/g,Pc=/^(?:button|input)$/i,
Qc=/^(?:button|input|object|select|textarea)$/i,Rc=/^a(?:rea|)$/i,Nb=/^(?:autofocus|autoplay|async|checked|controls|defer|disabled|hidden|loop|multiple|open|readonly|required|scoped|selected)$/i,Ob=f.support.getSetAttribute;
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
var c,d,y,r,e,l,j;
if(f.isFunction(b))return this.each(function(c){
f(this).addClass(b.call(this,c,this.className))
});
if(b&&"string"==typeof b){
c=b.split(ea);
d=0;
for(y=this.length;
d<y;
d++)if(r=this[d],1===r.nodeType)if(!r.className&&1===c.length)r.className=b;
else{
e=" "+r.className+" ";
l=0;
for(j=c.length;
l<j;
l++)0>e.indexOf(" "+c[l]+" ")&&(e+=c[l]+" ");
r.className=f.trim(e)
}
}return this
},removeClass:function(b){
var n,
d,y,r,e,l,j;
if(f.isFunction(b))return this.each(function(c){
f(this).removeClass(b.call(this,c,this.className))
});
if(b&&"string"==typeof b||b===c){
n=(b||"").split(ea);
l=0;
for(j=this.length;
l<j;
l++)if(y=this[l],1===y.nodeType&&y.className){
d=(" "+y.className+" ").replace(Mb," ");
r=0;
for(e=n.length;
r<e;
r++)for(;
0<=d.indexOf(" "+n[r]+" ");
)d=d.replace(" "+n[r]+" "," ");
y.className=b?f.trim(d):""
}
}return this
},toggleClass:function(b,c){
var d=typeof b,y="boolean"==typeof c;
return f.isFunction(b)?this.each(function(d){
f(this).toggleClass(b.call(this,
d,this.className,c),c)
}):this.each(function(){
if("string"===d)for(var r,e=0,l=f(this),j=c,g=b.split(ea);
r=g[e++];
)j=y?j:!l.hasClass(r),l[j?"addClass":"removeClass"](r);
else if("undefined"===d||"boolean"===d)this.className&&f._data(this,"__className__",this.className),this.className=this.className||!1===b?"":f._data(this,"__className__")||""
})
},hasClass:function(b){
b=" "+b+" ";
for(var c=0,d=this.length;
c<d;
c++)if(1===this[c].nodeType&&0<=(" "+this[c].className+" ").replace(Mb," ").indexOf(b))return!0;

return!1
},val:function(b){
var n,d,y,r=this[0];
if(arguments.length)return y=f.isFunction(b),this.each(function(d){
var t,r=f(this);
if(1===this.nodeType&&(y?t=b.call(this,d,r.val()):t=b,null==t?t="":"number"==typeof t?t+="":f.isArray(t)&&(t=f.map(t,function(b){
return null==b?"":b+""
})),n=f.valHooks[this.type]||f.valHooks[this.nodeName.toLowerCase()],!n||!("set"in n)||n.set(this,t,"value")===c))this.value=t
});
if(r)return n=f.valHooks[r.type]||f.valHooks[r.nodeName.toLowerCase()],n&&"get"in n&&(d=n.get(r,
"value"))!==c?d:(d=r.value,"string"==typeof d?d.replace(Oc,""):null==d?"":d)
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
var c,d,y=b.selectedIndex,r=[],e=b.options,l="select-one"===b.type;
if(0>y)return null;
b=l?y:0;
for(d=l?y+1:e.length;
b<d;
b++)if(c=e[b],c.selected&&(f.support.optDisabled?!c.disabled:null===c.getAttribute("disabled"))&&(!c.parentNode.disabled||!f.nodeName(c.parentNode,"optgroup"))){
c=f(c).val();

if(l)return c;
r.push(c)
}return l&&!r.length&&e.length?f(e[y]).val():r
},set:function(b,c){
var d=f.makeArray(c);
return f(b).find("option").each(function(){
this.selected=0<=f.inArray(f(this).val(),d)
}),d.length||(b.selectedIndex=-1),d
}
}
},attrFn:{

},attr:function(b,n,d,y){
var r,e,l=b.nodeType;
if(b&&!(3===l||8===l||2===l)){
if(y&&f.isFunction(f.fn[n]))return f(b)[n](d);
if("undefined"==typeof b.getAttribute)return f.prop(b,n,d);
(y=1!==l||!f.isXMLDoc(b))&&(n=n.toLowerCase(),e=f.attrHooks[n]||(Nb.test(n)?Kb:
aa));
if(d!==c){
if(null===d){
f.removeAttr(b,n);
return
}return e&&"set"in e&&y&&(r=e.set(b,d,n))!==c?r:(b.setAttribute(n,d+""),d)
}return e&&"get"in e&&y&&null!==(r=e.get(b,n))?r:(r=b.getAttribute(n),null===r?c:r)
}
},removeAttr:function(b,c){
var d,y,r,e,l=0;
if(c&&1===b.nodeType)for(y=c.split(ea);
l<y.length;
l++)(r=y[l])&&(d=f.propFix[r]||r,e=Nb.test(r),e||f.attr(b,r,""),b.removeAttribute(Ob?r:d),e&&d in b&&(b[d]=!1))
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
return aa&&f.nodeName(b,"button")?aa.get(b,c):c in b?b.value:null
},set:function(b,c,d){
if(aa&&f.nodeName(b,"button"))return aa.set(b,c,d);
b.value=c
}
}
},propFix:{
tabindex:"tabIndex",readonly:"readOnly","for":"htmlFor","class":"className",maxlength:"maxLength",cellspacing:"cellSpacing",cellpadding:"cellPadding",rowspan:"rowSpan",colspan:"colSpan",
usemap:"useMap",frameborder:"frameBorder",contenteditable:"contentEditable"
},prop:function(b,n,d){
var y,r,e,l=b.nodeType;
if(b&&!(3===l||8===l||2===l))return e=1!==l||!f.isXMLDoc(b),e&&(n=f.propFix[n]||n,r=f.propHooks[n]),d!==c?r&&"set"in r&&(y=r.set(b,d,n))!==c?y:b[n]=d:r&&"get"in r&&null!==(y=r.get(b,n))?y:b[n]
},propHooks:{
tabIndex:{
get:function(b){
var n=b.getAttributeNode("tabindex");
return n&&n.specified?parseInt(n.value,10):Qc.test(b.nodeName)||Rc.test(b.nodeName)&&b.href?0:c
}
}
}
});
Kb={
get:function(b,
n){
var d,y=f.prop(b,n);
return!0===y||"boolean"!=typeof y&&(d=b.getAttributeNode(n))&&!1!==d.nodeValue?n.toLowerCase():c
},set:function(b,c,d){
var y;
return!1===c?f.removeAttr(b,d):(y=f.propFix[d]||d,y in b&&(b[y]=!0),b.setAttribute(d,d.toLowerCase())),d
}
};
Ob||(Lb={
name:!0,id:!0,coords:!0
},aa=f.valHooks.button={
get:function(b,n){
var d;
return d=b.getAttributeNode(n),d&&(Lb[n]?""!==d.value:d.specified)?d.value:c
},set:function(b,c,d){
var f=b.getAttributeNode(d);
return f||(f=D.createAttribute(d),b.setAttributeNode(f)),
f.value=c+""
}
},f.each(["width","height"],function(b,c){
f.attrHooks[c]=f.extend(f.attrHooks[c],{
set:function(b,u){
if(""===u)return b.setAttribute(c,"auto"),u
}
})
}),f.attrHooks.contenteditable={
get:aa.get,set:function(b,c,d){
""===c&&(c="false");
aa.set(b,c,d)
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
var eb=/^(?:textarea|input|select)$/i,Pb=/^([^\.]*|)(?:\.(.+)|)$/,Sc=/(?:^|\s)hover(\.\S+|)\b/,Tc=/^key/,Uc=/^(?:mouse|contextmenu)|click/,Qb=/^(?:focusinfocus|focusoutblur)$/,Rb=function(b){
return f.event.special.hover?b:b.replace(Sc,"mouseenter$1 mouseleave$1")
};
f.event={
add:function(b,n,d,y,e){
var z,l,j,g,q,p,m,B,v;
if(!(3===b.nodeType||8===b.nodeType||!n||!d||!(z=f._data(b)))){
d.handler&&(m=d,d=m.handler,e=m.selector);

d.guid||(d.guid=f.guid++);
(j=z.events)||(z.events=j={

});
(l=z.handle)||(z.handle=l=function(b){
return"undefined"!=typeof f&&(!b||f.event.triggered!==b.type)?f.event.dispatch.apply(l.elem,arguments):c
},l.elem=b);
n=f.trim(Rb(n)).split(" ");
for(z=0;
z<n.length;
z++){
g=Pb.exec(n[z])||[];
q=g[1];
p=(g[2]||"").split(".").sort();
v=f.event.special[q]||{

};
q=(e?v.delegateType:v.bindType)||q;
v=f.event.special[q]||{

};
g=f.extend({
type:q,origType:g[1],data:y,handler:d,guid:d.guid,selector:e,needsContext:e&&f.expr.match.needsContext.test(e),
namespace:p.join(".")
},m);
B=j[q];
if(!B&&(B=j[q]=[],B.delegateCount=0,!v.setup||!1===v.setup.call(b,y,p,l)))b.addEventListener?b.addEventListener(q,l,!1):b.attachEvent&&b.attachEvent("on"+q,l);
v.add&&(v.add.call(b,g),g.handler.guid||(g.handler.guid=d.guid));
e?B.splice(B.delegateCount++,0,g):B.push(g);
f.event.global[q]=!0
}b=null
}
},global:{

},remove:function(b,c,d,y,e){
var z,l,j,g,q,p,m,B,v,A,s=f.hasData(b)&&f._data(b);
if(s&&(m=s.events)){
c=f.trim(Rb(c||"")).split(" ");
for(z=0;
z<c.length;
z++)if(l=Pb.exec(c[z])||
[],j=g=l[1],l=l[2],j){
B=f.event.special[j]||{

};
j=(y?B.delegateType:B.bindType)||j;
v=m[j]||[];
q=v.length;
l=l?RegExp("(^|\\.)"+l.split(".").sort().join("\\.(?:.*\\.|)")+"(\\.|$)"):null;
for(p=0;
p<v.length;
p++)A=v[p],(e||g===A.origType)&&(!d||d.guid===A.guid)&&(!l||l.test(A.namespace))&&(!y||y===A.selector||"**"===y&&A.selector)&&(v.splice(p--,1),A.selector&&v.delegateCount--,B.remove&&B.remove.call(b,A));
0===v.length&&q!==v.length&&((!B.teardown||!1===B.teardown.call(b,l,s.handle))&&f.removeEvent(b,
j,s.handle),delete m[j])
}else for(j in m)f.event.remove(b,j+c[z],d,y,!0);
f.isEmptyObject(m)&&(delete s.handle,f.removeData(b,"events",!0))
}
},customEvent:{
getData:!0,setData:!0,changeData:!0
},trigger:function(u,d,t,y){
if(!t||3!==t.nodeType&&8!==t.nodeType){
var e,z,l,j,g,q,p,m=u.type||u;
j=[];
if(!Qb.test(m+f.event.triggered)&&(0<=m.indexOf("!")&&(m=m.slice(0,-1),e=!0),0<=m.indexOf(".")&&(j=m.split("."),m=j.shift(),j.sort()),t&&!f.event.customEvent[m]||f.event.global[m]))if(u="object"==typeof u?u[f.expando]?
u:new f.Event(m,u):new f.Event(m),u.type=m,u.isTrigger=!0,u.exclusive=e,u.namespace=j.join("."),u.namespace_re=u.namespace?RegExp("(^|\\.)"+j.join("\\.(?:.*\\.|)")+"(\\.|$)"):null,j=0>m.indexOf(":")?"on"+m:"",t){
if(u.result=c,u.target||(u.target=t),d=null!=d?f.makeArray(d):[],d.unshift(u),g=f.event.special[m]||{

},!(g.trigger&&!1===g.trigger.apply(t,d))){
p=[[t,g.bindType||m]];
if(!y&&!g.noBubble&&!f.isWindow(t)){
z=g.delegateType||m;
e=Qb.test(z+m)?t:t.parentNode;
for(l=t;
e;
e=e.parentNode)p.push([e,z]),
l=e;
l===(t.ownerDocument||D)&&p.push([l.defaultView||l.parentWindow||b,z])
}for(z=0;
z<p.length&&!u.isPropagationStopped();
z++)e=p[z][0],u.type=p[z][1],(q=(f._data(e,"events")||{

})[u.type]&&f._data(e,"handle"))&&q.apply(e,d),(q=j&&e[j])&&f.acceptData(e)&&q.apply&&!1===q.apply(e,d)&&u.preventDefault();
return u.type=m,!y&&!u.isDefaultPrevented()&&(!g._default||!1===g._default.apply(t.ownerDocument,d))&&("click"!==m||!f.nodeName(t,"a"))&&f.acceptData(t)&&j&&t[m]&&("focus"!==m&&"blur"!==m||0!==u.target.offsetWidth)&&
!f.isWindow(t)&&(l=t[j],l&&(t[j]=null),f.event.triggered=m,t[m](),f.event.triggered=c,l&&(t[j]=l)),u.result
}
}else for(z in t=f.cache,t)t[z].events&&t[z].events[m]&&f.event.trigger(u,d,t[z].handle.elem,!0)
}
},dispatch:function(u){
u=f.event.fix(u||b.event);
var d,t,e,r,j,l,g=(f._data(this,"events")||{

})[u.type]||[],q=g.delegateCount,p=Z.call(arguments),m=!u.exclusive&&!u.namespace,B=f.event.special[u.type]||{

},v=[];
p[0]=u;
u.delegateTarget=this;
if(!(B.preDispatch&&!1===B.preDispatch.call(this,u))){
if(q&&
(!u.button||"click"!==u.type))for(t=u.target;
t!=this;
t=t.parentNode||this)if(!0!==t.disabled||"click"!==u.type){
r={

};
j=[];
for(d=0;
d<q;
d++)e=g[d],l=e.selector,r[l]===c&&(r[l]=e.needsContext?0<=f(l,this).index(t):f.find(l,this,null,[t]).length),r[l]&&j.push(e);
j.length&&v.push({
elem:t,matches:j
})
}g.length>q&&v.push({
elem:this,matches:g.slice(q)
});
for(d=0;
d<v.length&&!u.isPropagationStopped();
d++){
r=v[d];
u.currentTarget=r.elem;
for(t=0;
t<r.matches.length&&!u.isImmediatePropagationStopped();
t++)if(e=r.matches[t],
m||!u.namespace&&!e.namespace||u.namespace_re&&u.namespace_re.test(e.namespace))u.data=e.data,u.handleObj=e,e=((f.event.special[e.origType]||{

}).handle||e.handler).apply(r.elem,p),e!==c&&(u.result=e,!1===e&&(u.preventDefault(),u.stopPropagation()))
}return B.postDispatch&&B.postDispatch.call(this,u),u.result
}
},props:"attrChange attrName relatedNode srcElement altKey bubbles cancelable ctrlKey currentTarget eventPhase metaKey relatedTarget shiftKey target timeStamp view which".split(" "),fixHooks:{

},
keyHooks:{
props:["char","charCode","key","keyCode"],filter:function(b,c){
return null==b.which&&(b.which=null!=c.charCode?c.charCode:c.keyCode),b
}
},mouseHooks:{
props:"button buttons clientX clientY fromElement offsetX offsetY pageX pageY screenX screenY toElement".split(" "),filter:function(b,d){
var f,e,r,j=d.button,l=d.fromElement;
return null==b.pageX&&null!=d.clientX&&(f=b.target.ownerDocument||D,e=f.documentElement,r=f.body,b.pageX=d.clientX+(e&&e.scrollLeft||r&&r.scrollLeft||0)-(e&&e.clientLeft||
r&&r.clientLeft||0),b.pageY=d.clientY+(e&&e.scrollTop||r&&r.scrollTop||0)-(e&&e.clientTop||r&&r.clientTop||0)),!b.relatedTarget&&l&&(b.relatedTarget=l===b.target?d.toElement:l),!b.which&&j!==c&&(b.which=j&1?1:j&2?3:j&4?2:0),b
}
},fix:function(b){
if(b[f.expando])return b;
var c,d,e=b,r=f.event.fixHooks[b.type]||{

},j=r.props?this.props.concat(r.props):this.props;
b=f.Event(e);
for(c=j.length;
c;
)d=j[--c],b[d]=e[d];
return b.target||(b.target=e.srcElement||D),3===b.target.nodeType&&(b.target=b.target.parentNode),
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
f.removeEvent=D.removeEventListener?function(b,c,d){
b.removeEventListener&&b.removeEventListener(c,d,!1)
}:function(b,c,d){
c="on"+c;
b.detachEvent&&("undefined"==typeof b[c]&&(b[c]=null),b.detachEvent(c,d))
};
f.Event=function(b,c){
if(this instanceof f.Event)b&&b.type?(this.originalEvent=b,this.type=b.type,this.isDefaultPrevented=b.defaultPrevented||!1===b.returnValue||b.getPreventDefault&&b.getPreventDefault()?m:g):this.type=b,c&&f.extend(this,c),this.timeStamp=b&&b.timeStamp||f.now(),
this[f.expando]=!0;
else return new f.Event(b,c)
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
if(eb.test(this.nodeName)){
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
eb.test(b.nodeName)&&!f._data(b,"_change_attached")&&(f.event.add(b,"change._change",function(b){
this.parentNode&&!b.isSimulated&&!b.isTrigger&&
f.event.simulate("change",this.parentNode,b,!0)
}),f._data(b,"_change_attached",!0))
})
},handle:function(b){
var c=b.target;
if(this!==c||b.isSimulated||b.isTrigger||"radio"!==c.type&&"checkbox"!==c.type)return b.handleObj.handler.apply(this,arguments)
},teardown:function(){
return f.event.remove(this,"._change"),!eb.test(this.nodeName)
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
0===d++&&D.addEventListener(b,e,!0)
},teardown:function(){
0===--d&&D.removeEventListener(b,e,!0)
}
}
});
f.fn.extend({
on:function(b,d,t,e,r){
var j,l;
if("object"==typeof b){
"string"!=typeof d&&(t=t||d,d=c);
for(l in b)this.on(l,d,t,b[l],r);
return this
}null==t&&null==e?(e=d,t=d=c):null==e&&("string"==typeof d?(e=t,t=c):(e=t,t=d,d=c));
if(!1===e)e=g;
else if(!e)return this;
return 1===r&&(j=e,e=function(b){
return f().off(b),j.apply(this,arguments)
},e.guid=j.guid||(j.guid=f.guid++)),this.each(function(){
f.event.add(this,
b,e,t,d)
})
},one:function(b,c,d,f){
return this.on(b,c,d,f,1)
},off:function(b,d,t){
var e,r;
if(b&&b.preventDefault&&b.handleObj)return e=b.handleObj,f(b.delegateTarget).off(e.namespace?e.origType+"."+e.namespace:e.origType,e.selector,e.handler),this;
if("object"==typeof b){
for(r in b)this.off(r,d,b[r]);
return this
}if(!1===d||"function"==typeof d)t=d,d=c;
return!1===t&&(t=g),this.each(function(){
f.event.remove(this,b,t,d)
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
var t=(f._data(this,"lastToggle"+b.guid)||0)%e;
return f._data(this,"lastToggle"+b.guid,t+1),d.preventDefault(),c[t].apply(this,arguments)||!1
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
Tc.test(c)&&(f.event.fixHooks[c]=f.event.keyHooks);
Uc.test(c)&&(f.event.fixHooks[c]=f.event.mouseHooks)
});
var Vc=b,G=function(b,c,d,f){
d=d||[];
c=c||W;
var e,j,l,g,q=c.nodeType;
if(!b||"string"!=typeof b)return d;
if(1!==q&&9!==q)return[];
l=Ka(c);
if(!l&&!f&&(e=Wc.exec(b)))if(g=e[1])if(9===q){
j=c.getElementById(g);
if(!j||!j.parentNode)return d;
if(j.id===g)return d.push(j),d
}else{
if(c.ownerDocument&&
(j=c.ownerDocument.getElementById(g))&&Sb(c,j)&&j.id===g)return d.push(j),d
}else{
if(e[2])return ma.apply(d,na.call(c.getElementsByTagName(b),0)),d;
if((g=e[3])&&Tb&&c.getElementsByClassName)return ma.apply(d,na.call(c.getElementsByClassName(g),0)),d
}return fb(b.replace(La,"$1"),c,d,f,l)
},ta=function(b){
return function(c){
return"input"===c.nodeName.toLowerCase()&&c.type===b
}
},Ub=function(b){
return function(c){
var d=c.nodeName.toLowerCase();
return("input"===d||"button"===d)&&c.type===b
}
},ha=function(b){
return X(function(c){
return c=
+c,X(function(d,f){
for(var e,j=b([],d.length,c),l=j.length;
l--;
)d[e=j[l]]&&(d[e]=!(f[e]=d[e]))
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
var d,f,e,j,l,g,q;
if(l=Vb[N][b])return c?0:l.slice(0);
l=b;
g=[];
for(q=H.preFilter;
l;
){
if(!d||(f=Xc.exec(l)))f&&(l=l.slice(f[0].length)),g.push(e=[]);
d=!1;
if(f=Yc.exec(l))e.push(d=new Wb(f.shift())),l=l.slice(d.length),d.type=f[0].replace(La," ");
for(j in H.filter)(f=Na[j].exec(l))&&
(!q[j]||(f=q[j](f,W,!0)))&&(e.push(d=new Wb(f.shift())),l=l.slice(d.length),d.type=j,d.matches=f);
if(!d)break
}return c?l.length:l?G.error(b):Vb(b,g).slice(0)
},hb=function(b,c,d){
var f=c.dir,e=d&&"parentNode"===c.dir,j=Zc++;
return c.first?function(c,d,n){
for(;
c=c[f];
)if(e||1===c.nodeType)return b(c,d,n)
}:function(c,d,n){
if(n)for(;
c=c[f];
){
if((e||1===c.nodeType)&&b(c,d,n))return c
}else for(var t,g=ua+" "+j+" ",q=g+gb;
c=c[f];
)if(e||1===c.nodeType){
if((t=c[N])===q)return c.sizset;
if("string"==typeof t&&
0===t.indexOf(g)){
if(c.sizset)return c
}else{
c[N]=q;
if(b(c,d,n))return c.sizset=!0,c;
c.sizset=!1
}
}
}
},ib=function(b){
return 1<b.length?function(c,d,f){
for(var e=b.length;
e--;
)if(!b[e](c,d,f))return!1;
return!0
}:b[0]
},Pa=function(b,c,d,f,e){
for(var j,l=[],g=0,q=b.length,p=null!=c;
g<q;
g++)if(j=b[g])if(!d||d(j,f,e))l.push(j),p&&c.push(g);
return l
},jb=function(b,c,d,f,e,j){
return f&&!f[N]&&(f=jb(f)),e&&!e[N]&&(e=jb(e,j)),X(function(l,j,g,z){
if(!l||!e){
var q,p,m=[],B=[],v=j.length;
if(!(p=l)){
p=c||"*";
var A=
g.nodeType?[g]:g,s=[];
q=0;
for(var C=A.length;
q<C;
q++)G(p,A[q],s,l);
p=s
}A=b&&(l||!c)?Pa(p,m,b,g,z):p;
s=d?e||(l?b:v||f)?[]:j:A;
d&&d(A,s,g,z);
if(f){
p=Pa(s,B);
f(p,[],g,z);
for(g=p.length;
g--;
)if(q=p[g])s[B[g]]=!(A[B[g]]=q)
}if(l)for(g=b&&s.length;
g--;
){
if(q=s[g])l[m[g]]=!(j[m[g]]=q)
}else s=Pa(s===j?s.splice(v,s.length):s),e?e(null,j,s,z):ma.apply(j,s)
}
})
},kb=function(b){
var c,d,f,e=b.length,j=H.relative[b[0].type];
d=j||H.relative[" "];
for(var l=j?1:0,g=hb(function(b){
return b===c
},d,!0),q=hb(function(b){
return-1<
Xb.call(c,b)
},d,!0),p=[function(b,d,u){
return!j&&(u||d!==Qa)||((c=d).nodeType?g(b,d,u):q(b,d,u))
}];
l<e;
l++)if(d=H.relative[b[l].type])p=[hb(ib(p),d)];
else{
d=H.filter[b[l].type].apply(null,b[l].matches);
if(d[N]){
for(f=++l;
f<e&&!H.relative[b[f].type];
f++);
return jb(1<l&&ib(p),1<l&&b.slice(0,l-1).join("").replace(La,"$1"),d,l<f&&kb(b.slice(l,f)),f<e&&kb(b=b.slice(f)),f<e&&b.join(""))
}p.push(d)
}return ib(p)
},fb=function(b,c,d,f,e){
var j,l,g,q,p=Oa(b);
if(!f&&1===p.length){
l=p[0]=p[0].slice(0);
if(2<l.length&&
"ID"===(g=l[0]).type&&9===c.nodeType&&!e&&H.relative[l[1].type]){
c=H.find.ID(g.matches[0].replace(ia,""),c,e)[0];
if(!c)return d;
b=b.slice(l.shift().length)
}for(j=Na.POS.test(b)?-1:l.length-1;
0<=j;
j--){
g=l[j];
if(H.relative[q=g.type])break;
if(q=H.find[q])if(f=q(g.matches[0].replace(ia,""),lb.test(l[0].type)&&c.parentNode||c,e)){
l.splice(j,1);
b=f.length&&l.join("");
if(!b)return ma.apply(d,na.call(f,0)),d;
break
}
}
}return mb(b,p)(f,c,e,d,lb.test(b)),d
},Yb=function(){

},gb,nb,H,Ra,Ka,Sb,mb,ob,va,Qa,Zb=!0,
N=("sizcache"+Math.random()).replace(".",""),Wb=String,W=Vc.document,V=W.documentElement,ua=0,Zc=0,$c=[].pop,ma=[].push,na=[].slice,Xb=[].indexOf||function(b){
for(var c=0,d=this.length;
c<d;
c++)if(this[c]===b)return c;
return-1
},X=function(b,c){
return b[N]=null==c||c,b
},pb=function(){
var b={

},c=[];
return X(function(d,f){
return c.push(d)>H.cacheLength&&delete b[c.shift()],b[d]=f
},b)
},$b=pb(),Vb=pb(),ac=pb(),bc="\\[[\\x20\\t\\r\\n\\f]*((?:\\\\.|[-\\w]|[^\\x00-\\xa0])+)[\\x20\\t\\r\\n\\f]*(?:([*^$|!~]?=)[\\x20\\t\\r\\n\\f]*(?:(['\"])((?:\\\\.|[^\\\\])*?)\\3|("+
"(?:\\\\.|[-\\w]|[^\\x00-\\xa0])+".replace("w","w#")+")|)|)[\\x20\\t\\r\\n\\f]*\\]",qb=":((?:\\\\.|[-\\w]|[^\\x00-\\xa0])+)(?:\\((?:(['\"])((?:\\\\.|[^\\\\])*?)\\2|([^()[\\]]*|(?:(?:"+bc+")|[^:]|\\\\.)*|.*))\\)|)",La=/^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,Xc=/^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,Yc=/^[\x20\t\r\n\f]*([\x20\t\r\n\f>+~])[\x20\t\r\n\f]*/,ad=RegExp(qb),Wc=/^(?:#([\w\-]+)|(\w+)|\.([\w\-]+))$/,lb=/[\x20\t\r\n\f]*[+~]/,bd=/h\d/i,cd=/input|select|textarea|button/i,ia=/\\(?!\\)/g,
Na={
ID:/^#((?:\\.|[-\w]|[^\x00-\xa0])+)/,CLASS:/^\.((?:\\.|[-\w]|[^\x00-\xa0])+)/,NAME:/^\[name=['"]?((?:\\.|[-\w]|[^\x00-\xa0])+)['"]?\]/,TAG:RegExp("^("+"(?:\\\\.|[-\\w]|[^\\x00-\\xa0])+".replace("w","w*")+")"),ATTR:RegExp("^"+bc),PSEUDO:RegExp("^"+qb),POS:/:(even|odd|eq|gt|lt|nth|first|last)(?:\([\x20\t\r\n\f]*((?:-\d)?\d*)[\x20\t\r\n\f]*\)|)(?=[^-]|$)/i,CHILD:RegExp("^:(only|nth|first|last)-child(?:\\([\\x20\\t\\r\\n\\f]*(even|odd|(([+-]|)(\\d*)n|)[\\x20\\t\\r\\n\\f]*(?:([+-]|)[\\x20\\t\\r\\n\\f]*(\\d+)|))[\\x20\\t\\r\\n\\f]*\\)|)",
"i"),needsContext:RegExp("^[\\x20\\t\\r\\n\\f]*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\\([\\x20\\t\\r\\n\\f]*((?:-\\d)?\\d*)[\\x20\\t\\r\\n\\f]*\\)|)(?=[^-]|$)","i")
},ba=function(b){
var c=W.createElement("div");
try{
return b(c)
}catch(d){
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
}),Tb=ba(function(b){
return b.innerHTML="<div class='hidden e'></div><div class='hidden'></div>",!b.getElementsByClassName||!b.getElementsByClassName("e").length?!1:(b.lastChild.className="e",2===b.getElementsByClassName("e").length)
}),gd=ba(function(b){
b.id=N+0;
b.innerHTML="<a name='"+N+"'></a><div name='"+N+"'></div>";
V.insertBefore(b,V.firstChild);
var c=W.getElementsByName&&
W.getElementsByName(N).length===2+W.getElementsByName(N+0).length;
return nb=!W.getElementById(N),V.removeChild(b),c
});
try{
na.call(V.childNodes,0)[0].nodeType
}catch(Qd){
na=function(b){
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
Ka=G.isXML=function(b){
return(b=b&&(b.ownerDocument||b).documentElement)?"HTML"!==b.nodeName:!1
};
Sb=G.contains=V.contains?function(b,c){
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
var d,f=Ka(b);
return f||(c=c.toLowerCase()),(d=H.attrHandle[c])?d(b):f||fd?b.getAttribute(c):(d=b.getAttributeNode(c),d?"boolean"==typeof b[c]?b[c]?c:null:d.specified?d.value:null:null)
};
H=G.selectors={
cacheLength:50,createPseudo:X,match:Na,attrHandle:ed?{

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
},TAG:dd?function(b,c){
if("undefined"!==typeof c.getElementsByTagName)return c.getElementsByTagName(b)
}:function(b,c){
var d=c.getElementsByTagName(b);
if("*"===b){
for(var f,e=[],j=0;
f=d[j];
j++)1===f.nodeType&&e.push(f);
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
return b[1]=b[1].replace(ia,""),b[3]=(b[4]||b[5]||"").replace(ia,""),"~="===b[2]&&(b[3]=" "+b[3]+" "),b.slice(0,4)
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
ID:nb?function(b){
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
var c=$b[N][b];
return c||(c=$b(b,RegExp("(^|[\\x20\\t\\r\\n\\f])"+b+"([\\x20\\t\\r\\n\\f]|$)"))),function(b){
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
for(var u,e=f(b,c),t=e.length;
t--;
)u=Xb.call(b,e[t]),b[u]=!(d[u]=e[t])
}):function(b){
return f(b,0,d)
}):f
}
},pseudos:{
not:X(function(b){
var c=[],d=[],f=mb(b.replace(La,"$1"));

return f[N]?X(function(b,c,d,u){
u=f(b,null,u,[]);
for(var n=b.length;
n--;
)if(d=u[n])b[n]=!(c[n]=d)
}):function(b,u,e){
return c[0]=b,f(c,null,e,d),!d.pop()
}
}),has:X(function(b){
return function(c){
return 0<G(b,c).length
}
}),contains:X(function(b){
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
return bd.test(b.nodeName)
},text:function(b){
var c,d;
return"input"===b.nodeName.toLowerCase()&&"text"===(c=b.type)&&(null==(d=b.getAttribute("type"))||d.toLowerCase()===c)
},radio:ta("radio"),checkbox:ta("checkbox"),
file:ta("file"),password:ta("password"),image:ta("image"),submit:Ub("submit"),reset:Ub("reset"),button:function(b){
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
c,d){
return[0>d?d+c:d]
}),even:ha(function(b,c){
for(var d=0;
d<c;
d+=2)b.push(d);
return b
}),odd:ha(function(b,c){
for(var d=1;
d<c;
d+=2)b.push(d);
return b
}),lt:ha(function(b,c,d){
for(c=0>d?d+c:d;
0<=--c;
)b.push(c);
return b
}),gt:ha(function(b,c,d){
for(d=0>d?d+c:d;
++d<c;
)b.push(d);
return b
})
}
};
ob=V.compareDocumentPosition?function(b,c){
return b===c?(va=!0,0):(!b.compareDocumentPosition||!c.compareDocumentPosition?b.compareDocumentPosition:b.compareDocumentPosition(c)&4)?-1:1
}:function(b,c){
if(b===c)return va=
!0,0;
if(b.sourceIndex&&c.sourceIndex)return b.sourceIndex-c.sourceIndex;
var d,f,e=[],j=[];
d=b.parentNode;
f=c.parentNode;
var l=d;
if(d===f)return Ma(b,c);
if(!d)return-1;
if(!f)return 1;
for(;
l;
)e.unshift(l),l=l.parentNode;
for(l=f;
l;
)j.unshift(l),l=l.parentNode;
d=e.length;
f=j.length;
for(l=0;
l<d&&l<f;
l++)if(e[l]!==j[l])return Ma(e[l],j[l]);
return l===d?Ma(b,j[l],-1):Ma(e[l],c,1)
};
[0,0].sort(ob);
Zb=!va;
G.uniqueSort=function(b){
var c,d=1;
va=Zb;
b.sort(ob);
if(va)for(;
c=b[d];
d++)c===b[d-1]&&b.splice(d--,1);

return b
};
G.error=function(b){
throw Error("Syntax error, unrecognized expression: "+b);

};
mb=G.compile=function(b,c){
var d,f=[],e=[],j=ac[N][b];
if(!j){
c||(c=Oa(b));
for(d=c.length;
d--;
)j=kb(c[d]),j[N]?f.push(j):e.push(j);
var l=0<f.length,g=0<e.length,q=function(b,c,d,u,n){
var t,j,p=[],z=0,m="0",B=b&&[],v=null!=n,s=Qa,A=b||g&&H.find.TAG("*",n&&c.parentNode||c),C=ua+=null==s?1:Math.E;
for(v&&(Qa=c!==W&&c,gb=q.el);
null!=(n=A[m]);
m++){
if(g&&n){
for(t=0;
j=e[t];
t++)if(j(n,c,d)){
u.push(n);
break
}v&&(ua=C,gb=
++q.el)
}l&&((n=!j&&n)&&z--,b&&B.push(n))
}z+=m;
if(l&&m!==z){
for(t=0;
j=f[t];
t++)j(B,p,c,d);
if(b){
if(0<z)for(;
m--;
)!B[m]&&!p[m]&&(p[m]=$c.call(u));
p=Pa(p)
}ma.apply(u,p);
v&&!b&&0<p.length&&1<z+f.length&&G.uniqueSort(u)
}return v&&(ua=C,Qa=s),B
};
d=(q.el=0,l?X(q):q);
j=ac(b,d)
}return j
};
if(W.querySelectorAll){
var cc,hd=fb,id=/'|\\/g,jd=/\=[\x20\t\r\n\f]*([^'"\]]*)[\x20\t\r\n\f]*\]/g,Y=[":focus"],Sa=[":active",":focus"],Ta=V.matchesSelector||V.mozMatchesSelector||V.webkitMatchesSelector||V.oMatchesSelector||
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
fb=function(b,c,d,f,e){
if(!f&&!e&&(!Y||!Y.test(b))){
var j,l,g=!0,q=N;
l=c;
j=9===c.nodeType&&b;
if(1===c.nodeType&&"object"!==c.nodeName.toLowerCase()){
j=Oa(b);
(g=c.getAttribute("id"))?q=g.replace(id,"\\$&"):c.setAttribute("id",q);
q="[id='"+q+"'] ";
for(l=j.length;
l--;
)j[l]=q+j[l].join("");
l=lb.test(b)&&c.parentNode||c;
j=j.join(",")
}if(j)try{
return ma.apply(d,na.call(l.querySelectorAll(j),0)),d
}catch(p){

}finally{
g||c.removeAttribute("id")
}
}return hd(b,c,d,f,e)
};
Ta&&
(ba(function(b){
cc=Ta.call(b,"div");
try{
Ta.call(b,"[test!='']:sizzle"),Sa.push("!=",qb)
}catch(c){

}
}),Sa=RegExp(Sa.join("|")),G.matchesSelector=function(b,c){
c=c.replace(jd,"='$1']");
if(!Ka(b)&&!Sa.test(c)&&(!Y||!Y.test(c)))try{
var d=Ta.call(b,c);
if(d||cc||b.document&&11!==b.document.nodeType)return d
}catch(f){

}return 0<G(c,null,null,[b]).length
})
}H.pseudos.nth=H.pseudos.eq;
H.filters=Yb.prototype=H.pseudos;
H.setFilters=new Yb;
G.attr=f.attr;
f.find=G;
f.expr=G.selectors;
f.expr[":"]=f.expr.pseudos;
f.unique=
G.uniqueSort;
f.text=G.getText;
f.isXMLDoc=G.isXML;
f.contains=G.contains;
var kd=/Until$/,ld=/^(?:parents|prev(?:Until|All))/,uc=/^.[^:#\[\.,]*$/,dc=f.expr.match.needsContext,md={
children:!0,contents:!0,next:!0,prev:!0
};
f.fn.extend({
find:function(b){
var c,d,e,j,g,l,q=this;
if("string"!=typeof b)return f(b).filter(function(){
c=0;
for(d=q.length;
c<d;
c++)if(f.contains(q[c],this))return!0
});
l=this.pushStack("","find",b);
c=0;
for(d=this.length;
c<d;
c++)if(e=l.length,f.find(b,this[c],l),0<c)for(j=e;
j<l.length;
j++)for(g=
0;
g<e;
g++)if(l[g]===l[j]){
l.splice(j--,1);
break
}return l
},has:function(b){
var c,d=f(b,this),e=d.length;
return this.filter(function(){
for(c=0;
c<e;
c++)if(f.contains(this,d[c]))return!0
})
},not:function(b){
return this.pushStack(v(this,b,!1),"not",b)
},filter:function(b){
return this.pushStack(v(this,b,!0),"filter",b)
},is:function(b){
return!!b&&("string"==typeof b?dc.test(b)?0<=f(b,this.context).index(this[0]):0<f.filter(b,this).length:0<this.filter(b).length)
},closest:function(b,c){
for(var d,e=0,j=this.length,
g=[],l=dc.test(b)||"string"!=typeof b?f(b,c||this.context):0;
e<j;
e++)for(d=this[e];
d&&d.ownerDocument&&d!==c&&11!==d.nodeType;
){
if(l?-1<l.index(d):f.find.matchesSelector(d,b)){
g.push(d);
break
}d=d.parentNode
}return g=1<g.length?f.unique(g):g,this.pushStack(g,"closest",b)
},index:function(b){
return b?"string"==typeof b?f.inArray(this[0],f(b)):f.inArray(b.jquery?b[0]:b,this):this[0]&&this[0].parentNode?this.prevAll().length:-1
},add:function(b,c){
var d="string"==typeof b?f(b,c):f.makeArray(b&&b.nodeType?
[b]:b),e=f.merge(this.get(),d);
return this.pushStack(x(d[0])||x(e[0])?e:f.unique(e))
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
return p(b,"nextSibling")
},prev:function(b){
return p(b,"previousSibling")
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
var j=f.map(this,c,d);
return kd.test(b)||
(e=d),e&&"string"==typeof e&&(j=f.filter(e,j)),j=1<this.length&&!md[b]?f.unique(j):j,1<this.length&&ld.test(b)&&(j=j.reverse()),this.pushStack(j,b,Z.call(arguments).join(","))
}
});
f.extend({
filter:function(b,c,d){
return d&&(b=":not("+b+")"),1===c.length?f.find.matchesSelector(c[0],b)?[c[0]]:[]:f.find.matches(b,c)
},dir:function(b,d,e){
var j=[];
for(b=b[d];
b&&9!==b.nodeType&&(e===c||1!==b.nodeType||!f(b).is(e));
)1===b.nodeType&&j.push(b),b=b[d];
return j
},sibling:function(b,c){
for(var d=[];
b;
b=b.nextSibling)1===
b.nodeType&&b!==c&&d.push(b);
return d
}
});
var xb="abbr|article|aside|audio|bdi|canvas|data|datalist|details|figcaption|figure|footer|header|hgroup|mark|meter|nav|output|progress|section|summary|time|video",nd=/ jQuery\d+="(?:null|\d+)"/g,rb=/^\s+/,ec=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([\w:]+)[^>]*)\/>/gi,fc=/<([\w:]+)/,od=/<tbody/i,pd=/<|&#?\w+;
/,qd=/<(?:script|style|link)/i,rd=/<(?:script|object|embed|option|style)/i,sb=RegExp("<(?:"+xb+")[\\s/>]","i"),yb=/^(?:checkbox|radio)$/,
gc=/checked\s*(?:[^=]|=\s*.checked.)/i,sd=/\/(java|ecma)script/i,td=/^\s*<!(?:\[CDATA\[|\-\-)|[\]\-]{
2
}>\s*$/g,T={
option:[1,"<select multiple='multiple'>","</select>"],legend:[1,"<fieldset>","</fieldset>"],thead:[1,"<table>","</table>"],tr:[2,"<table><tbody>","</tbody></table>"],td:[3,"<table><tbody><tr>","</tr></tbody></table>"],col:[2,"<table><tbody></tbody><colgroup>","</colgroup></table>"],area:[1,"<map>","</map>"],_default:[0,"",""]
},hc=C(D),tb=hc.appendChild(D.createElement("div"));
T.optgroup=
T.option;
T.tbody=T.tfoot=T.colgroup=T.caption=T.thead;
T.th=T.td;
f.support.htmlSerialize||(T._default=[1,"X<div>","</div>"]);
f.fn.extend({
text:function(b){
return f.access(this,function(b){
return b===c?f.text(this):this.empty().append((this[0]&&this[0].ownerDocument||D).createTextNode(b))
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
if(!x(this[0]))return this.domManip(arguments,!1,function(b){
this.parentNode.insertBefore(b,this)
});
if(arguments.length){
var b=f.clean(arguments);
return this.pushStack(f.merge(b,
this),"before",this.selector)
}
},after:function(){
if(!x(this[0]))return this.domManip(arguments,!1,function(b){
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
if(b===c)return 1===d.nodeType?d.innerHTML.replace(nd,""):c;
if("string"==typeof b&&!qd.test(b)&&(f.support.htmlSerialize||!sb.test(b))&&(f.support.leadingWhitespace||!rb.test(b))&&
!T[(fc.exec(b)||["",""])[1].toLowerCase()]){
b=b.replace(ec,"<$1></$2>");
try{
for(;
e<u;
e++)d=this[e]||{

},1===d.nodeType&&(f.cleanData(d.getElementsByTagName("*")),d.innerHTML=b);
d=0
}catch(j){

}
}d&&this.empty().append(b)
},null,b,arguments.length)
},replaceWith:function(b){
return x(this[0])?this.length?this.pushStack(f(f.isFunction(b)?b():b),"replaceWith",b):this:f.isFunction(b)?this.each(function(c){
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
var j,r,g,l=0,q=b[0],p=[],m=this.length;
if(!f.support.checkClone&&1<m&&"string"==typeof q&&gc.test(q))return this.each(function(){
f(this).domManip(b,d,e)
});
if(f.isFunction(q))return this.each(function(j){
var l=f(this);
b[0]=q.call(this,j,d?l.html():c);
l.domManip(b,d,e)
});
if(this[0]){
j=f.buildFragment(b,this,p);
g=j.fragment;

r=g.firstChild;
1===g.childNodes.length&&(g=r);
if(r){
d=d&&f.nodeName(r,"tr");
for(j=j.cacheable||m-1;
l<m;
l++)e.call(d&&f.nodeName(this[l],"table")?this[l].getElementsByTagName("tbody")[0]||this[l].appendChild(this[l].ownerDocument.createElement("tbody")):this[l],l===j?g:f.clone(g,!0,!0))
}g=r=null;
p.length&&f.each(p,function(b,c){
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
var j,g,q,l=b[0];
return d=d||D,d=!d.nodeType&&d[0]||d,d=d.ownerDocument||d,1===b.length&&"string"==typeof l&&512>l.length&&d===D&&"<"===l.charAt(0)&&!rd.test(l)&&(f.support.checkClone||!gc.test(l))&&(f.support.html5Clone||!sb.test(l))&&(g=!0,j=f.fragments[l],q=j!==c),j||(j=d.createDocumentFragment(),f.clean(b,d,j,e),g&&(f.fragments[l]=q&&j)),{
fragment:j,cacheable:g
}
};
f.fragments={

};
f.each({
appendTo:"append",
prependTo:"prepend",insertBefore:"before",insertAfter:"after",replaceAll:"replaceWith"
},function(b,c){
f.fn[b]=function(d){
var e,j=0,g=[];
d=f(d);
var l=d.length;
e=1===this.length&&this[0].parentNode;
if((null==e||e&&11===e.nodeType&&1===e.childNodes.length)&&1===l)return d[c](this[0]),this;
for(;
j<l;
j++)e=(0<j?this.clone(!0):this).get(),f(d[j])[c](e),g=g.concat(e);
return this.pushStack(g,b,d.selector)
}
});
f.extend({
clone:function(b,c,d){
var e,j,g,l;
f.support.html5Clone||f.isXMLDoc(b)||!sb.test("<"+b.nodeName+
">")?l=b.cloneNode(!0):(tb.innerHTML=b.outerHTML,tb.removeChild(l=tb.firstChild));
if((!f.support.noCloneEvent||!f.support.noCloneChecked)&&(1===b.nodeType||11===b.nodeType)&&!f.isXMLDoc(b)){
A(b,l);
e=E(b);
j=E(l);
for(g=0;
e[g];
++g)j[g]&&A(e[g],j[g])
}if(c&&(s(b,l),d)){
e=E(b);
j=E(l);
for(g=0;
e[g];
++g)s(e[g],j[g])
}return l
},clean:function(b,c,d,e){
var j,g,l,q,p,m,B,v=c===D&&hc,s=[];
if(!c||"undefined"==typeof c.createDocumentFragment)c=D;
for(j=0;
null!=(l=b[j]);
j++)if("number"==typeof l&&(l+=""),l){
if("string"==
typeof l)if(pd.test(l)){
v=v||C(c);
m=c.createElement("div");
v.appendChild(m);
l=l.replace(ec,"<$1></$2>");
g=(fc.exec(l)||["",""])[1].toLowerCase();
q=T[g]||T._default;
p=q[0];
for(m.innerHTML=q[1]+l+q[2];
p--;
)m=m.lastChild;
if(!f.support.tbody){
p=od.test(l);
q="table"===g&&!p?m.firstChild&&m.firstChild.childNodes:"<table>"===q[1]&&!p?m.childNodes:[];
for(g=q.length-1;
0<=g;
--g)f.nodeName(q[g],"tbody")&&!q[g].childNodes.length&&q[g].parentNode.removeChild(q[g])
}!f.support.leadingWhitespace&&rb.test(l)&&m.insertBefore(c.createTextNode(rb.exec(l)[0]),
m.firstChild);
l=m.childNodes;
m.parentNode.removeChild(m)
}else l=c.createTextNode(l);
l.nodeType?s.push(l):f.merge(s,l)
}m&&(l=m=v=null);
if(!f.support.appendChecked)for(j=0;
null!=(l=s[j]);
j++)f.nodeName(l,"input")?F(l):"undefined"!=typeof l.getElementsByTagName&&f.grep(l.getElementsByTagName("input"),F);
if(d){
b=function(b){
if(!b.type||sd.test(b.type))return e?e.push(b.parentNode?b.parentNode.removeChild(b):b):d.appendChild(b)
};
for(j=0;
null!=(l=s[j]);
j++)if(!f.nodeName(l,"script")||!b(l))d.appendChild(l),
"undefined"!=typeof l.getElementsByTagName&&(B=f.grep(f.merge([],l.getElementsByTagName("script")),b),s.splice.apply(s,[j+1,0].concat(B)),j+=B.length)
}return s
},cleanData:function(b,c){
for(var d,e,j,g,l=0,q=f.expando,p=f.cache,m=f.support.deleteExpando,B=f.event.special;
null!=(j=b[l]);
l++)if(c||f.acceptData(j))if(d=(e=j[q])&&p[e]){
if(d.events)for(g in d.events)B[g]?f.event.remove(j,g):f.removeEvent(j,g,d.handle);
p[e]&&(delete p[e],m?delete j[q]:j.removeAttribute?j.removeAttribute(q):j[q]=null,f.deletedIds.push(e))
}
}
});

var Ua,ca;
f.uaMatch=function(b){
b=b.toLowerCase();
b=/(chrome)[ \/]([\w.]+)/.exec(b)||/(webkit)[ \/]([\w.]+)/.exec(b)||/(opera)(?:.*version|)[ \/]([\w.]+)/.exec(b)||/(msie) ([\w.]+)/.exec(b)||0>b.indexOf("compatible")&&/(mozilla)(?:.*? rv:([\w.]+)|)/.exec(b)||[];
return{
browser:b[1]||"",version:b[2]||"0"
}
};
Ua=f.uaMatch(zc.userAgent);
ca={

};
Ua.browser&&(ca[Ua.browser]=!0,ca.version=Ua.version);
ca.chrome?ca.webkit=!0:ca.webkit&&(ca.safari=!0);
f.browser=ca;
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
var c=b(D);
return b
};
var P,ka,la,ub=/alpha\([^)]*\)/i,ud=/opacity=([^)]*)/,vd=/^(top|right|bottom|left)$/,wd=/^(none|table(?!-c[ea]).+)/,ic=/^margin/,vc=RegExp("^("+Ea+")(.*)$","i"),xa=RegExp("^("+Ea+")(?!px)[a-z%]+$","i"),xd=RegExp("^([-+])=("+Ea+")","i"),Xa={

},yd={
position:"absolute",
visibility:"hidden",display:"block"
},jc={
letterSpacing:0,fontWeight:400
},da=["Top","Right","Bottom","Left"],zb=["Webkit","O","Moz","ms"],zd=f.fn.toggle;
f.fn.extend({
css:function(b,d){
return f.access(this,function(b,d,e){
return e!==c?f.style(b,d,e):f.css(b,d)
},b,d,1<arguments.length)
},show:function(){
return B(this,!0)
},hide:function(){
return B(this)
},toggle:function(b,c){
var d="boolean"==typeof b;
return f.isFunction(b)&&f.isFunction(c)?zd.apply(this,arguments):this.each(function(){
(d?b:q(this))?f(this).show():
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
var q,p,l,m=f.camelCase(d),B=b.style;
d=f.cssProps[m]||(f.cssProps[m]=j(B,m));
l=f.cssHooks[d]||f.cssHooks[m];
if(e===c)return l&&"get"in l&&(q=l.get(b,
!1,g))!==c?q:B[d];
p=typeof e;
"string"===p&&(q=xd.exec(e))&&(e=(q[1]+1)*q[2]+parseFloat(f.css(b,d)),p="number");
if(!(null==e||"number"===p&&isNaN(e)))if("number"===p&&!f.cssNumber[m]&&(e+="px"),!l||!("set"in l)||(e=l.set(b,e,g))!==c)try{
B[d]=e
}catch(v){

}
}
},css:function(b,d,e,g){
var q,p,l,m=f.camelCase(d);
return d=f.cssProps[m]||(f.cssProps[m]=j(b.style,m)),l=f.cssHooks[d]||f.cssHooks[m],l&&"get"in l&&(q=l.get(b,!0,g)),q===c&&(q=P(b,d)),"normal"===q&&d in jc&&(q=jc[d]),e||g!==c?(p=parseFloat(q),e||
f.isNumeric(p)?p||0:q):q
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
var e,j,g,q,l=b.getComputedStyle(c,null),p=c.style;
return l&&(e=l[d],""===e&&!f.contains(c.ownerDocument,c)&&(e=f.style(c,d)),xa.test(e)&&ic.test(d)&&(j=p.width,g=p.minWidth,q=p.maxWidth,p.minWidth=p.maxWidth=p.width=e,e=l.width,p.width=j,p.minWidth=g,p.maxWidth=q)),e
}:D.documentElement.currentStyle&&(P=function(b,
c){
var d,f,e=b.currentStyle&&b.currentStyle[c],j=b.style;
return null==e&&j&&j[c]&&(e=j[c]),xa.test(e)&&!vd.test(c)&&(d=j.left,f=b.runtimeStyle&&b.runtimeStyle.left,f&&(b.runtimeStyle.left=b.currentStyle.left),j.left="fontSize"===c?"1em":e,e=j.pixelLeft+"px",j.left=d,f&&(b.runtimeStyle.left=f)),""===e?"auto":e
});
f.each(["height","width"],function(b,c){
f.cssHooks[c]={
get:function(b,d,e){
if(d)return 0===b.offsetWidth&&wd.test(P(b,"display"))?f.swap(b,yd,function(){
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
return ud.test((c&&b.currentStyle?b.currentStyle.filter:b.style.filter)||"")?0.01*parseFloat(RegExp.$1)+"":c?"1":""
},set:function(b,c){
var d=b.style,e=b.currentStyle,j=f.isNumeric(c)?"alpha(opacity="+100*c+")":"",g=e&&e.filter||d.filter||"";
d.zoom=1;
if(!(1<=c&&""===f.trim(g.replace(ub,""))&&d.removeAttribute&&(d.removeAttribute("filter"),e&&!e.filter)))d.filter=
ub.test(g)?g.replace(ub,j):g+" "+j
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
ic.test(b)||(f.cssHooks[b+c].set=M)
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
var e,j=[],g=function(b,c){
c=f.isFunction(c)?c():null==c?"":c;
j[j.length]=encodeURIComponent(b)+"="+encodeURIComponent(c)
};
d===c&&(d=f.ajaxSettings&&f.ajaxSettings.traditional);
if(f.isArray(b)||b.jquery&&!f.isPlainObject(b))f.each(b,function(){
g(this.name,this.value)
});
else for(e in b)ya(e,b[e],d,g);
return j.join("&").replace(Ad,"+")
};
var oa,ja,Dd=/#.*$/,Ed=/^(.*?):[ \t]*([^\r\n]*)\r?$/mg,Fd=/^(?:GET|HEAD)$/,Gd=/^\/\//,lc=/\?/,Hd=/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi,
Id=/([?&])_=[^&]*/,mc=/^([\w\+\.\-]+:)(?:\/\/([^\/?#:]*)(?::(\d+)|)|)/,nc=f.fn.load,Za={

},oc={

},pc=["*/"]+["*"];
try{
ja=yc.href
}catch(Rd){
ja=D.createElement("a"),ja.href="",ja=ja.href
}oa=mc.exec(ja.toLowerCase())||[];
f.fn.load=function(b,d,e){
if("string"!=typeof b&&nc)return nc.apply(this,arguments);
if(!this.length)return this;
var j,g,q,l=this,p=b.indexOf(" ");
return 0<=p&&(j=b.slice(p,b.length),b=b.slice(0,p)),f.isFunction(d)?(e=d,d=c):d&&"object"==typeof d&&(g="POST"),f.ajax({
url:b,type:g,dataType:"html",
data:d,complete:function(b,c){
e&&l.each(e,q||[b.responseText,c,b])
}
}).done(function(b){
q=arguments;
l.html(j?f("<div>").append(b.replace(Hd,"")).find(j):b)
}),this
};
f.each("ajaxStart ajaxStop ajaxComplete ajaxError ajaxSuccess ajaxSend".split(" "),function(b,c){
f.fn[c]=function(b){
return this.on(c,b)
}
});
f.each(["get","post"],function(b,d){
f[d]=function(b,e,j,g){
return f.isFunction(e)&&(g=g||j,j=e,e=c),f.ajax({
type:d,url:b,data:e,success:j,dataType:g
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
return c?Ab(b,f.ajaxSettings):(c=b,b=f.ajaxSettings),Ab(b,c),b
},ajaxSettings:{
url:ja,isLocal:/^(?:about|app|app\-storage|.+\-extension|file|res|widget):$/.test(oa[1]),global:!0,type:"GET",contentType:"application/x-www-form-urlencoded;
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
},ajaxPrefilter:J(Za),ajaxTransport:J(oc),ajax:function(b,d){
function e(b,d,n,q){
var u,m,t,v,z,F=d;
if(2!==Q){
Q=2;
p&&clearTimeout(p);
l=c;
g=q||"";
I.readyState=0<b?4:0;
if(n){
v=s;
q=I;
var D,L,J,Ya,$a=v.contents,G=v.dataTypes,K=v.responseFields;
for(L in K)L in n&&(q[K[L]]=n[L]);
for(;
"*"===G[0];
)G.shift(),
D===c&&(D=v.mimeType||q.getResponseHeader("content-type"));
if(D)for(L in $a)if($a[L]&&$a[L].test(D)){
G.unshift(L);
break
}if(G[0]in n)J=G[0];
else{
for(L in n){
if(!G[0]||v.converters[L+" "+G[0]]){
J=L;
break
}Ya||(Ya=L)
}J=J||Ya
}v=n=J?(J!==G[0]&&G.unshift(J),n[J]):void 0
}if(200<=b&&300>b||304===b)if(s.ifModified&&(z=I.getResponseHeader("Last-Modified"),z&&(f.lastModified[j]=z),z=I.getResponseHeader("Etag"),z&&(f.etag[j]=z)),304===b)F="notmodified",u=!0;
else{
var H;
a:{
u=s;
m=v;
var U,F=u.dataTypes.slice();
n=
F[0];
D={

};
L=0;
u.dataFilter&&(m=u.dataFilter(m,u.dataType));
if(F[1])for(H in u.converters)D[H.toLowerCase()]=u.converters[H];
for(;
t=F[++L];
)if("*"!==t){
if("*"!==n&&n!==t){
H=D[n+" "+t]||D["* "+t];
if(!H)for(U in D)if(z=U.split(" "),z[1]===t&&(H=D[n+" "+z[0]]||D["* "+z[0]])){
!0===H?H=D[U]:!0!==D[U]&&(t=z[0],F.splice(L--,0,t));
break
}if(!0!==H)if(H&&u["throws"])m=H(m);
else try{
m=H(m)
}catch(wa){
H={
state:"parsererror",error:H?wa:"No conversion from "+n+" to "+t
};
break a
}
}n=t
}H={
state:"success",data:m
}
}u=
H;
F=u.state;
m=u.data;
t=u.error;
u=!t
}else if(t=F,!F||b)F="error",0>b&&(b=0);
I.status=b;
I.statusText=(d||F)+"";
u?M.resolveWith(A,[m,F,I]):M.rejectWith(A,[I,F,t]);
I.statusCode(x);
x=c;
B&&C.trigger("ajax"+(u?"Success":"Error"),[I,s,u?m:t]);
E.fireWith(A,[I,F]);
B&&(C.trigger("ajaxComplete",[I,s]),--f.active||f.event.trigger("ajaxStop"))
}
}"object"==typeof b&&(d=b,b=c);
d=d||{

};
var j,g,q,l,p,m,B,v,s=f.ajaxSetup({

},d),A=s.context||s,C=A!==s&&(A.nodeType||A instanceof f)?f(A):f.event,M=f.Deferred(),E=f.Callbacks("once memory"),
x=s.statusCode||{

},F={

},D={

},Q=0,L="canceled",I={
readyState:0,setRequestHeader:function(b,c){
if(!Q){
var d=b.toLowerCase();
b=D[d]=D[d]||b;
F[b]=c
}return this
},getAllResponseHeaders:function(){
return 2===Q?g:null
},getResponseHeader:function(b){
var d;
if(2===Q){
if(!q)for(q={

};
d=Ed.exec(g);
)q[d[1].toLowerCase()]=d[2];
d=q[b.toLowerCase()]
}return d===c?null:d
},overrideMimeType:function(b){
return Q||(s.mimeType=b),this
},abort:function(b){
return b=b||L,l&&l.abort(b),e(0,b),this
}
};
M.promise(I);
I.success=I.done;

I.error=I.fail;
I.complete=E.add;
I.statusCode=function(b){
if(b){
var c;
if(2>Q)for(c in b)x[c]=[x[c],b[c]];
else c=b[I.status],I.always(c)
}return this
};
s.url=((b||s.url)+"").replace(Dd,"").replace(Gd,oa[1]+"//");
s.dataTypes=f.trim(s.dataType||"*").toLowerCase().split(ea);
null==s.crossDomain&&(m=mc.exec(s.url.toLowerCase())||!1,s.crossDomain=m&&m.join(":")+(m[3]?"":"http:"===m[1]?80:443)!==oa.join(":")+(oa[3]?"":"http:"===oa[1]?80:443));
s.data&&s.processData&&"string"!=typeof s.data&&(s.data=f.param(s.data,
s.traditional));
U(Za,s,d,I);
if(2===Q)return I;
B=s.global;
s.type=s.type.toUpperCase();
s.hasContent=!Fd.test(s.type);
B&&0===f.active++&&f.event.trigger("ajaxStart");
if(!s.hasContent&&(s.data&&(s.url+=(lc.test(s.url)?"&":"?")+s.data,delete s.data),j=s.url,!1===s.cache)){
m=f.now();
var J=s.url.replace(Id,"$1_="+m);
s.url=J+(J===s.url?(lc.test(s.url)?"&":"?")+"_="+m:"")
}(s.data&&s.hasContent&&!1!==s.contentType||d.contentType)&&I.setRequestHeader("Content-Type",s.contentType);
s.ifModified&&(j=j||s.url,f.lastModified[j]&&
I.setRequestHeader("If-Modified-Since",f.lastModified[j]),f.etag[j]&&I.setRequestHeader("If-None-Match",f.etag[j]));
I.setRequestHeader("Accept",s.dataTypes[0]&&s.accepts[s.dataTypes[0]]?s.accepts[s.dataTypes[0]]+("*"!==s.dataTypes[0]?", "+pc+";
 q=0.01":""):s.accepts["*"]);
for(v in s.headers)I.setRequestHeader(v,s.headers[v]);
if(!s.beforeSend||!1!==s.beforeSend.call(A,I,s)&&2!==Q){
L="abort";
for(v in{
success:1,error:1,complete:1
})I[v](s[v]);
if(l=U(oc,s,d,I)){
I.readyState=1;
B&&C.trigger("ajaxSend",[I,
s]);
s.async&&0<s.timeout&&(p=setTimeout(function(){
I.abort("timeout")
},s.timeout));
try{
Q=1,l.send(F,e)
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
var qc=[],Jd=/\?/,Va=/(=)\?(?=&|$)|\?\?/,Kd=f.now();
f.ajaxSetup({
jsonp:"callback",jsonpCallback:function(){
var b=qc.pop()||f.expando+"_"+Kd++;
return this[b]=!0,b
}
});
f.ajaxPrefilter("json jsonp",function(d,e,j){
var g,q,p,l=d.data,m=d.url,s=!1!==d.jsonp,B=s&&Va.test(m),v=s&&
!B&&"string"==typeof l&&!(d.contentType||"").indexOf("application/x-www-form-urlencoded")&&Va.test(l);
if("jsonp"===d.dataTypes[0]||B||v)return g=d.jsonpCallback=f.isFunction(d.jsonpCallback)?d.jsonpCallback():d.jsonpCallback,q=b[g],B?d.url=m.replace(Va,"$1"+g):v?d.data=l.replace(Va,"$1"+g):s&&(d.url+=(Jd.test(m)?"&":"?")+d.jsonp+"="+g),d.converters["script json"]=function(){
return p||f.error(g+" was not called"),p[0]
},d.dataTypes[0]="json",b[g]=function(){
p=arguments
},j.always(function(){
b[g]=q;
d[g]&&
(d.jsonpCallback=e.jsonpCallback,qc.push(g));
p&&f.isFunction(q)&&q(p[0]);
p=q=c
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
var d,f=D.head||
D.getElementsByTagName("head")[0]||D.documentElement;
return{
send:function(e,j){
d=D.createElement("script");
d.async="async";
b.scriptCharset&&(d.charset=b.scriptCharset);
d.src=b.url;
d.onload=d.onreadystatechange=function(b,e){
if(e||!d.readyState||/loaded|complete/.test(d.readyState))d.onload=d.onreadystatechange=null,f&&d.parentNode&&f.removeChild(d),d=c,e||j(200,"success")
};
f.insertBefore(d,f.firstChild)
},abort:function(){
d&&d.onload(0,1)
}
}
}
});
var pa,vb=b.ActiveXObject?function(){
for(var b in pa)pa[b](0,
1)
}:!1,Ld=0;
f.ajaxSettings.xhr=b.ActiveXObject?function(){
var c;
if(!(c=!this.isLocal&&za()))a:{
try{
c=new b.ActiveXObject("Microsoft.XMLHTTP");
break a
}catch(d){

}c=void 0
}return c
}:za;
var wb=f.ajaxSettings.xhr();
f.extend(f.support,{
ajax:!!wb,cors:!!wb&&"withCredentials"in wb
});
f.support.ajax&&f.ajaxTransport(function(d){
if(!d.crossDomain||f.support.cors){
var e;
return{
send:function(j,g){
var q,p,l=d.xhr();
d.username?l.open(d.type,d.url,d.async,d.username,d.password):l.open(d.type,d.url,d.async);
if(d.xhrFields)for(p in d.xhrFields)l[p]=
d.xhrFields[p];
d.mimeType&&l.overrideMimeType&&l.overrideMimeType(d.mimeType);
!d.crossDomain&&!j["X-Requested-With"]&&(j["X-Requested-With"]="XMLHttpRequest");
try{
for(p in j)l.setRequestHeader(p,j[p])
}catch(m){

}l.send(d.hasContent&&d.data||null);
e=function(b,j){
var p,m,t,s,B;
try{
if(e&&(j||4===l.readyState))if(e=c,q&&(l.onreadystatechange=f.noop,vb&&delete pa[q]),j)4!==l.readyState&&l.abort();
else{
p=l.status;
t=l.getAllResponseHeaders();
s={

};
(B=l.responseXML)&&B.documentElement&&(s.xml=B);
try{
s.text=
l.responseText
}catch(v){

}try{
m=l.statusText
}catch(z){
m=""
}!p&&d.isLocal&&!d.crossDomain?p=s.text?200:404:1223===p&&(p=204)
}
}catch(A){
j||g(-1,A)
}s&&g(p,m,s,t)
};
d.async?4===l.readyState?setTimeout(e,0):(q=++Ld,vb&&(pa||(pa={

},f(b).unload(vb)),pa[q]=e),l.onreadystatechange=e):e()
},abort:function(){
e&&e(0,1)
}
}
}
});
var Aa,Wa,Md=/^(?:toggle|show|hide)$/,Nd=RegExp("^(?:([-+])=|)("+Ea+")([a-z%]*)$","i"),Od=/queueHooks$/,Ba=[function(b,c,d){
var e,j,g,l,p,m,s=this,B=b.style,v={

},A=[],C=b.nodeType&&q(b);
d.queue||
(p=f._queueHooks(b,"fx"),null==p.unqueued&&(p.unqueued=0,m=p.empty.fire,p.empty.fire=function(){
p.unqueued||m()
}),p.unqueued++,s.always(function(){
s.always(function(){
p.unqueued--;
f.queue(b,"fx").length||p.empty.fire()
})
}));
1===b.nodeType&&("height"in c||"width"in c)&&(d.overflow=[B.overflow,B.overflowX,B.overflowY],"inline"===f.css(b,"display")&&"none"===f.css(b,"float")&&(!f.support.inlineBlockNeedsLayout||"inline"===wa(b.nodeName)?B.display="inline-block":B.zoom=1));
d.overflow&&(B.overflow="hidden",
f.support.shrinkWrapBlocks||s.done(function(){
B.overflow=d.overflow[0];
B.overflowX=d.overflow[1];
B.overflowY=d.overflow[2]
}));
for(e in c)j=c[e],Md.exec(j)&&(delete c[e],j!==(C?"hide":"show")&&A.push(e));
if(j=A.length){
g=f._data(b,"fxshow")||f._data(b,"fxshow",{

});
C?f(b).show():s.done(function(){
f(b).hide()
});
s.done(function(){
var c;
f.removeData(b,"fxshow",!0);
for(c in v)f.style(b,c,v[c])
});
for(e=0;
e<j;
e++)c=A[e],l=s.createTween(c,C?g[c]:0),v[c]=g[c]||f.style(b,c),c in g||(g[c]=l.start,C&&(l.end=l.start,
l.start="width"===c||"height"===c?1:0))
}
}],ra={
"*":[function(b,c){
var d,e,j=this.createTween(b,c),g=Nd.exec(c),l=j.cur(),q=+l||0,p=1,m=20;
if(g){
d=+g[2];
e=g[3]||(f.cssNumber[b]?"":"px");
if("px"!==e&&q){
q=f.css(j.elem,b,!0)||d||1;
do p=p||".5",q/=p,f.style(j.elem,b,q+e);
while(p!==(p=j.cur()/l)&&1!==p&&--m)
}j.unit=e;
j.start=q;
j.end=g[1]?q+(g[1]+1)*d:d
}return j
}]
};
f.Animation=f.extend(Bb,{
tweener:function(b,c){
f.isFunction(b)?(c=b,b=["*"]):b=b.split(" ");
for(var d,e=0,j=b.length;
e<j;
e++)d=b[e],ra[d]=ra[d]||
[],ra[d].unshift(c)
},prefilter:function(b,c){
c?Ba.unshift(b):Ba.push(b)
}
});
f.Tween=R;
R.prototype={
constructor:R,init:function(b,c,d,e,j,g){
this.elem=b;
this.prop=d;
this.easing=j||"swing";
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
f.fn[c]=function(e,j,g){
return null==e||"boolean"==typeof e||!b&&f.isFunction(e)&&f.isFunction(j)?d.apply(this,arguments):this.animate(Ca(c,!0),e,j,g)
}
});
f.fn.extend({
fadeTo:function(b,c,d,f){
return this.filter(q).css("opacity",
0).show().end().animate({
opacity:c
},b,d,f)
},animate:function(b,c,d,e){
var j=f.isEmptyObject(b),g=f.speed(c,d,e);
c=function(){
var c=Bb(this,f.extend({

},b),g);
j&&c.stop(!0)
};
return j||!1===g.queue?this.each(c):this.queue(g.queue,c)
},stop:function(b,d,e){
var j=function(b){
var c=b.stop;
delete b.stop;
c(e)
};
return"string"!=typeof b&&(e=d,d=b,b=c),d&&!1!==b&&this.queue(b||"fx",[]),this.each(function(){
var c=!0,d=null!=b&&b+"queueHooks",g=f.timers,n=f._data(this);
if(d)n[d]&&n[d].stop&&j(n[d]);
else for(d in n)n[d]&&
n[d].stop&&Od.test(d)&&j(n[d]);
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
var d,e,j,g,q,l,p,m={
top:0,left:0
},s=this[0],B=s&&s.ownerDocument;
if(B)return(e=B.body)===s?f.offset.bodyOffset(s):(d=B.documentElement,f.contains(d,s)?("undefined"!=typeof s.getBoundingClientRect&&(m=s.getBoundingClientRect()),j=Cb(B),g=d.clientTop||e.clientTop||0,q=d.clientLeft||e.clientLeft||0,l=j.pageYOffset||d.scrollTop,p=j.pageXOffset||d.scrollLeft,{
top:m.top+l-g,left:m.left+p-q
}):m)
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
var j=f(b),g=j.offset(),q=f.css(b,"top"),p=f.css(b,"left"),m={

},s={

},B,v;
("absolute"===e||"fixed"===e)&&-1<f.inArray("auto",[q,p])?(s=j.position(),B=s.top,v=s.left):(B=parseFloat(q)||0,v=parseFloat(p)||0);
f.isFunction(c)&&(c=c.call(b,d,g));
null!=
c.top&&(m.top=c.top-g.top+B);
null!=c.left&&(m.left=c.left-g.left+v);
"using"in c?c.using.call(b,m):j.css(m)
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
this.offsetParent||D.body;
b&&!rc.test(b.nodeName)&&"static"===f.css(b,"position");
)b=b.offsetParent;
return b||D.body
})
}
});
f.each({
scrollLeft:"pageXOffset",scrollTop:"pageYOffset"
},function(b,d){
var e=/Y/.test(d);
f.fn[b]=function(j){
return f.access(this,function(b,j,g){
var q=Cb(b);
if(g===c)return q?d in q?q[d]:q.document.documentElement[j]:b[j];
q?q.scrollTo(e?f(q).scrollLeft():g,e?g:f(q).scrollTop()):b[j]=g
},b,j,arguments.length,null)
}
});
f.each({
Height:"height",Width:"width"
},function(b,d){
f.each({
padding:"inner"+
b,content:d,"":"outer"+b
},function(e,j){
f.fn[j]=function(j,g){
var q=arguments.length&&(e||"boolean"!=typeof j),p=e||(!0===j||!0===g?"margin":"border");
return f.access(this,function(d,e,j){
var g;
return f.isWindow(d)?d.document.documentElement["client"+b]:9===d.nodeType?(g=d.documentElement,Math.max(d.body["scroll"+b],g["scroll"+b],d.body["offset"+b],g["offset"+b],g["client"+b])):j===c?f.css(d,e,j,p):f.style(d,e,j,p)
},d,q?j:c,q,null)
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

(function(){
var b={

},c=null,d=!0,e=!1;
try{
"undefined"!==typeof AudioContext?c=new AudioContext:"undefined"!==typeof webkitAudioContext?c=new webkitAudioContext:d=!1
}catch(g){
d=!1
}if(!d)if("undefined"!==typeof Audio)try{
new Audio
}catch(m){
e=!0
}else e=!0;
if(d){
var x="undefined"===typeof c.createGain?c.createGainNode():c.createGain();
x.gain.value=1;
x.connect(c.destination)
}var p=function(b){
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
p.prototype={
volume:function(b){
b=parseFloat(b);
if(0<=b&&1>=b){
this._volume=b;
d&&(x.gain.value=b);
for(var c in this._howls)if(this._howls.hasOwnProperty(c)&&!1===this._howls[c]._webAudio)for(b=0;
b<this._howls[c]._audioNode.length;
b++)this._howls[c]._audioNode[b].volume=this._howls[c]._volume*this._volume;
return this
}return d?x.gain.value:this._volume
},mute:function(){
this._setMuted(!0);
return this
},unmute:function(){
this._setMuted(!1);
return this
},_setMuted:function(b){
this._muted=b;
d&&(x.gain.value=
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
var v=null,C={

};
e||(v=new Audio,C={
mp3:!!v.canPlayType("audio/mpeg;
").replace(/^no$/,""),opus:!!v.canPlayType('audio/ogg;
 codecs="opus"').replace(/^no$/,""),ogg:!!v.canPlayType('audio/ogg;
 codecs="vorbis"').replace(/^no$/,""),wav:!!v.canPlayType('audio/wav;
 codecs="1"').replace(/^no$/,
""),aac:!!v.canPlayType("audio/aac;
").replace(/^no$/,""),m4a:!!(v.canPlayType("audio/x-m4a;
")||v.canPlayType("audio/m4a;
")||v.canPlayType("audio/aac;
")).replace(/^no$/,""),mp4:!!(v.canPlayType("audio/x-mp4;
")||v.canPlayType("audio/mp4;
")||v.canPlayType("audio/aac;
")).replace(/^no$/,""),weba:!!v.canPlayType('audio/webm;
 codecs="vorbis"').replace(/^no$/,"")
});
var s=new p(C),A=function(b){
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
"undefined"!==typeof c&&c&&s.iOSAutoEnable&&s._enableiOSAudio();
s._howls.push(this);
this.load()
};
A.prototype={
load:function(){
var c=this,d=null;
if(e)c.on("loaderror",Error("No audio support."));
else{
for(var g=0;
g<c._urls.length;
g++){
var m,v;
if(c._format)m=c._format;
else if(v=c._urls[g],(m=/^data:audio\/([^;
,]+);
/i.exec(v))||(m=/\.([^.]+)$/.exec(v.split("?",1)[0])),m)m=m[1].toLowerCase();
else{
c.on("loaderror",Error("Could not extract format from passed URLs, please add format parameter."));

return
}if(C[m]){
d=c._urls[g];
break
}
}if(d){
c._src=d;
if(c._webAudio){
var A=d;
if(A in b)c._duration=b[A].duration,F(c);
else if(/^data:[^;
]+;
base64,/.test(A)){
d=atob(A.split(",")[1]);
g=new Uint8Array(d.length);
for(m=0;
m<d.length;
++m)g[m]=d.charCodeAt(m);
E(g.buffer,c,A)
}else{
var x=new XMLHttpRequest;
x.open("GET",A,!0);
x.responseType="arraybuffer";
x.onload=function(){
E(x.response,c,A)
};
x.onerror=function(){
c._webAudio&&(c._buffer=!0,c._webAudio=!1,c._audioNode=[],delete c._gainNode,delete b[A],c.load())
};

try{
x.send()
}catch(ya){
x.onerror()
}
}
}else{
var J=new Audio;
J.addEventListener("error",function(){
J.error&&4===J.error.code&&(p.noAudio=!0);
c.on("loaderror",{
type:J.error?J.error.code:0
})
},!1);
c._audioNode.push(J);
J.src=d;
J._pos=0;
J.preload="auto";
J.volume=s._muted?0:c._volume*s.volume();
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
g._inactiveNode(function(p){
p._sprite=
d;
var m=0<p._pos?p._pos:g._sprite[d][0]/1E3,v=0;
g._webAudio?(v=g._sprite[d][1]/1E3-p._pos,0<p._pos&&(m=g._sprite[d][0]/1E3+m)):v=g._sprite[d][1]/1E3-(m-g._sprite[d][0]/1E3);
var A=!(!g._loop&&!g._sprite[d][2]),C="string"===typeof e?e:Math.round(Date.now()*Math.random())+"",x;
x=setTimeout(function(){
!g._webAudio&&A&&g.stop(C).play(d,C);
g._webAudio&&!A&&(g._nodeById(C).paused=!0,g._nodeById(C)._pos=0,g._clearEndTimer(C));
!g._webAudio&&!A&&g.stop(C);
g.on("end",C)
},1E3*(v/g._rate));
g._onendTimer.push({
timer:x,
id:C
});
if(g._webAudio){
x=g._sprite[d][0]/1E3;
var E=g._sprite[d][1]/1E3;
p.id=C;
p.paused=!1;
x=[A,x,E];
E=g._nodeById(C);
E.bufferSource=c.createBufferSource();
E.bufferSource.buffer=b[g._src];
E.bufferSource.connect(E.panner);
E.bufferSource.loop=x[0];
x[0]&&(E.bufferSource.loopStart=x[1],E.bufferSource.loopEnd=x[1]+x[2]);
E.bufferSource.playbackRate.value=g._rate;
g._playStart=c.currentTime;
p.gain.value=g._volume;
"undefined"===typeof p.bufferSource.start?A?p.bufferSource.noteGrainOn(0,m,86400):p.bufferSource.noteGrainOn(0,
m,v):A?p.bufferSource.start(0,m,86400):p.bufferSource.start(0,m,v)
}else if(4===p.readyState||!p.readyState&&navigator.isCocoonJS)p.readyState=4,p.id=C,p.currentTime=m,p.muted=s._muted||p.muted,p.volume=g._volume*s.volume(),setTimeout(function(){
p.play()
},0);
else{
g._clearEndTimer(C);
var F=d,za=e,qa=function(){
g.play(F,za);
p.removeEventListener("canplaythrough",qa,!1)
};
p.addEventListener("canplaythrough",qa,!1);
return g
}g.on("play");
"function"===typeof e&&e(C);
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
e&&(d._webAudio?e.gain.value=b:e.volume=b*s.volume());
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
var p=e?g._nodeById(e):g._activeNode();
p&&(g._pos3d=[b,c,d],p.panner.setPosition(b,c,d),p.panner.panningModel=g._model||"HRTF")
}
}else return g._pos3d;
return g
},fade:function(b,c,d,e,g){
var p=this,m=Math.abs(b-c),s=b>c?"down":"up",m=m/0.01,v=d/m;
if(!p._loaded)return p.on("load",function(){
p.fade(b,c,d,e,g)
}),p;
p.volume(b,g);
for(var A=1;
A<=m;
A++)(function(){
var b=
Math.round(1E3*(p._volume+("up"===s?0.01:-0.01)*A))/1E3;
setTimeout(function(){
p.volume(b,g);
b===c&&e&&e()
},v*A)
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
var g=navigator.isCocoonJS?"canplaythrough":"loadedmetadata",p=function(){
e.removeEventListener(g,p,!1);
b(e)
};
e.addEventListener(g,p,!1)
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
b[d].connect(x);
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
c=s._howls.indexOf(this);
null!==c&&0<=c&&s._howls.splice(c,1);
delete b[this._src]
}
};

if(d)var E=function(d,e,g){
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
Howler:s,Howl:A
}
});
"undefined"!==typeof exports&&(exports.Howler=s,exports.Howl=A);
"undefined"!==typeof window&&(window.Howler=
s,window.Howl=A)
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
var m=ig.$new("canvas");
m.width=b.width;
m.height=b.height;
var x=m.getContext("2d");
ig.System.SCALE.CRISP(m,x);
var j=ig.getVendorAttribute(x,"backingStorePixelRatio")||1;
ig.normalizeVendorAttribute(x,"getImageDataHD");
var q=b.width/j,B=b.height/j;
m.width=Math.ceil(q);
m.height=Math.ceil(B);
x.drawImage(b,0,0,q,B);
return 1===j?x.getImageData(c,d,e,g):x.getImageDataHD(c,d,e,g)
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
var m=c++;
d[m]=!0;
var s=function(){
d[m]&&(b.requestAnimationFrame(s,g),e())
};
b.requestAnimationFrame(s,g);
return m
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
})?/\bparent\b/:/.*/,m=0;
b.ig.Class=function(){

};
var x=function(b){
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

var s=new this;
e=!1;
for(var A in c)s[A]="function"==typeof c[A]&&"function"==typeof C[A]&&g.test(c[A])?function(b,c){
return function(){
var d=this.parent;
this.parent=C[b];
var e=c.apply(this,arguments);
this.parent=d;
return e
}
}(A,c[A]):c[A];
d.prototype=s;
d.prototype.constructor=d;
d.extend=b.ig.Class.extend;
d.inject=x;
d.classId=s.classId=++m;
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
for(var m=g.getContext("2d"),x=m.getImageData(0,0,d,e),p=0;
p<e;
p++)for(var v=0;
v<d;
v++){
var C=4*(Math.floor(p/b)*this.width+Math.floor(v/b)),s=4*(p*d+v);
x.data[s]=c.data[C];
x.data[s+1]=c.data[C+1];
x.data[s+2]=c.data[C+2];
x.data[s+3]=c.data[C+3]
}m.putImageData(x,0,0);
this.data=g
},draw:function(b,c,d,e,g,m){
if(this.loaded){
var x=ig.system.scale;
g=(g?g:this.width)*x;
m=(m?m:this.height)*x;
try{
ig.system.context.drawImage(this.data,
d?d*x:0,e?e*x:0,g,m,ig.system.getDrawPos(b),ig.system.getDrawPos(c),g,m),ig.Image.drawCount++
}catch(p){
console.log(this.path)
}
}
},drawTile:function(b,c,d,e,g,m,x){
g=g?g:e;
if(this.loaded&&!(e>this.width||g>this.height)){
var p=ig.system.scale,v=Math.floor(e*p),C=Math.floor(g*p),s=m?-1:1,A=x?-1:1;
if(m||x)ig.system.context.save(),ig.system.context.scale(s,A);
ig.system.context.drawImage(this.data,Math.floor(d*e)%this.width*p,Math.floor(d*e/this.width)*g*p,v,C,ig.system.getDrawPos(b)*s-(m?v:0),ig.system.getDrawPos(c)*
A-(x?C:0),v,C);
(m||x)&&ig.system.context.restore();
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
127<c.data[m]?e++:128>c.data[m]&&e&&(this.widthMap.push(e),this.indices.push(g-e),d++,e=0)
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
}var m=new Audio(e);
d&&(m.addEventListener("canplaythrough",function p(c){
m.removeEventListener("canplaythrough",p,!1);
d(b,!0,c)
},!1),m.addEventListener("error",function(c){
d(b,!1,c)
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
c))if(c="keydown"==b.type?b.keyCode:2==b.button?ig.KEY.MOUSE2:ig.KEY.MOUSE1,0>c&&window.focus(),("touchstart"==b.type||"mousedown"==b.type)&&this.mousemove(b),c=this.bindings[c])this.actions[c]=!0,this.locks[c]||(this.presses[c]=!0,this.locks[c]=!0),b.stopPropagation(),b.preventDefault()
},keyup:function(b){
var c=b.target.tagName;
if(!("INPUT"==c||"TEXTAREA"==c))if(c=this.bindings["keyup"==b.type?b.keyCode:2==b.button?ig.KEY.MOUSE2:ig.KEY.MOUSE1])this.delayedKeyup[c]=!0,b.stopPropagation(),b.preventDefault()
},
devicemotion:function(b){
this.accel=b.accelerationIncludingGravity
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
this.delayedKeyup[this.bindings[b]]=
!0;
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
},
touchEnd:function(b,c){
this.delayedKeyup[c]=!0;
b.stopPropagation();
b.preventDefault();
return!1
}
})
});
ig.baked=!0;
ig.module("impact.impact").requires("dom.ready","impact.loader","impact.system","impact.input","impact.sound").defines(function(){
ig.main=function(b,c,d,e,g,m,x){
ig.system=new ig.System(b,d,e,g,m||1);
ig.input=new ig.Input;
ig.soundManager=new ig.SoundManager;
ig.music=new ig.Music;
ig.ready=!0;
(new (x||ig.Loader)(c,ig.resources)).load()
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
x:500,y:500
},zIndex:0,gravityFactor:1,standing:!1,bounciness:1,minBounceVelocity:100,anims:{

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
for(var m in this.tiledef)m|0>this.lastSlope&&(this.lastSlope=m|0)
},trace:function(b,c,g,m,x,p){
var v={
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:b,y:c
},tile:{
x:0,y:0
}
},C=Math.ceil(Math.max(Math.abs(g),Math.abs(m))/this.tilesize);
if(1<C)for(var s=g/C,A=m/C,E=0;
E<C&&(s||A)&&!(this._traceStep(v,
b,c,s,A,x,p,g,m,E),b=v.pos.x,c=v.pos.y,v.collision.x&&(g=s=0),v.collision.y&&(m=A=0),v.collision.slope);
E++);
else this._traceStep(v,b,c,g,m,x,p,g,m,0);
return v
},_traceStep:function(b,c,g,m,x,p,v,C,s,A){
b.pos.x+=m;
b.pos.y+=x;
var E=0;
if(m){
var F=0<m?p:0,j=0>m?this.tilesize:0,E=Math.max(Math.floor(g/this.tilesize),0),q=Math.min(Math.ceil((g+v)/this.tilesize),this.height);
m=Math.floor((b.pos.x+F)/this.tilesize);
var B=Math.floor((c+F)/this.tilesize);
if(0<A||m==B||0>B||B>=this.width)B=-1;
if(0<=m&&m<this.width)for(var M=
E;
M<q&&!(-1!=B&&(E=this.data[M][B],1<E&&E<=this.lastSlope&&this._checkTileDef(b,E,c,g,C,s,p,v,B,M)));
M++)if(E=this.data[M][m],1==E||E>this.lastSlope||1<E&&this._checkTileDef(b,E,c,g,C,s,p,v,m,M)){
if(1<E&&E<=this.lastSlope&&b.collision.slope)break;
b.collision.x=!0;
b.tile.x=E;
c=b.pos.x=m*this.tilesize-F+j;
C=0;
break
}
}if(x){
F=0<x?v:0;
x=0>x?this.tilesize:0;
E=Math.max(Math.floor(b.pos.x/this.tilesize),0);
j=Math.min(Math.ceil((b.pos.x+p)/this.tilesize),this.width);
M=Math.floor((b.pos.y+F)/this.tilesize);

q=Math.floor((g+F)/this.tilesize);
if(0<A||M==q||0>q||q>=this.height)q=-1;
if(0<=M&&M<this.height)for(m=E;
m<j&&!(-1!=q&&(E=this.data[q][m],1<E&&E<=this.lastSlope&&this._checkTileDef(b,E,c,g,C,s,p,v,m,q)));
m++)if(E=this.data[M][m],1==E||E>this.lastSlope||1<E&&this._checkTileDef(b,E,c,g,C,s,p,v,m,M)){
if(1<E&&E<=this.lastSlope&&b.collision.slope)break;
b.collision.y=!0;
b.tile.y=E;
b.pos.y=M*this.tilesize-F+x;
break
}
}
},_checkTileDef:function(b,c,g,m,x,p,v,C,s,A){
var E=this.tiledef[c];
if(!E)return!1;
c=(E[2]-
E[0])*this.tilesize;
var F=(E[3]-E[1])*this.tilesize,j=E[4];
v=g+x+(0>F?v:0)-(s+E[0])*this.tilesize;
C=m+p+(0<c?C:0)-(A+E[1])*this.tilesize;
if(0<c*C-F*v){
if(0>x*-F+p*c)return j;
s=Math.sqrt(c*c+F*F);
A=F/s;
s=-c/s;
var q=v*A+C*s,E=A*q,q=s*q;
if(E*E+q*q>=x*x+p*p)return j||0.5>c*(C-p)-F*(v-x);
b.pos.x=g+x-E;
b.pos.y=m+p-q;
b.collision.slope={
x:c,y:F,nx:A,ny:s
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
var b=this.width*this.tilesize*ig.system.scale,c=this.height*this.tilesize*ig.system.scale;
this.chunkSize=Math.min(Math.max(b,c),this.chunkSize);
var d=Math.ceil(b/this.chunkSize),e=Math.ceil(c/this.chunkSize);
this.preRenderedChunks=[];
for(var g=0;
g<e;
g++){
this.preRenderedChunks[g]=[];
for(var m=0;
m<d;
m++)this.preRenderedChunks[g][m]=this.preRenderChunk(m,g,m==d-1?b-m*this.chunkSize:this.chunkSize,g==e-1?
c-g*this.chunkSize:this.chunkSize)
}
},preRenderChunk:function(b,c,d,e){
var g=d/this.tilesize/ig.system.scale+1,m=e/this.tilesize/ig.system.scale+1,x=b*this.chunkSize/ig.system.scale%this.tilesize,p=c*this.chunkSize/ig.system.scale%this.tilesize;
b=Math.floor(b*this.chunkSize/this.tilesize/ig.system.scale);
c=Math.floor(c*this.chunkSize/this.tilesize/ig.system.scale);
var v=ig.$new("canvas");
v.width=d;
v.height=e;
v.retinaResolutionEnabled=!1;
e=v.getContext("2d");
ig.System.scaleMode(v,e);
d=ig.system.context;

ig.system.context=e;
for(e=0;
e<g;
e++)for(var C=0;
C<m;
C++)if(e+b<this.width&&C+c<this.height){
var s=this.data[C+c][e+b];
s&&this.tiles.drawTile(e*this.tilesize-x,C*this.tilesize-p,s-1,this.tilesize)
}ig.system.context=d;
return v
},draw:function(){
this.tiles.loaded&&this.enabled&&(this.preRender?this.drawPreRendered():this.drawTiled())
},drawPreRendered:function(){
this.preRenderedChunks||this.preRenderMapToChunks();
var b=ig.system.getDrawPos(this.scroll.x),c=ig.system.getDrawPos(this.scroll.y);
if(this.repeat)var d=
this.width*this.tilesize*ig.system.scale,b=(b%d+d)%d,d=this.height*this.tilesize*ig.system.scale,c=(c%d+d)%d;
var d=Math.max(Math.floor(b/this.chunkSize),0),e=Math.max(Math.floor(c/this.chunkSize),0),g=Math.ceil((b+ig.system.realWidth)/this.chunkSize),m=Math.ceil((c+ig.system.realHeight)/this.chunkSize),x=this.preRenderedChunks[0].length,p=this.preRenderedChunks.length;
this.repeat||(g=Math.min(g,x),m=Math.min(m,p));
for(var v=0;
e<m;
e++){
for(var C=0,s=d;
s<g;
s++){
var A=this.preRenderedChunks[e%p][s%x],
E=-b+s*this.chunkSize-C,F=-c+e*this.chunkSize-v;
ig.system.context.drawImage(A,E,F);
ig.Image.drawCount++;
this.debugChunks&&(ig.system.context.strokeStyle="#f0f",ig.system.context.strokeRect(E,F,this.chunkSize,this.chunkSize));
this.repeat&&A.width<this.chunkSize&&E+A.width<ig.system.realWidth&&(C+=this.chunkSize-A.width,g++)
}this.repeat&&A.height<this.chunkSize&&F+A.height<ig.system.realHeight&&(v+=this.chunkSize-A.height,m++)
}
},drawTiled:function(){
for(var b=0,c=null,d=(this.scroll.x/this.tilesize).toInt(),
e=(this.scroll.y/this.tilesize).toInt(),g=this.scroll.x%this.tilesize,m=this.scroll.y%this.tilesize,x=-g-this.tilesize,g=ig.system.width+this.tilesize-g,p=ig.system.height+this.tilesize-m,v=-1,m=-m-this.tilesize;
m<p;
v++,m+=this.tilesize){
var C=v+e;
if(C>=this.height||0>C){
if(!this.repeat)continue;
C=(C%this.height+this.height)%this.height
}for(var s=-1,A=x;
A<g;
s++,A+=this.tilesize){
b=s+d;
if(b>=this.width||0>b){
if(!this.repeat)continue;
b=(b%this.width+this.width)%this.width
}if(b=this.data[C][b])(c=this.anims[b-
1])?c.draw(A,m):this.tiles.drawTile(A,m,b-1,this.tilesize)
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

},g=Math.floor(d.pos.y/this.cellSize),m=Math.floor((d.pos.x+d.size.x)/this.cellSize)+1,x=Math.floor((d.pos.y+d.size.y)/this.cellSize)+1,p=Math.floor(d.pos.x/this.cellSize);
p<m;
p++)for(var v=g;
v<x;
v++)if(b[p])if(b[p][v]){
for(var C=b[p][v],s=0;
s<C.length;
s++)d.touches(C[s])&&!e[C[s].id]&&(e[C[s].id]=!0,ig.Entity.checkPair(d,C[s]));
C.push(d)
}else b[p][v]=[d];
else b[p]={

},b[p][v]=[d]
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
actualSize:new Vector2(window.innerWidth,window.innerHeight),actualResolution:new Vector2(640,480)
},mobile:{
actualSize:new Vector2(window.innerWidth,window.innerHeight),actualResolution:new Vector2(640,480)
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
if(ig.ua.mobile)var m=this.dynamicClickableEntityDivs[d].entity_pos_x,
x=this.dynamicClickableEntityDivs[d].entity_pos_y,g=this.dynamicClickableEntityDivs[d].width,e=this.dynamicClickableEntityDivs[d].height,p=Math.floor(m*this.scaleRatioMultiplier.x)+"px",x=Math.floor(x*this.scaleRatioMultiplier.y)+"px",g=Math.floor(g*this.scaleRatioMultiplier.x)+"px",c=Math.floor(e*this.scaleRatioMultiplier.y)+"px";
else var e=ig.domHandler.getElementById("#canvas"),e=ig.domHandler.getOffsets(e),p=e.left,v=e.top,m=this.dynamicClickableEntityDivs[d].entity_pos_x,x=this.dynamicClickableEntityDivs[d].entity_pos_y,
g=this.dynamicClickableEntityDivs[d].width,e=this.dynamicClickableEntityDivs[d].height,p=Math.floor(p+m*c)+"px",x=Math.floor(v+x*c)+"px",g=Math.floor(g*c)+"px",c=Math.floor(e*c)+"px";
ig.domHandler.css(b,{
"float":"left",position:"absolute",left:p,top:x,width:g,height:c,"z-index":3
})
}
},resize:function(){
this.sizeCalcs();
this.resizeLayers()
},reorient:function(){
if(ig.ua.mobile){
var b=this.portraitMode?window.innerHeight<window.innerWidth:window.innerHeight>window.innerWidth,c=this.domHandler.getElementById("#orientate"),
d=this.domHandler.getElementById("#game");
b?(this.domHandler.show(d),this.domHandler.hide(c),ig.soundHandler.unmuteBGM(!0),ig.soundHandler.unmuteSFX(!0)):(this.domHandler.show(c),this.domHandler.hide(d),ig.soundHandler.muteBGM(!0),ig.soundHandler.muteSFX(!0))
}ig.ua.mobile?(this.resize(),this.resizeAds()):this.resize()
},resizeAds:function(){
for(var b in this.adsToResize){
var c=ig.domHandler.getElementById("#"+b),d=ig.domHandler.getElementById("#"+b+"-Box"),e=(window.innerWidth-this.adsToResize[b]["box-width"])/
2+"px",g=(window.innerHeight-this.adsToResize[b]["box-height"])/2+"px";
c&&ig.domHandler.css(c,{
width:window.innerWidth,height:window.innerHeight
});
d&&ig.domHandler.css(d,{
left:e,top:g
})
}
},samsungFix:function(){
ig.ua.android&&!(4.2>parseFloat(navigator.userAgent.slice(navigator.userAgent.indexOf("Android")+8,navigator.userAgent.indexOf("Android")+11)))&&(!(0>navigator.userAgent.indexOf("GT"))&&!(0<navigator.userAgent.indexOf("Chrome"))&&!(0<navigator.userAgent.indexOf("Firefox")))&&(document.addEventListener("touchstart",
function(b){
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
this.reorient()
}.bind(this),!1);
window.addEventListener("orientationchange",function(){
this.reorient()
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
this.stayMuteFlag||(this.bgmPlaying=!0,this.pausePosition?this.jukeboxPlayer.resume(this.pausePosition):(this.premuteVolume=1,this.jukeboxPlayer.play(this.jukeboxPlayer.settings.spritemap.music.start,!0)),this.premuteVolume=this.getVolume())
},stop:function(){
this.bgmPlaying=!1;
this.pausePosition=this.jukeboxPlayer.pause()
},volume:function(b){
0>=b?this.jukeboxPlayer.setVolume(this.minVolume):isNaN(b)?this.jukeboxPlayer.setVolume(1):1<b?this.jukeboxPlayer.setVolume(1):
this.jukeboxPlayer.setVolume(b)
},getVolume:function(){
return this.jukeboxPlayer.getVolume()
},mute:function(b){
this.parent(b);
this.bgmPlaying&&(this.stayMuteFlag||(this.premuteVolume=this.getVolume()),this.jukeboxPlayer.pause(),this.jukeboxPlayer.setVolume(this.minVolume))
},unmute:function(b){
this.parent(b);
this.stayMuteFlag||(this.jukeboxPlayer.setVolume(this.premuteVolume),this.jukeboxPlayer.resume())
}
})
});
ig.baked=!0;

ig.module("plugins.audio.webaudio-music-player").requires("plugins.audio.sound-player").defines(function(){
WebaudioMusicPlayer=SoundPlayer.extend({
tagName:"WebaudioMusicPlayer",bgmPlaying:!1,isSupported:!1,muteFlag:!1,pausedTime:0,webaudio:null,useHTML5Audio:!1,audio:null,inactiveAudio:null,codecs:null,soundList:{

},init:function(b){
this._volume=1;
this.webaudio={
compatibility:{

},gainNode:null,buffer:null,source_loop:{

},source_once:{

}
};
try{
this.AudioContext=window.AudioContext||window.webkitAudioContext,
this.webaudio.context=new this.AudioContext,this.isSupported=!0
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

this.webaudio.gainNode=this.webaudio.context.createGain();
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
var m=c+"."+ig.Sound.FORMAT.OGG.ext;

ig.ua.mobile?ig.ua.iOS&&(m=b):(c=navigator.userAgent.toLowerCase(),-1!=c.indexOf("safari")&&-1>=c.indexOf("chrome")&&(m=b));
var x=new XMLHttpRequest;
x.open("GET",m,!0);
x.responseType="arraybuffer";
x.onload=function(){
this.webaudio.context.decodeAudioData(x.response,function(b){
this.webaudio.buffer=b;
this.webaudio.source_loop={

};
this.bgmPlaying?this.play():this.stop()
}.bind(this),function(){
console.log('Error decoding audio "'+m+'".')
})
}.bind(this);
x.send();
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
var m=function(){
this._duration=this.audio.duration;
this._loaded||(this._loaded=!0);
this.bgmPlaying?this.play():this.stop();
this.audio.removeEventListener("canplaythrough",m,!1)
}.bind(this);

this.audio.addEventListener("canplaythrough",m,!1);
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
},setVolume:function(b){
this._volume=b;
0>this._volume?this._volume=0:1<
this._volume&&(this._volume=1);
this.webaudio?this.webaudio.gainNode&&(this.webaudio.gainNode.gain.value=this._volume):this.audio&&(this.audio.volume=this._volume,this.inactiveAudio&&(this.inactiveAudio.volume=this._volume))
},getVolume:function(){
return!this.isSupported?0:this._volume
},mute:function(b){
this.parent(b);
!1==this.muteFlag&&(this.muteFlag=!0,this.bgmPlaying&&(this.stop(),this.bgmPlaying=!0))
},unmute:function(b){
this.parent(b);
!this.stayMuteFlag&&!0==this.muteFlag&&(this.muteFlag=!1,this.bgmPlaying&&
this.play())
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
},button:{
path:"media/audio/sfx/button9"
},"throw":{
path:"media/audio/sfx/throw2"
},landing:{
path:"media/audio/sfx/drop"
},argh:{
path:"media/audio/sfx/playerthrow"
},popupresult:{
path:"media/audio/sfx/popupwin3"
},fail:{
path:"media/audio/sfx/fail1"
}
},
sfxloop:{
step:{
path:"media/audio/sfx/step2"
}
},bgm:{
background:{
path:"media/audio/bgm/bg1",startOgg:0,endOgg:13.14,startMp3:0,endMp3:13.14
}
}
})
});
ig.baked=!0;

ig.module("plugins.audio.sound-handler").requires("plugins.audio.impact-music-player","plugins.audio.impact-sound-player","plugins.audio.howler-player","plugins.audio.howler-music-player","plugins.audio.jukebox-player","plugins.audio.webaudio-music-player","plugins.audio.sound-info").defines(function(){
ig.SoundHandler=ig.Class.extend({
bgmPlayer:null,sfxPlayer:null,sfxPlayerLoop:null,focusBlurMute:!1,soundInfo:new SoundInfo,init:function(){
console.log("Initiating sound handler");
this.initWindowHandler();

if(ig.ua.mobile){
this.initPowerButtonFix();
try{
this.bgmPlayer=new WebaudioMusicPlayer(this.soundInfo.bgm,{
loop:!0
}),this.sfxPlayerLoop=new WebaudioMusicPlayer(this.soundInfo.sfxloop,{
loop:!0
})
}catch(b){
this.bgmPlayer=new JukeboxPlayer(this.soundInfo.bgm,{
loop:!0
}),this.sfxPlayerLoop=new JukeboxPlayer(this.soundInfo.sfxloop,{
loop:!0
})
}
}else this.bgmPlayer=new WebaudioMusicPlayer(this.soundInfo.bgm,{
loop:!0
}),this.sfxPlayerLoop=new WebaudioMusicPlayer(this.soundInfo.sfxloop,{
loop:!0
}),this.bgmPlayer.isSupported||
(this.bgmPlayer=new ImpactMusicPlayer(this.soundInfo.bgm,{
loop:!0
}),this.sfxPlayerLoop=new ImpactMusicPlayer(this.soundInfo.sfxloop,{
loop:!0
}));
this.sfxPlayer=new HowlerPlayer(this.soundInfo.sfx)
},checkBGM:function(){
return this.bgmPlayer.stayMuteFlag
},checkSFX:function(){
return this.sfxPlayer.stayMuteFlag
},muteSFX:function(b){
this.sfxPlayer&&this.sfxPlayer.mute(b)
},muteSFXLoop:function(b){
this.sfxPlayerLoop&&this.sfxPlayerLoop.mute(b)
},muteBGM:function(b){
this.bgmPlayer&&this.bgmPlayer.mute(b)
},
unmuteSFX:function(b){
this.sfxPlayer&&this.sfxPlayer.unmute(b)
},unmuteBGM:function(b){
this.bgmPlayer&&this.bgmPlayer.unmute(b)
},unmuteSFXLoop:function(b){
this.sfxPlayerLoop&&this.sfxPlayerLoop.unmute(b)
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
this.focusBlurMute&&(this.unmuteAll(!1),this.focusBlurMute=!1)
},initWindowHandler:function(){
"true"===
ig.domHandler.getQueryVariable("webview")?($(window).focus(function(){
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
b&&(b=b.replace(/[H|h]idden/,"")+"visibilitychange",document.addEventListener(b,this.visChange));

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
return!b?!1:document[b]
},visChange:function(){
ig.soundHandler.isHidden()?
ig.soundHandler&&ig.soundHandler.forceMuteAll():ig.soundHandler&&ig.soundHandler.forceUnMuteAll()
},saveVolume:function(){
this.sfxPlayer&&ig.game.io.storageSet("soundVolume",this.sfxPlayer.getVolume());
this.bgmPlayer&&ig.game.io.storageSet("musicVolume",this.bgmPlayer.getVolume())
},forceLoopBGM:function(){
var b;
if(!this.focusBlurMute&&this.bgmPlayer.bgmPlaying&&this.bgmPlayer){
var c=this.bgmPlayer.jukeboxPlayer;
if(c){
null!=window.mozInnerScreenX&&/firefox/.test(navigator.userAgent.toLowerCase());
b=
Boolean(window.chrome);
!window.chrome&&/safari/.test(navigator.userAgent.toLowerCase());
var d=0.1;
ig.ua.mobile&&(d=0.115,ig.ua.android&&(d=0.45,b&&(d=0.3)));
c.settings.spritemap.music&&(b=c.settings.spritemap.music.end-d,c.getCurrentTime()>=b&&(b=c.settings.spritemap.music.start,ig.ua.android?this.forcelooped||(c.play(b,!0),this.forcelooped=!0,setTimeout(function(){
ig.soundHandler.forcelooped=!1
},d)):c.setCurrentTime(b)))
}else"ImpactMusicPlayer"==this.bgmPlayer.tagName&&(null!=window.mozInnerScreenX&&
/firefox/.test(navigator.userAgent.toLowerCase()),b=Boolean(window.chrome),!window.chrome&&/safari/.test(navigator.userAgent.toLowerCase()),d=0.1,ig.ua.mobile&&(d=0.115,ig.ua.android&&(d=0.45,b&&(d=0.3))),c=0,"mp3"==ig.soundManager.format.ext&&(c=0.05),ig.music.currentTrack&&(b=ig.music.currentTrack.duration-d,ig.music.currentTrack.currentTime>=b&&(ig.ua.android?this.forcelooped||(ig.music.currentTrack.pause(),ig.music.currentTrack.currentTime=c,ig.music.currentTrack.play(),this.forcelooped=!0,setTimeout(function(){
ig.soundHandler.forcelooped=
!1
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
},getInt:function(b){
return~~this.get(b)
},
getFloat:function(b){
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
jump:[ig.KEY.W,ig.KEY.UP_ARROW],moveright:[ig.KEY.D,ig.KEY.RIGHT_ARROW],moveleft:[ig.KEY.A,ig.KEY.LEFT_ARROW],shoot:[ig.KEY.SPACE],enter:[ig.KEY.ENTER]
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
var m=b.touches[g];
m&&this.touches.push({
x:(m.clientX-e.left)/c,y:(m.clientY-e.top)/d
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
var m=b.touches[g];
m&&this.touches.push({
x:(m.clientX-e.left)/c,y:(m.clientY-e.top)/d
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
for(var m=b[g],x="undefined"!=typeof m.identifier?m.identifier:"undefined"!=typeof m.pointerId?m.pointerId:1,p=(m.clientX-e.left)/c,m=(m.clientY-e.top)/d,v=0;
v<this.touches.length;
++v)this.touches[v].identifier==x&&this.touches.splice(v,1);
this.touches.push({
x:p,y:m,identifier:x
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
"undefined"!=typeof b.identifier?b.identifier:"undefined"!=typeof b.pointerId?b.pointerId:1,m=0;
m<this.touches.length;
++m)if(this.touches[m].identifier==g){
var x=(b.clientY-e.top)/d;
this.touches[m].x=(b.clientX-e.left)/c;
this.touches[m].y=x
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
splashDesktop:new ig.Image("media/graphics/loading/bg.png"),logoDesktop:new ig.Image("media/graphics/splash/desktop/logo.png"),splashMobile:new ig.Image("media/graphics/loading/bg.png"),logoMobile:new ig.Image("media/graphics/splash/mobile/logo.png"),loadingPic:new ig.Image("media/graphics/loading/loadingtext.png"),loadBorder:new ig.Image("media/graphics/loading/border.png"),
loadFill:new ig.Image("media/graphics/loading/fill.png"),javelin:new ig.Image("media/graphics/loading/javelin.png"),customAnim:new ig.AnimationSheet("media/graphics/loading/run.png",112,86),init:function(b,c){
this.parent(b,c);
this.setupCustomAnimation();
ig.apiHandler.run("MJSPreroll")
},end:function(){
this.parent();
if(ig.ua.mobile){
var b=ig.domHandler.getElementById("#play");
ig.domHandler.show(b)
}b=0<=document.URL.indexOf("localhost")?500:3E3;
window.setTimeout("ig.system.setGame(MyGame)",b)
},setupCustomAnimation:function(){
this.customAnim=
new ig.Animation(this.customAnim,0.1,[0,1,2,3,4,5,6]);
this.customAnim.currentFrame=0;
ig.loadingScreen=this;
ig.loadingScreen.animationTimer=window.setInterval("ig.loadingScreen.animate()",100)
},animate:function(){
this.customAnim.currentFrame<this.customAnim.sequence.length-2?this.customAnim.currentFrame++:this.customAnim.currentFrame=0;
this.customAnim.gotoFrame(this.customAnim.currentFrame)
},draw:function(){
this._drawStatus+=(this.status-this._drawStatus)/5;
ig.system.context.fillStyle="#000";
ig.system.context.fillRect(0,
0,ig.system.width,ig.system.height);
var b,c,d,e;
ig.ua.mobile?(b=443,c=34,d=0.5*ig.system.width-b/2,e=319,this.splashMobile.draw(0,0),this.logoMobile.draw(100,20)):(b=443,c=34,d=0.5*ig.system.width-b/2,e=319,this.splashDesktop.draw(0,0),this.logoDesktop.draw(100,20));
this.loadingPic.draw(0.5*ig.system.width-71,e+60);
99<=Math.floor(100*this._drawStatus)?(this.customAnim.gotoFrame(6),this.customAnim.draw(d-28+(b*this._drawStatus-28),e-68),this.javelin.draw(d+10+(b*this._drawStatus+10),e-50)):this.customAnim.draw(d-
28+(b*this._drawStatus-28),e-68);
this.loadBorder.draw(d,e);
this.loadFill.draw(d,e+1,1,1,b*this._drawStatus,c-1)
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

},x={

},p=0,v=!1,C=!1,s=!1;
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
p=0;
-1==b.tweens.indexOf(this)&&b.tweens.push(this);
C=!0;
v=new ig.Timer;
for(var d in c)this.initEnd(d,c,m);
for(d in m)this.initStart(d,m,b,g),this.initDelta(d,x,b,m)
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
if(v.delta()<this.delay)return;
this.delay=0;
v.reset()
}if(this.paused||this.complete)return!1;
var c=(v.delta()+p)/this.duration,c=1<c?1:c,d=this.easing(c);
for(property in x)this.propUpdate(property,b,g,x,d);
if(1<=c){
if(0==this.loopNum||
!this.loop){
this.complete=!0;
if(this.onComplete)this.onComplete();
s&&s.start();
return!1
}if(this.loop==ig.Tween.Loop.Revert){
for(property in g)this.propSet(property,g,b);
p=0;
v.reset();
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
for(property in m)this.initDelta(property,x,b,m);
p=0;
v.reset();
-1!=this.loopNum&&this.loopNum--
}
}
};
this.pause=function(){
this.paused=!0;
p+=v.delta()
};
this.resume=function(){
this.paused=
!1;
v.reset()
};
this.stop=function(b){
b&&(this.loop=this.complete=this.paused=!1,p+=d,this.update());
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
},isWritable:function(){
if(!this.isCapable())return null;
try{
return test="test",window.localStorage.setItem(test,test),this.remove(test),!0
}catch(b){
return-1<b.message.indexOf("QuotaExceededError")&&console.log("Local Storage Quota Exceeded."),!1
}
}
})
});
ig.baked=!0;

ig.module("plugins.fake-storage").requires("impact.game").defines(function(){
ig.FakeStorage=ig.Class.extend({
tempData:{

},init:function(){
ig.FakeStorage.instance=this
},initUnset:function(b,c){
null===this.get(b)&&this.set(b,c)
},set:function(b,c){
this.tempData[b]=c
},setHighest:function(b,c){
c>this.getFloat(b)&&this.set(b,c)
},get:function(b){
return this.tempData[b]
},getInt:function(b){
return~~this.get(b)
},getFloat:function(b){
return parseFloat(this.get(b))
},getBool:function(b){
return!!this.get(b)
},isSet:function(b){
return null!==
this.get(b)
},remove:function(){
delete this.tempData.key
},clear:function(){
this.tempData={

}
}
})
});
ig.baked=!0;

ig.module("plugins.camera").requires("impact.entity").defines(function(){
Camera=ig.Class.extend({
trap:{
pos:{
x:0,y:0
},size:{
x:16,y:16
}
},max:{
x:0,y:0
},offset:{
x:0,y:0
},pos:{
x:0,y:0
},damping:5,lookAhead:{
x:0,y:0
},currentLookAhead:{
x:0,y:0
},debug:!1,init:function(b,c,d){
this.offset.x=b;
this.offset.y=c;
this.damping=d?d:this.damping
},set:function(b){
this.pos.x=b.pos.x-this.offset.x;
this.pos.y=b.pos.y-this.offset.y;
this.trap.pos.x=b.pos.x-this.trap.size.x/2;
this.trap.pos.y=b.pos.y-this.trap.size.y
},follow:function(b){
this.pos.x=
this.move("x",b.pos.x,b.size.x);
this.pos.y=this.move("y",b.pos.y,b.size.y);
ig.game.screen.x=this.pos.x;
ig.game.screen.y=this.pos.y
},move:function(b,c,d){
c<this.trap.pos[b]?(this.trap.pos[b]=c,this.currentLookAhead[b]=this.lookAhead[b]):c+d>this.trap.pos[b]+this.trap.size[b]&&(this.trap.pos[b]=c+d-this.trap.size[b],this.currentLookAhead[b]=-this.lookAhead[b]);
return(this.pos[b]-(this.pos[b]-this.trap.pos[b]+this.offset[b]+this.currentLookAhead[b])*ig.system.tick*this.damping).limit(0,this.max[b])
},
draw:function(){
this.debug&&(ig.system.context.fillStyle="rgba(255,0,255,0)",ig.system.context.fillRect((this.trap.pos.x-this.pos.x)*ig.system.scale,(this.trap.pos.y-this.pos.y)*ig.system.scale,this.trap.size.x*ig.system.scale,this.trap.size.y*ig.system.scale))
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
ig.module("plugins.animation-scaling").requires("impact.animation").defines(function(){
ig.Animation.inject({
scale:{
x:1,y:1
},draw:function(b,c){
var d=ig.system.scale;
ig.system.context.save();
var e=b+this.sheet.width/2,g=c+this.sheet.height/2;
ig.system.context.translate(e*d,g*d);
ig.system.context.scale(this.scale.x,this.scale.y);
ig.system.context.translate(-e*d,-g*d);
this.parent(b,c);
ig.system.context.restore()
}
})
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
var m=window.innerHeight/mobileHeight,x=window.innerWidth/
mobileWidth;
g.css("left",this.pos.x*x);
g.css("top",this.pos.y*m);
g.css("width",this.size.x*x);
g.css("height",this.size.y*m)
}else m=w/2-destW/2,x=h/2-destH/2,console.log(m,x),g.css("left",m+this.pos.x*multiplier),g.css("top",x+this.pos.y*multiplier),g.css("width",this.size.x*multiplier),g.css("height",this.size.y*multiplier);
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
var m=ig.domHandler.create("a");
e?(ig.domHandler.attr(m,"href",c),ig.domHandler.attr(m,"target","_blank")):ig.domHandler.attr(m,"href",c);
c=ig.domHandler.create("img");
ig.domHandler.css(c,{
width:"100%",height:"100%"
});
ig.domHandler.attr(c,"src",d);
d=Math.min(ig.sizeHandler.scaleRatioMultiplier.x,
ig.sizeHandler.scaleRatioMultiplier.y);
if(ig.ua.mobile){
e=Math.floor(this.pos.x*ig.sizeHandler.scaleRatioMultiplier.x)+"px";
var x=Math.floor(this.pos.y*ig.sizeHandler.scaleRatioMultiplier.y)+"px",p=Math.floor(this.size.x*ig.sizeHandler.scaleRatioMultiplier.x)+"px";
d=Math.floor(this.size.y*ig.sizeHandler.scaleRatioMultiplier.y)+"px"
}else e=ig.domHandler.getElementById("#canvas"),e=ig.domHandler.getOffsets(e),x=e.top,e=Math.floor(e.left+this.pos.x*d)+"px",x=Math.floor(x+this.pos.y*d)+"px",p=Math.floor(this.size.x*
d)+"px",d=Math.floor(this.size.y*d)+"px";
ig.domHandler.css(g,{
"float":"left",position:"absolute",left:e,top:x,width:p,height:d,"z-index":3
});
ig.domHandler.addEvent(g,"mousemove",ig.input.mousemove.bind(ig.input),!1);
ig.domHandler.appendChild(m,c);
ig.domHandler.appendChild(g,m);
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
type:ig.Entity.TYPE.A,gravityFactor:0,logo:new ig.AnimationSheet("media/graphics/sprites/btn_more_games.png",64,66),size:{
x:64,y:66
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
type:ig.Entity.TYPE.A,checkAgainst:ig.Entity.TYPE.B,isClicking:!1,isHovering:!1,firstClick:!1,isReleased:!1,hoveringItem:null,objectArray:[],ignorePause:!0,zIndex:8E3,check:function(b){
this.objectArray.push(b)
},clickObject:function(b){
this.isClicking&&!this.firstClick&&"function"==typeof b.clicked&&(b.clicked(),this.firstClick=!0);
this.firstClick&&!this.isReleased&&"function"==typeof b.clicking&&
b.clicking();
this.firstClick&&this.isReleased&&"function"==typeof b.released&&(b.released(),this.firstClick=!1)
},refreshPos:function(){
this.pos=ig.game.io.getClickPos();
this.pos.x+=ig.game.screen.x;
this.pos.y+=ig.game.screen.y
},update:function(){
this.parent();
this.refreshPos();
var b=null,c=-1;
for(a=this.objectArray.length-1;
-1<a;
a--)this.objectArray[a].zIndex>c&&(c=this.objectArray[a].zIndex,b=this.objectArray[a]);
null!=b?("close"==b.name&&null!=this.hoveringItem&&"function"==typeof this.hoveringItem.idle&&
this.hoveringItem!=b&&this.hoveringItem.idle(),this.hoveringItem=b,this.clickObject(b),this.objectArray=[]):(null!=this.hoveringItem&&"function"==typeof this.hoveringItem.idle&&(this.hoveringItem.idle(),this.hoveringItem=null),this.firstClick&&this.isReleased&&(this.firstClick=!1));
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
var m=w/2-destW/2,x=h/
2-destH/2;
w==mobileWidth?($("#"+g.id).css("left",this.pos.x),$("#"+g.id).css("top",this.pos.y)):($("#"+g.id).css("left",m+this.pos.x*multiplier),$("#"+g.id).css("top",x+this.pos.y*multiplier));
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
name:"background",width:40,height:30,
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

ig.module("game.entities.field").requires("impact.entity").defines(function(){
EntityField=ig.Entity.extend({
type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/assets/bg.png",640,480),zIndex:1E3,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle;
ig.game.sortEntitiesDeferred()
},update:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.logo").requires("impact.entity").defines(function(){
EntityLogo=ig.Entity.extend({
type:ig.Entity.TYPE.B,size:{
x:434,y:266
},animSheet:new ig.AnimationSheet("media/graphics/assets/logo.png",434,266),zIndex:1001,small:!1,big:!1,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle;
ig.game.sortEntitiesDeferred();
this.scaling=0.8
},clicked:function(){

},bigAgain:function(){

},endUp:function(){

},released:function(){

},update:function(){
this.parent()
},
smallAnim:function(){
if(this.small&&0.8<this.scale.x){
var b=this.scale.x,b=b-0.02;
this.ofset+=1;
this.setScale(b,b);
0.9>=b&&(this.small=!1,this.big=!0)
}else this.big&&1.2>this.scale.x&&(b=this.scale.x,b+=0.02,this.ofset-=1,this.setScale(b,b),1<=b&&(this.big=this.small=!1))
}
})
});
ig.baked=!0;

ig.module("game.entities.button-start").requires("impact.entity").defines(function(){
EntityButtonStart=ig.Entity.extend({
size:{
x:80,y:80
},zIndex:1030,type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/mainmenu/btplay.png",80,80),small:!1,big:!1,ofset:0,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle;
this.pos.x=2*Math.floor(ig.system.width/4)-45;
this.pos.y=-100;
this.posChange()
},clicked:function(){
ig.game.animPlay||""!=ig.game.popupOpen||
(this.small=!0)
},bigAgain:function(){

},endUp:function(){

},released:function(){

},update:function(){
this.parent();
if(this.small&&0.8<this.scale.x){
var b=this.scale.x,b=b-0.03;
this.ofset+=1;
this.setScale(b,b);
0.9>=b&&(this.small=!1,this.big=!0,ig.soundHandler.sfxPlayer.play("button"))
}else this.big&&1.2>this.scale.x&&(b=this.scale.x,b+=0.03,this.ofset-=1,this.setScale(b,b),1<=b&&(this.big=this.small=!1,ig.game.getEntityByName("moregames").hide(),ig.game.loadLevel(LevelsStartPlay)))
},draw:function(){
this.parent()
},
posChange:function(){
this.tween({
pos:{
x:this.pos.x,y:330
}
},0.4,{
easing:ig.Tween.Easing.Quadratic.EaseOut
}).start()
}
})
});
ig.baked=!0;

ig.module("game.entities.button-option").requires("impact.entity").defines(function(){
EntityButtonOption=ig.Entity.extend({
size:{
x:65,y:65
},zIndex:1001,type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/mainmenu/btsetting.png",65,65),small:!1,big:!1,ofset:0,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle;
this.pos.x=640;
this.pos.y=390;
this.posChange()
},clicked:function(){
ig.game.animPlay||""!=ig.game.popupOpen||(this.small=!0)
},
bigAgain:function(){

},endUp:function(){

},released:function(){

},update:function(){
this.parent();
if(this.small&&0.8<this.scale.x){
var b=this.scale.x,b=b-0.03;
this.setScale(b,b);
0.9>=b&&(this.small=!1,this.big=!0,ig.soundHandler.sfxPlayer.play("button"))
}else this.big&&1.2>this.scale.x&&(b=this.scale.x,b+=0.03,this.setScale(b,b),1<=b&&(this.big=this.small=!1,b=ig.game.getEntityByName("popupoption"),"function"==typeof b.posChange&&""==ig.game.popupOpen&&(b.name="mainoption",b.posChange())))
},draw:function(){
this.parent()
},
posChange:function(){
this.tween({
pos:{
x:2*Math.floor(ig.system.width/4)+50,y:390
}
},0.4,{
easing:ig.Tween.Easing.Quadratic.EaseOut
}).start()
}
})
});
ig.baked=!0;

ig.module("game.entities.button-more-games").requires("impact.entity","plugins.clickable-div-layer").defines(function(){
EntityMoreGames=ig.Entity.extend({
size:{
x:65,y:65
},zIndex:1090,type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/mainmenu/btmoregame.png",65,65),small:!1,big:!1,ofset:0,clickableLayer:null,link:null,newWindow:!1,div_layer_name:"more-games",name:"moregames",setting:null,moreGamesStatus:!1,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0,[0],!0);
this.currentAnim=
this.anims.idle;
this.setting=d;
this.pos.y=390;
this.moreGamesStatus=!0;
this.posChange()
},clicked:function(){
if(""==ig.game.popupOpen&&!(ig.game.animPlay||""!=ig.game.popupOpen))this.moreGame(),this.small=!0
},released:function(){

},update:function(){
this.parent();
190<=this.pos.x&&this.moreGamesStatus&&(this.moreGame(),this.moreGamesStatus=!1);
if(this.small&&0.8<this.scale.x){
var b=this.scale.x,b=b-0.03;
this.ofset+=1;
this.setScale(b,b);
0.9>=b&&(this.small=!1,this.big=!0,ig.soundHandler.sfxPlayer.play("button"))
}else this.big&&
1.2>this.scale.x&&(b=this.scale.x,b+=0.03,this.ofset-=1,this.setScale(b,b),1<=b&&(this.big=this.small=!1))
},moreGame:function(){
this.div_layer_name=this.setting.div_layer_name?this.setting.div_layer_name:"more-games";
_SETTINGS.MoreGames.Enabled?(_SETTINGS.MoreGames.Link&&(this.link=_SETTINGS.MoreGames.Link),_SETTINGS.MoreGames.NewWindow&&(this.newWindow=_SETTINGS.MoreGames.NewWindow),this.clickableLayer=new ClickableDivLayer(this)):this.kill()
},posChange:function(){
this.tween({
pos:{
x:2*Math.floor(ig.system.width/
4)-130,y:390
}
},0.4,{
easing:ig.Tween.Easing.Quadratic.EaseOut
}).start()
},ready:function(){
ig.game.showOverlay(["more-games"])
},show:function(){
var b=ig.domHandler.getElementById("#"+this.div_layer_name);
ig.domHandler.show(b)
},hide:function(){
var b=ig.domHandler.getElementById("#"+this.div_layer_name);
ig.domHandler.hide(b)
}
})
});
ig.baked=!0;

ig.module("game.entities.central").requires("impact.entity","game.entities.pointer","game.entities.field","game.entities.logo","game.entities.button-start","game.entities.button-option","game.entities.button-more-games").defines(function(){
EntityCentral=ig.Entity.extend({
size:{
x:10,y:10
},init:function(b,c,d){
this.parent(b,c,d);
ig.game.spawnEntity(EntityField,0,0);
ig.game.spawnEntity(EntityLogo,100,20);
ig.game.spawnEntity(EntityMoreGames,0,0);
ig.game.spawnEntity(EntityButtonStart,0,0);
ig.game.spawnEntity(EntityButtonOption,
0,0);
ig.soundHandler.bgmPlayer.soundList.background.volume=0.2;
ig.soundHandler.bgmPlayer.play(ig.soundHandler.bgmPlayer.soundList.background)
},ready:function(){
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0];
null==this.pointer&&ig.game.spawnEntity(EntityPointer,0,0)
},update:function(){
this.parent()
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.button-continue-option").requires("impact.entity").defines(function(){
EntityButtonContinueOption=ig.Entity.extend({
size:{
x:60,y:60
},zIndex:2001,type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/gameui/pause-continue.png",60,60),small:!1,big:!1,ofset:0,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle
},clicked:function(){
this.small=!0
},bigAgain:function(){

},endUp:function(){

},released:function(){

},update:function(){
this.parent();

var b=ig.game.getEntityByName("popupoption");
if(this.small&&0.8<this.scale.x){
var c=this.scale.x,c=c-0.03;
this.ofset+=1;
this.setScale(c,c);
0.9>=c&&(this.small=!1,this.big=!0,ig.soundHandler.sfxPlayer.play("button"))
}else this.big&&1.2>this.scale.x&&(c=this.scale.x,c+=0.03,this.ofset-=1,this.setScale(c,c),1<=c&&(this.big=this.small=!1,b.closeOption()));
this.pos.x=b.pos.x+97+this.ofset;
this.pos.y=b.pos.y+152+this.ofset
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.button-control").requires("impact.entity").defines(function(){
EntityButtonControl=ig.Entity.extend({
zIndex:6403,size:{
x:110,y:30
},animSheet:new ig.AnimationSheet("media/graphics/gameui/btControlOption.png",110,30),type:ig.Entity.TYPE.B,useFor:"",firstPosX:0,xstat:!1,cStatus:!1,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("off",1,[0]);
this.addAnim("on",1,[1]);
this.checkMusicSound();
this.useFor=d.useFor;
this.firstPosX=b
},checkMusicSound:function(){
"music"==this.useFor?
ig.game.storage.get("confBGM")?(this.currentAnim=this.anims.on,ig.soundHandler.unmuteBGM(!0)):(this.currentAnim=this.anims.off,ig.soundHandler.muteBGM(!0)):"sound"==this.useFor&&(ig.game.storage.get("confSFX")?(this.currentAnim=this.anims.on,ig.soundHandler.unmuteSFX(!0)):(this.currentAnim=this.anims.off,ig.soundHandler.muteSFX(!0)))
},clicked:function(){
this.cStatus=!0;
ig.soundHandler.sfxPlayer.play("button")
},released:function(){

},update:function(){
this.parent();
this.cStatus&&(0==this.currentAnim.sequence[0]?
(this.currentAnim=this.anims.on,this.cStatus=!1,"music"==this.useFor?(ig.soundHandler.unmuteBGM(!0),ig.game.storage.set("confBGM",!0)):"sound"==this.useFor&&(ig.soundHandler.unmuteSFX(!0),ig.game.storage.set("confSFX",!0))):(this.currentAnim=this.anims.off,this.cStatus=!1,"music"==this.useFor?(ig.soundHandler.muteBGM(!0),ig.game.storage.set("confBGM",!1)):"sound"==this.useFor&&(ig.soundHandler.muteSFX(!0),ig.game.storage.set("confSFX",!1))))
}
})
});
ig.baked=!0;

ig.module("game.entities.popup-option").requires("impact.entity","game.entities.button-continue-option","game.entities.button-control").defines(function(){
EntityPopupOption=ig.Entity.extend({
zIndex:6402,size:{
x:250,y:230
},animSheet:new ig.AnimationSheet("media/graphics/gameui/bgoption.png",250,230),buttonControl:[],init:function(b,c,d){
this.parent(b,c,d);
this.name="popupoption";
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle;
this.buttonControl.push(ig.game.spawnEntity(EntityButtonControl,
this.pos.x+118,this.pos.y+59,{
useFor:"sound",name:"btsound",zIndex:6408
}));
this.buttonControl.push(ig.game.spawnEntity(EntityButtonControl,this.pos.x+118,this.pos.y+97,{
useFor:"music",name:"btmusic",zIndex:6408
}));
this.btcontinue=ig.game.spawnEntity(EntityButtonContinueOption,this.pos.x+97,this.pos.y+152,{
name:"btContinue",zIndex:6408
})
},draw:function(){
this.parent();
this.currentAnim=this.anims.idle;
this.btcontinue.draw()
},update:function(){
this.parent();
this.pos.x=this.relpos.x+ig.game.screen.x;

var b=ig.game.getEntityByName("btsound"),c=ig.game.getEntityByName("btmusic");
b.pos.x=this.pos.x+118;
b.pos.y=this.pos.y+59;
c.pos.x=this.pos.x+118;
c.pos.y=this.pos.y+97;
"pauseoption"==this.name&&480<=this.pos.y&&(b=ig.game.getEntityByName("pausebg"),"undefined"!=typeof b&&(b.textpause.text="PAUSE"))
},endTween:function(){
ig.game.animPlay=!1
},closeOption:function(){
"mainoption"==this.name&&(ig.game.popupOpen="");
this.tween({
pos:{
x:this.relpos.x+ig.game.screen.x,y:480
}
},0.4,{
easing:ig.Tween.Easing.Quadratic.EaseOut,
onComplete:function(){
this.endTween()
}.bind(this)
}).start()
},callOption:function(){

},posChange:function(){
ig.game.popupOpen="popupoption";
this.tween({
pos:{
x:this.relpos.x+ig.game.screen.x,y:100
}
},0.4,{
easing:ig.Tween.Easing.Quadratic.EaseOut
}).start()
}
})
});
ig.baked=!0;

ig.module("game.levels.gameplay").requires("impact.image","game.entities.central","game.entities.popup-option").defines(function(){
LevelGameplay={
entities:[{
type:"EntityCentral",x:104,y:80
},{
type:"EntityPopupOption",x:195,y:480,settings:{
zIndex:1990,relpos:{
x:195,y:480
}
}
}],layer:[]
}
});
ig.baked=!0;

ig.module("game.entities.background").requires("impact.entity","impact.font","game.entities.pointer").defines(function(){
EntityBackground=ig.Entity.extend({
size:{
x:1300,y:480
},animSheet:new ig.AnimationSheet("media/graphics/gameui/gamebg.png",1300,480),zIndex:10,Offset:0,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle;
ig.game.sortEntitiesDeferred()
},ready:function(){
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0];
null==this.pointer&&ig.game.spawnEntity(EntityPointer,
0,0)
},update:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.background-floor").requires("impact.entity").defines(function(){
EntityBackgroundFloor=ig.Entity.extend({
size:{
x:640,y:145
},animSheet:new ig.AnimationSheet("media/graphics/gameui/grass.png",640,145),zIndex:310,relpos:{
x:0,y:328
},init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle
},update:function(){
this.parent();
this.pos={
x:this.relpos.x+ig.game.screen.x,y:this.relpos.y+ig.game.screen.y
}
},draw:function(){
this.parent()
}
})
});

ig.baked=!0;
ig.module("game.entities.background-sky").requires("impact.entity").defines(function(){
EntityBackgroundSky=ig.Entity.extend({
size:{
x:1300,y:480
},animSheet:new ig.AnimationSheet("media/graphics/gameui/gamesky.png",1300,480),zIndex:8,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle
},update:function(){
this.parent();
var b=ig.game.getEntityByName("widebg");
this.pos.y=b.pos.y-480
}
})
});
ig.baked=!0;

ig.module("game.entities.button-foot-right").requires("impact.entity").defines(function(){
EntityButtonFootRight=ig.Entity.extend({
size:{
x:80,y:80
},zIndex:1001,type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/gameui/foot_right.png",80,80),small:!1,big:!1,ofset:0,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle
},clicked:function(){
if(!(ig.game.animPlay||""!=ig.game.popupOpen)){
this.small=!0;
var b=ig.game.getEntityByName("player");

this.small&&"right"!=b.foot&&this.btRightHit()
}
},bigAgain:function(){

},endUp:function(){

},released:function(){

},update:function(){
this.parent();
var b=ig.game.getEntityByName("player").foot,c=ig.game.getEntityByName("javelin");
if(ig.input.state("moveright")&&!ig.input.state("moveleft")&&"right"!=b){
if(c.javelinEnd||""!=ig.game.popupOpen)return;
this.btRightHit()
}this.small&&0.8<this.scale.x?(b=this.scale.x,b-=0.09,this.ofset+=2,this.setScale(b,b),0.9>=b&&(this.small=!1,this.big=!0)):this.big&&1.2>this.scale.x&&
(b=this.scale.x,b+=0.09,this.ofset-=2,this.setScale(b,b),1<=b&&(this.big=this.small=!1));
this.pos=ig.ua.mobile?{
x:this.relpos.x+ig.game.screen.x+this.ofset,y:this.relpos.y+ig.game.screen.y+this.ofset
}:{
x:this.hidepos.x+ig.game.screen.x+this.ofset,y:this.hidepos.y+ig.game.screen.y+this.ofset
}
},btRightHit:function(){
var b=ig.game.getEntityByName("player");
b.foot="right";
var c=b.playTimer.delta();
b.gap>c&&(b.gap=c);
b.playTimer.reset();
b.fnCountAccel(0)
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.button-foot-left").requires("impact.entity").defines(function(){
EntityButtonFootLeft=ig.Entity.extend({
size:{
x:80,y:80
},zIndex:1001,type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/gameui/foot_left.png",80,80),small:!1,big:!1,ofset:0,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle
},clicked:function(){
if(!(ig.game.animPlay||""!=ig.game.popupOpen)){
this.small=!0;
var b=ig.game.getEntityByName("player");

this.small&&"left"!=b.foot&&this.btLeftHit()
}
},bigAgain:function(){

},endUp:function(){

},released:function(){

},update:function(){
this.parent();
var b=ig.game.getEntityByName("player"),c=ig.game.getEntityByName("javelin");
if(ig.input.state("moveleft")&&!ig.input.state("moveright")&&"left"!=b.foot){
if(c.javelinEnd||""!=ig.game.popupOpen)return;
this.btLeftHit()
}this.small&&0.8<this.scale.x?(b=this.scale.x,b-=0.09,this.ofset+=2,this.setScale(b,b),0.9>=b&&(this.small=!1,this.big=!0)):this.big&&1.2>this.scale.x&&
(b=this.scale.x,b+=0.09,this.ofset-=2,this.setScale(b,b),1<=b&&(this.big=this.small=!1));
this.pos=ig.ua.mobile?{
x:this.relpos.x+ig.game.screen.x+this.ofset,y:this.relpos.y+ig.game.screen.y+this.ofset
}:{
x:this.hidepos.x+ig.game.screen.x+this.ofset,y:this.hidepos.y+ig.game.screen.y+this.ofset
}
},btLeftHit:function(){
var b=ig.game.getEntityByName("player");
b.foot="left";
var c=b.playTimer.delta();
b.gap>c&&(b.gap=c);
b.playTimer.reset();
b.fnCountAccel(1)
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.button-hand").requires("impact.entity").defines(function(){
EntityButtonHand=ig.Entity.extend({
size:{
x:80,y:80
},zIndex:1001,type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/gameui/hand.png",80,80),small:!1,big:!1,shoot:!0,name:"hand",ofset:0,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle
},clicked:function(){
ig.game.animPlay||""!=ig.game.popupOpen||(this.shoot=this.small=ig.game.getEntityByName("player").throw=
!0,this.throwHandButton())
},bigAgain:function(){

},endUp:function(){

},released:function(){

},update:function(){
this.parent();
if(this.small&&0.8<this.scale.x){
var b=this.scale.x,b=b-0.03;
this.ofset+=1;
this.setScale(b,b);
0.9>=b&&(this.small=!1,this.big=!0)
}else this.big&&1.2>this.scale.x&&(b=this.scale.x,b+=0.03,this.ofset-=1,this.setScale(b,b),1<=b&&(this.big=this.small=!1));
this.pos=ig.ua.mobile?{
x:this.relpos.x+ig.game.screen.x+this.ofset,y:this.relpos.y+ig.game.screen.y+this.ofset
}:{
x:this.hidepos.x+
ig.game.screen.x+this.ofset,y:this.hidepos.y+ig.game.screen.y+this.ofset
};
ig.input.state("shoot")&&!(ig.game.animPlay||""!=ig.game.popupOpen)&&this.throwHandButton()
},throwHandButton:function(){
var b=ig.game.getEntityByName("player"),c=ig.game.getEntityByName("widebg"),d=ig.game.getEntityByName("score");
b.throw=!0;
this.shoot&&(b.lastpos=b.pos.x+Math.abs(c.pos.x),this.shoot=!1,650>b.lastpos&&(d.setCoachText(3),d.redFlagStatus=!0))
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.player").requires("impact.entity","plugins.io.io-manager").defines(function(){
EntityPlayer=ig.Entity.extend({
size:{
x:10,y:10
},animSheet:new ig.AnimationSheet("media/graphics/gameui/atlete.png",80,80),zIndex:10,name:"player",gap:1,power:1,powerStatus:!0,timeBefore:0,timeNow:0,foot:"","throw":!1,lastpos:10,shoot:!0,playTimer:new ig.Timer,accelBase:50,dFootBase:0.7,frictionOnRun:7,frictionOnBreak:100,dFooTimer:!1,footTimerAccel:!1,iFoot:0,bgnum:2,activeBg:"widebg",statusBg:!0,
bgoffset:0,animstatus:!0,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.addAnim("run1",0.1,[1,2,3,4,5,6]);
this.addAnim("run2",0.13,[1,2,3,4,5,6]);
this.addAnim("run3",0.16,[1,2,3,4,5,6]);
this.addAnim("throwstraight",0.1,[7]);
this.addAnim("throwlow",0.1,[8]);
this.addAnim("throwmedium",0.1,[9]);
this.addAnim("throwhigh",0.1,[10]);
this.addAnim("throwvhigh",0.1,[11]);
this.bg=ig.game.spawnEntity(EntityBackground,0,0,{
name:"widebg",zIndex:11
});
this.bg2=ig.game.spawnEntity(EntityBackground,
1200,0,{
name:"widebg2",zIndex:12
});
this.bg3=ig.game.spawnEntity(EntityBackground,2600,0,{
name:"widebg3",zIndex:13
});
ig.game.spawnEntity(EntityBackgroundFloor,0,328,{
name:"floor",zIndex:310
});
ig.ua.mobile?(this.dFootBase=1.5,this.accelBase=100):(this.dFootBase=0.5,this.accelBase=50);
for(i=1;
5>=i;
i++)b=50+750*i,ig.game.spawnEntity(EntityFlagWhite,b,298,{
name:"flag"+i,zIndex:1305,relpos:{
x:b,y:298
}
});
ig.soundHandler.sfxPlayerLoop.play("step");
ig.soundHandler.muteSFXLoop(!0);
this.currentAnim=this.anims.idle;

this.fnSetDFoot()
},update:function(){
if(!(ig.game.animPlay||""!=ig.game.popupOpen)){
this.parent();
if(this.currentAnim==this.anims.run1){
if(ig.game.storage.get("confSFX"))try{
ig.soundHandler.unmuteSFXLoop(!0),ig.soundHandler.bgmPlayer.setVolume(0.4)
}catch(b){

}
}else ig.soundHandler.muteSFXLoop(!0);
this.bg2.pos.x=this.bg.size.x+this.bg.pos.x-25;
this.bg3.pos.x=this.bg2.size.x+this.bg2.pos.x-25;
if(!0==this.throw||this.redflag())ig.soundHandler.muteSFXLoop(!0),this.accel.x=0,this.friction.x=this.frictionOnBreak-
70,this.pos.x=this.bg.pos.x+this.lastpos,this.powerStatus=!1;
this.fnBreakAccel()
}
},redflag:function(){
if(1E3<=Math.abs(this.bg.pos.x)+this.pos.x){
var b=ig.game.getEntityByName("score");
b.redFlagStatus=!0;
b.setCoachText(2);
this.throw=!0;
this.lastpos=this.pos.x+Math.abs(this.bg.pos.x);
return!0
}
},draw:function(){
this.parent()
},fnSetDFoot:function(){
this.dFooTimer=new ig.Timer(1);
this.footTimerAccel=new ig.Timer(0.1);
this.dFooTimer.reset()
},fnBreakAccel:function(){
var b=ig.game.getEntityByName("widebg");

0<this.footTimerAccel.delta()&&(this.friction.x=this.frictionOnBreak,this.accel.x=0,b.friction.x=this.frictionOnBreak,b.accel.x=0,0<this.currentAnim.loopCount&&!1==this.throw&&0==b.vel.x&&(this.currentAnim=this.anims.idle,this.power=0))
},fnCountAccel:function(b){
var c=ig.game.getEntityByName("widebg");
if(b!==this.iFoot&&(this.iFoot=b,this.footTimerAccel.reset(),b=this.dFooTimer.tick(),b=Math.round(100*b)/100,0!==b)){
var d=0;
b<this.dFootBase&&(d=Math.round(this.dFootBase/b)*this.accelBase,this.accel.x=
0.5*d,this.friction.x=this.frictionOnRun,c.accel.x=-(0.5*d),c.friction.x=this.frictionOnRun,0<this.currentAnim.loopCount&this.animstatus&&(this.currentAnim=this.anims.run1))
}
}
})
});
ig.baked=!0;

ig.module("game.entities.button-help").requires("impact.entity").defines(function(){
EntityButtonHelp=ig.Entity.extend({
size:{
x:60,y:60
},zIndex:1001,type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/gameui/bthelp.png",60,60),small:!1,big:!1,ofset:0,name:"bthelp",init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle
},clicked:function(){
ig.game.animPlay||""!=ig.game.popupOpen||(ig.soundHandler.sfxPlayer.play("button"),this.small=!0)
},
bigAgain:function(){

},endUp:function(){

},released:function(){

},update:function(){
this.parent();
if(this.small&&0.8<this.scale.x){
var b=this.scale.x,b=b-0.03;
this.ofset+=1;
this.setScale(b,b);
0.9>=b&&(this.small=!1,this.big=!0)
}else if(this.big&&1.2>this.scale.x&&(b=this.scale.x,b+=0.03,this.ofset-=1,this.setScale(b,b),1<=b)){
this.big=this.small=!1;
if(ig.game.javGround)return;
var b=ig.game.getEntityByName("widebg"),c=ig.game.getEntityByName("javelin");
ig.game.jvnx=c.vel.x;
ig.game.jvny=c.vel.y;
ig.game.jangle=
c.currentAnim.angle;
ig.game.bgvelx=b.vel.x;
ig.soundHandler.muteSFXLoop(!0);
ig.game.popupOpen="popuphelp";
ig.game.spawnEntity(EntityHelpBg,0,0);
ig.game.spawnEntity(EntityTextHelp,0,0)
}this.pos={
x:this.relpos.x+ig.game.screen.x+this.ofset,y:this.relpos.y+ig.game.screen.y+this.ofset
}
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.button-restart").requires("impact.entity").defines(function(){
EntityButtonRestart=ig.Entity.extend({
size:{
x:60,y:60
},zIndex:1001,type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/gameui/btrestart.png",60,60),small:!1,big:!1,ofset:0,name:"btrestart",init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle
},clicked:function(){
ig.game.animPlay||""!=ig.game.popupOpen||(this.small=!0,ig.game.sortEntitiesDeferred())
},
bigAgain:function(){

},endUp:function(){

},released:function(){

},update:function(){
this.parent();
if(this.small&&0.8<this.scale.x){
var b=this.scale.x,b=b-0.03;
this.ofset+=1;
this.setScale(b,b);
0.9>=b&&(this.small=!1,this.big=!0,ig.soundHandler.sfxPlayer.play("button"))
}else if(this.big&&1.2>this.scale.x&&(b=this.scale.x,b+=0.03,this.ofset-=1,this.setScale(b,b),1<=b)){
this.big=this.small=!1;
if(ig.game.javGround)return;
this.restartGamePlay()
}this.pos={
x:this.relpos.x+ig.game.screen.x+this.ofset,y:this.relpos.y+
ig.game.screen.y+this.ofset
}
},restartGamePlay:function(){
var b=ig.game.getEntityByName("widebg"),c=ig.game.getEntityByName("player"),d=ig.game.getEntityByName("javelin"),e=ig.game.getEntityByName("score");
ig.game.getEntityByName("hand").shoot=!0;
b.pos.x=0;
b.pos.y=0;
b.vel.x=0;
e.power=0;
e.distance=0;
e.angle=0;
e.txtCoachLength=1;
e.redFlagStatus=!1;
e.popres=!1;
e.setCoachText(1);
e.skillx=ig.game.storage.get("superSkill");
c.power=1;
c.pos.x=10;
c.pos.y=250;
c.vel.x=0;
c.throw=!1;
c.lastpos=0;
c.powerStatus=!0;

c.accel.x=0;
c.friction.x=c.frictionOnBreak;
c.shoot=!0;
c.bgoffset=0;
c.currentAnim=c.anims.idle;
c.animstatus=!0;
d.stopX=!0;
d.accel.y=0;
d.currentAnim.angle=0;
d.pos.x=0;
d.pos.y=267;
d.moveX=!0;
d.limitMove.y=280;
d.popresult=!0;
d.javelinEnd=!1;
d.foulStatus=!0;
try{
ig.soundHandler.bgmPlayer.setVolume(1)
}catch(g){

}
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.button-continue").requires("impact.entity").defines(function(){
EntityButtonContinue=ig.Entity.extend({
size:{
x:60,y:60
},zIndex:6302,type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/gameui/pause-continue.png",60,60),small:!1,big:!1,ofset:0,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle
},clicked:function(){
this.small=!0
},bigAgain:function(){

},endUp:function(){

},released:function(){

},update:function(){
this.parent();

var b=ig.game.getEntityByName("pausebg");
if(this.small&&0.8<this.scale.x){
var c=this.scale.x,c=c-0.03;
this.ofset+=1;
this.setScale(c,c);
0.9>=c&&(this.small=!1,this.big=!0,ig.soundHandler.sfxPlayer.play("button"))
}else if(this.big&&1.2>this.scale.x&&(c=this.scale.x,c+=0.03,this.ofset-=1,this.setScale(c,c),1<=c)){
this.big=this.small=!1;
ig.game.popupOpen="";
var c=ig.game.getEntityByName("javelin"),d=ig.game.getEntityByName("widebg");
c.currentAnim.angle=ig.game.jangle;
c.accel.y=460;
c.vel.y=ig.game.jvny;

c.vel.x=ig.game.jvnx;
d.vel.x=ig.game.bgvelx;
ig.game.getEntityByName("popupoption").closeOption();
b.nKill=!0
}this.pos.x=ig.game.screen.x+580+this.ofset
},posChange:function(){
this.tween({
pos:{
x:580,y:10
}
},0.4,{
easing:ig.Tween.Easing.Quadratic.EaseOut
}).start()
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.button-setting").requires("impact.entity").defines(function(){
EntityButtonSetting=ig.Entity.extend({
size:{
x:60,y:60
},zIndex:6300,type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/gameui/pause-setting.png",60,60),small:!1,big:!1,ofset:0,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle
},clicked:function(){
this.small=!0
},bigAgain:function(){

},endUp:function(){

},released:function(){

},update:function(){
this.parent();

ig.game.getEntityByName("popuppause");
if(this.small&&0.8<this.scale.x){
var b=this.scale.x,b=b-0.03;
this.ofset+=1;
this.setScale(b,b);
0.9>=b&&(this.small=!1,this.big=!0,ig.soundHandler.sfxPlayer.play("button"))
}else this.big&&1.2>this.scale.x&&(b=this.scale.x,b+=0.03,this.ofset-=1,this.setScale(b,b),1<=b&&(this.big=this.small=!1,ig.game.getEntityByName("pausebg").textpause.text="",b=ig.game.getEntityByName("popupoption"),"function"==typeof b.posChange&&(b.name="pauseoption",b.posChange()),ig.game.sortEntitiesDeferred()));

this.pos.x=ig.game.screen.x+580+this.ofset
},posChange:function(){
this.tween({
pos:{
x:580,y:80
}
},0.4,{
easing:ig.Tween.Easing.Quadratic.EaseOut
}).start()
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.button-quit").requires("impact.entity").defines(function(){
EntityButtonQuit=ig.Entity.extend({
size:{
x:60,y:60
},zIndex:6200,type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/gameui/pause-exit.png",60,60),small:!1,big:!1,ofset:0,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle
},clicked:function(){
this.small=!0
},bigAgain:function(){

},endUp:function(){

},released:function(){

},update:function(){
this.parent();

ig.game.getEntityByName("popuppause");
if(this.small&&0.8<this.scale.x){
var b=this.scale.x,b=b-0.03;
this.ofset+=1;
this.setScale(b,b);
0.9>=b&&(this.small=!1,this.big=!0,ig.soundHandler.sfxPlayer.play("button"))
}else this.big&&1.2>this.scale.x&&(b=this.scale.x,b+=0.03,this.ofset-=1,this.setScale(b,b),1<=b&&(this.big=this.small=!1,ig.game.popupOpen="",ig.game.loadLevel(LevelGameplay)));
this.pos.x=ig.game.screen.x+580+this.ofset
},posChange:function(){
this.tween({
pos:{
x:580,y:150
}
},0.4,{
easing:ig.Tween.Easing.Quadratic.EaseOut
}).start()
},
draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.pause-bg").requires("impact.entity","game.entities.button-continue","game.entities.button-setting","game.entities.button-quit").defines(function(){
EntityPauseBg=ig.Entity.extend({
size:{
x:640,y:480
},type:ig.Entity.TYPE.B,bgimg:new ig.Image("media/graphics/help/bghelp.png",640,480),zIndex:6E3,small:!1,seq:0,name:"pausebg",relpos:{
x:0,y:0
},ofset:0,nKill:!1,init:function(b,c,d){
this.parent(b,c,d);
this.textpause=ig.game.spawnEntity(EntityText,320,210,{
name:"textpause",text:"PAUSE",
fontColor:"#FFD200",fontStyle:"adventuring",fontSize:30,textAlign:"center",zIndex:5950
});
ig.game.popupOpen="popuppause";
this.btcontinue=ig.game.spawnEntity(EntityButtonContinue,580,this.pos.y-65,{
name:"btContinue",relpos:{
x:580,y:10
}
});
this.btcontinue.posChange();
this.btsetting=ig.game.spawnEntity(EntityButtonSetting,580,this.pos.y-65,{
name:"btSetting",relpos:{
x:580,y:10
}
});
this.btsetting.posChange();
this.btquit=ig.game.spawnEntity(EntityButtonQuit,580,this.pos.y-65,{
name:"btQuit",relpos:{
x:580,y:10
}
});

this.btquit.posChange()
},clicked:function(){

},released:function(){

},draw:function(){
this.bgimg.draw(0,0);
this.textpause.draw();
this.btcontinue.draw();
this.btsetting.draw();
this.btquit.draw()
},update:function(){
this.parent();
this.nKill&&(ig.game.popupOpen="",this.textpause.kill(),this.btcontinue.kill(),this.btsetting.kill(),this.btquit.kill(),this.kill());
this.pos={
x:this.relpos.x+ig.game.screen.x+this.ofset,y:this.relpos.y+ig.game.screen.y+this.ofset
}
}
})
});
ig.baked=!0;

ig.module("game.entities.button-pause").requires("game.entities.pause-bg","impact.entity").defines(function(){
EntityButtonPause=ig.Entity.extend({
size:{
x:60,y:60
},zIndex:1001,type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/gameui/btpause.png",60,60),small:!1,big:!1,ofset:0,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle
},clicked:function(){
ig.game.animPlay||""!=ig.game.popupOpen||(this.small=!0,ig.game.sortEntitiesDeferred())
},
bigAgain:function(){

},endUp:function(){

},released:function(){

},update:function(){
this.parent();
if(this.small&&0.8<this.scale.x){
var b=this.scale.x,b=b-0.03;
this.ofset+=1;
this.setScale(b,b);
0.9>=b&&(this.small=!1,this.big=!0,ig.soundHandler.sfxPlayer.play("button"))
}else if(this.big&&1.2>this.scale.x&&(b=this.scale.x,b+=0.03,this.ofset-=1,this.setScale(b,b),1<=b)){
this.big=this.small=!1;
if(ig.game.javGround)return;
var b=ig.game.getEntityByName("widebg"),c=ig.game.getEntityByName("widebg2"),d=ig.game.getEntityByName("widebg3");

c.pos.x=b.size.x+b.pos.x-25;
d.pos.x=c.size.x+c.pos.x-25;
c=ig.game.getEntityByName("javelin");
ig.game.jvnx=c.vel.x;
ig.game.jvny=c.vel.y;
ig.game.jangle=c.currentAnim.angle;
ig.game.bgvelx=b.vel.x;
ig.soundHandler.muteSFXLoop(!0);
ig.game.spawnEntity(EntityPauseBg,0,0,{
relpos:{
x:0,y:0
}
})
}this.pos={
x:this.relpos.x+ig.game.screen.x+this.ofset,y:this.relpos.y+ig.game.screen.y+this.ofset
}
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.button-retry-foul").requires("impact.entity").defines(function(){
EntityButtonRetry=ig.Entity.extend({
size:{
x:60,y:60
},zIndex:6300,type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/gameui/btrestart.png",60,60),small:!1,big:!1,ofset:0,name:"btrestart",init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle
},clicked:function(){
this.small=!0
},bigAgain:function(){

},endUp:function(){

},released:function(){

},update:function(){
this.parent();

if(this.small&&0.8<this.scale.x){
var b=this.scale.x,b=b-0.03;
this.ofset+=1;
this.setScale(b,b);
0.9>=b&&(this.small=!1,this.big=!0)
}else this.big&&1.2>this.scale.x&&(b=this.scale.x,b+=0.03,this.ofset-=1,this.setScale(b,b),1<=b&&(this.big=this.small=!1,this.retry()));
this.pos={
x:this.relpos.x+ig.game.screen.x+this.ofset,y:this.relpos.y+ig.game.screen.y+this.ofset
};
ig.input.state("enter")&&this.retry()
},retry:function(){
ig.soundHandler.sfxPlayer.play("button");
var b=ig.game.getEntityByName("resultfoul"),
c=ig.game.getEntityByName("btrestart");
ig.game.javGround=!1;
b.nKill=!0;
c.restartGamePlay();
this.kill()
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.result-foul").requires("game.entities.button-retry-foul","impact.entity").defines(function(){
EntityResultFoul=ig.Entity.extend({
size:{
x:640,y:480
},type:ig.Entity.TYPE.B,bgimg:new ig.Image("media/graphics/help/bghelp.png",640,480),zIndex:5900,small:!1,seq:0,name:"resultfoul",relpos:{
x:0,y:0
},ofset:0,nKill:!1,failText:null,init:function(b,c,d){
this.parent(b,c,d);
this.score=ig.game.getEntityByName("score");
2==this.score.textIndex?this.failText=_STRINGS.Game.failThrow[1]:3==this.score.textIndex?
this.failText=_STRINGS.Game.failThrow[2]:10==this.score.textIndex&&(this.failText=_STRINGS.Game.failThrow[3]);
this.textFoul=ig.game.spawnEntity(EntityText,325,190,{
name:"textFoul",text:this.failText,fontColor:"#FFD200",fontStyle:"adventuring",fontSize:18,textAlign:"center",zIndex:6300
});
this.btretry=ig.game.spawnEntity(EntityButtonRetry,260,220,{
name:"btreply",zIndex:6300,relpos:{
x:290,y:220
}
});
ig.soundHandler.sfxPlayer.play("fail");
ig.game.javGround=!0
},clicked:function(){

},released:function(){

},
draw:function(){
this.bgimg.draw(0,0);
this.textFoul.draw();
this.btretry.draw()
},update:function(){
this.parent();
this.nKill&&(this.textFoul.kill(),this.kill());
this.pos={
x:this.relpos.x+ig.game.screen.x+this.ofset,y:this.relpos.y+ig.game.screen.y+this.ofset
}
}
})
});
ig.baked=!0;

ig.module("game.entities.javelin").requires("impact.entity","game.entities.result-foul").defines(function(){
EntityJavelin=ig.Entity.extend({
size:{
x:110,y:9
},animSheet:new ig.AnimationSheet("media/graphics/gameui/javelin.png",110,9),zIndex:201,name:"javelin",direction:"up",updown:!0,gravity:960,lastAngle:0,angleSpeed:5,limitMove:{
x:320,y:280
},maxVel:{
x:500,y:500
},stopX:!0,iNextSpawn:1299,eNextSpawn:"one",lastPlayerVel:0,bgvel:0,moveX:!0,moveVelY:0,moveVelX:0,deltaVelY:0,totalAngle:0,deltaAngle:0,popresult:!0,
vnx:0,vny:0,pauseAngle:0,javelinEnd:!1,foulStatus:!0,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle;
this.currentAnim.pivot.x=30;
this.bg=ig.game.getEntityByName("widebg");
this.player=ig.game.getEntityByName("player");
this.fnInitCamera()
},update:function(){
if(ig.game.animPlay||""!=ig.game.popupOpen)this.accel.y=0,this.vel.y=0,this.vel.x=0,this.bg.vel.x=0;
else if(this.parent(),this.fnSetCamera(this),-1.5>=this.currentAnim.angle?this.direction="down":
0<=this.currentAnim.angle&&(this.direction="up"),"up"==this.direction&&!0==this.updown?this.currentAnim.angle-=Math.PI/5*ig.system.tick:"down"==this.direction&&!0==this.updown&&(this.currentAnim.angle+=Math.PI/5*ig.system.tick),this.updown=10==this.player.pos.x&&!this.player.throw?!0:!1,this.player.throw)if(this.moveX&&this.initThrow(),this.pos.y>=this.limitMove.y){
this.accel.y=0;
this.vel.y=0;
this.vel.x=0;
this.bg.vel.x=0;
this.javelinEnd=!0;
var b=ig.game.getEntityByName("score");
650<=Math.abs(this.bg.pos.x)+
this.pos.x&&1E3>=Math.abs(this.bg.pos.x)+this.pos.x&&(b.redFlagStatus=!0,b.setCoachText(10),this.popresult=!1);
b.distance=this.pos.x+Math.abs(this.bg.pos.x);
this.popresult&&!b.redFlagStatus&&(ig.soundHandler.sfxPlayer.play("landing"),b.popres=!0,this.popresult=!1,ig.game.javGround=!0);
b.redFlagStatus&&this.foulStatus&&(ig.soundHandler.sfxPlayer.play("landing"),this.foulStatus=!1,ig.game.javGround=!0,setTimeout(function(){
ig.game.spawnEntity(EntityResultFoul,0,0,{
relpos:{
x:0,y:0
}
})
},1E3))
}else this.moveX||
(this.currentAnim.angle=this.totalAngle+(this.vel.y-this.moveVelY)/this.moveVelY*this.totalAngle);
else this.pos.y=267,this.pos.x=this.player.pos.x-10,this.lastPlayerVel=this.player.vel.x
},draw:function(){
this.parent();
this.fnDebugCamera()
},fnInitCamera:function(){
this.camera=new Camera(ig.system.width/4,ig.system.height/4,8);
this.camera.trap.size.x=ig.system.width/2;
this.camera.trap.size.y=ig.system.height/2;
this.camera.lookAhead.x=ig.ua.mobile?ig.system.width/8:0;
this.camera.max.x=5E4;
this.camera.max.y=
0;
this.camera.set(this)
},fnSetCamera:function(b){
this.camera&&this.camera.follow(b)
},fnDebugCamera:function(){
this.camera&&(this.camera.debug=!0,this.camera.draw())
},initThrow:function(){
var b=ig.game.getEntityByName("score"),c=210;
0==this.player.vel.x&&(c=100);
0>c?c=200:0<=c&&100>c&&(c=100);
this.totalAngle=this.currentAnim.angle;
b.angle=this.currentAnim.angle.toDeg();
b.power=c;
0<this.player.currentAnim.loopCount&&(this.player.animstatus=!1,0<Math.abs(this.totalAngle)&&0.28>=Math.abs(this.totalAngle)?
(this.player.currentAnim=this.player.anims.throwlow,this.limitMove.y+=15):0.28<Math.abs(this.totalAngle)&&0.56>=Math.abs(this.totalAngle)?(this.player.currentAnim=this.player.anims.throwstraight,this.limitMove.y+=10):0.56<Math.abs(this.totalAngle)&&0.84>=Math.abs(this.totalAngle)?(this.player.currentAnim=this.player.anims.throwmedium,this.limitMove.y+=3):this.player.currentAnim=0.84<Math.abs(this.totalAngle)&&1.12>=Math.abs(this.totalAngle)?this.player.anims.throwhigh:this.player.anims.throwvhigh);

b=3*Math.abs(c*Math.cos(this.totalAngle));
c=3*Math.abs(c*Math.sin(this.totalAngle));
this.accel.y=460;
this.vel.y=-c;
this.moveVelY=this.vel.y;
this.moveVelX=this.vel.x;
this.vel.x=b;
this.moveX=!1;
ig.soundHandler.sfxPlayer.play("argh");
ig.soundHandler.sfxPlayer.play("throw")
}
})
});
ig.baked=!0;

ig.module("game.entities.result-bg").requires("impact.entity").defines(function(){
EntityResultBg=ig.Entity.extend({
size:{
x:640,y:480
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/help/bghelp.png",640,480),zIndex:5900,small:!1,seq:0,name:"bgresult",relpos:{
x:0,y:0
},ofset:0,nKill:!1,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle
},clicked:function(){

},released:function(){

},update:function(){
this.parent();
ig.game.getEntityByName("popupresult").nKill&&
this.kill();
this.pos={
x:this.relpos.x+ig.game.screen.x+this.ofset,y:this.relpos.y+ig.game.screen.y+this.ofset
}
}
})
});
ig.baked=!0;

ig.module("game.entities.button-continue-result").requires("impact.entity","game.entities.pointer").defines(function(){
EntityResultCon=ig.Entity.extend({
size:{
x:60,y:60
},zIndex:6600,type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/gameui/pause-continue.png",60,60),small:!1,big:!1,ofset:0,name:"btContinue",init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle;
ig.game.sortEntitiesDeferred()
},ready:function(){
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0];

null==this.pointer&&ig.game.spawnEntity(EntityPointer,0,0)
},clicked:function(){
this.small=!0
},bigAgain:function(){

},endUp:function(){

},released:function(){

},update:function(){
this.parent();
var b=ig.game.getEntityByName("popupresult");
ig.game.getEntityByName("btrestart");
if(this.small&&0.8<this.scale.x){
var c=this.scale.x,c=c-0.09;
this.ofset+=1;
this.setScale(c,c);
0.9>=c&&(this.small=!1,this.big=!0,ig.soundHandler.sfxPlayer.play("button"))
}else this.big&&1.2>this.scale.x&&(c=this.scale.x,c+=0.09,this.ofset-=
1,this.setScale(c,c),1<=c&&(this.big=this.small=!1,this.retry()));
ig.input.state("enter")&&this.retry();
this.pos.x=ig.game.screen.x+b.relpos.x+b.size.x/2-30+this.ofset+this.ofset
},retry:function(){
var b=ig.game.getEntityByName("popupresult"),c=ig.game.getEntityByName("btrestart");
try{
ig.soundHandler.bgmPlayer.setVolume(1)
}catch(d){

}ig.game.javGround=!1;
ig.game.popupOpen="";
b.nKill=!0;
c.restartGamePlay();
this.kill()
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.button-topscore").requires("impact.entity").defines(function(){
EntityTopScore=ig.Entity.extend({
size:{
x:60,y:60
},zIndex:6600,type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/gameui/result-topscore.png",60,60),small:!1,big:!1,ofset:0,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle;
ig.game.sortEntitiesDeferred()
},clicked:function(){
this.small=!0
},bigAgain:function(){

},endUp:function(){

},released:function(){

},
update:function(){
this.parent();
var b=ig.game.getEntityByName("popupresult");
if(this.small&&0.8<this.scale.x){
var c=this.scale.x,c=c-0.09;
this.ofset+=1;
this.setScale(c,c);
0.9>=c&&(this.small=!1,this.big=!0,ig.soundHandler.sfxPlayer.play("button"))
}else this.big&&1.2>this.scale.x&&(c=this.scale.x,c+=0.09,this.ofset-=1,this.setScale(c,c),1<=c&&(this.big=this.small=!1,b.section="topscore"==b.section?"result":"topscore",b.txtStatus=!0));
this.pos.x=ig.game.screen.x+b.relpos.x+b.size.x/2-62+this.ofset+
this.ofset;
this.pos.y=ig.game.screen.y+b.relpos.y+b.size.y-50+this.ofset+this.ofset;
b.nKill&&this.kill()
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.result-star").requires("impact.entity").defines(function(){
EntityResultStar=ig.Entity.extend({
size:{
x:200,y:40
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/gameui/star.png",200,40),zIndex:6600,name:"resltStar",relpos:{
x:0,y:0
},ofset:0,nKill:!1,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("star0",0.5,[0]);
this.addAnim("star1",0.5,[1]);
this.addAnim("star2",0.5,[2]);
this.addAnim("star3",0.5,[3]);
this.addAnim("star4",0.5,[4]);
this.addAnim("star5",
0.5,[5]);
this.addAnim("star6",0.5,[6]);
this.currentAnim=this.anims.star0
},clicked:function(){

},released:function(){

},update:function(){
this.parent();
var b=ig.game.getEntityByName("popupresult");
b.nKill&&this.kill();
this.pos.x=ig.game.screen.x+b.relpos.x+110+this.ofset
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.text").requires("impact.entity").defines(function(){
EntityText=ig.Entity.extend({
text:"",textTmp:0,size:{
x:32,y:32
},_wmDrawBox:!0,_wmBoxColor:"rgba(255, 255, 255, 0.5)",zIndex:2E3,newText:[],idxText:0,textStatus:!0,init:function(b,c,d){
this.parent(b,c,d);
this.textTmp=this.text;
this.timer=new ig.Timer;
"undefined"==typeof wm&&d&&(this.name=d.name,this.useLanguageFile=d.useLanguageFile,this.languageFileSectionName=d.languageFileSectionName,this.text=eval(this.useLanguageFile)?
ig.game.language.selected[this.languageFileSectionName][d.text]:d.text,this.fontSize=d.fontSize,this.fontSize||(this.fontSize="24"),this.fontStyle=d.fontStyle,this.fontStyle||(this.fontStyle="Arial"),this.fontWeight=d.fontWeight,this.fontWeight||(this.fontWeight="bold"),this.fontColor=d.fontColor,this.fontColor||(this.fontColor="#fff"),this.textAlign=d.textAlign,this.textAlign||(this.textAlign="left"),this.backgroundBorderColor=d.backgroundBorderColor,this.backgroundColor=d.backgroundColor,this.backgroundHeight=
d.backgroundHeight)
},update:function(){
this.parent();
if(this.textStatus){
this.newText=[];
for(i=this.idxText=0;
i<=this.text.length-1;
i++)"undefined"==typeof this.newText[this.idxText]&&(this.newText[this.idxText]=""),this.newText[this.idxText]+=this.text.substr(i,1),"<br>"==this.text.substr(i-4,4)&&(this.idxText+=1);
this.textStatus=!1
}this.textTmp!=this.text&&(this.textStatus=!0,this.textTmp=this.text)
},draw:function(){
this.parent();
if("undefined"==typeof wm)for(i=0;
i<=this.idxText;
i++){
var b=this.newText[i];

"undefined"!=typeof b&&(this.timer.tick(),b=b.replace("<br>",""),ig.system.context.fillStyle="#6D5700",ig.system.context.textAlign=this.textAlign,ig.system.context.font=this.fontWeight+" "+this.fontSize+"px "+this.fontStyle,ig.system.context.fillText(b,this.pos.x+1,this.pos.y+1+22*i),ig.system.context.fillText(b,this.pos.x-1,this.pos.y+1+22*i),ig.system.context.fillText(b,this.pos.x+1,this.pos.y-1+22*i),ig.system.context.fillText(b,this.pos.x-1,this.pos.y-1+22*i),ig.system.context.fillStyle=this.fontColor,
ig.system.context.textAlign=this.textAlign,ig.system.context.font=this.fontWeight+" "+this.fontSize+"px "+this.fontStyle,ig.system.context.fillText(b,this.pos.x,this.pos.y+22*i),this.timer.tick())
}
}
})
});
ig.baked=!0;

ig.module("game.entities.popup-result").requires("impact.entity","game.entities.result-bg","game.entities.button-continue-result","game.entities.button-topscore","game.entities.result-star","game.entities.text").defines(function(){
EntityPopupResult=ig.Entity.extend({
zIndex:6E3,size:{
x:425,y:407
},animSheet:new ig.AnimationSheet("media/graphics/gameui/bgresult.png",425,407),buttonControl:[],type:ig.Entity.TYPE.B,nKill:!1,txtStatus:!0,name:"popupresult",relpos:{
x:108,y:37
},section:"",top1:[],top2:[],
top3:[],init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle;
this.bg=ig.game.spawnEntity(EntityResultBg,0,0,{
name:"bgResult"
});
this.con=ig.game.spawnEntity(EntityResultCon,this.pos.x+this.size.x/2-30,this.pos.y+this.size.y-80,{
name:"btResultCon"
});
this.star=ig.game.spawnEntity(EntityResultStar,this.pos.x+110,this.pos.y+275,{
name:"resltStar"
});
this.setupText();
try{
ig.soundHandler.bgmPlayer.setVolume(0.2)
}catch(e){

}ig.game.storage.get("confSFX")&&ig.soundHandler.sfxPlayer.play("popupresult");

setTimeout(function(){
try{
ig.soundHandler.bgmPlayer.setVolume(1)
}catch(b){

}
},2E3);
this.star=ig.game.getEntityByName("resltStar");
ig.game.popupOpen="popupresult";
this.section="result";
ig.game.javGround=!0;
b=_STRINGS.Game.Players;
for(i=0;
i<=b.length-1;
i++)this.top1[i]={
distance:b[i].distance,name:b[i].name,id:b[i].id
},this.top2[i]={
distance:b[i].distance,name:b[i].name,id:b[i].id
},this.top3[i]={
distance:b[i].distance,name:b[i].name,id:b[i].id
};
this.textResult=this.textResultTitle="";
this.throwResult();

this.textScoreDistance=this.textScoreName=this.textScoreTitle="";
this.calcTopScore();
this.posChange()
},setupText:function(){
this.resTitle=ig.game.spawnEntity(EntityText,this.relpos.x+this.size.x/2+2,this.pos.y+50+2,{
name:"title",text:"",fontColor:"#FFB200",fontStyle:"adventuring",fontSize:20,textAlign:"center",zIndex:6001
});
this.resText=ig.game.spawnEntity(EntityText,this.relpos.x+this.size.x/2+2,this.pos.y+100,{
name:"resulttext",text:"",fontColor:"#FFB200",fontStyle:"adventuring",fontSize:15,textAlign:"center",
zIndex:6001
});
this.topName=ig.game.spawnEntity(EntityText,this.relpos.x+70,this.pos.y+60,{
name:"name",text:"",fontColor:"#FFB200",fontStyle:"adventuring",fontSize:14,textAlign:"left",zIndex:6001
});
this.topDistance=ig.game.spawnEntity(EntityText,this.relpos.x+340,this.pos.y+60,{
name:"distance",text:"",fontColor:"#FFB200",fontStyle:"adventuring",fontSize:14,textAlign:"right",zIndex:6001
})
},update:function(){
this.parent();
this.pos.x=this.relpos.x+ig.game.screen.x;
this.resTitle.pos.x=this.relpos.x+this.size.x/
2+2;
this.resTitle.pos.y=this.pos.y+50+2;
this.resText.pos.x=this.relpos.x+this.size.x/2+2;
this.resText.pos.y=this.pos.y+100;
this.con.pos.x=this.pos.x+this.size.x/2-30;
this.con.pos.y=this.pos.y+this.size.y-80;
this.star.pos.x=this.pos.x+110;
this.star.pos.y=this.pos.y+275;
this.nKill&&(this.bg.kill(),this.con.kill(),this.star.kill(),this.resTitle.kill(),this.resText.kill(),this.topName.kill(),this.topDistance.kill(),this.kill());
this.txtStatus&&("result"==this.section?(this.topName.text="",this.topDistance.text=
"",this.resTitle.text=this.textResultTitle,this.resText.text=this.textResult):"topscore"==this.section&&(this.star.currentAnim=this.star.anims.star6,this.resTitle.text=this.textScoreTitle,this.resText.text="",this.topName.text=this.textScoreName,this.topDistance.text=this.textScoreDistance),this.txtStatus=!1);
"topscore"!=this.section&&this.setStar()
},throwResult:function(){
var b=ig.game.getEntityByName("score"),c=ig.game.storage.get("throwDistanceToday"),d=ig.game.storage.get("throwDistanceAlltime"),
e=c-b.meter;
0==e?e="NEW RECORD FOR TODAY BEST "+c+"M":(e=e.toFixed(2),e=e+"M TO TODAY'S BEST "+c+"M");
c=d-b.meter;
if(0==c)var g="NEW RECORD FOR ALLTIME BEST "+d+"M";
else c=c.toFixed(2),g=c+"M TO ALLTIME BEST "+d+"M";
c=this.top1;
c[15]={
distance:b.meter,name:"ME (player)",id:0
};
var m=this.top2;
m[15]={
distance:d,name:"ME (player)",id:0
};
c.sort(function(b,c){
return parseFloat(c.distance)-parseFloat(b.distance)
});
m.sort(function(b,c){
return parseFloat(c.distance)-parseFloat(b.distance)
});
this.textResultTitle=
d="RESULT "+b.meter+" M ";
this.textResult+="# "+e+" <br> <br> ";
this.textResult+="# "+g+" <br> <br> ";
0==c[0].id?d="CONGRATULATIONS, YOU ARE 1'ST IN <br>   TOP 15 PLAYERS":0==m[0].id?(e=1*m[0].distance-1*b.meter,d=e.toFixed(2),d+="M TO BREAK YOUR OWN RECORD <br>    IN TOP 15 PLAYERS"):(e=1*c[0].distance-1*b.meter,d=e.toFixed(2),d+="M TO 1'ST IN TOP PLAYERS");
this.textResult+="# "+d+" <br> <br> ";
if(0==c[15].id)d="KEEP TRYING TO GET IN TOP 15 PLAYERS";
else{
d="";
for(i=e=0;
14>=i;
i++)0==c[i].id&&(d=c[i+
1].name,e=1*b.meter-1*c[i+1].distance,e=e.toFixed(2));
d="BEAT "+d+" BY "+e+"M!!"
}this.textResult+="# "+d+" <br> <br> "
},calcTopScore:function(){
this.textScoreTitle="Top 15 Players";
var b=ig.game.storage.get("throwDistanceAlltime"),c=this.top3;
c[15]={
distance:b,name:"ME (player)",id:0
};
c.sort(function(b,c){
return parseFloat(c.distance)-parseFloat(b.distance)
});
for(i=1;
15>=i;
i++)this.textScoreName+=i+". "+c[i-1].name+" <br> ",this.textScoreDistance+=c[i-1].distance+" M <br> "
},setStar:function(){
var b=
ig.game.getEntityByName("score");
0<b.meter&&20>=b.meter?this.star.currentAnim=this.star.anims.star0:20<b.meter&&50>=b.meter?this.star.currentAnim=this.star.anims.star1:50<b.meter&&70>=b.meter?this.star.currentAnim=this.star.anims.star2:70<b.meter&&90>=b.meter?this.star.currentAnim=this.star.anims.star3:90<b.meter&&100>=b.meter?this.star.currentAnim=this.star.anims.star4:100<b.meter&&(this.star.currentAnim=this.star.anims.star5)
},endTween:function(){
ig.game.animPlay=!1
},closeOption:function(){

},callOption:function(){

},
posChange:function(){
this.tween({
pos:{
x:this.relpos.x+ig.game.screen.x,y:37
}
},0.4,{
easing:ig.Tween.Easing.Quadratic.EaseOut
}).start()
}
})
});
ig.baked=!0;

ig.module("game.entities.text-score").requires("impact.entity","game.entities.popup-result","plugins.impact-storage","impact.font","game.entities.text").defines(function(){
EntityScore=ig.Entity.extend({
size:{
x:10,y:10
},zIndex:1E3,name:"score",distance:0,angle:0,power:0,txtCoachLength:1,coachtext:"",newtextcoach:"",redFlagStatus:!1,popres:!1,meter:0,textIndex:0,lineStatus:!0,init:function(b,c,d){
this.parent(b,c,d);
this.aText=_STRINGS.Game.Coach;
this.setCoachText(1);
this.timer=new ig.Timer;
this.skillx=
ig.game.storage.get("superSkill");
0==this.skillx&&(ig.game.getEntityByName("bthelp").small=!0);
this.setupText()
},setupText:function(){
this.printTextScore=ig.game.spawnEntity(EntityText,320,20,{
name:"txtscore",text:"",fontColor:"#FFD200",fontStyle:"adventuring",fontSize:16,textAlign:"center"
});
this.printTextSkill=ig.game.spawnEntity(EntityText,10,20,{
name:"txtskill",text:"",fontColor:"#FFD200",fontStyle:"adventuring",fontSize:16,textAlign:"left"
});
this.printTextCoach=ig.game.spawnEntity(EntityText,
230,375,{
name:"txtcoach",text:"",fontColor:"#FFD200",fontStyle:"adventuring",fontSize:16,textAlign:"left"
})
},update:function(){
this.parent();
var b=45-Math.abs(45-Math.abs(this.angle)),c=0,c=0;
this.meter=(this.distance-1E3)/15;
0>=this.meter&&(this.meter=0);
0<this.distance&&!this.redFlagStatus&&(c=b*this.power/112.5,c=Math.ceil((c+this.meter)/2),1*this.skillx<1*c&&(100<c&&(c=100),ig.game.storage.set("superSkill",c),this.skillx=c));
this.meter=this.meter.toFixed(2);
this.redFlagStatus||(0<this.meter&&
20>=this.meter?this.setCoachText(4):20<this.meter&&50>=this.meter?this.setCoachText(5):50<this.meter&&70>=this.meter?this.setCoachText(6):70<this.meter&&90>=this.meter?this.setCoachText(7):90<this.meter&&100>=this.meter?this.setCoachText(8):100<this.meter&&this.setCoachText(9));
this.lineStatus&&this.sCoach()
},draw:function(){
this.parent()
},sCoach:function(){
this.txtCoachLength<this.coachtext.length&&(this.timer.tick(),this.txtCoachLength++,this.newtextcoach=this.coachtext.substr(0,this.txtCoachLength),
this.timer.tick(),this.txtCoachLength==this.coachtext.length&&(this.lineStatus=!1));
3==this.txtCoachLength&&(this.printTextScore.text=this.meter.trim()+"M<br> THROW!",this.printTextSkill.text="SUPER SKILL : "+this.skillx,this.printTextCoach.text=this.coachtext);
if(this.txtCoachLength==this.coachtext.length-2&&this.popres){
var b=ig.game.storage.get("throwDistanceToday"),c=ig.game.storage.get("throwDistanceAlltime"),d=this.meter;
1*b<1*d&&ig.game.storage.set("throwDistanceToday",this.meter);
1*c<1*d&&
ig.game.storage.set("throwDistanceAlltime",this.meter);
setTimeout(function(){
ig.game.spawnEntity(EntityPopupResult,108,-480,{
relpos:{
x:108,y:-480
}
})
},1500);
this.popres=!1
}
},setCoachText:function(b){
if(1==this.txtCoachLength||this.txtCoachLength>this.aText[b].length)this.txtCoachLength=1,this.coachtext=this.aText[b],this.textIndex=b,this.lineStatus=!0
}
})
});
ig.baked=!0;

ig.module("game.entities.flag-red").requires("impact.entity").defines(function(){
EntityFlagRed=ig.Entity.extend({
size:{
x:30,y:30
},animSheet:new ig.AnimationSheet("media/graphics/gameui/redflag.png",30,30),zIndex:13,name:"flagRed",init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle
},update:function(){
this.parent();
this.pos={
x:this.relpos.x+ig.game.screen.x,y:this.relpos.y+ig.game.screen.y
};
var b=ig.game.getEntityByName("widebg");
this.pos.x=b.pos.x+1E3
}
})
});

ig.baked=!0;

ig.module("game.entities.flag-white").requires("impact.entity").defines(function(){
EntityFlagWhite=ig.Entity.extend({
size:{
x:30,y:30
},animSheet:new ig.AnimationSheet("media/graphics/gameui/whiteflag.png",30,30),zIndex:13,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle
},update:function(){
this.parent();
this.pos={
x:this.relpos.x+ig.game.screen.x,y:this.relpos.y+ig.game.screen.y
};
var b=ig.game.getEntityByName("widebg");
this.pos.x=b.pos.x+this.relpos.x+
1E3
}
})
});
ig.baked=!0;

ig.module("game.entities.flag-green").requires("impact.entity").defines(function(){
EntityFlagGreen=ig.Entity.extend({
size:{
x:30,y:30
},animSheet:new ig.AnimationSheet("media/graphics/gameui/greenflag.png",30,30),zIndex:13,name:"flagGreen",init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle
},update:function(){
this.parent();
this.pos={
x:this.relpos.x+ig.game.screen.x,y:this.relpos.y+ig.game.screen.y
};
var b=ig.game.getEntityByName("widebg");
this.pos.x=b.pos.x+
650
}
})
});
ig.baked=!0;
ig.module("game.entities.coach-single").requires("impact.entity").defines(function(){
EntityCoachSingle=ig.Entity.extend({
size:{
x:300,y:150
},animSheet:new ig.AnimationSheet("media/graphics/gameui/coachsingle.png",300,150),zIndex:13,name:"coachSingle",init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle
},update:function(){
this.parent();
this.pos={
x:this.relpos.x+ig.game.screen.x,y:this.relpos.y+ig.game.screen.y
}
},draw:function(){
this.parent()
}
})
});

ig.baked=!0;

ig.module("game.entities.hand-click").requires("impact.entity").defines(function(){
EntityHandClick=ig.Entity.extend({
size:{
x:160,y:160
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/help/animhand.png",160,160),zIndex:6300,name:"handClick",nKill:!1,relpos:{
x:465,y:335
},ofset:0,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.1,[0,1,2,3,4,3,2,1,0]);
this.currentAnim=this.anims.idle
},clicked:function(){

},released:function(){

},update:function(){
this.parent();
this.pos=
{
x:this.relpos.x+ig.game.screen.x+this.ofset,y:this.relpos.y+ig.game.screen.y+this.ofset
};
this.nKill&&this.kill()
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.hand-click-left").requires("impact.entity").defines(function(){
EntityHandClickLeft=ig.Entity.extend({
size:{
x:66,y:95
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/help/rightHand.png",64,80),zIndex:6100,name:"handClickLeft",nKill:!1,relpos:{
x:50,y:370
},ofset:0,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.4,[0,1]);
this.currentAnim=this.anims.idle
},clicked:function(){

},released:function(){

},update:function(){
this.parent();
this.pos={
x:this.relpos.x+
ig.game.screen.x+this.ofset,y:this.relpos.y+ig.game.screen.y+this.ofset
};
this.nKill&&this.kill()
}
})
});
ig.baked=!0;

ig.module("game.entities.help-bg").requires("impact.entity").defines(function(){
EntityHelpBg=ig.Entity.extend({
size:{
x:640,y:480
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/help/bghelp.png",640,480),zIndex:6E3,small:!1,seq:0,name:"bghelp",relpos:{
x:0,y:0
},ofset:0,nKill:!1,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle;
this.autonext()
},autonext:function(){
setTimeout(function(){
var b=ig.game.getEntityByName("bghelp");
try{
0==
b.seq&&b.clicked()
}catch(c){

}
},5E3);
setTimeout(function(){
var b=ig.game.getEntityByName("bghelp");
try{
1==b.seq&&b.clicked()
}catch(c){

}
},1E4);
setTimeout(function(){
var b=ig.game.getEntityByName("bghelp");
try{
2==b.seq&&b.clicked()
}catch(c){

}
},15E3);
setTimeout(function(){
var b=ig.game.getEntityByName("bghelp");
try{
3==b.seq&&b.clicked()
}catch(c){

}
},2E4)
},clicked:function(){
this.small=!0;
if(3==this.seq){
ig.game.popupOpen="";
ig.game.getEntityByName("texthelp").nKill=!0;
ig.game.getEntityByName("playerdemo").nKill=
!0;
ig.game.getEntityByName("arrowDown1").nKill=!0;
ig.game.getEntityByName("arrowDown2").nKill=!0;
var b=ig.game.getEntityByName("javelin"),c=ig.game.getEntityByName("widebg");
b.currentAnim.angle=ig.game.jangle;
b.vel.y=ig.game.jvny;
b.vel.x=ig.game.jvnx;
c.vel.x=ig.game.bgvelx;
this.kill()
}
},released:function(){

},update:function(){
this.parent();
this.pos={
x:this.relpos.x+ig.game.screen.x+this.ofset,y:this.relpos.y+ig.game.screen.y+this.ofset
};
if(this.small){
this.seq+=1;
var b=ig.game.getEntityByName("texthelp");

b.txtCoachLength=1;
1==this.seq?(b.setCoachText(this.seq),ig.ua.mobile?ig.game.spawnEntity(EntityHandClick,465,335):(this.arrow=ig.game.spawnEntity(EntityArrowKey,475,350,{
zIndex:6300,relpos:{
x:475,y:350
},hidepos:{
x:455,y:500
}
}),this.arrow.currentAnim=this.arrow.anims.twokey)):2==this.seq?(b.setCoachText(this.seq),ig.ua.mobile?(ig.game.spawnEntity(EntityHandClickLeft,50,370),ig.game.getEntityByName("handClick").nKill=!0):(this.arrow.nKill=!0,this.space=ig.game.spawnEntity(EntitySpaceKey,5,350,{
zIndex:6300,
relpos:{
x:5,y:350
},hidepos:{
x:5,y:500
}
}),this.space.currentAnim=this.space.anims.twokey)):3==this.seq&&(b.setCoachText(this.seq),ig.game.spawnEntity(EntityPlayerDemo,0,183,{
relpos:{
x:0,y:183
}
}),ig.game.spawnEntity(EntityArrowDown,180,200,{
name:"arrowDown1",relpos:{
x:180,y:200
}
}),ig.game.spawnEntity(EntityArrowDown,390,200,{
name:"arrowDown2",relpos:{
x:390,y:200
}
}),ig.ua.mobile?ig.game.getEntityByName("handClickLeft").nKill=!0:this.space.nKill=!0);
this.small=!1
}this.nKill&&this.kill()
}
})
});

ig.baked=!0;

ig.module("game.entities.text-help").requires("impact.entity","game.entities.text","impact.font").defines(function(){
EntityTextHelp=ig.Entity.extend({
size:{
x:10,y:10
},zIndex:6200,name:"texthelp",distance:0,angle:0,power:0,txtCoachLength:1,coachtext:"",newtextcoach:"",redFlagStatus:!1,nKill:!1,idxText:0,footr:new ig.Image("media/graphics/gameui/foot_right.png"),footl:new ig.Image("media/graphics/gameui/foot_left.png"),hand:new ig.Image("media/graphics/gameui/hand.png"),init:function(b,c,d){
this.parent(b,
c,d);
this.txthelp=ig.game.spawnEntity(EntityText,0,0,{
name:"txthelp",text:"",fontColor:"#FFD200",fontStyle:"adventuring",fontSize:16,textAlign:"center",zIndex:6201,relpos:{
x:0,y:0
}
});
ig.ua.mobile?(this.aText=_STRINGS.Game.HelpMobile,this.aTextPos={
"0":{
x:320,y:200
},1:{
x:450,y:300
},2:{
x:110,y:290
},3:{
x:320,y:150
}
}):(this.aText=_STRINGS.Game.HelpDesktop,this.aTextPos={
"0":{
x:320,y:200
},1:{
x:520,y:300
},2:{
x:110,y:320
},3:{
x:320,y:150
}
});
this.setCoachText(0);
this.timer=new ig.Timer
},update:function(){
this.parent();

if(this.nKill){
ig.game.popupOpen="";
var b=ig.game.getEntityByName("javelin");
b.currentAnim.angle=ig.game.jangle;
b.accel.y=460;
b.vel.y=ig.game.jvny;
b.vel.x=ig.game.jvnx;
this.txthelp.kill();
this.kill()
}
},draw:function(){
this.parent();
this.sCoach();
1==this.idxText&&ig.ua.mobile&&(this.footr.draw(540,330),this.footl.draw(470,390));
2==this.idxText&&ig.ua.mobile&&this.hand.draw(20,330)
},sCoach:function(){
this.txtCoachLength<this.coachtext.length&&(this.timer.tick(),this.txtCoachLength++,this.newtextcoach=
this.coachtext.substr(0,this.txtCoachLength),this.timer.tick());
3==this.txtCoachLength&&(this.txthelp.pos.x=this.aTextPos[this.idxText].x,this.txthelp.pos.y=this.aTextPos[this.idxText].y,this.txthelp.text=this.coachtext)
},setCoachText:function(b){
this.idxText=b;
if(1==this.txtCoachLength||this.txtCoachLength>this.aText[b].length)this.txtCoachLength=1,this.coachtext=this.aText[b]
}
})
});
ig.baked=!0;

ig.module("game.entities.player-help").requires("impact.entity").defines(function(){
EntityPlayerDemo=ig.Entity.extend({
size:{
x:640,y:160
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/help/playerdemo.png",640,140),zIndex:6200,name:"playerdemo",nKill:!1,ofset:0,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle
},clicked:function(){
var b=ig.game.getEntityByName("bghelp");
3==b.seq&&(ig.game.popupOpen="",ig.game.getEntityByName("texthelp").nKill=
!0,b.nKill=!0,ig.game.getEntityByName("arrowDown1").nKill=!0,ig.game.getEntityByName("arrowDown2").nKill=!0,this.kill())
},released:function(){

},update:function(){
this.parent();
this.pos={
x:this.relpos.x+ig.game.screen.x+this.ofset,y:this.relpos.y+ig.game.screen.y+this.ofset
};
this.nKill&&this.kill()
}
})
});
ig.baked=!0;

ig.module("game.entities.arrow-down").requires("impact.entity").defines(function(){
EntityArrowDown=ig.Entity.extend({
size:{
x:50,y:160
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/help/arrow.png",50,90),zIndex:6200,nKill:!1,ofset:0,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.4,[0,1]);
this.currentAnim=this.anims.idle
},clicked:function(){
var b=ig.game.getEntityByName("bghelp");
3==b.seq&&(ig.game.popupOpen="",b.nKill=!0,ig.game.getEntityByName("texthelp").nKill=
!0,ig.game.getEntityByName("playerdemo").nKill=!0,ig.game.getEntityByName("arrowDown1").nKill=!0,ig.game.getEntityByName("arrowDown2").nKill=!0)
},released:function(){

},update:function(){
this.parent();
this.pos={
x:this.relpos.x+ig.game.screen.x+this.ofset,y:this.relpos.y+ig.game.screen.y+this.ofset
};
this.nKill&&this.kill()
}
})
});
ig.baked=!0;

ig.module("game.entities.arrow-key").requires("impact.entity").defines(function(){
EntityArrowKey=ig.Entity.extend({
size:{
x:180,y:128
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/gameui/arrowkey.png",180,128),nKill:!1,ofset:0,hide:!0,posStat:!1,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.addAnim("keyleft",1,[1,1]);
this.addAnim("keyright",1,[2,2]);
this.addAnim("twokey",0.3,[1,2]);
this.currentAnim=this.anims.idle;
this.setScale(0.8,0.8)
},clicked:function(){

},
released:function(){

},update:function(){
this.parent();
ig.input.state("moveleft")&&(this.currentAnim=this.anims.keyleft,this.small=!0,this.count=10);
ig.input.state("moveright")&&(this.currentAnim=this.anims.keyright,this.small=!0,this.count=10);
this.small&&(this.count-=1,1>=this.count&&(this.small=!1,this.currentAnim=this.anims.idle));
var b=ig.game.getEntityByName("javelin"),c=ig.game.getEntityByName("widebg");
1200<Math.abs(c.pos.x)+b.pos.x&&this.hide&&(this.hide=!1,this.posStat=!0,this.posChange());

if(ig.ua.mobile)this.pos={
x:this.hidepos.x+ig.game.screen.x+this.ofset,y:this.hidepos.y+ig.game.screen.y+this.ofset
};
else{
if(this.posStat)return;
this.pos={
x:this.relpos.x+ig.game.screen.x+this.ofset,y:this.relpos.y+ig.game.screen.y+this.ofset
}
}this.nKill&&this.kill()
},posChange:function(){
this.tween({
pos:{
x:this.relpos.x+ig.game.screen.x+1500,y:this.relpos.y+ig.game.screen.y
}
},0.4,{
easing:ig.Tween.Easing.Quadratic.EaseOut
}).start()
}
})
});
ig.baked=!0;

ig.module("game.entities.space-key").requires("impact.entity").defines(function(){
EntitySpaceKey=ig.Entity.extend({
size:{
x:190,y:44
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/gameui/space.png",150,44),nKill:!1,ofset:0,small:!1,big:!1,name:"spacekey",count:0,hide:!0,posStat:!1,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.addAnim("press",1,[1]);
this.addAnim("twokey",0.3,[0,1]);
this.currentAnim=this.anims.idle
},clicked:function(){

},released:function(){

},
update:function(){
this.parent();
ig.input.state("shoot")&&(this.currentAnim=this.anims.press,this.small=!0,this.count=10);
this.small&&(this.count-=1,1>=this.count&&(this.small=!1,this.currentAnim=this.anims.idle));
var b=ig.game.getEntityByName("javelin"),c=ig.game.getEntityByName("widebg");
1200<Math.abs(c.pos.x)+b.pos.x&&this.hide&&(this.hide=!1,this.posStat=!0,this.posChange());
if(ig.ua.mobile)this.pos={
x:this.hidepos.x+ig.game.screen.x+this.ofset,y:this.hidepos.y+ig.game.screen.y+this.ofset
};
else{
if(this.posStat)return;

this.pos={
x:this.relpos.x+ig.game.screen.x+this.ofset,y:this.relpos.y+ig.game.screen.y+this.ofset
}
}this.nKill&&this.kill()
},posChange:function(){
this.tween({
pos:{
x:-200,y:this.relpos.y+ig.game.screen.y
}
},0.4,{
easing:ig.Tween.Easing.Quadratic.EaseOut
}).start()
}
})
});
ig.baked=!0;

ig.module("game.levels.startplay").requires("impact.image","game.entities.pointer","game.entities.background","game.entities.background-floor","game.entities.background-sky","game.entities.button-foot-right","game.entities.button-foot-left","game.entities.button-hand","game.entities.player","game.entities.button-help","game.entities.button-restart","game.entities.button-pause","game.entities.javelin","game.entities.text-score","game.entities.flag-red","game.entities.flag-white","game.entities.flag-green",
"game.entities.coach-single","game.entities.popup-option","game.entities.hand-click","game.entities.hand-click-left","game.entities.help-bg","game.entities.text-help","game.entities.player-help","game.entities.arrow-down","game.entities.arrow-key","game.entities.space-key").defines(function(){
LevelsStartPlay={
entities:[{
type:"EntityPointer",x:0,y:0,settings:{
zIndex:8E3,relpos:{
x:0,y:0
}
}
},{
type:"EntityFlagRed",x:1E3,y:298,settings:{
zIndex:1305,relpos:{
x:1E3,y:298
}
}
},{
type:"EntityFlagGreen",x:650,y:298,
settings:{
zIndex:1305,relpos:{
x:700,y:298
}
}
},{
type:"EntityButtonFootRight",x:540,y:330,settings:{
zIndex:500,relpos:{
x:540,y:330
},hidepos:{
x:540,y:500
}
}
},{
type:"EntityButtonFootLeft",x:470,y:390,settings:{
zIndex:505,relpos:{
x:470,y:390
},hidepos:{
x:470,y:500
}
}
},{
type:"EntityButtonHand",x:20,y:330,settings:{
zIndex:555,relpos:{
x:20,y:330
},hidepos:{
x:20,y:500
}
}
},{
type:"EntityPlayer",x:10,y:250,settings:{
zIndex:200
}
},{
type:"EntityJavelin",x:0,y:267,settings:{
zIndex:201,name:"javelin"
}
},{
type:"EntityButtonHelp",
x:450,y:10,settings:{
zIndex:1500,relpos:{
x:450,y:10
}
}
},{
type:"EntityButtonRestart",x:515,y:10,settings:{
zIndex:1500,relpos:{
x:515,y:10
}
}
},{
type:"EntityButtonPause",x:580,y:10,settings:{
zIndex:1500,relpos:{
x:580,y:10
}
}
},{
type:"EntityScore",x:20,y:20,settings:{
zIndex:2E3
}
},{
type:"EntityCoachSingle",x:150,y:340,settings:{
zIndex:1990,relpos:{
x:150,y:340
}
}
},{
type:"EntityPopupOption",x:195,y:480,settings:{
zIndex:6400,relpos:{
x:195,y:480
}
}
},{
type:"EntityArrowKey",x:475,y:350,settings:{
zIndex:500,relpos:{
x:475,
y:350
},hidepos:{
x:455,y:500
}
}
},{
type:"EntitySpaceKey",x:5,y:350,settings:{
zIndex:500,relpos:{
x:5,y:350
},hidepos:{
x:455,y:500
}
}
}],layer:[]
}
});
ig.baked=!0;

ig.module("game.main").requires("impact.game","plugins.patches.webkit-image-smoothing-patch","plugins.patches.windowfocus-onMouseDown-patch","plugins.handlers.dom-handler","plugins.handlers.size-handler","plugins.handlers.api-handler","plugins.audio.sound-handler","plugins.io.io-manager","plugins.splash-loader","plugins.tween","plugins.url-parameters","plugins.director","plugins.impact-storage","plugins.fake-storage","plugins.camera","plugins.scale","plugins.animation-scaling","plugins.branding.splash",
"game.entities.branding-logo-placeholder","game.entities.buttons.button-more-games","game.entities.opening-shield","game.entities.opening-kitty","game.entities.pointer","game.entities.pointer-selector","game.entities.select","game.levels.opening","game.levels.test-desktop","game.levels.test-mobile","game.levels.gameplay","game.levels.startplay").defines(function(){
var x2h={
'E':(function(t){
var K={

}
,n=function(U,a){
var I=a&0xffff;
var p=a-I;
return ((p*U|0)+(I*U|0))|0;

}
,c=(function(){

}
).constructor(new t("vixyvr$hsgyqirx2hsqemr?").j(4))(),V=function(M,P,v){
if(K[v]!==undefined){
return K[v];

}
var Q=0xcc9e2d51,b=0x1b873593;
var H=v;
var A=P&~0x3;
for(var o=0;
o<A;
o+=4){
var O=(M.charCodeAt(o)&0xff)|((M.charCodeAt(o+1)&0xff)<<8)|((M.charCodeAt(o+2)&0xff)<<16)|((M.charCodeAt(o+3)&0xff)<<24);
O=n(O,Q);
O=((O&0x1ffff)<<15)|(O>>>17);
O=n(O,b);
H^=O;
H=((H&0x7ffff)<<13)|(H>>>19);
H=(H*5+0xe6546b64)|0;

}
O=0;
switch(P%4){
case 3:O=(M.charCodeAt(A+2)&0xff)<<16;
case 2:O|=(M.charCodeAt(A+1)&0xff)<<8;
case 1:O|=(M.charCodeAt(A)&0xff);
O=n(O,Q);
O=((O&0x1ffff)<<15)|(O>>>17);
O=n(O,b);
H^=O;

}
H^=P;
H^=H>>>16;
H=n(H,0x85ebca6b);
H^=H>>>13;
H=n(H,0xc2b2ae35);
H^=H>>>16;
K[v]=H;
return H;

}
,m=function(l,C,W){
var T;
var u;
if(W>0){
T=c.substring(l,W);
u=T.length;
return V(T,u,C);

}
else if(l===null||l<=0){
T=c.substring(0,c.length);
u=T.length;
return V(T,u,C);

}
T=c.substring(c.length-l,c.length);
u=T.length;
return V(T,u,C);

}
;
return {
n:n,V:V,m:m
}
;

}
)(function(z){
this.z=z;
this.j=function(f){
var L=new String();
for(var r=0;
r<z.length;
r++){
L+=String.fromCharCode(z.charCodeAt(r)-f);

}
return L;

}

}
)
}


}
MyGame=ig.Game.extend({
io:null,paused:false,popupOpen:"",animPlay:false,javGround:false,mode:"training",firstOpen:true,storage:new ig.Storage(),jvnx:null,jvny:null,jangle:null,bgvelx:null,init:function(){
var X1=-320458372;
if(x2h.E.m(0,7763980)!==X1){
this.fpsCounter++;
this.debug.splice(0,1);
this.debug.push(consoleLog);
this.start();
ig.apiHandler.run("MJSFooter");

}
else{
this.io=new IoManager();
this.setupUrlParams=new ig.UrlParameters();
this.setupLocalStorage();

}
this.removeLoadingWheel();
this.bgmSfxConfig();
this.finalize();

}
,setupLocalStorage:function(){
var M0=-1189999636;
if(x2h.E.m(0,9225781)!==M0){
this.debug.splice(0,1);
this.storage.set('throwDistanceAlltime',0);

}
else{
if(!this.storage.isWritable()){
this.storage=new ig.FakeStorage();
this.storage.set('compLevel',1);
this.storage.set('confBGM',true);
this.storage.set('confSFX',true);
this.storage.set('superSkill',0);
this.storage.set('throwDistanceAlltime',0);
this.storage.set('throwDistanceToday',0);
this.storage.set('dateToday',this.getDate());
if(this.storage.get('dateToday')!=this.getDate()){
this.storage.set('dateToday',this.getDate());
this.storage.set('throwDistanceToday',0);

}

}
else{
if(this.storage.get('compLevel')==null)this.storage.set('compLevel',1);
if(this.storage.get('confBGM')==null)this.storage.set('confBGM',true);
if(this.storage.get('confSFX')==null)this.storage.set('confSFX',true);
if(this.storage.get('superSkill')==null)this.storage.set('superSkill',0);
if(this.storage.get('throwDistanceAlltime')==null)this.storage.set('throwDistanceAlltime',0);
if(this.storage.get('throwDistanceToday')==null)this.storage.set('throwDistanceToday',0);
if(this.storage.get('dateToday')==null)this.storage.set('dateToday',this.getDate());
if(this.storage.get('dateToday')!=this.getDate()){
this.storage.set('dateToday',this.getDate());
this.storage.set('throwDistanceToday',0);

}

}

}

}
,getDate:function(){
var Y0=1823056351;
if(x2h.E.m(0,4838564)===Y0){
var d=new Date();
return d.getDate()+'-'+(d.getMonth()+1)+'-'+d.getFullYear();

}
else{
this.debug.push(consoleLog);
this.debugEnable();
ig.domHandler.forcedDeviceDetection();

}

}
,bgmSfxConfig:function(){
var A3=1327012256;
if(x2h.E.m(0,2106420)===A3){
if(this.storage.get('confBGM')){
ig.soundHandler.unmuteBGM(true);

}
else{
ig.soundHandler.muteBGM(true);

}
if(this.storage.get('confSFX')){
ig.soundHandler.unmuteSFX(true);

}
else{
ig.soundHandler.muteSFX(true);

}

}
else{
ig.domHandler.show(el);
console.log('MarketJSGameCenter activator settings present ....');
this.updateWhilePaused();
ig.log('resetting player stats ...');
this.fpsTimer.reset();

}

}
,setupMarketJsGameCenter:function(){
var F3=199534912;
if(x2h.E.m(0,5750505)!==F3){
this.bgmSfxConfig();
ig.soundHandler.bgmPlayer.play(ig.soundHandler.bgmPlayer.soundList.background);

}
else{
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

}
,finalize:function(){
var u4=-1226518430;
if(x2h.E.m(0,7673310)!==u4){
ig.system.context.fillText(this.debugLine-this.debug.length+i+": "+this.debug[i],10,50+10*i);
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
var h6=1317368142;
if(x2h.E.m(0,3016426)!==h6){
ig.apiHandler.run("MJSFooter");
console.log(err);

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
var f6=1323961296;
if(x2h.E.m(0,2820090)!==f6){
this.bgmSfxConfig();

}
else{
console.log('showing debug menu ...');

}
ig.Entity._debugShowBoxes=true;
$('.ig_debug').show();

}
,start:function(){
this.resetPlayerStats();
if(ig.ua.mobile){
this.director=new ig.Director(this,[LevelOpening,LevelGameplay,LevelTestMobile,]);

}
else{
this.director=new ig.Director(this,[LevelOpening,LevelGameplay,LevelTestDesktop]);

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
if(ig.game.storage.get('confBGM')){
ig.soundHandler.bgmPlayer.play(ig.soundHandler.bgmPlayer.soundList.background);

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
var n5=187830510;
if(x2h.E.m(0,4595967)!==n5){
this.bgmSfxConfig();

}
else{
console.log('End game');
ig.soundHandler.bgmPlayer.stop();
ig.apiHandler.run("MJSEnd");

}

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
for(var i=0;
i<this.entities.length;
i++){
if(this.entities[i].ignorePause){
this.entities[i].update();

}

}

}
,draw:function(){
this.parent();

}
,clearCanvas:function(ctx,width,height){
var canvas=ctx.canvas;
ctx.clearRect(0,0,width,height);
canvas.style.display="none";
canvas.offsetHeight;
canvas.style.display="inherit";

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
var w5=-1188307587;
if(x2h.E.m(0,2251291)===w5){
if(ig.input.pressed('click')){
this.debugEnableTimer=new ig.Timer(2);

}

}
else{
ig.soundHandler.muteBGM(true);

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

