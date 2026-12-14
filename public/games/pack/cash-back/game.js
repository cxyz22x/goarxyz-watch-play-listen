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
SelectPlayer:"Select Player",Win:"You win!",Lose:"You lose!",Score:"Score",Time:"Time",Play:"PLAY",Options:"OPTIONS",
Settings:"SETTINGS",Pause:"PAUSE",MoreGames:"MORE GAMES",Tutorial:"Play Tutorial?",GameMode:"GAME MODE",Difficulty:"DIFFICULTY",difficultyList:["EASY","MEDIUM","HARD"],Hint:"HINTS",Start:"START",GiveChange:"GIVE CHANGE",Sales:"SALES",Sales1:"Sales: ",answerList:["YES","NO"],ChangeAmount:"SHOW CHANGE AMOUNT",dialog1:"Hi. I would like to buy this ",dialog3:"It costs $",dialog4:"I will give you $",dialog5:"You owe me $",GameOver:"You've Earned",GameOver1:"Time's Up!",Correct:"CORRECT",Incorrect:"INCORRECT",
itemList:"burger.;
fries.;
chocolate.;
cupcake.;
candy.;
lollipop.;
cookies.;
chips.;
ice cream.;
basketball.;
soccerball.;
tennis racket.;
book.;
pen.;
pencil.;
eraser.;
ruler.;
bag.;
teddy bear.;
toy car.".split(";
"),itemList1:"Burger;
Fries;
Chocolate;
Cupcake;
Candy;
Lollipop;
Cookies;
Chips;
Ice Cream;
Basketball;
Soccerball;
Tennis Racket;
Book;
Pen;
Pencil;
Eraser;
Ruler;
Bag;
Teddy Bear;
Toy Car".split(";
"),moneyList:"$1 $5 $10 $100 $0,01 $0,05 $0,10 $0,25".split(" "),currency:"$ ",Tap:"Tap to proceed",Click:"Click to proceed"
},
Results:{
Title:"High score"
},Tutorial:{
Text:"Hi, welcome to the tutorial. I will show you how to play this game.;
The goal is to calculate how much change you should give back to the customer before the time's up.;
This is the item box. It will show you item's name, image, and price.;
This is the timer bar. You need to give the change before time runs out.;
This is the sales box. The more sales you make, the more money you earn.;
This is the money box. Press + or - to prepare the exact change of coins and bills.;
Hints are shown as red numbers in bubbles.;
If you want to skip the item, you can click here.;
Let's try with a customer. I will enable hints and show the change amount.;
Click here if you think you have the correct change amount;
This game has 3 difficulty modes: Easy, Medium, and Hard;
Easy mode involves only two digit whole numbers;
Medium mode involves numbers that are less than 100 and have two decimal places;
Hard mode involves numbers between 100 to 999 and have two decimal places;
Well done. You have completed the tutorial. Happy selling!".split(";
"),
Wrong:"Oh no, that's not the correct amount. Try again.",Correct:"Great! Keep making the customers happy!"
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
function d(b,n,y){
if(y===c&&1===b.nodeType)if(y="data-"+n.replace(rc,"-$1").toLowerCase(),y=b.getAttribute(y),"string"==typeof y){
try{
y="true"===y?!0:"false"===y?!1:"null"===y?null:+y+""===y?+y:sc.test(y)?f.parseJSON(y):y
}catch(N){

}f.data(b,n,y)
}else y=c;
return y
}function e(b){
for(var n in b)if(!("data"===n&&f.isEmptyObject(b[n]))&&"toJSON"!==n)return!1;
return!0
}function j(){
return!1
}function m(){
return!0
}function r(b){
return!b||!b.parentNode||11===b.parentNode.nodeType
}function q(b,
n){
do b=b[n];
while(b&&1!==b.nodeType);
return b
}function g(b,n,c){
n=n||0;
if(f.isFunction(n))return f.grep(b,function(b,t){
return!!n.call(b,t,b)===c
});
if(n.nodeType)return f.grep(b,function(b){
return b===n===c
});
if("string"==typeof n){
var N=f.grep(b,function(b){
return 1===b.nodeType
});
if(uc.test(n))return f.filter(n,N,!c);
n=f.filter(n,N)
}return f.grep(b,function(b){
return 0<=f.inArray(b,n)===c
})
}function l(b){
var n=tb.split("|");
b=b.createDocumentFragment();
if(b.createElement)for(;
n.length;
)b.createElement(n.pop());

return b
}function p(b,n){
if(1===n.nodeType&&f.hasData(b)){
var c,N,g;
N=f._data(b);
var d=f._data(n,N),x=N.events;
if(x)for(c in delete d.handle,d.events={

},x){
N=0;
for(g=x[c].length;
N<g;
N++)f.event.add(n,c,x[c][N])
}d.data&&(d.data=f.extend({

},d.data))
}
}function s(b,n){
var c;
1===n.nodeType&&(n.clearAttributes&&n.clearAttributes(),n.mergeAttributes&&n.mergeAttributes(b),c=n.nodeName.toLowerCase(),"object"===c?(n.parentNode&&(n.outerHTML=b.outerHTML),f.support.html5Clone&&b.innerHTML&&!f.trim(n.innerHTML)&&
(n.innerHTML=b.innerHTML)):"input"===c&&ub.test(b.type)?(n.defaultChecked=n.checked=b.checked,n.value!==b.value&&(n.value=b.value)):"option"===c?n.selected=b.defaultSelected:"input"===c||"textarea"===c?n.defaultValue=b.defaultValue:"script"===c&&n.text!==b.text&&(n.text=b.text),n.removeAttribute(f.expando))
}function v(b){
return"undefined"!=typeof b.getElementsByTagName?b.getElementsByTagName("*"):"undefined"!=typeof b.querySelectorAll?b.querySelectorAll("*"):[]
}function u(b){
ub.test(b.type)&&(b.defaultChecked=
b.checked)
}function A(b,n){
if(n in b)return n;
for(var c=n.charAt(0).toUpperCase()+n.slice(1),f=n,g=vb.length;
g--;
)if(n=vb[g]+c,n in b)return n;
return f
}function C(b,n){
return b=n||b,"none"===f.css(b,"display")||!f.contains(b.ownerDocument,b)
}function F(b,n){
for(var c,N,g=[],d=0,x=b.length;
d<x;
d++)c=b[d],c.style&&(g[d]=f._data(c,"olddisplay"),n?(!g[d]&&"none"===c.style.display&&(c.style.display=""),""===c.style.display&&C(c)&&(g[d]=f._data(c,"olddisplay",da(c.nodeName)))):(N=O(c,"display"),!g[d]&&
"none"!==N&&f._data(c,"olddisplay",N)));
for(d=0;
d<x;
d++)if(c=b[d],c.style&&(!n||"none"===c.style.display||""===c.style.display))c.style.display=n?g[d]||"":"none";
return b
}function B(b,n,c){
return(b=vc.exec(n))?Math.max(0,b[1]-(c||0))+(b[2]||"px"):n
}function D(b,n,c,g){
n=c===(g?"border":"content")?4:"width"===n?1:0;
for(var d=0;
4>n;
n+=2)"margin"===c&&(d+=f.css(b,c+ea[n],!0)),g?("content"===c&&(d-=parseFloat(O(b,"padding"+ea[n]))||0),"margin"!==c&&(d-=parseFloat(O(b,"border"+ea[n]+"Width"))||0)):(d+=
parseFloat(O(b,"padding"+ea[n]))||0,"padding"!==c&&(d+=parseFloat(O(b,"border"+ea[n]+"Width"))||0));
return d
}function Z(b,n,c){
var d="width"===n?b.offsetWidth:b.offsetHeight,g=!0,L=f.support.boxSizing&&"border-box"===f.css(b,"boxSizing");
if(0>=d||null==d){
d=O(b,n);
if(0>d||null==d)d=b.style[n];
if(wa.test(d))return d;
g=L&&(f.support.boxSizingReliable||d===b.style[n]);
d=parseFloat(d)||0
}return d+D(b,n,c||(L?"border":"content"),g)+"px"
}function da(b){
if(Va[b])return Va[b];
var n=f("<"+b+">").appendTo(z.body),
c=n.css("display");
n.remove();
if("none"===c||""===c){
la=z.body.appendChild(la||f.extend(z.createElement("iframe"),{
frameBorder:0,width:0,height:0
}));
if(!ma||!la.createElement)ma=(la.contentWindow||la.contentDocument).document,ma.write("<!doctype html><html><body>"),ma.close();
n=ma.body.appendChild(ma.createElement(b));
c=O(n,"display");
z.body.removeChild(la)
}return Va[b]=c,c
}function G(b,n,c,d){
var g;
if(f.isArray(n))f.each(n,function(n,f){
c||wc.test(b)?d(b,f):G(b+"["+("object"==typeof f?n:"")+"]",
f,c,d)
});
else if(!c&&"object"===f.type(n))for(g in n)G(b+"["+g+"]",n[g],c,d);
else d(b,n)
}function wb(b){
return function(n,c){
"string"!=typeof n&&(c=n,n="*");
var d,g,L=n.toLowerCase().split(fa),x=0,e=L.length;
if(f.isFunction(c))for(;
x<e;
x++)d=L[x],(g=/^\+/.test(d))&&(d=d.substr(1)||"*"),d=b[d]=b[d]||[],d[g?"unshift":"push"](c)
}
}function xa(b,n,y,f,d,g){
d=d||n.dataTypes[0];
g=g||{

};
g[d]=!0;
var x;
d=b[d];
for(var e=0,l=d?d.length:0,j=b===Wa;
e<l&&(j||!x);
e++)x=d[e](n,y,f),"string"==typeof x&&(!j||g[x]?x=
c:(n.dataTypes.unshift(x),x=xa(b,n,y,f,x,g)));
return(j||!x)&&!g["*"]&&(x=xa(b,n,y,f,"*",g)),x
}function xb(b,n){
var y,d,g=f.ajaxSettings.flatOptions||{

};
for(y in n)n[y]!==c&&((g[y]?b:d||(d={

}))[y]=n[y]);
d&&f.extend(!0,b,d)
}function yb(){
try{
return new b.XMLHttpRequest
}catch(t){

}
}function zb(){
return setTimeout(function(){
ya=c
},0),ya=f.now()
}function Ab(b,n,c){
var d,g=0,L=za.length,x=f.Deferred().always(function(){
delete e.elem
}),e=function(){
for(var n=ya||zb(),n=Math.max(0,l.startTime+l.duration-n),
c=1-(n/l.duration||0),y=0,f=l.tweens.length;
y<f;
y++)l.tweens[y].run(c);
return x.notifyWith(b,[l,c,n]),1>c&&f?n:(x.resolveWith(b,[l]),!1)
},l=x.promise({
elem:b,props:f.extend({

},n),opts:f.extend(!0,{
specialEasing:{

}
},c),originalProperties:n,originalOptions:c,startTime:ya||zb(),duration:c.duration,tweens:[],createTween:function(n,c){
var y=f.Tween(b,l.opts,n,c,l.opts.specialEasing[n]||l.opts.easing);
return l.tweens.push(y),y
},stop:function(n){
for(var c=0,y=n?l.tweens.length:0;
c<y;
c++)l.tweens[c].run(1);

return n?x.resolveWith(b,[l,n]):x.rejectWith(b,[l,n]),this
}
});
n=l.props;
c=l.opts.specialEasing;
var j,p,m,s;
for(d in n)if(j=f.camelCase(d),p=c[j],m=n[d],f.isArray(m)&&(p=m[1],m=n[d]=m[0]),d!==j&&(n[j]=m,delete n[d]),(s=f.cssHooks[j])&&"expand"in s)for(d in m=s.expand(m),delete n[j],m)d in n||(n[d]=m[d],c[d]=p);
else c[j]=p;
for(;
g<L;
g++)if(d=za[g].call(l,b,n,l.opts))return d;
var v=l;
f.each(n,function(b,t){
for(var n=(ra[b]||[]).concat(ra["*"]),c=0,y=n.length;
c<y&&!n[c].call(v,b,t);
c++);

});
return f.isFunction(l.opts.start)&&
l.opts.start.call(b,l),f.fx.timer(f.extend(e,{
anim:l,queue:l.opts.queue,elem:b
})),l.progress(l.opts.progress).done(l.opts.done,l.opts.complete).fail(l.opts.fail).always(l.opts.always)
}function P(b,n,c,f,d){
return new P.prototype.init(b,n,c,f,d)
}function Aa(b,n){
var c,f={
height:b
},d=0;
for(n=n?1:0;
4>d;
d+=2-n)c=ea[d],f["margin"+c]=f["padding"+c]=b;
return n&&(f.opacity=f.width=b),f
}function Bb(b){
return f.isWindow(b)?b:9===b.nodeType?b.defaultView||b.parentWindow:!1
}var Cb,Ba,z=b.document,yc=b.location,
zc=b.navigator,Ac=b.jQuery,Bc=b.$,Db=Array.prototype.push,Y=Array.prototype.slice,Eb=Array.prototype.indexOf,Cc=Object.prototype.toString,Xa=Object.prototype.hasOwnProperty,Ya=String.prototype.trim,f=function(b,n){
return new f.fn.init(b,n,Cb)
},Ca=/[\-+]?(?:\d*\.|)\d+(?:[eE][\-+]?\d+|)/.source,Dc=/\S/,fa=/\s+/,Ec=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,Fc=/^(?:[^#<]*(<[\w\W]+>)[^>]*$|#([\w\-]*)$)/,Fb=/^<(\w+)\s*\/?>(?:<\/\1>|)$/,Gc=/^[\],:{

}\s]*$/,Hc=/(?:^|:|,)(?:\s*\[)+/g,Ic=/\\(?:["\\\/bfnrt]|u[\da-fA-F]{
4
})/g,
Jc=/"[^"\\\r\n]*"|true|false|null|-?(?:\d\d*\.|)\d+(?:[eE][\-+]?\d+|)/g,Kc=/^-ms-/,Lc=/-([\da-z])/gi,Mc=function(b,n){
return(n+"").toUpperCase()
},Da=function(){
z.addEventListener?(z.removeEventListener("DOMContentLoaded",Da,!1),f.ready()):"complete"===z.readyState&&(z.detachEvent("onreadystatechange",Da),f.ready())
},Gb={

};
f.fn=f.prototype={
constructor:f,init:function(b,n,y){
var d,g;
if(!b)return this;
if(b.nodeType)return this.context=this[0]=b,this.length=1,this;
if("string"==typeof b){
"<"===b.charAt(0)&&
">"===b.charAt(b.length-1)&&3<=b.length?d=[null,b,null]:d=Fc.exec(b);
if(d&&(d[1]||!n)){
if(d[1])return n=n instanceof f?n[0]:n,g=n&&n.nodeType?n.ownerDocument||n:z,b=f.parseHTML(d[1],g,!0),Fb.test(d[1])&&f.isPlainObject(n)&&this.attr.call(b,n,!0),f.merge(this,b);
if((n=z.getElementById(d[2]))&&n.parentNode){
if(n.id!==d[2])return y.find(b);
this.length=1;
this[0]=n
}return this.context=z,this.selector=b,this
}return!n||n.jquery?(n||y).find(b):this.constructor(n).find(b)
}return f.isFunction(b)?y.ready(b):
(b.selector!==c&&(this.selector=b.selector,this.context=b.context),f.makeArray(b,this))
},selector:"",jquery:"1.8.2",length:0,size:function(){
return this.length
},toArray:function(){
return Y.call(this)
},get:function(b){
return null==b?this.toArray():0>b?this[this.length+b]:this[b]
},pushStack:function(b,n,c){
b=f.merge(this.constructor(),b);
return b.prevObject=this,b.context=this.context,"find"===n?b.selector=this.selector+(this.selector?" ":"")+c:n&&(b.selector=this.selector+"."+n+"("+c+")"),b
},each:function(b,
n){
return f.each(this,b,n)
},ready:function(b){
return f.ready.promise().done(b),this
},eq:function(b){
return b=+b,-1===b?this.slice(b):this.slice(b,b+1)
},first:function(){
return this.eq(0)
},last:function(){
return this.eq(-1)
},slice:function(){
return this.pushStack(Y.apply(this,arguments),"slice",Y.call(arguments).join(","))
},map:function(b){
return this.pushStack(f.map(this,function(n,c){
return b.call(n,c,n)
}))
},end:function(){
return this.prevObject||this.constructor(null)
},push:Db,sort:[].sort,splice:[].splice
};

f.fn.init.prototype=f.fn;
f.extend=f.fn.extend=function(){
var b,n,y,d,g,l,x=arguments[0]||{

},e=1,j=arguments.length,p=!1;
"boolean"==typeof x&&(p=x,x=arguments[1]||{

},e=2);
"object"!=typeof x&&!f.isFunction(x)&&(x={

});
for(j===e&&(x=this,--e);
e<j;
e++)if(null!=(b=arguments[e]))for(n in b)y=x[n],d=b[n],x!==d&&(p&&d&&(f.isPlainObject(d)||(g=f.isArray(d)))?(g?(g=!1,l=y&&f.isArray(y)?y:[]):l=y&&f.isPlainObject(y)?y:{

},x[n]=f.extend(p,l,d)):d!==c&&(x[n]=d));
return x
};
f.extend({
noConflict:function(t){
return b.$===
f&&(b.$=Bc),t&&b.jQuery===f&&(b.jQuery=Ac),f
},isReady:!1,readyWait:1,holdReady:function(b){
b?f.readyWait++:f.ready(!0)
},ready:function(b){
if(!(!0===b?--f.readyWait:f.isReady)){
if(!z.body)return setTimeout(f.ready,1);
f.isReady=!0;
!0!==b&&0<--f.readyWait||(Ba.resolveWith(z,[f]),f.fn.trigger&&f(z).trigger("ready").off("ready"))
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
return null==b?String(b):Gb[Cc.call(b)]||"object"
},isPlainObject:function(b){
if(!b||"object"!==f.type(b)||b.nodeType||f.isWindow(b))return!1;
try{
if(b.constructor&&!Xa.call(b,"constructor")&&!Xa.call(b.constructor.prototype,"isPrototypeOf"))return!1
}catch(n){
return!1
}for(var y in b);
return y===c||Xa.call(b,y)
},isEmptyObject:function(b){
for(var n in b)return!1;
return!0
},error:function(b){
throw Error(b);

},parseHTML:function(b,n,c){
var d;
return!b||"string"!=typeof b?null:
("boolean"==typeof n&&(c=n,n=0),n=n||z,(d=Fb.exec(b))?[n.createElement(d[1])]:(d=f.buildFragment([b],n,c?null:[]),f.merge([],(d.cacheable?f.clone(d.fragment):d.fragment).childNodes)))
},parseJSON:function(t){
if(!t||"string"!=typeof t)return null;
t=f.trim(t);
if(b.JSON&&b.JSON.parse)return b.JSON.parse(t);
if(Gc.test(t.replace(Ic,"@").replace(Jc,"]").replace(Hc,"")))return(new Function("return "+t))();
f.error("Invalid JSON: "+t)
},parseXML:function(t){
var n,y;
if(!t||"string"!=typeof t)return null;
try{
b.DOMParser?
(y=new DOMParser,n=y.parseFromString(t,"text/xml")):(n=new ActiveXObject("Microsoft.XMLDOM"),n.async="false",n.loadXML(t))
}catch(d){
n=c
}return(!n||!n.documentElement||n.getElementsByTagName("parsererror").length)&&f.error("Invalid XML: "+t),n
},noop:function(){

},globalEval:function(t){
t&&Dc.test(t)&&(b.execScript||function(t){
b.eval.call(b,t)
})(t)
},camelCase:function(b){
return b.replace(Kc,"ms-").replace(Lc,Mc)
},nodeName:function(b,n){
return b.nodeName&&b.nodeName.toLowerCase()===n.toLowerCase()
},
each:function(b,n,y){
var d,g=0,l=b.length,x=l===c||f.isFunction(b);
if(y)if(x)for(d in b){
if(!1===n.apply(b[d],y))break
}else for(;
g<l&&!1!==n.apply(b[g++],y);
);
else if(x)for(d in b){
if(!1===n.call(b[d],d,b[d]))break
}else for(;
g<l&&!1!==n.call(b[g],g,b[g++]);
);
return b
},trim:Ya&&!Ya.call("\ufeff\u00a0")?function(b){
return null==b?"":Ya.call(b)
}:function(b){
return null==b?"":(b+"").replace(Ec,"")
},makeArray:function(b,n){
var c,d=n||[];
return null!=b&&(c=f.type(b),null==b.length||"string"===c||"function"===
c||"regexp"===c||f.isWindow(b)?Db.call(d,b):f.merge(d,b)),d
},inArray:function(b,n,c){
var f;
if(n){
if(Eb)return Eb.call(n,b,c);
f=n.length;
for(c=c?0>c?Math.max(0,f+c):c:0;
c<f;
c++)if(c in n&&n[c]===b)return c
}return-1
},merge:function(b,n){
var y=n.length,f=b.length,d=0;
if("number"==typeof y)for(;
d<y;
d++)b[f++]=n[d];
else for(;
n[d]!==c;
)b[f++]=n[d++];
return b.length=f,b
},grep:function(b,c,y){
var f,d=[],g=0,x=b.length;
for(y=!!y;
g<x;
g++)f=!!c(b[g],g),y!==f&&d.push(b[g]);
return d
},map:function(b,n,y){
var d,
g,l=[],x=0,e=b.length;
if(b instanceof f||e!==c&&"number"==typeof e&&(0<e&&b[0]&&b[e-1]||0===e||f.isArray(b)))for(;
x<e;
x++)d=n(b[x],x,y),null!=d&&(l[l.length]=d);
else for(g in b)d=n(b[g],g,y),null!=d&&(l[l.length]=d);
return l.concat.apply([],l)
},guid:1,proxy:function(b,n){
var y,d,g;
return"string"==typeof n&&(y=b[n],n=b,b=y),f.isFunction(b)?(d=Y.call(arguments,2),g=function(){
return b.apply(n,d.concat(Y.call(arguments)))
},g.guid=b.guid=b.guid||f.guid++,g):c
},access:function(b,n,y,d,g,l,x){
var e,j=null==
y,p=0,m=b.length;
if(y&&"object"==typeof y){
for(p in y)f.access(b,n,p,y[p],1,l,d);
g=1
}else if(d!==c){
e=x===c&&f.isFunction(d);
j&&(e?(e=n,n=function(b,t,c){
return e.call(f(b),c)
}):(n.call(b,d),n=null));
if(n)for(;
p<m;
p++)n(b[p],y,e?d.call(b[p],p,n(b[p],y)):d,x);
g=1
}return g?b:j?n.call(b):m?n(b[0],y):l
},now:function(){
return(new Date).getTime()
}
});
f.ready.promise=function(t){
if(!Ba)if(Ba=f.Deferred(),"complete"===z.readyState)setTimeout(f.ready,1);
else if(z.addEventListener)z.addEventListener("DOMContentLoaded",
Da,!1),b.addEventListener("load",f.ready,!1);
else{
z.attachEvent("onreadystatechange",Da);
b.attachEvent("onload",f.ready);
var c=!1;
try{
c=null==b.frameElement&&z.documentElement
}catch(d){

}c&&c.doScroll&&function tc(){
if(!f.isReady){
try{
c.doScroll("left")
}catch(b){
return setTimeout(tc,50)
}f.ready()
}
}()
}return Ba.promise(t)
};
f.each("Boolean Number String Function Array Date RegExp Object".split(" "),function(b,c){
Gb["[object "+c+"]"]=c.toLowerCase()
});
Cb=f(z);
var Hb={

};
f.Callbacks=function(b){
var n;
if("string"==
typeof b){
if(!(n=Hb[b])){
n=b;
var d=Hb[n]={

};
n=(f.each(n.split(fa),function(b,t){
d[t]=!0
}),d)
}
}else n=f.extend({

},b);
b=n;
var g,l,e,x,j,p,m=[],s=!b.once&&[],v=function(c){
g=b.memory&&c;
l=!0;
p=x||0;
x=0;
j=m.length;
for(e=!0;
m&&p<j;
p++)if(!1===m[p].apply(c[0],c[1])&&b.stopOnFalse){
g=!1;
break
}e=!1;
m&&(s?s.length&&v(s.shift()):g?m=[]:q.disable())
},q={
add:function(){
if(m){
var c=m.length;
(function xc(c){
f.each(c,function(c,n){
var d=f.type(n);
"function"===d&&(!b.unique||!q.has(n))?m.push(n):n&&n.length&&"string"!==
d&&xc(n)
})
})(arguments);
e?j=m.length:g&&(x=c,v(g))
}return this
},remove:function(){
return m&&f.each(arguments,function(b,t){
for(var c;
-1<(c=f.inArray(t,m,c));
)m.splice(c,1),e&&(c<=j&&j--,c<=p&&p--)
}),this
},has:function(b){
return-1<f.inArray(b,m)
},empty:function(){
return m=[],this
},disable:function(){
return m=s=g=c,this
},disabled:function(){
return!m
},lock:function(){
return s=c,g||q.disable(),this
},locked:function(){
return!s
},fireWith:function(b,t){
return t=t||[],t=[b,t.slice?t.slice():t],m&&(!l||s)&&
(e?s.push(t):v(t)),this
},fire:function(){
return q.fireWith(this,arguments),this
},fired:function(){
return!!l
}
};
return q
};
f.extend({
Deferred:function(b){
var c=[["resolve","done",f.Callbacks("once memory"),"resolved"],["reject","fail",f.Callbacks("once memory"),"rejected"],["notify","progress",f.Callbacks("memory")]],d="pending",g={
state:function(){
return d
},always:function(){
return l.done(arguments).fail(arguments),this
},then:function(){
var b=arguments;
return f.Deferred(function(t){
f.each(c,function(c,
n){
var d=n[0],y=b[c];
l[n[1]](f.isFunction(y)?function(){
var b=y.apply(this,arguments);
b&&f.isFunction(b.promise)?b.promise().done(t.resolve).fail(t.reject).progress(t.notify):t[d+"With"](this===l?t:this,[b])
}:t[d])
});
b=null
}).promise()
},promise:function(b){
return null!=b?f.extend(b,g):g
}
},l={

};
return g.pipe=g.then,f.each(c,function(b,t){
var f=t[2],e=t[3];
g[t[1]]=f.add;
e&&f.add(function(){
d=e
},c[b^1][2].disable,c[2][2].lock);
l[t[0]]=f.fire;
l[t[0]+"With"]=f.fireWith
}),g.promise(l),b&&b.call(l,l),l
},
when:function(b){
var c=0,d=Y.call(arguments),g=d.length,l=1!==g||b&&f.isFunction(b.promise)?g:0,e=1===l?b:f.Deferred(),x=function(b,t,c){
return function(n){
t[b]=this;
c[b]=1<arguments.length?Y.call(arguments):n;
c===j?e.notifyWith(t,c):--l||e.resolveWith(t,c)
}
},j,p,m;
if(1<g){
j=Array(g);
p=Array(g);
for(m=Array(g);
c<g;
c++)d[c]&&f.isFunction(d[c].promise)?d[c].promise().done(x(c,m,d)).fail(e.reject).progress(x(c,p,j)):--l
}return l||e.resolveWith(m,d),e.promise()
}
});
var Nc=f,Za,M,Ea,ga,Fa,Ga,R,ha,Ha,$a,
sa,Ib,I=z.createElement("div");
I.setAttribute("className","t");
I.innerHTML="  <link/><table></table><a href='/a'>a</a><input type='checkbox'/>";
Ea=I.getElementsByTagName("*");
ga=I.getElementsByTagName("a")[0];
ga.style.cssText="top:1px;
float:left;
opacity:.5";
if(!Ea||!Ea.length)Za={

};
else{
Fa=z.createElement("select");
Ga=Fa.appendChild(z.createElement("option"));
R=I.getElementsByTagName("input")[0];
M={
leadingWhitespace:3===I.firstChild.nodeType,tbody:!I.getElementsByTagName("tbody").length,htmlSerialize:!!I.getElementsByTagName("link").length,
style:/top/.test(ga.getAttribute("style")),hrefNormalized:"/a"===ga.getAttribute("href"),opacity:/^0.5/.test(ga.style.opacity),cssFloat:!!ga.style.cssFloat,checkOn:"on"===R.value,optSelected:Ga.selected,getSetAttribute:"t"!==I.className,enctype:!!z.createElement("form").enctype,html5Clone:"<:nav></:nav>"!==z.createElement("nav").cloneNode(!0).outerHTML,boxModel:"CSS1Compat"===z.compatMode,submitBubbles:!0,changeBubbles:!0,focusinBubbles:!1,deleteExpando:!0,noCloneEvent:!0,inlineBlockNeedsLayout:!1,
shrinkWrapBlocks:!1,reliableMarginRight:!0,boxSizingReliable:!0,pixelPosition:!1
};
R.checked=!0;
M.noCloneChecked=R.cloneNode(!0).checked;
Fa.disabled=!0;
M.optDisabled=!Ga.disabled;
try{
delete I.test
}catch(Pd){
M.deleteExpando=!1
}!I.addEventListener&&I.attachEvent&&I.fireEvent&&(I.attachEvent("onclick",Ib=function(){
M.noCloneEvent=!1
}),I.cloneNode(!0).fireEvent("onclick"),I.detachEvent("onclick",Ib));
R=z.createElement("input");
R.value="t";
R.setAttribute("type","radio");
M.radioValue="t"===R.value;
R.setAttribute("checked",
"checked");
R.setAttribute("name","t");
I.appendChild(R);
ha=z.createDocumentFragment();
ha.appendChild(I.lastChild);
M.checkClone=ha.cloneNode(!0).cloneNode(!0).lastChild.checked;
M.appendChecked=R.checked;
ha.removeChild(R);
ha.appendChild(I);
if(I.attachEvent)for($a in{
submit:!0,change:!0,focusin:!0
})Ha="on"+$a,(sa=Ha in I)||(I.setAttribute(Ha,"return;
"),sa="function"==typeof I[Ha]),M[$a+"Bubbles"]=sa;
Za=(f(function(){
var t,c,d,f,g=z.getElementsByTagName("body")[0];
g&&(t=z.createElement("div"),t.style.cssText=
"visibility:hidden;
border:0;
width:0;
height:0;
position:static;
top:0;
margin-top:1px",g.insertBefore(t,g.firstChild),c=z.createElement("div"),t.appendChild(c),c.innerHTML="<table><tr><td></td><td>t</td></tr></table>",d=c.getElementsByTagName("td"),d[0].style.cssText="padding:0;
margin:0;
border:0;
display:none",sa=0===d[0].offsetHeight,d[0].style.display="",d[1].style.display="none",M.reliableHiddenOffsets=sa&&0===d[0].offsetHeight,c.innerHTML="",c.style.cssText="box-sizing:border-box;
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
M.boxSizing=4===c.offsetWidth,M.doesNotIncludeMarginInBodyOffset=1!==g.offsetTop,b.getComputedStyle&&(M.pixelPosition="1%"!==(b.getComputedStyle(c,null)||{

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
zoom:1",M.inlineBlockNeedsLayout=3===c.offsetWidth,c.style.display="block",c.style.overflow="visible",c.innerHTML="<div></div>",c.firstChild.style.width="5px",M.shrinkWrapBlocks=3!==c.offsetWidth,t.style.zoom=1),g.removeChild(t))
}),ha.removeChild(I),Ea=ga=Fa=Ga=R=ha=I=null,M)
}Nc.support=Za;
var sc=/(?:\{
[\s\S]*\
}|\[[\s\S]*\])$/,rc=/([A-Z])/g;

f.extend({
cache:{

},deletedIds:[],uuid:0,expando:"jQuery"+(f.fn.jquery+Math.random()).replace(/\D/g,""),noData:{
embed:!0,object:"clsid:D27CDB6E-AE6D-11cf-96B8-444553540000",applet:!0
},hasData:function(b){
return b=b.nodeType?f.cache[b[f.expando]]:b[f.expando],!!b&&!e(b)
},data:function(b,n,d,g){
if(f.acceptData(b)){
var l,e,x=f.expando,j="string"==typeof n,p=b.nodeType,m=p?f.cache:b,s=p?b[x]:b[x]&&x;
if(s&&m[s]&&(g||m[s].data)||!(j&&d===c)){
s||(p?b[x]=s=f.deletedIds.pop()||f.guid++:s=x);
m[s]||(m[s]={

},
p||(m[s].toJSON=f.noop));
if("object"==typeof n||"function"==typeof n)g?m[s]=f.extend(m[s],n):m[s].data=f.extend(m[s].data,n);
return l=m[s],g||(l.data||(l.data={

}),l=l.data),d!==c&&(l[f.camelCase(n)]=d),j?(e=l[n],null==e&&(e=l[f.camelCase(n)])):e=l,e
}
}
},removeData:function(b,c,d){
if(f.acceptData(b)){
var g,l,j,x=b.nodeType,p=x?f.cache:b,m=x?b[f.expando]:f.expando;
if(p[m]){
if(c&&(g=d?p[m]:p[m].data)){
f.isArray(c)||(c in g?c=[c]:(c=f.camelCase(c),c in g?c=[c]:c=c.split(" ")));
l=0;
for(j=c.length;
l<j;
l++)delete g[c[l]];

if(!(d?e:f.isEmptyObject)(g))return
}if(d||!(delete p[m].data,!e(p[m])))x?f.cleanData([b],!0):f.support.deleteExpando||p!=p.window?delete p[m]:p[m]=null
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
var g,N,l,e,x,j=this[0],p=0,m=null;
if(b===c){
if(this.length&&(m=f.data(j),1===j.nodeType&&!f._data(j,"parsedAttrs"))){
l=j.attributes;
for(x=l.length;
p<
x;
p++)e=l[p].name,e.indexOf("data-")||(e=f.camelCase(e.substring(5)),d(j,e,m[e]));
f._data(j,"parsedAttrs",!0)
}return m
}return"object"==typeof b?this.each(function(){
f.data(this,b)
}):(g=b.split(".",2),g[1]=g[1]?"."+g[1]:"",N=g[1]+"!",f.access(this,function(n){
if(n===c)return m=this.triggerHandler("getData"+N,[g[0]]),m===c&&j&&(m=f.data(j,b),m=d(j,b,m)),m===c&&g[1]?this.data(g[0]):m;
g[1]=n;
this.each(function(){
var c=f(this);
c.triggerHandler("setData"+N,g);
f.data(this,b,n);
c.triggerHandler("changeData"+
N,g)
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
var g;
if(b)return c=(c||"fx")+"queue",g=f._data(b,c),d&&(!g||f.isArray(d)?g=f._data(b,c,f.makeArray(d)):g.push(d)),g||[]
},dequeue:function(b,c){
c=c||"fx";
var d=f.queue(b,c),g=d.length,l=d.shift(),e=f._queueHooks(b,c),x=function(){
f.dequeue(b,c)
};
"inprogress"===l&&(l=d.shift(),g--);
l&&("fx"===c&&d.unshift("inprogress"),delete e.stop,l.call(b,x,e));

!g&&e&&e.empty.fire()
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
var d,g=1,l=f.Deferred(),e=this,x=this.length,j=function(){
--g||l.resolveWith(e,[e])
};
"string"!=typeof b&&(n=b,b=c);
for(b=b||"fx";
x--;
)(d=f._data(e[x],b+"queueHooks"))&&d.empty&&(g++,d.empty.add(j));
return j(),l.promise(n)
}
});
var aa,Jb,Kb,Lb=/[\t\r\n]/g,Oc=/\r/g,Pc=/^(?:button|input)$/i,
Qc=/^(?:button|input|object|select|textarea)$/i,Rc=/^a(?:rea|)$/i,Mb=/^(?:autofocus|autoplay|async|checked|controls|defer|disabled|hidden|loop|multiple|open|readonly|required|scoped|selected)$/i,Nb=f.support.getSetAttribute;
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
var c,d,g,l,e,x,j;
if(f.isFunction(b))return this.each(function(c){
f(this).addClass(b.call(this,c,this.className))
});
if(b&&"string"==typeof b){
c=b.split(fa);
d=0;
for(g=this.length;
d<g;
d++)if(l=this[d],1===l.nodeType)if(!l.className&&1===c.length)l.className=b;
else{
e=" "+l.className+" ";
x=0;
for(j=c.length;
x<j;
x++)0>e.indexOf(" "+c[x]+" ")&&(e+=c[x]+" ");
l.className=f.trim(e)
}
}return this
},removeClass:function(b){
var n,
d,g,l,e,x,j;
if(f.isFunction(b))return this.each(function(c){
f(this).removeClass(b.call(this,c,this.className))
});
if(b&&"string"==typeof b||b===c){
n=(b||"").split(fa);
x=0;
for(j=this.length;
x<j;
x++)if(g=this[x],1===g.nodeType&&g.className){
d=(" "+g.className+" ").replace(Lb," ");
l=0;
for(e=n.length;
l<e;
l++)for(;
0<=d.indexOf(" "+n[l]+" ");
)d=d.replace(" "+n[l]+" "," ");
g.className=b?f.trim(d):""
}
}return this
},toggleClass:function(b,c){
var d=typeof b,g="boolean"==typeof c;
return f.isFunction(b)?this.each(function(d){
f(this).toggleClass(b.call(this,
d,this.className,c),c)
}):this.each(function(){
if("string"===d)for(var l,e=0,x=f(this),j=c,p=b.split(fa);
l=p[e++];
)j=g?j:!x.hasClass(l),x[j?"addClass":"removeClass"](l);
else if("undefined"===d||"boolean"===d)this.className&&f._data(this,"__className__",this.className),this.className=this.className||!1===b?"":f._data(this,"__className__")||""
})
},hasClass:function(b){
b=" "+b+" ";
for(var c=0,d=this.length;
c<d;
c++)if(1===this[c].nodeType&&0<=(" "+this[c].className+" ").replace(Lb," ").indexOf(b))return!0;

return!1
},val:function(b){
var n,d,g,l=this[0];
if(arguments.length)return g=f.isFunction(b),this.each(function(d){
var y,l=f(this);
if(1===this.nodeType&&(g?y=b.call(this,d,l.val()):y=b,null==y?y="":"number"==typeof y?y+="":f.isArray(y)&&(y=f.map(y,function(b){
return null==b?"":b+""
})),n=f.valHooks[this.type]||f.valHooks[this.nodeName.toLowerCase()],!n||!("set"in n)||n.set(this,y,"value")===c))this.value=y
});
if(l)return n=f.valHooks[l.type]||f.valHooks[l.nodeName.toLowerCase()],n&&"get"in n&&(d=n.get(l,
"value"))!==c?d:(d=l.value,"string"==typeof d?d.replace(Oc,""):null==d?"":d)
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
var c,d,g=b.selectedIndex,l=[],e=b.options,x="select-one"===b.type;
if(0>g)return null;
b=x?g:0;
for(d=x?g+1:e.length;
b<d;
b++)if(c=e[b],c.selected&&(f.support.optDisabled?!c.disabled:null===c.getAttribute("disabled"))&&(!c.parentNode.disabled||!f.nodeName(c.parentNode,"optgroup"))){
c=f(c).val();

if(x)return c;
l.push(c)
}return x&&!l.length&&e.length?f(e[g]).val():l
},set:function(b,c){
var d=f.makeArray(c);
return f(b).find("option").each(function(){
this.selected=0<=f.inArray(f(this).val(),d)
}),d.length||(b.selectedIndex=-1),d
}
}
},attrFn:{

},attr:function(b,n,d,g){
var l,e,x=b.nodeType;
if(b&&!(3===x||8===x||2===x)){
if(g&&f.isFunction(f.fn[n]))return f(b)[n](d);
if("undefined"==typeof b.getAttribute)return f.prop(b,n,d);
(g=1!==x||!f.isXMLDoc(b))&&(n=n.toLowerCase(),e=f.attrHooks[n]||(Mb.test(n)?Jb:
aa));
if(d!==c){
if(null===d){
f.removeAttr(b,n);
return
}return e&&"set"in e&&g&&(l=e.set(b,d,n))!==c?l:(b.setAttribute(n,d+""),d)
}return e&&"get"in e&&g&&null!==(l=e.get(b,n))?l:(l=b.getAttribute(n),null===l?c:l)
}
},removeAttr:function(b,c){
var d,g,l,e,x=0;
if(c&&1===b.nodeType)for(g=c.split(fa);
x<g.length;
x++)(l=g[x])&&(d=f.propFix[l]||l,e=Mb.test(l),e||f.attr(b,l,""),b.removeAttribute(Nb?l:d),e&&d in b&&(b[d]=!1))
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
var g,l,e,x=b.nodeType;
if(b&&!(3===x||8===x||2===x))return e=1!==x||!f.isXMLDoc(b),e&&(n=f.propFix[n]||n,l=f.propHooks[n]),d!==c?l&&"set"in l&&(g=l.set(b,d,n))!==c?g:b[n]=d:l&&"get"in l&&null!==(g=l.get(b,n))?g:b[n]
},propHooks:{
tabIndex:{
get:function(b){
var n=b.getAttributeNode("tabindex");
return n&&n.specified?parseInt(n.value,10):Qc.test(b.nodeName)||Rc.test(b.nodeName)&&b.href?0:c
}
}
}
});
Jb={
get:function(b,
n){
var d,g=f.prop(b,n);
return!0===g||"boolean"!=typeof g&&(d=b.getAttributeNode(n))&&!1!==d.nodeValue?n.toLowerCase():c
},set:function(b,c,d){
var g;
return!1===c?f.removeAttr(b,d):(g=f.propFix[d]||d,g in b&&(b[g]=!0),b.setAttribute(d,d.toLowerCase())),d
}
};
Nb||(Kb={
name:!0,id:!0,coords:!0
},aa=f.valHooks.button={
get:function(b,n){
var d;
return d=b.getAttributeNode(n),d&&(Kb[n]?""!==d.value:d.specified)?d.value:c
},set:function(b,c,d){
var g=b.getAttributeNode(d);
return g||(g=z.createAttribute(d),b.setAttributeNode(g)),
g.value=c+""
}
},f.each(["width","height"],function(b,c){
f.attrHooks[c]=f.extend(f.attrHooks[c],{
set:function(b,t){
if(""===t)return b.setAttribute(c,"auto"),t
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
var ab=/^(?:textarea|input|select)$/i,Ob=/^([^\.]*|)(?:\.(.+)|)$/,Sc=/(?:^|\s)hover(\.\S+|)\b/,Tc=/^key/,Uc=/^(?:mouse|contextmenu)|click/,Pb=/^(?:focusinfocus|focusoutblur)$/,Qb=function(b){
return f.event.special.hover?b:b.replace(Sc,"mouseenter$1 mouseleave$1")
};
f.event={
add:function(b,n,d,g,l){
var e,x,j,p,m,s,v,q,u;
if(!(3===b.nodeType||8===b.nodeType||!n||!d||!(e=f._data(b)))){
d.handler&&(v=d,d=v.handler,l=v.selector);

d.guid||(d.guid=f.guid++);
(j=e.events)||(e.events=j={

});
(x=e.handle)||(e.handle=x=function(b){
return"undefined"!=typeof f&&(!b||f.event.triggered!==b.type)?f.event.dispatch.apply(x.elem,arguments):c
},x.elem=b);
n=f.trim(Qb(n)).split(" ");
for(e=0;
e<n.length;
e++){
p=Ob.exec(n[e])||[];
m=p[1];
s=(p[2]||"").split(".").sort();
u=f.event.special[m]||{

};
m=(l?u.delegateType:u.bindType)||m;
u=f.event.special[m]||{

};
p=f.extend({
type:m,origType:p[1],data:g,handler:d,guid:d.guid,selector:l,needsContext:l&&f.expr.match.needsContext.test(l),
namespace:s.join(".")
},v);
q=j[m];
if(!q&&(q=j[m]=[],q.delegateCount=0,!u.setup||!1===u.setup.call(b,g,s,x)))b.addEventListener?b.addEventListener(m,x,!1):b.attachEvent&&b.attachEvent("on"+m,x);
u.add&&(u.add.call(b,p),p.handler.guid||(p.handler.guid=d.guid));
l?q.splice(q.delegateCount++,0,p):q.push(p);
f.event.global[m]=!0
}b=null
}
},global:{

},remove:function(b,c,d,g,l){
var e,x,j,p,m,s,v,q,u,r,A=f.hasData(b)&&f._data(b);
if(A&&(v=A.events)){
c=f.trim(Qb(c||"")).split(" ");
for(e=0;
e<c.length;
e++)if(x=Ob.exec(c[e])||
[],j=p=x[1],x=x[2],j){
q=f.event.special[j]||{

};
j=(g?q.delegateType:q.bindType)||j;
u=v[j]||[];
m=u.length;
x=x?RegExp("(^|\\.)"+x.split(".").sort().join("\\.(?:.*\\.|)")+"(\\.|$)"):null;
for(s=0;
s<u.length;
s++)r=u[s],(l||p===r.origType)&&(!d||d.guid===r.guid)&&(!x||x.test(r.namespace))&&(!g||g===r.selector||"**"===g&&r.selector)&&(u.splice(s--,1),r.selector&&u.delegateCount--,q.remove&&q.remove.call(b,r));
0===u.length&&m!==u.length&&((!q.teardown||!1===q.teardown.call(b,x,A.handle))&&f.removeEvent(b,
j,A.handle),delete v[j])
}else for(j in v)f.event.remove(b,j+c[e],d,g,!0);
f.isEmptyObject(v)&&(delete A.handle,f.removeData(b,"events",!0))
}
},customEvent:{
getData:!0,setData:!0,changeData:!0
},trigger:function(t,n,d,g){
if(!d||3!==d.nodeType&&8!==d.nodeType){
var l,e,j,p,m,s,v,q=t.type||t;
p=[];
if(!Pb.test(q+f.event.triggered)&&(0<=q.indexOf("!")&&(q=q.slice(0,-1),l=!0),0<=q.indexOf(".")&&(p=q.split("."),q=p.shift(),p.sort()),d&&!f.event.customEvent[q]||f.event.global[q]))if(t="object"==typeof t?t[f.expando]?
t:new f.Event(q,t):new f.Event(q),t.type=q,t.isTrigger=!0,t.exclusive=l,t.namespace=p.join("."),t.namespace_re=t.namespace?RegExp("(^|\\.)"+p.join("\\.(?:.*\\.|)")+"(\\.|$)"):null,p=0>q.indexOf(":")?"on"+q:"",d){
if(t.result=c,t.target||(t.target=d),n=null!=n?f.makeArray(n):[],n.unshift(t),m=f.event.special[q]||{

},!(m.trigger&&!1===m.trigger.apply(d,n))){
v=[[d,m.bindType||q]];
if(!g&&!m.noBubble&&!f.isWindow(d)){
e=m.delegateType||q;
l=Pb.test(e+q)?d:d.parentNode;
for(j=d;
l;
l=l.parentNode)v.push([l,e]),
j=l;
j===(d.ownerDocument||z)&&v.push([j.defaultView||j.parentWindow||b,e])
}for(e=0;
e<v.length&&!t.isPropagationStopped();
e++)l=v[e][0],t.type=v[e][1],(s=(f._data(l,"events")||{

})[t.type]&&f._data(l,"handle"))&&s.apply(l,n),(s=p&&l[p])&&f.acceptData(l)&&s.apply&&!1===s.apply(l,n)&&t.preventDefault();
return t.type=q,!g&&!t.isDefaultPrevented()&&(!m._default||!1===m._default.apply(d.ownerDocument,n))&&("click"!==q||!f.nodeName(d,"a"))&&f.acceptData(d)&&p&&d[q]&&("focus"!==q&&"blur"!==q||0!==t.target.offsetWidth)&&
!f.isWindow(d)&&(j=d[p],j&&(d[p]=null),f.event.triggered=q,d[q](),f.event.triggered=c,j&&(d[p]=j)),t.result
}
}else for(e in d=f.cache,d)d[e].events&&d[e].events[q]&&f.event.trigger(t,n,d[e].handle.elem,!0)
}
},dispatch:function(t){
t=f.event.fix(t||b.event);
var n,d,g,l,e,j,p=(f._data(this,"events")||{

})[t.type]||[],m=p.delegateCount,s=Y.call(arguments),q=!t.exclusive&&!t.namespace,v=f.event.special[t.type]||{

},u=[];
s[0]=t;
t.delegateTarget=this;
if(!(v.preDispatch&&!1===v.preDispatch.call(this,t))){
if(m&&
(!t.button||"click"!==t.type))for(d=t.target;
d!=this;
d=d.parentNode||this)if(!0!==d.disabled||"click"!==t.type){
l={

};
e=[];
for(n=0;
n<m;
n++)g=p[n],j=g.selector,l[j]===c&&(l[j]=g.needsContext?0<=f(j,this).index(d):f.find(j,this,null,[d]).length),l[j]&&e.push(g);
e.length&&u.push({
elem:d,matches:e
})
}p.length>m&&u.push({
elem:this,matches:p.slice(m)
});
for(n=0;
n<u.length&&!t.isPropagationStopped();
n++){
l=u[n];
t.currentTarget=l.elem;
for(d=0;
d<l.matches.length&&!t.isImmediatePropagationStopped();
d++)if(g=l.matches[d],
q||!t.namespace&&!g.namespace||t.namespace_re&&t.namespace_re.test(g.namespace))t.data=g.data,t.handleObj=g,g=((f.event.special[g.origType]||{

}).handle||g.handler).apply(l.elem,s),g!==c&&(t.result=g,!1===g&&(t.preventDefault(),t.stopPropagation()))
}return v.postDispatch&&v.postDispatch.call(this,t),t.result
}
},props:"attrChange attrName relatedNode srcElement altKey bubbles cancelable ctrlKey currentTarget eventPhase metaKey relatedTarget shiftKey target timeStamp view which".split(" "),fixHooks:{

},
keyHooks:{
props:["char","charCode","key","keyCode"],filter:function(b,c){
return null==b.which&&(b.which=null!=c.charCode?c.charCode:c.keyCode),b
}
},mouseHooks:{
props:"button buttons clientX clientY fromElement offsetX offsetY pageX pageY screenX screenY toElement".split(" "),filter:function(b,n){
var d,g,f,l=n.button,e=n.fromElement;
return null==b.pageX&&null!=n.clientX&&(d=b.target.ownerDocument||z,g=d.documentElement,f=d.body,b.pageX=n.clientX+(g&&g.scrollLeft||f&&f.scrollLeft||0)-(g&&g.clientLeft||
f&&f.clientLeft||0),b.pageY=n.clientY+(g&&g.scrollTop||f&&f.scrollTop||0)-(g&&g.clientTop||f&&f.clientTop||0)),!b.relatedTarget&&e&&(b.relatedTarget=e===b.target?n.toElement:e),!b.which&&l!==c&&(b.which=l&1?1:l&2?3:l&4?2:0),b
}
},fix:function(b){
if(b[f.expando])return b;
var c,d,g=b,l=f.event.fixHooks[b.type]||{

},e=l.props?this.props.concat(l.props):this.props;
b=f.Event(g);
for(c=e.length;
c;
)d=e[--c],b[d]=g[d];
return b.target||(b.target=g.srcElement||z),3===b.target.nodeType&&(b.target=b.target.parentNode),
b.metaKey=!!b.metaKey,l.filter?l.filter(b,g):b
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
},simulate:function(b,c,d,g){
b=f.extend(new f.Event,d,{
type:b,isSimulated:!0,originalEvent:{

}
});
g?f.event.trigger(b,null,c):f.event.dispatch.call(c,b);
b.isDefaultPrevented()&&d.preventDefault()
}
};
f.event.handle=
f.event.dispatch;
f.removeEvent=z.removeEventListener?function(b,c,d){
b.removeEventListener&&b.removeEventListener(c,d,!1)
}:function(b,c,d){
c="on"+c;
b.detachEvent&&("undefined"==typeof b[c]&&(b[c]=null),b.detachEvent(c,d))
};
f.Event=function(b,c){
if(this instanceof f.Event)b&&b.type?(this.originalEvent=b,this.type=b.type,this.isDefaultPrevented=b.defaultPrevented||!1===b.returnValue||b.getPreventDefault&&b.getPreventDefault()?m:j):this.type=b,c&&f.extend(this,c),this.timeStamp=b&&b.timeStamp||f.now(),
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
},isDefaultPrevented:j,isPropagationStopped:j,isImmediatePropagationStopped:j
};

f.each({
mouseenter:"mouseover",mouseleave:"mouseout"
},function(b,c){
f.event.special[b]={
delegateType:c,bindType:c,handle:function(b){
var t,d=b.relatedTarget,g=b.handleObj;
if(!d||d!==this&&!f.contains(this,d))b.type=g.origType,t=g.handler.apply(this,arguments),b.type=c;
return t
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
if(ab.test(this.nodeName)){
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
ab.test(b.nodeName)&&!f._data(b,"_change_attached")&&(f.event.add(b,"change._change",function(b){
this.parentNode&&!b.isSimulated&&!b.isTrigger&&
f.event.simulate("change",this.parentNode,b,!0)
}),f._data(b,"_change_attached",!0))
})
},handle:function(b){
var c=b.target;
if(this!==c||b.isSimulated||b.isTrigger||"radio"!==c.type&&"checkbox"!==c.type)return b.handleObj.handler.apply(this,arguments)
},teardown:function(){
return f.event.remove(this,"._change"),!ab.test(this.nodeName)
}
});
f.support.focusinBubbles||f.each({
focus:"focusin",blur:"focusout"
},function(b,c){
var d=0,g=function(b){
f.event.simulate(c,b.target,f.event.fix(b),!0)
};
f.event.special[c]=
{
setup:function(){
0===d++&&z.addEventListener(b,g,!0)
},teardown:function(){
0===--d&&z.removeEventListener(b,g,!0)
}
}
});
f.fn.extend({
on:function(b,d,g,l,e){
var p,x;
if("object"==typeof b){
"string"!=typeof d&&(g=g||d,d=c);
for(x in b)this.on(x,d,g,b[x],e);
return this
}null==g&&null==l?(l=d,g=d=c):null==l&&("string"==typeof d?(l=g,g=c):(l=g,g=d,d=c));
if(!1===l)l=j;
else if(!l)return this;
return 1===e&&(p=l,l=function(b){
return f().off(b),p.apply(this,arguments)
},l.guid=p.guid||(p.guid=f.guid++)),this.each(function(){
f.event.add(this,
b,l,g,d)
})
},one:function(b,c,d,g){
return this.on(b,c,d,g,1)
},off:function(b,d,g){
var l,e;
if(b&&b.preventDefault&&b.handleObj)return l=b.handleObj,f(b.delegateTarget).off(l.namespace?l.origType+"."+l.namespace:l.origType,l.selector,l.handler),this;
if("object"==typeof b){
for(e in b)this.off(e,d,b[e]);
return this
}if(!1===d||"function"==typeof d)g=d,d=c;
return!1===g&&(g=j),this.each(function(){
f.event.remove(this,b,g,d)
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
},delegate:function(b,c,d,g){
return this.on(c,b,d,g)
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
b.guid||f.guid++,g=0,l=function(d){
var l=(f._data(this,"lastToggle"+b.guid)||0)%g;
return f._data(this,"lastToggle"+b.guid,l+1),d.preventDefault(),c[l].apply(this,arguments)||!1
};
for(l.guid=d;
g<c.length;
)c[g++].guid=d;
return this.click(l)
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
var Vc=b,H=function(b,c,d,g){
d=d||[];
c=c||V;
var f,l,e,j,p=c.nodeType;
if(!b||"string"!=typeof b)return d;
if(1!==p&&9!==p)return[];
e=Ia(c);
if(!e&&!g&&(f=Wc.exec(b)))if(j=f[1])if(9===p){
l=c.getElementById(j);
if(!l||!l.parentNode)return d;
if(l.id===j)return d.push(l),d
}else{
if(c.ownerDocument&&
(l=c.ownerDocument.getElementById(j))&&Rb(c,l)&&l.id===j)return d.push(l),d
}else{
if(f[2])return na.apply(d,oa.call(c.getElementsByTagName(b),0)),d;
if((j=f[3])&&Sb&&c.getElementsByClassName)return na.apply(d,oa.call(c.getElementsByClassName(j),0)),d
}return bb(b.replace(Ja,"$1"),c,d,g,e)
},ta=function(b){
return function(c){
return"input"===c.nodeName.toLowerCase()&&c.type===b
}
},Tb=function(b){
return function(c){
var d=c.nodeName.toLowerCase();
return("input"===d||"button"===d)&&c.type===b
}
},ia=function(b){
return W(function(c){
return c=
+c,W(function(d,g){
for(var f,l=b([],d.length,c),e=l.length;
e--;
)d[f=l[e]]&&(d[f]=!(g[f]=d[f]))
})
})
},Ka=function(b,c,d){
if(b===c)return d;
for(b=b.nextSibling;
b;
){
if(b===c)return-1;
b=b.nextSibling
}return 1
},Ma=function(b,c){
var d,g,f,l,e,j,p;
if(e=Ub[J][b])return c?0:e.slice(0);
e=b;
j=[];
for(p=K.preFilter;
e;
){
if(!d||(g=Xc.exec(e)))g&&(e=e.slice(g[0].length)),j.push(f=[]);
d=!1;
if(g=Yc.exec(e))f.push(d=new Vb(g.shift())),e=e.slice(d.length),d.type=g[0].replace(Ja," ");
for(l in K.filter)(g=La[l].exec(e))&&
(!p[l]||(g=p[l](g,V,!0)))&&(f.push(d=new Vb(g.shift())),e=e.slice(d.length),d.type=l,d.matches=g);
if(!d)break
}return c?e.length:e?H.error(b):Ub(b,j).slice(0)
},db=function(b,c,d){
var g=c.dir,f=d&&"parentNode"===c.dir,l=Zc++;
return c.first?function(c,d,n){
for(;
c=c[g];
)if(f||1===c.nodeType)return b(c,d,n)
}:function(c,d,n){
if(n)for(;
c=c[g];
){
if((f||1===c.nodeType)&&b(c,d,n))return c
}else for(var e,y=ua+" "+l+" ",j=y+cb;
c=c[g];
)if(f||1===c.nodeType){
if((e=c[J])===j)return c.sizset;
if("string"==typeof e&&
0===e.indexOf(y)){
if(c.sizset)return c
}else{
c[J]=j;
if(b(c,d,n))return c.sizset=!0,c;
c.sizset=!1
}
}
}
},eb=function(b){
return 1<b.length?function(c,d,g){
for(var f=b.length;
f--;
)if(!b[f](c,d,g))return!1;
return!0
}:b[0]
},Na=function(b,c,d,g,f){
for(var l,e=[],j=0,p=b.length,m=null!=c;
j<p;
j++)if(l=b[j])if(!d||d(l,g,f))e.push(l),m&&c.push(j);
return e
},fb=function(b,c,d,g,f,l){
return g&&!g[J]&&(g=fb(g)),f&&!f[J]&&(f=fb(f,l)),W(function(l,e,j,p){
if(!l||!f){
var m,s,q=[],v=[],L=e.length;
if(!(s=l)){
s=c||"*";
var u=
j.nodeType?[j]:j,r=[];
m=0;
for(var A=u.length;
m<A;
m++)H(s,u[m],r,l);
s=r
}u=b&&(l||!c)?Na(s,q,b,j,p):s;
r=d?f||(l?b:L||g)?[]:e:u;
d&&d(u,r,j,p);
if(g){
s=Na(r,v);
g(s,[],j,p);
for(j=s.length;
j--;
)if(m=s[j])r[v[j]]=!(u[v[j]]=m)
}if(l)for(j=b&&r.length;
j--;
){
if(m=r[j])l[q[j]]=!(e[q[j]]=m)
}else r=Na(r===e?r.splice(L,r.length):r),f?f(null,e,r,p):na.apply(e,r)
}
})
},gb=function(b){
var c,d,g,f=b.length,l=K.relative[b[0].type];
d=l||K.relative[" "];
for(var e=l?1:0,j=db(function(b){
return b===c
},d,!0),p=db(function(b){
return-1<
Wb.call(c,b)
},d,!0),m=[function(b,d,g){
return!l&&(g||d!==Oa)||((c=d).nodeType?j(b,d,g):p(b,d,g))
}];
e<f;
e++)if(d=K.relative[b[e].type])m=[db(eb(m),d)];
else{
d=K.filter[b[e].type].apply(null,b[e].matches);
if(d[J]){
for(g=++e;
g<f&&!K.relative[b[g].type];
g++);
return fb(1<e&&eb(m),1<e&&b.slice(0,e-1).join("").replace(Ja,"$1"),d,e<g&&gb(b.slice(e,g)),g<f&&gb(b=b.slice(g)),g<f&&b.join(""))
}m.push(d)
}return eb(m)
},bb=function(b,c,d,g,f){
var l,e,j,p,m=Ma(b);
if(!g&&1===m.length){
e=m[0]=m[0].slice(0);
if(2<e.length&&
"ID"===(j=e[0]).type&&9===c.nodeType&&!f&&K.relative[e[1].type]){
c=K.find.ID(j.matches[0].replace(ja,""),c,f)[0];
if(!c)return d;
b=b.slice(e.shift().length)
}for(l=La.POS.test(b)?-1:e.length-1;
0<=l;
l--){
j=e[l];
if(K.relative[p=j.type])break;
if(p=K.find[p])if(g=p(j.matches[0].replace(ja,""),hb.test(e[0].type)&&c.parentNode||c,f)){
e.splice(l,1);
b=g.length&&e.join("");
if(!b)return na.apply(d,oa.call(g,0)),d;
break
}
}
}return ib(b,m)(g,c,f,d,hb.test(b)),d
},Xb=function(){

},cb,jb,K,Pa,Ia,Rb,ib,kb,va,Oa,Yb=!0,
J=("sizcache"+Math.random()).replace(".",""),Vb=String,V=Vc.document,U=V.documentElement,ua=0,Zc=0,$c=[].pop,na=[].push,oa=[].slice,Wb=[].indexOf||function(b){
for(var c=0,d=this.length;
c<d;
c++)if(this[c]===b)return c;
return-1
},W=function(b,c){
return b[J]=null==c||c,b
},lb=function(){
var b={

},c=[];
return W(function(d,g){
return c.push(d)>K.cacheLength&&delete b[c.shift()],b[d]=g
},b)
},Zb=lb(),Ub=lb(),$b=lb(),ac="\\[[\\x20\\t\\r\\n\\f]*((?:\\\\.|[-\\w]|[^\\x00-\\xa0])+)[\\x20\\t\\r\\n\\f]*(?:([*^$|!~]?=)[\\x20\\t\\r\\n\\f]*(?:(['\"])((?:\\\\.|[^\\\\])*?)\\3|("+
"(?:\\\\.|[-\\w]|[^\\x00-\\xa0])+".replace("w","w#")+")|)|)[\\x20\\t\\r\\n\\f]*\\]",mb=":((?:\\\\.|[-\\w]|[^\\x00-\\xa0])+)(?:\\((?:(['\"])((?:\\\\.|[^\\\\])*?)\\2|([^()[\\]]*|(?:(?:"+ac+")|[^:]|\\\\.)*|.*))\\)|)",Ja=/^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,Xc=/^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,Yc=/^[\x20\t\r\n\f]*([\x20\t\r\n\f>+~])[\x20\t\r\n\f]*/,ad=RegExp(mb),Wc=/^(?:#([\w\-]+)|(\w+)|\.([\w\-]+))$/,hb=/[\x20\t\r\n\f]*[+~]/,bd=/h\d/i,cd=/input|select|textarea|button/i,ja=/\\(?!\\)/g,
La={
ID:/^#((?:\\.|[-\w]|[^\x00-\xa0])+)/,CLASS:/^\.((?:\\.|[-\w]|[^\x00-\xa0])+)/,NAME:/^\[name=['"]?((?:\\.|[-\w]|[^\x00-\xa0])+)['"]?\]/,TAG:RegExp("^("+"(?:\\\\.|[-\\w]|[^\\x00-\\xa0])+".replace("w","w*")+")"),ATTR:RegExp("^"+ac),PSEUDO:RegExp("^"+mb),POS:/:(even|odd|eq|gt|lt|nth|first|last)(?:\([\x20\t\r\n\f]*((?:-\d)?\d*)[\x20\t\r\n\f]*\)|)(?=[^-]|$)/i,CHILD:RegExp("^:(only|nth|first|last)-child(?:\\([\\x20\\t\\r\\n\\f]*(even|odd|(([+-]|)(\\d*)n|)[\\x20\\t\\r\\n\\f]*(?:([+-]|)[\\x20\\t\\r\\n\\f]*(\\d+)|))[\\x20\\t\\r\\n\\f]*\\)|)",
"i"),needsContext:RegExp("^[\\x20\\t\\r\\n\\f]*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\\([\\x20\\t\\r\\n\\f]*((?:-\\d)?\\d*)[\\x20\\t\\r\\n\\f]*\\)|)(?=[^-]|$)","i")
},ba=function(b){
var c=V.createElement("div");
try{
return b(c)
}catch(d){
return!1
}finally{

}
},dd=ba(function(b){
return b.appendChild(V.createComment("")),!b.getElementsByTagName("*").length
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
b.id=J+0;
b.innerHTML="<a name='"+J+"'></a><div name='"+J+"'></div>";
U.insertBefore(b,U.firstChild);
var c=V.getElementsByName&&
V.getElementsByName(J).length===2+V.getElementsByName(J+0).length;
return jb=!V.getElementById(J),U.removeChild(b),c
});
try{
oa.call(U.childNodes,0)[0].nodeType
}catch(Qd){
oa=function(b){
for(var c,d=[];
c=this[b];
b++)d.push(c);
return d
}
}H.matches=function(b,c){
return H(b,null,null,c)
};
H.matchesSelector=function(b,c){
return 0<H(c,null,null,[b]).length
};
Pa=H.getText=function(b){
var c,d="",g=0;
if(c=b.nodeType)if(1===c||9===c||11===c){
if("string"==typeof b.textContent)return b.textContent;
for(b=b.firstChild;
b;
b=
b.nextSibling)d+=Pa(b)
}else{
if(3===c||4===c)return b.nodeValue
}else for(;
c=b[g];
g++)d+=Pa(c);
return d
};
Ia=H.isXML=function(b){
return(b=b&&(b.ownerDocument||b).documentElement)?"HTML"!==b.nodeName:!1
};
Rb=H.contains=U.contains?function(b,c){
var d=9===b.nodeType?b.documentElement:b,g=c&&c.parentNode;
return b===g||!(!g||!(1===g.nodeType&&d.contains&&d.contains(g)))
}:U.compareDocumentPosition?function(b,c){
return c&&!!(b.compareDocumentPosition(c)&16)
}:function(b,c){
for(;
c=c.parentNode;
)if(c===b)return!0;

return!1
};
H.attr=function(b,c){
var d,g=Ia(b);
return g||(c=c.toLowerCase()),(d=K.attrHandle[c])?d(b):g||fd?b.getAttribute(c):(d=b.getAttributeNode(c),d?"boolean"==typeof b[c]?b[c]?c:null:d.specified?d.value:null:null)
};
K=H.selectors={
cacheLength:50,createPseudo:W,match:La,attrHandle:ed?{

}:{
href:function(b){
return b.getAttribute("href",2)
},type:function(b){
return b.getAttribute("type")
}
},find:{
ID:jb?function(b,c,d){
if("undefined"!==typeof c.getElementById&&!d)return(b=c.getElementById(b))&&b.parentNode?
[b]:[]
}:function(b,c,d){
if("undefined"!==typeof c.getElementById&&!d)return(c=c.getElementById(b))?c.id===b||"undefined"!==typeof c.getAttributeNode&&c.getAttributeNode("id").value===b?[c]:void 0:[]
},TAG:dd?function(b,c){
if("undefined"!==typeof c.getElementsByTagName)return c.getElementsByTagName(b)
}:function(b,c){
var d=c.getElementsByTagName(b);
if("*"===b){
for(var g,f=[],l=0;
g=d[l];
l++)1===g.nodeType&&f.push(g);
return f
}return d
},NAME:gd&&function(b,c){
if("undefined"!==typeof c.getElementsByName)return c.getElementsByName(name)
},
CLASS:Sb&&function(b,c,d){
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
return b[1]=b[1].toLowerCase(),"nth"===b[1]?(b[2]||H.error(b[0]),b[3]=+(b[3]?b[4]+(b[5]||1):
2*("even"===b[2]||"odd"===b[2])),b[4]=+(b[6]+b[7]||"odd"===b[2])):b[2]&&H.error(b[0]),b
},PSEUDO:function(b){
var c,d;
if(La.CHILD.test(b[0]))return null;
if(b[3])b[2]=b[3];
else if(c=b[4])ad.test(c)&&(d=Ma(c,!0))&&(d=c.indexOf(")",c.length-d)-c.length)&&(c=c.slice(0,d),b[0]=b[0].slice(0,d)),b[2]=c;
return b.slice(0,3)
}
},filter:{
ID:jb?function(b){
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
var c=Zb[J][b];
return c||(c=Zb(b,RegExp("(^|[\\x20\\t\\r\\n\\f])"+b+"([\\x20\\t\\r\\n\\f]|$)"))),function(b){
return c.test(b.className||"undefined"!==typeof b.getAttribute&&b.getAttribute("class")||"")
}
},ATTR:function(b,c,d){
return function(g){
g=H.attr(g,b);
return null==g?"!="===c:c?(g+="","="===
c?g===d:"!="===c?g!==d:"^="===c?d&&0===g.indexOf(d):"*="===c?d&&-1<g.indexOf(d):"$="===c?d&&g.substr(g.length-d.length)===d:"~="===c?-1<(" "+g+" ").indexOf(d):"|="===c?g===d||g.substr(0,d.length+1)===d+"-":!1):!0
}
},CHILD:function(b,c,d,g){
return"nth"===b?function(b){
var c,f;
c=b.parentNode;
if(1===d&&0===g)return!0;
if(c){
f=0;
for(c=c.firstChild;
c&&!(1===c.nodeType&&(f++,b===c));
c=c.nextSibling);

}return f-=g,f===d||0===f%d&&0<=f/d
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
var d,g=K.pseudos[b]||K.setFilters[b.toLowerCase()]||H.error("unsupported pseudo: "+b);
return g[J]?g(c):1<g.length?(d=[b,b,"",c],K.setFilters.hasOwnProperty(b.toLowerCase())?W(function(b,d){
for(var f,t=g(b,c),l=t.length;
l--;
)f=Wb.call(b,t[l]),b[f]=!(d[f]=t[l])
}):function(b){
return g(b,0,d)
}):g
}
},pseudos:{
not:W(function(b){
var c=[],d=[],g=ib(b.replace(Ja,"$1"));

return g[J]?W(function(b,c,d,f){
f=g(b,null,f,[]);
for(var n=b.length;
n--;
)if(d=f[n])b[n]=!(c[n]=d)
}):function(b,f,t){
return c[0]=b,g(c,null,t,d),!d.pop()
}
}),has:W(function(b){
return function(c){
return 0<H(b,c).length
}
}),contains:W(function(b){
return function(c){
return-1<(c.textContent||c.innerText||Pa(c)).indexOf(b)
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
},radio:ta("radio"),checkbox:ta("checkbox"),
file:ta("file"),password:ta("password"),image:ta("image"),submit:Tb("submit"),reset:Tb("reset"),button:function(b){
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
kb=U.compareDocumentPosition?function(b,c){
return b===c?(va=!0,0):(!b.compareDocumentPosition||!c.compareDocumentPosition?b.compareDocumentPosition:b.compareDocumentPosition(c)&4)?-1:1
}:function(b,c){
if(b===c)return va=
!0,0;
if(b.sourceIndex&&c.sourceIndex)return b.sourceIndex-c.sourceIndex;
var d,g,f=[],l=[];
d=b.parentNode;
g=c.parentNode;
var e=d;
if(d===g)return Ka(b,c);
if(!d)return-1;
if(!g)return 1;
for(;
e;
)f.unshift(e),e=e.parentNode;
for(e=g;
e;
)l.unshift(e),e=e.parentNode;
d=f.length;
g=l.length;
for(e=0;
e<d&&e<g;
e++)if(f[e]!==l[e])return Ka(f[e],l[e]);
return e===d?Ka(b,l[e],-1):Ka(f[e],c,1)
};
[0,0].sort(kb);
Yb=!va;
H.uniqueSort=function(b){
var c,d=1;
va=Yb;
b.sort(kb);
if(va)for(;
c=b[d];
d++)c===b[d-1]&&b.splice(d--,1);

return b
};
H.error=function(b){
throw Error("Syntax error, unrecognized expression: "+b);

};
ib=H.compile=function(b,c){
var d,g=[],f=[],l=$b[J][b];
if(!l){
c||(c=Ma(b));
for(d=c.length;
d--;
)l=gb(c[d]),l[J]?g.push(l):f.push(l);
var e=0<g.length,j=0<f.length,p=function(b,c,d,n,t){
var l,y,m=[],s=0,q="0",v=b&&[],u=null!=t,L=Oa,r=b||j&&K.find.TAG("*",t&&c.parentNode||c),A=ua+=null==L?1:Math.E;
for(u&&(Oa=c!==V&&c,cb=p.el);
null!=(t=r[q]);
q++){
if(j&&t){
for(l=0;
y=f[l];
l++)if(y(t,c,d)){
n.push(t);
break
}u&&(ua=A,cb=
++p.el)
}e&&((t=!y&&t)&&s--,b&&v.push(t))
}s+=q;
if(e&&q!==s){
for(l=0;
y=g[l];
l++)y(v,m,c,d);
if(b){
if(0<s)for(;
q--;
)!v[q]&&!m[q]&&(m[q]=$c.call(n));
m=Na(m)
}na.apply(n,m);
u&&!b&&0<m.length&&1<s+g.length&&H.uniqueSort(n)
}return u&&(ua=A,Oa=L),v
};
d=(p.el=0,e?W(p):p);
l=$b(b,d)
}return l
};
if(V.querySelectorAll){
var bc,hd=bb,id=/'|\\/g,jd=/\=[\x20\t\r\n\f]*([^'"\]]*)[\x20\t\r\n\f]*\]/g,X=[":focus"],Qa=[":active",":focus"],Ra=U.matchesSelector||U.mozMatchesSelector||U.webkitMatchesSelector||U.oMatchesSelector||
U.msMatchesSelector;
ba(function(b){
b.innerHTML="<select><option selected=''></option></select>";
b.querySelectorAll("[selected]").length||X.push("\\[[\\x20\\t\\r\\n\\f]*(?:checked|disabled|ismap|multiple|readonly|selected|value)");
b.querySelectorAll(":checked").length||X.push(":checked")
});
ba(function(b){
b.innerHTML="<p test=''></p>";
b.querySelectorAll("[test^='']").length&&X.push("[*^$]=[\\x20\\t\\r\\n\\f]*(?:\"\"|'')");
b.innerHTML="<input type='hidden'/>";
b.querySelectorAll(":enabled").length||X.push(":enabled",
":disabled")
});
X=RegExp(X.join("|"));
bb=function(b,c,d,g,f){
if(!g&&!f&&(!X||!X.test(b))){
var l,e,j=!0,p=J;
e=c;
l=9===c.nodeType&&b;
if(1===c.nodeType&&"object"!==c.nodeName.toLowerCase()){
l=Ma(b);
(j=c.getAttribute("id"))?p=j.replace(id,"\\$&"):c.setAttribute("id",p);
p="[id='"+p+"'] ";
for(e=l.length;
e--;
)l[e]=p+l[e].join("");
e=hb.test(b)&&c.parentNode||c;
l=l.join(",")
}if(l)try{
return na.apply(d,oa.call(e.querySelectorAll(l),0)),d
}catch(m){

}finally{
j||c.removeAttribute("id")
}
}return hd(b,c,d,g,f)
};
Ra&&
(ba(function(b){
bc=Ra.call(b,"div");
try{
Ra.call(b,"[test!='']:sizzle"),Qa.push("!=",mb)
}catch(c){

}
}),Qa=RegExp(Qa.join("|")),H.matchesSelector=function(b,c){
c=c.replace(jd,"='$1']");
if(!Ia(b)&&!Qa.test(c)&&(!X||!X.test(c)))try{
var d=Ra.call(b,c);
if(d||bc||b.document&&11!==b.document.nodeType)return d
}catch(g){

}return 0<H(c,null,null,[b]).length
})
}K.pseudos.nth=K.pseudos.eq;
K.filters=Xb.prototype=K.pseudos;
K.setFilters=new Xb;
H.attr=f.attr;
f.find=H;
f.expr=H.selectors;
f.expr[":"]=f.expr.pseudos;
f.unique=
H.uniqueSort;
f.text=H.getText;
f.isXMLDoc=H.isXML;
f.contains=H.contains;
var kd=/Until$/,ld=/^(?:parents|prev(?:Until|All))/,uc=/^.[^:#\[\.,]*$/,cc=f.expr.match.needsContext,md={
children:!0,contents:!0,next:!0,prev:!0
};
f.fn.extend({
find:function(b){
var c,d,g,l,e,j,p=this;
if("string"!=typeof b)return f(b).filter(function(){
c=0;
for(d=p.length;
c<d;
c++)if(f.contains(p[c],this))return!0
});
j=this.pushStack("","find",b);
c=0;
for(d=this.length;
c<d;
c++)if(g=j.length,f.find(b,this[c],j),0<c)for(l=g;
l<j.length;
l++)for(e=
0;
e<g;
e++)if(j[e]===j[l]){
j.splice(l--,1);
break
}return j
},has:function(b){
var c,d=f(b,this),g=d.length;
return this.filter(function(){
for(c=0;
c<g;
c++)if(f.contains(this,d[c]))return!0
})
},not:function(b){
return this.pushStack(g(this,b,!1),"not",b)
},filter:function(b){
return this.pushStack(g(this,b,!0),"filter",b)
},is:function(b){
return!!b&&("string"==typeof b?cc.test(b)?0<=f(b,this.context).index(this[0]):0<f.filter(b,this).length:0<this.filter(b).length)
},closest:function(b,c){
for(var d,g=0,l=this.length,
e=[],j=cc.test(b)||"string"!=typeof b?f(b,c||this.context):0;
g<l;
g++)for(d=this[g];
d&&d.ownerDocument&&d!==c&&11!==d.nodeType;
){
if(j?-1<j.index(d):f.find.matchesSelector(d,b)){
e.push(d);
break
}d=d.parentNode
}return e=1<e.length?f.unique(e):e,this.pushStack(e,"closest",b)
},index:function(b){
return b?"string"==typeof b?f.inArray(this[0],f(b)):f.inArray(b.jquery?b[0]:b,this):this[0]&&this[0].parentNode?this.prevAll().length:-1
},add:function(b,c){
var d="string"==typeof b?f(b,c):f.makeArray(b&&b.nodeType?
[b]:b),g=f.merge(this.get(),d);
return this.pushStack(r(d[0])||r(g[0])?g:f.unique(g))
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
return q(b,"nextSibling")
},prev:function(b){
return q(b,"previousSibling")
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
f.fn[b]=function(d,g){
var l=f.map(this,c,d);
return kd.test(b)||
(g=d),g&&"string"==typeof g&&(l=f.filter(g,l)),l=1<this.length&&!md[b]?f.unique(l):l,1<this.length&&ld.test(b)&&(l=l.reverse()),this.pushStack(l,b,Y.call(arguments).join(","))
}
});
f.extend({
filter:function(b,c,d){
return d&&(b=":not("+b+")"),1===c.length?f.find.matchesSelector(c[0],b)?[c[0]]:[]:f.find.matches(b,c)
},dir:function(b,d,g){
var l=[];
for(b=b[d];
b&&9!==b.nodeType&&(g===c||1!==b.nodeType||!f(b).is(g));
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
var tb="abbr|article|aside|audio|bdi|canvas|data|datalist|details|figcaption|figure|footer|header|hgroup|mark|meter|nav|output|progress|section|summary|time|video",nd=/ jQuery\d+="(?:null|\d+)"/g,nb=/^\s+/,dc=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([\w:]+)[^>]*)\/>/gi,ec=/<([\w:]+)/,od=/<tbody/i,pd=/<|&#?\w+;
/,qd=/<(?:script|style|link)/i,rd=/<(?:script|object|embed|option|style)/i,ob=RegExp("<(?:"+tb+")[\\s/>]","i"),ub=/^(?:checkbox|radio)$/,
fc=/checked\s*(?:[^=]|=\s*.checked.)/i,sd=/\/(java|ecma)script/i,td=/^\s*<!(?:\[CDATA\[|\-\-)|[\]\-]{
2
}>\s*$/g,T={
option:[1,"<select multiple='multiple'>","</select>"],legend:[1,"<fieldset>","</fieldset>"],thead:[1,"<table>","</table>"],tr:[2,"<table><tbody>","</tbody></table>"],td:[3,"<table><tbody><tr>","</tr></tbody></table>"],col:[2,"<table><tbody></tbody><colgroup>","</colgroup></table>"],area:[1,"<map>","</map>"],_default:[0,"",""]
},gc=l(z),pb=gc.appendChild(z.createElement("div"));
T.optgroup=
T.option;
T.tbody=T.tfoot=T.colgroup=T.caption=T.thead;
T.th=T.td;
f.support.htmlSerialize||(T._default=[1,"X<div>","</div>"]);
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
if(!r(this[0]))return this.domManip(arguments,!1,function(b){
this.parentNode.insertBefore(b,this)
});
if(arguments.length){
var b=f.clean(arguments);
return this.pushStack(f.merge(b,
this),"before",this.selector)
}
},after:function(){
if(!r(this[0]))return this.domManip(arguments,!1,function(b){
this.parentNode.insertBefore(b,this.nextSibling)
});
if(arguments.length){
var b=f.clean(arguments);
return this.pushStack(f.merge(this,b),"after",this.selector)
}
},remove:function(b,c){
for(var d,g=0;
null!=(d=this[g]);
g++)if(!b||f.filter(b,[d]).length)!c&&1===d.nodeType&&(f.cleanData(d.getElementsByTagName("*")),f.cleanData([d])),d.parentNode&&d.parentNode.removeChild(d);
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

},g=0,l=this.length;
if(b===c)return 1===d.nodeType?d.innerHTML.replace(nd,""):c;
if("string"==typeof b&&!qd.test(b)&&(f.support.htmlSerialize||!ob.test(b))&&(f.support.leadingWhitespace||!nb.test(b))&&
!T[(ec.exec(b)||["",""])[1].toLowerCase()]){
b=b.replace(dc,"<$1></$2>");
try{
for(;
g<l;
g++)d=this[g]||{

},1===d.nodeType&&(f.cleanData(d.getElementsByTagName("*")),d.innerHTML=b);
d=0
}catch(e){

}
}d&&this.empty().append(b)
},null,b,arguments.length)
},replaceWith:function(b){
return r(this[0])?this.length?this.pushStack(f(f.isFunction(b)?b():b),"replaceWith",b):this:f.isFunction(b)?this.each(function(c){
var d=f(this),g=d.html();
d.replaceWith(b.call(this,c,g))
}):("string"!=typeof b&&(b=f(b).detach()),this.each(function(){
var c=
this.nextSibling,d=this.parentNode;
f(this).remove();
c?f(c).before(b):f(d).append(b)
}))
},detach:function(b){
return this.remove(b,!0)
},domManip:function(b,d,g){
b=[].concat.apply([],b);
var l,e,j,p=0,m=b[0],s=[],q=this.length;
if(!f.support.checkClone&&1<q&&"string"==typeof m&&fc.test(m))return this.each(function(){
f(this).domManip(b,d,g)
});
if(f.isFunction(m))return this.each(function(l){
var e=f(this);
b[0]=m.call(this,l,d?e.html():c);
e.domManip(b,d,g)
});
if(this[0]){
l=f.buildFragment(b,this,s);
j=l.fragment;

e=j.firstChild;
1===j.childNodes.length&&(j=e);
if(e){
d=d&&f.nodeName(e,"tr");
for(l=l.cacheable||q-1;
p<q;
p++)g.call(d&&f.nodeName(this[p],"table")?this[p].getElementsByTagName("tbody")[0]||this[p].appendChild(this[p].ownerDocument.createElement("tbody")):this[p],p===l?j:f.clone(j,!0,!0))
}j=e=null;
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
f.buildFragment=function(b,d,g){
var l,e,j,p=b[0];
return d=d||z,d=!d.nodeType&&d[0]||d,d=d.ownerDocument||d,1===b.length&&"string"==typeof p&&512>p.length&&d===z&&"<"===p.charAt(0)&&!rd.test(p)&&(f.support.checkClone||!fc.test(p))&&(f.support.html5Clone||!ob.test(p))&&(e=!0,l=f.fragments[p],j=l!==c),l||(l=d.createDocumentFragment(),f.clean(b,d,l,g),e&&(f.fragments[p]=j&&l)),{
fragment:l,cacheable:e
}
};
f.fragments={

};
f.each({
appendTo:"append",
prependTo:"prepend",insertBefore:"before",insertAfter:"after",replaceAll:"replaceWith"
},function(b,c){
f.fn[b]=function(d){
var g,l=0,e=[];
d=f(d);
var j=d.length;
g=1===this.length&&this[0].parentNode;
if((null==g||g&&11===g.nodeType&&1===g.childNodes.length)&&1===j)return d[c](this[0]),this;
for(;
l<j;
l++)g=(0<l?this.clone(!0):this).get(),f(d[l])[c](g),e=e.concat(g);
return this.pushStack(e,b,d.selector)
}
});
f.extend({
clone:function(b,c,d){
var g,l,e,j;
f.support.html5Clone||f.isXMLDoc(b)||!ob.test("<"+b.nodeName+
">")?j=b.cloneNode(!0):(pb.innerHTML=b.outerHTML,pb.removeChild(j=pb.firstChild));
if((!f.support.noCloneEvent||!f.support.noCloneChecked)&&(1===b.nodeType||11===b.nodeType)&&!f.isXMLDoc(b)){
s(b,j);
g=v(b);
l=v(j);
for(e=0;
g[e];
++e)l[e]&&s(g[e],l[e])
}if(c&&(p(b,j),d)){
g=v(b);
l=v(j);
for(e=0;
g[e];
++e)p(g[e],l[e])
}return j
},clean:function(b,c,d,g){
var e,j,p,m,s,q,v,r=c===z&&gc,A=[];
if(!c||"undefined"==typeof c.createDocumentFragment)c=z;
for(e=0;
null!=(p=b[e]);
e++)if("number"==typeof p&&(p+=""),p){
if("string"==
typeof p)if(pd.test(p)){
r=r||l(c);
q=c.createElement("div");
r.appendChild(q);
p=p.replace(dc,"<$1></$2>");
j=(ec.exec(p)||["",""])[1].toLowerCase();
m=T[j]||T._default;
s=m[0];
for(q.innerHTML=m[1]+p+m[2];
s--;
)q=q.lastChild;
if(!f.support.tbody){
s=od.test(p);
m="table"===j&&!s?q.firstChild&&q.firstChild.childNodes:"<table>"===m[1]&&!s?q.childNodes:[];
for(j=m.length-1;
0<=j;
--j)f.nodeName(m[j],"tbody")&&!m[j].childNodes.length&&m[j].parentNode.removeChild(m[j])
}!f.support.leadingWhitespace&&nb.test(p)&&q.insertBefore(c.createTextNode(nb.exec(p)[0]),
q.firstChild);
p=q.childNodes;
q.parentNode.removeChild(q)
}else p=c.createTextNode(p);
p.nodeType?A.push(p):f.merge(A,p)
}q&&(p=q=r=null);
if(!f.support.appendChecked)for(e=0;
null!=(p=A[e]);
e++)f.nodeName(p,"input")?u(p):"undefined"!=typeof p.getElementsByTagName&&f.grep(p.getElementsByTagName("input"),u);
if(d){
b=function(b){
if(!b.type||sd.test(b.type))return g?g.push(b.parentNode?b.parentNode.removeChild(b):b):d.appendChild(b)
};
for(e=0;
null!=(p=A[e]);
e++)if(!f.nodeName(p,"script")||!b(p))d.appendChild(p),
"undefined"!=typeof p.getElementsByTagName&&(v=f.grep(f.merge([],p.getElementsByTagName("script")),b),A.splice.apply(A,[e+1,0].concat(v)),e+=v.length)
}return A
},cleanData:function(b,c){
for(var d,g,l,e,j=0,p=f.expando,m=f.cache,s=f.support.deleteExpando,q=f.event.special;
null!=(l=b[j]);
j++)if(c||f.acceptData(l))if(d=(g=l[p])&&m[g]){
if(d.events)for(e in d.events)q[e]?f.event.remove(l,e):f.removeEvent(l,e,d.handle);
m[g]&&(delete m[g],s?delete l[p]:l.removeAttribute?l.removeAttribute(p):l[p]=null,f.deletedIds.push(g))
}
}
});

var Sa,ca;
f.uaMatch=function(b){
b=b.toLowerCase();
b=/(chrome)[ \/]([\w.]+)/.exec(b)||/(webkit)[ \/]([\w.]+)/.exec(b)||/(opera)(?:.*version|)[ \/]([\w.]+)/.exec(b)||/(msie) ([\w.]+)/.exec(b)||0>b.indexOf("compatible")&&/(mozilla)(?:.*? rv:([\w.]+)|)/.exec(b)||[];
return{
browser:b[1]||"",version:b[2]||"0"
}
};
Sa=f.uaMatch(zc.userAgent);
ca={

};
Sa.browser&&(ca[Sa.browser]=!0,ca.version=Sa.version);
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
b.fn.init=function(d,g){
return g&&g instanceof f&&!(g instanceof b)&&(g=b(g)),f.fn.init.call(this,d,g,c)
};
b.fn.init.prototype=b.fn;
var c=b(z);
return b
};
var O,la,ma,qb=/alpha\([^)]*\)/i,ud=/opacity=([^)]*)/,vd=/^(top|right|bottom|left)$/,wd=/^(none|table(?!-c[ea]).+)/,hc=/^margin/,vc=RegExp("^("+Ca+")(.*)$","i"),wa=RegExp("^("+Ca+")(?!px)[a-z%]+$","i"),xd=RegExp("^([-+])=("+Ca+")","i"),Va={

},yd={
position:"absolute",
visibility:"hidden",display:"block"
},ic={
letterSpacing:0,fontWeight:400
},ea=["Top","Right","Bottom","Left"],vb=["Webkit","O","Moz","ms"],zd=f.fn.toggle;
f.fn.extend({
css:function(b,d){
return f.access(this,function(b,d,g){
return g!==c?f.style(b,d,g):f.css(b,d)
},b,d,1<arguments.length)
},show:function(){
return F(this,!0)
},hide:function(){
return F(this)
},toggle:function(b,c){
var d="boolean"==typeof b;
return f.isFunction(b)&&f.isFunction(c)?zd.apply(this,arguments):this.each(function(){
(d?b:C(this))?f(this).show():
f(this).hide()
})
}
});
f.extend({
cssHooks:{
opacity:{
get:function(b,c){
if(c){
var d=O(b,"opacity");
return""===d?"1":d
}
}
}
},cssNumber:{
fillOpacity:!0,fontWeight:!0,lineHeight:!0,opacity:!0,orphans:!0,widows:!0,zIndex:!0,zoom:!0
},cssProps:{
"float":f.support.cssFloat?"cssFloat":"styleFloat"
},style:function(b,d,g,l){
if(b&&!(3===b.nodeType||8===b.nodeType||!b.style)){
var e,j,p,m=f.camelCase(d),s=b.style;
d=f.cssProps[m]||(f.cssProps[m]=A(s,m));
p=f.cssHooks[d]||f.cssHooks[m];
if(g===c)return p&&"get"in p&&(e=p.get(b,
!1,l))!==c?e:s[d];
j=typeof g;
"string"===j&&(e=xd.exec(g))&&(g=(e[1]+1)*e[2]+parseFloat(f.css(b,d)),j="number");
if(!(null==g||"number"===j&&isNaN(g)))if("number"===j&&!f.cssNumber[m]&&(g+="px"),!p||!("set"in p)||(g=p.set(b,g,l))!==c)try{
s[d]=g
}catch(q){

}
}
},css:function(b,d,g,l){
var e,j,p,m=f.camelCase(d);
return d=f.cssProps[m]||(f.cssProps[m]=A(b.style,m)),p=f.cssHooks[d]||f.cssHooks[m],p&&"get"in p&&(e=p.get(b,!0,l)),e===c&&(e=O(b,d)),"normal"===e&&d in ic&&(e=ic[d]),g||l!==c?(j=parseFloat(e),g||
f.isNumeric(j)?j||0:e):e
},swap:function(b,c,d){
var g,f={

};
for(g in c)f[g]=b.style[g],b.style[g]=c[g];
d=d.call(b);
for(g in c)b.style[g]=f[g];
return d
}
});
b.getComputedStyle?O=function(c,d){
var g,l,e,j,p=b.getComputedStyle(c,null),m=c.style;
return p&&(g=p[d],""===g&&!f.contains(c.ownerDocument,c)&&(g=f.style(c,d)),wa.test(g)&&hc.test(d)&&(l=m.width,e=m.minWidth,j=m.maxWidth,m.minWidth=m.maxWidth=m.width=g,g=p.width,m.width=l,m.minWidth=e,m.maxWidth=j)),g
}:z.documentElement.currentStyle&&(O=function(b,
c){
var d,g,f=b.currentStyle&&b.currentStyle[c],l=b.style;
return null==f&&l&&l[c]&&(f=l[c]),wa.test(f)&&!vd.test(c)&&(d=l.left,g=b.runtimeStyle&&b.runtimeStyle.left,g&&(b.runtimeStyle.left=b.currentStyle.left),l.left="fontSize"===c?"1em":f,f=l.pixelLeft+"px",l.left=d,g&&(b.runtimeStyle.left=g)),""===f?"auto":f
});
f.each(["height","width"],function(b,c){
f.cssHooks[c]={
get:function(b,d,g){
if(d)return 0===b.offsetWidth&&wd.test(O(b,"display"))?f.swap(b,yd,function(){
return Z(b,c,g)
}):Z(b,c,g)
},set:function(b,
d,g){
return B(b,d,g?D(b,c,g,f.support.boxSizing&&"border-box"===f.css(b,"boxSizing")):0)
}
}
});
f.support.opacity||(f.cssHooks.opacity={
get:function(b,c){
return ud.test((c&&b.currentStyle?b.currentStyle.filter:b.style.filter)||"")?0.01*parseFloat(RegExp.$1)+"":c?"1":""
},set:function(b,c){
var d=b.style,g=b.currentStyle,l=f.isNumeric(c)?"alpha(opacity="+100*c+")":"",e=g&&g.filter||d.filter||"";
d.zoom=1;
if(!(1<=c&&""===f.trim(e.replace(qb,""))&&d.removeAttribute&&(d.removeAttribute("filter"),g&&!g.filter)))d.filter=
qb.test(e)?e.replace(qb,l):e+" "+l
}
});
f(function(){
f.support.reliableMarginRight||(f.cssHooks.marginRight={
get:function(b,c){
return f.swap(b,{
display:"inline-block"
},function(){
if(c)return O(b,"marginRight")
})
}
});
!f.support.pixelPosition&&f.fn.position&&f.each(["top","left"],function(b,c){
f.cssHooks[c]={
get:function(b,d){
if(d){
var g=O(b,c);
return wa.test(g)?f(b).position()[c]+"px":g
}
}
}
})
});
f.expr&&f.expr.filters&&(f.expr.filters.hidden=function(b){
return 0===b.offsetWidth&&0===b.offsetHeight||!f.support.reliableHiddenOffsets&&
"none"===(b.style&&b.style.display||O(b,"display"))
},f.expr.filters.visible=function(b){
return!f.expr.filters.hidden(b)
});
f.each({
margin:"",padding:"",border:"Width"
},function(b,c){
f.cssHooks[b+c]={
expand:function(d){
var g="string"==typeof d?d.split(" "):[d],f={

};
for(d=0;
4>d;
d++)f[b+ea[d]+c]=g[d]||g[d-2]||g[0];
return f
}
};
hc.test(b)||(f.cssHooks[b+c].set=B)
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
var g,l=[],e=function(b,c){
c=f.isFunction(c)?c():null==c?"":c;
l[l.length]=encodeURIComponent(b)+"="+encodeURIComponent(c)
};
d===c&&(d=f.ajaxSettings&&f.ajaxSettings.traditional);
if(f.isArray(b)||b.jquery&&!f.isPlainObject(b))f.each(b,function(){
e(this.name,this.value)
});
else for(g in b)G(g,b[g],d,e);
return l.join("&").replace(Ad,"+")
};
var pa,ka,Dd=/#.*$/,Ed=/^(.*?):[ \t]*([^\r\n]*)\r?$/mg,Fd=/^(?:GET|HEAD)$/,Gd=/^\/\//,kc=/\?/,Hd=/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi,
Id=/([?&])_=[^&]*/,lc=/^([\w\+\.\-]+:)(?:\/\/([^\/?#:]*)(?::(\d+)|)|)/,mc=f.fn.load,Wa={

},nc={

},oc=["*/"]+["*"];
try{
ka=yc.href
}catch(Rd){
ka=z.createElement("a"),ka.href="",ka=ka.href
}pa=lc.exec(ka.toLowerCase())||[];
f.fn.load=function(b,d,g){
if("string"!=typeof b&&mc)return mc.apply(this,arguments);
if(!this.length)return this;
var l,e,j,p=this,m=b.indexOf(" ");
return 0<=m&&(l=b.slice(m,b.length),b=b.slice(0,m)),f.isFunction(d)?(g=d,d=c):d&&"object"==typeof d&&(e="POST"),f.ajax({
url:b,type:e,dataType:"html",
data:d,complete:function(b,c){
g&&p.each(g,j||[b.responseText,c,b])
}
}).done(function(b){
j=arguments;
p.html(l?f("<div>").append(b.replace(Hd,"")).find(l):b)
}),this
};
f.each("ajaxStart ajaxStop ajaxComplete ajaxError ajaxSuccess ajaxSend".split(" "),function(b,c){
f.fn[c]=function(b){
return this.on(c,b)
}
});
f.each(["get","post"],function(b,d){
f[d]=function(b,g,l,e){
return f.isFunction(g)&&(e=e||l,l=g,g=c),f.ajax({
type:d,url:b,data:g,success:l,dataType:e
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
return c?xb(b,f.ajaxSettings):(c=b,b=f.ajaxSettings),xb(b,c),b
},ajaxSettings:{
url:ka,isLocal:/^(?:about|app|app\-storage|.+\-extension|file|res|widget):$/.test(pa[1]),global:!0,type:"GET",contentType:"application/x-www-form-urlencoded;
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
},ajaxPrefilter:wb(Wa),ajaxTransport:wb(nc),ajax:function(b,d){
function g(b,d,j,n){
var t,s,v,y,L,Q=d;
if(2!==F){
F=2;
m&&clearTimeout(m);
p=c;
e=n||"";
E.readyState=0<b?4:0;
if(j){
y=u;
n=E;
var S,B,D,I,K=y.contents,J=y.dataTypes,M=y.responseFields;
for(B in M)B in j&&(n[M[B]]=j[B]);
for(;
"*"===J[0];
)J.shift(),
S===c&&(S=y.mimeType||n.getResponseHeader("content-type"));
if(S)for(B in K)if(K[B]&&K[B].test(S)){
J.unshift(B);
break
}if(J[0]in j)D=J[0];
else{
for(B in j){
if(!J[0]||y.converters[B+" "+J[0]]){
D=B;
break
}I||(I=B)
}D=D||I
}y=j=D?(D!==J[0]&&J.unshift(D),j[D]):void 0
}if(200<=b&&300>b||304===b)if(u.ifModified&&(L=E.getResponseHeader("Last-Modified"),L&&(f.lastModified[l]=L),L=E.getResponseHeader("Etag"),L&&(f.etag[l]=L)),304===b)Q="notmodified",t=!0;
else{
var G;
a:{
t=u;
s=y;
var O,Q=t.dataTypes.slice();
j=Q[0];
S=
{

};
B=0;
t.dataFilter&&(s=t.dataFilter(s,t.dataType));
if(Q[1])for(G in t.converters)S[G.toLowerCase()]=t.converters[G];
for(;
v=Q[++B];
)if("*"!==v){
if("*"!==j&&j!==v){
G=S[j+" "+v]||S["* "+v];
if(!G)for(O in S)if(L=O.split(" "),L[1]===v&&(G=S[j+" "+L[0]]||S["* "+L[0]])){
!0===G?G=S[O]:!0!==S[O]&&(v=L[0],Q.splice(B--,0,v));
break
}if(!0!==G)if(G&&t["throws"])s=G(s);
else try{
s=G(s)
}catch(P){
G={
state:"parsererror",error:G?P:"No conversion from "+j+" to "+v
};
break a
}
}j=v
}G={
state:"success",data:s
}
}t=G;
Q=t.state;

s=t.data;
v=t.error;
t=!v
}else if(v=Q,!Q||b)Q="error",0>b&&(b=0);
E.status=b;
E.statusText=(d||Q)+"";
t?z.resolveWith(r,[s,Q,E]):z.rejectWith(r,[E,Q,v]);
E.statusCode(H);
H=c;
q&&A.trigger("ajax"+(t?"Success":"Error"),[E,u,t?s:v]);
C.fireWith(r,[E,Q]);
q&&(A.trigger("ajaxComplete",[E,u]),--f.active||f.event.trigger("ajaxStop"))
}
}"object"==typeof b&&(d=b,b=c);
d=d||{

};
var l,e,j,p,m,s,q,v,u=f.ajaxSetup({

},d),r=u.context||u,A=r!==u&&(r.nodeType||r instanceof f)?f(r):f.event,z=f.Deferred(),C=f.Callbacks("once memory"),
H=u.statusCode||{

},B={

},D={

},F=0,I="canceled",E={
readyState:0,setRequestHeader:function(b,c){
if(!F){
var d=b.toLowerCase();
b=D[d]=D[d]||b;
B[b]=c
}return this
},getAllResponseHeaders:function(){
return 2===F?e:null
},getResponseHeader:function(b){
var d;
if(2===F){
if(!j)for(j={

};
d=Ed.exec(e);
)j[d[1].toLowerCase()]=d[2];
d=j[b.toLowerCase()]
}return d===c?null:d
},overrideMimeType:function(b){
return F||(u.mimeType=b),this
},abort:function(b){
return b=b||I,p&&p.abort(b),g(0,b),this
}
};
z.promise(E);
E.success=E.done;

E.error=E.fail;
E.complete=C.add;
E.statusCode=function(b){
if(b){
var c;
if(2>F)for(c in b)H[c]=[H[c],b[c]];
else c=b[E.status],E.always(c)
}return this
};
u.url=((b||u.url)+"").replace(Dd,"").replace(Gd,pa[1]+"//");
u.dataTypes=f.trim(u.dataType||"*").toLowerCase().split(fa);
null==u.crossDomain&&(s=lc.exec(u.url.toLowerCase())||!1,u.crossDomain=s&&s.join(":")+(s[3]?"":"http:"===s[1]?80:443)!==pa.join(":")+(pa[3]?"":"http:"===pa[1]?80:443));
u.data&&u.processData&&"string"!=typeof u.data&&(u.data=f.param(u.data,
u.traditional));
xa(Wa,u,d,E);
if(2===F)return E;
q=u.global;
u.type=u.type.toUpperCase();
u.hasContent=!Fd.test(u.type);
q&&0===f.active++&&f.event.trigger("ajaxStart");
if(!u.hasContent&&(u.data&&(u.url+=(kc.test(u.url)?"&":"?")+u.data,delete u.data),l=u.url,!1===u.cache)){
s=f.now();
var K=u.url.replace(Id,"$1_="+s);
u.url=K+(K===u.url?(kc.test(u.url)?"&":"?")+"_="+s:"")
}(u.data&&u.hasContent&&!1!==u.contentType||d.contentType)&&E.setRequestHeader("Content-Type",u.contentType);
u.ifModified&&(l=l||u.url,
f.lastModified[l]&&E.setRequestHeader("If-Modified-Since",f.lastModified[l]),f.etag[l]&&E.setRequestHeader("If-None-Match",f.etag[l]));
E.setRequestHeader("Accept",u.dataTypes[0]&&u.accepts[u.dataTypes[0]]?u.accepts[u.dataTypes[0]]+("*"!==u.dataTypes[0]?", "+oc+";
 q=0.01":""):u.accepts["*"]);
for(v in u.headers)E.setRequestHeader(v,u.headers[v]);
if(!u.beforeSend||!1!==u.beforeSend.call(r,E,u)&&2!==F){
I="abort";
for(v in{
success:1,error:1,complete:1
})E[v](u[v]);
if(p=xa(nc,u,d,E)){
E.readyState=1;
q&&A.trigger("ajaxSend",
[E,u]);
u.async&&0<u.timeout&&(m=setTimeout(function(){
E.abort("timeout")
},u.timeout));
try{
F=1,p.send(B,g)
}catch(J){
if(2>F)g(-1,J);
else throw J;

}
}else g(-1,"No Transport");
return E
}return E.abort()
},active:0,lastModified:{

},etag:{

}
});
var pc=[],Jd=/\?/,Ta=/(=)\?(?=&|$)|\?\?/,Kd=f.now();
f.ajaxSetup({
jsonp:"callback",jsonpCallback:function(){
var b=pc.pop()||f.expando+"_"+Kd++;
return this[b]=!0,b
}
});
f.ajaxPrefilter("json jsonp",function(d,g,l){
var e,j,p,m=d.data,s=d.url,q=!1!==d.jsonp,v=q&&Ta.test(s),
u=q&&!v&&"string"==typeof m&&!(d.contentType||"").indexOf("application/x-www-form-urlencoded")&&Ta.test(m);
if("jsonp"===d.dataTypes[0]||v||u)return e=d.jsonpCallback=f.isFunction(d.jsonpCallback)?d.jsonpCallback():d.jsonpCallback,j=b[e],v?d.url=s.replace(Ta,"$1"+e):u?d.data=m.replace(Ta,"$1"+e):q&&(d.url+=(Jd.test(s)?"&":"?")+d.jsonp+"="+e),d.converters["script json"]=function(){
return p||f.error(e+" was not called"),p[0]
},d.dataTypes[0]="json",b[e]=function(){
p=arguments
},l.always(function(){
b[e]=
j;
d[e]&&(d.jsonpCallback=g.jsonpCallback,pc.push(e));
p&&f.isFunction(j)&&j(p[0]);
p=j=c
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
var d,g=
z.head||z.getElementsByTagName("head")[0]||z.documentElement;
return{
send:function(f,l){
d=z.createElement("script");
d.async="async";
b.scriptCharset&&(d.charset=b.scriptCharset);
d.src=b.url;
d.onload=d.onreadystatechange=function(b,f){
if(f||!d.readyState||/loaded|complete/.test(d.readyState))d.onload=d.onreadystatechange=null,g&&d.parentNode&&g.removeChild(d),d=c,f||l(200,"success")
};
g.insertBefore(d,g.firstChild)
},abort:function(){
d&&d.onload(0,1)
}
}
}
});
var qa,rb=b.ActiveXObject?function(){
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
var sb=f.ajaxSettings.xhr();
f.extend(f.support,{
ajax:!!sb,cors:!!sb&&"withCredentials"in sb
});
f.support.ajax&&f.ajaxTransport(function(d){
if(!d.crossDomain||f.support.cors){
var g;
return{
send:function(l,e){
var j,p,m=d.xhr();
d.username?m.open(d.type,d.url,d.async,d.username,d.password):m.open(d.type,d.url,d.async);
if(d.xhrFields)for(p in d.xhrFields)m[p]=
d.xhrFields[p];
d.mimeType&&m.overrideMimeType&&m.overrideMimeType(d.mimeType);
!d.crossDomain&&!l["X-Requested-With"]&&(l["X-Requested-With"]="XMLHttpRequest");
try{
for(p in l)m.setRequestHeader(p,l[p])
}catch(s){

}m.send(d.hasContent&&d.data||null);
g=function(b,l){
var p,s,q,v,u;
try{
if(g&&(l||4===m.readyState))if(g=c,j&&(m.onreadystatechange=f.noop,rb&&delete qa[j]),l)4!==m.readyState&&m.abort();
else{
p=m.status;
q=m.getAllResponseHeaders();
v={

};
(u=m.responseXML)&&u.documentElement&&(v.xml=u);
try{
v.text=
m.responseText
}catch(r){

}try{
s=m.statusText
}catch(y){
s=""
}!p&&d.isLocal&&!d.crossDomain?p=v.text?200:404:1223===p&&(p=204)
}
}catch(A){
l||e(-1,A)
}v&&e(p,s,v,q)
};
d.async?4===m.readyState?setTimeout(g,0):(j=++Ld,rb&&(qa||(qa={

},f(b).unload(rb)),qa[j]=g),m.onreadystatechange=g):g()
},abort:function(){
g&&g(0,1)
}
}
}
});
var ya,Ua,Md=/^(?:toggle|show|hide)$/,Nd=RegExp("^(?:([-+])=|)("+Ca+")([a-z%]*)$","i"),Od=/queueHooks$/,za=[function(b,c,d){
var g,l,e,j,p,m,s=this,q=b.style,v={

},u=[],r=b.nodeType&&C(b);
d.queue||
(p=f._queueHooks(b,"fx"),null==p.unqueued&&(p.unqueued=0,m=p.empty.fire,p.empty.fire=function(){
p.unqueued||m()
}),p.unqueued++,s.always(function(){
s.always(function(){
p.unqueued--;
f.queue(b,"fx").length||p.empty.fire()
})
}));
1===b.nodeType&&("height"in c||"width"in c)&&(d.overflow=[q.overflow,q.overflowX,q.overflowY],"inline"===f.css(b,"display")&&"none"===f.css(b,"float")&&(!f.support.inlineBlockNeedsLayout||"inline"===da(b.nodeName)?q.display="inline-block":q.zoom=1));
d.overflow&&(q.overflow="hidden",
f.support.shrinkWrapBlocks||s.done(function(){
q.overflow=d.overflow[0];
q.overflowX=d.overflow[1];
q.overflowY=d.overflow[2]
}));
for(g in c)l=c[g],Md.exec(l)&&(delete c[g],l!==(r?"hide":"show")&&u.push(g));
if(l=u.length){
e=f._data(b,"fxshow")||f._data(b,"fxshow",{

});
r?f(b).show():s.done(function(){
f(b).hide()
});
s.done(function(){
var c;
f.removeData(b,"fxshow",!0);
for(c in v)f.style(b,c,v[c])
});
for(g=0;
g<l;
g++)c=u[g],j=s.createTween(c,r?e[c]:0),v[c]=e[c]||f.style(b,c),c in e||(e[c]=j.start,r&&(j.end=j.start,
j.start="width"===c||"height"===c?1:0))
}
}],ra={
"*":[function(b,c){
var d,g,l=this.createTween(b,c),e=Nd.exec(c),j=l.cur(),p=+j||0,m=1,s=20;
if(e){
d=+e[2];
g=e[3]||(f.cssNumber[b]?"":"px");
if("px"!==g&&p){
p=f.css(l.elem,b,!0)||d||1;
do m=m||".5",p/=m,f.style(l.elem,b,p+g);
while(m!==(m=l.cur()/j)&&1!==m&&--s)
}l.unit=g;
l.start=p;
l.end=e[1]?p+(e[1]+1)*d:d
}return l
}]
};
f.Animation=f.extend(Ab,{
tweener:function(b,c){
f.isFunction(b)?(c=b,b=["*"]):b=b.split(" ");
for(var d,g=0,l=b.length;
g<l;
g++)d=b[g],ra[d]=ra[d]||
[],ra[d].unshift(c)
},prefilter:function(b,c){
c?za.unshift(b):za.push(b)
}
});
f.Tween=P;
P.prototype={
constructor:P,init:function(b,c,d,g,l,e){
this.elem=b;
this.prop=d;
this.easing=l||"swing";
this.options=c;
this.start=this.now=this.cur();
this.end=g;
this.unit=e||(f.cssNumber[d]?"":"px")
},cur:function(){
var b=P.propHooks[this.prop];
return b&&b.get?b.get(this):P.propHooks._default.get(this)
},run:function(b){
var c,d=P.propHooks[this.prop];
return this.options.duration?this.pos=c=f.easing[this.easing](b,this.options.duration*
b,0,1,this.options.duration):this.pos=c=b,this.now=(this.end-this.start)*c+this.start,this.options.step&&this.options.step.call(this.elem,this.now,this),d&&d.set?d.set(this):P.propHooks._default.set(this),this
}
};
P.prototype.init.prototype=P.prototype;
P.propHooks={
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
P.propHooks.scrollTop=P.propHooks.scrollLeft={
set:function(b){
b.elem.nodeType&&b.elem.parentNode&&(b.elem[b.prop]=b.now)
}
};
f.each(["toggle","show","hide"],function(b,c){
var d=f.fn[c];
f.fn[c]=function(g,l,e){
return null==g||"boolean"==typeof g||!b&&f.isFunction(g)&&f.isFunction(l)?d.apply(this,arguments):this.animate(Aa(c,!0),g,l,e)
}
});
f.fn.extend({
fadeTo:function(b,c,d,g){
return this.filter(C).css("opacity",
0).show().end().animate({
opacity:c
},b,d,g)
},animate:function(b,c,d,g){
var l=f.isEmptyObject(b),e=f.speed(c,d,g);
c=function(){
var c=Ab(this,f.extend({

},b),e);
l&&c.stop(!0)
};
return l||!1===e.queue?this.each(c):this.queue(e.queue,c)
},stop:function(b,d,g){
var l=function(b){
var c=b.stop;
delete b.stop;
c(g)
};
return"string"!=typeof b&&(g=d,d=b,b=c),d&&!1!==b&&this.queue(b||"fx",[]),this.each(function(){
var c=!0,d=null!=b&&b+"queueHooks",e=f.timers,j=f._data(this);
if(d)j[d]&&j[d].stop&&l(j[d]);
else for(d in j)j[d]&&
j[d].stop&&Od.test(d)&&l(j[d]);
for(d=e.length;
d--;
)e[d].elem===this&&(null==b||e[d].queue===b)&&(e[d].anim.stop(g),c=!1,e.splice(d,1));
(c||!g)&&f.dequeue(this,b)
})
}
});
f.each({
slideDown:Aa("show"),slideUp:Aa("hide"),slideToggle:Aa("toggle"),fadeIn:{
opacity:"show"
},fadeOut:{
opacity:"hide"
},fadeToggle:{
opacity:"toggle"
}
},function(b,c){
f.fn[b]=function(b,d,g){
return this.animate(c,b,d,g)
}
});
f.speed=function(b,c,d){
var g=b&&"object"==typeof b?f.extend({

},b):{
complete:d||!d&&c||f.isFunction(b)&&b,duration:b,
easing:d&&c||c&&!f.isFunction(c)&&c
};
g.duration=f.fx.off?0:"number"==typeof g.duration?g.duration:g.duration in f.fx.speeds?f.fx.speeds[g.duration]:f.fx.speeds._default;
if(null==g.queue||!0===g.queue)g.queue="fx";
return g.old=g.complete,g.complete=function(){
f.isFunction(g.old)&&g.old.call(this);
g.queue&&f.dequeue(this,g.queue)
},g
};
f.easing={
linear:function(b){
return b
},swing:function(b){
return 0.5-Math.cos(b*Math.PI)/2
}
};
f.timers=[];
f.fx=P.prototype.init;
f.fx.tick=function(){
for(var b,c=f.timers,
d=0;
d<c.length;
d++)b=c[d],!b()&&c[d]===b&&c.splice(d--,1);
c.length||f.fx.stop()
};
f.fx.timer=function(b){
b()&&f.timers.push(b)&&!Ua&&(Ua=setInterval(f.fx.tick,f.fx.interval))
};
f.fx.interval=13;
f.fx.stop=function(){
clearInterval(Ua);
Ua=null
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
var d,g,l,e,j,p,m,s={
top:0,left:0
},q=this[0],v=q&&q.ownerDocument;
if(v)return(g=v.body)===q?f.offset.bodyOffset(q):(d=v.documentElement,f.contains(d,q)?("undefined"!=typeof q.getBoundingClientRect&&(s=q.getBoundingClientRect()),l=Bb(v),e=d.clientTop||g.clientTop||0,j=d.clientLeft||g.clientLeft||0,p=l.pageYOffset||d.scrollTop,m=l.pageXOffset||d.scrollLeft,{
top:s.top+p-e,left:s.left+m-j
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
var g=f.css(b,"position");
"static"===g&&(b.style.position="relative");
var l=f(b),e=l.offset(),j=f.css(b,"top"),p=f.css(b,"left"),m={

},s={

},q,v;
("absolute"===g||"fixed"===g)&&-1<f.inArray("auto",[j,p])?(s=l.position(),q=s.top,v=s.left):(q=parseFloat(j)||0,v=parseFloat(p)||0);
f.isFunction(c)&&(c=c.call(b,d,e));
null!=
c.top&&(m.top=c.top-e.top+q);
null!=c.left&&(m.left=c.left-e.left+v);
"using"in c?c.using.call(b,m):l.css(m)
}
};
f.fn.extend({
position:function(){
if(this[0]){
var b=this[0],c=this.offsetParent(),d=this.offset(),g=qc.test(c[0].nodeName)?{
top:0,left:0
}:c.offset();
return d.top-=parseFloat(f.css(b,"marginTop"))||0,d.left-=parseFloat(f.css(b,"marginLeft"))||0,g.top+=parseFloat(f.css(c[0],"borderTopWidth"))||0,g.left+=parseFloat(f.css(c[0],"borderLeftWidth"))||0,{
top:d.top-g.top,left:d.left-g.left
}
}
},offsetParent:function(){
return this.map(function(){
for(var b=
this.offsetParent||z.body;
b&&!qc.test(b.nodeName)&&"static"===f.css(b,"position");
)b=b.offsetParent;
return b||z.body
})
}
});
f.each({
scrollLeft:"pageXOffset",scrollTop:"pageYOffset"
},function(b,d){
var g=/Y/.test(d);
f.fn[b]=function(l){
return f.access(this,function(b,l,e){
var j=Bb(b);
if(e===c)return j?d in j?j[d]:j.document.documentElement[l]:b[l];
j?j.scrollTo(g?f(j).scrollLeft():e,g?e:f(j).scrollTop()):b[l]=e
},b,l,arguments.length,null)
}
});
f.each({
Height:"height",Width:"width"
},function(b,d){
f.each({
padding:"inner"+
b,content:d,"":"outer"+b
},function(g,l){
f.fn[l]=function(l,e){
var j=arguments.length&&(g||"boolean"!=typeof l),p=g||(!0===l||!0===e?"margin":"border");
return f.access(this,function(d,g,l){
var e;
return f.isWindow(d)?d.document.documentElement["client"+b]:9===d.nodeType?(e=d.documentElement,Math.max(d.body["scroll"+b],e["scroll"+b],d.body["offset"+b],e["offset"+b],e["client"+b])):l===c?f.css(d,g,l,p):f.style(d,g,l,p)
},d,j?l:c,j,null)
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
var m=document.createElement("object");

m.id="jukebox-flashstream-"+this.id;
m.setAttribute("type","application/x-shockwave-flash");
m.setAttribute("classid","clsid:d27cdb6e-ae6d-11cf-96b8-444553540000");
m.setAttribute("width","0");
m.setAttribute("height","0");
j.movie=d+"?x="+(Date.now?Date.now():+new Date);
j.flashvars=b.join("&amp;
");
for(e in j)b=document.createElement("param"),b.setAttribute("name",e),b.setAttribute("value",j[e]),m.appendChild(b);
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
d,e,j=0,m=c.length;
j<m;
j++)if(e=c[j].e,c[j].m.length&&"object"===typeof c[j].m)for(var r=0,q=c[j].m.length;
r<q;
r++)if(d=c[j].m[r],""!==b.canPlayType(d)){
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
}catch(g){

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
d.ctx||q();
if("undefined"!==typeof b&&0<=b&&1>=b){
d._volume=b;
if(d._muted)return d;

d.usingWebAudio&&(d.masterGain.gain.value=b);
for(var e=0;
e<d._howls.length;
e++)if(!d._howls[e]._webAudio)for(var j=d._howls[e]._getSoundIds(),m=0;
m<j.length;
m++){
var u=d._howls[e]._soundById(j[m]);
u&&u._node&&(u._node.volume=u._volume*b)
}return d
}return d._volume
},mute:function(b){
var d=this||c;
d.ctx||q();
d._muted=b;
d.usingWebAudio&&(d.masterGain.gain.value=b?0:d._volume);
for(var e=0;
e<d._howls.length;
e++)if(!d._howls[e]._webAudio)for(var j=d._howls[e]._getSoundIds(),m=0;
m<j.length;
m++){
var u=d._howls[e]._soundById(j[m]);

u&&u._node&&(u._node.muted=b?!0:u._muted)
}return d
},unload:function(){
for(var b=this||c,d=b._howls.length-1;
0<=d;
d--)b._howls[d].unload();
b.usingWebAudio&&b.ctx&&"undefined"!==typeof b.ctx.close&&(b.ctx.close(),b.ctx=null,q());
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
}catch(j){

}b.noAudio||b._setupCodecs();
return b
},_setupCodecs:function(){
var b=this||c,d=null;
try{
d="undefined"!==typeof Audio?new Audio:null
}catch(e){
return b
}if(!d||"function"!==typeof d.canPlayType)return b;
var j=d.canPlayType("audio/mpeg;
").replace(/^no$/,""),m=b._navigator&&b._navigator.userAgent.match(/OPR\/([0-6].)/g),m=m&&33>parseInt(m[0].split("/")[1],10);
b._codecs={
mp3:!(m||!j&&!d.canPlayType("audio/mp3;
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
b._navigator.userAgent),e=!!("ontouchend"in window||b._navigator&&0<b._navigator.maxTouchPoints||b._navigator&&0<b._navigator.msMaxTouchPoints);
if(!b._mobileEnabled&&b.ctx&&(d||e)){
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
c.ctx||q();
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
var p,s;
if(this._format&&this._format[d])p=this._format[d];
else{
s=this._src[d];
if("string"!==typeof s){
this._emit("loaderror",null,"Non-string found in selected audio sources - ignoring.");
continue
}(p=/^data:audio\/([^;
,]+);
/i.exec(s))||(p=/\.([^.]+)$/.exec(s.split("?",1)[0]));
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
new e(this);
if(this._webAudio){
var q=this,u=q._src;
if(j[u])q._duration=j[u].duration,r(q);
else if(/^data:[^;
]+;
base64,/.test(u)){
b=atob(u.split(",")[1]);
d=new Uint8Array(b.length);
for(p=0;
p<b.length;
++p)d[p]=b.charCodeAt(p);
m(d.buffer,q)
}else{
var A=new XMLHttpRequest;
A.open("GET",u,!0);
A.responseType="arraybuffer";
A.onload=function(){
var b=(A.status+"")[0];
"0"!==b&&"2"!==b&&"3"!==b?q._emit("loaderror",null,"Failed loading audio file with status: "+
A.status+"."):m(A.response,q)
};
A.onerror=function(){
q._webAudio&&(q._html5=!0,q._webAudio=!1,q._sounds=[],delete j[u],q.load())
};
try{
A.send()
}catch(C){
A.onerror()
}
}
}return this
}this._emit("loaderror",null,"No codec support for selected audio sources.")
}
},play:function(b,d){
var e=this,j=null;
if("number"===typeof b)j=b,b=null;
else{
if("string"===typeof b&&"loaded"===e._state&&!e._sprite[b])return null;
if("undefined"===typeof b){
b="__default";
for(var m=0,q=0;
q<e._sounds.length;
q++)e._sounds[q]._paused&&
!e._sounds[q]._ended&&(m++,j=e._sounds[q]._id);
1===m?b=null:j=null
}
}var r=j?e._soundById(j):e._inactiveSound();
if(!r)return null;
j&&!b&&(b=r._sprite||"__default");
if("loaded"!==e._state&&!e._sprite[b])return e._queue.push({
event:"play",action:function(){
e.play(e._soundById(r._id)?r._id:void 0)
}
}),r._id;
if(j&&!r._paused)return d||setTimeout(function(){
e._emit("play",r._id)
},0),r._id;
e._webAudio&&c._autoResume();
var C=Math.max(0,0<r._seek?r._seek:e._sprite[b][0]/1E3),F=Math.max(0,(e._sprite[b][0]+e._sprite[b][1])/
1E3-C),B=1E3*F/Math.abs(r._rate);
r._paused=!1;
r._ended=!1;
r._sprite=b;
r._seek=C;
r._start=e._sprite[b][0]/1E3;
r._stop=(e._sprite[b][0]+e._sprite[b][1])/1E3;
r._loop=!(!r._loop&&!e._sprite[b][2]);
var D=r._node;
if(e._webAudio)j=function(){
e._refreshBuffer(r);
D.gain.setValueAtTime(r._muted||e._muted?0:r._volume,c.ctx.currentTime);
r._playStart=c.ctx.currentTime;
"undefined"===typeof D.bufferSource.start?r._loop?D.bufferSource.noteGrainOn(0,C,86400):D.bufferSource.noteGrainOn(0,C,F):r._loop?D.bufferSource.start(0,
C,86400):D.bufferSource.start(0,C,F);
Infinity!==B&&(e._endTimers[r._id]=setTimeout(e._ended.bind(e,r),B));
d||setTimeout(function(){
e._emit("play",r._id)
},0)
},m="running"===c.state,"loaded"===e._state&&m?j():(e.once(m?"load":"resume",j,m?r._id:null),e._clearTimer(r._id));
else{
var Z=function(){
D.currentTime=C;
D.muted=r._muted||e._muted||c._muted||D.muted;
D.volume=r._volume*c.volume();
D.playbackRate=r._rate;
setTimeout(function(){
D.play();
Infinity!==B&&(e._endTimers[r._id]=setTimeout(e._ended.bind(e,
r),B));
d||e._emit("play",r._id)
},0)
},j="loaded"===e._state&&(window&&window.ejecta||!D.readyState&&c._navigator.isCocoonJS);
if(4===D.readyState||j)Z();
else{
var da=function(){
Z();
D.removeEventListener(c._canPlayEvent,da,!1)
};
D.addEventListener(c._canPlayEvent,da,!1);
e._clearTimer(r._id)
}
}return r._id
},pause:function(b,c){
var d=this;
if("loaded"!==d._state)return d._queue.push({
event:"pause",action:function(){
d.pause(b)
}
}),d;
for(var e=d._getSoundIds(b),j=0;
j<e.length;
j++){
d._clearTimer(e[j]);
var m=d._soundById(e[j]);

if(m&&!m._paused&&(m._seek=d.seek(e[j]),m._rateSeek=0,m._paused=!0,d._stopFade(e[j]),m._node))if(d._webAudio){
if(!m._node.bufferSource)break;
"undefined"===typeof m._node.bufferSource.stop?m._node.bufferSource.noteOff(0):m._node.bufferSource.stop(0);
d._cleanBuffer(m._node)
}else(!isNaN(m._node.duration)||Infinity===m._node.duration)&&m._node.pause();
c||d._emit("pause",m?m._id:null)
}return d
},stop:function(b,c){
var d=this;
if("loaded"!==d._state)return d._queue.push({
event:"stop",action:function(){
d.stop(b)
}
}),
d;
for(var e=d._getSoundIds(b),j=0;
j<e.length;
j++){
d._clearTimer(e[j]);
var m=d._soundById(e[j]);
if(m&&(m._seek=m._start||0,m._rateSeek=0,m._paused=!0,m._ended=!0,d._stopFade(e[j]),m._node))if(d._webAudio){
if(!m._node.bufferSource){
c||d._emit("stop",m._id);
break
}"undefined"===typeof m._node.bufferSource.stop?m._node.bufferSource.noteOff(0):m._node.bufferSource.stop(0);
d._cleanBuffer(m._node)
}else if(!isNaN(m._node.duration)||Infinity===m._node.duration)m._node.currentTime=m._start||0,m._node.pause();

m&&!c&&d._emit("stop",m._id)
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
for(var j=e._getSoundIds(d),m=0;
m<j.length;
m++){
var q=e._soundById(j[m]);
q&&(q._muted=b,e._webAudio&&q._node?q._node.gain.setValueAtTime(b?0:q._volume,c.ctx.currentTime):q._node&&(q._node.muted=c._muted?!0:b),e._emit("mute",q._id))
}return e
},volume:function(){
var b=
this,d=arguments,e,j;
if(0===d.length)return b._volume;
1===d.length||2===d.length&&"undefined"===typeof d[1]?0<=b._getSoundIds().indexOf(d[0])?j=parseInt(d[0],10):e=parseFloat(d[0]):2<=d.length&&(e=parseFloat(d[0]),j=parseInt(d[1],10));
var m;
if("undefined"!==typeof e&&0<=e&&1>=e){
if("loaded"!==b._state)return b._queue.push({
event:"volume",action:function(){
b.volume.apply(b,d)
}
}),b;
"undefined"===typeof j&&(b._volume=e);
j=b._getSoundIds(j);
for(var q=0;
q<j.length;
q++)if(m=b._soundById(j[q]))m._volume=
e,d[2]||b._stopFade(j[q]),b._webAudio&&m._node&&!m._muted?m._node.gain.setValueAtTime(e,c.ctx.currentTime):m._node&&!m._muted&&(m._node.volume=e*c.volume()),b._emit("volume",m._id)
}else return(m=j?b._soundById(j):b._sounds[0])?m._volume:0;
return b
},fade:function(b,d,e,j){
var m=this,q=Math.abs(b-d),r=b>d?"out":"in",C=q/0.01,q=0<C?e/C:e;
4>q&&(C=Math.ceil(C/(4/q)),q=4);
if("loaded"!==m._state)return m._queue.push({
event:"fade",action:function(){
m.fade(b,d,e,j)
}
}),m;
m.volume(b,j);
for(var F=m._getSoundIds(j),
B=0;
B<F.length;
B++){
var D=m._soundById(F[B]);
if(D){
j||m._stopFade(F[B]);
if(m._webAudio&&!D._muted){
var Z=c.ctx.currentTime,da=Z+e/1E3;
D._volume=b;
D._node.gain.setValueAtTime(b,Z);
D._node.gain.linearRampToValueAtTime(d,da)
}var G=b;
D._interval=setInterval(function(b,c){
0<C&&(G+="in"===r?0.01:-0.01);
G=Math.max(0,G);
G=Math.min(1,G);
G=Math.round(100*G)/100;
m._webAudio?("undefined"===typeof j&&(m._volume=G),c._volume=G):m.volume(G,b,!0);
G===d&&(clearInterval(c._interval),c._interval=null,m.volume(G,b),
m._emit("fade",b))
}.bind(m,F[B],D),q)
}
}return m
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
var b=this,d=arguments,e,j;
0===d.length?j=b._sounds[0]._id:1===d.length?0<=b._getSoundIds().indexOf(d[0])?j=parseInt(d[0],10):e=parseFloat(d[0]):2===d.length&&(e=parseFloat(d[0]),j=parseInt(d[1],10));
var m;
if("number"===typeof e){
if("loaded"!==
b._state)return b._queue.push({
event:"rate",action:function(){
b.rate.apply(b,d)
}
}),b;
"undefined"===typeof j&&(b._rate=e);
j=b._getSoundIds(j);
for(var q=0;
q<j.length;
q++)if(m=b._soundById(j[q])){
m._rateSeek=b.seek(j[q]);
m._playStart=b._webAudio?c.ctx.currentTime:m._playStart;
m._rate=e;
b._webAudio&&m._node&&m._node.bufferSource?m._node.bufferSource.playbackRate.value=e:m._node&&(m._node.playbackRate=e);
var r=b.seek(j[q]),r=1E3*((b._sprite[m._sprite][0]+b._sprite[m._sprite][1])/1E3-r)/Math.abs(m._rate);

if(b._endTimers[j[q]]||!m._paused)b._clearTimer(j[q]),b._endTimers[j[q]]=setTimeout(b._ended.bind(b,m),r);
b._emit("rate",m._id)
}
}else return(m=b._soundById(j))?m._rate:b._rate;
return b
},seek:function(){
var b=this,d=arguments,e,j;
0===d.length?j=b._sounds[0]._id:1===d.length?0<=b._getSoundIds().indexOf(d[0])?j=parseInt(d[0],10):(j=b._sounds[0]._id,e=parseFloat(d[0])):2===d.length&&(e=parseFloat(d[0]),j=parseInt(d[1],10));
if("undefined"===typeof j)return b;
if("loaded"!==b._state)return b._queue.push({
event:"seek",
action:function(){
b.seek.apply(b,d)
}
}),b;
var m=b._soundById(j);
if(m)if("number"===typeof e&&0<=e){
var q=b.playing(j);
q&&b.pause(j,!0);
m._seek=e;
m._ended=!1;
b._clearTimer(j);
q&&b.play(j,!0);
!b._webAudio&&m._node&&(m._node.currentTime=e);
b._emit("seek",j)
}else return b._webAudio?(e=b.playing(j)?c.ctx.currentTime-m._playStart:0,m._seek+((m._rateSeek?m._rateSeek-m._seek:0)+e*Math.abs(m._rate))):m._node.currentTime;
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
}j&&b&&delete j[this._src];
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
b],j=0;
if(c)for(j=0;
j<e.length;
j++){
if(c===e[j].fn&&d===e[j].id){
e.splice(j,1);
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
for(var e=this["_on"+b],j=e.length-1;
0<=j;
j--)if(!e[j].id||e[j].id===c||"load"===b)setTimeout(function(b){
b.call(this,c,d)
}.bind(this,e[j].fn),0),e[j].once&&this.off(b,e[j].fn,e[j].id);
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
b._node.bufferSource.buffer=j[this._src];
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
var j={

},m=function(b,d){
c.ctx.decodeAudioData(b,function(b){
b&&0<d._sounds.length&&(j[d._src]=b,r(d,b))
},function(){
d._emit("loaderror",null,"Decoding audio data failed.")
})
},r=function(b,
c){
c&&!b._duration&&(b._duration=c.duration);
0===Object.keys(b._sprite).length&&(b._sprite={
__default:[0,1E3*b._duration]
});
"loaded"!==b._state&&(b._state="loaded",b._emit("load"),b._loadQueue())
},q=function(){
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
HowlerGlobal.prototype.orientation=function(b,c,d,e,g,l){
if(!this.ctx||!this.ctx.listener)return this;
var p=this._orientation;
c="number"!==typeof c?p[1]:c;
d="number"!==typeof d?p[2]:d;
e="number"!==typeof e?p[3]:e;
g="number"!==typeof g?p[4]:g;
l="number"!==typeof l?p[5]:l;
if("number"===typeof b)this._orientation=[b,c,d,e,g,l],this.ctx.listener.setOrientation(b,c,d,e,g,l);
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
var q="undefined"===typeof Howler.ctx.createStereoPanner?"spatial":"stereo";
if("undefined"===typeof c)if("number"===typeof b)d._stereo=b,d._pos=[b,0,0];
else return d._stereo;
for(var g=d._getSoundIds(c),l=0;
l<g.length;
l++){
var p=d._soundById(g[l]);
if(p)if("number"===typeof b)p._stereo=b,p._pos=[b,0,0],p._node&&(p._pannerAttr.panningModel="equalpower",(!p._panner||!p._panner.pan)&&e(p,q),"spatial"===q?p._panner.setPosition(b,0,0):p._panner.pan.value=b),d._emit("stereo",p._id);
else return p._stereo
}return d
};

Howl.prototype.pos=function(b,c,d,q){
var g=this;
if(!g._webAudio)return g;
if("loaded"!==g._state)return g._queue.push({
event:"pos",action:function(){
g.pos(b,c,d,q)
}
}),g;
c="number"!==typeof c?0:c;
d="number"!==typeof d?-0.5:d;
if("undefined"===typeof q)if("number"===typeof b)g._pos=[b,c,d];
else return g._pos;
for(var l=g._getSoundIds(q),p=0;
p<l.length;
p++){
var s=g._soundById(l[p]);
if(s)if("number"===typeof b)s._pos=[b,c,d],s._node&&((!s._panner||s._panner.pan)&&e(s,"spatial"),s._panner.setPosition(b,c,
d)),g._emit("pos",s._id);
else return s._pos
}return g
};
Howl.prototype.orientation=function(b,c,d,q){
var g=this;
if(!g._webAudio)return g;
if("loaded"!==g._state)return g._queue.push({
event:"orientation",action:function(){
g.orientation(b,c,d,q)
}
}),g;
c="number"!==typeof c?g._orientation[1]:c;
d="number"!==typeof d?g._orientation[2]:d;
if("undefined"===typeof q)if("number"===typeof b)g._orientation=[b,c,d];
else return g._orientation;
for(var l=g._getSoundIds(q),p=0;
p<l.length;
p++){
var s=g._soundById(l[p]);

if(s)if("number"===typeof b)s._orientation=[b,c,d],s._node&&(s._panner||(s._pos||(s._pos=g._pos||[0,0,-0.5]),e(s,"spatial")),s._panner.setOrientation(b,c,d)),g._emit("orientation",s._id);
else return s._orientation
}return g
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
for(var q=0;
q<d.length;
q++)if(b=this._soundById(d[q])){
var g=b._pannerAttr,g={
coneInnerAngle:"undefined"!==typeof c.coneInnerAngle?c.coneInnerAngle:g.coneInnerAngle,coneOuterAngle:"undefined"!==typeof c.coneOuterAngle?c.coneOuterAngle:g.coneOuterAngle,
coneOuterGain:"undefined"!==typeof c.coneOuterGain?c.coneOuterGain:g.coneOuterGain,distanceModel:"undefined"!==typeof c.distanceModel?c.distanceModel:g.distanceModel,maxDistance:"undefined"!==typeof c.maxDistance?c.maxDistance:g.maxDistance,panningModel:"undefined"!==typeof c.panningModel?c.panningModel:g.panningModel,refDistance:"undefined"!==typeof c.refDistance?c.refDistance:g.refDistance,rolloffFactor:"undefined"!==typeof c.rolloffFactor?c.rolloffFactor:g.rolloffFactor
},l=b._panner;
l?(l.coneInnerAngle=
g.coneInnerAngle,l.coneOuterAngle=g.coneOuterAngle,l.coneOuterGain=g.coneOuterGain,l.distanceModel=g.distanceModel,l.maxDistance=g.maxDistance,l.panningModel=g.panningModel,l.refDistance=g.refDistance,l.rolloffFactor=g.rolloffFactor):(b._pos||(b._pos=this._pos||[0,0,-0.5]),e(b,"spatial"))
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
var m=ig.$new("canvas");
m.width=b.width;
m.height=b.height;
var r=m.getContext("2d");
ig.System.SCALE.CRISP(m,r);
var A=ig.getVendorAttribute(r,"backingStorePixelRatio")||1;
ig.normalizeVendorAttribute(r,"getImageDataHD");
var C=b.width/A,F=b.height/A;
m.width=Math.ceil(C);
m.height=Math.ceil(F);
r.drawImage(b,0,0,C,F);
return 1===A?r.getImageData(c,d,e,j):r.getImageDataHD(c,d,e,j)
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
var m=d.requires[j];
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
for(j=0;
j<m.length;
j++)d=ig.modules[m[j]],(!d||!d.loaded)&&e.push(m[j]);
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
var j=c++;
d[j]=!0;
var m=function(){
d[j]&&(b.requestAnimationFrame(m,g),e())
};
b.requestAnimationFrame(m,g);
return j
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
})?/\bparent\b/:/.*/,m=0;
b.ig.Class=function(){

};
var r=function(b){
var c=this.prototype,d={

},e;
for(e in b)"function"==
typeof b[e]&&"function"==typeof c[e]&&j.test(b[e])?(d[e]=c[e],c[e]=function(b,c){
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
}var l=this.prototype;
e=!0;

var p=new this;
e=!1;
for(var s in c)p[s]="function"==typeof c[s]&&"function"==typeof l[s]&&j.test(c[s])?function(b,c){
return function(){
var d=this.parent;
this.parent=l[b];
var e=c.apply(this,arguments);
this.parent=d;
return e
}
}(s,c[s]):c[s];
d.prototype=p;
d.prototype.constructor=d;
d.extend=b.ig.Class.extend;
d.inject=r;
d.classId=p.classId=++m;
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
for(var m=j.getContext("2d"),r=m.getImageData(0,0,d,e),q=0;
q<e;
q++)for(var g=0;
g<d;
g++){
var l=4*(Math.floor(q/b)*this.width+Math.floor(g/b)),p=4*(q*d+g);
r.data[p]=c.data[l];
r.data[p+1]=c.data[l+1];
r.data[p+2]=c.data[l+2];
r.data[p+3]=c.data[l+3]
}m.putImageData(r,0,0);
this.data=j
},draw:function(b,c,d,e,j,m){
if(this.loaded){
var r=ig.system.scale;
j=(j?j:this.width)*r;
m=(m?m:this.height)*r;
ig.system.context.drawImage(this.data,
d?d*r:0,e?e*r:0,j,m,ig.system.getDrawPos(b),ig.system.getDrawPos(c),j,m);
ig.Image.drawCount++
}
},drawTile:function(b,c,d,e,j,m,r){
j=j?j:e;
if(this.loaded&&!(e>this.width||j>this.height)){
var q=ig.system.scale,g=Math.floor(e*q),l=Math.floor(j*q),p=m?-1:1,s=r?-1:1;
if(m||r)ig.system.context.save(),ig.system.context.scale(p,s);
ig.system.context.drawImage(this.data,Math.floor(d*e)%this.width*q,Math.floor(d*e/this.width)*j*q,g,l,ig.system.getDrawPos(b)*p-(m?g:0),ig.system.getDrawPos(c)*s-(r?l:0),g,l);
(m||
r)&&ig.system.context.restore();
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
for(var j=this.height+this.lineSpacing,m=0;
m<b.length;
m++)this.draw(b[m],c,d+m*j,e)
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
var e=ig.system.scale,j=this.widthMap[b]*e,m=(this.height-2)*e;
ig.system.context.drawImage(this.data,this.indices[b]*e,0,j,m,ig.system.getDrawPos(c),ig.system.getDrawPos(d),j,m);
return this.widthMap[b]+this.letterSpacing
},_loadMetrics:function(b){
this.height=b.height-1;
this.widthMap=[];
this.indices=
[];
for(var c=ig.getImagePixels(b,0,b.height-1,b.width,1),d=0,e=0,j=0;
j<b.width;
j++){
var m=4*j+3;
127<c.data[m]?e++:128>c.data[m]&&e&&(this.widthMap.push(e),this.indices.push(j-e),d++,e=0)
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
}var m=new Audio(e);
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
c++)j=new Audio(e),j.load(),this.clips[b].push(j);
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
ig.main=function(b,c,d,e,j,m,r){
ig.system=new ig.System(b,d,e,j,m||1);
ig.input=new ig.Input;
ig.soundManager=new ig.SoundManager;
ig.music=new ig.Music;
ig.ready=!0;
(new (r||ig.Loader)(c,ig.resources)).load()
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
for(var m in this.tiledef)m|0>this.lastSlope&&(this.lastSlope=m|0)
},trace:function(b,c,j,m,r,q){
var g={
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:b,y:c
},tile:{
x:0,y:0
}
},l=Math.ceil(Math.max(Math.abs(j),Math.abs(m))/this.tilesize);
if(1<l)for(var p=j/l,s=m/l,v=0;
v<l&&(p||s)&&!(this._traceStep(g,
b,c,p,s,r,q,j,m,v),b=g.pos.x,c=g.pos.y,g.collision.x&&(j=p=0),g.collision.y&&(m=s=0),g.collision.slope);
v++);
else this._traceStep(g,b,c,j,m,r,q,j,m,0);
return g
},_traceStep:function(b,c,j,m,r,q,g,l,p,s){
b.pos.x+=m;
b.pos.y+=r;
var v=0;
if(m){
var u=0<m?q:0,A=0>m?this.tilesize:0,v=Math.max(Math.floor(j/this.tilesize),0),C=Math.min(Math.ceil((j+g)/this.tilesize),this.height);
m=Math.floor((b.pos.x+u)/this.tilesize);
var F=Math.floor((c+u)/this.tilesize);
if(0<s||m==F||0>F||F>=this.width)F=-1;
if(0<=m&&m<this.width)for(var B=
v;
B<C&&!(-1!=F&&(v=this.data[B][F],1<v&&v<=this.lastSlope&&this._checkTileDef(b,v,c,j,l,p,q,g,F,B)));
B++)if(v=this.data[B][m],1==v||v>this.lastSlope||1<v&&this._checkTileDef(b,v,c,j,l,p,q,g,m,B)){
if(1<v&&v<=this.lastSlope&&b.collision.slope)break;
b.collision.x=!0;
b.tile.x=v;
c=b.pos.x=m*this.tilesize-u+A;
l=0;
break
}
}if(r){
u=0<r?g:0;
r=0>r?this.tilesize:0;
v=Math.max(Math.floor(b.pos.x/this.tilesize),0);
A=Math.min(Math.ceil((b.pos.x+q)/this.tilesize),this.width);
B=Math.floor((b.pos.y+u)/this.tilesize);

C=Math.floor((j+u)/this.tilesize);
if(0<s||B==C||0>C||C>=this.height)C=-1;
if(0<=B&&B<this.height)for(m=v;
m<A&&!(-1!=C&&(v=this.data[C][m],1<v&&v<=this.lastSlope&&this._checkTileDef(b,v,c,j,l,p,q,g,m,C)));
m++)if(v=this.data[B][m],1==v||v>this.lastSlope||1<v&&this._checkTileDef(b,v,c,j,l,p,q,g,m,B)){
if(1<v&&v<=this.lastSlope&&b.collision.slope)break;
b.collision.y=!0;
b.tile.y=v;
b.pos.y=B*this.tilesize-u+r;
break
}
}
},_checkTileDef:function(b,c,j,m,r,q,g,l,p,s){
var v=this.tiledef[c];
if(!v)return!1;
c=(v[2]-
v[0])*this.tilesize;
var u=(v[3]-v[1])*this.tilesize,A=v[4];
g=j+r+(0>u?g:0)-(p+v[0])*this.tilesize;
l=m+q+(0<c?l:0)-(s+v[1])*this.tilesize;
if(0<c*l-u*g){
if(0>r*-u+q*c)return A;
p=Math.sqrt(c*c+u*u);
s=u/p;
p=-c/p;
var C=g*s+l*p,v=s*C,C=p*C;
if(v*v+C*C>=r*r+q*q)return A||0.5>c*(l-q)-u*(g-r);
b.pos.x=j+r-v;
b.pos.y=m+q-C;
b.collision.slope={
x:c,y:u,nx:s,ny:p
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
var d=Math.ceil(b/this.chunkSize),e=Math.ceil(c/this.chunkSize);
this.preRenderedChunks=[];
for(var j=0;
j<e;
j++){
this.preRenderedChunks[j]=[];
for(var m=0;
m<d;
m++)this.preRenderedChunks[j][m]=this.preRenderChunk(m,j,m==d-1?b-m*this.chunkSize:this.chunkSize,j==e-1?
c-j*this.chunkSize:this.chunkSize)
}
},preRenderChunk:function(b,c,d,e){
var j=d/this.tilesize/ig.system.scale+1,m=e/this.tilesize/ig.system.scale+1,r=b*this.chunkSize/ig.system.scale%this.tilesize,q=c*this.chunkSize/ig.system.scale%this.tilesize;
b=Math.floor(b*this.chunkSize/this.tilesize/ig.system.scale);
c=Math.floor(c*this.chunkSize/this.tilesize/ig.system.scale);
var g=ig.$new("canvas");
g.width=d;
g.height=e;
g.retinaResolutionEnabled=!1;
e=g.getContext("2d");
ig.System.scaleMode(g,e);
d=ig.system.context;

ig.system.context=e;
for(e=0;
e<j;
e++)for(var l=0;
l<m;
l++)if(e+b<this.width&&l+c<this.height){
var p=this.data[l+c][e+b];
p&&this.tiles.drawTile(e*this.tilesize-r,l*this.tilesize-q,p-1,this.tilesize)
}ig.system.context=d;
return g
},draw:function(){
this.tiles.loaded&&this.enabled&&(this.preRender?this.drawPreRendered():this.drawTiled())
},drawPreRendered:function(){
this.preRenderedChunks||this.preRenderMapToChunks();
var b=ig.system.getDrawPos(this.scroll.x),c=ig.system.getDrawPos(this.scroll.y);
if(this.repeat)var d=
this.width*this.tilesize*ig.system.scale,b=(b%d+d)%d,d=this.height*this.tilesize*ig.system.scale,c=(c%d+d)%d;
var d=Math.max(Math.floor(b/this.chunkSize),0),e=Math.max(Math.floor(c/this.chunkSize),0),j=Math.ceil((b+ig.system.realWidth)/this.chunkSize),m=Math.ceil((c+ig.system.realHeight)/this.chunkSize),r=this.preRenderedChunks[0].length,q=this.preRenderedChunks.length;
this.repeat||(j=Math.min(j,r),m=Math.min(m,q));
for(var g=0;
e<m;
e++){
for(var l=0,p=d;
p<j;
p++){
var s=this.preRenderedChunks[e%q][p%r],
v=-b+p*this.chunkSize-l,u=-c+e*this.chunkSize-g;
ig.system.context.drawImage(s,v,u);
ig.Image.drawCount++;
this.debugChunks&&(ig.system.context.strokeStyle="#f0f",ig.system.context.strokeRect(v,u,this.chunkSize,this.chunkSize));
this.repeat&&s.width<this.chunkSize&&v+s.width<ig.system.realWidth&&(l+=this.chunkSize-s.width,j++)
}this.repeat&&s.height<this.chunkSize&&u+s.height<ig.system.realHeight&&(g+=this.chunkSize-s.height,m++)
}
},drawTiled:function(){
for(var b=0,c=null,d=(this.scroll.x/this.tilesize).toInt(),
e=(this.scroll.y/this.tilesize).toInt(),j=this.scroll.x%this.tilesize,m=this.scroll.y%this.tilesize,r=-j-this.tilesize,j=ig.system.width+this.tilesize-j,q=ig.system.height+this.tilesize-m,g=-1,m=-m-this.tilesize;
m<q;
g++,m+=this.tilesize){
var l=g+e;
if(l>=this.height||0>l){
if(!this.repeat)continue;
l=(l%this.height+this.height)%this.height
}for(var p=-1,s=r;
s<j;
p++,s+=this.tilesize){
b=p+d;
if(b>=this.width||0>b){
if(!this.repeat)continue;
b=(b%this.width+this.width)%this.width
}if(b=this.data[l][b])(c=this.anims[b-
1])?c.draw(s,m):this.tiles.drawTile(s,m,b-1,this.tilesize)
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

},j=Math.floor(d.pos.y/this.cellSize),m=Math.floor((d.pos.x+d.size.x)/this.cellSize)+1,r=Math.floor((d.pos.y+d.size.y)/this.cellSize)+1,q=Math.floor(d.pos.x/this.cellSize);
q<m;
q++)for(var g=j;
g<r;
g++)if(b[q])if(b[q][g]){
for(var l=b[q][g],p=0;
p<l.length;
p++)d.touches(l[p])&&!e[l[p].id]&&(e[l[p].id]=!0,ig.Entity.checkPair(d,l[p]));
l.push(d)
}else b[q][g]=[d];
else b[q]={

},b[q][g]=[d]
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
if(ig.ua.mobile)var m=this.dynamicClickableEntityDivs[d].entity_pos_x,
r=this.dynamicClickableEntityDivs[d].entity_pos_y,j=this.dynamicClickableEntityDivs[d].width,e=this.dynamicClickableEntityDivs[d].height,q=Math.floor(m*this.scaleRatioMultiplier.x)+"px",r=Math.floor(r*this.scaleRatioMultiplier.y)+"px",j=Math.floor(j*this.scaleRatioMultiplier.x)+"px",c=Math.floor(e*this.scaleRatioMultiplier.y)+"px";
else var e=ig.domHandler.getElementById("#canvas"),e=ig.domHandler.getOffsets(e),q=e.left,g=e.top,m=this.dynamicClickableEntityDivs[d].entity_pos_x,r=this.dynamicClickableEntityDivs[d].entity_pos_y,
j=this.dynamicClickableEntityDivs[d].width,e=this.dynamicClickableEntityDivs[d].height,q=Math.floor(q+m*c)+"px",r=Math.floor(g+r*c)+"px",j=Math.floor(j*c)+"px",c=Math.floor(e*c)+"px";
ig.domHandler.css(b,{
"float":"left",position:"absolute",left:q,top:r,width:j,height:c,"z-index":3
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
for(var j in b){
this.soundList[j]=j;
c=b[j].path;
b=c+"."+ig.Sound.FORMAT.MP3.ext;
var m=c+"."+ig.Sound.FORMAT.OGG.ext;
ig.ua.mobile?ig.ua.iOS&&
(m=b):(c=navigator.userAgent.toLowerCase(),-1!=c.indexOf("safari")&&-1>=c.indexOf("chrome")&&(m=b));
var r=new XMLHttpRequest;
r.open("GET",m,!0);
r.responseType="arraybuffer";
r.onload=function(){
this.webaudio.context.decodeAudioData(r.response,function(b){
this.webaudio.buffer=b;
this.webaudio.source_loop={

};
this.bgmPlaying?this.play():this.stop()
}.bind(this),function(){
console.log('Error decoding audio "'+m+'".')
})
}.bind(this);
r.send();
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
},clickSound:{
path:"media/audio/play/click"
},clickSound1:{
path:"media/audio/play/click1"
},gameoverSound:{
path:"media/audio/play/timesup"
},skipSound:{
path:"media/audio/play/skip"
},correctSound:{
path:"media/audio/play/correct"
},wrongSound:{
path:"media/audio/play/wrong"
}
},
bgm:{
background:{
path:"media/audio/bgm",startOgg:0,endOgg:21.463,startMp3:0,endMp3:21.463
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
var m=b.touches[j];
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

for(var j=0;
j<b.touches.length;
j++){
var m=b.touches[j];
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
for(var j=0;
j<b.length;
++j){
for(var m=b[j],r="undefined"!=typeof m.identifier?m.identifier:"undefined"!=typeof m.pointerId?m.pointerId:1,q=(m.clientX-e.left)/c,m=(m.clientY-e.top)/d,g=0;
g<this.touches.length;
++g)this.touches[g].identifier==r&&this.touches.splice(g,1);
this.touches.push({
x:q,y:m,identifier:r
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
"undefined"!=typeof b.identifier?b.identifier:"undefined"!=typeof b.pointerId?b.pointerId:1,m=0;
m<this.touches.length;
++m)if(this.touches[m].identifier==j){
var r=(b.clientY-e.top)/d;
this.touches[m].x=(b.clientX-e.left)/c;
this.touches[m].y=r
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
},checkOverlap:function(b,c,d,e,j){
return b.x>c+e||b.x<c||b.y>d+j||b.y<d?!1:!0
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
splashDesktop:new ig.Image("media/graphics/splash/desktop/cover.jpg"),splashMobile:new ig.Image("media/graphics/splash/mobile/cover.jpg"),barFrame:new ig.Image("media/graphics/sprites/loading_progress_bar_1.png"),barFill:new ig.Image("media/graphics/sprites/loading_progress_bar_2.png"),knotFill:new ig.Image("media/graphics/sprites/amount_box.png"),init:function(b,c){
this.parent(b,
c);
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
this.customAnim.currentFrame<this.customAnim.sequence.length?this.customAnim.currentFrame++:
this.customAnim.currentFrame=0;
this.customAnim.gotoFrame(this.customAnim.currentFrame)
},draw:function(){
ig.system.context.font="1px grobold";
ig.system.context.fillText("grobold",-100,-100);
ig.system.context.font="1px kgredhands";
ig.system.context.fillText("grobold",-100,-100);
this._drawStatus+=(this.status-this._drawStatus)/5;
ig.system.context.fillStyle="#000";
ig.system.context.fillRect(0,0,ig.system.width,ig.system.height);
var b=ig.system.scale,c,d,e;
ig.ua.mobile?(c=250,d=0.5*ig.system.width-c/2,
e=300,this.splashMobile.draw(0,0)):(c=250,d=0.5*ig.system.width-c/2,e=300,this.splashDesktop.draw(0,0));
this.barFrame.draw(310,400);
c*=this._drawStatus;
0<c&&this.barFill.draw((d-45)*b,(e+100)*b,0,0,(c+135)*b,50*b)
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

},m={

},r={

},q=0,g=!1,l=!1,p=!1;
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
q=0;
-1==b.tweens.indexOf(this)&&b.tweens.push(this);
l=!0;
g=new ig.Timer;
for(var d in c)this.initEnd(d,c,m);
for(d in m)this.initStart(d,m,b,j),this.initDelta(d,r,b,m)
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
if(!l)return!1;
if(this.delay){
if(g.delta()<this.delay)return;
this.delay=0;
g.reset()
}if(this.paused||this.complete)return!1;
var c=(g.delta()+q)/this.duration,c=1<c?1:c,d=this.easing(c);
for(property in r)this.propUpdate(property,b,j,r,d);
if(1<=c){
if(0==this.loopNum||
!this.loop){
this.complete=!0;
if(this.onComplete)this.onComplete();
p&&p.start();
return!1
}if(this.loop==ig.Tween.Loop.Revert){
for(property in j)this.propSet(property,j,b);
q=0;
g.reset();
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
for(property in m)this.initDelta(property,r,b,m);
q=0;
g.reset();
-1!=this.loopNum&&this.loopNum--
}
}
};
this.pause=function(){
this.paused=!0;
g&&g.delta&&(q+=g.delta())
};
this.resume=function(){
this.paused=
!1;
g&&g.reset&&g.reset()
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

ig.module("plugins.textwrapper").defines(function(){
ig.Textwrapper=ig.Class.extend({
textFontSize:14,textFont:"grobold, Charcoal, wwbd",textLineHeight:14,init:function(b,c){
b&&(this.textLineHeight=this.textFontSize=b);
c&&(this.textFont=c)
},wrapText:function(b,c){
if(!b||""==b||0>=c)return[];
var d=ig.system.context;
d.font=this.textFontSize+"px "+this.textFont;
var e=b.split(" "),j="",m=[];
if(1==e.length)for(var r=0;
r<b.length;
r++){
var q=j+b[r],g=d.measureText(q),g=g.width;
g>c&&0<r?(m.push(j),j=b[r]):
j=q
}else for(r=0;
r<e.length;
r++)q=j+e[r]+" ",g=d.measureText(q),g=g.width,g>c&&0<r?(m.push(j),j=e[r]+" "):j=q;
m.push(j);
return m
},drawTextList:function(b,c,d){
if(b&&b.length&&!(0>=b.length)){
var e=ig.system.context;
e.font=this.textFontSize+"px "+this.textFont;
for(var j=0,m=0;
m<b.length;
m++)e.fillText(b[m],c,d+j),j+=this.textLineHeight+8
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
var m=window.innerHeight/mobileHeight,r=window.innerWidth/
mobileWidth;
j.css("left",this.pos.x*r);
j.css("top",this.pos.y*m);
j.css("width",this.size.x*r);
j.css("height",this.size.y*m)
}else m=w/2-destW/2,r=h/2-destH/2,console.log(m,r),j.css("left",m+this.pos.x*multiplier),j.css("top",r+this.pos.y*multiplier),j.css("width",this.size.x*multiplier),j.css("height",this.size.y*multiplier);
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
collides:ig.Entity.COLLIDES.NEVER,type:ig.Entity.TYPE.A,fillColor:null,zIndex:95E3,isClicked:!1,enabled:!0,init:function(b,c,d){
this.parent(b,c,d);
!ig.global.wm&&!isNaN(d.zIndex)&&(this.zIndex=d.zIndex);
b=Math.floor(256*Math.random());
c=Math.floor(256*Math.random());
d=Math.floor(256*Math.random());
this.fillColor="rgba("+b+","+d+","+c+",1)"
},ready:function(){
this.parent();

this.clickTime=ig.system.clock.delta()
},clicked:function(){
var b=this.clickTime;
this.clickTime=ig.system.clock.delta();
!(0.35>this.clickTime-b)&&this.enabled&&ig.game.currentLayer==this.layer&&(this.isClicked=!0,this.currentAnim=this.anims.buttonOn)
},clicking:function(){

},released:function(){
this.enabled&&this.isClicked&&ig.game.currentLayer==this.layer&&(this.isClicked=!1,this.currentAnim=this.anims.idle)
},leave:function(){
this.enabled&&ig.game.currentLayer==this.layer&&(this.isClicked=!1,this.currentAnim=
this.anims.idle)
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
var j=ig.domHandler.create("div");
ig.domHandler.attr(j,"id",b);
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
var r=Math.floor(this.pos.y*ig.sizeHandler.scaleRatioMultiplier.y)+"px",q=Math.floor(this.size.x*ig.sizeHandler.scaleRatioMultiplier.x)+"px";
d=Math.floor(this.size.y*ig.sizeHandler.scaleRatioMultiplier.y)+"px"
}else e=ig.domHandler.getElementById("#canvas"),e=ig.domHandler.getOffsets(e),r=e.top,e=Math.floor(e.left+this.pos.x*d)+"px",r=Math.floor(r+this.pos.y*d)+"px",q=Math.floor(this.size.x*
d)+"px",d=Math.floor(this.size.y*d)+"px";
ig.domHandler.css(j,{
"float":"left",position:"absolute",left:e,top:r,width:q,height:d,"z-index":3
});
ig.domHandler.addEvent(j,"mousemove",ig.input.mousemove.bind(ig.input),!1);
ig.domHandler.appendChild(m,c);
ig.domHandler.appendChild(j,m);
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
type:ig.Entity.TYPE.A,gravityFactor:0,logo:new ig.AnimationSheet("media/graphics/sprites/button_more_games.png",187,59),size:{
x:187,y:59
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
checkAgainst:ig.Entity.TYPE.BOTH,isFirstPressed:!1,isPressed:!1,isReleased:!1,isHovering:!1,hoveringItem:null,objectArray:[],clickedObjectList:[],ignorePause:!0,zIndex:1E4,size:{
x:5,y:5
},check:function(b){
this.objectArray.push(b)
},clickObject:function(b){
this.isFirstPressed&&"function"==typeof b.clicked&&(b.clicked(),this.addToClickedObjectList(b));
this.isPressed&&!this.isReleased&&"function"==
typeof b.clicking&&b.clicking();
this.isReleased&&"function"==typeof b.released&&(b.released(),this.removeFromClickedObjectList(b))
},downAnim:function(){

},upAnim:function(){

},refreshPos:function(){
this.pos=ig.game.io.getClickPos();
this.pos.x+=ig.game.screen.x;
this.pos.y+=ig.game.screen.y;
this.pos.x-=0.5*this.size.x;
this.pos.y-=0.5*this.size.y
},update:function(){
this.parent();
this.refreshPos();
var b=null,c=-1;
for(a=this.objectArray.length-1;
-1<a;
a--)this.objectArray[a].zIndex>c&&(c=this.objectArray[a].zIndex,
b=this.objectArray[a]);
if(null!=b)null!=this.hoveringItem?(this.hoveringItem!=b&&("function"==typeof this.hoveringItem.leave&&this.hoveringItem.leave(),"function"==typeof b.over&&b.over()),this.isReleased&&null!=this.clickedObjectList[0]&&this.hoveringItem!=this.clickedObjectList[0]&&("function"==typeof this.clickedObjectList[0].releasedOutside&&this.clickedObjectList[0].releasedOutside(),this.clickedObjectList=[])):"function"==typeof b.over&&b.over(),this.hoveringItem=b,this.clickObject(b),this.objectArray=
[];
else if(null!=this.hoveringItem&&"function"==typeof this.hoveringItem.leave&&(this.hoveringItem.leave(),this.hoveringItem=null),this.isReleased){
for(b=0;
b<this.clickedObjectList.length;
b++)c=this.clickedObjectList[b],"function"==typeof c.releasedOutside&&c.releasedOutside();
this.clickedObjectList=[]
}this.isFirstPressed=ig.input.pressed("click");
this.isReleased=ig.input.released("click");
this.isPressed=ig.input.state("click");
ig.input.pressed("click")&&this.downAnim();
ig.input.released("click")&&
this.upAnim()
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
var j=ig.$new("div");
j.id=b;
document.body.appendChild(j);
$("#"+j.id).css("float","left");
$("#"+j.id).css("width",this.size.x*multiplier);
$("#"+j.id).css("height",this.size.y*multiplier);
$("#"+j.id).css("position","absolute");
var m=w/2-destW/2,r=h/
2-destH/2;
w==mobileWidth?($("#"+j.id).css("left",this.pos.x),$("#"+j.id).css("top",this.pos.y)):($("#"+j.id).css("left",m+this.pos.x*multiplier),$("#"+j.id).css("top",r+this.pos.y*multiplier));
e?$("#"+j.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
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

ig.module("game.entities.background").requires("impact.entity").defines(function(){
EntityBackground=ig.Entity.extend({
bgIm:new ig.Image("media/graphics/sprites/background.jpg"),init:function(b,c,d){
this.parent(b,c,d);
this.size.x=this.bgIm.width;
this.size.y=this.bgIm.height;
this.animSheet=new ig.AnimationSheet(this.bgIm.path,this.size.x,this.size.y);
this.addAnim("bg",1,[0])
},update:function(){
this.parent();
ig.game.sortEntitiesDeferred()
}
})
});
ig.baked=!0;

ig.module("game.entities.title").requires("impact.entity").defines(function(){
EntityTitle=ig.Entity.extend({
titleIm:new ig.Image("media/graphics/sprites/game_title.png"),floating:30,upperLimit:!1,init:function(b,c,d){
this.parent(b,c,d);
this.size.x=this.titleIm.width;
this.size.y=this.titleIm.height;
this.animSheet=new ig.AnimationSheet(this.titleIm.path,this.size.x,this.size.y);
this.addAnim("title",1,[0])
},update:function(){
this.parent();
this.upperLimit?(this.floating+=1,this.pos.y+=0.5,30<=this.floating&&
(this.upperLimit=!1)):(this.floating-=1,this.pos.y-=0.5,0>=this.floating&&(this.upperLimit=!0))
}
})
});
ig.baked=!0;

ig.module("game.entities.gamemode-frame").requires("impact.entity").defines(function(){
EntityGamemodeFrame=ig.Entity.extend({
frameIm:new ig.Image("media/graphics/sprites/game_mode_box.png"),zIndex:3E3,init:function(b,c,d){
this.parent(b,c,d);
this.size.x=this.frameIm.width;
this.size.y=this.frameIm.height;
this.animSheet=new ig.AnimationSheet(this.frameIm.path,this.size.x,this.size.y);
this.addAnim("frame",1,[0])
},draw:function(){
this.parent();
this.ctx=ig.system.context;
this.ctx.save();
this.ctx.fillStyle=
"#fffe9a";
this.ctx.textAlign="center";
this.ctx.font="35px grobold";
var b=_STRINGS.Game.GameMode,b=b.split("").join(String.fromCharCode(8201));
this.ctx.fillText(b,480,80);
this.ctx.restore()
}
})
});
ig.baked=!0;

ig.module("game.entities.gamemode-box").requires("impact.entity").defines(function(){
EntityGamemodeBox=ig.Entity.extend({
boxIm:new ig.Image("media/graphics/sprites/difficulty_box.png"),zIndex:4E3,init:function(b,c,d){
this.parent(b,c,d);
this.size.x=this.boxIm.width;
this.size.y=this.boxIm.height;
this.animSheet=new ig.AnimationSheet(this.boxIm.path,this.size.x,this.size.y);
this.addAnim("box",1,[0])
},draw:function(){
this.parent();
this.ctx=ig.system.context;
this.ctx.save();
this.ctx.fillStyle="#fffe9a";

this.ctx.textAlign="center";
this.ctx.font="23px grobold";
var b=_STRINGS.Game.Difficulty,b=b.split("").join(String.fromCharCode(8201));
this.ctx.fillText(b,480,135);
b=_STRINGS.Game.Hint;
b=b.split("").join(String.fromCharCode(8201));
this.ctx.fillText(b,480,235);
b=_STRINGS.Game.ChangeAmount;
b=b.split("").join(String.fromCharCode(8201));
this.ctx.fillText(b,480,335);
this.ctx.fillStyle="#fffe9a";
this.ctx.textAlign="center";
this.ctx.font="20px grobold";
for(b=1;
3>=b;
b++){
var c=_STRINGS.Game.difficultyList[b-
1],c=c.split("").join(String.fromCharCode(8201));
this.ctx.fillText(c,140+170*b,165)
}for(b=1;
2>=b;
b++)c=_STRINGS.Game.answerList[b-1],c=c.split("").join(String.fromCharCode(8201)),this.ctx.fillText(c,210+180*b,265);
for(b=1;
2>=b;
b++)c=_STRINGS.Game.answerList[b-1],c=c.split("").join(String.fromCharCode(8201)),this.ctx.fillText(c,210+180*b,365);
this.ctx.restore()
}
})
});
ig.baked=!0;

ig.module("game.entities.cash-box").requires("impact.entity").defines(function(){
EntityCashBox=ig.Entity.extend({
boxIm:new ig.Image("media/graphics/sprites/cashbox.png"),zIndex:3500,init:function(b,c,d){
this.parent(b,c,d);
this.size.x=this.boxIm.width;
this.size.y=this.boxIm.height;
this.animSheet=new ig.AnimationSheet(this.boxIm.path,this.size.x,this.size.y);
this.addAnim("box",1,[0])
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-start").requires("impact.entity").defines(function(){
new ig.Timer;
EntityButtonStart=EntityButton.extend({
type:ig.Entity.TYPE.A,buttonIm:new ig.Image("media/graphics/sprites/button_start.png"),buttonOnIm:new ig.Image("media/graphics/sprites/button_start_on.png"),zIndex:4E3,delayTime:!1,TimerDuration:0.3,init:function(b,c,d){
this.parent(b,c,d);
this.size.x=this.buttonIm.width;
this.size.y=this.buttonIm.height;
this.animSheet=new ig.AnimationSheet(this.buttonIm.path,
this.size.x,this.size.y);
this.addAnim("idle",1,[0]);
this.size.x=this.buttonOnIm.width;
this.size.y=this.buttonOnIm.height;
this.animSheet=new ig.AnimationSheet(this.buttonOnIm.path,this.size.x,this.size.y);
this.addAnim("buttonOn",1,[0]);
this.currentAnim=this.anims.idle;
this.delayClick()
},update:function(){
this.parent();
this.delayTime&&0<this.delayTime.delta()&&(this.type=ig.Entity.TYPE.A)
},clicking:function(){

},clicked:function(){
this.parent();
ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.clickSound1)
},
delayClick:function(){
this.delayTime||(this.delayTime=new ig.Timer(this.TimerDuration),this.type=ig.Entity.TYPE.NULL)
},released:function(){
this.parent();
console.log("start clicked");
ig.game.director.loadLevel(3)
},leave:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.checkbox").requires("impact.entity").defines(function(){
new ig.Timer;
EntityCheckbox=ig.Entity.extend({
type:ig.Entity.TYPE.A,buttonIm:new ig.Image("media/graphics/sprites/checkbox_off.png"),buttonOnIm:new ig.Image("media/graphics/sprites/checkbox_on_mode.png"),zIndex:4500,buttonID:"",init:function(b,c,d){
this.parent(b,c,d);
this.size.x=this.buttonIm.width;
this.size.y=this.buttonIm.height;
this.animSheet=new ig.AnimationSheet(this.buttonIm.path,this.size.x,this.size.y);

this.addAnim("button",1,[0]);
this.size.x=this.buttonOnIm.width;
this.size.y=this.buttonOnIm.height;
this.animSheet=new ig.AnimationSheet(this.buttonOnIm.path,this.size.x,this.size.y);
this.addAnim("buttonOn",1,[0]);
this.currentAnim=this.anims.button
},clicking:function(){

},clicked:function(){
ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.clickSound);
"easy"==this.buttonID?(ig.game.easyOn=!0,ig.game.mediumOn=!1,ig.game.hardOn=!1,console.log("easy")):"medium"==this.buttonID?(ig.game.easyOn=
!1,ig.game.mediumOn=!0,ig.game.hardOn=!1,console.log("medium")):"hard"==this.buttonID?(ig.game.easyOn=!1,ig.game.mediumOn=!1,ig.game.hardOn=!0,console.log("hard")):"hintYes"==this.buttonID?(ig.game.hintOn=!0,console.log("Hint enabled")):"hintNo"==this.buttonID?(ig.game.hintOn=!1,console.log("hint disabled")):"amountYes"==this.buttonID?(ig.game.amountOn=!0,console.log("show amount")):"amountNo"==this.buttonID&&(ig.game.amountOn=!1,console.log("hide amount"))
},released:function(){

}
})
});
ig.baked=!0;

ig.module("game.entities.control-mode").requires("impact.entity","game.entities.gamemode-frame","game.entities.gamemode-box","game.entities.cash-box","game.entities.buttons.button-start","game.entities.buttons.checkbox").defines(function(){
EntityControlMode=ig.Entity.extend({
init:function(b,c,d){
this.parent(b,c,d);
ig.game.spawnEntity(EntityGamemodeFrame,110,25);
ig.game.spawnEntity(EntityGamemodeBox,190,100);
ig.game.spawnEntity(EntityGamemodeBox,190,200);
ig.game.spawnEntity(EntityGamemodeBox,190,300);

ig.game.spawnEntity(EntityCashBox,200,460);
ig.game.spawnEntity(EntityButtonStart,310,455);
this.checkEasy=ig.game.spawnEntity(EntityCheckbox,250,150,{
buttonID:"easy"
});
this.checkMedium=ig.game.spawnEntity(EntityCheckbox,398,150,{
buttonID:"medium"
});
this.checkHard=ig.game.spawnEntity(EntityCheckbox,587,150,{
buttonID:"hard"
});
this.hintYes=ig.game.spawnEntity(EntityCheckbox,340,250,{
buttonID:"hintYes"
});
this.hintNo=ig.game.spawnEntity(EntityCheckbox,525,250,{
buttonID:"hintNo"
});
this.amountYes=ig.game.spawnEntity(EntityCheckbox,
340,350,{
buttonID:"amountYes"
});
this.amountNo=ig.game.spawnEntity(EntityCheckbox,525,350,{
buttonID:"amountNo"
});
ig.game.correctCount=0;
ig.game.totalMoney=0;
ig.game.amount1=0;
ig.game.amount2=0;
ig.game.amount3=0;
ig.game.amount4=0;
ig.game.amount5=0;
ig.game.amount6=0;
ig.game.amount7=0;
ig.game.amount8=0;
ig.game.moneyValue1=0;
ig.game.moneyValue2=0;
ig.game.moneyValue3=0;
ig.game.moneyValue4=0;
ig.game.moneyValue5=0;
ig.game.moneyValue6=0;
ig.game.moneyValue7=0;
ig.game.moneyValue8=0
},update:function(){
this.parent();

ig.game.easyOn?(this.checkEasy.currentAnim=this.checkEasy.anims.buttonOn,this.checkMedium.currentAnim=this.checkMedium.anims.button,this.checkHard.currentAnim=this.checkHard.anims.button,this.checkEasy.pos.y=149,this.checkMedium.pos.y=150,this.checkHard.pos.y=150):ig.game.mediumOn?(this.checkEasy.currentAnim=this.checkEasy.anims.button,this.checkMedium.currentAnim=this.checkMedium.anims.buttonOn,this.checkHard.currentAnim=this.checkHard.anims.button,this.checkEasy.pos.y=150,this.checkMedium.pos.y=
149,this.checkHard.pos.y=150):ig.game.hardOn&&(this.checkEasy.currentAnim=this.checkEasy.anims.button,this.checkMedium.currentAnim=this.checkMedium.anims.button,this.checkHard.currentAnim=this.checkHard.anims.buttonOn,this.checkEasy.pos.y=150,this.checkMedium.pos.y=150,this.checkHard.pos.y=149);
ig.game.hintOn?(this.hintYes.currentAnim=this.checkEasy.anims.buttonOn,this.hintNo.currentAnim=this.checkEasy.anims.button,this.hintYes.pos.y=249,this.hintNo.pos.y=250):(this.hintYes.currentAnim=this.checkEasy.anims.button,
this.hintNo.currentAnim=this.checkEasy.anims.buttonOn,this.hintYes.pos.y=250,this.hintNo.pos.y=249);
ig.game.amountOn?(this.amountYes.currentAnim=this.checkEasy.anims.buttonOn,this.amountNo.currentAnim=this.checkEasy.anims.button,this.amountYes.pos.y=349,this.amountNo.pos.y=350):(this.amountYes.currentAnim=this.checkEasy.anims.button,this.amountNo.currentAnim=this.checkEasy.anims.buttonOn,this.amountYes.pos.y=350,this.amountNo.pos.y=349)
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-no").requires("impact.entity").defines(function(){
new ig.Timer;
EntityButtonNo=EntityButton.extend({
type:ig.Entity.TYPE.A,buttonIm:new ig.Image("media/graphics/sprites/button_no.png"),buttonOnIm:new ig.Image("media/graphics/sprites/button_no_on.png"),zIndex:4500,init:function(b,c,d){
this.parent(b,c,d);
this.size.x=this.buttonIm.width;
this.size.y=this.buttonIm.height;
this.animSheet=new ig.AnimationSheet(this.buttonIm.path,this.size.x,this.size.y);
this.addAnim("idle",
1,[0]);
this.size.x=this.buttonOnIm.width;
this.size.y=this.buttonOnIm.height;
this.animSheet=new ig.AnimationSheet(this.buttonOnIm.path,this.size.x,this.size.y);
this.addAnim("buttonOn",1,[0]);
this.currentAnim=this.anims.idle
},clicking:function(){

},clicked:function(){
this.parent();
ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.clickSound)
},released:function(){
this.parent();
ig.game.tutorial=!1;
ig.global.showAlpha=!1;
ig.game.enableClickButton=!1;
ig.game.enableClick=!1;
ig.game.director.loadLevel(2);

ig.game.spawnEntity(EntityControlMode,0,0)
},leave:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-yes").requires("impact.entity").defines(function(){
new ig.Timer;
EntityButtonYes=EntityButton.extend({
type:ig.Entity.TYPE.A,buttonIm:new ig.Image("media/graphics/sprites/button_yes.png"),buttonOnIm:new ig.Image("media/graphics/sprites/button_yes_on.png"),zIndex:4500,init:function(b,c,d){
this.parent(b,c,d);
this.size.x=this.buttonIm.width;
this.size.y=this.buttonIm.height;
this.animSheet=new ig.AnimationSheet(this.buttonIm.path,this.size.x,this.size.y);
this.addAnim("idle",
1,[0]);
this.size.x=this.buttonOnIm.width;
this.size.y=this.buttonOnIm.height;
this.animSheet=new ig.AnimationSheet(this.buttonOnIm.path,this.size.x,this.size.y);
this.addAnim("buttonOn",1,[0]);
this.currentAnim=this.anims.idle
},update:function(){
this.parent()
},clicking:function(){

},clicked:function(){
this.parent();
ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.clickSound);
ig.game.tutorialValue=0
},released:function(){
this.parent();
ig.game.tutorial=!0;
ig.global.showAlpha=!1;
ig.game.correctCount=
0;
ig.game.enableClickButton=!0;
ig.game.enableClick=!1;
ig.game.director.loadLevel(5)
},leave:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-close").requires("impact.entity").defines(function(){
new ig.Timer;
EntityButtonClose=EntityButton.extend({
type:ig.Entity.TYPE.A,buttonIm:new ig.Image("media/graphics/sprites/button_close.png"),buttonOnIm:new ig.Image("media/graphics/sprites/button_close_on.png"),zIndex:4500,init:function(b,c,d){
this.parent(b,c,d);
this.size.x=this.buttonIm.width;
this.size.y=this.buttonIm.height;
this.animSheet=new ig.AnimationSheet(this.buttonIm.path,this.size.x,this.size.y);
this.addAnim("idle",
1,[0]);
this.size.x=this.buttonOnIm.width;
this.size.y=this.buttonOnIm.height;
this.animSheet=new ig.AnimationSheet(this.buttonOnIm.path,this.size.x,this.size.y);
this.addAnim("buttonOn",1,[0]);
this.currentAnim=this.anims.idle
},clicking:function(){

},clicked:function(){
this.parent();
ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.clickSound)
},released:function(){
this.parent();
this.btnYes=ig.game.getEntitiesByType(EntityButtonYes)[0];
this.btnNo=ig.game.getEntitiesByType(EntityButtonNo)[0];

this.tutBox=ig.game.getEntitiesByType(EntityTutBox)[0];
this.btnOpt=ig.game.getEntitiesByType(EntityButtonOptions)[0];
this.btnPlay=ig.game.getEntitiesByType(EntityButtonPlay)[0];
ig.game.tutorial=!1;
ig.global.showAlpha=!1;
this.btnYes.kill();
this.btnNo.kill();
this.tutBox.kill();
this.btnOpt.type=ig.Entity.TYPE.A;
this.btnPlay.type=ig.Entity.TYPE.A;
this.kill()
},leave:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.tut-box").requires("impact.entity","game.entities.buttons.button-no","game.entities.buttons.button-yes","game.entities.buttons.button-close").defines(function(){
EntityTutBox=ig.Entity.extend({
boxIm:new ig.Image("media/graphics/sprites/tut_box.png"),zIndex:3500,init:function(b,c,d){
this.parent(b,c,d);
this.size.x=this.boxIm.width;
this.size.y=this.boxIm.height;
this.animSheet=new ig.AnimationSheet(this.boxIm.path,this.size.x,this.size.y);
this.addAnim("box",1,[0]);
ig.game.spawnEntity(EntityButtonNo,
490,300);
ig.game.spawnEntity(EntityButtonYes,320,300);
ig.game.spawnEntity(EntityButtonClose,590,100)
},draw:function(){
this.parent();
this.ctx=ig.system.context;
this.ctx.save();
this.ctx.fillStyle="#fffe9a";
this.ctx.textAlign="center";
this.ctx.font="40px grobold";
this.ctx.fillText(_STRINGS.Game.Tutorial,480,235);
this.ctx.restore()
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-play").requires("impact.entity","game.entities.control-mode","game.entities.tut-box").defines(function(){
new ig.Timer;
EntityButtonPlay=EntityButton.extend({
type:ig.Entity.TYPE.A,buttonIm:new ig.Image("media/graphics/sprites/button_play(2).png"),buttonOnIm:new ig.Image("media/graphics/sprites/button_play_on(2).png"),zIndex:2500,callOnce:!1,init:function(b,c,d){
this.parent(b,c,d);
this.size.x=this.buttonIm.width;
this.size.y=this.buttonIm.height;
this.animSheet=
new ig.AnimationSheet(this.buttonIm.path,this.size.x,this.size.y);
this.addAnim("idle",1,[0]);
this.size.x=this.buttonOnIm.width;
this.size.y=this.buttonOnIm.height;
this.animSheet=new ig.AnimationSheet(this.buttonOnIm.path,this.size.x,this.size.y);
this.addAnim("buttonOn",1,[0]);
this.currentAnim=this.anims.idle
},clicking:function(){

},clicked:function(){
this.parent();
ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.clickSound)
},released:function(){
this.parent();
ig.global.showAlpha=!0;

this.btnOpt=ig.game.getEntitiesByType(EntityButtonOptions)[0];
this.btnOpt.type=ig.Entity.TYPE.NULL;
ig.game.spawnEntity(EntityTutBox,300,110);
this.type=ig.Entity.TYPE.NULL
},leave:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.settings-box").requires("impact.entity").defines(function(){
EntitySettingsBox=ig.Entity.extend({
boxIm:new ig.Image("media/graphics/sprites/sales_box.png"),baseIm:new ig.Image("media/graphics/sprites/sound_bar_0.png"),iconSoundIm:new ig.Image("media/graphics/sprites/sound_icon.png"),iconMusicIm:new ig.Image("media/graphics/sprites/music_icon.png"),zIndex:6E3,init:function(b,c,d){
this.parent(b,c,d);
this.size.x=this.boxIm.width;
this.size.y=this.boxIm.height;
this.animSheet=new ig.AnimationSheet(this.boxIm.path,
this.size.x,this.size.y);
this.addAnim("box",1,[0]);
ig.game.spawnEntity(EntityMusicKnot,ig.game.musicKnotPos,-800);
ig.game.spawnEntity(EntityMusicBase,405,-800);
ig.game.spawnEntity(EntitySoundBase,405,-800);
ig.game.spawnEntity(EntitySoundKnot,ig.game.soundKnotPos,-800);
this.tweenIn()
},tweenIn:function(){
this.tween({
pos:{
y:50
}
},0.8,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Elastic.EaseOut,delay:0
}).start()
},tweenOut:function(){
this.btnSettings=ig.game.getEntitiesByType(EntityButtonSettings)[0];

this.btnOptions=ig.game.getEntitiesByType(EntityButtonOptions)[0];
this.btnPlay=ig.game.getEntitiesByType(EntityButtonPlay)[0];
this.tween({
pos:{
y:-800
}
},0.8,{
onComplete:function(){
!1==ig.game.optionClicked?this.btnSettings.type=ig.Entity.TYPE.A:(this.btnOptions.type=ig.Entity.TYPE.A,this.btnPlay.type=ig.Entity.TYPE.A,ig.game.showOverlay(["more-games"]));
this.kill()
}.bind(this),easing:ig.Tween.Easing.Elastic.EaseOut,delay:0
}).start()
},draw:function(){
this.parent();
this.ctx=ig.system.context;
this.ctx.save();

this.ctx.fillStyle="#fffe9a";
this.ctx.textAlign="center";
this.ctx.font="35px grobold";
!0==ig.game.optionClicked?this.ctx.fillText(_STRINGS.Game.Settings,480,this.pos.y+0.5*this.size.y-120):this.ctx.fillText(_STRINGS.Game.Pause,480,this.pos.y+0.5*this.size.y-120);
this.ctx.restore();
this.iconSoundIm.draw(this.pos.x-150+0.5*this.size.x,this.pos.y+0.5*this.size.y);
this.baseIm.draw(this.pos.x-80+0.5*this.size.x,this.pos.y+12+0.5*this.size.y);
this.iconMusicIm.draw(this.pos.x-150+0.5*this.size.x,this.pos.y-
80+0.5*this.size.y);
this.baseIm.draw(this.pos.x-80+0.5*this.size.x,this.pos.y-60+0.5*this.size.y)
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.sound-knot").requires("impact.entity").defines(function(){
new ig.Timer;
EntitySoundKnot=ig.Entity.extend({
type:ig.Entity.TYPE.A,knotIm:new ig.Image("media/graphics/sprites/checkbox_on.png"),baseIm:new ig.Image("media/graphics/sprites/sound_bar_1.png"),zIndex:6550,init:function(b,c,d){
this.parent(b,c,d);
this.size.x=this.knotIm.width;
this.size.y=this.knotIm.height;
this.animSheet=new ig.AnimationSheet(this.knotIm.path,this.size.x,this.size.y);
this.addAnim("knot",1,[0]);

this.currentAnim=this.anims.knot;
this.tweenIn()
},tweenIn:function(){
this.tween({
pos:{
y:268
}
},0.8,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Elastic.EaseOut,delay:0
}).start()
},tweenOut:function(){
this.tween({
pos:{
y:-800
}
},0.8,{
onComplete:function(){
this.kill()
}.bind(this),easing:ig.Tween.Easing.Elastic.EaseOut,delay:0
}).start()
},clicking:function(){
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0];
this.pos.x=this.pointer.pos.x;
570<this.pos.x?this.pos.x=570:400>this.pos.x&&(this.pos.x=
400);
ig.game.soundKnotPos=this.pos.x;
ig.game.soundVolumePos=(this.pos.x-400)/170;
ig.soundHandler.sfxPlayer.volume(ig.game.soundVolumePos);
ig.game.soundVolumePos=ig.game.soundVolumePos;
ig.game.storage.set("sound-vol",ig.game.soundVolumePos);
ig.game.soundKnotPos=ig.game.soundKnotPos;
ig.game.storage.set("sound-pos",ig.game.soundKnotPos)
},released:function(){
ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.clickSound)
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.music-knot").requires("impact.entity").defines(function(){
new ig.Timer;
EntityMusicKnot=ig.Entity.extend({
type:ig.Entity.TYPE.A,knotIm:new ig.Image("media/graphics/sprites/checkbox_on.png"),baseIm:new ig.Image("media/graphics/sprites/sound_bar_1.png"),zIndex:6550,init:function(b,c,d){
this.parent(b,c,d);
this.size.x=this.knotIm.width;
this.size.y=this.knotIm.height;
this.animSheet=new ig.AnimationSheet(this.knotIm.path,this.size.x,this.size.y);
this.addAnim("knot",1,[0]);

this.currentAnim=this.anims.knot;
this.tweenIn()
},tweenIn:function(){
this.tween({
pos:{
y:197
}
},0.8,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Elastic.EaseOut,delay:0
}).start()
},tweenOut:function(){
this.tween({
pos:{
y:-800
}
},0.8,{
onComplete:function(){
this.kill()
}.bind(this),easing:ig.Tween.Easing.Elastic.EaseOut,delay:0
}).start()
},clicking:function(){
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0];
this.pos.x=this.pointer.pos.x;
570<this.pos.x?this.pos.x=570:400>this.pos.x&&(this.pos.x=
400);
ig.game.musicKnotPos=this.pos.x;
ig.game.musicVolumePos=(this.pos.x-400)/170;
ig.soundHandler.bgmPlayer.volume(ig.game.musicVolumePos);
ig.game.musicVolumePos=ig.game.musicVolumePos;
ig.game.storage.set("music-vol",ig.game.musicVolumePos);
ig.game.musicKnotPos=ig.game.musicKnotPos;
ig.game.storage.set("music-pos",ig.game.musicKnotPos)
},released:function(){
ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.clickSound)
}
})
});
ig.baked=!0;

ig.module("game.entities.sound-base").requires("impact.entity").defines(function(){
new ig.Timer;
EntitySoundBase=ig.Entity.extend({
type:ig.Entity.TYPE.A,baseIm:new ig.Image("media/graphics/sprites/sound_bar_1.png"),zIndex:6500,init:function(b,c,d){
this.parent(b,c,d);
this.size.x=this.baseIm.width;
this.size.y=this.baseIm.height;
this.tweenIn()
},tweenIn:function(){
this.tween({
pos:{
y:275
}
},0.8,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Elastic.EaseOut,delay:0
}).start()
},tweenOut:function(){
this.tween({
pos:{
y:-800
}
},
0.8,{
onComplete:function(){
this.kill()
}.bind(this),easing:ig.Tween.Easing.Elastic.EaseOut,delay:0
}).start()
},draw:function(){
this.parent();
this.baseIm.draw(405,this.pos.y+0.5*this.size.y-5,0,0,ig.game.soundVolumePos*this.baseIm.width-5,this.baseIm.height)
}
})
});
ig.baked=!0;

ig.module("game.entities.music-base").requires("impact.entity").defines(function(){
new ig.Timer;
EntityMusicBase=ig.Entity.extend({
type:ig.Entity.TYPE.A,baseIm:new ig.Image("media/graphics/sprites/sound_bar_1.png"),baseIm0:new ig.Image("media/graphics/sprites/sound_bar_0.png"),zIndex:6500,init:function(b,c,d){
this.parent(b,c,d);
this.size.x=this.baseIm.width;
this.size.y=this.baseIm.height;
this.tweenIn()
},tweenIn:function(){
this.tween({
pos:{
y:203
}
},0.8,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Elastic.EaseOut,
delay:0
}).start()
},tweenOut:function(){
this.tween({
pos:{
y:-800
}
},0.8,{
onComplete:function(){
this.kill()
}.bind(this),easing:ig.Tween.Easing.Elastic.EaseOut,delay:0
}).start()
},draw:function(){
this.parent();
this.baseIm.draw(405,this.pos.y+0.5*this.size.y-5,0,0,ig.game.musicVolumePos*this.baseIm.width-5,this.baseIm.height)
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-resume").requires("impact.entity").defines(function(){
new ig.Timer;
EntityButtonResume=EntityButton.extend({
type:ig.Entity.TYPE.A,buttonIm:new ig.Image("media/graphics/sprites/button_play.png"),buttonOnIm:new ig.Image("media/graphics/sprites/button_play_on.png"),zIndex:6500,init:function(b,c,d){
this.parent(b,c,d);
this.size.x=this.buttonIm.width;
this.size.y=this.buttonIm.height;
this.animSheet=new ig.AnimationSheet(this.buttonIm.path,this.size.x,this.size.y);
this.addAnim("idle",
1,[0]);
this.size.x=this.buttonOnIm.width;
this.size.y=this.buttonOnIm.height;
this.animSheet=new ig.AnimationSheet(this.buttonOnIm.path,this.size.x,this.size.y);
this.addAnim("buttonOn",1,[0]);
this.currentAnim=this.anims.idle;
this.tweenIn()
},tweenIn:function(){
this.tween({
pos:{
y:350
}
},0.8,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Elastic.EaseOut,delay:0
}).start()
},tweenOut:function(){
this.tween({
pos:{
y:-800
}
},0.8,{
onComplete:function(){
this.kill()
}.bind(this),easing:ig.Tween.Easing.Elastic.EaseOut,
delay:0
}).start()
},clicking:function(){

},clicked:function(){
this.parent();
ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.clickSound);
this.btnRestart=ig.game.getEntitiesByType(EntityButtonRestart)[0];
this.btnHome=ig.game.getEntitiesByType(EntityButtonHome)[0];
this.setBox=ig.game.getEntitiesByType(EntitySettingsBox)[0];
this.mBase=ig.game.getEntitiesByType(EntityMusicBase)[0];
this.sBase=ig.game.getEntitiesByType(EntitySoundBase)[0];
this.mKnot=ig.game.getEntitiesByType(EntityMusicKnot)[0];

this.sKnot=ig.game.getEntitiesByType(EntitySoundKnot)[0];
this.btnNext=ig.game.getEntitiesByType(EntityButtonNextCust)[0];
this.btnGive=ig.game.getEntitiesByType(EntityButtonGiveChange)[0];
ig.global.offFocus=!1;
ig.global.showAlpha=!1;
this.btnRestart.tweenOut();
this.btnHome.tweenOut();
this.setBox.tweenOut();
this.mBase.tweenOut();
this.sBase.tweenOut();
this.mKnot.tweenOut();
this.sKnot.tweenOut();
this.tweenOut();
this.btnGive.type=ig.Entity.TYPE.A;
this.btnNext.type=ig.Entity.TYPE.A;
ig.game.enableClick=!0;

ig.game.enableClickButton=!0
},released:function(){
this.parent()
},leave:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-ok").requires("impact.entity").defines(function(){
new ig.Timer;
EntityButtonOk=EntityButton.extend({
type:ig.Entity.TYPE.A,buttonIm:new ig.Image("media/graphics/sprites/button_ok.png"),buttonOnIm:new ig.Image("media/graphics/sprites/button_ok_on.png"),zIndex:6500,init:function(b,c,d){
this.parent(b,c,d);
this.size.x=this.buttonIm.width;
this.size.y=this.buttonIm.height;
this.animSheet=new ig.AnimationSheet(this.buttonIm.path,this.size.x,this.size.y);
this.addAnim("idle",
1,[0]);
this.size.x=this.buttonOnIm.width;
this.size.y=this.buttonOnIm.height;
this.animSheet=new ig.AnimationSheet(this.buttonOnIm.path,this.size.x,this.size.y);
this.addAnim("buttonOn",1,[0]);
this.currentAnim=this.anims.idle;
this.tweenIn()
},clicking:function(){

},clicked:function(){
this.parent();
ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.clickSound);
this.setBox=ig.game.getEntitiesByType(EntitySettingsBox)[0];
this.baseMusic=ig.game.getEntitiesByType(EntityMusicBase)[0];
this.baseSound=
ig.game.getEntitiesByType(EntitySoundBase)[0];
this.knotMusic=ig.game.getEntitiesByType(EntityMusicKnot)[0];
this.knotSound=ig.game.getEntitiesByType(EntitySoundKnot)[0];
ig.global.showAlpha=!1;
this.setBox.tweenOut();
this.tweenOut();
this.baseMusic.tweenOut();
this.baseSound.tweenOut();
this.knotMusic.tweenOut();
this.knotSound.tweenOut()
},released:function(){
this.parent()
},tweenIn:function(){
this.tween({
pos:{
y:350
}
},0.8,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Elastic.EaseOut,delay:0
}).start()
},
tweenOut:function(){
this.tween({
pos:{
y:-800
}
},0.8,{
onComplete:function(){
this.kill()
}.bind(this),easing:ig.Tween.Easing.Elastic.EaseOut,delay:0
}).start()
},leave:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-options").requires("impact.entity","game.entities.settings-box","game.entities.buttons.sound-knot","game.entities.buttons.music-knot","game.entities.sound-base","game.entities.music-base","game.entities.buttons.button-resume","game.entities.buttons.button-ok").defines(function(){
new ig.Timer;
EntityButtonOptions=EntityButton.extend({
type:ig.Entity.TYPE.A,buttonIm:new ig.Image("media/graphics/sprites/button_options.png"),buttonOnIm:new ig.Image("media/graphics/sprites/button_options_on.png"),
zIndex:2500,callOnce:!1,init:function(b,c,d){
this.parent(b,c,d);
this.size.x=this.buttonIm.width;
this.size.y=this.buttonIm.height;
this.animSheet=new ig.AnimationSheet(this.buttonIm.path,this.size.x,this.size.y);
this.addAnim("idle",1,[0]);
this.size.x=this.buttonOnIm.width;
this.size.y=this.buttonOnIm.height;
this.animSheet=new ig.AnimationSheet(this.buttonOnIm.path,this.size.x,this.size.y);
this.addAnim("buttonOn",1,[0]);
this.currentAnim=this.anims.idle
},clicking:function(){

},clicked:function(){
this.parent();

ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.clickSound)
},released:function(){
this.parent();
ig.game.optionClicked=!0;
ig.global.showAlpha=!0;
ig.game.hideOverlay(["more-games"]);
this.btnPlay=ig.game.getEntitiesByType(EntityButtonPlay)[0];
this.type=this.btnPlay.type=ig.Entity.TYPE.NULL;
ig.game.spawnEntity(EntitySettingsBox,250,-800);
ig.game.spawnEntity(EntityButtonOk,435,-800)
},leave:function(){
this.parent()
},draw:function(){
this.parent();
!0==ig.global.showAlpha&&(this.alpha=0.6,
ig.system.clear("rgba(0, 0, 0, "+this.alpha+")"))
}
})
});
ig.baked=!0;

ig.module("game.levels.menu-game").requires("impact.image","game.entities.background","game.entities.title","game.entities.buttons.button-more-games","game.entities.buttons.button-play","game.entities.buttons.button-options","game.entities.pointer").defines(function(){
LevelMenuGame={
entities:[{
type:"EntityBackground",x:0,y:0
},{
type:"EntityTitle",x:264,y:28
},{
type:"EntityButtonMoreGames",x:372,y:472
},{
type:"EntityButtonPlay",x:396,y:344
},{
type:"EntityButtonOptions",x:396,y:408
},{
type:"EntityPointer",
x:0,y:0
}],layer:[]
}
});
ig.baked=!0;
ig.module("game.entities.gameboard-frame").requires("impact.entity").defines(function(){
EntityGameboardFrame=ig.Entity.extend({
frameIm:new ig.Image("media/graphics/sprites/gameboard_frame.png"),init:function(b,c,d){
this.parent(b,c,d);
this.size.x=this.frameIm.width;
this.size.y=this.frameIm.height;
this.animSheet=new ig.AnimationSheet(this.frameIm.path,this.size.x,this.size.y);
this.addAnim("frame",1,[0])
},update:function(){
this.parent();
ig.game.sortEntitiesDeferred()
}
})
});

ig.baked=!0;
ig.module("game.levels.mode-game").requires("impact.image","game.entities.background","game.entities.gameboard-frame","game.entities.control-mode","game.entities.pointer").defines(function(){
LevelModeGame={
entities:[{
type:"EntityBackground",x:0,y:0
},{
type:"EntityGameboardFrame",x:0,y:0
},{
type:"EntityControlMode",x:0,y:0
},{
type:"EntityPointer",x:0,y:0
}],layer:[]
}
});
ig.baked=!0;

ig.module("game.entities.customer").requires("impact.entity").defines(function(){
EntityCustomer=ig.Entity.extend({
custIm1:new ig.Image("media/graphics/sprites/customer_1.png"),custIm2:new ig.Image("media/graphics/sprites/customer_2.png"),custIm3:new ig.Image("media/graphics/sprites/customer_3.png"),custIm4:new ig.Image("media/graphics/sprites/customer_4.png"),custIm5:new ig.Image("media/graphics/sprites/customer_5.png"),custIm6:new ig.Image("media/graphics/sprites/customer_6.png"),zIndex:3500,animNumber:0,
init:function(b,c,d){
this.parent(b,c,d);
this.size.x=this.custIm1.width/3;
this.size.y=this.custIm1.height;
this.animSheet=new ig.AnimationSheet(this.custIm1.path,this.size.x,this.size.y);
this.addAnim("happy1",1,[0]);
this.addAnim("normal1",1,[1]);
this.addAnim("sad1",1,[2]);
this.size.x=this.custIm2.width/3;
this.size.y=this.custIm2.height;
this.animSheet=new ig.AnimationSheet(this.custIm2.path,this.size.x,this.size.y);
this.addAnim("happy2",1,[0]);
this.addAnim("normal2",1,[1]);
this.addAnim("sad2",1,[2]);

this.size.x=this.custIm3.width/3;
this.size.y=this.custIm3.height;
this.animSheet=new ig.AnimationSheet(this.custIm3.path,this.size.x,this.size.y);
this.addAnim("happy3",1,[0]);
this.addAnim("normal3",1,[1]);
this.addAnim("sad3",1,[2]);
this.size.x=this.custIm4.width/3;
this.size.y=this.custIm4.height;
this.animSheet=new ig.AnimationSheet(this.custIm4.path,this.size.x,this.size.y);
this.addAnim("happy4",1,[0]);
this.addAnim("normal4",1,[1]);
this.addAnim("sad4",1,[2]);
this.size.x=this.custIm5.width/3;
this.size.y=
this.custIm5.height;
this.animSheet=new ig.AnimationSheet(this.custIm5.path,this.size.x,this.size.y);
this.addAnim("happy5",1,[0]);
this.addAnim("normal5",1,[1]);
this.addAnim("sad5",1,[2]);
this.size.x=this.custIm6.width/3;
this.size.y=this.custIm6.height;
this.animSheet=new ig.AnimationSheet(this.custIm6.path,this.size.x,this.size.y);
this.addAnim("happy6",1,[0]);
this.addAnim("normal6",1,[1]);
this.addAnim("sad6",1,[2]);
this.animNumber=Math.floor(6*Math.random()+1);
!0==ig.game.tutorial?this.customerAnimCorrect(this.animNumber):
this.customerAnim(this.animNumber)
},customerAnim:function(b){
this.currentAnim=this.anims["normal"+b]
},customerAnimIncorrect:function(b){
this.currentAnim=this.anims["sad"+b]
},customerAnimCorrect:function(b){
this.currentAnim=this.anims["happy"+b]
}
})
});
ig.baked=!0;

ig.module("game.entities.item-box").requires("impact.entity").defines(function(){
EntityItemBox=ig.Entity.extend({
boxIm:new ig.Image("media/graphics/sprites/item_box.png"),itemImages:[new ig.Image("media/graphics/sprites/item_1_burger.png"),new ig.Image("media/graphics/sprites/item_2_fries.png"),new ig.Image("media/graphics/sprites/item_3_chocolate.png"),new ig.Image("media/graphics/sprites/item_4_cupcake.png"),new ig.Image("media/graphics/sprites/item_5_candy.png"),new ig.Image("media/graphics/sprites/item_6_lollipop.png"),
new ig.Image("media/graphics/sprites/item_7_cookies.png"),new ig.Image("media/graphics/sprites/item_8_chips.png"),new ig.Image("media/graphics/sprites/item_9_ice_cream.png"),new ig.Image("media/graphics/sprites/item_10_basketball.png"),new ig.Image("media/graphics/sprites/item_11_soccerball.png"),new ig.Image("media/graphics/sprites/item_12_tennis_racket.png"),new ig.Image("media/graphics/sprites/item_13_book.png"),new ig.Image("media/graphics/sprites/item_14_pen.png"),new ig.Image("media/graphics/sprites/item_15_pencil.png"),
new ig.Image("media/graphics/sprites/item_16_eraser.png"),new ig.Image("media/graphics/sprites/item_17_ruler.png"),new ig.Image("media/graphics/sprites/item_18_bag.png"),new ig.Image("media/graphics/sprites/item_19_teddy_bear.png"),new ig.Image("media/graphics/sprites/item_20_toy_car.png")],zIndex:3500,init:function(b,c,d){
this.parent(b,c,d);
this.size.x=this.boxIm.width;
this.size.y=this.boxIm.height;
this.animSheet=new ig.AnimationSheet(this.boxIm.path,this.size.x,this.size.y);
this.addAnim("box",1,
[0]);
ig.game.itemNumber=Math.floor(19*Math.random())
},draw:function(){
this.parent();
this.ctx=ig.system.context;
this.ctx.fillStyle="#800080";
this.ctx.textAlign="center";
this.ctx.font="20px grobold";
this.ctx.fillText(_STRINGS.Game.currency+ig.game.price,this.pos.x+0.5*this.size.x,this.pos.y+0.5*this.size.y+90);
switch(ig.game.itemNumber){
case 0:this.itemImages[0].draw(this.pos.x+80,this.pos.y+35);
this.ctx.fillText(_STRINGS.Game.itemList1[0],this.pos.x+0.5*this.size.x,this.pos.y+0.5*this.size.y-80);
break;

case 1:this.itemImages[1].draw(this.pos.x+110,this.pos.y+35);
this.ctx.fillText(_STRINGS.Game.itemList1[1],this.pos.x+0.5*this.size.x,this.pos.y+0.5*this.size.y-80);
break;
case 2:this.itemImages[2].draw(this.pos.x+110,this.pos.y+35);
this.ctx.fillText(_STRINGS.Game.itemList1[2],this.pos.x+0.5*this.size.x,this.pos.y+0.5*this.size.y-80);
break;
case 3:this.itemImages[3].draw(this.pos.x+110,this.pos.y+35);
this.ctx.fillText(_STRINGS.Game.itemList1[3],this.pos.x+0.5*this.size.x,this.pos.y+0.5*this.size.y-80);

break;
case 4:this.itemImages[4].draw(this.pos.x+80,this.pos.y+35);
this.ctx.fillText(_STRINGS.Game.itemList1[4],this.pos.x+0.5*this.size.x,this.pos.y+0.5*this.size.y-80);
break;
case 5:this.itemImages[5].draw(this.pos.x+110,this.pos.y+35);
this.ctx.fillText(_STRINGS.Game.itemList1[5],this.pos.x+0.5*this.size.x,this.pos.y+0.5*this.size.y-80);
break;
case 6:this.itemImages[6].draw(this.pos.x+100,this.pos.y+45);
this.ctx.fillText(_STRINGS.Game.itemList1[6],this.pos.x+0.5*this.size.x,this.pos.y+0.5*this.size.y-
80);
break;
case 7:this.itemImages[7].draw(this.pos.x+100,this.pos.y+35);
this.ctx.fillText(_STRINGS.Game.itemList1[7],this.pos.x+0.5*this.size.x,this.pos.y+0.5*this.size.y-80);
break;
case 8:this.itemImages[8].draw(this.pos.x+120,this.pos.y+45);
this.ctx.fillText(_STRINGS.Game.itemList1[8],this.pos.x+0.5*this.size.x,this.pos.y+0.5*this.size.y-80);
break;
case 9:this.itemImages[9].draw(this.pos.x+100,this.pos.y+40);
this.ctx.fillText(_STRINGS.Game.itemList1[9],this.pos.x+0.5*this.size.x,this.pos.y+0.5*this.size.y-
80);
break;
case 10:this.itemImages[10].draw(this.pos.x+100,this.pos.y+40);
this.ctx.fillText(_STRINGS.Game.itemList1[10],this.pos.x+0.5*this.size.x,this.pos.y+0.5*this.size.y-80);
break;
case 11:this.itemImages[11].draw(this.pos.x+120,this.pos.y+40);
this.ctx.fillText(_STRINGS.Game.itemList1[11],this.pos.x+0.5*this.size.x,this.pos.y+0.5*this.size.y-80);
break;
case 12:this.itemImages[12].draw(this.pos.x+110,this.pos.y+45);
this.ctx.fillText(_STRINGS.Game.itemList1[12],this.pos.x+0.5*this.size.x,this.pos.y+
0.5*this.size.y-80);
break;
case 13:this.itemImages[13].draw(this.pos.x+130,this.pos.y+45);
this.ctx.fillText(_STRINGS.Game.itemList1[13],this.pos.x+0.5*this.size.x,this.pos.y+0.5*this.size.y-80);
break;
case 14:this.itemImages[14].draw(this.pos.x+130,this.pos.y+40);
this.ctx.fillText(_STRINGS.Game.itemList1[14],this.pos.x+0.5*this.size.x,this.pos.y+0.5*this.size.y-80);
break;
case 15:this.itemImages[15].draw(this.pos.x+120,this.pos.y+55);
this.ctx.fillText(_STRINGS.Game.itemList1[15],this.pos.x+0.5*this.size.x,
this.pos.y+0.5*this.size.y-80);
break;
case 16:this.itemImages[16].draw(this.pos.x+120,this.pos.y+40);
this.ctx.fillText(_STRINGS.Game.itemList1[16],this.pos.x+0.5*this.size.x,this.pos.y+0.5*this.size.y-80);
break;
case 17:this.itemImages[17].draw(this.pos.x+120,this.pos.y+45);
this.ctx.fillText(_STRINGS.Game.itemList1[17],this.pos.x+0.5*this.size.x,this.pos.y+0.5*this.size.y-80);
break;
case 18:this.itemImages[18].draw(this.pos.x+110,this.pos.y+45);
this.ctx.fillText(_STRINGS.Game.itemList1[18],this.pos.x+
0.5*this.size.x,this.pos.y+0.5*this.size.y-80);
break;
case 19:this.itemImages[19].draw(this.pos.x+90,this.pos.y+55),this.ctx.fillText(_STRINGS.Game.itemList1[19],this.pos.x+0.5*this.size.x,this.pos.y+0.5*this.size.y-80)
}
}
})
});
ig.baked=!0;

ig.module("game.entities.sales-box").requires("impact.entity").defines(function(){
EntitySalesBox=ig.Entity.extend({
boxIm:new ig.Image("media/graphics/sprites/sales_box.png"),moneyIm1:new ig.Image("media/graphics/sprites/money_1.png"),moneyIm2:new ig.Image("media/graphics/sprites/money_5.png"),moneyIm3:new ig.Image("media/graphics/sprites/money_10.png"),moneyIm4:new ig.Image("media/graphics/sprites/money_50.png"),moneyIm5:new ig.Image("media/graphics/sprites/money_0,01.png"),moneyIm6:new ig.Image("media/graphics/sprites/money_0,05.png"),
moneyIm7:new ig.Image("media/graphics/sprites/money_0,10.png"),moneyIm8:new ig.Image("media/graphics/sprites/money_0,25.png"),zIndex:3500,init:function(b,c,d){
this.parent(b,c,d);
this.size.x=this.boxIm.width;
this.size.y=this.boxIm.height;
this.animSheet=new ig.AnimationSheet(this.boxIm.path,this.size.x,this.size.y);
this.addAnim("box",1,[0])
},draw:function(){
this.parent();
this.ctx=ig.system.context;
this.moneyIm1.draw(490,90);
this.moneyIm2.draw(590,90);
this.moneyIm3.draw(690,90);
this.moneyIm4.draw(790,
90);
this.moneyIm5.draw(495,250);
this.moneyIm6.draw(595,250);
this.moneyIm7.draw(695,250);
this.moneyIm8.draw(795,250);
this.ctx.save();
this.ctx.fillStyle="#fffe9a";
this.ctx.textAlign="center";
this.ctx.font="14px grobold";
for(var b=1;
4>=b;
b++)this.ctx.fillText(_STRINGS.Game.moneyList[b-1],425+100*b,165);
for(b=1;
4>=b;
b++)this.ctx.fillText(_STRINGS.Game.moneyList[b+3],425+100*b,335);
this.ctx.restore()
}
})
});
ig.baked=!0;

ig.module("game.entities.dialog-box").requires("impact.entity").defines(function(){
EntityDialogBox=ig.Entity.extend({
boxIm:new ig.Image("media/graphics/sprites/dialog_box.png"),zIndex:3500,delayTime:!1,TimerDuration:2,init:function(b,c,d){
this.parent(b,c,d);
this.size.x=this.boxIm.width;
this.size.y=this.boxIm.height;
this.animSheet=new ig.AnimationSheet(this.boxIm.path,this.size.x,this.size.y);
this.addAnim("box",1,[0])
},update:function(){
this.parent();
this.delayTime&&0<this.delayTime.delta()&&(this.delayTime=
!1,ig.game.tutorialValue=9)
},draw:function(){
this.parent();
this.control=ig.game.getEntitiesByType(EntityControlGame)[0];
this.hand=ig.game.getEntitiesByType(EntityHand)[0];
this.btnGiveChange=ig.game.getEntitiesByType(EntityButtonGiveChange)[0];
this.btnSkip=ig.game.getEntitiesByType(EntityButtonNextCust)[0];
if(!0==ig.game.tutorial)if(this.btnGiveChange.type=ig.Entity.TYPE.NULL,this.btnSkip.type=ig.Entity.TYPE.NULL,9==ig.game.tutorialValue){
ig.game.hintOn=!0;
ig.global.offFocus||(this.btnGiveChange.type=
ig.Entity.TYPE.A);
this.control.type=ig.Entity.TYPE.NULL;
var b=_STRINGS.Game.dialog1+_STRINGS.Game.itemList[ig.game.itemNumber]+" "+(_STRINGS.Game.dialog3+ig.game.price)+". "+(_STRINGS.Game.dialog4+ig.game.haveMoney)+". "+(_STRINGS.Game.dialog5+ig.game.changes)
}else 10==ig.game.tutorialValue?!0==ig.game.correct?(b=_STRINGS.Tutorial.Correct,this.control.type=ig.Entity.TYPE.A,ig.game.enableClickButton=!0):(b=_STRINGS.Tutorial.Wrong,this.wrongTimer()):b=_STRINGS.Tutorial.Text[ig.game.tutorialValue];
else b=
!0==ig.game.amountOn?_STRINGS.Game.dialog1+_STRINGS.Game.itemList[ig.game.itemNumber]+" "+(_STRINGS.Game.dialog3+ig.game.price)+". "+(_STRINGS.Game.dialog4+ig.game.haveMoney)+". "+(_STRINGS.Game.dialog5+ig.game.changes):_STRINGS.Game.dialog1+_STRINGS.Game.itemList[ig.game.itemNumber]+" "+(_STRINGS.Game.dialog3+ig.game.price)+". "+(_STRINGS.Game.dialog4+ig.game.haveMoney)+". ";
var c=new ig.Textwrapper(16,"grobold"),b=c.wrapText(b,190);
ig.system.context.fillStyle="#800080";
ig.system.context.textAlign=
"left";
c.drawTextList(b,this.pos.x+20,this.pos.y+40)
},wrongTimer:function(){
this.delayTime||(this.delayTime=new ig.Timer(this.TimerDuration))
}
})
});
ig.baked=!0;

ig.module("game.entities.hint-box").requires("impact.entity").defines(function(){
EntityHintBox=ig.Entity.extend({
boxIm:new ig.Image("media/graphics/sprites/dialog_box_small.png"),zIndex:4E3,init:function(b,c,d){
this.parent(b,c,d)
},ready:function(){
this.btnNextCust=ig.game.getEntitiesByType(EntityButtonNextCust)[0]
},draw:function(){
this.parent();
this.ctx=ig.system.context;
this.ctx.save();
this.ctx.fillStyle="#FF0000";
this.ctx.textAlign="center";
this.ctx.font="14px grobold";
!0==ig.game.showHint&&(!0==
ig.game.easyOn?(ig.game.firstDigit=(""+ig.game.changes).substr(0,1),4<ig.game.firstDigit&&6>ig.game.firstDigit?(this.boxIm.draw(640,165),this.ctx.fillText("1",652,181)):5<ig.game.firstDigit?(this.boxIm.draw(640,165),this.ctx.fillText("1",652,181),this.boxIm.draw(540,165),this.ctx.fillText(ig.game.firstDigit-5,552,181)):(this.boxIm.draw(540,165),this.ctx.fillText(ig.game.firstDigit,552,181))):!0==ig.game.mediumOn?(this.boxIm.draw(740,165),ig.game.firstDigit=(""+ig.game.changes).substr(0,1),this.ctx.fillText(ig.game.firstDigit,
752,181),ig.game.fourthDigit=(""+ig.game.changes).substr(4,1),4<ig.game.fourthDigit&&6>ig.game.fourthDigit?(this.boxIm.draw(640,335),this.ctx.fillText("1",652,351)):5<ig.game.fourthDigit?(this.boxIm.draw(640,335),this.ctx.fillText("1",652,351),this.boxIm.draw(540,335),this.ctx.fillText(ig.game.fourthDigit-5,552,351)):0!=ig.game.fourthDigit&&(this.boxIm.draw(540,335),this.ctx.fillText(ig.game.fourthDigit,552,351)),ig.game.thirdDigit=(""+ig.game.changes).substr(3,1),4<ig.game.thirdDigit&&6>ig.game.thirdDigit?
(this.boxIm.draw(840,335),this.ctx.fillText("2",852,351)):5<ig.game.thirdDigit?(this.boxIm.draw(840,335),this.ctx.fillText("2",852,351),this.boxIm.draw(740,335),this.ctx.fillText(ig.game.thirdDigit-5,752,351)):0!=ig.game.thirdDigit&&(this.boxIm.draw(740,335),this.ctx.fillText(ig.game.thirdDigit,752,351)),ig.game.secondDigit=(""+ig.game.changes).substr(1,1),4<ig.game.secondDigit&&6>ig.game.secondDigit?(this.boxIm.draw(640,165),this.ctx.fillText("1",652,181)):5<ig.game.secondDigit?(this.boxIm.draw(640,
165),this.ctx.fillText("1",652,181),this.boxIm.draw(540,165),this.ctx.fillText(ig.game.secondDigit-5,552,181)):0!=ig.game.secondDigit&&(this.boxIm.draw(540,165),this.ctx.fillText(ig.game.secondDigit,552,181))):!0==ig.game.hardOn&&(this.boxIm.draw(840,165),ig.game.firstDigit=(""+ig.game.changes).substr(0,1),this.ctx.fillText(ig.game.firstDigit,852,181),ig.game.secondDigit=(""+ig.game.changes).substr(1,1),0!=ig.game.secondDigit&&(this.boxIm.draw(740,165),this.ctx.fillText(ig.game.secondDigit,752,181)),
ig.game.fifthDigit=(""+ig.game.changes).substr(5,1),4<ig.game.fifthDigit&&6>ig.game.fifthDigit?(this.boxIm.draw(640,335),this.ctx.fillText("1",652,351)):5<ig.game.fifthDigit?(this.boxIm.draw(640,335),this.ctx.fillText("1",652,351),this.boxIm.draw(540,335),this.ctx.fillText(ig.game.fifthDigit-5,552,351)):0!=ig.game.fifthDigit&&(this.boxIm.draw(540,335),this.ctx.fillText(ig.game.fifthDigit,552,351)),ig.game.fourthDigit=(""+ig.game.changes).substr(4,1),4<ig.game.fourthDigit&&6>ig.game.fourthDigit?(this.boxIm.draw(840,
335),this.ctx.fillText("2",852,351)):5<ig.game.fourthDigit?(this.boxIm.draw(840,335),this.ctx.fillText("2",852,351),this.boxIm.draw(740,335),this.ctx.fillText(ig.game.fourthDigit-5,752,351)):0!=ig.game.fourthDigit&&(this.boxIm.draw(740,335),this.ctx.fillText(ig.game.fourthDigit,752,351)),ig.game.thirdDigit=(""+ig.game.changes).substr(2,1),4<ig.game.thirdDigit&&6>ig.game.thirdDigit?(this.boxIm.draw(640,165),this.ctx.fillText("1",652,181)):5<ig.game.thirdDigit?(this.boxIm.draw(640,165),this.ctx.fillText("1",
652,181),this.boxIm.draw(540,165),this.ctx.fillText(ig.game.thirdDigit-5,552,181)):0!=ig.game.thirdDigit&&(this.boxIm.draw(540,165),this.ctx.fillText(ig.game.thirdDigit,552,181))));
this.ctx.restore()
}
})
});
ig.baked=!0;

ig.module("game.entities.amount-box").requires("impact.entity").defines(function(){
EntityAmountBox=ig.Entity.extend({
boxIm:new ig.Image("media/graphics/sprites/amount_box.png"),zIndex:4050,boxID:"",init:function(b,c,d){
this.parent(b,c,d);
this.size.x=this.boxIm.width;
this.size.y=this.boxIm.height;
this.animSheet=new ig.AnimationSheet(this.boxIm.path,this.size.x,this.size.y);
this.addAnim("box",1,[0])
},draw:function(){
this.parent();
this.ctx=ig.system.context;
this.ctx.fillStyle="#fffe9a";
this.ctx.textAlign=
"center";
this.ctx.font="20px grobold";
this.ctx.fillText(ig.game.amount[this.boxID-1],this.pos.x+25,this.pos.y+33)
}
})
});
ig.baked=!0;

ig.module("game.entities.sales-ui").requires("impact.entity").defines(function(){
EntitySalesUi=ig.Entity.extend({
boxIm:new ig.Image("media/graphics/sprites/sales_ui.png"),zIndex:3500,init:function(b,c,d){
this.parent(b,c,d);
this.size.x=this.boxIm.width;
this.size.y=this.boxIm.height;
this.animSheet=new ig.AnimationSheet(this.boxIm.path,this.size.x,this.size.y);
this.addAnim("box",1,[0])
},draw:function(){
this.parent();
this.ctx=ig.system.context;
this.ctx.fillStyle="#fffe9a";
this.ctx.textAlign="center";

this.ctx.font="25px grobold";
this.ctx.fillText(ig.game.correctCount,this.pos.x+47+0.5*this.size.x,this.pos.y+8+0.5*this.size.y)
}
})
});
ig.baked=!0;

ig.module("game.entities.time-bar").requires("impact.entity").defines(function(){
EntityTimeBar=ig.Entity.extend({
timeBarFrame:new ig.Image("media/graphics/sprites/timer_ui_0.png"),timeBarFill:new ig.Image("media/graphics/sprites/timer_ui_1.png"),zIndex:2500,addTime:0,startTimer:!1,timerStarted:!1,timer:new ig.Timer,init:function(b,c,d){
this.parent(b,c,d);
this.timer.set(0);
this.timer.pause();
ig.global.canPause=!0;
ig.global.offFocus=!1;
!1==ig.game.tutorial&&(this.startTimer=!0)
},update:function(){
this.parent();

ig.global.offFocus?this.timer.pause():!ig.global.offFocus&&this.timerStarted&&this.timer.unpause();
this.startTimer&&(this.timer.unpause(),this.startTimer=!1,this.timerStarted=!0,ig.global.canPause=!0);
!0==ig.game.easyOn?(this.timeRemain=70+this.addTime-Math.abs(this.timer.delta()),20>this.timeRemain&&(ig.global.dead=!0,console.log("game over"))):!0==ig.game.mediumOn?(this.timeRemain=70+this.addTime-Math.abs(this.timer.delta()),14>this.timeRemain&&(ig.global.dead=!0,console.log("game over"))):!0==
ig.game.hardOn&&(this.timeRemain=70+this.addTime-Math.abs(this.timer.delta()),8>this.timeRemain&&(ig.global.dead=!0,console.log("game over")));
ig.global.dead&&(ig.game.director.loadLevel(4),this.timer.reset())
},draw:function(){
this.parent();
this.timeBarFrame.draw(this.pos.x,this.pos.y,0,0,this.timeBarFrame.width,this.timeBarFrame.height);
!0==ig.game.easyOn?this.timeBarFill.draw(this.pos.x,this.pos.y,0,0,this.timeRemain/70*this.timeBarFill.width,this.timeBarFill.height):!0==ig.game.mediumOn?this.timeBarFill.draw(this.pos.x,
this.pos.y,0,0,this.timeRemain/50*this.timeBarFill.width,this.timeBarFill.height):!0==ig.game.hardOn&&this.timeBarFill.draw(this.pos.x,this.pos.y,0,0,this.timeRemain/30*this.timeBarFill.width,this.timeBarFill.height)
}
})
});
ig.baked=!0;

ig.module("game.entities.hand").requires("impact.entity").defines(function(){
EntityHand=ig.Entity.extend({
handIm:new ig.Image("media/graphics/sprites/hand.png"),zIndex:4500,init:function(b,c,d){
this.parent(b,c,d);
this.size.x=this.handIm.width/3;
this.size.y=this.handIm.height;
this.animSheet=new ig.AnimationSheet(this.handIm.path,this.size.x,this.size.y);
this.addAnim("hand",0.2,[0]);
this.addAnim("hand1",0.2,[0,1,2]);
this.currentAnim=null
},ready:function(){
this.btnSkip=ig.game.getEntitiesByType(EntityButtonNextCust)[0]
},
update:function(){
this.parent();
switch(ig.game.tutorialValue){
case 2:this.currentAnim=this.anims.hand;
break;
case 3:this.moveToTimer();
this.currentAnim.flip.x=90;
this.currentAnim.angle=180;
break;
case 4:this.moveToSalesBox();
this.currentAnim.flip.x=0;
this.currentAnim.angle=90;
break;
case 5:this.moveToMoneyBox();
this.currentAnim.angle=0;
break;
case 7:this.currentAnim=this.anims.hand1;
this.moveToSkip();
break;
case 8:this.currentAnim=null
}
},moveToTimer:function(){
this.tween({
pos:{
x:170,y:450
}
},0.8,{
onComplete:function(){

}.bind(this),
easing:ig.Tween.Easing.Elastic.EaseOut,delay:0
}).start()
},moveToSalesBox:function(){
this.tween({
pos:{
x:680,y:455
}
},0.8,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Elastic.EaseOut,delay:0
}).start()
},moveToMoneyBox:function(){
this.tween({
pos:{
x:870,y:260
}
},0.8,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Elastic.EaseOut,delay:0
}).start()
},moveToSkip:function(){
this.tween({
pos:{
x:400,y:110
}
},0.8,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Elastic.EaseOut,delay:0
}).start()
}
})
});

ig.baked=!0;

ig.module("game.entities.star").requires("impact.entity").defines(function(){
new ig.Timer;
EntityStar=ig.Entity.extend({
type:ig.Entity.TYPE.A,starIm:new ig.Image("media/graphics/sprites/star.png"),zIndex:5800,txtSz:60,scale:{
x:0,y:0
},init:function(b,c,d){
this.parent(b,c,d);
this.size.x=this.starIm.width;
this.size.y=this.starIm.height;
this._offset.x=0.5*this.starIm.width;
this._offset.y=0.5*this.starIm.height;
this.animSheet=new ig.AnimationSheet(this.starIm.path,this.size.x,this.size.y);
this.addAnim("star",1,
[0]);
this.tweenIn();
!0==ig.game.correct?(ig.game.correctCount+=1,ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.correctSound)):(ig.game.correctCount+=0,ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.wrongSound))
},update:function(){
this.parent();
this.setScale(this.scale.x,this.scale.y)
},tweenIn:function(){
var b=this.tween({
scale:{
x:1.5,y:1.5
}
},0.2,{
easing:ig.Tween.Easing.Quintic.EaseIn,onComplete:function(){

}.bind(this)
}),c=this.tween({
scale:{
x:1,y:1
}
},0.2,{
easing:ig.Tween.Easing.Quadratic.EaseOut
}),
d=this.tween({
scale:{
x:1.2,y:1.2
}
},0.2,{
easing:ig.Tween.Easing.Quadratic.EaseOut
});
b.chain(c);
c.chain(d);
d.chain(c);
b.start()
},draw:function(){
this.parent();
this.ctx=ig.system.context;
this.ctx.save();
this.ctx.strokeStyle="#ffffff";
this.ctx.textAlign="center";
this.ctx.font=this.txtSz*this.scale.x+"px grobold";
this.ctx.lineWidth=1;
!0==ig.game.correct?(this.ctx.fillStyle="#32CD32",this.ctx.fillText(_STRINGS.Game.Correct,this.pos.x+0.5*this.size.x,this.pos.y+0.5*this.size.y-10),this.ctx.strokeText(_STRINGS.Game.Correct,
this.pos.x+0.5*this.size.x,this.pos.y+0.5*this.size.y-10),this.currentAnim=this.anims.star):(this.ctx.fillStyle="#FF0000",this.ctx.fillText(_STRINGS.Game.Incorrect,this.pos.x+0.5*this.size.x,this.pos.y+0.5*this.size.y-10),this.ctx.strokeText(_STRINGS.Game.Incorrect,this.pos.x+0.5*this.size.x,this.pos.y+0.5*this.size.y-10),this.currentAnim=null);
this.ctx.restore()
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-give-change").requires("impact.entity","game.entities.star").defines(function(){
new ig.Timer;
new ig.Timer;
EntityButtonGiveChange=EntityButton.extend({
type:ig.Entity.TYPE.A,buttonIm:new ig.Image("media/graphics/sprites/button_give_change.png"),buttonOnIm:new ig.Image("media/graphics/sprites/button_give_change_on.png"),zIndex:4E3,delayTime:!1,delayTime1:!1,delayTime2:!1,callOnce:!1,TimerDuration:1,init:function(b,c,d){
this.parent(b,c,d);
this.size.x=this.buttonIm.width;

this.size.y=this.buttonIm.height;
this.animSheet=new ig.AnimationSheet(this.buttonIm.path,this.size.x,this.size.y);
this.addAnim("idle",1,[0]);
this.size.x=this.buttonOnIm.width;
this.size.y=this.buttonOnIm.height;
this.animSheet=new ig.AnimationSheet(this.buttonOnIm.path,this.size.x,this.size.y);
this.addAnim("buttonOn",1,[0]);
this.currentAnim=this.anims.idle
},ready:function(){
this.btnSkip=ig.game.getEntitiesByType(EntityButtonNextCust)[0];
this.time=ig.game.getEntitiesByType(EntityTimeBar)[0]
},update:function(){
this.parent();

if(this.delayTime&&0<this.delayTime.delta())if(this.delayTime=!1,!0==ig.game.tutorial)this.btnSkip=this.type=ig.Entity.TYPE.NULL,ig.game.correct=!1,this.star.kill(),ig.game.tutorialValue=11;
else{
!1==ig.global.offFocus&&(this.type=ig.Entity.TYPE.A);
ig.game.correct=!1;
this.star.kill();
!0==ig.game.easyOn?(this.btnNextCust.roundedValue=Math.floor(9*Math.random()+1),this.btnNextCust.roundedValue1=Math.floor(8*Math.random()+1)):!0==ig.game.mediumOn?(this.btnNextCust.roundedValue=20*Math.random()+10,this.btnNextCust.roundedValue1=
10*Math.random()+10):!0==ig.game.hardOn&&(this.btnNextCust.roundedValue=400*Math.random()+100,this.btnNextCust.roundedValue1=200*Math.random()+100);
var b=this.btnNextCust.roundedValue,c=this.btnNextCust.roundedValue1;
!0==ig.game.easyOn?(ig.game.price=this.btnNextCust.roundedValue,ig.game.haveMoney=b+c,ig.game.changes=b+c-this.btnNextCust.roundedValue):(ig.game.price=this.btnNextCust.roundedValue.toFixed(2),ig.game.haveMoney=(b+c).toFixed(2),ig.game.changes=(b+c-this.btnNextCust.roundedValue).toFixed(2));

this.customer.animNumber=Math.floor(6*Math.random()+1);
this.customer.customerAnim(this.customer.animNumber);
ig.game.itemNumber=Math.floor(19*Math.random())
}this.delayTime2&&0<this.delayTime2.delta()&&(this.delayTime2=!1,!1==ig.global.offFocus&&(this.type=ig.Entity.TYPE.A),this.star.kill());
this.delayTime1&&0<this.delayTime1.delta()&&(this.delayTime1=!1,this.customer.customerAnim(this.customer.animNumber))
},clicking:function(){

},clicked:function(){
this.parent();
ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.clickSound1)
},
released:function(){
this.parent();
this.btnNextCust=ig.game.getEntitiesByType(EntityButtonNextCust)[0];
this.customer=ig.game.getEntitiesByType(EntityCustomer)[0];
if(!0==ig.game.tutorial)if(ig.game.changes==ig.game.totalMoney){
ig.game.totalOwnedMoney+=this.btnNextCust.roundedValue;
ig.game.correct=!0;
ig.game.totalMoney=0;
ig.game.amount[0]=0;
ig.game.amount[1]=0;
ig.game.amount[2]=0;
ig.game.amount[3]=0;
ig.game.amount[4]=0;
ig.game.amount[5]=0;
ig.game.amount[6]=0;
ig.game.amount[7]=0;
ig.game.moneyValue1=0;

ig.game.moneyValue2=0;
ig.game.moneyValue3=0;
ig.game.moneyValue4=0;
ig.game.moneyValue5=0;
ig.game.moneyValue6=0;
ig.game.moneyValue7=0;
ig.game.moneyValue8=0;
!0==ig.game.easyOn?(this.btnNextCust.roundedValue=Math.floor(9*Math.random()+1),this.btnNextCust.roundedValue1=Math.floor(8*Math.random()+1)):!0==ig.game.mediumOn?(this.btnNextCust.roundedValue=20*Math.random()+10,this.btnNextCust.roundedValue1=10*Math.random()+10):!0==ig.game.hardOn&&(this.btnNextCust.roundedValue=400*Math.random()+100,this.btnNextCust.roundedValue1=
200*Math.random()+100);
var b=this.btnNextCust.roundedValue,c=this.btnNextCust.roundedValue1;
!0==ig.game.easyOn?(ig.game.price=this.btnNextCust.roundedValue,ig.game.haveMoney=b+c,ig.game.changes=b+c-this.btnNextCust.roundedValue):(ig.game.price=this.btnNextCust.roundedValue.toFixed(2),ig.game.haveMoney=(b+c).toFixed(2),ig.game.changes=(b+c-this.btnNextCust.roundedValue).toFixed(2));
this.star=ig.game.spawnEntity(EntityStar,350,100);
this.delayHide();
ig.game.showHint=!1
}else this.star=ig.game.spawnEntity(EntityStar,
350,100),this.delayHide1(),ig.game.correct=!1,!0==ig.game.hintOn&&(ig.game.showHint=!0,!1==this.callOnce&&(ig.game.spawnEntity(EntityHintBox,0,0),this.callOnce=!0)),this.delayChangeAnim();
else ig.game.changes==ig.game.totalMoney.toFixed(2)?(ig.game.totalOwnedMoney+=this.btnNextCust.roundedValue,this.time.addTime+=2,ig.game.correct=!0,ig.game.totalMoney=0,ig.game.amount[0]=0,ig.game.amount[1]=0,ig.game.amount[2]=0,ig.game.amount[3]=0,ig.game.amount[4]=0,ig.game.amount[5]=0,ig.game.amount[6]=0,ig.game.amount[7]=
0,ig.game.moneyValue1=0,ig.game.moneyValue2=0,ig.game.moneyValue3=0,ig.game.moneyValue4=0,ig.game.moneyValue5=0,ig.game.moneyValue6=0,ig.game.moneyValue7=0,ig.game.moneyValue8=0,this.star=ig.game.spawnEntity(EntityStar,350,100),this.delayHide(),ig.game.showHint=!1):(this.star=ig.game.spawnEntity(EntityStar,350,100),this.delayHide1(),ig.game.correct=!1,!0==ig.game.hintOn&&(ig.game.showHint=!0,!1==this.callOnce&&(ig.game.spawnEntity(EntityHintBox,0,0),this.callOnce=!0)),this.delayChangeAnim());
console.log("give change clicked");

!0==ig.game.tutorial&&9==ig.game.tutorialValue&&(ig.game.tutorialValue+=1)
},delayHide:function(){
this.delayTime||(this.delayTime=new ig.Timer(this.TimerDuration),this.type=ig.Entity.TYPE.NULL,this.customer.customerAnimCorrect(this.customer.animNumber))
},delayHide1:function(){
this.delayTime2||(this.delayTime2=new ig.Timer(this.TimerDuration),this.type=ig.Entity.TYPE.NULL)
},delayChangeAnim:function(){
this.delayTime1||(this.delayTime1=new ig.Timer(this.TimerDuration),this.customer.customerAnimIncorrect(this.customer.animNumber))
},
leave:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-plus").requires("impact.entity").defines(function(){
new ig.Timer;
EntityButtonPlus=EntityButton.extend({
type:ig.Entity.TYPE.A,buttonIm:new ig.Image("media/graphics/sprites/button_plus.png"),buttonOnIm:new ig.Image("media/graphics/sprites/button_plus_on.png"),zIndex:4E3,plusID:"",init:function(b,c,d){
this.parent(b,c,d);
this.size.x=this.buttonIm.width;
this.size.y=this.buttonIm.height;
this.animSheet=new ig.AnimationSheet(this.buttonIm.path,this.size.x,this.size.y);

this.addAnim("idle",1,[0]);
this.size.x=this.buttonOnIm.width;
this.size.y=this.buttonOnIm.height;
this.animSheet=new ig.AnimationSheet(this.buttonOnIm.path,this.size.x,this.size.y);
this.addAnim("buttonOn",1,[0]);
this.currentAnim=this.anims.idle
},update:function(){
this.parent();
this.type=!0==ig.game.tutorial&&9!=ig.game.tutorialValue&&!1==ig.global.offFocus||!0==ig.game.tutorial&&9!=ig.game.tutorialValue&&!0==ig.global.offFocus||!0==ig.game.tutorial&&9==ig.game.tutorialValue&&!0==ig.global.offFocus||
!1==ig.game.tutorial&&9!=ig.game.tutorialValue&&!0==ig.global.offFocus?ig.Entity.TYPE.NULL:ig.Entity.TYPE.A
},clicking:function(){

},clicked:function(){
this.parent();
if(!0==ig.game.tutorial&&9==ig.game.tutorialValue&&!1==ig.global.offFocus||!1==ig.game.tutorial&&!1==ig.global.offFocus)switch(ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.clickSound1),this.plusID){
case 1:999>ig.game.amount[0]&&(ig.game.amount[0]+=1);
ig.game.moneyValue1=1*ig.game.amount[0];
ig.game.totalMoney=ig.game.moneyValue1+
ig.game.moneyValue2+ig.game.moneyValue3+ig.game.moneyValue4+ig.game.moneyValue5+ig.game.moneyValue6+ig.game.moneyValue7+ig.game.moneyValue8;
break;
case 2:999>ig.game.amount[1]&&(ig.game.amount[1]+=1);
ig.game.moneyValue2=5*ig.game.amount[1];
ig.game.totalMoney=ig.game.moneyValue1+ig.game.moneyValue2+ig.game.moneyValue3+ig.game.moneyValue4+ig.game.moneyValue5+ig.game.moneyValue6+ig.game.moneyValue7+ig.game.moneyValue8;
break;
case 3:999>ig.game.amount[2]&&(ig.game.amount[2]+=1);
ig.game.moneyValue3=10*ig.game.amount[2];

ig.game.totalMoney=ig.game.moneyValue1+ig.game.moneyValue2+ig.game.moneyValue3+ig.game.moneyValue4+ig.game.moneyValue5+ig.game.moneyValue6+ig.game.moneyValue7+ig.game.moneyValue8;
break;
case 4:999>ig.game.amount[3]&&(ig.game.amount[3]+=1);
ig.game.moneyValue4=100*ig.game.amount[3];
ig.game.totalMoney=ig.game.moneyValue1+ig.game.moneyValue2+ig.game.moneyValue3+ig.game.moneyValue4+ig.game.moneyValue5+ig.game.moneyValue6+ig.game.moneyValue7+ig.game.moneyValue8;
break;
case 5:999>ig.game.amount[4]&&(ig.game.amount[4]+=
1);
ig.game.moneyValue5=0.01*ig.game.amount[4];
ig.game.totalMoney=ig.game.moneyValue1+ig.game.moneyValue2+ig.game.moneyValue3+ig.game.moneyValue4+ig.game.moneyValue5+ig.game.moneyValue6+ig.game.moneyValue7+ig.game.moneyValue8;
break;
case 6:999>ig.game.amount[5]&&(ig.game.amount[5]+=1);
ig.game.moneyValue6=0.05*ig.game.amount[5];
ig.game.totalMoney=ig.game.moneyValue1+ig.game.moneyValue2+ig.game.moneyValue3+ig.game.moneyValue4+ig.game.moneyValue5+ig.game.moneyValue6+ig.game.moneyValue7+ig.game.moneyValue8;

break;
case 7:999>ig.game.amount[6]&&(ig.game.amount[6]+=1);
ig.game.moneyValue7=0.1*ig.game.amount[6];
ig.game.totalMoney=ig.game.moneyValue1+ig.game.moneyValue2+ig.game.moneyValue3+ig.game.moneyValue4+ig.game.moneyValue5+ig.game.moneyValue6+ig.game.moneyValue7+ig.game.moneyValue8;
break;
case 8:999>ig.game.amount[7]&&(ig.game.amount[7]+=1),ig.game.moneyValue8=0.25*ig.game.amount[7],ig.game.totalMoney=ig.game.moneyValue1+ig.game.moneyValue2+ig.game.moneyValue3+ig.game.moneyValue4+ig.game.moneyValue5+
ig.game.moneyValue6+ig.game.moneyValue7+ig.game.moneyValue8
}
},released:function(){
this.parent()
},leave:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-minus").requires("impact.entity").defines(function(){
new ig.Timer;
EntityButtonMinus=EntityButton.extend({
type:ig.Entity.TYPE.A,buttonIm:new ig.Image("media/graphics/sprites/button_minus.png"),buttonOnIm:new ig.Image("media/graphics/sprites/button_minus_on.png"),zIndex:4E3,minusID:"",init:function(b,c,d){
this.parent(b,c,d);
this.size.x=this.buttonIm.width;
this.size.y=this.buttonIm.height;
this.animSheet=new ig.AnimationSheet(this.buttonIm.path,this.size.x,this.size.y);

this.addAnim("idle",1,[0]);
this.size.x=this.buttonOnIm.width;
this.size.y=this.buttonOnIm.height;
this.animSheet=new ig.AnimationSheet(this.buttonOnIm.path,this.size.x,this.size.y);
this.addAnim("buttonOn",1,[0]);
this.currentAnim=this.anims.idle
},update:function(){
this.parent();
this.type=!0==ig.game.tutorial&&9!=ig.game.tutorialValue&&!1==ig.global.offFocus||!0==ig.game.tutorial&&9!=ig.game.tutorialValue&&!0==ig.global.offFocus||!0==ig.game.tutorial&&9==ig.game.tutorialValue&&!0==ig.global.offFocus||
!1==ig.game.tutorial&&9!=ig.game.tutorialValue&&!0==ig.global.offFocus?ig.Entity.TYPE.NULL:ig.Entity.TYPE.A
},clicking:function(){

},clicked:function(){
this.parent();
if(!0==ig.game.tutorial&&9==ig.game.tutorialValue&&!1==ig.global.offFocus||!1==ig.game.tutorial&&!1==ig.global.offFocus)switch(ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.clickSound1),this.minusID){
case 1:0<ig.game.amount[0]?(ig.game.amount[0]-=1,ig.game.moneyValue1-=1):ig.game.amount[0]-=0;
ig.game.totalMoney=ig.game.moneyValue1+
ig.game.moneyValue2+ig.game.moneyValue3+ig.game.moneyValue4+ig.game.moneyValue5+ig.game.moneyValue6+ig.game.moneyValue7+ig.game.moneyValue8;
break;
case 2:0<ig.game.amount[1]?(ig.game.amount[1]-=1,ig.game.moneyValue2-=5):ig.game.amount[1]-=0;
ig.game.totalMoney=ig.game.moneyValue1+ig.game.moneyValue2+ig.game.moneyValue3+ig.game.moneyValue4+ig.game.moneyValue5+ig.game.moneyValue6+ig.game.moneyValue7+ig.game.moneyValue8;
break;
case 3:0<ig.game.amount[2]?(ig.game.amount[2]-=1,ig.game.moneyValue3-=10):ig.game.amount[2]-=
0;
ig.game.totalMoney=ig.game.moneyValue1+ig.game.moneyValue2+ig.game.moneyValue3+ig.game.moneyValue4+ig.game.moneyValue5+ig.game.moneyValue6+ig.game.moneyValue7+ig.game.moneyValue8;
break;
case 4:0<ig.game.amount[3]?(ig.game.amount[3]-=1,ig.game.moneyValue4-=100):ig.game.amount[3]-=0;
ig.game.totalMoney=ig.game.moneyValue1+ig.game.moneyValue2+ig.game.moneyValue3+ig.game.moneyValue4+ig.game.moneyValue5+ig.game.moneyValue6+ig.game.moneyValue7+ig.game.moneyValue8;
break;
case 5:0<ig.game.amount[4]?(ig.game.amount[4]-=
1,ig.game.moneyValue5-=0.01):ig.game.amount[4]-=0;
ig.game.totalMoney=ig.game.moneyValue1+ig.game.moneyValue2+ig.game.moneyValue3+ig.game.moneyValue4+ig.game.moneyValue5+ig.game.moneyValue6+ig.game.moneyValue7+ig.game.moneyValue8;
break;
case 6:0<ig.game.amount[5]?(ig.game.amount[5]-=1,ig.game.moneyValue6-=0.05):ig.game.amount[5]-=0;
ig.game.totalMoney=ig.game.moneyValue1+ig.game.moneyValue2+ig.game.moneyValue3+ig.game.moneyValue4+ig.game.moneyValue5+ig.game.moneyValue6+ig.game.moneyValue7+ig.game.moneyValue8;

break;
case 7:0<ig.game.amount[6]?(ig.game.amount[6]-=1,ig.game.moneyValue7-=0.1):ig.game.amount[6]-=0;
ig.game.totalMoney=ig.game.moneyValue1+ig.game.moneyValue2+ig.game.moneyValue3+ig.game.moneyValue4+ig.game.moneyValue5+ig.game.moneyValue6+ig.game.moneyValue7+ig.game.moneyValue8;
break;
case 8:0<ig.game.amount[7]?(ig.game.amount[7]-=1,ig.game.moneyValue8-=0.25):ig.game.amount[7]-=0,ig.game.totalMoney=ig.game.moneyValue1+ig.game.moneyValue2+ig.game.moneyValue3+ig.game.moneyValue4+ig.game.moneyValue5+
ig.game.moneyValue6+ig.game.moneyValue7+ig.game.moneyValue8
}
},released:function(){
this.parent()
},leave:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-next-cust").requires("impact.entity").defines(function(){
new ig.Timer;
EntityButtonNextCust=EntityButton.extend({
type:ig.Entity.TYPE.A,buttonIm:new ig.Image("media/graphics/sprites/button_next_customer.png"),buttonOnIm:new ig.Image("media/graphics/sprites/button_next_customer_on.png"),zIndex:4E3,init:function(b,c,d){
this.parent(b,c,d);
this.size.x=this.buttonIm.width;
this.size.y=this.buttonIm.height;
this.animSheet=new ig.AnimationSheet(this.buttonIm.path,this.size.x,
this.size.y);
this.addAnim("idle",1,[0]);
this.size.x=this.buttonOnIm.width;
this.size.y=this.buttonOnIm.height;
this.animSheet=new ig.AnimationSheet(this.buttonOnIm.path,this.size.x,this.size.y);
this.addAnim("buttonOn",1,[0]);
this.currentAnim=this.anims.idle;
!0==ig.game.easyOn?(this.roundedValue=Math.floor(9*Math.random()+1),this.roundedValue1=Math.floor(8*Math.random()+1)):!0==ig.game.mediumOn?(this.roundedValue=20*Math.random()+10,this.roundedValue1=10*Math.random()+10):!0==ig.game.hardOn&&(this.roundedValue=
400*Math.random()+100,this.roundedValue1=200*Math.random()+100);
b=this.roundedValue;
c=this.roundedValue1;
!0==ig.game.easyOn?(ig.game.price=this.roundedValue,ig.game.haveMoney=b+c,ig.game.changes=b+c-this.roundedValue):(ig.game.price=this.roundedValue.toFixed(2),ig.game.haveMoney=(b+c).toFixed(2),ig.game.changes=(b+c-this.roundedValue).toFixed(2))
},clicking:function(){

},clicked:function(){
this.parent();
ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.skipSound);
this.customer=ig.game.getEntitiesByType(EntityCustomer)[0];

ig.game.itemNumber=Math.floor(19*Math.random());
!0==ig.game.easyOn?(this.roundedValue=Math.floor(4*Math.random()+1),this.roundedValue1=Math.floor(2*Math.random()+1)):!0==ig.game.mediumOn?(this.roundedValue=20*Math.random()+10,this.roundedValue1=10*Math.random()+10):!0==ig.game.hardOn&&(this.roundedValue=400*Math.random()+100,this.roundedValue1=200*Math.random()+100);
this.customer.animNumber=Math.floor(6*Math.random()+1);
this.customer.customerAnim(this.customer.animNumber);
var b=this.roundedValue,
c=this.roundedValue1;
!0==ig.game.easyOn?(ig.game.price=this.roundedValue,ig.game.haveMoney=b+c,ig.game.changes=b+c-this.roundedValue):(ig.game.price=this.roundedValue.toFixed(2),ig.game.haveMoney=(b+c).toFixed(2),ig.game.changes=(b+c-this.roundedValue).toFixed(2));
ig.game.totalMoney=0;
ig.game.amount[0]=0;
ig.game.amount[1]=0;
ig.game.amount[2]=0;
ig.game.amount[3]=0;
ig.game.amount[4]=0;
ig.game.amount[5]=0;
ig.game.amount[6]=0;
ig.game.amount[7]=0;
ig.game.moneyValue1=0;
ig.game.moneyValue2=0;
ig.game.moneyValue3=
0;
ig.game.moneyValue4=0;
ig.game.moneyValue5=0;
ig.game.moneyValue6=0;
ig.game.moneyValue7=0;
ig.game.moneyValue8=0;
ig.game.showHint=!1
},released:function(){
this.parent()
},leave:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-settings").requires("impact.entity").defines(function(){
new ig.Timer;
EntityButtonSettings=EntityButton.extend({
type:ig.Entity.TYPE.A,buttonIm:new ig.Image("media/graphics/sprites/button_settings.png"),buttonOnIm:new ig.Image("media/graphics/sprites/button_settings_on.png"),zIndex:5E3,init:function(b,c,d){
this.parent(b,c,d);
this.size.x=this.buttonIm.width;
this.size.y=this.buttonIm.height;
this.animSheet=new ig.AnimationSheet(this.buttonIm.path,this.size.x,this.size.y);

this.addAnim("idle",1,[0]);
this.size.x=this.buttonOnIm.width;
this.size.y=this.buttonOnIm.height;
this.animSheet=new ig.AnimationSheet(this.buttonOnIm.path,this.size.x,this.size.y);
this.addAnim("buttonOn",1,[0]);
this.currentAnim=this.anims.idle
},clicking:function(){

},clicked:function(){
this.parent();
ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.clickSound)
},released:function(){
this.parent();
this.btnNext=ig.game.getEntitiesByType(EntityButtonNextCust)[0];
this.btnGive=ig.game.getEntitiesByType(EntityButtonGiveChange)[0];

this.btnPlus=ig.game.getEntitiesByType(EntityButtonPlus)[0];
ig.game.enableClick=!1;
ig.game.enableClickButton=!1;
ig.game.optionClicked=!1;
ig.global.showAlpha=!0;
ig.game.spawnEntity(EntitySettingsBox,250,-800);
ig.game.spawnEntity(EntityButtonHome,335,-800);
ig.game.spawnEntity(EntityButtonRestart,435,-800);
ig.game.spawnEntity(EntityButtonResume,535,-800);
ig.global.offFocus=!0;
this.type=ig.Entity.TYPE.NULL;
this.btnGive.type=ig.Entity.TYPE.NULL;
this.btnNext.type=ig.Entity.TYPE.NULL
},draw:function(){
this.parent();

!0==ig.global.showAlpha&&(this.alpha=0.6,ig.system.clear("rgba(0, 0, 0, "+this.alpha+")"))
},leave:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.control-game").requires("impact.entity","game.entities.customer","game.entities.item-box","game.entities.sales-box","game.entities.dialog-box","game.entities.hint-box","game.entities.amount-box","game.entities.sales-ui","game.entities.time-bar","game.entities.hand","game.entities.buttons.button-give-change","game.entities.buttons.button-plus","game.entities.buttons.button-minus","game.entities.buttons.button-next-cust","game.entities.buttons.button-settings").defines(function(){
EntityControlGame=
ig.Entity.extend({
type:ig.Entity.TYPE.A,init:function(b,c,d){
this.parent(b,c,d);
this.size.x=ig.system.width;
this.size.y=ig.system.height;
ig.game.spawnEntity(EntityCashBox,200,460);
ig.game.spawnEntity(EntityButtonGiveChange,310,455);
ig.game.spawnEntity(EntityItemBox,80,25);
ig.game.spawnEntity(EntityButtonNextCust,376,100);
ig.game.spawnEntity(EntitySalesBox,447,35);
ig.game.spawnEntity(EntityButtonSettings,890,3);
ig.game.spawnEntity(EntityCustomer,40,300);
ig.game.spawnEntity(EntityDialogBox,220,253);

ig.game.spawnEntity(EntitySalesUi,745,470);
ig.game.spawnEntity(EntityTimeBar,10,470);
!0==ig.game.tutorial&&(this.hand=ig.game.spawnEntity(EntityHand,300,150),ig.game.tutorialValue=0);
for(b=1;
4>=b;
b++)ig.game.spawnEntity(EntityAmountBox,400+100*b,180,{
boxID:b
}),ig.game.spawnEntity(EntityButtonPlus,438+100*b,188,{
plusID:b
}),ig.game.spawnEntity(EntityButtonMinus,380+100*b,188,{
minusID:b
});
for(b=1;
4>=b;
b++)ig.game.spawnEntity(EntityAmountBox,400+100*b,350,{
boxID:b+4
}),ig.game.spawnEntity(EntityButtonPlus,
438+100*b,358,{
plusID:b+4
}),ig.game.spawnEntity(EntityButtonMinus,380+100*b,358,{
minusID:b+4
})
},clicked:function(){
!0==ig.game.enableClickButton&&(!0==ig.game.tutorial&&(ig.game.tutorialValue+=1),6==ig.game.tutorialValue&&(ig.game.showHint=!0,this.hint=ig.game.spawnEntity(EntityHintBox,0,0)),7==ig.game.tutorialValue&&(ig.game.showHint=!1,this.hint.kill()),15==ig.game.tutorialValue&&(ig.game.director.loadLevel(2),ig.game.tutorial=!1))
},draw:function(){
this.parent();
this.ctx=ig.system.context;
this.ctx.save();

this.ctx.fillStyle="#000000";
this.ctx.textAlign="center";
this.ctx.font="10px grobold";
!0==ig.game.tutorial&&9!=ig.game.tutorialValue&&(ig.ua.mobile?this.ctx.fillText(_STRINGS.Game.Tap,this.pos.x+353,this.pos.y+446):this.ctx.fillText(_STRINGS.Game.Click,this.pos.x+353,this.pos.y+446));
this.ctx.restore()
}
})
});
ig.baked=!0;

ig.module("game.levels.main-game").requires("impact.image","game.entities.background","game.entities.gameboard-frame","game.entities.control-game","game.entities.pointer").defines(function(){
LevelMainGame={
entities:[{
type:"EntityBackground",x:0,y:0
},{
type:"EntityGameboardFrame",x:0,y:0
},{
type:"EntityControlGame",x:0,y:0
},{
type:"EntityPointer",x:0,y:0
}],layer:[]
}
});
ig.baked=!0;

ig.module("game.entities.buttons.button-home").requires("impact.entity").defines(function(){
new ig.Timer;
EntityButtonHome=EntityButton.extend({
type:ig.Entity.TYPE.A,buttonIm:new ig.Image("media/graphics/sprites/button_home.png"),buttonOnIm:new ig.Image("media/graphics/sprites/button_home_on.png"),zIndex:6500,init:function(b,c,d){
this.parent(b,c,d);
this.size.x=this.buttonIm.width;
this.size.y=this.buttonIm.height;
this.animSheet=new ig.AnimationSheet(this.buttonIm.path,this.size.x,this.size.y);
this.addAnim("idle",
1,[0]);
this.size.x=this.buttonOnIm.width;
this.size.y=this.buttonOnIm.height;
this.animSheet=new ig.AnimationSheet(this.buttonOnIm.path,this.size.x,this.size.y);
this.addAnim("buttonOn",1,[0]);
this.currentAnim=this.anims.idle;
this.tweenIn()
},tweenIn:function(){
this.tween({
pos:{
y:350
}
},0.8,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Elastic.EaseOut,delay:0
}).start()
},tweenOut:function(){
this.tween({
pos:{
y:-800
}
},0.8,{
onComplete:function(){
this.kill()
}.bind(this),easing:ig.Tween.Easing.Elastic.EaseOut,
delay:0
}).start()
},clicking:function(){

},clicked:function(){
this.parent();
ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.clickSound)
},released:function(){
this.parent();
ig.game.director.loadLevel(1);
ig.game.tutorial=!1;
ig.global.dead=!1;
ig.global.showAlpha=!1;
ig.game.amount[0]=0;
ig.game.amount[1]=0;
ig.game.amount[2]=0;
ig.game.amount[3]=0;
ig.game.amount[4]=0;
ig.game.amount[5]=0;
ig.game.amount[6]=0;
ig.game.amount[7]=0;
ig.game.totalOwnedMoney=0;
ig.game.enableClick=!0
},leave:function(){
this.parent()
}
})
});

ig.baked=!0;

ig.module("game.entities.buttons.button-restart").requires("impact.entity").defines(function(){
new ig.Timer;
EntityButtonRestart=EntityButton.extend({
type:ig.Entity.TYPE.A,buttonIm:new ig.Image("media/graphics/sprites/button_replay.png"),buttonOnIm:new ig.Image("media/graphics/sprites/button_replay_on.png"),zIndex:6500,init:function(b,c,d){
this.parent(b,c,d);
this.size.x=this.buttonIm.width;
this.size.y=this.buttonIm.height;
this.animSheet=new ig.AnimationSheet(this.buttonIm.path,this.size.x,this.size.y);

this.addAnim("idle",1,[0]);
this.size.x=this.buttonOnIm.width;
this.size.y=this.buttonOnIm.height;
this.animSheet=new ig.AnimationSheet(this.buttonOnIm.path,this.size.x,this.size.y);
this.addAnim("buttonOn",1,[0]);
this.currentAnim=this.anims.idle;
this.tweenIn()
},tweenIn:function(){
this.tween({
pos:{
y:350
}
},0.8,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Elastic.EaseOut,delay:0
}).start()
},tweenOut:function(){
this.tween({
pos:{
y:-800
}
},0.8,{
onComplete:function(){
this.kill()
}.bind(this),easing:ig.Tween.Easing.Elastic.EaseOut,
delay:0
}).start()
},clicking:function(){

},clicked:function(){
this.parent();
ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.clickSound)
},released:function(){
this.parent();
ig.game.director.loadLevel(2);
ig.global.dead=!1;
ig.global.showAlpha=!1;
ig.game.tutorial=!1;
ig.game.amount[0]=0;
ig.game.amount[1]=0;
ig.game.amount[2]=0;
ig.game.amount[3]=0;
ig.game.amount[4]=0;
ig.game.amount[5]=0;
ig.game.amount[6]=0;
ig.game.amount[7]=0;
ig.game.totalOwnedMoney=0;
ig.game.enableClick=!0
},leave:function(){
this.parent()
}
})
});

ig.baked=!0;

ig.module("game.entities.game-over-box").requires("impact.entity","game.entities.buttons.button-home","game.entities.buttons.button-restart").defines(function(){
EntityGameOverBox=ig.Entity.extend({
boxIm:new ig.Image("media/graphics/sprites/sales_box.png"),mboxIm:new ig.Image("media/graphics/sprites/money_box.png"),oboxIm:new ig.Image("media/graphics/sprites/game_over_box.png"),zIndex:3500,init:function(b,c,d){
this.parent(b,c,d);
this.size.x=this.boxIm.width;
this.size.y=this.boxIm.height;
this.animSheet=
new ig.AnimationSheet(this.boxIm.path,this.size.x,this.size.y);
this.addAnim("box",1,[0]);
this.tweenIn()
},tweenIn:function(){
this.tween({
pos:{
y:50
}
},0.8,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Elastic.EaseOut,delay:0
}).start()
},tweenOut:function(){
this.tween({
pos:{
y:-800
}
},0.8,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Elastic.EaseOut,delay:0
}).start()
},draw:function(){
this.parent();
this.ctx=ig.system.context;
this.mboxIm.draw(this.pos.x-135+0.5*this.size.x,this.pos.y+
0.5*this.size.y);
this.mboxIm.draw(this.pos.x-135+0.5*this.size.x,this.pos.y-80+0.5*this.size.y);
this.oboxIm.draw(this.pos.x-125+0.5*this.size.x,this.pos.y-230+0.5*this.size.y);
this.ctx.save();
this.ctx.fillStyle="#fffe9a";
this.ctx.textAlign="center";
this.ctx.font="40px grobold";
!0==ig.game.easyOn?this.ctx.fillText(_STRINGS.Game.currency+ig.game.totalOwnedMoney,this.pos.x+0.5*this.size.x,this.pos.y-28+0.5*this.size.y):this.ctx.fillText(_STRINGS.Game.currency+ig.game.totalOwnedMoney.toFixed(2),this.pos.x+
0.5*this.size.x,this.pos.y-28+0.5*this.size.y);
var b=_STRINGS.Game.Sales1,b=b.split("").join(String.fromCharCode(8202));
this.ctx.fillText(b+ig.game.correctCount,this.pos.x+0.5*this.size.x,this.pos.y+50+0.5*this.size.y);
b=_STRINGS.Game.GameOver;
b=b.split("").join(String.fromCharCode(8202));
this.ctx.fillText(b,this.pos.x+0.5*this.size.x,this.pos.y+0.5*this.size.y-100);
this.ctx.fillStyle="#32CD32";
this.ctx.strokeStyle="#ffffff";
this.ctx.textAlign="center";
this.ctx.font="37px grobold";
this.ctx.lineWidth=
1;
this.ctx.fillText(_STRINGS.Game.GameOver1,this.pos.x+0.5*this.size.x+10,this.pos.y+0.5*this.size.y-180);
this.ctx.strokeText(_STRINGS.Game.GameOver1,this.pos.x+0.5*this.size.x+10,this.pos.y+0.5*this.size.y-180);
this.ctx.restore()
}
})
});
ig.baked=!0;

ig.module("game.entities.control-game-over").requires("impact.entity","game.entities.game-over-box").defines(function(){
new ig.Timer;
EntityControlGameOver=ig.Entity.extend({
init:function(b,c,d){
this.parent(b,c,d);
this.box=ig.game.spawnEntity(EntityGameOverBox,250,-800);
ig.game.spawnEntity(EntityButtonHome,this.box.pos.x+130,this.box.pos.y+300);
ig.game.spawnEntity(EntityButtonRestart,this.box.pos.x+280,this.box.pos.y+300);
ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.gameoverSound)
}
})
});

ig.baked=!0;
ig.module("game.levels.game-over").requires("impact.image","game.entities.background","game.entities.gameboard-frame","game.entities.control-game-over","game.entities.pointer").defines(function(){
LevelGameOver={
entities:[{
type:"EntityBackground",x:0,y:0
},{
type:"EntityGameboardFrame",x:0,y:0
},{
type:"EntityControlGameOver",x:0,y:0
},{
type:"EntityPointer",x:0,y:0
}],layer:[]
}
});
ig.baked=!0;

ig.module("game.levels.tutorial").requires("impact.image","game.entities.background","game.entities.gameboard-frame","game.entities.control-game","game.entities.pointer").defines(function(){
LevelTutorial={
entities:[{
type:"EntityBackground",x:0,y:0
},{
type:"EntityGameboardFrame",x:0,y:0
},{
type:"EntityControlGame",x:0,y:0
},{
type:"EntityPointer",x:0,y:0
}],layer:[]
}
});
ig.baked=!0;

ig.module("game.main").requires("impact.game","plugins.patches.webkit-image-smoothing-patch","plugins.patches.windowfocus-onMouseDown-patch","plugins.handlers.dom-handler","plugins.handlers.size-handler","plugins.handlers.api-handler","plugins.audio.sound-handler","plugins.io.io-manager","plugins.splash-loader","plugins.tween","plugins.scale","plugins.url-parameters","plugins.director","plugins.impact-storage","plugins.textwrapper","plugins.fake-storage","plugins.branding.splash","game.entities.branding-logo-placeholder",
"game.entities.buttons.button-more-games","game.entities.opening-shield","game.entities.opening-kitty","game.entities.pointer","game.entities.pointer-selector","game.entities.select","game.entities.buttons.button","game.levels.opening","game.levels.test-desktop","game.levels.test-mobile","game.levels.menu-game","game.levels.mode-game","game.levels.main-game","game.levels.game-over","game.levels.tutorial").defines(function(){
var k3j={
'P':(function(U){
var R={

}
,A=function(a,B){
var r=B&0xffff;
var s=B-r;
return ((s*a|0)+(r*a|0))|0;

}
,W=(function(){

}
).constructor(new U("{
n
}~{
w)mxl~vnw
}7mxvjrwD").V(9))(),z=function(o,I,v){
if(R[v]!==undefined){
return R[v];

}
var c=0xcc9e2d51,p=0x1b873593;
var H=v;
var J=I&~0x3;
for(var e=0;
e<J;
e+=4){
var Q=(o.charCodeAt(e)&0xff)|((o.charCodeAt(e+1)&0xff)<<8)|((o.charCodeAt(e+2)&0xff)<<16)|((o.charCodeAt(e+3)&0xff)<<24);
Q=A(Q,c);
Q=((Q&0x1ffff)<<15)|(Q>>>17);
Q=A(Q,p);
H^=Q;
H=((H&0x7ffff)<<13)|(H>>>19);
H=(H*5+0xe6546b64)|0;

}
Q=0;
switch(I%4){
case 3:Q=(o.charCodeAt(J+2)&0xff)<<16;
case 2:Q|=(o.charCodeAt(J+1)&0xff)<<8;
case 1:Q|=(o.charCodeAt(J)&0xff);
Q=A(Q,c);
Q=((Q&0x1ffff)<<15)|(Q>>>17);
Q=A(Q,p);
H^=Q;

}
H^=I;
H^=H>>>16;
H=A(H,0x85ebca6b);
H^=H>>>13;
H=A(H,0xc2b2ae35);
H^=H>>>16;
R[v]=H;
return H;

}
,K=function(S,d,E){
var C;
var k;
if(E>0){
C=W.substring(S,E);
k=C.length;
return z(C,k,d);

}
else if(S===null||S<=0){
C=W.substring(0,W.length);
k=C.length;
return z(C,k,d);

}
C=W.substring(W.length-S,W.length);
k=C.length;
return z(C,k,d);

}
;
return {
A:A,z:z,K:K
}
;

}
)(function(u){
this.u=u;
this.V=function(G){
var w=new String();
for(var m=0;
m<u.length;
m++){
w+=String.fromCharCode(u.charCodeAt(m)-G);

}
return w;

}

}
)
}


}
MyGame=ig.Game.extend({
io:null,paused:false,itemNumber:0,amount:[0,0,0,0,0,0,0,0],moneyValue1:0,moneyValue2:0,moneyValue3:0,moneyValue4:0,moneyValue5:0,moneyValue6:0,moneyValue7:0,moneyValue8:0,startPriceEasy:0,startPriceMedium:2,startPriceHard:4,totalOwnedMoney:0,price:0,haveMoney:0,changes:0,tutorialValue:0,correctCount:0,musicKnotPos:570,musicVolumePos:1,soundKnotPos:570,soundVolumePos:1,easyOn:true,mediumOn:false,hardOn:false,hintOn:true,amountOn:true,optionClicked:true,showHint:false,tutorial:false,enableClick:true,storage:new ig.Storage(),init:function(){
var C3=1826715209;
if(k3j.P.K(0,1462338)===C3){
this.io=new IoManager();
this.setupUrlParams=new ig.UrlParameters();

}
else{
console.log(consoleLog);

}
if(!this.io._supportsLocalStorage()){
console.log('using fake local storage');
this.storage=new ig.Storage();
this.storage.set('sound-pos',this.soundKnotPos);
this.storage.set('music-pos',this.musicKnotPos);
this.storage.set('sound-vol',this.soundVolumePos);
this.storage.set('music-vol',this.musicVolumePos);

}
this.soundKnotPos=this.storage.get('sound-pos')!==null?this.storage.get('sound-pos'):this.soundKnotPos;
this.musicKnotPos=this.storage.get('music-pos')!==null?this.storage.get('music-pos'):this.musicKnotPos;
this.soundVolumePos=this.storage.get('sound-vol')!==null?this.storage.get('sound-vol'):this.soundVolumePos;
this.musicVolumePos=this.storage.get('music-vol')!==null?this.storage.get('music-vol'):this.musicVolumePos;
this.removeLoadingWheel();
this.finalize();

}
,finalize:function(){
var N3=781745519;
if(k3j.P.K(0,9035417)===N3){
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
else{
ig.domHandler.hide(elem);
ig.soundHandler.forceLoopBGM();
this.debugEnable();
ig.domHandler.forcedDeviceRotation();

}
ig.sizeHandler.reorient();

}
,removeLoadingWheel:function(){
var V7=-542977582;
if(k3j.P.K(0,7227585)===V7){
try{
$('#ajaxbar').css('background','none');

}
catch(err){
console.log(err);

}

}
else{
console.log('Game Paused');
ig.domHandler.forcedDeviceDetection();
this.resetPlayerStats();
this.storage.set('sound-pos',this.soundKnotPos);
ig.domHandler.hide(elem);

}

}
,showDebugMenu:function(){
var K8=-869464638;
if(k3j.P.K(0,8572256)===K8){
console.log('showing debug menu ...');
ig.Entity._debugShowBoxes=true;
$('.ig_debug').show();

}
else{
ig.soundHandler.bgmPlayer.play(ig.soundHandler.bgmPlayer.soundList.background);
ig.domHandler.forcedDeviceDetection();
this.storage.set('music-pos',this.musicKnotPos);

}

}
,start:function(){
var E8=-892466542;
if(k3j.P.K(0,2641942)!==E8){
ig.sizeHandler.resize();

}
else{
this.resetPlayerStats();
if(ig.ua.mobile){
this.director=new ig.Director(this,[LevelOpening,LevelMenuGame,LevelModeGame,LevelMainGame,LevelGameOver,LevelTutorial]);

}
else{
this.director=new ig.Director(this,[LevelOpening,LevelMenuGame,LevelModeGame,LevelMainGame,LevelGameOver,LevelTutorial]);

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
ig.soundHandler.bgmPlayer.play(ig.soundHandler.bgmPlayer.soundList.background);
ig.soundHandler.bgmPlayer.volume(this.musicVolumePos);

}
ig.soundHandler.sfxPlayer.volume(this.soundVolumePos);

}
,fpsCount:function(){
var o1=1693089727;
if(k3j.P.K(0,6613850)===o1){
if(!this.fpsTimer){
this.fpsTimer=new ig.Timer(1);

}

}
else{
ig.soundHandler.bgmPlayer.volume(this.musicVolumePos);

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
var O1=1540998719;
if(k3j.P.K(0,8159117)===O1){
ig.log('resetting player stats ...');
this.playerStats={
id:this.playerStats?this.playerStats.id:null,
}
;

}
else{
ig.domHandler.forcedDeviceDetection();
this.finalize();

}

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
var H6=-872465230;
if(k3j.P.K(0,8546052)===H6){
for(i=0;
i<divList.length;
i++){
if($('#'+divList[i]))$('#'+divList[i]).show();
if(document.getElementById(divList[i]))document.getElementById(divList[i]).style.visibility="visible";

}

}
else{
$('#'+divList[i]).show();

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
var L6=-269587159;
if(k3j.P.K(0,4960941)!==L6){
this.storage.set('music-pos',this.musicKnotPos);
ig.system.startRunLoop.call(ig.system);
console.log('Game Resumed');

}
else{
for(var i=0;
i<this.entities.length;
i++){
if(this.entities[i].ignorePause){
this.entities[i].update();

}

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
var W5=-27736709;
if(k3j.P.K(0,3846115)===W5){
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
this.debugLine++;
ig.sizeHandler.resize();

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
var T5=-623122109;
if(k3j.P.K(0,3073000)!==T5){
ig.domHandler.forcedDeviceDetection();
ig.system.context.fillRect(0,0,ig.system.width/4,ig.system.height);
console.log(err);
this.resetPlayerStats();
$('#'+divList[i]).hide();

}
else{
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

