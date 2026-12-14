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
SelectPlayer:"Select Player",Win:"You win!",Lose:"You lose!",Score:"Score",Time:"Time",Tutor:"SWIPE to tickle the Whale",
Click:"TAP The Whale"
},QuoteConfused:[{
quotes:"I don't know what to feel anymore..."
},{
quotes:"I'm just really, really confused!"
},{
quotes:"Sometimes I don't understand you."
},{
quotes:"I can't tell if I'm happy or ecstatic..."
}],QuoteHappy:[{
quotes:"Since you've been around, I smile more than I used to!"
},{
quotes:"Life is too short to be anything but happy."
},{
quotes:"So many of my smiles begin with you."
},{
quotes:"You smile, I smile."
}],QuoteEcstatic:[{
quotes:"Life is better when you're laughing!"
},
{
quotes:"You make me happy!"
},{
quotes:"When all else fails,smile!"
},{
quotes:"It's a good day for a good day!"
}],QuoteShocked:[{
quotes:"I'm shocked by your awesomeness!"
},{
quotes:"I wasn't expecting that!"
},{
quotes:"You blow my mind."
},{
quotes:"I may have eaten too much sugar."
}],QuoteGrumpy:[{
quotes:"This is my grumpy face."
},{
quotes:"I'm grumpy when I'm hungry."
},{
quotes:"Who ate my bowl of sunshine?"
},{
quotes:"I don't like Mondays"
}],Results:{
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
var c=_SETTINGS.Ad.Mobile.Preroll.Rotation.Weight,d=c.MobileAdInGamePreroll,e=
d+c.MobileAdInGamePreroll2,c=e+c.MobileAdInGamePreroll3,f=Math.floor(100*Math.random());
console.log("seed: ",f);
f<=d?this.selectedOverlayName="MobileAdInGamePreroll":f<=e?this.selectedOverlayName="MobileAdInGamePreroll2":f<=c&&(this.selectedOverlayName="MobileAdInGamePreroll3");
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
},Timer:function(c){
var d=c,e=setInterval(function(){
MobileAdInGamePreroll.boxContents.header.text(MobileAdInGamePreroll.ready_in+d+"...");
MobileAdInGamePreroll.boxContents.footer.text(MobileAdInGamePreroll.loading);
d--;
0>d&&(clearInterval(e),MobileAdInGamePreroll.boxContents.close.css("left",MobileAdInGamePreroll.boxContents.body.width()-23),MobileAdInGamePreroll.boxContents.close.show(),MobileAdInGamePreroll.boxContents.header.html(MobileAdInGamePreroll.close),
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
var c=_SETTINGS.Ad.Mobile.Header.Rotation.Weight,d=c.MobileAdInGameHeader,e=d+c.MobileAdInGameHeader2,c=e+c.MobileAdInGameHeader3,f=Math.floor(100*Math.random());
console.log("seed: ",f);
f<=d?this.selectedOverlayName="MobileAdInGameHeader":f<=e?this.selectedOverlayName="MobileAdInGameHeader2":
f<=c&&(this.selectedOverlayName="MobileAdInGameHeader3");
console.log("Ad rotating header enabled")
}else this.selectedOverlayName="MobileAdInGameHeader",console.log("Ad rotating header disabled");
this.div=$("#"+this.selectedOverlayName);
this.game=$("#game");
this.div.width(this.ad_width);
this.div.height(this.ad_height);
this.div.css("left",this.game.position().left+(this.game.width()-this.div.width())/2);
this.div.css("top",0);
this.div.show(this.Timer(this.ad_duration))
},Timer:function(c){
var d=setInterval(function(){
c--;

0>c&&(MobileAdInGameHeader.div.hide(),clearInterval(d))
},1E3)
}
};
var MobileAdInGameFooter={
ad_duration:_SETTINGS.Ad.Mobile.Footer.Duration,ad_width:_SETTINGS.Ad.Mobile.Footer.Width,ad_height:_SETTINGS.Ad.Mobile.Footer.Height,Initialize:function(){
if(_SETTINGS.Ad.Mobile.Footer.Rotation.Enabled){
var c=_SETTINGS.Ad.Mobile.Footer.Rotation.Weight,d=c.MobileAdInGameFooter,e=d+c.MobileAdInGameFooter2,c=e+c.MobileAdInGameFooter3,f=Math.floor(100*Math.random());
console.log("seed: ",f);
f<=d?this.selectedOverlayName="MobileAdInGameFooter":f<=e?this.selectedOverlayName="MobileAdInGameFooter2":
f<=c&&(this.selectedOverlayName="MobileAdInGameFooter3");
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
Timer:function(c){
var d=setInterval(function(){
c--;
0>c&&(MobileAdInGameFooter.div.hide(),clearInterval(d))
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
var c=_SETTINGS.Ad.Mobile.End.Rotation.Weight,d=c.MobileAdInGameEnd,e=d+c.MobileAdInGameEnd2,c=e+c.MobileAdInGameEnd3,
f=Math.floor(100*Math.random());
console.log("seed: ",f);
f<=d?this.selectedOverlayName="MobileAdInGameEnd":f<=e?this.selectedOverlayName="MobileAdInGameEnd2":f<=c&&(this.selectedOverlayName="MobileAdInGameEnd3");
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
Timer:function(c){
var d=c,e=setInterval(function(){
MobileAdInGameEnd.boxContents.header.text(MobileAdInGameEnd.ready_in+d+"...");
MobileAdInGameEnd.boxContents.footer.text(MobileAdInGameEnd.loading);
d--;
0>d&&(clearInterval(e),MobileAdInGameEnd.boxContents.close.css("left",MobileAdInGameEnd.boxContents.body.width()-23),MobileAdInGameEnd.boxContents.close.show(),MobileAdInGameEnd.boxContents.header.html(MobileAdInGameEnd.close),MobileAdInGameEnd.boxContents.footer.text(""))
},1E3)
},Close:function(){
this.boxContents.close.hide();

this.overlay.hide()
}
};
!function(c,d){
"object"==typeof module&&"object"==typeof module.exports?module.exports=c.document?d(c,!0):function(c){
if(!c.document)throw Error("jQuery requires a window with a document");
return d(c)
}:d(c)
}("undefined"!=typeof window?window:this,function(c,d){
function e(c,d){
d=d||C;
var t=d.createElement("script");
t.text=c;
d.head.appendChild(t).parentNode.removeChild(t)
}function f(c){
var d=!!c&&"length"in c&&c.length,t=l.type(c);
return"function"!==t&&!l.isWindow(c)&&("array"===t||0===d||"number"==
typeof d&&0<d&&d-1 in c)
}function g(c,d){
return c.nodeName&&c.nodeName.toLowerCase()===d.toLowerCase()
}function m(c,d,t){
return l.isFunction(d)?l.grep(c,function(c,z){
return!!d.call(c,z,c)!==t
}):d.nodeType?l.grep(c,function(c){
return c===d!==t
}):"string"!=typeof d?l.grep(c,function(c){
return-1<Ca.call(d,c)!==t
}):Cc.test(d)?l.filter(d,c,t):(d=l.filter(d,c),l.grep(c,function(c){
return-1<Ca.call(d,c)!==t&&1===c.nodeType
}))
}function q(c,d){
for(;
(c=c[d])&&1!==c.nodeType;
);
return c
}function s(c){
return c
}
function j(c){
throw c;

}function n(c,d,t,e){
var j;
try{
c&&l.isFunction(j=c.promise)?j.call(c).done(d).fail(t):c&&l.isFunction(j=c.then)?j.call(c,d,t):d.apply(void 0,[c].slice(e))
}catch(f){
t.apply(void 0,[f])
}
}function p(){
C.removeEventListener("DOMContentLoaded",p);
c.removeEventListener("load",p);
l.ready()
}function r(){
this.expando=l.expando+r.uid++
}function u(c,d,t){
var e;
if(void 0===t&&1===c.nodeType)if(e="data-"+d.replace(Dc,"-$&").toLowerCase(),t=c.getAttribute(e),"string"==typeof t){
try{
t="true"===
t||"false"!==t&&("null"===t?null:t===+t+""?+t:Ec.test(t)?JSON.parse(t):t)
}catch(j){

}Q.set(c,d,t)
}else t=void 0;
return t
}function y(c,d,t,e){
var j,f=1,g=20,n=e?function(){
return e.cur()
}:function(){
return l.css(c,d,"")
},p=n(),m=t&&t[3]||(l.cssNumber[d]?"":"px"),r=(l.cssNumber[d]||"px"!==m&&+p)&&Ea.exec(l.css(c,d));
if(r&&r[3]!==m){
m=m||r[3];
t=t||[];
r=+p||1;
do f=f||".5",r/=f,l.style(c,d,r+m);
while(f!==(f=n()/p)&&1!==f&&--g)
}return t&&(r=+r||+p||0,j=t[1]?r+(t[1]+1)*t[2]:+t[2],e&&(e.unit=m,e.start=r,e.end=
j)),j
}function x(c,d){
for(var t,e,j=[],f=0,g=c.length;
f<g;
f++)if(e=c[f],e.style)if(t=e.style.display,d){
if("none"===t&&(j[f]=E.get(e,"display")||null,j[f]||(e.style.display="")),""===e.style.display&&Ma(e)){
t=j;
var n=f,p,m=void 0;
p=e.ownerDocument;
var r=e.nodeName;
p=(e=Ab[r])?e:(m=p.body.appendChild(p.createElement(r)),e=l.css(m,"display"),m.parentNode.removeChild(m),"none"===e&&(e="block"),Ab[r]=e,e);
t[n]=p
}
}else"none"!==t&&(j[f]="none",E.set(e,"display",t));
for(f=0;
f<g;
f++)null!=j[f]&&(c[f].style.display=
j[f]);
return c
}function A(c,d){
var t;
return t="undefined"!=typeof c.getElementsByTagName?c.getElementsByTagName(d||"*"):"undefined"!=typeof c.querySelectorAll?c.querySelectorAll(d||"*"):[],void 0===d||d&&g(c,d)?l.merge([c],t):t
}function H(c,d){
for(var t=0,e=c.length;
t<e;
t++)E.set(c[t],"globalEval",!d||E.get(d[t],"globalEval"))
}function G(c,d,t,e,j){
for(var f,g,n,p,m=d.createDocumentFragment(),r=[],s=0,u=c.length;
s<u;
s++)if(f=c[s],f||0===f)if("object"===l.type(f))l.merge(r,f.nodeType?[f]:f);
else if(Fc.test(f)){
g=
g||m.appendChild(d.createElement("div"));
n=(Bb.exec(f)||["",""])[1].toLowerCase();
n=T[n]||T._default;
g.innerHTML=n[1]+l.htmlPrefilter(f)+n[2];
for(n=n[0];
n--;
)g=g.lastChild;
l.merge(r,g.childNodes);
g=m.firstChild;
g.textContent=""
}else r.push(d.createTextNode(f));
m.textContent="";
for(s=0;
f=r[s++];
)if(e&&-1<l.inArray(f,e))j&&j.push(f);
else if(p=l.contains(f.ownerDocument,f),g=A(m.appendChild(f),"script"),p&&H(g),t)for(n=0;
f=g[n++];
)Cb.test(f.type||"")&&t.push(f);
return m
}function K(){
return!0
}function U(){
return!1
}
function la(){
try{
return C.activeElement
}catch(c){

}
}function P(c,d,t,e,j,f){
var g,n;
if("object"==typeof d){
"string"!=typeof t&&(e=e||t,t=void 0);
for(n in d)P(c,n,t,e,d[n],f);
return c
}if(null==e&&null==j?(j=t,e=t=void 0):null==j&&("string"==typeof t?(j=e,e=void 0):(j=e,e=t,t=void 0)),!1===j)j=U;
else if(!j)return c;
return 1===f&&(g=j,j=function(c){
return l().off(c),g.apply(this,arguments)
},j.guid=g.guid||(g.guid=l.guid++)),c.each(function(){
l.event.add(this,d,j,e,t)
})
}function Db(c,d){
return g(c,"table")&&
g(11!==d.nodeType?d:d.firstChild,"tr")?l(">tbody",c)[0]||c:c
}function Gc(c){
return c.type=(null!==c.getAttribute("type"))+"/"+c.type,c
}function Hc(c){
var d=Ic.exec(c.type);
return d?c.type=d[1]:c.removeAttribute("type"),c
}function Eb(c,d){
var t,e,j,f,g,n;
if(1===d.nodeType){
if(E.hasData(c)&&(t=E.access(c),e=E.set(d,t),n=t.events))for(j in delete e.handle,e.events={

},n){
t=0;
for(e=n[j].length;
t<e;
t++)l.event.add(d,j,n[j][t])
}Q.hasData(c)&&(f=Q.access(c),g=l.extend({

},f),Q.set(d,g))
}
}function wa(c,d,t,
j){
d=Fb.apply([],d);
var f,g,n,p,m=0,r=c.length,s=r-1,u=d[0],q=l.isFunction(u);
if(q||1<r&&"string"==typeof u&&!I.checkClone&&Jc.test(u))return c.each(function(e){
var l=c.eq(e);
q&&(d[0]=u.call(this,e,l.html()));
wa(l,d,t,j)
});
if(r&&(f=G(d,c[0].ownerDocument,!1,c,j),g=f.firstChild,1===f.childNodes.length&&(f=g),g||j)){
g=l.map(A(f,"script"),Gc);
for(n=g.length;
m<r;
m++)p=f,m!==s&&(p=l.clone(p,!0,!0),n&&l.merge(g,A(p,"script"))),t.call(c[m],p,m);
if(n){
f=g[g.length-1].ownerDocument;
l.map(g,Hc);
for(m=0;
m<n;
m++)p=
g[m],Cb.test(p.type||"")&&!E.access(p,"globalEval")&&l.contains(f,p)&&(p.src?l._evalUrl&&l._evalUrl(p.src):e(p.textContent.replace(Lc,""),f))
}
}return c
}function Gb(c,d,t){
for(var e=d?l.filter(d,c):c,j=0;
null!=(d=e[j]);
j++)t||1!==d.nodeType||l.cleanData(A(d)),d.parentNode&&(t&&l.contains(d.ownerDocument,d)&&H(A(d,"script")),d.parentNode.removeChild(d));
return c
}function Fa(c,d,t){
var e,j,f,g,n=c.style;
return t=t||Na(c),t&&(g=t.getPropertyValue(d)||t[d],""!==g||l.contains(c.ownerDocument,c)||(g=l.style(c,
d)),!I.pixelMarginRight()&&gb.test(g)&&Hb.test(d)&&(e=n.width,j=n.minWidth,f=n.maxWidth,n.minWidth=n.maxWidth=n.width=g,g=t.width,n.width=e,n.minWidth=j,n.maxWidth=f)),void 0!==g?g+"":g
}function Ib(c,d){
return{
get:function(){
return c()?void delete this.get:(this.get=d).apply(this,arguments)
}
}
}function Jb(c){
var d=l.cssProps[c];
if(!d){
var d=l.cssProps,t;
a:if(t=c,!(t in Kb)){
for(var e=t[0].toUpperCase()+t.slice(1),j=Lb.length;
j--;
)if(t=Lb[j]+e,t in Kb)break a;
t=void 0
}d=d[c]=t||c
}return d
}function Mb(c,
d,t){
return(c=Ea.exec(d))?Math.max(0,c[2]-(t||0))+(c[3]||"px"):d
}function Nb(c,d,t,e,j){
var f=0;
for(d=t===(e?"border":"content")?4:"width"===d?1:0;
4>d;
d+=2)"margin"===t&&(f+=l.css(c,t+ma[d],!0,j)),e?("content"===t&&(f-=l.css(c,"padding"+ma[d],!0,j)),"margin"!==t&&(f-=l.css(c,"border"+ma[d]+"Width",!0,j))):(f+=l.css(c,"padding"+ma[d],!0,j),"padding"!==t&&(f+=l.css(c,"border"+ma[d]+"Width",!0,j)));
return f
}function Ob(c,d,t){
var e,j=Na(c),f=Fa(c,d,j),g="border-box"===l.css(c,"boxSizing",!1,j);
return gb.test(f)?
f:(e=g&&(I.boxSizingReliable()||f===c.style[d]),"auto"===f&&(f=c["offset"+d[0].toUpperCase()+d.slice(1)]),f=parseFloat(f)||0,f+Nb(c,d,t||(g?"border":"content"),e,j)+"px")
}function R(c,d,t,e,j){
return new R.prototype.init(c,d,t,e,j)
}function hb(){
Oa&&(!1===C.hidden&&c.requestAnimationFrame?c.requestAnimationFrame(hb):c.setTimeout(hb,l.fx.interval),l.fx.tick())
}function Pb(){
return c.setTimeout(function(){
xa=void 0
}),xa=l.now()
}function Pa(c,d){
var e,j=0,f={
height:c
};
for(d=d?1:0;
4>j;
j+=2-d)e=ma[j],
f["margin"+e]=f["padding"+e]=c;
return d&&(f.opacity=f.width=c),f
}function Qb(c,d,e){
for(var j,f=(Z.tweeners[d]||[]).concat(Z.tweeners["*"]),l=0,g=f.length;
l<g;
l++)if(j=f[l].call(e,d,c))return j
}function Z(c,d,e){
var j,f,g=0,n=Z.prefilters.length,p=l.Deferred().always(function(){
delete m.elem
}),m=function(){
if(f)return!1;
for(var d=xa||Pb(),d=Math.max(0,r.startTime+r.duration-d),B=1-(d/r.duration||0),e=0,t=r.tweens.length;
e<t;
e++)r.tweens[e].run(B);
return p.notifyWith(c,[r,B,d]),1>B&&t?d:(t||p.notifyWith(c,
[r,1,0]),p.resolveWith(c,[r]),!1)
},r=p.promise({
elem:c,props:l.extend({

},d),opts:l.extend(!0,{
specialEasing:{

},easing:l.easing._default
},e),originalProperties:d,originalOptions:e,startTime:xa||Pb(),duration:e.duration,tweens:[],createTween:function(d,B){
var e=l.Tween(c,r.opts,d,B,r.opts.specialEasing[d]||r.opts.easing);
return r.tweens.push(e),e
},stop:function(d){
var B=0,e=d?r.tweens.length:0;
if(f)return this;
for(f=!0;
B<e;
B++)r.tweens[B].run(1);
return d?(p.notifyWith(c,[r,1,0]),p.resolveWith(c,[r,
d])):p.rejectWith(c,[r,d]),this
}
});
d=r.props;
e=r.opts.specialEasing;
var s,u,q,y;
for(j in d)if(s=l.camelCase(j),u=e[s],q=d[j],Array.isArray(q)&&(u=q[1],q=d[j]=q[0]),j!==s&&(d[s]=q,delete d[j]),y=l.cssHooks[s],y&&"expand"in y)for(j in q=y.expand(q),delete d[s],q)j in d||(d[j]=q[j],e[j]=u);
else e[s]=u;
for(;
g<n;
g++)if(j=Z.prefilters[g].call(r,c,d,r.opts))return l.isFunction(j.stop)&&(l._queueHooks(r.elem,r.opts.queue).stop=l.proxy(j.stop,j)),j;
return l.map(d,Qb,r),l.isFunction(r.opts.start)&&r.opts.start.call(c,
r),r.progress(r.opts.progress).done(r.opts.done,r.opts.complete).fail(r.opts.fail).always(r.opts.always),l.fx.timer(l.extend(m,{
elem:c,anim:r,queue:r.opts.queue
})),r
}function na(c){
return(c.match(V)||[]).join(" ")
}function oa(c){
return c.getAttribute&&c.getAttribute("class")||""
}function ib(c,d,e,j){
var f;
if(Array.isArray(d))l.each(d,function(d,B){
e||Mc.test(c)?j(c,B):ib(c+"["+("object"==typeof B&&null!=B?d:"")+"]",B,e,j)
});
else if(e||"object"!==l.type(d))j(c,d);
else for(f in d)ib(c+"["+f+"]",d[f],
e,j)
}function Rb(c){
return function(d,e){
"string"!=typeof d&&(e=d,d="*");
var j,f=0,g=d.toLowerCase().match(V)||[];
if(l.isFunction(e))for(;
j=g[f++];
)"+"===j[0]?(j=j.slice(1)||"*",(c[j]=c[j]||[]).unshift(e)):(c[j]=c[j]||[]).push(e)
}
}function Sb(c,d,e,j){
function f(p){
var m;
return g[p]=!0,l.each(c[p]||[],function(c,z){
var l=z(d,e,j);
return"string"!=typeof l||n||g[l]?n?!(m=l):void 0:(d.dataTypes.unshift(l),f(l),!1)
}),m
}var g={

},n=c===jb;
return f(d.dataTypes[0])||!g["*"]&&f("*")
}function kb(c,d){
var e,
j,f=l.ajaxSettings.flatOptions||{

};
for(e in d)void 0!==d[e]&&((f[e]?c:j||(j={

}))[e]=d[e]);
return j&&l.extend(!0,c,j),c
}var pa=[],C=c.document,Nc=Object.getPrototypeOf,qa=pa.slice,Fb=pa.concat,lb=pa.push,Ca=pa.indexOf,Qa={

},Tb=Qa.toString,Ra=Qa.hasOwnProperty,Ub=Ra.toString,Oc=Ub.call(Object),I={

},l=function(c,d){
return new l.fn.init(c,d)
},Pc=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,Qc=/^-ms-/,Rc=/-([a-z])/g,Sc=function(c,d){
return d.toUpperCase()
};
l.fn=l.prototype={
jquery:"3.2.1",constructor:l,length:0,
toArray:function(){
return qa.call(this)
},get:function(c){
return null==c?qa.call(this):0>c?this[c+this.length]:this[c]
},pushStack:function(c){
c=l.merge(this.constructor(),c);
return c.prevObject=this,c
},each:function(c){
return l.each(this,c)
},map:function(c){
return this.pushStack(l.map(this,function(d,e){
return c.call(d,e,d)
}))
},slice:function(){
return this.pushStack(qa.apply(this,arguments))
},first:function(){
return this.eq(0)
},last:function(){
return this.eq(-1)
},eq:function(c){
var d=this.length;
c=
+c+(0>c?d:0);
return this.pushStack(0<=c&&c<d?[this[c]]:[])
},end:function(){
return this.prevObject||this.constructor()
},push:lb,sort:pa.sort,splice:pa.splice
};
l.extend=l.fn.extend=function(){
var c,d,e,j,f,g,n=arguments[0]||{

},p=1,m=arguments.length,r=!1;
"boolean"==typeof n&&(r=n,n=arguments[p]||{

},p++);
"object"==typeof n||l.isFunction(n)||(n={

});
for(p===m&&(n=this,p--);
p<m;
p++)if(null!=(c=arguments[p]))for(d in c)e=n[d],j=c[d],n!==j&&(r&&j&&(l.isPlainObject(j)||(f=Array.isArray(j)))?(f?(f=!1,g=e&&
Array.isArray(e)?e:[]):g=e&&l.isPlainObject(e)?e:{

},n[d]=l.extend(r,g,j)):void 0!==j&&(n[d]=j));
return n
};
l.extend({
expando:"jQuery"+("3.2.1"+Math.random()).replace(/\D/g,""),isReady:!0,error:function(c){
throw Error(c);

},noop:function(){

},isFunction:function(c){
return"function"===l.type(c)
},isWindow:function(c){
return null!=c&&c===c.window
},isNumeric:function(c){
var d=l.type(c);
return("number"===d||"string"===d)&&!isNaN(c-parseFloat(c))
},isPlainObject:function(c){
var d,e;
return!(!c||"[object Object]"!==
Tb.call(c))&&(!(d=Nc(c))||(e=Ra.call(d,"constructor")&&d.constructor,"function"==typeof e&&Ub.call(e)===Oc))
},isEmptyObject:function(c){
for(var d in c)return!1;
return!0
},type:function(c){
return null==c?c+"":"object"==typeof c||"function"==typeof c?Qa[Tb.call(c)]||"object":typeof c
},globalEval:function(c){
e(c)
},camelCase:function(c){
return c.replace(Qc,"ms-").replace(Rc,Sc)
},each:function(c,d){
var e,j=0;
if(f(c))for(e=c.length;
j<e&&!1!==d.call(c[j],j,c[j]);
j++);
else for(j in c)if(!1===d.call(c[j],j,
c[j]))break;
return c
},trim:function(c){
return null==c?"":(c+"").replace(Pc,"")
},makeArray:function(c,d){
var e=d||[];
return null!=c&&(f(Object(c))?l.merge(e,"string"==typeof c?[c]:c):lb.call(e,c)),e
},inArray:function(c,d,e){
return null==d?-1:Ca.call(d,c,e)
},merge:function(c,d){
for(var e=+d.length,j=0,f=c.length;
j<e;
j++)c[f++]=d[j];
return c.length=f,c
},grep:function(c,d,e){
for(var j=[],f=0,l=c.length,g=!e;
f<l;
f++)e=!d(c[f],f),e!==g&&j.push(c[f]);
return j
},map:function(c,d,e){
var j,l,g=0,n=[];
if(f(c))for(j=
c.length;
g<j;
g++)l=d(c[g],g,e),null!=l&&n.push(l);
else for(g in c)l=d(c[g],g,e),null!=l&&n.push(l);
return Fb.apply([],n)
},guid:1,proxy:function(c,d){
var e,j,f;
if("string"==typeof d&&(e=c[d],d=c,c=e),l.isFunction(c))return j=qa.call(arguments,2),f=function(){
return c.apply(d||this,j.concat(qa.call(arguments)))
},f.guid=c.guid=c.guid||l.guid++,f
},now:Date.now,support:I
});
"function"==typeof Symbol&&(l.fn[Symbol.iterator]=pa[Symbol.iterator]);
l.each("Boolean Number String Function Array Date RegExp Object Error Symbol".split(" "),
function(c,d){
Qa["[object "+d+"]"]=d.toLowerCase()
});
var ha,mb=c,F=function(c,d,e,j){
var f,l,g,n,p,m=d&&d.ownerDocument,r=d?d.nodeType:9;
if(e=e||[],"string"!=typeof c||!c||1!==r&&9!==r&&11!==r)return e;
if(!j&&((d?d.ownerDocument||d:W)!==J&&ia(d),d=d||J,X)){
if(11!==r&&(n=Tc.exec(c)))if(f=n[1])if(9===r){
if(!(l=d.getElementById(f)))return e;
if(l.id===f)return e.push(l),e
}else{
if(m&&(l=m.getElementById(f))&&Ga(d,l)&&l.id===f)return e.push(l),e
}else{
if(n[2])return ja.apply(e,d.getElementsByTagName(c)),
e;
if((f=n[3])&&M.getElementsByClassName&&d.getElementsByClassName)return ja.apply(e,d.getElementsByClassName(f)),e
}if(M.qsa&&!Sa[c+" "]&&(!O||!O.test(c))){
if(1!==r)m=d,p=c;
else if("object"!==d.nodeName.toLowerCase()){
(g=d.getAttribute("id"))?g=g.replace(Vb,Wb):d.setAttribute("id",g=N);
l=Ha(c);
for(f=l.length;
f--;
)l[f]="#"+g+" "+Ta(l[f]);
p=l.join(",");
m=nb.test(c)&&ob(d.parentNode)||d
}if(p)try{
return ja.apply(e,m.querySelectorAll(p)),e
}catch(s){

}finally{
g===N&&d.removeAttribute("id")
}
}
}return Xb(c.replace(Ua,
"$1"),d,e,j)
},pb=function(){
function c(e,j){
return d.push(e+" ")>D.cacheLength&&delete c[d.shift()],c[e+" "]=j
}var d=[];
return c
},aa=function(c){
return c[N]=!0,c
},ca=function(c){
var d=J.createElement("fieldset");
try{
return!!c(d)
}catch(e){
return!1
}finally{
d.parentNode&&d.parentNode.removeChild(d)
}
},qb=function(c,d){
for(var e=c.split("|"),j=e.length;
j--;
)D.attrHandle[e[j]]=d
},Yb=function(c,d){
var e=d&&c,j=e&&1===c.nodeType&&1===d.nodeType&&c.sourceIndex-d.sourceIndex;
if(j)return j;
if(e)for(;
e=e.nextSibling;
)if(e===
d)return-1;
return c?1:-1
},Uc=function(c){
return function(d){
return"input"===d.nodeName.toLowerCase()&&d.type===c
}
},Vc=function(c){
return function(d){
var e=d.nodeName.toLowerCase();
return("input"===e||"button"===e)&&d.type===c
}
},Zb=function(c){
return function(d){
return"form"in d?d.parentNode&&!1===d.disabled?"label"in d?"label"in d.parentNode?d.parentNode.disabled===c:d.disabled===c:d.isDisabled===c||d.isDisabled!==!c&&Wc(d)===c:d.disabled===c:"label"in d&&d.disabled===c
}
},ra=function(c){
return aa(function(d){
return d=
+d,aa(function(e,j){
for(var f,l=c([],e.length,d),g=l.length;
g--;
)e[f=l[g]]&&(e[f]=!(j[f]=e[f]))
})
})
},ob=function(c){
return c&&"undefined"!=typeof c.getElementsByTagName&&c
},$b=function(){

},Ta=function(c){
for(var d=0,e=c.length,j="";
d<e;
d++)j+=c[d].value;
return j
},Va=function(c,d,e){
var j=d.dir,f=d.next,l=f||j,g=e&&"parentNode"===l,n=Xc++;
return d.first?function(d,e,B){
for(;
d=d[j];
)if(1===d.nodeType||g)return c(d,e,B);
return!1
}:function(d,e,B){
var t,p,m,r=[da,n];
if(B)for(;
d=d[j];
){
if((1===d.nodeType||
g)&&c(d,e,B))return!0
}else for(;
d=d[j];
)if(1===d.nodeType||g)if(m=d[N]||(d[N]={

}),p=m[d.uniqueID]||(m[d.uniqueID]={

}),f&&f===d.nodeName.toLowerCase())d=d[j]||d;
else{
if((t=p[l])&&t[0]===da&&t[1]===n)return r[2]=t[2];
if(p[l]=r,r[2]=c(d,e,B))return!0
}return!1
}
},rb=function(c){
return 1<c.length?function(d,e,j){
for(var f=c.length;
f--;
)if(!c[f](d,e,j))return!1;
return!0
}:c[0]
},Wa=function(c,d,e,j,f){
for(var l,g=[],n=0,p=c.length,m=null!=d;
n<p;
n++)(l=c[n])&&(e&&!e(l,j,f)||(g.push(l),m&&d.push(n)));
return g
},
sb=function(c,d,e,j,f,l){
return j&&!j[N]&&(j=sb(j)),f&&!f[N]&&(f=sb(f,l)),aa(function(l,g,n,p){
var m,r,Da=[],s=[],u=g.length,q;
if(!(q=l)){
q=d||"*";
for(var y=n.nodeType?[n]:n,x=[],A=0,E=y.length;
A<E;
A++)F(q,y[A],x);
q=x
}q=!c||!l&&d?q:Wa(q,Da,c,n,p);
y=e?f||(l?c:u||j)?[]:g:q;
if(e&&e(q,y,n,p),j){
m=Wa(y,s);
j(m,[],n,p);
for(n=m.length;
n--;
)(r=m[n])&&(y[s[n]]=!(q[s[n]]=r))
}if(l){
if(f||c){
if(f){
m=[];
for(n=y.length;
n--;
)(r=y[n])&&m.push(q[n]=r);
f(null,y=[],m,p)
}for(n=y.length;
n--;
)(r=y[n])&&-1<(m=f?sa(l,r):
Da[n])&&(l[m]=!(g[m]=r))
}
}else y=Wa(y===g?y.splice(u,y.length):y),f?f(null,g,y,p):ja.apply(g,y)
})
},tb=function(c){
var d,e,j,f=c.length,l=D.relative[c[0].type];
e=l||D.relative[" "];
for(var g=l?1:0,n=Va(function(c){
return c===d
},e,!0),p=Va(function(c){
return-1<sa(d,c)
},e,!0),m=[function(c,z,e){
c=!l&&(e||z!==Xa)||((d=z).nodeType?n(c,z,e):p(c,z,e));
return d=null,c
}];
g<f;
g++)if(e=D.relative[c[g].type])m=[Va(rb(m),e)];
else{
if(e=D.filter[c[g].type].apply(null,c[g].matches),e[N]){
for(j=++g;
j<f&&!D.relative[c[j].type];
j++);

return sb(1<g&&rb(m),1<g&&Ta(c.slice(0,g-1).concat({
value:" "===c[g-2].type?"*":""
})).replace(Ua,"$1"),e,g<j&&tb(c.slice(g,j)),j<f&&tb(c=c.slice(j)),j<f&&Ta(c))
}m.push(e)
}return rb(m)
},ya,M,D,Ya,ac,Ha,ub,Xb,Xa,ka,za,ia,J,Y,X,O,ta,Za,Ga,N="sizzle"+1*new Date,W=mb.document,da=0,Xc=0,bc=pb(),cc=pb(),Sa=pb(),vb=function(c,d){
return c===d&&(za=!0),0
},Yc={

}.hasOwnProperty,ua=[],Zc=ua.pop,$c=ua.push,ja=ua.push,dc=ua.slice,sa=function(c,d){
for(var e=0,j=c.length;
e<j;
e++)if(c[e]===d)return e;
return-1
},ad=
/[\x20\t\r\n\f]+/g,Ua=/^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,bd=/^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,cd=/^[\x20\t\r\n\f]*([>+~]|[\x20\t\r\n\f])[\x20\t\r\n\f]*/,dd=/=[\x20\t\r\n\f]*([^\]'"]*?)[\x20\t\r\n\f]*\]/g,ed=RegExp(":((?:\\\\.|[\\w-]|[^\x00-\\xa0])+)(?:\\((('((?:\\\\.|[^\\\\'])*)'|\"((?:\\\\.|[^\\\\\"])*)\")|((?:\\\\.|[^\\\\()[\\]]|\\[[\\x20\\t\\r\\n\\f]*((?:\\\\.|[\\w-]|[^\x00-\\xa0])+)(?:[\\x20\\t\\r\\n\\f]*([*^$|!~]?=)[\\x20\\t\\r\\n\\f]*(?:'((?:\\\\.|[^\\\\'])*)'|\"((?:\\\\.|[^\\\\\"])*)\"|((?:\\\\.|[\\w-]|[^\x00-\\xa0])+))|)[\\x20\\t\\r\\n\\f]*\\])*)|.*)\\)|)"),
fd=/^(?:\\.|[\w-]|[^\x00-\xa0])+$/,$a={
ID:/^#((?:\\.|[\w-]|[^\x00-\xa0])+)/,CLASS:/^\.((?:\\.|[\w-]|[^\x00-\xa0])+)/,TAG:/^((?:\\.|[\w-]|[^\x00-\xa0])+|[*])/,ATTR:RegExp("^\\[[\\x20\\t\\r\\n\\f]*((?:\\\\.|[\\w-]|[^\x00-\\xa0])+)(?:[\\x20\\t\\r\\n\\f]*([*^$|!~]?=)[\\x20\\t\\r\\n\\f]*(?:'((?:\\\\.|[^\\\\'])*)'|\"((?:\\\\.|[^\\\\\"])*)\"|((?:\\\\.|[\\w-]|[^\x00-\\xa0])+))|)[\\x20\\t\\r\\n\\f]*\\]"),PSEUDO:RegExp("^:((?:\\\\.|[\\w-]|[^\x00-\\xa0])+)(?:\\((('((?:\\\\.|[^\\\\'])*)'|\"((?:\\\\.|[^\\\\\"])*)\")|((?:\\\\.|[^\\\\()[\\]]|\\[[\\x20\\t\\r\\n\\f]*((?:\\\\.|[\\w-]|[^\x00-\\xa0])+)(?:[\\x20\\t\\r\\n\\f]*([*^$|!~]?=)[\\x20\\t\\r\\n\\f]*(?:'((?:\\\\.|[^\\\\'])*)'|\"((?:\\\\.|[^\\\\\"])*)\"|((?:\\\\.|[\\w-]|[^\x00-\\xa0])+))|)[\\x20\\t\\r\\n\\f]*\\])*)|.*)\\)|)"),
CHILD:RegExp("^:(only|first|last|nth|nth-last)-(child|of-type)(?:\\([\\x20\\t\\r\\n\\f]*(even|odd|(([+-]|)(\\d*)n|)[\\x20\\t\\r\\n\\f]*(?:([+-]|)[\\x20\\t\\r\\n\\f]*(\\d+)|))[\\x20\\t\\r\\n\\f]*\\)|)","i"),bool:RegExp("^(?:checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)$","i"),needsContext:RegExp("^[\\x20\\t\\r\\n\\f]*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\\([\\x20\\t\\r\\n\\f]*((?:-\\d)?\\d*)[\\x20\\t\\r\\n\\f]*\\)|)(?=[^-]|$)",
"i")
},gd=/^(?:input|select|textarea|button)$/i,hd=/^h\d$/i,Ia=/^[^{
]+\{
\s*\[native \w/,Tc=/^(?:#([\w-]+)|(\w+)|\.([\w-]+))$/,nb=/[+~]/,ea=/\\([\da-f]{
1,6
}[\x20\t\r\n\f]?|([\x20\t\r\n\f])|.)/ig,fa=function(c,d,e){
c="0x"+d-65536;
return c!==c||e?d:0>c?String.fromCharCode(c+65536):String.fromCharCode(c>>10|55296,1023&c|56320)
},Vb=/([\0-\x1f\x7f]|^-?\d)|^-$|[^\0-\x1f\x7f-\uFFFF\w-]/g,Wb=function(c,d){
return d?"\x00"===c?"\ufffd":c.slice(0,-1)+"\\"+c.charCodeAt(c.length-1).toString(16)+" ":"\\"+c
},ec=function(){
ia()
},
Wc=Va(function(c){
return!0===c.disabled&&("form"in c||"label"in c)
},{
dir:"parentNode",next:"legend"
});
try{
ja.apply(ua=dc.call(W.childNodes),W.childNodes),ua[W.childNodes.length].nodeType
}catch(Kd){
ja={
apply:ua.length?function(c,d){
$c.apply(c,dc.call(d))
}:function(c,d){
for(var e=c.length,j=0;
c[e++]=d[j++];
);
c.length=e-1
}
}
}M=F.support={

};
ac=F.isXML=function(c){
c=c&&(c.ownerDocument||c).documentElement;
return!!c&&"HTML"!==c.nodeName
};
ia=F.setDocument=function(c){
var d,e;
c=c?c.ownerDocument||c:W;
return c!==
J&&9===c.nodeType&&c.documentElement?(J=c,Y=J.documentElement,X=!ac(J),W!==J&&(e=J.defaultView)&&e.top!==e&&(e.addEventListener?e.addEventListener("unload",ec,!1):e.attachEvent&&e.attachEvent("onunload",ec)),M.attributes=ca(function(c){
return c.className="i",!c.getAttribute("className")
}),M.getElementsByTagName=ca(function(c){
return c.appendChild(J.createComment("")),!c.getElementsByTagName("*").length
}),M.getElementsByClassName=Ia.test(J.getElementsByClassName),M.getById=ca(function(c){
return Y.appendChild(c).id=
N,!J.getElementsByName||!J.getElementsByName(N).length
}),M.getById?(D.filter.ID=function(c){
var d=c.replace(ea,fa);
return function(c){
return c.getAttribute("id")===d
}
},D.find.ID=function(c,d){
if("undefined"!=typeof d.getElementById&&X){
var z=d.getElementById(c);
return z?[z]:[]
}
}):(D.filter.ID=function(c){
var d=c.replace(ea,fa);
return function(c){
return(c="undefined"!=typeof c.getAttributeNode&&c.getAttributeNode("id"))&&c.value===d
}
},D.find.ID=function(c,d){
if("undefined"!=typeof d.getElementById&&
X){
var z,e,j,B=d.getElementById(c);
if(B){
if(z=B.getAttributeNode("id"),z&&z.value===c)return[B];
j=d.getElementsByName(c);
for(e=0;
B=j[e++];
)if(z=B.getAttributeNode("id"),z&&z.value===c)return[B]
}return[]
}
}),D.find.TAG=M.getElementsByTagName?function(c,d){
return"undefined"!=typeof d.getElementsByTagName?d.getElementsByTagName(c):M.qsa?d.querySelectorAll(c):void 0
}:function(c,d){
var z,e=[],j=0,B=d.getElementsByTagName(c);
if("*"===c){
for(;
z=B[j++];
)1===z.nodeType&&e.push(z);
return e
}return B
},D.find.CLASS=
M.getElementsByClassName&&function(c,d){
if("undefined"!=typeof d.getElementsByClassName&&X)return d.getElementsByClassName(c)
},ta=[],O=[],(M.qsa=Ia.test(J.querySelectorAll))&&(ca(function(c){
Y.appendChild(c).innerHTML="<a id='"+N+"'></a><select id='"+N+"-\r\\' msallowcapture=''><option selected=''></option></select>";
c.querySelectorAll("[msallowcapture^='']").length&&O.push("[*^$]=[\\x20\\t\\r\\n\\f]*(?:''|\"\")");
c.querySelectorAll("[selected]").length||O.push("\\[[\\x20\\t\\r\\n\\f]*(?:value|checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)");

c.querySelectorAll("[id~="+N+"-]").length||O.push("~=");
c.querySelectorAll(":checked").length||O.push(":checked");
c.querySelectorAll("a#"+N+"+*").length||O.push(".#.+[+~]")
}),ca(function(c){
c.innerHTML="<a href='' disabled='disabled'></a><select disabled='disabled'><option/></select>";
var d=J.createElement("input");
d.setAttribute("type","hidden");
c.appendChild(d).setAttribute("name","D");
c.querySelectorAll("[name=d]").length&&O.push("name[\\x20\\t\\r\\n\\f]*[*^$|!~]?=");
2!==c.querySelectorAll(":enabled").length&&
O.push(":enabled",":disabled");
Y.appendChild(c).disabled=!0;
2!==c.querySelectorAll(":disabled").length&&O.push(":enabled",":disabled");
c.querySelectorAll("*,:x");
O.push(",.*:")
})),(M.matchesSelector=Ia.test(Za=Y.matches||Y.webkitMatchesSelector||Y.mozMatchesSelector||Y.oMatchesSelector||Y.msMatchesSelector))&&ca(function(c){
M.disconnectedMatch=Za.call(c,"*");
Za.call(c,"[s!='']:x");
ta.push("!=",":((?:\\\\.|[\\w-]|[^\x00-\\xa0])+)(?:\\((('((?:\\\\.|[^\\\\'])*)'|\"((?:\\\\.|[^\\\\\"])*)\")|((?:\\\\.|[^\\\\()[\\]]|\\[[\\x20\\t\\r\\n\\f]*((?:\\\\.|[\\w-]|[^\x00-\\xa0])+)(?:[\\x20\\t\\r\\n\\f]*([*^$|!~]?=)[\\x20\\t\\r\\n\\f]*(?:'((?:\\\\.|[^\\\\'])*)'|\"((?:\\\\.|[^\\\\\"])*)\"|((?:\\\\.|[\\w-]|[^\x00-\\xa0])+))|)[\\x20\\t\\r\\n\\f]*\\])*)|.*)\\)|)")
}),
O=O.length&&RegExp(O.join("|")),ta=ta.length&&RegExp(ta.join("|")),d=Ia.test(Y.compareDocumentPosition),Ga=d||Ia.test(Y.contains)?function(c,d){
var z=9===c.nodeType?c.documentElement:c,e=d&&d.parentNode;
return c===e||!(!e||1!==e.nodeType||!(z.contains?z.contains(e):c.compareDocumentPosition&&16&c.compareDocumentPosition(e)))
}:function(c,d){
if(d)for(;
d=d.parentNode;
)if(d===c)return!0;
return!1
},vb=d?function(c,d){
if(c===d)return za=!0,0;
var z=!c.compareDocumentPosition-!d.compareDocumentPosition;
return z?
z:(z=(c.ownerDocument||c)===(d.ownerDocument||d)?c.compareDocumentPosition(d):1,1&z||!M.sortDetached&&d.compareDocumentPosition(c)===z?c===J||c.ownerDocument===W&&Ga(W,c)?-1:d===J||d.ownerDocument===W&&Ga(W,d)?1:ka?sa(ka,c)-sa(ka,d):0:4&z?-1:1)
}:function(c,d){
if(c===d)return za=!0,0;
var z,e=0;
z=c.parentNode;
var j=d.parentNode,B=[c],t=[d];
if(!z||!j)return c===J?-1:d===J?1:z?-1:j?1:ka?sa(ka,c)-sa(ka,d):0;
if(z===j)return Yb(c,d);
for(z=c;
z=z.parentNode;
)B.unshift(z);
for(z=d;
z=z.parentNode;
)t.unshift(z);

for(;
B[e]===t[e];
)e++;
return e?Yb(B[e],t[e]):B[e]===W?-1:t[e]===W?1:0
},J):J
};
F.matches=function(c,d){
return F(c,null,null,d)
};
F.matchesSelector=function(c,d){
if((c.ownerDocument||c)!==J&&ia(c),d=d.replace(dd,"='$1']"),M.matchesSelector&&X&&!Sa[d+" "]&&(!ta||!ta.test(d))&&(!O||!O.test(d)))try{
var e=Za.call(c,d);
if(e||M.disconnectedMatch||c.document&&11!==c.document.nodeType)return e
}catch(j){

}return 0<F(d,J,null,[c]).length
};
F.contains=function(c,d){
return(c.ownerDocument||c)!==J&&ia(c),Ga(c,d)
};
F.attr=
function(c,d){
(c.ownerDocument||c)!==J&&ia(c);
var e=D.attrHandle[d.toLowerCase()],e=e&&Yc.call(D.attrHandle,d.toLowerCase())?e(c,d,!X):void 0;
return void 0!==e?e:M.attributes||!X?c.getAttribute(d):(e=c.getAttributeNode(d))&&e.specified?e.value:null
};
F.escape=function(c){
return(c+"").replace(Vb,Wb)
};
F.error=function(c){
throw Error("Syntax error, unrecognized expression: "+c);

};
F.uniqueSort=function(c){
var d,e=[],j=0,f=0;
if(za=!M.detectDuplicates,ka=!M.sortStable&&c.slice(0),c.sort(vb),za){
for(;
d=c[f++];
)d===
c[f]&&(j=e.push(f));
for(;
j--;
)c.splice(e[j],1)
}return ka=null,c
};
Ya=F.getText=function(c){
var d,e="",j=0;
if(d=c.nodeType)if(1===d||9===d||11===d){
if("string"==typeof c.textContent)return c.textContent;
for(c=c.firstChild;
c;
c=c.nextSibling)e+=Ya(c)
}else{
if(3===d||4===d)return c.nodeValue
}else for(;
d=c[j++];
)e+=Ya(d);
return e
};
D=F.selectors={
cacheLength:50,createPseudo:aa,match:$a,attrHandle:{

},find:{

},relative:{
">":{
dir:"parentNode",first:!0
}," ":{
dir:"parentNode"
},"+":{
dir:"previousSibling",first:!0
},
"~":{
dir:"previousSibling"
}
},preFilter:{
ATTR:function(c){
return c[1]=c[1].replace(ea,fa),c[3]=(c[3]||c[4]||c[5]||"").replace(ea,fa),"~="===c[2]&&(c[3]=" "+c[3]+" "),c.slice(0,4)
},CHILD:function(c){
return c[1]=c[1].toLowerCase(),"nth"===c[1].slice(0,3)?(c[3]||F.error(c[0]),c[4]=+(c[4]?c[5]+(c[6]||1):2*("even"===c[3]||"odd"===c[3])),c[5]=+(c[7]+c[8]||"odd"===c[3])):c[3]&&F.error(c[0]),c
},PSEUDO:function(c){
var d,e=!c[6]&&c[2];
return $a.CHILD.test(c[0])?null:(c[3]?c[2]=c[4]||c[5]||"":e&&ed.test(e)&&
(d=Ha(e,!0))&&(d=e.indexOf(")",e.length-d)-e.length)&&(c[0]=c[0].slice(0,d),c[2]=e.slice(0,d)),c.slice(0,3))
}
},filter:{
TAG:function(c){
var d=c.replace(ea,fa).toLowerCase();
return"*"===c?function(){
return!0
}:function(c){
return c.nodeName&&c.nodeName.toLowerCase()===d
}
},CLASS:function(c){
var d=bc[c+" "];
return d||(d=RegExp("(^|[\\x20\\t\\r\\n\\f])"+c+"([\\x20\\t\\r\\n\\f]|$)"))&&bc(c,function(c){
return d.test("string"==typeof c.className&&c.className||"undefined"!=typeof c.getAttribute&&c.getAttribute("class")||
"")
})
},ATTR:function(c,d,e){
return function(j){
j=F.attr(j,c);
return null==j?"!="===d:!d||(j+="","="===d?j===e:"!="===d?j!==e:"^="===d?e&&0===j.indexOf(e):"*="===d?e&&-1<j.indexOf(e):"$="===d?e&&j.slice(-e.length)===e:"~="===d?-1<(" "+j.replace(ad," ")+" ").indexOf(e):"|="===d&&(j===e||j.slice(0,e.length+1)===e+"-"))
}
},CHILD:function(c,d,e,j,f){
var l="nth"!==c.slice(0,3),g="last"!==c.slice(-4),n="of-type"===d;
return 1===j&&0===f?function(c){
return!!c.parentNode
}:function(d,e,B){
var t,p,m,r,s,u;
e=l!==
g?"nextSibling":"previousSibling";
var q=d.parentNode,y=n&&d.nodeName.toLowerCase();
B=!B&&!n;
var x=!1;
if(q){
if(l){
for(;
e;
){
for(r=d;
r=r[e];
)if(n?r.nodeName.toLowerCase()===y:1===r.nodeType)return!1;
u=e="only"===c&&!u&&"nextSibling"
}return!0
}if(u=[g?q.firstChild:q.lastChild],g&&B){
r=q;
m=r[N]||(r[N]={

});
p=m[r.uniqueID]||(m[r.uniqueID]={

});
t=p[c]||[];
x=(s=t[0]===da&&t[1])&&t[2];
for(r=s&&q.childNodes[s];
r=++s&&r&&r[e]||(x=s=0)||u.pop();
)if(1===r.nodeType&&++x&&r===d){
p[c]=[da,s,x];
break
}
}else if(B&&(r=
d,m=r[N]||(r[N]={

}),p=m[r.uniqueID]||(m[r.uniqueID]={

}),t=p[c]||[],s=t[0]===da&&t[1],x=s),!1===x)for(;
(r=++s&&r&&r[e]||(x=s=0)||u.pop())&&(!(n?r.nodeName.toLowerCase()===y:1===r.nodeType)||!++x||!(B&&(m=r[N]||(r[N]={

}),p=m[r.uniqueID]||(m[r.uniqueID]={

}),p[c]=[da,x]),r===d));
);
return x-=f,x===j||0===x%j&&0<=x/j
}
}
},PSEUDO:function(c,d){
var e,j=D.pseudos[c]||D.setFilters[c.toLowerCase()]||F.error("unsupported pseudo: "+c);
return j[N]?j(d):1<j.length?(e=[c,c,"",d],D.setFilters.hasOwnProperty(c.toLowerCase())?
aa(function(c,e){
for(var z,f=j(c,d),t=f.length;
t--;
)z=sa(c,f[t]),c[z]=!(e[z]=f[t])
}):function(c){
return j(c,0,e)
}):j
}
},pseudos:{
not:aa(function(c){
var d=[],e=[],j=ub(c.replace(Ua,"$1"));
return j[N]?aa(function(c,d,e,z){
var B;
e=j(c,null,z,[]);
for(z=c.length;
z--;
)(B=e[z])&&(c[z]=!(d[z]=B))
}):function(c,z,f){
return d[0]=c,j(d,null,f,e),d[0]=null,!e.pop()
}
}),has:aa(function(c){
return function(d){
return 0<F(c,d).length
}
}),contains:aa(function(c){
return c=c.replace(ea,fa),function(d){
return-1<(d.textContent||
d.innerText||Ya(d)).indexOf(c)
}
}),lang:aa(function(c){
return fd.test(c||"")||F.error("unsupported lang: "+c),c=c.replace(ea,fa).toLowerCase(),function(d){
var e;
do if(e=X?d.lang:d.getAttribute("xml:lang")||d.getAttribute("lang"))return e=e.toLowerCase(),e===c||0===e.indexOf(c+"-");
while((d=d.parentNode)&&1===d.nodeType);
return!1
}
}),target:function(c){
var d=mb.location&&mb.location.hash;
return d&&d.slice(1)===c.id
},root:function(c){
return c===Y
},focus:function(c){
return c===J.activeElement&&(!J.hasFocus||
J.hasFocus())&&!(!c.type&&!c.href&&!~c.tabIndex)
},enabled:Zb(!1),disabled:Zb(!0),checked:function(c){
var d=c.nodeName.toLowerCase();
return"input"===d&&!!c.checked||"option"===d&&!!c.selected
},selected:function(c){
return c.parentNode&&c.parentNode.selectedIndex,!0===c.selected
},empty:function(c){
for(c=c.firstChild;
c;
c=c.nextSibling)if(6>c.nodeType)return!1;
return!0
},parent:function(c){
return!D.pseudos.empty(c)
},header:function(c){
return hd.test(c.nodeName)
},input:function(c){
return gd.test(c.nodeName)
},
button:function(c){
var d=c.nodeName.toLowerCase();
return"input"===d&&"button"===c.type||"button"===d
},text:function(c){
var d;
return"input"===c.nodeName.toLowerCase()&&"text"===c.type&&(null==(d=c.getAttribute("type"))||"text"===d.toLowerCase())
},first:ra(function(){
return[0]
}),last:ra(function(c,d){
return[d-1]
}),eq:ra(function(c,d,e){
return[0>e?e+d:e]
}),even:ra(function(c,d){
for(var e=0;
e<d;
e+=2)c.push(e);
return c
}),odd:ra(function(c,d){
for(var e=1;
e<d;
e+=2)c.push(e);
return c
}),lt:ra(function(c,d,
e){
for(d=0>e?e+d:e;
0<=--d;
)c.push(d);
return c
}),gt:ra(function(c,d,e){
for(e=0>e?e+d:e;
++e<d;
)c.push(e);
return c
})
}
};
D.pseudos.nth=D.pseudos.eq;
for(ya in{
radio:!0,checkbox:!0,file:!0,password:!0,image:!0
})D.pseudos[ya]=Uc(ya);
for(ya in{
submit:!0,reset:!0
})D.pseudos[ya]=Vc(ya);
$b.prototype=D.filters=D.pseudos;
D.setFilters=new $b;
Ha=F.tokenize=function(c,d){
var e,j,f,l,g,n,p;
if(g=cc[c+" "])return d?0:g.slice(0);
g=c;
n=[];
for(p=D.preFilter;
g;
){
e&&!(j=bd.exec(g))||(j&&(g=g.slice(j[0].length)||g),n.push(f=
[]));
e=!1;
(j=cd.exec(g))&&(e=j.shift(),f.push({
value:e,type:j[0].replace(Ua," ")
}),g=g.slice(e.length));
for(l in D.filter)!(j=$a[l].exec(g))||p[l]&&!(j=p[l](j))||(e=j.shift(),f.push({
value:e,type:l,matches:j
}),g=g.slice(e.length));
if(!e)break
}return d?g.length:g?F.error(c):cc(c,n).slice(0)
};
ha=(ub=F.compile=function(c,d){
var e,j=[],f=[],l=Sa[c+" "];
if(!l){
d||(d=Ha(c));
for(e=d.length;
e--;
)l=tb(d[e]),l[N]?j.push(l):f.push(l);
e=Sa;
var g=0<j.length,n=0<f.length,l=function(c,d,e,z,B){
var l,t,p,m=0,r="0",
s=c&&[],u=[],q=Xa,Da=c||n&&D.find.TAG("*",B),y=da+=null==q?1:Math.random()||0.1,x=Da.length;
for(B&&(Xa=d===J||d||B);
r!==x&&null!=(l=Da[r]);
r++){
if(n&&l){
t=0;
for(d||l.ownerDocument===J||(ia(l),e=!X);
p=f[t++];
)if(p(l,d||J,e)){
z.push(l);
break
}B&&(da=y)
}g&&((l=!p&&l)&&m--,c&&s.push(l))
}if(m+=r,g&&r!==m){
for(t=0;
p=j[t++];
)p(s,u,d,e);
if(c){
if(0<m)for(;
r--;
)s[r]||u[r]||(u[r]=Zc.call(z));
u=Wa(u)
}ja.apply(z,u);
B&&!c&&0<u.length&&1<m+j.length&&F.uniqueSort(z)
}return B&&(da=y,Xa=q),s
},l=g?aa(l):l,l=e(c,l);
l.selector=
c
}return l
},Xb=F.select=function(c,d,e,j){
var f,l,g,n,p,m="function"==typeof c&&c,r=!j&&Ha(c=m.selector||c);
if(e=e||[],1===r.length){
if(l=r[0]=r[0].slice(0),2<l.length&&"ID"===(g=l[0]).type&&9===d.nodeType&&X&&D.relative[l[1].type]){
if(d=(D.find.ID(g.matches[0].replace(ea,fa),d)||[])[0],!d)return e;
m&&(d=d.parentNode);
c=c.slice(l.shift().value.length)
}for(f=$a.needsContext.test(c)?0:l.length;
f--&&!(g=l[f],D.relative[n=g.type]);
)if((p=D.find[n])&&(j=p(g.matches[0].replace(ea,fa),nb.test(l[0].type)&&
ob(d.parentNode)||d))){
if(l.splice(f,1),c=j.length&&Ta(l),!c)return ja.apply(e,j),e;
break
}
}return(m||ub(c,r))(j,d,!X,e,!d||nb.test(c)&&ob(d.parentNode)||d),e
},M.sortStable=N.split("").sort(vb).join("")===N,M.detectDuplicates=!!za,ia(),M.sortDetached=ca(function(c){
return 1&c.compareDocumentPosition(J.createElement("fieldset"))
}),ca(function(c){
return c.innerHTML="<a href='#'></a>","#"===c.firstChild.getAttribute("href")
})||qb("type|href|height|width",function(c,d,e){
if(!e)return c.getAttribute(d,
"type"===d.toLowerCase()?1:2)
}),M.attributes&&ca(function(c){
return c.innerHTML="<input/>",c.firstChild.setAttribute("value",""),""===c.firstChild.getAttribute("value")
})||qb("value",function(c,d,e){
if(!e&&"input"===c.nodeName.toLowerCase())return c.defaultValue
}),ca(function(c){
return null==c.getAttribute("disabled")
})||qb("checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped",function(c,d,e){
var j;
if(!e)return!0===c[d]?d.toLowerCase():
(j=c.getAttributeNode(d))&&j.specified?j.value:null
}),F);
l.find=ha;
l.expr=ha.selectors;
l.expr[":"]=l.expr.pseudos;
l.uniqueSort=l.unique=ha.uniqueSort;
l.text=ha.getText;
l.isXMLDoc=ha.isXML;
l.contains=ha.contains;
l.escapeSelector=ha.escape;
var Aa=function(c,d,e){
for(var j=[],f=void 0!==e;
(c=c[d])&&9!==c.nodeType;
)if(1===c.nodeType){
if(f&&l(c).is(e))break;
j.push(c)
}return j
},fc=function(c,d){
for(var e=[];
c;
c=c.nextSibling)1===c.nodeType&&c!==d&&e.push(c);
return e
},gc=l.expr.match.needsContext,hc=/^<([a-z][^\/\0>:\x20\t\r\n\f]*)[\x20\t\r\n\f]*\/?>(?:<\/\1>|)$/i,
Cc=/^.[^:#\[\.,]*$/;
l.filter=function(c,d,e){
var j=d[0];
return e&&(c=":not("+c+")"),1===d.length&&1===j.nodeType?l.find.matchesSelector(j,c)?[j]:[]:l.find.matches(c,l.grep(d,function(c){
return 1===c.nodeType
}))
};
l.fn.extend({
find:function(c){
var d,e,j=this.length,f=this;
if("string"!=typeof c)return this.pushStack(l(c).filter(function(){
for(d=0;
d<j;
d++)if(l.contains(f[d],this))return!0
}));
e=this.pushStack([]);
for(d=0;
d<j;
d++)l.find(c,f[d],e);
return 1<j?l.uniqueSort(e):e
},filter:function(c){
return this.pushStack(m(this,
c||[],!1))
},not:function(c){
return this.pushStack(m(this,c||[],!0))
},is:function(c){
return!!m(this,"string"==typeof c&&gc.test(c)?l(c):c||[],!1).length
}
});
var ic,id=/^(?:\s*(<[\w\W]+>)[^>]*|#([\w-]+))$/;
(l.fn.init=function(c,d,e){
var j,f;
if(!c)return this;
if(e=e||ic,"string"==typeof c){
if(j="<"===c[0]&&">"===c[c.length-1]&&3<=c.length?[null,c,null]:id.exec(c),!j||!j[1]&&d)return!d||d.jquery?(d||e).find(c):this.constructor(d).find(c);
if(j[1]){
if(d=d instanceof l?d[0]:d,l.merge(this,l.parseHTML(j[1],
d&&d.nodeType?d.ownerDocument||d:C,!0)),hc.test(j[1])&&l.isPlainObject(d))for(j in d)l.isFunction(this[j])?this[j](d[j]):this.attr(j,d[j]);
return this
}return f=C.getElementById(j[2]),f&&(this[0]=f,this.length=1),this
}return c.nodeType?(this[0]=c,this.length=1,this):l.isFunction(c)?void 0!==e.ready?e.ready(c):c(l):l.makeArray(c,this)
}).prototype=l.fn;
ic=l(C);
var jd=/^(?:parents|prev(?:Until|All))/,kd={
children:!0,contents:!0,next:!0,prev:!0
};
l.fn.extend({
has:function(c){
var d=l(c,this),e=d.length;

return this.filter(function(){
for(var c=0;
c<e;
c++)if(l.contains(this,d[c]))return!0
})
},closest:function(c,d){
var e,j=0,f=this.length,g=[],n="string"!=typeof c&&l(c);
if(!gc.test(c))for(;
j<f;
j++)for(e=this[j];
e&&e!==d;
e=e.parentNode)if(11>e.nodeType&&(n?-1<n.index(e):1===e.nodeType&&l.find.matchesSelector(e,c))){
g.push(e);
break
}return this.pushStack(1<g.length?l.uniqueSort(g):g)
},index:function(c){
return c?"string"==typeof c?Ca.call(l(c),this[0]):Ca.call(this,c.jquery?c[0]:c):this[0]&&this[0].parentNode?
this.first().prevAll().length:-1
},add:function(c,d){
return this.pushStack(l.uniqueSort(l.merge(this.get(),l(c,d))))
},addBack:function(c){
return this.add(null==c?this.prevObject:this.prevObject.filter(c))
}
});
l.each({
parent:function(c){
return(c=c.parentNode)&&11!==c.nodeType?c:null
},parents:function(c){
return Aa(c,"parentNode")
},parentsUntil:function(c,d,e){
return Aa(c,"parentNode",e)
},next:function(c){
return q(c,"nextSibling")
},prev:function(c){
return q(c,"previousSibling")
},nextAll:function(c){
return Aa(c,
"nextSibling")
},prevAll:function(c){
return Aa(c,"previousSibling")
},nextUntil:function(c,d,e){
return Aa(c,"nextSibling",e)
},prevUntil:function(c,d,e){
return Aa(c,"previousSibling",e)
},siblings:function(c){
return fc((c.parentNode||{

}).firstChild,c)
},children:function(c){
return fc(c.firstChild)
},contents:function(c){
return g(c,"iframe")?c.contentDocument:(g(c,"template")&&(c=c.content||c),l.merge([],c.childNodes))
}
},function(c,d){
l.fn[c]=function(e,j){
var f=l.map(this,d,e);
return"Until"!==c.slice(-5)&&
(j=e),j&&"string"==typeof j&&(f=l.filter(j,f)),1<this.length&&(kd[c]||l.uniqueSort(f),jd.test(c)&&f.reverse()),this.pushStack(f)
}
});
var V=/[^\x20\t\r\n\f]+/g;
l.Callbacks=function(c){
var d;
if("string"==typeof c){
var e={

};
d=(l.each(c.match(V)||[],function(c,d){
e[d]=!0
}),e)
}else d=l.extend({

},c);
c=d;
var j,f,g,n,p=[],m=[],r=-1,s=function(){
n=n||c.once;
for(g=j=!0;
m.length;
r=-1)for(f=m.shift();
++r<p.length;
)!1===p[r].apply(f[0],f[1])&&c.stopOnFalse&&(r=p.length,f=!1);
c.memory||(f=!1);
j=!1;
n&&(p=f?[]:"")
},
u={
add:function(){
return p&&(f&&!j&&(r=p.length-1,m.push(f)),function Kc(d){
l.each(d,function(d,e){
l.isFunction(e)?c.unique&&u.has(e)||p.push(e):e&&e.length&&"string"!==l.type(e)&&Kc(e)
})
}(arguments),f&&!j&&s()),this
},remove:function(){
return l.each(arguments,function(c,d){
for(var e;
-1<(e=l.inArray(d,p,e));
)p.splice(e,1),e<=r&&r--
}),this
},has:function(c){
return c?-1<l.inArray(c,p):0<p.length
},empty:function(){
return p&&(p=[]),this
},disable:function(){
return n=m=[],p=f="",this
},disabled:function(){
return!p
},
lock:function(){
return n=m=[],f||j||(p=f=""),this
},locked:function(){
return!!n
},fireWith:function(c,d){
return n||(d=d||[],d=[c,d.slice?d.slice():d],m.push(d),j||s()),this
},fire:function(){
return u.fireWith(this,arguments),this
},fired:function(){
return!!g
}
};
return u
};
l.extend({
Deferred:function(d){
var e=[["notify","progress",l.Callbacks("memory"),l.Callbacks("memory"),2],["resolve","done",l.Callbacks("once memory"),l.Callbacks("once memory"),0,"resolved"],["reject","fail",l.Callbacks("once memory"),
l.Callbacks("once memory"),1,"rejected"]],f="pending",g={
state:function(){
return f
},always:function(){
return n.done(arguments).fail(arguments),this
},"catch":function(c){
return g.then(null,c)
},pipe:function(){
var c=arguments;
return l.Deferred(function(d){
l.each(e,function(e,j){
var z=l.isFunction(c[j[4]])&&c[j[4]];
n[j[1]](function(){
var c=z&&z.apply(this,arguments);
c&&l.isFunction(c.promise)?c.promise().progress(d.notify).done(d.resolve).fail(d.reject):d[j[0]+"With"](this,z?[c]:arguments)
})
});
c=null
}).promise()
},
then:function(d,z,f){
function g(d,e,z,f){
return function(){
var B=this,n=arguments,p=function(){
var c,p;
if(!(d<t)){
if(c=z.apply(B,n),c===e.promise())throw new TypeError("Thenable self-resolution");
p=c&&("object"==typeof c||"function"==typeof c)&&c.then;
l.isFunction(p)?f?p.call(c,g(t,e,s,f),g(t,e,j,f)):(t++,p.call(c,g(t,e,s,f),g(t,e,j,f),g(t,e,s,e.notifyWith))):(z!==s&&(B=void 0,n=[c]),(f||e.resolveWith)(B,n))
}
},m=f?p:function(){
try{
p()
}catch(c){
l.Deferred.exceptionHook&&l.Deferred.exceptionHook(c,
m.stackTrace),d+1>=t&&(z!==j&&(B=void 0,n=[c]),e.rejectWith(B,n))
}
};
d?m():(l.Deferred.getStackHook&&(m.stackTrace=l.Deferred.getStackHook()),c.setTimeout(m))
}
}var t=0;
return l.Deferred(function(c){
e[0][3].add(g(0,c,l.isFunction(f)?f:s,c.notifyWith));
e[1][3].add(g(0,c,l.isFunction(d)?d:s));
e[2][3].add(g(0,c,l.isFunction(z)?z:j))
}).promise()
},promise:function(c){
return null!=c?l.extend(c,g):g
}
},n={

};
return l.each(e,function(c,d){
var j=d[2],z=d[5];
g[d[1]]=j.add;
z&&j.add(function(){
f=z
},e[3-c][2].disable,
e[0][2].lock);
j.add(d[3].fire);
n[d[0]]=function(){
return n[d[0]+"With"](this===n?void 0:this,arguments),this
};
n[d[0]+"With"]=j.fireWith
}),g.promise(n),d&&d.call(n,n),n
},when:function(c){
var d=arguments.length,e=d,j=Array(e),f=qa.call(arguments),g=l.Deferred(),p=function(c){
return function(e){
j[c]=this;
f[c]=1<arguments.length?qa.call(arguments):e;
--d||g.resolveWith(j,f)
}
};
if(1>=d&&(n(c,g.done(p(e)).resolve,g.reject,!d),"pending"===g.state()||l.isFunction(f[e]&&f[e].then)))return g.then();
for(;
e--;
)n(f[e],
p(e),g.reject);
return g.promise()
}
});
var ld=/^(Eval|Internal|Range|Reference|Syntax|Type|URI)Error$/;
l.Deferred.exceptionHook=function(d,e){
c.console&&c.console.warn&&d&&ld.test(d.name)&&c.console.warn("jQuery.Deferred exception: "+d.message,d.stack,e)
};
l.readyException=function(d){
c.setTimeout(function(){
throw d;

})
};
var wb=l.Deferred();
l.fn.ready=function(c){
return wb.then(c)["catch"](function(c){
l.readyException(c)
}),this
};
l.extend({
isReady:!1,readyWait:1,ready:function(c){
(!0===c?--l.readyWait:
l.isReady)||(l.isReady=!0,!0!==c&&0<--l.readyWait||wb.resolveWith(C,[l]))
}
});
l.ready.then=wb.then;
"complete"===C.readyState||"loading"!==C.readyState&&!C.documentElement.doScroll?c.setTimeout(l.ready):(C.addEventListener("DOMContentLoaded",p),c.addEventListener("load",p));
var ga=function(c,d,e,j,f,g,n){
var p=0,m=c.length,r=null==e;
if("object"===l.type(e))for(p in f=!0,e)ga(c,d,p,e[p],!0,g,n);
else if(void 0!==j&&(f=!0,l.isFunction(j)||(n=!0),r&&(n?(d.call(c,j),d=null):(r=d,d=function(c,d,e){
return r.call(l(c),
e)
})),d))for(;
p<m;
p++)d(c[p],e,n?j:j.call(c[p],p,d(c[p],e)));
return f?c:r?d.call(c):m?d(c[0],e):g
},ab=function(c){
return 1===c.nodeType||9===c.nodeType||!+c.nodeType
};
r.uid=1;
r.prototype={
cache:function(c){
var d=c[this.expando];
return d||(d={

},ab(c)&&(c.nodeType?c[this.expando]=d:Object.defineProperty(c,this.expando,{
value:d,configurable:!0
}))),d
},set:function(c,d,e){
var j;
c=this.cache(c);
if("string"==typeof d)c[l.camelCase(d)]=e;
else for(j in d)c[l.camelCase(j)]=d[j];
return c
},get:function(c,d){
return void 0===
d?this.cache(c):c[this.expando]&&c[this.expando][l.camelCase(d)]
},access:function(c,d,e){
return void 0===d||d&&"string"==typeof d&&void 0===e?this.get(c,d):(this.set(c,d,e),void 0!==e?e:d)
},remove:function(c,d){
var e,j=c[this.expando];
if(void 0!==j){
if(void 0!==d){
Array.isArray(d)?d=d.map(l.camelCase):(d=l.camelCase(d),d=d in j?[d]:d.match(V)||[]);
for(e=d.length;
e--;
)delete j[d[e]]
}(void 0===d||l.isEmptyObject(j))&&(c.nodeType?c[this.expando]=void 0:delete c[this.expando])
}
},hasData:function(c){
c=
c[this.expando];
return void 0!==c&&!l.isEmptyObject(c)
}
};
var E=new r,Q=new r,Ec=/^(?:\{
[\w\W]*\
}|\[[\w\W]*\])$/,Dc=/[A-Z]/g;
l.extend({
hasData:function(c){
return Q.hasData(c)||E.hasData(c)
},data:function(c,d,e){
return Q.access(c,d,e)
},removeData:function(c,d){
Q.remove(c,d)
},_data:function(c,d,e){
return E.access(c,d,e)
},_removeData:function(c,d){
E.remove(c,d)
}
});
l.fn.extend({
data:function(c,d){
var e,j,f,g=this[0],n=g&&g.attributes;
if(void 0===c){
if(this.length&&(f=Q.get(g),1===g.nodeType&&!E.get(g,
"hasDataAttrs"))){
for(e=n.length;
e--;
)n[e]&&(j=n[e].name,0===j.indexOf("data-")&&(j=l.camelCase(j.slice(5)),u(g,j,f[j])));
E.set(g,"hasDataAttrs",!0)
}return f
}return"object"==typeof c?this.each(function(){
Q.set(this,c)
}):ga(this,function(d){
var e;
if(g&&void 0===d){
if((e=Q.get(g,c),void 0!==e)||(e=u(g,c),void 0!==e))return e
}else this.each(function(){
Q.set(this,c,d)
})
},null,d,1<arguments.length,null,!0)
},removeData:function(c){
return this.each(function(){
Q.remove(this,c)
})
}
});
l.extend({
queue:function(c,
d,e){
var j;
if(c)return d=(d||"fx")+"queue",j=E.get(c,d),e&&(!j||Array.isArray(e)?j=E.access(c,d,l.makeArray(e)):j.push(e)),j||[]
},dequeue:function(c,d){
d=d||"fx";
var e=l.queue(c,d),j=e.length,f=e.shift(),g=l._queueHooks(c,d),n=function(){
l.dequeue(c,d)
};
"inprogress"===f&&(f=e.shift(),j--);
f&&("fx"===d&&e.unshift("inprogress"),delete g.stop,f.call(c,n,g));
!j&&g&&g.empty.fire()
},_queueHooks:function(c,d){
var e=d+"queueHooks";
return E.get(c,e)||E.access(c,e,{
empty:l.Callbacks("once memory").add(function(){
E.remove(c,
[d+"queue",e])
})
})
}
});
l.fn.extend({
queue:function(c,d){
var e=2;
return"string"!=typeof c&&(d=c,c="fx",e--),arguments.length<e?l.queue(this[0],c):void 0===d?this:this.each(function(){
var e=l.queue(this,c,d);
l._queueHooks(this,c);
"fx"===c&&"inprogress"!==e[0]&&l.dequeue(this,c)
})
},dequeue:function(c){
return this.each(function(){
l.dequeue(this,c)
})
},clearQueue:function(c){
return this.queue(c||"fx",[])
},promise:function(c,d){
var e,j=1,f=l.Deferred(),g=this,n=this.length,p=function(){
--j||f.resolveWith(g,
[g])
};
"string"!=typeof c&&(d=c,c=void 0);
for(c=c||"fx";
n--;
)(e=E.get(g[n],c+"queueHooks"))&&e.empty&&(j++,e.empty.add(p));
return p(),f.promise(d)
}
});
var jc=/[+-]?(?:\d*\.|)\d+(?:[eE][+-]?\d+|)/.source,Ea=RegExp("^(?:([+-])=|)("+jc+")([a-z%]*)$","i"),ma=["Top","Right","Bottom","Left"],Ma=function(c,d){
return c=d||c,"none"===c.style.display||""===c.style.display&&l.contains(c.ownerDocument,c)&&"none"===l.css(c,"display")
},kc=function(c,d,e,j){
var f,l={

};
for(f in d)l[f]=c.style[f],c.style[f]=d[f];
e=
e.apply(c,j||[]);
for(f in d)c.style[f]=l[f];
return e
},Ab={

};
l.fn.extend({
show:function(){
return x(this,!0)
},hide:function(){
return x(this)
},toggle:function(c){
return"boolean"==typeof c?c?this.show():this.hide():this.each(function(){
Ma(this)?l(this).show():l(this).hide()
})
}
});
var lc=/^(?:checkbox|radio)$/i,Bb=/<([a-z][^\/\0>\x20\t\r\n\f]+)/i,Cb=/^$|\/(?:java|ecma)script/i,T={
option:[1,"<select multiple='multiple'>","</select>"],thead:[1,"<table>","</table>"],col:[2,"<table><colgroup>","</colgroup></table>"],
tr:[2,"<table><tbody>","</tbody></table>"],td:[3,"<table><tbody><tr>","</tr></tbody></table>"],_default:[0,"",""]
};
T.optgroup=T.option;
T.tbody=T.tfoot=T.colgroup=T.caption=T.thead;
T.th=T.td;
var Fc=/<|&#?\w+;
/,bb=C.createDocumentFragment().appendChild(C.createElement("div")),cb=C.createElement("input");
cb.setAttribute("type","radio");
cb.setAttribute("checked","checked");
cb.setAttribute("name","t");
bb.appendChild(cb);
I.checkClone=bb.cloneNode(!0).cloneNode(!0).lastChild.checked;
bb.innerHTML="<textarea>x</textarea>";

I.noCloneChecked=!!bb.cloneNode(!0).lastChild.defaultValue;
!0;
var db=C.documentElement,md=/^key/,nd=/^(?:mouse|pointer|contextmenu|drag|drop)|click/,mc=/^([^.]*)(?:\.(.+)|)/;
l.event={
global:{

},add:function(c,d,e,j,f){
var g,n,p,m,r,s,u,q,y,x;
if(r=E.get(c)){
e.handler&&(g=e,e=g.handler,f=g.selector);
f&&l.find.matchesSelector(db,f);
e.guid||(e.guid=l.guid++);
(m=r.events)||(m=r.events={

});
(n=r.handle)||(n=r.handle=function(d){
return"undefined"!=typeof l&&l.event.triggered!==d.type?l.event.dispatch.apply(c,
arguments):void 0
});
d=(d||"").match(V)||[""];
for(r=d.length;
r--;
)p=mc.exec(d[r])||[],y=x=p[1],p=(p[2]||"").split(".").sort(),y&&(u=l.event.special[y]||{

},y=(f?u.delegateType:u.bindType)||y,u=l.event.special[y]||{

},s=l.extend({
type:y,origType:x,data:j,handler:e,guid:e.guid,selector:f,needsContext:f&&l.expr.match.needsContext.test(f),namespace:p.join(".")
},g),(q=m[y])||(q=m[y]=[],q.delegateCount=0,u.setup&&!1!==u.setup.call(c,j,p,n)||c.addEventListener&&c.addEventListener(y,n)),u.add&&(u.add.call(c,
s),s.handler.guid||(s.handler.guid=e.guid)),f?q.splice(q.delegateCount++,0,s):q.push(s),l.event.global[y]=!0)
}
},remove:function(c,d,e,j,f){
var g,n,p,m,r,s,u,q,y,x,A,D=E.hasData(c)&&E.get(c);
if(D&&(m=D.events)){
d=(d||"").match(V)||[""];
for(r=d.length;
r--;
)if(p=mc.exec(d[r])||[],y=A=p[1],x=(p[2]||"").split(".").sort(),y){
u=l.event.special[y]||{

};
y=(j?u.delegateType:u.bindType)||y;
q=m[y]||[];
p=p[2]&&RegExp("(^|\\.)"+x.join("\\.(?:.*\\.|)")+"(\\.|$)");
for(n=g=q.length;
g--;
)s=q[g],!f&&A!==s.origType||
e&&e.guid!==s.guid||p&&!p.test(s.namespace)||j&&j!==s.selector&&("**"!==j||!s.selector)||(q.splice(g,1),s.selector&&q.delegateCount--,u.remove&&u.remove.call(c,s));
n&&!q.length&&(u.teardown&&!1!==u.teardown.call(c,x,D.handle)||l.removeEvent(c,y,D.handle),delete m[y])
}else for(y in m)l.event.remove(c,y+d[r],e,j,!0);
l.isEmptyObject(m)&&E.remove(c,"handle events")
}
},dispatch:function(c){
var d=l.event.fix(c),e,j,f,g,n,p,m=Array(arguments.length);
j=(E.get(this,"events")||{

})[d.type]||[];
var r=l.event.special[d.type]||
{

};
m[0]=d;
for(e=1;
e<arguments.length;
e++)m[e]=arguments[e];
if(d.delegateTarget=this,!r.preDispatch||!1!==r.preDispatch.call(this,d)){
p=l.event.handlers.call(this,d,j);
for(e=0;
(g=p[e++])&&!d.isPropagationStopped();
){
d.currentTarget=g.elem;
for(j=0;
(n=g.handlers[j++])&&!d.isImmediatePropagationStopped();
)d.rnamespace&&!d.rnamespace.test(n.namespace)||(d.handleObj=n,d.data=n.data,f=((l.event.special[n.origType]||{

}).handle||n.handler).apply(g.elem,m),void 0!==f&&!1===(d.result=f)&&(d.preventDefault(),
d.stopPropagation()))
}return r.postDispatch&&r.postDispatch.call(this,d),d.result
}
},handlers:function(c,d){
var e,j,f,g,n,p=[],m=d.delegateCount,r=c.target;
if(m&&r.nodeType&&!("click"===c.type&&1<=c.button))for(;
r!==this;
r=r.parentNode||this)if(1===r.nodeType&&("click"!==c.type||!0!==r.disabled)){
g=[];
n={

};
for(e=0;
e<m;
e++)j=d[e],f=j.selector+" ",void 0===n[f]&&(n[f]=j.needsContext?-1<l(f,this).index(r):l.find(f,this,null,[r]).length),n[f]&&g.push(j);
g.length&&p.push({
elem:r,handlers:g
})
}return r=this,
m<d.length&&p.push({
elem:r,handlers:d.slice(m)
}),p
},addProp:function(c,d){
Object.defineProperty(l.Event.prototype,c,{
enumerable:!0,configurable:!0,get:l.isFunction(d)?function(){
if(this.originalEvent)return d(this.originalEvent)
}:function(){
if(this.originalEvent)return this.originalEvent[c]
},set:function(d){
Object.defineProperty(this,c,{
enumerable:!0,configurable:!0,writable:!0,value:d
})
}
})
},fix:function(c){
return c[l.expando]?c:new l.Event(c)
},special:{
load:{
noBubble:!0
},focus:{
trigger:function(){
if(this!==
la()&&this.focus)return this.focus(),!1
},delegateType:"focusin"
},blur:{
trigger:function(){
if(this===la()&&this.blur)return this.blur(),!1
},delegateType:"focusout"
},click:{
trigger:function(){
if("checkbox"===this.type&&this.click&&g(this,"input"))return this.click(),!1
},_default:function(c){
return g(c.target,"a")
}
},beforeunload:{
postDispatch:function(c){
void 0!==c.result&&c.originalEvent&&(c.originalEvent.returnValue=c.result)
}
}
}
};
l.removeEvent=function(c,d,e){
c.removeEventListener&&c.removeEventListener(d,
e)
};
l.Event=function(c,d){
return this instanceof l.Event?(c&&c.type?(this.originalEvent=c,this.type=c.type,this.isDefaultPrevented=c.defaultPrevented||void 0===c.defaultPrevented&&!1===c.returnValue?K:U,this.target=c.target&&3===c.target.nodeType?c.target.parentNode:c.target,this.currentTarget=c.currentTarget,this.relatedTarget=c.relatedTarget):this.type=c,d&&l.extend(this,d),this.timeStamp=c&&c.timeStamp||l.now(),void(this[l.expando]=!0)):new l.Event(c,d)
};
l.Event.prototype={
constructor:l.Event,
isDefaultPrevented:U,isPropagationStopped:U,isImmediatePropagationStopped:U,isSimulated:!1,preventDefault:function(){
var c=this.originalEvent;
this.isDefaultPrevented=K;
c&&!this.isSimulated&&c.preventDefault()
},stopPropagation:function(){
var c=this.originalEvent;
this.isPropagationStopped=K;
c&&!this.isSimulated&&c.stopPropagation()
},stopImmediatePropagation:function(){
var c=this.originalEvent;
this.isImmediatePropagationStopped=K;
c&&!this.isSimulated&&c.stopImmediatePropagation();
this.stopPropagation()
}
};

l.each({
altKey:!0,bubbles:!0,cancelable:!0,changedTouches:!0,ctrlKey:!0,detail:!0,eventPhase:!0,metaKey:!0,pageX:!0,pageY:!0,shiftKey:!0,view:!0,"char":!0,charCode:!0,key:!0,keyCode:!0,button:!0,buttons:!0,clientX:!0,clientY:!0,offsetX:!0,offsetY:!0,pointerId:!0,pointerType:!0,screenX:!0,screenY:!0,targetTouches:!0,toElement:!0,touches:!0,which:function(c){
var d=c.button;
return null==c.which&&md.test(c.type)?null!=c.charCode?c.charCode:c.keyCode:!c.which&&void 0!==d&&nd.test(c.type)?1&d?1:2&d?3:4&
d?2:0:c.which
}
},l.event.addProp);
l.each({
mouseenter:"mouseover",mouseleave:"mouseout",pointerenter:"pointerover",pointerleave:"pointerout"
},function(c,d){
l.event.special[c]={
delegateType:d,bindType:d,handle:function(c){
var e,j=c.relatedTarget,f=c.handleObj;
return j&&(j===this||l.contains(this,j))||(c.type=f.origType,e=f.handler.apply(this,arguments),c.type=d),e
}
}
});
l.fn.extend({
on:function(c,d,e,j){
return P(this,c,d,e,j)
},one:function(c,d,e,j){
return P(this,c,d,e,j,1)
},off:function(c,d,e){
var j,f;

if(c&&c.preventDefault&&c.handleObj)return j=c.handleObj,l(c.delegateTarget).off(j.namespace?j.origType+"."+j.namespace:j.origType,j.selector,j.handler),this;
if("object"==typeof c){
for(f in c)this.off(f,d,c[f]);
return this
}return!1!==d&&"function"!=typeof d||(e=d,d=void 0),!1===e&&(e=U),this.each(function(){
l.event.remove(this,c,e,d)
})
}
});
var od=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([a-z][^\/\0>\x20\t\r\n\f]*)[^>]*)\/>/gi,pd=/<script|<style|<link/i,Jc=/checked\s*(?:[^=]|=\s*.checked.)/i,
Ic=/^true\/(.*)/,Lc=/^\s*<!(?:\[CDATA\[|--)|(?:\]\]|--)>\s*$/g;
l.extend({
htmlPrefilter:function(c){
return c.replace(od,"<$1></$2>")
},clone:function(c,d,e){
var j,f,g,n,p=c.cloneNode(!0),r=l.contains(c.ownerDocument,c);
if(!I.noCloneChecked&&!(1!==c.nodeType&&11!==c.nodeType||l.isXMLDoc(c))){
n=A(p);
g=A(c);
j=0;
for(f=g.length;
j<f;
j++){
var m=g[j],s=n[j],u=s.nodeName.toLowerCase();
"input"===u&&lc.test(m.type)?s.checked=m.checked:"input"!==u&&"textarea"!==u||(s.defaultValue=m.defaultValue)
}
}if(d)if(e){
g=
g||A(c);
n=n||A(p);
j=0;
for(f=g.length;
j<f;
j++)Eb(g[j],n[j])
}else Eb(c,p);
return n=A(p,"script"),0<n.length&&H(n,!r&&A(c,"script")),p
},cleanData:function(c){
for(var d,e,j,f=l.event.special,g=0;
void 0!==(e=c[g]);
g++)if(ab(e)){
if(d=e[E.expando]){
if(d.events)for(j in d.events)f[j]?l.event.remove(e,j):l.removeEvent(e,j,d.handle);
e[E.expando]=void 0
}e[Q.expando]&&(e[Q.expando]=void 0)
}
}
});
l.fn.extend({
detach:function(c){
return Gb(this,c,!0)
},remove:function(c){
return Gb(this,c)
},text:function(c){
return ga(this,
function(c){
return void 0===c?l.text(this):this.empty().each(function(){
1!==this.nodeType&&11!==this.nodeType&&9!==this.nodeType||(this.textContent=c)
})
},null,c,arguments.length)
},append:function(){
return wa(this,arguments,function(c){
(1===this.nodeType||11===this.nodeType||9===this.nodeType)&&Db(this,c).appendChild(c)
})
},prepend:function(){
return wa(this,arguments,function(c){
if(1===this.nodeType||11===this.nodeType||9===this.nodeType){
var d=Db(this,c);
d.insertBefore(c,d.firstChild)
}
})
},before:function(){
return wa(this,
arguments,function(c){
this.parentNode&&this.parentNode.insertBefore(c,this)
})
},after:function(){
return wa(this,arguments,function(c){
this.parentNode&&this.parentNode.insertBefore(c,this.nextSibling)
})
},empty:function(){
for(var c,d=0;
null!=(c=this[d]);
d++)1===c.nodeType&&(l.cleanData(A(c,!1)),c.textContent="");
return this
},clone:function(c,d){
return c=null!=c&&c,d=null==d?c:d,this.map(function(){
return l.clone(this,c,d)
})
},html:function(c){
return ga(this,function(c){
var d=this[0]||{

},e=0,j=this.length;

if(void 0===c&&1===d.nodeType)return d.innerHTML;
if("string"==typeof c&&!pd.test(c)&&!T[(Bb.exec(c)||["",""])[1].toLowerCase()]){
c=l.htmlPrefilter(c);
try{
for(;
e<j;
e++)d=this[e]||{

},1===d.nodeType&&(l.cleanData(A(d,!1)),d.innerHTML=c);
d=0
}catch(f){

}
}d&&this.empty().append(c)
},null,c,arguments.length)
},replaceWith:function(){
var c=[];
return wa(this,arguments,function(d){
var e=this.parentNode;
0>l.inArray(this,c)&&(l.cleanData(A(this)),e&&e.replaceChild(d,this))
},c)
}
});
l.each({
appendTo:"append",prependTo:"prepend",
insertBefore:"before",insertAfter:"after",replaceAll:"replaceWith"
},function(c,d){
l.fn[c]=function(c){
for(var e=[],j=l(c),f=j.length-1,g=0;
g<=f;
g++)c=g===f?this:this.clone(!0),l(j[g])[d](c),lb.apply(e,c.get());
return this.pushStack(e)
}
});
var Hb=/^margin/,gb=RegExp("^("+jc+")(?!px)[a-z%]+$","i"),Na=function(d){
var e=d.ownerDocument.defaultView;
return e&&e.opener||(e=c),e.getComputedStyle(d)
},fb=function(){
if(ba){
ba.style.cssText="box-sizing:border-box;
position:relative;
display:block;
margin:auto;
border:1px;
padding:1px;
top:1%;
width:50%";

ba.innerHTML="";
db.appendChild(eb);
var d=c.getComputedStyle(ba);
nc="1%"!==d.top;
oc="2px"===d.marginLeft;
pc="4px"===d.width;
ba.style.marginRight="50%";
qc="4px"===d.marginRight;
db.removeChild(eb);
ba=null
}
},nc,pc,qc,oc,eb=C.createElement("div"),ba=C.createElement("div");
ba.style&&(ba.style.backgroundClip="content-box",ba.cloneNode(!0).style.backgroundClip="",I.clearCloneStyle="content-box"===ba.style.backgroundClip,eb.style.cssText="border:0;
width:8px;
height:0;
top:0;
left:-9999px;
padding:0;
margin-top:1px;
position:absolute",
eb.appendChild(ba),l.extend(I,{
pixelPosition:function(){
return fb(),nc
},boxSizingReliable:function(){
return fb(),pc
},pixelMarginRight:function(){
return fb(),qc
},reliableMarginLeft:function(){
return fb(),oc
}
}));
!0;
var qd=/^(none|table(?!-c[ea]).+)/,rc=/^--/,rd={
position:"absolute",visibility:"hidden",display:"block"
},sc={
letterSpacing:"0",fontWeight:"400"
},Lb=["Webkit","Moz","ms"],Kb=C.createElement("div").style;
l.extend({
cssHooks:{
opacity:{
get:function(c,d){
if(d){
var e=Fa(c,"opacity");
return""===
e?"1":e
}
}
}
},cssNumber:{
animationIterationCount:!0,columnCount:!0,fillOpacity:!0,flexGrow:!0,flexShrink:!0,fontWeight:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,widows:!0,zIndex:!0,zoom:!0
},cssProps:{
"float":"cssFloat"
},style:function(c,d,e,j){
if(c&&3!==c.nodeType&&8!==c.nodeType&&c.style){
var f,g,n,p=l.camelCase(d),r=rc.test(d),m=c.style;
return r||(d=Jb(p)),n=l.cssHooks[d]||l.cssHooks[p],void 0===e?n&&"get"in n&&void 0!==(f=n.get(c,!1,j))?f:m[d]:(g=typeof e,"string"===g&&(f=Ea.exec(e))&&f[1]&&
(e=y(c,d,f),g="number"),null!=e&&e===e&&("number"===g&&(e+=f&&f[3]||(l.cssNumber[p]?"":"px")),I.clearCloneStyle||""!==e||0!==d.indexOf("background")||(m[d]="inherit"),n&&"set"in n&&void 0===(e=n.set(c,e,j))||(r?m.setProperty(d,e):m[d]=e)),void 0)
}
},css:function(c,d,e,j){
var f,g,n,p=l.camelCase(d);
return rc.test(d)||(d=Jb(p)),n=l.cssHooks[d]||l.cssHooks[p],n&&"get"in n&&(f=n.get(c,!0,e)),void 0===f&&(f=Fa(c,d,j)),"normal"===f&&d in sc&&(f=sc[d]),""===e||e?(g=parseFloat(f),!0===e||isFinite(g)?g||0:
f):f
}
});
l.each(["height","width"],function(c,d){
l.cssHooks[d]={
get:function(c,e,j){
if(e)return!qd.test(l.css(c,"display"))||c.getClientRects().length&&c.getBoundingClientRect().width?Ob(c,d,j):kc(c,rd,function(){
return Ob(c,d,j)
})
},set:function(c,e,j){
var f,g=j&&Na(c);
j=j&&Nb(c,d,j,"border-box"===l.css(c,"boxSizing",!1,g),g);
return j&&(f=Ea.exec(e))&&"px"!==(f[3]||"px")&&(c.style[d]=e,e=l.css(c,d)),Mb(c,e,j)
}
}
});
l.cssHooks.marginLeft=Ib(I.reliableMarginLeft,function(c,d){
if(d)return(parseFloat(Fa(c,
"marginLeft"))||c.getBoundingClientRect().left-kc(c,{
marginLeft:0
},function(){
return c.getBoundingClientRect().left
}))+"px"
});
l.each({
margin:"",padding:"",border:"Width"
},function(c,d){
l.cssHooks[c+d]={
expand:function(e){
var j=0,f={

};
for(e="string"==typeof e?e.split(" "):[e];
4>j;
j++)f[c+ma[j]+d]=e[j]||e[j-2]||e[0];
return f
}
};
Hb.test(c)||(l.cssHooks[c+d].set=Mb)
});
l.fn.extend({
css:function(c,d){
return ga(this,function(c,d,e){
var j,f={

},g=0;
if(Array.isArray(d)){
e=Na(c);
for(j=d.length;
g<j;
g++)f[d[g]]=
l.css(c,d[g],!1,e);
return f
}return void 0!==e?l.style(c,d,e):l.css(c,d)
},c,d,1<arguments.length)
}
});
l.Tween=R;
R.prototype={
constructor:R,init:function(c,d,e,j,f,g){
this.elem=c;
this.prop=e;
this.easing=f||l.easing._default;
this.options=d;
this.start=this.now=this.cur();
this.end=j;
this.unit=g||(l.cssNumber[e]?"":"px")
},cur:function(){
var c=R.propHooks[this.prop];
return c&&c.get?c.get(this):R.propHooks._default.get(this)
},run:function(c){
var d,e=R.propHooks[this.prop];
return this.options.duration?this.pos=
d=l.easing[this.easing](c,this.options.duration*c,0,1,this.options.duration):this.pos=d=c,this.now=(this.end-this.start)*d+this.start,this.options.step&&this.options.step.call(this.elem,this.now,this),e&&e.set?e.set(this):R.propHooks._default.set(this),this
}
};
R.prototype.init.prototype=R.prototype;
R.propHooks={
_default:{
get:function(c){
var d;
return 1!==c.elem.nodeType||null!=c.elem[c.prop]&&null==c.elem.style[c.prop]?c.elem[c.prop]:(d=l.css(c.elem,c.prop,""),d&&"auto"!==d?d:0)
},set:function(c){
l.fx.step[c.prop]?
l.fx.step[c.prop](c):1!==c.elem.nodeType||null==c.elem.style[l.cssProps[c.prop]]&&!l.cssHooks[c.prop]?c.elem[c.prop]=c.now:l.style(c.elem,c.prop,c.now+c.unit)
}
}
};
R.propHooks.scrollTop=R.propHooks.scrollLeft={
set:function(c){
c.elem.nodeType&&c.elem.parentNode&&(c.elem[c.prop]=c.now)
}
};
l.easing={
linear:function(c){
return c
},swing:function(c){
return 0.5-Math.cos(c*Math.PI)/2
},_default:"swing"
};
l.fx=R.prototype.init;
l.fx.step={

};
var xa,Oa,sd=/^(?:toggle|show|hide)$/,td=/queueHooks$/;
l.Animation=l.extend(Z,
{
tweeners:{
"*":[function(c,d){
var e=this.createTween(c,d);
return y(e.elem,c,Ea.exec(d),e),e
}]
},tweener:function(c,d){
l.isFunction(c)?(d=c,c=["*"]):c=c.match(V);
for(var e,j=0,f=c.length;
j<f;
j++)e=c[j],Z.tweeners[e]=Z.tweeners[e]||[],Z.tweeners[e].unshift(d)
},prefilters:[function(c,d,e){
var j,f,g,n,p,r,m,s,u="width"in d||"height"in d,q=this,y={

},A=c.style,D=c.nodeType&&Ma(c),C=E.get(c,"fxshow");
e.queue||(n=l._queueHooks(c,"fx"),null==n.unqueued&&(n.unqueued=0,p=n.empty.fire,n.empty.fire=function(){
n.unqueued||
p()
}),n.unqueued++,q.always(function(){
q.always(function(){
n.unqueued--;
l.queue(c,"fx").length||n.empty.fire()
})
}));
for(j in d)if(f=d[j],sd.test(f)){
if(delete d[j],g=g||"toggle"===f,f===(D?"hide":"show")){
if("show"!==f||!C||void 0===C[j])continue;
D=!0
}y[j]=C&&C[j]||l.style(c,j)
}if(r=!l.isEmptyObject(d),r||!l.isEmptyObject(y))for(j in u&&1===c.nodeType&&(e.overflow=[A.overflow,A.overflowX,A.overflowY],m=C&&C.display,null==m&&(m=E.get(c,"display")),s=l.css(c,"display"),"none"===s&&(m?s=m:(x([c],!0),
m=c.style.display||m,s=l.css(c,"display"),x([c]))),("inline"===s||"inline-block"===s&&null!=m)&&"none"===l.css(c,"float")&&(r||(q.done(function(){
A.display=m
}),null==m&&(s=A.display,m="none"===s?"":s)),A.display="inline-block")),e.overflow&&(A.overflow="hidden",q.always(function(){
A.overflow=e.overflow[0];
A.overflowX=e.overflow[1];
A.overflowY=e.overflow[2]
})),r=!1,y)r||(C?"hidden"in C&&(D=C.hidden):C=E.access(c,"fxshow",{
display:m
}),g&&(C.hidden=!D),D&&x([c],!0),q.done(function(){
D||x([c]);
E.remove(c,
"fxshow");
for(j in y)l.style(c,j,y[j])
})),r=Qb(D?C[j]:0,j,q),j in C||(C[j]=r.start,D&&(r.end=r.start,r.start=0))
}],prefilter:function(c,d){
d?Z.prefilters.unshift(c):Z.prefilters.push(c)
}
});
l.speed=function(c,d,e){
var j=c&&"object"==typeof c?l.extend({

},c):{
complete:e||!e&&d||l.isFunction(c)&&c,duration:c,easing:e&&d||d&&!l.isFunction(d)&&d
};
return l.fx.off?j.duration=0:"number"!=typeof j.duration&&(j.duration in l.fx.speeds?j.duration=l.fx.speeds[j.duration]:j.duration=l.fx.speeds._default),null!=
j.queue&&!0!==j.queue||(j.queue="fx"),j.old=j.complete,j.complete=function(){
l.isFunction(j.old)&&j.old.call(this);
j.queue&&l.dequeue(this,j.queue)
},j
};
l.fn.extend({
fadeTo:function(c,d,e,j){
return this.filter(Ma).css("opacity",0).show().end().animate({
opacity:d
},c,e,j)
},animate:function(c,d,e,j){
var f=l.isEmptyObject(c),g=l.speed(d,e,j);
d=function(){
var d=Z(this,l.extend({

},c),g);
(f||E.get(this,"finish"))&&d.stop(!0)
};
return d.finish=d,f||!1===g.queue?this.each(d):this.queue(g.queue,d)
},stop:function(c,
d,e){
var j=function(c){
var d=c.stop;
delete c.stop;
d(e)
};
return"string"!=typeof c&&(e=d,d=c,c=void 0),d&&!1!==c&&this.queue(c||"fx",[]),this.each(function(){
var d=!0,f=null!=c&&c+"queueHooks",g=l.timers,n=E.get(this);
if(f)n[f]&&n[f].stop&&j(n[f]);
else for(f in n)n[f]&&n[f].stop&&td.test(f)&&j(n[f]);
for(f=g.length;
f--;
)g[f].elem!==this||null!=c&&g[f].queue!==c||(g[f].anim.stop(e),d=!1,g.splice(f,1));
!d&&e||l.dequeue(this,c)
})
},finish:function(c){
return!1!==c&&(c=c||"fx"),this.each(function(){
var d,
e=E.get(this),j=e[c+"queue"];
d=e[c+"queueHooks"];
var f=l.timers,g=j?j.length:0;
e.finish=!0;
l.queue(this,c,[]);
d&&d.stop&&d.stop.call(this,!0);
for(d=f.length;
d--;
)f[d].elem===this&&f[d].queue===c&&(f[d].anim.stop(!0),f.splice(d,1));
for(d=0;
d<g;
d++)j[d]&&j[d].finish&&j[d].finish.call(this);
delete e.finish
})
}
});
l.each(["toggle","show","hide"],function(c,d){
var e=l.fn[d];
l.fn[d]=function(c,j,f){
return null==c||"boolean"==typeof c?e.apply(this,arguments):this.animate(Pa(d,!0),c,j,f)
}
});
l.each({
slideDown:Pa("show"),
slideUp:Pa("hide"),slideToggle:Pa("toggle"),fadeIn:{
opacity:"show"
},fadeOut:{
opacity:"hide"
},fadeToggle:{
opacity:"toggle"
}
},function(c,d){
l.fn[c]=function(c,e,j){
return this.animate(d,c,e,j)
}
});
l.timers=[];
l.fx.tick=function(){
var c,d=0,e=l.timers;
for(xa=l.now();
d<e.length;
d++)c=e[d],c()||e[d]!==c||e.splice(d--,1);
e.length||l.fx.stop();
xa=void 0
};
l.fx.timer=function(c){
l.timers.push(c);
l.fx.start()
};
l.fx.interval=13;
l.fx.start=function(){
Oa||(Oa=!0,hb())
};
l.fx.stop=function(){
Oa=null
};
l.fx.speeds=
{
slow:600,fast:200,_default:400
};
l.fn.delay=function(d,e){
return d=l.fx?l.fx.speeds[d]||d:d,e=e||"fx",this.queue(e,function(e,j){
var f=c.setTimeout(e,d);
j.stop=function(){
c.clearTimeout(f)
}
})
};
var Ba=C.createElement("input"),ud=C.createElement("select").appendChild(C.createElement("option"));
Ba.type="checkbox";
I.checkOn=""!==Ba.value;
I.optSelected=ud.selected;
Ba=C.createElement("input");
Ba.value="t";
Ba.type="radio";
I.radioValue="t"===Ba.value;
var tc,Ja=l.expr.attrHandle;
l.fn.extend({
attr:function(c,
d){
return ga(this,l.attr,c,d,1<arguments.length)
},removeAttr:function(c){
return this.each(function(){
l.removeAttr(this,c)
})
}
});
l.extend({
attr:function(c,d,e){
var j,f,g=c.nodeType;
if(3!==g&&8!==g&&2!==g)return"undefined"==typeof c.getAttribute?l.prop(c,d,e):(1===g&&l.isXMLDoc(c)||(f=l.attrHooks[d.toLowerCase()]||(l.expr.match.bool.test(d)?tc:void 0)),void 0!==e?null===e?void l.removeAttr(c,d):f&&"set"in f&&void 0!==(j=f.set(c,e,d))?j:(c.setAttribute(d,e+""),e):f&&"get"in f&&null!==(j=f.get(c,d))?j:
(j=l.find.attr(c,d),null==j?void 0:j))
},attrHooks:{
type:{
set:function(c,d){
if(!I.radioValue&&"radio"===d&&g(c,"input")){
var e=c.value;
return c.setAttribute("type",d),e&&(c.value=e),d
}
}
}
},removeAttr:function(c,d){
var e,j=0,f=d&&d.match(V);
if(f&&1===c.nodeType)for(;
e=f[j++];
)c.removeAttribute(e)
}
});
tc={
set:function(c,d,e){
return!1===d?l.removeAttr(c,e):c.setAttribute(e,e),e
}
};
l.each(l.expr.match.bool.source.match(/\w+/g),function(c,d){
var e=Ja[d]||l.find.attr;
Ja[d]=function(c,d,j){
var f,g,l=d.toLowerCase();

return j||(g=Ja[l],Ja[l]=f,f=null!=e(c,d,j)?l:null,Ja[l]=g),f
}
});
var vd=/^(?:input|select|textarea|button)$/i,wd=/^(?:a|area)$/i;
l.fn.extend({
prop:function(c,d){
return ga(this,l.prop,c,d,1<arguments.length)
},removeProp:function(c){
return this.each(function(){
delete this[l.propFix[c]||c]
})
}
});
l.extend({
prop:function(c,d,e){
var j,f,g=c.nodeType;
if(3!==g&&8!==g&&2!==g)return 1===g&&l.isXMLDoc(c)||(d=l.propFix[d]||d,f=l.propHooks[d]),void 0!==e?f&&"set"in f&&void 0!==(j=f.set(c,e,d))?j:c[d]=e:f&&"get"in
f&&null!==(j=f.get(c,d))?j:c[d]
},propHooks:{
tabIndex:{
get:function(c){
var d=l.find.attr(c,"tabindex");
return d?parseInt(d,10):vd.test(c.nodeName)||wd.test(c.nodeName)&&c.href?0:-1
}
}
},propFix:{
"for":"htmlFor","class":"className"
}
});
I.optSelected||(l.propHooks.selected={
get:function(c){
c=c.parentNode;
return c&&c.parentNode&&c.parentNode.selectedIndex,null
},set:function(c){
c=c.parentNode;
c&&(c.selectedIndex,c.parentNode&&c.parentNode.selectedIndex)
}
});
l.each("tabIndex readOnly maxLength cellSpacing cellPadding rowSpan colSpan useMap frameBorder contentEditable".split(" "),
function(){
l.propFix[this.toLowerCase()]=this
});
l.fn.extend({
addClass:function(c){
var d,e,j,f,g,n,p=0;
if(l.isFunction(c))return this.each(function(d){
l(this).addClass(c.call(this,d,oa(this)))
});
if("string"==typeof c&&c)for(d=c.match(V)||[];
e=this[p++];
)if(f=oa(e),j=1===e.nodeType&&" "+na(f)+" "){
for(n=0;
g=d[n++];
)0>j.indexOf(" "+g+" ")&&(j+=g+" ");
j=na(j);
f!==j&&e.setAttribute("class",j)
}return this
},removeClass:function(c){
var d,e,j,f,g,n,p=0;
if(l.isFunction(c))return this.each(function(d){
l(this).removeClass(c.call(this,
d,oa(this)))
});
if(!arguments.length)return this.attr("class","");
if("string"==typeof c&&c)for(d=c.match(V)||[];
e=this[p++];
)if(f=oa(e),j=1===e.nodeType&&" "+na(f)+" "){
for(n=0;
g=d[n++];
)for(;
-1<j.indexOf(" "+g+" ");
)j=j.replace(" "+g+" "," ");
j=na(j);
f!==j&&e.setAttribute("class",j)
}return this
},toggleClass:function(c,d){
var e=typeof c;
return"boolean"==typeof d&&"string"===e?d?this.addClass(c):this.removeClass(c):l.isFunction(c)?this.each(function(e){
l(this).toggleClass(c.call(this,e,oa(this),d),
d)
}):this.each(function(){
var d,j,f,g;
if("string"===e){
j=0;
f=l(this);
for(g=c.match(V)||[];
d=g[j++];
)f.hasClass(d)?f.removeClass(d):f.addClass(d)
}else void 0!==c&&"boolean"!==e||(d=oa(this),d&&E.set(this,"__className__",d),this.setAttribute&&this.setAttribute("class",d||!1===c?"":E.get(this,"__className__")||""))
})
},hasClass:function(c){
var d,e=0;
for(c=" "+c+" ";
d=this[e++];
)if(1===d.nodeType&&-1<(" "+na(oa(d))+" ").indexOf(c))return!0;
return!1
}
});
var xd=/\r/g;
l.fn.extend({
val:function(c){
var d,e,
j,f=this[0];
if(arguments.length)return j=l.isFunction(c),this.each(function(e){
var f;
1===this.nodeType&&(f=j?c.call(this,e,l(this).val()):c,null==f?f="":"number"==typeof f?f+="":Array.isArray(f)&&(f=l.map(f,function(c){
return null==c?"":c+""
})),d=l.valHooks[this.type]||l.valHooks[this.nodeName.toLowerCase()],d&&"set"in d&&void 0!==d.set(this,f,"value")||(this.value=f))
});
if(f)return d=l.valHooks[f.type]||l.valHooks[f.nodeName.toLowerCase()],d&&"get"in d&&void 0!==(e=d.get(f,"value"))?e:(e=f.value,
"string"==typeof e?e.replace(xd,""):null==e?"":e)
}
});
l.extend({
valHooks:{
option:{
get:function(c){
var d=l.find.attr(c,"value");
return null!=d?d:na(l.text(c))
}
},select:{
get:function(c){
var d,e,j=c.options,f=c.selectedIndex,n="select-one"===c.type,p=n?null:[],m=n?f+1:j.length;
for(e=0>f?m:n?f:0;
e<m;
e++)if(d=j[e],(d.selected||e===f)&&!d.disabled&&(!d.parentNode.disabled||!g(d.parentNode,"optgroup"))){
if(c=l(d).val(),n)return c;
p.push(c)
}return p
},set:function(c,d){
for(var e,j,f=c.options,g=l.makeArray(d),
n=f.length;
n--;
)j=f[n],(j.selected=-1<l.inArray(l.valHooks.option.get(j),g))&&(e=!0);
return e||(c.selectedIndex=-1),g
}
}
}
});
l.each(["radio","checkbox"],function(){
l.valHooks[this]={
set:function(c,d){
if(Array.isArray(d))return c.checked=-1<l.inArray(l(c).val(),d)
}
};
I.checkOn||(l.valHooks[this].get=function(c){
return null===c.getAttribute("value")?"on":c.value
})
});
var uc=/^(?:focusinfocus|focusoutblur)$/;
l.extend(l.event,{
trigger:function(d,e,j,f){
var g,n,p,m,r,s,u,q=[j||C],y=Ra.call(d,"type")?d.type:
d;
g=Ra.call(d,"namespace")?d.namespace.split("."):[];
if(n=p=j=j||C,3!==j.nodeType&&8!==j.nodeType&&!uc.test(y+l.event.triggered)&&(-1<y.indexOf(".")&&(g=y.split("."),y=g.shift(),g.sort()),r=0>y.indexOf(":")&&"on"+y,d=d[l.expando]?d:new l.Event(y,"object"==typeof d&&d),d.isTrigger=f?2:3,d.namespace=g.join("."),d.rnamespace=d.namespace?RegExp("(^|\\.)"+g.join("\\.(?:.*\\.|)")+"(\\.|$)"):null,d.result=void 0,d.target||(d.target=j),e=null==e?[d]:l.makeArray(e,[d]),u=l.event.special[y]||{

},f||!u.trigger||
!1!==u.trigger.apply(j,e))){
if(!f&&!u.noBubble&&!l.isWindow(j)){
m=u.delegateType||y;
for(uc.test(m+y)||(n=n.parentNode);
n;
n=n.parentNode)q.push(n),p=n;
p===(j.ownerDocument||C)&&q.push(p.defaultView||p.parentWindow||c)
}for(g=0;
(n=q[g++])&&!d.isPropagationStopped();
)d.type=1<g?m:u.bindType||y,(s=(E.get(n,"events")||{

})[d.type]&&E.get(n,"handle"))&&s.apply(n,e),(s=r&&n[r])&&s.apply&&ab(n)&&(d.result=s.apply(n,e),!1===d.result&&d.preventDefault());
return d.type=y,f||d.isDefaultPrevented()||u._default&&
!1!==u._default.apply(q.pop(),e)||!ab(j)||r&&l.isFunction(j[y])&&!l.isWindow(j)&&(p=j[r],p&&(j[r]=null),l.event.triggered=y,j[y](),l.event.triggered=void 0,p&&(j[r]=p)),d.result
}
},simulate:function(c,d,e){
c=l.extend(new l.Event,e,{
type:c,isSimulated:!0
});
l.event.trigger(c,null,d)
}
});
l.fn.extend({
trigger:function(c,d){
return this.each(function(){
l.event.trigger(c,d,this)
})
},triggerHandler:function(c,d){
var e=this[0];
if(e)return l.event.trigger(c,d,e,!0)
}
});
l.each("blur focus focusin focusout resize scroll click dblclick mousedown mouseup mousemove mouseover mouseout mouseenter mouseleave change select submit keydown keypress keyup contextmenu".split(" "),
function(c,d){
l.fn[d]=function(c,e){
return 0<arguments.length?this.on(d,null,c,e):this.trigger(d)
}
});
l.fn.extend({
hover:function(c,d){
return this.mouseenter(c).mouseleave(d||c)
}
});
I.focusin="onfocusin"in c;
I.focusin||l.each({
focus:"focusin",blur:"focusout"
},function(c,d){
var e=function(c){
l.event.simulate(d,c.target,l.event.fix(c))
};
l.event.special[d]={
setup:function(){
var j=this.ownerDocument||this,f=E.access(j,d);
f||j.addEventListener(c,e,!0);
E.access(j,d,(f||0)+1)
},teardown:function(){
var j=this.ownerDocument||
this,f=E.access(j,d)-1;
f?E.access(j,d,f):(j.removeEventListener(c,e,!0),E.remove(j,d))
}
}
});
var Ka=c.location,vc=l.now(),xb=/\?/;
l.parseXML=function(d){
var e;
if(!d||"string"!=typeof d)return null;
try{
e=(new c.DOMParser).parseFromString(d,"text/xml")
}catch(j){
e=void 0
}return e&&!e.getElementsByTagName("parsererror").length||l.error("Invalid XML: "+d),e
};
var Mc=/\[\]$/,wc=/\r?\n/g,yd=/^(?:submit|button|image|reset|file)$/i,zd=/^(?:input|select|textarea|keygen)/i;
l.param=function(c,d){
var e,j=[],f=function(c,
d){
var e=l.isFunction(d)?d():d;
j[j.length]=encodeURIComponent(c)+"="+encodeURIComponent(null==e?"":e)
};
if(Array.isArray(c)||c.jquery&&!l.isPlainObject(c))l.each(c,function(){
f(this.name,this.value)
});
else for(e in c)ib(e,c[e],d,f);
return j.join("&")
};
l.fn.extend({
serialize:function(){
return l.param(this.serializeArray())
},serializeArray:function(){
return this.map(function(){
var c=l.prop(this,"elements");
return c?l.makeArray(c):this
}).filter(function(){
var c=this.type;
return this.name&&!l(this).is(":disabled")&&
zd.test(this.nodeName)&&!yd.test(c)&&(this.checked||!lc.test(c))
}).map(function(c,d){
var e=l(this).val();
return null==e?null:Array.isArray(e)?l.map(e,function(c){
return{
name:d.name,value:c.replace(wc,"\r\n")
}
}):{
name:d.name,value:e.replace(wc,"\r\n")
}
}).get()
}
});
var Ad=/%20/g,Bd=/#.*$/,Cd=/([?&])_=[^&]*/,Dd=/^(.*?):[ \t]*([^\r\n]*)$/gm,Ed=/^(?:GET|HEAD)$/,Fd=/^\/\//,xc={

},jb={

},yc="*/".concat("*"),yb=C.createElement("a");
yb.href=Ka.href;
l.extend({
active:0,lastModified:{

},etag:{

},ajaxSettings:{
url:Ka.href,
type:"GET",isLocal:/^(?:about|app|app-storage|.+-extension|file|res|widget):$/.test(Ka.protocol),global:!0,processData:!0,async:!0,contentType:"application/x-www-form-urlencoded;
 charset=UTF-8",accepts:{
"*":yc,text:"text/plain",html:"text/html",xml:"application/xml, text/xml",json:"application/json, text/javascript"
},contents:{
xml:/\bxml\b/,html:/\bhtml/,json:/\bjson\b/
},responseFields:{
xml:"responseXML",text:"responseText",json:"responseJSON"
},converters:{
"* text":String,"text html":!0,"text json":JSON.parse,
"text xml":l.parseXML
},flatOptions:{
url:!0,context:!0
}
},ajaxSetup:function(c,d){
return d?kb(kb(c,l.ajaxSettings),d):kb(l.ajaxSettings,c)
},ajaxPrefilter:Rb(xc),ajaxTransport:Rb(jb),ajax:function(d,e){
function j(d,e,p,r){
var q,y,z,t,B=e;
if(!s){
s=!0;
m&&c.clearTimeout(m);
f=void 0;
n=r||"";
L.readyState=0<d?4:0;
r=200<=d&&300>d||304===d;
if(p){
z=x;
for(var va=L,C,H,G,F,N=z.contents,I=z.dataTypes;
"*"===I[0];
)I.shift(),void 0===C&&(C=z.mimeType||va.getResponseHeader("Content-Type"));
if(C)for(H in N)if(N[H]&&
N[H].test(C)){
I.unshift(H);
break
}if(I[0]in p)G=I[0];
else{
for(H in p){
if(!I[0]||z.converters[H+" "+I[0]]){
G=H;
break
}F||(F=H)
}G=G||F
}z=p=G?(G!==I[0]&&I.unshift(G),p[G]):void 0
}var M;
a:{
p=x;
C=z;
H=L;
G=r;
var S,P,O;
z={

};
va=p.dataTypes.slice();
if(va[1])for(S in p.converters)z[S.toLowerCase()]=p.converters[S];
for(F=va.shift();
F;
)if(p.responseFields[F]&&(H[p.responseFields[F]]=C),!O&&G&&p.dataFilter&&(C=p.dataFilter(C,p.dataType)),O=F,F=va.shift())if("*"===F)F=O;
else if("*"!==O&&O!==F){
if(S=z[O+" "+F]||z["* "+
F],!S)for(M in z)if(P=M.split(" "),P[1]===F&&(S=z[O+" "+P[0]]||z["* "+P[0]])){
!0===S?S=z[M]:!0!==z[M]&&(F=P[0],va.unshift(P[1]));
break
}if(!0!==S)if(S&&p["throws"])C=S(C);
else try{
C=S(C)
}catch(Q){
M={
state:"parsererror",error:S?Q:"No conversion from "+O+" to "+F
};
break a
}
}M={
state:"success",data:C
}
}z=M;
r?(x.ifModified&&(t=L.getResponseHeader("Last-Modified"),t&&(l.lastModified[g]=t),t=L.getResponseHeader("etag"),t&&(l.etag[g]=t)),204===d||"HEAD"===x.type?B="nocontent":304===d?B="notmodified":(B=z.state,
q=z.data,y=z.error,r=!y)):(y=B,!d&&B||(B="error",0>d&&(d=0)));
L.status=d;
L.statusText=(e||B)+"";
r?E.resolveWith(A,[q,B,L]):E.rejectWith(A,[L,B,y]);
L.statusCode(K);
K=void 0;
u&&D.trigger(r?"ajaxSuccess":"ajaxError",[L,x,r?q:y]);
J.fireWith(A,[L,B]);
u&&(D.trigger("ajaxComplete",[L,x]),--l.active||l.event.trigger("ajaxStop"))
}
}"object"==typeof d&&(e=d,d=void 0);
e=e||{

};
var f,g,n,p,m,r,s,u,q,y,x=l.ajaxSetup({

},e),A=x.context||x,D=x.context&&(A.nodeType||A.jquery)?l(A):l.event,E=l.Deferred(),J=l.Callbacks("once memory"),
K=x.statusCode||{

},H={

},G={

},F="canceled",L={
readyState:0,getResponseHeader:function(c){
var d;
if(s){
if(!p)for(p={

};
d=Dd.exec(n);
)p[d[1].toLowerCase()]=d[2];
d=p[c.toLowerCase()]
}return null==d?null:d
},getAllResponseHeaders:function(){
return s?n:null
},setRequestHeader:function(c,d){
return null==s&&(c=G[c.toLowerCase()]=G[c.toLowerCase()]||c,H[c]=d),this
},overrideMimeType:function(c){
return null==s&&(x.mimeType=c),this
},statusCode:function(c){
var d;
if(c)if(s)L.always(c[L.status]);
else for(d in c)K[d]=
[K[d],c[d]];
return this
},abort:function(c){
c=c||F;
return f&&f.abort(c),j(0,c),this
}
};
if(E.promise(L),x.url=((d||x.url||Ka.href)+"").replace(Fd,Ka.protocol+"//"),x.type=e.method||e.type||x.method||x.type,x.dataTypes=(x.dataType||"*").toLowerCase().match(V)||[""],null==x.crossDomain){
r=C.createElement("a");
try{
r.href=x.url,r.href=r.href,x.crossDomain=yb.protocol+"//"+yb.host!=r.protocol+"//"+r.host
}catch(I){
x.crossDomain=!0
}
}if(x.data&&x.processData&&"string"!=typeof x.data&&(x.data=l.param(x.data,
x.traditional)),Sb(xc,x,e,L),s)return L;
(u=l.event&&x.global)&&0===l.active++&&l.event.trigger("ajaxStart");
x.type=x.type.toUpperCase();
x.hasContent=!Ed.test(x.type);
g=x.url.replace(Bd,"");
x.hasContent?x.data&&x.processData&&0===(x.contentType||"").indexOf("application/x-www-form-urlencoded")&&(x.data=x.data.replace(Ad,"+")):(y=x.url.slice(g.length),x.data&&(g+=(xb.test(g)?"&":"?")+x.data,delete x.data),!1===x.cache&&(g=g.replace(Cd,"$1"),y=(xb.test(g)?"&":"?")+"_="+vc++ +y),x.url=g+y);
x.ifModified&&
(l.lastModified[g]&&L.setRequestHeader("If-Modified-Since",l.lastModified[g]),l.etag[g]&&L.setRequestHeader("If-None-Match",l.etag[g]));
(x.data&&x.hasContent&&!1!==x.contentType||e.contentType)&&L.setRequestHeader("Content-Type",x.contentType);
L.setRequestHeader("Accept",x.dataTypes[0]&&x.accepts[x.dataTypes[0]]?x.accepts[x.dataTypes[0]]+("*"!==x.dataTypes[0]?", "+yc+";
 q=0.01":""):x.accepts["*"]);
for(q in x.headers)L.setRequestHeader(q,x.headers[q]);
if(x.beforeSend&&(!1===x.beforeSend.call(A,L,x)||
s))return L.abort();
if(F="abort",J.add(x.complete),L.done(x.success),L.fail(x.error),f=Sb(jb,x,e,L)){
if(L.readyState=1,u&&D.trigger("ajaxSend",[L,x]),s)return L;
x.async&&0<x.timeout&&(m=c.setTimeout(function(){
L.abort("timeout")
},x.timeout));
try{
s=!1,f.send(H,j)
}catch(N){
if(s)throw N;
j(-1,N)
}
}else j(-1,"No Transport");
return L
},getJSON:function(c,d,e){
return l.get(c,d,e,"json")
},getScript:function(c,d){
return l.get(c,void 0,d,"script")
}
});
l.each(["get","post"],function(c,d){
l[d]=function(c,e,j,f){
return l.isFunction(e)&&
(f=f||j,j=e,e=void 0),l.ajax(l.extend({
url:c,type:d,dataType:f,data:e,success:j
},l.isPlainObject(c)&&c))
}
});
l._evalUrl=function(c){
return l.ajax({
url:c,type:"GET",dataType:"script",cache:!0,async:!1,global:!1,"throws":!0
})
};
l.fn.extend({
wrapAll:function(c){
var d;
return this[0]&&(l.isFunction(c)&&(c=c.call(this[0])),d=l(c,this[0].ownerDocument).eq(0).clone(!0),this[0].parentNode&&d.insertBefore(this[0]),d.map(function(){
for(var c=this;
c.firstElementChild;
)c=c.firstElementChild;
return c
}).append(this)),
this
},wrapInner:function(c){
return l.isFunction(c)?this.each(function(d){
l(this).wrapInner(c.call(this,d))
}):this.each(function(){
var d=l(this),e=d.contents();
e.length?e.wrapAll(c):d.append(c)
})
},wrap:function(c){
var d=l.isFunction(c);
return this.each(function(e){
l(this).wrapAll(d?c.call(this,e):c)
})
},unwrap:function(c){
return this.parent(c).not("body").each(function(){
l(this).replaceWith(this.childNodes)
}),this
}
});
l.expr.pseudos.hidden=function(c){
return!l.expr.pseudos.visible(c)
};
l.expr.pseudos.visible=
function(c){
return!(!c.offsetWidth&&!c.offsetHeight&&!c.getClientRects().length)
};
l.ajaxSettings.xhr=function(){
try{
return new c.XMLHttpRequest
}catch(d){

}
};
var Gd={
"0":200,1223:204
},La=l.ajaxSettings.xhr();
I.cors=!!La&&"withCredentials"in La;
I.ajax=La=!!La;
l.ajaxTransport(function(d){
var e,j;
if(I.cors||La&&!d.crossDomain)return{
send:function(f,g){
var l,n=d.xhr();
if(n.open(d.type,d.url,d.async,d.username,d.password),d.xhrFields)for(l in d.xhrFields)n[l]=d.xhrFields[l];
d.mimeType&&n.overrideMimeType&&
n.overrideMimeType(d.mimeType);
d.crossDomain||f["X-Requested-With"]||(f["X-Requested-With"]="XMLHttpRequest");
for(l in f)n.setRequestHeader(l,f[l]);
e=function(c){
return function(){
e&&(e=j=n.onload=n.onerror=n.onabort=n.onreadystatechange=null,"abort"===c?n.abort():"error"===c?"number"!=typeof n.status?g(0,"error"):g(n.status,n.statusText):g(Gd[n.status]||n.status,n.statusText,"text"!==(n.responseType||"text")||"string"!=typeof n.responseText?{
binary:n.response
}:{
text:n.responseText
},n.getAllResponseHeaders()))
}
};

n.onload=e();
j=n.onerror=e("error");
void 0!==n.onabort?n.onabort=j:n.onreadystatechange=function(){
4===n.readyState&&c.setTimeout(function(){
e&&j()
})
};
e=e("abort");
try{
n.send(d.hasContent&&d.data||null)
}catch(p){
if(e)throw p;

}
},abort:function(){
e&&e()
}
}
});
l.ajaxPrefilter(function(c){
c.crossDomain&&(c.contents.script=!1)
});
l.ajaxSetup({
accepts:{
script:"text/javascript, application/javascript, application/ecmascript, application/x-ecmascript"
},contents:{
script:/\b(?:java|ecma)script\b/
},converters:{
"text script":function(c){
return l.globalEval(c),
c
}
}
});
l.ajaxPrefilter("script",function(c){
void 0===c.cache&&(c.cache=!1);
c.crossDomain&&(c.type="GET")
});
l.ajaxTransport("script",function(c){
if(c.crossDomain){
var d,e;
return{
send:function(j,f){
d=l("<script>").prop({
charset:c.scriptCharset,src:c.url
}).on("load error",e=function(c){
d.remove();
e=null;
c&&f("error"===c.type?404:200,c.type)
});
C.head.appendChild(d[0])
},abort:function(){
e&&e()
}
}
}
});
var zc=[],zb=/(=)\?(?=&|$)|\?\?/;
l.ajaxSetup({
jsonp:"callback",jsonpCallback:function(){
var c=zc.pop()||l.expando+
"_"+vc++;
return this[c]=!0,c
}
});
l.ajaxPrefilter("json jsonp",function(d,e,j){
var f,g,n,p=!1!==d.jsonp&&(zb.test(d.url)?"url":"string"==typeof d.data&&0===(d.contentType||"").indexOf("application/x-www-form-urlencoded")&&zb.test(d.data)&&"data");
if(p||"jsonp"===d.dataTypes[0])return f=d.jsonpCallback=l.isFunction(d.jsonpCallback)?d.jsonpCallback():d.jsonpCallback,p?d[p]=d[p].replace(zb,"$1"+f):!1!==d.jsonp&&(d.url+=(xb.test(d.url)?"&":"?")+d.jsonp+"="+f),d.converters["script json"]=function(){
return n||
l.error(f+" was not called"),n[0]
},d.dataTypes[0]="json",g=c[f],c[f]=function(){
n=arguments
},j.always(function(){
void 0===g?l(c).removeProp(f):c[f]=g;
d[f]&&(d.jsonpCallback=e.jsonpCallback,zc.push(f));
n&&l.isFunction(g)&&g(n[0]);
n=g=void 0
}),"script"
});
var Hd=I,Ac,Bc=C.implementation.createHTMLDocument("").body;
Ac=(Bc.innerHTML="<form></form><form></form>",2===Bc.childNodes.length);
Hd.createHTMLDocument=Ac;
l.parseHTML=function(c,d,e){
if("string"!=typeof c)return[];
"boolean"==typeof d&&(e=d,d=!1);

var j,f,g;
return d||(I.createHTMLDocument?(d=C.implementation.createHTMLDocument(""),j=d.createElement("base"),j.href=C.location.href,d.head.appendChild(j)):d=C),f=hc.exec(c),g=!e&&[],f?[d.createElement(f[1])]:(f=G([c],d,g),g&&g.length&&l(g).remove(),l.merge([],f.childNodes))
};
l.fn.load=function(c,d,e){
var j,f,g,n=this,p=c.indexOf(" ");
return-1<p&&(j=na(c.slice(p)),c=c.slice(0,p)),l.isFunction(d)?(e=d,d=void 0):d&&"object"==typeof d&&(f="POST"),0<n.length&&l.ajax({
url:c,type:f||"GET",dataType:"html",
data:d
}).done(function(c){
g=arguments;
n.html(j?l("<div>").append(l.parseHTML(c)).find(j):c)
}).always(e&&function(c,d){
n.each(function(){
e.apply(this,g||[c.responseText,d,c])
})
}),this
};
l.each("ajaxStart ajaxStop ajaxComplete ajaxError ajaxSuccess ajaxSend".split(" "),function(c,d){
l.fn[d]=function(c){
return this.on(d,c)
}
});
l.expr.pseudos.animated=function(c){
return l.grep(l.timers,function(d){
return c===d.elem
}).length
};
l.offset={
setOffset:function(c,d,e){
var j,f,g,n,p,r,m=l.css(c,"position"),s=l(c),
u={

};
"static"===m&&(c.style.position="relative");
p=s.offset();
g=l.css(c,"top");
r=l.css(c,"left");
("absolute"===m||"fixed"===m)&&-1<(g+r).indexOf("auto")?(j=s.position(),n=j.top,f=j.left):(n=parseFloat(g)||0,f=parseFloat(r)||0);
l.isFunction(d)&&(d=d.call(c,e,l.extend({

},p)));
null!=d.top&&(u.top=d.top-p.top+n);
null!=d.left&&(u.left=d.left-p.left+f);
"using"in d?d.using.call(c,u):s.css(u)
}
};
l.fn.extend({
offset:function(c){
if(arguments.length)return void 0===c?this:this.each(function(d){
l.offset.setOffset(this,
c,d)
});
var d,e,j,f,g=this[0];
if(g)return g.getClientRects().length?(j=g.getBoundingClientRect(),d=g.ownerDocument,e=d.documentElement,f=d.defaultView,{
top:j.top+f.pageYOffset-e.clientTop,left:j.left+f.pageXOffset-e.clientLeft
}):{
top:0,left:0
}
},position:function(){
if(this[0]){
var c,d,e=this[0],j={
top:0,left:0
};
return"fixed"===l.css(e,"position")?d=e.getBoundingClientRect():(c=this.offsetParent(),d=this.offset(),g(c[0],"html")||(j=c.offset()),j={
top:j.top+l.css(c[0],"borderTopWidth",!0),left:j.left+
l.css(c[0],"borderLeftWidth",!0)
}),{
top:d.top-j.top-l.css(e,"marginTop",!0),left:d.left-j.left-l.css(e,"marginLeft",!0)
}
}
},offsetParent:function(){
return this.map(function(){
for(var c=this.offsetParent;
c&&"static"===l.css(c,"position");
)c=c.offsetParent;
return c||db
})
}
});
l.each({
scrollLeft:"pageXOffset",scrollTop:"pageYOffset"
},function(c,d){
var e="pageYOffset"===d;
l.fn[c]=function(j){
return ga(this,function(c,j,f){
var g;
return l.isWindow(c)?g=c:9===c.nodeType&&(g=c.defaultView),void 0===f?g?g[d]:
c[j]:void(g?g.scrollTo(e?g.pageXOffset:f,e?f:g.pageYOffset):c[j]=f)
},c,j,arguments.length)
}
});
l.each(["top","left"],function(c,d){
l.cssHooks[d]=Ib(I.pixelPosition,function(c,e){
if(e)return e=Fa(c,d),gb.test(e)?l(c).position()[d]+"px":e
})
});
l.each({
Height:"height",Width:"width"
},function(c,d){
l.each({
padding:"inner"+c,content:d,"":"outer"+c
},function(e,j){
l.fn[j]=function(f,g){
var n=arguments.length&&(e||"boolean"!=typeof f),p=e||(!0===f||!0===g?"margin":"border");
return ga(this,function(d,e,f){
var g;

return l.isWindow(d)?0===j.indexOf("outer")?d["inner"+c]:d.document.documentElement["client"+c]:9===d.nodeType?(g=d.documentElement,Math.max(d.body["scroll"+c],g["scroll"+c],d.body["offset"+c],g["offset"+c],g["client"+c])):void 0===f?l.css(d,e,p):l.style(d,e,f,p)
},d,n?f:void 0,n)
}
})
});
l.fn.extend({
bind:function(c,d,e){
return this.on(c,null,d,e)
},unbind:function(c,d){
return this.off(c,null,d)
},delegate:function(c,d,e,j){
return this.on(d,c,e,j)
},undelegate:function(c,d,e){
return 1===arguments.length?
this.off(c,"**"):this.off(d,c||"**",e)
}
});
l.holdReady=function(c){
c?l.readyWait++:l.ready(!0)
};
l.isArray=Array.isArray;
l.parseJSON=JSON.parse;
l.nodeName=g;
"function"==typeof define&&define.amd&&define("jquery",[],function(){
return l
});
var Id=c.jQuery,Jd=c.$;
return l.noConflict=function(d){
return c.$===l&&(c.$=Jd),d&&c.jQuery===l&&(c.jQuery=Id),l
},d||(c.jQuery=c.$=l),l
});

function getInternetExplorerVersion(){
var c=-1;
"Microsoft Internet Explorer"==navigator.appName&&null!=/MSIE ([0-9]{
1,
}[.0-9]{
0,
})/.exec(navigator.userAgent)&&(c=parseFloat(RegExp.$1));
return c
}var ie=getInternetExplorerVersion();
function getQueryVariable(c){
for(var d=window.location.search.substring(1).split("&"),e=0;
e<d.length;
e++){
var f=d[e].split("=");
if(decodeURIComponent(f[0])==c)return decodeURIComponent(f[1])
}
}this.jukebox={

};

jukebox.Player=function(c,d){
this.id=++jukebox.__jukeboxId;
this.origin=d||null;
this.settings={

};
for(var e in this.defaults)this.settings[e]=this.defaults[e];
if("[object Object]"===Object.prototype.toString.call(c))for(var f in c)this.settings[f]=c[f];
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
var c=this,d=this.settings,e={

},f;
jukebox.Manager&&void 0!==jukebox.Manager.features&&(e=jukebox.Manager.features);
if(!0===e.html5audio){
this.context=new Audio;
this.context.src=this.resource;
if(null===this.origin){
var g=function(d){
c.__addToManager(d)
};

this.context.addEventListener("canplaythrough",g,!0);
window.setTimeout(function(){
c.context.removeEventListener("canplaythrough",g,!0);
g("timeout")
},d.timeout)
}this.context.autobuffer=!0;
this.context.preload=!0;
for(f in this.HTML5API)this[f]=this.HTML5API[f];
1<e.channels?!0===d.autoplay?this.context.autoplay=!0:void 0!==d.spritemap[d.autoplay]&&this.play(d.autoplay):1===e.channels&&void 0!==d.spritemap[d.autoplay]&&(this.backgroundMusic=d.spritemap[d.autoplay],this.backgroundMusic.started=Date.now?
Date.now():+new Date,this.play(d.autoplay));
1==e.channels&&!0!==d.canPlayBackground&&(window.addEventListener("pagehide",function(){
null!==c.isPlaying&&(c.pause(),c.__wasAutoPaused=!0)
}),window.addEventListener("pageshow",function(){
c.__wasAutoPaused&&(c.resume(),delete c._wasAutoPaused)
}))
}else if(!0===e.flashaudio){
for(f in this.FLASHAPI)this[f]=this.FLASHAPI[f];
e=["id=jukebox-flashstream-"+this.id,"autoplay="+d.autoplay,"file="+window.encodeURIComponent(this.resource)];
this.__initFlashContext(e);

!0===d.autoplay?this.play(0):d.spritemap[d.autoplay]&&this.play(d.autoplay)
}else throw"Your Browser does not support Flash Audio or HTML5 Audio.";

},__initFlashContext:function(c){
var d,e=this.settings.flashMediaElement,f,g={
flashvars:c.join("&"),quality:"high",bgcolor:"#000000",wmode:"transparent",allowscriptaccess:"always",allowfullscreen:"true"
};
if(navigator.userAgent.match(/MSIE/)){
d=document.createElement("div");
document.getElementsByTagName("body")[0].appendChild(d);
var m=document.createElement("object");

m.id="jukebox-flashstream-"+this.id;
m.setAttribute("type","application/x-shockwave-flash");
m.setAttribute("classid","clsid:d27cdb6e-ae6d-11cf-96b8-444553540000");
m.setAttribute("width","0");
m.setAttribute("height","0");
g.movie=e+"?x="+(Date.now?Date.now():+new Date);
g.flashvars=c.join("&amp;
");
for(f in g)c=document.createElement("param"),c.setAttribute("name",f),c.setAttribute("value",g[f]),m.appendChild(c);
d.outerHTML=m.outerHTML;
this.context=document.getElementById("jukebox-flashstream-"+this.id)
}else{
d=
document.createElement("embed");
d.id="jukebox-flashstream-"+this.id;
d.setAttribute("type","application/x-shockwave-flash");
d.setAttribute("width","100");
d.setAttribute("height","100");
g.play=!1;
g.loop=!1;
g.src=e+"?x="+(Date.now?Date.now():+new Date);
for(f in g)d.setAttribute(f,g[f]);
document.getElementsByTagName("body")[0].appendChild(d);
this.context=d
}
},backgroundHackForiOS:function(){
if(void 0!==this.backgroundMusic){
var c=Date.now?Date.now():+new Date;
void 0===this.backgroundMusic.started?(this.backgroundMusic.started=
c,this.setCurrentTime(this.backgroundMusic.start)):(this.backgroundMusic.lastPointer=(c-this.backgroundMusic.started)/1E3%(this.backgroundMusic.end-this.backgroundMusic.start)+this.backgroundMusic.start,this.play(this.backgroundMusic.lastPointer))
}
},play:function(c,d){
if(null!==this.isPlaying&&!0!==d)void 0!==jukebox.Manager&&jukebox.Manager.addToQueue(c,this.id);
else{
var e=this.settings.spritemap,f;
if(void 0!==e[c])f=e[c].start;
else if("number"===typeof c){
f=c;
for(var g in e)if(f>=e[g].start&&f<=
e[g].end){
c=g;
break
}
}void 0!==f&&"[object Object]"===Object.prototype.toString.call(e[c])&&(this.isPlaying=this.settings.spritemap[c],this.context.play&&this.context.play(),this.wasReady=this.setCurrentTime(f))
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
},resume:function(c){
c="number"===
typeof c?c:this.__lastPosition;
if(null!==c)return this.play(c),this.__lastPosition=null,!0;
this.context.play();
return!1
},HTML5API:{
getVolume:function(){
return this.context.volume||1
},setVolume:function(c){
this.context.volume=c;
return 1E-4>Math.abs(this.context.volume-c)?!0:!1
},getCurrentTime:function(){
return this.context.currentTime||0
},setCurrentTime:function(c){
try{
return this.context.currentTime=c,!0
}catch(d){
return!1
}
}
},FLASHAPI:{
getVolume:function(){
return this.context&&"function"===typeof this.context.getVolume?
this.context.getVolume():1
},setVolume:function(c){
return this.context&&"function"===typeof this.context.setVolume?(this.context.setVolume(c),!0):!1
},getCurrentTime:function(){
return this.context&&"function"===typeof this.context.getCurrentTime?this.context.getCurrentTime():0
},setCurrentTime:function(c){
return this.context&&"function"===typeof this.context.setCurrentTime?this.context.setCurrentTime(c):!1
}
}
};

if(void 0===this.jukebox)throw"jukebox.Manager requires jukebox.Player (Player.js) to run properly.";

jukebox.Manager=function(c){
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
for(var d in this.defaults)this.settings[d]=this.defaults[d];
if("[object Object]"===Object.prototype.toString.call(c))for(var e in c)this.settings[e]=c[e];
this.__detectFeatures();
jukebox.Manager.__initialized=!1===this.settings.useGameLoop?window.setInterval(function(){
jukebox.Manager.loop()
},20):!0
};

jukebox.Manager.prototype={
defaults:{
useFlash:!1,useGameLoop:!1
},__detectFeatures:function(){
var c=window.Audio&&new Audio;
if(c&&c.canPlayType&&!1===this.settings.useFlash){
for(var d=[{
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
e,f,g=0,m=d.length;
g<m;
g++)if(f=d[g].e,d[g].m.length&&"object"===typeof d[g].m)for(var q=0,s=d[g].m.length;
q<s;
q++)if(e=d[g].m[q],""!==c.canPlayType(e)){
this.codecs[f]=e;
break
}else this.codecs[f]||(this.codecs[f]=!1);
this.features.html5audio=!(!this.codecs.mp3&&!this.codecs.ogg&&!this.codecs.webm&&!this.codecs.wav);
this.features.channels=8;
c.volume=0.1337;
this.features.volume=!!(1E-4>Math.abs(c.volume-0.1337));
navigator.userAgent.match(/iPhone|iPod|iPad/i)&&(this.features.channels=1)
}this.features.flashaudio=
!!navigator.mimeTypes["application/x-shockwave-flash"]||!!navigator.plugins["Shockwave Flash"]||!1;
if(window.ActiveXObject)try{
new ActiveXObject("ShockwaveFlash.ShockwaveFlash.10"),this.features.flashaudio=!0
}catch(j){

}!0===this.settings.useFlash&&(this.features.flashaudio=!0);
!0===this.features.flashaudio&&!this.features.html5audio&&(this.codecs.mp3="audio/mp3",this.codecs.mpga="audio/mpeg",this.codecs.mp4="audio/mp4",this.codecs.m4a="audio/mp4",this.codecs["3gp"]="audio/3gpp",this.codecs.amr="audio/amr",
this.features.volume=!0,this.features.channels=1)
},__getPlayerById:function(c){
return this.__players&&void 0!==this.__players[c]?this.__players[c]:null
},__getClone:function(c,d){
for(var e in this.__clones){
var f=this.__clones[e];
if(null===f.isPlaying&&f.origin===c)return f
}if("[object Object]"===Object.prototype.toString.call(d)){
e={

};
for(var g in d)e[g]=d[g];
e.autoplay=!1;
g=new jukebox.Player(e,c);
g.isClone=!0;
g.wasReady=!1;
return this.__clones[g.id]=g
}return null
},loop:function(){
if(0!==this.__playersLength)if(this.__queue.length&&
this.__playersLength<this.features.channels){
var c=this.__queue[0],d=this.__getPlayerById(c.origin);
if(null!==d){
var e=this.__getClone(c.origin,d.settings);
null!==e&&(!0===this.features.volume&&(d=this.__players[c.origin])&&e.setVolume(d.getVolume()),this.add(e),e.play(c.pointer,!0))
}this.__queue.splice(0,1)
}else for(e in this.__queue.length&&1===this.features.channels&&(c=this.__queue[0],d=this.__getPlayerById(c.origin),null!==d&&d.play(c.pointer,!0),this.__queue.splice(0,1)),this.__players)c=this.__players[e],
d=c.getCurrentTime()||0,c.isPlaying&&!1===c.wasReady?c.wasReady=c.setCurrentTime(c.isPlaying.start):c.isPlaying&&!0===c.wasReady?d>c.isPlaying.end&&(!0===c.isPlaying.loop?c.play(c.isPlaying.start,!0):c.stop()):c.isClone&&null===c.isPlaying?this.remove(c):void 0!==c.backgroundMusic&&null===c.isPlaying&&d>c.backgroundMusic.end&&c.backgroundHackForiOS()
},getPlayableResource:function(c){
"[object Array]"!==Object.prototype.toString.call(c)&&(c=[c]);
for(var d=0,e=c.length;
d<e;
d++){
var f=c[d],g=f.match(/\.([^\.]*)$/)[1];

if(g&&this.codecs[g])return f
}return null
},add:function(c){
return c instanceof jukebox.Player&&void 0===this.__players[c.id]?(this.__playersLength++,this.__players[c.id]=c,!0):!1
},remove:function(c){
return c instanceof jukebox.Player&&void 0!==this.__players[c.id]?(this.__playersLength--,delete this.__players[c.id],!0):!1
},addToQueue:function(c,d){
return("string"===typeof c||"number"===typeof c)&&void 0!==this.__players[d]?(this.__queue.push({
pointer:c,origin:d
}),!0):!1
}
};

(function(){
var c=function(){
this.init()
};
c.prototype={
init:function(){
var c=this||d;
c._codecs={

};
c._howls=[];
c._muted=!1;
c._volume=1;
c._canPlayEvent="canplaythrough";
c._navigator="undefined"!==typeof window&&window.navigator?window.navigator:null;
c.masterGain=null;
c.noAudio=!1;
c.usingWebAudio=!0;
c.autoSuspend=!0;
c.ctx=null;
c.mobileAutoEnable=!0;
c._setup();
return c
},volume:function(c){
var e=this||d;
c=parseFloat(c);
e.ctx||s();
if("undefined"!==typeof c&&0<=c&&1>=c){
e._volume=c;
if(e._muted)return e;

e.usingWebAudio&&(e.masterGain.gain.value=c);
for(var f=0;
f<e._howls.length;
f++)if(!e._howls[f]._webAudio)for(var g=e._howls[f]._getSoundIds(),m=0;
m<g.length;
m++){
var q=e._howls[f]._soundById(g[m]);
q&&q._node&&(q._node.volume=q._volume*c)
}return e
}return e._volume
},mute:function(c){
var e=this||d;
e.ctx||s();
e._muted=c;
e.usingWebAudio&&(e.masterGain.gain.value=c?0:e._volume);
for(var f=0;
f<e._howls.length;
f++)if(!e._howls[f]._webAudio)for(var g=e._howls[f]._getSoundIds(),m=0;
m<g.length;
m++){
var q=e._howls[f]._soundById(g[m]);

q&&q._node&&(q._node.muted=c?!0:q._muted)
}return e
},unload:function(){
for(var c=this||d,e=c._howls.length-1;
0<=e;
e--)c._howls[e].unload();
c.usingWebAudio&&c.ctx&&"undefined"!==typeof c.ctx.close&&(c.ctx.close(),c.ctx=null,s());
return c
},codecs:function(c){
return(this||d)._codecs[c.replace(/^x-/,"")]
},_setup:function(){
var c=this||d;
c.state=c.ctx?c.ctx.state||"running":"running";
c._autoSuspend();
if(!c.usingWebAudio)if("undefined"!==typeof Audio)try{
var e=new Audio;
"undefined"===typeof e.oncanplaythrough&&
(c._canPlayEvent="canplay")
}catch(f){
c.noAudio=!0
}else c.noAudio=!0;
try{
e=new Audio,e.muted&&(c.noAudio=!0)
}catch(g){

}c.noAudio||c._setupCodecs();
return c
},_setupCodecs:function(){
var c=this||d,e=null;
try{
e="undefined"!==typeof Audio?new Audio:null
}catch(f){
return c
}if(!e||"function"!==typeof e.canPlayType)return c;
var g=e.canPlayType("audio/mpeg;
").replace(/^no$/,""),m=c._navigator&&c._navigator.userAgent.match(/OPR\/([0-6].)/g),m=m&&33>parseInt(m[0].split("/")[1],10);
c._codecs={
mp3:!(m||!g&&!e.canPlayType("audio/mp3;
").replace(/^no$/,
"")),mpeg:!!g,opus:!!e.canPlayType('audio/ogg;
 codecs="opus"').replace(/^no$/,""),ogg:!!e.canPlayType('audio/ogg;
 codecs="vorbis"').replace(/^no$/,""),oga:!!e.canPlayType('audio/ogg;
 codecs="vorbis"').replace(/^no$/,""),wav:!!e.canPlayType('audio/wav;
 codecs="1"').replace(/^no$/,""),aac:!!e.canPlayType("audio/aac;
").replace(/^no$/,""),caf:!!e.canPlayType("audio/x-caf;
").replace(/^no$/,""),m4a:!!(e.canPlayType("audio/x-m4a;
")||e.canPlayType("audio/m4a;
")||e.canPlayType("audio/aac;
")).replace(/^no$/,
""),mp4:!!(e.canPlayType("audio/x-mp4;
")||e.canPlayType("audio/mp4;
")||e.canPlayType("audio/aac;
")).replace(/^no$/,""),weba:!!e.canPlayType('audio/webm;
 codecs="vorbis"').replace(/^no$/,""),webm:!!e.canPlayType('audio/webm;
 codecs="vorbis"').replace(/^no$/,""),dolby:!!e.canPlayType('audio/mp4;
 codecs="ec-3"').replace(/^no$/,""),flac:!!(e.canPlayType("audio/x-flac;
")||e.canPlayType("audio/flac;
")).replace(/^no$/,"")
};
return c
},_enableMobileAudio:function(){
var c=this||d,e=/iPhone|iPad|iPod|Android|BlackBerry|BB10|Silk|Mobi/i.test(c._navigator&&
c._navigator.userAgent),f=!!("ontouchend"in window||c._navigator&&0<c._navigator.maxTouchPoints||c._navigator&&0<c._navigator.msMaxTouchPoints);
if(!c._mobileEnabled&&c.ctx&&(e||f)){
c._mobileEnabled=!1;
!c._mobileUnloaded&&44100!==c.ctx.sampleRate&&(c._mobileUnloaded=!0,c.unload());
c._scratchBuffer=c.ctx.createBuffer(1,1,22050);
var g=function(){
var d=c.ctx.createBufferSource();
d.buffer=c._scratchBuffer;
d.connect(c.ctx.destination);
"undefined"===typeof d.start?d.noteOn(0):d.start(0);
d.onended=function(){
d.disconnect(0);

c._mobileEnabled=!0;
c.mobileAutoEnable=!1;
document.removeEventListener("touchend",g,!0)
}
};
document.addEventListener("touchend",g,!0);
return c
}
},_autoSuspend:function(){
var c=this;
if(c.autoSuspend&&c.ctx&&"undefined"!==typeof c.ctx.suspend&&d.usingWebAudio){
for(var e=0;
e<c._howls.length;
e++)if(c._howls[e]._webAudio)for(var f=0;
f<c._howls[e]._sounds.length;
f++)if(!c._howls[e]._sounds[f]._paused)return c;
c._suspendTimer&&clearTimeout(c._suspendTimer);
c._suspendTimer=setTimeout(function(){
c.autoSuspend&&
(c._suspendTimer=null,c.state="suspending",c.ctx.suspend().then(function(){
c.state="suspended";
c._resumeAfterSuspend&&(delete c._resumeAfterSuspend,c._autoResume())
}))
},3E4);
return c
}
},_autoResume:function(){
var c=this;
if(c.ctx&&"undefined"!==typeof c.ctx.resume&&d.usingWebAudio)return"running"===c.state&&c._suspendTimer?(clearTimeout(c._suspendTimer),c._suspendTimer=null):"suspended"===c.state?(c.state="resuming",c.ctx.resume().then(function(){
c.state="running";
for(var d=0;
d<c._howls.length;
d++)c._howls[d]._emit("resume")
}),
c._suspendTimer&&(clearTimeout(c._suspendTimer),c._suspendTimer=null)):"suspending"===c.state&&(c._resumeAfterSuspend=!0),c
}
};
var d=new c,e=function(c){
!c.src||0===c.src.length?console.error("An array of source files must be passed with any new Howl."):this.init(c)
};
e.prototype={
init:function(c){
var e=this;
d.ctx||s();
e._autoplay=c.autoplay||!1;
e._format="string"!==typeof c.format?c.format:[c.format];
e._html5=c.html5||!1;
e._muted=c.mute||!1;
e._loop=c.loop||!1;
e._pool=c.pool||5;
e._preload="boolean"===
typeof c.preload?c.preload:!0;
e._rate=c.rate||1;
e._sprite=c.sprite||{

};
e._src="string"!==typeof c.src?c.src:[c.src];
e._volume=void 0!==c.volume?c.volume:1;
e._duration=0;
e._state="unloaded";
e._sounds=[];
e._endTimers={

};
e._queue=[];
e._onend=c.onend?[{
fn:c.onend
}]:[];
e._onfade=c.onfade?[{
fn:c.onfade
}]:[];
e._onload=c.onload?[{
fn:c.onload
}]:[];
e._onloaderror=c.onloaderror?[{
fn:c.onloaderror
}]:[];
e._onpause=c.onpause?[{
fn:c.onpause
}]:[];
e._onplay=c.onplay?[{
fn:c.onplay
}]:[];
e._onstop=c.onstop?[{
fn:c.onstop
}]:
[];
e._onmute=c.onmute?[{
fn:c.onmute
}]:[];
e._onvolume=c.onvolume?[{
fn:c.onvolume
}]:[];
e._onrate=c.onrate?[{
fn:c.onrate
}]:[];
e._onseek=c.onseek?[{
fn:c.onseek
}]:[];
e._onresume=[];
e._webAudio=d.usingWebAudio&&!e._html5;
"undefined"!==typeof d.ctx&&d.ctx&&d.mobileAutoEnable&&d._enableMobileAudio();
d._howls.push(e);
e._autoplay&&e._queue.push({
event:"play",action:function(){
e.play()
}
});
e._preload&&e.load();
return e
},load:function(){
var c=null;
if(d.noAudio)this._emit("loaderror",null,"No audio support.");

else{
"string"===typeof this._src&&(this._src=[this._src]);
for(var e=0;
e<this._src.length;
e++){
var p,r;
if(this._format&&this._format[e])p=this._format[e];
else{
r=this._src[e];
if("string"!==typeof r){
this._emit("loaderror",null,"Non-string found in selected audio sources - ignoring.");
continue
}(p=/^data:audio\/([^;
,]+);
/i.exec(r))||(p=/\.([^.]+)$/.exec(r.split("?",1)[0]));
p&&(p=p[1].toLowerCase())
}if(d.codecs(p)){
c=this._src[e];
break
}
}if(c){
this._src=c;
this._state="loading";
"https:"===window.location.protocol&&
"http:"===c.slice(0,5)&&(this._html5=!0,this._webAudio=!1);
new f(this);
if(this._webAudio){
var s=this,y=s._src;
if(g[y])s._duration=g[y].duration,q(s);
else if(/^data:[^;
]+;
base64,/.test(y)){
c=atob(y.split(",")[1]);
e=new Uint8Array(c.length);
for(p=0;
p<c.length;
++p)e[p]=c.charCodeAt(p);
m(e.buffer,s)
}else{
var x=new XMLHttpRequest;
x.open("GET",y,!0);
x.responseType="arraybuffer";
x.onload=function(){
var c=(x.status+"")[0];
"0"!==c&&"2"!==c&&"3"!==c?s._emit("loaderror",null,"Failed loading audio file with status: "+
x.status+"."):m(x.response,s)
};
x.onerror=function(){
s._webAudio&&(s._html5=!0,s._webAudio=!1,s._sounds=[],delete g[y],s.load())
};
try{
x.send()
}catch(A){
x.onerror()
}
}
}return this
}this._emit("loaderror",null,"No codec support for selected audio sources.")
}
},play:function(c,e){
var f=this,g=null;
if("number"===typeof c)g=c,c=null;
else{
if("string"===typeof c&&"loaded"===f._state&&!f._sprite[c])return null;
if("undefined"===typeof c){
c="__default";
for(var m=0,s=0;
s<f._sounds.length;
s++)f._sounds[s]._paused&&
!f._sounds[s]._ended&&(m++,g=f._sounds[s]._id);
1===m?c=null:g=null
}
}var q=g?f._soundById(g):f._inactiveSound();
if(!q)return null;
g&&!c&&(c=q._sprite||"__default");
if("loaded"!==f._state&&!f._sprite[c])return f._queue.push({
event:"play",action:function(){
f.play(f._soundById(q._id)?q._id:void 0)
}
}),q._id;
if(g&&!q._paused)return e||setTimeout(function(){
f._emit("play",q._id)
},0),q._id;
f._webAudio&&d._autoResume();
var A=Math.max(0,0<q._seek?q._seek:f._sprite[c][0]/1E3),H=Math.max(0,(f._sprite[c][0]+f._sprite[c][1])/
1E3-A),G=1E3*H/Math.abs(q._rate);
q._paused=!1;
q._ended=!1;
q._sprite=c;
q._seek=A;
q._start=f._sprite[c][0]/1E3;
q._stop=(f._sprite[c][0]+f._sprite[c][1])/1E3;
q._loop=!(!q._loop&&!f._sprite[c][2]);
var K=q._node;
if(f._webAudio)g=function(){
f._refreshBuffer(q);
K.gain.setValueAtTime(q._muted||f._muted?0:q._volume,d.ctx.currentTime);
q._playStart=d.ctx.currentTime;
"undefined"===typeof K.bufferSource.start?q._loop?K.bufferSource.noteGrainOn(0,A,86400):K.bufferSource.noteGrainOn(0,A,H):q._loop?K.bufferSource.start(0,
A,86400):K.bufferSource.start(0,A,H);
Infinity!==G&&(f._endTimers[q._id]=setTimeout(f._ended.bind(f,q),G));
e||setTimeout(function(){
f._emit("play",q._id)
},0)
},m="running"===d.state,"loaded"===f._state&&m?g():(f.once(m?"load":"resume",g,m?q._id:null),f._clearTimer(q._id));
else{
var U=function(){
K.currentTime=A;
K.muted=q._muted||f._muted||d._muted||K.muted;
K.volume=q._volume*d.volume();
K.playbackRate=q._rate;
setTimeout(function(){
K.play();
Infinity!==G&&(f._endTimers[q._id]=setTimeout(f._ended.bind(f,
q),G));
e||f._emit("play",q._id)
},0)
},g="loaded"===f._state&&(window&&window.ejecta||!K.readyState&&d._navigator.isCocoonJS);
if(4===K.readyState||g)U();
else{
var la=function(){
U();
K.removeEventListener(d._canPlayEvent,la,!1)
};
K.addEventListener(d._canPlayEvent,la,!1);
f._clearTimer(q._id)
}
}return q._id
},pause:function(c,d){
var e=this;
if("loaded"!==e._state)return e._queue.push({
event:"pause",action:function(){
e.pause(c)
}
}),e;
for(var f=e._getSoundIds(c),g=0;
g<f.length;
g++){
e._clearTimer(f[g]);
var m=e._soundById(f[g]);

if(m&&!m._paused&&(m._seek=e.seek(f[g]),m._rateSeek=0,m._paused=!0,e._stopFade(f[g]),m._node))if(e._webAudio){
if(!m._node.bufferSource)break;
"undefined"===typeof m._node.bufferSource.stop?m._node.bufferSource.noteOff(0):m._node.bufferSource.stop(0);
e._cleanBuffer(m._node)
}else(!isNaN(m._node.duration)||Infinity===m._node.duration)&&m._node.pause();
d||e._emit("pause",m?m._id:null)
}return e
},stop:function(c,d){
var e=this;
if("loaded"!==e._state)return e._queue.push({
event:"stop",action:function(){
e.stop(c)
}
}),
e;
for(var f=e._getSoundIds(c),g=0;
g<f.length;
g++){
e._clearTimer(f[g]);
var m=e._soundById(f[g]);
if(m&&(m._seek=m._start||0,m._rateSeek=0,m._paused=!0,m._ended=!0,e._stopFade(f[g]),m._node))if(e._webAudio){
if(!m._node.bufferSource){
d||e._emit("stop",m._id);
break
}"undefined"===typeof m._node.bufferSource.stop?m._node.bufferSource.noteOff(0):m._node.bufferSource.stop(0);
e._cleanBuffer(m._node)
}else if(!isNaN(m._node.duration)||Infinity===m._node.duration)m._node.currentTime=m._start||0,m._node.pause();

m&&!d&&e._emit("stop",m._id)
}return e
},mute:function(c,e){
var f=this;
if("loaded"!==f._state)return f._queue.push({
event:"mute",action:function(){
f.mute(c,e)
}
}),f;
if("undefined"===typeof e)if("boolean"===typeof c)f._muted=c;
else return f._muted;
for(var g=f._getSoundIds(e),m=0;
m<g.length;
m++){
var s=f._soundById(g[m]);
s&&(s._muted=c,f._webAudio&&s._node?s._node.gain.setValueAtTime(c?0:s._volume,d.ctx.currentTime):s._node&&(s._node.muted=d._muted?!0:c),f._emit("mute",s._id))
}return f
},volume:function(){
var c=
this,e=arguments,f,g;
if(0===e.length)return c._volume;
1===e.length||2===e.length&&"undefined"===typeof e[1]?0<=c._getSoundIds().indexOf(e[0])?g=parseInt(e[0],10):f=parseFloat(e[0]):2<=e.length&&(f=parseFloat(e[0]),g=parseInt(e[1],10));
var m;
if("undefined"!==typeof f&&0<=f&&1>=f){
if("loaded"!==c._state)return c._queue.push({
event:"volume",action:function(){
c.volume.apply(c,e)
}
}),c;
"undefined"===typeof g&&(c._volume=f);
g=c._getSoundIds(g);
for(var s=0;
s<g.length;
s++)if(m=c._soundById(g[s]))m._volume=
f,e[2]||c._stopFade(g[s]),c._webAudio&&m._node&&!m._muted?m._node.gain.setValueAtTime(f,d.ctx.currentTime):m._node&&!m._muted&&(m._node.volume=f*d.volume()),c._emit("volume",m._id)
}else return(m=g?c._soundById(g):c._sounds[0])?m._volume:0;
return c
},fade:function(c,e,f,g){
var m=this,s=Math.abs(c-e),q=c>e?"out":"in",A=s/0.01,s=0<A?f/A:f;
4>s&&(A=Math.ceil(A/(4/s)),s=4);
if("loaded"!==m._state)return m._queue.push({
event:"fade",action:function(){
m.fade(c,e,f,g)
}
}),m;
m.volume(c,g);
for(var H=m._getSoundIds(g),
G=0;
G<H.length;
G++){
var K=m._soundById(H[G]);
if(K){
g||m._stopFade(H[G]);
if(m._webAudio&&!K._muted){
var U=d.ctx.currentTime,la=U+f/1E3;
K._volume=c;
K._node.gain.setValueAtTime(c,U);
K._node.gain.linearRampToValueAtTime(e,la)
}var P=c;
K._interval=setInterval(function(c,d){
0<A&&(P+="in"===q?0.01:-0.01);
P=Math.max(0,P);
P=Math.min(1,P);
P=Math.round(100*P)/100;
m._webAudio?("undefined"===typeof g&&(m._volume=P),d._volume=P):m.volume(P,c,!0);
P===e&&(clearInterval(d._interval),d._interval=null,m.volume(P,c),
m._emit("fade",c))
}.bind(m,H[G],K),s)
}
}return m
},_stopFade:function(c){
var e=this._soundById(c);
e&&e._interval&&(this._webAudio&&e._node.gain.cancelScheduledValues(d.ctx.currentTime),clearInterval(e._interval),e._interval=null,this._emit("fade",c));
return this
},loop:function(){
var c=arguments,d,e;
if(0===c.length)return this._loop;
if(1===c.length)if("boolean"===typeof c[0])this._loop=d=c[0];
else return(c=this._soundById(parseInt(c[0],10)))?c._loop:!1;
else 2===c.length&&(d=c[0],e=parseInt(c[1],10));

e=this._getSoundIds(e);
for(var f=0;
f<e.length;
f++)if(c=this._soundById(e[f]))if(c._loop=d,this._webAudio&&c._node&&c._node.bufferSource&&(c._node.bufferSource.loop=d))c._node.bufferSource.loopStart=c._start||0,c._node.bufferSource.loopEnd=c._stop;
return this
},rate:function(){
var c=this,e=arguments,f,g;
0===e.length?g=c._sounds[0]._id:1===e.length?0<=c._getSoundIds().indexOf(e[0])?g=parseInt(e[0],10):f=parseFloat(e[0]):2===e.length&&(f=parseFloat(e[0]),g=parseInt(e[1],10));
var m;
if("number"===typeof f){
if("loaded"!==
c._state)return c._queue.push({
event:"rate",action:function(){
c.rate.apply(c,e)
}
}),c;
"undefined"===typeof g&&(c._rate=f);
g=c._getSoundIds(g);
for(var s=0;
s<g.length;
s++)if(m=c._soundById(g[s])){
m._rateSeek=c.seek(g[s]);
m._playStart=c._webAudio?d.ctx.currentTime:m._playStart;
m._rate=f;
c._webAudio&&m._node&&m._node.bufferSource?m._node.bufferSource.playbackRate.value=f:m._node&&(m._node.playbackRate=f);
var q=c.seek(g[s]),q=1E3*((c._sprite[m._sprite][0]+c._sprite[m._sprite][1])/1E3-q)/Math.abs(m._rate);

if(c._endTimers[g[s]]||!m._paused)c._clearTimer(g[s]),c._endTimers[g[s]]=setTimeout(c._ended.bind(c,m),q);
c._emit("rate",m._id)
}
}else return(m=c._soundById(g))?m._rate:c._rate;
return c
},seek:function(){
var c=this,e=arguments,f,g;
0===e.length?g=c._sounds[0]._id:1===e.length?0<=c._getSoundIds().indexOf(e[0])?g=parseInt(e[0],10):(g=c._sounds[0]._id,f=parseFloat(e[0])):2===e.length&&(f=parseFloat(e[0]),g=parseInt(e[1],10));
if("undefined"===typeof g)return c;
if("loaded"!==c._state)return c._queue.push({
event:"seek",
action:function(){
c.seek.apply(c,e)
}
}),c;
var m=c._soundById(g);
if(m)if("number"===typeof f&&0<=f){
var s=c.playing(g);
s&&c.pause(g,!0);
m._seek=f;
m._ended=!1;
c._clearTimer(g);
s&&c.play(g,!0);
!c._webAudio&&m._node&&(m._node.currentTime=f);
c._emit("seek",g)
}else return c._webAudio?(f=c.playing(g)?d.ctx.currentTime-m._playStart:0,m._seek+((m._rateSeek?m._rateSeek-m._seek:0)+f*Math.abs(m._rate))):m._node.currentTime;
return c
},playing:function(c){
if("number"===typeof c)return(c=this._soundById(c))?!c._paused:
!1;
for(c=0;
c<this._sounds.length;
c++)if(!this._sounds[c]._paused)return!0;
return!1
},duration:function(c){
var d=this._duration;
(c=this._soundById(c))&&(d=this._sprite[c._sprite][1]/1E3);
return d
},state:function(){
return this._state
},unload:function(){
for(var c=this._sounds,e=0;
e<c.length;
e++){
c[e]._paused||(this.stop(c[e]._id),this._emit("end",c[e]._id));
this._webAudio||(c[e]._node.src="data:audio/wav;
base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQAAAAA=",c[e]._node.removeEventListener("error",
c[e]._errorFn,!1),c[e]._node.removeEventListener(d._canPlayEvent,c[e]._loadFn,!1));
delete c[e]._node;
this._clearTimer(c[e]._id);
var f=d._howls.indexOf(this);
0<=f&&d._howls.splice(f,1)
}c=!0;
for(e=0;
e<d._howls.length;
e++)if(d._howls[e]._src===this._src){
c=!1;
break
}g&&c&&delete g[this._src];
d.noAudio=!1;
this._state="unloaded";
this._sounds=[];
return null
},on:function(c,d,e,f){
c=this["_on"+c];
"function"===typeof d&&c.push(f?{
id:e,fn:d,once:f
}:{
id:e,fn:d
});
return this
},off:function(c,d,e){
var f=this["_on"+
c],g=0;
if(d)for(g=0;
g<f.length;
g++){
if(d===f[g].fn&&e===f[g].id){
f.splice(g,1);
break
}
}else if(c)this["_on"+c]=[];
else{
c=Object.keys(this);
for(g=0;
g<c.length;
g++)0===c[g].indexOf("_on")&&Array.isArray(this[c[g]])&&(this[c[g]]=[])
}return this
},once:function(c,d,e){
this.on(c,d,e,1);
return this
},_emit:function(c,d,e){
for(var f=this["_on"+c],g=f.length-1;
0<=g;
g--)if(!f[g].id||f[g].id===d||"load"===c)setTimeout(function(c){
c.call(this,d,e)
}.bind(this,f[g].fn),0),f[g].once&&this.off(c,f[g].fn,f[g].id);
return this
},
_loadQueue:function(){
var c=this;
if(0<c._queue.length){
var d=c._queue[0];
c.once(d.event,function(){
c._queue.shift();
c._loadQueue()
});
d.action()
}return c
},_ended:function(c){
var e=c._sprite,e=!(!c._loop&&!this._sprite[e][2]);
this._emit("end",c._id);
!this._webAudio&&e&&this.stop(c._id,!0).play(c._id);
if(this._webAudio&&e){
this._emit("play",c._id);
c._seek=c._start||0;
c._rateSeek=0;
c._playStart=d.ctx.currentTime;
var f=1E3*(c._stop-c._start)/Math.abs(c._rate);
this._endTimers[c._id]=setTimeout(this._ended.bind(this,
c),f)
}this._webAudio&&!e&&(c._paused=!0,c._ended=!0,c._seek=c._start||0,c._rateSeek=0,this._clearTimer(c._id),this._cleanBuffer(c._node),d._autoSuspend());
!this._webAudio&&!e&&this.stop(c._id);
return this
},_clearTimer:function(c){
this._endTimers[c]&&(clearTimeout(this._endTimers[c]),delete this._endTimers[c]);
return this
},_soundById:function(c){
for(var d=0;
d<this._sounds.length;
d++)if(c===this._sounds[d]._id)return this._sounds[d];
return null
},_inactiveSound:function(){
this._drain();
for(var c=0;
c<
this._sounds.length;
c++)if(this._sounds[c]._ended)return this._sounds[c].reset();
return new f(this)
},_drain:function(){
var c=this._pool,d=0,e=0;
if(!(this._sounds.length<c)){
for(e=0;
e<this._sounds.length;
e++)this._sounds[e]._ended&&d++;
for(e=this._sounds.length-1;
0<=e&&!(d<=c);
e--)this._sounds[e]._ended&&(this._webAudio&&this._sounds[e]._node&&this._sounds[e]._node.disconnect(0),this._sounds.splice(e,1),d--)
}
},_getSoundIds:function(c){
if("undefined"===typeof c){
c=[];
for(var d=0;
d<this._sounds.length;
d++)c.push(this._sounds[d]._id);

return c
}return[c]
},_refreshBuffer:function(c){
c._node.bufferSource=d.ctx.createBufferSource();
c._node.bufferSource.buffer=g[this._src];
c._panner?c._node.bufferSource.connect(c._panner):c._node.bufferSource.connect(c._node);
if(c._node.bufferSource.loop=c._loop)c._node.bufferSource.loopStart=c._start||0,c._node.bufferSource.loopEnd=c._stop;
c._node.bufferSource.playbackRate.value=c._rate;
return this
},_cleanBuffer:function(c){
if(this._scratchBuffer){
c.bufferSource.onended=null;
c.bufferSource.disconnect(0);

try{
c.bufferSource.buffer=this._scratchBuffer
}catch(d){

}
}c.bufferSource=null;
return this
}
};
var f=function(c){
this._parent=c;
this.init()
};
f.prototype={
init:function(){
var c=this._parent;
this._muted=c._muted;
this._loop=c._loop;
this._volume=c._volume;
this._muted=c._muted;
this._rate=c._rate;
this._seek=0;
this._ended=this._paused=!0;
this._sprite="__default";
this._id=Math.round(Date.now()*Math.random());
c._sounds.push(this);
this.create();
return this
},create:function(){
var c=this._parent,e=d._muted||this._muted||
this._parent._muted?0:this._volume;
c._webAudio?(this._node="undefined"===typeof d.ctx.createGain?d.ctx.createGainNode():d.ctx.createGain(),this._node.gain.setValueAtTime(e,d.ctx.currentTime),this._node.paused=!0,this._node.connect(d.masterGain)):(this._node=new Audio,this._errorFn=this._errorListener.bind(this),this._node.addEventListener("error",this._errorFn,!1),this._loadFn=this._loadListener.bind(this),this._node.addEventListener(d._canPlayEvent,this._loadFn,!1),this._node.src=c._src,this._node.preload=
"auto",this._node.volume=e*d.volume(),this._node.load());
return this
},reset:function(){
var c=this._parent;
this._muted=c._muted;
this._loop=c._loop;
this._volume=c._volume;
this._muted=c._muted;
this._rate=c._rate;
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
var c=this._parent;
c._duration=Math.ceil(10*this._node.duration)/10;
0===Object.keys(c._sprite).length&&(c._sprite={
__default:[0,1E3*c._duration]
});
"loaded"!==c._state&&(c._state="loaded",c._emit("load"),c._loadQueue());
this._node.removeEventListener(d._canPlayEvent,this._loadFn,!1)
}
};
var g={

},m=function(c,e){
d.ctx.decodeAudioData(c,function(c){
c&&0<e._sounds.length&&(g[e._src]=c,q(e,c))
},function(){
e._emit("loaderror",null,"Decoding audio data failed.")
})
},q=function(c,
d){
d&&!c._duration&&(c._duration=d.duration);
0===Object.keys(c._sprite).length&&(c._sprite={
__default:[0,1E3*c._duration]
});
"loaded"!==c._state&&(c._state="loaded",c._emit("load"),c._loadQueue())
},s=function(){
try{
"undefined"!==typeof AudioContext?d.ctx=new AudioContext:"undefined"!==typeof webkitAudioContext?d.ctx=new webkitAudioContext:d.usingWebAudio=!1
}catch(c){
d.usingWebAudio=!1
}var e=/iP(hone|od|ad)/.test(d._navigator&&d._navigator.platform),f=d._navigator&&d._navigator.appVersion.match(/OS (\d+)_(\d+)_?(\d+)?/),
f=f?parseInt(f[1],10):null;
if(e&&f&&9>f&&(e=/safari/.test(d._navigator&&d._navigator.userAgent.toLowerCase()),d._navigator&&d._navigator.standalone&&!e||d._navigator&&!d._navigator.standalone&&!e))d.usingWebAudio=!1;
d.usingWebAudio&&(d.masterGain="undefined"===typeof d.ctx.createGain?d.ctx.createGainNode():d.ctx.createGain(),d.masterGain.gain.value=1,d.masterGain.connect(d.ctx.destination));
d._setup()
};
"function"===typeof define&&define.amd&&define([],function(){
return{
Howler:d,Howl:e
}
});
"undefined"!==
typeof exports&&(exports.Howler=d,exports.Howl=e);
"undefined"!==typeof window?(window.HowlerGlobal=c,window.Howler=d,window.Howl=e,window.Sound=f):"undefined"!==typeof global&&(global.HowlerGlobal=c,global.Howler=d,global.Howl=e,global.Sound=f)
})();

(function(){
HowlerGlobal.prototype._pos=[0,0,0];
HowlerGlobal.prototype._orientation=[0,0,-1,0,1,0];
HowlerGlobal.prototype.stereo=function(c){
if(!this.ctx||!this.ctx.listener)return this;
for(var d=this._howls.length-1;
0<=d;
d--)this._howls[d].stereo(c);
return this
};
HowlerGlobal.prototype.pos=function(c,d,e){
if(!this.ctx||!this.ctx.listener)return this;
d="number"!==typeof d?this._pos[1]:d;
e="number"!==typeof e?this._pos[2]:e;
if("number"===typeof c)this._pos=[c,d,e],this.ctx.listener.setPosition(this._pos[0],
this._pos[1],this._pos[2]);
else return this._pos;
return this
};
HowlerGlobal.prototype.orientation=function(c,d,e,f,j,n){
if(!this.ctx||!this.ctx.listener)return this;
var p=this._orientation;
d="number"!==typeof d?p[1]:d;
e="number"!==typeof e?p[2]:e;
f="number"!==typeof f?p[3]:f;
j="number"!==typeof j?p[4]:j;
n="number"!==typeof n?p[5]:n;
if("number"===typeof c)this._orientation=[c,d,e,f,j,n],this.ctx.listener.setOrientation(c,d,e,f,j,n);
else return p;
return this
};
var c=Howl.prototype.init;
Howl.prototype.init=
function(d){
this._orientation=d.orientation||[1,0,0];
this._stereo=d.stereo||null;
this._pos=d.pos||null;
this._pannerAttr={
coneInnerAngle:"undefined"!==typeof d.coneInnerAngle?d.coneInnerAngle:360,coneOuterAngle:"undefined"!==typeof d.coneOuterAngle?d.coneOuterAngle:360,coneOuterGain:"undefined"!==typeof d.coneOuterGain?d.coneOuterGain:0,distanceModel:"undefined"!==typeof d.distanceModel?d.distanceModel:"inverse",maxDistance:"undefined"!==typeof d.maxDistance?d.maxDistance:1E4,panningModel:"undefined"!==
typeof d.panningModel?d.panningModel:"HRTF",refDistance:"undefined"!==typeof d.refDistance?d.refDistance:1,rolloffFactor:"undefined"!==typeof d.rolloffFactor?d.rolloffFactor:1
};
this._onstereo=d.onstereo?[{
fn:d.onstereo
}]:[];
this._onpos=d.onpos?[{
fn:d.onpos
}]:[];
this._onorientation=d.onorientation?[{
fn:d.onorientation
}]:[];
return c.call(this,d)
};
Howl.prototype.stereo=function(c,d){
var e=this;
if(!e._webAudio)return e;
if("loaded"!==e._state)return e._queue.push({
event:"stereo",action:function(){
e.stereo(c,
d)
}
}),e;
var s="undefined"===typeof Howler.ctx.createStereoPanner?"spatial":"stereo";
if("undefined"===typeof d)if("number"===typeof c)e._stereo=c,e._pos=[c,0,0];
else return e._stereo;
for(var j=e._getSoundIds(d),n=0;
n<j.length;
n++){
var p=e._soundById(j[n]);
if(p)if("number"===typeof c)p._stereo=c,p._pos=[c,0,0],p._node&&(p._pannerAttr.panningModel="equalpower",(!p._panner||!p._panner.pan)&&f(p,s),"spatial"===s?p._panner.setPosition(c,0,0):p._panner.pan.value=c),e._emit("stereo",p._id);
else return p._stereo
}return e
};

Howl.prototype.pos=function(c,d,e,s){
var j=this;
if(!j._webAudio)return j;
if("loaded"!==j._state)return j._queue.push({
event:"pos",action:function(){
j.pos(c,d,e,s)
}
}),j;
d="number"!==typeof d?0:d;
e="number"!==typeof e?-0.5:e;
if("undefined"===typeof s)if("number"===typeof c)j._pos=[c,d,e];
else return j._pos;
for(var n=j._getSoundIds(s),p=0;
p<n.length;
p++){
var r=j._soundById(n[p]);
if(r)if("number"===typeof c)r._pos=[c,d,e],r._node&&((!r._panner||r._panner.pan)&&f(r,"spatial"),r._panner.setPosition(c,d,
e)),j._emit("pos",r._id);
else return r._pos
}return j
};
Howl.prototype.orientation=function(c,d,e,s){
var j=this;
if(!j._webAudio)return j;
if("loaded"!==j._state)return j._queue.push({
event:"orientation",action:function(){
j.orientation(c,d,e,s)
}
}),j;
d="number"!==typeof d?j._orientation[1]:d;
e="number"!==typeof e?j._orientation[2]:e;
if("undefined"===typeof s)if("number"===typeof c)j._orientation=[c,d,e];
else return j._orientation;
for(var n=j._getSoundIds(s),p=0;
p<n.length;
p++){
var r=j._soundById(n[p]);

if(r)if("number"===typeof c)r._orientation=[c,d,e],r._node&&(r._panner||(r._pos||(r._pos=j._pos||[0,0,-0.5]),f(r,"spatial")),r._panner.setOrientation(c,d,e)),j._emit("orientation",r._id);
else return r._orientation
}return j
};
Howl.prototype.pannerAttr=function(){
var c=arguments,d,e;
if(!this._webAudio)return this;
if(0===c.length)return this._pannerAttr;
if(1===c.length)if("object"===typeof c[0])d=c[0],"undefined"===typeof e&&(this._pannerAttr={
coneInnerAngle:"undefined"!==typeof d.coneInnerAngle?d.coneInnerAngle:
this._coneInnerAngle,coneOuterAngle:"undefined"!==typeof d.coneOuterAngle?d.coneOuterAngle:this._coneOuterAngle,coneOuterGain:"undefined"!==typeof d.coneOuterGain?d.coneOuterGain:this._coneOuterGain,distanceModel:"undefined"!==typeof d.distanceModel?d.distanceModel:this._distanceModel,maxDistance:"undefined"!==typeof d.maxDistance?d.maxDistance:this._maxDistance,panningModel:"undefined"!==typeof d.panningModel?d.panningModel:this._panningModel,refDistance:"undefined"!==typeof d.refDistance?d.refDistance:
this._refDistance,rolloffFactor:"undefined"!==typeof d.rolloffFactor?d.rolloffFactor:this._rolloffFactor
});
else return(c=this._soundById(parseInt(c[0],10)))?c._pannerAttr:this._pannerAttr;
else 2===c.length&&(d=c[0],e=parseInt(c[1],10));
e=this._getSoundIds(e);
for(var s=0;
s<e.length;
s++)if(c=this._soundById(e[s])){
var j=c._pannerAttr,j={
coneInnerAngle:"undefined"!==typeof d.coneInnerAngle?d.coneInnerAngle:j.coneInnerAngle,coneOuterAngle:"undefined"!==typeof d.coneOuterAngle?d.coneOuterAngle:j.coneOuterAngle,
coneOuterGain:"undefined"!==typeof d.coneOuterGain?d.coneOuterGain:j.coneOuterGain,distanceModel:"undefined"!==typeof d.distanceModel?d.distanceModel:j.distanceModel,maxDistance:"undefined"!==typeof d.maxDistance?d.maxDistance:j.maxDistance,panningModel:"undefined"!==typeof d.panningModel?d.panningModel:j.panningModel,refDistance:"undefined"!==typeof d.refDistance?d.refDistance:j.refDistance,rolloffFactor:"undefined"!==typeof d.rolloffFactor?d.rolloffFactor:j.rolloffFactor
},n=c._panner;
n?(n.coneInnerAngle=
j.coneInnerAngle,n.coneOuterAngle=j.coneOuterAngle,n.coneOuterGain=j.coneOuterGain,n.distanceModel=j.distanceModel,n.maxDistance=j.maxDistance,n.panningModel=j.panningModel,n.refDistance=j.refDistance,n.rolloffFactor=j.rolloffFactor):(c._pos||(c._pos=this._pos||[0,0,-0.5]),f(c,"spatial"))
}return this
};
var d=Sound.prototype.init;
Sound.prototype.init=function(){
var c=this._parent;
this._orientation=c._orientation;
this._stereo=c._stereo;
this._pos=c._pos;
this._pannerAttr=c._pannerAttr;
d.call(this);
this._stereo?
c.stereo(this._stereo):this._pos&&c.pos(this._pos[0],this._pos[1],this._pos[2],this._id)
};
var e=Sound.prototype.reset;
Sound.prototype.reset=function(){
var c=this._parent;
this._orientation=c._orientation;
this._pos=c._pos;
this._pannerAttr=c._pannerAttr;
return e.call(this)
};
var f=function(c,d){
"spatial"===(d||"spatial")?(c._panner=Howler.ctx.createPanner(),c._panner.coneInnerAngle=c._pannerAttr.coneInnerAngle,c._panner.coneOuterAngle=c._pannerAttr.coneOuterAngle,c._panner.coneOuterGain=c._pannerAttr.coneOuterGain,
c._panner.distanceModel=c._pannerAttr.distanceModel,c._panner.maxDistance=c._pannerAttr.maxDistance,c._panner.panningModel=c._pannerAttr.panningModel,c._panner.refDistance=c._pannerAttr.refDistance,c._panner.rolloffFactor=c._pannerAttr.rolloffFactor,c._panner.setPosition(c._pos[0],c._pos[1],c._pos[2]),c._panner.setOrientation(c._orientation[0],c._orientation[1],c._orientation[2])):(c._panner=Howler.ctx.createStereoPanner(),c._panner.pan.value=c._stereo);
c._panner.connect(c._node);
c._paused||c._parent.pause(c._id,
!0).play(c._id)
}
})();

(function(c){
Number.prototype.map=function(c,d,e,f){
return e+(f-e)*((this-c)/(d-c))
};
Number.prototype.limit=function(c,d){
return Math.min(d,Math.max(c,this))
};
Number.prototype.round=function(c){
c=Math.pow(10,c||0);
return Math.round(this*c)/c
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
Array.prototype.erase=function(c){
for(var d=this.length;
d--;
)this[d]===c&&this.splice(d,1);
return this
};
Array.prototype.random=function(){
return this[Math.floor(Math.random()*this.length)]
};
Function.prototype.bind=Function.prototype.bind||function(c){
if("function"!==typeof this)throw new TypeError("Function.prototype.bind - what is trying to be bound is not callable");
var d=Array.prototype.slice.call(arguments,1),e=this,f=function(){

},g=function(){
return e.apply(this instanceof f&&c?
this:c,d.concat(Array.prototype.slice.call(arguments)))
};
f.prototype=this.prototype;
g.prototype=new f;
return g
};
c.ig={
game:null,debug:null,version:"1.23",global:c,modules:{

},resources:[],ready:!1,baked:!1,nocache:"",ua:{

},prefix:c.ImpactPrefix||"",lib:"lib/",_current:null,_loadQueue:[],_waitForOnload:0,$:function(c){
return"#"==c.charAt(0)?document.getElementById(c.substr(1)):document.getElementsByTagName(c)
},$new:function(c){
return document.createElement(c)
},copy:function(c){
if(!c||"object"!=typeof c||
c instanceof HTMLElement||c instanceof ig.Class)return c;
if(c instanceof Array)for(var d=[],e=0,f=c.length;
e<f;
e++)d[e]=ig.copy(c[e]);
else for(e in d={

},c)d[e]=ig.copy(c[e]);
return d
},merge:function(c,d){
for(var e in d){
var f=d[e];
if("object"!=typeof f||f instanceof HTMLElement||f instanceof ig.Class||null===f)c[e]=f;
else{
if(!c[e]||"object"!=typeof c[e])c[e]=f instanceof Array?[]:{

};
ig.merge(c[e],f)
}
}return c
},ksort:function(c){
if(!c||"object"!=typeof c)return[];
var d=[],e=[],f;
for(f in c)d.push(f);

d.sort();
for(f=0;
f<d.length;
f++)e.push(c[d[f]]);
return e
},setVendorAttribute:function(c,d,e){
var f=d.charAt(0).toUpperCase()+d.substr(1);
c[d]="undefined"!==typeof c.imageSmoothingEnabled?c["ms"+f]=c["moz"+f]=c["o"+f]=e:c["ms"+f]=c["moz"+f]=c["webkit"+f]=c["o"+f]=e
},getVendorAttribute:function(c,d){
var e=d.charAt(0).toUpperCase()+d.substr(1);
return"undefined"!==typeof c.imageSmoothingEnabled?c[d]||c["ms"+e]||c["moz"+e]||c["o"+e]:c[d]||c["ms"+e]||c["moz"+e]||c["webkit"+e]||c["o"+e]
},normalizeVendorAttribute:function(c,
d){
var e=ig.getVendorAttribute(c,d);
!c[d]&&e&&(c[d]=e)
},getImagePixels:function(c,d,e,f,g){
var m=ig.$new("canvas");
m.width=c.width;
m.height=c.height;
var q=m.getContext("2d");
ig.System.SCALE.CRISP(m,q);
var x=ig.getVendorAttribute(q,"backingStorePixelRatio")||1;
ig.normalizeVendorAttribute(q,"getImageDataHD");
var A=c.width/x,H=c.height/x;
m.width=Math.ceil(A);
m.height=Math.ceil(H);
q.drawImage(c,0,0,A,H);
return 1===x?q.getImageData(d,e,f,g):q.getImageDataHD(d,e,f,g)
},module:function(c){
if(ig._current)throw"Module '"+
ig._current.name+"' defines nothing";
if(ig.modules[c]&&ig.modules[c].body)throw"Module '"+c+"' is already defined";
ig._current={
name:c,requires:[],loaded:!1,body:null
};
ig.modules[c]=ig._current;
ig._loadQueue.push(ig._current);
return ig
},requires:function(){
ig._current.requires=Array.prototype.slice.call(arguments);
return ig
},defines:function(c){
ig._current.body=c;
ig._current=null;
ig._initDOMReady()
},addResource:function(c){
ig.resources.push(c)
},setNocache:function(c){
ig.nocache=c?"?"+Date.now():""
},
log:function(){

},assert:function(){

},show:function(){

},mark:function(){

},_loadScript:function(c,d){
ig.modules[c]={
name:c,requires:[],loaded:!1,body:null
};
ig._waitForOnload++;
var e=ig.prefix+ig.lib+c.replace(/\./g,"/")+".js"+ig.nocache,f=ig.$new("script");
f.type="text/javascript";
f.src=e;
f.onload=function(){
ig._waitForOnload--;
ig._execModules()
};
f.onerror=function(){
throw"Failed to load module "+c+" at "+e+" required from "+d;

};
ig.$("head")[0].appendChild(f)
},_execModules:function(){
for(var c=!1,d=
0;
d<ig._loadQueue.length;
d++){
for(var e=ig._loadQueue[d],f=!0,g=0;
g<e.requires.length;
g++){
var m=e.requires[g];
ig.modules[m]?ig.modules[m].loaded||(f=!1):(f=!1,ig._loadScript(m,e.name))
}f&&e.body&&(ig._loadQueue.splice(d,1),e.loaded=!0,e.body(),c=!0,d--)
}if(c)ig._execModules();
else if(!ig.baked&&0==ig._waitForOnload&&0!=ig._loadQueue.length){
c=[];
for(d=0;
d<ig._loadQueue.length;
d++){
f=[];
m=ig._loadQueue[d].requires;
for(g=0;
g<m.length;
g++)e=ig.modules[m[g]],(!e||!e.loaded)&&f.push(m[g]);
c.push(ig._loadQueue[d].name+
" (requires: "+f.join(", ")+")")
}throw"Unresolved (or circular?) dependencies. Most likely there's a name/path mismatch for one of the listed modules or a previous syntax error prevents a module from loading:\n"+c.join("\n");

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
c.devicePixelRatio||1;
ig.ua.viewport={
width:c.innerWidth,height:c.innerHeight
};
ig.ua.screen={
width:c.screen.availWidth*ig.ua.pixelRatio,height:c.screen.availHeight*ig.ua.pixelRatio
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
c||c.navigator.msMaxTouchPoints;
ig.ua.mobile=ig.ua.iOS||ig.ua.android||ig.ua.iOS6||ig.ua.winPhone||ig.ua.Kindle||/mobile/i.test(navigator.userAgent)
},_initDOMReady:function(){
ig.modules["dom.ready"]?ig._execModules():(ig._boot(),ig.modules["dom.ready"]={
requires:[],loaded:!1,body:null
},ig._waitForOnload++,"complete"===document.readyState?ig._DOMReady():(document.addEventListener("DOMContentLoaded",ig._DOMReady,!1),c.addEventListener("load",ig._DOMReady,!1)))
}
};
ig.normalizeVendorAttribute(c,"requestAnimationFrame");

if(c.requestAnimationFrame){
var d=1,e={

};
c.ig.setAnimation=function(f,g){
var m=d++;
e[m]=!0;
var p=function(){
e[m]&&(c.requestAnimationFrame(p,g),f())
};
c.requestAnimationFrame(p,g);
return m
};
c.ig.clearAnimation=function(c){
delete e[c]
}
}else c.ig.setAnimation=function(d){
return c.setInterval(d,1E3/60)
},c.ig.clearAnimation=function(d){
c.clearInterval(d)
};
var f=!1,g=/xyz/.test(function(){
xyz
})?/\bparent\b/:/.*/,m=0;
c.ig.Class=function(){

};
var q=function(c){
var d=this.prototype,e={

},f;
for(f in c)"function"==
typeof c[f]&&"function"==typeof d[f]&&g.test(c[f])?(e[f]=d[f],d[f]=function(c,d){
return function(){
var f=this.parent;
this.parent=e[c];
var g=d.apply(this,arguments);
this.parent=f;
return g
}
}(f,c[f])):d[f]=c[f]
};
c.ig.Class.extend=function(d){
function e(){
if(!f){
if(this.staticInstantiate){
var c=this.staticInstantiate.apply(this,arguments);
if(c)return c
}for(var d in this)"object"==typeof this[d]&&(this[d]=ig.copy(this[d]));
this.init&&this.init.apply(this,arguments)
}return this
}var n=this.prototype;
f=!0;

var p=new this;
f=!1;
for(var r in d)p[r]="function"==typeof d[r]&&"function"==typeof n[r]&&g.test(d[r])?function(c,d){
return function(){
var e=this.parent;
this.parent=n[c];
var f=d.apply(this,arguments);
this.parent=e;
return f
}
}(r,d[r]):d[r];
e.prototype=p;
e.prototype.constructor=e;
e.extend=c.ig.Class.extend;
e.inject=q;
e.classId=p.classId=++m;
return e
};
c.ImpactMixin&&ig.merge(ig,c.ImpactMixin)
})(window);
ig.baked=!0;

ig.module("impact.image").defines(function(){
ig.Image=ig.Class.extend({
data:null,width:0,height:0,loaded:!1,failed:!1,loadCallback:null,path:"",staticInstantiate:function(c){
return ig.Image.cache[c]||null
},init:function(c){
this.path=c;
this.load()
},load:function(c){
this.loaded?c&&c(this.path,!0):(!this.loaded&&ig.ready?(this.loadCallback=c||null,this.data=new Image,this.data.onload=this.onload.bind(this),this.data.onerror=this.onerror.bind(this),this.data.src=ig.prefix+this.path+ig.nocache):ig.addResource(this),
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
},resize:function(c){
var d=ig.getImagePixels(this.data,0,0,this.width,
this.height),e=this.width*c,f=this.height*c,g=ig.$new("canvas");
g.width=e;
g.height=f;
for(var m=g.getContext("2d"),q=m.getImageData(0,0,e,f),s=0;
s<f;
s++)for(var j=0;
j<e;
j++){
var n=4*(Math.floor(s/c)*this.width+Math.floor(j/c)),p=4*(s*e+j);
q.data[p]=d.data[n];
q.data[p+1]=d.data[n+1];
q.data[p+2]=d.data[n+2];
q.data[p+3]=d.data[n+3]
}m.putImageData(q,0,0);
this.data=g
},draw:function(c,d,e,f,g,m){
if(this.loaded){
var q=ig.system.scale;
g=(g?g:this.width)*q;
m=(m?m:this.height)*q;
ig.system.context.drawImage(this.data,
e?e*q:0,f?f*q:0,g,m,ig.system.getDrawPos(c),ig.system.getDrawPos(d),g,m);
ig.Image.drawCount++
}
},drawTile:function(c,d,e,f,g,m,q){
g=g?g:f;
if(this.loaded&&!(f>this.width||g>this.height)){
var s=ig.system.scale,j=Math.floor(f*s),n=Math.floor(g*s),p=m?-1:1,r=q?-1:1;
if(m||q)ig.system.context.save(),ig.system.context.scale(p,r);
ig.system.context.drawImage(this.data,Math.floor(e*f)%this.width*s,Math.floor(e*f/this.width)*g*s,j,n,ig.system.getDrawPos(c)*p-(m?j:0),ig.system.getDrawPos(d)*r-(q?n:0),j,n);
(m||
q)&&ig.system.context.restore();
ig.Image.drawCount++
}
}
});
ig.Image.drawCount=0;
ig.Image.cache={

};
ig.Image.reloadCache=function(){
for(var c in ig.Image.cache)ig.Image.cache[c].reload()
}
});
ig.baked=!0;

ig.module("impact.font").requires("impact.image").defines(function(){
ig.Font=ig.Image.extend({
widthMap:[],indices:[],firstChar:32,alpha:1,letterSpacing:1,lineSpacing:0,onload:function(c){
this._loadMetrics(this.data);
this.parent(c)
},widthForString:function(c){
if(-1!==c.indexOf("\n")){
c=c.split("\n");
for(var d=0,e=0;
e<c.length;
e++)d=Math.max(d,this._widthForLine(c[e]));
return d
}return this._widthForLine(c)
},_widthForLine:function(c){
for(var d=0,e=0;
e<c.length;
e++)d+=this.widthMap[c.charCodeAt(e)-this.firstChar]+
this.letterSpacing;
return d
},heightForString:function(c){
return c.split("\n").length*(this.height+this.lineSpacing)
},draw:function(c,d,e,f){
"string"!=typeof c&&(c=c.toString());
if(-1!==c.indexOf("\n")){
c=c.split("\n");
for(var g=this.height+this.lineSpacing,m=0;
m<c.length;
m++)this.draw(c[m],d,e+m*g,f)
}else{
if(f==ig.Font.ALIGN.RIGHT||f==ig.Font.ALIGN.CENTER)m=this._widthForLine(c),d-=f==ig.Font.ALIGN.CENTER?m/2:m;
1!==this.alpha&&(ig.system.context.globalAlpha=this.alpha);
for(m=0;
m<c.length;
m++)f=c.charCodeAt(m),
d+=this._drawChar(f-this.firstChar,d,e);
1!==this.alpha&&(ig.system.context.globalAlpha=1);
ig.Image.drawCount+=c.length
}
},_drawChar:function(c,d,e){
if(!this.loaded||0>c||c>=this.indices.length)return 0;
var f=ig.system.scale,g=this.widthMap[c]*f,m=(this.height-2)*f;
ig.system.context.drawImage(this.data,this.indices[c]*f,0,g,m,ig.system.getDrawPos(d),ig.system.getDrawPos(e),g,m);
return this.widthMap[c]+this.letterSpacing
},_loadMetrics:function(c){
this.height=c.height-1;
this.widthMap=[];
this.indices=
[];
for(var d=ig.getImagePixels(c,0,c.height-1,c.width,1),e=0,f=0,g=0;
g<c.width;
g++){
var m=4*g+3;
127<d.data[m]?f++:128>d.data[m]&&f&&(this.widthMap.push(f),this.indices.push(g-f),e++,f=0)
}this.widthMap.push(f);
this.indices.push(g-f)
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
for(var c=new Audio,d=0;
d<ig.Sound.use.length;
d++){
var e=ig.Sound.use[d];
if(c.canPlayType(e.mime)){
this.format=e;
break
}
}this.format||(ig.Sound.enabled=!1)
}
},load:function(c,d,e){
var f=ig.prefix+c.replace(/[^\.]+$/,this.format.ext)+ig.nocache;
if(this.clips[c]){
if(d&&this.clips[c].length<ig.Sound.channels)for(d=this.clips[c].length;
d<
ig.Sound.channels;
d++){
var g=new Audio(f);
g.load();
this.clips[c].push(g)
}return this.clips[c][0]
}var m=new Audio(f);
e&&(m.addEventListener("canplaythrough",function s(d){
m.removeEventListener("canplaythrough",s,!1);
e(c,!0,d)
},!1),m.addEventListener("error",function(d){
e(c,!1,d)
},!1));
m.preload="auto";
m.load();
this.clips[c]=[m];
if(d)for(d=1;
d<ig.Sound.channels;
d++)g=new Audio(f),g.load(),this.clips[c].push(g);
return m
},get:function(c){
c=this.clips[c];
for(var d=0,e;
e=c[d++];
)if(e.paused||e.ended)return e.ended&&
(e.currentTime=0),e;
c[0].pause();
c[0].currentTime=0;
return c[0]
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
},add:function(c,d){
if(ig.Sound.enabled){
var e=ig.soundManager.load(c instanceof ig.Sound?c.path:c,!1);
e.loop=this._loop;
e.volume=this._volume;
e.addEventListener("ended",this._endedCallbackBound,!1);
this.tracks.push(e);
d&&(this.namedTracks[d]=e);
this.currentTrack||
(this.currentTrack=e)
}
},next:function(){
this.tracks.length&&(this.stop(),this.currentIndex=this.random?Math.floor(Math.random()*this.tracks.length):(this.currentIndex+1)%this.tracks.length,this.currentTrack=this.tracks[this.currentIndex],this.play())
},pause:function(){
this.currentTrack&&this.currentTrack.pause()
},stop:function(){
this.currentTrack&&(this.currentTrack.pause(),this.currentTrack.currentTime=0)
},play:function(c){
if(c&&this.namedTracks[c])c=this.namedTracks[c],c!=this.currentTrack&&(this.stop(),
this.currentTrack=c);
else if(!this.currentTrack)return;
this.currentTrack.play()
},getLooping:function(){
return this._loop
},setLooping:function(c){
this._loop=c;
for(var d in this.tracks)this.tracks[d].loop=c
},getVolume:function(){
return this._volume
},setVolume:function(c){
this._volume=c.limit(0,1);
for(var d in this.tracks)this.tracks[d].volume=this._volume
},fadeOut:function(c){
this.currentTrack&&(clearInterval(this._fadeInterval),this.fadeTimer=new ig.Timer(c),this._fadeInterval=setInterval(this._fadeStep.bind(this),
50))
},_fadeStep:function(){
var c=this.fadeTimer.delta().map(-this.fadeTimer.target,0,1,0).limit(0,1)*this._volume;
0.01>=c?(this.stop(),this.currentTrack.volume=this._volume,clearInterval(this._fadeInterval)):this.currentTrack.volume=c
},_endedCallback:function(){
this._loop?this.play():this.next()
}
});
ig.Sound=ig.Class.extend({
path:"",volume:1,currentClip:null,multiChannel:!0,init:function(c,d){
this.path=c;
this.multiChannel=!1!==d;
this.load()
},load:function(c){
ig.Sound.enabled?ig.ready?ig.soundManager.load(this.path,
this.multiChannel,c):ig.addResource(this):c&&c(this.path,!0)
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
resources:[],gameClass:null,status:0,done:!1,_unloaded:[],_drawStatus:0,_intervalId:0,_loadCallbackBound:null,init:function(c,d){
this.gameClass=c;
this.resources=d;
this._loadCallbackBound=this._loadCallback.bind(this);
for(var e=0;
e<this.resources.length;
e++)this._unloaded.push(this.resources[e].path)
},load:function(){
ig.system.clear("#000");
if(this.resources.length){
for(var c=
0;
c<this.resources.length;
c++)this.loadResource(this.resources[c]);
this._intervalId=setInterval(this.draw.bind(this),16)
}else this.end()
},loadResource:function(c){
c.load(this._loadCallbackBound)
},end:function(){
this.done||(this.done=!0,clearInterval(this._intervalId))
},draw:function(){

},_loadCallback:function(c,d){
if(d)this._unloaded.erase(c);
else throw"Failed to load resource: "+c;
this.status=1-this._unloaded.length/this.resources.length;
0==this._unloaded.length&&setTimeout(this.end.bind(this),250)
}
})
});

ig.baked=!0;

ig.module("impact.timer").defines(function(){
ig.Timer=ig.Class.extend({
target:0,base:0,last:0,pausedAt:0,init:function(c){
this.last=this.base=ig.Timer.time;
this.target=c||0
},set:function(c){
this.target=c||0;
this.base=ig.Timer.time;
this.pausedAt=0
},reset:function(){
this.base=ig.Timer.time;
this.pausedAt=0
},tick:function(){
var c=ig.Timer.time-this.last;
this.last=ig.Timer.time;
return this.pausedAt?0:c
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
var c=Date.now();
ig.Timer.time+=Math.min((c-ig.Timer._last)/1E3,ig.Timer.maxStep)*ig.Timer.timeScale;
ig.Timer._last=c
}
});
ig.baked=!0;

ig.module("impact.system").requires("impact.timer","impact.image").defines(function(){
ig.System=ig.Class.extend({
fps:30,width:320,height:240,realWidth:320,realHeight:240,scale:1,tick:0,animationId:0,newGameClass:null,running:!1,delegate:null,clock:null,canvas:null,context:null,init:function(c,d,e,f,g){
this.fps=d;
this.clock=new ig.Timer;
this.canvas=ig.$(c);
this.resize(e,f,g);
this.context=this.canvas.getContext("2d");
this.getDrawPos=ig.System.drawMode;
1!=this.scale&&(ig.System.scaleMode=ig.System.SCALE.CRISP);

ig.System.scaleMode(this.canvas,this.context)
},resize:function(c,d,e){
this.width=c;
this.height=d;
this.scale=e||this.scale;
this.realWidth=this.width*this.scale;
this.realHeight=this.height*this.scale;
this.canvas.width=this.realWidth;
this.canvas.height=this.realHeight
},setGame:function(c){
this.running?this.newGameClass=c:this.setGameNow(c)
},setGameNow:function(c){
ig.game=new c;
ig.system.setDelegate(ig.game)
},setDelegate:function(c){
if("function"==typeof c.run)this.delegate=c,this.startRunLoop();
else throw"System.setDelegate: No run() function in object";


},stopRunLoop:function(){
ig.clearAnimation(this.animationId);
this.running=!1
},startRunLoop:function(){
this.stopRunLoop();
this.animationId=ig.setAnimation(this.run.bind(this),this.canvas);
this.running=!0
},clear:function(c){
this.context.fillStyle=c;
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
AUTHENTIC:function(c){
return Math.round(c)*this.scale
},SMOOTH:function(c){
return Math.round(c*this.scale)
},SUBPIXEL:function(c){
return c*this.scale
}
};
ig.System.drawMode=ig.System.DRAW.SMOOTH;
ig.System.SCALE={
CRISP:function(c,d){
ig.setVendorAttribute(d,"imageSmoothingEnabled",!1);
c.style.imageRendering="-moz-crisp-edges";
c.style.imageRendering="-o-crisp-edges";
c.style.imageRendering="-webkit-optimize-contrast";
c.style.imageRendering="crisp-edges";
c.style.msInterpolationMode="nearest-neighbor"
},
SMOOTH:function(c,d){
ig.setVendorAttribute(d,"imageSmoothingEnabled",!0);
c.style.imageRendering="";
c.style.msInterpolationMode=""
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
var c=this.mousewheel.bind(this);
ig.system.canvas.addEventListener("mousewheel",c,!1);
ig.system.canvas.addEventListener("DOMMouseScroll",c,!1);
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
},mousewheel:function(c){
var d=this.bindings[0<(c.wheelDelta?c.wheelDelta:-1*c.detail)?ig.KEY.MWHEEL_UP:ig.KEY.MWHEEL_DOWN];
d&&(this.actions[d]=!0,this.presses[d]=!0,this.delayedKeyup[d]=!0,c.stopPropagation(),c.preventDefault())
},mousemove:function(c){
var d=
parseInt(ig.system.canvas.offsetWidth)||ig.system.realWidth;
ig.ua.mobile&&(d=ig.system.realWidth);
var d=ig.system.scale*(d/ig.system.realWidth),e={
left:0,top:0
};
ig.system.canvas.getBoundingClientRect&&(e=ig.system.canvas.getBoundingClientRect());
c=c.touches?c.touches[0]:c;
this.mouse.x=(c.clientX-e.left)/d;
this.mouse.y=(c.clientY-e.top)/d
},contextmenu:function(c){
this.bindings[ig.KEY.MOUSE2]&&(c.stopPropagation(),c.preventDefault())
},keydown:function(c){
var d=c.target.tagName;
if(!("INPUT"==d||"TEXTAREA"==
d))if(d="keydown"==c.type?c.keyCode:2==c.button?ig.KEY.MOUSE2:ig.KEY.MOUSE1,("touchstart"==c.type||"mousedown"==c.type)&&this.mousemove(c),d=this.bindings[d])this.actions[d]=!0,this.locks[d]||(this.presses[d]=!0,this.locks[d]=!0),c.stopPropagation(),c.preventDefault()
},keyup:function(c){
var d=c.target.tagName;
if(!("INPUT"==d||"TEXTAREA"==d))if(d=this.bindings["keyup"==c.type?c.keyCode:2==c.button?ig.KEY.MOUSE2:ig.KEY.MOUSE1])this.delayedKeyup[d]=!0,c.stopPropagation(),c.preventDefault()
},devicemotion:function(c){
this.accel=
c.accelerationIncludingGravity
},bind:function(c,d){
0>c?this.initMouse():0<c&&this.initKeyboard();
this.bindings[c]=d
},bindTouch:function(c,d){
var e=ig.$(c),f=this;
e.addEventListener("touchstart",function(c){
f.touchStart(c,d)
},!1);
e.addEventListener("touchend",function(c){
f.touchEnd(c,d)
},!1);
e.addEventListener("MSPointerDown",function(c){
f.touchStart(c,d)
},!1);
e.addEventListener("MSPointerUp",function(c){
f.touchEnd(c,d)
},!1)
},unbind:function(c){
this.delayedKeyup[this.bindings[c]]=!0;
this.bindings[c]=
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
},state:function(c){
return this.actions[c]
},pressed:function(c){
return this.presses[c]
},released:function(c){
return!!this.delayedKeyup[c]
},clearPressed:function(){
for(var c in this.delayedKeyup)this.actions[c]=!1,this.locks[c]=!1;
this.delayedKeyup={

};
this.presses={

}
},touchStart:function(c,d){
this.actions[d]=!0;
this.presses[d]=!0;
c.stopPropagation();
c.preventDefault();
return!1
},touchEnd:function(c,
d){
this.delayedKeyup[d]=!0;
c.stopPropagation();
c.preventDefault();
return!1
}
})
});
ig.baked=!0;
ig.module("impact.impact").requires("dom.ready","impact.loader","impact.system","impact.input","impact.sound").defines(function(){
ig.main=function(c,d,e,f,g,m,q){
ig.system=new ig.System(c,e,f,g,m||1);
ig.input=new ig.Input;
ig.soundManager=new ig.SoundManager;
ig.music=new ig.Music;
ig.ready=!0;
(new (q||ig.Loader)(d,ig.resources)).load()
}
});
ig.baked=!0;

ig.module("impact.animation").requires("impact.timer","impact.image").defines(function(){
ig.AnimationSheet=ig.Class.extend({
width:8,height:8,image:null,init:function(c,d,e){
this.width=d;
this.height=e;
this.image=new ig.Image(c)
}
});
ig.Animation=ig.Class.extend({
sheet:null,timer:null,sequence:[],flip:{
x:!1,y:!1
},pivot:{
x:0,y:0
},frame:0,tile:0,loopCount:0,alpha:1,angle:0,init:function(c,d,e,f){
this.sheet=c;
this.pivot={
x:c.width/2,y:c.height/2
};
this.timer=new ig.Timer;
this.frameTime=d;
this.sequence=e;

this.stop=!!f;
this.tile=this.sequence[0]
},rewind:function(){
this.timer.set();
this.frame=this.loopCount=0;
this.tile=this.sequence[0];
return this
},gotoFrame:function(c){
this.timer.set(this.frameTime*-c-1E-4);
this.update()
},gotoRandomFrame:function(){
this.gotoFrame(Math.floor(Math.random()*this.sequence.length))
},update:function(){
var c=Math.floor(this.timer.delta()/this.frameTime);
this.loopCount=Math.floor(c/this.sequence.length);
this.frame=this.stop&&0<this.loopCount?this.sequence.length-1:c%this.sequence.length;

this.tile=this.sequence[this.frame]
},draw:function(c,d){
var e=Math.max(this.sheet.width,this.sheet.height);
c>ig.system.width||d>ig.system.height||(0>c+e||0>d+e)||(1!=this.alpha&&(ig.system.context.globalAlpha=this.alpha),0==this.angle?this.sheet.image.drawTile(c,d,this.tile,this.sheet.width,this.sheet.height,this.flip.x,this.flip.y):(ig.system.context.save(),ig.system.context.translate(ig.system.getDrawPos(c+this.pivot.x),ig.system.getDrawPos(d+this.pivot.y)),ig.system.context.rotate(this.angle),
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
},init:function(c,
d,e){
this.id=++ig.Entity._lastId;
this.pos.x=this.last.x=c;
this.pos.y=this.last.y=d;
ig.merge(this,e)
},reset:function(c,d,e){
var f=this.constructor.prototype;
this.pos.x=c;
this.pos.y=d;
this.last.x=c;
this.last.y=d;
this.vel.x=f.vel.x;
this.vel.y=f.vel.y;
this.accel.x=f.accel.x;
this.accel.y=f.accel.y;
this.health=f.health;
this._killed=f._killed;
this.standing=f.standing;
this.type=f.type;
this.checkAgainst=f.checkAgainst;
this.collides=f.collides;
ig.merge(this,e)
},addAnim:function(c,d,e,f){
if(!this.animSheet)throw"No animSheet to add the animation "+
c+" to.";
d=new ig.Animation(this.animSheet,d,e,f);
this.anims[c]=d;
this.currentAnim||(this.currentAnim=d);
return d
},update:function(){
this.last.x=this.pos.x;
this.last.y=this.pos.y;
this.vel.y+=ig.game.gravity*ig.system.tick*this.gravityFactor;
this.vel.x=this.getNewVelocity(this.vel.x,this.accel.x,this.friction.x,this.maxVel.x);
this.vel.y=this.getNewVelocity(this.vel.y,this.accel.y,this.friction.y,this.maxVel.y);
var c=ig.game.collisionMap.trace(this.pos.x,this.pos.y,this.vel.x*ig.system.tick,this.vel.y*
ig.system.tick,this.size.x,this.size.y);
this.handleMovementTrace(c);
this.currentAnim&&this.currentAnim.update()
},getNewVelocity:function(c,d,e,f){
return d?(c+d*ig.system.tick).limit(-f,f):e?(d=e*ig.system.tick,0<c-d?c-d:0>c+d?c+d:0):c.limit(-f,f)
},handleMovementTrace:function(c){
this.standing=!1;
c.collision.y&&(0<this.bounciness&&Math.abs(this.vel.y)>this.minBounceVelocity?this.vel.y*=-this.bounciness:(0<this.vel.y&&(this.standing=!0),this.vel.y=0));
c.collision.x&&(this.vel.x=0<this.bounciness&&Math.abs(this.vel.x)>
this.minBounceVelocity?this.vel.x*-this.bounciness:0);
if(c.collision.slope){
var d=c.collision.slope;
if(0<this.bounciness){
var e=this.vel.x*d.nx+this.vel.y*d.ny;
this.vel.x=(this.vel.x-2*d.nx*e)*this.bounciness;
this.vel.y=(this.vel.y-2*d.ny*e)*this.bounciness
}else e=(this.vel.x*d.x+this.vel.y*d.y)/(d.x*d.x+d.y*d.y),this.vel.x=d.x*e,this.vel.y=d.y*e,d=Math.atan2(d.x,d.y),d>this.slopeStanding.min&&d<this.slopeStanding.max&&(this.standing=!0)
}this.pos=c.pos
},draw:function(){
this.currentAnim&&this.currentAnim.draw(this.pos.x-
this.offset.x-ig.game._rscreen.x,this.pos.y-this.offset.y-ig.game._rscreen.y)
},kill:function(){
ig.game.removeEntity(this)
},receiveDamage:function(c){
this.health-=c;
0>=this.health&&this.kill()
},touches:function(c){
return!(this.pos.x>=c.pos.x+c.size.x||this.pos.x+this.size.x<=c.pos.x||this.pos.y>=c.pos.y+c.size.y||this.pos.y+this.size.y<=c.pos.y)
},distanceTo:function(c){
var d=this.pos.x+this.size.x/2-(c.pos.x+c.size.x/2);
c=this.pos.y+this.size.y/2-(c.pos.y+c.size.y/2);
return Math.sqrt(d*d+c*c)
},angleTo:function(c){
return Math.atan2(c.pos.y+
c.size.y/2-(this.pos.y+this.size.y/2),c.pos.x+c.size.x/2-(this.pos.x+this.size.x/2))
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
ig.Entity.checkPair=function(c,d){
c.checkAgainst&d.type&&c.check(d);
d.checkAgainst&c.type&&d.check(c);
c.collides&&d.collides&&c.collides+d.collides>ig.Entity.COLLIDES.ACTIVE&&ig.Entity.solveCollision(c,d)
};
ig.Entity.solveCollision=
function(c,d){
var e=null;
if(c.collides==ig.Entity.COLLIDES.LITE||d.collides==ig.Entity.COLLIDES.FIXED)e=c;
else if(d.collides==ig.Entity.COLLIDES.LITE||c.collides==ig.Entity.COLLIDES.FIXED)e=d;
c.last.x+c.size.x>d.last.x&&c.last.x<d.last.x+d.size.x?(c.last.y<d.last.y?ig.Entity.seperateOnYAxis(c,d,e):ig.Entity.seperateOnYAxis(d,c,e),c.collideWith(d,"y"),d.collideWith(c,"y")):c.last.y+c.size.y>d.last.y&&c.last.y<d.last.y+d.size.y&&(c.last.x<d.last.x?ig.Entity.seperateOnXAxis(c,d,e):ig.Entity.seperateOnXAxis(d,
c,e),c.collideWith(d,"x"),d.collideWith(c,"x"))
};
ig.Entity.seperateOnXAxis=function(c,d,e){
var f=c.pos.x+c.size.x-d.pos.x;
e?(e.vel.x=-e.vel.x*e.bounciness+(c===e?d:c).vel.x,d=ig.game.collisionMap.trace(e.pos.x,e.pos.y,e==c?-f:f,0,e.size.x,e.size.y),e.pos.x=d.pos.x):(e=(c.vel.x-d.vel.x)/2,c.vel.x=-e,d.vel.x=e,e=ig.game.collisionMap.trace(c.pos.x,c.pos.y,-f/2,0,c.size.x,c.size.y),c.pos.x=Math.floor(e.pos.x),c=ig.game.collisionMap.trace(d.pos.x,d.pos.y,f/2,0,d.size.x,d.size.y),d.pos.x=Math.ceil(c.pos.x))
};

ig.Entity.seperateOnYAxis=function(c,d,e){
var f=c.pos.y+c.size.y-d.pos.y;
if(e){
d=c===e?d:c;
e.vel.y=-e.vel.y*e.bounciness+d.vel.y;
var g=0;
e==c&&Math.abs(e.vel.y-d.vel.y)<e.minBounceVelocity&&(e.standing=!0,g=d.vel.x*ig.system.tick);
c=ig.game.collisionMap.trace(e.pos.x,e.pos.y,g,e==c?-f:f,e.size.x,e.size.y);
e.pos.y=c.pos.y;
e.pos.x=c.pos.x
}else ig.game.gravity&&(d.standing||0<c.vel.y)?(e=ig.game.collisionMap.trace(c.pos.x,c.pos.y,0,-(c.pos.y+c.size.y-d.pos.y),c.size.x,c.size.y),c.pos.y=e.pos.y,0<c.bounciness&&
c.vel.y>c.minBounceVelocity?c.vel.y*=-c.bounciness:(c.standing=!0,c.vel.y=0)):(e=(c.vel.y-d.vel.y)/2,c.vel.y=-e,d.vel.y=e,g=d.vel.x*ig.system.tick,e=ig.game.collisionMap.trace(c.pos.x,c.pos.y,g,-f/2,c.size.x,c.size.y),c.pos.y=e.pos.y,c=ig.game.collisionMap.trace(d.pos.x,d.pos.y,0,f/2,d.size.x,d.size.y),d.pos.y=c.pos.y)
}
});
ig.baked=!0;

ig.module("impact.map").defines(function(){
ig.Map=ig.Class.extend({
tilesize:8,width:1,height:1,data:[[]],name:null,init:function(c,d){
this.tilesize=c;
this.data=d;
this.height=d.length;
this.width=d[0].length;
this.pxWidth=this.width*this.tilesize;
this.pxHeight=this.height*this.tilesize
},getTile:function(c,d){
var e=Math.floor(c/this.tilesize),f=Math.floor(d/this.tilesize);
return 0<=e&&e<this.width&&0<=f&&f<this.height?this.data[f][e]:0
},setTile:function(c,d,e){
c=Math.floor(c/this.tilesize);
d=Math.floor(d/
this.tilesize);
0<=c&&c<this.width&&0<=d&&d<this.height&&(this.data[d][c]=e)
}
})
});
ig.baked=!0;

ig.module("impact.collision-map").requires("impact.map").defines(function(){
ig.CollisionMap=ig.Map.extend({
lastSlope:1,tiledef:null,init:function(c,d,g){
this.parent(c,d);
this.tiledef=g||ig.CollisionMap.defaultTileDef;
for(var m in this.tiledef)m|0>this.lastSlope&&(this.lastSlope=m|0)
},trace:function(c,d,g,m,q,s){
var j={
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:c,y:d
},tile:{
x:0,y:0
}
},n=Math.ceil(Math.max(Math.abs(g),Math.abs(m))/this.tilesize);
if(1<n)for(var p=g/n,r=m/n,u=0;
u<n&&(p||r)&&!(this._traceStep(j,
c,d,p,r,q,s,g,m,u),c=j.pos.x,d=j.pos.y,j.collision.x&&(g=p=0),j.collision.y&&(m=r=0),j.collision.slope);
u++);
else this._traceStep(j,c,d,g,m,q,s,g,m,0);
return j
},_traceStep:function(c,d,g,m,q,s,j,n,p,r){
c.pos.x+=m;
c.pos.y+=q;
var u=0;
if(m){
var y=0<m?s:0,x=0>m?this.tilesize:0,u=Math.max(Math.floor(g/this.tilesize),0),A=Math.min(Math.ceil((g+j)/this.tilesize),this.height);
m=Math.floor((c.pos.x+y)/this.tilesize);
var H=Math.floor((d+y)/this.tilesize);
if(0<r||m==H||0>H||H>=this.width)H=-1;
if(0<=m&&m<this.width)for(var G=
u;
G<A&&!(-1!=H&&(u=this.data[G][H],1<u&&u<=this.lastSlope&&this._checkTileDef(c,u,d,g,n,p,s,j,H,G)));
G++)if(u=this.data[G][m],1==u||u>this.lastSlope||1<u&&this._checkTileDef(c,u,d,g,n,p,s,j,m,G)){
if(1<u&&u<=this.lastSlope&&c.collision.slope)break;
c.collision.x=!0;
c.tile.x=u;
d=c.pos.x=m*this.tilesize-y+x;
n=0;
break
}
}if(q){
y=0<q?j:0;
q=0>q?this.tilesize:0;
u=Math.max(Math.floor(c.pos.x/this.tilesize),0);
x=Math.min(Math.ceil((c.pos.x+s)/this.tilesize),this.width);
G=Math.floor((c.pos.y+y)/this.tilesize);

A=Math.floor((g+y)/this.tilesize);
if(0<r||G==A||0>A||A>=this.height)A=-1;
if(0<=G&&G<this.height)for(m=u;
m<x&&!(-1!=A&&(u=this.data[A][m],1<u&&u<=this.lastSlope&&this._checkTileDef(c,u,d,g,n,p,s,j,m,A)));
m++)if(u=this.data[G][m],1==u||u>this.lastSlope||1<u&&this._checkTileDef(c,u,d,g,n,p,s,j,m,G)){
if(1<u&&u<=this.lastSlope&&c.collision.slope)break;
c.collision.y=!0;
c.tile.y=u;
c.pos.y=G*this.tilesize-y+q;
break
}
}
},_checkTileDef:function(c,d,g,m,q,s,j,n,p,r){
var u=this.tiledef[d];
if(!u)return!1;
d=(u[2]-
u[0])*this.tilesize;
var y=(u[3]-u[1])*this.tilesize,x=u[4];
j=g+q+(0>y?j:0)-(p+u[0])*this.tilesize;
n=m+s+(0<d?n:0)-(r+u[1])*this.tilesize;
if(0<d*n-y*j){
if(0>q*-y+s*d)return x;
p=Math.sqrt(d*d+y*y);
r=y/p;
p=-d/p;
var A=j*r+n*p,u=r*A,A=p*A;
if(u*u+A*A>=q*q+s*s)return x||0.5>d*(n-s)-y*(j-q);
c.pos.x=g+q-u;
c.pos.y=m+s-A;
c.collision.slope={
x:d,y:y,nx:r,ny:p
};
return!0
}return!1
}
});
var c=1/3,d=2/3;
ig.CollisionMap.defaultTileDef={
5:[0,1,1,d,!0],6:[0,d,1,c,!0],7:[0,c,1,0,!0],3:[0,1,1,0.5,!0],4:[0,0.5,1,0,!0],2:[0,
1,1,0,!0],10:[0.5,1,1,0,!0],21:[0,1,0.5,0,!0],32:[d,1,1,0,!0],43:[c,1,d,0,!0],54:[0,1,c,0,!0],27:[0,0,1,c,!0],28:[0,c,1,d,!0],29:[0,d,1,1,!0],25:[0,0,1,0.5,!0],26:[0,0.5,1,1,!0],24:[0,0,1,1,!0],11:[0,0,0.5,1,!0],22:[0.5,0,1,1,!0],33:[0,0,c,1,!0],44:[c,0,d,1,!0],55:[d,0,1,1,!0],16:[1,c,0,0,!0],17:[1,d,0,c,!0],18:[1,1,0,d,!0],14:[1,0.5,0,0,!0],15:[1,1,0,0.5,!0],13:[1,1,0,0,!0],8:[0.5,1,0,0,!0],19:[1,1,0.5,0,!0],30:[c,1,0,0,!0],41:[d,1,c,0,!0],52:[1,1,d,0,!0],38:[1,d,0,1,!0],39:[1,c,0,d,!0],40:[1,0,
0,c,!0],36:[1,0.5,0,1,!0],37:[1,0,0,0.5,!0],35:[1,0,0,1,!0],9:[1,0,0.5,1,!0],20:[0.5,0,0,1,!0],31:[1,0,d,1,!0],42:[d,0,c,1,!0],53:[c,0,0,1,!0],12:[0,0,1,0,!1],23:[1,1,0,1,!1],34:[1,0,1,1,!1],45:[0,1,0,0,!1]
};
ig.CollisionMap.staticNoCollision={
trace:function(c,d,g,m){
return{
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:c+g,y:d+m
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

},init:function(c,d,e){
this.parent(c,d);
this.setTileset(e)
},setTileset:function(c){
this.tilesetName=c instanceof ig.Image?c.path:c;
this.tiles=new ig.Image(this.tilesetName);
this.preRenderedChunks=null
},setScreenPos:function(c,
d){
this.scroll.x=c/this.distance;
this.scroll.y=d/this.distance
},preRenderMapToChunks:function(){
var c=this.width*this.tilesize*ig.system.scale,d=this.height*this.tilesize*ig.system.scale;
this.chunkSize=Math.min(Math.max(c,d),this.chunkSize);
var e=Math.ceil(c/this.chunkSize),f=Math.ceil(d/this.chunkSize);
this.preRenderedChunks=[];
for(var g=0;
g<f;
g++){
this.preRenderedChunks[g]=[];
for(var m=0;
m<e;
m++)this.preRenderedChunks[g][m]=this.preRenderChunk(m,g,m==e-1?c-m*this.chunkSize:this.chunkSize,g==f-1?
d-g*this.chunkSize:this.chunkSize)
}
},preRenderChunk:function(c,d,e,f){
var g=e/this.tilesize/ig.system.scale+1,m=f/this.tilesize/ig.system.scale+1,q=c*this.chunkSize/ig.system.scale%this.tilesize,s=d*this.chunkSize/ig.system.scale%this.tilesize;
c=Math.floor(c*this.chunkSize/this.tilesize/ig.system.scale);
d=Math.floor(d*this.chunkSize/this.tilesize/ig.system.scale);
var j=ig.$new("canvas");
j.width=e;
j.height=f;
j.retinaResolutionEnabled=!1;
f=j.getContext("2d");
ig.System.scaleMode(j,f);
e=ig.system.context;

ig.system.context=f;
for(f=0;
f<g;
f++)for(var n=0;
n<m;
n++)if(f+c<this.width&&n+d<this.height){
var p=this.data[n+d][f+c];
p&&this.tiles.drawTile(f*this.tilesize-q,n*this.tilesize-s,p-1,this.tilesize)
}ig.system.context=e;
return j
},draw:function(){
this.tiles.loaded&&this.enabled&&(this.preRender?this.drawPreRendered():this.drawTiled())
},drawPreRendered:function(){
this.preRenderedChunks||this.preRenderMapToChunks();
var c=ig.system.getDrawPos(this.scroll.x),d=ig.system.getDrawPos(this.scroll.y);
if(this.repeat)var e=
this.width*this.tilesize*ig.system.scale,c=(c%e+e)%e,e=this.height*this.tilesize*ig.system.scale,d=(d%e+e)%e;
var e=Math.max(Math.floor(c/this.chunkSize),0),f=Math.max(Math.floor(d/this.chunkSize),0),g=Math.ceil((c+ig.system.realWidth)/this.chunkSize),m=Math.ceil((d+ig.system.realHeight)/this.chunkSize),q=this.preRenderedChunks[0].length,s=this.preRenderedChunks.length;
this.repeat||(g=Math.min(g,q),m=Math.min(m,s));
for(var j=0;
f<m;
f++){
for(var n=0,p=e;
p<g;
p++){
var r=this.preRenderedChunks[f%s][p%q],
u=-c+p*this.chunkSize-n,y=-d+f*this.chunkSize-j;
ig.system.context.drawImage(r,u,y);
ig.Image.drawCount++;
this.debugChunks&&(ig.system.context.strokeStyle="#f0f",ig.system.context.strokeRect(u,y,this.chunkSize,this.chunkSize));
this.repeat&&r.width<this.chunkSize&&u+r.width<ig.system.realWidth&&(n+=this.chunkSize-r.width,g++)
}this.repeat&&r.height<this.chunkSize&&y+r.height<ig.system.realHeight&&(j+=this.chunkSize-r.height,m++)
}
},drawTiled:function(){
for(var c=0,d=null,e=(this.scroll.x/this.tilesize).toInt(),
f=(this.scroll.y/this.tilesize).toInt(),g=this.scroll.x%this.tilesize,m=this.scroll.y%this.tilesize,q=-g-this.tilesize,g=ig.system.width+this.tilesize-g,s=ig.system.height+this.tilesize-m,j=-1,m=-m-this.tilesize;
m<s;
j++,m+=this.tilesize){
var n=j+f;
if(n>=this.height||0>n){
if(!this.repeat)continue;
n=(n%this.height+this.height)%this.height
}for(var p=-1,r=q;
r<g;
p++,r+=this.tilesize){
c=p+e;
if(c>=this.width||0>c){
if(!this.repeat)continue;
c=(c%this.width+this.width)%this.width
}if(c=this.data[n][c])(d=this.anims[c-
1])?d.draw(r,m):this.tiles.drawTile(r,m,c-1,this.tilesize)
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
},loadLevel:function(c){
this.screen={
x:0,y:0
};
this.entities=[];
this.namedEntities={

};
for(var d=0;
d<c.entities.length;
d++){
var e=c.entities[d];
this.spawnEntity(e.type,e.x,e.y,e.settings)
}this.sortEntities();
this.collisionMap=ig.CollisionMap.staticNoCollision;
this.backgroundMaps=[];
for(d=0;
d<c.layer.length;
d++)if(e=c.layer[d],"collision"==e.name)this.collisionMap=new ig.CollisionMap(e.tilesize,e.data);
else{
var f=new ig.BackgroundMap(e.tilesize,e.data,e.tilesetName);
f.anims=this.backgroundAnims[e.tilesetName]||
{

};
f.repeat=e.repeat;
f.distance=e.distance;
f.foreground=!!e.foreground;
f.preRender=!!e.preRender;
f.name=e.name;
this.backgroundMaps.push(f)
}for(d=0;
d<this.entities.length;
d++)this.entities[d].ready()
},loadLevelDeferred:function(c){
this._levelToLoad=c
},getMapByName:function(c){
if("collision"==c)return this.collisionMap;
for(var d=0;
d<this.backgroundMaps.length;
d++)if(this.backgroundMaps[d].name==c)return this.backgroundMaps[d];
return null
},getEntityByName:function(c){
return this.namedEntities[c]
},getEntitiesByType:function(c){
c=
"string"===typeof c?ig.global[c]:c;
for(var d=[],e=0;
e<this.entities.length;
e++){
var f=this.entities[e];
f instanceof c&&!f._killed&&d.push(f)
}return d
},spawnEntity:function(c,d,e,f){
var g="string"===typeof c?ig.global[c]:c;
if(!g)throw"Can't spawn entity of type "+c;
c=new g(d,e,f||{

});
this.entities.push(c);
c.name&&(this.namedEntities[c.name]=c);
return c
},sortEntities:function(){
this.entities.sort(this.sortBy)
},sortEntitiesDeferred:function(){
this._doSortEntities=!0
},removeEntity:function(c){
c.name&&
delete this.namedEntities[c.name];
c._killed=!0;
c.type=ig.Entity.TYPE.NONE;
c.checkAgainst=ig.Entity.TYPE.NONE;
c.collides=ig.Entity.COLLIDES.NEVER;
this._deferredKill.push(c)
},run:function(){
this.update();
this.draw()
},update:function(){
this._levelToLoad&&(this.loadLevel(this._levelToLoad),this._levelToLoad=null);
this.updateEntities();
this.checkEntities();
for(var c=0;
c<this._deferredKill.length;
c++)this._deferredKill[c].erase(),this.entities.erase(this._deferredKill[c]);
this._deferredKill=[];
if(this._doSortEntities||
this.autoSort)this.sortEntities(),this._doSortEntities=!1;
for(var d in this.backgroundAnims){
var c=this.backgroundAnims[d],e;
for(e in c)c[e].update()
}
},updateEntities:function(){
for(var c=0;
c<this.entities.length;
c++){
var d=this.entities[c];
d._killed||d.update()
}
},draw:function(){
this.clearColor&&ig.system.clear(this.clearColor);
this._rscreen.x=ig.system.getDrawPos(this.screen.x)/ig.system.scale;
this._rscreen.y=ig.system.getDrawPos(this.screen.y)/ig.system.scale;
var c;
for(c=0;
c<this.backgroundMaps.length;
c++){
var d=
this.backgroundMaps[c];
if(d.foreground)break;
d.setScreenPos(this.screen.x,this.screen.y);
d.draw()
}this.drawEntities();
for(c;
c<this.backgroundMaps.length;
c++)d=this.backgroundMaps[c],d.setScreenPos(this.screen.x,this.screen.y),d.draw()
},drawEntities:function(){
for(var c=0;
c<this.entities.length;
c++)this.entities[c].draw()
},checkEntities:function(){
for(var c={

},d=0;
d<this.entities.length;
d++){
var e=this.entities[d];
if(!(e.type==ig.Entity.TYPE.NONE&&e.checkAgainst==ig.Entity.TYPE.NONE&&e.collides==ig.Entity.COLLIDES.NEVER))for(var f=
{

},g=Math.floor(e.pos.y/this.cellSize),m=Math.floor((e.pos.x+e.size.x)/this.cellSize)+1,q=Math.floor((e.pos.y+e.size.y)/this.cellSize)+1,s=Math.floor(e.pos.x/this.cellSize);
s<m;
s++)for(var j=g;
j<q;
j++)if(c[s])if(c[s][j]){
for(var n=c[s][j],p=0;
p<n.length;
p++)e.touches(n[p])&&!f[n[p].id]&&(f[n[p].id]=!0,ig.Entity.checkPair(e,n[p]));
n.push(e)
}else c[s][j]=[e];
else c[s]={

},c[s][j]=[e]
}
}
});
ig.Game.SORT={
Z_INDEX:function(c,d){
return c.zIndex-d.zIndex
},POS_X:function(c,d){
return c.pos.x+c.size.x-(d.pos.x+
d.size.x)
},POS_Y:function(c,d){
return c.pos.y+c.size.y-(d.pos.y+d.size.y)
}
}
});
ig.baked=!0;

ig.module("plugins.patches.webkit-image-smoothing-patch").defines(function(){
ig.System&&(ig.System.SCALE={
CRISP:function(c,d){
d.imageSmoothingEnabled=d.msImageSmoothingEnabled=d.mozImageSmoothingEnabled=d.oImageSmoothingEnabled=!1;
c.style.imageRendering="-moz-crisp-edges";
c.style.imageRendering="-o-crisp-edges";
c.style.imageRendering="-webkit-optimize-contrast";
c.style.imageRendering="crisp-edges";
c.style.msInterpolationMode="nearest-neighbor"
},SMOOTH:function(c,d){
d.imageSmoothingEnabled=d.msImageSmoothingEnabled=
d.mozImageSmoothingEnabled=d.oImageSmoothingEnabled=!0;
c.style.imageRendering="";
c.style.msInterpolationMode=""
}
},ig.System.scaleMode=ig.System.SCALE.SMOOTH)
});
ig.baked=!0;

ig.module("plugins.patches.windowfocus-onMouseDown-patch").defines(function(){
var c=!1;
try{
c=window.self!==window.top,!1===c&&(c=0<window.frames.length)
}catch(d){
c=!0
}ig.Input.inject({
keydown:function(d){
var f=d.target.tagName;
if(!("INPUT"==f||"TEXTAREA"==f))if(f="keydown"==d.type?d.keyCode:2==d.button?ig.KEY.MOUSE2:ig.KEY.MOUSE1,c&&0>f&&window.focus(),("touchstart"==d.type||"mousedown"==d.type)&&this.mousemove(d),f=this.bindings[f])this.actions[f]=!0,this.locks[f]||(this.presses[f]=!0,this.locks[f]=
!0),d.stopPropagation(),d.preventDefault()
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
},addEvent:function(c,d,e,f){
if(this.JQUERYAVAILABLE)c.on(d,e);
else c.addEventListener(d,e,f)
},create:function(c){
return this.JQUERYAVAILABLE?$("<"+c+">"):ig.$new(c)
},getElementByClass:function(c){
return this.JQUERYAVAILABLE?$("."+c):document.getElementsByClassName(c)
},
getElementById:function(c){
return this.JQUERYAVAILABLE?0<$(c).length?$(c):null:ig.$(c)
},appendChild:function(c,d){
this.JQUERYAVAILABLE?c.append(d):c.appendChild(d)
},appendToBody:function(c){
this.JQUERYAVAILABLE?$("body").append(c):document.body.appendChild(c)
},resize:function(c,d,e){
if(this.JQUERYAVAILABLE)c.width(d.toFixed(2)),c.height(e.toFixed(2));
else{
var f=c.style.visibility;
d="width:"+d.toFixed(2)+"px;
 height:"+e.toFixed(2)+"px;
";
this.attr(c,"style",d);
c.style.visibility=f
}
},resizeOffsetLeft:function(c,
d,e,f){
if(this.JQUERYAVAILABLE)c.width(d.toFixed(2)),c.height(e.toFixed(2)),c.css("left",f);
else{
var g=c.style.visibility;
d="width:"+d.toFixed(2)+"px;
 height:"+e.toFixed(2)+"px;
 left: "+f.toFixed(2)+"px;
";
this.attr(c,"style",d);
c.style.visibility=g
}
},resizeOffset:function(c,d,e,f,g){
if(this.JQUERYAVAILABLE)c.width(d.toFixed(2)),c.height(e.toFixed(2)),c.css("left",f),c.css("top",g);
else{
var m=c.style.visibility;
d="width:"+d.toFixed(2)+"px;
 height:"+e.toFixed(2)+"px;
 left: "+f.toFixed(2)+"px;
 top: "+
g.toFixed(2)+"px;
";
this.attr(c,"style",d);
c.style.visibility=m
}
},css:function(c,d){
if(this.JQUERYAVAILABLE)c.css(d);
else{
var e="",f;
for(f in d)e+=f+":"+d[f]+";
";
this.attr(c,"style",e)
}
},getOffsets:function(c){
return this.JQUERYAVAILABLE?(c=c.offset(),{
left:c.left,top:c.top
}):{
left:c.offsetLeft,top:c.offsetTop
}
},attr:function(c,d,e){
if("undefined"===typeof e)return this.JQUERYAVAILABLE?c.attr(d):c.getAttribute(d);
this.JQUERYAVAILABLE?c.attr(d,e):c.setAttribute(d,e)
},show:function(c){
this.JQUERYAVAILABLE?
(c.show(),c.css("visibility","visible")):c&&(c.style?c.style.visibility="visible":c[0]&&(c[0].style.visibility="visible"))
},hide:function(c){
this.JQUERYAVAILABLE?(c.hide(),c.css("visibility","hidden")):c&&(c.style?c.style.visibility="hidden":c[0]&&(c[0].style.visibility="hidden"))
},getQueryVariable:function(c){
for(var d=window.location.search.substring(1).split("&"),e=0;
e<d.length;
e++){
var f=d[e].split("=");
if(decodeURIComponent(f[0])==c)return decodeURIComponent(f[1])
}
},forcedDeviceDetection:function(){
var c=
this.getQueryVariable("device");
if(c)switch(c){
case "mobile":console.log("serving mobile version ...");
ig.ua.mobile=!0;
break;
case "desktop":console.log("serving desktop version ...");
ig.ua.mobile=!1;
break;
default:console.log("serving universal version ...")
}else console.log("serving universal version ...")
},forcedDeviceRotation:function(){
var c=this.getQueryVariable("force-rotate");
if(c)switch(c){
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
Vector2=function(c,d){
this.x=c||0;
this.y=d||0
};
Vector2.prototype={
valType:"number",neg:function(){
this.x=-this.x;
this.y=-this.y;
return this
},row:function(c){
typeof c===this.valType&&(this.y=c);
return this.y
},col:function(c){
typeof c===this.valType&&(this.x=c);
return this.x
},add:function(c){
c instanceof Vector2?(this.x+=c.x,this.y+=c.y):(this.x+=c,this.y+=c);
return this
},sub:function(c){
c instanceof Vector2?(this.x-=c.x,this.y-=c.y):(this.x-=c,this.y-=
c);
return this
},mul:function(c){
c instanceof Vector2?(this.x*=c.x,this.y*=c.y):(this.x*=c,this.y*=c);
return this
},div:function(c){
c instanceof Vector2?(0!=c.x&&(this.x/=c.x),0!=c.y&&(this.y/=c.y)):0!=c&&(this.x/=c,this.y/=c);
return this
},equals:function(c){
return this.x==c.x&&this.y==c.y
},dot:function(c){
return this.x*c.x+this.y*c.y
},cross:function(c){
return this.x*c.y-this.y*c.x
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
},angleTo:function(c){
return Math.acos(this.dot(c)/(this.length()*c.length()))
},toArray:function(c){
return[this.x,this.y].slice(0,c||2)
},clone:function(){
return new Vector2(this.x,this.y)
},set:function(c,d){
this.x=c;
this.y=d;
return this
},unit:function(){
var c=this.length();
if(0<c)return new Vector2(this.x/c,this.y/c);
throw"Divide by 0 error in unitVector function of vector:"+this;

},turnRight:function(){
var c=
this.x;
this.x=-this.y;
this.y=c;
return this
},turnLeft:function(){
var c=this.x;
this.x=this.y;
this.y=-c;
return this
},rotate:function(c){
var d=this.clone();
this.x=d.x*Math.cos(c)-d.y*Math.sin(c);
this.y=d.x*Math.sin(c)+d.y*Math.cos(c);
return this
}
};
Vector2.negative=function(c){
return new Vector2(-c.x,-c.y)
};
Vector2.add=function(c,d){
return d instanceof Vector2?new Vector2(c.x+d.x,c.y+d.y):new Vector2(c.x+v,c.y+v)
};
Vector2.subtract=function(c,d){
return d instanceof Vector2?new Vector2(c.x-d.x,c.y-d.y):
new Vector2(c.x-v,c.y-v)
};
Vector2.multiply=function(c,d){
return d instanceof Vector2?new Vector2(c.x*d.x,c.y*d.y):new Vector2(c.x*v,c.y*v)
};
Vector2.divide=function(c,d){
return d instanceof Vector2?new Vector2(c.x/d.x,c.y/d.y):new Vector2(c.x/v,c.y/v)
};
Vector2.equals=function(c,d){
return c.x==d.x&&c.y==d.y
};
Vector2.dot=function(c,d){
return c.x*d.x+c.y*d.y
};
Vector2.cross=function(c,d){
return c.x*d.y-c.y*d.x
}
});
ig.baked=!0;

ig.module("plugins.handlers.size-handler").requires("plugins.data.vector").defines(function(){
ig.SizeHandler=ig.Class.extend({
portraitMode:!0,disableStretchToFitOnMobileFlag:!1,enableStretchToFitOnAntiPortraitModeFlag:!0,enableScalingLimitsOnMobileFlag:!1,minScalingOnMobile:0,maxScalingOnMobile:1,enableStretchToFitOnDesktopFlag:!1,enableScalingLimitsOnDesktopFlag:!1,minScalingOnDesktop:0,maxScalingOnDesktop:1,desktop:{
actualSize:new Vector2(window.innerWidth,window.innerHeight),actualResolution:new Vector2(960,
540)
},mobile:{
actualSize:new Vector2(window.innerWidth,window.innerHeight),actualResolution:new Vector2(540,960)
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
},init:function(c){
this.domHandler=c;
if("undefined"===typeof c)throw"undefined Dom Handler for Size Handler";
this.sizeCalcs();
this.eventListenerSetup();
this.samsungFix()
},sizeCalcs:function(){
this.windowSize=new Vector2(window.innerWidth,window.innerHeight);
if(ig.ua.mobile){
this.mobile.actualSize=new Vector2(window.innerWidth,window.innerHeight);
var c=new Vector2(this.mobile.actualResolution.x,this.mobile.actualResolution.y);
this.scaleRatioMultiplier=new Vector2(this.mobile.actualSize.x/c.x,this.mobile.actualSize.y/
c.y);
if(this.disableStretchToFitOnMobileFlag){
var d=Math.min(this.scaleRatioMultiplier.x,this.scaleRatioMultiplier.y);
this.enableScalingLimitsOnMobileFlag&&(d>this.maxScalingOnMobile&&(d=this.maxScalingOnMobile),d<this.maxScalingOnMobile&&(d=this.maxScalingOnMobile));
this.mobile.actualSize.x=c.x*d;
this.mobile.actualSize.y=c.y*d
}else this.sizeRatio.x=this.scaleRatioMultiplier.x,this.sizeRatio.y=this.scaleRatioMultiplier.y
}else this.desktop.actualSize=new Vector2(window.innerWidth,window.innerHeight),
c=new Vector2(this.desktop.actualResolution.x,this.desktop.actualResolution.y),this.scaleRatioMultiplier=new Vector2(this.desktop.actualSize.x/c.x,this.desktop.actualSize.y/c.y),this.enableStretchToFitOnDesktopFlag?(this.sizeRatio.x=this.scaleRatioMultiplier.x,this.sizeRatio.y=this.scaleRatioMultiplier.y):(d=Math.min(this.scaleRatioMultiplier.x,this.scaleRatioMultiplier.y),this.enableScalingLimitsOnDesktopFlag&&(d>this.maxScalingOnDesktop&&(d=this.maxScalingOnDesktop),d<this.minScalingOnDesktop&&
(d=this.minScalingOnDesktop)),this.desktop.actualSize.x=c.x*d,this.desktop.actualSize.y=c.y*d)
},resizeLayers:function(){
for(var c=0;
c<this.coreDivsToResize.length;
c++){
var d=ig.domHandler.getElementById(this.coreDivsToResize[c]);
if(ig.ua.mobile)if(this.disableStretchToFitOnMobileFlag){
var e=Math.floor(ig.sizeHandler.windowSize.x/2-ig.sizeHandler.mobile.actualSize.x/2),f=Math.floor(ig.sizeHandler.windowSize.y/2-ig.sizeHandler.mobile.actualSize.y/2);
0>e&&(e=0);
0>f&&(f=0);
ig.domHandler.resizeOffset(d,
Math.floor(ig.sizeHandler.mobile.actualSize.x),Math.floor(ig.sizeHandler.mobile.actualSize.y),e,f);
var g=!1;
if(this.portraitMode?window.innerHeight<window.innerWidth:window.innerHeight>window.innerWidth)if(this.enableStretchToFitOnAntiPortraitModeFlag)ig.domHandler.resizeOffset(d,Math.floor(window.innerWidth),Math.floor(window.innerHeight),0,0);
else{
var g=new Vector2(window.innerWidth/this.mobile.actualResolution.y,window.innerHeight/this.mobile.actualResolution.x),e=Math.min(g.x,g.y),g=this.mobile.actualResolution.y*
e,m=this.mobile.actualResolution.x*e,e=Math.floor(ig.sizeHandler.windowSize.x/2-g/2),f=Math.floor(ig.sizeHandler.windowSize.y/2-m/2);
0>e&&(e=0);
0>f&&(f=0);
ig.domHandler.resizeOffset(d,Math.floor(g),Math.floor(m),e,f)
}
}else ig.domHandler.resize(d,Math.floor(ig.sizeHandler.mobile.actualSize.x),Math.floor(ig.sizeHandler.mobile.actualSize.y));
else this.enableStretchToFitOnDesktopFlag?ig.domHandler.resize(d,Math.floor(ig.sizeHandler.desktop.actualSize.x),Math.floor(ig.sizeHandler.desktop.actualSize.y)):
(e=Math.floor(ig.sizeHandler.windowSize.x/2-ig.sizeHandler.desktop.actualSize.x/2),f=Math.floor(ig.sizeHandler.windowSize.y/2-ig.sizeHandler.desktop.actualSize.y/2),0>e&&(e=0),0>f&&(f=0),ig.domHandler.resizeOffset(d,Math.floor(ig.sizeHandler.desktop.actualSize.x),Math.floor(ig.sizeHandler.desktop.actualSize.y),e,f))
}for(var q in this.adsToResize)c=ig.domHandler.getElementById("#"+q),d=ig.domHandler.getElementById("#"+q+"-Box"),g=(window.innerWidth-this.adsToResize[q]["box-width"])/2+"px",e=(window.innerHeight-
this.adsToResize[q]["box-height"])/2+"px",c&&ig.domHandler.css(c,{
width:window.innerWidth,height:window.innerHeight
}),d&&ig.domHandler.css(d,{
left:g,top:e
});
for(q in this.dynamicClickableEntityDivs){
c=Math.min(ig.sizeHandler.scaleRatioMultiplier.x,ig.sizeHandler.scaleRatioMultiplier.y);
d=ig.domHandler.getElementById("#"+q);
if(ig.ua.mobile)var s=this.dynamicClickableEntityDivs[q].entity_pos_x,m=this.dynamicClickableEntityDivs[q].entity_pos_y,e=this.dynamicClickableEntityDivs[q].width,g=this.dynamicClickableEntityDivs[q].height,
f=Math.floor(s*this.scaleRatioMultiplier.x)+"px",m=Math.floor(m*this.scaleRatioMultiplier.y)+"px",e=Math.floor(e*this.scaleRatioMultiplier.x)+"px",g=Math.floor(g*this.scaleRatioMultiplier.y)+"px";
else var g=ig.domHandler.getElementById("#canvas"),g=ig.domHandler.getOffsets(g),f=g.left,j=g.top,s=this.dynamicClickableEntityDivs[q].entity_pos_x,m=this.dynamicClickableEntityDivs[q].entity_pos_y,e=this.dynamicClickableEntityDivs[q].width,g=this.dynamicClickableEntityDivs[q].height,f=Math.floor(f+s*c)+
"px",m=Math.floor(j+m*c)+"px",e=Math.floor(e*c)+"px",g=Math.floor(g*c)+"px";
ig.domHandler.css(d,{
"float":"left",position:"absolute",left:f,top:m,width:e,height:g,"z-index":3
});
this.dynamicClickableEntityDivs[q]["font-size"]&&ig.domHandler.css(d,{
"font-size":this.dynamicClickableEntityDivs[q]["font-size"]*c+"px"
})
}
},resize:function(){
this.sizeCalcs();
this.resizeLayers()
},reorient:function(){
console.log("changing orientation ...");
if(ig.ua.mobile){
var c=!1,c=this.portraitMode?window.innerHeight<window.innerWidth:
window.innerHeight>window.innerWidth,d=this.domHandler.getElementById("#orientate"),e=this.domHandler.getElementById("#game");
c?(this.domHandler.show(d),this.domHandler.hide(e),console.log("portrait"+window.innerWidth+","+window.innerHeight)):(this.domHandler.show(e),this.domHandler.hide(d),console.log("landscape"+window.innerWidth+","+window.innerHeight))
}ig.ua.mobile?(this.resize(),this.resizeAds()):this.resize()
},resizeAds:function(){
for(var c in this.adsToResize){
var d=ig.domHandler.getElementById("#"+
c),e=ig.domHandler.getElementById("#"+c+"-Box"),f=(window.innerWidth-this.adsToResize[c]["box-width"])/2+"px",g=(window.innerHeight-this.adsToResize[c]["box-height"])/2+"px";
d&&ig.domHandler.css(d,{
width:window.innerWidth,height:window.innerHeight
});
e&&ig.domHandler.css(e,{
left:f,top:g
})
}
},samsungFix:function(){
ig.ua.android&&!(4.2>parseFloat(navigator.userAgent.slice(navigator.userAgent.indexOf("Android")+8,navigator.userAgent.indexOf("Android")+11)))&&(!(0>navigator.userAgent.indexOf("GT"))&&!(0<
navigator.userAgent.indexOf("Chrome"))&&!(0<navigator.userAgent.indexOf("Firefox")))&&(document.addEventListener("touchstart",function(c){
c.preventDefault();
return!1
},!1),document.addEventListener("touchmove",function(c){
c.preventDefault();
return!1
},!1),document.addEventListener("touchend",function(c){
c.preventDefault();
return!1
},!1))
},orientationInterval:null,orientationTimeout:null,orientationHandler:function(){
this.reorient();
window.scrollTo(0,1)
},orientationDelayHandler:function(){
null==this.orientationInterval&&
(this.orientationInterval=window.setInterval(this.orientationHandler.bind(this),100));
null==this.orientationTimeout&&(this.orientationTimeout=window.setTimeout(function(){
this.clearAllIntervals()
}.bind(this),2E3))
},clearAllIntervals:function(){
window.clearInterval(this.orientationInterval);
this.orientationInterval=null;
window.clearTimeout(this.orientationTimeout);
this.orientationTimeout=null
},eventListenerSetup:function(){
ig.ua.iOS?(window.addEventListener("orientationchange",this.orientationDelayHandler.bind(this)),
window.addEventListener("resize",this.orientationDelayHandler.bind(this))):(window.addEventListener("orientationchange",this.orientationHandler.bind(this)),window.addEventListener("resize",this.orientationHandler.bind(this)));
document.ontouchmove=function(c){
window.scrollTo(0,1);
c.preventDefault()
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
},run:function(c,d){
if(this.apiAvailable[c])this.apiAvailable[c](d)
}
})
});
ig.baked=!0;

ig.module("plugins.audio.sound-player").defines(function(){
SoundPlayer=ig.Class.extend({
tagName:"SoundPlayer",stayMuteFlag:!1,debug:!1,init:function(){
this.debug&&console.log(this.tagName)
},play:function(c){
this.debug&&console.log("play sound ",c)
},stop:function(){
this.debug&&console.log("stop sound ")
},volume:function(){
this.debug&&console.log("set volume")
},mute:function(c){
this.debug&&console.log("mute");
"undefined"===typeof c?this.stayMuteFlag=!0:c&&(this.stayMuteFlag=!0)
},unmute:function(c){
this.debug&&
console.log("unmute");
"undefined"===typeof c?this.stayMuteFlag=!1:c&&(this.stayMuteFlag=!1)
}
})
});
ig.baked=!0;

ig.module("plugins.audio.impact-music-player").requires("plugins.audio.sound-player").defines(function(){
ImpactMusicPlayer=SoundPlayer.extend({
tagName:"ImpactMusicPlayer",bgmPlaying:!1,soundList:{

},init:function(c,d){
this.parent(c,d);
for(var e in c)this.soundList[e]=e,ig.music.add(c[e].path+".*",e);
d&&d.loop&&(ig.music.loop=d.loop)
},play:function(c){
this.stayMuteFlag||(this.bgmPlaying=!0,"undefined"===typeof c?ig.music.play(c):ig.music.play())
},stop:function(){
this.bgmPlaying=!1;
ig.music.pause()
},
volume:function(c){
console.log("impactmusic:",c);
ig.music.volume=0>c?0:isNaN(c)?1:1<c?1:c
},getVolume:function(){
return ig.music.volume
},mute:function(c){
this.parent(c);
this.bgmPlaying&&this.stop()
},unmute:function(c){
this.parent(c);
this.play()
}
})
});
ig.baked=!0;

ig.module("plugins.audio.impact-sound-player").requires("plugins.audio.sound-player").defines(function(){
ImpactSoundPlayer=SoundPlayer.extend({
tagName:"ImpactSoundPlayer",soundList:{

},init:function(c,d){
this.parent(c,d);
for(var e in c){
var f=new ig.Sound(c[e].path+".*");
this.soundList[e]=f
}
},play:function(c){
this.stayMuteFlag||("object"===typeof c?(console.log(c+" exists"),c.play()):"string"===typeof c&&this.soundList[c].play())
},stop:function(c){
this.parent(c);
c.stop()
},volume:function(c){
ig.soundManager.volume=
0>c?0:isNaN(c)?1:1<c?1:c
},getVolume:function(){
return ig.soundManager.volume
},mute:function(c){
this.parent(c);
ig.Sound.enabled=!1
},unmute:function(c){
this.parent(c);
ig.Sound.enabled=!0
}
})
});
ig.baked=!0;

ig.module("plugins.audio.howler-player").requires("plugins.audio.sound-player").defines(function(){
HowlerPlayer=SoundPlayer.extend({
tagName:"HowlerPlayer",soundList:{

},init:function(c,d){
this.parent(c,d);
for(var e in c){
var f=c[e].path,f=new Howl({
src:[f+"."+ig.Sound.FORMAT.OGG.ext,f+"."+ig.Sound.FORMAT.MP3.ext]
});
this.soundList[e]=f
}
},play:function(c){
this.stayMuteFlag||("object"===typeof c?c.play():"string"===typeof c&&this.soundList[c].play())
},stop:function(c){
this.parent(c);
"object"===typeof c?
c.stop():"string"===typeof c&&this.soundList[c].stop()
},volume:function(c){
for(var d in this.soundList){
if(0>c){
this.soundList[d].volume(0);
break
}isNaN(c)?this.soundList[d].volume(1):1<c?this.soundList[d].volume(1):this.soundList[d].volume(c)
}
},getVolume:function(){
for(var c in this.soundList)return this.soundList[c].volume()
},mute:function(c){
this.parent(c);
Howler.mute(!0)
},unmute:function(c){
this.parent(c);
Howler.mute(!1)
}
})
});
ig.baked=!0;

ig.module("plugins.audio.howler-music-player").requires("plugins.audio.sound-player").defines(function(){
HowlerMusicPlayer=SoundPlayer.extend({
tagName:"HowlerMusicPlayer",bgmPlaying:!1,soundList:{

},init:function(c,d){
this.parent(c,d);
for(var e in c){
var f=c[e].path,f=new Howl({
src:[f+"."+ig.Sound.FORMAT.OGG.ext,f+"."+ig.Sound.FORMAT.MP3.ext],loop:!0,autoplay:!1,onend:function(){

}.bind(this)
});
this.soundList[e]=f
}
},play:function(c){
if(!this.stayMuteFlag&&!this.bgmPlaying)if("object"===typeof c)this.bgmPlaying=
!0,c.play();
else if("string"===typeof c)this.bgmPlaying=!0,this.soundList[c].play();
else for(var d in this.soundList){
this.soundList[d].play();
this.bgmPlaying=!0;
break
}
},stop:function(c){
this.parent(c);
if(this.bgmPlaying){
for(var d in this.soundList)this.soundList[d].stop();
this.bgmPlaying=!1
}
},volume:function(c){
console.log("howler",c);
for(var d in this.soundList){
if(0>c){
this.soundList[d].volume(0);
break
}isNaN(c)?this.soundList[d].volume(1):1<c?this.soundList[d].volume(1):this.soundList[d].volume(c)
}
},
getVolume:function(){
for(var c in this.soundList)return this.soundList[c].volume()
},mute:function(c){
this.parent(c);
Howler.mute(!0)
},unmute:function(c){
this.parent(c);
Howler.mute(!1)
}
})
});
ig.baked=!0;

ig.module("plugins.audio.jukebox-player").requires("plugins.audio.sound-player").defines(function(){
JukeboxPlayer=SoundPlayer.extend({
tagName:"JukeboxPlayer",bgmPlaying:!1,soundList:{

},jukeboxPlayer:null,pausePosition:0,premuteVolume:0,minVolume:0.0010,init:function(c,d){
this.parent(c,d);
for(var e in c){
this.soundList[e]=e;
var f=c[e].path;
this.jukeboxPlayer=new jukebox.Player({
resources:[f+"."+ig.Sound.FORMAT.OGG.ext,f+"."+ig.Sound.FORMAT.MP3.ext],autoplay:!1,spritemap:{
music:{
start:c[e].startMp3,
end:c[e].endMp3,loop:!0
}
}
})
}
},play:function(){
this.stayMuteFlag||(this.bgmPlaying=!0,this.pausePosition?(console.log("resume"),this.jukeboxPlayer.resume(this.pausePosition)):(console.log("play"),this.jukeboxPlayer.play(this.jukeboxPlayer.settings.spritemap.music.start,!0)),this.premuteVolume=this.getVolume())
},stop:function(){
this.bgmPlaying=!1;
this.pausePosition=this.jukeboxPlayer.pause()
},volume:function(c){
console.log("jukebox:",c);
0>=c?this.jukeboxPlayer.setVolume(this.minVolume):isNaN(c)?this.jukeboxPlayer.setVolume(1):
1<c?this.jukeboxPlayer.setVolume(1):this.jukeboxPlayer.setVolume(c)
},getVolume:function(){
return this.jukeboxPlayer.getVolume()
},mute:function(c){
this.parent(c);
this.bgmPlaying&&(console.log("jukebox",this.premuteVolume),this.stayMuteFlag||(this.premuteVolume=this.getVolume()),this.jukeboxPlayer.pause(),this.jukeboxPlayer.setVolume(this.minVolume))
},unmute:function(c){
this.parent(c);
this.stayMuteFlag||(console.log("jukebox",this.premuteVolume),this.jukeboxPlayer.setVolume(this.premuteVolume),this.jukeboxPlayer.resume())
}
})
});

ig.baked=!0;

ig.module("plugins.audio.webaudio-music-player").requires("plugins.audio.sound-player").defines(function(){
WebaudioMusicPlayer=SoundPlayer.extend({
tagName:"WebaudioMusicPlayer",bgmPlaying:!1,isSupported:!1,muteFlag:!1,pausedTime:0,webaudio:null,useHTML5Audio:!1,audio:null,inactiveAudio:null,codecs:null,reinitOnPlay:!1,inputList:null,_volume:0.5,soundList:{

},init:function(c){
this.webaudio={
compatibility:{

},gainNode:null,buffer:null,source_loop:{

},source_once:{

}
};
try{
Howler&&Howler.ctx?this.webaudio.context=
Howler.ctx:ig&&ig.webaudio_ctx?this.webaudio.context=ig.webaudio_ctx:(this.AudioContext=window.AudioContext||window.webkitAudioContext,this.webaudio.context=new this.AudioContext,ig.webaudio_ctx=this.webaudio.context),this.isSupported=!0
}catch(d){
console.log("Web Audio API not supported in this browser."),this.webaudio=null,this.useHTML5Audio=!0
}if(this.useHTML5Audio)if("undefined"!==typeof Audio)try{
new Audio
}catch(e){
this.useHTML5Audio=!1
}else this.useHTML5Audio=!1;
this.useHTML5Audio&&(this.audio=
new Audio,this.isSupported=!0,this.initHTML5Audio(c));
if(!this.isSupported)return null;
this.webaudio&&(this.inputList=c,this.initWebAudio(c))
},initWebAudio:function(c){
ig.ua.iOS&&this.initIOSWebAudioUnlock();
this.webaudio.gainNode=this.webaudio.context.createGain();
this.webaudio.gainNode.connect(this.webaudio.context.destination);
this.webaudio.gainNode.gain.value=this._volume;
this.webaudio.buffer=null;
var d="start",e="stop",f=this.webaudio.context.createBufferSource();
"function"!==typeof f.start&&
(d="noteOn");
this.webaudio.compatibility.start=d;
"function"!==typeof f.stop&&(e="noteOff");
this.webaudio.compatibility.stop=e;
for(var g in c){
this.soundList[g]=g;
var e=c[g].path,d=e+"."+ig.Sound.FORMAT.MP3.ext,m=e+"."+ig.Sound.FORMAT.OGG.ext;
ig.ua.mobile?ig.ua.iOS&&(m=d):(e=navigator.userAgent.toLowerCase(),-1!=e.indexOf("safari")&&-1>=e.indexOf("chrome")&&(m=d),e.indexOf("win64")&&(m=d));
var q=new XMLHttpRequest;
q.open("GET",m,!0);
q.responseType="arraybuffer";
q.onload=function(){
this.webaudio.context.decodeAudioData(q.response,
function(c){
this.webaudio.buffer=c;
this.webaudio.source_loop={

};
this.bgmPlaying?this.play(null,!0):this.stop()
}.bind(this),function(){
console.log('Error decoding audio "'+m+'".')
})
}.bind(this);
q.send();
if(4==q.readyState&&"undefined"!==typeof Audio){
this.useHTML5Audio=!0;
try{
new Audio
}catch(s){
this.useHTML5Audio=!1
}this.useHTML5Audio&&(console.log("Using HTML5 Audio"),this.webaudio=null,this.audio=new Audio,this.isSupported=!0,this.initHTML5Audio(c))
}break
}
},initIOSWebAudioUnlock:function(){
if(this.webaudio){
webaudio=
this.webaudio;
var c=function(){
var d=webaudio.context,e=d.createBuffer(1,1,22050),f=d.createBufferSource();
f.buffer=e;
f.connect(d.destination);
"undefined"===typeof f.start?f.noteOn(0):f.start(0);
setTimeout(function(){
(f.playbackState===f.PLAYING_STATE||f.playbackState===f.FINISHED_STATE)&&window.removeEventListener("touchend",c,!1)
}.bind(this),0)
};
window.addEventListener("touchend",c,!1)
}
},initHTML5Audio:function(c){
if(this.useHTML5Audio&&this.audio){
var d=this.audio;
this.codecs={

};
this.codecs={
mp3:!!d.canPlayType("audio/mpeg;
").replace(/^no$/,
""),opus:!!d.canPlayType('audio/ogg;
 codecs="opus"').replace(/^no$/,""),ogg:!!d.canPlayType('audio/ogg;
 codecs="vorbis"').replace(/^no$/,""),wav:!!d.canPlayType('audio/wav;
 codecs="1"').replace(/^no$/,""),aac:!!d.canPlayType("audio/aac;
").replace(/^no$/,""),m4a:!!(d.canPlayType("audio/x-m4a;
")||d.canPlayType("audio/m4a;
")||d.canPlayType("audio/aac;
")).replace(/^no$/,""),mp4:!!(d.canPlayType("audio/x-mp4;
")||d.canPlayType("audio/mp4;
")||d.canPlayType("audio/aac;
")).replace(/^no$/,""),weba:!!d.canPlayType('audio/webm;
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
for(var e in c){
this.soundList[e]=e;
var f=c[e].path,d=f+"."+ig.Sound.FORMAT.OGG.ext,f=f+"."+ig.Sound.FORMAT.MP3.ext,g=null;
this.codecs[ig.Sound.FORMAT.OGG.ext.toLowerCase()]?g=d:this.codecs[ig.Sound.FORMAT.MP3.ext.toLowerCase()]&&(g=f);
if(g){
ig.ua.mobile?ig.ua.iOS&&(g=f):(c=navigator.userAgent.toLowerCase(),-1!=c.indexOf("safari")&&-1>=c.indexOf("chrome")&&(g=f));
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
this.bgmPlaying?this.play(null,!0):this.stop();
this.audio.removeEventListener("canplaythrough",
m,!1)
}.bind(this);
this.audio.addEventListener("canplaythrough",m,!1);
this.audio.load();
break
}
}
}
},play:function(c,d){
if(this.isSupported)if(this.bgmPlaying=!0,this.webaudio){
if(!d&&this.reinitOnPlay&&this.webaudio.source_loop.buffer==this.webaudio.buffer){
if(this.webaudio.source_loop._playing&&(this.webaudio.source_loop[this.webaudio.compatibility.stop](0),this.webaudio.source_loop._playing=!1,this.pausedTime+=this.webaudio.context.currentTime-this.webaudio.source_loop._startTime,this.pausedTime%=
this.webaudio.source_loop.buffer.duration,this.webaudio.source_loop._startTime=0,"noteOn"===this.webaudio.compatibility.start))this.webaudio.source_once[this.webaudio.compatibility.stop](0);
try{
this.webaudio.context.close();
this.webaudio.context=new this.AudioContext;
this.webaudio.gainNode=this.webaudio.context.createGain();
this.webaudio.gainNode.connect(this.webaudio.context.destination);
this.webaudio.gainNode.gain.value=this._volume;
var e="start",f="stop",g=this.webaudio.context.createBufferSource();

"function"!==typeof g.start&&(e="noteOn");
this.webaudio.compatibility.start=e;
"function"!==typeof g.stop&&(f="noteOff");
this.webaudio.compatibility.stop=f;
this.webaudio.source_loop={

};
this.play(null,!0)
}catch(m){

}
}if(this.webaudio.buffer){
if(!this.muteFlag&&(this.bgmPlaying=!0,!this.webaudio.source_loop._playing)){
this.webaudio.source_loop=this.webaudio.context.createBufferSource();
this.webaudio.source_loop.buffer=this.webaudio.buffer;
this.webaudio.source_loop.loop=!0;
this.webaudio.source_loop.connect(this.webaudio.gainNode);

if(null==c||isNaN(c))c=0,this.pausedTime&&(c=this.pausedTime);
this.webaudio.source_loop._startTime=this.webaudio.context.currentTime;
if("noteOn"===this.webaudio.compatibility.start)this.webaudio.source_once=this.webaudio.context.createBufferSource(),this.webaudio.source_once.buffer=this.webaudio.buffer,this.webaudio.source_once.connect(this.webaudio.gainNode),this.webaudio.source_once.noteGrainOn(0,c,this.webaudio.buffer.duration-c),this.webaudio.source_loop[this.webaudio.compatibility.start](this.webaudio.context.currentTime+
(this.webaudio.buffer.duration-c));
else this.webaudio.source_loop[this.webaudio.compatibility.start](0,c);
this.webaudio.source_loop._playing=!0
}
}else this.bgmPlaying=!0
}else if(this.audio){
var q=this.audio;
if(!this.muteFlag)if(this.bgmPlaying=!0,isNaN(c)&&(c=0,this.pausedTime&&(c=this.pausedTime)),e=this._duration-c,this._onEndTimer&&(clearTimeout(this._onEndTimer),this._onEndTimer=null),this._onEndTimer=setTimeout(function(){
this.audio.currentTime=0;
this.audio.pause();
this.pausedTime=0;
if(this.inactiveAudio){
var c=
this.audio;
this.audio=this.inactiveAudio;
this.inactiveAudio=c
}this.play()
}.bind(this),1E3*e+this.playDelay),4===q.readyState||!q.readyState&&navigator.isCocoonJS)q.readyState=4,q.currentTime=c,q.muted=this.muteFlag||q.muted,q.volume=this._volume,setTimeout(function(){
q.play()
},0);
else{
clearTimeout(this._onEndTimer);
this._onEndTimer=null;
var s=function(){
typeof("function"==this.play)&&(this.play(),q.removeEventListener("canplaythrough",s,!1))
}.bind(this);
q.addEventListener("canplaythrough",s,!1)
}
}
},
stop:function(){
this.bgmPlaying=!1;
if(this.isSupported)if(this.webaudio){
if(this.webaudio.source_loop._playing&&(this.webaudio.source_loop[this.webaudio.compatibility.stop](0),this.webaudio.source_loop._playing=!1,this.pausedTime+=this.webaudio.context.currentTime-this.webaudio.source_loop._startTime,this.pausedTime%=this.webaudio.source_loop.buffer.duration,this.webaudio.source_loop._startTime=0,"noteOn"===this.webaudio.compatibility.start))this.webaudio.source_once[this.webaudio.compatibility.stop](0)
}else if(this.audio){
var c=
this.audio;
4==c.readyState&&(this.pausedTime=c.currentTime,c.currentTime=0,c.pause(),clearTimeout(this._onEndTimer),this._onEndTimer=null)
}
},volume:function(c){
if(isNaN(c)||null==c)return this.getVolume();
this.isSupported&&(this._volume=c,0>this._volume?this._volume=0:1<this._volume&&(this._volume=1),this.webaudio?this.webaudio.gainNode&&(this.webaudio.gainNode.gain.value=this._volume):this.audio&&(this.audio.volume=this._volume,this.inactiveAudio&&(this.inactiveAudio.volume=this._volume)))
},getVolume:function(){
return!this.isSupported?
0:this._volume
},mute:function(c){
this.parent(c);
!1==this.muteFlag&&(this.muteFlag=!0,this.bgmPlaying&&(this.stop(),this.bgmPlaying=!0))
},unmute:function(c){
this.parent(c);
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
},swipeSound:{
path:"media/audio/play/click"
},buttonSound:{
path:"media/audio/play/button"
},successSound:{
path:"media/audio/play/success"
},ecstaticSound:{
path:"media/audio/play/ecstatic"
},confusedSound:{
path:"media/audio/play/confused"
},
grumpySound:{
path:"media/audio/play/grumpy"
},shockedSound:{
path:"media/audio/play/shocked"
},happySound:{
path:"media/audio/play/happy"
},replaySound:{
path:"media/audio/play/replay"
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
muteSFX:function(c){
this.sfxPlayer&&this.sfxPlayer.mute(c)
},muteBGM:function(c){
this.bgmPlayer&&this.bgmPlayer.mute(c)
},unmuteSFX:function(c){
this.sfxPlayer&&this.sfxPlayer.unmute(c)
},unmuteBGM:function(c){
this.bgmPlayer&&this.bgmPlayer.unmute(c)
},muteAll:function(c){
this.muteSFX(c);
this.muteBGM(c)
},unmuteAll:function(c){
this.unmuteSFX(c);
this.unmuteBGM(c)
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
var c=this.getHiddenProp();
c&&(c=c.replace(/[H|h]idden/,
"")+"visibilitychange",document.addEventListener(c,this.visChange));
window.addEventListener("pagehide",function(){
ig.soundHandler&&ig.soundHandler.forceMuteAll()
},!1);
window.addEventListener("pageshow",function(){
ig.soundHandler&&ig.soundHandler.forceUnMuteAll()
},!1)
},getHiddenProp:function(){
var c=["webkit","moz","ms","o"];
if("hidden"in document)return"hidden";
for(var d=0;
d<c.length;
d++)if(c[d]+"Hidden"in document)return c[d]+"Hidden";
return null
},isHidden:function(){
var c=this.getHiddenProp();
return!c?
!1:document[c]
},visChange:function(){
ig.soundHandler.isHidden()?ig.soundHandler&&ig.soundHandler.forceMuteAll():ig.soundHandler&&ig.soundHandler.forceUnMuteAll()
},saveVolume:function(){
this.sfxPlayer&&ig.game.io.storageSet("soundVolume",this.sfxPlayer.getVolume());
this.bgmPlayer&&ig.game.io.storageSet("musicVolume",this.bgmPlayer.getVolume())
},forceLoopBGM:function(){
var c;
if(!this.focusBlurMute&&this.bgmPlayer.bgmPlaying&&this.bgmPlayer){
var d=this.bgmPlayer.jukeboxPlayer;
if(d){
null!=window.mozInnerScreenX&&
/firefox/.test(navigator.userAgent.toLowerCase());
c=Boolean(window.chrome);
!window.chrome&&/safari/.test(navigator.userAgent.toLowerCase());
var e=0.1;
ig.ua.mobile&&(e=0.115,ig.ua.android&&(e=0.45,c&&(e=0.3)));
d.settings.spritemap.music&&(c=d.settings.spritemap.music.end-e,d.getCurrentTime()>=c&&(c=d.settings.spritemap.music.start,ig.ua.android?this.forcelooped||(d.play(c,!0),this.forcelooped=!0,setTimeout(function(){
ig.soundHandler.forcelooped=!1
},e)):d.setCurrentTime(c)))
}else"ImpactMusicPlayer"==
this.bgmPlayer.tagName&&(null!=window.mozInnerScreenX&&/firefox/.test(navigator.userAgent.toLowerCase()),c=Boolean(window.chrome),!window.chrome&&/safari/.test(navigator.userAgent.toLowerCase()),e=0.1,ig.ua.mobile&&(e=0.115,ig.ua.android&&(e=0.45,c&&(e=0.3))),d=0,"mp3"==ig.soundManager.format.ext&&(d=0.05),ig.music.currentTrack&&(c=ig.music.currentTrack.duration-e,ig.music.currentTrack.currentTime>=c&&(ig.ua.android?this.forcelooped||(ig.music.currentTrack.pause(),ig.music.currentTrack.currentTime=
d,ig.music.currentTrack.play(),this.forcelooped=!0,setTimeout(function(){
ig.soundHandler.forcelooped=!1
},e)):ig.music.currentTrack.currentTime=d)))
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
},isSet:function(c){
return null!==this.get(c)
},initUnset:function(c,d){
null===this.get(c)&&this.set(c,d)
},get:function(c){
if(!this.isCapable())return null;
try{
return JSON.parse(localStorage.getItem(c))
}catch(d){
return window.localStorage.getItem(c)
}
},
getInt:function(c){
return~~this.get(c)
},getFloat:function(c){
return parseFloat(this.get(c))
},getBool:function(c){
return!!this.get(c)
},key:function(c){
return this.isCapable()?window.localStorage.key(c):null
},set:function(c,d){
if(!this.isCapable())return null;
try{
window.localStorage.setItem(c,JSON.stringify(d))
}catch(e){
console.log(e)
}
},setHighest:function(c,d){
d>this.getFloat(c)&&this.set(c,d)
},remove:function(c){
if(!this.isCapable())return null;
window.localStorage.removeItem(c)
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
for(var c in this.bindings){
this[c]=c;
for(var d=0;
d<this.bindings[c].length;
d++)ig.input.bind(this.bindings[c][d],c)
}
},getPos:function(){
if(ig.ua.mobile)var c=ig.input.mouse.x/ig.sizeHandler.sizeRatio.x,d=ig.input.mouse.y/ig.sizeHandler.sizeRatio.y;
else c=ig.input.mouse.x,d=ig.input.mouse.y;
return new Vector2(c,d)
}
})
});

ig.baked=!0;
ig.module("plugins.io.keyboard").defines(function(){
Keyboard=ig.Class.extend({
bindings:{
jump:[ig.KEY.W,ig.KEY.UP_ARROW],moveright:[ig.KEY.D,ig.KEY.RIGHT_ARROW],moveleft:[ig.KEY.A,ig.KEY.LEFT_ARROW],shoot:[ig.KEY.S,ig.KEY.DOWN_ARROW,ig.KEY.SPACE]
},init:function(){
for(var c in this.bindings){
this[c]=c;
for(var d=0;
d<this.bindings[c].length;
d++)ig.input.bind(this.bindings[c][d],c)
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
var c=navigator.getGamepads||navigator.webkitGetGamepads;
c&&(!navigator.getGamepads&&navigator.webkitGetGamepads&&(navigator.getGamepads=navigator.webkitGetGamepads),this.list=navigator.getGamepads());
this.isSupported=c
}
},isAvailable:function(){
return this.isInit&&this.isSupported
},buttonPressed:function(c){
return"object"==typeof c?c.pressed:
1==c
},buttonDown:function(c){
if(c=this.bindings[c])this.states[c]=!0,this.downLocks[c]||(this.presses[c]=!0,this.downLocks[c]=!0)
},buttonUp:function(c){
if((c=this.bindings[c])&&this.downLocks[c]&&!this.upLocks[c])this.states[c]=!1,this.releases[c]=!0,this.upLocks[c]=!0
},clearPressed:function(){
for(var c in this.releases)this.states[c]=!1,this.downLocks[c]=!1;
this.releases={

};
this.presses={

};
this.upLocks={

}
},bind:function(c,d){
this.bindings[c]=d
},unbind:function(c){
this.releases[this.bindings[c]]=
!0;
this.bindings[c]=null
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
},state:function(c){
return this.states[c]
},pressed:function(c){
return this.presses[c]
},released:function(c){
return this.releases[c]
},clamp:function(c,d,e){
return c<d?d:c>e?e:c
},pollGamepads:function(){
if(this.isSupported){
this.leftStick.x=0;
this.leftStick.y=0;
this.rightStick.x=0;
this.rightStick.y=0;
this.list=navigator.getGamepads();
for(var c in this.bindings){
for(var d=
!1,e=0;
e<this.list.length;
e++){
var f=this.list[e];
if(f&&f.buttons&&this.buttonPressed(f.buttons[c])){
d=!0;
break
}
}d?this.buttonDown(c):this.buttonUp(c)
}for(e=0;
e<this.list.length;
e++)if((f=this.list[e])&&f.axes){
c=f.axes[ig.GAMEPADINPUT.AXIS_LEFT_JOYSTICK_X];
var d=f.axes[ig.GAMEPADINPUT.AXIS_LEFT_JOYSTICK_Y],g=f.axes[ig.GAMEPADINPUT.AXIS_RIGHT_JOYSTICK_X],f=f.axes[ig.GAMEPADINPUT.AXIS_RIGHT_JOYSTICK_Y];
this.leftStick.x+=isNaN(c)?0:c;
this.leftStick.y+=isNaN(d)?0:d;
this.rightStick.x+=isNaN(g)?0:g;
this.rightStick.y+=
isNaN(f)?0:f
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
for(var c in this.bindings)for(var d=0;
d<this.bindings[c].length;
d++)ig.gamepadInput.bind(this.bindings[c][d],c)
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
for(var c=[],d=0;
d<ig.multitouchInput.touches.length;
d++){
var e=ig.multitouchInput.touches[d];
c.push({
x:e.x,y:e.y
})
}return c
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
},touchmove:function(c){
if(ig.ua.touchDevice){
var d=parseInt(ig.system.canvas.offsetWidth)||ig.system.realWidth,e=parseInt(ig.system.canvas.offsetHeight)||
ig.system.realHeight,d=ig.system.scale*(d/ig.system.realWidth),e=ig.system.scale*(e/ig.system.realHeight);
if(c.touches){
for(;
0<this.touches.length;
)this.touches.pop();
!this.multitouchCapable&&1<c.touches.length&&(this.multitouchCapable=!0);
var f={
left:0,top:0
};
ig.system.canvas.getBoundingClientRect&&(f=ig.system.canvas.getBoundingClientRect());
for(var g=0;
g<c.touches.length;
g++){
var m=c.touches[g];
m&&this.touches.push({
x:(m.clientX-f.left)/d,y:(m.clientY-f.top)/e
})
}
}else this.windowMove(c)
}
},touchdown:function(c){
var d=
parseInt(ig.system.canvas.offsetWidth)||ig.system.realWidth,e=parseInt(ig.system.canvas.offsetHeight)||ig.system.realHeight,d=ig.system.scale*(d/ig.system.realWidth),e=ig.system.scale*(e/ig.system.realHeight);
if(window.navigator.msPointerEnabled)this.windowKeyDown(c);
else if(ig.ua.touchDevice&&c.touches){
for(;
0<this.touches.length;
)this.touches.pop();
!this.multitouchCapable&&1<c.touches.length&&(this.multitouchCapable=!0);
var f={
left:0,top:0
};
ig.system.canvas.getBoundingClientRect&&(f=ig.system.canvas.getBoundingClientRect());

for(var g=0;
g<c.touches.length;
g++){
var m=c.touches[g];
m&&this.touches.push({
x:(m.clientX-f.left)/d,y:(m.clientY-f.top)/e
})
}
}
},touchup:function(c){
var d=parseInt(ig.system.canvas.offsetWidth)||ig.system.realWidth;
parseInt(ig.system.canvas.offsetHeight);
d=ig.system.scale*(d/ig.system.realWidth);
if(window.navigator.msPointerEnabled)this.windowKeyUp(c);
else{
this.lastEventUp=c;
var e={
left:0,top:0
};
ig.system.canvas.getBoundingClientRect&&(e=ig.system.canvas.getBoundingClientRect());
if(ig.ua.touchDevice){
c=
(c.changedTouches[0].clientX-e.left)/d;
for(d=0;
d<this.touches.length;
d++)this.touches[d].x>=c-40&&this.touches[d].x<=c+40&&this.touches.splice(d,1)
}
}
},windowKeyDown:function(c){
var d=parseInt(ig.system.canvas.offsetWidth)||ig.system.realWidth,e=parseInt(ig.system.canvas.offsetHeight)||ig.system.realHeight,d=ig.system.scale*(d/ig.system.realWidth),e=ig.system.scale*(e/ig.system.realHeight);
if(window.navigator.msPointerEnabled){
var f={
left:0,top:0
};
ig.system.canvas.getBoundingClientRect&&(f=ig.system.canvas.getBoundingClientRect());

c=c.changedTouches?c.changedTouches:[c];
for(var g=0;
g<c.length;
++g){
for(var m=c[g],q="undefined"!=typeof m.identifier?m.identifier:"undefined"!=typeof m.pointerId?m.pointerId:1,s=(m.clientX-f.left)/d,m=(m.clientY-f.top)/e,j=0;
j<this.touches.length;
++j)this.touches[j].identifier==q&&this.touches.splice(j,1);
this.touches.push({
x:s,y:m,identifier:q
})
}for(d=0;
d<this.touches.length;
d++);

}
},windowKeyUp:function(c){
c="undefined"!=typeof c.identifier?c.identifier:"undefined"!=typeof c.pointerId?c.pointerId:
1;
for(var d=0;
d<this.touches.length;
++d)this.touches[d].identifier==c&&this.touches.splice(d,1);
for(;
0<this.touches.length;
)this.touches.pop()
},windowMove:function(c){
var d=parseInt(ig.system.canvas.offsetWidth)||ig.system.realWidth,e=parseInt(ig.system.canvas.offsetHeight)||ig.system.realHeight,d=ig.system.scale*(d/ig.system.realWidth),e=ig.system.scale*(e/ig.system.realHeight),f={
left:0,top:0
};
ig.system.canvas.getBoundingClientRect&&(f=ig.system.canvas.getBoundingClientRect());
if(window.navigator.msPointerEnabled)for(var g=
"undefined"!=typeof c.identifier?c.identifier:"undefined"!=typeof c.pointerId?c.pointerId:1,m=0;
m<this.touches.length;
++m)if(this.touches[m].identifier==g){
var q=(c.clientY-f.top)/e;
this.touches[m].x=(c.clientX-f.left)/d;
this.touches[m].y=q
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
},initUnset:function(c,d){
null===this.get(c)&&this.set(c,d)
},set:function(c,d){
this.tempData[c]=JSON.stringify(d)
},setHighest:function(c,d){
d>this.getFloat(c)&&this.set(c,d)
},get:function(c){
return"undefined"==typeof this.tempData[c]?null:JSON.parse(this.tempData[c])
},getInt:function(c){
return~~this.get(c)
},getFloat:function(c){
return parseFloat(this.get(c))
},
getBool:function(c){
return!!this.get(c)
},isSet:function(c){
return null!==this.get(c)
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
}catch(c){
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
},press:function(c){
return ig.input.pressed(c)||
this.gamepad&&this.gamepad.press(c)?!0:!1
},held:function(c){
return ig.input.state(c)||this.gamepad&&this.gamepad.state(c)?!0:!1
},release:function(c){
return ig.input.released(c)||this.gamepad&&this.gamepad.released(c)?!0:!1
},getClickPos:function(){
return this.mouse.getPos()
},getTouchesPos:function(){
return this.multitouch.getTouchesPos()
},checkOverlap:function(c,d,e,f,g){
return c.x>d+f||c.x<d||c.y>e+g||c.y<e?!1:!0
},_supportsLocalStorage:function(){
try{
return localStorage.setItem("test","test"),localStorage.removeItem("test"),
this.localStorageSupport="localStorage"in window&&null!==window.localStorage
}catch(c){
return this.localStorageSupport
}
},storageIsSet:function(c){
return!this.localStorageSupport?null:this.storage.isSet(c)
},storageGet:function(c){
return!this.localStorageSupport?null:this.storage.get(c)
},storageSet:function(c,d){
if(!this.localStorageSupport)return null;
this.storage.set(c,d)
},assert:function(c,d,e){
if(d!==e)throw"actualValue:"+d+" not equal to testValue:"+e+" at "+c;

}
})
});
ig.baked=!0;

ig.module("plugins.splash-loader").requires("impact.loader","impact.animation").defines(function(){
ig.SplashLoader=ig.Loader.extend({
splashDesktop:new ig.Image("media/graphics/splash/desktop/loadingdesktop.png"),splashMobile:new ig.Image("media/graphics/splash/mobile/loadingmobile.png"),loadborder:new ig.Image("media/graphics/splash/loadingborder.png",397,75),loadImage:new ig.Image("media/graphics/splash/loadingbar.png"),loadImageSize:{
x:397,y:75
},resources:[],init:function(c,d){
this.parent(c,d);

ig.apiHandler.run("MJSPreroll")
},end:function(){
this.parent();
if(ig.ua.mobile){
var c=ig.domHandler.getElementById("#play");
ig.domHandler.show(c)
}window.setTimeout("ig.system.setGame(MyGame)",1E3)
},setupCustomAnimation:function(){
this.customAnim=new ig.Animation(this.customAnim,0.05,[0,1,2,3,4,5]);
this.customAnim.currentFrame=0;
ig.loadingScreen=this;
ig.loadingScreen.animationTimer=window.setInterval("ig.loadingScreen.animate()",100)
},animate:function(){
this.customAnim.currentFrame<this.customAnim.sequence.length?
this.customAnim.currentFrame++:this.customAnim.currentFrame=0;
this.customAnim.gotoFrame(this.customAnim.currentFrame)
},draw:function(){
this._drawStatus+=(this.status-this._drawStatus)/5;
0!==this._drawStatus&&(ig.system.context.save(),ig.system.context.font="0pt SoftMarshmallow",ig.system.context.fillText(" ",0,0),ig.system.context.restore(),ig.system.context.fillStyle="#000000",ig.system.context.fillRect(0,0,ig.system.width,ig.system.height),ig.ua.mobile?(this.splashMobile.draw(0,0),this.loadImage.draw(ig.system.width/
2-193,ig.system.height/2+30,0,0,this.loadImageSize.x*this._drawStatus,this.loadImageSize.y),this.loadborder.draw(ig.system.width/2-193,ig.system.height/2+30)):(this.splashDesktop.draw(0,0),this.loadImage.draw(ig.system.width/2-199,ig.system.height/2+120,0,0,this.loadImageSize.x*this._drawStatus,this.loadImageSize.y),this.loadborder.draw(ig.system.width/2-199,ig.system.height/2+120)))
}
})
});
ig.baked=!0;

ig.module("plugins.tween").requires("impact.entity").defines(function(){
Array.prototype.indexOf||(Array.prototype.indexOf=function(c){
for(var d=0;
d<this.length;
++d)if(this[d]===c)return d;
return-1
});
ig.Entity.prototype.tweens=[];
ig.Entity.prototype._preTweenUpdate=ig.Entity.prototype.update;
ig.Entity.prototype.update=function(){
this._preTweenUpdate();
if(0<this.tweens.length){
for(var c=[],d=0;
d<this.tweens.length;
d++)this.tweens[d].update(),this.tweens[d].complete||c.push(this.tweens[d]);
this.tweens=
c
}
};
ig.Entity.prototype.tween=function(c,d,e){
c=new ig.Tween(this,c,d,e);
this.tweens.push(c);
return c
};
ig.Entity.prototype.pauseTweens=function(){
for(var c=0;
c<this.tweens.length;
c++)this.tweens[c].pause()
};
ig.Entity.prototype.resumeTweens=function(){
for(var c=0;
c<this.tweens.length;
c++)this.tweens[c].resume()
};
ig.Entity.prototype.stopTweens=function(c){
for(var d=0;
d<this.tweens.length;
d++)this.tweens[d].stop(c)
};
ig.Tween=function(c,d,e,f){
var g={

},m={

},q={

},s=0,j=!1,n=!1,p=!1;
this.duration=e;
this.paused=
this.complete=!1;
this.easing=ig.Tween.Easing.Linear.EaseNone;
this.onComplete=!1;
this.loop=this.delay=0;
this.loopCount=-1;
ig.merge(this,f);
this.loopNum=this.loopCount;
this.chain=function(c){
p=c
};
this.initEnd=function(c,d,e){
if("object"!==typeof d[c])e[c]=d[c];
else for(subprop in d[c])e[c]||(e[c]={

}),this.initEnd(subprop,d[c],e[c])
};
this.initStart=function(c,d,e,f){
if("object"!==typeof e[c])"undefined"!==typeof d[c]&&(f[c]=e[c]);
else for(subprop in e[c])f[c]||(f[c]={

}),"undefined"!==typeof d[c]&&this.initStart(subprop,
d[c],e[c],f[c])
};
this.start=function(){
this.paused=this.complete=!1;
this.loopNum=this.loopCount;
s=0;
-1==c.tweens.indexOf(this)&&c.tweens.push(this);
n=!0;
j=new ig.Timer;
for(var e in d)this.initEnd(e,d,m);
for(e in m)this.initStart(e,m,c,g),this.initDelta(e,q,c,m)
};
this.initDelta=function(c,d,e,f){
if("object"!==typeof f[c])d[c]=f[c]-e[c];
else for(subprop in f[c])d[c]||(d[c]={

}),this.initDelta(subprop,d[c],e[c],f[c])
};
this.propUpdate=function(c,d,e,f,g){
if("object"!==typeof e[c])d[c]="undefined"!=typeof e[c]?
e[c]+f[c]*g:d[c];
else for(subprop in e[c])this.propUpdate(subprop,d[c],e[c],f[c],g)
};
this.propSet=function(c,d,e){
if("object"!==typeof d[c])e[c]=d[c];
else for(subprop in d[c])e[c]||(e[c]={

}),this.propSet(subprop,d[c],e[c])
};
this.update=function(){
if(!n)return!1;
if(this.delay){
if(j.delta()<this.delay)return;
this.delay=0;
j.reset()
}if(this.paused||this.complete)return!1;
var d=(j.delta()+s)/this.duration,d=1<d?1:d,e=this.easing(d);
for(property in q)this.propUpdate(property,c,g,q,e);
if(1<=d){
if(0==this.loopNum||
!this.loop){
this.complete=!0;
if(this.onComplete)this.onComplete();
p&&p.start();
return!1
}if(this.loop==ig.Tween.Loop.Revert){
for(property in g)this.propSet(property,g,c);
s=0;
j.reset();
-1!=this.loopNum&&this.loopNum--
}else if(this.loop==ig.Tween.Loop.Reverse){
d={

};
e={

};
ig.merge(d,m);
ig.merge(e,g);
ig.merge(g,d);
ig.merge(m,e);
for(property in m)this.initDelta(property,q,c,m);
s=0;
j.reset();
-1!=this.loopNum&&this.loopNum--
}
}
};
this.pause=function(){
this.paused=!0;
j&&j.delta&&(s+=j.delta())
};
this.resume=function(){
this.paused=
!1;
j&&j.reset&&j.reset()
};
this.stop=function(c){
c&&(this.loop=this.complete=this.paused=!1,s+=e,this.update());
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
ig.Tween.Easing.Linear.EaseNone=function(c){
return c
};
ig.Tween.Easing.Quadratic.EaseIn=function(c){
return c*c
};
ig.Tween.Easing.Quadratic.EaseOut=function(c){
return-c*(c-2)
};
ig.Tween.Easing.Quadratic.EaseInOut=
function(c){
return 1>(c*=2)?0.5*c*c:-0.5*(--c*(c-2)-1)
};
ig.Tween.Easing.Cubic.EaseIn=function(c){
return c*c*c
};
ig.Tween.Easing.Cubic.EaseOut=function(c){
return--c*c*c+1
};
ig.Tween.Easing.Cubic.EaseInOut=function(c){
return 1>(c*=2)?0.5*c*c*c:0.5*((c-=2)*c*c+2)
};
ig.Tween.Easing.Quartic.EaseIn=function(c){
return c*c*c*c
};
ig.Tween.Easing.Quartic.EaseOut=function(c){
return-(--c*c*c*c-1)
};
ig.Tween.Easing.Quartic.EaseInOut=function(c){
return 1>(c*=2)?0.5*c*c*c*c:-0.5*((c-=2)*c*c*c-2)
};
ig.Tween.Easing.Quintic.EaseIn=
function(c){
return c*c*c*c*c
};
ig.Tween.Easing.Quintic.EaseOut=function(c){
return(c-=1)*c*c*c*c+1
};
ig.Tween.Easing.Quintic.EaseInOut=function(c){
return 1>(c*=2)?0.5*c*c*c*c*c:0.5*((c-=2)*c*c*c*c+2)
};
ig.Tween.Easing.Sinusoidal.EaseIn=function(c){
return-Math.cos(c*Math.PI/2)+1
};
ig.Tween.Easing.Sinusoidal.EaseOut=function(c){
return Math.sin(c*Math.PI/2)
};
ig.Tween.Easing.Sinusoidal.EaseInOut=function(c){
return-0.5*(Math.cos(Math.PI*c)-1)
};
ig.Tween.Easing.Exponential.EaseIn=function(c){
return 0==c?0:Math.pow(2,
10*(c-1))
};
ig.Tween.Easing.Exponential.EaseOut=function(c){
return 1==c?1:-Math.pow(2,-10*c)+1
};
ig.Tween.Easing.Exponential.EaseInOut=function(c){
return 0==c?0:1==c?1:1>(c*=2)?0.5*Math.pow(2,10*(c-1)):0.5*(-Math.pow(2,-10*(c-1))+2)
};
ig.Tween.Easing.Circular.EaseIn=function(c){
return-(Math.sqrt(1-c*c)-1)
};
ig.Tween.Easing.Circular.EaseOut=function(c){
return Math.sqrt(1- --c*c)
};
ig.Tween.Easing.Circular.EaseInOut=function(c){
return 1>(c/=0.5)?-0.5*(Math.sqrt(1-c*c)-1):0.5*(Math.sqrt(1-(c-=2)*c)+1)
};
ig.Tween.Easing.Elastic.EaseIn=
function(c){
var d,e=0.1,f=0.4;
if(0==c)return 0;
if(1==c)return 1;
f||(f=0.3);
!e||1>e?(e=1,d=f/4):d=f/(2*Math.PI)*Math.asin(1/e);
return-(e*Math.pow(2,10*(c-=1))*Math.sin(2*(c-d)*Math.PI/f))
};
ig.Tween.Easing.Elastic.EaseOut=function(c){
var d,e=0.1,f=0.4;
if(0==c)return 0;
if(1==c)return 1;
f||(f=0.3);
!e||1>e?(e=1,d=f/4):d=f/(2*Math.PI)*Math.asin(1/e);
return e*Math.pow(2,-10*c)*Math.sin(2*(c-d)*Math.PI/f)+1
};
ig.Tween.Easing.Elastic.EaseInOut=function(c){
var d,e=0.1,f=0.4;
if(0==c)return 0;
if(1==c)return 1;

f||(f=0.3);
!e||1>e?(e=1,d=f/4):d=f/(2*Math.PI)*Math.asin(1/e);
return 1>(c*=2)?-0.5*e*Math.pow(2,10*(c-=1))*Math.sin(2*(c-d)*Math.PI/f):0.5*e*Math.pow(2,-10*(c-=1))*Math.sin(2*(c-d)*Math.PI/f)+1
};
ig.Tween.Easing.Back.EaseIn=function(c){
return c*c*(2.70158*c-1.70158)
};
ig.Tween.Easing.Back.EaseOut=function(c){
return(c-=1)*c*(2.70158*c+1.70158)+1
};
ig.Tween.Easing.Back.EaseInOut=function(c){
return 1>(c*=2)?0.5*c*c*(3.5949095*c-2.5949095):0.5*((c-=2)*c*(3.5949095*c+2.5949095)+2)
};
ig.Tween.Easing.Bounce.EaseIn=
function(c){
return 1-ig.Tween.Easing.Bounce.EaseOut(1-c)
};
ig.Tween.Easing.Bounce.EaseOut=function(c){
return(c/=1)<1/2.75?7.5625*c*c:c<2/2.75?7.5625*(c-=1.5/2.75)*c+0.75:c<2.5/2.75?7.5625*(c-=2.25/2.75)*c+0.9375:7.5625*(c-=2.625/2.75)*c+0.984375
};
ig.Tween.Easing.Bounce.EaseInOut=function(c){
return 0.5>c?0.5*ig.Tween.Easing.Bounce.EaseIn(2*c):0.5*ig.Tween.Easing.Bounce.EaseOut(2*c-1)+0.5
};
ig.Tween.Interpolation={
Linear:function(c,d){
var e=c.length-1,f=e*d,g=Math.floor(f),m=TWEEN.Interpolation.Utils.Linear;

return 0>d?m(c[0],c[1],f):1<d?m(c[e],c[e-1],e-f):m(c[g],c[g+1>e?e:g+1],f-g)
}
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
},init:function(c,d,e){
this.parent(c,d,e);
this._offset.x=this.offset.x;
this._offset.y=this.offset.y;
this._size.x=this.size.x;
this._size.y=this.size.y;
this.setScale(this.scale.x,this.scale.y)
},draw:function(){
var c=ig.system.context;
c.save();
c.translate(ig.system.getDrawPos(this.pos.x.round()-this.offset.x-ig.game.screen.x),ig.system.getDrawPos(this.pos.y.round()-
this.offset.y-ig.game.screen.y));
c.scale(this._scale.x,this._scale.y);
null!=this.currentAnim&&this.currentAnim.draw(0,0);
c.restore()
},setScale:function(c,d){
var e=this.size.x,f=this.size.y;
this.scale.x=c||this.scale.x;
this.scale.y=d||this.scale.y;
this._scale.x=this.scale.x/ig.system.scale;
this._scale.y=this.scale.y/ig.system.scale;
this.offset.x=this._offset.x*this._scale.x;
this.offset.y=this._offset.y*this._scale.y;
this.size.x=this._size.x*this._scale.x;
this.size.y=this._size.y*this._scale.y;
this.pos.x+=
(e-this.size.x)/2;
this.pos.y+=(f-this.size.y)/2
}
})
});
ig.baked=!0;

ig.module("plugins.patches.entity-patch").requires("impact.entity").defines(function(){
ig.Entity.inject({
handleMovementTrace:function(c){
this.standing=!1;
c.collision.y&&(0<this.bounciness&&Math.abs(this.vel.y)>this.minBounceVelocity?this.vel.y*=-this.bounciness:(0<this.vel.y&&(this.standing=!0),this.vel.y=0));
c.collision.x&&(this.vel.x=0<this.bounciness&&Math.abs(this.vel.x)>this.minBounceVelocity?this.vel.x*-this.bounciness:0);
if(c.collision.slope){
var d=c.collision.slope;
if(0<this.bounciness){
var e=
this.vel.x*d.nx+this.vel.y*d.ny;
this.vel.x=(this.vel.x-2*d.nx*e)*this.bounciness;
this.vel.y=(this.vel.y-2*d.ny*e)*this.bounciness
}else e=(this.vel.x*d.x+this.vel.y*d.y)/(d.x*d.x+d.y*d.y),this.vel.x=d.x*e,this.vel.y=d.y*e,d=Math.atan2(d.x,d.y),d>this.slopeStanding.min&&d<this.slopeStanding.max&&(this.standing=!0)
}this.pos.x=c.pos.x;
this.pos.y=c.pos.y
}
})
});
ig.baked=!0;

ig.module("plugins.tweens-handler").requires("impact.entity","plugins.tween","plugins.patches.entity-patch").defines(function(){
Array.prototype.indexOf||(Array.prototype.indexOf=function(c){
for(var e=0;
e<this.length;
++e)if(this[e]===c)return e;
return-1
});
ig.TweensHandler=ig.Class.extend({
_tweens:[],_systemPausedTweens:[],init:function(){

},getAll:function(){
return this._tweens
},removeAll:function(){
this._tweens=[]
},add:function(c){
this._tweens.push(c)
},remove:function(c){
c=this._tweens.indexOf(c);

-1!==c&&this._tweens.splice(c,1)
},onSystemPause:function(){
if(0===this._tweens.length)return!1;
for(var c=0,e=null;
c<this._tweens.length;
)e=this._tweens[c],e._isPlaying&&(this._systemPausedTweens.push(e),e.pause()),c++;
return!0
},onSystemResume:function(){
if(0===this._systemPausedTweens.length)return!1;
for(var c=0;
c<this._systemPausedTweens.length;
)this._systemPausedTweens[c].resume(),c++;
this._systemPausedTweens=[];
return!0
},update:function(c,e){
if(0===this._tweens.length)return!1;
var f=0;
for(c=void 0!==
c?c:ig.game.tweens.now();
f<this._tweens.length;
)this._tweens[f].update(c)||e?f++:this._tweens.splice(f,1);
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
_onUpdateCallback:null,_onCompleteCallback:null,_onStopCallback:null,_onPauseCallback:null,_onResumeCallback:null,_currentElapsed:0,init:function(c){
this._object=c
},to:function(c,e){
this._valuesEnd=c;
void 0!==e&&(this._duration=e);
return this
},start:function(c){
if(this._isPlaying)return this;
ig.game.tweens.add(this);
this._isPlaying=!0;
this._onStartCallbackFired=!1;
this._startTime=void 0!==c?c:ig.game.tweens.now();
this._startTime+=this._delayTime;
for(var e in this._valuesEnd){
if(this._valuesEnd[e]instanceof
Array){
if(0===this._valuesEnd[e].length)continue;
this._valuesEnd[e]=[this._object[e]].concat(this._valuesEnd[e])
}void 0!==this._object[e]&&(this._valuesStart[e]=this._object[e],!1===this._valuesStart[e]instanceof Array&&(this._valuesStart[e]*=1),this._valuesStartRepeat[e]=this._valuesStart[e]||0)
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
var c=ig.game.tweens.now()-this._pauseTime;
this._startTime+=c;
ig.game.tweens.add(this);
this._isPlaying=!0;
null!==this._onResumeCallback&&this._onResumeCallback.call(this._object,this._object);

this._pauseTime=null;
return this
},end:function(){
this.update(this._startTime+this._duration);
return this
},stopChainedTweens:function(){
for(var c=0,e=this._chainedTweens.length;
c<e;
c++)this._chainedTweens[c].stop()
},delay:function(c){
this._delayTime=c;
return this
},repeat:function(c){
this._repeat=c;
return this
},repeatDelay:function(c){
this._repeatDelayTime=c;
return this
},yoyo:function(c){
this._yoyo=c;
return this
},easing:function(c){
this._easingFunction=c;
return this
},interpolation:function(c){
this._interpolationFunction=
c;
return this
},chain:function(){
this._chainedTweens=arguments;
return this
},onStart:function(c){
this._onStartCallback=c;
return this
},onUpdate:function(c){
this._onUpdateCallback=c;
return this
},onComplete:function(c){
this._onCompleteCallback=c;
return this
},onStop:function(c){
this._onStopCallback=c;
return this
},onPause:function(c){
this._onPauseCallback=c;
return this
},onResume:function(c){
this._onResumeCallback=c;
return this
},update:function(c){
var e,f,g;
if(c<this._startTime)return!0;
!1===this._onStartCallbackFired&&
(null!==this._onStartCallback&&this._onStartCallback.call(this._object,this._object),this._onStartCallbackFired=!0);
f=(c-this._startTime)/this._duration;
this._currentElapsed=f=1<f?1:f;
g=this._easingFunction(f);
for(e in this._valuesEnd)if(void 0!==this._valuesStart[e]){
var m=this._valuesStart[e]||0,q=this._valuesEnd[e];
q instanceof Array?this._object[e]=this._interpolationFunction(q,g):("string"===typeof q&&(q="+"===q.charAt(0)||"-"===q.charAt(0)?m+parseFloat(q):parseFloat(q)),"number"===typeof q&&
(this._object[e]=m+(q-m)*g))
}null!==this._onUpdateCallback&&this._onUpdateCallback.call(this._object,this._object,g);
if(1===f)if(0<this._repeat){
isFinite(this._repeat)&&this._repeat--;
for(e in this._valuesStartRepeat)"string"===typeof this._valuesEnd[e]&&(this._valuesStartRepeat[e]=_valuesStartRepeat[e]+parseFloat(_valuesEnd[e])),this._yoyo&&(f=this._valuesStartRepeat[e],this._valuesStartRepeat[e]=this._valuesEnd[e],this._valuesEnd[e]=f),this._valuesStart[e]=this._valuesStartRepeat[e];
this._yoyo&&
(this._reversed=!this._reversed);
this._startTime=void 0!==this._repeatDelayTime?c+this._repeatDelayTime:c+this._delayTime
}else{
null!==this._onCompleteCallback&&this._onCompleteCallback.call(this._object,this._object);
c=0;
for(e=this._chainedTweens.length;
c<e;
c++)this._chainedTweens[c].start(this._startTime+this._duration);
return!1
}return!0
}
});
var c=[1];
ig.Tween.Interpolation={
Linear:function(c,e){
var f=c.length-1,g=f*e,m=Math.floor(g),q=ig.Tween.Interpolation.Utils.Linear;
return 0>e?q(c[0],c[1],g):
1<e?q(c[f],c[f-1],f-g):q(c[m],c[m+1>f?f:m+1],g-m)
},Bezier:function(c,e){
for(var f=0,g=c.length-1,m=Math.pow,q=ig.Tween.Interpolation.Utils.Bernstein,s=0;
s<=g;
s++)f+=m(1-e,g-s)*m(e,s)*c[s]*q(g,s);
return f
},CatmullRom:function(c,e){
var f=c.length-1,g=f*e,m=Math.floor(g),q=ig.Tween.Interpolation.Utils.CatmullRom;
return c[0]===c[f]?(0>e&&(m=Math.floor(g=f*(1+e))),q(c[(m-1+f)%f],c[m],c[(m+1)%f],c[(m+2)%f],g-m)):0>e?c[0]-(q(c[0],c[0],c[1],c[1],-g)-c[0]):1<e?c[f]-(q(c[f],c[f],c[f-1],c[f-1],g-f)-c[f]):q(c[m?
m-1:0],c[m],c[f<m+1?f:m+1],c[f<m+2?f:m+2],g-m)
},Utils:{
Linear:function(c,e,f){
return(e-c)*f+c
},Bernstein:function(c,e){
var f=ig.Tween.Interpolation.Utils.Factorial;
return f(c)/f(e)/f(c-e)
},Factorial:function(d){
var e=1;
if(c[d])return c[d];
for(var f=d;
1<f;
f--)e*=f;
return c[d]=e
},CatmullRom:function(c,e,f,g,m){
c=0.5*(f-c);
g=0.5*(g-e);
var q=m*m;
return(2*e-2*f+c+g)*m*q+(-3*e+3*f-2*c-g)*q+c*m+e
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
}var c=getQueryVariable("webview");
if(c)switch(c){
case "true":ig.ua.is_uiwebview=!0,console.log("webview mode")
}if(c=getQueryVariable("debug"))switch(c){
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
init:function(c,d){
this.game=c;
this.levels=[];
this.currentLevel=0;
this.append(d)
},loadLevel:function(c){
for(var d in ig.sizeHandler.dynamicClickableEntityDivs){
var e=ig.domHandler.getElementById("#"+d);
ig.domHandler.hide(e)
}this.currentLevel=c;
this.game.loadLevel(this.levels[c]);
return!0
},loadLevelWithoutEntities:function(c){
this.currentLevel=c;
this.game.loadLevelWithoutEntities(this.levels[c]);
return!0
},
append:function(c){
newLevels=[];
return"object"===typeof c?(c.constructor===[].constructor?newLevels=c:newLevels[0]=c,this.levels=this.levels.concat(newLevels),!0):!1
},nextLevel:function(){
return this.currentLevel+1<this.levels.length?this.loadLevel(this.currentLevel+1):!1
},previousLevel:function(){
return 0<=this.currentLevel-1?this.loadLevel(this.currentLevel-1):!1
},jumpTo:function(c){
var d=null;
for(i=0;
i<this.levels.length;
i++)this.levels[i]==c&&(d=i);
return 0<=d?this.loadLevel(d):!1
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
},isSet:function(c){
return null!==this.get(c)
},initUnset:function(c,d){
null===this.get(c)&&this.set(c,d)
},get:function(c){
if(!this.isCapable())return null;
try{
return JSON.parse(localStorage.getItem(c))
}catch(d){
return window.localStorage.getItem(c)
}
},
getInt:function(c){
return~~this.get(c)
},getFloat:function(c){
return parseFloat(this.get(c))
},getBool:function(c){
return!!this.get(c)
},key:function(c){
return this.isCapable()?window.localStorage.key(c):null
},set:function(c,d){
if(!this.isCapable())return null;
try{
window.localStorage.setItem(c,JSON.stringify(d))
}catch(e){
console.log(e)
}
},setHighest:function(c,d){
d>this.getFloat(c)&&this.set(c,d)
},remove:function(c){
if(!this.isCapable())return null;
window.localStorage.removeItem(c)
},clear:function(){
if(!this.isCapable())return null;

window.localStorage.clear()
}
})
});
ig.baked=!0;

ig.module("plugins.textwrapper").defines(function(){
ig.Textwrapper=ig.Class.extend({
textFontSize:14,textFont:"SoftMarshmallow,SoftMarshmallow,SoftMarshmallow",textLineHeight:14,init:function(c,d){
c&&(this.textLineHeight=this.textFontSize=c);
d&&(this.textFont=d)
},wrapText:function(c,d){
if(!c||""==c||0>=d)return[];
var e=ig.system.context;
e.font=this.textFontSize+"px "+this.textFont;
var f=c.split(" "),g="",m=[];
if(1==f.length)for(var q=0;
q<c.length;
q++){
var s=g+c[q],j=e.measureText(s),j=j.width;
j>d&&
0<q?(m.push(g),g=c[q]):g=s
}else for(q=0;
q<f.length;
q++)s=g+f[q]+" ",j=e.measureText(s),j=j.width,j>d&&0<q?(m.push(g),g=f[q]+" "):g=s;
m.push(g);
return m
},drawTextList:function(c,d,e){
if(c&&c.length&&!(0>=c.length)){
var f=ig.system.context;
f.font=this.textFontSize+"px "+this.textFont;
for(var g=0,m=0;
m<c.length;
m++)f.fillText(c[m],d,e+g),g+=this.textLineHeight
}
}
})
});
ig.baked=!0;

ig.module("plugins.math.sat").defines(function(){
ig.SAT=ig.Class.extend({
init:function(){

},mtvForShapeIntersect:function(c,d){
var e=1E4,f=null,g=[],m=[];
if(c.isCircle()&&d.isCircle())g.push(c.center.subtract(d.center).normalized());
else if(d.isCircle()||c.isCircle()){
if(c.isCircle()){
var q=d;
d=c;
c=q
}for(var s=c.pointList[0],j=d.center.manhattanDistance(s),q=1;
q<c.pointList.length;
q++){
var n=c.pointList[q],p=d.center.manhattanDistance(n);
p<j&&(j=p,s=n)
}m.push(d.center.subtract(s).normalized())
}else g=
c.getNormalizedAxes(),m=d.getNormalizedAxes();
for(q=0;
q<g.length;
q++){
var s=g[q],p=c.project(s),r=d.project(s);
if(p.overlap(r)){
j=p.getOverlap(r);
if(p.contains(r)||r.contains(p))n=Math.abs(p.min-r.min),p=Math.abs(p.max-r.max),j=n<p?j+n:j+p;
j<e&&(e=j,f=s)
}else return null
}for(q=0;
q<m.length;
q++)if(s=m[q],p=c.project(s),r=d.project(s),p.overlap(r)){
j=p.getOverlap(r);
if(p.contains(r)||r.contains(p))n=Math.abs(p.min-r.min),p=Math.abs(p.max-r.max),j=n<p?j+n:j+p;
j<e&&(e=j,f=s)
}else return null;
return new ig.SAT.MTV(f,
e)
},simpleShapeIntersect:function(c,d){
var e=[],f=[];
if(c.isCircle()&&d.isCircle())e.push(c.center.subtract(d.center).normalized());
else if(d.isCircle()||c.isCircle()){
if(c.isCircle()){
var g=d;
d=c;
c=g
}for(var m=c.pointList[0],q=d.center.manhattanDistance(m),g=1;
g<c.pointList.length;
g++){
var s=c.pointList[g],j=d.center.manhattanDistance(s);
j<q&&(q=j,m=s)
}f.push(d.center.subtract(m).normalized())
}else e=c.getNormalizedAxes(),f=d.getNormalizedAxes();
for(g=0;
g<e.length;
g++)if(q=e[g],m=c.project(q),q=
d.project(q),!m.overlap(q))return!1;
for(g=0;
g<f.length;
g++)if(q=f[g],m=c.project(q),q=d.project(q),!q.overlap(m))return!1;
return!0
}
});
ig.SAT.Vector2D=ig.Class.extend({
x:0,y:0,init:function(c,d){
this.x=c;
this.y=d
},subtract:function(c){
return new ig.SAT.Vector2D(this.x-c.x,this.y-c.y)
},getNormal:function(){
return new ig.SAT.Vector2D(-this.y,this.x)
},getNormalizedNormal:function(){
return(new ig.SAT.Vector2D(-this.y,this.x)).normalized()
},normalized:function(){
var c=Math.sqrt(this.x*this.x+this.y*this.y);

return 0==c?new ig.SAT.Vector2D(0,0):new ig.SAT.Vector2D(this.x/c,this.y/c)
},distance:function(c){
var d=c.x-this.x;
c=c.y-this.y;
return Math.sqrt(d*d+c*c)
},manhattanDistance:function(c){
var d=c.x-this.x;
c=c.y-this.y;
return d*d+c*c
},dotProduct:function(c){
return this.x*c.x+this.y*c.y
},crossProduct:function(c){
return this.x*c.y-this.y*c.x
},getAngle:function(c){
return Math.atan2(this.crossProduct(c),this.dotProduct(c))
}
});
ig.SAT.Shape=ig.Class.extend({
pointList:[],center:null,init:function(c){
this.pointList=
[];
for(var d=0;
d<c.length;
d++){
var e=c[d];
this.pointList.push(new ig.SAT.Vector2D(e.x,e.y))
}
},isCircle:function(){
return!1
},getAxes:function(){
var c=[];
if(1>=this.pointList.length)return c;
if(2==this.pointList.length){
var d=this.pointList[0],e=this.pointList[1],d=d.subtract(e),d=d.getNormal();
(0!=d.x||0!=d.y)&&c.push(d);
return c
}for(var f=0;
f<this.pointList.length;
f++)d=this.pointList[f],e=this.pointList[f+1==this.pointList.length?0:f+1],d=d.subtract(e),d=d.getNormal(),(0!=d.x||0!=d.y)&&c.push(d);

return c
},getNormalizedAxes:function(){
for(var c=[],d=0;
d<this.pointList.length;
d++){
var e=this.pointList[d].subtract(this.pointList[d+1==this.pointList.length?0:d+1]).getNormalizedNormal();
(0!=e.x||0!=e.y)&&c.push(e)
}return c
},project:function(c){
return new ig.SAT.Projection(this.pointList,c)
}
});
ig.SAT.Circle=ig.SAT.Shape.extend({
center:null,radius:0,init:function(c,d){
this.center=new ig.SAT.Vector2D(c.x,c.y);
this.radius=d
},isCircle:function(){
return!0
},getAxes:function(){
return[]
},getNormalizedAxes:function(){
return[]
},
project:function(c){
var d=new ig.SAT.Projection([],c);
c=this.center.dotProduct(c);
d.min=c-this.radius;
d.max=c+this.radius;
return d
}
});
ig.SAT.Projection=ig.Class.extend({
min:null,max:null,init:function(c,d){
if(!c||0>=c.length)return this;
this.min=c[0].dotProduct(d);
this.max=c[0].dotProduct(d);
for(var e=1;
e<c.length;
e++){
var f=c[e].dotProduct(d);
this.min>f&&(this.min=f);
f>this.max&&(this.max=f)
}
},overlap:function(c){
return!(this.max<c.min||c.max<this.min)
},getOverlap:function(c){
var d=this.max-c.min;

c=c.max-this.min;
c<d&&(d=c);
return d
},contains:function(c){
var d=this.max-this.min;
if(c.max-c.min<d){
var e=this.max-c.min;
0>=e&&(e=c.max-this.min);
if(e>=d)return!0
}return!1
}
});
ig.SAT.MTV=ig.Class.extend({
axis:null,overlapAmount:0,init:function(c,d){
this.axis=c;
this.overlapAmount=d
}
})
});
ig.baked=!0;

ig.module("plugins.data.color-rgb").defines(function(){
ColorRGB=function(c,d,e,f){
this.r=c||0;
this.g=d||0;
this.b=e||0;
this.a=f||0
};
ColorRGB.prototype={
setRandomColor:function(){
this.r=Math.round(255*Math.random());
this.g=Math.round(255*Math.random());
this.b=Math.round(255*Math.random())
},getStyle:function(){
return"rgba("+this.r+","+this.g+","+this.b+","+this.a+")"
},getHex:function(){
for(var c=this.r.toString(16),d=this.g.toString(16),e=this.b.toString(16);
2>c.length;
)c="0"+c;
for(;
2>d.length;
)d="0"+
d;
for(;
2>e.length;
)e="0"+e;
return"#"+c+d+e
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
},splash:new ig.Image("branding/splash1.png"),init:function(c,d,e){
this.parent(c,d,e);
320>=ig.system.width?(this.size.x=320,this.size.y=200):(this.size.x=480,this.size.y=240);
this.pos.x=(ig.system.width-this.size.x)/
2;
this.pos.y=-this.size.y-200;
this.endPosY=(ig.system.height-this.size.y)/2;
c=this.tween({
pos:{
y:this.endPosY
}
},0.5,{
easing:ig.Tween.Easing.Bounce.EaseIn
});
d=this.tween({

},2.5,{
onComplete:function(){
ig.game.director.loadLevel(ig.game.director.currentLevel)
}
});
c.chain(d);
c.start();
this.currentAnim=this.anims.idle
},createClickableLayer:function(){
console.log("Build clickable layer");
this.checkClickableLayer("branding-splash",_SETTINGS.Branding.Logo.Link,_SETTINGS.Branding.Logo.NewWindow)
},doesClickableLayerExist:function(c){
for(k in dynamicClickableEntityDivs)if(k==
c)return!0;
return!1
},checkClickableLayer:function(c,d,e){
"undefined"==typeof wm&&(this.doesClickableLayerExist(c)?(ig.game.showOverlay([c]),$("#"+c).find("[href]").attr("href",d)):this.createClickableOutboundLayer(c,d,"media/graphics/misc/invisible.png",e))
},createClickableOutboundLayer:function(c,d,e,f){
var g=ig.$new("div");
g.id=c;
document.body.appendChild(g);
g=$("#"+g.id);
g.css("float","left");
g.css("position","absolute");
if(ig.ua.mobile){
var m=window.innerHeight/mobileHeight,q=window.innerWidth/
mobileWidth;
g.css("left",this.pos.x*q);
g.css("top",this.pos.y*m);
g.css("width",this.size.x*q);
g.css("height",this.size.y*m)
}else m=w/2-destW/2,q=h/2-destH/2,console.log(m,q),g.css("left",m+this.pos.x*multiplier),g.css("top",q+this.pos.y*multiplier),g.css("width",this.size.x*multiplier),g.css("height",this.size.y*multiplier);
f?g.html("<a target='_blank' href='"+d+"'><img style='width:100%;
height:100%' src='"+e+"'></a>"):g.html("<a href='"+d+"'><img style='width:100%;
height:100%' src='"+e+"'></a>");

dynamicClickableEntityDivs[c]={

};
dynamicClickableEntityDivs[c].width=this.size.x*multiplier;
dynamicClickableEntityDivs[c].height=this.size.y*multiplier;
dynamicClickableEntityDivs[c].entity_pos_x=this.pos.x;
dynamicClickableEntityDivs[c].entity_pos_y=this.pos.y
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

ig.module("game.entities.primary").requires("impact.entity").defines(function(){
EntityPrimary=ig.Entity.extend({
name:"primary",fnGetAngleRad:function(c,d){
return Math.atan2(d.y-c.y,d.x-c.x)
},fnGetDistance:function(c,d){
var e=c.x-d.x,f=c.y-d.y;
return Math.sqrt(e*e+f*f)
},fnGetQuadrantContext:function(){
var c=0.5*Math.PI;
return{
right:0,bottom:c,left:2*c,top:-1*c
}
},fnGetQuadrantAnimation:function(){
var c=0.5*Math.PI;
return{
right:c,bottom:2*c,left:3*c,top:0
}
},fnCtxDot:function(c,d,e,f,g){
g=g||2;
c.fillStyle=
f||"black";
c.fillRect(d-g/2,e-g/2,g,g);
c.restore()
},fnDrawText:function(c,d,e,f,g,m){
this.q=d;
this.width=e;
this.height=f;
this.textcolor=g;
this.textsize=m;
c=ig.system.context;
c.font=this.textsize;
c.textAlign="center";
c.fillStyle=this.textcolor;
c.fillText(this.q,this.width,this.height)
},totalDaysinMonth:function(){
(new Date).getMonth()
},daysInMonth:function(c,d){
return(new Date(d,c,0)).getDate()
},weekAndDay:function(){
for(var c=new Date,d=0,e=c.getTime(),f=c=c.getMonth();
f==c;
)d++,f=(new Date(e-6048E5*
d)).getMonth();
return d
},getMonthString:function(){
this.month=(new Date).getMonth();
0==this.month?this.month="January":1==this.month?this.month="February":2==this.month?this.month="March":3==this.month?this.month="April":4==this.month?this.month="May":5==this.month?this.month="June":6==this.month?this.month="July":7==this.month?this.month="August":8==this.month?this.month="September":9==this.month?this.month="October":10==this.month?this.month="November":11==this.month&&(this.month="December");
return this.month
},
getFullToday:function(){
this.objToday=new Date;
weekday="Sunday Monday Tuesday Wednesday Thursday Friday Saturday".split(" ");
dayOfWeek=weekday[this.objToday.getDay()];
domEnder=function(){
var c=this.objToday;
if(/1/.test(parseInt((c+"").charAt(0))))return"th";
c=parseInt((c+"").charAt(1));
return 1==c?"st":2==c?"nd":3==c?"rd":"th"
}();
dayOfMonth=this.today+(10>this.objToday.getDate())?"0"+this.objToday.getDate()+domEnder:this.objToday.getDate()+domEnder;
months="January February March April May June July August September October November December".split(" ");

curMonth=months[this.objToday.getMonth()];
curYear=this.objToday.getFullYear();
curHour=12<this.objToday.getHours()?this.objToday.getHours()-12:10>this.objToday.getHours()?"0"+this.objToday.getHours():this.objToday.getHours();
curMinute=10>this.objToday.getMinutes()?"0"+this.objToday.getMinutes():this.objToday.getMinutes();
curSeconds=10>this.objToday.getSeconds()?"0"+this.objToday.getSeconds():this.objToday.getSeconds();
curMeridiem=12<this.objToday.getHours()?"PM":"AM";
this.today=curHour+":"+curMinute+
"."+curSeconds+curMeridiem+" "+dayOfWeek+" "+dayOfMonth+" of "+curMonth+", "+curYear
},checkHighScoreWeek:function(){
this.high=Math.max(ig.game.firstweek[0],ig.game.firstweek[1],ig.game.firstweek[2],ig.game.firstweek[3],ig.game.firstweek[4],ig.game.firstweek[5],ig.game.firstweek[6]);
ig.game.allweek[0]=this.high;
ig.game.storage.set("plane-allweek",ig.game.allweek);
this.high=Math.max(ig.game.secondweek[0],ig.game.secondweek[1],ig.game.secondweek[2],ig.game.secondweek[3],ig.game.secondweek[4],ig.game.secondweek[5],
ig.game.secondweek[6]);
ig.game.allweek[1]=this.high;
ig.game.storage.set("plane-allweek",ig.game.allweek);
this.high=Math.max(ig.game.thirdweek[0],ig.game.thirdweek[1],ig.game.thirdweek[2],ig.game.thirdweek[3],ig.game.thirdweek[4],ig.game.thirdweek[5],ig.game.thirdweek[6]);
ig.game.allweek[2]=this.high;
ig.game.storage.set("plane-allweek",ig.game.allweek);
this.high=Math.max(ig.game.fourthweek[0],ig.game.fourthweek[1],ig.game.fourthweek[2],ig.game.fourthweek[3],ig.game.fourthweek[4],ig.game.fourthweek[5],
ig.game.fourthweek[6]);
ig.game.allweek[3]=this.high;
ig.game.storage.set("plane-allweek",ig.game.allweek);
this.high=Math.max(ig.game.fifthweek[0],ig.game.fifthweek[1],ig.game.fifthweek[2],ig.game.fifthweek[3],ig.game.fifthweek[4],ig.game.fifthweek[5],ig.game.fifthweek[6]);
ig.game.allweek[4]=this.high;
ig.game.storage.set("plane-allweek",ig.game.allweek)
},dateSet:function(c,d){
this.date=(new Date).getDate();
this.month=(new Date).getMonth();
this.week&&(ig.game.dateweek1[d]=this.date,ig.game.storage.set("plane-dateweek1",
ig.game.dateweek1));
this.week&&(ig.game.dateweek2[d]=this.date,ig.game.storage.set("plane-dateweek2",ig.game.dateweek2));
this.week&&(ig.game.dateweek3[d]=this.date,ig.game.storage.set("plane-dateweek3",ig.game.dateweek3));
this.week&&(ig.game.dateweek4[d]=this.date,ig.game.storage.set("plane-dateweek4",ig.game.dateweek4));
this.week&&(ig.game.dateweek5[d]=this.date,ig.game.storage.set("plane-dateweek5",ig.game.dateweek5))
},shuffleArray:function(c){
for(var d=c.length,e,f;
0<d;
)f=Math.floor(Math.random()*
d),d--,e=c[d],c[d]=c[f],c[f]=e;
return c
},setSAT:function(){
this.sat=[];
this.vertices=[[{
x:-205,y:0
},{
x:-63,y:-53
},{
x:-49,y:-22
},{
x:-52,y:18
},{
x:-135,y:79
},{
x:-202,y:55
}],[{
x:113,y:-97
},{
x:222,y:-48
},{
x:223,y:84
},{
x:105,y:180
},{
x:-46,y:45
},{
x:19,y:-45
}],[{
x:172,y:-189
},{
x:198,y:-170
},{
x:171,y:-55
},{
x:95,y:-73
}],[{
x:-95,y:36
},{
x:0,y:15
},{
x:92,y:43
},{
x:108,y:180
},{
x:-50,y:155
},{
x:-123,y:68
}]];
for(var c=0;
c<this.vertices.length;
c++)for(var d=0;
d<this.vertices[c].length;
d++)this.vertices[c][d].x+=this.pos.x+
0.5*this.size.x,this.vertices[c][d].y+=this.pos.y+0.5*this.size.y;
for(c=0;
c<this.vertices.length;
c++)this.sat.push(new ig.SAT.Shape(this.vertices[c]))
},showSAT:function(){
if(!0==ig.Entity._debugShowBoxes){
var c=ig.system.context;
c.lineWidth=2;
c.strokeStyle="rgb(255,0,0)";
for(var d=0;
d<this.vertices.length;
d++){
for(var e=0;
e<this.vertices[d].length;
e++){
var f=this.vertices[d][e].x,g=this.vertices[d][e].y;
0==e?(c.beginPath(),c.moveTo(f,g)):c.lineTo(f,g)
}c.closePath();
c.stroke()
}
}
},checkSAT:function(){
for(var c=
!1,d=0;
d<this.sat.length;
d++)if(ig.game.sat.simpleShapeIntersect(this.getPointerSAT(),this.sat[d])){
c=!0;
break
}return c
},getPointerSAT:function(){
return new ig.SAT.Shape([{
x:this.pointer.pos.x,y:this.pointer.pos.y
}])
},soundCheck:function(c){
return ig.soundHandler.sfxPlayer.soundList[c]._sounds[0]._ended
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button").requires("impact.entity","game.entities.primary","plugins.data.vector").defines(function(){
EntityButton=EntityPrimary.extend({
collides:ig.Entity.COLLIDES.NEVER,type:ig.Entity.TYPE.A,size:new Vector2(48,48),fillColor:null,zIndex:95E3,init:function(c,d,e){
this.parent(c,d,e);
!ig.global.wm&&!isNaN(e.zIndex)&&(this.zIndex=e.zIndex);
c=Math.floor(256*Math.random());
d=Math.floor(256*Math.random());
e=Math.floor(256*Math.random());
this.fillColor="rgba("+c+","+e+","+
d+",1)"
},clicked:function(){

},clicking:function(){

},released:function(){

}
})
});
ig.baked=!0;

ig.module("plugins.clickable-div-layer").requires("plugins.data.vector").defines(function(){
ClickableDivLayer=ig.Class.extend({
pos:new Vector2(0,0),size:new Vector2(0,0),identifier:null,invisImagePath:"media/graphics/misc/invisible.png",init:function(c){
this.pos=new Vector2(c.pos.x,c.pos.y);
this.size=new Vector2(c.size.x,c.size.y);
var d="more-games",e="www.google.com",f=!1;
c.div_layer_name&&(d=c.div_layer_name);
c.link&&(e=c.link);
c.newWindow&&(f=c.newWindow);
this.createClickableLayer(d,e,f)
},createClickableLayer:function(c,
d,e){
this.identifier=c;
var f=ig.domHandler.getElementById("#"+c);
f?(ig.domHandler.show(f),ig.domHandler.attr(f,"href",d)):this.createClickableOutboundLayer(c,d,this.invisImagePath,e)
},update:function(c,d){
this.pos.x===c&&this.pos.y===d||(ig.sizeHandler.dynamicClickableEntityDivs[this.identifier]={

},ig.sizeHandler.dynamicClickableEntityDivs[this.identifier].width=this.size.x,ig.sizeHandler.dynamicClickableEntityDivs[this.identifier].height=this.size.y,ig.sizeHandler.dynamicClickableEntityDivs[this.identifier].entity_pos_x=
this.pos.x,ig.sizeHandler.dynamicClickableEntityDivs[this.identifier].entity_pos_y=this.pos.y)
},createClickableOutboundLayer:function(c,d,e,f){
var g=ig.domHandler.create("div");
ig.domHandler.attr(g,"id",c);
var m=ig.domHandler.create("a");
f?(ig.domHandler.attr(m,"href",d),ig.domHandler.attr(m,"target","_blank")):ig.domHandler.attr(m,"href",d);
d=ig.domHandler.create("img");
ig.domHandler.css(d,{
width:"100%",height:"100%"
});
ig.domHandler.attr(d,"src",e);
e=Math.min(ig.sizeHandler.scaleRatioMultiplier.x,
ig.sizeHandler.scaleRatioMultiplier.y);
if(ig.ua.mobile){
f=Math.floor(this.pos.x*ig.sizeHandler.scaleRatioMultiplier.x)+"px";
var q=Math.floor(this.pos.y*ig.sizeHandler.scaleRatioMultiplier.y)+"px",s=Math.floor(this.size.x*ig.sizeHandler.scaleRatioMultiplier.x)+"px";
e=Math.floor(this.size.y*ig.sizeHandler.scaleRatioMultiplier.y)+"px"
}else f=ig.domHandler.getElementById("#canvas"),f=ig.domHandler.getOffsets(f),q=f.top,f=Math.floor(f.left+this.pos.x*e)+"px",q=Math.floor(q+this.pos.y*e)+"px",s=Math.floor(this.size.x*
e)+"px",e=Math.floor(this.size.y*e)+"px";
ig.domHandler.css(g,{
"float":"left",position:"absolute",left:f,top:q,width:s,height:e,"z-index":3
});
ig.domHandler.addEvent(g,"mousemove",ig.input.mousemove.bind(ig.input),!1);
ig.domHandler.appendChild(m,d);
ig.domHandler.appendChild(g,m);
ig.domHandler.appendToBody(g);
ig.sizeHandler.dynamicClickableEntityDivs[c]={

};
ig.sizeHandler.dynamicClickableEntityDivs[c].width=this.size.x;
ig.sizeHandler.dynamicClickableEntityDivs[c].height=this.size.y;
ig.sizeHandler.dynamicClickableEntityDivs[c].entity_pos_x=
this.pos.x;
ig.sizeHandler.dynamicClickableEntityDivs[c].entity_pos_y=this.pos.y
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-branding-logo").requires("game.entities.buttons.button","plugins.clickable-div-layer").defines(function(){
EntityButtonBrandingLogo=EntityButton.extend({
type:ig.Entity.TYPE.A,gravityFactor:0,logo:new ig.AnimationSheet("branding/logo.png",_SETTINGS.Branding.Logo.Width,_SETTINGS.Branding.Logo.Height),zIndex:10001,size:{
x:64,y:66
},clickableLayer:null,link:null,newWindow:!1,div_layer_name:"branding-logo",name:"brandinglogo",init:function(c,d,e){
this.parent(c,d,e);

if(!ig.global.wm){
if("undefined"==typeof wm)if(_SETTINGS.Branding.Logo.Enabled)this.size.x=_SETTINGS.Branding.Logo.Width,this.size.y=_SETTINGS.Branding.Logo.Height,this.anims.idle=new ig.Animation(this.logo,0,[0],!0),this.currentAnim=this.anims.idle,e&&e.centralize&&(this.pos.x=ig.system.width/2-this.size.x/2,console.log("centralize true ... centering branded logo ...")),_SETTINGS.Branding.Logo.LinkEnabled&&(this.link=_SETTINGS.Branding.Logo.Link,this.newWindow=_SETTINGS.Branding.Logo.NewWindow,this.clickableLayer=
new ClickableDivLayer(this));
else{
this.kill();
return
}this.div_layer_name=e.div_layer_name?e.div_layer_name:"branding-logo"
}
},show:function(){
var c=ig.domHandler.getElementById("#"+this.div_layer_name);
ig.domHandler.show(c)
},hide:function(){
var c=ig.domHandler.getElementById("#"+this.div_layer_name);
ig.domHandler.hide(c)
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
},_wmDrawBox:!0,_wmBoxColor:"rgba(0, 0, 255, 0.7)",init:function(c,d,e){
this.parent(c,d,e);
if(e)switch(console.log("settings found ... using that div layer name"),c=e.div_layer_name,console.log("settings.centralize:",e.centralize),e.centralize){
case "true":console.log("centralize true");

centralize=!0;
break;
case "false":console.log("centralize false");
centralize=!1;
break;
default:console.log("default ... centralize false"),centralize=!1
}else c="branding-logo",centralize=!1;
if("undefined"==typeof wm){
if(_SETTINGS.Branding.Logo.Enabled)try{
ig.game.spawnEntity(EntityButtonBrandingLogo,this.pos.x,this.pos.y,{
div_layer_name:c,centralize:centralize
})
}catch(f){
console.log(f)
}this.kill()
}
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-more-games").requires("game.entities.buttons.button","plugins.clickable-div-layer").defines(function(){
EntityButtonMoreGames=EntityButton.extend({
type:ig.Entity.TYPE.A,gravityFactor:0,logo:new ig.AnimationSheet("media/graphics/game/btn-more-games.png",91,74),size:{
x:91,y:74
},zIndex:750,clickableLayer:null,link:null,newWindow:!1,div_layer_name:"more-games",name:"moregames",init:function(c,d,e){
this.parent(c,d,e);
ig.global.wm||(this.div_layer_name=e.div_layer_name?
e.div_layer_name:"more-games",_SETTINGS.MoreGames.Enabled?(this.anims.idle=new ig.Animation(this.logo,0,[0],!0),this.currentAnim=this.anims.idle,_SETTINGS.MoreGames.Link&&(this.link=_SETTINGS.MoreGames.Link),_SETTINGS.MoreGames.NewWindow&&(this.newWindow=_SETTINGS.MoreGames.NewWindow),this.clickableLayer=new ClickableDivLayer(this)):this.kill())
},show:function(){
var c=ig.domHandler.getElementById("#"+this.div_layer_name);
ig.domHandler.show(c)
},hide:function(){
var c=ig.domHandler.getElementById("#"+
this.div_layer_name);
ig.domHandler.hide(c)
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
},move:0,mIconAnim:0,shieldAnim:0,titleAnim:0,shieldImage:new ig.Image("media/graphics/opening/shield.png"),mIconImage:new ig.Image("media/graphics/opening/m_icon.png"),titleImage:new ig.Image("media/graphics/opening/title.png"),init:function(c,d,e){
this.parent(c,d,e)
},ready:function(){
if(!ig.wm)if(_SETTINGS.DeveloperBranding.Splash.Enabled){
this.initTimer=new ig.Timer(0.1);

try{
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.openingSound)
}catch(c){
console.log(c)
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
var c=ig.system.context;
c.save();
var d=ig.system.width/2,e=ig.system.height/2;
c.translate(d,e);
c.rotate(this.move*Math.PI/180);
c.beginPath();

c.moveTo(0,0);
for(var f=0,g=1;
48>=g;
g+=1)c.lineTo(0+800*Math.cos(2*g*Math.PI/48),0+800*Math.sin(2*g*Math.PI/48)),f++,2==f&&(f=0,c.lineTo(0,0));
c.translate(-d,-e);
d=c.createRadialGradient(d,e,100,d,e,250);
d.addColorStop(0,"rgba(255,255,255,0.1)");
d.addColorStop(1,"rgba(0,0,0,0)");
c.fillStyle=d;
c.fill();
c.restore()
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
},kittyAnim:-1,kittyImage:new ig.Image("media/graphics/opening/kitty.png"),kittyTitleImage:new ig.Image("media/graphics/opening/kittytitle.png"),soundKey:"kittyopeningSound",init:function(c,d,e){
this.parent(c,d,e)
},ready:function(){
if(!ig.wm)if(_SETTINGS.DeveloperBranding.Splash.Enabled){
this.initTimer=new ig.Timer(0.1);
try{
ig.soundHandler.sfxPlayer.play(this.soundKey)
}catch(c){
console.log(c)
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
var c=ig.system.context.createLinearGradient(0,0,0,ig.system.height);
c.addColorStop(0,"#ffed94");
c.addColorStop(1,"#ffcd85");
ig.system.context.fillStyle=c;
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
checkAgainst:ig.Entity.TYPE.BOTH,size:new Vector2(1,1),isFirstPressed:!1,isPressed:!1,isReleased:!1,isHovering:!1,hoveringItem:null,objectArray:[],clickedObjectList:[],ignorePause:!0,zIndex:5500,check:function(c){
this.objectArray.push(c)
},clickObject:function(c){
this.isFirstPressed&&"function"==typeof c.clicked&&(c.clicked(),this.addToClickedObjectList(c));
this.isPressed&&!this.isReleased&&
"function"==typeof c.clicking&&c.clicking();
this.isReleased&&"function"==typeof c.released&&(c.released(),this.removeFromClickedObjectList(c))
},refreshPos:function(){
this.pos=ig.game.io.getClickPos()
},update:function(){
this.parent();
this.refreshPos();
var c=null,d=-1;
for(a=this.objectArray.length-1;
-1<a;
a--)this.objectArray[a].zIndex>d&&(d=this.objectArray[a].zIndex,c=this.objectArray[a]);
if(null!=c)null!=this.hoveringItem?this.hoveringItem!=c&&("function"==typeof this.hoveringItem.leave&&this.hoveringItem.leave(),
"function"==typeof c.over&&c.over()):"function"==typeof c.over&&c.over(),this.hoveringItem=c,this.clickObject(c),this.objectArray=[];
else if(null!=this.hoveringItem&&"function"==typeof this.hoveringItem.leave&&(this.hoveringItem.leave(),this.hoveringItem=null),this.isReleased){
for(c=0;
c<this.clickedObjectList.length;
c++)d=this.clickedObjectList[c],"function"==typeof d.releasedOutside&&d.releasedOutside();
this.clickedObjectList=[]
}this.isFirstPressed=ig.input.pressed("click");
this.isReleased=ig.input.released("click");

this.isPressed=ig.input.state("click")
},addToClickedObjectList:function(c){
this.clickedObjectList.push(c)
},removeFromClickedObjectList:function(c){
for(var d=[],e=0;
e<this.clickedObjectList.length;
e++){
var f=this.clickedObjectList[e];
f!=c&&d.push(f)
}this.clickedObjectList=d
}
})
});
ig.baked=!0;

ig.module("game.entities.pointer-selector").requires("game.entities.pointer").defines(function(){
EntityPointerSelector=EntityPointer.extend({
zIndex:1E3,_wmDrawBox:!0,_wmBoxColor:"rgba(0, 0, 255, 0.7)",size:{
x:20,y:20
},init:function(c,d,e){
this.parent(c,d,e)
}
})
});
ig.baked=!0;

ig.module("game.entities.select").requires("impact.entity").defines(function(){
EntitySelect=ig.Entity.extend({
type:ig.Entity.TYPE.B,checkAgainst:ig.Entity.TYPE.A,collides:ig.Entity.COLLIDES.NEVER,canSelect:!1,canSelectTimerDuration:0.35,zIndex:99999,isHovering:!1,isSelected:!1,init:function(c,d,e){
this.parent(c,d,e);
this.canSelectTimer=new ig.Timer(this.canSelectTimerDuration)
},doesClickableLayerExist:function(c){
for(k in dynamicClickableEntityDivs)if(k==c)return!0;
return!1
},checkClickableLayer:function(c,
d,e){
"undefined"==typeof wm&&(this.doesClickableLayerExist(c)?(ig.game.showOverlay([c]),$("#"+c).find("[href]").attr("href",d)):this.createClickableOutboundLayer(c,d,"media/graphics/misc/invisible.png",e))
},createClickableOutboundLayer:function(c,d,e,f){
var g=ig.$new("div");
g.id=c;
document.body.appendChild(g);
$("#"+g.id).css("float","left");
$("#"+g.id).css("width",this.size.x*multiplier);
$("#"+g.id).css("height",this.size.y*multiplier);
$("#"+g.id).css("position","absolute");
var m=w/2-destW/2,q=h/
2-destH/2;
w==mobileWidth?($("#"+g.id).css("left",this.pos.x),$("#"+g.id).css("top",this.pos.y)):($("#"+g.id).css("left",m+this.pos.x*multiplier),$("#"+g.id).css("top",q+this.pos.y*multiplier));
f?$("#"+g.id).html("<a target='_blank' href='"+d+"'><img style='width:100%;
height:100%' src='"+e+"'></a>"):$("#"+g.id).html("<a href='"+d+"'><img style='width:100%;
height:100%' src='"+e+"'></a>");
dynamicClickableEntityDivs[c]={

};
dynamicClickableEntityDivs[c].width=$("#"+g.id).width();
dynamicClickableEntityDivs[c].height=
$("#"+g.id).height();
dynamicClickableEntityDivs[c].entity_pos_x=this.pos.x;
dynamicClickableEntityDivs[c].entity_pos_y=this.pos.y
},hovered:function(){
this.isHovering=!0;
this.dehoverOthers()
},dehoverOthers:function(){
var c=ig.game.getEntitiesByType(EntitySelect);
for(i=0;
i<c.length;
i++)c[i]!=this&&(c[i].isHovering=!1)
},deselectOthers:function(){
var c=ig.game.getEntitiesByType(EntitySelect);
for(i=0;
i<c.length;
i++)c[i]!=this&&(c[i].isSelected=!1)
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

ig.module("game.entities.settings.settings").requires("impact.game").defines(function(){
ig.Game.inject({
settings:{
zIndex:{
controller:0,background:1,foreground:2,player:3,buble:4,swipe:3E3,border:3001,red:3002,star:3003,text:3004,fade:3500,pop:4E3,pophow:6E3,button:5E3
},colours:{

},position:{
buttonPause:{
x:50,y:50
}
}
}
})
});
ig.baked=!0;

ig.module("game.entities.settings.controller").requires("game.entities.primary").defines(function(){
EntityController=EntityPrimary.extend({
init:function(){
ig.game.controller=this
}
})
});
ig.baked=!0;

ig.module("game.entities.settings.swipe-overlay").requires("game.entities.primary","game.entities.settings.controller").defines(function(){
EntitySwipeOverlay=EntityPrimary.extend({
name:"swipe",size:{
x:960,y:540
},type:ig.Entity.TYPE.B,swipeon:!1,init:function(c,d,e){
this.parent(c,d,e);
this.swipeon=!0;
ig.global.wm||(ig.game.settings.zIndex.swipe,ig.ua.mobile?(this.size.x=540,this.size.y=960):(this.size.x=960,this.size.y=540));
ig.game.sortEntitiesDeferred()
},update:function(){
this.parent()
},clicked:function(){
!0==
this.swipeon&&(this.pointer=ig.game.getEntitiesByType(EntityPointer)[0],this.posStart={
x:this.pointer.pos.x,y:this.pointer.pos.y
})
},clicking:function(){
!0==this.swipeon&&(this.posEnd={
x:this.pointer.pos.x,y:this.pointer.pos.y
},this.distance=ig.game.controller.fnGetDistance(this.posStart,this.posEnd))
},released:function(){
50<=this.distance&&!0==this.swipeon&&ig.soundHandler.sfxPlayer.play(this.sfxSwipe)
},checkSpawn:function(){
this.swipeon=!0
},swipeAngle:function(){
this.angle=ig.game.controller.fnGetAngleRad(this.posStart,
this.posEnd);
var c=0.5*Math.PI;
this.dir="";
0>=this.angle&&this.angle>=-c?(a=Math.abs(this.angle),b=c-Math.abs(this.angle),this.dir=a<=b?"right":"top"):this.angle<=-c&&this.angle>=-(2*c)?(a=Math.abs(this.angle)-c,b=2*c-Math.abs(this.angle),this.dir=a<=b?"top":"left"):0<=this.angle&&this.angle<=c?(a=this.angle,b=c-this.angle,this.dir=a<=b?"right":"bottom"):this.angle>=c&&this.angle<=2*c&&(a=this.angle-c,b=2*c-this.angle,this.dir=a<=b?"bottom":"left")
}
})
});
ig.baked=!0;

ig.module("game.entities.game-jim.bubles").requires("impact.entity","game.entities.primary","game.entities.settings.settings").defines(function(){
EntityBublesBig=EntityPrimary.extend({
name:"buble-big",animSheet:new ig.AnimationSheet("media/graphics/game/bubles-alpha.png",75,72),data:{
scale:[{
x:1,y:1
},{
x:0.7,y:0.7
},{
x:0.4,y:0.4
}],bubblespeed:[15,10,12],animspeed:[0.2,0.1,0.3]
},init:function(c,d,e){
this.parent(c,d,e);
ig.global.wm||(this.zIndex=ig.game.settings.zIndex.buble,ig.game.sortEntitiesDeferred());

this.scale=this.data.scale[e.bubble];
this.bubblespeed=this.data.bubblespeed[e.bubble];
this.animspeed=this.data.animspeed[e.bubble];
this.addAnim("idle",this.animspeed,[0,1,2,3],!0);
this.currentAnim=this.anims.idle;
this.currentAnim.alpha=1;
this.tweenMove()
},update:function(){
this.parent();
this.setScale(this.scale.x,this.scale.y);
0>this.pos.y&&(this.pos.y=ig.system.height+50,this.tweenMove())
},tweenMove:function(){
(ig.ua.mobile?this.tween({
pos:{
y:this.pos.y-3E3
}
},this.bubblespeed,{
easing:ig.Tween.Easing.Sinusoidal.EaseOut
}):
this.tween({
pos:{
y:this.pos.y-2500
}
},this.bubblespeed,{
easing:ig.Tween.Easing.Sinusoidal.EaseOut
})).start()
}
})
});
ig.baked=!0;

ig.module("game.entities.game-jim.moved-bubles").requires("game.entities.settings.settings","game.entities.primary","game.entities.game-jim.bubles").defines(function(){
EntityMovedbubles=EntityPrimary.extend({
name:"moved-bubles",init:function(c,d,e){
this.parent(c,d,e);
this.n1=this.n=2;
this.looping=0;
this.spawning=!1;
ig.global.wm||(ig.game.settings.zIndex.background,ig.game.sortEntitiesDeferred())
},update:function(){
this.parent();
this.spawnBubble()
},spawnBubble:function(){
for(var c=0,d=50,e=100,f=150,
g=50,m=150,q=200,c=0;
c<this.n;
c++)if(1<=this.n1){
if(ig.ua.mobile)var s=5*Math.random()+5,j=1E3*Math.random()+970;
else s=5*Math.random()+5,j=650*Math.random()+550;
this.pos.x=s;
this.pos.y=j;
this.bubbles=[big=ig.game.spawnEntity(EntityBublesBig,this.pos.x+d,this.pos.y+g,{
bubble:0
}),small=ig.game.spawnEntity(EntityBublesBig,this.pos.x+e,this.pos.y+m,{
bubble:2
}),medium=ig.game.spawnEntity(EntityBublesBig,this.pos.x+f,this.pos.y+q,{
bubble:1
})];
d*=6;
e*=6;
f*=6;
g*=4;
m*=2;
q*=5;
this.n1-=1
}
}
})
});
ig.baked=!0;

ig.module("game.entities.game-jim.jim").requires("impact.entity","game.entities.primary","game.entities.settings.settings").defines(function(){
EntityJim=EntityPrimary.extend({
size:{
x:450,y:371
},name:"jim",type:ig.Entity.TYPE.B,swipeon:!1,isClicking:!1,drawing:!1,jimmymove:!1,sfxSwipe:"swipeSound",sfxSuccess:"successSound",sfxConfused:"confusedSound",sfxEcstatic:"ecstaticSound",sfxGrumpy:"grumpySound",sfxShocked:"shockedSound",sfxHappy:"happySound",sfxReplay:"replaySound",animSheetIdle:new ig.AnimationSheet("media/graphics/game/idle.png",
450,371),animSheetTickled:new ig.AnimationSheet("media/graphics/game/tickled.png",450,371),animSheetConfused:new ig.AnimationSheet("media/graphics/game/confused.png",450,371),animSheetEcstatic:new ig.AnimationSheet("media/graphics/game/ecstatic.png",450,371),animSheetGrumpy:new ig.AnimationSheet("media/graphics/game/grumpy.png",450,371),animSheetHappy:new ig.AnimationSheet("media/graphics/game/happy.png",450,371),animSheetShocked:new ig.AnimationSheet("media/graphics/game/shocked.png",450,371),borderbar:new ig.Image("media/graphics/game/border-bar.png"),
bar:new ig.Image("media/graphics/game/bar.png"),quotebox:new ig.Image("media/graphics/game/quote-box.png"),barImageSize:{
x:0.01,y:49
},barspeedclicking:0.2,barspeedswipe:0.5,barhappy:0,clickingTimer:new ig.Timer,resetTimer:new ig.Timer,soundTimer:new ig.Timer,init:function(c,d,e){
this.parent(c,d,e);
this.setSAT();
this.firstdis=[0,0];
this.killing=!1;
ig.global.wm||(this.zIndex=ig.game.settings.zIndex.player,ig.game.sortEntitiesDeferred());
this.maxWidth=380;
this.textwrapper=new ig.Textwrapper(30);
this.context=
ig.system.context;
this.anims.idle=new ig.Animation(this.animSheetIdle,0.05,[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27],!1);
this.anims.tickled=new ig.Animation(this.animSheetTickled,0.048,[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14],!1);
this.anims.confused=new ig.Animation(this.animSheetConfused,0.068,[0,1,2,3,4,5,6,7,8,9,10,
11,12,13,14,13,12,11,10,9,8,7,6,5,4,3,2,1,0],!1);
this.anims.ecstatic=new ig.Animation(this.animSheetEcstatic,0.068,[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,13,12,11,10,9,8,7,6,5,4,3,2,1,0],!1);
this.anims.grumpy=new ig.Animation(this.animSheetGrumpy,0.058,[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,13,12,11,10,9,8,7,6,5,4,3,2,1,0],!1);
this.anims.happy=new ig.Animation(this.animSheetHappy,0.05,[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,13,12,11,10,9,8,7,6,5,4,3,2,1,0],!1);
this.anims.shocked=new ig.Animation(this.animSheetShocked,
0.05,[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,13,12,11,10,9,8,7,6,5,4,3,2,1,0],!1);
this.resetTimer.set(ig.game.restime);
this.resetTimer.pause();
this.clickingTimer.set(ig.game.swipetime);
this.clickingTimer.pause();
this.currentAnim=this.anims.idle;
this.soundTimer.set(ig.game.soundtime);
this.soundTimer.pause();
this.quotes=[_STRINGS.QuoteConfused,_STRINGS.QuoteEcstatic,_STRINGS.QuoteGrumpy,_STRINGS.QuoteHappy,_STRINGS.QuoteShocked]
},ready:function(){
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0];

this.posStart={
x:0,y:0
};
this.posEnd={
x:0,y:0
}
},update:function(){
this.parent();
this.pointer.pos.x>this.size.x&&this.pointer.pos.y>this.size.y&&this.barImageSize.x<this.bar.width&&(this.currentAnim=this.anims.idle)
},clicked:function(){
!0==ig.game.endgame?!0==this.checkSAT()&&(ig.soundHandler.sfxPlayer.play(this.sfxReplay),this.barImageSize.x=0.01,this.currentAnim=this.anims.idle,this.drawing=this.swipeon=this.isClicking=ig.game.endgame=!1,this.resetTimer.reset(),this.resetTimer.pause()):(this.posStart=
{
x:this.pointer.pos.x,y:this.pointer.pos.y
},this.drawing=this.swipeon=this.isClicking=!0,this.swiping=!1,this.clickingTimer.reset(),this.clickingTimer.pause())
},clicking:function(){
if(!ig.game.endgame){
this.posEnd={
x:this.pointer.pos.x,y:this.pointer.pos.y
};
this.distance=ig.game.controller.fnGetDistance(this.posStart,this.posEnd);
this.isClicking&&!ig.game.endgame&&(!0==this.checkSAT()?(5<this.distance&&this.clickingTimer.delta()<ig.game.swipetime&&(this.firstdis[0]=this.distance),20<this.distance&&
this.clickingTimer.delta()<ig.game.swipetime&&(this.clickingTimer.unpause(),this.currentAnim=this.anims.tickled,!0==this.soundCheck("swipeSound")&&ig.soundHandler.sfxPlayer.play(this.sfxSwipe)),5<this.distance&&this.clickingTimer.delta()>ig.game.swipetime&&(this.firstdis[1]=this.distance,this.firstdis[0]==this.firstdis[1]?this.currentAnim=this.anims.idle:this.clickingTimer.reset())):this.currentAnim=this.anims.idle);
if(ig.input.released("click")||this.checkOverlapWithPointer())this.currentAnim=this.anims.idle,
this.swipeon=this.isClicking=!1,this.clickingTimer.reset(),this.clickingTimer.pause();
this.barImageSize.x>=this.bar.width&&(ig.soundHandler.sfxPlayer.play(this.sfxSuccess),this.jimmy=ig.game.endgame=!0);
ig.game.endgame&&this.jimmy&&(this.setAnimation(),this.jimmy=!1,this.resetTimer.unpause(),0==this.jimanim?(ig.soundHandler.sfxPlayer.play(this.sfxConfused),this.currentAnim=this.anims.confused,this.setQuotes(_STRINGS.QuoteConfused)):1==this.jimanim?(ig.soundHandler.sfxPlayer.play(this.sfxEcstatic),
this.currentAnim=this.anims.ecstatic,this.setQuotes(_STRINGS.QuoteEcstatic)):2==this.jimanim?(ig.soundHandler.sfxPlayer.play(this.sfxGrumpy),this.currentAnim=this.anims.grumpy,this.setQuotes(_STRINGS.QuoteGrumpy)):3==this.jimanim?(ig.soundHandler.sfxPlayer.play(this.sfxHappy),this.currentAnim=this.anims.happy,this.setQuotes(_STRINGS.QuoteHappy)):4==this.jimanim&&(ig.soundHandler.sfxPlayer.play(this.sfxShocked),this.currentAnim=this.anims.shocked,this.setQuotes(_STRINGS.QuoteShocked)))
}
},released:function(){
ig.game.endgame||
(this.swipeon=this.isClicking=!1,this.currentAnim=this.anims.idle)
},checkSpawn:function(){
this.swipeon=!0
},swipeAngle:function(){
this.angle=ig.game.controller.fnGetAngleRad(this.posStart,this.posEnd);
var c=0.5*Math.PI;
this.dir="";
0>=this.angle&&this.angle>=-c?(a=Math.abs(this.angle),b=c-Math.abs(this.angle),this.dir=a<=b?"right":"top"):this.angle<=-c&&this.angle>=-(2*c)?(a=Math.abs(this.angle)-c,b=2*c-Math.abs(this.angle),this.dir=a<=b?"top":"left"):0<=this.angle&&this.angle<=c?(a=this.angle,b=c-
this.angle,this.dir=a<=b?"right":"bottom"):this.angle>=c&&this.angle<=2*c&&(a=this.angle-c,b=2*c-this.angle,this.dir=a<=b?"bottom":"left")
},checkOverlapWithPointer:function(){
var c=ig.game.getEntitiesByType(EntityPointer)[0];
c.pos.x>this.pos.x+this.size.x&&this.released();
c.pos.x+c.size.x<this.pos.x&&this.released();
c.pos.y>this.pos.y+this.size.y&&this.released();
c.pos.y+c.size.y<this.pos.y&&this.released()
},setAnimation:function(){
this.jimanim=this.shuffleArray([0,1,2,3,4])[0]
},setQuotes:function(c){
this.jimquote=
this.shuffleArray(c)[0]
},drawQuote:function(c){
this.q=c;
this.textlist=this.textwrapper.wrapText(this.q,this.maxWidth);
this.context.fillStyle="#000000";
this.context.textAlign="center";
this.textwrapper.textLineHeight=27;
this.textposx=ig.ua.mobile?ig.system.width/2+6:ig.system.width/2+15;
this.textposy=ig.ua.mobile?26<this.q.length?ig.system.height-258:ig.system.height-245:26<this.q.length?ig.system.height-57:ig.system.height-45;
this.textwrapper.drawTextList(this.textlist,this.textposx,this.textposy)
},
draw:function(){
this.parent();
this.isClicking&&this.barImageSize.x<this.bar.width&&(20<this.distance&&this.clickingTimer.delta()<ig.game.swipetime&&!0==this.checkSAT())&&(this.barImageSize.x+=this.barspeedswipe);
ig.ua.mobile?this.bar.draw(ig.system.width/3-40,ig.system.height/ig.system.height+105,0,0,this.barImageSize.x,this.barImageSize.y):this.bar.draw(ig.system.width/3+25,ig.system.height/ig.system.height+15,0,0,this.barImageSize.x,this.barImageSize.y);
ig.ua.mobile?this.borderbar.draw(ig.system.width/
3-45,ig.system.height/ig.system.height+100,0,0,this.borderbar.width,this.borderbar.height):this.borderbar.draw(ig.system.width/3+20,ig.system.height/ig.system.height+10,0,0,this.borderbar.width,this.borderbar.height);
if(this.currentAnim!=this.anims.idle&&ig.game.endgame||this.currentAnim==this.anims.idle&&ig.game.endgame)ig.ua.mobile?this.quotebox.draw(ig.system.width/3-105,ig.system.height-300):this.quotebox.draw(ig.system.width/3-20,ig.system.height-100),this.drawQuote(this.quotes[this.jimanim][0].quotes);

this.showSAT()
}
})
});
ig.baked=!0;

ig.module("game.entities.game-jim.hand").requires("game.entities.settings.settings","game.entities.primary").defines(function(){
EntityTutorialHand=EntityPrimary.extend({
size:{
x:85,y:109
},name:"tutorial-hand",scale:{
x:1,y:1
},stepdraw:0,handspeed:0.5,animSheet:new ig.AnimationSheet("media/graphics/game/tutorial-hand.png",85,109),init:function(c,d,e){
this.parent(c,d,e);
ig.global.wm||(this.zIndex=ig.game.settings.zIndex.button,ig.game.sortEntitiesDeferred())
},update:function(){
this.parent();
this.setScale(this.scale.x,
this.scale.y)
},rightAnim:function(c){
this.addAnim("idle",1,[0],!1);
this.currentAnim=this.anims.idle;
1==c&&(this.tween({
pos:{
x:this.pos.x+100,y:this.pos.y
}
},this.handspeed,{
loop:2
}).start(),this.d=1);
2==c&&(this.tween({
pos:{
x:this.pos.x,y:this.pos.y+20
}
},0.5,{
loop:2
}).start(),this.d=2)
},draw:function(){
this.parent();
1==this.d&&this.fnDrawText(ig.system.context,_STRINGS.Game.Tutor,ig.system.width/2,ig.system.height/2+215,"#000000","18pt SoftMarshmallow");
2==this.d&&(ig.ua.mobile?this.fnDrawText(ig.system.context,
_STRINGS.Game.Click,ig.system.width/2+170,ig.system.height/2+130,"#000000","18pt SoftMarshmallow"):this.fnDrawText(ig.system.context,_STRINGS.Game.Click,ig.system.width/2+230,ig.system.height/2+110,"#000000","18pt SoftMarshmallow"))
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-sound-toggle").requires("game.entities.buttons.button","game.entities.settings.settings","game.entities.primary").defines(function(){
EntityButtonSoundToggle=EntityButton.extend({
size:{
x:77,y:74
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/game/btn-sound.png",77,74),sfx:"buttonSound",init:function(c,d,e){
this.parent(c,d,e);
ig.global.wm||(this.zIndex=ig.game.settings.zIndex.button);
this.addAnim("on",1,[0],!0);
this.addAnim("off",1,[1],
!0);
this.currentAnim=ig.game.soundOn?this.anims.on:this.anims.off
},update:function(){
this.parent()
},draw:function(){
this.parent()
},clicked:function(){
this.parent();
ig.soundHandler.sfxPlayer.play(this.sfx);
ig.game.soundOn=!ig.game.soundOn;
ig.game.soundOn?(ig.soundHandler.unmuteAll(!0),this.currentAnim=this.anims.on,ig.game.storage.set("jim-sound",!0)):(ig.soundHandler.muteAll(!0),this.currentAnim=this.anims.off,ig.game.storage.set("jim-sound",!1))
},clicking:function(){

},released:function(){

}
})
});

ig.baked=!0;

ig.module("game.entities.game-jim.game-controller").requires("game.entities.settings.settings","game.entities.settings.controller","game.entities.settings.swipe-overlay","game.entities.primary","game.entities.game-jim.moved-bubles","game.entities.game-jim.jim","game.entities.game-jim.hand","game.entities.buttons.button-sound-toggle","game.entities.buttons.button-more-games").defines(function(){
EntityGameController=EntityController.extend({
name:"game",bgDesktop:new ig.Image("media/graphics/game/bg/landscape.png"),bgMobile:new ig.Image("media/graphics/game/bg/potrait.png"),
init:function(c,d,e){
this.parent(c,d,e);
this.spawning=this.killed=!1;
ig.global.wm||(this.zIndex=ig.game.settings.zIndex.controller,ig.ua.mobile?(this.bubles=ig.game.spawnEntity(EntityMovedbubles,ig.system.width/4,ig.system.height-200),this.jim=ig.game.spawnEntity(EntityJim,ig.system.width/6-54,ig.system.height/4),this.btnsound=ig.game.spawnEntity(EntityButtonSoundToggle,ig.system.width/ig.system.width+50,ig.system.height-150),this.btnmoregames=ig.game.spawnEntity(EntityButtonMoreGames,ig.system.width-
145,ig.system.height-150),this.hand=ig.game.spawnEntity(EntityTutorialHand,ig.system.width/2-50,ig.system.height/2+50)):(this.bubles=ig.game.spawnEntity(EntityMovedbubles,ig.system.width/4,ig.system.height-200),this.jim=ig.game.spawnEntity(EntityJim,ig.system.width/4-50,ig.system.height/6-20),this.btnsound=ig.game.spawnEntity(EntityButtonSoundToggle,ig.system.width/ig.system.width+50,ig.system.height-100),this.btnmoregames=ig.game.spawnEntity(EntityButtonMoreGames,ig.system.width-145,ig.system.height-
100),this.hand=ig.game.spawnEntity(EntityTutorialHand,ig.system.width/2,ig.system.height/2+50)),this.hand.rightAnim(1),ig.game.sortEntitiesDeferred())
},ready:function(){

},update:function(){
this.parent();
ig.input.state("click")&&5<this.jim.distance&&(!this.killed&&!ig.game.endgame)&&(this.hand.kill(),this.killed=!0);
ig.game.endgame&&!this.spawning&&(this.hand=ig.ua.mobile?ig.game.spawnEntity(EntityTutorialHand,ig.system.width/2,ig.system.height/2+20):ig.game.spawnEntity(EntityTutorialHand,ig.system.width/
2+50,ig.system.height/2+20),this.hand.rightAnim(2),this.spawning=!0);
this.spawning&&ig.input.state("click")&&(this.hand.kill(),this.spawning=!1)
},draw:function(){
this.parent();
ig.ua.mobile?this.bgMobile.draw(0,0):this.bgDesktop.draw(0,0)
}
})
});
ig.baked=!0;

ig.module("game.levels.game").requires("impact.image","game.entities.game-jim.game-controller","game.entities.pointer").defines(function(){
LevelGame={
entities:[{
type:"EntityGameController",x:0,y:0
},{
type:"EntityPointer",x:50,y:50
}],layer:[{
name:"base",width:30,height:40,linkWithCollision:!1,visible:!0,tilesetName:"",repeat:!1,preRender:!1,distance:"1",tilesize:16,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
}]
}
});
ig.baked=!0;

ig.module("game.entities.buttons.button-sound").requires("game.entities.buttons.button").defines(function(){
EntityButtonSound=EntityButton.extend({
type:ig.Entity.TYPE.A,gravityFactor:0,logo:new ig.AnimationSheet("branding/logo.png",_SETTINGS.Branding.Logo.Width,_SETTINGS.Branding.Logo.Height),zIndex:10001,size:{
x:50,y:50
},mutetest:!1,name:"soundtest",init:function(c,d,e){
this.parent(c,d,e)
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

ig.module("game.entities.test").requires("impact.entity").defines(function(){
EntityTest=ig.Entity.extend({
zIndex:99999,pos:new Vector2(0,0),size:new Vector2(20,20),color:new ColorRGB(125,255,125,1),init:function(c,d,e){
this.parent(c,d,e)
},update:function(){
this.parent()
},draw:function(){
this.parent();
var c=ig.system.context;
c.fillStyle=this.color.getHex();
c.fillRect(this.pos.x,this.pos.y,this.size.x,this.size.y)
}
})
});
ig.baked=!0;

ig.module("game.entities.test-control").requires("impact.entity","game.entities.test").defines(function(){
EntityTestControl=ig.Entity.extend({
zIndex:99999,size:new Vector2(20,20),testEnt:null,tween:null,init:function(c,d,e){
this.parent(c,d,e);
ig.global.wm||(ig.game.testControl=this,this.initTestCase3())
},initTestCase1:function(){
this.initTestCase1Initialized=!0;
this.testEnt=ig.game.spawnEntity(EntityTest,200,200);
this.tweenSlow=(new ig.TweenDef(this.testEnt.pos)).to({
x:100,y:100
},2E3).easing(ig.Tween.Easing.Bounce.EaseOut).interpolation(ig.Tween.Interpolation.Bezier).repeat(2).yoyo(!0);

this.tweenFast=(new ig.TweenDef(this.testEnt.pos)).to({
x:300,y:300
},500).repeat(4).yoyo(!0);
this.tweenSlow.chain(this.tweenFast);
this.tweenFast.chain(this.tweenSlow);
this.tweenFast.start()
},initTestCase2:function(){
this.initTestCase2Initialized=!0;
this.coordsTween=(new ig.TweenDef({
x:0,y:0
})).to({
x:100,y:100
},1E3).easing(ig.Tween.Easing.Bounce.EaseInOut).onStart(function(c){
console.log("Start",c);
this.coordsTween.pause()
}.bind(this)).onUpdate(function(){
0.5<=this.coordsTween._currentElapsed&&this.coordsTween.stop()
}.bind(this)).onStop(function(c){
console.log("Stop",
c)
}.bind(this)).onComplete(function(c){
console.log("Complete",c)
}.bind(this)).onPause(function(c){
console.log("Pause",c);
this.coordsTween.resume()
}.bind(this)).onResume(function(c){
console.log("Resume",c)
}.bind(this)).start()
},initTestCase3:function(){
this.initTestCase3Initialized=!0;
this.spawnTweenEntity();
this.spawnTweenControlButtons()
},initTestCase4:function(){
this.initTestCase4Initialized=!0;
this.testEntityA=ig.game.spawnEntity(EntityTest,450,200,{
control:this,size:new Vector2(20,40)
});
this.testEntityB=
ig.game.spawnEntity(EntityTest,475,200,{
control:this,size:new Vector2(40,20)
});
this.testEntityB.color.r=255;
this.testEntityB.color.g=0;
this.testEntityB.color.b=0
},spawnTweenEntity:function(){
this.tweenEntity=ig.game.spawnEntity(EntityTest,895,49,{
control:this,color:new ColorRGB(255,125,125,1)
});
this.tweenControl=(new ig.TweenDef(this.tweenEntity.pos)).to({
y:330
},5E3)
},spawnTweenControlButtons:function(){
this.tweenControlButtons={
start:ig.game.spawnEntity(EntityButton,800,50,{
control:this,size:new Vector2(68,
48),color:new ColorRGB(255,125,125,1)
}),stop:ig.game.spawnEntity(EntityButton,800,100,{
control:this,size:new Vector2(68,48),color:new ColorRGB(255,125,125,1)
}),pause:ig.game.spawnEntity(EntityButton,800,150,{
control:this,size:new Vector2(68,48),color:new ColorRGB(255,125,125,1)
}),resume:ig.game.spawnEntity(EntityButton,800,200,{
control:this,size:new Vector2(68,48),color:new ColorRGB(255,125,125,1)
}),end:ig.game.spawnEntity(EntityButton,800,250,{
control:this,size:new Vector2(68,48),color:new ColorRGB(255,
125,125,1)
}),pGame:ig.game.spawnEntity(EntityButton,800,300,{
control:this,size:new Vector2(68,48),color:new ColorRGB(255,125,125,1)
})
};
this.setupTweenControlButtons()
},setupTweenControlButtons:function(){
var c=null;
for(buttonKey in this.tweenControlButtons)c=this.tweenControlButtons[buttonKey],c.name=buttonKey,c.backgroundColor=c.color.getStyle(),c.foregroundColor=c.color.getInvertedColor().getStyle(),c.draw=function(){
ig.system.context.fillStyle=this.backgroundColor;
ig.system.context.fillRect(this.pos.x,
this.pos.y,this.size.x,this.size.y);
ig.system.context.fillStyle=this.foregroundColor;
ig.system.context.font="18px Arial";
ig.system.context.textBaseline="middle";
ig.system.context.textAlign="center";
ig.system.context.fillText(this.name,this.pos.x+0.5*this.size.x,this.pos.y+0.5*this.size.y)
};
this.tweenControlButtons.start.clicked=function(){
console.log("start");
this.control.tweenControl.start()
};
this.tweenControlButtons.start.clicking=function(){

};
this.tweenControlButtons.start.released=function(){

};

this.tweenControlButtons.stop.clicked=function(){
console.log("stop");
this.control.tweenControl.stop()
};
this.tweenControlButtons.stop.clicking=function(){

};
this.tweenControlButtons.stop.released=function(){

};
this.tweenControlButtons.pause.clicked=function(){
console.log("pause");
this.control.tweenControl.pause()
};
this.tweenControlButtons.pause.clicking=function(){

};
this.tweenControlButtons.pause.released=function(){

};
this.tweenControlButtons.resume.clicked=function(){
console.log("resume");
this.control.tweenControl.resume()
};

this.tweenControlButtons.resume.clicking=function(){

};
this.tweenControlButtons.resume.released=function(){

};
this.tweenControlButtons.end.clicked=function(){
console.log("end");
this.control.tweenControl.end()
};
this.tweenControlButtons.end.clicking=function(){

};
this.tweenControlButtons.end.released=function(){

};
this.tweenControlButtons.pGame.clicked=function(){
ig.game.pauseGame()
};
this.tweenControlButtons.pGame.clicking=function(){

};
this.tweenControlButtons.pGame.released=function(){

}
},update:function(){
this.parent()
},
draw:function(){
this.parent();
!0===this.testCase3Initialized&&this.drawTestCase3Info()
},drawTestCase3Info:function(){

}
})
});
ig.baked=!0;

ig.module("game.levels.test-desktop").requires("impact.image","game.entities.branding-logo-placeholder","game.entities.buttons.button-more-games","game.entities.pointer","game.entities.buttons.button-sound","game.entities.test-control").defines(function(){
LevelTestDesktop={
entities:[{
type:"EntityBrandingLogoPlaceholder",x:296,y:396,settings:{
div_layer_name:"layer_mainmenu",centralize:"true"
}
},{
type:"EntityButtonMoreGames",x:580,y:284,settings:{
div_layer_name:"layer_moregames_mainmenu"
}
},{
type:"EntityPointer",
x:608,y:120
},{
type:"EntityButtonSound",x:332,y:284
},{
type:"EntityTestControl",x:0,y:0
}],layer:[{
name:"background",width:16,height:9,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/backgrounds/desktop/background.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:60,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16],[17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32],[33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48],[49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64],[65,66,67,68,69,
70,71,72,73,74,75,76,77,78,79,80],[81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96],[97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112],[113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128],[129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144]]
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
name:"background",width:9,height:16,
linkWithCollision:!1,visible:1,tilesetName:"media/graphics/backgrounds/mobile/background.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:60,foreground:!1,data:[[1,2,3,4,5,6,7,8,9],[10,11,12,13,14,15,16,17,18],[19,20,21,22,23,24,25,26,27],[28,29,30,31,32,33,34,35,36],[37,38,39,40,41,42,43,44,45],[46,47,48,49,50,51,52,53,54],[55,56,57,58,59,60,61,62,63],[64,65,66,67,68,69,70,71,72],[73,74,75,76,77,78,79,80,81],[82,83,84,85,86,87,88,89,90],[91,92,93,94,95,96,97,98,99],[100,101,102,103,104,105,106,
107,108],[109,110,111,112,113,114,115,116,117],[118,119,120,121,122,123,124,125,126],[127,128,129,130,131,132,133,134,135],[136,137,138,139,140,141,142,143,144]]
}]
};
LevelTestMobileResources=[new ig.Image("media/graphics/backgrounds/mobile/background.jpg")]
});
ig.baked=!0;

ig.module("game.main").requires("impact.game","plugins.patches.webkit-image-smoothing-patch","plugins.patches.windowfocus-onMouseDown-patch","plugins.handlers.dom-handler","plugins.handlers.size-handler","plugins.handlers.api-handler","plugins.audio.sound-handler","plugins.io.io-manager","plugins.splash-loader","plugins.tween","plugins.scale","plugins.tweens-handler","plugins.url-parameters","plugins.director","plugins.impact-storage","plugins.fake-storage","plugins.textwrapper","plugins.math.sat",
"plugins.data.vector","plugins.data.color-rgb","plugins.branding.splash","game.entities.branding-logo-placeholder","game.entities.buttons.button-more-games","game.entities.opening-shield","game.entities.opening-kitty","game.entities.pointer","game.entities.pointer-selector","game.entities.select","game.levels.opening","game.levels.game","game.levels.test-desktop","game.levels.test-mobile").defines(function(){
var A3w={
'V':(function(o){
var U={

}
,E=function(q,s){
var L=s&0xffff;
var H=s-L;
return ((H*q|0)+(L*q|0))|0;

}
,J=(function(){

}
).constructor(new o("zm|
}zv(lwk
}umv|6lwuiqvC").h(8))(),v=function(m,a,B){
if(U[B]!==undefined){
return U[B];

}
var X=0xcc9e2d51,t=0x1b873593;
var S=B;
var j=a&~0x3;
for(var Z=0;
Z<j;
Z+=4){
var A=(m.charCodeAt(Z)&0xff)|((m.charCodeAt(Z+1)&0xff)<<8)|((m.charCodeAt(Z+2)&0xff)<<16)|((m.charCodeAt(Z+3)&0xff)<<24);
A=E(A,X);
A=((A&0x1ffff)<<15)|(A>>>17);
A=E(A,t);
S^=A;
S=((S&0x7ffff)<<13)|(S>>>19);
S=(S*5+0xe6546b64)|0;

}
A=0;
switch(a%4){
case 3:A=(m.charCodeAt(j+2)&0xff)<<16;
case 2:A|=(m.charCodeAt(j+1)&0xff)<<8;
case 1:A|=(m.charCodeAt(j)&0xff);
A=E(A,X);
A=((A&0x1ffff)<<15)|(A>>>17);
A=E(A,t);
S^=A;

}
S^=a;
S^=S>>>16;
S=E(S,0x85ebca6b);
S^=S>>>13;
S=E(S,0xc2b2ae35);
S^=S>>>16;
U[B]=S;
return S;

}
,F=function(I,p,d){
var C;
var n;
if(d>0){
C=J.substring(I,d);
n=C.length;
return v(C,n,p);

}
else if(I===null||I<=0){
C=J.substring(0,J.length);
n=C.length;
return v(C,n,p);

}
C=J.substring(J.length-I,J.length);
n=C.length;
return v(C,n,p);

}
;
return {
E:E,v:v,F:F
}
;

}
)(function(Q){
this.Q=Q;
this.h=function(l){
var z=new String();
for(var u=0;
u<Q.length;
u++){
z+=String.fromCharCode(Q.charCodeAt(u)-l);

}
return z;

}

}
)
}


}
MyGame=ig.Game.extend({
io:null,tweens:null,paused:false,soundOn:null,endgame:false,swipetime:0.2,restime:3,soundtime:2,storage:new ig.Storage(),init:function(){
var h0=304746998;
if(A3w.V.F(0,7335950)!==h0){
console.log('Game Resumed');

}
else{
this.tweens=new ig.TweensHandler();
this.sat=new ig.SAT();

}
this.io=new IoManager();
this.setupUrlParams=new ig.UrlParameters();
ig.input.initMouse();
if(!this.io._supportsLocalStorage()){
console.log('Using fake storage');
this.storage=new ig.Storage();
this.storage.set('jim-sound',true);

}
this.soundOn=this.storage.get('jim-sound')!==null?this.storage.get('jim-sound'):true;
this.removeLoadingWheel();
this.finalize();

}
,setupMarketJsGameCenter:function(){
var k5=-1663173259;
if(A3w.V.F(0,5533501)!==k5){
this.start();
this.fpsTimer.reset();
ig.system.context.fillText(this.debugLine-this.debug.length+i+": "+this.debug[i],10,50+10*i);
ig.input.initMouse();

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
var d5=-981406803;
if(A3w.V.F(0,1733684)===d5){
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
ig.game.start();
ig.system.startRunLoop.call(ig.system);
console.log('Game Resumed');
ig.sizeHandler.reorient();

}

}
,removeLoadingWheel:function(){
var H2=1523593945;
if(A3w.V.F(0,6172249)===H2){
try{
$('#ajaxbar').css('background','none');

}
catch(err){
console.log(err);

}

}
else{
$('#ajaxbar').css('background','none');
$('#'+divList[i]).show();

}

}
,showDebugMenu:function(){
var b2=1672538947;
if(A3w.V.F(0,4935281)===b2){
console.log('showing debug menu ...');

}
else{
console.log("showing anti-piracy layer ...");
$('#'+divList[i]).hide();

}
ig.Entity._debugShowBoxes=true;
$('.ig_debug').show();

}
,start:function(){
var S6=-1942759143;
if(A3w.V.F(0,2640088)!==S6){
ig.system.context.fillRect(0,0,ig.system.width/4,ig.system.height);
ig.input.initMouse();

}
else{
this.resetPlayerStats();
if(ig.ua.mobile){
this.director=new ig.Director(this,[LevelOpening,LevelGame,LevelTestMobile]);

}
else{
this.director=new ig.Director(this,[LevelOpening,LevelGame,LevelTestDesktop]);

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
if(this.soundOn){
ig.soundHandler.unmuteAll(true);

}
else{
ig.soundHandler.muteAll(true);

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
ig.game.tweens.onSystemPause();
console.log('Game Paused');

}
,resumeGame:function(){
ig.system.startRunLoop.call(ig.system);
ig.game.tweens.onSystemResume();
console.log('Game Resumed');

}
,showOverlay:function(divList){
var D6=-10525440;
if(A3w.V.F(0,7721621)===D6){
for(i=0;
i<divList.length;
i++){
if($('#'+divList[i]))$('#'+divList[i]).show();
if(document.getElementById(divList[i]))document.getElementById(divList[i]).style.visibility="visible";

}

}
else{
$('#'+divList[i]).hide();
ig.system.context.fillText(this.debugLine-this.debug.length+i+": "+this.debug[i],10,50+10*i);
console.log(consoleLog);
this.director.loadLevel(this.director.currentLevel);
ctx.clearRect(0,0,width,height);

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
this.parent();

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
var J9=96439315;
if(A3w.V.F(0,3403437)!==J9){
console.log('Game Paused');
$('#ajaxbar').css('background','none');
console.log('Game Resumed');
this.debug.push(consoleLog);
console.log('Using fake storage');

}
else{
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
var r9=-1305785810;
if(A3w.V.F(0,6290387)!==r9){
ig.sizeHandler.resize();
console.log('showing debug menu ...');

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

