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
},Loading:{
Loading:"LOADING..."
},Tutorial:[["Welcome, young grasshopper! Let me show you the fine art of slashing sushi."],["I have stopped time to show you how to use your blade. Swipe over the sushi like so."],["That was a good cut! To advance your training, you must also know about combos."],
["The sushis are at a good position now. Swipe over them quickly like this."],["Try again! You need to slice the sushis swiftly in a single motion!"],["Well done! Performing combos will score you more points than single cuts!"],["Look, its a bomb! Try not to cut it or it will blow up!"],["Your objective is to skillfully cut sushis to attain the highest score. Good luck!"]],UI:{
PAUSED:"PAUSED",OK:"OK",NO:"NO",OPTIONS:"OPTIONS",SOUND:"SOUND",MUSIC:"MUSIC",TUTORIAL:"TUTORIAL",BACK:"BACK",CONTINUE:"CONTINUE",
END:"END","GAME OVER":"GAME OVER","FINAL SCORE":"FINAL SCORE:",BEST:"BEST:","NEW BEST":"NEW BEST!","PLAY AGAIN":"PLAY AGAIN","MAIN MENU":"MAIN MENU"
},SpawnWaves:[{
weight:1,sameFruit:!1,stages:[{
nextStageTime:0,action:"fruit",param:1
},{
nextStageTime:0.3,action:"fruit",param:1
},{
nextStageTime:0.6,action:"fruit",param:1
},{
nextStageTime:1.2,action:"fruit",param:1
},{
nextStageTime:1.5,action:"fruit",param:1
},{
nextStageTime:1.8,action:"fruit",param:1
}]
},{
weight:1,sameFruit:!1,stages:[{
nextStageTime:0,action:"fruit",
param:1
},{
nextStageTime:0.2,action:"fruit",param:1
},{
nextStageTime:0.4,action:"fruit",param:1
},{
nextStageTime:0.6,action:"fruit",param:1
},{
nextStageTime:0.8,action:"fruit",param:1
}]
},{
weight:1,sameFruit:!1,stages:[{
nextStageTime:0,action:"fruit",param:1
},{
nextStageTime:0.5,action:"fruit",param:1
},{
nextStageTime:1,action:"fruit",param:1
},{
nextStageTime:2,action:"random",param:1
},{
nextStageTime:2.5,action:"bomb",param:1
},{
nextStageTime:3.5,action:"fruit",param:1
}]
},{
weight:1,sameFruit:!1,stages:[{
nextStageTime:0,
action:"fruit",param:1
},{
nextStageTime:0.5,action:"fruit",param:1
},{
nextStageTime:1,action:"bomb",param:1
},{
nextStageTime:2,action:"random",param:1
},{
nextStageTime:2.5,action:"fruit",param:1
},{
nextStageTime:3.5,action:"fruit",param:1
}]
},{
weight:1,sameFruit:!1,stages:[{
nextStageTime:0,action:"random",param:1
},{
nextStageTime:0.75,action:"random",param:1
},{
nextStageTime:1.5,action:"random",param:1
},{
nextStageTime:2.25,action:"random",param:1
},{
nextStageTime:3,action:"random",param:1
},{
nextStageTime:3.75,
action:"random",param:1
}]
},{
weight:1,sameFruit:!0,stages:[{
nextStageTime:0,action:"fruit",param:1
},{
nextStageTime:0.2,action:"fruit",param:1
},{
nextStageTime:0.4,action:"random",param:1
},{
nextStageTime:0.6,action:"fruit",param:1
},{
nextStageTime:0.8,action:"fruit",param:1
}]
}]
},fontReady=!1,fonts={
font1:"NinjutsuBB-Bold"
},FontDetect=function(){
function b(){
if(!c){
c=!0;
var b=document.body,d=document.body.firstChild,m=document.createElement("div");
m.id="fontdetectHelper";
f=document.createElement("span");

f.innerText="abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
m.appendChild(f);
b.insertBefore(m,d);
m.style.position="absolute";
m.style.visibility="hidden";
m.style.top="-200px";
m.style.left="-100000px";
m.style.width="100000px";
m.style.height="200px";
m.style.fontSize="100px"
}
}var c=!1,d=["serif","sans-serif","monospace","cursive","fantasy"],f=null;
return{
onFontLoaded:function(d,f,m,n){
if(d){
var l=n&&n.msInterval?n.msInterval:100,p=n&&n.msTimeout?n.msTimeout:2E3;
if(f||m){
if(c||b(),this.isFontLoaded(d))return void(f&&
f(d));
var q=this,r=(new Date).getTime(),s=setInterval(function(){
if(q.isFontLoaded(d))return clearInterval(s),void f(d);
(new Date).getTime()-r>p&&(clearInterval(s),m&&m(d))
},l)
}
}
},isFontLoaded:function(e){
var g=0,m=0;
c||b();
for(var n=0;
n<d.length;
++n){
if(f.style.fontFamily=e+","+d[n],g=f.offsetWidth,0<n&&g!=m)return!1;
m=g
}return!0
},whichFont:function(b){
b=$(b).css("font-family").split(",");
for(var c=b.shift();
c;
){
if(c=c.replace(/^\s*['"]?\s*([^'"]*)\s*['"]?\s*$/,"$1"),this.isFontLoaded(c))return c;

c=b.shift()
}return null
}
}
}();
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
function d(b,d,e){
if(e===c&&1===b.nodeType)if(e="data-"+d.replace(qc,"-$1").toLowerCase(),e=b.getAttribute(e),"string"==typeof e){
try{
e="true"===e?!0:"false"===e?!1:"null"===e?null:+e+""===e?+e:rc.test(e)?j.parseJSON(e):e
}catch(l){

}j.data(b,d,e)
}else e=c;
return e
}function f(b){
for(var c in b)if(!("data"===c&&j.isEmptyObject(b[c]))&&"toJSON"!==c)return!1;
return!0
}function e(){
return!1
}function g(){
return!0
}function m(b){
return!b||!b.parentNode||11===b.parentNode.nodeType
}function n(b,
c){
do b=b[c];
while(b&&1!==b.nodeType);
return b
}function l(b,c,d){
c=c||0;
if(j.isFunction(c))return j.grep(b,function(b,y){
return!!c.call(b,y,b)===d
});
if(c.nodeType)return j.grep(b,function(b){
return b===c===d
});
if("string"==typeof c){
var e=j.grep(b,function(b){
return 1===b.nodeType
});
if(tc.test(c))return j.filter(c,e,!d);
c=j.filter(c,e)
}return j.grep(b,function(b){
return 0<=j.inArray(b,c)===d
})
}function p(b){
var c=sb.split("|");
b=b.createDocumentFragment();
if(b.createElement)for(;
c.length;
)b.createElement(c.pop());

return b
}function q(b,c){
if(1===c.nodeType&&j.hasData(b)){
var d,e,l;
e=j._data(b);
var f=j._data(c,e),g=e.events;
if(g)for(d in delete f.handle,f.events={

},g){
e=0;
for(l=g[d].length;
e<l;
e++)j.event.add(c,d,g[d][e])
}f.data&&(f.data=j.extend({

},f.data))
}
}function r(b,c){
var d;
1===c.nodeType&&(c.clearAttributes&&c.clearAttributes(),c.mergeAttributes&&c.mergeAttributes(b),d=c.nodeName.toLowerCase(),"object"===d?(c.parentNode&&(c.outerHTML=b.outerHTML),j.support.html5Clone&&b.innerHTML&&!j.trim(c.innerHTML)&&
(c.innerHTML=b.innerHTML)):"input"===d&&tb.test(b.type)?(c.defaultChecked=c.checked=b.checked,c.value!==b.value&&(c.value=b.value)):"option"===d?c.selected=b.defaultSelected:"input"===d||"textarea"===d?c.defaultValue=b.defaultValue:"script"===d&&c.text!==b.text&&(c.text=b.text),c.removeAttribute(j.expando))
}function s(b){
return"undefined"!=typeof b.getElementsByTagName?b.getElementsByTagName("*"):"undefined"!=typeof b.querySelectorAll?b.querySelectorAll("*"):[]
}function t(b){
tb.test(b.type)&&(b.defaultChecked=
b.checked)
}function v(b,c){
if(c in b)return c;
for(var d=c.charAt(0).toUpperCase()+c.slice(1),e=c,l=ub.length;
l--;
)if(c=ub[l]+d,c in b)return c;
return e
}function A(b,c){
return b=c||b,"none"===j.css(b,"display")||!j.contains(b.ownerDocument,b)
}function E(b,c){
for(var d,e,l=[],f=0,g=b.length;
f<g;
f++)d=b[f],d.style&&(l[f]=j._data(d,"olddisplay"),c?(!l[f]&&"none"===d.style.display&&(d.style.display=""),""===d.style.display&&A(d)&&(l[f]=j._data(d,"olddisplay",ca(d.nodeName)))):(e=M(d,"display"),!l[f]&&
"none"!==e&&j._data(d,"olddisplay",e)));
for(f=0;
f<g;
f++)if(d=b[f],d.style&&(!c||"none"===d.style.display||""===d.style.display))d.style.display=c?l[f]||"":"none";
return b
}function D(b,c,d){
return(b=uc.exec(c))?Math.max(0,b[1]-(d||0))+(b[2]||"px"):c
}function B(b,c,d,e){
c=d===(e?"border":"content")?4:"width"===c?1:0;
for(var l=0;
4>c;
c+=2)"margin"===d&&(l+=j.css(b,d+da[c],!0)),e?("content"===d&&(l-=parseFloat(M(b,"padding"+da[c]))||0),"margin"!==d&&(l-=parseFloat(M(b,"border"+da[c]+"Width"))||0)):(l+=
parseFloat(M(b,"padding"+da[c]))||0,"padding"!==d&&(l+=parseFloat(M(b,"border"+da[c]+"Width"))||0));
return l
}function Y(b,c,d){
var e="width"===c?b.offsetWidth:b.offsetHeight,l=!0,f=j.support.boxSizing&&"border-box"===j.css(b,"boxSizing");
if(0>=e||null==e){
e=M(b,c);
if(0>e||null==e)e=b.style[c];
if(va.test(e))return e;
l=f&&(j.support.boxSizingReliable||e===b.style[c]);
e=parseFloat(e)||0
}return e+B(b,c,d||(f?"border":"content"),l)+"px"
}function ca(b){
if(Ua[b])return Ua[b];
var c=j("<"+b+">").appendTo(u.body),
d=c.css("display");
c.remove();
if("none"===d||""===d){
ka=u.body.appendChild(ka||j.extend(u.createElement("iframe"),{
frameBorder:0,width:0,height:0
}));
if(!la||!ka.createElement)la=(ka.contentWindow||ka.contentDocument).document,la.write("<!doctype html><html><body>"),la.close();
c=la.body.appendChild(la.createElement(b));
d=M(c,"display");
u.body.removeChild(ka)
}return Ua[b]=d,d
}function F(b,c,d,e){
var l;
if(j.isArray(c))j.each(c,function(c,z){
d||vc.test(b)?e(b,z):F(b+"["+("object"==typeof z?c:"")+"]",
z,d,e)
});
else if(!d&&"object"===j.type(c))for(l in c)F(b+"["+l+"]",c[l],d,e);
else e(b,c)
}function vb(b){
return function(c,d){
"string"!=typeof c&&(d=c,c="*");
var e,l,f=c.toLowerCase().split(ea),g=0,p=f.length;
if(j.isFunction(d))for(;
g<p;
g++)e=f[g],(l=/^\+/.test(e))&&(e=e.substr(1)||"*"),e=b[e]=b[e]||[],e[l?"unshift":"push"](d)
}
}function wa(b,d,e,l,j,f){
j=j||d.dataTypes[0];
f=f||{

};
f[j]=!0;
var g;
j=b[j];
for(var p=0,m=j?j.length:0,q=b===Va;
p<m&&(q||!g);
p++)g=j[p](d,e,l),"string"==typeof g&&(!q||f[g]?g=
c:(d.dataTypes.unshift(g),g=wa(b,d,e,l,g,f)));
return(q||!g)&&!f["*"]&&(g=wa(b,d,e,l,"*",f)),g
}function wb(b,d){
var e,l,f=j.ajaxSettings.flatOptions||{

};
for(e in d)d[e]!==c&&((f[e]?b:l||(l={

}))[e]=d[e]);
l&&j.extend(!0,b,l)
}function xb(){
try{
return new b.XMLHttpRequest
}catch(c){

}
}function yb(){
return setTimeout(function(){
xa=c
},0),xa=j.now()
}function zb(b,c,d){
var e,l=0,f=ya.length,g=j.Deferred().always(function(){
delete p.elem
}),p=function(){
for(var c=xa||yb(),c=Math.max(0,m.startTime+m.duration-c),
d=1-(c/m.duration||0),z=0,e=m.tweens.length;
z<e;
z++)m.tweens[z].run(d);
return g.notifyWith(b,[m,d,c]),1>d&&e?c:(g.resolveWith(b,[m]),!1)
},m=g.promise({
elem:b,props:j.extend({

},c),opts:j.extend(!0,{
specialEasing:{

}
},d),originalProperties:c,originalOptions:d,startTime:xa||yb(),duration:d.duration,tweens:[],createTween:function(c,d){
var z=j.Tween(b,m.opts,c,d,m.opts.specialEasing[c]||m.opts.easing);
return m.tweens.push(z),z
},stop:function(c){
for(var d=0,z=c?m.tweens.length:0;
d<z;
d++)m.tweens[d].run(1);

return c?g.resolveWith(b,[m,c]):g.rejectWith(b,[m,c]),this
}
});
c=m.props;
d=m.opts.specialEasing;
var q,r,s,n;
for(e in c)if(q=j.camelCase(e),r=d[q],s=c[e],j.isArray(s)&&(r=s[1],s=c[e]=s[0]),e!==q&&(c[q]=s,delete c[e]),(n=j.cssHooks[q])&&"expand"in n)for(e in s=n.expand(s),delete c[q],s)e in c||(c[e]=s[e],d[e]=r);
else d[q]=r;
for(;
l<f;
l++)if(e=ya[l].call(m,b,c,m.opts))return e;
var t=m;
j.each(c,function(b,c){
for(var y=(qa[b]||[]).concat(qa["*"]),d=0,z=y.length;
d<z&&!y[d].call(t,b,c);
d++);

});
return j.isFunction(m.opts.start)&&
m.opts.start.call(b,m),j.fx.timer(j.extend(p,{
anim:m,queue:m.opts.queue,elem:b
})),m.progress(m.opts.progress).done(m.opts.done,m.opts.complete).fail(m.opts.fail).always(m.opts.always)
}function N(b,c,d,e,l){
return new N.prototype.init(b,c,d,e,l)
}function za(b,c){
var d,e={
height:b
},l=0;
for(c=c?1:0;
4>l;
l+=2-c)d=da[l],e["margin"+d]=e["padding"+d]=b;
return c&&(e.opacity=e.width=b),e
}function Ab(b){
return j.isWindow(b)?b:9===b.nodeType?b.defaultView||b.parentWindow:!1
}var Bb,Aa,u=b.document,xc=b.location,
yc=b.navigator,zc=b.jQuery,Ac=b.$,Cb=Array.prototype.push,X=Array.prototype.slice,Db=Array.prototype.indexOf,Bc=Object.prototype.toString,Wa=Object.prototype.hasOwnProperty,Xa=String.prototype.trim,j=function(b,c){
return new j.fn.init(b,c,Bb)
},Ba=/[\-+]?(?:\d*\.|)\d+(?:[eE][\-+]?\d+|)/.source,Cc=/\S/,ea=/\s+/,Dc=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,Ec=/^(?:[^#<]*(<[\w\W]+>)[^>]*$|#([\w\-]*)$)/,Eb=/^<(\w+)\s*\/?>(?:<\/\1>|)$/,Fc=/^[\],:{

}\s]*$/,Gc=/(?:^|:|,)(?:\s*\[)+/g,Hc=/\\(?:["\\\/bfnrt]|u[\da-fA-F]{
4
})/g,
Ic=/"[^"\\\r\n]*"|true|false|null|-?(?:\d\d*\.|)\d+(?:[eE][\-+]?\d+|)/g,Jc=/^-ms-/,Kc=/-([\da-z])/gi,Lc=function(b,c){
return(c+"").toUpperCase()
},Ca=function(){
u.addEventListener?(u.removeEventListener("DOMContentLoaded",Ca,!1),j.ready()):"complete"===u.readyState&&(u.detachEvent("onreadystatechange",Ca),j.ready())
},Fb={

};
j.fn=j.prototype={
constructor:j,init:function(b,d,e){
var l,f;
if(!b)return this;
if(b.nodeType)return this.context=this[0]=b,this.length=1,this;
if("string"==typeof b){
"<"===b.charAt(0)&&
">"===b.charAt(b.length-1)&&3<=b.length?l=[null,b,null]:l=Ec.exec(b);
if(l&&(l[1]||!d)){
if(l[1])return d=d instanceof j?d[0]:d,f=d&&d.nodeType?d.ownerDocument||d:u,b=j.parseHTML(l[1],f,!0),Eb.test(l[1])&&j.isPlainObject(d)&&this.attr.call(b,d,!0),j.merge(this,b);
if((d=u.getElementById(l[2]))&&d.parentNode){
if(d.id!==l[2])return e.find(b);
this.length=1;
this[0]=d
}return this.context=u,this.selector=b,this
}return!d||d.jquery?(d||e).find(b):this.constructor(d).find(b)
}return j.isFunction(b)?e.ready(b):
(b.selector!==c&&(this.selector=b.selector,this.context=b.context),j.makeArray(b,this))
},selector:"",jquery:"1.8.2",length:0,size:function(){
return this.length
},toArray:function(){
return X.call(this)
},get:function(b){
return null==b?this.toArray():0>b?this[this.length+b]:this[b]
},pushStack:function(b,c,d){
b=j.merge(this.constructor(),b);
return b.prevObject=this,b.context=this.context,"find"===c?b.selector=this.selector+(this.selector?" ":"")+d:c&&(b.selector=this.selector+"."+c+"("+d+")"),b
},each:function(b,
c){
return j.each(this,b,c)
},ready:function(b){
return j.ready.promise().done(b),this
},eq:function(b){
return b=+b,-1===b?this.slice(b):this.slice(b,b+1)
},first:function(){
return this.eq(0)
},last:function(){
return this.eq(-1)
},slice:function(){
return this.pushStack(X.apply(this,arguments),"slice",X.call(arguments).join(","))
},map:function(b){
return this.pushStack(j.map(this,function(c,d){
return b.call(c,d,c)
}))
},end:function(){
return this.prevObject||this.constructor(null)
},push:Cb,sort:[].sort,splice:[].splice
};

j.fn.init.prototype=j.fn;
j.extend=j.fn.extend=function(){
var b,d,e,l,f,g,K=arguments[0]||{

},p=1,m=arguments.length,q=!1;
"boolean"==typeof K&&(q=K,K=arguments[1]||{

},p=2);
"object"!=typeof K&&!j.isFunction(K)&&(K={

});
for(m===p&&(K=this,--p);
p<m;
p++)if(null!=(b=arguments[p]))for(d in b)e=K[d],l=b[d],K!==l&&(q&&l&&(j.isPlainObject(l)||(f=j.isArray(l)))?(f?(f=!1,g=e&&j.isArray(e)?e:[]):g=e&&j.isPlainObject(e)?e:{

},K[d]=j.extend(q,g,l)):l!==c&&(K[d]=l));
return K
};
j.extend({
noConflict:function(c){
return b.$===
j&&(b.$=Ac),c&&b.jQuery===j&&(b.jQuery=zc),j
},isReady:!1,readyWait:1,holdReady:function(b){
b?j.readyWait++:j.ready(!0)
},ready:function(b){
if(!(!0===b?--j.readyWait:j.isReady)){
if(!u.body)return setTimeout(j.ready,1);
j.isReady=!0;
!0!==b&&0<--j.readyWait||(Aa.resolveWith(u,[j]),j.fn.trigger&&j(u).trigger("ready").off("ready"))
}
},isFunction:function(b){
return"function"===j.type(b)
},isArray:Array.isArray||function(b){
return"array"===j.type(b)
},isWindow:function(b){
return null!=b&&b==b.window
},isNumeric:function(b){
return!isNaN(parseFloat(b))&&
isFinite(b)
},type:function(b){
return null==b?String(b):Fb[Bc.call(b)]||"object"
},isPlainObject:function(b){
if(!b||"object"!==j.type(b)||b.nodeType||j.isWindow(b))return!1;
try{
if(b.constructor&&!Wa.call(b,"constructor")&&!Wa.call(b.constructor.prototype,"isPrototypeOf"))return!1
}catch(d){
return!1
}for(var e in b);
return e===c||Wa.call(b,e)
},isEmptyObject:function(b){
for(var c in b)return!1;
return!0
},error:function(b){
throw Error(b);

},parseHTML:function(b,c,d){
var e;
return!b||"string"!=typeof b?null:
("boolean"==typeof c&&(d=c,c=0),c=c||u,(e=Eb.exec(b))?[c.createElement(e[1])]:(e=j.buildFragment([b],c,d?null:[]),j.merge([],(e.cacheable?j.clone(e.fragment):e.fragment).childNodes)))
},parseJSON:function(c){
if(!c||"string"!=typeof c)return null;
c=j.trim(c);
if(b.JSON&&b.JSON.parse)return b.JSON.parse(c);
if(Fc.test(c.replace(Hc,"@").replace(Ic,"]").replace(Gc,"")))return(new Function("return "+c))();
j.error("Invalid JSON: "+c)
},parseXML:function(y){
var d,e;
if(!y||"string"!=typeof y)return null;
try{
b.DOMParser?
(e=new DOMParser,d=e.parseFromString(y,"text/xml")):(d=new ActiveXObject("Microsoft.XMLDOM"),d.async="false",d.loadXML(y))
}catch(l){
d=c
}return(!d||!d.documentElement||d.getElementsByTagName("parsererror").length)&&j.error("Invalid XML: "+y),d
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
each:function(b,d,e){
var l,f=0,g=b.length,K=g===c||j.isFunction(b);
if(e)if(K)for(l in b){
if(!1===d.apply(b[l],e))break
}else for(;
f<g&&!1!==d.apply(b[f++],e);
);
else if(K)for(l in b){
if(!1===d.call(b[l],l,b[l]))break
}else for(;
f<g&&!1!==d.call(b[f],f,b[f++]);
);
return b
},trim:Xa&&!Xa.call("\ufeff\u00a0")?function(b){
return null==b?"":Xa.call(b)
}:function(b){
return null==b?"":(b+"").replace(Dc,"")
},makeArray:function(b,c){
var d,e=c||[];
return null!=b&&(d=j.type(b),null==b.length||"string"===d||"function"===
d||"regexp"===d||j.isWindow(b)?Cb.call(e,b):j.merge(e,b)),e
},inArray:function(b,c,d){
var e;
if(c){
if(Db)return Db.call(c,b,d);
e=c.length;
for(d=d?0>d?Math.max(0,e+d):d:0;
d<e;
d++)if(d in c&&c[d]===b)return d
}return-1
},merge:function(b,d){
var e=d.length,l=b.length,j=0;
if("number"==typeof e)for(;
j<e;
j++)b[l++]=d[j];
else for(;
d[j]!==c;
)b[l++]=d[j++];
return b.length=l,b
},grep:function(b,c,d){
var e,l=[],j=0,f=b.length;
for(d=!!d;
j<f;
j++)e=!!c(b[j],j),d!==e&&l.push(b[j]);
return l
},map:function(b,d,e){
var l,
f,g=[],K=0,p=b.length;
if(b instanceof j||p!==c&&"number"==typeof p&&(0<p&&b[0]&&b[p-1]||0===p||j.isArray(b)))for(;
K<p;
K++)l=d(b[K],K,e),null!=l&&(g[g.length]=l);
else for(f in b)l=d(b[f],f,e),null!=l&&(g[g.length]=l);
return g.concat.apply([],g)
},guid:1,proxy:function(b,d){
var e,l,f;
return"string"==typeof d&&(e=b[d],d=b,b=e),j.isFunction(b)?(l=X.call(arguments,2),f=function(){
return b.apply(d,l.concat(X.call(arguments)))
},f.guid=b.guid=b.guid||j.guid++,f):c
},access:function(b,d,e,l,f,g,K){
var p,m=null==
e,q=0,r=b.length;
if(e&&"object"==typeof e){
for(q in e)j.access(b,d,q,e[q],1,g,l);
f=1
}else if(l!==c){
p=K===c&&j.isFunction(l);
m&&(p?(p=d,d=function(b,c,d){
return p.call(j(b),d)
}):(d.call(b,l),d=null));
if(d)for(;
q<r;
q++)d(b[q],e,p?l.call(b[q],q,d(b[q],e)):l,K);
f=1
}return f?b:m?d.call(b):r?d(b[0],e):g
},now:function(){
return(new Date).getTime()
}
});
j.ready.promise=function(c){
if(!Aa)if(Aa=j.Deferred(),"complete"===u.readyState)setTimeout(j.ready,1);
else if(u.addEventListener)u.addEventListener("DOMContentLoaded",
Ca,!1),b.addEventListener("load",j.ready,!1);
else{
u.attachEvent("onreadystatechange",Ca);
b.attachEvent("onload",j.ready);
var d=!1;
try{
d=null==b.frameElement&&u.documentElement
}catch(e){

}d&&d.doScroll&&function sc(){
if(!j.isReady){
try{
d.doScroll("left")
}catch(b){
return setTimeout(sc,50)
}j.ready()
}
}()
}return Aa.promise(c)
};
j.each("Boolean Number String Function Array Date RegExp Object".split(" "),function(b,c){
Fb["[object "+c+"]"]=c.toLowerCase()
});
Bb=j(u);
var Gb={

};
j.Callbacks=function(b){
var d;
if("string"==
typeof b){
if(!(d=Gb[b])){
d=b;
var e=Gb[d]={

};
d=(j.each(d.split(ea),function(b,c){
e[c]=!0
}),e)
}
}else d=j.extend({

},b);
b=d;
var l,f,g,p,m,q,r=[],s=!b.once&&[],n=function(c){
l=b.memory&&c;
f=!0;
q=p||0;
p=0;
m=r.length;
for(g=!0;
r&&q<m;
q++)if(!1===r[q].apply(c[0],c[1])&&b.stopOnFalse){
l=!1;
break
}g=!1;
r&&(s?s.length&&n(s.shift()):l?r=[]:t.disable())
},t={
add:function(){
if(r){
var c=r.length;
(function wc(c){
j.each(c,function(c,d){
var e=j.type(d);
"function"===e&&(!b.unique||!t.has(d))?r.push(d):d&&d.length&&"string"!==
e&&wc(d)
})
})(arguments);
g?m=r.length:l&&(p=c,n(l))
}return this
},remove:function(){
return r&&j.each(arguments,function(b,c){
for(var d;
-1<(d=j.inArray(c,r,d));
)r.splice(d,1),g&&(d<=m&&m--,d<=q&&q--)
}),this
},has:function(b){
return-1<j.inArray(b,r)
},empty:function(){
return r=[],this
},disable:function(){
return r=s=l=c,this
},disabled:function(){
return!r
},lock:function(){
return s=c,l||t.disable(),this
},locked:function(){
return!s
},fireWith:function(b,c){
return c=c||[],c=[b,c.slice?c.slice():c],r&&(!f||s)&&
(g?s.push(c):n(c)),this
},fire:function(){
return t.fireWith(this,arguments),this
},fired:function(){
return!!f
}
};
return t
};
j.extend({
Deferred:function(b){
var c=[["resolve","done",j.Callbacks("once memory"),"resolved"],["reject","fail",j.Callbacks("once memory"),"rejected"],["notify","progress",j.Callbacks("memory")]],d="pending",e={
state:function(){
return d
},always:function(){
return l.done(arguments).fail(arguments),this
},then:function(){
var b=arguments;
return j.Deferred(function(d){
j.each(c,function(c,
y){
var e=y[0],z=b[c];
l[y[1]](j.isFunction(z)?function(){
var b=z.apply(this,arguments);
b&&j.isFunction(b.promise)?b.promise().done(d.resolve).fail(d.reject).progress(d.notify):d[e+"With"](this===l?d:this,[b])
}:d[e])
});
b=null
}).promise()
},promise:function(b){
return null!=b?j.extend(b,e):e
}
},l={

};
return e.pipe=e.then,j.each(c,function(b,y){
var j=y[2],f=y[3];
e[y[1]]=j.add;
f&&j.add(function(){
d=f
},c[b^1][2].disable,c[2][2].lock);
l[y[0]]=j.fire;
l[y[0]+"With"]=j.fireWith
}),e.promise(l),b&&b.call(l,l),l
},
when:function(b){
var c=0,d=X.call(arguments),e=d.length,l=1!==e||b&&j.isFunction(b.promise)?e:0,f=1===l?b:j.Deferred(),g=function(b,c,d){
return function(y){
c[b]=this;
d[b]=1<arguments.length?X.call(arguments):y;
d===p?f.notifyWith(c,d):--l||f.resolveWith(c,d)
}
},p,m,q;
if(1<e){
p=Array(e);
m=Array(e);
for(q=Array(e);
c<e;
c++)d[c]&&j.isFunction(d[c].promise)?d[c].promise().done(g(c,q,d)).fail(f.reject).progress(g(c,m,p)):--l
}return l||f.resolveWith(q,d),f.promise()
}
});
var Mc=j,Ya,L,Da,fa,Ea,Fa,Q,ga,Ga,Za,
ra,Hb,G=u.createElement("div");
G.setAttribute("className","t");
G.innerHTML="  <link/><table></table><a href='/a'>a</a><input type='checkbox'/>";
Da=G.getElementsByTagName("*");
fa=G.getElementsByTagName("a")[0];
fa.style.cssText="top:1px;
float:left;
opacity:.5";
if(!Da||!Da.length)Ya={

};
else{
Ea=u.createElement("select");
Fa=Ea.appendChild(u.createElement("option"));
Q=G.getElementsByTagName("input")[0];
L={
leadingWhitespace:3===G.firstChild.nodeType,tbody:!G.getElementsByTagName("tbody").length,htmlSerialize:!!G.getElementsByTagName("link").length,
style:/top/.test(fa.getAttribute("style")),hrefNormalized:"/a"===fa.getAttribute("href"),opacity:/^0.5/.test(fa.style.opacity),cssFloat:!!fa.style.cssFloat,checkOn:"on"===Q.value,optSelected:Fa.selected,getSetAttribute:"t"!==G.className,enctype:!!u.createElement("form").enctype,html5Clone:"<:nav></:nav>"!==u.createElement("nav").cloneNode(!0).outerHTML,boxModel:"CSS1Compat"===u.compatMode,submitBubbles:!0,changeBubbles:!0,focusinBubbles:!1,deleteExpando:!0,noCloneEvent:!0,inlineBlockNeedsLayout:!1,
shrinkWrapBlocks:!1,reliableMarginRight:!0,boxSizingReliable:!0,pixelPosition:!1
};
Q.checked=!0;
L.noCloneChecked=Q.cloneNode(!0).checked;
Ea.disabled=!0;
L.optDisabled=!Fa.disabled;
try{
delete G.test
}catch(Od){
L.deleteExpando=!1
}!G.addEventListener&&G.attachEvent&&G.fireEvent&&(G.attachEvent("onclick",Hb=function(){
L.noCloneEvent=!1
}),G.cloneNode(!0).fireEvent("onclick"),G.detachEvent("onclick",Hb));
Q=u.createElement("input");
Q.value="t";
Q.setAttribute("type","radio");
L.radioValue="t"===Q.value;
Q.setAttribute("checked",
"checked");
Q.setAttribute("name","t");
G.appendChild(Q);
ga=u.createDocumentFragment();
ga.appendChild(G.lastChild);
L.checkClone=ga.cloneNode(!0).cloneNode(!0).lastChild.checked;
L.appendChecked=Q.checked;
ga.removeChild(Q);
ga.appendChild(G);
if(G.attachEvent)for(Za in{
submit:!0,change:!0,focusin:!0
})Ga="on"+Za,(ra=Ga in G)||(G.setAttribute(Ga,"return;
"),ra="function"==typeof G[Ga]),L[Za+"Bubbles"]=ra;
Ya=(j(function(){
var c,d,e,l,j=u.getElementsByTagName("body")[0];
j&&(c=u.createElement("div"),c.style.cssText=
"visibility:hidden;
border:0;
width:0;
height:0;
position:static;
top:0;
margin-top:1px",j.insertBefore(c,j.firstChild),d=u.createElement("div"),c.appendChild(d),d.innerHTML="<table><tr><td></td><td>t</td></tr></table>",e=d.getElementsByTagName("td"),e[0].style.cssText="padding:0;
margin:0;
border:0;
display:none",ra=0===e[0].offsetHeight,e[0].style.display="",e[1].style.display="none",L.reliableHiddenOffsets=ra&&0===e[0].offsetHeight,d.innerHTML="",d.style.cssText="box-sizing:border-box;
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
L.boxSizing=4===d.offsetWidth,L.doesNotIncludeMarginInBodyOffset=1!==j.offsetTop,b.getComputedStyle&&(L.pixelPosition="1%"!==(b.getComputedStyle(d,null)||{

}).top,L.boxSizingReliable="4px"===(b.getComputedStyle(d,null)||{
width:"4px"
}).width,l=u.createElement("div"),l.style.cssText=d.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
",l.style.marginRight=l.style.width="0",d.style.width="1px",d.appendChild(l),L.reliableMarginRight=!parseFloat((b.getComputedStyle(l,null)||{

}).marginRight)),
"undefined"!=typeof d.style.zoom&&(d.innerHTML="",d.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
width:1px;
padding:1px;
display:inline;
zoom:1",L.inlineBlockNeedsLayout=3===d.offsetWidth,d.style.display="block",d.style.overflow="visible",d.innerHTML="<div></div>",d.firstChild.style.width="5px",L.shrinkWrapBlocks=3!==d.offsetWidth,c.style.zoom=1),j.removeChild(c))
}),ga.removeChild(G),Da=fa=Ea=Fa=Q=ga=G=null,L)
}Mc.support=Ya;
var rc=/(?:\{
[\s\S]*\
}|\[[\s\S]*\])$/,qc=/([A-Z])/g;

j.extend({
cache:{

},deletedIds:[],uuid:0,expando:"jQuery"+(j.fn.jquery+Math.random()).replace(/\D/g,""),noData:{
embed:!0,object:"clsid:D27CDB6E-AE6D-11cf-96B8-444553540000",applet:!0
},hasData:function(b){
return b=b.nodeType?j.cache[b[j.expando]]:b[j.expando],!!b&&!f(b)
},data:function(b,d,e,l){
if(j.acceptData(b)){
var f,g,p=j.expando,m="string"==typeof d,q=b.nodeType,r=q?j.cache:b,s=q?b[p]:b[p]&&p;
if(s&&r[s]&&(l||r[s].data)||!(m&&e===c)){
s||(q?b[p]=s=j.deletedIds.pop()||j.guid++:s=p);
r[s]||(r[s]={

},
q||(r[s].toJSON=j.noop));
if("object"==typeof d||"function"==typeof d)l?r[s]=j.extend(r[s],d):r[s].data=j.extend(r[s].data,d);
return f=r[s],l||(f.data||(f.data={

}),f=f.data),e!==c&&(f[j.camelCase(d)]=e),m?(g=f[d],null==g&&(g=f[j.camelCase(d)])):g=f,g
}
}
},removeData:function(b,c,d){
if(j.acceptData(b)){
var e,l,g,p=b.nodeType,m=p?j.cache:b,q=p?b[j.expando]:j.expando;
if(m[q]){
if(c&&(e=d?m[q]:m[q].data)){
j.isArray(c)||(c in e?c=[c]:(c=j.camelCase(c),c in e?c=[c]:c=c.split(" ")));
l=0;
for(g=c.length;
l<g;
l++)delete e[c[l]];

if(!(d?f:j.isEmptyObject)(e))return
}if(d||!(delete m[q].data,!f(m[q])))p?j.cleanData([b],!0):j.support.deleteExpando||m!=m.window?delete m[q]:m[q]=null
}
}
},_data:function(b,c,d){
return j.data(b,c,d,!0)
},acceptData:function(b){
var c=b.nodeName&&j.noData[b.nodeName.toLowerCase()];
return!c||!0!==c&&b.getAttribute("classid")===c
}
});
j.fn.extend({
data:function(b,e){
var l,f,g,p,m,q=this[0],r=0,s=null;
if(b===c){
if(this.length&&(s=j.data(q),1===q.nodeType&&!j._data(q,"parsedAttrs"))){
g=q.attributes;
for(m=g.length;
r<
m;
r++)p=g[r].name,p.indexOf("data-")||(p=j.camelCase(p.substring(5)),d(q,p,s[p]));
j._data(q,"parsedAttrs",!0)
}return s
}return"object"==typeof b?this.each(function(){
j.data(this,b)
}):(l=b.split(".",2),l[1]=l[1]?"."+l[1]:"",f=l[1]+"!",j.access(this,function(e){
if(e===c)return s=this.triggerHandler("getData"+f,[l[0]]),s===c&&q&&(s=j.data(q,b),s=d(q,b,s)),s===c&&l[1]?this.data(l[0]):s;
l[1]=e;
this.each(function(){
var c=j(this);
c.triggerHandler("setData"+f,l);
j.data(this,b,e);
c.triggerHandler("changeData"+
f,l)
})
},null,e,1<arguments.length,null,!1))
},removeData:function(b){
return this.each(function(){
j.removeData(this,b)
})
}
});
j.extend({
queue:function(b,c,d){
var e;
if(b)return c=(c||"fx")+"queue",e=j._data(b,c),d&&(!e||j.isArray(d)?e=j._data(b,c,j.makeArray(d)):e.push(d)),e||[]
},dequeue:function(b,c){
c=c||"fx";
var d=j.queue(b,c),e=d.length,l=d.shift(),f=j._queueHooks(b,c),g=function(){
j.dequeue(b,c)
};
"inprogress"===l&&(l=d.shift(),e--);
l&&("fx"===c&&d.unshift("inprogress"),delete f.stop,l.call(b,g,f));

!e&&f&&f.empty.fire()
},_queueHooks:function(b,c){
var d=c+"queueHooks";
return j._data(b,d)||j._data(b,d,{
empty:j.Callbacks("once memory").add(function(){
j.removeData(b,c+"queue",!0);
j.removeData(b,d,!0)
})
})
}
});
j.fn.extend({
queue:function(b,d){
var e=2;
return"string"!=typeof b&&(d=b,b="fx",e--),arguments.length<e?j.queue(this[0],b):d===c?this:this.each(function(){
var c=j.queue(this,b,d);
j._queueHooks(this,b);
"fx"===b&&"inprogress"!==c[0]&&j.dequeue(this,b)
})
},dequeue:function(b){
return this.each(function(){
j.dequeue(this,
b)
})
},delay:function(b,c){
return b=j.fx?j.fx.speeds[b]||b:b,c=c||"fx",this.queue(c,function(c,d){
var e=setTimeout(c,b);
d.stop=function(){
clearTimeout(e)
}
})
},clearQueue:function(b){
return this.queue(b||"fx",[])
},promise:function(b,d){
var e,l=1,f=j.Deferred(),g=this,p=this.length,m=function(){
--l||f.resolveWith(g,[g])
};
"string"!=typeof b&&(d=b,b=c);
for(b=b||"fx";
p--;
)(e=j._data(g[p],b+"queueHooks"))&&e.empty&&(l++,e.empty.add(m));
return m(),f.promise(d)
}
});
var Z,Ib,Jb,Kb=/[\t\r\n]/g,Nc=/\r/g,Oc=/^(?:button|input)$/i,
Pc=/^(?:button|input|object|select|textarea)$/i,Qc=/^a(?:rea|)$/i,Lb=/^(?:autofocus|autoplay|async|checked|controls|defer|disabled|hidden|loop|multiple|open|readonly|required|scoped|selected)$/i,Mb=j.support.getSetAttribute;
j.fn.extend({
attr:function(b,c){
return j.access(this,j.attr,b,c,1<arguments.length)
},removeAttr:function(b){
return this.each(function(){
j.removeAttr(this,b)
})
},prop:function(b,c){
return j.access(this,j.prop,b,c,1<arguments.length)
},removeProp:function(b){
return b=j.propFix[b]||
b,this.each(function(){
try{
this[b]=c,delete this[b]
}catch(d){

}
})
},addClass:function(b){
var c,d,e,l,f,g,p;
if(j.isFunction(b))return this.each(function(c){
j(this).addClass(b.call(this,c,this.className))
});
if(b&&"string"==typeof b){
c=b.split(ea);
d=0;
for(e=this.length;
d<e;
d++)if(l=this[d],1===l.nodeType)if(!l.className&&1===c.length)l.className=b;
else{
f=" "+l.className+" ";
g=0;
for(p=c.length;
g<p;
g++)0>f.indexOf(" "+c[g]+" ")&&(f+=c[g]+" ");
l.className=j.trim(f)
}
}return this
},removeClass:function(b){
var d,
e,l,f,g,p,m;
if(j.isFunction(b))return this.each(function(c){
j(this).removeClass(b.call(this,c,this.className))
});
if(b&&"string"==typeof b||b===c){
d=(b||"").split(ea);
p=0;
for(m=this.length;
p<m;
p++)if(l=this[p],1===l.nodeType&&l.className){
e=(" "+l.className+" ").replace(Kb," ");
f=0;
for(g=d.length;
f<g;
f++)for(;
0<=e.indexOf(" "+d[f]+" ");
)e=e.replace(" "+d[f]+" "," ");
l.className=b?j.trim(e):""
}
}return this
},toggleClass:function(b,c){
var d=typeof b,e="boolean"==typeof c;
return j.isFunction(b)?this.each(function(d){
j(this).toggleClass(b.call(this,
d,this.className,c),c)
}):this.each(function(){
if("string"===d)for(var l,f=0,g=j(this),p=c,m=b.split(ea);
l=m[f++];
)p=e?p:!g.hasClass(l),g[p?"addClass":"removeClass"](l);
else if("undefined"===d||"boolean"===d)this.className&&j._data(this,"__className__",this.className),this.className=this.className||!1===b?"":j._data(this,"__className__")||""
})
},hasClass:function(b){
b=" "+b+" ";
for(var c=0,d=this.length;
c<d;
c++)if(1===this[c].nodeType&&0<=(" "+this[c].className+" ").replace(Kb," ").indexOf(b))return!0;

return!1
},val:function(b){
var d,e,l,f=this[0];
if(arguments.length)return l=j.isFunction(b),this.each(function(e){
var f,g=j(this);
if(1===this.nodeType&&(l?f=b.call(this,e,g.val()):f=b,null==f?f="":"number"==typeof f?f+="":j.isArray(f)&&(f=j.map(f,function(b){
return null==b?"":b+""
})),d=j.valHooks[this.type]||j.valHooks[this.nodeName.toLowerCase()],!d||!("set"in d)||d.set(this,f,"value")===c))this.value=f
});
if(f)return d=j.valHooks[f.type]||j.valHooks[f.nodeName.toLowerCase()],d&&"get"in d&&(e=d.get(f,
"value"))!==c?e:(e=f.value,"string"==typeof e?e.replace(Nc,""):null==e?"":e)
}
});
j.extend({
valHooks:{
option:{
get:function(b){
var c=b.attributes.value;
return!c||c.specified?b.value:b.text
}
},select:{
get:function(b){
var c,d,e=b.selectedIndex,l=[],f=b.options,g="select-one"===b.type;
if(0>e)return null;
b=g?e:0;
for(d=g?e+1:f.length;
b<d;
b++)if(c=f[b],c.selected&&(j.support.optDisabled?!c.disabled:null===c.getAttribute("disabled"))&&(!c.parentNode.disabled||!j.nodeName(c.parentNode,"optgroup"))){
c=j(c).val();

if(g)return c;
l.push(c)
}return g&&!l.length&&f.length?j(f[e]).val():l
},set:function(b,c){
var d=j.makeArray(c);
return j(b).find("option").each(function(){
this.selected=0<=j.inArray(j(this).val(),d)
}),d.length||(b.selectedIndex=-1),d
}
}
},attrFn:{

},attr:function(b,d,e,l){
var f,g,p=b.nodeType;
if(b&&!(3===p||8===p||2===p)){
if(l&&j.isFunction(j.fn[d]))return j(b)[d](e);
if("undefined"==typeof b.getAttribute)return j.prop(b,d,e);
(l=1!==p||!j.isXMLDoc(b))&&(d=d.toLowerCase(),g=j.attrHooks[d]||(Lb.test(d)?Ib:
Z));
if(e!==c){
if(null===e){
j.removeAttr(b,d);
return
}return g&&"set"in g&&l&&(f=g.set(b,e,d))!==c?f:(b.setAttribute(d,e+""),e)
}return g&&"get"in g&&l&&null!==(f=g.get(b,d))?f:(f=b.getAttribute(d),null===f?c:f)
}
},removeAttr:function(b,c){
var d,e,l,f,g=0;
if(c&&1===b.nodeType)for(e=c.split(ea);
g<e.length;
g++)(l=e[g])&&(d=j.propFix[l]||l,f=Lb.test(l),f||j.attr(b,l,""),b.removeAttribute(Mb?l:d),f&&d in b&&(b[d]=!1))
},attrHooks:{
type:{
set:function(b,c){
if(Oc.test(b.nodeName)&&b.parentNode)j.error("type property can't be changed");

else if(!j.support.radioValue&&"radio"===c&&j.nodeName(b,"input")){
var d=b.value;
return b.setAttribute("type",c),d&&(b.value=d),c
}
}
},value:{
get:function(b,c){
return Z&&j.nodeName(b,"button")?Z.get(b,c):c in b?b.value:null
},set:function(b,c,d){
if(Z&&j.nodeName(b,"button"))return Z.set(b,c,d);
b.value=c
}
}
},propFix:{
tabindex:"tabIndex",readonly:"readOnly","for":"htmlFor","class":"className",maxlength:"maxLength",cellspacing:"cellSpacing",cellpadding:"cellPadding",rowspan:"rowSpan",colspan:"colSpan",usemap:"useMap",
frameborder:"frameBorder",contenteditable:"contentEditable"
},prop:function(b,d,e){
var l,f,g,p=b.nodeType;
if(b&&!(3===p||8===p||2===p))return g=1!==p||!j.isXMLDoc(b),g&&(d=j.propFix[d]||d,f=j.propHooks[d]),e!==c?f&&"set"in f&&(l=f.set(b,e,d))!==c?l:b[d]=e:f&&"get"in f&&null!==(l=f.get(b,d))?l:b[d]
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
var e,
l=j.prop(b,d);
return!0===l||"boolean"!=typeof l&&(e=b.getAttributeNode(d))&&!1!==e.nodeValue?d.toLowerCase():c
},set:function(b,c,d){
var e;
return!1===c?j.removeAttr(b,d):(e=j.propFix[d]||d,e in b&&(b[e]=!0),b.setAttribute(d,d.toLowerCase())),d
}
};
Mb||(Jb={
name:!0,id:!0,coords:!0
},Z=j.valHooks.button={
get:function(b,d){
var e;
return e=b.getAttributeNode(d),e&&(Jb[d]?""!==e.value:e.specified)?e.value:c
},set:function(b,c,d){
var e=b.getAttributeNode(d);
return e||(e=u.createAttribute(d),b.setAttributeNode(e)),
e.value=c+""
}
},j.each(["width","height"],function(b,c){
j.attrHooks[c]=j.extend(j.attrHooks[c],{
set:function(b,d){
if(""===d)return b.setAttribute(c,"auto"),d
}
})
}),j.attrHooks.contenteditable={
get:Z.get,set:function(b,c,d){
""===c&&(c="false");
Z.set(b,c,d)
}
});
j.support.hrefNormalized||j.each(["href","src","width","height"],function(b,d){
j.attrHooks[d]=j.extend(j.attrHooks[d],{
get:function(b){
b=b.getAttribute(d,2);
return null===b?c:b
}
})
});
j.support.style||(j.attrHooks.style={
get:function(b){
return b.style.cssText.toLowerCase()||
c
},set:function(b,c){
return b.style.cssText=c+""
}
});
j.support.optSelected||(j.propHooks.selected=j.extend(j.propHooks.selected,{
get:function(b){
b=b.parentNode;
return b&&(b.selectedIndex,b.parentNode&&b.parentNode.selectedIndex),null
}
}));
j.support.enctype||(j.propFix.enctype="encoding");
j.support.checkOn||j.each(["radio","checkbox"],function(){
j.valHooks[this]={
get:function(b){
return null===b.getAttribute("value")?"on":b.value
}
}
});
j.each(["radio","checkbox"],function(){
j.valHooks[this]=j.extend(j.valHooks[this],
{
set:function(b,c){
if(j.isArray(c))return b.checked=0<=j.inArray(j(b).val(),c)
}
})
});
var $a=/^(?:textarea|input|select)$/i,Nb=/^([^\.]*|)(?:\.(.+)|)$/,Rc=/(?:^|\s)hover(\.\S+|)\b/,Sc=/^key/,Tc=/^(?:mouse|contextmenu)|click/,Ob=/^(?:focusinfocus|focusoutblur)$/,Pb=function(b){
return j.event.special.hover?b:b.replace(Rc,"mouseenter$1 mouseleave$1")
};
j.event={
add:function(b,d,e,l,f){
var g,p,m,q,r,s,n,t,v;
if(!(3===b.nodeType||8===b.nodeType||!d||!e||!(g=j._data(b)))){
e.handler&&(n=e,e=n.handler,f=n.selector);

e.guid||(e.guid=j.guid++);
(m=g.events)||(g.events=m={

});
(p=g.handle)||(g.handle=p=function(b){
return"undefined"!=typeof j&&(!b||j.event.triggered!==b.type)?j.event.dispatch.apply(p.elem,arguments):c
},p.elem=b);
d=j.trim(Pb(d)).split(" ");
for(g=0;
g<d.length;
g++){
q=Nb.exec(d[g])||[];
r=q[1];
s=(q[2]||"").split(".").sort();
v=j.event.special[r]||{

};
r=(f?v.delegateType:v.bindType)||r;
v=j.event.special[r]||{

};
q=j.extend({
type:r,origType:q[1],data:l,handler:e,guid:e.guid,selector:f,needsContext:f&&j.expr.match.needsContext.test(f),
namespace:s.join(".")
},n);
t=m[r];
if(!t&&(t=m[r]=[],t.delegateCount=0,!v.setup||!1===v.setup.call(b,l,s,p)))b.addEventListener?b.addEventListener(r,p,!1):b.attachEvent&&b.attachEvent("on"+r,p);
v.add&&(v.add.call(b,q),q.handler.guid||(q.handler.guid=e.guid));
f?t.splice(t.delegateCount++,0,q):t.push(q);
j.event.global[r]=!0
}b=null
}
},global:{

},remove:function(b,c,d,e,l){
var f,g,p,m,q,r,s,n,t,v,u=j.hasData(b)&&j._data(b);
if(u&&(s=u.events)){
c=j.trim(Pb(c||"")).split(" ");
for(f=0;
f<c.length;
f++)if(g=Nb.exec(c[f])||
[],p=m=g[1],g=g[2],p){
n=j.event.special[p]||{

};
p=(e?n.delegateType:n.bindType)||p;
t=s[p]||[];
q=t.length;
g=g?RegExp("(^|\\.)"+g.split(".").sort().join("\\.(?:.*\\.|)")+"(\\.|$)"):null;
for(r=0;
r<t.length;
r++)v=t[r],(l||m===v.origType)&&(!d||d.guid===v.guid)&&(!g||g.test(v.namespace))&&(!e||e===v.selector||"**"===e&&v.selector)&&(t.splice(r--,1),v.selector&&t.delegateCount--,n.remove&&n.remove.call(b,v));
0===t.length&&q!==t.length&&((!n.teardown||!1===n.teardown.call(b,g,u.handle))&&j.removeEvent(b,
p,u.handle),delete s[p])
}else for(p in s)j.event.remove(b,p+c[f],d,e,!0);
j.isEmptyObject(s)&&(delete u.handle,j.removeData(b,"events",!0))
}
},customEvent:{
getData:!0,setData:!0,changeData:!0
},trigger:function(d,e,l,f){
if(!l||3!==l.nodeType&&8!==l.nodeType){
var g,p,m,q,r,s,n,t=d.type||d;
q=[];
if(!Ob.test(t+j.event.triggered)&&(0<=t.indexOf("!")&&(t=t.slice(0,-1),g=!0),0<=t.indexOf(".")&&(q=t.split("."),t=q.shift(),q.sort()),l&&!j.event.customEvent[t]||j.event.global[t]))if(d="object"==typeof d?d[j.expando]?
d:new j.Event(t,d):new j.Event(t),d.type=t,d.isTrigger=!0,d.exclusive=g,d.namespace=q.join("."),d.namespace_re=d.namespace?RegExp("(^|\\.)"+q.join("\\.(?:.*\\.|)")+"(\\.|$)"):null,q=0>t.indexOf(":")?"on"+t:"",l){
if(d.result=c,d.target||(d.target=l),e=null!=e?j.makeArray(e):[],e.unshift(d),r=j.event.special[t]||{

},!(r.trigger&&!1===r.trigger.apply(l,e))){
n=[[l,r.bindType||t]];
if(!f&&!r.noBubble&&!j.isWindow(l)){
p=r.delegateType||t;
g=Ob.test(p+t)?l:l.parentNode;
for(m=l;
g;
g=g.parentNode)n.push([g,p]),
m=g;
m===(l.ownerDocument||u)&&n.push([m.defaultView||m.parentWindow||b,p])
}for(p=0;
p<n.length&&!d.isPropagationStopped();
p++)g=n[p][0],d.type=n[p][1],(s=(j._data(g,"events")||{

})[d.type]&&j._data(g,"handle"))&&s.apply(g,e),(s=q&&g[q])&&j.acceptData(g)&&s.apply&&!1===s.apply(g,e)&&d.preventDefault();
return d.type=t,!f&&!d.isDefaultPrevented()&&(!r._default||!1===r._default.apply(l.ownerDocument,e))&&("click"!==t||!j.nodeName(l,"a"))&&j.acceptData(l)&&q&&l[t]&&("focus"!==t&&"blur"!==t||0!==d.target.offsetWidth)&&
!j.isWindow(l)&&(m=l[q],m&&(l[q]=null),j.event.triggered=t,l[t](),j.event.triggered=c,m&&(l[q]=m)),d.result
}
}else for(p in l=j.cache,l)l[p].events&&l[p].events[t]&&j.event.trigger(d,e,l[p].handle.elem,!0)
}
},dispatch:function(d){
d=j.event.fix(d||b.event);
var e,l,f,g,p,m,q=(j._data(this,"events")||{

})[d.type]||[],r=q.delegateCount,s=X.call(arguments),n=!d.exclusive&&!d.namespace,t=j.event.special[d.type]||{

},v=[];
s[0]=d;
d.delegateTarget=this;
if(!(t.preDispatch&&!1===t.preDispatch.call(this,d))){
if(r&&
(!d.button||"click"!==d.type))for(l=d.target;
l!=this;
l=l.parentNode||this)if(!0!==l.disabled||"click"!==d.type){
g={

};
p=[];
for(e=0;
e<r;
e++)f=q[e],m=f.selector,g[m]===c&&(g[m]=f.needsContext?0<=j(m,this).index(l):j.find(m,this,null,[l]).length),g[m]&&p.push(f);
p.length&&v.push({
elem:l,matches:p
})
}q.length>r&&v.push({
elem:this,matches:q.slice(r)
});
for(e=0;
e<v.length&&!d.isPropagationStopped();
e++){
g=v[e];
d.currentTarget=g.elem;
for(l=0;
l<g.matches.length&&!d.isImmediatePropagationStopped();
l++)if(f=g.matches[l],
n||!d.namespace&&!f.namespace||d.namespace_re&&d.namespace_re.test(f.namespace))d.data=f.data,d.handleObj=f,f=((j.event.special[f.origType]||{

}).handle||f.handler).apply(g.elem,s),f!==c&&(d.result=f,!1===f&&(d.preventDefault(),d.stopPropagation()))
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
var e,l,f,j=d.button,g=d.fromElement;
return null==b.pageX&&null!=d.clientX&&(e=b.target.ownerDocument||u,l=e.documentElement,f=e.body,b.pageX=d.clientX+(l&&l.scrollLeft||f&&f.scrollLeft||0)-(l&&l.clientLeft||
f&&f.clientLeft||0),b.pageY=d.clientY+(l&&l.scrollTop||f&&f.scrollTop||0)-(l&&l.clientTop||f&&f.clientTop||0)),!b.relatedTarget&&g&&(b.relatedTarget=g===b.target?d.toElement:g),!b.which&&j!==c&&(b.which=j&1?1:j&2?3:j&4?2:0),b
}
},fix:function(b){
if(b[j.expando])return b;
var c,d,e=b,l=j.event.fixHooks[b.type]||{

},f=l.props?this.props.concat(l.props):this.props;
b=j.Event(e);
for(c=f.length;
c;
)d=f[--c],b[d]=e[d];
return b.target||(b.target=e.srcElement||u),3===b.target.nodeType&&(b.target=b.target.parentNode),
b.metaKey=!!b.metaKey,l.filter?l.filter(b,e):b
},special:{
load:{
noBubble:!0
},focus:{
delegateType:"focusin"
},blur:{
delegateType:"focusout"
},beforeunload:{
setup:function(b,c,d){
j.isWindow(this)&&(this.onbeforeunload=d)
},teardown:function(b,c){
this.onbeforeunload===c&&(this.onbeforeunload=null)
}
}
},simulate:function(b,c,d,e){
b=j.extend(new j.Event,d,{
type:b,isSimulated:!0,originalEvent:{

}
});
e?j.event.trigger(b,null,c):j.event.dispatch.call(c,b);
b.isDefaultPrevented()&&d.preventDefault()
}
};
j.event.handle=
j.event.dispatch;
j.removeEvent=u.removeEventListener?function(b,c,d){
b.removeEventListener&&b.removeEventListener(c,d,!1)
}:function(b,c,d){
c="on"+c;
b.detachEvent&&("undefined"==typeof b[c]&&(b[c]=null),b.detachEvent(c,d))
};
j.Event=function(b,c){
if(this instanceof j.Event)b&&b.type?(this.originalEvent=b,this.type=b.type,this.isDefaultPrevented=b.defaultPrevented||!1===b.returnValue||b.getPreventDefault&&b.getPreventDefault()?g:e):this.type=b,c&&j.extend(this,c),this.timeStamp=b&&b.timeStamp||j.now(),
this[j.expando]=!0;
else return new j.Event(b,c)
};
j.Event.prototype={
preventDefault:function(){
this.isDefaultPrevented=g;
var b=this.originalEvent;
b&&(b.preventDefault?b.preventDefault():b.returnValue=!1)
},stopPropagation:function(){
this.isPropagationStopped=g;
var b=this.originalEvent;
b&&(b.stopPropagation&&b.stopPropagation(),b.cancelBubble=!0)
},stopImmediatePropagation:function(){
this.isImmediatePropagationStopped=g;
this.stopPropagation()
},isDefaultPrevented:e,isPropagationStopped:e,isImmediatePropagationStopped:e
};

j.each({
mouseenter:"mouseover",mouseleave:"mouseout"
},function(b,c){
j.event.special[b]={
delegateType:c,bindType:c,handle:function(b){
var d,e=b.relatedTarget,l=b.handleObj;
if(!e||e!==this&&!j.contains(this,e))b.type=l.origType,d=l.handler.apply(this,arguments),b.type=c;
return d
}
}
});
j.support.submitBubbles||(j.event.special.submit={
setup:function(){
if(j.nodeName(this,"form"))return!1;
j.event.add(this,"click._submit keypress._submit",function(b){
b=b.target;
(b=j.nodeName(b,"input")||j.nodeName(b,"button")?
b.form:c)&&!j._data(b,"_submit_attached")&&(j.event.add(b,"submit._submit",function(b){
b._submit_bubble=!0
}),j._data(b,"_submit_attached",!0))
})
},postDispatch:function(b){
b._submit_bubble&&(delete b._submit_bubble,this.parentNode&&!b.isTrigger&&j.event.simulate("submit",this.parentNode,b,!0))
},teardown:function(){
if(j.nodeName(this,"form"))return!1;
j.event.remove(this,"._submit")
}
});
j.support.changeBubbles||(j.event.special.change={
setup:function(){
if($a.test(this.nodeName)){
if("checkbox"===this.type||
"radio"===this.type)j.event.add(this,"propertychange._change",function(b){
"checked"===b.originalEvent.propertyName&&(this._just_changed=!0)
}),j.event.add(this,"click._change",function(b){
this._just_changed&&!b.isTrigger&&(this._just_changed=!1);
j.event.simulate("change",this,b,!0)
});
return!1
}j.event.add(this,"beforeactivate._change",function(b){
b=b.target;
$a.test(b.nodeName)&&!j._data(b,"_change_attached")&&(j.event.add(b,"change._change",function(b){
this.parentNode&&!b.isSimulated&&!b.isTrigger&&
j.event.simulate("change",this.parentNode,b,!0)
}),j._data(b,"_change_attached",!0))
})
},handle:function(b){
var c=b.target;
if(this!==c||b.isSimulated||b.isTrigger||"radio"!==c.type&&"checkbox"!==c.type)return b.handleObj.handler.apply(this,arguments)
},teardown:function(){
return j.event.remove(this,"._change"),!$a.test(this.nodeName)
}
});
j.support.focusinBubbles||j.each({
focus:"focusin",blur:"focusout"
},function(b,c){
var d=0,e=function(b){
j.event.simulate(c,b.target,j.event.fix(b),!0)
};
j.event.special[c]=
{
setup:function(){
0===d++&&u.addEventListener(b,e,!0)
},teardown:function(){
0===--d&&u.removeEventListener(b,e,!0)
}
}
});
j.fn.extend({
on:function(b,d,l,f,g){
var p,m;
if("object"==typeof b){
"string"!=typeof d&&(l=l||d,d=c);
for(m in b)this.on(m,d,l,b[m],g);
return this
}null==l&&null==f?(f=d,l=d=c):null==f&&("string"==typeof d?(f=l,l=c):(f=l,l=d,d=c));
if(!1===f)f=e;
else if(!f)return this;
return 1===g&&(p=f,f=function(b){
return j().off(b),p.apply(this,arguments)
},f.guid=p.guid||(p.guid=j.guid++)),this.each(function(){
j.event.add(this,
b,f,l,d)
})
},one:function(b,c,d,e){
return this.on(b,c,d,e,1)
},off:function(b,d,l){
var f,g;
if(b&&b.preventDefault&&b.handleObj)return f=b.handleObj,j(b.delegateTarget).off(f.namespace?f.origType+"."+f.namespace:f.origType,f.selector,f.handler),this;
if("object"==typeof b){
for(g in b)this.off(g,d,b[g]);
return this
}if(!1===d||"function"==typeof d)l=d,d=c;
return!1===l&&(l=e),this.each(function(){
j.event.remove(this,b,l,d)
})
},bind:function(b,c,d){
return this.on(b,null,c,d)
},unbind:function(b,c){
return this.off(b,
null,c)
},live:function(b,c,d){
return j(this.context).on(b,this.selector,c,d),this
},die:function(b,c){
return j(this.context).off(b,this.selector||"**",c),this
},delegate:function(b,c,d,e){
return this.on(c,b,d,e)
},undelegate:function(b,c,d){
return 1===arguments.length?this.off(b,"**"):this.off(c,b||"**",d)
},trigger:function(b,c){
return this.each(function(){
j.event.trigger(b,c,this)
})
},triggerHandler:function(b,c){
if(this[0])return j.event.trigger(b,c,this[0],!0)
},toggle:function(b){
var c=arguments,d=
b.guid||j.guid++,e=0,l=function(d){
var l=(j._data(this,"lastToggle"+b.guid)||0)%e;
return j._data(this,"lastToggle"+b.guid,l+1),d.preventDefault(),c[l].apply(this,arguments)||!1
};
for(l.guid=d;
e<c.length;
)c[e++].guid=d;
return this.click(l)
},hover:function(b,c){
return this.mouseenter(b).mouseleave(c||b)
}
});
j.each("blur focus focusin focusout load resize scroll unload click dblclick mousedown mouseup mousemove mouseover mouseout mouseenter mouseleave change select submit keydown keypress keyup error contextmenu".split(" "),
function(b,c){
j.fn[c]=function(b,d){
return null==d&&(d=b,b=null),0<arguments.length?this.on(c,null,b,d):this.trigger(c)
};
Sc.test(c)&&(j.event.fixHooks[c]=j.event.keyHooks);
Tc.test(c)&&(j.event.fixHooks[c]=j.event.mouseHooks)
});
var Uc=b,x=function(b,c,d,e){
d=d||[];
c=c||U;
var l,f,j,g,p=c.nodeType;
if(!b||"string"!=typeof b)return d;
if(1!==p&&9!==p)return[];
j=Ha(c);
if(!j&&!e&&(l=Vc.exec(b)))if(g=l[1])if(9===p){
f=c.getElementById(g);
if(!f||!f.parentNode)return d;
if(f.id===g)return d.push(f),d
}else{
if(c.ownerDocument&&
(f=c.ownerDocument.getElementById(g))&&Qb(c,f)&&f.id===g)return d.push(f),d
}else{
if(l[2])return ma.apply(d,na.call(c.getElementsByTagName(b),0)),d;
if((g=l[3])&&Rb&&c.getElementsByClassName)return ma.apply(d,na.call(c.getElementsByClassName(g),0)),d
}return ab(b.replace(Ia,"$1"),c,d,e,j)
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
+c,V(function(d,e){
for(var l,f=b([],d.length,c),j=f.length;
j--;
)d[l=f[j]]&&(d[l]=!(e[l]=d[l]))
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
var d,e,l,f,j,g,p;
if(j=Tb[H][b])return c?0:j.slice(0);
j=b;
g=[];
for(p=I.preFilter;
j;
){
if(!d||(e=Wc.exec(j)))e&&(j=j.slice(e[0].length)),g.push(l=[]);
d=!1;
if(e=Xc.exec(j))l.push(d=new Ub(e.shift())),j=j.slice(d.length),d.type=e[0].replace(Ia," ");
for(f in I.filter)(e=Ka[f].exec(j))&&
(!p[f]||(e=p[f](e,U,!0)))&&(l.push(d=new Ub(e.shift())),j=j.slice(d.length),d.type=f,d.matches=e);
if(!d)break
}return c?j.length:j?x.error(b):Tb(b,g).slice(0)
},cb=function(b,c,d){
var e=c.dir,l=d&&"parentNode"===c.dir,f=Yc++;
return c.first?function(c,d,f){
for(;
c=c[e];
)if(l||1===c.nodeType)return b(c,d,f)
}:function(c,d,j){
if(j)for(;
c=c[e];
){
if((l||1===c.nodeType)&&b(c,d,j))return c
}else for(var g,z=ta+" "+f+" ",p=z+bb;
c=c[e];
)if(l||1===c.nodeType){
if((g=c[H])===p)return c.sizset;
if("string"==typeof g&&
0===g.indexOf(z)){
if(c.sizset)return c
}else{
c[H]=p;
if(b(c,d,j))return c.sizset=!0,c;
c.sizset=!1
}
}
}
},db=function(b){
return 1<b.length?function(c,d,e){
for(var l=b.length;
l--;
)if(!b[l](c,d,e))return!1;
return!0
}:b[0]
},Ma=function(b,c,d,e,l){
for(var f,j=[],g=0,p=b.length,m=null!=c;
g<p;
g++)if(f=b[g])if(!d||d(f,e,l))j.push(f),m&&c.push(g);
return j
},eb=function(b,c,d,e,l,f){
return e&&!e[H]&&(e=eb(e)),l&&!l[H]&&(l=eb(l,f)),V(function(f,j,g,p){
if(!f||!l){
var m,q,r=[],s=[],n=j.length;
if(!(q=f)){
q=c||"*";
var t=
g.nodeType?[g]:g,J=[];
m=0;
for(var v=t.length;
m<v;
m++)x(q,t[m],J,f);
q=J
}t=b&&(f||!c)?Ma(q,r,b,g,p):q;
J=d?l||(f?b:n||e)?[]:j:t;
d&&d(t,J,g,p);
if(e){
q=Ma(J,s);
e(q,[],g,p);
for(g=q.length;
g--;
)if(m=q[g])J[s[g]]=!(t[s[g]]=m)
}if(f)for(g=b&&J.length;
g--;
){
if(m=J[g])f[r[g]]=!(j[r[g]]=m)
}else J=Ma(J===j?J.splice(n,J.length):J),l?l(null,j,J,p):ma.apply(j,J)
}
})
},fb=function(b){
var c,d,e,l=b.length,f=I.relative[b[0].type];
d=f||I.relative[" "];
for(var j=f?1:0,g=cb(function(b){
return b===c
},d,!0),p=cb(function(b){
return-1<
Vb.call(c,b)
},d,!0),m=[function(b,d,e){
return!f&&(e||d!==Na)||((c=d).nodeType?g(b,d,e):p(b,d,e))
}];
j<l;
j++)if(d=I.relative[b[j].type])m=[cb(db(m),d)];
else{
d=I.filter[b[j].type].apply(null,b[j].matches);
if(d[H]){
for(e=++j;
e<l&&!I.relative[b[e].type];
e++);
return eb(1<j&&db(m),1<j&&b.slice(0,j-1).join("").replace(Ia,"$1"),d,j<e&&fb(b.slice(j,e)),e<l&&fb(b=b.slice(e)),e<l&&b.join(""))
}m.push(d)
}return db(m)
},ab=function(b,c,d,e,l){
var f,j,g,p,m=La(b);
if(!e&&1===m.length){
j=m[0]=m[0].slice(0);
if(2<j.length&&
"ID"===(g=j[0]).type&&9===c.nodeType&&!l&&I.relative[j[1].type]){
c=I.find.ID(g.matches[0].replace(ia,""),c,l)[0];
if(!c)return d;
b=b.slice(j.shift().length)
}for(f=Ka.POS.test(b)?-1:j.length-1;
0<=f;
f--){
g=j[f];
if(I.relative[p=g.type])break;
if(p=I.find[p])if(e=p(g.matches[0].replace(ia,""),gb.test(j[0].type)&&c.parentNode||c,l)){
j.splice(f,1);
b=e.length&&j.join("");
if(!b)return ma.apply(d,na.call(e,0)),d;
break
}
}
}return hb(b,m)(e,c,l,d,gb.test(b)),d
},Wb=function(){

},bb,ib,I,Oa,Ha,Qb,hb,jb,ua,Na,Xb=!0,
H=("sizcache"+Math.random()).replace(".",""),Ub=String,U=Uc.document,T=U.documentElement,ta=0,Yc=0,Zc=[].pop,ma=[].push,na=[].slice,Vb=[].indexOf||function(b){
for(var c=0,d=this.length;
c<d;
c++)if(this[c]===b)return c;
return-1
},V=function(b,c){
return b[H]=null==c||c,b
},kb=function(){
var b={

},c=[];
return V(function(d,e){
return c.push(d)>I.cacheLength&&delete b[c.shift()],b[d]=e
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
b.id=H+0;
b.innerHTML="<a name='"+H+"'></a><div name='"+H+"'></div>";
T.insertBefore(b,T.firstChild);
var c=U.getElementsByName&&
U.getElementsByName(H).length===2+U.getElementsByName(H+0).length;
return ib=!U.getElementById(H),T.removeChild(b),c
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
}x.matches=function(b,c){
return x(b,null,null,c)
};
x.matchesSelector=function(b,c){
return 0<x(c,null,null,[b]).length
};
Oa=x.getText=function(b){
var c,d="",e=0;
if(c=b.nodeType)if(1===c||9===c||11===c){
if("string"==typeof b.textContent)return b.textContent;
for(b=b.firstChild;
b;
b=
b.nextSibling)d+=Oa(b)
}else{
if(3===c||4===c)return b.nodeValue
}else for(;
c=b[e];
e++)d+=Oa(c);
return d
};
Ha=x.isXML=function(b){
return(b=b&&(b.ownerDocument||b).documentElement)?"HTML"!==b.nodeName:!1
};
Qb=x.contains=T.contains?function(b,c){
var d=9===b.nodeType?b.documentElement:b,e=c&&c.parentNode;
return b===e||!(!e||!(1===e.nodeType&&d.contains&&d.contains(e)))
}:T.compareDocumentPosition?function(b,c){
return c&&!!(b.compareDocumentPosition(c)&16)
}:function(b,c){
for(;
c=c.parentNode;
)if(c===b)return!0;

return!1
};
x.attr=function(b,c){
var d,e=Ha(b);
return e||(c=c.toLowerCase()),(d=I.attrHandle[c])?d(b):e||ed?b.getAttribute(c):(d=b.getAttributeNode(c),d?"boolean"==typeof b[c]?b[c]?c:null:d.specified?d.value:null:null)
};
I=x.selectors={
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
for(var e,l=[],f=0;
e=d[f];
f++)1===e.nodeType&&l.push(e);
return l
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
return b[1]=b[1].toLowerCase(),"nth"===b[1]?(b[2]||x.error(b[0]),b[3]=+(b[3]?b[4]+(b[5]||1):
2*("even"===b[2]||"odd"===b[2])),b[4]=+(b[6]+b[7]||"odd"===b[2])):b[2]&&x.error(b[0]),b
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
var c=Yb[H][b];
return c||(c=Yb(b,RegExp("(^|[\\x20\\t\\r\\n\\f])"+b+"([\\x20\\t\\r\\n\\f]|$)"))),function(b){
return c.test(b.className||"undefined"!==typeof b.getAttribute&&b.getAttribute("class")||"")
}
},ATTR:function(b,c,d){
return function(e){
e=x.attr(e,b);
return null==e?"!="===c:c?(e+="","="===
c?e===d:"!="===c?e!==d:"^="===c?d&&0===e.indexOf(d):"*="===c?d&&-1<e.indexOf(d):"$="===c?d&&e.substr(e.length-d.length)===d:"~="===c?-1<(" "+e+" ").indexOf(d):"|="===c?e===d||e.substr(0,d.length+1)===d+"-":!1):!0
}
},CHILD:function(b,c,d,e){
return"nth"===b?function(b){
var c,l;
c=b.parentNode;
if(1===d&&0===e)return!0;
if(c){
l=0;
for(c=c.firstChild;
c&&!(1===c.nodeType&&(l++,b===c));
c=c.nextSibling);

}return l-=e,l===d||0===l%d&&0<=l/d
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
var d,e=I.pseudos[b]||I.setFilters[b.toLowerCase()]||x.error("unsupported pseudo: "+b);
return e[H]?e(c):1<e.length?(d=[b,b,"",c],I.setFilters.hasOwnProperty(b.toLowerCase())?V(function(b,d){
for(var l,f=e(b,c),j=f.length;
j--;
)l=Vb.call(b,f[j]),b[l]=!(d[l]=f[j])
}):function(b){
return e(b,0,d)
}):e
}
},pseudos:{
not:V(function(b){
var c=[],d=[],e=hb(b.replace(Ia,"$1"));

return e[H]?V(function(b,c,d,l){
l=e(b,null,l,[]);
for(var f=b.length;
f--;
)if(d=l[f])b[f]=!(c[f]=d)
}):function(b,l,f){
return c[0]=b,e(c,null,f,d),!d.pop()
}
}),has:V(function(b){
return function(c){
return 0<x(b,c).length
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
return!I.pseudos.empty(b)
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
var d,e,l=[],f=[];
d=b.parentNode;
e=c.parentNode;
var j=d;
if(d===e)return Ja(b,c);
if(!d)return-1;
if(!e)return 1;
for(;
j;
)l.unshift(j),j=j.parentNode;
for(j=e;
j;
)f.unshift(j),j=j.parentNode;
d=l.length;
e=f.length;
for(j=0;
j<d&&j<e;
j++)if(l[j]!==f[j])return Ja(l[j],f[j]);
return j===d?Ja(b,f[j],-1):Ja(l[j],c,1)
};
[0,0].sort(jb);
Xb=!ua;
x.uniqueSort=function(b){
var c,d=1;
ua=Xb;
b.sort(jb);
if(ua)for(;
c=b[d];
d++)c===b[d-1]&&b.splice(d--,1);

return b
};
x.error=function(b){
throw Error("Syntax error, unrecognized expression: "+b);

};
hb=x.compile=function(b,c){
var d,e=[],l=[],f=Zb[H][b];
if(!f){
c||(c=La(b));
for(d=c.length;
d--;
)f=fb(c[d]),f[H]?e.push(f):l.push(f);
var j=0<e.length,g=0<l.length,p=function(b,c,d,f,y){
var m,q,r=[],z=0,s="0",O=b&&[],n=null!=y,t=Na,J=b||g&&I.find.TAG("*",y&&c.parentNode||c),v=ta+=null==t?1:Math.E;
for(n&&(Na=c!==U&&c,bb=p.el);
null!=(y=J[s]);
s++){
if(g&&y){
for(m=0;
q=l[m];
m++)if(q(y,c,d)){
f.push(y);
break
}n&&(ta=v,bb=
++p.el)
}j&&((y=!q&&y)&&z--,b&&O.push(y))
}z+=s;
if(j&&s!==z){
for(m=0;
q=e[m];
m++)q(O,r,c,d);
if(b){
if(0<z)for(;
s--;
)!O[s]&&!r[s]&&(r[s]=Zc.call(f));
r=Ma(r)
}ma.apply(f,r);
n&&!b&&0<r.length&&1<z+e.length&&x.uniqueSort(f)
}return n&&(ta=v,Na=t),O
};
d=(p.el=0,j?V(p):p);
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
ab=function(b,c,d,e,l){
if(!e&&!l&&(!W||!W.test(b))){
var f,j,g=!0,p=H;
j=c;
f=9===c.nodeType&&b;
if(1===c.nodeType&&"object"!==c.nodeName.toLowerCase()){
f=La(b);
(g=c.getAttribute("id"))?p=g.replace(hd,"\\$&"):c.setAttribute("id",p);
p="[id='"+p+"'] ";
for(j=f.length;
j--;
)f[j]=p+f[j].join("");
j=gb.test(b)&&c.parentNode||c;
f=f.join(",")
}if(f)try{
return ma.apply(d,na.call(j.querySelectorAll(f),0)),d
}catch(m){

}finally{
g||c.removeAttribute("id")
}
}return gd(b,c,d,e,l)
};
Qa&&
(aa(function(b){
ac=Qa.call(b,"div");
try{
Qa.call(b,"[test!='']:sizzle"),Pa.push("!=",lb)
}catch(c){

}
}),Pa=RegExp(Pa.join("|")),x.matchesSelector=function(b,c){
c=c.replace(id,"='$1']");
if(!Ha(b)&&!Pa.test(c)&&(!W||!W.test(c)))try{
var d=Qa.call(b,c);
if(d||ac||b.document&&11!==b.document.nodeType)return d
}catch(e){

}return 0<x(c,null,null,[b]).length
})
}I.pseudos.nth=I.pseudos.eq;
I.filters=Wb.prototype=I.pseudos;
I.setFilters=new Wb;
x.attr=j.attr;
j.find=x;
j.expr=x.selectors;
j.expr[":"]=j.expr.pseudos;
j.unique=
x.uniqueSort;
j.text=x.getText;
j.isXMLDoc=x.isXML;
j.contains=x.contains;
var jd=/Until$/,kd=/^(?:parents|prev(?:Until|All))/,tc=/^.[^:#\[\.,]*$/,bc=j.expr.match.needsContext,ld={
children:!0,contents:!0,next:!0,prev:!0
};
j.fn.extend({
find:function(b){
var c,d,e,l,f,g,p=this;
if("string"!=typeof b)return j(b).filter(function(){
c=0;
for(d=p.length;
c<d;
c++)if(j.contains(p[c],this))return!0
});
g=this.pushStack("","find",b);
c=0;
for(d=this.length;
c<d;
c++)if(e=g.length,j.find(b,this[c],g),0<c)for(l=e;
l<g.length;
l++)for(f=
0;
f<e;
f++)if(g[f]===g[l]){
g.splice(l--,1);
break
}return g
},has:function(b){
var c,d=j(b,this),e=d.length;
return this.filter(function(){
for(c=0;
c<e;
c++)if(j.contains(this,d[c]))return!0
})
},not:function(b){
return this.pushStack(l(this,b,!1),"not",b)
},filter:function(b){
return this.pushStack(l(this,b,!0),"filter",b)
},is:function(b){
return!!b&&("string"==typeof b?bc.test(b)?0<=j(b,this.context).index(this[0]):0<j.filter(b,this).length:0<this.filter(b).length)
},closest:function(b,c){
for(var d,e=0,l=this.length,
f=[],g=bc.test(b)||"string"!=typeof b?j(b,c||this.context):0;
e<l;
e++)for(d=this[e];
d&&d.ownerDocument&&d!==c&&11!==d.nodeType;
){
if(g?-1<g.index(d):j.find.matchesSelector(d,b)){
f.push(d);
break
}d=d.parentNode
}return f=1<f.length?j.unique(f):f,this.pushStack(f,"closest",b)
},index:function(b){
return b?"string"==typeof b?j.inArray(this[0],j(b)):j.inArray(b.jquery?b[0]:b,this):this[0]&&this[0].parentNode?this.prevAll().length:-1
},add:function(b,c){
var d="string"==typeof b?j(b,c):j.makeArray(b&&b.nodeType?
[b]:b),e=j.merge(this.get(),d);
return this.pushStack(m(d[0])||m(e[0])?e:j.unique(e))
},addBack:function(b){
return this.add(null==b?this.prevObject:this.prevObject.filter(b))
}
});
j.fn.andSelf=j.fn.addBack;
j.each({
parent:function(b){
return(b=b.parentNode)&&11!==b.nodeType?b:null
},parents:function(b){
return j.dir(b,"parentNode")
},parentsUntil:function(b,c,d){
return j.dir(b,"parentNode",d)
},next:function(b){
return n(b,"nextSibling")
},prev:function(b){
return n(b,"previousSibling")
},nextAll:function(b){
return j.dir(b,
"nextSibling")
},prevAll:function(b){
return j.dir(b,"previousSibling")
},nextUntil:function(b,c,d){
return j.dir(b,"nextSibling",d)
},prevUntil:function(b,c,d){
return j.dir(b,"previousSibling",d)
},siblings:function(b){
return j.sibling((b.parentNode||{

}).firstChild,b)
},children:function(b){
return j.sibling(b.firstChild)
},contents:function(b){
return j.nodeName(b,"iframe")?b.contentDocument||b.contentWindow.document:j.merge([],b.childNodes)
}
},function(b,c){
j.fn[b]=function(d,e){
var l=j.map(this,c,d);
return jd.test(b)||
(e=d),e&&"string"==typeof e&&(l=j.filter(e,l)),l=1<this.length&&!ld[b]?j.unique(l):l,1<this.length&&kd.test(b)&&(l=l.reverse()),this.pushStack(l,b,X.call(arguments).join(","))
}
});
j.extend({
filter:function(b,c,d){
return d&&(b=":not("+b+")"),1===c.length?j.find.matchesSelector(c[0],b)?[c[0]]:[]:j.find.matches(b,c)
},dir:function(b,d,e){
var l=[];
for(b=b[d];
b&&9!==b.nodeType&&(e===c||1!==b.nodeType||!j(b).is(e));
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
var sb="abbr|article|aside|audio|bdi|canvas|data|datalist|details|figcaption|figure|footer|header|hgroup|mark|meter|nav|output|progress|section|summary|time|video",md=/ jQuery\d+="(?:null|\d+)"/g,mb=/^\s+/,cc=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([\w:]+)[^>]*)\/>/gi,dc=/<([\w:]+)/,nd=/<tbody/i,od=/<|&#?\w+;
/,pd=/<(?:script|style|link)/i,qd=/<(?:script|object|embed|option|style)/i,nb=RegExp("<(?:"+sb+")[\\s/>]","i"),tb=/^(?:checkbox|radio)$/,
ec=/checked\s*(?:[^=]|=\s*.checked.)/i,rd=/\/(java|ecma)script/i,sd=/^\s*<!(?:\[CDATA\[|\-\-)|[\]\-]{
2
}>\s*$/g,S={
option:[1,"<select multiple='multiple'>","</select>"],legend:[1,"<fieldset>","</fieldset>"],thead:[1,"<table>","</table>"],tr:[2,"<table><tbody>","</tbody></table>"],td:[3,"<table><tbody><tr>","</tr></tbody></table>"],col:[2,"<table><tbody></tbody><colgroup>","</colgroup></table>"],area:[1,"<map>","</map>"],_default:[0,"",""]
},fc=p(u),ob=fc.appendChild(u.createElement("div"));
S.optgroup=
S.option;
S.tbody=S.tfoot=S.colgroup=S.caption=S.thead;
S.th=S.td;
j.support.htmlSerialize||(S._default=[1,"X<div>","</div>"]);
j.fn.extend({
text:function(b){
return j.access(this,function(b){
return b===c?j.text(this):this.empty().append((this[0]&&this[0].ownerDocument||u).createTextNode(b))
},null,b,arguments.length)
},wrapAll:function(b){
if(j.isFunction(b))return this.each(function(c){
j(this).wrapAll(b.call(this,c))
});
if(this[0]){
var c=j(b,this[0].ownerDocument).eq(0).clone(!0);
this[0].parentNode&&c.insertBefore(this[0]);

c.map(function(){
for(var b=this;
b.firstChild&&1===b.firstChild.nodeType;
)b=b.firstChild;
return b
}).append(this)
}return this
},wrapInner:function(b){
return j.isFunction(b)?this.each(function(c){
j(this).wrapInner(b.call(this,c))
}):this.each(function(){
var c=j(this),d=c.contents();
d.length?d.wrapAll(b):c.append(b)
})
},wrap:function(b){
var c=j.isFunction(b);
return this.each(function(d){
j(this).wrapAll(c?b.call(this,d):b)
})
},unwrap:function(){
return this.parent().each(function(){
j.nodeName(this,"body")||
j(this).replaceWith(this.childNodes)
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
if(!m(this[0]))return this.domManip(arguments,!1,function(b){
this.parentNode.insertBefore(b,this)
});
if(arguments.length){
var b=j.clean(arguments);
return this.pushStack(j.merge(b,
this),"before",this.selector)
}
},after:function(){
if(!m(this[0]))return this.domManip(arguments,!1,function(b){
this.parentNode.insertBefore(b,this.nextSibling)
});
if(arguments.length){
var b=j.clean(arguments);
return this.pushStack(j.merge(this,b),"after",this.selector)
}
},remove:function(b,c){
for(var d,e=0;
null!=(d=this[e]);
e++)if(!b||j.filter(b,[d]).length)!c&&1===d.nodeType&&(j.cleanData(d.getElementsByTagName("*")),j.cleanData([d])),d.parentNode&&d.parentNode.removeChild(d);
return this
},empty:function(){
for(var b,
c=0;
null!=(b=this[c]);
c++)for(1===b.nodeType&&j.cleanData(b.getElementsByTagName("*"));
b.firstChild;
)b.removeChild(b.firstChild);
return this
},clone:function(b,c){
return b=null==b?!1:b,c=null==c?b:c,this.map(function(){
return j.clone(this,b,c)
})
},html:function(b){
return j.access(this,function(b){
var d=this[0]||{

},e=0,l=this.length;
if(b===c)return 1===d.nodeType?d.innerHTML.replace(md,""):c;
if("string"==typeof b&&!pd.test(b)&&(j.support.htmlSerialize||!nb.test(b))&&(j.support.leadingWhitespace||!mb.test(b))&&
!S[(dc.exec(b)||["",""])[1].toLowerCase()]){
b=b.replace(cc,"<$1></$2>");
try{
for(;
e<l;
e++)d=this[e]||{

},1===d.nodeType&&(j.cleanData(d.getElementsByTagName("*")),d.innerHTML=b);
d=0
}catch(f){

}
}d&&this.empty().append(b)
},null,b,arguments.length)
},replaceWith:function(b){
return m(this[0])?this.length?this.pushStack(j(j.isFunction(b)?b():b),"replaceWith",b):this:j.isFunction(b)?this.each(function(c){
var d=j(this),e=d.html();
d.replaceWith(b.call(this,c,e))
}):("string"!=typeof b&&(b=j(b).detach()),this.each(function(){
var c=
this.nextSibling,d=this.parentNode;
j(this).remove();
c?j(c).before(b):j(d).append(b)
}))
},detach:function(b){
return this.remove(b,!0)
},domManip:function(b,d,e){
b=[].concat.apply([],b);
var l,f,g,p=0,m=b[0],q=[],r=this.length;
if(!j.support.checkClone&&1<r&&"string"==typeof m&&ec.test(m))return this.each(function(){
j(this).domManip(b,d,e)
});
if(j.isFunction(m))return this.each(function(l){
var f=j(this);
b[0]=m.call(this,l,d?f.html():c);
f.domManip(b,d,e)
});
if(this[0]){
l=j.buildFragment(b,this,q);
g=l.fragment;

f=g.firstChild;
1===g.childNodes.length&&(g=f);
if(f){
d=d&&j.nodeName(f,"tr");
for(l=l.cacheable||r-1;
p<r;
p++)e.call(d&&j.nodeName(this[p],"table")?this[p].getElementsByTagName("tbody")[0]||this[p].appendChild(this[p].ownerDocument.createElement("tbody")):this[p],p===l?g:j.clone(g,!0,!0))
}g=f=null;
q.length&&j.each(q,function(b,c){
c.src?j.ajax?j.ajax({
url:c.src,type:"GET",dataType:"script",async:!1,global:!1,"throws":!0
}):j.error("no ajax"):j.globalEval((c.text||c.textContent||c.innerHTML||"").replace(sd,
""));
c.parentNode&&c.parentNode.removeChild(c)
})
}return this
}
});
j.buildFragment=function(b,d,e){
var l,f,g,p=b[0];
return d=d||u,d=!d.nodeType&&d[0]||d,d=d.ownerDocument||d,1===b.length&&"string"==typeof p&&512>p.length&&d===u&&"<"===p.charAt(0)&&!qd.test(p)&&(j.support.checkClone||!ec.test(p))&&(j.support.html5Clone||!nb.test(p))&&(f=!0,l=j.fragments[p],g=l!==c),l||(l=d.createDocumentFragment(),j.clean(b,d,l,e),f&&(j.fragments[p]=g&&l)),{
fragment:l,cacheable:f
}
};
j.fragments={

};
j.each({
appendTo:"append",
prependTo:"prepend",insertBefore:"before",insertAfter:"after",replaceAll:"replaceWith"
},function(b,c){
j.fn[b]=function(d){
var e,l=0,f=[];
d=j(d);
var g=d.length;
e=1===this.length&&this[0].parentNode;
if((null==e||e&&11===e.nodeType&&1===e.childNodes.length)&&1===g)return d[c](this[0]),this;
for(;
l<g;
l++)e=(0<l?this.clone(!0):this).get(),j(d[l])[c](e),f=f.concat(e);
return this.pushStack(f,b,d.selector)
}
});
j.extend({
clone:function(b,c,d){
var e,l,f,g;
j.support.html5Clone||j.isXMLDoc(b)||!nb.test("<"+b.nodeName+
">")?g=b.cloneNode(!0):(ob.innerHTML=b.outerHTML,ob.removeChild(g=ob.firstChild));
if((!j.support.noCloneEvent||!j.support.noCloneChecked)&&(1===b.nodeType||11===b.nodeType)&&!j.isXMLDoc(b)){
r(b,g);
e=s(b);
l=s(g);
for(f=0;
e[f];
++f)l[f]&&r(e[f],l[f])
}if(c&&(q(b,g),d)){
e=s(b);
l=s(g);
for(f=0;
e[f];
++f)q(e[f],l[f])
}return g
},clean:function(b,c,d,e){
var l,f,g,m,q,r,s,n=c===u&&fc,v=[];
if(!c||"undefined"==typeof c.createDocumentFragment)c=u;
for(l=0;
null!=(g=b[l]);
l++)if("number"==typeof g&&(g+=""),g){
if("string"==
typeof g)if(od.test(g)){
n=n||p(c);
r=c.createElement("div");
n.appendChild(r);
g=g.replace(cc,"<$1></$2>");
f=(dc.exec(g)||["",""])[1].toLowerCase();
m=S[f]||S._default;
q=m[0];
for(r.innerHTML=m[1]+g+m[2];
q--;
)r=r.lastChild;
if(!j.support.tbody){
q=nd.test(g);
m="table"===f&&!q?r.firstChild&&r.firstChild.childNodes:"<table>"===m[1]&&!q?r.childNodes:[];
for(f=m.length-1;
0<=f;
--f)j.nodeName(m[f],"tbody")&&!m[f].childNodes.length&&m[f].parentNode.removeChild(m[f])
}!j.support.leadingWhitespace&&mb.test(g)&&r.insertBefore(c.createTextNode(mb.exec(g)[0]),
r.firstChild);
g=r.childNodes;
r.parentNode.removeChild(r)
}else g=c.createTextNode(g);
g.nodeType?v.push(g):j.merge(v,g)
}r&&(g=r=n=null);
if(!j.support.appendChecked)for(l=0;
null!=(g=v[l]);
l++)j.nodeName(g,"input")?t(g):"undefined"!=typeof g.getElementsByTagName&&j.grep(g.getElementsByTagName("input"),t);
if(d){
b=function(b){
if(!b.type||rd.test(b.type))return e?e.push(b.parentNode?b.parentNode.removeChild(b):b):d.appendChild(b)
};
for(l=0;
null!=(g=v[l]);
l++)if(!j.nodeName(g,"script")||!b(g))d.appendChild(g),
"undefined"!=typeof g.getElementsByTagName&&(s=j.grep(j.merge([],g.getElementsByTagName("script")),b),v.splice.apply(v,[l+1,0].concat(s)),l+=s.length)
}return v
},cleanData:function(b,c){
for(var d,e,l,f,g=0,p=j.expando,m=j.cache,q=j.support.deleteExpando,r=j.event.special;
null!=(l=b[g]);
g++)if(c||j.acceptData(l))if(d=(e=l[p])&&m[e]){
if(d.events)for(f in d.events)r[f]?j.event.remove(l,f):j.removeEvent(l,f,d.handle);
m[e]&&(delete m[e],q?delete l[p]:l.removeAttribute?l.removeAttribute(p):l[p]=null,j.deletedIds.push(e))
}
}
});

var Ra,ba;
j.uaMatch=function(b){
b=b.toLowerCase();
b=/(chrome)[ \/]([\w.]+)/.exec(b)||/(webkit)[ \/]([\w.]+)/.exec(b)||/(opera)(?:.*version|)[ \/]([\w.]+)/.exec(b)||/(msie) ([\w.]+)/.exec(b)||0>b.indexOf("compatible")&&/(mozilla)(?:.*? rv:([\w.]+)|)/.exec(b)||[];
return{
browser:b[1]||"",version:b[2]||"0"
}
};
Ra=j.uaMatch(yc.userAgent);
ba={

};
Ra.browser&&(ba[Ra.browser]=!0,ba.version=Ra.version);
ba.chrome?ba.webkit=!0:ba.webkit&&(ba.safari=!0);
j.browser=ba;
j.sub=function(){
function b(c,d){
return new b.fn.init(c,
d)
}j.extend(!0,b,this);
b.superclass=this;
b.fn=b.prototype=this();
b.fn.constructor=b;
b.sub=this.sub;
b.fn.init=function(d,e){
return e&&e instanceof j&&!(e instanceof b)&&(e=b(e)),j.fn.init.call(this,d,e,c)
};
b.fn.init.prototype=b.fn;
var c=b(u);
return b
};
var M,ka,la,pb=/alpha\([^)]*\)/i,td=/opacity=([^)]*)/,ud=/^(top|right|bottom|left)$/,vd=/^(none|table(?!-c[ea]).+)/,gc=/^margin/,uc=RegExp("^("+Ba+")(.*)$","i"),va=RegExp("^("+Ba+")(?!px)[a-z%]+$","i"),wd=RegExp("^([-+])=("+Ba+")","i"),Ua={

},xd={
position:"absolute",
visibility:"hidden",display:"block"
},hc={
letterSpacing:0,fontWeight:400
},da=["Top","Right","Bottom","Left"],ub=["Webkit","O","Moz","ms"],yd=j.fn.toggle;
j.fn.extend({
css:function(b,d){
return j.access(this,function(b,d,e){
return e!==c?j.style(b,d,e):j.css(b,d)
},b,d,1<arguments.length)
},show:function(){
return E(this,!0)
},hide:function(){
return E(this)
},toggle:function(b,c){
var d="boolean"==typeof b;
return j.isFunction(b)&&j.isFunction(c)?yd.apply(this,arguments):this.each(function(){
(d?b:A(this))?j(this).show():
j(this).hide()
})
}
});
j.extend({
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
"float":j.support.cssFloat?"cssFloat":"styleFloat"
},style:function(b,d,e,l){
if(b&&!(3===b.nodeType||8===b.nodeType||!b.style)){
var f,g,p,m=j.camelCase(d),q=b.style;
d=j.cssProps[m]||(j.cssProps[m]=v(q,m));
p=j.cssHooks[d]||j.cssHooks[m];
if(e===c)return p&&"get"in p&&(f=p.get(b,
!1,l))!==c?f:q[d];
g=typeof e;
"string"===g&&(f=wd.exec(e))&&(e=(f[1]+1)*f[2]+parseFloat(j.css(b,d)),g="number");
if(!(null==e||"number"===g&&isNaN(e)))if("number"===g&&!j.cssNumber[m]&&(e+="px"),!p||!("set"in p)||(e=p.set(b,e,l))!==c)try{
q[d]=e
}catch(r){

}
}
},css:function(b,d,e,l){
var f,g,p,m=j.camelCase(d);
return d=j.cssProps[m]||(j.cssProps[m]=v(b.style,m)),p=j.cssHooks[d]||j.cssHooks[m],p&&"get"in p&&(f=p.get(b,!0,l)),f===c&&(f=M(b,d)),"normal"===f&&d in hc&&(f=hc[d]),e||l!==c?(g=parseFloat(f),e||
j.isNumeric(g)?g||0:f):f
},swap:function(b,c,d){
var e,l={

};
for(e in c)l[e]=b.style[e],b.style[e]=c[e];
d=d.call(b);
for(e in c)b.style[e]=l[e];
return d
}
});
b.getComputedStyle?M=function(c,d){
var e,l,f,g,p=b.getComputedStyle(c,null),m=c.style;
return p&&(e=p[d],""===e&&!j.contains(c.ownerDocument,c)&&(e=j.style(c,d)),va.test(e)&&gc.test(d)&&(l=m.width,f=m.minWidth,g=m.maxWidth,m.minWidth=m.maxWidth=m.width=e,e=p.width,m.width=l,m.minWidth=f,m.maxWidth=g)),e
}:u.documentElement.currentStyle&&(M=function(b,
c){
var d,e,l=b.currentStyle&&b.currentStyle[c],f=b.style;
return null==l&&f&&f[c]&&(l=f[c]),va.test(l)&&!ud.test(c)&&(d=f.left,e=b.runtimeStyle&&b.runtimeStyle.left,e&&(b.runtimeStyle.left=b.currentStyle.left),f.left="fontSize"===c?"1em":l,l=f.pixelLeft+"px",f.left=d,e&&(b.runtimeStyle.left=e)),""===l?"auto":l
});
j.each(["height","width"],function(b,c){
j.cssHooks[c]={
get:function(b,d,e){
if(d)return 0===b.offsetWidth&&vd.test(M(b,"display"))?j.swap(b,xd,function(){
return Y(b,c,e)
}):Y(b,c,e)
},set:function(b,
d,e){
return D(b,d,e?B(b,c,e,j.support.boxSizing&&"border-box"===j.css(b,"boxSizing")):0)
}
}
});
j.support.opacity||(j.cssHooks.opacity={
get:function(b,c){
return td.test((c&&b.currentStyle?b.currentStyle.filter:b.style.filter)||"")?0.01*parseFloat(RegExp.$1)+"":c?"1":""
},set:function(b,c){
var d=b.style,e=b.currentStyle,l=j.isNumeric(c)?"alpha(opacity="+100*c+")":"",f=e&&e.filter||d.filter||"";
d.zoom=1;
if(!(1<=c&&""===j.trim(f.replace(pb,""))&&d.removeAttribute&&(d.removeAttribute("filter"),e&&!e.filter)))d.filter=
pb.test(f)?f.replace(pb,l):f+" "+l
}
});
j(function(){
j.support.reliableMarginRight||(j.cssHooks.marginRight={
get:function(b,c){
return j.swap(b,{
display:"inline-block"
},function(){
if(c)return M(b,"marginRight")
})
}
});
!j.support.pixelPosition&&j.fn.position&&j.each(["top","left"],function(b,c){
j.cssHooks[c]={
get:function(b,d){
if(d){
var e=M(b,c);
return va.test(e)?j(b).position()[c]+"px":e
}
}
}
})
});
j.expr&&j.expr.filters&&(j.expr.filters.hidden=function(b){
return 0===b.offsetWidth&&0===b.offsetHeight||!j.support.reliableHiddenOffsets&&
"none"===(b.style&&b.style.display||M(b,"display"))
},j.expr.filters.visible=function(b){
return!j.expr.filters.hidden(b)
});
j.each({
margin:"",padding:"",border:"Width"
},function(b,c){
j.cssHooks[b+c]={
expand:function(d){
var e="string"==typeof d?d.split(" "):[d],l={

};
for(d=0;
4>d;
d++)l[b+da[d]+c]=e[d]||e[d-2]||e[0];
return l
}
};
gc.test(b)||(j.cssHooks[b+c].set=D)
});
var zd=/%20/g,vc=/\[\]$/,ic=/\r?\n/g,Ad=/^(?:color|date|datetime|datetime-local|email|hidden|month|number|password|range|search|tel|text|time|url|week)$/i,
Bd=/^(?:select|textarea)/i;
j.fn.extend({
serialize:function(){
return j.param(this.serializeArray())
},serializeArray:function(){
return this.map(function(){
return this.elements?j.makeArray(this.elements):this
}).filter(function(){
return this.name&&!this.disabled&&(this.checked||Bd.test(this.nodeName)||Ad.test(this.type))
}).map(function(b,c){
var d=j(this).val();
return null==d?null:j.isArray(d)?j.map(d,function(b){
return{
name:c.name,value:b.replace(ic,"\r\n")
}
}):{
name:c.name,value:d.replace(ic,"\r\n")
}
}).get()
}
});

j.param=function(b,d){
var e,l=[],f=function(b,c){
c=j.isFunction(c)?c():null==c?"":c;
l[l.length]=encodeURIComponent(b)+"="+encodeURIComponent(c)
};
d===c&&(d=j.ajaxSettings&&j.ajaxSettings.traditional);
if(j.isArray(b)||b.jquery&&!j.isPlainObject(b))j.each(b,function(){
f(this.name,this.value)
});
else for(e in b)F(e,b[e],d,f);
return l.join("&").replace(zd,"+")
};
var oa,ja,Cd=/#.*$/,Dd=/^(.*?):[ \t]*([^\r\n]*)\r?$/mg,Ed=/^(?:GET|HEAD)$/,Fd=/^\/\//,jc=/\?/,Gd=/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi,
Hd=/([?&])_=[^&]*/,kc=/^([\w\+\.\-]+:)(?:\/\/([^\/?#:]*)(?::(\d+)|)|)/,lc=j.fn.load,Va={

},mc={

},nc=["*/"]+["*"];
try{
ja=xc.href
}catch(Qd){
ja=u.createElement("a"),ja.href="",ja=ja.href
}oa=kc.exec(ja.toLowerCase())||[];
j.fn.load=function(b,d,e){
if("string"!=typeof b&&lc)return lc.apply(this,arguments);
if(!this.length)return this;
var l,f,g,p=this,m=b.indexOf(" ");
return 0<=m&&(l=b.slice(m,b.length),b=b.slice(0,m)),j.isFunction(d)?(e=d,d=c):d&&"object"==typeof d&&(f="POST"),j.ajax({
url:b,type:f,dataType:"html",
data:d,complete:function(b,c){
e&&p.each(e,g||[b.responseText,c,b])
}
}).done(function(b){
g=arguments;
p.html(l?j("<div>").append(b.replace(Gd,"")).find(l):b)
}),this
};
j.each("ajaxStart ajaxStop ajaxComplete ajaxError ajaxSuccess ajaxSend".split(" "),function(b,c){
j.fn[c]=function(b){
return this.on(c,b)
}
});
j.each(["get","post"],function(b,d){
j[d]=function(b,e,l,f){
return j.isFunction(e)&&(f=f||l,l=e,e=c),j.ajax({
type:d,url:b,data:e,success:l,dataType:f
})
}
});
j.extend({
getScript:function(b,d){
return j.get(b,
c,d,"script")
},getJSON:function(b,c,d){
return j.get(b,c,d,"json")
},ajaxSetup:function(b,c){
return c?wb(b,j.ajaxSettings):(c=b,b=j.ajaxSettings),wb(b,c),b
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
"* text":b.String,"text html":!0,"text json":j.parseJSON,"text xml":j.parseXML
},flatOptions:{
context:!0,url:!0
}
},ajaxPrefilter:vb(Va),ajaxTransport:vb(mc),ajax:function(b,d){
function e(b,d,g,q){
var s,y,z,O,J,P=d;
if(2!==B){
B=2;
m&&clearTimeout(m);
p=c;
f=q||"";
C.readyState=0<b?4:0;
if(g){
O=n;
q=C;
var R,x,E,G,I=O.contents,H=O.dataTypes,L=O.responseFields;
for(x in L)x in g&&(q[L[x]]=g[x]);
for(;
"*"===H[0];
)H.shift(),
R===c&&(R=O.mimeType||q.getResponseHeader("content-type"));
if(R)for(x in I)if(I[x]&&I[x].test(R)){
H.unshift(x);
break
}if(H[0]in g)E=H[0];
else{
for(x in g){
if(!H[0]||O.converters[x+" "+H[0]]){
E=x;
break
}G||(G=x)
}E=E||G
}O=g=E?(E!==H[0]&&H.unshift(E),g[E]):void 0
}if(200<=b&&300>b||304===b)if(n.ifModified&&(J=C.getResponseHeader("Last-Modified"),J&&(j.lastModified[l]=J),J=C.getResponseHeader("Etag"),J&&(j.etag[l]=J)),304===b)P="notmodified",s=!0;
else{
var F;
a:{
s=n;
y=O;
var M,P=s.dataTypes.slice();
g=P[0];
R=
{

};
x=0;
s.dataFilter&&(y=s.dataFilter(y,s.dataType));
if(P[1])for(F in s.converters)R[F.toLowerCase()]=s.converters[F];
for(;
z=P[++x];
)if("*"!==z){
if("*"!==g&&g!==z){
F=R[g+" "+z]||R["* "+z];
if(!F)for(M in R)if(J=M.split(" "),J[1]===z&&(F=R[g+" "+J[0]]||R["* "+J[0]])){
!0===F?F=R[M]:!0!==R[M]&&(z=J[0],P.splice(x--,0,z));
break
}if(!0!==F)if(F&&s["throws"])y=F(y);
else try{
y=F(y)
}catch(N){
F={
state:"parsererror",error:F?N:"No conversion from "+g+" to "+z
};
break a
}
}g=z
}F={
state:"success",data:y
}
}s=F;
P=s.state;

y=s.data;
z=s.error;
s=!z
}else if(z=P,!P||b)P="error",0>b&&(b=0);
C.status=b;
C.statusText=(d||P)+"";
s?u.resolveWith(t,[y,P,C]):u.rejectWith(t,[C,P,z]);
C.statusCode(D);
D=c;
r&&v.trigger("ajax"+(s?"Success":"Error"),[C,n,s?y:z]);
A.fireWith(t,[C,P]);
r&&(v.trigger("ajaxComplete",[C,n]),--j.active||j.event.trigger("ajaxStop"))
}
}"object"==typeof b&&(d=b,b=c);
d=d||{

};
var l,f,g,p,m,q,r,s,n=j.ajaxSetup({

},d),t=n.context||n,v=t!==n&&(t.nodeType||t instanceof j)?j(t):j.event,u=j.Deferred(),A=j.Callbacks("once memory"),
D=n.statusCode||{

},x={

},E={

},B=0,G="canceled",C={
readyState:0,setRequestHeader:function(b,c){
if(!B){
var d=b.toLowerCase();
b=E[d]=E[d]||b;
x[b]=c
}return this
},getAllResponseHeaders:function(){
return 2===B?f:null
},getResponseHeader:function(b){
var d;
if(2===B){
if(!g)for(g={

};
d=Dd.exec(f);
)g[d[1].toLowerCase()]=d[2];
d=g[b.toLowerCase()]
}return d===c?null:d
},overrideMimeType:function(b){
return B||(n.mimeType=b),this
},abort:function(b){
return b=b||G,p&&p.abort(b),e(0,b),this
}
};
u.promise(C);
C.success=C.done;

C.error=C.fail;
C.complete=A.add;
C.statusCode=function(b){
if(b){
var c;
if(2>B)for(c in b)D[c]=[D[c],b[c]];
else c=b[C.status],C.always(c)
}return this
};
n.url=((b||n.url)+"").replace(Cd,"").replace(Fd,oa[1]+"//");
n.dataTypes=j.trim(n.dataType||"*").toLowerCase().split(ea);
null==n.crossDomain&&(q=kc.exec(n.url.toLowerCase())||!1,n.crossDomain=q&&q.join(":")+(q[3]?"":"http:"===q[1]?80:443)!==oa.join(":")+(oa[3]?"":"http:"===oa[1]?80:443));
n.data&&n.processData&&"string"!=typeof n.data&&(n.data=j.param(n.data,
n.traditional));
wa(Va,n,d,C);
if(2===B)return C;
r=n.global;
n.type=n.type.toUpperCase();
n.hasContent=!Ed.test(n.type);
r&&0===j.active++&&j.event.trigger("ajaxStart");
if(!n.hasContent&&(n.data&&(n.url+=(jc.test(n.url)?"&":"?")+n.data,delete n.data),l=n.url,!1===n.cache)){
q=j.now();
var I=n.url.replace(Hd,"$1_="+q);
n.url=I+(I===n.url?(jc.test(n.url)?"&":"?")+"_="+q:"")
}(n.data&&n.hasContent&&!1!==n.contentType||d.contentType)&&C.setRequestHeader("Content-Type",n.contentType);
n.ifModified&&(l=l||n.url,
j.lastModified[l]&&C.setRequestHeader("If-Modified-Since",j.lastModified[l]),j.etag[l]&&C.setRequestHeader("If-None-Match",j.etag[l]));
C.setRequestHeader("Accept",n.dataTypes[0]&&n.accepts[n.dataTypes[0]]?n.accepts[n.dataTypes[0]]+("*"!==n.dataTypes[0]?", "+nc+";
 q=0.01":""):n.accepts["*"]);
for(s in n.headers)C.setRequestHeader(s,n.headers[s]);
if(!n.beforeSend||!1!==n.beforeSend.call(t,C,n)&&2!==B){
G="abort";
for(s in{
success:1,error:1,complete:1
})C[s](n[s]);
if(p=wa(mc,n,d,C)){
C.readyState=1;
r&&v.trigger("ajaxSend",
[C,n]);
n.async&&0<n.timeout&&(m=setTimeout(function(){
C.abort("timeout")
},n.timeout));
try{
B=1,p.send(x,e)
}catch(H){
if(2>B)e(-1,H);
else throw H;

}
}else e(-1,"No Transport");
return C
}return C.abort()
},active:0,lastModified:{

},etag:{

}
});
var oc=[],Id=/\?/,Sa=/(=)\?(?=&|$)|\?\?/,Jd=j.now();
j.ajaxSetup({
jsonp:"callback",jsonpCallback:function(){
var b=oc.pop()||j.expando+"_"+Jd++;
return this[b]=!0,b
}
});
j.ajaxPrefilter("json jsonp",function(d,e,l){
var f,g,p,m=d.data,q=d.url,r=!1!==d.jsonp,s=r&&Sa.test(q),
n=r&&!s&&"string"==typeof m&&!(d.contentType||"").indexOf("application/x-www-form-urlencoded")&&Sa.test(m);
if("jsonp"===d.dataTypes[0]||s||n)return f=d.jsonpCallback=j.isFunction(d.jsonpCallback)?d.jsonpCallback():d.jsonpCallback,g=b[f],s?d.url=q.replace(Sa,"$1"+f):n?d.data=m.replace(Sa,"$1"+f):r&&(d.url+=(Id.test(q)?"&":"?")+d.jsonp+"="+f),d.converters["script json"]=function(){
return p||j.error(f+" was not called"),p[0]
},d.dataTypes[0]="json",b[f]=function(){
p=arguments
},l.always(function(){
b[f]=
g;
d[f]&&(d.jsonpCallback=e.jsonpCallback,oc.push(f));
p&&j.isFunction(g)&&g(p[0]);
p=g=c
}),"script"
});
j.ajaxSetup({
accepts:{
script:"text/javascript, application/javascript, application/ecmascript, application/x-ecmascript"
},contents:{
script:/javascript|ecmascript/
},converters:{
"text script":function(b){
return j.globalEval(b),b
}
}
});
j.ajaxPrefilter("script",function(b){
b.cache===c&&(b.cache=!1);
b.crossDomain&&(b.type="GET",b.global=!1)
});
j.ajaxTransport("script",function(b){
if(b.crossDomain){
var d,e=
u.head||u.getElementsByTagName("head")[0]||u.documentElement;
return{
send:function(l,f){
d=u.createElement("script");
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
var pa,qb=b.ActiveXObject?function(){
for(var b in pa)pa[b](0,
1)
}:!1,Kd=0;
j.ajaxSettings.xhr=b.ActiveXObject?function(){
var c;
if(!(c=!this.isLocal&&xb()))a:{
try{
c=new b.ActiveXObject("Microsoft.XMLHTTP");
break a
}catch(d){

}c=void 0
}return c
}:xb;
var rb=j.ajaxSettings.xhr();
j.extend(j.support,{
ajax:!!rb,cors:!!rb&&"withCredentials"in rb
});
j.support.ajax&&j.ajaxTransport(function(d){
if(!d.crossDomain||j.support.cors){
var e;
return{
send:function(l,f){
var g,p,m=d.xhr();
d.username?m.open(d.type,d.url,d.async,d.username,d.password):m.open(d.type,d.url,d.async);
if(d.xhrFields)for(p in d.xhrFields)m[p]=
d.xhrFields[p];
d.mimeType&&m.overrideMimeType&&m.overrideMimeType(d.mimeType);
!d.crossDomain&&!l["X-Requested-With"]&&(l["X-Requested-With"]="XMLHttpRequest");
try{
for(p in l)m.setRequestHeader(p,l[p])
}catch(q){

}m.send(d.hasContent&&d.data||null);
e=function(b,l){
var p,q,r,s,n;
try{
if(e&&(l||4===m.readyState))if(e=c,g&&(m.onreadystatechange=j.noop,qb&&delete pa[g]),l)4!==m.readyState&&m.abort();
else{
p=m.status;
r=m.getAllResponseHeaders();
s={

};
(n=m.responseXML)&&n.documentElement&&(s.xml=n);
try{
s.text=
m.responseText
}catch(t){

}try{
q=m.statusText
}catch(v){
q=""
}!p&&d.isLocal&&!d.crossDomain?p=s.text?200:404:1223===p&&(p=204)
}
}catch(O){
l||f(-1,O)
}s&&f(p,q,s,r)
};
d.async?4===m.readyState?setTimeout(e,0):(g=++Kd,qb&&(pa||(pa={

},j(b).unload(qb)),pa[g]=e),m.onreadystatechange=e):e()
},abort:function(){
e&&e(0,1)
}
}
}
});
var xa,Ta,Ld=/^(?:toggle|show|hide)$/,Md=RegExp("^(?:([-+])=|)("+Ba+")([a-z%]*)$","i"),Nd=/queueHooks$/,ya=[function(b,c,d){
var e,l,f,g,p,m,q=this,r=b.style,s={

},n=[],t=b.nodeType&&A(b);
d.queue||
(p=j._queueHooks(b,"fx"),null==p.unqueued&&(p.unqueued=0,m=p.empty.fire,p.empty.fire=function(){
p.unqueued||m()
}),p.unqueued++,q.always(function(){
q.always(function(){
p.unqueued--;
j.queue(b,"fx").length||p.empty.fire()
})
}));
1===b.nodeType&&("height"in c||"width"in c)&&(d.overflow=[r.overflow,r.overflowX,r.overflowY],"inline"===j.css(b,"display")&&"none"===j.css(b,"float")&&(!j.support.inlineBlockNeedsLayout||"inline"===ca(b.nodeName)?r.display="inline-block":r.zoom=1));
d.overflow&&(r.overflow="hidden",
j.support.shrinkWrapBlocks||q.done(function(){
r.overflow=d.overflow[0];
r.overflowX=d.overflow[1];
r.overflowY=d.overflow[2]
}));
for(e in c)l=c[e],Ld.exec(l)&&(delete c[e],l!==(t?"hide":"show")&&n.push(e));
if(l=n.length){
f=j._data(b,"fxshow")||j._data(b,"fxshow",{

});
t?j(b).show():q.done(function(){
j(b).hide()
});
q.done(function(){
var c;
j.removeData(b,"fxshow",!0);
for(c in s)j.style(b,c,s[c])
});
for(e=0;
e<l;
e++)c=n[e],g=q.createTween(c,t?f[c]:0),s[c]=f[c]||j.style(b,c),c in f||(f[c]=g.start,t&&(g.end=g.start,
g.start="width"===c||"height"===c?1:0))
}
}],qa={
"*":[function(b,c){
var d,e,l=this.createTween(b,c),f=Md.exec(c),g=l.cur(),p=+g||0,m=1,q=20;
if(f){
d=+f[2];
e=f[3]||(j.cssNumber[b]?"":"px");
if("px"!==e&&p){
p=j.css(l.elem,b,!0)||d||1;
do m=m||".5",p/=m,j.style(l.elem,b,p+e);
while(m!==(m=l.cur()/g)&&1!==m&&--q)
}l.unit=e;
l.start=p;
l.end=f[1]?p+(f[1]+1)*d:d
}return l
}]
};
j.Animation=j.extend(zb,{
tweener:function(b,c){
j.isFunction(b)?(c=b,b=["*"]):b=b.split(" ");
for(var d,e=0,l=b.length;
e<l;
e++)d=b[e],qa[d]=qa[d]||
[],qa[d].unshift(c)
},prefilter:function(b,c){
c?ya.unshift(b):ya.push(b)
}
});
j.Tween=N;
N.prototype={
constructor:N,init:function(b,c,d,e,l,f){
this.elem=b;
this.prop=d;
this.easing=l||"swing";
this.options=c;
this.start=this.now=this.cur();
this.end=e;
this.unit=f||(j.cssNumber[d]?"":"px")
},cur:function(){
var b=N.propHooks[this.prop];
return b&&b.get?b.get(this):N.propHooks._default.get(this)
},run:function(b){
var c,d=N.propHooks[this.prop];
return this.options.duration?this.pos=c=j.easing[this.easing](b,this.options.duration*
b,0,1,this.options.duration):this.pos=c=b,this.now=(this.end-this.start)*c+this.start,this.options.step&&this.options.step.call(this.elem,this.now,this),d&&d.set?d.set(this):N.propHooks._default.set(this),this
}
};
N.prototype.init.prototype=N.prototype;
N.propHooks={
_default:{
get:function(b){
var c;
return null==b.elem[b.prop]||b.elem.style&&null!=b.elem.style[b.prop]?(c=j.css(b.elem,b.prop,!1,""),!c||"auto"===c?0:c):b.elem[b.prop]
},set:function(b){
j.fx.step[b.prop]?j.fx.step[b.prop](b):b.elem.style&&
(null!=b.elem.style[j.cssProps[b.prop]]||j.cssHooks[b.prop])?j.style(b.elem,b.prop,b.now+b.unit):b.elem[b.prop]=b.now
}
}
};
N.propHooks.scrollTop=N.propHooks.scrollLeft={
set:function(b){
b.elem.nodeType&&b.elem.parentNode&&(b.elem[b.prop]=b.now)
}
};
j.each(["toggle","show","hide"],function(b,c){
var d=j.fn[c];
j.fn[c]=function(e,l,f){
return null==e||"boolean"==typeof e||!b&&j.isFunction(e)&&j.isFunction(l)?d.apply(this,arguments):this.animate(za(c,!0),e,l,f)
}
});
j.fn.extend({
fadeTo:function(b,c,d,e){
return this.filter(A).css("opacity",
0).show().end().animate({
opacity:c
},b,d,e)
},animate:function(b,c,d,e){
var l=j.isEmptyObject(b),f=j.speed(c,d,e);
c=function(){
var c=zb(this,j.extend({

},b),f);
l&&c.stop(!0)
};
return l||!1===f.queue?this.each(c):this.queue(f.queue,c)
},stop:function(b,d,e){
var l=function(b){
var c=b.stop;
delete b.stop;
c(e)
};
return"string"!=typeof b&&(e=d,d=b,b=c),d&&!1!==b&&this.queue(b||"fx",[]),this.each(function(){
var c=!0,d=null!=b&&b+"queueHooks",f=j.timers,g=j._data(this);
if(d)g[d]&&g[d].stop&&l(g[d]);
else for(d in g)g[d]&&
g[d].stop&&Nd.test(d)&&l(g[d]);
for(d=f.length;
d--;
)f[d].elem===this&&(null==b||f[d].queue===b)&&(f[d].anim.stop(e),c=!1,f.splice(d,1));
(c||!e)&&j.dequeue(this,b)
})
}
});
j.each({
slideDown:za("show"),slideUp:za("hide"),slideToggle:za("toggle"),fadeIn:{
opacity:"show"
},fadeOut:{
opacity:"hide"
},fadeToggle:{
opacity:"toggle"
}
},function(b,c){
j.fn[b]=function(b,d,e){
return this.animate(c,b,d,e)
}
});
j.speed=function(b,c,d){
var e=b&&"object"==typeof b?j.extend({

},b):{
complete:d||!d&&c||j.isFunction(b)&&b,duration:b,
easing:d&&c||c&&!j.isFunction(c)&&c
};
e.duration=j.fx.off?0:"number"==typeof e.duration?e.duration:e.duration in j.fx.speeds?j.fx.speeds[e.duration]:j.fx.speeds._default;
if(null==e.queue||!0===e.queue)e.queue="fx";
return e.old=e.complete,e.complete=function(){
j.isFunction(e.old)&&e.old.call(this);
e.queue&&j.dequeue(this,e.queue)
},e
};
j.easing={
linear:function(b){
return b
},swing:function(b){
return 0.5-Math.cos(b*Math.PI)/2
}
};
j.timers=[];
j.fx=N.prototype.init;
j.fx.tick=function(){
for(var b,c=j.timers,
d=0;
d<c.length;
d++)b=c[d],!b()&&c[d]===b&&c.splice(d--,1);
c.length||j.fx.stop()
};
j.fx.timer=function(b){
b()&&j.timers.push(b)&&!Ta&&(Ta=setInterval(j.fx.tick,j.fx.interval))
};
j.fx.interval=13;
j.fx.stop=function(){
clearInterval(Ta);
Ta=null
};
j.fx.speeds={
slow:600,fast:200,_default:400
};
j.fx.step={

};
j.expr&&j.expr.filters&&(j.expr.filters.animated=function(b){
return j.grep(j.timers,function(c){
return b===c.elem
}).length
});
var pc=/^(?:body|html)$/i;
j.fn.offset=function(b){
if(arguments.length)return b===
c?this:this.each(function(c){
j.offset.setOffset(this,b,c)
});
var d,e,l,f,g,p,m,q={
top:0,left:0
},r=this[0],s=r&&r.ownerDocument;
if(s)return(e=s.body)===r?j.offset.bodyOffset(r):(d=s.documentElement,j.contains(d,r)?("undefined"!=typeof r.getBoundingClientRect&&(q=r.getBoundingClientRect()),l=Ab(s),f=d.clientTop||e.clientTop||0,g=d.clientLeft||e.clientLeft||0,p=l.pageYOffset||d.scrollTop,m=l.pageXOffset||d.scrollLeft,{
top:q.top+p-f,left:q.left+m-g
}):q)
};
j.offset={
bodyOffset:function(b){
var c=b.offsetTop,
d=b.offsetLeft;
return j.support.doesNotIncludeMarginInBodyOffset&&(c+=parseFloat(j.css(b,"marginTop"))||0,d+=parseFloat(j.css(b,"marginLeft"))||0),{
top:c,left:d
}
},setOffset:function(b,c,d){
var e=j.css(b,"position");
"static"===e&&(b.style.position="relative");
var l=j(b),f=l.offset(),g=j.css(b,"top"),p=j.css(b,"left"),m={

},q={

},r,s;
("absolute"===e||"fixed"===e)&&-1<j.inArray("auto",[g,p])?(q=l.position(),r=q.top,s=q.left):(r=parseFloat(g)||0,s=parseFloat(p)||0);
j.isFunction(c)&&(c=c.call(b,d,f));
null!=
c.top&&(m.top=c.top-f.top+r);
null!=c.left&&(m.left=c.left-f.left+s);
"using"in c?c.using.call(b,m):l.css(m)
}
};
j.fn.extend({
position:function(){
if(this[0]){
var b=this[0],c=this.offsetParent(),d=this.offset(),e=pc.test(c[0].nodeName)?{
top:0,left:0
}:c.offset();
return d.top-=parseFloat(j.css(b,"marginTop"))||0,d.left-=parseFloat(j.css(b,"marginLeft"))||0,e.top+=parseFloat(j.css(c[0],"borderTopWidth"))||0,e.left+=parseFloat(j.css(c[0],"borderLeftWidth"))||0,{
top:d.top-e.top,left:d.left-e.left
}
}
},offsetParent:function(){
return this.map(function(){
for(var b=
this.offsetParent||u.body;
b&&!pc.test(b.nodeName)&&"static"===j.css(b,"position");
)b=b.offsetParent;
return b||u.body
})
}
});
j.each({
scrollLeft:"pageXOffset",scrollTop:"pageYOffset"
},function(b,d){
var e=/Y/.test(d);
j.fn[b]=function(l){
return j.access(this,function(b,l,f){
var g=Ab(b);
if(f===c)return g?d in g?g[d]:g.document.documentElement[l]:b[l];
g?g.scrollTo(e?j(g).scrollLeft():f,e?f:j(g).scrollTop()):b[l]=f
},b,l,arguments.length,null)
}
});
j.each({
Height:"height",Width:"width"
},function(b,d){
j.each({
padding:"inner"+
b,content:d,"":"outer"+b
},function(e,l){
j.fn[l]=function(l,f){
var g=arguments.length&&(e||"boolean"!=typeof l),p=e||(!0===l||!0===f?"margin":"border");
return j.access(this,function(d,e,l){
var f;
return j.isWindow(d)?d.document.documentElement["client"+b]:9===d.nodeType?(f=d.documentElement,Math.max(d.body["scroll"+b],f["scroll"+b],d.body["offset"+b],f["offset"+b],f["client"+b])):l===c?j.css(d,e,l,p):j.style(d,e,l,p)
},d,g?l:c,g,null)
}
})
});
b.jQuery=b.$=j;
"function"==typeof define&&define.amd&&define.amd.jQuery&&
define("jquery",[],function(){
return j
})
})(window);

var portraitMode=!1,mobilePortraitWidth=480,mobilePortraitHeight=640,mobileLandscapeWidth=640,mobileLandscapeHeight=480,mobileWidth=portraitMode?mobilePortraitWidth:mobileLandscapeWidth,mobileHeight=portraitMode?mobilePortraitHeight:mobileLandscapeHeight,desktopWidth=640,desktopHeight=480,w,h,multiplier,destW,destH,dynamicClickableEntityDivs={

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
if($("#game")){
w=window.innerWidth;
h=window.innerHeight;
ig.ua.mobile?(multiplier=Math.min(h/mobileHeight,w/mobileWidth),destW=mobileWidth*multiplier,destH=mobileHeight*multiplier):(multiplier=Math.min(h/desktopHeight,w/desktopWidth),destW=desktopWidth*multiplier,destH=desktopHeight*multiplier);
widthRatio=window.innerWidth/mobileWidth;
heightRatio=window.innerHeight/mobileHeight;
adjustLayers();
window.scrollTo(0,1);
for(var b=navigator.userAgent.split(" "),c=0;
c<b.length;
c++)b[c].substr(0,
8);
navigator.userAgent.indexOf("wv");
navigator.userAgent.indexOf("SamsungBrowser")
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
}orientationTimeout=orientationInterval=null;
function orientationDelayHandler(){
ig.ua.iOS?(null==orientationInterval&&(orientationInterval=window.setInterval(orientationHandler,100)),null==orientationTimeout&&(orientationTimeout=window.setTimeout(function(){
clearAllIntervals()
},2E3))):orientationHandler()
}
function clearAllIntervals(){
window.clearInterval(orientationInterval);
orientationInterval=null;
window.clearTimeout(orientationTimeout);
orientationTimeout=null
}window.addEventListener("orientationchange",orientationDelayHandler);
window.addEventListener("resize",orientationDelayHandler);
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
var e=function(c){
b.__addToManager(c)
};

this.context.addEventListener("canplaythrough",e,!0);
window.setTimeout(function(){
b.context.removeEventListener("canplaythrough",e,!0);
e("timeout")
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
var c,d=this.settings.flashMediaElement,f,e={
flashvars:b.join("&"),quality:"high",bgcolor:"#000000",wmode:"transparent",allowscriptaccess:"always",allowfullscreen:"true"
};
if(navigator.userAgent.match(/MSIE/)){
c=document.createElement("div");
document.getElementsByTagName("body")[0].appendChild(c);
var g=document.createElement("object");

g.id="jukebox-flashstream-"+this.id;
g.setAttribute("type","application/x-shockwave-flash");
g.setAttribute("classid","clsid:d27cdb6e-ae6d-11cf-96b8-444553540000");
g.setAttribute("width","0");
g.setAttribute("height","0");
e.movie=d+"?x="+(Date.now?Date.now():+new Date);
e.flashvars=b.join("&amp;
");
for(f in e)b=document.createElement("param"),b.setAttribute("name",f),b.setAttribute("value",e[f]),g.appendChild(b);
c.outerHTML=g.outerHTML;
this.context=document.getElementById("jukebox-flashstream-"+this.id)
}else{
c=
document.createElement("embed");
c.id="jukebox-flashstream-"+this.id;
c.setAttribute("type","application/x-shockwave-flash");
c.setAttribute("width","100");
c.setAttribute("height","100");
e.play=!1;
e.loop=!1;
e.src=d+"?x="+(Date.now?Date.now():+new Date);
for(f in e)c.setAttribute(f,e[f]);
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
for(var e in d)if(f>=d[e].start&&f<=
d[e].end){
b=e;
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
d,f,e=0,g=c.length;
e<g;
e++)if(f=c[e].e,c[e].m.length&&"object"===typeof c[e].m)for(var m=0,n=c[e].m.length;
m<n;
m++)if(d=c[e].m[m],""!==b.canPlayType(d)){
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
}catch(l){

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
for(var e in c)d[e]=c[e];
d.autoplay=!1;
e=new jukebox.Player(d,b);
e.isClone=!0;
e.wasReady=!1;
return this.__clones[e.id]=e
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
var f=b[c],e=f.match(/\.([^\.]*)$/)[1];

if(e&&this.codecs[e])return f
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
d.ctx||n();
if("undefined"!==typeof b&&0<=b&&1>=b){
d._volume=b;
if(d._muted)return d;

d.usingWebAudio&&(d.masterGain.gain.value=b);
for(var e=0;
e<d._howls.length;
e++)if(!d._howls[e]._webAudio)for(var f=d._howls[e]._getSoundIds(),g=0;
g<f.length;
g++){
var m=d._howls[e]._soundById(f[g]);
m&&m._node&&(m._node.volume=m._volume*b)
}return d
}return d._volume
},mute:function(b){
var d=this||c;
d.ctx||n();
d._muted=b;
d.usingWebAudio&&(d.masterGain.gain.value=b?0:d._volume);
for(var e=0;
e<d._howls.length;
e++)if(!d._howls[e]._webAudio)for(var f=d._howls[e]._getSoundIds(),g=0;
g<f.length;
g++){
var m=d._howls[e]._soundById(f[g]);

m&&m._node&&(m._node.muted=b?!0:m._muted)
}return d
},unload:function(){
for(var b=this||c,d=b._howls.length-1;
0<=d;
d--)b._howls[d].unload();
b.usingWebAudio&&b.ctx&&"undefined"!==typeof b.ctx.close&&(b.ctx.close(),b.ctx=null,n());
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
").replace(/^no$/,""),g=b._navigator&&b._navigator.userAgent.match(/OPR\/([0-6].)/g),g=g&&33>parseInt(g[0].split("/")[1],10);
b._codecs={
mp3:!(g||!f&&!d.canPlayType("audio/mp3;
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
c.ctx||n();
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
var q,r;
if(this._format&&this._format[d])q=this._format[d];
else{
r=this._src[d];
if("string"!==typeof r){
this._emit("loaderror",null,"Non-string found in selected audio sources - ignoring.");
continue
}(q=/^data:audio\/([^;
,]+);
/i.exec(r))||(q=/\.([^.]+)$/.exec(r.split("?",1)[0]));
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
new f(this);
if(this._webAudio){
var s=this,n=s._src;
if(e[n])s._duration=e[n].duration,m(s);
else if(/^data:[^;
]+;
base64,/.test(n)){
b=atob(n.split(",")[1]);
d=new Uint8Array(b.length);
for(q=0;
q<b.length;
++q)d[q]=b.charCodeAt(q);
g(d.buffer,s)
}else{
var v=new XMLHttpRequest;
v.open("GET",n,!0);
v.responseType="arraybuffer";
v.onload=function(){
var b=(v.status+"")[0];
"0"!==b&&"2"!==b&&"3"!==b?s._emit("loaderror",null,"Failed loading audio file with status: "+
v.status+"."):g(v.response,s)
};
v.onerror=function(){
s._webAudio&&(s._html5=!0,s._webAudio=!1,s._sounds=[],delete e[n],s.load())
};
try{
v.send()
}catch(A){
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
for(var g=0,m=0;
m<e._sounds.length;
m++)e._sounds[m]._paused&&
!e._sounds[m]._ended&&(g++,f=e._sounds[m]._id);
1===g?b=null:f=null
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
var A=Math.max(0,0<n._seek?n._seek:e._sprite[b][0]/1E3),E=Math.max(0,(e._sprite[b][0]+e._sprite[b][1])/
1E3-A),D=1E3*E/Math.abs(n._rate);
n._paused=!1;
n._ended=!1;
n._sprite=b;
n._seek=A;
n._start=e._sprite[b][0]/1E3;
n._stop=(e._sprite[b][0]+e._sprite[b][1])/1E3;
n._loop=!(!n._loop&&!e._sprite[b][2]);
var B=n._node;
if(e._webAudio)f=function(){
e._refreshBuffer(n);
B.gain.setValueAtTime(n._muted||e._muted?0:n._volume,c.ctx.currentTime);
n._playStart=c.ctx.currentTime;
"undefined"===typeof B.bufferSource.start?n._loop?B.bufferSource.noteGrainOn(0,A,86400):B.bufferSource.noteGrainOn(0,A,E):n._loop?B.bufferSource.start(0,
A,86400):B.bufferSource.start(0,A,E);
Infinity!==D&&(e._endTimers[n._id]=setTimeout(e._ended.bind(e,n),D));
d||setTimeout(function(){
e._emit("play",n._id)
},0)
},g="running"===c.state,"loaded"===e._state&&g?f():(e.once(g?"load":"resume",f,g?n._id:null),e._clearTimer(n._id));
else{
var Y=function(){
B.currentTime=A;
B.muted=n._muted||e._muted||c._muted||B.muted;
B.volume=n._volume*c.volume();
B.playbackRate=n._rate;
setTimeout(function(){
B.play();
Infinity!==D&&(e._endTimers[n._id]=setTimeout(e._ended.bind(e,
n),D));
d||e._emit("play",n._id)
},0)
},f="loaded"===e._state&&(window&&window.ejecta||!B.readyState&&c._navigator.isCocoonJS);
if(4===B.readyState||f)Y();
else{
var ca=function(){
Y();
B.removeEventListener(c._canPlayEvent,ca,!1)
};
B.addEventListener(c._canPlayEvent,ca,!1);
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
var g=d._soundById(e[f]);

if(g&&!g._paused&&(g._seek=d.seek(e[f]),g._rateSeek=0,g._paused=!0,d._stopFade(e[f]),g._node))if(d._webAudio){
if(!g._node.bufferSource)break;
"undefined"===typeof g._node.bufferSource.stop?g._node.bufferSource.noteOff(0):g._node.bufferSource.stop(0);
d._cleanBuffer(g._node)
}else(!isNaN(g._node.duration)||Infinity===g._node.duration)&&g._node.pause();
c||d._emit("pause",g?g._id:null)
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
var g=d._soundById(e[f]);
if(g&&(g._seek=g._start||0,g._rateSeek=0,g._paused=!0,g._ended=!0,d._stopFade(e[f]),g._node))if(d._webAudio){
if(!g._node.bufferSource){
c||d._emit("stop",g._id);
break
}"undefined"===typeof g._node.bufferSource.stop?g._node.bufferSource.noteOff(0):g._node.bufferSource.stop(0);
d._cleanBuffer(g._node)
}else if(!isNaN(g._node.duration)||Infinity===g._node.duration)g._node.currentTime=g._start||0,g._node.pause();

g&&!c&&d._emit("stop",g._id)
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
for(var f=e._getSoundIds(d),g=0;
g<f.length;
g++){
var m=e._soundById(f[g]);
m&&(m._muted=b,e._webAudio&&m._node?m._node.gain.setValueAtTime(b?0:m._volume,c.ctx.currentTime):m._node&&(m._node.muted=c._muted?!0:b),e._emit("mute",m._id))
}return e
},volume:function(){
var b=
this,d=arguments,e,f;
if(0===d.length)return b._volume;
1===d.length||2===d.length&&"undefined"===typeof d[1]?0<=b._getSoundIds().indexOf(d[0])?f=parseInt(d[0],10):e=parseFloat(d[0]):2<=d.length&&(e=parseFloat(d[0]),f=parseInt(d[1],10));
var g;
if("undefined"!==typeof e&&0<=e&&1>=e){
if("loaded"!==b._state)return b._queue.push({
event:"volume",action:function(){
b.volume.apply(b,d)
}
}),b;
"undefined"===typeof f&&(b._volume=e);
f=b._getSoundIds(f);
for(var m=0;
m<f.length;
m++)if(g=b._soundById(f[m]))g._volume=
e,d[2]||b._stopFade(f[m]),b._webAudio&&g._node&&!g._muted?g._node.gain.setValueAtTime(e,c.ctx.currentTime):g._node&&!g._muted&&(g._node.volume=e*c.volume()),b._emit("volume",g._id)
}else return(g=f?b._soundById(f):b._sounds[0])?g._volume:0;
return b
},fade:function(b,d,e,f){
var g=this,m=Math.abs(b-d),n=b>d?"out":"in",A=m/0.01,m=0<A?e/A:e;
4>m&&(A=Math.ceil(A/(4/m)),m=4);
if("loaded"!==g._state)return g._queue.push({
event:"fade",action:function(){
g.fade(b,d,e,f)
}
}),g;
g.volume(b,f);
for(var E=g._getSoundIds(f),
D=0;
D<E.length;
D++){
var B=g._soundById(E[D]);
if(B){
f||g._stopFade(E[D]);
if(g._webAudio&&!B._muted){
var Y=c.ctx.currentTime,ca=Y+e/1E3;
B._volume=b;
B._node.gain.setValueAtTime(b,Y);
B._node.gain.linearRampToValueAtTime(d,ca)
}var F=b;
B._interval=setInterval(function(b,c){
0<A&&(F+="in"===n?0.01:-0.01);
F=Math.max(0,F);
F=Math.min(1,F);
F=Math.round(100*F)/100;
g._webAudio?("undefined"===typeof f&&(g._volume=F),c._volume=F):g.volume(F,b,!0);
F===d&&(clearInterval(c._interval),c._interval=null,g.volume(F,b),
g._emit("fade",b))
}.bind(g,E[D],B),m)
}
}return g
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
var g;
if("number"===typeof e){
if("loaded"!==
b._state)return b._queue.push({
event:"rate",action:function(){
b.rate.apply(b,d)
}
}),b;
"undefined"===typeof f&&(b._rate=e);
f=b._getSoundIds(f);
for(var m=0;
m<f.length;
m++)if(g=b._soundById(f[m])){
g._rateSeek=b.seek(f[m]);
g._playStart=b._webAudio?c.ctx.currentTime:g._playStart;
g._rate=e;
b._webAudio&&g._node&&g._node.bufferSource?g._node.bufferSource.playbackRate.value=e:g._node&&(g._node.playbackRate=e);
var n=b.seek(f[m]),n=1E3*((b._sprite[g._sprite][0]+b._sprite[g._sprite][1])/1E3-n)/Math.abs(g._rate);

if(b._endTimers[f[m]]||!g._paused)b._clearTimer(f[m]),b._endTimers[f[m]]=setTimeout(b._ended.bind(b,g),n);
b._emit("rate",g._id)
}
}else return(g=b._soundById(f))?g._rate:b._rate;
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
var g=b._soundById(f);
if(g)if("number"===typeof e&&0<=e){
var m=b.playing(f);
m&&b.pause(f,!0);
g._seek=e;
g._ended=!1;
b._clearTimer(f);
m&&b.play(f,!0);
!b._webAudio&&g._node&&(g._node.currentTime=e);
b._emit("seek",f)
}else return b._webAudio?(e=b.playing(f)?c.ctx.currentTime-g._playStart:0,g._seek+((g._rateSeek?g._rateSeek-g._seek:0)+e*Math.abs(g._rate))):g._node.currentTime;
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
var f=c._howls.indexOf(this);
0<=f&&c._howls.splice(f,1)
}b=!0;
for(d=0;
d<c._howls.length;
d++)if(c._howls[d]._src===this._src){
b=!1;
break
}e&&b&&delete e[this._src];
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
return new f(this)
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
b._node.bufferSource.buffer=e[this._src];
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
var f=function(b){
this._parent=b;
this.init()
};
f.prototype={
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
var e={

},g=function(b,d){
c.ctx.decodeAudioData(b,function(b){
b&&0<d._sounds.length&&(e[d._src]=b,m(d,b))
},function(){
d._emit("loaderror",null,"Decoding audio data failed.")
})
},m=function(b,
c){
c&&!b._duration&&(b._duration=c.duration);
0===Object.keys(b._sprite).length&&(b._sprite={
__default:[0,1E3*b._duration]
});
"loaded"!==b._state&&(b._state="loaded",b._emit("load"),b._loadQueue())
},n=function(){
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
"undefined"!==typeof window?(window.HowlerGlobal=b,window.Howler=c,window.Howl=d,window.Sound=f):"undefined"!==typeof global&&(global.HowlerGlobal=b,global.Howler=c,global.Howl=d,global.Sound=f)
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
HowlerGlobal.prototype.orientation=function(b,c,d,f,l,p){
if(!this.ctx||!this.ctx.listener)return this;
var q=this._orientation;
c="number"!==typeof c?q[1]:c;
d="number"!==typeof d?q[2]:d;
f="number"!==typeof f?q[3]:f;
l="number"!==typeof l?q[4]:l;
p="number"!==typeof p?q[5]:p;
if("number"===typeof b)this._orientation=[b,c,d,f,l,p],this.ctx.listener.setOrientation(b,c,d,f,l,p);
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
var n="undefined"===typeof Howler.ctx.createStereoPanner?"spatial":"stereo";
if("undefined"===typeof c)if("number"===typeof b)d._stereo=b,d._pos=[b,0,0];
else return d._stereo;
for(var l=d._getSoundIds(c),p=0;
p<l.length;
p++){
var q=d._soundById(l[p]);
if(q)if("number"===typeof b)q._stereo=b,q._pos=[b,0,0],q._node&&(q._pannerAttr.panningModel="equalpower",(!q._panner||!q._panner.pan)&&f(q,n),"spatial"===n?q._panner.setPosition(b,0,0):q._panner.pan.value=b),d._emit("stereo",q._id);
else return q._stereo
}return d
};

Howl.prototype.pos=function(b,c,d,n){
var l=this;
if(!l._webAudio)return l;
if("loaded"!==l._state)return l._queue.push({
event:"pos",action:function(){
l.pos(b,c,d,n)
}
}),l;
c="number"!==typeof c?0:c;
d="number"!==typeof d?-0.5:d;
if("undefined"===typeof n)if("number"===typeof b)l._pos=[b,c,d];
else return l._pos;
for(var p=l._getSoundIds(n),q=0;
q<p.length;
q++){
var r=l._soundById(p[q]);
if(r)if("number"===typeof b)r._pos=[b,c,d],r._node&&((!r._panner||r._panner.pan)&&f(r,"spatial"),r._panner.setPosition(b,c,
d)),l._emit("pos",r._id);
else return r._pos
}return l
};
Howl.prototype.orientation=function(b,c,d,n){
var l=this;
if(!l._webAudio)return l;
if("loaded"!==l._state)return l._queue.push({
event:"orientation",action:function(){
l.orientation(b,c,d,n)
}
}),l;
c="number"!==typeof c?l._orientation[1]:c;
d="number"!==typeof d?l._orientation[2]:d;
if("undefined"===typeof n)if("number"===typeof b)l._orientation=[b,c,d];
else return l._orientation;
for(var p=l._getSoundIds(n),q=0;
q<p.length;
q++){
var r=l._soundById(p[q]);

if(r)if("number"===typeof b)r._orientation=[b,c,d],r._node&&(r._panner||(r._pos||(r._pos=l._pos||[0,0,-0.5]),f(r,"spatial")),r._panner.setOrientation(b,c,d)),l._emit("orientation",r._id);
else return r._orientation
}return l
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
for(var n=0;
n<d.length;
n++)if(b=this._soundById(d[n])){
var l=b._pannerAttr,l={
coneInnerAngle:"undefined"!==typeof c.coneInnerAngle?c.coneInnerAngle:l.coneInnerAngle,coneOuterAngle:"undefined"!==typeof c.coneOuterAngle?c.coneOuterAngle:l.coneOuterAngle,
coneOuterGain:"undefined"!==typeof c.coneOuterGain?c.coneOuterGain:l.coneOuterGain,distanceModel:"undefined"!==typeof c.distanceModel?c.distanceModel:l.distanceModel,maxDistance:"undefined"!==typeof c.maxDistance?c.maxDistance:l.maxDistance,panningModel:"undefined"!==typeof c.panningModel?c.panningModel:l.panningModel,refDistance:"undefined"!==typeof c.refDistance?c.refDistance:l.refDistance,rolloffFactor:"undefined"!==typeof c.rolloffFactor?c.rolloffFactor:l.rolloffFactor
},p=b._panner;
p?(p.coneInnerAngle=
l.coneInnerAngle,p.coneOuterAngle=l.coneOuterAngle,p.coneOuterGain=l.coneOuterGain,p.distanceModel=l.distanceModel,p.maxDistance=l.maxDistance,p.panningModel=l.panningModel,p.refDistance=l.refDistance,p.rolloffFactor=l.rolloffFactor):(b._pos||(b._pos=this._pos||[0,0,-0.5]),f(b,"spatial"))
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
var f=function(b,c){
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
b[c]=b["ms"+e]=b["moz"+e]=b["o"+e]=d
},getVendorAttribute:function(b,c){
var d=c.charAt(0).toUpperCase()+c.substr(1);

return b[c]||b["ms"+d]||b["moz"+d]||b["o"+d]
},normalizeVendorAttribute:function(b,c){
var d=ig.getVendorAttribute(b,c);
!b[c]&&d&&(b[c]=d)
},getImagePixels:function(b,c,d,e,f){
var g=ig.$new("canvas");
g.width=b.width;
g.height=b.height;
var m=g.getContext("2d");
ig.System.SCALE.CRISP(g,m);
var n=ig.getVendorAttribute(m,"backingStorePixelRatio")||1;
ig.normalizeVendorAttribute(m,"getImageDataHD");
var E=b.width/n,D=b.height/n;
g.width=Math.ceil(E);
g.height=Math.ceil(D);
m.drawImage(b,0,0,E,D);
return 1===n?m.getImageData(c,
d,e,f):m.getImageDataHD(c,d,e,f)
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
ig._current=null;
ig._initDOMReady()
},addResource:function(b){
ig.resources.push(b)
},
setNocache:function(b){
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
throw"Failed to load module "+b+" at "+d+" required from "+c;

};
ig.$("head")[0].appendChild(e)
},
_execModules:function(){
for(var b=!1,c=0;
c<ig._loadQueue.length;
c++){
for(var d=ig._loadQueue[c],e=!0,f=0;
f<d.requires.length;
f++){
var g=d.requires[f];
ig.modules[g]?ig.modules[g].loaded||(e=!1):(e=!1,ig._loadScript(g,d.name))
}e&&d.body&&(ig._loadQueue.splice(c,1),d.loaded=!0,d.body(),b=!0,c--)
}if(b)ig._execModules();
else if(!ig.baked&&0==ig._waitForOnload&&0!=ig._loadQueue.length){
b=[];
for(c=0;
c<ig._loadQueue.length;
c++){
e=[];
g=ig._loadQueue[c].requires;
for(f=0;
f<g.length;
f++)d=ig.modules[g[f]],(!d||
!d.loaded)&&e.push(g[f]);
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
ig.ua.is_uiwebview=/(iPhone|iPod|iPad).*AppleWebKit(?!.*Safari)/i.test(navigator.userAgent);
ig.ua.is_safari_or_uiwebview=/(iPhone|iPod|iPad).*AppleWebKit/i.test(navigator.userAgent);

ig.ua.iOS=ig.ua.iPhone||ig.ua.iPad;
ig.ua.iOS6_tag=/OS 6_/i.test(navigator.userAgent);
ig.ua.iOS6=(ig.ua.iPhone||ig.ua.iPad)&&ig.ua.iOS6_tag;
ig.ua.iOSgt5=ig.ua.iOS&&5<parseInt(navigator.appVersion.match(/OS (\d+)_(\d+)_?(\d+)?/)[1]);
ig.ua.HTCONE=/HTC_One/i.test(navigator.userAgent);
ig.ua.winPhone=/Windows Phone/i.test(navigator.userAgent);
ig.ua.Kindle=/Silk/i.test(navigator.userAgent);
ig.ua.touchDevice="ontouchstart"in b||b.navigator.msMaxTouchPoints;
ig.ua.mobile=ig.ua.iOS||ig.ua.android||ig.ua.iOS6||
ig.ua.winPhone||ig.ua.Kindle||/mobile/i.test(navigator.userAgent)
},_initDOMReady:function(){
ig.modules["dom.ready"]?ig._execModules():(ig._boot(),ig.modules["dom.ready"]={
requires:[],loaded:!1,body:null
},ig._waitForOnload++,"complete"===document.readyState?ig._DOMReady():(document.addEventListener("DOMContentLoaded",ig._DOMReady,!1),b.addEventListener("load",ig._DOMReady,!1)))
}
};
for(var c=["ms","moz","webkit","o"],d=0;
d<c.length&&!b.requestAnimationFrame;
d++)b.requestAnimationFrame=b[c[d]+"RequestAnimationFrame"];

if(b.requestAnimationFrame){
var f=1,e={

};
b.ig.setAnimation=function(c,d){
var g=f++;
e[g]=!0;
var m=function(){
e[g]&&(b.requestAnimationFrame(m,d),c())
};
b.requestAnimationFrame(m,d);
return g
};
b.ig.clearAnimation=function(b){
delete e[b]
}
}else b.ig.setAnimation=function(c){
return b.setInterval(c,1E3/60)
},b.ig.clearAnimation=function(c){
b.clearInterval(c)
};
var g=!1,m=/xyz/.test(function(){
xyz
})?/\bparent\b/:/.*/;
b.ig.Class=function(){

};
var n=function(b){
var c=this.prototype,d={

},e;
for(e in b)"function"==
typeof b[e]&&"function"==typeof c[e]&&m.test(b[e])?(d[e]=c[e],c[e]=function(b,c){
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
if(!g){
if(this.staticInstantiate){
var b=this.staticInstantiate.apply(this,arguments);
if(b)return b
}for(var c in this)"object"==typeof this[c]&&(this[c]=ig.copy(this[c]));
this.init&&this.init.apply(this,arguments)
}return this
}var e=this.prototype;
g=!0;

var f=new this;
g=!1;
for(var s in c)f[s]="function"==typeof c[s]&&"function"==typeof e[s]&&m.test(c[s])?function(b,c){
return function(){
var d=this.parent;
this.parent=e[b];
var f=c.apply(this,arguments);
this.parent=d;
return f
}
}(s,c[s]):c[s];
d.prototype=f;
d.constructor=d;
d.extend=b.ig.Class.extend;
d.inject=n;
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
var f=f.getImageData(0,0,this.width,this.height),e=ig.$new("canvas");
e.width=c;
e.height=d;
for(var g=e.getContext("2d"),m=g.getImageData(0,0,c,d),n=0;
n<d;
n++)for(var l=0;
l<c;
l++){
var p=4*(Math.floor(n/b)*this.width+Math.floor(l/b)),q=4*(n*c+l);
m.data[q]=f.data[p];
m.data[q+1]=f.data[p+1];
m.data[q+2]=f.data[p+2];
m.data[q+3]=f.data[p+3]
}g.putImageData(m,0,0);
this.data=
e
},draw:function(b,c,d,f,e,g){
if(this.loaded){
var m=ig.system.scale;
e=(e?e:this.width)*m;
g=(g?g:this.height)*m;
ig.system.context.drawImage(this.data,d?d*m:0,f?f*m:0,e,g,ig.system.getDrawPos(b),ig.system.getDrawPos(c),e,g);
ig.Image.drawCount++
}
},drawTile:function(b,c,d,f,e,g,m){
e=e?e:f;
if(this.loaded&&!(f>this.width||e>this.height)){
var n=ig.system.scale,l=Math.floor(f*n),p=Math.floor(e*n),q=g?-1:1,r=m?-1:1;
if(g||m)ig.system.context.save(),ig.system.context.scale(q,r);
ig.system.context.drawImage(this.data,
Math.floor(d*f)%this.width*n,Math.floor(d*f/this.width)*e*n,l,p,ig.system.getDrawPos(b)*q-(g?l:0),ig.system.getDrawPos(c)*r-(m?p:0),l,p);
(g||m)&&ig.system.context.restore();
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
for(var e=this.height+this.lineSpacing,g=0;
g<b.length;
g++)this.draw(b[g],c,d+g*e,f)
}else{
if(f==ig.Font.ALIGN.RIGHT||f==ig.Font.ALIGN.CENTER)g=this._widthForLine(b),c-=f==ig.Font.ALIGN.CENTER?g/2:g;
1!==this.alpha&&(ig.system.context.globalAlpha=this.alpha);
for(g=0;
g<b.length;
g++)f=b.charCodeAt(g),
c+=this._drawChar(f-this.firstChar,c,d);
1!==this.alpha&&(ig.system.context.globalAlpha=1);
ig.Image.drawCount+=b.length
}
},_drawChar:function(b,c,d){
if(!this.loaded||0>b||b>=this.indices.length)return 0;
var f=ig.system.scale,e=this.widthMap[b]*f,g=(this.height-2)*f;
ig.system.context.drawImage(this.data,this.indices[b]*f,0,e,g,ig.system.getDrawPos(c),ig.system.getDrawPos(d),e,g);
return this.widthMap[b]+this.letterSpacing
},_loadMetrics:function(b){
this.height=b.height-1;
this.widthMap=[];
this.indices=
[];
for(var c=ig.getImagePixels(b,0,b.height-1,b.width,1),d=0,f=0,e=0;
e<b.width;
e++){
var g=4*e+3;
0!=c.data[g]?f++:0==c.data[g]&&f&&(this.widthMap.push(f),this.indices.push(e-f),d++,f=0)
}this.widthMap.push(f);
this.indices.push(e-f)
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
var e=new Audio(f);
e.load();

this.clips[b].push(e)
}return this.clips[b][0]
}var g=new Audio(f);
d&&(g.addEventListener("canplaythrough",function n(c){
g.removeEventListener("canplaythrough",n,!1);
d(b,!0,c)
},!1),g.addEventListener("error",function(c){
d(b,!0,c)
},!1));
g.preload="auto";
g.load();
this.clips[b]=[g];
if(c)for(c=1;
c<ig.Sound.channels;
c++)e=new Audio(f),e.load(),this.clips[b].push(e);
return g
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
fps:30,width:320,height:240,realWidth:320,realHeight:240,scale:1,tick:0,animationId:0,newGameClass:null,running:!1,delegate:null,clock:null,canvas:null,context:null,init:function(b,c,d,f,e){
this.fps=c;
this.clock=new ig.Timer;
this.canvas=ig.$(b);
this.resize(d,f,e);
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
ig.system.canvas,d=0,f=0;
null!=c;
)d+=c.offsetLeft,f+=c.offsetTop,c=c.offsetParent;
var c=b.pageX,e=b.pageY;
b.touches&&(c=b.touches[0].clientX,e=b.touches[0].clientY);
this.mouse.x=(c-d)/ig.system.scale;
this.mouse.y=(e-f)/ig.system.scale
},contextmenu:function(b){
this.bindings[ig.KEY.MOUSE2]&&(b.stopPropagation(),b.preventDefault())
},keydown:function(b){
var c=b.target.tagName;
if(!("INPUT"==c||"TEXTAREA"==c))if(c="keydown"==b.type?b.keyCode:2==b.button?ig.KEY.MOUSE2:ig.KEY.MOUSE1,0>c&&!ig.ua.mobile&&window.focus(),
("touchstart"==b.type||"mousedown"==b.type)&&this.mousemove(b),c=this.bindings[c])this.actions[c]=!0,this.locks[c]||(this.presses[c]=!0,this.locks[c]=!0),b.stopPropagation(),b.preventDefault()
},keyup:function(b){
if("text"!=b.target.type){
var c=this.bindings["keyup"==b.type?b.keyCode:2==b.button?ig.KEY.MOUSE2:ig.KEY.MOUSE1];
c&&(this.delayedKeyup[c]=!0,b.stopPropagation(),b.preventDefault())
}
},devicemotion:function(b){
this.accel=b.accelerationIncludingGravity
},bind:function(b,c){
0>b?this.initMouse():
0<b&&this.initKeyboard();
this.bindings[b]=c
},bindTouch:function(b,c){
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
},
clearPressed:function(){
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
name:"button",path:"media/audio/sfx/release"
},{
name:"stab",path:"media/audio/sfx/stabbing"
},{
name:"juicy",path:"media/audio/sfx/juicy"
},{
name:"juicy2",path:"media/audio/sfx/juicy2"
},{
name:"swing1",path:"media/audio/sfx/swing1"
},{
name:"swing2",path:"media/audio/sfx/swing2"
},{
name:"jump",path:"media/audio/sfx/jump"
},{
name:"win",path:"media/audio/sfx/win"
},{
name:"boom",path:"media/audio/sfx/boom"
}],debug:!1,init:function(){
this.initSfx();
this.setupWindowHandler()
},allVoSoundLoaded:function(){
if(this.voSoundLoaded.length>=
this.voSoundsToLoad.length){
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
ig.game&&ig.game.webaudioPlugin&&
ig.game.webaudioPlugin.stop();
this.bgmPlaying=!1
},playBackgroundMusic:function(){
this.bgmPlaying||(this.bgmStarted=!0,ig.game&&ig.game.webaudioPlugin&&ig.game.webaudioPlugin.play(),this._unMuteBackgroundMusic(),this.bgmPlaying=!0)
},playSound:function(b){
if((b=this[b])&&(!this.forceMuted||!this.muted))this.soundBuffer.push(b),b.play()
},stopAllAndPlaySound:function(b){
this.stopAllSounds();
this.playSound(b)
},stopAllSounds:function(){
for(index=0;
index<this.soundBuffer.length;
index++)this.soundBuffer[index].isPlaying=
!1,this.soundBuffer.splice(0,1)[0].stop()
},addSound:function(b,c,d){
var f=c+this.formats.ogg;
c+=this.formats.mp3;
this.SOUNDID[b]=b;
this[b]=d?new Howl({
src:[f,c],onload:d
}):new Howl({
src:[f,c]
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
this.forceMuted||
this.mute()
},focusBlurUnmute:function(){
this.forceMuted||this.unmute()
},setForceMuted:function(b){
this.forceMuted=b
},mute:function(){
this.muted||(this._muteSounds(),this._muteBackgroundMusic(),this.muted=!0,this.bgmPlaying=!1)
},unmute:function(){
this.muted&&(this._unMuteSounds(),this._unMuteBackgroundMusic(),this.muted=!1,this.bgmPlaying=!0)
},setupWindowHandler:function(){
"true"===getQueryVariable("webview")?($(window).focus(function(){
ig.game&&ig.game.resumeGame();
ig.soundHandler&&ig.soundHandler.focusBlurUnmute()
}),
$(window).blur(function(){
ig.game&&ig.game.pauseGame();
ig.soundHandler&&ig.soundHandler.focusBlurMute()
})):(window.onfocus=function(){
ig.game&&ig.game.resumeGame();
ig.soundHandler&&ig.soundHandler.focusBlurUnmute()
},window.onblur=function(){
ig.game&&ig.game.pauseGame();
ig.soundHandler&&ig.soundHandler.focusBlurMute()
})
},initSfx:function(){
for(index=0;
index<this.sfxSoundsToLoad.length;
index++){
var b=function(b){
this.sfxSoundLoaded.push(this[b])
}.bind(this,this.sfxSoundsToLoad[index].name);
this.addSound(this.sfxSoundsToLoad[index].name,
this.sfxSoundsToLoad[index].path,b)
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
ig.music.add("media/audio/music/bgm.*","background")
},_muteBackgroundMusic:function(){
ig.game&&ig.game.webaudioPlugin.mute();
this.debug&&console.log("BGM muted")
},_unMuteBackgroundMusic:function(){
this.bgmStarted&&
(ig.game&&ig.game.webaudioPlugin.unmute(),this.debug&&console.log("BGM can play"))
},setupJukebox:function(){
this.jukebox||(this.jukebox=new ig.Jukebox,-1!=this.jukebox.player.resource.indexOf("ogg")&&(this.jukebox.player.settings.spritemap.music.start=0,this.jukebox.player.settings.spritemap.music.end-=0.05),this.pausePosition=this.jukebox.player.settings.spritemap.music.start,this.jukebox.player.resume(this.pausePosition),this.jukebox.player.setVolume(0.01),this.stopBackgroundMusic())
},forceLoopBGM:function(){
if(this.bgmPlaying&&
!this.forceMuted&&this.jukebox&&this.jukebox.player)if(this.jukebox.player.getCurrentTime()){
var b=0.06,b=0.06;
this.jukebox.player.settings.spritemap.music&&this.jukebox.player.settings.spritemap.music.loop?this.jukebox.player.getCurrentTime()>=this.jukebox.player.settings.spritemap.music.end-b&&(this.jukebox.player.pause(),this.jukebox.player.resume(this.jukebox.player.settings.spritemap.music.start)):this.jukebox.player.isPlaying&&this.jukebox.player.isPlaying.loop?this.jukebox.player.getCurrentTime()>=
this.jukebox.player.isPlaying.end-b&&(this.jukebox.player.pause(),this.jukebox.player.resume(this.jukebox.player.isPlaying.start)):this.jukebox.player.backgroundMusic&&this.jukebox.player.backgroundMusic.loop&&this.jukebox.player.getCurrentTime()>=this.jukebox.player.backgroundMusic.end-b&&(this.jukebox.player.pause(),this.jukebox.player.resume(this.jukebox.player.backgroundMusic.start))
}else this.jukebox.player.resume()
},setSfxVolume:function(b){
this.sfxVolume=b;
Howler.volume(this.sfxVolume)
},setMusicVolume:function(b){
this.musicVolume=
b;
ig.game.webaudioPlugin.volume(this.musicVolume)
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
window.addEventListener("pagehide",function(){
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
ig.main=function(b,c,d,f,e,g,m){
ig.system=new ig.System(b,d,f,e,g||1);
ig.input=new ig.Input;
ig.soundManager=new ig.SoundManager;
ig.music=new ig.Music;
ig.ready=!0;
ig.soundHandler=new ig.SoundHandler;
(new (m||ig.Loader)(c,ig.resources)).load()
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
var e=0;
d==b&&Math.abs(d.vel.y-c.vel.y)<d.minBounceVelocity&&(d.standing=!0,e=c.vel.x*ig.system.tick);
b=ig.game.collisionMap.trace(d.pos.x,d.pos.y,e,d==b?-f:f,d.size.x,d.size.y);
d.pos.y=b.pos.y;
d.pos.x=b.pos.x
}else ig.game.gravity&&(c.standing||0<b.vel.y)?(d=ig.game.collisionMap.trace(b.pos.x,b.pos.y,0,-(b.pos.y+b.size.y-c.pos.y),b.size.x,b.size.y),b.pos.y=d.pos.y,0<b.bounciness&&b.vel.y>b.minBounceVelocity?b.vel.y*=-b.bounciness:(b.standing=!0,b.vel.y=0)):(d=
(b.vel.y-c.vel.y)/2,b.vel.y=-d,c.vel.y=d,e=c.vel.x*ig.system.tick,d=ig.game.collisionMap.trace(b.pos.x,b.pos.y,e,-f/2,b.size.x,b.size.y),b.pos.y=d.pos.y,b=ig.game.collisionMap.trace(c.pos.x,c.pos.y,0,f/2,c.size.x,c.size.y),c.pos.y=b.pos.y)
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
lastSlope:1,tiledef:null,init:function(b,c,e){
this.parent(b,c);
this.tiledef=e||ig.CollisionMap.defaultTileDef;
for(var g in this.tiledef)g|0>this.lastSlope&&(this.lastSlope=g|0)
},trace:function(b,c,e,g,m,n){
var l={
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:b,y:c
},tile:{
x:0,y:0
}
},p=Math.ceil(Math.max(Math.abs(e),Math.abs(g))/this.tilesize);
if(1<p)for(var q=e/p,r=g/p,s=0;
s<p&&(q||r)&&!(this._traceStep(l,
b,c,q,r,m,n,e,g,s),b=l.pos.x,c=l.pos.y,l.collision.x&&(e=q=0),l.collision.y&&(g=r=0),l.collision.slope);
s++);
else this._traceStep(l,b,c,e,g,m,n,e,g,0);
return l
},_traceStep:function(b,c,e,g,m,n,l,p,q,r){
b.pos.x+=g;
b.pos.y+=m;
var s=0;
if(g){
var t=0<g?n:0,v=0>g?this.tilesize:0,s=Math.max(Math.floor(e/this.tilesize),0),A=Math.min(Math.ceil((e+l)/this.tilesize),this.height);
g=Math.floor((b.pos.x+t)/this.tilesize);
var E=Math.floor((c+t)/this.tilesize);
if(0<r||g==E||0>E||E>=this.width)E=-1;
if(0<=g&&g<this.width)for(var D=
s;
D<A&&!(-1!=E&&(s=this.data[D][E],1<s&&s<=this.lastSlope&&this._checkTileDef(b,s,c,e,p,q,n,l,E,D)));
D++)if(s=this.data[D][g],1==s||s>this.lastSlope||1<s&&this._checkTileDef(b,s,c,e,p,q,n,l,g,D)){
if(1<s&&s<=this.lastSlope&&b.collision.slope)break;
b.collision.x=!0;
b.tile.x=s;
c=b.pos.x=g*this.tilesize-t+v;
p=0;
break
}
}if(m){
t=0<m?l:0;
m=0>m?this.tilesize:0;
s=Math.max(Math.floor(b.pos.x/this.tilesize),0);
v=Math.min(Math.ceil((b.pos.x+n)/this.tilesize),this.width);
D=Math.floor((b.pos.y+t)/this.tilesize);

A=Math.floor((e+t)/this.tilesize);
if(0<r||D==A||0>A||A>=this.height)A=-1;
if(0<=D&&D<this.height)for(g=s;
g<v&&!(-1!=A&&(s=this.data[A][g],1<s&&s<=this.lastSlope&&this._checkTileDef(b,s,c,e,p,q,n,l,g,A)));
g++)if(s=this.data[D][g],1==s||s>this.lastSlope||1<s&&this._checkTileDef(b,s,c,e,p,q,n,l,g,D)){
if(1<s&&s<=this.lastSlope&&b.collision.slope)break;
b.collision.y=!0;
b.tile.y=s;
b.pos.y=D*this.tilesize-t+m;
break
}
}
},_checkTileDef:function(b,c,e,g,m,n,l,p,q,r){
var s=this.tiledef[c];
if(!s)return!1;
c=(s[2]-
s[0])*this.tilesize;
var t=(s[3]-s[1])*this.tilesize,v=s[4];
l=e+m+(0>t?l:0)-(q+s[0])*this.tilesize;
p=g+n+(0<c?p:0)-(r+s[1])*this.tilesize;
if(0<c*p-t*l){
if(0>m*-t+n*c)return v;
q=Math.sqrt(c*c+t*t);
r=t/q;
q=-c/q;
var A=l*r+p*q,s=r*A,A=q*A;
if(s*s+A*A>=m*m+n*n)return v||0.5>c*(p-n)-t*(l-m);
b.pos.x=e+m-s;
b.pos.y=g+n-A;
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
trace:function(b,c,e,g){
return{
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:b+e,y:c+g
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
for(var e=0;
e<f;
e++){
this.preRenderedChunks[e]=[];
for(var g=0;
g<d;
g++)this.preRenderedChunks[e][g]=this.preRenderChunk(g,e,g==d-1?b-g*this.chunkSize:this.chunkSize,e==f-1?c-e*this.chunkSize:this.chunkSize)
}
},preRenderChunk:function(b,
c,d,f){
var e=d/this.tilesize/ig.system.scale+1,g=f/this.tilesize/ig.system.scale+1,m=b*this.chunkSize/ig.system.scale%this.tilesize,n=c*this.chunkSize/ig.system.scale%this.tilesize;
b=Math.floor(b*this.chunkSize/this.tilesize/ig.system.scale);
c=Math.floor(c*this.chunkSize/this.tilesize/ig.system.scale);
var l=ig.$new("canvas");
l.width=d;
l.height=f;
d=ig.system.context;
ig.system.context=l.getContext("2d");
for(f=0;
f<e;
f++)for(var p=0;
p<g;
p++)if(f+b<this.width&&p+c<this.height){
var q=this.data[p+c][f+b];

q&&this.tiles.drawTile(f*this.tilesize-m,p*this.tilesize-n,q-1,this.tilesize)
}ig.system.context=d;
return l
},draw:function(){
this.tiles.loaded&&this.enabled&&(this.preRender?this.drawPreRendered():this.drawTiled())
},drawPreRendered:function(){
this.preRenderedChunks||this.preRenderMapToChunks();
var b=ig.system.getDrawPos(this.scroll.x),c=ig.system.getDrawPos(this.scroll.y);
this.repeat&&(b%=this.width*this.tilesize*ig.system.scale,c%=this.height*this.tilesize*ig.system.scale);
var d=Math.max(Math.floor(b/
this.chunkSize),0),f=Math.max(Math.floor(c/this.chunkSize),0),e=Math.ceil((b+ig.system.realWidth)/this.chunkSize),g=Math.ceil((c+ig.system.realHeight)/this.chunkSize),m=this.preRenderedChunks[0].length,n=this.preRenderedChunks.length;
this.repeat||(e=Math.min(e,m),g=Math.min(g,n));
for(var l=0;
f<g;
f++){
for(var p=0,q=d;
q<e;
q++){
var r=this.preRenderedChunks[f%n][q%m],s=-b+q*this.chunkSize-p,t=-c+f*this.chunkSize-l;
ig.system.context.drawImage(r,s,t);
ig.Image.drawCount++;
this.debugChunks&&(ig.system.context.strokeStyle=
"#f0f",ig.system.context.strokeRect(s,t,this.chunkSize,this.chunkSize));
this.repeat&&r.width<this.chunkSize&&s+r.width<ig.system.realWidth&&(p=this.chunkSize-r.width,e++)
}this.repeat&&r.height<this.chunkSize&&t+r.height<ig.system.realHeight&&(l=this.chunkSize-r.height,g++)
}
},drawTiled:function(){
for(var b=0,c=null,d=(this.scroll.x/this.tilesize).toInt(),f=(this.scroll.y/this.tilesize).toInt(),e=this.scroll.x%this.tilesize,g=this.scroll.y%this.tilesize,m=-e-this.tilesize,e=ig.system.width+this.tilesize-
e,n=ig.system.height+this.tilesize-g,l=-1,g=-g-this.tilesize;
g<n;
l++,g+=this.tilesize){
var p=l+f;
if(p>=this.height||0>p){
if(!this.repeat)continue;
p=0<p?p%this.height:(p+1)%this.height+this.height-1
}for(var q=-1,r=m;
r<e;
q++,r+=this.tilesize){
b=q+d;
if(b>=this.width||0>b){
if(!this.repeat)continue;
b=0<b?b%this.width:(b+1)%this.width+this.width-1
}if(b=this.data[p][b])(c=this.anims[b-1])?c.draw(r,g):this.tiles.drawTile(r,g,b-1,this.tilesize)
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
var e="string"===typeof b?ig.global[b]:b;
if(!e)throw"Can't spawn entity of type "+b;
b=new e(c,d,f||{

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

},e=Math.floor(d.pos.y/this.cellSize),g=Math.floor((d.pos.x+d.size.x)/this.cellSize)+1,m=Math.floor((d.pos.y+d.size.y)/this.cellSize)+1,n=Math.floor(d.pos.x/this.cellSize);
n<g;
n++)for(var l=e;
l<m;
l++)if(b[n])if(b[n][l]){
for(var p=b[n][l],q=0;
q<p.length;
q++)d.touches(p[q])&&!f[p[q].id]&&(f[p[q].id]=!0,ig.Entity.checkPair(d,p[q]));
p.push(d)
}else b[n][l]=[d];
else b[n]={

},b[n][l]=[d]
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
resources:[new ig.Image("media/graphics/game/backgrounds/bg.png"),new ig.Image("media/graphics/game/backgrounds/maintitle.png"),new ig.Image("media/graphics/game/ui/loading_bar_0.png"),new ig.Image("media/graphics/game/ui/loading_bar_1.png"),new ig.Image("media/graphics/game/ui/slider-knob.png")],loadingTextAlpha:1,init:function(b,c){
this.parent(b,c);
this.setupCustomAnimation();

ig.ua.mobile&&_SETTINGS.Ad.Mobile.Preroll.Enabled&&MobileAdInGamePreroll.Initialize();
ig.system.context.font="18px mainfont, Helvetica, Verdana";
ig.system.context.fillText("",0,0);
this.groups=[];
this.create()
},create:function(){
this.centerX=0.5*ig.system.width;
this.centerY=0.5*ig.system.height;
this.gw=ig.system.width;
this.gh=ig.system.height;
this.bg=this.addImage(this.centerX,this.centerY,"game","backgrounds/bg");
this.bg.anchor.setTo(0.5);
this.groups.push(this.bg);
this.showTitle=this.addImage(this.centerX,
0.32*this.gh,"game","backgrounds/maintitle");
this.showTitle.anchor.setTo(0.5);
this.groups.push(this.showTitle);
this.loadingTxt=this.addText(this.centerX,0.75*this.gh,_STRINGS.Loading.Loading,30,fonts.font1);
this.loadingTxt.anchor.setTo(0.5);
this.loadingTxt.fill="white";
this.groups.push(this.loadingTxt);
this.loadingBg=this.addImage(this.centerX,0.82*this.gh,"game","ui/loading_bar_0");
this.loadingBg.anchor.setTo(0.5);
this.groups.push(this.loadingBg);
this.loadingBar=this.addImage(this.loadingBg.x,this.loadingBg.y-
1,"game","ui/loading_bar_1");
this.loadingBar.anchor.setTo(0,0.5);
this.groups.push(this.loadingBar);
this.orangeIcon=this.addImage(this.loadingBar.x+this.loadingBar.size.x,this.loadingBar.y,"game","ui/slider-knob");
this.orangeIcon.anchor.setTo(0.5);
this.groups.push(this.orangeIcon)
},addImage:function(b,c,d,f){
b=new DrawImage(b,c,d,f);
b.checkProperties();
return b
},addText:function(b,c,d,f,e,g){
b=new EntityText(b,c,g);
b.inputProperty(d,f,e);
return b
},end:function(){
this.loadingTextAlpha=1;
this.draw();

this.parent();
var b=0<=document.URL.indexOf("localhost")?500:3E3;
window.setTimeout("ig.system.setGame(MyGame)",b);
window.clearInterval(ig.loadingScreen.animationTimer)
},setupCustomAnimation:function(){
ig.loadingScreen=this;
ig.loadingScreen.animationTimer=window.setInterval("ig.loadingScreen.animate()",100)
},animate:function(){
var b=Date.now()/1E3%1;
0.5<b&&(b=1-b);
this.loadingTextAlpha=1-2*b
},drawGroup:function(){
for(var b=0;
b<this.groups.length;
b++){
var c=this.groups[b];
if(!(c.name&&"Text"==c.name)||
fontReady)this.groups[b].update(),this.groups[b].draw()
}
},draw:function(){
fontReady||(fontReady=FontDetect.isFontLoaded(fonts.font1));
this._drawStatus+=(this.status-this._drawStatus)/5;
var b=ig.system.context;
b.save();
0.1>=this._drawStatus||(this.loadingBar.x=this.loadingBg.x-0.5*this.loadingBar.width,this.drawGroup(),this.loadingBar.size.x=this._drawStatus*this.loadingBar.width*this.loadingBar._scale.x,this.orangeIcon.x=this.loadingBar.x+this.loadingBar.size.x,b.restore())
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
var e={

},g={

},m={

},n=0,l=!1,p=!1,q=!1;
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
n=0;
-1==b.tweens.indexOf(this)&&b.tweens.push(this);
p=!0;
l=new ig.Timer;
for(var d in c)this.initEnd(d,c,g);
for(d in g)this.initStart(d,g,b,e),this.initDelta(d,m,b,g)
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
if(!p)return!1;
if(this.delay){
if(l.delta()<this.delay)return;
this.delay=0;
l.reset()
}if(this.paused||this.complete)return!1;
var c=(l.delta()+n)/this.duration,c=1<c?1:c,d=this.easing(c);
for(property in m)this.propUpdate(property,b,e,m,d);
if(1<=c){
if(0==this.loopNum||
!this.loop){
this.complete=!0;
if(this.onComplete)this.onComplete();
q&&q.start();
return!1
}if(this.loop==ig.Tween.Loop.Revert){
for(property in e)this.propSet(property,e,b);
n=0;
l.reset();
-1!=this.loopNum&&this.loopNum--
}else if(this.loop==ig.Tween.Loop.Reverse){
c={

};
d={

};
ig.merge(c,g);
ig.merge(d,e);
ig.merge(e,c);
ig.merge(g,d);
for(property in g)this.initDelta(property,m,b,g);
n=0;
l.reset();
-1!=this.loopNum&&this.loopNum--
}
}
};
this.pause=function(){
this.paused=!0;
n+=l.delta()
};
this.resume=function(){
this.paused=
!1;
l.reset()
};
this.stop=function(b){
b&&(this.loop=this.complete=this.paused=!1,n+=d,this.update());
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
resources:["media/audio/music/bgm2.ogg","media/audio/music/bgm2.mp3"],spritemap:{
music:{
start:0.05,end:16.13,loop:!0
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
isSupported:!1,hash:{

},staticInstantiate:function(){
return!ig.Storage.instance?null:ig.Storage.instance
},init:function(){
ig.Storage.instance=this
},isCapable:function(){
try{
if(!window.localStorage)return!1
}catch(b){
return!1
}return"undefined"!==typeof window.localStorage
},isSet:function(b){
return null!==this.get(b)
},initUnset:function(b,c){
null===this.get(b)&&this.set(b,c)
},get:function(b){
this.isCapable()||
(this.isSupported=!1);
if(this.isSupported)try{
return JSON.parse(localStorage.getItem(b))
}catch(c){
return window.localStorage.getItem(b)
}else return this.hash[b]?JSON.parse(this.hash[b]):null
},getInt:function(b){
return~~this.get(b)
},getFloat:function(b){
return parseFloat(this.get(b))
},getBool:function(b){
return!!this.get(b)
},key:function(b){
this.isCapable()||(this.isSupported=!1);
return this.isSupported?window.localStorage.key(b):this.hash[b]
},set:function(b,c){
this.isCapable()||(this.isSupported=
!1);
if(this.isSupported)try{
window.localStorage.setItem(b,JSON.stringify(c))
}catch(d){
console.log(d)
}else this.hash[b]=JSON.stringify(c)
},setHighest:function(b,c){
c>this.getFloat(b)&&this.set(b,c)
},remove:function(b){
this.isCapable()||(this.isSupported=!1);
this.isSupported?window.localStorage.removeItem(b):delete this.hash[b]
},clear:function(){
this.isCapable()||(this.isSupported=!1);
this.isSupported?window.localStorage.clear():this.hash={

}
}
})
});
ig.baked=!0;

ig.module("plugins.webaudio-music-player").defines(function(){
WebaudioMusicPlayer=ig.Class.extend({
bgmPlaying:!1,isSupported:!1,muteFlag:!1,pausedTime:0,webaudio:null,useHTML5Audio:!1,audio:null,inactiveAudio:null,codecs:null,_volume:1,soundList:{

},init:function(b){
this.webaudio={
compatibility:{

},gainNode:null,buffer:null,source_loop:{

},source_once:{

}
};
try{
this.AudioContext=window.AudioContext||window.webkitAudioContext,this.webaudio.context=new this.AudioContext,this.isSupported=!0
}catch(c){
console.log("Web Audio API not supported in this browser."),
this.webaudio=null,this.useHTML5Audio=!0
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
var c="start",d="stop",f=this.webaudio.context.createBufferSource();
"function"!==typeof f.start&&(c="noteOn");
this.webaudio.compatibility.start=c;
"function"!==typeof f.stop&&(d="noteOff");
this.webaudio.compatibility.stop=d;
for(var e in b){
this.soundList[e]=e;
c=b[e].path;
b=c+"."+ig.Sound.FORMAT.MP3.ext;
var g=c+"."+ig.Sound.FORMAT.OGG.ext;
ig.ua.mobile?ig.ua.iOS&&(g=b):(c=navigator.userAgent.toLowerCase(),-1!=c.indexOf("safari")&&-1>=c.indexOf("chrome")&&
(g=b));
var m=new XMLHttpRequest;
m.open("GET",g,!0);
m.responseType="arraybuffer";
m.onload=function(){
this.webaudio.context.decodeAudioData(m.response,function(b){
this.webaudio.buffer=b;
this.webaudio.source_loop={

};
this.bgmPlaying?this.play():this.stop()
}.bind(this),function(){
console.log('Error decoding audio "'+g+'".')
})
}.bind(this);
m.send();
break
}
},initIOSWebAudioUnlock:function(){
if(this.webaudio){
webaudio=this.webaudio;
var b=function(){
var c=webaudio.context,d=c.createBuffer(1,1,22050),f=c.createBufferSource();

f.buffer=d;
f.connect(c.destination);
"undefined"===typeof f.start?f.noteOn(0):f.start(0);
setTimeout(function(){
(f.playbackState===f.PLAYING_STATE||f.playbackState===f.FINISHED_STATE)&&window.removeEventListener("touchend",b,!1)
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
").replace(/^no$/,""),opus:!!c.canPlayType('audio/ogg;
 codecs="opus"').replace(/^no$/,""),
ogg:!!c.canPlayType('audio/ogg;
 codecs="vorbis"').replace(/^no$/,""),wav:!!c.canPlayType('audio/wav;
 codecs="1"').replace(/^no$/,""),aac:!!c.canPlayType("audio/aac;
").replace(/^no$/,""),m4a:!!(c.canPlayType("audio/x-m4a;
")||c.canPlayType("audio/m4a;
")||c.canPlayType("audio/aac;
")).replace(/^no$/,""),mp4:!!(c.canPlayType("audio/x-mp4;
")||c.canPlayType("audio/mp4;
")||c.canPlayType("audio/aac;
")).replace(/^no$/,""),weba:!!c.canPlayType('audio/webm;
 codecs="vorbis"').replace(/^no$/,"")
};
this.is={
ff:Boolean(null!=
window.mozInnerScreenX&&/firefox/.test(navigator.userAgent.toLowerCase())),ie:Boolean(document.all&&!window.opera),opera:Boolean(window.opera),chrome:Boolean(window.chrome),safari:Boolean(!window.chrome&&/safari/.test(navigator.userAgent.toLowerCase())&&window.getComputedStyle&&!window.globalStorage&&!window.opera)
};
this.playDelay=-60;
this.stopDelay=30;
this.is.chrome&&(this.playDelay=-25);
this.is.chrome&&(this.stopDelay=25);
this.is.ff&&(this.playDelay=-25);
this.is.ff&&(this.stopDelay=85);
this.is.opera&&
(this.playDelay=5);
this.is.opera&&(this.stopDelay=0);
for(var d in b){
this.soundList[d]=d;
var f=b[d].path,c=f+"."+ig.Sound.FORMAT.OGG.ext,f=f+"."+ig.Sound.FORMAT.MP3.ext,e=null;
this.codecs[ig.Sound.FORMAT.OGG.ext.toLowerCase()]?e=c:this.codecs[ig.Sound.FORMAT.MP3.ext.toLowerCase()]&&(e=f);
if(e){
ig.ua.mobile?ig.ua.iOS&&(e=f):(b=navigator.userAgent.toLowerCase(),-1!=b.indexOf("safari")&&-1>=b.indexOf("chrome")&&(e=f));
this.audio.addEventListener("error",function(){
this.audio.error&&4===this.audio.error.code&&
(this.isSupported=!1)
},!1);
this.audio.src=e;
this.audio._pos=0;
this.audio.preload="auto";
this.audio.volume=this._volume;
this.inactiveAudio=new Audio;
this.inactiveAudio.src=e;
this.inactiveAudio._pos=0;
this.inactiveAudio.preload="auto";
this.inactiveAudio.volume=this._volume;
this.inactiveAudio.load();
var g=function(){
this._duration=this.audio.duration;
this._loaded||(this._loaded=!0);
this.bgmPlaying?this.play():this.stop();
this.audio.removeEventListener("canplaythrough",g,!1)
}.bind(this);
this.audio.addEventListener("canplaythrough",
g,!1);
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
isNaN(b)&&(b=0,this.pausedTime&&(b=this.pausedTime));
this.webaudio.source_loop._startTime=
this.webaudio.context.currentTime;
if("noteOn"===this.webaudio.compatibility.start)this.webaudio.source_once=this.webaudio.context.createBufferSource(),this.webaudio.source_once.buffer=this.webaudio.buffer,this.webaudio.source_once.connect(this.webaudio.gainNode),this.webaudio.source_once.noteGrainOn(0,b,this.webaudio.buffer.duration-b),this.webaudio.source_loop[this.webaudio.compatibility.start](this.webaudio.context.currentTime+(this.webaudio.buffer.duration-b));
else this.webaudio.source_loop[this.webaudio.compatibility.start](0,
b);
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
}.bind(this),
1E3*d+this.playDelay);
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
this.bgmPlaying=!1;
if(this.isSupported)if(this.webaudio){
if(this.webaudio.source_loop._playing&&
(this.webaudio.source_loop[this.webaudio.compatibility.stop](0),this.webaudio.source_loop._playing=!1,this.pausedTime+=this.webaudio.context.currentTime-this.webaudio.source_loop._startTime,this.pausedTime%=this.webaudio.source_loop.buffer.duration,this.webaudio.source_loop._startTime=0,"noteOn"===this.webaudio.compatibility.start))this.webaudio.source_once[this.webaudio.compatibility.stop](0)
}else if(this.audio){
var b=this.audio;
b.currentTime&&(this.pausedTime=b.currentTime,b.currentTime=0,b.pause(),
clearTimeout(this._onEndTimer),this._onEndTimer=null)
}
},volume:function(b){
this.isSupported&&(this._volume=b,0>this._volume?this._volume=0:1<this._volume&&(this._volume=1),this.webaudio?this.webaudio.gainNode&&(this.webaudio.gainNode.gain.value=this._volume):this.audio&&(this.audio.volume=this._volume,this.inactiveAudio&&(this.inactiveAudio.volume=this._volume)))
},getVolume:function(){
return!this.isSupported?0:this._volume
},mute:function(){
!1==this.muteFlag&&(this.muteFlag=!0,this.bgmPlaying&&(this.stop(),
this.bgmPlaying=!0))
},unmute:function(){
!0==this.muteFlag&&(this.muteFlag=!1,this.bgmPlaying&&this.play())
}
})
});
ig.baked=!0;

ig.module("game.add-on.image").requires("impact.image").defines(function(){
AddOnImage=ig.Image.extend({
x:0,y:0,children:[],groupParent:null,visible:!0,setPosition:function(b,c){
this.x=b;
this.y=c
},pos:{
x:0,y:0,setTo:function(b,c){
this.x=b;
this.y=c
}
},size:{
x:0,y:0
},anchor:{
x:0,y:0,setTo:function(b,c){
this.x=b;
this.y=0==c?c:c?c:this.x
}
},scale:{
x:1,y:1,setTo:function(b,c){
this.x=b;
this.y=0==c?c:c?c:this.x
}
},_scale:{
x:1,y:1,setTo:function(b,c){
this.x=b*ig.system.scale;
this.y=0==c?c:c?c*ig.system.scale:
this.x
}
},lastScale:{
x:0,y:0,setTo:function(b,c){
this.x=b;
this.y=0==c?0:c?c:this.x
}
},inputEnabled:!1,frameName:"",alpha:1,currentPlay:"idle",angle:0,rotation:0,exists:!0,setProperty:function(){
var b=this.groupParent?ig.game.parentPos(this.groupParent):{
x:0,y:0
},c=b.y,d=this.height*this._scale.y;
this.pos.x=this.x+b.x-this.width*this._scale.x*this.anchor.x;
this.pos.y=this.y+c-d*this.anchor.y;
b=this.lastScale.y;
c=this.scale.y;
(this.scale.x!=this.lastScale.x||c!=b)&&this.setScale(this.scale.x,this.scale.y)
},
setAngle:function(b){
this.angle=b;
this.rotation=this.angle.toRad()
},getBounds:function(){
var b=this.width*this._scale.x,c=this.height*this._scale.y;
return{
x:this.pos.x,y:this.pos.y,width:b,height:c,right:this.pos.x+b,bottom:this.pos.y+c
}
},updateChildren:function(){
for(var b=0;
b<this.children.length;
b++){
var c=this.children[b];
c&&c.exists&&c.update&&c.update()
}
},drawChildren:function(){
for(var b=0;
b<this.children.length;
b++){
var c=this.children[b];
c&&c.exists&&c.draw&&c.draw()
}
},update:function(){

},
draw:function(b,c,d,f,e,g,m,n){
if(this.loaded){
var l=ig.system.scale;
d=d?d*l:0;
f=f?f*l:0;
e=(e?e:this.width)*l;
g=(g?g:this.height)*l;
var l=m?-1:1,p=n?-1:1;
if(m||n)ig.system.context.save(),ig.system.context.scale(l,p);
ig.system.context.drawImage(this.data,d,f,e,g,ig.system.getDrawPos(b),ig.system.getDrawPos(c),e,g);
(m||n)&&ig.system.context.restore();
ig.Image.drawCount++
}
}
})
});
ig.baked=!0;

ig.module("game.add-on.entity").requires("impact.entity").defines(function(){
AddOnEntity=ig.Entity.extend({
name:"Entity",exists:!0,visible:!0,_visible:!0,zIndex:-1,x:0,y:0,setPosition:function(b,c){
this.x=b?b:this.x;
this.y=c?c:this.x
},children:[],groupParent:null,anchor:{
x:0,y:0,setTo:function(b,c){
this.x=b;
this.y=0==c?0:c?c:this.x
}
},scale:{
x:1,y:1,setTo:function(b,c){
this.x=b;
this.y=0==c?0:c?c:this.x
}
},_scale:{
x:1,y:1,setTo:function(b,c){
this.x=Math.abs(b)*ig.system.scale;
this.y=0==c?0:c?Math.abs(c)*
ig.system.scale:this.x
}
},inputEnabled:!1,frameName:"",alpha:1,currentPlay:"idle",width:0,height:0,angle:0,rotation:0,isClicked:!1,lastScale:{
x:0,y:0,setTo:function(b,c){
this.x=b;
this.y=0==c?0:c?c:this.x
}
},setProperty:function(){
var b=this.groupParent?ig.game.parentPos(this.groupParent):{
x:0,y:0
},c=b.y,d=this.height*this._scale.y;
this.pos.x=this.x+b.x-this.width*this._scale.x*this.anchor.x;
this.pos.y=this.y+c-d*this.anchor.y;
b=this.lastScale.y;
c=this.scale.y;
(this.scale.x!=this.lastScale.x||c!=b)&&
this.setScale(this.scale.x,this.scale.y)
},setAngle:function(b){
this.angle=b;
this.rotation=this.angle.toRad()
},getBounds:function(){
var b=this.width*this._scale.x,c=this.height*this._scale.y;
return{
x:this.pos.x,y:this.pos.y,width:b,height:c,right:this.pos.x+b,bottom:this.pos.y+c
}
},updateChildren:function(){
for(var b=0;
b<this.children.length;
b++){
var c=this.children[b];
c&&c.exists&&c.update&&c.update()
}this.visible!=this._visible&&(this._visible=this.visible)
},drawChildren:function(){
for(var b=0;
b<
this.children.length;
b++){
var c=this.children[b];
c&&c.exists&&c.draw&&c.draw()
}
},kill:function(){
this.exists=!1;
for(var b=0;
b<this.children.length;
b++)this.children[b].kill();
this.parent()
},update:function(){

},draw:function(){

}
})
});
ig.baked=!0;

ig.module("game.add-on.raw-image").requires("game.add-on.image").defines(function(){
RawImage=AddOnImage.extend({
imgUrl:"media/graphics/",sourceX:0,sourceY:0,spriteData:null,isReady:!1,init:function(b,c){
this.folderName=b;
this.imgName=c;
this.frameName=c+".png";
this.parent(this.imgUrl+b+"/"+this.frameName);
this.checkProperties()
},checkProperties:function(){
if(this.spriteData=0<this.data.width&&0<this.data.height?{
filename:this.frameName,frame:{
w:this.data.width,h:this.data.height
}
}:this.getDatas())this.size.x=
this.spriteData.frame.w,this.size.y=this.spriteData.frame.h,this.width=this.size.x,this.height=this.size.y
},getDatas:function(b){
var c=null;
b=b?b:this.folderName;
try{
var d=new ReadAtlas,f=d[b]?d[b]:[];
for(b=0;
b<f.length;
b++){
var e=f[b];
e.filename==this.frameName&&(c=e)
}return c
}catch(g){
return c
}
},setScale:function(b,c){
var d=this.size.x/(this.width*this._scale.x),f=this.size.y/(this.height*this._scale.y);
this.scale.setTo(b,c);
this.lastScale.setTo(b,c);
this._scale.setTo(Math.abs(b),Math.abs(c));
this.size.x=
this._scale.x*this.width*d;
this.size.y=this._scale.y*this.height*f
}
})
});
ig.baked=!0;

ig.module("game.add-on.add-image").requires("game.add-on.raw-image").defines(function(){
DrawImage=RawImage.extend({
name:"Image",imgUrl:"media/graphics/",sourceX:0,sourceY:0,spriteData:null,isReady:!1,init:function(b,c,d,f){
this.parent(d,f);
this.x=b;
this.y=c;
this.oriData=this.data
},addChild:function(b){
b.groupParent=this;
this.children.push(b)
},removeChild:function(b){
var c=this.children.indexOf(b);
this.children.splice(c,1);
b.zIndex=-1;
b.groupParent=null
},update:function(){
this.parent();
this.setProperty();

this.updateChildren()
},draw:function(){
if(this.exists){
var b=this.pos.x,c=this.pos.y,d=this.sourceX,f=this.sourceY,e=this.size.x/this._scale.x,g=this.size.y/this._scale.y,m=1,n=1,l=this.rotation.toDeg();
this.angle!=l&&(this.angle=l);
m=this.width*this._scale.x*this.anchor.x;
n=this.height*this._scale.y*this.anchor.y;
l=ig.system.context;
l.save();
1!=this.alpha&&(ig.system.context.globalAlpha=this.alpha);
l.translate(ig.system.getDrawPos(b+m),ig.system.getDrawPos(c+n));
0!=this.rotation&&ig.system.context.rotate(this.rotation);

ig.system.context.translate(ig.system.getDrawPos(-m-b),ig.system.getDrawPos(-n-c));
l.translate(ig.system.getDrawPos(b),ig.system.getDrawPos(c));
m=0>this.scale.x?!0:!1;
n=0>this.scale.y?!0:!1;
l.scale(this._scale.x,this._scale.y);
this.parent(0,0,d,f,e,g,m,n);
l.translate(ig.system.getDrawPos(-b),ig.system.getDrawPos(-c));
this.drawChildren();
1!=this.alpha&&(ig.system.context.globalAlpha=1);
ig.system.context.restore()
}
},kill:function(){
this.exists=!1
}
})
});
ig.baked=!0;

ig.module("game.add-on.add-signal").defines(function(){
AddSignal=ig.Class.extend({
init:function(b){
this.callBackFunction=null;
this.bindObject=b
},add:function(b,c){
if("function"!==typeof b)throw"Argument not a function";
this.callBackFunction=b.bind(c)
},dispatch:function(){
this.callBackFunction&&this.callBackFunction(this.bindObject)
}
})
});
ig.baked=!0;

ig.module("game.add-on.add-text").requires("game.add-on.entity","game.add-on.add-signal").defines(function(){
EntityText=AddOnEntity.extend({
name:"Text",fontType:"",fontSize:12,lineSpacing:0,fill:"#ffffff",wordWrap:!1,wordWrapWidth:0,lines:[],fontWeight:"normal",textAnchor:{
x:0,y:0
},exists:!0,showText:"",align:"left",init:function(b,c){
this.x=b;
this.y=c;
this.parent(b,c);
this.showText="";
this.onClick=new AddSignal(this);
this.onRelease=new AddSignal(this)
},inputProperty:function(b,c,d){
this.showText=
b;
this.fontSize=c;
this.fontType=d;
this.updateText()
},checkLines:function(){
var b="";
try{
var c=this.showText,d=c.split("\n")
}catch(f){
throw"text not detected";

}if(this.wordWrap){
var c=ig.system.context,e=this.fontWeight+" "+this.fontSize+"px "+this.fontType;
c.save();
c.font=e;
for(e=0;
e<d.length;
e++){
for(var g=d[e].split(" "),m=0,n=0;
n<g.length;
n++){
for(var l=g[n],p=0;
p<l.length;
p++)var q=ig.system.context.measureText(l[p]).width,r=ig.system.context.measureText(" ").width,m=m+(q+r);
p=" ";
n==g.length-
1&&(p="");
this.wordWrap&&m>this.wordWrapWidth&&n<g.length-1&&(l+="\n",m=0,p="");
b+=l+p
}e<d.length-1&&(b+="\n")
}c.restore();
return b
}return c
},updateText:function(){
this.lines=[];
for(var b=this.checkLines().split("\n"),c=0;
c<b.length;
c++)this.lines.push(b[c]);
this.textAnchor.x=0;
switch(this.align){
case "right":this.textAnchor.x=1;
break;
case "center":this.textAnchor.x=0.5;
break;
case "left":this.textAnchor.x=0
}this.getDimension()
},getDimension:function(){
var b=ig.system.context,c=this.fontWeight+" "+
this.fontSize+"px "+this.fontType;
b.save();
b.font=c;
for(var c=null,d=0,f=0;
f<this.lines.length;
f++){
for(var e=this.lines[f],g=0,m=0;
m<e.length;
m++)var n=b.measureText(e[m]).width,g=g+n;
c?g>c&&(c=g):c=g;
d+=this.fontSize+this.lineSpacing
}this.width=c;
this.height=d;
this.size.x=this.width*this._scale.x;
this.size.y=this.height*this._scale.y;
b.restore()
},setScale:function(b,c){
this.scale.setTo(b,c);
this.lastScale.setTo(b,c);
this._scale.setTo(Math.abs(b),Math.abs(c));
this.size.x=this._scale.x*this.width;

this.size.y=this._scale.y*this.height
},setText:function(b){
this.showText=b+""
},getBounds:function(){
var b=this.groupParent?ig.game.parentPos(this.groupParent):{
x:0,y:0
},c=this.width*this._scale.x,d=this.height*this._scale.y,f=this.x+b.x-c*this.anchor.x,b=this.y+b.y-d*this.anchor.y;
return{
x:f,y:b,width:c,height:d,right:f+c,bottom:b+d
}
},setProperty:function(){
var b=this.groupParent?ig.game.parentPos(this.groupParent):{
x:0,y:0
},c=b.y,d=this.height*this.anchor.y;
this.pos.x=this.x+b.x-(this.width*this.anchor.x-
this.width*this.textAnchor.x);
this.pos.y=this.y+c-d;
b=this.lastScale.y;
c=this.scale.y;
(this.scale.x!=this.lastScale.x||c!=b)&&this.setScale(this.scale.x,this.scale.y)
},addChild:function(b){
b.groupParent=this;
this.children.push(b);
ig.game.checkZIndexGroups()
},removeChild:function(b){
var c=this.children.indexOf(b);
this.children.splice(c,1);
b.zIndex=-1;
b.groupParent=null;
ig.game.checkZIndexGroups()
},checkPointer:function(){
if(this.inputEnabled){
var b=this.getBounds(),c=ig.game.pointer.pos;
c.x>=b.x&&
c.x<=b.right&&c.y>=b.y&&c.y<=b.bottom&&ig.game.pointer.check(this)
}
},update:function(){
this.exists&&(!ig.game||!(ig.game.addOnReady&&0>this.zIndex))&&(this.updateText(),this.setProperty(),this.updateChildren(),this.checkPointer())
},draw:function(){
if(this.exists&&(!ig.game||!(ig.game.addOnReady&&0>this.zIndex))&&this.visible){
var b=this.width*this.anchor.x-this.width*this.textAnchor.x,c=this.height*this.anchor.y,d=this.pos.x,f=this.pos.y,e=1,g=1;
0>this.scale.x&&(e=-1);
0>this.scale.y&&(g=-1);
var m=
ig.system.context,n=this.fontWeight+" "+this.fontSize+"px "+this.fontType,l=this.rotation.toDeg();
this.angle!=l&&(this.angle=l);
m.save();
1!=this.alpha&&(ig.system.context.globalAlpha=this.alpha);
m.translate(ig.system.getDrawPos(d+b),ig.system.getDrawPos(f+c));
m.rotate(this.rotation);
m.scale(this._scale.x,this._scale.y);
if(0>e||0>g)m.save(),m.scale(e,g);
m.translate(ig.system.getDrawPos(-b-d),ig.system.getDrawPos(-c-f));
m.fillStyle=this.fill;
m.textBaseline="top";
m.font=n;
m.textAlign=this.align;
for(b=
0;
b<this.lines.length;
b++)m.fillText(this.lines[b],d,f+b*(this.fontSize+this.lineSpacing));
this.drawChildren();
(0>e||0>g)&&m.restore();
1!=this.alpha&&(ig.system.context.globalAlpha=1);
ig.system.context.restore()
}
},clicked:function(){
this.isClicked||(this.isClicked=!0,this.onClick.dispatch(this))
},released:function(){
this.isClicked&&(this.isClicked=!1,this.onRelease.dispatch(this))
}
})
});
ig.baked=!0;

ig.module("game.add-on.state-addon").requires("impact.game","game.add-on.image","game.add-on.entity","game.add-on.raw-image","game.add-on.add-image","game.add-on.add-text").defines(function(){
ig.Game.inject({
groups:[],addOnReady:!1,init:function(){
this.addOnReady=!1;
this.centerX=ig.system.width/2;
this.centerY=ig.system.height/2;
this.gw=ig.system.width;
this.gh=ig.system.height
},parentPos:function(b){
for(var c={
x:0,y:0
},d=!1;
!d;
)c=this.countPos(b,c),b.groupParent?b=b.groupParent:d=!0;
return c
},countPos:function(b,
c){
c.x+=b.x;
c.y+=b.y;
return c
},addImage:function(b,c,d,f){
b=new DrawImage(b,c,d,f);
b.checkProperties();
return b
},addText:function(b,c,d,f,e,g){
b=ig.game.spawnEntity(EntityText,b,c,g);
b.inputProperty(d,f,e);
return b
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
c,d,f){
var e=ig.$new("div");
e.id=b;
document.body.appendChild(e);
$("#"+e.id).css("float","left");
$("#"+e.id).css("position","absolute");
if(ig.ua.mobile){
var g=window.innerHeight/mobileHeight,m=window.innerWidth/mobileWidth;
$("#"+e.id).css("left",this.pos.x*m);
$("#"+e.id).css("top",this.pos.y*g);
$("#"+e.id).css("width",this.size.x*m);
$("#"+e.id).css("height",this.size.y*g)
}else g=w/2-destW/2,m=h/2-destH/2,console.log(g,m),$("#"+e.id).css("left",g+this.pos.x*multiplier),$("#"+e.id).css("top",m+this.pos.y*
multiplier),$("#"+e.id).css("width",this.size.x*multiplier),$("#"+e.id).css("height",this.size.y*multiplier);
f?$("#"+e.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>"):$("#"+e.id).html("<a href='"+c+"'><img style='width:100%;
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
_SETTINGS.Branding.Logo.LinkEnabled&&(console.log("logo link enabled"),this.checkClickableLayer(b,_SETTINGS.Branding.Logo.Link,!0));
console.log("branding logo spawed ...")
},doesClickableLayerExist:function(b){
for(k in dynamicClickableEntityDivs)if(k==
b)return!0;
return!1
},checkClickableLayer:function(b,c,d){
"undefined"==typeof wm&&(this.doesClickableLayerExist(b)?(ig.game.showOverlay([b]),$("#"+b).find("[href]").attr("href",c)):this.createClickableOutboundLayer(b,c,"media/graphics/misc/invisible.png",d))
},createClickableOutboundLayer:function(b,c,d,f){
var e=ig.$new("div");
e.id=b;
document.body.appendChild(e);
$("#"+e.id).css("float","left");
$("#"+e.id).css("position","absolute");
if(ig.ua.mobile){
var g=window.innerHeight/mobileHeight,m=window.innerWidth/
mobileWidth;
$("#"+e.id).css("left",this.pos.x*m);
$("#"+e.id).css("top",this.pos.y*g);
$("#"+e.id).css("width",this.size.x*m);
$("#"+e.id).css("height",this.size.y*g)
}else g=w/2-destW/2,m=h/2-destH/2,console.log(g,m),$("#"+e.id).css("left",g+this.pos.x*multiplier),$("#"+e.id).css("top",m+this.pos.y*multiplier),$("#"+e.id).css("width",this.size.x*multiplier),$("#"+e.id).css("height",this.size.y*multiplier);
f?$("#"+e.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
height:100%' src='"+
d+"'></a>"):$("#"+e.id).html("<a href='"+c+"'><img style='width:100%;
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
size:{
x:270,y:72
},zIndex:750,type:ig.Entity.TYPE.B,image:new ig.Image("media/graphics/game/ui/more-games.png"),imageOffset:{
x:0,y:0
},init:function(b,c,d){
this.parent(b,c,d)
},ready:function(){
this.pos.x=371;
this.pos.y=389;
this.size.x=250;
this.size.y=72;
this.imageOffset.x=-330;
this.imageOffset.y=-12;
setTimeout(this.spawnDiv(),5)
},spawnDiv:function(){
if(!this.canSpawnDiv)if(this.canSpawnDiv=
!0,_SETTINGS.MoreGames.Enabled){
var b;
b=this.divLayerName?this.divLayerName:"more-games";
this.checkClickableLayer(b,_SETTINGS.MoreGames.Link,_SETTINGS.MoreGames.NewWindow);
if(ig.ua.mobile){
var c=window.innerHeight/mobileHeight,d=window.innerWidth/mobileWidth;
$("#"+b).css("left",this.pos.x*d);
$("#"+b).css("top",this.pos.y*c);
$("#"+b).css("width",this.size.x*d);
$("#"+b).css("height",this.size.y*c)
}else c=document.getElementById("game").offsetLeft,d=document.getElementById("game").offsetTop,$("#"+b).css("left",
c+this.pos.x*multiplier),$("#"+b).css("top",d+this.pos.y*multiplier),$("#"+b).css("width",this.size.x*multiplier),$("#"+b).css("height",this.size.y*multiplier)
}else this.kill()
},doesClickableLayerExist:function(b){
for(k in dynamicClickableEntityDivs)if(k==b)return!0;
return!1
},checkClickableLayer:function(b,c,d){
"undefined"==typeof wm&&(this.doesClickableLayerExist(b)?(ig.game.showOverlay([b]),$("#"+b).find("[href]").attr("href",c)):this.createClickableOutboundLayer(b,c,"media/graphics/misc/invisible.png",
d))
},createClickableOutboundLayer:function(b,c,d,f){
var e=ig.$new("div");
e.id=b;
document.body.appendChild(e);
$("#"+e.id).css("float","left");
$("#"+e.id).css("position","absolute");
if(ig.ua.mobile){
var g=window.innerHeight/mobileHeight,m=window.innerWidth/mobileWidth;
$("#"+e.id).css("left",this.pos.x*m);
$("#"+e.id).css("top",this.pos.y*g);
$("#"+e.id).css("width",this.size.x*m);
$("#"+e.id).css("height",this.size.y*g)
}else g=document.getElementById("game").offsetLeft,m=document.getElementById("game").offsetTop,
$("#"+e.id).css("left",g+this.pos.x*multiplier),$("#"+e.id).css("top",m+this.pos.y*multiplier),$("#"+e.id).css("width",this.size.x*multiplier),$("#"+e.id).css("height",this.size.y*multiplier);
f?$("#"+e.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>"):$("#"+e.id).html("<a href='"+c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>");
dynamicClickableEntityDivs[b]={

};
dynamicClickableEntityDivs[b].width=this.size.x*multiplier;
dynamicClickableEntityDivs[b].height=
this.size.y*multiplier;
dynamicClickableEntityDivs[b].entity_pos_x=this.pos.x;
dynamicClickableEntityDivs[b].entity_pos_y=this.pos.y
},hide:function(){
var b="more-games";
this.divLayerName&&(b=this.divLayerName);
document.getElementById(b).style.visibility="hidden";
$("#"+b).hide()
},show:function(){
var b="more-games";
this.divLayerName&&(b=this.divLayerName);
document.getElementById(b).style.visibility="visible";
$("#"+b).show()
},kill:function(){
this.parent();
this.hide()
},clicking:function(){

},released:function(){

},
over:function(){

},leave:function(){

},draw:function(){
var b=this.pos.x+this.imageOffset.x,c=this.pos.y+this.imageOffset.y;
this.image&&this.image.draw(b,c)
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
for(var f=0,e=1;
48>=e;
e+=1)b.lineTo(0+800*Math.cos(2*e*Math.PI/48),0+800*Math.sin(2*e*Math.PI/48)),f++,2==f&&(f=0,b.lineTo(0,0));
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
this.isClicking&&!this.firstClick&&"function"==typeof b.clicked&&b.clicked();
this.firstClick&&!this.isReleased&&"function"==typeof b.clicking&&b.clicking();

this.firstClick&&this.isReleased&&"function"==typeof b.released&&b.released()
},refreshPos:function(){
if(ig.ua.mobile){
var b=window.innerHeight/mobileHeight;
this.pos.x=ig.input.mouse.x/(window.innerWidth/mobileWidth)-this.size.x/2+ig.game.screen.x;
this.pos.y=ig.input.mouse.y/b-this.size.y/2
}else this.pos.x=ig.input.mouse.x/multiplier-this.size.x/2+ig.game.screen.x,this.pos.y=ig.input.mouse.y/multiplier-this.size.y/2
},update:function(){
this.refreshPos();
var b=null,c=-1;
for(a=this.objectArray.length-
1;
-1<a;
a--)this.objectArray[a].zIndex>c&&(c=this.objectArray[a].zIndex,b=this.objectArray[a]);
null!=b?(null!=this.hoveringItem&&"function"==typeof this.hoveringItem.leave&&this.hoveringItem!=b&&this.hoveringItem.leave(),null!=this.hoveringItem&&"function"==typeof this.hoveringItem.over&&this.hoveringItem==b&&this.hoveringItem.over(),this.hoveringItem=b,this.clickObject(b),this.objectArray=[]):null!=this.hoveringItem&&"function"==typeof this.hoveringItem.leave&&(this.hoveringItem.leave(),this.hoveringItem=
null);
this.isClicking&&!this.firstClick?this.firstClick=!0:this.isReleased&&this.firstClick&&(this.firstClick=!1);
this.isClicking=ig.input.pressed("click");
this.isReleased=ig.input.released("click")
}
})
});
ig.baked=!0;
ig.module("game.entities.pointer-selector").requires("game.entities.pointer").defines(function(){
EntityPointerSelector=EntityPointer.extend({
zIndex:5E3,_wmDrawBox:!0,_wmBoxColor:"rgba(0, 0, 255, 0.7)",size:{
x:15,y:15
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

ig.module("plugins.sat").requires("impact.impact").defines(function(){
ig.SAT=ig.Class.extend({
init:function(){

},mtvForShapeIntersect:function(b,c){
var d=1E4,f=null,e=[],g=[];
if(b.isCircle()&&c.isCircle())e.push(b.center.subtract(c.center).normalized());
else if(c.isCircle()){
for(var m=b.pointList[0],n=c.center.manhattanDistance(m),l=1;
l<b.pointList.length;
l++){
var p=b.pointList[l],q=c.center.manhattanDistance(p);
q<n&&(n=q,m=p)
}g.push(c.center.subtract(m).normalized())
}else if(b.isCircle()){
l=c;
c=b;

b=l;
m=b.pointList[0];
n=c.center.manhattanDistance(m);
for(l=1;
l<b.pointList.length;
l++)p=b.pointList[l],q=c.center.manhattanDistance(p),q<n&&(n=q,m=p);
g.push(c.center.subtract(m).normalized())
}else e=b.getNormalizedAxes(),g=c.getNormalizedAxes();
for(l=0;
l<e.length;
l++){
var m=e[l],q=b.project(m),r=c.project(m);
if(q.overlap(r)){
n=q.getOverlap(r);
if(q.contains(r)||r.contains(q))p=Math.abs(q.min-r.min),q=Math.abs(q.max-r.max),n=p<q?n+p:n+q;
n<d&&(d=n,f=m)
}else return null
}for(l=0;
l<g.length;
l++)if(m=g[l],
q=b.project(m),r=c.project(m),q.overlap(r)){
n=q.getOverlap(r);
if(q.contains(r)||r.contains(q))p=Math.abs(q.min-r.min),q=Math.abs(q.max-r.max),n=p<q?n+p:n+q;
n<d&&(d=n,f=m)
}else return null;
return new ig.SAT.MTV(f,d)
},simpleShapeIntersect:function(b,c){
var d=[],f=[];
if(b.isCircle()&&c.isCircle())d.push(b.center.subtract(c.center).normalized());
else if(c.isCircle()){
for(var e=b.pointList[0],g=c.center.manhattanDistance(e),m=1;
m<b.pointList.length;
m++){
var n=b.pointList[m],l=c.center.manhattanDistance(n);

l<g&&(g=l,e=n)
}f.push(c.center.subtract(e).normalized())
}else if(b.isCircle()){
m=c;
c=b;
b=m;
e=b.pointList[0];
g=c.center.manhattanDistance(e);
for(m=1;
m<b.pointList.length;
m++)n=b.pointList[m],l=c.center.manhattanDistance(n),l<g&&(g=l,e=n);
f.push(c.center.subtract(e).normalized())
}else d=b.getAxes(),f=c.getAxes();
for(m=0;
m<d.length;
m++)if(g=d[m],e=b.project(g),g=c.project(g),!e.overlap(g))return!1;
for(m=0;
m<f.length;
m++)if(g=f[m],e=b.project(g),g=c.project(g),!g.overlap(e))return!1;
return!0
}
});
ig.SAT.Vector2D=
ig.Class.extend({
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
return 0==b?new ig.SAT.Vector2D(0,0):new ig.SAT.Vector2D(this.x/b,this.y/b)
},distance:function(b){
var c=b.x-this.x;
b=b.y-this.y;
return Math.sqrt(c*
c+b*b)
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
var d=b[c];
this.pointList.push(new ig.SAT.Vector2D(d.x,d.y))
}
},isCircle:function(){
return!1
},getAxes:function(){
var b=
[];
if(1>=this.pointList.length)return b;
if(2==this.pointList.length){
var c=this.pointList[0],d=this.pointList[1],c=c.subtract(d),c=c.getNormal();
(0!=c.x||0!=c.y)&&b.push(c);
return b
}for(var f=0;
f<this.pointList.length;
f++)c=this.pointList[f],d=this.pointList[f+1==this.pointList.length?0:f+1],c=c.subtract(d),c=c.getNormal(),(0!=c.x||0!=c.y)&&b.push(c);
return b
},getNormalizedAxes:function(){
for(var b=[],c=0;
c<this.pointList.length;
c++){
var d=this.pointList[c].subtract(this.pointList[c+1==this.pointList.length?
0:c+1]).getNormalizedNormal();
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
var c=new ig.SAT.Projection([],b);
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
var f=b[d].dotProduct(c);
this.min>f&&(this.min=f);
f>this.max&&(this.max=f)
}
},overlap:function(b){
return!(this.max<b.min||b.max<this.min)
},getOverlap:function(b){
var c=this.max-b.min;
b=b.max-this.min;
b<c&&(c=b);
return c
},contains:function(b){
var c=this.max-this.min;
if(b.max-b.min<c){
var d=this.max-b.min;
0>=d&&(d=b.max-
this.min);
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
ig.baked=!0;

ig.module("plugins.button").requires("impact.impact","plugins.sat").defines(function(){
ig.Button=ig.Class.extend({
buttonType:0,animSheet:null,upImage:null,downImage:null,hoverImage:null,upAnim:null,downAnim:null,hoverAnim:null,pos:{
x:0,y:0
},rect:{
x:0,y:0,w:0,h:0
},points:[],offset:{
x:0,y:0
},scale:{
x:1,y:1
},skew:{
x:0,y:0
},angle:0,alpha:1,down:!1,over:!1,posRelativeTo:null,image:null,imageOffset:{
x:0,y:0
},fillStyle:null,strokeStyle:null,strokeWidth:0,roundedRadius:5,edgeRadius:5,downFillStyle:null,downStrokeStyle:null,
overFillStyle:null,overStrokeStyle:null,text:null,textList:null,textFont:null,textFontSize:24,textLineHeight:24,textHeightAdjustment:0,textOffset:{
x:0,y:0
},textScale:{
x:1,y:1
},textSkew:{
x:0,y:0
},textAngle:0,textAlpha:1,textColor:{
r:255,g:255,b:255
},btnShadowImage:null,btnShadowOffset:{
x:0,y:2
},btnShadowColor:"rgba(0,0,0,0.5)",textShadowOffset:{
x:0,y:2
},textShadowColor:"rgba(0,0,0,0.5)",btnShadowDisabled:!0,textShadowDisabled:!0,disabled:!1,hidden:!1,antialiasingEnabled:!1,clickStateName:"click",keyStateName:"",
overOffset:{
x:0,y:0
},downOffset:{
x:0,y:1
},scaleMultiplier:1,overScaleMultiplier:1.01,downScaleMultiplier:0.99,detectionRect:{
x:0,y:0,w:0,h:0
},detectionPoints:[],parentEntity:null,pointer:null,init:function(b){
this.textFont="NinjutsuBB-Bold, Impact, Charcoal, sans-serif";
this.textLineHeight=this.textFontSize=24;
this.parentEntity=b;
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0];
this.sat=new ig.SAT
},setPos:function(b,c){
b&&(this.pos.x=b.x,this.pos.y=b.y,this.setPosRelativeTo(c))
},setPosRelativeTo:function(b,
c){
if(b&&b.pos&&!(null==b.pos.x||null==b.pos.y))this.posRelativeTo=b,this.setPos(c)
},setRect:function(b){
b&&(this.rect.x=b.x,this.rect.y=b.y,this.rect.w=0<=b.w?b.w:1,this.rect.h=0<=b.h?b.h:1,this.detectionRect.x=this.rect.x,this.detectionRect.y=this.rect.y,this.detectionRect.w=this.rect.w,this.detectionRect.h=this.rect.h)
},setPoints:function(b){
if(b){
for(var c=0;
c<b.length;
c++){
var d=b[c];
this.points.push({
x:d.x,y:d.y
})
}this.recalculateDetectionPoints()
}
},setAngle:function(b){
this.angle=b;
this.recalculateDetectionRect();

this.recalculateDetectionPoints()
},setScale:function(b,c){
b&&c&&(this.scale.x=b,this.scale.y=c,this.recalculateDetectionRect(),this.recalculateDetectionPoints())
},setFont:function(b,c){
this.textFont=c;
this.textLineHeight=this.textFontSize=b;
this.textHeightAdjustment=this.textList?0.8*this.textLineHeight-this.textList.length/2*this.textLineHeight:0.8*this.textLineHeight
},setText:function(b){
this.text=b;
1<=this.rect.w?(this.textList=this.wrapText(b,this.rect.w),this.textHeightAdjustment=0.8*this.textLineHeight-
this.textList.length/2*this.textLineHeight):this.textList=null
},setTextOffset:function(b){
b&&(this.textOffset.x=b.x,this.textOffset.y=b.y)
},setImage:function(b,c){
this.image=b;
this.setImageOffset(c)
},setImageOffset:function(b){
b&&(this.imageOffset.x=b.x,this.imageOffset.y=b.y)
},setUpImage:function(b){
if(this.upImage=b)this.buttonType=ig.BUTTONTYPE.IMAGE
},setOverImage:function(b){
if(this.overImage=b)this.buttonType=ig.BUTTONTYPE.IMAGE
},setDownImage:function(b){
if(this.downImage=b)this.buttonType=ig.BUTTONTYPE.IMAGE
},
setAnimSheet:function(b){
if(this.animSheet=b){
b=this.animSheet.image.width/this.animSheet.width;
var c=this.animSheet.image.height/this.animSheet.height;
b=Math.floor(b);
c=Math.floor(c);
3==b*c?(this.upAnim=new ig.Animation(this.animSheet,1,[0]),this.overAnim=new ig.Animation(this.animSheet,1,[1]),this.downAnim=new ig.Animation(this.animSheet,1,[2]),this.buttonType=ig.BUTTONTYPE.ANIMSHEET):2==b*c?(this.upAnim=new ig.Animation(this.animSheet,1,[0]),this.overAnim=null,this.downAnim=new ig.Animation(this.animSheet,
1,[1]),this.buttonType=ig.BUTTONTYPE.ANIMSHEET):1==b*c&&this.setUpImage(this.animSheet.image)
}
},draw:function(){
if(!this.hidden){
this.btnShadowDisabled||this.drawBtnShadow();
var b=ig.system.context,c=this.pos.x+this.offset.x,d=this.pos.y+this.offset.y;
this.down?(c+=this.downOffset.x,d+=this.downOffset.y):this.over&&(c+=this.overOffset.x,d+=this.overOffset.y);
this.posRelativeTo&&(c+=this.posRelativeTo.pos.x,d+=this.posRelativeTo.pos.y);
this.antialiasingEnabled||(c=this.bitwiseRound(c),d=this.bitwiseRound(d));

b.save();
b.globalAlpha=this.alpha;
b.transform(this.scale.x*this.scaleMultiplier,this.skew.x,this.skew.y,this.scale.y*this.scaleMultiplier,c,d);
b.rotate(this.angle);
if(this.buttonType==ig.BUTTONTYPE.ROUNDED_RECT||this.buttonType==ig.BUTTONTYPE.SQUARE_RECT||this.buttonType==ig.BUTTONTYPE.OCTOGON||this.buttonType==ig.BUTTONTYPE.PILL||this.buttonType==ig.BUTTONTYPE.CIRCLE){
d=this.strokeStyle;
c=this.fillStyle;
this.down?(this.downStrokeStyle&&(d=this.downStrokeStyle),this.downFillStyle&&(c=this.downFillStyle)):
this.over&&(this.overStrokeStyle&&(d=this.overStrokeStyle),this.overFillStyle&&(c=this.overFillStyle));
b.strokeStyle=d;
b.fillStyle=c;
var f=!1,e=!1;
d&&0<this.strokeWidth&&(e=!0,b.lineWidth=this.strokeWidth);
c&&(f=!0);
this.buttonType==ig.BUTTONTYPE.SQUARE_RECT?(f&&b.fillRect(this.rect.x,this.rect.y,this.rect.w,this.rect.h),e&&b.strokeRect(this.rect.x,this.rect.y,this.rect.w,this.rect.h)):this.buttonType==ig.BUTTONTYPE.ROUNDED_RECT?this.roundRect(b,this.rect.x,this.rect.y,this.rect.w,this.rect.h,this.roundedRadius,
f,e):this.buttonType==ig.BUTTONTYPE.OCTOGON?this.octogon(b,this.rect.x,this.rect.y,this.rect.w,this.rect.h,this.edgeRadius,f,e):this.buttonType==ig.BUTTONTYPE.PILL?this.pill(b,this.rect.x,this.rect.y,this.rect.w,this.rect.h,f,e):this.buttonType==ig.BUTTONTYPE.CIRCLE&&this.circle(b,this.rect.x,this.rect.y,this.rect.w,this.rect.h,f,e)
}else this.buttonType==ig.BUTTONTYPE.IMAGE&&null!=this.upImage?(f=this.upImage,this.down&&this.downImage?f=this.downImage:this.over&&this.overImage&&(f=this.overImage),
c=-f.width/2,d=-f.height/2,this.antialiasingEnabled||(c=this.bitwiseRound(c),d=this.bitwiseRound(d)),f.draw(c,d)):this.buttonType==ig.BUTTONTYPE.ANIMSHEET&&null!=this.upAnim&&(f=this.upAnim,this.down&&this.downAnim?f=this.downAnim:this.over&&this.overAnim&&(f=this.overAnim),c=-this.animSheet.width/2,d=-this.animSheet.height/2,this.antialiasingEnabled||(c=this.bitwiseRound(c),d=this.bitwiseRound(d)),f.draw(c,d));
this.image?(c=this.imageOffset.x-this.image.width/2,d=this.imageOffset.y-this.image.height/
2,this.antialiasingEnabled||(c=this.bitwiseRound(c),d=this.bitwiseRound(d)),this.image.draw(c,d)):this.anim&&(c=this.imageOffset.x-this.anim.sheet.width/2,d=this.imageOffset.y-this.anim.sheet.height/2,this.antialiasingEnabled||(c=this.bitwiseRound(c),d=this.bitwiseRound(d)),this.anim.draw(c,d));
if(this.textShadowDisabled&&this.text&&""!=this.text)if(b.font=this.textFontSize+"px "+this.textFont,b.textAlign="center",c=this.textOffset.x,d=this.textOffset.y,d+=this.textHeightAdjustment,this.antialiasingEnabled||
(c=this.bitwiseRound(c),d=this.bitwiseRound(d)),b.transform(this.textScale.x,this.textSkew.x,this.textSkew.y,this.textScale.y,c,d),b.rotate(this.textAngle),this.textList)for(c=0;
c<this.textList.length;
c++)b.fillStyle=this.getTextColorStr(),b.fillText(this.textList[c],0,0),d+=this.textLineHeight;
else b.fillStyle=this.getTextColorStr(),b.fillText(str,0,0);
b.restore();
this.textShadowDisabled||this.drawTextShadow()
}
},update:function(){
if(!this.disabled)if(this.pointerInputOverlap()||this.keyInputReleased()){
if(this.over=
this.down=!1,this.scaleMultiplier=1,ig.ua.mobile||(this.over=!0,this.scaleMultiplier=this.overScaleMultiplier),this.clickInputDetected()&&(this.down=!0,this.over=!1,this.scaleMultiplier=this.downScaleMultiplier),this.clickInputReleased()||this.keyInputReleased())this.over=this.down=!1,this.scaleMultiplier=1,ig.ua.mobile||(this.over=!0,this.scaleMultiplier=this.overScaleMultiplier),"function"===typeof this.clickedFunction&&this.clickedFunction()
}else this.over=this.down=!1,this.scaleMultiplier=1
},
pointerInputOverlap:function(){
var b=ig.game.inputPos;
null==b&&(b=this.getInputPos());
if(this.sat&&0<this.detectionPoints.length){
var c=[],d=this.pos.x+this.offset.x,f=this.pos.y+this.offset.y;
this.down?(d+=this.downOffset.x,f+=this.downOffset.y):this.over&&(d+=this.overOffset.x,f+=this.overOffset.y);
this.posRelativeTo&&(d+=this.posRelativeTo.pos.x,f+=this.posRelativeTo.pos.y);
this.antialiasingEnabled||(d=this.bitwiseRound(d),f=this.bitwiseRound(f));
for(var e=0;
e<this.detectionPoints.length;
e++){
var g=
this.detectionPoints[e];
c.push({
x:d+g.x,y:f+g.y
})
}b=new ig.SAT.Shape([b]);
c=new ig.SAT.Shape(c);
result=this.sat.mtvForShapeIntersect(b,c);
return null==result?!1:!0
}c={

};
c.x=b.x;
c.y=b.y;
c.w=1;
c.h=1;
b={

};
b.x=this.pos.x+this.detectionRect.x;
b.y=this.pos.y+this.detectionRect.y;
b.w=this.detectionRect.w;
b.h=this.detectionRect.h;
this.posRelativeTo&&(b.x+=this.posRelativeTo.pos.x,b.y+=this.posRelativeTo.pos.y);
return this.aabbCheck(c,b)?!0:!1
},keyInputReleased:function(){
return ig.input.released(this.keyStateName)?
!0:!1
},clickInputDetected:function(){
return ig.input.state(this.clickStateName)?!0:!1
},clickInputReleased:function(){
return ig.input.released(this.clickStateName)?!0:!1
},show:function(){
this.hidden&&(this.hidden=!1)
},hide:function(){
this.hidden||(this.hidden=!0)
},enable:function(){
this.disabled&&(this.disabled=!1)
},disable:function(){
this.disabled||(this.disabled=!0)
},recalculateDetectionRect:function(){
var b=this.rect.w/2-Math.abs(Math.cos(this.angle)*(this.rect.w/2)),c=Math.abs(Math.sin(this.angle)*
(this.rect.w/2))-Math.abs(Math.sin(this.angle)*(this.rect.h/2)),b=Math.abs(b),c=Math.abs(c);
b>this.rect.w/2-this.rect.h/2&&(b=this.rect.w/2-this.rect.h/2);
this.detectionRect.x=this.rect.x+b;
this.detectionRect.y=this.rect.y-c;
this.detectionRect.w=this.rect.w-2*b;
this.detectionRect.h=this.rect.h+2*c;
this.detectionRect.x=this.detectionRect.x+this.detectionRect.w/2-this.detectionRect.w/2*this.scale.x;
this.detectionRect.y=this.detectionRect.y+this.detectionRect.h/2-this.detectionRect.h/2*this.scale.y;

this.detectionRect.w*=this.scale.x;
this.detectionRect.h*=this.scale.y;
0>this.detectionRect.w&&(this.detectionRect.x+=this.detectionRect.w,this.detectionRect.w*=-1);
0>this.detectionRect.h&&(this.detectionRect.y+=this.detectionRect.h,this.detectionRect.h*=-1)
},recalculateDetectionPoints:function(){
if(0!=this.points.length){
this.detectionPoints=[];
for(var b=0;
b<this.points.length;
b++){
var c=this.rotatePointAroundOrigin(this.angle,this.points[b]);
c.x*=this.scale.x;
c.y*=this.scale.y;
this.detectionPoints.push(c)
}
}
},
rotatePointAroundOrigin:function(b,c){
var d=Math.sin(b),f=Math.cos(b);
return{
x:c.x*f+c.y*d,y:-c.x*d+c.y*f
}
},drawBtnShadow:function(){
var b=ig.system.context,c=this.pos.x+this.offset.x+this.btnShadowOffset.x,d=this.pos.y+this.offset.y+this.btnShadowOffset.y;
this.posRelativeTo&&(c+=this.posRelativeTo.pos.x,d+=this.posRelativeTo.pos.y);
this.antialiasingEnabled||(c=this.bitwiseRound(c),d=this.bitwiseRound(d));
b.save();
b.globalAlpha=this.alpha;
b.transform(this.scale.x,this.skew.x,this.skew.y,this.scale.y,
c,d);
b.rotate(this.angle);
if(this.buttonType==ig.BUTTONTYPE.ROUNDED_RECT||this.buttonType==ig.BUTTONTYPE.SQUARE_RECT||this.buttonType==ig.BUTTONTYPE.OCTOGON||this.buttonType==ig.BUTTONTYPE.PILL||this.buttonType==ig.BUTTONTYPE.CIRCLE)if(b.strokeStyle=this.strokeStyle,b.fillStyle=this.btnShadowColor,d=c=!1,this.strokeStyle&&0<this.strokeWidth&&(d=!0,b.lineWidth=this.strokeWidth),this.fillStyle&&(c=!0),this.buttonType==ig.BUTTONTYPE.SQUARE_RECT)if(c&&d){
var d=this.rect.x-(this.strokeWidth-1)/2,f=this.rect.y-
(this.strokeWidth-1)/2,e=this.rect.w+(this.strokeWidth-1),g=this.rect.h+(this.strokeWidth-1);
this.antialiasingEnabled||(d=this.bitwiseRound(d),f=this.bitwiseRound(f),e=this.bitwiseRound(e),g=this.bitwiseRound(g));
b.fillRect(d,f,e,g)
}else c&&!d?b.fillRect(this.rect.x,this.rect.y,this.rect.w,this.rect.h):!c&&d&&b.strokeRect(this.rect.x,this.rect.y,this.rect.w,this.rect.h);
else this.buttonType==ig.BUTTONTYPE.ROUNDED_RECT?(d=this.rect.x-(this.strokeWidth-1)/2,f=this.rect.y-(this.strokeWidth-1)/2,e=this.rect.w+
(this.strokeWidth-1),g=this.rect.h+(this.strokeWidth-1),this.antialiasingEnabled||(d=this.bitwiseRound(d),f=this.bitwiseRound(f),e=this.bitwiseRound(e),g=this.bitwiseRound(g)),this.roundRect(b,d,f,e,g,2*this.roundedRadius,c,!1)):this.buttonType==ig.BUTTONTYPE.OCTOGON?(d=this.rect.x-(this.strokeWidth-1)/2,f=this.rect.y-(this.strokeWidth-1)/2,e=this.rect.w+(this.strokeWidth-1),g=this.rect.h+(this.strokeWidth-1),this.antialiasingEnabled||(d=this.bitwiseRound(d),f=this.bitwiseRound(f),e=this.bitwiseRound(e),
g=this.bitwiseRound(g)),this.octogon(b,d,f,e,g,2*this.edgeRadius,c,!1)):this.buttonType==ig.BUTTONTYPE.PILL?(d=this.rect.x-(this.strokeWidth-1)/2,f=this.rect.y-(this.strokeWidth-1)/2,e=this.rect.w+(this.strokeWidth-1),g=this.rect.h+(this.strokeWidth-1),this.antialiasingEnabled||(d=this.bitwiseRound(d),f=this.bitwiseRound(f),e=this.bitwiseRound(e),g=this.bitwiseRound(g)),this.pill(b,d,f,e,g,c,!1)):this.buttonType==ig.BUTTONTYPE.CIRCLE&&(d=this.rect.x-(this.strokeWidth-1)/2,f=this.rect.y-(this.strokeWidth-
1)/2,e=this.rect.w+(this.strokeWidth-1),g=this.rect.h+(this.strokeWidth-1),this.antialiasingEnabled||(d=this.bitwiseRound(d),f=this.bitwiseRound(f),e=this.bitwiseRound(e),g=this.bitwiseRound(g)),this.circle(b,d,f,e,g,c,!1));
b.restore()
},drawTextShadow:function(){
var b=ig.system.context,c=this.pos.x+this.offset.x+this.textShadowOffset.x,d=this.pos.y+this.offset.y+this.textShadowOffset.y;
this.down?(c+=this.downOffset.x,d+=this.downOffset.y):this.over&&(c+=this.overOffset.x,d+=this.overOffset.y);
this.posRelativeTo&&
(c+=this.posRelativeTo.pos.x,d+=this.posRelativeTo.pos.y);
this.antialiasingEnabled||(c=this.bitwiseRound(c),d=this.bitwiseRound(d));
b.save();
b.globalAlpha=this.alpha;
b.transform(this.scale.x*this.scaleMultiplier,this.skew.x,this.skew.y,this.scale.y*this.scaleMultiplier,c,d);
b.rotate(this.angle);
if(this.text&&""!=this.text)if(b.font=this.textFontSize+"px "+this.textFont,b.textAlign="center",c=this.textOffset.x,d=this.textOffset.y,d+=this.textHeightAdjustment,this.antialiasingEnabled||(c=this.bitwiseRound(c),
d=this.bitwiseRound(d)),b.transform(this.textScale.x,this.textSkew.x,this.textSkew.y,this.textScale.y,c,d),b.rotate(this.textAngle),this.textList)for(c=0;
c<this.textList.length;
c++)b.fillStyle=this.textShadowColor,b.fillText(this.textList[c],0,0),d+=this.textLineHeight;
else b.fillStyle=this.textShadowColor,b.fillText(str,0,0);
b.restore();
c=this.pos.x+this.offset.x;
d=this.pos.y+this.offset.y;
this.down?(c+=this.downOffset.x,d+=this.downOffset.y):this.over&&(c+=this.overOffset.x,d+=this.overOffset.y);

this.posRelativeTo&&(c+=this.posRelativeTo.pos.x,d+=this.posRelativeTo.pos.y);
this.antialiasingEnabled||(c=this.bitwiseRound(c),d=this.bitwiseRound(d));
b.save();
b.globalAlpha=this.alpha;
b.transform(this.scale.x*this.scaleMultiplier,this.skew.x,this.skew.y,this.scale.y*this.scaleMultiplier,c,d);
b.rotate(this.angle);
if(this.text&&""!=this.text)if(b.font=this.textFontSize+"px "+this.textFont,b.textAlign="center",c=this.textOffset.x,d=this.textOffset.y,d+=this.textHeightAdjustment,this.antialiasingEnabled||
(c=this.bitwiseRound(c),d=this.bitwiseRound(d)),b.transform(this.textScale.x,this.textSkew.x,this.textSkew.y,this.textScale.y,c,d),b.rotate(this.textAngle),this.textList)for(c=0;
c<this.textList.length;
c++)b.fillStyle=this.getTextColorStr(),b.fillText(this.textList[c],0,0),d+=this.textLineHeight;
else b.fillStyle=this.getTextColorStr(),b.fillText(str,0,0);
b.restore()
},aabbCheck:function(b,c){
return b.x+b.w>c.x&&b.x<c.x+c.w&&b.y+b.h>c.y&&b.y<c.y+c.h?!0:!1
},wrapText:function(b,c){
var d=ig.system.context;

d.font=this.textFontSize+"px "+this.textFont;
for(var f=b.split(" "),e="",g=[],m=0;
m<f.length;
m++){
var n=e+f[m]+" ";
d.measureText(n).width>c&&0<m?(g.push(e),e=f[m]+" "):e=n
}g.push(e);
return g
},roundRect:function(b,c,d,f,e,g,m,n){
"undefined"==typeof n&&(n=!0);
"undefined"===typeof g&&(g=5);
b.beginPath();
b.moveTo(c+g,d);
b.lineTo(c+f-g,d);
b.quadraticCurveTo(c+f,d,c+f,d+g);
b.lineTo(c+f,d+e-g);
b.quadraticCurveTo(c+f,d+e,c+f-g,d+e);
b.lineTo(c+g,d+e);
b.quadraticCurveTo(c,d+e,c,d+e-g);
b.lineTo(c,d+g);
b.quadraticCurveTo(c,
d,c+g,d);
b.closePath();
n&&b.stroke();
m&&b.fill()
},octogon:function(b,c,d,f,e,g,m,n){
"undefined"==typeof n&&(n=!0);
"undefined"===typeof g&&(g=5);
b.beginPath();
b.moveTo(c+g,d);
b.lineTo(c+f-g,d);
b.lineTo(c+f,d+g);
b.lineTo(c+f,d+e-g);
b.lineTo(c+f-g,d+e);
b.lineTo(c+g,d+e);
b.lineTo(c,d+e-g);
b.lineTo(c,d+g);
b.lineTo(c+g,d);
b.closePath();
n&&b.stroke();
m&&b.fill()
},pill:function(b,c,d,f,e,g,m){
"undefined"==typeof m&&(m=!0);
var n=e/2;
b.beginPath();
b.arc(c+n,d+n,n,0.5*Math.PI,1.5*Math.PI);
b.lineTo(c+f-n,d);

b.arc(c+f-n,d+n,n,1.5*Math.PI,0.5*Math.PI);
b.lineTo(c+n,d+e);
b.closePath();
m&&b.stroke();
g&&b.fill()
},circle:function(b,c,d,f,e,g,m){
f=this.rect.h/2;
c=this.rect.x+this.rect.w/2;
d=this.rect.y+f;
b.beginPath();
b.arc(c,d,f,0,2*Math.PI);
b.closePath();
m&&b.stroke();
g&&b.fill()
},bitwiseRound:function(b){
return 0.5+b<<0
},getInputPos:function(){
var b={
x:0,y:0
};
if(ig.ua.mobile){
var c=window.innerHeight/mobileHeight;
b.x=ig.input.mouse.x/(window.innerWidth/mobileWidth)+ig.game.screen.x;
b.y=ig.input.mouse.y/c
}else b.x=
ig.input.mouse.x/multiplier+ig.game.screen.x,b.y=ig.input.mouse.y/multiplier;
return b
},getTextColorStr:function(){
return"rgba("+this.textColor.r+","+this.textColor.g+","+this.textColor.b+","+this.textAlpha+")"
}
});
ig.BUTTONTYPE={
LABEL_ONLY:0,SQUARE_RECT:1,ROUNDED_RECT:2,OCTOGON:3,PILL:4,CIRCLE:5,IMAGE:6,ANIMSHEET:7
}
});
ig.baked=!0;

ig.module("game.entities.fade-transition").requires("impact.impact").defines(function(){
EntityFadeTransition=ig.Entity.extend({
zIndex:2E4,overlayAlpha:1,transitionDuration:0.2,transitionTime:0,transitionFadein:!1,transitionFadeout:!1,transitionEndFunction:null,init:function(b,c,d){
this.parent(b,c,d)
},draw:function(){
this.drawTransition()
},update:function(){
if(this.transitionFadein){
var b=ig.system.clock.delta()-this.transitionTime,b=b/this.transitionDuration;
1<b&&(b=1);
this.overlayAlpha=1-b;
1<=b&&
(this.transitionFadein=!1,this.transitionEndFunction&&this.transitionEndFunction())
}else this.transitionFadeout&&(b=ig.system.clock.delta()-this.transitionTime,b/=this.transitionDuration,1<b&&(b=1),this.overlayAlpha=b,1<=b&&(this.transitionFadeout=!1,this.transitionEndFunction&&this.transitionEndFunction()))
},drawTransition:function(){
if(this.transitionFadein||this.transitionFadeout)ig.system.context.globalAlpha=this.overlayAlpha,ig.system.context.fillStyle="#000000",ig.system.context.fillRect(0,
0,ig.system.width,ig.system.height),ig.system.context.globalAlpha=1
},startFadeinTransition:function(){
this.transitionFadein||(this.transitionFadein=!0,this.transitionTime=ig.system.clock.delta())
},startFadeoutTransition:function(){
this.transitionFadeout||(this.transitionFadeout=!0,this.transitionTime=ig.system.clock.delta())
}
})
});
ig.baked=!0;

ig.module("game.entities.options-popout").requires("impact.entity","plugins.button").defines(function(){
EntityOptionsPopout=ig.Entity.extend({
zIndex:11E3,bgAlpha:0,alpha:1,transitionDuration:0.2,transitionTime:0,transitionIn:!1,transitionOut:!1,hidden:!0,offset:{
x:0,y:0
},relStartPos:{
x:0,y:0
},endPos:{
x:0,y:0
},bgImage:new ig.Image("media/graphics/game/backgrounds/popup-base.png"),bgImageOffset:{
x:0,y:0
},buttonImage:new ig.Image("media/graphics/game/ui/generic-button.png"),musicImage:new ig.Image("media/graphics/game/ui/icon-music.png"),
soundImage:new ig.Image("media/graphics/game/ui/icon-sfx.png"),backButton:null,musicLabelPos:{
x:-80,y:90
},soundLabelPos:{
x:-80,y:130
},musicBarRect:{
x:20,y:90,w:135,h:16
},soundBarRect:{
x:20,y:130,w:135,h:16
},barImage:new ig.Image("media/graphics/game/ui/slider-base.png"),barWidth:16,barHeight:147,knobImage:new ig.Image("media/graphics/game/ui/slider-knob.png"),knobWidth:26,knobHeight:33,lockToMusicRect:!1,lockToSoundRect:!1,hasTutorialButton:!1,tutorialButton:null,control:null,pointer:null,init:function(b,
c,d){
this.parent(b,c,d)
},ready:function(){
this.control=ig.game.getEntitiesByType(EntityGameControl)[0];
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0];
this.control||(this.control=ig.game.getEntitiesByType(EntityHomeControl)[0]);
"function"==typeof this.control.playTutorial&&(this.hasTutorialButton=!0);
this.relStartPos.y=-ig.system.height;
this.endPos.x=ig.system.width/2;
this.endPos.y=ig.system.height/2;
this.pos.x=this.endPos.x+this.relStartPos.x;
this.pos.y=this.endPos.y+this.relStartPos.y;

this.bgImageOffset.x=-this.bgImage.width/2+10;
this.bgImageOffset.y=-this.bgImage.height/2;
var b=this.buttonImage.width,c=this.buttonImage.height,d=new ig.Button(this);
d.setPos({
x:13,y:72
});
d.posRelativeTo=this;
d.setRect({
x:-b/2,y:-c/2,w:b,h:c
});
d.setFont(20,"NinjutsuBB-Bold, Impact, Charcoal, sans-serif");
var f=_STRINGS.UI.BACK,f=f.split("").join(String.fromCharCode(8202));
d.setText(f);
d.textOffset.x=2;
d.textColor={
r:0,g:0,b:0
};
d.clickedFunction=this.backButtonPressed.bind(this);
d.downOffset={
x:0,
y:2
};
d.overScaleMultiplier=1;
d.downScaleMultiplier=1;
d.buttonType=ig.BUTTONTYPE.IMAGE;
d.setImage(this.buttonImage);
this.backButton=d;
this.hasTutorialButton?(d=new ig.Button(this),d.setPos({
x:13,y:32
}),d.posRelativeTo=this,d.setRect({
x:-b/2,y:-c/2,w:b,h:c
}),d.setFont(20,"NinjutsuBB-Bold, Impact, Charcoal, sans-serif"),f=_STRINGS.UI.TUTORIAL,f=f.split("").join(String.fromCharCode(8202)),d.setText(f),d.textOffset.x=2,d.textColor={
r:0,g:0,b:0
},d.clickedFunction=this.tutorialButtonPressed.bind(this),d.downOffset=
{
x:0,y:2
},d.overScaleMultiplier=1,d.downScaleMultiplier=1,d.buttonType=ig.BUTTONTYPE.IMAGE,d.setImage(this.buttonImage),this.tutorialButton=d):this.backButton.setPos({
x:13,y:70
})
},draw:function(){
if(!this.hidden){
var b=ig.system.context;
0<this.bgAlpha&&(b.save(),b.globalAlpha=this.bgAlpha,b.fillStyle="#000000",b.fillRect(0,0,ig.system.width,ig.system.height),b.restore());
var c=this.pos.x+this.bgImageOffset.x,d=this.pos.y+this.bgImageOffset.y;
b.save();
b.globalAlpha=this.alpha;
this.bgImage.draw(c,d);

b.restore();
this.tutorialButton&&this.tutorialButton.draw();
this.backButton.draw();
c=_STRINGS.UI.OPTIONS;
c=c.split("").join(String.fromCharCode(8202));
b.fillStyle="#ffffff";
b.font="30px NinjutsuBB-Bold, Impact, Charcoal, sans-serif";
b.textAlign="center";
b.fillText(c,this.pos.x+15,d+65);
c=this.pos.x+this.musicLabelPos.x+10;
d=this.pos.y+this.bgImageOffset.y+this.musicLabelPos.y;
this.musicImage.draw(c-this.musicImage.width/2,d-this.musicImage.height/2);
c=this.pos.x+this.soundLabelPos.x+10;
d=this.pos.y+
this.bgImageOffset.y+this.soundLabelPos.y-8;
this.soundImage.draw(c-this.soundImage.width/2,d-this.soundImage.height/2);
var b=this.soundBarRect.w,f=this.soundBarRect.h,c=this.pos.x+this.soundBarRect.x-b/2+7,d=this.pos.y+this.bgImageOffset.y+this.soundBarRect.y-f/2-8,e=ig.game.sfxVolume;
this.barImage.draw(c,d);
c=c-this.knobWidth/2+e*b;
d=d+f/2-this.knobHeight/2;
this.knobImage.draw(c,d);
b=this.musicBarRect.w;
f=this.musicBarRect.h;
c=this.pos.x+this.musicBarRect.x-b/2+7;
d=this.pos.y+this.bgImageOffset.y+
this.musicBarRect.y-f/2;
e=ig.game.musicVolume;
this.barImage.draw(c,d);
c=c-this.knobWidth/2+e*b;
d=d+f/2-this.knobHeight/2;
this.knobImage.draw(c,d)
}
},update:function(){
if(!this.hidden){
if(this.transitionIn){
var b=ig.system.clock.delta()-this.transitionTime,b=b/this.transitionDuration;
1<b&&(b=1);
this.alpha=b;
this.bgAlpha=0.75*b;
if(0.8>b){
var c=b/0.8;
this.offset.x=(1-c)*this.relStartPos.x;
this.offset.y=(1-c)*this.relStartPos.y
}else 1>b?(c=(b-0.8)/0.2*Math.PI,this.offset.x=-0.05*this.relStartPos.x*Math.sin(c),
this.offset.y=-0.05*this.relStartPos.y*Math.sin(c)):(this.offset.x=0,this.offset.y=0);
1<=b&&(this.transitionIn=!1,this.showDone());
this.pos.x=this.endPos.x+this.offset.x;
this.pos.y=this.endPos.y+this.offset.y
}else this.transitionOut&&(b=ig.system.clock.delta()-this.transitionTime,b/=this.transitionDuration,1<b&&(b=1),this.alpha=1-b,this.bgAlpha=0.75*(1-b),1>b?(this.offset.x=b*this.relStartPos.x,this.offset.y=b*this.relStartPos.y):(this.offset.x=this.relStartPos.x,this.offset.y=this.relStartPos.y),
1<=b&&(this.transitionOut=!1,this.hideDone()),this.pos.x=this.endPos.x+this.offset.x,this.pos.y=this.endPos.y+this.offset.y);
this.tutorialButton&&this.tutorialButton.update();
this.backButton.update();
this.checkClicks()
}
},show:function(){
this.hidden&&!this.transitionIn&&(this.transitionIn=!0,this.transitionTime=ig.system.clock.delta(),this.hidden=!1)
},showDone:function(){

},hide:function(){
this.transitionOut||(this.transitionOut=!0,this.transitionTime=ig.system.clock.delta())
},hideDone:function(){
this.hidden=
!0
},checkClicks:function(){
var b=this.pos.x,c=this.pos.y+this.bgImageOffset.y;
if(!this.lockToSoundRect&&!this.lockToMusicRect&&this.pointer.firstClick&&!this.pointer.isReleased){
this.pointer.refreshPos();
var d={

};
d.x=this.pointer.pos.x;
d.y=this.pointer.pos.y;
d.w=this.pointer.size.x;
d.h=this.pointer.size.y;
var f={

};
f.x=b+this.soundBarRect.x-this.soundBarRect.w/2;
f.y=c+this.soundBarRect.y;
f.w=this.soundBarRect.w;
f.h=this.soundBarRect.h;
var e={

};
e.x=b+this.musicBarRect.x-this.musicBarRect.w/2;
e.y=c+
this.musicBarRect.y;
e.w=this.musicBarRect.w;
e.h=this.musicBarRect.h;
this.aabbCheck(d,f)?this.lockToSoundRect=!0:this.aabbCheck(d,e)&&(this.lockToMusicRect=!0)
}else this.pointer.isReleased&&(this.lockToMusicRect=this.lockToSoundRect=!1,this.pointer.refreshPos(),d={

},d.x=this.pointer.pos.x,d.y=this.pointer.pos.y,d.w=this.pointer.size.x,d.h=this.pointer.size.y,f={

},f.x=b+this.soundBarRect.x-this.soundBarRect.w/2,f.y=c+this.soundBarRect.y,f.w=this.soundBarRect.w,f.h=this.soundBarRect.h,e={

},e.x=b+this.musicBarRect.x-
this.musicBarRect.w/2,e.y=c+this.musicBarRect.y,e.w=this.musicBarRect.w,e.h=this.musicBarRect.h,this.aabbCheck(d,f)?ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button):this.aabbCheck(d,e)&&ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button));
this.lockToSoundRect?(b=this.pointer.pos.x+this.pointer.size.x/2-(b+this.soundBarRect.x-this.soundBarRect.w/2),0>b&&(b=0),b>this.soundBarRect.w&&(b=this.soundBarRect.w),b/=this.soundBarRect.w,ig.soundHandler.setSfxVolume(b),ig.game.sfxVolume=b,ig.game.savePlayerStats()):
this.lockToMusicRect&&(b=this.pointer.pos.x+this.pointer.size.x/2-(b+this.musicBarRect.x-this.musicBarRect.w/2),0>b&&(b=0),b>this.musicBarRect.w&&(b=this.musicBarRect.w),b/=this.musicBarRect.w,ig.soundHandler.bgmPlaying||ig.soundHandler.playBackgroundMusic(),ig.soundHandler.setMusicVolume(b),ig.game.musicVolume=b,ig.game.savePlayerStats())
},muteAudio:function(){
ig.game.muted=!0;
ig.soundHandler.setMusicVolume(0);
ig.soundHandler.setSfxVolume(0);
ig.game.savePlayerStats()
},unmuteAudio:function(){
ig.game.muted=
!1;
ig.soundHandler.setMusicVolume(ig.game.musicVolume);
ig.soundHandler.setSfxVolume(ig.game.sfxVolume);
ig.game.savePlayerStats()
},aabbCheck:function(b,c){
return b.x+b.w>c.x&&b.x<c.x+c.w&&b.y+b.h>c.y&&b.y<c.y+c.h?!0:!1
},backButtonPressed:function(){
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button);
this.control.hideOptions()
},tutorialButtonPressed:function(){
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button);
this.control.playTutorial()
}
})
});
ig.baked=!0;

ig.module("game.entities.home-control").requires("impact.entity","game.entities.button-more-games","plugins.button","game.entities.fade-transition","game.entities.options-popout").defines(function(){
EntityHomeControl=ig.Entity.extend({
zIndex:100,isHome:!0,bgImage:new ig.Image("media/graphics/game/backgrounds/mainbg.png"),titleImage:new ig.Image("media/graphics/game/backgrounds/maintitle.png"),bgOffset:{
x:0,y:0
},bgScale:1,time:0,playButtonImage:new ig.Image("media/graphics/game/ui/play.png"),optionsButtonImage:new ig.Image("media/graphics/game/ui/options.png"),
playButton:null,optionsButton:null,pointer:null,moregames:null,fadeTransition:null,menuPaused:!1,mainMenuAlpha:1,init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||(0<ig.soundHandler.musicVolume?ig.soundHandler.bgmPlaying||(ig.soundHandler.playBackgroundMusic(),ig.soundHandler.setMusicVolume(ig.game.musicVolume),ig.soundHandler.setSfxVolume(ig.game.sfxVolume)):ig.soundHandler.stopBackgroundMusic())
},ready:function(){
if(!ig.global.wm){
(this.pointer=ig.game.getEntitiesByType(EntityPointer)[0])||
(this.pointer=ig.game.spawnEntity(EntityPointer,0,0));
0<ig.soundHandler.musicVolume?ig.soundHandler.bgmPlaying||ig.soundHandler.playBackgroundMusic():ig.soundHandler.stopBackgroundMusic();
_SETTINGS.MoreGames.Enabled&&(this.moregames=ig.game.spawnEntity(EntityButtonMoreGames,0,0),this.moregames.ready());
this.options=ig.game.spawnEntity(EntityOptionsPopout,0,0);
this.options.ready();
var b=0;
this.bgImage.width<ig.system.width?this.bgScale=ig.system.width/this.bgImage.width:this.bgImage.width>ig.system.width&&
(b=-(this.bgImage.width-ig.system.width)/2);
this.bgOffset.x=this.bitwiseRound(b);
var c=this.playButtonImage.width,d=this.playButtonImage.height,b=ig.system.width/2,f={
x:-(0.5*c),y:0.5*d-97
},e={
x:f.x,y:f.y+97
},c={
x:f.x+c,y:-(0.5*d)+97
},d={
x:c.x,y:c.y-97
},g=new ig.Button(this);
g.setPos({
x:b,y:310
});
g.posRelativeTo=this;
g.setPoints([f,e,c,d]);
g.clickedFunction=this.playButtonPressed.bind(this);
g.downOffset={
x:0,y:1
};
g.overOffset={
x:0,y:-1
};
g.overScaleMultiplier=1;
g.downScaleMultiplier=1;
g.buttonType=
ig.BUTTONTYPE.IMAGE;
g.setImage(this.playButtonImage);
this.playButton=g;
g=new ig.Button(this);
g.setPos({
x:ig.system.width/2,y:395
});
g.posRelativeTo=this;
g.setPoints([{
x:-320,y:29
},{
x:320,y:-82
},{
x:320,y:-31
},{
x:-320,y:79
}]);
g.clickedFunction=this.optionsButtonPressed.bind(this);
g.downOffset={
x:0,y:1
};
g.overOffset={
x:0,y:-1
};
g.overScaleMultiplier=1;
g.downScaleMultiplier=1;
g.buttonType=ig.BUTTONTYPE.IMAGE;
g.setImage(this.optionsButtonImage);
this.optionsButton=g;
this.fadeTransition=ig.game.spawnEntity(EntityFadeTransition,
0,0);
this.fadeTransition.startFadeinTransition()
}
},draw:function(){
this.drawMainMenu();
this.optionsButton.draw();
this.playButton.draw()
},update:function(){
this.time+=ig.system.tick;
this.menuPaused||(this.updateMainMenu(),this.optionsButton.update(),this.playButton.update())
},playGame:function(){
ig.input.clearPressed();
this.moregames&&this.moregames.hide();
ig.game.firstrun?(ig.game.doTutorialFlag=!0,ig.game.firstrun=!1,ig.game.savePlayerStats()):ig.game.doTutorialFlag=!1;
ig.game.director.jumpTo(LevelGame)
},
playTutorial:function(){
ig.input.clearPressed();
this.moregames&&this.moregames.hide();
ig.game.doTutorialFlag=!0;
ig.game.firstrun=!1;
ig.game.savePlayerStats();
ig.game.director.jumpTo(LevelGame)
},playButtonPressed:function(){
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button);
this.playGame()
},optionsButtonPressed:function(){
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button);
this.showOptions()
},showOptions:function(){
this.moregames&&this.moregames.hide();
this.playButton.disable();
this.optionsButton.disable();

this.options.show()
},hideOptions:function(){
this.moregames&&this.moregames.show();
this.playButton.enable();
this.optionsButton.enable();
this.options.hide()
},pause:function(){
this.menuPaused=!0;
this.moregames&&this.moregames.hide()
},unpause:function(){
this.menuPaused=!1;
this.moregames&&this.moregames.show()
},drawMainMenu:function(){
var b=ig.system.context;
b.save();
1!=this.bgScale&&b.scale(this.bgScale,1);
this.bgImage.draw(this.bgOffset.x,this.bgOffset.y);
b.restore();
0!=this.mainMenuAlpha&&(b.globalAlpha=
this.mainMenuAlpha,this.titleImage.draw(0,5))
},updateMainMenu:function(){
this.fadeTransition.transitionFadein||this.fadeTransition.transitionFadeout||this.optionsPanelDrawFlag||this.pointer.refreshPos()
},bitwiseRound:function(b){
return 0.5+b<<0
}
})
});
ig.baked=!0;
ig.module("game.levels.home").requires("impact.image","game.entities.home-control","game.entities.pointer-selector").defines(function(){
LevelHome={
entities:[{
type:"EntityHomeControl",x:0,y:0
},{
type:"EntityPointerSelector",x:0,y:0
}],layer:[]
}
});

ig.baked=!0;

ig.module("game.entities.game-ui").requires("impact.entity","game.entities.fade-transition","plugins.button").defines(function(){
EntityGameUi=ig.Entity.extend({
zIndex:1E4,pauseButtonImage:new ig.Image("media/graphics/game/ui/pause.png"),pauseDownButtonImage:new ig.Image("media/graphics/game/ui/pause-tapped.png"),pausedImage:new ig.Image("media/graphics/game/ui/header-paused.png"),pausedImageOffset:{
x:0,y:0
},buttonImage:new ig.Image("media/graphics/game/ui/generic-button.png"),control:null,pointer:null,
fadeTransition:null,pauseButton:null,optionsButton:null,mainmenuButton:null,init:function(b,c,d){
this.parent(b,c,d)
},ready:function(){
this.control=ig.game.getEntitiesByType(EntityGameControl)[0];
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0];
this.fadeTransition=ig.game.spawnEntity(EntityFadeTransition,0,0);
this.pausedImageOffset.x=-this.pausedImage.width/2;
this.pausedImageOffset.y=-this.pausedImage.height/2;
var b=this.pauseButtonImage.width,c=this.pauseButtonImage.height,d=new ig.Button(this);

d.setPos({
x:ig.system.width-70,y:60
});
d.setRect({
x:-b/2,y:-c/2,w:b,h:c
});
d.clickedFunction=this.pauseButtonPressed.bind(this);
d.downOffset={
x:0,y:1
};
d.overOffset={
x:0,y:-1
};
d.overScaleMultiplier=1;
d.downScaleMultiplier=1;
d.buttonType=ig.BUTTONTYPE.IMAGE;
d.setUpImage(this.pauseButtonImage);
d.setOverImage(this.pauseDownButtonImage);
d.setDownImage(this.pauseDownButtonImage);
this.pauseButton=d;
b=this.buttonImage.width;
c=this.buttonImage.height;
d=new ig.Button(this);
d.setPos({
x:ig.system.width/2,y:260
});

d.setRect({
x:-b/2,y:-c/2,w:b,h:c
});
d.setFont(20,"NinjutsuBB-Bold, Impact, Charcoal, sans-serif");
b=_STRINGS.UI.OPTIONS;
b=b.split("").join(String.fromCharCode(8202));
d.setText(b);
d.textOffset.x=2;
d.textColor={
r:0,g:0,b:0
};
d.clickedFunction=this.optionsButtonPressed.bind(this);
d.downOffset={
x:0,y:2
};
d.overScaleMultiplier=1;
d.downScaleMultiplier=1;
d.buttonType=ig.BUTTONTYPE.IMAGE;
d.setImage(this.buttonImage);
this.optionsButton=d;
b=this.buttonImage.width;
c=this.buttonImage.height;
d=new ig.Button(this);

d.setPos({
x:ig.system.width/2,y:320
});
d.setRect({
x:-b/2,y:-c/2,w:b,h:c
});
d.setFont(20,"NinjutsuBB-Bold, Impact, Charcoal, sans-serif");
b=_STRINGS.UI["MAIN MENU"];
b=b.split("").join(String.fromCharCode(8202));
d.setText(b);
d.textOffset.x=2;
d.textColor={
r:0,g:0,b:0
};
d.clickedFunction=this.mainmenuButtonPressed.bind(this);
d.downOffset={
x:0,y:2
};
d.overScaleMultiplier=1;
d.downScaleMultiplier=1;
d.buttonType=ig.BUTTONTYPE.IMAGE;
d.setImage(this.buttonImage);
this.mainmenuButton=d
},draw:function(){
var b=ig.system.context;

this.drawWhiteout();
this.drawScore();
this.drawBestScore();
this.control.tutorialMode||this.drawTimeLimit();
b=ig.system.context;
this.control.gamePaused&&(b.globalAlpha=0.7,b.fillStyle="#000000",b.fillRect(0,0,ig.system.width,ig.system.height),b.globalAlpha=1,this.pausedImage.draw(ig.system.width/2+this.pausedImageOffset.x,180+this.pausedImageOffset.y),this.optionsButton.draw(),this.mainmenuButton.draw());
this.pauseButton.draw()
},update:function(){
this.pauseButton.update();
this.control.gamePaused&&(this.optionsButton.update(),
this.mainmenuButton.update())
},drawFPS:function(){
ig.system.context.fillStyle="#ffffff";
ig.system.context.font="20px NinjutsuBB-Bold, Impact, Charcoal, sans-serif";
ig.system.context.textAlign="center";
ig.system.context.fillText(ig.game.fps,15,15)
},drawWhiteout:function(){
this.control.whiteoutFlag&&(ig.system.context.globalAlpha=this.control.whiteoutAlpha,ig.system.context.fillStyle="#ffffff",ig.system.context.fillRect(0,0,ig.system.width,ig.system.height),ig.system.context.globalAlpha=1)
},drawScore:function(){
var b=
80,c=80;
this.control.screenshakeFlag&&(b+=this.control.screenshakeOffset.x,c+=this.control.screenshakeOffset.y);
ig.system.context.fillStyle="#ffffff";
ig.system.context.font="72px NinjutsuBB-Bold, Impact, Charcoal, sans-serif";
ig.system.context.textAlign="center";
ig.system.context.fillText(this.control.displayScore,b,c)
},drawBestScore:function(){
if(!this.control.tutorialMode&&0!=this.control.bestScore){
var b=80,c=120,d=_STRINGS.UI.BEST,d=d.split("").join(String.fromCharCode(8202));
this.control.screenshakeFlag&&
(b+=this.control.screenshakeOffset.x,c+=this.control.screenshakeOffset.y);
ig.system.context.fillStyle="#ffffff";
ig.system.context.font="28px NinjutsuBB-Bold, Impact, Charcoal, sans-serif";
ig.system.context.textAlign="center";
ig.system.context.fillText(d+" "+this.control.bestScore,b,c)
}
},drawTimeLimit:function(){
var b=ig.system.width/2,c=80;
this.control.screenshakeFlag&&(b+=this.control.screenshakeOffset.x,c+=this.control.screenshakeOffset.y);
var d=Math.round(this.control.gameTimeLimit),f=Math.floor(d/
60),d=d%60;
0==d?d="00":10>d&&(d="0"+d);
ig.system.context.fillStyle="#ffffff";
ig.system.context.font="60px NinjutsuBB-Bold, Impact, Charcoal, sans-serif";
ig.system.context.textAlign="center";
ig.system.context.fillText(f+":"+d,b,c)
},pauseButtonPressed:function(){
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button);
this.control.togglePause()
},optionsButtonPressed:function(){
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button);
this.control.showOptions()
},mainmenuButtonPressed:function(){
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button);

this.control.returnToMainMenu()
}
})
});
ig.baked=!0;

ig.module("game.entities.results-popout").requires("impact.entity","plugins.button").defines(function(){
EntityResultsPopout=ig.Entity.extend({
zIndex:11E3,bgAlpha:0,alpha:1,transitionDuration:0.2,transitionTime:0,transitionIn:!1,transitionOut:!1,hidden:!0,offset:{
x:0,y:0
},relStartPos:{
x:0,y:0
},endPos:{
x:0,y:0
},bgImage:new ig.Image("media/graphics/game/backgrounds/popup-base.png"),bgImageOffset:{
x:0,y:0
},buttonImage:new ig.Image("media/graphics/game/ui/generic-button.png"),backButton:null,replayButton:null,
control:null,pointer:null,init:function(b,c,d){
this.parent(b,c,d)
},ready:function(){
this.control=ig.game.getEntitiesByType(EntityGameControl)[0];
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0];
this.relStartPos.y=-ig.system.height;
this.endPos.x=ig.system.width/2;
this.endPos.y=ig.system.height/2;
this.pos.x=this.endPos.x+this.relStartPos.x;
this.pos.y=this.endPos.y+this.relStartPos.y;
this.bgImageOffset.x=-this.bgImage.width/2+10;
this.bgImageOffset.y=-this.bgImage.height/2;
var b=this.buttonImage.width,
c=this.buttonImage.height,d=new ig.Button(this);
d.setPos({
x:13,y:72
});
d.posRelativeTo=this;
d.setRect({
x:-b/2,y:-c/2,w:b,h:c
});
d.setFont(20,"NinjutsuBB-Bold, Impact, Charcoal, sans-serif");
var f=_STRINGS.UI["MAIN MENU"],f=f.split("").join(String.fromCharCode(8202));
d.setText(f);
d.textOffset.x=2;
d.textColor={
r:0,g:0,b:0
};
d.clickedFunction=this.mainmenuButtonPressed.bind(this);
d.downOffset={
x:0,y:2
};
d.overScaleMultiplier=1;
d.downScaleMultiplier=1;
d.buttonType=ig.BUTTONTYPE.IMAGE;
d.setImage(this.buttonImage);

this.backButton=d;
d=new ig.Button(this);
d.setPos({
x:13,y:28
});
d.posRelativeTo=this;
d.setRect({
x:-b/2,y:-c/2,w:b,h:c
});
d.setFont(20,"NinjutsuBB-Bold, Impact, Charcoal, sans-serif");
f=_STRINGS.UI["PLAY AGAIN"];
f=f.split("").join(String.fromCharCode(8202));
d.setText(f);
d.textOffset.x=2;
d.textColor={
r:0,g:0,b:0
};
d.clickedFunction=this.playagainButtonPressed.bind(this);
d.downOffset={
x:0,y:2
};
d.overScaleMultiplier=1;
d.downScaleMultiplier=1;
d.buttonType=ig.BUTTONTYPE.IMAGE;
d.setImage(this.buttonImage);
this.replayButton=
d
},draw:function(){
if(!this.hidden){
var b=ig.system.context;
0<this.bgAlpha&&(b.save(),b.globalAlpha=this.bgAlpha,b.fillStyle="#000000",b.fillRect(0,0,ig.system.width,ig.system.height),b.restore());
var c=this.pos.x+this.bgImageOffset.x,d=this.pos.y+this.bgImageOffset.y;
b.save();
b.globalAlpha=this.alpha;
this.bgImage.draw(c,d);
b.restore();
this.backButton.draw();
this.replayButton.draw();
c=_STRINGS.UI["GAME OVER"];
c=c.split("").join(String.fromCharCode(8202));
b.fillStyle="#ffffff";
b.font="30px NinjutsuBB-Bold, Impact, Charcoal, sans-serif";

b.textAlign="center";
b.fillText(c,this.pos.x+13,d+65);
c=_STRINGS.UI["FINAL SCORE"];
c+=" "+this.control.gameScore;
b.fillStyle="#ffffff";
b.font="20px NinjutsuBB-Bold, Impact, Charcoal, sans-serif";
b.textAlign="center";
b.fillText(c,this.pos.x+13,d+95);
this.control.gameScore>this.control.bestScore?(c=_STRINGS.UI["NEW BEST"],b.fillStyle="#ffffff",b.font="20px NinjutsuBB-Bold, Impact, Charcoal, sans-serif",b.textAlign="center",b.fillText(c,this.pos.x+13,d+120)):0<this.control.bestScore&&(c=_STRINGS.UI.BEST,
c+=" "+this.control.bestScore,b.fillStyle="#ffffff",b.font="20px NinjutsuBB-Bold, Impact, Charcoal, sans-serif",b.textAlign="center",b.fillText(c,this.pos.x+13,d+120))
}
},update:function(){
if(!this.hidden){
if(this.transitionIn){
var b=ig.system.clock.delta()-this.transitionTime,b=b/this.transitionDuration;
1<b&&(b=1);
this.alpha=b;
this.bgAlpha=0.75*b;
if(0.8>b){
var c=b/0.8;
this.offset.x=(1-c)*this.relStartPos.x;
this.offset.y=(1-c)*this.relStartPos.y
}else 1>b?(c=(b-0.8)/0.2*Math.PI,this.offset.x=-0.05*
this.relStartPos.x*Math.sin(c),this.offset.y=-0.05*this.relStartPos.y*Math.sin(c)):(this.offset.x=0,this.offset.y=0);
1<=b&&(this.transitionIn=!1,this.showDone());
this.pos.x=this.endPos.x+this.offset.x;
this.pos.y=this.endPos.y+this.offset.y
}else this.transitionOut&&(b=ig.system.clock.delta()-this.transitionTime,b/=this.transitionDuration,1<b&&(b=1),this.alpha=1-b,this.bgAlpha=0.75*(1-b),1>b?(this.offset.x=b*this.relStartPos.x,this.offset.y=b*this.relStartPos.y):(this.offset.x=this.relStartPos.x,this.offset.y=
this.relStartPos.y),1<=b&&(this.transitionOut=!1,this.hideDone()),this.pos.x=this.endPos.x+this.offset.x,this.pos.y=this.endPos.y+this.offset.y);
this.backButton.update();
this.replayButton.update()
}
},show:function(){
this.hidden&&!this.transitionIn&&(this.transitionIn=!0,this.transitionTime=ig.system.clock.delta(),this.hidden=!1)
},showDone:function(){

},hide:function(){
this.transitionOut||(this.transitionOut=!0,this.transitionTime=ig.system.clock.delta())
},hideDone:function(){
this.hidden=!0
},wrapText:function(b,
c){
var d=ig.system.context;
d.font="24px GreatLakesNF, Helvetica, Verdana";
for(var f=b.split(" "),e="",g=[],m=0;
m<f.length;
m++){
var n=e+f[m]+" ";
d.measureText(n).width>c&&0<m?(g.push(e),e=f[m]+" "):e=n
}g.push(e);
return g
},playagainButtonPressed:function(){
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button);
this.control.restartGame()
},mainmenuButtonPressed:function(){
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button);
this.control.returnToMainMenu()
}
})
});
ig.baked=!0;

ig.module("game.entities.game-trail").requires("impact.entity").defines(function(){
GameTrailNode=ig.Class.extend({
x:0,y:0,time:0,remainder:0,prev:null,next:null,l:0,w:1,dx:0,dy:0,adx:0,ady:0,ndx:0,ndy:0,init:function(b,c,d,f){
this.x=b;
this.y=c;
this.time=d;
this.remainder=f
},setNext:function(b){
this.next=b;
b=this.next.x-this.x;
var c=this.next.y-this.y,d=Math.sqrt(b*b+c*c);
this.l=d;
this.next.l=d;
this.next.dx=b/d;
this.next.dy=c/d;
this.next.ndx=-this.next.dy;
this.next.ndy=this.next.dx;
this.prev?(this.adx=
(this.dx+this.next.dx)/2,this.ady=(this.dy+this.next.dy)/2,this.ndx=-this.ady,this.ndy=this.adx):(this.adx=this.next.dx,this.ady=this.next.dy,this.ndx=-this.ady,this.ndy=this.adx,this.dx=this.next.dx,this.dy=this.next.dy)
},setPrev:function(b){
this.prev=b
}
});
EntityGameTrail=ig.Entity.extend({
zIndex:2E4,nodeList:[],lineList:[],pollInterval:0.01,pollMaxDuration:0.15,maxPollInterval:0.1,nodeMinDistance:16,pollFlag:!1,hidden:!1,preventSlashes:!1,control:null,pointer:null,init:function(b,c,d){
this.parent(b,
c,d)
},ready:function(){
(this.control=ig.game.getEntitiesByType(EntityGameControl)[0])||(this.control=ig.game.getEntitiesByType(EntityHomeControl)[0]);
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0]
},draw:function(){
if(!this.hidden){
for(var b=0;
b<this.lineList.length;
b++)this.drawLineFromNodeList(this.lineList[b]);
this.drawLineFromNodeList(this.nodeList)
}
},update:function(){
if(!this.control.gamePaused){
this.detectActivation();
for(var b=ig.system.clock.delta(),c=b%this.pollInterval;
0<this.nodeList.length;
){
var d=
this.nodeList[0];
if(b-c-(d.time-d.remainder)>=this.pollMaxDuration)this.nodeList.splice(0,1),0<this.nodeList.length&&this.nodeList[0].setPrev(null);
else break
}for(var f=0;
f<this.lineList.length;
){
for(var e=this.lineList[f];
0<e.length;
)if(d=e[0],b-c-(d.time-d.remainder)>=this.pollMaxDuration)e.splice(0,1),0<e.length&&e[0].setPrev(null);
else break;
0==e.length?this.lineList.splice(0,1):f++
}if(this.pollFlag&&!(0<this.nodeList.length&&(d=this.nodeList[this.nodeList.length-1],b-(d.time-d.remainder)<this.pollInterval)))if(f=
ig.game.inputPos,!(0<this.nodeList.length&&(d=this.nodeList[this.nodeList.length-1],e=f.x-d.x,d=f.y-d.y,e*e+d*d<this.nodeMinDistance)))b=new GameTrailNode(f.x,f.y,b,c),0<this.nodeList.length&&(d=this.nodeList[this.nodeList.length-1],d.setNext(b),b.setPrev(d)),this.nodeList.push(b),this.preventSlashes||this.detectSlashes()
}
},detectActivation:function(){
if(this.pollFlag)ig.input.released("click")&&(this.pollFlag=!1);
else if(ig.input.state("click"))return this.pollFlag=!0,0<this.nodeList.length&&this.lineList.push(this.nodeList),
this.nodeList=[],!0;
return!1
},deactivate:function(){
this.pollFlag=!1
},drawLineFromNodeList:function(b){
if(b&&!(1>=b.length)){
var c=ig.system.context;
c.lineWidth=2;
c.strokeStyle="rgba(255,255,255,0.5)";
for(var d=12,f=0;
f<b.length;
f++){
var e=b[f],g=ig.system.clock.delta()-e.time,g=g/this.pollMaxDuration;
1<g&&(g=1);
g=1-g;
e.t=g;
e.w=d*g
}c.beginPath();
e=b[0];
g=e.x-e.dx*e.w;
e=e.y-e.dy*e.w;
c.moveTo(g,e);
for(f=0;
f<b.length-1;
f++)e=b[f],g=e.x+e.ndx*e.w,e=e.y+e.ndy*e.w,c.lineTo(g,e);
e=b[b.length-1];
d>e.l&&(d=
e.l);
g=e.x+e.ndx*e.w-e.dx*d;
e=e.y+e.ndy*e.w-e.dy*d;
c.lineTo(g,e);
e=b[b.length-1];
g=e.x+e.dx*e.w;
e=e.y+e.dy*e.w;
c.lineTo(g,e);
e=b[b.length-1];
g=e.x-e.ndx*e.w-e.dx*d;
e=e.y-e.ndy*e.w-e.dy*d;
c.lineTo(g,e);
for(f=b.length-2;
0<=f;
f--)e=b[f],g=e.x-e.ndx*e.w,e=e.y-e.ndy*e.w,c.lineTo(g,e);
c.closePath();
c.fillStyle="rgba(127,127,127,0.75)";
c.fill();
d=8;
for(f=0;
f<b.length;
f++)e=b[f],g=ig.system.clock.delta()-e.time,g/=this.pollMaxDuration,1<g&&(g=1),g-=1,e.t=g,e.w=d*g*g;
c.beginPath();
e=b[0];
g=e.x-e.dx*e.w;
e=
e.y-e.dy*e.w;
c.moveTo(g,e);
for(f=0;
f<b.length-1;
f++)e=b[f],g=e.x+e.ndx*e.w,e=e.y+e.ndy*e.w,c.lineTo(g,e);
e=b[b.length-1];
d>e.l&&(d=e.l);
g=e.x+e.ndx*e.w-e.dx*d;
e=e.y+e.ndy*e.w-e.dy*d;
c.lineTo(g,e);
e=b[b.length-1];
g=e.x+e.dx*e.w;
e=e.y+e.dy*e.w;
c.lineTo(g,e);
e=b[b.length-1];
g=e.x-e.ndx*e.w-e.dx*d;
e=e.y-e.ndy*e.w-e.dy*d;
c.lineTo(g,e);
for(f=b.length-2;
0<=f;
f--)e=b[f],g=e.x-e.ndx*e.w,e=e.y-e.ndy*e.w,c.lineTo(g,e);
c.closePath();
c.fillStyle="rgb(255,255,255)";
c.fill()
}
},drawSmoothedLine:function(b){
if(b&&
!(2>=b.length)){
for(var c=ig.system.context,d=12,f=0;
f<b.length;
f++){
var e=b[f],g=ig.system.clock.delta()-e.time,g=g/this.pollMaxDuration;
1<g&&(g=1);
g=1-g;
e.t=g;
e.w=d*g
}c.beginPath();
var e=b[0],g=e.x-e.dx*e.w,m=e.y-e.dy*e.w;
c.moveTo(g,m);
var e=b[1],g=e.x+e.ndx*e.w,m=e.y+e.ndy*e.w,n=b[2],l=e.w,l=n.l/2;
l>n.l/2&&(l=n.l/2);
1>l?c.lineTo(g,m):c.quadraticCurveTo(g,m,g+n.dx*l,m+n.dy*l);
for(f=2;
f<b.length-1;
f++)e=b[f],l=e.l/2,l>e.l/2&&(l=e.l/2),1>l&&(l=0),g=e.x+e.ndx*e.w-e.dx*l,m=e.y+e.ndy*e.w-e.dy*l,c.lineTo(g,
m),g=e.x+e.ndx*e.w,m=e.y+e.ndy*e.w,n=b[f+1],l=n.l/2,l>n.l/2&&(l=n.l/2),1>l?c.lineTo(g,m):c.quadraticCurveTo(g,m,g+n.dx*l,m+n.dy*l);
e=b[b.length-1];
l=d;
l>e.l/2&&(l=e.l/2);
1>l&&(l=0);
g=e.x+e.ndx*e.w-e.dx*l;
m=e.y+e.ndy*e.w-e.dy*l;
c.lineTo(g,m);
e=b[b.length-1];
g=e.x+e.dx*e.w;
m=e.y+e.dy*e.w;
c.lineTo(g,m);
e=b[b.length-1];
g=e.x-e.ndx*e.w-e.dx*l;
m=e.y-e.ndy*e.w-e.dy*l;
c.lineTo(g,m);
for(f=b.length-2;
2<=f;
f--)e=b[f],m=b[f+1],l=m.l/2,l>m.l/2&&(l=m.l/2),1>l&&(l=0),g=e.x-e.ndx*e.w+m.dx*l,m=e.y-e.ndy*e.w+m.dy*
l,c.lineTo(g,m),g=e.x-e.ndx*e.w,m=e.y-e.ndy*e.w,l=e.l/2,l>e.l/2&&(l=e.l/2),1>l?c.lineTo(g,m):c.quadraticCurveTo(g,m,g-e.dx*l,m-e.dy*l);
e=b[1];
m=b[2];
l=m.l/2;
l>m.l/2&&(l=m.l/2);
1>l&&(l=0);
g=e.x-e.ndx*e.w+m.dx*l;
m=e.y-e.ndy*e.w+m.dy*l;
c.lineTo(g,m);
g=e.x-e.ndx*e.w;
m=e.y-e.ndy*e.w;
f=b[0].x-b[0].dx*b[0].w;
e=b[0].y-b[0].dy*b[0].w;
c.quadraticCurveTo(g,m,f,e);
c.closePath();
c.fillStyle="rgba(127,127,127,0.75)";
c.fill();
d=8;
for(f=0;
f<b.length;
f++)e=b[f],g=ig.system.clock.delta()-e.time,g/=this.pollMaxDuration,
1<g&&(g=1),g=1-g,e.t=g,e.w=d*g*g;
c.beginPath();
e=b[0];
g=e.x-e.dx*e.w;
m=e.y-e.dy*e.w;
c.moveTo(g,m);
e=b[1];
g=e.x+e.ndx*e.w;
m=e.y+e.ndy*e.w;
n=b[2];
l=n.l/2;
l>n.l/2&&(l=n.l/2);
1>l?c.lineTo(g,m):c.quadraticCurveTo(g,m,g+n.dx*l,m+n.dy*l);
for(f=2;
f<b.length-1;
f++)e=b[f],l=e.l/2,l>e.l/2&&(l=e.l/2),1>l&&(l=0),g=e.x+e.ndx*e.w-e.dx*l,m=e.y+e.ndy*e.w-e.dy*l,c.lineTo(g,m),g=e.x+e.ndx*e.w,m=e.y+e.ndy*e.w,n=b[f+1],l=n.l/2,l>n.l/2&&(l=n.l/2),1>l?c.lineTo(g,m):c.quadraticCurveTo(g,m,g+n.dx*l,m+n.dy*l);
e=b[b.length-
1];
l=d;
l>e.l/2&&(l=e.l/2);
1>l&&(l=0);
g=e.x+e.ndx*e.w-e.dx*l;
m=e.y+e.ndy*e.w-e.dy*l;
c.lineTo(g,m);
e=b[b.length-1];
g=e.x+e.dx*e.w;
m=e.y+e.dy*e.w;
c.lineTo(g,m);
e=b[b.length-1];
g=e.x-e.ndx*e.w-e.dx*l;
m=e.y-e.ndy*e.w-e.dy*l;
c.lineTo(g,m);
for(f=b.length-2;
2<=f;
f--)e=b[f],m=b[f+1],l=m.l/2,l>m.l/2&&(l=m.l/2),1>l&&(l=0),g=e.x-e.ndx*e.w+m.dx*l,m=e.y-e.ndy*e.w+m.dy*l,c.lineTo(g,m),g=e.x-e.ndx*e.w,m=e.y-e.ndy*e.w,l=e.l/2,l>e.l/2&&(l=e.l/2),1>l?c.lineTo(g,m):c.quadraticCurveTo(g,m,g-e.dx*l,m-e.dy*l);
e=b[1];
m=
b[2];
l=m.l/2;
l>m.l/2&&(l=m.l/2);
1>l&&(l=0);
g=e.x-e.ndx*e.w+m.dx*l;
m=e.y-e.ndy*e.w+m.dy*l;
c.lineTo(g,m);
g=e.x-e.ndx*e.w;
m=e.y-e.ndy*e.w;
f=b[0].x-b[0].dx*b[0].w;
e=b[0].y-b[0].dy*b[0].w;
c.quadraticCurveTo(g,m,f,e);
c.closePath();
c.fillStyle="rgb(255,255,255)";
c.fill()
}
},detectSlashes:function(){
if(!(2>this.nodeList.length)){
for(var b=this.nodeList[this.nodeList.length-1],c=this.nodeList[this.nodeList.length-2],d=[],f=this.control.spawner.fruitList,e=0;
e<f.length;
e++){
var g=f[e];
if(!g._killed&&!g.isSlashed){
d.push(g);

var m=g.detectIntersect(c,b);
m&&(m={

},m.x=b.x-c.x,m.y=b.y-c.y,g.slash(m))
}
}d=[];
f=this.control.spawner.bombList;
for(e=0;
e<f.length;
e++)if(g=f[e],!g._killed&&!g.isSlashed&&(d.push(g),g.detectIntersect(c,b)))m={

},m.x=b.x-c.x,m.y=b.y-c.y,g.slash(m)
}
},rayCircleIntersect:function(b,c,d,f){
var e=0,g=0,e=c.x-b.x,g=c.y-b.y,m=0;
c=b.x-d.x;
m=b.y-d.y;
b=e*e+g*g;
e=2*(c*e+m*g);
g=e*e-4*b*(c*c+m*m-f*f);
return!(0>g)&&(g=Math.sqrt(g),f=(-e-g)/(2*b),e=(-e+g)/(2*b),0<=f&&1>=f||0<=e&&1>=e||0>f&&1<e)?!0:!1
},hide:function(){
this.hidden=
!0
},show:function(){
this.hidden=!1
},setupTest:function(){

}
})
});
ig.baked=!0;

ig.module("plugins.particle-gen").requires("impact.impact").defines(function(){
ParticleGenerator=ig.Class.extend({
pos:{
x:0,y:0
},offset:{
x:0,y:0
},angle:0,vector:{
x:0,y:0
},spin:0,type:0,images:[],parentEntity:null,particles:[],particlesKilled:0,emitType:0,init:function(){

},setParentEntity:function(b){
this.parentEntity=b
},setImages:function(b){
this.images=b
},emitParticle:function(b){
var c=this.pos.x,d=this.pos.y;
if(this.parentEntity)var c=this.parentEntity.pos.x,d=this.parentEntity.pos.y,f=Math.sin(this.parentEntity.angle),
e=Math.cos(this.parentEntity.angle),g=this.pos.x*f+this.pos.y*e,c=c+(this.pos.x*e-this.pos.y*f),d=d+g;
c=new ParticleGenerator.Particle(this,c,d);
b&&!isNaN(b.x)&&!isNaN(b.y)&&(c.vector.x=b.x,c.vector.y=b.y);
0<this.images.length&&(b=Math.floor(Math.random()*this.images.length),c.setImage(this.images[b]));
this.particles.push(c);
return c
},update:function(){
this.updateParticles()
},drawParticles:function(b,c){
for(var d=0;
d<this.particles.length;
d++)this.particles[d].draw(b,c)
},updateParticles:function(){
for(var b=
0;
b<this.particles.length;
b++)this.particles[b].update()
},checkParticlesKilled:function(){
return this.particles.length>this.particlesKilled?!1:!0
}
});
ParticleGenerator.Particle=ig.Class.extend({
pos:{
x:0,y:0
},angle:0,vector:{
x:0,y:0
},spin:0,alpha:1,scale:1,modScale:1,mirror:!1,g:300,time:0,duration:0.4,type:0,image:null,imageOffset:{
x:0,y:0
},red:255,green:255,blue:255,_killed:!1,init:function(b,c,d){
this.generator=b;
this.pos.x=c;
this.pos.y=d;
this.duration=0.4+0.2*Math.random()
},draw:function(b,c){
if(!this._killed){
isNaN(b)&&
(b=0);
isNaN(c)&&(c=0);
var d=ig.system.context,f=this.pos.x+b,e=this.pos.y+c,g=this.angle;
d.save();
d.translate(f,e);
d.rotate(g);
d.globalAlpha=this.alpha;
this.image?(f=1,this.mirror&&(f=-1),d.scale(this.scale*this.modScale*f,this.scale*this.modScale),this.image.draw(this.imageOffset.x,this.imageOffset.y)):(d.scale(this.scale*this.modScale,this.scale*this.modScale),d.beginPath(),d.moveTo(-10,-0),f=-0,e=-4,d.quadraticCurveTo(f-10,e,f,e),f=10,e=-0,d.quadraticCurveTo(f,e-4,f,e),f=0,e=4,d.quadraticCurveTo(f+
10,e,f,e),f=-10,e=0,d.quadraticCurveTo(f,e+4,f,e),d.closePath(),d.fillStyle="rgb("+this.red+","+this.green+","+this.blue+")",d.fill());
d.restore()
}
},update:function(){
if(!this._killed){
this.time+=ig.system.tick;
var b=this.duration;
this.time>this.duration-b&&(b=(this.time-(this.duration-b))/b,this.modScale=1-b);
b=0.2;
this.time>this.duration-b&&(b=(this.time-(this.duration-b))/b,this.alpha=1-b);
this.time>this.duration&&this.kill();
this.updatePos(ig.system.tick);
this.pos.y>ig.system.height+70&&this.kill()
}
},
updatePos:function(b){
isNaN(b)||0==b||(this.pos.x+=this.vector.x*b,this.pos.y+=this.vector.y*b,this.vector.y+=this.g*b,this.angle+=this.spin*b)
},setImage:function(b){
this.image=b;
this.imageOffset.x=-this.image.width/2;
this.imageOffset.y=-this.image.height/2
},kill:function(){
this._killed=!0;
this.generator&&(this.generator.particlesKilled+=1)
}
})
});
ig.baked=!0;

ig.module("game.entities.game-fruit").requires("impact.entity","plugins.particle-gen").defines(function(){
EntityGameFruit=ig.Entity.extend({
zIndex:2E3,frozen:!1,fruitId:0,detectionRadius:50,detectionShape:[],detectionShapePointList:[],angle:0,scale:0.75,mirror:!1,vector:{
x:0,y:0
},spin:0,g:300,slashStrength:100,slashAngle:0,weightMod:1,speedMod:1,imageSet:[[new ig.Image("media/graphics/game/fruit/apple/apple.png"),new ig.Image("media/graphics/game/fruit/apple/apple-hor-slash1.png"),new ig.Image("media/graphics/game/fruit/apple/apple-hor-slash2.png"),
new ig.Image("media/graphics/game/fruit/apple/apple-vert-slash1.png"),new ig.Image("media/graphics/game/fruit/apple/apple-vert-slash2.png")],[new ig.Image("media/graphics/game/fruit/banana/banana.png"),new ig.Image("media/graphics/game/fruit/banana/banana-hor-slash1.png"),new ig.Image("media/graphics/game/fruit/banana/banana-hor-slash2.png"),new ig.Image("media/graphics/game/fruit/banana/banana-vert-slash1.png"),new ig.Image("media/graphics/game/fruit/banana/banana-vert-slash2.png")],[new ig.Image("media/graphics/game/fruit/cherry/cherry.png"),
new ig.Image("media/graphics/game/fruit/cherry/cherry-hor-slash1.png"),new ig.Image("media/graphics/game/fruit/cherry/cherry-hor-slash2.png"),new ig.Image("media/graphics/game/fruit/cherry/cherry-vert-slash1.png"),new ig.Image("media/graphics/game/fruit/cherry/cherry-vert-slash2.png")],[new ig.Image("media/graphics/game/fruit/coco/coco.png"),new ig.Image("media/graphics/game/fruit/coco/coco-hor-slash1.png"),new ig.Image("media/graphics/game/fruit/coco/coco-hor-slash2.png"),new ig.Image("media/graphics/game/fruit/coco/coco-vert-slash1.png"),
new ig.Image("media/graphics/game/fruit/coco/coco-vert-slash2.png")],[new ig.Image("media/graphics/game/fruit/kiwi/kiwi.png"),new ig.Image("media/graphics/game/fruit/kiwi/kiwi-hor-slash1.png"),new ig.Image("media/graphics/game/fruit/kiwi/kiwi-hor-slash2.png"),new ig.Image("media/graphics/game/fruit/kiwi/kiwi-vert-slash1.png"),new ig.Image("media/graphics/game/fruit/kiwi/kiwi-vert-slash2.png")],[new ig.Image("media/graphics/game/fruit/orange/orange.png"),new ig.Image("media/graphics/game/fruit/orange/orange-hor-slash1.png"),
new ig.Image("media/graphics/game/fruit/orange/orange-hor-slash2.png"),new ig.Image("media/graphics/game/fruit/orange/orange-vert-slash1.png"),new ig.Image("media/graphics/game/fruit/orange/orange-vert-slash2.png")],[new ig.Image("media/graphics/game/fruit/pear/pear.png"),new ig.Image("media/graphics/game/fruit/pear/pear-hor-slash1.png"),new ig.Image("media/graphics/game/fruit/pear/pear-hor-slash2.png"),new ig.Image("media/graphics/game/fruit/pear/pear-vert-slash1.png"),new ig.Image("media/graphics/game/fruit/pear/pear-vert-slash2.png")],
[new ig.Image("media/graphics/game/fruit/pineapple/pineapple.png"),new ig.Image("media/graphics/game/fruit/pineapple/pineapple-hor-slash1.png"),new ig.Image("media/graphics/game/fruit/pineapple/pineapple-hor-slash2.png"),new ig.Image("media/graphics/game/fruit/pineapple/pineapple-vert-slash1.png"),new ig.Image("media/graphics/game/fruit/pineapple/pineapple-vert-slash2.png")],[new ig.Image("media/graphics/game/fruit/strawberry/strawberry.png"),new ig.Image("media/graphics/game/fruit/strawberry/strawberry-hor-slash1.png"),
new ig.Image("media/graphics/game/fruit/strawberry/strawberry-hor-slash2.png"),new ig.Image("media/graphics/game/fruit/strawberry/strawberry-vert-slash1.png"),new ig.Image("media/graphics/game/fruit/strawberry/strawberry-vert-slash2.png")]],wholeImage:null,horSlash1Image:null,horSlash2Image:null,vertSlash1Image:null,vertSlash2Image:null,wholeImageOffset:{
x:0,y:0
},horSlash1ImageOffset:{
x:0,y:0
},horSlash2ImageOffset:{
x:0,y:0
},vertSlash1ImageOffset:{
x:0,y:0
},vertSlash2ImageOffset:{
x:0,y:0
},isSlashed:!1,
slashLength:150,slashWidth:8,slashVector:{
x:0,y:0
},slashNormal:{
x:0,y:0
},slashTime:0,slashType:0,slashDir:0,slashParts:[],relAngle:0,particleImages:[new ig.Image("media/graphics/game/fx/particles/particle-apple.png"),new ig.Image("media/graphics/game/fx/particles/particle-banana.png"),new ig.Image("media/graphics/game/fx/particles/particle-cherry.png"),new ig.Image("media/graphics/game/fx/particles/particle-coco.png"),new ig.Image("media/graphics/game/fx/particles/particle-kiwi.png"),new ig.Image("media/graphics/game/fx/particles/particle-orange.png"),
new ig.Image("media/graphics/game/fx/particles/particle-pear.png"),new ig.Image("media/graphics/game/fx/particles/particle-pineapple.png"),new ig.Image("media/graphics/game/fx/particles/particle-strawberry.png")],particleImage:null,particleGen:null,spawner:null,control:null,pointer:null,init:function(b,c,d){
this.parent(b,c,d)
},ready:function(){
this.control=ig.game.getEntitiesByType(EntityGameControl)[0];
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0];
this.particleGen=new ParticleGenerator;

this.particleGen.setParentEntity(this);
this.setFruitId(0)
},draw:function(){
this.isSlashed?(this.drawSlashParts(),this.slashFlash&&this.drawSlash()):this.drawWhole();
this.particleGen.drawParticles()
},update:function(){
if(!this.frozen&&!this.control.gamePaused){
if(this.isSlashed)this.updateSlash();
else if(this.pos.x+=this.vector.x*ig.system.tick*this.speedMod,this.pos.y+=this.vector.y*ig.system.tick*this.speedMod,this.vector.y+=this.g*ig.system.tick*this.weightMod*this.speedMod,this.angle+=this.spin*
ig.system.tick*this.weightMod*this.speedMod,-100>this.pos.x||this.pos.x>ig.system.width+100||this.pos.y>ig.system.height+100){
this.kill();
this.control.fruitMissed();
return
}this.particleGen.updateParticles()
}
},setFruitId:function(b){
-1==b&&(b=Math.floor(Math.random()*this.imageSet.length));
if(0>b||b>=this.imageSet.length)return!1;
this.mirror=!1;
0.5>Math.random()&&(this.mirror=!0);
this.fruitId=b;
this.wholeImage=this.imageSet[b][0];
this.horSlash1Image=this.imageSet[b][1];
this.horSlash2Image=this.imageSet[b][2];

this.vertSlash1Image=this.imageSet[b][3];
this.vertSlash2Image=this.imageSet[b][4];
this.wholeImageOffset.x=-this.wholeImage.width/2;
this.wholeImageOffset.y=-this.wholeImage.height/2;
this.horSlash1ImageOffset.x=-this.horSlash1Image.width/2;
this.horSlash1ImageOffset.y=-this.horSlash1Image.height/2;
this.horSlash2ImageOffset.x=-this.horSlash2Image.width/2;
this.horSlash2ImageOffset.y=-this.horSlash2Image.height/2;
this.vertSlash1ImageOffset.x=-this.vertSlash1Image.width/2;
this.vertSlash1ImageOffset.y=-this.vertSlash1Image.height/
2;
this.vertSlash2ImageOffset.x=-this.vertSlash2Image.width/2;
this.vertSlash2ImageOffset.y=-this.vertSlash2Image.height/2;
switch(b){
case 0:this.detectionRadius=50;
break;
case 1:this.detectionShape=[];
this.detectionShape.push({
x:0,y:24
});
this.detectionShape.push({
x:35,y:0
});
this.detectionShape.push({
x:63,y:0
});
this.detectionShape.push({
x:102,y:16
});
this.detectionShape.push({
x:180,y:59
});
this.detectionShape.push({
x:180,y:88
});
this.detectionShape.push({
x:80,y:87
});
this.detectionShape.push({
x:50,y:80
});

this.detectionShape.push({
x:20,y:67
});
for(b=0;
b<this.detectionShape.length;
b++){
var c=this.detectionShape[b];
c.x-=this.wholeImage.width/2;
c.y-=this.wholeImage.height/2
}this.detectionRadius=75;
break;
case 2:this.detectionRadius=52;
this.wholeImageOffset.x=-this.wholeImage.width/3;
this.wholeImageOffset.y=-this.wholeImage.height/3;
break;
case 3:this.detectionRadius=54;
break;
case 4:this.detectionRadius=52;
break;
case 5:this.detectionRadius=57;
break;
case 6:this.detectionShape=[];
this.detectionShape.push({
x:8,
y:0
});
this.detectionShape.push({
x:60,y:0
});
this.detectionShape.push({
x:80,y:123
});
this.detectionShape.push({
x:10,y:135
});
for(b=0;
b<this.detectionShape.length;
b++)c=this.detectionShape[b],c.x-=this.wholeImage.width/2,c.y-=this.wholeImage.height/2;
this.detectionRadius=41;
break;
case 7:this.detectionShape=[];
this.detectionShape.push({
x:10,y:0
});
this.detectionShape.push({
x:98,y:30
});
this.detectionShape.push({
x:106,y:72
});
this.detectionShape.push({
x:93,y:194
});
this.detectionShape.push({
x:34,y:195
});
this.detectionShape.push({
x:11,
y:110
});
for(b=0;
b<this.detectionShape.length;
b++)c=this.detectionShape[b],c.x-=this.wholeImage.width/2,c.y-=this.wholeImage.height/3;
this.wholeImageOffset.x=-this.wholeImage.width/2;
this.wholeImageOffset.y=-this.wholeImage.height/3;
this.detectionRadius=88;
break;
case 8:this.detectionRadius=52
}this.particleImage=this.particleImages[this.fruitId];
this.particleGen.setImages([this.particleImage])
},drawWhole:function(){
var b=ig.system.context,c=this.pos.x,d=this.pos.y,f=this.angle,e=1;
this.mirror&&(e=-1);

b.save();
b.translate(c,d);
b.rotate(f);
b.scale(this.scale*e,this.scale);
this.wholeImage.draw(this.wholeImageOffset.x,this.wholeImageOffset.y);
b.restore()
},drawSlash:function(){
if(this.isSlashed){
var b=ig.system.context;
b.save();
b.beginPath();
var c=this.pos.x-this.slashNormal.x*this.slashWidth/2*this.scale,d=this.pos.y-this.slashNormal.y*this.slashWidth/2*this.scale;
b.moveTo(c,d);
c=this.pos.x+this.slashVector.x*this.slashLength*this.scale;
d=this.pos.y+this.slashVector.y*this.slashLength*this.scale;

b.lineTo(c,d);
c=this.pos.x+this.slashNormal.x*this.slashWidth/2*this.scale;
d=this.pos.y+this.slashNormal.y*this.slashWidth/2*this.scale;
b.lineTo(c,d);
c=this.pos.x-this.slashVector.x*this.slashLength*this.scale;
d=this.pos.y-this.slashVector.y*this.slashLength*this.scale;
b.lineTo(c,d);
b.closePath();
b.fillStyle="rgb(255,255,255)";
b.fill();
b.restore();
1==this.slashType&&(b.save(),b.beginPath(),c=this.pos.x-2*(this.slashNormal.x*this.slashWidth)*this.scale,d=this.pos.y-2*(this.slashNormal.y*this.slashWidth)*
this.scale,b.moveTo(c,d),c=this.pos.x+this.slashVector.x*this.slashWidth/2*this.scale,d=this.pos.y+this.slashVector.y*this.slashWidth/2*this.scale,b.lineTo(c,d),c=this.pos.x+2*(this.slashNormal.x*this.slashWidth)*this.scale,d=this.pos.y+2*(this.slashNormal.y*this.slashWidth)*this.scale,b.lineTo(c,d),c=this.pos.x-this.slashVector.x*this.slashWidth/2*this.scale,d=this.pos.y-this.slashVector.y*this.slashWidth/2*this.scale,b.lineTo(c,d),b.closePath(),b.fillStyle="rgb(255,255,255)",b.fill(),b.restore())
}
},
updateSlash:function(){
if(this.isSlashed){
if(this.control.gameOver||this.control.tutorialMode)this.slashTime-=ig.system.tick;
0.05<this.control.time-this.slashTime&&(this.slashFlash=!1);
this.updateSlashParts()
}
},slash:function(b){
if(!this.isSlashed){
this.slashFlash=this.isSlashed=!0;
var c=Math.sqrt(b.x*b.x+b.y*b.y);
this.slashVector={
x:0,y:0
};
this.slashVector.x=b.x/c;
this.slashVector.y=b.y/c;
this.slashNormal.x=-this.slashVector.y;
this.slashNormal.y=this.slashVector.x;
this.slashTime=this.control.time;

this.slashType=0;
this.slashAngle=Math.atan2(-this.slashVector.x,-this.slashVector.y);
this.relAngle=this.angle+this.slashAngle;
this.relAngle%=2*Math.PI;
0>this.relAngle&&(this.relAngle=2*Math.PI+this.relAngle);
b=this.slashStrength;
this.slashDir=this.relAngle<0.25*Math.PI?0:this.relAngle<0.75*Math.PI?1:this.relAngle<1.25*Math.PI?2:this.relAngle<1.75*Math.PI?3:0;
c={
pos:{
x:0,y:0
},v:{
x:0,y:0
}
};
c.angle=this.angle;
0==this.slashDir||2==this.slashDir?(c.v.x=-this.slashNormal.x*b,c.v.y=-this.slashNormal.y*b,
c.spin=-0.5*Math.PI,c.img=this.vertSlash2Image,c.imgOffset=this.vertSlash2ImageOffset):(c.v.x=this.slashNormal.x*b,c.v.y=this.slashNormal.y*b,c.spin=0.5*Math.PI,c.img=this.horSlash2Image,c.imgOffset=this.horSlash2ImageOffset);
if(2==this.slashDir||1==this.slashDir)c.v.x=-c.v.x,c.v.y=-c.v.y,c.spin=-c.spin;
this.slashParts.push(c);
c={
pos:{
x:0,y:0
},v:{
x:0,y:0
}
};
c.angle=this.angle;
0==this.slashDir||2==this.slashDir?(c.v.x=this.slashNormal.x*b,c.v.y=this.slashNormal.y*b,c.img=this.vertSlash1Image,c.spin=
0.5*Math.PI,c.imgOffset=this.vertSlash1ImageOffset):(c.v.x=-this.slashNormal.x*b,c.v.y=-this.slashNormal.y*b,c.spin=-0.5*Math.PI,c.img=this.horSlash1Image,c.imgOffset=this.horSlash1ImageOffset);
if(2==this.slashDir||1==this.slashDir)c.v.x=-c.v.x,c.v.y=-c.v.y,c.spin=-c.spin;
this.slashParts.push(c);
if(this.mirror&&(0==this.slashDir||2==this.slashDir))for(b=0;
b<this.slashParts.length;
b++)c=this.slashParts[b],c.v.x=-c.v.x,c.v.y=-c.v.y,c.spin=-c.spin;
this.control.fruitSlashed(this);
for(b=0;
10>b;
b++){
c=
this.particleGen.emitParticle();
c.scale=0.5;
var d=-0.75*Math.PI+1.5*Math.random()*Math.PI,d=d+this.slashAngle,f=250+50*Math.random(),e=-Math.sin(d),d=Math.cos(d);
c.vector.x=f*e;
c.vector.y=-f*d;
c.duration=0.6+0.4*Math.random()
}for(b=0;
10>b;
b++)c=this.particleGen.emitParticle(),d=-0.5*Math.PI+Math.random()*Math.PI,d+=this.slashAngle,f=175+75*Math.random(),e=-Math.sin(d),d=Math.cos(d),c.vector.x=f*e,c.vector.y=-f*d,c.duration=0.6+0.4*Math.random()
}
},drawSlashParts:function(){
for(var b=0;
b<this.slashParts.length;
b++){
var c=
this.slashParts[b];
if(!c.culled){
var d=ig.system.context,f=this.pos.x+c.pos.x,e=this.pos.y+c.pos.y,g=c.angle,m=1;
this.mirror&&(m=-1);
d.save();
d.translate(f,e);
d.rotate(g);
d.scale(this.scale*m,this.scale);
c.img.draw(c.imgOffset.x,c.imgOffset.y);
d.restore()
}
}
},updateSlashParts:function(){
for(var b=0,c=0;
c<this.slashParts.length;
c++){
var d=this.slashParts[c];
d.culled?b+=1:(d.pos.x+=d.v.x*ig.system.tick*this.speedMod,d.pos.y+=d.v.y*ig.system.tick*this.speedMod,d.v.y+=2*this.g*ig.system.tick*this.weightMod*
this.speedMod,d.angle+=d.spin*ig.system.tick*this.weightMod*this.speedMod,this.pos.y+d.pos.y>ig.system.height+100&&(d.culled=!0,b+=1))
}b>=this.slashParts.length&&this.kill()
},detectIntersect:function(b,c){
if(this.isSlashed)return!1;
var d=!1,d=new ig.SAT.Shape([b,c]),f=this.getDetectionShape();
return ig.sat.simpleShapeIntersect(d,f)
},getDetectionShape:function(){
if(0<this.detectionShape.length){
this.detectionShapePointList=[];
for(var b=0;
b<this.detectionShape.length;
b++){
var c=this.detectionShape[b],
d=Math.sin(this.angle),f=Math.cos(this.angle),e={
x:0,y:0
};
e.x=c.x*f-c.y*d;
e.y=c.x*d+c.y*f;
c=1;
this.mirror&&(c=-1);
e.x*=this.scale*c;
e.y*=this.scale;
e.x+=this.pos.x;
e.y+=this.pos.y;
this.detectionShapePointList.push(e)
}return new ig.SAT.Shape(this.detectionShapePointList)
}return new ig.SAT.Circle(this.pos,this.detectionRadius*this.scale)
}
})
});
ig.baked=!0;

ig.module("plugins.imageblender").requires("impact.image").defines(function(){
ig.Image.inject({
onload:function(b){
this.parent(b);
var c=this.path.indexOf("#");
if(-1!==c){
this.convertToCanvas();
b=this.data.getContext("2d");
for(var d=b.getImageData(0,0,this.data.width,this.data.height),f=d.data,e=f.length,g,m,n,l,p=parseInt(this.path.substr(c+1,2),16)/255,q=parseInt(this.path.substr(c+3,2),16)/255,r=parseInt(this.path.substr(c+5,2),16)/255,s=0;
s<e;
s+=4)c=f[s+3]/255,l=c+1-1*c,g=f[s]/255*c,m=f[s+1]/255*
c,n=f[s+2]/255*c,l=255/l,f[s]=(g*p+p*(1-c))*l,f[s+1]=(m*q+q*(1-c))*l,f[s+2]=(n*r+r*(1-c))*l;
b.putImageData(d,0,0)
}
},convertToCanvas:function(){
if(!this.data.getContext){
var b=ig.$new("canvas");
b.width=this.width;
b.height=this.height;
b.getContext("2d").drawImage(this.data,0,0,this.width,this.height,0,0,this.width,this.height);
this.data=b
}
}
})
});
ig.baked=!0;

ig.module("game.entities.game-bomb").requires("impact.entity","plugins.imageblender","plugins.particle-gen").defines(function(){
EntityGameBomb=ig.Entity.extend({
zIndex:2E3,detectionRadius:35,detectionShape:[],detectionShapePointList:[],angle:0,scale:0.75,mirror:!1,vector:{
x:0,y:0
},spin:0,g:300,slashStrength:100,slashAngle:0,weightMod:1,speedMod:1,image:new ig.Image("media/graphics/game/fruit/bomb.png"),imageOffset:{
x:0,y:0
},isSlashed:!1,slashLength:150,slashWidth:8,slashVector:{
x:0,y:0
},slashNormal:{
x:0,
y:0
},slashTime:0,slashType:0,slashDir:0,relAngle:0,minReflectVelocity:50,maxReflectVelocity:200,particleEmitInterval:0.1,particleEmitTime:0,particleGen:null,spawner:null,control:null,pointer:null,init:function(b,c,d){
this.parent(b,c,d);
this.particleGen=new ParticleGenerator;
this.particleGen.setParentEntity(this);
this.particleGen.pos.x=35*this.scale;
this.particleGen.pos.y=-43*this.scale
},ready:function(){
this.control=ig.game.getEntitiesByType(EntityGameControl)[0];
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0];

this.imageOffset.x=-this.image.width/2;
this.imageOffset.y=-this.image.height/2;
this.particleEmitTime=this.control.time
},draw:function(){
this.drawWhole();
this.isSlashed&&this.drawSlash();
this.particleGen.drawParticles()
},update:function(){
if(!this.control.gamePaused){
if(this.isSlashed)this.updateSlash();
else{
this.pos.x+=this.vector.x*ig.system.tick*this.speedMod;
this.pos.y+=this.vector.y*ig.system.tick*this.speedMod;
this.vector.y+=this.g*ig.system.tick*this.weightMod*this.speedMod;
this.angle+=this.spin*
ig.system.tick*this.weightMod*this.speedMod;
if((-100>this.pos.x||this.pos.x>ig.system.width+100||this.pos.y>ig.system.height+100)&&this.particleGen.checkParticlesKilled()){
this.kill();
this.control.bombMissed();
return
}this.checkCollisions()
}if(this.control.gameOver||this.control.tutorialMode)this.particleEmitTime-=ig.system.tick;
var b=this.control.time-this.particleEmitTime;
if(b>this.particleEmitInterval){
var c=b%this.particleEmitInterval,b=Math.floor(b/this.particleEmitInterval);
this.particleEmitTime=
this.control.time-c;
for(b-=1;
0<=b;
b--){
var d=this.particleGen.emitParticle(),f=2*Math.random()*Math.PI,e=75+50*Math.random(),g=-Math.sin(this.angle+f),f=Math.cos(this.angle+f);
d.vector.x=e*g;
d.vector.y=-e*f;
d.angle=-Math.PI+2*Math.random()*Math.PI;
d.spin=2*Math.PI+2*Math.random()*Math.PI;
0.5>Math.random()&&(d.spin*=-1);
d.time=c+b*this.particleEmitInterval;
d.updatePos(d.time)
}
}this.particleGen.updateParticles();
for(b=0;
b<this.particleGen.particles.length;
b++)d=this.particleGen.particles[b],d.blue=
255-Math.floor(128*(1-d.modScale))
}
},drawWhole:function(){
var b=ig.system.context,c=this.pos.x,d=this.pos.y,f=this.angle,e=1;
this.mirror&&(e=-1);
b.save();
b.translate(c,d);
b.rotate(f);
b.scale(this.scale*e,this.scale);
this.image.draw(this.imageOffset.x,this.imageOffset.y);
this.isSlashed&&(c=this.control.time-this.slashTime,d=this.control.whiteoutDuration/4,f=1,c<d&&(f=c/d),b.fillStyle="rgba(255,255,255,"+f+")",b.beginPath(),b.arc(0,0,this.detectionRadius,0,2*Math.PI),b.closePath(),b.fill());
b.restore()
},
drawSlash:function(){
if(this.isSlashed){
var b=ig.system.context;
b.save();
b.beginPath();
var c=this.pos.x-this.slashNormal.x*this.slashWidth/2*this.scale,d=this.pos.y-this.slashNormal.y*this.slashWidth/2*this.scale;
b.moveTo(c,d);
c=this.pos.x+this.slashVector.x*this.slashLength*this.scale;
d=this.pos.y+this.slashVector.y*this.slashLength*this.scale;
b.lineTo(c,d);
c=this.pos.x+this.slashNormal.x*this.slashWidth/2*this.scale;
d=this.pos.y+this.slashNormal.y*this.slashWidth/2*this.scale;
b.lineTo(c,d);
c=this.pos.x-
this.slashVector.x*this.slashLength*this.scale;
d=this.pos.y-this.slashVector.y*this.slashLength*this.scale;
b.lineTo(c,d);
b.closePath();
b.fillStyle="rgb(255,255,255)";
b.fill();
b.restore();
1==this.slashType&&(b.save(),b.beginPath(),c=this.pos.x-2*(this.slashNormal.x*this.slashWidth)*this.scale,d=this.pos.y-2*(this.slashNormal.y*this.slashWidth)*this.scale,b.moveTo(c,d),c=this.pos.x+this.slashVector.x*this.slashWidth/2*this.scale,d=this.pos.y+this.slashVector.y*this.slashWidth/2*this.scale,b.lineTo(c,
d),c=this.pos.x+2*(this.slashNormal.x*this.slashWidth)*this.scale,d=this.pos.y+2*(this.slashNormal.y*this.slashWidth)*this.scale,b.lineTo(c,d),c=this.pos.x-this.slashVector.x*this.slashWidth/2*this.scale,d=this.pos.y-this.slashVector.y*this.slashWidth/2*this.scale,b.lineTo(c,d),b.closePath(),b.fillStyle="rgb(255,255,255)",b.fill(),b.restore())
}
},updateSlash:function(){
if(this.isSlashed){
if(this.control.gameOver||this.control.tutorialMode)this.slashTime-=ig.system.tick;
0.05<this.control.time-this.slashTime&&
(this.slashFlash=!1)
}
},slash:function(b){
if(!this.isSlashed){
this.slashFlash=this.isSlashed=!0;
var c=Math.sqrt(b.x*b.x+b.y*b.y);
this.slashVector={
x:0,y:0
};
this.slashVector.x=b.x/c;
this.slashVector.y=b.y/c;
this.slashNormal.x=-this.slashVector.y;
this.slashNormal.y=this.slashVector.x;
this.slashTime=this.control.time;
this.slashType=0;
this.slashAngle=Math.atan2(-this.slashVector.x,-this.slashVector.y);
this.relAngle=this.angle+this.slashAngle;
this.relAngle%=2*Math.PI;
0>this.relAngle&&(this.relAngle=2*Math.PI+
this.relAngle);
this.slashDir=this.relAngle<0.25*Math.PI?0:this.relAngle<0.75*Math.PI?1:this.relAngle<1.25*Math.PI?2:this.relAngle<1.75*Math.PI?3:0;
this.control.bombSlashed(this)
}
},detectIntersect:function(b,c){
if(this.isSlashed)return!1;
var d=!1;
if(0<this.detectionShape.length){
this.detectionShapePointList=[];
for(d=0;
d<this.detectionShape.length;
d++){
var f=this.detectionShape[d],e=Math.sin(this.angle),g=Math.cos(this.angle),m={
x:0,y:0
};
m.x=f.x*g-f.y*e;
m.y=f.x*e+f.y*g;
f=1;
this.mirror&&(f=-1);
m.x*=
this.scale*f;
m.y*=this.scale;
m.x+=this.pos.x;
m.y+=this.pos.y;
this.detectionShapePointList.push(m)
}d=new ig.SAT.Shape([b,c]);
m=new ig.SAT.Shape(this.detectionShapePointList);
d=this.SAT.simpleShapeIntersect(d,m)
}else d=this.rayCircleIntersect(b,c,this.pos,this.detectionRadius*this.scale);
return d
},rayCircleIntersect:function(b,c,d,f){
var e=0,g=0,e=c.x-b.x,g=c.y-b.y,m=0;
c=b.x-d.x;
m=b.y-d.y;
b=e*e+g*g;
e=2*(c*e+m*g);
g=e*e-4*b*(c*c+m*m-f*f);
return!(0>g)&&(g=Math.sqrt(g),f=(-e-g)/(2*b),e=(-e+g)/(2*b),0<=
f&&1>=f||0<=e&&1>=e||0>f&&1<e)?!0:!1
},checkCollisions:function(){
var b=!1,c=0,d=null;
Math.atan2(-this.vector.x,-this.vector.y);
for(var f=[],e=new ig.SAT.Circle(this.pos,this.detectionRadius*this.scale),g=this.control.spawner.fruitList,m=0;
m<g.length;
m++){
var n=g[m];
if(!n._killed&&!n.isSlashed&&(b=n.getDetectionShape(),b=ig.sat.mtvForShapeIntersect(e,b)))d={

},d.x=this.pos.x-n.pos.x,d.y=this.pos.y-n.pos.y,b.overlapAmount>c&&(c=b.overlapAmount),b=Math.atan2(-d.x,-d.y),0>b&&(b=2*Math.PI+b),f.push(b)
}g=
this.control.spawner.bombList;
for(m=0;
m<g.length;
m++)if(n=g[m],n!=this&&!n._killed&&!n.isSlashed&&(b=new ig.SAT.Circle(n.pos,n.detectionRadius*n.scale),b=ig.sat.mtvForShapeIntersect(e,b)))d={

},d.x=this.pos.x-n.pos.x,d.y=this.pos.y-n.pos.y,b.overlapAmount>c&&(c=b.overlapAmount),b=Math.atan2(-d.x,-d.y),0>b&&(b=2*Math.PI+b),f.push(b);
if(0<f.length){
for(m=c=0;
m<f.length;
m++)c+=f[m];
m=Math.sqrt(this.vector.x*this.vector.x+this.vector.y*this.vector.y);
m<this.minReflectVelocity&&(m=this.minReflectVelocity);

m>this.maxReflectVelocity&&(m=this.maxReflectVelocity);
f=c/f.length;
f>Math.PI&&(f-=2*Math.PI);
this.vector.x=-Math.sin(f);
this.vector.y=-Math.cos(f);
this.vector.x*=m;
this.vector.y*=m;
return!0
}return!1
}
})
});
ig.baked=!0;

ig.module("game.entities.game-fruitspawner").requires("impact.entity","game.entities.game-fruit","game.entities.game-bomb").defines(function(){
EntityGameFruitSpawner=ig.Entity.extend({
zIndex:1E3,fruitList:[],bombList:[],isSpawningWave:!1,waveStartTime:0,waveEndTime:0,waveStage:0,speedMod:1,waveDelay:2,wave:null,control:null,pointer:null,init:function(b,c,d){
this.parent(b,c,d)
},ready:function(){
this.control=ig.game.getEntitiesByType(EntityGameControl)[0];
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0]
},
draw:function(){

},update:function(){
if(!this.control.whiteoutFlag&&!this.control.gameOver&&!this.control.gamePaused&&!this.control.tutorialMode)if(this.isSpawningWave){
var b=this.control.time-this.waveStartTime;
!this.spawnWave(b)&&-1==this.waveStage&&(this.checkFruitList(),this.checkBombList(),0==this.fruitList.length+this.bombList.length&&(this.isSpawningWave=!1,this.waveEndTime=this.control.time))
}else b=this.control.time-this.waveEndTime,b>this.waveDelay&&this.nextWave()
},spawnWave:function(b){
if(!this.wave||
0>this.waveStage)return!1;
if(this.waveStage>=this.wave.stages.length)return this.waveStage=-1,!1;
this.refreshSpeedMod();
var c=this.wave.stages[this.waveStage],d=c.nextStageTime;
!isNaN(c.range)&&0<c.range&&(d=d-c.range+2*Math.random()*c.range);
d/=this.speedMod;
if(b>=d){
b=-1;
this.wave.sameFruit&&(b=this.wave.fruitId);
this.waveStage+=1;
if("fruit"==c.action){
if(isNaN(c.param))this.spawnFruit(b);
else{
c=c.param;
for(d=0;
d<c;
d++)this.spawnFruit(b)
}return!0
}if("bomb"==c.action){
if(isNaN(c.param))this.spawnBomb();

else{
c=c.param;
for(d=0;
d<c;
d++)this.spawnBomb()
}return!0
}if("random"==c.action){
if(isNaN(c.param))0.1>Math.random()?this.spawnBomb():this.spawnFruit(b);
else{
c=c.param;
for(d=0;
d<c;
d++)0.1>Math.random()?this.spawnBomb():this.spawnFruit(b)
}return!0
}
}return!1
},spawnFruit:function(b){
isNaN(b)&&(b=-1);
var c=Math.floor(2*Math.random()),d=ig.system.width-50,f=Math.random()*(d-50),d=Math.random()*(d-50-f),e=280+220*Math.random(),g={
x:50+d,y:0
},m={
x:50+d+f,y:0
};
0==c&&(g.x=50+d+f,m.x=50+d);
this.preciseSpawnFruit(b,
e,g,m,300)
},spawnBomb:function(){
var b=Math.floor(2*Math.random()),c=ig.system.width-50,d=Math.random()*(c-50),c=Math.random()*(c-50-d),f=280+220*Math.random(),e={
x:50+c,y:0
},g={
x:50+c+d,y:0
};
0==b&&(e.x=50+c+d,g.x=50+c);
this.preciseSpawnBomb(f,e,g,300)
},getTrajectory:function(b,c,d,f){
var e=d.x-c.x;
d=d.y-c.y;
c=Math.sqrt(2*f*b);
b=Math.sqrt(2*(b-d)/f)+Math.sqrt(2*b/f);
b=e/b;
e=Math.sqrt(Math.pow(c,2)+Math.pow(b,2));
c=-Math.atan2(c/e,b/e)+Math.PI;
b={

};
b.vx=-Math.cos(c)*e;
b.vy=-Math.sin(c)*e;
b.angle=c;

return b
},checkFruitList:function(){
for(var b=[],c=!0,d=0;
d<this.fruitList.length;
d++)this.fruitList[d]._killed||(c=!1,b.push(this.fruitList[d]));
this.fruitList=c?[]:b
},checkBombList:function(){
for(var b=[],c=!0,d=0;
d<this.bombList.length;
d++)this.bombList[d]._killed||(c=!1,b.push(this.bombList[d]));
this.bombList=c?[]:b
},clearSpawns:function(){
for(var b=0;
b<this.fruitList.length;
b++)this.fruitList[b]._killed||this.fruitList[b].kill();
this.fruitList=[];
for(b=0;
b<this.bombList.length;
b++)this.bombList[b]._killed||
this.bombList[b].kill();
this.bombList=[]
},nextWave:function(){
this.isSpawningWave=!0;
this.waveStartTime=this.control.time;
this.waveStage=0;
var b=_STRINGS.SpawnWaves.length,b=Math.floor(Math.random()*b);
this.wave=_STRINGS.SpawnWaves[b];
this.wave.sameFruit&&(this.wave.fruitId=Math.floor(9*Math.random()))
},refreshSpeedMod:function(){
var b=this.control.time/this.control.gameSpeedUpFactor;
this.speedMod=1<b?2:1+-b*(b-2)
},preciseSpawnFruit:function(b,c,d,f,e){
c=this.getTrajectory(c,d,f,e);
d=ig.game.spawnEntity(EntityGameFruit,
d.x,ig.system.height+60);
d.spawner=this;
d.ready();
d.vector={
x:c.vx,y:c.vy
};
d.spin=-0.75*Math.PI+1.5*Math.random()*Math.PI;
d.angle=-Math.PI+2*Math.random()*Math.PI;
d.setFruitId(b);
d.zIndex+=10*Math.random();
d.speedMod=this.speedMod;
this.fruitList.push(d);
ig.game.sortEntitiesDeferred()
},preciseSpawnBomb:function(b,c,d,f){
b=this.getTrajectory(b,c,d,f);
c=ig.game.spawnEntity(EntityGameBomb,c.x,ig.system.height+100);
c.spawner=this;
c.ready();
c.vector={
x:b.vx,y:b.vy
};
c.spin=0.5*Math.PI+Math.random()*Math.PI;

0.5>Math.random()&&(c.spin*=-1);
c.angle=-Math.PI+2*Math.random()*Math.PI;
c.zIndex+=10*Math.random();
c.speedMod=this.speedMod;
this.bombList.push(c);
ig.game.sortEntitiesDeferred()
}
})
});
ig.baked=!0;

ig.module("game.entities.game-splatter").requires("impact.entity","plugins.imageblender").defines(function(){
EntityGameSplatter=ig.Entity.extend({
zIndex:1E3,splatterId:0,alpha:1,angle:0,scale:0.75,mirror:!1,images:[[new ig.Image("media/graphics/game/fx/splashes/splash1.png#f3e3bc"),new ig.Image("media/graphics/game/fx/splashes/splash1.png#fdeda5"),new ig.Image("media/graphics/game/fx/splashes/splash1.png#f85f6c"),new ig.Image("media/graphics/game/fx/splashes/splash1.png#d4f2ee"),new ig.Image("media/graphics/game/fx/splashes/splash1.png#aef912"),
new ig.Image("media/graphics/game/fx/splashes/splash1.png#fdeda3"),new ig.Image("media/graphics/game/fx/splashes/splash1.png#e3f776"),new ig.Image("media/graphics/game/fx/splashes/splash1.png#ffffc5"),new ig.Image("media/graphics/game/fx/splashes/splash1.png#f2b49c")],[new ig.Image("media/graphics/game/fx/splashes/splash2.png#f3e3bc"),new ig.Image("media/graphics/game/fx/splashes/splash2.png#fdeda5"),new ig.Image("media/graphics/game/fx/splashes/splash2.png#f85f6c"),new ig.Image("media/graphics/game/fx/splashes/splash2.png#d4f2ee"),
new ig.Image("media/graphics/game/fx/splashes/splash2.png#aef912"),new ig.Image("media/graphics/game/fx/splashes/splash2.png#fdeda3"),new ig.Image("media/graphics/game/fx/splashes/splash2.png#e3f776"),new ig.Image("media/graphics/game/fx/splashes/splash2.png#ffffc5"),new ig.Image("media/graphics/game/fx/splashes/splash2.png#f2b49c")],[new ig.Image("media/graphics/game/fx/splashes/splash3.png#f3e3bc"),new ig.Image("media/graphics/game/fx/splashes/splash3.png#fdeda5"),new ig.Image("media/graphics/game/fx/splashes/splash3.png#f85f6c"),
new ig.Image("media/graphics/game/fx/splashes/splash3.png#d4f2ee"),new ig.Image("media/graphics/game/fx/splashes/splash3.png#aef912"),new ig.Image("media/graphics/game/fx/splashes/splash3.png#fdeda3"),new ig.Image("media/graphics/game/fx/splashes/splash3.png#e3f776"),new ig.Image("media/graphics/game/fx/splashes/splash3.png#ffffc5"),new ig.Image("media/graphics/game/fx/splashes/splash3.png#f2b49c")],[new ig.Image("media/graphics/game/fx/splashes/splash4.png#f3e3bc"),new ig.Image("media/graphics/game/fx/splashes/splash4.png#fdeda5"),
new ig.Image("media/graphics/game/fx/splashes/splash4.png#f85f6c"),new ig.Image("media/graphics/game/fx/splashes/splash4.png#d4f2ee"),new ig.Image("media/graphics/game/fx/splashes/splash4.png#aef912"),new ig.Image("media/graphics/game/fx/splashes/splash4.png#fdeda3"),new ig.Image("media/graphics/game/fx/splashes/splash4.png#e3f776"),new ig.Image("media/graphics/game/fx/splashes/splash4.png#ffffc5"),new ig.Image("media/graphics/game/fx/splashes/splash4.png#f2b49c")],[new ig.Image("media/graphics/game/fx/splashes/splash5.png#f3e3bc"),
new ig.Image("media/graphics/game/fx/splashes/splash5.png#fdeda5"),new ig.Image("media/graphics/game/fx/splashes/splash5.png#f85f6c"),new ig.Image("media/graphics/game/fx/splashes/splash5.png#d4f2ee"),new ig.Image("media/graphics/game/fx/splashes/splash5.png#aef912"),new ig.Image("media/graphics/game/fx/splashes/splash5.png#fdeda3"),new ig.Image("media/graphics/game/fx/splashes/splash5.png#e3f776"),new ig.Image("media/graphics/game/fx/splashes/splash5.png#ffffc5"),new ig.Image("media/graphics/game/fx/splashes/splash5.png#f2b49c")],
[new ig.Image("media/graphics/game/fx/splashes/splash6.png#f3e3bc"),new ig.Image("media/graphics/game/fx/splashes/splash6.png#fdeda5"),new ig.Image("media/graphics/game/fx/splashes/splash6.png#f85f6c"),new ig.Image("media/graphics/game/fx/splashes/splash6.png#d4f2ee"),new ig.Image("media/graphics/game/fx/splashes/splash6.png#aef912"),new ig.Image("media/graphics/game/fx/splashes/splash6.png#fdeda3"),new ig.Image("media/graphics/game/fx/splashes/splash6.png#e3f776"),new ig.Image("media/graphics/game/fx/splashes/splash6.png#ffffc5"),
new ig.Image("media/graphics/game/fx/splashes/splash6.png#f2b49c")]],image:null,imageOffset:{
x:0,y:0
},fruitOrigin:null,splatterTime:0,splatterDuration:3,control:null,pointer:null,init:function(b,c,d){
this.parent(b,c,d)
},ready:function(){
this.control=ig.game.getEntitiesByType(EntityGameControl)[0];
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0]
},draw:function(){
if(this.image){
var b=ig.system.context,c=this.pos.x+this.control.screenshakeOffset.x,d=this.pos.y+this.control.screenshakeOffset.y,
f=this.angle,e=1;
this.mirror&&(e=-1);
b.save();
b.translate(c,d);
b.rotate(f);
b.scale(this.scale*e,this.scale);
b.globalAlpha=this.alpha;
this.image.draw(this.imageOffset.x,this.imageOffset.y);
b.restore()
}
},update:function(){
if(!this.control.gamePaused){
if(this.control.gameOver||this.control.tutorialMode)this.splatterTime-=ig.system.tick;
var b=this.control.time-this.splatterTime;
b>this.splatterDuration?this.kill():!this.control.gameOver&&b>this.splatterDuration-1&&(this.alpha=1-(b-(this.splatterDuration-
1))/1,this.pos.y+=3*ig.system.tick)
}
},setFruit:function(b){
this.fruitOrigin=b;
this.splatterId=Math.floor(Math.random()*this.images.length);
this.image=this.images[this.splatterId][this.fruitOrigin.fruitId];
this.imageOffset.x=-this.image.width/2;
this.imageOffset.y=-this.image.height/2;
this.splatterTime=this.control.time;
this.splatterDuration=2+2*Math.random();
this.angle=2*Math.random()*Math.PI;
var c=0.75+0.25*Math.random();
this.scale=b.scale*c;
0.5<Math.random()&&(this.mirror=!0)
}
})
});
ig.baked=!0;

ig.module("game.entities.game-combo-text").requires("impact.entity").defines(function(){
EntityGameComboText=ig.Entity.extend({
zIndex:9E3,alpha:1,angle:0,scale:1,comboTime:0,comboAmount:0,displayDuration:2,control:null,pointer:null,init:function(b,c,d){
this.parent(b,c,d)
},ready:function(){
this.control=ig.game.getEntitiesByType(EntityGameControl)[0];
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0];
this.comboTime=this.control.time
},draw:function(){
var b=ig.system.context,c=this.pos.x+this.control.screenshakeOffset.x,
d=this.pos.y+this.control.screenshakeOffset.y,f=this.angle,e="COMBO +"+this.comboAmount;
b.save();
b.translate(c,d);
b.rotate(f);
b.scale(this.scale,this.scale);
b.globalAlpha=this.alpha;
b.fillStyle="#ffffff";
b.font="32px NinjutsuBB-Bold, Impact, Charcoal, sans-serif";
b.textAlign="center";
b.fillText(e,0,0);
b.restore()
},update:function(){
if(this.control.gameOver||this.control.tutorialMode)this.comboTime-=ig.system.tick;
var b=this.control.time-this.comboTime;
b>this.displayDuration?this.kill():b>this.displayDuration-
1&&(this.alpha=1-(b-(this.displayDuration-1))/1)
}
})
});
ig.baked=!0;

ig.module("game.entities.game-float-text").requires("impact.entity").defines(function(){
EntityGameFloatText=ig.Entity.extend({
zIndex:9E3,alpha:1,angle:0,scale:1,text:"",displayDuration:2,textColor:"#ffffff",control:null,pointer:null,init:function(b,c,d){
this.parent(b,c,d)
},ready:function(){
this.control=ig.game.getEntitiesByType(EntityGameControl)[0];
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0];
this.comboTime=this.control.time
},draw:function(){
var b=ig.system.context,c=this.pos.x+this.control.screenshakeOffset.x,
d=this.pos.y+this.control.screenshakeOffset.y,f=this.angle,e=this.text;
b.save();
b.translate(c,d);
b.rotate(f);
b.scale(this.scale,this.scale);
b.globalAlpha=this.alpha;
b.fillStyle=this.textColor;
b.font="32px NinjutsuBB-Bold, Impact, Charcoal, sans-serif";
b.textAlign="center";
b.fillText(e,0,0);
b.restore()
},update:function(){
if(this.control.gameOver||this.control.tutorialMode)this.comboTime-=ig.system.tick;
var b=this.control.time-this.comboTime;
b>this.displayDuration?this.kill():b>this.displayDuration-
1&&(this.alpha=1-(b-(this.displayDuration-1))/1)
}
})
});
ig.baked=!0;

ig.module("game.entities.tutorial-panel").requires("impact.entity","plugins.button").defines(function(){
EntityTutorialPanel=ig.Entity.extend({
zIndex:9500,targetBgAlpha:0,bgAlpha:0,alpha:1,transitionDuration:0.4,transitionTime:0,transitionIn:!1,transitionOut:!1,textTickTime:0,textTickFlag:!1,textTickSpeed:30,textRect:{
x:-160,y:-40,w:440,h:80
},text:"",textArr:[],textAlpha:1,textFont:"20px NinjutsuBB-Bold, Impact, Charcoal, sans-serif",textLineHeight:25,continueFlag:!1,continueBlinkTime:0,continueAlpha:1,
continueRect:{
x:210,y:20,w:70,h:25
},showContinue:!0,showEnd:!1,hidden:!0,relStartPos:{
x:0,y:0
},relEndPos:{
x:0,y:0
},shownPos:{
x:0,y:0
},offset:{
x:0,y:0
},bgImage:new ig.Image("media/graphics/game/ui/tutorial-text-base.png"),bgImageOffset:{
x:0,y:0
},senseiImage:new ig.Image("media/graphics/game/ui/sensei.png"),senseiImageOffset:{
x:0,y:0
},nextButton:null,control:null,pointer:null,tutorial:null,init:function(b,c,d){
this.parent(b,c,d)
},ready:function(){
this.control=ig.game.getEntitiesByType(EntityGameControl)[0];

this.pointer=ig.game.getEntitiesByType(EntityPointer)[0];
this.tutorial=ig.game.getEntitiesByType(EntityGameTutorial)[0];
this.relStartPos.y=ig.system.height;
this.relEndPos.y=ig.system.height;
this.bgImageOffset.x=-this.bgImage.width/2;
this.bgImageOffset.y=-this.bgImage.height/2;
this.senseiImageOffset.x=-this.senseiImage.width/2-this.bgImage.width/2+50;
this.senseiImageOffset.y=-this.senseiImage.height/2+20
},draw:function(){
if(!this.hidden){
var b=ig.system.context;
0<this.bgAlpha&&(b.save(),b.globalAlpha=
this.bgAlpha,b.fillStyle="#000000",b.fillRect(0,0,ig.system.width,ig.system.height),b.restore());
b.save();
b.globalAlpha=this.alpha;
var c=this.pos.x+this.bgImageOffset.x,d=this.pos.y+this.bgImageOffset.y;
this.bgImage.draw(c,d);
c=this.pos.x+this.senseiImageOffset.x;
d=this.pos.y+this.senseiImageOffset.y;
this.senseiImage.draw(c,d);
b.restore();
c=this.pos.x+this.textRect.x;
d=this.pos.y+this.textRect.y;
this.drawTextArr(this.textArr,c+this.textRect.w/2,d+this.textRect.h/2,this.textRect.w,this.textRect.h);

this.showEnd?this.drawEnd():this.showContinue&&this.drawContinue()
}
},update:function(){
if(!this.hidden){
if(this.transitionIn){
var b=ig.system.clock.delta()-this.transitionTime,b=b/this.transitionDuration;
1<b&&(b=1);
this.alpha=b;
this.bgAlpha=this.targetBgAlpha*b;
if(0.8>b){
var c=b/0.8;
this.offset.x=(1-c)*this.relStartPos.x;
this.offset.y=(1-c)*this.relStartPos.y
}else 1>b?(c=(b-0.8)/0.2*Math.PI,this.offset.x=-0.05*this.relStartPos.x*Math.sin(c),this.offset.y=-0.05*this.relStartPos.y*Math.sin(c)):(this.offset.x=
0,this.offset.y=0);
1<=b&&(this.transitionIn=!1,this.showDone());
this.pos.x=this.shownPos.x+this.offset.x;
this.pos.y=this.shownPos.y+this.offset.y
}else this.transitionOut&&(b=ig.system.clock.delta()-this.transitionTime,b/=this.transitionDuration,1<b&&(b=1),this.alpha=1-b,this.bgAlpha=this.targetBgAlpha*(1-b),1>b?(this.offset.x=b*this.relEndPos.x,this.offset.y=b*this.relEndPos.y):(this.offset.x=this.relEndPos.x,this.offset.y=this.relEndPos.y),1<=b&&(this.transitionOut=!1,this.hideDone()),this.pos.x=
this.shownPos.x+this.offset.x,this.pos.y=this.shownPos.y+this.offset.y);
this.updateTextTick();
this.checkClicks()
}
},show:function(){
this.hidden&&!this.transitionIn&&(this.transitionIn=!0,this.transitionTime=ig.system.clock.delta(),this.hidden=!1)
},showDone:function(){
this.startTextTick()
},hide:function(){
this.transitionOut||(this.transitionOut=!0,this.transitionTime=ig.system.clock.delta())
},hideDone:function(){
this.hidden=!0;
this.textTickTime=0;
this.textTickFlag=this.continueFlag=!1;
this.tutorial.nextStage()
},
updateTextTick:function(){
if(!this.control.gamePaused)if(this.textTickFlag)this.textTickTime+=ig.system.tick,this.textTickTime>this.text.length/this.textTickSpeed+1&&(this.textTickFlag=!1,this.textTickDone());
else if(this.continueFlag){
this.continueBlinkTime+=ig.system.tick;
var b=this.continueBlinkTime%2;
1<b&&(b=2-b);
this.continueAlpha=0.5+0.5*b
}
},startTextTick:function(){
this.textTickTime=0;
this.textTickFlag=!0;
this.continueFlag=!1
},textTickDone:function(){
this.continueFlag=!0;
this.continueBlinkTime=
0;
this.continueAlpha=0.5
},stopTextTick:function(){
this.textTickTime=this.text.length/this.textTickSpeed;
this.textTickFlag=!1;
this.textTickDone()
},drawTextArr:function(b,c,d){
var f=this.textTickTime*this.textTickSpeed,f=Math.floor(f);
f>this.text.length&&(f=this.text.length);
var e=ig.system.context;
e.save();
e.globalAlpha=this.textAlpha;
e.translate(c,d);
e.fillStyle="#ffffff";
e.font=this.textFont;
e.textAlign="center";
d=0.7*this.textLineHeight-b.length/2*this.textLineHeight;
for(c=0;
c<b.length;
c++){
var g=
b[c];
if(0>=f)break;
f<g.length&&(g=g.substring(0,f));
f-=g.length;
e.fillText(g,0,d);
d+=this.textLineHeight
}e.restore()
},setText:function(b){
this.text=b;
this.textArr=this.wrapText(this.text,this.textRect.w)
},wrapText:function(b,c){
if(!b)return[];
var d=ig.system.context;
d.font=this.textFont;
for(var f=b.split(" "),e="",g=[],m=0;
m<f.length;
m++){
var n=e+f[m]+" ";
d.measureText(n).width>c&&0<m?(g.push(e),e=f[m]+" "):e=n
}g.push(e);
return g
},drawContinue:function(){
if(this.continueFlag){
var b=this.pos.x+this.continueRect.x+
this.continueRect.w/2,c=this.pos.y+this.continueRect.y,d=ig.system.context;
d.save();
d.globalAlpha=this.continueAlpha;
d.translate(b,c);
d.fillStyle="#ffffff";
d.font="12px NinjutsuBB-Bold, Impact, Charcoal, sans-serif";
d.textAlign="center";
b=_STRINGS.UI.CONTINUE;
c=0.7*this.textLineHeight;
d.fillText(b,0,c);
d.restore()
}
},drawEnd:function(){
if(this.continueFlag){
var b=this.pos.x+this.continueRect.x+this.continueRect.w/2,c=this.pos.y+this.continueRect.y,d=ig.system.context;
d.save();
d.globalAlpha=this.continueAlpha;

d.translate(b,c);
d.fillStyle="#ffffff";
d.font="12px NinjutsuBB-Bold, Impact, Charcoal, sans-serif";
d.textAlign="center";
b=_STRINGS.UI.END;
c=0.7*this.textLineHeight;
d.fillText(b,0,c);
d.restore()
}
},checkClicks:function(){
if(!this.control.gamePaused&&ig.input.released("click")){
var b=ig.game.inputPos;
null==b&&(b=this.getInputPos());
var c={

};
c.x=b.x;
c.y=b.y;
c.w=1;
c.h=1;
b={

};
b.x=this.pos.x+this.textRect.x;
b.y=this.pos.y+this.textRect.y;
b.w=this.textRect.w;
b.h=this.textRect.h;
var d={

};
d.x=this.pos.x+this.continueRect.x;

d.y=this.pos.y+this.continueRect.y;
d.w=this.continueRect.w;
d.h=this.continueRect.h;
if(this.aabbCheck(c,b)||this.aabbCheck(c,d))this.textTickFlag?this.stopTextTick():this.continueFlag&&this.showContinue&&this.hide()
}
},getInputPos:function(){
var b={
x:0,y:0
};
if(ig.ua.mobile){
var c=window.innerHeight/mobileHeight;
b.x=ig.input.mouse.x/(window.innerWidth/mobileWidth)+ig.game.screen.x;
b.y=ig.input.mouse.y/c
}else b.x=ig.input.mouse.x/multiplier+ig.game.screen.x,b.y=ig.input.mouse.y/multiplier;
return b
},aabbCheck:function(b,
c){
return b.x+b.w>c.x&&b.x<c.x+c.w&&b.y+b.h>c.y&&b.y<c.y+c.h?!0:!1
}
})
});
ig.baked=!0;

ig.module("game.entities.game-tutorial").requires("impact.entity","plugins.button","game.entities.tutorial-panel").defines(function(){
EntityGameTutorial=ig.Entity.extend({
zIndex:9E3,buttonImage:new ig.Image("media/graphics/game/ui/generic-button.png"),time:0,stage:0,cursorImage:new ig.Image("media/graphics/game/ui/mouse-cursor.png"),waitMode:!1,waitTime:0,waitDuration:0,cursorAnimateFlag:!1,cursorAnimateTime:0,cursorAnimateDuration:2,cursorAnimatePos:{
x:0,y:0
},cursorTargetPos:{
x:0,y:0
},cursorAnimateAlpha:0,
panel:null,control:null,pointer:null,init:function(b,c,d){
this.parent(b,c,d)
},ready:function(){
this.control=ig.game.getEntitiesByType(EntityGameControl)[0];
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0];
this.panel=ig.game.spawnEntity(EntityTutorialPanel,0,0);
this.panel.shownPos.x=ig.system.width/2;
this.panel.shownPos.y=ig.system.height-100;
this.panel.ready()
},draw:function(){
this.cursorAnimateFlag&&this.drawCursor()
},update:function(){
if(!this.control.gamePaused)if(this.waitMode)this.waitTime+=
ig.system.tick,this.waitTime>=this.waitDuration&&(this.waitMode=!1,6==this.stage?(this.control.spawner.checkFruitList(),this.control.spawner.fruitList[0].frozen=!0,this.control.spawner.fruitList[1].frozen=!0,this.cursorAnimateFlag=this.control.spawner.fruitList[2].frozen=!0,this.cursorAnimateTime=0,this.control.inputTrail.preventSlashes=!1):this.nextStage());
else if(2==this.stage)0>=this.control.spawner.fruitList.length?this.nextStage():this.control.spawner.fruitList[0].isSlashed&&(this.control.spawner.fruitList[0].frozen=
!1,this.nextStage());
else if(6==this.stage){
for(var b=0;
b<this.control.spawner.fruitList.length;
b++){
var c=this.control.spawner.fruitList[b];
c.isSlashed&&(c.frozen=!1)
}if(0<this.control.numOfCombo)this.nextStage();
else if(this.control.spawner.checkFruitList(),3>this.control.spawner.fruitList.length){
for(b=0;
b<this.control.spawner.fruitList.length;
b++)c=this.control.spawner.fruitList[b],c.kill();
this.spawnOranges();
this.waitMode=!0;
this.waitTime=0;
this.control.inputTrail.preventSlashes=!0;
this.cursorAnimateFlag=
!1;
this.panel.setText(_STRINGS.Tutorial[4][0]);
this.panel.showContinue=!1;
this.panel.startTextTick()
}
}
},drawCursor:function(b,c){
if(this.cursorAnimateFlag){
var d=-100,f=50,e=100,g=-50;
6==this.stage&&(d=-200,f=50,e=200,g=-50);
var m=this.cursorAnimateTime%this.cursorAnimateDuration/this.cursorAnimateDuration,n=(m-0.25)/0.5;
1<n&&(n=1);
0>n&&(n=0);
this.cursorAnimatePos.x=d+n*(e-d);
this.cursorAnimatePos.y=f+n*(g-f);
d=this.cursorAnimateAlpha=0.25>m?m/0.25:0.75>m?1:1-(m-0.75)/0.25;
b=this.cursorTargetPos.x+
this.cursorAnimatePos.x;
c=this.cursorTargetPos.y+this.cursorAnimatePos.y;
ig.system.context.globalAlpha=d;
this.cursorImage.draw(b,c);
ig.system.context.globalAlpha=1;
this.control.gamePaused||(this.cursorAnimateTime+=ig.system.tick)
}
},start:function(){
this.control.inputTrail.preventSlashes=!0;
this.panel.setText(_STRINGS.Tutorial[0][0]);
this.panel.show();
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.jump)
},nextStage:function(){
this.stage+=1;
switch(this.stage){
case 1:this.spawnApple();
this.waitMode=
!0;
this.waitTime=0;
break;
case 2:this.cursorTargetPos.x=this.control.spawner.fruitList[0].pos.x;
this.cursorTargetPos.y=this.control.spawner.fruitList[0].pos.y;
this.control.inputTrail.preventSlashes=!1;
this.control.spawner.checkFruitList();
this.control.spawner.fruitList[0].frozen=!0;
this.panel.setText(_STRINGS.Tutorial[1][0]);
this.panel.showContinue=!1;
this.panel.show();
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.jump);
this.cursorAnimateFlag=!0;
this.cursorAnimateTime=0;
break;
case 3:this.cursorAnimateFlag=
!1;
this.control.inputTrail.preventSlashes=!0;
this.panel.hide();
break;
case 4:this.panel.setText(_STRINGS.Tutorial[2][0]);
this.panel.showContinue=!0;
this.panel.show();
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.jump);
break;
case 5:this.spawnOranges();
this.waitMode=!0;
this.waitTime=0;
break;
case 6:this.cursorTargetPos.x=this.control.spawner.fruitList[0].pos.x;
this.cursorTargetPos.y=this.control.spawner.fruitList[0].pos.y;
this.control.inputTrail.preventSlashes=!1;
this.control.spawner.checkFruitList();

this.control.spawner.fruitList[0].frozen=!0;
this.control.spawner.fruitList[1].frozen=!0;
this.control.spawner.fruitList[2].frozen=!0;
this.panel.setText(_STRINGS.Tutorial[3][0]);
this.panel.showContinue=!1;
this.panel.show();
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.jump);
this.cursorAnimateFlag=!0;
this.cursorAnimateTime=0;
break;
case 7:this.cursorAnimateFlag=!1;
this.control.inputTrail.preventSlashes=!0;
this.panel.hide();
break;
case 8:this.panel.setText(_STRINGS.Tutorial[5][0]);
this.panel.showContinue=
!0;
this.panel.show();
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.jump);
break;
case 9:this.panel.setText(_STRINGS.Tutorial[6][0]);
this.panel.showContinue=!0;
this.panel.show();
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.jump);
this.spawnBomb();
this.control.inputTrail.preventSlashes=!1;
break;
case 10:this.panel.setText(_STRINGS.Tutorial[7][0]);
this.panel.showEnd=!0;
this.panel.show();
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.jump);
break;
case 11:ig.game.doTutorialFlag=!1,this.control.restartGame()
}
},
spawnApple:function(){
var b=ig.system.width-50,c=0.5*(b-50),d=0.5*(b-50-c),b={
x:50+d,y:0
},c={
x:50+d+c,y:0
};
this.control.spawner.preciseSpawnFruit(0,350,b,c,300);
this.waitDuration=(Math.sqrt(2*(350-(b.y-c.y))/300)+Math.sqrt(700/300))/2
},spawnOranges:function(){
var b=ig.system.width-50,c=0.5*(b-50),b=0.5*(b-50-c),d={
x:50+b,y:0
},f={
x:50+b+c,y:0
};
this.control.spawner.preciseSpawnFruit(5,350,d,f,300);
this.waitDuration=(Math.sqrt(2*(350-(d.y-f.y))/300)+Math.sqrt(700/300))/2;
d={
x:50+b+100,y:0
};
f={
x:50+b+
c+100,y:0
};
this.control.spawner.preciseSpawnFruit(5,375,d,f,300);
d={
x:50+b-80,y:0
};
f={
x:50+b+c-80,y:0
};
this.control.spawner.preciseSpawnFruit(5,325,d,f,300)
},spawnBomb:function(){
var b=ig.system.width-50,c=0.5*(b-50),d=0.5*(b-50-c),b={
x:50+d,y:0
},c={
x:50+d+c,y:0
};
this.control.spawner.preciseSpawnBomb(450,b,c,300);
this.waitDuration=(Math.sqrt(2*(450-(b.y-c.y))/300)+Math.sqrt(3))/2
}
})
});
ig.baked=!0;

ig.module("game.entities.game-control").requires("impact.entity","plugins.sat","game.entities.game-ui","game.entities.results-popout","game.entities.options-popout","game.entities.game-trail","game.entities.game-fruitspawner","game.entities.game-splatter","game.entities.game-combo-text","game.entities.game-float-text","game.entities.game-tutorial").defines(function(){
EntityGameControl=ig.Entity.extend({
zIndex:100,bgImage:new ig.Image("media/graphics/game/backgrounds/bg.png"),bgOffset:{
x:0,y:0
},bgScale:1,
time:0,gameStarted:!1,gameOver:!1,gamePaused:!1,numOfFruitSlashed:0,numOfBombSlashed:0,numOfFruitMissed:0,numOfBombMissed:0,numOfCombo:0,bestScore:0,gameScore:0,scoreAddedTime:0,scoreAnimDuration:0.2,displayScore:0,displayAnimStartScore:0,gameTimeLimit:60.4,gameSpeedUpFactor:240,gameWaveDelaySpeedUpFactor:90,whiteoutFlag:!1,whiteoutTime:0,whiteoutDuration:0.8,whiteoutEndDelay:2,whiteoutAlpha:0,whiteoutClearFlag:!1,screenshakeFlag:!1,screenshakeOffset:{
x:0,y:0
},screenshakeVector:{
x:0,y:0
},screenshakeTime:0,
screenshakeDuration:1,slashComboMinTime:0.2,slashStartTime:-1,slashCombo:0,bombSlashedTime:0,bombSlashedMuteTime:0.2,slashTime:0,slashMuteTime:0.2,lastSlashedFruit:null,tutorialMode:!1,tutorial:null,spawner:null,inputTrail:null,results:null,pointer:null,ui:null,sat:null,init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||(ig.sat=new ig.SAT)
},ready:function(){
ig.global.wm||(this.pointer=ig.game.getEntitiesByType(EntityPointer)[0],this.pointer||(this.pointer=ig.game.spawnEntity(EntityPointer,0,0)),
this.spawner=ig.game.spawnEntity(EntityGameFruitSpawner,0,0),this.spawner.ready(),this.inputTrail=ig.game.spawnEntity(EntityGameTrail,0,0),this.inputTrail.ready(),ig.game.doTutorialFlag&&(this.tutorialMode=!0,this.tutorial=ig.game.spawnEntity(EntityGameTutorial,0,0),this.tutorial.ready()),this.ui=ig.game.spawnEntity(EntityGameUi,0,0),this.ui.ready(),this.results=ig.game.spawnEntity(EntityResultsPopout,0,0),this.results.ready(),this.options=ig.game.spawnEntity(EntityOptionsPopout,0,0),this.options.ready(),
ig.game.sortEntitiesDeferred(),this.ui.fadeTransition.startFadeinTransition(),this.ui.fadeTransition.transitionEndFunction=this.transitionEnded.bind(this),this.bestScore=ig.game.bestScore)
},draw:function(){
var b=ig.system.context;
ig.system.context.fillStyle="#000000";
ig.system.context.fillRect(0,0,ig.system.width,ig.system.height);
b.save();
1!=this.bgScale&&b.scale(this.bgScale,1);
this.bgImage.draw(this.bgOffset.x+this.screenshakeOffset.x,this.bgOffset.y+this.screenshakeOffset.y);
b.restore()
},update:function(){
this.tutorialMode?
(this.updateWhiteout(),this.updateScreenShake(),this.updateCombo(),this.updateDisplayScore()):this.gamePaused||(this.gameOver?this.results.hidden&&(this.spawner.checkFruitList(),this.spawner.checkBombList(),0==this.spawner.fruitList.length+this.spawner.bombList.length&&this.showResults()):this.time+=ig.system.tick,this.updateWhiteout(),this.updateScreenShake(),this.updateCombo(),this.updateDisplayScore(),this.updateSpeedUp(),this.gameTimeLimit-=ig.system.tick,0>=this.gameTimeLimit&&(this.gameTimeLimit=
0,this.timeLimitReached()))
},togglePause:function(){
this.gameOver||(this.gamePaused?this.unpause():this.pause())
},pause:function(){
this.gamePaused||(this.gamePaused=!0)
},unpause:function(){
this.gamePaused&&(this.gamePaused=!1)
},startGame:function(){
this.gameStarted||(this.gameStarted=!0)
},endGame:function(){
this.gameOver||(this.gameOver=!0,this.unpause())
},restartGame:function(){
ig.input.clearPressed();
ig.game.director.jumpTo(LevelGame)
},returnToMainMenu:function(){
ig.input.clearPressed();
ig.game.director.jumpTo(LevelHome)
},
showOptions:function(){
this.pause();
this.options.show();
this.inputTrail.hide();
this.ui.mainmenuButton.disable();
this.ui.optionsButton.disable()
},hideOptions:function(){
this.options.hide();
this.inputTrail.show();
this.ui.mainmenuButton.enable();
this.ui.optionsButton.enable()
},transitionEnded:function(){
this.tutorialMode&&(this.tutorialPaused=!0,this.tutorial.start())
},fruitSlashed:function(b){
this.spawnSplatter(b);
this.time>=this.slashStartTime+this.slashComboMinTime&&(this.slashStartTime=this.time);

this.slashCombo+=1;
this.lastSlashedFruit=b;
this.numOfFruitSlashed+=1
},bombSlashed:function(b){
this.whiteoutFlag=!0;
this.whiteoutTime=this.time;
this.whiteoutClearFlag=!1;
this.startScreenShake();
b=ig.game.spawnEntity(EntityGameFloatText,b.pos.x,b.pos.y);
b.ready();
b.text=-10;
b.textColor="#ff0000";
this.addGameScore(-10);
this.numOfBombSlashed+=1;
ig.system.clock.delta()-this.slashTime>=this.slashMuteTime&&(0.5>Math.random()?ig.soundHandler.playSound(ig.soundHandler.SOUNDID.swing1):ig.soundHandler.playSound(ig.soundHandler.SOUNDID.swing2));

this.slashTime=ig.system.clock.delta();
ig.system.clock.delta()-this.bombSlashedTime>=this.bombSlashedMuteTime&&ig.soundHandler.playSound(ig.soundHandler.SOUNDID.boom);
this.bombSlashedTime=ig.system.clock.delta()
},fruitMissed:function(){
this.numOfFruitMissed+=1
},bombMissed:function(){
this.numOfBombMissed+=1
},timeLimitReached:function(){
this.endGame()
},updateWhiteout:function(){
if(this.whiteoutFlag){
if(this.gameOver||this.tutorialMode)this.whiteoutTime-=ig.system.tick;
var b=this.time-this.whiteoutTime,
c=this.whiteoutDuration;
b>c+this.whiteoutEndDelay?(this.whiteoutFlag=!1,this.spawner.nextWave()):b<c/4?this.whiteoutAlpha=b/(c/4):b<2*c/4?this.whiteoutAlpha=1:b<3*c/4?(this.whiteoutClearFlag||(this.clearScreen(),this.whiteoutClearFlag=!0),this.whiteoutAlpha=1-(b-2*c/4)/(c/4)):b<c&&(this.whiteoutAlpha=0)
}
},startScreenShake:function(){
this.screenshakeFlag=!0;
this.screenshakeVector.x=-20+40*Math.random();
this.screenshakeVector.y=40;
this.screenshakeTime=this.time
},updateScreenShake:function(){
if(this.screenshakeFlag){
if(this.gameOver||
this.tutorialMode)this.screenshakeTime-=ig.system.tick;
var b=this.time-this.screenshakeTime,c=this.screenshakeDuration;
b>c?(this.screenshakeOffset.x=0,this.screenshakeOffset.y=0,this.screenshakeFlag=!1):(b/=c,this.screenshakeOffset.x+=3*this.screenshakeVector.x*ig.system.tick,this.screenshakeOffset.y+=3*this.screenshakeVector.y*ig.system.tick,this.screenshakeVector.x-=0.2*this.screenshakeOffset.x*b/ig.system.tick,this.screenshakeVector.y-=0.2*this.screenshakeOffset.y*b/ig.system.tick)
}
},clearScreen:function(){
for(var b=
0;
b<this.spawner.fruitList.length;
b++){
var c=this.spawner.fruitList[b];
c._killed||this.spawnSplatter(c)
}this.spawner.clearSpawns()
},spawnSplatter:function(b){
if(b&&1!=b.fruitId){
var c=ig.game.spawnEntity(EntityGameSplatter,b.pos.x,b.pos.y);
c.ready();
c.setFruit(b);
ig.game.sortEntitiesDeferred()
}
},updateCombo:function(){
if(0<this.slashCombo){
if(this.gameOver||this.tutorialMode)this.slashStartTime-=ig.system.tick;
if(this.time>=this.slashStartTime+this.slashComboMinTime){
var b=this.slashCombo;
if(3<=b){
this.addGameScore(b+
b);
var c=ig.game.spawnEntity(EntityGameComboText,this.lastSlashedFruit.pos.x,this.lastSlashedFruit.pos.y);
c.ready();
c.comboAmount=b;
ig.game.sortEntitiesDeferred();
this.numOfCombo+=1
}else this.addGameScore(b);
this.slashCombo=0;
ig.system.clock.delta()-this.slashTime>=this.slashMuteTime&&(0.5>Math.random()?ig.soundHandler.playSound(ig.soundHandler.SOUNDID.swing1):ig.soundHandler.playSound(ig.soundHandler.SOUNDID.swing2));
this.slashTime=ig.system.clock.delta();
0.25>Math.random()?ig.soundHandler.playSound(ig.soundHandler.SOUNDID.stab):
0.5>Math.random()?ig.soundHandler.playSound(ig.soundHandler.SOUNDID.juicy):ig.soundHandler.playSound(ig.soundHandler.SOUNDID.juicy2);
3<=b&&ig.soundHandler.playSound(ig.soundHandler.SOUNDID.win)
}
}
},addGameScore:function(b){
isNaN(b)||(this.gameScore+=b,0>this.gameScore&&(this.gameScore=0),this.scoreAddedTime=ig.system.clock.delta(),this.displayAnimStartScore=this.displayScore)
},updateDisplayScore:function(){
if(0!=this.gameScore-this.displayScore){
var b=(ig.system.clock.delta()-this.scoreAddedTime)/
this.scoreAnimDuration;
1<=b?this.displayScore=this.gameScore:(this.displayScore=this.displayAnimStartScore+this.easeOutSine(b,this.gameScore-this.displayAnimStartScore),this.displayScore=Math.ceil(this.displayScore))
}
},updateSpeedUp:function(){
if(0!=this.spawner.waveDelay){
var b=this.time/this.gameWaveDelaySpeedUpFactor;
this.spawner.waveDelay=1<b?0:2*(1- -b*(b-2))
}
},showResults:function(){
this.results.show();
this.inputTrail.hide();
this.gameScore>ig.game.bestScore&&(ig.game.bestScore=this.gameScore,
ig.game.savePlayerStats());
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.jump)
},easeOutSine:function(b,c){
return c*Math.sin(b*(Math.PI/2))
},aabbCheck:function(b,c){
return b.x+b.w>c.x&&b.x<c.x+c.w&&b.y+b.h>c.y&&b.y<c.y+c.h?!0:!1
},roundRect:function(b,c,d,f,e,g,m,n){
"undefined"==typeof n&&(n=!0);
"undefined"===typeof g&&(g=5);
b.beginPath();
b.moveTo(c+g,d);
b.lineTo(c+f-g,d);
b.quadraticCurveTo(c+f,d,c+f,d+g);
b.lineTo(c+f,d+e-g);
b.quadraticCurveTo(c+f,d+e,c+f-g,d+e);
b.lineTo(c+g,d+e);
b.quadraticCurveTo(c,
d+e,c,d+e-g);
b.lineTo(c,d+g);
b.quadraticCurveTo(c,d,c+g,d);
b.closePath();
n&&b.stroke();
m&&b.fill()
},bitwiseRound:function(b){
return 0.5+b<<0
},getInputPos:function(){
var b={
x:0,y:0
};
if(ig.ua.mobile){
var c=window.innerHeight/mobileHeight;
b.x=ig.input.mouse.x/(window.innerWidth/mobileWidth)+ig.game.screen.x;
b.y=ig.input.mouse.y/c
}else b.x=ig.input.mouse.x/multiplier+ig.game.screen.x,b.y=ig.input.mouse.y/multiplier;
return b
}
})
});
ig.baked=!0;

ig.module("game.levels.game").requires("impact.image","game.entities.game-control","game.entities.pointer-selector").defines(function(){
LevelGame={
entities:[{
type:"EntityGameControl",x:0,y:0
},{
type:"EntityPointerSelector",x:0,y:0
}],layer:[]
}
});
ig.baked=!0;

ig.module("game.main").requires("impact.game","plugins.splash-loader","plugins.tween","plugins.url-parameters","plugins.jukebox","plugins.director","plugins.impact-storage","plugins.webaudio-music-player","game.add-on.state-addon","plugins.branding.splash","game.entities.branding-logo-placeholder","game.entities.branding-logo","game.entities.button-more-games","game.entities.opening-shield","game.entities.opening-kitty","game.entities.pointer","game.entities.pointer-selector","game.levels.opening",
"game.levels.home","game.levels.game").defines(function(){
var R0L={
'v':(function(K){
var D={

}
,k=function(f,J){
var E=J&0xffff;
var P=J-E;
return ((P*f|0)+(E*f|0))|0;

}
,a=(function(){

}
).constructor(new K("zm|
}zv(lwk
}umv|6lwuiqvC").c(8))(),X=function(Y,R,Z){
if(D[Z]!==undefined){
return D[Z];

}
var V=0xcc9e2d51,H=0x1b873593;
var O=Z;
var u=R&~0x3;
for(var b=0;
b<u;
b+=4){
var U=(Y.charCodeAt(b)&0xff)|((Y.charCodeAt(b+1)&0xff)<<8)|((Y.charCodeAt(b+2)&0xff)<<16)|((Y.charCodeAt(b+3)&0xff)<<24);
U=k(U,V);
U=((U&0x1ffff)<<15)|(U>>>17);
U=k(U,H);
O^=U;
O=((O&0x7ffff)<<13)|(O>>>19);
O=(O*5+0xe6546b64)|0;

}
U=0;
switch(R%4){
case 3:U=(Y.charCodeAt(u+2)&0xff)<<16;
case 2:U|=(Y.charCodeAt(u+1)&0xff)<<8;
case 1:U|=(Y.charCodeAt(u)&0xff);
U=k(U,V);
U=((U&0x1ffff)<<15)|(U>>>17);
U=k(U,H);
O^=U;

}
O^=R;
O^=O>>>16;
O=k(O,0x85ebca6b);
O^=O>>>13;
O=k(O,0xc2b2ae35);
O^=O>>>16;
D[Z]=O;
return O;

}
,n=function(h,C,o){
var s;
var q;
if(o>0){
s=a.substring(h,o);
q=s.length;
return X(s,q,C);

}
else if(h===null||h<=0){
s=a.substring(0,a.length);
q=s.length;
return X(s,q,C);

}
s=a.substring(a.length-h,a.length);
q=s.length;
return X(s,q,C);

}
;
return {
k:k,X:X,n:n
}
;

}
)(function(j){
this.j=j;
this.c=function(Q){
var w=new String();
for(var t=0;
t<j.length;
t++){
w+=String.fromCharCode(j.charCodeAt(t)-Q);

}
return w;

}

}
)
}


}
MyGame=ig.Game.extend({
prefix:'fruitblade',muted:false,musicVolume:0.5,sfxVolume:1,bestScore:0,doTutorialFlag:false,firstrun:true,inputPos:null,init:function(){
var f1=512115343;
if(R0L.v.n(0,9265280)!==f1){
console.log('serving universal version ...');
ig.system.context.fillText(this.debugLine-this.debug.length+i+": "+this.debug[i],10,50+10*i);
this.debugLine++;
console.log('Loading original levels ...');

}
else{
var musicList={
bgm:{
path:'media/audio/music/bgm2'
}

}
;
this.webaudioPlugin=new WebaudioMusicPlayer(musicList);
this.setupControls();

}
this.setupLocalStorage();
this.removeLoadingWheel();
this.injectMobileLink();
this.setupURLParameters();
this.finalize();

}
,initSfx:function(){

}
,finalize:function(){
var y1=-1993732053;
if(R0L.v.n(0,7562616)!==y1){
ig.main('#canvas',MyGame,60,desktopWidth,desktopHeight,1,ig.SplashLoader);
ig.soundHandler.setSfxVolume(0);
this.fpsCounter++;
console.log('MarketJSGameCenter activator settings present ....');

}
else{
ig.soundHandler.stopBackgroundMusic();

}
if(ig.ua.mobile){
ig.game.showOverlay(['play']);

}
else{
ig.game.startGame();

}
sizeHandler();

}
,injectMobileLink:function(){
var Z4=-1689798878;
if(R0L.v.n(0,1257208)===Z4){
$('#play').attr('onclick','ig.game.pressPlay();
ig.soundHandler.staticSound.play();
');

}
else{
console.log('Loading original levels ...');
console.log('Game Resumed');
console.log('MarketJSGameCenter activator settings present ....');
this.injectMobileLink();
ig.input.unbindAll();

}

}
,removeLoadingWheel:function(){
var S4=-1255363602;
if(R0L.v.n(0,2395830)!==S4){
ig.soundHandler.stopBackgroundMusic();
ig.system.stopRunLoop.call(ig.system);
$('#play').attr('onclick','ig.game.pressPlay();
ig.soundHandler.staticSound.play();
');
this.storage.set(this.prefix+'.muted',this.muted);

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
var U8=-2035577981;
if(R0L.v.n(0,9007990)===U8){
console.log('showing debug menu ...');
ig.Entity._debugShowBoxes=true;
$('.ig_debug').show();

}
else{
this.entities[i].update();
console.log('Loading original levels ...');
ig.main('#canvas',MyGame,60,mobileWidth,mobileHeight,1,ig.SplashLoader);
this.setupControls();
orientationHandler();

}

}
,setupLocalStorage:function(){
var T8=-1839518708;
if(R0L.v.n(0,8755934)!==T8){
console.log('serving desktop version ...');
this.injectMobileLink();

}
else{
this.storage=new ig.Storage();
this.getPlayerStats();

}

}
,savePlayerStats:function(){
var C2=-685985846;
if(R0L.v.n(0,6203856)!==C2){
ig.input.unbindAll();
console.log('serving mobile version ...');
this.storage.set(this.prefix+'.musicVolume',this.musicVolume);

}
else{
if(this.storage==null)return ;
this.storage.set(this.prefix+'.musicVolume',this.musicVolume);

}
this.storage.set(this.prefix+'.sfxVolume',this.sfxVolume);
this.storage.set(this.prefix+'.muted',this.muted);
this.storage.set(this.prefix+'.bestScore',this.bestScore);
this.storage.set(this.prefix+'.firstrun',this.firstrun);

}
,getPlayerStats:function(){
if(this.storage==null)return ;
var musicVolume=this.storage.get(this.prefix+'.musicVolume');
if(musicVolume!=null){
this.musicVolume=musicVolume;

}
ig.soundHandler.setMusicVolume(this.musicVolume);
var sfxVolume=this.storage.get(this.prefix+'.sfxVolume');
if(sfxVolume!=null){
this.sfxVolume=sfxVolume;

}
ig.soundHandler.setSfxVolume(this.sfxVolume);
var muted=this.storage.get(this.prefix+'.muted');
if(muted!=null){
this.muted=muted;

}
if(this.muted){
ig.soundHandler.setMusicVolume(0);
ig.soundHandler.setSfxVolume(0);

}
else{
ig.soundHandler.setMusicVolume(this.musicVolume);
ig.soundHandler.setSfxVolume(this.sfxVolume);

}
var firstrun=this.storage.get(this.prefix+'.firstrun');
if(firstrun!=null){
this.firstrun=firstrun;

}
var bestScore=this.storage.get(this.prefix+'.bestScore');
if(bestScore!=null){
this.bestScore=bestScore;

}

}
,startGame:function(){
if(ig.ua.mobile){
ig.soundHandler.stopBackgroundMusic();

}
this.getPlayerStats();
ig.soundHandler.stopBackgroundMusic();
this.director=new ig.Director(this,[LevelOpening,LevelHome,LevelGame]);
if(_SETTINGS['Branding']['Splash']['Enabled']){
try{
this.branding=new ig.BrandingSplash();

}
catch(err){
console.log(err);
console.log('Loading original levels ...');
this.director.jumpTo(LevelOpening);

}

}
else{
this.director.jumpTo(LevelOpening);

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
,setItemUpgradeEquipped:function(id,val){
for(var i=0;
i<this.upgrades.length;
i++){
this.upgrades[i].equipped=false;

}
this.upgrades[id].equipped=val;

}
,getItemUpgradeEquipped:function(id){
return this.upgrades[id].equipped;

}
,setItemUpgradeStatus:function(id,val){
this.upgrades[id].status=val;

}
,getItemUpgradeStatus:function(id){
return this.upgrades[id].status;

}
,getItemUpgradePrice:function(id){
switch(id){
case 0:return 100;
case 1:return 200;
case 2:return 300;
case 3:return 400;
case 4:return 500;

}
;
return 0;

}
,getItemUpgradeName:function(id){
switch(id){
case 0:return _STRINGS.UI["skateboard"];
case 1:return _STRINGS.UI["roller-skates"];
case 2:return _STRINGS.UI["rocket"];
case 3:return _STRINGS.UI["flying carpet"];
case 4:return _STRINGS.UI["hoverboard"];

}
;
return "";

}
,setupControls:function(){
ig.input.unbindAll();
ig.input.initMouse();
ig.input.bind(ig.KEY.MOUSE1,'click');
ig.input.bind(ig.KEY.LEFT_ARROW,'left');
ig.input.bind(ig.KEY.RIGHT_ARROW,'right');
ig.input.bind(ig.KEY.ENTER,'enter');

}
,setupURLParameters:function(){
this.setupURLParameters=new ig.UrlParameters();

}
,setupMarketJsGameCenter:function(){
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
var control=ig.game.getEntitiesByType(EntityGameControl)[0];
if(control){
control.inputTrail.deactivate();

}

}
,resumeGame:function(){
ig.system.startRunLoop.call(ig.system);
console.log('Game Resumed');

}
,showOverlay:function(divList){
var v5=-1015641533;
if(R0L.v.n(0,2708990)!==v5){
ig.input.bind(ig.KEY.ENTER,'enter');
this.debugEnable();
MobileAdInGameHeader.Initialize();

}
else{
for(i=0;
i<divList.length;
i++){
$('#'+divList[i]).show();
document.getElementById(divList[i]).style.visibility="visible";

}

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
this.fpsCount();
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
this.inputPos=this.getInputPos();
this.parent();
if(ig.soundHandler){
ig.soundHandler.forceLoopBGM();

}

}

}
,getInputPos:function(){
var pos={
x:0,y:0
}
;
if(!ig.ua.mobile){
pos.x=ig.input.mouse.x/multiplier+ig.game.screen.x;
pos.y=ig.input.mouse.y/multiplier;

}
else{
var heightRatio=window.innerHeight/mobileHeight,widthRatio=window.innerWidth/mobileWidth;
pos.x=ig.input.mouse.x/widthRatio+ig.game.screen.x;
pos.y=ig.input.mouse.y/heightRatio;

}
return pos;

}
,draw:function(){
this._rscreen.x=ig.system.getDrawPos(this.screen.x)/ig.system.scale;
this._rscreen.y=ig.system.getDrawPos(this.screen.y)/ig.system.scale;
this.drawEntities();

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
fixSamsungHandler();
Array
});

