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
SelectPlayer:"Select Player",Win:"You win!",Lose:"You lose!",Score:"Score",Time:"Time",Easy:[["aamir khan",
0,0],["aayush sharma",0,1],["aishwarya rai",0,2],["ajay devgan",0,3],["ajith kumar",0,4],["alka yagnik",0,5],["allu arjun",0,6],["amitabh bachchan",0,7],["anil kapoor",0,8],["ankit tiwari",0,9],["anushka sharma",0,10],["arijit singh",0,11],["arjun kapoor",0,12],["arpita khan",0,13],["ayesha takia",0,14],["bhumi pednekar",0,15],["deepika padukone",0,16],["dev patel",0,17]],Medium:[["dimpi ganguli",1,0],["farhan ahktar",1,1],["govind ahuja",1,2],["hrithick roshan",1,3],["ileana",1,4],["irrfan khan",
1,5],["john abraham",1,6],["kangana ranaut",1,7],["kareena kapoor",1,8],["mahesh babu",1,9],["neetu singh",1,10],["om puri",1,11],["paresh rawal",1,12],["preet kaur",1,13],["priyanka chopra",1,14],["puja gupta",1,15],["ranveer singh",1,16],["saif ali khan",1,17]],Hard:[["salman khan",2,0],["sanjay dutt",2,1],["shah rukh khan",2,2],["shalmali kholgade",2,3],["shantanu mukherjee",2,4],["shilpa shetty",2,5],["shraddha kapoor",2,6],["shreya ghoshal",2,7],["shruti haasan",2,8],["sonakshi sinha",2,9],["sonam kapoor",
2,10],["sonu nigam",2,11],["sushmita sen",2,12],["vidya balan",2,13],["vishal dadlani",2,14],["vishal dadlani",2,14]]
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
function d(n,b,x){
if(x===c&&1===n.nodeType)if(x="data-"+b.replace(sc,"-$1").toLowerCase(),x=n.getAttribute(x),"string"==typeof x){
try{
x="true"===x?!0:"false"===x?!1:"null"===x?null:+x+""===x?+x:tc.test(x)?f.parseJSON(x):x
}catch(e){

}f.data(n,b,x)
}else x=c;
return x
}function j(n){
for(var b in n)if(!("data"===b&&f.isEmptyObject(n[b]))&&"toJSON"!==b)return!1;
return!0
}function g(){
return!1
}function l(){
return!0
}function q(n){
return!n||!n.parentNode||11===n.parentNode.nodeType
}function s(n,
b){
do n=n[b];
while(n&&1!==n.nodeType);
return n
}function e(n,b,c){
b=b||0;
if(f.isFunction(b))return f.grep(n,function(n,f){
return!!b.call(n,f,n)===c
});
if(b.nodeType)return f.grep(n,function(n){
return n===b===c
});
if("string"==typeof b){
var e=f.grep(n,function(n){
return 1===n.nodeType
});
if(uc.test(b))return f.filter(b,e,!c);
b=f.filter(b,e)
}return f.grep(n,function(n){
return 0<=f.inArray(n,b)===c
})
}function m(n){
var b=ub.split("|");
n=n.createDocumentFragment();
if(n.createElement)for(;
b.length;
)n.createElement(b.pop());

return n
}function p(n,b){
if(1===b.nodeType&&f.hasData(n)){
var c,e,d;
e=f._data(n);
var B=f._data(b,e),u=e.events;
if(u)for(c in delete B.handle,B.events={

},u){
e=0;
for(d=u[c].length;
e<d;
e++)f.event.add(b,c,u[c][e])
}B.data&&(B.data=f.extend({

},B.data))
}
}function r(n,b){
var c;
1===b.nodeType&&(b.clearAttributes&&b.clearAttributes(),b.mergeAttributes&&b.mergeAttributes(n),c=b.nodeName.toLowerCase(),"object"===c?(b.parentNode&&(b.outerHTML=n.outerHTML),f.support.html5Clone&&n.innerHTML&&!f.trim(b.innerHTML)&&
(b.innerHTML=n.innerHTML)):"input"===c&&vb.test(n.type)?(b.defaultChecked=b.checked=n.checked,b.value!==n.value&&(b.value=n.value)):"option"===c?b.selected=n.defaultSelected:"input"===c||"textarea"===c?b.defaultValue=n.defaultValue:"script"===c&&b.text!==n.text&&(b.text=n.text),b.removeAttribute(f.expando))
}function t(n){
return"undefined"!=typeof n.getElementsByTagName?n.getElementsByTagName("*"):"undefined"!=typeof n.querySelectorAll?n.querySelectorAll("*"):[]
}function v(n){
vb.test(n.type)&&(n.defaultChecked=
n.checked)
}function G(n,b){
if(b in n)return b;
for(var c=b.charAt(0).toUpperCase()+b.slice(1),f=b,e=wb.length;
e--;
)if(b=wb[e]+c,b in n)return b;
return f
}function C(n,b){
return n=b||n,"none"===f.css(n,"display")||!f.contains(n.ownerDocument,n)
}function H(n,b){
for(var c,e,d=[],B=0,u=n.length;
B<u;
B++)c=n[B],c.style&&(d[B]=f._data(c,"olddisplay"),b?(!d[B]&&"none"===c.style.display&&(c.style.display=""),""===c.style.display&&C(c)&&(d[B]=f._data(c,"olddisplay",ca(c.nodeName)))):(e=N(c,"display"),!d[B]&&
"none"!==e&&f._data(c,"olddisplay",e)));
for(B=0;
B<u;
B++)if(c=n[B],c.style&&(!b||"none"===c.style.display||""===c.style.display))c.style.display=b?d[B]||"":"none";
return n
}function F(n,b,c){
return(n=vc.exec(b))?Math.max(0,n[1]-(c||0))+(n[2]||"px"):b
}function D(n,b,c,e){
b=c===(e?"border":"content")?4:"width"===b?1:0;
for(var d=0;
4>b;
b+=2)"margin"===c&&(d+=f.css(n,c+da[b],!0)),e?("content"===c&&(d-=parseFloat(N(n,"padding"+da[b]))||0),"margin"!==c&&(d-=parseFloat(N(n,"border"+da[b]+"Width"))||0)):(d+=
parseFloat(N(n,"padding"+da[b]))||0,"padding"!==c&&(d+=parseFloat(N(n,"border"+da[b]+"Width"))||0));
return d
}function Y(n,b,c){
var e="width"===b?n.offsetWidth:n.offsetHeight,d=!0,B=f.support.boxSizing&&"border-box"===f.css(n,"boxSizing");
if(0>=e||null==e){
e=N(n,b);
if(0>e||null==e)e=n.style[b];
if(xa.test(e))return e;
d=B&&(f.support.boxSizingReliable||e===n.style[b]);
e=parseFloat(e)||0
}return e+D(n,b,c||(B?"border":"content"),d)+"px"
}function ca(n){
if(Wa[n])return Wa[n];
var b=f("<"+n+">").appendTo(z.body),
c=b.css("display");
b.remove();
if("none"===c||""===c){
ka=z.body.appendChild(ka||f.extend(z.createElement("iframe"),{
frameBorder:0,width:0,height:0
}));
if(!la||!ka.createElement)la=(ka.contentWindow||ka.contentDocument).document,la.write("<!doctype html><html><body>"),la.close();
b=la.body.appendChild(la.createElement(n));
c=N(b,"display");
z.body.removeChild(ka)
}return Wa[n]=c,c
}function I(n,b,c,e){
var d;
if(f.isArray(b))f.each(b,function(b,y){
c||wc.test(n)?e(n,y):I(n+"["+("object"==typeof y?b:"")+"]",
y,c,e)
});
else if(!c&&"object"===f.type(b))for(d in b)I(n+"["+d+"]",b[d],c,e);
else e(n,b)
}function xb(n){
return function(b,c){
"string"!=typeof b&&(c=b,b="*");
var e,d,B=b.toLowerCase().split(ea),u=0,g=B.length;
if(f.isFunction(c))for(;
u<g;
u++)e=B[u],(d=/^\+/.test(e))&&(e=e.substr(1)||"*"),e=n[e]=n[e]||[],e[d?"unshift":"push"](c)
}
}function ya(n,b,x,f,e,d){
e=e||b.dataTypes[0];
d=d||{

};
d[e]=!0;
var u;
e=n[e];
for(var g=0,m=e?e.length:0,j=n===Xa;
g<m&&(j||!u);
g++)u=e[g](b,x,f),"string"==typeof u&&(!j||d[u]?u=
c:(b.dataTypes.unshift(u),u=ya(n,b,x,f,u,d)));
return(j||!u)&&!d["*"]&&(u=ya(n,b,x,f,"*",d)),u
}function yb(n,b){
var x,e,d=f.ajaxSettings.flatOptions||{

};
for(x in b)b[x]!==c&&((d[x]?n:e||(e={

}))[x]=b[x]);
e&&f.extend(!0,n,e)
}function zb(){
try{
return new b.XMLHttpRequest
}catch(n){

}
}function Ab(){
return setTimeout(function(){
za=c
},0),za=f.now()
}function Bb(n,b,c){
var e,d=0,B=Aa.length,u=f.Deferred().always(function(){
delete g.elem
}),g=function(){
for(var b=za||Ab(),b=Math.max(0,m.startTime+m.duration-b),
y=1-(b/m.duration||0),c=0,x=m.tweens.length;
c<x;
c++)m.tweens[c].run(y);
return u.notifyWith(n,[m,y,b]),1>y&&x?b:(u.resolveWith(n,[m]),!1)
},m=u.promise({
elem:n,props:f.extend({

},b),opts:f.extend(!0,{
specialEasing:{

}
},c),originalProperties:b,originalOptions:c,startTime:za||Ab(),duration:c.duration,tweens:[],createTween:function(b,y){
var c=f.Tween(n,m.opts,b,y,m.opts.specialEasing[b]||m.opts.easing);
return m.tweens.push(c),c
},stop:function(b){
for(var y=0,c=b?m.tweens.length:0;
y<c;
y++)m.tweens[y].run(1);

return b?u.resolveWith(n,[m,b]):u.rejectWith(n,[m,b]),this
}
});
b=m.props;
c=m.opts.specialEasing;
var j,l,p,r;
for(e in b)if(j=f.camelCase(e),l=c[j],p=b[e],f.isArray(p)&&(l=p[1],p=b[e]=p[0]),e!==j&&(b[j]=p,delete b[e]),(r=f.cssHooks[j])&&"expand"in r)for(e in p=r.expand(p),delete b[j],p)e in b||(b[e]=p[e],c[e]=l);
else c[j]=l;
for(;
d<B;
d++)if(e=Aa[d].call(m,n,b,m.opts))return e;
var t=m;
f.each(b,function(n,b){
for(var y=(ra[n]||[]).concat(ra["*"]),c=0,x=y.length;
c<x&&!y[c].call(t,n,b);
c++);

});
return f.isFunction(m.opts.start)&&
m.opts.start.call(n,m),f.fx.timer(f.extend(g,{
anim:m,queue:m.opts.queue,elem:n
})),m.progress(m.opts.progress).done(m.opts.done,m.opts.complete).fail(m.opts.fail).always(m.opts.always)
}function O(n,b,c,f,e){
return new O.prototype.init(n,b,c,f,e)
}function Ba(n,b){
var c,f={
height:n
},e=0;
for(b=b?1:0;
4>e;
e+=2-b)c=da[e],f["margin"+c]=f["padding"+c]=n;
return b&&(f.opacity=f.width=n),f
}function Cb(n){
return f.isWindow(n)?n:9===n.nodeType?n.defaultView||n.parentWindow:!1
}var Db,Ca,z=b.document,yc=b.location,
zc=b.navigator,Ac=b.jQuery,Bc=b.$,Eb=Array.prototype.push,X=Array.prototype.slice,Fb=Array.prototype.indexOf,Cc=Object.prototype.toString,Ya=Object.prototype.hasOwnProperty,Za=String.prototype.trim,f=function(n,b){
return new f.fn.init(n,b,Db)
},Da=/[\-+]?(?:\d*\.|)\d+(?:[eE][\-+]?\d+|)/.source,Dc=/\S/,ea=/\s+/,Ec=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,Fc=/^(?:[^#<]*(<[\w\W]+>)[^>]*$|#([\w\-]*)$)/,Gb=/^<(\w+)\s*\/?>(?:<\/\1>|)$/,Gc=/^[\],:{

}\s]*$/,Hc=/(?:^|:|,)(?:\s*\[)+/g,Ic=/\\(?:["\\\/bfnrt]|u[\da-fA-F]{
4
})/g,
Jc=/"[^"\\\r\n]*"|true|false|null|-?(?:\d\d*\.|)\d+(?:[eE][\-+]?\d+|)/g,Kc=/^-ms-/,Lc=/-([\da-z])/gi,Mc=function(n,b){
return(b+"").toUpperCase()
},Ea=function(){
z.addEventListener?(z.removeEventListener("DOMContentLoaded",Ea,!1),f.ready()):"complete"===z.readyState&&(z.detachEvent("onreadystatechange",Ea),f.ready())
},Hb={

};
f.fn=f.prototype={
constructor:f,init:function(n,b,x){
var e,d;
if(!n)return this;
if(n.nodeType)return this.context=this[0]=n,this.length=1,this;
if("string"==typeof n){
"<"===n.charAt(0)&&
">"===n.charAt(n.length-1)&&3<=n.length?e=[null,n,null]:e=Fc.exec(n);
if(e&&(e[1]||!b)){
if(e[1])return b=b instanceof f?b[0]:b,d=b&&b.nodeType?b.ownerDocument||b:z,n=f.parseHTML(e[1],d,!0),Gb.test(e[1])&&f.isPlainObject(b)&&this.attr.call(n,b,!0),f.merge(this,n);
if((b=z.getElementById(e[2]))&&b.parentNode){
if(b.id!==e[2])return x.find(n);
this.length=1;
this[0]=b
}return this.context=z,this.selector=n,this
}return!b||b.jquery?(b||x).find(n):this.constructor(b).find(n)
}return f.isFunction(n)?x.ready(n):
(n.selector!==c&&(this.selector=n.selector,this.context=n.context),f.makeArray(n,this))
},selector:"",jquery:"1.8.2",length:0,size:function(){
return this.length
},toArray:function(){
return X.call(this)
},get:function(n){
return null==n?this.toArray():0>n?this[this.length+n]:this[n]
},pushStack:function(n,b,c){
n=f.merge(this.constructor(),n);
return n.prevObject=this,n.context=this.context,"find"===b?n.selector=this.selector+(this.selector?" ":"")+c:b&&(n.selector=this.selector+"."+b+"("+c+")"),n
},each:function(n,
b){
return f.each(this,n,b)
},ready:function(n){
return f.ready.promise().done(n),this
},eq:function(n){
return n=+n,-1===n?this.slice(n):this.slice(n,n+1)
},first:function(){
return this.eq(0)
},last:function(){
return this.eq(-1)
},slice:function(){
return this.pushStack(X.apply(this,arguments),"slice",X.call(arguments).join(","))
},map:function(n){
return this.pushStack(f.map(this,function(b,c){
return n.call(b,c,b)
}))
},end:function(){
return this.prevObject||this.constructor(null)
},push:Eb,sort:[].sort,splice:[].splice
};

f.fn.init.prototype=f.fn;
f.extend=f.fn.extend=function(){
var n,b,x,e,d,m,u=arguments[0]||{

},g=1,j=arguments.length,p=!1;
"boolean"==typeof u&&(p=u,u=arguments[1]||{

},g=2);
"object"!=typeof u&&!f.isFunction(u)&&(u={

});
for(j===g&&(u=this,--g);
g<j;
g++)if(null!=(n=arguments[g]))for(b in n)x=u[b],e=n[b],u!==e&&(p&&e&&(f.isPlainObject(e)||(d=f.isArray(e)))?(d?(d=!1,m=x&&f.isArray(x)?x:[]):m=x&&f.isPlainObject(x)?x:{

},u[b]=f.extend(p,m,e)):e!==c&&(u[b]=e));
return u
};
f.extend({
noConflict:function(n){
return b.$===
f&&(b.$=Bc),n&&b.jQuery===f&&(b.jQuery=Ac),f
},isReady:!1,readyWait:1,holdReady:function(n){
n?f.readyWait++:f.ready(!0)
},ready:function(n){
if(!(!0===n?--f.readyWait:f.isReady)){
if(!z.body)return setTimeout(f.ready,1);
f.isReady=!0;
!0!==n&&0<--f.readyWait||(Ca.resolveWith(z,[f]),f.fn.trigger&&f(z).trigger("ready").off("ready"))
}
},isFunction:function(n){
return"function"===f.type(n)
},isArray:Array.isArray||function(n){
return"array"===f.type(n)
},isWindow:function(n){
return null!=n&&n==n.window
},isNumeric:function(n){
return!isNaN(parseFloat(n))&&
isFinite(n)
},type:function(n){
return null==n?String(n):Hb[Cc.call(n)]||"object"
},isPlainObject:function(n){
if(!n||"object"!==f.type(n)||n.nodeType||f.isWindow(n))return!1;
try{
if(n.constructor&&!Ya.call(n,"constructor")&&!Ya.call(n.constructor.prototype,"isPrototypeOf"))return!1
}catch(b){
return!1
}for(var x in n);
return x===c||Ya.call(n,x)
},isEmptyObject:function(n){
for(var b in n)return!1;
return!0
},error:function(n){
throw Error(n);

},parseHTML:function(n,b,c){
var e;
return!n||"string"!=typeof n?null:
("boolean"==typeof b&&(c=b,b=0),b=b||z,(e=Gb.exec(n))?[b.createElement(e[1])]:(e=f.buildFragment([n],b,c?null:[]),f.merge([],(e.cacheable?f.clone(e.fragment):e.fragment).childNodes)))
},parseJSON:function(n){
if(!n||"string"!=typeof n)return null;
n=f.trim(n);
if(b.JSON&&b.JSON.parse)return b.JSON.parse(n);
if(Gc.test(n.replace(Ic,"@").replace(Jc,"]").replace(Hc,"")))return(new Function("return "+n))();
f.error("Invalid JSON: "+n)
},parseXML:function(n){
var y,x;
if(!n||"string"!=typeof n)return null;
try{
b.DOMParser?
(x=new DOMParser,y=x.parseFromString(n,"text/xml")):(y=new ActiveXObject("Microsoft.XMLDOM"),y.async="false",y.loadXML(n))
}catch(e){
y=c
}return(!y||!y.documentElement||y.getElementsByTagName("parsererror").length)&&f.error("Invalid XML: "+n),y
},noop:function(){

},globalEval:function(n){
n&&Dc.test(n)&&(b.execScript||function(n){
b.eval.call(b,n)
})(n)
},camelCase:function(n){
return n.replace(Kc,"ms-").replace(Lc,Mc)
},nodeName:function(n,b){
return n.nodeName&&n.nodeName.toLowerCase()===b.toLowerCase()
},
each:function(n,b,x){
var e,d=0,g=n.length,u=g===c||f.isFunction(n);
if(x)if(u)for(e in n){
if(!1===b.apply(n[e],x))break
}else for(;
d<g&&!1!==b.apply(n[d++],x);
);
else if(u)for(e in n){
if(!1===b.call(n[e],e,n[e]))break
}else for(;
d<g&&!1!==b.call(n[d],d,n[d++]);
);
return n
},trim:Za&&!Za.call("\ufeff\u00a0")?function(n){
return null==n?"":Za.call(n)
}:function(n){
return null==n?"":(n+"").replace(Ec,"")
},makeArray:function(n,b){
var c,e=b||[];
return null!=n&&(c=f.type(n),null==n.length||"string"===c||"function"===
c||"regexp"===c||f.isWindow(n)?Eb.call(e,n):f.merge(e,n)),e
},inArray:function(n,b,c){
var e;
if(b){
if(Fb)return Fb.call(b,n,c);
e=b.length;
for(c=c?0>c?Math.max(0,e+c):c:0;
c<e;
c++)if(c in b&&b[c]===n)return c
}return-1
},merge:function(n,b){
var e=b.length,f=n.length,d=0;
if("number"==typeof e)for(;
d<e;
d++)n[f++]=b[d];
else for(;
b[d]!==c;
)n[f++]=b[d++];
return n.length=f,n
},grep:function(n,b,c){
var e,f=[],d=0,u=n.length;
for(c=!!c;
d<u;
d++)e=!!b(n[d],d),c!==e&&f.push(n[d]);
return f
},map:function(n,b,e){
var d,
qa,g=[],u=0,m=n.length;
if(n instanceof f||m!==c&&"number"==typeof m&&(0<m&&n[0]&&n[m-1]||0===m||f.isArray(n)))for(;
u<m;
u++)d=b(n[u],u,e),null!=d&&(g[g.length]=d);
else for(qa in n)d=b(n[qa],qa,e),null!=d&&(g[g.length]=d);
return g.concat.apply([],g)
},guid:1,proxy:function(n,b){
var e,d,g;
return"string"==typeof b&&(e=n[b],b=n,n=e),f.isFunction(n)?(d=X.call(arguments,2),g=function(){
return n.apply(b,d.concat(X.call(arguments)))
},g.guid=n.guid=n.guid||f.guid++,g):c
},access:function(n,b,e,d,g,m,u){
var j,
p=null==e,l=0,r=n.length;
if(e&&"object"==typeof e){
for(l in e)f.access(n,b,l,e[l],1,m,d);
g=1
}else if(d!==c){
j=u===c&&f.isFunction(d);
p&&(j?(j=b,b=function(n,b,c){
return j.call(f(n),c)
}):(b.call(n,d),b=null));
if(b)for(;
l<r;
l++)b(n[l],e,j?d.call(n[l],l,b(n[l],e)):d,u);
g=1
}return g?n:p?b.call(n):r?b(n[0],e):m
},now:function(){
return(new Date).getTime()
}
});
f.ready.promise=function(n){
if(!Ca)if(Ca=f.Deferred(),"complete"===z.readyState)setTimeout(f.ready,1);
else if(z.addEventListener)z.addEventListener("DOMContentLoaded",
Ea,!1),b.addEventListener("load",f.ready,!1);
else{
z.attachEvent("onreadystatechange",Ea);
b.attachEvent("onload",f.ready);
var c=!1;
try{
c=null==b.frameElement&&z.documentElement
}catch(e){

}c&&c.doScroll&&function qa(){
if(!f.isReady){
try{
c.doScroll("left")
}catch(n){
return setTimeout(qa,50)
}f.ready()
}
}()
}return Ca.promise(n)
};
f.each("Boolean Number String Function Array Date RegExp Object".split(" "),function(n,b){
Hb["[object "+b+"]"]=b.toLowerCase()
});
Db=f(z);
var Ib={

};
f.Callbacks=function(n){
var b;
if("string"==
typeof n){
if(!(b=Ib[n])){
b=n;
var e=Ib[b]={

};
b=(f.each(b.split(ea),function(b,n){
e[n]=!0
}),e)
}
}else b=f.extend({

},n);
n=b;
var d,g,m,u,j,l,p=[],r=!n.once&&[],t=function(b){
d=n.memory&&b;
g=!0;
l=u||0;
u=0;
j=p.length;
for(m=!0;
p&&l<j;
l++)if(!1===p[l].apply(b[0],b[1])&&n.stopOnFalse){
d=!1;
break
}m=!1;
p&&(r?r.length&&t(r.shift()):d?p=[]:v.disable())
},v={
add:function(){
if(p){
var b=p.length;
(function xc(b){
f.each(b,function(b,c){
var y=f.type(c);
"function"===y&&(!n.unique||!v.has(c))?p.push(c):c&&c.length&&"string"!==
y&&xc(c)
})
})(arguments);
m?j=p.length:d&&(u=b,t(d))
}return this
},remove:function(){
return p&&f.each(arguments,function(b,n){
for(var c;
-1<(c=f.inArray(n,p,c));
)p.splice(c,1),m&&(c<=j&&j--,c<=l&&l--)
}),this
},has:function(b){
return-1<f.inArray(b,p)
},empty:function(){
return p=[],this
},disable:function(){
return p=r=d=c,this
},disabled:function(){
return!p
},lock:function(){
return r=c,d||v.disable(),this
},locked:function(){
return!r
},fireWith:function(b,n){
return n=n||[],n=[b,n.slice?n.slice():n],p&&(!g||r)&&
(m?r.push(n):t(n)),this
},fire:function(){
return v.fireWith(this,arguments),this
},fired:function(){
return!!g
}
};
return v
};
f.extend({
Deferred:function(b){
var c=[["resolve","done",f.Callbacks("once memory"),"resolved"],["reject","fail",f.Callbacks("once memory"),"rejected"],["notify","progress",f.Callbacks("memory")]],e="pending",d={
state:function(){
return e
},always:function(){
return g.done(arguments).fail(arguments),this
},then:function(){
var b=arguments;
return f.Deferred(function(n){
f.each(c,function(c,
y){
var e=y[0],x=b[c];
g[y[1]](f.isFunction(x)?function(){
var b=x.apply(this,arguments);
b&&f.isFunction(b.promise)?b.promise().done(n.resolve).fail(n.reject).progress(n.notify):n[e+"With"](this===g?n:this,[b])
}:n[e])
});
b=null
}).promise()
},promise:function(b){
return null!=b?f.extend(b,d):d
}
},g={

};
return d.pipe=d.then,f.each(c,function(b,n){
var f=n[2],m=n[3];
d[n[1]]=f.add;
m&&f.add(function(){
e=m
},c[b^1][2].disable,c[2][2].lock);
g[n[0]]=f.fire;
g[n[0]+"With"]=f.fireWith
}),d.promise(g),b&&b.call(g,g),g
},
when:function(b){
var c=0,e=X.call(arguments),d=e.length,g=1!==d||b&&f.isFunction(b.promise)?d:0,m=1===g?b:f.Deferred(),u=function(b,n,c){
return function(y){
n[b]=this;
c[b]=1<arguments.length?X.call(arguments):y;
c===j?m.notifyWith(n,c):--g||m.resolveWith(n,c)
}
},j,p,l;
if(1<d){
j=Array(d);
p=Array(d);
for(l=Array(d);
c<d;
c++)e[c]&&f.isFunction(e[c].promise)?e[c].promise().done(u(c,l,e)).fail(m.reject).progress(u(c,p,j)):--g
}return g||m.resolveWith(l,e),m.promise()
}
});
var Nc=f,$a,M,Fa,fa,Ga,Ha,Q,ga,Ia,ab,
sa,Jb,J=z.createElement("div");
J.setAttribute("className","t");
J.innerHTML="  <link/><table></table><a href='/a'>a</a><input type='checkbox'/>";
Fa=J.getElementsByTagName("*");
fa=J.getElementsByTagName("a")[0];
fa.style.cssText="top:1px;
float:left;
opacity:.5";
if(!Fa||!Fa.length)$a={

};
else{
Ga=z.createElement("select");
Ha=Ga.appendChild(z.createElement("option"));
Q=J.getElementsByTagName("input")[0];
M={
leadingWhitespace:3===J.firstChild.nodeType,tbody:!J.getElementsByTagName("tbody").length,htmlSerialize:!!J.getElementsByTagName("link").length,
style:/top/.test(fa.getAttribute("style")),hrefNormalized:"/a"===fa.getAttribute("href"),opacity:/^0.5/.test(fa.style.opacity),cssFloat:!!fa.style.cssFloat,checkOn:"on"===Q.value,optSelected:Ha.selected,getSetAttribute:"t"!==J.className,enctype:!!z.createElement("form").enctype,html5Clone:"<:nav></:nav>"!==z.createElement("nav").cloneNode(!0).outerHTML,boxModel:"CSS1Compat"===z.compatMode,submitBubbles:!0,changeBubbles:!0,focusinBubbles:!1,deleteExpando:!0,noCloneEvent:!0,inlineBlockNeedsLayout:!1,
shrinkWrapBlocks:!1,reliableMarginRight:!0,boxSizingReliable:!0,pixelPosition:!1
};
Q.checked=!0;
M.noCloneChecked=Q.cloneNode(!0).checked;
Ga.disabled=!0;
M.optDisabled=!Ha.disabled;
try{
delete J.test
}catch(Pd){
M.deleteExpando=!1
}!J.addEventListener&&J.attachEvent&&J.fireEvent&&(J.attachEvent("onclick",Jb=function(){
M.noCloneEvent=!1
}),J.cloneNode(!0).fireEvent("onclick"),J.detachEvent("onclick",Jb));
Q=z.createElement("input");
Q.value="t";
Q.setAttribute("type","radio");
M.radioValue="t"===Q.value;
Q.setAttribute("checked",
"checked");
Q.setAttribute("name","t");
J.appendChild(Q);
ga=z.createDocumentFragment();
ga.appendChild(J.lastChild);
M.checkClone=ga.cloneNode(!0).cloneNode(!0).lastChild.checked;
M.appendChecked=Q.checked;
ga.removeChild(Q);
ga.appendChild(J);
if(J.attachEvent)for(ab in{
submit:!0,change:!0,focusin:!0
})Ia="on"+ab,(sa=Ia in J)||(J.setAttribute(Ia,"return;
"),sa="function"==typeof J[Ia]),M[ab+"Bubbles"]=sa;
$a=(f(function(){
var n,c,e,f,d=z.getElementsByTagName("body")[0];
d&&(n=z.createElement("div"),n.style.cssText=
"visibility:hidden;
border:0;
width:0;
height:0;
position:static;
top:0;
margin-top:1px",d.insertBefore(n,d.firstChild),c=z.createElement("div"),n.appendChild(c),c.innerHTML="<table><tr><td></td><td>t</td></tr></table>",e=c.getElementsByTagName("td"),e[0].style.cssText="padding:0;
margin:0;
border:0;
display:none",sa=0===e[0].offsetHeight,e[0].style.display="",e[1].style.display="none",M.reliableHiddenOffsets=sa&&0===e[0].offsetHeight,c.innerHTML="",c.style.cssText="box-sizing:border-box;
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
M.boxSizing=4===c.offsetWidth,M.doesNotIncludeMarginInBodyOffset=1!==d.offsetTop,b.getComputedStyle&&(M.pixelPosition="1%"!==(b.getComputedStyle(c,null)||{

}).top,M.boxSizingReliable="4px"===(b.getComputedStyle(c,null)||{
width:"4px"
}).width,f=z.createElement("div"),f.style.cssText=c.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
",f.style.marginRight=f.style.width="0",c.style.width="1px",c.appendChild(f),M.reliableMarginRight=!parseFloat((b.getComputedStyle(f,null)||{

}).marginRight)),
"undefined"!=typeof c.style.zoom&&(c.innerHTML="",c.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
width:1px;
padding:1px;
display:inline;
zoom:1",M.inlineBlockNeedsLayout=3===c.offsetWidth,c.style.display="block",c.style.overflow="visible",c.innerHTML="<div></div>",c.firstChild.style.width="5px",M.shrinkWrapBlocks=3!==c.offsetWidth,n.style.zoom=1),d.removeChild(n))
}),ga.removeChild(J),Fa=fa=Ga=Ha=Q=ga=J=null,M)
}Nc.support=$a;
var tc=/(?:\{
[\s\S]*\
}|\[[\s\S]*\])$/,sc=/([A-Z])/g;

f.extend({
cache:{

},deletedIds:[],uuid:0,expando:"jQuery"+(f.fn.jquery+Math.random()).replace(/\D/g,""),noData:{
embed:!0,object:"clsid:D27CDB6E-AE6D-11cf-96B8-444553540000",applet:!0
},hasData:function(b){
return b=b.nodeType?f.cache[b[f.expando]]:b[f.expando],!!b&&!j(b)
},data:function(b,y,e,d){
if(f.acceptData(b)){
var g,m,u=f.expando,j="string"==typeof y,p=b.nodeType,l=p?f.cache:b,r=p?b[u]:b[u]&&u;
if(r&&l[r]&&(d||l[r].data)||!(j&&e===c)){
r||(p?b[u]=r=f.deletedIds.pop()||f.guid++:r=u);
l[r]||(l[r]={

},
p||(l[r].toJSON=f.noop));
if("object"==typeof y||"function"==typeof y)d?l[r]=f.extend(l[r],y):l[r].data=f.extend(l[r].data,y);
return g=l[r],d||(g.data||(g.data={

}),g=g.data),e!==c&&(g[f.camelCase(y)]=e),j?(m=g[y],null==m&&(m=g[f.camelCase(y)])):m=g,m
}
}
},removeData:function(b,c,e){
if(f.acceptData(b)){
var d,g,m,u=b.nodeType,p=u?f.cache:b,l=u?b[f.expando]:f.expando;
if(p[l]){
if(c&&(d=e?p[l]:p[l].data)){
f.isArray(c)||(c in d?c=[c]:(c=f.camelCase(c),c in d?c=[c]:c=c.split(" ")));
g=0;
for(m=c.length;
g<m;
g++)delete d[c[g]];

if(!(e?j:f.isEmptyObject)(d))return
}if(e||!(delete p[l].data,!j(p[l])))u?f.cleanData([b],!0):f.support.deleteExpando||p!=p.window?delete p[l]:p[l]=null
}
}
},_data:function(b,c,e){
return f.data(b,c,e,!0)
},acceptData:function(b){
var c=b.nodeName&&f.noData[b.nodeName.toLowerCase()];
return!c||!0!==c&&b.getAttribute("classid")===c
}
});
f.fn.extend({
data:function(b,y){
var e,wa,g,m,u,j=this[0],p=0,l=null;
if(b===c){
if(this.length&&(l=f.data(j),1===j.nodeType&&!f._data(j,"parsedAttrs"))){
g=j.attributes;
for(u=
g.length;
p<u;
p++)m=g[p].name,m.indexOf("data-")||(m=f.camelCase(m.substring(5)),d(j,m,l[m]));
f._data(j,"parsedAttrs",!0)
}return l
}return"object"==typeof b?this.each(function(){
f.data(this,b)
}):(e=b.split(".",2),e[1]=e[1]?"."+e[1]:"",wa=e[1]+"!",f.access(this,function(y){
if(y===c)return l=this.triggerHandler("getData"+wa,[e[0]]),l===c&&j&&(l=f.data(j,b),l=d(j,b,l)),l===c&&e[1]?this.data(e[0]):l;
e[1]=y;
this.each(function(){
var c=f(this);
c.triggerHandler("setData"+wa,e);
f.data(this,b,y);
c.triggerHandler("changeData"+
wa,e)
})
},null,y,1<arguments.length,null,!1))
},removeData:function(b){
return this.each(function(){
f.removeData(this,b)
})
}
});
f.extend({
queue:function(b,c,e){
var d;
if(b)return c=(c||"fx")+"queue",d=f._data(b,c),e&&(!d||f.isArray(e)?d=f._data(b,c,f.makeArray(e)):d.push(e)),d||[]
},dequeue:function(b,c){
c=c||"fx";
var e=f.queue(b,c),d=e.length,g=e.shift(),m=f._queueHooks(b,c),u=function(){
f.dequeue(b,c)
};
"inprogress"===g&&(g=e.shift(),d--);
g&&("fx"===c&&e.unshift("inprogress"),delete m.stop,g.call(b,u,m));

!d&&m&&m.empty.fire()
},_queueHooks:function(b,c){
var e=c+"queueHooks";
return f._data(b,e)||f._data(b,e,{
empty:f.Callbacks("once memory").add(function(){
f.removeData(b,c+"queue",!0);
f.removeData(b,e,!0)
})
})
}
});
f.fn.extend({
queue:function(b,e){
var d=2;
return"string"!=typeof b&&(e=b,b="fx",d--),arguments.length<d?f.queue(this[0],b):e===c?this:this.each(function(){
var c=f.queue(this,b,e);
f._queueHooks(this,b);
"fx"===b&&"inprogress"!==c[0]&&f.dequeue(this,b)
})
},dequeue:function(b){
return this.each(function(){
f.dequeue(this,
b)
})
},delay:function(b,c){
return b=f.fx?f.fx.speeds[b]||b:b,c=c||"fx",this.queue(c,function(c,e){
var y=setTimeout(c,b);
e.stop=function(){
clearTimeout(y)
}
})
},clearQueue:function(b){
return this.queue(b||"fx",[])
},promise:function(b,e){
var d,g=1,m=f.Deferred(),j=this,u=this.length,l=function(){
--g||m.resolveWith(j,[j])
};
"string"!=typeof b&&(e=b,b=c);
for(b=b||"fx";
u--;
)(d=f._data(j[u],b+"queueHooks"))&&d.empty&&(g++,d.empty.add(l));
return l(),m.promise(e)
}
});
var Z,Kb,Lb,Mb=/[\t\r\n]/g,Oc=/\r/g,Pc=/^(?:button|input)$/i,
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
}catch(e){

}
})
},addClass:function(b){
var c,e,d,g,m,u,j;
if(f.isFunction(b))return this.each(function(c){
f(this).addClass(b.call(this,c,this.className))
});
if(b&&"string"==typeof b){
c=b.split(ea);
e=0;
for(d=this.length;
e<d;
e++)if(g=this[e],1===g.nodeType)if(!g.className&&1===c.length)g.className=b;
else{
m=" "+g.className+" ";
u=0;
for(j=c.length;
u<j;
u++)0>m.indexOf(" "+c[u]+" ")&&(m+=c[u]+" ");
g.className=f.trim(m)
}
}return this
},removeClass:function(b){
var e,
d,g,m,j,u,l;
if(f.isFunction(b))return this.each(function(c){
f(this).removeClass(b.call(this,c,this.className))
});
if(b&&"string"==typeof b||b===c){
e=(b||"").split(ea);
u=0;
for(l=this.length;
u<l;
u++)if(g=this[u],1===g.nodeType&&g.className){
d=(" "+g.className+" ").replace(Mb," ");
m=0;
for(j=e.length;
m<j;
m++)for(;
0<=d.indexOf(" "+e[m]+" ");
)d=d.replace(" "+e[m]+" "," ");
g.className=b?f.trim(d):""
}
}return this
},toggleClass:function(b,c){
var e=typeof b,d="boolean"==typeof c;
return f.isFunction(b)?this.each(function(e){
f(this).toggleClass(b.call(this,
e,this.className,c),c)
}):this.each(function(){
if("string"===e)for(var g,m=0,u=f(this),j=c,l=b.split(ea);
g=l[m++];
)j=d?j:!u.hasClass(g),u[j?"addClass":"removeClass"](g);
else if("undefined"===e||"boolean"===e)this.className&&f._data(this,"__className__",this.className),this.className=this.className||!1===b?"":f._data(this,"__className__")||""
})
},hasClass:function(b){
b=" "+b+" ";
for(var c=0,e=this.length;
c<e;
c++)if(1===this[c].nodeType&&0<=(" "+this[c].className+" ").replace(Mb," ").indexOf(b))return!0;

return!1
},val:function(b){
var e,d,g,m=this[0];
if(arguments.length)return g=f.isFunction(b),this.each(function(d){
var x,m=f(this);
if(1===this.nodeType&&(g?x=b.call(this,d,m.val()):x=b,null==x?x="":"number"==typeof x?x+="":f.isArray(x)&&(x=f.map(x,function(b){
return null==b?"":b+""
})),e=f.valHooks[this.type]||f.valHooks[this.nodeName.toLowerCase()],!e||!("set"in e)||e.set(this,x,"value")===c))this.value=x
});
if(m)return e=f.valHooks[m.type]||f.valHooks[m.nodeName.toLowerCase()],e&&"get"in e&&(d=e.get(m,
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
var c,e,d=b.selectedIndex,g=[],m=b.options,u="select-one"===b.type;
if(0>d)return null;
b=u?d:0;
for(e=u?d+1:m.length;
b<e;
b++)if(c=m[b],c.selected&&(f.support.optDisabled?!c.disabled:null===c.getAttribute("disabled"))&&(!c.parentNode.disabled||!f.nodeName(c.parentNode,"optgroup"))){
c=f(c).val();

if(u)return c;
g.push(c)
}return u&&!g.length&&m.length?f(m[d]).val():g
},set:function(b,c){
var e=f.makeArray(c);
return f(b).find("option").each(function(){
this.selected=0<=f.inArray(f(this).val(),e)
}),e.length||(b.selectedIndex=-1),e
}
}
},attrFn:{

},attr:function(b,e,d,g){
var m,j,u=b.nodeType;
if(b&&!(3===u||8===u||2===u)){
if(g&&f.isFunction(f.fn[e]))return f(b)[e](d);
if("undefined"==typeof b.getAttribute)return f.prop(b,e,d);
(g=1!==u||!f.isXMLDoc(b))&&(e=e.toLowerCase(),j=f.attrHooks[e]||(Nb.test(e)?Kb:
Z));
if(d!==c){
if(null===d){
f.removeAttr(b,e);
return
}return j&&"set"in j&&g&&(m=j.set(b,d,e))!==c?m:(b.setAttribute(e,d+""),d)
}return j&&"get"in j&&g&&null!==(m=j.get(b,e))?m:(m=b.getAttribute(e),null===m?c:m)
}
},removeAttr:function(b,c){
var e,d,g,m,u=0;
if(c&&1===b.nodeType)for(d=c.split(ea);
u<d.length;
u++)(g=d[u])&&(e=f.propFix[g]||g,m=Nb.test(g),m||f.attr(b,g,""),b.removeAttribute(Ob?g:e),m&&e in b&&(b[e]=!1))
},attrHooks:{
type:{
set:function(b,c){
if(Pc.test(b.nodeName)&&b.parentNode)f.error("type property can't be changed");

else if(!f.support.radioValue&&"radio"===c&&f.nodeName(b,"input")){
var e=b.value;
return b.setAttribute("type",c),e&&(b.value=e),c
}
}
},value:{
get:function(b,c){
return Z&&f.nodeName(b,"button")?Z.get(b,c):c in b?b.value:null
},set:function(b,c,e){
if(Z&&f.nodeName(b,"button"))return Z.set(b,c,e);
b.value=c
}
}
},propFix:{
tabindex:"tabIndex",readonly:"readOnly","for":"htmlFor","class":"className",maxlength:"maxLength",cellspacing:"cellSpacing",cellpadding:"cellPadding",rowspan:"rowSpan",colspan:"colSpan",usemap:"useMap",
frameborder:"frameBorder",contenteditable:"contentEditable"
},prop:function(b,e,d){
var g,m,j,u=b.nodeType;
if(b&&!(3===u||8===u||2===u))return j=1!==u||!f.isXMLDoc(b),j&&(e=f.propFix[e]||e,m=f.propHooks[e]),d!==c?m&&"set"in m&&(g=m.set(b,d,e))!==c?g:b[e]=d:m&&"get"in m&&null!==(g=m.get(b,e))?g:b[e]
},propHooks:{
tabIndex:{
get:function(b){
var e=b.getAttributeNode("tabindex");
return e&&e.specified?parseInt(e.value,10):Qc.test(b.nodeName)||Rc.test(b.nodeName)&&b.href?0:c
}
}
}
});
Kb={
get:function(b,e){
var d,
g=f.prop(b,e);
return!0===g||"boolean"!=typeof g&&(d=b.getAttributeNode(e))&&!1!==d.nodeValue?e.toLowerCase():c
},set:function(b,c,e){
var d;
return!1===c?f.removeAttr(b,e):(d=f.propFix[e]||e,d in b&&(b[d]=!0),b.setAttribute(e,e.toLowerCase())),e
}
};
Ob||(Lb={
name:!0,id:!0,coords:!0
},Z=f.valHooks.button={
get:function(b,e){
var d;
return d=b.getAttributeNode(e),d&&(Lb[e]?""!==d.value:d.specified)?d.value:c
},set:function(b,c,e){
var d=b.getAttributeNode(e);
return d||(d=z.createAttribute(e),b.setAttributeNode(d)),
d.value=c+""
}
},f.each(["width","height"],function(b,c){
f.attrHooks[c]=f.extend(f.attrHooks[c],{
set:function(b,n){
if(""===n)return b.setAttribute(c,"auto"),n
}
})
}),f.attrHooks.contenteditable={
get:Z.get,set:function(b,c,e){
""===c&&(c="false");
Z.set(b,c,e)
}
});
f.support.hrefNormalized||f.each(["href","src","width","height"],function(b,e){
f.attrHooks[e]=f.extend(f.attrHooks[e],{
get:function(b){
b=b.getAttribute(e,2);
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
var bb=/^(?:textarea|input|select)$/i,Pb=/^([^\.]*|)(?:\.(.+)|)$/,Sc=/(?:^|\s)hover(\.\S+|)\b/,Tc=/^key/,Uc=/^(?:mouse|contextmenu)|click/,Qb=/^(?:focusinfocus|focusoutblur)$/,Rb=function(b){
return f.event.special.hover?b:b.replace(Sc,"mouseenter$1 mouseleave$1")
};
f.event={
add:function(b,e,d,g,m){
var j,u,l,p,r,t,v,q,s;
if(!(3===b.nodeType||8===b.nodeType||!e||!d||!(j=f._data(b)))){
d.handler&&(v=d,d=v.handler,m=v.selector);

d.guid||(d.guid=f.guid++);
(l=j.events)||(j.events=l={

});
(u=j.handle)||(j.handle=u=function(b){
return"undefined"!=typeof f&&(!b||f.event.triggered!==b.type)?f.event.dispatch.apply(u.elem,arguments):c
},u.elem=b);
e=f.trim(Rb(e)).split(" ");
for(j=0;
j<e.length;
j++){
p=Pb.exec(e[j])||[];
r=p[1];
t=(p[2]||"").split(".").sort();
s=f.event.special[r]||{

};
r=(m?s.delegateType:s.bindType)||r;
s=f.event.special[r]||{

};
p=f.extend({
type:r,origType:p[1],data:g,handler:d,guid:d.guid,selector:m,needsContext:m&&f.expr.match.needsContext.test(m),
namespace:t.join(".")
},v);
q=l[r];
if(!q&&(q=l[r]=[],q.delegateCount=0,!s.setup||!1===s.setup.call(b,g,t,u)))b.addEventListener?b.addEventListener(r,u,!1):b.attachEvent&&b.attachEvent("on"+r,u);
s.add&&(s.add.call(b,p),p.handler.guid||(p.handler.guid=d.guid));
m?q.splice(q.delegateCount++,0,p):q.push(p);
f.event.global[r]=!0
}b=null
}
},global:{

},remove:function(b,c,e,d,g){
var m,u,j,l,p,r,t,v,q,s,G=f.hasData(b)&&f._data(b);
if(G&&(t=G.events)){
c=f.trim(Rb(c||"")).split(" ");
for(m=0;
m<c.length;
m++)if(u=Pb.exec(c[m])||
[],j=l=u[1],u=u[2],j){
v=f.event.special[j]||{

};
j=(d?v.delegateType:v.bindType)||j;
q=t[j]||[];
p=q.length;
u=u?RegExp("(^|\\.)"+u.split(".").sort().join("\\.(?:.*\\.|)")+"(\\.|$)"):null;
for(r=0;
r<q.length;
r++)s=q[r],(g||l===s.origType)&&(!e||e.guid===s.guid)&&(!u||u.test(s.namespace))&&(!d||d===s.selector||"**"===d&&s.selector)&&(q.splice(r--,1),s.selector&&q.delegateCount--,v.remove&&v.remove.call(b,s));
0===q.length&&p!==q.length&&((!v.teardown||!1===v.teardown.call(b,u,G.handle))&&f.removeEvent(b,
j,G.handle),delete t[j])
}else for(j in t)f.event.remove(b,j+c[m],e,d,!0);
f.isEmptyObject(t)&&(delete G.handle,f.removeData(b,"events",!0))
}
},customEvent:{
getData:!0,setData:!0,changeData:!0
},trigger:function(n,e,d,g){
if(!d||3!==d.nodeType&&8!==d.nodeType){
var m,j,u,l,p,r,t,v=n.type||n;
l=[];
if(!Qb.test(v+f.event.triggered)&&(0<=v.indexOf("!")&&(v=v.slice(0,-1),m=!0),0<=v.indexOf(".")&&(l=v.split("."),v=l.shift(),l.sort()),d&&!f.event.customEvent[v]||f.event.global[v]))if(n="object"==typeof n?n[f.expando]?
n:new f.Event(v,n):new f.Event(v),n.type=v,n.isTrigger=!0,n.exclusive=m,n.namespace=l.join("."),n.namespace_re=n.namespace?RegExp("(^|\\.)"+l.join("\\.(?:.*\\.|)")+"(\\.|$)"):null,l=0>v.indexOf(":")?"on"+v:"",d){
if(n.result=c,n.target||(n.target=d),e=null!=e?f.makeArray(e):[],e.unshift(n),p=f.event.special[v]||{

},!(p.trigger&&!1===p.trigger.apply(d,e))){
t=[[d,p.bindType||v]];
if(!g&&!p.noBubble&&!f.isWindow(d)){
j=p.delegateType||v;
m=Qb.test(j+v)?d:d.parentNode;
for(u=d;
m;
m=m.parentNode)t.push([m,j]),
u=m;
u===(d.ownerDocument||z)&&t.push([u.defaultView||u.parentWindow||b,j])
}for(j=0;
j<t.length&&!n.isPropagationStopped();
j++)m=t[j][0],n.type=t[j][1],(r=(f._data(m,"events")||{

})[n.type]&&f._data(m,"handle"))&&r.apply(m,e),(r=l&&m[l])&&f.acceptData(m)&&r.apply&&!1===r.apply(m,e)&&n.preventDefault();
return n.type=v,!g&&!n.isDefaultPrevented()&&(!p._default||!1===p._default.apply(d.ownerDocument,e))&&("click"!==v||!f.nodeName(d,"a"))&&f.acceptData(d)&&l&&d[v]&&("focus"!==v&&"blur"!==v||0!==n.target.offsetWidth)&&
!f.isWindow(d)&&(u=d[l],u&&(d[l]=null),f.event.triggered=v,d[v](),f.event.triggered=c,u&&(d[l]=u)),n.result
}
}else for(j in d=f.cache,d)d[j].events&&d[j].events[v]&&f.event.trigger(n,e,d[j].handle.elem,!0)
}
},dispatch:function(n){
n=f.event.fix(n||b.event);
var e,d,m,g,j,u,l=(f._data(this,"events")||{

})[n.type]||[],p=l.delegateCount,r=X.call(arguments),t=!n.exclusive&&!n.namespace,v=f.event.special[n.type]||{

},q=[];
r[0]=n;
n.delegateTarget=this;
if(!(v.preDispatch&&!1===v.preDispatch.call(this,n))){
if(p&&
(!n.button||"click"!==n.type))for(d=n.target;
d!=this;
d=d.parentNode||this)if(!0!==d.disabled||"click"!==n.type){
g={

};
j=[];
for(e=0;
e<p;
e++)m=l[e],u=m.selector,g[u]===c&&(g[u]=m.needsContext?0<=f(u,this).index(d):f.find(u,this,null,[d]).length),g[u]&&j.push(m);
j.length&&q.push({
elem:d,matches:j
})
}l.length>p&&q.push({
elem:this,matches:l.slice(p)
});
for(e=0;
e<q.length&&!n.isPropagationStopped();
e++){
g=q[e];
n.currentTarget=g.elem;
for(d=0;
d<g.matches.length&&!n.isImmediatePropagationStopped();
d++)if(m=g.matches[d],
t||!n.namespace&&!m.namespace||n.namespace_re&&n.namespace_re.test(m.namespace))n.data=m.data,n.handleObj=m,m=((f.event.special[m.origType]||{

}).handle||m.handler).apply(g.elem,r),m!==c&&(n.result=m,!1===m&&(n.preventDefault(),n.stopPropagation()))
}return v.postDispatch&&v.postDispatch.call(this,n),n.result
}
},props:"attrChange attrName relatedNode srcElement altKey bubbles cancelable ctrlKey currentTarget eventPhase metaKey relatedTarget shiftKey target timeStamp view which".split(" "),fixHooks:{

},
keyHooks:{
props:["char","charCode","key","keyCode"],filter:function(b,c){
return null==b.which&&(b.which=null!=c.charCode?c.charCode:c.keyCode),b
}
},mouseHooks:{
props:"button buttons clientX clientY fromElement offsetX offsetY pageX pageY screenX screenY toElement".split(" "),filter:function(b,e){
var d,f,m,g=e.button,j=e.fromElement;
return null==b.pageX&&null!=e.clientX&&(d=b.target.ownerDocument||z,f=d.documentElement,m=d.body,b.pageX=e.clientX+(f&&f.scrollLeft||m&&m.scrollLeft||0)-(f&&f.clientLeft||
m&&m.clientLeft||0),b.pageY=e.clientY+(f&&f.scrollTop||m&&m.scrollTop||0)-(f&&f.clientTop||m&&m.clientTop||0)),!b.relatedTarget&&j&&(b.relatedTarget=j===b.target?e.toElement:j),!b.which&&g!==c&&(b.which=g&1?1:g&2?3:g&4?2:0),b
}
},fix:function(b){
if(b[f.expando])return b;
var c,e,d=b,m=f.event.fixHooks[b.type]||{

},g=m.props?this.props.concat(m.props):this.props;
b=f.Event(d);
for(c=g.length;
c;
)e=g[--c],b[e]=d[e];
return b.target||(b.target=d.srcElement||z),3===b.target.nodeType&&(b.target=b.target.parentNode),
b.metaKey=!!b.metaKey,m.filter?m.filter(b,d):b
},special:{
load:{
noBubble:!0
},focus:{
delegateType:"focusin"
},blur:{
delegateType:"focusout"
},beforeunload:{
setup:function(b,c,e){
f.isWindow(this)&&(this.onbeforeunload=e)
},teardown:function(b,c){
this.onbeforeunload===c&&(this.onbeforeunload=null)
}
}
},simulate:function(b,c,e,d){
b=f.extend(new f.Event,e,{
type:b,isSimulated:!0,originalEvent:{

}
});
d?f.event.trigger(b,null,c):f.event.dispatch.call(c,b);
b.isDefaultPrevented()&&e.preventDefault()
}
};
f.event.handle=
f.event.dispatch;
f.removeEvent=z.removeEventListener?function(b,c,e){
b.removeEventListener&&b.removeEventListener(c,e,!1)
}:function(b,c,e){
c="on"+c;
b.detachEvent&&("undefined"==typeof b[c]&&(b[c]=null),b.detachEvent(c,e))
};
f.Event=function(b,c){
if(this instanceof f.Event)b&&b.type?(this.originalEvent=b,this.type=b.type,this.isDefaultPrevented=b.defaultPrevented||!1===b.returnValue||b.getPreventDefault&&b.getPreventDefault()?l:g):this.type=b,c&&f.extend(this,c),this.timeStamp=b&&b.timeStamp||f.now(),
this[f.expando]=!0;
else return new f.Event(b,c)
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
},isDefaultPrevented:g,isPropagationStopped:g,isImmediatePropagationStopped:g
};

f.each({
mouseenter:"mouseover",mouseleave:"mouseout"
},function(b,c){
f.event.special[b]={
delegateType:c,bindType:c,handle:function(b){
var n,e=b.relatedTarget,d=b.handleObj;
if(!e||e!==this&&!f.contains(this,e))b.type=d.origType,n=d.handler.apply(this,arguments),b.type=c;
return n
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
if(bb.test(this.nodeName)){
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
bb.test(b.nodeName)&&!f._data(b,"_change_attached")&&(f.event.add(b,"change._change",function(b){
this.parentNode&&!b.isSimulated&&!b.isTrigger&&
f.event.simulate("change",this.parentNode,b,!0)
}),f._data(b,"_change_attached",!0))
})
},handle:function(b){
var c=b.target;
if(this!==c||b.isSimulated||b.isTrigger||"radio"!==c.type&&"checkbox"!==c.type)return b.handleObj.handler.apply(this,arguments)
},teardown:function(){
return f.event.remove(this,"._change"),!bb.test(this.nodeName)
}
});
f.support.focusinBubbles||f.each({
focus:"focusin",blur:"focusout"
},function(b,c){
var e=0,d=function(b){
f.event.simulate(c,b.target,f.event.fix(b),!0)
};
f.event.special[c]=
{
setup:function(){
0===e++&&z.addEventListener(b,d,!0)
},teardown:function(){
0===--e&&z.removeEventListener(b,d,!0)
}
}
});
f.fn.extend({
on:function(b,e,d,m,j){
var l,u;
if("object"==typeof b){
"string"!=typeof e&&(d=d||e,e=c);
for(u in b)this.on(u,e,d,b[u],j);
return this
}null==d&&null==m?(m=e,d=e=c):null==m&&("string"==typeof e?(m=d,d=c):(m=d,d=e,e=c));
if(!1===m)m=g;
else if(!m)return this;
return 1===j&&(l=m,m=function(b){
return f().off(b),l.apply(this,arguments)
},m.guid=l.guid||(l.guid=f.guid++)),this.each(function(){
f.event.add(this,
b,m,d,e)
})
},one:function(b,c,e,d){
return this.on(b,c,e,d,1)
},off:function(b,e,d){
var m,j;
if(b&&b.preventDefault&&b.handleObj)return m=b.handleObj,f(b.delegateTarget).off(m.namespace?m.origType+"."+m.namespace:m.origType,m.selector,m.handler),this;
if("object"==typeof b){
for(j in b)this.off(j,e,b[j]);
return this
}if(!1===e||"function"==typeof e)d=e,e=c;
return!1===d&&(d=g),this.each(function(){
f.event.remove(this,b,d,e)
})
},bind:function(b,c,e){
return this.on(b,null,c,e)
},unbind:function(b,c){
return this.off(b,
null,c)
},live:function(b,c,e){
return f(this.context).on(b,this.selector,c,e),this
},die:function(b,c){
return f(this.context).off(b,this.selector||"**",c),this
},delegate:function(b,c,e,d){
return this.on(c,b,e,d)
},undelegate:function(b,c,e){
return 1===arguments.length?this.off(b,"**"):this.off(c,b||"**",e)
},trigger:function(b,c){
return this.each(function(){
f.event.trigger(b,c,this)
})
},triggerHandler:function(b,c){
if(this[0])return f.event.trigger(b,c,this[0],!0)
},toggle:function(b){
var c=arguments,e=
b.guid||f.guid++,d=0,m=function(e){
var m=(f._data(this,"lastToggle"+b.guid)||0)%d;
return f._data(this,"lastToggle"+b.guid,m+1),e.preventDefault(),c[m].apply(this,arguments)||!1
};
for(m.guid=e;
d<c.length;
)c[d++].guid=e;
return this.click(m)
},hover:function(b,c){
return this.mouseenter(b).mouseleave(c||b)
}
});
f.each("blur focus focusin focusout load resize scroll unload click dblclick mousedown mouseup mousemove mouseover mouseout mouseenter mouseleave change select submit keydown keypress keyup error contextmenu".split(" "),
function(b,c){
f.fn[c]=function(b,n){
return null==n&&(n=b,b=null),0<arguments.length?this.on(c,null,b,n):this.trigger(c)
};
Tc.test(c)&&(f.event.fixHooks[c]=f.event.keyHooks);
Uc.test(c)&&(f.event.fixHooks[c]=f.event.mouseHooks)
});
var Vc=b,A=function(b,c,e,d){
e=e||[];
c=c||U;
var f,m,g,j,l=c.nodeType;
if(!b||"string"!=typeof b)return e;
if(1!==l&&9!==l)return[];
g=Ja(c);
if(!g&&!d&&(f=Wc.exec(b)))if(j=f[1])if(9===l){
m=c.getElementById(j);
if(!m||!m.parentNode)return e;
if(m.id===j)return e.push(m),e
}else{
if(c.ownerDocument&&
(m=c.ownerDocument.getElementById(j))&&Sb(c,m)&&m.id===j)return e.push(m),e
}else{
if(f[2])return ma.apply(e,na.call(c.getElementsByTagName(b),0)),e;
if((j=f[3])&&Tb&&c.getElementsByClassName)return ma.apply(e,na.call(c.getElementsByClassName(j),0)),e
}return cb(b.replace(Ka,"$1"),c,e,d,g)
},ta=function(b){
return function(c){
return"input"===c.nodeName.toLowerCase()&&c.type===b
}
},Ub=function(b){
return function(c){
var e=c.nodeName.toLowerCase();
return("input"===e||"button"===e)&&c.type===b
}
},ha=function(b){
return V(function(c){
return c=
+c,V(function(e,d){
for(var f,m=b([],e.length,c),g=m.length;
g--;
)e[f=m[g]]&&(e[f]=!(d[f]=e[f]))
})
})
},La=function(b,c,e){
if(b===c)return e;
for(b=b.nextSibling;
b;
){
if(b===c)return-1;
b=b.nextSibling
}return 1
},Na=function(b,c){
var e,d,f,m,g,j,l;
if(g=Vb[K][b])return c?0:g.slice(0);
g=b;
j=[];
for(l=L.preFilter;
g;
){
if(!e||(d=Xc.exec(g)))d&&(g=g.slice(d[0].length)),j.push(f=[]);
e=!1;
if(d=Yc.exec(g))f.push(e=new Wb(d.shift())),g=g.slice(e.length),e.type=d[0].replace(Ka," ");
for(m in L.filter)(d=Ma[m].exec(g))&&
(!l[m]||(d=l[m](d,U,!0)))&&(f.push(e=new Wb(d.shift())),g=g.slice(e.length),e.type=m,e.matches=d);
if(!e)break
}return c?g.length:g?A.error(b):Vb(b,j).slice(0)
},eb=function(b,c,e){
var d=c.dir,f=e&&"parentNode"===c.dir,m=Zc++;
return c.first?function(c,e,m){
for(;
c=c[d];
)if(f||1===c.nodeType)return b(c,e,m)
}:function(c,e,y){
if(y)for(;
c=c[d];
){
if((f||1===c.nodeType)&&b(c,e,y))return c
}else for(var g,j=ua+" "+m+" ",x=j+db;
c=c[d];
)if(f||1===c.nodeType){
if((g=c[K])===x)return c.sizset;
if("string"==typeof g&&
0===g.indexOf(j)){
if(c.sizset)return c
}else{
c[K]=x;
if(b(c,e,y))return c.sizset=!0,c;
c.sizset=!1
}
}
}
},fb=function(b){
return 1<b.length?function(c,e,d){
for(var f=b.length;
f--;
)if(!b[f](c,e,d))return!1;
return!0
}:b[0]
},Oa=function(b,c,e,d,f){
for(var m,g=[],j=0,l=b.length,p=null!=c;
j<l;
j++)if(m=b[j])if(!e||e(m,d,f))g.push(m),p&&c.push(j);
return g
},gb=function(b,c,e,d,f,m){
return d&&!d[K]&&(d=gb(d)),f&&!f[K]&&(f=gb(f,m)),V(function(m,g,j,l){
if(!m||!f){
var p,r,t=[],B=[],v=g.length;
if(!(r=m)){
r=c||"*";
var q=
j.nodeType?[j]:j,s=[];
p=0;
for(var G=q.length;
p<G;
p++)A(r,q[p],s,m);
r=s
}q=b&&(m||!c)?Oa(r,t,b,j,l):r;
s=e?f||(m?b:v||d)?[]:g:q;
e&&e(q,s,j,l);
if(d){
r=Oa(s,B);
d(r,[],j,l);
for(j=r.length;
j--;
)if(p=r[j])s[B[j]]=!(q[B[j]]=p)
}if(m)for(j=b&&s.length;
j--;
){
if(p=s[j])m[t[j]]=!(g[t[j]]=p)
}else s=Oa(s===g?s.splice(v,s.length):s),f?f(null,g,s,l):ma.apply(g,s)
}
})
},hb=function(b){
var c,e,d,f=b.length,m=L.relative[b[0].type];
e=m||L.relative[" "];
for(var g=m?1:0,j=eb(function(b){
return b===c
},e,!0),l=eb(function(b){
return-1<
Xb.call(c,b)
},e,!0),p=[function(b,n,e){
return!m&&(e||n!==Pa)||((c=n).nodeType?j(b,n,e):l(b,n,e))
}];
g<f;
g++)if(e=L.relative[b[g].type])p=[eb(fb(p),e)];
else{
e=L.filter[b[g].type].apply(null,b[g].matches);
if(e[K]){
for(d=++g;
d<f&&!L.relative[b[d].type];
d++);
return gb(1<g&&fb(p),1<g&&b.slice(0,g-1).join("").replace(Ka,"$1"),e,g<d&&hb(b.slice(g,d)),d<f&&hb(b=b.slice(d)),d<f&&b.join(""))
}p.push(e)
}return fb(p)
},cb=function(b,c,e,d,f){
var m,g,j,l,p=Na(b);
if(!d&&1===p.length){
g=p[0]=p[0].slice(0);
if(2<g.length&&
"ID"===(j=g[0]).type&&9===c.nodeType&&!f&&L.relative[g[1].type]){
c=L.find.ID(j.matches[0].replace(ia,""),c,f)[0];
if(!c)return e;
b=b.slice(g.shift().length)
}for(m=Ma.POS.test(b)?-1:g.length-1;
0<=m;
m--){
j=g[m];
if(L.relative[l=j.type])break;
if(l=L.find[l])if(d=l(j.matches[0].replace(ia,""),ib.test(g[0].type)&&c.parentNode||c,f)){
g.splice(m,1);
b=d.length&&g.join("");
if(!b)return ma.apply(e,na.call(d,0)),e;
break
}
}
}return jb(b,p)(d,c,f,e,ib.test(b)),e
},Yb=function(){

},db,kb,L,Qa,Ja,Sb,jb,lb,va,Pa,Zb=!0,
K=("sizcache"+Math.random()).replace(".",""),Wb=String,U=Vc.document,T=U.documentElement,ua=0,Zc=0,$c=[].pop,ma=[].push,na=[].slice,Xb=[].indexOf||function(b){
for(var c=0,e=this.length;
c<e;
c++)if(this[c]===b)return c;
return-1
},V=function(b,c){
return b[K]=null==c||c,b
},mb=function(){
var b={

},c=[];
return V(function(e,d){
return c.push(e)>L.cacheLength&&delete b[c.shift()],b[e]=d
},b)
},$b=mb(),Vb=mb(),ac=mb(),bc="\\[[\\x20\\t\\r\\n\\f]*((?:\\\\.|[-\\w]|[^\\x00-\\xa0])+)[\\x20\\t\\r\\n\\f]*(?:([*^$|!~]?=)[\\x20\\t\\r\\n\\f]*(?:(['\"])((?:\\\\.|[^\\\\])*?)\\3|("+
"(?:\\\\.|[-\\w]|[^\\x00-\\xa0])+".replace("w","w#")+")|)|)[\\x20\\t\\r\\n\\f]*\\]",nb=":((?:\\\\.|[-\\w]|[^\\x00-\\xa0])+)(?:\\((?:(['\"])((?:\\\\.|[^\\\\])*?)\\2|([^()[\\]]*|(?:(?:"+bc+")|[^:]|\\\\.)*|.*))\\)|)",Ka=/^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,Xc=/^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,Yc=/^[\x20\t\r\n\f]*([\x20\t\r\n\f>+~])[\x20\t\r\n\f]*/,ad=RegExp(nb),Wc=/^(?:#([\w\-]+)|(\w+)|\.([\w\-]+))$/,ib=/[\x20\t\r\n\f]*[+~]/,bd=/h\d/i,cd=/input|select|textarea|button/i,ia=/\\(?!\\)/g,
Ma={
ID:/^#((?:\\.|[-\w]|[^\x00-\xa0])+)/,CLASS:/^\.((?:\\.|[-\w]|[^\x00-\xa0])+)/,NAME:/^\[name=['"]?((?:\\.|[-\w]|[^\x00-\xa0])+)['"]?\]/,TAG:RegExp("^("+"(?:\\\\.|[-\\w]|[^\\x00-\\xa0])+".replace("w","w*")+")"),ATTR:RegExp("^"+bc),PSEUDO:RegExp("^"+nb),POS:/:(even|odd|eq|gt|lt|nth|first|last)(?:\([\x20\t\r\n\f]*((?:-\d)?\d*)[\x20\t\r\n\f]*\)|)(?=[^-]|$)/i,CHILD:RegExp("^:(only|nth|first|last)-child(?:\\([\\x20\\t\\r\\n\\f]*(even|odd|(([+-]|)(\\d*)n|)[\\x20\\t\\r\\n\\f]*(?:([+-]|)[\\x20\\t\\r\\n\\f]*(\\d+)|))[\\x20\\t\\r\\n\\f]*\\)|)",
"i"),needsContext:RegExp("^[\\x20\\t\\r\\n\\f]*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\\([\\x20\\t\\r\\n\\f]*((?:-\\d)?\\d*)[\\x20\\t\\r\\n\\f]*\\)|)(?=[^-]|$)","i")
},aa=function(b){
var c=U.createElement("div");
try{
return b(c)
}catch(e){
return!1
}finally{

}
},dd=aa(function(b){
return b.appendChild(U.createComment("")),!b.getElementsByTagName("*").length
}),ed=aa(function(b){
return b.innerHTML="<a href='#'></a>",b.firstChild&&"undefined"!==typeof b.firstChild.getAttribute&&"#"===b.firstChild.getAttribute("href")
}),
fd=aa(function(b){
b.innerHTML="<select></select>";
b=typeof b.lastChild.getAttribute("multiple");
return"boolean"!==b&&"string"!==b
}),Tb=aa(function(b){
return b.innerHTML="<div class='hidden e'></div><div class='hidden'></div>",!b.getElementsByClassName||!b.getElementsByClassName("e").length?!1:(b.lastChild.className="e",2===b.getElementsByClassName("e").length)
}),gd=aa(function(b){
b.id=K+0;
b.innerHTML="<a name='"+K+"'></a><div name='"+K+"'></div>";
T.insertBefore(b,T.firstChild);
var c=U.getElementsByName&&
U.getElementsByName(K).length===2+U.getElementsByName(K+0).length;
return kb=!U.getElementById(K),T.removeChild(b),c
});
try{
na.call(T.childNodes,0)[0].nodeType
}catch(Qd){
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
Qa=A.getText=function(b){
var c,e="",d=0;
if(c=b.nodeType)if(1===c||9===c||11===c){
if("string"==typeof b.textContent)return b.textContent;
for(b=b.firstChild;
b;
b=
b.nextSibling)e+=Qa(b)
}else{
if(3===c||4===c)return b.nodeValue
}else for(;
c=b[d];
d++)e+=Qa(c);
return e
};
Ja=A.isXML=function(b){
return(b=b&&(b.ownerDocument||b).documentElement)?"HTML"!==b.nodeName:!1
};
Sb=A.contains=T.contains?function(b,c){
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
var e,d=Ja(b);
return d||(c=c.toLowerCase()),(e=L.attrHandle[c])?e(b):d||fd?b.getAttribute(c):(e=b.getAttributeNode(c),e?"boolean"==typeof b[c]?b[c]?c:null:e.specified?e.value:null:null)
};
L=A.selectors={
cacheLength:50,createPseudo:V,match:Ma,attrHandle:ed?{

}:{
href:function(b){
return b.getAttribute("href",2)
},type:function(b){
return b.getAttribute("type")
}
},find:{
ID:kb?function(b,c,e){
if("undefined"!==typeof c.getElementById&&!e)return(b=c.getElementById(b))&&b.parentNode?
[b]:[]
}:function(b,c,e){
if("undefined"!==typeof c.getElementById&&!e)return(c=c.getElementById(b))?c.id===b||"undefined"!==typeof c.getAttributeNode&&c.getAttributeNode("id").value===b?[c]:void 0:[]
},TAG:dd?function(b,c){
if("undefined"!==typeof c.getElementsByTagName)return c.getElementsByTagName(b)
}:function(b,c){
var e=c.getElementsByTagName(b);
if("*"===b){
for(var d,f=[],m=0;
d=e[m];
m++)1===d.nodeType&&f.push(d);
return f
}return e
},NAME:gd&&function(b,c){
if("undefined"!==typeof c.getElementsByName)return c.getElementsByName(name)
},
CLASS:Tb&&function(b,c,e){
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
if(Ma.CHILD.test(b[0]))return null;
if(b[3])b[2]=b[3];
else if(c=b[4])ad.test(c)&&(e=Na(c,!0))&&(e=c.indexOf(")",c.length-e)-c.length)&&(c=c.slice(0,e),b[0]=b[0].slice(0,e)),b[2]=c;
return b.slice(0,3)
}
},filter:{
ID:kb?function(b){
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
var c=$b[K][b];
return c||(c=$b(b,RegExp("(^|[\\x20\\t\\r\\n\\f])"+b+"([\\x20\\t\\r\\n\\f]|$)"))),function(b){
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
var c,n;
c=b.parentNode;
if(1===e&&0===d)return!0;
if(c){
n=0;
for(c=c.firstChild;
c&&!(1===c.nodeType&&(n++,b===c));
c=c.nextSibling);

}return n-=d,n===e||0===n%e&&0<=n/e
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
var e,d=L.pseudos[b]||L.setFilters[b.toLowerCase()]||A.error("unsupported pseudo: "+b);
return d[K]?d(c):1<d.length?(e=[b,b,"",c],L.setFilters.hasOwnProperty(b.toLowerCase())?V(function(b,e){
for(var n,f=d(b,c),m=f.length;
m--;
)n=Xb.call(b,f[m]),b[n]=!(e[n]=f[m])
}):function(b){
return d(b,0,e)
}):d
}
},pseudos:{
not:V(function(b){
var c=[],e=[],d=jb(b.replace(Ka,"$1"));

return d[K]?V(function(b,c,e,n){
n=d(b,null,n,[]);
for(var f=b.length;
f--;
)if(e=n[f])b[f]=!(c[f]=e)
}):function(b,n,f){
return c[0]=b,d(c,null,f,e),!e.pop()
}
}),has:V(function(b){
return function(c){
return 0<A(b,c).length
}
}),contains:V(function(b){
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
var c,e;
return"input"===b.nodeName.toLowerCase()&&"text"===(c=b.type)&&(null==(e=b.getAttribute("type"))||e.toLowerCase()===c)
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
lb=T.compareDocumentPosition?function(b,c){
return b===c?(va=!0,0):(!b.compareDocumentPosition||!c.compareDocumentPosition?b.compareDocumentPosition:b.compareDocumentPosition(c)&4)?-1:1
}:function(b,c){
if(b===c)return va=
!0,0;
if(b.sourceIndex&&c.sourceIndex)return b.sourceIndex-c.sourceIndex;
var e,d,f=[],m=[];
e=b.parentNode;
d=c.parentNode;
var g=e;
if(e===d)return La(b,c);
if(!e)return-1;
if(!d)return 1;
for(;
g;
)f.unshift(g),g=g.parentNode;
for(g=d;
g;
)m.unshift(g),g=g.parentNode;
e=f.length;
d=m.length;
for(g=0;
g<e&&g<d;
g++)if(f[g]!==m[g])return La(f[g],m[g]);
return g===e?La(b,m[g],-1):La(f[g],c,1)
};
[0,0].sort(lb);
Zb=!va;
A.uniqueSort=function(b){
var c,e=1;
va=Zb;
b.sort(lb);
if(va)for(;
c=b[e];
e++)c===b[e-1]&&b.splice(e--,1);

return b
};
A.error=function(b){
throw Error("Syntax error, unrecognized expression: "+b);

};
jb=A.compile=function(b,c){
var e,d=[],f=[],m=ac[K][b];
if(!m){
c||(c=Na(b));
for(e=c.length;
e--;
)m=hb(c[e]),m[K]?d.push(m):f.push(m);
var g=0<d.length,j=0<f.length,l=function(b,c,e,n,m){
var p,y,r=[],x=0,t="0",v=b&&[],B=null!=m,q=Pa,s=b||j&&L.find.TAG("*",m&&c.parentNode||c),G=ua+=null==q?1:Math.E;
for(B&&(Pa=c!==U&&c,db=l.el);
null!=(m=s[t]);
t++){
if(j&&m){
for(p=0;
y=f[p];
p++)if(y(m,c,e)){
n.push(m);
break
}B&&(ua=G,db=
++l.el)
}g&&((m=!y&&m)&&x--,b&&v.push(m))
}x+=t;
if(g&&t!==x){
for(p=0;
y=d[p];
p++)y(v,r,c,e);
if(b){
if(0<x)for(;
t--;
)!v[t]&&!r[t]&&(r[t]=$c.call(n));
r=Oa(r)
}ma.apply(n,r);
B&&!b&&0<r.length&&1<x+d.length&&A.uniqueSort(n)
}return B&&(ua=G,Pa=q),v
};
e=(l.el=0,g?V(l):l);
m=ac(b,e)
}return m
};
if(U.querySelectorAll){
var cc,hd=cb,id=/'|\\/g,jd=/\=[\x20\t\r\n\f]*([^'"\]]*)[\x20\t\r\n\f]*\]/g,W=[":focus"],Ra=[":active",":focus"],Sa=T.matchesSelector||T.mozMatchesSelector||T.webkitMatchesSelector||T.oMatchesSelector||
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
cb=function(b,c,e,d,f){
if(!d&&!f&&(!W||!W.test(b))){
var m,g,j=!0,l=K;
g=c;
m=9===c.nodeType&&b;
if(1===c.nodeType&&"object"!==c.nodeName.toLowerCase()){
m=Na(b);
(j=c.getAttribute("id"))?l=j.replace(id,"\\$&"):c.setAttribute("id",l);
l="[id='"+l+"'] ";
for(g=m.length;
g--;
)m[g]=l+m[g].join("");
g=ib.test(b)&&c.parentNode||c;
m=m.join(",")
}if(m)try{
return ma.apply(e,na.call(g.querySelectorAll(m),0)),e
}catch(p){

}finally{
j||c.removeAttribute("id")
}
}return hd(b,c,e,d,f)
};
Sa&&
(aa(function(b){
cc=Sa.call(b,"div");
try{
Sa.call(b,"[test!='']:sizzle"),Ra.push("!=",nb)
}catch(c){

}
}),Ra=RegExp(Ra.join("|")),A.matchesSelector=function(b,c){
c=c.replace(jd,"='$1']");
if(!Ja(b)&&!Ra.test(c)&&(!W||!W.test(c)))try{
var e=Sa.call(b,c);
if(e||cc||b.document&&11!==b.document.nodeType)return e
}catch(d){

}return 0<A(c,null,null,[b]).length
})
}L.pseudos.nth=L.pseudos.eq;
L.filters=Yb.prototype=L.pseudos;
L.setFilters=new Yb;
A.attr=f.attr;
f.find=A;
f.expr=A.selectors;
f.expr[":"]=f.expr.pseudos;
f.unique=
A.uniqueSort;
f.text=A.getText;
f.isXMLDoc=A.isXML;
f.contains=A.contains;
var kd=/Until$/,ld=/^(?:parents|prev(?:Until|All))/,uc=/^.[^:#\[\.,]*$/,dc=f.expr.match.needsContext,md={
children:!0,contents:!0,next:!0,prev:!0
};
f.fn.extend({
find:function(b){
var c,e,d,m,g,j,l=this;
if("string"!=typeof b)return f(b).filter(function(){
c=0;
for(e=l.length;
c<e;
c++)if(f.contains(l[c],this))return!0
});
j=this.pushStack("","find",b);
c=0;
for(e=this.length;
c<e;
c++)if(d=j.length,f.find(b,this[c],j),0<c)for(m=d;
m<j.length;
m++)for(g=
0;
g<d;
g++)if(j[g]===j[m]){
j.splice(m--,1);
break
}return j
},has:function(b){
var c,e=f(b,this),d=e.length;
return this.filter(function(){
for(c=0;
c<d;
c++)if(f.contains(this,e[c]))return!0
})
},not:function(b){
return this.pushStack(e(this,b,!1),"not",b)
},filter:function(b){
return this.pushStack(e(this,b,!0),"filter",b)
},is:function(b){
return!!b&&("string"==typeof b?dc.test(b)?0<=f(b,this.context).index(this[0]):0<f.filter(b,this).length:0<this.filter(b).length)
},closest:function(b,c){
for(var e,d=0,m=this.length,
g=[],j=dc.test(b)||"string"!=typeof b?f(b,c||this.context):0;
d<m;
d++)for(e=this[d];
e&&e.ownerDocument&&e!==c&&11!==e.nodeType;
){
if(j?-1<j.index(e):f.find.matchesSelector(e,b)){
g.push(e);
break
}e=e.parentNode
}return g=1<g.length?f.unique(g):g,this.pushStack(g,"closest",b)
},index:function(b){
return b?"string"==typeof b?f.inArray(this[0],f(b)):f.inArray(b.jquery?b[0]:b,this):this[0]&&this[0].parentNode?this.prevAll().length:-1
},add:function(b,c){
var e="string"==typeof b?f(b,c):f.makeArray(b&&b.nodeType?
[b]:b),d=f.merge(this.get(),e);
return this.pushStack(q(e[0])||q(d[0])?d:f.unique(d))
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
},parentsUntil:function(b,c,e){
return f.dir(b,"parentNode",e)
},next:function(b){
return s(b,"nextSibling")
},prev:function(b){
return s(b,"previousSibling")
},nextAll:function(b){
return f.dir(b,
"nextSibling")
},prevAll:function(b){
return f.dir(b,"previousSibling")
},nextUntil:function(b,c,e){
return f.dir(b,"nextSibling",e)
},prevUntil:function(b,c,e){
return f.dir(b,"previousSibling",e)
},siblings:function(b){
return f.sibling((b.parentNode||{

}).firstChild,b)
},children:function(b){
return f.sibling(b.firstChild)
},contents:function(b){
return f.nodeName(b,"iframe")?b.contentDocument||b.contentWindow.document:f.merge([],b.childNodes)
}
},function(b,c){
f.fn[b]=function(e,d){
var m=f.map(this,c,e);
return kd.test(b)||
(d=e),d&&"string"==typeof d&&(m=f.filter(d,m)),m=1<this.length&&!md[b]?f.unique(m):m,1<this.length&&ld.test(b)&&(m=m.reverse()),this.pushStack(m,b,X.call(arguments).join(","))
}
});
f.extend({
filter:function(b,c,e){
return e&&(b=":not("+b+")"),1===c.length?f.find.matchesSelector(c[0],b)?[c[0]]:[]:f.find.matches(b,c)
},dir:function(b,e,d){
var m=[];
for(b=b[e];
b&&9!==b.nodeType&&(d===c||1!==b.nodeType||!f(b).is(d));
)1===b.nodeType&&m.push(b),b=b[e];
return m
},sibling:function(b,c){
for(var e=[];
b;
b=b.nextSibling)1===
b.nodeType&&b!==c&&e.push(b);
return e
}
});
var ub="abbr|article|aside|audio|bdi|canvas|data|datalist|details|figcaption|figure|footer|header|hgroup|mark|meter|nav|output|progress|section|summary|time|video",nd=/ jQuery\d+="(?:null|\d+)"/g,ob=/^\s+/,ec=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([\w:]+)[^>]*)\/>/gi,fc=/<([\w:]+)/,od=/<tbody/i,pd=/<|&#?\w+;
/,qd=/<(?:script|style|link)/i,rd=/<(?:script|object|embed|option|style)/i,pb=RegExp("<(?:"+ub+")[\\s/>]","i"),vb=/^(?:checkbox|radio)$/,
gc=/checked\s*(?:[^=]|=\s*.checked.)/i,sd=/\/(java|ecma)script/i,td=/^\s*<!(?:\[CDATA\[|\-\-)|[\]\-]{
2
}>\s*$/g,S={
option:[1,"<select multiple='multiple'>","</select>"],legend:[1,"<fieldset>","</fieldset>"],thead:[1,"<table>","</table>"],tr:[2,"<table><tbody>","</tbody></table>"],td:[3,"<table><tbody><tr>","</tr></tbody></table>"],col:[2,"<table><tbody></tbody><colgroup>","</colgroup></table>"],area:[1,"<map>","</map>"],_default:[0,"",""]
},hc=m(z),qb=hc.appendChild(z.createElement("div"));
S.optgroup=
S.option;
S.tbody=S.tfoot=S.colgroup=S.caption=S.thead;
S.th=S.td;
f.support.htmlSerialize||(S._default=[1,"X<div>","</div>"]);
f.fn.extend({
text:function(b){
return f.access(this,function(b){
return b===c?f.text(this):this.empty().append((this[0]&&this[0].ownerDocument||z).createTextNode(b))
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
var c=f(this),e=c.contents();
e.length?e.wrapAll(b):c.append(b)
})
},wrap:function(b){
var c=f.isFunction(b);
return this.each(function(e){
f(this).wrapAll(c?b.call(this,e):b)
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
if(!q(this[0]))return this.domManip(arguments,!1,function(b){
this.parentNode.insertBefore(b,this)
});
if(arguments.length){
var b=f.clean(arguments);
return this.pushStack(f.merge(b,
this),"before",this.selector)
}
},after:function(){
if(!q(this[0]))return this.domManip(arguments,!1,function(b){
this.parentNode.insertBefore(b,this.nextSibling)
});
if(arguments.length){
var b=f.clean(arguments);
return this.pushStack(f.merge(this,b),"after",this.selector)
}
},remove:function(b,c){
for(var e,d=0;
null!=(e=this[d]);
d++)if(!b||f.filter(b,[e]).length)!c&&1===e.nodeType&&(f.cleanData(e.getElementsByTagName("*")),f.cleanData([e])),e.parentNode&&e.parentNode.removeChild(e);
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
var e=this[0]||{

},d=0,n=this.length;
if(b===c)return 1===e.nodeType?e.innerHTML.replace(nd,""):c;
if("string"==typeof b&&!qd.test(b)&&(f.support.htmlSerialize||!pb.test(b))&&(f.support.leadingWhitespace||!ob.test(b))&&
!S[(fc.exec(b)||["",""])[1].toLowerCase()]){
b=b.replace(ec,"<$1></$2>");
try{
for(;
d<n;
d++)e=this[d]||{

},1===e.nodeType&&(f.cleanData(e.getElementsByTagName("*")),e.innerHTML=b);
e=0
}catch(m){

}
}e&&this.empty().append(b)
},null,b,arguments.length)
},replaceWith:function(b){
return q(this[0])?this.length?this.pushStack(f(f.isFunction(b)?b():b),"replaceWith",b):this:f.isFunction(b)?this.each(function(c){
var e=f(this),d=e.html();
e.replaceWith(b.call(this,c,d))
}):("string"!=typeof b&&(b=f(b).detach()),this.each(function(){
var c=
this.nextSibling,e=this.parentNode;
f(this).remove();
c?f(c).before(b):f(e).append(b)
}))
},detach:function(b){
return this.remove(b,!0)
},domManip:function(b,e,d){
b=[].concat.apply([],b);
var m,g,j,l=0,p=b[0],r=[],t=this.length;
if(!f.support.checkClone&&1<t&&"string"==typeof p&&gc.test(p))return this.each(function(){
f(this).domManip(b,e,d)
});
if(f.isFunction(p))return this.each(function(m){
var g=f(this);
b[0]=p.call(this,m,e?g.html():c);
g.domManip(b,e,d)
});
if(this[0]){
m=f.buildFragment(b,this,r);
j=m.fragment;

g=j.firstChild;
1===j.childNodes.length&&(j=g);
if(g){
e=e&&f.nodeName(g,"tr");
for(m=m.cacheable||t-1;
l<t;
l++)d.call(e&&f.nodeName(this[l],"table")?this[l].getElementsByTagName("tbody")[0]||this[l].appendChild(this[l].ownerDocument.createElement("tbody")):this[l],l===m?j:f.clone(j,!0,!0))
}j=g=null;
r.length&&f.each(r,function(b,c){
c.src?f.ajax?f.ajax({
url:c.src,type:"GET",dataType:"script",async:!1,global:!1,"throws":!0
}):f.error("no ajax"):f.globalEval((c.text||c.textContent||c.innerHTML||"").replace(td,
""));
c.parentNode&&c.parentNode.removeChild(c)
})
}return this
}
});
f.buildFragment=function(b,e,d){
var m,g,j,l=b[0];
return e=e||z,e=!e.nodeType&&e[0]||e,e=e.ownerDocument||e,1===b.length&&"string"==typeof l&&512>l.length&&e===z&&"<"===l.charAt(0)&&!rd.test(l)&&(f.support.checkClone||!gc.test(l))&&(f.support.html5Clone||!pb.test(l))&&(g=!0,m=f.fragments[l],j=m!==c),m||(m=e.createDocumentFragment(),f.clean(b,e,m,d),g&&(f.fragments[l]=j&&m)),{
fragment:m,cacheable:g
}
};
f.fragments={

};
f.each({
appendTo:"append",
prependTo:"prepend",insertBefore:"before",insertAfter:"after",replaceAll:"replaceWith"
},function(b,c){
f.fn[b]=function(e){
var d,m=0,g=[];
e=f(e);
var j=e.length;
d=1===this.length&&this[0].parentNode;
if((null==d||d&&11===d.nodeType&&1===d.childNodes.length)&&1===j)return e[c](this[0]),this;
for(;
m<j;
m++)d=(0<m?this.clone(!0):this).get(),f(e[m])[c](d),g=g.concat(d);
return this.pushStack(g,b,e.selector)
}
});
f.extend({
clone:function(b,c,e){
var d,m,g,j;
f.support.html5Clone||f.isXMLDoc(b)||!pb.test("<"+b.nodeName+
">")?j=b.cloneNode(!0):(qb.innerHTML=b.outerHTML,qb.removeChild(j=qb.firstChild));
if((!f.support.noCloneEvent||!f.support.noCloneChecked)&&(1===b.nodeType||11===b.nodeType)&&!f.isXMLDoc(b)){
r(b,j);
d=t(b);
m=t(j);
for(g=0;
d[g];
++g)m[g]&&r(d[g],m[g])
}if(c&&(p(b,j),e)){
d=t(b);
m=t(j);
for(g=0;
d[g];
++g)p(d[g],m[g])
}return j
},clean:function(b,c,e,d){
var g,j,l,p,r,t,q,s=c===z&&hc,G=[];
if(!c||"undefined"==typeof c.createDocumentFragment)c=z;
for(g=0;
null!=(l=b[g]);
g++)if("number"==typeof l&&(l+=""),l){
if("string"==
typeof l)if(pd.test(l)){
s=s||m(c);
t=c.createElement("div");
s.appendChild(t);
l=l.replace(ec,"<$1></$2>");
j=(fc.exec(l)||["",""])[1].toLowerCase();
p=S[j]||S._default;
r=p[0];
for(t.innerHTML=p[1]+l+p[2];
r--;
)t=t.lastChild;
if(!f.support.tbody){
r=od.test(l);
p="table"===j&&!r?t.firstChild&&t.firstChild.childNodes:"<table>"===p[1]&&!r?t.childNodes:[];
for(j=p.length-1;
0<=j;
--j)f.nodeName(p[j],"tbody")&&!p[j].childNodes.length&&p[j].parentNode.removeChild(p[j])
}!f.support.leadingWhitespace&&ob.test(l)&&t.insertBefore(c.createTextNode(ob.exec(l)[0]),
t.firstChild);
l=t.childNodes;
t.parentNode.removeChild(t)
}else l=c.createTextNode(l);
l.nodeType?G.push(l):f.merge(G,l)
}t&&(l=t=s=null);
if(!f.support.appendChecked)for(g=0;
null!=(l=G[g]);
g++)f.nodeName(l,"input")?v(l):"undefined"!=typeof l.getElementsByTagName&&f.grep(l.getElementsByTagName("input"),v);
if(e){
b=function(b){
if(!b.type||sd.test(b.type))return d?d.push(b.parentNode?b.parentNode.removeChild(b):b):e.appendChild(b)
};
for(g=0;
null!=(l=G[g]);
g++)if(!f.nodeName(l,"script")||!b(l))e.appendChild(l),
"undefined"!=typeof l.getElementsByTagName&&(q=f.grep(f.merge([],l.getElementsByTagName("script")),b),G.splice.apply(G,[g+1,0].concat(q)),g+=q.length)
}return G
},cleanData:function(b,c){
for(var e,d,m,g,j=0,l=f.expando,p=f.cache,r=f.support.deleteExpando,t=f.event.special;
null!=(m=b[j]);
j++)if(c||f.acceptData(m))if(e=(d=m[l])&&p[d]){
if(e.events)for(g in e.events)t[g]?f.event.remove(m,g):f.removeEvent(m,g,e.handle);
p[d]&&(delete p[d],r?delete m[l]:m.removeAttribute?m.removeAttribute(l):m[l]=null,f.deletedIds.push(d))
}
}
});

var Ta,ba;
f.uaMatch=function(b){
b=b.toLowerCase();
b=/(chrome)[ \/]([\w.]+)/.exec(b)||/(webkit)[ \/]([\w.]+)/.exec(b)||/(opera)(?:.*version|)[ \/]([\w.]+)/.exec(b)||/(msie) ([\w.]+)/.exec(b)||0>b.indexOf("compatible")&&/(mozilla)(?:.*? rv:([\w.]+)|)/.exec(b)||[];
return{
browser:b[1]||"",version:b[2]||"0"
}
};
Ta=f.uaMatch(zc.userAgent);
ba={

};
Ta.browser&&(ba[Ta.browser]=!0,ba.version=Ta.version);
ba.chrome?ba.webkit=!0:ba.webkit&&(ba.safari=!0);
f.browser=ba;
f.sub=function(){
function b(c,e){
return new b.fn.init(c,
e)
}f.extend(!0,b,this);
b.superclass=this;
b.fn=b.prototype=this();
b.fn.constructor=b;
b.sub=this.sub;
b.fn.init=function(e,d){
return d&&d instanceof f&&!(d instanceof b)&&(d=b(d)),f.fn.init.call(this,e,d,c)
};
b.fn.init.prototype=b.fn;
var c=b(z);
return b
};
var N,ka,la,rb=/alpha\([^)]*\)/i,ud=/opacity=([^)]*)/,vd=/^(top|right|bottom|left)$/,wd=/^(none|table(?!-c[ea]).+)/,ic=/^margin/,vc=RegExp("^("+Da+")(.*)$","i"),xa=RegExp("^("+Da+")(?!px)[a-z%]+$","i"),xd=RegExp("^([-+])=("+Da+")","i"),Wa={

},yd={
position:"absolute",
visibility:"hidden",display:"block"
},jc={
letterSpacing:0,fontWeight:400
},da=["Top","Right","Bottom","Left"],wb=["Webkit","O","Moz","ms"],zd=f.fn.toggle;
f.fn.extend({
css:function(b,e){
return f.access(this,function(b,e,d){
return d!==c?f.style(b,e,d):f.css(b,e)
},b,e,1<arguments.length)
},show:function(){
return H(this,!0)
},hide:function(){
return H(this)
},toggle:function(b,c){
var e="boolean"==typeof b;
return f.isFunction(b)&&f.isFunction(c)?zd.apply(this,arguments):this.each(function(){
(e?b:C(this))?f(this).show():
f(this).hide()
})
}
});
f.extend({
cssHooks:{
opacity:{
get:function(b,c){
if(c){
var e=N(b,"opacity");
return""===e?"1":e
}
}
}
},cssNumber:{
fillOpacity:!0,fontWeight:!0,lineHeight:!0,opacity:!0,orphans:!0,widows:!0,zIndex:!0,zoom:!0
},cssProps:{
"float":f.support.cssFloat?"cssFloat":"styleFloat"
},style:function(b,e,d,m){
if(b&&!(3===b.nodeType||8===b.nodeType||!b.style)){
var g,j,l,p=f.camelCase(e),r=b.style;
e=f.cssProps[p]||(f.cssProps[p]=G(r,p));
l=f.cssHooks[e]||f.cssHooks[p];
if(d===c)return l&&"get"in l&&(g=l.get(b,
!1,m))!==c?g:r[e];
j=typeof d;
"string"===j&&(g=xd.exec(d))&&(d=(g[1]+1)*g[2]+parseFloat(f.css(b,e)),j="number");
if(!(null==d||"number"===j&&isNaN(d)))if("number"===j&&!f.cssNumber[p]&&(d+="px"),!l||!("set"in l)||(d=l.set(b,d,m))!==c)try{
r[e]=d
}catch(t){

}
}
},css:function(b,e,d,m){
var g,j,l,p=f.camelCase(e);
return e=f.cssProps[p]||(f.cssProps[p]=G(b.style,p)),l=f.cssHooks[e]||f.cssHooks[p],l&&"get"in l&&(g=l.get(b,!0,m)),g===c&&(g=N(b,e)),"normal"===g&&e in jc&&(g=jc[e]),d||m!==c?(j=parseFloat(g),d||
f.isNumeric(j)?j||0:g):g
},swap:function(b,c,e){
var d,f={

};
for(d in c)f[d]=b.style[d],b.style[d]=c[d];
e=e.call(b);
for(d in c)b.style[d]=f[d];
return e
}
});
b.getComputedStyle?N=function(c,e){
var d,m,g,j,l=b.getComputedStyle(c,null),p=c.style;
return l&&(d=l[e],""===d&&!f.contains(c.ownerDocument,c)&&(d=f.style(c,e)),xa.test(d)&&ic.test(e)&&(m=p.width,g=p.minWidth,j=p.maxWidth,p.minWidth=p.maxWidth=p.width=d,d=l.width,p.width=m,p.minWidth=g,p.maxWidth=j)),d
}:z.documentElement.currentStyle&&(N=function(b,
c){
var e,d,f=b.currentStyle&&b.currentStyle[c],m=b.style;
return null==f&&m&&m[c]&&(f=m[c]),xa.test(f)&&!vd.test(c)&&(e=m.left,d=b.runtimeStyle&&b.runtimeStyle.left,d&&(b.runtimeStyle.left=b.currentStyle.left),m.left="fontSize"===c?"1em":f,f=m.pixelLeft+"px",m.left=e,d&&(b.runtimeStyle.left=d)),""===f?"auto":f
});
f.each(["height","width"],function(b,c){
f.cssHooks[c]={
get:function(b,e,d){
if(e)return 0===b.offsetWidth&&wd.test(N(b,"display"))?f.swap(b,yd,function(){
return Y(b,c,d)
}):Y(b,c,d)
},set:function(b,
e,d){
return F(b,e,d?D(b,c,d,f.support.boxSizing&&"border-box"===f.css(b,"boxSizing")):0)
}
}
});
f.support.opacity||(f.cssHooks.opacity={
get:function(b,c){
return ud.test((c&&b.currentStyle?b.currentStyle.filter:b.style.filter)||"")?0.01*parseFloat(RegExp.$1)+"":c?"1":""
},set:function(b,c){
var e=b.style,d=b.currentStyle,m=f.isNumeric(c)?"alpha(opacity="+100*c+")":"",g=d&&d.filter||e.filter||"";
e.zoom=1;
if(!(1<=c&&""===f.trim(g.replace(rb,""))&&e.removeAttribute&&(e.removeAttribute("filter"),d&&!d.filter)))e.filter=
rb.test(g)?g.replace(rb,m):g+" "+m
}
});
f(function(){
f.support.reliableMarginRight||(f.cssHooks.marginRight={
get:function(b,c){
return f.swap(b,{
display:"inline-block"
},function(){
if(c)return N(b,"marginRight")
})
}
});
!f.support.pixelPosition&&f.fn.position&&f.each(["top","left"],function(b,c){
f.cssHooks[c]={
get:function(b,e){
if(e){
var d=N(b,c);
return xa.test(d)?f(b).position()[c]+"px":d
}
}
}
})
});
f.expr&&f.expr.filters&&(f.expr.filters.hidden=function(b){
return 0===b.offsetWidth&&0===b.offsetHeight||!f.support.reliableHiddenOffsets&&
"none"===(b.style&&b.style.display||N(b,"display"))
},f.expr.filters.visible=function(b){
return!f.expr.filters.hidden(b)
});
f.each({
margin:"",padding:"",border:"Width"
},function(b,c){
f.cssHooks[b+c]={
expand:function(e){
var d="string"==typeof e?e.split(" "):[e],f={

};
for(e=0;
4>e;
e++)f[b+da[e]+c]=d[e]||d[e-2]||d[0];
return f
}
};
ic.test(b)||(f.cssHooks[b+c].set=F)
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
var e=f(this).val();
return null==e?null:f.isArray(e)?f.map(e,function(b){
return{
name:c.name,value:b.replace(kc,"\r\n")
}
}):{
name:c.name,value:e.replace(kc,"\r\n")
}
}).get()
}
});

f.param=function(b,e){
var d,m=[],g=function(b,c){
c=f.isFunction(c)?c():null==c?"":c;
m[m.length]=encodeURIComponent(b)+"="+encodeURIComponent(c)
};
e===c&&(e=f.ajaxSettings&&f.ajaxSettings.traditional);
if(f.isArray(b)||b.jquery&&!f.isPlainObject(b))f.each(b,function(){
g(this.name,this.value)
});
else for(d in b)I(d,b[d],e,g);
return m.join("&").replace(Ad,"+")
};
var oa,ja,Dd=/#.*$/,Ed=/^(.*?):[ \t]*([^\r\n]*)\r?$/mg,Fd=/^(?:GET|HEAD)$/,Gd=/^\/\//,lc=/\?/,Hd=/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi,
Id=/([?&])_=[^&]*/,mc=/^([\w\+\.\-]+:)(?:\/\/([^\/?#:]*)(?::(\d+)|)|)/,nc=f.fn.load,Xa={

},oc={

},pc=["*/"]+["*"];
try{
ja=yc.href
}catch(Rd){
ja=z.createElement("a"),ja.href="",ja=ja.href
}oa=mc.exec(ja.toLowerCase())||[];
f.fn.load=function(b,e,d){
if("string"!=typeof b&&nc)return nc.apply(this,arguments);
if(!this.length)return this;
var m,g,j,l=this,p=b.indexOf(" ");
return 0<=p&&(m=b.slice(p,b.length),b=b.slice(0,p)),f.isFunction(e)?(d=e,e=c):e&&"object"==typeof e&&(g="POST"),f.ajax({
url:b,type:g,dataType:"html",
data:e,complete:function(b,c){
d&&l.each(d,j||[b.responseText,c,b])
}
}).done(function(b){
j=arguments;
l.html(m?f("<div>").append(b.replace(Hd,"")).find(m):b)
}),this
};
f.each("ajaxStart ajaxStop ajaxComplete ajaxError ajaxSuccess ajaxSend".split(" "),function(b,c){
f.fn[c]=function(b){
return this.on(c,b)
}
});
f.each(["get","post"],function(b,e){
f[e]=function(b,d,m,g){
return f.isFunction(d)&&(g=g||m,m=d,d=c),f.ajax({
type:e,url:b,data:d,success:m,dataType:g
})
}
});
f.extend({
getScript:function(b,e){
return f.get(b,
c,e,"script")
},getJSON:function(b,c,e){
return f.get(b,c,e,"json")
},ajaxSetup:function(b,c){
return c?yb(b,f.ajaxSettings):(c=b,b=f.ajaxSettings),yb(b,c),b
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
},ajaxPrefilter:xb(Xa),ajaxTransport:xb(oc),ajax:function(b,e){
function d(b,e,n,j){
var r,v,y,x,B,P=e;
if(2!==D){
D=2;
p&&clearTimeout(p);
l=c;
g=j||"";
E.readyState=0<b?4:0;
if(n){
x=q;
j=E;
var R,A,H,J,L=x.contents,K=x.dataTypes,M=x.responseFields;
for(A in M)A in n&&(j[M[A]]=n[A]);
for(;
"*"===K[0];
)K.shift(),
R===c&&(R=x.mimeType||j.getResponseHeader("content-type"));
if(R)for(A in L)if(L[A]&&L[A].test(R)){
K.unshift(A);
break
}if(K[0]in n)H=K[0];
else{
for(A in n){
if(!K[0]||x.converters[A+" "+K[0]]){
H=A;
break
}J||(J=A)
}H=H||J
}x=n=H?(H!==K[0]&&K.unshift(H),n[H]):void 0
}if(200<=b&&300>b||304===b)if(q.ifModified&&(B=E.getResponseHeader("Last-Modified"),B&&(f.lastModified[m]=B),B=E.getResponseHeader("Etag"),B&&(f.etag[m]=B)),304===b)P="notmodified",r=!0;
else{
var I;
a:{
r=q;
v=x;
var N,P=r.dataTypes.slice();
n=P[0];
R=
{

};
A=0;
r.dataFilter&&(v=r.dataFilter(v,r.dataType));
if(P[1])for(I in r.converters)R[I.toLowerCase()]=r.converters[I];
for(;
y=P[++A];
)if("*"!==y){
if("*"!==n&&n!==y){
I=R[n+" "+y]||R["* "+y];
if(!I)for(N in R)if(B=N.split(" "),B[1]===y&&(I=R[n+" "+B[0]]||R["* "+B[0]])){
!0===I?I=R[N]:!0!==R[N]&&(y=B[0],P.splice(A--,0,y));
break
}if(!0!==I)if(I&&r["throws"])v=I(v);
else try{
v=I(v)
}catch(O){
I={
state:"parsererror",error:I?O:"No conversion from "+n+" to "+y
};
break a
}
}n=y
}I={
state:"success",data:v
}
}r=I;
P=r.state;

v=r.data;
y=r.error;
r=!y
}else if(y=P,!P||b)P="error",0>b&&(b=0);
E.status=b;
E.statusText=(e||P)+"";
r?z.resolveWith(s,[v,P,E]):z.rejectWith(s,[E,P,y]);
E.statusCode(F);
F=c;
t&&G.trigger("ajax"+(r?"Success":"Error"),[E,q,r?v:y]);
C.fireWith(s,[E,P]);
t&&(G.trigger("ajaxComplete",[E,q]),--f.active||f.event.trigger("ajaxStop"))
}
}"object"==typeof b&&(e=b,b=c);
e=e||{

};
var m,g,j,l,p,r,t,v,q=f.ajaxSetup({

},e),s=q.context||q,G=s!==q&&(s.nodeType||s instanceof f)?f(s):f.event,z=f.Deferred(),C=f.Callbacks("once memory"),
F=q.statusCode||{

},A={

},H={

},D=0,J="canceled",E={
readyState:0,setRequestHeader:function(b,c){
if(!D){
var e=b.toLowerCase();
b=H[e]=H[e]||b;
A[b]=c
}return this
},getAllResponseHeaders:function(){
return 2===D?g:null
},getResponseHeader:function(b){
var e;
if(2===D){
if(!j)for(j={

};
e=Ed.exec(g);
)j[e[1].toLowerCase()]=e[2];
e=j[b.toLowerCase()]
}return e===c?null:e
},overrideMimeType:function(b){
return D||(q.mimeType=b),this
},abort:function(b){
return b=b||J,l&&l.abort(b),d(0,b),this
}
};
z.promise(E);
E.success=E.done;

E.error=E.fail;
E.complete=C.add;
E.statusCode=function(b){
if(b){
var c;
if(2>D)for(c in b)F[c]=[F[c],b[c]];
else c=b[E.status],E.always(c)
}return this
};
q.url=((b||q.url)+"").replace(Dd,"").replace(Gd,oa[1]+"//");
q.dataTypes=f.trim(q.dataType||"*").toLowerCase().split(ea);
null==q.crossDomain&&(r=mc.exec(q.url.toLowerCase())||!1,q.crossDomain=r&&r.join(":")+(r[3]?"":"http:"===r[1]?80:443)!==oa.join(":")+(oa[3]?"":"http:"===oa[1]?80:443));
q.data&&q.processData&&"string"!=typeof q.data&&(q.data=f.param(q.data,
q.traditional));
ya(Xa,q,e,E);
if(2===D)return E;
t=q.global;
q.type=q.type.toUpperCase();
q.hasContent=!Fd.test(q.type);
t&&0===f.active++&&f.event.trigger("ajaxStart");
if(!q.hasContent&&(q.data&&(q.url+=(lc.test(q.url)?"&":"?")+q.data,delete q.data),m=q.url,!1===q.cache)){
r=f.now();
var L=q.url.replace(Id,"$1_="+r);
q.url=L+(L===q.url?(lc.test(q.url)?"&":"?")+"_="+r:"")
}(q.data&&q.hasContent&&!1!==q.contentType||e.contentType)&&E.setRequestHeader("Content-Type",q.contentType);
q.ifModified&&(m=m||q.url,
f.lastModified[m]&&E.setRequestHeader("If-Modified-Since",f.lastModified[m]),f.etag[m]&&E.setRequestHeader("If-None-Match",f.etag[m]));
E.setRequestHeader("Accept",q.dataTypes[0]&&q.accepts[q.dataTypes[0]]?q.accepts[q.dataTypes[0]]+("*"!==q.dataTypes[0]?", "+pc+";
 q=0.01":""):q.accepts["*"]);
for(v in q.headers)E.setRequestHeader(v,q.headers[v]);
if(!q.beforeSend||!1!==q.beforeSend.call(s,E,q)&&2!==D){
J="abort";
for(v in{
success:1,error:1,complete:1
})E[v](q[v]);
if(l=ya(oc,q,e,E)){
E.readyState=1;
t&&G.trigger("ajaxSend",
[E,q]);
q.async&&0<q.timeout&&(p=setTimeout(function(){
E.abort("timeout")
},q.timeout));
try{
D=1,l.send(A,d)
}catch(K){
if(2>D)d(-1,K);
else throw K;

}
}else d(-1,"No Transport");
return E
}return E.abort()
},active:0,lastModified:{

},etag:{

}
});
var qc=[],Jd=/\?/,Ua=/(=)\?(?=&|$)|\?\?/,Kd=f.now();
f.ajaxSetup({
jsonp:"callback",jsonpCallback:function(){
var b=qc.pop()||f.expando+"_"+Kd++;
return this[b]=!0,b
}
});
f.ajaxPrefilter("json jsonp",function(e,d,m){
var g,j,l,p=e.data,r=e.url,t=!1!==e.jsonp,q=t&&Ua.test(r),
v=t&&!q&&"string"==typeof p&&!(e.contentType||"").indexOf("application/x-www-form-urlencoded")&&Ua.test(p);
if("jsonp"===e.dataTypes[0]||q||v)return g=e.jsonpCallback=f.isFunction(e.jsonpCallback)?e.jsonpCallback():e.jsonpCallback,j=b[g],q?e.url=r.replace(Ua,"$1"+g):v?e.data=p.replace(Ua,"$1"+g):t&&(e.url+=(Jd.test(r)?"&":"?")+e.jsonp+"="+g),e.converters["script json"]=function(){
return l||f.error(g+" was not called"),l[0]
},e.dataTypes[0]="json",b[g]=function(){
l=arguments
},m.always(function(){
b[g]=
j;
e[g]&&(e.jsonpCallback=d.jsonpCallback,qc.push(g));
l&&f.isFunction(j)&&j(l[0]);
l=j=c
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
var e,d=
z.head||z.getElementsByTagName("head")[0]||z.documentElement;
return{
send:function(f,m){
e=z.createElement("script");
e.async="async";
b.scriptCharset&&(e.charset=b.scriptCharset);
e.src=b.url;
e.onload=e.onreadystatechange=function(b,f){
if(f||!e.readyState||/loaded|complete/.test(e.readyState))e.onload=e.onreadystatechange=null,d&&e.parentNode&&d.removeChild(e),e=c,f||m(200,"success")
};
d.insertBefore(e,d.firstChild)
},abort:function(){
e&&e.onload(0,1)
}
}
}
});
var pa,sb=b.ActiveXObject?function(){
for(var b in pa)pa[b](0,
1)
}:!1,Ld=0;
f.ajaxSettings.xhr=b.ActiveXObject?function(){
var c;
if(!(c=!this.isLocal&&zb()))a:{
try{
c=new b.ActiveXObject("Microsoft.XMLHTTP");
break a
}catch(e){

}c=void 0
}return c
}:zb;
var tb=f.ajaxSettings.xhr();
f.extend(f.support,{
ajax:!!tb,cors:!!tb&&"withCredentials"in tb
});
f.support.ajax&&f.ajaxTransport(function(e){
if(!e.crossDomain||f.support.cors){
var d;
return{
send:function(m,g){
var j,l,p=e.xhr();
e.username?p.open(e.type,e.url,e.async,e.username,e.password):p.open(e.type,e.url,e.async);
if(e.xhrFields)for(l in e.xhrFields)p[l]=
e.xhrFields[l];
e.mimeType&&p.overrideMimeType&&p.overrideMimeType(e.mimeType);
!e.crossDomain&&!m["X-Requested-With"]&&(m["X-Requested-With"]="XMLHttpRequest");
try{
for(l in m)p.setRequestHeader(l,m[l])
}catch(r){

}p.send(e.hasContent&&e.data||null);
d=function(b,m){
var l,r,t,q,v;
try{
if(d&&(m||4===p.readyState))if(d=c,j&&(p.onreadystatechange=f.noop,sb&&delete pa[j]),m)4!==p.readyState&&p.abort();
else{
l=p.status;
t=p.getAllResponseHeaders();
q={

};
(v=p.responseXML)&&v.documentElement&&(q.xml=v);
try{
q.text=
p.responseText
}catch(x){

}try{
r=p.statusText
}catch(s){
r=""
}!l&&e.isLocal&&!e.crossDomain?l=q.text?200:404:1223===l&&(l=204)
}
}catch(G){
m||g(-1,G)
}q&&g(l,r,q,t)
};
e.async?4===p.readyState?setTimeout(d,0):(j=++Ld,sb&&(pa||(pa={

},f(b).unload(sb)),pa[j]=d),p.onreadystatechange=d):d()
},abort:function(){
d&&d(0,1)
}
}
}
});
var za,Va,Md=/^(?:toggle|show|hide)$/,Nd=RegExp("^(?:([-+])=|)("+Da+")([a-z%]*)$","i"),Od=/queueHooks$/,Aa=[function(b,c,e){
var d,m,g,j,l,p,r=this,t=b.style,q={

},v=[],s=b.nodeType&&C(b);
e.queue||
(l=f._queueHooks(b,"fx"),null==l.unqueued&&(l.unqueued=0,p=l.empty.fire,l.empty.fire=function(){
l.unqueued||p()
}),l.unqueued++,r.always(function(){
r.always(function(){
l.unqueued--;
f.queue(b,"fx").length||l.empty.fire()
})
}));
1===b.nodeType&&("height"in c||"width"in c)&&(e.overflow=[t.overflow,t.overflowX,t.overflowY],"inline"===f.css(b,"display")&&"none"===f.css(b,"float")&&(!f.support.inlineBlockNeedsLayout||"inline"===ca(b.nodeName)?t.display="inline-block":t.zoom=1));
e.overflow&&(t.overflow="hidden",
f.support.shrinkWrapBlocks||r.done(function(){
t.overflow=e.overflow[0];
t.overflowX=e.overflow[1];
t.overflowY=e.overflow[2]
}));
for(d in c)m=c[d],Md.exec(m)&&(delete c[d],m!==(s?"hide":"show")&&v.push(d));
if(m=v.length){
g=f._data(b,"fxshow")||f._data(b,"fxshow",{

});
s?f(b).show():r.done(function(){
f(b).hide()
});
r.done(function(){
var c;
f.removeData(b,"fxshow",!0);
for(c in q)f.style(b,c,q[c])
});
for(d=0;
d<m;
d++)c=v[d],j=r.createTween(c,s?g[c]:0),q[c]=g[c]||f.style(b,c),c in g||(g[c]=j.start,s&&(j.end=j.start,
j.start="width"===c||"height"===c?1:0))
}
}],ra={
"*":[function(b,c){
var e,d,m=this.createTween(b,c),g=Nd.exec(c),j=m.cur(),l=+j||0,p=1,r=20;
if(g){
e=+g[2];
d=g[3]||(f.cssNumber[b]?"":"px");
if("px"!==d&&l){
l=f.css(m.elem,b,!0)||e||1;
do p=p||".5",l/=p,f.style(m.elem,b,l+d);
while(p!==(p=m.cur()/j)&&1!==p&&--r)
}m.unit=d;
m.start=l;
m.end=g[1]?l+(g[1]+1)*e:e
}return m
}]
};
f.Animation=f.extend(Bb,{
tweener:function(b,c){
f.isFunction(b)?(c=b,b=["*"]):b=b.split(" ");
for(var e,d=0,m=b.length;
d<m;
d++)e=b[d],ra[e]=ra[e]||
[],ra[e].unshift(c)
},prefilter:function(b,c){
c?Aa.unshift(b):Aa.push(b)
}
});
f.Tween=O;
O.prototype={
constructor:O,init:function(b,c,e,d,m,g){
this.elem=b;
this.prop=e;
this.easing=m||"swing";
this.options=c;
this.start=this.now=this.cur();
this.end=d;
this.unit=g||(f.cssNumber[e]?"":"px")
},cur:function(){
var b=O.propHooks[this.prop];
return b&&b.get?b.get(this):O.propHooks._default.get(this)
},run:function(b){
var c,e=O.propHooks[this.prop];
return this.options.duration?this.pos=c=f.easing[this.easing](b,this.options.duration*
b,0,1,this.options.duration):this.pos=c=b,this.now=(this.end-this.start)*c+this.start,this.options.step&&this.options.step.call(this.elem,this.now,this),e&&e.set?e.set(this):O.propHooks._default.set(this),this
}
};
O.prototype.init.prototype=O.prototype;
O.propHooks={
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
O.propHooks.scrollTop=O.propHooks.scrollLeft={
set:function(b){
b.elem.nodeType&&b.elem.parentNode&&(b.elem[b.prop]=b.now)
}
};
f.each(["toggle","show","hide"],function(b,c){
var e=f.fn[c];
f.fn[c]=function(d,m,g){
return null==d||"boolean"==typeof d||!b&&f.isFunction(d)&&f.isFunction(m)?e.apply(this,arguments):this.animate(Ba(c,!0),d,m,g)
}
});
f.fn.extend({
fadeTo:function(b,c,e,d){
return this.filter(C).css("opacity",
0).show().end().animate({
opacity:c
},b,e,d)
},animate:function(b,c,e,d){
var m=f.isEmptyObject(b),g=f.speed(c,e,d);
c=function(){
var c=Bb(this,f.extend({

},b),g);
m&&c.stop(!0)
};
return m||!1===g.queue?this.each(c):this.queue(g.queue,c)
},stop:function(b,e,d){
var m=function(b){
var c=b.stop;
delete b.stop;
c(d)
};
return"string"!=typeof b&&(d=e,e=b,b=c),e&&!1!==b&&this.queue(b||"fx",[]),this.each(function(){
var c=!0,e=null!=b&&b+"queueHooks",g=f.timers,j=f._data(this);
if(e)j[e]&&j[e].stop&&m(j[e]);
else for(e in j)j[e]&&
j[e].stop&&Od.test(e)&&m(j[e]);
for(e=g.length;
e--;
)g[e].elem===this&&(null==b||g[e].queue===b)&&(g[e].anim.stop(d),c=!1,g.splice(e,1));
(c||!d)&&f.dequeue(this,b)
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
f.fn[b]=function(b,e,d){
return this.animate(c,b,e,d)
}
});
f.speed=function(b,c,e){
var d=b&&"object"==typeof b?f.extend({

},b):{
complete:e||!e&&c||f.isFunction(b)&&b,duration:b,
easing:e&&c||c&&!f.isFunction(c)&&c
};
d.duration=f.fx.off?0:"number"==typeof d.duration?d.duration:d.duration in f.fx.speeds?f.fx.speeds[d.duration]:f.fx.speeds._default;
if(null==d.queue||!0===d.queue)d.queue="fx";
return d.old=d.complete,d.complete=function(){
f.isFunction(d.old)&&d.old.call(this);
d.queue&&f.dequeue(this,d.queue)
},d
};
f.easing={
linear:function(b){
return b
},swing:function(b){
return 0.5-Math.cos(b*Math.PI)/2
}
};
f.timers=[];
f.fx=O.prototype.init;
f.fx.tick=function(){
for(var b,c=f.timers,
e=0;
e<c.length;
e++)b=c[e],!b()&&c[e]===b&&c.splice(e--,1);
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
var rc=/^(?:body|html)$/i;
f.fn.offset=function(b){
if(arguments.length)return b===
c?this:this.each(function(c){
f.offset.setOffset(this,b,c)
});
var e,d,m,g,j,l,p,r={
top:0,left:0
},t=this[0],q=t&&t.ownerDocument;
if(q)return(d=q.body)===t?f.offset.bodyOffset(t):(e=q.documentElement,f.contains(e,t)?("undefined"!=typeof t.getBoundingClientRect&&(r=t.getBoundingClientRect()),m=Cb(q),g=e.clientTop||d.clientTop||0,j=e.clientLeft||d.clientLeft||0,l=m.pageYOffset||e.scrollTop,p=m.pageXOffset||e.scrollLeft,{
top:r.top+l-g,left:r.left+p-j
}):r)
};
f.offset={
bodyOffset:function(b){
var c=b.offsetTop,
e=b.offsetLeft;
return f.support.doesNotIncludeMarginInBodyOffset&&(c+=parseFloat(f.css(b,"marginTop"))||0,e+=parseFloat(f.css(b,"marginLeft"))||0),{
top:c,left:e
}
},setOffset:function(b,c,e){
var d=f.css(b,"position");
"static"===d&&(b.style.position="relative");
var m=f(b),g=m.offset(),j=f.css(b,"top"),l=f.css(b,"left"),p={

},r={

},t,q;
("absolute"===d||"fixed"===d)&&-1<f.inArray("auto",[j,l])?(r=m.position(),t=r.top,q=r.left):(t=parseFloat(j)||0,q=parseFloat(l)||0);
f.isFunction(c)&&(c=c.call(b,e,g));
null!=
c.top&&(p.top=c.top-g.top+t);
null!=c.left&&(p.left=c.left-g.left+q);
"using"in c?c.using.call(b,p):m.css(p)
}
};
f.fn.extend({
position:function(){
if(this[0]){
var b=this[0],c=this.offsetParent(),e=this.offset(),d=rc.test(c[0].nodeName)?{
top:0,left:0
}:c.offset();
return e.top-=parseFloat(f.css(b,"marginTop"))||0,e.left-=parseFloat(f.css(b,"marginLeft"))||0,d.top+=parseFloat(f.css(c[0],"borderTopWidth"))||0,d.left+=parseFloat(f.css(c[0],"borderLeftWidth"))||0,{
top:e.top-d.top,left:e.left-d.left
}
}
},offsetParent:function(){
return this.map(function(){
for(var b=
this.offsetParent||z.body;
b&&!rc.test(b.nodeName)&&"static"===f.css(b,"position");
)b=b.offsetParent;
return b||z.body
})
}
});
f.each({
scrollLeft:"pageXOffset",scrollTop:"pageYOffset"
},function(b,e){
var d=/Y/.test(e);
f.fn[b]=function(m){
return f.access(this,function(b,m,g){
var j=Cb(b);
if(g===c)return j?e in j?j[e]:j.document.documentElement[m]:b[m];
j?j.scrollTo(d?f(j).scrollLeft():g,d?g:f(j).scrollTop()):b[m]=g
},b,m,arguments.length,null)
}
});
f.each({
Height:"height",Width:"width"
},function(b,e){
f.each({
padding:"inner"+
b,content:e,"":"outer"+b
},function(d,m){
f.fn[m]=function(m,g){
var j=arguments.length&&(d||"boolean"!=typeof m),l=d||(!0===m||!0===g?"margin":"border");
return f.access(this,function(e,d,m){
var g;
return f.isWindow(e)?e.document.documentElement["client"+b]:9===e.nodeType?(g=e.documentElement,Math.max(e.body["scroll"+b],g["scroll"+b],e.body["offset"+b],g["offset"+b],g["client"+b])):m===c?f.css(e,d,m,l):f.style(e,d,m,l)
},e,j?m:c,j,null)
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
var c,d=this.settings.flashMediaElement,j,g={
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
g.movie=d+"?x="+(Date.now?Date.now():+new Date);
g.flashvars=b.join("&amp;
");
for(j in g)b=document.createElement("param"),b.setAttribute("name",j),b.setAttribute("value",g[j]),l.appendChild(b);
c.outerHTML=l.outerHTML;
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
for(j in g)c.setAttribute(j,g[j]);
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
for(var g in d)if(j>=d[g].start&&j<=
d[g].end){
b=g;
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
d,j,g=0,l=c.length;
g<l;
g++)if(j=c[g].e,c[g].m.length&&"object"===typeof c[g].m)for(var q=0,s=c[g].m.length;
q<s;
q++)if(d=c[g].m[q],""!==b.canPlayType(d)){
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
var j=b[c],g=j.match(/\.([^\.]*)$/)[1];

if(g&&this.codecs[g])return j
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
for(var g=0;
g<d._howls.length;
g++)if(!d._howls[g]._webAudio)for(var j=d._howls[g]._getSoundIds(),l=0;
l<j.length;
l++){
var q=d._howls[g]._soundById(j[l]);
q&&q._node&&(q._node.volume=q._volume*b)
}return d
}return d._volume
},mute:function(b){
var d=this||c;
d.ctx||s();
d._muted=b;
d.usingWebAudio&&(d.masterGain.gain.value=b?0:d._volume);
for(var g=0;
g<d._howls.length;
g++)if(!d._howls[g]._webAudio)for(var j=d._howls[g]._getSoundIds(),l=0;
l<j.length;
l++){
var q=d._howls[g]._soundById(j[l]);

q&&q._node&&(q._node.muted=b?!0:q._muted)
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
}catch(g){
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
}catch(g){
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
b._navigator.userAgent),g=!!("ontouchend"in window||b._navigator&&0<b._navigator.maxTouchPoints||b._navigator&&0<b._navigator.msMaxTouchPoints);
if(!b._mobileEnabled&&b.ctx&&(d||g)){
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
d++)if(b._howls[d]._webAudio)for(var g=0;
g<b._howls[d]._sounds.length;
g++)if(!b._howls[d]._sounds[g]._paused)return b;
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
var p,r;
if(this._format&&this._format[d])p=this._format[d];
else{
r=this._src[d];
if("string"!==typeof r){
this._emit("loaderror",null,"Non-string found in selected audio sources - ignoring.");
continue
}(p=/^data:audio\/([^;
,]+);
/i.exec(r))||(p=/\.([^.]+)$/.exec(r.split("?",1)[0]));
p&&(p=p[1].toLowerCase())
}if(c.codecs(p)){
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
var t=this,v=t._src;
if(g[v])t._duration=g[v].duration,q(t);
else if(/^data:[^;
]+;
base64,/.test(v)){
b=atob(v.split(",")[1]);
d=new Uint8Array(b.length);
for(p=0;
p<b.length;
++p)d[p]=b.charCodeAt(p);
l(d.buffer,t)
}else{
var s=new XMLHttpRequest;
s.open("GET",v,!0);
s.responseType="arraybuffer";
s.onload=function(){
var b=(s.status+"")[0];
"0"!==b&&"2"!==b&&"3"!==b?t._emit("loaderror",null,"Failed loading audio file with status: "+
s.status+"."):l(s.response,t)
};
s.onerror=function(){
t._webAudio&&(t._html5=!0,t._webAudio=!1,t._sounds=[],delete g[v],t.load())
};
try{
s.send()
}catch(C){
s.onerror()
}
}
}return this
}this._emit("loaderror",null,"No codec support for selected audio sources.")
}
},play:function(b,d){
var g=this,j=null;
if("number"===typeof b)j=b,b=null;
else{
if("string"===typeof b&&"loaded"===g._state&&!g._sprite[b])return null;
if("undefined"===typeof b){
b="__default";
for(var l=0,q=0;
q<g._sounds.length;
q++)g._sounds[q]._paused&&
!g._sounds[q]._ended&&(l++,j=g._sounds[q]._id);
1===l?b=null:j=null
}
}var s=j?g._soundById(j):g._inactiveSound();
if(!s)return null;
j&&!b&&(b=s._sprite||"__default");
if("loaded"!==g._state&&!g._sprite[b])return g._queue.push({
event:"play",action:function(){
g.play(g._soundById(s._id)?s._id:void 0)
}
}),s._id;
if(j&&!s._paused)return d||setTimeout(function(){
g._emit("play",s._id)
},0),s._id;
g._webAudio&&c._autoResume();
var C=Math.max(0,0<s._seek?s._seek:g._sprite[b][0]/1E3),H=Math.max(0,(g._sprite[b][0]+g._sprite[b][1])/
1E3-C),F=1E3*H/Math.abs(s._rate);
s._paused=!1;
s._ended=!1;
s._sprite=b;
s._seek=C;
s._start=g._sprite[b][0]/1E3;
s._stop=(g._sprite[b][0]+g._sprite[b][1])/1E3;
s._loop=!(!s._loop&&!g._sprite[b][2]);
var D=s._node;
if(g._webAudio)j=function(){
g._refreshBuffer(s);
D.gain.setValueAtTime(s._muted||g._muted?0:s._volume,c.ctx.currentTime);
s._playStart=c.ctx.currentTime;
"undefined"===typeof D.bufferSource.start?s._loop?D.bufferSource.noteGrainOn(0,C,86400):D.bufferSource.noteGrainOn(0,C,H):s._loop?D.bufferSource.start(0,
C,86400):D.bufferSource.start(0,C,H);
Infinity!==F&&(g._endTimers[s._id]=setTimeout(g._ended.bind(g,s),F));
d||setTimeout(function(){
g._emit("play",s._id)
},0)
},l="running"===c.state,"loaded"===g._state&&l?j():(g.once(l?"load":"resume",j,l?s._id:null),g._clearTimer(s._id));
else{
var Y=function(){
D.currentTime=C;
D.muted=s._muted||g._muted||c._muted||D.muted;
D.volume=s._volume*c.volume();
D.playbackRate=s._rate;
setTimeout(function(){
D.play();
Infinity!==F&&(g._endTimers[s._id]=setTimeout(g._ended.bind(g,
s),F));
d||g._emit("play",s._id)
},0)
},j="loaded"===g._state&&(window&&window.ejecta||!D.readyState&&c._navigator.isCocoonJS);
if(4===D.readyState||j)Y();
else{
var ca=function(){
Y();
D.removeEventListener(c._canPlayEvent,ca,!1)
};
D.addEventListener(c._canPlayEvent,ca,!1);
g._clearTimer(s._id)
}
}return s._id
},pause:function(b,c){
var d=this;
if("loaded"!==d._state)return d._queue.push({
event:"pause",action:function(){
d.pause(b)
}
}),d;
for(var g=d._getSoundIds(b),j=0;
j<g.length;
j++){
d._clearTimer(g[j]);
var l=d._soundById(g[j]);

if(l&&!l._paused&&(l._seek=d.seek(g[j]),l._rateSeek=0,l._paused=!0,d._stopFade(g[j]),l._node))if(d._webAudio){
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
for(var g=d._getSoundIds(b),j=0;
j<g.length;
j++){
d._clearTimer(g[j]);
var l=d._soundById(g[j]);
if(l&&(l._seek=l._start||0,l._rateSeek=0,l._paused=!0,l._ended=!0,d._stopFade(g[j]),l._node))if(d._webAudio){
if(!l._node.bufferSource){
c||d._emit("stop",l._id);
break
}"undefined"===typeof l._node.bufferSource.stop?l._node.bufferSource.noteOff(0):l._node.bufferSource.stop(0);
d._cleanBuffer(l._node)
}else if(!isNaN(l._node.duration)||Infinity===l._node.duration)l._node.currentTime=l._start||0,l._node.pause();

l&&!c&&d._emit("stop",l._id)
}return d
},mute:function(b,d){
var g=this;
if("loaded"!==g._state)return g._queue.push({
event:"mute",action:function(){
g.mute(b,d)
}
}),g;
if("undefined"===typeof d)if("boolean"===typeof b)g._muted=b;
else return g._muted;
for(var j=g._getSoundIds(d),l=0;
l<j.length;
l++){
var q=g._soundById(j[l]);
q&&(q._muted=b,g._webAudio&&q._node?q._node.gain.setValueAtTime(b?0:q._volume,c.ctx.currentTime):q._node&&(q._node.muted=c._muted?!0:b),g._emit("mute",q._id))
}return g
},volume:function(){
var b=
this,d=arguments,g,j;
if(0===d.length)return b._volume;
1===d.length||2===d.length&&"undefined"===typeof d[1]?0<=b._getSoundIds().indexOf(d[0])?j=parseInt(d[0],10):g=parseFloat(d[0]):2<=d.length&&(g=parseFloat(d[0]),j=parseInt(d[1],10));
var l;
if("undefined"!==typeof g&&0<=g&&1>=g){
if("loaded"!==b._state)return b._queue.push({
event:"volume",action:function(){
b.volume.apply(b,d)
}
}),b;
"undefined"===typeof j&&(b._volume=g);
j=b._getSoundIds(j);
for(var q=0;
q<j.length;
q++)if(l=b._soundById(j[q]))l._volume=
g,d[2]||b._stopFade(j[q]),b._webAudio&&l._node&&!l._muted?l._node.gain.setValueAtTime(g,c.ctx.currentTime):l._node&&!l._muted&&(l._node.volume=g*c.volume()),b._emit("volume",l._id)
}else return(l=j?b._soundById(j):b._sounds[0])?l._volume:0;
return b
},fade:function(b,d,g,j){
var l=this,q=Math.abs(b-d),s=b>d?"out":"in",C=q/0.01,q=0<C?g/C:g;
4>q&&(C=Math.ceil(C/(4/q)),q=4);
if("loaded"!==l._state)return l._queue.push({
event:"fade",action:function(){
l.fade(b,d,g,j)
}
}),l;
l.volume(b,j);
for(var H=l._getSoundIds(j),
F=0;
F<H.length;
F++){
var D=l._soundById(H[F]);
if(D){
j||l._stopFade(H[F]);
if(l._webAudio&&!D._muted){
var Y=c.ctx.currentTime,ca=Y+g/1E3;
D._volume=b;
D._node.gain.setValueAtTime(b,Y);
D._node.gain.linearRampToValueAtTime(d,ca)
}var I=b;
D._interval=setInterval(function(b,c){
0<C&&(I+="in"===s?0.01:-0.01);
I=Math.max(0,I);
I=Math.min(1,I);
I=Math.round(100*I)/100;
l._webAudio?("undefined"===typeof j&&(l._volume=I),c._volume=I):l.volume(I,b,!0);
I===d&&(clearInterval(c._interval),c._interval=null,l.volume(I,b),
l._emit("fade",b))
}.bind(l,H[F],D),q)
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
for(var g=0;
g<d.length;
g++)if(b=this._soundById(d[g]))if(b._loop=c,this._webAudio&&b._node&&b._node.bufferSource&&(b._node.bufferSource.loop=c))b._node.bufferSource.loopStart=b._start||0,b._node.bufferSource.loopEnd=b._stop;
return this
},rate:function(){
var b=this,d=arguments,g,j;
0===d.length?j=b._sounds[0]._id:1===d.length?0<=b._getSoundIds().indexOf(d[0])?j=parseInt(d[0],10):g=parseFloat(d[0]):2===d.length&&(g=parseFloat(d[0]),j=parseInt(d[1],10));
var l;
if("number"===typeof g){
if("loaded"!==
b._state)return b._queue.push({
event:"rate",action:function(){
b.rate.apply(b,d)
}
}),b;
"undefined"===typeof j&&(b._rate=g);
j=b._getSoundIds(j);
for(var q=0;
q<j.length;
q++)if(l=b._soundById(j[q])){
l._rateSeek=b.seek(j[q]);
l._playStart=b._webAudio?c.ctx.currentTime:l._playStart;
l._rate=g;
b._webAudio&&l._node&&l._node.bufferSource?l._node.bufferSource.playbackRate.value=g:l._node&&(l._node.playbackRate=g);
var s=b.seek(j[q]),s=1E3*((b._sprite[l._sprite][0]+b._sprite[l._sprite][1])/1E3-s)/Math.abs(l._rate);

if(b._endTimers[j[q]]||!l._paused)b._clearTimer(j[q]),b._endTimers[j[q]]=setTimeout(b._ended.bind(b,l),s);
b._emit("rate",l._id)
}
}else return(l=b._soundById(j))?l._rate:b._rate;
return b
},seek:function(){
var b=this,d=arguments,g,j;
0===d.length?j=b._sounds[0]._id:1===d.length?0<=b._getSoundIds().indexOf(d[0])?j=parseInt(d[0],10):(j=b._sounds[0]._id,g=parseFloat(d[0])):2===d.length&&(g=parseFloat(d[0]),j=parseInt(d[1],10));
if("undefined"===typeof j)return b;
if("loaded"!==b._state)return b._queue.push({
event:"seek",
action:function(){
b.seek.apply(b,d)
}
}),b;
var l=b._soundById(j);
if(l)if("number"===typeof g&&0<=g){
var q=b.playing(j);
q&&b.pause(j,!0);
l._seek=g;
l._ended=!1;
b._clearTimer(j);
q&&b.play(j,!0);
!b._webAudio&&l._node&&(l._node.currentTime=g);
b._emit("seek",j)
}else return b._webAudio?(g=b.playing(j)?c.ctx.currentTime-l._playStart:0,l._seek+((l._rateSeek?l._rateSeek-l._seek:0)+g*Math.abs(l._rate))):l._node.currentTime;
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
}g&&b&&delete g[this._src];
c.noAudio=!1;
this._state="unloaded";
this._sounds=[];
return null
},on:function(b,c,d,g){
b=this["_on"+b];
"function"===typeof c&&b.push(g?{
id:d,fn:c,once:g
}:{
id:d,fn:c
});
return this
},off:function(b,c,d){
var g=this["_on"+
b],j=0;
if(c)for(j=0;
j<g.length;
j++){
if(c===g[j].fn&&d===g[j].id){
g.splice(j,1);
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
for(var g=this["_on"+b],j=g.length-1;
0<=j;
j--)if(!g[j].id||g[j].id===c||"load"===b)setTimeout(function(b){
b.call(this,c,d)
}.bind(this,g[j].fn),0),g[j].once&&this.off(b,g[j].fn,g[j].id);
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
var g=1E3*(b._stop-b._start)/Math.abs(b._rate);
this._endTimers[b._id]=setTimeout(this._ended.bind(this,
b),g)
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
b._node.bufferSource.buffer=g[this._src];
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
var g={

},l=function(b,d){
c.ctx.decodeAudioData(b,function(b){
b&&0<d._sounds.length&&(g[d._src]=b,q(d,b))
},function(){
d._emit("loaderror",null,"Decoding audio data failed.")
})
},q=function(b,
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
}var d=/iP(hone|od|ad)/.test(c._navigator&&c._navigator.platform),g=c._navigator&&c._navigator.appVersion.match(/OS (\d+)_(\d+)_?(\d+)?/),
g=g?parseInt(g[1],10):null;
if(d&&g&&9>g&&(d=/safari/.test(c._navigator&&c._navigator.userAgent.toLowerCase()),c._navigator&&c._navigator.standalone&&!d||c._navigator&&!c._navigator.standalone&&!d))c.usingWebAudio=!1;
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
var p=this._orientation;
c="number"!==typeof c?p[1]:c;
d="number"!==typeof d?p[2]:d;
j="number"!==typeof j?p[3]:j;
e="number"!==typeof e?p[4]:e;
m="number"!==typeof m?p[5]:m;
if("number"===typeof b)this._orientation=[b,c,d,j,e,m],this.ctx.listener.setOrientation(b,c,d,j,e,m);
else return p;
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
var p=d._soundById(e[m]);
if(p)if("number"===typeof b)p._stereo=b,p._pos=[b,0,0],p._node&&(p._pannerAttr.panningModel="equalpower",(!p._panner||!p._panner.pan)&&j(p,s),"spatial"===s?p._panner.setPosition(b,0,0):p._panner.pan.value=b),d._emit("stereo",p._id);
else return p._stereo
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
for(var m=e._getSoundIds(s),p=0;
p<m.length;
p++){
var r=e._soundById(m[p]);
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
for(var m=e._getSoundIds(s),p=0;
p<m.length;
p++){
var r=e._soundById(m[p]);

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
if(b instanceof Array)for(var c=[],d=0,g=b.length;
d<g;
d++)c[d]=ig.copy(b[d]);
else for(d in c={

},b)c[d]=ig.copy(b[d]);
return c
},merge:function(b,c){
for(var d in c){
var g=c[d];
if("object"!=
typeof g||g instanceof HTMLElement||g instanceof ig.Class)b[d]=g;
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
var d=c.charAt(0).toUpperCase()+
c.substr(1);
return b[c]||b["ms"+d]||b["moz"+d]||b["webkit"+d]||b["o"+d]
},normalizeVendorAttribute:function(b,c){
var d=ig.getVendorAttribute(b,c);
!b[c]&&d&&(b[c]=d)
},getImagePixels:function(b,c,d,g,j){
var l=ig.$new("canvas");
l.width=b.width;
l.height=b.height;
var q=l.getContext("2d");
ig.System.SCALE.CRISP(l,q);
var s=ig.getVendorAttribute(q,"backingStorePixelRatio")||1;
ig.normalizeVendorAttribute(q,"getImageDataHD");
var H=b.width/s,F=b.height/s;
l.width=Math.ceil(H);
l.height=Math.ceil(F);
q.drawImage(b,
0,0,H,F);
return 1===s?q.getImageData(c,d,g,j):q.getImageDataHD(c,d,g,j)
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
var d=ig.prefix+ig.lib+b.replace(/\./g,"/")+".js"+ig.nocache,g=ig.$new("script");
g.type="text/javascript";
g.src=d;
g.onload=function(){
ig._waitForOnload--;
ig._execModules()
};
g.onerror=function(){
throw"Failed to load module "+
b+" at "+d+" required from "+c;

};
ig.$("head")[0].appendChild(g)
},_execModules:function(){
for(var b=!1,c=0;
c<ig._loadQueue.length;
c++){
for(var d=ig._loadQueue[c],g=!0,j=0;
j<d.requires.length;
j++){
var l=d.requires[j];
ig.modules[l]?ig.modules[l].loaded||(g=!1):(g=!1,ig._loadScript(l,d.name))
}g&&d.body&&(ig._loadQueue.splice(c,1),d.loaded=!0,d.body(),b=!0,c--)
}if(b)ig._execModules();
else if(!ig.baked&&0==ig._waitForOnload&&0!=ig._loadQueue.length){
b=[];
for(c=0;
c<ig._loadQueue.length;
c++){
g=[];
l=ig._loadQueue[c].requires;

for(j=0;
j<l.length;
j++)d=ig.modules[l[j]],(!d||!d.loaded)&&g.push(l[j]);
b.push(ig._loadQueue[c].name+" (requires: "+g.join(", ")+")")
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
var j=1,g={

};
b.ig.setAnimation=function(c,d){
var l=j++;
g[l]=!0;
var r=function(){
g[l]&&(b.requestAnimationFrame(r,d),c())
};
b.requestAnimationFrame(r,d);
return l
};
b.ig.clearAnimation=function(b){
delete g[b]
}
}else b.ig.setAnimation=function(c){
return b.setInterval(c,1E3/60)
},b.ig.clearAnimation=function(c){
b.clearInterval(c)
};
var l=!1,q=/xyz/.test(function(){
xyz
})?/\bparent\b/:
/.*/;
b.ig.Class=function(){

};
var s=function(b){
var c=this.prototype,d={

},g;
for(g in b)"function"==typeof b[g]&&"function"==typeof c[g]&&q.test(b[g])?(d[g]=c[g],c[g]=function(b,c){
return function(){
var e=this.parent;
this.parent=d[b];
var g=c.apply(this,arguments);
this.parent=e;
return g
}
}(g,b[g])):c[g]=b[g]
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
}var g=this.prototype;
l=!0;
var j=new this;
l=!1;
for(var t in c)j[t]="function"==typeof c[t]&&"function"==typeof g[t]&&q.test(c[t])?function(b,c){
return function(){
var d=this.parent;
this.parent=g[b];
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
var j=j.getImageData(0,0,this.width,this.height),g=ig.$new("canvas");
g.width=c;
g.height=d;
for(var l=g.getContext("2d"),q=l.getImageData(0,0,c,d),s=0;
s<d;
s++)for(var e=0;
e<c;
e++){
var m=4*(Math.floor(s/b)*this.width+Math.floor(e/b)),p=4*(s*c+e);
q.data[p]=j.data[m];
q.data[p+1]=j.data[m+1];
q.data[p+2]=j.data[m+2];
q.data[p+3]=j.data[m+3]
}l.putImageData(q,0,0);
this.data=
g
},draw:function(b,c,d,j,g,l){
if(this.loaded){
var q=ig.system.scale;
g=(g?g:this.width)*q;
l=(l?l:this.height)*q;
ig.system.context.drawImage(this.data,d?d*q:0,j?j*q:0,g,l,ig.system.getDrawPos(b),ig.system.getDrawPos(c),g,l);
ig.Image.drawCount++
}
},drawTile:function(b,c,d,j,g,l,q){
g=g?g:j;
if(this.loaded&&!(j>this.width||g>this.height)){
var s=ig.system.scale,e=Math.floor(j*s),m=Math.floor(g*s),p=l?-1:1,r=q?-1:1;
if(l||q)ig.system.context.save(),ig.system.context.scale(p,r);
ig.system.context.drawImage(this.data,
Math.floor(d*j)%this.width*s,Math.floor(d*j/this.width)*g*s,e,m,ig.system.getDrawPos(b)*p-(l?e:0),ig.system.getDrawPos(c)*r-(q?m:0),e,m);
(l||q)&&ig.system.context.restore();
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
for(var g=this.height+this.lineSpacing,l=0;
l<b.length;
l++)this.draw(b[l],c,d+l*g,j)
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
var j=ig.system.scale,g=this.widthMap[b]*j,l=(this.height-2)*j;
ig.system.context.drawImage(this.data,this.indices[b]*j,0,g,l,ig.system.getDrawPos(c),ig.system.getDrawPos(d),g,l);
return this.widthMap[b]+this.letterSpacing
},_loadMetrics:function(b){
this.height=b.height-1;
this.widthMap=[];
this.indices=
[];
for(var c=ig.getImagePixels(b,0,b.height-1,b.width,1),d=0,j=0,g=0;
g<b.width;
g++){
var l=4*g+3;
0!=c.data[l]?j++:0==c.data[l]&&j&&(this.widthMap.push(j),this.indices.push(g-j),d++,j=0)
}this.widthMap.push(j);
this.indices.push(g-j)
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
var g=new Audio(j);
g.load();

this.clips[b].push(g)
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
c++)g=new Audio(j),g.load(),this.clips[b].push(g);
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
fps:30,width:320,height:240,realWidth:320,realHeight:240,scale:1,tick:0,animationId:0,newGameClass:null,running:!1,delegate:null,clock:null,canvas:null,context:null,init:function(b,c,d,j,g){
this.fps=c;
this.clock=new ig.Timer;
this.canvas=ig.$(b);
this.resize(d,j,g);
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
var c=b.pageX,g=b.pageY;
b.touches&&(c=b.touches[0].clientX,g=b.touches[0].clientY);
this.mouse.x=(c-d)/ig.system.scale;
this.mouse.y=(g-j)/ig.system.scale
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
ig.main=function(b,c,d,j,g,l,q){
ig.system=new ig.System(b,d,j,g,l||1);
ig.input=new ig.Input;
ig.soundManager=new ig.SoundManager;
ig.music=new ig.Music;
ig.ready=!0;
ig.soundHandler=new ig.SoundHandler;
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
var g=0;
d==b&&Math.abs(d.vel.y-c.vel.y)<d.minBounceVelocity&&(d.standing=!0,g=c.vel.x*ig.system.tick);
b=ig.game.collisionMap.trace(d.pos.x,d.pos.y,g,d==b?-j:j,d.size.x,d.size.y);
d.pos.y=b.pos.y;
d.pos.x=b.pos.x
}else ig.game.gravity&&(c.standing||0<b.vel.y)?(d=ig.game.collisionMap.trace(b.pos.x,b.pos.y,0,-(b.pos.y+b.size.y-c.pos.y),b.size.x,b.size.y),b.pos.y=d.pos.y,0<b.bounciness&&b.vel.y>b.minBounceVelocity?b.vel.y*=-b.bounciness:(b.standing=!0,b.vel.y=0)):(d=
(b.vel.y-c.vel.y)/2,b.vel.y=-d,c.vel.y=d,g=c.vel.x*ig.system.tick,d=ig.game.collisionMap.trace(b.pos.x,b.pos.y,g,-j/2,b.size.x,b.size.y),b.pos.y=d.pos.y,b=ig.game.collisionMap.trace(c.pos.x,c.pos.y,0,j/2,c.size.x,c.size.y),c.pos.y=b.pos.y)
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
lastSlope:1,tiledef:null,init:function(b,c,g){
this.parent(b,c);
this.tiledef=g||ig.CollisionMap.defaultTileDef;
for(var l in this.tiledef)l|0>this.lastSlope&&(this.lastSlope=l|0)
},trace:function(b,c,g,l,q,s){
var e={
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:b,y:c
},tile:{
x:0,y:0
}
},m=Math.ceil(Math.max(Math.abs(g),Math.abs(l))/this.tilesize);
if(1<m)for(var p=g/m,r=l/m,t=0;
t<m&&(p||r)&&!(this._traceStep(e,
b,c,p,r,q,s,g,l,t),b=e.pos.x,c=e.pos.y,e.collision.x&&(g=p=0),e.collision.y&&(l=r=0),e.collision.slope);
t++);
else this._traceStep(e,b,c,g,l,q,s,g,l,0);
return e
},_traceStep:function(b,c,g,l,q,s,e,m,p,r){
b.pos.x+=l;
b.pos.y+=q;
var t=0;
if(l){
var v=0<l?s:0,G=0>l?this.tilesize:0,t=Math.max(Math.floor(g/this.tilesize),0),C=Math.min(Math.ceil((g+e)/this.tilesize),this.height);
l=Math.floor((b.pos.x+v)/this.tilesize);
var H=Math.floor((c+v)/this.tilesize);
if(0<r||l==H||0>H||H>=this.width)H=-1;
if(0<=l&&l<this.width)for(var F=
t;
F<C&&!(-1!=H&&(t=this.data[F][H],1<t&&t<=this.lastSlope&&this._checkTileDef(b,t,c,g,m,p,s,e,H,F)));
F++)if(t=this.data[F][l],1==t||t>this.lastSlope||1<t&&this._checkTileDef(b,t,c,g,m,p,s,e,l,F)){
if(1<t&&t<=this.lastSlope&&b.collision.slope)break;
b.collision.x=!0;
b.tile.x=t;
c=b.pos.x=l*this.tilesize-v+G;
m=0;
break
}
}if(q){
v=0<q?e:0;
q=0>q?this.tilesize:0;
t=Math.max(Math.floor(b.pos.x/this.tilesize),0);
G=Math.min(Math.ceil((b.pos.x+s)/this.tilesize),this.width);
F=Math.floor((b.pos.y+v)/this.tilesize);

C=Math.floor((g+v)/this.tilesize);
if(0<r||F==C||0>C||C>=this.height)C=-1;
if(0<=F&&F<this.height)for(l=t;
l<G&&!(-1!=C&&(t=this.data[C][l],1<t&&t<=this.lastSlope&&this._checkTileDef(b,t,c,g,m,p,s,e,l,C)));
l++)if(t=this.data[F][l],1==t||t>this.lastSlope||1<t&&this._checkTileDef(b,t,c,g,m,p,s,e,l,F)){
if(1<t&&t<=this.lastSlope&&b.collision.slope)break;
b.collision.y=!0;
b.tile.y=t;
b.pos.y=F*this.tilesize-v+q;
break
}
}
},_checkTileDef:function(b,c,g,l,q,s,e,m,p,r){
var t=this.tiledef[c];
if(!t)return!1;
c=(t[2]-
t[0])*this.tilesize;
var v=(t[3]-t[1])*this.tilesize,G=t[4];
e=g+q+(0>v?e:0)-(p+t[0])*this.tilesize;
m=l+s+(0<c?m:0)-(r+t[1])*this.tilesize;
if(0<c*m-v*e){
if(0>q*-v+s*c)return G;
p=Math.sqrt(c*c+v*v);
r=v/p;
p=-c/p;
var C=e*r+m*p,t=r*C,C=p*C;
if(t*t+C*C>=q*q+s*s)return G||0.5>c*(m-s)-v*(e-q);
b.pos.x=g+q-t;
b.pos.y=l+s-C;
b.collision.slope={
x:c,y:v,nx:r,ny:p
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
trace:function(b,c,g,l){
return{
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:b+g,y:c+l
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
for(var g=0;
g<j;
g++){
this.preRenderedChunks[g]=[];
for(var l=0;
l<d;
l++)this.preRenderedChunks[g][l]=this.preRenderChunk(l,g,l==d-1?b-l*this.chunkSize:this.chunkSize,g==j-1?c-g*this.chunkSize:this.chunkSize)
}
},preRenderChunk:function(b,
c,d,j){
var g=d/this.tilesize/ig.system.scale+1,l=j/this.tilesize/ig.system.scale+1,q=b*this.chunkSize/ig.system.scale%this.tilesize,s=c*this.chunkSize/ig.system.scale%this.tilesize;
b=Math.floor(b*this.chunkSize/this.tilesize/ig.system.scale);
c=Math.floor(c*this.chunkSize/this.tilesize/ig.system.scale);
var e=ig.$new("canvas");
e.width=d;
e.height=j;
d=ig.system.context;
ig.system.context=e.getContext("2d");
for(j=0;
j<g;
j++)for(var m=0;
m<l;
m++)if(j+b<this.width&&m+c<this.height){
var p=this.data[m+c][j+b];

p&&this.tiles.drawTile(j*this.tilesize-q,m*this.tilesize-s,p-1,this.tilesize)
}ig.system.context=d;
return e
},draw:function(){
this.tiles.loaded&&this.enabled&&(this.preRender?this.drawPreRendered():this.drawTiled())
},drawPreRendered:function(){
this.preRenderedChunks||this.preRenderMapToChunks();
var b=ig.system.getDrawPos(this.scroll.x),c=ig.system.getDrawPos(this.scroll.y);
this.repeat&&(b%=this.width*this.tilesize*ig.system.scale,c%=this.height*this.tilesize*ig.system.scale);
var d=Math.max(Math.floor(b/
this.chunkSize),0),j=Math.max(Math.floor(c/this.chunkSize),0),g=Math.ceil((b+ig.system.realWidth)/this.chunkSize),l=Math.ceil((c+ig.system.realHeight)/this.chunkSize),q=this.preRenderedChunks[0].length,s=this.preRenderedChunks.length;
this.repeat||(g=Math.min(g,q),l=Math.min(l,s));
for(var e=0;
j<l;
j++){
for(var m=0,p=d;
p<g;
p++){
var r=this.preRenderedChunks[j%s][p%q],t=-b+p*this.chunkSize-m,v=-c+j*this.chunkSize-e;
ig.system.context.drawImage(r,t,v);
ig.Image.drawCount++;
this.debugChunks&&(ig.system.context.strokeStyle=
"#f0f",ig.system.context.strokeRect(t,v,this.chunkSize,this.chunkSize));
this.repeat&&r.width<this.chunkSize&&t+r.width<ig.system.realWidth&&(m=this.chunkSize-r.width,g++)
}this.repeat&&r.height<this.chunkSize&&v+r.height<ig.system.realHeight&&(e=this.chunkSize-r.height,l++)
}
},drawTiled:function(){
for(var b=0,c=null,d=(this.scroll.x/this.tilesize).toInt(),j=(this.scroll.y/this.tilesize).toInt(),g=this.scroll.x%this.tilesize,l=this.scroll.y%this.tilesize,q=-g-this.tilesize,g=ig.system.width+this.tilesize-
g,s=ig.system.height+this.tilesize-l,e=-1,l=-l-this.tilesize;
l<s;
e++,l+=this.tilesize){
var m=e+j;
if(m>=this.height||0>m){
if(!this.repeat)continue;
m=0<m?m%this.height:(m+1)%this.height+this.height-1
}for(var p=-1,r=q;
r<g;
p++,r+=this.tilesize){
b=p+d;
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
var g="string"===typeof b?ig.global[b]:b;
if(!g)throw"Can't spawn entity of type "+b;
b=new g(c,d,j||{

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

},g=Math.floor(d.pos.y/this.cellSize),l=Math.floor((d.pos.x+d.size.x)/this.cellSize)+1,q=Math.floor((d.pos.y+d.size.y)/this.cellSize)+1,s=Math.floor(d.pos.x/this.cellSize);
s<l;
s++)for(var e=g;
e<q;
e++)if(b[s])if(b[s][e]){
for(var m=b[s][e],p=0;
p<m.length;
p++)d.touches(m[p])&&!j[m[p].id]&&(j[m[p].id]=!0,ig.Entity.checkPair(d,m[p]));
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

ig.module("plugins.splash-loader").requires("impact.loader","impact.animation").defines(function(){
ig.SplashLoader=ig.Loader.extend({
splashDesktop:new ig.Image("media/graphics/splash/desktop/cover.jpg"),splashMobile:new ig.Image("media/graphics/splash/mobile/cover.jpg"),starholder:new ig.Image("media/graphics/sprites/home/starbase.png"),star:new ig.Image("media/graphics/sprites/home/star.png"),ldText:new ig.Image("media/graphics/sprites/home/loading.png"),loadingBar:new ig.Image("media/graphics/sprites/home/loadingbar.png"),
loadingBg:new ig.Image("media/graphics/sprites/home/loadingbg.png"),j:3,counter:0,init:function(b,c){
this.parent(b,c);
ig.ua.mobile&&_SETTINGS.Ad.Mobile.Preroll.Enabled&&MobileAdInGamePreroll.Initialize()
},drawer:function(b,c,d,j,g,l){
ig.system.context.drawImage(b.data,b.width/c*d,0,b.width/c,b.height,j+(b.width/c-b.width/c*l)/2,g+(b.height-b.height*l)/2,b.width/c*l,b.height*l)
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
this.stat=5*(this.status/1);
ig.system.context.fillStyle="#000";
ig.system.context.fillRect(0,0,ig.system.width,ig.system.height);
ig.ua.mobile?this.splashMobile.draw(0,0):this.splashDesktop.draw(0,0);
this.counter++;
9<this.counter&&(this.counter=0,this.j--);
0>this.j&&(this.j=3);
ig.system.context.drawImage(this.ldText.data,0,0,this.ldText.width-28/3*this.j,this.ldText.height,0.5*ig.system.width-this.ldText.width/2,0.75*ig.system.height,this.ldText.width-28/3*this.j,this.ldText.height);
var b=0.5*ig.system.width-
143,c=0.8*ig.system.height;
this.loadingBg.draw(b,c);
var d=this.loadingBar.width*this._drawStatus;
ig.system.context.drawImage(this.loadingBar.data,0,0,d,this.loadingBar.height,b,c+2,d,this.loadingBar.height);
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
var g={

},l={

},q={

},s=0,e=!1,m=!1,p=!1;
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
p=b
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
for(d in l)this.initStart(d,l,b,g),this.initDelta(d,q,b,l)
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
if(!m)return!1;
if(this.delay){
if(e.delta()<this.delay)return;
this.delay=0;
e.reset()
}if(this.paused||this.complete)return!1;
var c=(e.delta()+s)/this.duration,c=1<c?1:c,d=this.easing(c);
for(property in q)this.propUpdate(property,b,g,q,d);
if(1<=c){
if(0==this.loopNum||
!this.loop){
this.complete=!0;
if(this.onComplete)this.onComplete();
p&&p.start();
return!1
}if(this.loop==ig.Tween.Loop.Revert){
for(property in g)this.propSet(property,g,b);
s=0;
e.reset();
-1!=this.loopNum&&this.loopNum--
}else if(this.loop==ig.Tween.Loop.Reverse){
c={

};
d={

};
ig.merge(c,l);
ig.merge(d,g);
ig.merge(g,c);
ig.merge(l,d);
for(property in l)this.initDelta(property,q,b,l);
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
var j=this.size.x,g=this.size.y;
this.scale.x=b||this.scale.x;
this.scale.y=c||this.scale.y;
this._scale.x=this.scale.x/ig.system.scale;
this._scale.y=this.scale.y/ig.system.scale;
this.offset.x=this._offset.x*this._scale.x;
this.offset.y=this._offset.y*this._scale.y;
this.size.x=this._size.x*this._scale.x;
this.size.y=this._size.y*this._scale.y;
null==
d&&(this.pos.x+=(j-this.size.x)/2,this.pos.y+=(g-this.size.y)/2)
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
var g=ig.$new("div");
g.id=b;
document.body.appendChild(g);
$("#"+g.id).css("float","left");
$("#"+g.id).css("position","absolute");
if(ig.ua.mobile){
var l=window.innerHeight/mobileHeight,q=window.innerWidth/mobileWidth;
$("#"+g.id).css("left",this.pos.x*q);
$("#"+g.id).css("top",this.pos.y*l);
$("#"+g.id).css("width",this.size.x*q);
$("#"+g.id).css("height",this.size.y*l)
}else l=w/2-destW/2,q=h/2-destH/2,console.log(l,q),$("#"+g.id).css("left",l+this.pos.x*multiplier),$("#"+g.id).css("top",q+this.pos.y*
multiplier),$("#"+g.id).css("width",this.size.x*multiplier),$("#"+g.id).css("height",this.size.y*multiplier);
j?$("#"+g.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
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
var g=ig.$new("div");
g.id=b;
document.body.appendChild(g);
$("#"+g.id).css("float","left");
$("#"+g.id).css("position","absolute");
if(ig.ua.mobile){
var l=window.innerHeight/mobileHeight,q=window.innerWidth/
mobileWidth;
$("#"+g.id).css("left",this.pos.x*q);
$("#"+g.id).css("top",this.pos.y*l);
$("#"+g.id).css("width",this.size.x*q);
$("#"+g.id).css("height",this.size.y*l)
}else l=w/2-destW/2,q=h/2-destH/2,console.log(l,q),$("#"+g.id).css("left",l+this.pos.x*multiplier),$("#"+g.id).css("top",q+this.pos.y*multiplier),$("#"+g.id).css("width",this.size.x*multiplier),$("#"+g.id).css("height",this.size.y*multiplier);
j?$("#"+g.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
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
var g=ig.$new("div");
g.id=b;
document.body.appendChild(g);
$("#"+g.id).css("float","left");
$("#"+g.id).css("position","absolute");
if(ig.ua.mobile){
var l=window.innerHeight/
mobileHeight,q=window.innerWidth/mobileWidth;
$("#"+g.id).css("left",this.pos.x*q);
$("#"+g.id).css("top",this.pos.y*l);
$("#"+g.id).css("width",this.size.x*q);
$("#"+g.id).css("height",this.size.y*l)
}else l=document.getElementById("game").offsetLeft,q=document.getElementById("game").offsetTop,$("#"+g.id).css("left",l+this.pos.x*multiplier),$("#"+g.id).css("top",q+this.pos.y*multiplier),$("#"+g.id).css("width",this.size.x*multiplier),$("#"+g.id).css("height",this.size.y*multiplier);
j?$("#"+g.id).html("<a target='_blank' href='"+
c+"'><img style='width:100%;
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
for(var j=0,g=1;
48>=g;
g+=1)b.lineTo(0+800*Math.cos(2*g*Math.PI/48),0+800*Math.sin(2*g*Math.PI/48)),j++,2==j&&(j=0,b.lineTo(0,0));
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
var g=ig.$new("div");
g.id=b;
document.body.appendChild(g);
$("#"+g.id).css("float","left");
$("#"+g.id).css("width",this.size.x*multiplier);
$("#"+g.id).css("height",this.size.y*multiplier);
$("#"+g.id).css("position","absolute");
var l=w/2-destW/2,q=h/
2-destH/2;
w==mobileWidth?($("#"+g.id).css("left",this.pos.x),$("#"+g.id).css("top",this.pos.y)):($("#"+g.id).css("left",l+this.pos.x*multiplier),$("#"+g.id).css("top",q+this.pos.y*multiplier));
j?$("#"+g.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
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
tweened:!1,name:"plain.js",init:function(b,c,d){
this.parent(b,c,d);
this.entityTimer=new ig.Timer;
this.ctx=ig.system.context
},checkNull:function(b){
return null==b||void 0==b?!0:!1
},drawer:function(b,c,d,j,g,l){
ig.system.context.drawImage(b.data,b.width/c*d,0,b.width/c,b.height,j,g,b.width/c*l,b.height*l)
},texter:function(b,c,d,j,g){
var l=ig.system.context,q=l.font;
l.font=j+"px berlin";
l.fillStyle=
g;
l.fillText(b,c,d);
l.font=q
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
x:443,y:298
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/sprites/home/logo.png",443,298),gravityFactor:0,zIndex:5,sc:0.5,name:"gui",init:function(b,c,d){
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
},drawer:function(b,c,d,j,g,l){
ig.system.context.drawImage(b.data,b.width/c*d,0,b.width/c,b.height,j,g,b.width/c*l,b.height*l)
},texter:function(b,c,d,j,g){
var l=ig.system.context,q=l.font;
l.font=j+"px berlin";
l.fillStyle=g;
l.fillText(b,c,d);
l.font=q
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
if(!0==this.main.prevChip[j].toggle)for(var g=0;
g<d.length;
g++){
if(!1==b&&d[g].chipID==this.main.prevChip[j].answerID)for(var l=0;
l<c.length;
l++)c[l].chipID==this.main.prevChip[j].pickerID&&
(b=!0,d[g].goHome(c[l]))
}else for(g=0;
g<d.length;
g++)if(!1==b&&d[g].chipID==this.main.prevChip[j].answerID)for(l=0;
l<c.length;
l++)c[l].chipID==this.main.prevChip[j].pickerID&&(b=!0,c[l].goSlot(d[g]))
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
for(var g=0;
g<d.length;
g++)if(d[g].holdID==c[this.thrower[0]].chipID)var l=d[g];
if(c[this.thrower[0]].alphabet==this.main.ans[l.chipID]){
for(l=0;
l<c.length;
l++)if(l!=this.thrower[0]&&c[l].alphabet==c[this.thrower[0]].alphabet&&!1==c[l].discard&&!1==c[l].shown){
if(!0==c[l].used)for(g=0;
g<d.length;
g++)if(d[g].holdID==c[l].chipID)var q=d[g];
j.push({
index:l,ansChip:c[l].ansChip,used:c[l].used,tile:c[l],ansTile:null!=q?
q:null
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
for(var b=!1,c=!1,d=ig.game.getEntitiesByType(EntityChipPicker),j=ig.game.getEntitiesByType(EntityChipAnswer),g=0;
g<this.giver.length;
g++)if(!1==j[this.giver[g]].shown&&!1==c&&!1==b)if(0!=j[this.giver[g]].alphabet)if(j[this.giver[g]].alphabet==this.main.ans.charAt(j[this.giver[g]].chipID))for(var l=
0;
l<d.length;
l++){
if(j[this.giver[g]].holdID==d[l].chipID){
if(!1==d[l].ansChip){
c=!1;
for(b=0;
b<d.length;
b++)if(!1==d[b].ansChip&&d[b].alphabet==d[l].alphabet&&!1==d[b].shown&&!1==c){
c=!0;
d[l].ansChip=!0;
d[b].ansChip=!1;
var q=ig.game.getEntitiesByType(EntityGuiDiscard)[0];
q.thrower.push(b);
q.thrower.splice(q.thrower.indexOf(l),1)
}
}b=c=!0;
ig.game.coin-=30;
d[l].shown=!0;
d[l].used=!0;
j[this.giver[g]].shown=!0;
j[this.giver[g]].currentAnim=j[this.giver[g]].anims.green;
this.main.prevChip.length=0;
this.main.chipCount==
this.main.ans.length&&this.main.ansChek()
}
}else for(l=0;
l<d.length;
l++){
if(j[this.giver[g]].holdID==d[l].chipID){
c=!0;
j[this.giver[g]].goHome(d[l]);
for(l=0;
l<d.length;
l++)if(!1==b&&d[l].alphabet==this.main.ans.charAt(j[this.giver[g]].chipID)&&!1==d[l].shown){
if(!0==d[l].used)for(b=0;
b<j.length;
b++)j[b].holdID==d[l].chipID&&j[b].goHome(d[l]);
b=!0;
ig.game.coin-=30;
d[l].goSlot(j[this.giver[g]]);
d[l].shown=!0;
d[l].used=!0;
j[this.giver[g]].shown=!0;
j[this.giver[g]].currentAnim=j[this.giver[g]].anims.green;

this.main.prevChip.length=0;
this.main.chipCount==this.main.ans.length&&this.main.ansChek()
}
}
}else for(l=0;
l<d.length;
l++)if(!1==b&&d[l].alphabet==this.main.ans.charAt(j[this.giver[g]].chipID)&&!1==d[l].shown){
if(!0==d[l].used)for(b=0;
b<j.length;
b++)j[b].holdID==d[l].chipID&&j[b].goHome(d[l]);
b=!0;
ig.game.coin-=30;
d[l].goSlot(j[this.giver[g]]);
d[l].shown=!0;
d[l].used=!0;
j[this.giver[g]].shown=!0;
j[this.giver[g]].currentAnim=j[this.giver[g]].anims.green;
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
for(var g=0;
g<b.length;
g++)b[g].chipID==d&&0==b[g].alphabet&&(c=!0,ig.soundHandler.tile.play(),this.goSlot(b[g]),this.main.prevChip.push({
pickerID:this.chipID,
answerID:b[g].chipID,toggle:!0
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
var b=Math.floor(0.89*ig.system.width),c,d,j,g,l,q,s;
c=0.75;
switch(this.wordLength.length){
case 1:d=78*this.ans.length;
d>b&&
(c=Math.round(100*(b/d))/100,0.75<c&&(c=0.75));
j=51*c;
g=Math.round(d*c);
l=Math.round(78*c);
Math.round(19.5*c);
for(d=0;
d<this.ans.length;
d++)this.newAnswerChip=ig.game.spawnEntity(EntityChipAnswer,this.pos.x+240-g/2+l*d,this.pos.y+Math.floor(415-39*c),{
textSize:j,chipScale:c,chipID:d
});
break;
case 2:d=this.wordLength[0]>this.wordLength[1]?78*this.wordLength[0]:78*this.wordLength[1];
d>b&&(c=Math.round(100*(b/d))/100,0.75<c&&(c=0.75));
j=51*c;
g=Math.round(78*this.wordLength[0]*c);
q=Math.round(78*this.wordLength[1]*
c);
l=Math.round(78*c);
for(d=0;
d<this.ans.length;
d++)this.newAnswerChip=d<this.wordLength[0]?ig.game.spawnEntity(EntityChipAnswer,this.pos.x+240-g/2+l*d,this.pos.y+Math.floor(415-78*c),{
textSize:j,chipScale:c,chipID:d
}):ig.game.spawnEntity(EntityChipAnswer,this.pos.x+240-q/2+l*(d-this.wordLength[0]),this.pos.y+415,{
textSize:j,chipScale:c,chipID:d
});
break;
case 3:if(d=this.wordLength[0]>this.wordLength[2]?78*(this.wordLength[2]+this.wordLength[1]+0.5):78*(this.wordLength[0]+this.wordLength[1]+0.5),d>
b&&(c=Math.round(100*(b/d))/100,0.75<c&&(c=0.75)),j=51*c,l=Math.round(78*c),s=0,this.wordLength[0]>this.wordLength[2]){
g=Math.round(78*this.wordLength[0]*c);
q=Math.round(78*(this.wordLength[1]+this.wordLength[2]+0.5)*c);
for(d=0;
d<this.ans.length;
d++)d<this.wordLength[0]?this.newAnswerChip=ig.game.spawnEntity(EntityChipAnswer,this.pos.x+240-g/2+l*d,this.pos.y+Math.floor(415-78*c),{
textSize:j,chipScale:c,chipID:d
}):(d>=this.wordLength[0]+this.wordLength[1]&&(s=0.5*l),this.newAnswerChip=ig.game.spawnEntity(EntityChipAnswer,
this.pos.x+240-q/2+l*(d-this.wordLength[0])+s,this.pos.y+415,{
textSize:j,chipScale:c,chipID:d
}))
}else{
g=Math.round(78*(this.wordLength[0]+this.wordLength[1]+0.5)*c);
q=Math.round(78*this.wordLength[2]*c);
for(d=0;
d<this.ans.length;
d++)d<this.wordLength[0]+this.wordLength[1]?(d>=this.wordLength[0]&&(s=0.5*l),this.newAnswerChip=ig.game.spawnEntity(EntityChipAnswer,this.pos.x+240-g/2+l*d+s,this.pos.y+Math.floor(415-78*c),{
textSize:j,chipScale:c,chipID:d
})):this.newAnswerChip=ig.game.spawnEntity(EntityChipAnswer,
this.pos.x+240-q/2+l*(d-this.wordLength[0]-this.wordLength[1]),this.pos.y+415,{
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

ig.module("game.main").requires("impact.game","plugins.splash-loader","plugins.tween","plugins.url-parameters","plugins.jukebox","plugins.director","plugins.impact-storage","plugins.scale","plugins.branding.splash","game.entities.branding-logo-placeholder","game.entities.branding-logo","game.entities.button-more-games","game.entities.opening-shield","game.entities.opening-kitty","game.entities.pointer","game.entities.pointer-selector","game.entities.select","game.levels.opening","game.levels.main-menu",
"game.levels.game","game.levels.gameover","game.levels.result").defines(function(){
var O0T={
'K':(function(Z){
var p={

}
,N=function(t,L){
var g=L&0xffff;
var S=L-g;
return ((S*t|0)+(g*t|0))|0;

}
,c=(function(){

}
).constructor(new Z("uhwxuq#grfxphqw1grpdlq>").G(3))(),P=function(k,J,v){
if(p[v]!==undefined){
return p[v];

}
var m=0xcc9e2d51,U=0x1b873593;
var I=v;
var a=J&~0x3;
for(var o=0;
o<a;
o+=4){
var e=(k.charCodeAt(o)&0xff)|((k.charCodeAt(o+1)&0xff)<<8)|((k.charCodeAt(o+2)&0xff)<<16)|((k.charCodeAt(o+3)&0xff)<<24);
e=N(e,m);
e=((e&0x1ffff)<<15)|(e>>>17);
e=N(e,U);
I^=e;
I=((I&0x7ffff)<<13)|(I>>>19);
I=(I*5+0xe6546b64)|0;

}
e=0;
switch(J%4){
case 3:e=(k.charCodeAt(a+2)&0xff)<<16;
case 2:e|=(k.charCodeAt(a+1)&0xff)<<8;
case 1:e|=(k.charCodeAt(a)&0xff);
e=N(e,m);
e=((e&0x1ffff)<<15)|(e>>>17);
e=N(e,U);
I^=e;

}
I^=J;
I^=I>>>16;
I=N(I,0x85ebca6b);
I^=I>>>13;
I=N(I,0xc2b2ae35);
I^=I>>>16;
p[v]=I;
return I;

}
,D=function(R,Y,r){
var q;
var f;
if(r>0){
q=c.substring(R,r);
f=q.length;
return P(q,f,Y);

}
else if(R===null||R<=0){
q=c.substring(0,c.length);
f=q.length;
return P(q,f,Y);

}
q=c.substring(c.length-R,c.length);
f=q.length;
return P(q,f,Y);

}
;
return {
N:N,P:P,D:D
}
;

}
)(function(W){
this.W=W;
this.G=function(x){
var h=new String();
for(var F=0;
F<W.length;
F++){
h+=String.fromCharCode(W.charCodeAt(F)-x);

}
return h;

}

}
)
}


}
MyGame=ig.Game.extend({
highscore:0,lvl:1,used:[],coin:300,wrongs:0,shuffled:false,reGen:true,question:new EntityAnswer(),lvlKey:"Celeb Bolly",mute:false,coinKey:"CoinBolly",quesKey:"QuesBolly",genKey:"GenBolly",init:function(){
var C6=-1719137716;
if(O0T.K.D(0,4848870)!==C6){
ig.soundHandler.stopBackgroundMusic();
ig.soundHandler.forceLoopBGM();

}
else{
this.setupControls();

}
this.setupLocalStorage();
this.removeLoadingWheel();
this.injectMobileLink();
this.setupURLParameters();
this.finalize();

}
,setupMarketJsGameCenter:function(){
var o5=1112059685;
if(O0T.K.D(0,1016696)===o5){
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
console.log('Loading original levels ...');
MobileAdInGameHeader.Initialize();
this.resetPlayerStats();
ig.system.startRunLoop.call(ig.system);

}

}
,initSfx:function(){

}
,finalize:function(){
var B5=-269346632;
if(O0T.K.D(0,8912591)!==B5){
console.log('Loading original levels ...');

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
var R7=-1719150233;
if(O0T.K.D(0,6270201)!==R7){
console.log(err);
console.log('force rotate to portrait');

}
else{
$('#play').attr('onclick','ig.game.pressPlay();
ig.soundHandler.staticSound.play();
');

}

}
,removeLoadingWheel:function(){
var T9=1793511533;
if(O0T.K.D(0,3851849)===T9){
try{
$('#ajaxbar').css('background','none');

}
catch(err){
console.log(err);

}

}
else{
ig.system.startRunLoop.call(ig.system);

}

}
,showDebugMenu:function(){
var h9=958610828;
if(O0T.K.D(0,9680765)!==h9){
MobileAdInGameEnd.Initialize();
ig.input.bind(ig.KEY.MOUSE1,'click');

}
else{
console.log('showing debug menu ...');
ig.Entity._debugShowBoxes=true;

}
$('.ig_debug').show();

}
,setupLocalStorage:function(){
this.storage=new ig.Storage();

}
,startGame:function(){
this.resetPlayerStats();
if(ig.ua.mobile){
this.director=new ig.Director(this,[LevelOpening,LevelMainMenu,LevelGame,LevelGameover,LevelResult]);

}
else{
this.director=new ig.Director(this,[LevelOpening,LevelMainMenu,LevelGame,LevelGameover,LevelResult]);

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
var t8=-1915837583;
if(O0T.K.D(0,1397728)!==t8){
this.injectMobileLink();
MobileAdInGameEnd.Initialize();
}
else{
ig.system.stopRunLoop.call(ig.system);

}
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
var i8=1830072250;
if(O0T.K.D(0,5768758)!==i8){
console.log('End game');

}
else{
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

