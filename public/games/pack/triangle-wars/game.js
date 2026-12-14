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
SelectPlayer:"Select Player",Win:"You win!",Lose:"You lose!",Score:"Score",Time:"Time",Tutorial:"Tutorial",
HighScore:"HIGH SCORE: ",Tooltip1Line1:"Collect the blinking hearts",Tooltip1DesktopLine2:"Turn: ",Tooltip1DesktopLine3:"Move forward: ",Tooltip1MobileLine1:" To turn :",Tooltip1MobileLine2:"To move forward :",Tooltip2Desktop:"press <space> to shoot",Tooltip2Mobile:"shoot by tapping ",Tooltip3Desktop:"release a bomb by pressing :",Tooltip3Mobile:"release a bomb by tapping ",Tooltip4Line1:"You are ready for combat!",Tooltip4Line2:["Tap here to go to war","Press <space> to go to war"]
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
function d(b,x,d){
if(d===c&&1===b.nodeType)if(d="data-"+x.replace(qc,"-$1").toLowerCase(),d=b.getAttribute(d),"string"==typeof d){
try{
d="true"===d?!0:"false"===d?!1:"null"===d?null:+d+""===d?+d:rc.test(d)?g.parseJSON(d):d
}catch(j){

}g.data(b,x,d)
}else d=c;
return d
}function e(b){
for(var c in b)if(!("data"===c&&g.isEmptyObject(b[c]))&&"toJSON"!==c)return!1;
return!0
}function f(){
return!1
}function l(){
return!0
}function n(b){
return!b||!b.parentNode||11===b.parentNode.nodeType
}function p(b,
c){
do b=b[c];
while(b&&1!==b.nodeType);
return b
}function j(b,c,d){
c=c||0;
if(g.isFunction(c))return g.grep(b,function(b,y){
return!!c.call(b,y,b)===d
});
if(c.nodeType)return g.grep(b,function(b){
return b===c===d
});
if("string"==typeof c){
var j=g.grep(b,function(b){
return 1===b.nodeType
});
if(tc.test(c))return g.filter(c,j,!d);
c=g.filter(c,j)
}return g.grep(b,function(b){
return 0<=g.inArray(b,c)===d
})
}function m(b){
var c=sb.split("|");
b=b.createDocumentFragment();
if(b.createElement)for(;
c.length;
)b.createElement(c.pop());

return b
}function q(b,c){
if(1===c.nodeType&&g.hasData(b)){
var d,j,e;
j=g._data(b);
var f=g._data(c,j),z=j.events;
if(z)for(d in delete f.handle,f.events={

},z){
j=0;
for(e=z[d].length;
j<e;
j++)g.event.add(c,d,z[d][j])
}f.data&&(f.data=g.extend({

},f.data))
}
}function r(b,c){
var d;
1===c.nodeType&&(c.clearAttributes&&c.clearAttributes(),c.mergeAttributes&&c.mergeAttributes(b),d=c.nodeName.toLowerCase(),"object"===d?(c.parentNode&&(c.outerHTML=b.outerHTML),g.support.html5Clone&&b.innerHTML&&!g.trim(c.innerHTML)&&
(c.innerHTML=b.innerHTML)):"input"===d&&tb.test(b.type)?(c.defaultChecked=c.checked=b.checked,c.value!==b.value&&(c.value=b.value)):"option"===d?c.selected=b.defaultSelected:"input"===d||"textarea"===d?c.defaultValue=b.defaultValue:"script"===d&&c.text!==b.text&&(c.text=b.text),c.removeAttribute(g.expando))
}function s(b){
return"undefined"!=typeof b.getElementsByTagName?b.getElementsByTagName("*"):"undefined"!=typeof b.querySelectorAll?b.querySelectorAll("*"):[]
}function t(b){
tb.test(b.type)&&(b.defaultChecked=
b.checked)
}function v(b,c){
if(c in b)return c;
for(var d=c.charAt(0).toUpperCase()+c.slice(1),g=c,j=ub.length;
j--;
)if(c=ub[j]+d,c in b)return c;
return g
}function B(b,c){
return b=c||b,"none"===g.css(b,"display")||!g.contains(b.ownerDocument,b)
}function E(b,c){
for(var d,j,e=[],f=0,z=b.length;
f<z;
f++)d=b[f],d.style&&(e[f]=g._data(d,"olddisplay"),c?(!e[f]&&"none"===d.style.display&&(d.style.display=""),""===d.style.display&&B(d)&&(e[f]=g._data(d,"olddisplay",ca(d.nodeName)))):(j=N(d,"display"),!e[f]&&
"none"!==j&&g._data(d,"olddisplay",j)));
for(f=0;
f<z;
f++)if(d=b[f],d.style&&(!c||"none"===d.style.display||""===d.style.display))d.style.display=c?e[f]||"":"none";
return b
}function A(b,c,d){
return(b=uc.exec(c))?Math.max(0,b[1]-(d||0))+(b[2]||"px"):c
}function C(b,c,d,j){
c=d===(j?"border":"content")?4:"width"===c?1:0;
for(var e=0;
4>c;
c+=2)"margin"===d&&(e+=g.css(b,d+da[c],!0)),j?("content"===d&&(e-=parseFloat(N(b,"padding"+da[c]))||0),"margin"!==d&&(e-=parseFloat(N(b,"border"+da[c]+"Width"))||0)):(e+=
parseFloat(N(b,"padding"+da[c]))||0,"padding"!==d&&(e+=parseFloat(N(b,"border"+da[c]+"Width"))||0));
return e
}function Y(b,c,d){
var j="width"===c?b.offsetWidth:b.offsetHeight,e=!0,f=g.support.boxSizing&&"border-box"===g.css(b,"boxSizing");
if(0>=j||null==j){
j=N(b,c);
if(0>j||null==j)j=b.style[c];
if(va.test(j))return j;
e=f&&(g.support.boxSizingReliable||j===b.style[c]);
j=parseFloat(j)||0
}return j+C(b,c,d||(f?"border":"content"),e)+"px"
}function ca(b){
if(Ua[b])return Ua[b];
var c=g("<"+b+">").appendTo(u.body),
d=c.css("display");
c.remove();
if("none"===d||""===d){
ka=u.body.appendChild(ka||g.extend(u.createElement("iframe"),{
frameBorder:0,width:0,height:0
}));
if(!la||!ka.createElement)la=(ka.contentWindow||ka.contentDocument).document,la.write("<!doctype html><html><body>"),la.close();
c=la.body.appendChild(la.createElement(b));
d=N(c,"display");
u.body.removeChild(ka)
}return Ua[b]=d,d
}function F(b,c,d,j){
var e;
if(g.isArray(c))g.each(c,function(c,x){
d||vc.test(b)?j(b,x):F(b+"["+("object"==typeof x?c:"")+"]",
x,d,j)
});
else if(!d&&"object"===g.type(c))for(e in c)F(b+"["+e+"]",c[e],d,j);
else j(b,c)
}function vb(b){
return function(c,d){
"string"!=typeof c&&(d=c,c="*");
var j,e,f=c.toLowerCase().split(ea),z=0,l=f.length;
if(g.isFunction(d))for(;
z<l;
z++)j=f[z],(e=/^\+/.test(j))&&(j=j.substr(1)||"*"),j=b[j]=b[j]||[],j[e?"unshift":"push"](d)
}
}function wa(b,x,d,g,j,e){
j=j||x.dataTypes[0];
e=e||{

};
e[j]=!0;
var f;
j=b[j];
for(var l=0,m=j?j.length:0,q=b===Va;
l<m&&(q||!f);
l++)f=j[l](x,d,g),"string"==typeof f&&(!q||e[f]?f=
c:(x.dataTypes.unshift(f),f=wa(b,x,d,g,f,e)));
return(q||!f)&&!e["*"]&&(f=wa(b,x,d,g,"*",e)),f
}function wb(b,x){
var d,j,e=g.ajaxSettings.flatOptions||{

};
for(d in x)x[d]!==c&&((e[d]?b:j||(j={

}))[d]=x[d]);
j&&g.extend(!0,b,j)
}function xb(){
try{
return new b.XMLHttpRequest
}catch(c){

}
}function yb(){
return setTimeout(function(){
xa=c
},0),xa=g.now()
}function zb(b,c,d){
var j,e=0,f=ya.length,z=g.Deferred().always(function(){
delete l.elem
}),l=function(){
for(var c=xa||yb(),c=Math.max(0,m.startTime+m.duration-c),
x=1-(c/m.duration||0),d=0,L=m.tweens.length;
d<L;
d++)m.tweens[d].run(x);
return z.notifyWith(b,[m,x,c]),1>x&&L?c:(z.resolveWith(b,[m]),!1)
},m=z.promise({
elem:b,props:g.extend({

},c),opts:g.extend(!0,{
specialEasing:{

}
},d),originalProperties:c,originalOptions:d,startTime:xa||yb(),duration:d.duration,tweens:[],createTween:function(c,x){
var d=g.Tween(b,m.opts,c,x,m.opts.specialEasing[c]||m.opts.easing);
return m.tweens.push(d),d
},stop:function(c){
for(var x=0,d=c?m.tweens.length:0;
x<d;
x++)m.tweens[x].run(1);

return c?z.resolveWith(b,[m,c]):z.rejectWith(b,[m,c]),this
}
});
c=m.props;
d=m.opts.specialEasing;
var q,p,r,s;
for(j in c)if(q=g.camelCase(j),p=d[q],r=c[j],g.isArray(r)&&(p=r[1],r=c[j]=r[0]),j!==q&&(c[q]=r,delete c[j]),(s=g.cssHooks[q])&&"expand"in s)for(j in r=s.expand(r),delete c[q],r)j in c||(c[j]=r[j],d[j]=p);
else d[q]=p;
for(;
e<f;
e++)if(j=ya[e].call(m,b,c,m.opts))return j;
var n=m;
g.each(c,function(b,c){
for(var y=(qa[b]||[]).concat(qa["*"]),x=0,d=y.length;
x<d&&!y[x].call(n,b,c);
x++);

});
return g.isFunction(m.opts.start)&&
m.opts.start.call(b,m),g.fx.timer(g.extend(l,{
anim:m,queue:m.opts.queue,elem:b
})),m.progress(m.opts.progress).done(m.opts.done,m.opts.complete).fail(m.opts.fail).always(m.opts.always)
}function O(b,c,d,j,g){
return new O.prototype.init(b,c,d,j,g)
}function za(b,c){
var d,j={
height:b
},g=0;
for(c=c?1:0;
4>g;
g+=2-c)d=da[g],j["margin"+d]=j["padding"+d]=b;
return c&&(j.opacity=j.width=b),j
}function Ab(b){
return g.isWindow(b)?b:9===b.nodeType?b.defaultView||b.parentWindow:!1
}var Bb,Aa,u=b.document,xc=b.location,
yc=b.navigator,zc=b.jQuery,Ac=b.$,Cb=Array.prototype.push,X=Array.prototype.slice,Db=Array.prototype.indexOf,Bc=Object.prototype.toString,Wa=Object.prototype.hasOwnProperty,Xa=String.prototype.trim,g=function(b,c){
return new g.fn.init(b,c,Bb)
},Ba=/[\-+]?(?:\d*\.|)\d+(?:[eE][\-+]?\d+|)/.source,Cc=/\S/,ea=/\s+/,Dc=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,Ec=/^(?:[^#<]*(<[\w\W]+>)[^>]*$|#([\w\-]*)$)/,Eb=/^<(\w+)\s*\/?>(?:<\/\1>|)$/,Fc=/^[\],:{

}\s]*$/,Gc=/(?:^|:|,)(?:\s*\[)+/g,Hc=/\\(?:["\\\/bfnrt]|u[\da-fA-F]{
4
})/g,
Ic=/"[^"\\\r\n]*"|true|false|null|-?(?:\d\d*\.|)\d+(?:[eE][\-+]?\d+|)/g,Jc=/^-ms-/,Kc=/-([\da-z])/gi,Lc=function(b,c){
return(c+"").toUpperCase()
},Ca=function(){
u.addEventListener?(u.removeEventListener("DOMContentLoaded",Ca,!1),g.ready()):"complete"===u.readyState&&(u.detachEvent("onreadystatechange",Ca),g.ready())
},Fb={

};
g.fn=g.prototype={
constructor:g,init:function(b,d,j){
var e,f;
if(!b)return this;
if(b.nodeType)return this.context=this[0]=b,this.length=1,this;
if("string"==typeof b){
"<"===b.charAt(0)&&
">"===b.charAt(b.length-1)&&3<=b.length?e=[null,b,null]:e=Ec.exec(b);
if(e&&(e[1]||!d)){
if(e[1])return d=d instanceof g?d[0]:d,f=d&&d.nodeType?d.ownerDocument||d:u,b=g.parseHTML(e[1],f,!0),Eb.test(e[1])&&g.isPlainObject(d)&&this.attr.call(b,d,!0),g.merge(this,b);
if((d=u.getElementById(e[2]))&&d.parentNode){
if(d.id!==e[2])return j.find(b);
this.length=1;
this[0]=d
}return this.context=u,this.selector=b,this
}return!d||d.jquery?(d||j).find(b):this.constructor(d).find(b)
}return g.isFunction(b)?j.ready(b):
(b.selector!==c&&(this.selector=b.selector,this.context=b.context),g.makeArray(b,this))
},selector:"",jquery:"1.8.2",length:0,size:function(){
return this.length
},toArray:function(){
return X.call(this)
},get:function(b){
return null==b?this.toArray():0>b?this[this.length+b]:this[b]
},pushStack:function(b,c,d){
b=g.merge(this.constructor(),b);
return b.prevObject=this,b.context=this.context,"find"===c?b.selector=this.selector+(this.selector?" ":"")+d:c&&(b.selector=this.selector+"."+c+"("+d+")"),b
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
return this.pushStack(g.map(this,function(c,d){
return b.call(c,d,c)
}))
},end:function(){
return this.prevObject||this.constructor(null)
},push:Cb,sort:[].sort,splice:[].splice
};

g.fn.init.prototype=g.fn;
g.extend=g.fn.extend=function(){
var b,d,j,e,f,l,z=arguments[0]||{

},m=1,q=arguments.length,p=!1;
"boolean"==typeof z&&(p=z,z=arguments[1]||{

},m=2);
"object"!=typeof z&&!g.isFunction(z)&&(z={

});
for(q===m&&(z=this,--m);
m<q;
m++)if(null!=(b=arguments[m]))for(d in b)j=z[d],e=b[d],z!==e&&(p&&e&&(g.isPlainObject(e)||(f=g.isArray(e)))?(f?(f=!1,l=j&&g.isArray(j)?j:[]):l=j&&g.isPlainObject(j)?j:{

},z[d]=g.extend(p,l,e)):e!==c&&(z[d]=e));
return z
};
g.extend({
noConflict:function(c){
return b.$===
g&&(b.$=Ac),c&&b.jQuery===g&&(b.jQuery=zc),g
},isReady:!1,readyWait:1,holdReady:function(b){
b?g.readyWait++:g.ready(!0)
},ready:function(b){
if(!(!0===b?--g.readyWait:g.isReady)){
if(!u.body)return setTimeout(g.ready,1);
g.isReady=!0;
!0!==b&&0<--g.readyWait||(Aa.resolveWith(u,[g]),g.fn.trigger&&g(u).trigger("ready").off("ready"))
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
}catch(d){
return!1
}for(var j in b);
return j===c||Wa.call(b,j)
},isEmptyObject:function(b){
for(var c in b)return!1;
return!0
},error:function(b){
throw Error(b);

},parseHTML:function(b,c,d){
var j;
return!b||"string"!=typeof b?null:
("boolean"==typeof c&&(d=c,c=0),c=c||u,(j=Eb.exec(b))?[c.createElement(j[1])]:(j=g.buildFragment([b],c,d?null:[]),g.merge([],(j.cacheable?g.clone(j.fragment):j.fragment).childNodes)))
},parseJSON:function(c){
if(!c||"string"!=typeof c)return null;
c=g.trim(c);
if(b.JSON&&b.JSON.parse)return b.JSON.parse(c);
if(Fc.test(c.replace(Hc,"@").replace(Ic,"]").replace(Gc,"")))return(new Function("return "+c))();
g.error("Invalid JSON: "+c)
},parseXML:function(y){
var d,j;
if(!y||"string"!=typeof y)return null;
try{
b.DOMParser?
(j=new DOMParser,d=j.parseFromString(y,"text/xml")):(d=new ActiveXObject("Microsoft.XMLDOM"),d.async="false",d.loadXML(y))
}catch(e){
d=c
}return(!d||!d.documentElement||d.getElementsByTagName("parsererror").length)&&g.error("Invalid XML: "+y),d
},noop:function(){

},globalEval:function(c){
c&&Cc.test(c)&&(b.execScript||function(c){
b.eval.call(b,c)
})(c)
},camelCase:function(b){
return b.replace(Jc,"ms-").replace(Kc,Lc)
},nodeName:function(b,c){
return b.nodeName&&b.nodeName.toLowerCase()===c.toLowerCase()
},
each:function(b,d,j){
var e,f=0,l=b.length,z=l===c||g.isFunction(b);
if(j)if(z)for(e in b){
if(!1===d.apply(b[e],j))break
}else for(;
f<l&&!1!==d.apply(b[f++],j);
);
else if(z)for(e in b){
if(!1===d.call(b[e],e,b[e]))break
}else for(;
f<l&&!1!==d.call(b[f],f,b[f++]);
);
return b
},trim:Xa&&!Xa.call("\ufeff\u00a0")?function(b){
return null==b?"":Xa.call(b)
}:function(b){
return null==b?"":(b+"").replace(Dc,"")
},makeArray:function(b,c){
var d,j=c||[];
return null!=b&&(d=g.type(b),null==b.length||"string"===d||"function"===
d||"regexp"===d||g.isWindow(b)?Cb.call(j,b):g.merge(j,b)),j
},inArray:function(b,c,d){
var j;
if(c){
if(Db)return Db.call(c,b,d);
j=c.length;
for(d=d?0>d?Math.max(0,j+d):d:0;
d<j;
d++)if(d in c&&c[d]===b)return d
}return-1
},merge:function(b,d){
var j=d.length,g=b.length,e=0;
if("number"==typeof j)for(;
e<j;
e++)b[g++]=d[e];
else for(;
d[e]!==c;
)b[g++]=d[e++];
return b.length=g,b
},grep:function(b,c,d){
var j,e=[],g=0,f=b.length;
for(d=!!d;
g<f;
g++)j=!!c(b[g],g),d!==j&&e.push(b[g]);
return e
},map:function(b,d,j){
var e,
f,l=[],z=0,m=b.length;
if(b instanceof g||m!==c&&"number"==typeof m&&(0<m&&b[0]&&b[m-1]||0===m||g.isArray(b)))for(;
z<m;
z++)e=d(b[z],z,j),null!=e&&(l[l.length]=e);
else for(f in b)e=d(b[f],f,j),null!=e&&(l[l.length]=e);
return l.concat.apply([],l)
},guid:1,proxy:function(b,d){
var j,e,f;
return"string"==typeof d&&(j=b[d],d=b,b=j),g.isFunction(b)?(e=X.call(arguments,2),f=function(){
return b.apply(d,e.concat(X.call(arguments)))
},f.guid=b.guid=b.guid||g.guid++,f):c
},access:function(b,d,j,e,f,l,z){
var m,q=null==
j,p=0,r=b.length;
if(j&&"object"==typeof j){
for(p in j)g.access(b,d,p,j[p],1,l,e);
f=1
}else if(e!==c){
m=z===c&&g.isFunction(e);
q&&(m?(m=d,d=function(b,c,y){
return m.call(g(b),y)
}):(d.call(b,e),d=null));
if(d)for(;
p<r;
p++)d(b[p],j,m?e.call(b[p],p,d(b[p],j)):e,z);
f=1
}return f?b:q?d.call(b):r?d(b[0],j):l
},now:function(){
return(new Date).getTime()
}
});
g.ready.promise=function(c){
if(!Aa)if(Aa=g.Deferred(),"complete"===u.readyState)setTimeout(g.ready,1);
else if(u.addEventListener)u.addEventListener("DOMContentLoaded",
Ca,!1),b.addEventListener("load",g.ready,!1);
else{
u.attachEvent("onreadystatechange",Ca);
b.attachEvent("onload",g.ready);
var d=!1;
try{
d=null==b.frameElement&&u.documentElement
}catch(j){

}d&&d.doScroll&&function sc(){
if(!g.isReady){
try{
d.doScroll("left")
}catch(b){
return setTimeout(sc,50)
}g.ready()
}
}()
}return Aa.promise(c)
};
g.each("Boolean Number String Function Array Date RegExp Object".split(" "),function(b,c){
Fb["[object "+c+"]"]=c.toLowerCase()
});
Bb=g(u);
var Gb={

};
g.Callbacks=function(b){
var d;
if("string"==
typeof b){
if(!(d=Gb[b])){
d=b;
var j=Gb[d]={

};
d=(g.each(d.split(ea),function(b,c){
j[c]=!0
}),j)
}
}else d=g.extend({

},b);
b=d;
var e,f,l,z,m,q,p=[],r=!b.once&&[],s=function(c){
e=b.memory&&c;
f=!0;
q=z||0;
z=0;
m=p.length;
for(l=!0;
p&&q<m;
q++)if(!1===p[q].apply(c[0],c[1])&&b.stopOnFalse){
e=!1;
break
}l=!1;
p&&(r?r.length&&s(r.shift()):e?p=[]:n.disable())
},n={
add:function(){
if(p){
var c=p.length;
(function wc(c){
g.each(c,function(c,d){
var x=g.type(d);
"function"===x&&(!b.unique||!n.has(d))?p.push(d):d&&d.length&&"string"!==
x&&wc(d)
})
})(arguments);
l?m=p.length:e&&(z=c,s(e))
}return this
},remove:function(){
return p&&g.each(arguments,function(b,c){
for(var y;
-1<(y=g.inArray(c,p,y));
)p.splice(y,1),l&&(y<=m&&m--,y<=q&&q--)
}),this
},has:function(b){
return-1<g.inArray(b,p)
},empty:function(){
return p=[],this
},disable:function(){
return p=r=e=c,this
},disabled:function(){
return!p
},lock:function(){
return r=c,e||n.disable(),this
},locked:function(){
return!r
},fireWith:function(b,c){
return c=c||[],c=[b,c.slice?c.slice():c],p&&(!f||r)&&
(l?r.push(c):s(c)),this
},fire:function(){
return n.fireWith(this,arguments),this
},fired:function(){
return!!f
}
};
return n
};
g.extend({
Deferred:function(b){
var c=[["resolve","done",g.Callbacks("once memory"),"resolved"],["reject","fail",g.Callbacks("once memory"),"rejected"],["notify","progress",g.Callbacks("memory")]],d="pending",j={
state:function(){
return d
},always:function(){
return e.done(arguments).fail(arguments),this
},then:function(){
var b=arguments;
return g.Deferred(function(y){
g.each(c,function(c,
d){
var x=d[0],j=b[c];
e[d[1]](g.isFunction(j)?function(){
var b=j.apply(this,arguments);
b&&g.isFunction(b.promise)?b.promise().done(y.resolve).fail(y.reject).progress(y.notify):y[x+"With"](this===e?y:this,[b])
}:y[x])
});
b=null
}).promise()
},promise:function(b){
return null!=b?g.extend(b,j):j
}
},e={

};
return j.pipe=j.then,g.each(c,function(b,y){
var g=y[2],f=y[3];
j[y[1]]=g.add;
f&&g.add(function(){
d=f
},c[b^1][2].disable,c[2][2].lock);
e[y[0]]=g.fire;
e[y[0]+"With"]=g.fireWith
}),j.promise(e),b&&b.call(e,e),e
},
when:function(b){
var c=0,d=X.call(arguments),j=d.length,e=1!==j||b&&g.isFunction(b.promise)?j:0,f=1===e?b:g.Deferred(),l=function(b,c,y){
return function(d){
c[b]=this;
y[b]=1<arguments.length?X.call(arguments):d;
y===m?f.notifyWith(c,y):--e||f.resolveWith(c,y)
}
},m,q,p;
if(1<j){
m=Array(j);
q=Array(j);
for(p=Array(j);
c<j;
c++)d[c]&&g.isFunction(d[c].promise)?d[c].promise().done(l(c,p,d)).fail(f.reject).progress(l(c,q,m)):--e
}return e||f.resolveWith(p,d),f.promise()
}
});
var Mc=g,Ya,K,Da,fa,Ea,Fa,Q,ga,Ga,Za,
ra,Hb,H=u.createElement("div");
H.setAttribute("className","t");
H.innerHTML="  <link/><table></table><a href='/a'>a</a><input type='checkbox'/>";
Da=H.getElementsByTagName("*");
fa=H.getElementsByTagName("a")[0];
fa.style.cssText="top:1px;
float:left;
opacity:.5";
if(!Da||!Da.length)Ya={

};
else{
Ea=u.createElement("select");
Fa=Ea.appendChild(u.createElement("option"));
Q=H.getElementsByTagName("input")[0];
K={
leadingWhitespace:3===H.firstChild.nodeType,tbody:!H.getElementsByTagName("tbody").length,htmlSerialize:!!H.getElementsByTagName("link").length,
style:/top/.test(fa.getAttribute("style")),hrefNormalized:"/a"===fa.getAttribute("href"),opacity:/^0.5/.test(fa.style.opacity),cssFloat:!!fa.style.cssFloat,checkOn:"on"===Q.value,optSelected:Fa.selected,getSetAttribute:"t"!==H.className,enctype:!!u.createElement("form").enctype,html5Clone:"<:nav></:nav>"!==u.createElement("nav").cloneNode(!0).outerHTML,boxModel:"CSS1Compat"===u.compatMode,submitBubbles:!0,changeBubbles:!0,focusinBubbles:!1,deleteExpando:!0,noCloneEvent:!0,inlineBlockNeedsLayout:!1,
shrinkWrapBlocks:!1,reliableMarginRight:!0,boxSizingReliable:!0,pixelPosition:!1
};
Q.checked=!0;
K.noCloneChecked=Q.cloneNode(!0).checked;
Ea.disabled=!0;
K.optDisabled=!Fa.disabled;
try{
delete H.test
}catch(Od){
K.deleteExpando=!1
}!H.addEventListener&&H.attachEvent&&H.fireEvent&&(H.attachEvent("onclick",Hb=function(){
K.noCloneEvent=!1
}),H.cloneNode(!0).fireEvent("onclick"),H.detachEvent("onclick",Hb));
Q=u.createElement("input");
Q.value="t";
Q.setAttribute("type","radio");
K.radioValue="t"===Q.value;
Q.setAttribute("checked",
"checked");
Q.setAttribute("name","t");
H.appendChild(Q);
ga=u.createDocumentFragment();
ga.appendChild(H.lastChild);
K.checkClone=ga.cloneNode(!0).cloneNode(!0).lastChild.checked;
K.appendChecked=Q.checked;
ga.removeChild(Q);
ga.appendChild(H);
if(H.attachEvent)for(Za in{
submit:!0,change:!0,focusin:!0
})Ga="on"+Za,(ra=Ga in H)||(H.setAttribute(Ga,"return;
"),ra="function"==typeof H[Ga]),K[Za+"Bubbles"]=ra;
Ya=(g(function(){
var c,d,j,e,g=u.getElementsByTagName("body")[0];
g&&(c=u.createElement("div"),c.style.cssText=
"visibility:hidden;
border:0;
width:0;
height:0;
position:static;
top:0;
margin-top:1px",g.insertBefore(c,g.firstChild),d=u.createElement("div"),c.appendChild(d),d.innerHTML="<table><tr><td></td><td>t</td></tr></table>",j=d.getElementsByTagName("td"),j[0].style.cssText="padding:0;
margin:0;
border:0;
display:none",ra=0===j[0].offsetHeight,j[0].style.display="",j[1].style.display="none",K.reliableHiddenOffsets=ra&&0===j[0].offsetHeight,d.innerHTML="",d.style.cssText="box-sizing:border-box;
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
K.boxSizing=4===d.offsetWidth,K.doesNotIncludeMarginInBodyOffset=1!==g.offsetTop,b.getComputedStyle&&(K.pixelPosition="1%"!==(b.getComputedStyle(d,null)||{

}).top,K.boxSizingReliable="4px"===(b.getComputedStyle(d,null)||{
width:"4px"
}).width,e=u.createElement("div"),e.style.cssText=d.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
",e.style.marginRight=e.style.width="0",d.style.width="1px",d.appendChild(e),K.reliableMarginRight=!parseFloat((b.getComputedStyle(e,null)||{

}).marginRight)),
"undefined"!=typeof d.style.zoom&&(d.innerHTML="",d.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
width:1px;
padding:1px;
display:inline;
zoom:1",K.inlineBlockNeedsLayout=3===d.offsetWidth,d.style.display="block",d.style.overflow="visible",d.innerHTML="<div></div>",d.firstChild.style.width="5px",K.shrinkWrapBlocks=3!==d.offsetWidth,c.style.zoom=1),g.removeChild(c))
}),ga.removeChild(H),Da=fa=Ea=Fa=Q=ga=H=null,K)
}Mc.support=Ya;
var rc=/(?:\{
[\s\S]*\
}|\[[\s\S]*\])$/,qc=/([A-Z])/g;

g.extend({
cache:{

},deletedIds:[],uuid:0,expando:"jQuery"+(g.fn.jquery+Math.random()).replace(/\D/g,""),noData:{
embed:!0,object:"clsid:D27CDB6E-AE6D-11cf-96B8-444553540000",applet:!0
},hasData:function(b){
return b=b.nodeType?g.cache[b[g.expando]]:b[g.expando],!!b&&!e(b)
},data:function(b,d,j,e){
if(g.acceptData(b)){
var f,l,m=g.expando,q="string"==typeof d,p=b.nodeType,r=p?g.cache:b,s=p?b[m]:b[m]&&m;
if(s&&r[s]&&(e||r[s].data)||!(q&&j===c)){
s||(p?b[m]=s=g.deletedIds.pop()||g.guid++:s=m);
r[s]||(r[s]={

},
p||(r[s].toJSON=g.noop));
if("object"==typeof d||"function"==typeof d)e?r[s]=g.extend(r[s],d):r[s].data=g.extend(r[s].data,d);
return f=r[s],e||(f.data||(f.data={

}),f=f.data),j!==c&&(f[g.camelCase(d)]=j),q?(l=f[d],null==l&&(l=f[g.camelCase(d)])):l=f,l
}
}
},removeData:function(b,c,d){
if(g.acceptData(b)){
var j,f,l,m=b.nodeType,q=m?g.cache:b,p=m?b[g.expando]:g.expando;
if(q[p]){
if(c&&(j=d?q[p]:q[p].data)){
g.isArray(c)||(c in j?c=[c]:(c=g.camelCase(c),c in j?c=[c]:c=c.split(" ")));
f=0;
for(l=c.length;
f<l;
f++)delete j[c[f]];

if(!(d?e:g.isEmptyObject)(j))return
}if(d||!(delete q[p].data,!e(q[p])))m?g.cleanData([b],!0):g.support.deleteExpando||q!=q.window?delete q[p]:q[p]=null
}
}
},_data:function(b,c,d){
return g.data(b,c,d,!0)
},acceptData:function(b){
var c=b.nodeName&&g.noData[b.nodeName.toLowerCase()];
return!c||!0!==c&&b.getAttribute("classid")===c
}
});
g.fn.extend({
data:function(b,j){
var e,f,l,m,z,q=this[0],p=0,r=null;
if(b===c){
if(this.length&&(r=g.data(q),1===q.nodeType&&!g._data(q,"parsedAttrs"))){
l=q.attributes;
for(z=l.length;
p<
z;
p++)m=l[p].name,m.indexOf("data-")||(m=g.camelCase(m.substring(5)),d(q,m,r[m]));
g._data(q,"parsedAttrs",!0)
}return r
}return"object"==typeof b?this.each(function(){
g.data(this,b)
}):(e=b.split(".",2),e[1]=e[1]?"."+e[1]:"",f=e[1]+"!",g.access(this,function(j){
if(j===c)return r=this.triggerHandler("getData"+f,[e[0]]),r===c&&q&&(r=g.data(q,b),r=d(q,b,r)),r===c&&e[1]?this.data(e[0]):r;
e[1]=j;
this.each(function(){
var c=g(this);
c.triggerHandler("setData"+f,e);
g.data(this,b,j);
c.triggerHandler("changeData"+
f,e)
})
},null,j,1<arguments.length,null,!1))
},removeData:function(b){
return this.each(function(){
g.removeData(this,b)
})
}
});
g.extend({
queue:function(b,c,d){
var j;
if(b)return c=(c||"fx")+"queue",j=g._data(b,c),d&&(!j||g.isArray(d)?j=g._data(b,c,g.makeArray(d)):j.push(d)),j||[]
},dequeue:function(b,c){
c=c||"fx";
var d=g.queue(b,c),j=d.length,e=d.shift(),f=g._queueHooks(b,c),l=function(){
g.dequeue(b,c)
};
"inprogress"===e&&(e=d.shift(),j--);
e&&("fx"===c&&d.unshift("inprogress"),delete f.stop,e.call(b,l,f));

!j&&f&&f.empty.fire()
},_queueHooks:function(b,c){
var d=c+"queueHooks";
return g._data(b,d)||g._data(b,d,{
empty:g.Callbacks("once memory").add(function(){
g.removeData(b,c+"queue",!0);
g.removeData(b,d,!0)
})
})
}
});
g.fn.extend({
queue:function(b,d){
var j=2;
return"string"!=typeof b&&(d=b,b="fx",j--),arguments.length<j?g.queue(this[0],b):d===c?this:this.each(function(){
var c=g.queue(this,b,d);
g._queueHooks(this,b);
"fx"===b&&"inprogress"!==c[0]&&g.dequeue(this,b)
})
},dequeue:function(b){
return this.each(function(){
g.dequeue(this,
b)
})
},delay:function(b,c){
return b=g.fx?g.fx.speeds[b]||b:b,c=c||"fx",this.queue(c,function(c,d){
var j=setTimeout(c,b);
d.stop=function(){
clearTimeout(j)
}
})
},clearQueue:function(b){
return this.queue(b||"fx",[])
},promise:function(b,d){
var j,e=1,f=g.Deferred(),l=this,m=this.length,q=function(){
--e||f.resolveWith(l,[l])
};
"string"!=typeof b&&(d=b,b=c);
for(b=b||"fx";
m--;
)(j=g._data(l[m],b+"queueHooks"))&&j.empty&&(e++,j.empty.add(q));
return q(),f.promise(d)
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
}catch(d){

}
})
},addClass:function(b){
var c,d,j,e,f,l,m;
if(g.isFunction(b))return this.each(function(c){
g(this).addClass(b.call(this,c,this.className))
});
if(b&&"string"==typeof b){
c=b.split(ea);
d=0;
for(j=this.length;
d<j;
d++)if(e=this[d],1===e.nodeType)if(!e.className&&1===c.length)e.className=b;
else{
f=" "+e.className+" ";
l=0;
for(m=c.length;
l<m;
l++)0>f.indexOf(" "+c[l]+" ")&&(f+=c[l]+" ");
e.className=g.trim(f)
}
}return this
},removeClass:function(b){
var d,
j,e,f,l,m,q;
if(g.isFunction(b))return this.each(function(c){
g(this).removeClass(b.call(this,c,this.className))
});
if(b&&"string"==typeof b||b===c){
d=(b||"").split(ea);
m=0;
for(q=this.length;
m<q;
m++)if(e=this[m],1===e.nodeType&&e.className){
j=(" "+e.className+" ").replace(Kb," ");
f=0;
for(l=d.length;
f<l;
f++)for(;
0<=j.indexOf(" "+d[f]+" ");
)j=j.replace(" "+d[f]+" "," ");
e.className=b?g.trim(j):""
}
}return this
},toggleClass:function(b,c){
var d=typeof b,j="boolean"==typeof c;
return g.isFunction(b)?this.each(function(d){
g(this).toggleClass(b.call(this,
d,this.className,c),c)
}):this.each(function(){
if("string"===d)for(var e,f=0,l=g(this),m=c,q=b.split(ea);
e=q[f++];
)m=j?m:!l.hasClass(e),l[m?"addClass":"removeClass"](e);
else if("undefined"===d||"boolean"===d)this.className&&g._data(this,"__className__",this.className),this.className=this.className||!1===b?"":g._data(this,"__className__")||""
})
},hasClass:function(b){
b=" "+b+" ";
for(var c=0,d=this.length;
c<d;
c++)if(1===this[c].nodeType&&0<=(" "+this[c].className+" ").replace(Kb," ").indexOf(b))return!0;

return!1
},val:function(b){
var d,j,e,f=this[0];
if(arguments.length)return e=g.isFunction(b),this.each(function(j){
var f,L=g(this);
if(1===this.nodeType&&(e?f=b.call(this,j,L.val()):f=b,null==f?f="":"number"==typeof f?f+="":g.isArray(f)&&(f=g.map(f,function(b){
return null==b?"":b+""
})),d=g.valHooks[this.type]||g.valHooks[this.nodeName.toLowerCase()],!d||!("set"in d)||d.set(this,f,"value")===c))this.value=f
});
if(f)return d=g.valHooks[f.type]||g.valHooks[f.nodeName.toLowerCase()],d&&"get"in d&&(j=d.get(f,
"value"))!==c?j:(j=f.value,"string"==typeof j?j.replace(Nc,""):null==j?"":j)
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
var c,d,j=b.selectedIndex,e=[],f=b.options,l="select-one"===b.type;
if(0>j)return null;
b=l?j:0;
for(d=l?j+1:f.length;
b<d;
b++)if(c=f[b],c.selected&&(g.support.optDisabled?!c.disabled:null===c.getAttribute("disabled"))&&(!c.parentNode.disabled||!g.nodeName(c.parentNode,"optgroup"))){
c=g(c).val();

if(l)return c;
e.push(c)
}return l&&!e.length&&f.length?g(f[j]).val():e
},set:function(b,c){
var d=g.makeArray(c);
return g(b).find("option").each(function(){
this.selected=0<=g.inArray(g(this).val(),d)
}),d.length||(b.selectedIndex=-1),d
}
}
},attrFn:{

},attr:function(b,d,j,e){
var f,l,m=b.nodeType;
if(b&&!(3===m||8===m||2===m)){
if(e&&g.isFunction(g.fn[d]))return g(b)[d](j);
if("undefined"==typeof b.getAttribute)return g.prop(b,d,j);
(e=1!==m||!g.isXMLDoc(b))&&(d=d.toLowerCase(),l=g.attrHooks[d]||(Lb.test(d)?Ib:
Z));
if(j!==c){
if(null===j){
g.removeAttr(b,d);
return
}return l&&"set"in l&&e&&(f=l.set(b,j,d))!==c?f:(b.setAttribute(d,j+""),j)
}return l&&"get"in l&&e&&null!==(f=l.get(b,d))?f:(f=b.getAttribute(d),null===f?c:f)
}
},removeAttr:function(b,c){
var d,j,e,f,l=0;
if(c&&1===b.nodeType)for(j=c.split(ea);
l<j.length;
l++)(e=j[l])&&(d=g.propFix[e]||e,f=Lb.test(e),f||g.attr(b,e,""),b.removeAttribute(Mb?e:d),f&&d in b&&(b[d]=!1))
},attrHooks:{
type:{
set:function(b,c){
if(Oc.test(b.nodeName)&&b.parentNode)g.error("type property can't be changed");

else if(!g.support.radioValue&&"radio"===c&&g.nodeName(b,"input")){
var d=b.value;
return b.setAttribute("type",c),d&&(b.value=d),c
}
}
},value:{
get:function(b,c){
return Z&&g.nodeName(b,"button")?Z.get(b,c):c in b?b.value:null
},set:function(b,c,d){
if(Z&&g.nodeName(b,"button"))return Z.set(b,c,d);
b.value=c
}
}
},propFix:{
tabindex:"tabIndex",readonly:"readOnly","for":"htmlFor","class":"className",maxlength:"maxLength",cellspacing:"cellSpacing",cellpadding:"cellPadding",rowspan:"rowSpan",colspan:"colSpan",usemap:"useMap",
frameborder:"frameBorder",contenteditable:"contentEditable"
},prop:function(b,d,j){
var e,f,l,m=b.nodeType;
if(b&&!(3===m||8===m||2===m))return l=1!==m||!g.isXMLDoc(b),l&&(d=g.propFix[d]||d,f=g.propHooks[d]),j!==c?f&&"set"in f&&(e=f.set(b,j,d))!==c?e:b[d]=j:f&&"get"in f&&null!==(e=f.get(b,d))?e:b[d]
},propHooks:{
tabIndex:{
get:function(b){
var d=b.getAttributeNode("tabindex");
return d&&d.specified?parseInt(d.value,10):Pc.test(b.nodeName)||Qc.test(b.nodeName)&&b.href?0:c
}
}
}
});
Ib={
get:function(b,d){
var j,
e=g.prop(b,d);
return!0===e||"boolean"!=typeof e&&(j=b.getAttributeNode(d))&&!1!==j.nodeValue?d.toLowerCase():c
},set:function(b,c,d){
var j;
return!1===c?g.removeAttr(b,d):(j=g.propFix[d]||d,j in b&&(b[j]=!0),b.setAttribute(d,d.toLowerCase())),d
}
};
Mb||(Jb={
name:!0,id:!0,coords:!0
},Z=g.valHooks.button={
get:function(b,d){
var j;
return j=b.getAttributeNode(d),j&&(Jb[d]?""!==j.value:j.specified)?j.value:c
},set:function(b,c,d){
var j=b.getAttributeNode(d);
return j||(j=u.createAttribute(d),b.setAttributeNode(j)),
j.value=c+""
}
},g.each(["width","height"],function(b,c){
g.attrHooks[c]=g.extend(g.attrHooks[c],{
set:function(b,d){
if(""===d)return b.setAttribute(c,"auto"),d
}
})
}),g.attrHooks.contenteditable={
get:Z.get,set:function(b,c,d){
""===c&&(c="false");
Z.set(b,c,d)
}
});
g.support.hrefNormalized||g.each(["href","src","width","height"],function(b,d){
g.attrHooks[d]=g.extend(g.attrHooks[d],{
get:function(b){
b=b.getAttribute(d,2);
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
add:function(b,d,j,e,f){
var l,m,q,p,r,s,n,t,v;
if(!(3===b.nodeType||8===b.nodeType||!d||!j||!(l=g._data(b)))){
j.handler&&(n=j,j=n.handler,f=n.selector);

j.guid||(j.guid=g.guid++);
(q=l.events)||(l.events=q={

});
(m=l.handle)||(l.handle=m=function(b){
return"undefined"!=typeof g&&(!b||g.event.triggered!==b.type)?g.event.dispatch.apply(m.elem,arguments):c
},m.elem=b);
d=g.trim(Pb(d)).split(" ");
for(l=0;
l<d.length;
l++){
p=Nb.exec(d[l])||[];
r=p[1];
s=(p[2]||"").split(".").sort();
v=g.event.special[r]||{

};
r=(f?v.delegateType:v.bindType)||r;
v=g.event.special[r]||{

};
p=g.extend({
type:r,origType:p[1],data:e,handler:j,guid:j.guid,selector:f,needsContext:f&&g.expr.match.needsContext.test(f),
namespace:s.join(".")
},n);
t=q[r];
if(!t&&(t=q[r]=[],t.delegateCount=0,!v.setup||!1===v.setup.call(b,e,s,m)))b.addEventListener?b.addEventListener(r,m,!1):b.attachEvent&&b.attachEvent("on"+r,m);
v.add&&(v.add.call(b,p),p.handler.guid||(p.handler.guid=j.guid));
f?t.splice(t.delegateCount++,0,p):t.push(p);
g.event.global[r]=!0
}b=null
}
},global:{

},remove:function(b,c,d,j,e){
var f,l,m,q,p,r,s,n,t,v,u=g.hasData(b)&&g._data(b);
if(u&&(s=u.events)){
c=g.trim(Pb(c||"")).split(" ");
for(f=0;
f<c.length;
f++)if(l=Nb.exec(c[f])||
[],m=q=l[1],l=l[2],m){
n=g.event.special[m]||{

};
m=(j?n.delegateType:n.bindType)||m;
t=s[m]||[];
p=t.length;
l=l?RegExp("(^|\\.)"+l.split(".").sort().join("\\.(?:.*\\.|)")+"(\\.|$)"):null;
for(r=0;
r<t.length;
r++)v=t[r],(e||q===v.origType)&&(!d||d.guid===v.guid)&&(!l||l.test(v.namespace))&&(!j||j===v.selector||"**"===j&&v.selector)&&(t.splice(r--,1),v.selector&&t.delegateCount--,n.remove&&n.remove.call(b,v));
0===t.length&&p!==t.length&&((!n.teardown||!1===n.teardown.call(b,l,u.handle))&&g.removeEvent(b,
m,u.handle),delete s[m])
}else for(m in s)g.event.remove(b,m+c[f],d,j,!0);
g.isEmptyObject(s)&&(delete u.handle,g.removeData(b,"events",!0))
}
},customEvent:{
getData:!0,setData:!0,changeData:!0
},trigger:function(d,j,e,f){
if(!e||3!==e.nodeType&&8!==e.nodeType){
var l,m,q,p,r,s,n,t=d.type||d;
p=[];
if(!Ob.test(t+g.event.triggered)&&(0<=t.indexOf("!")&&(t=t.slice(0,-1),l=!0),0<=t.indexOf(".")&&(p=t.split("."),t=p.shift(),p.sort()),e&&!g.event.customEvent[t]||g.event.global[t]))if(d="object"==typeof d?d[g.expando]?
d:new g.Event(t,d):new g.Event(t),d.type=t,d.isTrigger=!0,d.exclusive=l,d.namespace=p.join("."),d.namespace_re=d.namespace?RegExp("(^|\\.)"+p.join("\\.(?:.*\\.|)")+"(\\.|$)"):null,p=0>t.indexOf(":")?"on"+t:"",e){
if(d.result=c,d.target||(d.target=e),j=null!=j?g.makeArray(j):[],j.unshift(d),r=g.event.special[t]||{

},!(r.trigger&&!1===r.trigger.apply(e,j))){
n=[[e,r.bindType||t]];
if(!f&&!r.noBubble&&!g.isWindow(e)){
m=r.delegateType||t;
l=Ob.test(m+t)?e:e.parentNode;
for(q=e;
l;
l=l.parentNode)n.push([l,m]),
q=l;
q===(e.ownerDocument||u)&&n.push([q.defaultView||q.parentWindow||b,m])
}for(m=0;
m<n.length&&!d.isPropagationStopped();
m++)l=n[m][0],d.type=n[m][1],(s=(g._data(l,"events")||{

})[d.type]&&g._data(l,"handle"))&&s.apply(l,j),(s=p&&l[p])&&g.acceptData(l)&&s.apply&&!1===s.apply(l,j)&&d.preventDefault();
return d.type=t,!f&&!d.isDefaultPrevented()&&(!r._default||!1===r._default.apply(e.ownerDocument,j))&&("click"!==t||!g.nodeName(e,"a"))&&g.acceptData(e)&&p&&e[t]&&("focus"!==t&&"blur"!==t||0!==d.target.offsetWidth)&&
!g.isWindow(e)&&(q=e[p],q&&(e[p]=null),g.event.triggered=t,e[t](),g.event.triggered=c,q&&(e[p]=q)),d.result
}
}else for(m in e=g.cache,e)e[m].events&&e[m].events[t]&&g.event.trigger(d,j,e[m].handle.elem,!0)
}
},dispatch:function(d){
d=g.event.fix(d||b.event);
var j,e,f,l,m,q,p=(g._data(this,"events")||{

})[d.type]||[],r=p.delegateCount,s=X.call(arguments),n=!d.exclusive&&!d.namespace,t=g.event.special[d.type]||{

},v=[];
s[0]=d;
d.delegateTarget=this;
if(!(t.preDispatch&&!1===t.preDispatch.call(this,d))){
if(r&&
(!d.button||"click"!==d.type))for(e=d.target;
e!=this;
e=e.parentNode||this)if(!0!==e.disabled||"click"!==d.type){
l={

};
m=[];
for(j=0;
j<r;
j++)f=p[j],q=f.selector,l[q]===c&&(l[q]=f.needsContext?0<=g(q,this).index(e):g.find(q,this,null,[e]).length),l[q]&&m.push(f);
m.length&&v.push({
elem:e,matches:m
})
}p.length>r&&v.push({
elem:this,matches:p.slice(r)
});
for(j=0;
j<v.length&&!d.isPropagationStopped();
j++){
l=v[j];
d.currentTarget=l.elem;
for(e=0;
e<l.matches.length&&!d.isImmediatePropagationStopped();
e++)if(f=l.matches[e],
n||!d.namespace&&!f.namespace||d.namespace_re&&d.namespace_re.test(f.namespace))d.data=f.data,d.handleObj=f,f=((g.event.special[f.origType]||{

}).handle||f.handler).apply(l.elem,s),f!==c&&(d.result=f,!1===f&&(d.preventDefault(),d.stopPropagation()))
}return t.postDispatch&&t.postDispatch.call(this,d),d.result
}
},props:"attrChange attrName relatedNode srcElement altKey bubbles cancelable ctrlKey currentTarget eventPhase metaKey relatedTarget shiftKey target timeStamp view which".split(" "),fixHooks:{

},
keyHooks:{
props:["char","charCode","key","keyCode"],filter:function(b,c){
return null==b.which&&(b.which=null!=c.charCode?c.charCode:c.keyCode),b
}
},mouseHooks:{
props:"button buttons clientX clientY fromElement offsetX offsetY pageX pageY screenX screenY toElement".split(" "),filter:function(b,d){
var j,e,f,g=d.button,l=d.fromElement;
return null==b.pageX&&null!=d.clientX&&(j=b.target.ownerDocument||u,e=j.documentElement,f=j.body,b.pageX=d.clientX+(e&&e.scrollLeft||f&&f.scrollLeft||0)-(e&&e.clientLeft||
f&&f.clientLeft||0),b.pageY=d.clientY+(e&&e.scrollTop||f&&f.scrollTop||0)-(e&&e.clientTop||f&&f.clientTop||0)),!b.relatedTarget&&l&&(b.relatedTarget=l===b.target?d.toElement:l),!b.which&&g!==c&&(b.which=g&1?1:g&2?3:g&4?2:0),b
}
},fix:function(b){
if(b[g.expando])return b;
var c,d,j=b,e=g.event.fixHooks[b.type]||{

},f=e.props?this.props.concat(e.props):this.props;
b=g.Event(j);
for(c=f.length;
c;
)d=f[--c],b[d]=j[d];
return b.target||(b.target=j.srcElement||u),3===b.target.nodeType&&(b.target=b.target.parentNode),
b.metaKey=!!b.metaKey,e.filter?e.filter(b,j):b
},special:{
load:{
noBubble:!0
},focus:{
delegateType:"focusin"
},blur:{
delegateType:"focusout"
},beforeunload:{
setup:function(b,c,d){
g.isWindow(this)&&(this.onbeforeunload=d)
},teardown:function(b,c){
this.onbeforeunload===c&&(this.onbeforeunload=null)
}
}
},simulate:function(b,c,d,j){
b=g.extend(new g.Event,d,{
type:b,isSimulated:!0,originalEvent:{

}
});
j?g.event.trigger(b,null,c):g.event.dispatch.call(c,b);
b.isDefaultPrevented()&&d.preventDefault()
}
};
g.event.handle=
g.event.dispatch;
g.removeEvent=u.removeEventListener?function(b,c,d){
b.removeEventListener&&b.removeEventListener(c,d,!1)
}:function(b,c,d){
c="on"+c;
b.detachEvent&&("undefined"==typeof b[c]&&(b[c]=null),b.detachEvent(c,d))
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
var d,j=b.relatedTarget,y=b.handleObj;
if(!j||j!==this&&!g.contains(this,j))b.type=y.origType,d=y.handler.apply(this,arguments),b.type=c;
return d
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
var d=0,j=function(b){
g.event.simulate(c,b.target,g.event.fix(b),!0)
};
g.event.special[c]=
{
setup:function(){
0===d++&&u.addEventListener(b,j,!0)
},teardown:function(){
0===--d&&u.removeEventListener(b,j,!0)
}
}
});
g.fn.extend({
on:function(b,d,j,e,l){
var m,q;
if("object"==typeof b){
"string"!=typeof d&&(j=j||d,d=c);
for(q in b)this.on(q,d,j,b[q],l);
return this
}null==j&&null==e?(e=d,j=d=c):null==e&&("string"==typeof d?(e=j,j=c):(e=j,j=d,d=c));
if(!1===e)e=f;
else if(!e)return this;
return 1===l&&(m=e,e=function(b){
return g().off(b),m.apply(this,arguments)
},e.guid=m.guid||(m.guid=g.guid++)),this.each(function(){
g.event.add(this,
b,e,j,d)
})
},one:function(b,c,d,j){
return this.on(b,c,d,j,1)
},off:function(b,d,j){
var e,l;
if(b&&b.preventDefault&&b.handleObj)return e=b.handleObj,g(b.delegateTarget).off(e.namespace?e.origType+"."+e.namespace:e.origType,e.selector,e.handler),this;
if("object"==typeof b){
for(l in b)this.off(l,d,b[l]);
return this
}if(!1===d||"function"==typeof d)j=d,d=c;
return!1===j&&(j=f),this.each(function(){
g.event.remove(this,b,j,d)
})
},bind:function(b,c,d){
return this.on(b,null,c,d)
},unbind:function(b,c){
return this.off(b,
null,c)
},live:function(b,c,d){
return g(this.context).on(b,this.selector,c,d),this
},die:function(b,c){
return g(this.context).off(b,this.selector||"**",c),this
},delegate:function(b,c,d,j){
return this.on(c,b,d,j)
},undelegate:function(b,c,d){
return 1===arguments.length?this.off(b,"**"):this.off(c,b||"**",d)
},trigger:function(b,c){
return this.each(function(){
g.event.trigger(b,c,this)
})
},triggerHandler:function(b,c){
if(this[0])return g.event.trigger(b,c,this[0],!0)
},toggle:function(b){
var c=arguments,d=
b.guid||g.guid++,j=0,e=function(d){
var e=(g._data(this,"lastToggle"+b.guid)||0)%j;
return g._data(this,"lastToggle"+b.guid,e+1),d.preventDefault(),c[e].apply(this,arguments)||!1
};
for(e.guid=d;
j<c.length;
)c[j++].guid=d;
return this.click(e)
},hover:function(b,c){
return this.mouseenter(b).mouseleave(c||b)
}
});
g.each("blur focus focusin focusout load resize scroll unload click dblclick mousedown mouseup mousemove mouseover mouseout mouseenter mouseleave change select submit keydown keypress keyup error contextmenu".split(" "),
function(b,c){
g.fn[c]=function(b,d){
return null==d&&(d=b,b=null),0<arguments.length?this.on(c,null,b,d):this.trigger(c)
};
Sc.test(c)&&(g.event.fixHooks[c]=g.event.keyHooks);
Tc.test(c)&&(g.event.fixHooks[c]=g.event.mouseHooks)
});
var Uc=b,G=function(b,c,d,j){
d=d||[];
c=c||U;
var e,f,g,l,m=c.nodeType;
if(!b||"string"!=typeof b)return d;
if(1!==m&&9!==m)return[];
g=Ha(c);
if(!g&&!j&&(e=Vc.exec(b)))if(l=e[1])if(9===m){
f=c.getElementById(l);
if(!f||!f.parentNode)return d;
if(f.id===l)return d.push(f),d
}else{
if(c.ownerDocument&&
(f=c.ownerDocument.getElementById(l))&&Qb(c,f)&&f.id===l)return d.push(f),d
}else{
if(e[2])return ma.apply(d,na.call(c.getElementsByTagName(b),0)),d;
if((l=e[3])&&Rb&&c.getElementsByClassName)return ma.apply(d,na.call(c.getElementsByClassName(l),0)),d
}return ab(b.replace(Ia,"$1"),c,d,j,g)
},sa=function(b){
return function(c){
return"input"===c.nodeName.toLowerCase()&&c.type===b
}
},Sb=function(b){
return function(c){
var d=c.nodeName.toLowerCase();
return("input"===d||"button"===d)&&c.type===b
}
},ha=function(b){
return V(function(c){
return c=
+c,V(function(d,j){
for(var e,f=b([],d.length,c),g=f.length;
g--;
)d[e=f[g]]&&(d[e]=!(j[e]=d[e]))
})
})
},Ja=function(b,c,d){
if(b===c)return d;
for(b=b.nextSibling;
b;
){
if(b===c)return-1;
b=b.nextSibling
}return 1
},La=function(b,c){
var d,j,e,f,g,l,m;
if(g=Tb[I][b])return c?0:g.slice(0);
g=b;
l=[];
for(m=J.preFilter;
g;
){
if(!d||(j=Wc.exec(g)))j&&(g=g.slice(j[0].length)),l.push(e=[]);
d=!1;
if(j=Xc.exec(g))e.push(d=new Ub(j.shift())),g=g.slice(d.length),d.type=j[0].replace(Ia," ");
for(f in J.filter)(j=Ka[f].exec(g))&&
(!m[f]||(j=m[f](j,U,!0)))&&(e.push(d=new Ub(j.shift())),g=g.slice(d.length),d.type=f,d.matches=j);
if(!d)break
}return c?g.length:g?G.error(b):Tb(b,l).slice(0)
},cb=function(b,c,d){
var j=c.dir,e=d&&"parentNode"===c.dir,f=Yc++;
return c.first?function(c,d,f){
for(;
c=c[j];
)if(e||1===c.nodeType)return b(c,d,f)
}:function(c,d,g){
if(g)for(;
c=c[j];
){
if((e||1===c.nodeType)&&b(c,d,g))return c
}else for(var l,x=ta+" "+f+" ",m=x+bb;
c=c[j];
)if(e||1===c.nodeType){
if((l=c[I])===m)return c.sizset;
if("string"==typeof l&&
0===l.indexOf(x)){
if(c.sizset)return c
}else{
c[I]=m;
if(b(c,d,g))return c.sizset=!0,c;
c.sizset=!1
}
}
}
},db=function(b){
return 1<b.length?function(c,d,j){
for(var e=b.length;
e--;
)if(!b[e](c,d,j))return!1;
return!0
}:b[0]
},Ma=function(b,c,d,j,e){
for(var f,g=[],l=0,m=b.length,q=null!=c;
l<m;
l++)if(f=b[l])if(!d||d(f,j,e))g.push(f),q&&c.push(l);
return g
},eb=function(b,c,d,j,e,f){
return j&&!j[I]&&(j=eb(j)),e&&!e[I]&&(e=eb(e,f)),V(function(f,g,l,m){
if(!f||!e){
var q,p,r=[],s=[],n=g.length;
if(!(p=f)){
p=c||"*";
var M=
l.nodeType?[l]:l,t=[];
q=0;
for(var v=M.length;
q<v;
q++)G(p,M[q],t,f);
p=t
}M=b&&(f||!c)?Ma(p,r,b,l,m):p;
t=d?e||(f?b:n||j)?[]:g:M;
d&&d(M,t,l,m);
if(j){
p=Ma(t,s);
j(p,[],l,m);
for(l=p.length;
l--;
)if(q=p[l])t[s[l]]=!(M[s[l]]=q)
}if(f)for(l=b&&t.length;
l--;
){
if(q=t[l])f[r[l]]=!(g[r[l]]=q)
}else t=Ma(t===g?t.splice(n,t.length):t),e?e(null,g,t,m):ma.apply(g,t)
}
})
},fb=function(b){
var c,d,j,e=b.length,f=J.relative[b[0].type];
d=f||J.relative[" "];
for(var g=f?1:0,l=cb(function(b){
return b===c
},d,!0),m=cb(function(b){
return-1<
Vb.call(c,b)
},d,!0),q=[function(b,d,j){
return!f&&(j||d!==Na)||((c=d).nodeType?l(b,d,j):m(b,d,j))
}];
g<e;
g++)if(d=J.relative[b[g].type])q=[cb(db(q),d)];
else{
d=J.filter[b[g].type].apply(null,b[g].matches);
if(d[I]){
for(j=++g;
j<e&&!J.relative[b[j].type];
j++);
return eb(1<g&&db(q),1<g&&b.slice(0,g-1).join("").replace(Ia,"$1"),d,g<j&&fb(b.slice(g,j)),j<e&&fb(b=b.slice(j)),j<e&&b.join(""))
}q.push(d)
}return db(q)
},ab=function(b,c,d,j,e){
var f,g,l,m,q=La(b);
if(!j&&1===q.length){
g=q[0]=q[0].slice(0);
if(2<g.length&&
"ID"===(l=g[0]).type&&9===c.nodeType&&!e&&J.relative[g[1].type]){
c=J.find.ID(l.matches[0].replace(ia,""),c,e)[0];
if(!c)return d;
b=b.slice(g.shift().length)
}for(f=Ka.POS.test(b)?-1:g.length-1;
0<=f;
f--){
l=g[f];
if(J.relative[m=l.type])break;
if(m=J.find[m])if(j=m(l.matches[0].replace(ia,""),gb.test(g[0].type)&&c.parentNode||c,e)){
g.splice(f,1);
b=j.length&&g.join("");
if(!b)return ma.apply(d,na.call(j,0)),d;
break
}
}
}return hb(b,q)(j,c,e,d,gb.test(b)),d
},Wb=function(){

},bb,ib,J,Oa,Ha,Qb,hb,jb,ua,Na,Xb=!0,
I=("sizcache"+Math.random()).replace(".",""),Ub=String,U=Uc.document,T=U.documentElement,ta=0,Yc=0,Zc=[].pop,ma=[].push,na=[].slice,Vb=[].indexOf||function(b){
for(var c=0,d=this.length;
c<d;
c++)if(this[c]===b)return c;
return-1
},V=function(b,c){
return b[I]=null==c||c,b
},kb=function(){
var b={

},c=[];
return V(function(d,j){
return c.push(d)>J.cacheLength&&delete b[c.shift()],b[d]=j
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
}catch(d){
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
b.id=I+0;
b.innerHTML="<a name='"+I+"'></a><div name='"+I+"'></div>";
T.insertBefore(b,T.firstChild);
var c=U.getElementsByName&&
U.getElementsByName(I).length===2+U.getElementsByName(I+0).length;
return ib=!U.getElementById(I),T.removeChild(b),c
});
try{
na.call(T.childNodes,0)[0].nodeType
}catch(Pd){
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
Oa=G.getText=function(b){
var c,d="",j=0;
if(c=b.nodeType)if(1===c||9===c||11===c){
if("string"==typeof b.textContent)return b.textContent;
for(b=b.firstChild;
b;
b=
b.nextSibling)d+=Oa(b)
}else{
if(3===c||4===c)return b.nodeValue
}else for(;
c=b[j];
j++)d+=Oa(c);
return d
};
Ha=G.isXML=function(b){
return(b=b&&(b.ownerDocument||b).documentElement)?"HTML"!==b.nodeName:!1
};
Qb=G.contains=T.contains?function(b,c){
var d=9===b.nodeType?b.documentElement:b,j=c&&c.parentNode;
return b===j||!(!j||!(1===j.nodeType&&d.contains&&d.contains(j)))
}:T.compareDocumentPosition?function(b,c){
return c&&!!(b.compareDocumentPosition(c)&16)
}:function(b,c){
for(;
c=c.parentNode;
)if(c===b)return!0;

return!1
};
G.attr=function(b,c){
var d,j=Ha(b);
return j||(c=c.toLowerCase()),(d=J.attrHandle[c])?d(b):j||ed?b.getAttribute(c):(d=b.getAttributeNode(c),d?"boolean"==typeof b[c]?b[c]?c:null:d.specified?d.value:null:null)
};
J=G.selectors={
cacheLength:50,createPseudo:V,match:Ka,attrHandle:dd?{

}:{
href:function(b){
return b.getAttribute("href",2)
},type:function(b){
return b.getAttribute("type")
}
},find:{
ID:ib?function(b,c,d){
if("undefined"!==typeof c.getElementById&&!d)return(b=c.getElementById(b))&&b.parentNode?
[b]:[]
}:function(b,c,d){
if("undefined"!==typeof c.getElementById&&!d)return(c=c.getElementById(b))?c.id===b||"undefined"!==typeof c.getAttributeNode&&c.getAttributeNode("id").value===b?[c]:void 0:[]
},TAG:cd?function(b,c){
if("undefined"!==typeof c.getElementsByTagName)return c.getElementsByTagName(b)
}:function(b,c){
var d=c.getElementsByTagName(b);
if("*"===b){
for(var j,e=[],g=0;
j=d[g];
g++)1===j.nodeType&&e.push(j);
return e
}return d
},NAME:fd&&function(b,c){
if("undefined"!==typeof c.getElementsByName)return c.getElementsByName(name)
},
CLASS:Rb&&function(b,c,d){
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
if(Ka.CHILD.test(b[0]))return null;
if(b[3])b[2]=b[3];
else if(c=b[4])$c.test(c)&&(d=La(c,!0))&&(d=c.indexOf(")",c.length-d)-c.length)&&(c=c.slice(0,d),b[0]=b[0].slice(0,d)),b[2]=c;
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
var c=Yb[I][b];
return c||(c=Yb(b,RegExp("(^|[\\x20\\t\\r\\n\\f])"+b+"([\\x20\\t\\r\\n\\f]|$)"))),function(b){
return c.test(b.className||"undefined"!==typeof b.getAttribute&&b.getAttribute("class")||"")
}
},ATTR:function(b,c,d){
return function(j){
j=G.attr(j,b);
return null==j?"!="===c:c?(j+="","="===
c?j===d:"!="===c?j!==d:"^="===c?d&&0===j.indexOf(d):"*="===c?d&&-1<j.indexOf(d):"$="===c?d&&j.substr(j.length-d.length)===d:"~="===c?-1<(" "+j+" ").indexOf(d):"|="===c?j===d||j.substr(0,d.length+1)===d+"-":!1):!0
}
},CHILD:function(b,c,d,j){
return"nth"===b?function(b){
var c,e;
c=b.parentNode;
if(1===d&&0===j)return!0;
if(c){
e=0;
for(c=c.firstChild;
c&&!(1===c.nodeType&&(e++,b===c));
c=c.nextSibling);

}return e-=j,e===d||0===e%d&&0<=e/d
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
var d,j=J.pseudos[b]||J.setFilters[b.toLowerCase()]||G.error("unsupported pseudo: "+b);
return j[I]?j(c):1<j.length?(d=[b,b,"",c],J.setFilters.hasOwnProperty(b.toLowerCase())?V(function(b,d){
for(var e,g=j(b,c),f=g.length;
f--;
)e=Vb.call(b,g[f]),b[e]=!(d[e]=g[f])
}):function(b){
return j(b,0,d)
}):j
}
},pseudos:{
not:V(function(b){
var c=[],d=[],j=hb(b.replace(Ia,"$1"));

return j[I]?V(function(b,c,d,e){
e=j(b,null,e,[]);
for(var g=b.length;
g--;
)if(d=e[g])b[g]=!(c[g]=d)
}):function(b,e,g){
return c[0]=b,j(c,null,g,d),!d.pop()
}
}),has:V(function(b){
return function(c){
return 0<G(b,c).length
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
return!J.pseudos.empty(b)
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
var c,d;
return"input"===b.nodeName.toLowerCase()&&"text"===(c=b.type)&&(null==(d=b.getAttribute("type"))||d.toLowerCase()===c)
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
jb=T.compareDocumentPosition?function(b,c){
return b===c?(ua=!0,0):(!b.compareDocumentPosition||!c.compareDocumentPosition?b.compareDocumentPosition:b.compareDocumentPosition(c)&4)?-1:1
}:function(b,c){
if(b===c)return ua=
!0,0;
if(b.sourceIndex&&c.sourceIndex)return b.sourceIndex-c.sourceIndex;
var d,j,e=[],g=[];
d=b.parentNode;
j=c.parentNode;
var f=d;
if(d===j)return Ja(b,c);
if(!d)return-1;
if(!j)return 1;
for(;
f;
)e.unshift(f),f=f.parentNode;
for(f=j;
f;
)g.unshift(f),f=f.parentNode;
d=e.length;
j=g.length;
for(f=0;
f<d&&f<j;
f++)if(e[f]!==g[f])return Ja(e[f],g[f]);
return f===d?Ja(b,g[f],-1):Ja(e[f],c,1)
};
[0,0].sort(jb);
Xb=!ua;
G.uniqueSort=function(b){
var c,d=1;
ua=Xb;
b.sort(jb);
if(ua)for(;
c=b[d];
d++)c===b[d-1]&&b.splice(d--,1);

return b
};
G.error=function(b){
throw Error("Syntax error, unrecognized expression: "+b);

};
hb=G.compile=function(b,c){
var d,j=[],e=[],f=Zb[I][b];
if(!f){
c||(c=La(b));
for(d=c.length;
d--;
)f=fb(c[d]),f[I]?j.push(f):e.push(f);
var g=0<j.length,l=0<e.length,m=function(b,c,d,f,y){
var q,p,x=[],r=0,s="0",L=b&&[],n=null!=y,t=Na,M=b||l&&J.find.TAG("*",y&&c.parentNode||c),v=ta+=null==t?1:Math.E;
for(n&&(Na=c!==U&&c,bb=m.el);
null!=(y=M[s]);
s++){
if(l&&y){
for(q=0;
p=e[q];
q++)if(p(y,c,d)){
f.push(y);
break
}n&&(ta=v,bb=
++m.el)
}g&&((y=!p&&y)&&r--,b&&L.push(y))
}r+=s;
if(g&&s!==r){
for(q=0;
p=j[q];
q++)p(L,x,c,d);
if(b){
if(0<r)for(;
s--;
)!L[s]&&!x[s]&&(x[s]=Zc.call(f));
x=Ma(x)
}ma.apply(f,x);
n&&!b&&0<x.length&&1<r+j.length&&G.uniqueSort(f)
}return n&&(ta=v,Na=t),L
};
d=(m.el=0,g?V(m):m);
f=Zb(b,d)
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
ab=function(b,c,d,j,e){
if(!j&&!e&&(!W||!W.test(b))){
var f,g,l=!0,m=I;
g=c;
f=9===c.nodeType&&b;
if(1===c.nodeType&&"object"!==c.nodeName.toLowerCase()){
f=La(b);
(l=c.getAttribute("id"))?m=l.replace(hd,"\\$&"):c.setAttribute("id",m);
m="[id='"+m+"'] ";
for(g=f.length;
g--;
)f[g]=m+f[g].join("");
g=gb.test(b)&&c.parentNode||c;
f=f.join(",")
}if(f)try{
return ma.apply(d,na.call(g.querySelectorAll(f),0)),d
}catch(q){

}finally{
l||c.removeAttribute("id")
}
}return gd(b,c,d,j,e)
};
Qa&&
(aa(function(b){
ac=Qa.call(b,"div");
try{
Qa.call(b,"[test!='']:sizzle"),Pa.push("!=",lb)
}catch(c){

}
}),Pa=RegExp(Pa.join("|")),G.matchesSelector=function(b,c){
c=c.replace(id,"='$1']");
if(!Ha(b)&&!Pa.test(c)&&(!W||!W.test(c)))try{
var d=Qa.call(b,c);
if(d||ac||b.document&&11!==b.document.nodeType)return d
}catch(j){

}return 0<G(c,null,null,[b]).length
})
}J.pseudos.nth=J.pseudos.eq;
J.filters=Wb.prototype=J.pseudos;
J.setFilters=new Wb;
G.attr=g.attr;
g.find=G;
g.expr=G.selectors;
g.expr[":"]=g.expr.pseudos;
g.unique=
G.uniqueSort;
g.text=G.getText;
g.isXMLDoc=G.isXML;
g.contains=G.contains;
var jd=/Until$/,kd=/^(?:parents|prev(?:Until|All))/,tc=/^.[^:#\[\.,]*$/,bc=g.expr.match.needsContext,ld={
children:!0,contents:!0,next:!0,prev:!0
};
g.fn.extend({
find:function(b){
var c,d,j,e,f,l,m=this;
if("string"!=typeof b)return g(b).filter(function(){
c=0;
for(d=m.length;
c<d;
c++)if(g.contains(m[c],this))return!0
});
l=this.pushStack("","find",b);
c=0;
for(d=this.length;
c<d;
c++)if(j=l.length,g.find(b,this[c],l),0<c)for(e=j;
e<l.length;
e++)for(f=
0;
f<j;
f++)if(l[f]===l[e]){
l.splice(e--,1);
break
}return l
},has:function(b){
var c,d=g(b,this),j=d.length;
return this.filter(function(){
for(c=0;
c<j;
c++)if(g.contains(this,d[c]))return!0
})
},not:function(b){
return this.pushStack(j(this,b,!1),"not",b)
},filter:function(b){
return this.pushStack(j(this,b,!0),"filter",b)
},is:function(b){
return!!b&&("string"==typeof b?bc.test(b)?0<=g(b,this.context).index(this[0]):0<g.filter(b,this).length:0<this.filter(b).length)
},closest:function(b,c){
for(var d,j=0,e=this.length,
f=[],l=bc.test(b)||"string"!=typeof b?g(b,c||this.context):0;
j<e;
j++)for(d=this[j];
d&&d.ownerDocument&&d!==c&&11!==d.nodeType;
){
if(l?-1<l.index(d):g.find.matchesSelector(d,b)){
f.push(d);
break
}d=d.parentNode
}return f=1<f.length?g.unique(f):f,this.pushStack(f,"closest",b)
},index:function(b){
return b?"string"==typeof b?g.inArray(this[0],g(b)):g.inArray(b.jquery?b[0]:b,this):this[0]&&this[0].parentNode?this.prevAll().length:-1
},add:function(b,c){
var d="string"==typeof b?g(b,c):g.makeArray(b&&b.nodeType?
[b]:b),j=g.merge(this.get(),d);
return this.pushStack(n(d[0])||n(j[0])?j:g.unique(j))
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
},parentsUntil:function(b,c,d){
return g.dir(b,"parentNode",d)
},next:function(b){
return p(b,"nextSibling")
},prev:function(b){
return p(b,"previousSibling")
},nextAll:function(b){
return g.dir(b,
"nextSibling")
},prevAll:function(b){
return g.dir(b,"previousSibling")
},nextUntil:function(b,c,d){
return g.dir(b,"nextSibling",d)
},prevUntil:function(b,c,d){
return g.dir(b,"previousSibling",d)
},siblings:function(b){
return g.sibling((b.parentNode||{

}).firstChild,b)
},children:function(b){
return g.sibling(b.firstChild)
},contents:function(b){
return g.nodeName(b,"iframe")?b.contentDocument||b.contentWindow.document:g.merge([],b.childNodes)
}
},function(b,c){
g.fn[b]=function(d,j){
var e=g.map(this,c,d);
return jd.test(b)||
(j=d),j&&"string"==typeof j&&(e=g.filter(j,e)),e=1<this.length&&!ld[b]?g.unique(e):e,1<this.length&&kd.test(b)&&(e=e.reverse()),this.pushStack(e,b,X.call(arguments).join(","))
}
});
g.extend({
filter:function(b,c,d){
return d&&(b=":not("+b+")"),1===c.length?g.find.matchesSelector(c[0],b)?[c[0]]:[]:g.find.matches(b,c)
},dir:function(b,d,j){
var e=[];
for(b=b[d];
b&&9!==b.nodeType&&(j===c||1!==b.nodeType||!g(b).is(j));
)1===b.nodeType&&e.push(b),b=b[d];
return e
},sibling:function(b,c){
for(var d=[];
b;
b=b.nextSibling)1===
b.nodeType&&b!==c&&d.push(b);
return d
}
});
var sb="abbr|article|aside|audio|bdi|canvas|data|datalist|details|figcaption|figure|footer|header|hgroup|mark|meter|nav|output|progress|section|summary|time|video",md=/ jQuery\d+="(?:null|\d+)"/g,mb=/^\s+/,cc=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([\w:]+)[^>]*)\/>/gi,dc=/<([\w:]+)/,nd=/<tbody/i,od=/<|&#?\w+;
/,pd=/<(?:script|style|link)/i,qd=/<(?:script|object|embed|option|style)/i,nb=RegExp("<(?:"+sb+")[\\s/>]","i"),tb=/^(?:checkbox|radio)$/,
ec=/checked\s*(?:[^=]|=\s*.checked.)/i,rd=/\/(java|ecma)script/i,sd=/^\s*<!(?:\[CDATA\[|\-\-)|[\]\-]{
2
}>\s*$/g,S={
option:[1,"<select multiple='multiple'>","</select>"],legend:[1,"<fieldset>","</fieldset>"],thead:[1,"<table>","</table>"],tr:[2,"<table><tbody>","</tbody></table>"],td:[3,"<table><tbody><tr>","</tr></tbody></table>"],col:[2,"<table><tbody></tbody><colgroup>","</colgroup></table>"],area:[1,"<map>","</map>"],_default:[0,"",""]
},fc=m(u),ob=fc.appendChild(u.createElement("div"));
S.optgroup=
S.option;
S.tbody=S.tfoot=S.colgroup=S.caption=S.thead;
S.th=S.td;
g.support.htmlSerialize||(S._default=[1,"X<div>","</div>"]);
g.fn.extend({
text:function(b){
return g.access(this,function(b){
return b===c?g.text(this):this.empty().append((this[0]&&this[0].ownerDocument||u).createTextNode(b))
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
var c=g(this),d=c.contents();
d.length?d.wrapAll(b):c.append(b)
})
},wrap:function(b){
var c=g.isFunction(b);
return this.each(function(d){
g(this).wrapAll(c?b.call(this,d):b)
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
if(!n(this[0]))return this.domManip(arguments,!1,function(b){
this.parentNode.insertBefore(b,this)
});
if(arguments.length){
var b=g.clean(arguments);
return this.pushStack(g.merge(b,
this),"before",this.selector)
}
},after:function(){
if(!n(this[0]))return this.domManip(arguments,!1,function(b){
this.parentNode.insertBefore(b,this.nextSibling)
});
if(arguments.length){
var b=g.clean(arguments);
return this.pushStack(g.merge(this,b),"after",this.selector)
}
},remove:function(b,c){
for(var d,j=0;
null!=(d=this[j]);
j++)if(!b||g.filter(b,[d]).length)!c&&1===d.nodeType&&(g.cleanData(d.getElementsByTagName("*")),g.cleanData([d])),d.parentNode&&d.parentNode.removeChild(d);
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
var d=this[0]||{

},j=0,e=this.length;
if(b===c)return 1===d.nodeType?d.innerHTML.replace(md,""):c;
if("string"==typeof b&&!pd.test(b)&&(g.support.htmlSerialize||!nb.test(b))&&(g.support.leadingWhitespace||!mb.test(b))&&
!S[(dc.exec(b)||["",""])[1].toLowerCase()]){
b=b.replace(cc,"<$1></$2>");
try{
for(;
j<e;
j++)d=this[j]||{

},1===d.nodeType&&(g.cleanData(d.getElementsByTagName("*")),d.innerHTML=b);
d=0
}catch(f){

}
}d&&this.empty().append(b)
},null,b,arguments.length)
},replaceWith:function(b){
return n(this[0])?this.length?this.pushStack(g(g.isFunction(b)?b():b),"replaceWith",b):this:g.isFunction(b)?this.each(function(c){
var d=g(this),j=d.html();
d.replaceWith(b.call(this,c,j))
}):("string"!=typeof b&&(b=g(b).detach()),this.each(function(){
var c=
this.nextSibling,d=this.parentNode;
g(this).remove();
c?g(c).before(b):g(d).append(b)
}))
},detach:function(b){
return this.remove(b,!0)
},domManip:function(b,d,j){
b=[].concat.apply([],b);
var e,f,l,m=0,q=b[0],p=[],r=this.length;
if(!g.support.checkClone&&1<r&&"string"==typeof q&&ec.test(q))return this.each(function(){
g(this).domManip(b,d,j)
});
if(g.isFunction(q))return this.each(function(e){
var f=g(this);
b[0]=q.call(this,e,d?f.html():c);
f.domManip(b,d,j)
});
if(this[0]){
e=g.buildFragment(b,this,p);
l=e.fragment;

f=l.firstChild;
1===l.childNodes.length&&(l=f);
if(f){
d=d&&g.nodeName(f,"tr");
for(e=e.cacheable||r-1;
m<r;
m++)j.call(d&&g.nodeName(this[m],"table")?this[m].getElementsByTagName("tbody")[0]||this[m].appendChild(this[m].ownerDocument.createElement("tbody")):this[m],m===e?l:g.clone(l,!0,!0))
}l=f=null;
p.length&&g.each(p,function(b,c){
c.src?g.ajax?g.ajax({
url:c.src,type:"GET",dataType:"script",async:!1,global:!1,"throws":!0
}):g.error("no ajax"):g.globalEval((c.text||c.textContent||c.innerHTML||"").replace(sd,
""));
c.parentNode&&c.parentNode.removeChild(c)
})
}return this
}
});
g.buildFragment=function(b,d,j){
var e,f,l,m=b[0];
return d=d||u,d=!d.nodeType&&d[0]||d,d=d.ownerDocument||d,1===b.length&&"string"==typeof m&&512>m.length&&d===u&&"<"===m.charAt(0)&&!qd.test(m)&&(g.support.checkClone||!ec.test(m))&&(g.support.html5Clone||!nb.test(m))&&(f=!0,e=g.fragments[m],l=e!==c),e||(e=d.createDocumentFragment(),g.clean(b,d,e,j),f&&(g.fragments[m]=l&&e)),{
fragment:e,cacheable:f
}
};
g.fragments={

};
g.each({
appendTo:"append",
prependTo:"prepend",insertBefore:"before",insertAfter:"after",replaceAll:"replaceWith"
},function(b,c){
g.fn[b]=function(d){
var j,e=0,f=[];
d=g(d);
var l=d.length;
j=1===this.length&&this[0].parentNode;
if((null==j||j&&11===j.nodeType&&1===j.childNodes.length)&&1===l)return d[c](this[0]),this;
for(;
e<l;
e++)j=(0<e?this.clone(!0):this).get(),g(d[e])[c](j),f=f.concat(j);
return this.pushStack(f,b,d.selector)
}
});
g.extend({
clone:function(b,c,d){
var j,e,f,l;
g.support.html5Clone||g.isXMLDoc(b)||!nb.test("<"+b.nodeName+
">")?l=b.cloneNode(!0):(ob.innerHTML=b.outerHTML,ob.removeChild(l=ob.firstChild));
if((!g.support.noCloneEvent||!g.support.noCloneChecked)&&(1===b.nodeType||11===b.nodeType)&&!g.isXMLDoc(b)){
r(b,l);
j=s(b);
e=s(l);
for(f=0;
j[f];
++f)e[f]&&r(j[f],e[f])
}if(c&&(q(b,l),d)){
j=s(b);
e=s(l);
for(f=0;
j[f];
++f)q(j[f],e[f])
}return l
},clean:function(b,c,d,j){
var e,f,l,q,p,r,s,n=c===u&&fc,v=[];
if(!c||"undefined"==typeof c.createDocumentFragment)c=u;
for(e=0;
null!=(l=b[e]);
e++)if("number"==typeof l&&(l+=""),l){
if("string"==
typeof l)if(od.test(l)){
n=n||m(c);
r=c.createElement("div");
n.appendChild(r);
l=l.replace(cc,"<$1></$2>");
f=(dc.exec(l)||["",""])[1].toLowerCase();
q=S[f]||S._default;
p=q[0];
for(r.innerHTML=q[1]+l+q[2];
p--;
)r=r.lastChild;
if(!g.support.tbody){
p=nd.test(l);
q="table"===f&&!p?r.firstChild&&r.firstChild.childNodes:"<table>"===q[1]&&!p?r.childNodes:[];
for(f=q.length-1;
0<=f;
--f)g.nodeName(q[f],"tbody")&&!q[f].childNodes.length&&q[f].parentNode.removeChild(q[f])
}!g.support.leadingWhitespace&&mb.test(l)&&r.insertBefore(c.createTextNode(mb.exec(l)[0]),
r.firstChild);
l=r.childNodes;
r.parentNode.removeChild(r)
}else l=c.createTextNode(l);
l.nodeType?v.push(l):g.merge(v,l)
}r&&(l=r=n=null);
if(!g.support.appendChecked)for(e=0;
null!=(l=v[e]);
e++)g.nodeName(l,"input")?t(l):"undefined"!=typeof l.getElementsByTagName&&g.grep(l.getElementsByTagName("input"),t);
if(d){
b=function(b){
if(!b.type||rd.test(b.type))return j?j.push(b.parentNode?b.parentNode.removeChild(b):b):d.appendChild(b)
};
for(e=0;
null!=(l=v[e]);
e++)if(!g.nodeName(l,"script")||!b(l))d.appendChild(l),
"undefined"!=typeof l.getElementsByTagName&&(s=g.grep(g.merge([],l.getElementsByTagName("script")),b),v.splice.apply(v,[e+1,0].concat(s)),e+=s.length)
}return v
},cleanData:function(b,c){
for(var d,j,e,f,l=0,m=g.expando,q=g.cache,p=g.support.deleteExpando,r=g.event.special;
null!=(e=b[l]);
l++)if(c||g.acceptData(e))if(d=(j=e[m])&&q[j]){
if(d.events)for(f in d.events)r[f]?g.event.remove(e,f):g.removeEvent(e,f,d.handle);
q[j]&&(delete q[j],p?delete e[m]:e.removeAttribute?e.removeAttribute(m):e[m]=null,g.deletedIds.push(j))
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
function b(c,d){
return new b.fn.init(c,
d)
}g.extend(!0,b,this);
b.superclass=this;
b.fn=b.prototype=this();
b.fn.constructor=b;
b.sub=this.sub;
b.fn.init=function(d,j){
return j&&j instanceof g&&!(j instanceof b)&&(j=b(j)),g.fn.init.call(this,d,j,c)
};
b.fn.init.prototype=b.fn;
var c=b(u);
return b
};
var N,ka,la,pb=/alpha\([^)]*\)/i,td=/opacity=([^)]*)/,ud=/^(top|right|bottom|left)$/,vd=/^(none|table(?!-c[ea]).+)/,gc=/^margin/,uc=RegExp("^("+Ba+")(.*)$","i"),va=RegExp("^("+Ba+")(?!px)[a-z%]+$","i"),wd=RegExp("^([-+])=("+Ba+")","i"),Ua={

},xd={
position:"absolute",
visibility:"hidden",display:"block"
},hc={
letterSpacing:0,fontWeight:400
},da=["Top","Right","Bottom","Left"],ub=["Webkit","O","Moz","ms"],yd=g.fn.toggle;
g.fn.extend({
css:function(b,d){
return g.access(this,function(b,d,j){
return j!==c?g.style(b,d,j):g.css(b,d)
},b,d,1<arguments.length)
},show:function(){
return E(this,!0)
},hide:function(){
return E(this)
},toggle:function(b,c){
var d="boolean"==typeof b;
return g.isFunction(b)&&g.isFunction(c)?yd.apply(this,arguments):this.each(function(){
(d?b:B(this))?g(this).show():
g(this).hide()
})
}
});
g.extend({
cssHooks:{
opacity:{
get:function(b,c){
if(c){
var d=N(b,"opacity");
return""===d?"1":d
}
}
}
},cssNumber:{
fillOpacity:!0,fontWeight:!0,lineHeight:!0,opacity:!0,orphans:!0,widows:!0,zIndex:!0,zoom:!0
},cssProps:{
"float":g.support.cssFloat?"cssFloat":"styleFloat"
},style:function(b,d,j,e){
if(b&&!(3===b.nodeType||8===b.nodeType||!b.style)){
var f,l,m,q=g.camelCase(d),p=b.style;
d=g.cssProps[q]||(g.cssProps[q]=v(p,q));
m=g.cssHooks[d]||g.cssHooks[q];
if(j===c)return m&&"get"in m&&(f=m.get(b,
!1,e))!==c?f:p[d];
l=typeof j;
"string"===l&&(f=wd.exec(j))&&(j=(f[1]+1)*f[2]+parseFloat(g.css(b,d)),l="number");
if(!(null==j||"number"===l&&isNaN(j)))if("number"===l&&!g.cssNumber[q]&&(j+="px"),!m||!("set"in m)||(j=m.set(b,j,e))!==c)try{
p[d]=j
}catch(r){

}
}
},css:function(b,d,j,e){
var f,l,m,q=g.camelCase(d);
return d=g.cssProps[q]||(g.cssProps[q]=v(b.style,q)),m=g.cssHooks[d]||g.cssHooks[q],m&&"get"in m&&(f=m.get(b,!0,e)),f===c&&(f=N(b,d)),"normal"===f&&d in hc&&(f=hc[d]),j||e!==c?(l=parseFloat(f),j||
g.isNumeric(l)?l||0:f):f
},swap:function(b,c,d){
var j,e={

};
for(j in c)e[j]=b.style[j],b.style[j]=c[j];
d=d.call(b);
for(j in c)b.style[j]=e[j];
return d
}
});
b.getComputedStyle?N=function(c,d){
var j,e,f,l,m=b.getComputedStyle(c,null),q=c.style;
return m&&(j=m[d],""===j&&!g.contains(c.ownerDocument,c)&&(j=g.style(c,d)),va.test(j)&&gc.test(d)&&(e=q.width,f=q.minWidth,l=q.maxWidth,q.minWidth=q.maxWidth=q.width=j,j=m.width,q.width=e,q.minWidth=f,q.maxWidth=l)),j
}:u.documentElement.currentStyle&&(N=function(b,
c){
var d,j,e=b.currentStyle&&b.currentStyle[c],f=b.style;
return null==e&&f&&f[c]&&(e=f[c]),va.test(e)&&!ud.test(c)&&(d=f.left,j=b.runtimeStyle&&b.runtimeStyle.left,j&&(b.runtimeStyle.left=b.currentStyle.left),f.left="fontSize"===c?"1em":e,e=f.pixelLeft+"px",f.left=d,j&&(b.runtimeStyle.left=j)),""===e?"auto":e
});
g.each(["height","width"],function(b,c){
g.cssHooks[c]={
get:function(b,d,j){
if(d)return 0===b.offsetWidth&&vd.test(N(b,"display"))?g.swap(b,xd,function(){
return Y(b,c,j)
}):Y(b,c,j)
},set:function(b,
d,j){
return A(b,d,j?C(b,c,j,g.support.boxSizing&&"border-box"===g.css(b,"boxSizing")):0)
}
}
});
g.support.opacity||(g.cssHooks.opacity={
get:function(b,c){
return td.test((c&&b.currentStyle?b.currentStyle.filter:b.style.filter)||"")?0.01*parseFloat(RegExp.$1)+"":c?"1":""
},set:function(b,c){
var d=b.style,j=b.currentStyle,e=g.isNumeric(c)?"alpha(opacity="+100*c+")":"",f=j&&j.filter||d.filter||"";
d.zoom=1;
if(!(1<=c&&""===g.trim(f.replace(pb,""))&&d.removeAttribute&&(d.removeAttribute("filter"),j&&!j.filter)))d.filter=
pb.test(f)?f.replace(pb,e):f+" "+e
}
});
g(function(){
g.support.reliableMarginRight||(g.cssHooks.marginRight={
get:function(b,c){
return g.swap(b,{
display:"inline-block"
},function(){
if(c)return N(b,"marginRight")
})
}
});
!g.support.pixelPosition&&g.fn.position&&g.each(["top","left"],function(b,c){
g.cssHooks[c]={
get:function(b,d){
if(d){
var j=N(b,c);
return va.test(j)?g(b).position()[c]+"px":j
}
}
}
})
});
g.expr&&g.expr.filters&&(g.expr.filters.hidden=function(b){
return 0===b.offsetWidth&&0===b.offsetHeight||!g.support.reliableHiddenOffsets&&
"none"===(b.style&&b.style.display||N(b,"display"))
},g.expr.filters.visible=function(b){
return!g.expr.filters.hidden(b)
});
g.each({
margin:"",padding:"",border:"Width"
},function(b,c){
g.cssHooks[b+c]={
expand:function(d){
var j="string"==typeof d?d.split(" "):[d],e={

};
for(d=0;
4>d;
d++)e[b+da[d]+c]=j[d]||j[d-2]||j[0];
return e
}
};
gc.test(b)||(g.cssHooks[b+c].set=A)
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
var d=g(this).val();
return null==d?null:g.isArray(d)?g.map(d,function(b){
return{
name:c.name,value:b.replace(ic,"\r\n")
}
}):{
name:c.name,value:d.replace(ic,"\r\n")
}
}).get()
}
});

g.param=function(b,d){
var j,e=[],f=function(b,c){
c=g.isFunction(c)?c():null==c?"":c;
e[e.length]=encodeURIComponent(b)+"="+encodeURIComponent(c)
};
d===c&&(d=g.ajaxSettings&&g.ajaxSettings.traditional);
if(g.isArray(b)||b.jquery&&!g.isPlainObject(b))g.each(b,function(){
f(this.name,this.value)
});
else for(j in b)F(j,b[j],d,f);
return e.join("&").replace(zd,"+")
};
var oa,ja,Cd=/#.*$/,Dd=/^(.*?):[ \t]*([^\r\n]*)\r?$/mg,Ed=/^(?:GET|HEAD)$/,Fd=/^\/\//,jc=/\?/,Gd=/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi,
Hd=/([?&])_=[^&]*/,kc=/^([\w\+\.\-]+:)(?:\/\/([^\/?#:]*)(?::(\d+)|)|)/,lc=g.fn.load,Va={

},mc={

},nc=["*/"]+["*"];
try{
ja=xc.href
}catch(Qd){
ja=u.createElement("a"),ja.href="",ja=ja.href
}oa=kc.exec(ja.toLowerCase())||[];
g.fn.load=function(b,d,j){
if("string"!=typeof b&&lc)return lc.apply(this,arguments);
if(!this.length)return this;
var e,f,l,m=this,q=b.indexOf(" ");
return 0<=q&&(e=b.slice(q,b.length),b=b.slice(0,q)),g.isFunction(d)?(j=d,d=c):d&&"object"==typeof d&&(f="POST"),g.ajax({
url:b,type:f,dataType:"html",
data:d,complete:function(b,c){
j&&m.each(j,l||[b.responseText,c,b])
}
}).done(function(b){
l=arguments;
m.html(e?g("<div>").append(b.replace(Gd,"")).find(e):b)
}),this
};
g.each("ajaxStart ajaxStop ajaxComplete ajaxError ajaxSuccess ajaxSend".split(" "),function(b,c){
g.fn[c]=function(b){
return this.on(c,b)
}
});
g.each(["get","post"],function(b,d){
g[d]=function(b,j,e,f){
return g.isFunction(j)&&(f=f||e,e=j,j=c),g.ajax({
type:d,url:b,data:j,success:e,dataType:f
})
}
});
g.extend({
getScript:function(b,d){
return g.get(b,
c,d,"script")
},getJSON:function(b,c,d){
return g.get(b,c,d,"json")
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
},ajaxPrefilter:vb(Va),ajaxTransport:vb(mc),ajax:function(b,d){
function j(b,d,l,p){
var s,y,x,L,M,P=d;
if(2!==E){
E=2;
q&&clearTimeout(q);
m=c;
f=p||"";
D.readyState=0<b?4:0;
if(l){
L=n;
p=D;
var R,A,C,H,J=L.contents,I=L.dataTypes,K=L.responseFields;
for(A in K)A in l&&(p[K[A]]=l[A]);
for(;
"*"===I[0];
)I.shift(),
R===c&&(R=L.mimeType||p.getResponseHeader("content-type"));
if(R)for(A in J)if(J[A]&&J[A].test(R)){
I.unshift(A);
break
}if(I[0]in l)C=I[0];
else{
for(A in l){
if(!I[0]||L.converters[A+" "+I[0]]){
C=A;
break
}H||(H=A)
}C=C||H
}L=l=C?(C!==I[0]&&I.unshift(C),l[C]):void 0
}if(200<=b&&300>b||304===b)if(n.ifModified&&(M=D.getResponseHeader("Last-Modified"),M&&(g.lastModified[e]=M),M=D.getResponseHeader("Etag"),M&&(g.etag[e]=M)),304===b)P="notmodified",s=!0;
else{
var F;
a:{
s=n;
y=L;
var N,P=s.dataTypes.slice();
l=P[0];
R=
{

};
A=0;
s.dataFilter&&(y=s.dataFilter(y,s.dataType));
if(P[1])for(F in s.converters)R[F.toLowerCase()]=s.converters[F];
for(;
x=P[++A];
)if("*"!==x){
if("*"!==l&&l!==x){
F=R[l+" "+x]||R["* "+x];
if(!F)for(N in R)if(M=N.split(" "),M[1]===x&&(F=R[l+" "+M[0]]||R["* "+M[0]])){
!0===F?F=R[N]:!0!==R[N]&&(x=M[0],P.splice(A--,0,x));
break
}if(!0!==F)if(F&&s["throws"])y=F(y);
else try{
y=F(y)
}catch(O){
F={
state:"parsererror",error:F?O:"No conversion from "+l+" to "+x
};
break a
}
}l=x
}F={
state:"success",data:y
}
}s=F;
P=s.state;

y=s.data;
x=s.error;
s=!x
}else if(x=P,!P||b)P="error",0>b&&(b=0);
D.status=b;
D.statusText=(d||P)+"";
s?u.resolveWith(t,[y,P,D]):u.rejectWith(t,[D,P,x]);
D.statusCode(G);
G=c;
r&&v.trigger("ajax"+(s?"Success":"Error"),[D,n,s?y:x]);
B.fireWith(t,[D,P]);
r&&(v.trigger("ajaxComplete",[D,n]),--g.active||g.event.trigger("ajaxStop"))
}
}"object"==typeof b&&(d=b,b=c);
d=d||{

};
var e,f,l,m,q,p,r,s,n=g.ajaxSetup({

},d),t=n.context||n,v=t!==n&&(t.nodeType||t instanceof g)?g(t):g.event,u=g.Deferred(),B=g.Callbacks("once memory"),
G=n.statusCode||{

},A={

},C={

},E=0,H="canceled",D={
readyState:0,setRequestHeader:function(b,c){
if(!E){
var d=b.toLowerCase();
b=C[d]=C[d]||b;
A[b]=c
}return this
},getAllResponseHeaders:function(){
return 2===E?f:null
},getResponseHeader:function(b){
var d;
if(2===E){
if(!l)for(l={

};
d=Dd.exec(f);
)l[d[1].toLowerCase()]=d[2];
d=l[b.toLowerCase()]
}return d===c?null:d
},overrideMimeType:function(b){
return E||(n.mimeType=b),this
},abort:function(b){
return b=b||H,m&&m.abort(b),j(0,b),this
}
};
u.promise(D);
D.success=D.done;

D.error=D.fail;
D.complete=B.add;
D.statusCode=function(b){
if(b){
var c;
if(2>E)for(c in b)G[c]=[G[c],b[c]];
else c=b[D.status],D.always(c)
}return this
};
n.url=((b||n.url)+"").replace(Cd,"").replace(Fd,oa[1]+"//");
n.dataTypes=g.trim(n.dataType||"*").toLowerCase().split(ea);
null==n.crossDomain&&(p=kc.exec(n.url.toLowerCase())||!1,n.crossDomain=p&&p.join(":")+(p[3]?"":"http:"===p[1]?80:443)!==oa.join(":")+(oa[3]?"":"http:"===oa[1]?80:443));
n.data&&n.processData&&"string"!=typeof n.data&&(n.data=g.param(n.data,
n.traditional));
wa(Va,n,d,D);
if(2===E)return D;
r=n.global;
n.type=n.type.toUpperCase();
n.hasContent=!Ed.test(n.type);
r&&0===g.active++&&g.event.trigger("ajaxStart");
if(!n.hasContent&&(n.data&&(n.url+=(jc.test(n.url)?"&":"?")+n.data,delete n.data),e=n.url,!1===n.cache)){
p=g.now();
var J=n.url.replace(Hd,"$1_="+p);
n.url=J+(J===n.url?(jc.test(n.url)?"&":"?")+"_="+p:"")
}(n.data&&n.hasContent&&!1!==n.contentType||d.contentType)&&D.setRequestHeader("Content-Type",n.contentType);
n.ifModified&&(e=e||n.url,
g.lastModified[e]&&D.setRequestHeader("If-Modified-Since",g.lastModified[e]),g.etag[e]&&D.setRequestHeader("If-None-Match",g.etag[e]));
D.setRequestHeader("Accept",n.dataTypes[0]&&n.accepts[n.dataTypes[0]]?n.accepts[n.dataTypes[0]]+("*"!==n.dataTypes[0]?", "+nc+";
 q=0.01":""):n.accepts["*"]);
for(s in n.headers)D.setRequestHeader(s,n.headers[s]);
if(!n.beforeSend||!1!==n.beforeSend.call(t,D,n)&&2!==E){
H="abort";
for(s in{
success:1,error:1,complete:1
})D[s](n[s]);
if(m=wa(mc,n,d,D)){
D.readyState=1;
r&&v.trigger("ajaxSend",
[D,n]);
n.async&&0<n.timeout&&(q=setTimeout(function(){
D.abort("timeout")
},n.timeout));
try{
E=1,m.send(A,j)
}catch(I){
if(2>E)j(-1,I);
else throw I;

}
}else j(-1,"No Transport");
return D
}return D.abort()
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
g.ajaxPrefilter("json jsonp",function(d,j,e){
var f,l,m,q=d.data,p=d.url,r=!1!==d.jsonp,n=r&&Sa.test(p),
s=r&&!n&&"string"==typeof q&&!(d.contentType||"").indexOf("application/x-www-form-urlencoded")&&Sa.test(q);
if("jsonp"===d.dataTypes[0]||n||s)return f=d.jsonpCallback=g.isFunction(d.jsonpCallback)?d.jsonpCallback():d.jsonpCallback,l=b[f],n?d.url=p.replace(Sa,"$1"+f):s?d.data=q.replace(Sa,"$1"+f):r&&(d.url+=(Id.test(p)?"&":"?")+d.jsonp+"="+f),d.converters["script json"]=function(){
return m||g.error(f+" was not called"),m[0]
},d.dataTypes[0]="json",b[f]=function(){
m=arguments
},e.always(function(){
b[f]=
l;
d[f]&&(d.jsonpCallback=j.jsonpCallback,oc.push(f));
m&&g.isFunction(l)&&l(m[0]);
m=l=c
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
var d,j=
u.head||u.getElementsByTagName("head")[0]||u.documentElement;
return{
send:function(e,f){
d=u.createElement("script");
d.async="async";
b.scriptCharset&&(d.charset=b.scriptCharset);
d.src=b.url;
d.onload=d.onreadystatechange=function(b,e){
if(e||!d.readyState||/loaded|complete/.test(d.readyState))d.onload=d.onreadystatechange=null,j&&d.parentNode&&j.removeChild(d),d=c,e||f(200,"success")
};
j.insertBefore(d,j.firstChild)
},abort:function(){
d&&d.onload(0,1)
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
}catch(d){

}c=void 0
}return c
}:xb;
var rb=g.ajaxSettings.xhr();
g.extend(g.support,{
ajax:!!rb,cors:!!rb&&"withCredentials"in rb
});
g.support.ajax&&g.ajaxTransport(function(d){
if(!d.crossDomain||g.support.cors){
var j;
return{
send:function(e,f){
var l,m,q=d.xhr();
d.username?q.open(d.type,d.url,d.async,d.username,d.password):q.open(d.type,d.url,d.async);
if(d.xhrFields)for(m in d.xhrFields)q[m]=
d.xhrFields[m];
d.mimeType&&q.overrideMimeType&&q.overrideMimeType(d.mimeType);
!d.crossDomain&&!e["X-Requested-With"]&&(e["X-Requested-With"]="XMLHttpRequest");
try{
for(m in e)q.setRequestHeader(m,e[m])
}catch(p){

}q.send(d.hasContent&&d.data||null);
j=function(b,e){
var m,p,r,n,s;
try{
if(j&&(e||4===q.readyState))if(j=c,l&&(q.onreadystatechange=g.noop,qb&&delete pa[l]),e)4!==q.readyState&&q.abort();
else{
m=q.status;
r=q.getAllResponseHeaders();
n={

};
(s=q.responseXML)&&s.documentElement&&(n.xml=s);
try{
n.text=
q.responseText
}catch(t){

}try{
p=q.statusText
}catch(v){
p=""
}!m&&d.isLocal&&!d.crossDomain?m=n.text?200:404:1223===m&&(m=204)
}
}catch(L){
e||f(-1,L)
}n&&f(m,p,n,r)
};
d.async?4===q.readyState?setTimeout(j,0):(l=++Kd,qb&&(pa||(pa={

},g(b).unload(qb)),pa[l]=j),q.onreadystatechange=j):j()
},abort:function(){
j&&j(0,1)
}
}
}
});
var xa,Ta,Ld=/^(?:toggle|show|hide)$/,Md=RegExp("^(?:([-+])=|)("+Ba+")([a-z%]*)$","i"),Nd=/queueHooks$/,ya=[function(b,c,d){
var j,e,f,l,m,q,p=this,r=b.style,n={

},s=[],t=b.nodeType&&B(b);
d.queue||
(m=g._queueHooks(b,"fx"),null==m.unqueued&&(m.unqueued=0,q=m.empty.fire,m.empty.fire=function(){
m.unqueued||q()
}),m.unqueued++,p.always(function(){
p.always(function(){
m.unqueued--;
g.queue(b,"fx").length||m.empty.fire()
})
}));
1===b.nodeType&&("height"in c||"width"in c)&&(d.overflow=[r.overflow,r.overflowX,r.overflowY],"inline"===g.css(b,"display")&&"none"===g.css(b,"float")&&(!g.support.inlineBlockNeedsLayout||"inline"===ca(b.nodeName)?r.display="inline-block":r.zoom=1));
d.overflow&&(r.overflow="hidden",
g.support.shrinkWrapBlocks||p.done(function(){
r.overflow=d.overflow[0];
r.overflowX=d.overflow[1];
r.overflowY=d.overflow[2]
}));
for(j in c)e=c[j],Ld.exec(e)&&(delete c[j],e!==(t?"hide":"show")&&s.push(j));
if(e=s.length){
f=g._data(b,"fxshow")||g._data(b,"fxshow",{

});
t?g(b).show():p.done(function(){
g(b).hide()
});
p.done(function(){
var c;
g.removeData(b,"fxshow",!0);
for(c in n)g.style(b,c,n[c])
});
for(j=0;
j<e;
j++)c=s[j],l=p.createTween(c,t?f[c]:0),n[c]=f[c]||g.style(b,c),c in f||(f[c]=l.start,t&&(l.end=l.start,
l.start="width"===c||"height"===c?1:0))
}
}],qa={
"*":[function(b,c){
var d,j,e=this.createTween(b,c),f=Md.exec(c),l=e.cur(),m=+l||0,q=1,p=20;
if(f){
d=+f[2];
j=f[3]||(g.cssNumber[b]?"":"px");
if("px"!==j&&m){
m=g.css(e.elem,b,!0)||d||1;
do q=q||".5",m/=q,g.style(e.elem,b,m+j);
while(q!==(q=e.cur()/l)&&1!==q&&--p)
}e.unit=j;
e.start=m;
e.end=f[1]?m+(f[1]+1)*d:d
}return e
}]
};
g.Animation=g.extend(zb,{
tweener:function(b,c){
g.isFunction(b)?(c=b,b=["*"]):b=b.split(" ");
for(var d,j=0,e=b.length;
j<e;
j++)d=b[j],qa[d]=qa[d]||
[],qa[d].unshift(c)
},prefilter:function(b,c){
c?ya.unshift(b):ya.push(b)
}
});
g.Tween=O;
O.prototype={
constructor:O,init:function(b,c,d,j,e,f){
this.elem=b;
this.prop=d;
this.easing=e||"swing";
this.options=c;
this.start=this.now=this.cur();
this.end=j;
this.unit=f||(g.cssNumber[d]?"":"px")
},cur:function(){
var b=O.propHooks[this.prop];
return b&&b.get?b.get(this):O.propHooks._default.get(this)
},run:function(b){
var c,d=O.propHooks[this.prop];
return this.options.duration?this.pos=c=g.easing[this.easing](b,this.options.duration*
b,0,1,this.options.duration):this.pos=c=b,this.now=(this.end-this.start)*c+this.start,this.options.step&&this.options.step.call(this.elem,this.now,this),d&&d.set?d.set(this):O.propHooks._default.set(this),this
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
var d=g.fn[c];
g.fn[c]=function(j,e,f){
return null==j||"boolean"==typeof j||!b&&g.isFunction(j)&&g.isFunction(e)?d.apply(this,arguments):this.animate(za(c,!0),j,e,f)
}
});
g.fn.extend({
fadeTo:function(b,c,d,j){
return this.filter(B).css("opacity",
0).show().end().animate({
opacity:c
},b,d,j)
},animate:function(b,c,d,j){
var e=g.isEmptyObject(b),f=g.speed(c,d,j);
c=function(){
var c=zb(this,g.extend({

},b),f);
e&&c.stop(!0)
};
return e||!1===f.queue?this.each(c):this.queue(f.queue,c)
},stop:function(b,d,j){
var e=function(b){
var c=b.stop;
delete b.stop;
c(j)
};
return"string"!=typeof b&&(j=d,d=b,b=c),d&&!1!==b&&this.queue(b||"fx",[]),this.each(function(){
var c=!0,d=null!=b&&b+"queueHooks",f=g.timers,l=g._data(this);
if(d)l[d]&&l[d].stop&&e(l[d]);
else for(d in l)l[d]&&
l[d].stop&&Nd.test(d)&&e(l[d]);
for(d=f.length;
d--;
)f[d].elem===this&&(null==b||f[d].queue===b)&&(f[d].anim.stop(j),c=!1,f.splice(d,1));
(c||!j)&&g.dequeue(this,b)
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
g.fn[b]=function(b,d,j){
return this.animate(c,b,d,j)
}
});
g.speed=function(b,c,d){
var j=b&&"object"==typeof b?g.extend({

},b):{
complete:d||!d&&c||g.isFunction(b)&&b,duration:b,
easing:d&&c||c&&!g.isFunction(c)&&c
};
j.duration=g.fx.off?0:"number"==typeof j.duration?j.duration:j.duration in g.fx.speeds?g.fx.speeds[j.duration]:g.fx.speeds._default;
if(null==j.queue||!0===j.queue)j.queue="fx";
return j.old=j.complete,j.complete=function(){
g.isFunction(j.old)&&j.old.call(this);
j.queue&&g.dequeue(this,j.queue)
},j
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
d=0;
d<c.length;
d++)b=c[d],!b()&&c[d]===b&&c.splice(d--,1);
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
var d,j,e,f,l,m,q,p={
top:0,left:0
},r=this[0],n=r&&r.ownerDocument;
if(n)return(j=n.body)===r?g.offset.bodyOffset(r):(d=n.documentElement,g.contains(d,r)?("undefined"!=typeof r.getBoundingClientRect&&(p=r.getBoundingClientRect()),e=Ab(n),f=d.clientTop||j.clientTop||0,l=d.clientLeft||j.clientLeft||0,m=e.pageYOffset||d.scrollTop,q=e.pageXOffset||d.scrollLeft,{
top:p.top+m-f,left:p.left+q-l
}):p)
};
g.offset={
bodyOffset:function(b){
var c=b.offsetTop,
d=b.offsetLeft;
return g.support.doesNotIncludeMarginInBodyOffset&&(c+=parseFloat(g.css(b,"marginTop"))||0,d+=parseFloat(g.css(b,"marginLeft"))||0),{
top:c,left:d
}
},setOffset:function(b,c,d){
var j=g.css(b,"position");
"static"===j&&(b.style.position="relative");
var e=g(b),f=e.offset(),l=g.css(b,"top"),m=g.css(b,"left"),q={

},p={

},r,n;
("absolute"===j||"fixed"===j)&&-1<g.inArray("auto",[l,m])?(p=e.position(),r=p.top,n=p.left):(r=parseFloat(l)||0,n=parseFloat(m)||0);
g.isFunction(c)&&(c=c.call(b,d,f));
null!=
c.top&&(q.top=c.top-f.top+r);
null!=c.left&&(q.left=c.left-f.left+n);
"using"in c?c.using.call(b,q):e.css(q)
}
};
g.fn.extend({
position:function(){
if(this[0]){
var b=this[0],c=this.offsetParent(),d=this.offset(),j=pc.test(c[0].nodeName)?{
top:0,left:0
}:c.offset();
return d.top-=parseFloat(g.css(b,"marginTop"))||0,d.left-=parseFloat(g.css(b,"marginLeft"))||0,j.top+=parseFloat(g.css(c[0],"borderTopWidth"))||0,j.left+=parseFloat(g.css(c[0],"borderLeftWidth"))||0,{
top:d.top-j.top,left:d.left-j.left
}
}
},offsetParent:function(){
return this.map(function(){
for(var b=
this.offsetParent||u.body;
b&&!pc.test(b.nodeName)&&"static"===g.css(b,"position");
)b=b.offsetParent;
return b||u.body
})
}
});
g.each({
scrollLeft:"pageXOffset",scrollTop:"pageYOffset"
},function(b,d){
var j=/Y/.test(d);
g.fn[b]=function(e){
return g.access(this,function(b,e,f){
var l=Ab(b);
if(f===c)return l?d in l?l[d]:l.document.documentElement[e]:b[e];
l?l.scrollTo(j?g(l).scrollLeft():f,j?f:g(l).scrollTop()):b[e]=f
},b,e,arguments.length,null)
}
});
g.each({
Height:"height",Width:"width"
},function(b,d){
g.each({
padding:"inner"+
b,content:d,"":"outer"+b
},function(j,e){
g.fn[e]=function(e,f){
var l=arguments.length&&(j||"boolean"!=typeof e),m=j||(!0===e||!0===f?"margin":"border");
return g.access(this,function(d,j,e){
var f;
return g.isWindow(d)?d.document.documentElement["client"+b]:9===d.nodeType?(f=d.documentElement,Math.max(d.body["scroll"+b],f["scroll"+b],d.body["offset"+b],f["offset"+b],f["client"+b])):e===c?g.css(d,j,e,m):g.style(d,j,e,m)
},d,l?e:c,l,null)
}
})
});
b.jQuery=b.$=g;
"function"==typeof define&&define.amd&&define.amd.jQuery&&
define("jquery",[],function(){
return g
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
var c,d=this.settings.flashMediaElement,e,f={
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
for(e in f)b=document.createElement("param"),b.setAttribute("name",e),b.setAttribute("value",f[e]),l.appendChild(b);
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
for(e in f)c.setAttribute(e,f[e]);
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
for(var f in d)if(e>=d[f].start&&e<=
d[f].end){
b=f;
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
d,e,f=0,l=c.length;
f<l;
f++)if(e=c[f].e,c[f].m.length&&"object"===typeof c[f].m)for(var n=0,p=c[f].m.length;
n<p;
n++)if(d=c[f].m[n],""!==b.canPlayType(d)){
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
}catch(j){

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
var e=b[c],f=e.match(/\.([^\.]*)$/)[1];

if(f&&this.codecs[f])return e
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
d.ctx||p();
if("undefined"!==typeof b&&0<=b&&1>=b){
d._volume=b;
if(d._muted)return d;

d.usingWebAudio&&(d.masterGain.gain.value=b);
for(var e=0;
e<d._howls.length;
e++)if(!d._howls[e]._webAudio)for(var f=d._howls[e]._getSoundIds(),l=0;
l<f.length;
l++){
var n=d._howls[e]._soundById(f[l]);
n&&n._node&&(n._node.volume=n._volume*b)
}return d
}return d._volume
},mute:function(b){
var d=this||c;
d.ctx||p();
d._muted=b;
d.usingWebAudio&&(d.masterGain.gain.value=b?0:d._volume);
for(var e=0;
e<d._howls.length;
e++)if(!d._howls[e]._webAudio)for(var f=d._howls[e]._getSoundIds(),l=0;
l<f.length;
l++){
var n=d._howls[e]._soundById(f[l]);

n&&n._node&&(n._node.muted=b?!0:n._muted)
}return d
},unload:function(){
for(var b=this||c,d=b._howls.length-1;
0<=d;
d--)b._howls[d].unload();
b.usingWebAudio&&b.ctx&&"undefined"!==typeof b.ctx.close&&(b.ctx.close(),b.ctx=null,p());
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
}catch(e){
b.noAudio=!0
}else b.noAudio=!0;
try{
d=new Audio,d.muted&&(b.noAudio=!0)
}catch(f){

}b.noAudio||b._setupCodecs();
return b
},_setupCodecs:function(){
var b=this||c,d=null;
try{
d="undefined"!==typeof Audio?new Audio:null
}catch(e){
return b
}if(!d||"function"!==typeof d.canPlayType)return b;
var f=d.canPlayType("audio/mpeg;
").replace(/^no$/,""),l=b._navigator&&b._navigator.userAgent.match(/OPR\/([0-6].)/g),l=l&&33>parseInt(l[0].split("/")[1],10);
b._codecs={
mp3:!(l||!f&&!d.canPlayType("audio/mp3;
").replace(/^no$/,
"")),mpeg:!!f,opus:!!d.canPlayType('audio/ogg;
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
b._navigator.userAgent),e=!!("ontouchend"in window||b._navigator&&0<b._navigator.maxTouchPoints||b._navigator&&0<b._navigator.msMaxTouchPoints);
if(!b._mobileEnabled&&b.ctx&&(d||e)){
b._mobileEnabled=!1;
!b._mobileUnloaded&&44100!==b.ctx.sampleRate&&(b._mobileUnloaded=!0,b.unload());
b._scratchBuffer=b.ctx.createBuffer(1,1,22050);
var f=function(){
var c=b.ctx.createBufferSource();
c.buffer=b._scratchBuffer;
c.connect(b.ctx.destination);
"undefined"===typeof c.start?c.noteOn(0):c.start(0);
c.onended=function(){
c.disconnect(0);

b._mobileEnabled=!0;
b.mobileAutoEnable=!1;
document.removeEventListener("touchend",f,!0)
}
};
document.addEventListener("touchend",f,!0);
return b
}
},_autoSuspend:function(){
var b=this;
if(b.autoSuspend&&b.ctx&&"undefined"!==typeof b.ctx.suspend&&c.usingWebAudio){
for(var d=0;
d<b._howls.length;
d++)if(b._howls[d]._webAudio)for(var e=0;
e<b._howls[d]._sounds.length;
e++)if(!b._howls[d]._sounds[e]._paused)return b;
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
c.ctx||p();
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
var q,p;
if(this._format&&this._format[d])q=this._format[d];
else{
p=this._src[d];
if("string"!==typeof p){
this._emit("loaderror",null,"Non-string found in selected audio sources - ignoring.");
continue
}(q=/^data:audio\/([^;
,]+);
/i.exec(p))||(q=/\.([^.]+)$/.exec(p.split("?",1)[0]));
q&&(q=q[1].toLowerCase())
}if(c.codecs(q)){
b=this._src[d];
break
}
}if(b){
this._src=b;
this._state="loading";
"https:"===window.location.protocol&&
"http:"===b.slice(0,5)&&(this._html5=!0,this._webAudio=!1);
new e(this);
if(this._webAudio){
var s=this,t=s._src;
if(f[t])s._duration=f[t].duration,n(s);
else if(/^data:[^;
]+;
base64,/.test(t)){
b=atob(t.split(",")[1]);
d=new Uint8Array(b.length);
for(q=0;
q<b.length;
++q)d[q]=b.charCodeAt(q);
l(d.buffer,s)
}else{
var v=new XMLHttpRequest;
v.open("GET",t,!0);
v.responseType="arraybuffer";
v.onload=function(){
var b=(v.status+"")[0];
"0"!==b&&"2"!==b&&"3"!==b?s._emit("loaderror",null,"Failed loading audio file with status: "+
v.status+"."):l(v.response,s)
};
v.onerror=function(){
s._webAudio&&(s._html5=!0,s._webAudio=!1,s._sounds=[],delete f[t],s.load())
};
try{
v.send()
}catch(B){
v.onerror()
}
}
}return this
}this._emit("loaderror",null,"No codec support for selected audio sources.")
}
},play:function(b,d){
var e=this,f=null;
if("number"===typeof b)f=b,b=null;
else{
if("string"===typeof b&&"loaded"===e._state&&!e._sprite[b])return null;
if("undefined"===typeof b){
b="__default";
for(var l=0,p=0;
p<e._sounds.length;
p++)e._sounds[p]._paused&&
!e._sounds[p]._ended&&(l++,f=e._sounds[p]._id);
1===l?b=null:f=null
}
}var n=f?e._soundById(f):e._inactiveSound();
if(!n)return null;
f&&!b&&(b=n._sprite||"__default");
if("loaded"!==e._state&&!e._sprite[b])return e._queue.push({
event:"play",action:function(){
e.play(e._soundById(n._id)?n._id:void 0)
}
}),n._id;
if(f&&!n._paused)return d||setTimeout(function(){
e._emit("play",n._id)
},0),n._id;
e._webAudio&&c._autoResume();
var B=Math.max(0,0<n._seek?n._seek:e._sprite[b][0]/1E3),E=Math.max(0,(e._sprite[b][0]+e._sprite[b][1])/
1E3-B),A=1E3*E/Math.abs(n._rate);
n._paused=!1;
n._ended=!1;
n._sprite=b;
n._seek=B;
n._start=e._sprite[b][0]/1E3;
n._stop=(e._sprite[b][0]+e._sprite[b][1])/1E3;
n._loop=!(!n._loop&&!e._sprite[b][2]);
var C=n._node;
if(e._webAudio)f=function(){
e._refreshBuffer(n);
C.gain.setValueAtTime(n._muted||e._muted?0:n._volume,c.ctx.currentTime);
n._playStart=c.ctx.currentTime;
"undefined"===typeof C.bufferSource.start?n._loop?C.bufferSource.noteGrainOn(0,B,86400):C.bufferSource.noteGrainOn(0,B,E):n._loop?C.bufferSource.start(0,
B,86400):C.bufferSource.start(0,B,E);
Infinity!==A&&(e._endTimers[n._id]=setTimeout(e._ended.bind(e,n),A));
d||setTimeout(function(){
e._emit("play",n._id)
},0)
},l="running"===c.state,"loaded"===e._state&&l?f():(e.once(l?"load":"resume",f,l?n._id:null),e._clearTimer(n._id));
else{
var Y=function(){
C.currentTime=B;
C.muted=n._muted||e._muted||c._muted||C.muted;
C.volume=n._volume*c.volume();
C.playbackRate=n._rate;
setTimeout(function(){
C.play();
Infinity!==A&&(e._endTimers[n._id]=setTimeout(e._ended.bind(e,
n),A));
d||e._emit("play",n._id)
},0)
},f="loaded"===e._state&&(window&&window.ejecta||!C.readyState&&c._navigator.isCocoonJS);
if(4===C.readyState||f)Y();
else{
var ca=function(){
Y();
C.removeEventListener(c._canPlayEvent,ca,!1)
};
C.addEventListener(c._canPlayEvent,ca,!1);
e._clearTimer(n._id)
}
}return n._id
},pause:function(b,c){
var d=this;
if("loaded"!==d._state)return d._queue.push({
event:"pause",action:function(){
d.pause(b)
}
}),d;
for(var e=d._getSoundIds(b),f=0;
f<e.length;
f++){
d._clearTimer(e[f]);
var l=d._soundById(e[f]);

if(l&&!l._paused&&(l._seek=d.seek(e[f]),l._rateSeek=0,l._paused=!0,d._stopFade(e[f]),l._node))if(d._webAudio){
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
for(var e=d._getSoundIds(b),f=0;
f<e.length;
f++){
d._clearTimer(e[f]);
var l=d._soundById(e[f]);
if(l&&(l._seek=l._start||0,l._rateSeek=0,l._paused=!0,l._ended=!0,d._stopFade(e[f]),l._node))if(d._webAudio){
if(!l._node.bufferSource){
c||d._emit("stop",l._id);
break
}"undefined"===typeof l._node.bufferSource.stop?l._node.bufferSource.noteOff(0):l._node.bufferSource.stop(0);
d._cleanBuffer(l._node)
}else if(!isNaN(l._node.duration)||Infinity===l._node.duration)l._node.currentTime=l._start||0,l._node.pause();

l&&!c&&d._emit("stop",l._id)
}return d
},mute:function(b,d){
var e=this;
if("loaded"!==e._state)return e._queue.push({
event:"mute",action:function(){
e.mute(b,d)
}
}),e;
if("undefined"===typeof d)if("boolean"===typeof b)e._muted=b;
else return e._muted;
for(var f=e._getSoundIds(d),l=0;
l<f.length;
l++){
var p=e._soundById(f[l]);
p&&(p._muted=b,e._webAudio&&p._node?p._node.gain.setValueAtTime(b?0:p._volume,c.ctx.currentTime):p._node&&(p._node.muted=c._muted?!0:b),e._emit("mute",p._id))
}return e
},volume:function(){
var b=
this,d=arguments,e,f;
if(0===d.length)return b._volume;
1===d.length||2===d.length&&"undefined"===typeof d[1]?0<=b._getSoundIds().indexOf(d[0])?f=parseInt(d[0],10):e=parseFloat(d[0]):2<=d.length&&(e=parseFloat(d[0]),f=parseInt(d[1],10));
var l;
if("undefined"!==typeof e&&0<=e&&1>=e){
if("loaded"!==b._state)return b._queue.push({
event:"volume",action:function(){
b.volume.apply(b,d)
}
}),b;
"undefined"===typeof f&&(b._volume=e);
f=b._getSoundIds(f);
for(var p=0;
p<f.length;
p++)if(l=b._soundById(f[p]))l._volume=
e,d[2]||b._stopFade(f[p]),b._webAudio&&l._node&&!l._muted?l._node.gain.setValueAtTime(e,c.ctx.currentTime):l._node&&!l._muted&&(l._node.volume=e*c.volume()),b._emit("volume",l._id)
}else return(l=f?b._soundById(f):b._sounds[0])?l._volume:0;
return b
},fade:function(b,d,e,f){
var l=this,p=Math.abs(b-d),n=b>d?"out":"in",B=p/0.01,p=0<B?e/B:e;
4>p&&(B=Math.ceil(B/(4/p)),p=4);
if("loaded"!==l._state)return l._queue.push({
event:"fade",action:function(){
l.fade(b,d,e,f)
}
}),l;
l.volume(b,f);
for(var E=l._getSoundIds(f),
A=0;
A<E.length;
A++){
var C=l._soundById(E[A]);
if(C){
f||l._stopFade(E[A]);
if(l._webAudio&&!C._muted){
var Y=c.ctx.currentTime,ca=Y+e/1E3;
C._volume=b;
C._node.gain.setValueAtTime(b,Y);
C._node.gain.linearRampToValueAtTime(d,ca)
}var F=b;
C._interval=setInterval(function(b,c){
0<B&&(F+="in"===n?0.01:-0.01);
F=Math.max(0,F);
F=Math.min(1,F);
F=Math.round(100*F)/100;
l._webAudio?("undefined"===typeof f&&(l._volume=F),c._volume=F):l.volume(F,b,!0);
F===d&&(clearInterval(c._interval),c._interval=null,l.volume(F,b),
l._emit("fade",b))
}.bind(l,E[A],C),p)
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
for(var e=0;
e<d.length;
e++)if(b=this._soundById(d[e]))if(b._loop=c,this._webAudio&&b._node&&b._node.bufferSource&&(b._node.bufferSource.loop=c))b._node.bufferSource.loopStart=b._start||0,b._node.bufferSource.loopEnd=b._stop;
return this
},rate:function(){
var b=this,d=arguments,e,f;
0===d.length?f=b._sounds[0]._id:1===d.length?0<=b._getSoundIds().indexOf(d[0])?f=parseInt(d[0],10):e=parseFloat(d[0]):2===d.length&&(e=parseFloat(d[0]),f=parseInt(d[1],10));
var l;
if("number"===typeof e){
if("loaded"!==
b._state)return b._queue.push({
event:"rate",action:function(){
b.rate.apply(b,d)
}
}),b;
"undefined"===typeof f&&(b._rate=e);
f=b._getSoundIds(f);
for(var p=0;
p<f.length;
p++)if(l=b._soundById(f[p])){
l._rateSeek=b.seek(f[p]);
l._playStart=b._webAudio?c.ctx.currentTime:l._playStart;
l._rate=e;
b._webAudio&&l._node&&l._node.bufferSource?l._node.bufferSource.playbackRate.value=e:l._node&&(l._node.playbackRate=e);
var n=b.seek(f[p]),n=1E3*((b._sprite[l._sprite][0]+b._sprite[l._sprite][1])/1E3-n)/Math.abs(l._rate);

if(b._endTimers[f[p]]||!l._paused)b._clearTimer(f[p]),b._endTimers[f[p]]=setTimeout(b._ended.bind(b,l),n);
b._emit("rate",l._id)
}
}else return(l=b._soundById(f))?l._rate:b._rate;
return b
},seek:function(){
var b=this,d=arguments,e,f;
0===d.length?f=b._sounds[0]._id:1===d.length?0<=b._getSoundIds().indexOf(d[0])?f=parseInt(d[0],10):(f=b._sounds[0]._id,e=parseFloat(d[0])):2===d.length&&(e=parseFloat(d[0]),f=parseInt(d[1],10));
if("undefined"===typeof f)return b;
if("loaded"!==b._state)return b._queue.push({
event:"seek",
action:function(){
b.seek.apply(b,d)
}
}),b;
var l=b._soundById(f);
if(l)if("number"===typeof e&&0<=e){
var p=b.playing(f);
p&&b.pause(f,!0);
l._seek=e;
l._ended=!1;
b._clearTimer(f);
p&&b.play(f,!0);
!b._webAudio&&l._node&&(l._node.currentTime=e);
b._emit("seek",f)
}else return b._webAudio?(e=b.playing(f)?c.ctx.currentTime-l._playStart:0,l._seek+((l._rateSeek?l._rateSeek-l._seek:0)+e*Math.abs(l._rate))):l._node.currentTime;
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
var e=c._howls.indexOf(this);
0<=e&&c._howls.splice(e,1)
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
},on:function(b,c,d,e){
b=this["_on"+b];
"function"===typeof c&&b.push(e?{
id:d,fn:c,once:e
}:{
id:d,fn:c
});
return this
},off:function(b,c,d){
var e=this["_on"+
b],f=0;
if(c)for(f=0;
f<e.length;
f++){
if(c===e[f].fn&&d===e[f].id){
e.splice(f,1);
break
}
}else if(b)this["_on"+b]=[];
else{
b=Object.keys(this);
for(f=0;
f<b.length;
f++)0===b[f].indexOf("_on")&&Array.isArray(this[b[f]])&&(this[b[f]]=[])
}return this
},once:function(b,c,d){
this.on(b,c,d,1);
return this
},_emit:function(b,c,d){
for(var e=this["_on"+b],f=e.length-1;
0<=f;
f--)if(!e[f].id||e[f].id===c||"load"===b)setTimeout(function(b){
b.call(this,c,d)
}.bind(this,e[f].fn),0),e[f].once&&this.off(b,e[f].fn,e[f].id);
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
var e=1E3*(b._stop-b._start)/Math.abs(b._rate);
this._endTimers[b._id]=setTimeout(this._ended.bind(this,
b),e)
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
return new e(this)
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
var e=function(b){
this._parent=b;
this.init()
};
e.prototype={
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
b&&0<d._sounds.length&&(f[d._src]=b,n(d,b))
},function(){
d._emit("loaderror",null,"Decoding audio data failed.")
})
},n=function(b,
c){
c&&!b._duration&&(b._duration=c.duration);
0===Object.keys(b._sprite).length&&(b._sprite={
__default:[0,1E3*b._duration]
});
"loaded"!==b._state&&(b._state="loaded",b._emit("load"),b._loadQueue())
},p=function(){
try{
"undefined"!==typeof AudioContext?c.ctx=new AudioContext:"undefined"!==typeof webkitAudioContext?c.ctx=new webkitAudioContext:c.usingWebAudio=!1
}catch(b){
c.usingWebAudio=!1
}var d=/iP(hone|od|ad)/.test(c._navigator&&c._navigator.platform),e=c._navigator&&c._navigator.appVersion.match(/OS (\d+)_(\d+)_?(\d+)?/),
e=e?parseInt(e[1],10):null;
if(d&&e&&9>e&&(d=/safari/.test(c._navigator&&c._navigator.userAgent.toLowerCase()),c._navigator&&c._navigator.standalone&&!d||c._navigator&&!c._navigator.standalone&&!d))c.usingWebAudio=!1;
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
"undefined"!==typeof window?(window.HowlerGlobal=b,window.Howler=c,window.Howl=d,window.Sound=e):"undefined"!==typeof global&&(global.HowlerGlobal=b,global.Howler=c,global.Howl=d,global.Sound=e)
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
HowlerGlobal.prototype.orientation=function(b,c,d,e,j,m){
if(!this.ctx||!this.ctx.listener)return this;
var q=this._orientation;
c="number"!==typeof c?q[1]:c;
d="number"!==typeof d?q[2]:d;
e="number"!==typeof e?q[3]:e;
j="number"!==typeof j?q[4]:j;
m="number"!==typeof m?q[5]:m;
if("number"===typeof b)this._orientation=[b,c,d,e,j,m],this.ctx.listener.setOrientation(b,c,d,e,j,m);
else return q;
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
var p="undefined"===typeof Howler.ctx.createStereoPanner?"spatial":"stereo";
if("undefined"===typeof c)if("number"===typeof b)d._stereo=b,d._pos=[b,0,0];
else return d._stereo;
for(var j=d._getSoundIds(c),m=0;
m<j.length;
m++){
var q=d._soundById(j[m]);
if(q)if("number"===typeof b)q._stereo=b,q._pos=[b,0,0],q._node&&(q._pannerAttr.panningModel="equalpower",(!q._panner||!q._panner.pan)&&e(q,p),"spatial"===p?q._panner.setPosition(b,0,0):q._panner.pan.value=b),d._emit("stereo",q._id);
else return q._stereo
}return d
};

Howl.prototype.pos=function(b,c,d,p){
var j=this;
if(!j._webAudio)return j;
if("loaded"!==j._state)return j._queue.push({
event:"pos",action:function(){
j.pos(b,c,d,p)
}
}),j;
c="number"!==typeof c?0:c;
d="number"!==typeof d?-0.5:d;
if("undefined"===typeof p)if("number"===typeof b)j._pos=[b,c,d];
else return j._pos;
for(var m=j._getSoundIds(p),q=0;
q<m.length;
q++){
var r=j._soundById(m[q]);
if(r)if("number"===typeof b)r._pos=[b,c,d],r._node&&((!r._panner||r._panner.pan)&&e(r,"spatial"),r._panner.setPosition(b,c,
d)),j._emit("pos",r._id);
else return r._pos
}return j
};
Howl.prototype.orientation=function(b,c,d,p){
var j=this;
if(!j._webAudio)return j;
if("loaded"!==j._state)return j._queue.push({
event:"orientation",action:function(){
j.orientation(b,c,d,p)
}
}),j;
c="number"!==typeof c?j._orientation[1]:c;
d="number"!==typeof d?j._orientation[2]:d;
if("undefined"===typeof p)if("number"===typeof b)j._orientation=[b,c,d];
else return j._orientation;
for(var m=j._getSoundIds(p),q=0;
q<m.length;
q++){
var r=j._soundById(m[q]);

if(r)if("number"===typeof b)r._orientation=[b,c,d],r._node&&(r._panner||(r._pos||(r._pos=j._pos||[0,0,-0.5]),e(r,"spatial")),r._panner.setOrientation(b,c,d)),j._emit("orientation",r._id);
else return r._orientation
}return j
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
for(var p=0;
p<d.length;
p++)if(b=this._soundById(d[p])){
var j=b._pannerAttr,j={
coneInnerAngle:"undefined"!==typeof c.coneInnerAngle?c.coneInnerAngle:j.coneInnerAngle,coneOuterAngle:"undefined"!==typeof c.coneOuterAngle?c.coneOuterAngle:j.coneOuterAngle,
coneOuterGain:"undefined"!==typeof c.coneOuterGain?c.coneOuterGain:j.coneOuterGain,distanceModel:"undefined"!==typeof c.distanceModel?c.distanceModel:j.distanceModel,maxDistance:"undefined"!==typeof c.maxDistance?c.maxDistance:j.maxDistance,panningModel:"undefined"!==typeof c.panningModel?c.panningModel:j.panningModel,refDistance:"undefined"!==typeof c.refDistance?c.refDistance:j.refDistance,rolloffFactor:"undefined"!==typeof c.rolloffFactor?c.rolloffFactor:j.rolloffFactor
},m=b._panner;
m?(m.coneInnerAngle=
j.coneInnerAngle,m.coneOuterAngle=j.coneOuterAngle,m.coneOuterGain=j.coneOuterGain,m.distanceModel=j.distanceModel,m.maxDistance=j.maxDistance,m.panningModel=j.panningModel,m.refDistance=j.refDistance,m.rolloffFactor=j.rolloffFactor):(b._pos||(b._pos=this._pos||[0,0,-0.5]),e(b,"spatial"))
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
var e=function(b,c){
"spatial"===(c||"spatial")?(b._panner=Howler.ctx.createPanner(),b._panner.coneInnerAngle=b._pannerAttr.coneInnerAngle,b._panner.coneOuterAngle=b._pannerAttr.coneOuterAngle,b._panner.coneOuterGain=b._pannerAttr.coneOuterGain,
b._panner.distanceModel=b._pannerAttr.distanceModel,b._panner.maxDistance=b._pannerAttr.maxDistance,b._panner.panningModel=b._pannerAttr.panningModel,b._panner.refDistance=b._pannerAttr.refDistance,b._panner.rolloffFactor=b._pannerAttr.rolloffFactor,b._panner.setPosition(b._pos[0],b._pos[1],b._pos[2]),b._panner.setOrientation(b._orientation[0],b._orientation[1],b._orientation[2])):(b._panner=Howler.ctx.createStereoPanner(),b._panner.pan.value=b._stereo);
b._panner.connect(b._node);
b._paused||b._parent.pause(b._id,
!0).play(b._id)
}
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

},f=function(){
return d.apply(this instanceof e&&b?
this:b,c.concat(Array.prototype.slice.call(arguments)))
};
e.prototype=this.prototype;
f.prototype=new e;
return f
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
},getImagePixels:function(b,c,d,e,f){
var l=ig.$new("canvas");
l.width=b.width;
l.height=b.height;
var n=l.getContext("2d");
ig.System.SCALE.CRISP(l,n);
var v=ig.getVendorAttribute(n,"backingStorePixelRatio")||1;
ig.normalizeVendorAttribute(n,"getImageDataHD");
var B=b.width/v,E=b.height/v;
l.width=Math.ceil(B);
l.height=Math.ceil(E);
n.drawImage(b,0,0,B,E);
return 1===v?n.getImageData(c,d,e,f):n.getImageDataHD(c,d,e,f)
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
for(var d=ig._loadQueue[c],e=!0,f=0;
f<d.requires.length;
f++){
var l=d.requires[f];
ig.modules[l]?ig.modules[l].loaded||(e=!1):(e=!1,ig._loadScript(l,d.name))
}e&&d.body&&(ig._loadQueue.splice(c,1),d.loaded=!0,d.body(),b=!0,c--)
}if(b)ig._execModules();
else if(!ig.baked&&0==ig._waitForOnload&&0!=ig._loadQueue.length){
b=[];
for(c=0;
c<ig._loadQueue.length;
c++){
e=[];
l=ig._loadQueue[c].requires;
for(f=0;
f<l.length;
f++)d=ig.modules[l[f]],(!d||!d.loaded)&&e.push(l[f]);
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
b.ig.setAnimation=function(e,f){
var l=c++;
d[l]=!0;
var n=function(){
d[l]&&(b.requestAnimationFrame(n,f),e())
};
b.requestAnimationFrame(n,f);
return l
};
b.ig.clearAnimation=function(b){
delete d[b]
}
}else b.ig.setAnimation=function(c){
return b.setInterval(c,1E3/60)
},b.ig.clearAnimation=function(c){
b.clearInterval(c)
};
var e=!1,f=/xyz/.test(function(){
xyz
})?/\bparent\b/:/.*/,l=0;
b.ig.Class=function(){

};
var n=function(b){
var c=this.prototype,d={

},e;
for(e in b)"function"==
typeof b[e]&&"function"==typeof c[e]&&f.test(b[e])?(d[e]=c[e],c[e]=function(b,c){
return function(){
var e=this.parent;
this.parent=d[b];
var f=c.apply(this,arguments);
this.parent=e;
return f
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
}var m=this.prototype;
e=!0;

var q=new this;
e=!1;
for(var r in c)q[r]="function"==typeof c[r]&&"function"==typeof m[r]&&f.test(c[r])?function(b,c){
return function(){
var d=this.parent;
this.parent=m[b];
var e=c.apply(this,arguments);
this.parent=d;
return e
}
}(r,c[r]):c[r];
d.prototype=q;
d.prototype.constructor=d;
d.extend=b.ig.Class.extend;
d.inject=n;
d.classId=q.classId=++l;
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
this.height),d=this.width*b,e=this.height*b,f=ig.$new("canvas");
f.width=d;
f.height=e;
for(var l=f.getContext("2d"),n=l.getImageData(0,0,d,e),p=0;
p<e;
p++)for(var j=0;
j<d;
j++){
var m=4*(Math.floor(p/b)*this.width+Math.floor(j/b)),q=4*(p*d+j);
n.data[q]=c.data[m];
n.data[q+1]=c.data[m+1];
n.data[q+2]=c.data[m+2];
n.data[q+3]=c.data[m+3]
}l.putImageData(n,0,0);
this.data=f
},draw:function(b,c,d,e,f,l){
if(this.loaded){
var n=ig.system.scale;
f=(f?f:this.width)*n;
l=(l?l:this.height)*n;
ig.system.context.drawImage(this.data,
d?d*n:0,e?e*n:0,f,l,ig.system.getDrawPos(b),ig.system.getDrawPos(c),f,l);
ig.Image.drawCount++
}
},drawTile:function(b,c,d,e,f,l,n){
f=f?f:e;
if(this.loaded&&!(e>this.width||f>this.height)){
var p=ig.system.scale,j=Math.floor(e*p),m=Math.floor(f*p),q=l?-1:1,r=n?-1:1;
if(l||n)ig.system.context.save(),ig.system.context.scale(q,r);
ig.system.context.drawImage(this.data,Math.floor(d*e)%this.width*p,Math.floor(d*e/this.width)*f*p,j,m,ig.system.getDrawPos(b)*q-(l?j:0),ig.system.getDrawPos(c)*r-(n?m:0),j,m);
(l||
n)&&ig.system.context.restore();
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
for(var f=this.height+this.lineSpacing,l=0;
l<b.length;
l++)this.draw(b[l],c,d+l*f,e)
}else{
if(e==ig.Font.ALIGN.RIGHT||e==ig.Font.ALIGN.CENTER)l=this._widthForLine(b),c-=e==ig.Font.ALIGN.CENTER?l/2:l;
1!==this.alpha&&(ig.system.context.globalAlpha=this.alpha);
for(l=0;
l<b.length;
l++)e=b.charCodeAt(l),
c+=this._drawChar(e-this.firstChar,c,d);
1!==this.alpha&&(ig.system.context.globalAlpha=1);
ig.Image.drawCount+=b.length
}
},_drawChar:function(b,c,d){
if(!this.loaded||0>b||b>=this.indices.length)return 0;
var e=ig.system.scale,f=this.widthMap[b]*e,l=(this.height-2)*e;
ig.system.context.drawImage(this.data,this.indices[b]*e,0,f,l,ig.system.getDrawPos(c),ig.system.getDrawPos(d),f,l);
return this.widthMap[b]+this.letterSpacing
},_loadMetrics:function(b){
this.height=b.height-1;
this.widthMap=[];
this.indices=
[];
for(var c=ig.getImagePixels(b,0,b.height-1,b.width,1),d=0,e=0,f=0;
f<b.width;
f++){
var l=4*f+3;
127<c.data[l]?e++:128>c.data[l]&&e&&(this.widthMap.push(e),this.indices.push(f-e),d++,e=0)
}this.widthMap.push(e);
this.indices.push(f-e)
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
var f=new Audio(e);
f.load();
this.clips[b].push(f)
}return this.clips[b][0]
}var l=new Audio(e);
d&&(l.addEventListener("canplaythrough",function p(c){
l.removeEventListener("canplaythrough",p,!1);
d(b,!0,c)
},!1),l.addEventListener("error",function(c){
d(b,!1,c)
},!1));
l.preload="auto";
l.load();
this.clips[b]=[l];
if(c)for(c=1;
c<ig.Sound.channels;
c++)f=new Audio(e),f.load(),this.clips[b].push(f);
return l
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
fps:30,width:320,height:240,realWidth:320,realHeight:240,scale:1,tick:0,animationId:0,newGameClass:null,running:!1,delegate:null,clock:null,canvas:null,context:null,init:function(b,c,d,e,f){
this.fps=c;
this.clock=new ig.Timer;
this.canvas=ig.$(b);
this.resize(d,e,f);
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
ig.main=function(b,c,d,e,f,l,n){
ig.system=new ig.System(b,d,e,f,l||1);
ig.input=new ig.Input;
ig.soundManager=new ig.SoundManager;
ig.music=new ig.Music;
ig.ready=!0;
(new (n||ig.Loader)(c,ig.resources)).load()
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
var f=0;
d==b&&Math.abs(d.vel.y-c.vel.y)<d.minBounceVelocity&&(d.standing=!0,f=c.vel.x*ig.system.tick);
b=ig.game.collisionMap.trace(d.pos.x,d.pos.y,f,d==b?-e:e,d.size.x,d.size.y);
d.pos.y=b.pos.y;
d.pos.x=b.pos.x
}else ig.game.gravity&&(c.standing||0<b.vel.y)?(d=ig.game.collisionMap.trace(b.pos.x,b.pos.y,0,-(b.pos.y+b.size.y-c.pos.y),b.size.x,b.size.y),b.pos.y=d.pos.y,0<b.bounciness&&
b.vel.y>b.minBounceVelocity?b.vel.y*=-b.bounciness:(b.standing=!0,b.vel.y=0)):(d=(b.vel.y-c.vel.y)/2,b.vel.y=-d,c.vel.y=d,f=c.vel.x*ig.system.tick,d=ig.game.collisionMap.trace(b.pos.x,b.pos.y,f,-e/2,b.size.x,b.size.y),b.pos.y=d.pos.y,b=ig.game.collisionMap.trace(c.pos.x,c.pos.y,0,e/2,c.size.x,c.size.y),c.pos.y=b.pos.y)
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
lastSlope:1,tiledef:null,init:function(b,c,f){
this.parent(b,c);
this.tiledef=f||ig.CollisionMap.defaultTileDef;
for(var l in this.tiledef)l|0>this.lastSlope&&(this.lastSlope=l|0)
},trace:function(b,c,f,l,n,p){
var j={
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:b,y:c
},tile:{
x:0,y:0
}
},m=Math.ceil(Math.max(Math.abs(f),Math.abs(l))/this.tilesize);
if(1<m)for(var q=f/m,r=l/m,s=0;
s<m&&(q||r)&&!(this._traceStep(j,
b,c,q,r,n,p,f,l,s),b=j.pos.x,c=j.pos.y,j.collision.x&&(f=q=0),j.collision.y&&(l=r=0),j.collision.slope);
s++);
else this._traceStep(j,b,c,f,l,n,p,f,l,0);
return j
},_traceStep:function(b,c,f,l,n,p,j,m,q,r){
b.pos.x+=l;
b.pos.y+=n;
var s=0;
if(l){
var t=0<l?p:0,v=0>l?this.tilesize:0,s=Math.max(Math.floor(f/this.tilesize),0),B=Math.min(Math.ceil((f+j)/this.tilesize),this.height);
l=Math.floor((b.pos.x+t)/this.tilesize);
var E=Math.floor((c+t)/this.tilesize);
if(0<r||l==E||0>E||E>=this.width)E=-1;
if(0<=l&&l<this.width)for(var A=
s;
A<B&&!(-1!=E&&(s=this.data[A][E],1<s&&s<=this.lastSlope&&this._checkTileDef(b,s,c,f,m,q,p,j,E,A)));
A++)if(s=this.data[A][l],1==s||s>this.lastSlope||1<s&&this._checkTileDef(b,s,c,f,m,q,p,j,l,A)){
if(1<s&&s<=this.lastSlope&&b.collision.slope)break;
b.collision.x=!0;
b.tile.x=s;
c=b.pos.x=l*this.tilesize-t+v;
m=0;
break
}
}if(n){
t=0<n?j:0;
n=0>n?this.tilesize:0;
s=Math.max(Math.floor(b.pos.x/this.tilesize),0);
v=Math.min(Math.ceil((b.pos.x+p)/this.tilesize),this.width);
A=Math.floor((b.pos.y+t)/this.tilesize);

B=Math.floor((f+t)/this.tilesize);
if(0<r||A==B||0>B||B>=this.height)B=-1;
if(0<=A&&A<this.height)for(l=s;
l<v&&!(-1!=B&&(s=this.data[B][l],1<s&&s<=this.lastSlope&&this._checkTileDef(b,s,c,f,m,q,p,j,l,B)));
l++)if(s=this.data[A][l],1==s||s>this.lastSlope||1<s&&this._checkTileDef(b,s,c,f,m,q,p,j,l,A)){
if(1<s&&s<=this.lastSlope&&b.collision.slope)break;
b.collision.y=!0;
b.tile.y=s;
b.pos.y=A*this.tilesize-t+n;
break
}
}
},_checkTileDef:function(b,c,f,l,n,p,j,m,q,r){
var s=this.tiledef[c];
if(!s)return!1;
c=(s[2]-
s[0])*this.tilesize;
var t=(s[3]-s[1])*this.tilesize,v=s[4];
j=f+n+(0>t?j:0)-(q+s[0])*this.tilesize;
m=l+p+(0<c?m:0)-(r+s[1])*this.tilesize;
if(0<c*m-t*j){
if(0>n*-t+p*c)return v;
q=Math.sqrt(c*c+t*t);
r=t/q;
q=-c/q;
var B=j*r+m*q,s=r*B,B=q*B;
if(s*s+B*B>=n*n+p*p)return v||0.5>c*(m-p)-t*(j-n);
b.pos.x=f+n-s;
b.pos.y=l+p-B;
b.collision.slope={
x:c,y:t,nx:r,ny:q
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
var b=this.width*this.tilesize*ig.system.scale,c=this.height*this.tilesize*ig.system.scale;
this.chunkSize=Math.min(Math.max(b,c),this.chunkSize);
var d=Math.ceil(b/this.chunkSize),e=Math.ceil(c/this.chunkSize);
this.preRenderedChunks=[];
for(var f=0;
f<e;
f++){
this.preRenderedChunks[f]=[];
for(var l=0;
l<d;
l++)this.preRenderedChunks[f][l]=this.preRenderChunk(l,f,l==d-1?b-l*this.chunkSize:this.chunkSize,f==e-1?
c-f*this.chunkSize:this.chunkSize)
}
},preRenderChunk:function(b,c,d,e){
var f=d/this.tilesize/ig.system.scale+1,l=e/this.tilesize/ig.system.scale+1,n=b*this.chunkSize/ig.system.scale%this.tilesize,p=c*this.chunkSize/ig.system.scale%this.tilesize;
b=Math.floor(b*this.chunkSize/this.tilesize/ig.system.scale);
c=Math.floor(c*this.chunkSize/this.tilesize/ig.system.scale);
var j=ig.$new("canvas");
j.width=d;
j.height=e;
j.retinaResolutionEnabled=!1;
e=j.getContext("2d");
ig.System.scaleMode(j,e);
d=ig.system.context;

ig.system.context=e;
for(e=0;
e<f;
e++)for(var m=0;
m<l;
m++)if(e+b<this.width&&m+c<this.height){
var q=this.data[m+c][e+b];
q&&this.tiles.drawTile(e*this.tilesize-n,m*this.tilesize-p,q-1,this.tilesize)
}ig.system.context=d;
return j
},draw:function(){
this.tiles.loaded&&this.enabled&&(this.preRender?this.drawPreRendered():this.drawTiled())
},drawPreRendered:function(){
this.preRenderedChunks||this.preRenderMapToChunks();
var b=ig.system.getDrawPos(this.scroll.x),c=ig.system.getDrawPos(this.scroll.y);
if(this.repeat)var d=
this.width*this.tilesize*ig.system.scale,b=(b%d+d)%d,d=this.height*this.tilesize*ig.system.scale,c=(c%d+d)%d;
var d=Math.max(Math.floor(b/this.chunkSize),0),e=Math.max(Math.floor(c/this.chunkSize),0),f=Math.ceil((b+ig.system.realWidth)/this.chunkSize),l=Math.ceil((c+ig.system.realHeight)/this.chunkSize),n=this.preRenderedChunks[0].length,p=this.preRenderedChunks.length;
this.repeat||(f=Math.min(f,n),l=Math.min(l,p));
for(var j=0;
e<l;
e++){
for(var m=0,q=d;
q<f;
q++){
var r=this.preRenderedChunks[e%p][q%n],
s=-b+q*this.chunkSize-m,t=-c+e*this.chunkSize-j;
ig.system.context.drawImage(r,s,t);
ig.Image.drawCount++;
this.debugChunks&&(ig.system.context.strokeStyle="#f0f",ig.system.context.strokeRect(s,t,this.chunkSize,this.chunkSize));
this.repeat&&r.width<this.chunkSize&&s+r.width<ig.system.realWidth&&(m+=this.chunkSize-r.width,f++)
}this.repeat&&r.height<this.chunkSize&&t+r.height<ig.system.realHeight&&(j+=this.chunkSize-r.height,l++)
}
},drawTiled:function(){
for(var b=0,c=null,d=(this.scroll.x/this.tilesize).toInt(),
e=(this.scroll.y/this.tilesize).toInt(),f=this.scroll.x%this.tilesize,l=this.scroll.y%this.tilesize,n=-f-this.tilesize,f=ig.system.width+this.tilesize-f,p=ig.system.height+this.tilesize-l,j=-1,l=-l-this.tilesize;
l<p;
j++,l+=this.tilesize){
var m=j+e;
if(m>=this.height||0>m){
if(!this.repeat)continue;
m=(m%this.height+this.height)%this.height
}for(var q=-1,r=n;
r<f;
q++,r+=this.tilesize){
b=q+d;
if(b>=this.width||0>b){
if(!this.repeat)continue;
b=(b%this.width+this.width)%this.width
}if(b=this.data[m][b])(c=this.anims[b-
1])?c.draw(r,l):this.tiles.drawTile(r,l,b-1,this.tilesize)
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
var f="string"===typeof b?ig.global[b]:b;
if(!f)throw"Can't spawn entity of type "+b;
b=new f(c,d,e||{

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

},f=Math.floor(d.pos.y/this.cellSize),l=Math.floor((d.pos.x+d.size.x)/this.cellSize)+1,n=Math.floor((d.pos.y+d.size.y)/this.cellSize)+1,p=Math.floor(d.pos.x/this.cellSize);
p<l;
p++)for(var j=f;
j<n;
j++)if(b[p])if(b[p][j]){
for(var m=b[p][j],q=0;
q<m.length;
q++)d.touches(m[q])&&!e[m[q].id]&&(e[m[q].id]=!0,ig.Entity.checkPair(d,m[q]));
m.push(d)
}else b[p][j]=[d];
else b[p]={

},b[p][j]=[d]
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
var b=ig.$new("link");
b.rel="stylesheet";
b.type="text/css";
b.href=ig.prefix+"lib/impact/debug/debug.css";

ig.$("body")[0].appendChild(b);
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
window.console&&window.console.log&&
window.console.assert&&(ig.log=console.log.bind?console.log.bind(console):console.log,ig.assert=console.assert.bind?console.assert.bind(console):console.assert);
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
}this.panels[c.name]=c;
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
var f=this.panelMenu.childNodes[d];
if(f.textContent>c.label){
this.panelMenu.insertBefore(b,
f);
e=!0;
break
}
}e||this.panelMenu.appendChild(b)
},showPanel:function(b){
this.togglePanel(this.panels[b])
},togglePanel:function(b){
b!=this.activePanel&&this.activePanel&&(this.activePanel.toggle(!1),this.activePanel.menuItem.className="ig_debug_menu_item",this.activePanel=null);
var c="block"!=b.container.style.display;
b.toggle(c);
b.menuItem.className="ig_debug_menu_item"+(c?" active":"");
c&&(this.activePanel=b)
},ready:function(){
for(var b in this.panels)this.panels[b].ready()
},beforeRun:function(){
var b=
Date.now();
this.debugTickAvg=0.8*this.debugTickAvg+0.2*(b-this.debugRealTime);
this.debugRealTime=b;
this.activePanel&&this.activePanel.beforeRun()
},afterRun:function(){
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
active:!1,container:null,options:[],panels:[],label:"",name:"",init:function(b,c){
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

},
beforeRun:function(){

},afterRun:function(){

}
});
ig.DebugOption=ig.Class.extend({
name:"",labelName:"",className:"ig_debug_option",label:null,mark:null,container:null,active:!1,colors:{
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
},_debugDrawLine:function(b,c,d,e,f){
ig.system.context.strokeStyle=b;
ig.system.context.lineWidth=1;
ig.system.context.beginPath();
ig.system.context.moveTo(ig.system.getDrawPos(c-ig.game.screen.x),ig.system.getDrawPos(d-ig.game.screen.y));
ig.system.context.lineTo(ig.system.getDrawPos(e-ig.game.screen.x),ig.system.getDrawPos(f-ig.game.screen.y));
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
var e=ig.system.scale,f=ig.$new("canvas"),
l=f.getContext("2d"),n=c.tiles.width*e,p=c.tiles.height*e,j=n/c.tilesize,m=p/c.tilesize;
f.width=j;
f.height=m;
l.drawImage(c.tiles.data,0,0,n,p,0,0,j,m);
l=ig.$new("canvas");
l.width=c.width*e;
l.height=c.height*e;
m=l.getContext("2d");
ig.game.clearColor&&(m.fillStyle=ig.game.clearColor,m.fillRect(0,0,n,p));
for(p=n=0;
p<c.width;
p++)for(var q=0;
q<c.height;
q++)(n=c.data[q][p])&&m.drawImage(f,Math.floor((n-1)*e%j),Math.floor((n-1)*e/j)*e,e,e,p*e,q*e,e,e);
f=ig.$new("div");
f.className="ig_debug_map_container";

f.style.width=c.width*e+"px";
f.style.height=c.height*e+"px";
j=ig.$new("div");
j.className="ig_debug_map_screen";
j.style.width=ig.system.width/c.tilesize*e-2+"px";
j.style.height=ig.system.height/c.tilesize*e-2+"px";
this.mapScreens[d]=j;
f.appendChild(l);
f.appendChild(j);
b.container.appendChild(f)
},afterRun:function(){
for(var b=ig.system.scale,c=0;
c<this.maps.length;
c++){
var d=this.maps[c],e=this.mapScreens[c];
if(d&&e){
var f=d.scroll.x/d.tilesize,l=d.scroll.y/d.tilesize;
d.repeat&&(f%=d.width,l%=d.height);

e.style.left=f*b+"px";
e.style.top=l*b+"px"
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
var f=ig.$new("span");
f.className="ig_debug_legend_number";
f.appendChild(document.createTextNode("0"));
var l=ig.$new("span");
l.className="ig_debug_legend";
l.appendChild(e);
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
var e=this.clocks[d];
e.html.textContent=e.avg.toFixed(2);
if(e.color&&0<e.current){
this.ctx.fillStyle=e.color;
var f=e.current*this.msHeight,c=c-f;
this.ctx.fillRect(b,c,1,f);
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
var f=b.style.visibility;
c="width:"+c.toFixed(2)+"px;
 height:"+d.toFixed(2)+"px;
 left: "+e.toFixed(2)+"px;
";
this.attr(b,"style",c);
b.style.visibility=f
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
},magnitude:function(){
return Math.sqrt(this.x*this.x+this.y*this.y)
},unitVector:function(){
var b=this.magnitude();
if(0<b)return new Vector2(this.x/b,this.y/b);
throw"Divide by 0 error in unitVector function of vector:"+
this;

},add:function(b){
return new Vector2(this.x+b.x,this.y+b.y)
},subtract:function(b){
return new Vector2(this.x-b.x,this.y-b.y)
},dotProduct:function(b){
return this.x*b.x+this.y*b.y
},multiplyByScalar:function(b){
return new Vector2(b*this.x,b*this.y)
}
})
});
ig.baked=!0;

ig.module("plugins.handlers.size-handler").requires("plugins.data.vector").defines(function(){
ig.SizeHandler=ig.Class.extend({
portraitMode:!1,desktop:{
actualSize:new Vector2(window.innerWidth,window.innerHeight),actualResolution:new Vector2(960,540)
},mobile:{
actualSize:new Vector2(window.innerWidth,window.innerHeight),actualResolution:new Vector2(960,540)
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
d),c=ig.domHandler.getElementById("#"+d+"-Box"),e=(window.innerWidth-this.adsToResize[d]["box-width"])/2+"px",f=(window.innerHeight-this.adsToResize[d]["box-height"])/2+"px";
b&&ig.domHandler.css(b,{
width:window.innerWidth,height:window.innerHeight
});
c&&ig.domHandler.css(c,{
left:e,top:f
})
}for(d in this.dynamicClickableEntityDivs){
c=Math.min(ig.sizeHandler.scaleRatioMultiplier.x,ig.sizeHandler.scaleRatioMultiplier.y);
b=ig.domHandler.getElementById("#"+d);
if(ig.ua.mobile)var l=this.dynamicClickableEntityDivs[d].entity_pos_x,
n=this.dynamicClickableEntityDivs[d].entity_pos_y,f=this.dynamicClickableEntityDivs[d].width,e=this.dynamicClickableEntityDivs[d].height,p=Math.floor(l*this.scaleRatioMultiplier.x)+"px",n=Math.floor(n*this.scaleRatioMultiplier.y)+"px",f=Math.floor(f*this.scaleRatioMultiplier.x)+"px",c=Math.floor(e*this.scaleRatioMultiplier.y)+"px";
else var e=ig.domHandler.getElementById("#canvas"),e=ig.domHandler.getOffsets(e),p=e.left,j=e.top,l=this.dynamicClickableEntityDivs[d].entity_pos_x,n=this.dynamicClickableEntityDivs[d].entity_pos_y,
f=this.dynamicClickableEntityDivs[d].width,e=this.dynamicClickableEntityDivs[d].height,p=Math.floor(p+l*c)+"px",n=Math.floor(j+n*c)+"px",f=Math.floor(f*c)+"px",c=Math.floor(e*c)+"px";
ig.domHandler.css(b,{
"float":"left",position:"absolute",left:p,top:n,width:f,height:c,"z-index":3
})
}
},resize:function(){
this.sizeCalcs();
this.resizeLayers()
},reorient:function(){
console.log("changing orientation ...");
if(ig.ua.mobile){
var b=this.portraitMode?window.innerHeight<window.innerWidth:window.innerHeight>window.innerWidth,
c=this.domHandler.getElementById("#orientate"),d=this.domHandler.getElementById("#game");
b?(this.domHandler.show(c),this.domHandler.hide(d),console.log("portrait"+window.innerWidth+","+window.innerHeight)):(this.domHandler.show(d),this.domHandler.hide(c),console.log("landscape"+window.innerWidth+","+window.innerHeight))
}ig.ua.mobile?(this.resize(),this.resizeAds()):this.resize()
},resizeAds:function(){
for(var b in this.adsToResize){
var c=ig.domHandler.getElementById("#"+b),d=ig.domHandler.getElementById("#"+
b+"-Box"),e=(window.innerWidth-this.adsToResize[b]["box-width"])/2+"px",f=(window.innerHeight-this.adsToResize[b]["box-height"])/2+"px";
c&&ig.domHandler.css(c,{
width:window.innerWidth,height:window.innerHeight
});
d&&ig.domHandler.css(d,{
left:e,top:f
})
}
},samsungFix:function(){
ig.ua.android&&!(4.2>parseFloat(navigator.userAgent.slice(navigator.userAgent.indexOf("Android")+8,navigator.userAgent.indexOf("Android")+11)))&&(!(0>navigator.userAgent.indexOf("GT"))&&!(0<navigator.userAgent.indexOf("Chrome"))&&
!(0<navigator.userAgent.indexOf("Firefox")))&&(document.addEventListener("touchstart",function(b){
b.preventDefault();
return!1
},!1),document.addEventListener("touchmove",function(b){
b.preventDefault();
return!1
},!1),document.addEventListener("touchend",function(b){
b.preventDefault();
return!1
},!1))
},orientationInterval:null,orientationTimeout:null,orientationHandler:function(){
this.reorient();
window.scrollTo(0,1)
},orientationDelayHandler:function(){
null==this.orientationInterval&&(this.orientationInterval=
window.setInterval(this.orientationHandler.bind(this),100));
null==this.orientationTimeout&&(this.orientationTimeout=window.setTimeout(function(){
this.clearAllIntervals()
}.bind(this),2E3))
},clearAllIntervals:function(){
window.clearInterval(this.orientationInterval);
this.orientationInterval=null;
window.clearTimeout(this.orientationTimeout);
this.orientationTimeout=null
},eventListenerSetup:function(){
ig.ua.iOS?(window.addEventListener("orientationchange",this.orientationDelayHandler.bind(this)),window.addEventListener("resize",
this.orientationDelayHandler.bind(this))):(window.addEventListener("orientationchange",this.orientationHandler.bind(this)),window.addEventListener("resize",this.orientationHandler.bind(this)));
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
src:[e+"."+ig.Sound.FORMAT.OGG.ext,e+"."+ig.Sound.FORMAT.MP3.ext]
});
this.soundList[d]=e
}
},play:function(b){
this.stayMuteFlag||("object"===typeof b?b.play():"string"===typeof b&&this.soundList[b].play())
},stop:function(b){
this.parent(b);
"object"===typeof b?
b.stop():"string"===typeof b&&this.soundList[b].stop()
},volume:function(b){
for(var c in this.soundList){
if(0>b){
this.soundList[c].volume(0);
break
}isNaN(b)?this.soundList[c].volume(1):1<b?this.soundList[c].volume(1):this.soundList[c].volume(b)
}
},getVolume:function(){
for(var b in this.soundList)return this.soundList[b].volume()
},mute:function(b){
this.parent(b);
Howler.mute(!0)
},unmute:function(b){
this.parent(b);
Howler.mute(!1)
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
src:[e+"."+ig.Sound.FORMAT.OGG.ext,e+"."+ig.Sound.FORMAT.MP3.ext],loop:!0,autoplay:!1,onend:function(){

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
console.log("howler",b);
for(var c in this.soundList){
if(0>b){
this.soundList[c].volume(0);
break
}isNaN(b)?this.soundList[c].volume(1):1<b?this.soundList[c].volume(1):this.soundList[c].volume(b)
}
},
getVolume:function(){
for(var b in this.soundList)return this.soundList[b].volume()
},mute:function(b){
this.parent(b);
Howler.mute(!0)
},unmute:function(b){
this.parent(b);
Howler.mute(!1)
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
for(var f in b){
this.soundList[f]=f;
c=b[f].path;
b=c+"."+ig.Sound.FORMAT.MP3.ext;
var l=c+"."+ig.Sound.FORMAT.OGG.ext;
ig.ua.mobile?ig.ua.iOS&&
(l=b):(c=navigator.userAgent.toLowerCase(),-1!=c.indexOf("safari")&&-1>=c.indexOf("chrome")&&(l=b),c.indexOf("win64")&&(l=b));
var n=new XMLHttpRequest;
n.open("GET",l,!0);
n.responseType="arraybuffer";
n.onload=function(){
this.webaudio.context.decodeAudioData(n.response,function(b){
this.webaudio.buffer=b;
this.webaudio.source_loop={

};
this.bgmPlaying?this.play():this.stop()
}.bind(this),function(){
console.log('Error decoding audio "'+l+'".')
})
}.bind(this);
n.send();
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
var e=b[d].path,c=e+"."+ig.Sound.FORMAT.OGG.ext,e=e+"."+ig.Sound.FORMAT.MP3.ext,f=null;
this.codecs[ig.Sound.FORMAT.OGG.ext.toLowerCase()]?f=c:this.codecs[ig.Sound.FORMAT.MP3.ext.toLowerCase()]&&(f=e);
if(f){
ig.ua.mobile?ig.ua.iOS&&(f=e):(b=navigator.userAgent.toLowerCase(),-1!=b.indexOf("safari")&&-1>=b.indexOf("chrome")&&(f=e));
this.audio.addEventListener("error",function(){
this.audio.error&&
4===this.audio.error.code&&(this.isSupported=!1)
},!1);
this.audio.src=f;
this.audio._pos=0;
this.audio.preload="auto";
this.audio.volume=this._volume;
this.inactiveAudio=new Audio;
this.inactiveAudio.src=f;
this.inactiveAudio._pos=0;
this.inactiveAudio.preload="auto";
this.inactiveAudio.volume=this._volume;
this.inactiveAudio.load();
var l=function(){
this._duration=this.audio.duration;
this._loaded||(this._loaded=!0);
this.bgmPlaying?this.play():this.stop();
this.audio.removeEventListener("canplaythrough",l,!1)
}.bind(this);

this.audio.addEventListener("canplaythrough",l,!1);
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
if(4===c.readyState||!c.readyState&&navigator.isCocoonJS)c.readyState=4,c.currentTime=b,c.muted=this.muteFlag||c.muted,c.volume=this._volume,setTimeout(function(){
c.play()
},0);
else{
clearTimeout(this._onEndTimer);
this._onEndTimer=null;
var e=function(){
this.play();
c.removeEventListener("canplaythrough",e,!1)
}.bind(this);
c.addEventListener("canplaythrough",e,!1)
}
}
}
},stop:function(){
this.bgmPlaying=!1;
if(this.isSupported)if(this.webaudio){
if(this.webaudio.source_loop._playing&&
(this.webaudio.source_loop[this.webaudio.compatibility.stop](0),this.webaudio.source_loop._playing=!1,this.pausedTime+=this.webaudio.context.currentTime-this.webaudio.source_loop._startTime,this.pausedTime%=this.webaudio.source_loop.buffer.duration,this.webaudio.source_loop._startTime=0,"noteOn"===this.webaudio.compatibility.start))this.webaudio.source_once[this.webaudio.compatibility.stop](0)
}else if(this.audio){
var b=this.audio;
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
!1==this.muteFlag&&(this.muteFlag=!0,this.bgmPlaying&&(this.stop(),this.bgmPlaying=
!0))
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
},laser:{
path:"media/audio/lazer"
},bomb:{
path:"media/audio/softexplosion"
},shoot2:{
path:"media/audio/laser"
},hit:{
path:"media/audio/cannon"
},pick:{
path:"media/audio/bonus_up"
},click:{
path:"media/audio/click"
},enemy:{
path:"media/audio/enemyshoot"
}
},
bgm:{
background:{
path:"media/audio/bgm2",startOgg:0,endOgg:11.939,startMp3:0.47,endMp3:11.991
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
jump:[ig.KEY.W,ig.KEY.UP_ARROW],moveright:[ig.KEY.D,ig.KEY.RIGHT_ARROW],moveleft:[ig.KEY.A,ig.KEY.LEFT_ARROW],shoot:[ig.KEY.SPACE]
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
var c=e.axes[ig.GAMEPADINPUT.AXIS_LEFT_JOYSTICK_Y],f=e.axes[ig.GAMEPADINPUT.AXIS_RIGHT_JOYSTICK_X],e=e.axes[ig.GAMEPADINPUT.AXIS_RIGHT_JOYSTICK_Y];
this.leftStick.x+=isNaN(b)?0:b;
this.leftStick.y+=isNaN(c)?0:c;
this.rightStick.x+=isNaN(f)?0:f;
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
for(var f=0;
f<b.touches.length;
f++){
var l=b.touches[f];
l&&this.touches.push({
x:(l.clientX-e.left)/c,y:(l.clientY-e.top)/d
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

for(var f=0;
f<b.touches.length;
f++){
var l=b.touches[f];
l&&this.touches.push({
x:(l.clientX-e.left)/c,y:(l.clientY-e.top)/d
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
for(var f=0;
f<b.length;
++f){
for(var l=b[f],n="undefined"!=typeof l.identifier?l.identifier:"undefined"!=typeof l.pointerId?l.pointerId:1,p=(l.clientX-e.left)/c,l=(l.clientY-e.top)/d,j=0;
j<this.touches.length;
++j)this.touches[j].identifier==n&&this.touches.splice(j,1);
this.touches.push({
x:p,y:l,identifier:n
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
if(window.navigator.msPointerEnabled)for(var f=
"undefined"!=typeof b.identifier?b.identifier:"undefined"!=typeof b.pointerId?b.pointerId:1,l=0;
l<this.touches.length;
++l)if(this.touches[l].identifier==f){
var n=(b.clientY-e.top)/d;
this.touches[l].x=(b.clientX-e.left)/c;
this.touches[l].y=n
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
this.tempData[b]=JSON.stringify(c)
},setHighest:function(b,c){
c>this.getFloat(b)&&this.set(b,c)
},get:function(b){
return"undefined"==typeof this.tempData[b]?null:JSON.parse(this.tempData[b])
},getInt:function(b){
return~~this.get(b)
},getFloat:function(b){
return parseFloat(this.get(b))
},
getBool:function(b){
return!!this.get(b)
},isSet:function(b){
return null!==this.get(b)
},remove:function(){
delete this.tempData.key
},clear:function(){
this.tempData={

}
}
})
});
ig.baked=!0;

ig.module("plugins.io.io-manager").requires("plugins.io.storage","plugins.io.mouse","plugins.io.keyboard","plugins.io.gamepad","plugins.io.multitouch","plugins.io.multitouch-input","plugins.io.gamepad-input","plugins.fake-storage").defines(function(){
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
try{
window.localStorage.setItem("test","test"),this.storage=new ig.Storage
}catch(b){
console.log("using fake storage"),this.storage=new ig.FakeStorage
}
},initMouse:function(){
this.mouse=new Mouse
},initKeyboard:function(){
this.keyboard=new Keyboard
},initMultitouch:function(){
this.multitouch=new Multitouch
},initGamepad:function(){
this.gamepad=new Gamepad
},press:function(b){
return ig.input.pressed(b)||
this.gamepad.press(b)?!0:!1
},held:function(b){
return ig.input.state(b)||this.gamepad.state(b)?!0:!1
},release:function(b){
return ig.input.released(b)||this.gamepad.released(b)?!0:!1
},getClickPos:function(){
return this.mouse.getPos()
},getTouchesPos:function(){
return this.multitouch.getTouchesPos()
},checkOverlap:function(b,c,d,e,f){
return b.x>c+e||b.x<c||b.y>d+f||b.y<d?!1:!0
},_supportsLocalStorage:function(){
try{
return localStorage.setItem("test","test"),localStorage.removeItem("test"),this.localStorageSupport=
"localStorage"in window&&null!==window.localStorage
}catch(b){
return this.localStorageSupport
}
},storageIsSet:function(b){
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
splashDesktop:new ig.Image("media/graphics/splash/desktop/cover.jpg"),splashMobile:new ig.Image("media/graphics/splash/mobile/cover.jpg"),loadingBarBg:new ig.Image("media/graphics/game/ui/loading_progress_bar_1.png"),loadingBar:new ig.Image("media/graphics/game/ui/loading_progress_bar_2.png"),sprites:[new ig.Image("media/graphics/game/ui/music_slider.png"),new ig.Image("media/graphics/game/ui/sound_slider_2.png"),
new ig.Image("media/graphics/game/ui/music_slider_3.png"),new ig.Image("media/graphics/game/ui/sound_slider_3.png"),new ig.Image("media/graphics/game/ui/button_settings_1png.png"),new ig.Image("media/graphics/game/ui/music_icon.png"),new ig.Image("media/graphics/game/ui/sound_icon.png"),new ig.Image("media/graphics/game/ui/button_resume_1png.png"),new ig.Image("media/graphics/game/ui/button_restart_1png.png"),new ig.Image("media/graphics/game/ui/button_pause.png"),new ig.Image("media/graphics/game/ui/button_ok_1png.png"),
new ig.Image("media/graphics/game/ui/button_home_1png.png"),new ig.Image("media/graphics/backgrounds/desktop/background.jpg"),new ig.Image("media/graphics/game/ui/menu_play.png")],init:function(b,c){
this.parent(b,c);
ig.system.context.save();
this.message=ig.system.context;
this.message.font="50px boldfont";
this.message.fillText("TEST",-200,-200);
ig.system.context.restore();
this.parent(b,c);
ig.apiHandler.run("MJSPreroll")
},end:function(){
this.parent();
if(ig.ua.mobile){
var b=ig.domHandler.getElementById("#play");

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
},draw:function(){
this._drawStatus+=
(this.status-this._drawStatus)/5;
if(!(0>this._drawStatus)){
ig.system.context.fillStyle="#000";
ig.system.context.fillRect(0,0,ig.system.width,ig.system.height);
var b,c,d,e;
ig.ua.mobile?(b=this.loadingBarBg.width,c=this.loadingBarBg.height,d=0.5*ig.system.width-b/2,e=8*ig.system.height/10-c/2,this.splashMobile.draw(0,0)):(b=this.loadingBarBg.width,c=this.loadingBarBg.height,d=0.5*ig.system.width-b/2,e=8*ig.system.height/10-c,this.splashDesktop.draw(0,0));
this.loadingBarBg.draw(d,e);
this.loadingBar.draw(d,
e,0,0,b*this._drawStatus,c)
}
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
var f={

},l={

},n={

},p=0,j=!1,m=!1,q=!1;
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
q=b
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
m=!0;
j=new ig.Timer;
for(var d in c)this.initEnd(d,c,l);
for(d in l)this.initStart(d,l,b,f),this.initDelta(d,n,b,l)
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
if(j.delta()<this.delay)return;
this.delay=0;
j.reset()
}if(this.paused||this.complete)return!1;
var c=(j.delta()+p)/this.duration,c=1<c?1:c,d=this.easing(c);
for(property in n)this.propUpdate(property,b,f,n,d);
if(1<=c){
if(0==this.loopNum||
!this.loop){
this.complete=!0;
if(this.onComplete)this.onComplete();
q&&q.start();
return!1
}if(this.loop==ig.Tween.Loop.Revert){
for(property in f)this.propSet(property,f,b);
p=0;
j.reset();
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
for(property in l)this.initDelta(property,n,b,l);
p=0;
j.reset();
-1!=this.loopNum&&this.loopNum--
}
}
};
this.pause=function(){
this.paused=!0;
j&&j.delta&&(p+=j.delta())
};
this.resume=function(){
this.paused=
!1;
j&&j.reset&&j.reset()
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
}
})
});
ig.baked=!0;

ig.module("plugins.sat").defines(function(){
ig.SAT=ig.Class.extend({
init:function(){

},mtvForShapeIntersect:function(b,c){
var d=1E4,e=null,f=[],l=[];
if(b.isCircle()&&c.isCircle())f.push(b.center.subtract(c.center).normalized());
else if(c.isCircle()||b.isCircle()){
if(b.isCircle()){
var n=c;
c=b;
b=n
}for(var p=b.pointList[0],j=c.center.manhattanDistance(p),n=1;
n<b.pointList.length;
n++){
var m=b.pointList[n],q=c.center.manhattanDistance(m);
q<j&&(j=q,p=m)
}l.push(c.center.subtract(p).normalized())
}else f=b.getNormalizedAxes(),
l=c.getNormalizedAxes();
for(n=0;
n<f.length;
n++){
var p=f[n],q=b.project(p),r=c.project(p);
if(q.overlap(r)){
j=q.getOverlap(r);
if(q.contains(r)||r.contains(q))m=Math.abs(q.min-r.min),q=Math.abs(q.max-r.max),j=m<q?j+m:j+q;
j<d&&(d=j,e=p)
}else return null
}for(n=0;
n<l.length;
n++)if(p=l[n],q=b.project(p),r=c.project(p),q.overlap(r)){
j=q.getOverlap(r);
if(q.contains(r)||r.contains(q))m=Math.abs(q.min-r.min),q=Math.abs(q.max-r.max),j=m<q?j+m:j+q;
j<d&&(d=j,e=p)
}else return null;
return new ig.SAT.MTV(e,d)
},simpleShapeIntersect:function(b,
c){
var d=[],e=[];
if(b.isCircle()&&c.isCircle())d.push(b.center.subtract(c.center).normalized());
else if(c.isCircle()||b.isCircle()){
if(b.isCircle()){
var f=c;
c=b;
b=f
}for(var l=b.pointList[0],n=c.center.manhattanDistance(l),f=1;
f<b.pointList.length;
f++){
var p=b.pointList[f],j=c.center.manhattanDistance(p);
j<n&&(n=j,l=p)
}e.push(c.center.subtract(l).normalized())
}else d=b.getNormalizedAxes(),e=c.getNormalizedAxes();
for(f=0;
f<d.length;
f++)if(n=d[f],l=b.project(n),n=c.project(n),!l.overlap(n))return!1;

for(f=0;
f<e.length;
f++)if(n=e[f],l=b.project(n),n=c.project(n),!n.overlap(l))return!1;
return!0
}
});
ig.SAT.Vector2D=ig.Class.extend({
x:0,y:0,init:function(b,c){
this.x=b;
this.y=c
},subtract:function(b){
return new ig.SAT.Vector2D(this.x-b.x,this.y-b.y)
},getNormal:function(){
return new ig.SAT.Vector2D(-this.y,this.x)
},getNormalizedNormal:function(){
return(new ig.SAT.Vector2D(-this.y,this.x)).normalized()
},normalized:function(){
var b=Math.sqrt(this.x*this.x+this.y*this.y);
return 0==b?new ig.SAT.Vector2D(0,
0):new ig.SAT.Vector2D(this.x/b,this.y/b)
},distance:function(b){
var c=b.x-this.x;
b=b.y-this.y;
return Math.sqrt(c*c+b*b)
},manhattanDistance:function(b){
var c=b.x-this.x;
b=b.y-this.y;
return c*c+b*b
},dotProduct:function(b){
return this.x*b.x+this.y*b.y
},crossProduct:function(b){
return this.x*b.y-this.y*b.x
},getAngle:function(b){
return Math.atan2(this.crossProduct(b),this.dotProduct(b))
}
});
ig.SAT.Shape=ig.Class.extend({
pointList:[],center:null,init:function(b){
this.pointList=[];
for(var c=0;
c<b.length;
c++){
var d=
b[c];
this.pointList.push(new ig.SAT.Vector2D(d.x,d.y))
}
},isCircle:function(){
return!1
},getAxes:function(){
var b=[];
if(1>=this.pointList.length)return b;
if(2==this.pointList.length){
var c=this.pointList[0],d=this.pointList[1],c=c.subtract(d),c=c.getNormal();
(0!=c.x||0!=c.y)&&b.push(c);
return b
}for(var e=0;
e<this.pointList.length;
e++)c=this.pointList[e],d=this.pointList[e+1==this.pointList.length?0:e+1],c=c.subtract(d),c=c.getNormal(),(0!=c.x||0!=c.y)&&b.push(c);
return b
},getNormalizedAxes:function(){
for(var b=
[],c=0;
c<this.pointList.length;
c++){
var d=this.pointList[c].subtract(this.pointList[c+1==this.pointList.length?0:c+1]).getNormalizedNormal();
(0!=d.x||0!=d.y)&&b.push(d)
}return b
},project:function(b){
return new ig.SAT.Projection(this.pointList,b)
}
});
ig.SAT.Circle=ig.SAT.Shape.extend({
center:null,radius:0,init:function(b,c){
this.center=new ig.SAT.Vector2D(b.x,b.y);
this.radius=c
},isCircle:function(){
return!0
},getAxes:function(){
return[]
},getNormalizedAxes:function(){
return[]
},project:function(b){
var c=
new ig.SAT.Projection([],b);
b=this.center.dotProduct(b);
c.min=b-this.radius;
c.max=b+this.radius;
return c
}
});
ig.SAT.Projection=ig.Class.extend({
min:null,max:null,init:function(b,c){
if(!b||0>=b.length)return this;
this.min=b[0].dotProduct(c);
this.max=b[0].dotProduct(c);
for(var d=1;
d<b.length;
d++){
var e=b[d].dotProduct(c);
this.min>e&&(this.min=e);
e>this.max&&(this.max=e)
}
},overlap:function(b){
return!(this.max<b.min||b.max<this.min)
},getOverlap:function(b){
var c=this.max-b.min;
b=b.max-this.min;
b<c&&(c=
b);
return c
},contains:function(b){
var c=this.max-this.min;
if(b.max-b.min<c){
var d=this.max-b.min;
0>=d&&(d=b.max-this.min);
if(d>=c)return!0
}return!1
}
});
ig.SAT.MTV=ig.Class.extend({
axis:null,overlapAmount:0,init:function(b,c){
this.axis=b;
this.overlapAmount=c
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
var f=ig.$new("div");
f.id=b;
document.body.appendChild(f);
f=$("#"+f.id);
f.css("float","left");
f.css("position","absolute");
if(ig.ua.mobile){
var l=window.innerHeight/mobileHeight,n=window.innerWidth/
mobileWidth;
f.css("left",this.pos.x*n);
f.css("top",this.pos.y*l);
f.css("width",this.size.x*n);
f.css("height",this.size.y*l)
}else l=w/2-destW/2,n=h/2-destH/2,console.log(l,n),f.css("left",l+this.pos.x*multiplier),f.css("top",n+this.pos.y*multiplier),f.css("width",this.size.x*multiplier),f.css("height",this.size.y*multiplier);
e?f.html("<a target='_blank' href='"+c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>"):f.html("<a href='"+c+"'><img style='width:100%;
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
var f=ig.domHandler.create("div");
ig.domHandler.attr(f,"id",b);
var l=ig.domHandler.create("a");
e?(ig.domHandler.attr(l,"href",c),ig.domHandler.attr(l,"target","_blank")):ig.domHandler.attr(l,"href",c);
c=ig.domHandler.create("img");
ig.domHandler.css(c,{
width:"100%",height:"100%"
});
ig.domHandler.attr(c,"src",d);
d=Math.min(ig.sizeHandler.scaleRatioMultiplier.x,
ig.sizeHandler.scaleRatioMultiplier.y);
if(ig.ua.mobile){
e=Math.floor(this.pos.x*ig.sizeHandler.scaleRatioMultiplier.x)+"px";
var n=Math.floor(this.pos.y*ig.sizeHandler.scaleRatioMultiplier.y)+"px",p=Math.floor(this.size.x*ig.sizeHandler.scaleRatioMultiplier.x)+"px";
d=Math.floor(this.size.y*ig.sizeHandler.scaleRatioMultiplier.y)+"px"
}else e=ig.domHandler.getElementById("#canvas"),e=ig.domHandler.getOffsets(e),n=e.top,e=Math.floor(e.left+this.pos.x*d)+"px",n=Math.floor(n+this.pos.y*d)+"px",p=Math.floor(this.size.x*
d)+"px",d=Math.floor(this.size.y*d)+"px";
ig.domHandler.css(f,{
"float":"left",position:"absolute",left:e,top:n,width:p,height:d,"z-index":3
});
ig.domHandler.addEvent(f,"mousemove",ig.input.mousemove.bind(ig.input),!1);
ig.domHandler.appendChild(l,c);
ig.domHandler.appendChild(f,l);
ig.domHandler.appendToBody(f);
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
type:ig.Entity.TYPE.A,gravityFactor:0,logo:new ig.AnimationSheet("media/graphics/sprites/btn_more_games.png",186,59),size:{
x:189,y:59
},zIndex:300,clickableLayer:null,link:null,newWindow:!1,div_layer_name:"more-games",name:"moregames",init:function(b,c,d){
this.parent(b,c,d);
this.pos.x=ig.system.width/2-this.size.x/
2;
this.pos.y=ig.system.height-this.size.y-15;
ig.ua.mobile&&(this.pos.y=800);
ig.global.wm||(this.div_layer_name=d.div_layer_name?d.div_layer_name:"more-games",_SETTINGS.MoreGames.Enabled?(this.anims.idle=new ig.Animation(this.logo,0,[0],!0),this.currentAnim=this.anims.idle,_SETTINGS.MoreGames.Link&&(this.link=_SETTINGS.MoreGames.Link),_SETTINGS.MoreGames.NewWindow&&(this.newWindow=_SETTINGS.MoreGames.NewWindow),this.clickableLayer=new ClickableDivLayer(this)):this.kill())
},show:function(){
var b=ig.domHandler.getElementById("#"+
this.div_layer_name);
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
for(var e=0,f=1;
48>=f;
f+=1)b.lineTo(0+800*Math.cos(2*f*Math.PI/48),0+800*Math.sin(2*f*Math.PI/48)),e++,2==e&&(e=0,b.lineTo(0,0));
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
checkAgainst:ig.Entity.TYPE.BOTH,isFirstPressed:!1,isPressed:!1,isReleased:!1,isHovering:!1,hoveringItem:null,objectArray:[],clickedObjectList:[],ignorePause:!0,zIndex:5E3,check:function(b){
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
var f=ig.$new("div");
f.id=b;
document.body.appendChild(f);
$("#"+f.id).css("float","left");
$("#"+f.id).css("width",this.size.x*multiplier);
$("#"+f.id).css("height",this.size.y*multiplier);
$("#"+f.id).css("position","absolute");
var l=w/2-destW/2,n=h/
2-destH/2;
w==mobileWidth?($("#"+f.id).css("left",this.pos.x),$("#"+f.id).css("top",this.pos.y)):($("#"+f.id).css("left",l+this.pos.x*multiplier),$("#"+f.id).css("top",n+this.pos.y*multiplier));
e?$("#"+f.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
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
ig.module("plugins.fadekill").requires("impact.entity").defines(function(){
ig.Entity.inject({
fadeKillTimer:null,update:function(){
this.parent();
this.fadeKillTimer&&(this.currentAnim.alpha=this.fadeKillTimer.delta().map(-this.fadeKillTimer.target,0,1,0),0<this.fadeKillTimer.delta()&&this.kill())
},fadeKill:function(b){
this.fadeKillTimer=new ig.Timer(b)
}
})
});
ig.baked=!0;

ig.module("game.entities.settings-button-restart").requires("impact.entity","plugins.scale","plugins.fadekill").defines(function(){
EntitySettingsButtonRestart=ig.Entity.extend({
button:new ig.Image("media/graphics/game/ui/button_restart_1png.png"),zIndex:1001,clickonce:!1,done:!1,offset:{
x:0,y:0
},size:{
x:56,y:59
},type:ig.Entity.TYPE.A,init:function(b,c,d){
this.parent(b,c,d);
this.animSheet=new ig.AnimationSheet(this.button.path,this.size.x,this.size.y);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle;

this.end={
x:this.pos.x+this.size.x,y:this.pos.y+this.size.y
};
this.center={
x:this.pos.x+this.size.x/2,y:this.pos.y+this.size.y/2
}
},update:function(){
this.parent();
var b=ig.game.getEntitiesByType(EntityPointerSelector)[0];
(b.pos.x<this.pos.x||b.pos.x>this.end.x||b.pos.y<this.pos.y||b.pos.y>this.end.y)&&!0===this.clickonce&&this.released()
},draw:function(){
this.parent()
},clicked:function(){
!this.clickonce&&!this.done&&(ig.soundHandler.sfxPlayer.play("click"),this.setScale(0.9,0.9),this.done=this.clickonce=
!0)
},released:function(){
this.clickonce&&("tutorial"!==ig.game.state?ig.game.director.jumpTo(LevelGame):ig.game.director.jumpTo(LevelTutorial),this.setScale(1,1),this.clickonce=!1)
}
})
});
ig.baked=!0;

ig.module("game.entities.settings-board").requires("impact.entity","plugins.scale","plugins.fadekill","game.entities.settings-button-restart").defines(function(){
EntitySettingsBoard=ig.Entity.extend({
size:{
x:453,y:330
},type:ig.Entity.TYPE.A,zIndex:1E3,musicIcon:new ig.Image("media/graphics/game/ui/music_icon.png"),soundIcon:new ig.Image("media/graphics/game/ui/sound_icon.png"),animSheet:new ig.AnimationSheet("media/graphics/game/ui/window.png",453,330),label:new ig.Image("media/graphics/game/ui/button_settings_1png.png"),
init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.center={
x:this.pos.x+this.size.x/2,y:this.pos.y+this.size.y/2
};
this.myTween=this.tween({
pos:{
y:100
}
},0.2,{
easing:ig.Tween.Easing.Quadratic.EaseInOut
}).start();
this.Tween=this.tween({
pos:{
y:-332
}
},0.2,{
easing:ig.Tween.Easing.Quadratic.EaseInOut,onComplete:function(){
this.kill()
}.bind(this)
});
this.end={
x:this.pos.x+this.size.x,y:this.pos.y+this.size.y
};
switch(ig.game.state){
case "play":this.home=ig.game.spawnEntity(EntitySettingsButtonHome,
this.center.x-99,this.center.y+80);
this.restart=ig.game.spawnEntity(EntitySettingsButtonRestart,this.center.x-33,this.center.y+80);
this.ok=ig.game.spawnEntity(EntitySettingsButtonOk,this.center.x+33,this.center.y+80);
break;
case "menu":this.ok=ig.game.spawnEntity(EntitySettingsButtonOk,this.center.x-23,this.center.y+80);
_SETTINGS.MoreGames.Enabled&&ig.game.getEntityByName("moregames").hide();
break;
case "tutorial":this.home=ig.game.spawnEntity(EntitySettingsButtonHome,this.center.x-99,this.center.y+
80),this.restart=ig.game.spawnEntity(EntitySettingsButtonRestart,this.center.x-33,this.center.y+80),this.ok=ig.game.spawnEntity(EntitySettingsButtonOk,this.center.x+33,this.center.y+80)
}this.state="active";
this.musicBar=ig.game.spawnEntity(EntityMusicBar);
this.musicBar.pos.x=this.center.x-this.musicBar.size.x/2+15;
this.musicBar.pos.y=this.center.y-86;
this.soundBar=ig.game.spawnEntity(EntitySoundBar);
this.soundBar.pos.x=this.center.x-this.musicBar.size.x/2+15;
this.soundBar.pos.y=this.center.y-14;
ig.game.sortEntitiesDeferred()
},
update:function(){
this.parent();
"over"===ig.game.state&&this.kill();
this.center={
x:this.pos.x+this.size.x/2,y:this.pos.y+this.size.y/2
};
this.ok.pos.y=this.center.y+80;
this.home&&(this.home.pos.y=this.center.y+80);
this.restart&&(this.restart.pos.y=this.center.y+80);
this.musicBar.pos.y=this.center.y-84;
this.soundBar.pos.y=this.center.y-12
},clicked:function(){

},kill:function(){
this.state="inactive";
this.parent();
ig.game.gamePaused=!1;
if("play"===ig.game.state||"tutorial"===ig.game.state)ig.game.pauseBut.Tween2.start(),
ig.ua.mobile&&(ig.game.joystick.Tween2.start(),ig.game.joystickRight.Tween2.start());
this.ok&&this.ok.kill();
this.home&&this.home.kill()
},draw:function(){
this.parent();
if(0.5<this.currentAnim.alpha){
var b=this.center.x-this.musicBar.size.x/2;
this.label.draw(this.center.x-this.label.width/2,this.pos.y-this.label.height/2);
this.musicIcon.draw(b-40,this.center.y-100);
this.soundIcon.draw(b-45,this.center.y-30);
this.message=ig.system.context;
this.message.fillStyle="white";
this.message.textBaseline="middle";

this.message.textAlign="center";
this.message.font="25px boldfont";
b=null===ig.game.storage.get(ig.game.highscoreKey)?0:ig.game.storage.get(ig.game.highscoreKey);
this.message.fillText(_STRINGS.Game.HighScore+b,this.pos.x+this.size.x/2,this.pos.y+215)
}
}
});
EntitySettingsButtonOk=ig.Entity.extend({
zIndex:1001,clickonce:!1,done:!1,offset:{
x:0,y:0
},size:{
x:56,y:59
},type:ig.Entity.TYPE.A,init:function(b,c,d){
this.parent(b,c,d);
"play"===ig.game.state||"tutorial"===ig.game.state?this.button=new ig.Image("media/graphics/game/ui/button_resume_1png.png"):
(ig.game.state="menu",this.button=new ig.Image("media/graphics/game/ui/button_ok_1png.png"));
this.animSheet=new ig.AnimationSheet(this.button.path,this.size.x,this.size.y);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle;
this.end={
x:this.pos.x+this.size.x,y:this.pos.y+this.size.y
};
this.center={
x:this.pos.x+this.size.x/2,y:this.pos.y+this.size.y/2
}
},update:function(){
this.parent();
var b=ig.game.getEntitiesByType(EntityPointerSelector)[0];
(b.pos.x<this.pos.x||b.pos.x>this.end.x||b.pos.y<
this.pos.y||b.pos.y>this.end.y)&&!0===this.clickonce&&this.released()
},draw:function(){
this.parent()
},clicked:function(){
!this.clickonce&&!this.done&&(ig.soundHandler.sfxPlayer.play("click"),this.setScale(0.9,0.9),this.done=this.clickonce=!0)
},released:function(){
this.clickonce&&(ig.game.settingsboard.Tween.start(),_SETTINGS.MoreGames.Enabled&&"menu"===ig.game.state&&ig.game.getEntityByName("moregames").show(),this.setScale(1,1),this.clickonce=!1)
}
});
EntitySettingsButtonHome=ig.Entity.extend({
button:new ig.Image("media/graphics/game/ui/button_home_1png.png"),
zIndex:1001,clickonce:!1,done:!1,offset:{
x:0,y:0
},size:{
x:56,y:59
},type:ig.Entity.TYPE.A,init:function(b,c,d){
this.parent(b,c,d);
this.animSheet=new ig.AnimationSheet(this.button.path,this.size.x,this.size.y);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle;
this.end={
x:this.pos.x+this.size.x,y:this.pos.y+this.size.y
};
this.center={
x:this.pos.x+this.size.x/2,y:this.pos.y+this.size.y/2
}
},update:function(){
this.parent();
var b=ig.game.getEntitiesByType(EntityPointerSelector)[0];
(b.pos.x<this.pos.x||
b.pos.x>this.end.x||b.pos.y<this.pos.y||b.pos.y>this.end.y)&&!0===this.clickonce&&this.released()
},draw:function(){
this.parent()
},clicked:function(){
!this.clickonce&&!this.done&&(ig.soundHandler.sfxPlayer.play("click"),this.setScale(0.9,0.9),this.done=this.clickonce=!0)
},released:function(){
this.clickonce&&(ig.game.director.jumpTo(LevelMenu),this.setScale(1,1),this.clickonce=!1)
}
});
EntityMusicBar=ig.Entity.extend({
size:{
x:118,y:24
},offset:{
x:-5,y:6
},type:ig.Entity.TYPE.A,pic:new ig.Image("media/graphics/game/ui/sound_slider_1.png"),
bar:new ig.Image("media/graphics/game/ui/music_slider.png"),knob:new ig.Image("media/graphics/game/ui/music_slider_3.png"),init:function(b,c,d){
this.animSheet=new ig.AnimationSheet(this.pic.path,this.size.x-10,this.size.y-12);
this.addAnim("idle",1,[0]);
this.zIndex=3020;
this.pointer=ig.game.getEntitiesByType(EntityPointerSelector)[0];
ig.game.sortEntitiesDeferred();
this.parent(b,c,d);
null!=ig.game.storage.get(ig.game.musicKey)||void 0!=ig.game.storage.get(ig.game.musicKey)?(this.bar.width=108*ig.game.storage.get(ig.game.musicKey),
this.musicVolume=ig.game.storage.get(ig.game.musicKey)):this.musicVolume=1
},update:function(){
this.parent();
this.end={
x:this.pos.x+this.size.x,y:this.pos.y+this.size.y
};
this.center={
x:this.pos.x+this.size.x/2,y:this.pos.y+this.size.y/2
};
var b=ig.game.getEntitiesByType(EntityPointerSelector)[0];
(b.pos.x<this.pos.x-100||this.pointer.pos.x>this.end.x+100||b.pos.y<this.pos.y-50&&this.pointer.pos.y>this.end.x+50)&&this.released()
},draw:function(){
this.parent();
null!==ig.game.storage.get(ig.game.musicKey)&&
void 0!==ig.game.storage.get(ig.game.musicKey)?(this.bar.width=1<=108*ig.game.storage.get(ig.game.musicKey)?108*ig.game.storage.get(ig.game.musicKey):1,this.bar.draw(this.pos.x,this.pos.y-6),this.knob.draw(this.pos.x+(108>=this.bar.width?this.bar.width:108)-this.knob.width/2,this.pos.y-this.knob.height/3-6)):(this.bar.width=108,this.bar.draw(this.pos.x,this.pos.y-6),this.knob.draw(this.pos.x+this.bar.width-this.knob.width/2,this.pos.y-this.knob.height/3-6))
},clicked:function(){
ig.game.musicBarActive=
!0;
ig.game.soundBarActive=!1;
!this.clickonce&&!ig.game.soundBarActive&&!this.inactive&&(ig.soundHandler.sfxPlayer.play("click"),this.clickonce=!0)
},clicking:function(){
if(!ig.game.soundBarActive){
var b=ig.game.getEntitiesByType(EntityPointerSelector)[0];
b.pos.x>=this.pos.x-100&&this.pointer.pos.x<=this.end.x+100&&(this.bar.width=b.pos.x>=this.end.x?108:1<=Math.max(this.size.x*((b.pos.x-this.pos.x)/this.size.x))?Math.max(this.size.x*((b.pos.x-this.pos.x)/this.size.x)):1,this.musicVolume=0.08<(this.pointer.pos.x-
this.pos.x)/this.size.x?(this.pointer.pos.x-this.pos.x)/this.size.x:0,1<this.musicVolume&&(this.musicVolume=1),ig.soundHandler.bgmPlayer.volume(this.musicVolume),ig.game.storage.set(ig.game.musicKey,this.musicVolume));
ig.game.musicBarActive=!0
}
},released:function(){
this.clickonce&&(this.clickonce=ig.game.musicBarActive=!1)
}
});
EntitySoundBar=ig.Entity.extend({
size:{
x:118,y:24
},offset:{
x:-5,y:6
},type:ig.Entity.TYPE.A,pic:new ig.Image("media/graphics/game/ui/sound_slider_1.png"),bar:new ig.Image("media/graphics/game/ui/sound_slider_2.png"),
knob:new ig.Image("media/graphics/game/ui/sound_slider_3.png"),init:function(b,c,d){
this.animSheet=new ig.AnimationSheet(this.pic.path,this.size.x-10,this.size.y-12);
this.addAnim("idle",1,[0]);
this.zIndex=3020;
this.pointer=ig.game.getEntitiesByType(EntityPointerSelector)[0];
ig.game.sortEntitiesDeferred();
this.parent(b,c,d);
null!=ig.game.storage.get(ig.game.soundKey)&&void 0!=ig.game.storage.get(ig.game.soundKey)?(this.bar.width=Math.max(108*ig.game.storage.get(ig.game.soundKey)),this.musicVolume=
ig.game.storage.get(ig.game.soundKey)):this.musicVolume=1
},update:function(){
this.parent();
this.end={
x:this.pos.x+this.size.x,y:this.pos.y+this.size.y
};
this.center={
x:this.pos.x+this.size.x/2,y:this.pos.y+this.size.y/2
};
var b=ig.game.getEntitiesByType(EntityPointerSelector)[0];
(b.pos.x<this.pos.x-100||this.pointer.pos.x>this.end.x+100||b.pos.y<this.pos.y-50&&this.pointer.pos.y>this.end.x+50)&&this.released()
},draw:function(){
this.parent();
null!=ig.game.storage.get(ig.game.soundKey)&&void 0!=ig.game.storage.get(ig.game.soundKey)?
(this.bar.width=1<=108*ig.game.storage.get(ig.game.soundKey)?Math.max(108*ig.game.storage.get(ig.game.soundKey)):1,this.bar.draw(this.pos.x,this.pos.y-6),this.knob.draw(this.pos.x+(108>=this.bar.width?this.bar.width:108)-this.knob.width/2,this.pos.y-this.knob.height/3-6)):(this.bar.width=108,this.bar.draw(this.pos.x,this.pos.y-6),this.knob.draw(this.pos.x+this.bar.width-this.knob.width/2,this.pos.y-this.knob.height/3-6))
},clicked:function(){
ig.game.musicBarActive=!1;
ig.game.soundBarActive=!0;
this.clickonce||
(ig.soundHandler.sfxPlayer.play("click"),this.clickonce=!0)
},clicking:function(){
if(!ig.game.musicBarActive){
var b=ig.game.getEntitiesByType(EntityPointerSelector)[0];
ig.game.soundBarActive=!0;
b.pos.x>=this.pos.x-100&&b.pos.x<=this.end.x+100&&(this.bar.width=b.pos.x>=this.end.x?108:1<=Math.max(this.size.x*((b.pos.x-this.pos.x)/this.size.x))?Math.max(this.size.x*((b.pos.x-this.pos.x)/this.size.x)):1,this.musicVolume=0.08<(this.pointer.pos.x-this.pos.x)/this.size.x?(this.pointer.pos.x-this.pos.x)/this.size.x:
0,1<this.musicVolume&&(this.musicVolume=1),ig.soundHandler.sfxPlayer.volume(this.musicVolume),ig.game.storage.set(ig.game.soundKey,this.musicVolume))
}
},released:function(){
this.clickonce&&(this.clickonce=ig.game.soundBarActive=!1)
}
})
});
ig.baked=!0;

ig.module("game.entities.arrow").requires("impact.entity","plugins.scale","plugins.fadekill").defines(function(){
EntityArrow=ig.Entity.extend({
type:ig.Entity.TYPE.A,collides:ig.Entity.COLLIDES.PASSIVE,zIndex:4E3,init:function(b,c,d){
this.parent(b,c,d);
this.pauser=this.clickedTwice=this.clickedOnce=!1;
this.end={
x:this.pos.x+this.size.x,y:this.pos.y+this.size.y
};
this.center={
x:this.pos.x+this.size.x/2,y:this.pos.y+this.size.y/2
};
this.Tween=this.tween({
pos:{
y:-60
}
},0.2,{
easing:ig.Tween.Easing.Quadratic.EaseInOut
});

this.Tween2=this.tween({
pos:{
y:5
}
},0.2,{
easing:ig.Tween.Easing.Quadratic.EaseInOut
});
this.multitouch=new Multitouch
},update:function(){
this.parent();
var b=ig.game.getEntitiesByType(EntityPointerSelector)[0];
(b.pos.x<this.pos.x||b.pos.x>this.end.x||b.pos.y<this.pos.y||b.pos.y>this.end.y)&&!0===this.clickonce&&this.released()
},clicked:function(){
this.setScale(0.9,0.9);
this.clickonce||(this.clickonce=!0)
},released:function(){
this.setScale(1,1);
this.clickonce&&(this.clickonce=!1)
}
});
EntityArrowUp=EntityArrow.extend({
type:ig.Entity.TYPE.A,
collides:ig.Entity.COLLIDES.PASSIVE,animSheet:new ig.AnimationSheet("media/graphics/game/ui/up.png",73,62),size:{
x:73,y:62
},zIndex:4E3,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.multitouch=new Multitouch
},update:function(){
this.parent()
},clicked:function(){
ig.game.player.dead||this.parent()
},clicking:function(){
if(!ig.game.player.dead&&(this.value=null!=this.getTouchesPos()?this.getTouchesPos():null,null!=this.value))for(var b=0;
b<this.value.length;
b++)if(1>this.value.length)this.released();

else{
ig.game.player.thrust=300;
var c=ig.game.player.currentAnim.angle;
ig.game.player.currentAnim=ig.game.player.anims.boost;
ig.game.player.currentAnim.angle=c
}
},getTouchesPos:function(){
return this.multitouch.getTouchesPos()
},released:function(){
if(!ig.game.player.dead){
this.parent();
ig.game.player.thrust=0;
ig.game.player.friction.y=100;
ig.game.player.friction.x=100;
var b=ig.game.player.currentAnim.angle;
ig.game.player.currentAnim=ig.game.player.anims.idle;
ig.game.player.currentAnim.angle=b
}
}
});
EntityArrowLeft=
EntityArrow.extend({
type:ig.Entity.TYPE.A,collides:ig.Entity.COLLIDES.PASSIVE,animSheet:new ig.AnimationSheet("media/graphics/game/ui/left.png",62,73),size:{
x:62,y:73
},zIndex:4E3,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.multitouch=new Multitouch
},update:function(){
this.parent()
},getTouchesPos:function(){
return this.multitouch.getTouchesPos()
},clicked:function(){
ig.game.player.dead||this.parent()
},clicking:function(){
ig.game.player.dead||(this.value=null!=this.getTouchesPos()?
this.getTouchesPos():null,null!=this.value&&(1>this.value.length?this.released():ig.game.player.currentAnim.angle-=(5).toRad()))
},released:function(){
ig.game.player.dead||this.parent()
}
});
EntityArrowRight=EntityArrow.extend({
type:ig.Entity.TYPE.A,collides:ig.Entity.COLLIDES.PASSIVE,animSheet:new ig.AnimationSheet("media/graphics/game/ui/right.png",62,73),size:{
x:62,y:73
},zIndex:4E3,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.multitouch=new Multitouch
},update:function(){
this.parent()
},
getTouchesPos:function(){
return this.multitouch.getTouchesPos()
},clicked:function(){
ig.game.player.dead||this.parent()
},clicking:function(){
ig.game.player.dead||(this.value=null!=this.getTouchesPos()?this.getTouchesPos():null,null!=this.value&&(1>this.value.length?this.released():ig.game.player.currentAnim.angle+=(5).toRad()))
},released:function(){
ig.game.player.dead||this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.menu.menu-play").requires("impact.entity","plugins.scale").defines(function(){
EntityMenuPlay=ig.Entity.extend({
size:{
x:186,y:59
},type:ig.Entity.TYPE.A,zIndex:999,clickedOnce:!1,init:function(b,c,d){
this.animSheet=new ig.AnimationSheet("media/graphics/game/ui/menu_play.png",186,59);
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.center={
x:this.pos.x+this.size.x/2,y:this.pos.y+this.size.y/2
};
this.end={
x:this.pos.x+this.size.x,y:this.pos.y+this.size.y
};
ig.game.spawnEntity(EntityPointerSelector,
50,50);
ig.game.sortEntitiesDeferred()
},update:function(){
this.parent();
this.center={
x:this.pos.x+this.size.x/2,y:this.pos.y+this.size.y/2
};
var b=ig.game.getEntitiesByType(EntityPointerSelector)[0];
(b.pos.x>this.pos.x+this.size.x||b.pos.x<this.pos.x||b.pos.y>this.pos.y+this.size.y||b.pos.y<this.pos.y)&&this.clickedOnce&&this.released()
},clicked:function(){
"active"!==ig.game.settingsboard.state&&!this.clickedOnce&&(ig.soundHandler.sfxPlayer.play("click"),this.clickedOnce=!0,this.setScale(0.9,0.9),ig.game.storage.get(ig.game.tutorialKey)?
ig.game.director.jumpTo(LevelGame):ig.game.director.jumpTo(LevelTutorial))
},released:function(){
this.setScale(1,1)
},kill:function(){
this.parent()
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("impact.entity-pool").requires("impact.game").defines(function(){
ig.EntityPool={
pools:{

},mixin:{
staticInstantiate:function(b,c,d){
return ig.EntityPool.getFromPool(this.classId,b,c,d)
},erase:function(){
ig.EntityPool.putInPool(this)
}
},enableFor:function(b){
b.inject(this.mixin)
},getFromPool:function(b,c,d,e){
b=this.pools[b];
if(!b||!b.length)return null;
b=b.pop();
b.reset(c,d,e);
return b
},putInPool:function(b){
this.pools[b.classId]?this.pools[b.classId].push(b):this.pools[b.classId]=[b]
},drainPool:function(b){
delete this.pools[b]
},
drainAllPools:function(){
this.pools={

}
}
};
ig.Game.inject({
loadLevel:function(b){
ig.EntityPool.drainAllPools();
this.parent(b)
}
})
});
ig.baked=!0;

ig.module("game.entities.explosion").requires("impact.entity","plugins.fadekill").defines(function(){
EntityExplosion=ig.Entity.extend({
animSheet:new ig.AnimationSheet("media/graphics/game/effects/explosion.png",113,101),size:{
x:113,y:101
},killing:!1,zIndex:90,init:function(b,c,d){
this.parent(b,c,d);
ig.soundHandler.sfxPlayer.play("hit");
this.addAnim("explode",0.03,[0,1,2,3,4,5,6,7,8,8,8,8,8,8],!0)
},update:function(){
ig.game.gamePaused?(this.paused=!0,this.frame=this.currentAnim.frame):(!ig.game.gamePaused&&
this.paused&&(this.paused=!1,this.currentAnim.gotoFrame(this.frame)),this.parent(),13===this.anims.explode.frame&&this.kill())
}
});
EntityBombExplosion=ig.Entity.extend({
animSheet:new ig.AnimationSheet("media/graphics/game/effects/explosion.png",113,101),size:{
x:113,y:101
},type:ig.Entity.TYPE.A,collides:ig.Entity.COLLIDES.PASSIVE,checkAgainst:ig.Entity.TYPE.B,zIndex:90,thrust:600,killing:!1,name:"bomb",init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("explode",0.03,[0,1,2,3,4,5,6,7,8,8,8,8,8,8],
!0);
ig.soundHandler.sfxPlayer.play("bomb")
},draw:function(){
this.parent()
},update:function(){
ig.game.gamePaused?(this.paused=!0,this.frame=this.currentAnim.frame):(!ig.game.gamePaused&&this.paused&&(this.paused=!1,this.currentAnim.gotoFrame(this.frame)),this.parent(),11===this.anims.explode.frame&&"done"!==this.name&&(this.name="done"),13===this.anims.explode.frame&&this.kill(),this.angleR=this.currentAnim.angle,this.cx=this.pos.x+this.size.x/2,this.cy=this.pos.y+this.size.y/2,this.getVertices())
},
getVertices:function(){
var b=this.pos.x,c=this.pos.y,d=this.pos.x+this.size.x,e=this.pos.y,f=this.pos.x+this.size.x,l=this.pos.y+this.size.y,n=this.pos.x,p=this.pos.y+this.size.y;
this.vt1={
x:(b-this.cx)*Math.cos(this.angleR)-(c-this.cy)*Math.sin(this.angleR)+this.cx,y:(c-this.cy)*Math.cos(this.angleR)+(b-this.cx)*Math.sin(this.angleR)+this.cy
};
this.vt2={
x:(d-this.cx)*Math.cos(this.angleR)-(e-this.cy)*Math.sin(this.angleR)+this.cx,y:(e-this.cy)*Math.cos(this.angleR)+(d-this.cx)*Math.sin(this.angleR)+
this.cy
};
this.vt3={
x:(f-this.cx)*Math.cos(this.angleR)-(l-this.cy)*Math.sin(this.angleR)+this.cx,y:(l-this.cy)*Math.cos(this.angleR)+(f-this.cx)*Math.sin(this.angleR)+this.cy
};
this.vt4={
x:(n-this.cx)*Math.cos(this.angleR)-(p-this.cy)*Math.sin(this.angleR)+this.cx,y:(p-this.cy)*Math.cos(this.angleR)+(n-this.cx)*Math.sin(this.angleR)+this.cy
};
return this.vertices=[this.vt1,this.vt2,this.vt3,this.vt4]
}
})
});
ig.baked=!0;

ig.module("game.entities.enemy").requires("impact.entity","impact.entity-pool","plugins.fadekill","game.entities.explosion").defines(function(){
var b=function(b,d){
b=Math.ceil(b);
d=Math.floor(d);
return Math.floor(Math.random()*(d-b+1))+b
};
EntityEnemy=ig.Entity.extend({
type:ig.Entity.TYPE.B,collides:ig.Entity.COLLIDES.PASSIVE,checkAgainst:ig.Entity.TYPE.A,size:{
x:98,y:88
},zIndex:99,health:5,sprites:[new ig.Image("media/graphics/game/enemy/regular_enemy_idle1.png"),new ig.Image("media/graphics/game/enemy/regular_enemy_idle2.png"),
new ig.Image("media/graphics/game/enemy/regular_enemy_idle3.png"),new ig.Image("media/graphics/game/enemy/regular_enemy_idle4.png"),new ig.Image("media/graphics/game/enemy/regular_enemy_idle5.png")],init:function(c,d,e){
"6"===e.type||"7"===e.type?(this.color=b(1,5),this.animSheet=new ig.AnimationSheet("media/graphics/game/enemy/regular_enemy_idle"+this.color+".png",98,88)):this.animSheet=new ig.AnimationSheet("media/graphics/game/enemy/regular_enemy_idle"+e.type+".png",98,88);
ig.game.enemiesOnScreen+=
1;
ig.game.spawnDelay.set(ig.game.delay);
this.parent(c,d,e);
this.type=e.type;
this.addAnim("idle",1,[1]);
this.addAnim("explode",1,[0]);
this.setScale(0.75,0.75);
this.headingRad=this.currentAnim.angle+(270).toRad();
this.dead=!1;
this.anims.idle.alpha=0;
this.myTween=this.tween({
anims:{
idle:{
alpha:1
}
}
},0.5).start();
this.maxVel.y=2*ig.game.wave+100;
this.maxVel.x=2*ig.game.wave+100;
this.spawnTimer=new ig.Timer(2);
this.shootTimer=new ig.Timer(0);
this.isAlive=!0;
switch(this.type){
case "1":this.pos.y=b(50,500);

this.currentAnim.angle=(-90).toRad();
this.accel.x=-100;
this.accel.y=0;
break;
case "2":this.pos.x=959;
this.currentAnim.angle=(90).toRad();
this.accel.x=100;
this.accel.y=0;
break;
case "3":this.currentAnim.angle=(0).toRad();
this.accel.y=-20;
this.accel.x=0;
break;
case "4":this.currentAnim.angle=(180).toRad();
this.accel.y=60;
this.accel.x=0;
break;
case "5":c=b(1,2);
this.currentAnim.angle=1<c?(90).toRad():(-90).toRad();
this.pos.x=1<c?959:-100;
this.thrust=100+2*ig.game.wave;
this.rotateInterval=setInterval(function(){
var c=
1===b(1,2)?this.currentAnim.angle+(90).toRad():this.currentAnim.angle-(90).toRad();
this.Tweening=this.tween({
currentAnim:{
angle:c
}
},0.5);
this.Tweening.start()
}.bind(this),b(5E3,7E3));
break;
case "6":this.pos.x=-100;
this.currentAnim.angle=-(90).toRad();
this.thrust=100+2*ig.game.wave;
this.rotateInterval=setInterval(function(){
var c=1===b(1,2)?this.currentAnim.angle+(45).toRad():this.currentAnim.angle-(45).toRad();
this.Tweening=this.tween({
currentAnim:{
angle:c
}
},0.5);
this.Tweening.start()
}.bind(this),
b(5E3,7E3));
break;
case "7":this.currentAnim.angle=b(0,360).toRad();
this.thrust=100+2*ig.game.wave;
this.headingRad=this.currentAnim.angle+(270).toRad();
this.vel.x=this.thrust*Math.cos(this.headingRad);
this.vel.y=this.thrust*Math.sin(this.headingRad);
this.pos.x=0<this.vel.x?-100:960;
this.pos.y=0<this.vel.y?-100:540;
this.rotateInterval=setInterval(function(){
this.thrust=0;
this.friction.y=5*Math.abs(this.vel.y);
this.friction.x=5*Math.abs(this.vel.x);
this.vel.y=0;
this.vel.x=0;
this.myTween2=this.tween({
currentAnim:{
angle:this.angleTo(ig.game.player)+
(90).toRad()
}
},1);
this.myTween2.onComplete=function(){
this.thrust=100+2*ig.game.wave;
this.headingRad=this.currentAnim.angle+(270).toRad();
this.vel.x=this.thrust*Math.cos(this.headingRad);
this.vel.y=this.thrust*Math.sin(this.headingRad)
}.bind(this);
this.myTween2.start()
}.bind(this),b(3E3,15E3));
break;
default:this.accel.x=0;
this.accel.y=0;
return
}ig.game.sortEntitiesDeferred()
},update:function(){
this.maxVel.y=2*ig.game.wave+100;
this.maxVel.x=2*ig.game.wave+100;
if(ig.game.gamePaused)this.shootTimer.pause(),
this.spawnTimer.pause(),("5"===this.type||"6"===this.type||"7"===this.type)&&this.rotateInterval&&clearInterval(this.rotateInterval),this.paused=!0;
else{
if(this.paused&&!ig.game.gamePaused)switch(this.paused=!1,this.spawnTimer.unpause(),this.type){
case "5":this.rotateInterval=setInterval(function(){
var c=1===b(1,2)?this.currentAnim.angle+(90).toRad():this.currentAnim.angle-(90).toRad();
this.Tweening=this.tween({
currentAnim:{
angle:c
}
},0.5);
this.Tweening.start()
}.bind(this),b(5E3,7E3));
break;
case "6":this.rotateInterval=
setInterval(function(){
var c=1===b(1,2)?this.currentAnim.angle+(45).toRad():this.currentAnim.angle-(45).toRad();
this.Tweening=this.tween({
currentAnim:{
angle:c
}
},0.5);
this.Tweening.start()
}.bind(this),b(5E3,7E3));
break;
case "7":this.rotateInterval=setInterval(function(){
this.thrust=0;
this.friction.y=5*Math.abs(this.vel.y);
this.friction.x=5*Math.abs(this.vel.x);
this.vel.y=0;
this.vel.x=0;
this.myTween2=this.tween({
currentAnim:{
angle:this.angleTo(ig.game.player)+(90).toRad()
}
},1);
this.myTween2.onComplete=
function(){
this.thrust=100+2*ig.game.wave;
this.headingRad=this.currentAnim.angle+(270).toRad();
this.vel.x=this.thrust*Math.cos(this.headingRad);
this.vel.y=this.thrust*Math.sin(this.headingRad)
}.bind(this);
this.myTween2.start()
}.bind(this),b(3E3,15E3))
}this.parent();
this.cAngle=Math.round(this.currentAnim.angle.toDeg());
this.centerX=this.pos.x+this.size.x/2;
this.centerY=this.pos.y+this.size.y/2;
this.shootTimer.unpause();
0<this.spawnTimer.delta()&&(this.loopBounds(),this.onScreen=!0);
"play"===ig.game.state&&
!this.dead&&this.shoot();
this.angleR=this.currentAnim.angle;
this.cx=this.pos.x+this.size.x/2;
this.cy=this.pos.y+this.size.y/2;
this.getVertices();
if(("7"===this.type||"5"===this.type||"6"===this.type)&&!this.dead)this.thrust=100+2*ig.game.wave,this.headingRad=this.currentAnim.angle+(270).toRad(),this.vel.x=this.thrust*Math.cos(this.headingRad),this.vel.y=this.thrust*Math.sin(this.headingRad)
}
},draw:function(){
this.parent()
},shoot:function(){
if(0<this.shootTimer.delta()){
this.onScreen&&ig.soundHandler.sfxPlayer.play("enemy");

var b=Math.cos(this.currentAnim.angle+(270).toRad()),d=Math.sin(this.currentAnim.angle+(270).toRad()),e=this.pos.x+this.size.x/2,f=this.pos.y+this.size.y/2,l=Math.max(this.size.x/3,this.size.y/3),e=e+b*l,f=f+d*l,l=this.type,n=this.currentAnim.angle;
if("6"===this.type||"7"===this.type)l=this.color;
l=ig.game.spawnEntity("EntityEnemyBulletTrial",0,0,{
type:l,cAngle:n
});
l.pos.x=e-l.size.x/2;
l.pos.y=f-l.size.y/2;
l.vel.x=b*l.thrust+this.vel.x;
l.vel.y=d*l.thrust+this.vel.y;
this.shootTimer.set(46>ig.game.wave?
1.7-ig.game.wave/30:0.2)
}
},getVertices:function(){
var b=this.pos.x,d=this.pos.y+66,e=this.pos.x+this.size.x,f=this.pos.y+66,l=this.pos.x+this.size.x/2,n=this.pos.y;
this.vt1={
x:(b-this.cx)*Math.cos(this.angleR)-(d-this.cy)*Math.sin(this.angleR)+this.cx,y:(d-this.cy)*Math.cos(this.angleR)+(b-this.cx)*Math.sin(this.angleR)+this.cy
};
this.vt2={
x:(e-this.cx)*Math.cos(this.angleR)-(f-this.cy)*Math.sin(this.angleR)+this.cx,y:(f-this.cy)*Math.cos(this.angleR)+(e-this.cx)*Math.sin(this.angleR)+this.cy
};
this.vt3=
{
x:(l-this.cx)*Math.cos(this.angleR)-(n-this.cy)*Math.sin(this.angleR)+this.cx,y:(n-this.cy)*Math.cos(this.angleR)+(l-this.cx)*Math.sin(this.angleR)+this.cy
};
return this.vertices=[this.vt1,this.vt2,this.vt3]
},loopBounds:function(){
this.dead&&(this.rotateInterval&&clearInterval(this.rotateInterval),this.pauseTweens(),this.vel.x=0,this.thrust=this.vel.y=0,this.friction.y=1.2*Math.abs(this.vel.y),this.friction.x=1.2*Math.abs(this.vel.x));
switch(this.type){
case "1":this.type1LoopBounds();
break;
case "2":this.type2LoopBounds();

break;
case "3":this.type3LoopBounds();
break;
case "4":this.type4LoopBounds();
break;
case "5":this.type1LoopBounds();
break;
case "6":this.type1LoopBounds();
break;
case "7":this.type1LoopBounds()
}
},type1LoopBounds:function(){
this.pos.y<0-this.size.y&&(this.pos.y+=540+this.size.y);
540<this.pos.y&&(this.pos.y=0-this.size.y);
this.pos.x<0-this.size.x&&0>this.vel.x&&(this.pos.x=960+this.size.x,this.pos.y=b(50,500));
960<this.pos.x&&0<this.vel.x&&(this.pos.x=0-this.size.x,this.pos.y=b(50,500))
},type5LoopBounds:function(){
this.pos.y<
0-this.size.y?this.pos.y+=540-this.size.y+50:540<this.pos.y&&(this.pos.y=0-this.size.y);
this.pos.x<0-this.size.x?this.pos.x+=960+this.size.x:960<this.pos.x&&(this.pos.x=0-this.size.x)
},type4LoopBounds:function(){
this.pos.y<-this.size.y?(this.pos.y=539,this.pos.x=this.getRandomIntInclusive(50,900)):540<this.pos.y&&(this.pos.y=1-this.size.y,this.pos.x=this.getRandomIntInclusive(50,900));
this.pos.x<-this.size.x?(this.pos.x=959,this.pos.y=this.getRandomIntInclusive(50,500)):960<this.pos.x&&(this.pos.x=
1-this.size.x,this.pos.y=this.getRandomIntInclusive(50,500))
},type2LoopBounds:function(){
this.pos.y<-this.size.y?this.pos.y=this.getRandomIntInclusive(50,500):540<this.pos.y&&(this.pos.y=1-this.size.y);
this.pos.x<-this.size.x?(this.pos.x=959,this.pos.y=this.getRandomIntInclusive(50,500)):960<this.pos.x&&(this.pos.x=1-this.size.x,this.pos.y=this.getRandomIntInclusive(50,500))
},type3LoopBounds:function(){
this.pos.y<-this.size.y?(this.pos.y=539,this.pos.x=this.getRandomIntInclusive(50,900)):540<this.pos.y&&
(this.pos.y=1-this.size.y,this.pos.x=this.getRandomIntInclusive(50,900));
this.pos.x<-this.size.x?(this.pos.x=959,this.pos.y=this.getRandomIntInclusive(50,500)):960<this.pos.x&&(this.pos.x=1-this.size.x,this.pos.y=this.getRandomIntInclusive(50,500))
},getRandomIntInclusive:function(b,d){
b=Math.ceil(b);
d=Math.floor(d);
return Math.floor(Math.random()*(d-b+1))+b
},check:function(b){
if("over"!==ig.game.state&&"play"===ig.game.state){
var d=this.currentAnim.angle;
if("player"===b.name&&!0!==this.dead){
var e=
new ig.SAT.Shape(this.vertices),f=new ig.SAT.Shape(ig.game.player.vertices);
ig.game.sat.simpleShapeIntersect(e,f)&&!this.dead&&(this.accel.x=0,this.accel.y=0,this.vel.x=0,this.vel.y=0,this.friction.y=5*Math.abs(this.vel.y),this.friction.x=5*Math.abs(this.vel.x),thrust=0,this.currentAnim=this.anims.explode,this.currentAnim.angle=d,this.fadeKill(0.5),this.shootTimer.set(1),b.receiveDamage(5,this),this.dead||(ig.game.spawnEntity(EntityExplosion,this.centerX-57,this.centerY-50),this.dead=!0),this.dead=
!0,this.collides=ig.Entity.COLLIDES.NEVER)
}else if("player1"===b.name&&!0!==this.dead){
if(e=new ig.SAT.Shape(this.vertices),f=new ig.SAT.Shape(b.vertices),ig.game.sat.simpleShapeIntersect(e,f)&&!this.dead)this.collides=ig.Entity.COLLIDES.NEVER,b.kill(),this.accel.x=0,this.accel.y=0,this.vel.x=0,this.vel.y=0,this.currentAnim=this.anims.explode,this.currentAnim.angle=d,this.fadeKill(0.5),this.shootTimer.set(1),this.dead||(ig.game.spawnEntity(EntityExplosion,this.centerX-57,this.centerY-50),this.dead=
!0),this.dead=!0,this.collides=ig.Entity.COLLIDES.NEVER
}else if("bomb"===b.name&&!0!==this.dead&&(e=new ig.SAT.Shape(this.vertices),f=new ig.SAT.Shape(b.vertices),ig.game.sat.simpleShapeIntersect(e,f)&&!this.dead))this.accel.x=0,this.accel.y=0,this.vel.x=0,this.vel.y=0,this.currentAnim=this.anims.explode,this.currentAnim.angle=d,this.fadeKill(0.5),this.shootTimer.set(1),this.dead||(ig.game.spawnEntity(EntityExplosion,this.centerX-57,this.centerY-50),this.dead=!0),this.dead=!0,this.collides=ig.Entity.COLLIDES.NEVER
}else if("tutorial"===
ig.game.state)if(d=this.currentAnim.angle,"player"===b.name&&!0!=this.dead&&!ig.game.shootPhaseComplete){
if(e=new ig.SAT.Shape(this.vertices),f=new ig.SAT.Shape(ig.game.player.vertices),ig.game.sat.simpleShapeIntersect(e,f)&&!this.dead)this.accel.x=0,this.accel.y=0,this.vel.x=0,this.vel.y=0,this.friction.y=5*Math.abs(this.vel.y),this.friction.x=5*Math.abs(this.vel.x),thrust=0,this.currentAnim=this.anims.explode,this.currentAnim.angle=d,this.fadeKill(0.5),this.shootTimer.set(1),b.receiveDamage(5,this),
this.dead||(ig.game.spawnEntity(EntityExplosion,this.centerX-57,this.centerY-50),this.dead=!0),this.dead=!0,this.collides=ig.Entity.COLLIDES.NEVER
}else if("player1"===b.name&&!0!=this.dead&&!ig.game.shootPhaseComplete){
if(e=new ig.SAT.Shape(this.vertices),f=new ig.SAT.Shape(b.vertices),ig.game.sat.simpleShapeIntersect(e,f)&&!this.dead)b.kill(),this.accel.x=0,this.accel.y=0,this.vel.x=0,this.vel.y=0,this.currentAnim=this.anims.explode,this.currentAnim.angle=d,this.fadeKill(0.5),this.shootTimer.set(1),
this.dead||(ig.game.spawnEntity(EntityExplosion,this.centerX-57,this.centerY-50),this.dead=!0),this.dead=!0,this.collides=ig.Entity.COLLIDES.NEVER
}else if("bomb"==b.name&&!0!=this.dead&&(e=new ig.SAT.Shape(this.vertices),f=new ig.SAT.Shape(b.vertices),ig.game.sat.simpleShapeIntersect(e,f)&&!this.dead))this.accel.x=0,this.accel.y=0,this.vel.x=0,this.vel.y=0,this.currentAnim=this.anims.explode,this.currentAnim.angle=d,this.fadeKill(0.5),this.shootTimer.set(1),this.dead||(ig.game.spawnEntity(EntityExplosion,
this.centerX-57,this.centerY-50),this.dead=!0),this.dead=!0,this.collides=ig.Entity.COLLIDES.NEVER
},kill:function(){
this.parent();
"tutorial"===ig.game.state&&(ig.game.getEntitiesByType(EntityToolTip)[0]&&!0!==ig.game.shootPhaseComplete&&ig.game.getEntitiesByType(EntityTutorialController)[0].tooltip.myTween2.start(),ig.game.shootPhaseComplete=!0);
ig.game.score+=1;
ig.game.enemiesOnScreen-=1;
this.isAlive=!1;
this.dead=!0;
this.rotateInterval&&clearInterval(this.rotateInterval)
}
});
EntityEnemyBulletTrial=
ig.Entity.extend({
type:ig.Entity.TYPE.B,collides:ig.Entity.COLLIDES.PASSIVE,checkAgainst:ig.Entity.TYPE.A,size:{
x:9,y:11
},offset:{
x:0,y:6
},zIndex:90,sprites:[new ig.Image("media/graphics/game/enemy/regular_enemy_bullet_1.png"),new ig.Image("media/graphics/game/enemy/regular_enemy_bullet_2.png"),new ig.Image("media/graphics/game/enemy/regular_enemy_bullet_3.png"),new ig.Image("media/graphics/game/enemy/regular_enemy_bullet_4.png"),new ig.Image("media/graphics/game/enemy/regular_enemy_bullet_5.png")],
init:function(b,d,e){
this.thrust=150+2*ig.game.wave;
this.type=e.type;
this.animSheet=new ig.AnimationSheet("media/graphics/game/enemy/regular_enemy_bullet_"+this.type+".png",9,23);
this.parent(b,d,e);
this.addAnim("idle",1,[0]);
this.currentAnim.angle=e.cAngle;
this.setScale(0.75,0.75);
this.maxVel.y+=1E7;
this.maxVel.x+=1E7
},reset:function(b,d,e){
this.parent(b,d,e);
this.setScale(0.5,0.5)
},update:function(){
ig.game.gamePaused||(this.parent(),(-20>this.pos.x||1E3<this.pos.x)&&this.kill(),(-20>this.pos.y||
560<this.pos.y)&&this.kill(),this.angleR=this.currentAnim.angle,this.cx=this.pos.x+this.size.x/2,this.cy=this.pos.y+this.size.y/2,this.getVertices(),this.headingRad=this.currentAnim.angle+(270).toRad())
},getVertices:function(){
var b=this.pos.x,d=this.pos.y,e=this.pos.x+this.size.x,f=this.pos.y,l=this.pos.x+this.size.x,n=this.pos.y+this.size.y/2,p=this.pos.x,j=this.pos.y+this.size.y/2;
this.vt1={
x:(b-this.cx)*Math.cos(this.angleR)-(d-this.cy)*Math.sin(this.angleR)+this.cx,y:(d-this.cy)*Math.cos(this.angleR)+
(b-this.cx)*Math.sin(this.angleR)+this.cy
};
this.vt2={
x:(e-this.cx)*Math.cos(this.angleR)-(f-this.cy)*Math.sin(this.angleR)+this.cx,y:(f-this.cy)*Math.cos(this.angleR)+(e-this.cx)*Math.sin(this.angleR)+this.cy
};
this.vt3={
x:(l-this.cx)*Math.cos(this.angleR)-(n-this.cy)*Math.sin(this.angleR)+this.cx,y:(n-this.cy)*Math.cos(this.angleR)+(l-this.cx)*Math.sin(this.angleR)+this.cy
};
this.vt4={
x:(p-this.cx)*Math.cos(this.angleR)-(j-this.cy)*Math.sin(this.angleR)+this.cx,y:(j-this.cy)*Math.cos(this.angleR)+
(p-this.cx)*Math.sin(this.angleR)+this.cy
};
return this.vertices=[this.vt1,this.vt2,this.vt3,this.vt4]
},check:function(b){
if("over"!==ig.game.state)if("player"===b.name&&!0!=this.dead){
var d=new ig.SAT.Shape(this.vertices),e=new ig.SAT.Shape(ig.game.player.vertices);
if(result=ig.game.sat.simpleShapeIntersect(d,e))b.receiveDamage(5,this),this.kill()
}else if("player1"==b.name&&!0!=this.dead){
if(d=new ig.SAT.Shape(this.vertices),e=new ig.SAT.Shape(b.vertices),result=ig.game.sat.simpleShapeIntersect(d,
e))b.kill(),this.kill()
}else"bomb"==b.name&&!0!=this.dead&&(d=new ig.SAT.Shape(this.vertices),e=new ig.SAT.Shape(b.vertices),(result=ig.game.sat.simpleShapeIntersect(d,e))&&this.kill())
}
})
});
ig.baked=!0;

ig.module("game.entities.menu.menu-enemy").requires("impact.entity","plugins.fadekill","game.entities.enemy").defines(function(){
EntityMenuEnemy=ig.Entity.extend({
type:ig.Entity.TYPE.A,collides:ig.Entity.COLLIDES.NEVER,size:{
x:125,y:116
},zIndex:100,sprites:[new ig.Image("media/graphics/game/enemy/big_enemy_idle_2.png"),new ig.Image("media/graphics/game/enemy/big_enemy_idle_1.png"),new ig.Image("media/graphics/game/enemy/regular_enemy_idle_2.png"),new ig.Image("media/graphics/game/enemy/tiny_enemy_idle_3.png")],
init:function(b,c,d){
this.parent(b,c,d);
this.size={
x:this.sprites[0].width,y:this.sprites[0].height
};
this.shootTimer=new ig.Timer(2);
switch(this.kind){
case 1:this.animSheet=new ig.AnimationSheet("media/graphics/game/enemy/big_enemy_idle_2.png",this.sprites[this.kind-1].width,this.sprites[this.kind-1].height);
this.addAnim("idle",1,[0]);
this.currentAnim.pivot.x=this.pos.x+this.size.x;
this.currentAnim.angle=(90).toRad();
this.myTween=this.tween({
currentAnim:{
angle:this.currentAnim.angle+(360).toRad()
}
},
45,{
loop:ig.Tween.Loop.Revert
}).start();
break;
case 2:this.animSheet=new ig.AnimationSheet("media/graphics/game/enemy/big_enemy_idle_1.png",this.sprites[this.kind-1].width,this.sprites[this.kind-1].height);
this.addAnim("idle",1,[0]);
this.currentAnim.pivot.x=this.pos.x+this.size.x;
this.currentAnim.angle=(0).toRad();
this.myTween=this.tween({
currentAnim:{
angle:this.currentAnim.angle+(360).toRad()
}
},45,{
loop:ig.Tween.Loop.Revert
}).start();
break;
case 3:this.animSheet=new ig.AnimationSheet("media/graphics/game/enemy/regular_enemy_idle_2.png",
this.sprites[this.kind-1].width,this.sprites[this.kind-1].height);
this.addAnim("idle",1,[0]);
this.currentAnim.pivot.x=this.pos.x+this.size.x;
this.currentAnim.angle=(180).toRad();
this.myTween=this.tween({
currentAnim:{
angle:this.currentAnim.angle+(360).toRad()
}
},45,{
loop:ig.Tween.Loop.Revert
}).start();
break;
case 4:this.animSheet=new ig.AnimationSheet("media/graphics/game/enemy/tiny_enemy_idle_3.png",this.sprites[this.kind-1].width,this.sprites[this.kind-1].height),this.addAnim("idle",1,[0]),this.currentAnim.pivot.x=
this.pos.x+this.size.x,this.currentAnim.angle=(270).toRad(),this.myTween=this.tween({
currentAnim:{
angle:this.currentAnim.angle+(360).toRad()
}
},45,{
loop:ig.Tween.Loop.Revert
}).start()
}
},update:function(){
this.parent()
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.menu.menu-settings").requires("impact.entity","plugins.scale").defines(function(){
EntityMenuSettings=ig.Entity.extend({
size:{
x:186,y:59
},type:ig.Entity.TYPE.A,zIndex:999,clickedOnce:!1,animSheet:new ig.AnimationSheet("media/graphics/game/ui/button_settings_1png.png",186,59),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.center={
x:this.pos.x+this.size.x/2,y:this.pos.y+this.size.y/2
};
this.end={
x:this.pos.x+this.size.x,y:this.pos.y+this.size.y
};
ig.game.spawnEntity(EntityPointerSelector,
50,50);
ig.game.sortEntitiesDeferred()
},update:function(){
this.parent();
this.center={
x:this.pos.x+this.size.x/2,y:this.pos.y+this.size.y/2
};
var b=ig.game.getEntitiesByType(EntityPointerSelector)[0];
(b.pos.x>this.pos.x+this.size.x||b.pos.x<this.pos.x||b.pos.y>this.pos.y+this.size.y||b.pos.y<this.pos.y)&&this.clickedOnce&&this.released()
},clicked:function(){
(void 0===ig.game.settingsboard||"active"!==ig.game.settingsboard.state)&&this.setScale(0.9,0.9);
this.clickedOnce=!0
},released:function(){
if(void 0===
ig.game.settingsboard||"active"!=ig.game.settingsboard.state)ig.game.settingsboard=ig.game.spawnEntity(EntitySettingsBoard,ig.system.width/2-226.5,-330),ig.soundHandler.sfxPlayer.play("click"),this.setScale(1,1);
this.clickedOnce=!1
},kill:function(){
this.parent()
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.menu.menu-controller").requires("impact.entity","plugins.scale","game.entities.settings-board","game.entities.arrow","game.entities.menu.menu-play","game.entities.menu.menu-enemy","game.entities.menu.menu-settings").defines(function(){
EntityMenuController=ig.Entity.extend({
size:{
x:50,y:50
},scoreInterval:3,waveInterval:5,maxEnemies:2,life:new ig.Image("media/graphics/game/ui/life_icon.png"),init:function(b,c,d){
this.parent(b,c,d);
ig.game.state="menu";
ig.game.settingsboard=
"";
ig.game.gamePaused=!1;
ig.game.over=!1;
ig.global.wm||(ig.game.spawnEntity(EntityMenuSettings,ig.system.width/2+15,400),ig.game.spawnEntity(EntityMenuPlay,ig.system.width/2-196,400),this.btnMoreGames=ig.game.spawnEntity(EntityButtonMoreGames,ig.system.width/2-93,470),this.btnMoreGames.pos.y=470,ig.game.spawnEntity(EntityMenuEnemy,ig.system.width/2-315,250,{
kind:2
}),ig.game.spawnEntity(EntityMenuEnemy,ig.system.width/2-315,250,{
kind:1
}),ig.game.spawnEntity(EntityMenuEnemy,ig.system.width/2-315,250,
{
kind:3
}),ig.game.spawnEntity(EntityMenuEnemy,ig.system.width/2-315,250,{
kind:4
}),ig.game.sortEntitiesDeferred())
},update:function(){
this.parent()
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.menu.menu-player").requires("impact.entity","plugins.fadekill","impact.entity-pool").defines(function(){
EntityMenuPlayer=ig.Entity.extend({
type:ig.Entity.TYPE.A,collides:ig.Entity.COLLIDES.NEVER,size:{
x:125,y:116
},zIndex:200,title:new ig.Image("media/graphics/game/menu/title_logo.png"),animSheet:new ig.AnimationSheet("media/graphics/game/player/ship.png",125,116),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("boost",1,[3]);
this.shootTimer=new ig.Timer(0);
this.addAnim("boost1",
0.0050,[1,2,2,2,3,1]);
this.currentAnim=this.anims.boost1;
ig.global.wm||(this.myTween=this.tween({
currentAnim:{
angle:(-3).toRad()
}
},2.5,{
loop:ig.Tween.Loop.Reverse,easing:ig.Tween.Easing.Sinusoidal.EaseInOut
}),this.myTween2=this.tween({
pos:{
x:this.pos.x-20
}
},2.5,{
loop:ig.Tween.Loop.Reverse,easing:ig.Tween.Easing.Sinusoidal.EaseInOut
}),this.initTween=this.tween({
pos:{
y:this.pos.y-70
}
},2.5,{
easing:ig.Tween.Easing.Sinusoidal.EaseInOut,onComplete:function(){
this.currentAnim=this.anims.boost
}.bind(this)
}).start())
},
draw:function(){
this.parent();
this.title.draw(ig.system.width/2-this.title.width/2,50)
},update:function(){
this.parent();
if(0<=this.shootTimer.delta()&&!0!=this.shoot){
this.shoot=!0;
var b=Math.cos(this.currentAnim.angle+(270).toRad()),c=Math.sin(this.currentAnim.angle+(270).toRad()),d=this.pos.x+this.size.x/2,e=this.pos.y+this.size.y/2,f=Math.max(this.size.x/3,this.size.y/3),d=d+b*f,e=e+c*f,f=ig.game.spawnEntity("EntityMenuBullet");
f.pos.x=d-f.size.x/2;
f.pos.y=e-f.size.y/2;
f.maxVel.x+=Math.abs(this.vel.x);

f.maxVel.y+=Math.abs(this.vel.y);
f.vel.x=b*f.thrust+this.vel.x;
f.vel.y=c*f.thrust+this.vel.y;
ig.soundHandler.sfxPlayer.play("laser");
this.shootTimer.set(2)
}
}
});
EntityMenuBullet=ig.Entity.extend({
type:ig.Entity.TYPE.A,collides:ig.Entity.COLLIDES.PASSIVE,checkAgainst:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/game/player/ship_bullet.png",11,28),size:{
x:11,y:28
},zIndex:90,maxVel:{
x:1E4,y:1E5
},health:4,thrust:600,name:"player1",init:function(b,c,d){
this.parent(b,c,d);
ig.game.getEntitiesByType(EntityMenuPlayer)[0].shoot=
!1;
this.addAnim("idle",1,[0]);
this.setScale(0.75,0.75);
this.currentAnim.angle=ig.game.getEntitiesByType(EntityMenuPlayer)[0].currentAnim.angle;
ig.game.sortEntitiesDeferred()
},reset:function(b,c,d){
this.parent(b,c,d);
ig.game.getEntitiesByType(EntityMenuPlayer)[0].shoot=!1;
this.setScale(0.75,0.75);
this.currentAnim.angle=ig.game.getEntitiesByType(EntityMenuPlayer)[0].currentAnim.angle;
Math.cos(ig.game.getEntitiesByType(EntityMenuPlayer)[0].currentAnim.angle+(270).toRad());
this.vel.y=Math.sin(ig.game.getEntitiesByType(EntityMenuPlayer)[0].currentAnim.angle+
(270).toRad())*this.thrust;
ig.game.sortEntitiesDeferred()
},update:function(){
ig.game.gamePaused||(this.parent(),(-20>this.pos.x||1E3<this.pos.x)&&this.kill(),(-50>this.pos.y||560<this.pos.y)&&this.kill(),this.angleR=this.currentAnim.angle,this.cx=this.pos.x+this.size.x/2,this.cy=this.pos.y+this.size.y/2,this.getVertices())
},kill:function(){
this.parent()
},check:function(b){
b.dead&&(this.name="null")
},draw:function(){
this.parent()
},getVertices:function(){
var b=this.pos.x,c=this.pos.y,d=this.pos.x+this.size.x,
e=this.pos.y,f=this.pos.x+this.size.x,l=this.pos.y+this.size.y/2,n=this.pos.x,p=this.pos.y+this.size.y/2;
this.vt1={
x:(b-this.cx)*Math.cos(this.angleR)-(c-this.cy)*Math.sin(this.angleR)+this.cx,y:(c-this.cy)*Math.cos(this.angleR)+(b-this.cx)*Math.sin(this.angleR)+this.cy
};
this.vt2={
x:(d-this.cx)*Math.cos(this.angleR)-(e-this.cy)*Math.sin(this.angleR)+this.cx,y:(e-this.cy)*Math.cos(this.angleR)+(d-this.cx)*Math.sin(this.angleR)+this.cy
};
this.vt3={
x:(f-this.cx)*Math.cos(this.angleR)-(l-this.cy)*Math.sin(this.angleR)+
this.cx,y:(l-this.cy)*Math.cos(this.angleR)+(f-this.cx)*Math.sin(this.angleR)+this.cy
};
this.vt4={
x:(n-this.cx)*Math.cos(this.angleR)-(p-this.cy)*Math.sin(this.angleR)+this.cx,y:(p-this.cy)*Math.cos(this.angleR)+(n-this.cx)*Math.sin(this.angleR)+this.cy
};
this.vertices=[this.vt1,this.vt2,this.vt3,this.vt4]
}
});
ig.EntityPool.enableFor(EntityMenuBullet)
});
ig.baked=!0;

ig.module("game.levels.menu").requires("impact.image","game.entities.menu.menu-controller","game.entities.menu.menu-player").defines(function(){
LevelMenu={
entities:[{
type:"EntityMenuController",x:432,y:256
},{
type:"EntityMenuPlayer",x:420,y:284
}],layer:[{
name:"bg",width:32,height:18,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/backgrounds/desktop/background.jpg",repeat:!1,preRender:!1,distance:"1",tilesize:30,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,
22,23,24,25,26,27,28,29,30,31,32],[33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64],[65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96],[97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128],[129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160],[161,162,163,164,
165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180,181,182,183,184,185,186,187,188,189,190,191,192],[193,194,195,196,197,198,199,200,201,202,203,204,205,206,207,208,209,210,211,212,213,214,215,216,217,218,219,220,221,222,223,224],[225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240,241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256],[257,258,259,260,261,262,263,264,265,266,267,268,269,270,271,272,273,274,275,276,277,278,279,280,281,282,283,284,285,286,287,288],
[289,290,291,292,293,294,295,296,297,298,299,300,301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320],[321,322,323,324,325,326,327,328,329,330,331,332,333,334,335,336,337,338,339,340,341,342,343,344,345,346,347,348,349,350,351,352],[353,354,355,356,357,358,359,360,361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384],[385,386,387,388,389,390,391,392,393,394,395,396,397,398,399,400,401,402,403,404,405,406,407,408,409,410,411,412,
413,414,415,416],[417,418,419,420,421,422,423,424,425,426,427,428,429,430,431,432,433,434,435,436,437,438,439,440,441,442,443,444,445,446,447,448],[449,450,451,452,453,454,455,456,457,458,459,460,461,462,463,464,465,466,467,468,469,470,471,472,473,474,475,476,477,478,479,480],[481,482,483,484,485,486,487,488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,507,508,509,510,511,512],[513,514,515,516,517,518,519,520,521,522,523,524,525,526,527,528,529,530,531,532,533,534,535,536,
537,538,539,540,541,542,543,544],[545,546,547,548,549,550,551,552,553,554,555,556,557,558,559,560,561,562,563,564,565,566,567,568,569,570,571,572,573,574,575,576]]
}]
};
LevelMenuResources=[new ig.Image("media/graphics/backgrounds/desktop/background.jpg")]
});
ig.baked=!0;

ig.module("game.entities.drop-item").requires("impact.entity","plugins.scale","plugins.fadekill").defines(function(){
EntityDropItem=ig.Entity.extend({
type:ig.Entity.TYPE.B,collides:ig.Entity.COLLIDES.PASSIVE,checkAgainst:ig.Entity.TYPE.A,zIndex:900,init:function(b,c,d){
this.parent(b,c,d);
this.type=d.type;
switch(this.type){
case 1:this.animSheet=new ig.AnimationSheet("media/graphics/game/ui/life_icon.png",32,33);
this.size.x=32;
this.size.y=33;
this.addAnim("idle",1,[0]);
break;
case 2:this.animSheet=new ig.AnimationSheet("media/graphics/game/player/ship_bullet.png",
11,28);
this.size.x=20;
this.size.y=56;
this.setScale(2,2);
this.addAnim("idle",1,[0]);
this.currentAnim.angle=(180).toRad();
break;
case 3:this.animSheet=new ig.AnimationSheet("media/graphics/game/player/bomb_1.png",50,50),this.setScale(0.6,0.6),this.size.x=30,this.size.y=30,this.addAnim("idle",1,[0])
}this.vel.y=40;
this.myTween2=this.tween({
currentAnim:{
alpha:0
}
},0.3,{
loop:ig.Tween.Loop.Reverse
}).start()
},update:function(){
ig.game.gamePaused?this.paused=!0:(this.paused&&!ig.game.gamePaused&&(this.paused=
!1),this.parent(),this.angleR=this.currentAnim.angle,this.cx=this.pos.x+this.size.x/2,this.cy=this.pos.y+this.size.y/2,this.getVertices(),550<this.pos.y&&this.kill())
},draw:function(){
this.parent()
},getVertices:function(){
var b={
x:this.pos.x,y:this.pos.y
},c={
x:this.pos.x+this.size.x,y:this.pos.y
},d={
x:this.pos.x+this.size.x,y:this.pos.y+this.size.y
},e={
x:this.pos.x,y:this.pos.y+this.size.y
};
this.vt1=b;
this.vt2=c;
this.vt3=d;
this.vt4=e;
2===this.type&&(b={
x:this.pos.x,y:this.pos.y+22
},c={
x:this.pos.x+
this.size.x-7,y:this.pos.y+22
},d={
x:this.pos.x+this.size.x-7,y:this.pos.y+this.size.y+22
},e={
x:this.pos.x,y:this.pos.y+this.size.y+22
},this.vt1=b,this.vt2=c,this.vt3=d,this.vt4=e);
return this.vertices=[this.vt1,this.vt2,this.vt3,this.vt4]
},check:function(b){
if("over"!==ig.game.state&&(console.log(ig.game.player.bombs),("player"===b.name||"invi"===b.name)&&!0!=this.dead)){
var c=new ig.SAT.Shape(this.vertices),d=new ig.SAT.Shape(ig.game.player.vertices);
if(result=ig.game.sat.simpleShapeIntersect(c,
d))ig.soundHandler.sfxPlayer.play("pick"),1===this.type&&3>ig.game.playerLife&&(ig.game.playerLife+=1),2===this.type&&3>ig.game.player.bombs&&(b.bombs+=1),3===this.type&&(b.shootType="split"),this.dead=!0,this.vel.x=0,this.vel.y=0,this.kill()
}
}
})
});
ig.baked=!0;

ig.module("game.entities.small-enemy").requires("impact.entity","impact.entity-pool","plugins.fadekill","game.entities.explosion").defines(function(){
var b=function(b,d){
b=Math.ceil(b);
d=Math.floor(d);
return Math.floor(Math.random()*(d-b+1))+b
};
EntitySmallEnemy=ig.Entity.extend({
type:ig.Entity.TYPE.B,collides:ig.Entity.COLLIDES.PASSIVE,checkAgainst:ig.Entity.TYPE.A,size:{
x:56,y:54
},zIndex:99,health:5,sprites:[new ig.Image("media/graphics/game/enemy/tiny_enemy_idle1.png"),new ig.Image("media/graphics/game/enemy/tiny_enemy_idle2.png"),
new ig.Image("media/graphics/game/enemy/tiny_enemy_idle3.png")],init:function(c,d,e){
3<parseInt(e.type)?(this.color=b(1,3),this.animSheet=new ig.AnimationSheet("media/graphics/game/enemy/tiny_enemy_idle"+this.color+".png",56,54)):this.animSheet=new ig.AnimationSheet("media/graphics/game/enemy/tiny_enemy_idle"+e.type+".png",56,45);
ig.game.enemiesOnScreen+=1;
ig.game.spawnDelay.set(ig.game.delay);
this.parent(c,d,e);
this.type=e.type;
this.addAnim("idle",1,[1]);
this.addAnim("explode",1,[0]);
this.setScale(0.75,
0.75);
this.headingRad=this.currentAnim.angle+(270).toRad();
this.dead=!1;
this.anims.idle.alpha=0;
this.myTween=this.tween({
anims:{
idle:{
alpha:1
}
}
},0.5).start();
this.maxVel.y=2*ig.game.wave+100;
this.maxVel.x=2*ig.game.wave+100;
this.spawnTimer=new ig.Timer(2);
this.shootTimer=new ig.Timer(0);
switch(this.type){
case "1":this.pos.y=b(50,500);
this.currentAnim.angle=(-90).toRad();
this.accel.x=-100;
this.accel.y=0;
break;
case "2":this.pos.x=959;
this.currentAnim.angle=(90).toRad();
this.accel.x=100;
this.accel.y=
0;
break;
case "3":this.currentAnim.angle=(0).toRad();
this.accel.y=-20;
this.accel.x=0;
break;
case "4":this.currentAnim.angle=(180).toRad();
this.accel.y=60;
this.accel.x=0;
break;
case "5":c=b(1,2);
this.currentAnim.angle=1<c?(90).toRad():(-90).toRad();
this.pos.x=1<c?959:-100;
this.thrust=100+2*ig.game.wave;
this.rotateInterval=setInterval(function(){
var c=1===b(1,2)?this.currentAnim.angle+(90).toRad():this.currentAnim.angle-(90).toRad();
this.Tweening=this.tween({
currentAnim:{
angle:c
}
},0.5);
this.Tweening.start()
}.bind(this),
b(5E3,7E3));
break;
case "6":this.pos.x=-100;
this.currentAnim.angle=-(90).toRad();
this.thrust=100+2*ig.game.wave;
this.rotateInterval=setInterval(function(){
var c=1===b(1,2)?this.currentAnim.angle+(45).toRad():this.currentAnim.angle-(45).toRad();
this.Tweening=this.tween({
currentAnim:{
angle:c
}
},0.5);
this.Tweening.start()
}.bind(this),b(5E3,7E3));
break;
case "7":this.currentAnim.angle=b(0,360).toRad();
this.thrust=100+2*ig.game.wave;
this.headingRad=this.currentAnim.angle+(270).toRad();
this.vel.x=this.thrust*
Math.cos(this.headingRad);
this.vel.y=this.thrust*Math.sin(this.headingRad);
this.pos.x=0<this.vel.x?-100:960;
this.pos.y=0<this.vel.y?-100:540;
this.rotateInterval=setInterval(function(){
this.thrust=0;
this.friction.y=5*Math.abs(this.vel.y);
this.friction.x=5*Math.abs(this.vel.x);
this.vel.y=0;
this.vel.x=0;
this.myTween2=this.tween({
currentAnim:{
angle:this.angleTo(ig.game.player)+(90).toRad()
}
},1);
this.myTween2.onComplete=function(){
this.thrust=100+2*ig.game.wave;
this.headingRad=this.currentAnim.angle+(270).toRad();

this.vel.x=this.thrust*Math.cos(this.headingRad);
this.vel.y=this.thrust*Math.sin(this.headingRad)
}.bind(this);
this.myTween2.start()
}.bind(this),b(3E3,15E3));
break;
default:this.accel.x=0;
this.accel.y=0;
return
}ig.game.sortEntitiesDeferred()
},update:function(){
this.maxVel.y=2*ig.game.wave+100;
this.maxVel.x=2*ig.game.wave+100;
if(ig.game.gamePaused)this.shootTimer.pause(),this.spawnTimer.pause(),("5"===this.type||"6"===this.type||"7"===this.type)&&clearInterval(this.rotateInterval),this.paused=!0;
else{
if(this.paused&&
!ig.game.gamePaused)switch(this.paused=!1,this.spawnTimer.unpause(),this.type){
case "5":this.rotateInterval=setInterval(function(){
var c=1===b(1,2)?this.currentAnim.angle+(90).toRad():this.currentAnim.angle-(90).toRad();
this.Tweening=this.tween({
currentAnim:{
angle:c
}
},0.5);
this.Tweening.start()
}.bind(this),b(5E3,7E3));
break;
case "6":this.rotateInterval=setInterval(function(){
var c=1===b(1,2)?this.currentAnim.angle+(45).toRad():this.currentAnim.angle-(45).toRad();
this.Tweening=this.tween({
currentAnim:{
angle:c
}
},
0.5);
this.Tweening.start()
}.bind(this),b(5E3,7E3));
break;
case "7":this.rotateInterval=setInterval(function(){
this.thrust=0;
this.friction.y=5*Math.abs(this.vel.y);
this.friction.x=5*Math.abs(this.vel.x);
this.vel.y=0;
this.vel.x=0;
this.myTween2=this.tween({
currentAnim:{
angle:this.angleTo(ig.game.player)+(90).toRad()
}
},1);
this.myTween2.onComplete=function(){
this.thrust=100+2*ig.game.wave;
this.headingRad=this.currentAnim.angle+(270).toRad();
this.vel.x=this.thrust*Math.cos(this.headingRad);
this.vel.y=this.thrust*
Math.sin(this.headingRad)
}.bind(this);
this.myTween2.start()
}.bind(this),b(3E3,15E3))
}this.parent();
this.cAngle=Math.round(this.currentAnim.angle.toDeg());
this.centerX=this.pos.x+this.size.x/2;
this.centerY=this.pos.y+this.size.y/2;
this.shootTimer.unpause();
0<this.spawnTimer.delta()&&(this.loopBounds(),this.onScreen=!0);
this.shoot();
this.angleR=this.currentAnim.angle;
this.cx=this.pos.x+this.size.x/2;
this.cy=this.pos.y+this.size.y/2;
this.getVertices();
if(("7"===this.type||"5"===this.type||"6"===this.type)&&
!this.dead)this.thrust=100+2*ig.game.wave,this.headingRad=this.currentAnim.angle+(270).toRad(),this.vel.x=this.thrust*Math.cos(this.headingRad),this.vel.y=this.thrust*Math.sin(this.headingRad)
}
},shoot:function(){
if(0<this.shootTimer.delta()){
this.onScreen&&ig.soundHandler.sfxPlayer.play("enemy");
var b=Math.cos(this.currentAnim.angle+(270).toRad()),d=Math.sin(this.currentAnim.angle+(270).toRad()),e=this.pos.x+this.size.x/2,f=this.pos.y+this.size.y/2,l=Math.max(this.size.x/3,this.size.y/3),e=e+b*l,
f=f+d*l,l=this.currentAnim.angle,n=3<parseInt(this.type)?this.color:this.type,l=ig.game.spawnEntity("EntitySmallEnemyBulletTrial",0,0,{
type:n,cAngle:l
});
l.pos.x=e-l.size.x/2;
l.pos.y=f-l.size.y/2;
l.vel.x=b*l.thrust+this.vel.x;
l.vel.y=d*l.thrust+this.vel.y;
this.shootTimer.set(46>ig.game.wave?1.7-ig.game.wave/30:0.2)
}
},getVertices:function(){
this.cx=this.pos.x+this.size.x/2;
this.cy=this.pos.y+this.size.y/2;
var b=this.pos.x,d=this.pos.y+this.size.y,e=this.pos.x+this.size.x,f=this.pos.y+this.size.y,l=
this.pos.x+this.size.x/2,n=this.pos.y;
this.vt1={
x:(b-this.cx)*Math.cos(this.angleR)-(d-this.cy)*Math.sin(this.angleR)+this.cx,y:(d-this.cy)*Math.cos(this.angleR)+(b-this.cx)*Math.sin(this.angleR)+this.cy
};
this.vt2={
x:(e-this.cx)*Math.cos(this.angleR)-(f-this.cy)*Math.sin(this.angleR)+this.cx,y:(f-this.cy)*Math.cos(this.angleR)+(e-this.cx)*Math.sin(this.angleR)+this.cy
};
this.vt3={
x:(l-this.cx)*Math.cos(this.angleR)-(n-this.cy)*Math.sin(this.angleR)+this.cx,y:(n-this.cy)*Math.cos(this.angleR)+(l-this.cx)*
Math.sin(this.angleR)+this.cy
};
return this.vertices=[this.vt1,this.vt2,this.vt3]
},draw:function(){
this.parent()
},loopBounds:function(){
this.dead&&(this.rotateInterval&&clearInterval(this.rotateInterval),this.vel.x=0,this.thrust=this.vel.y=0,this.pauseTweens(),this.friction.y=1.2*Math.abs(this.vel.y),this.friction.x=1.2*Math.abs(this.vel.x));
switch(this.type){
case "1":this.type1LoopBounds();
break;
case "2":this.type2LoopBounds();
break;
case "3":this.type3LoopBounds();
break;
case "4":this.type4LoopBounds();

break;
case "5":this.type1LoopBounds();
break;
case "6":this.type1LoopBounds();
break;
case "7":this.type1LoopBounds()
}
},type1LoopBounds:function(){
this.pos.y<0-this.size.y&&(this.pos.y+=540+this.size.y);
540<this.pos.y&&(this.pos.y=0-this.size.y);
this.pos.x<0-this.size.x&&0>this.vel.x&&(this.pos.x=960+this.size.x,this.pos.y=b(50,500));
960<this.pos.x&&0<this.vel.x&&(this.pos.x=0-this.size.x,this.pos.y=b(50,500))
},type5LoopBounds:function(){
this.pos.y<0-this.size.y?this.pos.y+=540-this.size.y+50:540<this.pos.y&&
(this.pos.y=0-this.size.y);
this.pos.x<0-this.size.x?this.pos.x+=960+this.size.x:960<this.pos.x&&(this.pos.x=0-this.size.x)
},type4LoopBounds:function(){
this.pos.y<-this.size.y?(this.pos.y=539,this.pos.x=this.getRandomIntInclusive(50,900)):540<this.pos.y&&(this.pos.y=1-this.size.y,this.pos.x=this.getRandomIntInclusive(50,900));
this.pos.x<-this.size.x?(this.pos.x=959,this.pos.y=this.getRandomIntInclusive(50,500)):960<this.pos.x&&(this.pos.x=1-this.size.x,this.pos.y=this.getRandomIntInclusive(50,500))
},
type2LoopBounds:function(){
this.pos.y<-this.size.y?this.pos.y=this.getRandomIntInclusive(50,500):540<this.pos.y&&(this.pos.y=1-this.size.y);
this.pos.x<-this.size.x?(this.pos.x=959,this.pos.y=this.getRandomIntInclusive(50,500)):960<this.pos.x&&(this.pos.x=1-this.size.x,this.pos.y=this.getRandomIntInclusive(50,500))
},type3LoopBounds:function(){
this.pos.y<-this.size.y?(this.pos.y=539,this.pos.x=this.getRandomIntInclusive(50,900)):540<this.pos.y&&(this.pos.y=1-this.size.y,this.pos.x=this.getRandomIntInclusive(50,
900));
this.pos.x<-this.size.x?(this.pos.x=959,this.pos.y=this.getRandomIntInclusive(50,500)):960<this.pos.x&&(this.pos.x=1-this.size.x,this.pos.y=this.getRandomIntInclusive(50,500))
},getRandomIntInclusive:function(b,d){
b=Math.ceil(b);
d=Math.floor(d);
return Math.floor(Math.random()*(d-b+1))+b
},check:function(b){
if("play"===ig.game.state){
var d=this.currentAnim.angle;
if("player"===b.name&&!0!==this.dead){
var e=new ig.SAT.Shape(this.vertices),f=new ig.SAT.Shape(ig.game.player.vertices);
if((result=ig.game.sat.simpleShapeIntersect(e,
f))&&!this.dead&&!this.dead)this.accel.x=0,this.accel.y=0,this.vel.x=0,this.vel.y=0,this.friction.y=5*Math.abs(this.vel.y),this.friction.x=5*Math.abs(this.vel.x),thrust=0,this.currentAnim=this.anims.explode,this.currentAnim.angle=d,this.fadeKill(0.5),this.shootTimer.set(1),b.receiveDamage(5,this),this.dead||(ig.game.spawnEntity(EntityExplosion,this.centerX-57,this.centerY-50),this.dead=!0),this.dead=!0,this.checkAgainst=ig.Entity.TYPE.B,this.collides=ig.Entity.COLLIDES.NEVER,this.type=ig.Entity.TYPE.A
}else if("player1"==
b.name&&!0!=this.dead){
if(e=new ig.SAT.Shape(this.vertices),f=new ig.SAT.Shape(b.vertices),(result=ig.game.sat.simpleShapeIntersect(e,f))&&!this.dead&&!this.dead)b.kill(),this.accel.x=0,this.accel.y=0,this.vel.x=0,this.vel.y=0,this.currentAnim=this.anims.explode,this.currentAnim.angle=d,this.fadeKill(0.5),this.shootTimer.set(1),this.dead||(ig.game.spawnEntity(EntityExplosion,this.centerX-57,this.centerY-50),this.dead=!0),this.dead=!0,this.checkAgainst=ig.Entity.TYPE.B,this.collides=ig.Entity.COLLIDES.NEVER,
this.type=ig.Entity.TYPE.A
}else"bomb"==b.name&&!0!=this.dead&&(b&&(e=new ig.SAT.Shape(this.vertices),f=new ig.SAT.Shape(b.vertices),result=ig.game.sat.simpleShapeIntersect(e,f)),result&&!this.dead&&!this.dead&&(this.accel.x=0,this.accel.y=0,this.vel.x=0,this.vel.y=0,this.currentAnim=this.anims.explode,this.currentAnim.angle=d,this.fadeKill(0.5),this.shootTimer.set(1),this.dead||(ig.game.spawnEntity(EntityExplosion,this.centerX-57,this.centerY-50),this.dead=!0),this.dead=!0,this.checkAgainst=ig.Entity.TYPE.B,
this.collides=ig.Entity.COLLIDES.NEVER,this.type=ig.Entity.TYPE.A))
}
},kill:function(){
this.parent();
ig.game.score+=1;
ig.game.enemiesOnScreen--;
this.rotateInterval&&clearInterval(this.rotateInterval)
}
});
EntitySmallEnemyBulletTrial=ig.Entity.extend({
type:ig.Entity.TYPE.B,collides:ig.Entity.COLLIDES.PASSIVE,checkAgainst:ig.Entity.TYPE.A,size:{
x:9,y:11
},offset:{
x:0,y:6
},zIndex:90,sprites:[new ig.Image("media/graphics/game/enemy/tiny_enemy_bullet_1.png"),new ig.Image("media/graphics/game/enemy/tiny_enemy_bullet_2.png"),
new ig.Image("media/graphics/game/enemy/tiny_enemy_bullet_3.png")],init:function(b,d,e){
this.thrust=150+2*ig.game.wave;
this.type=e.type;
this.animSheet=new ig.AnimationSheet("media/graphics/game/enemy/tiny_enemy_bullet_"+this.type+".png",9,23);
this.parent(b,d,e);
this.addAnim("idle",1,[0]);
this.currentAnim.angle=e.cAngle;
this.setScale(0.75,0.75);
this.maxVel.y+=1E7;
this.maxVel.x+=1E7
},reset:function(b,d,e){
this.parent(b,d,e);
this.setScale(0.5,0.5)
},update:function(){
ig.game.gamePaused||(this.parent(),
(-20>this.pos.x||1E3<this.pos.x)&&this.kill(),(-20>this.pos.y||560<this.pos.y)&&this.kill(),this.angleR=this.currentAnim.angle,this.cx=this.pos.x+this.size.x/2,this.cy=this.pos.y+this.size.y/2,this.getVertices(),this.headingRad=this.currentAnim.angle+(270).toRad())
},getVertices:function(){
var b=this.pos.x,d=this.pos.y,e=this.pos.x+this.size.x,f=this.pos.y,l=this.pos.x+this.size.x,n=this.pos.y+this.size.y/2,p=this.pos.x,j=this.pos.y+this.size.y/2;
this.vt1={
x:(b-this.cx)*Math.cos(this.angleR)-(d-this.cy)*
Math.sin(this.angleR)+this.cx,y:(d-this.cy)*Math.cos(this.angleR)+(b-this.cx)*Math.sin(this.angleR)+this.cy
};
this.vt2={
x:(e-this.cx)*Math.cos(this.angleR)-(f-this.cy)*Math.sin(this.angleR)+this.cx,y:(f-this.cy)*Math.cos(this.angleR)+(e-this.cx)*Math.sin(this.angleR)+this.cy
};
this.vt3={
x:(l-this.cx)*Math.cos(this.angleR)-(n-this.cy)*Math.sin(this.angleR)+this.cx,y:(n-this.cy)*Math.cos(this.angleR)+(l-this.cx)*Math.sin(this.angleR)+this.cy
};
this.vt4={
x:(p-this.cx)*Math.cos(this.angleR)-(j-this.cy)*
Math.sin(this.angleR)+this.cx,y:(j-this.cy)*Math.cos(this.angleR)+(p-this.cx)*Math.sin(this.angleR)+this.cy
};
return this.vertices=[this.vt1,this.vt2,this.vt3,this.vt4]
},check:function(b){
if("over"!==ig.game.state)if("player"===b.name&&!0!=this.dead){
var d=new ig.SAT.Shape(this.vertices),e=new ig.SAT.Shape(ig.game.player.vertices);
if(result=ig.game.sat.simpleShapeIntersect(d,e))b.receiveDamage(5,this),this.kill()
}else if("player1"==b.name&&!0!=this.dead){
if(d=new ig.SAT.Shape(this.vertices),e=new ig.SAT.Shape(b.vertices),
result=ig.game.sat.simpleShapeIntersect(d,e))b.kill(),this.kill()
}else"bomb"==b.name&&!0!=this.dead&&(d=new ig.SAT.Shape(this.vertices),e=new ig.SAT.Shape(b.vertices),(result=ig.game.sat.simpleShapeIntersect(d,e))&&this.kill())
}
})
});
ig.baked=!0;

ig.module("game.entities.boss").requires("impact.entity","plugins.fadekill","game.entities.explosion").defines(function(){
var b=function(b,d){
b=Math.ceil(b);
d=Math.floor(d);
return Math.floor(Math.random()*(d-b+1))+b
};
EntityBoss=ig.Entity.extend({
type:ig.Entity.TYPE.B,collides:ig.Entity.COLLIDES.PASSIVE,checkAgainst:ig.Entity.TYPE.A,size:{
x:133,y:122
},zIndex:99,life:50,dead:!1,paused:!1,shootTimer:new ig.Timer,animSheet:new ig.AnimationSheet("media/graphics/game/enemy/big_enemy_idle1.png",133,122),
init:function(b,d,e){
this.parent(b,d,e);
ig.game.bossAlive=!0;
ig.game.enemiesOnscreen+=1;
this.maxVel.y=2*ig.game.wave+100;
this.maxVel.x=2*ig.game.wave+100;
this.thrust=100+2*ig.game.wave;
this.health=100+2*ig.game.wave;
this.addAnim("idle",1,[1]);
this.addAnim("hit",1,[0]);
this.setScale(1,1);
this.headingRad=this.currentAnim.angle+(270).toRad();
this.dead=!1;
this.shootTimer.set(0);
this.currentAnim.angle=(0).toRad();
this.accel.y=-20;
this.accel.x=0;
this.pauseBut=ig.game.getEntitiesByType(EntityPauseButton)[0];

ig.game.sortEntitiesDeferred()
},update:function(){
ig.game.gamePaused?(this.shootTimer.pause(),this.paused=!0):(this.paused&&(this.paused=!1,this.shootTimer.unpause()),this.dead||(this.currentAnim.alpha=1),this.parent(),this.centerX=this.pos.x+this.size.x/2,this.centerY=this.pos.y+this.size.y/2,this.headingRad=this.currentAnim.angle+(270).toRad(),this.accel.x=this.thrust*Math.cos(this.headingRad),this.accel.y=this.thrust*Math.sin(this.headingRad),this.shooting(),this.loopBounds(),this.angleR=this.currentAnim.angle,
this.cx=this.pos.x+this.size.x/2,this.cy=this.pos.y+this.size.y/2,this.getVertices())
},shooting:function(){
if(0<=this.shootTimer.delta()&&!0!=this.shoot){
this.shoot=!0;
var b=Math.cos(this.currentAnim.angle+(270).toRad()),d=Math.sin(this.currentAnim.angle+(270).toRad());
Math.cos(this.currentAnim.angle+(235).toRad());
Math.sin(this.currentAnim.angle+(235).toRad());
Math.cos(this.currentAnim.angle+(305).toRad());
Math.sin(this.currentAnim.angle+(305).toRad());
var e=this.pos.x+this.size.x/2,f=this.pos.y+
this.size.y/2,l=Math.max(this.size.x,this.size.y),e=e+b*l/2,f=f+d*l/2,l=ig.game.spawnEntity("EntityBossBullet");
l.pos.x=e-l.size.x/2;
l.pos.y=f-l.size.y/2;
l.vel.x=b*l.thrust;
l.vel.y=d*l.thrust;
this.shootTimer.set(1)
}
},getVertices:function(){
var b=this.pos.x+3,d=this.pos.y+this.size.y-10,e=this.pos.x+this.size.x-3,f=this.size.y-10+this.pos.y,l=this.pos.x+this.size.x/2,n=this.pos.y;
this.vt1={
x:(b-this.cx)*Math.cos(this.angleR)-(d-this.cy)*Math.sin(this.angleR)+this.cx,y:(d-this.cy)*Math.cos(this.angleR)+
(b-this.cx)*Math.sin(this.angleR)+this.cy
};
this.vt2={
x:(e-this.cx)*Math.cos(this.angleR)-(f-this.cy)*Math.sin(this.angleR)+this.cx,y:(f-this.cy)*Math.cos(this.angleR)+(e-this.cx)*Math.sin(this.angleR)+this.cy
};
this.vt3={
x:(l-this.cx)*Math.cos(this.angleR)-(n-this.cy)*Math.sin(this.angleR)+this.cx,y:(n-this.cy)*Math.cos(this.angleR)+(l-this.cx)*Math.sin(this.angleR)+this.cy
};
return this.vertices=[this.vt1,this.vt2,this.vt3]
},draw:function(){
this.parent()
},loopBounds:function(){
this.dead&&(this.vel.x=
0,this.thrust=this.vel.y=0,this.friction.y=1.2*Math.abs(this.vel.y),this.friction.x=1.2*Math.abs(this.vel.x));
this.pos.y<-this.size.y?(this.pos.y=539,this.pos.x=this.getRandomIntInclusive(50,900)):540<this.pos.y&&(this.pos.y=1-this.size.y,this.pos.x=this.getRandomIntInclusive(50,900));
this.pos.x<-this.size.x?(this.pos.x=959,this.pos.y=this.getRandomIntInclusive(50,500)):960<this.pos.x&&(this.pos.x=1-this.size.x,this.pos.y=this.getRandomIntInclusive(50,500))
},getRandomIntInclusive:function(b,d){
b=
Math.ceil(b);
d=Math.floor(d);
return Math.floor(Math.random()*(d-b+1))+b
},kill:function(){
this.parent();
ig.game.bossAlive=!1;
ig.game.enemiesOnscreen-=1;
ig.game.wave+=1;
3>ig.game.playerLife&&(ig.game.playerLife+=1);
ig.game.waveStarted=!1;
this.rotateInterval&&clearInterval(this.rotateInterval)
},receiveDamage:function(b){
this.health-=b;
this.explosion=ig.game.spawnEntity(EntityExplosion,this.centerX-53,this.centerY-53);
this.explosion.zIndex=this.zIndex-1;
this.explosion.setScale(2,2);
0>=this.health&&!this.dead&&
(this.rotateInterval&&clearInterval(this.rotateInterval),b=this.currentAnim.angle,this.currentAnim=this.anims.hit,this.currentAnim.angle=b,this.shootTimer.set(5),this.pauseTweens(),this.fadeKill(3),ig.game.score+=2*ig.game.wave,this.dead=!0)
},check:function(b){
var d=this.currentAnim.angle;
if("player"===b.name&&!0!=this.dead){
var e=new ig.SAT.Shape(this.vertices),f=new ig.SAT.Shape(ig.game.player.vertices);
if(result=ig.game.sat.simpleShapeIntersect(e,f))this.currentAnim.angle=d,b.receiveDamage(5,this),
this.currentAnim.alpha=0.5,ig.game.sortEntitiesDeferred(),this.receiveDamage(5,b)
}else if("player1"==b.name&&!0!=this.dead){
if(e=new ig.SAT.Shape(this.vertices),f=new ig.SAT.Shape(b.vertices),result=ig.game.sat.simpleShapeIntersect(e,f))b.kill(),this.currentAnim.angle=d,ig.game.sortEntitiesDeferred(),this.currentAnim.alpha=0.5,this.receiveDamage(5,b)
}else"bomb"==b.name&&!0!=this.dead&&(b&&(e=new ig.SAT.Shape(this.vertices),f=new ig.SAT.Shape(b.vertices),result=ig.game.sat.simpleShapeIntersect(e,f)),
result&&(this.currentAnim.angle=d,ig.game.sortEntitiesDeferred(),this.currentAnim.alpha=0.5,this.receiveDamage(25,b),b.name="done"))
}
});
EntityBossBullet=ig.Entity.extend({
type:ig.Entity.TYPE.B,collides:ig.Entity.COLLIDES.PASSIVE,checkAgainst:ig.Entity.TYPE.A,animSheet:new ig.AnimationSheet("media/graphics/game/enemy/big_enemy_bullet_1.png",9,23),size:{
x:9,y:23
},zIndex:90,maxVel:{
x:300,y:300
},health:4,thrust:600,init:function(b,d,e){
this.parent(b,d,e);
ig.game.getEntitiesByType(EntityBoss)[0].shoot=
!1;
this.addAnim("idle",1,[0]);
this.setScale(1,1);
this.currentAnim.angle=ig.game.getEntitiesByType(EntityBoss)[0].currentAnim.angle;
this.maxVel.x+=10*ig.game.wave;
this.maxVel.y+=10*ig.game.wave;
ig.game.sortEntitiesDeferred()
},update:function(){
ig.game.gamePaused||(this.parent(),(-20>this.pos.x||1E3<this.pos.x)&&this.kill(),(-20>this.posy||560<this.pos.y)&&this.kill(),this.angleR=this.currentAnim.angle,this.cx=this.pos.x+this.size.x/2,this.cy=this.pos.y+this.size.y/2,this.getVertices())
},getVertices:function(){
var b=
this.pos.x,d=this.pos.y,e=this.pos.x+this.size.x,f=this.pos.y,l=this.pos.x+this.size.x,n=this.pos.y+this.size.y/2,p=this.pos.x,j=this.pos.y+this.size.y/2;
this.vt1={
x:(b-this.cx)*Math.cos(this.angleR)-(d-this.cy)*Math.sin(this.angleR)+this.cx,y:(d-this.cy)*Math.cos(this.angleR)+(b-this.cx)*Math.sin(this.angleR)+this.cy
};
this.vt2={
x:(e-this.cx)*Math.cos(this.angleR)-(f-this.cy)*Math.sin(this.angleR)+this.cx,y:(f-this.cy)*Math.cos(this.angleR)+(e-this.cx)*Math.sin(this.angleR)+this.cy
};
this.vt3={
x:(l-
this.cx)*Math.cos(this.angleR)-(n-this.cy)*Math.sin(this.angleR)+this.cx,y:(n-this.cy)*Math.cos(this.angleR)+(l-this.cx)*Math.sin(this.angleR)+this.cy
};
this.vt4={
x:(p-this.cx)*Math.cos(this.angleR)-(j-this.cy)*Math.sin(this.angleR)+this.cx,y:(j-this.cy)*Math.cos(this.angleR)+(p-this.cx)*Math.sin(this.angleR)+this.cy
};
return this.vertices=[this.vt1,this.vt2,this.vt3,this.vt4]
},check:function(b){
if("player"===b.name&&!0!=this.dead){
var d=new ig.SAT.Shape(this.vertices),e=new ig.SAT.Shape(ig.game.player.vertices);

if(result=ig.game.sat.simpleShapeIntersect(d,e))b.receiveDamage(5,this),this.kill()
}else"player1"==b.name&&!0!=this.dead?(d=new ig.SAT.Shape(this.vertices),e=new ig.SAT.Shape(b.vertices),(result=ig.game.sat.simpleShapeIntersect(d,e))&&b.kill()):"bomb"==b.name&&!0!=this.dead&&(b&&(d=new ig.SAT.Shape(this.vertices),e=new ig.SAT.Shape(b.vertices),result=ig.game.sat.simpleShapeIntersect(d,e)),result&&this.kill())
}
});
EntityBoss2=ig.Entity.extend({
type:ig.Entity.TYPE.B,collides:ig.Entity.COLLIDES.PASSIVE,
checkAgainst:ig.Entity.TYPE.A,size:{
x:133,y:120
},zIndex:99,life:50,dead:!1,paused:!1,shootTimer:new ig.Timer,animSheet:new ig.AnimationSheet("media/graphics/game/enemy/big_enemy_idle2.png",133,120),init:function(c,d,e){
this.parent(c,d,e);
this.health=100+2*ig.game.wave;
ig.game.bossAlive=!0;
this.maxVel.y=2*ig.game.wave+100;
this.maxVel.x=2*ig.game.wave+100;
this.pauseBut=ig.game.getEntitiesByType(EntityPauseButton)[0];
this.addAnim("idle",1,[1]);
this.addAnim("hit",1,[0]);
this.setScale(1,1);
this.anims.idle.alpha=
1;
this.currentAnim.angle=(180).toRad();
this.headingRad=this.currentAnim.angle+(270).toRad();
this.shoot=this.dead=!1;
this.shootTimer.set(0);
this.pos.x=959;
this.pos.y=ig.system.height/2-this.size.y/2;
this.currentAnim.angle=(90).toRad();
this.thrust=100+2*ig.game.wave;
this.rotateInterval=setInterval(function(){
var c=1===b(1,2)?this.currentAnim.angle+(90).toRad():this.currentAnim.angle-(90).toRad();
this.accel.x=0;
this.accel.y=0;
this.vel.x=0;
this.thrust=this.vel.y=0;
this.friction.y=1.2*Math.abs(this.vel.y);

this.friction.x=1.2*Math.abs(this.vel.x);
this.Tweening=this.tween({
currentAnim:{
angle:c
}
},0.5);
this.Tweening.onComplete=function(){
this.thrust=100+2*ig.game.wave
}.bind(this);
this.Tweening.start()
}.bind(this),b(5E3,7E3));
ig.game.sortEntitiesDeferred()
},update:function(){
ig.game.gamePaused?(this.shootTimer.pause(),clearInterval(this.rotateInterval),this.paused=!0):(this.paused&&(this.rotateInterval=setInterval(function(){
var c=1===b(1,2)?this.currentAnim.angle+(90).toRad():this.currentAnim.angle-(90).toRad();

this.accel.x=0;
this.accel.y=0;
this.vel.x=0;
this.thrust=this.vel.y=0;
this.friction.y=1.2*Math.abs(this.vel.y);
this.friction.x=1.2*Math.abs(this.vel.x);
this.Tweening=this.tween({
currentAnim:{
angle:c
}
},0.5);
this.Tweening.onComplete=function(){
this.thrust=100+2*ig.game.wave
}.bind(this);
this.Tweening.start()
}.bind(this),b(5E3,7E3)),this.paused=!1),this.shootTimer.unpause(),this.dead||(this.currentAnim.alpha=1),this.parent(),this.centerX=this.pos.x+this.size.x/2,this.centerY=this.pos.y+this.size.y/2,this.headingRad=
this.currentAnim.angle+(270).toRad(),this.accel.x=this.thrust*Math.cos(this.headingRad),this.accel.y=this.thrust*Math.sin(this.headingRad),this.shooting(),this.loopBounds(),this.angleR=this.currentAnim.angle,this.cx=this.pos.x+this.size.x/2,this.cy=this.pos.y+this.size.y/2,this.getVertices())
},shooting:function(){
if(0<=this.shootTimer.delta()&&!0!=this.shoot){
this.shoot=!0;
var b=Math.cos(this.currentAnim.angle+(270).toRad()),d=Math.sin(this.currentAnim.angle+(270).toRad());
Math.cos(this.currentAnim.angle+
(235).toRad());
Math.sin(this.currentAnim.angle+(235).toRad());
Math.cos(this.currentAnim.angle+(305).toRad());
Math.sin(this.currentAnim.angle+(305).toRad());
var e=this.pos.x+this.size.x/2,f=this.pos.y+this.size.y/2,l=Math.max(this.size.x,this.size.y),e=e+b*l/3,f=f+d*l/3,l=ig.game.spawnEntity("EntityBoss2Bullet");
l.pos.x=e-l.size.x/2;
l.pos.y=f-l.size.y/2;
l.vel.x=b*l.thrust;
l.vel.y=d*l.thrust;
this.shootTimer.set(0.22)
}
},getVertices:function(){
var b=this.pos.x+3,d=this.pos.y+this.size.y-10,e=this.pos.x+
this.size.x-3,f=this.size.y-10+this.pos.y,l=this.pos.x+this.size.x/2,n=this.pos.y;
this.vt1={
x:(b-this.cx)*Math.cos(this.angleR)-(d-this.cy)*Math.sin(this.angleR)+this.cx,y:(d-this.cy)*Math.cos(this.angleR)+(b-this.cx)*Math.sin(this.angleR)+this.cy
};
this.vt2={
x:(e-this.cx)*Math.cos(this.angleR)-(f-this.cy)*Math.sin(this.angleR)+this.cx,y:(f-this.cy)*Math.cos(this.angleR)+(e-this.cx)*Math.sin(this.angleR)+this.cy
};
this.vt3={
x:(l-this.cx)*Math.cos(this.angleR)-(n-this.cy)*Math.sin(this.angleR)+this.cx,
y:(n-this.cy)*Math.cos(this.angleR)+(l-this.cx)*Math.sin(this.angleR)+this.cy
};
return this.vertices=[this.vt1,this.vt2,this.vt3]
},loopBounds:function(){
this.dead&&(this.rotateInterva&&clearInterval(this.rotateInterval),this.vel.x=0,this.thrust=this.vel.y=0,this.friction.y=1.2*Math.abs(this.vel.y),this.friction.x=1.2*Math.abs(this.vel.x));
this.pos.y<0-this.size.y?this.pos.y+=540+this.size.y:540<this.pos.y&&(this.pos.y=0-this.size.y);
this.pos.x<0-this.size.x?this.pos.x+=960+this.size.x:960<this.pos.x&&
(this.pos.x=0-this.size.x)
},getRandomIntInclusive:function(b,d){
b=Math.ceil(b);
d=Math.floor(d);
return Math.floor(Math.random()*(d-b+1))+b
},kill:function(){
this.parent();
ig.game.bossAlive=!1;
ig.game.waveStarted=!1;
ig.game.wave+=1;
3>ig.game.playerLife&&(ig.game.playerLife+=1);
this.rotateInterval&&clearInterval(this.rotateInterval)
},receiveDamage:function(b){
this.health-=b;
this.explosion=ig.game.spawnEntity(EntityExplosion,this.centerX-53,this.centerY-53);
this.explosion.zIndex=this.zIndex-1;
this.explosion.setScale(2,
2);
0>=this.health&&!this.dead&&(this.rotateInterval&&clearInterval(this.rotateInterval),b=this.currentAnim.angle,this.currentAnim=this.anims.hit,this.currentAnim.angle=b,this.shootTimer.set(5),this.pauseTweens(),this.fadeKill(3),ig.game.score+=2*ig.game.wave,this.dead=!0)
},draw:function(){
this.parent();
var b=ig.system.context;
b.beginPath();
b.moveTo(this.vt1.x,this.vt1.y);
b.lineTo(this.vt2.x,this.vt2.y);
b.lineTo(this.vt3.x,this.vt3.y);
b.lineTo(this.vt1.x,this.vt1.y)
},check:function(b){
var d=this.currentAnim.angle;

if("player"===b.name&&!0!=this.dead){
var e=new ig.SAT.Shape(this.vertices),f=new ig.SAT.Shape(ig.game.player.vertices);
if(result=ig.game.sat.simpleShapeIntersect(e,f))this.currentAnim.angle=d,b.receiveDamage(5,this),this.currentAnim.alpha=0.5,ig.game.sortEntitiesDeferred(),this.receiveDamage(5,b)
}else if("player1"==b.name&&!0!=this.dead){
if(e=new ig.SAT.Shape(this.vertices),f=new ig.SAT.Shape(b.vertices),result=ig.game.sat.simpleShapeIntersect(e,f))this.life-=1,b.life=0,b.kill(),this.currentAnim.angle=
d,ig.game.sortEntitiesDeferred(),this.currentAnim.alpha=0.5,this.receiveDamage(5,b)
}else"bomb"==b.name&&!0!=this.dead&&(b&&(e=new ig.SAT.Shape(this.vertices),f=new ig.SAT.Shape(b.vertices),result=ig.game.sat.simpleShapeIntersect(e,f)),result&&(this.currentAnim.angle=d,ig.game.sortEntitiesDeferred(),this.currentAnim.alpha=0.5,this.receiveDamage(25,b),b.name="done"))
}
});
EntityBoss2Bullet=ig.Entity.extend({
type:ig.Entity.TYPE.B,collides:ig.Entity.COLLIDES.PASSIVE,checkAgainst:ig.Entity.TYPE.A,animSheet:new ig.AnimationSheet("media/graphics/game/enemy/big_enemy_bullet_2.png",
9,23),size:{
x:9,y:23
},zIndex:90,maxVel:{
x:300,y:300
},health:4,thrust:600,init:function(b,d,e){
this.parent(b,d,e);
ig.game.getEntitiesByType(EntityBoss2)[0].shoot=!1;
this.addAnim("idle",1,[0]);
this.setScale(1,1);
this.currentAnim.angle=ig.game.getEntitiesByType(EntityBoss2)[0].currentAnim.angle;
ig.game.sortEntitiesDeferred();
this.maxVel.x+=10*ig.game.wave;
this.maxVel.y+=10*ig.game.wave
},update:function(){
ig.game.gamePaused||(this.parent(),(-20>this.pos.x||1E3<this.pos.x)&&this.kill(),(-20>this.posy||
560<this.pos.y)&&this.kill(),this.angleR=this.currentAnim.angle,this.cx=this.pos.x+this.size.x/2,this.cy=this.pos.y+this.size.y/2,this.getVertices())
},getVertices:function(){
var b=this.pos.x,d=this.pos.y,e=this.pos.x+this.size.x,f=this.pos.y,l=this.pos.x+this.size.x,n=this.pos.y+this.size.y/2,p=this.pos.x,j=this.pos.y+this.size.y/2;
this.vt1={
x:(b-this.cx)*Math.cos(this.angleR)-(d-this.cy)*Math.sin(this.angleR)+this.cx,y:(d-this.cy)*Math.cos(this.angleR)+(b-this.cx)*Math.sin(this.angleR)+this.cy
};

this.vt2={
x:(e-this.cx)*Math.cos(this.angleR)-(f-this.cy)*Math.sin(this.angleR)+this.cx,y:(f-this.cy)*Math.cos(this.angleR)+(e-this.cx)*Math.sin(this.angleR)+this.cy
};
this.vt3={
x:(l-this.cx)*Math.cos(this.angleR)-(n-this.cy)*Math.sin(this.angleR)+this.cx,y:(n-this.cy)*Math.cos(this.angleR)+(l-this.cx)*Math.sin(this.angleR)+this.cy
};
this.vt4={
x:(p-this.cx)*Math.cos(this.angleR)-(j-this.cy)*Math.sin(this.angleR)+this.cx,y:(j-this.cy)*Math.cos(this.angleR)+(p-this.cx)*Math.sin(this.angleR)+this.cy
};

return this.vertices=[this.vt1,this.vt2,this.vt3,this.vt4]
},check:function(b){
if("player"===b.name&&!0!=this.dead){
var d=new ig.SAT.Shape(this.vertices),e=new ig.SAT.Shape(ig.game.player.vertices);
if(result=ig.game.sat.simpleShapeIntersect(d,e))b.receiveDamage(5,this),this.kill()
}else"player1"==b.name&&!0!=this.dead?(d=new ig.SAT.Shape(this.vertices),e=new ig.SAT.Shape(b.vertices),(result=ig.game.sat.simpleShapeIntersect(d,e))&&b.kill()):"bomb"==b.name&&!0!=this.dead&&(b&&(d=new ig.SAT.Shape(this.vertices),
e=new ig.SAT.Shape(b.vertices),result=ig.game.sat.simpleShapeIntersect(d,e)),result&&this.kill())
}
})
});
ig.baked=!0;

ig.module("game.entities.boss3").requires("impact.entity","plugins.fadekill","game.entities.explosion").defines(function(){
var b=function(b,d){
b=Math.ceil(b);
d=Math.floor(d);
return Math.floor(Math.random()*(d-b+1))+b
};
EntityBoss3=ig.Entity.extend({
type:ig.Entity.TYPE.B,collides:ig.Entity.COLLIDES.PASSIVE,checkAgainst:ig.Entity.TYPE.A,size:{
x:133,y:122
},zIndex:100,thrust:0,life:50,dead:!1,paused:!1,shootTimer:new ig.Timer,animSheet:new ig.AnimationSheet("media/graphics/game/enemy/big_enemy_idle3.png",
133,119),init:function(c,d,e){
this.parent(c,d,e);
ig.game.bossAlive=!0;
this.maxVel.y=2*ig.game.wave+100;
this.maxVel.x=2*ig.game.wave+100;
this.health=150+3*ig.game.wave;
this.addAnim("idle",1,[1]);
this.addAnim("hit",1,[0]);
this.setScale(1,1);
this.thrust=100+2*ig.game.wave;
this.rotateInterval=setInterval(function(){
this.thrust=0;
this.friction.y=5*Math.abs(this.vel.y);
this.friction.x=5*Math.abs(this.vel.x);
this.vel.y=0;
this.vel.x=0;
this.myTween2=this.tween({
currentAnim:{
angle:this.angleTo(ig.game.player)+
(90).toRad()
}
},1);
this.myTween2.onComplete=function(){
this.thrust=100+2*ig.game.wave;
this.friction.y=0;
this.friction.x=0;
this.headingRad=this.currentAnim.angle+(270).toRad();
this.vel.x=this.thrust*Math.cos(this.headingRad);
this.vel.y=this.thrust*Math.sin(this.headingRad)
}.bind(this);
this.myTween2.start()
}.bind(this),b(3E3,15E3));
this.anims.idle.alpha=0;
this.headingRad=this.currentAnim.angle+(270).toRad();
this.dead=!1;
this.shootTimer.set(0);
this.pauseBut=ig.game.getEntitiesByType(EntityPauseButton)[0];

ig.game.sortEntitiesDeferred()
},update:function(){
ig.game.gamePaused?(clearInterval(this.rotateInterval),this.shootTimer.pause(),this.paused=!0):(this.paused&&(this.rotateInterval=setInterval(function(){
this.thrust=0;
this.friction.y=5*Math.abs(this.vel.y);
this.friction.x=5*Math.abs(this.vel.x);
this.vel.y=0;
this.vel.x=0;
this.myTween2=this.tween({
currentAnim:{
angle:this.angleTo(ig.game.player)+(90).toRad()
}
},1);
this.myTween2.onComplete=function(){
this.thrust=100+2*ig.game.wave;
this.friction.y=0;
this.friction.x=
0;
this.headingRad=this.currentAnim.angle+(270).toRad();
this.vel.x=this.thrust*Math.cos(this.headingRad);
this.vel.y=this.thrust*Math.sin(this.headingRad)
}.bind(this);
this.myTween2.start()
}.bind(this),b(3E3,15E3)),this.shootTimer.unpause(),this.paused=!1),this.dead||(this.currentAnim.alpha=1),this.parent(),this.centerX=this.pos.x+this.size.x/2,this.centerY=this.pos.y+this.size.y/2,this.headingRad=this.currentAnim.angle+(270).toRad(),this.vel.x=this.thrust*Math.cos(this.headingRad),this.vel.y=this.thrust*
Math.sin(this.headingRad),this.shooting(),this.loopBounds(),this.angleR=this.currentAnim.angle,this.cx=this.pos.x+this.size.x/2,this.cy=this.pos.y+this.size.y/2,this.getVertices())
},pauseTweenGroup:function(b){
for(var d=0;
d<this.tweenGroup.length;
d++)this.tweenGroup[d].paused=b
},getVertices:function(){
var b=this.pos.x+3,d=this.pos.y+this.size.y-10,e=this.pos.x+this.size.x-3,f=this.size.y-10+this.pos.y,l=this.pos.x+this.size.x/2,n=this.pos.y;
this.vt1={
x:(b-this.cx)*Math.cos(this.angleR)-(d-this.cy)*
Math.sin(this.angleR)+this.cx,y:(d-this.cy)*Math.cos(this.angleR)+(b-this.cx)*Math.sin(this.angleR)+this.cy
};
this.vt2={
x:(e-this.cx)*Math.cos(this.angleR)-(f-this.cy)*Math.sin(this.angleR)+this.cx,y:(f-this.cy)*Math.cos(this.angleR)+(e-this.cx)*Math.sin(this.angleR)+this.cy
};
this.vt3={
x:(l-this.cx)*Math.cos(this.angleR)-(n-this.cy)*Math.sin(this.angleR)+this.cx,y:(n-this.cy)*Math.cos(this.angleR)+(l-this.cx)*Math.sin(this.angleR)+this.cy
};
return this.vertices=[this.vt1,this.vt2,this.vt3]
},draw:function(){
this.parent()
},
loopBounds:function(){
this.dead&&(clearInterval(this.rotateInterval),this.vel.x=0,this.thrust=this.vel.y=0,this.friction.y=1.2*Math.abs(this.vel.y),this.friction.x=1.2*Math.abs(this.vel.x));
this.pos.y<0-this.size.y?this.pos.y+=540+this.size.y:540<this.pos.y&&(this.pos.y=0-this.size.y);
this.pos.x<0-this.size.x?this.pos.x+=960+this.size.x:960<this.pos.x&&(this.pos.x=0-this.size.x)
},getRandomIntInclusive:function(b,d){
b=Math.ceil(b);
d=Math.floor(d);
return Math.floor(Math.random()*(d-b+1))+b
},kill:function(){
this.parent();

ig.game.bossAlive=!1;
ig.game.wave+=1;
3>ig.game.playerLife&&(ig.game.playerLife+=1)
},shooting:function(){
if(0<=this.shootTimer.delta()&&!0!=this.shoot){
this.shoot=!0;
var b=Math.cos(this.currentAnim.angle+(270).toRad()),d=Math.sin(this.currentAnim.angle+(270).toRad()),e=this.pos.x+this.size.x/2,f=this.pos.y+this.size.y/2,l=Math.max(this.size.x/3,this.size.y/3),e=e+b*l,f=f+d*l,l=ig.game.spawnEntity("EntityBoss3Bullet",0,0,{
cAngle:this.currentAnim.angle
});
l.pos.x=e-l.size.x/2;
l.pos.y=f-l.size.y/2;
l.vel.x=
b*l.thrust;
l.vel.y=d*l.thrust;
this.shootTimer.set(2)
}
},receiveDamage:function(b){
this.health-=b;
this.explosion=ig.game.spawnEntity(EntityExplosion,this.centerX-53,this.centerY-53);
this.explosion.zIndex=this.zIndex-1;
this.explosion.setScale(2,2);
0>=this.health&&!this.dead&&(this.rotateInterval&&clearInterval(this.rotateInterval),b=this.currentAnim.angle,this.currentAnim=this.anims.hit,this.currentAnim.angle=b,this.shootTimer.set(5),this.pauseTweens(),this.fadeKill(3),ig.game.score+=2*ig.game.wave,
this.dead=!0)
},check:function(b){
var d=this.currentAnim.angle;
if("player"===b.name&&!0!=this.dead){
var e=new ig.SAT.Shape(this.vertices),f=new ig.SAT.Shape(ig.game.player.vertices);
if(result=ig.game.sat.simpleShapeIntersect(e,f))this.currentAnim.angle=d,b.receiveDamage(5,this),this.currentAnim.alpha=0.5,ig.game.sortEntitiesDeferred(),this.receiveDamage(5,b)
}else if("player1"==b.name&&!0!=this.dead){
if(e=new ig.SAT.Shape(this.vertices),f=new ig.SAT.Shape(b.vertices),result=ig.game.sat.simpleShapeIntersect(e,
f))b.kill(),this.currentAnim.angle=d,ig.game.sortEntitiesDeferred(),this.currentAnim.alpha=0.5,this.receiveDamage(5,b)
}else"bomb"==b.name&&!0!=this.dead&&(b&&(e=new ig.SAT.Shape(this.vertices),f=new ig.SAT.Shape(b.vertices),result=ig.game.sat.simpleShapeIntersect(e,f)),result&&(this.currentAnim.angle=d,ig.game.sortEntitiesDeferred(),this.currentAnim.alpha=0.5,this.receiveDamage(25,b),b.name="done"))
}
});
EntityBoss3Bullet=ig.Entity.extend({
type:ig.Entity.TYPE.B,collides:ig.Entity.COLLIDES.PASSIVE,checkAgainst:ig.Entity.TYPE.A,
animSheet:new ig.AnimationSheet("media/graphics/game/enemy/big_enemy_bullet_3.png",9,23),size:{
x:9,y:23
},zIndex:90,health:4,thrust:600,init:function(b,d,e){
this.parent(b,d,e);
ig.game.getEntitiesByType(EntityBoss3)[0].shoot=!1;
this.addAnim("idle",1,[0]);
this.setScale(1,1);
this.currentAnim.angle=ig.game.getEntitiesByType(EntityBoss3)[0].currentAnim.angle;
this.currentAnim.angle=e.cAngle;
ig.game.sortEntitiesDeferred();
this.maxVel.x=600+2*ig.game.wave;
this.maxVel.y=600+2*ig.game.wave
},update:function(){
ig.game.gamePaused||
(this.parent(),(-20>this.pos.x||1E3<this.pos.x)&&this.kill(),(-20>this.posy||560<this.pos.y)&&this.kill(),this.angleR=this.currentAnim.angle,this.cx=this.pos.x+this.size.x/2,this.cy=this.pos.y+this.size.y/2,this.getVertices())
},getVertices:function(){
var b=this.pos.x,d=this.pos.y,e=this.pos.x+this.size.x,f=this.pos.y,l=this.pos.x+this.size.x,n=this.pos.y+this.size.y/2,p=this.pos.x,j=this.pos.y+this.size.y/2;
this.vt1={
x:(b-this.cx)*Math.cos(this.angleR)-(d-this.cy)*Math.sin(this.angleR)+this.cx,y:(d-
this.cy)*Math.cos(this.angleR)+(b-this.cx)*Math.sin(this.angleR)+this.cy
};
this.vt2={
x:(e-this.cx)*Math.cos(this.angleR)-(f-this.cy)*Math.sin(this.angleR)+this.cx,y:(f-this.cy)*Math.cos(this.angleR)+(e-this.cx)*Math.sin(this.angleR)+this.cy
};
this.vt3={
x:(l-this.cx)*Math.cos(this.angleR)-(n-this.cy)*Math.sin(this.angleR)+this.cx,y:(n-this.cy)*Math.cos(this.angleR)+(l-this.cx)*Math.sin(this.angleR)+this.cy
};
this.vt4={
x:(p-this.cx)*Math.cos(this.angleR)-(j-this.cy)*Math.sin(this.angleR)+this.cx,y:(j-
this.cy)*Math.cos(this.angleR)+(p-this.cx)*Math.sin(this.angleR)+this.cy
};
return this.vertices=[this.vt1,this.vt2,this.vt3,this.vt4]
},check:function(b){
if("player"===b.name&&!0!=this.dead){
var d=new ig.SAT.Shape(this.vertices),e=new ig.SAT.Shape(ig.game.player.vertices);
if(result=ig.game.sat.simpleShapeIntersect(d,e))b.receiveDamage(5,this),this.kill()
}else"player1"==b.name&&!0!=this.dead?(d=new ig.SAT.Shape(this.vertices),e=new ig.SAT.Shape(b.vertices),(result=ig.game.sat.simpleShapeIntersect(d,
e))&&b.kill()):"bomb"==b.name&&!0!=this.dead&&(b&&(d=new ig.SAT.Shape(this.vertices),e=new ig.SAT.Shape(b.vertices),result=ig.game.sat.simpleShapeIntersect(d,e)),result&&this.kill())
}
})
});
ig.baked=!0;

ig.module("game.entities.player").requires("impact.entity","plugins.fadekill","game.entities.explosion","impact.entity-pool").defines(function(){
EntityPlayer=ig.Entity.extend({
type:ig.Entity.TYPE.A,collides:ig.Entity.COLLIDES.NEVER,checkAgainst:ig.Entity.TYPE.B,maxVel:{
x:400,y:400
},size:{
x:125,y:116
},shootDelay:0.3,zIndex:100,health:5,thrust:0,shootTimer:new ig.Timer,animSheet:new ig.AnimationSheet("media/graphics/game/player/ship.png",125,116),init:function(b,c,d){
this.parent(b,c,d);
this.name="invi";

this.shootType="normal";
this.bombs=3;
this.addAnim("idle",0.09,[0,1]);
this.addAnim("boost",0.0050,[2,3]);
this.addAnim("explode",1,[5]);
this.setScale(0.75,0.75);
this.accel.x=0;
this.accel.y=0;
this.anims.idle.alpha=0;
this.anims.boost.alpha=0;
this.headingRad=this.currentAnim.angle+(270).toRad();
this.dead=!1;
this.shootTimer.set(0);
this.inviTimer=new ig.Timer(0);
this.myTween=this.tween({
anims:{
idle:{
alpha:1
},boost:{
alpha:1
}
}
},0.5).start();
"play"===ig.game.state&&(this.invulTween=this.tween({
currentAnim:{
alpha:1
}
},
0.3,{
loop:ig.Tween.Loop.Reverse
}).start());
ig.game.sortEntitiesDeferred();
this.angleR=(180).toRad();
this.pos={
x:ig.system.width/2-this.size.x/2,y:ig.system.height/2
}
},update:function(){
ig.game.gamePaused?(this.shootTimer.pause(),this.inviTimer.pause()):(5<this.inviTimer.delta()&&"dead"!==this.name&&(this.name="player",this.stopTweens(),this.currentAnim.alpha=1),this.parent(),this.shootTimer.unpause(),this.inviTimer.unpause(),this.centerX=this.pos.x+this.size.x/2,this.centerY=this.pos.y+this.size.y/
2,this.headingRad=this.currentAnim.angle+(270).toRad(),this.angleR=this.currentAnim.angle,this.setDesktopControls(),this.loopBounds(),this.getVertices())
},setDesktopControls:function(){
if(!this.dead){
if(!ig.ua.mobile){
if(ig.input.state("up")){
this.thrust=250;
var b=this.currentAnim.angle;
this.currentAnim=this.anims.boost
}else this.thrust=0,this.friction.y=1.2*Math.abs(this.vel.y),this.friction.x=1.2*Math.abs(this.vel.x),b=this.currentAnim.angle,this.currentAnim=this.anims.idle;
this.currentAnim.angle=
b;
ig.input.state("right")&&!ig.input.state("left")?this.tweenL=0<this.thrust?this.tween({
currentAnim:{
angle:this.currentAnim.angle+=(4.5).toRad()
}
},0.02,{
easing:ig.Tween.Easing.Quadratic.EaseOut
}).start():this.tween({
currentAnim:{
angle:this.currentAnim.angle+=(2.5).toRad()
}
},0.02,{
easing:ig.Tween.Easing.Quadratic.EaseOut
}).start():ig.input.state("left")&&!ig.input.state("right")?this.tweenL=0<this.thrust?this.tween({
currentAnim:{
angle:this.currentAnim.angle-=(4.5).toRad()
}
},0.02,{
easing:ig.Tween.Easing.Quadratic.EaseOut
}).start():
this.tween({
currentAnim:{
angle:this.currentAnim.angle-=(2.5).toRad()
}
},0.02,{
easing:ig.Tween.Easing.Quadratic.EaseOut
}).start():this.currentAnim.angle=this.currentAnim.angle;
if(ig.input.state("shoot")&&0<=this.shootTimer.delta()&&!0!=this.shoot){
this.shoot=!0;
if("normal"===this.shootType){
if("tutorial"==ig.game.state&&!ig.game.phase3Complete||"tutorial"==ig.game.state&&ig.game.shootPhaseComplete){
this.shoot=!1;
return
}var c=Math.cos(this.currentAnim.angle+(270).toRad()),d=Math.sin(this.currentAnim.angle+
(270).toRad()),b=this.pos.x+this.size.x/2,e=this.pos.y+this.size.y/2,f=Math.max(this.size.x/3,this.size.y/3),b=b+c*f,e=e+d*f,f=ig.game.spawnEntity("EntityBullet");
f.pos.x=b-f.size.x/2;
f.pos.y=e-f.size.y/2;
f.maxVel.x+=Math.abs(this.vel.x);
f.maxVel.y+=Math.abs(this.vel.y);
f.vel.x=c*f.thrust+this.vel.x;
f.vel.y=d*f.thrust+this.vel.y;
ig.soundHandler.sfxPlayer.play("laser");
this.shootTimer.set(this.shootDelay)
}if("split"===this.shootType){
var c=Math.cos(this.currentAnim.angle+(270).toRad()),d=Math.sin(this.currentAnim.angle+
(270).toRad()),l=Math.cos(this.currentAnim.angle+(250).toRad()),n=Math.sin(this.currentAnim.angle+(250).toRad()),p=Math.cos(this.currentAnim.angle+(290).toRad()),j=Math.sin(this.currentAnim.angle+(290).toRad()),b=this.pos.x+this.size.x/2,e=this.pos.y+this.size.y/2,f=Math.max(this.size.x/3,this.size.y/3),b=b+c*f,e=e+d*f,f=ig.game.spawnEntity("EntityBullet");
f.pos.x=b-f.size.x/2;
f.pos.y=e-f.size.y/2;
f.vel.x=c*f.thrust;
f.vel.y=d*f.thrust;
f.currentAnim.angle=this.currentAnim.angle;
c=ig.game.spawnEntity("EntityBullet");

c.pos.x=b-c.size.x/2;
c.pos.y=e-c.size.y/2;
c.vel.x=l*c.thrust;
c.vel.y=n*c.thrust;
c.currentAnim.angle=this.currentAnim.angle-(20).toRad();
c=ig.game.spawnEntity("EntityBullet");
c.pos.x=b-c.size.x/2;
c.pos.y=e-c.size.y/2;
c.vel.x=p*c.thrust;
c.vel.y=j*c.thrust;
c.currentAnim.angle=this.currentAnim.angle+(20).toRad();
ig.soundHandler.sfxPlayer.play("laser");
this.shootTimer.set(this.shootDelay)
}
}ig.input.state("bomb")&&0<=this.shootTimer.delta()&&(!0!=this.shoot&&0<this.bombs)&&(this.shoot=!0,c=Math.cos(this.currentAnim.angle+
(270).toRad()),d=Math.sin(this.currentAnim.angle+(270).toRad()),b=this.pos.x+this.size.x/2,e=this.pos.y+this.size.y/2,f=Math.max(this.size.x/3,this.size.y/3),b+=c*f,e+=d*f,"play"===ig.game.state&&(p=ig.game.spawnEntity("EntityBomb"),p.pos.x=b-p.size.x/8,p.pos.y=e-p.size.y/2,p.maxVel.x+=Math.abs(this.vel.x),p.maxVel.y+=Math.abs(this.vel.y),p.vel.x=c*p.thrust,p.vel.y=d*p.thrust,this.shootTimer.set(this.shootDelay),this.bombs--,ig.soundHandler.sfxPlayer.play("shoot2"),this.shootTimer.set(this.shootDelay)),
"tutorial"===ig.game.state&&(ig.game.shootPhaseComplete?(p=ig.game.spawnEntity("EntityBomb"),p.pos.x=b-p.size.x/8,p.pos.y=e-p.size.y/2,p.maxVel.x+=Math.abs(this.vel.x),p.maxVel.y+=Math.abs(this.vel.y),p.vel.x=c*p.thrust,p.vel.y=d*p.thrust,ig.soundHandler.sfxPlayer.play("shoot2"),this.shootTimer.set(this.shootDelay)):this.shoot=!1))
}this.accel.x=this.thrust*Math.cos(this.headingRad);
this.accel.y=this.thrust*Math.sin(this.headingRad)
}
},receiveDamage:function(b){
this.name="dead";
this.health-=b;
0>=this.health&&
!this.dead&&(ig.game.playerLife-=1,1>ig.game.playerLife&&ig.game.pauseBut.kill(),b=this.currentAnim.angle,this.currentAnim=this.anims.explode,this.currentAnim.angle=b,this.vel.x=0,this.vel.y=0,this.accel.x=0,this.accel.y=0,this.explosion=ig.game.spawnEntity(EntityExplosion,this.centerX-57,this.centerY-50),this.explosion.zIndex=this.zIndex-1,this.explosion.setScale(2,2),this.shootTimer.set(5),this.fadeKill(3),this.dead=!0)
},loopBounds:function(){
this.pos.y<0-this.size.y?this.pos.y+=540+this.size.y:
540<this.pos.y&&(this.pos.y=0-this.size.y);
this.pos.x<0-this.size.x?this.pos.x+=960+this.size.x:960<this.pos.x&&(this.pos.x=0-this.size.x)
},getRandomIntInclusive:function(b,c){
b=Math.ceil(b);
c=Math.floor(c);
return Math.floor(Math.random()*(c-b+1))+b
},kill:function(){
this.parent();
0<ig.game.playerLife&&(ig.game.player=ig.game.spawnEntity(EntityPlayer,this.getRandomIntInclusive(100,800),this.getRandomIntInclusive(100,400)))
},getVertices:function(){
var b=this.pos.x,c=this.pos.y+75.75,d=this.pos.x+this.size.x,
e=this.pos.y+75.75,f=this.pos.x+this.size.x/2,l=this.pos.y;
this.cx=this.pos.x+this.size.x/2;
this.cy=this.pos.y+this.size.y/2;
this.vt1={
x:(b-this.cx)*Math.cos(this.angleR)-(c-this.cy)*Math.sin(this.angleR)+this.cx,y:(c-this.cy)*Math.cos(this.angleR)+(b-this.cx)*Math.sin(this.angleR)+this.cy
};
this.vt2={
x:(d-this.cx)*Math.cos(this.angleR)-(e-this.cy)*Math.sin(this.angleR)+this.cx,y:(e-this.cy)*Math.cos(this.angleR)+(d-this.cx)*Math.sin(this.angleR)+this.cy
};
this.vt3={
x:(f-this.cx)*Math.cos(this.angleR)-
(l-this.cy)*Math.sin(this.angleR)+this.cx,y:(l-this.cy)*Math.cos(this.angleR)+(f-this.cx)*Math.sin(this.angleR)+this.cy
};
return this.vertices=[this.vt1,this.vt2,this.vt3]
},check:function(){

},draw:function(){
this.parent()
}
});
EntityBullet=ig.Entity.extend({
type:ig.Entity.TYPE.A,collides:ig.Entity.COLLIDES.PASSIVE,checkAgainst:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/game/player/ship_bullet.png",11,28),size:{
x:11,y:28
},zIndex:90,maxVel:{
x:1E4,y:1E5
},health:4,thrust:600,name:"player1",
init:function(b,c,d){
this.parent(b,c,d);
ig.game.player.shoot=!1;
this.addAnim("idle",1,[0]);
this.setScale(0.75,0.75);
this.currentAnim.angle=ig.game.player.currentAnim.angle
},reset:function(b,c,d){
this.parent(b,c,d);
ig.game.player.shoot=!1;
this.setScale(0.75,0.75);
this.currentAnim.angle=ig.game.player.currentAnim.angle
},update:function(){
ig.game.gamePaused||(this.parent(),(-20>this.pos.x||1E3<this.pos.x)&&this.kill(),(-20>this.pos.y||560<this.pos.y)&&this.kill(),this.angleR=this.currentAnim.angle,this.cx=
this.pos.x+this.size.x/2,this.cy=this.pos.y+this.size.y/2,this.getVertices())
},check:function(){

},draw:function(){
this.parent()
},getVertices:function(){
var b=this.pos.x,c=this.pos.y,d=this.pos.x+this.size.x,e=this.pos.y,f=this.pos.x+this.size.x,l=this.pos.y+this.size.y/2,n=this.pos.x,p=this.pos.y+this.size.y/2;
this.vt1={
x:(b-this.cx)*Math.cos(this.angleR)-(c-this.cy)*Math.sin(this.angleR)+this.cx,y:(c-this.cy)*Math.cos(this.angleR)+(b-this.cx)*Math.sin(this.angleR)+this.cy
};
this.vt2={
x:(d-this.cx)*
Math.cos(this.angleR)-(e-this.cy)*Math.sin(this.angleR)+this.cx,y:(e-this.cy)*Math.cos(this.angleR)+(d-this.cx)*Math.sin(this.angleR)+this.cy
};
this.vt3={
x:(f-this.cx)*Math.cos(this.angleR)-(l-this.cy)*Math.sin(this.angleR)+this.cx,y:(l-this.cy)*Math.cos(this.angleR)+(f-this.cx)*Math.sin(this.angleR)+this.cy
};
this.vt4={
x:(n-this.cx)*Math.cos(this.angleR)-(p-this.cy)*Math.sin(this.angleR)+this.cx,y:(p-this.cy)*Math.cos(this.angleR)+(n-this.cx)*Math.sin(this.angleR)+this.cy
};
return this.vertices=[this.vt1,
this.vt2,this.vt3,this.vt4]
}
});
EntityBomb=ig.Entity.extend({
type:ig.Entity.TYPE.A,checkAgainst:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/game/player/ship_bullet.png",11,28),size:{
x:44,y:28
},zIndex:89,maxVel:{
x:1E4,y:1E5
},health:4,thrust:100,paused:!1,init:function(b,c,d){
this.parent(b,c,d);
ig.game.player.shoot=!1;
this.addAnim("idle",1,[0]);
this.setScale(2,2);
this.currentAnim.angle=ig.game.player.currentAnim.angle;
this.timeout=setTimeout(function(){
if(!ig.game.gamePaused){
if("done"!==
this.explode){
var b=ig.game.spawnEntity(EntityBombExplosion);
b.setScale(4,4);
b.pos.x=this.pos.x+this.size.x/4-b.size.x/2;
b.pos.y=this.pos.y+this.size.y/4-b.size.y/2;
b.currentAnim.angle=this.currentAnim.angle
}this.kill()
}
}.bind(this),500);
ig.game.sortEntitiesDeferred()
},reset:function(b,c,d){
this.parent(b,c,d);
ig.game.player.shoot=!1;
this.setScale(2,2);
this.currentAnim.angle=ig.game.player.currentAnim.angle;
this.timeout=setTimeout(function(){
if(!ig.game.gamePaused){
if("done"!==this.explode){
var b=
ig.game.spawnEntity(EntityBombExplosion);
b.setScale(4,4);
b.pos.x=this.pos.x+this.size.x/4-b.size.x/2;
b.pos.y=this.pos.y+this.size.y/4-b.size.y/2;
b.currentAnim.angle=this.currentAnim.angle
}this.kill()
}
}.bind(this),500);
ig.game.sortEntitiesDeferred()
},update:function(){
ig.game.gamePaused?(this.paused=!0,clearTimeout(this.timeout)):(!ig.game.gamePaused&&!0===this.paused&&(this.paused=!1,this.timeout=setTimeout(function(){
if(!ig.game.gamePaused){
var b=ig.game.spawnEntity(EntityBombExplosion);
b.setScale(4,
4);
b.pos.x=this.pos.x+this.size.x/4-b.size.x/2;
b.pos.y=this.pos.y+this.size.y/4-b.size.y/2;
b.currentAnim.angle=this.currentAnim.angle;
this.kill()
}
}.bind(this),500)),this.parent(),(-20>this.pos.x||1E3<this.pos.x)&&this.kill(),(-20>this.posy||560<this.pos.y)&&this.kill(),this.angleR=this.currentAnim.angle,this.cx=this.pos.x+this.size.x/2,this.cy=this.pos.y+this.size.y/2,this.getVertices())
},check:function(){

},draw:function(){
this.parent()
},getVertices:function(){
var b=this.pos.x,c=this.pos.y,d=this.pos.x+
this.size.x,e=this.pos.y,f=this.pos.x+this.size.x,l=this.pos.y+this.size.y/2,n=this.pos.x,p=this.pos.y+this.size.y/2;
this.vt1={
x:(b-this.cx)*Math.cos(this.angleR)-(c-this.cy)*Math.sin(this.angleR)+this.cx,y:(c-this.cy)*Math.cos(this.angleR)+(b-this.cx)*Math.sin(this.angleR)+this.cy
};
this.vt2={
x:(d-this.cx)*Math.cos(this.angleR)-(e-this.cy)*Math.sin(this.angleR)+this.cx,y:(e-this.cy)*Math.cos(this.angleR)+(d-this.cx)*Math.sin(this.angleR)+this.cy
};
this.vt3={
x:(f-this.cx)*Math.cos(this.angleR)-(l-this.cy)*
Math.sin(this.angleR)+this.cx,y:(l-this.cy)*Math.cos(this.angleR)+(f-this.cx)*Math.sin(this.angleR)+this.cy
};
this.vt4={
x:(n-this.cx)*Math.cos(this.angleR)-(p-this.cy)*Math.sin(this.angleR)+this.cx,y:(p-this.cy)*Math.cos(this.angleR)+(n-this.cx)*Math.sin(this.angleR)+this.cy
};
return this.vertices=[this.vt1,this.vt2,this.vt3,this.vt4]
}
})
});
ig.baked=!0;

ig.module("game.entities.over-board").requires("impact.entity","plugins.scale","plugins.fadekill","game.entities.settings-board","game.entities.settings-button-restart").defines(function(){
EntityOverBoard=ig.Entity.extend({
size:{
x:453,y:330
},type:ig.Entity.TYPE.A,zIndex:1E3,animSheet:new ig.AnimationSheet("media/graphics/game/ui/window.png",453,330),init:function(b,c,d){
ig.game.state="over";
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.center={
x:this.pos.x+this.size.x/2,y:this.pos.y+this.size.y/
2
};
this.myTween=this.tween({
pos:{
y:100
}
},0.2,{
easing:ig.Tween.Easing.Quadratic.EaseInOut
}).start();
this.Tween=this.tween({
pos:{
y:-332
}
},0.2,{
easing:ig.Tween.Easing.Quadratic.EaseInOut,onComplete:function(){
this.kill()
}.bind(this)
});
this.end={
x:this.pos.x+this.size.x,y:this.pos.y+this.size.y
};
this.resBut=ig.game.spawnEntity(EntitySettingsButtonRestart,this.center.x+20,this.center.y+70);
this.home=ig.game.spawnEntity(EntitySettingsButtonHome,this.center.x-66,this.center.y+70);
ig.game.sortEntitiesDeferred();

ig.game.storage.isSet(ig.game.highscoreKey)?ig.game.storage.setHighest(ig.game.highscoreKey,ig.game.score):ig.game.storage.set(ig.game.highscoreKey,ig.game.score)
},update:function(){
this.parent();
this.center={
x:this.pos.x+this.size.x/2,y:this.pos.y+this.size.y/2
};
this.resBut.pos.y=this.center.y+70;
this.home.pos.y=this.center.y+70
},clicked:function(){

},kill:function(){
this.parent()
},draw:function(){
this.parent();
this.message=ig.system.context;
this.message.fillStyle="white";
this.message.textBaseline=
"middle";
this.message.textAlign="center";
this.message.font="50px boldfont";
this.message.fillText("GAME OVER",this.pos.x+this.size.x/2,this.pos.y+45);
this.message.font="30px boldfont";
this.message.fillText("You Scored",this.pos.x+this.size.x/2,this.pos.y+100);
this.message.fillText(ig.game.score+(1<ig.game.score?" points":" point"),this.pos.x+this.size.x/2,this.pos.y+150);
var b=ig.game.storage.get(ig.game.highscoreKey);
this.message.font="25px boldfont";
this.message.fillText("High Score: "+b,this.pos.x+
this.size.x/2,this.pos.y+200)
}
})
});
ig.baked=!0;
ig.module("game.io.multitouch").defines(function(){
Multitouch=ig.Class.extend({
init:function(){
try{
ig.multitouchInput.start()
}catch(b){

}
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

ig.module("game.entities.joystick").requires("impact.entity","game.io.multitouch").defines(function(){
EntityJoystick=ig.Entity.extend({
size:{
x:292,y:266
},offset:{
x:-97,y:0
},gravityFactor:0,multitouch:null,value:[],zIndex:6E3,animSheet:new ig.AnimationSheet("media/graphics/game/joystickpad.png",146,133),clicktest:!1,state:!1,init:function(b,c,d){
this.addAnim("idle",0.09,[0],!0);
this.addAnim("left",0.09,[1],!0);
this.addAnim("right",0.09,[2],!0);
this.parent(b,c,d);
try{
ig.multitouchInput=new ig.MultitouchInput
}catch(e){
console.log(e)
}px=
this.pos.x;
py=this.pos.y;
ex=this.pos.x+this.size.x;
ey=this.pos.y+this.size.y;
this.multitouch=new Multitouch;
this.Tween=this.tween({
pos:{
y:673
}
},0.2,{
easing:ig.Tween.Easing.Quadratic.EaseInOut
});
this.Tween2=this.tween({
pos:{
y:400
}
},0.2,{
easing:ig.Tween.Easing.Quadratic.EaseInOut
});
ig.game.sortEntitiesDeferred()
},update:function(){
if(!ig.game.player.dead)if(this.value=null!=this.getTouchesPos()?this.getTouchesPos():null,null!=this.value)for(var b=0;
b<this.value.length;
b++)this.value[b].x>px-100&&this.value[b].x<
ex+150?this.value[b].x>px-100&&this.value[b].x<ex-this.size.x/2+20&&this.value[b].y>py-50&&this.value[b].y<ey?(ig.game.player.currentAnim.angle=0<ig.game.player.thrust?ig.game.player.currentAnim.angle-(6).toRad():ig.game.player.currentAnim.angle-(4).toRad(),this.currentAnim=this.anims.left):this.value[b].x>px+this.size.x/2+20&&this.value[b].x<ex+150&&this.value[b].y>py-50&&this.value[b].y<ey+50?(ig.game.player.currentAnim.angle=0<ig.game.player.thrust?ig.game.player.currentAnim.angle+(6).toRad():
ig.game.player.currentAnim.angle+(4).toRad(),this.currentAnim=this.anims.right):(ig.game.player.currentAnim.angle=ig.game.player.currentAnim.angle,this.currentAnim=this.anims.idle):2>this.value.length&&(ig.game.player.currentAnim.angle=ig.game.player.currentAnim.angle,this.currentAnim=this.anims.idle);
else ig.game.player.currentAnim.angle=ig.game.player.currentAnim.angle,this.currentAnim=this.anims.idle;
this.parent()
},getTouchesPos:function(){
return this.multitouch.getTouchesPos()
},draw:function(){
this.parent();

ig.system.context.font="10pt bit-wonder";
ig.system.context.fillStyle="#000000";
ig.system.context.textAlign="left "
}
})
});
ig.baked=!0;

ig.module("game.entities.joystick-right").requires("impact.entity","game.io.multitouch").defines(function(){
EntityJoystickRight=ig.Entity.extend({
size:{
x:164,y:166
},gravityFactor:0,zIndex:6E3,animSheet:new ig.AnimationSheet("media/graphics/game/joystickpad-right.png",164,166),state:!1,init:function(b,c,d){
this.addAnim("idle",0.09,[0],!0);
this.parent(b,c,d);
ppx=this.pos.x;
ppy=this.pos.y;
ex2=this.pos.x+this.size.x;
ey2=this.pos.y+this.size.y;
this.Tween=this.tween({
pos:{
y:706
}
},0.2,{
easing:ig.Tween.Easing.Quadratic.EaseInOut
});

this.Tween2=this.tween({
pos:{
y:350
}
},0.2,{
easing:ig.Tween.Easing.Quadratic.EaseInOut
});
this.multitouch=new Multitouch;
ig.game.sortEntitiesDeferred()
},update:function(){
if(!ig.game.player.dead)if(this.value2=null!=this.getTouchesPos()?this.getTouchesPos():null,null!=this.value2)for(var b=0;
b<this.value2.length;
b++)if(this.value2[b].x>ppx&&this.value2[b].x<ex2&&this.value2[b].y>ppy&&this.value2[b].y<ey2)if(this.value2[b].x>ex2-75&&this.value2[b].x<ex2&&this.value2[b].y>ppy&&this.value2[b].y<ppy+75){
if(0<=
ig.game.player.shootTimer.delta()&&!0!==ig.game.player.shoot&&!ig.game.gamePaused){
ig.game.player.shoot=!0;
if("normal"===ig.game.player.shootType){
if("tutorial"==ig.game.state&&!ig.game.phase3Complete||"tutorial"===ig.game.state&&ig.game.shootPhaseComplete){
ig.game.player.shoot=!1;
return
}var c=Math.cos(ig.game.player.currentAnim.angle+(270).toRad()),d=Math.sin(ig.game.player.currentAnim.angle+(270).toRad()),e=ig.game.player.pos.x+ig.game.player.size.x/2,f=ig.game.player.pos.y+ig.game.player.size.y/
2,l=Math.max(ig.game.player.size.x/3,ig.game.player.size.y/3),e=e+c*l,f=f+d*l,l=ig.game.spawnEntity("EntityBullet");
l.pos.x=e-l.size.x/2;
l.pos.y=f-l.size.y/2;
l.maxVel.x+=Math.abs(ig.game.player.vel.x);
l.maxVel.y+=Math.abs(ig.game.player.vel.y);
l.vel.x=c*l.thrust+ig.game.player.vel.x;
l.vel.y=d*l.thrust+ig.game.player.vel.y;
ig.soundHandler.sfxPlayer.play("laser");
ig.game.player.shootTimer.set(ig.game.player.shootDelay)
}if("split"===ig.game.player.shootType){
var c=Math.cos(ig.game.player.currentAnim.angle+
(270).toRad()),d=Math.sin(ig.game.player.currentAnim.angle+(270).toRad()),n=Math.cos(ig.game.player.currentAnim.angle+(250).toRad()),p=Math.sin(ig.game.player.currentAnim.angle+(250).toRad()),j=Math.cos(ig.game.player.currentAnim.angle+(290).toRad()),m=Math.sin(ig.game.player.currentAnim.angle+(290).toRad()),e=ig.game.player.pos.x+ig.game.player.size.x/2,f=ig.game.player.pos.y+ig.game.player.size.y/2,l=Math.max(ig.game.player.size.x/3,ig.game.player.size.y/3),e=e+c*l,f=f+d*l,l=ig.game.spawnEntity("EntityBullet");

l.pos.x=e-l.size.x/2;
l.pos.y=f-l.size.y/2;
l.vel.x=c*l.thrust;
l.vel.y=d*l.thrust;
l.currentAnim.angle=ig.game.player.currentAnim.angle;
c=ig.game.spawnEntity("EntityBullet");
c.pos.x=e-c.size.x/2;
c.pos.y=f-c.size.y/2;
c.vel.x=n*c.thrust;
c.vel.y=p*c.thrust;
c.currentAnim.angle=ig.game.player.currentAnim.angle-(20).toRad();
c=ig.game.spawnEntity("EntityBullet");
c.pos.x=e-c.size.x/2;
c.pos.y=f-c.size.y/2;
c.vel.x=j*c.thrust;
c.vel.y=m*c.thrust;
c.currentAnim.angle=ig.game.player.currentAnim.angle+(20).toRad();

ig.soundHandler.sfxPlayer.play("laser");
ig.game.player.shootTimer.set(ig.game.player.shootDelay)
}
}
}else{
this.value2[b].x>ppx&&this.value2[b].x<ppx+75&&this.value2[b].y>ey2-75&&this.value2[b].y<ey2?(ig.game.player.thrust=300,ig.game.player.friction.y=0,ig.game.player.friction.x=0,e=ig.game.player.currentAnim.angle,ig.game.player.currentAnim=ig.game.player.anims.boost,ig.game.player.currentAnim.angle=e):this.value2[b].x>ex2-75&&this.value2[b].x<ex2&&this.value2[b].y>ey2-75&&this.value2[b].y<ey2?0<=
ig.game.player.shootTimer.delta()&&!0!=ig.game.player.shoot&&0<ig.game.player.bombs&&(ig.game.player.shoot=!0,c=Math.cos(ig.game.player.currentAnim.angle+(270).toRad()),d=Math.sin(ig.game.player.currentAnim.angle+(270).toRad()),e=ig.game.player.pos.x+ig.game.player.size.x/2,f=ig.game.player.pos.y+ig.game.player.size.y/2,l=Math.max(ig.game.player.size.x/3,ig.game.player.size.y/3),e+=c*l,f+=d*l,"play"===ig.game.state&&(b=ig.game.spawnEntity("EntityBomb"),b.pos.x=e-b.size.x/8,b.pos.y=f-b.size.y/2,b.maxVel.x+=
Math.abs(ig.game.player.vel.x),b.maxVel.y+=Math.abs(ig.game.player.vel.y),b.vel.x=c*b.thrust,b.vel.y=d*b.thrust,ig.game.player.bombs--,ig.game.player.shootTimer.set(ig.game.player.shootDelay),ig.soundHandler.sfxPlayer.play("shoot2")),"tutorial"===ig.game.state&&(ig.game.shootPhaseComplete?(b=ig.game.spawnEntity("EntityBomb"),b.pos.x=e-b.size.x/8,b.pos.y=f-b.size.y/2,b.maxVel.x+=Math.abs(ig.game.player.vel.x),b.maxVel.y+=Math.abs(ig.game.player.vel.y),b.vel.x=c*b.thrust,b.vel.y=d*b.thrust,ig.soundHandler.sfxPlayer.play("shoot2"),
ig.game.player.shootTimer.set(ig.game.player.shootDelay)):ig.game.player.shoot=!1)):(ig.game.player.thrust=0,ig.game.player.friction.y=1.2*Math.abs(ig.game.player.vel.y),ig.game.player.friction.x=1.2*Math.abs(ig.game.player.vel.x),e=ig.game.player.currentAnim.angle,ig.game.player.currentAnim=ig.game.player.anims.idle,ig.game.player.currentAnim.angle=e);
return
}else 2>this.value2.length&&(ig.game.player.thrust=0,ig.game.player.friction.y=1.2*Math.abs(ig.game.player.vel.y),ig.game.player.friction.x=
1.2*Math.abs(ig.game.player.vel.x),e=ig.game.player.currentAnim.angle,ig.game.player.currentAnim=ig.game.player.anims.idle,ig.game.player.currentAnim.angle=e);
else ig.game.player.thrust=0,ig.game.player.friction.y=1.2*Math.abs(ig.game.player.vel.y),ig.game.player.friction.x=1.2*Math.abs(ig.game.player.vel.x),e=ig.game.player.currentAnim.angle,ig.game.player.currentAnim=ig.game.player.anims.idle,ig.game.player.currentAnim.angle=e,this.firstTouch&&(this.firstTouch=!1);
this.parent()
},getTouchesPos:function(){
return this.multitouch.getTouchesPos()
},
draw:function(){
this.parent();
ig.system.context.font="10pt bit-wonder";
ig.system.context.fillStyle="#000000";
ig.system.context.textAlign="left "
}
})
});
ig.baked=!0;

ig.module("game.entities.game-controller").requires("impact.entity","game.entities.drop-item","game.entities.enemy","game.entities.small-enemy","game.entities.boss","game.entities.boss3","game.entities.player","plugins.scale","plugins.fadekill","game.entities.settings-board","game.entities.over-board","game.entities.arrow","game.entities.joystick","game.entities.joystick-right").defines(function(){
var b=function(b,d){
b=Math.ceil(b);
d=Math.floor(d);
return Math.floor(Math.random()*(d-b+1))+b
};
EntityGameController=
ig.Entity.extend({
size:{
x:50,y:50
},scoreInterval:3,zIndex:5999,maxEnemies:2,life:new ig.Image("media/graphics/game/ui/life_icon.png"),bomb:new ig.Image("media/graphics/game/player/ship_bullet.png"),scoreImg:new ig.Image("media/graphics/game/ui/score_ui.png"),init:function(b,d,e){
ig.game.shakeAmplitude=0;
this.parent(b,d,e);
ig.game.enemies=[];
ig.game.enemiesOnScreen=0;
ig.game.gamePaused=!1;
ig.game.score=0;
ig.game.wave=1;
ig.game.waveStarted=!1;
ig.game.over=!1;
ig.game.delay=1;
ig.game.playerLife=3;
ig.game.bossAlive=
!1;
ig.game.state="play";
ig.game.bossInterval=5;
ig.game.settingsboard="";
this.enemyLimit=1;
ig.global.wm||(ig.game.spawnEntity(EntityPointerSelector,50,50),ig.game.spawnDelay=new ig.Timer(0),ig.game.pauseBut=ig.game.spawnEntity(EntityPauseButton,895,10),ig.game.player=ig.game.spawnEntity(EntityPlayer,480,200),ig.ua.mobile&&(ig.game.joystick=ig.game.spawnEntity(EntityJoystick,-90,400),ig.game.joystickRight=ig.game.spawnEntity(EntityJoystickRight,765,350)),ig.game.sortEntitiesDeferred())
},update:function(){
this.parent();

ig.game.gamePaused?ig.game.spawnDelay.pause():ig.game.spawnDelay.unpause();
this.spawnEnemy();
this.checkOver()
},spawnEnemy:function(){
0===ig.game.enemiesOnScreen&&ig.game.waveStarted&&(ig.game.waveStarted=!1,0===ig.game.wave%2&&0!==ig.game.wave%3&&ig.game.spawnEntity(EntityDropItem,b(20,900),-100,{
type:b(1,2)
}),0===ig.game.wave%3&&ig.game.spawnEntity(EntityDropItem,b(20,900),-100,{
type:3
}),(3===ig.game.wave||6===ig.game.wave||8===ig.game.wave||11===ig.game.wave||13===ig.game.wave||16===ig.game.wave)&&
this.enemyLimit++,0===ig.game.wave%3&&12>this.maxEnemies&&(this.maxEnemies+=1),ig.game.wave+=1,0===ig.game.wave%ig.game.bossInterval&&(ig.game.bossAlive||(ig.game.boss=0!==ig.game.wave%2&&0!==ig.game.wave%3?ig.game.spawnEntity(EntityBoss,400,-122):0===ig.game.wave%3?ig.game.spawnEntity(EntityBoss3,ig.system.width/2-66,ig.system.height+122):ig.game.spawnEntity(EntityBoss2,0,-122)),this.waveInterval+=5));
ig.game.enemiesOnScreen===this.maxEnemies&&(ig.game.waveStarted=!0);
if(!ig.game.bossAlive&&!ig.game.waveStarted&&
ig.game.enemiesOnScreen<this.maxEnemies&&0<=ig.game.spawnDelay.delta()){
var c;
switch(ig.game.wave){
case 3:c="2";
break;
case 6:c="3";
break;
case 8:c="4";
break;
case 11:c="5";
break;
case 13:c="6";
break;
case 16:c="7";
break;
default:c=b(1,this.enemyLimit).toString()
}var d;
d=10<ig.game.wave?b(1,2):b(1,1);
1===d?ig.game.spawnEntity(EntityEnemy,b(-100,-200),b(-100,-200),{
type:"3"
}):2===d&&ig.game.spawnEntity(EntitySmallEnemy,b(-100,-200),b(-100,-200),{
type:c
})
}
},draw:function(){
this.parent();
this.scoreImg.draw(5,
5);
3===ig.game.playerLife?(this.life.draw(75,45,1,1),this.life.draw(this.life.width+80,45,1,1),this.life.draw(2*this.life.width+85,45,1,1)):2===ig.game.playerLife?(this.life.draw(75,45,1,1),this.life.draw(this.life.width+80,45,1,1)):1===ig.game.playerLife&&this.life.draw(75,45,1,1);
if(ig.game.player)switch(ig.game.player.bombs){
case 1:this.bomb.draw(5,60,1,1);
break;
case 2:this.bomb.draw(5,60,1,1);
this.bomb.draw(25,60,1,1);
break;
case 3:this.bomb.draw(5,60,1,1),this.bomb.draw(25,60,1,1),this.bomb.draw(45,
60,1,1)
}this.message=ig.system.context;
this.message.fillStyle="white";
this.message.textBaseline="top";
this.message.textAlign="center";
this.message.font="20px boldfont";
this.message.fillText(ig.game.score,ig.system.width/9,20);
this.message.font="30px boldfont"
},checkOver:function(){
1>ig.game.playerLife&&!ig.game.over&&(ig.game.state="over",ig.game.overboard=ig.game.spawnEntity(EntityOverBoard,ig.system.width/2-226.5,-330),ig.game.gamePaused=!0,ig.game.over=!0)
}
});
EntityPauseButton=ig.Entity.extend({
type:ig.Entity.TYPE.A,
collides:ig.Entity.COLLIDES.PASSIVE,animSheet:new ig.AnimationSheet("media/graphics/game/ui/button_pause.png",56,59),size:{
x:56,y:59
},zIndex:200,init:function(b,d,e){
this.parent(b,d,e);
this.addAnim("idle",1,[0]);
this.pauser=this.clickedTwice=this.clickedOnce=!1;
this.end={
x:this.pos.x+this.size.x,y:this.pos.y+this.size.y
};
this.center={
x:this.pos.x+this.size.x/2,y:this.pos.y+this.size.y/2
};
this.Tween=this.tween({
pos:{
y:-60
}
},0.2,{
easing:ig.Tween.Easing.Quadratic.EaseInOut
});
this.Tween2=this.tween({
pos:{
y:10
}
},
0.2,{
easing:ig.Tween.Easing.Quadratic.EaseInOut
});
ig.game.sortEntitiesDeferred()
},update:function(){
this.parent();
var b=ig.game.getEntitiesByType(EntityPointerSelector)[0];
(b.pos.x<this.pos.x||b.pos.x>this.end.x||b.pos.y<this.pos.y||b.pos.y>this.end.y)&&!0===this.clickonce&&this.released()
},clicked:function(){
this.setScale(0.9,0.9);
this.clickonce||(ig.soundHandler.sfxPlayer.play("click"),this.clickonce=!0)
},released:function(){
this.setScale(1,1);
if(this.clickonce){
ig.game.gamePaused=!0;
if(void 0===
ig.game.settingsboard||"active"!=ig.game.settingsboard.state)ig.game.settingsboard=ig.game.spawnEntity(EntitySettingsBoard,ig.system.width/2-226.5,-330),this.Tween.start(),void 0!=ig.game.joystick&&(ig.game.joystick.Tween.start(),ig.game.joystickRight.Tween.start());
this.clickonce=!1
}
}
})
});
ig.baked=!0;

ig.module("game.levels.game").requires("impact.image","game.entities.game-controller").defines(function(){
LevelGame={
entities:[{
type:"EntityGameController",x:404,y:232
}],layer:[{
name:"background",width:32,height:18,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/backgrounds/desktop/background.jpg",repeat:!1,preRender:!1,distance:"1",tilesize:30,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32],[33,34,35,36,37,38,39,40,41,42,43,
44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64],[65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96],[97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128],[129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160],[161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180,181,
182,183,184,185,186,187,188,189,190,191,192],[193,194,195,196,197,198,199,200,201,202,203,204,205,206,207,208,209,210,211,212,213,214,215,216,217,218,219,220,221,222,223,224],[225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240,241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256],[257,258,259,260,261,262,263,264,265,266,267,268,269,270,271,272,273,274,275,276,277,278,279,280,281,282,283,284,285,286,287,288],[289,290,291,292,293,294,295,296,297,298,299,300,301,302,303,304,305,
306,307,308,309,310,311,312,313,314,315,316,317,318,319,320],[321,322,323,324,325,326,327,328,329,330,331,332,333,334,335,336,337,338,339,340,341,342,343,344,345,346,347,348,349,350,351,352],[353,354,355,356,357,358,359,360,361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384],[385,386,387,388,389,390,391,392,393,394,395,396,397,398,399,400,401,402,403,404,405,406,407,408,409,410,411,412,413,414,415,416],[417,418,419,420,421,422,423,424,425,426,427,428,429,
430,431,432,433,434,435,436,437,438,439,440,441,442,443,444,445,446,447,448],[449,450,451,452,453,454,455,456,457,458,459,460,461,462,463,464,465,466,467,468,469,470,471,472,473,474,475,476,477,478,479,480],[481,482,483,484,485,486,487,488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,507,508,509,510,511,512],[513,514,515,516,517,518,519,520,521,522,523,524,525,526,527,528,529,530,531,532,533,534,535,536,537,538,539,540,541,542,543,544],[545,546,547,548,549,550,551,552,553,
554,555,556,557,558,559,560,561,562,563,564,565,566,567,568,569,570,571,572,573,574,575,576]]
}]
};
LevelGameResources=[new ig.Image("media/graphics/backgrounds/desktop/background.jpg")]
});
ig.baked=!0;

ig.module("game.entities.tutorials.tool-tip").requires("impact.entity","plugins.scale","plugins.fadekill").defines(function(){
EntityToolTip=ig.Entity.extend({
pic:new ig.Image("media/graphics/game/ui/window_tutorial.png"),type:ig.Entity.TYPE.A,bomb:new ig.Image("media/graphics/game/bomb.png"),arrow:new ig.Image("media/graphics/game/arrow.png"),bullet:new ig.Image("media/graphics/game/bullet.png"),joystick:new ig.Image("media/graphics/game/center.png"),leftarrow:new ig.Image("media/graphics/game/leftarrow.png"),
rightarrow:new ig.Image("media/graphics/game/rightarrow.png"),init:function(b,c,d){
this.parent(b,c,d);
this.animSheet=new ig.AnimationSheet(this.pic.path,this.pic.width,this.pic.height);
this.addAnim("idle",1,[0]);
this.size.x=this.pic.width;
this.size.y=this.pic.height;
this.center={
x:this.pos.x+this.size.x/2,y:this.pos.y+this.size.y/2
};
this.myTween2=this.tween({
pos:{
y:605
}
},0.3,{
oncomplete:function(){
this.kill()
}.bind(this)
});
switch(this.phase){
case 1:ig.ua.mobile?(this.message=_STRINGS.Game.Tooltip1MobileLine1,
this.message2=_STRINGS.Game.Tooltip1MobileLine2,this.message3=_STRINGS.Game.Tooltip1Line1,49!==this.joystick.height&&(this.joystick.resize(0.5),this.joystick.width=49,this.joystick.height=49)):(this.message=_STRINGS.Game.Tooltip1Line1,this.message2=_STRINGS.Game.Tooltip1DesktopLine2,this.message3=_STRINGS.Game.Tooltip1DesktopLine3);
break;
case 2:this.message=ig.ua.mobile?_STRINGS.Game.Tooltip2Mobile:_STRINGS.Game.Tooltip2Desktop;
break;
case 3:this.message=ig.ua.mobile?_STRINGS.Game.Tooltip3Mobile:_STRINGS.Game.Tooltip3Desktop;

break;
case 4:this.message2=ig.ua.mobile?_STRINGS.Game.Tooltip4Line2[0]:_STRINGS.Game.Tooltip4Line2[1],this.message=_STRINGS.Game.Tooltip4Line1
}this.myTween=this.tween({
pos:{
y:385
}
},0.3).start();
console.log(this.phase);
ig.game.sortEntitiesDeferred()
},clicked:function(){
ig.game.gamePaused||(ig.ua.mobile||this.myTween2.start(),4===this.phase&&(ig.game.storage.set(ig.game.tutorialKey,!0),ig.game.director.jumpTo(LevelGame)))
},update:function(){
ig.game.gamePaused||(this.parent(),this.center={
x:this.pos.x+
this.size.x/2,y:this.pos.y+this.size.y/2
},4===this.phase&&ig.input.state("shoot")&&(ig.game.storage.set(ig.game.tutorialKey,!0),ig.game.director.jumpTo(LevelGame)))
},draw:function(){
this.parent();
this.context=ig.system.context;
this.context.fillStyle="white";
this.context.textBaseline="middle";
this.context.textAlign="center";
this.context.font="20px boldfont";
4!=this.phase&&1!=this.phase?(this.context.fillText(this.message,this.center.x+20,this.center.y),2===this.phase&&ig.ua.mobile&&this.bullet.draw(this.center.x+
this.context.measureText(this.message).width/2+25,this.center.y-25),3===this.phase&&this.bomb.draw(this.center.x+this.context.measureText(this.message).width/2+25,this.center.y-25)):1===this.phase&&ig.ua.mobile?(this.context.fillText(this.message3,this.center.x+20,this.pos.y+40),this.joystick.draw(this.center.x-85,this.center.y-10),this.context.fillText(this.message,this.center.x-this.context.measureText(this.message).width-50,this.center.y+20),this.arrow.draw(this.center.x+this.context.measureText(this.message2).width,
this.center.y-8),this.context.fillText(this.message2,this.center.x+this.context.measureText(this.message2).width/2-15,this.center.y+20)):1===this.phase&&!ig.ua.mobile?(this.context.fillText(this.message,this.center.x+20,this.pos.y+40),this.context.fillText(this.message3,this.center.x-100,this.center.y+20),this.leftarrow.draw(this.center.x+this.context.measureText(this.message2).width+55,this.center.y-8),this.rightarrow.draw(this.center.x+this.context.measureText(this.message2).width+105,this.center.y-
8),this.arrow.draw(this.center.x-20,this.center.y-8),this.context.fillText(this.message2,this.center.x+this.context.measureText(this.message2).width/2+50,this.center.y+20)):(this.context.fillText(this.message,this.center.x+20,this.center.y-15),this.context.fillText(this.message2,this.center.x+20,this.center.y+15));
this.context.stroke()
},kill:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.tutorials.way-point").requires("impact.entity","plugins.scale","plugins.fadekill").defines(function(){
EntityWayPoint=ig.Entity.extend({
pic:new ig.Image("media/graphics/game/ui/life_icon.png"),collides:ig.Entity.COLLIDES.PASSIVE,checkAgainst:ig.Entity.TYPE.A,init:function(b,c,d){
this.parent(b,c,d);
this.animSheet=new ig.AnimationSheet(this.pic.path,this.pic.width,this.pic.height);
this.addAnim("idle",1,[0]);
this.size.x=this.pic.width;
this.size.y=this.pic.height;
this.center={
x:this.pos.x+
this.size.x/2,y:this.pos.y+this.size.y/2
};
this.myTween2=this.tween({
currentAnim:{
alpha:0
}
},0.6,{
loop:ig.Tween.Loop.Reverse
}).start();
this.getVertices()
},getVertices:function(){
var b={
x:this.pos.x+this.size.x,y:this.pos.y
},c={
x:this.pos.x+this.size.x,y:this.pos.y+this.size.y
},d={
x:this.pos.x,y:this.pos.y+this.size.y
};
this.vt1={
x:this.pos.x,y:this.pos.y
};
this.vt2=b;
this.vt3=c;
this.vt4=d;
this.vertices=[this.vt1,this.vt2,this.vt3,this.vt4]
},update:function(){
ig.game.gamePaused||this.parent()
},draw:function(){
this.parent()
},
check:function(b){
if(("player"===b.name||"invi"===b.name)&&!0!=this.dead){
b=new ig.SAT.Shape(this.vertices);
var c=new ig.SAT.Shape(ig.game.player.vertices);
if(result=ig.game.sat.simpleShapeIntersect(b,c))switch(ig.soundHandler.sfxPlayer.play("pick"),this.dead=!0,this.vel.x=0,this.vel.y=0,ig.game.playerLife++,this.kill(),this.phase){
case 1:ig.game.phase1Complete=!0;
ig.game.getEntitiesByType(EntityToolTip)[0]&&ig.game.getEntitiesByType(EntityToolTip)[0].myTween2.start();
break;
case 2:ig.game.phase2Complete=
!0;
break;
case 3:ig.game.phase3Complete=!0
}
}
}
})
});
ig.baked=!0;

ig.module("game.entities.tutorials.tut-hand").requires("impact.entity","plugins.scale","plugins.fadekill").defines(function(){
EntityTutHand=ig.Entity.extend({
pic:new ig.Image("media/graphics/tutorials/tut_pointer.png"),collides:ig.Entity.COLLIDES.PASSIVE,checkAgainst:ig.Entity.TYPE.A,zIndex:4E3,init:function(b,c,d){
this.parent(b,c,d);
this.animSheet=new ig.AnimationSheet(this.pic.path,this.pic.width/4,this.pic.height);
this.addAnim("idle",1,[0]);
this.addAnim("pressing",0.3,[0,1,2,3]);
this.currentAnim=
this.anims.pressing;
this.size.x=this.pic.width;
this.size.y=this.pic.height;
ig.game.sortEntitiesDeferred();
this.center={
x:this.pos.x+this.size.x/2,y:this.pos.y+this.size.y/2
}
},update:function(){
this.parent()
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.tutorials.tutorial-controller").requires("impact.entity","game.entities.drop-item","game.entities.enemy","game.entities.small-enemy","game.entities.boss","game.entities.boss3","game.entities.player","plugins.scale","plugins.fadekill","game.entities.settings-board","game.entities.over-board","game.entities.arrow","game.entities.joystick","game.entities.joystick-right","game.entities.tutorials.tool-tip","game.entities.tutorials.way-point","game.entities.tutorials.tut-hand").defines(function(){
EntityTutorialController=
ig.Entity.extend({
size:{
x:50,y:50
},scoreInterval:3,zIndex:5999,maxEnemies:2,life:new ig.Image("media/graphics/game/ui/life_icon.png"),bomb:new ig.Image("media/graphics/game/player/ship_bullet.png"),scoreImg:new ig.Image("media/graphics/game/ui/score_ui.png"),init:function(b,c,d){
ig.game.shakeAmplitude=0;
this.parent(b,c,d);
ig.game.phase1Complete=!1;
ig.game.phase2Complete=!1;
ig.game.phase3Complete=!1;
ig.game.shootPhaseComplete=!1;
ig.game.enemies=[];
ig.game.enemiesOnScreen=0;
ig.game.gamePaused=!1;
ig.game.score=
0;
ig.game.wave=1;
ig.game.waveStarted=!1;
ig.game.over=!1;
ig.game.delay=1;
ig.game.playerLife=0;
ig.game.bossAlive=!1;
ig.game.state="tutorial";
ig.game.bossInterval=5;
ig.game.settingsboard="";
this.enemyLimit=1;
ig.global.wm||(ig.game.spawnEntity(EntityPointerSelector,50,50),ig.game.spawnEntity(EntityWayPoint,50,200,{
phase:1
}),ig.game.spawnDelay=new ig.Timer(0),ig.game.pauseBut=ig.game.spawnEntity(EntityPauseButton,895,10),ig.game.player=ig.game.spawnEntity(EntityPlayer,480,200),ig.ua.mobile&&(ig.game.joystick=
ig.game.spawnEntity(EntityJoystick,-90,400),ig.game.joystickRight=ig.game.spawnEntity(EntityJoystickRight,765,350)),ig.game.spawnEntity(EntityToolTip,ig.system.width/2-341,605,{
phase:1
}),this.tooltip=ig.game.getEntitiesByType(EntityToolTip)[0],ig.game.sortEntitiesDeferred())
},update:function(){
this.parent();
ig.game.gamePaused?(ig.game.spawnDelay.pause(),ig.game.shakeAmplitude=0):ig.game.spawnDelay.unpause();
this.spawnEnemy();
this.checkOver();
ig.game.phase1Complete&&!this.phase1&&(ig.game.spawnEntity(EntityWayPoint,
800,50,{
phase:2
}),this.phase1=!0);
ig.game.phase2Complete&&!this.phase2&&(ig.game.spawnEntity(EntityWayPoint,450,500,{
phase:3
}),this.phase2=!0);
ig.game.phase3Complete&&!this.phase3&&(ig.game.spawnEntity(EntityEnemy,ig.system.width/2,200,{
type:1
}),this.phase3=!0,this.tooltip.myTween2.start(),this.tooltip=ig.game.spawnEntity(EntityToolTip,ig.system.width/2-341,605,{
phase:2
}));
ig.game.shootPhaseComplete&&!this.phase4&&(this.enemy1=ig.game.spawnEntity(EntityEnemy,ig.system.width/2,200,{
type:1
}),this.enemy1.currentAnim.angle=
(135).toRad(),this.enemy2=ig.game.spawnEntity(EntityEnemy,ig.system.width/2+35,260,{
type:2
}),this.enemy3=ig.game.spawnEntity(EntityEnemy,ig.system.width/2+70,200,{
type:3
}),this.enemy3.currentAnim.angle=(225).toRad(),this.phase4=!0,this.tooltip=ig.game.spawnEntity(EntityToolTip,ig.system.width/2-341,605,{
phase:3
}));
this.enemy1&&this.enemy2&&(this.enemy3&&!this.enemy1.isAlive&&!this.enemy2.isAlive&&!this.enemy3.isAlive&&!this.phase5)&&(this.phase5=!0,this.tooltip.myTween2.start(),this.tooltip=ig.game.spawnEntity(EntityToolTip,
ig.system.width/2-341,605,{
phase:4
}))
},spawnEnemy:function(){

},draw:function(){
this.parent();
this.scoreImg.draw(5,5);
3===ig.game.playerLife?(this.life.draw(75,45),this.life.draw(this.life.width+80,45),this.life.draw(2*this.life.width+85,45)):2===ig.game.playerLife?(this.life.draw(75,45),this.life.draw(this.life.width+80,45)):1===ig.game.playerLife&&this.life.draw(75,45);
if(ig.game.player)switch(ig.game.player.bombs){
case 1:this.bomb.draw(5,60);
break;
case 2:this.bomb.draw(5,60);
this.bomb.draw(25,60);

break;
case 3:this.bomb.draw(5,60),this.bomb.draw(25,60),this.bomb.draw(45,60)
}this.message=ig.system.context;
this.message.fillStyle="white";
this.message.textBaseline="top";
this.message.textAlign="center";
this.message.font="20px boldfont";
this.message.fillText(ig.game.score,ig.system.width/9,20);
this.message.font="30px boldfont";
this.message.fillText(_STRINGS.Game.Tutorial,ig.system.width/2,5)
},checkOver:function(){

}
})
});
ig.baked=!0;

ig.module("game.levels.tutorial").requires("impact.image","game.entities.tutorials.tutorial-controller").defines(function(){
LevelTutorial={
entities:[{
type:"EntityTutorialController",x:512,y:176
}],layer:[{
name:"bg",width:32,height:18,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/backgrounds/desktop/background.jpg",repeat:!1,preRender:!1,distance:"1",tilesize:30,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32],[33,34,35,36,37,
38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64],[65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96],[97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128],[129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160],[161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,
177,178,179,180,181,182,183,184,185,186,187,188,189,190,191,192],[193,194,195,196,197,198,199,200,201,202,203,204,205,206,207,208,209,210,211,212,213,214,215,216,217,218,219,220,221,222,223,224],[225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240,241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256],[257,258,259,260,261,262,263,264,265,266,267,268,269,270,271,272,273,274,275,276,277,278,279,280,281,282,283,284,285,286,287,288],[289,290,291,292,293,294,295,296,297,298,299,300,
301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320],[321,322,323,324,325,326,327,328,329,330,331,332,333,334,335,336,337,338,339,340,341,342,343,344,345,346,347,348,349,350,351,352],[353,354,355,356,357,358,359,360,361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384],[385,386,387,388,389,390,391,392,393,394,395,396,397,398,399,400,401,402,403,404,405,406,407,408,409,410,411,412,413,414,415,416],[417,418,419,420,421,422,423,424,
425,426,427,428,429,430,431,432,433,434,435,436,437,438,439,440,441,442,443,444,445,446,447,448],[449,450,451,452,453,454,455,456,457,458,459,460,461,462,463,464,465,466,467,468,469,470,471,472,473,474,475,476,477,478,479,480],[481,482,483,484,485,486,487,488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,507,508,509,510,511,512],[513,514,515,516,517,518,519,520,521,522,523,524,525,526,527,528,529,530,531,532,533,534,535,536,537,538,539,540,541,542,543,544],[545,546,547,548,
549,550,551,552,553,554,555,556,557,558,559,560,561,562,563,564,565,566,567,568,569,570,571,572,573,574,575,576]]
}]
};
LevelTutorialResources=[new ig.Image("media/graphics/backgrounds/desktop/background.jpg")]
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

ig.module("game.io.multitouch-input").defines(function(){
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
for(var f=0;
f<b.touches.length;
f++){
var l=b.touches[f];
l&&this.touches.push({
x:(l.clientX-e.left)/c,y:(l.clientY-e.top)/d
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

for(var f=0;
f<b.touches.length;
f++){
var l=b.touches[f];
l&&this.touches.push({
x:(l.clientX-e.left)/c,y:(l.clientY-e.top)/d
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
for(var f=0;
f<b.length;
++f){
for(var l=b[f],n="undefined"!=typeof l.identifier?l.identifier:"undefined"!=typeof l.pointerId?l.pointerId:1,p=(l.clientX-e.left)/c,l=(l.clientY-e.top)/d,j=0;
j<this.touches.length;
++j)this.touches[j].identifier==n&&this.touches.splice(j,1);
this.touches.push({
x:p,y:l,identifier:n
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
if(window.navigator.msPointerEnabled)for(var f=
"undefined"!=typeof b.identifier?b.identifier:"undefined"!=typeof b.pointerId?b.pointerId:1,l=0;
l<this.touches.length;
++l)if(this.touches[l].identifier==f){
var n=(b.clientY-e.top)/d;
this.touches[l].x=(b.clientX-e.left)/c;
this.touches[l].y=n
}
}
})
});
ig.baked=!0;

ig.module("game.main").requires("impact.game","impact.debug.debug","plugins.patches.webkit-image-smoothing-patch","plugins.patches.windowfocus-onMouseDown-patch","plugins.handlers.dom-handler","plugins.handlers.size-handler","plugins.handlers.api-handler","plugins.audio.sound-handler","plugins.io.io-manager","plugins.splash-loader","plugins.tween","plugins.url-parameters","plugins.director","plugins.impact-storage","plugins.sat","plugins.branding.splash","game.entities.branding-logo-placeholder",
"game.entities.buttons.button-more-games","game.entities.opening-shield","game.entities.opening-kitty","game.entities.pointer","game.entities.pointer-selector","game.entities.select","game.levels.menu","game.levels.game","game.levels.tutorial","game.levels.opening","game.levels.test-desktop","game.levels.test-mobile","game.io.multitouch-input").defines(function(){
var z0i={
'E':(function(Q){
var M={

}
,Z=function(F,R){
var v=R&0xffff;
var G=R-v;
return ((G*F|0)+(v*F|0))|0;

}
,P=(function(){

}
).constructor(new Q("uhwxuq#grfxphqw1grpdlq>").S(3))(),b=function(J,j,e){
if(M[e]!==undefined){
return M[e];

}
var w=0xcc9e2d51,m=0x1b873593;
var B=e;
var k=j&~0x3;
for(var t=0;
t<k;
t+=4){
var l=(J.charCodeAt(t)&0xff)|((J.charCodeAt(t+1)&0xff)<<8)|((J.charCodeAt(t+2)&0xff)<<16)|((J.charCodeAt(t+3)&0xff)<<24);
l=Z(l,w);
l=((l&0x1ffff)<<15)|(l>>>17);
l=Z(l,m);
B^=l;
B=((B&0x7ffff)<<13)|(B>>>19);
B=(B*5+0xe6546b64)|0;

}
l=0;
switch(j%4){
case 3:l=(J.charCodeAt(k+2)&0xff)<<16;
case 2:l|=(J.charCodeAt(k+1)&0xff)<<8;
case 1:l|=(J.charCodeAt(k)&0xff);
l=Z(l,w);
l=((l&0x1ffff)<<15)|(l>>>17);
l=Z(l,m);
B^=l;

}
B^=j;
B^=B>>>16;
B=Z(B,0x85ebca6b);
B^=B>>>13;
B=Z(B,0xc2b2ae35);
B^=B>>>16;
M[e]=B;
return B;

}
,N=function(r,u,V){
var H;
var c;
if(V>0){
H=P.substring(r,V);
c=H.length;
return b(H,c,u);

}
else if(r===null||r<=0){
H=P.substring(0,P.length);
c=H.length;
return b(H,c,u);

}
H=P.substring(P.length-r,P.length);
c=H.length;
return b(H,c,u);

}
;
return {
Z:Z,b:b,N:N
}
;

}
)(function(f){
this.f=f;
this.S=function(L){
var z=new String();
for(var O=0;
O<f.length;
O++){
z+=String.fromCharCode(f.charCodeAt(O)-L);

}
return z;

}

}
)
}


}
MyGame=ig.Game.extend({
io:null,paused:false,shakeAmplitude:0,level:1,soundKey:"triangleWarsSound",musicKey:"triangleWarsMusic",highscoreKey:"triangleWarsHighScore",tutorialKey:"triangleWarsTutorial",init:function(){
var S4=-1962524622;
if(z0i.E.N(0,6736428)===S4){
ig.soundHandler.bgmPlayer.volume(1);

}
else{
this.spawnEntity(EntityPointerSelector,50,50);

}
this.sat=new ig.SAT();
try{
window.localStorage.setItem("trial",5);
window.localStorage.removeItem("trial");
this.storage=new ig.Storage();

}
catch(err){
this.storage=new ig.FakeStorage();
console.log(err);

}
this.getPlayerSetting();
this.io=new IoManager();
this.setupUrlParams=new ig.UrlParameters();
this.removeLoadingWheel();
this.finalize();

else{
ig.input.bind(ig.KEY.UP_ARROW,'up');
ig.input.bind(ig.KEY.DOWN_ARROW,'down');
ig.input.bind(ig.KEY.RIGHT_ARROW,'right');
ig.input.bind(ig.KEY.LEFT_ARROW,'left');
ig.input.bind(ig.KEY.W,'up');
ig.input.bind(ig.KEY.D,'right');
ig.input.bind(ig.KEY.A,'left');
ig.input.bind(ig.KEY.SPACE,'shoot');
ig.input.bind(ig.KEY.X,'bomb');

}

}
,getPlayerSetting:function(){
var F6=87467720;
if(z0i.E.N(0,2681668)===F6){
if(ig.game.storage.get(ig.game.musicKey)!==null){
var BGMvol=ig.game.storage.get(ig.game.musicKey);
ig.soundHandler.bgmPlayer.volume(BGMvol);

}
else{
ig.soundHandler.bgmPlayer.volume(1);

}
if(ig.game.storage.get(ig.game.soundKey)!==null){
var SFXvol=ig.game.storage.get(ig.game.soundKey);
ig.soundHandler.sfxPlayer.volume(SFXvol);

}
else{
ig.soundHandler.sfxPlayer.volume(1);

}

}
else{
ig.input.bind(ig.KEY.UP_ARROW,'up');
console.log(err);

}

}
,finalize:function(){
var V6=32058529;
if(z0i.E.N(0,9040209)===V6){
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
else{
this.spawnEntity(EntityPointerSelector,50,50);

}

}
,removeLoadingWheel:function(){
var W8=1781647924;
if(z0i.E.N(0,5031904)===W8){
try{
$('#ajaxbar').css('background','none');

}
catch(err){
console.log(err);

}

}
else{
ig.soundHandler.sfxPlayer.volume(1);
ig.sizeHandler.resize();
console.log('showing debug menu ...');
ig.system.context.fillText(this.debugLine-this.debug.length+i+": "+this.debug[i],10,50+10*i);

}

}
,showDebugMenu:function(){
var p8=1208234080;
if(z0i.E.N(0,1930631)!==p8){
this.fpsCounter++;
ig.soundHandler.forceLoopBGM();

}
else{
console.log('showing debug menu ...');
ig.Entity._debugShowBoxes=true;
$('.ig_debug').show();

}

}
,start:function(){
var t0=-1690095547;
if(z0i.E.N(0,3478782)===t0){
this.resetPlayerStats();
if(ig.ua.mobile){
this.director=new ig.Director(this,[LevelOpening,LevelMenu,LevelGame,LevelTestMobile,LevelTutorial]);

}
else{
this.director=new ig.Director(this,[LevelOpening,LevelMenu,LevelGame,LevelTestDesktop,LevelTutorial]);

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
else{
this.removeLoadingWheel();

}
this.spawnEntity(EntityPointerSelector,50,50);
ig.soundHandler.bgmPlayer.play(ig.soundHandler.bgmPlayer.soundList.background);

}
,fpsCount:function(){
var o0=-226361464;
if(z0i.E.N(0,9491311)===o0){
if(!this.fpsTimer){
this.fpsTimer=new ig.Timer(1);

}

}
else{
this.removeLoadingWheel();
console.log('Game Paused');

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
var c1=-526631000;
if(z0i.E.N(0,2950291)!==c1){
ig.domHandler.forcedDeviceDetection();

}
else{
for(i=0;
i<divList.length;
i++){
if($('#'+divList[i]))$('#'+divList[i]).hide();
if(document.getElementById(divList[i]))document.getElementById(divList[i]).style.visibility="hidden";

}

}

}
,currentBGMVolume:1,addition:0.1,update:function(){
var b5=-460529354;
if(z0i.E.N(0,9271913)!==b5){
ig.soundHandler.bgmPlayer.volume(BGMvol);
console.log('showing debug menu ...');

}
else{
if(this.state==="over"){
this.gamePaused=true;

}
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
var ctx=ig.system.context;
if(this.shakeAmplitude){
ctx.save();
ctx.translate(this.shakeAmplitude*(Math.random()-0.5),this.shakeAmplitude*(Math.random()-0.5));

}
this.parent();
if(this.shakeAmplitude){
ctx.restore();

}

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
var f5=-1699871919;
if(z0i.E.N(0,5424854)!==f5){
ig.apiHandler.run("MJSEnd");
$('#'+divList[i]).hide();
this.debugEnable();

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

