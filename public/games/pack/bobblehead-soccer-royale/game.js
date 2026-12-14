var _STRINGS={
FontStyle:["Days","UpheavalPro"],FontColor:["white","#526475","#5d911a"],Ad:{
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
Loading:"Loading...",LogoLine1:"",LogoLine2:"",LogoLine3:"none",TapToStart:"TAP TO START"
},Game:{
Goal:"GOAL",
YouWin:"YOU WIN",YouLose:"YOU LOSE",OverTime:"OVERTIME",YourScore:"YOUR SCORE",Highscore:"HIGHSCORE",ButtonPlay:"PLAY",ButtonSettings:"SETTINGS",ButtonMoreGames:"MORE GAMES",levelLabel:"LEVEL",Tutorial:"TUTORIAL",Settings:"SETTINGS",Pause:"PAUSE",GameOver:"GAME OVER",SelectLevel:"SELECT LEVEL",SelectPlayer:"SELECT PLAYER",TutorialStep1:"Use the arrow keys to move",TutorialStep1Mobile:"Tap the arrow buttons to move",TutorialStep2a:"Press Spacebar to kick",TutorialStep2b:"Press 'X' to do power kick",
TutorialStep2aMobile:"Tap the ball button to kick",TutorialStep2bMobile:"Don't forget the Power Kick button!",TutorialStep3a:"There are 3 different game powerups",TutorialStep3b:"Freeze",TutorialStep3c:"Slow",TutorialStep3d:"Power Kick",TutorialStep3e:"All effects are temporary",TutorialStep4a:"Power kicks are unblockable",TutorialStep4b:"They can only be deflected using a counter kick",TutorialStep4c:"Each power kick has a cooldown period",Selected:"SELECTED",UnlockableAt:"UNLOCKS AT LEVEL",Win:"You win!",
Lose:"You lose!",Score:"Score",Time:"Time"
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
!function(b,c){
"object"==typeof module&&"object"==typeof module.exports?module.exports=b.document?c(b,!0):function(b){
if(!b.document)throw Error("jQuery requires a window with a document");
return c(b)
}:c(b)
}("undefined"!=typeof window?window:this,function(b,c){
function d(b,c){
c=c||K;
var d=c.createElement("script");
d.text=b;
c.head.appendChild(d).parentNode.removeChild(d)
}function e(b){
var c=!!b&&"length"in b&&b.length,d=r.type(b);
return"function"!==d&&!r.isWindow(b)&&("array"===d||0===c||"number"==
typeof c&&0<c&&c-1 in b)
}function f(b,c){
return b.nodeName&&b.nodeName.toLowerCase()===c.toLowerCase()
}function g(b,c,d){
return r.isFunction(c)?r.grep(b,function(b,ra){
return!!c.call(b,ra,b)!==d
}):c.nodeType?r.grep(b,function(b){
return b===c!==d
}):"string"!=typeof c?r.grep(b,function(b){
return-1<La.call(c,b)!==d
}):Ic.test(c)?r.filter(c,b,d):(c=r.filter(c,b),r.grep(b,function(b){
return-1<La.call(c,b)!==d&&1===b.nodeType
}))
}function p(b,c){
for(;
(b=b[c])&&1!==b.nodeType;
);
return b
}function n(b){
return b
}
function j(b){
throw b;

}function z(b,c,d,e){
var j;
try{
b&&r.isFunction(j=b.promise)?j.call(b).done(c).fail(d):b&&r.isFunction(j=b.then)?j.call(b,c,d):c.apply(void 0,[b].slice(e))
}catch(m){
d.apply(void 0,[m])
}
}function A(){
K.removeEventListener("DOMContentLoaded",A);
b.removeEventListener("load",A);
r.ready()
}function D(){
this.expando=r.expando+D.uid++
}function E(b,c,d){
var e;
if(void 0===d&&1===b.nodeType)if(e="data-"+c.replace(Jc,"-$&").toLowerCase(),d=b.getAttribute(e),"string"==typeof d){
try{
d="true"===
d||"false"!==d&&("null"===d?null:d===+d+""?+d:Kc.test(d)?JSON.parse(d):d)
}catch(j){

}ta.set(b,c,d)
}else d=void 0;
return d
}function l(b,c,d,e){
var j,m=1,f=20,t=e?function(){
return e.cur()
}:function(){
return r.css(b,c,"")
},C=t(),g=d&&d[3]||(r.cssNumber[c]?"":"px"),u=(r.cssNumber[c]||"px"!==g&&+C)&&ob.exec(r.css(b,c));
if(u&&u[3]!==g){
g=g||u[3];
d=d||[];
u=+C||1;
do m=m||".5",u/=m,r.style(b,c,u+g);
while(m!==(m=t()/C)&&1!==m&&--f)
}return d&&(u=+u||+C||0,j=d[1]?u+(d[1]+1)*d[2]:+d[2],e&&(e.unit=g,e.start=u,
e.end=j)),j
}function Q(b,c){
for(var d,e,j=[],m=0,f=b.length;
m<f;
m++)if(e=b[m],e.style)if(d=e.style.display,c){
if("none"===d&&(j[m]=aa.get(e,"display")||null,j[m]||(e.style.display="")),""===e.style.display&&Cb(e)){
d=j;
var t=m,C,g=void 0;
C=e.ownerDocument;
var u=e.nodeName;
C=(e=$b[u])?e:(g=C.body.appendChild(C.createElement(u)),e=r.css(g,"display"),g.parentNode.removeChild(g),"none"===e&&(e="block"),$b[u]=e,e);
d[t]=C
}
}else"none"!==d&&(j[m]="none",aa.set(e,"display",d));
for(m=0;
m<f;
m++)null!=j[m]&&(b[m].style.display=
j[m]);
return b
}function F(b,c){
var d;
return d="undefined"!=typeof b.getElementsByTagName?b.getElementsByTagName(c||"*"):"undefined"!=typeof b.querySelectorAll?b.querySelectorAll(c||"*"):[],void 0===c||c&&f(b,c)?r.merge([b],d):d
}function s(b,c){
for(var d=0,e=b.length;
d<e;
d++)aa.set(b[d],"globalEval",!c||aa.get(c[d],"globalEval"))
}function J(b,c,d,e,j){
for(var m,f,t,C,g=c.createDocumentFragment(),u=[],q=0,n=b.length;
q<n;
q++)if(m=b[q],m||0===m)if("object"===r.type(m))r.merge(u,m.nodeType?[m]:m);
else if(Lc.test(m)){
f=
f||g.appendChild(c.createElement("div"));
t=(ac.exec(m)||["",""])[1].toLowerCase();
t=va[t]||va._default;
f.innerHTML=t[1]+r.htmlPrefilter(m)+t[2];
for(t=t[0];
t--;
)f=f.lastChild;
r.merge(u,f.childNodes);
f=g.firstChild;
f.textContent=""
}else u.push(c.createTextNode(m));
g.textContent="";
for(q=0;
m=u[q++];
)if(e&&-1<r.inArray(m,e))j&&j.push(m);
else if(C=r.contains(m.ownerDocument,m),f=F(g.appendChild(m),"script"),C&&s(f),d)for(t=0;
m=f[t++];
)bc.test(m.type||"")&&d.push(m);
return g
}function L(){
return!0
}function R(){
return!1
}
function T(){
try{
return K.activeElement
}catch(b){

}
}function Y(b,c,d,e,m,j){
var f,t;
if("object"==typeof c){
"string"!=typeof d&&(e=e||d,d=void 0);
for(t in c)Y(b,t,d,e,c[t],j);
return b
}if(null==e&&null==m?(m=d,e=d=void 0):null==m&&("string"==typeof d?(m=e,e=void 0):(m=e,e=d,d=void 0)),!1===m)m=R;
else if(!m)return b;
return 1===j&&(f=m,m=function(b){
return r().off(b),f.apply(this,arguments)
},m.guid=f.guid||(f.guid=r.guid++)),b.each(function(){
r.event.add(this,c,m,e,d)
})
}function N(b,c){
return f(b,"table")&&
f(11!==c.nodeType?c:c.firstChild,"tr")?r(">tbody",b)[0]||b:b
}function ba(b){
return b.type=(null!==b.getAttribute("type"))+"/"+b.type,b
}function P(b){
var c=Mc.exec(b.type);
return c?b.type=c[1]:b.removeAttribute("type"),b
}function O(b,c){
var d,e,m,j,f,t;
if(1===c.nodeType){
if(aa.hasData(b)&&(d=aa.access(b),e=aa.set(c,d),t=d.events))for(m in delete e.handle,e.events={

},t){
d=0;
for(e=t[m].length;
d<e;
d++)r.event.add(c,m,t[m][d])
}ta.hasData(b)&&(j=ta.access(b),f=r.extend({

},j),ta.set(c,f))
}
}function fa(b,
c,e,m){
c=cb.apply([],c);
var j,f,t,C,g=0,u=b.length,q=u-1,n=c[0],H=r.isFunction(n);
if(H||1<u&&"string"==typeof n&&!ia.checkClone&&Nc.test(n))return b.each(function(d){
var j=b.eq(d);
H&&(c[0]=n.call(this,d,j.html()));
fa(j,c,e,m)
});
if(u&&(j=J(c,b[0].ownerDocument,!1,b,m),f=j.firstChild,1===j.childNodes.length&&(j=f),f||m)){
f=r.map(F(j,"script"),ba);
for(t=f.length;
g<u;
g++)C=j,g!==q&&(C=r.clone(C,!0,!0),t&&r.merge(f,F(C,"script"))),e.call(b[g],C,g);
if(t){
j=f[f.length-1].ownerDocument;
r.map(f,P);
for(g=0;
g<
t;
g++)C=f[g],bc.test(C.type||"")&&!aa.access(C,"globalEval")&&r.contains(j,C)&&(C.src?r._evalUrl&&r._evalUrl(C.src):d(C.textContent.replace(Pc,""),j))
}
}return b
}function Z(b,c,d){
for(var e=c?r.filter(c,b):b,m=0;
null!=(c=e[m]);
m++)d||1!==c.nodeType||r.cleanData(F(c)),c.parentNode&&(d&&r.contains(c.ownerDocument,c)&&s(F(c,"script")),c.parentNode.removeChild(c));
return b
}function q(b,c,d){
var e,m,j,f,t=b.style;
return d=d||Db(b),d&&(f=d.getPropertyValue(c)||d[c],""!==f||r.contains(b.ownerDocument,b)||
(f=r.style(b,c)),!ia.pixelMarginRight()&&Sb.test(f)&&cc.test(c)&&(e=t.width,m=t.minWidth,j=t.maxWidth,t.minWidth=t.maxWidth=t.width=f,f=d.width,t.width=e,t.minWidth=m,t.maxWidth=j)),void 0!==f?f+"":f
}function B(b,c){
return{
get:function(){
return b()?void delete this.get:(this.get=c).apply(this,arguments)
}
}
}function G(b){
var c=r.cssProps[b];
if(!c){
var c=r.cssProps,d;
a:if(d=b,!(d in dc)){
for(var e=d[0].toUpperCase()+d.slice(1),m=ec.length;
m--;
)if(d=ec[m]+e,d in dc)break a;
d=void 0
}c=c[b]=d||b
}return c
}
function I(b,c,d){
return(b=ob.exec(c))?Math.max(0,b[2]-(d||0))+(b[3]||"px"):c
}function V(b,c,d,e,m){
var j=0;
for(c=d===(e?"border":"content")?4:"width"===c?1:0;
4>c;
c+=2)"margin"===d&&(j+=r.css(b,d+Ua[c],!0,m)),e?("content"===d&&(j-=r.css(b,"padding"+Ua[c],!0,m)),"margin"!==d&&(j-=r.css(b,"border"+Ua[c]+"Width",!0,m))):(j+=r.css(b,"padding"+Ua[c],!0,m),"padding"!==d&&(j+=r.css(b,"border"+Ua[c]+"Width",!0,m)));
return j
}function ga(b,c,d){
var e,m=Db(b),j=q(b,c,m),f="border-box"===r.css(b,"boxSizing",
!1,m);
return Sb.test(j)?j:(e=f&&(ia.boxSizingReliable()||j===b.style[c]),"auto"===j&&(j=b["offset"+c[0].toUpperCase()+c.slice(1)]),j=parseFloat(j)||0,j+V(b,c,d||(f?"border":"content"),e,m)+"px")
}function X(b,c,d,e,j){
return new X.prototype.init(b,c,d,e,j)
}function m(){
Eb&&(!1===K.hidden&&b.requestAnimationFrame?b.requestAnimationFrame(m):b.setTimeout(m,r.fx.interval),r.fx.tick())
}function u(){
return b.setTimeout(function(){
db=void 0
}),db=r.now()
}function S(b,c){
var d,e=0,j={
height:b
};
for(c=c?1:0;
4>
e;
e+=2-c)d=Ua[e],j["margin"+d]=j["padding"+d]=b;
return c&&(j.opacity=j.width=b),j
}function t(b,c,d){
for(var e,j=(W.tweeners[c]||[]).concat(W.tweeners["*"]),m=0,f=j.length;
m<f;
m++)if(e=j[m].call(d,c,b))return e
}function W(b,c,d){
var e,j,m=0,f=W.prefilters.length,C=r.Deferred().always(function(){
delete g.elem
}),g=function(){
if(j)return!1;
for(var c=db||u(),c=Math.max(0,q.startTime+q.duration-c),d=1-(c/q.duration||0),e=0,m=q.tweens.length;
e<m;
e++)q.tweens[e].run(d);
return C.notifyWith(b,[q,d,c]),1>d&&
m?c:(m||C.notifyWith(b,[q,1,0]),C.resolveWith(b,[q]),!1)
},q=C.promise({
elem:b,props:r.extend({

},c),opts:r.extend(!0,{
specialEasing:{

},easing:r.easing._default
},d),originalProperties:c,originalOptions:d,startTime:db||u(),duration:d.duration,tweens:[],createTween:function(c,d){
var e=r.Tween(b,q.opts,c,d,q.opts.specialEasing[c]||q.opts.easing);
return q.tweens.push(e),e
},stop:function(c){
var d=0,e=c?q.tweens.length:0;
if(j)return this;
for(j=!0;
d<e;
d++)q.tweens[d].run(1);
return c?(C.notifyWith(b,[q,1,0]),
C.resolveWith(b,[q,c])):C.rejectWith(b,[q,c]),this
}
});
c=q.props;
d=q.opts.specialEasing;
var n,H,l,z;
for(e in c)if(n=r.camelCase(e),H=d[n],l=c[e],Array.isArray(l)&&(H=l[1],l=c[e]=l[0]),e!==n&&(c[n]=l,delete c[e]),z=r.cssHooks[n],z&&"expand"in z)for(e in l=z.expand(l),delete c[n],l)e in c||(c[e]=l[e],d[e]=H);
else d[n]=H;
for(;
m<f;
m++)if(e=W.prefilters[m].call(q,b,c,q.opts))return r.isFunction(e.stop)&&(r._queueHooks(q.elem,q.opts.queue).stop=r.proxy(e.stop,e)),e;
return r.map(c,t,q),r.isFunction(q.opts.start)&&
q.opts.start.call(b,q),q.progress(q.opts.progress).done(q.opts.done,q.opts.complete).fail(q.opts.fail).always(q.opts.always),r.fx.timer(r.extend(g,{
elem:b,anim:q,queue:q.opts.queue
})),q
}function oa(b){
return(b.match(wa)||[]).join(" ")
}function ka(b){
return b.getAttribute&&b.getAttribute("class")||""
}function C(b,c,d,e){
var j;
if(Array.isArray(c))r.each(c,function(c,j){
d||Qc.test(b)?e(b,j):C(b+"["+("object"==typeof j&&null!=j?c:"")+"]",j,d,e)
});
else if(d||"object"!==r.type(c))e(b,c);
else for(j in c)C(b+
"["+j+"]",c[j],d,e)
}function H(b){
return function(c,d){
"string"!=typeof c&&(d=c,c="*");
var e,j=0,m=c.toLowerCase().match(wa)||[];
if(r.isFunction(d))for(;
e=m[j++];
)"+"===e[0]?(e=e.slice(1)||"*",(b[e]=b[e]||[]).unshift(d)):(b[e]=b[e]||[]).push(d)
}
}function U(b,c,d,e){
function j(t){
var C;
return m[t]=!0,r.each(b[t]||[],function(b,ra){
var t=ra(c,d,e);
return"string"!=typeof t||f||m[t]?f?!(C=t):void 0:(c.dataTypes.unshift(t),j(t),!1)
}),C
}var m={

},f=b===Tb;
return j(c.dataTypes[0])||!m["*"]&&j("*")
}function da(b,
c){
var d,e,j=r.ajaxSettings.flatOptions||{

};
for(d in c)void 0!==c[d]&&((j[d]?b:e||(e={

}))[d]=c[d]);
return e&&r.extend(!0,b,e),b
}var M=[],K=b.document,Fb=Object.getPrototypeOf,Aa=M.slice,cb=M.concat,eb=M.push,La=M.indexOf,Ma={

},fb=Ma.toString,Na=Ma.hasOwnProperty,pb=Na.toString,qb=pb.call(Object),ia={

},r=function(b,c){
return new r.fn.init(b,c)
},rb=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,Gb=/^-ms-/,Hb=/-([a-z])/g,sb=function(b,c){
return c.toUpperCase()
};
r.fn=r.prototype={
jquery:"3.2.1",constructor:r,length:0,
toArray:function(){
return Aa.call(this)
},get:function(b){
return null==b?Aa.call(this):0>b?this[b+this.length]:this[b]
},pushStack:function(b){
b=r.merge(this.constructor(),b);
return b.prevObject=this,b
},each:function(b){
return r.each(this,b)
},map:function(b){
return this.pushStack(r.map(this,function(c,d){
return b.call(c,d,c)
}))
},slice:function(){
return this.pushStack(Aa.apply(this,arguments))
},first:function(){
return this.eq(0)
},last:function(){
return this.eq(-1)
},eq:function(b){
var c=this.length;
b=
+b+(0>b?c:0);
return this.pushStack(0<=b&&b<c?[this[b]]:[])
},end:function(){
return this.prevObject||this.constructor()
},push:eb,sort:M.sort,splice:M.splice
};
r.extend=r.fn.extend=function(){
var b,c,d,e,j,m,f=arguments[0]||{

},t=1,C=arguments.length,g=!1;
"boolean"==typeof f&&(g=f,f=arguments[t]||{

},t++);
"object"==typeof f||r.isFunction(f)||(f={

});
for(t===C&&(f=this,t--);
t<C;
t++)if(null!=(b=arguments[t]))for(c in b)d=f[c],e=b[c],f!==e&&(g&&e&&(r.isPlainObject(e)||(j=Array.isArray(e)))?(j?(j=!1,m=d&&Array.isArray(d)?
d:[]):m=d&&r.isPlainObject(d)?d:{

},f[c]=r.extend(g,m,e)):void 0!==e&&(f[c]=e));
return f
};
r.extend({
expando:"jQuery"+("3.2.1"+Math.random()).replace(/\D/g,""),isReady:!0,error:function(b){
throw Error(b);

},noop:function(){

},isFunction:function(b){
return"function"===r.type(b)
},isWindow:function(b){
return null!=b&&b===b.window
},isNumeric:function(b){
var c=r.type(b);
return("number"===c||"string"===c)&&!isNaN(b-parseFloat(b))
},isPlainObject:function(b){
var c,d;
return!(!b||"[object Object]"!==fb.call(b))&&
(!(c=Fb(b))||(d=Na.call(c,"constructor")&&c.constructor,"function"==typeof d&&pb.call(d)===qb))
},isEmptyObject:function(b){
for(var c in b)return!1;
return!0
},type:function(b){
return null==b?b+"":"object"==typeof b||"function"==typeof b?Ma[fb.call(b)]||"object":typeof b
},globalEval:function(b){
d(b)
},camelCase:function(b){
return b.replace(Gb,"ms-").replace(Hb,sb)
},each:function(b,c){
var d,j=0;
if(e(b))for(d=b.length;
j<d&&!1!==c.call(b[j],j,b[j]);
j++);
else for(j in b)if(!1===c.call(b[j],j,b[j]))break;

return b
},trim:function(b){
return null==b?"":(b+"").replace(rb,"")
},makeArray:function(b,c){
var d=c||[];
return null!=b&&(e(Object(b))?r.merge(d,"string"==typeof b?[b]:b):eb.call(d,b)),d
},inArray:function(b,c,d){
return null==c?-1:La.call(c,b,d)
},merge:function(b,c){
for(var d=+c.length,e=0,j=b.length;
e<d;
e++)b[j++]=c[e];
return b.length=j,b
},grep:function(b,c,d){
for(var e=[],j=0,m=b.length,f=!d;
j<m;
j++)d=!c(b[j],j),d!==f&&e.push(b[j]);
return e
},map:function(b,c,d){
var j,m,f=0,t=[];
if(e(b))for(j=b.length;
f<
j;
f++)m=c(b[f],f,d),null!=m&&t.push(m);
else for(f in b)m=c(b[f],f,d),null!=m&&t.push(m);
return cb.apply([],t)
},guid:1,proxy:function(b,c){
var d,e,j;
if("string"==typeof c&&(d=b[c],c=b,b=d),r.isFunction(b))return e=Aa.call(arguments,2),j=function(){
return b.apply(c||this,e.concat(Aa.call(arguments)))
},j.guid=b.guid=b.guid||r.guid++,j
},now:Date.now,support:ia
});
"function"==typeof Symbol&&(r.fn[Symbol.iterator]=M[Symbol.iterator]);
r.each("Boolean Number String Function Array Date RegExp Object Error Symbol".split(" "),
function(b,c){
Ma["[object "+c+"]"]=c.toLowerCase()
});
var Ba,gb=b,ha=function(b,c,d,e){
var j,m,f,t,C,g=c&&c.ownerDocument,q=c?c.nodeType:9;
if(d=d||[],"string"!=typeof b||!b||1!==q&&9!==q&&11!==q)return d;
if(!e&&((c?c.ownerDocument||c:xa)!==ea&&ya(c),c=c||ea,pa)){
if(11!==q&&(t=Rc.exec(b)))if(j=t[1])if(9===q){
if(!(m=c.getElementById(j)))return d;
if(m.id===j)return d.push(m),d
}else{
if(g&&(m=g.getElementById(j))&&tb(c,m)&&m.id===j)return d.push(m),d
}else{
if(t[2])return Oa.apply(d,c.getElementsByTagName(b)),
d;
if((j=t[3])&&ja.getElementsByClassName&&c.getElementsByClassName)return Oa.apply(d,c.getElementsByClassName(j)),d
}if(ja.qsa&&!Ib[b+" "]&&(!ma||!ma.test(b))){
if(1!==q)g=c,C=b;
else if("object"!==c.nodeName.toLowerCase()){
(f=c.getAttribute("id"))?f=f.replace(fc,gc):c.setAttribute("id",f=la);
m=Pa(b);
for(j=m.length;
j--;
)m[j]="#"+f+" "+Va(m[j]);
C=m.join(",");
g=Ub.test(b)&&hb(c.parentNode)||c
}if(C)try{
return Oa.apply(d,g.querySelectorAll(C)),d
}catch(u){

}finally{
f===la&&c.removeAttribute("id")
}
}
}return ib(b.replace(Jb,
"$1"),c,d,e)
},jb=function(){
function b(d,e){
return c.push(d+" ")>ca.cacheLength&&delete b[c.shift()],b[d+" "]=e
}var c=[];
return b
},sa=function(b){
return b[la]=!0,b
},ua=function(b){
var c=ea.createElement("fieldset");
try{
return!!b(c)
}catch(d){
return!1
}finally{
c.parentNode&&c.parentNode.removeChild(c)
}
},kb=function(b,c){
for(var d=b.split("|"),e=d.length;
e--;
)ca.attrHandle[d[e]]=c
},ub=function(b,c){
var d=c&&b,e=d&&1===b.nodeType&&1===c.nodeType&&b.sourceIndex-c.sourceIndex;
if(e)return e;
if(d)for(;
d=d.nextSibling;
)if(d===
c)return-1;
return b?1:-1
},vb=function(b){
return function(c){
return"input"===c.nodeName.toLowerCase()&&c.type===b
}
},Kb=function(b){
return function(c){
var d=c.nodeName.toLowerCase();
return("input"===d||"button"===d)&&c.type===b
}
},wb=function(b){
return function(c){
return"form"in c?c.parentNode&&!1===c.disabled?"label"in c?"label"in c.parentNode?c.parentNode.disabled===b:c.disabled===b:c.isDisabled===b||c.isDisabled!==!b&&Sc(c)===b:c.disabled===b:"label"in c&&c.disabled===b
}
},Ea=function(b){
return sa(function(c){
return c=
+c,sa(function(d,e){
for(var j,m=b([],d.length,c),f=m.length;
f--;
)d[j=m[f]]&&(d[j]=!(e[j]=d[j]))
})
})
},hb=function(b){
return b&&"undefined"!=typeof b.getElementsByTagName&&b
},xb=function(){

},Va=function(b){
for(var c=0,d=b.length,e="";
c<d;
c++)e+=b[c].value;
return e
},Wa=function(b,c,d){
var e=c.dir,j=c.next,m=j||e,f=d&&"parentNode"===m,t=Tc++;
return c.first?function(c,d,j){
for(;
c=c[e];
)if(1===c.nodeType||f)return b(c,d,j);
return!1
}:function(c,d,C){
var g,q,u,na=[Fa,t];
if(C)for(;
c=c[e];
){
if((1===c.nodeType||
f)&&b(c,d,C))return!0
}else for(;
c=c[e];
)if(1===c.nodeType||f)if(u=c[la]||(c[la]={

}),q=u[c.uniqueID]||(u[c.uniqueID]={

}),j&&j===c.nodeName.toLowerCase())c=c[e]||c;
else{
if((g=q[m])&&g[0]===Fa&&g[1]===t)return na[2]=g[2];
if(q[m]=na,na[2]=b(c,d,C))return!0
}return!1
}
},Xa=function(b){
return 1<b.length?function(c,d,e){
for(var j=b.length;
j--;
)if(!b[j](c,d,e))return!1;
return!0
}:b[0]
},Qa=function(b,c,d,e,j){
for(var m,f=[],t=0,C=b.length,g=null!=c;
t<C;
t++)(m=b[t])&&(d&&!d(m,e,j)||(f.push(m),g&&c.push(t)));
return f
},
Ya=function(b,c,d,e,j,m){
return e&&!e[la]&&(e=Ya(e)),j&&!j[la]&&(j=Ya(j,m)),sa(function(m,f,t,C){
var g,q,u=[],n=[],H=f.length,W;
if(!(W=m)){
W=c||"*";
for(var l=t.nodeType?[t]:t,r=[],z=0,B=l.length;
z<B;
z++)ha(W,l[z],r);
W=r
}W=!b||!m&&c?W:Qa(W,u,b,t,C);
l=d?j||(m?b:H||e)?[]:f:W;
if(d&&d(W,l,t,C),e){
g=Qa(l,n);
e(g,[],t,C);
for(t=g.length;
t--;
)(q=g[t])&&(l[n[t]]=!(W[n[t]]=q))
}if(m){
if(j||b){
if(j){
g=[];
for(t=l.length;
t--;
)(q=l[t])&&g.push(W[t]=q);
j(null,l=[],g,C)
}for(t=l.length;
t--;
)(q=l[t])&&-1<(g=j?Za(m,q):
u[t])&&(m[g]=!(f[g]=q))
}
}else l=Qa(l===f?l.splice(H,l.length):l),j?j(null,f,l,C):Oa.apply(f,l)
})
},$a=function(b){
var c,d,e,j=b.length,m=ca.relative[b[0].type];
d=m||ca.relative[" "];
for(var f=m?1:0,t=Wa(function(b){
return b===c
},d,!0),C=Wa(function(b){
return-1<Za(c,b)
},d,!0),g=[function(b,d,e){
b=!m&&(e||d!==Ra)||((c=d).nodeType?t(b,d,e):C(b,d,e));
return c=null,b
}];
f<j;
f++)if(d=ca.relative[b[f].type])g=[Wa(Xa(g),d)];
else{
if(d=ca.filter[b[f].type].apply(null,b[f].matches),d[la]){
for(e=++f;
e<j&&!ca.relative[b[e].type];
e++);

return Ya(1<f&&Xa(g),1<f&&Va(b.slice(0,f-1).concat({
value:" "===b[f-2].type?"*":""
})).replace(Jb,"$1"),d,f<e&&$a(b.slice(f,e)),e<j&&$a(b=b.slice(e)),e<j&&Va(b))
}g.push(d)
}return Xa(g)
},Ga,ja,ca,Sa,lb,Pa,ab,ib,Ra,za,Ha,ya,ea,qa,pa,ma,Ca,Ta,tb,la="sizzle"+1*new Date,xa=gb.document,Fa=0,Tc=0,hc=jb(),ic=jb(),Ib=jb(),Vb=function(b,c){
return b===c&&(Ha=!0),0
},Uc={

}.hasOwnProperty,bb=[],Vc=bb.pop,Wc=bb.push,Oa=bb.push,jc=bb.slice,Za=function(b,c){
for(var d=0,e=b.length;
d<e;
d++)if(b[d]===c)return d;
return-1
},
Xc=/[\x20\t\r\n\f]+/g,Jb=/^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,Yc=/^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,Zc=/^[\x20\t\r\n\f]*([>+~]|[\x20\t\r\n\f])[\x20\t\r\n\f]*/,$c=/=[\x20\t\r\n\f]*([^\]'"]*?)[\x20\t\r\n\f]*\]/g,ad=RegExp(":((?:\\\\.|[\\w-]|[^\x00-\\xa0])+)(?:\\((('((?:\\\\.|[^\\\\'])*)'|\"((?:\\\\.|[^\\\\\"])*)\")|((?:\\\\.|[^\\\\()[\\]]|\\[[\\x20\\t\\r\\n\\f]*((?:\\\\.|[\\w-]|[^\x00-\\xa0])+)(?:[\\x20\\t\\r\\n\\f]*([*^$|!~]?=)[\\x20\\t\\r\\n\\f]*(?:'((?:\\\\.|[^\\\\'])*)'|\"((?:\\\\.|[^\\\\\"])*)\"|((?:\\\\.|[\\w-]|[^\x00-\\xa0])+))|)[\\x20\\t\\r\\n\\f]*\\])*)|.*)\\)|)"),
bd=/^(?:\\.|[\w-]|[^\x00-\xa0])+$/,Lb={
ID:/^#((?:\\.|[\w-]|[^\x00-\xa0])+)/,CLASS:/^\.((?:\\.|[\w-]|[^\x00-\xa0])+)/,TAG:/^((?:\\.|[\w-]|[^\x00-\xa0])+|[*])/,ATTR:RegExp("^\\[[\\x20\\t\\r\\n\\f]*((?:\\\\.|[\\w-]|[^\x00-\\xa0])+)(?:[\\x20\\t\\r\\n\\f]*([*^$|!~]?=)[\\x20\\t\\r\\n\\f]*(?:'((?:\\\\.|[^\\\\'])*)'|\"((?:\\\\.|[^\\\\\"])*)\"|((?:\\\\.|[\\w-]|[^\x00-\\xa0])+))|)[\\x20\\t\\r\\n\\f]*\\]"),PSEUDO:RegExp("^:((?:\\\\.|[\\w-]|[^\x00-\\xa0])+)(?:\\((('((?:\\\\.|[^\\\\'])*)'|\"((?:\\\\.|[^\\\\\"])*)\")|((?:\\\\.|[^\\\\()[\\]]|\\[[\\x20\\t\\r\\n\\f]*((?:\\\\.|[\\w-]|[^\x00-\\xa0])+)(?:[\\x20\\t\\r\\n\\f]*([*^$|!~]?=)[\\x20\\t\\r\\n\\f]*(?:'((?:\\\\.|[^\\\\'])*)'|\"((?:\\\\.|[^\\\\\"])*)\"|((?:\\\\.|[\\w-]|[^\x00-\\xa0])+))|)[\\x20\\t\\r\\n\\f]*\\])*)|.*)\\)|)"),
CHILD:RegExp("^:(only|first|last|nth|nth-last)-(child|of-type)(?:\\([\\x20\\t\\r\\n\\f]*(even|odd|(([+-]|)(\\d*)n|)[\\x20\\t\\r\\n\\f]*(?:([+-]|)[\\x20\\t\\r\\n\\f]*(\\d+)|))[\\x20\\t\\r\\n\\f]*\\)|)","i"),bool:RegExp("^(?:checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)$","i"),needsContext:RegExp("^[\\x20\\t\\r\\n\\f]*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\\([\\x20\\t\\r\\n\\f]*((?:-\\d)?\\d*)[\\x20\\t\\r\\n\\f]*\\)|)(?=[^-]|$)",
"i")
},cd=/^(?:input|select|textarea|button)$/i,dd=/^h\d$/i,yb=/^[^{
]+\{
\s*\[native \w/,Rc=/^(?:#([\w-]+)|(\w+)|\.([\w-]+))$/,Ub=/[+~]/,Ia=/\\([\da-f]{
1,6
}[\x20\t\r\n\f]?|([\x20\t\r\n\f])|.)/ig,Ja=function(b,c,d){
b="0x"+c-65536;
return b!==b||d?c:0>b?String.fromCharCode(b+65536):String.fromCharCode(b>>10|55296,1023&b|56320)
},fc=/([\0-\x1f\x7f]|^-?\d)|^-$|[^\0-\x1f\x7f-\uFFFF\w-]/g,gc=function(b,c){
return c?"\x00"===b?"\ufffd":b.slice(0,-1)+"\\"+b.charCodeAt(b.length-1).toString(16)+" ":"\\"+b
},kc=function(){
ya()
},
Sc=Wa(function(b){
return!0===b.disabled&&("form"in b||"label"in b)
},{
dir:"parentNode",next:"legend"
});
try{
Oa.apply(bb=jc.call(xa.childNodes),xa.childNodes),bb[xa.childNodes.length].nodeType
}catch(Gd){
Oa={
apply:bb.length?function(b,c){
Wc.apply(b,jc.call(c))
}:function(b,c){
for(var d=b.length,e=0;
b[d++]=c[e++];
);
b.length=d-1
}
}
}ja=ha.support={

};
lb=ha.isXML=function(b){
b=b&&(b.ownerDocument||b).documentElement;
return!!b&&"HTML"!==b.nodeName
};
ya=ha.setDocument=function(b){
var c,d;
b=b?b.ownerDocument||b:
xa;
return b!==ea&&9===b.nodeType&&b.documentElement?(ea=b,qa=ea.documentElement,pa=!lb(ea),xa!==ea&&(d=ea.defaultView)&&d.top!==d&&(d.addEventListener?d.addEventListener("unload",kc,!1):d.attachEvent&&d.attachEvent("onunload",kc)),ja.attributes=ua(function(b){
return b.className="i",!b.getAttribute("className")
}),ja.getElementsByTagName=ua(function(b){
return b.appendChild(ea.createComment("")),!b.getElementsByTagName("*").length
}),ja.getElementsByClassName=yb.test(ea.getElementsByClassName),ja.getById=
ua(function(b){
return qa.appendChild(b).id=la,!ea.getElementsByName||!ea.getElementsByName(la).length
}),ja.getById?(ca.filter.ID=function(b){
var c=b.replace(Ia,Ja);
return function(b){
return b.getAttribute("id")===c
}
},ca.find.ID=function(b,c){
if("undefined"!=typeof c.getElementById&&pa){
var d=c.getElementById(b);
return d?[d]:[]
}
}):(ca.filter.ID=function(b){
var c=b.replace(Ia,Ja);
return function(b){
return(b="undefined"!=typeof b.getAttributeNode&&b.getAttributeNode("id"))&&b.value===c
}
},ca.find.ID=
function(b,c){
if("undefined"!=typeof c.getElementById&&pa){
var d,e,j,m=c.getElementById(b);
if(m){
if(d=m.getAttributeNode("id"),d&&d.value===b)return[m];
j=c.getElementsByName(b);
for(e=0;
m=j[e++];
)if(d=m.getAttributeNode("id"),d&&d.value===b)return[m]
}return[]
}
}),ca.find.TAG=ja.getElementsByTagName?function(b,c){
return"undefined"!=typeof c.getElementsByTagName?c.getElementsByTagName(b):ja.qsa?c.querySelectorAll(b):void 0
}:function(b,c){
var d,e=[],j=0,m=c.getElementsByTagName(b);
if("*"===b){
for(;
d=m[j++];
)1===
d.nodeType&&e.push(d);
return e
}return m
},ca.find.CLASS=ja.getElementsByClassName&&function(b,c){
if("undefined"!=typeof c.getElementsByClassName&&pa)return c.getElementsByClassName(b)
},Ca=[],ma=[],(ja.qsa=yb.test(ea.querySelectorAll))&&(ua(function(b){
qa.appendChild(b).innerHTML="<a id='"+la+"'></a><select id='"+la+"-\r\\' msallowcapture=''><option selected=''></option></select>";
b.querySelectorAll("[msallowcapture^='']").length&&ma.push("[*^$]=[\\x20\\t\\r\\n\\f]*(?:''|\"\")");
b.querySelectorAll("[selected]").length||
ma.push("\\[[\\x20\\t\\r\\n\\f]*(?:value|checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)");
b.querySelectorAll("[id~="+la+"-]").length||ma.push("~=");
b.querySelectorAll(":checked").length||ma.push(":checked");
b.querySelectorAll("a#"+la+"+*").length||ma.push(".#.+[+~]")
}),ua(function(b){
b.innerHTML="<a href='' disabled='disabled'></a><select disabled='disabled'><option/></select>";
var c=ea.createElement("input");
c.setAttribute("type",
"hidden");
b.appendChild(c).setAttribute("name","D");
b.querySelectorAll("[name=d]").length&&ma.push("name[\\x20\\t\\r\\n\\f]*[*^$|!~]?=");
2!==b.querySelectorAll(":enabled").length&&ma.push(":enabled",":disabled");
qa.appendChild(b).disabled=!0;
2!==b.querySelectorAll(":disabled").length&&ma.push(":enabled",":disabled");
b.querySelectorAll("*,:x");
ma.push(",.*:")
})),(ja.matchesSelector=yb.test(Ta=qa.matches||qa.webkitMatchesSelector||qa.mozMatchesSelector||qa.oMatchesSelector||qa.msMatchesSelector))&&
ua(function(b){
ja.disconnectedMatch=Ta.call(b,"*");
Ta.call(b,"[s!='']:x");
Ca.push("!=",":((?:\\\\.|[\\w-]|[^\x00-\\xa0])+)(?:\\((('((?:\\\\.|[^\\\\'])*)'|\"((?:\\\\.|[^\\\\\"])*)\")|((?:\\\\.|[^\\\\()[\\]]|\\[[\\x20\\t\\r\\n\\f]*((?:\\\\.|[\\w-]|[^\x00-\\xa0])+)(?:[\\x20\\t\\r\\n\\f]*([*^$|!~]?=)[\\x20\\t\\r\\n\\f]*(?:'((?:\\\\.|[^\\\\'])*)'|\"((?:\\\\.|[^\\\\\"])*)\"|((?:\\\\.|[\\w-]|[^\x00-\\xa0])+))|)[\\x20\\t\\r\\n\\f]*\\])*)|.*)\\)|)")
}),ma=ma.length&&RegExp(ma.join("|")),Ca=Ca.length&&RegExp(Ca.join("|")),
c=yb.test(qa.compareDocumentPosition),tb=c||yb.test(qa.contains)?function(b,c){
var d=9===b.nodeType?b.documentElement:b,e=c&&c.parentNode;
return b===e||!(!e||1!==e.nodeType||!(d.contains?d.contains(e):b.compareDocumentPosition&&16&b.compareDocumentPosition(e)))
}:function(b,c){
if(c)for(;
c=c.parentNode;
)if(c===b)return!0;
return!1
},Vb=c?function(b,c){
if(b===c)return Ha=!0,0;
var d=!b.compareDocumentPosition-!c.compareDocumentPosition;
return d?d:(d=(b.ownerDocument||b)===(c.ownerDocument||c)?b.compareDocumentPosition(c):
1,1&d||!ja.sortDetached&&c.compareDocumentPosition(b)===d?b===ea||b.ownerDocument===xa&&tb(xa,b)?-1:c===ea||c.ownerDocument===xa&&tb(xa,c)?1:za?Za(za,b)-Za(za,c):0:4&d?-1:1)
}:function(b,c){
if(b===c)return Ha=!0,0;
var d,e=0;
d=b.parentNode;
var j=c.parentNode,m=[b],ra=[c];
if(!d||!j)return b===ea?-1:c===ea?1:d?-1:j?1:za?Za(za,b)-Za(za,c):0;
if(d===j)return ub(b,c);
for(d=b;
d=d.parentNode;
)m.unshift(d);
for(d=c;
d=d.parentNode;
)ra.unshift(d);
for(;
m[e]===ra[e];
)e++;
return e?ub(m[e],ra[e]):m[e]===xa?-1:ra[e]===
xa?1:0
},ea):ea
};
ha.matches=function(b,c){
return ha(b,null,null,c)
};
ha.matchesSelector=function(b,c){
if((b.ownerDocument||b)!==ea&&ya(b),c=c.replace($c,"='$1']"),ja.matchesSelector&&pa&&!Ib[c+" "]&&(!Ca||!Ca.test(c))&&(!ma||!ma.test(c)))try{
var d=Ta.call(b,c);
if(d||ja.disconnectedMatch||b.document&&11!==b.document.nodeType)return d
}catch(e){

}return 0<ha(c,ea,null,[b]).length
};
ha.contains=function(b,c){
return(b.ownerDocument||b)!==ea&&ya(b),tb(b,c)
};
ha.attr=function(b,c){
(b.ownerDocument||b)!==ea&&
ya(b);
var d=ca.attrHandle[c.toLowerCase()],d=d&&Uc.call(ca.attrHandle,c.toLowerCase())?d(b,c,!pa):void 0;
return void 0!==d?d:ja.attributes||!pa?b.getAttribute(c):(d=b.getAttributeNode(c))&&d.specified?d.value:null
};
ha.escape=function(b){
return(b+"").replace(fc,gc)
};
ha.error=function(b){
throw Error("Syntax error, unrecognized expression: "+b);

};
ha.uniqueSort=function(b){
var c,d=[],e=0,j=0;
if(Ha=!ja.detectDuplicates,za=!ja.sortStable&&b.slice(0),b.sort(Vb),Ha){
for(;
c=b[j++];
)c===b[j]&&(e=d.push(j));

for(;
e--;
)b.splice(d[e],1)
}return za=null,b
};
Sa=ha.getText=function(b){
var c,d="",e=0;
if(c=b.nodeType)if(1===c||9===c||11===c){
if("string"==typeof b.textContent)return b.textContent;
for(b=b.firstChild;
b;
b=b.nextSibling)d+=Sa(b)
}else{
if(3===c||4===c)return b.nodeValue
}else for(;
c=b[e++];
)d+=Sa(c);
return d
};
ca=ha.selectors={
cacheLength:50,createPseudo:sa,match:Lb,attrHandle:{

},find:{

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
},
preFilter:{
ATTR:function(b){
return b[1]=b[1].replace(Ia,Ja),b[3]=(b[3]||b[4]||b[5]||"").replace(Ia,Ja),"~="===b[2]&&(b[3]=" "+b[3]+" "),b.slice(0,4)
},CHILD:function(b){
return b[1]=b[1].toLowerCase(),"nth"===b[1].slice(0,3)?(b[3]||ha.error(b[0]),b[4]=+(b[4]?b[5]+(b[6]||1):2*("even"===b[3]||"odd"===b[3])),b[5]=+(b[7]+b[8]||"odd"===b[3])):b[3]&&ha.error(b[0]),b
},PSEUDO:function(b){
var c,d=!b[6]&&b[2];
return Lb.CHILD.test(b[0])?null:(b[3]?b[2]=b[4]||b[5]||"":d&&ad.test(d)&&(c=Pa(d,!0))&&(c=d.indexOf(")",
d.length-c)-d.length)&&(b[0]=b[0].slice(0,c),b[2]=d.slice(0,c)),b.slice(0,3))
}
},filter:{
TAG:function(b){
var c=b.replace(Ia,Ja).toLowerCase();
return"*"===b?function(){
return!0
}:function(b){
return b.nodeName&&b.nodeName.toLowerCase()===c
}
},CLASS:function(b){
var c=hc[b+" "];
return c||(c=RegExp("(^|[\\x20\\t\\r\\n\\f])"+b+"([\\x20\\t\\r\\n\\f]|$)"))&&hc(b,function(b){
return c.test("string"==typeof b.className&&b.className||"undefined"!=typeof b.getAttribute&&b.getAttribute("class")||"")
})
},ATTR:function(b,
c,d){
return function(e){
e=ha.attr(e,b);
return null==e?"!="===c:!c||(e+="","="===c?e===d:"!="===c?e!==d:"^="===c?d&&0===e.indexOf(d):"*="===c?d&&-1<e.indexOf(d):"$="===c?d&&e.slice(-d.length)===d:"~="===c?-1<(" "+e.replace(Xc," ")+" ").indexOf(d):"|="===c&&(e===d||e.slice(0,d.length+1)===d+"-"))
}
},CHILD:function(b,c,d,e,j){
var m="nth"!==b.slice(0,3),f="last"!==b.slice(-4),t="of-type"===c;
return 1===e&&0===j?function(b){
return!!b.parentNode
}:function(c,d,C){
var g,q,u,n,na,H;
d=m!==f?"nextSibling":"previousSibling";

var l=c.parentNode,W=t&&c.nodeName.toLowerCase();
C=!C&&!t;
var r=!1;
if(l){
if(m){
for(;
d;
){
for(n=c;
n=n[d];
)if(t?n.nodeName.toLowerCase()===W:1===n.nodeType)return!1;
H=d="only"===b&&!H&&"nextSibling"
}return!0
}if(H=[f?l.firstChild:l.lastChild],f&&C){
n=l;
u=n[la]||(n[la]={

});
q=u[n.uniqueID]||(u[n.uniqueID]={

});
g=q[b]||[];
r=(na=g[0]===Fa&&g[1])&&g[2];
for(n=na&&l.childNodes[na];
n=++na&&n&&n[d]||(r=na=0)||H.pop();
)if(1===n.nodeType&&++r&&n===c){
q[b]=[Fa,na,r];
break
}
}else if(C&&(n=c,u=n[la]||(n[la]={

}),q=u[n.uniqueID]||
(u[n.uniqueID]={

}),g=q[b]||[],na=g[0]===Fa&&g[1],r=na),!1===r)for(;
(n=++na&&n&&n[d]||(r=na=0)||H.pop())&&(!(t?n.nodeName.toLowerCase()===W:1===n.nodeType)||!++r||!(C&&(u=n[la]||(n[la]={

}),q=u[n.uniqueID]||(u[n.uniqueID]={

}),q[b]=[Fa,r]),n===c));
);
return r-=j,r===e||0===r%e&&0<=r/e
}
}
},PSEUDO:function(b,c){
var d,e=ca.pseudos[b]||ca.setFilters[b.toLowerCase()]||ha.error("unsupported pseudo: "+b);
return e[la]?e(c):1<e.length?(d=[b,b,"",c],ca.setFilters.hasOwnProperty(b.toLowerCase())?sa(function(b,d){
for(var j,
m=e(b,c),f=m.length;
f--;
)j=Za(b,m[f]),b[j]=!(d[j]=m[f])
}):function(b){
return e(b,0,d)
}):e
}
},pseudos:{
not:sa(function(b){
var c=[],d=[],e=ab(b.replace(Jb,"$1"));
return e[la]?sa(function(b,c,d,j){
var m;
d=e(b,null,j,[]);
for(j=b.length;
j--;
)(m=d[j])&&(b[j]=!(c[j]=m))
}):function(b,j,m){
return c[0]=b,e(c,null,m,d),c[0]=null,!d.pop()
}
}),has:sa(function(b){
return function(c){
return 0<ha(b,c).length
}
}),contains:sa(function(b){
return b=b.replace(Ia,Ja),function(c){
return-1<(c.textContent||c.innerText||Sa(c)).indexOf(b)
}
}),
lang:sa(function(b){
return bd.test(b||"")||ha.error("unsupported lang: "+b),b=b.replace(Ia,Ja).toLowerCase(),function(c){
var d;
do if(d=pa?c.lang:c.getAttribute("xml:lang")||c.getAttribute("lang"))return d=d.toLowerCase(),d===b||0===d.indexOf(b+"-");
while((c=c.parentNode)&&1===c.nodeType);
return!1
}
}),target:function(b){
var c=gb.location&&gb.location.hash;
return c&&c.slice(1)===b.id
},root:function(b){
return b===qa
},focus:function(b){
return b===ea.activeElement&&(!ea.hasFocus||ea.hasFocus())&&!(!b.type&&
!b.href&&!~b.tabIndex)
},enabled:wb(!1),disabled:wb(!0),checked:function(b){
var c=b.nodeName.toLowerCase();
return"input"===c&&!!b.checked||"option"===c&&!!b.selected
},selected:function(b){
return b.parentNode&&b.parentNode.selectedIndex,!0===b.selected
},empty:function(b){
for(b=b.firstChild;
b;
b=b.nextSibling)if(6>b.nodeType)return!1;
return!0
},parent:function(b){
return!ca.pseudos.empty(b)
},header:function(b){
return dd.test(b.nodeName)
},input:function(b){
return cd.test(b.nodeName)
},button:function(b){
var c=
b.nodeName.toLowerCase();
return"input"===c&&"button"===b.type||"button"===c
},text:function(b){
var c;
return"input"===b.nodeName.toLowerCase()&&"text"===b.type&&(null==(c=b.getAttribute("type"))||"text"===c.toLowerCase())
},first:Ea(function(){
return[0]
}),last:Ea(function(b,c){
return[c-1]
}),eq:Ea(function(b,c,d){
return[0>d?d+c:d]
}),even:Ea(function(b,c){
for(var d=0;
d<c;
d+=2)b.push(d);
return b
}),odd:Ea(function(b,c){
for(var d=1;
d<c;
d+=2)b.push(d);
return b
}),lt:Ea(function(b,c,d){
for(c=0>d?d+c:d;
0<=--c;
)b.push(c);

return b
}),gt:Ea(function(b,c,d){
for(d=0>d?d+c:d;
++d<c;
)b.push(d);
return b
})
}
};
ca.pseudos.nth=ca.pseudos.eq;
for(Ga in{
radio:!0,checkbox:!0,file:!0,password:!0,image:!0
})ca.pseudos[Ga]=vb(Ga);
for(Ga in{
submit:!0,reset:!0
})ca.pseudos[Ga]=Kb(Ga);
xb.prototype=ca.filters=ca.pseudos;
ca.setFilters=new xb;
Pa=ha.tokenize=function(b,c){
var d,e,j,m,f,t,g;
if(f=ic[b+" "])return c?0:f.slice(0);
f=b;
t=[];
for(g=ca.preFilter;
f;
){
d&&!(e=Yc.exec(f))||(e&&(f=f.slice(e[0].length)||f),t.push(j=[]));
d=!1;
(e=Zc.exec(f))&&
(d=e.shift(),j.push({
value:d,type:e[0].replace(Jb," ")
}),f=f.slice(d.length));
for(m in ca.filter)!(e=Lb[m].exec(f))||g[m]&&!(e=g[m](e))||(d=e.shift(),j.push({
value:d,type:m,matches:e
}),f=f.slice(d.length));
if(!d)break
}return c?f.length:f?ha.error(b):ic(b,t).slice(0)
};
Ba=(ab=ha.compile=function(b,c){
var d,e=[],j=[],m=Ib[b+" "];
if(!m){
c||(c=Pa(b));
for(d=c.length;
d--;
)m=$a(c[d]),m[la]?e.push(m):j.push(m);
d=Ib;
var f=0<e.length,t=0<j.length,m=function(b,c,d,m,ra){
var g,C,q,u=0,n="0",H=b&&[],l=[],W=Ra,
na=b||t&&ca.find.TAG("*",ra),r=Fa+=null==W?1:Math.random()||0.1,z=na.length;
for(ra&&(Ra=c===ea||c||ra);
n!==z&&null!=(g=na[n]);
n++){
if(t&&g){
C=0;
for(c||g.ownerDocument===ea||(ya(g),d=!pa);
q=j[C++];
)if(q(g,c||ea,d)){
m.push(g);
break
}ra&&(Fa=r)
}f&&((g=!q&&g)&&u--,b&&H.push(g))
}if(u+=n,f&&n!==u){
for(C=0;
q=e[C++];
)q(H,l,c,d);
if(b){
if(0<u)for(;
n--;
)H[n]||l[n]||(l[n]=Vc.call(m));
l=Qa(l)
}Oa.apply(m,l);
ra&&!b&&0<l.length&&1<u+e.length&&ha.uniqueSort(m)
}return ra&&(Fa=r,Ra=W),H
},m=f?sa(m):m,m=d(b,m);
m.selector=
b
}return m
},ib=ha.select=function(b,c,d,e){
var j,m,f,t,g,C="function"==typeof b&&b,q=!e&&Pa(b=C.selector||b);
if(d=d||[],1===q.length){
if(m=q[0]=q[0].slice(0),2<m.length&&"ID"===(f=m[0]).type&&9===c.nodeType&&pa&&ca.relative[m[1].type]){
if(c=(ca.find.ID(f.matches[0].replace(Ia,Ja),c)||[])[0],!c)return d;
C&&(c=c.parentNode);
b=b.slice(m.shift().value.length)
}for(j=Lb.needsContext.test(b)?0:m.length;
j--&&!(f=m[j],ca.relative[t=f.type]);
)if((g=ca.find[t])&&(e=g(f.matches[0].replace(Ia,Ja),Ub.test(m[0].type)&&
hb(c.parentNode)||c))){
if(m.splice(j,1),b=e.length&&Va(m),!b)return Oa.apply(d,e),d;
break
}
}return(C||ab(b,q))(e,c,!pa,d,!c||Ub.test(b)&&hb(c.parentNode)||c),d
},ja.sortStable=la.split("").sort(Vb).join("")===la,ja.detectDuplicates=!!Ha,ya(),ja.sortDetached=ua(function(b){
return 1&b.compareDocumentPosition(ea.createElement("fieldset"))
}),ua(function(b){
return b.innerHTML="<a href='#'></a>","#"===b.firstChild.getAttribute("href")
})||kb("type|href|height|width",function(b,c,d){
if(!d)return b.getAttribute(c,
"type"===c.toLowerCase()?1:2)
}),ja.attributes&&ua(function(b){
return b.innerHTML="<input/>",b.firstChild.setAttribute("value",""),""===b.firstChild.getAttribute("value")
})||kb("value",function(b,c,d){
if(!d&&"input"===b.nodeName.toLowerCase())return b.defaultValue
}),ua(function(b){
return null==b.getAttribute("disabled")
})||kb("checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped",function(b,c,d){
var e;
if(!d)return!0===b[c]?c.toLowerCase():
(e=b.getAttributeNode(c))&&e.specified?e.value:null
}),ha);
r.find=Ba;
r.expr=Ba.selectors;
r.expr[":"]=r.expr.pseudos;
r.uniqueSort=r.unique=Ba.uniqueSort;
r.text=Ba.getText;
r.isXMLDoc=Ba.isXML;
r.contains=Ba.contains;
r.escapeSelector=Ba.escape;
var mb=function(b,c,d){
for(var e=[],j=void 0!==d;
(b=b[c])&&9!==b.nodeType;
)if(1===b.nodeType){
if(j&&r(b).is(d))break;
e.push(b)
}return e
},lc=function(b,c){
for(var d=[];
b;
b=b.nextSibling)1===b.nodeType&&b!==c&&d.push(b);
return d
},mc=r.expr.match.needsContext,nc=/^<([a-z][^\/\0>:\x20\t\r\n\f]*)[\x20\t\r\n\f]*\/?>(?:<\/\1>|)$/i,
Ic=/^.[^:#\[\.,]*$/;
r.filter=function(b,c,d){
var e=c[0];
return d&&(b=":not("+b+")"),1===c.length&&1===e.nodeType?r.find.matchesSelector(e,b)?[e]:[]:r.find.matches(b,r.grep(c,function(b){
return 1===b.nodeType
}))
};
r.fn.extend({
find:function(b){
var c,d,e=this.length,j=this;
if("string"!=typeof b)return this.pushStack(r(b).filter(function(){
for(c=0;
c<e;
c++)if(r.contains(j[c],this))return!0
}));
d=this.pushStack([]);
for(c=0;
c<e;
c++)r.find(b,j[c],d);
return 1<e?r.uniqueSort(d):d
},filter:function(b){
return this.pushStack(g(this,
b||[],!1))
},not:function(b){
return this.pushStack(g(this,b||[],!0))
},is:function(b){
return!!g(this,"string"==typeof b&&mc.test(b)?r(b):b||[],!1).length
}
});
var oc,ed=/^(?:\s*(<[\w\W]+>)[^>]*|#([\w-]+))$/;
(r.fn.init=function(b,c,d){
var e,j;
if(!b)return this;
if(d=d||oc,"string"==typeof b){
if(e="<"===b[0]&&">"===b[b.length-1]&&3<=b.length?[null,b,null]:ed.exec(b),!e||!e[1]&&c)return!c||c.jquery?(c||d).find(b):this.constructor(c).find(b);
if(e[1]){
if(c=c instanceof r?c[0]:c,r.merge(this,r.parseHTML(e[1],
c&&c.nodeType?c.ownerDocument||c:K,!0)),nc.test(e[1])&&r.isPlainObject(c))for(e in c)r.isFunction(this[e])?this[e](c[e]):this.attr(e,c[e]);
return this
}return j=K.getElementById(e[2]),j&&(this[0]=j,this.length=1),this
}return b.nodeType?(this[0]=b,this.length=1,this):r.isFunction(b)?void 0!==d.ready?d.ready(b):b(r):r.makeArray(b,this)
}).prototype=r.fn;
oc=r(K);
var fd=/^(?:parents|prev(?:Until|All))/,gd={
children:!0,contents:!0,next:!0,prev:!0
};
r.fn.extend({
has:function(b){
var c=r(b,this),d=c.length;

return this.filter(function(){
for(var b=0;
b<d;
b++)if(r.contains(this,c[b]))return!0
})
},closest:function(b,c){
var d,e=0,j=this.length,m=[],f="string"!=typeof b&&r(b);
if(!mc.test(b))for(;
e<j;
e++)for(d=this[e];
d&&d!==c;
d=d.parentNode)if(11>d.nodeType&&(f?-1<f.index(d):1===d.nodeType&&r.find.matchesSelector(d,b))){
m.push(d);
break
}return this.pushStack(1<m.length?r.uniqueSort(m):m)
},index:function(b){
return b?"string"==typeof b?La.call(r(b),this[0]):La.call(this,b.jquery?b[0]:b):this[0]&&this[0].parentNode?
this.first().prevAll().length:-1
},add:function(b,c){
return this.pushStack(r.uniqueSort(r.merge(this.get(),r(b,c))))
},addBack:function(b){
return this.add(null==b?this.prevObject:this.prevObject.filter(b))
}
});
r.each({
parent:function(b){
return(b=b.parentNode)&&11!==b.nodeType?b:null
},parents:function(b){
return mb(b,"parentNode")
},parentsUntil:function(b,c,d){
return mb(b,"parentNode",d)
},next:function(b){
return p(b,"nextSibling")
},prev:function(b){
return p(b,"previousSibling")
},nextAll:function(b){
return mb(b,
"nextSibling")
},prevAll:function(b){
return mb(b,"previousSibling")
},nextUntil:function(b,c,d){
return mb(b,"nextSibling",d)
},prevUntil:function(b,c,d){
return mb(b,"previousSibling",d)
},siblings:function(b){
return lc((b.parentNode||{

}).firstChild,b)
},children:function(b){
return lc(b.firstChild)
},contents:function(b){
return f(b,"iframe")?b.contentDocument:(f(b,"template")&&(b=b.content||b),r.merge([],b.childNodes))
}
},function(b,c){
r.fn[b]=function(d,e){
var j=r.map(this,c,d);
return"Until"!==b.slice(-5)&&
(e=d),e&&"string"==typeof e&&(j=r.filter(e,j)),1<this.length&&(gd[b]||r.uniqueSort(j),fd.test(b)&&j.reverse()),this.pushStack(j)
}
});
var wa=/[^\x20\t\r\n\f]+/g;
r.Callbacks=function(b){
var c;
if("string"==typeof b){
var d={

};
c=(r.each(b.match(wa)||[],function(b,c){
d[c]=!0
}),d)
}else c=r.extend({

},b);
b=c;
var e,j,m,f,t=[],g=[],C=-1,q=function(){
f=f||b.once;
for(m=e=!0;
g.length;
C=-1)for(j=g.shift();
++C<t.length;
)!1===t[C].apply(j[0],j[1])&&b.stopOnFalse&&(C=t.length,j=!1);
b.memory||(j=!1);
e=!1;
f&&(t=j?[]:
"")
},u={
add:function(){
return t&&(j&&!e&&(C=t.length-1,g.push(j)),function Oc(c){
r.each(c,function(c,d){
r.isFunction(d)?b.unique&&u.has(d)||t.push(d):d&&d.length&&"string"!==r.type(d)&&Oc(d)
})
}(arguments),j&&!e&&q()),this
},remove:function(){
return r.each(arguments,function(b,c){
for(var d;
-1<(d=r.inArray(c,t,d));
)t.splice(d,1),d<=C&&C--
}),this
},has:function(b){
return b?-1<r.inArray(b,t):0<t.length
},empty:function(){
return t&&(t=[]),this
},disable:function(){
return f=g=[],t=j="",this
},disabled:function(){
return!t
},
lock:function(){
return f=g=[],j||e||(t=j=""),this
},locked:function(){
return!!f
},fireWith:function(b,c){
return f||(c=c||[],c=[b,c.slice?c.slice():c],g.push(c),e||q()),this
},fire:function(){
return u.fireWith(this,arguments),this
},fired:function(){
return!!m
}
};
return u
};
r.extend({
Deferred:function(c){
var d=[["notify","progress",r.Callbacks("memory"),r.Callbacks("memory"),2],["resolve","done",r.Callbacks("once memory"),r.Callbacks("once memory"),0,"resolved"],["reject","fail",r.Callbacks("once memory"),
r.Callbacks("once memory"),1,"rejected"]],e="pending",m={
state:function(){
return e
},always:function(){
return f.done(arguments).fail(arguments),this
},"catch":function(b){
return m.then(null,b)
},pipe:function(){
var b=arguments;
return r.Deferred(function(c){
r.each(d,function(d,e){
var j=r.isFunction(b[e[4]])&&b[e[4]];
f[e[1]](function(){
var b=j&&j.apply(this,arguments);
b&&r.isFunction(b.promise)?b.promise().progress(c.notify).done(c.resolve).fail(c.reject):c[e[0]+"With"](this,j?[b]:arguments)
})
});
b=null
}).promise()
},
then:function(c,e,m){
function f(c,d,e,m){
return function(){
var g=this,C=arguments,q=function(){
var b,q;
if(!(c<t)){
if(b=e.apply(g,C),b===d.promise())throw new TypeError("Thenable self-resolution");
q=b&&("object"==typeof b||"function"==typeof b)&&b.then;
r.isFunction(q)?m?q.call(b,f(t,d,n,m),f(t,d,j,m)):(t++,q.call(b,f(t,d,n,m),f(t,d,j,m),f(t,d,n,d.notifyWith))):(e!==n&&(g=void 0,C=[b]),(m||d.resolveWith)(g,C))
}
},u=m?q:function(){
try{
q()
}catch(b){
r.Deferred.exceptionHook&&r.Deferred.exceptionHook(b,
u.stackTrace),c+1>=t&&(e!==j&&(g=void 0,C=[b]),d.rejectWith(g,C))
}
};
c?u():(r.Deferred.getStackHook&&(u.stackTrace=r.Deferred.getStackHook()),b.setTimeout(u))
}
}var t=0;
return r.Deferred(function(b){
d[0][3].add(f(0,b,r.isFunction(m)?m:n,b.notifyWith));
d[1][3].add(f(0,b,r.isFunction(c)?c:n));
d[2][3].add(f(0,b,r.isFunction(e)?e:j))
}).promise()
},promise:function(b){
return null!=b?r.extend(b,m):m
}
},f={

};
return r.each(d,function(b,c){
var j=c[2],t=c[5];
m[c[1]]=j.add;
t&&j.add(function(){
e=t
},d[3-b][2].disable,
d[0][2].lock);
j.add(c[3].fire);
f[c[0]]=function(){
return f[c[0]+"With"](this===f?void 0:this,arguments),this
};
f[c[0]+"With"]=j.fireWith
}),m.promise(f),c&&c.call(f,f),f
},when:function(b){
var c=arguments.length,d=c,e=Array(d),j=Aa.call(arguments),m=r.Deferred(),f=function(b){
return function(d){
e[b]=this;
j[b]=1<arguments.length?Aa.call(arguments):d;
--c||m.resolveWith(e,j)
}
};
if(1>=c&&(z(b,m.done(f(d)).resolve,m.reject,!c),"pending"===m.state()||r.isFunction(j[d]&&j[d].then)))return m.then();
for(;
d--;
)z(j[d],
f(d),m.reject);
return m.promise()
}
});
var hd=/^(Eval|Internal|Range|Reference|Syntax|Type|URI)Error$/;
r.Deferred.exceptionHook=function(c,d){
b.console&&b.console.warn&&c&&hd.test(c.name)&&b.console.warn("jQuery.Deferred exception: "+c.message,c.stack,d)
};
r.readyException=function(c){
b.setTimeout(function(){
throw c;

})
};
var Wb=r.Deferred();
r.fn.ready=function(b){
return Wb.then(b)["catch"](function(b){
r.readyException(b)
}),this
};
r.extend({
isReady:!1,readyWait:1,ready:function(b){
(!0===b?--r.readyWait:
r.isReady)||(r.isReady=!0,!0!==b&&0<--r.readyWait||Wb.resolveWith(K,[r]))
}
});
r.ready.then=Wb.then;
"complete"===K.readyState||"loading"!==K.readyState&&!K.documentElement.doScroll?b.setTimeout(r.ready):(K.addEventListener("DOMContentLoaded",A),b.addEventListener("load",A));
var Ka=function(b,c,d,e,j,m,f){
var t=0,g=b.length,C=null==d;
if("object"===r.type(d))for(t in j=!0,d)Ka(b,c,t,d[t],!0,m,f);
else if(void 0!==e&&(j=!0,r.isFunction(e)||(f=!0),C&&(f?(c.call(b,e),c=null):(C=c,c=function(b,c,d){
return C.call(r(b),
d)
})),c))for(;
t<g;
t++)c(b[t],d,f?e:e.call(b[t],t,c(b[t],d)));
return j?b:C?c.call(b):g?c(b[0],d):m
},Mb=function(b){
return 1===b.nodeType||9===b.nodeType||!+b.nodeType
};
D.uid=1;
D.prototype={
cache:function(b){
var c=b[this.expando];
return c||(c={

},Mb(b)&&(b.nodeType?b[this.expando]=c:Object.defineProperty(b,this.expando,{
value:c,configurable:!0
}))),c
},set:function(b,c,d){
var e;
b=this.cache(b);
if("string"==typeof c)b[r.camelCase(c)]=d;
else for(e in c)b[r.camelCase(e)]=c[e];
return b
},get:function(b,c){
return void 0===
c?this.cache(b):b[this.expando]&&b[this.expando][r.camelCase(c)]
},access:function(b,c,d){
return void 0===c||c&&"string"==typeof c&&void 0===d?this.get(b,c):(this.set(b,c,d),void 0!==d?d:c)
},remove:function(b,c){
var d,e=b[this.expando];
if(void 0!==e){
if(void 0!==c){
Array.isArray(c)?c=c.map(r.camelCase):(c=r.camelCase(c),c=c in e?[c]:c.match(wa)||[]);
for(d=c.length;
d--;
)delete e[c[d]]
}(void 0===c||r.isEmptyObject(e))&&(b.nodeType?b[this.expando]=void 0:delete b[this.expando])
}
},hasData:function(b){
b=
b[this.expando];
return void 0!==b&&!r.isEmptyObject(b)
}
};
var aa=new D,ta=new D,Kc=/^(?:\{
[\w\W]*\
}|\[[\w\W]*\])$/,Jc=/[A-Z]/g;
r.extend({
hasData:function(b){
return ta.hasData(b)||aa.hasData(b)
},data:function(b,c,d){
return ta.access(b,c,d)
},removeData:function(b,c){
ta.remove(b,c)
},_data:function(b,c,d){
return aa.access(b,c,d)
},_removeData:function(b,c){
aa.remove(b,c)
}
});
r.fn.extend({
data:function(b,c){
var d,e,j,m=this[0],f=m&&m.attributes;
if(void 0===b){
if(this.length&&(j=ta.get(m),1===m.nodeType&&
!aa.get(m,"hasDataAttrs"))){
for(d=f.length;
d--;
)f[d]&&(e=f[d].name,0===e.indexOf("data-")&&(e=r.camelCase(e.slice(5)),E(m,e,j[e])));
aa.set(m,"hasDataAttrs",!0)
}return j
}return"object"==typeof b?this.each(function(){
ta.set(this,b)
}):Ka(this,function(c){
var d;
if(m&&void 0===c){
if((d=ta.get(m,b),void 0!==d)||(d=E(m,b),void 0!==d))return d
}else this.each(function(){
ta.set(this,b,c)
})
},null,c,1<arguments.length,null,!0)
},removeData:function(b){
return this.each(function(){
ta.remove(this,b)
})
}
});
r.extend({
queue:function(b,
c,d){
var e;
if(b)return c=(c||"fx")+"queue",e=aa.get(b,c),d&&(!e||Array.isArray(d)?e=aa.access(b,c,r.makeArray(d)):e.push(d)),e||[]
},dequeue:function(b,c){
c=c||"fx";
var d=r.queue(b,c),e=d.length,j=d.shift(),m=r._queueHooks(b,c),f=function(){
r.dequeue(b,c)
};
"inprogress"===j&&(j=d.shift(),e--);
j&&("fx"===c&&d.unshift("inprogress"),delete m.stop,j.call(b,f,m));
!e&&m&&m.empty.fire()
},_queueHooks:function(b,c){
var d=c+"queueHooks";
return aa.get(b,d)||aa.access(b,d,{
empty:r.Callbacks("once memory").add(function(){
aa.remove(b,
[c+"queue",d])
})
})
}
});
r.fn.extend({
queue:function(b,c){
var d=2;
return"string"!=typeof b&&(c=b,b="fx",d--),arguments.length<d?r.queue(this[0],b):void 0===c?this:this.each(function(){
var d=r.queue(this,b,c);
r._queueHooks(this,b);
"fx"===b&&"inprogress"!==d[0]&&r.dequeue(this,b)
})
},dequeue:function(b){
return this.each(function(){
r.dequeue(this,b)
})
},clearQueue:function(b){
return this.queue(b||"fx",[])
},promise:function(b,c){
var d,e=1,j=r.Deferred(),m=this,f=this.length,t=function(){
--e||j.resolveWith(m,
[m])
};
"string"!=typeof b&&(c=b,b=void 0);
for(b=b||"fx";
f--;
)(d=aa.get(m[f],b+"queueHooks"))&&d.empty&&(e++,d.empty.add(t));
return t(),j.promise(c)
}
});
var pc=/[+-]?(?:\d*\.|)\d+(?:[eE][+-]?\d+|)/.source,ob=RegExp("^(?:([+-])=|)("+pc+")([a-z%]*)$","i"),Ua=["Top","Right","Bottom","Left"],Cb=function(b,c){
return b=c||b,"none"===b.style.display||""===b.style.display&&r.contains(b.ownerDocument,b)&&"none"===r.css(b,"display")
},qc=function(b,c,d,e){
var j,m={

};
for(j in c)m[j]=b.style[j],b.style[j]=c[j];
d=
d.apply(b,e||[]);
for(j in c)b.style[j]=m[j];
return d
},$b={

};
r.fn.extend({
show:function(){
return Q(this,!0)
},hide:function(){
return Q(this)
},toggle:function(b){
return"boolean"==typeof b?b?this.show():this.hide():this.each(function(){
Cb(this)?r(this).show():r(this).hide()
})
}
});
var rc=/^(?:checkbox|radio)$/i,ac=/<([a-z][^\/\0>\x20\t\r\n\f]+)/i,bc=/^$|\/(?:java|ecma)script/i,va={
option:[1,"<select multiple='multiple'>","</select>"],thead:[1,"<table>","</table>"],col:[2,"<table><colgroup>","</colgroup></table>"],
tr:[2,"<table><tbody>","</tbody></table>"],td:[3,"<table><tbody><tr>","</tr></tbody></table>"],_default:[0,"",""]
};
va.optgroup=va.option;
va.tbody=va.tfoot=va.colgroup=va.caption=va.thead;
va.th=va.td;
var Lc=/<|&#?\w+;
/,Nb=K.createDocumentFragment().appendChild(K.createElement("div")),Ob=K.createElement("input");
Ob.setAttribute("type","radio");
Ob.setAttribute("checked","checked");
Ob.setAttribute("name","t");
Nb.appendChild(Ob);
ia.checkClone=Nb.cloneNode(!0).cloneNode(!0).lastChild.checked;
Nb.innerHTML=
"<textarea>x</textarea>";
ia.noCloneChecked=!!Nb.cloneNode(!0).lastChild.defaultValue;
!0;
var Pb=K.documentElement,id=/^key/,jd=/^(?:mouse|pointer|contextmenu|drag|drop)|click/,sc=/^([^.]*)(?:\.(.+)|)/;
r.event={
global:{

},add:function(b,c,d,e,j){
var m,f,t,g,C,q,u,n,H,l;
if(C=aa.get(b)){
d.handler&&(m=d,d=m.handler,j=m.selector);
j&&r.find.matchesSelector(Pb,j);
d.guid||(d.guid=r.guid++);
(g=C.events)||(g=C.events={

});
(f=C.handle)||(f=C.handle=function(c){
return"undefined"!=typeof r&&r.event.triggered!==c.type?
r.event.dispatch.apply(b,arguments):void 0
});
c=(c||"").match(wa)||[""];
for(C=c.length;
C--;
)t=sc.exec(c[C])||[],H=l=t[1],t=(t[2]||"").split(".").sort(),H&&(u=r.event.special[H]||{

},H=(j?u.delegateType:u.bindType)||H,u=r.event.special[H]||{

},q=r.extend({
type:H,origType:l,data:e,handler:d,guid:d.guid,selector:j,needsContext:j&&r.expr.match.needsContext.test(j),namespace:t.join(".")
},m),(n=g[H])||(n=g[H]=[],n.delegateCount=0,u.setup&&!1!==u.setup.call(b,e,t,f)||b.addEventListener&&b.addEventListener(H,
f)),u.add&&(u.add.call(b,q),q.handler.guid||(q.handler.guid=d.guid)),j?n.splice(n.delegateCount++,0,q):n.push(q),r.event.global[H]=!0)
}
},remove:function(b,c,d,e,j){
var m,f,t,g,C,q,u,n,H,l,W,z=aa.hasData(b)&&aa.get(b);
if(z&&(g=z.events)){
c=(c||"").match(wa)||[""];
for(C=c.length;
C--;
)if(t=sc.exec(c[C])||[],H=W=t[1],l=(t[2]||"").split(".").sort(),H){
u=r.event.special[H]||{

};
H=(e?u.delegateType:u.bindType)||H;
n=g[H]||[];
t=t[2]&&RegExp("(^|\\.)"+l.join("\\.(?:.*\\.|)")+"(\\.|$)");
for(f=m=n.length;
m--;
)q=
n[m],!j&&W!==q.origType||d&&d.guid!==q.guid||t&&!t.test(q.namespace)||e&&e!==q.selector&&("**"!==e||!q.selector)||(n.splice(m,1),q.selector&&n.delegateCount--,u.remove&&u.remove.call(b,q));
f&&!n.length&&(u.teardown&&!1!==u.teardown.call(b,l,z.handle)||r.removeEvent(b,H,z.handle),delete g[H])
}else for(H in g)r.event.remove(b,H+c[C],d,e,!0);
r.isEmptyObject(g)&&aa.remove(b,"handle events")
}
},dispatch:function(b){
var c=r.event.fix(b),d,e,j,m,f,t,g=Array(arguments.length);
e=(aa.get(this,"events")||{

})[c.type]||
[];
var C=r.event.special[c.type]||{

};
g[0]=c;
for(d=1;
d<arguments.length;
d++)g[d]=arguments[d];
if(c.delegateTarget=this,!C.preDispatch||!1!==C.preDispatch.call(this,c)){
t=r.event.handlers.call(this,c,e);
for(d=0;
(m=t[d++])&&!c.isPropagationStopped();
){
c.currentTarget=m.elem;
for(e=0;
(f=m.handlers[e++])&&!c.isImmediatePropagationStopped();
)c.rnamespace&&!c.rnamespace.test(f.namespace)||(c.handleObj=f,c.data=f.data,j=((r.event.special[f.origType]||{

}).handle||f.handler).apply(m.elem,g),void 0!==j&&!1===
(c.result=j)&&(c.preventDefault(),c.stopPropagation()))
}return C.postDispatch&&C.postDispatch.call(this,c),c.result
}
},handlers:function(b,c){
var d,e,j,m,f,t=[],g=c.delegateCount,C=b.target;
if(g&&C.nodeType&&!("click"===b.type&&1<=b.button))for(;
C!==this;
C=C.parentNode||this)if(1===C.nodeType&&("click"!==b.type||!0!==C.disabled)){
m=[];
f={

};
for(d=0;
d<g;
d++)e=c[d],j=e.selector+" ",void 0===f[j]&&(f[j]=e.needsContext?-1<r(j,this).index(C):r.find(j,this,null,[C]).length),f[j]&&m.push(e);
m.length&&t.push({
elem:C,
handlers:m
})
}return C=this,g<c.length&&t.push({
elem:C,handlers:c.slice(g)
}),t
},addProp:function(b,c){
Object.defineProperty(r.Event.prototype,b,{
enumerable:!0,configurable:!0,get:r.isFunction(c)?function(){
if(this.originalEvent)return c(this.originalEvent)
}:function(){
if(this.originalEvent)return this.originalEvent[b]
},set:function(c){
Object.defineProperty(this,b,{
enumerable:!0,configurable:!0,writable:!0,value:c
})
}
})
},fix:function(b){
return b[r.expando]?b:new r.Event(b)
},special:{
load:{
noBubble:!0
},
focus:{
trigger:function(){
if(this!==T()&&this.focus)return this.focus(),!1
},delegateType:"focusin"
},blur:{
trigger:function(){
if(this===T()&&this.blur)return this.blur(),!1
},delegateType:"focusout"
},click:{
trigger:function(){
if("checkbox"===this.type&&this.click&&f(this,"input"))return this.click(),!1
},_default:function(b){
return f(b.target,"a")
}
},beforeunload:{
postDispatch:function(b){
void 0!==b.result&&b.originalEvent&&(b.originalEvent.returnValue=b.result)
}
}
}
};
r.removeEvent=function(b,c,d){
b.removeEventListener&&
b.removeEventListener(c,d)
};
r.Event=function(b,c){
return this instanceof r.Event?(b&&b.type?(this.originalEvent=b,this.type=b.type,this.isDefaultPrevented=b.defaultPrevented||void 0===b.defaultPrevented&&!1===b.returnValue?L:R,this.target=b.target&&3===b.target.nodeType?b.target.parentNode:b.target,this.currentTarget=b.currentTarget,this.relatedTarget=b.relatedTarget):this.type=b,c&&r.extend(this,c),this.timeStamp=b&&b.timeStamp||r.now(),void(this[r.expando]=!0)):new r.Event(b,c)
};
r.Event.prototype=
{
constructor:r.Event,isDefaultPrevented:R,isPropagationStopped:R,isImmediatePropagationStopped:R,isSimulated:!1,preventDefault:function(){
var b=this.originalEvent;
this.isDefaultPrevented=L;
b&&!this.isSimulated&&b.preventDefault()
},stopPropagation:function(){
var b=this.originalEvent;
this.isPropagationStopped=L;
b&&!this.isSimulated&&b.stopPropagation()
},stopImmediatePropagation:function(){
var b=this.originalEvent;
this.isImmediatePropagationStopped=L;
b&&!this.isSimulated&&b.stopImmediatePropagation();

this.stopPropagation()
}
};
r.each({
altKey:!0,bubbles:!0,cancelable:!0,changedTouches:!0,ctrlKey:!0,detail:!0,eventPhase:!0,metaKey:!0,pageX:!0,pageY:!0,shiftKey:!0,view:!0,"char":!0,charCode:!0,key:!0,keyCode:!0,button:!0,buttons:!0,clientX:!0,clientY:!0,offsetX:!0,offsetY:!0,pointerId:!0,pointerType:!0,screenX:!0,screenY:!0,targetTouches:!0,toElement:!0,touches:!0,which:function(b){
var c=b.button;
return null==b.which&&id.test(b.type)?null!=b.charCode?b.charCode:b.keyCode:!b.which&&void 0!==c&&jd.test(b.type)?
1&c?1:2&c?3:4&c?2:0:b.which
}
},r.event.addProp);
r.each({
mouseenter:"mouseover",mouseleave:"mouseout",pointerenter:"pointerover",pointerleave:"pointerout"
},function(b,c){
r.event.special[b]={
delegateType:c,bindType:c,handle:function(b){
var d,e=b.relatedTarget,j=b.handleObj;
return e&&(e===this||r.contains(this,e))||(b.type=j.origType,d=j.handler.apply(this,arguments),b.type=c),d
}
}
});
r.fn.extend({
on:function(b,c,d,e){
return Y(this,b,c,d,e)
},one:function(b,c,d,e){
return Y(this,b,c,d,e,1)
},off:function(b,
c,d){
var e,j;
if(b&&b.preventDefault&&b.handleObj)return e=b.handleObj,r(b.delegateTarget).off(e.namespace?e.origType+"."+e.namespace:e.origType,e.selector,e.handler),this;
if("object"==typeof b){
for(j in b)this.off(j,c,b[j]);
return this
}return!1!==c&&"function"!=typeof c||(d=c,c=void 0),!1===d&&(d=R),this.each(function(){
r.event.remove(this,b,d,c)
})
}
});
var kd=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([a-z][^\/\0>\x20\t\r\n\f]*)[^>]*)\/>/gi,ld=/<script|<style|<link/i,Nc=/checked\s*(?:[^=]|=\s*.checked.)/i,
Mc=/^true\/(.*)/,Pc=/^\s*<!(?:\[CDATA\[|--)|(?:\]\]|--)>\s*$/g;
r.extend({
htmlPrefilter:function(b){
return b.replace(kd,"<$1></$2>")
},clone:function(b,c,d){
var e,j,m,f,t=b.cloneNode(!0),C=r.contains(b.ownerDocument,b);
if(!ia.noCloneChecked&&!(1!==b.nodeType&&11!==b.nodeType||r.isXMLDoc(b))){
f=F(t);
m=F(b);
e=0;
for(j=m.length;
e<j;
e++){
var g=m[e],q=f[e],u=q.nodeName.toLowerCase();
"input"===u&&rc.test(g.type)?q.checked=g.checked:"input"!==u&&"textarea"!==u||(q.defaultValue=g.defaultValue)
}
}if(c)if(d){
m=
m||F(b);
f=f||F(t);
e=0;
for(j=m.length;
e<j;
e++)O(m[e],f[e])
}else O(b,t);
return f=F(t,"script"),0<f.length&&s(f,!C&&F(b,"script")),t
},cleanData:function(b){
for(var c,d,e,j=r.event.special,m=0;
void 0!==(d=b[m]);
m++)if(Mb(d)){
if(c=d[aa.expando]){
if(c.events)for(e in c.events)j[e]?r.event.remove(d,e):r.removeEvent(d,e,c.handle);
d[aa.expando]=void 0
}d[ta.expando]&&(d[ta.expando]=void 0)
}
}
});
r.fn.extend({
detach:function(b){
return Z(this,b,!0)
},remove:function(b){
return Z(this,b)
},text:function(b){
return Ka(this,
function(b){
return void 0===b?r.text(this):this.empty().each(function(){
1!==this.nodeType&&11!==this.nodeType&&9!==this.nodeType||(this.textContent=b)
})
},null,b,arguments.length)
},append:function(){
return fa(this,arguments,function(b){
(1===this.nodeType||11===this.nodeType||9===this.nodeType)&&N(this,b).appendChild(b)
})
},prepend:function(){
return fa(this,arguments,function(b){
if(1===this.nodeType||11===this.nodeType||9===this.nodeType){
var c=N(this,b);
c.insertBefore(b,c.firstChild)
}
})
},before:function(){
return fa(this,
arguments,function(b){
this.parentNode&&this.parentNode.insertBefore(b,this)
})
},after:function(){
return fa(this,arguments,function(b){
this.parentNode&&this.parentNode.insertBefore(b,this.nextSibling)
})
},empty:function(){
for(var b,c=0;
null!=(b=this[c]);
c++)1===b.nodeType&&(r.cleanData(F(b,!1)),b.textContent="");
return this
},clone:function(b,c){
return b=null!=b&&b,c=null==c?b:c,this.map(function(){
return r.clone(this,b,c)
})
},html:function(b){
return Ka(this,function(b){
var c=this[0]||{

},d=0,e=this.length;

if(void 0===b&&1===c.nodeType)return c.innerHTML;
if("string"==typeof b&&!ld.test(b)&&!va[(ac.exec(b)||["",""])[1].toLowerCase()]){
b=r.htmlPrefilter(b);
try{
for(;
d<e;
d++)c=this[d]||{

},1===c.nodeType&&(r.cleanData(F(c,!1)),c.innerHTML=b);
c=0
}catch(j){

}
}c&&this.empty().append(b)
},null,b,arguments.length)
},replaceWith:function(){
var b=[];
return fa(this,arguments,function(c){
var d=this.parentNode;
0>r.inArray(this,b)&&(r.cleanData(F(this)),d&&d.replaceChild(c,this))
},b)
}
});
r.each({
appendTo:"append",prependTo:"prepend",
insertBefore:"before",insertAfter:"after",replaceAll:"replaceWith"
},function(b,c){
r.fn[b]=function(b){
for(var d=[],e=r(b),j=e.length-1,m=0;
m<=j;
m++)b=m===j?this:this.clone(!0),r(e[m])[c](b),eb.apply(d,b.get());
return this.pushStack(d)
}
});
var cc=/^margin/,Sb=RegExp("^("+pc+")(?!px)[a-z%]+$","i"),Db=function(c){
var d=c.ownerDocument.defaultView;
return d&&d.opener||(d=b),d.getComputedStyle(c)
},Rb=function(){
if(Da){
Da.style.cssText="box-sizing:border-box;
position:relative;
display:block;
margin:auto;
border:1px;
padding:1px;
top:1%;
width:50%";

Da.innerHTML="";
Pb.appendChild(Qb);
var c=b.getComputedStyle(Da);
tc="1%"!==c.top;
uc="2px"===c.marginLeft;
vc="4px"===c.width;
Da.style.marginRight="50%";
wc="4px"===c.marginRight;
Pb.removeChild(Qb);
Da=null
}
},tc,vc,wc,uc,Qb=K.createElement("div"),Da=K.createElement("div");
Da.style&&(Da.style.backgroundClip="content-box",Da.cloneNode(!0).style.backgroundClip="",ia.clearCloneStyle="content-box"===Da.style.backgroundClip,Qb.style.cssText="border:0;
width:8px;
height:0;
top:0;
left:-9999px;
padding:0;
margin-top:1px;
position:absolute",
Qb.appendChild(Da),r.extend(ia,{
pixelPosition:function(){
return Rb(),tc
},boxSizingReliable:function(){
return Rb(),vc
},pixelMarginRight:function(){
return Rb(),wc
},reliableMarginLeft:function(){
return Rb(),uc
}
}));
!0;
var md=/^(none|table(?!-c[ea]).+)/,xc=/^--/,nd={
position:"absolute",visibility:"hidden",display:"block"
},yc={
letterSpacing:"0",fontWeight:"400"
},ec=["Webkit","Moz","ms"],dc=K.createElement("div").style;
r.extend({
cssHooks:{
opacity:{
get:function(b,c){
if(c){
var d=q(b,"opacity");
return""===
d?"1":d
}
}
}
},cssNumber:{
animationIterationCount:!0,columnCount:!0,fillOpacity:!0,flexGrow:!0,flexShrink:!0,fontWeight:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,widows:!0,zIndex:!0,zoom:!0
},cssProps:{
"float":"cssFloat"
},style:function(b,c,d,e){
if(b&&3!==b.nodeType&&8!==b.nodeType&&b.style){
var j,m,f,t=r.camelCase(c),C=xc.test(c),g=b.style;
return C||(c=G(t)),f=r.cssHooks[c]||r.cssHooks[t],void 0===d?f&&"get"in f&&void 0!==(j=f.get(b,!1,e))?j:g[c]:(m=typeof d,"string"===m&&(j=ob.exec(d))&&j[1]&&
(d=l(b,c,j),m="number"),null!=d&&d===d&&("number"===m&&(d+=j&&j[3]||(r.cssNumber[t]?"":"px")),ia.clearCloneStyle||""!==d||0!==c.indexOf("background")||(g[c]="inherit"),f&&"set"in f&&void 0===(d=f.set(b,d,e))||(C?g.setProperty(c,d):g[c]=d)),void 0)
}
},css:function(b,c,d,e){
var j,m,f,t=r.camelCase(c);
return xc.test(c)||(c=G(t)),f=r.cssHooks[c]||r.cssHooks[t],f&&"get"in f&&(j=f.get(b,!0,d)),void 0===j&&(j=q(b,c,e)),"normal"===j&&c in yc&&(j=yc[c]),""===d||d?(m=parseFloat(j),!0===d||isFinite(m)?m||0:j):
j
}
});
r.each(["height","width"],function(b,c){
r.cssHooks[c]={
get:function(b,d,e){
if(d)return!md.test(r.css(b,"display"))||b.getClientRects().length&&b.getBoundingClientRect().width?ga(b,c,e):qc(b,nd,function(){
return ga(b,c,e)
})
},set:function(b,d,e){
var j,m=e&&Db(b);
e=e&&V(b,c,e,"border-box"===r.css(b,"boxSizing",!1,m),m);
return e&&(j=ob.exec(d))&&"px"!==(j[3]||"px")&&(b.style[c]=d,d=r.css(b,c)),I(b,d,e)
}
}
});
r.cssHooks.marginLeft=B(ia.reliableMarginLeft,function(b,c){
if(c)return(parseFloat(q(b,"marginLeft"))||
b.getBoundingClientRect().left-qc(b,{
marginLeft:0
},function(){
return b.getBoundingClientRect().left
}))+"px"
});
r.each({
margin:"",padding:"",border:"Width"
},function(b,c){
r.cssHooks[b+c]={
expand:function(d){
var e=0,j={

};
for(d="string"==typeof d?d.split(" "):[d];
4>e;
e++)j[b+Ua[e]+c]=d[e]||d[e-2]||d[0];
return j
}
};
cc.test(b)||(r.cssHooks[b+c].set=I)
});
r.fn.extend({
css:function(b,c){
return Ka(this,function(b,c,d){
var e,j={

},m=0;
if(Array.isArray(c)){
d=Db(b);
for(e=c.length;
m<e;
m++)j[c[m]]=r.css(b,c[m],!1,
d);
return j
}return void 0!==d?r.style(b,c,d):r.css(b,c)
},b,c,1<arguments.length)
}
});
r.Tween=X;
X.prototype={
constructor:X,init:function(b,c,d,e,j,m){
this.elem=b;
this.prop=d;
this.easing=j||r.easing._default;
this.options=c;
this.start=this.now=this.cur();
this.end=e;
this.unit=m||(r.cssNumber[d]?"":"px")
},cur:function(){
var b=X.propHooks[this.prop];
return b&&b.get?b.get(this):X.propHooks._default.get(this)
},run:function(b){
var c,d=X.propHooks[this.prop];
return this.options.duration?this.pos=c=r.easing[this.easing](b,
this.options.duration*b,0,1,this.options.duration):this.pos=c=b,this.now=(this.end-this.start)*c+this.start,this.options.step&&this.options.step.call(this.elem,this.now,this),d&&d.set?d.set(this):X.propHooks._default.set(this),this
}
};
X.prototype.init.prototype=X.prototype;
X.propHooks={
_default:{
get:function(b){
var c;
return 1!==b.elem.nodeType||null!=b.elem[b.prop]&&null==b.elem.style[b.prop]?b.elem[b.prop]:(c=r.css(b.elem,b.prop,""),c&&"auto"!==c?c:0)
},set:function(b){
r.fx.step[b.prop]?r.fx.step[b.prop](b):
1!==b.elem.nodeType||null==b.elem.style[r.cssProps[b.prop]]&&!r.cssHooks[b.prop]?b.elem[b.prop]=b.now:r.style(b.elem,b.prop,b.now+b.unit)
}
}
};
X.propHooks.scrollTop=X.propHooks.scrollLeft={
set:function(b){
b.elem.nodeType&&b.elem.parentNode&&(b.elem[b.prop]=b.now)
}
};
r.easing={
linear:function(b){
return b
},swing:function(b){
return 0.5-Math.cos(b*Math.PI)/2
},_default:"swing"
};
r.fx=X.prototype.init;
r.fx.step={

};
var db,Eb,od=/^(?:toggle|show|hide)$/,pd=/queueHooks$/;
r.Animation=r.extend(W,{
tweeners:{
"*":[function(b,
c){
var d=this.createTween(b,c);
return l(d.elem,b,ob.exec(c),d),d
}]
},tweener:function(b,c){
r.isFunction(b)?(c=b,b=["*"]):b=b.match(wa);
for(var d,e=0,j=b.length;
e<j;
e++)d=b[e],W.tweeners[d]=W.tweeners[d]||[],W.tweeners[d].unshift(c)
},prefilters:[function(b,c,d){
var e,j,m,f,C,g,q,u,n="width"in c||"height"in c,H=this,l={

},W=b.style,z=b.nodeType&&Cb(b),B=aa.get(b,"fxshow");
d.queue||(f=r._queueHooks(b,"fx"),null==f.unqueued&&(f.unqueued=0,C=f.empty.fire,f.empty.fire=function(){
f.unqueued||C()
}),f.unqueued++,
H.always(function(){
H.always(function(){
f.unqueued--;
r.queue(b,"fx").length||f.empty.fire()
})
}));
for(e in c)if(j=c[e],od.test(j)){
if(delete c[e],m=m||"toggle"===j,j===(z?"hide":"show")){
if("show"!==j||!B||void 0===B[e])continue;
z=!0
}l[e]=B&&B[e]||r.style(b,e)
}if(g=!r.isEmptyObject(c),g||!r.isEmptyObject(l))for(e in n&&1===b.nodeType&&(d.overflow=[W.overflow,W.overflowX,W.overflowY],q=B&&B.display,null==q&&(q=aa.get(b,"display")),u=r.css(b,"display"),"none"===u&&(q?u=q:(Q([b],!0),q=b.style.display||
q,u=r.css(b,"display"),Q([b]))),("inline"===u||"inline-block"===u&&null!=q)&&"none"===r.css(b,"float")&&(g||(H.done(function(){
W.display=q
}),null==q&&(u=W.display,q="none"===u?"":u)),W.display="inline-block")),d.overflow&&(W.overflow="hidden",H.always(function(){
W.overflow=d.overflow[0];
W.overflowX=d.overflow[1];
W.overflowY=d.overflow[2]
})),g=!1,l)g||(B?"hidden"in B&&(z=B.hidden):B=aa.access(b,"fxshow",{
display:q
}),m&&(B.hidden=!z),z&&Q([b],!0),H.done(function(){
z||Q([b]);
aa.remove(b,"fxshow");
for(e in l)r.style(b,
e,l[e])
})),g=t(z?B[e]:0,e,H),e in B||(B[e]=g.start,z&&(g.end=g.start,g.start=0))
}],prefilter:function(b,c){
c?W.prefilters.unshift(b):W.prefilters.push(b)
}
});
r.speed=function(b,c,d){
var e=b&&"object"==typeof b?r.extend({

},b):{
complete:d||!d&&c||r.isFunction(b)&&b,duration:b,easing:d&&c||c&&!r.isFunction(c)&&c
};
return r.fx.off?e.duration=0:"number"!=typeof e.duration&&(e.duration in r.fx.speeds?e.duration=r.fx.speeds[e.duration]:e.duration=r.fx.speeds._default),null!=e.queue&&!0!==e.queue||(e.queue=
"fx"),e.old=e.complete,e.complete=function(){
r.isFunction(e.old)&&e.old.call(this);
e.queue&&r.dequeue(this,e.queue)
},e
};
r.fn.extend({
fadeTo:function(b,c,d,e){
return this.filter(Cb).css("opacity",0).show().end().animate({
opacity:c
},b,d,e)
},animate:function(b,c,d,e){
var j=r.isEmptyObject(b),m=r.speed(c,d,e);
c=function(){
var c=W(this,r.extend({

},b),m);
(j||aa.get(this,"finish"))&&c.stop(!0)
};
return c.finish=c,j||!1===m.queue?this.each(c):this.queue(m.queue,c)
},stop:function(b,c,d){
var e=function(b){
var c=
b.stop;
delete b.stop;
c(d)
};
return"string"!=typeof b&&(d=c,c=b,b=void 0),c&&!1!==b&&this.queue(b||"fx",[]),this.each(function(){
var c=!0,j=null!=b&&b+"queueHooks",m=r.timers,f=aa.get(this);
if(j)f[j]&&f[j].stop&&e(f[j]);
else for(j in f)f[j]&&f[j].stop&&pd.test(j)&&e(f[j]);
for(j=m.length;
j--;
)m[j].elem!==this||null!=b&&m[j].queue!==b||(m[j].anim.stop(d),c=!1,m.splice(j,1));
!c&&d||r.dequeue(this,b)
})
},finish:function(b){
return!1!==b&&(b=b||"fx"),this.each(function(){
var c,d=aa.get(this),e=d[b+"queue"];

c=d[b+"queueHooks"];
var j=r.timers,m=e?e.length:0;
d.finish=!0;
r.queue(this,b,[]);
c&&c.stop&&c.stop.call(this,!0);
for(c=j.length;
c--;
)j[c].elem===this&&j[c].queue===b&&(j[c].anim.stop(!0),j.splice(c,1));
for(c=0;
c<m;
c++)e[c]&&e[c].finish&&e[c].finish.call(this);
delete d.finish
})
}
});
r.each(["toggle","show","hide"],function(b,c){
var d=r.fn[c];
r.fn[c]=function(b,e,j){
return null==b||"boolean"==typeof b?d.apply(this,arguments):this.animate(S(c,!0),b,e,j)
}
});
r.each({
slideDown:S("show"),slideUp:S("hide"),
slideToggle:S("toggle"),fadeIn:{
opacity:"show"
},fadeOut:{
opacity:"hide"
},fadeToggle:{
opacity:"toggle"
}
},function(b,c){
r.fn[b]=function(b,d,e){
return this.animate(c,b,d,e)
}
});
r.timers=[];
r.fx.tick=function(){
var b,c=0,d=r.timers;
for(db=r.now();
c<d.length;
c++)b=d[c],b()||d[c]!==b||d.splice(c--,1);
d.length||r.fx.stop();
db=void 0
};
r.fx.timer=function(b){
r.timers.push(b);
r.fx.start()
};
r.fx.interval=13;
r.fx.start=function(){
Eb||(Eb=!0,m())
};
r.fx.stop=function(){
Eb=null
};
r.fx.speeds={
slow:600,fast:200,_default:400
};

r.fn.delay=function(c,d){
return c=r.fx?r.fx.speeds[c]||c:c,d=d||"fx",this.queue(d,function(d,e){
var j=b.setTimeout(d,c);
e.stop=function(){
b.clearTimeout(j)
}
})
};
var nb=K.createElement("input"),qd=K.createElement("select").appendChild(K.createElement("option"));
nb.type="checkbox";
ia.checkOn=""!==nb.value;
ia.optSelected=qd.selected;
nb=K.createElement("input");
nb.value="t";
nb.type="radio";
ia.radioValue="t"===nb.value;
var zc,zb=r.expr.attrHandle;
r.fn.extend({
attr:function(b,c){
return Ka(this,r.attr,b,
c,1<arguments.length)
},removeAttr:function(b){
return this.each(function(){
r.removeAttr(this,b)
})
}
});
r.extend({
attr:function(b,c,d){
var e,j,m=b.nodeType;
if(3!==m&&8!==m&&2!==m)return"undefined"==typeof b.getAttribute?r.prop(b,c,d):(1===m&&r.isXMLDoc(b)||(j=r.attrHooks[c.toLowerCase()]||(r.expr.match.bool.test(c)?zc:void 0)),void 0!==d?null===d?void r.removeAttr(b,c):j&&"set"in j&&void 0!==(e=j.set(b,d,c))?e:(b.setAttribute(c,d+""),d):j&&"get"in j&&null!==(e=j.get(b,c))?e:(e=r.find.attr(b,c),null==
e?void 0:e))
},attrHooks:{
type:{
set:function(b,c){
if(!ia.radioValue&&"radio"===c&&f(b,"input")){
var d=b.value;
return b.setAttribute("type",c),d&&(b.value=d),c
}
}
}
},removeAttr:function(b,c){
var d,e=0,j=c&&c.match(wa);
if(j&&1===b.nodeType)for(;
d=j[e++];
)b.removeAttribute(d)
}
});
zc={
set:function(b,c,d){
return!1===c?r.removeAttr(b,d):b.setAttribute(d,d),d
}
};
r.each(r.expr.match.bool.source.match(/\w+/g),function(b,c){
var d=zb[c]||r.find.attr;
zb[c]=function(b,c,e){
var j,m,f=c.toLowerCase();
return e||(m=zb[f],
zb[f]=j,j=null!=d(b,c,e)?f:null,zb[f]=m),j
}
});
var rd=/^(?:input|select|textarea|button)$/i,sd=/^(?:a|area)$/i;
r.fn.extend({
prop:function(b,c){
return Ka(this,r.prop,b,c,1<arguments.length)
},removeProp:function(b){
return this.each(function(){
delete this[r.propFix[b]||b]
})
}
});
r.extend({
prop:function(b,c,d){
var e,j,m=b.nodeType;
if(3!==m&&8!==m&&2!==m)return 1===m&&r.isXMLDoc(b)||(c=r.propFix[c]||c,j=r.propHooks[c]),void 0!==d?j&&"set"in j&&void 0!==(e=j.set(b,d,c))?e:b[c]=d:j&&"get"in j&&null!==(e=j.get(b,
c))?e:b[c]
},propHooks:{
tabIndex:{
get:function(b){
var c=r.find.attr(b,"tabindex");
return c?parseInt(c,10):rd.test(b.nodeName)||sd.test(b.nodeName)&&b.href?0:-1
}
}
},propFix:{
"for":"htmlFor","class":"className"
}
});
ia.optSelected||(r.propHooks.selected={
get:function(b){
b=b.parentNode;
return b&&b.parentNode&&b.parentNode.selectedIndex,null
},set:function(b){
b=b.parentNode;
b&&(b.selectedIndex,b.parentNode&&b.parentNode.selectedIndex)
}
});
r.each("tabIndex readOnly maxLength cellSpacing cellPadding rowSpan colSpan useMap frameBorder contentEditable".split(" "),
function(){
r.propFix[this.toLowerCase()]=this
});
r.fn.extend({
addClass:function(b){
var c,d,e,j,m,f,t=0;
if(r.isFunction(b))return this.each(function(c){
r(this).addClass(b.call(this,c,ka(this)))
});
if("string"==typeof b&&b)for(c=b.match(wa)||[];
d=this[t++];
)if(j=ka(d),e=1===d.nodeType&&" "+oa(j)+" "){
for(f=0;
m=c[f++];
)0>e.indexOf(" "+m+" ")&&(e+=m+" ");
e=oa(e);
j!==e&&d.setAttribute("class",e)
}return this
},removeClass:function(b){
var c,d,e,j,m,f,t=0;
if(r.isFunction(b))return this.each(function(c){
r(this).removeClass(b.call(this,
c,ka(this)))
});
if(!arguments.length)return this.attr("class","");
if("string"==typeof b&&b)for(c=b.match(wa)||[];
d=this[t++];
)if(j=ka(d),e=1===d.nodeType&&" "+oa(j)+" "){
for(f=0;
m=c[f++];
)for(;
-1<e.indexOf(" "+m+" ");
)e=e.replace(" "+m+" "," ");
e=oa(e);
j!==e&&d.setAttribute("class",e)
}return this
},toggleClass:function(b,c){
var d=typeof b;
return"boolean"==typeof c&&"string"===d?c?this.addClass(b):this.removeClass(b):r.isFunction(b)?this.each(function(d){
r(this).toggleClass(b.call(this,d,ka(this),c),
c)
}):this.each(function(){
var c,e,j,m;
if("string"===d){
e=0;
j=r(this);
for(m=b.match(wa)||[];
c=m[e++];
)j.hasClass(c)?j.removeClass(c):j.addClass(c)
}else void 0!==b&&"boolean"!==d||(c=ka(this),c&&aa.set(this,"__className__",c),this.setAttribute&&this.setAttribute("class",c||!1===b?"":aa.get(this,"__className__")||""))
})
},hasClass:function(b){
var c,d=0;
for(b=" "+b+" ";
c=this[d++];
)if(1===c.nodeType&&-1<(" "+oa(ka(c))+" ").indexOf(b))return!0;
return!1
}
});
var td=/\r/g;
r.fn.extend({
val:function(b){
var c,
d,e,j=this[0];
if(arguments.length)return e=r.isFunction(b),this.each(function(d){
var j;
1===this.nodeType&&(j=e?b.call(this,d,r(this).val()):b,null==j?j="":"number"==typeof j?j+="":Array.isArray(j)&&(j=r.map(j,function(b){
return null==b?"":b+""
})),c=r.valHooks[this.type]||r.valHooks[this.nodeName.toLowerCase()],c&&"set"in c&&void 0!==c.set(this,j,"value")||(this.value=j))
});
if(j)return c=r.valHooks[j.type]||r.valHooks[j.nodeName.toLowerCase()],c&&"get"in c&&void 0!==(d=c.get(j,"value"))?d:(d=j.value,
"string"==typeof d?d.replace(td,""):null==d?"":d)
}
});
r.extend({
valHooks:{
option:{
get:function(b){
var c=r.find.attr(b,"value");
return null!=c?c:oa(r.text(b))
}
},select:{
get:function(b){
var c,d,e=b.options,j=b.selectedIndex,m="select-one"===b.type,t=m?null:[],g=m?j+1:e.length;
for(d=0>j?g:m?j:0;
d<g;
d++)if(c=e[d],(c.selected||d===j)&&!c.disabled&&(!c.parentNode.disabled||!f(c.parentNode,"optgroup"))){
if(b=r(c).val(),m)return b;
t.push(b)
}return t
},set:function(b,c){
for(var d,e,j=b.options,m=r.makeArray(c),
f=j.length;
f--;
)e=j[f],(e.selected=-1<r.inArray(r.valHooks.option.get(e),m))&&(d=!0);
return d||(b.selectedIndex=-1),m
}
}
}
});
r.each(["radio","checkbox"],function(){
r.valHooks[this]={
set:function(b,c){
if(Array.isArray(c))return b.checked=-1<r.inArray(r(b).val(),c)
}
};
ia.checkOn||(r.valHooks[this].get=function(b){
return null===b.getAttribute("value")?"on":b.value
})
});
var Ac=/^(?:focusinfocus|focusoutblur)$/;
r.extend(r.event,{
trigger:function(c,d,e,j){
var m,f,t,g,C,q,u,n=[e||K],H=Na.call(c,"type")?c.type:
c;
m=Na.call(c,"namespace")?c.namespace.split("."):[];
if(f=t=e=e||K,3!==e.nodeType&&8!==e.nodeType&&!Ac.test(H+r.event.triggered)&&(-1<H.indexOf(".")&&(m=H.split("."),H=m.shift(),m.sort()),C=0>H.indexOf(":")&&"on"+H,c=c[r.expando]?c:new r.Event(H,"object"==typeof c&&c),c.isTrigger=j?2:3,c.namespace=m.join("."),c.rnamespace=c.namespace?RegExp("(^|\\.)"+m.join("\\.(?:.*\\.|)")+"(\\.|$)"):null,c.result=void 0,c.target||(c.target=e),d=null==d?[c]:r.makeArray(d,[c]),u=r.event.special[H]||{

},j||!u.trigger||
!1!==u.trigger.apply(e,d))){
if(!j&&!u.noBubble&&!r.isWindow(e)){
g=u.delegateType||H;
for(Ac.test(g+H)||(f=f.parentNode);
f;
f=f.parentNode)n.push(f),t=f;
t===(e.ownerDocument||K)&&n.push(t.defaultView||t.parentWindow||b)
}for(m=0;
(f=n[m++])&&!c.isPropagationStopped();
)c.type=1<m?g:u.bindType||H,(q=(aa.get(f,"events")||{

})[c.type]&&aa.get(f,"handle"))&&q.apply(f,d),(q=C&&f[C])&&q.apply&&Mb(f)&&(c.result=q.apply(f,d),!1===c.result&&c.preventDefault());
return c.type=H,j||c.isDefaultPrevented()||u._default&&
!1!==u._default.apply(n.pop(),d)||!Mb(e)||C&&r.isFunction(e[H])&&!r.isWindow(e)&&(t=e[C],t&&(e[C]=null),r.event.triggered=H,e[H](),r.event.triggered=void 0,t&&(e[C]=t)),c.result
}
},simulate:function(b,c,d){
b=r.extend(new r.Event,d,{
type:b,isSimulated:!0
});
r.event.trigger(b,null,c)
}
});
r.fn.extend({
trigger:function(b,c){
return this.each(function(){
r.event.trigger(b,c,this)
})
},triggerHandler:function(b,c){
var d=this[0];
if(d)return r.event.trigger(b,c,d,!0)
}
});
r.each("blur focus focusin focusout resize scroll click dblclick mousedown mouseup mousemove mouseover mouseout mouseenter mouseleave change select submit keydown keypress keyup contextmenu".split(" "),
function(b,c){
r.fn[c]=function(b,d){
return 0<arguments.length?this.on(c,null,b,d):this.trigger(c)
}
});
r.fn.extend({
hover:function(b,c){
return this.mouseenter(b).mouseleave(c||b)
}
});
ia.focusin="onfocusin"in b;
ia.focusin||r.each({
focus:"focusin",blur:"focusout"
},function(b,c){
var d=function(b){
r.event.simulate(c,b.target,r.event.fix(b))
};
r.event.special[c]={
setup:function(){
var e=this.ownerDocument||this,j=aa.access(e,c);
j||e.addEventListener(b,d,!0);
aa.access(e,c,(j||0)+1)
},teardown:function(){
var e=
this.ownerDocument||this,j=aa.access(e,c)-1;
j?aa.access(e,c,j):(e.removeEventListener(b,d,!0),aa.remove(e,c))
}
}
});
var Ab=b.location,Bc=r.now(),Xb=/\?/;
r.parseXML=function(c){
var d;
if(!c||"string"!=typeof c)return null;
try{
d=(new b.DOMParser).parseFromString(c,"text/xml")
}catch(e){
d=void 0
}return d&&!d.getElementsByTagName("parsererror").length||r.error("Invalid XML: "+c),d
};
var Qc=/\[\]$/,Cc=/\r?\n/g,ud=/^(?:submit|button|image|reset|file)$/i,vd=/^(?:input|select|textarea|keygen)/i;
r.param=function(b,
c){
var d,e=[],j=function(b,c){
var d=r.isFunction(c)?c():c;
e[e.length]=encodeURIComponent(b)+"="+encodeURIComponent(null==d?"":d)
};
if(Array.isArray(b)||b.jquery&&!r.isPlainObject(b))r.each(b,function(){
j(this.name,this.value)
});
else for(d in b)C(d,b[d],c,j);
return e.join("&")
};
r.fn.extend({
serialize:function(){
return r.param(this.serializeArray())
},serializeArray:function(){
return this.map(function(){
var b=r.prop(this,"elements");
return b?r.makeArray(b):this
}).filter(function(){
var b=this.type;
return this.name&&
!r(this).is(":disabled")&&vd.test(this.nodeName)&&!ud.test(b)&&(this.checked||!rc.test(b))
}).map(function(b,c){
var d=r(this).val();
return null==d?null:Array.isArray(d)?r.map(d,function(b){
return{
name:c.name,value:b.replace(Cc,"\r\n")
}
}):{
name:c.name,value:d.replace(Cc,"\r\n")
}
}).get()
}
});
var wd=/%20/g,xd=/#.*$/,yd=/([?&])_=[^&]*/,zd=/^(.*?):[ \t]*([^\r\n]*)$/gm,Ad=/^(?:GET|HEAD)$/,Bd=/^\/\//,Dc={

},Tb={

},Ec="*/".concat("*"),Yb=K.createElement("a");
Yb.href=Ab.href;
r.extend({
active:0,lastModified:{

},
etag:{

},ajaxSettings:{
url:Ab.href,type:"GET",isLocal:/^(?:about|app|app-storage|.+-extension|file|res|widget):$/.test(Ab.protocol),global:!0,processData:!0,async:!0,contentType:"application/x-www-form-urlencoded;
 charset=UTF-8",accepts:{
"*":Ec,text:"text/plain",html:"text/html",xml:"application/xml, text/xml",json:"application/json, text/javascript"
},contents:{
xml:/\bxml\b/,html:/\bhtml/,json:/\bjson\b/
},responseFields:{
xml:"responseXML",text:"responseText",json:"responseJSON"
},converters:{
"* text":String,
"text html":!0,"text json":JSON.parse,"text xml":r.parseXML
},flatOptions:{
url:!0,context:!0
}
},ajaxSetup:function(b,c){
return c?da(da(b,r.ajaxSettings),c):da(r.ajaxSettings,b)
},ajaxPrefilter:H(Dc),ajaxTransport:H(Tb),ajax:function(c,d){
function e(c,d,t,C){
var n,H,U,S,da=d;
if(!q){
q=!0;
g&&b.clearTimeout(g);
j=void 0;
f=C||"";
G.readyState=0<c?4:0;
C=200<=c&&300>c||304===c;
if(t){
U=l;
for(var s=G,A,X,ka,M,V=U.contents,K=U.dataTypes;
"*"===K[0];
)K.shift(),void 0===A&&(A=U.mimeType||s.getResponseHeader("Content-Type"));

if(A)for(X in V)if(V[X]&&V[X].test(A)){
K.unshift(X);
break
}if(K[0]in t)ka=K[0];
else{
for(X in t){
if(!K[0]||U.converters[X+" "+K[0]]){
ka=X;
break
}M||(M=X)
}ka=ka||M
}U=t=ka?(ka!==K[0]&&K.unshift(ka),t[ka]):void 0
}var D;
a:{
t=l;
A=U;
X=G;
ka=C;
var p,E,ga;
U={

};
s=t.dataTypes.slice();
if(s[1])for(p in t.converters)U[p.toLowerCase()]=t.converters[p];
for(M=s.shift();
M;
)if(t.responseFields[M]&&(X[t.responseFields[M]]=A),!ga&&ka&&t.dataFilter&&(A=t.dataFilter(A,t.dataType)),ga=M,M=s.shift())if("*"===M)M=ga;
else if("*"!==
ga&&ga!==M){
if(p=U[ga+" "+M]||U["* "+M],!p)for(D in U)if(E=D.split(" "),E[1]===M&&(p=U[ga+" "+E[0]]||U["* "+E[0]])){
!0===p?p=U[D]:!0!==U[D]&&(M=E[0],s.unshift(E[1]));
break
}if(!0!==p)if(p&&t["throws"])A=p(A);
else try{
A=p(A)
}catch(J){
D={
state:"parsererror",error:p?J:"No conversion from "+ga+" to "+M
};
break a
}
}D={
state:"success",data:A
}
}U=D;
C?(l.ifModified&&(S=G.getResponseHeader("Last-Modified"),S&&(r.lastModified[m]=S),S=G.getResponseHeader("etag"),S&&(r.etag[m]=S)),204===c||"HEAD"===l.type?da="nocontent":
304===c?da="notmodified":(da=U.state,n=U.data,H=U.error,C=!H)):(H=da,!c&&da||(da="error",0>c&&(c=0)));
G.status=c;
G.statusText=(d||da)+"";
C?B.resolveWith(W,[n,da,G]):B.rejectWith(W,[G,da,H]);
G.statusCode(oa);
oa=void 0;
u&&z.trigger(C?"ajaxSuccess":"ajaxError",[G,l,C?n:H]);
I.fireWith(W,[G,da]);
u&&(z.trigger("ajaxComplete",[G,l]),--r.active||r.event.trigger("ajaxStop"))
}
}"object"==typeof c&&(d=c,c=void 0);
d=d||{

};
var j,m,f,t,g,C,q,u,n,H,l=r.ajaxSetup({

},d),W=l.context||l,z=l.context&&(W.nodeType||W.jquery)?
r(W):r.event,B=r.Deferred(),I=r.Callbacks("once memory"),oa=l.statusCode||{

},S={

},da={

},s="canceled",G={
readyState:0,getResponseHeader:function(b){
var c;
if(q){
if(!t)for(t={

};
c=zd.exec(f);
)t[c[1].toLowerCase()]=c[2];
c=t[b.toLowerCase()]
}return null==c?null:c
},getAllResponseHeaders:function(){
return q?f:null
},setRequestHeader:function(b,c){
return null==q&&(b=da[b.toLowerCase()]=da[b.toLowerCase()]||b,S[b]=c),this
},overrideMimeType:function(b){
return null==q&&(l.mimeType=b),this
},statusCode:function(b){
var c;

if(b)if(q)G.always(b[G.status]);
else for(c in b)oa[c]=[oa[c],b[c]];
return this
},abort:function(b){
b=b||s;
return j&&j.abort(b),e(0,b),this
}
};
if(B.promise(G),l.url=((c||l.url||Ab.href)+"").replace(Bd,Ab.protocol+"//"),l.type=d.method||d.type||l.method||l.type,l.dataTypes=(l.dataType||"*").toLowerCase().match(wa)||[""],null==l.crossDomain){
C=K.createElement("a");
try{
C.href=l.url,C.href=C.href,l.crossDomain=Yb.protocol+"//"+Yb.host!=C.protocol+"//"+C.host
}catch(A){
l.crossDomain=!0
}
}if(l.data&&l.processData&&
"string"!=typeof l.data&&(l.data=r.param(l.data,l.traditional)),U(Dc,l,d,G),q)return G;
(u=r.event&&l.global)&&0===r.active++&&r.event.trigger("ajaxStart");
l.type=l.type.toUpperCase();
l.hasContent=!Ad.test(l.type);
m=l.url.replace(xd,"");
l.hasContent?l.data&&l.processData&&0===(l.contentType||"").indexOf("application/x-www-form-urlencoded")&&(l.data=l.data.replace(wd,"+")):(H=l.url.slice(m.length),l.data&&(m+=(Xb.test(m)?"&":"?")+l.data,delete l.data),!1===l.cache&&(m=m.replace(yd,"$1"),H=(Xb.test(m)?
"&":"?")+"_="+Bc++ +H),l.url=m+H);
l.ifModified&&(r.lastModified[m]&&G.setRequestHeader("If-Modified-Since",r.lastModified[m]),r.etag[m]&&G.setRequestHeader("If-None-Match",r.etag[m]));
(l.data&&l.hasContent&&!1!==l.contentType||d.contentType)&&G.setRequestHeader("Content-Type",l.contentType);
G.setRequestHeader("Accept",l.dataTypes[0]&&l.accepts[l.dataTypes[0]]?l.accepts[l.dataTypes[0]]+("*"!==l.dataTypes[0]?", "+Ec+";
 q=0.01":""):l.accepts["*"]);
for(n in l.headers)G.setRequestHeader(n,l.headers[n]);

if(l.beforeSend&&(!1===l.beforeSend.call(W,G,l)||q))return G.abort();
if(s="abort",I.add(l.complete),G.done(l.success),G.fail(l.error),j=U(Tb,l,d,G)){
if(G.readyState=1,u&&z.trigger("ajaxSend",[G,l]),q)return G;
l.async&&0<l.timeout&&(g=b.setTimeout(function(){
G.abort("timeout")
},l.timeout));
try{
q=!1,j.send(S,e)
}catch(X){
if(q)throw X;
e(-1,X)
}
}else e(-1,"No Transport");
return G
},getJSON:function(b,c,d){
return r.get(b,c,d,"json")
},getScript:function(b,c){
return r.get(b,void 0,c,"script")
}
});
r.each(["get",
"post"],function(b,c){
r[c]=function(b,d,e,j){
return r.isFunction(d)&&(j=j||e,e=d,d=void 0),r.ajax(r.extend({
url:b,type:c,dataType:j,data:d,success:e
},r.isPlainObject(b)&&b))
}
});
r._evalUrl=function(b){
return r.ajax({
url:b,type:"GET",dataType:"script",cache:!0,async:!1,global:!1,"throws":!0
})
};
r.fn.extend({
wrapAll:function(b){
var c;
return this[0]&&(r.isFunction(b)&&(b=b.call(this[0])),c=r(b,this[0].ownerDocument).eq(0).clone(!0),this[0].parentNode&&c.insertBefore(this[0]),c.map(function(){
for(var b=
this;
b.firstElementChild;
)b=b.firstElementChild;
return b
}).append(this)),this
},wrapInner:function(b){
return r.isFunction(b)?this.each(function(c){
r(this).wrapInner(b.call(this,c))
}):this.each(function(){
var c=r(this),d=c.contents();
d.length?d.wrapAll(b):c.append(b)
})
},wrap:function(b){
var c=r.isFunction(b);
return this.each(function(d){
r(this).wrapAll(c?b.call(this,d):b)
})
},unwrap:function(b){
return this.parent(b).not("body").each(function(){
r(this).replaceWith(this.childNodes)
}),this
}
});
r.expr.pseudos.hidden=
function(b){
return!r.expr.pseudos.visible(b)
};
r.expr.pseudos.visible=function(b){
return!(!b.offsetWidth&&!b.offsetHeight&&!b.getClientRects().length)
};
r.ajaxSettings.xhr=function(){
try{
return new b.XMLHttpRequest
}catch(c){

}
};
var Cd={
"0":200,1223:204
},Bb=r.ajaxSettings.xhr();
ia.cors=!!Bb&&"withCredentials"in Bb;
ia.ajax=Bb=!!Bb;
r.ajaxTransport(function(c){
var d,e;
if(ia.cors||Bb&&!c.crossDomain)return{
send:function(j,m){
var f,t=c.xhr();
if(t.open(c.type,c.url,c.async,c.username,c.password),c.xhrFields)for(f in c.xhrFields)t[f]=
c.xhrFields[f];
c.mimeType&&t.overrideMimeType&&t.overrideMimeType(c.mimeType);
c.crossDomain||j["X-Requested-With"]||(j["X-Requested-With"]="XMLHttpRequest");
for(f in j)t.setRequestHeader(f,j[f]);
d=function(b){
return function(){
d&&(d=e=t.onload=t.onerror=t.onabort=t.onreadystatechange=null,"abort"===b?t.abort():"error"===b?"number"!=typeof t.status?m(0,"error"):m(t.status,t.statusText):m(Cd[t.status]||t.status,t.statusText,"text"!==(t.responseType||"text")||"string"!=typeof t.responseText?{
binary:t.response
}:
{
text:t.responseText
},t.getAllResponseHeaders()))
}
};
t.onload=d();
e=t.onerror=d("error");
void 0!==t.onabort?t.onabort=e:t.onreadystatechange=function(){
4===t.readyState&&b.setTimeout(function(){
d&&e()
})
};
d=d("abort");
try{
t.send(c.hasContent&&c.data||null)
}catch(C){
if(d)throw C;

}
},abort:function(){
d&&d()
}
}
});
r.ajaxPrefilter(function(b){
b.crossDomain&&(b.contents.script=!1)
});
r.ajaxSetup({
accepts:{
script:"text/javascript, application/javascript, application/ecmascript, application/x-ecmascript"
},contents:{
script:/\b(?:java|ecma)script\b/
},
converters:{
"text script":function(b){
return r.globalEval(b),b
}
}
});
r.ajaxPrefilter("script",function(b){
void 0===b.cache&&(b.cache=!1);
b.crossDomain&&(b.type="GET")
});
r.ajaxTransport("script",function(b){
if(b.crossDomain){
var c,d;
return{
send:function(e,j){
c=r("<script>").prop({
charset:b.scriptCharset,src:b.url
}).on("load error",d=function(b){
c.remove();
d=null;
b&&j("error"===b.type?404:200,b.type)
});
K.head.appendChild(c[0])
},abort:function(){
d&&d()
}
}
}
});
var Fc=[],Zb=/(=)\?(?=&|$)|\?\?/;
r.ajaxSetup({
jsonp:"callback",
jsonpCallback:function(){
var b=Fc.pop()||r.expando+"_"+Bc++;
return this[b]=!0,b
}
});
r.ajaxPrefilter("json jsonp",function(c,d,e){
var j,m,f,t=!1!==c.jsonp&&(Zb.test(c.url)?"url":"string"==typeof c.data&&0===(c.contentType||"").indexOf("application/x-www-form-urlencoded")&&Zb.test(c.data)&&"data");
if(t||"jsonp"===c.dataTypes[0])return j=c.jsonpCallback=r.isFunction(c.jsonpCallback)?c.jsonpCallback():c.jsonpCallback,t?c[t]=c[t].replace(Zb,"$1"+j):!1!==c.jsonp&&(c.url+=(Xb.test(c.url)?"&":"?")+c.jsonp+
"="+j),c.converters["script json"]=function(){
return f||r.error(j+" was not called"),f[0]
},c.dataTypes[0]="json",m=b[j],b[j]=function(){
f=arguments
},e.always(function(){
void 0===m?r(b).removeProp(j):b[j]=m;
c[j]&&(c.jsonpCallback=d.jsonpCallback,Fc.push(j));
f&&r.isFunction(m)&&m(f[0]);
f=m=void 0
}),"script"
});
var Dd=ia,Gc,Hc=K.implementation.createHTMLDocument("").body;
Gc=(Hc.innerHTML="<form></form><form></form>",2===Hc.childNodes.length);
Dd.createHTMLDocument=Gc;
r.parseHTML=function(b,c,d){
if("string"!=
typeof b)return[];
"boolean"==typeof c&&(d=c,c=!1);
var e,j,m;
return c||(ia.createHTMLDocument?(c=K.implementation.createHTMLDocument(""),e=c.createElement("base"),e.href=K.location.href,c.head.appendChild(e)):c=K),j=nc.exec(b),m=!d&&[],j?[c.createElement(j[1])]:(j=J([b],c,m),m&&m.length&&r(m).remove(),r.merge([],j.childNodes))
};
r.fn.load=function(b,c,d){
var e,j,m,f=this,t=b.indexOf(" ");
return-1<t&&(e=oa(b.slice(t)),b=b.slice(0,t)),r.isFunction(c)?(d=c,c=void 0):c&&"object"==typeof c&&(j="POST"),0<
f.length&&r.ajax({
url:b,type:j||"GET",dataType:"html",data:c
}).done(function(b){
m=arguments;
f.html(e?r("<div>").append(r.parseHTML(b)).find(e):b)
}).always(d&&function(b,c){
f.each(function(){
d.apply(this,m||[b.responseText,c,b])
})
}),this
};
r.each("ajaxStart ajaxStop ajaxComplete ajaxError ajaxSuccess ajaxSend".split(" "),function(b,c){
r.fn[c]=function(b){
return this.on(c,b)
}
});
r.expr.pseudos.animated=function(b){
return r.grep(r.timers,function(c){
return b===c.elem
}).length
};
r.offset={
setOffset:function(b,
c,d){
var e,j,m,f,t,C,g=r.css(b,"position"),q=r(b),u={

};
"static"===g&&(b.style.position="relative");
t=q.offset();
m=r.css(b,"top");
C=r.css(b,"left");
("absolute"===g||"fixed"===g)&&-1<(m+C).indexOf("auto")?(e=q.position(),f=e.top,j=e.left):(f=parseFloat(m)||0,j=parseFloat(C)||0);
r.isFunction(c)&&(c=c.call(b,d,r.extend({

},t)));
null!=c.top&&(u.top=c.top-t.top+f);
null!=c.left&&(u.left=c.left-t.left+j);
"using"in c?c.using.call(b,u):q.css(u)
}
};
r.fn.extend({
offset:function(b){
if(arguments.length)return void 0===
b?this:this.each(function(c){
r.offset.setOffset(this,b,c)
});
var c,d,e,j,m=this[0];
if(m)return m.getClientRects().length?(e=m.getBoundingClientRect(),c=m.ownerDocument,d=c.documentElement,j=c.defaultView,{
top:e.top+j.pageYOffset-d.clientTop,left:e.left+j.pageXOffset-d.clientLeft
}):{
top:0,left:0
}
},position:function(){
if(this[0]){
var b,c,d=this[0],e={
top:0,left:0
};
return"fixed"===r.css(d,"position")?c=d.getBoundingClientRect():(b=this.offsetParent(),c=this.offset(),f(b[0],"html")||(e=b.offset()),e={
top:e.top+
r.css(b[0],"borderTopWidth",!0),left:e.left+r.css(b[0],"borderLeftWidth",!0)
}),{
top:c.top-e.top-r.css(d,"marginTop",!0),left:c.left-e.left-r.css(d,"marginLeft",!0)
}
}
},offsetParent:function(){
return this.map(function(){
for(var b=this.offsetParent;
b&&"static"===r.css(b,"position");
)b=b.offsetParent;
return b||Pb
})
}
});
r.each({
scrollLeft:"pageXOffset",scrollTop:"pageYOffset"
},function(b,c){
var d="pageYOffset"===c;
r.fn[b]=function(e){
return Ka(this,function(b,e,j){
var m;
return r.isWindow(b)?m=b:9===b.nodeType&&
(m=b.defaultView),void 0===j?m?m[c]:b[e]:void(m?m.scrollTo(d?m.pageXOffset:j,d?j:m.pageYOffset):b[e]=j)
},b,e,arguments.length)
}
});
r.each(["top","left"],function(b,c){
r.cssHooks[c]=B(ia.pixelPosition,function(b,d){
if(d)return d=q(b,c),Sb.test(d)?r(b).position()[c]+"px":d
})
});
r.each({
Height:"height",Width:"width"
},function(b,c){
r.each({
padding:"inner"+b,content:c,"":"outer"+b
},function(d,e){
r.fn[e]=function(j,m){
var f=arguments.length&&(d||"boolean"!=typeof j),t=d||(!0===j||!0===m?"margin":"border");

return Ka(this,function(c,d,j){
var m;
return r.isWindow(c)?0===e.indexOf("outer")?c["inner"+b]:c.document.documentElement["client"+b]:9===c.nodeType?(m=c.documentElement,Math.max(c.body["scroll"+b],m["scroll"+b],c.body["offset"+b],m["offset"+b],m["client"+b])):void 0===j?r.css(c,d,t):r.style(c,d,j,t)
},c,f?j:void 0,f)
}
})
});
r.fn.extend({
bind:function(b,c,d){
return this.on(b,null,c,d)
},unbind:function(b,c){
return this.off(b,null,c)
},delegate:function(b,c,d,e){
return this.on(c,b,d,e)
},undelegate:function(b,
c,d){
return 1===arguments.length?this.off(b,"**"):this.off(c,b||"**",d)
}
});
r.holdReady=function(b){
b?r.readyWait++:r.ready(!0)
};
r.isArray=Array.isArray;
r.parseJSON=JSON.parse;
r.nodeName=f;
"function"==typeof define&&define.amd&&define("jquery",[],function(){
return r
});
var Ed=b.jQuery,Fd=b.$;
return r.noConflict=function(c){
return b.$===r&&(b.$=Fd),c&&b.jQuery===r&&(b.jQuery=Ed),r
},c||(b.jQuery=b.$=r),r
});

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
var g=document.createElement("object");

g.id="jukebox-flashstream-"+this.id;
g.setAttribute("type","application/x-shockwave-flash");
g.setAttribute("classid","clsid:d27cdb6e-ae6d-11cf-96b8-444553540000");
g.setAttribute("width","0");
g.setAttribute("height","0");
f.movie=d+"?x="+(Date.now?Date.now():+new Date);
f.flashvars=b.join("&amp;
");
for(e in f)b=document.createElement("param"),b.setAttribute("name",e),b.setAttribute("value",f[e]),g.appendChild(b);
c.outerHTML=g.outerHTML;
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
d,e,f=0,g=c.length;
f<g;
f++)if(e=c[f].e,c[f].m.length&&"object"===typeof c[f].m)for(var p=0,n=c[f].m.length;
p<n;
p++)if(d=c[f].m[p],""!==b.canPlayType(d)){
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
b._counter=1E3;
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

d.usingWebAudio&&d.masterGain.gain.setValueAtTime(b,c.ctx.currentTime);
for(var e=0;
e<d._howls.length;
e++)if(!d._howls[e]._webAudio)for(var f=d._howls[e]._getSoundIds(),g=0;
g<f.length;
g++){
var l=d._howls[e]._soundById(f[g]);
l&&l._node&&(l._node.volume=l._volume*b)
}return d
}return d._volume
},mute:function(b){
var d=this||c;
d.ctx||n();
d._muted=b;
d.usingWebAudio&&d.masterGain.gain.setValueAtTime(b?0:d._volume,c.ctx.currentTime);
for(var e=0;
e<d._howls.length;
e++)if(!d._howls[e]._webAudio)for(var f=d._howls[e]._getSoundIds(),
g=0;
g<f.length;
g++){
var l=d._howls[e]._soundById(f[g]);
l&&l._node&&(l._node.muted=b?!0:l._muted)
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
var d=
new Audio;
"undefined"===typeof d.oncanplaythrough&&(b._canPlayEvent="canplay")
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
").replace(/^no$/,""),g=b._navigator&&b._navigator.userAgent.match(/OPR\/([0-6].)/g),g=g&&33>parseInt(g[0].split("/")[1],
10);
b._codecs={
mp3:!(g||!f&&!d.canPlayType("audio/mp3;
").replace(/^no$/,"")),mpeg:!!f,opus:!!d.canPlayType('audio/ogg;
 codecs="opus"').replace(/^no$/,""),ogg:!!d.canPlayType('audio/ogg;
 codecs="vorbis"').replace(/^no$/,""),oga:!!d.canPlayType('audio/ogg;
 codecs="vorbis"').replace(/^no$/,""),wav:!!d.canPlayType('audio/wav;
 codecs="1"').replace(/^no$/,""),aac:!!d.canPlayType("audio/aac;
").replace(/^no$/,""),caf:!!d.canPlayType("audio/x-caf;
").replace(/^no$/,""),m4a:!!(d.canPlayType("audio/x-m4a;
")||
d.canPlayType("audio/m4a;
")||d.canPlayType("audio/aac;
")).replace(/^no$/,""),mp4:!!(d.canPlayType("audio/x-mp4;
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
},
_enableMobileAudio:function(){
var b=this||c,d=/iPhone|iPad|iPod|Android|BlackBerry|BB10|Silk|Mobi/i.test(b._navigator&&b._navigator.userAgent),e=!!("ontouchend"in window||b._navigator&&0<b._navigator.maxTouchPoints||b._navigator&&0<b._navigator.msMaxTouchPoints);
if(!b._mobileEnabled&&b.ctx&&(d||e)){
b._mobileEnabled=!1;
!b._mobileUnloaded&&44100!==b.ctx.sampleRate&&(b._mobileUnloaded=!0,b.unload());
b._scratchBuffer=b.ctx.createBuffer(1,1,22050);
var f=function(){
c._autoResume();
var d=b.ctx.createBufferSource();

d.buffer=b._scratchBuffer;
d.connect(b.ctx.destination);
"undefined"===typeof d.start?d.noteOn(0):d.start(0);
"function"===typeof b.ctx.resume&&b.ctx.resume();
d.onended=function(){
d.disconnect(0);
b._mobileEnabled=!0;
b.mobileAutoEnable=!1;
document.removeEventListener("touchstart",f,!0);
document.removeEventListener("touchend",f,!0)
}
};
document.addEventListener("touchstart",f,!0);
document.addEventListener("touchend",f,!0);
return b
}
},_autoSuspend:function(){
var b=this;
if(b.autoSuspend&&b.ctx&&"undefined"!==
typeof b.ctx.suspend&&c.usingWebAudio){
for(var d=0;
d<b._howls.length;
d++)if(b._howls[d]._webAudio)for(var e=0;
e<b._howls[d]._sounds.length;
e++)if(!b._howls[d]._sounds[e]._paused)return b;
b._suspendTimer&&clearTimeout(b._suspendTimer);
b._suspendTimer=setTimeout(function(){
b.autoSuspend&&(b._suspendTimer=null,b.state="suspending",b.ctx.suspend().then(function(){
b.state="suspended";
b._resumeAfterSuspend&&(delete b._resumeAfterSuspend,b._autoResume())
}))
},3E4);
return b
}
},_autoResume:function(){
var b=
this;
if(b.ctx&&"undefined"!==typeof b.ctx.resume&&c.usingWebAudio)return"running"===b.state&&b._suspendTimer?(clearTimeout(b._suspendTimer),b._suspendTimer=null):"suspended"===b.state?(b.ctx.resume().then(function(){
b.state="running";
for(var c=0;
c<b._howls.length;
c++)b._howls[c]._emit("resume")
}),b._suspendTimer&&(clearTimeout(b._suspendTimer),b._suspendTimer=null)):"suspending"===b.state&&(b._resumeAfterSuspend=!0),b
}
};
var c=new b,d=function(b){
!b.src||0===b.src.length?console.error("An array of source files must be passed with any new Howl."):
this.init(b)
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
d._preload="boolean"===typeof b.preload?b.preload:!0;
d._rate=b.rate||1;
d._sprite=b.sprite||{

};
d._src="string"!==typeof b.src?b.src:[b.src];
d._volume=void 0!==b.volume?b.volume:1;
d._xhrWithCredentials=b.xhrWithCredentials||!1;
d._duration=0;
d._state="unloaded";
d._sounds=[];
d._endTimers=
{

};
d._queue=[];
d._playLock=!1;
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
d._onplayerror=b.onplayerror?[{
fn:b.onplayerror
}]:[];
d._onpause=b.onpause?[{
fn:b.onpause
}]:[];
d._onplay=b.onplay?[{
fn:b.onplay
}]:[];
d._onstop=b.onstop?[{
fn:b.onstop
}]:[];
d._onmute=b.onmute?[{
fn:b.onmute
}]:[];
d._onvolume=b.onvolume?[{
fn:b.onvolume
}]:[];
d._onrate=b.onrate?[{
fn:b.onrate
}]:[];
d._onseek=b.onseek?
[{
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
var n,D;
if(this._format&&this._format[d])n=this._format[d];

else{
D=this._src[d];
if("string"!==typeof D){
this._emit("loaderror",null,"Non-string found in selected audio sources - ignoring.");
continue
}(n=/^data:audio\/([^;
,]+);
/i.exec(D))||(n=/\.([^.]+)$/.exec(D.split("?",1)[0]));
n&&(n=n[1].toLowerCase())
}n||console.warn('No file extension was found. Consider using the "format" property or specify an extension.');
if(n&&c.codecs(n)){
b=this._src[d];
break
}
}if(b){
this._src=b;
this._state="loading";
"https:"===window.location.protocol&&"http:"===b.slice(0,5)&&(this._html5=
!0,this._webAudio=!1);
new e(this);
if(this._webAudio){
var E=this,l=E._src;
if(f[l])E._duration=f[l].duration,p(E);
else if(/^data:[^;
]+;
base64,/.test(l)){
b=atob(l.split(",")[1]);
d=new Uint8Array(b.length);
for(n=0;
n<b.length;
++n)d[n]=b.charCodeAt(n);
g(d.buffer,E)
}else{
var Q=new XMLHttpRequest;
Q.open("GET",l,!0);
Q.withCredentials=E._xhrWithCredentials;
Q.responseType="arraybuffer";
Q.onload=function(){
var b=(Q.status+"")[0];
"0"!==b&&"2"!==b&&"3"!==b?E._emit("loaderror",null,"Failed loading audio file with status: "+
Q.status+"."):g(Q.response,E)
};
Q.onerror=function(){
E._webAudio&&(E._html5=!0,E._webAudio=!1,E._sounds=[],delete f[l],E.load())
};
try{
Q.send()
}catch(F){
Q.onerror()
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
for(var g=0,n=0;
n<e._sounds.length;
n++)e._sounds[n]._paused&&
!e._sounds[n]._ended&&(g++,f=e._sounds[n]._id);
1===g?b=null:f=null
}
}var p=f?e._soundById(f):e._inactiveSound();
if(!p)return null;
f&&!b&&(b=p._sprite||"__default");
if("loaded"!==e._state){
p._sprite=b;
p._ended=!1;
var F=p._id;
e._queue.push({
event:"play",action:function(){
e.play(F)
}
});
return F
}if(f&&!p._paused)return d||e._loadQueue("play"),p._id;
e._webAudio&&c._autoResume();
var s=Math.max(0,0<p._seek?p._seek:e._sprite[b][0]/1E3),J=Math.max(0,(e._sprite[b][0]+e._sprite[b][1])/1E3-s),L=1E3*J/Math.abs(p._rate);

p._paused=!1;
p._ended=!1;
p._sprite=b;
p._seek=s;
p._start=e._sprite[b][0]/1E3;
p._stop=(e._sprite[b][0]+e._sprite[b][1])/1E3;
p._loop=!(!p._loop&&!e._sprite[b][2]);
var R=p._node;
if(e._webAudio)f=function(){
e._refreshBuffer(p);
R.gain.setValueAtTime(p._muted||e._muted?0:p._volume,c.ctx.currentTime);
p._playStart=c.ctx.currentTime;
"undefined"===typeof R.bufferSource.start?p._loop?R.bufferSource.noteGrainOn(0,s,86400):R.bufferSource.noteGrainOn(0,s,J):p._loop?R.bufferSource.start(0,s,86400):R.bufferSource.start(0,
s,J);
Infinity!==L&&(e._endTimers[p._id]=setTimeout(e._ended.bind(e,p),L));
d||setTimeout(function(){
e._emit("play",p._id)
},0)
},"running"===c.state?f():(e.once("resume",f),e._clearTimer(p._id));
else{
var T=function(){
R.currentTime=s;
R.muted=p._muted||e._muted||c._muted||R.muted;
R.volume=p._volume*c.volume();
R.playbackRate=p._rate;
try{
var f=R.play();
if("undefined"!==typeof Promise&&f instanceof Promise){
e._playLock=!0;
var g=function(){
e._playLock=!1;
d||e._emit("play",p._id)
};
f.then(g,g)
}else d||e._emit("play",
p._id);
R.playbackRate=p._rate;
R.paused?e._emit("playerror",p._id,"Playback was unable to start. This is most commonly an issue on mobile devices where playback was not within a user interaction."):"__default"!==b||p._loop?e._endTimers[p._id]=setTimeout(e._ended.bind(e,p),L):(e._endTimers[p._id]=function(){
e._ended(p);
R.removeEventListener("ended",e._endTimers[p._id],!1)
},R.addEventListener("ended",e._endTimers[p._id],!1))
}catch(n){
e._emit("playerror",p._id,n)
}
},f=window&&window.ejecta||!R.readyState&&
c._navigator.isCocoonJS;
if(3<=R.readyState||f)T();
else{
var Y=function(){
T();
R.removeEventListener(c._canPlayEvent,Y,!1)
};
R.addEventListener(c._canPlayEvent,Y,!1);
e._clearTimer(p._id)
}
}return p._id
},pause:function(b,c){
var d=this;
if("loaded"!==d._state||d._playLock)return d._queue.push({
event:"pause",action:function(){
d.pause(b)
}
}),d;
for(var e=d._getSoundIds(b),f=0;
f<e.length;
f++){
d._clearTimer(e[f]);
var g=d._soundById(e[f]);
if(g&&!g._paused&&(g._seek=d.seek(e[f]),g._rateSeek=0,g._paused=!0,d._stopFade(e[f]),
g._node))if(d._webAudio){
if(!g._node.bufferSource)continue;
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
}),d;
for(var e=d._getSoundIds(b),f=0;
f<e.length;
f++){
d._clearTimer(e[f]);
var g=
d._soundById(e[f]);
if(g){
g._seek=g._start||0;
g._rateSeek=0;
g._paused=!0;
g._ended=!0;
d._stopFade(e[f]);
if(g._node)if(d._webAudio)g._node.bufferSource&&("undefined"===typeof g._node.bufferSource.stop?g._node.bufferSource.noteOff(0):g._node.bufferSource.stop(0),d._cleanBuffer(g._node));
else if(!isNaN(g._node.duration)||Infinity===g._node.duration)g._node.currentTime=g._start||0,g._node.pause();
c||d._emit("stop",g._id)
}
}return d
},mute:function(b,d){
var e=this;
if("loaded"!==e._state)return e._queue.push({
event:"mute",
action:function(){
e.mute(b,d)
}
}),e;
if("undefined"===typeof d)if("boolean"===typeof b)e._muted=b;
else return e._muted;
for(var f=e._getSoundIds(d),g=0;
g<f.length;
g++){
var n=e._soundById(f[g]);
n&&(n._muted=b,n._interval&&e._stopFade(n._id),e._webAudio&&n._node?n._node.gain.setValueAtTime(b?0:n._volume,c.ctx.currentTime):n._node&&(n._node.muted=c._muted?!0:b),e._emit("mute",n._id))
}return e
},volume:function(){
var b=this,d=arguments,e,f;
if(0===d.length)return b._volume;
1===d.length||2===d.length&&"undefined"===
typeof d[1]?0<=b._getSoundIds().indexOf(d[0])?f=parseInt(d[0],10):e=parseFloat(d[0]):2<=d.length&&(e=parseFloat(d[0]),f=parseInt(d[1],10));
var g;
if("undefined"!==typeof e&&0<=e&&1>=e){
if("loaded"!==b._state)return b._queue.push({
event:"volume",action:function(){
b.volume.apply(b,d)
}
}),b;
"undefined"===typeof f&&(b._volume=e);
f=b._getSoundIds(f);
for(var n=0;
n<f.length;
n++)if(g=b._soundById(f[n]))g._volume=e,d[2]||b._stopFade(f[n]),b._webAudio&&g._node&&!g._muted?g._node.gain.setValueAtTime(e,c.ctx.currentTime):
g._node&&!g._muted&&(g._node.volume=e*c.volume()),b._emit("volume",g._id)
}else return(g=f?b._soundById(f):b._sounds[0])?g._volume:0;
return b
},fade:function(b,d,e,f){
var g=this;
if("loaded"!==g._state)return g._queue.push({
event:"fade",action:function(){
g.fade(b,d,e,f)
}
}),g;
g.volume(b,f);
for(var n=g._getSoundIds(f),p=0;
p<n.length;
p++){
var F=g._soundById(n[p]);
if(F){
f||g._stopFade(n[p]);
if(g._webAudio&&!F._muted){
var s=c.ctx.currentTime,J=s+e/1E3;
F._volume=b;
F._node.gain.setValueAtTime(b,s);
F._node.gain.linearRampToValueAtTime(d,
J)
}g._startFadeInterval(F,b,d,e,n[p],"undefined"===typeof f)
}
}return g
},_startFadeInterval:function(b,c,d,e,f,g){
var n=this,p=c,s=d-c;
f=Math.abs(s/0.01);
f=Math.max(4,0<f?e/f:e);
var J=Date.now();
b._fadeTo=d;
b._interval=setInterval(function(){
var f=(Date.now()-J)/e;
J=Date.now();
p+=s*f;
p=Math.max(0,p);
p=Math.min(1,p);
p=Math.round(100*p)/100;
n._webAudio?b._volume=p:n.volume(p,b._id,!0);
g&&(n._volume=p);
if(d<c&&p<=d||d>c&&p>=d)clearInterval(b._interval),b._interval=null,b._fadeTo=null,n.volume(d,b._id),
n._emit("fade",b._id)
},f)
},_stopFade:function(b){
var d=this._soundById(b);
d&&d._interval&&(this._webAudio&&d._node.gain.cancelScheduledValues(c.ctx.currentTime),clearInterval(d._interval),d._interval=null,this.volume(d._fadeTo,b),d._fadeTo=null,this._emit("fade",b));
return this
},loop:function(){
var b=arguments,c,d;
if(0===b.length)return this._loop;
if(1===b.length)if("boolean"===typeof b[0])this._loop=c=b[0];
else return(b=this._soundById(parseInt(b[0],10)))?b._loop:!1;
else 2===b.length&&(c=b[0],d=
parseInt(b[1],10));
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
if("loaded"!==b._state)return b._queue.push({
event:"rate",action:function(){
b.rate.apply(b,d)
}
}),b;
"undefined"===typeof f&&(b._rate=e);
f=b._getSoundIds(f);
for(var n=0;
n<f.length;
n++)if(g=b._soundById(f[n])){
g._rateSeek=b.seek(f[n]);
g._playStart=b._webAudio?c.ctx.currentTime:g._playStart;
g._rate=e;
b._webAudio&&g._node&&g._node.bufferSource?g._node.bufferSource.playbackRate.setValueAtTime(e,c.ctx.currentTime):g._node&&(g._node.playbackRate=e);
var p=b.seek(f[n]),p=1E3*((b._sprite[g._sprite][0]+
b._sprite[g._sprite][1])/1E3-p)/Math.abs(g._rate);
if(b._endTimers[f[n]]||!g._paused)b._clearTimer(f[n]),b._endTimers[f[n]]=setTimeout(b._ended.bind(b,g),p);
b._emit("rate",g._id)
}
}else return(g=b._soundById(f))?g._rate:b._rate;
return b
},seek:function(){
var b=this,d=arguments,e,f;
0===d.length?f=b._sounds[0]._id:1===d.length?0<=b._getSoundIds().indexOf(d[0])?f=parseInt(d[0],10):b._sounds.length&&(f=b._sounds[0]._id,e=parseFloat(d[0])):2===d.length&&(e=parseFloat(d[0]),f=parseInt(d[1],10));
if("undefined"===
typeof f)return b;
if("loaded"!==b._state)return b._queue.push({
event:"seek",action:function(){
b.seek.apply(b,d)
}
}),b;
var g=b._soundById(f);
if(g)if("number"===typeof e&&0<=e){
var n=b.playing(f);
n&&b.pause(f,!0);
g._seek=e;
g._ended=!1;
b._clearTimer(f);
n&&b.play(f,!0);
!b._webAudio&&g._node&&(g._node.currentTime=e);
if(n&&!b._webAudio){
var p=function(){
b._playLock?setTimeout(p,0):b._emit("seek",f)
};
setTimeout(p,0)
}else b._emit("seek",f)
}else return b._webAudio?(e=b.playing(f)?c.ctx.currentTime-g._playStart:
0,g._seek+((g._rateSeek?g._rateSeek-g._seek:0)+e*Math.abs(g._rate))):g._node.currentTime;
return b
},playing:function(b){
if("number"===typeof b)return(b=this._soundById(b))?!b._paused:!1;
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
b[d]._paused||this.stop(b[d]._id);

this._webAudio||(/MSIE |Trident\//.test(c._navigator&&c._navigator.userAgent)||(b[d]._node.src="data:audio/wav;
base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA"),b[d]._node.removeEventListener("error",b[d]._errorFn,!1),b[d]._node.removeEventListener(c._canPlayEvent,b[d]._loadFn,!1));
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
var e=this["_on"+b],f=0;
"number"===typeof c&&(d=c,c=null);
if(c||d)for(f=0;
f<e.length;
f++){
if(b=d===e[f].id,c===e[f].fn&&b||!c&&b){
e.splice(f,1);
break
}
}else if(b)this["_on"+b]=[];
else{
c=Object.keys(this);
for(f=0;
f<c.length;
f++)0===c[f].indexOf("_on")&&Array.isArray(this[c[f]])&&(this[c[f]]=[])
}return this
},
once:function(b,c,d){
this.on(b,c,d,1);
return this
},_emit:function(b,c,d){
for(var e=this["_on"+b],f=e.length-1;
0<=f;
f--)if(!e[f].id||e[f].id===c||"load"===b)setTimeout(function(b){
b.call(this,c,d)
}.bind(this,e[f].fn),0),e[f].once&&this.off(b,e[f].fn,e[f].id);
this._loadQueue(b);
return this
},_loadQueue:function(b){
if(0<this._queue.length){
var c=this._queue[0];
c.event===b&&(this._queue.shift(),this._loadQueue());
b||c.action()
}return this
},_ended:function(b){
var d=b._sprite;
if(!this._webAudio&&b._node&&
!b._node.paused&&!b._node.ended&&b._node.currentTime<b._stop)return setTimeout(this._ended.bind(this,b),100),this;
d=!(!b._loop&&!this._sprite[d][2]);
this._emit("end",b._id);
!this._webAudio&&d&&this.stop(b._id,!0).play(b._id);
if(this._webAudio&&d){
this._emit("play",b._id);
b._seek=b._start||0;
b._rateSeek=0;
b._playStart=c.ctx.currentTime;
var e=1E3*(b._stop-b._start)/Math.abs(b._rate);
this._endTimers[b._id]=setTimeout(this._ended.bind(this,b),e)
}this._webAudio&&!d&&(b._paused=!0,b._ended=!0,b._seek=b._start||
0,b._rateSeek=0,this._clearTimer(b._id),this._cleanBuffer(b._node),c._autoSuspend());
!this._webAudio&&!d&&this.stop(b._id);
return this
},_clearTimer:function(b){
if(this._endTimers[b]){
if("function"!==typeof this._endTimers[b])clearTimeout(this._endTimers[b]);
else{
var c=this._soundById(b);
c&&c._node&&c._node.removeEventListener("ended",this._endTimers[b],!1)
}delete this._endTimers[b]
}return this
},_soundById:function(b){
for(var c=0;
c<this._sounds.length;
c++)if(b===this._sounds[c]._id)return this._sounds[c];

return null
},_inactiveSound:function(){
this._drain();
for(var b=0;
b<this._sounds.length;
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
if("undefined"===
typeof b){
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
b._node.bufferSource.playbackRate.setValueAtTime(b._rate,c.ctx.currentTime);
return this
},
_cleanBuffer:function(b){
if(c._scratchBuffer){
b.bufferSource.onended=null;
b.bufferSource.disconnect(0);
try{
b.bufferSource.buffer=c._scratchBuffer
}catch(d){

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
this._rate=b._rate;
this._seek=0;
this._ended=this._paused=!0;
this._sprite="__default";
this._id=++c._counter;
b._sounds.push(this);
this.create();
return this
},
create:function(){
var b=this._parent,d=c._muted||this._muted||this._parent._muted?0:this._volume;
b._webAudio?(this._node="undefined"===typeof c.ctx.createGain?c.ctx.createGainNode():c.ctx.createGain(),this._node.gain.setValueAtTime(d,c.ctx.currentTime),this._node.paused=!0,this._node.connect(c.masterGain)):(this._node=new Audio,this._errorFn=this._errorListener.bind(this),this._node.addEventListener("error",this._errorFn,!1),this._loadFn=this._loadListener.bind(this),this._node.addEventListener(c._canPlayEvent,
this._loadFn,!1),this._node.src=b._src,this._node.preload="auto",this._node.volume=d*c.volume(),this._node.load());
return this
},reset:function(){
var b=this._parent;
this._muted=b._muted;
this._loop=b._loop;
this._volume=b._volume;
this._rate=b._rate;
this._rateSeek=this._seek=0;
this._ended=this._paused=!0;
this._sprite="__default";
this._id=++c._counter;
return this
},_errorListener:function(){
this._parent._emit("loaderror",this._id,this._node.error?this._node.error.code:0);
this._node.removeEventListener("error",
this._errorFn,!1)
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

},g=function(b,d){
c.ctx.decodeAudioData(b,function(b){
b&&0<d._sounds.length&&(f[d._src]=b,p(d,b))
},function(){
d._emit("loaderror",null,"Decoding audio data failed.")
})
},
p=function(b,c){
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
c.usingWebAudio&&(c.masterGain="undefined"===typeof c.ctx.createGain?c.ctx.createGainNode():c.ctx.createGain(),c.masterGain.gain.setValueAtTime(c._muted?0:1,c.ctx.currentTime),c.masterGain.connect(c.ctx.destination));
c._setup()
};
"function"===typeof define&&define.amd&&define([],function(){
return{
Howler:c,
Howl:d
}
});
"undefined"!==typeof exports&&(exports.Howler=c,exports.Howl=d);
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
if("number"===typeof b)this._pos=[b,c,d],"undefined"!==typeof this.ctx.listener.positionX?
(this.ctx.listener.positionX.setTargetAtTime(this._pos[0],Howler.ctx.currentTime,0.1),this.ctx.listener.positionY.setTargetAtTime(this._pos[1],Howler.ctx.currentTime,0.1),this.ctx.listener.positionZ.setTargetAtTime(this._pos[2],Howler.ctx.currentTime,0.1)):this.ctx.listener.setPosition(this._pos[0],this._pos[1],this._pos[2]);
else return this._pos;
return this
};
HowlerGlobal.prototype.orientation=function(b,c,d,e,j,z){
if(!this.ctx||!this.ctx.listener)return this;
var A=this._orientation;
c="number"!==
typeof c?A[1]:c;
d="number"!==typeof d?A[2]:d;
e="number"!==typeof e?A[3]:e;
j="number"!==typeof j?A[4]:j;
z="number"!==typeof z?A[5]:z;
if("number"===typeof b)this._orientation=[b,c,d,e,j,z],"undefined"!==typeof this.ctx.listener.forwardX?(this.ctx.listener.forwardX.setTargetAtTime(b,Howler.ctx.currentTime,0.1),this.ctx.listener.forwardY.setTargetAtTime(c,Howler.ctx.currentTime,0.1),this.ctx.listener.forwardZ.setTargetAtTime(d,Howler.ctx.currentTime,0.1),this.ctx.listener.upX.setTargetAtTime(b,Howler.ctx.currentTime,
0.1),this.ctx.listener.upY.setTargetAtTime(c,Howler.ctx.currentTime,0.1),this.ctx.listener.upZ.setTargetAtTime(d,Howler.ctx.currentTime,0.1)):this.ctx.listener.setOrientation(b,c,d,e,j,z);
else return A;
return this
};
var b=Howl.prototype.init;
Howl.prototype.init=function(c){
this._orientation=c.orientation||[1,0,0];
this._stereo=c.stereo||null;
this._pos=c.pos||null;
this._pannerAttr={
coneInnerAngle:"undefined"!==typeof c.coneInnerAngle?c.coneInnerAngle:360,coneOuterAngle:"undefined"!==typeof c.coneOuterAngle?
c.coneOuterAngle:360,coneOuterGain:"undefined"!==typeof c.coneOuterGain?c.coneOuterGain:0,distanceModel:"undefined"!==typeof c.distanceModel?c.distanceModel:"inverse",maxDistance:"undefined"!==typeof c.maxDistance?c.maxDistance:1E4,panningModel:"undefined"!==typeof c.panningModel?c.panningModel:"HRTF",refDistance:"undefined"!==typeof c.refDistance?c.refDistance:1,rolloffFactor:"undefined"!==typeof c.rolloffFactor?c.rolloffFactor:1
};
this._onstereo=c.onstereo?[{
fn:c.onstereo
}]:[];
this._onpos=c.onpos?
[{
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
d.stereo(b,c)
}
}),d;
var n="undefined"===typeof Howler.ctx.createStereoPanner?"spatial":"stereo";
if("undefined"===typeof c)if("number"===typeof b)d._stereo=b,d._pos=[b,0,0];
else return d._stereo;
for(var j=d._getSoundIds(c),z=0;
z<j.length;
z++){
var A=d._soundById(j[z]);

if(A)if("number"===typeof b)A._stereo=b,A._pos=[b,0,0],A._node&&(A._pannerAttr.panningModel="equalpower",(!A._panner||!A._panner.pan)&&e(A,n),"spatial"===n?(A._panner.positionX.setValueAtTime(b,Howler.ctx.currentTime),A._panner.positionY.setValueAtTime(0,Howler.ctx.currentTime),A._panner.positionZ.setValueAtTime(0,Howler.ctx.currentTime)):A._panner.pan.setValueAtTime(b,Howler.ctx.currentTime)),d._emit("stereo",A._id);
else return A._stereo
}return d
};
Howl.prototype.pos=function(b,c,d,n){
var j=this;

if(!j._webAudio)return j;
if("loaded"!==j._state)return j._queue.push({
event:"pos",action:function(){
j.pos(b,c,d,n)
}
}),j;
c="number"!==typeof c?0:c;
d="number"!==typeof d?-0.5:d;
if("undefined"===typeof n)if("number"===typeof b)j._pos=[b,c,d];
else return j._pos;
for(var z=j._getSoundIds(n),A=0;
A<z.length;
A++){
var D=j._soundById(z[A]);
if(D)if("number"===typeof b)D._pos=[b,c,d],D._node&&((!D._panner||D._panner.pan)&&e(D,"spatial"),D._panner.positionX.setValueAtTime(b,Howler.ctx.currentTime),D._panner.positionY.setValueAtTime(c,
Howler.ctx.currentTime),D._panner.positionZ.setValueAtTime(d,Howler.ctx.currentTime)),j._emit("pos",D._id);
else return D._pos
}return j
};
Howl.prototype.orientation=function(b,c,d,n){
var j=this;
if(!j._webAudio)return j;
if("loaded"!==j._state)return j._queue.push({
event:"orientation",action:function(){
j.orientation(b,c,d,n)
}
}),j;
c="number"!==typeof c?j._orientation[1]:c;
d="number"!==typeof d?j._orientation[2]:d;
if("undefined"===typeof n)if("number"===typeof b)j._orientation=[b,c,d];
else return j._orientation;

for(var z=j._getSoundIds(n),A=0;
A<z.length;
A++){
var D=j._soundById(z[A]);
if(D)if("number"===typeof b)D._orientation=[b,c,d],D._node&&(D._panner||(D._pos||(D._pos=j._pos||[0,0,-0.5]),e(D,"spatial")),D._panner.orientationX.setValueAtTime(b,Howler.ctx.currentTime),D._panner.orientationY.setValueAtTime(c,Howler.ctx.currentTime),D._panner.orientationZ.setValueAtTime(d,Howler.ctx.currentTime)),j._emit("orientation",D._id);
else return D._orientation
}return j
};
Howl.prototype.pannerAttr=function(){
var b=arguments,
c,d;
if(!this._webAudio)return this;
if(0===b.length)return this._pannerAttr;
if(1===b.length)if("object"===typeof b[0])c=b[0],"undefined"===typeof d&&(c.pannerAttr||(c.pannerAttr={
coneInnerAngle:c.coneInnerAngle,coneOuterAngle:c.coneOuterAngle,coneOuterGain:c.coneOuterGain,distanceModel:c.distanceModel,maxDistance:c.maxDistance,refDistance:c.refDistance,rolloffFactor:c.rolloffFactor,panningModel:c.panningModel
}),this._pannerAttr={
coneInnerAngle:"undefined"!==typeof c.pannerAttr.coneInnerAngle?c.pannerAttr.coneInnerAngle:
this._coneInnerAngle,coneOuterAngle:"undefined"!==typeof c.pannerAttr.coneOuterAngle?c.pannerAttr.coneOuterAngle:this._coneOuterAngle,coneOuterGain:"undefined"!==typeof c.pannerAttr.coneOuterGain?c.pannerAttr.coneOuterGain:this._coneOuterGain,distanceModel:"undefined"!==typeof c.pannerAttr.distanceModel?c.pannerAttr.distanceModel:this._distanceModel,maxDistance:"undefined"!==typeof c.pannerAttr.maxDistance?c.pannerAttr.maxDistance:this._maxDistance,refDistance:"undefined"!==typeof c.pannerAttr.refDistance?
c.pannerAttr.refDistance:this._refDistance,rolloffFactor:"undefined"!==typeof c.pannerAttr.rolloffFactor?c.pannerAttr.rolloffFactor:this._rolloffFactor,panningModel:"undefined"!==typeof c.pannerAttr.panningModel?c.pannerAttr.panningModel:this._panningModel
});
else return(b=this._soundById(parseInt(b[0],10)))?b._pannerAttr:this._pannerAttr;
else 2===b.length&&(c=b[0],d=parseInt(b[1],10));
d=this._getSoundIds(d);
for(var n=0;
n<d.length;
n++)if(b=this._soundById(d[n])){
var j=b._pannerAttr,j={
coneInnerAngle:"undefined"!==
typeof c.coneInnerAngle?c.coneInnerAngle:j.coneInnerAngle,coneOuterAngle:"undefined"!==typeof c.coneOuterAngle?c.coneOuterAngle:j.coneOuterAngle,coneOuterGain:"undefined"!==typeof c.coneOuterGain?c.coneOuterGain:j.coneOuterGain,distanceModel:"undefined"!==typeof c.distanceModel?c.distanceModel:j.distanceModel,maxDistance:"undefined"!==typeof c.maxDistance?c.maxDistance:j.maxDistance,refDistance:"undefined"!==typeof c.refDistance?c.refDistance:j.refDistance,rolloffFactor:"undefined"!==typeof c.rolloffFactor?
c.rolloffFactor:j.rolloffFactor,panningModel:"undefined"!==typeof c.panningModel?c.panningModel:j.panningModel
},z=b._panner;
z?(z.coneInnerAngle=j.coneInnerAngle,z.coneOuterAngle=j.coneOuterAngle,z.coneOuterGain=j.coneOuterGain,z.distanceModel=j.distanceModel,z.maxDistance=j.maxDistance,z.refDistance=j.refDistance,z.rolloffFactor=j.rolloffFactor,z.panningModel=j.panningModel):(b._pos||(b._pos=this._pos||[0,0,-0.5]),e(b,"spatial"))
}return this
};
var c=Sound.prototype.init;
Sound.prototype.init=function(){
var b=
this._parent;
this._orientation=b._orientation;
this._stereo=b._stereo;
this._pos=b._pos;
this._pannerAttr=b._pannerAttr;
c.call(this);
this._stereo?b.stereo(this._stereo):this._pos&&b.pos(this._pos[0],this._pos[1],this._pos[2],this._id)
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
"spatial"===(c||"spatial")?(b._panner=Howler.ctx.createPanner(),b._panner.coneInnerAngle=
b._pannerAttr.coneInnerAngle,b._panner.coneOuterAngle=b._pannerAttr.coneOuterAngle,b._panner.coneOuterGain=b._pannerAttr.coneOuterGain,b._panner.distanceModel=b._pannerAttr.distanceModel,b._panner.maxDistance=b._pannerAttr.maxDistance,b._panner.refDistance=b._pannerAttr.refDistance,b._panner.rolloffFactor=b._pannerAttr.rolloffFactor,b._panner.panningModel=b._pannerAttr.panningModel,b._panner.positionX.setValueAtTime(b._pos[0],Howler.ctx.currentTime),b._panner.positionY.setValueAtTime(b._pos[1],Howler.ctx.currentTime),
b._panner.positionZ.setValueAtTime(b._pos[2],Howler.ctx.currentTime),b._panner.orientationX.setValueAtTime(b._orientation[0],Howler.ctx.currentTime),b._panner.orientationY.setValueAtTime(b._orientation[1],Howler.ctx.currentTime),b._panner.orientationZ.setValueAtTime(b._orientation[2],Howler.ctx.currentTime)):(b._panner=Howler.ctx.createStereoPanner(),b._panner.pan.setValueAtTime(b._stereo,Howler.ctx.currentTime));
b._panner.connect(b._node);
b._paused||b._parent.pause(b._id,!0).play(b._id,!0)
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
var g=ig.$new("canvas");
g.width=b.width;
g.height=b.height;
var l=g.getContext("2d");
ig.System.SCALE.CRISP(g,l);
var p=ig.getVendorAttribute(l,"backingStorePixelRatio")||1;
ig.normalizeVendorAttribute(l,"getImageDataHD");
var F=b.width/p,s=b.height/p;
g.width=Math.ceil(F);
g.height=Math.ceil(s);
l.drawImage(b,0,0,F,s);
return 1===p?l.getImageData(c,d,e,f):l.getImageDataHD(c,d,e,f)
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
f++)d=ig.modules[g[f]],(!d||!d.loaded)&&e.push(g[f]);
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
var g=c++;
d[g]=!0;
var p=function(){
d[g]&&(b.requestAnimationFrame(p,f),e())
};
b.requestAnimationFrame(p,f);
return g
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
})?/\bparent\b/:/.*/,g=0;
b.ig.Class=function(){

};
var p=function(b){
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
}var z=this.prototype;
e=!0;

var A=new this;
e=!1;
for(var D in c)A[D]="function"==typeof c[D]&&"function"==typeof z[D]&&f.test(c[D])?function(b,c){
return function(){
var d=this.parent;
this.parent=z[b];
var e=c.apply(this,arguments);
this.parent=d;
return e
}
}(D,c[D]):c[D];
d.prototype=A;
d.prototype.constructor=d;
d.extend=b.ig.Class.extend;
d.inject=p;
d.classId=A.classId=++g;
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
for(var g=f.getContext("2d"),p=g.getImageData(0,0,d,e),n=0;
n<e;
n++)for(var j=0;
j<d;
j++){
var z=4*(Math.floor(n/b)*this.width+Math.floor(j/b)),A=4*(n*d+j);
p.data[A]=c.data[z];
p.data[A+1]=c.data[z+1];
p.data[A+2]=c.data[z+2];
p.data[A+3]=c.data[z+3]
}g.putImageData(p,0,0);
this.data=f
},draw:function(b,c,d,e,f,g){
if(this.loaded){
var p=ig.system.scale;
f=(f?f:this.width)*p;
g=(g?g:this.height)*p;
ig.system.context.drawImage(this.data,
d?d*p:0,e?e*p:0,f,g,ig.system.getDrawPos(b),ig.system.getDrawPos(c),f,g);
ig.Image.drawCount++
}
},drawTile:function(b,c,d,e,f,g,p){
f=f?f:e;
if(this.loaded&&!(e>this.width||f>this.height)){
var n=ig.system.scale,j=Math.floor(e*n),z=Math.floor(f*n),A=g?-1:1,D=p?-1:1;
if(g||p)ig.system.context.save(),ig.system.context.scale(A,D);
ig.system.context.drawImage(this.data,Math.floor(d*e)%this.width*n,Math.floor(d*e/this.width)*f*n,j,z,ig.system.getDrawPos(b)*A-(g?j:0),ig.system.getDrawPos(c)*D-(p?z:0),j,z);
(g||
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
for(var f=this.height+this.lineSpacing,g=0;
g<b.length;
g++)this.draw(b[g],c,d+g*f,e)
}else{
if(e==ig.Font.ALIGN.RIGHT||e==ig.Font.ALIGN.CENTER)g=this._widthForLine(b),c-=e==ig.Font.ALIGN.CENTER?g/2:g;
1!==this.alpha&&(ig.system.context.globalAlpha=this.alpha);
for(g=0;
g<b.length;
g++)e=b.charCodeAt(g),
c+=this._drawChar(e-this.firstChar,c,d);
1!==this.alpha&&(ig.system.context.globalAlpha=1);
ig.Image.drawCount+=b.length
}
},_drawChar:function(b,c,d){
if(!this.loaded||0>b||b>=this.indices.length)return 0;
var e=ig.system.scale,f=this.widthMap[b]*e,g=(this.height-2)*e;
ig.system.context.drawImage(this.data,this.indices[b]*e,0,f,g,ig.system.getDrawPos(c),ig.system.getDrawPos(d),f,g);
return this.widthMap[b]+this.letterSpacing
},_loadMetrics:function(b){
this.height=b.height-1;
this.widthMap=[];
this.indices=
[];
for(var c=ig.getImagePixels(b,0,b.height-1,b.width,1),d=0,e=0,f=0;
f<b.width;
f++){
var g=4*f+3;
127<c.data[g]?e++:128>c.data[g]&&e&&(this.widthMap.push(e),this.indices.push(f-e),d++,e=0)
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
}var g=new Audio(e);
d&&(g.addEventListener("canplaythrough",function n(c){
g.removeEventListener("canplaythrough",n,!1);
d(b,!0,c)
},!1),g.addEventListener("error",function(c){
d(b,!1,c)
},!1));
g.preload="auto";
g.load();
this.clips[b]=[g];
if(c)for(c=1;
c<ig.Sound.channels;
c++)f=new Audio(e),f.load(),this.clips[b].push(f);
return g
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
ig.main=function(b,c,d,e,f,g,p){
ig.system=new ig.System(b,d,e,f,g||1);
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
for(var g in this.tiledef)g|0>this.lastSlope&&(this.lastSlope=g|0)
},trace:function(b,c,f,g,p,n){
var j={
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:b,y:c
},tile:{
x:0,y:0
}
},z=Math.ceil(Math.max(Math.abs(f),Math.abs(g))/this.tilesize);
if(1<z)for(var A=f/z,D=g/z,E=0;
E<z&&(A||D)&&!(this._traceStep(j,
b,c,A,D,p,n,f,g,E),b=j.pos.x,c=j.pos.y,j.collision.x&&(f=A=0),j.collision.y&&(g=D=0),j.collision.slope);
E++);
else this._traceStep(j,b,c,f,g,p,n,f,g,0);
return j
},_traceStep:function(b,c,f,g,p,n,j,z,A,D){
b.pos.x+=g;
b.pos.y+=p;
var E=0;
if(g){
var l=0<g?n:0,Q=0>g?this.tilesize:0,E=Math.max(Math.floor(f/this.tilesize),0),F=Math.min(Math.ceil((f+j)/this.tilesize),this.height);
g=Math.floor((b.pos.x+l)/this.tilesize);
var s=Math.floor((c+l)/this.tilesize);
if(0<D||g==s||0>s||s>=this.width)s=-1;
if(0<=g&&g<this.width)for(var J=
E;
J<F&&!(-1!=s&&(E=this.data[J][s],1<E&&E<=this.lastSlope&&this._checkTileDef(b,E,c,f,z,A,n,j,s,J)));
J++)if(E=this.data[J][g],1==E||E>this.lastSlope||1<E&&this._checkTileDef(b,E,c,f,z,A,n,j,g,J)){
if(1<E&&E<=this.lastSlope&&b.collision.slope)break;
b.collision.x=!0;
b.tile.x=E;
c=b.pos.x=g*this.tilesize-l+Q;
z=0;
break
}
}if(p){
l=0<p?j:0;
p=0>p?this.tilesize:0;
E=Math.max(Math.floor(b.pos.x/this.tilesize),0);
Q=Math.min(Math.ceil((b.pos.x+n)/this.tilesize),this.width);
J=Math.floor((b.pos.y+l)/this.tilesize);

F=Math.floor((f+l)/this.tilesize);
if(0<D||J==F||0>F||F>=this.height)F=-1;
if(0<=J&&J<this.height)for(g=E;
g<Q&&!(-1!=F&&(E=this.data[F][g],1<E&&E<=this.lastSlope&&this._checkTileDef(b,E,c,f,z,A,n,j,g,F)));
g++)if(E=this.data[J][g],1==E||E>this.lastSlope||1<E&&this._checkTileDef(b,E,c,f,z,A,n,j,g,J)){
if(1<E&&E<=this.lastSlope&&b.collision.slope)break;
b.collision.y=!0;
b.tile.y=E;
b.pos.y=J*this.tilesize-l+p;
break
}
}
},_checkTileDef:function(b,c,f,g,p,n,j,z,A,D){
var E=this.tiledef[c];
if(!E)return!1;
c=(E[2]-
E[0])*this.tilesize;
var l=(E[3]-E[1])*this.tilesize,Q=E[4];
j=f+p+(0>l?j:0)-(A+E[0])*this.tilesize;
z=g+n+(0<c?z:0)-(D+E[1])*this.tilesize;
if(0<c*z-l*j){
if(0>p*-l+n*c)return Q;
A=Math.sqrt(c*c+l*l);
D=l/A;
A=-c/A;
var F=j*D+z*A,E=D*F,F=A*F;
if(E*E+F*F>=p*p+n*n)return Q||0.5>c*(z-n)-l*(j-p);
b.pos.x=f+p-E;
b.pos.y=g+n-F;
b.collision.slope={
x:c,y:l,nx:D,ny:A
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
trace:function(b,c,f,g){
return{
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:b+f,y:c+g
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
for(var g=0;
g<d;
g++)this.preRenderedChunks[f][g]=this.preRenderChunk(g,f,g==d-1?b-g*this.chunkSize:this.chunkSize,f==e-1?
c-f*this.chunkSize:this.chunkSize)
}
},preRenderChunk:function(b,c,d,e){
var f=d/this.tilesize/ig.system.scale+1,g=e/this.tilesize/ig.system.scale+1,p=b*this.chunkSize/ig.system.scale%this.tilesize,n=c*this.chunkSize/ig.system.scale%this.tilesize;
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
e++)for(var z=0;
z<g;
z++)if(e+b<this.width&&z+c<this.height){
var A=this.data[z+c][e+b];
A&&this.tiles.drawTile(e*this.tilesize-p,z*this.tilesize-n,A-1,this.tilesize)
}ig.system.context=d;
return j
},draw:function(){
this.tiles.loaded&&this.enabled&&(this.preRender?this.drawPreRendered():this.drawTiled())
},drawPreRendered:function(){
this.preRenderedChunks||this.preRenderMapToChunks();
var b=ig.system.getDrawPos(this.scroll.x),c=ig.system.getDrawPos(this.scroll.y);
if(this.repeat)var d=
this.width*this.tilesize*ig.system.scale,b=(b%d+d)%d,d=this.height*this.tilesize*ig.system.scale,c=(c%d+d)%d;
var d=Math.max(Math.floor(b/this.chunkSize),0),e=Math.max(Math.floor(c/this.chunkSize),0),f=Math.ceil((b+ig.system.realWidth)/this.chunkSize),g=Math.ceil((c+ig.system.realHeight)/this.chunkSize),p=this.preRenderedChunks[0].length,n=this.preRenderedChunks.length;
this.repeat||(f=Math.min(f,p),g=Math.min(g,n));
for(var j=0;
e<g;
e++){
for(var z=0,A=d;
A<f;
A++){
var D=this.preRenderedChunks[e%n][A%p],
E=-b+A*this.chunkSize-z,l=-c+e*this.chunkSize-j;
ig.system.context.drawImage(D,E,l);
ig.Image.drawCount++;
this.debugChunks&&(ig.system.context.strokeStyle="#f0f",ig.system.context.strokeRect(E,l,this.chunkSize,this.chunkSize));
this.repeat&&D.width<this.chunkSize&&E+D.width<ig.system.realWidth&&(z+=this.chunkSize-D.width,f++)
}this.repeat&&D.height<this.chunkSize&&l+D.height<ig.system.realHeight&&(j+=this.chunkSize-D.height,g++)
}
},drawTiled:function(){
for(var b=0,c=null,d=(this.scroll.x/this.tilesize).toInt(),
e=(this.scroll.y/this.tilesize).toInt(),f=this.scroll.x%this.tilesize,g=this.scroll.y%this.tilesize,p=-f-this.tilesize,f=ig.system.width+this.tilesize-f,n=ig.system.height+this.tilesize-g,j=-1,g=-g-this.tilesize;
g<n;
j++,g+=this.tilesize){
var z=j+e;
if(z>=this.height||0>z){
if(!this.repeat)continue;
z=(z%this.height+this.height)%this.height
}for(var A=-1,D=p;
D<f;
A++,D+=this.tilesize){
b=A+d;
if(b>=this.width||0>b){
if(!this.repeat)continue;
b=(b%this.width+this.width)%this.width
}if(b=this.data[z][b])(c=this.anims[b-
1])?c.draw(D,g):this.tiles.drawTile(D,g,b-1,this.tilesize)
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

},f=Math.floor(d.pos.y/this.cellSize),g=Math.floor((d.pos.x+d.size.x)/this.cellSize)+1,p=Math.floor((d.pos.y+d.size.y)/this.cellSize)+1,n=Math.floor(d.pos.x/this.cellSize);
n<g;
n++)for(var j=f;
j<p;
j++)if(b[n])if(b[n][j]){
for(var z=b[n][j],A=0;
A<z.length;
A++)d.touches(z[A])&&!e[z[A].id]&&(e[z[A].id]=!0,ig.Entity.checkPair(d,z[A]));
z.push(d)
}else b[n][j]=[d];
else b[n]={

},b[n][j]=[d]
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

ig.module("plugins.patches.windowfocus-onMouseDown-patch").requires("impact.input").defines(function(){
var b=!1;
try{
b=window.self!==window.top,!1===b&&(b=0<window.frames.length)
}catch(c){
b=!0
}ig.Input.inject({
keydown:function(c){
var e=c.target.tagName;
if(!("INPUT"==e||"TEXTAREA"==e))if(e="keydown"==c.type?c.keyCode:2==c.button?ig.KEY.MOUSE2:ig.KEY.MOUSE1,b&&0>e&&window.focus(),("touchstart"==c.type||"mousedown"==c.type)&&this.mousemove(c),e=this.bindings[e])this.actions[e]=!0,this.locks[e]||(this.presses[e]=
!0,this.locks[e]=!0),c.stopPropagation(),c.preventDefault()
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
},resizeOffset:function(b,c,d,e,f){
if(this.JQUERYAVAILABLE)b.width(c.toFixed(2)),b.height(d.toFixed(2)),b.css("left",e),b.css("top",f);
else{
var g=b.style.visibility;
c="width:"+c.toFixed(2)+"px;
 height:"+d.toFixed(2)+"px;
 left: "+e.toFixed(2)+"px;
 top: "+
f.toFixed(2)+"px;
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
},attr:function(b,c,d){
if("undefined"===typeof d)return this.JQUERYAVAILABLE?b.attr(c):b.getAttribute(c);
this.JQUERYAVAILABLE?b.attr(c,d):b.setAttribute(c,d)
},show:function(b){
this.JQUERYAVAILABLE?
(b.show(),b.css("visibility","visible")):b&&(b.style?b.style.visibility="visible":b[0]&&(b[0].style.visibility="visible"))
},hide:function(b){
this.JQUERYAVAILABLE?(b.hide(),b.css("visibility","hidden")):b&&(b.style?b.style.visibility="hidden":b[0]&&(b[0].style.visibility="hidden"))
},getQueryVariable:function(b){
for(var c=window.location.search.substring(1).split("&"),d=0;
d<c.length;
d++){
var e=c[d].split("=");
if(decodeURIComponent(e[0])==b)return decodeURIComponent(e[1])
}
},forcedDeviceDetection:function(){
var b=
this.getQueryVariable("device");
if(b)switch(b){
case "mobile":console.log("serving mobile version ...");
ig.ua.mobile=!0;
break;
case "desktop":console.log("serving desktop version ...");
ig.ua.mobile=!1;
break;
default:console.log("serving universal version ...")
}else console.log("serving universal version ...")
},forcedDeviceRotation:function(){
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
Vector2=function(b,c){
this.x=b||0;
this.y=c||0
};
Vector2.prototype={
valType:"number",neg:function(){
this.x=-this.x;
this.y=-this.y;
return this
},row:function(b){
typeof b===this.valType&&(this.y=b);
return this.y
},col:function(b){
typeof b===this.valType&&(this.x=b);
return this.x
},add:function(b){
b instanceof Vector2?(this.x+=b.x,this.y+=b.y):(this.x+=b,this.y+=b);
return this
},sub:function(b){
b instanceof Vector2?(this.x-=b.x,this.y-=b.y):(this.x-=b,this.y-=
b);
return this
},mul:function(b){
b instanceof Vector2?(this.x*=b.x,this.y*=b.y):(this.x*=b,this.y*=b);
return this
},div:function(b){
b instanceof Vector2?(0!=b.x&&(this.x/=b.x),0!=b.y&&(this.y/=b.y)):0!=b&&(this.x/=b,this.y/=b);
return this
},equals:function(b){
return this.x==b.x&&this.y==b.y
},dot:function(b){
return this.x*b.x+this.y*b.y
},cross:function(b){
return this.x*b.y-this.y*b.x
},length:function(){
return Math.sqrt(this.dot(this))
},norm:function(){
return this.divide(this.length())
},min:function(){
return Math.min(this.x,
this.y)
},max:function(){
return Math.max(this.x,this.y)
},toAngles:function(){
return-Math.atan2(-this.y,this.x)
},angleTo:function(b){
return Math.acos(this.dot(b)/(this.length()*b.length()))
},toArray:function(b){
return[this.x,this.y].slice(0,b||2)
},clone:function(){
return new Vector2(this.x,this.y)
},set:function(b,c){
this.x=b;
this.y=c;
return this
},unit:function(){
var b=this.length();
if(0<b)return new Vector2(this.x/b,this.y/b);
throw"Divide by 0 error in unitVector function of vector:"+this;

},turnRight:function(){
var b=
this.x;
this.x=-this.y;
this.y=b;
return this
},turnLeft:function(){
var b=this.x;
this.x=this.y;
this.y=-b;
return this
},rotate:function(b){
var c=this.clone();
this.x=c.x*Math.cos(b)-c.y*Math.sin(b);
this.y=c.x*Math.sin(b)+c.y*Math.cos(b);
return this
}
};
Vector2.negative=function(b){
return new Vector2(-b.x,-b.y)
};
Vector2.add=function(b,c){
return c instanceof Vector2?new Vector2(b.x+c.x,b.y+c.y):new Vector2(b.x+v,b.y+v)
};
Vector2.subtract=function(b,c){
return c instanceof Vector2?new Vector2(b.x-c.x,b.y-c.y):
new Vector2(b.x-v,b.y-v)
};
Vector2.multiply=function(b,c){
return c instanceof Vector2?new Vector2(b.x*c.x,b.y*c.y):new Vector2(b.x*v,b.y*v)
};
Vector2.divide=function(b,c){
return c instanceof Vector2?new Vector2(b.x/c.x,b.y/c.y):new Vector2(b.x/v,b.y/v)
};
Vector2.equals=function(b,c){
return b.x==c.x&&b.y==c.y
};
Vector2.dot=function(b,c){
return b.x*c.x+b.y*c.y
};
Vector2.cross=function(b,c){
return b.x*c.y-b.y*c.x
}
});
ig.baked=!0;

ig.module("plugins.handlers.size-handler").requires("plugins.data.vector").defines(function(){
ig.SizeHandler=ig.Class.extend({
portraitMode:!1,disableStretchToFitOnMobileFlag:!1,enableStretchToFitOnAntiPortraitModeFlag:!0,enableScalingLimitsOnMobileFlag:!1,minScalingOnMobile:0,maxScalingOnMobile:1,enableStretchToFitOnDesktopFlag:!1,enableScalingLimitsOnDesktopFlag:!1,minScalingOnDesktop:0,maxScalingOnDesktop:1,desktop:{
actualSize:new Vector2(window.innerWidth,window.innerHeight),actualResolution:new Vector2(960,
540)
},mobile:{
actualSize:new Vector2(window.innerWidth,window.innerHeight),actualResolution:new Vector2(960,540)
},windowSize:new Vector2(window.innerWidth,window.innerHeight),scaleRatioMultiplier:new Vector2(1,1),sizeRatio:new Vector2(1,1),scale:1,domHandler:null,dynamicClickableEntityDivs:{

},coreDivsToResize:["#canvas","#play","#orientate"],adsToResize:{
MobileAdInGamePreroll:{
"box-width":_SETTINGS.Ad.Mobile.Preroll.Width+2,"box-height":_SETTINGS.Ad.Mobile.Preroll.Height+20
},MobileAdInGameEnd:{
"box-width":_SETTINGS.Ad.Mobile.End.Width+
2,"box-height":_SETTINGS.Ad.Mobile.End.Height+20
},MobileAdInGamePreroll2:{
"box-width":_SETTINGS.Ad.Mobile.Preroll.Width+2,"box-height":_SETTINGS.Ad.Mobile.Preroll.Height+20
},MobileAdInGameEnd2:{
"box-width":_SETTINGS.Ad.Mobile.End.Width+2,"box-height":_SETTINGS.Ad.Mobile.End.Height+20
},MobileAdInGamePreroll3:{
"box-width":_SETTINGS.Ad.Mobile.Preroll.Width+2,"box-height":_SETTINGS.Ad.Mobile.Preroll.Height+20
},MobileAdInGameEnd3:{
"box-width":_SETTINGS.Ad.Mobile.End.Width+2,"box-height":_SETTINGS.Ad.Mobile.End.Height+
20
}
},init:function(b){
this.domHandler=b;
if("undefined"===typeof b)throw"undefined Dom Handler for Size Handler";
this.sizeCalcs();
this.eventListenerSetup();
this.samsungFix()
},sizeCalcs:function(){
this.windowSize=new Vector2(window.innerWidth,window.innerHeight);
if(ig.ua.mobile){
this.mobile.actualSize=new Vector2(window.innerWidth,window.innerHeight);
var b=new Vector2(this.mobile.actualResolution.x,this.mobile.actualResolution.y);
this.scaleRatioMultiplier=new Vector2(this.mobile.actualSize.x/b.x,this.mobile.actualSize.y/
b.y);
if(this.disableStretchToFitOnMobileFlag){
var c=Math.min(this.scaleRatioMultiplier.x,this.scaleRatioMultiplier.y);
this.enableScalingLimitsOnMobileFlag&&(c>this.maxScalingOnMobile&&(c=this.maxScalingOnMobile),c<this.maxScalingOnMobile&&(c=this.maxScalingOnMobile));
this.mobile.actualSize.x=b.x*c;
this.mobile.actualSize.y=b.y*c;
this.scaleRatioMultiplier.x=c;
this.scaleRatioMultiplier.y=c
}else this.sizeRatio.x=this.scaleRatioMultiplier.x,this.sizeRatio.y=this.scaleRatioMultiplier.y,this.scaleRatioMultiplier.x=
1,this.scaleRatioMultiplier.y=1
}else this.desktop.actualSize=new Vector2(window.innerWidth,window.innerHeight),b=new Vector2(this.desktop.actualResolution.x,this.desktop.actualResolution.y),this.scaleRatioMultiplier=new Vector2(this.desktop.actualSize.x/b.x,this.desktop.actualSize.y/b.y),this.enableStretchToFitOnDesktopFlag?(this.sizeRatio.x=this.scaleRatioMultiplier.x,this.sizeRatio.y=this.scaleRatioMultiplier.y,this.scaleRatioMultiplier.x=1,this.scaleRatioMultiplier.y=1):(c=Math.min(this.scaleRatioMultiplier.x,
this.scaleRatioMultiplier.y),this.enableScalingLimitsOnDesktopFlag&&(c>this.maxScalingOnDesktop&&(c=this.maxScalingOnDesktop),c<this.minScalingOnDesktop&&(c=this.minScalingOnDesktop)),this.desktop.actualSize.x=b.x*c,this.desktop.actualSize.y=b.y*c,this.scaleRatioMultiplier.x=c,this.scaleRatioMultiplier.y=c)
},resizeLayers:function(){
for(var b=0;
b<this.coreDivsToResize.length;
b++){
var c=ig.domHandler.getElementById(this.coreDivsToResize[b]);
if(ig.ua.mobile)if(this.disableStretchToFitOnMobileFlag){
var d=
Math.floor(ig.sizeHandler.windowSize.x/2-ig.sizeHandler.mobile.actualSize.x/2),e=Math.floor(ig.sizeHandler.windowSize.y/2-ig.sizeHandler.mobile.actualSize.y/2);
0>d&&(d=0);
0>e&&(e=0);
ig.domHandler.resizeOffset(c,Math.floor(ig.sizeHandler.mobile.actualSize.x),Math.floor(ig.sizeHandler.mobile.actualSize.y),d,e);
var f=!1;
if(this.portraitMode?window.innerHeight<window.innerWidth:window.innerHeight>window.innerWidth)if(this.enableStretchToFitOnAntiPortraitModeFlag)ig.domHandler.resizeOffset(c,Math.floor(window.innerWidth),
Math.floor(window.innerHeight),0,0);
else{
var f=new Vector2(window.innerWidth/this.mobile.actualResolution.y,window.innerHeight/this.mobile.actualResolution.x),d=Math.min(f.x,f.y),f=this.mobile.actualResolution.y*d,g=this.mobile.actualResolution.x*d,d=Math.floor(ig.sizeHandler.windowSize.x/2-f/2),e=Math.floor(ig.sizeHandler.windowSize.y/2-g/2);
0>d&&(d=0);
0>e&&(e=0);
ig.domHandler.resizeOffset(c,Math.floor(f),Math.floor(g),d,e)
}
}else ig.domHandler.resize(c,Math.floor(ig.sizeHandler.mobile.actualSize.x),
Math.floor(ig.sizeHandler.mobile.actualSize.y));
else this.enableStretchToFitOnDesktopFlag?ig.domHandler.resize(c,Math.floor(ig.sizeHandler.desktop.actualSize.x),Math.floor(ig.sizeHandler.desktop.actualSize.y)):(d=Math.floor(ig.sizeHandler.windowSize.x/2-ig.sizeHandler.desktop.actualSize.x/2),e=Math.floor(ig.sizeHandler.windowSize.y/2-ig.sizeHandler.desktop.actualSize.y/2),0>d&&(d=0),0>e&&(e=0),ig.domHandler.resizeOffset(c,Math.floor(ig.sizeHandler.desktop.actualSize.x),Math.floor(ig.sizeHandler.desktop.actualSize.y),
d,e))
}for(var p in this.adsToResize)b=ig.domHandler.getElementById("#"+p),c=ig.domHandler.getElementById("#"+p+"-Box"),f=(window.innerWidth-this.adsToResize[p]["box-width"])/2+"px",d=(window.innerHeight-this.adsToResize[p]["box-height"])/2+"px",b&&ig.domHandler.css(b,{
width:window.innerWidth,height:window.innerHeight
}),c&&ig.domHandler.css(c,{
left:f,top:d
});
for(p in this.dynamicClickableEntityDivs){
b=Math.min(ig.sizeHandler.scaleRatioMultiplier.x,ig.sizeHandler.scaleRatioMultiplier.y);
c=ig.domHandler.getElementById("#"+
p);
if(ig.ua.mobile)var n=this.dynamicClickableEntityDivs[p].entity_pos_x,g=this.dynamicClickableEntityDivs[p].entity_pos_y,d=this.dynamicClickableEntityDivs[p].width,f=this.dynamicClickableEntityDivs[p].height,e=Math.floor(n*this.scaleRatioMultiplier.x)+"px",g=Math.floor(g*this.scaleRatioMultiplier.y)+"px",d=Math.floor(d*this.scaleRatioMultiplier.x)+"px",f=Math.floor(f*this.scaleRatioMultiplier.y)+"px";
else var f=ig.domHandler.getElementById("#canvas"),f=ig.domHandler.getOffsets(f),e=f.left,j=f.top,
n=this.dynamicClickableEntityDivs[p].entity_pos_x,g=this.dynamicClickableEntityDivs[p].entity_pos_y,d=this.dynamicClickableEntityDivs[p].width,f=this.dynamicClickableEntityDivs[p].height,e=Math.floor(e+n*b)+"px",g=Math.floor(j+g*b)+"px",d=Math.floor(d*b)+"px",f=Math.floor(f*b)+"px";
ig.domHandler.css(c,{
"float":"left",position:"absolute",left:e,top:g,width:d,height:f,"z-index":3
});
this.dynamicClickableEntityDivs[p]["font-size"]&&ig.domHandler.css(c,{
"font-size":this.dynamicClickableEntityDivs[p]["font-size"]*
b+"px"
})
}
},resize:function(){
this.sizeCalcs();
this.resizeLayers()
},reorient:function(){
console.log("changing orientation ...");
if(ig.ua.mobile){
var b=!1,b=this.portraitMode?window.innerHeight<window.innerWidth:window.innerHeight>window.innerWidth,c=this.domHandler.getElementById("#orientate"),d=this.domHandler.getElementById("#game");
b?(this.domHandler.show(c),this.domHandler.hide(d),console.log("portrait"+window.innerWidth+","+window.innerHeight)):(this.domHandler.show(d),this.domHandler.hide(c),
console.log("landscape"+window.innerWidth+","+window.innerHeight))
}ig.ua.mobile?(this.resize(),this.resizeAds()):this.resize()
},resizeAds:function(){
for(var b in this.adsToResize){
var c=ig.domHandler.getElementById("#"+b),d=ig.domHandler.getElementById("#"+b+"-Box"),e=(window.innerWidth-this.adsToResize[b]["box-width"])/2+"px",f=(window.innerHeight-this.adsToResize[b]["box-height"])/2+"px";
c&&ig.domHandler.css(c,{
width:window.innerWidth,height:window.innerHeight
});
d&&ig.domHandler.css(d,{
left:e,top:f
})
}
},
samsungFix:function(){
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
},orientationInterval:null,orientationTimeout:null,orientationHandler:function(){
this.reorient();
window.scrollTo(0,1)
},orientationDelayHandler:function(){
null==this.orientationInterval&&(this.orientationInterval=window.setInterval(this.orientationHandler.bind(this),100));
null==this.orientationTimeout&&(this.orientationTimeout=window.setTimeout(function(){
this.clearAllIntervals()
}.bind(this),2E3))
},clearAllIntervals:function(){
window.clearInterval(this.orientationInterval);

this.orientationInterval=null;
window.clearTimeout(this.orientationTimeout);
this.orientationTimeout=null
},eventListenerSetup:function(){
ig.ua.iOS?(window.addEventListener("orientationchange",this.orientationDelayHandler.bind(this)),window.addEventListener("resize",this.orientationDelayHandler.bind(this))):(window.addEventListener("orientationchange",this.orientationHandler.bind(this)),window.addEventListener("resize",this.orientationHandler.bind(this)));
document.ontouchmove=function(b){
window.scrollTo(0,
1);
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

},jukeboxPlayer:null,pausePosition:0,premuteVolume:0,minVolume:0.001,init:function(b,c){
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
tagName:"WebaudioMusicPlayer",bgmPlaying:!1,isSupported:!1,muteFlag:!1,pausedTime:0,webaudio:null,useHTML5Audio:!1,audio:null,inactiveAudio:null,codecs:null,reinitOnPlay:!1,inputList:null,_volume:1,soundList:{

},init:function(b){
this.webaudio={
compatibility:{

},gainNode:null,buffer:null,source_loop:{

},source_once:{

}
};
try{
Howler&&Howler.ctx?this.webaudio.context=Howler.ctx:
ig&&ig.webaudio_ctx?this.webaudio.context=ig.webaudio_ctx:(this.AudioContext=window.AudioContext||window.webkitAudioContext,this.webaudio.context=new this.AudioContext,ig.webaudio_ctx=this.webaudio.context),this.isSupported=!0
}catch(c){
console.log("Web Audio API not supported in this browser."),this.webaudio=null,this.useHTML5Audio=!0
}if(this.useHTML5Audio)if("undefined"!==typeof Audio)try{
new Audio
}catch(d){
this.useHTML5Audio=!1
}else this.useHTML5Audio=!1;
this.useHTML5Audio&&(this.audio=new Audio,
this.isSupported=!0,this.initHTML5Audio(b));
if(!this.isSupported)return null;
this.webaudio&&(this.inputList=b,this.initWebAudio(b))
},initWebAudio:function(b){
ig.ua.iOS&&this.initIOSWebAudioUnlock();
this.webaudio.gainNode=this.webaudio.context.createGain();
this.webaudio.gainNode.connect(this.webaudio.context.destination);
this.webaudio.gainNode.gain.value=this._volume;
this.webaudio.buffer=null;
var c="start",d="stop",e=this.webaudio.context.createBufferSource();
"function"!==typeof e.start&&(c="noteOn");

this.webaudio.compatibility.start=c;
"function"!==typeof e.stop&&(d="noteOff");
this.webaudio.compatibility.stop=d;
for(var f in b){
this.soundList[f]=f;
var d=b[f].path,c=d+"."+ig.Sound.FORMAT.MP3.ext,g=d+"."+ig.Sound.FORMAT.OGG.ext;
ig.ua.mobile?ig.ua.iOS&&(g=c):(d=navigator.userAgent.toLowerCase(),-1!=d.indexOf("safari")&&-1>=d.indexOf("chrome")&&(g=c),d.indexOf("win64")&&(g=c));
var p=new XMLHttpRequest;
p.open("GET",g,!0);
p.responseType="arraybuffer";
p.onload=function(){
this.webaudio.context.decodeAudioData(p.response,
function(b){
this.webaudio.buffer=b;
this.webaudio.source_loop={

};
this.bgmPlaying?this.play(null,!0):this.stop()
}.bind(this),function(){
console.log('Error decoding audio "'+g+'".')
})
}.bind(this);
p.send();
if(4==p.readyState&&"undefined"!==typeof Audio){
this.useHTML5Audio=!0;
try{
new Audio
}catch(n){
this.useHTML5Audio=!1
}this.useHTML5Audio&&(console.log("Using HTML5 Audio"),this.webaudio=null,this.audio=new Audio,this.isSupported=!0,this.initHTML5Audio(b))
}break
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
}.bind(this),0)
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
var g=function(){
this._duration=this.audio.duration;
this._loaded||(this._loaded=!0);
this.bgmPlaying?this.play(null,!0):this.stop();
this.audio.removeEventListener("canplaythrough",
g,!1)
}.bind(this);
this.audio.addEventListener("canplaythrough",g,!1);
this.audio.load();
break
}
}
}
},play:function(b,c){
if(this.isSupported)if(this.bgmPlaying=!0,this.webaudio){
if(!c&&this.reinitOnPlay&&this.webaudio.source_loop.buffer==this.webaudio.buffer){
if(this.webaudio.source_loop._playing&&(this.webaudio.source_loop[this.webaudio.compatibility.stop](0),this.webaudio.source_loop._playing=!1,this.pausedTime+=this.webaudio.context.currentTime-this.webaudio.source_loop._startTime,this.pausedTime%=
this.webaudio.source_loop.buffer.duration,this.webaudio.source_loop._startTime=0,"noteOn"===this.webaudio.compatibility.start))this.webaudio.source_once[this.webaudio.compatibility.stop](0);
try{
this.webaudio.context.close();
this.webaudio.context=new this.AudioContext;
this.webaudio.gainNode=this.webaudio.context.createGain();
this.webaudio.gainNode.connect(this.webaudio.context.destination);
this.webaudio.gainNode.gain.value=this._volume;
var d="start",e="stop",f=this.webaudio.context.createBufferSource();

"function"!==typeof f.start&&(d="noteOn");
this.webaudio.compatibility.start=d;
"function"!==typeof f.stop&&(e="noteOff");
this.webaudio.compatibility.stop=e;
this.webaudio.source_loop={

};
this.play(null,!0)
}catch(g){

}
}if(this.webaudio.buffer){
if(!this.muteFlag&&(this.bgmPlaying=!0,!this.webaudio.source_loop._playing)){
this.webaudio.source_loop=this.webaudio.context.createBufferSource();
this.webaudio.source_loop.buffer=this.webaudio.buffer;
this.webaudio.source_loop.loop=!0;
this.webaudio.source_loop.connect(this.webaudio.gainNode);

if(null==b||isNaN(b))b=0,this.pausedTime&&(b=this.pausedTime);
this.webaudio.source_loop._startTime=this.webaudio.context.currentTime;
if("noteOn"===this.webaudio.compatibility.start)this.webaudio.source_once=this.webaudio.context.createBufferSource(),this.webaudio.source_once.buffer=this.webaudio.buffer,this.webaudio.source_once.connect(this.webaudio.gainNode),this.webaudio.source_once.noteGrainOn(0,b,this.webaudio.buffer.duration-b),this.webaudio.source_loop[this.webaudio.compatibility.start](this.webaudio.context.currentTime+
(this.webaudio.buffer.duration-b));
else this.webaudio.source_loop[this.webaudio.compatibility.start](0,b);
this.webaudio.source_loop._playing=!0
}
}else this.bgmPlaying=!0
}else if(this.audio){
var p=this.audio;
if(!this.muteFlag)if(this.bgmPlaying=!0,isNaN(b)&&(b=0,this.pausedTime&&(b=this.pausedTime)),d=this._duration-b,this._onEndTimer&&(clearTimeout(this._onEndTimer),this._onEndTimer=null),this._onEndTimer=setTimeout(function(){
this.audio.currentTime=0;
this.audio.pause();
this.pausedTime=0;
if(this.inactiveAudio){
var b=
this.audio;
this.audio=this.inactiveAudio;
this.inactiveAudio=b
}this.play()
}.bind(this),1E3*d+this.playDelay),4===p.readyState||!p.readyState&&navigator.isCocoonJS)p.readyState=4,p.currentTime=b,p.muted=this.muteFlag||p.muted,p.volume=this._volume,setTimeout(function(){
p.play()
},0);
else{
clearTimeout(this._onEndTimer);
this._onEndTimer=null;
var n=function(){
typeof("function"==this.play)&&(this.play(),p.removeEventListener("canplaythrough",n,!1))
}.bind(this);
p.addEventListener("canplaythrough",n,!1)
}
}
},
stop:function(){
this.bgmPlaying=!1;
if(this.isSupported)if(this.webaudio){
if(this.webaudio.source_loop._playing&&(this.webaudio.source_loop[this.webaudio.compatibility.stop](0),this.webaudio.source_loop._playing=!1,this.pausedTime+=this.webaudio.context.currentTime-this.webaudio.source_loop._startTime,this.pausedTime%=this.webaudio.source_loop.buffer.duration,this.webaudio.source_loop._startTime=0,"noteOn"===this.webaudio.compatibility.start))this.webaudio.source_once[this.webaudio.compatibility.stop](0)
}else if(this.audio){
var b=
this.audio;
4==b.readyState&&(this.pausedTime=b.currentTime,b.currentTime=0,b.pause(),clearTimeout(this._onEndTimer),this._onEndTimer=null)
}
},volume:function(b){
if(isNaN(b)||null==b)return this.getVolume();
this.isSupported&&(this._volume=b,0>this._volume?this._volume=0:1<this._volume&&(this._volume=1),this.webaudio?this.webaudio.gainNode&&(this.webaudio.gainNode.gain.value=this._volume):this.audio&&(this.audio.volume=this._volume,this.inactiveAudio&&(this.inactiveAudio.volume=this._volume)))
},getVolume:function(){
return!this.isSupported?
0:this._volume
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
},kick:{
path:"media/audio/kick"
},ballKick:{
path:"media/audio/ball_kick"
},crowdGoal:{
path:"media/audio/crowd_goal"
},whistle:{
path:"media/audio/whistle"
},freezeEffect:{
path:"media/audio/freeze_effect"
},slowEffect:{
path:"media/audio/slow_effect"
},
powerEffect:{
path:"media/audio/power_effect"
}
},bgm:{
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
if(ig.ua.mobile){
var b=ig.input.mouse.x/ig.sizeHandler.sizeRatio.x,c=ig.input.mouse.y/ig.sizeHandler.sizeRatio.y;
return new Vector2(b/ig.sizeHandler.scaleRatioMultiplier.x,c/ig.sizeHandler.scaleRatioMultiplier.y)
}b=ig.input.mouse.x/
ig.sizeHandler.sizeRatio.x;
c=ig.input.mouse.y/ig.sizeHandler.sizeRatio.y;
return new Vector2(b,c)
}
})
});
ig.baked=!0;

ig.module("plugins.io.keyboard").defines(function(){
Keyboard=ig.Class.extend({
bindings:{
jump:[ig.KEY.W,ig.KEY.UP_ARROW],moveright:[ig.KEY.D,ig.KEY.RIGHT_ARROW],moveleft:[ig.KEY.A,ig.KEY.LEFT_ARROW],shoot:[ig.KEY.SPACE,ig.KEY.SHIFT],powershoot:[ig.KEY.X,ig.KEY.ENTER]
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
var g=b.touches[f];
g&&this.touches.push({
x:(g.clientX-e.left)/c,y:(g.clientY-e.top)/d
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
var g=b.touches[f];
g&&this.touches.push({
x:(g.clientX-e.left)/c,y:(g.clientY-e.top)/d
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
for(var g=b[f],p="undefined"!=typeof g.identifier?g.identifier:"undefined"!=typeof g.pointerId?g.pointerId:1,n=(g.clientX-e.left)/c,g=(g.clientY-e.top)/d,j=0;
j<this.touches.length;
++j)this.touches[j].identifier==p&&this.touches.splice(j,1);
this.touches.push({
x:n,y:g,identifier:p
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
"undefined"!=typeof b.identifier?b.identifier:"undefined"!=typeof b.pointerId?b.pointerId:1,g=0;
g<this.touches.length;
++g)if(this.touches[g].identifier==f){
var p=(b.clientY-e.top)/d;
this.touches[g].x=(b.clientX-e.left)/c;
this.touches[g].y=p
}
}
})
});
ig.baked=!0;

ig.module("plugins.io.fake-storage").requires("impact.game").defines(function(){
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
},remove:function(b){
delete this.tempData[b]
},clear:function(){
this.tempData={

}
}
})
});
ig.baked=!0;

ig.module("plugins.io.io-manager").requires("plugins.io.storage","plugins.io.mouse","plugins.io.keyboard","plugins.io.gamepad","plugins.io.multitouch","plugins.io.multitouch-input","plugins.io.gamepad-input","plugins.io.fake-storage").defines(function(){
IoManager=ig.Class.extend({
storage:null,localStorageSupport:!1,mouse:null,keyboard:null,multitouch:null,gamepad:null,init:function(){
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
}finally{
window.localStorage.removeItem("test")
}
},initMouse:function(){
this.mouse=new Mouse
},initKeyboard:function(){
this.keyboard=new Keyboard
},initMultitouch:function(){
this.multitouch=new Multitouch
},initGamepad:function(){
this.gamepad=
new Gamepad
},press:function(b){
return ig.input.pressed(b)||this.gamepad&&this.gamepad.press(b)?!0:!1
},held:function(b){
return ig.input.state(b)||this.gamepad&&this.gamepad.state(b)?!0:!1
},release:function(b){
return ig.input.released(b)||this.gamepad&&this.gamepad.released(b)?!0:!1
},getClickPos:function(){
return this.mouse.getPos()
},getTouchesPos:function(){
return this.multitouch.getTouchesPos()
},checkOverlap:function(b,c,d,e,f){
return b.x>c+e||b.x<c||b.y>d+f||b.y<d?!1:!0
},_supportsLocalStorage:function(){
try{
return localStorage.setItem("test",
"test"),localStorage.removeItem("test"),this.localStorageSupport="localStorage"in window&&null!==window.localStorage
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
if(c!==d)throw"actualValue:"+c+" not equal to testValue:"+d+" at "+
b;

}
})
});
ig.baked=!0;

ig.module("plugins.io.storage-manager").requires("impact.game","plugins.io.io-manager").defines(function(){
ig.Game.prototype.name="MJS-Game";
ig.Game.prototype.version="1.0";
ig.Game.prototype.sessionData={

};
ig.Game.prototype.initData=function(){
return this.sessionData={
sound:0.5,music:0.5,level:1,score:0
}
};
ig.Game.prototype.setupStorageManager=function(){
"undefined"===typeof this.name?console.error("Cannot found Game Name, Storage Manager Cancelled."):"undefined"===typeof this.version?console.error("Cannot found Game Version, Storage Manager Cancelled."):
(this.io||(this.io=new IoManager,console.log("IO Manager doesn't existed. Initialize...")),console.log("Plug in Storage Manager"),this.storage=this.io.storage,this.storageName=this.name+"-v"+this.version,this.loadAll())
};
ig.Game.prototype.loadAll=function(){
var b=this.storage.get(this.storageName);
if(null===b||"undefined"===typeof b)b=this.initData();
for(var c in b)this.sessionData[c]=b[c];
this.storage.set(this.storageName,b)
};
ig.Game.prototype.saveAll=function(){
var b=this.storage.get(this.storageName),
c;
for(c in b)b[c]=this.sessionData[c];
this.storage.set(this.storageName,b)
};
ig.Game.prototype.load=function(b){
return this.storage.get(this.storageName)[b]
};
ig.Game.prototype.save=function(b,c){
var d=this.storage.get(this.storageName);
d[b]=c;
this.storage.set(this.storageName,d)
}
});
ig.baked=!0;

ig.module("plugins.splash-loader").requires("impact.loader","impact.animation").defines(function(){
ig.SplashLoader=ig.Loader.extend({
desktopCoverDIVID:"play-desktop",loadingBar01:new ig.Image("media/graphics/loading/loading_bar01.png"),loadingBar02:new ig.Image("media/graphics/loading/loading_bar02.png"),splashLogo:new ig.Image("media/graphics/game/menu/logo_title.png"),splashBackground:new ig.Image("media/graphics/game/menu/background.png"),customAnim:new ig.AnimationSheet("media/graphics/splash/loading/anim.png",
256,160),init:function(b,c){
this.parent(b,c);
this.setupCustomAnimation();
ig.apiHandler.run("MJSPreroll")
},end:function(){
this.parent();
this._drawStatus=1;
this.draw();
if(ig.ua.mobile){
var b=ig.domHandler.getElementById("#play");
ig.domHandler.show(b);
ig.system.setGame(MyGame)
}else this.tapToStartDiv()
},tapToStartDiv:function(b){
this.desktopCoverDIV=document.createElement("div");
this.desktopCoverDIV.id=this.desktopCoverDIVID;
this.desktopCoverDIV.setAttribute("class","play");
this.desktopCoverDIV.setAttribute("style",
"position: absolute;
 display: block;
 z-index: 999999;
 background-color: rgba(23, 32, 53, 0.7);
 visibility: visible;
 font-size: 10vmin;
 text-align: center;
 vertical-align: middle;
 -webkit-touch-callout: none;
 -webkit-user-select: none;
 -khtml-user-select: none;
 -moz-user-select: none;
 -ms-user-select: none;
 user-select: none;
");
this.desktopCoverDIV.innerHTML="<div style='color:white;
background-color: rgba(255, 255, 255, 0.3);
 border: 2px solid #fff;
 font-size:20px;
 border-radius: 5px;
 position: relative;
 float: left;
 top: 50%;
 left: 50%;
 transform: translate(-50%, -50%);
'><div style='padding:20px 50px;
 font-family: Arial;
'>"+
_STRINGS.Splash.TapToStart+"</div></div>";
(document.getElementById("play").parentNode||document.getElementById("ajaxbar")).appendChild(this.desktopCoverDIV);
try{
"undefined"!==typeof ig.sizeHandler?"undefined"!==typeof ig.sizeHandler.coreDivsToResize&&(ig.sizeHandler.coreDivsToResize.push("#"+this.desktopCoverDIVID),"function"===typeof ig.sizeHandler.reorient&&ig.sizeHandler.reorient()):"undefined"!==typeof coreDivsToResize&&(coreDivsToResize.push(this.desktopCoverDIVID),"function"===typeof sizeHandler&&
sizeHandler())
}catch(c){
console.log(c)
}this.desktopCoverDIV.addEventListener("click",function(){
try{
"undefined"!==typeof ig.soundHandler?("undefined"!==typeof ig.soundHandler.bgmPlayer?"undefined"!==typeof ig.soundHandler.bgmPlayer.webaudio&&"undefined"!==typeof ig.soundHandler.bgmPlayer.webaudio.context&&ig.soundHandler.bgmPlayer.webaudio.context.resume():(ig.soundHandler=null,ig.soundHandler="undefined"!==typeof ig.soundList?new ig.SoundHandler(ig.soundList):new ig.SoundHandler),"undefined"!==typeof ig.soundHandler.sfxPlayer?
"function"===typeof ig.soundHandler.sfxPlayer.play&&ig.soundHandler.sfxPlayer.play("staticSound"):"undefined"!==typeof ig.soundHandler.staticSound?"function"===typeof ig.soundHandler.staticSound.play&&ig.soundHandler.staticSound.play():"function"===typeof ig.soundHandler.playSound&&ig.soundHandler.playSound("staticSound")):"undefined"!==typeof Howl?(ig.global.staticSound=new Howl({
src:["media/audio/play/static.ogg","media/audio/play/static.mp3"]
}),ig.global.staticSound.play()):"undefined"!==typeof createjs&&
"undefined"!==typeof createjs.Sound&&"function"===typeof createjs.Sound.play&&createjs.Sound.play("opening")
}catch(c){
console.log(c)
}this.setAttribute("style","visibility: hidden;
");
"function"===typeof b&&b();
ig.system.setGame(MyGame)
})
},setupCustomAnimation:function(){
this.animHeight=this.customAnim.height;
this.animWidth=this.customAnim.width;
this.customAnim=new ig.Animation(this.customAnim,0.025,[0,1,2,3,4,5,6,7])
},animate:function(){
ig.Timer.step();
this.customAnim.update()
},draw:function(){
var b=
ig.system.scale;
this._drawStatus+=(this.status-this._drawStatus)/5;
ig.system.context.font="1px Days";
ig.system.context.fillText("Days",-100,-100);
ig.system.context.font="1px UpheavalPro";
ig.system.context.fillText("UpheavalPro",-100,-100);
ig.system.context.fillStyle="#000";
ig.system.context.fillRect(0,0,ig.system.width,ig.system.height);
this.splashBackground.draw(0,0);
this.splashLogo.draw(ig.system.realWidth/2-this.splashLogo.width/2,12);
var c=ig.system.realWidth/2-this.loadingBar01.width/2,d=0.65*
ig.system.realHeight;
this.loadingBar01.draw(c*b,d*b);
this.loadingBar02.draw(c*b,d*b,0,0,this.loadingBar02.width*this._drawStatus,this.loadingBar02.height);
var e=_STRINGS.Splash.Loading,c=ig.system.realWidth/2,d=0.65*ig.system.realHeight+this.loadingBar01.height/2+6.4;
ig.system.context.fillStyle="#ffffff";
ig.system.context.textAlign="center";
ig.system.context.font="16px Arial";
ig.system.context.fillText(e,c*b,d*b)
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

},g={

},p={

},n=0,j=!1,z=!1,A=!1;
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
A=b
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
z=!0;
j=new ig.Timer;
for(var d in c)this.initEnd(d,c,g);
for(d in g)this.initStart(d,g,b,f),this.initDelta(d,p,b,g)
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
if(!z)return!1;
if(this.delay){
if(j.delta()<this.delay)return;
this.delay=0;
j.reset()
}if(this.paused||this.complete)return!1;
var c=(j.delta()+n)/this.duration,c=1<c?1:c,d=this.easing(c);
for(property in p)this.propUpdate(property,b,f,p,d);
if(1<=c){
if(0==this.loopNum||
!this.loop){
this.complete=!0;
if(this.onComplete)this.onComplete();
A&&A.start();
return!1
}if(this.loop==ig.Tween.Loop.Revert){
for(property in f)this.propSet(property,f,b);
n=0;
j.reset();
-1!=this.loopNum&&this.loopNum--
}else if(this.loop==ig.Tween.Loop.Reverse){
c={

};
d={

};
ig.merge(c,g);
ig.merge(d,f);
ig.merge(f,c);
ig.merge(g,d);
for(property in g)this.initDelta(property,p,b,g);
n=0;
j.reset();
-1!=this.loopNum&&this.loopNum--
}
}
};
this.pause=function(){
this.paused=!0;
j&&j.delta&&(n+=j.delta())
};
this.resume=function(){
this.paused=
!1;
j&&j.reset&&j.reset()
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
};
ig.Tween.Interpolation={
Linear:function(b,c){
var d=b.length-1,e=d*c,f=Math.floor(e),g=TWEEN.Interpolation.Utils.Linear;

return 0>c?g(b[0],b[1],e):1<c?g(b[d],b[d-1],d-e):g(b[f],b[f+1>d?d:f+1],e-f)
}
}
});
ig.baked=!0;

ig.module("plugins.patches.entity-patch").requires("impact.entity").defines(function(){
ig.Entity.inject({
handleMovementTrace:function(b){
this.standing=!1;
b.collision.y&&(0<this.bounciness&&Math.abs(this.vel.y)>this.minBounceVelocity?this.vel.y*=-this.bounciness:(0<this.vel.y&&(this.standing=!0),this.vel.y=0));
b.collision.x&&(this.vel.x=0<this.bounciness&&Math.abs(this.vel.x)>this.minBounceVelocity?this.vel.x*-this.bounciness:0);
if(b.collision.slope){
var c=b.collision.slope;
if(0<this.bounciness){
var d=
this.vel.x*c.nx+this.vel.y*c.ny;
this.vel.x=(this.vel.x-2*c.nx*d)*this.bounciness;
this.vel.y=(this.vel.y-2*c.ny*d)*this.bounciness
}else d=(this.vel.x*c.x+this.vel.y*c.y)/(c.x*c.x+c.y*c.y),this.vel.x=c.x*d,this.vel.y=c.y*d,c=Math.atan2(c.x,c.y),c>this.slopeStanding.min&&c<this.slopeStanding.max&&(this.standing=!0)
}this.pos.x=b.pos.x;
this.pos.y=b.pos.y
}
})
});
ig.baked=!0;

ig.module("plugins.tweens-handler").requires("impact.entity","plugins.tween","plugins.patches.entity-patch").defines(function(){
Array.prototype.indexOf||(Array.prototype.indexOf=function(b){
for(var d=0;
d<this.length;
++d)if(this[d]===b)return d;
return-1
});
ig.TweensHandler=ig.Class.extend({
_tweens:[],_systemPausedTweens:[],init:function(){

},getAll:function(){
return this._tweens
},removeAll:function(){
this._tweens=[]
},add:function(b){
this._tweens.push(b)
},remove:function(b){
b=this._tweens.indexOf(b);

-1!==b&&this._tweens.splice(b,1)
},onSystemPause:function(){
if(0===this._tweens.length)return!1;
for(var b=0,d=null;
b<this._tweens.length;
)d=this._tweens[b],d._isPlaying&&(this._systemPausedTweens.push(d),d.pause()),b++;
return!0
},onSystemResume:function(){
if(0===this._systemPausedTweens.length)return!1;
for(var b=0;
b<this._systemPausedTweens.length;
)this._systemPausedTweens[b].resume(),b++;
this._systemPausedTweens=[];
return!0
},update:function(b,d){
if(0===this._tweens.length)return!1;
var e=0;
for(b=void 0!==
b?b:ig.game.tweens.now();
e<this._tweens.length;
)this._tweens[e].update(b)||d?e++:this._tweens.splice(e,1);
return!0
},now:function(){
return Date.now()
}
});
ig.TweenDef=ig.Class.extend({
_ent:null,_valuesStart:{

},_valuesEnd:{

},_valuesStartRepeat:{

},_duration:1E3,_repeat:0,_yoyo:!1,_isPlaying:!1,_reversed:!1,_delayTime:0,_startTime:null,_pauseTime:null,_easingFunction:ig.Tween.Easing.Linear.EaseNone,_interpolationFunction:ig.Tween.Interpolation.Linear,_chainedTweens:[],_onStartCallback:null,_onStartCallbackFired:!1,
_onUpdateCallback:null,_onCompleteCallback:null,_onStopCallback:null,_onPauseCallback:null,_onResumeCallback:null,_currentElapsed:0,init:function(b){
this._object=b
},to:function(b,d){
this._valuesEnd=b;
void 0!==d&&(this._duration=d);
return this
},start:function(b){
if(this._isPlaying)return this;
ig.game.tweens.add(this);
this._isPlaying=!0;
this._onStartCallbackFired=!1;
this._startTime=void 0!==b?b:ig.game.tweens.now();
this._startTime+=this._delayTime;
for(var d in this._valuesEnd){
if(this._valuesEnd[d]instanceof
Array){
if(0===this._valuesEnd[d].length)continue;
this._valuesEnd[d]=[this._object[d]].concat(this._valuesEnd[d])
}void 0!==this._object[d]&&(this._valuesStart[d]=this._object[d],!1===this._valuesStart[d]instanceof Array&&(this._valuesStart[d]*=1),this._valuesStartRepeat[d]=this._valuesStart[d]||0)
}return this
},stop:function(){
if(!this._isPlaying)return this;
ig.game.tweens.remove(this);
this._isPlaying=!1;
null!==this._onStopCallback&&this._onStopCallback.call(this._object,this._object);
this.stopChainedTweens();

return this
},pause:function(){
if(!this._isPlaying)return this;
ig.game.tweens.remove(this);
this._isPlaying=!1;
this._pauseTime=ig.game.tweens.now();
null!==this._onPauseCallback&&this._onPauseCallback.call(this._object,this._object);
return this
},resume:function(){
if(this._isPlaying||!this._pauseTime)return this;
var b=ig.game.tweens.now()-this._pauseTime;
this._startTime+=b;
ig.game.tweens.add(this);
this._isPlaying=!0;
null!==this._onResumeCallback&&this._onResumeCallback.call(this._object,this._object);

this._pauseTime=null;
return this
},end:function(){
this.update(this._startTime+this._duration);
return this
},stopChainedTweens:function(){
for(var b=0,d=this._chainedTweens.length;
b<d;
b++)this._chainedTweens[b].stop()
},delay:function(b){
this._delayTime=b;
return this
},repeat:function(b){
this._repeat=b;
return this
},repeatDelay:function(b){
this._repeatDelayTime=b;
return this
},yoyo:function(b){
this._yoyo=b;
return this
},easing:function(b){
this._easingFunction=b;
return this
},interpolation:function(b){
this._interpolationFunction=
b;
return this
},chain:function(){
this._chainedTweens=arguments;
return this
},onStart:function(b){
this._onStartCallback=b;
return this
},onUpdate:function(b){
this._onUpdateCallback=b;
return this
},onComplete:function(b){
this._onCompleteCallback=b;
return this
},onStop:function(b){
this._onStopCallback=b;
return this
},onPause:function(b){
this._onPauseCallback=b;
return this
},onResume:function(b){
this._onResumeCallback=b;
return this
},update:function(b){
var d,e,f;
if(b<this._startTime)return!0;
!1===this._onStartCallbackFired&&
(null!==this._onStartCallback&&this._onStartCallback.call(this._object,this._object),this._onStartCallbackFired=!0);
e=(b-this._startTime)/this._duration;
this._currentElapsed=e=1<e?1:e;
f=this._easingFunction(e);
for(d in this._valuesEnd)if(void 0!==this._valuesStart[d]){
var g=this._valuesStart[d]||0,p=this._valuesEnd[d];
p instanceof Array?this._object[d]=this._interpolationFunction(p,f):("string"===typeof p&&(p="+"===p.charAt(0)||"-"===p.charAt(0)?g+parseFloat(p):parseFloat(p)),"number"===typeof p&&
(this._object[d]=g+(p-g)*f))
}null!==this._onUpdateCallback&&this._onUpdateCallback.call(this._object,this._object,f);
if(1===e)if(0<this._repeat){
isFinite(this._repeat)&&this._repeat--;
for(d in this._valuesStartRepeat)"string"===typeof this._valuesEnd[d]&&(this._valuesStartRepeat[d]=_valuesStartRepeat[d]+parseFloat(_valuesEnd[d])),this._yoyo&&(e=this._valuesStartRepeat[d],this._valuesStartRepeat[d]=this._valuesEnd[d],this._valuesEnd[d]=e),this._valuesStart[d]=this._valuesStartRepeat[d];
this._yoyo&&
(this._reversed=!this._reversed);
this._startTime=void 0!==this._repeatDelayTime?b+this._repeatDelayTime:b+this._delayTime
}else{
null!==this._onCompleteCallback&&this._onCompleteCallback.call(this._object,this._object);
b=0;
for(d=this._chainedTweens.length;
b<d;
b++)this._chainedTweens[b].start(this._startTime+this._duration);
return!1
}return!0
}
});
var b=[1];
ig.Tween.Interpolation={
Linear:function(b,d){
var e=b.length-1,f=e*d,g=Math.floor(f),p=ig.Tween.Interpolation.Utils.Linear;
return 0>d?p(b[0],b[1],f):
1<d?p(b[e],b[e-1],e-f):p(b[g],b[g+1>e?e:g+1],f-g)
},Bezier:function(b,d){
for(var e=0,f=b.length-1,g=Math.pow,p=ig.Tween.Interpolation.Utils.Bernstein,n=0;
n<=f;
n++)e+=g(1-d,f-n)*g(d,n)*b[n]*p(f,n);
return e
},CatmullRom:function(b,d){
var e=b.length-1,f=e*d,g=Math.floor(f),p=ig.Tween.Interpolation.Utils.CatmullRom;
return b[0]===b[e]?(0>d&&(g=Math.floor(f=e*(1+d))),p(b[(g-1+e)%e],b[g],b[(g+1)%e],b[(g+2)%e],f-g)):0>d?b[0]-(p(b[0],b[0],b[1],b[1],-f)-b[0]):1<d?b[e]-(p(b[e],b[e],b[e-1],b[e-1],f-e)-b[e]):p(b[g?
g-1:0],b[g],b[e<g+1?e:g+1],b[e<g+2?e:g+2],f-g)
},Utils:{
Linear:function(b,d,e){
return(d-b)*e+b
},Bernstein:function(b,d){
var e=ig.Tween.Interpolation.Utils.Factorial;
return e(b)/e(d)/e(b-d)
},Factorial:function(c){
var d=1;
if(b[c])return b[c];
for(var e=c;
1<e;
e--)d*=e;
return b[c]=d
},CatmullRom:function(b,d,e,f,g){
b=0.5*(e-b);
f=0.5*(f-d);
var p=g*g;
return(2*d-2*e+b+f)*g*p+(-3*d+3*e-2*b-f)*p+b*g+d
}
}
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
var Box2D={
SCALE:0.1
};

(function(b,c){
function d(){

}!(Object.prototype.defineProperty instanceof Function)&&Object.prototype.__defineGetter__ instanceof Function&&Object.prototype.__defineSetter__ instanceof Function&&(Object.defineProperty=function(b,c,d){
d.get instanceof Function&&b.__defineGetter__(c,d.get);
d.set instanceof Function&&b.__defineSetter__(c,d.set)
});
b.inherit=function(b,c){
d.prototype=c.prototype;
b.prototype=new d;
b.prototype.constructor=b
};
b.generateCallback=function(b,c){
return function(){
c.apply(b,arguments)
}
};

b.NVector=function(b){
b===c&&(b=0);
for(var d=Array(b||0),g=0;
g<b;
++g)d[g]=0;
return d
};
b.is=function(b,d){
return null===b?!1:d instanceof Function&&b instanceof d||b.constructor.__implements!=c&&b.constructor.__implements[d]?!0:!1
};
b.parseUInt=function(b){
return Math.abs(parseInt(b))
}
})(Box2D);
var Vector=Array,Vector_a2j_Number=Box2D.NVector;
"undefined"===typeof Box2D&&(Box2D={

});
"undefined"===typeof Box2D.Collision&&(Box2D.Collision={

});

"undefined"===typeof Box2D.Collision.Shapes&&(Box2D.Collision.Shapes={

});
"undefined"===typeof Box2D.Common&&(Box2D.Common={

});
"undefined"===typeof Box2D.Common.Math&&(Box2D.Common.Math={

});
"undefined"===typeof Box2D.Dynamics&&(Box2D.Dynamics={

});
"undefined"===typeof Box2D.Dynamics.Contacts&&(Box2D.Dynamics.Contacts={

});
"undefined"===typeof Box2D.Dynamics.Controllers&&(Box2D.Dynamics.Controllers={

});
"undefined"===typeof Box2D.Dynamics.Joints&&(Box2D.Dynamics.Joints={

});

(function(){
function b(){
b.b2AABB.apply(this,arguments)
}function c(){
c.b2Bound.apply(this,arguments)
}function d(){
d.b2BoundValues.apply(this,arguments);
this.constructor===d&&this.b2BoundValues.apply(this,arguments)
}function e(){
e.b2Collision.apply(this,arguments)
}function f(){
f.b2ContactID.apply(this,arguments);
this.constructor===f&&this.b2ContactID.apply(this,arguments)
}function g(){
g.b2ContactPoint.apply(this,arguments)
}function p(){
p.b2Distance.apply(this,arguments)
}function n(){
n.b2DistanceInput.apply(this,
arguments)
}function j(){
j.b2DistanceOutput.apply(this,arguments)
}function z(){
z.b2DistanceProxy.apply(this,arguments)
}function A(){
A.b2DynamicTree.apply(this,arguments);
this.constructor===A&&this.b2DynamicTree.apply(this,arguments)
}function D(){
D.b2DynamicTreeBroadPhase.apply(this,arguments)
}function E(){
E.b2DynamicTreeNode.apply(this,arguments)
}function l(){
l.b2DynamicTreePair.apply(this,arguments)
}function Q(){
Q.b2Manifold.apply(this,arguments);
this.constructor===Q&&this.b2Manifold.apply(this,arguments)
}
function F(){
F.b2ManifoldPoint.apply(this,arguments);
this.constructor===F&&this.b2ManifoldPoint.apply(this,arguments)
}function s(){
s.b2Point.apply(this,arguments)
}function J(){
J.b2RayCastInput.apply(this,arguments);
this.constructor===J&&this.b2RayCastInput.apply(this,arguments)
}function L(){
L.b2RayCastOutput.apply(this,arguments)
}function R(){
R.b2Segment.apply(this,arguments)
}function T(){
T.b2SeparationFunction.apply(this,arguments)
}function Y(){
Y.b2Simplex.apply(this,arguments);
this.constructor===
Y&&this.b2Simplex.apply(this,arguments)
}function N(){
N.b2SimplexCache.apply(this,arguments)
}function ba(){
ba.b2SimplexVertex.apply(this,arguments)
}function P(){
P.b2TimeOfImpact.apply(this,arguments)
}function O(){
O.b2TOIInput.apply(this,arguments)
}function fa(){
fa.b2WorldManifold.apply(this,arguments);
this.constructor===fa&&this.b2WorldManifold.apply(this,arguments)
}function Z(){
Z.ClipVertex.apply(this,arguments)
}function q(){
q.Features.apply(this,arguments)
}function B(){
B.b2CircleShape.apply(this,
arguments);
this.constructor===B&&this.b2CircleShape.apply(this,arguments)
}function G(){
G.b2EdgeChainDef.apply(this,arguments);
this.constructor===G&&this.b2EdgeChainDef.apply(this,arguments)
}function I(){
I.b2EdgeShape.apply(this,arguments);
this.constructor===I&&this.b2EdgeShape.apply(this,arguments)
}function V(){
V.b2MassData.apply(this,arguments)
}function ga(){
ga.b2PolygonShape.apply(this,arguments);
this.constructor===ga&&this.b2PolygonShape.apply(this,arguments)
}function X(){
X.b2Shape.apply(this,
arguments);
this.constructor===X&&this.b2Shape.apply(this,arguments)
}function m(){
m.b2Color.apply(this,arguments);
this.constructor===m&&this.b2Color.apply(this,arguments)
}function u(){
u.b2Settings.apply(this,arguments)
}function S(){
S.b2Mat22.apply(this,arguments);
this.constructor===S&&this.b2Mat22.apply(this,arguments)
}function t(){
t.b2Mat33.apply(this,arguments);
this.constructor===t&&this.b2Mat33.apply(this,arguments)
}function W(){
W.b2Math.apply(this,arguments)
}function oa(){
oa.b2Sweep.apply(this,
arguments)
}function ka(){
ka.b2Transform.apply(this,arguments);
this.constructor===ka&&this.b2Transform.apply(this,arguments)
}function C(){
C.b2Vec2.apply(this,arguments);
this.constructor===C&&this.b2Vec2.apply(this,arguments)
}function H(){
H.b2Vec3.apply(this,arguments);
this.constructor===H&&this.b2Vec3.apply(this,arguments)
}function U(){
U.b2Body.apply(this,arguments);
this.constructor===U&&this.b2Body.apply(this,arguments)
}function da(){
da.b2BodyDef.apply(this,arguments);
this.constructor===da&&this.b2BodyDef.apply(this,
arguments)
}function M(){
M.b2ContactFilter.apply(this,arguments)
}function K(){
K.b2ContactImpulse.apply(this,arguments)
}function Fb(){
Fb.b2ContactListener.apply(this,arguments)
}function Aa(){
Aa.b2ContactManager.apply(this,arguments);
this.constructor===Aa&&this.b2ContactManager.apply(this,arguments)
}function cb(){
cb.b2DebugDraw.apply(this,arguments);
this.constructor===cb&&this.b2DebugDraw.apply(this,arguments)
}function eb(){
eb.b2DestructionListener.apply(this,arguments)
}function La(){
La.b2FilterData.apply(this,
arguments)
}function Ma(){
Ma.b2Fixture.apply(this,arguments);
this.constructor===Ma&&this.b2Fixture.apply(this,arguments)
}function fb(){
fb.b2FixtureDef.apply(this,arguments);
this.constructor===fb&&this.b2FixtureDef.apply(this,arguments)
}function Na(){
Na.b2Island.apply(this,arguments);
this.constructor===Na&&this.b2Island.apply(this,arguments)
}function pb(){
pb.b2TimeStep.apply(this,arguments)
}function qb(){
qb.b2World.apply(this,arguments);
this.constructor===qb&&this.b2World.apply(this,arguments)
}function ia(){
ia.b2CircleContact.apply(this,
arguments)
}function r(){
r.b2Contact.apply(this,arguments);
this.constructor===r&&this.b2Contact.apply(this,arguments)
}function rb(){
rb.b2ContactConstraint.apply(this,arguments);
this.constructor===rb&&this.b2ContactConstraint.apply(this,arguments)
}function Gb(){
Gb.b2ContactConstraintPoint.apply(this,arguments)
}function Hb(){
Hb.b2ContactEdge.apply(this,arguments)
}function sb(){
sb.b2ContactFactory.apply(this,arguments);
this.constructor===sb&&this.b2ContactFactory.apply(this,arguments)
}function Ba(){
Ba.b2ContactRegister.apply(this,
arguments)
}function gb(){
gb.b2ContactResult.apply(this,arguments)
}function ha(){
ha.b2ContactSolver.apply(this,arguments);
this.constructor===ha&&this.b2ContactSolver.apply(this,arguments)
}function jb(){
jb.b2EdgeAndCircleContact.apply(this,arguments)
}function sa(){
sa.b2NullContact.apply(this,arguments);
this.constructor===sa&&this.b2NullContact.apply(this,arguments)
}function ua(){
ua.b2PolyAndCircleContact.apply(this,arguments)
}function kb(){
kb.b2PolyAndEdgeContact.apply(this,arguments)
}function ub(){
ub.b2PolygonContact.apply(this,
arguments)
}function vb(){
vb.b2PositionSolverManifold.apply(this,arguments);
this.constructor===vb&&this.b2PositionSolverManifold.apply(this,arguments)
}function Kb(){
Kb.b2BuoyancyController.apply(this,arguments)
}function wb(){
wb.b2ConstantAccelController.apply(this,arguments)
}function Ea(){
Ea.b2ConstantForceController.apply(this,arguments)
}function hb(){
hb.b2Controller.apply(this,arguments)
}function xb(){
xb.b2ControllerEdge.apply(this,arguments)
}function Va(){
Va.b2GravityController.apply(this,arguments)
}
function Wa(){
Wa.b2TensorDampingController.apply(this,arguments)
}function Xa(){
Xa.b2DistanceJoint.apply(this,arguments);
this.constructor===Xa&&this.b2DistanceJoint.apply(this,arguments)
}function Qa(){
Qa.b2DistanceJointDef.apply(this,arguments);
this.constructor===Qa&&this.b2DistanceJointDef.apply(this,arguments)
}function Ya(){
Ya.b2FrictionJoint.apply(this,arguments);
this.constructor===Ya&&this.b2FrictionJoint.apply(this,arguments)
}function $a(){
$a.b2FrictionJointDef.apply(this,arguments);
this.constructor===
$a&&this.b2FrictionJointDef.apply(this,arguments)
}function Ga(){
Ga.b2GearJoint.apply(this,arguments);
this.constructor===Ga&&this.b2GearJoint.apply(this,arguments)
}function ja(){
ja.b2GearJointDef.apply(this,arguments);
this.constructor===ja&&this.b2GearJointDef.apply(this,arguments)
}function ca(){
ca.b2Jacobian.apply(this,arguments)
}function Sa(){
Sa.b2Joint.apply(this,arguments);
this.constructor===Sa&&this.b2Joint.apply(this,arguments)
}function lb(){
lb.b2JointDef.apply(this,arguments);
this.constructor===
lb&&this.b2JointDef.apply(this,arguments)
}function Pa(){
Pa.b2JointEdge.apply(this,arguments)
}function ab(){
ab.b2LineJoint.apply(this,arguments);
this.constructor===ab&&this.b2LineJoint.apply(this,arguments)
}function ib(){
ib.b2LineJointDef.apply(this,arguments);
this.constructor===ib&&this.b2LineJointDef.apply(this,arguments)
}function Ra(){
Ra.b2MouseJoint.apply(this,arguments);
this.constructor===Ra&&this.b2MouseJoint.apply(this,arguments)
}function za(){
za.b2MouseJointDef.apply(this,arguments);
this.constructor===
za&&this.b2MouseJointDef.apply(this,arguments)
}function Ha(){
Ha.b2PrismaticJoint.apply(this,arguments);
this.constructor===Ha&&this.b2PrismaticJoint.apply(this,arguments)
}function ya(){
ya.b2PrismaticJointDef.apply(this,arguments);
this.constructor===ya&&this.b2PrismaticJointDef.apply(this,arguments)
}function ea(){
ea.b2PulleyJoint.apply(this,arguments);
this.constructor===ea&&this.b2PulleyJoint.apply(this,arguments)
}function qa(){
qa.b2PulleyJointDef.apply(this,arguments);
this.constructor===qa&&this.b2PulleyJointDef.apply(this,
arguments)
}function pa(){
pa.b2RevoluteJoint.apply(this,arguments);
this.constructor===pa&&this.b2RevoluteJoint.apply(this,arguments)
}function ma(){
ma.b2RevoluteJointDef.apply(this,arguments);
this.constructor===ma&&this.b2RevoluteJointDef.apply(this,arguments)
}function Ca(){
Ca.b2WeldJoint.apply(this,arguments);
this.constructor===Ca&&this.b2WeldJoint.apply(this,arguments)
}function Ta(){
Ta.b2WeldJointDef.apply(this,arguments);
this.constructor===Ta&&this.b2WeldJointDef.apply(this,arguments)
}Box2D.Collision.IBroadPhase=
"Box2D.Collision.IBroadPhase";
Box2D.Collision.b2AABB=b;
Box2D.Collision.b2Bound=c;
Box2D.Collision.b2BoundValues=d;
Box2D.Collision.b2Collision=e;
Box2D.Collision.b2ContactID=f;
Box2D.Collision.b2ContactPoint=g;
Box2D.Collision.b2Distance=p;
Box2D.Collision.b2DistanceInput=n;
Box2D.Collision.b2DistanceOutput=j;
Box2D.Collision.b2DistanceProxy=z;
Box2D.Collision.b2DynamicTree=A;
Box2D.Collision.b2DynamicTreeBroadPhase=D;
Box2D.Collision.b2DynamicTreeNode=E;
Box2D.Collision.b2DynamicTreePair=l;
Box2D.Collision.b2Manifold=
Q;
Box2D.Collision.b2ManifoldPoint=F;
Box2D.Collision.b2Point=s;
Box2D.Collision.b2RayCastInput=J;
Box2D.Collision.b2RayCastOutput=L;
Box2D.Collision.b2Segment=R;
Box2D.Collision.b2SeparationFunction=T;
Box2D.Collision.b2Simplex=Y;
Box2D.Collision.b2SimplexCache=N;
Box2D.Collision.b2SimplexVertex=ba;
Box2D.Collision.b2TimeOfImpact=P;
Box2D.Collision.b2TOIInput=O;
Box2D.Collision.b2WorldManifold=fa;
Box2D.Collision.ClipVertex=Z;
Box2D.Collision.Features=q;
Box2D.Collision.Shapes.b2CircleShape=B;
Box2D.Collision.Shapes.b2EdgeChainDef=
G;
Box2D.Collision.Shapes.b2EdgeShape=I;
Box2D.Collision.Shapes.b2MassData=V;
Box2D.Collision.Shapes.b2PolygonShape=ga;
Box2D.Collision.Shapes.b2Shape=X;
Box2D.Common.b2internal="Box2D.Common.b2internal";
Box2D.Common.b2Color=m;
Box2D.Common.b2Settings=u;
Box2D.Common.Math.b2Mat22=S;
Box2D.Common.Math.b2Mat33=t;
Box2D.Common.Math.b2Math=W;
Box2D.Common.Math.b2Sweep=oa;
Box2D.Common.Math.b2Transform=ka;
Box2D.Common.Math.b2Vec2=C;
Box2D.Common.Math.b2Vec3=H;
Box2D.Dynamics.b2Body=U;
Box2D.Dynamics.b2BodyDef=da;
Box2D.Dynamics.b2ContactFilter=
M;
Box2D.Dynamics.b2ContactImpulse=K;
Box2D.Dynamics.b2ContactListener=Fb;
Box2D.Dynamics.b2ContactManager=Aa;
Box2D.Dynamics.b2DebugDraw=cb;
Box2D.Dynamics.b2DestructionListener=eb;
Box2D.Dynamics.b2FilterData=La;
Box2D.Dynamics.b2Fixture=Ma;
Box2D.Dynamics.b2FixtureDef=fb;
Box2D.Dynamics.b2Island=Na;
Box2D.Dynamics.b2TimeStep=pb;
Box2D.Dynamics.b2World=qb;
Box2D.Dynamics.Contacts.b2CircleContact=ia;
Box2D.Dynamics.Contacts.b2Contact=r;
Box2D.Dynamics.Contacts.b2ContactConstraint=rb;
Box2D.Dynamics.Contacts.b2ContactConstraintPoint=
Gb;
Box2D.Dynamics.Contacts.b2ContactEdge=Hb;
Box2D.Dynamics.Contacts.b2ContactFactory=sb;
Box2D.Dynamics.Contacts.b2ContactRegister=Ba;
Box2D.Dynamics.Contacts.b2ContactResult=gb;
Box2D.Dynamics.Contacts.b2ContactSolver=ha;
Box2D.Dynamics.Contacts.b2EdgeAndCircleContact=jb;
Box2D.Dynamics.Contacts.b2NullContact=sa;
Box2D.Dynamics.Contacts.b2PolyAndCircleContact=ua;
Box2D.Dynamics.Contacts.b2PolyAndEdgeContact=kb;
Box2D.Dynamics.Contacts.b2PolygonContact=ub;
Box2D.Dynamics.Contacts.b2PositionSolverManifold=
vb;
Box2D.Dynamics.Controllers.b2BuoyancyController=Kb;
Box2D.Dynamics.Controllers.b2ConstantAccelController=wb;
Box2D.Dynamics.Controllers.b2ConstantForceController=Ea;
Box2D.Dynamics.Controllers.b2Controller=hb;
Box2D.Dynamics.Controllers.b2ControllerEdge=xb;
Box2D.Dynamics.Controllers.b2GravityController=Va;
Box2D.Dynamics.Controllers.b2TensorDampingController=Wa;
Box2D.Dynamics.Joints.b2DistanceJoint=Xa;
Box2D.Dynamics.Joints.b2DistanceJointDef=Qa;
Box2D.Dynamics.Joints.b2FrictionJoint=Ya;
Box2D.Dynamics.Joints.b2FrictionJointDef=
$a;
Box2D.Dynamics.Joints.b2GearJoint=Ga;
Box2D.Dynamics.Joints.b2GearJointDef=ja;
Box2D.Dynamics.Joints.b2Jacobian=ca;
Box2D.Dynamics.Joints.b2Joint=Sa;
Box2D.Dynamics.Joints.b2JointDef=lb;
Box2D.Dynamics.Joints.b2JointEdge=Pa;
Box2D.Dynamics.Joints.b2LineJoint=ab;
Box2D.Dynamics.Joints.b2LineJointDef=ib;
Box2D.Dynamics.Joints.b2MouseJoint=Ra;
Box2D.Dynamics.Joints.b2MouseJointDef=za;
Box2D.Dynamics.Joints.b2PrismaticJoint=Ha;
Box2D.Dynamics.Joints.b2PrismaticJointDef=ya;
Box2D.Dynamics.Joints.b2PulleyJoint=
ea;
Box2D.Dynamics.Joints.b2PulleyJointDef=qa;
Box2D.Dynamics.Joints.b2RevoluteJoint=pa;
Box2D.Dynamics.Joints.b2RevoluteJointDef=ma;
Box2D.Dynamics.Joints.b2WeldJoint=Ca;
Box2D.Dynamics.Joints.b2WeldJointDef=Ta
})();
Box2D.postDefs=[];

(function(){
var b=Box2D.Collision.Shapes.b2CircleShape,c=Box2D.Collision.Shapes.b2PolygonShape,d=Box2D.Collision.Shapes.b2Shape,e=Box2D.Common.b2Settings,f=Box2D.Common.Math.b2Math,g=Box2D.Common.Math.b2Sweep,p=Box2D.Common.Math.b2Transform,n=Box2D.Common.Math.b2Vec2,j=Box2D.Collision.b2AABB,z=Box2D.Collision.b2Bound,A=Box2D.Collision.b2BoundValues,D=Box2D.Collision.b2Collision,E=Box2D.Collision.b2ContactID,l=Box2D.Collision.b2ContactPoint,Q=Box2D.Collision.b2Distance,F=Box2D.Collision.b2DistanceInput,
s=Box2D.Collision.b2DistanceOutput,J=Box2D.Collision.b2DistanceProxy,L=Box2D.Collision.b2DynamicTree,R=Box2D.Collision.b2DynamicTreeBroadPhase,T=Box2D.Collision.b2DynamicTreeNode,Y=Box2D.Collision.b2DynamicTreePair,N=Box2D.Collision.b2Manifold,ba=Box2D.Collision.b2ManifoldPoint,P=Box2D.Collision.b2Point,O=Box2D.Collision.b2RayCastInput,fa=Box2D.Collision.b2RayCastOutput,Z=Box2D.Collision.b2Segment,q=Box2D.Collision.b2SeparationFunction,B=Box2D.Collision.b2Simplex,G=Box2D.Collision.b2SimplexCache,
I=Box2D.Collision.b2SimplexVertex,V=Box2D.Collision.b2TimeOfImpact,ga=Box2D.Collision.b2TOIInput,X=Box2D.Collision.b2WorldManifold,m=Box2D.Collision.ClipVertex,u=Box2D.Collision.Features,S=Box2D.Collision.IBroadPhase;
j.b2AABB=function(){
this.lowerBound=new n;
this.upperBound=new n
};
j.prototype.IsValid=function(){
var b=this.upperBound.y-this.lowerBound.y;
return 0<=this.upperBound.x-this.lowerBound.x&&0<=b&&this.lowerBound.IsValid()&&this.upperBound.IsValid()
};
j.prototype.GetCenter=function(){
return new n((this.lowerBound.x+
this.upperBound.x)/2,(this.lowerBound.y+this.upperBound.y)/2)
};
j.prototype.GetExtents=function(){
return new n((this.upperBound.x-this.lowerBound.x)/2,(this.upperBound.y-this.lowerBound.y)/2)
};
j.prototype.Contains=function(b){
return this.lowerBound.x<=b.lowerBound.x&&this.lowerBound.y<=b.lowerBound.y&&b.upperBound.x<=this.upperBound.x&&b.upperBound.y<=this.upperBound.y
};
j.prototype.RayCast=function(b,c){
var d=-Number.MAX_VALUE,e=Number.MAX_VALUE,m=c.p1.x,f=c.p1.y,g=c.p2.x-c.p1.x,j=c.p2.y-c.p1.y,q=
Math.abs(j),u=b.normal,n=0,l=0,B=0;
if(Math.abs(g)<Number.MIN_VALUE){
if(m<this.lowerBound.x||this.upperBound.x<m)return!1
}else if(n=1/g,l=(this.lowerBound.x-m)*n,n*=this.upperBound.x-m,B=-1,l>n&&(B=l,l=n,n=B,B=1),l>d&&(u.x=B,u.y=0,d=l),e=Math.min(e,n),d>e)return!1;
if(q<Number.MIN_VALUE){
if(f<this.lowerBound.y||this.upperBound.y<f)return!1
}else if(n=1/j,l=(this.lowerBound.y-f)*n,n*=this.upperBound.y-f,B=-1,l>n&&(B=l,l=n,n=B,B=1),l>d&&(u.y=B,u.x=0,d=l),e=Math.min(e,n),d>e)return!1;
b.fraction=d;
return!0
};

j.prototype.TestOverlap=function(b){
var c=b.lowerBound.y-this.upperBound.y,d=this.lowerBound.y-b.upperBound.y;
return 0<b.lowerBound.x-this.upperBound.x||0<c||0<this.lowerBound.x-b.upperBound.x||0<d?!1:!0
};
j.Combine=function(b,c){
var d=new j;
d.Combine(b,c);
return d
};
j.prototype.Combine=function(b,c){
this.lowerBound.x=Math.min(b.lowerBound.x,c.lowerBound.x);
this.lowerBound.y=Math.min(b.lowerBound.y,c.lowerBound.y);
this.upperBound.x=Math.max(b.upperBound.x,c.upperBound.x);
this.upperBound.y=Math.max(b.upperBound.y,
c.upperBound.y)
};
z.b2Bound=function(){

};
z.prototype.IsLower=function(){
return 0==(this.value&1)
};
z.prototype.IsUpper=function(){
return 1==(this.value&1)
};
z.prototype.Swap=function(b){
var c=this.value,d=this.proxy,e=this.stabbingCount;
this.value=b.value;
this.proxy=b.proxy;
this.stabbingCount=b.stabbingCount;
b.value=c;
b.proxy=d;
b.stabbingCount=e
};
A.b2BoundValues=function(){

};
A.prototype.b2BoundValues=function(){
this.lowerValues=new Vector_a2j_Number;
this.lowerValues[0]=0;
this.lowerValues[1]=0;
this.upperValues=
new Vector_a2j_Number;
this.upperValues[0]=0;
this.upperValues[1]=0
};
D.b2Collision=function(){

};
D.ClipSegmentToLine=function(b,c,d,e){
void 0===e&&(e=0);
var m,f=0;
m=c[0];
var g=m.v;
m=c[1];
var j=m.v,q=d.x*g.x+d.y*g.y-e;
m=d.x*j.x+d.y*j.y-e;
0>=q&&b[f++].Set(c[0]);
0>=m&&b[f++].Set(c[1]);
0>q*m&&(d=q/(q-m),m=b[f],m=m.v,m.x=g.x+d*(j.x-g.x),m.y=g.y+d*(j.y-g.y),m=b[f],m.id=(0<q?c[0]:c[1]).id,++f);
return f
};
D.EdgeSeparation=function(b,c,d,e,m){
void 0===d&&(d=0);
parseInt(b.m_vertexCount);
var f=b.m_vertices;
b=b.m_normals;

var g=parseInt(e.m_vertexCount),j=e.m_vertices,q,u;
q=c.R;
u=b[d];
b=q.col1.x*u.x+q.col2.x*u.y;
e=q.col1.y*u.x+q.col2.y*u.y;
q=m.R;
var n=q.col1.x*b+q.col1.y*e;
q=q.col2.x*b+q.col2.y*e;
for(var l=0,B=Number.MAX_VALUE,I=0;
I<g;
++I)u=j[I],u=u.x*n+u.y*q,u<B&&(B=u,l=I);
u=f[d];
q=c.R;
d=c.position.x+(q.col1.x*u.x+q.col2.x*u.y);
c=c.position.y+(q.col1.y*u.x+q.col2.y*u.y);
u=j[l];
q=m.R;
f=m.position.x+(q.col1.x*u.x+q.col2.x*u.y);
m=m.position.y+(q.col1.y*u.x+q.col2.y*u.y);
return(f-d)*b+(m-c)*e
};
D.FindMaxSeparation=function(b,
c,d,e,m){
var f=parseInt(c.m_vertexCount),g=c.m_normals,j,q;
q=m.R;
j=e.m_centroid;
var u=m.position.x+(q.col1.x*j.x+q.col2.x*j.y),n=m.position.y+(q.col1.y*j.x+q.col2.y*j.y);
q=d.R;
j=c.m_centroid;
u-=d.position.x+(q.col1.x*j.x+q.col2.x*j.y);
n-=d.position.y+(q.col1.y*j.x+q.col2.y*j.y);
q=u*d.R.col1.x+n*d.R.col1.y;
for(var n=u*d.R.col2.x+n*d.R.col2.y,u=0,l=-Number.MAX_VALUE,B=0;
B<f;
++B)j=g[B],j=j.x*q+j.y*n,j>l&&(l=j,u=B);
g=D.EdgeSeparation(c,d,u,e,m);
j=parseInt(0<=u-1?u-1:f-1);
q=D.EdgeSeparation(c,d,j,e,m);

var n=parseInt(u+1<f?u+1:0),l=D.EdgeSeparation(c,d,n,e,m),I=0,S=0;
if(q>g&&q>l)S=-1,B=j,I=q;
else if(l>g)S=1,B=n,I=l;
else return b[0]=u,g;
for(;
)if(u=-1==S?0<=B-1?B-1:f-1:B+1<f?B+1:0,g=D.EdgeSeparation(c,d,u,e,m),g>I)B=u,I=g;
else break;
b[0]=B;
return I
};
D.FindIncidentEdge=function(b,c,d,e,m,f){
void 0===e&&(e=0);
parseInt(c.m_vertexCount);
var g=c.m_normals,j=parseInt(m.m_vertexCount);
c=m.m_vertices;
m=m.m_normals;
var q;
q=d.R;
d=g[e];
var g=q.col1.x*d.x+q.col2.x*d.y,u=q.col1.y*d.x+q.col2.y*d.y;
q=f.R;
d=q.col1.x*
g+q.col1.y*u;
u=q.col2.x*g+q.col2.y*u;
g=d;
q=0;
for(var n=Number.MAX_VALUE,l=0;
l<j;
++l)d=m[l],d=g*d.x+u*d.y,d<n&&(n=d,q=l);
m=parseInt(q);
g=parseInt(m+1<j?m+1:0);
j=b[0];
d=c[m];
q=f.R;
j.v.x=f.position.x+(q.col1.x*d.x+q.col2.x*d.y);
j.v.y=f.position.y+(q.col1.y*d.x+q.col2.y*d.y);
j.id.features.referenceEdge=e;
j.id.features.incidentEdge=m;
j.id.features.incidentVertex=0;
j=b[1];
d=c[g];
q=f.R;
j.v.x=f.position.x+(q.col1.x*d.x+q.col2.x*d.y);
j.v.y=f.position.y+(q.col1.y*d.x+q.col2.y*d.y);
j.id.features.referenceEdge=
e;
j.id.features.incidentEdge=g;
j.id.features.incidentVertex=1
};
D.MakeClipPointVector=function(){
var b=new Vector(2);
b[0]=new m;
b[1]=new m;
return b
};
D.CollidePolygons=function(b,c,d,m,f){
var g;
b.m_pointCount=0;
var j=c.m_radius+m.m_radius;
D.s_edgeAO[0]=0;
var q=D.FindMaxSeparation(D.s_edgeAO,c,d,m,f);
g=D.s_edgeAO[0];
if(!(q>j)){
var u;
D.s_edgeBO[0]=0;
var n=D.FindMaxSeparation(D.s_edgeBO,m,f,c,d);
u=D.s_edgeBO[0];
if(!(n>j)){
var l=0,B=0;
n>0.98*q+0.001?(q=m,m=c,c=f,l=u,b.m_type=N.e_faceB,B=1):(q=c,c=d,d=f,
l=g,b.m_type=N.e_faceA,B=0);
g=D.s_incidentEdge;
D.FindIncidentEdge(g,q,c,l,m,d);
u=parseInt(q.m_vertexCount);
f=q.m_vertices;
var q=f[l],I;
I=l+1<u?f[parseInt(l+1)]:f[0];
l=D.s_localTangent;
l.Set(I.x-q.x,I.y-q.y);
l.Normalize();
f=D.s_localNormal;
f.x=l.y;
f.y=-l.x;
m=D.s_planePoint;
m.Set(0.5*(q.x+I.x),0.5*(q.y+I.y));
n=D.s_tangent;
u=c.R;
n.x=u.col1.x*l.x+u.col2.x*l.y;
n.y=u.col1.y*l.x+u.col2.y*l.y;
var S=D.s_tangent2;
S.x=-n.x;
S.y=-n.y;
l=D.s_normal;
l.x=n.y;
l.y=-n.x;
var G=D.s_v11,s=D.s_v12;
G.x=c.position.x+(u.col1.x*
q.x+u.col2.x*q.y);
G.y=c.position.y+(u.col1.y*q.x+u.col2.y*q.y);
s.x=c.position.x+(u.col1.x*I.x+u.col2.x*I.y);
s.y=c.position.y+(u.col1.y*I.x+u.col2.y*I.y);
c=l.x*G.x+l.y*G.y;
u=n.x*s.x+n.y*s.y+j;
I=D.s_clipPoints1;
q=D.s_clipPoints2;
s=D.ClipSegmentToLine(I,g,S,-n.x*G.x-n.y*G.y+j);
if(!(2>s)&&(s=D.ClipSegmentToLine(q,I,n,u),!(2>s))){
b.m_localPlaneNormal.SetV(f);
b.m_localPoint.SetV(m);
for(m=f=0;
m<e.b2_maxManifoldPoints;
++m)g=q[m],l.x*g.v.x+l.y*g.v.y-c<=j&&(n=b.m_points[f],u=d.R,S=g.v.x-d.position.x,G=g.v.y-
d.position.y,n.m_localPoint.x=S*u.col1.x+G*u.col1.y,n.m_localPoint.y=S*u.col2.x+G*u.col2.y,n.m_id.Set(g.id),n.m_id.features.flip=B,++f);
b.m_pointCount=f
}
}
}
};
D.CollideCircles=function(b,c,d,e,m){
b.m_pointCount=0;
var f,g;
f=d.R;
g=c.m_p;
var j=d.position.x+(f.col1.x*g.x+f.col2.x*g.y);
d=d.position.y+(f.col1.y*g.x+f.col2.y*g.y);
f=m.R;
g=e.m_p;
j=m.position.x+(f.col1.x*g.x+f.col2.x*g.y)-j;
m=m.position.y+(f.col1.y*g.x+f.col2.y*g.y)-d;
f=c.m_radius+e.m_radius;
j*j+m*m>f*f||(b.m_type=N.e_circles,b.m_localPoint.SetV(c.m_p),
b.m_localPlaneNormal.SetZero(),b.m_pointCount=1,b.m_points[0].m_localPoint.SetV(e.m_p),b.m_points[0].m_id.key=0)
};
D.CollidePolygonAndCircle=function(b,c,d,e,m){
var f=b.m_pointCount=0,g=0,j,q;
q=m.R;
j=e.m_p;
var u=m.position.y+(q.col1.y*j.x+q.col2.y*j.y),f=m.position.x+(q.col1.x*j.x+q.col2.x*j.y)-d.position.x,g=u-d.position.y;
q=d.R;
d=f*q.col1.x+g*q.col1.y;
q=f*q.col2.x+g*q.col2.y;
var n=0,u=-Number.MAX_VALUE;
m=c.m_radius+e.m_radius;
var l=parseInt(c.m_vertexCount),B=c.m_vertices;
c=c.m_normals;
for(var I=
0;
I<l;
++I){
j=B[I];
f=d-j.x;
g=q-j.y;
j=c[I];
f=j.x*f+j.y*g;
if(f>m)return;
f>u&&(u=f,n=I)
}f=parseInt(n);
g=parseInt(f+1<l?f+1:0);
j=B[f];
B=B[g];
if(u<Number.MIN_VALUE)b.m_pointCount=1,b.m_type=N.e_faceA,b.m_localPlaneNormal.SetV(c[n]),b.m_localPoint.x=0.5*(j.x+B.x),b.m_localPoint.y=0.5*(j.y+B.y);
else if(u=(d-B.x)*(j.x-B.x)+(q-B.y)*(j.y-B.y),0>=(d-j.x)*(B.x-j.x)+(q-j.y)*(B.y-j.y)){
if((d-j.x)*(d-j.x)+(q-j.y)*(q-j.y)>m*m)return;
b.m_pointCount=1;
b.m_type=N.e_faceA;
b.m_localPlaneNormal.x=d-j.x;
b.m_localPlaneNormal.y=
q-j.y;
b.m_localPlaneNormal.Normalize();
b.m_localPoint.SetV(j)
}else if(0>=u){
if((d-B.x)*(d-B.x)+(q-B.y)*(q-B.y)>m*m)return;
b.m_pointCount=1;
b.m_type=N.e_faceA;
b.m_localPlaneNormal.x=d-B.x;
b.m_localPlaneNormal.y=q-B.y;
b.m_localPlaneNormal.Normalize();
b.m_localPoint.SetV(B)
}else{
n=0.5*(j.x+B.x);
j=0.5*(j.y+B.y);
u=(d-n)*c[f].x+(q-j)*c[f].y;
if(u>m)return;
b.m_pointCount=1;
b.m_type=N.e_faceA;
b.m_localPlaneNormal.x=c[f].x;
b.m_localPlaneNormal.y=c[f].y;
b.m_localPlaneNormal.Normalize();
b.m_localPoint.Set(n,
j)
}b.m_points[0].m_localPoint.SetV(e.m_p);
b.m_points[0].m_id.key=0
};
D.TestOverlap=function(b,c){
var d=c.lowerBound,e=b.upperBound,m=d.x-e.x,f=d.y-e.y,d=b.lowerBound,e=c.upperBound,g=d.y-e.y;
return 0<m||0<f||0<d.x-e.x||0<g?!1:!0
};
Box2D.postDefs.push(function(){
Box2D.Collision.b2Collision.s_incidentEdge=D.MakeClipPointVector();
Box2D.Collision.b2Collision.s_clipPoints1=D.MakeClipPointVector();
Box2D.Collision.b2Collision.s_clipPoints2=D.MakeClipPointVector();
Box2D.Collision.b2Collision.s_edgeAO=new Vector_a2j_Number(1);

Box2D.Collision.b2Collision.s_edgeBO=new Vector_a2j_Number(1);
Box2D.Collision.b2Collision.s_localTangent=new n;
Box2D.Collision.b2Collision.s_localNormal=new n;
Box2D.Collision.b2Collision.s_planePoint=new n;
Box2D.Collision.b2Collision.s_normal=new n;
Box2D.Collision.b2Collision.s_tangent=new n;
Box2D.Collision.b2Collision.s_tangent2=new n;
Box2D.Collision.b2Collision.s_v11=new n;
Box2D.Collision.b2Collision.s_v12=new n;
Box2D.Collision.b2Collision.b2CollidePolyTempVec=new n;
Box2D.Collision.b2Collision.b2_nullFeature=
255
});
E.b2ContactID=function(){
this.features=new u
};
E.prototype.b2ContactID=function(){
this.features._m_id=this
};
E.prototype.Set=function(b){
this.key=b._key
};
E.prototype.Copy=function(){
var b=new E;
b.key=this.key;
return b
};
Object.defineProperty(E.prototype,"key",{
enumerable:!1,configurable:!0,get:function(){
return this._key
}
});
Object.defineProperty(E.prototype,"key",{
enumerable:!1,configurable:!0,set:function(b){
void 0===b&&(b=0);
this._key=b;
this.features._referenceEdge=this._key&255;
this.features._incidentEdge=
(this._key&65280)>>8&255;
this.features._incidentVertex=(this._key&16711680)>>16&255;
this.features._flip=(this._key&4278190080)>>24&255
}
});
l.b2ContactPoint=function(){
this.position=new n;
this.velocity=new n;
this.normal=new n;
this.id=new E
};
Q.b2Distance=function(){

};
Q.Distance=function(b,c,d){
++Q.b2_gjkCalls;
var m=d.proxyA,g=d.proxyB,j=d.transformA,q=d.transformB,u=Q.s_simplex;
u.ReadCache(c,m,j,g,q);
var l=u.m_vertices,B=Q.s_saveA,I=Q.s_saveB,S=0;
u.GetClosestPoint().LengthSquared();
for(var G=0,s,X=0;
20>
X;
){
S=u.m_count;
for(G=0;
G<S;
G++)B[G]=l[G].indexA,I[G]=l[G].indexB;
switch(u.m_count){
case 1:break;
case 2:u.Solve2();
break;
case 3:u.Solve3();
break;
default:e.b2Assert(!1)
}if(3==u.m_count)break;
s=u.GetClosestPoint();
s.LengthSquared();
G=u.GetSearchDirection();
if(G.LengthSquared()<Number.MIN_VALUE*Number.MIN_VALUE)break;
s=l[u.m_count];
s.indexA=m.GetSupport(f.MulTMV(j.R,G.GetNegative()));
s.wA=f.MulX(j,m.GetVertex(s.indexA));
s.indexB=g.GetSupport(f.MulTMV(q.R,G));
s.wB=f.MulX(q,g.GetVertex(s.indexB));
s.w=
f.SubtractVV(s.wB,s.wA);
++X;
++Q.b2_gjkIters;
for(var V=!1,G=0;
G<S;
G++)if(s.indexA==B[G]&&s.indexB==I[G]){
V=!0;
break
}if(V)break;
++u.m_count
}Q.b2_gjkMaxIters=f.Max(Q.b2_gjkMaxIters,X);
u.GetWitnessPoints(b.pointA,b.pointB);
b.distance=f.SubtractVV(b.pointA,b.pointB).Length();
b.iterations=X;
u.WriteCache(c);
d.useRadii&&(c=m.m_radius,g=g.m_radius,b.distance>c+g&&b.distance>Number.MIN_VALUE?(b.distance-=c+g,d=f.SubtractVV(b.pointB,b.pointA),d.Normalize(),b.pointA.x+=c*d.x,b.pointA.y+=c*d.y,b.pointB.x-=g*d.x,
b.pointB.y-=g*d.y):(s=new n,s.x=0.5*(b.pointA.x+b.pointB.x),s.y=0.5*(b.pointA.y+b.pointB.y),b.pointA.x=b.pointB.x=s.x,b.pointA.y=b.pointB.y=s.y,b.distance=0))
};
Box2D.postDefs.push(function(){
Box2D.Collision.b2Distance.s_simplex=new B;
Box2D.Collision.b2Distance.s_saveA=new Vector_a2j_Number(3);
Box2D.Collision.b2Distance.s_saveB=new Vector_a2j_Number(3)
});
F.b2DistanceInput=function(){

};
s.b2DistanceOutput=function(){
this.pointA=new n;
this.pointB=new n
};
J.b2DistanceProxy=function(){

};
J.prototype.Set=
function(m){
switch(m.GetType()){
case d.e_circleShape:m=m instanceof b?m:null;
this.m_vertices=new Vector(1,!0);
this.m_vertices[0]=m.m_p;
this.m_count=1;
this.m_radius=m.m_radius;
break;
case d.e_polygonShape:m=m instanceof c?m:null;
this.m_vertices=m.m_vertices;
this.m_count=m.m_vertexCount;
this.m_radius=m.m_radius;
break;
default:e.b2Assert(!1)
}
};
J.prototype.GetSupport=function(b){
for(var c=0,d=this.m_vertices[0].x*b.x+this.m_vertices[0].y*b.y,e=1;
e<this.m_count;
++e){
var m=this.m_vertices[e].x*b.x+this.m_vertices[e].y*
b.y;
m>d&&(c=e,d=m)
}return c
};
J.prototype.GetSupportVertex=function(b){
for(var c=0,d=this.m_vertices[0].x*b.x+this.m_vertices[0].y*b.y,e=1;
e<this.m_count;
++e){
var m=this.m_vertices[e].x*b.x+this.m_vertices[e].y*b.y;
m>d&&(c=e,d=m)
}return this.m_vertices[c]
};
J.prototype.GetVertexCount=function(){
return this.m_count
};
J.prototype.GetVertex=function(b){
void 0===b&&(b=0);
e.b2Assert(0<=b&&b<this.m_count);
return this.m_vertices[b]
};
L.b2DynamicTree=function(){

};
L.prototype.b2DynamicTree=function(){
this.m_freeList=
this.m_root=null;
this.m_insertionCount=this.m_path=0
};
L.prototype.CreateProxy=function(b,c){
var d=this.AllocateNode(),m=e.b2_aabbExtension,f=e.b2_aabbExtension;
d.aabb.lowerBound.x=b.lowerBound.x-m;
d.aabb.lowerBound.y=b.lowerBound.y-f;
d.aabb.upperBound.x=b.upperBound.x+m;
d.aabb.upperBound.y=b.upperBound.y+f;
d.userData=c;
this.InsertLeaf(d);
return d
};
L.prototype.DestroyProxy=function(b){
this.RemoveLeaf(b);
this.FreeNode(b)
};
L.prototype.MoveProxy=function(b,c,d){
e.b2Assert(b.IsLeaf());
if(b.aabb.Contains(c))return!1;

this.RemoveLeaf(b);
var m=e.b2_aabbExtension+e.b2_aabbMultiplier*(0<d.x?d.x:-d.x);
d=e.b2_aabbExtension+e.b2_aabbMultiplier*(0<d.y?d.y:-d.y);
b.aabb.lowerBound.x=c.lowerBound.x-m;
b.aabb.lowerBound.y=c.lowerBound.y-d;
b.aabb.upperBound.x=c.upperBound.x+m;
b.aabb.upperBound.y=c.upperBound.y+d;
this.InsertLeaf(b);
return!0
};
L.prototype.Rebalance=function(b){
void 0===b&&(b=0);
if(null!=this.m_root)for(var c=0;
c<b;
c++){
for(var d=this.m_root,e=0;
!1==d.IsLeaf();
)d=this.m_path>>e&1?d.child2:d.child1,e=e+1&31;
++this.m_path;

this.RemoveLeaf(d);
this.InsertLeaf(d)
}
};
L.prototype.GetFatAABB=function(b){
return b.aabb
};
L.prototype.GetUserData=function(b){
return b.userData
};
L.prototype.Query=function(b,c){
if(null!=this.m_root){
var d=new Vector,e=0;
for(d[e++]=this.m_root;
0<e;
){
var m=d[--e];
if(m.aabb.TestOverlap(c))if(m.IsLeaf()){
if(!b(m))break
}else d[e++]=m.child1,d[e++]=m.child2
}
}
};
L.prototype.RayCast=function(b,c){
if(null!=this.m_root){
var d=c.p1,e=c.p2,m=f.SubtractVV(d,e);
m.Normalize();
var m=f.CrossFV(1,m),g=f.AbsV(m),q=c.maxFraction,
u=new j,n=0,l=0,n=d.x+q*(e.x-d.x),l=d.y+q*(e.y-d.y);
u.lowerBound.x=Math.min(d.x,n);
u.lowerBound.y=Math.min(d.y,l);
u.upperBound.x=Math.max(d.x,n);
u.upperBound.y=Math.max(d.y,l);
var B=new Vector,I=0;
for(B[I++]=this.m_root;
0<I;
)if(q=B[--I],!1!=q.aabb.TestOverlap(u)&&(n=q.aabb.GetCenter(),l=q.aabb.GetExtents(),!(0<Math.abs(m.x*(d.x-n.x)+m.y*(d.y-n.y))-g.x*l.x-g.y*l.y)))if(q.IsLeaf()){
n=new O;
n.p1=c.p1;
n.p2=c.p2;
n.maxFraction=c.maxFraction;
q=b(n,q);
if(0==q)break;
0<q&&(n=d.x+q*(e.x-d.x),l=d.y+q*(e.y-d.y),
u.lowerBound.x=Math.min(d.x,n),u.lowerBound.y=Math.min(d.y,l),u.upperBound.x=Math.max(d.x,n),u.upperBound.y=Math.max(d.y,l))
}else B[I++]=q.child1,B[I++]=q.child2
}
};
L.prototype.AllocateNode=function(){
if(this.m_freeList){
var b=this.m_freeList;
this.m_freeList=b.parent;
b.parent=null;
b.child1=null;
b.child2=null;
return b
}return new T
};
L.prototype.FreeNode=function(b){
b.parent=this.m_freeList;
this.m_freeList=b
};
L.prototype.InsertLeaf=function(b){
++this.m_insertionCount;
if(null==this.m_root)this.m_root=
b,this.m_root.parent=null;
else{
var c=b.aabb.GetCenter(),d=this.m_root;
if(!1==d.IsLeaf()){
do var e=d.child1,d=d.child2,d=Math.abs((e.aabb.lowerBound.x+e.aabb.upperBound.x)/2-c.x)+Math.abs((e.aabb.lowerBound.y+e.aabb.upperBound.y)/2-c.y)<Math.abs((d.aabb.lowerBound.x+d.aabb.upperBound.x)/2-c.x)+Math.abs((d.aabb.lowerBound.y+d.aabb.upperBound.y)/2-c.y)?e:d;
while(!1==d.IsLeaf())
}c=d.parent;
e=this.AllocateNode();
e.parent=c;
e.userData=null;
e.aabb.Combine(b.aabb,d.aabb);
if(c){
d.parent.child1==d?c.child1=
e:c.child2=e;
e.child1=d;
e.child2=b;
d.parent=e;
b.parent=e;
do{
if(c.aabb.Contains(e.aabb))break;
c.aabb.Combine(c.child1.aabb,c.child2.aabb);
e=c;
c=c.parent
}while(c)
}else e.child1=d,e.child2=b,d.parent=e,this.m_root=b.parent=e
}
};
L.prototype.RemoveLeaf=function(b){
if(b==this.m_root)this.m_root=null;
else{
var c=b.parent,d=c.parent;
b=c.child1==b?c.child2:c.child1;
if(d){
d.child1==c?d.child1=b:d.child2=b;
b.parent=d;
for(this.FreeNode(c);
d;
){
c=d.aabb;
d.aabb=j.Combine(d.child1.aabb,d.child2.aabb);
if(c.Contains(d.aabb))break;

d=d.parent
}
}else this.m_root=b,b.parent=null,this.FreeNode(c)
}
};
R.b2DynamicTreeBroadPhase=function(){
this.m_tree=new L;
this.m_moveBuffer=new Vector;
this.m_pairBuffer=new Vector;
this.m_pairCount=0
};
R.prototype.CreateProxy=function(b,c){
var d=this.m_tree.CreateProxy(b,c);
++this.m_proxyCount;
this.BufferMove(d);
return d
};
R.prototype.DestroyProxy=function(b){
this.UnBufferMove(b);
--this.m_proxyCount;
this.m_tree.DestroyProxy(b)
};
R.prototype.MoveProxy=function(b,c,d){
this.m_tree.MoveProxy(b,c,d)&&this.BufferMove(b)
};

R.prototype.TestOverlap=function(b,c){
var d=this.m_tree.GetFatAABB(b),e=this.m_tree.GetFatAABB(c);
return d.TestOverlap(e)
};
R.prototype.GetUserData=function(b){
return this.m_tree.GetUserData(b)
};
R.prototype.GetFatAABB=function(b){
return this.m_tree.GetFatAABB(b)
};
R.prototype.GetProxyCount=function(){
return this.m_proxyCount
};
R.prototype.UpdatePairs=function(b){
for(var c=this,d=c.m_pairCount=0,e,d=0;
d<c.m_moveBuffer.length;
++d){
e=c.m_moveBuffer[d];
var m=c.m_tree.GetFatAABB(e);
c.m_tree.Query(function(b){
if(b==
e)return!0;
c.m_pairCount==c.m_pairBuffer.length&&(c.m_pairBuffer[c.m_pairCount]=new Y);
var d=c.m_pairBuffer[c.m_pairCount];
d.proxyA=b<e?b:e;
d.proxyB=b>=e?b:e;
++c.m_pairCount;
return!0
},m)
}for(d=c.m_moveBuffer.length=0;
d<c.m_pairCount;
){
var m=c.m_pairBuffer[d],f=c.m_tree.GetUserData(m.proxyA),g=c.m_tree.GetUserData(m.proxyB);
b(f,g);
for(++d;
d<c.m_pairCount;
){
f=c.m_pairBuffer[d];
if(f.proxyA!=m.proxyA||f.proxyB!=m.proxyB)break;
++d
}
}
};
R.prototype.Query=function(b,c){
this.m_tree.Query(b,c)
};
R.prototype.RayCast=
function(b,c){
this.m_tree.RayCast(b,c)
};
R.prototype.Validate=function(){

};
R.prototype.Rebalance=function(b){
void 0===b&&(b=0);
this.m_tree.Rebalance(b)
};
R.prototype.BufferMove=function(b){
this.m_moveBuffer[this.m_moveBuffer.length]=b
};
R.prototype.UnBufferMove=function(b){
this.m_moveBuffer.splice(parseInt(this.m_moveBuffer.indexOf(b)),1)
};
R.prototype.ComparePairs=function(){
return 0
};
R.__implements={

};
R.__implements[S]=!0;
T.b2DynamicTreeNode=function(){
this.aabb=new j
};
T.prototype.IsLeaf=function(){
return null==
this.child1
};
Y.b2DynamicTreePair=function(){

};
N.b2Manifold=function(){
this.m_pointCount=0
};
N.prototype.b2Manifold=function(){
this.m_points=new Vector(e.b2_maxManifoldPoints);
for(var b=0;
b<e.b2_maxManifoldPoints;
b++)this.m_points[b]=new ba;
this.m_localPlaneNormal=new n;
this.m_localPoint=new n
};
N.prototype.Reset=function(){
for(var b=0;
b<e.b2_maxManifoldPoints;
b++)(this.m_points[b]instanceof ba?this.m_points[b]:null).Reset();
this.m_localPlaneNormal.SetZero();
this.m_localPoint.SetZero();
this.m_pointCount=
this.m_type=0
};
N.prototype.Set=function(b){
this.m_pointCount=b.m_pointCount;
for(var c=0;
c<e.b2_maxManifoldPoints;
c++)(this.m_points[c]instanceof ba?this.m_points[c]:null).Set(b.m_points[c]);
this.m_localPlaneNormal.SetV(b.m_localPlaneNormal);
this.m_localPoint.SetV(b.m_localPoint);
this.m_type=b.m_type
};
N.prototype.Copy=function(){
var b=new N;
b.Set(this);
return b
};
Box2D.postDefs.push(function(){
Box2D.Collision.b2Manifold.e_circles=1;
Box2D.Collision.b2Manifold.e_faceA=2;
Box2D.Collision.b2Manifold.e_faceB=
4
});
ba.b2ManifoldPoint=function(){
this.m_localPoint=new n;
this.m_id=new E
};
ba.prototype.b2ManifoldPoint=function(){
this.Reset()
};
ba.prototype.Reset=function(){
this.m_localPoint.SetZero();
this.m_tangentImpulse=this.m_normalImpulse=0;
this.m_id.key=0
};
ba.prototype.Set=function(b){
this.m_localPoint.SetV(b.m_localPoint);
this.m_normalImpulse=b.m_normalImpulse;
this.m_tangentImpulse=b.m_tangentImpulse;
this.m_id.Set(b.m_id)
};
P.b2Point=function(){
this.p=new n
};
P.prototype.Support=function(){
return this.p
};

P.prototype.GetFirstVertex=function(){
return this.p
};
O.b2RayCastInput=function(){
this.p1=new n;
this.p2=new n
};
O.prototype.b2RayCastInput=function(b,c,d){
void 0===b&&(b=null);
void 0===c&&(c=null);
void 0===d&&(d=1);
b&&this.p1.SetV(b);
c&&this.p2.SetV(c);
this.maxFraction=d
};
fa.b2RayCastOutput=function(){
this.normal=new n
};
Z.b2Segment=function(){
this.p1=new n;
this.p2=new n
};
Z.prototype.TestSegment=function(b,c,d,e){
void 0===e&&(e=0);
var m=d.p1,f=d.p2.x-m.x,g=d.p2.y-m.y;
d=this.p2.y-this.p1.y;
var j=-(this.p2.x-
this.p1.x),q=100*Number.MIN_VALUE,u=-(f*d+g*j);
if(u>q){
var n=m.x-this.p1.x,l=m.y-this.p1.y,m=n*d+l*j;
if(0<=m&&m<=e*u&&(e=-f*l+g*n,-q*u<=e&&e<=u*(1+q)))return m/=u,e=Math.sqrt(d*d+j*j),b[0]=m,c.Set(d/e,j/e),!0
}return!1
};
Z.prototype.Extend=function(b){
this.ExtendForward(b);
this.ExtendBackward(b)
};
Z.prototype.ExtendForward=function(b){
var c=this.p2.x-this.p1.x,d=this.p2.y-this.p1.y;
b=Math.min(0<c?(b.upperBound.x-this.p1.x)/c:0>c?(b.lowerBound.x-this.p1.x)/c:Number.POSITIVE_INFINITY,0<d?(b.upperBound.y-
this.p1.y)/d:0>d?(b.lowerBound.y-this.p1.y)/d:Number.POSITIVE_INFINITY);
this.p2.x=this.p1.x+c*b;
this.p2.y=this.p1.y+d*b
};
Z.prototype.ExtendBackward=function(b){
var c=-this.p2.x+this.p1.x,d=-this.p2.y+this.p1.y;
b=Math.min(0<c?(b.upperBound.x-this.p2.x)/c:0>c?(b.lowerBound.x-this.p2.x)/c:Number.POSITIVE_INFINITY,0<d?(b.upperBound.y-this.p2.y)/d:0>d?(b.lowerBound.y-this.p2.y)/d:Number.POSITIVE_INFINITY);
this.p1.x=this.p2.x+c*b;
this.p1.y=this.p2.y+d*b
};
q.b2SeparationFunction=function(){
this.m_localPoint=
new n;
this.m_axis=new n
};
q.prototype.Initialize=function(b,c,d,m,g){
this.m_proxyA=c;
this.m_proxyB=m;
var j=parseInt(b.count);
e.b2Assert(0<j&&3>j);
var u,l,B,I,S=0,s=0;
1==j?(this.m_type=q.e_points,u=this.m_proxyA.GetVertex(b.indexA[0]),l=this.m_proxyB.GetVertex(b.indexB[0]),j=u,b=d.R,c=d.position.x+(b.col1.x*j.x+b.col2.x*j.y),m=d.position.y+(b.col1.y*j.x+b.col2.y*j.y),j=l,b=g.R,B=g.position.x+(b.col1.x*j.x+b.col2.x*j.y),I=g.position.y+(b.col1.y*j.x+b.col2.y*j.y),this.m_axis.x=B-c,this.m_axis.y=I-m,this.m_axis.Normalize()):
(b.indexB[0]==b.indexB[1]?(this.m_type=q.e_faceA,c=this.m_proxyA.GetVertex(b.indexA[0]),m=this.m_proxyA.GetVertex(b.indexA[1]),l=this.m_proxyB.GetVertex(b.indexB[0]),this.m_localPoint.x=0.5*(c.x+m.x),this.m_localPoint.y=0.5*(c.y+m.y),this.m_axis=f.CrossVF(f.SubtractVV(m,c),1),this.m_axis.Normalize(),j=this.m_axis,b=d.R,S=b.col1.x*j.x+b.col2.x*j.y,s=b.col1.y*j.x+b.col2.y*j.y,j=this.m_localPoint,b=d.R,c=d.position.x+(b.col1.x*j.x+b.col2.x*j.y),m=d.position.y+(b.col1.y*j.x+b.col2.y*j.y),j=l,b=g.R,B=
g.position.x+(b.col1.x*j.x+b.col2.x*j.y),I=g.position.y+(b.col1.y*j.x+b.col2.y*j.y),S=(B-c)*S+(I-m)*s):b.indexA[0]==b.indexA[0]?(this.m_type=q.e_faceB,B=this.m_proxyB.GetVertex(b.indexB[0]),I=this.m_proxyB.GetVertex(b.indexB[1]),u=this.m_proxyA.GetVertex(b.indexA[0]),this.m_localPoint.x=0.5*(B.x+I.x),this.m_localPoint.y=0.5*(B.y+I.y),this.m_axis=f.CrossVF(f.SubtractVV(I,B),1),this.m_axis.Normalize(),j=this.m_axis,b=g.R,S=b.col1.x*j.x+b.col2.x*j.y,s=b.col1.y*j.x+b.col2.y*j.y,j=this.m_localPoint,b=
g.R,B=g.position.x+(b.col1.x*j.x+b.col2.x*j.y),I=g.position.y+(b.col1.y*j.x+b.col2.y*j.y),j=u,b=d.R,c=d.position.x+(b.col1.x*j.x+b.col2.x*j.y),m=d.position.y+(b.col1.y*j.x+b.col2.y*j.y),S=(c-B)*S+(m-I)*s):(c=this.m_proxyA.GetVertex(b.indexA[0]),m=this.m_proxyA.GetVertex(b.indexA[1]),B=this.m_proxyB.GetVertex(b.indexB[0]),I=this.m_proxyB.GetVertex(b.indexB[1]),f.MulX(d,u),u=f.MulMV(d.R,f.SubtractVV(m,c)),f.MulX(g,l),S=f.MulMV(g.R,f.SubtractVV(I,B)),g=u.x*u.x+u.y*u.y,l=S.x*S.x+S.y*S.y,b=f.SubtractVV(S,
u),d=u.x*b.x+u.y*b.y,b=S.x*b.x+S.y*b.y,u=u.x*S.x+u.y*S.y,s=g*l-u*u,S=0,0!=s&&(S=f.Clamp((u*b-d*l)/s,0,1)),0>(u*S+b)/l&&(S=f.Clamp((u-d)/g,0,1)),u=new n,u.x=c.x+S*(m.x-c.x),u.y=c.y+S*(m.y-c.y),l=new n,l.x=B.x+S*(I.x-B.x),l.y=B.y+S*(I.y-B.y),0==S||1==S?(this.m_type=q.e_faceB,this.m_axis=f.CrossVF(f.SubtractVV(I,B),1),this.m_axis.Normalize(),this.m_localPoint=l):(this.m_type=q.e_faceA,this.m_axis=f.CrossVF(f.SubtractVV(m,c),1),this.m_localPoint=u)),0>S&&this.m_axis.NegativeSelf())
};
q.prototype.Evaluate=
function(b,c){
var d,m,g=0;
switch(this.m_type){
case q.e_points:return d=f.MulTMV(b.R,this.m_axis),m=f.MulTMV(c.R,this.m_axis.GetNegative()),d=this.m_proxyA.GetSupportVertex(d),m=this.m_proxyB.GetSupportVertex(m),d=f.MulX(b,d),m=f.MulX(c,m),(m.x-d.x)*this.m_axis.x+(m.y-d.y)*this.m_axis.y;
case q.e_faceA:return g=f.MulMV(b.R,this.m_axis),d=f.MulX(b,this.m_localPoint),m=f.MulTMV(c.R,g.GetNegative()),m=this.m_proxyB.GetSupportVertex(m),m=f.MulX(c,m),(m.x-d.x)*g.x+(m.y-d.y)*g.y;
case q.e_faceB:return g=f.MulMV(c.R,
this.m_axis),m=f.MulX(c,this.m_localPoint),d=f.MulTMV(b.R,g.GetNegative()),d=this.m_proxyA.GetSupportVertex(d),d=f.MulX(b,d),(d.x-m.x)*g.x+(d.y-m.y)*g.y;
default:return e.b2Assert(!1),0
}
};
Box2D.postDefs.push(function(){
Box2D.Collision.b2SeparationFunction.e_points=1;
Box2D.Collision.b2SeparationFunction.e_faceA=2;
Box2D.Collision.b2SeparationFunction.e_faceB=4
});
B.b2Simplex=function(){
this.m_v1=new I;
this.m_v2=new I;
this.m_v3=new I;
this.m_vertices=new Vector(3)
};
B.prototype.b2Simplex=function(){
this.m_vertices[0]=
this.m_v1;
this.m_vertices[1]=this.m_v2;
this.m_vertices[2]=this.m_v3
};
B.prototype.ReadCache=function(b,c,d,m,g){
e.b2Assert(0<=b.count&&3>=b.count);
var j,q;
this.m_count=b.count;
for(var u=this.m_vertices,n=0;
n<this.m_count;
n++){
var l=u[n];
l.indexA=b.indexA[n];
l.indexB=b.indexB[n];
j=c.GetVertex(l.indexA);
q=m.GetVertex(l.indexB);
l.wA=f.MulX(d,j);
l.wB=f.MulX(g,q);
l.w=f.SubtractVV(l.wB,l.wA);
l.a=0
}if(1<this.m_count&&(b=b.metric,j=this.GetMetric(),j<0.5*b||2*b<j||j<Number.MIN_VALUE))this.m_count=0;
0==this.m_count&&
(l=u[0],l.indexA=0,l.indexB=0,j=c.GetVertex(0),q=m.GetVertex(0),l.wA=f.MulX(d,j),l.wB=f.MulX(g,q),l.w=f.SubtractVV(l.wB,l.wA),this.m_count=1)
};
B.prototype.WriteCache=function(b){
b.metric=this.GetMetric();
b.count=Box2D.parseUInt(this.m_count);
for(var c=this.m_vertices,d=0;
d<this.m_count;
d++)b.indexA[d]=Box2D.parseUInt(c[d].indexA),b.indexB[d]=Box2D.parseUInt(c[d].indexB)
};
B.prototype.GetSearchDirection=function(){
switch(this.m_count){
case 1:return this.m_v1.w.GetNegative();
case 2:var b=f.SubtractVV(this.m_v2.w,
this.m_v1.w);
return 0<f.CrossVV(b,this.m_v1.w.GetNegative())?f.CrossFV(1,b):f.CrossVF(b,1);
default:return e.b2Assert(!1),new n
}
};
B.prototype.GetClosestPoint=function(){
switch(this.m_count){
case 0:return e.b2Assert(!1),new n;
case 1:return this.m_v1.w;
case 2:return new n(this.m_v1.a*this.m_v1.w.x+this.m_v2.a*this.m_v2.w.x,this.m_v1.a*this.m_v1.w.y+this.m_v2.a*this.m_v2.w.y);
default:return e.b2Assert(!1),new n
}
};
B.prototype.GetWitnessPoints=function(b,c){
switch(this.m_count){
case 0:e.b2Assert(!1);
break;

case 1:b.SetV(this.m_v1.wA);
c.SetV(this.m_v1.wB);
break;
case 2:b.x=this.m_v1.a*this.m_v1.wA.x+this.m_v2.a*this.m_v2.wA.x;
b.y=this.m_v1.a*this.m_v1.wA.y+this.m_v2.a*this.m_v2.wA.y;
c.x=this.m_v1.a*this.m_v1.wB.x+this.m_v2.a*this.m_v2.wB.x;
c.y=this.m_v1.a*this.m_v1.wB.y+this.m_v2.a*this.m_v2.wB.y;
break;
case 3:c.x=b.x=this.m_v1.a*this.m_v1.wA.x+this.m_v2.a*this.m_v2.wA.x+this.m_v3.a*this.m_v3.wA.x;
c.y=b.y=this.m_v1.a*this.m_v1.wA.y+this.m_v2.a*this.m_v2.wA.y+this.m_v3.a*this.m_v3.wA.y;
break;
default:e.b2Assert(!1)
}
};

B.prototype.GetMetric=function(){
switch(this.m_count){
case 0:return e.b2Assert(!1),0;
case 1:return 0;
case 2:return f.SubtractVV(this.m_v1.w,this.m_v2.w).Length();
case 3:return f.CrossVV(f.SubtractVV(this.m_v2.w,this.m_v1.w),f.SubtractVV(this.m_v3.w,this.m_v1.w));
default:return e.b2Assert(!1),0
}
};
B.prototype.Solve2=function(){
var b=this.m_v1.w,c=this.m_v2.w,d=f.SubtractVV(c,b),b=-(b.x*d.x+b.y*d.y);
0>=b?this.m_count=this.m_v1.a=1:(c=c.x*d.x+c.y*d.y,0>=c?(this.m_count=this.m_v2.a=1,this.m_v1.Set(this.m_v2)):
(d=1/(c+b),this.m_v1.a=c*d,this.m_v2.a=b*d,this.m_count=2))
};
B.prototype.Solve3=function(){
var b=this.m_v1.w,c=this.m_v2.w,d=this.m_v3.w,e=f.SubtractVV(c,b),m=f.Dot(b,e),g=f.Dot(c,e),m=-m,j=f.SubtractVV(d,b),q=f.Dot(b,j),u=f.Dot(d,j),q=-q,n=f.SubtractVV(d,c),l=f.Dot(c,n),n=f.Dot(d,n),l=-l,j=f.CrossVV(e,j),e=j*f.CrossVV(c,d),d=j*f.CrossVV(d,b),b=j*f.CrossVV(b,c);
0>=m&&0>=q?this.m_count=this.m_v1.a=1:0<g&&0<m&&0>=b?(u=1/(g+m),this.m_v1.a=g*u,this.m_v2.a=m*u,this.m_count=2):0<u&&0<q&&0>=d?(g=1/(u+q),
this.m_v1.a=u*g,this.m_v3.a=q*g,this.m_count=2,this.m_v2.Set(this.m_v3)):0>=g&&0>=l?(this.m_count=this.m_v2.a=1,this.m_v1.Set(this.m_v2)):0>=u&&0>=n?(this.m_count=this.m_v3.a=1,this.m_v1.Set(this.m_v3)):0<n&&0<l&&0>=e?(g=1/(n+l),this.m_v2.a=n*g,this.m_v3.a=l*g,this.m_count=2,this.m_v1.Set(this.m_v3)):(g=1/(e+d+b),this.m_v1.a=e*g,this.m_v2.a=d*g,this.m_v3.a=b*g,this.m_count=3)
};
G.b2SimplexCache=function(){
this.indexA=new Vector_a2j_Number(3);
this.indexB=new Vector_a2j_Number(3)
};
I.b2SimplexVertex=
function(){

};
I.prototype.Set=function(b){
this.wA.SetV(b.wA);
this.wB.SetV(b.wB);
this.w.SetV(b.w);
this.a=b.a;
this.indexA=b.indexA;
this.indexB=b.indexB
};
V.b2TimeOfImpact=function(){

};
V.TimeOfImpact=function(b){
++V.b2_toiCalls;
var c=b.proxyA,d=b.proxyB,m=b.sweepA,g=b.sweepB;
e.b2Assert(m.t0==g.t0);
e.b2Assert(1-m.t0>Number.MIN_VALUE);
var j=c.m_radius+d.m_radius;
b=b.tolerance;
var q=0,u=0,n=0;
V.s_cache.count=0;
for(V.s_distanceInput.useRadii=!1;
){
m.GetTransform(V.s_xfA,q);
g.GetTransform(V.s_xfB,q);
V.s_distanceInput.proxyA=
c;
V.s_distanceInput.proxyB=d;
V.s_distanceInput.transformA=V.s_xfA;
V.s_distanceInput.transformB=V.s_xfB;
Q.Distance(V.s_distanceOutput,V.s_cache,V.s_distanceInput);
if(0>=V.s_distanceOutput.distance){
q=1;
break
}V.s_fcn.Initialize(V.s_cache,c,V.s_xfA,d,V.s_xfB);
var l=V.s_fcn.Evaluate(V.s_xfA,V.s_xfB);
if(0>=l){
q=1;
break
}0==u&&(n=l>j?f.Max(j-b,0.75*j):f.Max(l-b,0.02*j));
if(l-n<0.5*b){
if(0==u){
q=1;
break
}break
}var B=q,I=q,S=1;
m.GetTransform(V.s_xfA,S);
g.GetTransform(V.s_xfB,S);
var s=V.s_fcn.Evaluate(V.s_xfA,
V.s_xfB);
if(s>=n){
q=1;
break
}for(var G=0;
){
var X=0,X=G&1?I+(n-l)*(S-I)/(s-l):0.5*(I+S);
m.GetTransform(V.s_xfA,X);
g.GetTransform(V.s_xfB,X);
var p=V.s_fcn.Evaluate(V.s_xfA,V.s_xfB);
if(f.Abs(p-n)<0.025*b){
B=X;
break
}p>n?(I=X,l=p):(S=X,s=p);
++G;
++V.b2_toiRootIters;
if(50==G)break
}V.b2_toiMaxRootIters=f.Max(V.b2_toiMaxRootIters,G);
if(B<(1+100*Number.MIN_VALUE)*q)break;
q=B;
u++;
++V.b2_toiIters;
if(1E3==u)break
}V.b2_toiMaxIters=f.Max(V.b2_toiMaxIters,u);
return q
};
Box2D.postDefs.push(function(){
Box2D.Collision.b2TimeOfImpact.b2_toiCalls=
0;
Box2D.Collision.b2TimeOfImpact.b2_toiIters=0;
Box2D.Collision.b2TimeOfImpact.b2_toiMaxIters=0;
Box2D.Collision.b2TimeOfImpact.b2_toiRootIters=0;
Box2D.Collision.b2TimeOfImpact.b2_toiMaxRootIters=0;
Box2D.Collision.b2TimeOfImpact.s_cache=new G;
Box2D.Collision.b2TimeOfImpact.s_distanceInput=new F;
Box2D.Collision.b2TimeOfImpact.s_xfA=new p;
Box2D.Collision.b2TimeOfImpact.s_xfB=new p;
Box2D.Collision.b2TimeOfImpact.s_fcn=new q;
Box2D.Collision.b2TimeOfImpact.s_distanceOutput=new s
});
ga.b2TOIInput=function(){
this.proxyA=
new J;
this.proxyB=new J;
this.sweepA=new g;
this.sweepB=new g
};
X.b2WorldManifold=function(){
this.m_normal=new n
};
X.prototype.b2WorldManifold=function(){
this.m_points=new Vector(e.b2_maxManifoldPoints);
for(var b=0;
b<e.b2_maxManifoldPoints;
b++)this.m_points[b]=new n
};
X.prototype.Initialize=function(b,c,d,e,m){
void 0===d&&(d=0);
void 0===m&&(m=0);
if(0!=b.m_pointCount){
var f=0,g,j,q=0,u=0,n=0,l=0,B=0;
switch(b.m_type){
case N.e_circles:j=c.R;
g=b.m_localPoint;
f=c.position.x+j.col1.x*g.x+j.col2.x*g.y;
c=c.position.y+
j.col1.y*g.x+j.col2.y*g.y;
j=e.R;
g=b.m_points[0].m_localPoint;
b=e.position.x+j.col1.x*g.x+j.col2.x*g.y;
e=e.position.y+j.col1.y*g.x+j.col2.y*g.y;
g=b-f;
j=e-c;
q=g*g+j*j;
q>Number.MIN_VALUE*Number.MIN_VALUE?(q=Math.sqrt(q),this.m_normal.x=g/q,this.m_normal.y=j/q):(this.m_normal.x=1,this.m_normal.y=0);
g=c+d*this.m_normal.y;
e-=m*this.m_normal.y;
this.m_points[0].x=0.5*(f+d*this.m_normal.x+(b-m*this.m_normal.x));
this.m_points[0].y=0.5*(g+e);
break;
case N.e_faceA:j=c.R;
g=b.m_localPlaneNormal;
q=j.col1.x*g.x+j.col2.x*
g.y;
u=j.col1.y*g.x+j.col2.y*g.y;
j=c.R;
g=b.m_localPoint;
n=c.position.x+j.col1.x*g.x+j.col2.x*g.y;
l=c.position.y+j.col1.y*g.x+j.col2.y*g.y;
this.m_normal.x=q;
this.m_normal.y=u;
for(f=0;
f<b.m_pointCount;
f++)j=e.R,g=b.m_points[f].m_localPoint,B=e.position.x+j.col1.x*g.x+j.col2.x*g.y,g=e.position.y+j.col1.y*g.x+j.col2.y*g.y,this.m_points[f].x=B+0.5*(d-(B-n)*q-(g-l)*u-m)*q,this.m_points[f].y=g+0.5*(d-(B-n)*q-(g-l)*u-m)*u;
break;
case N.e_faceB:j=e.R;
g=b.m_localPlaneNormal;
q=j.col1.x*g.x+j.col2.x*g.y;
u=j.col1.y*
g.x+j.col2.y*g.y;
j=e.R;
g=b.m_localPoint;
n=e.position.x+j.col1.x*g.x+j.col2.x*g.y;
l=e.position.y+j.col1.y*g.x+j.col2.y*g.y;
this.m_normal.x=-q;
this.m_normal.y=-u;
for(f=0;
f<b.m_pointCount;
f++)j=c.R,g=b.m_points[f].m_localPoint,B=c.position.x+j.col1.x*g.x+j.col2.x*g.y,g=c.position.y+j.col1.y*g.x+j.col2.y*g.y,this.m_points[f].x=B+0.5*(m-(B-n)*q-(g-l)*u-d)*q,this.m_points[f].y=g+0.5*(m-(B-n)*q-(g-l)*u-d)*u
}
}
};
m.ClipVertex=function(){
this.v=new n;
this.id=new E
};
m.prototype.Set=function(b){
this.v.SetV(b.v);

this.id.Set(b.id)
};
u.Features=function(){

};
Object.defineProperty(u.prototype,"referenceEdge",{
enumerable:!1,configurable:!0,get:function(){
return this._referenceEdge
}
});
Object.defineProperty(u.prototype,"referenceEdge",{
enumerable:!1,configurable:!0,set:function(b){
void 0===b&&(b=0);
this._referenceEdge=b;
this._m_id._key=this._m_id._key&4294967040|this._referenceEdge&255
}
});
Object.defineProperty(u.prototype,"incidentEdge",{
enumerable:!1,configurable:!0,get:function(){
return this._incidentEdge
}
});
Object.defineProperty(u.prototype,
"incidentEdge",{
enumerable:!1,configurable:!0,set:function(b){
void 0===b&&(b=0);
this._incidentEdge=b;
this._m_id._key=this._m_id._key&4294902015|this._incidentEdge<<8&65280
}
});
Object.defineProperty(u.prototype,"incidentVertex",{
enumerable:!1,configurable:!0,get:function(){
return this._incidentVertex
}
});
Object.defineProperty(u.prototype,"incidentVertex",{
enumerable:!1,configurable:!0,set:function(b){
void 0===b&&(b=0);
this._incidentVertex=b;
this._m_id._key=this._m_id._key&4278255615|this._incidentVertex<<
16&16711680
}
});
Object.defineProperty(u.prototype,"flip",{
enumerable:!1,configurable:!0,get:function(){
return this._flip
}
});
Object.defineProperty(u.prototype,"flip",{
enumerable:!1,configurable:!0,set:function(b){
void 0===b&&(b=0);
this._flip=b;
this._m_id._key=this._m_id._key&16777215|this._flip<<24&4278190080
}
})
})();

(function(){
var b=Box2D.Common.b2Settings,c=Box2D.Collision.Shapes.b2CircleShape,d=Box2D.Collision.Shapes.b2EdgeChainDef,e=Box2D.Collision.Shapes.b2EdgeShape,f=Box2D.Collision.Shapes.b2MassData,g=Box2D.Collision.Shapes.b2PolygonShape,p=Box2D.Collision.Shapes.b2Shape,n=Box2D.Common.Math.b2Mat22,j=Box2D.Common.Math.b2Math,z=Box2D.Common.Math.b2Transform,A=Box2D.Common.Math.b2Vec2,D=Box2D.Collision.b2Distance,E=Box2D.Collision.b2DistanceInput,l=Box2D.Collision.b2DistanceOutput,Q=Box2D.Collision.b2DistanceProxy,
F=Box2D.Collision.b2SimplexCache;
Box2D.inherit(c,Box2D.Collision.Shapes.b2Shape);
c.prototype.__super=Box2D.Collision.Shapes.b2Shape.prototype;
c.b2CircleShape=function(){
Box2D.Collision.Shapes.b2Shape.b2Shape.apply(this,arguments);
this.m_p=new A
};
c.prototype.Copy=function(){
var b=new c;
b.Set(this);
return b
};
c.prototype.Set=function(b){
this.__super.Set.call(this,b);
Box2D.is(b,c)&&this.m_p.SetV((b instanceof c?b:null).m_p)
};
c.prototype.TestPoint=function(b,c){
var d=b.R,e=b.position.x+(d.col1.x*this.m_p.x+
d.col2.x*this.m_p.y),d=b.position.y+(d.col1.y*this.m_p.x+d.col2.y*this.m_p.y),e=c.x-e,d=c.y-d;
return e*e+d*d<=this.m_radius*this.m_radius
};
c.prototype.RayCast=function(b,c,d){
var e=d.R,f=c.p1.x-(d.position.x+(e.col1.x*this.m_p.x+e.col2.x*this.m_p.y));
d=c.p1.y-(d.position.y+(e.col1.y*this.m_p.x+e.col2.y*this.m_p.y));
var e=c.p2.x-c.p1.x,g=c.p2.y-c.p1.y,j=f*e+d*g,n=e*e+g*g,l=j*j-n*(f*f+d*d-this.m_radius*this.m_radius);
if(0>l||n<Number.MIN_VALUE)return!1;
j=-(j+Math.sqrt(l));
return 0<=j&&j<=c.maxFraction*
n?(j/=n,b.fraction=j,b.normal.x=f+j*e,b.normal.y=d+j*g,b.normal.Normalize(),!0):!1
};
c.prototype.ComputeAABB=function(b,c){
var d=c.R,e=c.position.x+(d.col1.x*this.m_p.x+d.col2.x*this.m_p.y),d=c.position.y+(d.col1.y*this.m_p.x+d.col2.y*this.m_p.y);
b.lowerBound.Set(e-this.m_radius,d-this.m_radius);
b.upperBound.Set(e+this.m_radius,d+this.m_radius)
};
c.prototype.ComputeMass=function(c,d){
void 0===d&&(d=0);
c.mass=d*b.b2_pi*this.m_radius*this.m_radius;
c.center.SetV(this.m_p);
c.I=c.mass*(0.5*this.m_radius*
this.m_radius+(this.m_p.x*this.m_p.x+this.m_p.y*this.m_p.y))
};
c.prototype.ComputeSubmergedArea=function(b,c,d,e){
void 0===c&&(c=0);
d=j.MulX(d,this.m_p);
var f=-(j.Dot(b,d)-c);
if(f<-this.m_radius+Number.MIN_VALUE)return 0;
if(f>this.m_radius)return e.SetV(d),Math.PI*this.m_radius*this.m_radius;
c=this.m_radius*this.m_radius;
var g=f*f,f=c*(Math.asin(f/this.m_radius)+Math.PI/2)+f*Math.sqrt(c-g);
c=-2/3*Math.pow(c-g,1.5)/f;
e.x=d.x+b.x*c;
e.y=d.y+b.y*c;
return f
};
c.prototype.GetLocalPosition=function(){
return this.m_p
};

c.prototype.SetLocalPosition=function(b){
this.m_p.SetV(b)
};
c.prototype.GetRadius=function(){
return this.m_radius
};
c.prototype.SetRadius=function(b){
void 0===b&&(b=0);
this.m_radius=b
};
c.prototype.b2CircleShape=function(b){
void 0===b&&(b=0);
this.__super.b2Shape.call(this);
this.m_type=p.e_circleShape;
this.m_radius=b
};
d.b2EdgeChainDef=function(){

};
d.prototype.b2EdgeChainDef=function(){
this.vertexCount=0;
this.isALoop=!0;
this.vertices=[]
};
Box2D.inherit(e,Box2D.Collision.Shapes.b2Shape);
e.prototype.__super=
Box2D.Collision.Shapes.b2Shape.prototype;
e.b2EdgeShape=function(){
Box2D.Collision.Shapes.b2Shape.b2Shape.apply(this,arguments);
this.s_supportVec=new A;
this.m_v1=new A;
this.m_v2=new A;
this.m_coreV1=new A;
this.m_coreV2=new A;
this.m_normal=new A;
this.m_direction=new A;
this.m_cornerDir1=new A;
this.m_cornerDir2=new A
};
e.prototype.TestPoint=function(){
return!1
};
e.prototype.RayCast=function(b,c,d){
var e,f=c.p2.x-c.p1.x,g=c.p2.y-c.p1.y;
e=d.R;
var j=d.position.x+(e.col1.x*this.m_v1.x+e.col2.x*this.m_v1.y),
n=d.position.y+(e.col1.y*this.m_v1.x+e.col2.y*this.m_v1.y),l=d.position.y+(e.col1.y*this.m_v2.x+e.col2.y*this.m_v2.y)-n;
d=-(d.position.x+(e.col1.x*this.m_v2.x+e.col2.x*this.m_v2.y)-j);
e=100*Number.MIN_VALUE;
var p=-(f*l+g*d);
if(p>e){
var j=c.p1.x-j,z=c.p1.y-n,n=j*l+z*d;
if(0<=n&&n<=c.maxFraction*p&&(c=-f*z+g*j,-e*p<=c&&c<=p*(1+e)))return b.fraction=n/p,c=Math.sqrt(l*l+d*d),b.normal.x=l/c,b.normal.y=d/c,!0
}return!1
};
e.prototype.ComputeAABB=function(b,c){
var d=c.R,e=c.position.x+(d.col1.x*this.m_v1.x+
d.col2.x*this.m_v1.y),f=c.position.y+(d.col1.y*this.m_v1.x+d.col2.y*this.m_v1.y),g=c.position.x+(d.col1.x*this.m_v2.x+d.col2.x*this.m_v2.y),d=c.position.y+(d.col1.y*this.m_v2.x+d.col2.y*this.m_v2.y);
e<g?(b.lowerBound.x=e,b.upperBound.x=g):(b.lowerBound.x=g,b.upperBound.x=e);
f<d?(b.lowerBound.y=f,b.upperBound.y=d):(b.lowerBound.y=d,b.upperBound.y=f)
};
e.prototype.ComputeMass=function(b){
b.mass=0;
b.center.SetV(this.m_v1);
b.I=0
};
e.prototype.ComputeSubmergedArea=function(b,c,d,e){
void 0===c&&(c=0);
var f=
new A(b.x*c,b.y*c),g=j.MulX(d,this.m_v1);
d=j.MulX(d,this.m_v2);
var n=j.Dot(b,g)-c;
b=j.Dot(b,d)-c;
if(0<n){
if(0<b)return 0;
g.x=-b/(n-b)*g.x+n/(n-b)*d.x;
g.y=-b/(n-b)*g.y+n/(n-b)*d.y
}else 0<b&&(d.x=-b/(n-b)*g.x+n/(n-b)*d.x,d.y=-b/(n-b)*g.y+n/(n-b)*d.y);
e.x=(f.x+g.x+d.x)/3;
e.y=(f.y+g.y+d.y)/3;
return 0.5*((g.x-f.x)*(d.y-f.y)-(g.y-f.y)*(d.x-f.x))
};
e.prototype.GetLength=function(){
return this.m_length
};
e.prototype.GetVertex1=function(){
return this.m_v1
};
e.prototype.GetVertex2=function(){
return this.m_v2
};

e.prototype.GetCoreVertex1=function(){
return this.m_coreV1
};
e.prototype.GetCoreVertex2=function(){
return this.m_coreV2
};
e.prototype.GetNormalVector=function(){
return this.m_normal
};
e.prototype.GetDirectionVector=function(){
return this.m_direction
};
e.prototype.GetCorner1Vector=function(){
return this.m_cornerDir1
};
e.prototype.GetCorner2Vector=function(){
return this.m_cornerDir2
};
e.prototype.Corner1IsConvex=function(){
return this.m_cornerConvex1
};
e.prototype.Corner2IsConvex=function(){
return this.m_cornerConvex2
};

e.prototype.GetFirstVertex=function(b){
var c=b.R;
return new A(b.position.x+(c.col1.x*this.m_coreV1.x+c.col2.x*this.m_coreV1.y),b.position.y+(c.col1.y*this.m_coreV1.x+c.col2.y*this.m_coreV1.y))
};
e.prototype.GetNextEdge=function(){
return this.m_nextEdge
};
e.prototype.GetPrevEdge=function(){
return this.m_prevEdge
};
e.prototype.Support=function(b,c,d){
void 0===c&&(c=0);
void 0===d&&(d=0);
var e=b.R,f=b.position.x+(e.col1.x*this.m_coreV1.x+e.col2.x*this.m_coreV1.y),g=b.position.y+(e.col1.y*this.m_coreV1.x+
e.col2.y*this.m_coreV1.y),j=b.position.x+(e.col1.x*this.m_coreV2.x+e.col2.x*this.m_coreV2.y);
b=b.position.y+(e.col1.y*this.m_coreV2.x+e.col2.y*this.m_coreV2.y);
f*c+g*d>j*c+b*d?(this.s_supportVec.x=f,this.s_supportVec.y=g):(this.s_supportVec.x=j,this.s_supportVec.y=b);
return this.s_supportVec
};
e.prototype.b2EdgeShape=function(c,d){
this.__super.b2Shape.call(this);
this.m_type=p.e_edgeShape;
this.m_nextEdge=this.m_prevEdge=null;
this.m_v1=c;
this.m_v2=d;
this.m_direction.Set(this.m_v2.x-this.m_v1.x,this.m_v2.y-
this.m_v1.y);
this.m_length=this.m_direction.Normalize();
this.m_normal.Set(this.m_direction.y,-this.m_direction.x);
this.m_coreV1.Set(-b.b2_toiSlop*(this.m_normal.x-this.m_direction.x)+this.m_v1.x,-b.b2_toiSlop*(this.m_normal.y-this.m_direction.y)+this.m_v1.y);
this.m_coreV2.Set(-b.b2_toiSlop*(this.m_normal.x+this.m_direction.x)+this.m_v2.x,-b.b2_toiSlop*(this.m_normal.y+this.m_direction.y)+this.m_v2.y);
this.m_cornerDir1=this.m_normal;
this.m_cornerDir2.Set(-this.m_normal.x,-this.m_normal.y)
};
e.prototype.SetPrevEdge=
function(b,c,d,e){
this.m_prevEdge=b;
this.m_coreV1=c;
this.m_cornerDir1=d;
this.m_cornerConvex1=e
};
e.prototype.SetNextEdge=function(b,c,d,e){
this.m_nextEdge=b;
this.m_coreV2=c;
this.m_cornerDir2=d;
this.m_cornerConvex2=e
};
f.b2MassData=function(){
this.mass=0;
this.center=new A(0,0);
this.I=0
};
Box2D.inherit(g,Box2D.Collision.Shapes.b2Shape);
g.prototype.__super=Box2D.Collision.Shapes.b2Shape.prototype;
g.b2PolygonShape=function(){
Box2D.Collision.Shapes.b2Shape.b2Shape.apply(this,arguments)
};
g.prototype.Copy=
function(){
var b=new g;
b.Set(this);
return b
};
g.prototype.Set=function(b){
this.__super.Set.call(this,b);
if(Box2D.is(b,g)){
b=b instanceof g?b:null;
this.m_centroid.SetV(b.m_centroid);
this.m_vertexCount=b.m_vertexCount;
this.Reserve(this.m_vertexCount);
for(var c=0;
c<this.m_vertexCount;
c++)this.m_vertices[c].SetV(b.m_vertices[c]),this.m_normals[c].SetV(b.m_normals[c])
}
};
g.prototype.SetAsArray=function(b,c){
void 0===c&&(c=0);
for(var d=new Vector,e=0,f,e=0;
e<b.length;
++e)f=b[e],d.push(f);
this.SetAsVector(d,
c)
};
g.AsArray=function(b,c){
void 0===c&&(c=0);
var d=new g;
d.SetAsArray(b,c);
return d
};
g.prototype.SetAsVector=function(c,d){
void 0===d&&(d=0);
0==d&&(d=c.length);
b.b2Assert(2<=d);
this.m_vertexCount=d;
this.Reserve(d);
for(var e=0,e=0;
e<this.m_vertexCount;
e++)this.m_vertices[e].SetV(c[e]);
for(e=0;
e<this.m_vertexCount;
++e){
var f=parseInt(e),n=parseInt(e+1<this.m_vertexCount?e+1:0),f=j.SubtractVV(this.m_vertices[n],this.m_vertices[f]);
b.b2Assert(f.LengthSquared()>Number.MIN_VALUE);
this.m_normals[e].SetV(j.CrossVF(f,
1));
this.m_normals[e].Normalize()
}this.m_centroid=g.ComputeCentroid(this.m_vertices,this.m_vertexCount)
};
g.AsVector=function(b,c){
void 0===c&&(c=0);
var d=new g;
d.SetAsVector(b,c);
return d
};
g.prototype.SetAsBox=function(b,c){
void 0===b&&(b=0);
void 0===c&&(c=0);
this.m_vertexCount=4;
this.Reserve(4);
this.m_vertices[0].Set(-b,-c);
this.m_vertices[1].Set(b,-c);
this.m_vertices[2].Set(b,c);
this.m_vertices[3].Set(-b,c);
this.m_normals[0].Set(0,-1);
this.m_normals[1].Set(1,0);
this.m_normals[2].Set(0,1);
this.m_normals[3].Set(-1,
0);
this.m_centroid.SetZero()
};
g.AsBox=function(b,c){
void 0===b&&(b=0);
void 0===c&&(c=0);
var d=new g;
d.SetAsBox(b,c);
return d
};
g.prototype.SetAsOrientedBox=function(b,c,d,e){
void 0===b&&(b=0);
void 0===c&&(c=0);
void 0===d&&(d=null);
void 0===e&&(e=0);
this.m_vertexCount=4;
this.Reserve(4);
this.m_vertices[0].Set(-b,-c);
this.m_vertices[1].Set(b,-c);
this.m_vertices[2].Set(b,c);
this.m_vertices[3].Set(-b,c);
this.m_normals[0].Set(0,-1);
this.m_normals[1].Set(1,0);
this.m_normals[2].Set(0,1);
this.m_normals[3].Set(-1,
0);
this.m_centroid=d;
b=new z;
b.position=d;
b.R.Set(e);
for(d=0;
d<this.m_vertexCount;
++d)this.m_vertices[d]=j.MulX(b,this.m_vertices[d]),this.m_normals[d]=j.MulMV(b.R,this.m_normals[d])
};
g.AsOrientedBox=function(b,c,d,e){
void 0===b&&(b=0);
void 0===c&&(c=0);
void 0===d&&(d=null);
void 0===e&&(e=0);
var f=new g;
f.SetAsOrientedBox(b,c,d,e);
return f
};
g.prototype.SetAsEdge=function(b,c){
this.m_vertexCount=2;
this.Reserve(2);
this.m_vertices[0].SetV(b);
this.m_vertices[1].SetV(c);
this.m_centroid.x=0.5*(b.x+c.x);

this.m_centroid.y=0.5*(b.y+c.y);
this.m_normals[0]=j.CrossVF(j.SubtractVV(c,b),1);
this.m_normals[0].Normalize();
this.m_normals[1].x=-this.m_normals[0].x;
this.m_normals[1].y=-this.m_normals[0].y
};
g.AsEdge=function(b,c){
var d=new g;
d.SetAsEdge(b,c);
return d
};
g.prototype.TestPoint=function(b,c){
var d;
d=b.R;
for(var e=c.x-b.position.x,f=c.y-b.position.y,g=e*d.col1.x+f*d.col1.y,j=e*d.col2.x+f*d.col2.y,n=0;
n<this.m_vertexCount;
++n)if(d=this.m_vertices[n],e=g-d.x,f=j-d.y,d=this.m_normals[n],0<d.x*e+d.y*f)return!1;

return!0
};
g.prototype.RayCast=function(b,c,d){
var e=0,f=c.maxFraction,g=0,j=0,n,l,g=c.p1.x-d.position.x,j=c.p1.y-d.position.y;
n=d.R;
var p=g*n.col1.x+j*n.col1.y,z=g*n.col2.x+j*n.col2.y,g=c.p2.x-d.position.x,j=c.p2.y-d.position.y;
n=d.R;
c=g*n.col1.x+j*n.col1.y-p;
n=g*n.col2.x+j*n.col2.y-z;
for(var A=-1,q=0;
q<this.m_vertexCount;
++q){
l=this.m_vertices[q];
g=l.x-p;
j=l.y-z;
l=this.m_normals[q];
g=l.x*g+l.y*j;
j=l.x*c+l.y*n;
if(0==j){
if(0>g)return!1
}else 0>j&&g<e*j?(e=g/j,A=q):0<j&&g<f*j&&(f=g/j);
if(f<e-Number.MIN_VALUE)return!1
}return 0<=
A?(b.fraction=e,n=d.R,l=this.m_normals[A],b.normal.x=n.col1.x*l.x+n.col2.x*l.y,b.normal.y=n.col1.y*l.x+n.col2.y*l.y,!0):!1
};
g.prototype.ComputeAABB=function(b,c){
for(var d=c.R,e=this.m_vertices[0],f=c.position.x+(d.col1.x*e.x+d.col2.x*e.y),g=c.position.y+(d.col1.y*e.x+d.col2.y*e.y),j=f,n=g,l=1;
l<this.m_vertexCount;
++l)var e=this.m_vertices[l],p=c.position.x+(d.col1.x*e.x+d.col2.x*e.y),e=c.position.y+(d.col1.y*e.x+d.col2.y*e.y),f=f<p?f:p,g=g<e?g:e,j=j>p?j:p,n=n>e?n:e;
b.lowerBound.x=f-this.m_radius;

b.lowerBound.y=g-this.m_radius;
b.upperBound.x=j+this.m_radius;
b.upperBound.y=n+this.m_radius
};
g.prototype.ComputeMass=function(b,c){
void 0===c&&(c=0);
if(2==this.m_vertexCount)b.center.x=0.5*(this.m_vertices[0].x+this.m_vertices[1].x),b.center.y=0.5*(this.m_vertices[0].y+this.m_vertices[1].y),b.mass=0,b.I=0;
else{
for(var d=0,e=0,f=0,g=0,j=1/3,n=0;
n<this.m_vertexCount;
++n)var l=this.m_vertices[n],p=n+1<this.m_vertexCount?this.m_vertices[parseInt(n+1)]:this.m_vertices[0],z=l.x-0,A=l.y-0,q=p.x-0,B=p.y-
0,G=z*B-A*q,I=0.5*G,f=f+I,d=d+I*j*(0+l.x+p.x),e=e+I*j*(0+l.y+p.y),l=z,g=g+G*(j*(0.25*(l*l+q*l+q*q)+(0*l+0*q))+0+(j*(0.25*(A*A+B*A+B*B)+(0*A+0*B))+0));
b.mass=c*f;
b.center.Set(d*(1/f),e*(1/f));
b.I=c*g
}
};
g.prototype.ComputeSubmergedArea=function(b,c,d,e){
void 0===c&&(c=0);
var g=j.MulTMV(d.R,b),n=c-j.Dot(b,d.position),l=new Vector_a2j_Number,p=0,z=-1;
c=-1;
var E=!1;
for(b=b=0;
b<this.m_vertexCount;
++b){
l[b]=j.Dot(g,this.m_vertices[b])-n;
var D=l[b]<-Number.MIN_VALUE;
0<b&&(D?E||(z=b-1,p++):E&&(c=b-1,p++));

E=D
}switch(p){
case 0:return E?(b=new f,this.ComputeMass(b,1),e.SetV(j.MulX(d,b.center)),b.mass):0;
case 1:-1==z?z=this.m_vertexCount-1:c=this.m_vertexCount-1
}b=parseInt((z+1)%this.m_vertexCount);
g=parseInt((c+1)%this.m_vertexCount);
n=(0-l[z])/(l[b]-l[z]);
l=(0-l[c])/(l[g]-l[c]);
z=new A(this.m_vertices[z].x*(1-n)+this.m_vertices[b].x*n,this.m_vertices[z].y*(1-n)+this.m_vertices[b].y*n);
c=new A(this.m_vertices[c].x*(1-l)+this.m_vertices[g].x*l,this.m_vertices[c].y*(1-l)+this.m_vertices[g].y*l);
l=0;
n=
new A;
for(p=this.m_vertices[b];
b!=g;
)b=(b+1)%this.m_vertexCount,E=b==g?c:this.m_vertices[b],D=0.5*((p.x-z.x)*(E.y-z.y)-(p.y-z.y)*(E.x-z.x)),l+=D,n.x+=D*(z.x+p.x+E.x)/3,n.y+=D*(z.y+p.y+E.y)/3,p=E;
n.Multiply(1/l);
e.SetV(j.MulX(d,n));
return l
};
g.prototype.GetVertexCount=function(){
return this.m_vertexCount
};
g.prototype.GetVertices=function(){
return this.m_vertices
};
g.prototype.GetNormals=function(){
return this.m_normals
};
g.prototype.GetSupport=function(b){
for(var c=0,d=this.m_vertices[0].x*b.x+this.m_vertices[0].y*
b.y,e=1;
e<this.m_vertexCount;
++e){
var f=this.m_vertices[e].x*b.x+this.m_vertices[e].y*b.y;
f>d&&(c=e,d=f)
}return c
};
g.prototype.GetSupportVertex=function(b){
for(var c=0,d=this.m_vertices[0].x*b.x+this.m_vertices[0].y*b.y,e=1;
e<this.m_vertexCount;
++e){
var f=this.m_vertices[e].x*b.x+this.m_vertices[e].y*b.y;
f>d&&(c=e,d=f)
}return this.m_vertices[c]
};
g.prototype.Validate=function(){
return!1
};
g.prototype.b2PolygonShape=function(){
this.__super.b2Shape.call(this);
this.m_type=p.e_polygonShape;
this.m_centroid=
new A;
this.m_vertices=new Vector;
this.m_normals=new Vector
};
g.prototype.Reserve=function(b){
void 0===b&&(b=0);
for(var c=parseInt(this.m_vertices.length);
c<b;
c++)this.m_vertices[c]=new A,this.m_normals[c]=new A
};
g.ComputeCentroid=function(b,c){
void 0===c&&(c=0);
for(var d=new A,e=0,f=1/3,g=0;
g<c;
++g){
var j=b[g],n=g+1<c?b[parseInt(g+1)]:b[0],l=0.5*((j.x-0)*(n.y-0)-(j.y-0)*(n.x-0)),e=e+l;
d.x+=l*f*(0+j.x+n.x);
d.y+=l*f*(0+j.y+n.y)
}d.x*=1/e;
d.y*=1/e;
return d
};
g.ComputeOBB=function(b,c,d){
void 0===d&&(d=
0);
for(var e=0,f=new Vector(d+1),e=0;
e<d;
++e)f[e]=c[e];
f[d]=f[0];
c=Number.MAX_VALUE;
for(e=1;
e<=d;
++e){
for(var g=f[parseInt(e-1)],j=f[e].x-g.x,n=f[e].y-g.y,l=Math.sqrt(j*j+n*n),j=j/l,n=n/l,p=-n,z=j,A=l=Number.MAX_VALUE,q=-Number.MAX_VALUE,B=-Number.MAX_VALUE,G=0;
G<d;
++G){
var I=f[G].x-g.x,V=f[G].y-g.y,ga=j*I+n*V,I=p*I+z*V;
ga<l&&(l=ga);
I<A&&(A=I);
ga>q&&(q=ga);
I>B&&(B=I)
}G=(q-l)*(B-A);
G<0.95*c&&(c=G,b.R.col1.x=j,b.R.col1.y=n,b.R.col2.x=p,b.R.col2.y=z,j=0.5*(l+q),n=0.5*(A+B),p=b.R,b.center.x=g.x+(p.col1.x*
j+p.col2.x*n),b.center.y=g.y+(p.col1.y*j+p.col2.y*n),b.extents.x=0.5*(q-l),b.extents.y=0.5*(B-A))
}
};
Box2D.postDefs.push(function(){
Box2D.Collision.Shapes.b2PolygonShape.s_mat=new n
});
p.b2Shape=function(){

};
p.prototype.Copy=function(){
return null
};
p.prototype.Set=function(b){
this.m_radius=b.m_radius
};
p.prototype.GetType=function(){
return this.m_type
};
p.prototype.TestPoint=function(){
return!1
};
p.prototype.RayCast=function(){
return!1
};
p.prototype.ComputeAABB=function(){

};
p.prototype.ComputeMass=function(){

};

p.prototype.ComputeSubmergedArea=function(){
return 0
};
p.TestOverlap=function(b,c,d,e){
var f=new E;
f.proxyA=new Q;
f.proxyA.Set(b);
f.proxyB=new Q;
f.proxyB.Set(d);
f.transformA=c;
f.transformB=e;
f.useRadii=!0;
b=new F;
b.count=0;
c=new l;
D.Distance(c,b,f);
return c.distance<10*Number.MIN_VALUE
};
p.prototype.b2Shape=function(){
this.m_type=p.e_unknownShape;
this.m_radius=b.b2_linearSlop
};
Box2D.postDefs.push(function(){
Box2D.Collision.Shapes.b2Shape.e_unknownShape=-1;
Box2D.Collision.Shapes.b2Shape.e_circleShape=
0;
Box2D.Collision.Shapes.b2Shape.e_polygonShape=1;
Box2D.Collision.Shapes.b2Shape.e_edgeShape=2;
Box2D.Collision.Shapes.b2Shape.e_shapeTypeCount=3;
Box2D.Collision.Shapes.b2Shape.e_hitCollide=1;
Box2D.Collision.Shapes.b2Shape.e_missCollide=0;
Box2D.Collision.Shapes.b2Shape.e_startsInsideCollide=-1
})
})();

(function(){
var b=Box2D.Common.b2Color,c=Box2D.Common.b2Settings,d=Box2D.Common.Math.b2Math;
b.b2Color=function(){
this._b=this._g=this._r=0
};
b.prototype.b2Color=function(b,c,g){
void 0===b&&(b=0);
void 0===c&&(c=0);
void 0===g&&(g=0);
this._r=Box2D.parseUInt(255*d.Clamp(b,0,1));
this._g=Box2D.parseUInt(255*d.Clamp(c,0,1));
this._b=Box2D.parseUInt(255*d.Clamp(g,0,1))
};
b.prototype.Set=function(b,c,g){
void 0===b&&(b=0);
void 0===c&&(c=0);
void 0===g&&(g=0);
this._r=Box2D.parseUInt(255*d.Clamp(b,0,1));
this._g=
Box2D.parseUInt(255*d.Clamp(c,0,1));
this._b=Box2D.parseUInt(255*d.Clamp(g,0,1))
};
Object.defineProperty(b.prototype,"r",{
enumerable:!1,configurable:!0,set:function(b){
void 0===b&&(b=0);
this._r=Box2D.parseUInt(255*d.Clamp(b,0,1))
}
});
Object.defineProperty(b.prototype,"g",{
enumerable:!1,configurable:!0,set:function(b){
void 0===b&&(b=0);
this._g=Box2D.parseUInt(255*d.Clamp(b,0,1))
}
});
Object.defineProperty(b.prototype,"b",{
enumerable:!1,configurable:!0,set:function(b){
void 0===b&&(b=0);
this._b=Box2D.parseUInt(255*
d.Clamp(b,0,1))
}
});
Object.defineProperty(b.prototype,"color",{
enumerable:!1,configurable:!0,get:function(){
return this._r<<16|this._g<<8|this._b
}
});
c.b2Settings=function(){

};
c.b2MixFriction=function(b,c){
void 0===b&&(b=0);
void 0===c&&(c=0);
return Math.sqrt(b*c)
};
c.b2MixRestitution=function(b,c){
void 0===b&&(b=0);
void 0===c&&(c=0);
return b>c?b:c
};
c.b2Assert=function(b){
if(!b)throw"Assertion Failed";

};
Box2D.postDefs.push(function(){
Box2D.Common.b2Settings.VERSION="2.1alpha";
Box2D.Common.b2Settings.USHRT_MAX=
65535;
Box2D.Common.b2Settings.b2_pi=Math.PI;
Box2D.Common.b2Settings.b2_maxManifoldPoints=2;
Box2D.Common.b2Settings.b2_aabbExtension=0.1;
Box2D.Common.b2Settings.b2_aabbMultiplier=2;
Box2D.Common.b2Settings.b2_polygonRadius=2*c.b2_linearSlop;
Box2D.Common.b2Settings.b2_linearSlop=0.005;
Box2D.Common.b2Settings.b2_angularSlop=2/180*c.b2_pi;
Box2D.Common.b2Settings.b2_toiSlop=8*c.b2_linearSlop;
Box2D.Common.b2Settings.b2_maxTOIContactsPerIsland=32;
Box2D.Common.b2Settings.b2_maxTOIJointsPerIsland=32;
Box2D.Common.b2Settings.b2_velocityThreshold=
1;
Box2D.Common.b2Settings.b2_maxLinearCorrection=0.2;
Box2D.Common.b2Settings.b2_maxAngularCorrection=8/180*c.b2_pi;
Box2D.Common.b2Settings.b2_maxTranslation=2;
Box2D.Common.b2Settings.b2_maxTranslationSquared=c.b2_maxTranslation*c.b2_maxTranslation;
Box2D.Common.b2Settings.b2_maxRotation=0.5*c.b2_pi;
Box2D.Common.b2Settings.b2_maxRotationSquared=c.b2_maxRotation*c.b2_maxRotation;
Box2D.Common.b2Settings.b2_contactBaumgarte=0.2;
Box2D.Common.b2Settings.b2_timeToSleep=0.5;
Box2D.Common.b2Settings.b2_linearSleepTolerance=
0.01;
Box2D.Common.b2Settings.b2_angularSleepTolerance=2/180*c.b2_pi
})
})();

(function(){
var b=Box2D.Common.Math.b2Mat22,c=Box2D.Common.Math.b2Mat33,d=Box2D.Common.Math.b2Math,e=Box2D.Common.Math.b2Sweep,f=Box2D.Common.Math.b2Transform,g=Box2D.Common.Math.b2Vec2,p=Box2D.Common.Math.b2Vec3;
b.b2Mat22=function(){
this.col1=new g;
this.col2=new g
};
b.prototype.b2Mat22=function(){
this.SetIdentity()
};
b.FromAngle=function(c){
void 0===c&&(c=0);
var d=new b;
d.Set(c);
return d
};
b.FromVV=function(c,d){
var e=new b;
e.SetVV(c,d);
return e
};
b.prototype.Set=function(b){
void 0===b&&(b=0);
var c=
Math.cos(b);
b=Math.sin(b);
this.col1.x=c;
this.col2.x=-b;
this.col1.y=b;
this.col2.y=c
};
b.prototype.SetVV=function(b,c){
this.col1.SetV(b);
this.col2.SetV(c)
};
b.prototype.Copy=function(){
var c=new b;
c.SetM(this);
return c
};
b.prototype.SetM=function(b){
this.col1.SetV(b.col1);
this.col2.SetV(b.col2)
};
b.prototype.AddM=function(b){
this.col1.x+=b.col1.x;
this.col1.y+=b.col1.y;
this.col2.x+=b.col2.x;
this.col2.y+=b.col2.y
};
b.prototype.SetIdentity=function(){
this.col1.x=1;
this.col2.x=0;
this.col1.y=0;
this.col2.y=1
};

b.prototype.SetZero=function(){
this.col1.x=0;
this.col2.x=0;
this.col1.y=0;
this.col2.y=0
};
b.prototype.GetAngle=function(){
return Math.atan2(this.col1.y,this.col1.x)
};
b.prototype.GetInverse=function(b){
var c=this.col1.x,d=this.col2.x,e=this.col1.y,f=this.col2.y,g=c*f-d*e;
0!=g&&(g=1/g);
b.col1.x=g*f;
b.col2.x=-g*d;
b.col1.y=-g*e;
b.col2.y=g*c;
return b
};
b.prototype.Solve=function(b,c,d){
void 0===c&&(c=0);
void 0===d&&(d=0);
var e=this.col1.x,f=this.col2.x,g=this.col1.y,l=this.col2.y,p=e*l-f*g;
0!=p&&(p=1/p);

b.x=p*(l*c-f*d);
b.y=p*(e*d-g*c);
return b
};
b.prototype.Abs=function(){
this.col1.Abs();
this.col2.Abs()
};
c.b2Mat33=function(){
this.col1=new p;
this.col2=new p;
this.col3=new p
};
c.prototype.b2Mat33=function(b,c,d){
void 0===b&&(b=null);
void 0===c&&(c=null);
void 0===d&&(d=null);
!b&&!c&&!d?(this.col1.SetZero(),this.col2.SetZero(),this.col3.SetZero()):(this.col1.SetV(b),this.col2.SetV(c),this.col3.SetV(d))
};
c.prototype.SetVVV=function(b,c,d){
this.col1.SetV(b);
this.col2.SetV(c);
this.col3.SetV(d)
};
c.prototype.Copy=
function(){
return new c(this.col1,this.col2,this.col3)
};
c.prototype.SetM=function(b){
this.col1.SetV(b.col1);
this.col2.SetV(b.col2);
this.col3.SetV(b.col3)
};
c.prototype.AddM=function(b){
this.col1.x+=b.col1.x;
this.col1.y+=b.col1.y;
this.col1.z+=b.col1.z;
this.col2.x+=b.col2.x;
this.col2.y+=b.col2.y;
this.col2.z+=b.col2.z;
this.col3.x+=b.col3.x;
this.col3.y+=b.col3.y;
this.col3.z+=b.col3.z
};
c.prototype.SetIdentity=function(){
this.col1.x=1;
this.col2.x=0;
this.col3.x=0;
this.col1.y=0;
this.col2.y=1;
this.col3.y=0;

this.col1.z=0;
this.col2.z=0;
this.col3.z=1
};
c.prototype.SetZero=function(){
this.col1.x=0;
this.col2.x=0;
this.col3.x=0;
this.col1.y=0;
this.col2.y=0;
this.col3.y=0;
this.col1.z=0;
this.col2.z=0;
this.col3.z=0
};
c.prototype.Solve22=function(b,c,d){
void 0===c&&(c=0);
void 0===d&&(d=0);
var e=this.col1.x,f=this.col2.x,g=this.col1.y,l=this.col2.y,p=e*l-f*g;
0!=p&&(p=1/p);
b.x=p*(l*c-f*d);
b.y=p*(e*d-g*c);
return b
};
c.prototype.Solve33=function(b,c,d,e){
void 0===c&&(c=0);
void 0===d&&(d=0);
void 0===e&&(e=0);
var f=this.col1.x,
g=this.col1.y,l=this.col1.z,p=this.col2.x,F=this.col2.y,s=this.col2.z,J=this.col3.x,L=this.col3.y,R=this.col3.z,T=f*(F*R-s*L)+g*(s*J-p*R)+l*(p*L-F*J);
0!=T&&(T=1/T);
b.x=T*(c*(F*R-s*L)+d*(s*J-p*R)+e*(p*L-F*J));
b.y=T*(f*(d*R-e*L)+g*(e*J-c*R)+l*(c*L-d*J));
b.z=T*(f*(F*e-s*d)+g*(s*c-p*e)+l*(p*d-F*c));
return b
};
d.b2Math=function(){

};
d.IsValid=function(b){
void 0===b&&(b=0);
return isFinite(b)
};
d.Dot=function(b,c){
return b.x*c.x+b.y*c.y
};
d.CrossVV=function(b,c){
return b.x*c.y-b.y*c.x
};
d.CrossVF=function(b,
c){
void 0===c&&(c=0);
return new g(c*b.y,-c*b.x)
};
d.CrossFV=function(b,c){
void 0===b&&(b=0);
return new g(-b*c.y,b*c.x)
};
d.MulMV=function(b,c){
return new g(b.col1.x*c.x+b.col2.x*c.y,b.col1.y*c.x+b.col2.y*c.y)
};
d.MulTMV=function(b,c){
return new g(d.Dot(c,b.col1),d.Dot(c,b.col2))
};
d.MulX=function(b,c){
var e=d.MulMV(b.R,c);
e.x+=b.position.x;
e.y+=b.position.y;
return e
};
d.MulXT=function(b,c){
var e=d.SubtractVV(c,b.position),f=e.x*b.R.col1.x+e.y*b.R.col1.y;
e.y=e.x*b.R.col2.x+e.y*b.R.col2.y;
e.x=f;
return e
};

d.AddVV=function(b,c){
return new g(b.x+c.x,b.y+c.y)
};
d.SubtractVV=function(b,c){
return new g(b.x-c.x,b.y-c.y)
};
d.Distance=function(b,c){
var d=b.x-c.x,e=b.y-c.y;
return Math.sqrt(d*d+e*e)
};
d.DistanceSquared=function(b,c){
var d=b.x-c.x,e=b.y-c.y;
return d*d+e*e
};
d.MulFV=function(b,c){
void 0===b&&(b=0);
return new g(b*c.x,b*c.y)
};
d.AddMM=function(c,e){
return b.FromVV(d.AddVV(c.col1,e.col1),d.AddVV(c.col2,e.col2))
};
d.MulMM=function(c,e){
return b.FromVV(d.MulMV(c,e.col1),d.MulMV(c,e.col2))
};
d.MulTMM=function(c,
e){
var f=new g(d.Dot(c.col1,e.col1),d.Dot(c.col2,e.col1)),p=new g(d.Dot(c.col1,e.col2),d.Dot(c.col2,e.col2));
return b.FromVV(f,p)
};
d.Abs=function(b){
void 0===b&&(b=0);
return 0<b?b:-b
};
d.AbsV=function(b){
return new g(d.Abs(b.x),d.Abs(b.y))
};
d.AbsM=function(c){
return b.FromVV(d.AbsV(c.col1),d.AbsV(c.col2))
};
d.Min=function(b,c){
void 0===b&&(b=0);
void 0===c&&(c=0);
return b<c?b:c
};
d.MinV=function(b,c){
return new g(d.Min(b.x,c.x),d.Min(b.y,c.y))
};
d.Max=function(b,c){
void 0===b&&(b=0);
void 0===c&&(c=0);

return b>c?b:c
};
d.MaxV=function(b,c){
return new g(d.Max(b.x,c.x),d.Max(b.y,c.y))
};
d.Clamp=function(b,c,d){
void 0===b&&(b=0);
void 0===c&&(c=0);
void 0===d&&(d=0);
return b<c?c:b>d?d:b
};
d.ClampV=function(b,c,e){
return d.MaxV(c,d.MinV(b,e))
};
d.Swap=function(b,c){
var d=b[0];
b[0]=c[0];
c[0]=d
};
d.Random=function(){
return 2*Math.random()-1
};
d.RandomRange=function(b,c){
void 0===b&&(b=0);
void 0===c&&(c=0);
var d=Math.random();
return(c-b)*d+b
};
d.NextPowerOfTwo=function(b){
void 0===b&&(b=0);
b|=b>>1&2147483647;
b|=
b>>2&1073741823;
b|=b>>4&268435455;
b|=b>>8&16777215;
return(b|b>>16&65535)+1
};
d.IsPowerOfTwo=function(b){
void 0===b&&(b=0);
return 0<b&&0==(b&b-1)
};
Box2D.postDefs.push(function(){
Box2D.Common.Math.b2Math.b2Vec2_zero=new g(0,0);
Box2D.Common.Math.b2Math.b2Mat22_identity=b.FromVV(new g(1,0),new g(0,1));
Box2D.Common.Math.b2Math.b2Transform_identity=new f(d.b2Vec2_zero,d.b2Mat22_identity)
});
e.b2Sweep=function(){
this.localCenter=new g;
this.c0=new g;
this.c=new g
};
e.prototype.Set=function(b){
this.localCenter.SetV(b.localCenter);

this.c0.SetV(b.c0);
this.c.SetV(b.c);
this.a0=b.a0;
this.a=b.a;
this.t0=b.t0
};
e.prototype.Copy=function(){
var b=new e;
b.localCenter.SetV(this.localCenter);
b.c0.SetV(this.c0);
b.c.SetV(this.c);
b.a0=this.a0;
b.a=this.a;
b.t0=this.t0;
return b
};
e.prototype.GetTransform=function(b,c){
void 0===c&&(c=0);
b.position.x=(1-c)*this.c0.x+c*this.c.x;
b.position.y=(1-c)*this.c0.y+c*this.c.y;
b.R.Set((1-c)*this.a0+c*this.a);
var d=b.R;
b.position.x-=d.col1.x*this.localCenter.x+d.col2.x*this.localCenter.y;
b.position.y-=d.col1.y*
this.localCenter.x+d.col2.y*this.localCenter.y
};
e.prototype.Advance=function(b){
void 0===b&&(b=0);
if(this.t0<b&&1-this.t0>Number.MIN_VALUE){
var c=(b-this.t0)/(1-this.t0);
this.c0.x=(1-c)*this.c0.x+c*this.c.x;
this.c0.y=(1-c)*this.c0.y+c*this.c.y;
this.a0=(1-c)*this.a0+c*this.a;
this.t0=b
}
};
f.b2Transform=function(){
this.position=new g;
this.R=new b
};
f.prototype.b2Transform=function(b,c){
void 0===b&&(b=null);
void 0===c&&(c=null);
b&&(this.position.SetV(b),this.R.SetM(c))
};
f.prototype.Initialize=function(b,
c){
this.position.SetV(b);
this.R.SetM(c)
};
f.prototype.SetIdentity=function(){
this.position.SetZero();
this.R.SetIdentity()
};
f.prototype.Set=function(b){
this.position.SetV(b.position);
this.R.SetM(b.R)
};
f.prototype.GetAngle=function(){
return Math.atan2(this.R.col1.y,this.R.col1.x)
};
g.b2Vec2=function(){

};
g.prototype.b2Vec2=function(b,c){
void 0===b&&(b=0);
void 0===c&&(c=0);
this.x=b;
this.y=c
};
g.prototype.SetZero=function(){
this.y=this.x=0
};
g.prototype.Set=function(b,c){
void 0===b&&(b=0);
void 0===c&&(c=0);

this.x=b;
this.y=c
};
g.prototype.SetV=function(b){
this.x=b.x;
this.y=b.y
};
g.prototype.GetNegative=function(){
return new g(-this.x,-this.y)
};
g.prototype.NegativeSelf=function(){
this.x=-this.x;
this.y=-this.y
};
g.Make=function(b,c){
void 0===b&&(b=0);
void 0===c&&(c=0);
return new g(b,c)
};
g.prototype.Copy=function(){
return new g(this.x,this.y)
};
g.prototype.Add=function(b){
this.x+=b.x;
this.y+=b.y
};
g.prototype.Subtract=function(b){
this.x-=b.x;
this.y-=b.y
};
g.prototype.Multiply=function(b){
void 0===b&&(b=0);
this.x*=
b;
this.y*=b
};
g.prototype.MulM=function(b){
var c=this.x;
this.x=b.col1.x*c+b.col2.x*this.y;
this.y=b.col1.y*c+b.col2.y*this.y
};
g.prototype.MulTM=function(b){
var c=d.Dot(this,b.col1);
this.y=d.Dot(this,b.col2);
this.x=c
};
g.prototype.CrossVF=function(b){
void 0===b&&(b=0);
var c=this.x;
this.x=b*this.y;
this.y=-b*c
};
g.prototype.CrossFV=function(b){
void 0===b&&(b=0);
var c=this.x;
this.x=-b*this.y;
this.y=b*c
};
g.prototype.MinV=function(b){
this.x=this.x<b.x?this.x:b.x;
this.y=this.y<b.y?this.y:b.y
};
g.prototype.MaxV=
function(b){
this.x=this.x>b.x?this.x:b.x;
this.y=this.y>b.y?this.y:b.y
};
g.prototype.Abs=function(){
0>this.x&&(this.x=-this.x);
0>this.y&&(this.y=-this.y)
};
g.prototype.Length=function(){
return Math.sqrt(this.x*this.x+this.y*this.y)
};
g.prototype.LengthSquared=function(){
return this.x*this.x+this.y*this.y
};
g.prototype.Normalize=function(){
var b=Math.sqrt(this.x*this.x+this.y*this.y);
if(b<Number.MIN_VALUE)return 0;
var c=1/b;
this.x*=c;
this.y*=c;
return b
};
g.prototype.IsValid=function(){
return d.IsValid(this.x)&&
d.IsValid(this.y)
};
p.b2Vec3=function(){

};
p.prototype.b2Vec3=function(b,c,d){
void 0===b&&(b=0);
void 0===c&&(c=0);
void 0===d&&(d=0);
this.x=b;
this.y=c;
this.z=d
};
p.prototype.SetZero=function(){
this.x=this.y=this.z=0
};
p.prototype.Set=function(b,c,d){
void 0===b&&(b=0);
void 0===c&&(c=0);
void 0===d&&(d=0);
this.x=b;
this.y=c;
this.z=d
};
p.prototype.SetV=function(b){
this.x=b.x;
this.y=b.y;
this.z=b.z
};
p.prototype.GetNegative=function(){
return new p(-this.x,-this.y,-this.z)
};
p.prototype.NegativeSelf=function(){
this.x=
-this.x;
this.y=-this.y;
this.z=-this.z
};
p.prototype.Copy=function(){
return new p(this.x,this.y,this.z)
};
p.prototype.Add=function(b){
this.x+=b.x;
this.y+=b.y;
this.z+=b.z
};
p.prototype.Subtract=function(b){
this.x-=b.x;
this.y-=b.y;
this.z-=b.z
};
p.prototype.Multiply=function(b){
void 0===b&&(b=0);
this.x*=b;
this.y*=b;
this.z*=b
}
})();

(function(){
var b=Box2D.Common.Math.b2Math,c=Box2D.Common.Math.b2Sweep,d=Box2D.Common.Math.b2Transform,e=Box2D.Common.Math.b2Vec2,f=Box2D.Common.b2Color,g=Box2D.Common.b2Settings,p=Box2D.Collision.b2AABB,n=Box2D.Collision.b2ContactPoint,j=Box2D.Collision.b2DynamicTreeBroadPhase,z=Box2D.Collision.b2RayCastInput,A=Box2D.Collision.b2RayCastOutput,D=Box2D.Collision.Shapes.b2CircleShape,E=Box2D.Collision.Shapes.b2EdgeShape,l=Box2D.Collision.Shapes.b2MassData,Q=Box2D.Collision.Shapes.b2PolygonShape,F=Box2D.Collision.Shapes.b2Shape,
s=Box2D.Dynamics.b2Body,J=Box2D.Dynamics.b2BodyDef,L=Box2D.Dynamics.b2ContactFilter,R=Box2D.Dynamics.b2ContactImpulse,T=Box2D.Dynamics.b2ContactListener,Y=Box2D.Dynamics.b2ContactManager,N=Box2D.Dynamics.b2DebugDraw,ba=Box2D.Dynamics.b2DestructionListener,P=Box2D.Dynamics.b2FilterData,O=Box2D.Dynamics.b2Fixture,fa=Box2D.Dynamics.b2FixtureDef,Z=Box2D.Dynamics.b2Island,q=Box2D.Dynamics.b2TimeStep,B=Box2D.Dynamics.b2World,G=Box2D.Dynamics.Contacts.b2Contact,I=Box2D.Dynamics.Contacts.b2ContactFactory,
V=Box2D.Dynamics.Contacts.b2ContactSolver,ga=Box2D.Dynamics.Joints.b2Joint,X=Box2D.Dynamics.Joints.b2PulleyJoint;
s.b2Body=function(){
this.m_xf=new d;
this.m_sweep=new c;
this.m_linearVelocity=new e;
this.m_force=new e
};
s.prototype.connectEdges=function(c,d,e){
void 0===e&&(e=0);
var f=Math.atan2(d.GetDirectionVector().y,d.GetDirectionVector().x);
e=b.MulFV(Math.tan(0.5*(f-e)),d.GetDirectionVector());
e=b.SubtractVV(e,d.GetNormalVector());
e=b.MulFV(g.b2_toiSlop,e);
e=b.AddVV(e,d.GetVertex1());
var q=b.AddVV(c.GetDirectionVector(),
d.GetDirectionVector());
q.Normalize();
var j=0<b.Dot(c.GetDirectionVector(),d.GetNormalVector());
c.SetNextEdge(d,e,q,j);
d.SetPrevEdge(c,e,q,j);
return f
};
s.prototype.CreateFixture=function(b){
if(!0==this.m_world.IsLocked())return null;
var c=new O;
c.Create(this,this.m_xf,b);
this.m_flags&s.e_activeFlag&&c.CreateProxy(this.m_world.m_contactManager.m_broadPhase,this.m_xf);
c.m_next=this.m_fixtureList;
this.m_fixtureList=c;
++this.m_fixtureCount;
c.m_body=this;
0<c.m_density&&this.ResetMassData();
this.m_world.m_flags|=
B.e_newFixture;
return c
};
s.prototype.CreateFixture2=function(b,c){
void 0===c&&(c=0);
var d=new fa;
d.shape=b;
d.density=c;
return this.CreateFixture(d)
};
s.prototype.DestroyFixture=function(b){
if(!0!=this.m_world.IsLocked()){
for(var c=this.m_fixtureList,d=null;
null!=c;
){
if(c==b){
d?d.m_next=b.m_next:this.m_fixtureList=b.m_next;
break
}d=c;
c=c.m_next
}for(c=this.m_contactList;
c;
){
var d=c.contact,c=c.next,e=d.GetFixtureA(),f=d.GetFixtureB();
(b==e||b==f)&&this.m_world.m_contactManager.Destroy(d)
}this.m_flags&
s.e_activeFlag&&b.DestroyProxy(this.m_world.m_contactManager.m_broadPhase);
b.Destroy();
b.m_body=null;
b.m_next=null;
--this.m_fixtureCount;
this.ResetMassData()
}
};
s.prototype.SetPositionAndAngle=function(b,c){
void 0===c&&(c=0);
var d;
if(!0!=this.m_world.IsLocked()){
this.m_xf.R.Set(c);
this.m_xf.position.SetV(b);
d=this.m_xf.R;
var e=this.m_sweep.localCenter;
this.m_sweep.c.x=d.col1.x*e.x+d.col2.x*e.y;
this.m_sweep.c.y=d.col1.y*e.x+d.col2.y*e.y;
this.m_sweep.c.x+=this.m_xf.position.x;
this.m_sweep.c.y+=this.m_xf.position.y;

this.m_sweep.c0.SetV(this.m_sweep.c);
this.m_sweep.a0=this.m_sweep.a=c;
e=this.m_world.m_contactManager.m_broadPhase;
for(d=this.m_fixtureList;
d;
d=d.m_next)d.Synchronize(e,this.m_xf,this.m_xf);
this.m_world.m_contactManager.FindNewContacts()
}
};
s.prototype.SetTransform=function(b){
this.SetPositionAndAngle(b.position,b.GetAngle())
};
s.prototype.GetTransform=function(){
return this.m_xf
};
s.prototype.GetPosition=function(){
return this.m_xf.position
};
s.prototype.SetPosition=function(b){
this.SetPositionAndAngle(b,
this.GetAngle())
};
s.prototype.GetAngle=function(){
return this.m_sweep.a
};
s.prototype.SetAngle=function(b){
void 0===b&&(b=0);
this.SetPositionAndAngle(this.GetPosition(),b)
};
s.prototype.GetWorldCenter=function(){
return this.m_sweep.c
};
s.prototype.GetLocalCenter=function(){
return this.m_sweep.localCenter
};
s.prototype.SetLinearVelocity=function(b){
this.m_type!=s.b2_staticBody&&this.m_linearVelocity.SetV(b)
};
s.prototype.GetLinearVelocity=function(){
return this.m_linearVelocity
};
s.prototype.SetAngularVelocity=
function(b){
void 0===b&&(b=0);
this.m_type!=s.b2_staticBody&&(this.m_angularVelocity=b)
};
s.prototype.GetAngularVelocity=function(){
return this.m_angularVelocity
};
s.prototype.GetDefinition=function(){
var b=new J;
b.type=this.GetType();
b.allowSleep=(this.m_flags&s.e_allowSleepFlag)==s.e_allowSleepFlag;
b.angle=this.GetAngle();
b.angularDamping=this.m_angularDamping;
b.angularVelocity=this.m_angularVelocity;
b.fixedRotation=(this.m_flags&s.e_fixedRotationFlag)==s.e_fixedRotationFlag;
b.bullet=(this.m_flags&
s.e_bulletFlag)==s.e_bulletFlag;
b.awake=(this.m_flags&s.e_awakeFlag)==s.e_awakeFlag;
b.linearDamping=this.m_linearDamping;
b.linearVelocity.SetV(this.GetLinearVelocity());
b.position=this.GetPosition();
b.userData=this.GetUserData();
return b
};
s.prototype.ApplyForce=function(b,c){
this.m_type==s.b2_dynamicBody&&(!1==this.IsAwake()&&this.SetAwake(!0),this.m_force.x+=b.x,this.m_force.y+=b.y,this.m_torque+=(c.x-this.m_sweep.c.x)*b.y-(c.y-this.m_sweep.c.y)*b.x)
};
s.prototype.ApplyTorque=function(b){
void 0===
b&&(b=0);
this.m_type==s.b2_dynamicBody&&(!1==this.IsAwake()&&this.SetAwake(!0),this.m_torque+=b)
};
s.prototype.ApplyImpulse=function(b,c){
this.m_type==s.b2_dynamicBody&&(!1==this.IsAwake()&&this.SetAwake(!0),this.m_linearVelocity.x+=this.m_invMass*b.x,this.m_linearVelocity.y+=this.m_invMass*b.y,this.m_angularVelocity+=this.m_invI*((c.x-this.m_sweep.c.x)*b.y-(c.y-this.m_sweep.c.y)*b.x))
};
s.prototype.Split=function(c){
for(var d=this.GetLinearVelocity().Copy(),e=this.GetAngularVelocity(),f=this.GetWorldCenter(),
g=this.m_world.CreateBody(this.GetDefinition()),q,j=this.m_fixtureList;
j;
)if(c(j)){
var l=j.m_next;
q?q.m_next=l:this.m_fixtureList=l;
this.m_fixtureCount--;
j.m_next=g.m_fixtureList;
g.m_fixtureList=j;
g.m_fixtureCount++;
j.m_body=g;
j=l
}else q=j,j=j.m_next;
this.ResetMassData();
g.ResetMassData();
q=this.GetWorldCenter();
c=g.GetWorldCenter();
q=b.AddVV(d,b.CrossFV(e,b.SubtractVV(q,f)));
d=b.AddVV(d,b.CrossFV(e,b.SubtractVV(c,f)));
this.SetLinearVelocity(q);
g.SetLinearVelocity(d);
this.SetAngularVelocity(e);
g.SetAngularVelocity(e);

this.SynchronizeFixtures();
g.SynchronizeFixtures();
return g
};
s.prototype.Merge=function(b){
var c;
for(c=b.m_fixtureList;
c;
){
var d=c.m_next;
b.m_fixtureCount--;
c.m_next=this.m_fixtureList;
this.m_fixtureList=c;
this.m_fixtureCount++;
c.m_body=f;
c=d
}e.m_fixtureCount=0;
var e=this,f=b;
e.GetWorldCenter();
f.GetWorldCenter();
e.GetLinearVelocity().Copy();
f.GetLinearVelocity().Copy();
e.GetAngularVelocity();
f.GetAngularVelocity();
e.ResetMassData();
this.SynchronizeFixtures()
};
s.prototype.GetMass=function(){
return this.m_mass
};

s.prototype.GetInertia=function(){
return this.m_I
};
s.prototype.GetMassData=function(b){
b.mass=this.m_mass;
b.I=this.m_I;
b.center.SetV(this.m_sweep.localCenter)
};
s.prototype.SetMassData=function(c){
g.b2Assert(!1==this.m_world.IsLocked());
if(!0!=this.m_world.IsLocked()&&this.m_type==s.b2_dynamicBody){
this.m_invI=this.m_I=this.m_invMass=0;
this.m_mass=c.mass;
0>=this.m_mass&&(this.m_mass=1);
this.m_invMass=1/this.m_mass;
0<c.I&&0==(this.m_flags&s.e_fixedRotationFlag)&&(this.m_I=c.I-this.m_mass*(c.center.x*
c.center.x+c.center.y*c.center.y),this.m_invI=1/this.m_I);
var d=this.m_sweep.c.Copy();
this.m_sweep.localCenter.SetV(c.center);
this.m_sweep.c0.SetV(b.MulX(this.m_xf,this.m_sweep.localCenter));
this.m_sweep.c.SetV(this.m_sweep.c0);
this.m_linearVelocity.x+=this.m_angularVelocity*-(this.m_sweep.c.y-d.y);
this.m_linearVelocity.y+=this.m_angularVelocity*+(this.m_sweep.c.x-d.x)
}
};
s.prototype.ResetMassData=function(){
this.m_invI=this.m_I=this.m_invMass=this.m_mass=0;
this.m_sweep.localCenter.SetZero();
if(!(this.m_type==
s.b2_staticBody||this.m_type==s.b2_kinematicBody)){
for(var c=e.Make(0,0),d=this.m_fixtureList;
d;
d=d.m_next)if(0!=d.m_density){
var f=d.GetMassData();
this.m_mass+=f.mass;
c.x+=f.center.x*f.mass;
c.y+=f.center.y*f.mass;
this.m_I+=f.I
}0<this.m_mass?(this.m_invMass=1/this.m_mass,c.x*=this.m_invMass,c.y*=this.m_invMass):this.m_invMass=this.m_mass=1;
0<this.m_I&&0==(this.m_flags&s.e_fixedRotationFlag)?(this.m_I-=this.m_mass*(c.x*c.x+c.y*c.y),this.m_I*=this.m_inertiaScale,g.b2Assert(0<this.m_I),this.m_invI=1/
this.m_I):this.m_invI=this.m_I=0;
d=this.m_sweep.c.Copy();
this.m_sweep.localCenter.SetV(c);
this.m_sweep.c0.SetV(b.MulX(this.m_xf,this.m_sweep.localCenter));
this.m_sweep.c.SetV(this.m_sweep.c0);
this.m_linearVelocity.x+=this.m_angularVelocity*-(this.m_sweep.c.y-d.y);
this.m_linearVelocity.y+=this.m_angularVelocity*+(this.m_sweep.c.x-d.x)
}
};
s.prototype.GetWorldPoint=function(b){
var c=this.m_xf.R;
b=new e(c.col1.x*b.x+c.col2.x*b.y,c.col1.y*b.x+c.col2.y*b.y);
b.x+=this.m_xf.position.x;
b.y+=this.m_xf.position.y;

return b
};
s.prototype.GetWorldVector=function(c){
return b.MulMV(this.m_xf.R,c)
};
s.prototype.GetLocalPoint=function(c){
return b.MulXT(this.m_xf,c)
};
s.prototype.GetLocalVector=function(c){
return b.MulTMV(this.m_xf.R,c)
};
s.prototype.GetLinearVelocityFromWorldPoint=function(b){
return new e(this.m_linearVelocity.x-this.m_angularVelocity*(b.y-this.m_sweep.c.y),this.m_linearVelocity.y+this.m_angularVelocity*(b.x-this.m_sweep.c.x))
};
s.prototype.GetLinearVelocityFromLocalPoint=function(b){
var c=this.m_xf.R;

b=new e(c.col1.x*b.x+c.col2.x*b.y,c.col1.y*b.x+c.col2.y*b.y);
b.x+=this.m_xf.position.x;
b.y+=this.m_xf.position.y;
return new e(this.m_linearVelocity.x-this.m_angularVelocity*(b.y-this.m_sweep.c.y),this.m_linearVelocity.y+this.m_angularVelocity*(b.x-this.m_sweep.c.x))
};
s.prototype.GetLinearDamping=function(){
return this.m_linearDamping
};
s.prototype.SetLinearDamping=function(b){
void 0===b&&(b=0);
this.m_linearDamping=b
};
s.prototype.GetAngularDamping=function(){
return this.m_angularDamping
};
s.prototype.SetAngularDamping=
function(b){
void 0===b&&(b=0);
this.m_angularDamping=b
};
s.prototype.SetType=function(b){
void 0===b&&(b=0);
if(this.m_type!=b){
this.m_type=b;
this.ResetMassData();
this.m_type==s.b2_staticBody&&(this.m_linearVelocity.SetZero(),this.m_angularVelocity=0);
this.SetAwake(!0);
this.m_force.SetZero();
this.m_torque=0;
for(b=this.m_contactList;
b;
b=b.next)b.contact.FlagForFiltering()
}
};
s.prototype.GetType=function(){
return this.m_type
};
s.prototype.SetBullet=function(b){
this.m_flags=b?this.m_flags|s.e_bulletFlag:this.m_flags&
~s.e_bulletFlag
};
s.prototype.IsBullet=function(){
return(this.m_flags&s.e_bulletFlag)==s.e_bulletFlag
};
s.prototype.SetSleepingAllowed=function(b){
b?this.m_flags|=s.e_allowSleepFlag:(this.m_flags&=~s.e_allowSleepFlag,this.SetAwake(!0))
};
s.prototype.SetAwake=function(b){
b?(this.m_flags|=s.e_awakeFlag,this.m_sleepTime=0):(this.m_flags&=~s.e_awakeFlag,this.m_sleepTime=0,this.m_linearVelocity.SetZero(),this.m_angularVelocity=0,this.m_force.SetZero(),this.m_torque=0)
};
s.prototype.IsAwake=function(){
return(this.m_flags&
s.e_awakeFlag)==s.e_awakeFlag
};
s.prototype.SetFixedRotation=function(b){
this.m_flags=b?this.m_flags|s.e_fixedRotationFlag:this.m_flags&~s.e_fixedRotationFlag;
this.ResetMassData()
};
s.prototype.IsFixedRotation=function(){
return(this.m_flags&s.e_fixedRotationFlag)==s.e_fixedRotationFlag
};
s.prototype.SetActive=function(b){
if(b!=this.IsActive()){
var c;
if(b){
this.m_flags|=s.e_activeFlag;
b=this.m_world.m_contactManager.m_broadPhase;
for(c=this.m_fixtureList;
c;
c=c.m_next)c.CreateProxy(b,this.m_xf)
}else{
this.m_flags&=
~s.e_activeFlag;
b=this.m_world.m_contactManager.m_broadPhase;
for(c=this.m_fixtureList;
c;
c=c.m_next)c.DestroyProxy(b);
for(b=this.m_contactList;
b;
)c=b,b=b.next,this.m_world.m_contactManager.Destroy(c.contact);
this.m_contactList=null
}
}
};
s.prototype.IsActive=function(){
return(this.m_flags&s.e_activeFlag)==s.e_activeFlag
};
s.prototype.IsSleepingAllowed=function(){
return(this.m_flags&s.e_allowSleepFlag)==s.e_allowSleepFlag
};
s.prototype.GetFixtureList=function(){
return this.m_fixtureList
};
s.prototype.GetJointList=
function(){
return this.m_jointList
};
s.prototype.GetControllerList=function(){
return this.m_controllerList
};
s.prototype.GetContactList=function(){
return this.m_contactList
};
s.prototype.GetNext=function(){
return this.m_next
};
s.prototype.GetUserData=function(){
return this.m_userData
};
s.prototype.SetUserData=function(b){
this.m_userData=b
};
s.prototype.GetWorld=function(){
return this.m_world
};
s.prototype.b2Body=function(b,c){
this.m_flags=0;
b.bullet&&(this.m_flags|=s.e_bulletFlag);
b.fixedRotation&&(this.m_flags|=
s.e_fixedRotationFlag);
b.allowSleep&&(this.m_flags|=s.e_allowSleepFlag);
b.awake&&(this.m_flags|=s.e_awakeFlag);
b.active&&(this.m_flags|=s.e_activeFlag);
this.m_world=c;
this.m_xf.position.SetV(b.position);
this.m_xf.R.Set(b.angle);
this.m_sweep.localCenter.SetZero();
this.m_sweep.t0=1;
this.m_sweep.a0=this.m_sweep.a=b.angle;
var d=this.m_xf.R,e=this.m_sweep.localCenter;
this.m_sweep.c.x=d.col1.x*e.x+d.col2.x*e.y;
this.m_sweep.c.y=d.col1.y*e.x+d.col2.y*e.y;
this.m_sweep.c.x+=this.m_xf.position.x;
this.m_sweep.c.y+=
this.m_xf.position.y;
this.m_sweep.c0.SetV(this.m_sweep.c);
this.m_contactList=this.m_controllerList=this.m_jointList=null;
this.m_controllerCount=0;
this.m_next=this.m_prev=null;
this.m_linearVelocity.SetV(b.linearVelocity);
this.m_angularVelocity=b.angularVelocity;
this.m_linearDamping=b.linearDamping;
this.m_angularDamping=b.angularDamping;
this.m_force.Set(0,0);
this.m_sleepTime=this.m_torque=0;
this.m_type=b.type;
this.m_invMass=this.m_type==s.b2_dynamicBody?this.m_mass=1:this.m_mass=0;
this.m_invI=this.m_I=
0;
this.m_inertiaScale=b.inertiaScale;
this.m_userData=b.userData;
this.m_fixtureList=null;
this.m_fixtureCount=0
};
s.prototype.SynchronizeFixtures=function(){
var b=s.s_xf1;
b.R.Set(this.m_sweep.a0);
var c=b.R,d=this.m_sweep.localCenter;
b.position.x=this.m_sweep.c0.x-(c.col1.x*d.x+c.col2.x*d.y);
b.position.y=this.m_sweep.c0.y-(c.col1.y*d.x+c.col2.y*d.y);
d=this.m_world.m_contactManager.m_broadPhase;
for(c=this.m_fixtureList;
c;
c=c.m_next)c.Synchronize(d,b,this.m_xf)
};
s.prototype.SynchronizeTransform=function(){
this.m_xf.R.Set(this.m_sweep.a);

var b=this.m_xf.R,c=this.m_sweep.localCenter;
this.m_xf.position.x=this.m_sweep.c.x-(b.col1.x*c.x+b.col2.x*c.y);
this.m_xf.position.y=this.m_sweep.c.y-(b.col1.y*c.x+b.col2.y*c.y)
};
s.prototype.ShouldCollide=function(b){
if(this.m_type!=s.b2_dynamicBody&&b.m_type!=s.b2_dynamicBody)return!1;
for(var c=this.m_jointList;
c;
c=c.next)if(c.other==b&&!1==c.joint.m_collideConnected)return!1;
return!0
};
s.prototype.Advance=function(b){
void 0===b&&(b=0);
this.m_sweep.Advance(b);
this.m_sweep.c.SetV(this.m_sweep.c0);
this.m_sweep.a=
this.m_sweep.a0;
this.SynchronizeTransform()
};
Box2D.postDefs.push(function(){
Box2D.Dynamics.b2Body.s_xf1=new d;
Box2D.Dynamics.b2Body.e_islandFlag=1;
Box2D.Dynamics.b2Body.e_awakeFlag=2;
Box2D.Dynamics.b2Body.e_allowSleepFlag=4;
Box2D.Dynamics.b2Body.e_bulletFlag=8;
Box2D.Dynamics.b2Body.e_fixedRotationFlag=16;
Box2D.Dynamics.b2Body.e_activeFlag=32;
Box2D.Dynamics.b2Body.b2_staticBody=0;
Box2D.Dynamics.b2Body.b2_kinematicBody=1;
Box2D.Dynamics.b2Body.b2_dynamicBody=2
});
J.b2BodyDef=function(){
this.position=
new e;
this.linearVelocity=new e
};
J.prototype.b2BodyDef=function(){
this.userData=null;
this.position.Set(0,0);
this.angle=0;
this.linearVelocity.Set(0,0);
this.angularDamping=this.linearDamping=this.angularVelocity=0;
this.awake=this.allowSleep=!0;
this.bullet=this.fixedRotation=!1;
this.type=s.b2_staticBody;
this.active=!0;
this.inertiaScale=1
};
L.b2ContactFilter=function(){

};
L.prototype.ShouldCollide=function(b,c){
var d=b.GetFilterData(),e=c.GetFilterData();
return d.groupIndex==e.groupIndex&&0!=d.groupIndex?
0<d.groupIndex:0!=(d.maskBits&e.categoryBits)&&0!=(d.categoryBits&e.maskBits)
};
L.prototype.RayCollide=function(b,c){
return!b?!0:this.ShouldCollide(b instanceof O?b:null,c)
};
Box2D.postDefs.push(function(){
Box2D.Dynamics.b2ContactFilter.b2_defaultFilter=new L
});
R.b2ContactImpulse=function(){
this.normalImpulses=new Vector_a2j_Number(g.b2_maxManifoldPoints);
this.tangentImpulses=new Vector_a2j_Number(g.b2_maxManifoldPoints)
};
T.b2ContactListener=function(){

};
T.prototype.BeginContact=function(){

};
T.prototype.EndContact=
function(){

};
T.prototype.PreSolve=function(){

};
T.prototype.PostSolve=function(){

};
Box2D.postDefs.push(function(){
Box2D.Dynamics.b2ContactListener.b2_defaultListener=new T
});
Y.b2ContactManager=function(){

};
Y.prototype.b2ContactManager=function(){
this.m_world=null;
this.m_contactCount=0;
this.m_contactFilter=L.b2_defaultFilter;
this.m_contactListener=T.b2_defaultListener;
this.m_contactFactory=new I(this.m_allocator);
this.m_broadPhase=new j
};
Y.prototype.AddPair=function(b,c){
var d=b instanceof O?b:null,
e=c instanceof O?c:null,f=d.GetBody(),g=e.GetBody();
if(f!=g){
for(var q=g.GetContactList();
q;
){
if(q.other==f){
var j=q.contact.GetFixtureA(),l=q.contact.GetFixtureB();
if(j==d&&l==e||j==e&&l==d)return
}q=q.next
}!1!=g.ShouldCollide(f)&&!1!=this.m_contactFilter.ShouldCollide(d,e)&&(q=this.m_contactFactory.Create(d,e),d=q.GetFixtureA(),e=q.GetFixtureB(),f=d.m_body,g=e.m_body,q.m_prev=null,q.m_next=this.m_world.m_contactList,null!=this.m_world.m_contactList&&(this.m_world.m_contactList.m_prev=q),this.m_world.m_contactList=
q,q.m_nodeA.contact=q,q.m_nodeA.other=g,q.m_nodeA.prev=null,q.m_nodeA.next=f.m_contactList,null!=f.m_contactList&&(f.m_contactList.prev=q.m_nodeA),f.m_contactList=q.m_nodeA,q.m_nodeB.contact=q,q.m_nodeB.other=f,q.m_nodeB.prev=null,q.m_nodeB.next=g.m_contactList,null!=g.m_contactList&&(g.m_contactList.prev=q.m_nodeB),g.m_contactList=q.m_nodeB,++this.m_world.m_contactCount)
}
};
Y.prototype.FindNewContacts=function(){
this.m_broadPhase.UpdatePairs(Box2D.generateCallback(this,this.AddPair))
};
Y.prototype.Destroy=
function(b){
var c=b.GetFixtureA(),d=b.GetFixtureB(),c=c.GetBody(),d=d.GetBody();
b.IsTouching()&&this.m_contactListener.EndContact(b);
b.m_prev&&(b.m_prev.m_next=b.m_next);
b.m_next&&(b.m_next.m_prev=b.m_prev);
b==this.m_world.m_contactList&&(this.m_world.m_contactList=b.m_next);
b.m_nodeA.prev&&(b.m_nodeA.prev.next=b.m_nodeA.next);
b.m_nodeA.next&&(b.m_nodeA.next.prev=b.m_nodeA.prev);
b.m_nodeA==c.m_contactList&&(c.m_contactList=b.m_nodeA.next);
b.m_nodeB.prev&&(b.m_nodeB.prev.next=b.m_nodeB.next);
b.m_nodeB.next&&
(b.m_nodeB.next.prev=b.m_nodeB.prev);
b.m_nodeB==d.m_contactList&&(d.m_contactList=b.m_nodeB.next);
this.m_contactFactory.Destroy(b);
--this.m_contactCount
};
Y.prototype.Collide=function(){
for(var b=this.m_world.m_contactList;
b;
){
var c=b.GetFixtureA(),d=b.GetFixtureB(),e=c.GetBody(),f=d.GetBody();
if(!1==e.IsAwake()&&!1==f.IsAwake())b=b.GetNext();
else{
if(b.m_flags&G.e_filterFlag){
if(!1==f.ShouldCollide(e)){
c=b;
b=c.GetNext();
this.Destroy(c);
continue
}if(!1==this.m_contactFilter.ShouldCollide(c,d)){
c=b;
b=
c.GetNext();
this.Destroy(c);
continue
}b.m_flags&=~G.e_filterFlag
}!1==this.m_broadPhase.TestOverlap(c.m_proxy,d.m_proxy)?(c=b,b=c.GetNext(),this.Destroy(c)):(b.Update(this.m_contactListener),b=b.GetNext())
}
}
};
Box2D.postDefs.push(function(){
Box2D.Dynamics.b2ContactManager.s_evalCP=new n
});
N.b2DebugDraw=function(){

};
N.prototype.b2DebugDraw=function(){

};
N.prototype.SetFlags=function(){

};
N.prototype.GetFlags=function(){

};
N.prototype.AppendFlags=function(){

};
N.prototype.ClearFlags=function(){

};
N.prototype.SetSprite=
function(){

};
N.prototype.GetSprite=function(){

};
N.prototype.SetDrawScale=function(){

};
N.prototype.GetDrawScale=function(){

};
N.prototype.SetLineThickness=function(){

};
N.prototype.GetLineThickness=function(){

};
N.prototype.SetAlpha=function(){

};
N.prototype.GetAlpha=function(){

};
N.prototype.SetFillAlpha=function(){

};
N.prototype.GetFillAlpha=function(){

};
N.prototype.SetXFormScale=function(){

};
N.prototype.GetXFormScale=function(){

};
N.prototype.DrawPolygon=function(){

};
N.prototype.DrawSolidPolygon=function(){

};

N.prototype.DrawCircle=function(){

};
N.prototype.DrawSolidCircle=function(){

};
N.prototype.DrawSegment=function(){

};
N.prototype.DrawTransform=function(){

};
Box2D.postDefs.push(function(){
Box2D.Dynamics.b2DebugDraw.e_shapeBit=1;
Box2D.Dynamics.b2DebugDraw.e_jointBit=2;
Box2D.Dynamics.b2DebugDraw.e_aabbBit=4;
Box2D.Dynamics.b2DebugDraw.e_pairBit=8;
Box2D.Dynamics.b2DebugDraw.e_centerOfMassBit=16;
Box2D.Dynamics.b2DebugDraw.e_controllerBit=32
});
ba.b2DestructionListener=function(){

};
ba.prototype.SayGoodbyeJoint=
function(){

};
ba.prototype.SayGoodbyeFixture=function(){

};
P.b2FilterData=function(){
this.categoryBits=1;
this.maskBits=65535;
this.groupIndex=0
};
P.prototype.Copy=function(){
var b=new P;
b.categoryBits=this.categoryBits;
b.maskBits=this.maskBits;
b.groupIndex=this.groupIndex;
return b
};
O.b2Fixture=function(){
this.m_filter=new P
};
O.prototype.GetType=function(){
return this.m_shape.GetType()
};
O.prototype.GetShape=function(){
return this.m_shape
};
O.prototype.SetSensor=function(b){
if(this.m_isSensor!=b&&(this.m_isSensor=
b,null!=this.m_body))for(b=this.m_body.GetContactList();
b;
){
var c=b.contact,d=c.GetFixtureA(),e=c.GetFixtureB();
if(d==this||e==this)c.SetSensor(d.IsSensor()||e.IsSensor());
b=b.next
}
};
O.prototype.IsSensor=function(){
return this.m_isSensor
};
O.prototype.SetFilterData=function(b){
this.m_filter=b.Copy();
if(!this.m_body)for(b=this.m_body.GetContactList();
b;
){
var c=b.contact,d=c.GetFixtureA(),e=c.GetFixtureB();
(d==this||e==this)&&c.FlagForFiltering();
b=b.next
}
};
O.prototype.GetFilterData=function(){
return this.m_filter.Copy()
};

O.prototype.GetBody=function(){
return this.m_body
};
O.prototype.GetNext=function(){
return this.m_next
};
O.prototype.GetUserData=function(){
return this.m_userData
};
O.prototype.SetUserData=function(b){
this.m_userData=b
};
O.prototype.TestPoint=function(b){
return this.m_shape.TestPoint(this.m_body.GetTransform(),b)
};
O.prototype.RayCast=function(b,c){
return this.m_shape.RayCast(b,c,this.m_body.GetTransform())
};
O.prototype.GetMassData=function(b){
void 0===b&&(b=null);
null==b&&(b=new l);
this.m_shape.ComputeMass(b,
this.m_density);
return b
};
O.prototype.SetDensity=function(b){
void 0===b&&(b=0);
this.m_density=b
};
O.prototype.GetDensity=function(){
return this.m_density
};
O.prototype.GetFriction=function(){
return this.m_friction
};
O.prototype.SetFriction=function(b){
void 0===b&&(b=0);
this.m_friction=b
};
O.prototype.GetRestitution=function(){
return this.m_restitution
};
O.prototype.SetRestitution=function(b){
void 0===b&&(b=0);
this.m_restitution=b
};
O.prototype.GetAABB=function(){
return this.m_aabb
};
O.prototype.b2Fixture=
function(){
this.m_aabb=new p;
this.m_shape=this.m_next=this.m_body=this.m_userData=null;
this.m_restitution=this.m_friction=this.m_density=0
};
O.prototype.Create=function(b,c,d){
this.m_userData=d.userData;
this.m_friction=d.friction;
this.m_restitution=d.restitution;
this.m_body=b;
this.m_next=null;
this.m_filter=d.filter.Copy();
this.m_isSensor=d.isSensor;
this.m_shape=d.shape.Copy();
this.m_density=d.density
};
O.prototype.Destroy=function(){
this.m_shape=null
};
O.prototype.CreateProxy=function(b,c){
this.m_shape.ComputeAABB(this.m_aabb,
c);
this.m_proxy=b.CreateProxy(this.m_aabb,this)
};
O.prototype.DestroyProxy=function(b){
null!=this.m_proxy&&(b.DestroyProxy(this.m_proxy),this.m_proxy=null)
};
O.prototype.Synchronize=function(c,d,e){
if(this.m_proxy){
var f=new p,g=new p;
this.m_shape.ComputeAABB(f,d);
this.m_shape.ComputeAABB(g,e);
this.m_aabb.Combine(f,g);
d=b.SubtractVV(e.position,d.position);
c.MoveProxy(this.m_proxy,this.m_aabb,d)
}
};
fa.b2FixtureDef=function(){
this.filter=new P
};
fa.prototype.b2FixtureDef=function(){
this.userData=this.shape=
null;
this.friction=0.2;
this.density=this.restitution=0;
this.filter.categoryBits=1;
this.filter.maskBits=65535;
this.filter.groupIndex=0;
this.isSensor=!1
};
Z.b2Island=function(){

};
Z.prototype.b2Island=function(){
this.m_bodies=new Vector;
this.m_contacts=new Vector;
this.m_joints=new Vector
};
Z.prototype.Initialize=function(b,c,d,e,f,g){
void 0===b&&(b=0);
void 0===c&&(c=0);
void 0===d&&(d=0);
var q=0;
this.m_bodyCapacity=b;
this.m_contactCapacity=c;
this.m_jointCapacity=d;
this.m_jointCount=this.m_contactCount=
this.m_bodyCount=0;
this.m_allocator=e;
this.m_listener=f;
this.m_contactSolver=g;
for(q=this.m_bodies.length;
q<b;
q++)this.m_bodies[q]=null;
for(q=this.m_contacts.length;
q<c;
q++)this.m_contacts[q]=null;
for(q=this.m_joints.length;
q<d;
q++)this.m_joints[q]=null
};
Z.prototype.Clear=function(){
this.m_jointCount=this.m_contactCount=this.m_bodyCount=0
};
Z.prototype.Solve=function(c,d,e){
for(var f=0,q=0,j,f=0;
f<this.m_bodyCount;
++f)q=this.m_bodies[f],q.GetType()==s.b2_dynamicBody&&(q.m_linearVelocity.x+=c.dt*(d.x+
q.m_invMass*q.m_force.x),q.m_linearVelocity.y+=c.dt*(d.y+q.m_invMass*q.m_force.y),q.m_angularVelocity+=c.dt*q.m_invI*q.m_torque,q.m_linearVelocity.Multiply(b.Clamp(1-c.dt*q.m_linearDamping,0,1)),q.m_angularVelocity*=b.Clamp(1-c.dt*q.m_angularDamping,0,1));
this.m_contactSolver.Initialize(c,this.m_contacts,this.m_contactCount,this.m_allocator);
d=this.m_contactSolver;
d.InitVelocityConstraints(c);
for(f=0;
f<this.m_jointCount;
++f)j=this.m_joints[f],j.InitVelocityConstraints(c);
for(f=0;
f<c.velocityIterations;
++f){
for(q=
0;
q<this.m_jointCount;
++q)j=this.m_joints[q],j.SolveVelocityConstraints(c);
d.SolveVelocityConstraints()
}for(f=0;
f<this.m_jointCount;
++f)j=this.m_joints[f],j.FinalizeVelocityConstraints();
d.FinalizeVelocityConstraints();
for(f=0;
f<this.m_bodyCount;
++f)if(q=this.m_bodies[f],q.GetType()!=s.b2_staticBody){
var l=c.dt*q.m_linearVelocity.x,C=c.dt*q.m_linearVelocity.y;
l*l+C*C>g.b2_maxTranslationSquared&&(q.m_linearVelocity.Normalize(),q.m_linearVelocity.x*=g.b2_maxTranslation*c.inv_dt,q.m_linearVelocity.y*=
g.b2_maxTranslation*c.inv_dt);
l=c.dt*q.m_angularVelocity;
l*l>g.b2_maxRotationSquared&&(q.m_angularVelocity=0>q.m_angularVelocity?-g.b2_maxRotation*c.inv_dt:g.b2_maxRotation*c.inv_dt);
q.m_sweep.c0.SetV(q.m_sweep.c);
q.m_sweep.a0=q.m_sweep.a;
q.m_sweep.c.x+=c.dt*q.m_linearVelocity.x;
q.m_sweep.c.y+=c.dt*q.m_linearVelocity.y;
q.m_sweep.a+=c.dt*q.m_angularVelocity;
q.SynchronizeTransform()
}for(f=0;
f<c.positionIterations;
++f){
l=d.SolvePositionConstraints(g.b2_contactBaumgarte);
C=!0;
for(q=0;
q<this.m_jointCount;
++q)j=
this.m_joints[q],j=j.SolvePositionConstraints(g.b2_contactBaumgarte),C=C&&j;
if(l&&C)break
}this.Report(d.m_constraints);
if(e){
e=Number.MAX_VALUE;
d=g.b2_linearSleepTolerance*g.b2_linearSleepTolerance;
l=g.b2_angularSleepTolerance*g.b2_angularSleepTolerance;
for(f=0;
f<this.m_bodyCount;
++f)q=this.m_bodies[f],q.GetType()!=s.b2_staticBody&&(0==(q.m_flags&s.e_allowSleepFlag)&&(e=q.m_sleepTime=0),0==(q.m_flags&s.e_allowSleepFlag)||q.m_angularVelocity*q.m_angularVelocity>l||b.Dot(q.m_linearVelocity,q.m_linearVelocity)>
d?e=q.m_sleepTime=0:(q.m_sleepTime+=c.dt,e=b.Min(e,q.m_sleepTime)));
if(e>=g.b2_timeToSleep)for(f=0;
f<this.m_bodyCount;
++f)q=this.m_bodies[f],q.SetAwake(!1)
}
};
Z.prototype.SolveTOI=function(b){
var c=0,d=0;
this.m_contactSolver.Initialize(b,this.m_contacts,this.m_contactCount,this.m_allocator);
for(var e=this.m_contactSolver,c=0;
c<this.m_jointCount;
++c)this.m_joints[c].InitVelocityConstraints(b);
for(c=0;
c<b.velocityIterations;
++c){
e.SolveVelocityConstraints();
for(d=0;
d<this.m_jointCount;
++d)this.m_joints[d].SolveVelocityConstraints(b)
}for(c=
0;
c<this.m_bodyCount;
++c)if(d=this.m_bodies[c],d.GetType()!=s.b2_staticBody){
var f=b.dt*d.m_linearVelocity.x,q=b.dt*d.m_linearVelocity.y;
f*f+q*q>g.b2_maxTranslationSquared&&(d.m_linearVelocity.Normalize(),d.m_linearVelocity.x*=g.b2_maxTranslation*b.inv_dt,d.m_linearVelocity.y*=g.b2_maxTranslation*b.inv_dt);
f=b.dt*d.m_angularVelocity;
f*f>g.b2_maxRotationSquared&&(d.m_angularVelocity=0>d.m_angularVelocity?-g.b2_maxRotation*b.inv_dt:g.b2_maxRotation*b.inv_dt);
d.m_sweep.c0.SetV(d.m_sweep.c);
d.m_sweep.a0=
d.m_sweep.a;
d.m_sweep.c.x+=b.dt*d.m_linearVelocity.x;
d.m_sweep.c.y+=b.dt*d.m_linearVelocity.y;
d.m_sweep.a+=b.dt*d.m_angularVelocity;
d.SynchronizeTransform()
}for(c=0;
c<b.positionIterations;
++c){
f=e.SolvePositionConstraints(0.75);
q=!0;
for(d=0;
d<this.m_jointCount;
++d)var j=this.m_joints[d].SolvePositionConstraints(g.b2_contactBaumgarte),q=q&&j;
if(f&&q)break
}this.Report(e.m_constraints)
};
Z.prototype.Report=function(b){
if(null!=this.m_listener)for(var c=0;
c<this.m_contactCount;
++c){
for(var d=this.m_contacts[c],
e=b[c],f=0;
f<e.pointCount;
++f)Z.s_impulse.normalImpulses[f]=e.points[f].normalImpulse,Z.s_impulse.tangentImpulses[f]=e.points[f].tangentImpulse;
this.m_listener.PostSolve(d,Z.s_impulse)
}
};
Z.prototype.AddBody=function(b){
b.m_islandIndex=this.m_bodyCount;
this.m_bodies[this.m_bodyCount++]=b
};
Z.prototype.AddContact=function(b){
this.m_contacts[this.m_contactCount++]=b
};
Z.prototype.AddJoint=function(b){
this.m_joints[this.m_jointCount++]=b
};
Box2D.postDefs.push(function(){
Box2D.Dynamics.b2Island.s_impulse=
new R
});
q.b2TimeStep=function(){

};
q.prototype.Set=function(b){
this.dt=b.dt;
this.inv_dt=b.inv_dt;
this.positionIterations=b.positionIterations;
this.velocityIterations=b.velocityIterations;
this.warmStarting=b.warmStarting
};
B.b2World=function(){
this.s_stack=new Vector;
this.m_contactManager=new Y;
this.m_contactSolver=new V;
this.m_island=new Z
};
B.prototype.b2World=function(b,c){
this.m_controllerList=this.m_jointList=this.m_contactList=this.m_bodyList=this.m_debugDraw=this.m_destructionListener=null;
this.m_controllerCount=
this.m_jointCount=this.m_contactCount=this.m_bodyCount=0;
B.m_warmStarting=!0;
B.m_continuousPhysics=!0;
this.m_allowSleep=c;
this.m_gravity=b;
this.m_inv_dt0=0;
this.m_contactManager.m_world=this;
this.m_groundBody=this.CreateBody(new J)
};
B.prototype.SetDestructionListener=function(b){
this.m_destructionListener=b
};
B.prototype.SetContactFilter=function(b){
this.m_contactManager.m_contactFilter=b
};
B.prototype.SetContactListener=function(b){
this.m_contactManager.m_contactListener=b
};
B.prototype.SetDebugDraw=
function(b){
this.m_debugDraw=b
};
B.prototype.SetBroadPhase=function(b){
var c=this.m_contactManager.m_broadPhase;
this.m_contactManager.m_broadPhase=b;
for(var d=this.m_bodyList;
d;
d=d.m_next)for(var e=d.m_fixtureList;
e;
e=e.m_next)e.m_proxy=b.CreateProxy(c.GetFatAABB(e.m_proxy),e)
};
B.prototype.Validate=function(){
this.m_contactManager.m_broadPhase.Validate()
};
B.prototype.GetProxyCount=function(){
return this.m_contactManager.m_broadPhase.GetProxyCount()
};
B.prototype.CreateBody=function(b){
if(!0==this.IsLocked())return null;

b=new s(b,this);
b.m_prev=null;
if(b.m_next=this.m_bodyList)this.m_bodyList.m_prev=b;
this.m_bodyList=b;
++this.m_bodyCount;
return b
};
B.prototype.DestroyBody=function(b){
if(!0!=this.IsLocked()){
for(var c=b.m_jointList;
c;
){
var d=c,c=c.next;
this.m_destructionListener&&this.m_destructionListener.SayGoodbyeJoint(d.joint);
this.DestroyJoint(d.joint)
}for(c=b.m_controllerList;
c;
)d=c,c=c.nextController,d.controller.RemoveBody(b);
for(c=b.m_contactList;
c;
)d=c,c=c.next,this.m_contactManager.Destroy(d.contact);
b.m_contactList=
null;
for(c=b.m_fixtureList;
c;
)d=c,c=c.m_next,this.m_destructionListener&&this.m_destructionListener.SayGoodbyeFixture(d),d.DestroyProxy(this.m_contactManager.m_broadPhase),d.Destroy();
b.m_fixtureList=null;
b.m_fixtureCount=0;
b.m_prev&&(b.m_prev.m_next=b.m_next);
b.m_next&&(b.m_next.m_prev=b.m_prev);
b==this.m_bodyList&&(this.m_bodyList=b.m_next);
--this.m_bodyCount
}
};
B.prototype.CreateJoint=function(b){
var c=ga.Create(b,null);
c.m_prev=null;
if(c.m_next=this.m_jointList)this.m_jointList.m_prev=c;
this.m_jointList=
c;
++this.m_jointCount;
c.m_edgeA.joint=c;
c.m_edgeA.other=c.m_bodyB;
c.m_edgeA.prev=null;
if(c.m_edgeA.next=c.m_bodyA.m_jointList)c.m_bodyA.m_jointList.prev=c.m_edgeA;
c.m_bodyA.m_jointList=c.m_edgeA;
c.m_edgeB.joint=c;
c.m_edgeB.other=c.m_bodyA;
c.m_edgeB.prev=null;
if(c.m_edgeB.next=c.m_bodyB.m_jointList)c.m_bodyB.m_jointList.prev=c.m_edgeB;
c.m_bodyB.m_jointList=c.m_edgeB;
var d=b.bodyA,e=b.bodyB;
if(!1==b.collideConnected)for(b=e.GetContactList();
b;
)b.other==d&&b.contact.FlagForFiltering(),b=b.next;
return c
};

B.prototype.DestroyJoint=function(b){
var c=b.m_collideConnected;
b.m_prev&&(b.m_prev.m_next=b.m_next);
b.m_next&&(b.m_next.m_prev=b.m_prev);
b==this.m_jointList&&(this.m_jointList=b.m_next);
var d=b.m_bodyA,e=b.m_bodyB;
d.SetAwake(!0);
e.SetAwake(!0);
b.m_edgeA.prev&&(b.m_edgeA.prev.next=b.m_edgeA.next);
b.m_edgeA.next&&(b.m_edgeA.next.prev=b.m_edgeA.prev);
b.m_edgeA==d.m_jointList&&(d.m_jointList=b.m_edgeA.next);
b.m_edgeA.prev=null;
b.m_edgeA.next=null;
b.m_edgeB.prev&&(b.m_edgeB.prev.next=b.m_edgeB.next);

b.m_edgeB.next&&(b.m_edgeB.next.prev=b.m_edgeB.prev);
b.m_edgeB==e.m_jointList&&(e.m_jointList=b.m_edgeB.next);
b.m_edgeB.prev=null;
b.m_edgeB.next=null;
ga.Destroy(b,null);
--this.m_jointCount;
if(!1==c)for(b=e.GetContactList();
b;
)b.other==d&&b.contact.FlagForFiltering(),b=b.next
};
B.prototype.AddController=function(b){
b.m_next=this.m_controllerList;
b.m_prev=null;
this.m_controllerList=b;
b.m_world=this;
this.m_controllerCount++;
return b
};
B.prototype.RemoveController=function(b){
b.m_prev&&(b.m_prev.m_next=
b.m_next);
b.m_next&&(b.m_next.m_prev=b.m_prev);
this.m_controllerList==b&&(this.m_controllerList=b.m_next);
this.m_controllerCount--
};
B.prototype.CreateController=function(b){
if(b.m_world!=this)throw Error("Controller can only be a member of one world");
b.m_next=this.m_controllerList;
b.m_prev=null;
this.m_controllerList&&(this.m_controllerList.m_prev=b);
this.m_controllerList=b;
++this.m_controllerCount;
b.m_world=this;
return b
};
B.prototype.DestroyController=function(b){
b.Clear();
b.m_next&&(b.m_next.m_prev=
b.m_prev);
b.m_prev&&(b.m_prev.m_next=b.m_next);
b==this.m_controllerList&&(this.m_controllerList=b.m_next);
--this.m_controllerCount
};
B.prototype.SetWarmStarting=function(b){
B.m_warmStarting=b
};
B.prototype.SetContinuousPhysics=function(b){
B.m_continuousPhysics=b
};
B.prototype.GetBodyCount=function(){
return this.m_bodyCount
};
B.prototype.GetJointCount=function(){
return this.m_jointCount
};
B.prototype.GetContactCount=function(){
return this.m_contactCount
};
B.prototype.SetGravity=function(b){
this.m_gravity=
b
};
B.prototype.GetGravity=function(){
return this.m_gravity
};
B.prototype.GetGroundBody=function(){
return this.m_groundBody
};
B.prototype.Step=function(b,c,d){
void 0===b&&(b=0);
void 0===c&&(c=0);
void 0===d&&(d=0);
this.m_flags&B.e_newFixture&&(this.m_contactManager.FindNewContacts(),this.m_flags&=~B.e_newFixture);
this.m_flags|=B.e_locked;
var e=B.s_timestep2;
e.dt=b;
e.velocityIterations=c;
e.positionIterations=d;
e.inv_dt=0<b?1/b:0;
e.dtRatio=this.m_inv_dt0*b;
e.warmStarting=B.m_warmStarting;
this.m_contactManager.Collide();

0<e.dt&&this.Solve(e);
B.m_continuousPhysics&&0<e.dt&&this.SolveTOI(e);
0<e.dt&&(this.m_inv_dt0=e.inv_dt);
this.m_flags&=~B.e_locked
};
B.prototype.ClearForces=function(){
for(var b=this.m_bodyList;
b;
b=b.m_next)b.m_force.SetZero(),b.m_torque=0
};
B.prototype.DrawDebugData=function(){
if(null!=this.m_debugDraw){
this.m_debugDraw.m_sprite.graphics.clear();
var b=this.m_debugDraw.GetFlags(),c,d,g;
new e;
new e;
new e;
var q;
new p;
new p;
new e;
new e;
new e;
new e;
var j=new f(0,0,0);
if(b&N.e_shapeBit)for(c=this.m_bodyList;
c;
c=
c.m_next){
q=c.m_xf;
for(d=c.GetFixtureList();
d;
d=d.m_next)g=d.GetShape(),!1==c.IsActive()?j.Set(0.5,0.5,0.3):c.GetType()==s.b2_staticBody?j.Set(0.5,0.9,0.5):c.GetType()==s.b2_kinematicBody?j.Set(0.5,0.5,0.9):!1==c.IsAwake()?j.Set(0.6,0.6,0.6):j.Set(0.9,0.7,0.7),this.DrawShape(g,q,j)
}if(b&N.e_jointBit)for(c=this.m_jointList;
c;
c=c.m_next)this.DrawJoint(c);
if(b&N.e_controllerBit)for(c=this.m_controllerList;
c;
c=c.m_next)c.Draw(this.m_debugDraw);
if(b&N.e_pairBit){
j.Set(0.3,0.9,0.9);
for(c=this.m_contactManager.m_contactList;
c;
c=
c.GetNext())g=c.GetFixtureA(),d=c.GetFixtureB(),g=g.GetAABB().GetCenter(),d=d.GetAABB().GetCenter(),this.m_debugDraw.DrawSegment(g,d,j)
}if(b&N.e_aabbBit){
g=this.m_contactManager.m_broadPhase;
q=[new e,new e,new e,new e];
for(c=this.m_bodyList;
c;
c=c.GetNext())if(!1!=c.IsActive())for(d=c.GetFixtureList();
d;
d=d.GetNext()){
var l=g.GetFatAABB(d.m_proxy);
q[0].Set(l.lowerBound.x,l.lowerBound.y);
q[1].Set(l.upperBound.x,l.lowerBound.y);
q[2].Set(l.upperBound.x,l.upperBound.y);
q[3].Set(l.lowerBound.x,l.upperBound.y);

this.m_debugDraw.DrawPolygon(q,4,j)
}
}if(b&N.e_centerOfMassBit)for(c=this.m_bodyList;
c;
c=c.m_next)q=B.s_xf,q.R=c.m_xf.R,q.position=c.GetWorldCenter(),this.m_debugDraw.DrawTransform(q)
}
};
B.prototype.QueryAABB=function(b,c){
var d=this.m_contactManager.m_broadPhase;
d.Query(function(c){
return b(d.GetUserData(c))
},c)
};
B.prototype.QueryShape=function(b,c,e){
void 0===e&&(e=null);
null==e&&(e=new d,e.SetIdentity());
var f=this.m_contactManager.m_broadPhase,g=new p;
c.ComputeAABB(g,e);
f.Query(function(d){
d=f.GetUserData(d)instanceof
O?f.GetUserData(d):null;
return F.TestOverlap(c,e,d.GetShape(),d.GetBody().GetTransform())?b(d):!0
},g)
};
B.prototype.QueryPoint=function(b,c){
var d=this.m_contactManager.m_broadPhase,e=new p;
e.lowerBound.Set(c.x-g.b2_linearSlop,c.y-g.b2_linearSlop);
e.upperBound.Set(c.x+g.b2_linearSlop,c.y+g.b2_linearSlop);
d.Query(function(e){
e=d.GetUserData(e)instanceof O?d.GetUserData(e):null;
return e.TestPoint(c)?b(e):!0
},e)
};
B.prototype.RayCast=function(b,c,d){
var f=this.m_contactManager.m_broadPhase,g=new A,q=new z(c,
d);
f.RayCast(function(q,j){
var l=f.GetUserData(j),l=l instanceof O?l:null;
if(l.RayCast(g,q)){
var B=g.fraction,I=new e((1-B)*c.x+B*d.x,(1-B)*c.y+B*d.y);
return b(l,I,g.normal,B)
}return q.maxFraction
},q)
};
B.prototype.RayCastOne=function(b,c){
var d;
this.RayCast(function(b,c,e,f){
void 0===f&&(f=0);
d=b;
return f
},b,c);
return d
};
B.prototype.RayCastAll=function(b,c){
var d=new Vector;
this.RayCast(function(b){
d[d.length]=b;
return 1
},b,c);
return d
};
B.prototype.GetBodyList=function(){
return this.m_bodyList
};
B.prototype.GetJointList=
function(){
return this.m_jointList
};
B.prototype.GetContactList=function(){
return this.m_contactList
};
B.prototype.IsLocked=function(){
return 0<(this.m_flags&B.e_locked)
};
B.prototype.Solve=function(b){
for(var c,d=this.m_controllerList;
d;
d=d.m_next)d.Step(b);
d=this.m_island;
d.Initialize(this.m_bodyCount,this.m_contactCount,this.m_jointCount,null,this.m_contactManager.m_contactListener,this.m_contactSolver);
for(c=this.m_bodyList;
c;
c=c.m_next)c.m_flags&=~s.e_islandFlag;
for(var e=this.m_contactList;
e;
e=
e.m_next)e.m_flags&=~G.e_islandFlag;
for(e=this.m_jointList;
e;
e=e.m_next)e.m_islandFlag=!1;
parseInt(this.m_bodyCount);
for(var e=this.s_stack,f=this.m_bodyList;
f;
f=f.m_next)if(!(f.m_flags&s.e_islandFlag)&&!(!1==f.IsAwake()||!1==f.IsActive())&&f.GetType()!=s.b2_staticBody){
d.Clear();
var g=0;
e[g++]=f;
for(f.m_flags|=s.e_islandFlag;
0<g;
)if(c=e[--g],d.AddBody(c),!1==c.IsAwake()&&c.SetAwake(!0),c.GetType()!=s.b2_staticBody){
for(var q,j=c.m_contactList;
j;
j=j.next)if(!(j.contact.m_flags&G.e_islandFlag)&&!(!0==
j.contact.IsSensor()||!1==j.contact.IsEnabled()||!1==j.contact.IsTouching()))d.AddContact(j.contact),j.contact.m_flags|=G.e_islandFlag,q=j.other,q.m_flags&s.e_islandFlag||(e[g++]=q,q.m_flags|=s.e_islandFlag);
for(c=c.m_jointList;
c;
c=c.next)!0!=c.joint.m_islandFlag&&(q=c.other,!1!=q.IsActive()&&(d.AddJoint(c.joint),c.joint.m_islandFlag=!0,q.m_flags&s.e_islandFlag||(e[g++]=q,q.m_flags|=s.e_islandFlag)))
}d.Solve(b,this.m_gravity,this.m_allowSleep);
for(g=0;
g<d.m_bodyCount;
++g)c=d.m_bodies[g],c.GetType()==
s.b2_staticBody&&(c.m_flags&=~s.e_islandFlag)
}for(g=0;
g<e.length&&e[g];
++g)e[g]=null;
for(c=this.m_bodyList;
c;
c=c.m_next)!1==c.IsAwake()||!1==c.IsActive()||c.GetType()!=s.b2_staticBody&&c.SynchronizeFixtures();
this.m_contactManager.FindNewContacts()
};
B.prototype.SolveTOI=function(b){
var c,d,e,f=this.m_island;
f.Initialize(this.m_bodyCount,g.b2_maxTOIContactsPerIsland,g.b2_maxTOIJointsPerIsland,null,this.m_contactManager.m_contactListener,this.m_contactSolver);
var q=B.s_queue;
for(c=this.m_bodyList;
c;
c=
c.m_next)c.m_flags&=~s.e_islandFlag,c.m_sweep.t0=0;
for(e=this.m_contactList;
e;
e=e.m_next)e.m_flags&=~(G.e_toiFlag|G.e_islandFlag);
for(e=this.m_jointList;
e;
e=e.m_next)e.m_islandFlag=!1;
for(;
){
var j=null,l=1;
for(e=this.m_contactList;
e;
e=e.m_next)if(!(!0==e.IsSensor()||!1==e.IsEnabled()||!1==e.IsContinuous())){
if(e.m_flags&G.e_toiFlag)c=e.m_toi;
else{
c=e.m_fixtureA;
d=e.m_fixtureB;
c=c.m_body;
d=d.m_body;
if((c.GetType()!=s.b2_dynamicBody||!1==c.IsAwake())&&(d.GetType()!=s.b2_dynamicBody||!1==d.IsAwake()))continue;

var I=c.m_sweep.t0;
c.m_sweep.t0<d.m_sweep.t0?(I=d.m_sweep.t0,c.m_sweep.Advance(I)):d.m_sweep.t0<c.m_sweep.t0&&(I=c.m_sweep.t0,d.m_sweep.Advance(I));
c=e.ComputeTOI(c.m_sweep,d.m_sweep);
g.b2Assert(0<=c&&1>=c);
0<c&&1>c&&(c=(1-c)*I+c,1<c&&(c=1));
e.m_toi=c;
e.m_flags|=G.e_toiFlag
}Number.MIN_VALUE<c&&c<l&&(j=e,l=c)
}if(null==j||1-100*Number.MIN_VALUE<l)break;
c=j.m_fixtureA;
d=j.m_fixtureB;
c=c.m_body;
d=d.m_body;
B.s_backupA.Set(c.m_sweep);
B.s_backupB.Set(d.m_sweep);
c.Advance(l);
d.Advance(l);
j.Update(this.m_contactManager.m_contactListener);

j.m_flags&=~G.e_toiFlag;
if(!0==j.IsSensor()||!1==j.IsEnabled())c.m_sweep.Set(B.s_backupA),d.m_sweep.Set(B.s_backupB),c.SynchronizeTransform(),d.SynchronizeTransform();
else if(!1!=j.IsTouching()){
c.GetType()!=s.b2_dynamicBody&&(c=d);
f.Clear();
j=e=0;
q[e+j++]=c;
for(c.m_flags|=s.e_islandFlag;
0<j;
)if(c=q[e++],--j,f.AddBody(c),!1==c.IsAwake()&&c.SetAwake(!0),c.GetType()==s.b2_dynamicBody){
for(d=c.m_contactList;
d&&f.m_contactCount!=f.m_contactCapacity;
d=d.next)if(!(d.contact.m_flags&G.e_islandFlag)&&!(!0==
d.contact.IsSensor()||!1==d.contact.IsEnabled()||!1==d.contact.IsTouching()))f.AddContact(d.contact),d.contact.m_flags|=G.e_islandFlag,I=d.other,I.m_flags&s.e_islandFlag||(I.GetType()!=s.b2_staticBody&&(I.Advance(l),I.SetAwake(!0)),q[e+j]=I,++j,I.m_flags|=s.e_islandFlag);
for(c=c.m_jointList;
c;
c=c.next)f.m_jointCount!=f.m_jointCapacity&&!0!=c.joint.m_islandFlag&&(I=c.other,!1!=I.IsActive()&&(f.AddJoint(c.joint),c.joint.m_islandFlag=!0,I.m_flags&s.e_islandFlag||(I.GetType()!=s.b2_staticBody&&(I.Advance(l),
I.SetAwake(!0)),q[e+j]=I,++j,I.m_flags|=s.e_islandFlag)))
}e=B.s_timestep;
e.warmStarting=!1;
e.dt=(1-l)*b.dt;
e.inv_dt=1/e.dt;
e.dtRatio=0;
e.velocityIterations=b.velocityIterations;
e.positionIterations=b.positionIterations;
f.SolveTOI(e);
for(l=l=0;
l<f.m_bodyCount;
++l)if(c=f.m_bodies[l],c.m_flags&=~s.e_islandFlag,!1!=c.IsAwake()&&c.GetType()==s.b2_dynamicBody){
c.SynchronizeFixtures();
for(d=c.m_contactList;
d;
d=d.next)d.contact.m_flags&=~G.e_toiFlag
}for(l=0;
l<f.m_contactCount;
++l)e=f.m_contacts[l],e.m_flags&=
~(G.e_toiFlag|G.e_islandFlag);
for(l=0;
l<f.m_jointCount;
++l)e=f.m_joints[l],e.m_islandFlag=!1;
this.m_contactManager.FindNewContacts()
}
}
};
B.prototype.DrawJoint=function(b){
var c=b.GetBodyA(),d=b.GetBodyB(),e=c.m_xf.position,f=d.m_xf.position,g=b.GetAnchorA(),q=b.GetAnchorB(),j=B.s_jointColor;
switch(b.m_type){
case ga.e_distanceJoint:this.m_debugDraw.DrawSegment(g,q,j);
break;
case ga.e_pulleyJoint:c=b instanceof X?b:null;
b=c.GetGroundAnchorA();
c=c.GetGroundAnchorB();
this.m_debugDraw.DrawSegment(b,g,j);

this.m_debugDraw.DrawSegment(c,q,j);
this.m_debugDraw.DrawSegment(b,c,j);
break;
case ga.e_mouseJoint:this.m_debugDraw.DrawSegment(g,q,j);
break;
default:c!=this.m_groundBody&&this.m_debugDraw.DrawSegment(e,g,j),this.m_debugDraw.DrawSegment(g,q,j),d!=this.m_groundBody&&this.m_debugDraw.DrawSegment(f,q,j)
}
};
B.prototype.DrawShape=function(c,d,e){
switch(c.m_type){
case F.e_circleShape:var f=c instanceof D?c:null;
this.m_debugDraw.DrawSolidCircle(b.MulX(d,f.m_p),f.m_radius,d.R.col1,e);
break;
case F.e_polygonShape:f=
c instanceof Q?c:null;
c=parseInt(f.GetVertexCount());
for(var g=f.GetVertices(),q=new Vector(c),f=0;
f<c;
++f)q[f]=b.MulX(d,g[f]);
this.m_debugDraw.DrawSolidPolygon(q,c,e);
break;
case F.e_edgeShape:f=c instanceof E?c:null,this.m_debugDraw.DrawSegment(b.MulX(d,f.GetVertex1()),b.MulX(d,f.GetVertex2()),e)
}
};
Box2D.postDefs.push(function(){
Box2D.Dynamics.b2World.s_timestep2=new q;
Box2D.Dynamics.b2World.s_xf=new d;
Box2D.Dynamics.b2World.s_backupA=new c;
Box2D.Dynamics.b2World.s_backupB=new c;
Box2D.Dynamics.b2World.s_timestep=
new q;
Box2D.Dynamics.b2World.s_queue=new Vector;
Box2D.Dynamics.b2World.s_jointColor=new f(0.5,0.8,0.8);
Box2D.Dynamics.b2World.e_newFixture=1;
Box2D.Dynamics.b2World.e_locked=2
})
})();

(function(){
var b=Box2D.Collision.Shapes.b2CircleShape,c=Box2D.Collision.Shapes.b2EdgeShape,d=Box2D.Collision.Shapes.b2PolygonShape,e=Box2D.Collision.Shapes.b2Shape,f=Box2D.Dynamics.Contacts.b2CircleContact,g=Box2D.Dynamics.Contacts.b2Contact,p=Box2D.Dynamics.Contacts.b2ContactConstraint,n=Box2D.Dynamics.Contacts.b2ContactConstraintPoint,j=Box2D.Dynamics.Contacts.b2ContactEdge,z=Box2D.Dynamics.Contacts.b2ContactFactory,A=Box2D.Dynamics.Contacts.b2ContactRegister,D=Box2D.Dynamics.Contacts.b2ContactResult,
E=Box2D.Dynamics.Contacts.b2ContactSolver,l=Box2D.Dynamics.Contacts.b2EdgeAndCircleContact,Q=Box2D.Dynamics.Contacts.b2NullContact,F=Box2D.Dynamics.Contacts.b2PolyAndCircleContact,s=Box2D.Dynamics.Contacts.b2PolyAndEdgeContact,J=Box2D.Dynamics.Contacts.b2PolygonContact,L=Box2D.Dynamics.Contacts.b2PositionSolverManifold,R=Box2D.Dynamics.b2Body,T=Box2D.Dynamics.b2TimeStep,Y=Box2D.Common.b2Settings,N=Box2D.Common.Math.b2Mat22,ba=Box2D.Common.Math.b2Math,P=Box2D.Common.Math.b2Vec2,O=Box2D.Collision.b2Collision,
fa=Box2D.Collision.b2ContactID,Z=Box2D.Collision.b2Manifold,q=Box2D.Collision.b2TimeOfImpact,B=Box2D.Collision.b2TOIInput,G=Box2D.Collision.b2WorldManifold;
Box2D.inherit(f,Box2D.Dynamics.Contacts.b2Contact);
f.prototype.__super=Box2D.Dynamics.Contacts.b2Contact.prototype;
f.b2CircleContact=function(){
Box2D.Dynamics.Contacts.b2Contact.b2Contact.apply(this,arguments)
};
f.Create=function(){
return new f
};
f.Destroy=function(){

};
f.prototype.Reset=function(b,c){
this.__super.Reset.call(this,b,c)
};
f.prototype.Evaluate=
function(){
var c=this.m_fixtureA.GetBody(),d=this.m_fixtureB.GetBody();
O.CollideCircles(this.m_manifold,this.m_fixtureA.GetShape()instanceof b?this.m_fixtureA.GetShape():null,c.m_xf,this.m_fixtureB.GetShape()instanceof b?this.m_fixtureB.GetShape():null,d.m_xf)
};
g.b2Contact=function(){
this.m_nodeA=new j;
this.m_nodeB=new j;
this.m_manifold=new Z;
this.m_oldManifold=new Z
};
g.prototype.GetManifold=function(){
return this.m_manifold
};
g.prototype.GetWorldManifold=function(b){
var c=this.m_fixtureA.GetBody(),
d=this.m_fixtureB.GetBody(),e=this.m_fixtureA.GetShape(),f=this.m_fixtureB.GetShape();
b.Initialize(this.m_manifold,c.GetTransform(),e.m_radius,d.GetTransform(),f.m_radius)
};
g.prototype.IsTouching=function(){
return(this.m_flags&g.e_touchingFlag)==g.e_touchingFlag
};
g.prototype.IsContinuous=function(){
return(this.m_flags&g.e_continuousFlag)==g.e_continuousFlag
};
g.prototype.SetSensor=function(b){
this.m_flags=b?this.m_flags|g.e_sensorFlag:this.m_flags&~g.e_sensorFlag
};
g.prototype.IsSensor=function(){
return(this.m_flags&
g.e_sensorFlag)==g.e_sensorFlag
};
g.prototype.SetEnabled=function(b){
this.m_flags=b?this.m_flags|g.e_enabledFlag:this.m_flags&~g.e_enabledFlag
};
g.prototype.IsEnabled=function(){
return(this.m_flags&g.e_enabledFlag)==g.e_enabledFlag
};
g.prototype.GetNext=function(){
return this.m_next
};
g.prototype.GetFixtureA=function(){
return this.m_fixtureA
};
g.prototype.GetFixtureB=function(){
return this.m_fixtureB
};
g.prototype.FlagForFiltering=function(){
this.m_flags|=g.e_filterFlag
};
g.prototype.b2Contact=function(){

};

g.prototype.Reset=function(b,c){
void 0===b&&(b=null);
void 0===c&&(c=null);
this.m_flags=g.e_enabledFlag;
if(!b||!c)this.m_fixtureB=this.m_fixtureA=null;
else{
if(b.IsSensor()||c.IsSensor())this.m_flags|=g.e_sensorFlag;
var d=b.GetBody(),e=c.GetBody();
if(d.GetType()!=R.b2_dynamicBody||d.IsBullet()||e.GetType()!=R.b2_dynamicBody||e.IsBullet())this.m_flags|=g.e_continuousFlag;
this.m_fixtureA=b;
this.m_fixtureB=c;
this.m_manifold.m_pointCount=0;
this.m_next=this.m_prev=null;
this.m_nodeA.contact=null;
this.m_nodeA.prev=
null;
this.m_nodeA.next=null;
this.m_nodeA.other=null;
this.m_nodeB.contact=null;
this.m_nodeB.prev=null;
this.m_nodeB.next=null;
this.m_nodeB.other=null
}
};
g.prototype.Update=function(b){
var c=this.m_oldManifold;
this.m_oldManifold=this.m_manifold;
this.m_manifold=c;
this.m_flags|=g.e_enabledFlag;
var d=!1,c=(this.m_flags&g.e_touchingFlag)==g.e_touchingFlag,f=this.m_fixtureA.m_body,q=this.m_fixtureB.m_body,j=this.m_fixtureA.m_aabb.TestOverlap(this.m_fixtureB.m_aabb);
if(this.m_flags&g.e_sensorFlag)j&&(d=this.m_fixtureA.GetShape(),
j=this.m_fixtureB.GetShape(),f=f.GetTransform(),q=q.GetTransform(),d=e.TestOverlap(d,f,j,q)),this.m_manifold.m_pointCount=0;
else{
this.m_flags=f.GetType()!=R.b2_dynamicBody||f.IsBullet()||q.GetType()!=R.b2_dynamicBody||q.IsBullet()?this.m_flags|g.e_continuousFlag:this.m_flags&~g.e_continuousFlag;
if(j){
this.Evaluate();
d=0<this.m_manifold.m_pointCount;
for(j=0;
j<this.m_manifold.m_pointCount;
++j){
var l=this.m_manifold.m_points[j];
l.m_normalImpulse=0;
l.m_tangentImpulse=0;
for(var B=l.m_id,n=0;
n<this.m_oldManifold.m_pointCount;
++n){
var G=
this.m_oldManifold.m_points[n];
if(G.m_id.key==B.key){
l.m_normalImpulse=G.m_normalImpulse;
l.m_tangentImpulse=G.m_tangentImpulse;
break
}
}
}
}else this.m_manifold.m_pointCount=0;
d!=c&&(f.SetAwake(!0),q.SetAwake(!0))
}this.m_flags=d?this.m_flags|g.e_touchingFlag:this.m_flags&~g.e_touchingFlag;
!1==c&&!0==d&&b.BeginContact(this);
!0==c&&!1==d&&b.EndContact(this);
0==(this.m_flags&g.e_sensorFlag)&&b.PreSolve(this,this.m_oldManifold)
};
g.prototype.Evaluate=function(){

};
g.prototype.ComputeTOI=function(b,c){
g.s_input.proxyA.Set(this.m_fixtureA.GetShape());

g.s_input.proxyB.Set(this.m_fixtureB.GetShape());
g.s_input.sweepA=b;
g.s_input.sweepB=c;
g.s_input.tolerance=Y.b2_linearSlop;
return q.TimeOfImpact(g.s_input)
};
Box2D.postDefs.push(function(){
Box2D.Dynamics.Contacts.b2Contact.e_sensorFlag=1;
Box2D.Dynamics.Contacts.b2Contact.e_continuousFlag=2;
Box2D.Dynamics.Contacts.b2Contact.e_islandFlag=4;
Box2D.Dynamics.Contacts.b2Contact.e_toiFlag=8;
Box2D.Dynamics.Contacts.b2Contact.e_touchingFlag=16;
Box2D.Dynamics.Contacts.b2Contact.e_enabledFlag=32;
Box2D.Dynamics.Contacts.b2Contact.e_filterFlag=
64;
Box2D.Dynamics.Contacts.b2Contact.s_input=new B
});
p.b2ContactConstraint=function(){
this.localPlaneNormal=new P;
this.localPoint=new P;
this.normal=new P;
this.normalMass=new N;
this.K=new N
};
p.prototype.b2ContactConstraint=function(){
this.points=new Vector(Y.b2_maxManifoldPoints);
for(var b=0;
b<Y.b2_maxManifoldPoints;
b++)this.points[b]=new n
};
n.b2ContactConstraintPoint=function(){
this.localPoint=new P;
this.rA=new P;
this.rB=new P
};
j.b2ContactEdge=function(){

};
z.b2ContactFactory=function(){

};
z.prototype.b2ContactFactory=
function(b){
this.m_allocator=b;
this.InitializeRegisters()
};
z.prototype.AddType=function(b,c,d,e){
void 0===d&&(d=0);
void 0===e&&(e=0);
this.m_registers[d][e].createFcn=b;
this.m_registers[d][e].destroyFcn=c;
this.m_registers[d][e].primary=!0;
d!=e&&(this.m_registers[e][d].createFcn=b,this.m_registers[e][d].destroyFcn=c,this.m_registers[e][d].primary=!1)
};
z.prototype.InitializeRegisters=function(){
this.m_registers=new Vector(e.e_shapeTypeCount);
for(var b=0;
b<e.e_shapeTypeCount;
b++){
this.m_registers[b]=
new Vector(e.e_shapeTypeCount);
for(var c=0;
c<e.e_shapeTypeCount;
c++)this.m_registers[b][c]=new A
}this.AddType(f.Create,f.Destroy,e.e_circleShape,e.e_circleShape);
this.AddType(F.Create,F.Destroy,e.e_polygonShape,e.e_circleShape);
this.AddType(J.Create,J.Destroy,e.e_polygonShape,e.e_polygonShape);
this.AddType(l.Create,l.Destroy,e.e_edgeShape,e.e_circleShape);
this.AddType(s.Create,s.Destroy,e.e_polygonShape,e.e_edgeShape)
};
z.prototype.Create=function(b,c){
var d=parseInt(b.GetType()),e=parseInt(c.GetType()),
d=this.m_registers[d][e];
if(d.pool)return e=d.pool,d.pool=e.m_next,d.poolCount--,e.Reset(b,c),e;
e=d.createFcn;
return null!=e?(d.primary?(e=e(this.m_allocator),e.Reset(b,c)):(e=e(this.m_allocator),e.Reset(c,b)),e):null
};
z.prototype.Destroy=function(b){
0<b.m_manifold.m_pointCount&&(b.m_fixtureA.m_body.SetAwake(!0),b.m_fixtureB.m_body.SetAwake(!0));
var c=parseInt(b.m_fixtureA.GetType()),d=parseInt(b.m_fixtureB.GetType()),c=this.m_registers[c][d];
c.poolCount++;
b.m_next=c.pool;
c.pool=b;
c=c.destroyFcn;

c(b,this.m_allocator)
};
A.b2ContactRegister=function(){

};
D.b2ContactResult=function(){
this.position=new P;
this.normal=new P;
this.id=new fa
};
E.b2ContactSolver=function(){
this.m_step=new T;
this.m_constraints=new Vector
};
E.prototype.b2ContactSolver=function(){

};
E.prototype.Initialize=function(b,c,d,e){
void 0===d&&(d=0);
var f;
this.m_step.Set(b);
this.m_allocator=e;
for(this.m_constraintCount=d;
this.m_constraints.length<this.m_constraintCount;
)this.m_constraints[this.m_constraints.length]=new p;
for(b=0;
b<
d;
++b){
f=c[b];
e=f.m_fixtureA;
var g=f.m_fixtureB,q=e.m_shape.m_radius,j=g.m_shape.m_radius,l=e.m_body,B=g.m_body,n=f.GetManifold(),C=Y.b2MixFriction(e.GetFriction(),g.GetFriction()),G=Y.b2MixRestitution(e.GetRestitution(),g.GetRestitution()),U=l.m_linearVelocity.x,s=l.m_linearVelocity.y,M=B.m_linearVelocity.x,K=B.m_linearVelocity.y,z=l.m_angularVelocity,A=B.m_angularVelocity;
Y.b2Assert(0<n.m_pointCount);
E.s_worldManifold.Initialize(n,l.m_xf,q,B.m_xf,j);
g=E.s_worldManifold.m_normal.x;
f=E.s_worldManifold.m_normal.y;

e=this.m_constraints[b];
e.bodyA=l;
e.bodyB=B;
e.manifold=n;
e.normal.x=g;
e.normal.y=f;
e.pointCount=n.m_pointCount;
e.friction=C;
e.restitution=G;
e.localPlaneNormal.x=n.m_localPlaneNormal.x;
e.localPlaneNormal.y=n.m_localPlaneNormal.y;
e.localPoint.x=n.m_localPoint.x;
e.localPoint.y=n.m_localPoint.y;
e.radius=q+j;
e.type=n.m_type;
for(q=0;
q<e.pointCount;
++q){
C=n.m_points[q];
j=e.points[q];
j.normalImpulse=C.m_normalImpulse;
j.tangentImpulse=C.m_tangentImpulse;
j.localPoint.SetV(C.m_localPoint);
var C=j.rA.x=E.s_worldManifold.m_points[q].x-
l.m_sweep.c.x,G=j.rA.y=E.s_worldManifold.m_points[q].y-l.m_sweep.c.y,D=j.rB.x=E.s_worldManifold.m_points[q].x-B.m_sweep.c.x,F=j.rB.y=E.s_worldManifold.m_points[q].y-B.m_sweep.c.y,J=C*f-G*g,L=D*f-F*g,J=J*J,L=L*L;
j.normalMass=1/(l.m_invMass+B.m_invMass+l.m_invI*J+B.m_invI*L);
var Q=l.m_mass*l.m_invMass+B.m_mass*B.m_invMass,Q=Q+(l.m_mass*l.m_invI*J+B.m_mass*B.m_invI*L);
j.equalizedMass=1/Q;
L=f;
Q=-g;
J=C*Q-G*L;
L=D*Q-F*L;
J*=J;
L*=L;
j.tangentMass=1/(l.m_invMass+B.m_invMass+l.m_invI*J+B.m_invI*L);
j.velocityBias=
0;
C=e.normal.x*(M+-A*F-U- -z*G)+e.normal.y*(K+A*D-s-z*C);
C<-Y.b2_velocityThreshold&&(j.velocityBias+=-e.restitution*C)
}2==e.pointCount&&(K=e.points[0],M=e.points[1],n=l.m_invMass,l=l.m_invI,U=B.m_invMass,B=B.m_invI,s=K.rA.x*f-K.rA.y*g,K=K.rB.x*f-K.rB.y*g,z=M.rA.x*f-M.rA.y*g,M=M.rB.x*f-M.rB.y*g,g=n+U+l*s*s+B*K*K,f=n+U+l*z*z+B*M*M,B=n+U+l*s*z+B*K*M,g*g<100*(g*f-B*B)?(e.K.col1.Set(g,B),e.K.col2.Set(B,f),e.K.GetInverse(e.normalMass)):e.pointCount=1)
}
};
E.prototype.InitVelocityConstraints=function(b){
for(var c=
0;
c<this.m_constraintCount;
++c){
var d=this.m_constraints[c],e=d.bodyA,f=d.bodyB,g=e.m_invMass,q=e.m_invI,j=f.m_invMass,l=f.m_invI,B=d.normal.x,n=d.normal.y,C=n,G=-B,p=0,s=0;
if(b.warmStarting){
s=d.pointCount;
for(p=0;
p<s;
++p){
var M=d.points[p];
M.normalImpulse*=b.dtRatio;
M.tangentImpulse*=b.dtRatio;
var K=M.normalImpulse*B+M.tangentImpulse*C,z=M.normalImpulse*n+M.tangentImpulse*G;
e.m_angularVelocity-=q*(M.rA.x*z-M.rA.y*K);
e.m_linearVelocity.x-=g*K;
e.m_linearVelocity.y-=g*z;
f.m_angularVelocity+=l*(M.rB.x*
z-M.rB.y*K);
f.m_linearVelocity.x+=j*K;
f.m_linearVelocity.y+=j*z
}
}else{
s=d.pointCount;
for(p=0;
p<s;
++p)e=d.points[p],e.normalImpulse=0,e.tangentImpulse=0
}
}
};
E.prototype.SolveVelocityConstraints=function(){
for(var b=0,c,d=0,e=0,f=0,g=0,q=0,j=0,l=0,B,n=0;
n<this.m_constraintCount;
++n){
var f=this.m_constraints[n],C=f.bodyA,G=f.bodyB,p=C.m_angularVelocity,s=G.m_angularVelocity,M=C.m_linearVelocity,K=G.m_linearVelocity,z=C.m_invMass,A=C.m_invI,D=G.m_invMass,E=G.m_invI,j=f.normal.x,F=l=f.normal.y;
B=-j;
q=f.friction;

for(b=0;
b<f.pointCount;
b++)c=f.points[b],d=K.x-s*c.rB.y-M.x+p*c.rA.y,e=K.y+s*c.rB.x-M.y-p*c.rA.x,d=d*F+e*B,d=c.tangentMass*-d,e=q*c.normalImpulse,e=ba.Clamp(c.tangentImpulse+d,-e,e),d=e-c.tangentImpulse,g=d*F,d*=B,M.x-=z*g,M.y-=z*d,p-=A*(c.rA.x*d-c.rA.y*g),K.x+=D*g,K.y+=D*d,s+=E*(c.rB.x*d-c.rB.y*g),c.tangentImpulse=e;
parseInt(f.pointCount);
if(1==f.pointCount)c=f.points[0],d=K.x+-s*c.rB.y-M.x- -p*c.rA.y,e=K.y+s*c.rB.x-M.y-p*c.rA.x,f=d*j+e*l,d=-c.normalMass*(f-c.velocityBias),e=c.normalImpulse+d,e=
0<e?e:0,d=e-c.normalImpulse,g=d*j,d*=l,M.x-=z*g,M.y-=z*d,p-=A*(c.rA.x*d-c.rA.y*g),K.x+=D*g,K.y+=D*d,s+=E*(c.rB.x*d-c.rB.y*g),c.normalImpulse=e;
else{
c=f.points[0];
var b=f.points[1],d=c.normalImpulse,q=b.normalImpulse,J=(K.x-s*c.rB.y-M.x+p*c.rA.y)*j+(K.y+s*c.rB.x-M.y-p*c.rA.x)*l,L=(K.x-s*b.rB.y-M.x+p*b.rA.y)*j+(K.y+s*b.rB.x-M.y-p*b.rA.x)*l,e=J-c.velocityBias,g=L-b.velocityBias;
B=f.K;
e-=B.col1.x*d+B.col2.x*q;
for(g-=B.col1.y*d+B.col2.y*q;
){
B=f.normalMass;
F=-(B.col1.x*e+B.col2.x*g);
B=-(B.col1.y*e+B.col2.y*
g);
if(0<=F&&0<=B){
d=F-d;
q=B-q;
f=d*j;
d*=l;
j*=q;
l*=q;
M.x-=z*(f+j);
M.y-=z*(d+l);
p-=A*(c.rA.x*d-c.rA.y*f+b.rA.x*l-b.rA.y*j);
K.x+=D*(f+j);
K.y+=D*(d+l);
s+=E*(c.rB.x*d-c.rB.y*f+b.rB.x*l-b.rB.y*j);
c.normalImpulse=F;
b.normalImpulse=B;
break
}F=-c.normalMass*e;
B=0;
L=f.K.col1.y*F+g;
if(0<=F&&0<=L){
d=F-d;
q=B-q;
f=d*j;
d*=l;
j*=q;
l*=q;
M.x-=z*(f+j);
M.y-=z*(d+l);
p-=A*(c.rA.x*d-c.rA.y*f+b.rA.x*l-b.rA.y*j);
K.x+=D*(f+j);
K.y+=D*(d+l);
s+=E*(c.rB.x*d-c.rB.y*f+b.rB.x*l-b.rB.y*j);
c.normalImpulse=F;
b.normalImpulse=B;
break
}F=0;

B=-b.normalMass*g;
J=f.K.col2.x*B+e;
if(0<=B&&0<=J){
d=F-d;
q=B-q;
f=d*j;
d*=l;
j*=q;
l*=q;
M.x-=z*(f+j);
M.y-=z*(d+l);
p-=A*(c.rA.x*d-c.rA.y*f+b.rA.x*l-b.rA.y*j);
K.x+=D*(f+j);
K.y+=D*(d+l);
s+=E*(c.rB.x*d-c.rB.y*f+b.rB.x*l-b.rB.y*j);
c.normalImpulse=F;
b.normalImpulse=B;
break
}B=F=0;
J=e;
L=g;
if(0<=J&&0<=L){
d=F-d;
q=B-q;
f=d*j;
d*=l;
j*=q;
l*=q;
M.x-=z*(f+j);
M.y-=z*(d+l);
p-=A*(c.rA.x*d-c.rA.y*f+b.rA.x*l-b.rA.y*j);
K.x+=D*(f+j);
K.y+=D*(d+l);
s+=E*(c.rB.x*d-c.rB.y*f+b.rB.x*l-b.rB.y*j);
c.normalImpulse=F;
b.normalImpulse=B;
break
}break
}
}C.m_angularVelocity=
p;
G.m_angularVelocity=s
}
};
E.prototype.FinalizeVelocityConstraints=function(){
for(var b=0;
b<this.m_constraintCount;
++b)for(var c=this.m_constraints[b],d=c.manifold,e=0;
e<c.pointCount;
++e){
var f=d.m_points[e],g=c.points[e];
f.m_normalImpulse=g.normalImpulse;
f.m_tangentImpulse=g.tangentImpulse
}
};
E.prototype.SolvePositionConstraints=function(b){
void 0===b&&(b=0);
for(var c=0,d=0;
d<this.m_constraintCount;
d++){
var e=this.m_constraints[d],f=e.bodyA,g=e.bodyB,q=f.m_mass*f.m_invMass,j=f.m_mass*f.m_invI,l=g.m_mass*
g.m_invMass,B=g.m_mass*g.m_invI;
E.s_psm.Initialize(e);
for(var n=E.s_psm.m_normal,C=0;
C<e.pointCount;
C++){
var G=e.points[C],p=E.s_psm.m_points[C],s=E.s_psm.m_separations[C],M=p.x-f.m_sweep.c.x,K=p.y-f.m_sweep.c.y,z=p.x-g.m_sweep.c.x,p=p.y-g.m_sweep.c.y,c=c<s?c:s,s=ba.Clamp(b*(s+Y.b2_linearSlop),-Y.b2_maxLinearCorrection,0),s=-G.equalizedMass*s,G=s*n.x,s=s*n.y;
f.m_sweep.c.x-=q*G;
f.m_sweep.c.y-=q*s;
f.m_sweep.a-=j*(M*s-K*G);
f.SynchronizeTransform();
g.m_sweep.c.x+=l*G;
g.m_sweep.c.y+=l*s;
g.m_sweep.a+=B*
(z*s-p*G);
g.SynchronizeTransform()
}
}return c>-1.5*Y.b2_linearSlop
};
Box2D.postDefs.push(function(){
Box2D.Dynamics.Contacts.b2ContactSolver.s_worldManifold=new G;
Box2D.Dynamics.Contacts.b2ContactSolver.s_psm=new L
});
Box2D.inherit(l,Box2D.Dynamics.Contacts.b2Contact);
l.prototype.__super=Box2D.Dynamics.Contacts.b2Contact.prototype;
l.b2EdgeAndCircleContact=function(){
Box2D.Dynamics.Contacts.b2Contact.b2Contact.apply(this,arguments)
};
l.Create=function(){
return new l
};
l.Destroy=function(){

};
l.prototype.Reset=
function(b,c){
this.__super.Reset.call(this,b,c)
};
l.prototype.Evaluate=function(){
var d=this.m_fixtureA.GetBody(),e=this.m_fixtureB.GetBody();
this.b2CollideEdgeAndCircle(this.m_manifold,this.m_fixtureA.GetShape()instanceof c?this.m_fixtureA.GetShape():null,d.m_xf,this.m_fixtureB.GetShape()instanceof b?this.m_fixtureB.GetShape():null,e.m_xf)
};
l.prototype.b2CollideEdgeAndCircle=function(){

};
Box2D.inherit(Q,Box2D.Dynamics.Contacts.b2Contact);
Q.prototype.__super=Box2D.Dynamics.Contacts.b2Contact.prototype;

Q.b2NullContact=function(){
Box2D.Dynamics.Contacts.b2Contact.b2Contact.apply(this,arguments)
};
Q.prototype.b2NullContact=function(){
this.__super.b2Contact.call(this)
};
Q.prototype.Evaluate=function(){

};
Box2D.inherit(F,Box2D.Dynamics.Contacts.b2Contact);
F.prototype.__super=Box2D.Dynamics.Contacts.b2Contact.prototype;
F.b2PolyAndCircleContact=function(){
Box2D.Dynamics.Contacts.b2Contact.b2Contact.apply(this,arguments)
};
F.Create=function(){
return new F
};
F.Destroy=function(){

};
F.prototype.Reset=function(b,
c){
this.__super.Reset.call(this,b,c);
Y.b2Assert(b.GetType()==e.e_polygonShape);
Y.b2Assert(c.GetType()==e.e_circleShape)
};
F.prototype.Evaluate=function(){
var c=this.m_fixtureA.m_body,e=this.m_fixtureB.m_body;
O.CollidePolygonAndCircle(this.m_manifold,this.m_fixtureA.GetShape()instanceof d?this.m_fixtureA.GetShape():null,c.m_xf,this.m_fixtureB.GetShape()instanceof b?this.m_fixtureB.GetShape():null,e.m_xf)
};
Box2D.inherit(s,Box2D.Dynamics.Contacts.b2Contact);
s.prototype.__super=Box2D.Dynamics.Contacts.b2Contact.prototype;

s.b2PolyAndEdgeContact=function(){
Box2D.Dynamics.Contacts.b2Contact.b2Contact.apply(this,arguments)
};
s.Create=function(){
return new s
};
s.Destroy=function(){

};
s.prototype.Reset=function(b,c){
this.__super.Reset.call(this,b,c);
Y.b2Assert(b.GetType()==e.e_polygonShape);
Y.b2Assert(c.GetType()==e.e_edgeShape)
};
s.prototype.Evaluate=function(){
var b=this.m_fixtureA.GetBody(),e=this.m_fixtureB.GetBody();
this.b2CollidePolyAndEdge(this.m_manifold,this.m_fixtureA.GetShape()instanceof d?this.m_fixtureA.GetShape():
null,b.m_xf,this.m_fixtureB.GetShape()instanceof c?this.m_fixtureB.GetShape():null,e.m_xf)
};
s.prototype.b2CollidePolyAndEdge=function(){

};
Box2D.inherit(J,Box2D.Dynamics.Contacts.b2Contact);
J.prototype.__super=Box2D.Dynamics.Contacts.b2Contact.prototype;
J.b2PolygonContact=function(){
Box2D.Dynamics.Contacts.b2Contact.b2Contact.apply(this,arguments)
};
J.Create=function(){
return new J
};
J.Destroy=function(){

};
J.prototype.Reset=function(b,c){
this.__super.Reset.call(this,b,c)
};
J.prototype.Evaluate=function(){
var b=
this.m_fixtureA.GetBody(),c=this.m_fixtureB.GetBody();
O.CollidePolygons(this.m_manifold,this.m_fixtureA.GetShape()instanceof d?this.m_fixtureA.GetShape():null,b.m_xf,this.m_fixtureB.GetShape()instanceof d?this.m_fixtureB.GetShape():null,c.m_xf)
};
L.b2PositionSolverManifold=function(){

};
L.prototype.b2PositionSolverManifold=function(){
this.m_normal=new P;
this.m_separations=new Vector_a2j_Number(Y.b2_maxManifoldPoints);
this.m_points=new Vector(Y.b2_maxManifoldPoints);
for(var b=0;
b<Y.b2_maxManifoldPoints;
b++)this.m_points[b]=
new P
};
L.prototype.Initialize=function(b){
Y.b2Assert(0<b.pointCount);
var c=0,d=0,e=0,f,g=0,q=0;
switch(b.type){
case Z.e_circles:f=b.bodyA.m_xf.R;
e=b.localPoint;
c=b.bodyA.m_xf.position.x+(f.col1.x*e.x+f.col2.x*e.y);
d=b.bodyA.m_xf.position.y+(f.col1.y*e.x+f.col2.y*e.y);
f=b.bodyB.m_xf.R;
e=b.points[0].localPoint;
g=b.bodyB.m_xf.position.x+(f.col1.x*e.x+f.col2.x*e.y);
f=b.bodyB.m_xf.position.y+(f.col1.y*e.x+f.col2.y*e.y);
var e=g-c,q=f-d,j=e*e+q*q;
j>Number.MIN_VALUE*Number.MIN_VALUE?(j=Math.sqrt(j),this.m_normal.x=
e/j,this.m_normal.y=q/j):(this.m_normal.x=1,this.m_normal.y=0);
this.m_points[0].x=0.5*(c+g);
this.m_points[0].y=0.5*(d+f);
this.m_separations[0]=e*this.m_normal.x+q*this.m_normal.y-b.radius;
break;
case Z.e_faceA:f=b.bodyA.m_xf.R;
e=b.localPlaneNormal;
this.m_normal.x=f.col1.x*e.x+f.col2.x*e.y;
this.m_normal.y=f.col1.y*e.x+f.col2.y*e.y;
f=b.bodyA.m_xf.R;
e=b.localPoint;
g=b.bodyA.m_xf.position.x+(f.col1.x*e.x+f.col2.x*e.y);
q=b.bodyA.m_xf.position.y+(f.col1.y*e.x+f.col2.y*e.y);
f=b.bodyB.m_xf.R;
for(c=0;
c<b.pointCount;
++c)e=
b.points[c].localPoint,d=b.bodyB.m_xf.position.x+(f.col1.x*e.x+f.col2.x*e.y),e=b.bodyB.m_xf.position.y+(f.col1.y*e.x+f.col2.y*e.y),this.m_separations[c]=(d-g)*this.m_normal.x+(e-q)*this.m_normal.y-b.radius,this.m_points[c].x=d,this.m_points[c].y=e;
break;
case Z.e_faceB:f=b.bodyB.m_xf.R;
e=b.localPlaneNormal;
this.m_normal.x=f.col1.x*e.x+f.col2.x*e.y;
this.m_normal.y=f.col1.y*e.x+f.col2.y*e.y;
f=b.bodyB.m_xf.R;
e=b.localPoint;
g=b.bodyB.m_xf.position.x+(f.col1.x*e.x+f.col2.x*e.y);
q=b.bodyB.m_xf.position.y+
(f.col1.y*e.x+f.col2.y*e.y);
f=b.bodyA.m_xf.R;
for(c=0;
c<b.pointCount;
++c)e=b.points[c].localPoint,d=b.bodyA.m_xf.position.x+(f.col1.x*e.x+f.col2.x*e.y),e=b.bodyA.m_xf.position.y+(f.col1.y*e.x+f.col2.y*e.y),this.m_separations[c]=(d-g)*this.m_normal.x+(e-q)*this.m_normal.y-b.radius,this.m_points[c].Set(d,e);
this.m_normal.x*=-1;
this.m_normal.y*=-1
}
};
Box2D.postDefs.push(function(){
Box2D.Dynamics.Contacts.b2PositionSolverManifold.circlePointA=new P;
Box2D.Dynamics.Contacts.b2PositionSolverManifold.circlePointB=
new P
})
})();

(function(){
var b=Box2D.Common.Math.b2Mat22,c=Box2D.Common.Math.b2Math,d=Box2D.Common.Math.b2Vec2,e=Box2D.Common.b2Color,f=Box2D.Dynamics.Controllers.b2BuoyancyController,g=Box2D.Dynamics.Controllers.b2ConstantAccelController,p=Box2D.Dynamics.Controllers.b2ConstantForceController,n=Box2D.Dynamics.Controllers.b2Controller,j=Box2D.Dynamics.Controllers.b2ControllerEdge,z=Box2D.Dynamics.Controllers.b2GravityController,A=Box2D.Dynamics.Controllers.b2TensorDampingController;
Box2D.inherit(f,Box2D.Dynamics.Controllers.b2Controller);

f.prototype.__super=Box2D.Dynamics.Controllers.b2Controller.prototype;
f.b2BuoyancyController=function(){
Box2D.Dynamics.Controllers.b2Controller.b2Controller.apply(this,arguments);
this.normal=new d(0,-1);
this.density=this.offset=0;
this.velocity=new d(0,0);
this.linearDrag=2;
this.angularDrag=1;
this.useDensity=!1;
this.useWorldGravity=!0;
this.gravity=null
};
f.prototype.Step=function(){
if(this.m_bodyList){
this.useWorldGravity&&(this.gravity=this.GetWorld().GetGravity().Copy());
for(var b=this.m_bodyList;
b;
b=
b.nextBody){
var c=b.body;
if(!1!=c.IsAwake()){
for(var e=new d,f=new d,g=0,j=0,n=c.GetFixtureList();
n;
n=n.GetNext()){
var p=new d,z=n.GetShape().ComputeSubmergedArea(this.normal,this.offset,c.GetTransform(),p),g=g+z;
e.x+=z*p.x;
e.y+=z*p.y;
var A=0,A=1,j=j+z*A;
f.x+=z*p.x*A;
f.y+=z*p.y*A
}e.x/=g;
e.y/=g;
f.x/=j;
f.y/=j;
g<Number.MIN_VALUE||(j=this.gravity.GetNegative(),j.Multiply(this.density*g),c.ApplyForce(j,f),f=c.GetLinearVelocityFromWorldPoint(e),f.Subtract(this.velocity),f.Multiply(-this.linearDrag*g),c.ApplyForce(f,
e),c.ApplyTorque(-c.GetInertia()/c.GetMass()*g*c.GetAngularVelocity()*this.angularDrag))
}
}
}
};
f.prototype.Draw=function(b){
var c=new d,f=new d;
c.x=this.normal.x*this.offset+1E3*this.normal.y;
c.y=this.normal.y*this.offset-1E3*this.normal.x;
f.x=this.normal.x*this.offset-1E3*this.normal.y;
f.y=this.normal.y*this.offset+1E3*this.normal.x;
var g=new e(0,0,1);
b.DrawSegment(c,f,g)
};
Box2D.inherit(g,Box2D.Dynamics.Controllers.b2Controller);
g.prototype.__super=Box2D.Dynamics.Controllers.b2Controller.prototype;

g.b2ConstantAccelController=function(){
Box2D.Dynamics.Controllers.b2Controller.b2Controller.apply(this,arguments);
this.A=new d(0,0)
};
g.prototype.Step=function(b){
b=new d(this.A.x*b.dt,this.A.y*b.dt);
for(var c=this.m_bodyList;
c;
c=c.nextBody){
var e=c.body;
e.IsAwake()&&e.SetLinearVelocity(new d(e.GetLinearVelocity().x+b.x,e.GetLinearVelocity().y+b.y))
}
};
Box2D.inherit(p,Box2D.Dynamics.Controllers.b2Controller);
p.prototype.__super=Box2D.Dynamics.Controllers.b2Controller.prototype;
p.b2ConstantForceController=
function(){
Box2D.Dynamics.Controllers.b2Controller.b2Controller.apply(this,arguments);
this.F=new d(0,0)
};
p.prototype.Step=function(){
for(var b=this.m_bodyList;
b;
b=b.nextBody){
var c=b.body;
c.IsAwake()&&c.ApplyForce(this.F,c.GetWorldCenter())
}
};
n.b2Controller=function(){

};
n.prototype.Step=function(){

};
n.prototype.Draw=function(){

};
n.prototype.AddBody=function(b){
var c=new j;
c.controller=this;
c.body=b;
c.nextBody=this.m_bodyList;
c.prevBody=null;
this.m_bodyList=c;
c.nextBody&&(c.nextBody.prevBody=c);
this.m_bodyCount++;

c.nextController=b.m_controllerList;
c.prevController=null;
b.m_controllerList=c;
c.nextController&&(c.nextController.prevController=c);
b.m_controllerCount++
};
n.prototype.RemoveBody=function(b){
for(var c=b.m_controllerList;
c&&c.controller!=this;
)c=c.nextController;
c.prevBody&&(c.prevBody.nextBody=c.nextBody);
c.nextBody&&(c.nextBody.prevBody=c.prevBody);
c.nextController&&(c.nextController.prevController=c.prevController);
c.prevController&&(c.prevController.nextController=c.nextController);
this.m_bodyList==
c&&(this.m_bodyList=c.nextBody);
b.m_controllerList==c&&(b.m_controllerList=c.nextController);
b.m_controllerCount--;
this.m_bodyCount--
};
n.prototype.Clear=function(){
for(;
this.m_bodyList;
)this.RemoveBody(this.m_bodyList.body)
};
n.prototype.GetNext=function(){
return this.m_next
};
n.prototype.GetWorld=function(){
return this.m_world
};
n.prototype.GetBodyList=function(){
return this.m_bodyList
};
j.b2ControllerEdge=function(){

};
Box2D.inherit(z,Box2D.Dynamics.Controllers.b2Controller);
z.prototype.__super=Box2D.Dynamics.Controllers.b2Controller.prototype;

z.b2GravityController=function(){
Box2D.Dynamics.Controllers.b2Controller.b2Controller.apply(this,arguments);
this.G=1;
this.invSqr=!0
};
z.prototype.Step=function(){
var b=null,c=null,e=null,f=0,g=null,j=null,n=null,p=0,z=0,A=0;
if(this.invSqr)for(b=this.m_bodyList;
b;
b=b.nextBody){
c=b.body;
e=c.GetWorldCenter();
f=c.GetMass();
for(g=this.m_bodyList;
g!=b;
g=g.nextBody)j=g.body,n=j.GetWorldCenter(),p=n.x-e.x,z=n.y-e.y,A=p*p+z*z,A<Number.MIN_VALUE||(p=new d(p,z),p.Multiply(this.G/A/Math.sqrt(A)*f*j.GetMass()),
c.IsAwake()&&c.ApplyForce(p,e),p.Multiply(-1),j.IsAwake()&&j.ApplyForce(p,n))
}else for(b=this.m_bodyList;
b;
b=b.nextBody){
c=b.body;
e=c.GetWorldCenter();
f=c.GetMass();
for(g=this.m_bodyList;
g!=b;
g=g.nextBody)j=g.body,n=j.GetWorldCenter(),p=n.x-e.x,z=n.y-e.y,A=p*p+z*z,A<Number.MIN_VALUE||(p=new d(p,z),p.Multiply(this.G/A*f*j.GetMass()),c.IsAwake()&&c.ApplyForce(p,e),p.Multiply(-1),j.IsAwake()&&j.ApplyForce(p,n))
}
};
Box2D.inherit(A,Box2D.Dynamics.Controllers.b2Controller);
A.prototype.__super=Box2D.Dynamics.Controllers.b2Controller.prototype;

A.b2TensorDampingController=function(){
Box2D.Dynamics.Controllers.b2Controller.b2Controller.apply(this,arguments);
this.T=new b;
this.maxTimestep=0
};
A.prototype.SetAxisAligned=function(b,c){
void 0===b&&(b=0);
void 0===c&&(c=0);
this.T.col1.x=-b;
this.T.col1.y=0;
this.T.col2.x=0;
this.T.col2.y=-c;
this.maxTimestep=0<b||0<c?1/Math.max(b,c):0
};
A.prototype.Step=function(b){
b=b.dt;
if(!(b<=Number.MIN_VALUE)){
b>this.maxTimestep&&0<this.maxTimestep&&(b=this.maxTimestep);
for(var e=this.m_bodyList;
e;
e=e.nextBody){
var f=
e.body;
if(f.IsAwake()){
var g=f.GetWorldVector(c.MulMV(this.T,f.GetLocalVector(f.GetLinearVelocity())));
f.SetLinearVelocity(new d(f.GetLinearVelocity().x+g.x*b,f.GetLinearVelocity().y+g.y*b))
}
}
}
}
})();

(function(){
var b=Box2D.Common.b2Settings,c=Box2D.Common.Math.b2Mat22,d=Box2D.Common.Math.b2Mat33,e=Box2D.Common.Math.b2Math,f=Box2D.Common.Math.b2Vec2,g=Box2D.Common.Math.b2Vec3,p=Box2D.Dynamics.Joints.b2DistanceJoint,n=Box2D.Dynamics.Joints.b2DistanceJointDef,j=Box2D.Dynamics.Joints.b2FrictionJoint,z=Box2D.Dynamics.Joints.b2FrictionJointDef,A=Box2D.Dynamics.Joints.b2GearJoint,D=Box2D.Dynamics.Joints.b2GearJointDef,E=Box2D.Dynamics.Joints.b2Jacobian,l=Box2D.Dynamics.Joints.b2Joint,Q=Box2D.Dynamics.Joints.b2JointDef,
F=Box2D.Dynamics.Joints.b2JointEdge,s=Box2D.Dynamics.Joints.b2LineJoint,J=Box2D.Dynamics.Joints.b2LineJointDef,L=Box2D.Dynamics.Joints.b2MouseJoint,R=Box2D.Dynamics.Joints.b2MouseJointDef,T=Box2D.Dynamics.Joints.b2PrismaticJoint,Y=Box2D.Dynamics.Joints.b2PrismaticJointDef,N=Box2D.Dynamics.Joints.b2PulleyJoint,ba=Box2D.Dynamics.Joints.b2PulleyJointDef,P=Box2D.Dynamics.Joints.b2RevoluteJoint,O=Box2D.Dynamics.Joints.b2RevoluteJointDef,fa=Box2D.Dynamics.Joints.b2WeldJoint,Z=Box2D.Dynamics.Joints.b2WeldJointDef;

Box2D.inherit(p,Box2D.Dynamics.Joints.b2Joint);
p.prototype.__super=Box2D.Dynamics.Joints.b2Joint.prototype;
p.b2DistanceJoint=function(){
Box2D.Dynamics.Joints.b2Joint.b2Joint.apply(this,arguments);
this.m_localAnchor1=new f;
this.m_localAnchor2=new f;
this.m_u=new f
};
p.prototype.GetAnchorA=function(){
return this.m_bodyA.GetWorldPoint(this.m_localAnchor1)
};
p.prototype.GetAnchorB=function(){
return this.m_bodyB.GetWorldPoint(this.m_localAnchor2)
};
p.prototype.GetReactionForce=function(b){
void 0===b&&(b=0);

return new f(b*this.m_impulse*this.m_u.x,b*this.m_impulse*this.m_u.y)
};
p.prototype.GetReactionTorque=function(){
return 0
};
p.prototype.GetLength=function(){
return this.m_length
};
p.prototype.SetLength=function(b){
void 0===b&&(b=0);
this.m_length=b
};
p.prototype.GetFrequency=function(){
return this.m_frequencyHz
};
p.prototype.SetFrequency=function(b){
void 0===b&&(b=0);
this.m_frequencyHz=b
};
p.prototype.GetDampingRatio=function(){
return this.m_dampingRatio
};
p.prototype.SetDampingRatio=function(b){
void 0===
b&&(b=0);
this.m_dampingRatio=b
};
p.prototype.b2DistanceJoint=function(b){
this.__super.b2Joint.call(this,b);
this.m_localAnchor1.SetV(b.localAnchorA);
this.m_localAnchor2.SetV(b.localAnchorB);
this.m_length=b.length;
this.m_frequencyHz=b.frequencyHz;
this.m_dampingRatio=b.dampingRatio;
this.m_bias=this.m_gamma=this.m_impulse=0
};
p.prototype.InitVelocityConstraints=function(c){
var d,e=0,f=this.m_bodyA,g=this.m_bodyB;
d=f.m_xf.R;
var j=this.m_localAnchor1.x-f.m_sweep.localCenter.x,l=this.m_localAnchor1.y-f.m_sweep.localCenter.y,
e=d.col1.x*j+d.col2.x*l,l=d.col1.y*j+d.col2.y*l,j=e;
d=g.m_xf.R;
var m=this.m_localAnchor2.x-g.m_sweep.localCenter.x,n=this.m_localAnchor2.y-g.m_sweep.localCenter.y,e=d.col1.x*m+d.col2.x*n,n=d.col1.y*m+d.col2.y*n,m=e;
this.m_u.x=g.m_sweep.c.x+m-f.m_sweep.c.x-j;
this.m_u.y=g.m_sweep.c.y+n-f.m_sweep.c.y-l;
e=Math.sqrt(this.m_u.x*this.m_u.x+this.m_u.y*this.m_u.y);
e>b.b2_linearSlop?this.m_u.Multiply(1/e):this.m_u.SetZero();
d=j*this.m_u.y-l*this.m_u.x;
var p=m*this.m_u.y-n*this.m_u.x;
d=f.m_invMass+f.m_invI*
d*d+g.m_invMass+g.m_invI*p*p;
this.m_mass=0!=d?1/d:0;
if(0<this.m_frequencyHz){
var e=e-this.m_length,p=2*Math.PI*this.m_frequencyHz,t=this.m_mass*p*p;
this.m_gamma=c.dt*(2*this.m_mass*this.m_dampingRatio*p+c.dt*t);
this.m_gamma=0!=this.m_gamma?1/this.m_gamma:0;
this.m_bias=e*c.dt*t*this.m_gamma;
this.m_mass=d+this.m_gamma;
this.m_mass=0!=this.m_mass?1/this.m_mass:0
}c.warmStarting?(this.m_impulse*=c.dtRatio,c=this.m_impulse*this.m_u.x,d=this.m_impulse*this.m_u.y,f.m_linearVelocity.x-=f.m_invMass*c,f.m_linearVelocity.y-=
f.m_invMass*d,f.m_angularVelocity-=f.m_invI*(j*d-l*c),g.m_linearVelocity.x+=g.m_invMass*c,g.m_linearVelocity.y+=g.m_invMass*d,g.m_angularVelocity+=g.m_invI*(m*d-n*c)):this.m_impulse=0
};
p.prototype.SolveVelocityConstraints=function(){
var b,c=this.m_bodyA,d=this.m_bodyB;
b=c.m_xf.R;
var e=this.m_localAnchor1.x-c.m_sweep.localCenter.x,f=this.m_localAnchor1.y-c.m_sweep.localCenter.y,g=b.col1.x*e+b.col2.x*f,f=b.col1.y*e+b.col2.y*f,e=g;
b=d.m_xf.R;
var j=this.m_localAnchor2.x-d.m_sweep.localCenter.x,l=this.m_localAnchor2.y-
d.m_sweep.localCenter.y,g=b.col1.x*j+b.col2.x*l,l=b.col1.y*j+b.col2.y*l,j=g,g=-this.m_mass*(this.m_u.x*(d.m_linearVelocity.x+-d.m_angularVelocity*l-(c.m_linearVelocity.x+-c.m_angularVelocity*f))+this.m_u.y*(d.m_linearVelocity.y+d.m_angularVelocity*j-(c.m_linearVelocity.y+c.m_angularVelocity*e))+this.m_bias+this.m_gamma*this.m_impulse);
this.m_impulse+=g;
b=g*this.m_u.x;
g*=this.m_u.y;
c.m_linearVelocity.x-=c.m_invMass*b;
c.m_linearVelocity.y-=c.m_invMass*g;
c.m_angularVelocity-=c.m_invI*(e*g-f*b);
d.m_linearVelocity.x+=
d.m_invMass*b;
d.m_linearVelocity.y+=d.m_invMass*g;
d.m_angularVelocity+=d.m_invI*(j*g-l*b)
};
p.prototype.SolvePositionConstraints=function(){
var c;
if(0<this.m_frequencyHz)return!0;
var d=this.m_bodyA,f=this.m_bodyB;
c=d.m_xf.R;
var g=this.m_localAnchor1.x-d.m_sweep.localCenter.x,j=this.m_localAnchor1.y-d.m_sweep.localCenter.y,l=c.col1.x*g+c.col2.x*j,j=c.col1.y*g+c.col2.y*j,g=l;
c=f.m_xf.R;
var n=this.m_localAnchor2.x-f.m_sweep.localCenter.x,m=this.m_localAnchor2.y-f.m_sweep.localCenter.y,l=c.col1.x*n+c.col2.x*
m,m=c.col1.y*n+c.col2.y*m,n=l,l=f.m_sweep.c.x+n-d.m_sweep.c.x-g,p=f.m_sweep.c.y+m-d.m_sweep.c.y-j;
c=Math.sqrt(l*l+p*p);
l/=c;
p/=c;
c-=this.m_length;
c=e.Clamp(c,-b.b2_maxLinearCorrection,b.b2_maxLinearCorrection);
var s=-this.m_mass*c;
this.m_u.Set(l,p);
l=s*this.m_u.x;
p=s*this.m_u.y;
d.m_sweep.c.x-=d.m_invMass*l;
d.m_sweep.c.y-=d.m_invMass*p;
d.m_sweep.a-=d.m_invI*(g*p-j*l);
f.m_sweep.c.x+=f.m_invMass*l;
f.m_sweep.c.y+=f.m_invMass*p;
f.m_sweep.a+=f.m_invI*(n*p-m*l);
d.SynchronizeTransform();
f.SynchronizeTransform();

return e.Abs(c)<b.b2_linearSlop
};
Box2D.inherit(n,Box2D.Dynamics.Joints.b2JointDef);
n.prototype.__super=Box2D.Dynamics.Joints.b2JointDef.prototype;
n.b2DistanceJointDef=function(){
Box2D.Dynamics.Joints.b2JointDef.b2JointDef.apply(this,arguments);
this.localAnchorA=new f;
this.localAnchorB=new f
};
n.prototype.b2DistanceJointDef=function(){
this.__super.b2JointDef.call(this);
this.type=l.e_distanceJoint;
this.length=1;
this.dampingRatio=this.frequencyHz=0
};
n.prototype.Initialize=function(b,c,d,e){
this.bodyA=
b;
this.bodyB=c;
this.localAnchorA.SetV(this.bodyA.GetLocalPoint(d));
this.localAnchorB.SetV(this.bodyB.GetLocalPoint(e));
b=e.x-d.x;
d=e.y-d.y;
this.length=Math.sqrt(b*b+d*d);
this.dampingRatio=this.frequencyHz=0
};
Box2D.inherit(j,Box2D.Dynamics.Joints.b2Joint);
j.prototype.__super=Box2D.Dynamics.Joints.b2Joint.prototype;
j.b2FrictionJoint=function(){
Box2D.Dynamics.Joints.b2Joint.b2Joint.apply(this,arguments);
this.m_localAnchorA=new f;
this.m_localAnchorB=new f;
this.m_linearMass=new c;
this.m_linearImpulse=
new f
};
j.prototype.GetAnchorA=function(){
return this.m_bodyA.GetWorldPoint(this.m_localAnchorA)
};
j.prototype.GetAnchorB=function(){
return this.m_bodyB.GetWorldPoint(this.m_localAnchorB)
};
j.prototype.GetReactionForce=function(b){
void 0===b&&(b=0);
return new f(b*this.m_linearImpulse.x,b*this.m_linearImpulse.y)
};
j.prototype.GetReactionTorque=function(b){
void 0===b&&(b=0);
return b*this.m_angularImpulse
};
j.prototype.SetMaxForce=function(b){
void 0===b&&(b=0);
this.m_maxForce=b
};
j.prototype.GetMaxForce=function(){
return this.m_maxForce
};

j.prototype.SetMaxTorque=function(b){
void 0===b&&(b=0);
this.m_maxTorque=b
};
j.prototype.GetMaxTorque=function(){
return this.m_maxTorque
};
j.prototype.b2FrictionJoint=function(b){
this.__super.b2Joint.call(this,b);
this.m_localAnchorA.SetV(b.localAnchorA);
this.m_localAnchorB.SetV(b.localAnchorB);
this.m_linearMass.SetZero();
this.m_angularMass=0;
this.m_linearImpulse.SetZero();
this.m_angularImpulse=0;
this.m_maxForce=b.maxForce;
this.m_maxTorque=b.maxTorque
};
j.prototype.InitVelocityConstraints=function(b){
var d,
e=0,f=this.m_bodyA,g=this.m_bodyB;
d=f.m_xf.R;
var j=this.m_localAnchorA.x-f.m_sweep.localCenter.x,l=this.m_localAnchorA.y-f.m_sweep.localCenter.y,e=d.col1.x*j+d.col2.x*l,l=d.col1.y*j+d.col2.y*l,j=e;
d=g.m_xf.R;
var m=this.m_localAnchorB.x-g.m_sweep.localCenter.x,n=this.m_localAnchorB.y-g.m_sweep.localCenter.y,e=d.col1.x*m+d.col2.x*n,n=d.col1.y*m+d.col2.y*n,m=e;
d=f.m_invMass;
var e=g.m_invMass,p=f.m_invI,t=g.m_invI,s=new c;
s.col1.x=d+e;
s.col2.x=0;
s.col1.y=0;
s.col2.y=d+e;
s.col1.x+=p*l*l;
s.col2.x+=-p*j*
l;
s.col1.y+=-p*j*l;
s.col2.y+=p*j*j;
s.col1.x+=t*n*n;
s.col2.x+=-t*m*n;
s.col1.y+=-t*m*n;
s.col2.y+=t*m*m;
s.GetInverse(this.m_linearMass);
this.m_angularMass=p+t;
0<this.m_angularMass&&(this.m_angularMass=1/this.m_angularMass);
b.warmStarting?(this.m_linearImpulse.x*=b.dtRatio,this.m_linearImpulse.y*=b.dtRatio,this.m_angularImpulse*=b.dtRatio,b=this.m_linearImpulse,f.m_linearVelocity.x-=d*b.x,f.m_linearVelocity.y-=d*b.y,f.m_angularVelocity-=p*(j*b.y-l*b.x+this.m_angularImpulse),g.m_linearVelocity.x+=e*b.x,
g.m_linearVelocity.y+=e*b.y,g.m_angularVelocity+=t*(m*b.y-n*b.x+this.m_angularImpulse)):(this.m_linearImpulse.SetZero(),this.m_angularImpulse=0)
};
j.prototype.SolveVelocityConstraints=function(b){
var c,d=0,g=this.m_bodyA,j=this.m_bodyB,l=g.m_linearVelocity,n=g.m_angularVelocity,m=j.m_linearVelocity,p=j.m_angularVelocity,s=g.m_invMass,t=j.m_invMass,z=g.m_invI,A=j.m_invI;
c=g.m_xf.R;
var D=this.m_localAnchorA.x-g.m_sweep.localCenter.x,C=this.m_localAnchorA.y-g.m_sweep.localCenter.y,d=c.col1.x*D+c.col2.x*
C,C=c.col1.y*D+c.col2.y*C,D=d;
c=j.m_xf.R;
var H=this.m_localAnchorB.x-j.m_sweep.localCenter.x,U=this.m_localAnchorB.y-j.m_sweep.localCenter.y,d=c.col1.x*H+c.col2.x*U,U=c.col1.y*H+c.col2.y*U,H=d,d=-this.m_angularMass*(p-n),da=this.m_angularImpulse;
c=b.dt*this.m_maxTorque;
this.m_angularImpulse=e.Clamp(this.m_angularImpulse+d,-c,c);
d=this.m_angularImpulse-da;
n-=z*d;
p+=A*d;
c=e.MulMV(this.m_linearMass,new f(-(m.x-p*U-l.x+n*C),-(m.y+p*H-l.y-n*D)));
d=this.m_linearImpulse.Copy();
this.m_linearImpulse.Add(c);

c=b.dt*this.m_maxForce;
this.m_linearImpulse.LengthSquared()>c*c&&(this.m_linearImpulse.Normalize(),this.m_linearImpulse.Multiply(c));
c=e.SubtractVV(this.m_linearImpulse,d);
l.x-=s*c.x;
l.y-=s*c.y;
n-=z*(D*c.y-C*c.x);
m.x+=t*c.x;
m.y+=t*c.y;
p+=A*(H*c.y-U*c.x);
g.m_angularVelocity=n;
j.m_angularVelocity=p
};
j.prototype.SolvePositionConstraints=function(){
return!0
};
Box2D.inherit(z,Box2D.Dynamics.Joints.b2JointDef);
z.prototype.__super=Box2D.Dynamics.Joints.b2JointDef.prototype;
z.b2FrictionJointDef=function(){
Box2D.Dynamics.Joints.b2JointDef.b2JointDef.apply(this,
arguments);
this.localAnchorA=new f;
this.localAnchorB=new f
};
z.prototype.b2FrictionJointDef=function(){
this.__super.b2JointDef.call(this);
this.type=l.e_frictionJoint;
this.maxTorque=this.maxForce=0
};
z.prototype.Initialize=function(b,c,d){
this.bodyA=b;
this.bodyB=c;
this.localAnchorA.SetV(this.bodyA.GetLocalPoint(d));
this.localAnchorB.SetV(this.bodyB.GetLocalPoint(d))
};
Box2D.inherit(A,Box2D.Dynamics.Joints.b2Joint);
A.prototype.__super=Box2D.Dynamics.Joints.b2Joint.prototype;
A.b2GearJoint=function(){
Box2D.Dynamics.Joints.b2Joint.b2Joint.apply(this,
arguments);
this.m_groundAnchor1=new f;
this.m_groundAnchor2=new f;
this.m_localAnchor1=new f;
this.m_localAnchor2=new f;
this.m_J=new E
};
A.prototype.GetAnchorA=function(){
return this.m_bodyA.GetWorldPoint(this.m_localAnchor1)
};
A.prototype.GetAnchorB=function(){
return this.m_bodyB.GetWorldPoint(this.m_localAnchor2)
};
A.prototype.GetReactionForce=function(b){
void 0===b&&(b=0);
return new f(b*this.m_impulse*this.m_J.linearB.x,b*this.m_impulse*this.m_J.linearB.y)
};
A.prototype.GetReactionTorque=function(b){
void 0===
b&&(b=0);
var c=this.m_bodyB.m_xf.R,d=this.m_localAnchor1.x-this.m_bodyB.m_sweep.localCenter.x,e=this.m_localAnchor1.y-this.m_bodyB.m_sweep.localCenter.y,f=c.col1.x*d+c.col2.x*e,e=c.col1.y*d+c.col2.y*e;
return b*(this.m_impulse*this.m_J.angularB-f*this.m_impulse*this.m_J.linearB.y+e*this.m_impulse*this.m_J.linearB.x)
};
A.prototype.GetRatio=function(){
return this.m_ratio
};
A.prototype.SetRatio=function(b){
void 0===b&&(b=0);
this.m_ratio=b
};
A.prototype.b2GearJoint=function(b){
this.__super.b2Joint.call(this,
b);
var c=parseInt(b.joint1.m_type),d=parseInt(b.joint2.m_type);
this.m_prismatic2=this.m_revolute2=this.m_prismatic1=this.m_revolute1=null;
var e=0,f=0;
this.m_ground1=b.joint1.GetBodyA();
this.m_bodyA=b.joint1.GetBodyB();
c==l.e_revoluteJoint?(this.m_revolute1=b.joint1 instanceof P?b.joint1:null,this.m_groundAnchor1.SetV(this.m_revolute1.m_localAnchor1),this.m_localAnchor1.SetV(this.m_revolute1.m_localAnchor2),e=this.m_revolute1.GetJointAngle()):(this.m_prismatic1=b.joint1 instanceof T?b.joint1:null,
this.m_groundAnchor1.SetV(this.m_prismatic1.m_localAnchor1),this.m_localAnchor1.SetV(this.m_prismatic1.m_localAnchor2),e=this.m_prismatic1.GetJointTranslation());
this.m_ground2=b.joint2.GetBodyA();
this.m_bodyB=b.joint2.GetBodyB();
d==l.e_revoluteJoint?(this.m_revolute2=b.joint2 instanceof P?b.joint2:null,this.m_groundAnchor2.SetV(this.m_revolute2.m_localAnchor1),this.m_localAnchor2.SetV(this.m_revolute2.m_localAnchor2),f=this.m_revolute2.GetJointAngle()):(this.m_prismatic2=b.joint2 instanceof T?b.joint2:
null,this.m_groundAnchor2.SetV(this.m_prismatic2.m_localAnchor1),this.m_localAnchor2.SetV(this.m_prismatic2.m_localAnchor2),f=this.m_prismatic2.GetJointTranslation());
this.m_ratio=b.ratio;
this.m_constant=e+this.m_ratio*f;
this.m_impulse=0
};
A.prototype.InitVelocityConstraints=function(b){
var c=this.m_ground1,d=this.m_ground2,e=this.m_bodyA,f=this.m_bodyB,g=0,j=0,l=0,n=0,p=0,t=0;
this.m_J.SetZero();
this.m_revolute1?(this.m_J.angularA=-1,t+=e.m_invI):(c=c.m_xf.R,j=this.m_prismatic1.m_localXAxis1,g=c.col1.x*
j.x+c.col2.x*j.y,j=c.col1.y*j.x+c.col2.y*j.y,c=e.m_xf.R,l=this.m_localAnchor1.x-e.m_sweep.localCenter.x,n=this.m_localAnchor1.y-e.m_sweep.localCenter.y,p=c.col1.x*l+c.col2.x*n,n=c.col1.y*l+c.col2.y*n,l=p*j-n*g,this.m_J.linearA.Set(-g,-j),this.m_J.angularA=-l,t+=e.m_invMass+e.m_invI*l*l);
this.m_revolute2?(this.m_J.angularB=-this.m_ratio,t+=this.m_ratio*this.m_ratio*f.m_invI):(c=d.m_xf.R,j=this.m_prismatic2.m_localXAxis1,g=c.col1.x*j.x+c.col2.x*j.y,j=c.col1.y*j.x+c.col2.y*j.y,c=f.m_xf.R,l=this.m_localAnchor2.x-
f.m_sweep.localCenter.x,n=this.m_localAnchor2.y-f.m_sweep.localCenter.y,p=c.col1.x*l+c.col2.x*n,n=c.col1.y*l+c.col2.y*n,l=p*j-n*g,this.m_J.linearB.Set(-this.m_ratio*g,-this.m_ratio*j),this.m_J.angularB=-this.m_ratio*l,t+=this.m_ratio*this.m_ratio*(f.m_invMass+f.m_invI*l*l));
this.m_mass=0<t?1/t:0;
b.warmStarting?(e.m_linearVelocity.x+=e.m_invMass*this.m_impulse*this.m_J.linearA.x,e.m_linearVelocity.y+=e.m_invMass*this.m_impulse*this.m_J.linearA.y,e.m_angularVelocity+=e.m_invI*this.m_impulse*this.m_J.angularA,
f.m_linearVelocity.x+=f.m_invMass*this.m_impulse*this.m_J.linearB.x,f.m_linearVelocity.y+=f.m_invMass*this.m_impulse*this.m_J.linearB.y,f.m_angularVelocity+=f.m_invI*this.m_impulse*this.m_J.angularB):this.m_impulse=0
};
A.prototype.SolveVelocityConstraints=function(){
var b=this.m_bodyA,c=this.m_bodyB,d=-this.m_mass*this.m_J.Compute(b.m_linearVelocity,b.m_angularVelocity,c.m_linearVelocity,c.m_angularVelocity);
this.m_impulse+=d;
b.m_linearVelocity.x+=b.m_invMass*d*this.m_J.linearA.x;
b.m_linearVelocity.y+=
b.m_invMass*d*this.m_J.linearA.y;
b.m_angularVelocity+=b.m_invI*d*this.m_J.angularA;
c.m_linearVelocity.x+=c.m_invMass*d*this.m_J.linearB.x;
c.m_linearVelocity.y+=c.m_invMass*d*this.m_J.linearB.y;
c.m_angularVelocity+=c.m_invI*d*this.m_J.angularB
};
A.prototype.SolvePositionConstraints=function(){
var c=this.m_bodyA,d=this.m_bodyB,e=0,f=0,e=this.m_revolute1?this.m_revolute1.GetJointAngle():this.m_prismatic1.GetJointTranslation(),f=this.m_revolute2?this.m_revolute2.GetJointAngle():this.m_prismatic2.GetJointTranslation(),
e=-this.m_mass*(this.m_constant-(e+this.m_ratio*f));
c.m_sweep.c.x+=c.m_invMass*e*this.m_J.linearA.x;
c.m_sweep.c.y+=c.m_invMass*e*this.m_J.linearA.y;
c.m_sweep.a+=c.m_invI*e*this.m_J.angularA;
d.m_sweep.c.x+=d.m_invMass*e*this.m_J.linearB.x;
d.m_sweep.c.y+=d.m_invMass*e*this.m_J.linearB.y;
d.m_sweep.a+=d.m_invI*e*this.m_J.angularB;
c.SynchronizeTransform();
d.SynchronizeTransform();
return 0<b.b2_linearSlop
};
Box2D.inherit(D,Box2D.Dynamics.Joints.b2JointDef);
D.prototype.__super=Box2D.Dynamics.Joints.b2JointDef.prototype;

D.b2GearJointDef=function(){
Box2D.Dynamics.Joints.b2JointDef.b2JointDef.apply(this,arguments)
};
D.prototype.b2GearJointDef=function(){
this.__super.b2JointDef.call(this);
this.type=l.e_gearJoint;
this.joint2=this.joint1=null;
this.ratio=1
};
E.b2Jacobian=function(){
this.linearA=new f;
this.linearB=new f
};
E.prototype.SetZero=function(){
this.linearA.SetZero();
this.angularA=0;
this.linearB.SetZero();
this.angularB=0
};
E.prototype.Set=function(b,c,d,e){
void 0===c&&(c=0);
void 0===e&&(e=0);
this.linearA.SetV(b);
this.angularA=
c;
this.linearB.SetV(d);
this.angularB=e
};
E.prototype.Compute=function(b,c,d,e){
void 0===c&&(c=0);
void 0===e&&(e=0);
return this.linearA.x*b.x+this.linearA.y*b.y+this.angularA*c+(this.linearB.x*d.x+this.linearB.y*d.y)+this.angularB*e
};
l.b2Joint=function(){
this.m_edgeA=new F;
this.m_edgeB=new F;
this.m_localCenterA=new f;
this.m_localCenterB=new f
};
l.prototype.GetType=function(){
return this.m_type
};
l.prototype.GetAnchorA=function(){
return null
};
l.prototype.GetAnchorB=function(){
return null
};
l.prototype.GetReactionForce=
function(){
return null
};
l.prototype.GetReactionTorque=function(){
return 0
};
l.prototype.GetBodyA=function(){
return this.m_bodyA
};
l.prototype.GetBodyB=function(){
return this.m_bodyB
};
l.prototype.GetNext=function(){
return this.m_next
};
l.prototype.GetUserData=function(){
return this.m_userData
};
l.prototype.SetUserData=function(b){
this.m_userData=b
};
l.prototype.IsActive=function(){
return this.m_bodyA.IsActive()&&this.m_bodyB.IsActive()
};
l.Create=function(b){
var c=null;
switch(b.type){
case l.e_distanceJoint:c=
new p(b instanceof n?b:null);
break;
case l.e_mouseJoint:c=new L(b instanceof R?b:null);
break;
case l.e_prismaticJoint:c=new T(b instanceof Y?b:null);
break;
case l.e_revoluteJoint:c=new P(b instanceof O?b:null);
break;
case l.e_pulleyJoint:c=new N(b instanceof ba?b:null);
break;
case l.e_gearJoint:c=new A(b instanceof D?b:null);
break;
case l.e_lineJoint:c=new s(b instanceof J?b:null);
break;
case l.e_weldJoint:c=new fa(b instanceof Z?b:null);
break;
case l.e_frictionJoint:c=new j(b instanceof z?b:null)
}return c
};

l.Destroy=function(){

};
l.prototype.b2Joint=function(c){
b.b2Assert(c.bodyA!=c.bodyB);
this.m_type=c.type;
this.m_next=this.m_prev=null;
this.m_bodyA=c.bodyA;
this.m_bodyB=c.bodyB;
this.m_collideConnected=c.collideConnected;
this.m_islandFlag=!1;
this.m_userData=c.userData
};
l.prototype.InitVelocityConstraints=function(){

};
l.prototype.SolveVelocityConstraints=function(){

};
l.prototype.FinalizeVelocityConstraints=function(){

};
l.prototype.SolvePositionConstraints=function(){
return!1
};
Box2D.postDefs.push(function(){
Box2D.Dynamics.Joints.b2Joint.e_unknownJoint=
0;
Box2D.Dynamics.Joints.b2Joint.e_revoluteJoint=1;
Box2D.Dynamics.Joints.b2Joint.e_prismaticJoint=2;
Box2D.Dynamics.Joints.b2Joint.e_distanceJoint=3;
Box2D.Dynamics.Joints.b2Joint.e_pulleyJoint=4;
Box2D.Dynamics.Joints.b2Joint.e_mouseJoint=5;
Box2D.Dynamics.Joints.b2Joint.e_gearJoint=6;
Box2D.Dynamics.Joints.b2Joint.e_lineJoint=7;
Box2D.Dynamics.Joints.b2Joint.e_weldJoint=8;
Box2D.Dynamics.Joints.b2Joint.e_frictionJoint=9;
Box2D.Dynamics.Joints.b2Joint.e_inactiveLimit=0;
Box2D.Dynamics.Joints.b2Joint.e_atLowerLimit=
1;
Box2D.Dynamics.Joints.b2Joint.e_atUpperLimit=2;
Box2D.Dynamics.Joints.b2Joint.e_equalLimits=3
});
Q.b2JointDef=function(){

};
Q.prototype.b2JointDef=function(){
this.type=l.e_unknownJoint;
this.bodyB=this.bodyA=this.userData=null;
this.collideConnected=!1
};
F.b2JointEdge=function(){

};
Box2D.inherit(s,Box2D.Dynamics.Joints.b2Joint);
s.prototype.__super=Box2D.Dynamics.Joints.b2Joint.prototype;
s.b2LineJoint=function(){
Box2D.Dynamics.Joints.b2Joint.b2Joint.apply(this,arguments);
this.m_localAnchor1=new f;
this.m_localAnchor2=
new f;
this.m_localXAxis1=new f;
this.m_localYAxis1=new f;
this.m_axis=new f;
this.m_perp=new f;
this.m_K=new c;
this.m_impulse=new f
};
s.prototype.GetAnchorA=function(){
return this.m_bodyA.GetWorldPoint(this.m_localAnchor1)
};
s.prototype.GetAnchorB=function(){
return this.m_bodyB.GetWorldPoint(this.m_localAnchor2)
};
s.prototype.GetReactionForce=function(b){
void 0===b&&(b=0);
return new f(b*(this.m_impulse.x*this.m_perp.x+(this.m_motorImpulse+this.m_impulse.y)*this.m_axis.x),b*(this.m_impulse.x*this.m_perp.y+
(this.m_motorImpulse+this.m_impulse.y)*this.m_axis.y))
};
s.prototype.GetReactionTorque=function(b){
void 0===b&&(b=0);
return b*this.m_impulse.y
};
s.prototype.GetJointTranslation=function(){
var b=this.m_bodyA,c=this.m_bodyB,d=b.GetWorldPoint(this.m_localAnchor1),e=c.GetWorldPoint(this.m_localAnchor2),c=e.x-d.x,d=e.y-d.y,b=b.GetWorldVector(this.m_localXAxis1);
return b.x*c+b.y*d
};
s.prototype.GetJointSpeed=function(){
var b=this.m_bodyA,c=this.m_bodyB,d;
d=b.m_xf.R;
var e=this.m_localAnchor1.x-b.m_sweep.localCenter.x,
f=this.m_localAnchor1.y-b.m_sweep.localCenter.y,g=d.col1.x*e+d.col2.x*f,f=d.col1.y*e+d.col2.y*f,e=g;
d=c.m_xf.R;
var j=this.m_localAnchor2.x-c.m_sweep.localCenter.x,l=this.m_localAnchor2.y-c.m_sweep.localCenter.y,g=d.col1.x*j+d.col2.x*l,l=d.col1.y*j+d.col2.y*l,j=g;
d=c.m_sweep.c.x+j-(b.m_sweep.c.x+e);
var g=c.m_sweep.c.y+l-(b.m_sweep.c.y+f),n=b.GetWorldVector(this.m_localXAxis1),p=b.m_linearVelocity,t=c.m_linearVelocity,b=b.m_angularVelocity,c=c.m_angularVelocity;
return d*-b*n.y+g*b*n.x+(n.x*(t.x+-c*
l-p.x- -b*f)+n.y*(t.y+c*j-p.y-b*e))
};
s.prototype.IsLimitEnabled=function(){
return this.m_enableLimit
};
s.prototype.EnableLimit=function(b){
this.m_bodyA.SetAwake(!0);
this.m_bodyB.SetAwake(!0);
this.m_enableLimit=b
};
s.prototype.GetLowerLimit=function(){
return this.m_lowerTranslation
};
s.prototype.GetUpperLimit=function(){
return this.m_upperTranslation
};
s.prototype.SetLimits=function(b,c){
void 0===b&&(b=0);
void 0===c&&(c=0);
this.m_bodyA.SetAwake(!0);
this.m_bodyB.SetAwake(!0);
this.m_lowerTranslation=b;
this.m_upperTranslation=
c
};
s.prototype.IsMotorEnabled=function(){
return this.m_enableMotor
};
s.prototype.EnableMotor=function(b){
this.m_bodyA.SetAwake(!0);
this.m_bodyB.SetAwake(!0);
this.m_enableMotor=b
};
s.prototype.SetMotorSpeed=function(b){
void 0===b&&(b=0);
this.m_bodyA.SetAwake(!0);
this.m_bodyB.SetAwake(!0);
this.m_motorSpeed=b
};
s.prototype.GetMotorSpeed=function(){
return this.m_motorSpeed
};
s.prototype.SetMaxMotorForce=function(b){
void 0===b&&(b=0);
this.m_bodyA.SetAwake(!0);
this.m_bodyB.SetAwake(!0);
this.m_maxMotorForce=
b
};
s.prototype.GetMaxMotorForce=function(){
return this.m_maxMotorForce
};
s.prototype.GetMotorForce=function(){
return this.m_motorImpulse
};
s.prototype.b2LineJoint=function(b){
this.__super.b2Joint.call(this,b);
this.m_localAnchor1.SetV(b.localAnchorA);
this.m_localAnchor2.SetV(b.localAnchorB);
this.m_localXAxis1.SetV(b.localAxisA);
this.m_localYAxis1.x=-this.m_localXAxis1.y;
this.m_localYAxis1.y=this.m_localXAxis1.x;
this.m_impulse.SetZero();
this.m_motorImpulse=this.m_motorMass=0;
this.m_lowerTranslation=b.lowerTranslation;

this.m_upperTranslation=b.upperTranslation;
this.m_maxMotorForce=b.maxMotorForce;
this.m_motorSpeed=b.motorSpeed;
this.m_enableLimit=b.enableLimit;
this.m_enableMotor=b.enableMotor;
this.m_limitState=l.e_inactiveLimit;
this.m_axis.SetZero();
this.m_perp.SetZero()
};
s.prototype.InitVelocityConstraints=function(c){
var d=this.m_bodyA,f=this.m_bodyB,g,j=0;
this.m_localCenterA.SetV(d.GetLocalCenter());
this.m_localCenterB.SetV(f.GetLocalCenter());
var n=d.GetTransform();
f.GetTransform();
g=d.m_xf.R;
var p=this.m_localAnchor1.x-
this.m_localCenterA.x,m=this.m_localAnchor1.y-this.m_localCenterA.y,j=g.col1.x*p+g.col2.x*m,m=g.col1.y*p+g.col2.y*m,p=j;
g=f.m_xf.R;
var u=this.m_localAnchor2.x-this.m_localCenterB.x,s=this.m_localAnchor2.y-this.m_localCenterB.y,j=g.col1.x*u+g.col2.x*s,s=g.col1.y*u+g.col2.y*s,u=j;
g=f.m_sweep.c.x+u-d.m_sweep.c.x-p;
j=f.m_sweep.c.y+s-d.m_sweep.c.y-m;
this.m_invMassA=d.m_invMass;
this.m_invMassB=f.m_invMass;
this.m_invIA=d.m_invI;
this.m_invIB=f.m_invI;
this.m_axis.SetV(e.MulMV(n.R,this.m_localXAxis1));
this.m_a1=
(g+p)*this.m_axis.y-(j+m)*this.m_axis.x;
this.m_a2=u*this.m_axis.y-s*this.m_axis.x;
this.m_motorMass=this.m_invMassA+this.m_invMassB+this.m_invIA*this.m_a1*this.m_a1+this.m_invIB*this.m_a2*this.m_a2;
this.m_motorMass=this.m_motorMass>Number.MIN_VALUE?1/this.m_motorMass:0;
this.m_perp.SetV(e.MulMV(n.R,this.m_localYAxis1));
this.m_s1=(g+p)*this.m_perp.y-(j+m)*this.m_perp.x;
this.m_s2=u*this.m_perp.y-s*this.m_perp.x;
n=this.m_invMassA;
p=this.m_invMassB;
m=this.m_invIA;
u=this.m_invIB;
this.m_K.col1.x=n+p+m*this.m_s1*
this.m_s1+u*this.m_s2*this.m_s2;
this.m_K.col1.y=m*this.m_s1*this.m_a1+u*this.m_s2*this.m_a2;
this.m_K.col2.x=this.m_K.col1.y;
this.m_K.col2.y=n+p+m*this.m_a1*this.m_a1+u*this.m_a2*this.m_a2;
this.m_enableLimit?(g=this.m_axis.x*g+this.m_axis.y*j,e.Abs(this.m_upperTranslation-this.m_lowerTranslation)<2*b.b2_linearSlop?this.m_limitState=l.e_equalLimits:g<=this.m_lowerTranslation?this.m_limitState!=l.e_atLowerLimit&&(this.m_limitState=l.e_atLowerLimit,this.m_impulse.y=0):g>=this.m_upperTranslation?this.m_limitState!=
l.e_atUpperLimit&&(this.m_limitState=l.e_atUpperLimit,this.m_impulse.y=0):(this.m_limitState=l.e_inactiveLimit,this.m_impulse.y=0)):this.m_limitState=l.e_inactiveLimit;
!1==this.m_enableMotor&&(this.m_motorImpulse=0);
c.warmStarting?(this.m_impulse.x*=c.dtRatio,this.m_impulse.y*=c.dtRatio,this.m_motorImpulse*=c.dtRatio,c=this.m_impulse.x*this.m_perp.x+(this.m_motorImpulse+this.m_impulse.y)*this.m_axis.x,g=this.m_impulse.x*this.m_perp.y+(this.m_motorImpulse+this.m_impulse.y)*this.m_axis.y,j=this.m_impulse.x*
this.m_s1+(this.m_motorImpulse+this.m_impulse.y)*this.m_a1,n=this.m_impulse.x*this.m_s2+(this.m_motorImpulse+this.m_impulse.y)*this.m_a2,d.m_linearVelocity.x-=this.m_invMassA*c,d.m_linearVelocity.y-=this.m_invMassA*g,d.m_angularVelocity-=this.m_invIA*j,f.m_linearVelocity.x+=this.m_invMassB*c,f.m_linearVelocity.y+=this.m_invMassB*g,f.m_angularVelocity+=this.m_invIB*n):(this.m_impulse.SetZero(),this.m_motorImpulse=0)
};
s.prototype.SolveVelocityConstraints=function(b){
var c=this.m_bodyA,d=this.m_bodyB,
g=c.m_linearVelocity,j=c.m_angularVelocity,n=d.m_linearVelocity,p=d.m_angularVelocity,m=0,u=0,s=0,t=0;
this.m_enableMotor&&this.m_limitState!=l.e_equalLimits&&(t=this.m_motorMass*(this.m_motorSpeed-(this.m_axis.x*(n.x-g.x)+this.m_axis.y*(n.y-g.y)+this.m_a2*p-this.m_a1*j)),m=this.m_motorImpulse,u=b.dt*this.m_maxMotorForce,this.m_motorImpulse=e.Clamp(this.m_motorImpulse+t,-u,u),t=this.m_motorImpulse-m,m=t*this.m_axis.x,u=t*this.m_axis.y,s=t*this.m_a1,t*=this.m_a2,g.x-=this.m_invMassA*m,g.y-=this.m_invMassA*
u,j-=this.m_invIA*s,n.x+=this.m_invMassB*m,n.y+=this.m_invMassB*u,p+=this.m_invIB*t);
u=this.m_perp.x*(n.x-g.x)+this.m_perp.y*(n.y-g.y)+this.m_s2*p-this.m_s1*j;
this.m_enableLimit&&this.m_limitState!=l.e_inactiveLimit?(s=this.m_axis.x*(n.x-g.x)+this.m_axis.y*(n.y-g.y)+this.m_a2*p-this.m_a1*j,m=this.m_impulse.Copy(),b=this.m_K.Solve(new f,-u,-s),this.m_impulse.Add(b),this.m_limitState==l.e_atLowerLimit?this.m_impulse.y=e.Max(this.m_impulse.y,0):this.m_limitState==l.e_atUpperLimit&&(this.m_impulse.y=
e.Min(this.m_impulse.y,0)),u=-u-(this.m_impulse.y-m.y)*this.m_K.col2.x,s=0!=this.m_K.col1.x?u/this.m_K.col1.x+m.x:m.x,this.m_impulse.x=s,b.x=this.m_impulse.x-m.x,b.y=this.m_impulse.y-m.y,m=b.x*this.m_perp.x+b.y*this.m_axis.x,u=b.x*this.m_perp.y+b.y*this.m_axis.y,s=b.x*this.m_s1+b.y*this.m_a1,t=b.x*this.m_s2+b.y*this.m_a2):(b=0!=this.m_K.col1.x?-u/this.m_K.col1.x:0,this.m_impulse.x+=b,m=b*this.m_perp.x,u=b*this.m_perp.y,s=b*this.m_s1,t=b*this.m_s2);
g.x-=this.m_invMassA*m;
g.y-=this.m_invMassA*u;
j-=
this.m_invIA*s;
n.x+=this.m_invMassB*m;
n.y+=this.m_invMassB*u;
p+=this.m_invIB*t;
c.m_linearVelocity.SetV(g);
c.m_angularVelocity=j;
d.m_linearVelocity.SetV(n);
d.m_angularVelocity=p
};
s.prototype.SolvePositionConstraints=function(){
var d=this.m_bodyA,g=this.m_bodyB,j=d.m_sweep.c,l=d.m_sweep.a,n=g.m_sweep.c,p=g.m_sweep.a,s,m=0,u=0,z=0,t=0,A=0,D=0,u=!1,E=0,C=c.FromAngle(l),z=c.FromAngle(p);
s=C;
var D=this.m_localAnchor1.x-this.m_localCenterA.x,H=this.m_localAnchor1.y-this.m_localCenterA.y,m=s.col1.x*D+s.col2.x*
H,H=s.col1.y*D+s.col2.y*H,D=m;
s=z;
z=this.m_localAnchor2.x-this.m_localCenterB.x;
t=this.m_localAnchor2.y-this.m_localCenterB.y;
m=s.col1.x*z+s.col2.x*t;
t=s.col1.y*z+s.col2.y*t;
z=m;
s=n.x+z-j.x-D;
m=n.y+t-j.y-H;
if(this.m_enableLimit){
this.m_axis=e.MulMV(C,this.m_localXAxis1);
this.m_a1=(s+D)*this.m_axis.y-(m+H)*this.m_axis.x;
this.m_a2=z*this.m_axis.y-t*this.m_axis.x;
var U=this.m_axis.x*s+this.m_axis.y*m;
e.Abs(this.m_upperTranslation-this.m_lowerTranslation)<2*b.b2_linearSlop?(E=e.Clamp(U,-b.b2_maxLinearCorrection,
b.b2_maxLinearCorrection),A=e.Abs(U),u=!0):U<=this.m_lowerTranslation?(E=e.Clamp(U-this.m_lowerTranslation+b.b2_linearSlop,-b.b2_maxLinearCorrection,0),A=this.m_lowerTranslation-U,u=!0):U>=this.m_upperTranslation&&(E=e.Clamp(U-this.m_upperTranslation+b.b2_linearSlop,0,b.b2_maxLinearCorrection),A=U-this.m_upperTranslation,u=!0)
}this.m_perp=e.MulMV(C,this.m_localYAxis1);
this.m_s1=(s+D)*this.m_perp.y-(m+H)*this.m_perp.x;
this.m_s2=z*this.m_perp.y-t*this.m_perp.x;
C=new f;
H=this.m_perp.x*s+this.m_perp.y*
m;
A=e.Max(A,e.Abs(H));
D=0;
u?(u=this.m_invMassA,z=this.m_invMassB,t=this.m_invIA,s=this.m_invIB,this.m_K.col1.x=u+z+t*this.m_s1*this.m_s1+s*this.m_s2*this.m_s2,this.m_K.col1.y=t*this.m_s1*this.m_a1+s*this.m_s2*this.m_a2,this.m_K.col2.x=this.m_K.col1.y,this.m_K.col2.y=u+z+t*this.m_a1*this.m_a1+s*this.m_a2*this.m_a2,this.m_K.Solve(C,-H,-E)):(u=this.m_invMassA,z=this.m_invMassB,t=this.m_invIA,s=this.m_invIB,E=u+z+t*this.m_s1*this.m_s1+s*this.m_s2*this.m_s2,C.x=0!=E?-H/E:0,C.y=0);
E=C.x*this.m_perp.x+C.y*
this.m_axis.x;
u=C.x*this.m_perp.y+C.y*this.m_axis.y;
H=C.x*this.m_s1+C.y*this.m_a1;
C=C.x*this.m_s2+C.y*this.m_a2;
j.x-=this.m_invMassA*E;
j.y-=this.m_invMassA*u;
l-=this.m_invIA*H;
n.x+=this.m_invMassB*E;
n.y+=this.m_invMassB*u;
p+=this.m_invIB*C;
d.m_sweep.a=l;
g.m_sweep.a=p;
d.SynchronizeTransform();
g.SynchronizeTransform();
return A<=b.b2_linearSlop&&D<=b.b2_angularSlop
};
Box2D.inherit(J,Box2D.Dynamics.Joints.b2JointDef);
J.prototype.__super=Box2D.Dynamics.Joints.b2JointDef.prototype;
J.b2LineJointDef=function(){
Box2D.Dynamics.Joints.b2JointDef.b2JointDef.apply(this,
arguments);
this.localAnchorA=new f;
this.localAnchorB=new f;
this.localAxisA=new f
};
J.prototype.b2LineJointDef=function(){
this.__super.b2JointDef.call(this);
this.type=l.e_lineJoint;
this.localAxisA.Set(1,0);
this.enableLimit=!1;
this.upperTranslation=this.lowerTranslation=0;
this.enableMotor=!1;
this.motorSpeed=this.maxMotorForce=0
};
J.prototype.Initialize=function(b,c,d,e){
this.bodyA=b;
this.bodyB=c;
this.localAnchorA=this.bodyA.GetLocalPoint(d);
this.localAnchorB=this.bodyB.GetLocalPoint(d);
this.localAxisA=
this.bodyA.GetLocalVector(e)
};
Box2D.inherit(L,Box2D.Dynamics.Joints.b2Joint);
L.prototype.__super=Box2D.Dynamics.Joints.b2Joint.prototype;
L.b2MouseJoint=function(){
Box2D.Dynamics.Joints.b2Joint.b2Joint.apply(this,arguments);
this.K=new c;
this.K1=new c;
this.K2=new c;
this.m_localAnchor=new f;
this.m_target=new f;
this.m_impulse=new f;
this.m_mass=new c;
this.m_C=new f
};
L.prototype.GetAnchorA=function(){
return this.m_target
};
L.prototype.GetAnchorB=function(){
return this.m_bodyB.GetWorldPoint(this.m_localAnchor)
};

L.prototype.GetReactionForce=function(b){
void 0===b&&(b=0);
return new f(b*this.m_impulse.x,b*this.m_impulse.y)
};
L.prototype.GetReactionTorque=function(){
return 0
};
L.prototype.GetTarget=function(){
return this.m_target
};
L.prototype.SetTarget=function(b){
!1==this.m_bodyB.IsAwake()&&this.m_bodyB.SetAwake(!0);
this.m_target=b
};
L.prototype.GetMaxForce=function(){
return this.m_maxForce
};
L.prototype.SetMaxForce=function(b){
void 0===b&&(b=0);
this.m_maxForce=b
};
L.prototype.GetFrequency=function(){
return this.m_frequencyHz
};

L.prototype.SetFrequency=function(b){
void 0===b&&(b=0);
this.m_frequencyHz=b
};
L.prototype.GetDampingRatio=function(){
return this.m_dampingRatio
};
L.prototype.SetDampingRatio=function(b){
void 0===b&&(b=0);
this.m_dampingRatio=b
};
L.prototype.b2MouseJoint=function(b){
this.__super.b2Joint.call(this,b);
this.m_target.SetV(b.target);
var c=this.m_target.x-this.m_bodyB.m_xf.position.x,d=this.m_target.y-this.m_bodyB.m_xf.position.y,e=this.m_bodyB.m_xf.R;
this.m_localAnchor.x=c*e.col1.x+d*e.col1.y;
this.m_localAnchor.y=
c*e.col2.x+d*e.col2.y;
this.m_maxForce=b.maxForce;
this.m_impulse.SetZero();
this.m_frequencyHz=b.frequencyHz;
this.m_dampingRatio=b.dampingRatio;
this.m_gamma=this.m_beta=0
};
L.prototype.InitVelocityConstraints=function(b){
var c=this.m_bodyB,d=c.GetMass(),e=2*Math.PI*this.m_frequencyHz,f=d*e*e;
this.m_gamma=b.dt*(2*d*this.m_dampingRatio*e+b.dt*f);
this.m_gamma=0!=this.m_gamma?1/this.m_gamma:0;
this.m_beta=b.dt*f*this.m_gamma;
var f=c.m_xf.R,d=this.m_localAnchor.x-c.m_sweep.localCenter.x,e=this.m_localAnchor.y-
c.m_sweep.localCenter.y,g=f.col1.x*d+f.col2.x*e,e=f.col1.y*d+f.col2.y*e,d=g,f=c.m_invMass,g=c.m_invI;
this.K1.col1.x=f;
this.K1.col2.x=0;
this.K1.col1.y=0;
this.K1.col2.y=f;
this.K2.col1.x=g*e*e;
this.K2.col2.x=-g*d*e;
this.K2.col1.y=-g*d*e;
this.K2.col2.y=g*d*d;
this.K.SetM(this.K1);
this.K.AddM(this.K2);
this.K.col1.x+=this.m_gamma;
this.K.col2.y+=this.m_gamma;
this.K.GetInverse(this.m_mass);
this.m_C.x=c.m_sweep.c.x+d-this.m_target.x;
this.m_C.y=c.m_sweep.c.y+e-this.m_target.y;
c.m_angularVelocity*=0.98;
this.m_impulse.x*=
b.dtRatio;
this.m_impulse.y*=b.dtRatio;
c.m_linearVelocity.x+=f*this.m_impulse.x;
c.m_linearVelocity.y+=f*this.m_impulse.y;
c.m_angularVelocity+=g*(d*this.m_impulse.y-e*this.m_impulse.x)
};
L.prototype.SolveVelocityConstraints=function(b){
var c=this.m_bodyB,d,e=0,f=0;
d=c.m_xf.R;
var g=this.m_localAnchor.x-c.m_sweep.localCenter.x,j=this.m_localAnchor.y-c.m_sweep.localCenter.y,e=d.col1.x*g+d.col2.x*j,j=d.col1.y*g+d.col2.y*j,g=e,e=c.m_linearVelocity.x+-c.m_angularVelocity*j,l=c.m_linearVelocity.y+c.m_angularVelocity*
g;
d=this.m_mass;
e=e+this.m_beta*this.m_C.x+this.m_gamma*this.m_impulse.x;
f=l+this.m_beta*this.m_C.y+this.m_gamma*this.m_impulse.y;
l=-(d.col1.x*e+d.col2.x*f);
f=-(d.col1.y*e+d.col2.y*f);
d=this.m_impulse.x;
e=this.m_impulse.y;
this.m_impulse.x+=l;
this.m_impulse.y+=f;
b=b.dt*this.m_maxForce;
this.m_impulse.LengthSquared()>b*b&&this.m_impulse.Multiply(b/this.m_impulse.Length());
l=this.m_impulse.x-d;
f=this.m_impulse.y-e;
c.m_linearVelocity.x+=c.m_invMass*l;
c.m_linearVelocity.y+=c.m_invMass*f;
c.m_angularVelocity+=
c.m_invI*(g*f-j*l)
};
L.prototype.SolvePositionConstraints=function(){
return!0
};
Box2D.inherit(R,Box2D.Dynamics.Joints.b2JointDef);
R.prototype.__super=Box2D.Dynamics.Joints.b2JointDef.prototype;
R.b2MouseJointDef=function(){
Box2D.Dynamics.Joints.b2JointDef.b2JointDef.apply(this,arguments);
this.target=new f
};
R.prototype.b2MouseJointDef=function(){
this.__super.b2JointDef.call(this);
this.type=l.e_mouseJoint;
this.maxForce=0;
this.frequencyHz=5;
this.dampingRatio=0.7
};
Box2D.inherit(T,Box2D.Dynamics.Joints.b2Joint);

T.prototype.__super=Box2D.Dynamics.Joints.b2Joint.prototype;
T.b2PrismaticJoint=function(){
Box2D.Dynamics.Joints.b2Joint.b2Joint.apply(this,arguments);
this.m_localAnchor1=new f;
this.m_localAnchor2=new f;
this.m_localXAxis1=new f;
this.m_localYAxis1=new f;
this.m_axis=new f;
this.m_perp=new f;
this.m_K=new d;
this.m_impulse=new g
};
T.prototype.GetAnchorA=function(){
return this.m_bodyA.GetWorldPoint(this.m_localAnchor1)
};
T.prototype.GetAnchorB=function(){
return this.m_bodyB.GetWorldPoint(this.m_localAnchor2)
};

T.prototype.GetReactionForce=function(b){
void 0===b&&(b=0);
return new f(b*(this.m_impulse.x*this.m_perp.x+(this.m_motorImpulse+this.m_impulse.z)*this.m_axis.x),b*(this.m_impulse.x*this.m_perp.y+(this.m_motorImpulse+this.m_impulse.z)*this.m_axis.y))
};
T.prototype.GetReactionTorque=function(b){
void 0===b&&(b=0);
return b*this.m_impulse.y
};
T.prototype.GetJointTranslation=function(){
var b=this.m_bodyA,c=this.m_bodyB,d=b.GetWorldPoint(this.m_localAnchor1),e=c.GetWorldPoint(this.m_localAnchor2),c=e.x-d.x,
d=e.y-d.y,b=b.GetWorldVector(this.m_localXAxis1);
return b.x*c+b.y*d
};
T.prototype.GetJointSpeed=function(){
var b=this.m_bodyA,c=this.m_bodyB,d;
d=b.m_xf.R;
var e=this.m_localAnchor1.x-b.m_sweep.localCenter.x,f=this.m_localAnchor1.y-b.m_sweep.localCenter.y,g=d.col1.x*e+d.col2.x*f,f=d.col1.y*e+d.col2.y*f,e=g;
d=c.m_xf.R;
var j=this.m_localAnchor2.x-c.m_sweep.localCenter.x,l=this.m_localAnchor2.y-c.m_sweep.localCenter.y,g=d.col1.x*j+d.col2.x*l,l=d.col1.y*j+d.col2.y*l,j=g;
d=c.m_sweep.c.x+j-(b.m_sweep.c.x+
e);
var g=c.m_sweep.c.y+l-(b.m_sweep.c.y+f),n=b.GetWorldVector(this.m_localXAxis1),p=b.m_linearVelocity,t=c.m_linearVelocity,b=b.m_angularVelocity,c=c.m_angularVelocity;
return d*-b*n.y+g*b*n.x+(n.x*(t.x+-c*l-p.x- -b*f)+n.y*(t.y+c*j-p.y-b*e))
};
T.prototype.IsLimitEnabled=function(){
return this.m_enableLimit
};
T.prototype.EnableLimit=function(b){
this.m_bodyA.SetAwake(!0);
this.m_bodyB.SetAwake(!0);
this.m_enableLimit=b
};
T.prototype.GetLowerLimit=function(){
return this.m_lowerTranslation
};
T.prototype.GetUpperLimit=
function(){
return this.m_upperTranslation
};
T.prototype.SetLimits=function(b,c){
void 0===b&&(b=0);
void 0===c&&(c=0);
this.m_bodyA.SetAwake(!0);
this.m_bodyB.SetAwake(!0);
this.m_lowerTranslation=b;
this.m_upperTranslation=c
};
T.prototype.IsMotorEnabled=function(){
return this.m_enableMotor
};
T.prototype.EnableMotor=function(b){
this.m_bodyA.SetAwake(!0);
this.m_bodyB.SetAwake(!0);
this.m_enableMotor=b
};
T.prototype.SetMotorSpeed=function(b){
void 0===b&&(b=0);
this.m_bodyA.SetAwake(!0);
this.m_bodyB.SetAwake(!0);

this.m_motorSpeed=b
};
T.prototype.GetMotorSpeed=function(){
return this.m_motorSpeed
};
T.prototype.SetMaxMotorForce=function(b){
void 0===b&&(b=0);
this.m_bodyA.SetAwake(!0);
this.m_bodyB.SetAwake(!0);
this.m_maxMotorForce=b
};
T.prototype.GetMotorForce=function(){
return this.m_motorImpulse
};
T.prototype.b2PrismaticJoint=function(b){
this.__super.b2Joint.call(this,b);
this.m_localAnchor1.SetV(b.localAnchorA);
this.m_localAnchor2.SetV(b.localAnchorB);
this.m_localXAxis1.SetV(b.localAxisA);
this.m_localYAxis1.x=-this.m_localXAxis1.y;

this.m_localYAxis1.y=this.m_localXAxis1.x;
this.m_refAngle=b.referenceAngle;
this.m_impulse.SetZero();
this.m_motorImpulse=this.m_motorMass=0;
this.m_lowerTranslation=b.lowerTranslation;
this.m_upperTranslation=b.upperTranslation;
this.m_maxMotorForce=b.maxMotorForce;
this.m_motorSpeed=b.motorSpeed;
this.m_enableLimit=b.enableLimit;
this.m_enableMotor=b.enableMotor;
this.m_limitState=l.e_inactiveLimit;
this.m_axis.SetZero();
this.m_perp.SetZero()
};
T.prototype.InitVelocityConstraints=function(c){
var d=this.m_bodyA,
f=this.m_bodyB,g,j=0;
this.m_localCenterA.SetV(d.GetLocalCenter());
this.m_localCenterB.SetV(f.GetLocalCenter());
var n=d.GetTransform();
f.GetTransform();
g=d.m_xf.R;
var p=this.m_localAnchor1.x-this.m_localCenterA.x,m=this.m_localAnchor1.y-this.m_localCenterA.y,j=g.col1.x*p+g.col2.x*m,m=g.col1.y*p+g.col2.y*m,p=j;
g=f.m_xf.R;
var u=this.m_localAnchor2.x-this.m_localCenterB.x,s=this.m_localAnchor2.y-this.m_localCenterB.y,j=g.col1.x*u+g.col2.x*s,s=g.col1.y*u+g.col2.y*s,u=j;
g=f.m_sweep.c.x+u-d.m_sweep.c.x-
p;
j=f.m_sweep.c.y+s-d.m_sweep.c.y-m;
this.m_invMassA=d.m_invMass;
this.m_invMassB=f.m_invMass;
this.m_invIA=d.m_invI;
this.m_invIB=f.m_invI;
this.m_axis.SetV(e.MulMV(n.R,this.m_localXAxis1));
this.m_a1=(g+p)*this.m_axis.y-(j+m)*this.m_axis.x;
this.m_a2=u*this.m_axis.y-s*this.m_axis.x;
this.m_motorMass=this.m_invMassA+this.m_invMassB+this.m_invIA*this.m_a1*this.m_a1+this.m_invIB*this.m_a2*this.m_a2;
this.m_motorMass>Number.MIN_VALUE&&(this.m_motorMass=1/this.m_motorMass);
this.m_perp.SetV(e.MulMV(n.R,this.m_localYAxis1));

this.m_s1=(g+p)*this.m_perp.y-(j+m)*this.m_perp.x;
this.m_s2=u*this.m_perp.y-s*this.m_perp.x;
n=this.m_invMassA;
p=this.m_invMassB;
m=this.m_invIA;
u=this.m_invIB;
this.m_K.col1.x=n+p+m*this.m_s1*this.m_s1+u*this.m_s2*this.m_s2;
this.m_K.col1.y=m*this.m_s1+u*this.m_s2;
this.m_K.col1.z=m*this.m_s1*this.m_a1+u*this.m_s2*this.m_a2;
this.m_K.col2.x=this.m_K.col1.y;
this.m_K.col2.y=m+u;
this.m_K.col2.z=m*this.m_a1+u*this.m_a2;
this.m_K.col3.x=this.m_K.col1.z;
this.m_K.col3.y=this.m_K.col2.z;
this.m_K.col3.z=n+p+m*this.m_a1*
this.m_a1+u*this.m_a2*this.m_a2;
this.m_enableLimit?(g=this.m_axis.x*g+this.m_axis.y*j,e.Abs(this.m_upperTranslation-this.m_lowerTranslation)<2*b.b2_linearSlop?this.m_limitState=l.e_equalLimits:g<=this.m_lowerTranslation?this.m_limitState!=l.e_atLowerLimit&&(this.m_limitState=l.e_atLowerLimit,this.m_impulse.z=0):g>=this.m_upperTranslation?this.m_limitState!=l.e_atUpperLimit&&(this.m_limitState=l.e_atUpperLimit,this.m_impulse.z=0):(this.m_limitState=l.e_inactiveLimit,this.m_impulse.z=0)):this.m_limitState=
l.e_inactiveLimit;
!1==this.m_enableMotor&&(this.m_motorImpulse=0);
c.warmStarting?(this.m_impulse.x*=c.dtRatio,this.m_impulse.y*=c.dtRatio,this.m_motorImpulse*=c.dtRatio,c=this.m_impulse.x*this.m_perp.x+(this.m_motorImpulse+this.m_impulse.z)*this.m_axis.x,g=this.m_impulse.x*this.m_perp.y+(this.m_motorImpulse+this.m_impulse.z)*this.m_axis.y,j=this.m_impulse.x*this.m_s1+this.m_impulse.y+(this.m_motorImpulse+this.m_impulse.z)*this.m_a1,n=this.m_impulse.x*this.m_s2+this.m_impulse.y+(this.m_motorImpulse+
this.m_impulse.z)*this.m_a2,d.m_linearVelocity.x-=this.m_invMassA*c,d.m_linearVelocity.y-=this.m_invMassA*g,d.m_angularVelocity-=this.m_invIA*j,f.m_linearVelocity.x+=this.m_invMassB*c,f.m_linearVelocity.y+=this.m_invMassB*g,f.m_angularVelocity+=this.m_invIB*n):(this.m_impulse.SetZero(),this.m_motorImpulse=0)
};
T.prototype.SolveVelocityConstraints=function(b){
var c=this.m_bodyA,d=this.m_bodyB,j=c.m_linearVelocity,n=c.m_angularVelocity,p=d.m_linearVelocity,s=d.m_angularVelocity,m=0,u=0,z=0,t=0;
this.m_enableMotor&&
this.m_limitState!=l.e_equalLimits&&(t=this.m_motorMass*(this.m_motorSpeed-(this.m_axis.x*(p.x-j.x)+this.m_axis.y*(p.y-j.y)+this.m_a2*s-this.m_a1*n)),m=this.m_motorImpulse,b=b.dt*this.m_maxMotorForce,this.m_motorImpulse=e.Clamp(this.m_motorImpulse+t,-b,b),t=this.m_motorImpulse-m,m=t*this.m_axis.x,u=t*this.m_axis.y,z=t*this.m_a1,t*=this.m_a2,j.x-=this.m_invMassA*m,j.y-=this.m_invMassA*u,n-=this.m_invIA*z,p.x+=this.m_invMassB*m,p.y+=this.m_invMassB*u,s+=this.m_invIB*t);
z=this.m_perp.x*(p.x-j.x)+this.m_perp.y*
(p.y-j.y)+this.m_s2*s-this.m_s1*n;
u=s-n;
this.m_enableLimit&&this.m_limitState!=l.e_inactiveLimit?(b=this.m_axis.x*(p.x-j.x)+this.m_axis.y*(p.y-j.y)+this.m_a2*s-this.m_a1*n,m=this.m_impulse.Copy(),b=this.m_K.Solve33(new g,-z,-u,-b),this.m_impulse.Add(b),this.m_limitState==l.e_atLowerLimit?this.m_impulse.z=e.Max(this.m_impulse.z,0):this.m_limitState==l.e_atUpperLimit&&(this.m_impulse.z=e.Min(this.m_impulse.z,0)),z=-z-(this.m_impulse.z-m.z)*this.m_K.col3.x,u=-u-(this.m_impulse.z-m.z)*this.m_K.col3.y,
u=this.m_K.Solve22(new f,z,u),u.x+=m.x,u.y+=m.y,this.m_impulse.x=u.x,this.m_impulse.y=u.y,b.x=this.m_impulse.x-m.x,b.y=this.m_impulse.y-m.y,b.z=this.m_impulse.z-m.z,m=b.x*this.m_perp.x+b.z*this.m_axis.x,u=b.x*this.m_perp.y+b.z*this.m_axis.y,z=b.x*this.m_s1+b.y+b.z*this.m_a1,t=b.x*this.m_s2+b.y+b.z*this.m_a2):(b=this.m_K.Solve22(new f,-z,-u),this.m_impulse.x+=b.x,this.m_impulse.y+=b.y,m=b.x*this.m_perp.x,u=b.x*this.m_perp.y,z=b.x*this.m_s1+b.y,t=b.x*this.m_s2+b.y);
j.x-=this.m_invMassA*m;
j.y-=this.m_invMassA*
u;
n-=this.m_invIA*z;
p.x+=this.m_invMassB*m;
p.y+=this.m_invMassB*u;
s+=this.m_invIB*t;
c.m_linearVelocity.SetV(j);
c.m_angularVelocity=n;
d.m_linearVelocity.SetV(p);
d.m_angularVelocity=s
};
T.prototype.SolvePositionConstraints=function(){
var d=this.m_bodyA,j=this.m_bodyB,l=d.m_sweep.c,n=d.m_sweep.a,p=j.m_sweep.c,s=j.m_sweep.a,z,m=0,u=0,A=0,t=0,D=0,u=!1,E=0,F=c.FromAngle(n),C=c.FromAngle(s);
z=F;
var D=this.m_localAnchor1.x-this.m_localCenterA.x,H=this.m_localAnchor1.y-this.m_localCenterA.y,m=z.col1.x*D+z.col2.x*
H,H=z.col1.y*D+z.col2.y*H,D=m;
z=C;
C=this.m_localAnchor2.x-this.m_localCenterB.x;
A=this.m_localAnchor2.y-this.m_localCenterB.y;
m=z.col1.x*C+z.col2.x*A;
A=z.col1.y*C+z.col2.y*A;
C=m;
z=p.x+C-l.x-D;
m=p.y+A-l.y-H;
if(this.m_enableLimit){
this.m_axis=e.MulMV(F,this.m_localXAxis1);
this.m_a1=(z+D)*this.m_axis.y-(m+H)*this.m_axis.x;
this.m_a2=C*this.m_axis.y-A*this.m_axis.x;
var U=this.m_axis.x*z+this.m_axis.y*m;
e.Abs(this.m_upperTranslation-this.m_lowerTranslation)<2*b.b2_linearSlop?(E=e.Clamp(U,-b.b2_maxLinearCorrection,
b.b2_maxLinearCorrection),t=e.Abs(U),u=!0):U<=this.m_lowerTranslation?(E=e.Clamp(U-this.m_lowerTranslation+b.b2_linearSlop,-b.b2_maxLinearCorrection,0),t=this.m_lowerTranslation-U,u=!0):U>=this.m_upperTranslation&&(E=e.Clamp(U-this.m_upperTranslation+b.b2_linearSlop,0,b.b2_maxLinearCorrection),t=U-this.m_upperTranslation,u=!0)
}this.m_perp=e.MulMV(F,this.m_localYAxis1);
this.m_s1=(z+D)*this.m_perp.y-(m+H)*this.m_perp.x;
this.m_s2=C*this.m_perp.y-A*this.m_perp.x;
F=new g;
H=this.m_perp.x*z+this.m_perp.y*
m;
C=s-n-this.m_refAngle;
t=e.Max(t,e.Abs(H));
D=e.Abs(C);
u?(u=this.m_invMassA,A=this.m_invMassB,z=this.m_invIA,m=this.m_invIB,this.m_K.col1.x=u+A+z*this.m_s1*this.m_s1+m*this.m_s2*this.m_s2,this.m_K.col1.y=z*this.m_s1+m*this.m_s2,this.m_K.col1.z=z*this.m_s1*this.m_a1+m*this.m_s2*this.m_a2,this.m_K.col2.x=this.m_K.col1.y,this.m_K.col2.y=z+m,this.m_K.col2.z=z*this.m_a1+m*this.m_a2,this.m_K.col3.x=this.m_K.col1.z,this.m_K.col3.y=this.m_K.col2.z,this.m_K.col3.z=u+A+z*this.m_a1*this.m_a1+m*this.m_a2*this.m_a2,
this.m_K.Solve33(F,-H,-C,-E)):(u=this.m_invMassA,A=this.m_invMassB,z=this.m_invIA,m=this.m_invIB,E=z*this.m_s1+m*this.m_s2,U=z+m,this.m_K.col1.Set(u+A+z*this.m_s1*this.m_s1+m*this.m_s2*this.m_s2,E,0),this.m_K.col2.Set(E,U,0),E=this.m_K.Solve22(new f,-H,-C),F.x=E.x,F.y=E.y,F.z=0);
E=F.x*this.m_perp.x+F.z*this.m_axis.x;
u=F.x*this.m_perp.y+F.z*this.m_axis.y;
H=F.x*this.m_s1+F.y+F.z*this.m_a1;
F=F.x*this.m_s2+F.y+F.z*this.m_a2;
l.x-=this.m_invMassA*E;
l.y-=this.m_invMassA*u;
n-=this.m_invIA*H;
p.x+=this.m_invMassB*
E;
p.y+=this.m_invMassB*u;
s+=this.m_invIB*F;
d.m_sweep.a=n;
j.m_sweep.a=s;
d.SynchronizeTransform();
j.SynchronizeTransform();
return t<=b.b2_linearSlop&&D<=b.b2_angularSlop
};
Box2D.inherit(Y,Box2D.Dynamics.Joints.b2JointDef);
Y.prototype.__super=Box2D.Dynamics.Joints.b2JointDef.prototype;
Y.b2PrismaticJointDef=function(){
Box2D.Dynamics.Joints.b2JointDef.b2JointDef.apply(this,arguments);
this.localAnchorA=new f;
this.localAnchorB=new f;
this.localAxisA=new f
};
Y.prototype.b2PrismaticJointDef=function(){
this.__super.b2JointDef.call(this);

this.type=l.e_prismaticJoint;
this.localAxisA.Set(1,0);
this.referenceAngle=0;
this.enableLimit=!1;
this.upperTranslation=this.lowerTranslation=0;
this.enableMotor=!1;
this.motorSpeed=this.maxMotorForce=0
};
Y.prototype.Initialize=function(b,c,d,e){
this.bodyA=b;
this.bodyB=c;
this.localAnchorA=this.bodyA.GetLocalPoint(d);
this.localAnchorB=this.bodyB.GetLocalPoint(d);
this.localAxisA=this.bodyA.GetLocalVector(e);
this.referenceAngle=this.bodyB.GetAngle()-this.bodyA.GetAngle()
};
Box2D.inherit(N,Box2D.Dynamics.Joints.b2Joint);

N.prototype.__super=Box2D.Dynamics.Joints.b2Joint.prototype;
N.b2PulleyJoint=function(){
Box2D.Dynamics.Joints.b2Joint.b2Joint.apply(this,arguments);
this.m_groundAnchor1=new f;
this.m_groundAnchor2=new f;
this.m_localAnchor1=new f;
this.m_localAnchor2=new f;
this.m_u1=new f;
this.m_u2=new f
};
N.prototype.GetAnchorA=function(){
return this.m_bodyA.GetWorldPoint(this.m_localAnchor1)
};
N.prototype.GetAnchorB=function(){
return this.m_bodyB.GetWorldPoint(this.m_localAnchor2)
};
N.prototype.GetReactionForce=function(b){
void 0===
b&&(b=0);
return new f(b*this.m_impulse*this.m_u2.x,b*this.m_impulse*this.m_u2.y)
};
N.prototype.GetReactionTorque=function(){
return 0
};
N.prototype.GetGroundAnchorA=function(){
var b=this.m_ground.m_xf.position.Copy();
b.Add(this.m_groundAnchor1);
return b
};
N.prototype.GetGroundAnchorB=function(){
var b=this.m_ground.m_xf.position.Copy();
b.Add(this.m_groundAnchor2);
return b
};
N.prototype.GetLength1=function(){
var b=this.m_bodyA.GetWorldPoint(this.m_localAnchor1),c=b.x-(this.m_ground.m_xf.position.x+this.m_groundAnchor1.x),
b=b.y-(this.m_ground.m_xf.position.y+this.m_groundAnchor1.y);
return Math.sqrt(c*c+b*b)
};
N.prototype.GetLength2=function(){
var b=this.m_bodyB.GetWorldPoint(this.m_localAnchor2),c=b.x-(this.m_ground.m_xf.position.x+this.m_groundAnchor2.x),b=b.y-(this.m_ground.m_xf.position.y+this.m_groundAnchor2.y);
return Math.sqrt(c*c+b*b)
};
N.prototype.GetRatio=function(){
return this.m_ratio
};
N.prototype.b2PulleyJoint=function(b){
this.__super.b2Joint.call(this,b);
this.m_ground=this.m_bodyA.m_world.m_groundBody;
this.m_groundAnchor1.x=
b.groundAnchorA.x-this.m_ground.m_xf.position.x;
this.m_groundAnchor1.y=b.groundAnchorA.y-this.m_ground.m_xf.position.y;
this.m_groundAnchor2.x=b.groundAnchorB.x-this.m_ground.m_xf.position.x;
this.m_groundAnchor2.y=b.groundAnchorB.y-this.m_ground.m_xf.position.y;
this.m_localAnchor1.SetV(b.localAnchorA);
this.m_localAnchor2.SetV(b.localAnchorB);
this.m_ratio=b.ratio;
this.m_constant=b.lengthA+this.m_ratio*b.lengthB;
this.m_maxLength1=e.Min(b.maxLengthA,this.m_constant-this.m_ratio*N.b2_minPulleyLength);

this.m_maxLength2=e.Min(b.maxLengthB,(this.m_constant-N.b2_minPulleyLength)/this.m_ratio);
this.m_limitImpulse2=this.m_limitImpulse1=this.m_impulse=0
};
N.prototype.InitVelocityConstraints=function(c){
var d=this.m_bodyA,e=this.m_bodyB,f;
f=d.m_xf.R;
var g=this.m_localAnchor1.x-d.m_sweep.localCenter.x,j=this.m_localAnchor1.y-d.m_sweep.localCenter.y,n=f.col1.x*g+f.col2.x*j,j=f.col1.y*g+f.col2.y*j,g=n;
f=e.m_xf.R;
var m=this.m_localAnchor2.x-e.m_sweep.localCenter.x,p=this.m_localAnchor2.y-e.m_sweep.localCenter.y,
n=f.col1.x*m+f.col2.x*p,p=f.col1.y*m+f.col2.y*p,m=n;
f=e.m_sweep.c.x+m;
var n=e.m_sweep.c.y+p,s=this.m_ground.m_xf.position.x+this.m_groundAnchor2.x,t=this.m_ground.m_xf.position.y+this.m_groundAnchor2.y;
this.m_u1.Set(d.m_sweep.c.x+g-(this.m_ground.m_xf.position.x+this.m_groundAnchor1.x),d.m_sweep.c.y+j-(this.m_ground.m_xf.position.y+this.m_groundAnchor1.y));
this.m_u2.Set(f-s,n-t);
f=this.m_u1.Length();
n=this.m_u2.Length();
f>b.b2_linearSlop?this.m_u1.Multiply(1/f):this.m_u1.SetZero();
n>b.b2_linearSlop?
this.m_u2.Multiply(1/n):this.m_u2.SetZero();
0<this.m_constant-f-this.m_ratio*n?(this.m_state=l.e_inactiveLimit,this.m_impulse=0):this.m_state=l.e_atUpperLimit;
f<this.m_maxLength1?(this.m_limitState1=l.e_inactiveLimit,this.m_limitImpulse1=0):this.m_limitState1=l.e_atUpperLimit;
n<this.m_maxLength2?(this.m_limitState2=l.e_inactiveLimit,this.m_limitImpulse2=0):this.m_limitState2=l.e_atUpperLimit;
f=g*this.m_u1.y-j*this.m_u1.x;
n=m*this.m_u2.y-p*this.m_u2.x;
this.m_limitMass1=d.m_invMass+d.m_invI*f*f;
this.m_limitMass2=
e.m_invMass+e.m_invI*n*n;
this.m_pulleyMass=this.m_limitMass1+this.m_ratio*this.m_ratio*this.m_limitMass2;
this.m_limitMass1=1/this.m_limitMass1;
this.m_limitMass2=1/this.m_limitMass2;
this.m_pulleyMass=1/this.m_pulleyMass;
c.warmStarting?(this.m_impulse*=c.dtRatio,this.m_limitImpulse1*=c.dtRatio,this.m_limitImpulse2*=c.dtRatio,c=(-this.m_impulse-this.m_limitImpulse1)*this.m_u1.x,f=(-this.m_impulse-this.m_limitImpulse1)*this.m_u1.y,n=(-this.m_ratio*this.m_impulse-this.m_limitImpulse2)*this.m_u2.x,s=(-this.m_ratio*
this.m_impulse-this.m_limitImpulse2)*this.m_u2.y,d.m_linearVelocity.x+=d.m_invMass*c,d.m_linearVelocity.y+=d.m_invMass*f,d.m_angularVelocity+=d.m_invI*(g*f-j*c),e.m_linearVelocity.x+=e.m_invMass*n,e.m_linearVelocity.y+=e.m_invMass*s,e.m_angularVelocity+=e.m_invI*(m*s-p*n)):this.m_limitImpulse2=this.m_limitImpulse1=this.m_impulse=0
};
N.prototype.SolveVelocityConstraints=function(){
var b=this.m_bodyA,c=this.m_bodyB,d;
d=b.m_xf.R;
var f=this.m_localAnchor1.x-b.m_sweep.localCenter.x,g=this.m_localAnchor1.y-
b.m_sweep.localCenter.y,j=d.col1.x*f+d.col2.x*g,g=d.col1.y*f+d.col2.y*g,f=j;
d=c.m_xf.R;
var n=this.m_localAnchor2.x-c.m_sweep.localCenter.x,m=this.m_localAnchor2.y-c.m_sweep.localCenter.y,j=d.col1.x*n+d.col2.x*m,m=d.col1.y*n+d.col2.y*m,n=j,p=0,s=0;
this.m_state==l.e_atUpperLimit&&(d=b.m_linearVelocity.x+-b.m_angularVelocity*g,j=b.m_linearVelocity.y+b.m_angularVelocity*f,p=c.m_linearVelocity.x+-c.m_angularVelocity*m,s=c.m_linearVelocity.y+c.m_angularVelocity*n,d=-(this.m_u1.x*d+this.m_u1.y*j)-this.m_ratio*
(this.m_u2.x*p+this.m_u2.y*s),s=this.m_pulleyMass*-d,d=this.m_impulse,this.m_impulse=e.Max(0,this.m_impulse+s),s=this.m_impulse-d,d=-s*this.m_u1.x,j=-s*this.m_u1.y,p=-this.m_ratio*s*this.m_u2.x,s=-this.m_ratio*s*this.m_u2.y,b.m_linearVelocity.x+=b.m_invMass*d,b.m_linearVelocity.y+=b.m_invMass*j,b.m_angularVelocity+=b.m_invI*(f*j-g*d),c.m_linearVelocity.x+=c.m_invMass*p,c.m_linearVelocity.y+=c.m_invMass*s,c.m_angularVelocity+=c.m_invI*(n*s-m*p));
this.m_limitState1==l.e_atUpperLimit&&(d=b.m_linearVelocity.x+
-b.m_angularVelocity*g,j=b.m_linearVelocity.y+b.m_angularVelocity*f,d=-(this.m_u1.x*d+this.m_u1.y*j),s=-this.m_limitMass1*d,d=this.m_limitImpulse1,this.m_limitImpulse1=e.Max(0,this.m_limitImpulse1+s),s=this.m_limitImpulse1-d,d=-s*this.m_u1.x,j=-s*this.m_u1.y,b.m_linearVelocity.x+=b.m_invMass*d,b.m_linearVelocity.y+=b.m_invMass*j,b.m_angularVelocity+=b.m_invI*(f*j-g*d));
this.m_limitState2==l.e_atUpperLimit&&(p=c.m_linearVelocity.x+-c.m_angularVelocity*m,s=c.m_linearVelocity.y+c.m_angularVelocity*n,
d=-(this.m_u2.x*p+this.m_u2.y*s),s=-this.m_limitMass2*d,d=this.m_limitImpulse2,this.m_limitImpulse2=e.Max(0,this.m_limitImpulse2+s),s=this.m_limitImpulse2-d,p=-s*this.m_u2.x,s=-s*this.m_u2.y,c.m_linearVelocity.x+=c.m_invMass*p,c.m_linearVelocity.y+=c.m_invMass*s,c.m_angularVelocity+=c.m_invI*(n*s-m*p))
};
N.prototype.SolvePositionConstraints=function(){
var c=this.m_bodyA,d=this.m_bodyB,f,g=this.m_ground.m_xf.position.x+this.m_groundAnchor1.x,j=this.m_ground.m_xf.position.y+this.m_groundAnchor1.y,n=
this.m_ground.m_xf.position.x+this.m_groundAnchor2.x,p=this.m_ground.m_xf.position.y+this.m_groundAnchor2.y,m=0,s=0,z=0,t=0,A=0,D=0,E=0,C=0;
this.m_state==l.e_atUpperLimit&&(f=c.m_xf.R,m=this.m_localAnchor1.x-c.m_sweep.localCenter.x,s=this.m_localAnchor1.y-c.m_sweep.localCenter.y,A=f.col1.x*m+f.col2.x*s,s=f.col1.y*m+f.col2.y*s,m=A,f=d.m_xf.R,z=this.m_localAnchor2.x-d.m_sweep.localCenter.x,t=this.m_localAnchor2.y-d.m_sweep.localCenter.y,A=f.col1.x*z+f.col2.x*t,t=f.col1.y*z+f.col2.y*t,z=A,f=c.m_sweep.c.x+
m,A=c.m_sweep.c.y+s,D=d.m_sweep.c.x+z,E=d.m_sweep.c.y+t,this.m_u1.Set(f-g,A-j),this.m_u2.Set(D-n,E-p),f=this.m_u1.Length(),A=this.m_u2.Length(),f>b.b2_linearSlop?this.m_u1.Multiply(1/f):this.m_u1.SetZero(),A>b.b2_linearSlop?this.m_u2.Multiply(1/A):this.m_u2.SetZero(),f=this.m_constant-f-this.m_ratio*A,C=e.Max(C,-f),f=e.Clamp(f+b.b2_linearSlop,-b.b2_maxLinearCorrection,0),E=-this.m_pulleyMass*f,f=-E*this.m_u1.x,A=-E*this.m_u1.y,D=-this.m_ratio*E*this.m_u2.x,E=-this.m_ratio*E*this.m_u2.y,c.m_sweep.c.x+=
c.m_invMass*f,c.m_sweep.c.y+=c.m_invMass*A,c.m_sweep.a+=c.m_invI*(m*A-s*f),d.m_sweep.c.x+=d.m_invMass*D,d.m_sweep.c.y+=d.m_invMass*E,d.m_sweep.a+=d.m_invI*(z*E-t*D),c.SynchronizeTransform(),d.SynchronizeTransform());
this.m_limitState1==l.e_atUpperLimit&&(f=c.m_xf.R,m=this.m_localAnchor1.x-c.m_sweep.localCenter.x,s=this.m_localAnchor1.y-c.m_sweep.localCenter.y,A=f.col1.x*m+f.col2.x*s,s=f.col1.y*m+f.col2.y*s,m=A,f=c.m_sweep.c.x+m,A=c.m_sweep.c.y+s,this.m_u1.Set(f-g,A-j),f=this.m_u1.Length(),f>b.b2_linearSlop?
(this.m_u1.x*=1/f,this.m_u1.y*=1/f):this.m_u1.SetZero(),f=this.m_maxLength1-f,C=e.Max(C,-f),f=e.Clamp(f+b.b2_linearSlop,-b.b2_maxLinearCorrection,0),E=-this.m_limitMass1*f,f=-E*this.m_u1.x,A=-E*this.m_u1.y,c.m_sweep.c.x+=c.m_invMass*f,c.m_sweep.c.y+=c.m_invMass*A,c.m_sweep.a+=c.m_invI*(m*A-s*f),c.SynchronizeTransform());
this.m_limitState2==l.e_atUpperLimit&&(f=d.m_xf.R,z=this.m_localAnchor2.x-d.m_sweep.localCenter.x,t=this.m_localAnchor2.y-d.m_sweep.localCenter.y,A=f.col1.x*z+f.col2.x*t,t=f.col1.y*
z+f.col2.y*t,z=A,D=d.m_sweep.c.x+z,E=d.m_sweep.c.y+t,this.m_u2.Set(D-n,E-p),A=this.m_u2.Length(),A>b.b2_linearSlop?(this.m_u2.x*=1/A,this.m_u2.y*=1/A):this.m_u2.SetZero(),f=this.m_maxLength2-A,C=e.Max(C,-f),f=e.Clamp(f+b.b2_linearSlop,-b.b2_maxLinearCorrection,0),E=-this.m_limitMass2*f,D=-E*this.m_u2.x,E=-E*this.m_u2.y,d.m_sweep.c.x+=d.m_invMass*D,d.m_sweep.c.y+=d.m_invMass*E,d.m_sweep.a+=d.m_invI*(z*E-t*D),d.SynchronizeTransform());
return C<b.b2_linearSlop
};
Box2D.postDefs.push(function(){
Box2D.Dynamics.Joints.b2PulleyJoint.b2_minPulleyLength=
2
});
Box2D.inherit(ba,Box2D.Dynamics.Joints.b2JointDef);
ba.prototype.__super=Box2D.Dynamics.Joints.b2JointDef.prototype;
ba.b2PulleyJointDef=function(){
Box2D.Dynamics.Joints.b2JointDef.b2JointDef.apply(this,arguments);
this.groundAnchorA=new f;
this.groundAnchorB=new f;
this.localAnchorA=new f;
this.localAnchorB=new f
};
ba.prototype.b2PulleyJointDef=function(){
this.__super.b2JointDef.call(this);
this.type=l.e_pulleyJoint;
this.groundAnchorA.Set(-1,1);
this.groundAnchorB.Set(1,1);
this.localAnchorA.Set(-1,0);

this.localAnchorB.Set(1,0);
this.maxLengthB=this.lengthB=this.maxLengthA=this.lengthA=0;
this.ratio=1;
this.collideConnected=!0
};
ba.prototype.Initialize=function(b,c,d,e,f,g,j){
void 0===j&&(j=0);
this.bodyA=b;
this.bodyB=c;
this.groundAnchorA.SetV(d);
this.groundAnchorB.SetV(e);
this.localAnchorA=this.bodyA.GetLocalPoint(f);
this.localAnchorB=this.bodyB.GetLocalPoint(g);
b=f.x-d.x;
d=f.y-d.y;
this.lengthA=Math.sqrt(b*b+d*d);
d=g.x-e.x;
e=g.y-e.y;
this.lengthB=Math.sqrt(d*d+e*e);
this.ratio=j;
j=this.lengthA+this.ratio*
this.lengthB;
this.maxLengthA=j-this.ratio*N.b2_minPulleyLength;
this.maxLengthB=(j-N.b2_minPulleyLength)/this.ratio
};
Box2D.inherit(P,Box2D.Dynamics.Joints.b2Joint);
P.prototype.__super=Box2D.Dynamics.Joints.b2Joint.prototype;
P.b2RevoluteJoint=function(){
Box2D.Dynamics.Joints.b2Joint.b2Joint.apply(this,arguments);
this.K=new c;
this.K1=new c;
this.K2=new c;
this.K3=new c;
this.impulse3=new g;
this.impulse2=new f;
this.reduced=new f;
this.m_localAnchor1=new f;
this.m_localAnchor2=new f;
this.m_impulse=new g;
this.m_mass=
new d
};
P.prototype.GetAnchorA=function(){
return this.m_bodyA.GetWorldPoint(this.m_localAnchor1)
};
P.prototype.GetAnchorB=function(){
return this.m_bodyB.GetWorldPoint(this.m_localAnchor2)
};
P.prototype.GetReactionForce=function(b){
void 0===b&&(b=0);
return new f(b*this.m_impulse.x,b*this.m_impulse.y)
};
P.prototype.GetReactionTorque=function(b){
void 0===b&&(b=0);
return b*this.m_impulse.z
};
P.prototype.GetJointAngle=function(){
return this.m_bodyB.m_sweep.a-this.m_bodyA.m_sweep.a-this.m_referenceAngle
};
P.prototype.GetJointSpeed=
function(){
return this.m_bodyB.m_angularVelocity-this.m_bodyA.m_angularVelocity
};
P.prototype.IsLimitEnabled=function(){
return this.m_enableLimit
};
P.prototype.EnableLimit=function(b){
this.m_enableLimit=b
};
P.prototype.GetLowerLimit=function(){
return this.m_lowerAngle
};
P.prototype.GetUpperLimit=function(){
return this.m_upperAngle
};
P.prototype.SetLimits=function(b,c){
void 0===b&&(b=0);
void 0===c&&(c=0);
this.m_lowerAngle=b;
this.m_upperAngle=c
};
P.prototype.IsMotorEnabled=function(){
this.m_bodyA.SetAwake(!0);

this.m_bodyB.SetAwake(!0);
return this.m_enableMotor
};
P.prototype.EnableMotor=function(b){
this.m_enableMotor=b
};
P.prototype.SetMotorSpeed=function(b){
void 0===b&&(b=0);
this.m_bodyA.SetAwake(!0);
this.m_bodyB.SetAwake(!0);
this.m_motorSpeed=b
};
P.prototype.GetMotorSpeed=function(){
return this.m_motorSpeed
};
P.prototype.SetMaxMotorTorque=function(b){
void 0===b&&(b=0);
this.m_maxMotorTorque=b
};
P.prototype.GetMotorTorque=function(){
return this.m_maxMotorTorque
};
P.prototype.b2RevoluteJoint=function(b){
this.__super.b2Joint.call(this,
b);
this.m_localAnchor1.SetV(b.localAnchorA);
this.m_localAnchor2.SetV(b.localAnchorB);
this.m_referenceAngle=b.referenceAngle;
this.m_impulse.SetZero();
this.m_motorImpulse=0;
this.m_lowerAngle=b.lowerAngle;
this.m_upperAngle=b.upperAngle;
this.m_maxMotorTorque=b.maxMotorTorque;
this.m_motorSpeed=b.motorSpeed;
this.m_enableLimit=b.enableLimit;
this.m_enableMotor=b.enableMotor;
this.m_limitState=l.e_inactiveLimit
};
P.prototype.InitVelocityConstraints=function(c){
var d=this.m_bodyA,f=this.m_bodyB,g,j=0;
g=d.m_xf.R;

var n=this.m_localAnchor1.x-d.m_sweep.localCenter.x,p=this.m_localAnchor1.y-d.m_sweep.localCenter.y,j=g.col1.x*n+g.col2.x*p,p=g.col1.y*n+g.col2.y*p,n=j;
g=f.m_xf.R;
var m=this.m_localAnchor2.x-f.m_sweep.localCenter.x,s=this.m_localAnchor2.y-f.m_sweep.localCenter.y,j=g.col1.x*m+g.col2.x*s,s=g.col1.y*m+g.col2.y*s,m=j;
g=d.m_invMass;
var j=f.m_invMass,z=d.m_invI,t=f.m_invI;
this.m_mass.col1.x=g+j+p*p*z+s*s*t;
this.m_mass.col2.x=-p*n*z-s*m*t;
this.m_mass.col3.x=-p*z-s*t;
this.m_mass.col1.y=this.m_mass.col2.x;

this.m_mass.col2.y=g+j+n*n*z+m*m*t;
this.m_mass.col3.y=n*z+m*t;
this.m_mass.col1.z=this.m_mass.col3.x;
this.m_mass.col2.z=this.m_mass.col3.y;
this.m_mass.col3.z=z+t;
this.m_motorMass=1/(z+t);
!1==this.m_enableMotor&&(this.m_motorImpulse=0);
if(this.m_enableLimit){
var A=f.m_sweep.a-d.m_sweep.a-this.m_referenceAngle;
e.Abs(this.m_upperAngle-this.m_lowerAngle)<2*b.b2_angularSlop?this.m_limitState=l.e_equalLimits:A<=this.m_lowerAngle?(this.m_limitState!=l.e_atLowerLimit&&(this.m_impulse.z=0),this.m_limitState=
l.e_atLowerLimit):A>=this.m_upperAngle?(this.m_limitState!=l.e_atUpperLimit&&(this.m_impulse.z=0),this.m_limitState=l.e_atUpperLimit):(this.m_limitState=l.e_inactiveLimit,this.m_impulse.z=0)
}else this.m_limitState=l.e_inactiveLimit;
c.warmStarting?(this.m_impulse.x*=c.dtRatio,this.m_impulse.y*=c.dtRatio,this.m_motorImpulse*=c.dtRatio,c=this.m_impulse.x,A=this.m_impulse.y,d.m_linearVelocity.x-=g*c,d.m_linearVelocity.y-=g*A,d.m_angularVelocity-=z*(n*A-p*c+this.m_motorImpulse+this.m_impulse.z),f.m_linearVelocity.x+=
j*c,f.m_linearVelocity.y+=j*A,f.m_angularVelocity+=t*(m*A-s*c+this.m_motorImpulse+this.m_impulse.z)):(this.m_impulse.SetZero(),this.m_motorImpulse=0)
};
P.prototype.SolveVelocityConstraints=function(b){
var c=this.m_bodyA,d=this.m_bodyB,f=0,g=0,j=0,n=0,m=0,p=c.m_linearVelocity,s=c.m_angularVelocity,t=d.m_linearVelocity,z=d.m_angularVelocity,A=c.m_invMass,D=d.m_invMass,C=c.m_invI,H=d.m_invI;
this.m_enableMotor&&this.m_limitState!=l.e_equalLimits&&(g=this.m_motorMass*-(z-s-this.m_motorSpeed),j=this.m_motorImpulse,
n=b.dt*this.m_maxMotorTorque,this.m_motorImpulse=e.Clamp(this.m_motorImpulse+g,-n,n),g=this.m_motorImpulse-j,s-=C*g,z+=H*g);
if(this.m_enableLimit&&this.m_limitState!=l.e_inactiveLimit){
b=c.m_xf.R;
g=this.m_localAnchor1.x-c.m_sweep.localCenter.x;
j=this.m_localAnchor1.y-c.m_sweep.localCenter.y;
f=b.col1.x*g+b.col2.x*j;
j=b.col1.y*g+b.col2.y*j;
g=f;
b=d.m_xf.R;
n=this.m_localAnchor2.x-d.m_sweep.localCenter.x;
m=this.m_localAnchor2.y-d.m_sweep.localCenter.y;
f=b.col1.x*n+b.col2.x*m;
m=b.col1.y*n+b.col2.y*m;
n=
f;
b=t.x+-z*m-p.x- -s*j;
var U=t.y+z*n-p.y-s*g;
this.m_mass.Solve33(this.impulse3,-b,-U,-(z-s));
this.m_limitState==l.e_equalLimits?this.m_impulse.Add(this.impulse3):this.m_limitState==l.e_atLowerLimit?(f=this.m_impulse.z+this.impulse3.z,0>f&&(this.m_mass.Solve22(this.reduced,-b,-U),this.impulse3.x=this.reduced.x,this.impulse3.y=this.reduced.y,this.impulse3.z=-this.m_impulse.z,this.m_impulse.x+=this.reduced.x,this.m_impulse.y+=this.reduced.y,this.m_impulse.z=0)):this.m_limitState==l.e_atUpperLimit&&(f=
this.m_impulse.z+this.impulse3.z,0<f&&(this.m_mass.Solve22(this.reduced,-b,-U),this.impulse3.x=this.reduced.x,this.impulse3.y=this.reduced.y,this.impulse3.z=-this.m_impulse.z,this.m_impulse.x+=this.reduced.x,this.m_impulse.y+=this.reduced.y,this.m_impulse.z=0));
p.x-=A*this.impulse3.x;
p.y-=A*this.impulse3.y;
s-=C*(g*this.impulse3.y-j*this.impulse3.x+this.impulse3.z);
t.x+=D*this.impulse3.x;
t.y+=D*this.impulse3.y;
z+=H*(n*this.impulse3.y-m*this.impulse3.x+this.impulse3.z)
}else b=c.m_xf.R,g=this.m_localAnchor1.x-
c.m_sweep.localCenter.x,j=this.m_localAnchor1.y-c.m_sweep.localCenter.y,f=b.col1.x*g+b.col2.x*j,j=b.col1.y*g+b.col2.y*j,g=f,b=d.m_xf.R,n=this.m_localAnchor2.x-d.m_sweep.localCenter.x,m=this.m_localAnchor2.y-d.m_sweep.localCenter.y,f=b.col1.x*n+b.col2.x*m,m=b.col1.y*n+b.col2.y*m,n=f,this.m_mass.Solve22(this.impulse2,-(t.x+-z*m-p.x- -s*j),-(t.y+z*n-p.y-s*g)),this.m_impulse.x+=this.impulse2.x,this.m_impulse.y+=this.impulse2.y,p.x-=A*this.impulse2.x,p.y-=A*this.impulse2.y,s-=C*(g*this.impulse2.y-j*this.impulse2.x),
t.x+=D*this.impulse2.x,t.y+=D*this.impulse2.y,z+=H*(n*this.impulse2.y-m*this.impulse2.x);
c.m_linearVelocity.SetV(p);
c.m_angularVelocity=s;
d.m_linearVelocity.SetV(t);
d.m_angularVelocity=z
};
P.prototype.SolvePositionConstraints=function(){
var c=0,d,f=this.m_bodyA,g=this.m_bodyB,j=0,n=0,p=0,m=0;
if(this.m_enableLimit&&this.m_limitState!=l.e_inactiveLimit){
var c=g.m_sweep.a-f.m_sweep.a-this.m_referenceAngle,s=0;
this.m_limitState==l.e_equalLimits?(c=e.Clamp(c-this.m_lowerAngle,-b.b2_maxAngularCorrection,
b.b2_maxAngularCorrection),s=-this.m_motorMass*c,j=e.Abs(c)):this.m_limitState==l.e_atLowerLimit?(c-=this.m_lowerAngle,j=-c,c=e.Clamp(c+b.b2_angularSlop,-b.b2_maxAngularCorrection,0),s=-this.m_motorMass*c):this.m_limitState==l.e_atUpperLimit&&(j=c-=this.m_upperAngle,c=e.Clamp(c-b.b2_angularSlop,0,b.b2_maxAngularCorrection),s=-this.m_motorMass*c);
f.m_sweep.a-=f.m_invI*s;
g.m_sweep.a+=g.m_invI*s;
f.SynchronizeTransform();
g.SynchronizeTransform()
}d=f.m_xf.R;
s=this.m_localAnchor1.x-f.m_sweep.localCenter.x;

c=this.m_localAnchor1.y-f.m_sweep.localCenter.y;
n=d.col1.x*s+d.col2.x*c;
c=d.col1.y*s+d.col2.y*c;
s=n;
d=g.m_xf.R;
var z=this.m_localAnchor2.x-g.m_sweep.localCenter.x,t=this.m_localAnchor2.y-g.m_sweep.localCenter.y,n=d.col1.x*z+d.col2.x*t,t=d.col1.y*z+d.col2.y*t,z=n,p=g.m_sweep.c.x+z-f.m_sweep.c.x-s,m=g.m_sweep.c.y+t-f.m_sweep.c.y-c,A=p*p+m*m;
d=Math.sqrt(A);
var n=f.m_invMass,D=g.m_invMass,E=f.m_invI,C=g.m_invI,H=10*b.b2_linearSlop;
A>H*H&&(A=1/(n+D),p=A*-p,m=A*-m,f.m_sweep.c.x-=0.5*n*p,f.m_sweep.c.y-=
0.5*n*m,g.m_sweep.c.x+=0.5*D*p,g.m_sweep.c.y+=0.5*D*m,p=g.m_sweep.c.x+z-f.m_sweep.c.x-s,m=g.m_sweep.c.y+t-f.m_sweep.c.y-c);
this.K1.col1.x=n+D;
this.K1.col2.x=0;
this.K1.col1.y=0;
this.K1.col2.y=n+D;
this.K2.col1.x=E*c*c;
this.K2.col2.x=-E*s*c;
this.K2.col1.y=-E*s*c;
this.K2.col2.y=E*s*s;
this.K3.col1.x=C*t*t;
this.K3.col2.x=-C*z*t;
this.K3.col1.y=-C*z*t;
this.K3.col2.y=C*z*z;
this.K.SetM(this.K1);
this.K.AddM(this.K2);
this.K.AddM(this.K3);
this.K.Solve(P.tImpulse,-p,-m);
p=P.tImpulse.x;
m=P.tImpulse.y;
f.m_sweep.c.x-=
f.m_invMass*p;
f.m_sweep.c.y-=f.m_invMass*m;
f.m_sweep.a-=f.m_invI*(s*m-c*p);
g.m_sweep.c.x+=g.m_invMass*p;
g.m_sweep.c.y+=g.m_invMass*m;
g.m_sweep.a+=g.m_invI*(z*m-t*p);
f.SynchronizeTransform();
g.SynchronizeTransform();
return d<=b.b2_linearSlop&&j<=b.b2_angularSlop
};
Box2D.postDefs.push(function(){
Box2D.Dynamics.Joints.b2RevoluteJoint.tImpulse=new f
});
Box2D.inherit(O,Box2D.Dynamics.Joints.b2JointDef);
O.prototype.__super=Box2D.Dynamics.Joints.b2JointDef.prototype;
O.b2RevoluteJointDef=function(){
Box2D.Dynamics.Joints.b2JointDef.b2JointDef.apply(this,
arguments);
this.localAnchorA=new f;
this.localAnchorB=new f
};
O.prototype.b2RevoluteJointDef=function(){
this.__super.b2JointDef.call(this);
this.type=l.e_revoluteJoint;
this.localAnchorA.Set(0,0);
this.localAnchorB.Set(0,0);
this.motorSpeed=this.maxMotorTorque=this.upperAngle=this.lowerAngle=this.referenceAngle=0;
this.enableMotor=this.enableLimit=!1
};
O.prototype.Initialize=function(b,c,d){
this.bodyA=b;
this.bodyB=c;
this.localAnchorA=this.bodyA.GetLocalPoint(d);
this.localAnchorB=this.bodyB.GetLocalPoint(d);

this.referenceAngle=this.bodyB.GetAngle()-this.bodyA.GetAngle()
};
Box2D.inherit(fa,Box2D.Dynamics.Joints.b2Joint);
fa.prototype.__super=Box2D.Dynamics.Joints.b2Joint.prototype;
fa.b2WeldJoint=function(){
Box2D.Dynamics.Joints.b2Joint.b2Joint.apply(this,arguments);
this.m_localAnchorA=new f;
this.m_localAnchorB=new f;
this.m_impulse=new g;
this.m_mass=new d
};
fa.prototype.GetAnchorA=function(){
return this.m_bodyA.GetWorldPoint(this.m_localAnchorA)
};
fa.prototype.GetAnchorB=function(){
return this.m_bodyB.GetWorldPoint(this.m_localAnchorB)
};

fa.prototype.GetReactionForce=function(b){
void 0===b&&(b=0);
return new f(b*this.m_impulse.x,b*this.m_impulse.y)
};
fa.prototype.GetReactionTorque=function(b){
void 0===b&&(b=0);
return b*this.m_impulse.z
};
fa.prototype.b2WeldJoint=function(b){
this.__super.b2Joint.call(this,b);
this.m_localAnchorA.SetV(b.localAnchorA);
this.m_localAnchorB.SetV(b.localAnchorB);
this.m_referenceAngle=b.referenceAngle;
this.m_impulse.SetZero();
this.m_mass=new d
};
fa.prototype.InitVelocityConstraints=function(b){
var c,d=0,e=this.m_bodyA,
f=this.m_bodyB;
c=e.m_xf.R;
var g=this.m_localAnchorA.x-e.m_sweep.localCenter.x,j=this.m_localAnchorA.y-e.m_sweep.localCenter.y,d=c.col1.x*g+c.col2.x*j,j=c.col1.y*g+c.col2.y*j,g=d;
c=f.m_xf.R;
var l=this.m_localAnchorB.x-f.m_sweep.localCenter.x,n=this.m_localAnchorB.y-f.m_sweep.localCenter.y,d=c.col1.x*l+c.col2.x*n,n=c.col1.y*l+c.col2.y*n,l=d;
c=e.m_invMass;
var d=f.m_invMass,p=e.m_invI,s=f.m_invI;
this.m_mass.col1.x=c+d+j*j*p+n*n*s;
this.m_mass.col2.x=-j*g*p-n*l*s;
this.m_mass.col3.x=-j*p-n*s;
this.m_mass.col1.y=
this.m_mass.col2.x;
this.m_mass.col2.y=c+d+g*g*p+l*l*s;
this.m_mass.col3.y=g*p+l*s;
this.m_mass.col1.z=this.m_mass.col3.x;
this.m_mass.col2.z=this.m_mass.col3.y;
this.m_mass.col3.z=p+s;
b.warmStarting?(this.m_impulse.x*=b.dtRatio,this.m_impulse.y*=b.dtRatio,this.m_impulse.z*=b.dtRatio,e.m_linearVelocity.x-=c*this.m_impulse.x,e.m_linearVelocity.y-=c*this.m_impulse.y,e.m_angularVelocity-=p*(g*this.m_impulse.y-j*this.m_impulse.x+this.m_impulse.z),f.m_linearVelocity.x+=d*this.m_impulse.x,f.m_linearVelocity.y+=
d*this.m_impulse.y,f.m_angularVelocity+=s*(l*this.m_impulse.y-n*this.m_impulse.x+this.m_impulse.z)):this.m_impulse.SetZero()
};
fa.prototype.SolveVelocityConstraints=function(){
var b,c=0,d=this.m_bodyA,e=this.m_bodyB,f=d.m_linearVelocity,j=d.m_angularVelocity,l=e.m_linearVelocity,m=e.m_angularVelocity,n=d.m_invMass,p=e.m_invMass,s=d.m_invI,z=e.m_invI;
b=d.m_xf.R;
var A=this.m_localAnchorA.x-d.m_sweep.localCenter.x,D=this.m_localAnchorA.y-d.m_sweep.localCenter.y,c=b.col1.x*A+b.col2.x*D,D=b.col1.y*A+b.col2.y*
D,A=c;
b=e.m_xf.R;
var C=this.m_localAnchorB.x-e.m_sweep.localCenter.x,H=this.m_localAnchorB.y-e.m_sweep.localCenter.y,c=b.col1.x*C+b.col2.x*H,H=b.col1.y*C+b.col2.y*H,C=c;
b=l.x-m*H-f.x+j*D;
var c=l.y+m*C-f.y-j*A,U=m-j,da=new g;
this.m_mass.Solve33(da,-b,-c,-U);
this.m_impulse.Add(da);
f.x-=n*da.x;
f.y-=n*da.y;
j-=s*(A*da.y-D*da.x+da.z);
l.x+=p*da.x;
l.y+=p*da.y;
m+=z*(C*da.y-H*da.x+da.z);
d.m_angularVelocity=j;
e.m_angularVelocity=m
};
fa.prototype.SolvePositionConstraints=function(){
var c,d=0,f=this.m_bodyA,j=
this.m_bodyB;
c=f.m_xf.R;
var l=this.m_localAnchorA.x-f.m_sweep.localCenter.x,n=this.m_localAnchorA.y-f.m_sweep.localCenter.y,d=c.col1.x*l+c.col2.x*n,n=c.col1.y*l+c.col2.y*n,l=d;
c=j.m_xf.R;
var p=this.m_localAnchorB.x-j.m_sweep.localCenter.x,m=this.m_localAnchorB.y-j.m_sweep.localCenter.y,d=c.col1.x*p+c.col2.x*m,m=c.col1.y*p+c.col2.y*m,p=d;
c=f.m_invMass;
var d=j.m_invMass,s=f.m_invI,z=j.m_invI,t=j.m_sweep.c.x+p-f.m_sweep.c.x-l,A=j.m_sweep.c.y+m-f.m_sweep.c.y-n,D=j.m_sweep.a-f.m_sweep.a-this.m_referenceAngle,
E=10*b.b2_linearSlop,C=Math.sqrt(t*t+A*A),H=e.Abs(D);
C>E&&(s*=1,z*=1);
this.m_mass.col1.x=c+d+n*n*s+m*m*z;
this.m_mass.col2.x=-n*l*s-m*p*z;
this.m_mass.col3.x=-n*s-m*z;
this.m_mass.col1.y=this.m_mass.col2.x;
this.m_mass.col2.y=c+d+l*l*s+p*p*z;
this.m_mass.col3.y=l*s+p*z;
this.m_mass.col1.z=this.m_mass.col3.x;
this.m_mass.col2.z=this.m_mass.col3.y;
this.m_mass.col3.z=s+z;
E=new g;
this.m_mass.Solve33(E,-t,-A,-D);
f.m_sweep.c.x-=c*E.x;
f.m_sweep.c.y-=c*E.y;
f.m_sweep.a-=s*(l*E.y-n*E.x+E.z);
j.m_sweep.c.x+=d*E.x;
j.m_sweep.c.y+=
d*E.y;
j.m_sweep.a+=z*(p*E.y-m*E.x+E.z);
f.SynchronizeTransform();
j.SynchronizeTransform();
return C<=b.b2_linearSlop&&H<=b.b2_angularSlop
};
Box2D.inherit(Z,Box2D.Dynamics.Joints.b2JointDef);
Z.prototype.__super=Box2D.Dynamics.Joints.b2JointDef.prototype;
Z.b2WeldJointDef=function(){
Box2D.Dynamics.Joints.b2JointDef.b2JointDef.apply(this,arguments);
this.localAnchorA=new f;
this.localAnchorB=new f
};
Z.prototype.b2WeldJointDef=function(){
this.__super.b2JointDef.call(this);
this.type=l.e_weldJoint;
this.referenceAngle=
0
};
Z.prototype.Initialize=function(b,c,d){
this.bodyA=b;
this.bodyB=c;
this.localAnchorA.SetV(this.bodyA.GetLocalPoint(d));
this.localAnchorB.SetV(this.bodyB.GetLocalPoint(d));
this.referenceAngle=this.bodyB.GetAngle()-this.bodyA.GetAngle()
}
})();

(function(){
var b=Box2D.Dynamics.b2DebugDraw;
b.b2DebugDraw=function(){
this.m_xformScale=this.m_fillAlpha=this.m_alpha=this.m_lineThickness=this.m_drawScale=1;
var b=this;
this.m_sprite={
graphics:{
clear:function(){
b.m_ctx.clearRect(0,0,b.m_ctx.canvas.width,b.m_ctx.canvas.height)
}
}
}
};
b.prototype._color=function(b,d){
return"rgba("+((b&16711680)>>16)+","+((b&65280)>>8)+","+(b&255)+","+d+")"
};
b.prototype.b2DebugDraw=function(){
this.m_drawFlags=0
};
b.prototype.SetFlags=function(b){
void 0===b&&(b=0);
this.m_drawFlags=
b
};
b.prototype.GetFlags=function(){
return this.m_drawFlags
};
b.prototype.AppendFlags=function(b){
void 0===b&&(b=0);
this.m_drawFlags|=b
};
b.prototype.ClearFlags=function(b){
void 0===b&&(b=0);
this.m_drawFlags&=~b
};
b.prototype.SetSprite=function(b){
this.m_ctx=b
};
b.prototype.GetSprite=function(){
return this.m_ctx
};
b.prototype.SetDrawScale=function(b){
void 0===b&&(b=0);
this.m_drawScale=b
};
b.prototype.GetDrawScale=function(){
return this.m_drawScale
};
b.prototype.SetLineThickness=function(b){
void 0===b&&(b=
0);
this.m_lineThickness=b;
this.m_ctx.strokeWidth=b
};
b.prototype.GetLineThickness=function(){
return this.m_lineThickness
};
b.prototype.SetAlpha=function(b){
void 0===b&&(b=0);
this.m_alpha=b
};
b.prototype.GetAlpha=function(){
return this.m_alpha
};
b.prototype.SetFillAlpha=function(b){
void 0===b&&(b=0);
this.m_fillAlpha=b
};
b.prototype.GetFillAlpha=function(){
return this.m_fillAlpha
};
b.prototype.SetXFormScale=function(b){
void 0===b&&(b=0);
this.m_xformScale=b
};
b.prototype.GetXFormScale=function(){
return this.m_xformScale
};

b.prototype.DrawPolygon=function(b,d,e){
if(d){
var f=this.m_ctx,g=this.m_drawScale;
f.beginPath();
f.strokeStyle=this._color(e.color,this.m_alpha);
f.moveTo(b[0].x*g,b[0].y*g);
for(e=1;
e<d;
e++)f.lineTo(b[e].x*g,b[e].y*g);
f.lineTo(b[0].x*g,b[0].y*g);
f.closePath();
f.stroke()
}
};
b.prototype.DrawSolidPolygon=function(b,d,e){
if(d){
var f=this.m_ctx,g=this.m_drawScale;
f.beginPath();
f.strokeStyle=this._color(e.color,this.m_alpha);
f.fillStyle=this._color(e.color,this.m_fillAlpha);
f.moveTo(b[0].x*g,b[0].y*g);
for(e=
1;
e<d;
e++)f.lineTo(b[e].x*g,b[e].y*g);
f.lineTo(b[0].x*g,b[0].y*g);
f.closePath();
f.fill();
f.stroke()
}
};
b.prototype.DrawCircle=function(b,d,e){
if(d){
var f=this.m_ctx,g=this.m_drawScale;
f.beginPath();
f.strokeStyle=this._color(e.color,this.m_alpha);
f.arc(b.x*g,b.y*g,d*g,0,2*Math.PI,!0);
f.closePath();
f.stroke()
}
};
b.prototype.DrawSolidCircle=function(b,d,e,f){
if(d){
var g=this.m_ctx,p=this.m_drawScale,n=b.x*p,j=b.y*p;
g.moveTo(0,0);
g.beginPath();
g.strokeStyle=this._color(f.color,this.m_alpha);
g.fillStyle=
this._color(f.color,this.m_fillAlpha);
g.arc(n,j,d*p,0,2*Math.PI,!0);
g.moveTo(n,j);
g.lineTo((b.x+e.x*d)*p,(b.y+e.y*d)*p);
g.closePath();
g.fill();
g.stroke()
}
};
b.prototype.DrawSegment=function(b,d,e){
var f=this.m_ctx,g=this.m_drawScale;
f.strokeStyle=this._color(e.color,this.m_alpha);
f.beginPath();
f.moveTo(b.x*g,b.y*g);
f.lineTo(d.x*g,d.y*g);
f.closePath();
f.stroke()
};
b.prototype.DrawTransform=function(b){
var d=this.m_ctx,e=this.m_drawScale;
d.beginPath();
d.strokeStyle=this._color(16711680,this.m_alpha);

d.moveTo(b.position.x*e,b.position.y*e);
d.lineTo((b.position.x+this.m_xformScale*b.R.col1.x)*e,(b.position.y+this.m_xformScale*b.R.col1.y)*e);
d.strokeStyle=this._color(65280,this.m_alpha);
d.moveTo(b.position.x*e,b.position.y*e);
d.lineTo((b.position.x+this.m_xformScale*b.R.col2.x)*e,(b.position.y+this.m_xformScale*b.R.col2.y)*e);
d.closePath();
d.stroke()
}
})();
var i;
for(i=0;
i<Box2D.postDefs.length;
++i)Box2D.postDefs[i]();
delete Box2D.postDefs;
"undefined"!=typeof global&&(global.Box2D=Box2D);

ig.baked=!0;
ig.module("plugins.box2d.lib").defines(function(){

});
ig.baked=!0;

ig.module("plugins.box2d.game").requires("plugins.box2d.lib","impact.game").defines(function(){
ig.Box2DGame=ig.Game.extend({
collisionRects:[],debugCollisionRects:!1,worldVelocityIterations:6,worldPositionIterations:6,updateTimestep:1/60,updateTimestepAccumulator:0,updateTimestepAccumulatorRatio:0,lastUpdateTime:-1,nWorldSteps:0,bodyDestroyQueue:[],defaultTileSegmentsDef:{

},defaultTileVerticesDef:{

},loadLevel:function(b){
this.collisionMap=ig.CollisionMap.staticNoCollision;
for(var c=0;
c<b.layer.length;
c++){
var d=
b.layer[c];
"collision"==d.name&&(this.collisionMap=new ig.CollisionMap(d.tilesize,d.data))
}this.mergedShape=this.mergeRectangles(this.collisionMap);
ig.world=this.createWorldFromCollisionMap(this.collisionMap,this.mergedShape);
this.setupContactListener();
this.parent(b)
},createWorldFromMap:function(b,c,d,e){
var f=new Box2D.Collision.b2AABB;
f.lowerBound.Set(0,0);
f.upperBound.Set((c+1)*e*Box2D.SCALE,(d+1)*e*Box2D.SCALE);
f=new Box2D.Common.Math.b2Vec2(0,ig.game.gravity*Box2D.SCALE);
world=new Box2D.Dynamics.b2World(f,
!0);
b=ig.copy(b);
this.collisionRects=[];
for(f=0;
f<d;
f++)for(var g=0;
g<c;
g++)if(b[f][g]){
var p=this._extractRectFromMap(b,c,d,g,f);
this.collisionRects.push(p)
}for(c=0;
c<this.collisionRects.length;
c++)d=this.collisionRects[c],b=new Box2D.Dynamics.b2BodyDef,b.position.Set(d.x*e*Box2D.SCALE+d.width*e/2*Box2D.SCALE,d.y*e*Box2D.SCALE+d.height*e/2*Box2D.SCALE),b=world.CreateBody(b),f=new Box2D.Collision.Shapes.b2PolygonShape,f.SetAsBox(d.width*e/2*Box2D.SCALE,d.height*e/2*Box2D.SCALE),b.CreateFixture2(f);

return world
},_extractRectFromMap:function(b,c,d,e,f){
for(var g={
x:e,y:f,width:1,height:1
},p=e+1;
p<c&&b[f][p];
p++)g.width++,b[f][p]=0;
for(c=f+1;
c<d;
c++){
f=0;
for(p=e;
p<e+g.width&&b[c][p];
p++)f++;
if(f==g.width){
g.height++;
for(p=e;
p<e+g.width;
p++)b[c][p]=0
}else break
}return g
},update:function(){
if(!ig.game.box2dPaused&&ig.world){
var b=ig.system.clock.delta()-this.lastUpdateTime;
this.lastUpdateTime=ig.system.clock.delta();
this.updateTimestepAccumulator+=b;
this.nWorldSteps=Math.floor(this.updateTimestepAccumulator/
this.updateTimestep);
0<this.nWorldSteps&&(this.updateTimestepAccumulator-=this.nWorldSteps*this.updateTimestep);
this.updateTimestepAccumulatorRatio=this.updateTimestepAccumulator/this.updateTimestep;
for(var b=Math.min(this.nWorldSteps,5),c=0;
c<b;
c++){
this.resetSmoothStates();
ig.world.Step(this.updateTimestep,this.worldVelocityIterations,this.worldPositionIterations);
for(var d=ig.world.GetBodyList();
d;
d=d.m_next)if(d.IsAwake()){
var e=d.GetFixtureList();
if(!e||!e.IsSensor()){
var e=0.6>Math.abs(d.GetAngularVelocity()),
f=0.6>Math.abs(d.GetLinearVelocity().Length());
e&&f?30<d.slowTime?(d.slowTime=0,d.SetAwake(!1)):d.slowTime+=1:d.slowTime=0
}
}
}ig.world.ClearForces();
this.smoothStates()
}this.parent();
if(0<this.bodyDestroyQueue.length){
for(c=0;
c<this.bodyDestroyQueue.length;
c++)ig.world.DestroyBody(this.bodyDestroyQueue[c]);
this.bodyDestroyQueue=[]
}
},smoothStates:function(){
for(var b=1-this.updateTimestepAccumulatorRatio,c=0;
c<this.entities.length;
c++){
var d=this.entities[c];
null!=d.body&&d.dynamicType!=Box2D.Dynamics.b2Body.b2_staticBody&&
(d.pos.x=this.updateTimestepAccumulatorRatio*d.body.GetPosition().x+b*d.previousBodyPosition.x,d.pos.y=this.updateTimestepAccumulatorRatio*d.body.GetPosition().y+b*d.previousBodyPosition.y,d.angle=this.updateTimestepAccumulatorRatio*d.body.GetAngle()+b*d.previousBodyAngle,d.currentAnim&&(d.currentAnim.update(),d.currentAnim.angle=d.angle))
}
},resetSmoothStates:function(){
for(var b=0;
b<this.entities.length;
b++){
var c=this.entities[b];
null!=c.body&&c.dynamicType!=Box2D.Dynamics.b2Body.b2_staticBody&&
(c.pos.x=c.body.GetPosition().x,c.previousBodyPosition.x=c.pos.x,c.pos.y=c.body.GetPosition().y,c.previousBodyPosition.y=c.pos.y,c.angle=c.body.GetAngle(),c.previousBodyAngle=c.body.GetAngle(),c.currentAnim&&(c.currentAnim.update(),c.currentAnim.angle=c.angle))
}
},draw:function(){
this.parent();
if(this.debugCollisionRects)for(var b=this.collisionMap.tilesize,c=0;
c<this.collisionRects.length;
c++){
var d=this.collisionRects[c];
ig.system.context.strokeStyle="#00ff00";
ig.system.context.strokeRect(ig.system.getDrawPos(d.x*
b-this.screen.x),ig.system.getDrawPos(d.y*b-this.screen.y),ig.system.getDrawPos(d.width*b),ig.system.getDrawPos(d.height*b))
}
},queueDestroyBody:function(b){
this.bodyDestroyQueue.push(b)
},mergeRectangles:function(b){
if(void 0!=b.data){
for(var c=ig.copy(b.data),d=[],e=0;
e<c.length;
e++){
void 0==d[e]&&(d[e]=[]);
for(var f=0;
f<c[0].length;
f++)d[e].push(0)
}c=this._shapesFromCollisionMap(b);
b=[];
f=[];
for(e=0;
e<c.length;
e++)1==c[e].id?(f.push(c[e]),d[c[e].tile.y][c[e].tile.x]=f[f.length-1]):b.push(c[e]);
for(e=
f.length-1;
0<=e;
e--)1==f[e].id&&(f[e].neighbours=this.checkNeighbour(d,f[e].tile.x,f[e].tile.y));
d=this.linkSquares(f,d);
return b.concat(d)
}
},sideAbleCheck:function(b,c,d,e){
return b?b[d]?b[d][c]?b[d][c].neighbours?-1<b[d][c].neighbours.indexOf(e)?!0:!1:!1:!1:!1:!1
},linkSquares:function(b,c){
for(var d=[],e=[],f=0;
f<b.length;
f++){
var g=b[f],p=g.tile.x,n=g.tile.y;
if(!(-1<d.indexOf(g)))if(d.push(g),-1<g.neighbours.indexOf("right")){
for(var j=1;
!0==this.sideAbleCheck(c,g.tile.x+j,g.tile.y,"right");
)g.tile.x+
j<p&&(p=g.tile.x+j),d.push(c[g.tile.y][g.tile.x+j]),j++;
c[g.tile.y][p].settings.size.x*=j+1;
for(var z=c[g.tile.y][p].settings.vertices,A=0;
A<z.length;
A++)z[A].x*=j+1;
d.push(c[g.tile.y][g.tile.x+j+1]);
e.push(c[g.tile.y][p])
}else if(-1<g.neighbours.indexOf("down")&&-1==g.neighbours.indexOf("right")&&-1==g.neighbours.indexOf("left")){
g.tile.y+j<n&&(n=g.tile.y+j);
z=0;
for(p=1;
!0==this.sideAbleCheck(c,g.tile.x,g.tile.y+p,"down")&&!1==this.sideAbleCheck(c,g.tile.x,g.tile.y+p,"right")&&!1==this.sideAbleCheck(c,
g.tile.x,g.tile.y+p,"left");
)z=1,d.push(c[g.tile.y+p][g.tile.x]),p++;
!0==this.sideAbleCheck(c,g.tile.x,g.tile.y+p,"up")&&!1==this.sideAbleCheck(c,g.tile.x,g.tile.y+p,"right")&&!1==this.sideAbleCheck(c,g.tile.x,g.tile.y+p,"left")?z=1:!0==this.sideAbleCheck(c,g.tile.x,g.tile.y+p,"up")&&!0==this.sideAbleCheck(c,g.tile.x,g.tile.y+p,"right")?(d.splice(d.indexOf(c[g.tile.y+p][g.tile.x]),1),p--):!0==this.sideAbleCheck(c,g.tile.x,g.tile.y+p,"up")&&!0==this.sideAbleCheck(c,g.tile.x,g.tile.y+p,"left")&&(d.splice(d.indexOf(c[g.tile.y+
p][g.tile.x]),1),p--);
if(1==z){
c[n][g.tile.x].settings.size.y*=p+1;
z=c[n][g.tile.x].settings.vertices;
for(A=0;
A<z.length;
A++)z[A].y*=p+1;
c[g.tile.y+p]&&d.push(c[g.tile.y+p][g.tile.x])
}e.push(c[n][g.tile.x])
}else if(!(-1<g.neighbours.indexOf("left")))if(-1<g.neighbours.indexOf("up")){
if(!0==this.sideAbleCheck(c,g.tile.x,g.tile.y-1,"down")&&(!0==this.sideAbleCheck(c,g.tile.x,g.tile.y-1,"right")||!0==this.sideAbleCheck(c,g.tile.x,g.tile.y-1,"left")))d.push(c[g.tile.y][g.tile.x]),e.push(c[g.tile.y][g.tile.x])
}else d.push(c[g.tile.y][g.tile.x]),
e.push(c[g.tile.y][g.tile.x])
}return e
},getNeighbourTiles:function(b,c,d,e){
switch(e){
case "left":return[{
x:c-1,y:d
}];
case "right":return[{
x:c+1,y:d
}];
case "up":return[{
x:c,y:d-1
}];
case "down":return[{
x:c,y:d+1
}];
case "topL":return[{
x:c,y:d-1
},{
x:c-1,y:d
},{
x:c-1,y:d-1
}];
case "topR":return[{
x:c,y:d-1
},{
x:c+1,y:d
},{
x:c+1,y:d-1
}];
case "bottomL":return[{
x:c,y:d+1
},{
x:c-1,y:d
},{
x:c-1,y:d+1
}];
case "bottomR":return[{
x:c,y:d+1
},{
x:c+1,y:d
},{
x:c+1,y:d+1
}]
}
},checkNeighbour:function(b,c,d){
var e=[];
0!=this.checkArr(b,
c-1,d)&&e.push("left");
0!=this.checkArr(b,c,d+1)&&e.push("down");
0!=this.checkArr(b,c+1,d)&&e.push("right");
0!=this.checkArr(b,c,d-1)&&e.push("up");
return e
},checkArr:function(b,c,d){
return void 0==b[d]?0:void 0==b[d][c]?0:b[d][c]
},createWorldFromCollisionMap:function(b,c){
var d=new Box2D.Common.Math.b2Vec2(0,0),d=new Box2D.Common.Math.b2Vec2(0,ig.game.gravity*Box2D.SCALE);
world=new Box2D.Dynamics.b2World(d,!0);
for(var d=void 0!=c?c:this._shapesFromCollisionMap(this.collisionMap),e=0;
e<d.length;
e++){
var f=
d[e],g=f.settings.size.x,p=f.settings.size.y,n=f.settings.vertices,j=new Box2D.Dynamics.b2BodyDef;
j.position.Set(f.x*Box2D.SCALE+g/2*Box2D.SCALE,f.y*Box2D.SCALE+p/2*Box2D.SCALE);
g=world.CreateBody(j);
f=new Box2D.Collision.Shapes.b2PolygonShape;
f.SetAsArray(n,n.length);
g.CreateFixture2(f)
}return world
},setupContactListener:function(){
var b=function(b,c,f){
var g=c.GetFixtureA().GetBody().entity,p=c.GetFixtureB().GetBody().entity;
if(g&&p)g[b](p,c,f),p[b](g,c,f);
else if(g&&!p)g[b](null,c,f);
else if(p&&
!g)p[b](null,c,f)
},c=new Box2D.Dynamics.b2ContactListener;
c.BeginContact=function(c){
b("beginContact",c)
};
c.EndContact=function(c){
b("endContact",c)
};
c.PostSolve=function(c,e){
b("postSolve",c,e)
};
c.PreSolve=function(c,e){
b("preSolve",c,e)
};
ig.world.SetContactListener(c)
},_shapesFromCollisionMap:function(b){
var c=[];
if(b instanceof ig.CollisionMap){
var d=ig.copy(b.data),e=b.tilesize,f=b.width,g=b.height,p,n,j,z,A,D,E,l,Q,F;
for(D=0;
D<g;
D++)for(A=0;
A<f;
A++){
F=this._shapeFromTile(b,A,D);
Q={
id:b.data[D][A],
ix:A,iy:D,x:A*e,y:D*e,width:e,height:e,shape:F
};
if(0<F.vertices.length){
n=[];
p=F.vertices;
j=F.segments;
E=0;
for(l=j.length;
E<l;
E++){
z=j[E];
var s=p[z.a],J=Q.width/20,L=Q.height/20;
n[z.a]={
x:s.x.map(0,1,-J,J),y:s.y.map(0,1,-L,L)
}
}F.vertices=n;
F.vertices[F.vertices.length-1].x===F.vertices[0].x&&F.vertices[F.vertices.length-1].y===F.vertices[0].y&&F.vertices.pop();
p={
id:Q.id,settings:{
size:{
x:Q.width,y:Q.height
},vertices:ig.copy(F.vertices)
},x:Q.x,y:Q.y,tile:{
x:A,y:D
}
};
c.push(p)
}d[D][A]=Q
}
}return c
},
_shapeFromTile:function(b,c,d){
var e;
e=b.data[d][c];
b=this._verticesFromTile(b,c,d);
var f;
if(b)if(this.defaultTileSegmentsDef[e])f=this.defaultTileSegmentsDef[e];
else{
this.defaultTileSegmentsDef[e]=f=[];
e=0;
for(c=b.length;
e<c;
e++){
var g=b[e];
d=e===c-1?0:e+1;
var p=b[d],n=p.x-g.x,g=p.y-g.y,p=Math.sqrt(n*n+g*g);
f.push({
a:e,b:d,normal:{
x:g/p,y:-n/p
}
})
}
}return{
vertices:b,segments:f||[]
}
},_verticesFromTile:function(b,c,d){
c=b.data[d][c];
if(this.defaultTileVerticesDef[c])d=this.defaultTileVerticesDef[c];

else if(1===c)d=[{
x:0,y:0
},{
x:1,y:0
},{
x:1,y:1
},{
x:0,y:1
}];
else{
d=[];
if(b=b.tiledef[c]){
var e=d[0]={
x:b[0],y:b[1]
},f=d[1]={
x:b[2],y:b[3]
};
b=e.x;
var e=e.y,g=f.x,f=f.y,p=g-b,n=f-e,j=d[2]={
x:0>n?1:0,y:0<p?1:0
},z=j.x,j=j.y,A;
A=!1;
if(1>Math.abs(p)&&1>Math.abs(n)){
var p=_utv2.pointQuadrant(b,e,0.5,0.5),n=_utv2.pointQuadrant(g,f,0.5,0.5),D=_utv2.pointQuadrant(z,j,0.5,0.5);
!(p&D)&&!(n&D)&&(A=!0)
}!0===A?(z!==j?(A=z,n=j,1==z?(j=1,p=0):(j=0,p=1)):(p=z,n=1==z?A=0:A=1),d[3]={
x:A,y:j
},d[4]={
x:p,y:n
}):(z!==j?(A=
z,n=j,1==z?(j=Math.max(e,f),p=Math.min(b,g)):(j=Math.min(e,f),p=Math.max(b,g))):(p=z,1==z?(A=Math.min(b,g),n=Math.min(e,f)):(A=Math.max(b,g),n=Math.max(e,f))),A===b&&j===e||A===g&&j===f?p===b&&n===e||p===g&&n===f||(d[3]={
x:p,y:n
}):d[3]={
x:A,y:j
});
d=this._pointsToConvexHull(d)
}this.defaultTileVerticesDef[c]=d
}return d
},_pointsToConvexHull:function(b){
if(3>b.length)return b;
var c,d,e=0,f=b[e],g;
c=1;
for(d=b.length;
c<d;
c++)g=b[c],g.y===f.y?g.x<f.x&&(e=c,f=g):g.y<f.y&&(e=c,f=g);
var p=[],n;
c=0;
for(d=b.length;
c<
d;
c++)c!==e&&(g=b[c],n={
x:g.x,y:g.y
},n.angle=Math.atan((g.y-f.y)/(g.x-f.x)),0>n.angle&&(n.angle+=Math.PI),n.distance=(g.x-f.x)*(g.x-f.x)+(g.y-f.y)*(g.y-f.y),n.index=c,p.push(n));
p.sort(function(b,c){
return b.angle<c.angle?-1:b.angle>c.angle?1:b.distance<c.distance?-1:b.distance>c.distance?1:0
});
p.unshift(p[p.length-1],{
x:f.x,y:f.y,index:e
});
e=2;
c=3;
for(d=b.length;
c<=d;
c++){
for(;
0>=this._pointsCW(p[e-1],p[e],p[c]);
)e--;
e++;
f=p[c];
p[c]=p[e];
p[e]=f
}d=[];
for(c=0;
c<=e;
c++)d[c]=b[p[c].index];
return d
},
_pointsCW:function(b,c,d){
return(c.x-b.x)*(d.y-b.y)-(c.y-b.y)*(d.x-b.x)
}
});
Box2D.Common.b2Settings.b2_maxTranslation=10;
Box2D.Common.b2Settings.b2_maxTranslationSquared=100;
Box2D.Common.b2Settings.b2_velocityThreshold=1
});
ig.baked=!0;

ig.module("plugins.box2d.entity").requires("impact.entity","plugins.box2d.game").defines(function(){
ig.Box2DEntity=ig.Entity.extend({
body:null,angle:0,box2dType:null,dynamicType:null,density:null,friction:null,restitution:null,rotate:0,previousBodyPosition:{
x:0,y:0
},previousBodyAngle:0,slowTime:0,init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||this.createBody();
0<this.rotate&&(this.angle=this.rotate*Math.PI/180)
},createBody:function(){
var b=new Box2D.Dynamics.b2BodyDef;
b.position=new Box2D.Common.Math.b2Vec2((this.pos.x+
this.size.x/2)*Box2D.SCALE,(this.pos.y+this.size.y/2)*Box2D.SCALE);
this.previousBodyPosition={
x:b.position.x,y:b.position.y
};
this.rotate&&(b.angle=this.rotate*Math.PI/180);
this.previousBodyAngle=b.angle;
null==this.dynamicType||0==this.dynamicType?b.type=Box2D.Dynamics.b2Body.b2_dynamicBody:1==this.dynamicType?b.type=Box2D.Dynamics.b2Body.b2_kinematicBody:2==this.dynamicType&&(b.type=Box2D.Dynamics.b2Body.b2_staticBody);
this.body=ig.world.CreateBody(b);
this.body.entity=this;
b=this.fixture=new Box2D.Dynamics.b2FixtureDef;

null==this.box2dType||0==this.box2dType?(b.shape=new Box2D.Collision.Shapes.b2PolygonShape,b.shape.SetAsBox(this.size.x/2*Box2D.SCALE,this.size.y/2*Box2D.SCALE)):1==this.box2dType?(b.shape=new Box2D.Collision.Shapes.b2CircleShape,b.shape.SetRadius(this.size.x/2*Box2D.SCALE)):2==this.box2dType&&(b.shape=new Box2D.Collision.Shapes.b2PolygonShape,b.shape.SetAsArray(this.vertices,this.vertices.length));
this.density&&(b.density=this.density);
this.friction&&(b.friction=this.friction);
this.restitution&&
(b.restitution=this.restitution);
this.body.CreateFixture(b);
this.body.SetUserData(this)
},update:function(){
var b=this.body.GetPosition();
this.previousBodyPosition={
x:this.pos.x,y:this.pos.y
};
this.pos={
x:b.x/Box2D.SCALE-this.size.x/2,y:b.y/Box2D.SCALE-this.size.y/2
};
this.previousBodyAngle=this.angle;
this.angle=this.body.GetAngle().round(2);
this.currentAnim&&(this.currentAnim.update(),this.currentAnim.angle=this.angle)
},beginContact:function(){

},endContact:function(){

},postSolve:function(){

},preSolve:function(){

},
processCollisionQueues:function(){
for(var b in this.checkQueue){
var c=this.checkQueue[b];
0<this.entityContactCount[b]?this.check(c):delete this.checkQueue[b]
}for(var d in this.collideQueue)for(b in this.collideQueue[d])c=this.collideQueue[d][b],this.collideWith(c,d),delete this.collideQueue[d][b]
},kill:function(){
this.body&&ig.game.queueDestroyBody(this.body);
this.parent()
}
})
});
ig.baked=!0;

ig.module("plugins.underscore").defines(function(){
Underscore={

};
!function(){
var b=Underscore,c=b._,d=Array.prototype,e=Object.prototype,f="undefined"!=typeof Symbol?Symbol.prototype:null,g=d.push,p=d.slice,n=e.toString,j=e.hasOwnProperty,z=Array.isArray,A=Object.keys,D=Object.create,E=function(){

},l=function(b){
return b instanceof l?b:this instanceof l?void(this._wrapped=b):new l(b)
};
"undefined"==typeof exports||exports.nodeType?b._=l:("undefined"!=typeof module&&!module.nodeType&&module.exports&&
(exports=module.exports=l),exports._=l);
l.VERSION="1.9.1";
var Q,F=function(b,c,d){
if(void 0===c)return b;
switch(null==d?3:d){
case 1:return function(d){
return b.call(c,d)
};
case 3:return function(d,e,f){
return b.call(c,d,e,f)
};
case 4:return function(d,e,f,g){
return b.call(c,d,e,f,g)
}
}return function(){
return b.apply(c,arguments)
}
},s=function(b,c,d){
return l.iteratee!==Q?l.iteratee(b,c):null==b?l.identity:l.isFunction(b)?F(b,c,d):l.isObject(b)&&!l.isArray(b)?l.matcher(b):l.property(b)
};
l.iteratee=Q=
function(b,c){
return s(b,c,1/0)
};
var J=function(b,c){
return c=null==c?b.length-1:+c,function(){
for(var d=Math.max(arguments.length-c,0),e=Array(d),f=0;
f<d;
f++)e[f]=arguments[f+c];
switch(c){
case 0:return b.call(this,e);
case 1:return b.call(this,arguments[0],e);
case 2:return b.call(this,arguments[0],arguments[1],e)
}d=Array(c+1);
for(f=0;
f<c;
f++)d[f]=arguments[f];
return d[c]=e,b.apply(this,d)
}
},L=function(b){
if(!l.isObject(b))return{

};
if(D)return D(b);
E.prototype=b;
b=new E;
return E.prototype=null,b
},
R=function(b){
return function(c){
return null==c?void 0:c[b]
}
},T=function(b,c){
return null!=b&&j.call(b,c)
},Y=function(b,c){
for(var d=c.length,e=0;
e<d;
e++){
if(null==b)return;
b=b[c[e]]
}return d?b:void 0
},N=Math.pow(2,53)-1,ba=R("length"),P=function(b){
b=ba(b);
return"number"==typeof b&&0<=b&&b<=N
};
l.each=l.forEach=function(b,c,d){
var e;
if(c=F(c,d),P(b)){
d=0;
for(e=b.length;
d<e;
d++)c(b[d],d,b)
}else{
var f=l.keys(b);
d=0;
for(e=f.length;
d<e;
d++)c(b[f[d]],f[d],b)
}return b
};
l.map=l.collect=function(b,c,d){
c=
s(c,d);
d=!P(b)&&l.keys(b);
for(var e=(d||b).length,f=Array(e),g=0;
g<e;
g++){
var j=d?d[g]:g;
f[g]=c(b[j],j,b)
}return f
};
var O=function(b){
return function(c,d,e,f){
var g=3<=arguments.length,j=F(d,f,4),m=e,n=!P(c)&&l.keys(c),p=(n||c).length,q=0<b?0:p-1;
for(g||(m=c[n?n[q]:q],q+=b);
0<=q&&q<p;
q+=b)g=n?n[q]:q,m=j(m,c[g],g,c);
return m
}
};
l.reduce=l.foldl=l.inject=O(1);
l.reduceRight=l.foldr=O(-1);
l.find=l.detect=function(b,c,d){
c=(P(b)?l.findIndex:l.findKey)(b,c,d);
if(void 0!==c&&-1!==c)return b[c]
};
l.filter=
l.select=function(b,c,d){
var e=[];
return c=s(c,d),l.each(b,function(b,d,f){
c(b,d,f)&&e.push(b)
}),e
};
l.reject=function(b,c,d){
return l.filter(b,l.negate(s(c)),d)
};
l.every=l.all=function(b,c,d){
c=s(c,d);
d=!P(b)&&l.keys(b);
for(var e=(d||b).length,f=0;
f<e;
f++){
var g=d?d[f]:f;
if(!c(b[g],g,b))return!1
}return!0
};
l.some=l.any=function(b,c,d){
c=s(c,d);
d=!P(b)&&l.keys(b);
for(var e=(d||b).length,f=0;
f<e;
f++){
var g=d?d[f]:f;
if(c(b[g],g,b))return!0
}return!1
};
l.contains=l.includes=l.include=function(b,c,d,e){
return P(b)||
(b=l.values(b)),("number"!=typeof d||e)&&(d=0),0<=l.indexOf(b,c,d)
};
l.invoke=J(function(b,c,d){
var e,f;
return l.isFunction(c)?f=c:l.isArray(c)&&(e=c.slice(0,-1),c=c[c.length-1]),l.map(b,function(b){
var g=f;
if(!g){
if(e&&e.length&&(b=Y(b,e)),null==b)return;
g=b[c]
}return null==g?g:g.apply(b,d)
})
});
l.pluck=function(b,c){
return l.map(b,l.property(c))
};
l.where=function(b,c){
return l.filter(b,l.matcher(c))
};
l.findWhere=function(b,c){
return l.find(b,l.matcher(c))
};
l.max=function(b,c,d){
var e,f,g=-1/0,j=-1/
0;
if(null==c||"number"==typeof c&&"object"!=typeof b[0]&&null!=b){
d=0;
for(var m=(b=P(b)?b:l.values(b)).length;
d<m;
d++)null!=(e=b[d])&&g<e&&(g=e)
}else c=s(c,d),l.each(b,function(b,d,e){
f=c(b,d,e);
(j<f||f===-1/0&&g===-1/0)&&(g=b,j=f)
});
return g
};
l.min=function(b,c,d){
var e,f,g=1/0,j=1/0;
if(null==c||"number"==typeof c&&"object"!=typeof b[0]&&null!=b){
d=0;
for(var m=(b=P(b)?b:l.values(b)).length;
d<m;
d++)null!=(e=b[d])&&e<g&&(g=e)
}else c=s(c,d),l.each(b,function(b,d,e){
((f=c(b,d,e))<j||f===1/0&&g===1/0)&&
(g=b,j=f)
});
return g
};
l.shuffle=function(b){
return l.sample(b,1/0)
};
l.sample=function(b,c,d){
if(null==c||d)return P(b)||(b=l.values(b)),b[l.random(b.length-1)];
b=P(b)?l.clone(b):l.values(b);
d=ba(b);
c=Math.max(Math.min(c,d),0);
d-=1;
for(var e=0;
e<c;
e++){
var f=l.random(e,d),g=b[e];
b[e]=b[f];
b[f]=g
}return b.slice(0,c)
};
l.sortBy=function(b,c,d){
var e=0;
return c=s(c,d),l.pluck(l.map(b,function(b,d,f){
return{
value:b,index:e++,criteria:c(b,d,f)
}
}).sort(function(b,c){
var d=b.criteria,e=c.criteria;
if(d!==e){
if(e<
d||void 0===d)return 1;
if(d<e||void 0===e)return-1
}return b.index-c.index
}),"value")
};
O=function(b,c){
return function(d,e,f){
var g=c?[[],[]]:{

};
return e=s(e,f),l.each(d,function(c,f){
var j=e(c,f,d);
b(g,c,j)
}),g
}
};
l.groupBy=O(function(b,c,d){
T(b,d)?b[d].push(c):b[d]=[c]
});
l.indexBy=O(function(b,c,d){
b[d]=c
});
l.countBy=O(function(b,c,d){
T(b,d)?b[d]++:b[d]=1
});
var fa=/[^\ud800-\udfff]|[\ud800-\udbff][\udc00-\udfff]|[\ud800-\udfff]/g;
l.toArray=function(b){
return b?l.isArray(b)?p.call(b):l.isString(b)?
b.match(fa):P(b)?l.map(b,l.identity):l.values(b):[]
};
l.size=function(b){
return null==b?0:P(b)?b.length:l.keys(b).length
};
l.partition=O(function(b,c,d){
b[d?0:1].push(c)
},!0);
l.first=l.head=l.take=function(b,c,d){
return null==b||1>b.length?null==c?void 0:[]:null==c||d?b[0]:l.initial(b,b.length-c)
};
l.initial=function(b,c,d){
return p.call(b,0,Math.max(0,b.length-(null==c||d?1:c)))
};
l.last=function(b,c,d){
return null==b||1>b.length?null==c?void 0:[]:null==c||d?b[b.length-1]:l.rest(b,Math.max(0,b.length-
c))
};
l.rest=l.tail=l.drop=function(b,c,d){
return p.call(b,null==c||d?1:c)
};
l.compact=function(b){
return l.filter(b,Boolean)
};
var Z=function(b,c,d,e){
for(var f=(e=e||[]).length,g=0,j=ba(b);
g<j;
g++){
var m=b[g];
if(P(m)&&(l.isArray(m)||l.isArguments(m)))if(c)for(var n=0,p=m.length;
n<p;
)e[f++]=m[n++];
else Z(m,c,d,e),f=e.length;
else d||(e[f++]=m)
}return e
};
l.flatten=function(b,c){
return Z(b,c,!1)
};
l.without=J(function(b,c){
return l.difference(b,c)
});
l.uniq=l.unique=function(b,c,d,e){
l.isBoolean(c)||(e=
d,d=c,c=!1);
null!=d&&(d=s(d,e));
e=[];
for(var f=[],g=0,j=ba(b);
g<j;
g++){
var m=b[g],n=d?d(m,g,b):m;
c&&!d?(g&&f===n||e.push(m),f=n):d?l.contains(f,n)||(f.push(n),e.push(m)):l.contains(e,m)||e.push(m)
}return e
};
l.union=J(function(b){
return l.uniq(Z(b,!0,!0))
});
l.intersection=function(b){
for(var c=[],d=arguments.length,e=0,f=ba(b);
e<f;
e++){
var g=b[e];
if(!l.contains(c,g)){
var j;
for(j=1;
j<d&&l.contains(arguments[j],g);
j++);
j===d&&c.push(g)
}
}return c
};
l.difference=J(function(b,c){
return c=Z(c,!0,!0),l.filter(b,
function(b){
return!l.contains(c,b)
})
});
l.unzip=function(b){
for(var c=b&&l.max(b,ba).length||0,d=Array(c),e=0;
e<c;
e++)d[e]=l.pluck(b,e);
return d
};
l.zip=J(l.unzip);
l.object=function(b,c){
for(var d={

},e=0,f=ba(b);
e<f;
e++)c?d[b[e]]=c[e]:d[b[e][0]]=b[e][1];
return d
};
O=function(b){
return function(c,d,e){
d=s(d,e);
e=ba(c);
for(var f=0<b?0:e-1;
0<=f&&f<e;
f+=b)if(d(c[f],f,c))return f;
return-1
}
};
l.findIndex=O(1);
l.findLastIndex=O(-1);
l.sortedIndex=function(b,c,d,e){
c=(d=s(d,e,1))(c);
e=0;
for(var f=ba(b);
e<f;
){
var g=
Math.floor((e+f)/2);
d(b[g])<c?e=g+1:f=g
}return e
};
O=function(b,c,d){
return function(e,f,g){
var j=0,m=ba(e);
if("number"==typeof g)0<b?j=0<=g?g:Math.max(g+m,j):m=0<=g?Math.min(g+1,m):g+m+1;
else if(d&&g&&m)return e[g=d(e,f)]===f?g:-1;
if(f!=f)return 0<=(g=c(p.call(e,j,m),l.isNaN))?g+j:-1;
for(g=0<b?j:m-1;
0<=g&&g<m;
g+=b)if(e[g]===f)return g;
return-1
}
};
l.indexOf=O(1,l.findIndex,l.sortedIndex);
l.lastIndexOf=O(-1,l.findLastIndex);
l.range=function(b,c,d){
null==c&&(c=b||0,b=0);
d||(d=c<b?-1:1);
c=Math.max(Math.ceil((c-
b)/d),0);
for(var e=Array(c),f=0;
f<c;
f++,b+=d)e[f]=b;
return e
};
l.chunk=function(b,c){
if(null==c||1>c)return[];
for(var d=[],e=0,f=b.length;
e<f;
)d.push(p.call(b,e,e+=c));
return d
};
var q=function(b,c,d,e,f){
if(!(e instanceof c))return b.apply(d,f);
c=L(b.prototype);
b=b.apply(c,f);
return l.isObject(b)?b:c
};
l.bind=J(function(b,c,d){
if(!l.isFunction(b))throw new TypeError("Bind must be called on a function");
var e=J(function(f){
return q(b,e,c,this,d.concat(f))
});
return e
});
l.partial=J(function(b,c){
var d=
l.partial.placeholder,e=function(){
for(var f=0,g=c.length,j=Array(g),l=0;
l<g;
l++)j[l]=c[l]===d?arguments[f++]:c[l];
for(;
f<arguments.length;
)j.push(arguments[f++]);
return q(b,e,this,this,j)
};
return e
});
(l.partial.placeholder=l).bindAll=J(function(b,c){
var d=(c=Z(c,!1,!1)).length;
if(1>d)throw Error("bindAll must be passed function names");
for(;
d--;
){
var e=c[d];
b[e]=l.bind(b[e],b)
}
});
l.memoize=function(b,c){
var d=function(e){
var f=d.cache,g=""+(c?c.apply(this,arguments):e);
return T(f,g)||(f[g]=b.apply(this,
arguments)),f[g]
};
return d.cache={

},d
};
l.delay=J(function(b,c,d){
return setTimeout(function(){
return b.apply(null,d)
},c)
});
l.defer=l.partial(l.delay,l,1);
l.throttle=function(b,c,d){
var e,f,g,j,m=0;
d||(d={

});
var n=function(){
m=!1===d.leading?0:l.now();
e=null;
j=b.apply(f,g);
e||(f=g=null)
},p=function(){
var p=l.now();
m||!1!==d.leading||(m=p);
var q=c-(p-m);
return f=this,g=arguments,0>=q||c<q?(e&&(clearTimeout(e),e=null),m=p,j=b.apply(f,g),e||(f=g=null)):e||!1===d.trailing||(e=setTimeout(n,q)),j
};
return p.cancel=
function(){
clearTimeout(e);
m=0;
e=f=g=null
},p
};
l.debounce=function(b,c,d){
var e,f,g=function(c,d){
e=null;
d&&(f=b.apply(c,d))
},j=J(function(j){
if(e&&clearTimeout(e),d){
var m=!e;
e=setTimeout(g,c);
m&&(f=b.apply(this,j))
}else e=l.delay(g,c,this,j);
return f
});
return j.cancel=function(){
clearTimeout(e);
e=null
},j
};
l.wrap=function(b,c){
return l.partial(c,b)
};
l.negate=function(b){
return function(){
return!b.apply(this,arguments)
}
};
l.compose=function(){
var b=arguments,c=b.length-1;
return function(){
for(var d=
c,e=b[c].apply(this,arguments);
d--;
)e=b[d].call(this,e);
return e
}
};
l.after=function(b,c){
return function(){
if(1>--b)return c.apply(this,arguments)
}
};
l.before=function(b,c){
var d;
return function(){
return 0<--b&&(d=c.apply(this,arguments)),1>=b&&(c=null),d
}
};
l.once=l.partial(l.before,2);
l.restArguments=J;
var B=!{
toString:null
}.propertyIsEnumerable("toString"),G="valueOf isPrototypeOf toString propertyIsEnumerable hasOwnProperty toLocaleString".split(" "),I=function(b,c){
var d=G.length,f=b.constructor,
f=l.isFunction(f)&&f.prototype||e,g="constructor";
for(T(b,g)&&!l.contains(c,g)&&c.push(g);
d--;
)(g=G[d])in b&&b[g]!==f[g]&&!l.contains(c,g)&&c.push(g)
};
l.keys=function(b){
if(!l.isObject(b))return[];
if(A)return A(b);
var c=[],d;
for(d in b)T(b,d)&&c.push(d);
return B&&I(b,c),c
};
l.allKeys=function(b){
if(!l.isObject(b))return[];
var c=[],d;
for(d in b)c.push(d);
return B&&I(b,c),c
};
l.values=function(b){
for(var c=l.keys(b),d=c.length,e=Array(d),f=0;
f<d;
f++)e[f]=b[c[f]];
return e
};
l.mapObject=function(b,c,d){
c=
s(c,d);
d=l.keys(b);
for(var e=d.length,f={

},g=0;
g<e;
g++){
var j=d[g];
f[j]=c(b[j],j,b)
}return f
};
l.pairs=function(b){
for(var c=l.keys(b),d=c.length,e=Array(d),f=0;
f<d;
f++)e[f]=[c[f],b[c[f]]];
return e
};
l.invert=function(b){
for(var c={

},d=l.keys(b),e=0,f=d.length;
e<f;
e++)c[b[d[e]]]=d[e];
return c
};
l.functions=l.methods=function(b){
var c=[],d;
for(d in b)l.isFunction(b[d])&&c.push(d);
return c.sort()
};
O=function(b,c){
return function(d){
var e=arguments.length;
if(c&&(d=Object(d)),2>e||null==d)return d;
for(var f=
1;
f<e;
f++)for(var g=arguments[f],j=b(g),l=j.length,m=0;
m<l;
m++){
var n=j[m];
c&&void 0!==d[n]||(d[n]=g[n])
}return d
}
};
l.extend=O(l.allKeys);
l.extendOwn=l.assign=O(l.keys);
l.findKey=function(b,c,d){
c=s(c,d);
var e;
d=l.keys(b);
for(var f=0,g=d.length;
f<g;
f++)if(c(b[e=d[f]],e,b))return e
};
var V,ga,X=function(b,c,d){
return c in d
};
l.pick=J(function(b,c){
var d={

},e=c[0];
if(null==b)return d;
l.isFunction(e)?(1<c.length&&(e=F(e,c[1])),c=l.allKeys(b)):(e=X,c=Z(c,!1,!1),b=Object(b));
for(var f=0,g=c.length;
f<g;
f++){
var j=
c[f],m=b[j];
e(m,j,b)&&(d[j]=m)
}return d
});
l.omit=J(function(b,c){
var d,e=c[0];
return l.isFunction(e)?(e=l.negate(e),1<c.length&&(d=c[1])):(c=l.map(Z(c,!1,!1),String),e=function(b,d){
return!l.contains(c,d)
}),l.pick(b,e,d)
});
l.defaults=O(l.allKeys,!0);
l.create=function(b,c){
var d=L(b);
return c&&l.extendOwn(d,c),d
};
l.clone=function(b){
return l.isObject(b)?l.isArray(b)?b.slice():l.extend({

},b):b
};
l.tap=function(b,c){
return c(b),b
};
l.isMatch=function(b,c){
var d=l.keys(c),e=d.length;
if(null==b)return!e;

for(var f=Object(b),g=0;
g<e;
g++){
var j=d[g];
if(c[j]!==f[j]||!(j in f))return!1
}return!0
};
V=function(b,c,d,e){
if(b===c)return 0!==b||1/b==1/c;
if(null==b||null==c)return!1;
if(b!=b)return c!=c;
var f=typeof b;
return("function"===f||"object"===f||"object"==typeof c)&&ga(b,c,d,e)
};
ga=function(b,c,d,e){
b instanceof l&&(b=b._wrapped);
c instanceof l&&(c=c._wrapped);
var g=n.call(b);
if(g!==n.call(c))return!1;
switch(g){
case "[object RegExp]":case "[object String]":return""+b==""+c;
case "[object Number]":return+b!=
+b?+c!=+c:0==+b?1/+b==1/c:+b==+c;
case "[object Date]":case "[object Boolean]":return+b==+c;
case "[object Symbol]":return f.valueOf.call(b)===f.valueOf.call(c)
}g="[object Array]"===g;
if(!g){
if("object"!=typeof b||"object"!=typeof c)return!1;
var j=b.constructor,m=c.constructor;
if(j!==m&&(!l.isFunction(j)||!(j instanceof j&&l.isFunction(m)&&m instanceof m))&&"constructor"in b&&"constructor"in c)return!1
}e=e||[];
for(j=(d=d||[]).length;
j--;
)if(d[j]===b)return e[j]===c;
if(d.push(b),e.push(c),g){
if((j=b.length)!==
c.length)return!1;
for(;
j--;
)if(!V(b[j],c[j],d,e))return!1
}else{
var p,g=l.keys(b);
if(j=g.length,l.keys(c).length!==j)return!1;
for(;
j--;
)if(p=g[j],!T(c,p)||!V(b[p],c[p],d,e))return!1
}return d.pop(),e.pop(),!0
};
l.isEqual=function(b,c){
return V(b,c)
};
l.isEmpty=function(b){
return null==b||(P(b)&&(l.isArray(b)||l.isString(b)||l.isArguments(b))?0===b.length:0===l.keys(b).length)
};
l.isElement=function(b){
return!(!b||1!==b.nodeType)
};
l.isArray=z||function(b){
return"[object Array]"===n.call(b)
};
l.isObject=
function(b){
var c=typeof b;
return"function"===c||"object"===c&&!!b
};
l.each("Arguments Function String Number Date RegExp Error Symbol Map WeakMap Set WeakSet".split(" "),function(b){
l["is"+b]=function(c){
return n.call(c)==="[object "+b+"]"
}
});
l.isArguments(arguments)||(l.isArguments=function(b){
return T(b,"callee")
});
z=b.document&&b.document.childNodes;
"function"!=typeof/./&&"object"!=typeof Int8Array&&"function"!=typeof z&&(l.isFunction=function(b){
return"function"==typeof b||!1
});
l.isFinite=function(b){
return!l.isSymbol(b)&&
isFinite(b)&&!isNaN(parseFloat(b))
};
l.isNaN=function(b){
return l.isNumber(b)&&isNaN(b)
};
l.isBoolean=function(b){
return!0===b||!1===b||"[object Boolean]"===n.call(b)
};
l.isNull=function(b){
return null===b
};
l.isUndefined=function(b){
return void 0===b
};
l.has=function(b,c){
if(!l.isArray(c))return T(b,c);
for(var d=c.length,e=0;
e<d;
e++){
var f=c[e];
if(null==b||!j.call(b,f))return!1;
b=b[f]
}return!!d
};
l.noConflict=function(){
return b._=c,this
};
l.identity=function(b){
return b
};
l.constant=function(b){
return function(){
return b
}
};

l.noop=function(){

};
l.property=function(b){
return l.isArray(b)?function(c){
return Y(c,b)
}:R(b)
};
l.propertyOf=function(b){
return null==b?function(){

}:function(c){
return l.isArray(c)?Y(b,c):b[c]
}
};
l.matcher=l.matches=function(b){
return b=l.extendOwn({

},b),function(c){
return l.isMatch(c,b)
}
};
l.times=function(b,c,d){
var e=Array(Math.max(0,b));
c=F(c,d,1);
for(d=0;
d<b;
d++)e[d]=c(d);
return e
};
l.random=function(b,c){
return null==c&&(c=b,b=0),b+Math.floor(Math.random()*(c-b+1))
};
l.now=Date.now||function(){
return(new Date).getTime()
};

var z={
"&":"&amp;
","<":"&lt;
",">":"&gt;
",'"':"&quot;
","'":"&#x27;
","`":"&#x60;
"
},O=l.invert(z),m=function(b){
var c=function(c){
return b[c]
},d="(?:"+l.keys(b).join("|")+")",e=RegExp(d),f=RegExp(d,"g");
return function(b){
return b=null==b?"":""+b,e.test(b)?b.replace(f,c):b
}
};
l.escape=m(z);
l.unescape=m(O);
l.result=function(b,c,d){
l.isArray(c)||(c=[c]);
var e=c.length;
if(!e)return l.isFunction(d)?d.call(b):d;
for(var f=0;
f<e;
f++){
var g=null==b?void 0:b[c[f]];
void 0===g&&(g=d,f=e);
b=l.isFunction(g)?g.call(b):
g
}return b
};
var u=0;
l.uniqueId=function(b){
var c=++u+"";
return b?b+c:c
};
l.templateSettings={
evaluate:/<%([\s\S]+?)%>/g,interpolate:/<%=([\s\S]+?)%>/g,escape:/<%-([\s\S]+?)%>/g
};
var S=/(.)^/,t={
"'":"'","\\":"\\","\r":"r","\n":"n","\u2028":"u2028","\u2029":"u2029"
},W=/\\|'|\r|\n|\u2028|\u2029/g,oa=function(b){
return"\\"+t[b]
};
l.template=function(b,c,d){
!c&&d&&(c=d);
c=l.defaults({

},c,l.templateSettings);
var e;
d=RegExp([(c.escape||S).source,(c.interpolate||S).source,(c.evaluate||S).source].join("|")+
"|$","g");
var f=0,g="__p+='";
b.replace(d,function(c,d,e,j,l){
return g+=b.slice(f,l).replace(W,oa),f=l+c.length,d?g+="'+\n((__t=("+d+"))==null?'':_.escape(__t))+\n'":e?g+="'+\n((__t=("+e+"))==null?'':__t)+\n'":j&&(g+="';
\n"+j+"\n__p+='"),c
});
g+="';
\n";
c.variable||(g="with(obj||{

}){
\n"+g+"
}\n");
g="var __t,__p='',__j=Array.prototype.join,print=function(){
__p+=__j.call(arguments,'');

};
\n"+g+"return __p;
\n";
try{
e=new Function(c.variable||"obj","_",g)
}catch(j){
throw j.source=g,j;

}d=function(b){
return e.call(this,
b,l)
};
return d.source="function("+(c.variable||"obj")+"){
\n"+g+"
}",d
};
l.chain=function(b){
b=l(b);
return b._chain=!0,b
};
var ka=function(b,c){
return b._chain?l(c).chain():c
};
l.mixin=function(b){
return l.each(l.functions(b),function(c){
var d=l[c]=b[c];
l.prototype[c]=function(){
var b=[this._wrapped];
return g.apply(b,arguments),ka(this,d.apply(l,b))
}
}),l
};
l.mixin(l);
l.each("pop push reverse shift sort splice unshift".split(" "),function(b){
var c=d[b];
l.prototype[b]=function(){
var d=this._wrapped;
return c.apply(d,
arguments),"shift"!==b&&"splice"!==b||0!==d.length||delete d[0],ka(this,d)
}
});
l.each(["concat","join","slice"],function(b){
var c=d[b];
l.prototype[b]=function(){
return ka(this,c.apply(this._wrapped,arguments))
}
});
l.prototype.value=function(){
return this._wrapped
};
l.prototype.valueOf=l.prototype.toJSON=l.prototype.value;
l.prototype.toString=function(){
return String(this._wrapped)
};
"function"==typeof define&&define.amd&&define("underscore",[],function(){
return l
})
}();
_=Underscore=Underscore._
});

ig.baked=!0;

ig.module("plugins.paullie-operation").requires("impact.entity").defines(function(){
ig.Entity.prototype.fadeIn=function(b){
this.___isFading||(b=b||{

},this.___isFading=this._isTweening=!0,this.opacity=0,this.pos=b.pos||this._____tempPos||{
x:0,y:0
},(new ig.TweenDef(this)).to({
opacity:1
},b.duration||500).easing(ig.Tween.Easing.Back.EaseOut).onComplete(function(){
delete this.___isFading;
delete this._isTweening;
b.callback?b.callback():""
}.bind(this)).start())
};
ig.Entity.prototype.fadeOut=function(b){
this.___isFading||(b=
b||{

},this._____tempPos={
x:this.pos.x,y:this.pos.y
},this.___isFading=this._isTweening=!0,this.opacity=1,(new ig.TweenDef(this)).to({
opacity:0
},500).easing(ig.Tween.Easing.Back.EaseOut).onComplete(function(){
this.pos={
x:-999,y:-999
};
delete this.___isFading;
delete this._isTweening;
b.callback?b.callback():""
}.bind(this)).start())
};
ig.Entity.prototype.slideUp=function(b){
if(!this._isTweening){
b=b||{

};
this._isTweening=!0;
var c=b.pos||this._____tempPos||{
x:0,y:0
};
this.pos={
x:c.x,y:ig.system.realHeight+
this.size.y
};
b.preCallback?b.preCallback():"";
(new ig.TweenDef(this.pos)).to(c,b.duration||200).easing(ig.Tween.Easing.Back.EaseOut).onComplete(function(){
delete this._isTweening;
b.callback?b.callback():""
}.bind(this)).start()
}
};
ig.Entity.prototype.slideUpExit=function(b){
if(!this._isTweening){
console.log("asdsadasd");
b=b||{

};
this._isTweening=!0;
var c={
x:0,y:-this.size.y
};
b.preCallback?b.preCallback():"";
(new ig.TweenDef(this)).to({
pos:c
},200).easing(ig.Tween.Easing.Linear.EaseNone).onComplete(function(){
delete this._isTweening;

b.callback?b.callback():""
}.bind(this)).start()
}
};
ig.Entity.prototype.slideDown=function(b){
if(!this._isTweening){
b=b||{

};
this._isTweening=!0;
var c=b.pos||this._____tempPos||{
x:0,y:0
};
this.opacity=1;
this.pos={
x:c.x,y:-this.size.y
};
b.preCallback?b.preCallback():"";
(new ig.TweenDef(this.pos)).to(c,b.duration||200).easing(ig.Tween.Easing.Back.EaseOut).onComplete(function(){
delete this._isTweening;
b.callback?b.callback():""
}.bind(this)).start()
}
};
ig.Entity.prototype.slideDownExit=function(b){
if(!this._isTweening){
b=
b||{

};
this._isTweening=!0;
this._____tempPos={
x:this.pos.x,y:this.pos.y
};
b.preCallback?b.preCallback():"";
var c={
x:0,y:ig.system.realHeight+this.size.y
};
(new ig.TweenDef(this)).to({
pos:c
},b.duration||200).easing(ig.Tween.Easing.Back.EaseOut).onComplete(function(){
delete this._isTweening;
b.callback?b.callback():""
}.bind(this)).start()
}
};
ig.Entity.prototype.shake=function(){
(new ig.TweenDef(this.currentAnim)).to({
angle:0.03
},100).easing(ig.Tween.Easing.Back.EaseOut).onComplete(function(){
(new ig.TweenDef(this.currentAnim)).to({
angle:-0.03
},
100).easing(ig.Tween.Easing.Back.EaseOut).onComplete(function(){
(new ig.TweenDef(this.currentAnim)).to({
angle:0
},50).easing(ig.Tween.Easing.Back.EaseOut).onComplete(function(){

}.bind(this)).start()
}.bind(this)).start()
}.bind(this)).start()
};
ig._cFunc={

};
ig._cFunc.shuffleArray=function(b){
for(var c=b.length,d,e;
0!==c;
)e=Math.floor(Math.random()*c),c-=1,d=b[c],b[c]=b[e],b[e]=d;
return b
};
ig._cFunc.stringToArrayString=function(b,c){
c=c||20;
return b.split(/\s+/).reduce(function(b,e){
b.length&&(b[b.length-
1]+" "+e).length<=c?b[b.length-1]+=" "+e:b.push(e);
return b
},[])
};
Object.keys||(Object.keys=function(b){
if(b!==Object(b))throw new TypeError("Object.keys called on non-object");
var c=[],d;
for(d in b)Object.prototype.hasOwnProperty.call(b,d)&&c.push(d);
return c
})
});
ig.baked=!0;

ig.module("plugins.data.color-rgb").defines(function(){
ColorRGB=function(b,c,d,e){
this.r=b||0;
this.g=c||0;
this.b=d||0;
this.a=e||0
};
ColorRGB.prototype={
setRandomColor:function(){
this.r=Math.round(255*Math.random());
this.g=Math.round(255*Math.random());
this.b=Math.round(255*Math.random())
},getStyle:function(){
return"rgba("+this.r+","+this.g+","+this.b+","+this.a+")"
},getHex:function(){
for(var b=this.r.toString(16),c=this.g.toString(16),d=this.b.toString(16);
2>b.length;
)b="0"+b;
for(;
2>c.length;
)c="0"+
c;
for(;
2>d.length;
)d="0"+d;
return"#"+b+c+d
},getInvertedColor:function(){
return new ColorRGB(255-this.r,255-this.g,255-this.b,255-this.a)
},clone:function(){
return new ColorRGB(this.r,this.g,this.b,this.a)
}
}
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
var g=window.innerHeight/mobileHeight,p=window.innerWidth/
mobileWidth;
f.css("left",this.pos.x*p);
f.css("top",this.pos.y*g);
f.css("width",this.size.x*p);
f.css("height",this.size.y*g)
}else g=w/2-destW/2,p=h/2-destH/2,console.log(g,p),f.css("left",g+this.pos.x*multiplier),f.css("top",p+this.pos.y*multiplier),f.css("width",this.size.x*multiplier),f.css("height",this.size.y*multiplier);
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
collides:ig.Entity.COLLIDES.NEVER,type:ig.Entity.TYPE.A,size:new Vector2(48,48),fillColor:null,zIndex:200,init:function(b,c,d){
this.parent(b,c,d);
this._parent&&(this.zIndex=this._parent.zIndex+10);
this.zIndex=this.btnZIndex||this.zIndex;
this.btnSize?this.size=this.btnSize:this.imageFile1&&(this.size={
x:this.imageFile1.width,y:this.imageFile1.height
},b=new ig.AnimationSheet(this.imageFile1.path,
this.size.x,this.size.y),this.currentAnim=this._unpushedImage=new ig.Animation(b,0,[0],!0),this.imageFile2&&(b=new ig.AnimationSheet(this.imageFile2.path,this.size.x,this.size.y),this._pushedImage=new ig.Animation(b,0,[0],!0)))
},initMoreGamesButton:function(){
ig.global.wm||(this.div_layer_name=this.div_layer_name?this.div_layer_name:"more-games",_SETTINGS.MoreGames.Enabled?(_SETTINGS.MoreGames.Link&&(this.link=_SETTINGS.MoreGames.Link),_SETTINGS.MoreGames.NewWindow&&(this.newWindow=_SETTINGS.MoreGames.NewWindow),
this.clickableLayer=new ClickableDivLayer(this)):this.kill(),this.enableMoreGames=function(b){
b?(b=ig.domHandler.getElementById("#"+this.div_layer_name),ig.domHandler.show(b)):(b=ig.domHandler.getElementById("#"+this.div_layer_name),ig.domHandler.hide(b))
}.bind(this))
},update:function(){
var b=ig.game.io.getClickPos().x,c=ig.game.io.getClickPos().y;
this._unpushedImage&&!this.disable&&(this.currentAnim=this._unpushedImage);
!this.disable&&this._pushedImage&&(b>=this.pos.x&&b<=this.pos.x+this.size.x&&
c>=this.pos.y&&c<=this.pos.y+this.size.y)&&(this.currentAnim=this._pushedImage)
},draw:function(){
var b=ig.system.context,c=20,d=_STRINGS.FontStyle[0],e=this.btnTextColor||"black";
b.save();
b.globalAlpha=this.opacity;
this.parent();
this.btnText&&(c=this.btnTextSize||22,posX=this.pos.x+this.size.x/2+(this.btnTextAdjustX||0),posY=this.pos.y+this.size.y/2+0.3*c+(this.btnTextAdjustY||0),b.textAlign="center",b.font=c+"px "+d,b.fillStyle=e,b.fillText(this.btnText,posX,posY),this.subText&&(c=this.subTextSize||
20,posX=this.pos.x+this.size.x/2+(this.btnTextAdjustX||0),posY=this.pos.y+this.size.y/2+0.3*c+(this.btnTextAdjustY||0)+1.2*c,e="rgba(124, 171, 216, "+this.opacity+")",b.textAlign="center",b.font=c+"px "+d,b.fillStyle=e,b.fillText("("+this.subText+")",posX,posY)));
this.enableHitBoxDisplay&&(b.fillStyle="red",b.rect(this.pos.x,this.pos.y,this.size.x,this.size.y),b.stroke());
b.restore()
},changeImageTo:function(b){
this.currentAnim=b?this._pushedImage:this._unpushedImage
},clicked:function(){
!this._isTweening&&
!this.disable&&(this.disableButtonSound||ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.ballKick),this.onClicked?this.onClicked():"")
},clicking:function(){
this._pushedImage&&!this.disable&&(this.currentAnim=this._pushedImage);
if(this.onClicking)this.onClicking()
},released:function(){
for(var b=ig.game.getEntitiesByType(EntityVolumeSlider),c=0;
c<b.length;
c++)b[c].___isDraggable=!1;
this._isTweening||this.disable||(this.onReleased?this.onReleased():"")
},releasedOutside:function(){
for(var b=
ig.game.getEntitiesByType(EntityVolumeSlider),c=0;
c<b.length;
c++)b[c].___isDraggable=!1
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
var g=ig.domHandler.create("a");
e?(ig.domHandler.attr(g,"href",c),ig.domHandler.attr(g,"target","_blank")):ig.domHandler.attr(g,"href",c);
c=ig.domHandler.create("img");
ig.domHandler.css(c,{
width:"100%",height:"100%"
});
ig.domHandler.attr(c,"src",d);
d=Math.min(ig.sizeHandler.scaleRatioMultiplier.x,
ig.sizeHandler.scaleRatioMultiplier.y);
if(ig.ua.mobile){
e=ig.domHandler.getElementById("#canvas");
e=ig.domHandler.getOffsets(e);
var p=e.left,n=e.top;
console.log(e.left);
ig.sizeHandler.disableStretchToFitOnMobileFlag?(e=Math.floor(p+this.pos.x*ig.sizeHandler.scaleRatioMultiplier.x)+"px",n=Math.floor(n+this.pos.y*ig.sizeHandler.scaleRatioMultiplier.y)+"px",p=Math.floor(this.size.x*ig.sizeHandler.scaleRatioMultiplier.x)+"px",d=Math.floor(this.size.y*ig.sizeHandler.scaleRatioMultiplier.y)+"px"):(e=Math.floor(this.pos.x*
ig.sizeHandler.sizeRatio.x)+"px",n=Math.floor(this.pos.y*ig.sizeHandler.sizeRatio.y)+"px",p=Math.floor(this.size.x*ig.sizeHandler.sizeRatio.x)+"px",d=Math.floor(this.size.y*ig.sizeHandler.sizeRatio.y)+"px")
}else e=ig.domHandler.getElementById("#canvas"),e=ig.domHandler.getOffsets(e),p=e.left,n=e.top,ig.sizeHandler.enableStretchToFitOnDesktopFlag?(e=Math.floor(p+this.pos.x*ig.sizeHandler.sizeRatio.x)+"px",n=Math.floor(n+this.pos.y*ig.sizeHandler.sizeRatio.y)+"px",p=Math.floor(this.size.x*ig.sizeHandler.sizeRatio.x)+
"px",d=Math.floor(this.size.y*ig.sizeHandler.sizeRatio.y)+"px"):(e=Math.floor(p+this.pos.x*d)+"px",n=Math.floor(n+this.pos.y*d)+"px",p=Math.floor(this.size.x*d)+"px",d=Math.floor(this.size.y*d)+"px");
ig.domHandler.css(f,{
"float":"left",position:"absolute",left:e,top:n,width:p,height:d,"z-index":3
});
ig.domHandler.addEvent(f,"mousemove",ig.input.mousemove.bind(ig.input),!1);
ig.domHandler.appendChild(g,c);
ig.domHandler.appendChild(f,g);
ig.domHandler.appendToBody(f);
ig.sizeHandler.dynamicClickableEntityDivs[b]=
{

};
ig.sizeHandler.dynamicClickableEntityDivs[b].width=this.size.x;
ig.sizeHandler.dynamicClickableEntityDivs[b].height=this.size.y;
ig.sizeHandler.dynamicClickableEntityDivs[b].entity_pos_x=this.pos.x;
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
this.sheildTimer&&0<this.sheildTimer.delta()&&(3>this.shieldAnim?(this.shieldAnim++,this.sheildTimer.reset()):(this.sheildTimer=null,this.moveTimer=new ig.Timer(0.001),this.mIconTimer=new ig.Timer(0.05),this.titleTimer=new ig.Timer(0.15)));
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
checkAgainst:ig.Entity.TYPE.BOTH,size:new Vector2(1,1),isFirstPressed:!1,isPressed:!1,isReleased:!1,isHovering:!1,hoveringItem:null,objectArray:[],clickedObjectList:[],ignorePause:!0,zIndex:5500,check:function(b){
this.objectArray.push(b)
},clickObject:function(b){
this.isFirstPressed&&"function"==typeof b.clicked&&(b.clicked(),this.addToClickedObjectList(b));
this.isPressed&&!this.isReleased&&
"function"==typeof b.clicking&&b.clicking();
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
x:10,y:10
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
var g=w/2-destW/2,p=h/
2-destH/2;
w==mobileWidth?($("#"+f.id).css("left",this.pos.x),$("#"+f.id).css("top",this.pos.y)):($("#"+f.id).css("left",g+this.pos.x*multiplier),$("#"+f.id).css("top",p+this.pos.y*multiplier));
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
ig.module("game.levels.opening").requires("impact.image","game.entities.opening-kitty").defines(function(){
LevelOpening={
entities:[{
type:"EntityOpeningKitty",x:520,y:212
}],layer:[]
}
});
ig.baked=!0;

ig.module("game.entities.panel.panel-settings").requires("impact.entity").defines(function(){
EntitySettingsPanel=ig.Entity.extend({
zIndex:1500,gravityFactor:0,showOpaque:!1,opacity:1,buttons:{

},otherEntities:{

},buttonImages:[new ig.Image("media/graphics/game/menu/button_home.png"),new ig.Image("media/graphics/game/menu/button_restart.png"),new ig.Image("media/graphics/game/menu/button_play02.png")],backgroundImage:new ig.Image("media/graphics/game/menu/panel02.png"),init:function(b,c,d){
this.parent(b,
c,d);
this._parent&&(this.zIndex=this._parent.zIndex+1500);
this.size={
x:this.backgroundImage.width,y:this.backgroundImage.height
};
this.animSheet=new ig.AnimationSheet(this.backgroundImage.path,this.size.x,this.size.y);
this.addAnim("idle",1,[0],!0)
},ready:function(){
this.spawnButtons();
this.spawnOtherEntities()
},spawnButtons:function(){
this.buttons={

};
var b=this;
"MENU_SETTINGS"===this.panelType?this.buttons.closeSettings=ig.game.spawnEntity(EntityButton,-999,-999,{
_parent:this,imageFile1:this.buttonImages[0],
onClicked:function(){
ig.game.GAME_MENU.updateDataInLocalStorage(ig.game.GAME_MENU.getGameData());
b.hide()
}
}):"PAUSE_PANEL"===this.panelType&&(this.buttons.homeBtn=ig.game.spawnEntity(EntityButton,-999,-999,{
_parent:this,imageFile1:this.buttonImages[0],onClicked:function(){
ig.game.GAME_MENU.updateDataInLocalStorage(ig.game.GAME_MENU.getGameData());
b.hide();
ig.game.bobbleheadSoccerRoyaleInGame.goToState("HOME")
}
}),this.buttons.resumeBtn=ig.game.spawnEntity(EntityButton,-999,-999,{
_parent:this,imageFile1:this.buttonImages[2],
onClicked:function(){
ig.game.GAME_MENU.updateDataInLocalStorage(ig.game.GAME_MENU.getGameData());
b.hide();
ig.game.bobbleheadSoccerRoyaleInGame.goToState("UNPAUSE")
}
}),this.buttons.restartBtn=ig.game.spawnEntity(EntityButton,-999,-999,{
_parent:this,imageFile1:this.buttonImages[1],onClicked:function(){
ig.game.GAME_MENU.updateDataInLocalStorage(ig.game.GAME_MENU.getGameData());
b.hide();
ig.game.bobbleheadSoccerRoyaleInGame.goToState("RESTART")
}
}))
},spawnOtherEntities:function(){
this.otherEntities={
bgmVolume:ig.game.spawnEntity(EntityVolumeSlider,
-ig.system.realWidth,0,{
isBgm:!0,_parent:this
}),sfxVolume:ig.game.spawnEntity(EntityVolumeSlider,-ig.system.realWidth,0,{
isBgm:!1,_parent:this
})
}
},update:function(){
this.parent();
this.otherEntities.bgmVolume&&(this.otherEntities.bgmVolume.pos={
x:this.pos.x+this.size.x/2-0.38*this.otherEntities.bgmVolume.size.x,y:this.pos.y+0.3*this.size.y
});
this.otherEntities.sfxVolume&&(this.otherEntities.sfxVolume.pos={
x:this.pos.x+this.size.x/2-0.38*this.otherEntities.sfxVolume.size.x,y:this.pos.y+0.5*this.size.y
});

"MENU_SETTINGS"===this.panelType?this.buttons.closeSettings&&(this.buttons.closeSettings.pos={
x:this.pos.x+this.size.x/2-0.5*this.buttons.closeSettings.size.x,y:this.pos.y+this.size.y-this.buttons.closeSettings.size.y-25
}):"PAUSE_PANEL"===this.panelType&&(this.buttons.homeBtn&&(this.buttons.homeBtn.pos={
x:this.pos.x+this.size.x/2-0.5*this.buttons.homeBtn.size.x-1.5*this.buttons.resumeBtn.size.x,y:this.pos.y+this.size.y-this.buttons.homeBtn.size.y-25
}),this.buttons.resumeBtn&&(this.buttons.resumeBtn.pos=
{
x:this.pos.x+this.size.x/2-0.5*this.buttons.resumeBtn.size.x,y:this.pos.y+this.size.y-this.buttons.resumeBtn.size.y-25
}),this.buttons.restartBtn&&(this.buttons.restartBtn.pos={
x:this.pos.x+this.size.x/2-0.5*this.buttons.restartBtn.size.x+1.5*this.buttons.resumeBtn.size.x,y:this.pos.y+this.size.y-this.buttons.restartBtn.size.y-25
}))
},draw:function(){
var b=ig.system.context,c=_STRINGS.FontStyle[0],d=_STRINGS.FontColor[0],e=0,f=0;
this.showOpaque&&(c=b.globalAlpha,b.globalAlpha=0.8,b.fillRect(0,0,ig.system.realWidth,
ig.system.realHeight),b.globalAlpha=c);
this.parent();
b.save();
b.globalAlpha=this.opacity;
var g=_STRINGS.Game.Settings;
"PAUSE_PANEL"===this.panelType&&(g=_STRINGS.Game.Pause);
e=this.pos.x+this.size.x/2;
f=this.pos.y+20+22;
d=_STRINGS.FontColor[0];
c=_STRINGS.FontStyle[0];
b.textAlign="center";
b.font="35px "+c;
b.fillStyle=d;
b.fillText(g,e,f);
b.restore()
},show:function(){
if(!this._isTweening){
"MENU_SETTINGS"===this.panelType?ig.game.GAME_MENU.disableChildren(!0):ig.game.bobbleheadSoccerRoyaleInGame.disableChildren(!0);

this.otherEntities.bgmVolume.getVolumeFromStorage();
this.otherEntities.sfxVolume.getVolumeFromStorage();
this.showOpaque=!0;
this.pos={
x:ig.system.realWidth/2-this.size.x/2,y:-this.size.y
};
var b={
x:ig.system.realWidth/2-this.size.x/2,y:ig.system.realHeight/2-this.size.y/2
};
ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.cardSlide);
this.slideDown({
duration:200,pos:b,callback:function(){

}.bind(this)
})
}
},hide:function(){
this._isTweening||("MENU_SETTINGS"===this.panelType?ig.game.GAME_MENU.disableChildren(!1):
ig.game.bobbleheadSoccerRoyaleInGame.disableChildren(!1),this.pos.y=-this.size.y,this.showOpaque=!1)
}
});
EntityVolumeSlider=EntityButton.extend({
zIndex:100,size:{
x:257,y:18
},animSheet:new ig.AnimationSheet("media/graphics/game/menu/volume_slider.png",257,18),sliderBarImage:new ig.Image("media/graphics/game/menu/volume_bar.png"),sliderImage:new ig.Image("media/graphics/game/menu/volume_slider.png"),sfxImage:new ig.Image("media/graphics/game/menu/icon_sfx.png"),bgmImage:new ig.Image("media/graphics/game/menu/icon_bgm.png"),
value:1,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this._parent&&(this.zIndex=this._parent.zIndex+5);
this.getVolumeFromStorage();
b=new ig.AnimationSheet(this.sliderImage.path,this.sliderImage.width,this.sliderImage.height);
this.sliderImageAnim=new ig.Animation(b,0,[0])
},getVolumeFromStorage:function(){
var b=ig.game.GAME_MENU.getGameData().sfxVolume||1,c=ig.game.GAME_MENU.getGameData().bgmVolume||1;
this.isBgm?(this.value=c,ig.soundHandler.bgmPlayer.volume(c)):(this.value=b,
ig.soundHandler.sfxPlayer.volume(b))
},clicked:function(){
this.___isDraggable=!0
},clicking:function(){

},released:function(){
this.___isDraggable=!1;
for(var b=ig.game.getEntitiesByType(EntityVolumeSlider),c=0;
c<b.length;
c++)b[c].___isDraggable=!1;
b=ig.game.GAME_MENU.getGameData();
c=Math.round(100*this.value)/100;
this.isBgm?(ig.soundHandler.bgmPlayer.volume(c),b.bgmVolume=c):(ig.soundHandler.sfxPlayer.volume(c),b.sfxVolume=c);
ig.game.GAME_MENU.updateDataInLocalStorage(b);
ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.kick)
},
releasedOutside:function(){
this.___isDraggable=!1;
for(var b=ig.game.getEntitiesByType(EntityVolumeSlider),c=0;
c<b.length;
c++)b[c].___isDraggable=!1;
b=ig.game.GAME_MENU.getGameData();
c=Math.round(100*this.value)/100;
this.isBgm?(ig.soundHandler.bgmPlayer.volume(c),b.bgmVolume=c):(ig.soundHandler.sfxPlayer.volume(c),b.sfxVolume=c);
ig.game.GAME_MENU.updateDataInLocalStorage(b);
ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.kick)
},update:function(){
this.parent();
if(this.___isDraggable){
var b=
ig.game.io.getClickPos().x;
ig.game.io.getClickPos();
b>=this.pos.x&&b<=this.pos.x+this.size.x&&(this.value=(b-this.pos.x)/this.size.x,b=Math.round(100*this.value)/100,1E-4>b&&(b=1E-4),this.isBgm?ig.soundHandler.bgmPlayer.volume(b):ig.soundHandler.sfxPlayer.volume(b))
}
},draw:function(){
var b=ig.system.context,c=0,d=0;
this.parent();
b.save();
b.globalAlpha=this._parent.opacity;
c=this.pos.x;
d=this.pos.y;
this.sliderBarImage.draw(c,d);
c=this.pos.x-1.8*this.bgmImage.width;
d=this.pos.y;
this.isBgm?this.bgmImage.draw(c,
d-0.35*this.bgmImage.height):this.sfxImage.draw(c,d+this.size.y/2-0.4*this.sfxImage.height);
c=this.pos.x+0.38*this.sliderImage.width;
d=this.pos.y;
this.sliderImageAnim.alpha=this._parent.opacity;
this.sliderImageAnim.draw(c+(this.sliderBarImage.width-0.76*this.sliderImage.width)*this.value-0.5*this.sliderImage.width,d+this.size.y/2-0.4*this.sfxImage.height);
b.restore()
}
})
});
ig.baked=!0;

ig.module("game.entities.panel.panel-select-level").requires("impact.entity","game.entities.buttons.button").defines(function(){
EntitySelectLevelPanel=ig.Entity.extend({
zIndex:1500,gravityFactor:0,showOpaque:!1,opacity:1,buttons:{

},otherEntities:{

},currentPageNum:0,LEVEL_BUTTON_PER_PAGE:9,buttonImages:[new ig.Image("media/graphics/game/menu/button_arrow_left.png"),new ig.Image("media/graphics/game/menu/button_arrow_right.png"),new ig.Image("media/graphics/game/menu/level_box.png"),new ig.Image("media/graphics/game/menu/button_back.png"),
new ig.Image("media/graphics/game/menu/button_back_pushed.png"),new ig.Image("media/graphics/game/menu/button_play.png"),new ig.Image("media/graphics/game/menu/button_play_pushed.png"),new ig.Image("media/graphics/game/menu/button_close.png")],backgroundImage:new ig.Image("media/graphics/game/menu/panel.png"),init:function(b,c,d){
this.parent(b,c,d);
this._parent&&(this.zIndex=this._parent.zIndex+1500);
this.size={
x:this.backgroundImage.width,y:this.backgroundImage.height
};
this.animSheet=new ig.AnimationSheet(this.backgroundImage.path,
this.size.x,this.size.y);
this.addAnim("idle",1,[0],!0);
this.spawnButtons();
this.spawnLevelButtons()
},ready:function(){

},spawnButtons:function(){
this.buttons={

};
var b=this;
this.buttons.buttonLeft=ig.game.spawnEntity(EntityButton,-999,-999,{
_parent:this,imageFile1:this.buttonImages[0],onClicked:function(){
b.spawnLevelButtons("next")
}
});
this.buttons.buttonRight=ig.game.spawnEntity(EntityButton,-999,-999,{
_parent:this,imageFile1:this.buttonImages[1],onClicked:function(){
b.spawnLevelButtons("prev")
}
});

this.buttons.buttonClose=ig.game.spawnEntity(EntityButton,-999,-999,{
_parent:this,imageFile1:this.buttonImages[7],onClicked:function(){
b.hide()
}
})
},spawnLevelButtons:function(b){
var c=this;
this.buttonsLevel&&_.mapObject(this.buttonsLevel,function(b,d){
c.buttonsLevel[d].kill()
});
this.buttonsLevel={

};
"next"===b?this.currentPageNum++:"prev"===b&&this.currentPageNum--;
1<this.currentPageNum?this.currentPageNum=0:0>this.currentPageNum&&(this.currentPageNum=1);
b=ig.game.GAME_MENU.getGameData().levels;
for(var d=
(this.currentPageNum+1)*this.LEVEL_BUTTON_PER_PAGE,e=this.currentPageNum*this.LEVEL_BUTTON_PER_PAGE;
e<d;
e++){
var f=b[e],g=b[e-1],p=!1;
g&&!g.isCompleted&&(p=!0);
this.buttonsLevel["level_"+e]=ig.game.spawnEntity(EntityLevelButton,-999,-999,{
_parent:this,isLocked:p,levelIndex:e,levelInfo:f
})
}
},update:function(){
this.parent();
var b=this;
this.buttons.buttonLeft&&(this.buttons.buttonLeft.pos=0<this.currentPageNum?{
x:this.pos.x+20,y:this.pos.y+0.5*this.size.y-this.buttons.buttonLeft.size.y/2
}:{
x:-this.buttons.buttonLeft.size.x,
y:-this.buttons.buttonLeft.size.y
});
this.buttons.buttonRight&&(this.buttons.buttonRight.pos=1>this.currentPageNum?{
x:this.pos.x+this.size.x-this.buttons.buttonRight.size.x-20,y:this.pos.y+0.5*this.size.y-this.buttons.buttonRight.size.y/2
}:{
x:-this.buttons.buttonRight.size.x,y:-this.buttons.buttonRight.size.y
});
this.buttons.buttonClose&&(this.buttons.buttonClose.pos={
x:this.pos.x+this.size.x-this.buttons.buttonClose.size.x-8,y:this.pos.y+8
});
if(this.buttonsLevel){
var c=this.pos.x+0.132*this.size.x,
d=this.pos.y+0.12*this.size.y,e=0;
_.mapObject(this.buttonsLevel,function(f){
e++;
f.pos={
x:c,y:d
};
0==e%3?(d+=f.size.y+10,c=b.pos.x+0.132*b.size.x):c+=f.size.x+10
})
}
},draw:function(){
var b=ig.system.context,c=_STRINGS.FontStyle[0],d=_STRINGS.FontColor[0],e=0,f=0;
this.showOpaque&&(c=b.globalAlpha,b.globalAlpha=0.8,b.fillRect(0,0,ig.system.realWidth,ig.system.realHeight),b.globalAlpha=c);
this.parent();
b.save();
b.globalAlpha=this.opacity;
var g=_STRINGS.Game.SelectLevel,e=this.pos.x+this.size.x/2,f=this.pos.y+
20+22,d=_STRINGS.FontColor[0],c=_STRINGS.FontStyle[0];
b.textAlign="center";
b.font="35px "+c;
b.fillStyle=d;
b.fillText(g,e,f);
b.restore()
},show:function(){
if(!this._isTweening){
this.currentPageNum=0;
this.spawnLevelButtons();
ig.game.GAME_MENU.disableChildren(!0);
this.showOpaque=!0;
this.pos={
x:ig.system.realWidth/2-this.size.x/2,y:-this.size.y
};
var b={
x:ig.system.realWidth/2-this.size.x/2,y:ig.system.realHeight/2-this.size.y/2
};
ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.cardSlide);

this.slideDown({
duration:200,pos:b
})
}
},hide:function(){
this._isTweening||(ig.game.GAME_MENU.disableChildren(!1),this.pos.y=-this.size.y,this.showOpaque=!1)
}
});
EntityLevelButton=EntityButton.extend({
trophyImage:new ig.Image("media/graphics/game/menu/level_box_trophy.png"),trophyUnfinishImage:new ig.Image("media/graphics/game/menu/level_box_trophy_unfinish.png"),lockedImage:new ig.Image("media/graphics/game/menu/level_box_lock.png"),buttonImage:new ig.Image("media/graphics/game/menu/level_box.png"),
init:function(b,c,d){
this.parent(b,c,d);
this._parent&&(this.zIndex=this._parent.zIndex+10);
this.size={
x:this.buttonImage.width,y:this.buttonImage.height
};
b=new ig.AnimationSheet(this.buttonImage.path,this.size.x,this.size.y);
this.currentAnim=this._unpushedImage=new ig.Animation(b,0,[0],!0)
},update:function(){
this.parent()
},draw:function(){
var b=ig.system.context,c=20,d=_STRINGS.FontStyle[0],e=_STRINGS.FontStyle[0],f=0,g=0;
b.save();
b.globalAlpha=this.opacity;
this.parent();
f=this.pos.x+this.size.x/
2;
g=this.pos.y+c+22;
e=_STRINGS.FontColor[0];
d=_STRINGS.FontStyle[0];
b.textAlign="center";
b.font="42px "+d;
b.fillStyle=e;
b.fillText(this.levelIndex+1,f,g);
c=this.trophyUnfinishImage;
this.isLocked?c=this.lockedImage:this.levelInfo.isCompleted&&(c=this.trophyImage);
f=this.pos.x+this.size.x/2-c.width/2;
g=this.pos.y+0.5*this.size.y;
c.draw(f,g);
this.levelInfo.isCompleted&&0<this.levelInfo.highscore&&(f=this.pos.x+this.size.x/2,g=this.pos.y+0.68*this.size.y,e=_STRINGS.FontColor[1],d=_STRINGS.FontStyle[0],
b.textAlign="center",b.font="12px "+d,b.fillStyle=e,b.fillText(this.levelInfo.highscore,f,g));
b.restore()
},clicked:function(){
if(!this._isTweening&&!this._parent._isTweening){
var b=ig.game.getEntitiesByType(EntitySelectPlayerPanel)[0];
if((!b||!b._isTweening)&&!this.isLocked)this.parent(),ig.game.GAME_MENU.setGameData("selectedLevel",this.levelIndex),ig.game.GAME_MENU.goToState("SELECT PLAYER")
}
},clicking:function(){

},released:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.panel.panel-select-player").requires("impact.entity","game.entities.buttons.button").defines(function(){
EntitySelectPlayerPanel=ig.Entity.extend({
zIndex:1500,gravityFactor:0,showOpaque:!1,opacity:1,buttons:{

},otherEntities:{

},currentPageNum:0,PLAYER_BUTTON_PER_PAGE:3,buttonImages:[new ig.Image("media/graphics/game/menu/button_arrow_left.png"),new ig.Image("media/graphics/game/menu/button_arrow_right.png"),new ig.Image("media/graphics/game/menu/level_box.png"),new ig.Image("media/graphics/game/menu/button_back.png"),
new ig.Image("media/graphics/game/menu/button_back_pushed.png"),new ig.Image("media/graphics/game/menu/button_play.png"),new ig.Image("media/graphics/game/menu/button_play_pushed.png")],backgroundImage:new ig.Image("media/graphics/game/menu/panel.png"),init:function(b,c,d){
this.parent(b,c,d);
this._parent&&(this.zIndex=this._parent.zIndex+1500);
this.size={
x:this.backgroundImage.width,y:this.backgroundImage.height
};
this.animSheet=new ig.AnimationSheet(this.backgroundImage.path,this.size.x,this.size.y);

this.addAnim("idle",1,[0],!0);
this.spawnButtons();
this.spawnPlayerButtons()
},ready:function(){

},spawnButtons:function(){
this.buttons={

};
var b=this;
this.buttons.buttonLeft=ig.game.spawnEntity(EntityButton,-999,-999,{
_parent:this,imageFile1:this.buttonImages[0],onClicked:function(){
b.spawnPlayerButtons("prev")
}
});
this.buttons.buttonRight=ig.game.spawnEntity(EntityButton,-999,-999,{
_parent:this,imageFile1:this.buttonImages[1],onClicked:function(){
b.spawnPlayerButtons("next")
}
});
this.buttons.buttonBack=
ig.game.spawnEntity(EntityButton,-999,-999,{
_parent:this,imageFile1:this.buttonImages[3],onClicked:function(){
var c=ig.game.getEntitiesByType(EntitySelectLevelPanel)[0];
if(!c||!c._isTweening)if(c=ig.game.getEntitiesByType(EntitySelectPlayerPanel)[0],!c||!c._isTweening)b.hide(),ig.game.GAME_MENU.goToState("SELECT LEVEL")
}
});
this.buttons.buttonPlay=ig.game.spawnEntity(EntityButton,-999,-999,{
_parent:this,imageFile1:this.buttonImages[5],onClicked:function(){
var b=ig.game.getEntitiesByType(EntitySelectLevelPanel)[0];

if(!b||!b._isTweening)b=ig.game.getEntitiesByType(EntitySelectPlayerPanel)[0],(!b||!b._isTweening)&&ig.game.GAME_MENU.goToState("GAME")
}
})
},spawnPlayerButtons:function(b){
var c=this;
this.buttonsPlayer&&_.mapObject(this.buttonsPlayer,function(b,d){
c.buttonsPlayer[d].kill()
});
this.buttonsPlayer={

};
"next"===b?this.currentPageNum++:"prev"===b&&this.currentPageNum--;
3<this.currentPageNum?this.currentPageNum=0:0>this.currentPageNum&&(this.currentPageNum=1);
var d=ig.game.GAME_MENU.getGameData();
b=d.characters;

for(var d=d.levels,e=(this.currentPageNum+1)*this.PLAYER_BUTTON_PER_PAGE,f=this.currentPageNum*this.PLAYER_BUTTON_PER_PAGE;
f<e&&f<b.length;
f++){
var g=b[f],p=!0,n=d[g.reqLevel];
if(n&&n.isCompleted||!n)p=!1;
this.buttonsPlayer["player_"+f]=ig.game.spawnEntity(EntityPlayerButton,-999,-999,{
_parent:this,isLocked:p,playerIndex:f,playerInfo:g
})
}
},update:function(){
this.parent();
this.buttons.buttonLeft&&(this.buttons.buttonLeft.pos=0<this.currentPageNum?{
x:this.pos.x+9,y:this.pos.y+0.5*this.size.y-this.buttons.buttonLeft.size.y/
2
}:{
x:-this.buttons.buttonLeft.size.x,y:-this.buttons.buttonLeft.size.y
});
this.buttons.buttonRight&&(this.buttons.buttonRight.pos=3>this.currentPageNum?{
x:this.pos.x+this.size.x-this.buttons.buttonRight.size.x-9,y:this.pos.y+0.5*this.size.y-this.buttons.buttonRight.size.y/2
}:{
x:-this.buttons.buttonRight.size.x,y:-this.buttons.buttonRight.size.y
});
this.buttons.buttonBack&&(this.buttons.buttonBack.pos={
x:this.pos.x+this.size.x/2-this.buttons.buttonBack.size.x/2-0.77*this.buttons.buttonBack.size.x,y:this.pos.y+
this.size.y-this.buttons.buttonBack.size.y-20
});
this.buttons.buttonPlay&&(this.buttons.buttonPlay.pos={
x:this.pos.x+this.size.x/2-this.buttons.buttonPlay.size.x/2+0.78*this.buttons.buttonPlay.size.x,y:this.pos.y+this.size.y-this.buttons.buttonPlay.size.y-20
});
if(this.buttonsPlayer&&0<_.keys(this.buttonsPlayer).length){
var b=_.sample(_.keys(this.buttonsPlayer)),c=this.pos.x+this.size.x/2-this.buttonsPlayer[b].size.x/2,d=this.pos.y+0.12*this.size.y,e=0;
_.mapObject(this.buttonsPlayer,function(b){
e++;

b.pos={
x:c,y:d
};
d+=b.size.y+10
})
}
},draw:function(){
var b=ig.system.context,c=_STRINGS.FontStyle[0],d=_STRINGS.FontColor[0],e=0,f=0;
this.showOpaque&&(c=b.globalAlpha,b.globalAlpha=0.8,b.fillRect(0,0,ig.system.realWidth,ig.system.realHeight),b.globalAlpha=c);
this.parent();
b.save();
b.globalAlpha=this.opacity;
var g=_STRINGS.Game.SelectPlayer,e=this.pos.x+this.size.x/2,f=this.pos.y+20+22,d=_STRINGS.FontColor[0],c=_STRINGS.FontStyle[0];
b.textAlign="center";
b.font="35px "+c;
b.fillStyle=d;
b.fillText(g,e,
f);
b.restore()
},show:function(){
if(!this._isTweening){
this.currentPageNum=0;
this.spawnPlayerButtons();
ig.game.GAME_MENU.disableChildren(!0);
this.showOpaque=!0;
this.pos={
x:ig.system.realWidth/2-this.size.x/2,y:-this.size.y
};
var b={
x:ig.system.realWidth/2-this.size.x/2,y:ig.system.realHeight/2-this.size.y/2
};
ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.cardSlide);
this.slideDown({
duration:200,pos:b
})
}
},hide:function(){
this._isTweening||(ig.game.GAME_MENU.disableChildren(!1),this.pos.y=
-this.size.y,this.showOpaque=!1)
}
});
EntityPlayerButton=EntityButton.extend({
playersPortrait:[new ig.Image("media/graphics/game/characters/portrait/kris_raynaldo.png"),new ig.Image("media/graphics/game/characters/portrait/eezco.png"),new ig.Image("media/graphics/game/characters/portrait/emyl_frostberg.png"),new ig.Image("media/graphics/game/characters/portrait/hary_cain.png"),new ig.Image("media/graphics/game/characters/portrait/john_mikelo.png"),new ig.Image("media/graphics/game/characters/portrait/kely_maple.png"),
new ig.Image("media/graphics/game/characters/portrait/lion_amess.png"),new ig.Image("media/graphics/game/characters/portrait/louis_surez.png"),new ig.Image("media/graphics/game/characters/portrait/nay_mars.png"),new ig.Image("media/graphics/game/characters/portrait/tony_crush.png")],charMoveImage:new ig.Image("media/graphics/game/menu/char_move_icon.png"),charKickImage:new ig.Image("media/graphics/game/menu/char_kick_icon.png"),charJumpImage:new ig.Image("media/graphics/game/menu/char_jump_icon.png"),
skillBar1Image:new ig.Image("media/graphics/game/menu/skill_bar01.png"),skillBar2Image:new ig.Image("media/graphics/game/menu/skill_bar02.png"),selectedImage:new ig.Image("media/graphics/game/menu/character_hud_selected.png"),buttonImage:new ig.Image("media/graphics/game/menu/character_hud_locked.png"),init:function(b,c,d){
this.parent(b,c,d);
this._parent&&(this.zIndex=this._parent.zIndex+10);
this.size={
x:this.buttonImage.width,y:this.buttonImage.height
};
b=new ig.AnimationSheet(this.buttonImage.path,
this.size.x,this.size.y);
this.currentAnim=this._unpushedImage=new ig.Animation(b,0,[0],!0);
this.getPortraitImage()
},update:function(){
this.parent()
},draw:function(){
var b=ig.system.context,c=20,d=_STRINGS.FontStyle[0],e=_STRINGS.FontStyle[0],f=0,g=0;
b.save();
b.globalAlpha=this.opacity;
this.parent();
d=ig.game.GAME_MENU.getGameData();
d.selectedPlayer==this.playerIndex&&this.selectedImage.draw(this.pos.x,this.pos.y);
this.portraitImage&&(f=this.pos.x+20,g=this.pos.y+this.size.y/2-this.portraitImage.height/
2,this.portraitImage.draw(f,g));
var p=this.playerInfo.charName.replace("_"," ").toUpperCase(),f=this.pos.x+0.6*this.size.x,g=this.pos.y+c+15,e=d.selectedPlayer==this.playerIndex?_STRINGS.FontColor[1]:_STRINGS.FontColor[0],d=_STRINGS.FontStyle[1];
b.textAlign="center";
b.font="32px "+d;
b.fillStyle=e;
b.fillText(p,f,g);
this.isLocked?(c=14,f=this.pos.x+0.6*this.size.x,g=this.pos.y+this.size.y/2+0.8*c,e=_STRINGS.FontColor[0],d=_STRINGS.FontStyle[0],b.textAlign="center",b.font=c+"px "+d,b.fillStyle=e,b.fillText(_STRINGS.Game.UnlockableAt+
" "+(this.playerInfo.reqLevel+2),f,g)):(f=this.pos.x+0.52*this.size.x-this.charKickImage.width/2,g=this.pos.y+0.62*this.size.y-this.charMoveImage.height/2,this.charKickImage.draw(f,g),this.skillBar1Image.draw(f+1.05*this.charKickImage.width,g+this.charKickImage.height/2-this.skillBar1Image.height/2),this.skillBar2Image.draw(f+1.05*this.charKickImage.width,g+this.charKickImage.height/2-this.skillBar1Image.height/2,0,0,this.skillBar1Image.width*this.playerInfo.stats[1],this.skillBar1Image.height),f=
this.pos.x+0.52*this.size.x-this.charKickImage.width/2-3.5*this.charMoveImage.width,g=this.pos.y+0.62*this.size.y-this.charMoveImage.height/2,this.charMoveImage.draw(f,g),this.skillBar1Image.draw(f+1.05*this.charKickImage.width,g+this.charKickImage.height/2-this.skillBar1Image.height/2),this.skillBar2Image.draw(f+1.05*this.charKickImage.width,g+this.charKickImage.height/2-this.skillBar1Image.height/2,0,0,this.skillBar1Image.width*this.playerInfo.stats[0],this.skillBar1Image.height),f=this.pos.x+0.52*
this.size.x-this.charKickImage.width/2+3.5*this.charMoveImage.width,g=this.pos.y+0.62*this.size.y-this.charMoveImage.height/2,this.charJumpImage.draw(f,g),this.skillBar1Image.draw(f+1.05*this.charKickImage.width,g+this.charKickImage.height/2-this.skillBar1Image.height/2),this.skillBar2Image.draw(f+1.05*this.charKickImage.width,g+this.charKickImage.height/2-this.skillBar1Image.height/2,0,0,this.skillBar1Image.width*this.playerInfo.stats[2],this.skillBar1Image.height));
b.restore()
},getPortraitImage:function(){
var b=
this;
_.each(this.playersPortrait,function(c){
-1<c.path.indexOf(b.playerInfo.charName)&&(b.portraitImage=c)
})
},clicked:function(){
!this._isTweening&&!this.isLocked&&(this.parent(),ig.game.GAME_MENU.setGameData("selectedPlayer",this.playerIndex))
},clicking:function(){

},released:function(){

}
})
});
ig.baked=!0;

ig.module("game.entities.menu.crowd").requires("impact.entity").defines(function(){
EntityCrowd=ig.Entity.extend({
zIndex:1,gravityFactor:0,crowdImages:[new ig.Image("media/graphics/game/menu/crowd03.png")],currentDoing:null,doings:[],init:function(b,c,d){
this.parent(b,c,d);
b=_.sample(this.crowdImages);
this.size={
x:b.width,y:b.height
};
this.animSheet=new ig.AnimationSheet(b.path,b.width,b.height);
this.addAnim("idle",1,[0],!0)
},addDoings:function(b){
switch(b){
case "dance":this.doings.push("dance");
break;

case "jump":this.doings.push("jump");
break;
case "nothing":this.doings.push("nothing")
}
},doNextDoing:function(){
1>this.doings.length&&this.addDoings(_.sample("dance dance dance jump jump nothing".split(" ")));
this.currentDoing=this.doings.pop();
switch(this.currentDoing){
case "dance":this.doDance();
break;
case "jump":this.doJump();
break;
case "nothing":this.doNothing()
}
},doDance:function(){
var b=1;
0.5>=Math.random()&&(b=-1);
(new ig.TweenDef(this.currentAnim)).to({
angle:0.3*Math.random()*b
},650*Math.random()).easing(ig.Tween.Easing.Linear.EaseNone).onComplete(function(){
(new ig.TweenDef(this.currentAnim)).to({
angle:0
},
500).easing(ig.Tween.Easing.Linear.EaseNone).onComplete(function(){
delete this.currentDoing
}.bind(this)).start()
}.bind(this)).start()
},doJump:function(){
var b=this.pos.y;
(new ig.TweenDef(this.pos)).to({
y:this.pos.y-10*this.scale.x
},300*Math.random()).easing(ig.Tween.Easing.Linear.EaseNone).onComplete(function(){
(new ig.TweenDef(this.pos)).to({
y:b
},300*Math.random()).easing(ig.Tween.Easing.Linear.EaseNone).onComplete(function(){
delete this.currentDoing
}.bind(this)).start()
}.bind(this)).start()
},doNothing:function(){
(new ig.TweenDef(this)).to({

},
3E3*Math.random()).easing(ig.Tween.Easing.Linear.EaseNone).onComplete(function(){
delete this.currentDoing
}.bind(this)).start()
},update:function(){
this.parent();
this.currentDoing||this.doNextDoing()
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.menu.menu").requires("impact.entity","game.entities.panel.panel-settings","game.entities.panel.panel-select-level","game.entities.panel.panel-select-player","game.entities.menu.crowd").defines(function(){
EntityMenu=ig.Entity.extend({
zIndex:1,pos:new Vector2(0,0),gravityFactor:0,DEFAULT_CHARACTERS:[{
charName:"tony_crush",reqLevel:-1,stats:[0.1,0.1,0.1]
},{
charName:"nay_mars",reqLevel:0,stats:[0.3,0.1,0.1]
},{
charName:"kris_raynaldo",reqLevel:2,stats:[0.4,0.2,0.1]
},{
charName:"louis_surez",
reqLevel:4,stats:[0.2,0.2,0.3]
},{
charName:"john_mikelo",reqLevel:7,stats:[0.2,0.2,0.5]
},{
charName:"kely_maple",reqLevel:9,stats:[0.5,0.3,0.3]
},{
charName:"hary_cain",reqLevel:11,stats:[0.6,0.2,0.4]
},{
charName:"emyl_frostberg",reqLevel:13,stats:[0.65,0.4,0.9]
},{
charName:"eezco",reqLevel:14,stats:[0.8,0.6,0.6]
},{
charName:"lion_amess",reqLevel:16,stats:[0.95,1,0.8]
}],DEFAULT_LEVELS:[{
isCompleted:!1,aiDifficulty:0.65,mvSpd:0.2,groundPositions:[],highscore:0
},{
isCompleted:!1,aiDifficulty:0.65,mvSpd:0.3,
groundPositions:[],highscore:0
},{
isCompleted:!1,aiDifficulty:0.7,mvSpd:0.4,groundPositions:[{
point1:{
x:560,y:170
}
}],highscore:0
},{
isCompleted:!1,aiDifficulty:0.7,mvSpd:0.4,groundPositions:[{
point1:{
x:560,y:190
}
}],highscore:0
},{
isCompleted:!1,aiDifficulty:0.75,mvSpd:0.5,groundPositions:[{
point1:{
x:560,y:215
}
}],highscore:0
},{
isCompleted:!1,aiDifficulty:0.75,mvSpd:0.6,groundPositions:[{
point1:{
x:560,y:235
}
}],highscore:0
},{
isCompleted:!1,aiDifficulty:0.8,mvSpd:0.6,groundPositions:[{
point1:{
x:560,y:245
}
}],
highscore:0
},{
isCompleted:!1,aiDifficulty:0.8,mvSpd:0.7,groundPositions:[{
point1:{
x:560,y:160
},point2:{
x:560,y:270
}
}],highscore:0
},{
isCompleted:!1,aiDifficulty:0.85,mvSpd:0.7,groundPositions:[{
point1:{
x:560,y:160
},point2:{
x:560,y:270
},speed:1600,delay:600
}],highscore:0
},{
isCompleted:!1,aiDifficulty:0.85,mvSpd:0.7,groundPositions:[{
point1:{
x:300,y:225
},point2:{
x:820,y:225
},speed:1500,delay:300
}],highscore:0
},{
isCompleted:!1,aiDifficulty:0.87,mvSpd:0.8,groundPositions:[{
point1:{
x:300,y:240
},point2:{
x:820,
y:240
},speed:1300,delay:100
}],highscore:0
},{
isCompleted:!1,aiDifficulty:0.89,mvSpd:0.8,groundPositions:[{
point1:{
x:320,y:170
},point2:{
x:800,y:250
}
}],highscore:0
},{
isCompleted:!1,aiDifficulty:0.92,mvSpd:0.8,groundPositions:[{
point1:{
x:560,y:160
},point2:{
x:560,y:270
},speed:1700,delay:500
},{
point1:{
x:300,y:220
},point2:{
x:820,y:220
},speed:1500,delay:500
}],highscore:0
},{
isCompleted:!1,aiDifficulty:0.94,mvSpd:0.9,groundPositions:[{
point1:{
x:560,y:160
},point2:{
x:560,y:270
},speed:1300,delay:300
},{
point1:{
x:300,
y:220
},point2:{
x:820,y:220
},speed:1100,delay:400
}],highscore:0
},{
isCompleted:!1,aiDifficulty:0.96,mvSpd:0.9,groundPositions:[{
point1:{
x:320,y:280
},point2:{
x:800,y:170
},speed:700,delay:100
}],highscore:0
},{
isCompleted:!1,aiDifficulty:0.98,mvSpd:0.9,groundPositions:[{
point1:{
x:800,y:170
},point2:{
x:320,y:280
},speed:400,delay:10
}],highscore:0
},{
isCompleted:!1,aiDifficulty:1,mvSpd:1,groundPositions:[{
point1:{
x:320,y:280
},point2:{
x:800,y:170
},speed:500,delay:10
},{
point1:{
x:800,y:280
},point2:{
x:320,y:170
},
speed:500,delay:10
}],highscore:0
},{
isCompleted:!1,aiDifficulty:1,mvSpd:3,groundPositions:[],highscore:0
}],DEFAULT_EFFECTS:[{
effectName:"slow",value:0.5
},{
effectName:"freeze",value:1
},{
effectName:"power kick",value:0.75
}],buttonImages:[new ig.Image("media/graphics/game/menu/button_blank.png")],init:function(b,c,d){
this.parent(b,c,d);
ig.game.GAME_MENU=this;
this._GAME_KEY_CODE_=ig.game.gameKeyCode;
this.GAME_STORAGE_NAME=ig.game.gameStorageName;
this.initData();
ig.game.unlockAllLevelsAndCharacters=this.unlockAllLevelsAndCharacters.bind(this);

ig.game.resetGameData=this.resetGameData.bind(this)
},unlockAllLevelsAndCharacters:function(){
for(var b=this.getGameData(),c=0;
c<b.levels.length;
c++)b.levels[c].isCompleted=!0;
this.updateDataInLocalStorage(b)
},resetGameData:function(){
var b=this.defaultGameData();
this.updateDataInLocalStorage(b)
},ready:function(){
ig.global.wm||(this.initializeUI(),ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.crowdGoal))
},update:function(){
this.parent()
},draw:function(){
this.parent()
},initData:function(){
var b=
ig.game.storageGet("game_code");
if(!ig.game.storageGet(this.GAME_STORAGE_NAME)||b!=this._GAME_KEY_CODE_)console.log("Set Data to default..."),ig.game.storageSet("game_code",this._GAME_KEY_CODE_),this.setDefaultData();
this.updateDataInGame()
},defaultGameData:function(){
return{
sfxVolume:1,bgmVolume:1,selectedLevel:0,selectedPlayer:0,levels:this.DEFAULT_LEVELS.slice(),characters:this.DEFAULT_CHARACTERS.slice()
}
},setDefaultData:function(){
var b=this.defaultGameData();
this.updateDataInLocalStorage(b);

return b
},getGameData:function(){
return ig.game[this.GAME_STORAGE_NAME]
},setGameData:function(b,c){
ig.game[this.GAME_STORAGE_NAME][b]=c;
this.updateDataInLocalStorage(ig.game[this.GAME_STORAGE_NAME])
},updateDataInGame:function(){
ig.game[this.GAME_STORAGE_NAME]=ig.game.storageGet(this.GAME_STORAGE_NAME)
},updateDataInLocalStorage:function(b){
b=b||ig.game[this.GAME_STORAGE_NAME];
ig.game.storageSet(this.GAME_STORAGE_NAME,b);
this.updateDataInGame()
},initializeUI:function(){
var b=ig.system.realHeight/2-
this.size.y/2;
this.buttons={
btnPlay:ig.game.spawnEntity(EntityButton,-999,-999,{
_parent:this,imageFile1:this.buttonImages[0],btnText:_STRINGS.Game.ButtonPlay,btnTextColor:_STRINGS.FontColor[1],onClicked:function(){
this.goToState("SELECT LEVEL")
}.bind(this),ready:function(){
this.pos={
x:ig.system.realWidth/2-this.size.x/2,y:b
}
}
}),btnSettings:ig.game.spawnEntity(EntityButton,-999,-999,{
_parent:this,imageFile1:this.buttonImages[0],btnText:_STRINGS.Game.ButtonSettings,btnTextColor:_STRINGS.FontColor[1],
onClicked:function(){
this.goToState("SETTINGS")
}.bind(this),ready:function(){
this.pos={
x:ig.system.realWidth/2-this.size.x/2,y:b+1.5*this.size.y
}
}
}),btnMoreGames:ig.game.spawnEntity(EntityButton,-999,-999,{
_parent:this,imageFile1:this.buttonImages[0],btnText:_STRINGS.Game.ButtonMoreGames,btnTextColor:_STRINGS.FontColor[1],btnTextSize:17,onClicked:function(){

}.bind(this),ready:function(){
_SETTINGS.MoreGames.Enabled?(this.pos={
x:ig.system.realWidth/2-this.size.x/2,y:b+3*this.size.y
},this.initMoreGamesButton()):
this.pos={
x:-999,y:-999
}
}
})
};
this.otherEntities={
panelSettings:ig.game.spawnEntity(EntitySettingsPanel,-ig.system.realWidth,0,{
_parent:this,panelType:"MENU_SETTINGS"
}),panelSelectLevel:ig.game.spawnEntity(EntitySelectLevelPanel,-ig.system.realWidth,0,{
_parent:this
}),panelSelectPlayer:ig.game.spawnEntity(EntitySelectPlayerPanel,-ig.system.realWidth,0,{
_parent:this
})
};
for(var c=0.04*ig.system.realWidth,d=0.057*ig.system.realHeight,e=0;
10>e;
e++){
for(var f=c,g=0;
8>g;
g++)this.otherEntities["crowd_L"+e+
g]=ig.game.spawnEntity(EntityCrowd,f,d,{
_parent:this
}),this.otherEntities["crowd_L"+e+g].zIndex+=parseFloat("0."+e+g),f+=1.12*this.otherEntities["crowd_L"+e+g].size.x;
d+=30
}c=0.6*ig.system.realWidth;
d=0.057*ig.system.realHeight;
for(e=0;
10>e;
e++){
f=c;
for(g=0;
8>g;
g++)this.otherEntities["crowd_R"+e+g]=ig.game.spawnEntity(EntityCrowd,f,d,{
_parent:this
}),this.otherEntities["crowd_R"+e+g].zIndex+=parseFloat("0."+e+g),f+=1.12*this.otherEntities["crowd_R"+e+g].size.x;
d+=30
}
},goToState:function(b){
switch(b){
case "SELECT LEVEL":this.otherEntities.panelSelectLevel.show();

break;
case "SELECT PLAYER":this.otherEntities.panelSelectLevel.hide();
this.otherEntities.panelSelectPlayer.show();
break;
case "GAME":this.disableChildren(!0);
ig.game.director.jumpTo(LevelIngame);
break;
case "SETTINGS":this.otherEntities.panelSettings.show()
}
},disableChildren:function(b){
var c=Object.keys(this.buttons);
b=b?!0:!1;
for(var d=0;
d<c.length;
d++)this.buttons[c[d]].disable=b;
_SETTINGS.MoreGames.Enabled&&this.buttons.btnMoreGames&&this.buttons.btnMoreGames.enableMoreGames(!b)
}
})
});
ig.baked=!0;

ig.module("game.entities.menu.logo").requires("impact.entity").defines(function(){
EntityLogo=ig.Entity.extend({
zIndex:2,gravityFactor:0,backgroundImage:new ig.Image("media/graphics/game/menu/logo_title.png"),init:function(b,c,d){
this.parent(b,c,d);
this.size={
x:this.backgroundImage.width,y:this.backgroundImage.height
};
this.animSheet=new ig.AnimationSheet(this.backgroundImage.path,this.backgroundImage.width,this.backgroundImage.height);
this.addAnim("idle",1,[0],!0)
},update:function(){
this.parent()
},
draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.menu.confetti").requires("impact.entity").defines(function(){
EntityConfetti=ig.Entity.extend({
zIndex:1010,pos:new Vector2(0,0),pieces:[],NUMBER_OF_PIECES:50,lastUpdateTime:Date.now(),gravityFactor:0,init:function(b,c,d){
this.parent(b,c,d);
delete this._______triggeredOnce
},ready:function(){
this.triggerConfetti()
},triggerConfetti:function(b){
this._______triggeredOnce||(this._______triggeredOnce=!0,this.pieces=[],this.spawnConfettis(b),this.____startSpawning=!0)
},update:function(){
this.parent();

this.____startSpawning&&this.updateConfetti()
},draw:function(){
var b=ig.system.context;
b.save();
this.parent();
this.pieces.forEach(function(c){
b.save();
b.fillStyle=c.color;
b.translate(c.x+c.size/2,c.y+c.size/2);
b.rotate(c.rotation);
b.fillRect(-c.size/2,-c.size/2,c.size,c.size);
b.restore()
});
b.restore()
},spawnConfettis:function(b){
for(;
this.pieces.length<this.NUMBER_OF_PIECES;
)this.pieces.push(new CONFETTI_PIECE(Math.random()*ig.system.realWidth,b?-20:Math.random()*ig.system.realHeight))
},updateConfetti:function(){
for(var b=
Date.now(),c=this.pieces.length-1;
0<=c;
c--){
var d=this.pieces[c];
d.y>ig.system.realHeight?this.pieces.splice(c,1):(d.y+=d.gravity,d.rotation+=d.rotationSpeed)
}this.spawnConfettis(!0);
this.lastUpdateTime=b
}
})
});
function CONFETTI_PIECE(b,c){
this.x=b;
this.y=c;
this.size=12*(0.8*Math.random()+0.5);
this.gravity=1.2*Math.random()+0.8;
this.rotation=2*Math.PI*Math.random();
this.rotationSpeed=0.1*Math.random()+0.05;
this.color=RANDOM_COLOR()
}
function RANDOM_COLOR(){
var b="red green yellow #00008B purple orange".split(" ");
return b[Math.floor(Math.random()*b.length)]
}ig.baked=!0;

ig.module("game.entities.menu.menu-hud").requires("impact.entity").defines(function(){
EntityMenuHud=ig.Entity.extend({
zIndex:490,pos:new Vector2(0,0),gravityFactor:0,playerCharsImages:[new ig.Image("media/graphics/game/characters/char/characters0001.png"),new ig.Image("media/graphics/game/characters/char/characters0002.png"),new ig.Image("media/graphics/game/characters/char/characters0003.png"),new ig.Image("media/graphics/game/characters/char/characters0004.png"),new ig.Image("media/graphics/game/characters/char/characters0005.png"),
new ig.Image("media/graphics/game/characters/char/characters0006.png"),new ig.Image("media/graphics/game/characters/char/characters0007.png"),new ig.Image("media/graphics/game/characters/char/characters0008.png"),new ig.Image("media/graphics/game/characters/char/characters0009.png"),new ig.Image("media/graphics/game/characters/char/characters0010.png")],init:function(b,c,d){
this.parent(b,c,d)
},ready:function(){

},update:function(){
this.parent()
},draw:function(){
this.parent();
this.playerCharsImages[4].draw(260,
300);
this.playerCharsImages[3].draw(200,300);
this.playerCharsImages[2].draw(140,300);
this.playerCharsImages[1].draw(80,300);
this.playerCharsImages[0].draw(20,300);
this.playerCharsImages[5].drawTile(580,300,0,this.playerCharsImages[5].width,this.playerCharsImages[5].height,!0);
this.playerCharsImages[6].drawTile(640,300,0,this.playerCharsImages[6].width,this.playerCharsImages[6].height,!0);
this.playerCharsImages[7].drawTile(700,300,0,this.playerCharsImages[7].width,this.playerCharsImages[7].height,
!0);
this.playerCharsImages[8].drawTile(760,300,0,this.playerCharsImages[8].width,this.playerCharsImages[8].height,!0);
this.playerCharsImages[9].drawTile(820,300,0,this.playerCharsImages[9].width,this.playerCharsImages[9].height,!0)
}
})
});
ig.baked=!0;

ig.module("game.levels.menu").requires("impact.image","game.entities.menu.menu","game.entities.menu.logo","game.entities.pointer-selector","game.entities.menu.confetti","game.entities.menu.menu-hud").defines(function(){
LevelMenu={
entities:[{
type:"EntityMenu",x:0,y:0
},{
type:"EntityLogo",x:230,y:12
},{
type:"EntityMenuHud",x:-999,y:0
},{
type:"EntityPointerSelector",x:50,y:50
},{
type:"EntityConfetti",x:0,y:0
}],layer:[{
name:"bg",width:16,height:9,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/menu/background.png",
repeat:!1,preRender:!0,distance:"1",tilesize:60,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16],[17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32],[33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48],[49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64],[65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80],[81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96],[97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112],[113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128],[129,130,131,
132,133,134,135,136,137,138,139,140,141,142,143,144]]
}]
};
LevelMenuResources=[new ig.Image("media/graphics/game/menu/background.png")]
});
ig.baked=!0;

ig.module("game.entities.ingame.player").requires("impact.entity","plugins.box2d.entity").defines(function(){
EntityPlayer=ig.Box2DEntity.extend({
zIndex:101,name:"PLAYER",type:ig.Entity.TYPE.B,checkAgainst:ig.Entity.TYPE.B,powerShootCooldown:8,gravityFactor:1,box2dType:2,dynamicType:0,density:2,friction:0,restitution:0,vertices:[{
x:-4.21,y:0.56
},{
x:-3.66,y:-3.7
},{
x:-0.42,y:-5.3
},{
x:3.01,y:-3.4
},{
x:2.46,y:2.4
},{
x:0.92,y:6.22
},{
x:-2.54,y:6.13
}],characterSheetsImages:[new ig.Image("media/graphics/game/characters/kris_raynaldo.png"),
new ig.Image("media/graphics/game/characters/eezco.png"),new ig.Image("media/graphics/game/characters/emyl_frostberg.png"),new ig.Image("media/graphics/game/characters/hary_cain.png"),new ig.Image("media/graphics/game/characters/john_mikelo.png"),new ig.Image("media/graphics/game/characters/kely_maple.png"),new ig.Image("media/graphics/game/characters/lion_amess.png"),new ig.Image("media/graphics/game/characters/louis_surez.png"),new ig.Image("media/graphics/game/characters/nay_mars.png"),new ig.Image("media/graphics/game/characters/tony_crush.png")],
slowEffectSheetImage:new ig.Image("media/graphics/game/ingame/power-up_slow.png"),powerShootEffectSheetImage:new ig.Image("media/graphics/game/ingame/power-up_powershot.png"),freezeEffectSheetImage:new ig.Image("media/graphics/game/ingame/power-up_ice.png"),init:function(b,c,d){
this.selectCharacter();
this.parent(b,c,d);
ig.global.wm||(this.body.SetFixedRotation(!0),this.kickingEntity=ig.game.spawnEntity(EntityPlayerKick,100,100,{
_parent:this
}),b=new ig.AnimationSheet(this.slowEffectSheetImage.path,
this.slowEffectSheetImage.width/6,this.slowEffectSheetImage.height),this.slowEffectAnim=new ig.Animation(b,0.1,[0,1,2,3,4,5]),b=new ig.AnimationSheet(this.powerShootEffectSheetImage.path,this.powerShootEffectSheetImage.width/4,this.powerShootEffectSheetImage.height),this.powerShootEffectAnim=new ig.Animation(b,0.1,[0,1,2,3]),b=new ig.AnimationSheet(this.freezeEffectSheetImage.path,this.freezeEffectSheetImage.width/3,this.freezeEffectSheetImage.height),this.freezeEffectAnim=new ig.Animation(b,0.1,
[0,1,2]),this.powerUpEffect())
},update:function(){
this.parent();
this.slowEffectAnim.update();
this.powerShootEffectAnim.update();
this.freezeEffectAnim.update();
this.kickingEntity.pos={
x:this.pos.x+0.4*this.size.x+0,y:this.pos.y+this.size.y-0.9*this.kickingEntity.size.y+0
};
0<this.powerShootCooldown?"START"===ig.game.bobbleheadSoccerRoyaleInGame.gameStatus&&(this.powerShootCooldown-=ig.system.tick):this.powerShootCooldown=0;
if(0==this.body.m_linearVelocity.y&&30!=this.body.m_linearVelocity.x&&-30!=this.body.m_linearVelocity.x){
var b=
new Box2D.Common.Math.b2Vec2(0,0);
this.body.SetLinearVelocity(b)
}ig.input.state("jump")&&this.playerAction("jump");
ig.input.state("moveright")&&this.playerAction("moveright");
ig.input.state("moveleft")&&this.playerAction("moveleft");
ig.input.state("shoot")?(this.playerAction("shoot"),this.___playerIsKicking=!0):delete this.___playerIsKicking;
ig.input.state("powershoot")&&(this.playerAction("power shoot"),this.___playerIsKicking=!0);
ig.input.state("powershoot")&&this.playerAction("powershoot");
"GAME END"===
ig.game.bobbleheadSoccerRoyaleInGame.gameStatus?ig.game.bobbleheadSoccerRoyaleInGame.playerScore<ig.game.bobbleheadSoccerRoyaleInGame.opponentScore&&"cry"!=this.___currentAnimName?this.changeCharaterAnim("cry"):ig.game.bobbleheadSoccerRoyaleInGame.playerScore>ig.game.bobbleheadSoccerRoyaleInGame.opponentScore&&"win"!=this.___currentAnimName&&this.changeCharaterAnim("win"):"opponent"===ig.game.bobbleheadSoccerRoyaleInGame.___ballGoesTo&&"win"!=this.___currentAnimName?this.changeCharaterAnim("win"):
"player"===ig.game.bobbleheadSoccerRoyaleInGame.___ballGoesTo&&"cry"!=this.___currentAnimName?this.changeCharaterAnim("cry"):this.currentAnim.frame===this.currentAnim.sequence.length-1&&!0==this.currentAnim.stop&&this.changeCharaterAnim("idle")
},draw:function(){
var b=ig.system.context;
b.save();
this.parent();
0<this.___hasBeenFreeze?("START"===ig.game.bobbleheadSoccerRoyaleInGame.gameStatus&&(this.___hasBeenFreeze-=ig.system.tick),posX=this.pos.x+0.2*this.size.x,posY=this.pos.y+this.size.y-30,this.freezeEffectAnim.draw(posX,
posY)):0<this.___hasBeenSlowed?("START"===ig.game.bobbleheadSoccerRoyaleInGame.gameStatus&&(this.___hasBeenSlowed-=ig.system.tick),posX=this.pos.x+0.3*this.size.x,posY=this.pos.y-25,this.slowEffectAnim.draw(posX,posY)):0<this.___hasPowerShoot&&("START"===ig.game.bobbleheadSoccerRoyaleInGame.gameStatus&&(this.___hasPowerShoot-=ig.system.tick),posX=this.pos.x+0.3*this.size.x,posY=this.pos.y-25,this.powerShootEffectAnim.draw(posX,posY));
b.restore()
},getPowerShootCooldownPercentage:function(){
return 1E3*
this.powerShootCooldown/8E3
},powerUpEffect:function(b){
b=b?b.toLowerCase():"";
""===b||!b?this.___hasBeenFreeze=this.___hasPowerShoot=this.___hasBeenSlowed=-1:"slow"===b?this.___hasBeenSlowed=3:"powershoot"===b?this.___hasPowerShoot=3:this.___hasBeenFreeze=3
},selectCharacter:function(){
var b=ig.game.GAME_MENU.getGameData(),b=b.characters[b.selectedPlayer],c=b.charName;
this.selectedPlayer=b;
c=c?c.toLowerCase():"";
""===c&&(c=parseInt(10*Math.random()));
switch(c){
case "eezco":case 1:b=this.characterSheetsImages[1];

break;
case "emyl_frostberg":case 2:b=this.characterSheetsImages[2];
break;
case "hary_cain":case 3:b=this.characterSheetsImages[3];
break;
case "john_mikelo":case 4:b=this.characterSheetsImages[4];
break;
case "kely_maple":case 5:b=this.characterSheetsImages[5];
break;
case "lion_amess":case 6:b=this.characterSheetsImages[6];
break;
case "louis_surez":case 7:b=this.characterSheetsImages[7];
break;
case "nay_mars":case 8:b=this.characterSheetsImages[8];
break;
case "tony_crush":case 9:b=this.characterSheetsImages[9];

break;
default:b=this.characterSheetsImages[0],c="kris_raynaldo"
}this.characterName=c;
var c=b.width/7,d=b.height/6;
this.size={
x:c,y:d
};
this.animSheet=new ig.AnimationSheet(b.path,c,d);
this.addAnim("idle",0.15,[0,1,2,3,4,5,6,7],!1);
this.addAnim("kick",0.02,[8,9,10,11,12,13,14,15,0],!0);
this.addAnim("cry",0.15,[16,17,18,19,20,21,22,23],!1);
this.addAnim("win",0.15,[24,25,26,27,28,29,30,31],!1);
this.addAnim("jump",0.1,[32,33,34,35,36,37,38,39,0],!0);
this.changeCharaterAnim("idle")
},changeCharaterAnim:function(b){
this.anims[b]&&
(this.___currentAnimName=b,this.currentAnim=this.anims[b].rewind())
},playerAction:function(b){
if(!(ig.game.bobbleheadSoccerRoyaleInGame.hasAchievedGoal||"START"!=ig.game.bobbleheadSoccerRoyaleInGame.gameStatus))switch(b=b.toLowerCase(),b){
case "jump":if(180>this.pos.y||0<this.___hasBeenFreeze)break;
b=-500+-600*this.selectedPlayer.stats[2];
b=0<this.___hasBeenSlowed?0.3*b:b;
b=0<this.___hasBeenFreeze?0:b;
b=new Box2D.Common.Math.b2Vec2(0,b);
this.body.ApplyImpulse(b,this.body.GetPosition());
this.body.ApplyTorque(0.24);

this.body.m_angularDamping=0.715;
this.body.m_mass=0.037;
this.body.m_I=3.8E-4;
this.body.SetBullet(!0);
"jump"!=this.___currentAnimName&&this.changeCharaterAnim("jump");
break;
case "moveleft":if(102>=this.pos.x)break;
b=30+20*this.selectedPlayer.stats[0];
b=0<this.___hasBeenSlowed?0.3*b:b;
b=0<this.___hasBeenFreeze?0:b;
b=new Box2D.Common.Math.b2Vec2(-b,this.body.m_linearVelocity.y);
var c=new Box2D.Common.Math.b2Vec2(1,-1);
this.body.ApplyImpulse(c,this.body.GetPosition());
this.body.SetLinearVelocity(b);
this.body.m_angularDamping=
0.715;
this.body.m_mass=0.037;
this.body.SetBullet(!0);
break;
case "moveright":if(745<=this.pos.x)break;
b=30+20*this.selectedPlayer.stats[0];
b=0<this.___hasBeenSlowed?0.3*b:b;
b=0<this.___hasBeenFreeze?0:b;
b=new Box2D.Common.Math.b2Vec2(b,this.body.m_linearVelocity.y);
c=new Box2D.Common.Math.b2Vec2(1,-1);
this.body.ApplyImpulse(c,this.body.GetPosition());
this.body.SetLinearVelocity(b);
this.body.m_angularDamping=0.715;
this.body.m_mass=0.037;
this.body.SetBullet(!0);
break;
case "shoot":if(this.___playerIsKicking||
0<this.___hasBeenFreeze)break;
this._______kickSoundInterval||(ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.kick),this._______kickSoundInterval=setTimeout(function(){
delete this._______kickSoundInterval
}.bind(this),400));
this.changeCharaterAnim("kick");
this.kickingEntity.playKick();
if(!ig.game.bobbleheadSoccerRoyaleInGame.hasAchievedGoal&&this.checkBallIfNearThenKickIt()){
ig.game.bobbleheadSoccerRoyaleInGame.playerHasKickAwhileAgo=!0;
try{
clearTimeout(this.playerHasKickAwhileAgoTimeOut)
}catch(d){

}this.playerHasKickAwhileAgoTimeOut=
setTimeout(function(){
delete ig.game.bobbleheadSoccerRoyaleInGame.playerHasKickAwhileAgo
}.bind(this),1E3)
}break;
case "power shoot":if(this.___playerIsKicking||0<this.___hasBeenFreeze||0<this.powerShootCooldown)break;
this.changeCharaterAnim("kick");
this.kickingEntity.playKick();
if(!ig.game.bobbleheadSoccerRoyaleInGame.hasAchievedGoal&&this.checkBallIfNearThenKickIt(!0)){
ig.game.bobbleheadSoccerRoyaleInGame.playerHasKickAwhileAgo=!0;
try{
clearTimeout(this.playerHasKickAwhileAgoTimeOut)
}catch(e){

}this.playerHasKickAwhileAgoTimeOut=
setTimeout(function(){
delete ig.game.bobbleheadSoccerRoyaleInGame.playerHasKickAwhileAgo
}.bind(this),1E3)
}
}
},getBallKickingAngle:function(){
var b=ig.game.getEntitiesByType(EntitySoccerball)[0];
if(b){
var c=b.pos.x+0.3*b.size.x;
playerRangeKickCenter={
x:this.pos.x+this.size.x/2,y:this.pos.y+(this.pos.y+this.size.y-this.pos.y+this.size.y/2)
};
defaultAngle=20;
bonus=60;
percent=(c-playerRangeKickCenter.x)/50;
1<percent?percent=1:0>percent&&(percent=0);
percent=1-percent;
c=360-defaultAngle;
2>=b.body.m_linearVelocity.y&&
-2<=b.body.m_linearVelocity.y&&(c-=bonus*percent);
return c*(Math.PI/180)
}
},checkBallIsKickable:function(){
var b=ig.game.getEntitiesByType(EntitySoccerball)[0];
if(!b)return!1;
var c=b.pos.x+0.5*b.size.x,d=b.pos.y+0.5*b.size.y,e=this.pos.x+this.size.x/2+50,f=this.pos.y+this.size.y/2,g=this.pos.y+this.size.y;
return c>=this.pos.x+this.size.x/2-50&&c<=e&&d>=f&&d<=g?b:!1
},checkBallIfNearThenKickIt:function(b){
var c=this.checkBallIsKickable();
if(c){
var d=b?900:470+300*this.selectedPlayer.stats[1],d=0<this.___hasPowerShoot?
900:d,e=this.getBallKickingAngle();
x=d*Math.cos(e);
y=d*Math.sin(e);
force=new Box2D.Common.Math.b2Vec2(x,y);
ballStopForce=new Box2D.Common.Math.b2Vec2(0,0);
c.body.SetLinearVelocity(ballStopForce);
c.body.ApplyImpulse(force,this.body.GetPosition());
c.body.ApplyTorque(0.24);
c.body.m_angularDamping=0.715;
c.body.m_mass=0.037;
c.body.m_I=3.8E-4;
c.body.SetBullet(!0);
if(d=b)this.powerShootCooldown=8;
if(0<this.___hasPowerShoot||b)d=!0;
b&&ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.powerEffect);

c.hasKicked(this,d);
return c
}return!1
},beginContact:function(){

},endContact:function(){

},postSolve:function(){

},preSolve:function(b,c){
b&&"OPPONENT"===b.name&&c.SetEnabled(!1)
}
});
EntityPlayerKick=ig.Entity.extend({
zIndex:101,name:"PLAYER-KICK",gravityFactor:0,kickImages:new ig.Image("media/graphics/game/ingame/kick-anim-sheet.png"),init:function(b,c,d){
this.parent(b,c,d);
this.size={
x:this.kickImages.width/8,y:this.kickImages.height
};
this.animSheet=new ig.AnimationSheet(this.kickImages.path,this.size.x,
this.size.y);
this.addAnim("idle",1,[999],!0);
this.addAnim("kick",0.02,[0,1,2,3,4,5,6,6,7,7,7,999],!0)
},update:function(){
this.parent()
},playKick:function(){
this.currentAnim=this.anims.kick.rewind()
},draw:function(){
var b=ig.system.context;
b.save();
this.parent();
b.restore()
}
})
});
ig.baked=!0;

ig.module("game.entities.ingame.soccerball").requires("impact.entity","plugins.box2d.entity").defines(function(){
EntitySoccerball=ig.Box2DEntity.extend({
zIndex:200,type:ig.Entity.TYPE.B,checkAgainst:ig.Entity.TYPE.B,name:"BALL",gravityFactor:1,box2dType:1,dynamicType:0,density:1,friction:0.1,restitution:0.5,ballScaleX:1,ballScaleY:1,ballShadowsLocs:[],BALL_SHADOW_INDEX_COUNT:10,ballImage:new ig.Image("media/graphics/game/ingame/soccerball.png"),ballShadowImage:new ig.Image("media/graphics/game/ingame/soccerball_shadow.png"),
ballPowerShootShadowImage:new ig.Image("media/graphics/game/ingame/soccerball_powershoot_shadow.png"),init:function(b,c,d){
this.size={
x:this.ballImage.width,y:this.ballImage.height
};
this.animSheet=new ig.AnimationSheet(this.ballImage.path,this.ballImage.width,this.ballImage.height);
this.addAnim("idle",1,[0],!0);
this.parent(b,c,d)
},ready:function(){
this.arrow=ig.game.spawnEntity(EntityBallArrow,-999,-999,{

})
},update:function(){
this.parent();
var b=this.body.m_linearVelocity.y||1,c=(this.body.m_linearVelocity.x||
0.1)*Math.cos(this.body.GetAngle()),b=b*Math.sin(this.body.GetAngle()),c=Math.atan(b/c);
this.ballShadowsLocs.push({
x:this.pos.x,y:this.pos.y,opacity:1
});
this.ballShadowsLocs.length>this.BALL_SHADOW_INDEX_COUNT&&this.ballShadowsLocs.shift();
this.setScale(this.ballScaleX,this.ballScaleY);
(c=ig.game.getEntitiesByType(EntityPlayer)[0])&&c.checkBallIsKickable()&&!ig.game.bobbleheadSoccerRoyaleInGame.hasAchievedGoal?(c=c.getBallKickingAngle(),b=POINT_XY_ANGLE(1.8*this.size.x,92-RADIAN_TO_DEGREE(c)),this.arrow.changeAngle(c),
this.arrow.pos={
x:this.pos.x+this.size.x/2-this.arrow.size.x/2+b.x,y:this.pos.y+this.size.y/2-this.arrow.size.y/2+b.y
}):this.arrow&&(this.arrow.pos={
x:-999,y:-999
})
},hasKicked:function(b,c){
b&&(this.lastKickPlayer=b);
this.____lastKickIsPowerShot=c;
this.kickEffectStart();
ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.ballKick)
},kickEffectStart:function(){
(new ig.TweenDef(this)).to({
ballScaleX:0.25*Math.random()+0.75,ballScaleY:0.4*Math.random()+0.6
},150).easing(ig.Tween.Easing.Bounce.EaseOut).onComplete(function(){
this.kickEffectEnd()
}.bind(this)).start()
},
kickEffectEnd:function(){
(new ig.TweenDef(this)).to({
ballScaleX:1,ballScaleY:1
},150).easing(ig.Tween.Easing.Bounce.EaseOut).start()
},draw:function(){
var b=ig.system.context;
b.save();
for(var c=b.globalAlpha,d=1;
d<=this.ballShadowsLocs.length;
d++){
var e=d/this.ballShadowsLocs.length,f=this.ballShadowsLocs[d-1];
b.fillStyle="rgba()";
b.beginPath();
b.globalAlpha=e;
this.____lastKickIsPowerShot?this.ballPowerShootShadowImage.draw(f.x,f.y):this.ballShadowImage.draw(f.x,f.y);
f.opacity-=0.1;
0>f.opacity&&(f.opacity=
0)
}b.globalAlpha=c;
this.parent();
b.restore()
},beginContact:function(b){
this.____lastKickIsPowerShot&&(!b||b&&"OPPONENT"!=b.name&&"PLAYER"===b.name)&&delete this.____lastKickIsPowerShot
},endContact:function(b){
if(b&&"OPPONENT"===b.name||b&&"PLAYER"===b.name)this.lastKickPlayer=b
},postSolve:function(){

},preSolve:function(b,c){
this.lastKickPlayer&&"PLAYER"===this.lastKickPlayer.name&&b&&"OPPONENT"===b.name&&this.____lastKickIsPowerShot||this.lastKickPlayer&&"OPPONENT"===this.lastKickPlayer.name&&b&&
"PLAYER"===b.name&&this.____lastKickIsPowerShot?c.SetEnabled(!1):(b&&"PLAYER"===b.name&&b.pos.x+0.3*b.size.x>this.pos.x-20||b&&"OPPONENT"===b.name&&b.pos.x+0.2*b.size.x<this.pos.x)&&c.SetEnabled(!1)
}
});
EntityBallArrow=ig.Entity.extend({
zIndex:201,gravityFactor:0,ballArrowImage:new ig.Image("media/graphics/game/ingame/ball_arrow.png"),init:function(b,c,d){
this.size={
x:this.ballArrowImage.width,y:this.ballArrowImage.height
};
this.animSheet=new ig.AnimationSheet(this.ballArrowImage.path,this.ballArrowImage.width,
this.ballArrowImage.height);
this.addAnim("idle",1,[0],!0);
this.parent(b,c,d)
},changeAngle:function(b){
this.currentAnim.angle=b
},update:function(){
this.parent()
},draw:function(){
this.parent()
}
})
});
function POINT_XY_ANGLE(b,c){
return{
x:b*Math.sin(2*Math.PI*c/360),y:b*Math.cos(2*Math.PI*c/360)
}
}function RADIAN_TO_DEGREE(b){
return b*(180/Math.PI)
}function DEGREE_TO_RADIAN(b){
return b*(Math.PI/180)
}ig.baked=!0;

ig.module("game.entities.ingame.power-up").requires("impact.entity","plugins.box2d.entity").defines(function(){
EntityPowerUp=ig.Box2DEntity.extend({
zIndex:200,type:ig.Entity.TYPE.B,checkAgainst:ig.Entity.TYPE.B,gravityFactor:0,dynamicType:2,density:2,friction:0.1,restitution:0.5,powerUpImage:new ig.Image("media/graphics/game/ingame/power_up.png"),init:function(b,c,d){
ig.global.wm||(this.size={
x:this.powerUpImage.width/9,y:this.powerUpImage.height
},this.animSheet=new ig.AnimationSheet(this.powerUpImage.path,
this.size.x,this.size.y),this.setRandomPowerUpType(),this.addAnim("pickup",1,[0,1,2,3,4,5,999],!0),this.parent(b,c,d))
},update:function(){
this.parent()
},draw:function(){
var b=ig.system.context;
b.save();
this.parent();
b.restore()
},checkIfHasObtain:function(){
var b=ig.game.getEntitiesByType(EntityPlayer)[0];
this.hasIntersectWith(b);
b=ig.game.getEntitiesByType(EntityOpponent)[0];
this.hasIntersectWith(b);
b=ig.game.getEntitiesByType(EntitySoccerball)[0];
this.hasIntersectWith(b)
},hasIntersectWith:function(b){
return 2*
Math.abs(this.pos.x-b.pos.x)<this.size.x+b.size.x&&2*Math.abs(this.pos.y-b.pos.y)<this.size.y+b.size.y
},setRandomPowerUpType:function(){
this.powerUpType=_.sample(["freeze","powershoot","slow"]);
switch(this.powerUpType){
case "freeze":this.addAnim("freeze",1,[6],!0);
break;
case "powershoot":this.addAnim("powershoot",1,[7],!0);
break;
default:this.addAnim("slow",1,[8],!0)
}this.addAnim("pickUp",0.05,[0,1,2,3,4,5,999],!0)
},pickUpAndkill:function(){
this.__isAlreadyPickUp=!0;
this.currentAnim=this.anims.pickUp.rewind();

switch(this.powerUpType){
case "freeze":ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.freezeEffect);
break;
case "slow":ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.slowEffect);
break;
case "powershoot":ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.powerEffect)
}setTimeout(function(){
this.kill()
}.bind(this),1E3)
},beginContact:function(){

},endContact:function(){

},postSolve:function(){

},preSolve:function(b,c){
c.SetEnabled(!1);
if(b&&b.name&&!this.__isAlreadyPickUp){
var d=
ig.game.getEntitiesByType(EntityPlayer)[0],e=ig.game.getEntitiesByType(EntityOpponent)[0];
switch(b.name){
case "PLAYER":"powershoot"===this.powerUpType?d.powerUpEffect(this.powerUpType):e.powerUpEffect(this.powerUpType);
this.pickUpAndkill();
break;
case "OPPONENT":"powershoot"===this.powerUpType?e.powerUpEffect(this.powerUpType):d.powerUpEffect(this.powerUpType);
this.pickUpAndkill();
break;
case "BALL":b.lastKickPlayer&&"OPPONENT"===b.lastKickPlayer.name?"powershoot"===this.powerUpType?e.powerUpEffect(this.powerUpType):
d.powerUpEffect(this.powerUpType):"powershoot"===this.powerUpType?d.powerUpEffect(this.powerUpType):e.powerUpEffect(this.powerUpType),this.pickUpAndkill()
}
}
}
})
});
ig.baked=!0;

ig.module("game.entities.panel.panel-game-end").requires("impact.entity").defines(function(){
EntityGameEndPanel=ig.Entity.extend({
zIndex:1500,gravityFactor:0,showOpaque:!1,opacity:1,buttons:{

},otherEntities:{

},buttonImages:[new ig.Image("media/graphics/game/menu/button_home.png"),new ig.Image("media/graphics/game/menu/button_restart.png"),new ig.Image("media/graphics/game/menu/button_play02.png")],backgroundImage:new ig.Image("media/graphics/game/menu/panel02.png"),init:function(b,c,d){
this.parent(b,
c,d);
this._parent&&(this.zIndex=this._parent.zIndex+1500);
this.size={
x:this.backgroundImage.width,y:this.backgroundImage.height
};
this.animSheet=new ig.AnimationSheet(this.backgroundImage.path,this.size.x,this.size.y);
this.addAnim("idle",1,[0],!0)
},ready:function(){
this.spawnButtons();
this.spawnOtherEntities()
},spawnButtons:function(){
this.buttons={

};
this.buttons.homeBtn=ig.game.spawnEntity(EntityButton,-999,-999,{
_parent:this,imageFile1:this.buttonImages[0],onClicked:function(){
ig.game.bobbleheadSoccerRoyaleInGame.goToState("HOME")
}
});

this.buttons.restartBtn=ig.game.spawnEntity(EntityButton,-999,-999,{
_parent:this,imageFile1:this.buttonImages[1],onClicked:function(){
ig.game.bobbleheadSoccerRoyaleInGame.goToState("RESTART")
}
});
this.buttons.nextBtn=ig.game.spawnEntity(EntityButton,-999,-999,{
_parent:this,imageFile1:this.buttonImages[2],onClicked:function(){
ig.game.bobbleheadSoccerRoyaleInGame.goToState("NEXT GAME")
}
})
},spawnOtherEntities:function(){
this.otherEntities={

};
this.otherEntities.playerCharacter=ig.game.spawnEntity(EntityPlayerCharacter,
-999,-999,{
_parent:this
});
this.otherEntities.opponentCharacter=ig.game.spawnEntity(EntityPlayerCharacter,-999,-999,{
_parent:this,isFlipX:!0
})
},update:function(){
this.parent();
this.otherEntities.playerCharacter&&(this.otherEntities.playerCharacter.pos={
x:this.pos.x+this.size.x/2-this.otherEntities.playerCharacter.size.x/2-80,y:this.pos.y+50
});
this.otherEntities.opponentCharacter&&(this.otherEntities.opponentCharacter.pos={
x:this.pos.x+this.size.x/2-this.otherEntities.opponentCharacter.size.x/2+80,
y:this.pos.y+50
});
this.____enableNextButton?(this.buttons.homeBtn&&(this.buttons.homeBtn.pos={
x:this.pos.x+this.size.x/2-0.5*this.buttons.homeBtn.size.x-1.5*this.buttons.homeBtn.size.x,y:this.pos.y+this.size.y-this.buttons.homeBtn.size.y-25
}),this.buttons.restartBtn&&(this.buttons.restartBtn.pos={
x:this.pos.x+this.size.x/2-0.5*this.buttons.restartBtn.size.x,y:this.pos.y+this.size.y-this.buttons.restartBtn.size.y-25
}),this.buttons.nextBtn&&(this.buttons.nextBtn.pos={
x:this.pos.x+this.size.x/2-0.5*
this.buttons.nextBtn.size.x+1.5*this.buttons.nextBtn.size.x,y:this.pos.y+this.size.y-this.buttons.nextBtn.size.y-25
})):(this.buttons.homeBtn&&(this.buttons.homeBtn.pos={
x:this.pos.x+this.size.x/2-0.5*this.buttons.homeBtn.size.x-0.8*this.buttons.homeBtn.size.x,y:this.pos.y+this.size.y-this.buttons.homeBtn.size.y-25
}),this.buttons.restartBtn&&(this.buttons.restartBtn.pos={
x:this.pos.x+this.size.x/2-0.5*this.buttons.nextBtn.size.x+0.8*this.buttons.nextBtn.size.x,y:this.pos.y+this.size.y-this.buttons.restartBtn.size.y-
25
}),this.buttons.nextBtn&&(this.buttons.nextBtn.pos={
x:-ig.system.realWidth,y:-ig.system.realHeight
}))
},draw:function(){
var b=ig.system.context,c=20,d=_STRINGS.FontStyle[0],e=_STRINGS.FontColor[0],f=0,g=0;
if(this.showOpaque){
var p=b.globalAlpha;
b.globalAlpha=0.8;
b.fillRect(0,0,ig.system.realWidth,ig.system.realHeight);
b.globalAlpha=p
}this.parent();
b.save();
b.globalAlpha=this.opacity;
p=ig.game.bobbleheadSoccerRoyaleInGame;
ig.game.getEntitiesByType(EntityPlayer);
ig.game.getEntitiesByType(EntityOpponent);

var c=ig.game.GAME_MENU.getGameData(),n=c.levels[c.selectedLevel].highscore,j=_STRINGS.Game.YouLose,e=_STRINGS.FontColor[0],c=35,d=_STRINGS.FontStyle[0];
p.playerScore>p.opponentScore&&(j=_STRINGS.Game.YouWin,e=_STRINGS.FontColor[0]);
f=this.pos.x+this.size.x/2;
g=this.pos.y+c+22;
b.textAlign="center";
b.font=c+"px "+d;
b.fillStyle=e;
b.fillText(j,f,g);
f=this.pos.x;
g=this.pos.y+this.size.y/2+25;
b.font="22px "+d;
b.fillStyle=e;
b.textAlign="left";
b.fillText(_STRINGS.Game.YourScore,f+85,g);
b.fillText(_STRINGS.Game.Highscore,
f+85,g+35);
b.textAlign="right";
b.fillText(parseInt(p.playerScore||0),f+this.size.x-85,g);
b.fillText(parseInt(n||0),f+this.size.x-85,g+35);
b.restore()
},show:function(b){
this._isTweening||(b&&b.playerName&&this.otherEntities.playerCharacter&&(this.otherEntities.playerCharacter.selectCharacter(b.playerName),b.isPlayerWin?this.otherEntities.playerCharacter.changeCharaterAnim("win"):this.otherEntities.playerCharacter.changeCharaterAnim("cry")),b&&b.opponentName&&this.otherEntities.opponentCharacter&&(this.otherEntities.opponentCharacter.selectCharacter(b.opponentName),
b.isPlayerWin?this.otherEntities.opponentCharacter.changeCharaterAnim("cry"):this.otherEntities.opponentCharacter.changeCharaterAnim("win")),b=b||{

},this.____enableNextButton=b.proceedToNext,ig.game.bobbleheadSoccerRoyaleInGame.disableChildren(!0),this.showOpaque=!0,this.pos={
x:ig.system.realWidth/2-this.size.x/2,y:-this.size.y
},this.slideDown({
duration:200,pos:{
x:ig.system.realWidth/2-this.size.x/2,y:ig.system.realHeight/2-this.size.y/2
}
}))
},hide:function(){
this._isTweening||(ig.game.bobbleheadSoccerRoyaleInGame.disableChildren(!1),
this.pos.y=-this.size.y,this.showOpaque=!1)
}
});
EntityPlayerCharacter=ig.Entity.extend({
zIndex:1600,gravityFactor:0,opacity:1,characterSheetsImages:[new ig.Image("media/graphics/game/characters/kris_raynaldo.png"),new ig.Image("media/graphics/game/characters/eezco.png"),new ig.Image("media/graphics/game/characters/emyl_frostberg.png"),new ig.Image("media/graphics/game/characters/hary_cain.png"),new ig.Image("media/graphics/game/characters/john_mikelo.png"),new ig.Image("media/graphics/game/characters/kely_maple.png"),
new ig.Image("media/graphics/game/characters/lion_amess.png"),new ig.Image("media/graphics/game/characters/louis_surez.png"),new ig.Image("media/graphics/game/characters/nay_mars.png"),new ig.Image("media/graphics/game/characters/tony_crush.png")],init:function(b,c,d){
this.isFlipX=d.isFlipX;
this.selectCharacter();
this.parent(b,c,d)
},selectCharacter:function(b){
b=b?b.toLowerCase():"";
""===b&&(b=parseInt(10*Math.random()));
var c=null;
switch(b){
case "eezco":case 1:c=this.characterSheetsImages[1];
break;

case "emyl_frostberg":case 2:c=this.characterSheetsImages[2];
break;
case "hary_cain":case 3:c=this.characterSheetsImages[3];
break;
case "john_mikelo":case 4:c=this.characterSheetsImages[4];
break;
case "kely_maple":case 5:c=this.characterSheetsImages[5];
break;
case "lion_amess":case 6:c=this.characterSheetsImages[6];
break;
case "louis_surez":case 7:c=this.characterSheetsImages[7];
break;
case "nay_mars":case 8:c=this.characterSheetsImages[8];
break;
case "tony_crush":case 9:c=this.characterSheetsImages[9];

break;
default:c=this.characterSheetsImages[0]
}b=c.width/7;
var d=c.height/6;
this.size={
x:b,y:d
};
this.animSheet=new ig.AnimationSheet(c.path,b,d);
this.addAnim("cry",0.15,[16,17,18,19,20,21,22,23],!1);
this.addAnim("win",0.15,[24,25,26,27,28,29,30,31],!1);
this.changeCharaterAnim("cry")
},changeCharaterAnim:function(b){
this.anims[b]&&(this.___currentAnimName=b,this.currentAnim=this.anims[b].rewind(),this.isFlipX&&(this.currentAnim.flip.x=!0))
}
})
});
ig.baked=!0;

ig.module("game.entities.ingame.floating-ground").requires("impact.entity","plugins.box2d.entity").defines(function(){
EntityFloatingGround=ig.Box2DEntity.extend({
zIndex:99,type:ig.Entity.TYPE.B,checkAgainst:ig.Entity.TYPE.B,gravityFactor:0,box2dType:2,dynamicType:2,density:0,friction:0,restitution:0,vertices:[{
x:-8,y:-1.41
},{
x:-0.25,y:-2.9
},{
x:7.88,y:-1.16
},{
x:8,y:2.65
},{
x:-8,y:2.65
}],movingPos:{
x:0,y:0
},floatingGround:new ig.Image("media/graphics/game/ingame/floating_ground.png"),init:function(b,
c,d){
this.size={
x:this.floatingGround.width,y:this.floatingGround.height
};
this.animSheet=new ig.AnimationSheet(this.floatingGround.path,this.floatingGround.width,this.floatingGround.height);
this.addAnim("idle",1,[0],!0);
this.parent(b,c,d);
ig.global.wm||(this.movingPos={
x:this.point1.x,y:this.point1.y
},this.point2&&(this._movingTo="point2",this.moveToPosition(this.point2.x,this.point2.y,this.speed)))
},update:function(){
this.parent();
this.body.SetPosition(new Box2D.Common.Math.b2Vec2((this.movingPos.x-
this.size.x/2)*Box2D.SCALE,(this.movingPos.y-this.size.y/2)*Box2D.SCALE))
},draw:function(){
var b=ig.system.context;
b.save();
this.parent();
b.restore()
},moveToPosition:function(b,c,d){
(new ig.TweenDef(this.movingPos)).to({
x:b,y:c
},d||3E3).onComplete(function(){
if(this.point2){
var b=this.point1;
"point2"===this._movingTo?(this._movingTo="point1",b={
x:this.point1.x,y:this.point1.y
}):(this._movingTo="point2",b={
x:this.point2.x,y:this.point2.y
});
setTimeout(function(){
this.moveToPosition(b.x,b.y,this.speed)
}.bind(this),
this.delay||0)
}
}.bind(this)).easing(ig.Tween.Easing.Cubic.EaseInOut).start()
},beginContact:function(){

},endContact:function(){

},postSolve:function(){

},preSolve:function(b,c){
b&&"BALL"===b.name?c.SetEnabled(!0):c.SetEnabled(!1)
}
})
});
ig.baked=!0;

ig.module("game.entities.panel.panel-tutorial").requires("impact.entity","game.entities.buttons.button").defines(function(){
EntityTutorialPanel=ig.Entity.extend({
zIndex:1500,gravityFactor:0,showOpaque:!1,opacity:1,buttons:{

},otherEntities:{

},currentPageNum:0,LEVEL_BUTTON_PER_PAGE:9,buttonImages:[new ig.Image("media/graphics/game/menu/button_arrow_left.png"),new ig.Image("media/graphics/game/menu/button_arrow_right.png"),new ig.Image("media/graphics/game/menu/level_box.png"),new ig.Image("media/graphics/game/menu/button_back.png"),
new ig.Image("media/graphics/game/menu/button_back_pushed.png"),new ig.Image("media/graphics/game/menu/button_play.png"),new ig.Image("media/graphics/game/menu/button_play_pushed.png"),new ig.Image("media/graphics/game/menu/button_close.png"),new ig.Image("media/graphics/game/menu/button_next.png"),new ig.Image("media/graphics/game/ingame/keyboard_x.png"),new ig.Image("media/graphics/game/ingame/keyboard_space.png"),new ig.Image("media/graphics/game/ingame/button_left.png"),new ig.Image("media/graphics/game/ingame/button_right.png"),
new ig.Image("media/graphics/game/ingame/button_up.png"),new ig.Image("media/graphics/game/menu/button_skip.png")],freezeIconImage:new ig.Image("media/graphics/game/ingame/power-up_ice_icon.png"),slowIconImage:new ig.Image("media/graphics/game/ingame/power-up_slow_icon.png"),powerKickIconImage:new ig.Image("media/graphics/game/ingame/power-up_powershot_icon.png"),backgroundImage:new ig.Image("media/graphics/game/menu/panel.png"),init:function(b,c,d){
this.parent(b,c,d);
this._parent&&(this.zIndex=this._parent.zIndex+
1500);
this.size={
x:this.backgroundImage.width,y:this.backgroundImage.height
};
this.spawnButtons()
},ready:function(){

},spawnButtons:function(){
this.buttons={

};
var b=this;
this.buttons.buttonNext=ig.game.spawnEntity(EntityButton,-999,-999,{
_parent:this,imageFile1:this.buttonImages[8],onClicked:function(){
4>this.currentPageNum&&this.currentPageNum++
}.bind(this)
});
this.buttons.buttonSkip=ig.game.spawnEntity(EntityButton,-999,-999,{
_parent:this,imageFile1:this.buttonImages[14],onClicked:function(){
"TUTORIAL"===
ig.game.bobbleheadSoccerRoyaleInGame.gameStatus&&(ig.game.bobbleheadSoccerRoyaleInGame.gameStatus="TUTORIAL END",ig.game.bobbleheadSoccerRoyaleInGame.otherEntities.panelTutorial.hide(),ig.game.bobbleheadSoccerRoyaleInGame.startNewGame())
}.bind(this)
});
this.buttons.buttonStartGame=ig.game.spawnEntity(EntityButton,-999,-999,{
_parent:this,imageFile1:this.buttonImages[5],onClicked:function(){
b.hide();
ig.game.bobbleheadSoccerRoyaleInGame.startNewGame()
}
})
},update:function(){
this.parent();
this.buttons.buttonSkip&&
(this.buttons.buttonSkip.pos={
x:this.pos.x+this.size.x/2-this.buttons.buttonSkip.size.x/2,y:this.pos.y+this.size.y-this.buttons.buttonSkip.size.y-20
});
3>this.currentPageNum?(this.buttons.buttonNext.pos=this.buttons.buttonNext?{
x:this.pos.x+this.size.x/2-this.buttons.buttonNext.size.x/2,y:this.pos.y+this.size.y-2.2*this.buttons.buttonNext.size.y-20
}:{
x:-this.buttons.buttonNext.size.x,y:-this.buttons.buttonNext.size.y
},this.buttons.buttonStartGame&&(this.buttons.buttonStartGame.pos={
x:-this.buttons.buttonStartGame.size.x,
y:-this.buttons.buttonStartGame.size.y
})):(this.buttons.buttonStartGame&&(this.buttons.buttonStartGame.pos={
x:this.pos.x+this.size.x/2-this.buttons.buttonStartGame.size.x/2,y:this.pos.y+this.size.y-2.2*this.buttons.buttonStartGame.size.y-20
}),this.buttons.buttonNext&&(this.buttons.buttonNext.pos={
x:-this.buttons.buttonNext.size.x,y:-this.buttons.buttonNext.size.y
}))
},controlledClearRec:function(b,c,d,e){
var f=ig.system.context;
f.fillRect(0,0,b,ig.system.realHeight);
f.fillRect(b,0,d,c);
f.fillRect(b,
c+e,d,ig.system.realHeight-(c+e));
f.fillRect(b+d,0,ig.system.realWidth-(b+d),ig.system.realHeight)
},draw:function(){
var b=ig.system.context,c=20,d=_STRINGS.FontStyle[0],e=_STRINGS.FontColor[0],f=0,g=0;
this.showOpaque&&(c=b.globalAlpha,b.globalAlpha=0.6,0==this.currentPageNum&&ig.ua.mobile?this.controlledClearRec(7,ig.system.realHeight-148,335,142):1==this.currentPageNum&&ig.ua.mobile?this.controlledClearRec(ig.system.realWidth-250,ig.system.realHeight-148,243,142):3==this.currentPageNum&&ig.ua.mobile?
this.controlledClearRec(ig.system.realWidth-250,ig.system.realHeight-148,120,40):3==this.currentPageNum&&!ig.ua.mobile?this.controlledClearRec(ig.system.realWidth-130,ig.system.realHeight-148,120,40):b.fillRect(0,0,ig.system.realWidth,ig.system.realHeight),b.globalAlpha=c);
this.parent();
b.save();
b.globalAlpha=this.opacity;
e=_STRINGS.FontColor[0];
c=35;
d=_STRINGS.FontStyle[0];
b.textAlign="center";
b.font=c+"px "+d;
b.fillStyle=e;
0==this.currentPageNum?(e=_STRINGS.FontColor[0],c=25,d=_STRINGS.FontStyle[0],
b.textAlign="center",b.font=c+"px "+d,b.fillStyle=e,ig.ua.mobile?(f=this.pos.x+this.size.x/2,g=this.pos.y+this.size.y/2,b.fillText(_STRINGS.Game.TutorialStep1Mobile,f,g)):(f=this.pos.x+this.size.x/2,g=this.pos.y+c+45,b.fillText(_STRINGS.Game.TutorialStep1,f,g+2.5*this.buttonImages[11].height),this.buttonImages[11].draw(f-this.buttonImages[11].width/2-this.buttonImages[11].width,g+this.buttonImages[11].height+15),this.buttonImages[13].draw(f-this.buttonImages[13].width/2,g+10),this.buttonImages[12].draw(f-
this.buttonImages[12].width/2+this.buttonImages[12].width,g+this.buttonImages[12].height+15))):1==this.currentPageNum?(f=this.pos.x+this.size.x/2,g=this.pos.y+c+45,e=_STRINGS.FontColor[0],c=25,d=_STRINGS.FontStyle[0],b.textAlign="center",b.font=c+"px "+d,b.fillStyle=e,ig.ua.mobile?(g=this.pos.y+this.size.y/2,b.fillText(_STRINGS.Game.TutorialStep2aMobile,f,g-c),b.fillText(_STRINGS.Game.TutorialStep2bMobile,f,g+c)):(b.fillText(_STRINGS.Game.TutorialStep2a,f-200,g+0.6*this.buttonImages[11].height),this.buttonImages[10].draw(f-
this.buttonImages[10].width/2-200,g+80),b.fillText(_STRINGS.Game.TutorialStep2b,f+200,g+2.2*this.buttonImages[11].height),this.buttonImages[9].draw(f-this.buttonImages[9].width/2+200,g+80))):2==this.currentPageNum?(f=this.pos.x+this.size.x/2,g=this.pos.y+c+60,e=_STRINGS.FontColor[0],d=_STRINGS.FontStyle[0],b.textAlign="center",b.font="25px "+d,b.fillStyle=e,b.fillText(_STRINGS.Game.TutorialStep3a,f,g),this.freezeIconImage.draw(f-this.freezeIconImage.width/2-300,g+70),b.fillText(_STRINGS.Game.TutorialStep3b,
f-300,g+150),this.slowIconImage.draw(f-this.slowIconImage.width/2,g+70),b.fillText(_STRINGS.Game.TutorialStep3c,f,g+150),this.powerKickIconImage.draw(f-this.powerKickIconImage.width/2+300,g+70),b.fillText(_STRINGS.Game.TutorialStep3d,f+300,g+150),b.fillText(_STRINGS.Game.TutorialStep3e,f,g+250)):3==this.currentPageNum&&(f=this.pos.x+this.size.x/2,g=this.pos.y+c+120,e=_STRINGS.FontColor[0],c=25,d=_STRINGS.FontStyle[0],b.textAlign="center",b.font=c+"px "+d,b.fillStyle=e,b.fillText(_STRINGS.Game.TutorialStep4a,
f,g),b.fillText(_STRINGS.Game.TutorialStep4b,f,g+c+15),b.fillText(_STRINGS.Game.TutorialStep4c,f,g+170));
b.restore()
},show:function(){
if(!this._isTweening){
this.currentPageNum=0;
this.showOpaque=!0;
this.pos={
x:ig.system.realWidth/2-this.size.x/2,y:-this.size.y
};
var b={
x:ig.system.realWidth/2-this.size.x/2,y:ig.system.realHeight/2-this.size.y/2
};
ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.cardSlide);
this.slideDown({
duration:200,pos:b
})
}
},hide:function(){
this._isTweening||(this.pos.y=
-this.size.y,this.showOpaque=!1)
}
})
});
ig.baked=!0;

ig.module("game.entities.ingame.in-game").requires("impact.entity","game.entities.ingame.player","game.entities.ingame.soccerball","game.entities.ingame.power-up","game.entities.panel.panel-game-end","game.entities.menu.crowd","game.entities.ingame.floating-ground","game.entities.panel.panel-tutorial").defines(function(){
EntityInGame=ig.Entity.extend({
zIndex:1,pos:new Vector2(0,0),gravityFactor:0,playerRemainingTime:45,playerCharacter:null,soccerBall:null,gameStatus:null,hasAchievedGoal:!1,playerScore:0,
opponentScore:0,noPowerUpChance:0.4,freezeChance:0.2,slowChance:0.2,refreshPowerShootChance:0.12,buttonImages:[new ig.Image("media/graphics/game/ingame/button_up.png"),new ig.Image("media/graphics/game/ingame/button_right.png"),new ig.Image("media/graphics/game/ingame/button_left.png"),new ig.Image("media/graphics/game/ingame/button_shoot.png"),new ig.Image("media/graphics/game/ingame/button_power_shoot_active.png"),new ig.Image("media/graphics/game/ingame/button_pause.png"),new ig.Image("media/graphics/game/ingame/button_power_shoot_inactive.png")],
playersPortrait:[new ig.Image("media/graphics/game/characters/portrait/kris_raynaldo.png"),new ig.Image("media/graphics/game/characters/portrait/eezco.png"),new ig.Image("media/graphics/game/characters/portrait/emyl_frostberg.png"),new ig.Image("media/graphics/game/characters/portrait/hary_cain.png"),new ig.Image("media/graphics/game/characters/portrait/john_mikelo.png"),new ig.Image("media/graphics/game/characters/portrait/kely_maple.png"),new ig.Image("media/graphics/game/characters/portrait/lion_amess.png"),
new ig.Image("media/graphics/game/characters/portrait/louis_surez.png"),new ig.Image("media/graphics/game/characters/portrait/nay_mars.png"),new ig.Image("media/graphics/game/characters/portrait/tony_crush.png")],playersSmallPortrait:[new ig.Image("media/graphics/game/characters/portrait_small/kris_raynaldo.png"),new ig.Image("media/graphics/game/characters/portrait_small/eezco.png"),new ig.Image("media/graphics/game/characters/portrait_small/emyl_frostberg.png"),new ig.Image("media/graphics/game/characters/portrait_small/hary_cain.png"),
new ig.Image("media/graphics/game/characters/portrait_small/john_mikelo.png"),new ig.Image("media/graphics/game/characters/portrait_small/kely_maple.png"),new ig.Image("media/graphics/game/characters/portrait_small/lion_amess.png"),new ig.Image("media/graphics/game/characters/portrait_small/louis_surez.png"),new ig.Image("media/graphics/game/characters/portrait_small/nay_mars.png"),new ig.Image("media/graphics/game/characters/portrait_small/tony_crush.png")],init:function(b,c,d){
this.parent(b,c,d);

ig.game.bobbleheadSoccerRoyaleInGame=this
},ready:function(){
if(!ig.global.wm){
var b=ig.game.GAME_MENU.getGameData();
this.selectedPlayer=b.characters[b.selectedPlayer];
this.initializeUI();
ig.game._______hasViewTutorial?this.startNewGame():(this.gameStatus="TUTORIAL",this.buttons.btnPause&&(this.buttons.btnPause.disable=!0),ig.game._______hasViewTutorial=!0,this.rearrangeField(),this.otherEntities.panelTutorial.show())
}
},update:function(){
this.parent();
this.spawnPowerUps();
this.updateGameTime();
this.checkPowerShoot()
},
draw:function(){
this.parent()
},checkPowerShoot:function(){
if(this.buttons.btnPlayerPowerShoot){
var b=ig.game.getEntitiesByType(EntityPlayer)[0];
1<=(b?1-b.getPowerShootCooldownPercentage():0)?this.buttons.btnPlayerPowerShoot.changeImageTo(!1):this.buttons.btnPlayerPowerShoot.changeImageTo(!0)
}
},updateGameTime:function(){
"START"==this.gameStatus&&(this.playerRemainingTime-=ig.system.tick);
0>this.playerRemainingTime&&(this.playerRemainingTime=0,this.gameEnds())
},gameEnds:function(){
this.gameStatus="GAME END";

ig.game.getEntitiesByType(EntityPlayer);
ig.game.getEntitiesByType(EntityOpponent);
var b=ig.game.GAME_MENU.getGameData(),c=b.levels[b.selectedLevel],d=c.highscore;
if(this.playerScore>this.opponentScore)d<this.playerScore&&(c.highscore=parseInt(this.playerScore)),c.isCompleted=!0,ig.game.GAME_MENU.updateDataInLocalStorage(b);
else if(!(this.playerScore<this.opponentScore)){
(b=ig.game.getEntitiesByType(EntityGameHud)[0])&&b.displayMessage(_STRINGS.Game.OverTime);
setTimeout(function(){
this.playerRemainingTime=
15;
this.gameStatus="START";
this.rearrangeField()
}.bind(this),2E3);
return
}ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.whistle);
ig.game.spawnEntity(EntityConfetti,0,0,{
_parent:this
}).triggerConfetti(!0);
setTimeout(function(){
this.goToState("GAME OVER SHOW")
}.bind(this),2E3)
},spawnPowerUps:function(){
var b=ig.game.getEntitiesByType(EntityPowerUp).length;
if("START"===this.gameStatus&&!this.___hasJustSpawnedTimeout&&2>b){
for(var c=b=0,d=ig.game.getEntitiesByType(EntityPowerUp),e=
!1;
!e;
)for(var e=!0,b=ig.system.realWidth/2-250+500*Math.random(),c=100+11*Math.random(),f=0;
f<d.length;
f++)for(var g=d[f],p=[[g.last.x,g.last.y],[g.last.x+g.size.x,g.last.y],[g.last.x+g.size.x,g.last.y+g.size.y],[g.last.x,g.last.y+g.size.x],[g.last.x+g.size.x/2,g.last.y+g.size.y/2]],n=0;
n<p.length;
n++){
var j=p[n];
j[0]>=b&&j[0]<=b+g.size.x&&(j[1]>=c&&j[1]<=c+g.size.y)&&(e=!1)
}this.___hasJustSpawnedTimeout=setTimeout(function(){
delete this.___hasJustSpawnedTimeout
}.bind(this),5E3);
ig.game.spawnEntity(EntityPowerUp,
b,c,{
_parent:this
})
}
},getPlayerPortraitImage:function(b){
var c=this,d=this.playersPortrait[0];
_.each(this.playersPortrait,function(e){
if(-1<e.path.indexOf(b||c.selectedPlayer.charName))d=e
});
return d
},getPlayerSmallPortraitImage:function(b){
var c=this,d=this.playersSmallPortrait[0];
_.each(this.playersSmallPortrait,function(e){
if(-1<e.path.indexOf(b||c.selectedPlayer.charName))d=e
});
return d
},getOpponentPortraitImage:function(){
var b=this,c=this.playersPortrait[0];
_.each(this.playersPortrait,function(d){
-1<
d.path.indexOf(b.selectedPlayer.charName)&&(c=d)
});
return c
},initializeUI:function(){
this.buttons={
btnPlayerUp:ig.game.spawnEntity(EntityButton,-999,-999,{
_parent:this,disableButtonSound:!0,imageFile1:this.buttonImages[0],btnText:"",onClicking:function(){
var b=ig.game.getEntitiesByType(EntityPlayer)[0];
b&&b.playerAction("jump")
}.bind(this),ready:function(){
if(!ig.ua.mobile)return this.pos={
x:-999,y:-999
};
this.pos={
x:10+this.size.x+15,y:ig.system.realHeight-this.size.y-45
}
}
}),btnPlayerRight:ig.game.spawnEntity(EntityButton,
-999,-999,{
_parent:this,disableButtonSound:!0,imageFile1:this.buttonImages[1],btnText:"",onClicking:function(){
var b=ig.game.getEntitiesByType(EntityPlayer)[0];
b&&b.playerAction("moveright")
}.bind(this),ready:function(){
if(!ig.ua.mobile)return this.pos={
x:-999,y:-999
};
this.pos={
x:2*this.size.x+40,y:ig.system.realHeight-this.size.y-10
}
}
}),btnPlayerLeft:ig.game.spawnEntity(EntityButton,-999,-999,{
_parent:this,disableButtonSound:!0,imageFile1:this.buttonImages[2],btnText:"",onClicking:function(){
var b=
ig.game.getEntitiesByType(EntityPlayer)[0];
b&&b.playerAction("moveleft")
}.bind(this),ready:function(){
if(!ig.ua.mobile)return this.pos={
x:-999,y:-999
};
this.pos={
x:10,y:ig.system.realHeight-this.size.y-10
}
}
}),btnPlayerPowerShoot:ig.game.spawnEntity(EntityButton,-999,-999,{
_parent:this,disableButtonSound:!0,imageFile1:this.buttonImages[4],imageFile2:this.buttonImages[6],btnText:"",update:function(){

},onClicked:function(){
var b=ig.game.getEntitiesByType(EntityPlayer)[0];
b&&(b.playerAction("power shoot"),
delete b.___playerIsKicking)
}.bind(this),ready:function(){
this.pos=ig.ua.mobile?{
x:ig.system.realWidth-2*this.size.x-40,y:ig.system.realHeight-this.size.y-10
}:{
x:ig.system.realWidth-this.size.x-20,y:ig.system.realHeight-this.size.y-10
}
}
}),btnPlayerShoot:ig.game.spawnEntity(EntityButton,-999,-999,{
_parent:this,disableButtonSound:!0,imageFile1:this.buttonImages[3],btnText:"",onClicked:function(){
var b=ig.game.getEntitiesByType(EntityPlayer)[0];
b&&(b.playerAction("shoot"),delete b.___playerIsKicking)
}.bind(this),
ready:function(){
if(!ig.ua.mobile)return this.pos={
x:-999,y:-999
};
this.pos={
x:ig.system.realWidth-this.size.x-10,y:ig.system.realHeight-this.size.y-10
}
}
}),btnPause:ig.game.spawnEntity(EntityButton,-999,-999,{
_parent:this,imageFile1:this.buttonImages[5],btnText:"",onClicked:function(){
this.goToState("PAUSE")
}.bind(this),ready:function(){
this.pos={
x:ig.system.realWidth-this.size.x-10,y:10
}
}
})
};
this.otherEntities={
panelTutorial:ig.game.spawnEntity(EntityTutorialPanel,-ig.system.realWidth,0,{
_parent:this
}),
panelPause:ig.game.spawnEntity(EntitySettingsPanel,-ig.system.realWidth,0,{
_parent:this,panelType:"PAUSE_PANEL"
}),panelGameEnd:ig.game.spawnEntity(EntityGameEndPanel,-ig.system.realWidth,0,{
_parent:this
})
};
this.crowdEntities={

};
this.spawnCrowdEntities();
this.floatingGrounds={

};
for(var b=ig.game.GAME_MENU.getGameData(),b=b.levels[b.selectedLevel].groundPositions||[],c=0;
c<b.length;
c++){
var d=b[c];
this.floatingGrounds["floating_ground_"+c]=ig.game.spawnEntity(EntityFloatingGround,100,100,{
point1:d.point1||
{
x:ig.system.realWidth/2,y:ig.system.realHeight/2
},point2:d.point2,speed:d.speed||2E3,delay:d.delay||1E3,_parent:this
})
}
},spawnCrowdEntities:function(){
for(var b=0.2*ig.system.realWidth,c=0.1*ig.system.realHeight,d=0;
10>d;
d++){
for(var e=b,f=0;
8>f;
f++)this.crowdEntities["crowd_A"+d+f]=ig.game.spawnEntity(EntityCrowd,e,c,{
_parent:this
}),this.crowdEntities["crowd_A"+d+f].setScale(0.8,0.8),this.crowdEntities["crowd_A"+d+f].pos={
x:e,y:c
},this.crowdEntities["crowd_A"+d+f].zIndex+=parseFloat("0."+d+f),e+=
2.2*this.crowdEntities["crowd_A"+d+f].size.x;
c+=19.14
}b=0.562*ig.system.realWidth;
c=0.1*ig.system.realHeight;
for(d=0;
10>d;
d++){
e=b;
for(f=0;
8>f;
f++)this.crowdEntities["crowd_B"+d+f]=ig.game.spawnEntity(EntityCrowd,e,c,{
_parent:this
}),this.crowdEntities["crowd_B"+d+f].setScale(0.8,0.8),this.crowdEntities["crowd_B"+d+f].pos={
x:e,y:c
},this.crowdEntities["crowd_B"+d+f].zIndex+=parseFloat("0."+d+f),e+=2.2*this.crowdEntities["crowd_B"+d+f].size.x;
c+=19.14
}b=-0.01*ig.system.realWidth;
c=0.1*ig.system.realHeight;

for(d=0;
10>d;
d++){
e=b;
for(f=0;
3>f;
f++)this.crowdEntities["crowd_C"+d+f]=ig.game.spawnEntity(EntityCrowd,e,c,{
_parent:this
}),this.crowdEntities["crowd_C"+d+f].setScale(0.8,0.8),this.crowdEntities["crowd_C"+d+f].pos={
x:e,y:c
},this.crowdEntities["crowd_C"+d+f].zIndex+=parseFloat("0."+d+f),e+=2.2*this.crowdEntities["crowd_C"+d+f].size.x;
c+=19.14
}b=0.92*ig.system.realWidth;
c=0.1*ig.system.realHeight;
for(d=0;
10>d;
d++){
e=b;
for(f=0;
3>f;
f++)this.crowdEntities["crowd_D"+d+f]=ig.game.spawnEntity(EntityCrowd,
e,c,{
_parent:this
}),this.crowdEntities["crowd_D"+d+f].setScale(0.8,0.8),this.crowdEntities["crowd_D"+d+f].pos={
x:e,y:c
},this.crowdEntities["crowd_D"+d+f].zIndex+=parseFloat("0."+d+f),e+=2.2*this.crowdEntities["crowd_D"+d+f].size.x;
c+=19.14
}
},startNewGame:function(){
ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.crowdGoal);
this.buttons.btnPause&&delete this.buttons.btnPause.disable;
this.opponentScore=this.playerScore=0;
this.playerRemainingTime=45;
this.rearrangeField();
ig.game.getEntitiesByType(EntityGameHud)[0].startCounting();

setTimeout(function(){
this.gameStatus="START";
ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.whistle)
}.bind(this),3200)
},rearrangeField:function(b){
this.hasAchievedGoal=!1;
delete this.___ballGoesTo;
b=(b||"").toLowerCase();
var c=ig.system.realWidth/2-8,d=320;
switch(b){
case "player":c=280;
d=320;
break;
case "opponent":c=ig.system.realWidth-310,d=320
}if(b=ig.game.getEntitiesByType(EntitySoccerball)[0])b.body.SetAngularVelocity(0),b.body.SetLinearVelocity(new Box2D.Common.Math.b2Vec2(0*
Box2D.SCALE,0*Box2D.SCALE)),b.body.SetPosition(new Box2D.Common.Math.b2Vec2(c*Box2D.SCALE,d*Box2D.SCALE));
if(c=ig.game.getEntitiesByType(EntityPlayer)[0])c.body.SetPosition(new Box2D.Common.Math.b2Vec2(2*c.size.x*Box2D.SCALE,250*Box2D.SCALE)),c.changeCharaterAnim("idle"),c.powerUpEffect("");
if(d=ig.game.getEntitiesByType(EntityOpponent)[0])d.body.SetPosition(new Box2D.Common.Math.b2Vec2((ig.system.realWidth-2.2*c.size.x)*Box2D.SCALE,250*Box2D.SCALE)),d.changeCharaterAnim("idle"),d.powerUpEffect("")
},
goToState:function(b){
switch(b){
case "GAME OVER SHOW":b=ig.game.getEntitiesByType(EntityPlayer)[0];
var c=ig.game.getEntitiesByType(EntityOpponent)[0],d=ig.game.GAME_MENU.getGameData();
this.playerScore>this.opponentScore?this.otherEntities.panelGameEnd.show({
proceedToNext:!0,isPlayerWin:!0,playerName:b.characterName,opponentName:c.characterName
}):this.otherEntities.panelGameEnd.show({
proceedToNext:!1,isPlayerWin:!1,playerName:b.characterName,opponentName:c.characterName
});
break;
case "UNPAUSE":this.gameStatus=
"START";
this.buttons.btnPause&&delete this.buttons.btnPause.disable;
if(b=ig.game.getEntitiesByType(EntitySoccerball)[0])b.body.SetAwake(!0),b.body.SetAngularVelocity(ig.game._____pauseAngularVelocity),b.body.SetLinearVelocity(new Box2D.Common.Math.b2Vec2(7*ig.game._____pauseLinearVelocity.x*Box2D.SCALE,ig.game._____pauseLinearVelocity.y*Box2D.SCALE));
break;
case "PAUSE":if("START"!=this.gameStatus)break;
this.buttons.btnPause&&(this.buttons.btnPause.disable=!0);
if(b=ig.game.getEntitiesByType(EntitySoccerball)[0])ig.game._____pauseAngularVelocity=
b.body.GetAngularVelocity(),ig.game._____pauseLinearVelocity={
x:b.body.GetLinearVelocity().x,y:b.body.GetLinearVelocity().y
},b.body.SetAwake(!1);
this.gameStatus="PAUSE";
this.otherEntities.panelPause.show();
break;
case "RESTART":this.disableChildren(!0);
ig.game.director.jumpTo(LevelIngame);
break;
case "NEXT GAME":ig.game.getEntitiesByType(EntityPlayer);
ig.game.getEntitiesByType(EntityOpponent);
d=ig.game.GAME_MENU.getGameData();
d.selectedLevel+1<d.levels.length&&d.selectedLevel++;
ig.game.GAME_MENU.updateDataInLocalStorage(d);

this.disableChildren(!0);
ig.game.director.jumpTo(LevelIngame);
break;
case "HOME":ig.game.director.jumpTo(LevelMenu)
}
},disableChildren:function(){

},soccerballGoal:function(b){
if("START"==this.gameStatus){
this.gameStatus="GOAL";
this.hasAchievedGoal=!0;
ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.whistle);
ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.crowdGoal);
var c=ig.game.getEntitiesByType(EntityGameHud)[0];
c&&c.displayMessage(_STRINGS.Game.Goal);
var d="";

b?(this.___ballGoesTo=d="player",this.opponentScore++):(this.___ballGoesTo=d="opponent",this.playerScore++);
(b=ig.game.getEntitiesByType(EntitySoccerball)[0])&&b.body.SetLinearVelocity(new Box2D.Common.Math.b2Vec2(0*Box2D.SCALE,0*Box2D.SCALE));
this.makeCrowdJump();
setTimeout(function(){
0>=this.playerRemainingTime&&"GOAL"===this.gameStatus?this.gameEnds():(this.rearrangeField(d),setTimeout(function(){
this.gameStatus="START";
ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.whistle)
}.bind(this),
1200))
}.bind(this),1E3)
}
},makeCrowdJump:function(){
_.mapObject(this.crowdEntities,function(b){
for(var c=parseInt(3*Math.random())+3,d=0;
d<c;
d++)b.addDoings("jump")
})
}
})
});
ig.baked=!0;

ig.module("game.entities.ingame.opponent").requires("impact.entity","plugins.box2d.entity").defines(function(){
var b=220*(Math.PI/180);
DEFENSIVE_JUMP_OUTRANGE=250;
DEFENSIVE_AREA={
x:960*0.71,range:125
};
POWER_UP_DURATION=3E3;
SLOW_EFFECT=0.3;
FREEZE_EFFECT=1;
POWER_SHOOT_EFFECT=2;
DECISION_INTERVAL=1250;
EntityOpponent=ig.Box2DEntity.extend({
zIndex:100,name:"OPPONENT",type:ig.Entity.TYPE.B,checkAgainst:ig.Entity.TYPE.B,decisionMakeOn:0,____AIWillBallCollide:!0,____AIWillPowerShoot:!0,____AIWillAttack:!0,
____AIWillDefensiveJump:!0,____AIWillApproach:!0,____AIWillDefense:!0,powerShootCooldown:8,gravityFactor:1,box2dType:2,dynamicType:0,density:2,friction:0,restitution:0,vertices:[{
x:-2.82,y:2.28
},{
x:-2.36,y:-3.47
},{
x:1.22,y:-5.27
},{
x:4.46,y:-3.38
},{
x:4.72,y:1.66
},{
x:3.11,y:6.45
},{
x:-1.14,y:6.39
}],characterSheetsImages:[new ig.Image("media/graphics/game/characters/kris_raynaldo.png"),new ig.Image("media/graphics/game/characters/eezco.png"),new ig.Image("media/graphics/game/characters/emyl_frostberg.png"),
new ig.Image("media/graphics/game/characters/hary_cain.png"),new ig.Image("media/graphics/game/characters/john_mikelo.png"),new ig.Image("media/graphics/game/characters/kely_maple.png"),new ig.Image("media/graphics/game/characters/lion_amess.png"),new ig.Image("media/graphics/game/characters/louis_surez.png"),new ig.Image("media/graphics/game/characters/nay_mars.png"),new ig.Image("media/graphics/game/characters/tony_crush.png")],slowEffectSheetImage:new ig.Image("media/graphics/game/ingame/power-up_slow.png"),
powerShootEffectSheetImage:new ig.Image("media/graphics/game/ingame/power-up_powershot.png"),freezeEffectSheetImage:new ig.Image("media/graphics/game/ingame/power-up_ice.png"),init:function(b,d,e){
this.selectCharacter(this.characterName);
this.parent(b,d,e);
ig.global.wm||(this.body.SetFixedRotation(!0),this.kickingEntity=ig.game.spawnEntity(EntityOpponentKick,100,100,{
_parent:this
}),b=new ig.AnimationSheet(this.slowEffectSheetImage.path,this.slowEffectSheetImage.width/6,this.slowEffectSheetImage.height),
this.slowEffectAnim=new ig.Animation(b,0.1,[0,1,2,3,4,5]),b=new ig.AnimationSheet(this.powerShootEffectSheetImage.path,this.powerShootEffectSheetImage.width/4,this.powerShootEffectSheetImage.height),this.powerShootEffectAnim=new ig.Animation(b,0.1,[0,1,2,3]),b=new ig.AnimationSheet(this.freezeEffectSheetImage.path,this.freezeEffectSheetImage.width/3,this.freezeEffectSheetImage.height),this.freezeEffectAnim=new ig.Animation(b,0.1,[0,1,2]),this.powerUpEffect())
},update:function(){
this.parent();
0<this.powerShootCooldown?
"START"===ig.game.bobbleheadSoccerRoyaleInGame.gameStatus&&(this.powerShootCooldown-=ig.system.tick):this.powerShootCooldown=0;
this.AIDecideByChance();
this.slowEffectAnim.update();
this.powerShootEffectAnim.update();
this.freezeEffectAnim.update();
this.kickingEntity.pos={
x:this.pos.x-5,y:this.pos.y+this.size.y-0.9*this.kickingEntity.size.y+0
};
if(0==this.body.m_linearVelocity.y&&35!=this.body.m_linearVelocity.x&&-35!=this.body.m_linearVelocity.x){
var b=new Box2D.Common.Math.b2Vec2(0,0);
this.body.SetLinearVelocity(b)
}"START"===
ig.game.bobbleheadSoccerRoyaleInGame.gameStatus?this.AIMovement():"GAME END"===ig.game.bobbleheadSoccerRoyaleInGame.gameStatus&&(ig.game.bobbleheadSoccerRoyaleInGame.playerScore>ig.game.bobbleheadSoccerRoyaleInGame.opponentScore&&"cry"!=this.___currentAnimName?this.changeCharaterAnim("cry"):ig.game.bobbleheadSoccerRoyaleInGame.playerScore<ig.game.bobbleheadSoccerRoyaleInGame.opponentScore&&"win"!=this.___currentAnimName&&this.changeCharaterAnim("win"));
"opponent"===ig.game.bobbleheadSoccerRoyaleInGame.___ballGoesTo&&
"cry"!=this.___currentAnimName?this.changeCharaterAnim("cry"):"player"===ig.game.bobbleheadSoccerRoyaleInGame.___ballGoesTo&&"win"!=this.___currentAnimName?this.changeCharaterAnim("win"):this.currentAnim.frame===this.currentAnim.sequence.length-1&&!0==this.currentAnim.stop&&this.changeCharaterAnim("idle")
},draw:function(){
var b=ig.system.context;
b.save();
this.parent();
0<this.___hasBeenFreeze?("START"===ig.game.bobbleheadSoccerRoyaleInGame.gameStatus&&(this.___hasBeenFreeze-=ig.system.tick),posX=this.pos.x+
0.34*this.size.x,posY=this.pos.y+this.size.y-30,this.freezeEffectAnim.draw(posX,posY)):0<this.___hasBeenSlowed?("START"===ig.game.bobbleheadSoccerRoyaleInGame.gameStatus&&(this.___hasBeenSlowed-=ig.system.tick),posX=this.pos.x+0.3*this.size.x,posY=this.pos.y-25,this.slowEffectAnim.draw(posX,posY)):0<this.___hasPowerShoot&&("START"===ig.game.bobbleheadSoccerRoyaleInGame.gameStatus&&(this.___hasPowerShoot-=ig.system.tick),posX=this.pos.x+0.3*this.size.x,posY=this.pos.y-25,this.powerShootEffectAnim.draw(posX,
posY));
b.restore()
},AIDecideByChance:function(){
if(0>=this.decisionMakeOn){
this.decisionMakeOn=DECISION_INTERVAL/1E3;
var b=ig.game.GAME_MENU.getGameData(),b=b.levels[b.selectedLevel];
this.____AIWillBallCollide=Math.random()<=b.aiDifficulty;
this.____AIWillPowerShoot=Math.random()<=b.aiDifficulty;
this.____AIWillAttack=Math.random()<=b.aiDifficulty;
this.____AIWillDefensiveJump=Math.random()<=b.aiDifficulty;
this.____AIWillApproach=Math.random()<=b.aiDifficulty;
this.____AIWillDefense=Math.random()<=b.aiDifficulty
}else this.decisionMakeOn-=
ig.system.tick
},powerUpEffect:function(b){
b=b?b.toLowerCase():"";
""===b||!b?this.___hasBeenFreeze=this.___hasPowerShoot=this.___hasBeenSlowed=-1:"slow"===b?this.___hasBeenSlowed=POWER_UP_DURATION/1E3:"powershoot"===b?this.___hasPowerShoot=POWER_UP_DURATION/1E3:this.___hasBeenFreeze=POWER_UP_DURATION/1E3
},selectCharacter:function(b){
b&&b.toLowerCase();
for(var d=ig.game.GAME_MENU.getGameData(),e=d.characters[d.selectedPlayer],e=b=e.charName;
b===e;
)e=_.sample("eezco emyl_frostberg hary_cain john_mikelo kely_maple lion_amess louis_surez nay_mars tony_crush kris_raynaldo".split(" "));

b=e;
ig.game.bobbleheadSoccerRoyaleInGame.selectedOpponent=_.findWhere(d.characters,{
charName:e
});
switch(b){
case "eezco":case 1:d=this.characterSheetsImages[1];
break;
case "emyl_frostberg":case 2:d=this.characterSheetsImages[2];
break;
case "hary_cain":case 3:d=this.characterSheetsImages[3];
break;
case "john_mikelo":case 4:d=this.characterSheetsImages[4];
break;
case "kely_maple":case 5:d=this.characterSheetsImages[5];
break;
case "lion_amess":case 6:d=this.characterSheetsImages[6];
break;
case "louis_surez":case 7:d=
this.characterSheetsImages[7];
break;
case "nay_mars":case 8:d=this.characterSheetsImages[8];
break;
case "tony_crush":case 9:d=this.characterSheetsImages[9];
break;
default:d=this.characterSheetsImages[0],b="kris_raynaldo"
}this.characterName=b;
b=d.width/7;
e=d.height/6;
this.size={
x:b,y:e
};
this.animSheet=new ig.AnimationSheet(d.path,b,e);
this.addAnim("idle",0.15,[0,1,2,3,4,5,6,7],!1);
this.addAnim("kick",0.02,[8,9,10,11,12,13,14,15,0],!0);
this.addAnim("cry",0.15,[16,17,18,19,20,21,22,23],!1);
this.addAnim("win",
0.15,[24,25,26,27,28,29,30,31],!1);
this.addAnim("jump",0.1,[32,33,34,35,36,37,38,39,0],!0);
this.changeCharaterAnim("idle")
},changeCharaterAnim:function(b){
this.anims[b]&&(this.___currentAnimName=b,this.currentAnim=this.anims[b].rewind(),this.currentAnim.flip.x=!0)
},AIMovement:function(){
if(!ig.game.bobbleheadSoccerRoyaleInGame.hasAchievedGoal){
var b=ig.game.getEntitiesByType(EntitySoccerball)[0],d=ig.game.getEntitiesByType(EntityPlayer)[0],e=0,f=0;
b&&(e=b.pos.x+b.size.x/2,f=b.pos.y+b.size.y/2);
ig.game.bobbleheadSoccerRoyaleInGame.playerHasKickAwhileAgo&&
this.playerKickFarAway()&&0>b.body.m_linearVelocity.y?this.goToAIState("DEFENSIVE JUMP"):b&&this.checkBallIsKickable()?0>=this.powerShootCooldown?this.goToAIState("ATTACK POWER SHOOT"):this.goToAIState("ATTACK"):b&&(this.checkIfBallIsNearToOpponentThanPlayer(e,f)||this.checkBallIsBehindOpponent(e,f))||d&&(0<d.___hasBeenFreeze||0<d.___hasBeenSlowed)?this.goToAIState("APPROACH"):this.goToAIState("DEFENSE")
}
},checkBallIsKickable:function(){
var b=ig.game.getEntitiesByType(EntitySoccerball)[0];
if(!b)return!1;

var d=b.pos.x+0.5*b.size.x,e=b.pos.y+0.5*b.size.y,f=this.pos.x+this.size.x/2+50,g=this.pos.y+this.size.y/2,p=this.pos.y+this.size.y;
return d>=this.pos.x+this.size.x/2-50&&d<=f&&e>=g&&e<=p?b:!1
},playerKickFarAway:function(){
var b=this.pos.x+this.size.x/2,d=0,e=ig.game.getEntitiesByType(EntityPlayer)[0];
e&&(d=e.pos.x+e.size.x/2);
return d<b-DEFENSIVE_JUMP_OUTRANGE?!0:!1
},checkIfPlayerIsBehind:function(){
var b=this.pos.x+this.size.x/2,d=0,e=ig.game.getEntitiesByType(EntityPlayer)[0];
e&&(d=e.pos.x+e.size.x/
2);
return d>b?!0:!1
},checkBallIsBehindOpponent:function(b){
return b>this.pos.x+this.size.x/2?!0:!1
},checkBallWithinRadius:function(b,d){
var e=this.pos.y+this.size.y/2;
return 55>Math.sqrt(Math.pow(b-(this.pos.x+this.size.x/2),2)+Math.pow(d-e,2))?!0:!1
},checkIfBallIsNearToOpponentThanPlayer:function(b,d){
var e=this.pos.x+this.size.x/2,f=this.pos.y+this.size.y/2,g=0,p=0,n=ig.game.getEntitiesByType(EntityPlayer)[0];
n&&(g=n.pos.x+n.size.x/2,p=n.pos.y+n.size.y/2);
e=Math.sqrt(Math.pow(b-e,2)+Math.pow(d-
f,2));
g=Math.sqrt(Math.pow(b-g,2)+Math.pow(d-p,2));
return e<g?0>e?!0:e:!1
},goToAIState:function(b){
b=(b||"").toUpperCase();
switch(b){
case "ATTACK":if(this._____isKicking||!this.____AIWillAttack)break;
this._____isKicking=!0;
setTimeout(function(){
delete this._____isKicking
}.bind(this),200);
this.playerAction("moveleftwhileattack");
this.playerAction("shoot");
break;
case "ATTACK POWER SHOOT":if(this._____isKicking||!this.____AIWillPowerShoot)break;
this._____isKicking=!0;
setTimeout(function(){
delete this._____isKicking
}.bind(this),
200);
this.playerAction("moveleftwhileattack");
this.playerAction("power shoot");
break;
case "DEFENSIVE JUMP":if(!this.____AIWillDefensiveJump)break;
this.playerAction("jump");
break;
case "APPROACH":if(!this.____AIWillApproach)break;
b=ig.game.getEntitiesByType(EntitySoccerball)[0];
var d=0,e=0;
if(b)d=b.pos.x+b.size.x/2,e=b.pos.y+b.size.y/2;
else break;
this.checkBallIsBehindOpponent(d,e)?this.playerAction("moveright"):this.playerAction("moveleft");
break;
case "DEFENSE":if(!this.____AIWillDefense)break;
b=parseInt(2*
Math.random());
Math.random();
if(this.pos.x<DEFENSIVE_AREA.x)this.playerAction("moveright");
else if(this.pos.x>DEFENSIVE_AREA.x+DEFENSIVE_AREA.range)this.playerAction("moveleft");
else{
if(this.____aiMovingTimeout)break;
this.____aiMovingTimeout=setTimeout(function(){
delete this.____aiMovingTimeout
}.bind(this),300);
1==b?(this.playerAction("moveleftslide"),this.playerAction("moveleftslide"),this.playerAction("moveleftslide")):(this.playerAction("moverightslide"),this.playerAction("moverightslide"),this.playerAction("moverightslide"))
}
}
},
playerAction:function(b){
b=(b||"").toLowerCase();
switch(b){
case "jump":if(180>this.pos.y||0<this.___hasBeenFreeze)break;
b=ig.game.GAME_MENU.getGameData();
b=b.levels[b.selectedLevel];
b=-500+-600*(0.5>b.aiDifficulty?0.5:b.aiDifficulty);
b=0<this.___hasBeenSlowed?b*SLOW_EFFECT:b;
b=0<this.___hasBeenFreeze?0:b;
b=new Box2D.Common.Math.b2Vec2(0,b);
this.body.SetAwake(!0);
this.body.ApplyImpulse(b,this.body.GetPosition());
this.body.ApplyTorque(0.24);
this.body.m_angularDamping=0.715;
this.body.m_mass=0.037;
this.body.m_I=
3.8E-4;
this.body.SetBullet(!0);
"jump"!=this.___currentAnimName&&this.changeCharaterAnim("jump");
break;
case "moveleftwhileattack":if(0<this.___hasBeenFreeze)break;
b=ig.game.GAME_MENU.getGameData();
b=b.levels[b.selectedLevel];
b=35+20*b.mvSpd;
b=0<this.___hasBeenSlowed?b*SLOW_EFFECT:b;
b=0<this.___hasBeenFreeze?0:b;
b=new Box2D.Common.Math.b2Vec2(-b,0);
this.body.SetAwake(!0);
this.body.ApplyImpulse(b,this.body.GetPosition());
this.body.m_angularDamping=0.715;
this.body.m_mass=0.037;
this.body.SetBullet(!0);

break;
case "moveleft":if(0<this.___hasBeenFreeze)break;
b=ig.game.GAME_MENU.getGameData();
b=b.levels[b.selectedLevel];
b=35+20*b.mvSpd;
b=0<this.___hasBeenSlowed?b*SLOW_EFFECT:b;
b=0<this.___hasBeenFreeze?0:b;
b=new Box2D.Common.Math.b2Vec2(-b,this.body.m_linearVelocity.y);
this.body.SetAwake(!0);
this.body.SetLinearVelocity(b);
this.body.m_angularDamping=0.715;
this.body.m_mass=0.037;
this.body.SetBullet(!0);
break;
case "moveright":if(0<this.___hasBeenFreeze)break;
b=ig.game.GAME_MENU.getGameData();
b=b.levels[b.selectedLevel];

b=35+20*b.mvSpd;
b=0<this.___hasBeenSlowed?b*SLOW_EFFECT:b;
b=0<this.___hasBeenFreeze?0:b;
b=new Box2D.Common.Math.b2Vec2(b,this.body.m_linearVelocity.y);
this.body.SetAwake(!0);
this.body.SetLinearVelocity(b);
this.body.m_angularDamping=0.715;
this.body.m_mass=0.037;
this.body.SetBullet(!0);
break;
case "moveleftslide":if(0<this.___hasBeenFreeze)break;
b=ig.game.GAME_MENU.getGameData();
b=b.levels[b.selectedLevel];
b=35+20*b.mvSpd;
b=0<this.___hasBeenSlowed?b*SLOW_EFFECT:b;
b=0<this.___hasBeenFreeze?0:b;
b=new Box2D.Common.Math.b2Vec2(5*
-b,0);
this.body.SetAwake(!0);
this.body.ApplyImpulse(b,this.body.GetPosition());
this.body.m_angularDamping=0.715;
this.body.m_mass=0.037;
this.body.SetBullet(!0);
break;
case "moverightslide":if(0<this.___hasBeenFreeze)break;
b=ig.game.GAME_MENU.getGameData();
b=b.levels[b.selectedLevel];
b=35+20*b.mvSpd;
b=0<this.___hasBeenSlowed?b*SLOW_EFFECT:b;
b=0<this.___hasBeenFreeze?0:b;
b=new Box2D.Common.Math.b2Vec2(5*b,0);
this.body.SetAwake(!0);
this.body.ApplyImpulse(b,this.body.GetPosition());
this.body.m_angularDamping=
0.715;
this.body.m_mass=0.037;
this.body.SetBullet(!0);
break;
case "shoot":if(this.___playerIsKicking||0<this.___hasBeenFreeze)break;
this._______kickSoundInterval||(ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.kick),this._______kickSoundInterval=setTimeout(function(){
delete this._______kickSoundInterval
}.bind(this),400));
this.changeCharaterAnim("kick");
this.kickingEntity.playKick();
this.checkBallIfNearThenKickIt();
break;
case "power shoot":if(this.___playerIsKicking||0<this.___hasBeenFreeze||
0<this.powerShootCooldown)break;
this.changeCharaterAnim("kick");
this.kickingEntity.playKick();
this.checkBallIfNearThenKickIt(!0)
}
},checkBallIfNearThenKickIt:function(c){
var d=ig.game.getEntitiesByType(EntitySoccerball)[0];
if(d&&this.checkBallIsKickable()){
var e=ig.game.GAME_MENU.getGameData(),e=e.levels[e.selectedLevel],f=c?900:470+300*e.aiDifficulty,f=0<this.___hasPowerShoot?900:f,e=f*Math.cos(b),f=f*Math.sin(b),e=new Box2D.Common.Math.b2Vec2(e,f);
d.body.ApplyImpulse(e,this.body.GetPosition());
d.body.ApplyTorque(0.24);

d.body.m_angularDamping=0.715;
d.body.m_mass=0.037;
d.body.m_I=3.8E-4;
d.body.SetBullet(!0);
c&&(this.powerShootCooldown=8);
c&&ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.powerEffect);
0<this.___hasPowerShoot&&(c=!0);
d.hasKicked(this,c)
}
}
});
EntityOpponentKick=ig.Entity.extend({
zIndex:101,name:"PLAYER-KICK",gravityFactor:0,kickImages:new ig.Image("media/graphics/game/ingame/kick-anim-sheet-reverse.png"),init:function(b,d,e){
this.parent(b,d,e);
this.size={
x:this.kickImages.width/8,
y:this.kickImages.height
};
this.animSheet=new ig.AnimationSheet(this.kickImages.path,this.size.x,this.size.y);
this.addAnim("idle",1,[999],!0);
this.addAnim("kick",0.02,[7,6,5,4,3,2,1,1,0,0,0,999],!0)
},update:function(){
this.parent()
},playKick:function(){
this.currentAnim=this.anims.kick.rewind()
},draw:function(){
var b=ig.system.context;
b.save();
this.parent();
b.restore()
}
})
});
ig.baked=!0;

ig.module("game.entities.ingame.goal-player").requires("impact.entity","plugins.box2d.entity").defines(function(){
EntityGoalPlayer=ig.Box2DEntity.extend({
zIndex:201,type:ig.Entity.TYPE.B,checkAgainst:ig.Entity.TYPE.B,gravityFactor:0,box2dType:0,dynamicType:2,density:0,friction:0,restitution:0,goalImage:new ig.Image("media/graphics/game/ingame/goal_front.png"),init:function(b,c,d){
this.size={
x:this.goalImage.width,y:this.goalImage.height
};
this.animSheet=new ig.AnimationSheet(this.goalImage.path,this.goalImage.width,
this.goalImage.height);
this.addAnim("idle",1,[0],!0);
this.parent(b,c,d);
ig.global.wm||(this.goalBackEntity=ig.game.spawnEntity(EntityGoalPlayerBack,this.pos.x,this.pos.y,{
_parent:this
}))
},update:function(){
this.parent();
this.goalBackEntity&&(this.goalBackEntity.pos={
x:this.pos.x+30,y:this.pos.y-1
});
this.checkIfSoccerIsGoal()
},draw:function(){
var b=ig.system.context;
b.save();
this.parent();
b.restore()
},getGoalRange:function(){
return{
x1:this.pos.x+0,y1:this.pos.y+10,x2:this.pos.x+60,y2:this.pos.y+200
}
},
checkIfSoccerIsGoal:function(){
var b=ig.game.getEntitiesByType(EntitySoccerball)[0];
if(b){
var c=this.getGoalRange(),d=b.pos.x+0.2*b.size.x,b=b.pos.y+b.size.y/2;
d>=c.x1&&d<=c.x2&&(b>=c.y1&&b<=c.y2)&&ig.game.bobbleheadSoccerRoyaleInGame.soccerballGoal(!0)
}
},beginContact:function(){

},endContact:function(){

},postSolve:function(){

},preSolve:function(b,c){
b&&("PLAYER"===b.name||"OPPONENT"===b.name)?c.SetEnabled(!0):c.SetEnabled(!1)
}
});
EntityGoalPlayerBack=ig.Entity.extend({
zIndex:99,goalBackImage:new ig.Image("media/graphics/game/ingame/goal_back.png"),
init:function(b,c,d){
this.size={
x:this.goalBackImage.width,y:this.goalBackImage.height
};
this.animSheet=new ig.AnimationSheet(this.goalBackImage.path,this.goalBackImage.width,this.goalBackImage.height);
this.addAnim("idle",1,[0],!0);
this.parent(b,c,d)
},update:function(){
this.parent()
},draw:function(){
var b=ig.system.context;
b.save();
this.parent();
b.restore()
}
})
});
ig.baked=!0;

ig.module("game.entities.ingame.goal-opponent").requires("impact.entity","plugins.box2d.entity").defines(function(){
EntityGoalOpponent=ig.Box2DEntity.extend({
zIndex:201,type:ig.Entity.TYPE.B,checkAgainst:ig.Entity.TYPE.B,gravityFactor:0,box2dType:0,dynamicType:2,density:0,friction:0,restitution:0,goalImage:new ig.Image("media/graphics/game/ingame/goal_front_reverse.png"),init:function(b,c,d){
this.size={
x:this.goalImage.width,y:this.goalImage.height
};
this.animSheet=new ig.AnimationSheet(this.goalImage.path,
this.goalImage.width,this.goalImage.height);
this.addAnim("idle",1,[0],!0);
this.parent(b,c,d);
ig.global.wm||(this.goalBackEntity=ig.game.spawnEntity(EntityGoalOpponentBack,this.pos.x,this.pos.y,{
_parent:this
}))
},update:function(){
this.parent();
this.goalBackEntity&&(this.goalBackEntity.pos={
x:this.pos.x-0,y:this.pos.y-1
});
this.checkIfSoccerIsGoal()
},draw:function(){
var b=ig.system.context;
b.save();
this.parent();
b.restore()
},getGoalRange:function(){
return{
x1:this.pos.x+30,y1:this.pos.y+10,x2:this.pos.x+
100,y2:this.pos.y+200
}
},checkIfSoccerIsGoal:function(){
var b=ig.game.getEntitiesByType(EntitySoccerball)[0];
if(b){
var c=this.getGoalRange(),d=b.pos.x+0.2*b.size.x,b=b.pos.y+b.size.y/2;
d>=c.x1&&d<=c.x2&&(b>=c.y1&&b<=c.y2)&&ig.game.bobbleheadSoccerRoyaleInGame.soccerballGoal()
}
},beginContact:function(){

},endContact:function(){

},postSolve:function(){

},preSolve:function(b,c){
b&&("PLAYER"===b.name||"OPPONENT"===b.name)?c.SetEnabled(!0):c.SetEnabled(!1)
}
});
EntityGoalOpponentBack=ig.Entity.extend({
zIndex:99,
goalBackImage:new ig.Image("media/graphics/game/ingame/goal_back_reverse.png"),init:function(b,c,d){
this.size={
x:this.goalBackImage.width,y:this.goalBackImage.height
};
this.animSheet=new ig.AnimationSheet(this.goalBackImage.path,this.goalBackImage.width,this.goalBackImage.height);
this.addAnim("idle",1,[0],!0);
this.parent(b,c,d)
},update:function(){
this.parent()
},draw:function(){
var b=ig.system.context;
b.save();
this.parent();
b.restore()
}
})
});
ig.baked=!0;

ig.module("game.entities.ingame.game-hud").requires("impact.entity").defines(function(){
EntityGameHud=ig.Entity.extend({
zIndex:1E3,playerBoardShowPercentage:0,gameStartCount:0,messageDisplay:"",messageDisplayDurationMax:0,messageDisplayDuration:0,powerShootBar1Image:new ig.Image("media/graphics/game/ingame/power_shoot_bar1.png"),powerShootBar2Image:new ig.Image("media/graphics/game/ingame/power_shoot_bar2.png"),messageBoxImage:new ig.Image("media/graphics/game/ingame/message_box.png"),playerHudImage:new ig.Image("media/graphics/game/ingame/player_board.png"),
scoreBoardImage:new ig.Image("media/graphics/game/ingame/score_board.png"),init:function(b,c,d){
this.parent(b,c,d)
},ready:function(){
this.tweenPlayersBoards()
},update:function(){
this.parent()
},draw:function(){
var b=ig.system.context;
fontSize=32;
posX=this.pos.x;
posY=this.pos.y;
fontStyle="times new roman";
fontColor="red";
b.save();
posX=ig.system.realWidth/2-this.scoreBoardImage.width/2-0.9*this.playerHudImage.width*this.playerBoardShowPercentage;
posY=15;
this.playerHudImage.drawTile(posX,posY,0,this.playerHudImage.width,
this.playerHudImage.height,!0,!1);
ig.game.bobbleheadSoccerRoyaleInGame.getPlayerSmallPortraitImage().draw(posX+5,posY+5);
var c=ig.game.bobbleheadSoccerRoyaleInGame.selectedPlayer.charName.toUpperCase().split("_");
fontStyle=_STRINGS.FontStyle[1];
fontColor=_STRINGS.FontColor[0];
posX+=0.59*this.playerHudImage.width;
b.textAlign="center";
b.fillStyle=fontColor;
1<c.length?(fontSize=17,posY+=1.2*fontSize,b.font=fontSize+"px "+fontStyle,b.fillText(c[0],posX,posY),b.fillText(c[1],posX,posY+0.7*fontSize)):(fontSize=
20,posY+=1.4*fontSize,b.font=fontSize+"px "+fontStyle,b.fillText(c[0],posX,posY));
posX=ig.system.realWidth/2+this.scoreBoardImage.width/2-this.playerHudImage.width+0.9*this.playerHudImage.width*this.playerBoardShowPercentage;
posY=15;
this.playerHudImage.draw(posX,posY);
c=ig.game.bobbleheadSoccerRoyaleInGame.getPlayerSmallPortraitImage(ig.game.bobbleheadSoccerRoyaleInGame.selectedOpponent.charName);
c.drawTile(posX+this.playerHudImage.width-c.width-5,posY+5,0,c.width,c.height,!0,!1);
c=ig.game.bobbleheadSoccerRoyaleInGame.selectedOpponent.charName.toUpperCase().split("_");

fontStyle=_STRINGS.FontStyle[1];
fontColor=_STRINGS.FontColor[0];
posX+=0.42*this.playerHudImage.width;
b.textAlign="center";
b.fillStyle=fontColor;
1<c.length?(fontSize=17,posY+=1.2*fontSize,b.font=fontSize+"px "+fontStyle,b.fillText(c[0],posX,posY),b.fillText(c[1],posX,posY+0.7*fontSize)):(fontSize=20,posY+=1.4*fontSize,b.font=fontSize+"px "+fontStyle,b.fillText(c[0],posX,posY));
posX=e?e.pos.x:-999;
posY=e?e.pos.y:-999;
d&&e&&0<f&&(posX=posX+e.size.x/2-this.powerShootBar1Image.width/2,posY-=30,this.powerShootBar1Image.draw(posX,
posY),this.powerShootBar2Image.draw(posX,posY,0,0,this.powerShootBar1Image.width*(1.01-f),this.powerShootBar1Image.height));
var d=ig.game.getEntitiesByType(EntityPlayer)[0],e=ig.game.bobbleheadSoccerRoyaleInGame.buttons.btnPlayerPowerShoot,f=d?d.getPowerShootCooldownPercentage():0;
posX=e?e.pos.x:-999;
posY=e?e.pos.y:-999;
d&&e&&0<f&&(posX=posX+e.size.x/2-this.powerShootBar1Image.width/2,posY-=30,this.powerShootBar1Image.draw(posX,posY),this.powerShootBar2Image.draw(posX,posY,0,0,this.powerShootBar1Image.width*
(1.01-f),this.powerShootBar1Image.height));
d=ig.game.bobbleheadSoccerRoyaleInGame.playerScore||0;
e=ig.game.bobbleheadSoccerRoyaleInGame.opponentScore||0;
fontStyle=_STRINGS.FontStyle[1];
fontSize=60;
fontColor=_STRINGS.FontColor[0];
posX=ig.system.realWidth/2-this.scoreBoardImage.width/2;
posY=8;
b.font=fontSize+"px "+fontStyle;
b.fillStyle=fontColor;
this.scoreBoardImage.draw(posX,posY);
posX+=this.scoreBoardImage.width/2;
posY=posY+this.scoreBoardImage.height/2+0.2*fontSize;
b.textAlign="right";
b.fillText(d,
posX-15,posY);
b.textAlign="center";
b.fillText(" : ",posX,posY);
b.textAlign="left";
b.fillText(e,posX+15,posY);
d=ig.game.bobbleheadSoccerRoyaleInGame.playerRemainingTime||0;
d=parseInt(d);
fontStyle=_STRINGS.FontStyle[1];
fontSize=40;
fontColor=_STRINGS.FontColor[0];
posX=ig.system.realWidth/2-this.scoreBoardImage.width/2;
posY=this.scoreBoardImage.height-10;
b.font=fontSize+"px "+fontStyle;
b.fillStyle=fontColor;
posX+=this.scoreBoardImage.width/2;
posY=posY+this.scoreBoardImage.height/2+0.2*fontSize;
b.textAlign=
"center";
b.fillText(d,posX,posY);
ig.game.GAME_MENU.getGameData();
fontStyle=_STRINGS.FontStyle[1];
fontSize=40;
fontColor=_STRINGS.FontColor[0];
posX=ig.system.realWidth/2;
posY=ig.system.realHeight-126;
b.font=fontSize+"px "+fontStyle;
b.fillStyle=fontColor;
b.textAlign="center";
if(0<this.messageDisplayDuration){
this.messageDisplayDuration-=ig.system.tick;
if(0>=this.messageDisplayDuration){
this.messageDisplayDuration=0;
try{
this.messageDisplayCallback()
}catch(g){

}
}d=(this.messageDisplayDurationMax-this.messageDisplayDuration)/
(0.1*this.messageDisplayDurationMax);
e=this.messageDisplayDuration/(0.1*this.messageDisplayDurationMax);
b.globalAlpha=d<e?d:e;
d=this.messageDisplayDuration/this.messageDisplayDurationMax;
posX=ig.system.realWidth/2-this.messageBoxImage.data.width/2;
posY=100-30*d;
this.messageBoxImage.draw(posX,posY);
fontSize=100;
fontColor="WHITE";
fontStyle=_STRINGS.FontStyle[0];
b.textAlign="center";
b.font=fontSize+"px "+fontStyle;
b.fillStyle=fontColor;
b.fillText(this.messageDisplay+"!",posX+this.messageBoxImage.data.width/
2,posY+this.messageBoxImage.data.height/2+0.35*fontSize)
}1<this.gameStartCount&&(posX=ig.system.realWidth/2,posY=ig.system.realHeight/2,fontSize=100,fontColor="WHITE",b.textAlign="center",b.font=fontSize+"px "+fontStyle,b.fillStyle=fontColor,b.fillText(parseInt(this.gameStartCount),posX,posY),this.gameStartCount-=ig.system.tick);
this.parent();
b.restore()
},startCounting:function(){
this.gameStartCount=4
},tweenPlayersBoards:function(){
(new ig.TweenDef(this)).to({
playerBoardShowPercentage:1
},500).easing(ig.Tween.Easing.Cubic.EaseInOut).start()
},
displayMessage:function(b,c){
this.messageDisplayDuration=this.messageDisplayDurationMax=(c||1500)/1E3;
this.messageDisplay=b
}
})
});
ig.baked=!0;

ig.module("game.levels.ingame").requires("impact.image","game.entities.ingame.in-game","game.entities.ingame.opponent","game.entities.ingame.player","game.entities.ingame.soccerball","game.entities.ingame.goal-player","game.entities.ingame.goal-opponent","game.entities.pointer-selector","game.entities.ingame.game-hud").defines(function(){
LevelIngame={
entities:[{
type:"EntityInGame",x:0,y:0
},{
type:"EntityOpponent",x:720,y:164
},{
type:"EntityPlayer",x:216,y:164
},{
type:"EntitySoccerball",x:495,y:128
},
{
type:"EntityGoalPlayer",x:20,y:165
},{
type:"EntityGoalOpponent",x:838,y:165
},{
type:"EntityPointerSelector",x:50,y:50
},{
type:"EntityGameHud",x:0,y:0
}],layer:[{
name:"bg",width:16,height:9,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/ingame/background.png",repeat:!1,preRender:!0,distance:"1",tilesize:60,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16],[17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32],[33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48],[49,50,51,52,53,54,
55,56,57,58,59,60,61,62,63,64],[65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80],[81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96],[97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112],[113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128],[129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144]]
},{
name:"collision",width:32,height:18,linkWithCollision:!1,visible:1,tilesetName:"",repeat:!1,preRender:!1,distance:1,tilesize:30,foreground:!1,data:[[1,1,1,1,1,1,1,1,1,1,1,1,
1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,29,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,3,1],[1,1,27,28,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,6,7,1,1],[1,1,36,37,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,14,15,1,1],[1,31,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,30,1],[1,42,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,41,1],[1,53,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,52,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
}]
};
LevelIngameResources=[new ig.Image("media/graphics/game/ingame/background.png")]
});
ig.baked=!0;

ig.module("game.main").requires("impact.game","plugins.patches.webkit-image-smoothing-patch","plugins.patches.windowfocus-onMouseDown-patch","plugins.handlers.dom-handler","plugins.handlers.size-handler","plugins.handlers.api-handler","plugins.audio.sound-handler","plugins.io.io-manager","plugins.io.storage-manager","plugins.splash-loader","plugins.tween","plugins.tweens-handler","plugins.url-parameters","plugins.director","plugins.impact-storage","plugins.scale","plugins.box2d.entity","plugins.box2d.game",
"plugins.underscore","plugins.paullie-operation","plugins.data.vector","plugins.data.color-rgb","plugins.branding.splash","game.entities.branding-logo-placeholder","game.entities.buttons.button-more-games","game.entities.opening-shield","game.entities.opening-kitty","game.entities.pointer","game.entities.pointer-selector","game.entities.select","game.levels.opening","game.levels.menu","game.levels.ingame").defines(function(){
this.START_OBFUSCATION;
this.FRAMEBREAKER;
MyGame=ig.Box2DGame.extend({
name:"bobblehead-soccer-royale",
version:"0.1",sessionData:{

},io:null,paused:!1,tweens:null,gravity:980,init:function(){
this.tweens=new ig.TweensHandler;
this.io=new IoManager;
this.setupUrlParams=new ig.UrlParameters;
this.removeLoadingWheel();
this.setupStorageManager();
this.finalize();
ig.game.gameKeyCode="_bobblehead_soccer_v0.26";
ig.game.gameStorageName="_BOBBLESOCCER_GAME_DATA"
},initData:function(){
return this.sessionData={
sound:0.5,music:0.5,level:1,score:0
}
},setupMarketJsGameCenter:function(){
if(_SETTINGS)if(_SETTINGS.MarketJSGameCenter){
var b=
ig.domHandler.getElementByClass("gamecenter-activator");
_SETTINGS.MarketJSGameCenter.Activator.Enabled&&_SETTINGS.MarketJSGameCenter.Activator.Position&&(console.log("MarketJSGameCenter activator settings present ...."),ig.domHandler.css(b,{
position:"absolute",left:_SETTINGS.MarketJSGameCenter.Activator.Position.Left,top:_SETTINGS.MarketJSGameCenter.Activator.Position.Top,"z-index":3
}));
ig.domHandler.show(b)
}else console.log("MarketJSGameCenter settings not defined in game settings")
},finalize:function(){
if(ig.ua.mobile){
var b=
ig.domHandler.getElementById("#play");
ig.domHandler.attr(b,"onclick",'ig.soundHandler.sfxPlayer.play("staticSound");
ig.game.splashClick();
');
ig.domHandler.show(b)
}else this.start();
ig.sizeHandler.reorient()
},removeLoadingWheel:function(){
try{
$("#ajaxbar").css("background","none")
}catch(b){
console.log(b)
}
},showDebugMenu:function(){
console.log("showing debug menu ...");
ig.Entity._debugShowBoxes=!0;
$(".ig_debug").show()
},storageSet:function(b,c){
ig.game.io.storage.set("booblehead_soccer_royale"+b,c)
},
storageGet:function(b){
return ig.game.io.storage.get("booblehead_soccer_royale"+b)
},start:function(){
this.resetPlayerStats();
this.director=new ig.Director(this,[LevelOpening,LevelMenu,LevelIngame]);
if(_SETTINGS.Branding.Splash.Enabled)try{
this.branding=new ig.BrandingSplash
}catch(b){
console.log(b),console.log("Loading original levels ..."),this.director.loadLevel(this.director.currentLevel)
}else this.director.loadLevel(this.director.currentLevel);
(_SETTINGS.Branding.Splash.Enabled||_SETTINGS.DeveloperBranding.Splash.Enabled)&&
this.spawnEntity(EntityPointerSelector,50,50);
this.getVolumeFromStorage();
ig.soundHandler.bgmPlayer.play(ig.soundHandler.bgmPlayer.soundList.background)
},getVolumeFromStorage:function(){
var b=this.storageGet("_BOBBLESOCCER_GAME_DATA")||{

},c=b.sfxVolume||1;
ig.soundHandler.bgmPlayer.volume(b.bgmVolume||1);
ig.soundHandler.sfxPlayer.volume(c)
},fpsCount:function(){
this.fpsTimer||(this.fpsTimer=new ig.Timer(1));
this.fpsTimer&&0>this.fpsTimer.delta()?null!=this.fpsCounter?this.fpsCounter++:this.fpsCounter=
0:(ig.game.fps=this.fpsCounter,this.fpsCounter=0,this.fpsTimer.reset())
},endGame:function(){
console.log("End game");
ig.soundHandler.bgmPlayer.stop();
ig.apiHandler.run("MJSEnd")
},resetPlayerStats:function(){
ig.log("resetting player stats ...");
this.playerStats={
id:this.playerStats?this.playerStats.id:null
}
},splashClick:function(){
var b=ig.domHandler.getElementById("#play");
ig.domHandler.hide(b);
ig.apiHandler.run("MJSFooter");
ig.apiHandler.run("MJSHeader");
ig.game.start()
},pauseGame:function(){
ig.system.stopRunLoop.call(ig.system);

ig.game.tweens.onSystemPause();
console.log("Game Paused")
},resumeGame:function(){
ig.system.startRunLoop.call(ig.system);
ig.game.tweens.onSystemResume();
console.log("Game Resumed")
},showOverlay:function(b){
for(i=0;
i<b.length;
i++)$("#"+b[i])&&$("#"+b[i]).show(),document.getElementById(b[i])&&(document.getElementById(b[i]).style.visibility="visible")
},hideOverlay:function(b){
for(i=0;
i<b.length;
i++)$("#"+b[i])&&$("#"+b[i]).hide(),document.getElementById(b[i])&&(document.getElementById(b[i]).style.visibility=
"hidden")
},currentBGMVolume:1,addition:0.1,update:function(){
ig.game.sortEntities();
this.paused?(this.updateWhilePaused(),this.checkWhilePaused()):(this.parent(),this.tweens.update(this.tweens.now()),ig.ua.mobile&&ig.soundHandler&&ig.soundHandler.forceLoopBGM())
},updateWhilePaused:function(){
for(var b=0;
b<this.entities.length;
b++)this.entities[b].ignorePause&&this.entities[b].update()
},checkWhilePaused:function(){
for(var b={

},c=0;
c<this.entities.length;
c++){
var d=this.entities[c];
if(d.ignorePause&&
!(d.type==ig.Entity.TYPE.NONE&&d.checkAgainst==ig.Entity.TYPE.NONE&&d.collides==ig.Entity.COLLIDES.NEVER))for(var e={

},f=Math.floor(d.pos.y/this.cellSize),g=Math.floor((d.pos.x+d.size.x)/this.cellSize)+1,p=Math.floor((d.pos.y+d.size.y)/this.cellSize)+1,n=Math.floor(d.pos.x/this.cellSize);
n<g;
n++)for(var j=f;
j<p;
j++)if(b[n])if(b[n][j]){
for(var z=b[n][j],A=0;
A<z.length;
A++)d.touches(z[A])&&!e[z[A].id]&&(e[z[A].id]=!0,ig.Entity.checkPair(d,z[A]));
z.push(d)
}else b[n][j]=[d];
else b[n]={

},b[n][j]=[d]
}
},
draw:function(){
this.parent();
this.dctf()
},dctf:function(){
this.COPYRIGHT;
ig.system.context.save();
ig.system.context.fillStyle="#FFFFFF";
ig.system.context.font="14px Arial";
ig.system.context.textBaseline="bottom";
ig.system.context.textAlign="right";
ig.system.context.!1;
ig.system.context.restore()
},clearCanvas:function(b,c,d){
var e=b.canvas;
b.clearRect(0,0,c,d);
e.style.display="none";
e.offsetHeight;

e.style.display="inherit"
},drawDebug:function(){
if(!ig.global.wm&&(this.debugEnable(),this.viewDebug&&(ig.system.context.fillStyle="#000000",ig.system.context.globalAlpha=0.35,ig.system.context.fillRect(0,0,ig.system.width/4,ig.system.height),ig.system.context.globalAlpha=1,this.debug&&0<this.debug.length)))for(i=0;
i<this.debug.length;
i++)ig.system.context.font="10px Arial",ig.system.context.fillStyle="#ffffff",ig.system.context.fillText(this.debugLine-this.debug.length+i+": "+this.debug[i],10,50+
10*i)
},debugCL:function(b){
this.debug?(50>this.debug.length||this.debug.splice(0,1),this.debug.push(b),this.debugLine++):(this.debug=[],this.debugLine=1,this.debug.push(b));
console.log(b)
},debugEnable:function(){
ig.input.pressed("click")&&(this.debugEnableTimer=new ig.Timer(2));
this.debugEnableTimer&&0>this.debugEnableTimer.delta()?ig.input.released("click")&&(this.debugEnableTimer=null):this.debugEnableTimer&&0<this.debugEnableTimer.delta()&&(this.debugEnableTimer=null,this.viewDebug=this.viewDebug?
!1:!0)
}
});
ig.domHandler=null;
ig.domHandler=new ig.DomHandler;
ig.domHandler.forcedDeviceDetection();
ig.domHandler.forcedDeviceRotation();
ig.apiHandler=new ig.ApiHandler;
ig.sizeHandler=new ig.SizeHandler(ig.domHandler);
ig.ua.mobile?(ig.Sound.enabled=!1,ig.main("#canvas",MyGame,60,ig.sizeHandler.mobile.actualResolution.x,ig.sizeHandler.mobile.actualResolution.y,ig.sizeHandler.scale,ig.SplashLoader),ig.sizeHandler.resize()):ig.main("#canvas",MyGame,60,ig.sizeHandler.desktop.actualResolution.x,ig.sizeHandler.desktop.actualResolution.y,
ig.sizeHandler.scale,ig.SplashLoader);
ig.soundHandler=null;
ig.soundHandler=new ig.SoundHandler;
ig.sizeHandler.reorient();
this.DOMAINLOCK_BREAKOUT_ATTEMPT;
this.END_OBFUSCATION
});

