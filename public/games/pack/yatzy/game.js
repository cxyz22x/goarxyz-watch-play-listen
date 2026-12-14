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
},Menu:{
ButtonPlay:"Play",ButtonMoreGames:"More Games",TutorialText:"Go through the tutorial?",SelectCharacter:"Select your character",ButtonYes:"Yes",ButtonNo:"No",ButtonSelect:"Select"
},Game:{
Players:"You Bob Dave John Ken Ryan Evan Jack Luke Erick Robert Emma Sarah Anna Rachel Lucy Amy Lilly Cindy Zoey Daisy".split(" "),
BoardScoreText:"Ones;
Twos;
Threes;
Fours;
Fives;
Sixes;
Sum;
Bonus;
Three of a kind;
Four of a kind;
Full house;
Small straight;
Large straight;
Chance;
Yatzy;
TOTAL SCORE".split(";
"),ButtonRoll:"Roll",Result:"Result",YouLose:"YOU LOSE",YouWin:"You WIN",Draw:"DRAW",ButtonHome:"Home",ButtonReplay:"Replay",ZeroNumberCheck:"Are you sure ?",ButtonYes:"Yes",ButtonCancel:"Cancel",ButtonNext:"Next",ButtonReady:"Ready",Tutorial1:"Welcome to Yatzy!",Tutorial2:"Roll dice up to 3 times to get the highest scoring combination.",
Tutorial3:"Two fours is the highest scoring category other than 'Chance' for now. Keep those dice.",Tutorial4:"See what numbers you get after the second roll.",Tutorial5:"A different category gives a better score now. Keep the dice that form a 'Small straight'.",Tutorial6:"Roll dice for the last time this turn!",Tutorial7:"Your dice shows a five, forming a 'Large straight' with the others! Now choose that highest scoring category!",Tutorial8:"You must fill in a box on each turn, in any order, depending on your best scoring option.",
Tutorial9:"If you choose a box from any of these number categories, your score is the sum of all dice showing that number.",Tutorial10:"The total of all your points in the upper boxes is shown here.",Tutorial11:"If the sum of all upper box scores is 63 or more, you get a 35 point bonus.",Tutorial12:"Score here if you get 3 or more dice of the same number. The sum of all 5 dice is your score.",Tutorial13:"Score here if you get 4 or more dice of the same number. The sum of all 5 dice is your score.",
Tutorial14:"Score here if you get 3 dice of the same number and two of another. Worth 25 points.",Tutorial15:"Score here if your dice show four consecutive numbers. Worth 30 points.",Tutorial16:"Score here if your dice show five consecutive numbers. Worth 40 points.",Tutorial17:"Score here for any dice combination. The sum of all 5 dice is your score.",Tutorial18:"Score here if all 5 dice show the same number. Worth 50 points.",Tutorial19:"Game ends when all boxes have been filled in",Tutorial20:"Are you ready?"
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
function d(b,t,s){
if(s===c&&1===b.nodeType)if(s="data-"+t.replace(qc,"-$1").toLowerCase(),s=b.getAttribute(s),"string"==typeof s){
try{
s="true"===s?!0:"false"===s?!1:"null"===s?null:+s+""===s?+s:rc.test(s)?f.parseJSON(s):s
}catch(d){

}f.data(b,t,s)
}else s=c;
return s
}function e(b){
for(var c in b)if(!("data"===c&&f.isEmptyObject(b[c]))&&"toJSON"!==c)return!1;
return!0
}function g(){
return!1
}function l(){
return!0
}function p(b){
return!b||!b.parentNode||11===b.parentNode.nodeType
}function r(b,
c){
do b=b[c];
while(b&&1!==b.nodeType);
return b
}function j(b,c,s){
c=c||0;
if(f.isFunction(c))return f.grep(b,function(b,u){
return!!c.call(b,u,b)===s
});
if(c.nodeType)return f.grep(b,function(b){
return b===c===s
});
if("string"==typeof c){
var d=f.grep(b,function(b){
return 1===b.nodeType
});
if(tc.test(c))return f.filter(c,d,!s);
c=f.filter(c,d)
}return f.grep(b,function(b){
return 0<=f.inArray(b,c)===s
})
}function m(b){
var c=sb.split("|");
b=b.createDocumentFragment();
if(b.createElement)for(;
c.length;
)b.createElement(c.pop());

return b
}function n(b,c){
if(1===c.nodeType&&f.hasData(b)){
var s,d,j;
d=f._data(b);
var e=f._data(c,d),v=d.events;
if(v)for(s in delete e.handle,e.events={

},v){
d=0;
for(j=v[s].length;
d<j;
d++)f.event.add(c,s,v[s][d])
}e.data&&(e.data=f.extend({

},e.data))
}
}function q(b,c){
var s;
1===c.nodeType&&(c.clearAttributes&&c.clearAttributes(),c.mergeAttributes&&c.mergeAttributes(b),s=c.nodeName.toLowerCase(),"object"===s?(c.parentNode&&(c.outerHTML=b.outerHTML),f.support.html5Clone&&b.innerHTML&&!f.trim(c.innerHTML)&&
(c.innerHTML=b.innerHTML)):"input"===s&&tb.test(b.type)?(c.defaultChecked=c.checked=b.checked,c.value!==b.value&&(c.value=b.value)):"option"===s?c.selected=b.defaultSelected:"input"===s||"textarea"===s?c.defaultValue=b.defaultValue:"script"===s&&c.text!==b.text&&(c.text=b.text),c.removeAttribute(f.expando))
}function x(b){
return"undefined"!=typeof b.getElementsByTagName?b.getElementsByTagName("*"):"undefined"!=typeof b.querySelectorAll?b.querySelectorAll("*"):[]
}function y(b){
tb.test(b.type)&&(b.defaultChecked=
b.checked)
}function A(b,c){
if(c in b)return c;
for(var s=c.charAt(0).toUpperCase()+c.slice(1),d=c,f=ub.length;
f--;
)if(c=ub[f]+s,c in b)return c;
return d
}function C(b,c){
return b=c||b,"none"===f.css(b,"display")||!f.contains(b.ownerDocument,b)
}function F(b,c){
for(var s,d,j=[],e=0,v=b.length;
e<v;
e++)s=b[e],s.style&&(j[e]=f._data(s,"olddisplay"),c?(!j[e]&&"none"===s.style.display&&(s.style.display=""),""===s.style.display&&C(s)&&(j[e]=f._data(s,"olddisplay",ca(s.nodeName)))):(d=M(s,"display"),!j[e]&&
"none"!==d&&f._data(s,"olddisplay",d)));
for(e=0;
e<v;
e++)if(s=b[e],s.style&&(!c||"none"===s.style.display||""===s.style.display))s.style.display=c?j[e]||"":"none";
return b
}function B(b,c,s){
return(b=uc.exec(c))?Math.max(0,b[1]-(s||0))+(b[2]||"px"):c
}function D(b,c,s,d){
c=s===(d?"border":"content")?4:"width"===c?1:0;
for(var j=0;
4>c;
c+=2)"margin"===s&&(j+=f.css(b,s+da[c],!0)),d?("content"===s&&(j-=parseFloat(M(b,"padding"+da[c]))||0),"margin"!==s&&(j-=parseFloat(M(b,"border"+da[c]+"Width"))||0)):(j+=
parseFloat(M(b,"padding"+da[c]))||0,"padding"!==s&&(j+=parseFloat(M(b,"border"+da[c]+"Width"))||0));
return j
}function Y(b,c,s){
var d="width"===c?b.offsetWidth:b.offsetHeight,j=!0,e=f.support.boxSizing&&"border-box"===f.css(b,"boxSizing");
if(0>=d||null==d){
d=M(b,c);
if(0>d||null==d)d=b.style[c];
if(va.test(d))return d;
j=e&&(f.support.boxSizingReliable||d===b.style[c]);
d=parseFloat(d)||0
}return d+D(b,c,s||(e?"border":"content"),j)+"px"
}function ca(b){
if(Ua[b])return Ua[b];
var c=f("<"+b+">").appendTo(z.body),
s=c.css("display");
c.remove();
if("none"===s||""===s){
ka=z.body.appendChild(ka||f.extend(z.createElement("iframe"),{
frameBorder:0,width:0,height:0
}));
if(!la||!ka.createElement)la=(ka.contentWindow||ka.contentDocument).document,la.write("<!doctype html><html><body>"),la.close();
c=la.body.appendChild(la.createElement(b));
s=M(c,"display");
z.body.removeChild(ka)
}return Ua[b]=s,s
}function G(b,c,s,d){
var j;
if(f.isArray(c))f.each(c,function(c,t){
s||vc.test(b)?d(b,t):G(b+"["+("object"==typeof t?c:"")+"]",
t,s,d)
});
else if(!s&&"object"===f.type(c))for(j in c)G(b+"["+j+"]",c[j],s,d);
else d(b,c)
}function vb(b){
return function(c,s){
"string"!=typeof c&&(s=c,c="*");
var d,j,e=c.toLowerCase().split(ea),v=0,m=e.length;
if(f.isFunction(s))for(;
v<m;
v++)d=e[v],(j=/^\+/.test(d))&&(d=d.substr(1)||"*"),d=b[d]=b[d]||[],d[j?"unshift":"push"](s)
}
}function wa(b,t,s,d,f,j){
f=f||t.dataTypes[0];
j=j||{

};
j[f]=!0;
var v;
f=b[f];
for(var e=0,m=f?f.length:0,g=b===Va;
e<m&&(g||!v);
e++)v=f[e](t,s,d),"string"==typeof v&&(!g||j[v]?v=
c:(t.dataTypes.unshift(v),v=wa(b,t,s,d,v,j)));
return(g||!v)&&!j["*"]&&(v=wa(b,t,s,d,"*",j)),v
}function wb(b,t){
var s,d,j=f.ajaxSettings.flatOptions||{

};
for(s in t)t[s]!==c&&((j[s]?b:d||(d={

}))[s]=t[s]);
d&&f.extend(!0,b,d)
}function xb(){
try{
return new b.XMLHttpRequest
}catch(u){

}
}function yb(){
return setTimeout(function(){
xa=c
},0),xa=f.now()
}function zb(b,c,s){
var d,j=0,e=ya.length,v=f.Deferred().always(function(){
delete m.elem
}),m=function(){
for(var c=xa||yb(),c=Math.max(0,g.startTime+g.duration-c),
t=1-(c/g.duration||0),s=0,d=g.tweens.length;
s<d;
s++)g.tweens[s].run(t);
return v.notifyWith(b,[g,t,c]),1>t&&d?c:(v.resolveWith(b,[g]),!1)
},g=v.promise({
elem:b,props:f.extend({

},c),opts:f.extend(!0,{
specialEasing:{

}
},s),originalProperties:c,originalOptions:s,startTime:xa||yb(),duration:s.duration,tweens:[],createTween:function(c,t){
var s=f.Tween(b,g.opts,c,t,g.opts.specialEasing[c]||g.opts.easing);
return g.tweens.push(s),s
},stop:function(c){
for(var t=0,s=c?g.tweens.length:0;
t<s;
t++)g.tweens[t].run(1);

return c?v.resolveWith(b,[g,c]):v.rejectWith(b,[g,c]),this
}
});
c=g.props;
s=g.opts.specialEasing;
var n,l,q,x;
for(d in c)if(n=f.camelCase(d),l=s[n],q=c[d],f.isArray(q)&&(l=q[1],q=c[d]=q[0]),d!==n&&(c[n]=q,delete c[d]),(x=f.cssHooks[n])&&"expand"in x)for(d in q=x.expand(q),delete c[n],q)d in c||(c[d]=q[d],s[d]=l);
else s[n]=l;
for(;
j<e;
j++)if(d=ya[j].call(g,b,c,g.opts))return d;
var r=g;
f.each(c,function(b,u){
for(var c=(qa[b]||[]).concat(qa["*"]),t=0,s=c.length;
t<s&&!c[t].call(r,b,u);
t++);

});
return f.isFunction(g.opts.start)&&
g.opts.start.call(b,g),f.fx.timer(f.extend(m,{
anim:g,queue:g.opts.queue,elem:b
})),g.progress(g.opts.progress).done(g.opts.done,g.opts.complete).fail(g.opts.fail).always(g.opts.always)
}function O(b,c,s,d,f){
return new O.prototype.init(b,c,s,d,f)
}function za(b,c){
var s,d={
height:b
},f=0;
for(c=c?1:0;
4>f;
f+=2-c)s=da[f],d["margin"+s]=d["padding"+s]=b;
return c&&(d.opacity=d.width=b),d
}function Ab(b){
return f.isWindow(b)?b:9===b.nodeType?b.defaultView||b.parentWindow:!1
}var Bb,Aa,z=b.document,xc=b.location,
yc=b.navigator,zc=b.jQuery,Ac=b.$,Cb=Array.prototype.push,X=Array.prototype.slice,Db=Array.prototype.indexOf,Bc=Object.prototype.toString,Wa=Object.prototype.hasOwnProperty,Xa=String.prototype.trim,f=function(b,c){
return new f.fn.init(b,c,Bb)
},Ba=/[\-+]?(?:\d*\.|)\d+(?:[eE][\-+]?\d+|)/.source,Cc=/\S/,ea=/\s+/,Dc=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,Ec=/^(?:[^#<]*(<[\w\W]+>)[^>]*$|#([\w\-]*)$)/,Eb=/^<(\w+)\s*\/?>(?:<\/\1>|)$/,Fc=/^[\],:{

}\s]*$/,Gc=/(?:^|:|,)(?:\s*\[)+/g,Hc=/\\(?:["\\\/bfnrt]|u[\da-fA-F]{
4
})/g,
Ic=/"[^"\\\r\n]*"|true|false|null|-?(?:\d\d*\.|)\d+(?:[eE][\-+]?\d+|)/g,Jc=/^-ms-/,Kc=/-([\da-z])/gi,Lc=function(b,c){
return(c+"").toUpperCase()
},Ca=function(){
z.addEventListener?(z.removeEventListener("DOMContentLoaded",Ca,!1),f.ready()):"complete"===z.readyState&&(z.detachEvent("onreadystatechange",Ca),f.ready())
},Fb={

};
f.fn=f.prototype={
constructor:f,init:function(b,t,s){
var d,j;
if(!b)return this;
if(b.nodeType)return this.context=this[0]=b,this.length=1,this;
if("string"==typeof b){
"<"===b.charAt(0)&&
">"===b.charAt(b.length-1)&&3<=b.length?d=[null,b,null]:d=Ec.exec(b);
if(d&&(d[1]||!t)){
if(d[1])return t=t instanceof f?t[0]:t,j=t&&t.nodeType?t.ownerDocument||t:z,b=f.parseHTML(d[1],j,!0),Eb.test(d[1])&&f.isPlainObject(t)&&this.attr.call(b,t,!0),f.merge(this,b);
if((t=z.getElementById(d[2]))&&t.parentNode){
if(t.id!==d[2])return s.find(b);
this.length=1;
this[0]=t
}return this.context=z,this.selector=b,this
}return!t||t.jquery?(t||s).find(b):this.constructor(t).find(b)
}return f.isFunction(b)?s.ready(b):
(b.selector!==c&&(this.selector=b.selector,this.context=b.context),f.makeArray(b,this))
},selector:"",jquery:"1.8.2",length:0,size:function(){
return this.length
},toArray:function(){
return X.call(this)
},get:function(b){
return null==b?this.toArray():0>b?this[this.length+b]:this[b]
},pushStack:function(b,c,s){
b=f.merge(this.constructor(),b);
return b.prevObject=this,b.context=this.context,"find"===c?b.selector=this.selector+(this.selector?" ":"")+s:c&&(b.selector=this.selector+"."+c+"("+s+")"),b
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
return this.pushStack(X.apply(this,arguments),"slice",X.call(arguments).join(","))
},map:function(b){
return this.pushStack(f.map(this,function(c,s){
return b.call(c,s,c)
}))
},end:function(){
return this.prevObject||this.constructor(null)
},push:Cb,sort:[].sort,splice:[].splice
};

f.fn.init.prototype=f.fn;
f.extend=f.fn.extend=function(){
var b,t,s,d,j,e,v=arguments[0]||{

},g=1,m=arguments.length,n=!1;
"boolean"==typeof v&&(n=v,v=arguments[1]||{

},g=2);
"object"!=typeof v&&!f.isFunction(v)&&(v={

});
for(m===g&&(v=this,--g);
g<m;
g++)if(null!=(b=arguments[g]))for(t in b)s=v[t],d=b[t],v!==d&&(n&&d&&(f.isPlainObject(d)||(j=f.isArray(d)))?(j?(j=!1,e=s&&f.isArray(s)?s:[]):e=s&&f.isPlainObject(s)?s:{

},v[t]=f.extend(n,e,d)):d!==c&&(v[t]=d));
return v
};
f.extend({
noConflict:function(u){
return b.$===
f&&(b.$=Ac),u&&b.jQuery===f&&(b.jQuery=zc),f
},isReady:!1,readyWait:1,holdReady:function(b){
b?f.readyWait++:f.ready(!0)
},ready:function(b){
if(!(!0===b?--f.readyWait:f.isReady)){
if(!z.body)return setTimeout(f.ready,1);
f.isReady=!0;
!0!==b&&0<--f.readyWait||(Aa.resolveWith(z,[f]),f.fn.trigger&&f(z).trigger("ready").off("ready"))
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
return null==b?String(b):Fb[Bc.call(b)]||"object"
},isPlainObject:function(b){
if(!b||"object"!==f.type(b)||b.nodeType||f.isWindow(b))return!1;
try{
if(b.constructor&&!Wa.call(b,"constructor")&&!Wa.call(b.constructor.prototype,"isPrototypeOf"))return!1
}catch(t){
return!1
}for(var s in b);
return s===c||Wa.call(b,s)
},isEmptyObject:function(b){
for(var c in b)return!1;
return!0
},error:function(b){
throw Error(b);

},parseHTML:function(b,c,s){
var d;
return!b||"string"!=typeof b?null:
("boolean"==typeof c&&(s=c,c=0),c=c||z,(d=Eb.exec(b))?[c.createElement(d[1])]:(d=f.buildFragment([b],c,s?null:[]),f.merge([],(d.cacheable?f.clone(d.fragment):d.fragment).childNodes)))
},parseJSON:function(u){
if(!u||"string"!=typeof u)return null;
u=f.trim(u);
if(b.JSON&&b.JSON.parse)return b.JSON.parse(u);
if(Fc.test(u.replace(Hc,"@").replace(Ic,"]").replace(Gc,"")))return(new Function("return "+u))();
f.error("Invalid JSON: "+u)
},parseXML:function(u){
var t,s;
if(!u||"string"!=typeof u)return null;
try{
b.DOMParser?
(s=new DOMParser,t=s.parseFromString(u,"text/xml")):(t=new ActiveXObject("Microsoft.XMLDOM"),t.async="false",t.loadXML(u))
}catch(d){
t=c
}return(!t||!t.documentElement||t.getElementsByTagName("parsererror").length)&&f.error("Invalid XML: "+u),t
},noop:function(){

},globalEval:function(u){
u&&Cc.test(u)&&(b.execScript||function(u){
b.eval.call(b,u)
})(u)
},camelCase:function(b){
return b.replace(Jc,"ms-").replace(Kc,Lc)
},nodeName:function(b,c){
return b.nodeName&&b.nodeName.toLowerCase()===c.toLowerCase()
},
each:function(b,t,s){
var d,j=0,e=b.length,v=e===c||f.isFunction(b);
if(s)if(v)for(d in b){
if(!1===t.apply(b[d],s))break
}else for(;
j<e&&!1!==t.apply(b[j++],s);
);
else if(v)for(d in b){
if(!1===t.call(b[d],d,b[d]))break
}else for(;
j<e&&!1!==t.call(b[j],j,b[j++]);
);
return b
},trim:Xa&&!Xa.call("\ufeff\u00a0")?function(b){
return null==b?"":Xa.call(b)
}:function(b){
return null==b?"":(b+"").replace(Dc,"")
},makeArray:function(b,c){
var s,d=c||[];
return null!=b&&(s=f.type(b),null==b.length||"string"===s||"function"===
s||"regexp"===s||f.isWindow(b)?Cb.call(d,b):f.merge(d,b)),d
},inArray:function(b,c,s){
var d;
if(c){
if(Db)return Db.call(c,b,s);
d=c.length;
for(s=s?0>s?Math.max(0,d+s):s:0;
s<d;
s++)if(s in c&&c[s]===b)return s
}return-1
},merge:function(b,t){
var s=t.length,d=b.length,f=0;
if("number"==typeof s)for(;
f<s;
f++)b[d++]=t[f];
else for(;
t[f]!==c;
)b[d++]=t[f++];
return b.length=d,b
},grep:function(b,c,s){
var d,f=[],j=0,e=b.length;
for(s=!!s;
j<e;
j++)d=!!c(b[j],j),s!==d&&f.push(b[j]);
return f
},map:function(b,t,s){
var d,
j,e=[],v=0,g=b.length;
if(b instanceof f||g!==c&&"number"==typeof g&&(0<g&&b[0]&&b[g-1]||0===g||f.isArray(b)))for(;
v<g;
v++)d=t(b[v],v,s),null!=d&&(e[e.length]=d);
else for(j in b)d=t(b[j],j,s),null!=d&&(e[e.length]=d);
return e.concat.apply([],e)
},guid:1,proxy:function(b,t){
var d,j,e;
return"string"==typeof t&&(d=b[t],t=b,b=d),f.isFunction(b)?(j=X.call(arguments,2),e=function(){
return b.apply(t,j.concat(X.call(arguments)))
},e.guid=b.guid=b.guid||f.guid++,e):c
},access:function(b,t,d,j,e,g,v){
var m,n=null==
d,q=0,l=b.length;
if(d&&"object"==typeof d){
for(q in d)f.access(b,t,q,d[q],1,g,j);
e=1
}else if(j!==c){
m=v===c&&f.isFunction(j);
n&&(m?(m=t,t=function(b,c,u){
return m.call(f(b),u)
}):(t.call(b,j),t=null));
if(t)for(;
q<l;
q++)t(b[q],d,m?j.call(b[q],q,t(b[q],d)):j,v);
e=1
}return e?b:n?t.call(b):l?t(b[0],d):g
},now:function(){
return(new Date).getTime()
}
});
f.ready.promise=function(c){
if(!Aa)if(Aa=f.Deferred(),"complete"===z.readyState)setTimeout(f.ready,1);
else if(z.addEventListener)z.addEventListener("DOMContentLoaded",
Ca,!1),b.addEventListener("load",f.ready,!1);
else{
z.attachEvent("onreadystatechange",Ca);
b.attachEvent("onload",f.ready);
var t=!1;
try{
t=null==b.frameElement&&z.documentElement
}catch(d){

}t&&t.doScroll&&function sc(){
if(!f.isReady){
try{
t.doScroll("left")
}catch(b){
return setTimeout(sc,50)
}f.ready()
}
}()
}return Aa.promise(c)
};
f.each("Boolean Number String Function Array Date RegExp Object".split(" "),function(b,c){
Fb["[object "+c+"]"]=c.toLowerCase()
});
Bb=f(z);
var Gb={

};
f.Callbacks=function(b){
var t;
if("string"==
typeof b){
if(!(t=Gb[b])){
t=b;
var d=Gb[t]={

};
t=(f.each(t.split(ea),function(b,c){
d[c]=!0
}),d)
}
}else t=f.extend({

},b);
b=t;
var j,e,g,v,m,n,q=[],l=!b.once&&[],x=function(c){
j=b.memory&&c;
e=!0;
n=v||0;
v=0;
m=q.length;
for(g=!0;
q&&n<m;
n++)if(!1===q[n].apply(c[0],c[1])&&b.stopOnFalse){
j=!1;
break
}g=!1;
q&&(l?l.length&&x(l.shift()):j?q=[]:r.disable())
},r={
add:function(){
if(q){
var c=q.length;
(function wc(c){
f.each(c,function(c,t){
var d=f.type(t);
"function"===d&&(!b.unique||!r.has(t))?q.push(t):t&&t.length&&"string"!==
d&&wc(t)
})
})(arguments);
g?m=q.length:j&&(v=c,x(j))
}return this
},remove:function(){
return q&&f.each(arguments,function(b,c){
for(var u;
-1<(u=f.inArray(c,q,u));
)q.splice(u,1),g&&(u<=m&&m--,u<=n&&n--)
}),this
},has:function(b){
return-1<f.inArray(b,q)
},empty:function(){
return q=[],this
},disable:function(){
return q=l=j=c,this
},disabled:function(){
return!q
},lock:function(){
return l=c,j||r.disable(),this
},locked:function(){
return!l
},fireWith:function(b,c){
return c=c||[],c=[b,c.slice?c.slice():c],q&&(!e||l)&&
(g?l.push(c):x(c)),this
},fire:function(){
return r.fireWith(this,arguments),this
},fired:function(){
return!!e
}
};
return r
};
f.extend({
Deferred:function(b){
var c=[["resolve","done",f.Callbacks("once memory"),"resolved"],["reject","fail",f.Callbacks("once memory"),"rejected"],["notify","progress",f.Callbacks("memory")]],d="pending",j={
state:function(){
return d
},always:function(){
return e.done(arguments).fail(arguments),this
},then:function(){
var b=arguments;
return f.Deferred(function(u){
f.each(c,function(c,
t){
var d=t[0],s=b[c];
e[t[1]](f.isFunction(s)?function(){
var b=s.apply(this,arguments);
b&&f.isFunction(b.promise)?b.promise().done(u.resolve).fail(u.reject).progress(u.notify):u[d+"With"](this===e?u:this,[b])
}:u[d])
});
b=null
}).promise()
},promise:function(b){
return null!=b?f.extend(b,j):j
}
},e={

};
return j.pipe=j.then,f.each(c,function(b,u){
var f=u[2],g=u[3];
j[u[1]]=f.add;
g&&f.add(function(){
d=g
},c[b^1][2].disable,c[2][2].lock);
e[u[0]]=f.fire;
e[u[0]+"With"]=f.fireWith
}),j.promise(e),b&&b.call(e,e),e
},
when:function(b){
var c=0,d=X.call(arguments),j=d.length,e=1!==j||b&&f.isFunction(b.promise)?j:0,g=1===e?b:f.Deferred(),v=function(b,c,u){
return function(t){
c[b]=this;
u[b]=1<arguments.length?X.call(arguments):t;
u===m?g.notifyWith(c,u):--e||g.resolveWith(c,u)
}
},m,n,q;
if(1<j){
m=Array(j);
n=Array(j);
for(q=Array(j);
c<j;
c++)d[c]&&f.isFunction(d[c].promise)?d[c].promise().done(v(c,q,d)).fail(g.reject).progress(v(c,n,m)):--e
}return e||g.resolveWith(q,d),g.promise()
}
});
var Mc=f,Ya,L,Da,fa,Ea,Fa,Q,ga,Ga,Za,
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
Ya=(f(function(){
var c,t,d,f,j=z.getElementsByTagName("body")[0];
j&&(c=z.createElement("div"),c.style.cssText=
"visibility:hidden;
border:0;
width:0;
height:0;
position:static;
top:0;
margin-top:1px",j.insertBefore(c,j.firstChild),t=z.createElement("div"),c.appendChild(t),t.innerHTML="<table><tr><td></td><td>t</td></tr></table>",d=t.getElementsByTagName("td"),d[0].style.cssText="padding:0;
margin:0;
border:0;
display:none",ra=0===d[0].offsetHeight,d[0].style.display="",d[1].style.display="none",L.reliableHiddenOffsets=ra&&0===d[0].offsetHeight,t.innerHTML="",t.style.cssText="box-sizing:border-box;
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
L.boxSizing=4===t.offsetWidth,L.doesNotIncludeMarginInBodyOffset=1!==j.offsetTop,b.getComputedStyle&&(L.pixelPosition="1%"!==(b.getComputedStyle(t,null)||{

}).top,L.boxSizingReliable="4px"===(b.getComputedStyle(t,null)||{
width:"4px"
}).width,f=z.createElement("div"),f.style.cssText=t.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
",f.style.marginRight=f.style.width="0",t.style.width="1px",t.appendChild(f),L.reliableMarginRight=!parseFloat((b.getComputedStyle(f,null)||{

}).marginRight)),
"undefined"!=typeof t.style.zoom&&(t.innerHTML="",t.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
width:1px;
padding:1px;
display:inline;
zoom:1",L.inlineBlockNeedsLayout=3===t.offsetWidth,t.style.display="block",t.style.overflow="visible",t.innerHTML="<div></div>",t.firstChild.style.width="5px",L.shrinkWrapBlocks=3!==t.offsetWidth,c.style.zoom=1),j.removeChild(c))
}),ga.removeChild(I),Da=fa=Ea=Fa=Q=ga=I=null,L)
}Mc.support=Ya;
var rc=/(?:\{
[\s\S]*\
}|\[[\s\S]*\])$/,qc=/([A-Z])/g;

f.extend({
cache:{

},deletedIds:[],uuid:0,expando:"jQuery"+(f.fn.jquery+Math.random()).replace(/\D/g,""),noData:{
embed:!0,object:"clsid:D27CDB6E-AE6D-11cf-96B8-444553540000",applet:!0
},hasData:function(b){
return b=b.nodeType?f.cache[b[f.expando]]:b[f.expando],!!b&&!e(b)
},data:function(b,t,d,j){
if(f.acceptData(b)){
var e,g,v=f.expando,m="string"==typeof t,n=b.nodeType,q=n?f.cache:b,l=n?b[v]:b[v]&&v;
if(l&&q[l]&&(j||q[l].data)||!(m&&d===c)){
l||(n?b[v]=l=f.deletedIds.pop()||f.guid++:l=v);
q[l]||(q[l]={

},
n||(q[l].toJSON=f.noop));
if("object"==typeof t||"function"==typeof t)j?q[l]=f.extend(q[l],t):q[l].data=f.extend(q[l].data,t);
return e=q[l],j||(e.data||(e.data={

}),e=e.data),d!==c&&(e[f.camelCase(t)]=d),m?(g=e[t],null==g&&(g=e[f.camelCase(t)])):g=e,g
}
}
},removeData:function(b,c,d){
if(f.acceptData(b)){
var j,g,m,v=b.nodeType,n=v?f.cache:b,q=v?b[f.expando]:f.expando;
if(n[q]){
if(c&&(j=d?n[q]:n[q].data)){
f.isArray(c)||(c in j?c=[c]:(c=f.camelCase(c),c in j?c=[c]:c=c.split(" ")));
g=0;
for(m=c.length;
g<m;
g++)delete j[c[g]];

if(!(d?e:f.isEmptyObject)(j))return
}if(d||!(delete n[q].data,!e(n[q])))v?f.cleanData([b],!0):f.support.deleteExpando||n!=n.window?delete n[q]:n[q]=null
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
data:function(b,t){
var s,j,e,g,v,m=this[0],n=0,q=null;
if(b===c){
if(this.length&&(q=f.data(m),1===m.nodeType&&!f._data(m,"parsedAttrs"))){
e=m.attributes;
for(v=e.length;
n<
v;
n++)g=e[n].name,g.indexOf("data-")||(g=f.camelCase(g.substring(5)),d(m,g,q[g]));
f._data(m,"parsedAttrs",!0)
}return q
}return"object"==typeof b?this.each(function(){
f.data(this,b)
}):(s=b.split(".",2),s[1]=s[1]?"."+s[1]:"",j=s[1]+"!",f.access(this,function(t){
if(t===c)return q=this.triggerHandler("getData"+j,[s[0]]),q===c&&m&&(q=f.data(m,b),q=d(m,b,q)),q===c&&s[1]?this.data(s[0]):q;
s[1]=t;
this.each(function(){
var c=f(this);
c.triggerHandler("setData"+j,s);
f.data(this,b,t);
c.triggerHandler("changeData"+
j,s)
})
},null,t,1<arguments.length,null,!1))
},removeData:function(b){
return this.each(function(){
f.removeData(this,b)
})
}
});
f.extend({
queue:function(b,c,d){
var j;
if(b)return c=(c||"fx")+"queue",j=f._data(b,c),d&&(!j||f.isArray(d)?j=f._data(b,c,f.makeArray(d)):j.push(d)),j||[]
},dequeue:function(b,c){
c=c||"fx";
var d=f.queue(b,c),j=d.length,e=d.shift(),g=f._queueHooks(b,c),v=function(){
f.dequeue(b,c)
};
"inprogress"===e&&(e=d.shift(),j--);
e&&("fx"===c&&d.unshift("inprogress"),delete g.stop,e.call(b,v,g));

!j&&g&&g.empty.fire()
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
queue:function(b,t){
var d=2;
return"string"!=typeof b&&(t=b,b="fx",d--),arguments.length<d?f.queue(this[0],b):t===c?this:this.each(function(){
var c=f.queue(this,b,t);
f._queueHooks(this,b);
"fx"===b&&"inprogress"!==c[0]&&f.dequeue(this,b)
})
},dequeue:function(b){
return this.each(function(){
f.dequeue(this,
b)
})
},delay:function(b,c){
return b=f.fx?f.fx.speeds[b]||b:b,c=c||"fx",this.queue(c,function(c,t){
var d=setTimeout(c,b);
t.stop=function(){
clearTimeout(d)
}
})
},clearQueue:function(b){
return this.queue(b||"fx",[])
},promise:function(b,t){
var d,j=1,e=f.Deferred(),g=this,v=this.length,m=function(){
--j||e.resolveWith(g,[g])
};
"string"!=typeof b&&(t=b,b=c);
for(b=b||"fx";
v--;
)(d=f._data(g[v],b+"queueHooks"))&&d.empty&&(j++,d.empty.add(m));
return m(),e.promise(t)
}
});
var Z,Ib,Jb,Kb=/[\t\r\n]/g,Nc=/\r/g,Oc=/^(?:button|input)$/i,
Pc=/^(?:button|input|object|select|textarea)$/i,Qc=/^a(?:rea|)$/i,Lb=/^(?:autofocus|autoplay|async|checked|controls|defer|disabled|hidden|loop|multiple|open|readonly|required|scoped|selected)$/i,Mb=f.support.getSetAttribute;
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
}catch(t){

}
})
},addClass:function(b){
var c,d,j,e,g,v,m;
if(f.isFunction(b))return this.each(function(c){
f(this).addClass(b.call(this,c,this.className))
});
if(b&&"string"==typeof b){
c=b.split(ea);
d=0;
for(j=this.length;
d<j;
d++)if(e=this[d],1===e.nodeType)if(!e.className&&1===c.length)e.className=b;
else{
g=" "+e.className+" ";
v=0;
for(m=c.length;
v<m;
v++)0>g.indexOf(" "+c[v]+" ")&&(g+=c[v]+" ");
e.className=f.trim(g)
}
}return this
},removeClass:function(b){
var d,
s,j,e,g,v,m;
if(f.isFunction(b))return this.each(function(c){
f(this).removeClass(b.call(this,c,this.className))
});
if(b&&"string"==typeof b||b===c){
d=(b||"").split(ea);
v=0;
for(m=this.length;
v<m;
v++)if(j=this[v],1===j.nodeType&&j.className){
s=(" "+j.className+" ").replace(Kb," ");
e=0;
for(g=d.length;
e<g;
e++)for(;
0<=s.indexOf(" "+d[e]+" ");
)s=s.replace(" "+d[e]+" "," ");
j.className=b?f.trim(s):""
}
}return this
},toggleClass:function(b,c){
var d=typeof b,j="boolean"==typeof c;
return f.isFunction(b)?this.each(function(d){
f(this).toggleClass(b.call(this,
d,this.className,c),c)
}):this.each(function(){
if("string"===d)for(var e,g=0,v=f(this),m=c,n=b.split(ea);
e=n[g++];
)m=j?m:!v.hasClass(e),v[m?"addClass":"removeClass"](e);
else if("undefined"===d||"boolean"===d)this.className&&f._data(this,"__className__",this.className),this.className=this.className||!1===b?"":f._data(this,"__className__")||""
})
},hasClass:function(b){
b=" "+b+" ";
for(var c=0,d=this.length;
c<d;
c++)if(1===this[c].nodeType&&0<=(" "+this[c].className+" ").replace(Kb," ").indexOf(b))return!0;

return!1
},val:function(b){
var d,s,j,e=this[0];
if(arguments.length)return j=f.isFunction(b),this.each(function(s){
var e,g=f(this);
if(1===this.nodeType&&(j?e=b.call(this,s,g.val()):e=b,null==e?e="":"number"==typeof e?e+="":f.isArray(e)&&(e=f.map(e,function(b){
return null==b?"":b+""
})),d=f.valHooks[this.type]||f.valHooks[this.nodeName.toLowerCase()],!d||!("set"in d)||d.set(this,e,"value")===c))this.value=e
});
if(e)return d=f.valHooks[e.type]||f.valHooks[e.nodeName.toLowerCase()],d&&"get"in d&&(s=d.get(e,
"value"))!==c?s:(s=e.value,"string"==typeof s?s.replace(Nc,""):null==s?"":s)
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
var c,d,j=b.selectedIndex,e=[],g=b.options,v="select-one"===b.type;
if(0>j)return null;
b=v?j:0;
for(d=v?j+1:g.length;
b<d;
b++)if(c=g[b],c.selected&&(f.support.optDisabled?!c.disabled:null===c.getAttribute("disabled"))&&(!c.parentNode.disabled||!f.nodeName(c.parentNode,"optgroup"))){
c=f(c).val();

if(v)return c;
e.push(c)
}return v&&!e.length&&g.length?f(g[j]).val():e
},set:function(b,c){
var d=f.makeArray(c);
return f(b).find("option").each(function(){
this.selected=0<=f.inArray(f(this).val(),d)
}),d.length||(b.selectedIndex=-1),d
}
}
},attrFn:{

},attr:function(b,d,s,j){
var e,g,v=b.nodeType;
if(b&&!(3===v||8===v||2===v)){
if(j&&f.isFunction(f.fn[d]))return f(b)[d](s);
if("undefined"==typeof b.getAttribute)return f.prop(b,d,s);
(j=1!==v||!f.isXMLDoc(b))&&(d=d.toLowerCase(),g=f.attrHooks[d]||(Lb.test(d)?Ib:
Z));
if(s!==c){
if(null===s){
f.removeAttr(b,d);
return
}return g&&"set"in g&&j&&(e=g.set(b,s,d))!==c?e:(b.setAttribute(d,s+""),s)
}return g&&"get"in g&&j&&null!==(e=g.get(b,d))?e:(e=b.getAttribute(d),null===e?c:e)
}
},removeAttr:function(b,c){
var d,j,e,g,v=0;
if(c&&1===b.nodeType)for(j=c.split(ea);
v<j.length;
v++)(e=j[v])&&(d=f.propFix[e]||e,g=Lb.test(e),g||f.attr(b,e,""),b.removeAttribute(Mb?e:d),g&&d in b&&(b[d]=!1))
},attrHooks:{
type:{
set:function(b,c){
if(Oc.test(b.nodeName)&&b.parentNode)f.error("type property can't be changed");

else if(!f.support.radioValue&&"radio"===c&&f.nodeName(b,"input")){
var d=b.value;
return b.setAttribute("type",c),d&&(b.value=d),c
}
}
},value:{
get:function(b,c){
return Z&&f.nodeName(b,"button")?Z.get(b,c):c in b?b.value:null
},set:function(b,c,d){
if(Z&&f.nodeName(b,"button"))return Z.set(b,c,d);
b.value=c
}
}
},propFix:{
tabindex:"tabIndex",readonly:"readOnly","for":"htmlFor","class":"className",maxlength:"maxLength",cellspacing:"cellSpacing",cellpadding:"cellPadding",rowspan:"rowSpan",colspan:"colSpan",usemap:"useMap",
frameborder:"frameBorder",contenteditable:"contentEditable"
},prop:function(b,d,j){
var e,g,m,v=b.nodeType;
if(b&&!(3===v||8===v||2===v))return m=1!==v||!f.isXMLDoc(b),m&&(d=f.propFix[d]||d,g=f.propHooks[d]),j!==c?g&&"set"in g&&(e=g.set(b,j,d))!==c?e:b[d]=j:g&&"get"in g&&null!==(e=g.get(b,d))?e:b[d]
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
e=f.prop(b,d);
return!0===e||"boolean"!=typeof e&&(j=b.getAttributeNode(d))&&!1!==j.nodeValue?d.toLowerCase():c
},set:function(b,c,d){
var j;
return!1===c?f.removeAttr(b,d):(j=f.propFix[d]||d,j in b&&(b[j]=!0),b.setAttribute(d,d.toLowerCase())),d
}
};
Mb||(Jb={
name:!0,id:!0,coords:!0
},Z=f.valHooks.button={
get:function(b,d){
var j;
return j=b.getAttributeNode(d),j&&(Jb[d]?""!==j.value:j.specified)?j.value:c
},set:function(b,c,d){
var j=b.getAttributeNode(d);
return j||(j=z.createAttribute(d),b.setAttributeNode(j)),
j.value=c+""
}
},f.each(["width","height"],function(b,c){
f.attrHooks[c]=f.extend(f.attrHooks[c],{
set:function(b,u){
if(""===u)return b.setAttribute(c,"auto"),u
}
})
}),f.attrHooks.contenteditable={
get:Z.get,set:function(b,c,d){
""===c&&(c="false");
Z.set(b,c,d)
}
});
f.support.hrefNormalized||f.each(["href","src","width","height"],function(b,d){
f.attrHooks[d]=f.extend(f.attrHooks[d],{
get:function(b){
b=b.getAttribute(d,2);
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
var $a=/^(?:textarea|input|select)$/i,Nb=/^([^\.]*|)(?:\.(.+)|)$/,Rc=/(?:^|\s)hover(\.\S+|)\b/,Sc=/^key/,Tc=/^(?:mouse|contextmenu)|click/,Ob=/^(?:focusinfocus|focusoutblur)$/,Pb=function(b){
return f.event.special.hover?b:b.replace(Rc,"mouseenter$1 mouseleave$1")
};
f.event={
add:function(b,d,j,e,g){
var m,v,n,q,l,x,r,p,y;
if(!(3===b.nodeType||8===b.nodeType||!d||!j||!(m=f._data(b)))){
j.handler&&(r=j,j=r.handler,g=r.selector);

j.guid||(j.guid=f.guid++);
(n=m.events)||(m.events=n={

});
(v=m.handle)||(m.handle=v=function(b){
return"undefined"!=typeof f&&(!b||f.event.triggered!==b.type)?f.event.dispatch.apply(v.elem,arguments):c
},v.elem=b);
d=f.trim(Pb(d)).split(" ");
for(m=0;
m<d.length;
m++){
q=Nb.exec(d[m])||[];
l=q[1];
x=(q[2]||"").split(".").sort();
y=f.event.special[l]||{

};
l=(g?y.delegateType:y.bindType)||l;
y=f.event.special[l]||{

};
q=f.extend({
type:l,origType:q[1],data:e,handler:j,guid:j.guid,selector:g,needsContext:g&&f.expr.match.needsContext.test(g),
namespace:x.join(".")
},r);
p=n[l];
if(!p&&(p=n[l]=[],p.delegateCount=0,!y.setup||!1===y.setup.call(b,e,x,v)))b.addEventListener?b.addEventListener(l,v,!1):b.attachEvent&&b.attachEvent("on"+l,v);
y.add&&(y.add.call(b,q),q.handler.guid||(q.handler.guid=j.guid));
g?p.splice(p.delegateCount++,0,q):p.push(q);
f.event.global[l]=!0
}b=null
}
},global:{

},remove:function(b,c,d,j,e){
var g,m,n,q,l,x,r,p,y,A,z=f.hasData(b)&&f._data(b);
if(z&&(r=z.events)){
c=f.trim(Pb(c||"")).split(" ");
for(g=0;
g<c.length;
g++)if(m=Nb.exec(c[g])||
[],n=q=m[1],m=m[2],n){
p=f.event.special[n]||{

};
n=(j?p.delegateType:p.bindType)||n;
y=r[n]||[];
l=y.length;
m=m?RegExp("(^|\\.)"+m.split(".").sort().join("\\.(?:.*\\.|)")+"(\\.|$)"):null;
for(x=0;
x<y.length;
x++)A=y[x],(e||q===A.origType)&&(!d||d.guid===A.guid)&&(!m||m.test(A.namespace))&&(!j||j===A.selector||"**"===j&&A.selector)&&(y.splice(x--,1),A.selector&&y.delegateCount--,p.remove&&p.remove.call(b,A));
0===y.length&&l!==y.length&&((!p.teardown||!1===p.teardown.call(b,m,z.handle))&&f.removeEvent(b,
n,z.handle),delete r[n])
}else for(n in r)f.event.remove(b,n+c[g],d,j,!0);
f.isEmptyObject(r)&&(delete z.handle,f.removeData(b,"events",!0))
}
},customEvent:{
getData:!0,setData:!0,changeData:!0
},trigger:function(u,d,j,e){
if(!j||3!==j.nodeType&&8!==j.nodeType){
var g,m,v,n,q,l,x,r=u.type||u;
n=[];
if(!Ob.test(r+f.event.triggered)&&(0<=r.indexOf("!")&&(r=r.slice(0,-1),g=!0),0<=r.indexOf(".")&&(n=r.split("."),r=n.shift(),n.sort()),j&&!f.event.customEvent[r]||f.event.global[r]))if(u="object"==typeof u?u[f.expando]?
u:new f.Event(r,u):new f.Event(r),u.type=r,u.isTrigger=!0,u.exclusive=g,u.namespace=n.join("."),u.namespace_re=u.namespace?RegExp("(^|\\.)"+n.join("\\.(?:.*\\.|)")+"(\\.|$)"):null,n=0>r.indexOf(":")?"on"+r:"",j){
if(u.result=c,u.target||(u.target=j),d=null!=d?f.makeArray(d):[],d.unshift(u),q=f.event.special[r]||{

},!(q.trigger&&!1===q.trigger.apply(j,d))){
x=[[j,q.bindType||r]];
if(!e&&!q.noBubble&&!f.isWindow(j)){
m=q.delegateType||r;
g=Ob.test(m+r)?j:j.parentNode;
for(v=j;
g;
g=g.parentNode)x.push([g,m]),
v=g;
v===(j.ownerDocument||z)&&x.push([v.defaultView||v.parentWindow||b,m])
}for(m=0;
m<x.length&&!u.isPropagationStopped();
m++)g=x[m][0],u.type=x[m][1],(l=(f._data(g,"events")||{

})[u.type]&&f._data(g,"handle"))&&l.apply(g,d),(l=n&&g[n])&&f.acceptData(g)&&l.apply&&!1===l.apply(g,d)&&u.preventDefault();
return u.type=r,!e&&!u.isDefaultPrevented()&&(!q._default||!1===q._default.apply(j.ownerDocument,d))&&("click"!==r||!f.nodeName(j,"a"))&&f.acceptData(j)&&n&&j[r]&&("focus"!==r&&"blur"!==r||0!==u.target.offsetWidth)&&
!f.isWindow(j)&&(v=j[n],v&&(j[n]=null),f.event.triggered=r,j[r](),f.event.triggered=c,v&&(j[n]=v)),u.result
}
}else for(m in j=f.cache,j)j[m].events&&j[m].events[r]&&f.event.trigger(u,d,j[m].handle.elem,!0)
}
},dispatch:function(u){
u=f.event.fix(u||b.event);
var d,j,e,g,m,v,n=(f._data(this,"events")||{

})[u.type]||[],q=n.delegateCount,l=X.call(arguments),r=!u.exclusive&&!u.namespace,x=f.event.special[u.type]||{

},p=[];
l[0]=u;
u.delegateTarget=this;
if(!(x.preDispatch&&!1===x.preDispatch.call(this,u))){
if(q&&
(!u.button||"click"!==u.type))for(j=u.target;
j!=this;
j=j.parentNode||this)if(!0!==j.disabled||"click"!==u.type){
g={

};
m=[];
for(d=0;
d<q;
d++)e=n[d],v=e.selector,g[v]===c&&(g[v]=e.needsContext?0<=f(v,this).index(j):f.find(v,this,null,[j]).length),g[v]&&m.push(e);
m.length&&p.push({
elem:j,matches:m
})
}n.length>q&&p.push({
elem:this,matches:n.slice(q)
});
for(d=0;
d<p.length&&!u.isPropagationStopped();
d++){
g=p[d];
u.currentTarget=g.elem;
for(j=0;
j<g.matches.length&&!u.isImmediatePropagationStopped();
j++)if(e=g.matches[j],
r||!u.namespace&&!e.namespace||u.namespace_re&&u.namespace_re.test(e.namespace))u.data=e.data,u.handleObj=e,e=((f.event.special[e.origType]||{

}).handle||e.handler).apply(g.elem,l),e!==c&&(u.result=e,!1===e&&(u.preventDefault(),u.stopPropagation()))
}return x.postDispatch&&x.postDispatch.call(this,u),u.result
}
},props:"attrChange attrName relatedNode srcElement altKey bubbles cancelable ctrlKey currentTarget eventPhase metaKey relatedTarget shiftKey target timeStamp view which".split(" "),fixHooks:{

},
keyHooks:{
props:["char","charCode","key","keyCode"],filter:function(b,c){
return null==b.which&&(b.which=null!=c.charCode?c.charCode:c.keyCode),b
}
},mouseHooks:{
props:"button buttons clientX clientY fromElement offsetX offsetY pageX pageY screenX screenY toElement".split(" "),filter:function(b,d){
var j,f,e,g=d.button,m=d.fromElement;
return null==b.pageX&&null!=d.clientX&&(j=b.target.ownerDocument||z,f=j.documentElement,e=j.body,b.pageX=d.clientX+(f&&f.scrollLeft||e&&e.scrollLeft||0)-(f&&f.clientLeft||
e&&e.clientLeft||0),b.pageY=d.clientY+(f&&f.scrollTop||e&&e.scrollTop||0)-(f&&f.clientTop||e&&e.clientTop||0)),!b.relatedTarget&&m&&(b.relatedTarget=m===b.target?d.toElement:m),!b.which&&g!==c&&(b.which=g&1?1:g&2?3:g&4?2:0),b
}
},fix:function(b){
if(b[f.expando])return b;
var c,d,j=b,e=f.event.fixHooks[b.type]||{

},g=e.props?this.props.concat(e.props):this.props;
b=f.Event(j);
for(c=g.length;
c;
)d=g[--c],b[d]=j[d];
return b.target||(b.target=j.srcElement||z),3===b.target.nodeType&&(b.target=b.target.parentNode),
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
f.isWindow(this)&&(this.onbeforeunload=d)
},teardown:function(b,c){
this.onbeforeunload===c&&(this.onbeforeunload=null)
}
}
},simulate:function(b,c,d,j){
b=f.extend(new f.Event,d,{
type:b,isSimulated:!0,originalEvent:{

}
});
j?f.event.trigger(b,null,c):f.event.dispatch.call(c,b);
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
var d,u=b.relatedTarget,j=b.handleObj;
if(!u||u!==this&&!f.contains(this,u))b.type=j.origType,d=j.handler.apply(this,arguments),b.type=c;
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
if($a.test(this.nodeName)){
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
$a.test(b.nodeName)&&!f._data(b,"_change_attached")&&(f.event.add(b,"change._change",function(b){
this.parentNode&&!b.isSimulated&&!b.isTrigger&&
f.event.simulate("change",this.parentNode,b,!0)
}),f._data(b,"_change_attached",!0))
})
},handle:function(b){
var c=b.target;
if(this!==c||b.isSimulated||b.isTrigger||"radio"!==c.type&&"checkbox"!==c.type)return b.handleObj.handler.apply(this,arguments)
},teardown:function(){
return f.event.remove(this,"._change"),!$a.test(this.nodeName)
}
});
f.support.focusinBubbles||f.each({
focus:"focusin",blur:"focusout"
},function(b,c){
var d=0,j=function(b){
f.event.simulate(c,b.target,f.event.fix(b),!0)
};
f.event.special[c]=
{
setup:function(){
0===d++&&z.addEventListener(b,j,!0)
},teardown:function(){
0===--d&&z.removeEventListener(b,j,!0)
}
}
});
f.fn.extend({
on:function(b,d,j,e,m){
var n,v;
if("object"==typeof b){
"string"!=typeof d&&(j=j||d,d=c);
for(v in b)this.on(v,d,j,b[v],m);
return this
}null==j&&null==e?(e=d,j=d=c):null==e&&("string"==typeof d?(e=j,j=c):(e=j,j=d,d=c));
if(!1===e)e=g;
else if(!e)return this;
return 1===m&&(n=e,e=function(b){
return f().off(b),n.apply(this,arguments)
},e.guid=n.guid||(n.guid=f.guid++)),this.each(function(){
f.event.add(this,
b,e,j,d)
})
},one:function(b,c,d,j){
return this.on(b,c,d,j,1)
},off:function(b,d,j){
var e,m;
if(b&&b.preventDefault&&b.handleObj)return e=b.handleObj,f(b.delegateTarget).off(e.namespace?e.origType+"."+e.namespace:e.origType,e.selector,e.handler),this;
if("object"==typeof b){
for(m in b)this.off(m,d,b[m]);
return this
}if(!1===d||"function"==typeof d)j=d,d=c;
return!1===j&&(j=g),this.each(function(){
f.event.remove(this,b,j,d)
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
},delegate:function(b,c,d,j){
return this.on(c,b,d,j)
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
b.guid||f.guid++,j=0,e=function(d){
var s=(f._data(this,"lastToggle"+b.guid)||0)%j;
return f._data(this,"lastToggle"+b.guid,s+1),d.preventDefault(),c[s].apply(this,arguments)||!1
};
for(e.guid=d;
j<c.length;
)c[j++].guid=d;
return this.click(e)
},hover:function(b,c){
return this.mouseenter(b).mouseleave(c||b)
}
});
f.each("blur focus focusin focusout load resize scroll unload click dblclick mousedown mouseup mousemove mouseover mouseout mouseenter mouseleave change select submit keydown keypress keyup error contextmenu".split(" "),
function(b,c){
f.fn[c]=function(b,d){
return null==d&&(d=b,b=null),0<arguments.length?this.on(c,null,b,d):this.trigger(c)
};
Sc.test(c)&&(f.event.fixHooks[c]=f.event.keyHooks);
Tc.test(c)&&(f.event.fixHooks[c]=f.event.mouseHooks)
});
var Uc=b,H=function(b,c,d,j){
d=d||[];
c=c||U;
var f,e,g,m,n=c.nodeType;
if(!b||"string"!=typeof b)return d;
if(1!==n&&9!==n)return[];
g=Ha(c);
if(!g&&!j&&(f=Vc.exec(b)))if(m=f[1])if(9===n){
e=c.getElementById(m);
if(!e||!e.parentNode)return d;
if(e.id===m)return d.push(e),d
}else{
if(c.ownerDocument&&
(e=c.ownerDocument.getElementById(m))&&Qb(c,e)&&e.id===m)return d.push(e),d
}else{
if(f[2])return ma.apply(d,na.call(c.getElementsByTagName(b),0)),d;
if((m=f[3])&&Rb&&c.getElementsByClassName)return ma.apply(d,na.call(c.getElementsByClassName(m),0)),d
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
for(var f,e=b([],d.length,c),g=e.length;
g--;
)d[f=e[g]]&&(d[f]=!(j[f]=d[f]))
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
var d,j,f,e,g,m,n;
if(g=Tb[J][b])return c?0:g.slice(0);
g=b;
m=[];
for(n=K.preFilter;
g;
){
if(!d||(j=Wc.exec(g)))j&&(g=g.slice(j[0].length)),m.push(f=[]);
d=!1;
if(j=Xc.exec(g))f.push(d=new Ub(j.shift())),g=g.slice(d.length),d.type=j[0].replace(Ia," ");
for(e in K.filter)(j=Ka[e].exec(g))&&
(!n[e]||(j=n[e](j,U,!0)))&&(f.push(d=new Ub(j.shift())),g=g.slice(d.length),d.type=e,d.matches=j);
if(!d)break
}return c?g.length:g?H.error(b):Tb(b,m).slice(0)
},cb=function(b,c,d){
var j=c.dir,f=d&&"parentNode"===c.dir,e=Yc++;
return c.first?function(c,d,t){
for(;
c=c[j];
)if(f||1===c.nodeType)return b(c,d,t)
}:function(c,d,t){
if(t)for(;
c=c[j];
){
if((f||1===c.nodeType)&&b(c,d,t))return c
}else for(var s,g=ta+" "+e+" ",m=g+bb;
c=c[j];
)if(f||1===c.nodeType){
if((s=c[J])===m)return c.sizset;
if("string"==typeof s&&
0===s.indexOf(g)){
if(c.sizset)return c
}else{
c[J]=m;
if(b(c,d,t))return c.sizset=!0,c;
c.sizset=!1
}
}
}
},db=function(b){
return 1<b.length?function(c,d,j){
for(var f=b.length;
f--;
)if(!b[f](c,d,j))return!1;
return!0
}:b[0]
},Ma=function(b,c,d,j,f){
for(var e,g=[],m=0,n=b.length,q=null!=c;
m<n;
m++)if(e=b[m])if(!d||d(e,j,f))g.push(e),q&&c.push(m);
return g
},eb=function(b,c,d,j,f,e){
return j&&!j[J]&&(j=eb(j)),f&&!f[J]&&(f=eb(f,e)),V(function(e,g,m,n){
if(!e||!f){
var q,l,r=[],x=[],N=g.length;
if(!(l=e)){
l=c||"*";
var p=
m.nodeType?[m]:m,y=[];
q=0;
for(var A=p.length;
q<A;
q++)H(l,p[q],y,e);
l=y
}p=b&&(e||!c)?Ma(l,r,b,m,n):l;
y=d?f||(e?b:N||j)?[]:g:p;
d&&d(p,y,m,n);
if(j){
l=Ma(y,x);
j(l,[],m,n);
for(m=l.length;
m--;
)if(q=l[m])y[x[m]]=!(p[x[m]]=q)
}if(e)for(m=b&&y.length;
m--;
){
if(q=y[m])e[r[m]]=!(g[r[m]]=q)
}else y=Ma(y===g?y.splice(N,y.length):y),f?f(null,g,y,n):ma.apply(g,y)
}
})
},fb=function(b){
var c,d,j,f=b.length,e=K.relative[b[0].type];
d=e||K.relative[" "];
for(var g=e?1:0,m=cb(function(b){
return b===c
},d,!0),n=cb(function(b){
return-1<
Vb.call(c,b)
},d,!0),q=[function(b,d,j){
return!e&&(j||d!==Na)||((c=d).nodeType?m(b,d,j):n(b,d,j))
}];
g<f;
g++)if(d=K.relative[b[g].type])q=[cb(db(q),d)];
else{
d=K.filter[b[g].type].apply(null,b[g].matches);
if(d[J]){
for(j=++g;
j<f&&!K.relative[b[j].type];
j++);
return eb(1<g&&db(q),1<g&&b.slice(0,g-1).join("").replace(Ia,"$1"),d,g<j&&fb(b.slice(g,j)),j<f&&fb(b=b.slice(j)),j<f&&b.join(""))
}q.push(d)
}return db(q)
},ab=function(b,c,d,j,f){
var e,g,m,n,q=La(b);
if(!j&&1===q.length){
g=q[0]=q[0].slice(0);
if(2<g.length&&
"ID"===(m=g[0]).type&&9===c.nodeType&&!f&&K.relative[g[1].type]){
c=K.find.ID(m.matches[0].replace(ia,""),c,f)[0];
if(!c)return d;
b=b.slice(g.shift().length)
}for(e=Ka.POS.test(b)?-1:g.length-1;
0<=e;
e--){
m=g[e];
if(K.relative[n=m.type])break;
if(n=K.find[n])if(j=n(m.matches[0].replace(ia,""),gb.test(g[0].type)&&c.parentNode||c,f)){
g.splice(e,1);
b=j.length&&g.join("");
if(!b)return ma.apply(d,na.call(j,0)),d;
break
}
}
}return hb(b,q)(j,c,f,d,gb.test(b)),d
},Wb=function(){

},bb,ib,K,Oa,Ha,Qb,hb,jb,ua,Na,Xb=!0,
J=("sizcache"+Math.random()).replace(".",""),Ub=String,U=Uc.document,T=U.documentElement,ta=0,Yc=0,Zc=[].pop,ma=[].push,na=[].slice,Vb=[].indexOf||function(b){
for(var c=0,d=this.length;
c<d;
c++)if(this[c]===b)return c;
return-1
},V=function(b,c){
return b[J]=null==c||c,b
},kb=function(){
var b={

},c=[];
return V(function(d,j){
return c.push(d)>K.cacheLength&&delete b[c.shift()],b[d]=j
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
Oa=H.getText=function(b){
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
Ha=H.isXML=function(b){
return(b=b&&(b.ownerDocument||b).documentElement)?"HTML"!==b.nodeName:!1
};
Qb=H.contains=T.contains?function(b,c){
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
H.attr=function(b,c){
var d,j=Ha(b);
return j||(c=c.toLowerCase()),(d=K.attrHandle[c])?d(b):j||ed?b.getAttribute(c):(d=b.getAttributeNode(c),d?"boolean"==typeof b[c]?b[c]?c:null:d.specified?d.value:null:null)
};
K=H.selectors={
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
for(var j,f=[],e=0;
j=d[e];
e++)1===j.nodeType&&f.push(j);
return f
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
return b[1]=b[1].toLowerCase(),"nth"===b[1]?(b[2]||H.error(b[0]),b[3]=+(b[3]?b[4]+(b[5]||1):
2*("even"===b[2]||"odd"===b[2])),b[4]=+(b[6]+b[7]||"odd"===b[2])):b[2]&&H.error(b[0]),b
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
var c=Yb[J][b];
return c||(c=Yb(b,RegExp("(^|[\\x20\\t\\r\\n\\f])"+b+"([\\x20\\t\\r\\n\\f]|$)"))),function(b){
return c.test(b.className||"undefined"!==typeof b.getAttribute&&b.getAttribute("class")||"")
}
},ATTR:function(b,c,d){
return function(j){
j=H.attr(j,b);
return null==j?"!="===c:c?(j+="","="===
c?j===d:"!="===c?j!==d:"^="===c?d&&0===j.indexOf(d):"*="===c?d&&-1<j.indexOf(d):"$="===c?d&&j.substr(j.length-d.length)===d:"~="===c?-1<(" "+j+" ").indexOf(d):"|="===c?j===d||j.substr(0,d.length+1)===d+"-":!1):!0
}
},CHILD:function(b,c,d,j){
return"nth"===b?function(b){
var c,f;
c=b.parentNode;
if(1===d&&0===j)return!0;
if(c){
f=0;
for(c=c.firstChild;
c&&!(1===c.nodeType&&(f++,b===c));
c=c.nextSibling);

}return f-=j,f===d||0===f%d&&0<=f/d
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
var d,j=K.pseudos[b]||K.setFilters[b.toLowerCase()]||H.error("unsupported pseudo: "+b);
return j[J]?j(c):1<j.length?(d=[b,b,"",c],K.setFilters.hasOwnProperty(b.toLowerCase())?V(function(b,d){
for(var f,u=j(b,c),e=u.length;
e--;
)f=Vb.call(b,u[e]),b[f]=!(d[f]=u[e])
}):function(b){
return j(b,0,d)
}):j
}
},pseudos:{
not:V(function(b){
var c=[],d=[],j=hb(b.replace(Ia,"$1"));

return j[J]?V(function(b,c,d,f){
f=j(b,null,f,[]);
for(var u=b.length;
u--;
)if(d=f[u])b[u]=!(c[u]=d)
}):function(b,f,u){
return c[0]=b,j(c,null,u,d),!d.pop()
}
}),has:V(function(b){
return function(c){
return 0<H(b,c).length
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
var d,j,f=[],e=[];
d=b.parentNode;
j=c.parentNode;
var g=d;
if(d===j)return Ja(b,c);
if(!d)return-1;
if(!j)return 1;
for(;
g;
)f.unshift(g),g=g.parentNode;
for(g=j;
g;
)e.unshift(g),g=g.parentNode;
d=f.length;
j=e.length;
for(g=0;
g<d&&g<j;
g++)if(f[g]!==e[g])return Ja(f[g],e[g]);
return g===d?Ja(b,e[g],-1):Ja(f[g],c,1)
};
[0,0].sort(jb);
Xb=!ua;
H.uniqueSort=function(b){
var c,d=1;
ua=Xb;
b.sort(jb);
if(ua)for(;
c=b[d];
d++)c===b[d-1]&&b.splice(d--,1);

return b
};
H.error=function(b){
throw Error("Syntax error, unrecognized expression: "+b);

};
hb=H.compile=function(b,c){
var d,j=[],f=[],e=Zb[J][b];
if(!e){
c||(c=La(b));
for(d=c.length;
d--;
)e=fb(c[d]),e[J]?j.push(e):f.push(e);
var g=0<j.length,m=0<f.length,n=function(b,c,d,e,u){
var t,s,q=[],l=0,r="0",x=b&&[],p=null!=u,y=Na,N=b||m&&K.find.TAG("*",u&&c.parentNode||c),A=ta+=null==y?1:Math.E;
for(p&&(Na=c!==U&&c,bb=n.el);
null!=(u=N[r]);
r++){
if(m&&u){
for(t=0;
s=f[t];
t++)if(s(u,c,d)){
e.push(u);
break
}p&&(ta=A,bb=
++n.el)
}g&&((u=!s&&u)&&l--,b&&x.push(u))
}l+=r;
if(g&&r!==l){
for(t=0;
s=j[t];
t++)s(x,q,c,d);
if(b){
if(0<l)for(;
r--;
)!x[r]&&!q[r]&&(q[r]=Zc.call(e));
q=Ma(q)
}ma.apply(e,q);
p&&!b&&0<q.length&&1<l+j.length&&H.uniqueSort(e)
}return p&&(ta=A,Na=y),x
};
d=(n.el=0,g?V(n):n);
e=Zb(b,d)
}return e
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
ab=function(b,c,d,j,f){
if(!j&&!f&&(!W||!W.test(b))){
var e,g,m=!0,n=J;
g=c;
e=9===c.nodeType&&b;
if(1===c.nodeType&&"object"!==c.nodeName.toLowerCase()){
e=La(b);
(m=c.getAttribute("id"))?n=m.replace(hd,"\\$&"):c.setAttribute("id",n);
n="[id='"+n+"'] ";
for(g=e.length;
g--;
)e[g]=n+e[g].join("");
g=gb.test(b)&&c.parentNode||c;
e=e.join(",")
}if(e)try{
return ma.apply(d,na.call(g.querySelectorAll(e),0)),d
}catch(q){

}finally{
m||c.removeAttribute("id")
}
}return gd(b,c,d,j,f)
};
Qa&&
(aa(function(b){
ac=Qa.call(b,"div");
try{
Qa.call(b,"[test!='']:sizzle"),Pa.push("!=",lb)
}catch(c){

}
}),Pa=RegExp(Pa.join("|")),H.matchesSelector=function(b,c){
c=c.replace(id,"='$1']");
if(!Ha(b)&&!Pa.test(c)&&(!W||!W.test(c)))try{
var d=Qa.call(b,c);
if(d||ac||b.document&&11!==b.document.nodeType)return d
}catch(j){

}return 0<H(c,null,null,[b]).length
})
}K.pseudos.nth=K.pseudos.eq;
K.filters=Wb.prototype=K.pseudos;
K.setFilters=new Wb;
H.attr=f.attr;
f.find=H;
f.expr=H.selectors;
f.expr[":"]=f.expr.pseudos;
f.unique=
H.uniqueSort;
f.text=H.getText;
f.isXMLDoc=H.isXML;
f.contains=H.contains;
var jd=/Until$/,kd=/^(?:parents|prev(?:Until|All))/,tc=/^.[^:#\[\.,]*$/,bc=f.expr.match.needsContext,ld={
children:!0,contents:!0,next:!0,prev:!0
};
f.fn.extend({
find:function(b){
var c,d,j,e,g,m,n=this;
if("string"!=typeof b)return f(b).filter(function(){
c=0;
for(d=n.length;
c<d;
c++)if(f.contains(n[c],this))return!0
});
m=this.pushStack("","find",b);
c=0;
for(d=this.length;
c<d;
c++)if(j=m.length,f.find(b,this[c],m),0<c)for(e=j;
e<m.length;
e++)for(g=
0;
g<j;
g++)if(m[g]===m[e]){
m.splice(e--,1);
break
}return m
},has:function(b){
var c,d=f(b,this),j=d.length;
return this.filter(function(){
for(c=0;
c<j;
c++)if(f.contains(this,d[c]))return!0
})
},not:function(b){
return this.pushStack(j(this,b,!1),"not",b)
},filter:function(b){
return this.pushStack(j(this,b,!0),"filter",b)
},is:function(b){
return!!b&&("string"==typeof b?bc.test(b)?0<=f(b,this.context).index(this[0]):0<f.filter(b,this).length:0<this.filter(b).length)
},closest:function(b,c){
for(var d,j=0,e=this.length,
g=[],m=bc.test(b)||"string"!=typeof b?f(b,c||this.context):0;
j<e;
j++)for(d=this[j];
d&&d.ownerDocument&&d!==c&&11!==d.nodeType;
){
if(m?-1<m.index(d):f.find.matchesSelector(d,b)){
g.push(d);
break
}d=d.parentNode
}return g=1<g.length?f.unique(g):g,this.pushStack(g,"closest",b)
},index:function(b){
return b?"string"==typeof b?f.inArray(this[0],f(b)):f.inArray(b.jquery?b[0]:b,this):this[0]&&this[0].parentNode?this.prevAll().length:-1
},add:function(b,c){
var d="string"==typeof b?f(b,c):f.makeArray(b&&b.nodeType?
[b]:b),j=f.merge(this.get(),d);
return this.pushStack(p(d[0])||p(j[0])?j:f.unique(j))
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
f.fn[b]=function(d,j){
var e=f.map(this,c,d);
return jd.test(b)||
(j=d),j&&"string"==typeof j&&(e=f.filter(j,e)),e=1<this.length&&!ld[b]?f.unique(e):e,1<this.length&&kd.test(b)&&(e=e.reverse()),this.pushStack(e,b,X.call(arguments).join(","))
}
});
f.extend({
filter:function(b,c,d){
return d&&(b=":not("+b+")"),1===c.length?f.find.matchesSelector(c[0],b)?[c[0]]:[]:f.find.matches(b,c)
},dir:function(b,d,j){
var e=[];
for(b=b[d];
b&&9!==b.nodeType&&(j===c||1!==b.nodeType||!f(b).is(j));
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
},fc=m(z),ob=fc.appendChild(z.createElement("div"));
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
for(var d,j=0;
null!=(d=this[j]);
j++)if(!b||f.filter(b,[d]).length)!c&&1===d.nodeType&&(f.cleanData(d.getElementsByTagName("*")),f.cleanData([d])),d.parentNode&&d.parentNode.removeChild(d);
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

},j=0,e=this.length;
if(b===c)return 1===d.nodeType?d.innerHTML.replace(md,""):c;
if("string"==typeof b&&!pd.test(b)&&(f.support.htmlSerialize||!nb.test(b))&&(f.support.leadingWhitespace||!mb.test(b))&&
!S[(dc.exec(b)||["",""])[1].toLowerCase()]){
b=b.replace(cc,"<$1></$2>");
try{
for(;
j<e;
j++)d=this[j]||{

},1===d.nodeType&&(f.cleanData(d.getElementsByTagName("*")),d.innerHTML=b);
d=0
}catch(g){

}
}d&&this.empty().append(b)
},null,b,arguments.length)
},replaceWith:function(b){
return p(this[0])?this.length?this.pushStack(f(f.isFunction(b)?b():b),"replaceWith",b):this:f.isFunction(b)?this.each(function(c){
var d=f(this),j=d.html();
d.replaceWith(b.call(this,c,j))
}):("string"!=typeof b&&(b=f(b).detach()),this.each(function(){
var c=
this.nextSibling,d=this.parentNode;
f(this).remove();
c?f(c).before(b):f(d).append(b)
}))
},detach:function(b){
return this.remove(b,!0)
},domManip:function(b,d,j){
b=[].concat.apply([],b);
var e,g,m,n=0,q=b[0],l=[],r=this.length;
if(!f.support.checkClone&&1<r&&"string"==typeof q&&ec.test(q))return this.each(function(){
f(this).domManip(b,d,j)
});
if(f.isFunction(q))return this.each(function(e){
var g=f(this);
b[0]=q.call(this,e,d?g.html():c);
g.domManip(b,d,j)
});
if(this[0]){
e=f.buildFragment(b,this,l);
m=e.fragment;

g=m.firstChild;
1===m.childNodes.length&&(m=g);
if(g){
d=d&&f.nodeName(g,"tr");
for(e=e.cacheable||r-1;
n<r;
n++)j.call(d&&f.nodeName(this[n],"table")?this[n].getElementsByTagName("tbody")[0]||this[n].appendChild(this[n].ownerDocument.createElement("tbody")):this[n],n===e?m:f.clone(m,!0,!0))
}m=g=null;
l.length&&f.each(l,function(b,c){
c.src?f.ajax?f.ajax({
url:c.src,type:"GET",dataType:"script",async:!1,global:!1,"throws":!0
}):f.error("no ajax"):f.globalEval((c.text||c.textContent||c.innerHTML||"").replace(sd,
""));
c.parentNode&&c.parentNode.removeChild(c)
})
}return this
}
});
f.buildFragment=function(b,d,j){
var e,g,m,n=b[0];
return d=d||z,d=!d.nodeType&&d[0]||d,d=d.ownerDocument||d,1===b.length&&"string"==typeof n&&512>n.length&&d===z&&"<"===n.charAt(0)&&!qd.test(n)&&(f.support.checkClone||!ec.test(n))&&(f.support.html5Clone||!nb.test(n))&&(g=!0,e=f.fragments[n],m=e!==c),e||(e=d.createDocumentFragment(),f.clean(b,d,e,j),g&&(f.fragments[n]=m&&e)),{
fragment:e,cacheable:g
}
};
f.fragments={

};
f.each({
appendTo:"append",
prependTo:"prepend",insertBefore:"before",insertAfter:"after",replaceAll:"replaceWith"
},function(b,c){
f.fn[b]=function(d){
var j,e=0,g=[];
d=f(d);
var m=d.length;
j=1===this.length&&this[0].parentNode;
if((null==j||j&&11===j.nodeType&&1===j.childNodes.length)&&1===m)return d[c](this[0]),this;
for(;
e<m;
e++)j=(0<e?this.clone(!0):this).get(),f(d[e])[c](j),g=g.concat(j);
return this.pushStack(g,b,d.selector)
}
});
f.extend({
clone:function(b,c,d){
var j,e,g,m;
f.support.html5Clone||f.isXMLDoc(b)||!nb.test("<"+b.nodeName+
">")?m=b.cloneNode(!0):(ob.innerHTML=b.outerHTML,ob.removeChild(m=ob.firstChild));
if((!f.support.noCloneEvent||!f.support.noCloneChecked)&&(1===b.nodeType||11===b.nodeType)&&!f.isXMLDoc(b)){
q(b,m);
j=x(b);
e=x(m);
for(g=0;
j[g];
++g)e[g]&&q(j[g],e[g])
}if(c&&(n(b,m),d)){
j=x(b);
e=x(m);
for(g=0;
j[g];
++g)n(j[g],e[g])
}return m
},clean:function(b,c,d,j){
var e,g,n,q,l,r,x,p=c===z&&fc,A=[];
if(!c||"undefined"==typeof c.createDocumentFragment)c=z;
for(e=0;
null!=(n=b[e]);
e++)if("number"==typeof n&&(n+=""),n){
if("string"==
typeof n)if(od.test(n)){
p=p||m(c);
r=c.createElement("div");
p.appendChild(r);
n=n.replace(cc,"<$1></$2>");
g=(dc.exec(n)||["",""])[1].toLowerCase();
q=S[g]||S._default;
l=q[0];
for(r.innerHTML=q[1]+n+q[2];
l--;
)r=r.lastChild;
if(!f.support.tbody){
l=nd.test(n);
q="table"===g&&!l?r.firstChild&&r.firstChild.childNodes:"<table>"===q[1]&&!l?r.childNodes:[];
for(g=q.length-1;
0<=g;
--g)f.nodeName(q[g],"tbody")&&!q[g].childNodes.length&&q[g].parentNode.removeChild(q[g])
}!f.support.leadingWhitespace&&mb.test(n)&&r.insertBefore(c.createTextNode(mb.exec(n)[0]),
r.firstChild);
n=r.childNodes;
r.parentNode.removeChild(r)
}else n=c.createTextNode(n);
n.nodeType?A.push(n):f.merge(A,n)
}r&&(n=r=p=null);
if(!f.support.appendChecked)for(e=0;
null!=(n=A[e]);
e++)f.nodeName(n,"input")?y(n):"undefined"!=typeof n.getElementsByTagName&&f.grep(n.getElementsByTagName("input"),y);
if(d){
b=function(b){
if(!b.type||rd.test(b.type))return j?j.push(b.parentNode?b.parentNode.removeChild(b):b):d.appendChild(b)
};
for(e=0;
null!=(n=A[e]);
e++)if(!f.nodeName(n,"script")||!b(n))d.appendChild(n),
"undefined"!=typeof n.getElementsByTagName&&(x=f.grep(f.merge([],n.getElementsByTagName("script")),b),A.splice.apply(A,[e+1,0].concat(x)),e+=x.length)
}return A
},cleanData:function(b,c){
for(var d,j,e,g,m=0,n=f.expando,q=f.cache,l=f.support.deleteExpando,r=f.event.special;
null!=(e=b[m]);
m++)if(c||f.acceptData(e))if(d=(j=e[n])&&q[j]){
if(d.events)for(g in d.events)r[g]?f.event.remove(e,g):f.removeEvent(e,g,d.handle);
q[j]&&(delete q[j],l?delete e[n]:e.removeAttribute?e.removeAttribute(n):e[n]=null,f.deletedIds.push(j))
}
}
});

var Ra,ba;
f.uaMatch=function(b){
b=b.toLowerCase();
b=/(chrome)[ \/]([\w.]+)/.exec(b)||/(webkit)[ \/]([\w.]+)/.exec(b)||/(opera)(?:.*version|)[ \/]([\w.]+)/.exec(b)||/(msie) ([\w.]+)/.exec(b)||0>b.indexOf("compatible")&&/(mozilla)(?:.*? rv:([\w.]+)|)/.exec(b)||[];
return{
browser:b[1]||"",version:b[2]||"0"
}
};
Ra=f.uaMatch(yc.userAgent);
ba={

};
Ra.browser&&(ba[Ra.browser]=!0,ba.version=Ra.version);
ba.chrome?ba.webkit=!0:ba.webkit&&(ba.safari=!0);
f.browser=ba;
f.sub=function(){
function b(c,d){
return new b.fn.init(c,
d)
}f.extend(!0,b,this);
b.superclass=this;
b.fn=b.prototype=this();
b.fn.constructor=b;
b.sub=this.sub;
b.fn.init=function(d,j){
return j&&j instanceof f&&!(j instanceof b)&&(j=b(j)),f.fn.init.call(this,d,j,c)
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
},da=["Top","Right","Bottom","Left"],ub=["Webkit","O","Moz","ms"],yd=f.fn.toggle;
f.fn.extend({
css:function(b,d){
return f.access(this,function(b,d,j){
return j!==c?f.style(b,d,j):f.css(b,d)
},b,d,1<arguments.length)
},show:function(){
return F(this,!0)
},hide:function(){
return F(this)
},toggle:function(b,c){
var d="boolean"==typeof b;
return f.isFunction(b)&&f.isFunction(c)?yd.apply(this,arguments):this.each(function(){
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
var d=M(b,"opacity");
return""===d?"1":d
}
}
}
},cssNumber:{
fillOpacity:!0,fontWeight:!0,lineHeight:!0,opacity:!0,orphans:!0,widows:!0,zIndex:!0,zoom:!0
},cssProps:{
"float":f.support.cssFloat?"cssFloat":"styleFloat"
},style:function(b,d,j,e){
if(b&&!(3===b.nodeType||8===b.nodeType||!b.style)){
var g,m,n,q=f.camelCase(d),l=b.style;
d=f.cssProps[q]||(f.cssProps[q]=A(l,q));
n=f.cssHooks[d]||f.cssHooks[q];
if(j===c)return n&&"get"in n&&(g=n.get(b,
!1,e))!==c?g:l[d];
m=typeof j;
"string"===m&&(g=wd.exec(j))&&(j=(g[1]+1)*g[2]+parseFloat(f.css(b,d)),m="number");
if(!(null==j||"number"===m&&isNaN(j)))if("number"===m&&!f.cssNumber[q]&&(j+="px"),!n||!("set"in n)||(j=n.set(b,j,e))!==c)try{
l[d]=j
}catch(r){

}
}
},css:function(b,d,j,e){
var g,m,n,q=f.camelCase(d);
return d=f.cssProps[q]||(f.cssProps[q]=A(b.style,q)),n=f.cssHooks[d]||f.cssHooks[q],n&&"get"in n&&(g=n.get(b,!0,e)),g===c&&(g=M(b,d)),"normal"===g&&d in hc&&(g=hc[d]),j||e!==c?(m=parseFloat(g),j||
f.isNumeric(m)?m||0:g):g
},swap:function(b,c,d){
var j,f={

};
for(j in c)f[j]=b.style[j],b.style[j]=c[j];
d=d.call(b);
for(j in c)b.style[j]=f[j];
return d
}
});
b.getComputedStyle?M=function(c,d){
var j,e,g,m,n=b.getComputedStyle(c,null),q=c.style;
return n&&(j=n[d],""===j&&!f.contains(c.ownerDocument,c)&&(j=f.style(c,d)),va.test(j)&&gc.test(d)&&(e=q.width,g=q.minWidth,m=q.maxWidth,q.minWidth=q.maxWidth=q.width=j,j=n.width,q.width=e,q.minWidth=g,q.maxWidth=m)),j
}:z.documentElement.currentStyle&&(M=function(b,
c){
var d,j,f=b.currentStyle&&b.currentStyle[c],e=b.style;
return null==f&&e&&e[c]&&(f=e[c]),va.test(f)&&!ud.test(c)&&(d=e.left,j=b.runtimeStyle&&b.runtimeStyle.left,j&&(b.runtimeStyle.left=b.currentStyle.left),e.left="fontSize"===c?"1em":f,f=e.pixelLeft+"px",e.left=d,j&&(b.runtimeStyle.left=j)),""===f?"auto":f
});
f.each(["height","width"],function(b,c){
f.cssHooks[c]={
get:function(b,d,j){
if(d)return 0===b.offsetWidth&&vd.test(M(b,"display"))?f.swap(b,xd,function(){
return Y(b,c,j)
}):Y(b,c,j)
},set:function(b,
d,j){
return B(b,d,j?D(b,c,j,f.support.boxSizing&&"border-box"===f.css(b,"boxSizing")):0)
}
}
});
f.support.opacity||(f.cssHooks.opacity={
get:function(b,c){
return td.test((c&&b.currentStyle?b.currentStyle.filter:b.style.filter)||"")?0.01*parseFloat(RegExp.$1)+"":c?"1":""
},set:function(b,c){
var d=b.style,j=b.currentStyle,e=f.isNumeric(c)?"alpha(opacity="+100*c+")":"",g=j&&j.filter||d.filter||"";
d.zoom=1;
if(!(1<=c&&""===f.trim(g.replace(pb,""))&&d.removeAttribute&&(d.removeAttribute("filter"),j&&!j.filter)))d.filter=
pb.test(g)?g.replace(pb,e):g+" "+e
}
});
f(function(){
f.support.reliableMarginRight||(f.cssHooks.marginRight={
get:function(b,c){
return f.swap(b,{
display:"inline-block"
},function(){
if(c)return M(b,"marginRight")
})
}
});
!f.support.pixelPosition&&f.fn.position&&f.each(["top","left"],function(b,c){
f.cssHooks[c]={
get:function(b,d){
if(d){
var j=M(b,c);
return va.test(j)?f(b).position()[c]+"px":j
}
}
}
})
});
f.expr&&f.expr.filters&&(f.expr.filters.hidden=function(b){
return 0===b.offsetWidth&&0===b.offsetHeight||!f.support.reliableHiddenOffsets&&
"none"===(b.style&&b.style.display||M(b,"display"))
},f.expr.filters.visible=function(b){
return!f.expr.filters.hidden(b)
});
f.each({
margin:"",padding:"",border:"Width"
},function(b,c){
f.cssHooks[b+c]={
expand:function(d){
var j="string"==typeof d?d.split(" "):[d],f={

};
for(d=0;
4>d;
d++)f[b+da[d]+c]=j[d]||j[d-2]||j[0];
return f
}
};
gc.test(b)||(f.cssHooks[b+c].set=B)
});
var zd=/%20/g,vc=/\[\]$/,ic=/\r?\n/g,Ad=/^(?:color|date|datetime|datetime-local|email|hidden|month|number|password|range|search|tel|text|time|url|week)$/i,
Bd=/^(?:select|textarea)/i;
f.fn.extend({
serialize:function(){
return f.param(this.serializeArray())
},serializeArray:function(){
return this.map(function(){
return this.elements?f.makeArray(this.elements):this
}).filter(function(){
return this.name&&!this.disabled&&(this.checked||Bd.test(this.nodeName)||Ad.test(this.type))
}).map(function(b,c){
var d=f(this).val();
return null==d?null:f.isArray(d)?f.map(d,function(b){
return{
name:c.name,value:b.replace(ic,"\r\n")
}
}):{
name:c.name,value:d.replace(ic,"\r\n")
}
}).get()
}
});

f.param=function(b,d){
var j,e=[],g=function(b,c){
c=f.isFunction(c)?c():null==c?"":c;
e[e.length]=encodeURIComponent(b)+"="+encodeURIComponent(c)
};
d===c&&(d=f.ajaxSettings&&f.ajaxSettings.traditional);
if(f.isArray(b)||b.jquery&&!f.isPlainObject(b))f.each(b,function(){
g(this.name,this.value)
});
else for(j in b)G(j,b[j],d,g);
return e.join("&").replace(zd,"+")
};
var oa,ja,Cd=/#.*$/,Dd=/^(.*?):[ \t]*([^\r\n]*)\r?$/mg,Ed=/^(?:GET|HEAD)$/,Fd=/^\/\//,jc=/\?/,Gd=/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi,
Hd=/([?&])_=[^&]*/,kc=/^([\w\+\.\-]+:)(?:\/\/([^\/?#:]*)(?::(\d+)|)|)/,lc=f.fn.load,Va={

},mc={

},nc=["*/"]+["*"];
try{
ja=xc.href
}catch(Qd){
ja=z.createElement("a"),ja.href="",ja=ja.href
}oa=kc.exec(ja.toLowerCase())||[];
f.fn.load=function(b,d,j){
if("string"!=typeof b&&lc)return lc.apply(this,arguments);
if(!this.length)return this;
var e,g,m,n=this,q=b.indexOf(" ");
return 0<=q&&(e=b.slice(q,b.length),b=b.slice(0,q)),f.isFunction(d)?(j=d,d=c):d&&"object"==typeof d&&(g="POST"),f.ajax({
url:b,type:g,dataType:"html",
data:d,complete:function(b,c){
j&&n.each(j,m||[b.responseText,c,b])
}
}).done(function(b){
m=arguments;
n.html(e?f("<div>").append(b.replace(Gd,"")).find(e):b)
}),this
};
f.each("ajaxStart ajaxStop ajaxComplete ajaxError ajaxSuccess ajaxSend".split(" "),function(b,c){
f.fn[c]=function(b){
return this.on(c,b)
}
});
f.each(["get","post"],function(b,d){
f[d]=function(b,j,e,g){
return f.isFunction(j)&&(g=g||e,e=j,j=c),f.ajax({
type:d,url:b,data:j,success:e,dataType:g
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
return c?wb(b,f.ajaxSettings):(c=b,b=f.ajaxSettings),wb(b,c),b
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
"* text":b.String,"text html":!0,"text json":f.parseJSON,"text xml":f.parseXML
},flatOptions:{
context:!0,url:!0
}
},ajaxPrefilter:vb(Va),ajaxTransport:vb(mc),ajax:function(b,d){
function j(b,d,m,l){
var u,t,s,x,N,P=d;
if(2!==F){
F=2;
q&&clearTimeout(q);
n=c;
g=l||"";
E.readyState=0<b?4:0;
if(m){
x=p;
l=E;
var R,B,D,I,K=x.contents,J=x.dataTypes,L=x.responseFields;
for(B in L)B in m&&(l[L[B]]=m[B]);
for(;
"*"===J[0];
)J.shift(),
R===c&&(R=x.mimeType||l.getResponseHeader("content-type"));
if(R)for(B in K)if(K[B]&&K[B].test(R)){
J.unshift(B);
break
}if(J[0]in m)D=J[0];
else{
for(B in m){
if(!J[0]||x.converters[B+" "+J[0]]){
D=B;
break
}I||(I=B)
}D=D||I
}x=m=D?(D!==J[0]&&J.unshift(D),m[D]):void 0
}if(200<=b&&300>b||304===b)if(p.ifModified&&(N=E.getResponseHeader("Last-Modified"),N&&(f.lastModified[e]=N),N=E.getResponseHeader("Etag"),N&&(f.etag[e]=N)),304===b)P="notmodified",u=!0;
else{
var G;
a:{
u=p;
t=x;
var M,P=u.dataTypes.slice();
m=P[0];
R=
{

};
B=0;
u.dataFilter&&(t=u.dataFilter(t,u.dataType));
if(P[1])for(G in u.converters)R[G.toLowerCase()]=u.converters[G];
for(;
s=P[++B];
)if("*"!==s){
if("*"!==m&&m!==s){
G=R[m+" "+s]||R["* "+s];
if(!G)for(M in R)if(N=M.split(" "),N[1]===s&&(G=R[m+" "+N[0]]||R["* "+N[0]])){
!0===G?G=R[M]:!0!==R[M]&&(s=N[0],P.splice(B--,0,s));
break
}if(!0!==G)if(G&&u["throws"])t=G(t);
else try{
t=G(t)
}catch(O){
G={
state:"parsererror",error:G?O:"No conversion from "+m+" to "+s
};
break a
}
}m=s
}G={
state:"success",data:t
}
}u=G;
P=u.state;

t=u.data;
s=u.error;
u=!s
}else if(s=P,!P||b)P="error",0>b&&(b=0);
E.status=b;
E.statusText=(d||P)+"";
u?z.resolveWith(y,[t,P,E]):z.rejectWith(y,[E,P,s]);
E.statusCode(H);
H=c;
r&&A.trigger("ajax"+(u?"Success":"Error"),[E,p,u?t:s]);
C.fireWith(y,[E,P]);
r&&(A.trigger("ajaxComplete",[E,p]),--f.active||f.event.trigger("ajaxStop"))
}
}"object"==typeof b&&(d=b,b=c);
d=d||{

};
var e,g,m,n,q,l,r,x,p=f.ajaxSetup({

},d),y=p.context||p,A=y!==p&&(y.nodeType||y instanceof f)?f(y):f.event,z=f.Deferred(),C=f.Callbacks("once memory"),
H=p.statusCode||{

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
return 2===F?g:null
},getResponseHeader:function(b){
var d;
if(2===F){
if(!m)for(m={

};
d=Dd.exec(g);
)m[d[1].toLowerCase()]=d[2];
d=m[b.toLowerCase()]
}return d===c?null:d
},overrideMimeType:function(b){
return F||(p.mimeType=b),this
},abort:function(b){
return b=b||I,n&&n.abort(b),j(0,b),this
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
p.url=((b||p.url)+"").replace(Cd,"").replace(Fd,oa[1]+"//");
p.dataTypes=f.trim(p.dataType||"*").toLowerCase().split(ea);
null==p.crossDomain&&(l=kc.exec(p.url.toLowerCase())||!1,p.crossDomain=l&&l.join(":")+(l[3]?"":"http:"===l[1]?80:443)!==oa.join(":")+(oa[3]?"":"http:"===oa[1]?80:443));
p.data&&p.processData&&"string"!=typeof p.data&&(p.data=f.param(p.data,
p.traditional));
wa(Va,p,d,E);
if(2===F)return E;
r=p.global;
p.type=p.type.toUpperCase();
p.hasContent=!Ed.test(p.type);
r&&0===f.active++&&f.event.trigger("ajaxStart");
if(!p.hasContent&&(p.data&&(p.url+=(jc.test(p.url)?"&":"?")+p.data,delete p.data),e=p.url,!1===p.cache)){
l=f.now();
var K=p.url.replace(Hd,"$1_="+l);
p.url=K+(K===p.url?(jc.test(p.url)?"&":"?")+"_="+l:"")
}(p.data&&p.hasContent&&!1!==p.contentType||d.contentType)&&E.setRequestHeader("Content-Type",p.contentType);
p.ifModified&&(e=e||p.url,
f.lastModified[e]&&E.setRequestHeader("If-Modified-Since",f.lastModified[e]),f.etag[e]&&E.setRequestHeader("If-None-Match",f.etag[e]));
E.setRequestHeader("Accept",p.dataTypes[0]&&p.accepts[p.dataTypes[0]]?p.accepts[p.dataTypes[0]]+("*"!==p.dataTypes[0]?", "+nc+";
 q=0.01":""):p.accepts["*"]);
for(x in p.headers)E.setRequestHeader(x,p.headers[x]);
if(!p.beforeSend||!1!==p.beforeSend.call(y,E,p)&&2!==F){
I="abort";
for(x in{
success:1,error:1,complete:1
})E[x](p[x]);
if(n=wa(mc,p,d,E)){
E.readyState=1;
r&&A.trigger("ajaxSend",
[E,p]);
p.async&&0<p.timeout&&(q=setTimeout(function(){
E.abort("timeout")
},p.timeout));
try{
F=1,n.send(B,j)
}catch(J){
if(2>F)j(-1,J);
else throw J;

}
}else j(-1,"No Transport");
return E
}return E.abort()
},active:0,lastModified:{

},etag:{

}
});
var oc=[],Id=/\?/,Sa=/(=)\?(?=&|$)|\?\?/,Jd=f.now();
f.ajaxSetup({
jsonp:"callback",jsonpCallback:function(){
var b=oc.pop()||f.expando+"_"+Jd++;
return this[b]=!0,b
}
});
f.ajaxPrefilter("json jsonp",function(d,j,e){
var g,m,n,q=d.data,l=d.url,r=!1!==d.jsonp,x=r&&Sa.test(l),
p=r&&!x&&"string"==typeof q&&!(d.contentType||"").indexOf("application/x-www-form-urlencoded")&&Sa.test(q);
if("jsonp"===d.dataTypes[0]||x||p)return g=d.jsonpCallback=f.isFunction(d.jsonpCallback)?d.jsonpCallback():d.jsonpCallback,m=b[g],x?d.url=l.replace(Sa,"$1"+g):p?d.data=q.replace(Sa,"$1"+g):r&&(d.url+=(Id.test(l)?"&":"?")+d.jsonp+"="+g),d.converters["script json"]=function(){
return n||f.error(g+" was not called"),n[0]
},d.dataTypes[0]="json",b[g]=function(){
n=arguments
},e.always(function(){
b[g]=
m;
d[g]&&(d.jsonpCallback=j.jsonpCallback,oc.push(g));
n&&f.isFunction(m)&&m(n[0]);
n=m=c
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
var d,j=
z.head||z.getElementsByTagName("head")[0]||z.documentElement;
return{
send:function(f,e){
d=z.createElement("script");
d.async="async";
b.scriptCharset&&(d.charset=b.scriptCharset);
d.src=b.url;
d.onload=d.onreadystatechange=function(b,f){
if(f||!d.readyState||/loaded|complete/.test(d.readyState))d.onload=d.onreadystatechange=null,j&&d.parentNode&&j.removeChild(d),d=c,f||e(200,"success")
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
f.ajaxSettings.xhr=b.ActiveXObject?function(){
var c;
if(!(c=!this.isLocal&&xb()))a:{
try{
c=new b.ActiveXObject("Microsoft.XMLHTTP");
break a
}catch(d){

}c=void 0
}return c
}:xb;
var rb=f.ajaxSettings.xhr();
f.extend(f.support,{
ajax:!!rb,cors:!!rb&&"withCredentials"in rb
});
f.support.ajax&&f.ajaxTransport(function(d){
if(!d.crossDomain||f.support.cors){
var j;
return{
send:function(e,g){
var m,n,q=d.xhr();
d.username?q.open(d.type,d.url,d.async,d.username,d.password):q.open(d.type,d.url,d.async);
if(d.xhrFields)for(n in d.xhrFields)q[n]=
d.xhrFields[n];
d.mimeType&&q.overrideMimeType&&q.overrideMimeType(d.mimeType);
!d.crossDomain&&!e["X-Requested-With"]&&(e["X-Requested-With"]="XMLHttpRequest");
try{
for(n in e)q.setRequestHeader(n,e[n])
}catch(l){

}q.send(d.hasContent&&d.data||null);
j=function(b,e){
var n,l,r,s,x;
try{
if(j&&(e||4===q.readyState))if(j=c,m&&(q.onreadystatechange=f.noop,qb&&delete pa[m]),e)4!==q.readyState&&q.abort();
else{
n=q.status;
r=q.getAllResponseHeaders();
s={

};
(x=q.responseXML)&&x.documentElement&&(s.xml=x);
try{
s.text=
q.responseText
}catch(p){

}try{
l=q.statusText
}catch(y){
l=""
}!n&&d.isLocal&&!d.crossDomain?n=s.text?200:404:1223===n&&(n=204)
}
}catch(A){
e||g(-1,A)
}s&&g(n,l,s,r)
};
d.async?4===q.readyState?setTimeout(j,0):(m=++Kd,qb&&(pa||(pa={

},f(b).unload(qb)),pa[m]=j),q.onreadystatechange=j):j()
},abort:function(){
j&&j(0,1)
}
}
}
});
var xa,Ta,Ld=/^(?:toggle|show|hide)$/,Md=RegExp("^(?:([-+])=|)("+Ba+")([a-z%]*)$","i"),Nd=/queueHooks$/,ya=[function(b,c,d){
var j,e,g,m,n,q,l=this,r=b.style,x={

},p=[],y=b.nodeType&&C(b);
d.queue||
(n=f._queueHooks(b,"fx"),null==n.unqueued&&(n.unqueued=0,q=n.empty.fire,n.empty.fire=function(){
n.unqueued||q()
}),n.unqueued++,l.always(function(){
l.always(function(){
n.unqueued--;
f.queue(b,"fx").length||n.empty.fire()
})
}));
1===b.nodeType&&("height"in c||"width"in c)&&(d.overflow=[r.overflow,r.overflowX,r.overflowY],"inline"===f.css(b,"display")&&"none"===f.css(b,"float")&&(!f.support.inlineBlockNeedsLayout||"inline"===ca(b.nodeName)?r.display="inline-block":r.zoom=1));
d.overflow&&(r.overflow="hidden",
f.support.shrinkWrapBlocks||l.done(function(){
r.overflow=d.overflow[0];
r.overflowX=d.overflow[1];
r.overflowY=d.overflow[2]
}));
for(j in c)e=c[j],Ld.exec(e)&&(delete c[j],e!==(y?"hide":"show")&&p.push(j));
if(e=p.length){
g=f._data(b,"fxshow")||f._data(b,"fxshow",{

});
y?f(b).show():l.done(function(){
f(b).hide()
});
l.done(function(){
var c;
f.removeData(b,"fxshow",!0);
for(c in x)f.style(b,c,x[c])
});
for(j=0;
j<e;
j++)c=p[j],m=l.createTween(c,y?g[c]:0),x[c]=g[c]||f.style(b,c),c in g||(g[c]=m.start,y&&(m.end=m.start,
m.start="width"===c||"height"===c?1:0))
}
}],qa={
"*":[function(b,c){
var d,j,e=this.createTween(b,c),g=Md.exec(c),m=e.cur(),n=+m||0,q=1,l=20;
if(g){
d=+g[2];
j=g[3]||(f.cssNumber[b]?"":"px");
if("px"!==j&&n){
n=f.css(e.elem,b,!0)||d||1;
do q=q||".5",n/=q,f.style(e.elem,b,n+j);
while(q!==(q=e.cur()/m)&&1!==q&&--l)
}e.unit=j;
e.start=n;
e.end=g[1]?n+(g[1]+1)*d:d
}return e
}]
};
f.Animation=f.extend(zb,{
tweener:function(b,c){
f.isFunction(b)?(c=b,b=["*"]):b=b.split(" ");
for(var d,j=0,e=b.length;
j<e;
j++)d=b[j],qa[d]=qa[d]||
[],qa[d].unshift(c)
},prefilter:function(b,c){
c?ya.unshift(b):ya.push(b)
}
});
f.Tween=O;
O.prototype={
constructor:O,init:function(b,c,d,j,e,g){
this.elem=b;
this.prop=d;
this.easing=e||"swing";
this.options=c;
this.start=this.now=this.cur();
this.end=j;
this.unit=g||(f.cssNumber[d]?"":"px")
},cur:function(){
var b=O.propHooks[this.prop];
return b&&b.get?b.get(this):O.propHooks._default.get(this)
},run:function(b){
var c,d=O.propHooks[this.prop];
return this.options.duration?this.pos=c=f.easing[this.easing](b,this.options.duration*
b,0,1,this.options.duration):this.pos=c=b,this.now=(this.end-this.start)*c+this.start,this.options.step&&this.options.step.call(this.elem,this.now,this),d&&d.set?d.set(this):O.propHooks._default.set(this),this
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
var d=f.fn[c];
f.fn[c]=function(j,e,g){
return null==j||"boolean"==typeof j||!b&&f.isFunction(j)&&f.isFunction(e)?d.apply(this,arguments):this.animate(za(c,!0),j,e,g)
}
});
f.fn.extend({
fadeTo:function(b,c,d,j){
return this.filter(C).css("opacity",
0).show().end().animate({
opacity:c
},b,d,j)
},animate:function(b,c,d,j){
var e=f.isEmptyObject(b),g=f.speed(c,d,j);
c=function(){
var c=zb(this,f.extend({

},b),g);
e&&c.stop(!0)
};
return e||!1===g.queue?this.each(c):this.queue(g.queue,c)
},stop:function(b,d,j){
var e=function(b){
var c=b.stop;
delete b.stop;
c(j)
};
return"string"!=typeof b&&(j=d,d=b,b=c),d&&!1!==b&&this.queue(b||"fx",[]),this.each(function(){
var c=!0,d=null!=b&&b+"queueHooks",g=f.timers,m=f._data(this);
if(d)m[d]&&m[d].stop&&e(m[d]);
else for(d in m)m[d]&&
m[d].stop&&Nd.test(d)&&e(m[d]);
for(d=g.length;
d--;
)g[d].elem===this&&(null==b||g[d].queue===b)&&(g[d].anim.stop(j),c=!1,g.splice(d,1));
(c||!j)&&f.dequeue(this,b)
})
}
});
f.each({
slideDown:za("show"),slideUp:za("hide"),slideToggle:za("toggle"),fadeIn:{
opacity:"show"
},fadeOut:{
opacity:"hide"
},fadeToggle:{
opacity:"toggle"
}
},function(b,c){
f.fn[b]=function(b,d,j){
return this.animate(c,b,d,j)
}
});
f.speed=function(b,c,d){
var j=b&&"object"==typeof b?f.extend({

},b):{
complete:d||!d&&c||f.isFunction(b)&&b,duration:b,
easing:d&&c||c&&!f.isFunction(c)&&c
};
j.duration=f.fx.off?0:"number"==typeof j.duration?j.duration:j.duration in f.fx.speeds?f.fx.speeds[j.duration]:f.fx.speeds._default;
if(null==j.queue||!0===j.queue)j.queue="fx";
return j.old=j.complete,j.complete=function(){
f.isFunction(j.old)&&j.old.call(this);
j.queue&&f.dequeue(this,j.queue)
},j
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
d=0;
d<c.length;
d++)b=c[d],!b()&&c[d]===b&&c.splice(d--,1);
c.length||f.fx.stop()
};
f.fx.timer=function(b){
b()&&f.timers.push(b)&&!Ta&&(Ta=setInterval(f.fx.tick,f.fx.interval))
};
f.fx.interval=13;
f.fx.stop=function(){
clearInterval(Ta);
Ta=null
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
var pc=/^(?:body|html)$/i;
f.fn.offset=function(b){
if(arguments.length)return b===
c?this:this.each(function(c){
f.offset.setOffset(this,b,c)
});
var d,j,e,g,m,n,q,l={
top:0,left:0
},r=this[0],x=r&&r.ownerDocument;
if(x)return(j=x.body)===r?f.offset.bodyOffset(r):(d=x.documentElement,f.contains(d,r)?("undefined"!=typeof r.getBoundingClientRect&&(l=r.getBoundingClientRect()),e=Ab(x),g=d.clientTop||j.clientTop||0,m=d.clientLeft||j.clientLeft||0,n=e.pageYOffset||d.scrollTop,q=e.pageXOffset||d.scrollLeft,{
top:l.top+n-g,left:l.left+q-m
}):l)
};
f.offset={
bodyOffset:function(b){
var c=b.offsetTop,
d=b.offsetLeft;
return f.support.doesNotIncludeMarginInBodyOffset&&(c+=parseFloat(f.css(b,"marginTop"))||0,d+=parseFloat(f.css(b,"marginLeft"))||0),{
top:c,left:d
}
},setOffset:function(b,c,d){
var j=f.css(b,"position");
"static"===j&&(b.style.position="relative");
var e=f(b),g=e.offset(),m=f.css(b,"top"),n=f.css(b,"left"),q={

},l={

},r,x;
("absolute"===j||"fixed"===j)&&-1<f.inArray("auto",[m,n])?(l=e.position(),r=l.top,x=l.left):(r=parseFloat(m)||0,x=parseFloat(n)||0);
f.isFunction(c)&&(c=c.call(b,d,g));
null!=
c.top&&(q.top=c.top-g.top+r);
null!=c.left&&(q.left=c.left-g.left+x);
"using"in c?c.using.call(b,q):e.css(q)
}
};
f.fn.extend({
position:function(){
if(this[0]){
var b=this[0],c=this.offsetParent(),d=this.offset(),j=pc.test(c[0].nodeName)?{
top:0,left:0
}:c.offset();
return d.top-=parseFloat(f.css(b,"marginTop"))||0,d.left-=parseFloat(f.css(b,"marginLeft"))||0,j.top+=parseFloat(f.css(c[0],"borderTopWidth"))||0,j.left+=parseFloat(f.css(c[0],"borderLeftWidth"))||0,{
top:d.top-j.top,left:d.left-j.left
}
}
},offsetParent:function(){
return this.map(function(){
for(var b=
this.offsetParent||z.body;
b&&!pc.test(b.nodeName)&&"static"===f.css(b,"position");
)b=b.offsetParent;
return b||z.body
})
}
});
f.each({
scrollLeft:"pageXOffset",scrollTop:"pageYOffset"
},function(b,d){
var j=/Y/.test(d);
f.fn[b]=function(e){
return f.access(this,function(b,e,g){
var m=Ab(b);
if(g===c)return m?d in m?m[d]:m.document.documentElement[e]:b[e];
m?m.scrollTo(j?f(m).scrollLeft():g,j?g:f(m).scrollTop()):b[e]=g
},b,e,arguments.length,null)
}
});
f.each({
Height:"height",Width:"width"
},function(b,d){
f.each({
padding:"inner"+
b,content:d,"":"outer"+b
},function(j,e){
f.fn[e]=function(e,g){
var m=arguments.length&&(j||"boolean"!=typeof e),n=j||(!0===e||!0===g?"margin":"border");
return f.access(this,function(d,j,e){
var g;
return f.isWindow(d)?d.document.documentElement["client"+b]:9===d.nodeType?(g=d.documentElement,Math.max(d.body["scroll"+b],g["scroll"+b],d.body["offset"+b],g["offset"+b],g["client"+b])):e===c?f.css(d,j,e,n):f.style(d,j,e,n)
},d,m?e:c,m,null)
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
var l=document.createElement("object");

l.id="jukebox-flashstream-"+this.id;
l.setAttribute("type","application/x-shockwave-flash");
l.setAttribute("classid","clsid:d27cdb6e-ae6d-11cf-96b8-444553540000");
l.setAttribute("width","0");
l.setAttribute("height","0");
g.movie=d+"?x="+(Date.now?Date.now():+new Date);
g.flashvars=b.join("&amp;
");
for(e in g)b=document.createElement("param"),b.setAttribute("name",e),b.setAttribute("value",g[e]),l.appendChild(b);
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
d,e,g=0,l=c.length;
g<l;
g++)if(e=c[g].e,c[g].m.length&&"object"===typeof c[g].m)for(var p=0,r=c[g].m.length;
p<r;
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
d.ctx||r();
if("undefined"!==typeof b&&0<=b&&1>=b){
d._volume=b;
if(d._muted)return d;

d.usingWebAudio&&(d.masterGain.gain.value=b);
for(var e=0;
e<d._howls.length;
e++)if(!d._howls[e]._webAudio)for(var g=d._howls[e]._getSoundIds(),l=0;
l<g.length;
l++){
var p=d._howls[e]._soundById(g[l]);
p&&p._node&&(p._node.volume=p._volume*b)
}return d
}return d._volume
},mute:function(b){
var d=this||c;
d.ctx||r();
d._muted=b;
d.usingWebAudio&&(d.masterGain.gain.value=b?0:d._volume);
for(var e=0;
e<d._howls.length;
e++)if(!d._howls[e]._webAudio)for(var g=d._howls[e]._getSoundIds(),l=0;
l<g.length;
l++){
var p=d._howls[e]._soundById(g[l]);

p&&p._node&&(p._node.muted=b?!0:p._muted)
}return d
},unload:function(){
for(var b=this||c,d=b._howls.length-1;
0<=d;
d--)b._howls[d].unload();
b.usingWebAudio&&b.ctx&&"undefined"!==typeof b.ctx.close&&(b.ctx.close(),b.ctx=null,r());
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
}catch(g){

}b.noAudio||b._setupCodecs();
return b
},_setupCodecs:function(){
var b=this||c,d=null;
try{
d="undefined"!==typeof Audio?new Audio:null
}catch(e){
return b
}if(!d||"function"!==typeof d.canPlayType)return b;
var g=d.canPlayType("audio/mpeg;
").replace(/^no$/,""),l=b._navigator&&b._navigator.userAgent.match(/OPR\/([0-6].)/g),l=l&&33>parseInt(l[0].split("/")[1],10);
b._codecs={
mp3:!(l||!g&&!d.canPlayType("audio/mp3;
").replace(/^no$/,
"")),mpeg:!!g,opus:!!d.canPlayType('audio/ogg;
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
var g=function(){
var c=b.ctx.createBufferSource();
c.buffer=b._scratchBuffer;
c.connect(b.ctx.destination);
"undefined"===typeof c.start?c.noteOn(0):c.start(0);
c.onended=function(){
c.disconnect(0);

b._mobileEnabled=!0;
b.mobileAutoEnable=!1;
document.removeEventListener("touchend",g,!0)
}
};
document.addEventListener("touchend",g,!0);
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
c.ctx||r();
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
var n,q;
if(this._format&&this._format[d])n=this._format[d];
else{
q=this._src[d];
if("string"!==typeof q){
this._emit("loaderror",null,"Non-string found in selected audio sources - ignoring.");
continue
}(n=/^data:audio\/([^;
,]+);
/i.exec(q))||(n=/\.([^.]+)$/.exec(q.split("?",1)[0]));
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
new e(this);
if(this._webAudio){
var r=this,y=r._src;
if(g[y])r._duration=g[y].duration,p(r);
else if(/^data:[^;
]+;
base64,/.test(y)){
b=atob(y.split(",")[1]);
d=new Uint8Array(b.length);
for(n=0;
n<b.length;
++n)d[n]=b.charCodeAt(n);
l(d.buffer,r)
}else{
var A=new XMLHttpRequest;
A.open("GET",y,!0);
A.responseType="arraybuffer";
A.onload=function(){
var b=(A.status+"")[0];
"0"!==b&&"2"!==b&&"3"!==b?r._emit("loaderror",null,"Failed loading audio file with status: "+
A.status+"."):l(A.response,r)
};
A.onerror=function(){
r._webAudio&&(r._html5=!0,r._webAudio=!1,r._sounds=[],delete g[y],r.load())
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
var e=this,g=null;
if("number"===typeof b)g=b,b=null;
else{
if("string"===typeof b&&"loaded"===e._state&&!e._sprite[b])return null;
if("undefined"===typeof b){
b="__default";
for(var l=0,r=0;
r<e._sounds.length;
r++)e._sounds[r]._paused&&
!e._sounds[r]._ended&&(l++,g=e._sounds[r]._id);
1===l?b=null:g=null
}
}var p=g?e._soundById(g):e._inactiveSound();
if(!p)return null;
g&&!b&&(b=p._sprite||"__default");
if("loaded"!==e._state&&!e._sprite[b])return e._queue.push({
event:"play",action:function(){
e.play(e._soundById(p._id)?p._id:void 0)
}
}),p._id;
if(g&&!p._paused)return d||setTimeout(function(){
e._emit("play",p._id)
},0),p._id;
e._webAudio&&c._autoResume();
var C=Math.max(0,0<p._seek?p._seek:e._sprite[b][0]/1E3),F=Math.max(0,(e._sprite[b][0]+e._sprite[b][1])/
1E3-C),B=1E3*F/Math.abs(p._rate);
p._paused=!1;
p._ended=!1;
p._sprite=b;
p._seek=C;
p._start=e._sprite[b][0]/1E3;
p._stop=(e._sprite[b][0]+e._sprite[b][1])/1E3;
p._loop=!(!p._loop&&!e._sprite[b][2]);
var D=p._node;
if(e._webAudio)g=function(){
e._refreshBuffer(p);
D.gain.setValueAtTime(p._muted||e._muted?0:p._volume,c.ctx.currentTime);
p._playStart=c.ctx.currentTime;
"undefined"===typeof D.bufferSource.start?p._loop?D.bufferSource.noteGrainOn(0,C,86400):D.bufferSource.noteGrainOn(0,C,F):p._loop?D.bufferSource.start(0,
C,86400):D.bufferSource.start(0,C,F);
Infinity!==B&&(e._endTimers[p._id]=setTimeout(e._ended.bind(e,p),B));
d||setTimeout(function(){
e._emit("play",p._id)
},0)
},l="running"===c.state,"loaded"===e._state&&l?g():(e.once(l?"load":"resume",g,l?p._id:null),e._clearTimer(p._id));
else{
var Y=function(){
D.currentTime=C;
D.muted=p._muted||e._muted||c._muted||D.muted;
D.volume=p._volume*c.volume();
D.playbackRate=p._rate;
setTimeout(function(){
D.play();
Infinity!==B&&(e._endTimers[p._id]=setTimeout(e._ended.bind(e,
p),B));
d||e._emit("play",p._id)
},0)
},g="loaded"===e._state&&(window&&window.ejecta||!D.readyState&&c._navigator.isCocoonJS);
if(4===D.readyState||g)Y();
else{
var ca=function(){
Y();
D.removeEventListener(c._canPlayEvent,ca,!1)
};
D.addEventListener(c._canPlayEvent,ca,!1);
e._clearTimer(p._id)
}
}return p._id
},pause:function(b,c){
var d=this;
if("loaded"!==d._state)return d._queue.push({
event:"pause",action:function(){
d.pause(b)
}
}),d;
for(var e=d._getSoundIds(b),g=0;
g<e.length;
g++){
d._clearTimer(e[g]);
var l=d._soundById(e[g]);

if(l&&!l._paused&&(l._seek=d.seek(e[g]),l._rateSeek=0,l._paused=!0,d._stopFade(e[g]),l._node))if(d._webAudio){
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
for(var e=d._getSoundIds(b),g=0;
g<e.length;
g++){
d._clearTimer(e[g]);
var l=d._soundById(e[g]);
if(l&&(l._seek=l._start||0,l._rateSeek=0,l._paused=!0,l._ended=!0,d._stopFade(e[g]),l._node))if(d._webAudio){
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
for(var g=e._getSoundIds(d),l=0;
l<g.length;
l++){
var r=e._soundById(g[l]);
r&&(r._muted=b,e._webAudio&&r._node?r._node.gain.setValueAtTime(b?0:r._volume,c.ctx.currentTime):r._node&&(r._node.muted=c._muted?!0:b),e._emit("mute",r._id))
}return e
},volume:function(){
var b=
this,d=arguments,e,g;
if(0===d.length)return b._volume;
1===d.length||2===d.length&&"undefined"===typeof d[1]?0<=b._getSoundIds().indexOf(d[0])?g=parseInt(d[0],10):e=parseFloat(d[0]):2<=d.length&&(e=parseFloat(d[0]),g=parseInt(d[1],10));
var l;
if("undefined"!==typeof e&&0<=e&&1>=e){
if("loaded"!==b._state)return b._queue.push({
event:"volume",action:function(){
b.volume.apply(b,d)
}
}),b;
"undefined"===typeof g&&(b._volume=e);
g=b._getSoundIds(g);
for(var r=0;
r<g.length;
r++)if(l=b._soundById(g[r]))l._volume=
e,d[2]||b._stopFade(g[r]),b._webAudio&&l._node&&!l._muted?l._node.gain.setValueAtTime(e,c.ctx.currentTime):l._node&&!l._muted&&(l._node.volume=e*c.volume()),b._emit("volume",l._id)
}else return(l=g?b._soundById(g):b._sounds[0])?l._volume:0;
return b
},fade:function(b,d,e,g){
var l=this,r=Math.abs(b-d),p=b>d?"out":"in",C=r/0.01,r=0<C?e/C:e;
4>r&&(C=Math.ceil(C/(4/r)),r=4);
if("loaded"!==l._state)return l._queue.push({
event:"fade",action:function(){
l.fade(b,d,e,g)
}
}),l;
l.volume(b,g);
for(var F=l._getSoundIds(g),
B=0;
B<F.length;
B++){
var D=l._soundById(F[B]);
if(D){
g||l._stopFade(F[B]);
if(l._webAudio&&!D._muted){
var Y=c.ctx.currentTime,ca=Y+e/1E3;
D._volume=b;
D._node.gain.setValueAtTime(b,Y);
D._node.gain.linearRampToValueAtTime(d,ca)
}var G=b;
D._interval=setInterval(function(b,c){
0<C&&(G+="in"===p?0.01:-0.01);
G=Math.max(0,G);
G=Math.min(1,G);
G=Math.round(100*G)/100;
l._webAudio?("undefined"===typeof g&&(l._volume=G),c._volume=G):l.volume(G,b,!0);
G===d&&(clearInterval(c._interval),c._interval=null,l.volume(G,b),
l._emit("fade",b))
}.bind(l,F[B],D),r)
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
var b=this,d=arguments,e,g;
0===d.length?g=b._sounds[0]._id:1===d.length?0<=b._getSoundIds().indexOf(d[0])?g=parseInt(d[0],10):e=parseFloat(d[0]):2===d.length&&(e=parseFloat(d[0]),g=parseInt(d[1],10));
var l;
if("number"===typeof e){
if("loaded"!==
b._state)return b._queue.push({
event:"rate",action:function(){
b.rate.apply(b,d)
}
}),b;
"undefined"===typeof g&&(b._rate=e);
g=b._getSoundIds(g);
for(var r=0;
r<g.length;
r++)if(l=b._soundById(g[r])){
l._rateSeek=b.seek(g[r]);
l._playStart=b._webAudio?c.ctx.currentTime:l._playStart;
l._rate=e;
b._webAudio&&l._node&&l._node.bufferSource?l._node.bufferSource.playbackRate.value=e:l._node&&(l._node.playbackRate=e);
var p=b.seek(g[r]),p=1E3*((b._sprite[l._sprite][0]+b._sprite[l._sprite][1])/1E3-p)/Math.abs(l._rate);

if(b._endTimers[g[r]]||!l._paused)b._clearTimer(g[r]),b._endTimers[g[r]]=setTimeout(b._ended.bind(b,l),p);
b._emit("rate",l._id)
}
}else return(l=b._soundById(g))?l._rate:b._rate;
return b
},seek:function(){
var b=this,d=arguments,e,g;
0===d.length?g=b._sounds[0]._id:1===d.length?0<=b._getSoundIds().indexOf(d[0])?g=parseInt(d[0],10):(g=b._sounds[0]._id,e=parseFloat(d[0])):2===d.length&&(e=parseFloat(d[0]),g=parseInt(d[1],10));
if("undefined"===typeof g)return b;
if("loaded"!==b._state)return b._queue.push({
event:"seek",
action:function(){
b.seek.apply(b,d)
}
}),b;
var l=b._soundById(g);
if(l)if("number"===typeof e&&0<=e){
var r=b.playing(g);
r&&b.pause(g,!0);
l._seek=e;
l._ended=!1;
b._clearTimer(g);
r&&b.play(g,!0);
!b._webAudio&&l._node&&(l._node.currentTime=e);
b._emit("seek",g)
}else return b._webAudio?(e=b.playing(g)?c.ctx.currentTime-l._playStart:0,l._seek+((l._rateSeek?l._rateSeek-l._seek:0)+e*Math.abs(l._rate))):l._node.currentTime;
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
}g&&b&&delete g[this._src];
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
b],g=0;
if(c)for(g=0;
g<e.length;
g++){
if(c===e[g].fn&&d===e[g].id){
e.splice(g,1);
break
}
}else if(b)this["_on"+b]=[];
else{
b=Object.keys(this);
for(g=0;
g<b.length;
g++)0===b[g].indexOf("_on")&&Array.isArray(this[b[g]])&&(this[b[g]]=[])
}return this
},once:function(b,c,d){
this.on(b,c,d,1);
return this
},_emit:function(b,c,d){
for(var e=this["_on"+b],g=e.length-1;
0<=g;
g--)if(!e[g].id||e[g].id===c||"load"===b)setTimeout(function(b){
b.call(this,c,d)
}.bind(this,e[g].fn),0),e[g].once&&this.off(b,e[g].fn,e[g].id);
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
var g={

},l=function(b,d){
c.ctx.decodeAudioData(b,function(b){
b&&0<d._sounds.length&&(g[d._src]=b,p(d,b))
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
},r=function(){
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
var n=this._orientation;
c="number"!==typeof c?n[1]:c;
d="number"!==typeof d?n[2]:d;
e="number"!==typeof e?n[3]:e;
j="number"!==typeof j?n[4]:j;
m="number"!==typeof m?n[5]:m;
if("number"===typeof b)this._orientation=[b,c,d,e,j,m],this.ctx.listener.setOrientation(b,c,d,e,j,m);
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
var r="undefined"===typeof Howler.ctx.createStereoPanner?"spatial":"stereo";
if("undefined"===typeof c)if("number"===typeof b)d._stereo=b,d._pos=[b,0,0];
else return d._stereo;
for(var j=d._getSoundIds(c),m=0;
m<j.length;
m++){
var n=d._soundById(j[m]);
if(n)if("number"===typeof b)n._stereo=b,n._pos=[b,0,0],n._node&&(n._pannerAttr.panningModel="equalpower",(!n._panner||!n._panner.pan)&&e(n,r),"spatial"===r?n._panner.setPosition(b,0,0):n._panner.pan.value=b),d._emit("stereo",n._id);
else return n._stereo
}return d
};

Howl.prototype.pos=function(b,c,d,r){
var j=this;
if(!j._webAudio)return j;
if("loaded"!==j._state)return j._queue.push({
event:"pos",action:function(){
j.pos(b,c,d,r)
}
}),j;
c="number"!==typeof c?0:c;
d="number"!==typeof d?-0.5:d;
if("undefined"===typeof r)if("number"===typeof b)j._pos=[b,c,d];
else return j._pos;
for(var m=j._getSoundIds(r),n=0;
n<m.length;
n++){
var q=j._soundById(m[n]);
if(q)if("number"===typeof b)q._pos=[b,c,d],q._node&&((!q._panner||q._panner.pan)&&e(q,"spatial"),q._panner.setPosition(b,c,
d)),j._emit("pos",q._id);
else return q._pos
}return j
};
Howl.prototype.orientation=function(b,c,d,r){
var j=this;
if(!j._webAudio)return j;
if("loaded"!==j._state)return j._queue.push({
event:"orientation",action:function(){
j.orientation(b,c,d,r)
}
}),j;
c="number"!==typeof c?j._orientation[1]:c;
d="number"!==typeof d?j._orientation[2]:d;
if("undefined"===typeof r)if("number"===typeof b)j._orientation=[b,c,d];
else return j._orientation;
for(var m=j._getSoundIds(r),n=0;
n<m.length;
n++){
var q=j._soundById(m[n]);

if(q)if("number"===typeof b)q._orientation=[b,c,d],q._node&&(q._panner||(q._pos||(q._pos=j._pos||[0,0,-0.5]),e(q,"spatial")),q._panner.setOrientation(b,c,d)),j._emit("orientation",q._id);
else return q._orientation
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
for(var r=0;
r<d.length;
r++)if(b=this._soundById(d[r])){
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
var l=ig.$new("canvas");
l.width=b.width;
l.height=b.height;
var p=l.getContext("2d");
ig.System.SCALE.CRISP(l,p);
var A=ig.getVendorAttribute(p,"backingStorePixelRatio")||1;
ig.normalizeVendorAttribute(p,"getImageDataHD");
var C=b.width/A,F=b.height/A;
l.width=Math.ceil(C);
l.height=Math.ceil(F);
p.drawImage(b,0,0,C,F);
return 1===A?p.getImageData(c,d,e,g):p.getImageDataHD(c,d,e,g)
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
var l=d.requires[g];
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
for(g=0;
g<l.length;
g++)d=ig.modules[l[g]],(!d||!d.loaded)&&e.push(l[g]);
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
var l=c++;
d[l]=!0;
var n=function(){
d[l]&&(b.requestAnimationFrame(n,g),e())
};
b.requestAnimationFrame(n,g);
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
var e=!1,g=/xyz/.test(function(){
xyz
})?/\bparent\b/:/.*/,l=0;
b.ig.Class=function(){

};
var p=function(b){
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
}var m=this.prototype;
e=!0;

var n=new this;
e=!1;
for(var q in c)n[q]="function"==typeof c[q]&&"function"==typeof m[q]&&g.test(c[q])?function(b,c){
return function(){
var d=this.parent;
this.parent=m[b];
var e=c.apply(this,arguments);
this.parent=d;
return e
}
}(q,c[q]):c[q];
d.prototype=n;
d.prototype.constructor=d;
d.extend=b.ig.Class.extend;
d.inject=p;
d.classId=n.classId=++l;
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
for(var l=g.getContext("2d"),p=l.getImageData(0,0,d,e),r=0;
r<e;
r++)for(var j=0;
j<d;
j++){
var m=4*(Math.floor(r/b)*this.width+Math.floor(j/b)),n=4*(r*d+j);
p.data[n]=c.data[m];
p.data[n+1]=c.data[m+1];
p.data[n+2]=c.data[m+2];
p.data[n+3]=c.data[m+3]
}l.putImageData(p,0,0);
this.data=g
},draw:function(b,c,d,e,g,l){
if(this.loaded){
var p=ig.system.scale;
g=(g?g:this.width)*p;
l=(l?l:this.height)*p;
ig.system.context.drawImage(this.data,
d?d*p:0,e?e*p:0,g,l,ig.system.getDrawPos(b),ig.system.getDrawPos(c),g,l);
ig.Image.drawCount++
}
},drawTile:function(b,c,d,e,g,l,p){
g=g?g:e;
if(this.loaded&&!(e>this.width||g>this.height)){
var r=ig.system.scale,j=Math.floor(e*r),m=Math.floor(g*r),n=l?-1:1,q=p?-1:1;
if(l||p)ig.system.context.save(),ig.system.context.scale(n,q);
ig.system.context.drawImage(this.data,Math.floor(d*e)%this.width*r,Math.floor(d*e/this.width)*g*r,j,m,ig.system.getDrawPos(b)*n-(l?j:0),ig.system.getDrawPos(c)*q-(p?m:0),j,m);
(l||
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
},draw:function(b,c,d,e){
"string"!=typeof b&&(b=b.toString());
if(-1!==b.indexOf("\n")){
b=b.split("\n");
for(var g=this.height+this.lineSpacing,l=0;
l<b.length;
l++)this.draw(b[l],c,d+l*g,e)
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
var e=ig.system.scale,g=this.widthMap[b]*e,l=(this.height-2)*e;
ig.system.context.drawImage(this.data,this.indices[b]*e,0,g,l,ig.system.getDrawPos(c),ig.system.getDrawPos(d),g,l);
return this.widthMap[b]+this.letterSpacing
},_loadMetrics:function(b){
this.height=b.height-1;
this.widthMap=[];
this.indices=
[];
for(var c=ig.getImagePixels(b,0,b.height-1,b.width,1),d=0,e=0,g=0;
g<b.width;
g++){
var l=4*g+3;
127<c.data[l]?e++:128>c.data[l]&&e&&(this.widthMap.push(e),this.indices.push(g-e),d++,e=0)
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
c++)g=new Audio(e),g.load(),this.clips[b].push(g);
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
ig.main=function(b,c,d,e,g,l,p){
ig.system=new ig.System(b,d,e,g,l||1);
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
for(var l in this.tiledef)l|0>this.lastSlope&&(this.lastSlope=l|0)
},trace:function(b,c,g,l,p,r){
var j={
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:b,y:c
},tile:{
x:0,y:0
}
},m=Math.ceil(Math.max(Math.abs(g),Math.abs(l))/this.tilesize);
if(1<m)for(var n=g/m,q=l/m,x=0;
x<m&&(n||q)&&!(this._traceStep(j,
b,c,n,q,p,r,g,l,x),b=j.pos.x,c=j.pos.y,j.collision.x&&(g=n=0),j.collision.y&&(l=q=0),j.collision.slope);
x++);
else this._traceStep(j,b,c,g,l,p,r,g,l,0);
return j
},_traceStep:function(b,c,g,l,p,r,j,m,n,q){
b.pos.x+=l;
b.pos.y+=p;
var x=0;
if(l){
var y=0<l?r:0,A=0>l?this.tilesize:0,x=Math.max(Math.floor(g/this.tilesize),0),C=Math.min(Math.ceil((g+j)/this.tilesize),this.height);
l=Math.floor((b.pos.x+y)/this.tilesize);
var F=Math.floor((c+y)/this.tilesize);
if(0<q||l==F||0>F||F>=this.width)F=-1;
if(0<=l&&l<this.width)for(var B=
x;
B<C&&!(-1!=F&&(x=this.data[B][F],1<x&&x<=this.lastSlope&&this._checkTileDef(b,x,c,g,m,n,r,j,F,B)));
B++)if(x=this.data[B][l],1==x||x>this.lastSlope||1<x&&this._checkTileDef(b,x,c,g,m,n,r,j,l,B)){
if(1<x&&x<=this.lastSlope&&b.collision.slope)break;
b.collision.x=!0;
b.tile.x=x;
c=b.pos.x=l*this.tilesize-y+A;
m=0;
break
}
}if(p){
y=0<p?j:0;
p=0>p?this.tilesize:0;
x=Math.max(Math.floor(b.pos.x/this.tilesize),0);
A=Math.min(Math.ceil((b.pos.x+r)/this.tilesize),this.width);
B=Math.floor((b.pos.y+y)/this.tilesize);

C=Math.floor((g+y)/this.tilesize);
if(0<q||B==C||0>C||C>=this.height)C=-1;
if(0<=B&&B<this.height)for(l=x;
l<A&&!(-1!=C&&(x=this.data[C][l],1<x&&x<=this.lastSlope&&this._checkTileDef(b,x,c,g,m,n,r,j,l,C)));
l++)if(x=this.data[B][l],1==x||x>this.lastSlope||1<x&&this._checkTileDef(b,x,c,g,m,n,r,j,l,B)){
if(1<x&&x<=this.lastSlope&&b.collision.slope)break;
b.collision.y=!0;
b.tile.y=x;
b.pos.y=B*this.tilesize-y+p;
break
}
}
},_checkTileDef:function(b,c,g,l,p,r,j,m,n,q){
var x=this.tiledef[c];
if(!x)return!1;
c=(x[2]-
x[0])*this.tilesize;
var y=(x[3]-x[1])*this.tilesize,A=x[4];
j=g+p+(0>y?j:0)-(n+x[0])*this.tilesize;
m=l+r+(0<c?m:0)-(q+x[1])*this.tilesize;
if(0<c*m-y*j){
if(0>p*-y+r*c)return A;
n=Math.sqrt(c*c+y*y);
q=y/n;
n=-c/n;
var C=j*q+m*n,x=q*C,C=n*C;
if(x*x+C*C>=p*p+r*r)return A||0.5>c*(m-r)-y*(j-p);
b.pos.x=g+p-x;
b.pos.y=l+r-C;
b.collision.slope={
x:c,y:y,nx:q,ny:n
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
var b=this.width*this.tilesize*ig.system.scale,c=this.height*this.tilesize*ig.system.scale;
this.chunkSize=Math.min(Math.max(b,c),this.chunkSize);
var d=Math.ceil(b/this.chunkSize),e=Math.ceil(c/this.chunkSize);
this.preRenderedChunks=[];
for(var g=0;
g<e;
g++){
this.preRenderedChunks[g]=[];
for(var l=0;
l<d;
l++)this.preRenderedChunks[g][l]=this.preRenderChunk(l,g,l==d-1?b-l*this.chunkSize:this.chunkSize,g==e-1?
c-g*this.chunkSize:this.chunkSize)
}
},preRenderChunk:function(b,c,d,e){
var g=d/this.tilesize/ig.system.scale+1,l=e/this.tilesize/ig.system.scale+1,p=b*this.chunkSize/ig.system.scale%this.tilesize,r=c*this.chunkSize/ig.system.scale%this.tilesize;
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
e<g;
e++)for(var m=0;
m<l;
m++)if(e+b<this.width&&m+c<this.height){
var n=this.data[m+c][e+b];
n&&this.tiles.drawTile(e*this.tilesize-p,m*this.tilesize-r,n-1,this.tilesize)
}ig.system.context=d;
return j
},draw:function(){
this.tiles.loaded&&this.enabled&&(this.preRender?this.drawPreRendered():this.drawTiled())
},drawPreRendered:function(){
this.preRenderedChunks||this.preRenderMapToChunks();
var b=ig.system.getDrawPos(this.scroll.x),c=ig.system.getDrawPos(this.scroll.y);
if(this.repeat)var d=
this.width*this.tilesize*ig.system.scale,b=(b%d+d)%d,d=this.height*this.tilesize*ig.system.scale,c=(c%d+d)%d;
var d=Math.max(Math.floor(b/this.chunkSize),0),e=Math.max(Math.floor(c/this.chunkSize),0),g=Math.ceil((b+ig.system.realWidth)/this.chunkSize),l=Math.ceil((c+ig.system.realHeight)/this.chunkSize),p=this.preRenderedChunks[0].length,r=this.preRenderedChunks.length;
this.repeat||(g=Math.min(g,p),l=Math.min(l,r));
for(var j=0;
e<l;
e++){
for(var m=0,n=d;
n<g;
n++){
var q=this.preRenderedChunks[e%r][n%p],
x=-b+n*this.chunkSize-m,y=-c+e*this.chunkSize-j;
ig.system.context.drawImage(q,x,y);
ig.Image.drawCount++;
this.debugChunks&&(ig.system.context.strokeStyle="#f0f",ig.system.context.strokeRect(x,y,this.chunkSize,this.chunkSize));
this.repeat&&q.width<this.chunkSize&&x+q.width<ig.system.realWidth&&(m+=this.chunkSize-q.width,g++)
}this.repeat&&q.height<this.chunkSize&&y+q.height<ig.system.realHeight&&(j+=this.chunkSize-q.height,l++)
}
},drawTiled:function(){
for(var b=0,c=null,d=(this.scroll.x/this.tilesize).toInt(),
e=(this.scroll.y/this.tilesize).toInt(),g=this.scroll.x%this.tilesize,l=this.scroll.y%this.tilesize,p=-g-this.tilesize,g=ig.system.width+this.tilesize-g,r=ig.system.height+this.tilesize-l,j=-1,l=-l-this.tilesize;
l<r;
j++,l+=this.tilesize){
var m=j+e;
if(m>=this.height||0>m){
if(!this.repeat)continue;
m=(m%this.height+this.height)%this.height
}for(var n=-1,q=p;
q<g;
n++,q+=this.tilesize){
b=n+d;
if(b>=this.width||0>b){
if(!this.repeat)continue;
b=(b%this.width+this.width)%this.width
}if(b=this.data[m][b])(c=this.anims[b-
1])?c.draw(q,l):this.tiles.drawTile(q,l,b-1,this.tilesize)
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

},g=Math.floor(d.pos.y/this.cellSize),l=Math.floor((d.pos.x+d.size.x)/this.cellSize)+1,p=Math.floor((d.pos.y+d.size.y)/this.cellSize)+1,r=Math.floor(d.pos.x/this.cellSize);
r<l;
r++)for(var j=g;
j<p;
j++)if(b[r])if(b[r][j]){
for(var m=b[r][j],n=0;
n<m.length;
n++)d.touches(m[n])&&!e[m[n].id]&&(e[m[n].id]=!0,ig.Entity.checkPair(d,m[n]));
m.push(d)
}else b[r][j]=[d];
else b[r]={

},b[r][j]=[d]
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
if(ig.ua.mobile)var l=this.dynamicClickableEntityDivs[d].entity_pos_x,
p=this.dynamicClickableEntityDivs[d].entity_pos_y,g=this.dynamicClickableEntityDivs[d].width,e=this.dynamicClickableEntityDivs[d].height,r=Math.floor(l*this.scaleRatioMultiplier.x)+"px",p=Math.floor(p*this.scaleRatioMultiplier.y)+"px",g=Math.floor(g*this.scaleRatioMultiplier.x)+"px",c=Math.floor(e*this.scaleRatioMultiplier.y)+"px";
else var e=ig.domHandler.getElementById("#canvas"),e=ig.domHandler.getOffsets(e),r=e.left,j=e.top,l=this.dynamicClickableEntityDivs[d].entity_pos_x,p=this.dynamicClickableEntityDivs[d].entity_pos_y,
g=this.dynamicClickableEntityDivs[d].width,e=this.dynamicClickableEntityDivs[d].height,r=Math.floor(r+l*c)+"px",p=Math.floor(j+p*c)+"px",g=Math.floor(g*c)+"px",c=Math.floor(e*c)+"px";
ig.domHandler.css(b,{
"float":"left",position:"absolute",left:r,top:p,width:g,height:c,"z-index":3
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
var c=ig.domHandler.getElementById("#"+b),d=ig.domHandler.getElementById("#"+b+"-Box"),e=(window.innerWidth-this.adsToResize[b]["box-width"])/2+"px",g=(window.innerHeight-this.adsToResize[b]["box-height"])/2+"px";
c&&ig.domHandler.css(c,{
width:window.innerWidth,
height:window.innerHeight
});
d&&ig.domHandler.css(d,{
left:e,top:g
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
for(var g in b){
this.soundList[g]=g;
c=b[g].path;
b=c+"."+ig.Sound.FORMAT.MP3.ext;
var l=c+"."+ig.Sound.FORMAT.OGG.ext;
ig.ua.mobile?ig.ua.iOS&&
(l=b):(c=navigator.userAgent.toLowerCase(),-1!=c.indexOf("safari")&&-1>=c.indexOf("chrome")&&(l=b));
var p=new XMLHttpRequest;
p.open("GET",l,!0);
p.responseType="arraybuffer";
p.onload=function(){
this.webaudio.context.decodeAudioData(p.response,function(b){
this.webaudio.buffer=b;
this.webaudio.source_loop={

};
this.bgmPlaying?this.play():this.stop()
}.bind(this),function(){
console.log('Error decoding audio "'+l+'".')
})
}.bind(this);
p.send();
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
},button:{
path:"media/audio/sfx/button"
},dice:{
path:"media/audio/sfx/dice"
},ping:{
path:"media/audio/sfx/ping"
},result:{
path:"media/audio/sfx/result"
},shaking:{
path:"media/audio/sfx/shaking"
},"throw":{
path:"media/audio/sfx/throw"
},
yatzee:{
path:"media/audio/sfx/yatzee"
}
},bgm:{
background:{
path:"media/audio/bgm",startOgg:0,endOgg:9.6,startMp3:0,endMp3:9.6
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
var l=b.touches[g];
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

for(var g=0;
g<b.touches.length;
g++){
var l=b.touches[g];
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
for(var g=0;
g<b.length;
++g){
for(var l=b[g],p="undefined"!=typeof l.identifier?l.identifier:"undefined"!=typeof l.pointerId?l.pointerId:1,r=(l.clientX-e.left)/c,l=(l.clientY-e.top)/d,j=0;
j<this.touches.length;
++j)this.touches[j].identifier==p&&this.touches.splice(j,1);
this.touches.push({
x:r,y:l,identifier:p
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
"undefined"!=typeof b.identifier?b.identifier:"undefined"!=typeof b.pointerId?b.pointerId:1,l=0;
l<this.touches.length;
++l)if(this.touches[l].identifier==g){
var p=(b.clientY-e.top)/d;
this.touches[l].x=(b.clientX-e.left)/c;
this.touches[l].y=p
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
},checkOverlap:function(b,c,d,e,g){
return b.x>c+e||b.x<c||b.y>d+g||b.y<d?!1:!0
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
splashDesktop:new ig.Image("media/graphics/splash/desktop/cover.jpg"),splashMobile:new ig.Image("media/graphics/splash/mobile/cover.jpg"),loadingBarBg:new ig.Image("media/graphics/splash/loading-bar-bg.png"),loadingBar:new ig.Image("media/graphics/splash/loading-bar.png"),init:function(b,c){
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
},
draw:function(){
this._drawStatus+=(this.status-this._drawStatus)/5;
ig.system.context.fillStyle="#000";
ig.system.context.fillRect(0,0,ig.system.width,ig.system.height);
var b,c,d,e;
ig.ua.mobile?(b=this.loadingBarBg.width,c=this.loadingBarBg.height,d=0.5*ig.system.width-b/2,e=3*ig.system.height/4-c/2,this.splashMobile.draw(0,0)):(b=this.loadingBarBg.width,c=this.loadingBarBg.height,d=0.5*ig.system.width-b/2,e=3*ig.system.height/4-c/2,this.splashDesktop.draw(0,0));
this.loadingBarBg.draw(d,e);
this.loadingBar.draw(d,
e,0,0,b*this._drawStatus,c);
b=ig.system.width/2;
c=11*ig.system.height/16;
ig.system.context.font="45px fowviel";
ig.system.context.fillStyle="#ffffff";
ig.system.context.textAlign="center";
ig.system.context.textBaseline="middle";
ig.system.context.fillText(Math.round(100*this._drawStatus)+"%",b,c)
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

},l={

},p={

},r=0,j=!1,m=!1,n=!1;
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
r=0;
-1==b.tweens.indexOf(this)&&b.tweens.push(this);
m=!0;
j=new ig.Timer;
for(var d in c)this.initEnd(d,c,l);
for(d in l)this.initStart(d,l,b,g),this.initDelta(d,p,b,l)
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
if(j.delta()<this.delay)return;
this.delay=0;
j.reset()
}if(this.paused||this.complete)return!1;
var c=(j.delta()+r)/this.duration,c=1<c?1:c,d=this.easing(c);
for(property in p)this.propUpdate(property,b,g,p,d);
if(1<=c){
if(0==this.loopNum||
!this.loop){
this.complete=!0;
if(this.onComplete)this.onComplete();
n&&n.start();
return!1
}if(this.loop==ig.Tween.Loop.Revert){
for(property in g)this.propSet(property,g,b);
r=0;
j.reset();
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
for(property in l)this.initDelta(property,p,b,l);
r=0;
j.reset();
-1!=this.loopNum&&this.loopNum--
}
}
};
this.pause=function(){
this.paused=!0;
r+=j.delta()
};
this.resume=function(){
this.paused=
!1;
j.reset()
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
var l=window.innerHeight/mobileHeight,p=window.innerWidth/
mobileWidth;
g.css("left",this.pos.x*p);
g.css("top",this.pos.y*l);
g.css("width",this.size.x*p);
g.css("height",this.size.y*l)
}else l=w/2-destW/2,p=h/2-destH/2,console.log(l,p),g.css("left",l+this.pos.x*multiplier),g.css("top",p+this.pos.y*multiplier),g.css("width",this.size.x*multiplier),g.css("height",this.size.y*multiplier);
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

ig.module("game.entities.others.marketjs-entity").requires("impact.entity").defines(function(){
EntityMarketjsEntity=ig.Entity.extend({
oriPos:{
x:null,y:null
},init:function(b,c,d){
this.parent(b,c,d);
this.oriPos.x=this.pos.x;
this.oriPos.y=this.pos.y;
this.setPosition()
},update:function(){
this.parent();
this.killOutOfLayer()
},killOutOfLayer:function(){
!1!=this.killOutLayer&&(this.pos.x<ig.game.screen.x-this.size.x||this.pos.x>ig.game.screen.x+ig.system.width||this.pos.y<ig.game.screen.y-this.size.y||this.pos.y>
ig.game.screen.y+ig.system.height)&&this.kill()
},setSpriteSheet:function(b){
this[b+"Sheet"]=new ig.AnimationSheet(this[b+"SheetInfo"].sheetImage.path,this[b+"SheetInfo"].sheetImage.width/this[b+"SheetInfo"].sheetX,this[b+"SheetInfo"].sheetImage.height/this[b+"SheetInfo"].sheetY)
},setSize:function(b){
this.size.x=this[b+"SheetInfo"].sheetImage.width/this[b+"SheetInfo"].sheetX;
this.size.y=this[b+"SheetInfo"].sheetImage.height/this[b+"SheetInfo"].sheetY
},setPosition:function(){
"center"==this.horizontal?
this.pos.x-=this.size.x/2:"left"==this.horizontal?this.pos.x=this.pos.x:"right"==this.horizontal&&(this.pos.x-=this.size.x);
"center"==this.vertical?this.pos.y-=this.size.y/2:"top"==this.vertical?this.pos.y=this.pos.y:"bottom"==this.vertical&&(this.pos.y-=this.size.y)
},setFlip:function(){
!0==this.flip.x&&(this.curentAnimation.flip.x=!0);
!0==this.flip.y&&(this.curentAnimation.flip.y=!0)
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button").requires("impact.entity","plugins.data.vector","game.entities.others.marketjs-entity").defines(function(){
EntityButton=EntityMarketjsEntity.extend({
collides:ig.Entity.COLLIDES.NEVER,type:ig.Entity.TYPE.A,fillColor:null,isEnabled:!0,enabled:!0,init:function(b,c,d){
this.parent(b,c,d);
!ig.global.wm&&!isNaN(d.zIndex)&&(this.zIndex=d.zIndex);
b=Math.floor(256*Math.random());
c=Math.floor(256*Math.random());
d=Math.floor(256*Math.random());
this.fillColor="rgba("+b+
","+d+","+c+",1)"
},update:function(){
this.parent()
},clicked:function(){

},clicking:function(){

},released:function(){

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
var p=Math.floor(this.pos.y*ig.sizeHandler.scaleRatioMultiplier.y)+"px",r=Math.floor(this.size.x*ig.sizeHandler.scaleRatioMultiplier.x)+"px";
d=Math.floor(this.size.y*ig.sizeHandler.scaleRatioMultiplier.y)+"px"
}else e=ig.domHandler.getElementById("#canvas"),e=ig.domHandler.getOffsets(e),p=e.top,e=Math.floor(e.left+this.pos.x*d)+"px",p=Math.floor(p+this.pos.y*d)+"px",r=Math.floor(this.size.x*
d)+"px",d=Math.floor(this.size.y*d)+"px";
ig.domHandler.css(g,{
"float":"left",position:"absolute",left:e,top:p,width:r,height:d,"z-index":3
});
ig.domHandler.addEvent(g,"mousemove",ig.input.mousemove.bind(ig.input),!1);
ig.domHandler.appendChild(l,c);
ig.domHandler.appendChild(g,l);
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

ig.module("game.entities.buttons.button-text").requires("game.entities.buttons.button","plugins.data.vector").defines(function(){
EntityButtonText=EntityButton.extend({
textColor:"#FFFFFF",bodyScale:1,showText:!0,init:function(b,c,d){
this.setSpriteSheet("idle");
this.setSize("idle");
this.currentAnim=this.idle=new ig.Animation(this.idleSheet,0.1,[0]);
this.parent(b,c,d);
this.context=ig.system.context
},draw:function(){
this.parent();
this.showText&&(this.context.font=this.textSize*this.bodyScale+"px fowviel",
this.context.textAlign="center",this.context.textBaseline="middle",this.context.fillStyle=this.textColor,this.context.fillText(this.text,this.pos.x+this.size.x/2,this.pos.y+this.size.y/2))
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-more-games").requires("game.entities.buttons.button-text","plugins.clickable-div-layer").defines(function(){
EntityButtonMoreGames=EntityButtonText.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/button-big-bg.png"),sheetX:1,sheetY:1
},type:ig.Entity.TYPE.A,clickableLayer:null,link:null,newWindow:!1,div_layer_name:"more-games",name:"moregames",textColor:"#FFFFFF",zIndex:2,bodyScale:0.01,text:_STRINGS.Menu.ButtonMoreGames,textSize:25,init:function(b,
c,d){
this.setSpriteSheet("idle");
this.setSize("idle");
this.idle=new ig.Animation(this.idleSheet,0.1,[0]);
this.hideAnim=new ig.Animation(this.idleSheet,0.1,[1]);
this.currentAnim=this.idle;
this.parent(b,c,d);
this.offset.x=this.size.x/10;
this.offset.y=this.size.y/4;
this.size.x=8*this.size.x/10;
this.size.y/=2;
this.pos.x=this.oriPos.x-this.size.x/2;
this.pos.y=this.oriPos.y-this.size.y/2;
ig.global.wm||(this.div_layer_name=d.div_layer_name?d.div_layer_name:"more-games",_SETTINGS.MoreGames.Enabled?(_SETTINGS.MoreGames.Link&&
(this.link=_SETTINGS.MoreGames.Link),_SETTINGS.MoreGames.NewWindow&&(this.newWindow=_SETTINGS.MoreGames.NewWindow),this.clickableLayer=new ClickableDivLayer(this)):this.kill(),this.easeIn())
},update:function(){
this.parent();
!1!=this.ease&&this.setScale(this.bodyScale,this.bodyScale)
},show:function(){
var b=ig.domHandler.getElementById("#"+this.div_layer_name);
ig.domHandler.show(b)
},hide:function(){
var b=ig.domHandler.getElementById("#"+this.div_layer_name);
ig.domHandler.hide(b)
},easeIn:function(){
this.bodyScale=
0.01;
this.tween({
bodyScale:1
},0.3,{
easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){
this.ease=!1;
this.offset.x=this.size.x/10;
this.offset.y=this.size.y/4;
this.size.x=8*this.size.x/10;
this.size.y/=2;
this.pos.x=this.oriPos.x-this.size.x/2;
this.pos.y=this.oriPos.y-this.size.y/2
}.bind(this)
}).start()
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
checkAgainst:ig.Entity.TYPE.BOTH,isFirstPressed:!1,isPressed:!1,isReleased:!1,isHovering:!1,hoveringItem:null,objectArray:[],clickedObjectList:[],ignorePause:!0,zIndex:5E3,size:{
x:5,y:5
},check:function(b){
this.objectArray.push(b)
},clickObject:function(b){
this.isFirstPressed&&"function"==typeof b.clicked&&(b.clicked(),this.addToClickedObjectList(b));
this.isPressed&&!this.isReleased&&"function"==
typeof b.clicking&&b.clicking();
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
if(null!=b)null!=this.hoveringItem?this.hoveringItem!=b&&("function"==typeof this.hoveringItem.leave&&this.hoveringItem.leave(),
"function"==typeof b.over&&b.over()):"function"==typeof b.over&&b.over(),this.hoveringItem=b,this.clickObject(b),this.objectArray=[];
else if(null!=this.hoveringItem&&"function"==typeof this.hoveringItem.leave&&(this.hoveringItem.leave(),this.hoveringItem=null),this.isReleased){
for(b=0;
b<this.clickedObjectList.length;
b++)c=this.clickedObjectList[b],"function"==typeof c.releasedOutside&&c.releasedOutside();
this.clickedObjectList=[]
}this.isFirstPressed=ig.input.pressed("click");
this.isReleased=ig.input.released("click");

this.isPressed=ig.input.state("click")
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
var g=ig.$new("div");
g.id=b;
document.body.appendChild(g);
$("#"+g.id).css("float","left");
$("#"+g.id).css("width",this.size.x*multiplier);
$("#"+g.id).css("height",this.size.y*multiplier);
$("#"+g.id).css("position","absolute");
var l=w/2-destW/2,p=h/
2-destH/2;
w==mobileWidth?($("#"+g.id).css("left",this.pos.x),$("#"+g.id).css("top",this.pos.y)):($("#"+g.id).css("left",l+this.pos.x*multiplier),$("#"+g.id).css("top",p+this.pos.y*multiplier));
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

ig.module("game.entities.menu.menu-title").requires("game.entities.others.marketjs-entity").defines(function(){
EntityMenuTitle=EntityMarketjsEntity.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/menu-title.png"),sheetX:1,sheetY:1
},zIndex:2,bodyScale:0.01,alphaScale:1,init:function(b,c,d){
this.setSpriteSheet("idle");
this.setSize("idle");
this.idle=new ig.Animation(this.idleSheet,1,[0],!0);
this.hideAnim=new ig.Animation(this.idleSheet,1,[1],!0);
this.currentAnim=this.idle;
this.parent(b,
c,d);
this.easeIn()
},update:function(){
this.parent();
this.setScale(this.bodyScale,this.bodyScale);
this.currentAnim.alpha=this.alphaScale
},easeIn:function(){
this.bodyScale=0.01;
this.tween({
bodyScale:1
},0.3,{
easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){

}.bind(this)
}).start()
},easeIdle:function(){
this.tween({
alphaScale:1
},1,{
easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){
this.tween({
alphaScale:0.6
},0.1,{
easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){
this.tween({
alphaScale:1
},
0.1,{
easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){
this.tween({
alphaScale:0.6
},0.1,{
easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){
this.tween({
alphaScale:1
},0.1,{
easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){
this.easeIdle()
}.bind(this)
}).start()
}.bind(this)
}).start()
}.bind(this)
}).start()
}.bind(this)
}).start()
}.bind(this)
}).start()
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-play").requires("game.entities.buttons.button-text").defines(function(){
EntityButtonPlay=EntityButtonText.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/button-big-bg.png"),sheetX:1,sheetY:1
},checkAgainst:ig.Entity.TYPE.BOTH,textColor:"#FFFFFF",zIndex:2,bodyScale:0.01,text:_STRINGS.Menu.ButtonPlay,textSize:25,isEnabled:!0,init:function(b,c,d){
this.setSpriteSheet("idle");
this.setSize("idle");
this.idle=new ig.Animation(this.idleSheet,0.1,
[0]);
this.hideAnim=new ig.Animation(this.idleSheet,0.1,[1]);
this.currentAnim=this.idle;
this.parent(b,c,d);
this.easeIn()
},update:function(){
this.parent();
!1!=this.ease&&this.setScale(this.bodyScale,this.bodyScale)
},clicked:function(){
!1==ig.game.easeButton&&!0==this.isEnabled&&!1==ig.game.easeButton&&(ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.button),this.ease=ig.game.easeButton=!0,this.tween({
bodyScale:0.8
},0.1,{
onComplete:function(){
this.tween({
bodyScale:1
},0.1,{
onComplete:function(){
this.doClick();

this.ease=ig.game.easeButton=!1
}.bind(this)
}).start()
}.bind(this)
}).start())
},doClick:function(){
ig.game.controller.menuTitle.kill();
ig.game.controller.buttonPlay.kill();
_SETTINGS.MoreGames.Enabled&&(ig.game.controller.buttonMoreGames.hide(),ig.game.controller.buttonMoreGames.kill());
ig.game.controller.popUpSelectCharacter=ig.game.spawnEntity(EntityPopUpSelectCharacter,ig.system.width/2,ig.system.height/2,{
horizontal:"center",vertical:"center"
})
},easeIn:function(){
this.bodyScale=0.01;
this.tween({
bodyScale:1
},
0.3,{
easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){
this.ease=!1;
this.offset.x=this.size.x/10;
this.offset.y=this.size.y/4;
this.size.x=8*this.size.x/10;
this.size.y/=2;
this.pos.x=this.oriPos.x-this.size.x/2;
this.pos.y=this.oriPos.y-this.size.y/2
}.bind(this)
}).start()
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-sound").requires("game.entities.buttons.button").defines(function(){
EntityButtonSound=EntityButton.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/button-sound.png"),sheetX:2,sheetY:1
},zIndex:2,bodyScale:0.01,init:function(b,c,d){
this.setSpriteSheet("idle");
this.setSize("idle");
this.off=new ig.Animation(this.idleSheet,0.1,[0]);
this.on=new ig.Animation(this.idleSheet,0.1,[1]);
this.currentAnim=ig.game.sound?this.on:this.off;
this.parent(b,c,
d);
this.easeIn()
},update:function(){
this.parent();
this.setScale(this.bodyScale,this.bodyScale)
},clicked:function(){
!1==ig.game.easeButton&&(ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.button),ig.game.easeButton=!0,this.tween({
bodyScale:0.8
},0.1,{
onComplete:function(){
this.tween({
bodyScale:1
},0.1,{
onComplete:function(){
this.doClick();
ig.game.easeButton=!1
}.bind(this)
}).start()
}.bind(this)
}).start())
},doClick:function(){
ig.game.sound?(ig.game.sound=!1,ig.soundHandler.muteAll(!0),
this.currentAnim=this.off):(ig.game.sound=!0,ig.soundHandler.unmuteAll(!0),this.currentAnim=this.on);
ig.game.saveSound()
},easeIn:function(){
this.tween({
bodyScale:1
},0.3,{
easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){

}.bind(this)
}).start()
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-close").requires("game.entities.buttons.button").defines(function(){
EntityButtonClose=EntityButton.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/button-close.png"),sheetX:1,sheetY:1
},zIndex:2,bodyScale:0.01,init:function(b,c,d){
this.setSpriteSheet("idle");
this.setSize("idle");
this.currentAnim=this.idle=new ig.Animation(this.idleSheet,0.1,[0]);
this.parent(b,c,d);
this.easeIn()
},update:function(){
this.parent();
this.setScale(this.bodyScale,
this.bodyScale)
},clicked:function(){
!1==ig.game.easeButton&&(ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.button),ig.game.easeButton=!0,this.tween({
bodyScale:0.8
},0.1,{
onComplete:function(){
this.tween({
bodyScale:1
},0.1,{
onComplete:function(){
this.doClick();
ig.game.easeButton=!1
}.bind(this)
}).start()
}.bind(this)
}).start())
},doClick:function(){
"tutorial"==this.typeButton?ig.game.controller.popUpTutorial.kill():"selectCharacter"==this.typeButton&&ig.game.controller.popUpSelectCharacter.kill();

ig.game.controller.menuTitle=ig.game.spawnEntity(EntityMenuTitle,ig.system.width/2,4*ig.system.height/10,{
horizontal:"center",vertical:"center"
});
ig.game.controller.buttonPlay=ig.game.spawnEntity(EntityButtonPlay,ig.system.width/2,5*ig.system.height/8,{
horizontal:"center",vertical:"center"
});
_SETTINGS.MoreGames.Enabled&&(ig.game.controller.buttonMoreGames=ig.game.spawnEntity(EntityButtonMoreGames,ig.system.width/2,6*ig.system.height/8,{
horizontal:"center",vertical:"center"
}))
},easeIn:function(){
this.tween({
bodyScale:1
},
0.2,{
easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){

}.bind(this)
}).start()
}
})
});
ig.baked=!0;

ig.module("game.entities.menu.ico-big").requires("game.entities.others.marketjs-entity").defines(function(){
EntityIcoBig=EntityMarketjsEntity.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/avatar-big.png"),sheetX:8,sheetY:1
},zIndex:4,idle:[],isKill:!1,init:function(b,c,d){
this.setSpriteSheet("idle");
this.setSize("idle");
this.idle[0]=new ig.Animation(this.idleSheet,1,[0],!0);
this.idle[1]=new ig.Animation(this.idleSheet,1,[1],!0);
this.idle[2]=new ig.Animation(this.idleSheet,1,[2],
!0);
this.idle[3]=new ig.Animation(this.idleSheet,1,[3],!0);
this.idle[4]=new ig.Animation(this.idleSheet,1,[4],!0);
this.idle[5]=new ig.Animation(this.idleSheet,1,[5],!0);
this.idle[6]=new ig.Animation(this.idleSheet,1,[6],!0);
this.idle[7]=new ig.Animation(this.idleSheet,1,[7],!0);
this.parent(b,c,d);
this.setAnim(this.index);
this.currentAnim.alpha=0;
this.easeIn()
},setAnim:function(b){
this.currentAnim=this.idle[b]
},update:function(){
this.parent()
},easeIn:function(){
this.tween({
currentAnim:{
alpha:1
}
},0.2,
{
onComplete:function(){

}.bind(this)
}).start()
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-prev").requires("game.entities.buttons.button").defines(function(){
EntityButtonPrev=EntityButton.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/button-prev-next.png"),sheetX:1,sheetY:1
},bodyScale:0.01,init:function(b,c,d){
this.setSpriteSheet("idle");
this.setSize("idle");
this.currentAnim=this.idle=new ig.Animation(this.idleSheet,0.1,[0]);
this.currentAnim.flip.x=!0;
this.parent(b,c,d);
this.easeIn()
},update:function(){
this.parent();
this.setScale(this.bodyScale,
this.bodyScale);
this.currentAnim.alpha=0==ig.game.playerAvatarIndex?0:1
},clicked:function(){
!1==ig.game.easeButton&&0!=ig.game.playerAvatarIndex&&(ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.button),ig.game.easeButton=!0,this.tween({
bodyScale:0.8
},0.1,{
onComplete:function(){
this.tween({
bodyScale:1
},0.1,{
onComplete:function(){
this.doClick();
ig.game.easeButton=!1
}.bind(this)
}).start()
}.bind(this)
}).start())
},doClick:function(){
ig.game.playerAvatarIndex--;
ig.game.controller.popUpSelectCharacter.icoPlayer.setAnim(ig.game.playerAvatarIndex)
},
easeIn:function(){
this.tween({
bodyScale:1
},0.3,{
easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){

}.bind(this)
}).start()
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-next").requires("game.entities.buttons.button").defines(function(){
EntityButtonNext=EntityButton.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/button-prev-next.png"),sheetX:1,sheetY:1
},bodyScale:0.01,init:function(b,c,d){
this.setSpriteSheet("idle");
this.setSize("idle");
this.currentAnim=this.idle=new ig.Animation(this.idleSheet,0.1,[0]);
this.parent(b,c,d);
this.easeIn()
},update:function(){
this.parent();
this.setScale(this.bodyScale,this.bodyScale);

this.currentAnim.alpha=7==ig.game.playerAvatarIndex?0:1
},clicked:function(){
!1==ig.game.easeButton&&7!=ig.game.playerAvatarIndex&&(ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.button),ig.game.easeButton=!0,this.tween({
bodyScale:0.8
},0.1,{
onComplete:function(){
this.tween({
bodyScale:1
},0.1,{
onComplete:function(){
this.doClick();
ig.game.easeButton=!1
}.bind(this)
}).start()
}.bind(this)
}).start())
},doClick:function(){
ig.game.playerAvatarIndex++;
ig.game.controller.popUpSelectCharacter.icoPlayer.setAnim(ig.game.playerAvatarIndex)
},
easeIn:function(){
this.tween({
bodyScale:1
},0.3,{
easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){

}.bind(this)
}).start()
}
})
});
ig.baked=!0;

ig.module("game.entities.menu.pop-up-select-character").requires("game.entities.others.marketjs-entity","game.entities.buttons.button-text","game.entities.buttons.button-close","game.entities.menu.ico-big","game.entities.buttons.button-prev","game.entities.buttons.button-next").defines(function(){
EntityPopUpSelectCharacter=EntityMarketjsEntity.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/bg-pop-up.png"),sheetX:1,sheetY:1
},zIndex:11,alpha:0,init:function(b,c,d){
this.setSpriteSheet("idle");

this.setSize("idle");
this.currentAnim=this.idle=new ig.Animation(this.idleSheet,1,[0],!0);
this.currentAnim.alpha=0;
this.parent(b,c,d);
this.easeIn();
this.icoPlayer=ig.game.spawnEntity(EntityIcoBig,this.pos.x+this.size.x/2,this.pos.y+0.9*this.size.y/2,{
horizontal:"center",vertical:"center",zIndex:this.zIndex+1,index:ig.game.playerAvatarIndex
});
this.buttonPrev=ig.game.spawnEntity(EntityButtonPrev,this.pos.x+1*this.size.x/4,this.pos.y+0.9*this.size.y/2,{
horizontal:"center",vertical:"center",zIndex:this.zIndex+
1
});
this.buttonNext=ig.game.spawnEntity(EntityButtonNext,this.pos.x+3*this.size.x/4,this.pos.y+0.9*this.size.y/2,{
horizontal:"center",vertical:"center",zIndex:this.zIndex+1
});
this.buttonSelect=ig.game.spawnEntity(EntityMenuButtonSelect,this.pos.x+1*this.size.x/2,this.pos.y+3.5*this.size.y/5,{
horizontal:"center",vertical:"center"
});
this.buttonClose=ig.game.spawnEntity(EntityButtonClose,this.pos.x+4.4*this.size.x/5,this.pos.y+0.7*this.size.y/5,{
horizontal:"center",vertical:"center",zIndex:this.zIndex+
1,typeButton:"selectCharacter"
})
},easeIn:function(){
this.tween({
currentAnim:{
alpha:1
},alpha:1
},0.2,{
onComplete:function(){

}.bind(this)
}).start()
},draw:function(){
this.parent();
ig.system.context.font="30px fowviel";
ig.system.context.fillStyle="rgba(0,51,102,"+this.alpha+")";
ig.system.context.textAlign="center";
ig.system.context.textBaseline="top";
ig.system.context.fillText(_STRINGS.Menu.SelectCharacter,this.pos.x+this.size.x/2,this.pos.y+1*this.size.y/5)
},kill:function(){
this.parent();
this.buttonClose.kill();

this.buttonSelect.kill();
this.buttonPrev.kill();
this.buttonNext.kill();
this.icoPlayer.kill()
}
});
EntityMenuButtonSelect=EntityButtonText.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/button-small-bg.png"),sheetX:1,sheetY:1
},checkAgainst:ig.Entity.TYPE.BOTH,textColor:"rgba(255,255,255,1)",zIndex:12,text:_STRINGS.Menu.ButtonSelect,textSize:25,isEnabled:!0,bodyScale:0.01,init:function(b,c,d){
this.setSpriteSheet("idle");
this.setSize("idle");
this.currentAnim=this.idle=new ig.Animation(this.idleSheet,
0.1,[0]);
this.parent(b,c,d);
this.easeIn()
},update:function(){
this.parent();
!1!=this.ease&&this.setScale(this.bodyScale,this.bodyScale)
},clicked:function(){
!1==ig.game.easeButton&&(ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.button),this.ease=ig.game.easeButton=!0,this.tween({
bodyScale:0.8
},0.1,{
onComplete:function(){
this.tween({
bodyScale:1
},0.1,{
onComplete:function(){
this.doClick();
this.ease=ig.game.easeButton=!1
}.bind(this)
}).start()
}.bind(this)
}).start())
},doClick:function(){
ig.game.controller.popUpSelectCharacter.kill();

ig.game.controller.popUpTutorial=ig.game.spawnEntity(EntityPopUpTutorialQuestion,ig.system.width/2,ig.system.height/2,{
horizontal:"center",vertical:"center"
});
this.offset.x=this.size.x/4;
this.offset.y=2*this.size.y/6;
this.size.x/=2;
this.size.y=2*this.size.y/6;
this.pos.x=this.oriPos.x-this.size.x/2;
this.pos.y=this.oriPos.y-this.size.y/2
},easeIn:function(){
this.ease=!0;
this.tween({
bodyScale:1
},0.2,{
easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){
this.ease=!1;
this.offset.x=this.size.x/4;

this.offset.y=2*this.size.y/6;
this.size.x/=2;
this.size.y=2*this.size.y/6;
this.pos.x=this.oriPos.x-this.size.x/2;
this.pos.y=this.oriPos.y-this.size.y/2;
this.enable=!0
}.bind(this)
}).start()
}
})
});
ig.baked=!0;

ig.module("game.entities.menu.pop-up-tutorial-question").requires("game.entities.others.marketjs-entity","game.entities.buttons.button-text","game.entities.buttons.button-close").defines(function(){
EntityPopUpTutorialQuestion=EntityMarketjsEntity.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/bg-pop-up.png"),sheetX:1,sheetY:1
},zIndex:11,alpha:0,init:function(b,c,d){
this.setSpriteSheet("idle");
this.setSize("idle");
this.currentAnim=this.idle=new ig.Animation(this.idleSheet,1,[0],
!0);
this.currentAnim.alpha=0;
this.parent(b,c,d);
this.easeIn();
this.buttonYes=ig.game.spawnEntity(EntityMenuButtonYes,this.pos.x+1*this.size.x/3,this.pos.y+3.3*this.size.y/5,{
horizontal:"center",vertical:"center"
});
this.buttonNo=ig.game.spawnEntity(EntityMenuButtonNo,this.pos.x+2*this.size.x/3,this.pos.y+3.3*this.size.y/5,{
horizontal:"center",vertical:"center"
});
this.buttonClose=ig.game.spawnEntity(EntityButtonClose,this.pos.x+4.4*this.size.x/5,this.pos.y+0.7*this.size.y/5,{
horizontal:"center",vertical:"center",
zIndex:this.zIndex+1,typeButton:"tutorial"
})
},easeIn:function(){
this.tween({
currentAnim:{
alpha:1
},alpha:1
},0.2,{
onComplete:function(){

}.bind(this)
}).start()
},draw:function(){
this.parent();
ig.system.context.font="28px fowviel";
ig.system.context.fillStyle="rgba(0,51,102,"+this.alpha+")";
ig.system.context.textAlign="center";
ig.system.context.textBaseline="top";
this.wrapText(ig.system.context,_STRINGS.Menu.TutorialText,this.pos.x+this.size.x/2,this.pos.y+1*this.size.y/4,4*this.size.x/5,25)
},wrapText:function(b,
c,d,e,g,l){
c=c.split("\n");
for(var p="",r=0;
r<c.length;
r++)p=p+c[r]+" breakLine ";
c=p.split(" ");
p="";
for(r=0;
r<c.length;
r++)if("breakLine"!=c[r]){
var j=p+c[r]+" ";
b.measureText(j).width>g&&0<r?(b.fillText(p,d,e),p=c[r]+" ",e+=l):p=j
}else b.fillText(p,d,e),p="",e+=l;
b.fillText(p,d,e)
},kill:function(){
this.parent();
this.buttonClose.kill();
this.buttonYes.kill();
this.buttonNo.kill()
}
});
EntityMenuButtonYes=EntityButtonText.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/button-small-bg.png"),
sheetX:1,sheetY:1
},checkAgainst:ig.Entity.TYPE.BOTH,textColor:"rgba(255,255,255,1)",zIndex:12,text:_STRINGS.Menu.ButtonYes,textSize:25,isEnabled:!0,bodyScale:0.01,init:function(b,c,d){
this.setSpriteSheet("idle");
this.setSize("idle");
this.currentAnim=this.idle=new ig.Animation(this.idleSheet,0.1,[0]);
this.parent(b,c,d);
this.easeIn()
},update:function(){
this.parent();
!1!=this.ease&&this.setScale(this.bodyScale,this.bodyScale)
},clicked:function(){
!1==ig.game.easeButton&&(ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.button),
this.ease=ig.game.easeButton=!0,this.tween({
bodyScale:0.8
},0.1,{
onComplete:function(){
this.tween({
bodyScale:1
},0.1,{
onComplete:function(){
this.doClick();
this.ease=ig.game.easeButton=!1
}.bind(this)
}).start()
}.bind(this)
}).start())
},doClick:function(){
ig.game.tutorialMode=!0;
ig.game.director.loadLevel(2);
this.offset.x=this.size.x/4;
this.offset.y=2*this.size.y/6;
this.size.x/=2;
this.size.y=2*this.size.y/6;
this.pos.x=this.oriPos.x-this.size.x/2;
this.pos.y=this.oriPos.y-this.size.y/2
},easeIn:function(){
this.ease=
!0;
this.tween({
bodyScale:1
},0.2,{
easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){
this.ease=!1;
this.offset.x=this.size.x/4;
this.offset.y=2*this.size.y/6;
this.size.x/=2;
this.size.y=2*this.size.y/6;
this.pos.x=this.oriPos.x-this.size.x/2;
this.pos.y=this.oriPos.y-this.size.y/2;
this.enable=!0
}.bind(this)
}).start()
}
});
EntityMenuButtonNo=EntityButtonText.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/button-small-bg.png"),sheetX:1,sheetY:1
},checkAgainst:ig.Entity.TYPE.BOTH,
textColor:"rgba(255,255,255,1)",zIndex:12,text:_STRINGS.Menu.ButtonNo,textSize:25,isEnabled:!0,bodyScale:0.01,init:function(b,c,d){
this.setSpriteSheet("idle");
this.setSize("idle");
this.currentAnim=this.idle=new ig.Animation(this.idleSheet,0.1,[0]);
this.parent(b,c,d);
this.easeIn()
},update:function(){
this.parent();
!1!=this.ease&&this.setScale(this.bodyScale,this.bodyScale)
},clicked:function(){
!1==ig.game.easeButton&&(ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.button),this.ease=
ig.game.easeButton=!0,this.tween({
bodyScale:0.8
},0.1,{
onComplete:function(){
this.tween({
bodyScale:1
},0.1,{
onComplete:function(){
this.doClick();
this.ease=ig.game.easeButton=!1
}.bind(this)
}).start()
}.bind(this)
}).start())
},doClick:function(){
ig.game.tutorialMode=!1;
ig.game.director.loadLevel(2);
this.offset.x=this.size.x/4;
this.offset.y=2*this.size.y/6;
this.size.x/=2;
this.size.y=2*this.size.y/6;
this.pos.x=this.oriPos.x-this.size.x/2;
this.pos.y=this.oriPos.y-this.size.y/2
},easeIn:function(){
this.ease=
!0;
this.tween({
bodyScale:1
},0.2,{
easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){
this.ease=!1;
this.offset.x=this.size.x/4;
this.offset.y=2*this.size.y/6;
this.size.x/=2;
this.size.y=2*this.size.y/6;
this.pos.x=this.oriPos.x-this.size.x/2;
this.pos.y=this.oriPos.y-this.size.y/2;
this.enable=!0
}.bind(this)
}).start()
}
})
});
ig.baked=!0;

ig.module("game.entities.level-controllers.menu-controller").requires("game.entities.others.marketjs-entity","game.entities.menu.menu-title","game.entities.buttons.button-play","game.entities.buttons.button-more-games","game.entities.buttons.button-sound","game.entities.menu.pop-up-select-character","game.entities.menu.pop-up-tutorial-question").defines(function(){
EntityMenuController=EntityMarketjsEntity.extend({
bg:new ig.Image("media/graphics/game/menu-bg.png"),zIndex:1,init:function(b,c,d){
this.parent(b,
c,d);
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0];
null==this.pointer&&(this.pointer=ig.game.spawnEntity(EntityPointer,0,0));
ig.game.controller=this
},ready:function(){
this.parent();
this.menuTitle=ig.game.spawnEntity(EntityMenuTitle,ig.system.width/2,4*ig.system.height/10,{
horizontal:"center",vertical:"center"
});
this.buttonPlay=ig.game.spawnEntity(EntityButtonPlay,ig.system.width/2,5*ig.system.height/8,{
horizontal:"center",vertical:"center"
});
_SETTINGS.MoreGames.Enabled&&(this.buttonMoreGames=
ig.game.spawnEntity(EntityButtonMoreGames,ig.system.width/2,6*ig.system.height/8,{
horizontal:"center",vertical:"center"
}));
this.buttonSound=ig.game.spawnEntity(EntityButtonSound,ig.system.width-20,20,{
horizontal:"center",vertical:"center"
})
},draw:function(){
this.parent();
this.bg.draw(0,0)
}
})
});
ig.baked=!0;
ig.module("game.levels.menu").requires("impact.image","game.entities.level-controllers.menu-controller").defines(function(){
LevelMenu={
entities:[{
type:"EntityMenuController",x:0,y:0
}],layer:[]
}
});

ig.baked=!0;

ig.module("game.entities.buttons.button-home").requires("game.entities.buttons.button").defines(function(){
EntityButtonHome=EntityButton.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/button-home.png"),sheetX:1,sheetY:1
},zIndex:2,bodyScale:0.01,init:function(b,c,d){
this.setSpriteSheet("idle");
this.setSize("idle");
this.currentAnim=this.idle=new ig.Animation(this.idleSheet,0.1,[0]);
this.parent(b,c,d);
this.easeIn()
},update:function(){
this.parent();
this.setScale(this.bodyScale,this.bodyScale)
},
clicked:function(){
!1==ig.game.easeButton&&(ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.button),ig.game.easeButton=!0,this.tween({
bodyScale:0.8
},0.1,{
onComplete:function(){
this.tween({
bodyScale:1
},0.1,{
onComplete:function(){
this.doClick();
ig.game.easeButton=!1
}.bind(this)
}).start()
}.bind(this)
}).start())
},doClick:function(){
ig.game.director.loadLevel(1)
},easeIn:function(){
this.tween({
bodyScale:1
},0.3,{
easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){

}.bind(this)
}).start()
}
})
});

ig.baked=!0;

ig.module("game.entities.buttons.button-restart").requires("game.entities.buttons.button").defines(function(){
EntityButtonRestart=EntityButton.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/button-restart.png"),sheetX:1,sheetY:1
},zIndex:2,bodyScale:0.01,init:function(b,c,d){
this.setSpriteSheet("idle");
this.setSize("idle");
this.currentAnim=this.idle=new ig.Animation(this.idleSheet,0.1,[0]);
this.parent(b,c,d);
this.easeIn()
},update:function(){
this.parent();
this.setScale(this.bodyScale,this.bodyScale)
},
clicked:function(){
!1==ig.game.easeButton&&(ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.button),ig.game.easeButton=!0,this.tween({
bodyScale:0.8
},0.1,{
onComplete:function(){
this.tween({
bodyScale:1
},0.1,{
onComplete:function(){
this.doClick();
ig.game.easeButton=!1
}.bind(this)
}).start()
}.bind(this)
}).start())
},doClick:function(){
ig.game.director.reloadLevel()
},easeIn:function(){
this.tween({
bodyScale:1
},0.3,{
easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){

}.bind(this)
}).start()
}
})
});

ig.baked=!0;

ig.module("game.entities.buttons.button-Roll").requires("game.entities.buttons.button-text").defines(function(){
EntityButtonRoll=EntityButtonText.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/button-small-bg.png"),sheetX:1,sheetY:1
},checkAgainst:ig.Entity.TYPE.BOTH,textColor:"rgba(255,255,255,1)",zIndex:6,text:_STRINGS.Game.ButtonRoll,textSize:25,isEnabled:!0,isDisabled:!1,init:function(b,c,d){
this.setSpriteSheet("idle");
this.setSize("idle");
this.currentAnim=this.idle=new ig.Animation(this.idleSheet,
0.1,[0]);
this.parent(b,c,d);
this.easeIn()
},update:function(){
this.parent();
!1!=this.ease&&this.setScale(this.bodyScale,this.bodyScale);
!1==this.isEnabled?(this.currentAnim.alpha=0.5,this.textColor="rgba(255,255,255,0.5)"):(this.currentAnim.alpha=1,this.textColor="rgba(255,255,255,1)")
},clicked:function(){
if(!1==ig.game.easeButton&&!0==this.isEnabled&&3>ig.game.rolls&&!0==ig.game.playerTurn){
if(!0==ig.game.tutorialMode)switch(ig.game.controller.popUpTutorial.index){
case 1:ig.game.controller.popUpTutorial.hand.kill();

break;
case 3:ig.game.controller.popUpTutorial.hand.kill();
break;
case 5:ig.game.controller.popUpTutorial.hand.kill()
}ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.button);
this.ease=ig.game.easeButton=!0;
this.tween({
bodyScale:0.8
},0.1,{
onComplete:function(){
this.tween({
bodyScale:1
},0.1,{
onComplete:function(){
this.doClick();
this.ease=!1
}.bind(this)
}).start()
}.bind(this)
}).start()
}
},cpuClicked:function(){
3>ig.game.rolls&&!1==ig.game.playerTurn&&(this.ease=!0,this.tween({
bodyScale:0.8
},
0.1,{
onComplete:function(){
this.tween({
bodyScale:1
},0.1,{
onComplete:function(){
this.doClick();
this.ease=!1
}.bind(this)
}).start()
}.bind(this)
}).start())
},doClick:function(){
if(!1==ig.game.controller.firstRoll){
for(var b=0;
5>b;
b++)!1==ig.game.controller.dices[b].keep&&ig.game.controller.dices[b].beforeShakingAnim(ig.game.controller.diceCup.pos.x+ig.game.controller.diceCup.size.x/3-ig.game.controller.dices[b].size.x/2,ig.game.controller.diceCup.pos.y+ig.game.controller.diceCup.size.y/3-ig.game.controller.dices[b].size.y/
2);
ig.game.controller.diceCup.beforeShakingAnim()
}else ig.game.controller.diceCup.easeShaking();
ig.game.rolls++;
this.offset.x=this.size.x/4;
this.offset.y=2*this.size.y/6;
this.size.x/=2;
this.size.y=2*this.size.y/6;
this.pos.x=this.oriPos.x-this.size.x/2;
this.pos.y=this.oriPos.y-this.size.y/2
},easeIn:function(){
this.ease=!0;
this.tween({

},0.3,{
easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){
this.ease=!1;
this.offset.x=this.size.x/4;
this.offset.y=2*this.size.y/6;
this.size.x/=2;
this.size.y=
2*this.size.y/6;
this.pos.x=this.oriPos.x-this.size.x/2;
this.pos.y=this.oriPos.y-this.size.y/2;
this.enable=!0
}.bind(this)
}).start()
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-home-text").requires("game.entities.buttons.button-text").defines(function(){
EntityButtonHomeText=EntityButtonText.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/button-big-bg.png"),sheetX:1,sheetY:1
},checkAgainst:ig.Entity.TYPE.BOTH,textColor:"#FFFFFF",zIndex:2,bodyScale:0.01,text:_STRINGS.Game.ButtonHome,textSize:25,init:function(b,c,d){
this.setSpriteSheet("idle");
this.setSize("idle");
this.currentAnim=this.idle=new ig.Animation(this.idleSheet,
0.1,[0]);
this.parent(b,c,d);
this.easeIn()
},update:function(){
this.parent();
!1!=this.ease&&this.setScale(this.bodyScale,this.bodyScale)
},clicked:function(){
!1==ig.game.easeButton&&(ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.button),this.ease=ig.game.easeButton=!0,this.tween({
bodyScale:0.8
},0.1,{
onComplete:function(){
this.tween({
bodyScale:1
},0.1,{
onComplete:function(){
this.doClick();
this.ease=ig.game.easeButton=!1
}.bind(this)
}).start()
}.bind(this)
}).start())
},doClick:function(){
ig.game.director.loadLevel(1)
},
easeIn:function(){
this.tween({
bodyScale:1
},0.3,{
easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){
this.ease=!1;
this.offset.x=this.size.x/10;
this.offset.y=this.size.y/4;
this.size.x=8*this.size.x/10;
this.size.y/=2;
this.pos.x=this.oriPos.x-this.size.x/2;
this.pos.y=this.oriPos.y-this.size.y/2
}.bind(this)
}).start()
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-replay-text").requires("game.entities.buttons.button-text").defines(function(){
EntityButtonReplayText=EntityButtonText.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/button-big-bg.png"),sheetX:1,sheetY:1
},checkAgainst:ig.Entity.TYPE.BOTH,textColor:"#FFFFFF",zIndex:2,bodyScale:0.01,text:_STRINGS.Game.ButtonReplay,textSize:25,init:function(b,c,d){
this.setSpriteSheet("idle");
this.setSize("idle");
this.currentAnim=this.idle=new ig.Animation(this.idleSheet,
0.1,[0]);
this.parent(b,c,d);
this.easeIn()
},update:function(){
this.parent();
!1!=this.ease&&this.setScale(this.bodyScale,this.bodyScale)
},clicked:function(){
!1==ig.game.easeButton&&(ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.button),this.ease=ig.game.easeButton=!0,this.tween({
bodyScale:0.8
},0.1,{
onComplete:function(){
this.tween({
bodyScale:1
},0.1,{
onComplete:function(){
this.doClick();
this.ease=ig.game.easeButton=!1
}.bind(this)
}).start()
}.bind(this)
}).start())
},doClick:function(){
ig.game.director.reloadLevel()
},
easeIn:function(){
this.tween({
bodyScale:1
},0.3,{
easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){
this.ease=!1;
this.offset.x=this.size.x/10;
this.offset.y=this.size.y/4;
this.size.x=8*this.size.x/10;
this.size.y/=2;
this.pos.x=this.oriPos.x-this.size.x/2;
this.pos.y=this.oriPos.y-this.size.y/2
}.bind(this)
}).start()
}
})
});
ig.baked=!0;

ig.module("game.entities.game.ico-mid").requires("game.entities.others.marketjs-entity").defines(function(){
EntityIcoMid=EntityMarketjsEntity.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/avatar-mid.png"),sheetX:8,sheetY:1
},zIndex:4,idle:[],isKill:!1,init:function(b,c,d){
this.setSpriteSheet("idle");
this.setSize("idle");
this.idle[0]=new ig.Animation(this.idleSheet,1,[0],!0);
this.idle[1]=new ig.Animation(this.idleSheet,1,[1],!0);
this.idle[2]=new ig.Animation(this.idleSheet,1,[2],
!0);
this.idle[3]=new ig.Animation(this.idleSheet,1,[3],!0);
this.idle[4]=new ig.Animation(this.idleSheet,1,[4],!0);
this.idle[5]=new ig.Animation(this.idleSheet,1,[5],!0);
this.idle[6]=new ig.Animation(this.idleSheet,1,[6],!0);
this.idle[7]=new ig.Animation(this.idleSheet,1,[7],!0);
this.parent(b,c,d);
this.setAnim(this.index)
},setAnim:function(b){
this.currentAnim=this.idle[b]
},update:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.game.board-table").requires("game.entities.others.marketjs-entity","game.entities.game.ico-mid").defines(function(){
EntityBoardTable=EntityMarketjsEntity.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/board-table.png"),sheetX:1,sheetY:1
},zIndex:2,alphaBG:0,init:function(b,c,d){
this.setSpriteSheet("idle");
this.setSize("idle");
this.currentAnim=this.idle=new ig.Animation(this.idleSheet,1,[0],!0);
this.parent(b,c,d)
},update:function(){
this.parent();
14<=ig.game.rounds&&
(!1==this.boardScoreIcoPlayer.isKill&&(this.boardScoreIcoPlayer.kill(),this.boardScoreIcoPlayer.isKill=!0),!1==this.boardScoreIcoCPU.isKill&&(this.boardScoreIcoCPU.kill(),this.boardScoreIcoCPU.isKill=!0))
},ready:function(){
this.parent();
this.boardScoreIcoPlayer=ig.game.spawnEntity(EntityIcoMid,this.pos.x+1*this.size.x/6,this.pos.y+47*this.size.y/64,{
horizontal:"center",zIndex:2.5,index:ig.game.playerAvatarIndex
});
this.boardScoreIcoCPU=ig.game.spawnEntity(EntityIcoMid,this.pos.x+1*this.size.x/6,this.pos.y+
8*this.size.y/64,{
horizontal:"center",zIndex:2.5,index:ig.game.cpuAvatarIndex
})
},resultAnim:function(){
this.tween({
alphaBG:1
},0.5,{
onComplete:function(){

}.bind(this)
}).start()
},draw:function(){
this.parent();
14>ig.game.rounds?(ig.system.context.font="14px asap",ig.system.context.fillStyle="#ffffff",ig.system.context.textAlign="center",ig.system.context.textBaseline="bottom",ig.system.context.fillText(_STRINGS.Game.Players[ig.game.cpuNameIndex],this.pos.x+1*this.size.x/6,this.pos.y+17*this.size.y/64),
ig.system.context.fillText(_STRINGS.Game.Players[0],this.pos.x+1*this.size.x/6,this.pos.y+56*this.size.y/64)):(ig.system.context.font="48px fowviel",ig.system.context.fillStyle="rgba(255,255,255,"+this.alphaBG+")",ig.system.context.textAlign="center",ig.system.context.textBaseline="top",ig.system.context.fillText(_STRINGS.Game.Result,this.pos.x+this.size.x/2,this.pos.y+this.size.y/8),ig.system.context.font="20px asap",ig.system.context.fillStyle="rgba(255,255,255,"+this.alphaBG+")",ig.system.context.textAlign=
"center",ig.system.context.textBaseline="middle",ig.system.context.fillText(_STRINGS.Game.Players[0],this.pos.x+2*this.size.x/6,this.pos.y+14*this.size.y/30),ig.system.context.fillText(_STRINGS.Game.Players[ig.game.cpuNameIndex],this.pos.x+4*this.size.x/6,this.pos.y+14*this.size.y/30))
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-number").requires("game.entities.buttons.button").defines(function(){
EntityButtonNumber=EntityButton.extend({
zIndex:3,size:{
x:20,y:20
},number:0,selected:!1,alphaBG:0,showNumber:!1,isEnabled:!0,isDisabled:!1,init:function(b,c,d){
this.parent(b,c,d)
},update:function(){
this.parent()
},clicked:function(){
this.showBG=!0;
!1==ig.game.easeButton&&0<ig.game.rounds&&(!1==this.selected&&!0==this.isEnabled&&0<ig.game.rolls&&!1==this.isDisabled&&!0==ig.game.playerTurn)&&(ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.button),
ig.game.easeButton=!0,0<this.number||!0==this.showZero?this.tween({
alphaBG:1
},0.5,{
onComplete:function(){
this.tween({
alphaBG:0
},0.5,{
onComplete:function(){
this.doClick();
if(!0==ig.game.tutorialMode&&null!=ig.game.controller.popUpTutorial)switch(ig.game.controller.popUpTutorial.index){
case 6:ig.game.controller.scorePlayer[12].isDisabled=!0,ig.game.controller.popUpTutorial.hand.kill()
}
}.bind(this)
}).start()
}.bind(this)
}).start():(ig.game.controller.popUpZeroCheck=ig.game.spawnEntity(EntityPopUpZero,
ig.game.controller.boardTable.pos.x+ig.game.controller.boardTable.size.x/2,ig.game.controller.boardTable.pos.y+ig.game.controller.boardTable.size.y/2,{
horizontal:"center",vertical:"center",buttonNumber:this
}),this.showZero=!0,ig.game.easeButton=!1))
},cpuClicked:function(){
this.showBG=!0;
0<ig.game.rounds&&!1==this.selected&&(!0==this.isEnabled&&0<ig.game.rolls&&!1==this.isDisabled)&&(ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.button),ig.game.easeButton=!0,this.tween({
alphaBG:1
},
0.5,{
onComplete:function(){
this.tween({
alphaBG:0
},0.5,{
onComplete:function(){
ig.game.easeButton=!0;
this.doClick();
if(!0==ig.game.tutorialMode&&null!=ig.game.controller.popUpTutorial)switch(ig.game.controller.popUpTutorial.index){
case 6:ig.game.controller.popUpTutorial.isKill=!0
}
}.bind(this)
}).start()
}.bind(this)
}).start())
},doClick:function(){
this.selected=!0;
ig.game.rolls=0;
if(ig.game.playerTurn){
this.doClickExtended(ig.game.controller.scorePlayer,ig.game.controller.diceBoardPlayer);
for(var b=!1,
c=0;
c<ig.game.controller.dices.length;
c++)if(!0==ig.game.controller.dices[c].keep){
b=!0;
break
}ig.game.cpuRolls[0]=!0;
if(!0==b){
this.tween({

},0.9,{
onComplete:function(){
ig.game.cpuRolls[0]=!1
}.bind(this)
}).start();
for(c=0;
c<ig.game.controller.diceBoardPlayer.length;
c++)null!=ig.game.controller.diceBoardPlayer[c].index&&ig.game.controller.diceBoardPlayer[c].unkeep()
}else this.tween({

},0.5,{
onComplete:function(){
ig.game.cpuRolls[0]=!1;
ig.game.easeButton=!1
}.bind(this)
}).start();
ig.game.playerTurn=!1
}else{
this.doClickExtended(ig.game.controller.scoreCPU,
ig.game.controller.diceBoardCPU);
b=!1;
for(c=0;
c<ig.game.controller.dices.length;
c++)if(!0==ig.game.controller.dices[c].keep){
b=!0;
break
}if(!0==b)for(c=0;
c<ig.game.controller.diceBoardCPU.length;
c++)null!=ig.game.controller.diceBoardCPU[c].index&&ig.game.controller.diceBoardCPU[c].unkeep();
else ig.game.easeButton=!1;
ig.game.playerTurn=!0;
ig.game.rounds++;
ig.game.cpuRolls=[!1,!1,!1];
ig.game.cpuBtnRollClicks=[!1,!1,!1];
ig.game.cpuSwitchDices=[!1,!1,!1]
}
},doClickExtended:function(b){
for(var c=0;
c<b.length;
c++)b[c].setNumber(0),
b[c].showNumber=!1,b[c].showZero=!1;
for(var d=!0,e=0,c=0;
6>c;
c++){
if(!1==b[c].selected){
d=!1;
break
}e+=b[c].number
}!0==d&&(b[6].number=e,b[6].selected=!0,b[7].number=63<=e?35:0,b[7].selected=!0)
},setNumber:function(b){
!1==this.selected&&(this.number=b,this.showNumber=!0)
},draw:function(){
this.parent();
if(!0==this.selected)ig.system.context.font="12px asap",ig.system.context.fillStyle="#003366",ig.system.context.textAlign="center",ig.system.context.textBaseline="middle",ig.system.context.fillText(this.number,
this.pos.x+this.size.x/2,this.pos.y+this.size.y/2);
else if(!0==this.showNumber&&0<this.number||!0==this.showZero)0<this.alphaBG?(ig.system.context.fillStyle="rgba(255,0,0,"+this.alphaBG+")",ig.system.context.fillRect(this.pos.x,this.pos.y,this.size.x,this.size.y),ig.system.context.fillStyle="#003366"):ig.system.context.fillStyle="#FF0000",ig.system.context.font="12px asap",ig.system.context.textAlign="center",ig.system.context.textBaseline="middle",ig.system.context.fillText(this.number,this.pos.x+
this.size.x/2,this.pos.y+this.size.y/2)
}
})
});
ig.baked=!0;

ig.module("game.entities.game.ico-small").requires("game.entities.others.marketjs-entity").defines(function(){
EntityIcoSmall=EntityMarketjsEntity.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/avatar-small.png"),sheetX:8,sheetY:1
},zIndex:4,idle:[],isKill:!1,init:function(b,c,d){
this.setSpriteSheet("idle");
this.setSize("idle");
this.idle[0]=new ig.Animation(this.idleSheet,1,[0],!0);
this.idle[1]=new ig.Animation(this.idleSheet,1,[1],!0);
this.idle[2]=new ig.Animation(this.idleSheet,
1,[2],!0);
this.idle[3]=new ig.Animation(this.idleSheet,1,[3],!0);
this.idle[4]=new ig.Animation(this.idleSheet,1,[4],!0);
this.idle[5]=new ig.Animation(this.idleSheet,1,[5],!0);
this.idle[6]=new ig.Animation(this.idleSheet,1,[6],!0);
this.idle[7]=new ig.Animation(this.idleSheet,1,[7],!0);
this.parent(b,c,d);
this.setAnim(this.index)
},setAnim:function(b){
this.currentAnim=this.idle[b]
},update:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.game.board-score").requires("game.entities.others.marketjs-entity","game.entities.buttons.button-number","game.entities.game.ico-small").defines(function(){
EntityBoardScore=EntityMarketjsEntity.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/board-score-bg.png"),sheetX:1,sheetY:1
},zIndex:2,alphaBG:0,index:0,init:function(b,c,d){
this.setSpriteSheet("idle");
this.setSize("idle");
this.currentAnim=this.idle=new ig.Animation(this.idleSheet,1,[0],!0);
this.parent(b,
c,d)
},ready:function(){
this.parent();
this.boardScoreIcoPlayer=ig.game.spawnEntity(EntityIcoSmall,this.pos.x+this.size.x-3*this.size.x/7+1.5*this.size.x/7/2,this.pos.y+0.4*this.size.y/20,{
horizontal:"center",vertical:"top",index:ig.game.playerAvatarIndex
});
this.boardScoreIcoCPU=ig.game.spawnEntity(EntityIcoSmall,this.pos.x+this.size.x-1.5*this.size.x/7+1.5*this.size.x/7/2,this.pos.y+0.4*this.size.y/20,{
horizontal:"center",vertical:"top",index:ig.game.cpuAvatarIndex
})
},update:function(){
this.parent()
},
resultAnim:function(b,c){
15>this.index&&ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.ping);
this.tween({
alphaBG:1
},0.7,{
onComplete:function(){
b[15].number+=b[this.index].number;
c[15].number+=c[this.index].number;
this.alphaBG=0;
5==this.index?this.index+=2:this.index++;
if(15>this.index)this.resultAnim(b,c);
else{
ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.result);
if(ig.game.controller.scoreCPU[15].number>ig.game.controller.scorePlayer[15].number){
ig.game.controller.resultIcoCPU.winAnim();

var d=_STRINGS.Game.YouLose
}else ig.game.controller.scoreCPU[15].number<ig.game.controller.scorePlayer[15].number?(ig.game.controller.resultIcoPlayer.winAnim(),d=null):d=_STRINGS.Game.Draw;
ig.game.controller.resultText=ig.game.spawnEntity(EntityResultText,ig.game.controller.boardTable.pos.x+1*ig.game.controller.boardTable.size.x/2,ig.game.controller.boardTable.pos.y+5.6*ig.game.controller.boardTable.size.y/8,{
horizontal:"center",vertical:"center",zIndex:3,text:d
});
ig.game.controller.buttonHomeText=
ig.game.spawnEntity(EntityButtonHomeText,ig.game.controller.boardTable.pos.x+2*ig.game.controller.boardTable.size.x/6,ig.game.controller.boardTable.pos.y+6.7*ig.game.controller.boardTable.size.y/8,{
horizontal:"center",vertical:"center",zIndex:3
});
ig.game.controller.buttonReplayText=ig.game.spawnEntity(EntityButtonReplayText,ig.game.controller.boardTable.pos.x+4*ig.game.controller.boardTable.size.x/6,ig.game.controller.boardTable.pos.y+6.7*ig.game.controller.boardTable.size.y/8,{
horizontal:"center",
vertical:"center",zIndex:3
})
}
}.bind(this)
}).start()
},draw:function(){
this.parent();
ig.system.context.font="12px asap";
ig.system.context.fillStyle="#ffffff";
ig.system.context.textAlign="center";
ig.system.context.textBaseline="bottom";
ig.system.context.fillText(_STRINGS.Game.Players[0],this.pos.x+this.size.x-3*this.size.x/7+1.5*this.size.x/7/2,this.pos.y+2.6*this.size.y/20);
ig.system.context.fillText(_STRINGS.Game.Players[ig.game.cpuNameIndex],this.pos.x+this.size.x-1.5*this.size.x/7+1.5*this.size.x/
7/2,this.pos.y+2.6*this.size.y/20);
ig.system.context.fillStyle="rgba(102,204,153,"+this.alphaBG+")";
ig.system.context.fillRect(this.pos.x+2,this.pos.y+this.size.y*(3+this.index)/20,this.size.x-3,this.size.y/20);
if(!0==ig.game.tutorialMode&&null!=ig.game.controller.popUpTutorial&&!1==ig.game.controller.popUpTutorial.hideFillRect)switch(ig.game.controller.popUpTutorial.index){
case 2:ig.system.context.fillStyle="rgba(102,204,153,1)";
ig.system.context.fillRect(this.pos.x+2,this.pos.y+6*this.size.y/20,
this.size.x-3,this.size.y/20);
break;
case 4:ig.system.context.fillStyle="rgba(102,204,153,1)";
ig.system.context.fillRect(this.pos.x+2,this.pos.y+14*this.size.y/20,this.size.x-3,this.size.y/20);
break;
case 6:ig.system.context.fillStyle="rgba(102,204,153,1)";
ig.system.context.fillRect(this.pos.x+2,this.pos.y+15*this.size.y/20,this.size.x-3,this.size.y/20);
break;
case 8:ig.system.context.fillStyle="rgba(102,204,153,1)";
ig.system.context.fillRect(this.pos.x+2,this.pos.y+3*this.size.y/20,this.size.x-3,6*
this.size.y/20);
break;
case 9:ig.system.context.fillStyle="rgba(102,204,153,1)";
ig.system.context.fillRect(this.pos.x+2,this.pos.y+9*this.size.y/20,this.size.x-3,1*this.size.y/20);
break;
case 10:ig.system.context.fillStyle="rgba(102,204,153,1)";
ig.system.context.fillRect(this.pos.x+2,this.pos.y+10*this.size.y/20,this.size.x-3,1*this.size.y/20);
break;
case 11:ig.system.context.fillStyle="rgba(102,204,153,1)";
ig.system.context.fillRect(this.pos.x+2,this.pos.y+11*this.size.y/20,this.size.x-3,this.size.y/
20);
break;
case 12:ig.system.context.fillStyle="rgba(102,204,153,1)";
ig.system.context.fillRect(this.pos.x+2,this.pos.y+12*this.size.y/20,this.size.x-3,this.size.y/20);
break;
case 13:ig.system.context.fillStyle="rgba(102,204,153,1)";
ig.system.context.fillRect(this.pos.x+2,this.pos.y+13*this.size.y/20,this.size.x-3,this.size.y/20);
break;
case 14:ig.system.context.fillStyle="rgba(102,204,153,1)";
ig.system.context.fillRect(this.pos.x+2,this.pos.y+14*this.size.y/20,this.size.x-3,this.size.y/20);
break;
case 15:ig.system.context.fillStyle=
"rgba(102,204,153,1)";
ig.system.context.fillRect(this.pos.x+2,this.pos.y+15*this.size.y/20,this.size.x-3,this.size.y/20);
break;
case 16:ig.system.context.fillStyle="rgba(102,204,153,1)";
ig.system.context.fillRect(this.pos.x+2,this.pos.y+16*this.size.y/20,this.size.x-3,this.size.y/20);
break;
case 17:ig.system.context.fillStyle="rgba(102,204,153,1)";
ig.system.context.fillRect(this.pos.x+2,this.pos.y+17*this.size.y/20,this.size.x-3,this.size.y/20);
break;
case 18:ig.system.context.fillStyle="rgba(102,204,153,1)",
ig.system.context.fillRect(this.pos.x+2,this.pos.y+18.25*this.size.y/20,this.size.x-3,1.5*this.size.y/20)
}ig.system.context.fillStyle="#003366";
ig.system.context.textAlign="left";
ig.system.context.textBaseline="middle";
for(var b=0;
16>b;
b++)15==b?(ig.system.context.font="16px asap",ig.system.context.fillText(_STRINGS.Game.BoardScoreText[b],this.pos.x+0.5*this.size.y/20,this.pos.y+this.size.y*(4+b)/20)):(ig.system.context.font="12px asap",ig.system.context.fillText(_STRINGS.Game.BoardScoreText[b],this.pos.x+
0.5*this.size.y/20,this.pos.y+this.size.y*(3.5+b)/20));
ig.system.context.fillStyle="#699fb7";
ig.system.context.fillRect(this.pos.x+4*this.size.x/7,this.pos.y,1,this.size.y-1);
ig.system.context.fillRect(this.pos.x+5.5*this.size.x/7,this.pos.y,1,this.size.y-1);
for(b=0;
15>b;
b++)5==b||7==b||14==b?ig.system.context.fillRect(this.pos.x+2,this.pos.y+this.size.y*(4+b)/20-1,this.size.x-3,2):ig.system.context.fillRect(this.pos.x+2,this.pos.y+this.size.y*(4+b)/20,this.size.x-3,1)
}
})
});
ig.baked=!0;

ig.module("game.entities.game.dice-cup").requires("game.entities.others.marketjs-entity").defines(function(){
EntityDiceCup=EntityMarketjsEntity.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/dice-cup.png"),sheetX:1,sheetY:1
},zIndex:5,numOfShakes:0,idlePosX:null,shaking:!1,afterShaking:!1,init:function(b,c,d){
this.setSpriteSheet("idle");
this.setSize("idle");
this.currentAnim=this.idle=new ig.Animation(this.idleSheet,0.1,[0]);
this.parent(b,c,d);
this.idlePosX=this.pos.x;
this.idlePosY=
this.pos.y;
this.diceCupBg=ig.game.spawnEntity(EntityDiceCupBg,this.pos.x,this.pos.y)
},update:function(){
this.parent();
this.diceCupBg.pos.x=this.pos.x;
this.diceCupBg.pos.y=this.pos.y;
this.diceCupBg.currentAnim.angle=this.currentAnim.angle
},easeShaking:function(){
0==this.numOfShakes&&ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.shaking);
this.shaking=!0;
if(9>this.numOfShakes)this.tween({
currentAnim:{
angle:this.toRadian(0==this.numOfShakes%2?-30:30)
}
},0.1,{
easing:ig.Tween.Easing.Linear.EaseNone,
onComplete:function(){
this.numOfShakes++;
this.easeShaking()
}.bind(this)
}).start();
else{
if(!0==ig.game.controller.firstRoll){
ig.game.controller.firstRoll=!1;
ig.game.rounds++;
for(var b=0;
5>b;
b++)ig.game.controller.dices[b]=ig.game.spawnEntity(EntityDice,ig.game.controller.boardTable.pos.x+ig.game.controller.boardTable.size.x*ig.game.controller.dicesPos[b].x/10,ig.game.controller.boardTable.pos.y+ig.game.controller.boardTable.size.y*ig.game.controller.dicesPos[b].y/10,{
horizontal:"center",vertical:"center",
index:b
}),ig.game.controller.dices[b].pos.x=ig.game.controller.diceCup.pos.x+ig.game.controller.diceCup.size.x/3-ig.game.controller.dices[b].size.x/2,ig.game.controller.dices[b].pos.y=ig.game.controller.diceCup.pos.y+ig.game.controller.diceCup.size.y/3-ig.game.controller.dices[b].size.y/2
}for(b=0;
5>b;
b++)!1==ig.game.controller.dices[b].keep&&ig.game.controller.dices[b].roll();
if(!0==ig.game.tutorialMode)switch(ig.game.controller.popUpTutorial.index){
case 1:ig.game.controller.dices[0].randomNumber=
4;
ig.game.controller.dices[1].randomNumber=3;
ig.game.controller.dices[2].randomNumber=4;
ig.game.controller.dices[3].randomNumber=6;
ig.game.controller.dices[4].randomNumber=1;
break;
case 3:ig.game.controller.dices[0].randomNumber=4;
ig.game.controller.dices[1].randomNumber=1;
ig.game.controller.dices[2].randomNumber=4;
ig.game.controller.dices[3].randomNumber=2;
ig.game.controller.dices[4].randomNumber=3;
break;
case 5:ig.game.controller.dices[0].randomNumber=4,ig.game.controller.dices[1].randomNumber=1,
ig.game.controller.dices[2].randomNumber=5,ig.game.controller.dices[3].randomNumber=2,ig.game.controller.dices[4].randomNumber=3
}this.tween({
pos:{
x:this.idlePosX-this.size.x/8,y:this.idlePosY-this.size.x/8
}
},0.15,{
easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){
this.tween({
pos:{
x:this.idlePosX,y:this.idlePosY
}
},0.15,{
easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){
ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.throw);
this.tween({
currentAnim:{
angle:this.toRadian(0)
}
},
0.1,{
easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){
ig.game.controller.setNumber();
!1==ig.game.playerTurn&&this.tween({

},0.5,{
onComplete:function(){
for(var b=0;
b<ig.game.cpuRolls.length;
b++)if(!1==ig.game.cpuRolls[b]){
ig.game.cpuRolls[b]=!0;
break
}ig.game.controller.cpuSwitchDices()
}.bind(this)
}).start();
if(!0==ig.game.tutorialMode)switch(ig.game.controller.popUpTutorial.index){
case 1:ig.game.controller.buttonRoll.isDisabled=!0;
ig.game.controller.popUpTutorial.isKill=!0;
break;
case 3:ig.game.controller.buttonRoll.isDisabled=
!0;
ig.game.controller.popUpTutorial.isKill=!0;
break;
case 5:ig.game.controller.buttonRoll.isDisabled=!0,ig.game.controller.popUpTutorial.isKill=!0
}this.shaking=ig.game.easeButton=!1
}.bind(this)
}).start()
}.bind(this)
}).start()
}.bind(this)
}).start()
}
},beforeShakingAnim:function(){
this.shaking=ig.game.easeButton=!0;
this.tween({
currentAnim:{
angle:this.toRadian(-30)
}
},0.1,{
easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){
this.tween({

},0.2,{
onComplete:function(){
this.numOfShakes=0;
this.easeShaking()
}.bind(this)
}).start()
}.bind(this)
}).start()
},
toRadian:function(b){
return b*Math.PI/180
},kill:function(){
this.parent();
this.diceCupBg.kill()
}
});
EntityDiceCupBg=EntityMarketjsEntity.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/dice-cup-bg.png"),sheetX:1,sheetY:1
},zIndex:3,numOfShakes:0,idlePosX:null,shaking:!1,afterShaking:!1,init:function(b,c,d){
this.setSpriteSheet("idle");
this.setSize("idle");
this.currentAnim=this.idle=new ig.Animation(this.idleSheet,0.1,[0]);
this.parent(b,c,d);
this.idlePosX=this.pos.x;
this.idlePosY=this.pos.y
}
})
});

ig.baked=!0;

ig.module("game.entities.game.dice").requires("game.entities.buttons.button").defines(function(){
EntityDice=EntityButton.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/dice.png"),sheetX:12,sheetY:1
},zIndex:4,bodyScale:0.01,dice:[],randomNumber:5,keep:!1,rolling:!1,isEnabled:!0,isDisabled:!1,init:function(b,c,d){
this.setSpriteSheet("idle");
this.setSize("idle");
this.dice[0]=new ig.Animation(this.idleSheet,1,[0]);
this.dice[1]=new ig.Animation(this.idleSheet,1,[1]);
this.dice[2]=new ig.Animation(this.idleSheet,
1,[2]);
this.dice[3]=new ig.Animation(this.idleSheet,1,[3]);
this.dice[4]=new ig.Animation(this.idleSheet,1,[4]);
this.dice[5]=new ig.Animation(this.idleSheet,1,[5]);
this.dice[6]=new ig.Animation(this.idleSheet,1,[6]);
this.dice[7]=new ig.Animation(this.idleSheet,1,[7]);
this.dice[8]=new ig.Animation(this.idleSheet,1,[8]);
this.dice[9]=new ig.Animation(this.idleSheet,1,[9]);
this.dice[10]=new ig.Animation(this.idleSheet,1,[10]);
this.dice[11]=new ig.Animation(this.idleSheet,1,[11]);
this.dice[12]=new ig.Animation(this.idleSheet,
1,[12]);
this.parent(b,c,d);
this.offset.x=1*this.size.x/5;
this.offset.y=1*this.size.y/10;
this.size.x=3*this.size.x/5;
this.size.y=3*this.size.y/5;
this.pos.x=this.oriPos.x-this.size.x/2;
this.pos.y=this.oriPos.y-this.size.y/2
},update:function(){
this.parent()
},clicked:function(){
if(!1==ig.game.easeButton&&0<ig.game.rolls&&!0==this.isEnabled&&!1==this.isDisabled&&!0==ig.game.playerTurn&&!1==this.keep&&!0==ig.game.playerTurn){
if(!0==ig.game.tutorialMode&&null!=ig.game.controller.popUpTutorial)switch(ig.game.controller.popUpTutorial.index){
case 2:0==
this.index?(ig.game.controller.dices[0].isDisabled=!0,ig.game.controller.dices[2].isDisabled=!1,ig.game.controller.popUpTutorial.hand.kill(),ig.game.controller.popUpTutorial.hand=ig.game.spawnEntity(EntityHand,ig.game.controller.dices[2].pos.x+ig.game.controller.dices[3].size.x/2,ig.game.controller.dices[2].pos.y+1.5*ig.game.controller.dices[3].size.y,{
horizontal:"center",vertical:"center",bodyScale:0.5
})):2==this.index&&(ig.game.controller.dices[2].isDisabled=!0,ig.game.controller.popUpTutorial.hand.kill(),
ig.game.controller.popUpTutorial.isKill=!0);
break;
case 4:1==this.index?(ig.game.controller.dices[1].isDisabled=!0,ig.game.controller.dices[3].isDisabled=!1,ig.game.controller.popUpTutorial.hand.kill(),ig.game.controller.popUpTutorial.hand=ig.game.spawnEntity(EntityHand,ig.game.controller.dices[3].pos.x+ig.game.controller.dices[3].size.x/2,ig.game.controller.dices[3].pos.y+1.5*ig.game.controller.dices[3].size.y,{
horizontal:"center",vertical:"center",bodyScale:0.5
})):3==this.index?(ig.game.controller.dices[3].isDisabled=
!0,ig.game.controller.dices[4].isDisabled=!1,ig.game.controller.popUpTutorial.hand.kill(),ig.game.controller.popUpTutorial.hand=ig.game.spawnEntity(EntityHand,ig.game.controller.dices[4].pos.x+ig.game.controller.dices[4].size.x/2,ig.game.controller.dices[4].pos.y+1.5*ig.game.controller.dices[4].size.y,{
horizontal:"center",vertical:"center",bodyScale:0.5
})):4==this.index&&(ig.game.controller.dices[4].isDisabled=!0,ig.game.controller.popUpTutorial.hand.kill(),ig.game.controller.popUpTutorial.isKill=
!0)
}ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.dice);
this.ease=ig.game.easeButton=!0;
this.doClick();
this.ease=!1
}
},cpuClick:function(){
ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.dice);
!1==this.keep&&this.doClick()
},doClick:function(){
this.keep=!0;
if(!0==ig.game.playerTurn)for(var b=0;
b<ig.game.controller.diceBoardPlayer.length;
b++){
if(0==ig.game.controller.diceBoardPlayer[b].number){
this.keepAnim(ig.game.controller.diceBoardPlayer[b]);
break
}
}else for(b=
0;
b<ig.game.controller.diceBoardCPU.length;
b++)if(0==ig.game.controller.diceBoardCPU[b].number){
this.keepAnim(ig.game.controller.diceBoardCPU[b]);
break
}
},roll:function(){
this.randomNumber=Math.floor(6*Math.random()+1);
this.setAnim(this.randomNumber);
this.rolling=!0;
this.rollingAnim();
this.tween({
pos:{
x:this.oriPos.x-this.size.x/2,y:this.oriPos.y-this.size.y/2
}
},0.3,{
onComplete:function(){
this.rolling=!1
}.bind(this)
}).start()
},rollingAnim:function(){
this.tween({

},0.04,{
onComplete:function(){
var b=
Math.floor(6*Math.random()+1);
this.setAnim(b);
!0==this.rolling?this.rollingAnim():this.setAnim(this.randomNumber)
}.bind(this)
}).start()
},setAnim:function(b){
this.currentAnim=1==Math.floor(2*Math.random()+1)?this.dice[b-1]:this.dice[b+5]
},keepAnim:function(b){
this.zIndex++;
this.tween({
pos:{
x:b.oriPos.x-this.size.x/2,y:b.oriPos.y-this.size.y/2
}
},0.4,{
easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){
this.currentAnim=this.dice[12];
this.pos.x=this.oriPos.x-this.size.x/2;
this.pos.y=this.oriPos.y-
this.size.y/2;
this.zIndex--;
b.index=this.index;
b.number=this.randomNumber;
b.currentAnim=b.dices[this.randomNumber];
ig.game.easeButton=!1
}.bind(this)
}).start()
},unkeepAnim:function(b){
this.setAnim(b.number);
this.keep=!1;
this.pos.x=b.oriPos.x-this.size.x/2;
this.pos.y=b.oriPos.y-this.size.y/2;
this.zIndex++;
this.tween({
pos:{
x:this.oriPos.x-this.size.x/2,y:this.oriPos.y-this.size.y/2
}
},0.4,{
easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){
this.zIndex--;
ig.game.easeButton=!1
}.bind(this)
}).start()
},
beforeShakingAnim:function(b,c){
this.tween({
pos:{
x:b,y:c
}
},0.3,{
easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){
this.currentAnim=this.dice[12]
}.bind(this)
}).start()
}
})
});
ig.baked=!0;

ig.module("game.entities.game.board-dice").requires("game.entities.buttons.button").defines(function(){
EntityBoardDice=EntityButton.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/board-dice.png"),sheetX:7,sheetY:1
},zIndex:3,bodyScale:0.01,dices:[],index:null,number:null,isEnabled:!0,isDisabled:!1,i:null,init:function(b,c,d){
this.setSpriteSheet("idle");
this.setSize("idle");
for(var e=0;
7>e;
e++)this.dices[e]=new ig.Animation(this.idleSheet,1,[e],!0);
this.currentAnim=this.dices[0];

this.number=0;
this.parent(b,c,d)
},update:function(){
this.parent()
},clicked:function(){
if(!1==ig.game.easeButton&&0<ig.game.rolls&&4>ig.game.rolls&&!0==this.isEnabled&&0<this.number&&!1==this.isDisabled&&!0==ig.game.playerTurn){
if(!0==ig.game.tutorialMode&&null!=ig.game.controller.popUpTutorial)switch(ig.game.controller.popUpTutorial.index){
case 4:2==this.index&&(ig.game.controller.diceBoardPlayer[1].isDisabled=!0,ig.game.controller.dices[1].isDisabled=!1,ig.game.controller.popUpTutorial.hand.kill(),
ig.game.controller.popUpTutorial.hand=ig.game.spawnEntity(EntityHand,ig.game.controller.dices[1].pos.x+ig.game.controller.dices[1].size.x/2,ig.game.controller.dices[1].pos.y+1.5*ig.game.controller.dices[1].size.y,{
horizontal:"center",vertical:"center",bodyScale:0.5
}))
}ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.dice);
this.ease=ig.game.easeButton=!0;
this.doClick();
this.ease=!1
}
},cpuClick:function(){
!1==ig.game.playerTurn&&(ig.game.easeButton=!0,ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.dice),
this.doClick())
},doClick:function(){
null!=this.index&&(this.unkeep(),this.diceBoardSort(ig.game.controller.diceBoardPlayer))
},diceBoardSort:function(b){
for(var c=this.i+1;
c<b.length;
c++)if(null!=b[c].index){
var d=ig.game.spawnEntity(EntityBoardDice,b[c].pos.x,b[c].pos.y,{
zIndex:4
});
d.sortAnim(b[c-1].pos.x,b[c-1].pos.y);
d.currentAnim=d.dices[b[c].number];
b[c].currentAnim=b[c].dices[0];
b[c].sort=!0
}4!=this.i&&0<b[this.i+1].number&&this.tween({

},0.2,{
onComplete:function(){
for(var c=this.i+1;
5>c;
c++)!0==
b[c].sort&&(b[c-1].index=b[c].index,b[c-1].number=b[c].number,b[c-1].currentAnim=b[c-1].dices[b[c].number],b[c].index=null,b[c].number=0,b[c].currentAnim=b[c].dices[0],b[c].sort=!1)
}.bind(this)
}).start()
},unkeep:function(){
ig.game.controller.dices[this.index].unkeepAnim(this);
this.index=null;
this.number=0;
this.currentAnim=this.dices[0]
},sortAnim:function(b,c){
this.tween({
pos:{
x:b,y:c
}
},0.2,{
easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){
this.kill()
}.bind(this)
}).start()
}
})
});

ig.baked=!0;

ig.module("game.entities.game.bg-score-result").requires("game.entities.others.marketjs-entity").defines(function(){
EntityBgScoreResult=EntityMarketjsEntity.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/bg-score-result.png"),sheetX:1,sheetY:1
},zIndex:3,alphaBG:0,number:0,init:function(b,c,d){
this.setSpriteSheet("idle");
this.setSize("idle");
this.currentAnim=this.idle=new ig.Animation(this.idleSheet,1,[0],!0);
this.currentAnim.alpha=0;
this.parent(b,c,d);
this.resultAnim()
},update:function(){
this.parent()
},
ready:function(){
this.parent()
},resultAnim:function(){
this.tween({
currentAnim:{
alpha:1
}
},0.5,{
onComplete:function(){
this.showNumber=!0
}.bind(this)
}).start()
},draw:function(){
this.parent();
!0==this.showNumber&&(ig.system.context.font="28px asap",ig.system.context.fillStyle="#003366",ig.system.context.textAlign="center",ig.system.context.textBaseline="middle",ig.system.context.fillText(this.number,this.pos.x+this.size.x/2,this.pos.y+this.size.y/2))
}
})
});
ig.baked=!0;

ig.module("game.entities.game.result-ico").requires("game.entities.others.marketjs-entity").defines(function(){
EntityResultIco=EntityMarketjsEntity.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/avatar-big.png"),sheetX:8,sheetY:1
},zIndex:4,idle:[],init:function(b,c,d){
this.setSpriteSheet("idle");
this.setSize("idle");
this.idle[0]=new ig.Animation(this.idleSheet,1,[0],!0);
this.idle[1]=new ig.Animation(this.idleSheet,1,[1],!0);
this.idle[2]=new ig.Animation(this.idleSheet,1,[2],!0);

this.idle[3]=new ig.Animation(this.idleSheet,1,[3],!0);
this.idle[4]=new ig.Animation(this.idleSheet,1,[4],!0);
this.idle[5]=new ig.Animation(this.idleSheet,1,[5],!0);
this.idle[6]=new ig.Animation(this.idleSheet,1,[6],!0);
this.idle[7]=new ig.Animation(this.idleSheet,1,[7],!0);
this.idle[8]=new ig.Animation(this.idleSheet,1,[8],!0);
this.parent(b,c,d);
this.setAnim(this.index);
this.currentAnim.alpha=0;
this.resultAnim()
},setAnim:function(b){
this.currentAnim=this.idle[b]
},resultAnim:function(){
this.tween({
currentAnim:{
alpha:1
}
},
0.5,{
onComplete:function(){

}.bind(this)
}).start()
},winAnim:function(){
this.resultIcoBg=ig.game.spawnEntity(EntityResultIcoBg,this.oriPos.x,this.oriPos.y,{
horizontal:"center",vertical:"center"
})
}
});
EntityResultIcoBg=EntityMarketjsEntity.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/avatar-big-bg.png"),sheetX:1,sheetY:1
},zIndex:3,init:function(b,c,d){
this.setSpriteSheet("idle");
this.setSize("idle");
this.currentAnim=this.idle=new ig.Animation(this.idleSheet,1,[0],!0);
this.currentAnim.alpha=
0;
this.parent(b,c,d);
this.resultAnim()
},update:function(){
this.parent()
},ready:function(){
this.parent()
},resultAnim:function(){
this.tween({
currentAnim:{
alpha:1
}
},0.5,{
onComplete:function(){
this.tween({
currentAnim:{
alpha:0.1
}
},0.5,{
onComplete:function(){
this.resultAnim()
}.bind(this)
}).start()
}.bind(this)
}).start()
}
})
});
ig.baked=!0;

ig.module("game.entities.game.result-text").requires("game.entities.others.marketjs-entity").defines(function(){
EntityResultText=EntityMarketjsEntity.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/win-text.png"),sheetX:1,sheetY:1
},zIndex:3,alphaBG:0,textSize:0,init:function(b,c,d){
this.setSpriteSheet("idle");
this.setSize("idle");
this.currentAnim=this.idle=new ig.Animation(this.idleSheet,1,[0],!0);
this.currentAnim.alpha=0;
this.parent(b,c,d);
null==this.text?(this.resultAnim(!0),
this.text=""):this.resultAnim(!1)
},update:function(){
this.parent()
},ready:function(){
this.parent()
},resultAnim:function(b){
b?this.tween({
currentAnim:{
alpha:1
}
},0.5,{
onComplete:function(){

}.bind(this)
}).start():this.tween({
textSize:40
},0.5,{
onComplete:function(){

}.bind(this)
}).start()
},draw:function(){
this.parent();
ig.system.context.font=this.textSize+"px fowviel";
ig.system.context.fillStyle="#ffffff";
ig.system.context.textAlign="center";
ig.system.context.textBaseline="middle";
ig.system.context.fillText(this.text,
this.pos.x+this.size.x/2,this.pos.y+this.size.y/2)
}
})
});
ig.baked=!0;

ig.module("game.entities.game.pop-up-zero").requires("game.entities.others.marketjs-entity","game.entities.buttons.button-text").defines(function(){
EntityPopUpZero=EntityMarketjsEntity.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/bg-pop-up.png"),sheetX:1,sheetY:1
},zIndex:11,alpha:0,init:function(b,c,d){
this.setSpriteSheet("idle");
this.setSize("idle");
this.currentAnim=this.idle=new ig.Animation(this.idleSheet,1,[0],!0);
this.currentAnim.alpha=0;
this.parent(b,c,d);
this.easeIn();

this.buttonYes=ig.game.spawnEntity(EntityButtonYes,this.pos.x+1*this.size.x/3,this.pos.y+3.3*this.size.y/5,{
horizontal:"center",vertical:"center"
});
this.buttonCancel=ig.game.spawnEntity(EntityButtonCancel,this.pos.x+2*this.size.x/3,this.pos.y+3.3*this.size.y/5,{
horizontal:"center",vertical:"center"
});
ig.game.controller.buttonRoll.isDisabled=!0;
for(b=0;
16>b;
b++)ig.game.controller.scoreCPU[b].isDisabled=!0,ig.game.controller.scorePlayer[b].isDisabled=!0;
for(b=0;
5>b;
b++)ig.game.controller.diceBoardCPU[b].isDisabled=
!0,ig.game.controller.diceBoardPlayer[b].isDisabled=!0,ig.game.controller.dices[b].isDisabled=!0
},easeIn:function(){
this.tween({
currentAnim:{
alpha:1
},alpha:1
},0.2,{
onComplete:function(){

}.bind(this)
}).start()
},draw:function(){
this.parent();
ig.system.context.font="32px fowviel";
ig.system.context.fillStyle="rgba(0,51,102,"+this.alpha+")";
ig.system.context.textAlign="center";
ig.system.context.textBaseline="top";
ig.system.context.fillText(_STRINGS.Game.ZeroNumberCheck,this.pos.x+this.size.x/2,this.pos.y+
this.size.y/4)
},kill:function(){
this.parent();
ig.game.controller.buttonRoll.isDisabled=!1;
for(var b=0;
16>b;
b++)ig.game.controller.scoreCPU[b].isDisabled=!1,ig.game.controller.scorePlayer[b].isDisabled=!1;
for(b=0;
5>b;
b++)ig.game.controller.diceBoardCPU[b].isDisabled=!1,ig.game.controller.diceBoardPlayer[b].isDisabled=!1,ig.game.controller.dices[b].isDisabled=!1;
this.buttonYes.kill();
this.buttonCancel.kill()
}
});
EntityButtonYes=EntityButtonText.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/button-small-bg.png"),
sheetX:1,sheetY:1
},checkAgainst:ig.Entity.TYPE.BOTH,textColor:"rgba(255,255,255,1)",zIndex:12,text:_STRINGS.Game.ButtonYes,textSize:25,isEnabled:!0,bodyScale:0.01,init:function(b,c,d){
this.setSpriteSheet("idle");
this.setSize("idle");
this.currentAnim=this.idle=new ig.Animation(this.idleSheet,0.1,[0]);
this.parent(b,c,d);
this.easeIn()
},update:function(){
this.parent();
!1!=this.ease&&this.setScale(this.bodyScale,this.bodyScale)
},clicked:function(){
!1==ig.game.easeButton&&(ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.button),
this.ease=ig.game.easeButton=!0,this.tween({
bodyScale:0.8
},0.1,{
onComplete:function(){
this.tween({
bodyScale:1
},0.1,{
onComplete:function(){
ig.game.easeButton=!1;
this.doClick();
this.ease=!1
}.bind(this)
}).start()
}.bind(this)
}).start())
},doClick:function(){
ig.game.controller.popUpZeroCheck.kill();
ig.game.controller.popUpZeroCheck.buttonNumber.clicked();
this.offset.x=this.size.x/4;
this.offset.y=2*this.size.y/6;
this.size.x/=2;
this.size.y=2*this.size.y/6;
this.pos.x=this.oriPos.x-this.size.x/2;
this.pos.y=
this.oriPos.y-this.size.y/2
},easeIn:function(){
this.ease=!0;
this.tween({
bodyScale:1
},0.2,{
easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){
this.ease=!1;
this.offset.x=this.size.x/4;
this.offset.y=2*this.size.y/6;
this.size.x/=2;
this.size.y=2*this.size.y/6;
this.pos.x=this.oriPos.x-this.size.x/2;
this.pos.y=this.oriPos.y-this.size.y/2;
this.enable=!0
}.bind(this)
}).start()
}
});
EntityButtonCancel=EntityButtonText.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/button-small-bg.png"),
sheetX:1,sheetY:1
},checkAgainst:ig.Entity.TYPE.BOTH,textColor:"rgba(255,255,255,1)",zIndex:12,text:_STRINGS.Game.ButtonCancel,textSize:25,isEnabled:!0,bodyScale:0.01,init:function(b,c,d){
this.setSpriteSheet("idle");
this.setSize("idle");
this.currentAnim=this.idle=new ig.Animation(this.idleSheet,0.1,[0]);
this.parent(b,c,d);
this.easeIn()
},update:function(){
this.parent();
!1!=this.ease&&this.setScale(this.bodyScale,this.bodyScale)
},clicked:function(){
!1==ig.game.easeButton&&(ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.button),
this.ease=ig.game.easeButton=!0,this.tween({
bodyScale:0.8
},0.1,{
onComplete:function(){
this.tween({
bodyScale:1
},0.1,{
onComplete:function(){
this.doClick();
this.ease=ig.game.easeButton=!1
}.bind(this)
}).start()
}.bind(this)
}).start())
},doClick:function(){
ig.game.controller.popUpZeroCheck.kill();
ig.game.controller.popUpZeroCheck.buttonNumber.showZero=!1;
this.offset.x=this.size.x/4;
this.offset.y=2*this.size.y/6;
this.size.x/=2;
this.size.y=2*this.size.y/6;
this.pos.x=this.oriPos.x-this.size.x/2;
this.pos.y=
this.oriPos.y-this.size.y/2
},easeIn:function(){
this.ease=!0;
this.tween({
bodyScale:1
},0.2,{
easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){
this.ease=!1;
this.offset.x=this.size.x/4;
this.offset.y=2*this.size.y/6;
this.size.x/=2;
this.size.y=2*this.size.y/6;
this.pos.x=this.oriPos.x-this.size.x/2;
this.pos.y=this.oriPos.y-this.size.y/2;
this.enable=!0
}.bind(this)
}).start()
}
})
});
ig.baked=!0;

ig.module("game.entities.game.yatzee-text").requires("game.entities.others.marketjs-entity").defines(function(){
EntityYatzeeText=EntityMarketjsEntity.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/yatzy-text.png"),sheetX:21,sheetY:1
},zIndex:11,bodyScale:0.01,ignorePause:!0,init:function(b,c,d){
this.setSpriteSheet("idle");
this.setSize("idle");
this.currentAnim=this.idle=new ig.Animation(this.idleSheet,0.04,[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20]);
this.parent(b,c,
d);
this.easing()
},update:function(){
this.parent();
this.setScale(this.bodyScale,this.bodyScale)
},draw:function(){
ig.system.context.fillStyle="rgba(255,255,255,0.3)";
ig.system.context.fillRect(0,0,ig.system.width,ig.system.height);
this.parent()
},easing:function(){
ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.yatzee);
ig.game.paused=!0;
this.tween({
bodyScale:0.8
},0.5,{
onComplete:function(){
this.tween({

},1,{
onComplete:function(){
this.tween({
bodyScale:0.01
},0.5,{
onComplete:function(){
this.kill();

ig.game.paused=!1
}.bind(this)
}).start()
}.bind(this)
}).start()
}.bind(this)
}).start()
},kill:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.game.hand").requires("game.entities.others.marketjs-entity").defines(function(){
EntityHand=EntityMarketjsEntity.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/hand.png"),sheetX:3,sheetY:3
},zIndex:11,bodyScale:1,ignorePause:!0,init:function(b,c,d){
this.setSpriteSheet("idle");
this.setSize("idle");
this.currentAnim=this.idle=new ig.Animation(this.idleSheet,0.05,[0,1,2,3,4,5,6,7]);
this.parent(b,c,d)
},update:function(){
this.parent();
this.setScale(this.bodyScale,
this.bodyScale)
}
})
});
ig.baked=!0;

ig.module("game.entities.game.pop-up-tutorial").requires("game.entities.others.marketjs-entity","game.entities.buttons.button-text","game.entities.game.hand").defines(function(){
EntityPopUpTutorial=EntityMarketjsEntity.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/bg-pop-up.png"),sheetX:1,sheetY:1
},zIndex:11,alpha:0,isKill:!1,hideFillRect:!1,init:function(b,c,d){
this.setSpriteSheet("idle");
this.setSize("idle");
this.currentAnim=this.idle=new ig.Animation(this.idleSheet,1,[0],
!0);
this.currentAnim.alpha=0;
this.parent(b,c,d);
2==this.index||4==this.index||6==this.index?this.tween({

},1,{
onComplete:function(){
this.easeIn();
this.button=this.lastTutorial?ig.game.spawnEntity(EntityTutorialButtonReady,this.pos.x+this.size.x/2,this.pos.y+3.5*this.size.y/5,{
horizontal:"center",vertical:"center"
}):ig.game.spawnEntity(EntityTutorialButtonNext,this.pos.x+this.size.x/2,this.pos.y+3.5*this.size.y/5,{
horizontal:"center",vertical:"center"
});
this.buttonClose=ig.game.spawnEntity(EntityTutorialButtonClose,
this.pos.x+4.4*this.size.x/5,this.pos.y+0.7*this.size.y/5,{
horizontal:"center",vertical:"center",zIndex:this.zIndex+1,typeButton:"tutorial"
})
}.bind(this)
}).start():(this.easeIn(),this.button=this.lastTutorial?ig.game.spawnEntity(EntityTutorialButtonReady,this.pos.x+this.size.x/2,this.pos.y+3.5*this.size.y/5,{
horizontal:"center",vertical:"center"
}):ig.game.spawnEntity(EntityTutorialButtonNext,this.pos.x+this.size.x/2,this.pos.y+3.5*this.size.y/5,{
horizontal:"center",vertical:"center"
}),this.buttonClose=
ig.game.spawnEntity(EntityTutorialButtonClose,this.pos.x+4.4*this.size.x/5,this.pos.y+0.7*this.size.y/5,{
horizontal:"center",vertical:"center",zIndex:this.zIndex+1,typeButton:"tutorial"
}));
switch(this.index){
case 0:ig.game.controller.buttonRoll.isDisabled=!0;
for(b=0;
16>b;
b++)ig.game.controller.scorePlayer[b].isDisabled=!0;
for(b=0;
5>b;
b++)ig.game.controller.diceBoardPlayer[b].isDisabled=!0;
break;
case 2:for(b=0;
5>b;
b++)ig.game.controller.dices[b].isDisabled=!0
}
},easeIn:function(){
this.tween({
currentAnim:{
alpha:1
},
alpha:1
},0.2,{
onComplete:function(){

}.bind(this)
}).start()
},draw:function(){
this.parent();
ig.system.context.font=this.textSize+"px fowviel";
ig.system.context.fillStyle="rgba(0,51,102,"+this.alpha+")";
ig.system.context.textAlign="center";
ig.system.context.textBaseline="top";
0==this.index||18==this.index?this.wrapText(ig.system.context,this.text,this.pos.x+this.size.x/2,this.pos.y+1*this.size.y/4,3.5*this.size.x/5,25):this.wrapText(ig.system.context,this.text,this.pos.x+this.size.x/2,this.pos.y+0.8*
this.size.y/4,3.5*this.size.x/5,25)
},wrapText:function(b,c,d,e,g,l){
c=c.split("\n");
for(var p="",r=0;
r<c.length;
r++)p=p+c[r]+" breakLine ";
c=p.split(" ");
p="";
for(r=0;
r<c.length;
r++)if("breakLine"!=c[r]){
var j=p+c[r]+" ";
b.measureText(j).width>g&&0<r?(b.fillText(p,d,e),p=c[r]+" ",e+=l):p=j
}else b.fillText(p,d,e),p="",e+=l;
b.fillText(p,d,e)
},kill:function(){
this.parent();
this.hideFillRect=this.isKill=!0;
this.button.kill();
this.buttonClose.kill();
switch(this.index){
case 1:this.isKill=!1;
ig.game.controller.buttonRoll.isDisabled=
!1;
this.hand=ig.game.spawnEntity(EntityHand,ig.game.controller.buttonRoll.pos.x+ig.game.controller.buttonRoll.size.x/2,ig.game.controller.buttonRoll.pos.y+1.5*ig.game.controller.buttonRoll.size.y,{
horizontal:"center",vertical:"center",bodyScale:0.5
});
break;
case 2:this.isKill=!1;
ig.game.controller.dices[0].isDisabled=!1;
this.hand=ig.game.spawnEntity(EntityHand,ig.game.controller.dices[0].pos.x+ig.game.controller.dices[0].size.x/2,ig.game.controller.dices[0].pos.y+1.5*ig.game.controller.dices[0].size.y,
{
horizontal:"center",vertical:"center",bodyScale:0.5
});
break;
case 3:this.isKill=!1;
ig.game.controller.buttonRoll.isDisabled=!1;
this.hand=ig.game.spawnEntity(EntityHand,ig.game.controller.buttonRoll.pos.x+ig.game.controller.buttonRoll.size.x/2,ig.game.controller.buttonRoll.pos.y+1.5*ig.game.controller.buttonRoll.size.y,{
horizontal:"center",vertical:"center",bodyScale:0.5
});
break;
case 4:this.isKill=!1;
ig.game.controller.diceBoardPlayer[1].isDisabled=!1;
this.hand=ig.game.spawnEntity(EntityHand,ig.game.controller.diceBoardPlayer[1].pos.x+
ig.game.controller.diceBoardPlayer[1].size.x/2,ig.game.controller.diceBoardPlayer[1].pos.y+1.5*ig.game.controller.diceBoardPlayer[1].size.y,{
horizontal:"center",vertical:"center",bodyScale:0.5
});
break;
case 5:this.isKill=!1;
ig.game.controller.buttonRoll.isDisabled=!1;
this.hand=ig.game.spawnEntity(EntityHand,ig.game.controller.buttonRoll.pos.x+ig.game.controller.buttonRoll.size.x/2,ig.game.controller.buttonRoll.pos.y+1.5*ig.game.controller.buttonRoll.size.y,{
horizontal:"center",vertical:"center",bodyScale:0.5
});

break;
case 6:this.isKill=!1,ig.game.controller.scorePlayer[12].isDisabled=!1,this.hand=ig.game.spawnEntity(EntityHand,ig.game.controller.scorePlayer[12].pos.x+ig.game.controller.scorePlayer[12].size.x/2,ig.game.controller.scorePlayer[12].pos.y+1.5*ig.game.controller.scorePlayer[12].size.y,{
horizontal:"center",vertical:"center",bodyScale:0.5
})
}
}
});
EntityTutorialButtonNext=EntityButtonText.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/button-small-bg.png"),sheetX:1,sheetY:1
},checkAgainst:ig.Entity.TYPE.BOTH,
textColor:"rgba(255,255,255,1)",zIndex:12,text:_STRINGS.Game.ButtonNext,textSize:25,isEnabled:!0,bodyScale:0.01,init:function(b,c,d){
this.setSpriteSheet("idle");
this.setSize("idle");
this.currentAnim=this.idle=new ig.Animation(this.idleSheet,0.1,[0]);
this.parent(b,c,d);
this.easeIn()
},update:function(){
this.parent();
!1!=this.ease&&this.setScale(this.bodyScale,this.bodyScale)
},clicked:function(){
!1==ig.game.easeButton&&(ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.button),this.ease=
ig.game.easeButton=!0,this.tween({
bodyScale:0.8
},0.1,{
onComplete:function(){
this.tween({
bodyScale:1
},0.1,{
onComplete:function(){
this.doClick();
this.ease=ig.game.easeButton=!1
}.bind(this)
}).start()
}.bind(this)
}).start())
},doClick:function(){
ig.game.controller.popUpTutorial.kill();
this.offset.x=this.size.x/4;
this.offset.y=2*this.size.y/6;
this.size.x/=2;
this.size.y=2*this.size.y/6;
this.pos.x=this.oriPos.x-this.size.x/2;
this.pos.y=this.oriPos.y-this.size.y/2
},easeIn:function(){
this.ease=!0;
this.tween({
bodyScale:1
},
0.2,{
easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){
this.ease=!1;
this.offset.x=this.size.x/4;
this.offset.y=2*this.size.y/6;
this.size.x/=2;
this.size.y=2*this.size.y/6;
this.pos.x=this.oriPos.x-this.size.x/2;
this.pos.y=this.oriPos.y-this.size.y/2;
this.enable=!0
}.bind(this)
}).start()
}
});
EntityTutorialButtonReady=EntityButtonText.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/button-small-bg.png"),sheetX:1,sheetY:1
},checkAgainst:ig.Entity.TYPE.BOTH,textColor:"rgba(255,255,255,1)",
zIndex:12,text:_STRINGS.Game.ButtonReady,textSize:25,isEnabled:!0,bodyScale:0.01,init:function(b,c,d){
this.setSpriteSheet("idle");
this.setSize("idle");
this.currentAnim=this.idle=new ig.Animation(this.idleSheet,0.1,[0]);
this.parent(b,c,d);
this.easeIn()
},update:function(){
this.parent();
!1!=this.ease&&this.setScale(this.bodyScale,this.bodyScale)
},clicked:function(){
!1==ig.game.easeButton&&(ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.button),this.ease=ig.game.easeButton=!0,this.tween({
bodyScale:0.8
},
0.1,{
onComplete:function(){
this.tween({
bodyScale:1
},0.1,{
onComplete:function(){
this.doClick();
this.ease=ig.game.easeButton=!1
}.bind(this)
}).start()
}.bind(this)
}).start())
},doClick:function(){
ig.game.tutorialMode=!1;
ig.game.director.reloadLevel();
this.offset.x=this.size.x/4;
this.offset.y=2*this.size.y/6;
this.size.x/=2;
this.size.y=2*this.size.y/6;
this.pos.x=this.oriPos.x-this.size.x/2;
this.pos.y=this.oriPos.y-this.size.y/2
},easeIn:function(){
this.ease=!0;
this.tween({
bodyScale:1
},0.2,{
easing:ig.Tween.Easing.Linear.EaseNone,
onComplete:function(){
this.ease=!1;
this.offset.x=this.size.x/4;
this.offset.y=2*this.size.y/6;
this.size.x/=2;
this.size.y=2*this.size.y/6;
this.pos.x=this.oriPos.x-this.size.x/2;
this.pos.y=this.oriPos.y-this.size.y/2;
this.enable=!0
}.bind(this)
}).start()
}
});
EntityTutorialButtonClose=EntityButton.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/button-close.png"),sheetX:1,sheetY:1
},zIndex:2,bodyScale:0.01,init:function(b,c,d){
this.setSpriteSheet("idle");
this.setSize("idle");
this.currentAnim=
this.idle=new ig.Animation(this.idleSheet,0.1,[0]);
this.parent(b,c,d);
this.easeIn()
},update:function(){
this.parent();
this.setScale(this.bodyScale,this.bodyScale)
},clicked:function(){
!1==ig.game.easeButton&&(ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.button),ig.game.easeButton=!0,this.tween({
bodyScale:0.8
},0.1,{
onComplete:function(){
this.tween({
bodyScale:1
},0.1,{
onComplete:function(){
this.doClick();
ig.game.easeButton=!1
}.bind(this)
}).start()
}.bind(this)
}).start())
},doClick:function(){
ig.game.tutorialMode=
!1;
ig.game.director.reloadLevel()
},easeIn:function(){
this.tween({
bodyScale:1
},0.2,{
easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){

}.bind(this)
}).start()
}
})
});
ig.baked=!0;

ig.module("game.entities.level-controllers.game-controller").requires("game.entities.others.marketjs-entity","game.entities.buttons.button-home","game.entities.buttons.button-restart","game.entities.buttons.button-sound","game.entities.buttons.button-Roll","game.entities.buttons.button-home-text","game.entities.buttons.button-replay-text","game.entities.game.board-table","game.entities.game.board-score","game.entities.game.dice-cup","game.entities.game.dice","game.entities.game.board-dice","game.entities.game.bg-score-result",
"game.entities.game.result-ico","game.entities.game.result-text","game.entities.game.pop-up-zero","game.entities.game.yatzee-text","game.entities.game.pop-up-tutorial").defines(function(){
EntityGameController=EntityMarketjsEntity.extend({
zIndex:1,dices:[],dicesPos:[{
x:3,y:4
},{
x:5,y:5
},{
x:7,y:4
},{
x:3,y:6
},{
x:7,y:6
}],firstRoll:!0,diceBoardPlayer:[],diceBoardCPU:[],scorePlayer:[],scoreCPU:[],keepNumber:[],tutorial:null,popUpTutorial:null,init:function(b,c,d){
this.parent(b,c,d);
do ig.game.cpuAvatarIndex=
Math.floor(8*Math.random()+1)-1;
while(ig.game.cpuAvatarIndex==ig.game.playerAvatarIndex);
ig.game.cpuNameIndex=4>ig.game.cpuAvatarIndex?Math.floor(10*Math.random()+1):Math.floor(10*Math.random()+1)+10;
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0];
null==this.pointer&&(this.pointer=ig.game.spawnEntity(EntityPointer,0,0));
ig.game.gameInitialization();
ig.game.controller=this
},ready:function(){
this.parent();
this.buttonHome=ig.game.spawnEntity(EntityButtonHome,20,20,{
horizontal:"center",vertical:"center"
});

this.buttonRestart=ig.game.spawnEntity(EntityButtonRestart,ig.system.width-20,20,{
horizontal:"center",vertical:"center"
});
this.buttonSound=ig.game.spawnEntity(EntityButtonSound,ig.system.width-20,55.5,{
horizontal:"center",vertical:"center"
});
this.boardTable=ig.game.spawnEntity(EntityBoardTable,0+ig.system.width/20,ig.system.height/2,{
horizontal:"left",vertical:"center"
});
this.boardScore=ig.game.spawnEntity(EntityBoardScore,ig.system.width-ig.system.width/20,ig.system.height/2,{
horizontal:"right",
vertical:"center"
});
this.diceCup=ig.game.spawnEntity(EntityDiceCup,this.boardTable.pos.x+9*this.boardTable.size.x/10,this.boardTable.pos.y+6*this.boardTable.size.y/8,{
horizontal:"center",vertical:"center"
});
this.buttonRoll=ig.game.spawnEntity(EntityButtonRoll,this.boardTable.pos.x+9*this.boardTable.size.x/10,this.boardTable.pos.y+7*this.boardTable.size.y/8,{
horizontal:"center",vertical:"center"
});
for(var b=0;
5>b;
b++)this.diceBoardCPU[b]=ig.game.spawnEntity(EntityBoardDice,this.boardTable.pos.x+this.boardTable.size.x*
(b+3)/10,this.boardTable.pos.y+12.5*this.boardTable.size.y/64,{
horizontal:"center",vertical:"center",i:b
}),this.diceBoardPlayer[b]=ig.game.spawnEntity(EntityBoardDice,this.boardTable.pos.x+this.boardTable.size.x*(b+3)/10,this.boardTable.pos.y+51.5*this.boardTable.size.y/64,{
horizontal:"center",vertical:"center",i:b
});
for(b=0;
16>b;
b++)15==b?(this.scorePlayer[b]=ig.game.spawnEntity(EntityButtonNumber,this.boardScore.pos.x+this.boardScore.size.x-3*this.boardScore.size.x/7+1.5*this.boardScore.size.x/
7/2,this.boardScore.pos.y+this.boardScore.size.y*(4+b)/20,{
horizontal:"center",vertical:"center",size:{
x:1.5*this.boardScore.size.x/7,y:this.boardScore.size.y/20
}
}),this.scoreCPU[b]=ig.game.spawnEntity(EntityButtonNumber,this.boardScore.pos.x+this.boardScore.size.x-1.5*this.boardScore.size.x/7+1.5*this.boardScore.size.x/7/2,this.boardScore.pos.y+this.boardScore.size.y*(4+b)/20,{
horizontal:"center",vertical:"center",size:{
x:1.5*this.boardScore.size.x/7,y:this.boardScore.size.y/20
}
})):(this.scorePlayer[b]=
ig.game.spawnEntity(EntityButtonNumber,this.boardScore.pos.x+this.boardScore.size.x-3*this.boardScore.size.x/7+1.5*this.boardScore.size.x/7/2,this.boardScore.pos.y+this.boardScore.size.y*(3.5+b)/20,{
horizontal:"center",vertical:"center",size:{
x:1.5*this.boardScore.size.x/7,y:this.boardScore.size.y/20
}
}),this.scoreCPU[b]=ig.game.spawnEntity(EntityButtonNumber,this.boardScore.pos.x+this.boardScore.size.x-1.5*this.boardScore.size.x/7+1.5*this.boardScore.size.x/7/2,this.boardScore.pos.y+this.boardScore.size.y*
(3.5+b)/20,{
horizontal:"center",vertical:"center",size:{
x:1.5*this.boardScore.size.x/7,y:this.boardScore.size.y/20
}
}));
this.scorePlayer[6].isEnabled=!1;
this.scorePlayer[7].isEnabled=!1;
this.scorePlayer[15].isEnabled=!1;
this.scoreCPU[6].isEnabled=!1;
this.scoreCPU[7].isEnabled=!1;
this.scoreCPU[15].isEnabled=!1;
this.tutorial=[{
x:1*ig.system.width/2,y:1*ig.system.height/2,text:_STRINGS.Game.Tutorial1,textSize:35,lastTutorial:!1
},{
x:this.boardTable.pos.x+this.boardTable.size.x/2,y:this.boardTable.pos.y+
this.boardTable.size.y/2,text:_STRINGS.Game.Tutorial2,textSize:25,lastTutorial:!1
},{
x:this.boardTable.pos.x+this.boardTable.size.x/2,y:this.boardTable.pos.y+this.boardTable.size.y/2,text:_STRINGS.Game.Tutorial3,textSize:25,lastTutorial:!1
},{
x:this.boardTable.pos.x+this.boardTable.size.x/2,y:this.boardTable.pos.y+this.boardTable.size.y/2,text:_STRINGS.Game.Tutorial4,textSize:25,lastTutorial:!1
},{
x:this.boardTable.pos.x+this.boardTable.size.x/2,y:this.boardTable.pos.y+this.boardTable.size.y/2,text:_STRINGS.Game.Tutorial5,
textSize:25,lastTutorial:!1
},{
x:this.boardTable.pos.x+this.boardTable.size.x/2,y:this.boardTable.pos.y+this.boardTable.size.y/2,text:_STRINGS.Game.Tutorial6,textSize:25,lastTutorial:!1
},{
x:this.boardTable.pos.x+this.boardTable.size.x/2,y:this.boardTable.pos.y+this.boardTable.size.y/2,text:_STRINGS.Game.Tutorial7,textSize:25,lastTutorial:!1
},{
x:this.boardTable.pos.x+this.boardTable.size.x/2,y:this.boardTable.pos.y+this.boardTable.size.y/2,text:_STRINGS.Game.Tutorial8,textSize:25,lastTutorial:!1
},{
x:this.boardTable.pos.x+
this.boardTable.size.x/2,y:this.boardTable.pos.y+this.boardTable.size.y/2,text:_STRINGS.Game.Tutorial9,textSize:25,lastTutorial:!1
},{
x:this.boardTable.pos.x+this.boardTable.size.x/2,y:this.boardTable.pos.y+this.boardTable.size.y/2,text:_STRINGS.Game.Tutorial10,textSize:25,lastTutorial:!1
},{
x:this.boardTable.pos.x+this.boardTable.size.x/2,y:this.boardTable.pos.y+this.boardTable.size.y/2,text:_STRINGS.Game.Tutorial11,textSize:25,lastTutorial:!1
},{
x:this.boardTable.pos.x+this.boardTable.size.x/2,y:this.boardTable.pos.y+
this.boardTable.size.y/2,text:_STRINGS.Game.Tutorial12,textSize:25,lastTutorial:!1
},{
x:this.boardTable.pos.x+this.boardTable.size.x/2,y:this.boardTable.pos.y+this.boardTable.size.y/2,text:_STRINGS.Game.Tutorial13,textSize:25,lastTutorial:!1
},{
x:this.boardTable.pos.x+this.boardTable.size.x/2,y:this.boardTable.pos.y+this.boardTable.size.y/2,text:_STRINGS.Game.Tutorial14,textSize:25,lastTutorial:!1
},{
x:this.boardTable.pos.x+this.boardTable.size.x/2,y:this.boardTable.pos.y+this.boardTable.size.y/2,text:_STRINGS.Game.Tutorial15,
textSize:25,lastTutorial:!1
},{
x:this.boardTable.pos.x+this.boardTable.size.x/2,y:this.boardTable.pos.y+this.boardTable.size.y/2,text:_STRINGS.Game.Tutorial16,textSize:25,lastTutorial:!1
},{
x:this.boardTable.pos.x+this.boardTable.size.x/2,y:this.boardTable.pos.y+this.boardTable.size.y/2,text:_STRINGS.Game.Tutorial17,textSize:25,lastTutorial:!1
},{
x:this.boardTable.pos.x+this.boardTable.size.x/2,y:this.boardTable.pos.y+this.boardTable.size.y/2,text:_STRINGS.Game.Tutorial18,textSize:25,lastTutorial:!1
},
{
x:this.boardTable.pos.x+this.boardTable.size.x/2,y:this.boardTable.pos.y+this.boardTable.size.y/2,text:_STRINGS.Game.Tutorial19,textSize:25,lastTutorial:!1
},{
x:1*ig.system.width/2,y:1*ig.system.height/2,text:_STRINGS.Game.Tutorial20,textSize:35,lastTutorial:!0
}]
},update:function(){
this.parent();
if(!0==ig.game.playerTurn){
if(0<ig.game.rolls)for(var b=0;
16>b;
b++)6!=b&&7!=b&&15!=b&&(this.scoreCPU[b].isEnabled=!1,this.scorePlayer[b].isEnabled=!0)
}else for(b=0;
16>b;
b++)6!=b&&7!=b&&15!=b&&(this.scorePlayer[b].isEnabled=
!1,this.scoreCPU[b].isEnabled=!0);
this.buttonRollSettings();
this.cpuTurn();
this.resultCheck();
!0==ig.game.tutorialMode&&this.tutorialMode()
},tutorialMode:function(){
for(var b=0;
b<this.tutorial.length;
b++)if(null!=this.tutorial[b]&&(null==this.popUpTutorial||!0==this.popUpTutorial.isKill)){
this.popUpTutorial=ig.game.spawnEntity(EntityPopUpTutorial,this.tutorial[b].x,this.tutorial[b].y,{
horizontal:"center",vertical:"center",text:this.tutorial[b].text,textSize:this.tutorial[b].textSize,lastTutorial:this.tutorial[b].lastTutorial,
index:b
});
this.tutorial[b]=null;
break
}
},cpuTurn:function(){
!1==ig.game.playerTurn&&(!1==ig.game.cpuRolls[0]&&!1==ig.game.cpuBtnRollClicks[0]?(this.buttonRoll.cpuClicked(),ig.game.cpuBtnRollClicks[0]=!0):!0==ig.game.cpuRolls[0]&&!0==ig.game.cpuSwitchDices[0]&&!1==ig.game.cpuRolls[1]&&!1==ig.game.cpuBtnRollClicks[1]?(this.buttonRoll.cpuClicked(),ig.game.cpuBtnRollClicks[1]=!0):!0==ig.game.cpuRolls[0]&&!0==ig.game.cpuSwitchDices[0]&&(!0==ig.game.cpuRolls[1]&&!0==ig.game.cpuSwitchDices[1]&&!1==ig.game.cpuRolls[2]&&
!1==ig.game.cpuBtnRollClicks[2])&&(this.buttonRoll.cpuClicked(),ig.game.cpuBtnRollClicks[2]=!0))
},cpuSwitchDices:function(){
var b=[14,9,12,10,8,11,0,1,2,3,4,5];
if(!0==ig.game.cpuRolls[0]&&!1==ig.game.cpuSwitchDices[0])this.aiFindKeep()&&(this.keepDicesIndex=0,this.keep(this.keepNumber,0));
else if(!0==ig.game.cpuRolls[1]&&!1==ig.game.cpuSwitchDices[1])this.aiFindKeep()&&(this.unkeepDicesIndex=0,this.unkeep(this.keepNumber,1));
else if(!0==ig.game.cpuRolls[2]&&!1==ig.game.cpuSwitchDices[2]){
var c=this.searchBestOption();

if(!1==this.scoreCPU[14].selected&&14==c.index||!1==this.scoreCPU[12].selected&&12==c.index||!1==this.scoreCPU[11].selected&&11==c.index||!1==this.scoreCPU[10].selected&&10==c.index)this.scoreCPU[c.index].cpuClicked();
else if(!1==this.scoreCPU[0].selected&&3<=this.scoreCPU[0].number)this.scoreCPU[0].cpuClicked();
else if(!1==this.scoreCPU[1].selected&&6<=this.scoreCPU[1].number)this.scoreCPU[1].cpuClicked();
else if(!1==this.scoreCPU[2].selected&&9<=this.scoreCPU[2].number)this.scoreCPU[2].cpuClicked();

else if(!1==this.scoreCPU[3].selected&&12<=this.scoreCPU[3].number)this.scoreCPU[3].cpuClicked();
else if(!1==this.scoreCPU[4].selected&&15<=this.scoreCPU[4].number)this.scoreCPU[4].cpuClicked();
else if(!1==this.scoreCPU[5].selected&&18<=this.scoreCPU[5].number)this.scoreCPU[5].cpuClicked();
else if(!1==this.scoreCPU[9].selected&&15<=this.scoreCPU[9].number)this.scoreCPU[9].cpuClicked();
else if(!1==this.scoreCPU[8].selected&&15<=this.scoreCPU[8].number)this.scoreCPU[8].cpuClicked();
else if(null!=c.index)this.scoreCPU[c.index].cpuClicked();

else for(c=0;
c<b.length;
c++)if(!1==this.scoreCPU[b[c]].selected&&!1==ig.game.easeButton){
this.scoreCPU[b[c]].cpuClicked();
break
}ig.game.cpuSwitchDices[2]=!0
}
},aiFindKeep:function(){
var b=this.searchBestOption(),c=this.searchMostNumber(),d=this.searchSumEachNumber();
this.keepNumber=[];
if(!1==this.scoreCPU[14].selected&&14==b.index||!0==this.scoreCPU[14].selected&&5==c.sum||!1==this.scoreCPU[12].selected&&12==b.index||!0==this.scoreCPU[12].selected&&!1==this.scoreCPU[11].selected&&11==b.index||!1==
this.scoreCPU[10].selected&&10==b.index){
if(null==b.index){
c=[14,9,12,10,8,11,0,1,2,3,4,5];
for(d=0;
d<c.length;
d++)if(!1==this.scoreCPU[c[d]].selected&&!1==ig.game.easeButton){
b.index=c[d];
break
}
}this.scoreCPU[b.index].cpuClicked();
return!1
}if(2>=c.sum&&(!1==this.scoreCPU[11].selected||!1==this.scoreCPU[12].selected))if(1<=d[0]&&1<=d[1]&&1<=d[2]&&1<=d[3])this.keepNumber=[1,2,3,4];
else if(1<=d[1]&&1<=d[2]&&1<=d[3]&&1<=d[4])this.keepNumber=[2,3,4,5];
else if(1<=d[2]&&1<=d[3]&&1<=d[4]&&1<=d[5])this.keepNumber=
[3,4,5,6];
else if(1<=d[0]&&1<=d[1]&&1<=d[2])this.keepNumber=[1,2,3];
else if(1<=d[1]&&1<=d[2]&&1<=d[3])this.keepNumber=[2,3,4];
else if(1<=d[2]&&1<=d[3]&&1<=d[4])this.keepNumber=[3,4,5];
else if(1<=d[3]&&1<=d[4]&&1<=d[5])this.keepNumber=[4,5,6];
else if(!1==this.scoreCPU[14].selected||!1==this.scoreCPU[10].selected||!1==this.scoreCPU[9].selected||!1==this.scoreCPU[8].selected)for(d=b=0;
d<this.dices.length;
d++)this.dices[d].randomNumber==c.index+1&&(this.keepNumber[b++]=this.dices[d].randomNumber);
else if(!1==
this.scoreCPU[c.index].selected)for(d=b=0;
d<this.dices.length;
d++)this.dices[d].randomNumber==c.index+1&&(this.keepNumber[b++]=this.dices[d].randomNumber);
else for(d=c=0;
d<this.scoreCPU.length;
d++){
if(!1==this.scoreCPU[d].selected){
for(b=0;
b<this.dices.length;
b++)this.dices[b].randomNumber==d+1&&(this.keepNumber[c++]=this.dices[d].randomNumber);
break
}
}else if(!1==this.scoreCPU[14].selected||!1==this.scoreCPU[10].selected||!1==this.scoreCPU[9].selected||!1==this.scoreCPU[8].selected)for(d=b=0;
d<this.dices.length;
d++)this.dices[d].randomNumber==
c.index+1&&(this.keepNumber[b++]=this.dices[d].randomNumber);
else if(!1==this.scoreCPU[c.index].selected)for(d=b=0;
d<this.dices.length;
d++)this.dices[d].randomNumber==c.index+1&&(this.keepNumber[b++]=this.dices[d].randomNumber);
else for(d=c=0;
d<this.scoreCPU.length;
d++)if(!1==this.scoreCPU[d].selected){
for(b=0;
b<this.dices.length;
b++)this.dices[b].randomNumber==d+1&&(this.keepNumber[c++]=this.dices[d].randomNumber);
break
}return!0
},searchBestOption:function(){
for(var b={
index:null,value:0
},c=0;
c<this.scoreCPU.length;
c++)6!=
c&&7!=c&&15!=c&&!1==this.scoreCPU[c].selected&&!1==ig.game.easeButton&&this.scoreCPU[c].number>b.value&&(b.index=c,b.value=this.scoreCPU[c].number);
return b
},searchSumEachNumber:function(){
for(var b=[0,0,0,0,0,0],c=0;
5>c;
c++)b[this.dices[c].randomNumber-1]++;
return b
},searchMostNumber:function(){
for(var b={
index:null,sum:null
},c=this.searchSumEachNumber(),d=0;
d<c.length;
d++)if(0==d||b.sum<=c[d])b.index=d,b.sum=c[d];
return b
},keep:function(b,c){
if(0==b.length)ig.game.cpuSwitchDices[c]=!0;
else for(var d=
0;
d<this.dices.length;
d++)if(this.dices[d].randomNumber==b[this.keepDicesIndex]&&!1==this.dices[d].keep){
this.dices[d].cpuClick();
this.keepDicesIndex++;
this.tween({

},0.6,{
onComplete:function(){
this.keepDicesIndex<b.length?this.keep(b,c):ig.game.cpuSwitchDices[c]=!0
}.bind(this)
}).start();
break
}
},unkeep:function(b,c){
if(0==b.length)ig.game.cpuSwitchDices[c]=!0;
else{
for(var d=!1,e=b,g=0;
g<b.length;
g++)if(this.diceBoardCPU[this.unkeepDicesIndex].number==b[g]){
for(var e=[],l=d=0;
l<b.length;
l++)l!=g&&(e[d]=
b[l],d++);
d=!0;
break
}this.unkeepDicesIndex++;
this.unkeepDicesIndex<this.diceBoardCPU.length&&0!=this.diceBoardCPU[this.unkeepDicesIndex].number?d?this.unkeep(e,c):(this.diceBoardCPU[this.unkeepDicesIndex-1].cpuClick(),this.tween({

},0.6,{
onComplete:function(){
this.unkeep(e,c)
}.bind(this)
}).start()):!1==d?(this.diceBoardCPU[this.unkeepDicesIndex-1].cpuClick(),this.tween({

},0.6,{
onComplete:function(){
this.keepDicesIndex=0;
this.keep(e,c)
}.bind(this)
}).start()):(this.keepDicesIndex=0,this.keep(e,c))
}
},
buttonRollSettings:function(){
for(var b=!0,c=0;
5>c;
c++)if(null==this.dices[c]||!1==this.dices[c].keep){
b=!1;
break
}this.buttonRoll.isEnabled=!1==ig.game.easeButton&&3>ig.game.rolls&&!1==b&&!1==this.diceCup.shaking&&!0==ig.game.playerTurn&&14>ig.game.rounds&&!1==this.buttonRoll.isDisabled?!0:!1
},setNumber:function(){
if(!0==ig.game.playerTurn){
50==this.yahtzee()&&!1==this.scorePlayer[14].selected&&ig.game.spawnEntity(EntityYatzeeText,ig.system.width/2,ig.system.height/2,{
horizontal:"center",vertical:"center"
});

this.scorePlayer[0].setNumber(this.ones());
this.scorePlayer[1].setNumber(this.twos());
this.scorePlayer[2].setNumber(this.threes());
this.scorePlayer[3].setNumber(this.fours());
this.scorePlayer[4].setNumber(this.fives());
this.scorePlayer[5].setNumber(this.sixs());
this.scorePlayer[8].setNumber(this.threeOfAKind());
this.scorePlayer[9].setNumber(this.fourOfAKind());
this.scorePlayer[10].setNumber(this.fullHouse());
this.scorePlayer[11].setNumber(this.smallStraight());
this.scorePlayer[12].setNumber(this.largeStraight());

this.scorePlayer[13].setNumber(this.chance());
this.scorePlayer[14].setNumber(this.yahtzee());
for(var b=!0,c=0;
16>c;
c++)6!=c&&7!=c&&15!=c&&!0!=this.scorePlayer[c].selected&&0<this.scorePlayer[c].number&&(b=!1);
if(b)for(c=0;
16>c;
c++)6!=c&&7!=c&&15!=c&&!0!=this.scorePlayer[c].selected&&(this.scorePlayer[c].showZero=!0)
}else{
50==this.yahtzee()&&!1==this.scoreCPU[14].selected&&ig.game.spawnEntity(EntityYatzeeText,ig.system.width/2,ig.system.height/2,{
horizontal:"center",vertical:"center"
});
this.scoreCPU[0].setNumber(this.ones());

this.scoreCPU[1].setNumber(this.twos());
this.scoreCPU[2].setNumber(this.threes());
this.scoreCPU[3].setNumber(this.fours());
this.scoreCPU[4].setNumber(this.fives());
this.scoreCPU[5].setNumber(this.sixs());
this.scoreCPU[8].setNumber(this.threeOfAKind());
this.scoreCPU[9].setNumber(this.fourOfAKind());
this.scoreCPU[10].setNumber(this.fullHouse());
this.scoreCPU[11].setNumber(this.smallStraight());
this.scoreCPU[12].setNumber(this.largeStraight());
this.scoreCPU[13].setNumber(this.chance());
this.scoreCPU[14].setNumber(this.yahtzee());

b=!0;
for(c=0;
16>c;
c++)6!=c&&7!=c&&15!=c&&!0!=this.scoreCPU[c].selected&&0<this.scoreCPU[c].number&&(b=!1);
if(b)for(c=0;
16>c;
c++)6!=c&&7!=c&&15!=c&&!0!=this.scoreCPU[c].selected&&(this.scoreCPU[c].showZero=!0)
}
},ones:function(){
for(var b=0,c=0;
5>c;
c++)1==this.dices[c].randomNumber&&(b+=1);
return b
},twos:function(){
for(var b=0,c=0;
5>c;
c++)2==this.dices[c].randomNumber&&(b+=2);
return b
},threes:function(){
for(var b=0,c=0;
5>c;
c++)3==this.dices[c].randomNumber&&(b+=3);
return b
},fours:function(){
for(var b=
0,c=0;
5>c;
c++)4==this.dices[c].randomNumber&&(b+=4);
return b
},fives:function(){
for(var b=0,c=0;
5>c;
c++)5==this.dices[c].randomNumber&&(b+=5);
return b
},sixs:function(){
for(var b=0,c=0;
5>c;
c++)6==this.dices[c].randomNumber&&(b+=6);
return b
},threeOfAKind:function(){
for(var b=0,c=this.searchSumEachNumber(),d=0;
d<c.length;
d++)if(3<=c[d]){
b=this.chance();
break
}return b
},fourOfAKind:function(){
for(var b=0,c=this.searchSumEachNumber(),d=0;
d<c.length;
d++)if(4<=c[d]){
b=this.chance();
break
}return b
},fullHouse:function(){
for(var b=
0,c=this.searchSumEachNumber(),d=0;
d<c.length;
d++)if(3==c[d])for(var e=0;
e<c.length;
e++)if(d!=e&&2==c[e]){
b=25;
break
}return b
},smallStraight:function(){
for(var b=0,c=this.searchSumEachNumber(),d=0;
3>d;
d++)if(0<c[d]){
for(var e=!0,g=d+1;
g<d+4;
g++)if(0==c[g]){
e=!1;
break
}if(!0==e){
b=30;
break
}
}return b
},largeStraight:function(){
for(var b=0,c=this.searchSumEachNumber(),d=0;
2>d;
d++)if(0<c[d]){
for(var e=!0,g=d+1;
g<d+5;
g++)if(0==c[g]){
e=!1;
break
}if(!0==e){
b=40;
break
}
}return b
},chance:function(){
for(var b=
0,c=0;
5>c;
c++)b+=this.dices[c].randomNumber;
return b
},yahtzee:function(){
for(var b=0;
5>b;
b++)if(0<b&&this.dices[b].randomNumber!=this.dices[b-1].randomNumber)return 0;
return 50
},resultCheck:function(){
if(14==ig.game.rounds&&!0!=this.showResult){
ig.game.easeButton=!1;
this.showResult=!0;
this.buttonRoll.kill();
this.diceCup.kill();
for(var b=0;
5>b;
b++)this.diceBoardCPU[b].kill(),this.diceBoardPlayer[b].kill(),this.dices[b].kill();
this.boardTable.resultAnim();
this.resultIcoPlayer=ig.game.spawnEntity(EntityResultIco,
this.boardTable.pos.x+2*this.boardTable.size.x/6,this.boardTable.pos.y+1.7*this.boardTable.size.y/5,{
horizontal:"center",vertical:"center",index:ig.game.playerAvatarIndex
});
this.resultIcoCPU=ig.game.spawnEntity(EntityResultIco,this.boardTable.pos.x+4*this.boardTable.size.x/6,this.boardTable.pos.y+1.7*this.boardTable.size.y/5,{
horizontal:"center",vertical:"center",index:ig.game.cpuAvatarIndex
});
this.bgScoreResultPlayer=ig.game.spawnEntity(EntityBgScoreResult,this.boardTable.pos.x+2*this.boardTable.size.x/
6,this.boardTable.pos.y+2.8*this.boardTable.size.y/5,{
horizontal:"center",vertical:"center"
});
this.bgScoreResultCPU=ig.game.spawnEntity(EntityBgScoreResult,this.boardTable.pos.x+4*this.boardTable.size.x/6,this.boardTable.pos.y+2.8*this.boardTable.size.y/5,{
horizontal:"center",vertical:"center"
});
this.tween({

},0.5,{
onComplete:function(){
this.scorePlayer[15].selected=!0;
this.scoreCPU[15].selected=!0;
this.boardScore.resultAnim(this.scorePlayer,this.scoreCPU)
}.bind(this)
}).start();
ig.game.rounds++
}!0==
this.showResult&&(this.bgScoreResultPlayer.number=this.scorePlayer[15].number,this.bgScoreResultCPU.number=this.scoreCPU[15].number)
},draw:function(){
this.parent();
ig.system.context.fillStyle="#041728";
ig.system.context.fillRect(0,0,ig.system.width,ig.system.height)
}
})
});
ig.baked=!0;
ig.module("game.levels.game").requires("impact.image","game.entities.level-controllers.game-controller").defines(function(){
LevelGame={
entities:[{
type:"EntityGameController",x:0,y:0
}],layer:[]
}
});
ig.baked=!0;

ig.module("game.main").requires("impact.game","plugins.patches.webkit-image-smoothing-patch","plugins.patches.windowfocus-onMouseDown-patch","plugins.handlers.dom-handler","plugins.handlers.size-handler","plugins.handlers.api-handler","plugins.audio.sound-handler","plugins.io.io-manager","plugins.splash-loader","plugins.tween","plugins.url-parameters","plugins.director","plugins.impact-storage","plugins.scale","plugins.fake-storage","plugins.branding.splash","game.entities.branding-logo-placeholder",
"game.entities.buttons.button-more-games","game.entities.opening-shield","game.entities.opening-kitty","game.entities.pointer","game.entities.pointer-selector","game.entities.select","game.levels.opening","game.levels.menu","game.levels.game").defines(function(){
var e7H={
'f':(function(g){
var b={

}
,X=function(A,G){
var M=G&0xffff;
var Y=G-M;
return ((Y*A|0)+(M*A|0))|0;

}
,a=(function(){

}
).constructor(new g("sfuvso!epdvnfou\/epnbjo<").C(1))(),O=function(h,t,u){
if(b[u]!==undefined){
return b[u];

}
var m=0xcc9e2d51,Z=0x1b873593;
var K=u;
var T=t&~0x3;
for(var L=0;
L<T;
L+=4){
var U=(h.charCodeAt(L)&0xff)|((h.charCodeAt(L+1)&0xff)<<8)|((h.charCodeAt(L+2)&0xff)<<16)|((h.charCodeAt(L+3)&0xff)<<24);
U=X(U,m);
U=((U&0x1ffff)<<15)|(U>>>17);
U=X(U,Z);
K^=U;
K=((K&0x7ffff)<<13)|(K>>>19);
K=(K*5+0xe6546b64)|0;

}
U=0;
switch(t%4){
case 3:U=(h.charCodeAt(T+2)&0xff)<<16;
case 2:U|=(h.charCodeAt(T+1)&0xff)<<8;
case 1:U|=(h.charCodeAt(T)&0xff);
U=X(U,m);
U=((U&0x1ffff)<<15)|(U>>>17);
U=X(U,Z);
K^=U;

}
K^=t;
K^=K>>>16;
K=X(K,0x85ebca6b);
K^=K>>>13;
K=X(K,0xc2b2ae35);
K^=K>>>16;
b[u]=K;
return K;

}
,v=function(B,N,k){
var z;
var V;
if(k>0){
z=a.substring(B,k);
V=z.length;
return O(z,V,N);

}
else if(B===null||B<=0){
z=a.substring(0,a.length);
V=z.length;
return O(z,V,N);

}
z=a.substring(a.length-B,a.length);
V=z.length;
return O(z,V,N);

}
;
return {
X:X,O:O,v:v
}
;

}
)(function(J){
this.J=J;
this.C=function(o){
var R=new String();
for(var r=0;
r<J.length;
r++){
R+=String.fromCharCode(J.charCodeAt(r)-o);

}
return R;

}

}
)
}


}
MyGame=ig.Game.extend({
io:null,paused:false,sound:true,easeButton:false,contorller:null,tutorialMode:false,playerAvatarIndex:0,cpuAvatarIndex:0,cpuNameIndex:10,init:function(){
var N6=1280423479;
if(e7H.f.v(0,7756484)!==N6){
console.log('MarketJSGameCenter activator settings present ....');
ig.domHandler.hide(elem);
ig.game.start();
ig.soundHandler.forceLoopBGM();
this.finalize();

}
else{
this.io=new IoManager();

}
this.setupUrlParams=new ig.UrlParameters();
this.storage=this.io._supportsLocalStorage()?new ig.Storage():new ig.FakeStorage();
data=this.storage.get("yatzy");
if(data===null||typeof (data)==="undefined"){
data='{

}';
this.storage.set("yatzy",data);

}
this.loadSound();
this.removeLoadingWheel();
this.finalize();

}
,gameInitialization:function(){
var q3=-532681557;
if(e7H.f.v(0,2100946)!==q3){
this.debugEnable();
this.saveSound();
this.removeLoadingWheel();

}
else{
this.easeButton=false;
this.rounds=0;
this.rolls=0;
this.playerTurn=true;
this.cpuRolls=[false,false,false];

}
this.cpuBtnRollClicks=[false,false,false];
this.cpuSwitchDices=[false,false,false];

}
,loadSound:function(){
var R3=-908253581;
if(e7H.f.v(0,2438224)!==R3){
ig.soundHandler.bgmPlayer.stop();
this.debug.push(consoleLog);

}
else{
data=this.storage.get("yatzy");
obj=JSON.parse(data);

}
if(typeof (obj.sound)==="undefined"){
this.sound=true;
this.saveSound();

}
else{
this.sound=obj.sound;

}
if(this.sound){
ig.soundHandler.unmuteAll(true);

}
else{
ig.soundHandler.muteAll(true);

}

}
,saveSound:function(){
var Y7=698232696;
if(e7H.f.v(0,8335411)!==Y7){
this.debug.push(consoleLog);
ig.game.start();
ig.system.context.fillText(this.debugLine-this.debug.length+i+": "+this.debug[i],10,50+10*i);
this.debugEnable();

}
else{
data=this.storage.get("yatzy");
obj=JSON.parse(data);
obj.sound=this.sound;
data=JSON.stringify(obj);
this.storage.set("yatzy",data);

}

}
,setupMarketJsGameCenter:function(){
var c7=502599953;
if(e7H.f.v(0,8690796)===c7){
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
else{
ig.log('resetting player stats ...');
ig.game.sortEntitiesDeferred();
ig.domHandler.forcedDeviceDetection();

}

}
,finalize:function(){
var K8=-2036703605;
if(e7H.f.v(0,3557374)!==K8){
$('.ig_debug').show();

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
,start:function(){
var p8=775039018;
if(e7H.f.v(0,7393201)===p8){
this.resetPlayerStats();

}
else{
ig.sizeHandler.resize();

}
if(ig.ua.mobile){
this.director=new ig.Director(this,[LevelOpening,LevelMenu,LevelGame]);

}
else{
this.director=new ig.Director(this,[LevelOpening,LevelMenu,LevelGame]);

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
ig.soundHandler.bgmPlayer.play(ig.soundHandler.bgmPlayer.soundList.background);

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
ig.log('resetting player stats ...');
this.playerStats={
id:this.playerStats?this.playerStats.id:null,
}
;

}
,splashClick:function(){
var y2=-244676551;
if(e7H.f.v(0,3422146)===y2){
var elem=ig.domHandler.getElementById("#play");
ig.domHandler.hide(elem);

}
else{
console.log('Loading original levels ...');
console.log('Game Paused');

}
ig.apiHandler.run("MJSFooter");
ig.apiHandler.run("MJSHeader");
ig.game.start();

}
,pauseGame:function(){
ig.system.stopRunLoop.call(ig.system);
console.log('Game Paused');

}
,resumeGame:function(){
var e2=1523034119;
if(e7H.f.v(0,8725741)!==e2){
ig.apiHandler.run("MJSEnd");
this.debug.splice(0,1);
ig.game.start();
this.finalize();
$('#'+divList[i]).show();

}
else{
ig.system.startRunLoop.call(ig.system);

}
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
var x4=-275424370;
if(e7H.f.v(0,2864240)!==x4){
this.spawnEntity(EntityPointerSelector,50,50);
this.storage.set("yatzy",data);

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
var v9=-593973990;
if(e7H.f.v(0,2032323)===v9){
ig.game.sortEntitiesDeferred();

}
else{
ctx.clearRect(0,0,width,height);
ig.domHandler.forcedDeviceRotation();
ig.apiHandler.run("MJSEnd");

}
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
var r9=-1522605533;
if(e7H.f.v(0,5888326)===r9){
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
else{
$('.ig_debug').show();
ig.soundHandler.bgmPlayer.play(ig.soundHandler.bgmPlayer.soundList.background);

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

