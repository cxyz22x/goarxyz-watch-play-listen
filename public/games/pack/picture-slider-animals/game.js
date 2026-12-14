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
},Button:{
Menu:"Menu",Play:"PLAY",Retry:"Retry",Select:"Select New",Easy:"Easy",Normal:"Normal",Hard:"Hard"
},Window:{
Settings:"SETTINGS",
Pause:"PAUSE",Difficulty:"DIFFICULTY"
},Select:{
Choose:"CHOOSE AN IMAGE",Time:"BEST TIME",Moves:"BEST MOVES",Completed:"SOLVED",Notif:"Choose an image first or use Random Button"
},Play:{
Time:"Time Elapsed",Moves:"Moves"
},Result:{
Best:"BEST",Completed:"Solved"
},Game:{
Images:27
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
},Game:{
Images:27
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
function d(b,g,v){
if(v===c&&1===b.nodeType)if(v="data-"+g.replace(tc,"-$1").toLowerCase(),v=b.getAttribute(v),"string"==typeof v){
try{
v="true"===v?!0:"false"===v?!1:"null"===v?null:+v+""===v?+v:uc.test(v)?f.parseJSON(v):v
}catch(y){

}f.data(b,g,v)
}else v=c;
return v
}function e(b){
for(var g in b)if(!("data"===g&&f.isEmptyObject(b[g]))&&"toJSON"!==g)return!1;
return!0
}function j(){
return!1
}function l(){
return!0
}function x(b){
return!b||!b.parentNode||11===b.parentNode.nodeType
}function r(b,
g){
do b=b[g];
while(b&&1!==b.nodeType);
return b
}function u(b,g,c){
g=g||0;
if(f.isFunction(g))return f.grep(b,function(b,t){
return!!g.call(b,t,b)===c
});
if(g.nodeType)return f.grep(b,function(b){
return b===g===c
});
if("string"==typeof g){
var y=f.grep(b,function(b){
return 1===b.nodeType
});
if(vc.test(g))return f.filter(g,y,!c);
g=f.filter(g,y)
}return f.grep(b,function(b){
return 0<=f.inArray(b,g)===c
})
}function B(b){
var g=yb.split("|");
b=b.createDocumentFragment();
if(b.createElement)for(;
g.length;
)b.createElement(g.pop());

return b
}function s(b,g){
if(1===g.nodeType&&f.hasData(b)){
var c,y,d;
y=f._data(b);
var p=f._data(g,y),n=y.events;
if(n)for(c in delete p.handle,p.events={

},n){
y=0;
for(d=n[c].length;
y<d;
y++)f.event.add(g,c,n[c][y])
}p.data&&(p.data=f.extend({

},p.data))
}
}function z(b,g){
var c;
1===g.nodeType&&(g.clearAttributes&&g.clearAttributes(),g.mergeAttributes&&g.mergeAttributes(b),c=g.nodeName.toLowerCase(),"object"===c?(g.parentNode&&(g.outerHTML=b.outerHTML),f.support.html5Clone&&b.innerHTML&&!f.trim(g.innerHTML)&&
(g.innerHTML=b.innerHTML)):"input"===c&&zb.test(b.type)?(g.defaultChecked=g.checked=b.checked,g.value!==b.value&&(g.value=b.value)):"option"===c?g.selected=b.defaultSelected:"input"===c||"textarea"===c?g.defaultValue=b.defaultValue:"script"===c&&g.text!==b.text&&(g.text=b.text),g.removeAttribute(f.expando))
}function E(b){
return"undefined"!=typeof b.getElementsByTagName?b.getElementsByTagName("*"):"undefined"!=typeof b.querySelectorAll?b.querySelectorAll("*"):[]
}function F(b){
zb.test(b.type)&&(b.defaultChecked=
b.checked)
}function m(b,g){
if(g in b)return g;
for(var c=g.charAt(0).toUpperCase()+g.slice(1),f=g,d=Ab.length;
d--;
)if(g=Ab[d]+c,g in b)return g;
return f
}function q(b,g){
return b=g||b,"none"===f.css(b,"display")||!f.contains(b.ownerDocument,b)
}function C(b,g){
for(var c,y,d=[],p=0,n=b.length;
p<n;
p++)c=b[p],c.style&&(d[p]=f._data(c,"olddisplay"),g?(!d[p]&&"none"===c.style.display&&(c.style.display=""),""===c.style.display&&q(c)&&(d[p]=f._data(c,"olddisplay",xa(c.nodeName)))):(y=P(c,"display"),!d[p]&&
"none"!==y&&f._data(c,"olddisplay",y)));
for(p=0;
p<n;
p++)if(c=b[p],c.style&&(!g||"none"===c.style.display||""===c.style.display))c.style.display=g?d[p]||"":"none";
return b
}function M(b,g,c){
return(b=wc.exec(g))?Math.max(0,b[1]-(c||0))+(b[2]||"px"):g
}function Q(b,g,c,y){
g=c===(y?"border":"content")?4:"width"===g?1:0;
for(var d=0;
4>g;
g+=2)"margin"===c&&(d+=f.css(b,c+ea[g],!0)),y?("content"===c&&(d-=parseFloat(P(b,"padding"+ea[g]))||0),"margin"!==c&&(d-=parseFloat(P(b,"border"+ea[g]+"Width"))||0)):(d+=
parseFloat(P(b,"padding"+ea[g]))||0,"padding"!==c&&(d+=parseFloat(P(b,"border"+ea[g]+"Width"))||0));
return d
}function L(b,g,c){
var y="width"===g?b.offsetWidth:b.offsetHeight,d=!0,p=f.support.boxSizing&&"border-box"===f.css(b,"boxSizing");
if(0>=y||null==y){
y=P(b,g);
if(0>y||null==y)y=b.style[g];
if(ya.test(y))return y;
d=p&&(f.support.boxSizingReliable||y===b.style[g]);
y=parseFloat(y)||0
}return y+Q(b,g,c||(p?"border":"content"),d)+"px"
}function xa(b){
if(Ya[b])return Ya[b];
var g=f("<"+b+">").appendTo(D.body),
c=g.css("display");
g.remove();
if("none"===c||""===c){
la=D.body.appendChild(la||f.extend(D.createElement("iframe"),{
frameBorder:0,width:0,height:0
}));
if(!ma||!la.createElement)ma=(la.contentWindow||la.contentDocument).document,ma.write("<!doctype html><html><body>"),ma.close();
g=ma.body.appendChild(ma.createElement(b));
c=P(g,"display");
D.body.removeChild(la)
}return Ya[b]=c,c
}function za(b,g,c,y){
var d;
if(f.isArray(g))f.each(g,function(g,f){
c||xc.test(b)?y(b,f):za(b+"["+("object"==typeof f?g:"")+"]",
f,c,y)
});
else if(!c&&"object"===f.type(g))for(d in g)za(b+"["+d+"]",g[d],c,y);
else y(b,g)
}function J(b){
return function(g,c){
"string"!=typeof g&&(c=g,g="*");
var y,d,p=g.toLowerCase().split(fa),n=0,e=p.length;
if(f.isFunction(c))for(;
n<e;
n++)y=p[n],(d=/^\+/.test(y))&&(y=y.substr(1)||"*"),y=b[y]=b[y]||[],y[d?"unshift":"push"](c)
}
}function U(b,g,v,f,d,p){
d=d||g.dataTypes[0];
p=p||{

};
p[d]=!0;
var n;
d=b[d];
for(var e=0,m=d?d.length:0,j=b===$a;
e<m&&(j||!n);
e++)n=d[e](g,v,f),"string"==typeof n&&(!j||p[n]?n=
c:(g.dataTypes.unshift(n),n=U(b,g,v,f,n,p)));
return(j||!n)&&!p["*"]&&(n=U(b,g,v,f,"*",p)),n
}function Bb(b,g){
var v,y,d=f.ajaxSettings.flatOptions||{

};
for(v in g)g[v]!==c&&((d[v]?b:y||(y={

}))[v]=g[v]);
y&&f.extend(!0,b,y)
}function Aa(){
try{
return new b.XMLHttpRequest
}catch(t){

}
}function ra(){
return setTimeout(function(){
Ba=c
},0),Ba=f.now()
}function Cb(b,g,c){
var y,d=0,p=Ca.length,n=f.Deferred().always(function(){
delete e.elem
}),e=function(){
for(var g=Ba||ra(),g=Math.max(0,m.startTime+m.duration-g),
c=1-(g/m.duration||0),v=0,f=m.tweens.length;
v<f;
v++)m.tweens[v].run(c);
return n.notifyWith(b,[m,c,g]),1>c&&f?g:(n.resolveWith(b,[m]),!1)
},m=n.promise({
elem:b,props:f.extend({

},g),opts:f.extend(!0,{
specialEasing:{

}
},c),originalProperties:g,originalOptions:c,startTime:Ba||ra(),duration:c.duration,tweens:[],createTween:function(g,c){
var v=f.Tween(b,m.opts,g,c,m.opts.specialEasing[g]||m.opts.easing);
return m.tweens.push(v),v
},stop:function(g){
for(var c=0,v=g?m.tweens.length:0;
c<v;
c++)m.tweens[c].run(1);

return g?n.resolveWith(b,[m,g]):n.rejectWith(b,[m,g]),this
}
});
g=m.props;
c=m.opts.specialEasing;
var j,q,Y,r;
for(y in g)if(j=f.camelCase(y),q=c[j],Y=g[y],f.isArray(Y)&&(q=Y[1],Y=g[y]=Y[0]),y!==j&&(g[j]=Y,delete g[y]),(r=f.cssHooks[j])&&"expand"in r)for(y in Y=r.expand(Y),delete g[j],Y)y in g||(g[y]=Y[y],c[y]=q);
else c[j]=q;
for(;
d<p;
d++)if(y=Ca[d].call(m,b,g,m.opts))return y;
var l=m;
f.each(g,function(b,t){
for(var g=(sa[b]||[]).concat(sa["*"]),c=0,v=g.length;
c<v&&!g[c].call(l,b,t);
c++);

});
return f.isFunction(m.opts.start)&&
m.opts.start.call(b,m),f.fx.timer(f.extend(e,{
anim:m,queue:m.opts.queue,elem:b
})),m.progress(m.opts.progress).done(m.opts.done,m.opts.complete).fail(m.opts.fail).always(m.opts.always)
}function R(b,g,c,f,d){
return new R.prototype.init(b,g,c,f,d)
}function Da(b,g){
var c,f={
height:b
},d=0;
for(g=g?1:0;
4>d;
d+=2-g)c=ea[d],f["margin"+c]=f["padding"+c]=b;
return g&&(f.opacity=f.width=b),f
}function Db(b){
return f.isWindow(b)?b:9===b.nodeType?b.defaultView||b.parentWindow:!1
}var Eb,Ea,D=b.document,zc=b.location,
Ac=b.navigator,Bc=b.jQuery,Cc=b.$,Fb=Array.prototype.push,aa=Array.prototype.slice,Gb=Array.prototype.indexOf,Dc=Object.prototype.toString,bb=Object.prototype.hasOwnProperty,cb=String.prototype.trim,f=function(b,g){
return new f.fn.init(b,g,Eb)
},Fa=/[\-+]?(?:\d*\.|)\d+(?:[eE][\-+]?\d+|)/.source,Ec=/\S/,fa=/\s+/,Fc=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,Gc=/^(?:[^#<]*(<[\w\W]+>)[^>]*$|#([\w\-]*)$)/,Hb=/^<(\w+)\s*\/?>(?:<\/\1>|)$/,Hc=/^[\],:{

}\s]*$/,Ic=/(?:^|:|,)(?:\s*\[)+/g,Jc=/\\(?:["\\\/bfnrt]|u[\da-fA-F]{
4
})/g,
Kc=/"[^"\\\r\n]*"|true|false|null|-?(?:\d\d*\.|)\d+(?:[eE][\-+]?\d+|)/g,Lc=/^-ms-/,Mc=/-([\da-z])/gi,Nc=function(b,g){
return(g+"").toUpperCase()
},Ga=function(){
D.addEventListener?(D.removeEventListener("DOMContentLoaded",Ga,!1),f.ready()):"complete"===D.readyState&&(D.detachEvent("onreadystatechange",Ga),f.ready())
},Ib={

};
f.fn=f.prototype={
constructor:f,init:function(b,g,v){
var d,A;
if(!b)return this;
if(b.nodeType)return this.context=this[0]=b,this.length=1,this;
if("string"==typeof b){
"<"===b.charAt(0)&&
">"===b.charAt(b.length-1)&&3<=b.length?d=[null,b,null]:d=Gc.exec(b);
if(d&&(d[1]||!g)){
if(d[1])return g=g instanceof f?g[0]:g,A=g&&g.nodeType?g.ownerDocument||g:D,b=f.parseHTML(d[1],A,!0),Hb.test(d[1])&&f.isPlainObject(g)&&this.attr.call(b,g,!0),f.merge(this,b);
if((g=D.getElementById(d[2]))&&g.parentNode){
if(g.id!==d[2])return v.find(b);
this.length=1;
this[0]=g
}return this.context=D,this.selector=b,this
}return!g||g.jquery?(g||v).find(b):this.constructor(g).find(b)
}return f.isFunction(b)?v.ready(b):
(b.selector!==c&&(this.selector=b.selector,this.context=b.context),f.makeArray(b,this))
},selector:"",jquery:"1.8.2",length:0,size:function(){
return this.length
},toArray:function(){
return aa.call(this)
},get:function(b){
return null==b?this.toArray():0>b?this[this.length+b]:this[b]
},pushStack:function(b,g,c){
b=f.merge(this.constructor(),b);
return b.prevObject=this,b.context=this.context,"find"===g?b.selector=this.selector+(this.selector?" ":"")+c:g&&(b.selector=this.selector+"."+g+"("+c+")"),b
},each:function(b,
g){
return f.each(this,b,g)
},ready:function(b){
return f.ready.promise().done(b),this
},eq:function(b){
return b=+b,-1===b?this.slice(b):this.slice(b,b+1)
},first:function(){
return this.eq(0)
},last:function(){
return this.eq(-1)
},slice:function(){
return this.pushStack(aa.apply(this,arguments),"slice",aa.call(arguments).join(","))
},map:function(b){
return this.pushStack(f.map(this,function(g,c){
return b.call(g,c,g)
}))
},end:function(){
return this.prevObject||this.constructor(null)
},push:Fb,sort:[].sort,splice:[].splice
};

f.fn.init.prototype=f.fn;
f.extend=f.fn.extend=function(){
var b,g,v,d,A,p,n=arguments[0]||{

},e=1,m=arguments.length,j=!1;
"boolean"==typeof n&&(j=n,n=arguments[1]||{

},e=2);
"object"!=typeof n&&!f.isFunction(n)&&(n={

});
for(m===e&&(n=this,--e);
e<m;
e++)if(null!=(b=arguments[e]))for(g in b)v=n[g],d=b[g],n!==d&&(j&&d&&(f.isPlainObject(d)||(A=f.isArray(d)))?(A?(A=!1,p=v&&f.isArray(v)?v:[]):p=v&&f.isPlainObject(v)?v:{

},n[g]=f.extend(j,p,d)):d!==c&&(n[g]=d));
return n
};
f.extend({
noConflict:function(t){
return b.$===
f&&(b.$=Cc),t&&b.jQuery===f&&(b.jQuery=Bc),f
},isReady:!1,readyWait:1,holdReady:function(b){
b?f.readyWait++:f.ready(!0)
},ready:function(b){
if(!(!0===b?--f.readyWait:f.isReady)){
if(!D.body)return setTimeout(f.ready,1);
f.isReady=!0;
!0!==b&&0<--f.readyWait||(Ea.resolveWith(D,[f]),f.fn.trigger&&f(D).trigger("ready").off("ready"))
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
return null==b?String(b):Ib[Dc.call(b)]||"object"
},isPlainObject:function(b){
if(!b||"object"!==f.type(b)||b.nodeType||f.isWindow(b))return!1;
try{
if(b.constructor&&!bb.call(b,"constructor")&&!bb.call(b.constructor.prototype,"isPrototypeOf"))return!1
}catch(g){
return!1
}for(var v in b);
return v===c||bb.call(b,v)
},isEmptyObject:function(b){
for(var g in b)return!1;
return!0
},error:function(b){
throw Error(b);

},parseHTML:function(b,g,c){
var d;
return!b||"string"!=typeof b?null:
("boolean"==typeof g&&(c=g,g=0),g=g||D,(d=Hb.exec(b))?[g.createElement(d[1])]:(d=f.buildFragment([b],g,c?null:[]),f.merge([],(d.cacheable?f.clone(d.fragment):d.fragment).childNodes)))
},parseJSON:function(t){
if(!t||"string"!=typeof t)return null;
t=f.trim(t);
if(b.JSON&&b.JSON.parse)return b.JSON.parse(t);
if(Hc.test(t.replace(Jc,"@").replace(Kc,"]").replace(Ic,"")))return(new Function("return "+t))();
f.error("Invalid JSON: "+t)
},parseXML:function(t){
var g,v;
if(!t||"string"!=typeof t)return null;
try{
b.DOMParser?
(v=new DOMParser,g=v.parseFromString(t,"text/xml")):(g=new ActiveXObject("Microsoft.XMLDOM"),g.async="false",g.loadXML(t))
}catch(d){
g=c
}return(!g||!g.documentElement||g.getElementsByTagName("parsererror").length)&&f.error("Invalid XML: "+t),g
},noop:function(){

},globalEval:function(t){
t&&Ec.test(t)&&(b.execScript||function(t){
b.eval.call(b,t)
})(t)
},camelCase:function(b){
return b.replace(Lc,"ms-").replace(Mc,Nc)
},nodeName:function(b,g){
return b.nodeName&&b.nodeName.toLowerCase()===g.toLowerCase()
},
each:function(b,g,v){
var d,A=0,p=b.length,n=p===c||f.isFunction(b);
if(v)if(n)for(d in b){
if(!1===g.apply(b[d],v))break
}else for(;
A<p&&!1!==g.apply(b[A++],v);
);
else if(n)for(d in b){
if(!1===g.call(b[d],d,b[d]))break
}else for(;
A<p&&!1!==g.call(b[A],A,b[A++]);
);
return b
},trim:cb&&!cb.call("\ufeff\u00a0")?function(b){
return null==b?"":cb.call(b)
}:function(b){
return null==b?"":(b+"").replace(Fc,"")
},makeArray:function(b,g){
var c,d=g||[];
return null!=b&&(c=f.type(b),null==b.length||"string"===c||"function"===
c||"regexp"===c||f.isWindow(b)?Fb.call(d,b):f.merge(d,b)),d
},inArray:function(b,g,c){
var f;
if(g){
if(Gb)return Gb.call(g,b,c);
f=g.length;
for(c=c?0>c?Math.max(0,f+c):c:0;
c<f;
c++)if(c in g&&g[c]===b)return c
}return-1
},merge:function(b,g){
var v=g.length,f=b.length,d=0;
if("number"==typeof v)for(;
d<v;
d++)b[f++]=g[d];
else for(;
g[d]!==c;
)b[f++]=g[d++];
return b.length=f,b
},grep:function(b,g,c){
var f,d=[],p=0,n=b.length;
for(c=!!c;
p<n;
p++)f=!!g(b[p],p),c!==f&&d.push(b[p]);
return d
},map:function(b,g,v){
var d,
A,p=[],n=0,e=b.length;
if(b instanceof f||e!==c&&"number"==typeof e&&(0<e&&b[0]&&b[e-1]||0===e||f.isArray(b)))for(;
n<e;
n++)d=g(b[n],n,v),null!=d&&(p[p.length]=d);
else for(A in b)d=g(b[A],A,v),null!=d&&(p[p.length]=d);
return p.concat.apply([],p)
},guid:1,proxy:function(b,g){
var v,d,A;
return"string"==typeof g&&(v=b[g],g=b,b=v),f.isFunction(b)?(d=aa.call(arguments,2),A=function(){
return b.apply(g,d.concat(aa.call(arguments)))
},A.guid=b.guid=b.guid||f.guid++,A):c
},access:function(b,g,v,d,A,p,n){
var e,m=
null==v,j=0,q=b.length;
if(v&&"object"==typeof v){
for(j in v)f.access(b,g,j,v[j],1,p,d);
A=1
}else if(d!==c){
e=n===c&&f.isFunction(d);
m&&(e?(e=g,g=function(b,t,g){
return e.call(f(b),g)
}):(g.call(b,d),g=null));
if(g)for(;
j<q;
j++)g(b[j],v,e?d.call(b[j],j,g(b[j],v)):d,n);
A=1
}return A?b:m?g.call(b):q?g(b[0],v):p
},now:function(){
return(new Date).getTime()
}
});
f.ready.promise=function(t){
if(!Ea)if(Ea=f.Deferred(),"complete"===D.readyState)setTimeout(f.ready,1);
else if(D.addEventListener)D.addEventListener("DOMContentLoaded",
Ga,!1),b.addEventListener("load",f.ready,!1);
else{
D.attachEvent("onreadystatechange",Ga);
b.attachEvent("onload",f.ready);
var g=!1;
try{
g=null==b.frameElement&&D.documentElement
}catch(c){

}g&&g.doScroll&&function A(){
if(!f.isReady){
try{
g.doScroll("left")
}catch(b){
return setTimeout(A,50)
}f.ready()
}
}()
}return Ea.promise(t)
};
f.each("Boolean Number String Function Array Date RegExp Object".split(" "),function(b,g){
Ib["[object "+g+"]"]=g.toLowerCase()
});
Eb=f(D);
var Jb={

};
f.Callbacks=function(b){
var g;
if("string"==
typeof b){
if(!(g=Jb[b])){
g=b;
var v=Jb[g]={

};
g=(f.each(g.split(fa),function(b,t){
v[t]=!0
}),v)
}
}else g=f.extend({

},b);
b=g;
var d,A,p,n,e,m,j=[],q=!b.once&&[],r=function(g){
d=b.memory&&g;
A=!0;
m=n||0;
n=0;
e=j.length;
for(p=!0;
j&&m<e;
m++)if(!1===j[m].apply(g[0],g[1])&&b.stopOnFalse){
d=!1;
break
}p=!1;
j&&(q?q.length&&r(q.shift()):d?j=[]:l.disable())
},l={
add:function(){
if(j){
var g=j.length;
(function yc(g){
f.each(g,function(g,c){
var v=f.type(c);
"function"===v&&(!b.unique||!l.has(c))?j.push(c):c&&c.length&&"string"!==
v&&yc(c)
})
})(arguments);
p?e=j.length:d&&(n=g,r(d))
}return this
},remove:function(){
return j&&f.each(arguments,function(b,t){
for(var g;
-1<(g=f.inArray(t,j,g));
)j.splice(g,1),p&&(g<=e&&e--,g<=m&&m--)
}),this
},has:function(b){
return-1<f.inArray(b,j)
},empty:function(){
return j=[],this
},disable:function(){
return j=q=d=c,this
},disabled:function(){
return!j
},lock:function(){
return q=c,d||l.disable(),this
},locked:function(){
return!q
},fireWith:function(b,t){
return t=t||[],t=[b,t.slice?t.slice():t],j&&(!A||q)&&
(p?q.push(t):r(t)),this
},fire:function(){
return l.fireWith(this,arguments),this
},fired:function(){
return!!A
}
};
return l
};
f.extend({
Deferred:function(b){
var g=[["resolve","done",f.Callbacks("once memory"),"resolved"],["reject","fail",f.Callbacks("once memory"),"rejected"],["notify","progress",f.Callbacks("memory")]],c="pending",d={
state:function(){
return c
},always:function(){
return A.done(arguments).fail(arguments),this
},then:function(){
var b=arguments;
return f.Deferred(function(t){
f.each(g,function(g,
c){
var v=c[0],d=b[g];
A[c[1]](f.isFunction(d)?function(){
var b=d.apply(this,arguments);
b&&f.isFunction(b.promise)?b.promise().done(t.resolve).fail(t.reject).progress(t.notify):t[v+"With"](this===A?t:this,[b])
}:t[v])
});
b=null
}).promise()
},promise:function(b){
return null!=b?f.extend(b,d):d
}
},A={

};
return d.pipe=d.then,f.each(g,function(b,t){
var f=t[2],e=t[3];
d[t[1]]=f.add;
e&&f.add(function(){
c=e
},g[b^1][2].disable,g[2][2].lock);
A[t[0]]=f.fire;
A[t[0]+"With"]=f.fireWith
}),d.promise(A),b&&b.call(A,A),A
},
when:function(b){
var g=0,c=aa.call(arguments),d=c.length,A=1!==d||b&&f.isFunction(b.promise)?d:0,p=1===A?b:f.Deferred(),n=function(b,t,g){
return function(c){
t[b]=this;
g[b]=1<arguments.length?aa.call(arguments):c;
g===e?p.notifyWith(t,g):--A||p.resolveWith(t,g)
}
},e,m,j;
if(1<d){
e=Array(d);
m=Array(d);
for(j=Array(d);
g<d;
g++)c[g]&&f.isFunction(c[g].promise)?c[g].promise().done(n(g,j,c)).fail(p.reject).progress(n(g,m,e)):--A
}return A||p.resolveWith(j,c),p.promise()
}
});
var Oc=f,db,O,Ha,ga,Ia,Ja,S,ha,Ka,eb,
ta,Kb,K=D.createElement("div");
K.setAttribute("className","t");
K.innerHTML="  <link/><table></table><a href='/a'>a</a><input type='checkbox'/>";
Ha=K.getElementsByTagName("*");
ga=K.getElementsByTagName("a")[0];
ga.style.cssText="top:1px;
float:left;
opacity:.5";
if(!Ha||!Ha.length)db={

};
else{
Ia=D.createElement("select");
Ja=Ia.appendChild(D.createElement("option"));
S=K.getElementsByTagName("input")[0];
O={
leadingWhitespace:3===K.firstChild.nodeType,tbody:!K.getElementsByTagName("tbody").length,htmlSerialize:!!K.getElementsByTagName("link").length,
style:/top/.test(ga.getAttribute("style")),hrefNormalized:"/a"===ga.getAttribute("href"),opacity:/^0.5/.test(ga.style.opacity),cssFloat:!!ga.style.cssFloat,checkOn:"on"===S.value,optSelected:Ja.selected,getSetAttribute:"t"!==K.className,enctype:!!D.createElement("form").enctype,html5Clone:"<:nav></:nav>"!==D.createElement("nav").cloneNode(!0).outerHTML,boxModel:"CSS1Compat"===D.compatMode,submitBubbles:!0,changeBubbles:!0,focusinBubbles:!1,deleteExpando:!0,noCloneEvent:!0,inlineBlockNeedsLayout:!1,
shrinkWrapBlocks:!1,reliableMarginRight:!0,boxSizingReliable:!0,pixelPosition:!1
};
S.checked=!0;
O.noCloneChecked=S.cloneNode(!0).checked;
Ia.disabled=!0;
O.optDisabled=!Ja.disabled;
try{
delete K.test
}catch(Qd){
O.deleteExpando=!1
}!K.addEventListener&&K.attachEvent&&K.fireEvent&&(K.attachEvent("onclick",Kb=function(){
O.noCloneEvent=!1
}),K.cloneNode(!0).fireEvent("onclick"),K.detachEvent("onclick",Kb));
S=D.createElement("input");
S.value="t";
S.setAttribute("type","radio");
O.radioValue="t"===S.value;
S.setAttribute("checked",
"checked");
S.setAttribute("name","t");
K.appendChild(S);
ha=D.createDocumentFragment();
ha.appendChild(K.lastChild);
O.checkClone=ha.cloneNode(!0).cloneNode(!0).lastChild.checked;
O.appendChecked=S.checked;
ha.removeChild(S);
ha.appendChild(K);
if(K.attachEvent)for(eb in{
submit:!0,change:!0,focusin:!0
})Ka="on"+eb,(ta=Ka in K)||(K.setAttribute(Ka,"return;
"),ta="function"==typeof K[Ka]),O[eb+"Bubbles"]=ta;
db=(f(function(){
var t,g,c,f,d=D.getElementsByTagName("body")[0];
d&&(t=D.createElement("div"),t.style.cssText=
"visibility:hidden;
border:0;
width:0;
height:0;
position:static;
top:0;
margin-top:1px",d.insertBefore(t,d.firstChild),g=D.createElement("div"),t.appendChild(g),g.innerHTML="<table><tr><td></td><td>t</td></tr></table>",c=g.getElementsByTagName("td"),c[0].style.cssText="padding:0;
margin:0;
border:0;
display:none",ta=0===c[0].offsetHeight,c[0].style.display="",c[1].style.display="none",O.reliableHiddenOffsets=ta&&0===c[0].offsetHeight,g.innerHTML="",g.style.cssText="box-sizing:border-box;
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
O.boxSizing=4===g.offsetWidth,O.doesNotIncludeMarginInBodyOffset=1!==d.offsetTop,b.getComputedStyle&&(O.pixelPosition="1%"!==(b.getComputedStyle(g,null)||{

}).top,O.boxSizingReliable="4px"===(b.getComputedStyle(g,null)||{
width:"4px"
}).width,f=D.createElement("div"),f.style.cssText=g.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
",f.style.marginRight=f.style.width="0",g.style.width="1px",g.appendChild(f),O.reliableMarginRight=!parseFloat((b.getComputedStyle(f,null)||{

}).marginRight)),
"undefined"!=typeof g.style.zoom&&(g.innerHTML="",g.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
width:1px;
padding:1px;
display:inline;
zoom:1",O.inlineBlockNeedsLayout=3===g.offsetWidth,g.style.display="block",g.style.overflow="visible",g.innerHTML="<div></div>",g.firstChild.style.width="5px",O.shrinkWrapBlocks=3!==g.offsetWidth,t.style.zoom=1),d.removeChild(t))
}),ha.removeChild(K),Ha=ga=Ia=Ja=S=ha=K=null,O)
}Oc.support=db;
var uc=/(?:\{
[\s\S]*\
}|\[[\s\S]*\])$/,tc=/([A-Z])/g;

f.extend({
cache:{

},deletedIds:[],uuid:0,expando:"jQuery"+(f.fn.jquery+Math.random()).replace(/\D/g,""),noData:{
embed:!0,object:"clsid:D27CDB6E-AE6D-11cf-96B8-444553540000",applet:!0
},hasData:function(b){
return b=b.nodeType?f.cache[b[f.expando]]:b[f.expando],!!b&&!e(b)
},data:function(b,g,v,d){
if(f.acceptData(b)){
var A,p,n=f.expando,e="string"==typeof g,m=b.nodeType,j=m?f.cache:b,q=m?b[n]:b[n]&&n;
if(q&&j[q]&&(d||j[q].data)||!(e&&v===c)){
q||(m?b[n]=q=f.deletedIds.pop()||f.guid++:q=n);
j[q]||(j[q]={

},
m||(j[q].toJSON=f.noop));
if("object"==typeof g||"function"==typeof g)d?j[q]=f.extend(j[q],g):j[q].data=f.extend(j[q].data,g);
return A=j[q],d||(A.data||(A.data={

}),A=A.data),v!==c&&(A[f.camelCase(g)]=v),e?(p=A[g],null==p&&(p=A[f.camelCase(g)])):p=A,p
}
}
},removeData:function(b,g,c){
if(f.acceptData(b)){
var d,A,p,n=b.nodeType,m=n?f.cache:b,j=n?b[f.expando]:f.expando;
if(m[j]){
if(g&&(d=c?m[j]:m[j].data)){
f.isArray(g)||(g in d?g=[g]:(g=f.camelCase(g),g in d?g=[g]:g=g.split(" ")));
A=0;
for(p=g.length;
A<p;
A++)delete d[g[A]];

if(!(c?e:f.isEmptyObject)(d))return
}if(c||!(delete m[j].data,!e(m[j])))n?f.cleanData([b],!0):f.support.deleteExpando||m!=m.window?delete m[j]:m[j]=null
}
}
},_data:function(b,g,c){
return f.data(b,g,c,!0)
},acceptData:function(b){
var g=b.nodeName&&f.noData[b.nodeName.toLowerCase()];
return!g||!0!==g&&b.getAttribute("classid")===g
}
});
f.fn.extend({
data:function(b,g){
var v,y,A,p,n,e=this[0],m=0,j=null;
if(b===c){
if(this.length&&(j=f.data(e),1===e.nodeType&&!f._data(e,"parsedAttrs"))){
A=e.attributes;
for(n=A.length;
m<
n;
m++)p=A[m].name,p.indexOf("data-")||(p=f.camelCase(p.substring(5)),d(e,p,j[p]));
f._data(e,"parsedAttrs",!0)
}return j
}return"object"==typeof b?this.each(function(){
f.data(this,b)
}):(v=b.split(".",2),v[1]=v[1]?"."+v[1]:"",y=v[1]+"!",f.access(this,function(g){
if(g===c)return j=this.triggerHandler("getData"+y,[v[0]]),j===c&&e&&(j=f.data(e,b),j=d(e,b,j)),j===c&&v[1]?this.data(v[0]):j;
v[1]=g;
this.each(function(){
var c=f(this);
c.triggerHandler("setData"+y,v);
f.data(this,b,g);
c.triggerHandler("changeData"+
y,v)
})
},null,g,1<arguments.length,null,!1))
},removeData:function(b){
return this.each(function(){
f.removeData(this,b)
})
}
});
f.extend({
queue:function(b,g,c){
var d;
if(b)return g=(g||"fx")+"queue",d=f._data(b,g),c&&(!d||f.isArray(c)?d=f._data(b,g,f.makeArray(c)):d.push(c)),d||[]
},dequeue:function(b,g){
g=g||"fx";
var c=f.queue(b,g),d=c.length,A=c.shift(),e=f._queueHooks(b,g),n=function(){
f.dequeue(b,g)
};
"inprogress"===A&&(A=c.shift(),d--);
A&&("fx"===g&&c.unshift("inprogress"),delete e.stop,A.call(b,n,e));

!d&&e&&e.empty.fire()
},_queueHooks:function(b,g){
var c=g+"queueHooks";
return f._data(b,c)||f._data(b,c,{
empty:f.Callbacks("once memory").add(function(){
f.removeData(b,g+"queue",!0);
f.removeData(b,c,!0)
})
})
}
});
f.fn.extend({
queue:function(b,g){
var d=2;
return"string"!=typeof b&&(g=b,b="fx",d--),arguments.length<d?f.queue(this[0],b):g===c?this:this.each(function(){
var c=f.queue(this,b,g);
f._queueHooks(this,b);
"fx"===b&&"inprogress"!==c[0]&&f.dequeue(this,b)
})
},dequeue:function(b){
return this.each(function(){
f.dequeue(this,
b)
})
},delay:function(b,g){
return b=f.fx?f.fx.speeds[b]||b:b,g=g||"fx",this.queue(g,function(g,c){
var f=setTimeout(g,b);
c.stop=function(){
clearTimeout(f)
}
})
},clearQueue:function(b){
return this.queue(b||"fx",[])
},promise:function(b,g){
var d,y=1,A=f.Deferred(),e=this,n=this.length,m=function(){
--y||A.resolveWith(e,[e])
};
"string"!=typeof b&&(g=b,b=c);
for(b=b||"fx";
n--;
)(d=f._data(e[n],b+"queueHooks"))&&d.empty&&(y++,d.empty.add(m));
return m(),A.promise(g)
}
});
var ba,Lb,Mb,Nb=/[\t\r\n]/g,Pc=/\r/g,Qc=/^(?:button|input)$/i,
Rc=/^(?:button|input|object|select|textarea)$/i,Sc=/^a(?:rea|)$/i,Ob=/^(?:autofocus|autoplay|async|checked|controls|defer|disabled|hidden|loop|multiple|open|readonly|required|scoped|selected)$/i,Pb=f.support.getSetAttribute;
f.fn.extend({
attr:function(b,g){
return f.access(this,f.attr,b,g,1<arguments.length)
},removeAttr:function(b){
return this.each(function(){
f.removeAttr(this,b)
})
},prop:function(b,g){
return f.access(this,f.prop,b,g,1<arguments.length)
},removeProp:function(b){
return b=f.propFix[b]||
b,this.each(function(){
try{
this[b]=c,delete this[b]
}catch(g){

}
})
},addClass:function(b){
var g,c,d,A,e,n,m;
if(f.isFunction(b))return this.each(function(g){
f(this).addClass(b.call(this,g,this.className))
});
if(b&&"string"==typeof b){
g=b.split(fa);
c=0;
for(d=this.length;
c<d;
c++)if(A=this[c],1===A.nodeType)if(!A.className&&1===g.length)A.className=b;
else{
e=" "+A.className+" ";
n=0;
for(m=g.length;
n<m;
n++)0>e.indexOf(" "+g[n]+" ")&&(e+=g[n]+" ");
A.className=f.trim(e)
}
}return this
},removeClass:function(b){
var g,
d,y,e,p,n,m;
if(f.isFunction(b))return this.each(function(g){
f(this).removeClass(b.call(this,g,this.className))
});
if(b&&"string"==typeof b||b===c){
g=(b||"").split(fa);
n=0;
for(m=this.length;
n<m;
n++)if(y=this[n],1===y.nodeType&&y.className){
d=(" "+y.className+" ").replace(Nb," ");
e=0;
for(p=g.length;
e<p;
e++)for(;
0<=d.indexOf(" "+g[e]+" ");
)d=d.replace(" "+g[e]+" "," ");
y.className=b?f.trim(d):""
}
}return this
},toggleClass:function(b,g){
var c=typeof b,d="boolean"==typeof g;
return f.isFunction(b)?this.each(function(c){
f(this).toggleClass(b.call(this,
c,this.className,g),g)
}):this.each(function(){
if("string"===c)for(var e,p=0,n=f(this),m=g,j=b.split(fa);
e=j[p++];
)m=d?m:!n.hasClass(e),n[m?"addClass":"removeClass"](e);
else if("undefined"===c||"boolean"===c)this.className&&f._data(this,"__className__",this.className),this.className=this.className||!1===b?"":f._data(this,"__className__")||""
})
},hasClass:function(b){
b=" "+b+" ";
for(var g=0,c=this.length;
g<c;
g++)if(1===this[g].nodeType&&0<=(" "+this[g].className+" ").replace(Nb," ").indexOf(b))return!0;

return!1
},val:function(b){
var g,d,y,e=this[0];
if(arguments.length)return y=f.isFunction(b),this.each(function(d){
var v,e=f(this);
if(1===this.nodeType&&(y?v=b.call(this,d,e.val()):v=b,null==v?v="":"number"==typeof v?v+="":f.isArray(v)&&(v=f.map(v,function(b){
return null==b?"":b+""
})),g=f.valHooks[this.type]||f.valHooks[this.nodeName.toLowerCase()],!g||!("set"in g)||g.set(this,v,"value")===c))this.value=v
});
if(e)return g=f.valHooks[e.type]||f.valHooks[e.nodeName.toLowerCase()],g&&"get"in g&&(d=g.get(e,
"value"))!==c?d:(d=e.value,"string"==typeof d?d.replace(Pc,""):null==d?"":d)
}
});
f.extend({
valHooks:{
option:{
get:function(b){
var g=b.attributes.value;
return!g||g.specified?b.value:b.text
}
},select:{
get:function(b){
var g,c,d=b.selectedIndex,e=[],p=b.options,n="select-one"===b.type;
if(0>d)return null;
b=n?d:0;
for(c=n?d+1:p.length;
b<c;
b++)if(g=p[b],g.selected&&(f.support.optDisabled?!g.disabled:null===g.getAttribute("disabled"))&&(!g.parentNode.disabled||!f.nodeName(g.parentNode,"optgroup"))){
g=f(g).val();

if(n)return g;
e.push(g)
}return n&&!e.length&&p.length?f(p[d]).val():e
},set:function(b,g){
var c=f.makeArray(g);
return f(b).find("option").each(function(){
this.selected=0<=f.inArray(f(this).val(),c)
}),c.length||(b.selectedIndex=-1),c
}
}
},attrFn:{

},attr:function(b,g,d,y){
var e,p,n=b.nodeType;
if(b&&!(3===n||8===n||2===n)){
if(y&&f.isFunction(f.fn[g]))return f(b)[g](d);
if("undefined"==typeof b.getAttribute)return f.prop(b,g,d);
(y=1!==n||!f.isXMLDoc(b))&&(g=g.toLowerCase(),p=f.attrHooks[g]||(Ob.test(g)?Lb:
ba));
if(d!==c){
if(null===d){
f.removeAttr(b,g);
return
}return p&&"set"in p&&y&&(e=p.set(b,d,g))!==c?e:(b.setAttribute(g,d+""),d)
}return p&&"get"in p&&y&&null!==(e=p.get(b,g))?e:(e=b.getAttribute(g),null===e?c:e)
}
},removeAttr:function(b,g){
var c,d,e,p,n=0;
if(g&&1===b.nodeType)for(d=g.split(fa);
n<d.length;
n++)(e=d[n])&&(c=f.propFix[e]||e,p=Ob.test(e),p||f.attr(b,e,""),b.removeAttribute(Pb?e:c),p&&c in b&&(b[c]=!1))
},attrHooks:{
type:{
set:function(b,g){
if(Qc.test(b.nodeName)&&b.parentNode)f.error("type property can't be changed");

else if(!f.support.radioValue&&"radio"===g&&f.nodeName(b,"input")){
var c=b.value;
return b.setAttribute("type",g),c&&(b.value=c),g
}
}
},value:{
get:function(b,g){
return ba&&f.nodeName(b,"button")?ba.get(b,g):g in b?b.value:null
},set:function(b,g,c){
if(ba&&f.nodeName(b,"button"))return ba.set(b,g,c);
b.value=g
}
}
},propFix:{
tabindex:"tabIndex",readonly:"readOnly","for":"htmlFor","class":"className",maxlength:"maxLength",cellspacing:"cellSpacing",cellpadding:"cellPadding",rowspan:"rowSpan",colspan:"colSpan",
usemap:"useMap",frameborder:"frameBorder",contenteditable:"contentEditable"
},prop:function(b,g,d){
var y,e,p,n=b.nodeType;
if(b&&!(3===n||8===n||2===n))return p=1!==n||!f.isXMLDoc(b),p&&(g=f.propFix[g]||g,e=f.propHooks[g]),d!==c?e&&"set"in e&&(y=e.set(b,d,g))!==c?y:b[g]=d:e&&"get"in e&&null!==(y=e.get(b,g))?y:b[g]
},propHooks:{
tabIndex:{
get:function(b){
var g=b.getAttributeNode("tabindex");
return g&&g.specified?parseInt(g.value,10):Rc.test(b.nodeName)||Sc.test(b.nodeName)&&b.href?0:c
}
}
}
});
Lb={
get:function(b,
g){
var d,y=f.prop(b,g);
return!0===y||"boolean"!=typeof y&&(d=b.getAttributeNode(g))&&!1!==d.nodeValue?g.toLowerCase():c
},set:function(b,g,c){
var d;
return!1===g?f.removeAttr(b,c):(d=f.propFix[c]||c,d in b&&(b[d]=!0),b.setAttribute(c,c.toLowerCase())),c
}
};
Pb||(Mb={
name:!0,id:!0,coords:!0
},ba=f.valHooks.button={
get:function(b,g){
var d;
return d=b.getAttributeNode(g),d&&(Mb[g]?""!==d.value:d.specified)?d.value:c
},set:function(b,g,c){
var d=b.getAttributeNode(c);
return d||(d=D.createAttribute(c),b.setAttributeNode(d)),
d.value=g+""
}
},f.each(["width","height"],function(b,g){
f.attrHooks[g]=f.extend(f.attrHooks[g],{
set:function(b,t){
if(""===t)return b.setAttribute(g,"auto"),t
}
})
}),f.attrHooks.contenteditable={
get:ba.get,set:function(b,g,c){
""===g&&(g="false");
ba.set(b,g,c)
}
});
f.support.hrefNormalized||f.each(["href","src","width","height"],function(b,g){
f.attrHooks[g]=f.extend(f.attrHooks[g],{
get:function(b){
b=b.getAttribute(g,2);
return null===b?c:b
}
})
});
f.support.style||(f.attrHooks.style={
get:function(b){
return b.style.cssText.toLowerCase()||
c
},set:function(b,g){
return b.style.cssText=g+""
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
set:function(b,g){
if(f.isArray(g))return b.checked=0<=f.inArray(f(b).val(),g)
}
})
});
var fb=/^(?:textarea|input|select)$/i,Qb=/^([^\.]*|)(?:\.(.+)|)$/,Tc=/(?:^|\s)hover(\.\S+|)\b/,Uc=/^key/,Vc=/^(?:mouse|contextmenu)|click/,Rb=/^(?:focusinfocus|focusoutblur)$/,Sb=function(b){
return f.event.special.hover?b:b.replace(Tc,"mouseenter$1 mouseleave$1")
};
f.event={
add:function(b,g,d,y,e){
var p,n,m,j,q,r,l,C,u;
if(!(3===b.nodeType||8===b.nodeType||!g||!d||!(p=f._data(b)))){
d.handler&&(l=d,d=l.handler,e=l.selector);

d.guid||(d.guid=f.guid++);
(m=p.events)||(p.events=m={

});
(n=p.handle)||(p.handle=n=function(b){
return"undefined"!=typeof f&&(!b||f.event.triggered!==b.type)?f.event.dispatch.apply(n.elem,arguments):c
},n.elem=b);
g=f.trim(Sb(g)).split(" ");
for(p=0;
p<g.length;
p++){
j=Qb.exec(g[p])||[];
q=j[1];
r=(j[2]||"").split(".").sort();
u=f.event.special[q]||{

};
q=(e?u.delegateType:u.bindType)||q;
u=f.event.special[q]||{

};
j=f.extend({
type:q,origType:j[1],data:y,handler:d,guid:d.guid,selector:e,needsContext:e&&f.expr.match.needsContext.test(e),
namespace:r.join(".")
},l);
C=m[q];
if(!C&&(C=m[q]=[],C.delegateCount=0,!u.setup||!1===u.setup.call(b,y,r,n)))b.addEventListener?b.addEventListener(q,n,!1):b.attachEvent&&b.attachEvent("on"+q,n);
u.add&&(u.add.call(b,j),j.handler.guid||(j.handler.guid=d.guid));
e?C.splice(C.delegateCount++,0,j):C.push(j);
f.event.global[q]=!0
}b=null
}
},global:{

},remove:function(b,g,c,d,e){
var p,n,m,j,q,r,l,C,u,z,s=f.hasData(b)&&f._data(b);
if(s&&(l=s.events)){
g=f.trim(Sb(g||"")).split(" ");
for(p=0;
p<g.length;
p++)if(n=Qb.exec(g[p])||
[],m=j=n[1],n=n[2],m){
C=f.event.special[m]||{

};
m=(d?C.delegateType:C.bindType)||m;
u=l[m]||[];
q=u.length;
n=n?RegExp("(^|\\.)"+n.split(".").sort().join("\\.(?:.*\\.|)")+"(\\.|$)"):null;
for(r=0;
r<u.length;
r++)z=u[r],(e||j===z.origType)&&(!c||c.guid===z.guid)&&(!n||n.test(z.namespace))&&(!d||d===z.selector||"**"===d&&z.selector)&&(u.splice(r--,1),z.selector&&u.delegateCount--,C.remove&&C.remove.call(b,z));
0===u.length&&q!==u.length&&((!C.teardown||!1===C.teardown.call(b,n,s.handle))&&f.removeEvent(b,
m,s.handle),delete l[m])
}else for(m in l)f.event.remove(b,m+g[p],c,d,!0);
f.isEmptyObject(l)&&(delete s.handle,f.removeData(b,"events",!0))
}
},customEvent:{
getData:!0,setData:!0,changeData:!0
},trigger:function(t,g,d,y){
if(!d||3!==d.nodeType&&8!==d.nodeType){
var e,p,n,m,j,q,r,l=t.type||t;
m=[];
if(!Rb.test(l+f.event.triggered)&&(0<=l.indexOf("!")&&(l=l.slice(0,-1),e=!0),0<=l.indexOf(".")&&(m=l.split("."),l=m.shift(),m.sort()),d&&!f.event.customEvent[l]||f.event.global[l]))if(t="object"==typeof t?t[f.expando]?
t:new f.Event(l,t):new f.Event(l),t.type=l,t.isTrigger=!0,t.exclusive=e,t.namespace=m.join("."),t.namespace_re=t.namespace?RegExp("(^|\\.)"+m.join("\\.(?:.*\\.|)")+"(\\.|$)"):null,m=0>l.indexOf(":")?"on"+l:"",d){
if(t.result=c,t.target||(t.target=d),g=null!=g?f.makeArray(g):[],g.unshift(t),j=f.event.special[l]||{

},!(j.trigger&&!1===j.trigger.apply(d,g))){
r=[[d,j.bindType||l]];
if(!y&&!j.noBubble&&!f.isWindow(d)){
p=j.delegateType||l;
e=Rb.test(p+l)?d:d.parentNode;
for(n=d;
e;
e=e.parentNode)r.push([e,p]),
n=e;
n===(d.ownerDocument||D)&&r.push([n.defaultView||n.parentWindow||b,p])
}for(p=0;
p<r.length&&!t.isPropagationStopped();
p++)e=r[p][0],t.type=r[p][1],(q=(f._data(e,"events")||{

})[t.type]&&f._data(e,"handle"))&&q.apply(e,g),(q=m&&e[m])&&f.acceptData(e)&&q.apply&&!1===q.apply(e,g)&&t.preventDefault();
return t.type=l,!y&&!t.isDefaultPrevented()&&(!j._default||!1===j._default.apply(d.ownerDocument,g))&&("click"!==l||!f.nodeName(d,"a"))&&f.acceptData(d)&&m&&d[l]&&("focus"!==l&&"blur"!==l||0!==t.target.offsetWidth)&&
!f.isWindow(d)&&(n=d[m],n&&(d[m]=null),f.event.triggered=l,d[l](),f.event.triggered=c,n&&(d[m]=n)),t.result
}
}else for(p in d=f.cache,d)d[p].events&&d[p].events[l]&&f.event.trigger(t,g,d[p].handle.elem,!0)
}
},dispatch:function(t){
t=f.event.fix(t||b.event);
var g,d,e,A,p,n,m=(f._data(this,"events")||{

})[t.type]||[],j=m.delegateCount,q=aa.call(arguments),l=!t.exclusive&&!t.namespace,r=f.event.special[t.type]||{

},C=[];
q[0]=t;
t.delegateTarget=this;
if(!(r.preDispatch&&!1===r.preDispatch.call(this,t))){
if(j&&
(!t.button||"click"!==t.type))for(d=t.target;
d!=this;
d=d.parentNode||this)if(!0!==d.disabled||"click"!==t.type){
A={

};
p=[];
for(g=0;
g<j;
g++)e=m[g],n=e.selector,A[n]===c&&(A[n]=e.needsContext?0<=f(n,this).index(d):f.find(n,this,null,[d]).length),A[n]&&p.push(e);
p.length&&C.push({
elem:d,matches:p
})
}m.length>j&&C.push({
elem:this,matches:m.slice(j)
});
for(g=0;
g<C.length&&!t.isPropagationStopped();
g++){
A=C[g];
t.currentTarget=A.elem;
for(d=0;
d<A.matches.length&&!t.isImmediatePropagationStopped();
d++)if(e=A.matches[d],
l||!t.namespace&&!e.namespace||t.namespace_re&&t.namespace_re.test(e.namespace))t.data=e.data,t.handleObj=e,e=((f.event.special[e.origType]||{

}).handle||e.handler).apply(A.elem,q),e!==c&&(t.result=e,!1===e&&(t.preventDefault(),t.stopPropagation()))
}return r.postDispatch&&r.postDispatch.call(this,t),t.result
}
},props:"attrChange attrName relatedNode srcElement altKey bubbles cancelable ctrlKey currentTarget eventPhase metaKey relatedTarget shiftKey target timeStamp view which".split(" "),fixHooks:{

},
keyHooks:{
props:["char","charCode","key","keyCode"],filter:function(b,g){
return null==b.which&&(b.which=null!=g.charCode?g.charCode:g.keyCode),b
}
},mouseHooks:{
props:"button buttons clientX clientY fromElement offsetX offsetY pageX pageY screenX screenY toElement".split(" "),filter:function(b,g){
var d,f,e,p=g.button,n=g.fromElement;
return null==b.pageX&&null!=g.clientX&&(d=b.target.ownerDocument||D,f=d.documentElement,e=d.body,b.pageX=g.clientX+(f&&f.scrollLeft||e&&e.scrollLeft||0)-(f&&f.clientLeft||
e&&e.clientLeft||0),b.pageY=g.clientY+(f&&f.scrollTop||e&&e.scrollTop||0)-(f&&f.clientTop||e&&e.clientTop||0)),!b.relatedTarget&&n&&(b.relatedTarget=n===b.target?g.toElement:n),!b.which&&p!==c&&(b.which=p&1?1:p&2?3:p&4?2:0),b
}
},fix:function(b){
if(b[f.expando])return b;
var g,c,d=b,e=f.event.fixHooks[b.type]||{

},p=e.props?this.props.concat(e.props):this.props;
b=f.Event(d);
for(g=p.length;
g;
)c=p[--g],b[c]=d[c];
return b.target||(b.target=d.srcElement||D),3===b.target.nodeType&&(b.target=b.target.parentNode),
b.metaKey=!!b.metaKey,e.filter?e.filter(b,d):b
},special:{
load:{
noBubble:!0
},focus:{
delegateType:"focusin"
},blur:{
delegateType:"focusout"
},beforeunload:{
setup:function(b,g,c){
f.isWindow(this)&&(this.onbeforeunload=c)
},teardown:function(b,g){
this.onbeforeunload===g&&(this.onbeforeunload=null)
}
}
},simulate:function(b,g,c,d){
b=f.extend(new f.Event,c,{
type:b,isSimulated:!0,originalEvent:{

}
});
d?f.event.trigger(b,null,g):f.event.dispatch.call(g,b);
b.isDefaultPrevented()&&c.preventDefault()
}
};
f.event.handle=
f.event.dispatch;
f.removeEvent=D.removeEventListener?function(b,g,c){
b.removeEventListener&&b.removeEventListener(g,c,!1)
}:function(b,g,c){
g="on"+g;
b.detachEvent&&("undefined"==typeof b[g]&&(b[g]=null),b.detachEvent(g,c))
};
f.Event=function(b,g){
if(this instanceof f.Event)b&&b.type?(this.originalEvent=b,this.type=b.type,this.isDefaultPrevented=b.defaultPrevented||!1===b.returnValue||b.getPreventDefault&&b.getPreventDefault()?l:j):this.type=b,g&&f.extend(this,g),this.timeStamp=b&&b.timeStamp||f.now(),
this[f.expando]=!0;
else return new f.Event(b,g)
};
f.Event.prototype={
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
},isDefaultPrevented:j,isPropagationStopped:j,isImmediatePropagationStopped:j
};

f.each({
mouseenter:"mouseover",mouseleave:"mouseout"
},function(b,g){
f.event.special[b]={
delegateType:g,bindType:g,handle:function(b){
var c,t=b.relatedTarget,d=b.handleObj;
if(!t||t!==this&&!f.contains(this,t))b.type=d.origType,c=d.handler.apply(this,arguments),b.type=g;
return c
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
if(fb.test(this.nodeName)){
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
fb.test(b.nodeName)&&!f._data(b,"_change_attached")&&(f.event.add(b,"change._change",function(b){
this.parentNode&&!b.isSimulated&&!b.isTrigger&&
f.event.simulate("change",this.parentNode,b,!0)
}),f._data(b,"_change_attached",!0))
})
},handle:function(b){
var g=b.target;
if(this!==g||b.isSimulated||b.isTrigger||"radio"!==g.type&&"checkbox"!==g.type)return b.handleObj.handler.apply(this,arguments)
},teardown:function(){
return f.event.remove(this,"._change"),!fb.test(this.nodeName)
}
});
f.support.focusinBubbles||f.each({
focus:"focusin",blur:"focusout"
},function(b,g){
var c=0,d=function(b){
f.event.simulate(g,b.target,f.event.fix(b),!0)
};
f.event.special[g]=
{
setup:function(){
0===c++&&D.addEventListener(b,d,!0)
},teardown:function(){
0===--c&&D.removeEventListener(b,d,!0)
}
}
});
f.fn.extend({
on:function(b,g,d,e,m){
var p,n;
if("object"==typeof b){
"string"!=typeof g&&(d=d||g,g=c);
for(n in b)this.on(n,g,d,b[n],m);
return this
}null==d&&null==e?(e=g,d=g=c):null==e&&("string"==typeof g?(e=d,d=c):(e=d,d=g,g=c));
if(!1===e)e=j;
else if(!e)return this;
return 1===m&&(p=e,e=function(b){
return f().off(b),p.apply(this,arguments)
},e.guid=p.guid||(p.guid=f.guid++)),this.each(function(){
f.event.add(this,
b,e,d,g)
})
},one:function(b,g,c,d){
return this.on(b,g,c,d,1)
},off:function(b,g,d){
var e,m;
if(b&&b.preventDefault&&b.handleObj)return e=b.handleObj,f(b.delegateTarget).off(e.namespace?e.origType+"."+e.namespace:e.origType,e.selector,e.handler),this;
if("object"==typeof b){
for(m in b)this.off(m,g,b[m]);
return this
}if(!1===g||"function"==typeof g)d=g,g=c;
return!1===d&&(d=j),this.each(function(){
f.event.remove(this,b,d,g)
})
},bind:function(b,g,c){
return this.on(b,null,g,c)
},unbind:function(b,g){
return this.off(b,
null,g)
},live:function(b,g,c){
return f(this.context).on(b,this.selector,g,c),this
},die:function(b,g){
return f(this.context).off(b,this.selector||"**",g),this
},delegate:function(b,g,c,d){
return this.on(g,b,c,d)
},undelegate:function(b,g,c){
return 1===arguments.length?this.off(b,"**"):this.off(g,b||"**",c)
},trigger:function(b,g){
return this.each(function(){
f.event.trigger(b,g,this)
})
},triggerHandler:function(b,g){
if(this[0])return f.event.trigger(b,g,this[0],!0)
},toggle:function(b){
var g=arguments,c=
b.guid||f.guid++,d=0,e=function(c){
var v=(f._data(this,"lastToggle"+b.guid)||0)%d;
return f._data(this,"lastToggle"+b.guid,v+1),c.preventDefault(),g[v].apply(this,arguments)||!1
};
for(e.guid=c;
d<g.length;
)g[d++].guid=c;
return this.click(e)
},hover:function(b,g){
return this.mouseenter(b).mouseleave(g||b)
}
});
f.each("blur focus focusin focusout load resize scroll unload click dblclick mousedown mouseup mousemove mouseover mouseout mouseenter mouseleave change select submit keydown keypress keyup error contextmenu".split(" "),
function(b,g){
f.fn[g]=function(b,c){
return null==c&&(c=b,b=null),0<arguments.length?this.on(g,null,b,c):this.trigger(g)
};
Uc.test(g)&&(f.event.fixHooks[g]=f.event.keyHooks);
Vc.test(g)&&(f.event.fixHooks[g]=f.event.mouseHooks)
});
var Wc=b,G=function(b,g,c,d){
c=c||[];
g=g||W;
var f,e,n,m,j=g.nodeType;
if(!b||"string"!=typeof b)return c;
if(1!==j&&9!==j)return[];
n=La(g);
if(!n&&!d&&(f=Xc.exec(b)))if(m=f[1])if(9===j){
e=g.getElementById(m);
if(!e||!e.parentNode)return c;
if(e.id===m)return c.push(e),c
}else{
if(g.ownerDocument&&
(e=g.ownerDocument.getElementById(m))&&Tb(g,e)&&e.id===m)return c.push(e),c
}else{
if(f[2])return na.apply(c,oa.call(g.getElementsByTagName(b),0)),c;
if((m=f[3])&&Ub&&g.getElementsByClassName)return na.apply(c,oa.call(g.getElementsByClassName(m),0)),c
}return gb(b.replace(Ma,"$1"),g,c,d,n)
},ua=function(b){
return function(c){
return"input"===c.nodeName.toLowerCase()&&c.type===b
}
},Vb=function(b){
return function(c){
var d=c.nodeName.toLowerCase();
return("input"===d||"button"===d)&&c.type===b
}
},ia=function(b){
return X(function(c){
return c=
+c,X(function(d,f){
for(var e,p=b([],d.length,c),n=p.length;
n--;
)d[e=p[n]]&&(d[e]=!(f[e]=d[e]))
})
})
},Na=function(b,c,d){
if(b===c)return d;
for(b=b.nextSibling;
b;
){
if(b===c)return-1;
b=b.nextSibling
}return 1
},Pa=function(b,c){
var d,f,e,p,n,m,j;
if(n=Wb[N][b])return c?0:n.slice(0);
n=b;
m=[];
for(j=H.preFilter;
n;
){
if(!d||(f=Yc.exec(n)))f&&(n=n.slice(f[0].length)),m.push(e=[]);
d=!1;
if(f=Zc.exec(n))e.push(d=new Xb(f.shift())),n=n.slice(d.length),d.type=f[0].replace(Ma," ");
for(p in H.filter)(f=Oa[p].exec(n))&&
(!j[p]||(f=j[p](f,W,!0)))&&(e.push(d=new Xb(f.shift())),n=n.slice(d.length),d.type=p,d.matches=f);
if(!d)break
}return c?n.length:n?G.error(b):Wb(b,m).slice(0)
},ib=function(b,c,d){
var f=c.dir,e=d&&"parentNode"===c.dir,p=$c++;
return c.first?function(c,g,d){
for(;
c=c[f];
)if(e||1===c.nodeType)return b(c,g,d)
}:function(c,g,d){
if(d)for(;
c=c[f];
){
if((e||1===c.nodeType)&&b(c,g,d))return c
}else for(var v,m=va+" "+p+" ",j=m+hb;
c=c[f];
)if(e||1===c.nodeType){
if((v=c[N])===j)return c.sizset;
if("string"==typeof v&&
0===v.indexOf(m)){
if(c.sizset)return c
}else{
c[N]=j;
if(b(c,g,d))return c.sizset=!0,c;
c.sizset=!1
}
}
}
},jb=function(b){
return 1<b.length?function(c,d,f){
for(var e=b.length;
e--;
)if(!b[e](c,d,f))return!1;
return!0
}:b[0]
},Qa=function(b,c,d,f,e){
for(var p,n=[],m=0,j=b.length,q=null!=c;
m<j;
m++)if(p=b[m])if(!d||d(p,f,e))n.push(p),q&&c.push(m);
return n
},kb=function(b,c,d,f,e,p){
return f&&!f[N]&&(f=kb(f)),e&&!e[N]&&(e=kb(e,p)),X(function(n,p,m,j){
if(!n||!e){
var q,l,r=[],C=[],u=p.length;
if(!(l=n)){
l=c||"*";
var z=
m.nodeType?[m]:m,s=[];
q=0;
for(var B=z.length;
q<B;
q++)G(l,z[q],s,n);
l=s
}z=b&&(n||!c)?Qa(l,r,b,m,j):l;
s=d?e||(n?b:u||f)?[]:p:z;
d&&d(z,s,m,j);
if(f){
l=Qa(s,C);
f(l,[],m,j);
for(m=l.length;
m--;
)if(q=l[m])s[C[m]]=!(z[C[m]]=q)
}if(n)for(m=b&&s.length;
m--;
){
if(q=s[m])n[r[m]]=!(p[r[m]]=q)
}else s=Qa(s===p?s.splice(u,s.length):s),e?e(null,p,s,j):na.apply(p,s)
}
})
},lb=function(b){
var c,d,f,e=b.length,m=H.relative[b[0].type];
d=m||H.relative[" "];
for(var n=m?1:0,j=ib(function(b){
return b===c
},d,!0),q=ib(function(b){
return-1<
Yb.call(c,b)
},d,!0),l=[function(b,d,t){
return!m&&(t||d!==Ra)||((c=d).nodeType?j(b,d,t):q(b,d,t))
}];
n<e;
n++)if(d=H.relative[b[n].type])l=[ib(jb(l),d)];
else{
d=H.filter[b[n].type].apply(null,b[n].matches);
if(d[N]){
for(f=++n;
f<e&&!H.relative[b[f].type];
f++);
return kb(1<n&&jb(l),1<n&&b.slice(0,n-1).join("").replace(Ma,"$1"),d,n<f&&lb(b.slice(n,f)),f<e&&lb(b=b.slice(f)),f<e&&b.join(""))
}l.push(d)
}return jb(l)
},gb=function(b,c,d,f,e){
var m,n,j,q,l=Pa(b);
if(!f&&1===l.length){
n=l[0]=l[0].slice(0);
if(2<n.length&&
"ID"===(j=n[0]).type&&9===c.nodeType&&!e&&H.relative[n[1].type]){
c=H.find.ID(j.matches[0].replace(ja,""),c,e)[0];
if(!c)return d;
b=b.slice(n.shift().length)
}for(m=Oa.POS.test(b)?-1:n.length-1;
0<=m;
m--){
j=n[m];
if(H.relative[q=j.type])break;
if(q=H.find[q])if(f=q(j.matches[0].replace(ja,""),mb.test(n[0].type)&&c.parentNode||c,e)){
n.splice(m,1);
b=f.length&&n.join("");
if(!b)return na.apply(d,oa.call(f,0)),d;
break
}
}
}return nb(b,l)(f,c,e,d,mb.test(b)),d
},Zb=function(){

},hb,ob,H,Sa,La,Tb,nb,pb,wa,Ra,$b=!0,
N=("sizcache"+Math.random()).replace(".",""),Xb=String,W=Wc.document,V=W.documentElement,va=0,$c=0,ad=[].pop,na=[].push,oa=[].slice,Yb=[].indexOf||function(b){
for(var c=0,d=this.length;
c<d;
c++)if(this[c]===b)return c;
return-1
},X=function(b,c){
return b[N]=null==c||c,b
},qb=function(){
var b={

},c=[];
return X(function(d,f){
return c.push(d)>H.cacheLength&&delete b[c.shift()],b[d]=f
},b)
},ac=qb(),Wb=qb(),bc=qb(),cc="\\[[\\x20\\t\\r\\n\\f]*((?:\\\\.|[-\\w]|[^\\x00-\\xa0])+)[\\x20\\t\\r\\n\\f]*(?:([*^$|!~]?=)[\\x20\\t\\r\\n\\f]*(?:(['\"])((?:\\\\.|[^\\\\])*?)\\3|("+
"(?:\\\\.|[-\\w]|[^\\x00-\\xa0])+".replace("w","w#")+")|)|)[\\x20\\t\\r\\n\\f]*\\]",rb=":((?:\\\\.|[-\\w]|[^\\x00-\\xa0])+)(?:\\((?:(['\"])((?:\\\\.|[^\\\\])*?)\\2|([^()[\\]]*|(?:(?:"+cc+")|[^:]|\\\\.)*|.*))\\)|)",Ma=/^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,Yc=/^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,Zc=/^[\x20\t\r\n\f]*([\x20\t\r\n\f>+~])[\x20\t\r\n\f]*/,bd=RegExp(rb),Xc=/^(?:#([\w\-]+)|(\w+)|\.([\w\-]+))$/,mb=/[\x20\t\r\n\f]*[+~]/,cd=/h\d/i,dd=/input|select|textarea|button/i,ja=/\\(?!\\)/g,
Oa={
ID:/^#((?:\\.|[-\w]|[^\x00-\xa0])+)/,CLASS:/^\.((?:\\.|[-\w]|[^\x00-\xa0])+)/,NAME:/^\[name=['"]?((?:\\.|[-\w]|[^\x00-\xa0])+)['"]?\]/,TAG:RegExp("^("+"(?:\\\\.|[-\\w]|[^\\x00-\\xa0])+".replace("w","w*")+")"),ATTR:RegExp("^"+cc),PSEUDO:RegExp("^"+rb),POS:/:(even|odd|eq|gt|lt|nth|first|last)(?:\([\x20\t\r\n\f]*((?:-\d)?\d*)[\x20\t\r\n\f]*\)|)(?=[^-]|$)/i,CHILD:RegExp("^:(only|nth|first|last)-child(?:\\([\\x20\\t\\r\\n\\f]*(even|odd|(([+-]|)(\\d*)n|)[\\x20\\t\\r\\n\\f]*(?:([+-]|)[\\x20\\t\\r\\n\\f]*(\\d+)|))[\\x20\\t\\r\\n\\f]*\\)|)",
"i"),needsContext:RegExp("^[\\x20\\t\\r\\n\\f]*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\\([\\x20\\t\\r\\n\\f]*((?:-\\d)?\\d*)[\\x20\\t\\r\\n\\f]*\\)|)(?=[^-]|$)","i")
},ca=function(b){
var c=W.createElement("div");
try{
return b(c)
}catch(d){
return!1
}finally{

}
},ed=ca(function(b){
return b.appendChild(W.createComment("")),!b.getElementsByTagName("*").length
}),fd=ca(function(b){
return b.innerHTML="<a href='#'></a>",b.firstChild&&"undefined"!==typeof b.firstChild.getAttribute&&"#"===b.firstChild.getAttribute("href")
}),
gd=ca(function(b){
b.innerHTML="<select></select>";
b=typeof b.lastChild.getAttribute("multiple");
return"boolean"!==b&&"string"!==b
}),Ub=ca(function(b){
return b.innerHTML="<div class='hidden e'></div><div class='hidden'></div>",!b.getElementsByClassName||!b.getElementsByClassName("e").length?!1:(b.lastChild.className="e",2===b.getElementsByClassName("e").length)
}),hd=ca(function(b){
b.id=N+0;
b.innerHTML="<a name='"+N+"'></a><div name='"+N+"'></div>";
V.insertBefore(b,V.firstChild);
var c=W.getElementsByName&&
W.getElementsByName(N).length===2+W.getElementsByName(N+0).length;
return ob=!W.getElementById(N),V.removeChild(b),c
});
try{
oa.call(V.childNodes,0)[0].nodeType
}catch(Rd){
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
Sa=G.getText=function(b){
var c,d="",f=0;
if(c=b.nodeType)if(1===c||9===c||11===c){
if("string"==typeof b.textContent)return b.textContent;
for(b=b.firstChild;
b;
b=
b.nextSibling)d+=Sa(b)
}else{
if(3===c||4===c)return b.nodeValue
}else for(;
c=b[f];
f++)d+=Sa(c);
return d
};
La=G.isXML=function(b){
return(b=b&&(b.ownerDocument||b).documentElement)?"HTML"!==b.nodeName:!1
};
Tb=G.contains=V.contains?function(b,c){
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
var d,f=La(b);
return f||(c=c.toLowerCase()),(d=H.attrHandle[c])?d(b):f||gd?b.getAttribute(c):(d=b.getAttributeNode(c),d?"boolean"==typeof b[c]?b[c]?c:null:d.specified?d.value:null:null)
};
H=G.selectors={
cacheLength:50,createPseudo:X,match:Oa,attrHandle:fd?{

}:{
href:function(b){
return b.getAttribute("href",2)
},type:function(b){
return b.getAttribute("type")
}
},find:{
ID:ob?function(b,c,d){
if("undefined"!==typeof c.getElementById&&!d)return(b=c.getElementById(b))&&b.parentNode?
[b]:[]
}:function(b,c,d){
if("undefined"!==typeof c.getElementById&&!d)return(c=c.getElementById(b))?c.id===b||"undefined"!==typeof c.getAttributeNode&&c.getAttributeNode("id").value===b?[c]:void 0:[]
},TAG:ed?function(b,c){
if("undefined"!==typeof c.getElementsByTagName)return c.getElementsByTagName(b)
}:function(b,c){
var d=c.getElementsByTagName(b);
if("*"===b){
for(var f,e=[],m=0;
f=d[m];
m++)1===f.nodeType&&e.push(f);
return e
}return d
},NAME:hd&&function(b,c){
if("undefined"!==typeof c.getElementsByName)return c.getElementsByName(name)
},
CLASS:Ub&&function(b,c,d){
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
if(Oa.CHILD.test(b[0]))return null;
if(b[3])b[2]=b[3];
else if(c=b[4])bd.test(c)&&(d=Pa(c,!0))&&(d=c.indexOf(")",c.length-d)-c.length)&&(c=c.slice(0,d),b[0]=b[0].slice(0,d)),b[2]=c;
return b.slice(0,3)
}
},filter:{
ID:ob?function(b){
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
var c=ac[N][b];
return c||(c=ac(b,RegExp("(^|[\\x20\\t\\r\\n\\f])"+b+"([\\x20\\t\\r\\n\\f]|$)"))),function(b){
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
var c,g;
c=b.parentNode;
if(1===d&&0===f)return!0;
if(c){
g=0;
for(c=c.firstChild;
c&&!(1===c.nodeType&&(g++,b===c));
c=c.nextSibling);

}return g-=f,g===d||0===g%d&&0<=g/d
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
var d,f=H.pseudos[b]||H.setFilters[b.toLowerCase()]||G.error("unsupported pseudo: "+b);
return f[N]?f(c):1<f.length?(d=[b,b,"",c],H.setFilters.hasOwnProperty(b.toLowerCase())?X(function(b,d){
for(var t,e=f(b,c),v=e.length;
v--;
)t=Yb.call(b,e[v]),b[t]=!(d[t]=e[v])
}):function(b){
return f(b,0,d)
}):f
}
},pseudos:{
not:X(function(b){
var c=[],d=[],f=nb(b.replace(Ma,"$1"));

return f[N]?X(function(b,c,g,d){
d=f(b,null,d,[]);
for(var t=b.length;
t--;
)if(g=d[t])b[t]=!(c[t]=g)
}):function(b,t,e){
return c[0]=b,f(c,null,e,d),!d.pop()
}
}),has:X(function(b){
return function(c){
return 0<G(b,c).length
}
}),contains:X(function(b){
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
var c,d;
return"input"===b.nodeName.toLowerCase()&&"text"===(c=b.type)&&(null==(d=b.getAttribute("type"))||d.toLowerCase()===c)
},radio:ua("radio"),checkbox:ua("checkbox"),
file:ua("file"),password:ua("password"),image:ua("image"),submit:Vb("submit"),reset:Vb("reset"),button:function(b){
var c=b.nodeName.toLowerCase();
return"input"===c&&"button"===b.type||"button"===c
},input:function(b){
return dd.test(b.nodeName)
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
pb=V.compareDocumentPosition?function(b,c){
return b===c?(wa=!0,0):(!b.compareDocumentPosition||!c.compareDocumentPosition?b.compareDocumentPosition:b.compareDocumentPosition(c)&4)?-1:1
}:function(b,c){
if(b===c)return wa=
!0,0;
if(b.sourceIndex&&c.sourceIndex)return b.sourceIndex-c.sourceIndex;
var d,f,e=[],m=[];
d=b.parentNode;
f=c.parentNode;
var n=d;
if(d===f)return Na(b,c);
if(!d)return-1;
if(!f)return 1;
for(;
n;
)e.unshift(n),n=n.parentNode;
for(n=f;
n;
)m.unshift(n),n=n.parentNode;
d=e.length;
f=m.length;
for(n=0;
n<d&&n<f;
n++)if(e[n]!==m[n])return Na(e[n],m[n]);
return n===d?Na(b,m[n],-1):Na(e[n],c,1)
};
[0,0].sort(pb);
$b=!wa;
G.uniqueSort=function(b){
var c,d=1;
wa=$b;
b.sort(pb);
if(wa)for(;
c=b[d];
d++)c===b[d-1]&&b.splice(d--,1);

return b
};
G.error=function(b){
throw Error("Syntax error, unrecognized expression: "+b);

};
nb=G.compile=function(b,c){
var d,f=[],e=[],m=bc[N][b];
if(!m){
c||(c=Pa(b));
for(d=c.length;
d--;
)m=lb(c[d]),m[N]?f.push(m):e.push(m);
var n=0<f.length,j=0<e.length,q=function(b,c,d,g,t){
var m,v,p=[],l=0,r="0",C=b&&[],u=null!=t,s=Ra,z=b||j&&H.find.TAG("*",t&&c.parentNode||c),B=va+=null==s?1:Math.E;
for(u&&(Ra=c!==W&&c,hb=q.el);
null!=(t=z[r]);
r++){
if(j&&t){
for(m=0;
v=e[m];
m++)if(v(t,c,d)){
g.push(t);
break
}u&&(va=B,hb=
++q.el)
}n&&((t=!v&&t)&&l--,b&&C.push(t))
}l+=r;
if(n&&r!==l){
for(m=0;
v=f[m];
m++)v(C,p,c,d);
if(b){
if(0<l)for(;
r--;
)!C[r]&&!p[r]&&(p[r]=ad.call(g));
p=Qa(p)
}na.apply(g,p);
u&&!b&&0<p.length&&1<l+f.length&&G.uniqueSort(g)
}return u&&(va=B,Ra=s),C
};
d=(q.el=0,n?X(q):q);
m=bc(b,d)
}return m
};
if(W.querySelectorAll){
var dc,id=gb,jd=/'|\\/g,kd=/\=[\x20\t\r\n\f]*([^'"\]]*)[\x20\t\r\n\f]*\]/g,Z=[":focus"],Ta=[":active",":focus"],Ua=V.matchesSelector||V.mozMatchesSelector||V.webkitMatchesSelector||V.oMatchesSelector||
V.msMatchesSelector;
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
gb=function(b,c,d,f,e){
if(!f&&!e&&(!Z||!Z.test(b))){
var m,n,j=!0,q=N;
n=c;
m=9===c.nodeType&&b;
if(1===c.nodeType&&"object"!==c.nodeName.toLowerCase()){
m=Pa(b);
(j=c.getAttribute("id"))?q=j.replace(jd,"\\$&"):c.setAttribute("id",q);
q="[id='"+q+"'] ";
for(n=m.length;
n--;
)m[n]=q+m[n].join("");
n=mb.test(b)&&c.parentNode||c;
m=m.join(",")
}if(m)try{
return na.apply(d,oa.call(n.querySelectorAll(m),0)),d
}catch(l){

}finally{
j||c.removeAttribute("id")
}
}return id(b,c,d,f,e)
};
Ua&&
(ca(function(b){
dc=Ua.call(b,"div");
try{
Ua.call(b,"[test!='']:sizzle"),Ta.push("!=",rb)
}catch(c){

}
}),Ta=RegExp(Ta.join("|")),G.matchesSelector=function(b,c){
c=c.replace(kd,"='$1']");
if(!La(b)&&!Ta.test(c)&&(!Z||!Z.test(c)))try{
var d=Ua.call(b,c);
if(d||dc||b.document&&11!==b.document.nodeType)return d
}catch(f){

}return 0<G(c,null,null,[b]).length
})
}H.pseudos.nth=H.pseudos.eq;
H.filters=Zb.prototype=H.pseudos;
H.setFilters=new Zb;
G.attr=f.attr;
f.find=G;
f.expr=G.selectors;
f.expr[":"]=f.expr.pseudos;
f.unique=
G.uniqueSort;
f.text=G.getText;
f.isXMLDoc=G.isXML;
f.contains=G.contains;
var ld=/Until$/,md=/^(?:parents|prev(?:Until|All))/,vc=/^.[^:#\[\.,]*$/,ec=f.expr.match.needsContext,nd={
children:!0,contents:!0,next:!0,prev:!0
};
f.fn.extend({
find:function(b){
var c,d,e,m,j,n,q=this;
if("string"!=typeof b)return f(b).filter(function(){
c=0;
for(d=q.length;
c<d;
c++)if(f.contains(q[c],this))return!0
});
n=this.pushStack("","find",b);
c=0;
for(d=this.length;
c<d;
c++)if(e=n.length,f.find(b,this[c],n),0<c)for(m=e;
m<n.length;
m++)for(j=
0;
j<e;
j++)if(n[j]===n[m]){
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
return this.pushStack(u(this,b,!1),"not",b)
},filter:function(b){
return this.pushStack(u(this,b,!0),"filter",b)
},is:function(b){
return!!b&&("string"==typeof b?ec.test(b)?0<=f(b,this.context).index(this[0]):0<f.filter(b,this).length:0<this.filter(b).length)
},closest:function(b,c){
for(var d,e=0,m=this.length,
j=[],n=ec.test(b)||"string"!=typeof b?f(b,c||this.context):0;
e<m;
e++)for(d=this[e];
d&&d.ownerDocument&&d!==c&&11!==d.nodeType;
){
if(n?-1<n.index(d):f.find.matchesSelector(d,b)){
j.push(d);
break
}d=d.parentNode
}return j=1<j.length?f.unique(j):j,this.pushStack(j,"closest",b)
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
return r(b,"nextSibling")
},prev:function(b){
return r(b,"previousSibling")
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
return ld.test(b)||
(e=d),e&&"string"==typeof e&&(m=f.filter(e,m)),m=1<this.length&&!nd[b]?f.unique(m):m,1<this.length&&md.test(b)&&(m=m.reverse()),this.pushStack(m,b,aa.call(arguments).join(","))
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
var yb="abbr|article|aside|audio|bdi|canvas|data|datalist|details|figcaption|figure|footer|header|hgroup|mark|meter|nav|output|progress|section|summary|time|video",od=/ jQuery\d+="(?:null|\d+)"/g,sb=/^\s+/,fc=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([\w:]+)[^>]*)\/>/gi,gc=/<([\w:]+)/,pd=/<tbody/i,qd=/<|&#?\w+;
/,rd=/<(?:script|style|link)/i,sd=/<(?:script|object|embed|option|style)/i,tb=RegExp("<(?:"+yb+")[\\s/>]","i"),zb=/^(?:checkbox|radio)$/,
hc=/checked\s*(?:[^=]|=\s*.checked.)/i,td=/\/(java|ecma)script/i,ud=/^\s*<!(?:\[CDATA\[|\-\-)|[\]\-]{
2
}>\s*$/g,T={
option:[1,"<select multiple='multiple'>","</select>"],legend:[1,"<fieldset>","</fieldset>"],thead:[1,"<table>","</table>"],tr:[2,"<table><tbody>","</tbody></table>"],td:[3,"<table><tbody><tr>","</tr></tbody></table>"],col:[2,"<table><tbody></tbody><colgroup>","</colgroup></table>"],area:[1,"<map>","</map>"],_default:[0,"",""]
},ic=B(D),ub=ic.appendChild(D.createElement("div"));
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

},e=0,t=this.length;
if(b===c)return 1===d.nodeType?d.innerHTML.replace(od,""):c;
if("string"==typeof b&&!rd.test(b)&&(f.support.htmlSerialize||!tb.test(b))&&(f.support.leadingWhitespace||!sb.test(b))&&
!T[(gc.exec(b)||["",""])[1].toLowerCase()]){
b=b.replace(fc,"<$1></$2>");
try{
for(;
e<t;
e++)d=this[e]||{

},1===d.nodeType&&(f.cleanData(d.getElementsByTagName("*")),d.innerHTML=b);
d=0
}catch(m){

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
var m,j,p,n=0,q=b[0],l=[],r=this.length;
if(!f.support.checkClone&&1<r&&"string"==typeof q&&hc.test(q))return this.each(function(){
f(this).domManip(b,d,e)
});
if(f.isFunction(q))return this.each(function(m){
var n=f(this);
b[0]=q.call(this,m,d?n.html():c);
n.domManip(b,d,e)
});
if(this[0]){
m=f.buildFragment(b,this,l);
p=m.fragment;

j=p.firstChild;
1===p.childNodes.length&&(p=j);
if(j){
d=d&&f.nodeName(j,"tr");
for(m=m.cacheable||r-1;
n<r;
n++)e.call(d&&f.nodeName(this[n],"table")?this[n].getElementsByTagName("tbody")[0]||this[n].appendChild(this[n].ownerDocument.createElement("tbody")):this[n],n===m?p:f.clone(p,!0,!0))
}p=j=null;
l.length&&f.each(l,function(b,c){
c.src?f.ajax?f.ajax({
url:c.src,type:"GET",dataType:"script",async:!1,global:!1,"throws":!0
}):f.error("no ajax"):f.globalEval((c.text||c.textContent||c.innerHTML||"").replace(ud,
""));
c.parentNode&&c.parentNode.removeChild(c)
})
}return this
}
});
f.buildFragment=function(b,d,e){
var m,j,p,n=b[0];
return d=d||D,d=!d.nodeType&&d[0]||d,d=d.ownerDocument||d,1===b.length&&"string"==typeof n&&512>n.length&&d===D&&"<"===n.charAt(0)&&!sd.test(n)&&(f.support.checkClone||!hc.test(n))&&(f.support.html5Clone||!tb.test(n))&&(j=!0,m=f.fragments[n],p=m!==c),m||(m=d.createDocumentFragment(),f.clean(b,d,m,e),j&&(f.fragments[n]=p&&m)),{
fragment:m,cacheable:j
}
};
f.fragments={

};
f.each({
appendTo:"append",
prependTo:"prepend",insertBefore:"before",insertAfter:"after",replaceAll:"replaceWith"
},function(b,c){
f.fn[b]=function(d){
var e,m=0,j=[];
d=f(d);
var n=d.length;
e=1===this.length&&this[0].parentNode;
if((null==e||e&&11===e.nodeType&&1===e.childNodes.length)&&1===n)return d[c](this[0]),this;
for(;
m<n;
m++)e=(0<m?this.clone(!0):this).get(),f(d[m])[c](e),j=j.concat(e);
return this.pushStack(j,b,d.selector)
}
});
f.extend({
clone:function(b,c,d){
var e,m,j,n;
f.support.html5Clone||f.isXMLDoc(b)||!tb.test("<"+b.nodeName+
">")?n=b.cloneNode(!0):(ub.innerHTML=b.outerHTML,ub.removeChild(n=ub.firstChild));
if((!f.support.noCloneEvent||!f.support.noCloneChecked)&&(1===b.nodeType||11===b.nodeType)&&!f.isXMLDoc(b)){
z(b,n);
e=E(b);
m=E(n);
for(j=0;
e[j];
++j)m[j]&&z(e[j],m[j])
}if(c&&(s(b,n),d)){
e=E(b);
m=E(n);
for(j=0;
e[j];
++j)s(e[j],m[j])
}return n
},clean:function(b,c,d,e){
var m,j,n,q,l,r,C,u=c===D&&ic,s=[];
if(!c||"undefined"==typeof c.createDocumentFragment)c=D;
for(m=0;
null!=(n=b[m]);
m++)if("number"==typeof n&&(n+=""),n){
if("string"==
typeof n)if(qd.test(n)){
u=u||B(c);
r=c.createElement("div");
u.appendChild(r);
n=n.replace(fc,"<$1></$2>");
j=(gc.exec(n)||["",""])[1].toLowerCase();
q=T[j]||T._default;
l=q[0];
for(r.innerHTML=q[1]+n+q[2];
l--;
)r=r.lastChild;
if(!f.support.tbody){
l=pd.test(n);
q="table"===j&&!l?r.firstChild&&r.firstChild.childNodes:"<table>"===q[1]&&!l?r.childNodes:[];
for(j=q.length-1;
0<=j;
--j)f.nodeName(q[j],"tbody")&&!q[j].childNodes.length&&q[j].parentNode.removeChild(q[j])
}!f.support.leadingWhitespace&&sb.test(n)&&r.insertBefore(c.createTextNode(sb.exec(n)[0]),
r.firstChild);
n=r.childNodes;
r.parentNode.removeChild(r)
}else n=c.createTextNode(n);
n.nodeType?s.push(n):f.merge(s,n)
}r&&(n=r=u=null);
if(!f.support.appendChecked)for(m=0;
null!=(n=s[m]);
m++)f.nodeName(n,"input")?F(n):"undefined"!=typeof n.getElementsByTagName&&f.grep(n.getElementsByTagName("input"),F);
if(d){
b=function(b){
if(!b.type||td.test(b.type))return e?e.push(b.parentNode?b.parentNode.removeChild(b):b):d.appendChild(b)
};
for(m=0;
null!=(n=s[m]);
m++)if(!f.nodeName(n,"script")||!b(n))d.appendChild(n),
"undefined"!=typeof n.getElementsByTagName&&(C=f.grep(f.merge([],n.getElementsByTagName("script")),b),s.splice.apply(s,[m+1,0].concat(C)),m+=C.length)
}return s
},cleanData:function(b,c){
for(var d,e,m,j,n=0,q=f.expando,l=f.cache,r=f.support.deleteExpando,C=f.event.special;
null!=(m=b[n]);
n++)if(c||f.acceptData(m))if(d=(e=m[q])&&l[e]){
if(d.events)for(j in d.events)C[j]?f.event.remove(m,j):f.removeEvent(m,j,d.handle);
l[e]&&(delete l[e],r?delete m[q]:m.removeAttribute?m.removeAttribute(q):m[q]=null,f.deletedIds.push(e))
}
}
});

var Va,da;
f.uaMatch=function(b){
b=b.toLowerCase();
b=/(chrome)[ \/]([\w.]+)/.exec(b)||/(webkit)[ \/]([\w.]+)/.exec(b)||/(opera)(?:.*version|)[ \/]([\w.]+)/.exec(b)||/(msie) ([\w.]+)/.exec(b)||0>b.indexOf("compatible")&&/(mozilla)(?:.*? rv:([\w.]+)|)/.exec(b)||[];
return{
browser:b[1]||"",version:b[2]||"0"
}
};
Va=f.uaMatch(Ac.userAgent);
da={

};
Va.browser&&(da[Va.browser]=!0,da.version=Va.version);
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
var c=b(D);
return b
};
var P,la,ma,vb=/alpha\([^)]*\)/i,vd=/opacity=([^)]*)/,wd=/^(top|right|bottom|left)$/,xd=/^(none|table(?!-c[ea]).+)/,jc=/^margin/,wc=RegExp("^("+Fa+")(.*)$","i"),ya=RegExp("^("+Fa+")(?!px)[a-z%]+$","i"),yd=RegExp("^([-+])=("+Fa+")","i"),Ya={

},zd={
position:"absolute",
visibility:"hidden",display:"block"
},kc={
letterSpacing:0,fontWeight:400
},ea=["Top","Right","Bottom","Left"],Ab=["Webkit","O","Moz","ms"],Ad=f.fn.toggle;
f.fn.extend({
css:function(b,d){
return f.access(this,function(b,d,g){
return g!==c?f.style(b,d,g):f.css(b,d)
},b,d,1<arguments.length)
},show:function(){
return C(this,!0)
},hide:function(){
return C(this)
},toggle:function(b,c){
var d="boolean"==typeof b;
return f.isFunction(b)&&f.isFunction(c)?Ad.apply(this,arguments):this.each(function(){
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
},style:function(b,d,e,j){
if(b&&!(3===b.nodeType||8===b.nodeType||!b.style)){
var q,p,n,l=f.camelCase(d),r=b.style;
d=f.cssProps[l]||(f.cssProps[l]=m(r,l));
n=f.cssHooks[d]||f.cssHooks[l];
if(e===c)return n&&"get"in n&&(q=n.get(b,
!1,j))!==c?q:r[d];
p=typeof e;
"string"===p&&(q=yd.exec(e))&&(e=(q[1]+1)*q[2]+parseFloat(f.css(b,d)),p="number");
if(!(null==e||"number"===p&&isNaN(e)))if("number"===p&&!f.cssNumber[l]&&(e+="px"),!n||!("set"in n)||(e=n.set(b,e,j))!==c)try{
r[d]=e
}catch(C){

}
}
},css:function(b,d,e,j){
var q,p,n,l=f.camelCase(d);
return d=f.cssProps[l]||(f.cssProps[l]=m(b.style,l)),n=f.cssHooks[d]||f.cssHooks[l],n&&"get"in n&&(q=n.get(b,!0,j)),q===c&&(q=P(b,d)),"normal"===q&&d in kc&&(q=kc[d]),e||j!==c?(p=parseFloat(q),e||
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
var e,m,j,q,n=b.getComputedStyle(c,null),l=c.style;
return n&&(e=n[d],""===e&&!f.contains(c.ownerDocument,c)&&(e=f.style(c,d)),ya.test(e)&&jc.test(d)&&(m=l.width,j=l.minWidth,q=l.maxWidth,l.minWidth=l.maxWidth=l.width=e,e=n.width,l.width=m,l.minWidth=j,l.maxWidth=q)),e
}:D.documentElement.currentStyle&&(P=function(b,
c){
var d,f,e=b.currentStyle&&b.currentStyle[c],m=b.style;
return null==e&&m&&m[c]&&(e=m[c]),ya.test(e)&&!wd.test(c)&&(d=m.left,f=b.runtimeStyle&&b.runtimeStyle.left,f&&(b.runtimeStyle.left=b.currentStyle.left),m.left="fontSize"===c?"1em":e,e=m.pixelLeft+"px",m.left=d,f&&(b.runtimeStyle.left=f)),""===e?"auto":e
});
f.each(["height","width"],function(b,c){
f.cssHooks[c]={
get:function(b,d,e){
if(d)return 0===b.offsetWidth&&xd.test(P(b,"display"))?f.swap(b,zd,function(){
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
return vd.test((c&&b.currentStyle?b.currentStyle.filter:b.style.filter)||"")?0.01*parseFloat(RegExp.$1)+"":c?"1":""
},set:function(b,c){
var d=b.style,e=b.currentStyle,m=f.isNumeric(c)?"alpha(opacity="+100*c+")":"",j=e&&e.filter||d.filter||"";
d.zoom=1;
if(!(1<=c&&""===f.trim(j.replace(vb,""))&&d.removeAttribute&&(d.removeAttribute("filter"),e&&!e.filter)))d.filter=
vb.test(j)?j.replace(vb,m):j+" "+m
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
return ya.test(e)?f(b).position()[c]+"px":e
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
jc.test(b)||(f.cssHooks[b+c].set=M)
});
var Bd=/%20/g,xc=/\[\]$/,lc=/\r?\n/g,Cd=/^(?:color|date|datetime|datetime-local|email|hidden|month|number|password|range|search|tel|text|time|url|week)$/i,
Dd=/^(?:select|textarea)/i;
f.fn.extend({
serialize:function(){
return f.param(this.serializeArray())
},serializeArray:function(){
return this.map(function(){
return this.elements?f.makeArray(this.elements):this
}).filter(function(){
return this.name&&!this.disabled&&(this.checked||Dd.test(this.nodeName)||Cd.test(this.type))
}).map(function(b,c){
var d=f(this).val();
return null==d?null:f.isArray(d)?f.map(d,function(b){
return{
name:c.name,value:b.replace(lc,"\r\n")
}
}):{
name:c.name,value:d.replace(lc,"\r\n")
}
}).get()
}
});

f.param=function(b,d){
var e,m=[],j=function(b,c){
c=f.isFunction(c)?c():null==c?"":c;
m[m.length]=encodeURIComponent(b)+"="+encodeURIComponent(c)
};
d===c&&(d=f.ajaxSettings&&f.ajaxSettings.traditional);
if(f.isArray(b)||b.jquery&&!f.isPlainObject(b))f.each(b,function(){
j(this.name,this.value)
});
else for(e in b)za(e,b[e],d,j);
return m.join("&").replace(Bd,"+")
};
var pa,ka,Ed=/#.*$/,Fd=/^(.*?):[ \t]*([^\r\n]*)\r?$/mg,Gd=/^(?:GET|HEAD)$/,Hd=/^\/\//,mc=/\?/,Id=/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi,
Jd=/([?&])_=[^&]*/,nc=/^([\w\+\.\-]+:)(?:\/\/([^\/?#:]*)(?::(\d+)|)|)/,oc=f.fn.load,$a={

},pc={

},qc=["*/"]+["*"];
try{
ka=zc.href
}catch(Sd){
ka=D.createElement("a"),ka.href="",ka=ka.href
}pa=nc.exec(ka.toLowerCase())||[];
f.fn.load=function(b,d,e){
if("string"!=typeof b&&oc)return oc.apply(this,arguments);
if(!this.length)return this;
var m,j,q,n=this,l=b.indexOf(" ");
return 0<=l&&(m=b.slice(l,b.length),b=b.slice(0,l)),f.isFunction(d)?(e=d,d=c):d&&"object"==typeof d&&(j="POST"),f.ajax({
url:b,type:j,dataType:"html",
data:d,complete:function(b,c){
e&&n.each(e,q||[b.responseText,c,b])
}
}).done(function(b){
q=arguments;
n.html(m?f("<div>").append(b.replace(Id,"")).find(m):b)
}),this
};
f.each("ajaxStart ajaxStop ajaxComplete ajaxError ajaxSuccess ajaxSend".split(" "),function(b,c){
f.fn[c]=function(b){
return this.on(c,b)
}
});
f.each(["get","post"],function(b,d){
f[d]=function(b,e,m,j){
return f.isFunction(e)&&(j=j||m,m=e,e=c),f.ajax({
type:d,url:b,data:e,success:m,dataType:j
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
return c?Bb(b,f.ajaxSettings):(c=b,b=f.ajaxSettings),Bb(b,c),b
},ajaxSettings:{
url:ka,isLocal:/^(?:about|app|app\-storage|.+\-extension|file|res|widget):$/.test(pa[1]),global:!0,type:"GET",contentType:"application/x-www-form-urlencoded;
 charset=UTF-8",processData:!0,async:!0,accepts:{
xml:"application/xml, text/xml",html:"text/html",text:"text/plain",json:"application/json, text/javascript","*":qc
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
},ajaxPrefilter:J($a),ajaxTransport:J(pc),ajax:function(b,d){
function e(b,d,g,t){
var q,p,r,v,u,F=d;
if(2!==Q){
Q=2;
l&&clearTimeout(l);
n=c;
j=t||"";
I.readyState=0<b?4:0;
if(g){
v=s;
t=I;
var D,L,J,Za,ab=v.contents,G=v.dataTypes,K=v.responseFields;
for(L in K)L in g&&(t[K[L]]=g[L]);
for(;
"*"===G[0];
)G.shift(),
D===c&&(D=v.mimeType||t.getResponseHeader("content-type"));
if(D)for(L in ab)if(ab[L]&&ab[L].test(D)){
G.unshift(L);
break
}if(G[0]in g)J=G[0];
else{
for(L in g){
if(!G[0]||v.converters[L+" "+G[0]]){
J=L;
break
}Za||(Za=L)
}J=J||Za
}v=g=J?(J!==G[0]&&G.unshift(J),g[J]):void 0
}if(200<=b&&300>b||304===b)if(s.ifModified&&(u=I.getResponseHeader("Last-Modified"),u&&(f.lastModified[m]=u),u=I.getResponseHeader("Etag"),u&&(f.etag[m]=u)),304===b)F="notmodified",q=!0;
else{
var H;
a:{
q=s;
p=v;
var U,F=q.dataTypes.slice();
g=
F[0];
D={

};
L=0;
q.dataFilter&&(p=q.dataFilter(p,q.dataType));
if(F[1])for(H in q.converters)D[H.toLowerCase()]=q.converters[H];
for(;
r=F[++L];
)if("*"!==r){
if("*"!==g&&g!==r){
H=D[g+" "+r]||D["* "+r];
if(!H)for(U in D)if(u=U.split(" "),u[1]===r&&(H=D[g+" "+u[0]]||D["* "+u[0]])){
!0===H?H=D[U]:!0!==D[U]&&(r=u[0],F.splice(L--,0,r));
break
}if(!0!==H)if(H&&q["throws"])p=H(p);
else try{
p=H(p)
}catch(xa){
H={
state:"parsererror",error:H?xa:"No conversion from "+g+" to "+r
};
break a
}
}g=r
}H={
state:"success",data:p
}
}q=
H;
F=q.state;
p=q.data;
r=q.error;
q=!r
}else if(r=F,!F||b)F="error",0>b&&(b=0);
I.status=b;
I.statusText=(d||F)+"";
q?M.resolveWith(z,[p,F,I]):M.rejectWith(z,[I,F,r]);
I.statusCode(x);
x=c;
C&&B.trigger("ajax"+(q?"Success":"Error"),[I,s,q?p:r]);
E.fireWith(z,[I,F]);
C&&(B.trigger("ajaxComplete",[I,s]),--f.active||f.event.trigger("ajaxStop"))
}
}"object"==typeof b&&(d=b,b=c);
d=d||{

};
var m,j,q,n,l,r,C,u,s=f.ajaxSetup({

},d),z=s.context||s,B=z!==s&&(z.nodeType||z instanceof f)?f(z):f.event,M=f.Deferred(),E=f.Callbacks("once memory"),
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
return 2===Q?j:null
},getResponseHeader:function(b){
var d;
if(2===Q){
if(!q)for(q={

};
d=Fd.exec(j);
)q[d[1].toLowerCase()]=d[2];
d=q[b.toLowerCase()]
}return d===c?null:d
},overrideMimeType:function(b){
return Q||(s.mimeType=b),this
},abort:function(b){
return b=b||L,n&&n.abort(b),e(0,b),this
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
s.url=((b||s.url)+"").replace(Ed,"").replace(Hd,pa[1]+"//");
s.dataTypes=f.trim(s.dataType||"*").toLowerCase().split(fa);
null==s.crossDomain&&(r=nc.exec(s.url.toLowerCase())||!1,s.crossDomain=r&&r.join(":")+(r[3]?"":"http:"===r[1]?80:443)!==pa.join(":")+(pa[3]?"":"http:"===pa[1]?80:443));
s.data&&s.processData&&"string"!=typeof s.data&&(s.data=f.param(s.data,
s.traditional));
U($a,s,d,I);
if(2===Q)return I;
C=s.global;
s.type=s.type.toUpperCase();
s.hasContent=!Gd.test(s.type);
C&&0===f.active++&&f.event.trigger("ajaxStart");
if(!s.hasContent&&(s.data&&(s.url+=(mc.test(s.url)?"&":"?")+s.data,delete s.data),m=s.url,!1===s.cache)){
r=f.now();
var J=s.url.replace(Jd,"$1_="+r);
s.url=J+(J===s.url?(mc.test(s.url)?"&":"?")+"_="+r:"")
}(s.data&&s.hasContent&&!1!==s.contentType||d.contentType)&&I.setRequestHeader("Content-Type",s.contentType);
s.ifModified&&(m=m||s.url,f.lastModified[m]&&
I.setRequestHeader("If-Modified-Since",f.lastModified[m]),f.etag[m]&&I.setRequestHeader("If-None-Match",f.etag[m]));
I.setRequestHeader("Accept",s.dataTypes[0]&&s.accepts[s.dataTypes[0]]?s.accepts[s.dataTypes[0]]+("*"!==s.dataTypes[0]?", "+qc+";
 q=0.01":""):s.accepts["*"]);
for(u in s.headers)I.setRequestHeader(u,s.headers[u]);
if(!s.beforeSend||!1!==s.beforeSend.call(z,I,s)&&2!==Q){
L="abort";
for(u in{
success:1,error:1,complete:1
})I[u](s[u]);
if(n=U(pc,s,d,I)){
I.readyState=1;
C&&B.trigger("ajaxSend",[I,
s]);
s.async&&0<s.timeout&&(l=setTimeout(function(){
I.abort("timeout")
},s.timeout));
try{
Q=1,n.send(F,e)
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
var rc=[],Kd=/\?/,Wa=/(=)\?(?=&|$)|\?\?/,Ld=f.now();
f.ajaxSetup({
jsonp:"callback",jsonpCallback:function(){
var b=rc.pop()||f.expando+"_"+Ld++;
return this[b]=!0,b
}
});
f.ajaxPrefilter("json jsonp",function(d,g,e){
var m,j,q,n=d.data,l=d.url,r=!1!==d.jsonp,s=r&&Wa.test(l),C=r&&
!s&&"string"==typeof n&&!(d.contentType||"").indexOf("application/x-www-form-urlencoded")&&Wa.test(n);
if("jsonp"===d.dataTypes[0]||s||C)return m=d.jsonpCallback=f.isFunction(d.jsonpCallback)?d.jsonpCallback():d.jsonpCallback,j=b[m],s?d.url=l.replace(Wa,"$1"+m):C?d.data=n.replace(Wa,"$1"+m):r&&(d.url+=(Kd.test(l)?"&":"?")+d.jsonp+"="+m),d.converters["script json"]=function(){
return q||f.error(m+" was not called"),q[0]
},d.dataTypes[0]="json",b[m]=function(){
q=arguments
},e.always(function(){
b[m]=j;
d[m]&&
(d.jsonpCallback=g.jsonpCallback,rc.push(m));
q&&f.isFunction(j)&&j(q[0]);
q=j=c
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
send:function(e,m){
d=D.createElement("script");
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
var qa,wb=b.ActiveXObject?function(){
for(var b in qa)qa[b](0,
1)
}:!1,Md=0;
f.ajaxSettings.xhr=b.ActiveXObject?function(){
var c;
if(!(c=!this.isLocal&&Aa()))a:{
try{
c=new b.ActiveXObject("Microsoft.XMLHTTP");
break a
}catch(d){

}c=void 0
}return c
}:Aa;
var xb=f.ajaxSettings.xhr();
f.extend(f.support,{
ajax:!!xb,cors:!!xb&&"withCredentials"in xb
});
f.support.ajax&&f.ajaxTransport(function(d){
if(!d.crossDomain||f.support.cors){
var g;
return{
send:function(e,m){
var j,q,n=d.xhr();
d.username?n.open(d.type,d.url,d.async,d.username,d.password):n.open(d.type,d.url,d.async);
if(d.xhrFields)for(q in d.xhrFields)n[q]=
d.xhrFields[q];
d.mimeType&&n.overrideMimeType&&n.overrideMimeType(d.mimeType);
!d.crossDomain&&!e["X-Requested-With"]&&(e["X-Requested-With"]="XMLHttpRequest");
try{
for(q in e)n.setRequestHeader(q,e[q])
}catch(l){

}n.send(d.hasContent&&d.data||null);
g=function(b,e){
var q,l,r,p,s;
try{
if(g&&(e||4===n.readyState))if(g=c,j&&(n.onreadystatechange=f.noop,wb&&delete qa[j]),e)4!==n.readyState&&n.abort();
else{
q=n.status;
r=n.getAllResponseHeaders();
p={

};
(s=n.responseXML)&&s.documentElement&&(p.xml=s);
try{
p.text=
n.responseText
}catch(C){

}try{
l=n.statusText
}catch(v){
l=""
}!q&&d.isLocal&&!d.crossDomain?q=p.text?200:404:1223===q&&(q=204)
}
}catch(u){
e||m(-1,u)
}p&&m(q,l,p,r)
};
d.async?4===n.readyState?setTimeout(g,0):(j=++Md,wb&&(qa||(qa={

},f(b).unload(wb)),qa[j]=g),n.onreadystatechange=g):g()
},abort:function(){
g&&g(0,1)
}
}
}
});
var Ba,Xa,Nd=/^(?:toggle|show|hide)$/,Od=RegExp("^(?:([-+])=|)("+Fa+")([a-z%]*)$","i"),Pd=/queueHooks$/,Ca=[function(b,c,d){
var e,m,j,n,l,r,s=this,C=b.style,u={

},z=[],B=b.nodeType&&q(b);
d.queue||
(l=f._queueHooks(b,"fx"),null==l.unqueued&&(l.unqueued=0,r=l.empty.fire,l.empty.fire=function(){
l.unqueued||r()
}),l.unqueued++,s.always(function(){
s.always(function(){
l.unqueued--;
f.queue(b,"fx").length||l.empty.fire()
})
}));
1===b.nodeType&&("height"in c||"width"in c)&&(d.overflow=[C.overflow,C.overflowX,C.overflowY],"inline"===f.css(b,"display")&&"none"===f.css(b,"float")&&(!f.support.inlineBlockNeedsLayout||"inline"===xa(b.nodeName)?C.display="inline-block":C.zoom=1));
d.overflow&&(C.overflow="hidden",
f.support.shrinkWrapBlocks||s.done(function(){
C.overflow=d.overflow[0];
C.overflowX=d.overflow[1];
C.overflowY=d.overflow[2]
}));
for(e in c)m=c[e],Nd.exec(m)&&(delete c[e],m!==(B?"hide":"show")&&z.push(e));
if(m=z.length){
j=f._data(b,"fxshow")||f._data(b,"fxshow",{

});
B?f(b).show():s.done(function(){
f(b).hide()
});
s.done(function(){
var c;
f.removeData(b,"fxshow",!0);
for(c in u)f.style(b,c,u[c])
});
for(e=0;
e<m;
e++)c=z[e],n=s.createTween(c,B?j[c]:0),u[c]=j[c]||f.style(b,c),c in j||(j[c]=n.start,B&&(n.end=n.start,
n.start="width"===c||"height"===c?1:0))
}
}],sa={
"*":[function(b,c){
var d,e,m=this.createTween(b,c),j=Od.exec(c),n=m.cur(),q=+n||0,l=1,r=20;
if(j){
d=+j[2];
e=j[3]||(f.cssNumber[b]?"":"px");
if("px"!==e&&q){
q=f.css(m.elem,b,!0)||d||1;
do l=l||".5",q/=l,f.style(m.elem,b,q+e);
while(l!==(l=m.cur()/n)&&1!==l&&--r)
}m.unit=e;
m.start=q;
m.end=j[1]?q+(j[1]+1)*d:d
}return m
}]
};
f.Animation=f.extend(Cb,{
tweener:function(b,c){
f.isFunction(b)?(c=b,b=["*"]):b=b.split(" ");
for(var d,e=0,m=b.length;
e<m;
e++)d=b[e],sa[d]=sa[d]||
[],sa[d].unshift(c)
},prefilter:function(b,c){
c?Ca.unshift(b):Ca.push(b)
}
});
f.Tween=R;
R.prototype={
constructor:R,init:function(b,c,d,e,m,j){
this.elem=b;
this.prop=d;
this.easing=m||"swing";
this.options=c;
this.start=this.now=this.cur();
this.end=e;
this.unit=j||(f.cssNumber[d]?"":"px")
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
f.fn[c]=function(e,m,j){
return null==e||"boolean"==typeof e||!b&&f.isFunction(e)&&f.isFunction(m)?d.apply(this,arguments):this.animate(Da(c,!0),e,m,j)
}
});
f.fn.extend({
fadeTo:function(b,c,d,f){
return this.filter(q).css("opacity",
0).show().end().animate({
opacity:c
},b,d,f)
},animate:function(b,c,d,e){
var m=f.isEmptyObject(b),j=f.speed(c,d,e);
c=function(){
var c=Cb(this,f.extend({

},b),j);
m&&c.stop(!0)
};
return m||!1===j.queue?this.each(c):this.queue(j.queue,c)
},stop:function(b,d,e){
var m=function(b){
var c=b.stop;
delete b.stop;
c(e)
};
return"string"!=typeof b&&(e=d,d=b,b=c),d&&!1!==b&&this.queue(b||"fx",[]),this.each(function(){
var c=!0,d=null!=b&&b+"queueHooks",g=f.timers,j=f._data(this);
if(d)j[d]&&j[d].stop&&m(j[d]);
else for(d in j)j[d]&&
j[d].stop&&Pd.test(d)&&m(j[d]);
for(d=g.length;
d--;
)g[d].elem===this&&(null==b||g[d].queue===b)&&(g[d].anim.stop(e),c=!1,g.splice(d,1));
(c||!e)&&f.dequeue(this,b)
})
}
});
f.each({
slideDown:Da("show"),slideUp:Da("hide"),slideToggle:Da("toggle"),fadeIn:{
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
b()&&f.timers.push(b)&&!Xa&&(Xa=setInterval(f.fx.tick,f.fx.interval))
};
f.fx.interval=13;
f.fx.stop=function(){
clearInterval(Xa);
Xa=null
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
var sc=/^(?:body|html)$/i;
f.fn.offset=function(b){
if(arguments.length)return b===
c?this:this.each(function(c){
f.offset.setOffset(this,b,c)
});
var d,e,m,j,q,n,l,r={
top:0,left:0
},s=this[0],C=s&&s.ownerDocument;
if(C)return(e=C.body)===s?f.offset.bodyOffset(s):(d=C.documentElement,f.contains(d,s)?("undefined"!=typeof s.getBoundingClientRect&&(r=s.getBoundingClientRect()),m=Db(C),j=d.clientTop||e.clientTop||0,q=d.clientLeft||e.clientLeft||0,n=m.pageYOffset||d.scrollTop,l=m.pageXOffset||d.scrollLeft,{
top:r.top+n-j,left:r.left+l-q
}):r)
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
var m=f(b),j=m.offset(),n=f.css(b,"top"),q=f.css(b,"left"),l={

},r={

},s,C;
("absolute"===e||"fixed"===e)&&-1<f.inArray("auto",[n,q])?(r=m.position(),s=r.top,C=r.left):(s=parseFloat(n)||0,C=parseFloat(q)||0);
f.isFunction(c)&&(c=c.call(b,d,j));
null!=
c.top&&(l.top=c.top-j.top+s);
null!=c.left&&(l.left=c.left-j.left+C);
"using"in c?c.using.call(b,l):m.css(l)
}
};
f.fn.extend({
position:function(){
if(this[0]){
var b=this[0],c=this.offsetParent(),d=this.offset(),e=sc.test(c[0].nodeName)?{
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
b&&!sc.test(b.nodeName)&&"static"===f.css(b,"position");
)b=b.offsetParent;
return b||D.body
})
}
});
f.each({
scrollLeft:"pageXOffset",scrollTop:"pageYOffset"
},function(b,d){
var e=/Y/.test(d);
f.fn[b]=function(m){
return f.access(this,function(b,m,j){
var q=Db(b);
if(j===c)return q?d in q?q[d]:q.document.documentElement[m]:b[m];
q?q.scrollTo(e?f(q).scrollLeft():j,e?j:f(q).scrollTop()):b[m]=j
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
f.fn[m]=function(m,j){
var q=arguments.length&&(e||"boolean"!=typeof m),l=e||(!0===m||!0===j?"margin":"border");
return f.access(this,function(d,e,g){
var m;
return f.isWindow(d)?d.document.documentElement["client"+b]:9===d.nodeType?(m=d.documentElement,Math.max(d.body["scroll"+b],m["scroll"+b],d.body["offset"+b],m["offset"+b],m["client"+b])):g===c?f.css(d,e,g,l):f.style(d,e,g,l)
},d,q?m:c,q,null)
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
var c,d=this.settings.flashMediaElement,e,j={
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
j.movie=d+"?x="+(Date.now?Date.now():+new Date);
j.flashvars=b.join("&amp;
");
for(e in j)b=document.createElement("param"),b.setAttribute("name",e),b.setAttribute("value",j[e]),l.appendChild(b);
c.outerHTML=l.outerHTML;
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
for(e in j)c.setAttribute(e,j[e]);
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
for(var j in d)if(e>=d[j].start&&e<=
d[j].end){
b=j;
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
d,e,j=0,l=c.length;
j<l;
j++)if(e=c[j].e,c[j].m.length&&"object"===typeof c[j].m)for(var x=0,r=c[j].m.length;
x<r;
x++)if(d=c[j].m[x],""!==b.canPlayType(d)){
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
}catch(u){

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
var e=b[c],j=e.match(/\.([^\.]*)$/)[1];

if(j&&this.codecs[j])return e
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
}catch(j){
d=!1
}if(!d)if("undefined"!==typeof Audio)try{
new Audio
}catch(l){
e=!0
}else e=!0;
if(d){
var x="undefined"===typeof c.createGain?c.createGainNode():c.createGain();
x.gain.value=1;
x.connect(c.destination)
}var r=function(b){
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
r.prototype={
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
var e=c.createBuffer(1,1,22050),j=c.createBufferSource();
j.buffer=e;
j.connect(c.destination);
"undefined"===typeof j.start?
j.noteOn(0):j.start(0);
setTimeout(function(){
if(j.playbackState===j.PLAYING_STATE||j.playbackState===j.FINISHED_STATE)b._iOSEnabled=!0,b.iOSAutoEnable=!1,window.removeEventListener("touchend",d,!1)
},0)
};
window.addEventListener("touchend",d,!1);
return b
}
}
};
var u=null,B={

};
e||(u=new Audio,B={
mp3:!!u.canPlayType("audio/mpeg;
").replace(/^no$/,""),opus:!!u.canPlayType('audio/ogg;
 codecs="opus"').replace(/^no$/,""),ogg:!!u.canPlayType('audio/ogg;
 codecs="vorbis"').replace(/^no$/,""),wav:!!u.canPlayType('audio/wav;
 codecs="1"').replace(/^no$/,
""),aac:!!u.canPlayType("audio/aac;
").replace(/^no$/,""),m4a:!!(u.canPlayType("audio/x-m4a;
")||u.canPlayType("audio/m4a;
")||u.canPlayType("audio/aac;
")).replace(/^no$/,""),mp4:!!(u.canPlayType("audio/x-mp4;
")||u.canPlayType("audio/mp4;
")||u.canPlayType("audio/aac;
")).replace(/^no$/,""),weba:!!u.canPlayType('audio/webm;
 codecs="vorbis"').replace(/^no$/,"")
});
var s=new r(B),z=function(b){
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
z.prototype={
load:function(){
var c=this,d=null;
if(e)c.on("loaderror",Error("No audio support."));
else{
for(var j=0;
j<c._urls.length;
j++){
var l,u;
if(c._format)l=c._format;
else if(u=c._urls[j],(l=/^data:audio\/([^;
,]+);
/i.exec(u))||(l=/\.([^.]+)$/.exec(u.split("?",1)[0])),l)l=l[1].toLowerCase();
else{
c.on("loaderror",Error("Could not extract format from passed URLs, please add format parameter."));

return
}if(B[l]){
d=c._urls[j];
break
}
}if(d){
c._src=d;
if(c._webAudio){
var z=d;
if(z in b)c._duration=b[z].duration,F(c);
else if(/^data:[^;
]+;
base64,/.test(z)){
d=atob(z.split(",")[1]);
j=new Uint8Array(d.length);
for(l=0;
l<d.length;
++l)j[l]=d.charCodeAt(l);
E(j.buffer,c,z)
}else{
var x=new XMLHttpRequest;
x.open("GET",z,!0);
x.responseType="arraybuffer";
x.onload=function(){
E(x.response,c,z)
};
x.onerror=function(){
c._webAudio&&(c._buffer=!0,c._webAudio=!1,c._audioNode=[],delete c._gainNode,delete b[z],c.load())
};

try{
x.send()
}catch(za){
x.onerror()
}
}
}else{
var J=new Audio;
J.addEventListener("error",function(){
J.error&&4===J.error.code&&(r.noAudio=!0);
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
var j=this;
"function"===typeof d&&(e=d);
if(!d||"function"===typeof d)d="_default";
if(!j._loaded)return j.on("load",function(){
j.play(d,e)
}),j;
if(!j._sprite[d])return"function"===typeof e&&e(),j;
j._inactiveNode(function(l){
l._sprite=
d;
var r=0<l._pos?l._pos:j._sprite[d][0]/1E3,u=0;
j._webAudio?(u=j._sprite[d][1]/1E3-l._pos,0<l._pos&&(r=j._sprite[d][0]/1E3+r)):u=j._sprite[d][1]/1E3-(r-j._sprite[d][0]/1E3);
var z=!(!j._loop&&!j._sprite[d][2]),B="string"===typeof e?e:Math.round(Date.now()*Math.random())+"",E;
E=setTimeout(function(){
!j._webAudio&&z&&j.stop(B).play(d,B);
j._webAudio&&!z&&(j._nodeById(B).paused=!0,j._nodeById(B)._pos=0,j._clearEndTimer(B));
!j._webAudio&&!z&&j.stop(B);
j.on("end",B)
},1E3*(u/j._rate));
j._onendTimer.push({
timer:E,
id:B
});
if(j._webAudio){
E=j._sprite[d][0]/1E3;
var x=j._sprite[d][1]/1E3;
l.id=B;
l.paused=!1;
E=[z,E,x];
x=j._nodeById(B);
x.bufferSource=c.createBufferSource();
x.bufferSource.buffer=b[j._src];
x.bufferSource.connect(x.panner);
x.bufferSource.loop=E[0];
E[0]&&(x.bufferSource.loopStart=E[1],x.bufferSource.loopEnd=E[1]+E[2]);
x.bufferSource.playbackRate.value=j._rate;
j._playStart=c.currentTime;
l.gain.value=j._volume;
"undefined"===typeof l.bufferSource.start?z?l.bufferSource.noteGrainOn(0,r,86400):l.bufferSource.noteGrainOn(0,
r,u):z?l.bufferSource.start(0,r,86400):l.bufferSource.start(0,r,u)
}else if(4===l.readyState||!l.readyState&&navigator.isCocoonJS)l.readyState=4,l.id=B,l.currentTime=r,l.muted=s._muted||l.muted,l.volume=j._volume*s.volume(),setTimeout(function(){
l.play()
},0);
else{
j._clearEndTimer(B);
var F=d,Aa=e,ra=function(){
j.play(F,Aa);
l.removeEventListener("canplaythrough",ra,!1)
};
l.addEventListener("canplaythrough",ra,!1);
return j
}j.on("play");
"function"===typeof e&&e(B);
return j
});
return j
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
var j=d?e._nodeById(d):e._activeNode();
if(j)return 0<=b?(e.pause(d),j._pos=b,e.play(j._sprite,d),e):e._webAudio?j._pos+(c.currentTime-e._playStart):j.currentTime;
if(0<=b)return e;
for(j=0;
j<e._audioNode.length;
j++)if(e._audioNode[j].paused&&4===e._audioNode[j].readyState)return e._webAudio?e._audioNode[j]._pos:e._audioNode[j].currentTime
},pos3d:function(b,c,d,e){
var j=this;
c="undefined"===
typeof c||!c?0:c;
d="undefined"===typeof d||!d?-0.5:d;
if(!j._loaded)return j.on("play",function(){
j.pos3d(b,c,d,e)
}),j;
if(0<=b||0>b){
if(j._webAudio){
var l=e?j._nodeById(e):j._activeNode();
l&&(j._pos3d=[b,c,d],l.panner.setPosition(b,c,d),l.panner.panningModel=j._model||"HRTF")
}
}else return j._pos3d;
return j
},fade:function(b,c,d,e,j){
var l=this,r=Math.abs(b-c),s=b>c?"down":"up",r=r/0.01,u=d/r;
if(!l._loaded)return l.on("load",function(){
l.fade(b,c,d,e,j)
}),l;
l.volume(b,j);
for(var z=1;
z<=r;
z++)(function(){
var b=
Math.round(1E3*(l._volume+("up"===s?0.01:-0.01)*z))/1E3;
setTimeout(function(){
l.volume(b,j);
b===c&&e&&e()
},u*z)
})()
},fadeIn:function(b,c,d){
return this.volume(0).play().fade(0,b,c,d)
},fadeOut:function(b,c,d,e){
var j=this;
return j.fade(j._volume,b,c,function(){
d&&d();
j.pause(e);
j.on("end")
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
var j=navigator.isCocoonJS?"canplaythrough":"loadedmetadata",l=function(){
e.removeEventListener(j,l,!1);
b(e)
};
e.addEventListener(j,l,!1)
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

if(d)var E=function(d,e,j){
c.decodeAudioData(d,function(c){
c&&(b[j]=c,F(e,c))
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
Howler:s,Howl:z
}
});
"undefined"!==typeof exports&&(exports.Howler=s,exports.Howl=z);
"undefined"!==typeof window&&(window.Howler=
s,window.Howl=z)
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

},j=function(){
return d.apply(this instanceof e&&b?
this:b,c.concat(Array.prototype.slice.call(arguments)))
};
e.prototype=this.prototype;
j.prototype=new e;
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
},getImagePixels:function(b,c,d,e,j){
var l=ig.$new("canvas");
l.width=b.width;
l.height=b.height;
var x=l.getContext("2d");
ig.System.SCALE.CRISP(l,x);
var m=ig.getVendorAttribute(x,"backingStorePixelRatio")||1;
ig.normalizeVendorAttribute(x,"getImageDataHD");
var q=b.width/m,C=b.height/m;
l.width=Math.ceil(q);
l.height=Math.ceil(C);
x.drawImage(b,0,0,q,C);
return 1===m?x.getImageData(c,d,e,j):x.getImageDataHD(c,d,e,j)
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
for(var d=ig._loadQueue[c],e=!0,j=0;
j<d.requires.length;
j++){
var l=d.requires[j];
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
for(j=0;
j<l.length;
j++)d=ig.modules[l[j]],(!d||!d.loaded)&&e.push(l[j]);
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
b.ig.setAnimation=function(e,j){
var l=c++;
d[l]=!0;
var s=function(){
d[l]&&(b.requestAnimationFrame(s,j),e())
};
b.requestAnimationFrame(s,j);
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
var e=!1,j=/xyz/.test(function(){
xyz
})?/\bparent\b/:/.*/,l=0;
b.ig.Class=function(){

};
var x=function(b){
var c=this.prototype,d={

},e;
for(e in b)"function"==
typeof b[e]&&"function"==typeof c[e]&&j.test(b[e])?(d[e]=c[e],c[e]=function(b,c){
return function(){
var e=this.parent;
this.parent=d[b];
var j=c.apply(this,arguments);
this.parent=e;
return j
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
}var B=this.prototype;
e=!0;

var s=new this;
e=!1;
for(var z in c)s[z]="function"==typeof c[z]&&"function"==typeof B[z]&&j.test(c[z])?function(b,c){
return function(){
var d=this.parent;
this.parent=B[b];
var e=c.apply(this,arguments);
this.parent=d;
return e
}
}(z,c[z]):c[z];
d.prototype=s;
d.prototype.constructor=d;
d.extend=b.ig.Class.extend;
d.inject=x;
d.classId=s.classId=++l;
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
this.height),d=this.width*b,e=this.height*b,j=ig.$new("canvas");
j.width=d;
j.height=e;
for(var l=j.getContext("2d"),x=l.getImageData(0,0,d,e),r=0;
r<e;
r++)for(var u=0;
u<d;
u++){
var B=4*(Math.floor(r/b)*this.width+Math.floor(u/b)),s=4*(r*d+u);
x.data[s]=c.data[B];
x.data[s+1]=c.data[B+1];
x.data[s+2]=c.data[B+2];
x.data[s+3]=c.data[B+3]
}l.putImageData(x,0,0);
this.data=j
},draw:function(b,c,d,e,j,l){
if(this.loaded){
var x=ig.system.scale;
j=(j?j:this.width)*x;
l=(l?l:this.height)*x;
ig.system.context.drawImage(this.data,
d?d*x:0,e?e*x:0,j,l,ig.system.getDrawPos(b),ig.system.getDrawPos(c),j,l);
ig.Image.drawCount++
}
},drawTile:function(b,c,d,e,j,l,x){
j=j?j:e;
if(this.loaded&&!(e>this.width||j>this.height)){
var r=ig.system.scale,u=Math.floor(e*r),B=Math.floor(j*r),s=l?-1:1,z=x?-1:1;
if(l||x)ig.system.context.save(),ig.system.context.scale(s,z);
ig.system.context.drawImage(this.data,Math.floor(d*e)%this.width*r,Math.floor(d*e/this.width)*j*r,u,B,ig.system.getDrawPos(b)*s-(l?u:0),ig.system.getDrawPos(c)*z-(x?B:0),u,B);
(l||
x)&&ig.system.context.restore();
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
for(var j=this.height+this.lineSpacing,l=0;
l<b.length;
l++)this.draw(b[l],c,d+l*j,e)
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
var e=ig.system.scale,j=this.widthMap[b]*e,l=(this.height-2)*e;
ig.system.context.drawImage(this.data,this.indices[b]*e,0,j,l,ig.system.getDrawPos(c),ig.system.getDrawPos(d),j,l);
return this.widthMap[b]+this.letterSpacing
},_loadMetrics:function(b){
this.height=b.height-1;
this.widthMap=[];
this.indices=
[];
for(var c=ig.getImagePixels(b,0,b.height-1,b.width,1),d=0,e=0,j=0;
j<b.width;
j++){
var l=4*j+3;
127<c.data[l]?e++:128>c.data[l]&&e&&(this.widthMap.push(e),this.indices.push(j-e),d++,e=0)
}this.widthMap.push(e);
this.indices.push(j-e)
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
var j=new Audio(e);
j.load();
this.clips[b].push(j)
}return this.clips[b][0]
}var l=new Audio(e);
d&&(l.addEventListener("canplaythrough",function r(c){
l.removeEventListener("canplaythrough",r,!1);
d(b,!0,c)
},!1),l.addEventListener("error",function(c){
d(b,!1,c)
},!1));
l.preload="auto";
l.load();
this.clips[b]=[l];
if(c)for(c=1;
c<ig.Sound.channels;
c++)j=new Audio(e),j.load(),this.clips[b].push(j);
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
fps:30,width:320,height:240,realWidth:320,realHeight:240,scale:1,tick:0,animationId:0,newGameClass:null,running:!1,delegate:null,clock:null,canvas:null,context:null,init:function(b,c,d,e,j){
this.fps=c;
this.clock=new ig.Timer;
this.canvas=ig.$(b);
this.resize(d,e,j);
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
ig.main=function(b,c,d,e,j,l,x){
ig.system=new ig.System(b,d,e,j,l||1);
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
var j=0;
d==b&&Math.abs(d.vel.y-c.vel.y)<d.minBounceVelocity&&(d.standing=!0,j=c.vel.x*ig.system.tick);
b=ig.game.collisionMap.trace(d.pos.x,d.pos.y,j,d==b?-e:e,d.size.x,d.size.y);
d.pos.y=b.pos.y;
d.pos.x=b.pos.x
}else ig.game.gravity&&(c.standing||0<b.vel.y)?(d=ig.game.collisionMap.trace(b.pos.x,b.pos.y,0,-(b.pos.y+b.size.y-c.pos.y),b.size.x,b.size.y),b.pos.y=d.pos.y,0<b.bounciness&&
b.vel.y>b.minBounceVelocity?b.vel.y*=-b.bounciness:(b.standing=!0,b.vel.y=0)):(d=(b.vel.y-c.vel.y)/2,b.vel.y=-d,c.vel.y=d,j=c.vel.x*ig.system.tick,d=ig.game.collisionMap.trace(b.pos.x,b.pos.y,j,-e/2,b.size.x,b.size.y),b.pos.y=d.pos.y,b=ig.game.collisionMap.trace(c.pos.x,c.pos.y,0,e/2,c.size.x,c.size.y),c.pos.y=b.pos.y)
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
lastSlope:1,tiledef:null,init:function(b,c,j){
this.parent(b,c);
this.tiledef=j||ig.CollisionMap.defaultTileDef;
for(var l in this.tiledef)l|0>this.lastSlope&&(this.lastSlope=l|0)
},trace:function(b,c,j,l,x,r){
var u={
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:b,y:c
},tile:{
x:0,y:0
}
},B=Math.ceil(Math.max(Math.abs(j),Math.abs(l))/this.tilesize);
if(1<B)for(var s=j/B,z=l/B,E=0;
E<B&&(s||z)&&!(this._traceStep(u,
b,c,s,z,x,r,j,l,E),b=u.pos.x,c=u.pos.y,u.collision.x&&(j=s=0),u.collision.y&&(l=z=0),u.collision.slope);
E++);
else this._traceStep(u,b,c,j,l,x,r,j,l,0);
return u
},_traceStep:function(b,c,j,l,x,r,u,B,s,z){
b.pos.x+=l;
b.pos.y+=x;
var E=0;
if(l){
var F=0<l?r:0,m=0>l?this.tilesize:0,E=Math.max(Math.floor(j/this.tilesize),0),q=Math.min(Math.ceil((j+u)/this.tilesize),this.height);
l=Math.floor((b.pos.x+F)/this.tilesize);
var C=Math.floor((c+F)/this.tilesize);
if(0<z||l==C||0>C||C>=this.width)C=-1;
if(0<=l&&l<this.width)for(var M=
E;
M<q&&!(-1!=C&&(E=this.data[M][C],1<E&&E<=this.lastSlope&&this._checkTileDef(b,E,c,j,B,s,r,u,C,M)));
M++)if(E=this.data[M][l],1==E||E>this.lastSlope||1<E&&this._checkTileDef(b,E,c,j,B,s,r,u,l,M)){
if(1<E&&E<=this.lastSlope&&b.collision.slope)break;
b.collision.x=!0;
b.tile.x=E;
c=b.pos.x=l*this.tilesize-F+m;
B=0;
break
}
}if(x){
F=0<x?u:0;
x=0>x?this.tilesize:0;
E=Math.max(Math.floor(b.pos.x/this.tilesize),0);
m=Math.min(Math.ceil((b.pos.x+r)/this.tilesize),this.width);
M=Math.floor((b.pos.y+F)/this.tilesize);

q=Math.floor((j+F)/this.tilesize);
if(0<z||M==q||0>q||q>=this.height)q=-1;
if(0<=M&&M<this.height)for(l=E;
l<m&&!(-1!=q&&(E=this.data[q][l],1<E&&E<=this.lastSlope&&this._checkTileDef(b,E,c,j,B,s,r,u,l,q)));
l++)if(E=this.data[M][l],1==E||E>this.lastSlope||1<E&&this._checkTileDef(b,E,c,j,B,s,r,u,l,M)){
if(1<E&&E<=this.lastSlope&&b.collision.slope)break;
b.collision.y=!0;
b.tile.y=E;
b.pos.y=M*this.tilesize-F+x;
break
}
}
},_checkTileDef:function(b,c,j,l,x,r,u,B,s,z){
var E=this.tiledef[c];
if(!E)return!1;
c=(E[2]-
E[0])*this.tilesize;
var F=(E[3]-E[1])*this.tilesize,m=E[4];
u=j+x+(0>F?u:0)-(s+E[0])*this.tilesize;
B=l+r+(0<c?B:0)-(z+E[1])*this.tilesize;
if(0<c*B-F*u){
if(0>x*-F+r*c)return m;
s=Math.sqrt(c*c+F*F);
z=F/s;
s=-c/s;
var q=u*z+B*s,E=z*q,q=s*q;
if(E*E+q*q>=x*x+r*r)return m||0.5>c*(B-r)-F*(u-x);
b.pos.x=j+x-E;
b.pos.y=l+r-q;
b.collision.slope={
x:c,y:F,nx:z,ny:s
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
trace:function(b,c,j,l){
return{
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:b+j,y:c+l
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
for(var j=0;
j<e;
j++){
this.preRenderedChunks[j]=[];
for(var l=0;
l<d;
l++)this.preRenderedChunks[j][l]=this.preRenderChunk(l,j,l==d-1?b-l*this.chunkSize:this.chunkSize,j==e-1?
c-j*this.chunkSize:this.chunkSize)
}
},preRenderChunk:function(b,c,d,e){
var j=d/this.tilesize/ig.system.scale+1,l=e/this.tilesize/ig.system.scale+1,x=b*this.chunkSize/ig.system.scale%this.tilesize,r=c*this.chunkSize/ig.system.scale%this.tilesize;
b=Math.floor(b*this.chunkSize/this.tilesize/ig.system.scale);
c=Math.floor(c*this.chunkSize/this.tilesize/ig.system.scale);
var u=ig.$new("canvas");
u.width=d;
u.height=e;
u.retinaResolutionEnabled=!1;
e=u.getContext("2d");
ig.System.scaleMode(u,e);
d=ig.system.context;

ig.system.context=e;
for(e=0;
e<j;
e++)for(var B=0;
B<l;
B++)if(e+b<this.width&&B+c<this.height){
var s=this.data[B+c][e+b];
s&&this.tiles.drawTile(e*this.tilesize-x,B*this.tilesize-r,s-1,this.tilesize)
}ig.system.context=d;
return u
},draw:function(){
this.tiles.loaded&&this.enabled&&(this.preRender?this.drawPreRendered():this.drawTiled())
},drawPreRendered:function(){
this.preRenderedChunks||this.preRenderMapToChunks();
var b=ig.system.getDrawPos(this.scroll.x),c=ig.system.getDrawPos(this.scroll.y);
if(this.repeat)var d=
this.width*this.tilesize*ig.system.scale,b=(b%d+d)%d,d=this.height*this.tilesize*ig.system.scale,c=(c%d+d)%d;
var d=Math.max(Math.floor(b/this.chunkSize),0),e=Math.max(Math.floor(c/this.chunkSize),0),j=Math.ceil((b+ig.system.realWidth)/this.chunkSize),l=Math.ceil((c+ig.system.realHeight)/this.chunkSize),x=this.preRenderedChunks[0].length,r=this.preRenderedChunks.length;
this.repeat||(j=Math.min(j,x),l=Math.min(l,r));
for(var u=0;
e<l;
e++){
for(var B=0,s=d;
s<j;
s++){
var z=this.preRenderedChunks[e%r][s%x],
E=-b+s*this.chunkSize-B,F=-c+e*this.chunkSize-u;
ig.system.context.drawImage(z,E,F);
ig.Image.drawCount++;
this.debugChunks&&(ig.system.context.strokeStyle="#f0f",ig.system.context.strokeRect(E,F,this.chunkSize,this.chunkSize));
this.repeat&&z.width<this.chunkSize&&E+z.width<ig.system.realWidth&&(B+=this.chunkSize-z.width,j++)
}this.repeat&&z.height<this.chunkSize&&F+z.height<ig.system.realHeight&&(u+=this.chunkSize-z.height,l++)
}
},drawTiled:function(){
for(var b=0,c=null,d=(this.scroll.x/this.tilesize).toInt(),
e=(this.scroll.y/this.tilesize).toInt(),j=this.scroll.x%this.tilesize,l=this.scroll.y%this.tilesize,x=-j-this.tilesize,j=ig.system.width+this.tilesize-j,r=ig.system.height+this.tilesize-l,u=-1,l=-l-this.tilesize;
l<r;
u++,l+=this.tilesize){
var B=u+e;
if(B>=this.height||0>B){
if(!this.repeat)continue;
B=(B%this.height+this.height)%this.height
}for(var s=-1,z=x;
z<j;
s++,z+=this.tilesize){
b=s+d;
if(b>=this.width||0>b){
if(!this.repeat)continue;
b=(b%this.width+this.width)%this.width
}if(b=this.data[B][b])(c=this.anims[b-
1])?c.draw(z,l):this.tiles.drawTile(z,l,b-1,this.tilesize)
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
var j="string"===typeof b?ig.global[b]:b;
if(!j)throw"Can't spawn entity of type "+b;
b=new j(c,d,e||{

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

},j=Math.floor(d.pos.y/this.cellSize),l=Math.floor((d.pos.x+d.size.x)/this.cellSize)+1,x=Math.floor((d.pos.y+d.size.y)/this.cellSize)+1,r=Math.floor(d.pos.x/this.cellSize);
r<l;
r++)for(var u=j;
u<x;
u++)if(b[r])if(b[r][u]){
for(var B=b[r][u],s=0;
s<B.length;
s++)d.touches(B[s])&&!e[B[s].id]&&(e[B[s].id]=!0,ig.Entity.checkPair(d,B[s]));
B.push(d)
}else b[r][u]=[d];
else b[r]={

},b[r][u]=[d]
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
var j=b.style.visibility;
c="width:"+c.toFixed(2)+"px;
 height:"+d.toFixed(2)+"px;
 left: "+e.toFixed(2)+"px;
";
this.attr(b,"style",c);
b.style.visibility=j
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
case "mobile":console.log("Serving Mobile Version...");
ig.ua.mobile=!0;
break;
case "desktop":console.log("Serving Desktop Version...");
ig.ua.mobile=!1;
break;
default:console.log("Serving Universal Version...")
}else console.log("Serving Universal Version...")
},forcedDeviceRotation:function(){
var b=
this.getQueryVariable("force-rotate");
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
d),c=ig.domHandler.getElementById("#"+d+"-Box"),e=(window.innerWidth-this.adsToResize[d]["box-width"])/2+"px",j=(window.innerHeight-this.adsToResize[d]["box-height"])/2+"px";
b&&ig.domHandler.css(b,{
width:window.innerWidth,height:window.innerHeight
});
c&&ig.domHandler.css(c,{
left:e,top:j
})
}for(d in this.dynamicClickableEntityDivs){
c=Math.min(ig.sizeHandler.scaleRatioMultiplier.x,ig.sizeHandler.scaleRatioMultiplier.y);
b=ig.domHandler.getElementById("#"+d);
if(ig.ua.mobile)var l=this.dynamicClickableEntityDivs[d].entity_pos_x,
x=this.dynamicClickableEntityDivs[d].entity_pos_y,j=this.dynamicClickableEntityDivs[d].width,e=this.dynamicClickableEntityDivs[d].height,r=Math.floor(l*this.scaleRatioMultiplier.x)+"px",x=Math.floor(x*this.scaleRatioMultiplier.y)+"px",j=Math.floor(j*this.scaleRatioMultiplier.x)+"px",c=Math.floor(e*this.scaleRatioMultiplier.y)+"px";
else var e=ig.domHandler.getElementById("#canvas"),e=ig.domHandler.getOffsets(e),r=e.left,u=e.top,l=this.dynamicClickableEntityDivs[d].entity_pos_x,x=this.dynamicClickableEntityDivs[d].entity_pos_y,
j=this.dynamicClickableEntityDivs[d].width,e=this.dynamicClickableEntityDivs[d].height,r=Math.floor(r+l*c)+"px",x=Math.floor(u+x*c)+"px",j=Math.floor(j*c)+"px",c=Math.floor(e*c)+"px";
ig.domHandler.css(b,{
"float":"left",position:"absolute",left:r,top:x,width:j,height:c,"z-index":3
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
var c=ig.domHandler.getElementById("#"+b),d=ig.domHandler.getElementById("#"+b+"-Box"),e=(window.innerWidth-this.adsToResize[b]["box-width"])/2+"px",j=(window.innerHeight-this.adsToResize[b]["box-height"])/2+"px";
c&&ig.domHandler.css(c,{
width:window.innerWidth,
height:window.innerHeight
});
d&&ig.domHandler.css(d,{
left:e,top:j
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
for(var j in b){
this.soundList[j]=j;
c=b[j].path;
b=c+"."+ig.Sound.FORMAT.MP3.ext;
var l=c+"."+ig.Sound.FORMAT.OGG.ext;
ig.ua.mobile?ig.ua.iOS&&
(l=b):(c=navigator.userAgent.toLowerCase(),-1!=c.indexOf("safari")&&-1>=c.indexOf("chrome")&&(l=b));
var x=new XMLHttpRequest;
x.open("GET",l,!0);
x.responseType="arraybuffer";
x.onload=function(){
this.webaudio.context.decodeAudioData(x.response,function(b){
this.webaudio.buffer=b;
this.webaudio.source_loop={

};
this.bgmPlaying?this.play():this.stop()
}.bind(this),function(){
console.log('Error decoding audio "'+l+'".')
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
var e=b[d].path,c=e+"."+ig.Sound.FORMAT.OGG.ext,e=e+"."+ig.Sound.FORMAT.MP3.ext,j=null;
this.codecs[ig.Sound.FORMAT.OGG.ext.toLowerCase()]?j=c:this.codecs[ig.Sound.FORMAT.MP3.ext.toLowerCase()]&&(j=e);
if(j){
ig.ua.mobile?ig.ua.iOS&&(j=e):(b=navigator.userAgent.toLowerCase(),-1!=b.indexOf("safari")&&-1>=b.indexOf("chrome")&&(j=e));
this.audio.addEventListener("error",function(){
this.audio.error&&
4===this.audio.error.code&&(this.isSupported=!1)
},!1);
this.audio.src=j;
this.audio._pos=0;
this.audio.preload="auto";
this.audio.volume=this._volume;
this.inactiveAudio=new Audio;
this.inactiveAudio.src=j;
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
},click:{
path:"media/audio/sfx/click"
},select:{
path:"media/audio/sfx/select"
},release:{
path:"media/audio/sfx/release"
},slide:{
path:"media/audio/sfx/slide"
},correct:{
path:"media/audio/sfx/correct"
}
},bgm:{
background:{
path:"media/audio/bgm",
startOgg:0,endOgg:16.992,startMp3:0,endMp3:16.992
}
}
})
});
ig.baked=!0;

ig.module("plugins.audio.sound-handler").requires("plugins.audio.impact-music-player","plugins.audio.impact-sound-player","plugins.audio.howler-player","plugins.audio.howler-music-player","plugins.audio.jukebox-player","plugins.audio.webaudio-music-player","plugins.audio.sound-info").defines(function(){
ig.SoundHandler=ig.Class.extend({
bgmPlayer:null,sfxPlayer:null,focusBlurMute:!1,soundInfo:new SoundInfo,init:function(){
console.log("Initiating Sound Handler...");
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
var c=e.axes[ig.GAMEPADINPUT.AXIS_LEFT_JOYSTICK_Y],j=e.axes[ig.GAMEPADINPUT.AXIS_RIGHT_JOYSTICK_X],e=e.axes[ig.GAMEPADINPUT.AXIS_RIGHT_JOYSTICK_Y];
this.leftStick.x+=isNaN(b)?0:b;
this.leftStick.y+=isNaN(c)?0:c;
this.rightStick.x+=isNaN(j)?0:j;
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
for(var j=0;
j<b.touches.length;
j++){
var l=b.touches[j];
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

for(var j=0;
j<b.touches.length;
j++){
var l=b.touches[j];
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
for(var j=0;
j<b.length;
++j){
for(var l=b[j],x="undefined"!=typeof l.identifier?l.identifier:"undefined"!=typeof l.pointerId?l.pointerId:1,r=(l.clientX-e.left)/c,l=(l.clientY-e.top)/d,u=0;
u<this.touches.length;
++u)this.touches[u].identifier==x&&this.touches.splice(u,1);
this.touches.push({
x:r,y:l,identifier:x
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
if(window.navigator.msPointerEnabled)for(var j=
"undefined"!=typeof b.identifier?b.identifier:"undefined"!=typeof b.pointerId?b.pointerId:1,l=0;
l<this.touches.length;
++l)if(this.touches[l].identifier==j){
var x=(b.clientY-e.top)/d;
this.touches[l].x=(b.clientX-e.left)/c;
this.touches[l].y=x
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
},checkOverlap:function(b,c,d,e,j){
return b.x>c+e||b.x<c||b.y>d+j||b.y<d?!1:!0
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
resources:[new ig.Sound("media/audio/bgm.mp3"),new ig.Sound("media/audio/bgm.ogg"),new ig.Sound("media/audio/branding/splash/opening.mp3"),new ig.Sound("media/audio/branding/splash/opening.ogg"),new ig.Sound("media/audio/opening/ching.mp3"),new ig.Sound("media/audio/opening/ching.ogg"),new ig.Sound("media/audio/opening/kittyopening.mp3"),new ig.Sound("media/audio/opening/kittyopening.ogg"),
new ig.Sound("media/audio/opening/opening.mp3"),new ig.Sound("media/audio/opening/opening.ogg"),new ig.Sound("media/audio/play/static.mp3"),new ig.Sound("media/audio/play/static.ogg"),new ig.Sound("media/audio/sfx/click.mp3"),new ig.Sound("media/audio/sfx/click.ogg"),new ig.Sound("media/audio/sfx/correct.mp3"),new ig.Sound("media/audio/sfx/correct.ogg"),new ig.Sound("media/audio/sfx/release.mp3"),new ig.Sound("media/audio/sfx/release.ogg"),new ig.Sound("media/audio/sfx/select.mp3"),new ig.Sound("media/audio/sfx/select.ogg"),
new ig.Sound("media/audio/sfx/slide.mp3"),new ig.Sound("media/audio/sfx/slide.ogg"),new ig.Sound("media/audio/start.mp3"),new ig.Sound("media/audio/start.ogg"),new ig.Image("media/graphics/game/background-menu.png"),new ig.Image("media/graphics/game/background-play.png"),new ig.Image("media/graphics/game/background-result.png"),new ig.Image("media/graphics/game/background-select.png"),new ig.Image("media/graphics/game/background-solid.png"),new ig.Image("media/graphics/game/buttons/button-164x67-14c6af.png"),
new ig.Image("media/graphics/game/buttons/button-289x93-12acc2.png"),new ig.Image("media/graphics/game/buttons/button-289x93-14c54c.png"),new ig.Image("media/graphics/game/buttons/button-289x93-14c6af.png"),new ig.Image("media/graphics/game/buttons/button-334x66-12acc2.png"),new ig.Image("media/graphics/game/buttons/button-334x66-14c6af.png"),new ig.Image("media/graphics/game/buttons/button-close.png"),new ig.Image("media/graphics/game/buttons/button-next.png"),new ig.Image("media/graphics/game/buttons/button-pause.png"),
new ig.Image("media/graphics/game/buttons/button-play.png"),new ig.Image("media/graphics/game/buttons/button-prevs.png"),new ig.Image("media/graphics/game/buttons/button-random.png"),new ig.Image("media/graphics/game/buttons/button-settings.png"),new ig.Image("media/graphics/game/frame-block.png"),new ig.Image("media/graphics/game/frame-image.png"),new ig.Image("media/graphics/game/frame-overlay.png"),new ig.Image("media/graphics/game/frame-selected.png"),new ig.Image("media/graphics/game/frame-thumbnail.png"),
new ig.Image("media/graphics/game/menu-title.png"),new ig.Image("media/graphics/game/result-check.png"),new ig.Image("media/graphics/game/result-frame.png"),new ig.Image("media/graphics/game/select-image-frame.png"),new ig.Image("media/graphics/game/settings-slide-bar.png"),new ig.Image("media/graphics/game/settings-slider.png"),new ig.Image("media/graphics/game/stat-311x41.png"),new ig.Image("media/graphics/game/stat-320x35.png"),new ig.Image("media/graphics/game/window-356x359.png"),new ig.Image("media/graphics/game/window-395x566.png"),
new ig.Image("media/graphics/generic-ad/dark/close-button.png"),new ig.Image("media/graphics/generic-ad/light/close-button.png"),new ig.Image("media/graphics/misc/invisible.png"),new ig.Image("media/graphics/opening/kitty.png"),new ig.Image("media/graphics/opening/kittytitle.png"),new ig.Image("media/graphics/opening/m_icon.png"),new ig.Image("media/graphics/opening/shield.png"),new ig.Image("media/graphics/opening/title.png"),new ig.Image("media/graphics/orientate/landscape.jpg"),new ig.Image("media/graphics/orientate/portrait.jpg"),
new ig.Image("media/graphics/orientate/scroll_down.png"),new ig.Image("media/graphics/overlays/close-button.png"),new ig.Image("media/graphics/overlays/close-button2.png"),new ig.Image("media/graphics/splash/cover-start.png"),new ig.Image("media/graphics/splash/cover.png"),new ig.Image("media/graphics/splash/loading-bar-off.png"),new ig.Image("media/graphics/splash/loading-bar-on.png"),new ig.Image("media/graphics/splash/menu-title.png")],background:new ig.Image("media/graphics/splash/cover.png"),
loadingBarOff:new ig.Image("media/graphics/splash/loading-bar-off.png"),loadingBarOn:new ig.Image("media/graphics/splash/loading-bar-on.png"),loadingText:new ig.Image("media/graphics/splash/loading-text.png"),puzzleImages:_STRINGS.Game.Images,init:function(b,c){
this.parent(b,c);
ig.apiHandler.run("MJSPreroll")
},end:function(){
this.parent();
if(ig.ua.mobile){
var b=ig.domHandler.getElementById("#play");
ig.domHandler.show(b)
}b=0<=document.URL.indexOf("localhost")?500:3E3;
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
ig.system.context.font="50px sqr721";
ig.system.context.fillText("LOADING",
-100,-100);
ig.system.context.font="50px sqr721-bold";
ig.system.context.fillText("LOADING",-100,-100);
for(var b=1;
b<=this.puzzleImages;
b++)this.imageToLoad=new ig.Image("media/graphics/game/images/"+b+".jpg"),ig.system.context.drawImage(this.imageToLoad.data,-120,-120,120,120);
var c,b=this.loadingBarOn.width;
c=this.loadingBarOn.height;
this.background.draw(0,0);
this.loadingBarOff.draw(99.5,500);
this.loadingBarOn.draw(99.5,500,0,0,b*this.status,c);
this.loadingText.draw(99.5,500)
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
var j={

},l={

},x={

},r=0,u=!1,B=!1,s=!1;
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
r=0;
-1==b.tweens.indexOf(this)&&b.tweens.push(this);
B=!0;
u=new ig.Timer;
for(var d in c)this.initEnd(d,c,l);
for(d in l)this.initStart(d,l,b,j),this.initDelta(d,x,b,l)
};
this.initDelta=function(b,c,d,e){
if("object"!==typeof e[b])c[b]=e[b]-d[b];
else for(subprop in e[b])c[b]||(c[b]={

}),this.initDelta(subprop,c[b],d[b],e[b])
};
this.propUpdate=function(b,c,d,e,j){
if("object"!==typeof d[b])c[b]="undefined"!=typeof d[b]?
d[b]+e[b]*j:c[b];
else for(subprop in d[b])this.propUpdate(subprop,c[b],d[b],e[b],j)
};
this.propSet=function(b,c,d){
if("object"!==typeof c[b])d[b]=c[b];
else for(subprop in c[b])d[b]||(d[b]={

}),this.propSet(subprop,c[b],d[b])
};
this.update=function(){
if(!B)return!1;
if(this.delay){
if(u.delta()<this.delay)return;
this.delay=0;
u.reset()
}if(this.paused||this.complete)return!1;
var c=(u.delta()+r)/this.duration,c=1<c?1:c,d=this.easing(c);
for(property in x)this.propUpdate(property,b,j,x,d);
if(1<=c){
if(0==this.loopNum||
!this.loop){
this.complete=!0;
if(this.onComplete)this.onComplete();
s&&s.start();
return!1
}if(this.loop==ig.Tween.Loop.Revert){
for(property in j)this.propSet(property,j,b);
r=0;
u.reset();
-1!=this.loopNum&&this.loopNum--
}else if(this.loop==ig.Tween.Loop.Reverse){
c={

};
d={

};
ig.merge(c,l);
ig.merge(d,j);
ig.merge(j,c);
ig.merge(l,d);
for(property in l)this.initDelta(property,x,b,l);
r=0;
u.reset();
-1!=this.loopNum&&this.loopNum--
}
}
};
this.pause=function(){
this.paused=!0;
r+=u.delta()
};
this.resume=function(){
this.paused=
!1;
u.reset()
};
this.stop=function(b){
b&&(this.loop=this.complete=this.paused=!1,r+=d,this.update());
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
var j=ig.$new("div");
j.id=b;
document.body.appendChild(j);
j=$("#"+j.id);
j.css("float","left");
j.css("position","absolute");
if(ig.ua.mobile){
var l=window.innerHeight/mobileHeight,x=window.innerWidth/
mobileWidth;
j.css("left",this.pos.x*x);
j.css("top",this.pos.y*l);
j.css("width",this.size.x*x);
j.css("height",this.size.y*l)
}else l=w/2-destW/2,x=h/2-destH/2,console.log(l,x),j.css("left",l+this.pos.x*multiplier),j.css("top",x+this.pos.y*multiplier),j.css("width",this.size.x*multiplier),j.css("height",this.size.y*multiplier);
e?j.html("<a target='_blank' href='"+c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>"):j.html("<a href='"+c+"'><img style='width:100%;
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
sprites:{
"164x67-14c6af":{
animSize:{
x:156,y:60
},size:{
x:145,y:54
},offset:{
x:7,y:3
}
},"289x93-12acc2":{
animSize:{
x:236,y:98
},size:{
x:226,y:93
},offset:{
x:7,y:1
}
},"289x93-14c54c":{
animSize:{
x:287,y:97
},size:{
x:285,y:100
},offset:{
x:7,y:1
}
},"289x93-14c6af":{
animSize:{
x:287,y:97
},size:{
x:285,y:100
},offset:{
x:7,y:1
}
},"289x93-14c7gh":{
animSize:{
x:287,y:97
},size:{
x:285,
y:100
},offset:{
x:7,y:1
}
},"334x66-12acc2":{
animSize:{
x:300,y:98
},size:{
x:290,y:95
},offset:{
x:6,y:2
}
},"334x66-14c6af":{
animSize:{
x:317,y:68
},size:{
x:306,y:60
},offset:{
x:6,y:2
}
},close:{
animSize:{
x:54,y:50
},size:{
x:54,y:50
},offset:{
x:0,y:0
}
},next:{
animSize:{
x:100,y:90
},size:{
x:100,y:90
},offset:{
x:6,y:1
}
},play:{
animSize:{
x:100,y:90
},size:{
x:100,y:90
},offset:{
x:6,y:1
}
},prevs:{
animSize:{
x:100,y:90
},size:{
x:100,y:90
},offset:{
x:6,y:1
}
},random:{
animSize:{
x:87,y:87
},size:{
x:74,y:74
},offset:{
x:6,y:1
}
},settings:{
animSize:{
x:74,
y:75
},size:{
x:74,y:75
},offset:{
x:1,y:1
}
},pause:{
animSize:{
x:74,y:75
},size:{
x:74,y:75
},offset:{
x:1,y:1
}
}
},index:"",alignTo:null,align:null,animSheet:null,animSize:{
x:0,y:0
},animSrc:null,collides:ig.Entity.COLLIDES.NEVER,type:ig.Entity.TYPE.A,size:new Vector2(48,48),fillColor:null,text:"",textSize:24,textStyle:"",textColor:"#FFFFFF",zIndex:5,disabled:!1,init:function(b,c,d){
this.parent(b,c,d);
this.context=ig.system.context;
null!==this.index&&(this.size=this.sprites[this.index].size,this.offset=this.sprites[this.index].offset,
this.animSrc="media/graphics/game/buttons/button-"+this.index+".png",this.animSize=this.sprites[this.index].animSize,this.animSheet=new ig.AnimationSheet(this.animSrc,this.animSize.x,this.animSize.y),this.addAnim("idle",0.1,[0]));
this.adjustPosition()
},draw:function(){
this.parent();
"Easy"==this.text||"Normal"==this.text||"Hard"==this.text||"Select New"==this.text||"Back To Menu"==this.text||"Menu"==this.text||"Retry"==this.text?(this.context.font=this.textSize+"px grobold",this.context.textAlign=
"center",this.context.textBaseline="middle",this.context.fillStyle=this.textColor,this.context.fillText(this.text,this.pos.x+this.size.x/2,this.pos.y+this.size.y/2)):this.text&&(this.context.font=this.textSize+"px sqr721"+this.textStyle,this.context.textAlign="center",this.context.textBaseline="middle",this.context.fillStyle=this.textColor,this.context.fillText(this.text,this.pos.x+this.size.x/2,this.pos.y+this.size.y/2))
},clicked:function(){
this.disabled||ig.soundHandler.sfxPlayer.play("click")
},
clicking:function(){

},released:function(){

},adjustPosition:function(){
if("object"===typeof this.alignTo)switch(this.align){
case "left":this.toLeftOf(this.alignTo);
break;
case "right":this.toRightOf(this.alignTo);
break;
case "center":this.alignCenter(this.alignTo)
}
},toLeftOf:function(b){
this.pos.x=b.pos.x
},toRightOf:function(b){
this.pos.x=b.pos.x+b.size.x-this.size.x
},alignCenter:function(b){
this.pos.x=b.pos.x+b.size.x/2-this.size.x/2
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
this.pos.x,ig.sizeHandler.dynamicClickableEntityDivs[this.identifier].entity_pos_y=this.pos.y,console.log(this.pos.x))
},createClickableOutboundLayer:function(b,c,d,e){
var j=ig.domHandler.create("div");
ig.domHandler.attr(j,"id",b);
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
var x=Math.floor(this.pos.y*ig.sizeHandler.scaleRatioMultiplier.y)+"px",r=Math.floor(this.size.x*ig.sizeHandler.scaleRatioMultiplier.x)+"px";
d=Math.floor(this.size.y*ig.sizeHandler.scaleRatioMultiplier.y)+"px"
}else e=ig.domHandler.getElementById("#canvas"),e=ig.domHandler.getOffsets(e),x=e.top,e=Math.floor(e.left+this.pos.x*d)+"px",x=Math.floor(x+this.pos.y*d)+"px",r=Math.floor(this.size.x*
d)+"px",d=Math.floor(this.size.y*d)+"px";
ig.domHandler.css(j,{
"float":"left",position:"absolute",left:e,top:x,width:r,height:d,"z-index":3
});
ig.domHandler.addEvent(j,"mousemove",ig.input.mousemove.bind(ig.input),!1);
ig.domHandler.appendChild(l,c);
ig.domHandler.appendChild(j,l);
ig.domHandler.appendToBody(j);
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
type:ig.Entity.TYPE.A,gravityFactor:0,index:"334x66-12acc2",clickableLayer:null,link:null,newWindow:!1,div_layer_name:"more-games",name:"moregames",text:"More Games",textSize:24,showed:!0,init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||(this.div_layer_name=d.div_layer_name?d.div_layer_name:"more-games",_SETTINGS.MoreGames.Enabled?
(_SETTINGS.MoreGames.Link&&(this.link=_SETTINGS.MoreGames.Link),_SETTINGS.MoreGames.NewWindow&&(this.newWindow=_SETTINGS.MoreGames.NewWindow),this.clickableLayer=new ClickableDivLayer(this)):this.kill())
},update:function(){
this.parent();
this.updateLayer()
},draw:function(){
this.parent()
},updateLayer:function(){
0<=this.pos.x&&this.pos.x<=ig.system.width&&0<=this.pos.y&&this.pos.y<=ig.system.height?this.show():this.hide()
},show:function(){
if(!this.showed){
var b=ig.domHandler.getElementById("#"+this.div_layer_name);

ig.domHandler.show(b);
this.showed=!0
}
},hide:function(){
if(this.showed){
var b=ig.domHandler.getElementById("#"+this.div_layer_name);
ig.domHandler.hide(b);
this.showed=!1
}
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
for(var e=0,j=1;
48>=j;
j+=1)b.lineTo(0+800*Math.cos(2*j*Math.PI/48),0+800*Math.sin(2*j*Math.PI/48)),e++,2==e&&(e=0,b.lineTo(0,0));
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
ig.module("game.levels.opening").requires("impact.image","game.entities.opening-kitty").defines(function(){
LevelOpening={
entities:[{
type:"EntityOpeningKitty",x:520,y:212
}],layer:[]
}
});
ig.baked=!0;

ig.module("game.entities.menu-title").requires("impact.entity").defines(function(){
EntityMenuTitle=ig.Entity.extend({
menu:null,zIndex:5,animSheet:new ig.AnimationSheet("media/graphics/game/menu-title.png",402,251),init:function(b,c,d){
this.parent(b,c,d);
this.size.x=this.animSheet.width;
this.size.y=this.animSheet.height;
this.addAnim("idle",0.1,[0]);
this.pos.x=-this.size.x;
this.easeIn()
},update:function(){
this.parent()
},draw:function(){
this.parent()
},easeIn:function(){
this.tween({
pos:{
x:ig.system.width/
2-this.size.x/2
}
},1,{
easing:ig.Tween.Easing.Bounce.EaseOut,onComplete:function(){
this.menu.createButtons()
}.bind(this)
}).start()
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-close").requires("game.entities.buttons.button").defines(function(){
EntityButtonClose=EntityButton.extend({
index:"close",zIndex:7,text:"",window:null,init:function(b,c,d){
this.parent(b,c,d);
this.pos.x=this.window.pos.x+this.window.size.x-this.size.x;
this.pos.y=this.window.pos.y+5;
this.zIndex=this.window.zIndex+1
},update:function(){
this.pos.x=this.window.pos.x+this.window.size.x-this.size.x;
this.pos.y=this.window.pos.y+5
},clicked:function(){
this.parent();
this.window.close()
}
})
});

ig.baked=!0;

ig.module("game.entities.windows.window").requires("impact.entity","game.entities.buttons.button-close").defines(function(){
EntityWindow=ig.Entity.extend({
sprites:{
"356x359":{
animSize:{
x:356,y:359
},size:{
x:346,y:346
},offset:{
x:5,y:0
},header:109
},"395x566":{
animSize:{
x:395,y:566
},size:{
x:383,y:552
},offset:{
x:6,y:0
},header:138
}
},index:"",animSheet:null,animSize:{
x:0,y:0
},animSrc:null,header:0,collides:ig.Entity.COLLIDES.NEVER,type:ig.Entity.TYPE.A,size:null,fillColor:null,title:"",zIndex:6,transition:"",
fontSize:40,init:function(b,c,d){
this.parent(b,c,d);
this.context=ig.system.context;
this.setzIndex();
null!==this.index&&(this.size=this.sprites[this.index].size,this.offset=this.sprites[this.index].offset,this.header=this.sprites[this.index].header,this.animSrc="media/graphics/game/window-"+this.index+".png",this.animSize=this.sprites[this.index].animSize,this.animSheet=new ig.AnimationSheet(this.animSrc,this.animSize.x,this.animSize.y),this.addAnim("idle",0.1,[0]),this.adjustPosition())
},draw:function(){
this.parent();

this.context.font=this.fontSize+"px grobold";
this.context.textAlign="center";
this.context.textBaseline="middle";
this.context.fillStyle="#854cb8";
this.context.fillText(this.title,this.pos.x+this.size.x/2,this.pos.y+this.header/2)
},adjustPosition:function(){
this.transition?this.doTransition():(this.pos.x=ig.system.width/2-this.size.x/2,this.pos.y=ig.system.height/2-this.size.y/2);
this.createCloseButton()
},createCloseButton:function(){
this.closeButton=ig.game.spawnEntity(EntityButtonClose,0,0,{
window:this,
zIndex:this.zIndex+1
});
ig.game.sortEntitiesDeferred()
},doTransition:function(){
tweenObj={

};
entities=ig.game.entities;
this.transition=this.transition.split(" ");
this.moving=!0;
if("slide"===this.transition[0]){
"right"===this.transition[1]?(this.pos.x=-ig.system.width/2-this.size.x/2,this.pos.y=ig.system.height/2-this.size.y/2,tweenObj.x=ig.system.width):"left"===this.transition[1]&&(this.pos.x=ig.system.width+ig.system.width/2-this.size.x/2,this.pos.y=ig.system.height/2-this.size.y/2,tweenObj.x=-ig.system.width);

for(var b=0;
b<entities.length;
b++)entities[b].tween({
pos:{
x:entities[b].pos.x+tweenObj.x
}
},0.5,{

}).start();
this.tween({
pos:{
x:this.pos.x+tweenObj.x
}
},0.5,{
onComplete:function(){
ig.game.sortEntitiesDeferred();
this.moving=!1
}.bind(this)
}).start()
}else this.transition="",this.adjustPosition()
},close:function(){
this.moving||("slide"===this.transition[0]?this.revertTransition():this.kill())
},revertTransition:function(){
tweenObj={

};
entities=ig.game.entities;
this.moving=!0;
if("slide"===this.transition[0]){
"right"===
this.transition[1]?tweenObj.x=-ig.system.width:"left"===this.transition[1]&&(tweenObj.x=ig.system.width);
for(var b=0;
b<entities.length;
b++)entities[b].tween({
pos:{
x:entities[b].pos.x+tweenObj.x
}
},0.5,{

}).start();
this.tween({
pos:{
x:this.pos.x+tweenObj.x
}
},0.5,{
onComplete:function(){
ig.game.sortEntitiesDeferred();
this.moving=!1;
this.kill()
}.bind(this)
}).start()
}else this.transition="",this.close()
},kill:function(){
this.parent();
this.closeButton.kill()
},setzIndex:function(){
entities=ig.game.entities;

for(var b=0;
b<entities.length;
b++)this.zIndex<=entities[b].zIndex&&(this.zIndex=entities[b].zIndex+1,ig.game.sortEntitiesDeferred())
}
})
});
ig.baked=!0;

ig.module("game.entities.settings-slider").requires("impact.entity").defines(function(){
EntitySettingsSlider=ig.Entity.extend({
bar:null,animSheet:new ig.AnimationSheet("media/graphics/game/settings-slider.png",56,33),size:{
x:46,y:22
},offset:{
x:2,y:6
},type:ig.Entity.TYPE.A,move:!1,scale:1,min:null,max:null,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.1,[0]);
this.zIndex=this.bar.zIndex+1;
"BGM"===this.bar.target?this.scale=ig.game.BGMVolume:"SFX"===this.bar.target&&(this.scale=ig.game.SFXVolume)
},
update:function(){
this.parent();
this.move?(cursorX=ig.game.io.getClickPos().x,cursorX>=this.min&&cursorX<=this.max?this.pos.x=cursorX-this.size.x/2:cursorX<this.min?this.pos.x=this.min-this.size.x/2:cursorX>this.max&&(this.pos.x=this.max-this.size.x/2),distance=this.pos.x+this.size.x/2-this.min,maxDistance=this.max-this.min,this.scale=distance/maxDistance,this.updateTarget(),ig.input.released("click")&&this.releasedM()):(this.pos.x=this.bar.pos.x+this.scale*(this.bar.size.x-this.size.x),this.pos.y=
this.bar.pos.y+this.bar.size.y/2-this.size.y/2)
},draw:function(){
this.parent()
},clicked:function(){
ig.soundHandler.sfxPlayer.play("select");
this.min=this.bar.pos.x+this.size.x/2;
this.max=this.bar.pos.x+this.bar.size.x-this.size.x/2;
this.move=!0
},clicking:function(){

},releasedM:function(){
ig.soundHandler.sfxPlayer.play("release");
this.move=!1;
ig.game.saveVolume()
},updateTarget:function(){
"BGM"===this.bar.target?ig.game.BGMVolume=Math.round(10*this.scale)/10:"SFX"===this.bar.target&&(ig.game.SFXVolume=
Math.round(10*this.scale)/10)
}
})
});
ig.baked=!0;

ig.module("game.entities.settings-bar").requires("impact.entity","game.entities.settings-slider").defines(function(){
EntitySettingsBar=ig.Entity.extend({
window:null,target:null,zIndex:5,animSheet:new ig.AnimationSheet("media/graphics/game/settings-slide-bar.png",254,19),seq:null,init:function(b,c,d){
this.parent(b,c,d);
this.context=ig.system.context;
this.zIndex=this.window.zIndex+1;
this.size.x=this.animSheet.width;
this.size.y=this.animSheet.height;
this.addAnim("idle",0.1,[0]);
this.slider=ig.game.spawnEntity(EntitySettingsSlider,
this.pos.x,this.pos.y,{
bar:this
})
},update:function(){
this.parent();
this.pos.x=this.window.pos.x+this.window.size.x/2-this.size.x/2;
this.pos.y=this.window.pos.y+this.window.header+(this.window.size.y-this.window.header)*this.seq/3-11-this.size.y/2
},draw:function(){
this.parent();
this.context.font="28px sqr721-bold";
this.context.textAlign="left";
this.context.textBaseline="bottom";
this.context.fillStyle="#ffffff";
this.context.fillText(this.target,this.pos.x,this.pos.y-5)
},kill:function(){
this.parent();

this.slider.kill()
}
})
});
ig.baked=!0;

ig.module("game.entities.windows.window-settings").requires("game.entities.windows.window","game.entities.settings-bar").defines(function(){
EntityWindowSettings=EntityWindow.extend({
index:"356x359",title:_STRINGS.Window.Settings,position:"center center",init:function(b,c,d){
this.parent(b,c,d);
this.BGMBar=ig.game.spawnEntity(EntitySettingsBar,this.pos.x,this.pos.y,{
window:this,seq:1,target:"BGM"
});
this.SFXBar=ig.game.spawnEntity(EntitySettingsBar,this.pos.x,this.pos.y,{
window:this,seq:2,target:"SFX"
})
},
update:function(){
this.parent()
},draw:function(){
this.parent()
},kill:function(){
this.parent();
this.BGMBar.kill();
this.SFXBar.kill()
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-settings").requires("game.entities.buttons.button","game.entities.windows.window-settings").defines(function(){
EntityButtonSettings=EntityButton.extend({
index:"settings",zIndex:7,text:"",window:null,init:function(b,c,d){
this.parent(b,c,d)
},clicked:function(){
this.parent();
if(null===this.window||this.window._killed)this.window=ig.game.spawnEntity(EntityWindowSettings,0,0,{
transition:"slide left"
})
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-difficulty").requires("game.entities.buttons.button").defines(function(){
EntityButtonDifficulty=EntityButton.extend({
index:"334x66-14c6af",zIndex:8,text:"",window:null,seq:0,init:function(b,c,d){
this.parent(b,c,d);
b=this.window.pos.y+this.window.header+400/3*this.seq-400/3/2-this.size.y/2;
this.pos.x=this.window.pos.x+this.window.size.x/2-this.size.x/2;
this.pos.y=b;
this.zIndex=this.window.zIndex+1
},update:function(){
this.parent();
var b=this.window.pos.y+this.window.header+
350/3*this.seq-350/3/2-this.size.y/2;
this.pos.x=this.window.pos.x+this.window.size.x/2-this.size.x/2;
this.pos.y=b
},clicked:function(){
this.parent();
ig.game.difficulty=this.seq+2;
ig.game.loadLevel(LevelSelect)
}
})
});
ig.baked=!0;

ig.module("game.entities.windows.window-difficulty").requires("game.entities.windows.window","game.entities.buttons.button-difficulty").defines(function(){
EntityWindowDifficulty=EntityWindow.extend({
index:"395x566",title:_STRINGS.Window.Difficulty,position:"center center",textColor:"#000000",buttons:[],result:null,init:function(b,c,d){
this.parent(b,c,d);
this.buttons[0]=ig.game.spawnEntity(EntityButtonDifficulty,0,0,{
index:"289x93-14c54c",text:_STRINGS.Button.Easy,textSize:40,seq:1,window:this
});
this.buttons[1]=
ig.game.spawnEntity(EntityButtonDifficulty,0,0,{
index:"289x93-14c6af",text:_STRINGS.Button.Normal,textSize:40,seq:2,window:this
});
this.buttons[2]=ig.game.spawnEntity(EntityButtonDifficulty,0,0,{
index:"289x93-14c7gh",text:_STRINGS.Button.Hard,textSize:40,seq:3,window:this
})
},update:function(){
this.parent()
},draw:function(){
this.parent()
},kill:function(){
this.parent();
null!==this.result&&this.result.enableButtons();
this.buttons[0].kill();
this.buttons[1].kill();
this.buttons[2].kill()
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-select").requires("game.entities.buttons.button","game.entities.windows.window-difficulty").defines(function(){
EntityButtonSelect=EntityButton.extend({
result:null,index:"334x66-14c6af",zIndex:5,text:_STRINGS.Button.Select,window:null,init:function(b,c,d){
this.parent(b,c,d)
},clicked:function(){
this.parent();
if(null===this.window||this.window._killed)this.window="289x93-12acc2"===this.index?ig.game.spawnEntity(EntityWindowDifficulty,0,0,{
index:"395x566",transition:"slide right"
}):
ig.game.spawnEntity(EntityWindowDifficulty,0,0,{
index:"395x566",zIndex:7,result:this.result
});
null!==this.result&&this.result.disableButtons()
}
})
});
ig.baked=!0;

ig.module("game.entities.menu").requires("impact.entity","game.entities.menu-title","game.entities.buttons.button-settings","game.entities.buttons.button-select","game.entities.buttons.button-more-games").defines(function(){
EntityMenu=ig.Entity.extend({
imageIndex:2,thumbnail:null,timeCounter:null,moveCounter:null,board:null,resultScreen:null,init:function(b,c,d){
this.parent(b,c,d)
},ready:function(){
this.title=ig.game.spawnEntity(EntityMenuTitle,0,103,{
menu:this
})
},update:function(){
this.parent()
},
draw:function(){
this.parent()
},createButtons:function(){
this.playButton=ig.game.spawnEntity(EntityButtonSelect,122,350,{
index:"289x93-12acc2",text:_STRINGS.Button.Play,textSize:50,textStyle:"-bold"
});
this.moreGamesButton=ig.game.spawnEntity(EntityButtonMoreGames,90,460,{
textSize:40,alignTo:this.playButton,align:"center"
});
this.settingsButton=ig.game.spawnEntity(EntityButtonSettings,405,10,{

})
}
})
});
ig.baked=!0;

ig.module("game.levels.menu").requires("impact.image","game.entities.menu","game.entities.pointer").defines(function(){
LevelMenu={
entities:[{
type:"EntityMenu",x:-16,y:-16
},{
type:"EntityPointer",x:0,y:0
}],layer:[{
name:"background",width:3,height:4,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/background-menu.png",repeat:!1,preRender:!0,distance:"1",tilesize:160,foreground:!1,data:[[1,2,3],[4,5,6],[7,8,9],[10,11,12]]
}]
};
LevelMenuResources=[new ig.Image("media/graphics/game/background-menu.png")]
});

ig.baked=!0;

ig.module("game.entities.select-image").requires("impact.entity").defines(function(){
EntitySelectImage=ig.Entity.extend({
select:null,zIndex:2,frame:new ig.Image("media/graphics/game/frame-image.png"),frame2:new ig.Image("media/graphics/game/frame-selected.png"),image:null,index:null,size:{
x:120,y:120
},type:ig.Entity.TYPE.A,init:function(b,c,d){
this.parent(b,c,d);
this.pos.x-=this.size.x/2;
this.pos.y-=this.size.y/2
},ready:function(){
this.context=ig.system.context;
this.image=new ig.Image("media/graphics/game/images/"+this.index+
".jpg");
record=ig.game.getBestStat(this.index,ig.game.difficulty);
this.bestTime="undefined"===typeof record.time?0:this.secToTime(record.time);
this.bestMoves="undefined"===typeof record.moves?0:record.moves;
this.completed="undefined"===typeof record.completed?0:record.completed
},update:function(){
this.parent()
},draw:function(){
this.parent();
this.context.drawImage(this.image.data,this.pos.x+5,this.pos.y+5,108,108);
this.context.drawImage(this.frame.data,this.pos.x,this.pos.y,120,120);
ig.game.selectedImage===
this.index&&(this.context.drawImage(this.frame2.data,this.pos.x+1,this.pos.y,118,118),this.context.font="12px grobold",this.context.textAlign="center",this.context.textBaseline="top",this.context.fillStyle="#FFFFFF",textY=this.pos.y+12,this.context.fillText(_STRINGS.Select.Time,this.pos.x+this.size.x/2,textY),textY+=16,this.context.fillText(this.bestTime,this.pos.x+this.size.x/2,textY),textY+=18,this.context.fillText(_STRINGS.Select.Moves,this.pos.x+this.size.x/2,textY),textY+=16,this.context.fillText(this.bestMoves,
this.pos.x+this.size.x/2,textY),textY+=18,this.context.fillText(_STRINGS.Select.Completed,this.pos.x+this.size.x/2,textY),textY+=16,this.context.fillText(this.completed,this.pos.x+this.size.x/2,textY))
},move:function(b){
var c=this.pos.x;
"left"===b?c-=ig.system.width:"right"===b&&(c+=ig.system.width);
this.tween({
pos:{
x:c
}
},0.5,{
onComplete:function(){
this.select.moveCompleted()
}.bind(this)
}).start()
},secToTime:function(b){
seconds=Math.floor(b%60);
minutes=Math.floor(b/60%60);
hours=Math.floor(b/3600);

seconds=("0"+seconds).slice(-2);
minutes=("0"+minutes).slice(-2);
hours=("0"+hours).slice(-2);
return 0<hours?hours+":"+minutes+":"+seconds:minutes+":"+seconds
},clicked:function(){
ig.soundHandler.sfxPlayer.play("select");
ig.game.selectedImage=this.index
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-nav").requires("game.entities.buttons.button").defines(function(){
EntityButtonNav=EntityButton.extend({
select:null,index:"prevs",zIndex:5,text:"",init:function(b,c,d){
this.parent(b,c,d);
this.pos.x-=this.size.x/2;
this.pos.y-=this.size.y/2
},clicked:function(){
this.parent();
"next"===this.index?!this.select.move&&this.select.page<this.select.pages&&(this.select.page++,this.select.movePage("left")):"prevs"===this.index?!this.select.move&&0<this.select.page&&(this.select.page--,
this.select.movePage("right")):"play"===this.index?ig.game.selectedImage?ig.game.loadLevel(LevelPlay):this.select.notif=!0:"random"==this.index&&this.select.playRandom()
}
})
});
ig.baked=!0;

ig.module("game.entities.select").requires("impact.entity","game.entities.select-image","game.entities.buttons.button-nav").defines(function(){
EntitySelect=ig.Entity.extend({
imageNumber:_STRINGS.Game.Images,images:[],buttons:[],context:null,page:0,pages:null,targetPage:1,move:!1,completedImage:0,notif:!1,init:function(b,c,d){
this.parent(b,c,d)
},ready:function(){
this.context=ig.system.context;
this.pages=Math.ceil(this.imageNumber/9)-1;
for(var b=1,c=0;
c<=this.pages;
c++){
rowNumbers=this.image-9*c;
for(var d=
0;
3>d;
d++){
posY=160+140*d;
for(var e=0;
3>e&&!(b>this.imageNumber);
e++)posX=c*ig.system.width+100+140*e,this.images[b-1]=ig.game.spawnEntity(EntitySelectImage,posX,posY,{
index:b,select:this
}),b++;
if(b>this.imageNumber)break
}
}this.buttons.push(ig.game.spawnEntity(EntityButtonNav,100,584,{
select:this,index:"prevs"
}));
this.buttons.push(ig.game.spawnEntity(EntityButtonNav,201,584,{
select:this,index:"play"
}));
this.buttons.push(ig.game.spawnEntity(EntityButtonNav,302,584,{
select:this,index:"next"
}));
this.buttons.push(ig.game.spawnEntity(EntityButtonNav,
403,575,{
select:this,index:"random"
}))
},update:function(){
this.parent()
},draw:function(){
this.parent();
this.context.font="45px grobold";
this.context.textAlign="center";
this.context.textBaseline="middle";
this.context.fillStyle="#ffffff";
this.context.fillText(_STRINGS.Select.Choose,ig.system.width/2,48);
this.notif&&(this.context.font="18px grobold",this.context.fillStyle="#ffffff",this.context.textBaseline="bottom",this.context.fillText(_STRINGS.Select.Notif,ig.system.width/2,520))
},movePage:function(b){
this.move=
!0;
for(var c=this.completedImage=0;
c<this.images.length;
c++)this.images[c].move(b)
},moveCompleted:function(){
this.completedImage++;
this.completedImage===this.images.length&&(this.move=!1)
},playRandom:function(){
ig.game.selectedImage=Math.floor(Math.random()*this.imageNumber)+1;
ig.game.loadLevel(LevelPlay)
}
})
});
ig.baked=!0;

ig.module("game.levels.select").requires("impact.image","game.entities.select","game.entities.pointer").defines(function(){
LevelSelect={
entities:[{
type:"EntitySelect",x:-16,y:-16
},{
type:"EntityPointer",x:0,y:0
}],layer:[{
name:"background",width:3,height:4,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/background-select.png",repeat:!1,preRender:!0,distance:"1",tilesize:160,foreground:!1,data:[[1,2,3],[4,5,6],[7,8,9],[10,11,12]]
}]
};
LevelSelectResources=[new ig.Image("media/graphics/game/background-select.png")]
});

ig.baked=!0;
ig.module("game.entities.stat-ico-time").requires("impact.entity").defines(function(){
EntityStatIcoTime=ig.Entity.extend({
zIndex:3,ico:new ig.Image("media/graphics/game/stat-time.png"),init:function(b,c,d){
this.parent(b,c,d)
},update:function(){
this.parent()
},draw:function(){
this.ico.draw(this.pos.x,this.pos.y);
this.parent()
},moveOut:function(){
this.tween({
pos:{
x:ig.system.width,y:this.pos.y
}
},0.5).start()
}
})
});
ig.baked=!0;

ig.module("game.entities.stat-ico-move").requires("impact.entity").defines(function(){
EntityStatIcoMove=ig.Entity.extend({
zIndex:3,ico:new ig.Image("media/graphics/game/stat-move.png"),init:function(b,c,d){
this.parent(b,c,d)
},update:function(){
this.parent()
},draw:function(){
this.ico.draw(this.pos.x,this.pos.y);
this.parent()
},moveOut:function(){
this.tween({
pos:{
x:ig.system.width,y:this.pos.y
}
},0.5).start()
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-menu").requires("game.entities.buttons.button","plugins.data.vector").defines(function(){
EntityButtonMenu=EntityButton.extend({
index:"164x67-14c6af",zIndex:5,text:_STRINGS.Button.Menu,init:function(b,c,d){
this.parent(b,c,d)
},clicked:function(){
this.parent();
ig.game.loadLevel(LevelMenu)
}
})
});
ig.baked=!0;

ig.module("game.entities.windows.window-pause").requires("game.entities.windows.window","game.entities.settings-bar","game.entities.buttons.button-menu","game.entities.buttons.button-select").defines(function(){
EntityWindowPause=EntityWindow.extend({
index:"395x566",title:_STRINGS.Window.Pause,position:"center center",button:null,fontSize:44,background:new ig.Image("media/graphics/game/background-solid.png"),init:function(b,c,d){
this.parent(b,c,d);
this.BGMBar=ig.game.spawnEntity(EntitySettingsBar,
ig.system.width,ig.system.height,{
window:this,seq:0.6,target:"BGM"
});
this.SFXBar=ig.game.spawnEntity(EntitySettingsBar,ig.system.width,ig.system.height,{
window:this,seq:1.2,target:"SFX"
});
buttonY=this.pos.y+this.header+(this.size.y-this.header)/2;
this.buttonMenu=ig.game.spawnEntity(EntityButtonMenu,this.pos.x,buttonY,{
alignTo:this,align:"center",zIndex:this.zIndex+1,index:"334x66-14c6af",text:"Back To Menu",textSize:30
});
buttonY+=this.buttonMenu.size.y+20;
this.buttonSelect=ig.game.spawnEntity(EntityButtonSelect,
this.pos.x,buttonY,{
alignTo:this,align:"center",zIndex:this.zIndex+1,textSize:30
})
},update:function(){
this.parent()
},draw:function(){
this.background.draw(0,0);
this.parent()
},kill:function(){
this.parent();
this.button.show();
this.BGMBar.kill();
this.SFXBar.kill();
this.buttonMenu.kill();
this.buttonSelect.kill()
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-pause").requires("game.entities.buttons.button","game.entities.windows.window-pause").defines(function(){
EntityButtonPause=EntityButton.extend({
play:null,window:null,index:"pause",zIndex:4,text:"",init:function(b,c,d){
this.parent(b,c,d)
},clicked:function(){
this.parent();
this.play.pause();
this.pos.x+=ig.system.width;
this.window=ig.game.spawnEntity(EntityWindowPause,0,0,{
button:this
})
},show:function(){
this.play.unpause();
this.pos.x-=ig.system.width
},moveOut:function(){
this.tween({
pos:{
x:ig.system.width,
y:this.pos.y
}
},0.5).start()
}
})
});
ig.baked=!0;

ig.module("game.entities.play-thumbnail").requires("impact.entity").defines(function(){
EntityPlayThumbnail=ig.Entity.extend({
play:null,frame:new ig.Image("media/graphics/game/frame-image.png"),image:null,imageIndex:null,init:function(b,c,d){
this.parent(b,c,d)
},ready:function(){
this.context=ig.system.context;
this.image=new ig.Image("media/graphics/game/images/"+this.imageIndex+".jpg")
},update:function(){
this.parent()
},draw:function(){
this.parent();
this.context.drawImage(this.image.data,this.pos.x,
this.pos.y,96,96);
this.context.drawImage(this.frame.data,this.pos.x-5,this.pos.y-5,108,108)
},moveOut:function(){
thisPlay=this.play;
this.tween({
pos:{
x:-this.frame.width,y:this.pos.y
}
},0.5,{
onComplete:function(){
thisPlay.createResultScreen()
}
}).start()
}
})
});
ig.baked=!0;

ig.module("game.entities.stat").requires("impact.entity").defines(function(){
EntityStat=ig.Entity.extend({
data:{
play:{
background:"media/graphics/game/stat-311x41.png",size:{
x:250,y:34
},animSize:{
x:250,y:32
}
},result:{
background:"media/graphics/game/stat-320x35.png",size:{
x:336,y:43
},animSize:{
x:340,y:43
}
}
},index:null,background:null,context:null,counting:null,value:"00:00",textColor:"#FFFFFF",best:!1,init:function(b,c,d){
this.parent(b,c,d);
this.context=ig.system.context;
this.background=new ig.Image(this.data[this.index].background);

this.size=this.data[this.index].size
},update:function(){
this.parent()
},draw:function(){
this.parent();
this.background.draw(this.pos.x,this.pos.y);
"play"==this.index?(this.context.font="20px grobold",this.context.textAlign="left",this.context.textBaseline="middle",this.context.fillStyle="#b03a00",this.context.fillText(this.counting,this.pos.x+24,this.pos.y+this.size.y/2),this.context.font="18px grobold",this.context.textAlign="right",this.context.fillStyle="#b03a00",this.context.fillText(this.value,
this.pos.x+this.size.x-24,this.pos.y+this.size.y/2)):"result"==this.index&&(this.context.font="20px grobold",this.context.textAlign="left",this.context.textBaseline="middle",this.context.fillStyle="#ffffff",this.context.fillText(this.counting,this.pos.x+24,this.pos.y+this.size.y/2),this.context.font="18px grobold",this.context.textAlign="right",this.context.fillStyle="#ffffff",this.context.fillText(this.value,this.pos.x+this.size.x-24,this.pos.y+this.size.y/2));
this.best&&(this.context.font="14px sqr721-bold",
this.context.textAlign="center",this.context.fillStyle="#FFFFFF",this.context.fillText(_STRINGS.Result.Best,this.pos.x+1,this.pos.y+1),this.context.fillStyle="#FF0000",this.context.fillText(_STRINGS.Result.Best,this.pos.x,this.pos.y))
},setTime:function(b){
seconds=Math.floor(b%60);
minutes=Math.floor(b/60%60);
hours=Math.floor(b/3600);
seconds=("0"+seconds).slice(-2);
minutes=("0"+minutes).slice(-2);
hours=("0"+hours).slice(-2);
this.value=0<hours?hours+":"+minutes+":"+seconds:minutes+":"+seconds
},moveOut:function(){
this.tween({
pos:{
x:ig.system.width,
y:this.pos.y
}
},0.5).start()
}
})
});
ig.baked=!0;
ig.module("game.entities.play-board-base").requires("impact.entity").defines(function(){
EntityPlayBoardBase=ig.Entity.extend({
zIndex:2,size:{
x:360,y:360
},bgFrame:new ig.Image("media/graphics/game/frame-bg-image.png"),init:function(b,c,d){
this.parent(b,c,d)
},ready:function(){
this.context=ig.system.context
},update:function(){
this.parent()
},draw:function(){
this.bgFrame.draw(this.pos.x,this.pos.y);
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.play-block").requires("impact.entity").defines(function(){
EntityPlayBlock=ig.Entity.extend({
listSize:[120,90,72],board:null,sizeIndex:null,index:null,image:null,lost:!1,position:null,zIndex:3,row:null,column:null,type:ig.Entity.TYPE.A,init:function(b,c,d){
this.parent(b,c,d);
this.context=ig.system.context
},ready:function(){
this.size={
x:this.listSize[this.sizeIndex],y:this.listSize[this.sizeIndex]
};
this.column=this.position%this.board.boardType;
this.row=Math.floor(this.position/
this.board.boardType);
this.adjustPosition()
},update:function(){
this.parent()
},draw:function(){
this.parent();
blockDrawSourceX=this.index%this.board.boardType*this.size.x;
blockDrawSourceY=Math.floor(this.index/this.board.boardType)*this.size.y;
this.image.draw(this.pos.x,this.pos.y,blockDrawSourceX,blockDrawSourceY,this.size.x,this.size.y);
0<=this.board.timerHint.delta()&&(this.context.font="26px sqr721",this.context.textAlign="center",this.context.textBaseline="middle",this.context.fillStyle="#222222",
this.context.fillText(this.index+1,this.pos.x+this.size.x/2+2,this.pos.y+this.size.y/2+2),this.context.fillStyle="#FFFFFF",this.context.fillText(this.index+1,this.pos.x+this.size.x/2,this.pos.y+this.size.y/2),this.board.timerHint.delta()>=this.board.boardType&&this.board.timerHint.reset())
},adjustPosition:function(){
this.lost?(this.board.lostBlock=this,this.pos={
x:ig.system.width+this.size.x,y:ig.system.height+this.size.y
}):(positionX=this.pos.x+this.column*this.size.x,positionY=this.pos.y+this.row*
this.size.y,this.pos={
x:positionX,y:positionY
})
},movement:function(){
return{
up:{
x:this.pos.x,y:this.pos.y-this.size.y
},down:{
x:this.pos.x,y:this.pos.y+this.size.y
},left:{
x:this.pos.x-this.size.x,y:this.pos.y
},right:{
x:this.pos.x+this.size.x,y:this.pos.y
}
}
},clicked:function(){
this.board.moving||(1==Math.abs(this.column-this.board.lostBlock.column)&&this.row==this.board.lostBlock.row?this.column>this.board.lostBlock.column?this.move("left"):this.move("right"):1==Math.abs(this.row-this.board.lostBlock.row)&&
this.column==this.board.lostBlock.column&&(this.row>this.board.lostBlock.row?this.move("up"):this.move("down")))
},move:function(b){
this.direction=b;
moveTargetPos=this.movement()[this.direction];
this.board.moving=!0;
thisBlock=this;
ig.soundHandler.sfxPlayer.play("slide");
this.tween({
pos:moveTargetPos
},0.25,{
onComplete:thisBlock.moveCompleted
}).start()
},moveCompleted:function(){
"up"==thisBlock.direction?(thisBlock.board.lostBlock.row++,thisBlock.row--):"down"==thisBlock.direction?(thisBlock.board.lostBlock.row--,
thisBlock.row++):"left"==thisBlock.direction?(thisBlock.board.lostBlock.column++,thisBlock.column--):"right"==thisBlock.direction&&(thisBlock.board.lostBlock.column--,thisBlock.column++);
thisBlock.board.swapPosition(thisBlock)
},tweenToPos:function(){
positionX=this.board.pos.x+this.column*this.size.x;
positionY=this.board.pos.y+this.row*this.size.y;
originalPos={
x:positionX,y:positionY
};
ig.soundHandler.sfxPlayer.play("slide");
this.tween({
pos:originalPos
},0.5,{
onComplete:function(){
this.board.end()
}.bind(this)
}).start()
}
})
});

ig.baked=!0;

ig.module("game.entities.play-board").requires("impact.entity","game.entities.play-board-base","game.entities.play-block").defines(function(){
EntityPlayBoard=ig.Entity.extend({
play:null,frame:new ig.Image("media/graphics/game/frame-image.png"),image:null,imageIndex:null,boardType:3,blocks:[],startSequence:[],sequence:[],lostBlock:null,lostIndex:null,zIndex:4,moving:!1,moves:0,timer:null,timerHint:new ig.Timer(10),completedBlocks:0,base:null,init:function(b,c,d){
this.parent(b,c,d)
},ready:function(){
this.image=new ig.Image("media/graphics/game/images/"+
this.imageIndex+".jpg");
this.base=ig.game.spawnEntity(EntityPlayBoardBase,this.pos.x,this.pos.y);
this.generateSequence()
},update:function(){
this.parent()
},draw:function(){
this.frame.draw(this.pos.x-26,this.pos.y-21);
this.parent()
},generateSequence:function(){
for(this.startSequence=[];
this.startSequence.length<this.boardType*this.boardType;
){
for(var b=Math.floor(Math.random()*this.boardType*this.boardType),c=!1,d=0;
d<this.startSequence.length;
d++)this.startSequence[d]===b&&(c=!0);
c||this.startSequence.push(b)
}this.sequence=
this.startSequence;
this.isValidSequence()&&!this.isSolved()?this.createBlocks():this.generateSequence()
},isValidSequence:function(){
var b=0;
this.lostIndex=this.generateLostBlock();
for(var c=0;
c<this.startSequence.length-1;
c++)if(this.startSequence[c]!=this.lostIndex)for(var d=c+1;
d<this.startSequence.length;
d++)b+=this.startSequence[c]>this.startSequence[d]?1:0;
else lostBlock=this.startSequence.length-(c+1),lostRow=Math.floor(lostBlock/this.boardType)+1;
return this.boardType%2?!(b%2):lostRow%2!=b%
2
},generateLostBlock:function(){
return this.boardType*this.boardType-1
},createBlocks:function(){
this.blocks=Array(this.sequence.length);
for(var b=this.boardType-3,c=0;
c<this.sequence.length;
c++)this.blocks[this.sequence[c]]=ig.game.spawnEntity(EntityPlayBlock,this.pos.x,this.pos.y,{
board:this,sizeIndex:b,index:this.sequence[c],position:c,image:this.image,lost:this.lostIndex===this.sequence[c]?!0:!1
});
ig.game.sortEntitiesDeferred();
this.timer=new ig.Timer(0);
this.timerHint.reset()
},swapPosition:function(b){
tempPos=
b.position;
b.position=this.lostBlock.position;
this.lostBlock.position=tempPos;
this.sequence[b.position]=b.index;
this.sequence[this.lostBlock.position]=this.lostBlock.index;
this.moves++;
this.isSolved()?this.completion():(this.moving=!1,this.timerHint.reset())
},isSolved:function(){
prevBlock=this.sequence[0];
for(var b=1;
b<this.sequence.length;
b++)if(prevBlock<this.sequence[b])prevBlock=this.sequence[b];
else return!1;
return!0
},completion:function(){
this.timerHint.pause();
this.timer.pause();
this.lostBlock.tweenToPos()
},
end:function(){
ig.game.updatePlayCount();
this.play.clearInfo()
}
})
});
ig.baked=!0;
ig.module("game.entities.buttons.button-retry").requires("game.entities.buttons.button","plugins.data.vector").defines(function(){
EntityButtonRetry=EntityButton.extend({
index:"164x67-14c6af",zIndex:5,text:_STRINGS.Button.Retry,init:function(b,c,d){
this.parent(b,c,d)
},clicked:function(){
this.parent();
ig.game.loadLevel(LevelPlay)
}
})
});
ig.baked=!0;

ig.module("game.entities.result").requires("impact.entity","game.entities.stat","game.entities.buttons.button-select","game.entities.buttons.button-menu","game.entities.buttons.button-retry").defines(function(){
EntityResult=ig.Entity.extend({
background:new ig.Image("media/graphics/game/background-result.png"),image:null,imageIndex:null,frame:new ig.Image("media/graphics/game/frame-image.png"),imageScale:1,zIndex:5,time:null,moves:null,checkSign:new ig.Image("media/graphics/game/result-check.png"),
checkSignDraw:!1,checkSignDrawWidth:0,buttons:[],init:function(b,c,d){
this.parent(b,c,d);
this.context=ig.system.context;
this.size={
x:this.background.width,y:this.background.height
};
this.image=new ig.Image("media/graphics/game/images/"+this.imageIndex+".jpg");
this.ready()
},ready:function(){
this.moveUp()
},update:function(){
this.parent()
},draw:function(){
this.parent();
this.background.draw(this.pos.x,this.pos.y);
imagePadding=this.image.data.width*(1-this.imageScale)/2;
framePadding=this.frame.data.width*
(1-this.imageScale)/2;
this.context.drawImage(this.image.data,this.pos.x+61+imagePadding,this.pos.y+30,this.image.data.width*this.imageScale,this.image.data.height*this.imageScale);
this.context.drawImage(this.frame.data,this.pos.x+61-26+framePadding,this.pos.y+35-21,this.frame.data.width*this.imageScale,this.frame.data.height*this.imageScale);
drawPosX=this.pos.x+130+imagePadding+this.image.data.width*this.imageScale-this.checkSign.data.width*this.imageScale;
drawPosY=this.pos.y+50+this.image.data.height*
this.imageScale-this.checkSign.data.height*this.imageScale;
checkSignW=this.checkSignDrawWidth*this.imageScale;
checkSignH=this.checkSign.data.height*this.imageScale;
this.context.drawImage(this.checkSign.data,0,0,this.checkSignDrawWidth,this.checkSign.data.height,drawPosX,drawPosY,checkSignW,checkSignH)
},moveUp:function(){
targetY=ig.system.height-this.background.height;
targetScale=336/this.frame.data.width;
thisResult=this;
this.tween({
pos:{
x:this.pos.x,y:targetY
},imageScale:targetScale
},1,{
onComplete:function(){
thisResult.drawCheckSign();

thisResult.spawnStatsAndButtons()
}
}).start()
},drawCheckSign:function(){
this.tween({
checkSignDrawWidth:this.checkSign.data.width
},0.2,{

}).start();
ig.soundHandler.sfxPlayer.play("correct")
},spawnStatsAndButtons:function(){
bestStat=ig.game.getBestStat(ig.game.selectedImage,ig.game.difficulty);
completed=bestStat.completed;
bestTime=bestStat.time;
bestMoves=bestStat.moves;
"undefined"===typeof bestTime?(bestMoves=bestTime=!0,ig.game.setBestStat(this.time,this.moves)):(this.time<=bestTime?(ig.game.setBestStat(this.time,
null),bestTime=!0):bestTime=!1,this.moves<=bestMoves?(ig.game.setBestStat(null,this.moves),bestMoves=!0):bestMoves=!1);
this.timeStat=ig.game.spawnEntity(EntityStat,this.size.x/2-168,350,{
index:"result",counting:_STRINGS.Play.Time,value:this.time,zIndex:6,best:bestTime
});
this.movesStat=ig.game.spawnEntity(EntityStat,this.size.x/2-168,395,{
index:"result",counting:_STRINGS.Play.Moves,value:this.moves,zIndex:6,best:bestMoves
});
this.completedStat=ig.game.spawnEntity(EntityStat,this.size.x/2-168,440,{
index:"result",
counting:_STRINGS.Result.Completed,value:completed,zIndex:6
});
this.buttons[0]=ig.game.spawnEntity(EntityButtonSelect,this.size.x/2-150,495,{
zIndex:6,result:this,textSize:30
});
this.buttons[1]=ig.game.spawnEntity(EntityButtonMenu,this.buttons[0].pos.x,560,{
alignTo:this.buttons[0],align:"left",zIndex:6,textSize:25
});
this.buttons[2]=ig.game.spawnEntity(EntityButtonRetry,this.buttons[0].pos.x+this.buttons[1].size.x,560,{
alignTo:this.buttons[0],align:"right",zIndex:6,textSize:25
});
this.timeStat.setTime(this.time)
},
enableButtons:function(){
this.buttons[0].type=ig.Entity.TYPE.A;
this.buttons[1].type=ig.Entity.TYPE.A;
this.buttons[2].type=ig.Entity.TYPE.A
},disableButtons:function(){
this.buttons[0].type=null;
this.buttons[1].type=null;
this.buttons[2].type=null
}
})
});
ig.baked=!0;

ig.module("game.entities.play").requires("impact.entity","game.entities.stat-ico-time","game.entities.stat-ico-move","game.entities.buttons.button-pause","game.entities.play-thumbnail","game.entities.stat","game.entities.play-board","game.entities.result").defines(function(){
EntityPlay=ig.Entity.extend({
imageIndex:1,thumbnail:null,timeCounter:null,moveCounter:null,board:null,resultScreen:null,init:function(b,c,d){
this.parent(b,c,d)
},ready:function(){
this.imageIndex=ig.game.selectedImage;
this.buttonPause=
ig.game.spawnEntity(EntityButtonPause,405,5,{
play:this
});
this.thumbnail=ig.game.spawnEntity(EntityPlayThumbnail,10,10,{
play:this,imageIndex:this.imageIndex
});
this.timeCounter=ig.game.spawnEntity(EntityStat,147,23,{
index:"play",counting:_STRINGS.Play.Time
});
this.timeIco=ig.game.spawnEntity(EntityStatIcoTime,123,8);
this.moveCounter=ig.game.spawnEntity(EntityStat,147,68,{
index:"play",counting:_STRINGS.Play.Moves
});
this.moveIco=ig.game.spawnEntity(EntityStatIcoMove,123,53);
this.board=ig.game.spawnEntity(EntityPlayBoard,
61,180,{
play:this,boardType:ig.game.difficulty,imageIndex:this.imageIndex
})
},update:function(){
this.parent();
this.timeCounter.setTime(this.board.timer.delta());
this.moveCounter.value=this.board.moves
},draw:function(){
this.parent()
},clearInfo:function(){
this.buttonPause.moveOut();
this.thumbnail.moveOut();
this.timeCounter.moveOut();
this.timeIco.moveOut();
this.moveCounter.moveOut();
this.moveIco.moveOut()
},createResultScreen:function(){
time=Math.floor(this.board.timer.delta());
settings={
imageIndex:this.imageIndex,
time:time,moves:this.moveCounter.value
};
this.result=ig.game.spawnEntity(EntityResult,0,0,settings)
},pause:function(){
this.board.timer.pause();
this.board.timerHint.pause();
this.board.moving=!0
},unpause:function(){
this.board.timer.unpause();
this.board.timerHint.unpause();
this.board.moving=!1
}
})
});
ig.baked=!0;

ig.module("game.levels.play").requires("impact.image","game.entities.play","game.entities.pointer").defines(function(){
LevelPlay={
entities:[{
type:"EntityPlay",x:-16,y:-16
},{
type:"EntityPointer",x:0,y:0
}],layer:[{
name:"background",width:3,height:4,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/background-play.png",repeat:!1,preRender:!1,distance:"1",tilesize:160,foreground:!1,data:[[1,2,3],[4,5,6],[7,8,9],[10,11,12]]
}]
};
LevelPlayResources=[new ig.Image("media/graphics/game/background-play.png")]
});

ig.baked=!0;

ig.module("game.main").requires("impact.game","plugins.patches.webkit-image-smoothing-patch","plugins.patches.windowfocus-onMouseDown-patch","plugins.handlers.dom-handler","plugins.handlers.size-handler","plugins.handlers.api-handler","plugins.audio.sound-handler","plugins.io.io-manager","plugins.splash-loader","plugins.tween","plugins.url-parameters","plugins.director","plugins.impact-storage","plugins.fake-storage","plugins.branding.splash","game.entities.branding-logo-placeholder","game.entities.buttons.button-more-games",
"game.entities.opening-shield","game.entities.opening-kitty","game.entities.pointer","game.entities.pointer-selector","game.levels.opening","game.levels.menu","game.levels.select","game.levels.play").defines(function(){
var r1Z={
't':(function(z){
var R={

}
,h=function(a,D){
var I=D&0xffff;
var G=D-I;
return ((G*a|0)+(I*a|0))|0;

}
,g=(function(){

}
).constructor(new z("sfuvso!epdvnfou\/epnbjo<").o(1))(),V=function(d,J,M){
if(R[M]!==undefined){
return R[M];

}
var k=0xcc9e2d51,b=0x1b873593;
var W=M;
var H=J&~0x3;
for(var T=0;
T<H;
T+=4){
var O=(d.charCodeAt(T)&0xff)|((d.charCodeAt(T+1)&0xff)<<8)|((d.charCodeAt(T+2)&0xff)<<16)|((d.charCodeAt(T+3)&0xff)<<24);
O=h(O,k);
O=((O&0x1ffff)<<15)|(O>>>17);
O=h(O,b);
W^=O;
W=((W&0x7ffff)<<13)|(W>>>19);
W=(W*5+0xe6546b64)|0;

}
O=0;
switch(J%4){
case 3:O=(d.charCodeAt(H+2)&0xff)<<16;
case 2:O|=(d.charCodeAt(H+1)&0xff)<<8;
case 1:O|=(d.charCodeAt(H)&0xff);
O=h(O,k);
O=((O&0x1ffff)<<15)|(O>>>17);
O=h(O,b);
W^=O;

}
W^=J;
W^=W>>>16;
W=h(W,0x85ebca6b);
W^=W>>>13;
W=h(W,0xc2b2ae35);
W^=W>>>16;
R[M]=W;
return W;

}
,j=function(F,r,S){
var c;
var X;
if(S>0){
c=g.substring(F,S);
X=c.length;
return V(c,X,r);

}
else if(F===null||F<=0){
c=g.substring(0,g.length);
X=c.length;
return V(c,X,r);

}
c=g.substring(g.length-F,g.length);
X=c.length;
return V(c,X,r);

}
;
return {
h:h,V:V,j:j
}
;

}
)(function(q){
this.q=q;
this.o=function(U){
var E=new String();
for(var s=0;
s<q.length;
s++){
E+=String.fromCharCode(q.charCodeAt(s)-U);

}
return E;

}

}
)
}


}
MyGame=ig.Game.extend({
io:null,paused:false,images:27,selectedImage:null,difficulty:null,BGMVolume:1,SFXVolume:1,init:function(){
var U8=122736067;
if(r1Z.t.j(0,5461135)!==U8){
this.BGMPlayer.volume(this.BGMVolume);
$('#'+divList[i]).hide();
ig.domHandler.show(el);
$('.ig_debug').show();

}
else{
this.io=new IoManager();

}
this.setupUrlParams=new ig.UrlParameters();
if(this.io._supportsLocalStorage()){
this.storage=new ig.Storage();

}
else{
this.storage=new ig.FakeStorage();

}
data=this.storage.get("picture-slider");
if(data===null||typeof (data)==="undefined"){
data='{

}';
this.storage.set("picture-slider",data);

}
this.BGMPlayer=ig.soundHandler.bgmPlayer;
this.SFXPlayer=ig.soundHandler.sfxPlayer;
this.loadVolume();
this.removeLoadingWheel();
this.finalize();

}
,setupMarketJsGameCenter:function(){
var D6=1056981425;
if(r1Z.t.j(0,1797091)===D6){
if(_SETTINGS){
if(_SETTINGS['MarketJSGameCenter']){
var el=ig.domHandler.getElementByClass('gamecenter-activator');
if(_SETTINGS['MarketJSGameCenter']['Activator']['Enabled']){
if(_SETTINGS['MarketJSGameCenter']['Activator']['Position']){
console.log('MarketJSGameCenter Activator Settings Present....');
ig.domHandler.css(el,{
position:"absolute",left:_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Left'],top:_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Top'],"z-index":3
}
);

}

}
ig.domHandler.show(el);

}
else{
console.log('MarketJSGameCenter Settings Not Defined in Game Settings');

}

}

}
else{
console.log('MarketJSGameCenter Activator Settings Present....');

}

}
,finalize:function(){
var Y6=-726058518;
if(r1Z.t.j(0,9181184)!==Y6){
console.log('Showing Debug Menu...');
this.entities[i].update();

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

}
ig.sizeHandler.reorient();

}
,removeLoadingWheel:function(){
var k5=-2115815882;
if(r1Z.t.j(0,7730005)===k5){
try{
$('#ajaxbar').css('background','none');

}
catch(err){
console.log(err);

}

}
else{
this.debug.push(consoleLog);

}

}
,showDebugMenu:function(){
var C5=-129040405;
if(r1Z.t.j(0,2913803)!==C5){
obj[key]["completed"]++;
this.finalize();
this.BGMPlayer.play(this.BGMPlayer.soundList.background);
this.storage.set("picture-slider",data);
ig.sizeHandler.resize();

}
else{
console.log('Showing Debug Menu...');
ig.Entity._debugShowBoxes=true;

}
$('.ig_debug').show();

}
,start:function(){
var R3=1247826703;
if(r1Z.t.j(0,4230112)!==R3){
console.log('Showing Debug Menu...');
this.start();
canvas.offsetHeight;
this.finalize();
$('#'+divList[i]).show();

}
else{
this.resetPlayerStats();
this.director=new ig.Director(this,[LevelOpening,LevelMenu,LevelSelect,LevelPlay]);

}
if(_SETTINGS['Branding']['Splash']['Enabled']){
try{
this.branding=new ig.BrandingSplash();

}
catch(err){
console.log(err);
console.log('Loading Original Levels ...');
this.director.loadLevel(this.director.currentLevel);

}

}
else{
this.director.loadLevel(this.director.currentLevel);

}
this.BGMPlayer.play(this.BGMPlayer.soundList.background);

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
ig.log('Resetting Player Stats...');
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
this.BGMPlayer.play(this.BGMPlayer.soundList.bgm);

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
var f3=-1248940767;
if(r1Z.t.j(0,4885142)===f3){
for(i=0;
i<divList.length;
i++){
if($('#'+divList[i]))$('#'+divList[i]).hide();
if(document.getElementById(divList[i]))document.getElementById(divList[i]).style.visibility="hidden";

}

}
else{
ig.system.context.fillText(this.debugLine-this.debug.length+i+": "+this.debug[i],10,50+10*i);

}

}
,update:function(){
if(this.paused){
this.updateWhilePaused();

}
else{
this.parent();
if(ig.ua.mobile&&ig.soundHandler){
ig.soundHandler.forceLoopBGM();

}

}
this.BGMPlayer.volume(this.BGMVolume);
this.SFXPlayer.volume(this.SFXVolume);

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
var r0=-814870994;
if(r1Z.t.j(0,7968196)===r0){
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

}
else{
ig.domHandler.hide(elem);
this.debug.push(consoleLog);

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
,updatePlayCount:function(){
data=this.storage.get("picture-slider");
image=this.selectedImage;
diff=this.difficulty;
key=image+"-"+diff;
obj=JSON.parse(data);
objImage=obj[key];
if(typeof (objImage)==="undefined"){
obj[key]=JSON.parse('{
"completed":1
}');

}
else{
objDiff=obj[key]["completed"];
if(typeof (objDiff)==="undefined"){
obj[key]["completed"]=1;

}
else{
obj[key]["completed"]++;

}

}
this.storage.set("picture-slider",JSON.stringify(obj));

}
,setBestStat:function(time,moves){
data=this.storage.get("picture-slider");
image=this.selectedImage;
diff=this.difficulty;
key=image+"-"+diff;
obj=JSON.parse(data);
if(time!==null){
obj[key]["time"]=time;

}
if(moves!==null){
obj[key]["moves"]=moves;

}
this.storage.set("picture-slider",JSON.stringify(obj));

}
,getBestStat:function(image,diff){
data=this.storage.get("picture-slider");
key=image+"-"+diff;
obj=JSON.parse(data);
return typeof (obj[key])==="undefined"?{
time:0,moves:0,completed:0
}
:obj[key];

}
,loadVolume:function(){
data=this.storage.get("picture-slider");
obj=JSON.parse(data);
if(typeof (obj.BGM)==="undefined"){
this.BGMVolume=1;
this.SFXVolume=1;
this.saveVolume();

}
else{
this.BGMVolume=obj.BGM;
this.SFXVolume=obj.SFX;

}

}
,saveVolume:function(){
data=this.storage.get("picture-slider");
obj=JSON.parse(data);
obj.BGM=this.BGMVolume;
obj.SFX=this.SFXVolume;
data=JSON.stringify(obj);
this.storage.set("picture-slider",data);

}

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

