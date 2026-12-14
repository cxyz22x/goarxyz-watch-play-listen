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
Loading:"Loading ...",LogoLine1:"",LogoLine2:"",LogoLine3:"none",TapToStart:"TAP TO START"
},Game:{
SelectPlayer:"Select Player",Win:"You win!",Lose:"You lose!",Score:"Score",Time:"Time"
},
Results:{
Title:"High score"
},TUTORIAL:{
1:"Attention soldier! ",2:"A virus spreading on this planet is turning our friends into skeletons.",3:"To protect those left, you are our last line of defense.",4:"Don't let the skeletons reach the red zone. ",5:" ",6:"skeleton can appear from nowhere.",7:"Point your gun at them, and take them out before they reach you!",8:"Point your gun at them, and take them out before they reach you!",9:"Good Job! Dead skeletons may spawn power ups.",10:"Shoot the power-up to change weapons.",
11:"Try to shoot the power-up to change weapons.",12:"Your weapon has been changed to new weapon.",13:"Different weapons have their own effects, lets try it. ",14:"Different weapons have their own effects, lets try it. ",15:"The grenade will slow down the skeletons.",16:"Be careful and conserve your ammo.",17:"Remember to use the points earned to upgrade the weapons in the shop.",18:"Alright! Incoming! ",19:" "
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
!function(b,c){
"object"==typeof module&&"object"==typeof module.exports?module.exports=b.document?c(b,!0):function(b){
if(!b.document)throw Error("jQuery requires a window with a document");
return c(b)
}:c(b)
}("undefined"!=typeof window?window:this,function(b,c){
function d(b,c){
c=c||A;
var p=c.createElement("script");
p.text=b;
c.head.appendChild(p).parentNode.removeChild(p)
}function j(b){
var c=!!b&&"length"in b&&b.length,p=g.type(b);
return"function"!==p&&!g.isWindow(b)&&("array"===p||0===c||"number"==
typeof c&&0<c&&c-1 in b)
}function f(b,c){
return b.nodeName&&b.nodeName.toLowerCase()===c.toLowerCase()
}function r(b,c,p){
return g.isFunction(c)?g.grep(b,function(b,x){
return!!c.call(b,x,b)!==p
}):c.nodeType?g.grep(b,function(b){
return b===c!==p
}):"string"!=typeof c?g.grep(b,function(b){
return-1<Ca.call(c,b)!==p
}):Bc.test(c)?g.filter(c,b,p):(c=g.filter(c,b),g.grep(b,function(b){
return-1<Ca.call(c,b)!==p&&1===b.nodeType
}))
}function t(b,c){
for(;
(b=b[c])&&1!==b.nodeType;
);
return b
}function q(b){
return b
}
function e(b){
throw b;

}function l(b,c,p,z){
var e;
try{
b&&g.isFunction(e=b.promise)?e.call(b).done(c).fail(p):b&&g.isFunction(e=b.then)?e.call(b,c,p):c.apply(void 0,[b].slice(z))
}catch(d){
p.apply(void 0,[d])
}
}function n(){
A.removeEventListener("DOMContentLoaded",n);
b.removeEventListener("load",n);
g.ready()
}function m(){
this.expando=g.expando+m.uid++
}function s(b,c,p){
var z;
if(void 0===p&&1===b.nodeType)if(z="data-"+c.replace(Cc,"-$&").toLowerCase(),p=b.getAttribute(z),"string"==typeof p){
try{
p="true"===
p||"false"!==p&&("null"===p?null:p===+p+""?+p:Dc.test(p)?JSON.parse(p):p)
}catch(e){

}Q.set(b,c,p)
}else p=void 0;
return p
}function v(b,c,p,z){
var e,d=1,l=20,f=z?function(){
return z.cur()
}:function(){
return g.css(b,c,"")
},n=f(),j=p&&p[3]||(g.cssNumber[c]?"":"px"),m=(g.cssNumber[c]||"px"!==j&&+n)&&Da.exec(g.css(b,c));
if(m&&m[3]!==j){
j=j||m[3];
p=p||[];
m=+n||1;
do d=d||".5",m/=d,g.style(b,c,m+j);
while(d!==(d=f()/n)&&1!==d&&--l)
}return p&&(m=+m||+n||0,e=p[1]?m+(p[1]+1)*p[2]:+p[2],z&&(z.unit=j,z.start=m,z.end=
e)),e
}function u(b,c){
for(var p,z,e=[],d=0,l=b.length;
d<l;
d++)if(z=b[d],z.style)if(p=z.style.display,c){
if("none"===p&&(e[d]=E.get(z,"display")||null,e[d]||(z.style.display="")),""===z.style.display&&La(z)){
p=e;
var f=d,n,j=void 0;
n=z.ownerDocument;
var m=z.nodeName;
n=(z=zb[m])?z:(j=n.body.appendChild(n.createElement(m)),z=g.css(j,"display"),j.parentNode.removeChild(j),"none"===z&&(z="block"),zb[m]=z,z);
p[f]=n
}
}else"none"!==p&&(e[d]="none",E.set(z,"display",p));
for(d=0;
d<l;
d++)null!=e[d]&&(b[d].style.display=
e[d]);
return b
}function B(b,c){
var p;
return p="undefined"!=typeof b.getElementsByTagName?b.getElementsByTagName(c||"*"):"undefined"!=typeof b.querySelectorAll?b.querySelectorAll(c||"*"):[],void 0===c||c&&f(b,c)?g.merge([b],p):p
}function G(b,c){
for(var p=0,z=b.length;
p<z;
p++)E.set(b[p],"globalEval",!c||E.get(c[p],"globalEval"))
}function F(b,c,p,z,e){
for(var d,l,f,n,j=c.createDocumentFragment(),m=[],s=0,r=b.length;
s<r;
s++)if(d=b[s],d||0===d)if("object"===g.type(d))g.merge(m,d.nodeType?[d]:d);
else if(Ec.test(d)){
l=
l||j.appendChild(c.createElement("div"));
f=(Ab.exec(d)||["",""])[1].toLowerCase();
f=T[f]||T._default;
l.innerHTML=f[1]+g.htmlPrefilter(d)+f[2];
for(f=f[0];
f--;
)l=l.lastChild;
g.merge(m,l.childNodes);
l=j.firstChild;
l.textContent=""
}else m.push(c.createTextNode(d));
j.textContent="";
for(s=0;
d=m[s++];
)if(z&&-1<g.inArray(d,z))e&&e.push(d);
else if(n=g.contains(d.ownerDocument,d),l=B(j.appendChild(d),"script"),n&&G(l),p)for(f=0;
d=l[f++];
)Bb.test(d.type||"")&&p.push(d);
return j
}function J(){
return!0
}function U(){
return!1
}
function la(){
try{
return A.activeElement
}catch(b){

}
}function P(b,c,p,z,e,d){
var l,f;
if("object"==typeof c){
"string"!=typeof p&&(z=z||p,p=void 0);
for(f in c)P(b,f,p,z,c[f],d);
return b
}if(null==z&&null==e?(e=p,z=p=void 0):null==e&&("string"==typeof p?(e=z,z=void 0):(e=z,z=p,p=void 0)),!1===e)e=U;
else if(!e)return b;
return 1===d&&(l=e,e=function(b){
return g().off(b),l.apply(this,arguments)
},e.guid=l.guid||(l.guid=g.guid++)),b.each(function(){
g.event.add(this,c,e,z,p)
})
}function Cb(b,c){
return f(b,"table")&&
f(11!==c.nodeType?c:c.firstChild,"tr")?g(">tbody",b)[0]||b:b
}function Fc(b){
return b.type=(null!==b.getAttribute("type"))+"/"+b.type,b
}function Gc(b){
var c=Hc.exec(b.type);
return c?b.type=c[1]:b.removeAttribute("type"),b
}function Db(b,c){
var p,z,e,d,l,f;
if(1===c.nodeType){
if(E.hasData(b)&&(p=E.access(b),z=E.set(c,p),f=p.events))for(e in delete z.handle,z.events={

},f){
p=0;
for(z=f[e].length;
p<z;
p++)g.event.add(c,e,f[e][p])
}Q.hasData(b)&&(d=Q.access(b),l=g.extend({

},d),Q.set(c,l))
}
}function wa(b,c,p,
z){
c=Eb.apply([],c);
var e,N,l,f,n=0,j=b.length,m=j-1,s=c[0],r=g.isFunction(s);
if(r||1<j&&"string"==typeof s&&!H.checkClone&&Ic.test(s))return b.each(function(e){
var g=b.eq(e);
r&&(c[0]=s.call(this,e,g.html()));
wa(g,c,p,z)
});
if(j&&(e=F(c,b[0].ownerDocument,!1,b,z),N=e.firstChild,1===e.childNodes.length&&(e=N),N||z)){
N=g.map(B(e,"script"),Fc);
for(l=N.length;
n<j;
n++)f=e,n!==m&&(f=g.clone(f,!0,!0),l&&g.merge(N,B(f,"script"))),p.call(b[n],f,n);
if(l){
e=N[N.length-1].ownerDocument;
g.map(N,Gc);
for(n=0;
n<l;
n++)f=
N[n],Bb.test(f.type||"")&&!E.access(f,"globalEval")&&g.contains(e,f)&&(f.src?g._evalUrl&&g._evalUrl(f.src):d(f.textContent.replace(Kc,""),e))
}
}return b
}function Fb(b,c,p){
for(var z=c?g.filter(c,b):b,e=0;
null!=(c=z[e]);
e++)p||1!==c.nodeType||g.cleanData(B(c)),c.parentNode&&(p&&g.contains(c.ownerDocument,c)&&G(B(c,"script")),c.parentNode.removeChild(c));
return b
}function Ea(b,c,p){
var z,e,d,l,f=b.style;
return p=p||Ma(b),p&&(l=p.getPropertyValue(c)||p[c],""!==l||g.contains(b.ownerDocument,b)||(l=g.style(b,
c)),!H.pixelMarginRight()&&fb.test(l)&&Gb.test(c)&&(z=f.width,e=f.minWidth,d=f.maxWidth,f.minWidth=f.maxWidth=f.width=l,l=p.width,f.width=z,f.minWidth=e,f.maxWidth=d)),void 0!==l?l+"":l
}function Hb(b,c){
return{
get:function(){
return b()?void delete this.get:(this.get=c).apply(this,arguments)
}
}
}function Ib(b){
var c=g.cssProps[b];
if(!c){
var c=g.cssProps,p;
a:if(p=b,!(p in Jb)){
for(var z=p[0].toUpperCase()+p.slice(1),e=Kb.length;
e--;
)if(p=Kb[e]+z,p in Jb)break a;
p=void 0
}c=c[b]=p||b
}return c
}function Lb(b,
c,p){
return(b=Da.exec(c))?Math.max(0,b[2]-(p||0))+(b[3]||"px"):c
}function Mb(b,c,p,e,d){
var l=0;
for(c=p===(e?"border":"content")?4:"width"===c?1:0;
4>c;
c+=2)"margin"===p&&(l+=g.css(b,p+ma[c],!0,d)),e?("content"===p&&(l-=g.css(b,"padding"+ma[c],!0,d)),"margin"!==p&&(l-=g.css(b,"border"+ma[c]+"Width",!0,d))):(l+=g.css(b,"padding"+ma[c],!0,d),"padding"!==p&&(l+=g.css(b,"border"+ma[c]+"Width",!0,d)));
return l
}function Nb(b,c,p){
var e,d=Ma(b),l=Ea(b,c,d),f="border-box"===g.css(b,"boxSizing",!1,d);
return fb.test(l)?
l:(e=f&&(H.boxSizingReliable()||l===b.style[c]),"auto"===l&&(l=b["offset"+c[0].toUpperCase()+c.slice(1)]),l=parseFloat(l)||0,l+Mb(b,c,p||(f?"border":"content"),e,d)+"px")
}function R(b,c,p,e,g){
return new R.prototype.init(b,c,p,e,g)
}function gb(){
Na&&(!1===A.hidden&&b.requestAnimationFrame?b.requestAnimationFrame(gb):b.setTimeout(gb,g.fx.interval),g.fx.tick())
}function Ob(){
return b.setTimeout(function(){
xa=void 0
}),xa=g.now()
}function Oa(b,c){
var p,e=0,g={
height:b
};
for(c=c?1:0;
4>e;
e+=2-c)p=ma[e],
g["margin"+p]=g["padding"+p]=b;
return c&&(g.opacity=g.width=b),g
}function Pb(b,c,p){
for(var e,g=(Z.tweeners[c]||[]).concat(Z.tweeners["*"]),d=0,l=g.length;
d<l;
d++)if(e=g[d].call(p,c,b))return e
}function Z(b,c,p){
var e,d,l=0,f=Z.prefilters.length,n=g.Deferred().always(function(){
delete j.elem
}),j=function(){
if(d)return!1;
for(var c=xa||Ob(),c=Math.max(0,m.startTime+m.duration-c),y=1-(c/m.duration||0),p=0,e=m.tweens.length;
p<e;
p++)m.tweens[p].run(y);
return n.notifyWith(b,[m,y,c]),1>y&&e?c:(e||n.notifyWith(b,
[m,1,0]),n.resolveWith(b,[m]),!1)
},m=n.promise({
elem:b,props:g.extend({

},c),opts:g.extend(!0,{
specialEasing:{

},easing:g.easing._default
},p),originalProperties:c,originalOptions:p,startTime:xa||Ob(),duration:p.duration,tweens:[],createTween:function(c,y){
var p=g.Tween(b,m.opts,c,y,m.opts.specialEasing[c]||m.opts.easing);
return m.tweens.push(p),p
},stop:function(c){
var y=0,p=c?m.tweens.length:0;
if(d)return this;
for(d=!0;
y<p;
y++)m.tweens[y].run(1);
return c?(n.notifyWith(b,[m,1,0]),n.resolveWith(b,[m,
c])):n.rejectWith(b,[m,c]),this
}
});
c=m.props;
p=m.opts.specialEasing;
var s,r,q,v;
for(e in c)if(s=g.camelCase(e),r=p[s],q=c[e],Array.isArray(q)&&(r=q[1],q=c[e]=q[0]),e!==s&&(c[s]=q,delete c[e]),v=g.cssHooks[s],v&&"expand"in v)for(e in q=v.expand(q),delete c[s],q)e in c||(c[e]=q[e],p[e]=r);
else p[s]=r;
for(;
l<f;
l++)if(e=Z.prefilters[l].call(m,b,c,m.opts))return g.isFunction(e.stop)&&(g._queueHooks(m.elem,m.opts.queue).stop=g.proxy(e.stop,e)),e;
return g.map(c,Pb,m),g.isFunction(m.opts.start)&&m.opts.start.call(b,
m),m.progress(m.opts.progress).done(m.opts.done,m.opts.complete).fail(m.opts.fail).always(m.opts.always),g.fx.timer(g.extend(j,{
elem:b,anim:m,queue:m.opts.queue
})),m
}function na(b){
return(b.match(V)||[]).join(" ")
}function oa(b){
return b.getAttribute&&b.getAttribute("class")||""
}function hb(b,c,p,e){
var d;
if(Array.isArray(c))g.each(c,function(c,y){
p||Lc.test(b)?e(b,y):hb(b+"["+("object"==typeof y&&null!=y?c:"")+"]",y,p,e)
});
else if(p||"object"!==g.type(c))e(b,c);
else for(d in c)hb(b+"["+d+"]",c[d],
p,e)
}function Qb(b){
return function(c,p){
"string"!=typeof c&&(p=c,c="*");
var e,d=0,l=c.toLowerCase().match(V)||[];
if(g.isFunction(p))for(;
e=l[d++];
)"+"===e[0]?(e=e.slice(1)||"*",(b[e]=b[e]||[]).unshift(p)):(b[e]=b[e]||[]).push(p)
}
}function Rb(b,c,p,e){
function d(n){
var m;
return l[n]=!0,g.each(b[n]||[],function(b,x){
var g=x(c,p,e);
return"string"!=typeof g||f||l[g]?f?!(m=g):void 0:(c.dataTypes.unshift(g),d(g),!1)
}),m
}var l={

},f=b===ib;
return d(c.dataTypes[0])||!l["*"]&&d("*")
}function jb(b,c){
var p,
e,d=g.ajaxSettings.flatOptions||{

};
for(p in c)void 0!==c[p]&&((d[p]?b:e||(e={

}))[p]=c[p]);
return e&&g.extend(!0,b,e),b
}var pa=[],A=b.document,Mc=Object.getPrototypeOf,qa=pa.slice,Eb=pa.concat,kb=pa.push,Ca=pa.indexOf,Pa={

},Sb=Pa.toString,Qa=Pa.hasOwnProperty,Tb=Qa.toString,Nc=Tb.call(Object),H={

},g=function(b,c){
return new g.fn.init(b,c)
},Oc=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,Pc=/^-ms-/,Qc=/-([a-z])/g,Rc=function(b,c){
return c.toUpperCase()
};
g.fn=g.prototype={
jquery:"3.2.1",constructor:g,length:0,
toArray:function(){
return qa.call(this)
},get:function(b){
return null==b?qa.call(this):0>b?this[b+this.length]:this[b]
},pushStack:function(b){
b=g.merge(this.constructor(),b);
return b.prevObject=this,b
},each:function(b){
return g.each(this,b)
},map:function(b){
return this.pushStack(g.map(this,function(c,p){
return b.call(c,p,c)
}))
},slice:function(){
return this.pushStack(qa.apply(this,arguments))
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
},push:kb,sort:pa.sort,splice:pa.splice
};
g.extend=g.fn.extend=function(){
var b,c,p,e,d,l,f=arguments[0]||{

},n=1,m=arguments.length,j=!1;
"boolean"==typeof f&&(j=f,f=arguments[n]||{

},n++);
"object"==typeof f||g.isFunction(f)||(f={

});
for(n===m&&(f=this,n--);
n<m;
n++)if(null!=(b=arguments[n]))for(c in b)p=f[c],e=b[c],f!==e&&(j&&e&&(g.isPlainObject(e)||(d=Array.isArray(e)))?(d?(d=!1,l=p&&
Array.isArray(p)?p:[]):l=p&&g.isPlainObject(p)?p:{

},f[c]=g.extend(j,l,e)):void 0!==e&&(f[c]=e));
return f
};
g.extend({
expando:"jQuery"+("3.2.1"+Math.random()).replace(/\D/g,""),isReady:!0,error:function(b){
throw Error(b);

},noop:function(){

},isFunction:function(b){
return"function"===g.type(b)
},isWindow:function(b){
return null!=b&&b===b.window
},isNumeric:function(b){
var c=g.type(b);
return("number"===c||"string"===c)&&!isNaN(b-parseFloat(b))
},isPlainObject:function(b){
var c,p;
return!(!b||"[object Object]"!==
Sb.call(b))&&(!(c=Mc(b))||(p=Qa.call(c,"constructor")&&c.constructor,"function"==typeof p&&Tb.call(p)===Nc))
},isEmptyObject:function(b){
for(var c in b)return!1;
return!0
},type:function(b){
return null==b?b+"":"object"==typeof b||"function"==typeof b?Pa[Sb.call(b)]||"object":typeof b
},globalEval:function(b){
d(b)
},camelCase:function(b){
return b.replace(Pc,"ms-").replace(Qc,Rc)
},each:function(b,c){
var p,e=0;
if(j(b))for(p=b.length;
e<p&&!1!==c.call(b[e],e,b[e]);
e++);
else for(e in b)if(!1===c.call(b[e],e,
b[e]))break;
return b
},trim:function(b){
return null==b?"":(b+"").replace(Oc,"")
},makeArray:function(b,c){
var p=c||[];
return null!=b&&(j(Object(b))?g.merge(p,"string"==typeof b?[b]:b):kb.call(p,b)),p
},inArray:function(b,c,p){
return null==c?-1:Ca.call(c,b,p)
},merge:function(b,c){
for(var p=+c.length,e=0,d=b.length;
e<p;
e++)b[d++]=c[e];
return b.length=d,b
},grep:function(b,c,p){
for(var e=[],d=0,g=b.length,l=!p;
d<g;
d++)p=!c(b[d],d),p!==l&&e.push(b[d]);
return e
},map:function(b,c,p){
var e,d,g=0,l=[];
if(j(b))for(e=
b.length;
g<e;
g++)d=c(b[g],g,p),null!=d&&l.push(d);
else for(g in b)d=c(b[g],g,p),null!=d&&l.push(d);
return Eb.apply([],l)
},guid:1,proxy:function(b,c){
var p,e,d;
if("string"==typeof c&&(p=b[c],c=b,b=p),g.isFunction(b))return e=qa.call(arguments,2),d=function(){
return b.apply(c||this,e.concat(qa.call(arguments)))
},d.guid=b.guid=b.guid||g.guid++,d
},now:Date.now,support:H
});
"function"==typeof Symbol&&(g.fn[Symbol.iterator]=pa[Symbol.iterator]);
g.each("Boolean Number String Function Array Date RegExp Object Error Symbol".split(" "),
function(b,c){
Pa["[object "+c+"]"]=c.toLowerCase()
});
var ha,lb=b,D=function(b,c,p,e){
var d,g,l,f,n,m=c&&c.ownerDocument,j=c?c.nodeType:9;
if(p=p||[],"string"!=typeof b||!b||1!==j&&9!==j&&11!==j)return p;
if(!e&&((c?c.ownerDocument||c:W)!==I&&ia(c),c=c||I,X)){
if(11!==j&&(f=Sc.exec(b)))if(d=f[1])if(9===j){
if(!(g=c.getElementById(d)))return p;
if(g.id===d)return p.push(g),p
}else{
if(m&&(g=m.getElementById(d))&&Fa(c,g)&&g.id===d)return p.push(g),p
}else{
if(f[2])return ja.apply(p,c.getElementsByTagName(b)),
p;
if((d=f[3])&&L.getElementsByClassName&&c.getElementsByClassName)return ja.apply(p,c.getElementsByClassName(d)),p
}if(L.qsa&&!Ra[b+" "]&&(!O||!O.test(b))){
if(1!==j)m=c,n=b;
else if("object"!==c.nodeName.toLowerCase()){
(l=c.getAttribute("id"))?l=l.replace(Ub,Vb):c.setAttribute("id",l=M);
g=Ga(b);
for(d=g.length;
d--;
)g[d]="#"+l+" "+Sa(g[d]);
n=g.join(",");
m=mb.test(b)&&nb(c.parentNode)||c
}if(n)try{
return ja.apply(p,m.querySelectorAll(n)),p
}catch(s){

}finally{
l===M&&c.removeAttribute("id")
}
}
}return Wb(b.replace(Ta,
"$1"),c,p,e)
},ob=function(){
function b(p,e){
return c.push(p+" ")>C.cacheLength&&delete b[c.shift()],b[p+" "]=e
}var c=[];
return b
},aa=function(b){
return b[M]=!0,b
},ca=function(b){
var c=I.createElement("fieldset");
try{
return!!b(c)
}catch(p){
return!1
}finally{
c.parentNode&&c.parentNode.removeChild(c)
}
},pb=function(b,c){
for(var p=b.split("|"),e=p.length;
e--;
)C.attrHandle[p[e]]=c
},Xb=function(b,c){
var p=c&&b,e=p&&1===b.nodeType&&1===c.nodeType&&b.sourceIndex-c.sourceIndex;
if(e)return e;
if(p)for(;
p=p.nextSibling;
)if(p===
c)return-1;
return b?1:-1
},Tc=function(b){
return function(c){
return"input"===c.nodeName.toLowerCase()&&c.type===b
}
},Uc=function(b){
return function(c){
var p=c.nodeName.toLowerCase();
return("input"===p||"button"===p)&&c.type===b
}
},Yb=function(b){
return function(c){
return"form"in c?c.parentNode&&!1===c.disabled?"label"in c?"label"in c.parentNode?c.parentNode.disabled===b:c.disabled===b:c.isDisabled===b||c.isDisabled!==!b&&Vc(c)===b:c.disabled===b:"label"in c&&c.disabled===b
}
},ra=function(b){
return aa(function(c){
return c=
+c,aa(function(p,e){
for(var d,g=b([],p.length,c),l=g.length;
l--;
)p[d=g[l]]&&(p[d]=!(e[d]=p[d]))
})
})
},nb=function(b){
return b&&"undefined"!=typeof b.getElementsByTagName&&b
},Zb=function(){

},Sa=function(b){
for(var c=0,p=b.length,e="";
c<p;
c++)e+=b[c].value;
return e
},Ua=function(b,c,p){
var e=c.dir,d=c.next,g=d||e,l=p&&"parentNode"===g,f=Wc++;
return c.first?function(c,p,y){
for(;
c=c[e];
)if(1===c.nodeType||l)return b(c,p,y);
return!1
}:function(c,p,y){
var n,m,j,s=[da,f];
if(y)for(;
c=c[e];
){
if((1===c.nodeType||
l)&&b(c,p,y))return!0
}else for(;
c=c[e];
)if(1===c.nodeType||l)if(j=c[M]||(c[M]={

}),m=j[c.uniqueID]||(j[c.uniqueID]={

}),d&&d===c.nodeName.toLowerCase())c=c[e]||c;
else{
if((n=m[g])&&n[0]===da&&n[1]===f)return s[2]=n[2];
if(m[g]=s,s[2]=b(c,p,y))return!0
}return!1
}
},qb=function(b){
return 1<b.length?function(c,p,e){
for(var d=b.length;
d--;
)if(!b[d](c,p,e))return!1;
return!0
}:b[0]
},Va=function(b,c,p,e,d){
for(var g,l=[],f=0,n=b.length,m=null!=c;
f<n;
f++)(g=b[f])&&(p&&!p(g,e,d)||(l.push(g),m&&c.push(f)));
return l
},
rb=function(b,c,p,e,d,g){
return e&&!e[M]&&(e=rb(e)),d&&!d[M]&&(d=rb(d,g)),aa(function(g,l,f,n){
var N,m,j=[],s=[],r=l.length,q;
if(!(q=g)){
q=c||"*";
for(var v=f.nodeType?[f]:f,t=[],u=0,B=v.length;
u<B;
u++)D(q,v[u],t);
q=t
}q=!b||!g&&c?q:Va(q,j,b,f,n);
v=p?d||(g?b:r||e)?[]:l:q;
if(p&&p(q,v,f,n),e){
N=Va(v,s);
e(N,[],f,n);
for(f=N.length;
f--;
)(m=N[f])&&(v[s[f]]=!(q[s[f]]=m))
}if(g){
if(d||b){
if(d){
N=[];
for(f=v.length;
f--;
)(m=v[f])&&N.push(q[f]=m);
d(null,v=[],N,n)
}for(f=v.length;
f--;
)(m=v[f])&&-1<(N=d?sa(g,m):j[f])&&
(g[N]=!(l[N]=m))
}
}else v=Va(v===l?v.splice(r,v.length):v),d?d(null,l,v,n):ja.apply(l,v)
})
},sb=function(b){
var c,e,d,g=b.length,l=C.relative[b[0].type];
e=l||C.relative[" "];
for(var f=l?1:0,n=Ua(function(b){
return b===c
},e,!0),m=Ua(function(b){
return-1<sa(c,b)
},e,!0),j=[function(b,x,e){
b=!l&&(e||x!==Wa)||((c=x).nodeType?n(b,x,e):m(b,x,e));
return c=null,b
}];
f<g;
f++)if(e=C.relative[b[f].type])j=[Ua(qb(j),e)];
else{
if(e=C.filter[b[f].type].apply(null,b[f].matches),e[M]){
for(d=++f;
d<g&&!C.relative[b[d].type];
d++);

return rb(1<f&&qb(j),1<f&&Sa(b.slice(0,f-1).concat({
value:" "===b[f-2].type?"*":""
})).replace(Ta,"$1"),e,f<d&&sb(b.slice(f,d)),d<g&&sb(b=b.slice(d)),d<g&&Sa(b))
}j.push(e)
}return qb(j)
},ya,L,C,Xa,$b,Ga,tb,Wb,Wa,ka,za,ia,I,Y,X,O,ta,Ya,Fa,M="sizzle"+1*new Date,W=lb.document,da=0,Wc=0,ac=ob(),bc=ob(),Ra=ob(),ub=function(b,c){
return b===c&&(za=!0),0
},Xc={

}.hasOwnProperty,ua=[],Yc=ua.pop,Zc=ua.push,ja=ua.push,cc=ua.slice,sa=function(b,c){
for(var e=0,d=b.length;
e<d;
e++)if(b[e]===c)return e;
return-1
},$c=
/[\x20\t\r\n\f]+/g,Ta=/^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,ad=/^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,bd=/^[\x20\t\r\n\f]*([>+~]|[\x20\t\r\n\f])[\x20\t\r\n\f]*/,cd=/=[\x20\t\r\n\f]*([^\]'"]*?)[\x20\t\r\n\f]*\]/g,dd=RegExp(":((?:\\\\.|[\\w-]|[^\x00-\\xa0])+)(?:\\((('((?:\\\\.|[^\\\\'])*)'|\"((?:\\\\.|[^\\\\\"])*)\")|((?:\\\\.|[^\\\\()[\\]]|\\[[\\x20\\t\\r\\n\\f]*((?:\\\\.|[\\w-]|[^\x00-\\xa0])+)(?:[\\x20\\t\\r\\n\\f]*([*^$|!~]?=)[\\x20\\t\\r\\n\\f]*(?:'((?:\\\\.|[^\\\\'])*)'|\"((?:\\\\.|[^\\\\\"])*)\"|((?:\\\\.|[\\w-]|[^\x00-\\xa0])+))|)[\\x20\\t\\r\\n\\f]*\\])*)|.*)\\)|)"),
ed=/^(?:\\.|[\w-]|[^\x00-\xa0])+$/,Za={
ID:/^#((?:\\.|[\w-]|[^\x00-\xa0])+)/,CLASS:/^\.((?:\\.|[\w-]|[^\x00-\xa0])+)/,TAG:/^((?:\\.|[\w-]|[^\x00-\xa0])+|[*])/,ATTR:RegExp("^\\[[\\x20\\t\\r\\n\\f]*((?:\\\\.|[\\w-]|[^\x00-\\xa0])+)(?:[\\x20\\t\\r\\n\\f]*([*^$|!~]?=)[\\x20\\t\\r\\n\\f]*(?:'((?:\\\\.|[^\\\\'])*)'|\"((?:\\\\.|[^\\\\\"])*)\"|((?:\\\\.|[\\w-]|[^\x00-\\xa0])+))|)[\\x20\\t\\r\\n\\f]*\\]"),PSEUDO:RegExp("^:((?:\\\\.|[\\w-]|[^\x00-\\xa0])+)(?:\\((('((?:\\\\.|[^\\\\'])*)'|\"((?:\\\\.|[^\\\\\"])*)\")|((?:\\\\.|[^\\\\()[\\]]|\\[[\\x20\\t\\r\\n\\f]*((?:\\\\.|[\\w-]|[^\x00-\\xa0])+)(?:[\\x20\\t\\r\\n\\f]*([*^$|!~]?=)[\\x20\\t\\r\\n\\f]*(?:'((?:\\\\.|[^\\\\'])*)'|\"((?:\\\\.|[^\\\\\"])*)\"|((?:\\\\.|[\\w-]|[^\x00-\\xa0])+))|)[\\x20\\t\\r\\n\\f]*\\])*)|.*)\\)|)"),
CHILD:RegExp("^:(only|first|last|nth|nth-last)-(child|of-type)(?:\\([\\x20\\t\\r\\n\\f]*(even|odd|(([+-]|)(\\d*)n|)[\\x20\\t\\r\\n\\f]*(?:([+-]|)[\\x20\\t\\r\\n\\f]*(\\d+)|))[\\x20\\t\\r\\n\\f]*\\)|)","i"),bool:RegExp("^(?:checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)$","i"),needsContext:RegExp("^[\\x20\\t\\r\\n\\f]*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\\([\\x20\\t\\r\\n\\f]*((?:-\\d)?\\d*)[\\x20\\t\\r\\n\\f]*\\)|)(?=[^-]|$)",
"i")
},fd=/^(?:input|select|textarea|button)$/i,gd=/^h\d$/i,Ha=/^[^{
]+\{
\s*\[native \w/,Sc=/^(?:#([\w-]+)|(\w+)|\.([\w-]+))$/,mb=/[+~]/,ea=/\\([\da-f]{
1,6
}[\x20\t\r\n\f]?|([\x20\t\r\n\f])|.)/ig,fa=function(b,c,e){
b="0x"+c-65536;
return b!==b||e?c:0>b?String.fromCharCode(b+65536):String.fromCharCode(b>>10|55296,1023&b|56320)
},Ub=/([\0-\x1f\x7f]|^-?\d)|^-$|[^\0-\x1f\x7f-\uFFFF\w-]/g,Vb=function(b,c){
return c?"\x00"===b?"\ufffd":b.slice(0,-1)+"\\"+b.charCodeAt(b.length-1).toString(16)+" ":"\\"+b
},dc=function(){
ia()
},
Vc=Ua(function(b){
return!0===b.disabled&&("form"in b||"label"in b)
},{
dir:"parentNode",next:"legend"
});
try{
ja.apply(ua=cc.call(W.childNodes),W.childNodes),ua[W.childNodes.length].nodeType
}catch(Jd){
ja={
apply:ua.length?function(b,c){
Zc.apply(b,cc.call(c))
}:function(b,c){
for(var e=b.length,d=0;
b[e++]=c[d++];
);
b.length=e-1
}
}
}L=D.support={

};
$b=D.isXML=function(b){
b=b&&(b.ownerDocument||b).documentElement;
return!!b&&"HTML"!==b.nodeName
};
ia=D.setDocument=function(b){
var c,e;
b=b?b.ownerDocument||b:W;
return b!==
I&&9===b.nodeType&&b.documentElement?(I=b,Y=I.documentElement,X=!$b(I),W!==I&&(e=I.defaultView)&&e.top!==e&&(e.addEventListener?e.addEventListener("unload",dc,!1):e.attachEvent&&e.attachEvent("onunload",dc)),L.attributes=ca(function(b){
return b.className="i",!b.getAttribute("className")
}),L.getElementsByTagName=ca(function(b){
return b.appendChild(I.createComment("")),!b.getElementsByTagName("*").length
}),L.getElementsByClassName=Ha.test(I.getElementsByClassName),L.getById=ca(function(b){
return Y.appendChild(b).id=
M,!I.getElementsByName||!I.getElementsByName(M).length
}),L.getById?(C.filter.ID=function(b){
var c=b.replace(ea,fa);
return function(b){
return b.getAttribute("id")===c
}
},C.find.ID=function(b,c){
if("undefined"!=typeof c.getElementById&&X){
var x=c.getElementById(b);
return x?[x]:[]
}
}):(C.filter.ID=function(b){
var c=b.replace(ea,fa);
return function(b){
return(b="undefined"!=typeof b.getAttributeNode&&b.getAttributeNode("id"))&&b.value===c
}
},C.find.ID=function(b,c){
if("undefined"!=typeof c.getElementById&&
X){
var x,e,p,y=c.getElementById(b);
if(y){
if(x=y.getAttributeNode("id"),x&&x.value===b)return[y];
p=c.getElementsByName(b);
for(e=0;
y=p[e++];
)if(x=y.getAttributeNode("id"),x&&x.value===b)return[y]
}return[]
}
}),C.find.TAG=L.getElementsByTagName?function(b,c){
return"undefined"!=typeof c.getElementsByTagName?c.getElementsByTagName(b):L.qsa?c.querySelectorAll(b):void 0
}:function(b,c){
var x,e=[],p=0,y=c.getElementsByTagName(b);
if("*"===b){
for(;
x=y[p++];
)1===x.nodeType&&e.push(x);
return e
}return y
},C.find.CLASS=
L.getElementsByClassName&&function(b,c){
if("undefined"!=typeof c.getElementsByClassName&&X)return c.getElementsByClassName(b)
},ta=[],O=[],(L.qsa=Ha.test(I.querySelectorAll))&&(ca(function(b){
Y.appendChild(b).innerHTML="<a id='"+M+"'></a><select id='"+M+"-\r\\' msallowcapture=''><option selected=''></option></select>";
b.querySelectorAll("[msallowcapture^='']").length&&O.push("[*^$]=[\\x20\\t\\r\\n\\f]*(?:''|\"\")");
b.querySelectorAll("[selected]").length||O.push("\\[[\\x20\\t\\r\\n\\f]*(?:value|checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)");

b.querySelectorAll("[id~="+M+"-]").length||O.push("~=");
b.querySelectorAll(":checked").length||O.push(":checked");
b.querySelectorAll("a#"+M+"+*").length||O.push(".#.+[+~]")
}),ca(function(b){
b.innerHTML="<a href='' disabled='disabled'></a><select disabled='disabled'><option/></select>";
var c=I.createElement("input");
c.setAttribute("type","hidden");
b.appendChild(c).setAttribute("name","D");
b.querySelectorAll("[name=d]").length&&O.push("name[\\x20\\t\\r\\n\\f]*[*^$|!~]?=");
2!==b.querySelectorAll(":enabled").length&&
O.push(":enabled",":disabled");
Y.appendChild(b).disabled=!0;
2!==b.querySelectorAll(":disabled").length&&O.push(":enabled",":disabled");
b.querySelectorAll("*,:x");
O.push(",.*:")
})),(L.matchesSelector=Ha.test(Ya=Y.matches||Y.webkitMatchesSelector||Y.mozMatchesSelector||Y.oMatchesSelector||Y.msMatchesSelector))&&ca(function(b){
L.disconnectedMatch=Ya.call(b,"*");
Ya.call(b,"[s!='']:x");
ta.push("!=",":((?:\\\\.|[\\w-]|[^\x00-\\xa0])+)(?:\\((('((?:\\\\.|[^\\\\'])*)'|\"((?:\\\\.|[^\\\\\"])*)\")|((?:\\\\.|[^\\\\()[\\]]|\\[[\\x20\\t\\r\\n\\f]*((?:\\\\.|[\\w-]|[^\x00-\\xa0])+)(?:[\\x20\\t\\r\\n\\f]*([*^$|!~]?=)[\\x20\\t\\r\\n\\f]*(?:'((?:\\\\.|[^\\\\'])*)'|\"((?:\\\\.|[^\\\\\"])*)\"|((?:\\\\.|[\\w-]|[^\x00-\\xa0])+))|)[\\x20\\t\\r\\n\\f]*\\])*)|.*)\\)|)")
}),
O=O.length&&RegExp(O.join("|")),ta=ta.length&&RegExp(ta.join("|")),c=Ha.test(Y.compareDocumentPosition),Fa=c||Ha.test(Y.contains)?function(b,c){
var x=9===b.nodeType?b.documentElement:b,e=c&&c.parentNode;
return b===e||!(!e||1!==e.nodeType||!(x.contains?x.contains(e):b.compareDocumentPosition&&16&b.compareDocumentPosition(e)))
}:function(b,c){
if(c)for(;
c=c.parentNode;
)if(c===b)return!0;
return!1
},ub=c?function(b,c){
if(b===c)return za=!0,0;
var x=!b.compareDocumentPosition-!c.compareDocumentPosition;
return x?
x:(x=(b.ownerDocument||b)===(c.ownerDocument||c)?b.compareDocumentPosition(c):1,1&x||!L.sortDetached&&c.compareDocumentPosition(b)===x?b===I||b.ownerDocument===W&&Fa(W,b)?-1:c===I||c.ownerDocument===W&&Fa(W,c)?1:ka?sa(ka,b)-sa(ka,c):0:4&x?-1:1)
}:function(b,c){
if(b===c)return za=!0,0;
var x,e=0;
x=b.parentNode;
var p=c.parentNode,y=[b],d=[c];
if(!x||!p)return b===I?-1:c===I?1:x?-1:p?1:ka?sa(ka,b)-sa(ka,c):0;
if(x===p)return Xb(b,c);
for(x=b;
x=x.parentNode;
)y.unshift(x);
for(x=c;
x=x.parentNode;
)d.unshift(x);

for(;
y[e]===d[e];
)e++;
return e?Xb(y[e],d[e]):y[e]===W?-1:d[e]===W?1:0
},I):I
};
D.matches=function(b,c){
return D(b,null,null,c)
};
D.matchesSelector=function(b,c){
if((b.ownerDocument||b)!==I&&ia(b),c=c.replace(cd,"='$1']"),L.matchesSelector&&X&&!Ra[c+" "]&&(!ta||!ta.test(c))&&(!O||!O.test(c)))try{
var e=Ya.call(b,c);
if(e||L.disconnectedMatch||b.document&&11!==b.document.nodeType)return e
}catch(d){

}return 0<D(c,I,null,[b]).length
};
D.contains=function(b,c){
return(b.ownerDocument||b)!==I&&ia(b),Fa(b,c)
};
D.attr=
function(b,c){
(b.ownerDocument||b)!==I&&ia(b);
var e=C.attrHandle[c.toLowerCase()],e=e&&Xc.call(C.attrHandle,c.toLowerCase())?e(b,c,!X):void 0;
return void 0!==e?e:L.attributes||!X?b.getAttribute(c):(e=b.getAttributeNode(c))&&e.specified?e.value:null
};
D.escape=function(b){
return(b+"").replace(Ub,Vb)
};
D.error=function(b){
throw Error("Syntax error, unrecognized expression: "+b);

};
D.uniqueSort=function(b){
var c,e=[],d=0,g=0;
if(za=!L.detectDuplicates,ka=!L.sortStable&&b.slice(0),b.sort(ub),za){
for(;
c=b[g++];
)c===
b[g]&&(d=e.push(g));
for(;
d--;
)b.splice(e[d],1)
}return ka=null,b
};
Xa=D.getText=function(b){
var c,e="",d=0;
if(c=b.nodeType)if(1===c||9===c||11===c){
if("string"==typeof b.textContent)return b.textContent;
for(b=b.firstChild;
b;
b=b.nextSibling)e+=Xa(b)
}else{
if(3===c||4===c)return b.nodeValue
}else for(;
c=b[d++];
)e+=Xa(c);
return e
};
C=D.selectors={
cacheLength:50,createPseudo:aa,match:Za,attrHandle:{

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
ATTR:function(b){
return b[1]=b[1].replace(ea,fa),b[3]=(b[3]||b[4]||b[5]||"").replace(ea,fa),"~="===b[2]&&(b[3]=" "+b[3]+" "),b.slice(0,4)
},CHILD:function(b){
return b[1]=b[1].toLowerCase(),"nth"===b[1].slice(0,3)?(b[3]||D.error(b[0]),b[4]=+(b[4]?b[5]+(b[6]||1):2*("even"===b[3]||"odd"===b[3])),b[5]=+(b[7]+b[8]||"odd"===b[3])):b[3]&&D.error(b[0]),b
},PSEUDO:function(b){
var c,e=!b[6]&&b[2];
return Za.CHILD.test(b[0])?null:(b[3]?b[2]=b[4]||b[5]||"":e&&dd.test(e)&&
(c=Ga(e,!0))&&(c=e.indexOf(")",e.length-c)-e.length)&&(b[0]=b[0].slice(0,c),b[2]=e.slice(0,c)),b.slice(0,3))
}
},filter:{
TAG:function(b){
var c=b.replace(ea,fa).toLowerCase();
return"*"===b?function(){
return!0
}:function(b){
return b.nodeName&&b.nodeName.toLowerCase()===c
}
},CLASS:function(b){
var c=ac[b+" "];
return c||(c=RegExp("(^|[\\x20\\t\\r\\n\\f])"+b+"([\\x20\\t\\r\\n\\f]|$)"))&&ac(b,function(b){
return c.test("string"==typeof b.className&&b.className||"undefined"!=typeof b.getAttribute&&b.getAttribute("class")||
"")
})
},ATTR:function(b,c,e){
return function(d){
d=D.attr(d,b);
return null==d?"!="===c:!c||(d+="","="===c?d===e:"!="===c?d!==e:"^="===c?e&&0===d.indexOf(e):"*="===c?e&&-1<d.indexOf(e):"$="===c?e&&d.slice(-e.length)===e:"~="===c?-1<(" "+d.replace($c," ")+" ").indexOf(e):"|="===c&&(d===e||d.slice(0,e.length+1)===e+"-"))
}
},CHILD:function(b,c,e,d,g){
var l="nth"!==b.slice(0,3),f="last"!==b.slice(-4),n="of-type"===c;
return 1===d&&0===g?function(b){
return!!b.parentNode
}:function(c,e,p){
var y,m,j,s,r,q;
e=l!==
f?"nextSibling":"previousSibling";
var v=c.parentNode,t=n&&c.nodeName.toLowerCase();
p=!p&&!n;
var u=!1;
if(v){
if(l){
for(;
e;
){
for(s=c;
s=s[e];
)if(n?s.nodeName.toLowerCase()===t:1===s.nodeType)return!1;
q=e="only"===b&&!q&&"nextSibling"
}return!0
}if(q=[f?v.firstChild:v.lastChild],f&&p){
s=v;
j=s[M]||(s[M]={

});
m=j[s.uniqueID]||(j[s.uniqueID]={

});
y=m[b]||[];
u=(r=y[0]===da&&y[1])&&y[2];
for(s=r&&v.childNodes[r];
s=++r&&s&&s[e]||(u=r=0)||q.pop();
)if(1===s.nodeType&&++u&&s===c){
m[b]=[da,r,u];
break
}
}else if(p&&(s=
c,j=s[M]||(s[M]={

}),m=j[s.uniqueID]||(j[s.uniqueID]={

}),y=m[b]||[],r=y[0]===da&&y[1],u=r),!1===u)for(;
(s=++r&&s&&s[e]||(u=r=0)||q.pop())&&(!(n?s.nodeName.toLowerCase()===t:1===s.nodeType)||!++u||!(p&&(j=s[M]||(s[M]={

}),m=j[s.uniqueID]||(j[s.uniqueID]={

}),m[b]=[da,u]),s===c));
);
return u-=g,u===d||0===u%d&&0<=u/d
}
}
},PSEUDO:function(b,c){
var e,d=C.pseudos[b]||C.setFilters[b.toLowerCase()]||D.error("unsupported pseudo: "+b);
return d[M]?d(c):1<d.length?(e=[b,b,"",c],C.setFilters.hasOwnProperty(b.toLowerCase())?
aa(function(b,x){
for(var e,p=d(b,c),g=p.length;
g--;
)e=sa(b,p[g]),b[e]=!(x[e]=p[g])
}):function(b){
return d(b,0,e)
}):d
}
},pseudos:{
not:aa(function(b){
var c=[],e=[],d=tb(b.replace(Ta,"$1"));
return d[M]?aa(function(b,c,x,e){
var p;
x=d(b,null,e,[]);
for(e=b.length;
e--;
)(p=x[e])&&(b[e]=!(c[e]=p))
}):function(b,x,g){
return c[0]=b,d(c,null,g,e),c[0]=null,!e.pop()
}
}),has:aa(function(b){
return function(c){
return 0<D(b,c).length
}
}),contains:aa(function(b){
return b=b.replace(ea,fa),function(c){
return-1<(c.textContent||
c.innerText||Xa(c)).indexOf(b)
}
}),lang:aa(function(b){
return ed.test(b||"")||D.error("unsupported lang: "+b),b=b.replace(ea,fa).toLowerCase(),function(c){
var e;
do if(e=X?c.lang:c.getAttribute("xml:lang")||c.getAttribute("lang"))return e=e.toLowerCase(),e===b||0===e.indexOf(b+"-");
while((c=c.parentNode)&&1===c.nodeType);
return!1
}
}),target:function(b){
var c=lb.location&&lb.location.hash;
return c&&c.slice(1)===b.id
},root:function(b){
return b===Y
},focus:function(b){
return b===I.activeElement&&(!I.hasFocus||
I.hasFocus())&&!(!b.type&&!b.href&&!~b.tabIndex)
},enabled:Yb(!1),disabled:Yb(!0),checked:function(b){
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
return!C.pseudos.empty(b)
},header:function(b){
return gd.test(b.nodeName)
},input:function(b){
return fd.test(b.nodeName)
},
button:function(b){
var c=b.nodeName.toLowerCase();
return"input"===c&&"button"===b.type||"button"===c
},text:function(b){
var c;
return"input"===b.nodeName.toLowerCase()&&"text"===b.type&&(null==(c=b.getAttribute("type"))||"text"===c.toLowerCase())
},first:ra(function(){
return[0]
}),last:ra(function(b,c){
return[c-1]
}),eq:ra(function(b,c,e){
return[0>e?e+c:e]
}),even:ra(function(b,c){
for(var e=0;
e<c;
e+=2)b.push(e);
return b
}),odd:ra(function(b,c){
for(var e=1;
e<c;
e+=2)b.push(e);
return b
}),lt:ra(function(b,c,
e){
for(c=0>e?e+c:e;
0<=--c;
)b.push(c);
return b
}),gt:ra(function(b,c,e){
for(e=0>e?e+c:e;
++e<c;
)b.push(e);
return b
})
}
};
C.pseudos.nth=C.pseudos.eq;
for(ya in{
radio:!0,checkbox:!0,file:!0,password:!0,image:!0
})C.pseudos[ya]=Tc(ya);
for(ya in{
submit:!0,reset:!0
})C.pseudos[ya]=Uc(ya);
Zb.prototype=C.filters=C.pseudos;
C.setFilters=new Zb;
Ga=D.tokenize=function(b,c){
var e,d,g,l,f,n,m;
if(f=bc[b+" "])return c?0:f.slice(0);
f=b;
n=[];
for(m=C.preFilter;
f;
){
e&&!(d=ad.exec(f))||(d&&(f=f.slice(d[0].length)||f),n.push(g=
[]));
e=!1;
(d=bd.exec(f))&&(e=d.shift(),g.push({
value:e,type:d[0].replace(Ta," ")
}),f=f.slice(e.length));
for(l in C.filter)!(d=Za[l].exec(f))||m[l]&&!(d=m[l](d))||(e=d.shift(),g.push({
value:e,type:l,matches:d
}),f=f.slice(e.length));
if(!e)break
}return c?f.length:f?D.error(b):bc(b,n).slice(0)
};
ha=(tb=D.compile=function(b,c){
var e,d=[],g=[],f=Ra[b+" "];
if(!f){
c||(c=Ga(b));
for(e=c.length;
e--;
)f=sb(c[e]),f[M]?d.push(f):g.push(f);
e=Ra;
var l=0<d.length,n=0<g.length,f=function(b,c,e,x,p){
var y,f,m,j=0,s="0",
N=b&&[],r=[],q=Wa,v=b||n&&C.find.TAG("*",p),t=da+=null==q?1:Math.random()||0.1,u=v.length;
for(p&&(Wa=c===I||c||p);
s!==u&&null!=(y=v[s]);
s++){
if(n&&y){
f=0;
for(c||y.ownerDocument===I||(ia(y),e=!X);
m=g[f++];
)if(m(y,c||I,e)){
x.push(y);
break
}p&&(da=t)
}l&&((y=!m&&y)&&j--,b&&N.push(y))
}if(j+=s,l&&s!==j){
for(f=0;
m=d[f++];
)m(N,r,c,e);
if(b){
if(0<j)for(;
s--;
)N[s]||r[s]||(r[s]=Yc.call(x));
r=Va(r)
}ja.apply(x,r);
p&&!b&&0<r.length&&1<j+d.length&&D.uniqueSort(x)
}return p&&(da=t,Wa=q),N
},f=l?aa(f):f,f=e(b,f);
f.selector=
b
}return f
},Wb=D.select=function(b,c,e,d){
var g,f,l,n,m,j="function"==typeof b&&b,s=!d&&Ga(b=j.selector||b);
if(e=e||[],1===s.length){
if(f=s[0]=s[0].slice(0),2<f.length&&"ID"===(l=f[0]).type&&9===c.nodeType&&X&&C.relative[f[1].type]){
if(c=(C.find.ID(l.matches[0].replace(ea,fa),c)||[])[0],!c)return e;
j&&(c=c.parentNode);
b=b.slice(f.shift().value.length)
}for(g=Za.needsContext.test(b)?0:f.length;
g--&&!(l=f[g],C.relative[n=l.type]);
)if((m=C.find[n])&&(d=m(l.matches[0].replace(ea,fa),mb.test(f[0].type)&&
nb(c.parentNode)||c))){
if(f.splice(g,1),b=d.length&&Sa(f),!b)return ja.apply(e,d),e;
break
}
}return(j||tb(b,s))(d,c,!X,e,!c||mb.test(b)&&nb(c.parentNode)||c),e
},L.sortStable=M.split("").sort(ub).join("")===M,L.detectDuplicates=!!za,ia(),L.sortDetached=ca(function(b){
return 1&b.compareDocumentPosition(I.createElement("fieldset"))
}),ca(function(b){
return b.innerHTML="<a href='#'></a>","#"===b.firstChild.getAttribute("href")
})||pb("type|href|height|width",function(b,c,e){
if(!e)return b.getAttribute(c,
"type"===c.toLowerCase()?1:2)
}),L.attributes&&ca(function(b){
return b.innerHTML="<input/>",b.firstChild.setAttribute("value",""),""===b.firstChild.getAttribute("value")
})||pb("value",function(b,c,e){
if(!e&&"input"===b.nodeName.toLowerCase())return b.defaultValue
}),ca(function(b){
return null==b.getAttribute("disabled")
})||pb("checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped",function(b,c,e){
var d;
if(!e)return!0===b[c]?c.toLowerCase():
(d=b.getAttributeNode(c))&&d.specified?d.value:null
}),D);
g.find=ha;
g.expr=ha.selectors;
g.expr[":"]=g.expr.pseudos;
g.uniqueSort=g.unique=ha.uniqueSort;
g.text=ha.getText;
g.isXMLDoc=ha.isXML;
g.contains=ha.contains;
g.escapeSelector=ha.escape;
var Aa=function(b,c,e){
for(var d=[],f=void 0!==e;
(b=b[c])&&9!==b.nodeType;
)if(1===b.nodeType){
if(f&&g(b).is(e))break;
d.push(b)
}return d
},ec=function(b,c){
for(var e=[];
b;
b=b.nextSibling)1===b.nodeType&&b!==c&&e.push(b);
return e
},fc=g.expr.match.needsContext,gc=/^<([a-z][^\/\0>:\x20\t\r\n\f]*)[\x20\t\r\n\f]*\/?>(?:<\/\1>|)$/i,
Bc=/^.[^:#\[\.,]*$/;
g.filter=function(b,c,e){
var d=c[0];
return e&&(b=":not("+b+")"),1===c.length&&1===d.nodeType?g.find.matchesSelector(d,b)?[d]:[]:g.find.matches(b,g.grep(c,function(b){
return 1===b.nodeType
}))
};
g.fn.extend({
find:function(b){
var c,e,d=this.length,f=this;
if("string"!=typeof b)return this.pushStack(g(b).filter(function(){
for(c=0;
c<d;
c++)if(g.contains(f[c],this))return!0
}));
e=this.pushStack([]);
for(c=0;
c<d;
c++)g.find(b,f[c],e);
return 1<d?g.uniqueSort(e):e
},filter:function(b){
return this.pushStack(r(this,
b||[],!1))
},not:function(b){
return this.pushStack(r(this,b||[],!0))
},is:function(b){
return!!r(this,"string"==typeof b&&fc.test(b)?g(b):b||[],!1).length
}
});
var hc,hd=/^(?:\s*(<[\w\W]+>)[^>]*|#([\w-]+))$/;
(g.fn.init=function(b,c,e){
var d,f;
if(!b)return this;
if(e=e||hc,"string"==typeof b){
if(d="<"===b[0]&&">"===b[b.length-1]&&3<=b.length?[null,b,null]:hd.exec(b),!d||!d[1]&&c)return!c||c.jquery?(c||e).find(b):this.constructor(c).find(b);
if(d[1]){
if(c=c instanceof g?c[0]:c,g.merge(this,g.parseHTML(d[1],
c&&c.nodeType?c.ownerDocument||c:A,!0)),gc.test(d[1])&&g.isPlainObject(c))for(d in c)g.isFunction(this[d])?this[d](c[d]):this.attr(d,c[d]);
return this
}return f=A.getElementById(d[2]),f&&(this[0]=f,this.length=1),this
}return b.nodeType?(this[0]=b,this.length=1,this):g.isFunction(b)?void 0!==e.ready?e.ready(b):b(g):g.makeArray(b,this)
}).prototype=g.fn;
hc=g(A);
var id=/^(?:parents|prev(?:Until|All))/,jd={
children:!0,contents:!0,next:!0,prev:!0
};
g.fn.extend({
has:function(b){
var c=g(b,this),e=c.length;

return this.filter(function(){
for(var b=0;
b<e;
b++)if(g.contains(this,c[b]))return!0
})
},closest:function(b,c){
var e,d=0,f=this.length,l=[],n="string"!=typeof b&&g(b);
if(!fc.test(b))for(;
d<f;
d++)for(e=this[d];
e&&e!==c;
e=e.parentNode)if(11>e.nodeType&&(n?-1<n.index(e):1===e.nodeType&&g.find.matchesSelector(e,b))){
l.push(e);
break
}return this.pushStack(1<l.length?g.uniqueSort(l):l)
},index:function(b){
return b?"string"==typeof b?Ca.call(g(b),this[0]):Ca.call(this,b.jquery?b[0]:b):this[0]&&this[0].parentNode?
this.first().prevAll().length:-1
},add:function(b,c){
return this.pushStack(g.uniqueSort(g.merge(this.get(),g(b,c))))
},addBack:function(b){
return this.add(null==b?this.prevObject:this.prevObject.filter(b))
}
});
g.each({
parent:function(b){
return(b=b.parentNode)&&11!==b.nodeType?b:null
},parents:function(b){
return Aa(b,"parentNode")
},parentsUntil:function(b,c,e){
return Aa(b,"parentNode",e)
},next:function(b){
return t(b,"nextSibling")
},prev:function(b){
return t(b,"previousSibling")
},nextAll:function(b){
return Aa(b,
"nextSibling")
},prevAll:function(b){
return Aa(b,"previousSibling")
},nextUntil:function(b,c,e){
return Aa(b,"nextSibling",e)
},prevUntil:function(b,c,e){
return Aa(b,"previousSibling",e)
},siblings:function(b){
return ec((b.parentNode||{

}).firstChild,b)
},children:function(b){
return ec(b.firstChild)
},contents:function(b){
return f(b,"iframe")?b.contentDocument:(f(b,"template")&&(b=b.content||b),g.merge([],b.childNodes))
}
},function(b,c){
g.fn[b]=function(e,d){
var f=g.map(this,c,e);
return"Until"!==b.slice(-5)&&
(d=e),d&&"string"==typeof d&&(f=g.filter(d,f)),1<this.length&&(jd[b]||g.uniqueSort(f),id.test(b)&&f.reverse()),this.pushStack(f)
}
});
var V=/[^\x20\t\r\n\f]+/g;
g.Callbacks=function(b){
var c;
if("string"==typeof b){
var e={

};
c=(g.each(b.match(V)||[],function(b,c){
e[c]=!0
}),e)
}else c=g.extend({

},b);
b=c;
var d,f,l,n,m=[],j=[],s=-1,r=function(){
n=n||b.once;
for(l=d=!0;
j.length;
s=-1)for(f=j.shift();
++s<m.length;
)!1===m[s].apply(f[0],f[1])&&b.stopOnFalse&&(s=m.length,f=!1);
b.memory||(f=!1);
d=!1;
n&&(m=f?[]:"")
},
q={
add:function(){
return m&&(f&&!d&&(s=m.length-1,j.push(f)),function Jc(c){
g.each(c,function(c,e){
g.isFunction(e)?b.unique&&q.has(e)||m.push(e):e&&e.length&&"string"!==g.type(e)&&Jc(e)
})
}(arguments),f&&!d&&r()),this
},remove:function(){
return g.each(arguments,function(b,c){
for(var e;
-1<(e=g.inArray(c,m,e));
)m.splice(e,1),e<=s&&s--
}),this
},has:function(b){
return b?-1<g.inArray(b,m):0<m.length
},empty:function(){
return m&&(m=[]),this
},disable:function(){
return n=j=[],m=f="",this
},disabled:function(){
return!m
},
lock:function(){
return n=j=[],f||d||(m=f=""),this
},locked:function(){
return!!n
},fireWith:function(b,c){
return n||(c=c||[],c=[b,c.slice?c.slice():c],j.push(c),d||r()),this
},fire:function(){
return q.fireWith(this,arguments),this
},fired:function(){
return!!l
}
};
return q
};
g.extend({
Deferred:function(c){
var d=[["notify","progress",g.Callbacks("memory"),g.Callbacks("memory"),2],["resolve","done",g.Callbacks("once memory"),g.Callbacks("once memory"),0,"resolved"],["reject","fail",g.Callbacks("once memory"),
g.Callbacks("once memory"),1,"rejected"]],p="pending",f={
state:function(){
return p
},always:function(){
return l.done(arguments).fail(arguments),this
},"catch":function(b){
return f.then(null,b)
},pipe:function(){
var b=arguments;
return g.Deferred(function(c){
g.each(d,function(e,x){
var d=g.isFunction(b[x[4]])&&b[x[4]];
l[x[1]](function(){
var b=d&&d.apply(this,arguments);
b&&g.isFunction(b.promise)?b.promise().progress(c.notify).done(c.resolve).fail(c.reject):c[x[0]+"With"](this,d?[b]:arguments)
})
});
b=null
}).promise()
},
then:function(c,x,p){
function f(c,x,d,p){
return function(){
var y=this,n=arguments,z=function(){
var b,z;
if(!(c<l)){
if(b=d.apply(y,n),b===x.promise())throw new TypeError("Thenable self-resolution");
z=b&&("object"==typeof b||"function"==typeof b)&&b.then;
g.isFunction(z)?p?z.call(b,f(l,x,q,p),f(l,x,e,p)):(l++,z.call(b,f(l,x,q,p),f(l,x,e,p),f(l,x,q,x.notifyWith))):(d!==q&&(y=void 0,n=[b]),(p||x.resolveWith)(y,n))
}
},m=p?z:function(){
try{
z()
}catch(b){
g.Deferred.exceptionHook&&g.Deferred.exceptionHook(b,
m.stackTrace),c+1>=l&&(d!==e&&(y=void 0,n=[b]),x.rejectWith(y,n))
}
};
c?m():(g.Deferred.getStackHook&&(m.stackTrace=g.Deferred.getStackHook()),b.setTimeout(m))
}
}var l=0;
return g.Deferred(function(b){
d[0][3].add(f(0,b,g.isFunction(p)?p:q,b.notifyWith));
d[1][3].add(f(0,b,g.isFunction(c)?c:q));
d[2][3].add(f(0,b,g.isFunction(x)?x:e))
}).promise()
},promise:function(b){
return null!=b?g.extend(b,f):f
}
},l={

};
return g.each(d,function(b,c){
var e=c[2],x=c[5];
f[c[1]]=e.add;
x&&e.add(function(){
p=x
},d[3-b][2].disable,
d[0][2].lock);
e.add(c[3].fire);
l[c[0]]=function(){
return l[c[0]+"With"](this===l?void 0:this,arguments),this
};
l[c[0]+"With"]=e.fireWith
}),f.promise(l),c&&c.call(l,l),l
},when:function(b){
var c=arguments.length,e=c,d=Array(e),f=qa.call(arguments),n=g.Deferred(),m=function(b){
return function(e){
d[b]=this;
f[b]=1<arguments.length?qa.call(arguments):e;
--c||n.resolveWith(d,f)
}
};
if(1>=c&&(l(b,n.done(m(e)).resolve,n.reject,!c),"pending"===n.state()||g.isFunction(f[e]&&f[e].then)))return n.then();
for(;
e--;
)l(f[e],
m(e),n.reject);
return n.promise()
}
});
var kd=/^(Eval|Internal|Range|Reference|Syntax|Type|URI)Error$/;
g.Deferred.exceptionHook=function(c,e){
b.console&&b.console.warn&&c&&kd.test(c.name)&&b.console.warn("jQuery.Deferred exception: "+c.message,c.stack,e)
};
g.readyException=function(c){
b.setTimeout(function(){
throw c;

})
};
var vb=g.Deferred();
g.fn.ready=function(b){
return vb.then(b)["catch"](function(b){
g.readyException(b)
}),this
};
g.extend({
isReady:!1,readyWait:1,ready:function(b){
(!0===b?--g.readyWait:
g.isReady)||(g.isReady=!0,!0!==b&&0<--g.readyWait||vb.resolveWith(A,[g]))
}
});
g.ready.then=vb.then;
"complete"===A.readyState||"loading"!==A.readyState&&!A.documentElement.doScroll?b.setTimeout(g.ready):(A.addEventListener("DOMContentLoaded",n),b.addEventListener("load",n));
var ga=function(b,c,e,d,f,l,n){
var m=0,j=b.length,s=null==e;
if("object"===g.type(e))for(m in f=!0,e)ga(b,c,m,e[m],!0,l,n);
else if(void 0!==d&&(f=!0,g.isFunction(d)||(n=!0),s&&(n?(c.call(b,d),c=null):(s=c,c=function(b,c,e){
return s.call(g(b),
e)
})),c))for(;
m<j;
m++)c(b[m],e,n?d:d.call(b[m],m,c(b[m],e)));
return f?b:s?c.call(b):j?c(b[0],e):l
},$a=function(b){
return 1===b.nodeType||9===b.nodeType||!+b.nodeType
};
m.uid=1;
m.prototype={
cache:function(b){
var c=b[this.expando];
return c||(c={

},$a(b)&&(b.nodeType?b[this.expando]=c:Object.defineProperty(b,this.expando,{
value:c,configurable:!0
}))),c
},set:function(b,c,e){
var d;
b=this.cache(b);
if("string"==typeof c)b[g.camelCase(c)]=e;
else for(d in c)b[g.camelCase(d)]=c[d];
return b
},get:function(b,c){
return void 0===
c?this.cache(b):b[this.expando]&&b[this.expando][g.camelCase(c)]
},access:function(b,c,e){
return void 0===c||c&&"string"==typeof c&&void 0===e?this.get(b,c):(this.set(b,c,e),void 0!==e?e:c)
},remove:function(b,c){
var e,d=b[this.expando];
if(void 0!==d){
if(void 0!==c){
Array.isArray(c)?c=c.map(g.camelCase):(c=g.camelCase(c),c=c in d?[c]:c.match(V)||[]);
for(e=c.length;
e--;
)delete d[c[e]]
}(void 0===c||g.isEmptyObject(d))&&(b.nodeType?b[this.expando]=void 0:delete b[this.expando])
}
},hasData:function(b){
b=
b[this.expando];
return void 0!==b&&!g.isEmptyObject(b)
}
};
var E=new m,Q=new m,Dc=/^(?:\{
[\w\W]*\
}|\[[\w\W]*\])$/,Cc=/[A-Z]/g;
g.extend({
hasData:function(b){
return Q.hasData(b)||E.hasData(b)
},data:function(b,c,e){
return Q.access(b,c,e)
},removeData:function(b,c){
Q.remove(b,c)
},_data:function(b,c,e){
return E.access(b,c,e)
},_removeData:function(b,c){
E.remove(b,c)
}
});
g.fn.extend({
data:function(b,c){
var e,d,f,l=this[0],n=l&&l.attributes;
if(void 0===b){
if(this.length&&(f=Q.get(l),1===l.nodeType&&!E.get(l,
"hasDataAttrs"))){
for(e=n.length;
e--;
)n[e]&&(d=n[e].name,0===d.indexOf("data-")&&(d=g.camelCase(d.slice(5)),s(l,d,f[d])));
E.set(l,"hasDataAttrs",!0)
}return f
}return"object"==typeof b?this.each(function(){
Q.set(this,b)
}):ga(this,function(c){
var e;
if(l&&void 0===c){
if((e=Q.get(l,b),void 0!==e)||(e=s(l,b),void 0!==e))return e
}else this.each(function(){
Q.set(this,b,c)
})
},null,c,1<arguments.length,null,!0)
},removeData:function(b){
return this.each(function(){
Q.remove(this,b)
})
}
});
g.extend({
queue:function(b,
c,e){
var d;
if(b)return c=(c||"fx")+"queue",d=E.get(b,c),e&&(!d||Array.isArray(e)?d=E.access(b,c,g.makeArray(e)):d.push(e)),d||[]
},dequeue:function(b,c){
c=c||"fx";
var e=g.queue(b,c),d=e.length,f=e.shift(),l=g._queueHooks(b,c),n=function(){
g.dequeue(b,c)
};
"inprogress"===f&&(f=e.shift(),d--);
f&&("fx"===c&&e.unshift("inprogress"),delete l.stop,f.call(b,n,l));
!d&&l&&l.empty.fire()
},_queueHooks:function(b,c){
var e=c+"queueHooks";
return E.get(b,e)||E.access(b,e,{
empty:g.Callbacks("once memory").add(function(){
E.remove(b,
[c+"queue",e])
})
})
}
});
g.fn.extend({
queue:function(b,c){
var e=2;
return"string"!=typeof b&&(c=b,b="fx",e--),arguments.length<e?g.queue(this[0],b):void 0===c?this:this.each(function(){
var e=g.queue(this,b,c);
g._queueHooks(this,b);
"fx"===b&&"inprogress"!==e[0]&&g.dequeue(this,b)
})
},dequeue:function(b){
return this.each(function(){
g.dequeue(this,b)
})
},clearQueue:function(b){
return this.queue(b||"fx",[])
},promise:function(b,c){
var e,d=1,f=g.Deferred(),l=this,n=this.length,m=function(){
--d||f.resolveWith(l,
[l])
};
"string"!=typeof b&&(c=b,b=void 0);
for(b=b||"fx";
n--;
)(e=E.get(l[n],b+"queueHooks"))&&e.empty&&(d++,e.empty.add(m));
return m(),f.promise(c)
}
});
var ic=/[+-]?(?:\d*\.|)\d+(?:[eE][+-]?\d+|)/.source,Da=RegExp("^(?:([+-])=|)("+ic+")([a-z%]*)$","i"),ma=["Top","Right","Bottom","Left"],La=function(b,c){
return b=c||b,"none"===b.style.display||""===b.style.display&&g.contains(b.ownerDocument,b)&&"none"===g.css(b,"display")
},jc=function(b,c,e,d){
var g,f={

};
for(g in c)f[g]=b.style[g],b.style[g]=c[g];
e=
e.apply(b,d||[]);
for(g in c)b.style[g]=f[g];
return e
},zb={

};
g.fn.extend({
show:function(){
return u(this,!0)
},hide:function(){
return u(this)
},toggle:function(b){
return"boolean"==typeof b?b?this.show():this.hide():this.each(function(){
La(this)?g(this).show():g(this).hide()
})
}
});
var kc=/^(?:checkbox|radio)$/i,Ab=/<([a-z][^\/\0>\x20\t\r\n\f]+)/i,Bb=/^$|\/(?:java|ecma)script/i,T={
option:[1,"<select multiple='multiple'>","</select>"],thead:[1,"<table>","</table>"],col:[2,"<table><colgroup>","</colgroup></table>"],
tr:[2,"<table><tbody>","</tbody></table>"],td:[3,"<table><tbody><tr>","</tr></tbody></table>"],_default:[0,"",""]
};
T.optgroup=T.option;
T.tbody=T.tfoot=T.colgroup=T.caption=T.thead;
T.th=T.td;
var Ec=/<|&#?\w+;
/,ab=A.createDocumentFragment().appendChild(A.createElement("div")),bb=A.createElement("input");
bb.setAttribute("type","radio");
bb.setAttribute("checked","checked");
bb.setAttribute("name","t");
ab.appendChild(bb);
H.checkClone=ab.cloneNode(!0).cloneNode(!0).lastChild.checked;
ab.innerHTML="<textarea>x</textarea>";

H.noCloneChecked=!!ab.cloneNode(!0).lastChild.defaultValue;
!0;
var cb=A.documentElement,ld=/^key/,md=/^(?:mouse|pointer|contextmenu|drag|drop)|click/,lc=/^([^.]*)(?:\.(.+)|)/;
g.event={
global:{

},add:function(b,c,e,d,f){
var l,n,m,j,s,r,q,v,t,u;
if(s=E.get(b)){
e.handler&&(l=e,e=l.handler,f=l.selector);
f&&g.find.matchesSelector(cb,f);
e.guid||(e.guid=g.guid++);
(j=s.events)||(j=s.events={

});
(n=s.handle)||(n=s.handle=function(c){
return"undefined"!=typeof g&&g.event.triggered!==c.type?g.event.dispatch.apply(b,
arguments):void 0
});
c=(c||"").match(V)||[""];
for(s=c.length;
s--;
)m=lc.exec(c[s])||[],t=u=m[1],m=(m[2]||"").split(".").sort(),t&&(q=g.event.special[t]||{

},t=(f?q.delegateType:q.bindType)||t,q=g.event.special[t]||{

},r=g.extend({
type:t,origType:u,data:d,handler:e,guid:e.guid,selector:f,needsContext:f&&g.expr.match.needsContext.test(f),namespace:m.join(".")
},l),(v=j[t])||(v=j[t]=[],v.delegateCount=0,q.setup&&!1!==q.setup.call(b,d,m,n)||b.addEventListener&&b.addEventListener(t,n)),q.add&&(q.add.call(b,
r),r.handler.guid||(r.handler.guid=e.guid)),f?v.splice(v.delegateCount++,0,r):v.push(r),g.event.global[t]=!0)
}
},remove:function(b,c,e,d,f){
var l,n,m,j,s,r,q,v,t,u,B,C=E.hasData(b)&&E.get(b);
if(C&&(j=C.events)){
c=(c||"").match(V)||[""];
for(s=c.length;
s--;
)if(m=lc.exec(c[s])||[],t=B=m[1],u=(m[2]||"").split(".").sort(),t){
q=g.event.special[t]||{

};
t=(d?q.delegateType:q.bindType)||t;
v=j[t]||[];
m=m[2]&&RegExp("(^|\\.)"+u.join("\\.(?:.*\\.|)")+"(\\.|$)");
for(n=l=v.length;
l--;
)r=v[l],!f&&B!==r.origType||
e&&e.guid!==r.guid||m&&!m.test(r.namespace)||d&&d!==r.selector&&("**"!==d||!r.selector)||(v.splice(l,1),r.selector&&v.delegateCount--,q.remove&&q.remove.call(b,r));
n&&!v.length&&(q.teardown&&!1!==q.teardown.call(b,u,C.handle)||g.removeEvent(b,t,C.handle),delete j[t])
}else for(t in j)g.event.remove(b,t+c[s],e,d,!0);
g.isEmptyObject(j)&&E.remove(b,"handle events")
}
},dispatch:function(b){
var c=g.event.fix(b),e,d,f,l,n,m,j=Array(arguments.length);
d=(E.get(this,"events")||{

})[c.type]||[];
var s=g.event.special[c.type]||
{

};
j[0]=c;
for(e=1;
e<arguments.length;
e++)j[e]=arguments[e];
if(c.delegateTarget=this,!s.preDispatch||!1!==s.preDispatch.call(this,c)){
m=g.event.handlers.call(this,c,d);
for(e=0;
(l=m[e++])&&!c.isPropagationStopped();
){
c.currentTarget=l.elem;
for(d=0;
(n=l.handlers[d++])&&!c.isImmediatePropagationStopped();
)c.rnamespace&&!c.rnamespace.test(n.namespace)||(c.handleObj=n,c.data=n.data,f=((g.event.special[n.origType]||{

}).handle||n.handler).apply(l.elem,j),void 0!==f&&!1===(c.result=f)&&(c.preventDefault(),
c.stopPropagation()))
}return s.postDispatch&&s.postDispatch.call(this,c),c.result
}
},handlers:function(b,c){
var e,d,f,l,n,m=[],j=c.delegateCount,s=b.target;
if(j&&s.nodeType&&!("click"===b.type&&1<=b.button))for(;
s!==this;
s=s.parentNode||this)if(1===s.nodeType&&("click"!==b.type||!0!==s.disabled)){
l=[];
n={

};
for(e=0;
e<j;
e++)d=c[e],f=d.selector+" ",void 0===n[f]&&(n[f]=d.needsContext?-1<g(f,this).index(s):g.find(f,this,null,[s]).length),n[f]&&l.push(d);
l.length&&m.push({
elem:s,handlers:l
})
}return s=this,
j<c.length&&m.push({
elem:s,handlers:c.slice(j)
}),m
},addProp:function(b,c){
Object.defineProperty(g.Event.prototype,b,{
enumerable:!0,configurable:!0,get:g.isFunction(c)?function(){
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
return b[g.expando]?b:new g.Event(b)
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
g.removeEvent=function(b,c,e){
b.removeEventListener&&b.removeEventListener(c,
e)
};
g.Event=function(b,c){
return this instanceof g.Event?(b&&b.type?(this.originalEvent=b,this.type=b.type,this.isDefaultPrevented=b.defaultPrevented||void 0===b.defaultPrevented&&!1===b.returnValue?J:U,this.target=b.target&&3===b.target.nodeType?b.target.parentNode:b.target,this.currentTarget=b.currentTarget,this.relatedTarget=b.relatedTarget):this.type=b,c&&g.extend(this,c),this.timeStamp=b&&b.timeStamp||g.now(),void(this[g.expando]=!0)):new g.Event(b,c)
};
g.Event.prototype={
constructor:g.Event,
isDefaultPrevented:U,isPropagationStopped:U,isImmediatePropagationStopped:U,isSimulated:!1,preventDefault:function(){
var b=this.originalEvent;
this.isDefaultPrevented=J;
b&&!this.isSimulated&&b.preventDefault()
},stopPropagation:function(){
var b=this.originalEvent;
this.isPropagationStopped=J;
b&&!this.isSimulated&&b.stopPropagation()
},stopImmediatePropagation:function(){
var b=this.originalEvent;
this.isImmediatePropagationStopped=J;
b&&!this.isSimulated&&b.stopImmediatePropagation();
this.stopPropagation()
}
};

g.each({
altKey:!0,bubbles:!0,cancelable:!0,changedTouches:!0,ctrlKey:!0,detail:!0,eventPhase:!0,metaKey:!0,pageX:!0,pageY:!0,shiftKey:!0,view:!0,"char":!0,charCode:!0,key:!0,keyCode:!0,button:!0,buttons:!0,clientX:!0,clientY:!0,offsetX:!0,offsetY:!0,pointerId:!0,pointerType:!0,screenX:!0,screenY:!0,targetTouches:!0,toElement:!0,touches:!0,which:function(b){
var c=b.button;
return null==b.which&&ld.test(b.type)?null!=b.charCode?b.charCode:b.keyCode:!b.which&&void 0!==c&&md.test(b.type)?1&c?1:2&c?3:4&
c?2:0:b.which
}
},g.event.addProp);
g.each({
mouseenter:"mouseover",mouseleave:"mouseout",pointerenter:"pointerover",pointerleave:"pointerout"
},function(b,c){
g.event.special[b]={
delegateType:c,bindType:c,handle:function(b){
var e,d=b.relatedTarget,f=b.handleObj;
return d&&(d===this||g.contains(this,d))||(b.type=f.origType,e=f.handler.apply(this,arguments),b.type=c),e
}
}
});
g.fn.extend({
on:function(b,c,e,d){
return P(this,b,c,e,d)
},one:function(b,c,e,d){
return P(this,b,c,e,d,1)
},off:function(b,c,e){
var d,f;

if(b&&b.preventDefault&&b.handleObj)return d=b.handleObj,g(b.delegateTarget).off(d.namespace?d.origType+"."+d.namespace:d.origType,d.selector,d.handler),this;
if("object"==typeof b){
for(f in b)this.off(f,c,b[f]);
return this
}return!1!==c&&"function"!=typeof c||(e=c,c=void 0),!1===e&&(e=U),this.each(function(){
g.event.remove(this,b,e,c)
})
}
});
var nd=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([a-z][^\/\0>\x20\t\r\n\f]*)[^>]*)\/>/gi,od=/<script|<style|<link/i,Ic=/checked\s*(?:[^=]|=\s*.checked.)/i,
Hc=/^true\/(.*)/,Kc=/^\s*<!(?:\[CDATA\[|--)|(?:\]\]|--)>\s*$/g;
g.extend({
htmlPrefilter:function(b){
return b.replace(nd,"<$1></$2>")
},clone:function(b,c,e){
var d,f,l,n,m=b.cloneNode(!0),j=g.contains(b.ownerDocument,b);
if(!H.noCloneChecked&&!(1!==b.nodeType&&11!==b.nodeType||g.isXMLDoc(b))){
n=B(m);
l=B(b);
d=0;
for(f=l.length;
d<f;
d++){
var s=l[d],r=n[d],q=r.nodeName.toLowerCase();
"input"===q&&kc.test(s.type)?r.checked=s.checked:"input"!==q&&"textarea"!==q||(r.defaultValue=s.defaultValue)
}
}if(c)if(e){
l=
l||B(b);
n=n||B(m);
d=0;
for(f=l.length;
d<f;
d++)Db(l[d],n[d])
}else Db(b,m);
return n=B(m,"script"),0<n.length&&G(n,!j&&B(b,"script")),m
},cleanData:function(b){
for(var c,e,d,f=g.event.special,l=0;
void 0!==(e=b[l]);
l++)if($a(e)){
if(c=e[E.expando]){
if(c.events)for(d in c.events)f[d]?g.event.remove(e,d):g.removeEvent(e,d,c.handle);
e[E.expando]=void 0
}e[Q.expando]&&(e[Q.expando]=void 0)
}
}
});
g.fn.extend({
detach:function(b){
return Fb(this,b,!0)
},remove:function(b){
return Fb(this,b)
},text:function(b){
return ga(this,
function(b){
return void 0===b?g.text(this):this.empty().each(function(){
1!==this.nodeType&&11!==this.nodeType&&9!==this.nodeType||(this.textContent=b)
})
},null,b,arguments.length)
},append:function(){
return wa(this,arguments,function(b){
(1===this.nodeType||11===this.nodeType||9===this.nodeType)&&Cb(this,b).appendChild(b)
})
},prepend:function(){
return wa(this,arguments,function(b){
if(1===this.nodeType||11===this.nodeType||9===this.nodeType){
var c=Cb(this,b);
c.insertBefore(b,c.firstChild)
}
})
},before:function(){
return wa(this,
arguments,function(b){
this.parentNode&&this.parentNode.insertBefore(b,this)
})
},after:function(){
return wa(this,arguments,function(b){
this.parentNode&&this.parentNode.insertBefore(b,this.nextSibling)
})
},empty:function(){
for(var b,c=0;
null!=(b=this[c]);
c++)1===b.nodeType&&(g.cleanData(B(b,!1)),b.textContent="");
return this
},clone:function(b,c){
return b=null!=b&&b,c=null==c?b:c,this.map(function(){
return g.clone(this,b,c)
})
},html:function(b){
return ga(this,function(b){
var c=this[0]||{

},e=0,d=this.length;

if(void 0===b&&1===c.nodeType)return c.innerHTML;
if("string"==typeof b&&!od.test(b)&&!T[(Ab.exec(b)||["",""])[1].toLowerCase()]){
b=g.htmlPrefilter(b);
try{
for(;
e<d;
e++)c=this[e]||{

},1===c.nodeType&&(g.cleanData(B(c,!1)),c.innerHTML=b);
c=0
}catch(f){

}
}c&&this.empty().append(b)
},null,b,arguments.length)
},replaceWith:function(){
var b=[];
return wa(this,arguments,function(c){
var e=this.parentNode;
0>g.inArray(this,b)&&(g.cleanData(B(this)),e&&e.replaceChild(c,this))
},b)
}
});
g.each({
appendTo:"append",prependTo:"prepend",
insertBefore:"before",insertAfter:"after",replaceAll:"replaceWith"
},function(b,c){
g.fn[b]=function(b){
for(var e=[],d=g(b),f=d.length-1,l=0;
l<=f;
l++)b=l===f?this:this.clone(!0),g(d[l])[c](b),kb.apply(e,b.get());
return this.pushStack(e)
}
});
var Gb=/^margin/,fb=RegExp("^("+ic+")(?!px)[a-z%]+$","i"),Ma=function(c){
var e=c.ownerDocument.defaultView;
return e&&e.opener||(e=b),e.getComputedStyle(c)
},eb=function(){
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
cb.appendChild(db);
var c=b.getComputedStyle(ba);
mc="1%"!==c.top;
nc="2px"===c.marginLeft;
oc="4px"===c.width;
ba.style.marginRight="50%";
pc="4px"===c.marginRight;
cb.removeChild(db);
ba=null
}
},mc,oc,pc,nc,db=A.createElement("div"),ba=A.createElement("div");
ba.style&&(ba.style.backgroundClip="content-box",ba.cloneNode(!0).style.backgroundClip="",H.clearCloneStyle="content-box"===ba.style.backgroundClip,db.style.cssText="border:0;
width:8px;
height:0;
top:0;
left:-9999px;
padding:0;
margin-top:1px;
position:absolute",
db.appendChild(ba),g.extend(H,{
pixelPosition:function(){
return eb(),mc
},boxSizingReliable:function(){
return eb(),oc
},pixelMarginRight:function(){
return eb(),pc
},reliableMarginLeft:function(){
return eb(),nc
}
}));
!0;
var pd=/^(none|table(?!-c[ea]).+)/,qc=/^--/,qd={
position:"absolute",visibility:"hidden",display:"block"
},rc={
letterSpacing:"0",fontWeight:"400"
},Kb=["Webkit","Moz","ms"],Jb=A.createElement("div").style;
g.extend({
cssHooks:{
opacity:{
get:function(b,c){
if(c){
var e=Ea(b,"opacity");
return""===
e?"1":e
}
}
}
},cssNumber:{
animationIterationCount:!0,columnCount:!0,fillOpacity:!0,flexGrow:!0,flexShrink:!0,fontWeight:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,widows:!0,zIndex:!0,zoom:!0
},cssProps:{
"float":"cssFloat"
},style:function(b,c,e,d){
if(b&&3!==b.nodeType&&8!==b.nodeType&&b.style){
var f,l,n,m=g.camelCase(c),j=qc.test(c),s=b.style;
return j||(c=Ib(m)),n=g.cssHooks[c]||g.cssHooks[m],void 0===e?n&&"get"in n&&void 0!==(f=n.get(b,!1,d))?f:s[c]:(l=typeof e,"string"===l&&(f=Da.exec(e))&&f[1]&&
(e=v(b,c,f),l="number"),null!=e&&e===e&&("number"===l&&(e+=f&&f[3]||(g.cssNumber[m]?"":"px")),H.clearCloneStyle||""!==e||0!==c.indexOf("background")||(s[c]="inherit"),n&&"set"in n&&void 0===(e=n.set(b,e,d))||(j?s.setProperty(c,e):s[c]=e)),void 0)
}
},css:function(b,c,e,d){
var f,l,n,m=g.camelCase(c);
return qc.test(c)||(c=Ib(m)),n=g.cssHooks[c]||g.cssHooks[m],n&&"get"in n&&(f=n.get(b,!0,e)),void 0===f&&(f=Ea(b,c,d)),"normal"===f&&c in rc&&(f=rc[c]),""===e||e?(l=parseFloat(f),!0===e||isFinite(l)?l||0:
f):f
}
});
g.each(["height","width"],function(b,c){
g.cssHooks[c]={
get:function(b,e,d){
if(e)return!pd.test(g.css(b,"display"))||b.getClientRects().length&&b.getBoundingClientRect().width?Nb(b,c,d):jc(b,qd,function(){
return Nb(b,c,d)
})
},set:function(b,e,d){
var f,l=d&&Ma(b);
d=d&&Mb(b,c,d,"border-box"===g.css(b,"boxSizing",!1,l),l);
return d&&(f=Da.exec(e))&&"px"!==(f[3]||"px")&&(b.style[c]=e,e=g.css(b,c)),Lb(b,e,d)
}
}
});
g.cssHooks.marginLeft=Hb(H.reliableMarginLeft,function(b,c){
if(c)return(parseFloat(Ea(b,
"marginLeft"))||b.getBoundingClientRect().left-jc(b,{
marginLeft:0
},function(){
return b.getBoundingClientRect().left
}))+"px"
});
g.each({
margin:"",padding:"",border:"Width"
},function(b,c){
g.cssHooks[b+c]={
expand:function(e){
var d=0,g={

};
for(e="string"==typeof e?e.split(" "):[e];
4>d;
d++)g[b+ma[d]+c]=e[d]||e[d-2]||e[0];
return g
}
};
Gb.test(b)||(g.cssHooks[b+c].set=Lb)
});
g.fn.extend({
css:function(b,c){
return ga(this,function(b,c,e){
var d,f={

},l=0;
if(Array.isArray(c)){
e=Ma(b);
for(d=c.length;
l<d;
l++)f[c[l]]=
g.css(b,c[l],!1,e);
return f
}return void 0!==e?g.style(b,c,e):g.css(b,c)
},b,c,1<arguments.length)
}
});
g.Tween=R;
R.prototype={
constructor:R,init:function(b,c,e,d,f,l){
this.elem=b;
this.prop=e;
this.easing=f||g.easing._default;
this.options=c;
this.start=this.now=this.cur();
this.end=d;
this.unit=l||(g.cssNumber[e]?"":"px")
},cur:function(){
var b=R.propHooks[this.prop];
return b&&b.get?b.get(this):R.propHooks._default.get(this)
},run:function(b){
var c,e=R.propHooks[this.prop];
return this.options.duration?this.pos=
c=g.easing[this.easing](b,this.options.duration*b,0,1,this.options.duration):this.pos=c=b,this.now=(this.end-this.start)*c+this.start,this.options.step&&this.options.step.call(this.elem,this.now,this),e&&e.set?e.set(this):R.propHooks._default.set(this),this
}
};
R.prototype.init.prototype=R.prototype;
R.propHooks={
_default:{
get:function(b){
var c;
return 1!==b.elem.nodeType||null!=b.elem[b.prop]&&null==b.elem.style[b.prop]?b.elem[b.prop]:(c=g.css(b.elem,b.prop,""),c&&"auto"!==c?c:0)
},set:function(b){
g.fx.step[b.prop]?
g.fx.step[b.prop](b):1!==b.elem.nodeType||null==b.elem.style[g.cssProps[b.prop]]&&!g.cssHooks[b.prop]?b.elem[b.prop]=b.now:g.style(b.elem,b.prop,b.now+b.unit)
}
}
};
R.propHooks.scrollTop=R.propHooks.scrollLeft={
set:function(b){
b.elem.nodeType&&b.elem.parentNode&&(b.elem[b.prop]=b.now)
}
};
g.easing={
linear:function(b){
return b
},swing:function(b){
return 0.5-Math.cos(b*Math.PI)/2
},_default:"swing"
};
g.fx=R.prototype.init;
g.fx.step={

};
var xa,Na,rd=/^(?:toggle|show|hide)$/,sd=/queueHooks$/;
g.Animation=g.extend(Z,
{
tweeners:{
"*":[function(b,c){
var e=this.createTween(b,c);
return v(e.elem,b,Da.exec(c),e),e
}]
},tweener:function(b,c){
g.isFunction(b)?(c=b,b=["*"]):b=b.match(V);
for(var e,d=0,f=b.length;
d<f;
d++)e=b[d],Z.tweeners[e]=Z.tweeners[e]||[],Z.tweeners[e].unshift(c)
},prefilters:[function(b,c,e){
var d,f,l,n,m,j,s,r,q="width"in c||"height"in c,v=this,t={

},B=b.style,C=b.nodeType&&La(b),A=E.get(b,"fxshow");
e.queue||(n=g._queueHooks(b,"fx"),null==n.unqueued&&(n.unqueued=0,m=n.empty.fire,n.empty.fire=function(){
n.unqueued||
m()
}),n.unqueued++,v.always(function(){
v.always(function(){
n.unqueued--;
g.queue(b,"fx").length||n.empty.fire()
})
}));
for(d in c)if(f=c[d],rd.test(f)){
if(delete c[d],l=l||"toggle"===f,f===(C?"hide":"show")){
if("show"!==f||!A||void 0===A[d])continue;
C=!0
}t[d]=A&&A[d]||g.style(b,d)
}if(j=!g.isEmptyObject(c),j||!g.isEmptyObject(t))for(d in q&&1===b.nodeType&&(e.overflow=[B.overflow,B.overflowX,B.overflowY],s=A&&A.display,null==s&&(s=E.get(b,"display")),r=g.css(b,"display"),"none"===r&&(s?r=s:(u([b],!0),
s=b.style.display||s,r=g.css(b,"display"),u([b]))),("inline"===r||"inline-block"===r&&null!=s)&&"none"===g.css(b,"float")&&(j||(v.done(function(){
B.display=s
}),null==s&&(r=B.display,s="none"===r?"":r)),B.display="inline-block")),e.overflow&&(B.overflow="hidden",v.always(function(){
B.overflow=e.overflow[0];
B.overflowX=e.overflow[1];
B.overflowY=e.overflow[2]
})),j=!1,t)j||(A?"hidden"in A&&(C=A.hidden):A=E.access(b,"fxshow",{
display:s
}),l&&(A.hidden=!C),C&&u([b],!0),v.done(function(){
C||u([b]);
E.remove(b,
"fxshow");
for(d in t)g.style(b,d,t[d])
})),j=Pb(C?A[d]:0,d,v),d in A||(A[d]=j.start,C&&(j.end=j.start,j.start=0))
}],prefilter:function(b,c){
c?Z.prefilters.unshift(b):Z.prefilters.push(b)
}
});
g.speed=function(b,c,e){
var d=b&&"object"==typeof b?g.extend({

},b):{
complete:e||!e&&c||g.isFunction(b)&&b,duration:b,easing:e&&c||c&&!g.isFunction(c)&&c
};
return g.fx.off?d.duration=0:"number"!=typeof d.duration&&(d.duration in g.fx.speeds?d.duration=g.fx.speeds[d.duration]:d.duration=g.fx.speeds._default),null!=
d.queue&&!0!==d.queue||(d.queue="fx"),d.old=d.complete,d.complete=function(){
g.isFunction(d.old)&&d.old.call(this);
d.queue&&g.dequeue(this,d.queue)
},d
};
g.fn.extend({
fadeTo:function(b,c,e,d){
return this.filter(La).css("opacity",0).show().end().animate({
opacity:c
},b,e,d)
},animate:function(b,c,e,d){
var f=g.isEmptyObject(b),l=g.speed(c,e,d);
c=function(){
var c=Z(this,g.extend({

},b),l);
(f||E.get(this,"finish"))&&c.stop(!0)
};
return c.finish=c,f||!1===l.queue?this.each(c):this.queue(l.queue,c)
},stop:function(b,
c,e){
var d=function(b){
var c=b.stop;
delete b.stop;
c(e)
};
return"string"!=typeof b&&(e=c,c=b,b=void 0),c&&!1!==b&&this.queue(b||"fx",[]),this.each(function(){
var c=!0,f=null!=b&&b+"queueHooks",l=g.timers,n=E.get(this);
if(f)n[f]&&n[f].stop&&d(n[f]);
else for(f in n)n[f]&&n[f].stop&&sd.test(f)&&d(n[f]);
for(f=l.length;
f--;
)l[f].elem!==this||null!=b&&l[f].queue!==b||(l[f].anim.stop(e),c=!1,l.splice(f,1));
!c&&e||g.dequeue(this,b)
})
},finish:function(b){
return!1!==b&&(b=b||"fx"),this.each(function(){
var c,
e=E.get(this),d=e[b+"queue"];
c=e[b+"queueHooks"];
var f=g.timers,l=d?d.length:0;
e.finish=!0;
g.queue(this,b,[]);
c&&c.stop&&c.stop.call(this,!0);
for(c=f.length;
c--;
)f[c].elem===this&&f[c].queue===b&&(f[c].anim.stop(!0),f.splice(c,1));
for(c=0;
c<l;
c++)d[c]&&d[c].finish&&d[c].finish.call(this);
delete e.finish
})
}
});
g.each(["toggle","show","hide"],function(b,c){
var e=g.fn[c];
g.fn[c]=function(b,d,f){
return null==b||"boolean"==typeof b?e.apply(this,arguments):this.animate(Oa(c,!0),b,d,f)
}
});
g.each({
slideDown:Oa("show"),
slideUp:Oa("hide"),slideToggle:Oa("toggle"),fadeIn:{
opacity:"show"
},fadeOut:{
opacity:"hide"
},fadeToggle:{
opacity:"toggle"
}
},function(b,c){
g.fn[b]=function(b,e,d){
return this.animate(c,b,e,d)
}
});
g.timers=[];
g.fx.tick=function(){
var b,c=0,e=g.timers;
for(xa=g.now();
c<e.length;
c++)b=e[c],b()||e[c]!==b||e.splice(c--,1);
e.length||g.fx.stop();
xa=void 0
};
g.fx.timer=function(b){
g.timers.push(b);
g.fx.start()
};
g.fx.interval=13;
g.fx.start=function(){
Na||(Na=!0,gb())
};
g.fx.stop=function(){
Na=null
};
g.fx.speeds=
{
slow:600,fast:200,_default:400
};
g.fn.delay=function(c,e){
return c=g.fx?g.fx.speeds[c]||c:c,e=e||"fx",this.queue(e,function(e,d){
var f=b.setTimeout(e,c);
d.stop=function(){
b.clearTimeout(f)
}
})
};
var Ba=A.createElement("input"),td=A.createElement("select").appendChild(A.createElement("option"));
Ba.type="checkbox";
H.checkOn=""!==Ba.value;
H.optSelected=td.selected;
Ba=A.createElement("input");
Ba.value="t";
Ba.type="radio";
H.radioValue="t"===Ba.value;
var sc,Ia=g.expr.attrHandle;
g.fn.extend({
attr:function(b,
c){
return ga(this,g.attr,b,c,1<arguments.length)
},removeAttr:function(b){
return this.each(function(){
g.removeAttr(this,b)
})
}
});
g.extend({
attr:function(b,c,e){
var d,f,l=b.nodeType;
if(3!==l&&8!==l&&2!==l)return"undefined"==typeof b.getAttribute?g.prop(b,c,e):(1===l&&g.isXMLDoc(b)||(f=g.attrHooks[c.toLowerCase()]||(g.expr.match.bool.test(c)?sc:void 0)),void 0!==e?null===e?void g.removeAttr(b,c):f&&"set"in f&&void 0!==(d=f.set(b,e,c))?d:(b.setAttribute(c,e+""),e):f&&"get"in f&&null!==(d=f.get(b,c))?d:
(d=g.find.attr(b,c),null==d?void 0:d))
},attrHooks:{
type:{
set:function(b,c){
if(!H.radioValue&&"radio"===c&&f(b,"input")){
var e=b.value;
return b.setAttribute("type",c),e&&(b.value=e),c
}
}
}
},removeAttr:function(b,c){
var e,d=0,f=c&&c.match(V);
if(f&&1===b.nodeType)for(;
e=f[d++];
)b.removeAttribute(e)
}
});
sc={
set:function(b,c,e){
return!1===c?g.removeAttr(b,e):b.setAttribute(e,e),e
}
};
g.each(g.expr.match.bool.source.match(/\w+/g),function(b,c){
var e=Ia[c]||g.find.attr;
Ia[c]=function(b,c,d){
var f,g,l=c.toLowerCase();

return d||(g=Ia[l],Ia[l]=f,f=null!=e(b,c,d)?l:null,Ia[l]=g),f
}
});
var ud=/^(?:input|select|textarea|button)$/i,vd=/^(?:a|area)$/i;
g.fn.extend({
prop:function(b,c){
return ga(this,g.prop,b,c,1<arguments.length)
},removeProp:function(b){
return this.each(function(){
delete this[g.propFix[b]||b]
})
}
});
g.extend({
prop:function(b,c,e){
var d,f,l=b.nodeType;
if(3!==l&&8!==l&&2!==l)return 1===l&&g.isXMLDoc(b)||(c=g.propFix[c]||c,f=g.propHooks[c]),void 0!==e?f&&"set"in f&&void 0!==(d=f.set(b,e,c))?d:b[c]=e:f&&"get"in
f&&null!==(d=f.get(b,c))?d:b[c]
},propHooks:{
tabIndex:{
get:function(b){
var c=g.find.attr(b,"tabindex");
return c?parseInt(c,10):ud.test(b.nodeName)||vd.test(b.nodeName)&&b.href?0:-1
}
}
},propFix:{
"for":"htmlFor","class":"className"
}
});
H.optSelected||(g.propHooks.selected={
get:function(b){
b=b.parentNode;
return b&&b.parentNode&&b.parentNode.selectedIndex,null
},set:function(b){
b=b.parentNode;
b&&(b.selectedIndex,b.parentNode&&b.parentNode.selectedIndex)
}
});
g.each("tabIndex readOnly maxLength cellSpacing cellPadding rowSpan colSpan useMap frameBorder contentEditable".split(" "),
function(){
g.propFix[this.toLowerCase()]=this
});
g.fn.extend({
addClass:function(b){
var c,e,d,f,l,n,m=0;
if(g.isFunction(b))return this.each(function(c){
g(this).addClass(b.call(this,c,oa(this)))
});
if("string"==typeof b&&b)for(c=b.match(V)||[];
e=this[m++];
)if(f=oa(e),d=1===e.nodeType&&" "+na(f)+" "){
for(n=0;
l=c[n++];
)0>d.indexOf(" "+l+" ")&&(d+=l+" ");
d=na(d);
f!==d&&e.setAttribute("class",d)
}return this
},removeClass:function(b){
var c,e,d,f,l,n,m=0;
if(g.isFunction(b))return this.each(function(c){
g(this).removeClass(b.call(this,
c,oa(this)))
});
if(!arguments.length)return this.attr("class","");
if("string"==typeof b&&b)for(c=b.match(V)||[];
e=this[m++];
)if(f=oa(e),d=1===e.nodeType&&" "+na(f)+" "){
for(n=0;
l=c[n++];
)for(;
-1<d.indexOf(" "+l+" ");
)d=d.replace(" "+l+" "," ");
d=na(d);
f!==d&&e.setAttribute("class",d)
}return this
},toggleClass:function(b,c){
var e=typeof b;
return"boolean"==typeof c&&"string"===e?c?this.addClass(b):this.removeClass(b):g.isFunction(b)?this.each(function(e){
g(this).toggleClass(b.call(this,e,oa(this),c),
c)
}):this.each(function(){
var c,d,f,l;
if("string"===e){
d=0;
f=g(this);
for(l=b.match(V)||[];
c=l[d++];
)f.hasClass(c)?f.removeClass(c):f.addClass(c)
}else void 0!==b&&"boolean"!==e||(c=oa(this),c&&E.set(this,"__className__",c),this.setAttribute&&this.setAttribute("class",c||!1===b?"":E.get(this,"__className__")||""))
})
},hasClass:function(b){
var c,e=0;
for(b=" "+b+" ";
c=this[e++];
)if(1===c.nodeType&&-1<(" "+na(oa(c))+" ").indexOf(b))return!0;
return!1
}
});
var wd=/\r/g;
g.fn.extend({
val:function(b){
var c,e,
d,f=this[0];
if(arguments.length)return d=g.isFunction(b),this.each(function(e){
var f;
1===this.nodeType&&(f=d?b.call(this,e,g(this).val()):b,null==f?f="":"number"==typeof f?f+="":Array.isArray(f)&&(f=g.map(f,function(b){
return null==b?"":b+""
})),c=g.valHooks[this.type]||g.valHooks[this.nodeName.toLowerCase()],c&&"set"in c&&void 0!==c.set(this,f,"value")||(this.value=f))
});
if(f)return c=g.valHooks[f.type]||g.valHooks[f.nodeName.toLowerCase()],c&&"get"in c&&void 0!==(e=c.get(f,"value"))?e:(e=f.value,
"string"==typeof e?e.replace(wd,""):null==e?"":e)
}
});
g.extend({
valHooks:{
option:{
get:function(b){
var c=g.find.attr(b,"value");
return null!=c?c:na(g.text(b))
}
},select:{
get:function(b){
var c,e,d=b.options,l=b.selectedIndex,n="select-one"===b.type,m=n?null:[],j=n?l+1:d.length;
for(e=0>l?j:n?l:0;
e<j;
e++)if(c=d[e],(c.selected||e===l)&&!c.disabled&&(!c.parentNode.disabled||!f(c.parentNode,"optgroup"))){
if(b=g(c).val(),n)return b;
m.push(b)
}return m
},set:function(b,c){
for(var e,d,f=b.options,l=g.makeArray(c),
n=f.length;
n--;
)d=f[n],(d.selected=-1<g.inArray(g.valHooks.option.get(d),l))&&(e=!0);
return e||(b.selectedIndex=-1),l
}
}
}
});
g.each(["radio","checkbox"],function(){
g.valHooks[this]={
set:function(b,c){
if(Array.isArray(c))return b.checked=-1<g.inArray(g(b).val(),c)
}
};
H.checkOn||(g.valHooks[this].get=function(b){
return null===b.getAttribute("value")?"on":b.value
})
});
var tc=/^(?:focusinfocus|focusoutblur)$/;
g.extend(g.event,{
trigger:function(c,e,d,f){
var l,n,m,j,s,r,q,v=[d||A],t=Qa.call(c,"type")?c.type:
c;
l=Qa.call(c,"namespace")?c.namespace.split("."):[];
if(n=m=d=d||A,3!==d.nodeType&&8!==d.nodeType&&!tc.test(t+g.event.triggered)&&(-1<t.indexOf(".")&&(l=t.split("."),t=l.shift(),l.sort()),s=0>t.indexOf(":")&&"on"+t,c=c[g.expando]?c:new g.Event(t,"object"==typeof c&&c),c.isTrigger=f?2:3,c.namespace=l.join("."),c.rnamespace=c.namespace?RegExp("(^|\\.)"+l.join("\\.(?:.*\\.|)")+"(\\.|$)"):null,c.result=void 0,c.target||(c.target=d),e=null==e?[c]:g.makeArray(e,[c]),q=g.event.special[t]||{

},f||!q.trigger||
!1!==q.trigger.apply(d,e))){
if(!f&&!q.noBubble&&!g.isWindow(d)){
j=q.delegateType||t;
for(tc.test(j+t)||(n=n.parentNode);
n;
n=n.parentNode)v.push(n),m=n;
m===(d.ownerDocument||A)&&v.push(m.defaultView||m.parentWindow||b)
}for(l=0;
(n=v[l++])&&!c.isPropagationStopped();
)c.type=1<l?j:q.bindType||t,(r=(E.get(n,"events")||{

})[c.type]&&E.get(n,"handle"))&&r.apply(n,e),(r=s&&n[s])&&r.apply&&$a(n)&&(c.result=r.apply(n,e),!1===c.result&&c.preventDefault());
return c.type=t,f||c.isDefaultPrevented()||q._default&&
!1!==q._default.apply(v.pop(),e)||!$a(d)||s&&g.isFunction(d[t])&&!g.isWindow(d)&&(m=d[s],m&&(d[s]=null),g.event.triggered=t,d[t](),g.event.triggered=void 0,m&&(d[s]=m)),c.result
}
},simulate:function(b,c,e){
b=g.extend(new g.Event,e,{
type:b,isSimulated:!0
});
g.event.trigger(b,null,c)
}
});
g.fn.extend({
trigger:function(b,c){
return this.each(function(){
g.event.trigger(b,c,this)
})
},triggerHandler:function(b,c){
var e=this[0];
if(e)return g.event.trigger(b,c,e,!0)
}
});
g.each("blur focus focusin focusout resize scroll click dblclick mousedown mouseup mousemove mouseover mouseout mouseenter mouseleave change select submit keydown keypress keyup contextmenu".split(" "),
function(b,c){
g.fn[c]=function(b,e){
return 0<arguments.length?this.on(c,null,b,e):this.trigger(c)
}
});
g.fn.extend({
hover:function(b,c){
return this.mouseenter(b).mouseleave(c||b)
}
});
H.focusin="onfocusin"in b;
H.focusin||g.each({
focus:"focusin",blur:"focusout"
},function(b,c){
var e=function(b){
g.event.simulate(c,b.target,g.event.fix(b))
};
g.event.special[c]={
setup:function(){
var d=this.ownerDocument||this,f=E.access(d,c);
f||d.addEventListener(b,e,!0);
E.access(d,c,(f||0)+1)
},teardown:function(){
var d=this.ownerDocument||
this,f=E.access(d,c)-1;
f?E.access(d,c,f):(d.removeEventListener(b,e,!0),E.remove(d,c))
}
}
});
var Ja=b.location,uc=g.now(),wb=/\?/;
g.parseXML=function(c){
var e;
if(!c||"string"!=typeof c)return null;
try{
e=(new b.DOMParser).parseFromString(c,"text/xml")
}catch(d){
e=void 0
}return e&&!e.getElementsByTagName("parsererror").length||g.error("Invalid XML: "+c),e
};
var Lc=/\[\]$/,vc=/\r?\n/g,xd=/^(?:submit|button|image|reset|file)$/i,yd=/^(?:input|select|textarea|keygen)/i;
g.param=function(b,c){
var e,d=[],f=function(b,
c){
var e=g.isFunction(c)?c():c;
d[d.length]=encodeURIComponent(b)+"="+encodeURIComponent(null==e?"":e)
};
if(Array.isArray(b)||b.jquery&&!g.isPlainObject(b))g.each(b,function(){
f(this.name,this.value)
});
else for(e in b)hb(e,b[e],c,f);
return d.join("&")
};
g.fn.extend({
serialize:function(){
return g.param(this.serializeArray())
},serializeArray:function(){
return this.map(function(){
var b=g.prop(this,"elements");
return b?g.makeArray(b):this
}).filter(function(){
var b=this.type;
return this.name&&!g(this).is(":disabled")&&
yd.test(this.nodeName)&&!xd.test(b)&&(this.checked||!kc.test(b))
}).map(function(b,c){
var e=g(this).val();
return null==e?null:Array.isArray(e)?g.map(e,function(b){
return{
name:c.name,value:b.replace(vc,"\r\n")
}
}):{
name:c.name,value:e.replace(vc,"\r\n")
}
}).get()
}
});
var zd=/%20/g,Ad=/#.*$/,Bd=/([?&])_=[^&]*/,Cd=/^(.*?):[ \t]*([^\r\n]*)$/gm,Dd=/^(?:GET|HEAD)$/,Ed=/^\/\//,wc={

},ib={

},xc="*/".concat("*"),xb=A.createElement("a");
xb.href=Ja.href;
g.extend({
active:0,lastModified:{

},etag:{

},ajaxSettings:{
url:Ja.href,
type:"GET",isLocal:/^(?:about|app|app-storage|.+-extension|file|res|widget):$/.test(Ja.protocol),global:!0,processData:!0,async:!0,contentType:"application/x-www-form-urlencoded;
 charset=UTF-8",accepts:{
"*":xc,text:"text/plain",html:"text/html",xml:"application/xml, text/xml",json:"application/json, text/javascript"
},contents:{
xml:/\bxml\b/,html:/\bhtml/,json:/\bjson\b/
},responseFields:{
xml:"responseXML",text:"responseText",json:"responseJSON"
},converters:{
"* text":String,"text html":!0,"text json":JSON.parse,
"text xml":g.parseXML
},flatOptions:{
url:!0,context:!0
}
},ajaxSetup:function(b,c){
return c?jb(jb(b,g.ajaxSettings),c):jb(g.ajaxSettings,b)
},ajaxPrefilter:Qb(wc),ajaxTransport:Qb(ib),ajax:function(c,e){
function d(c,e,m,s){
var p,x,v,t,y=e;
if(!r){
r=!0;
j&&b.clearTimeout(j);
f=void 0;
n=s||"";
K.readyState=0<c?4:0;
s=200<=c&&300>c||304===c;
if(m){
v=u;
for(var va=K,A,G,F,D,M=v.contents,H=v.dataTypes;
"*"===H[0];
)H.shift(),void 0===A&&(A=v.mimeType||va.getResponseHeader("Content-Type"));
if(A)for(G in M)if(M[G]&&
M[G].test(A)){
H.unshift(G);
break
}if(H[0]in m)F=H[0];
else{
for(G in m){
if(!H[0]||v.converters[G+" "+H[0]]){
F=G;
break
}D||(D=G)
}F=F||D
}v=m=F?(F!==H[0]&&H.unshift(F),m[F]):void 0
}var L;
a:{
m=u;
A=v;
G=K;
F=s;
var S,P,O;
v={

};
va=m.dataTypes.slice();
if(va[1])for(S in m.converters)v[S.toLowerCase()]=m.converters[S];
for(D=va.shift();
D;
)if(m.responseFields[D]&&(G[m.responseFields[D]]=A),!O&&F&&m.dataFilter&&(A=m.dataFilter(A,m.dataType)),O=D,D=va.shift())if("*"===D)D=O;
else if("*"!==O&&O!==D){
if(S=v[O+" "+D]||v["* "+
D],!S)for(L in v)if(P=L.split(" "),P[1]===D&&(S=v[O+" "+P[0]]||v["* "+P[0]])){
!0===S?S=v[L]:!0!==v[L]&&(D=P[0],va.unshift(P[1]));
break
}if(!0!==S)if(S&&m["throws"])A=S(A);
else try{
A=S(A)
}catch(Q){
L={
state:"parsererror",error:S?Q:"No conversion from "+O+" to "+D
};
break a
}
}L={
state:"success",data:A
}
}v=L;
s?(u.ifModified&&(t=K.getResponseHeader("Last-Modified"),t&&(g.lastModified[l]=t),t=K.getResponseHeader("etag"),t&&(g.etag[l]=t)),204===c||"HEAD"===u.type?y="nocontent":304===c?y="notmodified":(y=v.state,
p=v.data,x=v.error,s=!x)):(x=y,!c&&y||(y="error",0>c&&(c=0)));
K.status=c;
K.statusText=(e||y)+"";
s?E.resolveWith(B,[p,y,K]):E.rejectWith(B,[K,y,x]);
K.statusCode(J);
J=void 0;
q&&C.trigger(s?"ajaxSuccess":"ajaxError",[K,u,s?p:x]);
I.fireWith(B,[K,y]);
q&&(C.trigger("ajaxComplete",[K,u]),--g.active||g.event.trigger("ajaxStop"))
}
}"object"==typeof c&&(e=c,c=void 0);
e=e||{

};
var f,l,n,m,j,s,r,q,v,t,u=g.ajaxSetup({

},e),B=u.context||u,C=u.context&&(B.nodeType||B.jquery)?g(B):g.event,E=g.Deferred(),I=g.Callbacks("once memory"),
J=u.statusCode||{

},G={

},F={

},D="canceled",K={
readyState:0,getResponseHeader:function(b){
var c;
if(r){
if(!m)for(m={

};
c=Cd.exec(n);
)m[c[1].toLowerCase()]=c[2];
c=m[b.toLowerCase()]
}return null==c?null:c
},getAllResponseHeaders:function(){
return r?n:null
},setRequestHeader:function(b,c){
return null==r&&(b=F[b.toLowerCase()]=F[b.toLowerCase()]||b,G[b]=c),this
},overrideMimeType:function(b){
return null==r&&(u.mimeType=b),this
},statusCode:function(b){
var c;
if(b)if(r)K.always(b[K.status]);
else for(c in b)J[c]=
[J[c],b[c]];
return this
},abort:function(b){
b=b||D;
return f&&f.abort(b),d(0,b),this
}
};
if(E.promise(K),u.url=((c||u.url||Ja.href)+"").replace(Ed,Ja.protocol+"//"),u.type=e.method||e.type||u.method||u.type,u.dataTypes=(u.dataType||"*").toLowerCase().match(V)||[""],null==u.crossDomain){
s=A.createElement("a");
try{
s.href=u.url,s.href=s.href,u.crossDomain=xb.protocol+"//"+xb.host!=s.protocol+"//"+s.host
}catch(H){
u.crossDomain=!0
}
}if(u.data&&u.processData&&"string"!=typeof u.data&&(u.data=g.param(u.data,
u.traditional)),Rb(wc,u,e,K),r)return K;
(q=g.event&&u.global)&&0===g.active++&&g.event.trigger("ajaxStart");
u.type=u.type.toUpperCase();
u.hasContent=!Dd.test(u.type);
l=u.url.replace(Ad,"");
u.hasContent?u.data&&u.processData&&0===(u.contentType||"").indexOf("application/x-www-form-urlencoded")&&(u.data=u.data.replace(zd,"+")):(t=u.url.slice(l.length),u.data&&(l+=(wb.test(l)?"&":"?")+u.data,delete u.data),!1===u.cache&&(l=l.replace(Bd,"$1"),t=(wb.test(l)?"&":"?")+"_="+uc++ +t),u.url=l+t);
u.ifModified&&
(g.lastModified[l]&&K.setRequestHeader("If-Modified-Since",g.lastModified[l]),g.etag[l]&&K.setRequestHeader("If-None-Match",g.etag[l]));
(u.data&&u.hasContent&&!1!==u.contentType||e.contentType)&&K.setRequestHeader("Content-Type",u.contentType);
K.setRequestHeader("Accept",u.dataTypes[0]&&u.accepts[u.dataTypes[0]]?u.accepts[u.dataTypes[0]]+("*"!==u.dataTypes[0]?", "+xc+";
 q=0.01":""):u.accepts["*"]);
for(v in u.headers)K.setRequestHeader(v,u.headers[v]);
if(u.beforeSend&&(!1===u.beforeSend.call(B,K,u)||
r))return K.abort();
if(D="abort",I.add(u.complete),K.done(u.success),K.fail(u.error),f=Rb(ib,u,e,K)){
if(K.readyState=1,q&&C.trigger("ajaxSend",[K,u]),r)return K;
u.async&&0<u.timeout&&(j=b.setTimeout(function(){
K.abort("timeout")
},u.timeout));
try{
r=!1,f.send(G,d)
}catch(M){
if(r)throw M;
d(-1,M)
}
}else d(-1,"No Transport");
return K
},getJSON:function(b,c,e){
return g.get(b,c,e,"json")
},getScript:function(b,c){
return g.get(b,void 0,c,"script")
}
});
g.each(["get","post"],function(b,c){
g[c]=function(b,e,d,f){
return g.isFunction(e)&&
(f=f||d,d=e,e=void 0),g.ajax(g.extend({
url:b,type:c,dataType:f,data:e,success:d
},g.isPlainObject(b)&&b))
}
});
g._evalUrl=function(b){
return g.ajax({
url:b,type:"GET",dataType:"script",cache:!0,async:!1,global:!1,"throws":!0
})
};
g.fn.extend({
wrapAll:function(b){
var c;
return this[0]&&(g.isFunction(b)&&(b=b.call(this[0])),c=g(b,this[0].ownerDocument).eq(0).clone(!0),this[0].parentNode&&c.insertBefore(this[0]),c.map(function(){
for(var b=this;
b.firstElementChild;
)b=b.firstElementChild;
return b
}).append(this)),
this
},wrapInner:function(b){
return g.isFunction(b)?this.each(function(c){
g(this).wrapInner(b.call(this,c))
}):this.each(function(){
var c=g(this),e=c.contents();
e.length?e.wrapAll(b):c.append(b)
})
},wrap:function(b){
var c=g.isFunction(b);
return this.each(function(e){
g(this).wrapAll(c?b.call(this,e):b)
})
},unwrap:function(b){
return this.parent(b).not("body").each(function(){
g(this).replaceWith(this.childNodes)
}),this
}
});
g.expr.pseudos.hidden=function(b){
return!g.expr.pseudos.visible(b)
};
g.expr.pseudos.visible=
function(b){
return!(!b.offsetWidth&&!b.offsetHeight&&!b.getClientRects().length)
};
g.ajaxSettings.xhr=function(){
try{
return new b.XMLHttpRequest
}catch(c){

}
};
var Fd={
"0":200,1223:204
},Ka=g.ajaxSettings.xhr();
H.cors=!!Ka&&"withCredentials"in Ka;
H.ajax=Ka=!!Ka;
g.ajaxTransport(function(c){
var e,d;
if(H.cors||Ka&&!c.crossDomain)return{
send:function(f,l){
var g,n=c.xhr();
if(n.open(c.type,c.url,c.async,c.username,c.password),c.xhrFields)for(g in c.xhrFields)n[g]=c.xhrFields[g];
c.mimeType&&n.overrideMimeType&&
n.overrideMimeType(c.mimeType);
c.crossDomain||f["X-Requested-With"]||(f["X-Requested-With"]="XMLHttpRequest");
for(g in f)n.setRequestHeader(g,f[g]);
e=function(b){
return function(){
e&&(e=d=n.onload=n.onerror=n.onabort=n.onreadystatechange=null,"abort"===b?n.abort():"error"===b?"number"!=typeof n.status?l(0,"error"):l(n.status,n.statusText):l(Fd[n.status]||n.status,n.statusText,"text"!==(n.responseType||"text")||"string"!=typeof n.responseText?{
binary:n.response
}:{
text:n.responseText
},n.getAllResponseHeaders()))
}
};

n.onload=e();
d=n.onerror=e("error");
void 0!==n.onabort?n.onabort=d:n.onreadystatechange=function(){
4===n.readyState&&b.setTimeout(function(){
e&&d()
})
};
e=e("abort");
try{
n.send(c.hasContent&&c.data||null)
}catch(m){
if(e)throw m;

}
},abort:function(){
e&&e()
}
}
});
g.ajaxPrefilter(function(b){
b.crossDomain&&(b.contents.script=!1)
});
g.ajaxSetup({
accepts:{
script:"text/javascript, application/javascript, application/ecmascript, application/x-ecmascript"
},contents:{
script:/\b(?:java|ecma)script\b/
},converters:{
"text script":function(b){
return g.globalEval(b),
b
}
}
});
g.ajaxPrefilter("script",function(b){
void 0===b.cache&&(b.cache=!1);
b.crossDomain&&(b.type="GET")
});
g.ajaxTransport("script",function(b){
if(b.crossDomain){
var c,e;
return{
send:function(d,f){
c=g("<script>").prop({
charset:b.scriptCharset,src:b.url
}).on("load error",e=function(b){
c.remove();
e=null;
b&&f("error"===b.type?404:200,b.type)
});
A.head.appendChild(c[0])
},abort:function(){
e&&e()
}
}
}
});
var yc=[],yb=/(=)\?(?=&|$)|\?\?/;
g.ajaxSetup({
jsonp:"callback",jsonpCallback:function(){
var b=yc.pop()||g.expando+
"_"+uc++;
return this[b]=!0,b
}
});
g.ajaxPrefilter("json jsonp",function(c,e,d){
var f,l,n,m=!1!==c.jsonp&&(yb.test(c.url)?"url":"string"==typeof c.data&&0===(c.contentType||"").indexOf("application/x-www-form-urlencoded")&&yb.test(c.data)&&"data");
if(m||"jsonp"===c.dataTypes[0])return f=c.jsonpCallback=g.isFunction(c.jsonpCallback)?c.jsonpCallback():c.jsonpCallback,m?c[m]=c[m].replace(yb,"$1"+f):!1!==c.jsonp&&(c.url+=(wb.test(c.url)?"&":"?")+c.jsonp+"="+f),c.converters["script json"]=function(){
return n||
g.error(f+" was not called"),n[0]
},c.dataTypes[0]="json",l=b[f],b[f]=function(){
n=arguments
},d.always(function(){
void 0===l?g(b).removeProp(f):b[f]=l;
c[f]&&(c.jsonpCallback=e.jsonpCallback,yc.push(f));
n&&g.isFunction(l)&&l(n[0]);
n=l=void 0
}),"script"
});
var Gd=H,zc,Ac=A.implementation.createHTMLDocument("").body;
zc=(Ac.innerHTML="<form></form><form></form>",2===Ac.childNodes.length);
Gd.createHTMLDocument=zc;
g.parseHTML=function(b,c,e){
if("string"!=typeof b)return[];
"boolean"==typeof c&&(e=c,c=!1);

var d,f,l;
return c||(H.createHTMLDocument?(c=A.implementation.createHTMLDocument(""),d=c.createElement("base"),d.href=A.location.href,c.head.appendChild(d)):c=A),f=gc.exec(b),l=!e&&[],f?[c.createElement(f[1])]:(f=F([b],c,l),l&&l.length&&g(l).remove(),g.merge([],f.childNodes))
};
g.fn.load=function(b,c,e){
var d,f,l,n=this,m=b.indexOf(" ");
return-1<m&&(d=na(b.slice(m)),b=b.slice(0,m)),g.isFunction(c)?(e=c,c=void 0):c&&"object"==typeof c&&(f="POST"),0<n.length&&g.ajax({
url:b,type:f||"GET",dataType:"html",
data:c
}).done(function(b){
l=arguments;
n.html(d?g("<div>").append(g.parseHTML(b)).find(d):b)
}).always(e&&function(b,c){
n.each(function(){
e.apply(this,l||[b.responseText,c,b])
})
}),this
};
g.each("ajaxStart ajaxStop ajaxComplete ajaxError ajaxSuccess ajaxSend".split(" "),function(b,c){
g.fn[c]=function(b){
return this.on(c,b)
}
});
g.expr.pseudos.animated=function(b){
return g.grep(g.timers,function(c){
return b===c.elem
}).length
};
g.offset={
setOffset:function(b,c,e){
var d,f,l,n,m,s,j=g.css(b,"position"),r=g(b),
q={

};
"static"===j&&(b.style.position="relative");
m=r.offset();
l=g.css(b,"top");
s=g.css(b,"left");
("absolute"===j||"fixed"===j)&&-1<(l+s).indexOf("auto")?(d=r.position(),n=d.top,f=d.left):(n=parseFloat(l)||0,f=parseFloat(s)||0);
g.isFunction(c)&&(c=c.call(b,e,g.extend({

},m)));
null!=c.top&&(q.top=c.top-m.top+n);
null!=c.left&&(q.left=c.left-m.left+f);
"using"in c?c.using.call(b,q):r.css(q)
}
};
g.fn.extend({
offset:function(b){
if(arguments.length)return void 0===b?this:this.each(function(c){
g.offset.setOffset(this,
b,c)
});
var c,e,d,f,l=this[0];
if(l)return l.getClientRects().length?(d=l.getBoundingClientRect(),c=l.ownerDocument,e=c.documentElement,f=c.defaultView,{
top:d.top+f.pageYOffset-e.clientTop,left:d.left+f.pageXOffset-e.clientLeft
}):{
top:0,left:0
}
},position:function(){
if(this[0]){
var b,c,e=this[0],d={
top:0,left:0
};
return"fixed"===g.css(e,"position")?c=e.getBoundingClientRect():(b=this.offsetParent(),c=this.offset(),f(b[0],"html")||(d=b.offset()),d={
top:d.top+g.css(b[0],"borderTopWidth",!0),left:d.left+
g.css(b[0],"borderLeftWidth",!0)
}),{
top:c.top-d.top-g.css(e,"marginTop",!0),left:c.left-d.left-g.css(e,"marginLeft",!0)
}
}
},offsetParent:function(){
return this.map(function(){
for(var b=this.offsetParent;
b&&"static"===g.css(b,"position");
)b=b.offsetParent;
return b||cb
})
}
});
g.each({
scrollLeft:"pageXOffset",scrollTop:"pageYOffset"
},function(b,c){
var e="pageYOffset"===c;
g.fn[b]=function(d){
return ga(this,function(b,d,f){
var l;
return g.isWindow(b)?l=b:9===b.nodeType&&(l=b.defaultView),void 0===f?l?l[c]:
b[d]:void(l?l.scrollTo(e?l.pageXOffset:f,e?f:l.pageYOffset):b[d]=f)
},b,d,arguments.length)
}
});
g.each(["top","left"],function(b,c){
g.cssHooks[c]=Hb(H.pixelPosition,function(b,e){
if(e)return e=Ea(b,c),fb.test(e)?g(b).position()[c]+"px":e
})
});
g.each({
Height:"height",Width:"width"
},function(b,c){
g.each({
padding:"inner"+b,content:c,"":"outer"+b
},function(e,d){
g.fn[d]=function(f,l){
var n=arguments.length&&(e||"boolean"!=typeof f),m=e||(!0===f||!0===l?"margin":"border");
return ga(this,function(c,e,f){
var l;

return g.isWindow(c)?0===d.indexOf("outer")?c["inner"+b]:c.document.documentElement["client"+b]:9===c.nodeType?(l=c.documentElement,Math.max(c.body["scroll"+b],l["scroll"+b],c.body["offset"+b],l["offset"+b],l["client"+b])):void 0===f?g.css(c,e,m):g.style(c,e,f,m)
},c,n?f:void 0,n)
}
})
});
g.fn.extend({
bind:function(b,c,e){
return this.on(b,null,c,e)
},unbind:function(b,c){
return this.off(b,null,c)
},delegate:function(b,c,e,d){
return this.on(c,b,e,d)
},undelegate:function(b,c,e){
return 1===arguments.length?
this.off(b,"**"):this.off(c,b||"**",e)
}
});
g.holdReady=function(b){
b?g.readyWait++:g.ready(!0)
};
g.isArray=Array.isArray;
g.parseJSON=JSON.parse;
g.nodeName=f;
"function"==typeof define&&define.amd&&define("jquery",[],function(){
return g
});
var Hd=b.jQuery,Id=b.$;
return g.noConflict=function(c){
return b.$===g&&(b.$=Id),c&&b.jQuery===g&&(b.jQuery=Hd),g
},c||(b.jQuery=b.$=g),g
});

var portraitMode=!0,mobilePortraitWidth=480,mobilePortraitHeight=640,mobileLandscapeWidth=480,mobileLandscapeHeight=640,mobileWidth=portraitMode?mobilePortraitWidth:mobileLandscapeWidth,mobileHeight=portraitMode?mobilePortraitHeight:mobileLandscapeHeight,desktopWidth=640,desktopHeight=640,w,h,multiplier,destW,destH,dynamicClickableEntityDivs={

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
var c,d=this.settings.flashMediaElement,j,f={
flashvars:b.join("&"),quality:"high",bgcolor:"#000000",wmode:"transparent",allowscriptaccess:"always",allowfullscreen:"true"
};
if(navigator.userAgent.match(/MSIE/)){
c=document.createElement("div");
document.getElementsByTagName("body")[0].appendChild(c);
var r=document.createElement("object");

r.id="jukebox-flashstream-"+this.id;
r.setAttribute("type","application/x-shockwave-flash");
r.setAttribute("classid","clsid:d27cdb6e-ae6d-11cf-96b8-444553540000");
r.setAttribute("width","0");
r.setAttribute("height","0");
f.movie=d+"?x="+(Date.now?Date.now():+new Date);
f.flashvars=b.join("&amp;
");
for(j in f)b=document.createElement("param"),b.setAttribute("name",j),b.setAttribute("value",f[j]),r.appendChild(b);
c.outerHTML=r.outerHTML;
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
for(j in f)c.setAttribute(j,f[j]);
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
for(var f in d)if(j>=d[f].start&&j<=
d[f].end){
b=f;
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
d,j,f=0,r=c.length;
f<r;
f++)if(j=c[f].e,c[f].m.length&&"object"===typeof c[f].m)for(var t=0,q=c[f].m.length;
t<q;
t++)if(d=c[f].m[t],""!==b.canPlayType(d)){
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
var j=b[c],f=j.match(/\.([^\.]*)$/)[1];

if(f&&this.codecs[f])return j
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
for(var f=0;
f<d._howls.length;
f++)if(!d._howls[f]._webAudio)for(var m=d._howls[f]._getSoundIds(),s=0;
s<m.length;
s++){
var j=d._howls[f]._soundById(m[s]);
j&&j._node&&(j._node.volume=j._volume*b)
}return d
}return d._volume
},mute:function(b){
var d=this||c;
d.ctx||q();
d._muted=b;
d.usingWebAudio&&(d.masterGain.gain.value=b?0:d._volume);
for(var f=0;
f<d._howls.length;
f++)if(!d._howls[f]._webAudio)for(var m=d._howls[f]._getSoundIds(),j=0;
j<m.length;
j++){
var r=d._howls[f]._soundById(m[j]);

r&&r._node&&(r._node.muted=b?!0:r._muted)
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
}catch(f){
b.noAudio=!0
}else b.noAudio=!0;
try{
d=new Audio,d.muted&&(b.noAudio=!0)
}catch(m){

}b.noAudio||b._setupCodecs();
return b
},_setupCodecs:function(){
var b=this||c,d=null;
try{
d="undefined"!==typeof Audio?new Audio:null
}catch(f){
return b
}if(!d||"function"!==typeof d.canPlayType)return b;
var m=d.canPlayType("audio/mpeg;
").replace(/^no$/,""),j=b._navigator&&b._navigator.userAgent.match(/OPR\/([0-6].)/g),j=j&&33>parseInt(j[0].split("/")[1],10);
b._codecs={
mp3:!(j||!m&&!d.canPlayType("audio/mp3;
").replace(/^no$/,
"")),mpeg:!!m,opus:!!d.canPlayType('audio/ogg;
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
b._navigator.userAgent),f=!!("ontouchend"in window||b._navigator&&0<b._navigator.maxTouchPoints||b._navigator&&0<b._navigator.msMaxTouchPoints);
if(!b._mobileEnabled&&b.ctx&&(d||f)){
b._mobileEnabled=!1;
!b._mobileUnloaded&&44100!==b.ctx.sampleRate&&(b._mobileUnloaded=!0,b.unload());
b._scratchBuffer=b.ctx.createBuffer(1,1,22050);
var m=function(){
var c=b.ctx.createBufferSource();
c.buffer=b._scratchBuffer;
c.connect(b.ctx.destination);
"undefined"===typeof c.start?c.noteOn(0):c.start(0);
c.onended=function(){
c.disconnect(0);

b._mobileEnabled=!0;
b.mobileAutoEnable=!1;
document.removeEventListener("touchend",m,!0)
}
};
document.addEventListener("touchend",m,!0);
return b
}
},_autoSuspend:function(){
var b=this;
if(b.autoSuspend&&b.ctx&&"undefined"!==typeof b.ctx.suspend&&c.usingWebAudio){
for(var d=0;
d<b._howls.length;
d++)if(b._howls[d]._webAudio)for(var f=0;
f<b._howls[d]._sounds.length;
f++)if(!b._howls[d]._sounds[f]._paused)return b;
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
var n,m;
if(this._format&&this._format[d])n=this._format[d];
else{
m=this._src[d];
if("string"!==typeof m){
this._emit("loaderror",null,"Non-string found in selected audio sources - ignoring.");
continue
}(n=/^data:audio\/([^;
,]+);
/i.exec(m))||(n=/\.([^.]+)$/.exec(m.split("?",1)[0]));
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
new j(this);
if(this._webAudio){
var s=this,q=s._src;
if(f[q])s._duration=f[q].duration,t(s);
else if(/^data:[^;
]+;
base64,/.test(q)){
b=atob(q.split(",")[1]);
d=new Uint8Array(b.length);
for(n=0;
n<b.length;
++n)d[n]=b.charCodeAt(n);
r(d.buffer,s)
}else{
var u=new XMLHttpRequest;
u.open("GET",q,!0);
u.responseType="arraybuffer";
u.onload=function(){
var b=(u.status+"")[0];
"0"!==b&&"2"!==b&&"3"!==b?s._emit("loaderror",null,"Failed loading audio file with status: "+
u.status+"."):r(u.response,s)
};
u.onerror=function(){
s._webAudio&&(s._html5=!0,s._webAudio=!1,s._sounds=[],delete f[q],s.load())
};
try{
u.send()
}catch(B){
u.onerror()
}
}
}return this
}this._emit("loaderror",null,"No codec support for selected audio sources.")
}
},play:function(b,d){
var f=this,m=null;
if("number"===typeof b)m=b,b=null;
else{
if("string"===typeof b&&"loaded"===f._state&&!f._sprite[b])return null;
if("undefined"===typeof b){
b="__default";
for(var j=0,r=0;
r<f._sounds.length;
r++)f._sounds[r]._paused&&
!f._sounds[r]._ended&&(j++,m=f._sounds[r]._id);
1===j?b=null:m=null
}
}var q=m?f._soundById(m):f._inactiveSound();
if(!q)return null;
m&&!b&&(b=q._sprite||"__default");
if("loaded"!==f._state&&!f._sprite[b])return f._queue.push({
event:"play",action:function(){
f.play(f._soundById(q._id)?q._id:void 0)
}
}),q._id;
if(m&&!q._paused)return d||setTimeout(function(){
f._emit("play",q._id)
},0),q._id;
f._webAudio&&c._autoResume();
var t=Math.max(0,0<q._seek?q._seek:f._sprite[b][0]/1E3),G=Math.max(0,(f._sprite[b][0]+f._sprite[b][1])/
1E3-t),F=1E3*G/Math.abs(q._rate);
q._paused=!1;
q._ended=!1;
q._sprite=b;
q._seek=t;
q._start=f._sprite[b][0]/1E3;
q._stop=(f._sprite[b][0]+f._sprite[b][1])/1E3;
q._loop=!(!q._loop&&!f._sprite[b][2]);
var J=q._node;
if(f._webAudio)m=function(){
f._refreshBuffer(q);
J.gain.setValueAtTime(q._muted||f._muted?0:q._volume,c.ctx.currentTime);
q._playStart=c.ctx.currentTime;
"undefined"===typeof J.bufferSource.start?q._loop?J.bufferSource.noteGrainOn(0,t,86400):J.bufferSource.noteGrainOn(0,t,G):q._loop?J.bufferSource.start(0,
t,86400):J.bufferSource.start(0,t,G);
Infinity!==F&&(f._endTimers[q._id]=setTimeout(f._ended.bind(f,q),F));
d||setTimeout(function(){
f._emit("play",q._id)
},0)
},j="running"===c.state,"loaded"===f._state&&j?m():(f.once(j?"load":"resume",m,j?q._id:null),f._clearTimer(q._id));
else{
var U=function(){
J.currentTime=t;
J.muted=q._muted||f._muted||c._muted||J.muted;
J.volume=q._volume*c.volume();
J.playbackRate=q._rate;
setTimeout(function(){
J.play();
Infinity!==F&&(f._endTimers[q._id]=setTimeout(f._ended.bind(f,
q),F));
d||f._emit("play",q._id)
},0)
},m="loaded"===f._state&&(window&&window.ejecta||!J.readyState&&c._navigator.isCocoonJS);
if(4===J.readyState||m)U();
else{
var la=function(){
U();
J.removeEventListener(c._canPlayEvent,la,!1)
};
J.addEventListener(c._canPlayEvent,la,!1);
f._clearTimer(q._id)
}
}return q._id
},pause:function(b,c){
var d=this;
if("loaded"!==d._state)return d._queue.push({
event:"pause",action:function(){
d.pause(b)
}
}),d;
for(var f=d._getSoundIds(b),j=0;
j<f.length;
j++){
d._clearTimer(f[j]);
var q=d._soundById(f[j]);

if(q&&!q._paused&&(q._seek=d.seek(f[j]),q._rateSeek=0,q._paused=!0,d._stopFade(f[j]),q._node))if(d._webAudio){
if(!q._node.bufferSource)break;
"undefined"===typeof q._node.bufferSource.stop?q._node.bufferSource.noteOff(0):q._node.bufferSource.stop(0);
d._cleanBuffer(q._node)
}else(!isNaN(q._node.duration)||Infinity===q._node.duration)&&q._node.pause();
c||d._emit("pause",q?q._id:null)
}return d
},stop:function(b,c){
var d=this;
if("loaded"!==d._state)return d._queue.push({
event:"stop",action:function(){
d.stop(b)
}
}),
d;
for(var f=d._getSoundIds(b),j=0;
j<f.length;
j++){
d._clearTimer(f[j]);
var q=d._soundById(f[j]);
if(q&&(q._seek=q._start||0,q._rateSeek=0,q._paused=!0,q._ended=!0,d._stopFade(f[j]),q._node))if(d._webAudio){
if(!q._node.bufferSource){
c||d._emit("stop",q._id);
break
}"undefined"===typeof q._node.bufferSource.stop?q._node.bufferSource.noteOff(0):q._node.bufferSource.stop(0);
d._cleanBuffer(q._node)
}else if(!isNaN(q._node.duration)||Infinity===q._node.duration)q._node.currentTime=q._start||0,q._node.pause();

q&&!c&&d._emit("stop",q._id)
}return d
},mute:function(b,d){
var f=this;
if("loaded"!==f._state)return f._queue.push({
event:"mute",action:function(){
f.mute(b,d)
}
}),f;
if("undefined"===typeof d)if("boolean"===typeof b)f._muted=b;
else return f._muted;
for(var m=f._getSoundIds(d),j=0;
j<m.length;
j++){
var q=f._soundById(m[j]);
q&&(q._muted=b,f._webAudio&&q._node?q._node.gain.setValueAtTime(b?0:q._volume,c.ctx.currentTime):q._node&&(q._node.muted=c._muted?!0:b),f._emit("mute",q._id))
}return f
},volume:function(){
var b=
this,d=arguments,f,m;
if(0===d.length)return b._volume;
1===d.length||2===d.length&&"undefined"===typeof d[1]?0<=b._getSoundIds().indexOf(d[0])?m=parseInt(d[0],10):f=parseFloat(d[0]):2<=d.length&&(f=parseFloat(d[0]),m=parseInt(d[1],10));
var j;
if("undefined"!==typeof f&&0<=f&&1>=f){
if("loaded"!==b._state)return b._queue.push({
event:"volume",action:function(){
b.volume.apply(b,d)
}
}),b;
"undefined"===typeof m&&(b._volume=f);
m=b._getSoundIds(m);
for(var q=0;
q<m.length;
q++)if(j=b._soundById(m[q]))j._volume=
f,d[2]||b._stopFade(m[q]),b._webAudio&&j._node&&!j._muted?j._node.gain.setValueAtTime(f,c.ctx.currentTime):j._node&&!j._muted&&(j._node.volume=f*c.volume()),b._emit("volume",j._id)
}else return(j=m?b._soundById(m):b._sounds[0])?j._volume:0;
return b
},fade:function(b,d,f,m){
var j=this,q=Math.abs(b-d),r=b>d?"out":"in",t=q/0.01,q=0<t?f/t:f;
4>q&&(t=Math.ceil(t/(4/q)),q=4);
if("loaded"!==j._state)return j._queue.push({
event:"fade",action:function(){
j.fade(b,d,f,m)
}
}),j;
j.volume(b,m);
for(var G=j._getSoundIds(m),
F=0;
F<G.length;
F++){
var J=j._soundById(G[F]);
if(J){
m||j._stopFade(G[F]);
if(j._webAudio&&!J._muted){
var U=c.ctx.currentTime,la=U+f/1E3;
J._volume=b;
J._node.gain.setValueAtTime(b,U);
J._node.gain.linearRampToValueAtTime(d,la)
}var P=b;
J._interval=setInterval(function(b,c){
0<t&&(P+="in"===r?0.01:-0.01);
P=Math.max(0,P);
P=Math.min(1,P);
P=Math.round(100*P)/100;
j._webAudio?("undefined"===typeof m&&(j._volume=P),c._volume=P):j.volume(P,b,!0);
P===d&&(clearInterval(c._interval),c._interval=null,j.volume(P,b),
j._emit("fade",b))
}.bind(j,G[F],J),q)
}
}return j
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
for(var f=0;
f<d.length;
f++)if(b=this._soundById(d[f]))if(b._loop=c,this._webAudio&&b._node&&b._node.bufferSource&&(b._node.bufferSource.loop=c))b._node.bufferSource.loopStart=b._start||0,b._node.bufferSource.loopEnd=b._stop;
return this
},rate:function(){
var b=this,d=arguments,f,m;
0===d.length?m=b._sounds[0]._id:1===d.length?0<=b._getSoundIds().indexOf(d[0])?m=parseInt(d[0],10):f=parseFloat(d[0]):2===d.length&&(f=parseFloat(d[0]),m=parseInt(d[1],10));
var j;
if("number"===typeof f){
if("loaded"!==
b._state)return b._queue.push({
event:"rate",action:function(){
b.rate.apply(b,d)
}
}),b;
"undefined"===typeof m&&(b._rate=f);
m=b._getSoundIds(m);
for(var q=0;
q<m.length;
q++)if(j=b._soundById(m[q])){
j._rateSeek=b.seek(m[q]);
j._playStart=b._webAudio?c.ctx.currentTime:j._playStart;
j._rate=f;
b._webAudio&&j._node&&j._node.bufferSource?j._node.bufferSource.playbackRate.value=f:j._node&&(j._node.playbackRate=f);
var r=b.seek(m[q]),r=1E3*((b._sprite[j._sprite][0]+b._sprite[j._sprite][1])/1E3-r)/Math.abs(j._rate);

if(b._endTimers[m[q]]||!j._paused)b._clearTimer(m[q]),b._endTimers[m[q]]=setTimeout(b._ended.bind(b,j),r);
b._emit("rate",j._id)
}
}else return(j=b._soundById(m))?j._rate:b._rate;
return b
},seek:function(){
var b=this,d=arguments,f,j;
0===d.length?j=b._sounds[0]._id:1===d.length?0<=b._getSoundIds().indexOf(d[0])?j=parseInt(d[0],10):(j=b._sounds[0]._id,f=parseFloat(d[0])):2===d.length&&(f=parseFloat(d[0]),j=parseInt(d[1],10));
if("undefined"===typeof j)return b;
if("loaded"!==b._state)return b._queue.push({
event:"seek",
action:function(){
b.seek.apply(b,d)
}
}),b;
var q=b._soundById(j);
if(q)if("number"===typeof f&&0<=f){
var r=b.playing(j);
r&&b.pause(j,!0);
q._seek=f;
q._ended=!1;
b._clearTimer(j);
r&&b.play(j,!0);
!b._webAudio&&q._node&&(q._node.currentTime=f);
b._emit("seek",j)
}else return b._webAudio?(f=b.playing(j)?c.ctx.currentTime-q._playStart:0,q._seek+((q._rateSeek?q._rateSeek-q._seek:0)+f*Math.abs(q._rate))):q._node.currentTime;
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
}f&&b&&delete f[this._src];
c.noAudio=!1;
this._state="unloaded";
this._sounds=[];
return null
},on:function(b,c,d,f){
b=this["_on"+b];
"function"===typeof c&&b.push(f?{
id:d,fn:c,once:f
}:{
id:d,fn:c
});
return this
},off:function(b,c,d){
var f=this["_on"+
b],j=0;
if(c)for(j=0;
j<f.length;
j++){
if(c===f[j].fn&&d===f[j].id){
f.splice(j,1);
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
for(var f=this["_on"+b],j=f.length-1;
0<=j;
j--)if(!f[j].id||f[j].id===c||"load"===b)setTimeout(function(b){
b.call(this,c,d)
}.bind(this,f[j].fn),0),f[j].once&&this.off(b,f[j].fn,f[j].id);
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
var f=1E3*(b._stop-b._start)/Math.abs(b._rate);
this._endTimers[b._id]=setTimeout(this._ended.bind(this,
b),f)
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
var f={

},r=function(b,d){
c.ctx.decodeAudioData(b,function(b){
b&&0<d._sounds.length&&(f[d._src]=b,t(d,b))
},function(){
d._emit("loaderror",null,"Decoding audio data failed.")
})
},t=function(b,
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
}var d=/iP(hone|od|ad)/.test(c._navigator&&c._navigator.platform),f=c._navigator&&c._navigator.appVersion.match(/OS (\d+)_(\d+)_?(\d+)?/),
f=f?parseInt(f[1],10):null;
if(d&&f&&9>f&&(d=/safari/.test(c._navigator&&c._navigator.userAgent.toLowerCase()),c._navigator&&c._navigator.standalone&&!d||c._navigator&&!c._navigator.standalone&&!d))c.usingWebAudio=!1;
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
HowlerGlobal.prototype.orientation=function(b,c,d,j,e,l){
if(!this.ctx||!this.ctx.listener)return this;
var n=this._orientation;
c="number"!==typeof c?n[1]:c;
d="number"!==typeof d?n[2]:d;
j="number"!==typeof j?n[3]:j;
e="number"!==typeof e?n[4]:e;
l="number"!==typeof l?n[5]:l;
if("number"===typeof b)this._orientation=[b,c,d,j,e,l],this.ctx.listener.setOrientation(b,c,d,j,e,l);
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
var q="undefined"===typeof Howler.ctx.createStereoPanner?"spatial":"stereo";
if("undefined"===typeof c)if("number"===typeof b)d._stereo=b,d._pos=[b,0,0];
else return d._stereo;
for(var e=d._getSoundIds(c),l=0;
l<e.length;
l++){
var n=d._soundById(e[l]);
if(n)if("number"===typeof b)n._stereo=b,n._pos=[b,0,0],n._node&&(n._pannerAttr.panningModel="equalpower",(!n._panner||!n._panner.pan)&&j(n,q),"spatial"===q?n._panner.setPosition(b,0,0):n._panner.pan.value=b),d._emit("stereo",n._id);
else return n._stereo
}return d
};

Howl.prototype.pos=function(b,c,d,q){
var e=this;
if(!e._webAudio)return e;
if("loaded"!==e._state)return e._queue.push({
event:"pos",action:function(){
e.pos(b,c,d,q)
}
}),e;
c="number"!==typeof c?0:c;
d="number"!==typeof d?-0.5:d;
if("undefined"===typeof q)if("number"===typeof b)e._pos=[b,c,d];
else return e._pos;
for(var l=e._getSoundIds(q),n=0;
n<l.length;
n++){
var m=e._soundById(l[n]);
if(m)if("number"===typeof b)m._pos=[b,c,d],m._node&&((!m._panner||m._panner.pan)&&j(m,"spatial"),m._panner.setPosition(b,c,
d)),e._emit("pos",m._id);
else return m._pos
}return e
};
Howl.prototype.orientation=function(b,c,d,q){
var e=this;
if(!e._webAudio)return e;
if("loaded"!==e._state)return e._queue.push({
event:"orientation",action:function(){
e.orientation(b,c,d,q)
}
}),e;
c="number"!==typeof c?e._orientation[1]:c;
d="number"!==typeof d?e._orientation[2]:d;
if("undefined"===typeof q)if("number"===typeof b)e._orientation=[b,c,d];
else return e._orientation;
for(var l=e._getSoundIds(q),n=0;
n<l.length;
n++){
var m=e._soundById(l[n]);

if(m)if("number"===typeof b)m._orientation=[b,c,d],m._node&&(m._panner||(m._pos||(m._pos=e._pos||[0,0,-0.5]),j(m,"spatial")),m._panner.setOrientation(b,c,d)),e._emit("orientation",m._id);
else return m._orientation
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
for(var q=0;
q<d.length;
q++)if(b=this._soundById(d[q])){
var e=b._pannerAttr,e={
coneInnerAngle:"undefined"!==typeof c.coneInnerAngle?c.coneInnerAngle:e.coneInnerAngle,coneOuterAngle:"undefined"!==typeof c.coneOuterAngle?c.coneOuterAngle:e.coneOuterAngle,
coneOuterGain:"undefined"!==typeof c.coneOuterGain?c.coneOuterGain:e.coneOuterGain,distanceModel:"undefined"!==typeof c.distanceModel?c.distanceModel:e.distanceModel,maxDistance:"undefined"!==typeof c.maxDistance?c.maxDistance:e.maxDistance,panningModel:"undefined"!==typeof c.panningModel?c.panningModel:e.panningModel,refDistance:"undefined"!==typeof c.refDistance?c.refDistance:e.refDistance,rolloffFactor:"undefined"!==typeof c.rolloffFactor?c.rolloffFactor:e.rolloffFactor
},l=b._panner;
l?(l.coneInnerAngle=
e.coneInnerAngle,l.coneOuterAngle=e.coneOuterAngle,l.coneOuterGain=e.coneOuterGain,l.distanceModel=e.distanceModel,l.maxDistance=e.maxDistance,l.panningModel=e.panningModel,l.refDistance=e.refDistance,l.rolloffFactor=e.rolloffFactor):(b._pos||(b._pos=this._pos||[0,0,-0.5]),j(b,"spatial"))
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
Number.prototype.map=function(b,c,d,f){
return d+(f-d)*((this-b)/(c-b))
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
var c=Array.prototype.slice.call(arguments,1),d=this,f=function(){

},j=function(){
return d.apply(this instanceof f&&b?
this:b,c.concat(Array.prototype.slice.call(arguments)))
};
f.prototype=this.prototype;
j.prototype=new f;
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
if(b instanceof Array)for(var c=[],d=0,f=b.length;
d<f;
d++)c[d]=ig.copy(b[d]);
else for(d in c={

},b)c[d]=ig.copy(b[d]);
return c
},merge:function(b,c){
for(var d in c){
var f=c[d];
if("object"!=typeof f||f instanceof HTMLElement||f instanceof ig.Class||null===f)b[d]=f;
else{
if(!b[d]||"object"!=typeof b[d])b[d]=f instanceof Array?[]:{

};
ig.merge(b[d],f)
}
}return b
},ksort:function(b){
if(!b||"object"!=typeof b)return[];
var c=[],d=[],f;
for(f in b)c.push(f);

c.sort();
for(f=0;
f<c.length;
f++)d.push(b[c[f]]);
return d
},setVendorAttribute:function(b,c,d){
var f=c.charAt(0).toUpperCase()+c.substr(1);
b[c]=b["ms"+f]=b["moz"+f]=b["o"+f]=d
},getVendorAttribute:function(b,c){
var d=c.charAt(0).toUpperCase()+c.substr(1);
return b[c]||b["ms"+d]||b["moz"+d]||b["o"+d]
},normalizeVendorAttribute:function(b,c){
var d=ig.getVendorAttribute(b,c);
!b[c]&&d&&(b[c]=d)
},getImagePixels:function(b,c,d,f,j){
var s=ig.$new("canvas");
s.width=b.width;
s.height=b.height;
var r=s.getContext("2d");

ig.System.SCALE.CRISP(s,r);
var t=ig.getVendorAttribute(r,"backingStorePixelRatio")||1;
ig.normalizeVendorAttribute(r,"getImageDataHD");
var B=b.width/t,G=b.height/t;
s.width=Math.ceil(B);
s.height=Math.ceil(G);
r.drawImage(b,0,0,B,G);
return 1===t?r.getImageData(c,d,f,j):r.getImageDataHD(c,d,f,j)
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

var d=ig.prefix+ig.lib+b.replace(/\./g,"/")+".js"+ig.nocache,f=ig.$new("script");
f.type="text/javascript";
f.src=d;
f.onload=function(){
ig._waitForOnload--;
ig._execModules()
};
f.onerror=function(){
throw"Failed to load module "+b+" at "+d+" required from "+c;

};
ig.$("head")[0].appendChild(f)
},_execModules:function(){
for(var b=!1,c=0;
c<ig._loadQueue.length;
c++){
for(var d=ig._loadQueue[c],f=!0,j=0;
j<d.requires.length;
j++){
var s=d.requires[j];
ig.modules[s]?ig.modules[s].loaded||(f=!1):(f=!1,ig._loadScript(s,
d.name))
}f&&d.body&&(ig._loadQueue.splice(c,1),d.loaded=!0,d.body(),b=!0,c--)
}if(b)ig._execModules();
else if(!ig.baked&&0==ig._waitForOnload&&0!=ig._loadQueue.length){
b=[];
for(c=0;
c<ig._loadQueue.length;
c++){
f=[];
s=ig._loadQueue[c].requires;
for(j=0;
j<s.length;
j++)d=ig.modules[s[j]],(!d||!d.loaded)&&f.push(s[j]);
b.push(ig._loadQueue[c].name+" (requires: "+f.join(", ")+")")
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
b.ig.setAnimation=function(f,e){
var j=c++;
d[j]=!0;
var n=function(){
d[j]&&(b.requestAnimationFrame(n,e),f())
};
b.requestAnimationFrame(n,e);
return j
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
var j=!1,f=/xyz/.test(function(){
xyz
})?/\bparent\b/:/.*/,r=0;
b.ig.Class=function(){

};
var t=function(b){
var c=this.prototype,d={

},j;
for(j in b)"function"==typeof b[j]&&"function"==typeof c[j]&&f.test(b[j])?(d[j]=c[j],c[j]=function(b,c){
return function(){
var e=this.parent;
this.parent=d[b];
var f=c.apply(this,arguments);
this.parent=e;
return f
}
}(j,b[j])):c[j]=
b[j]
};
b.ig.Class.extend=function(c){
function d(){
if(!j){
if(this.staticInstantiate){
var b=this.staticInstantiate.apply(this,arguments);
if(b)return b
}for(var c in this)"object"==typeof this[c]&&(this[c]=ig.copy(this[c]));
this.init&&this.init.apply(this,arguments)
}return this
}var l=this.prototype;
j=!0;
var n=new this;
j=!1;
for(var m in c)n[m]="function"==typeof c[m]&&"function"==typeof l[m]&&f.test(c[m])?function(b,c){
return function(){
var d=this.parent;
this.parent=l[b];
var e=c.apply(this,arguments);
this.parent=
d;
return e
}
}(m,c[m]):c[m];
d.prototype=n;
d.prototype.constructor=d;
d.extend=b.ig.Class.extend;
d.inject=t;
d.classId=n.classId=++r;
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
this.height),d=this.width*b,j=this.height*b,f=ig.$new("canvas");
f.width=d;
f.height=j;
for(var r=f.getContext("2d"),t=r.getImageData(0,0,d,j),q=0;
q<j;
q++)for(var e=0;
e<d;
e++){
var l=4*(Math.floor(q/b)*this.width+Math.floor(e/b)),n=4*(q*d+e);
t.data[n]=c.data[l];
t.data[n+1]=c.data[l+1];
t.data[n+2]=c.data[l+2];
t.data[n+3]=c.data[l+3]
}r.putImageData(t,0,0);
this.data=f
},draw:function(b,c,d,j,f,r){
if(this.loaded){
var t=ig.system.scale;
f=(f?f:this.width)*t;
r=(r?r:this.height)*t;
ig.system.context.drawImage(this.data,
d?d*t:0,j?j*t:0,f,r,ig.system.getDrawPos(b),ig.system.getDrawPos(c),f,r);
ig.Image.drawCount++
}
},drawTile:function(b,c,d,j,f,r,t){
f=f?f:j;
if(this.loaded&&!(j>this.width||f>this.height)){
var q=ig.system.scale,e=Math.floor(j*q),l=Math.floor(f*q),n=r?-1:1,m=t?-1:1;
if(r||t)ig.system.context.save(),ig.system.context.scale(n,m);
ig.system.context.drawImage(this.data,Math.floor(d*j)%this.width*q,Math.floor(d*j/this.width)*f*q,e,l,ig.system.getDrawPos(b)*n-(r?e:0),ig.system.getDrawPos(c)*m-(t?l:0),e,l);
(r||
t)&&ig.system.context.restore();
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
for(var f=this.height+this.lineSpacing,r=0;
r<b.length;
r++)this.draw(b[r],c,d+r*f,j)
}else{
if(j==ig.Font.ALIGN.RIGHT||j==ig.Font.ALIGN.CENTER)r=this._widthForLine(b),c-=j==ig.Font.ALIGN.CENTER?r/2:r;
1!==this.alpha&&(ig.system.context.globalAlpha=this.alpha);
for(r=0;
r<b.length;
r++)j=b.charCodeAt(r),
c+=this._drawChar(j-this.firstChar,c,d);
1!==this.alpha&&(ig.system.context.globalAlpha=1);
ig.Image.drawCount+=b.length
}
},_drawChar:function(b,c,d){
if(!this.loaded||0>b||b>=this.indices.length)return 0;
var j=ig.system.scale,f=this.widthMap[b]*j,r=(this.height-2)*j;
ig.system.context.drawImage(this.data,this.indices[b]*j,0,f,r,ig.system.getDrawPos(c),ig.system.getDrawPos(d),f,r);
return this.widthMap[b]+this.letterSpacing
},_loadMetrics:function(b){
this.height=b.height-1;
this.widthMap=[];
this.indices=
[];
for(var c=ig.getImagePixels(b,0,b.height-1,b.width,1),d=0,j=0,f=0;
f<b.width;
f++){
var r=4*f+3;
127<c.data[r]?j++:128>c.data[r]&&j&&(this.widthMap.push(j),this.indices.push(f-j),d++,j=0)
}this.widthMap.push(j);
this.indices.push(f-j)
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
var j=ig.prefix+b.replace(/[^\.]+$/,this.format.ext)+ig.nocache;
if(this.clips[b]){
if(c&&this.clips[b].length<ig.Sound.channels)for(c=this.clips[b].length;
c<
ig.Sound.channels;
c++){
var f=new Audio(j);
f.load();
this.clips[b].push(f)
}return this.clips[b][0]
}var r=new Audio(j);
d&&(r.addEventListener("canplaythrough",function q(c){
r.removeEventListener("canplaythrough",q,!1);
d(b,!0,c)
},!1),r.addEventListener("error",function(c){
d(b,!1,c)
},!1));
r.preload="auto";
r.load();
this.clips[b]=[r];
if(c)for(c=1;
c<ig.Sound.channels;
c++)f=new Audio(j),f.load(),this.clips[b].push(f);
return r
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
fps:30,width:320,height:240,realWidth:320,realHeight:240,scale:1,tick:0,animationId:0,newGameClass:null,running:!1,delegate:null,clock:null,canvas:null,context:null,init:function(b,c,d,j,f){
this.fps=c;
this.clock=new ig.Timer;
this.canvas=ig.$(b);
this.resize(d,j,f);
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
c))if(c="keydown"==b.type?b.keyCode:2==b.button?ig.KEY.MOUSE2:ig.KEY.MOUSE1,("touchstart"==b.type||"mousedown"==b.type)&&this.mousemove(b),c=this.bindings[c])this.actions[c]=!0,this.locks[c]||(this.presses[c]=!0,this.locks[c]=!0),b.stopPropagation(),window.frameElement&&"IFRAME"==window.frameElement.nodeName||b.preventDefault()
},keyup:function(b){
var c=b.target.tagName;
if(!("INPUT"==c||"TEXTAREA"==c))if(c=this.bindings["keyup"==b.type?b.keyCode:2==b.button?ig.KEY.MOUSE2:ig.KEY.MOUSE1])this.delayedKeyup[c]=
!0,b.stopPropagation(),b.preventDefault()
},devicemotion:function(b){
this.accel=b.accelerationIncludingGravity
},bind:function(b,c){
0>b?this.initMouse():0<b&&this.initKeyboard();
this.bindings[b]=c
},bindTouch:function(b,c){
var d=ig.$(b),j=this;
d.addEventListener("touchstart",function(b){
j.touchStart(b,c)
},!1);
d.addEventListener("touchend",function(b){
j.touchEnd(b,c)
},!1);
d.addEventListener("MSPointerDown",function(b){
j.touchStart(b,c)
},!1);
d.addEventListener("MSPointerUp",function(b){
j.touchEnd(b,c)
},
!1)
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
},jukebox:null,pausePosition:null,globalMute:!1,forceMuted:!1,muted:!1,bgmStarted:!1,bgmPlaying:!1,soundPlaying:!1,currentSoundPlaying:null,soundBuffer:[],voSoundLoaded:[],sfxSoundLoaded:[],SOUNDID:{

},voSoundsToLoad:[],sfxSoundsToLoad:[{
name:"staticSound",path:"media/audio/play/static"
},{
name:"openingSound",path:"media/audio/opening/opening"
},{
name:"kittyopeningSound",path:"media/audio/opening/kittyopening"
},
{
name:"tomb",path:"media/audio/game/tomb"
},{
name:"doorClose",path:"media/audio/game/doorClose"
},{
name:"typing",path:"media/audio/game/typing"
},{
name:"gun",path:"media/audio/game/gun"
},{
name:"explore",path:"media/audio/game/explore"
},{
name:"roar",path:"media/audio/game/roar"
},{
name:"hitted",path:"media/audio/game/hitted"
},{
name:"digging",path:"media/audio/game/digging"
},{
name:"reload",path:"media/audio/game/reload"
},{
name:"crash",path:"media/audio/game/crash"
},{
name:"click",path:"media/audio/game/click"
},
{
name:"bounce",path:"media/audio/game/bounce"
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
}.bind(this,this.voSoundLoaded[index])),this.voSoundLoaded[index].on("play",
function(b){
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
this.bgmPlaying||(this.bgmStarted=!0,ig.ua.mobile?this.pausePosition?this.jukebox.player.resume(this.pausePosition):this.jukebox.player.play(this.jukebox.player.settings.spritemap.music.start,
!0):ig.music.play(),this._unMuteBackgroundMusic(),this.bgmPlaying=!0)
},playSound:function(b){
if((b=this[b])&&(!this.forceMuted||!this.muted)&&!b.isPlaying)this.soundBuffer.push(b),b.play()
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
},_muteBackgroundMusic:function(){
ig.ua.mobile?(this.stopBackgroundMusic(),this.jukebox.player.setVolume(0)):ig.music.volume=0;
this.debug&&console.log("BGM muted")
},_unMuteBackgroundMusic:function(){
this.bgmStarted&&
(ig.ua.mobile?(this.pausePosition?this.jukebox.player.resume(this.pausePosition):this.jukebox.player.play(this.jukebox.player.settings.spritemap.music.start,!0),this.jukebox.player.setVolume(1)):ig.music.volume=1,this.debug&&console.log("BGM can play"))
},focusBlurMute:function(){
this.forceMuted||(this._muteSounds(),this._muteBackgroundMusic())
},focusBlurUnmute:function(){
!this.forceMuted&&!0!=this.muted&&(this._unMuteSounds(),this._unMuteBackgroundMusic())
},setForceMuted:function(b){
this.forceMuted=
b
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
ig.ua.mobile&&
ig.game&&ig.game.resumeGame();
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
}.bind(this,
this.voSoundsToLoad[index].name);
this.addSound(this.voSoundsToLoad[index].name,this.voSoundsToLoad[index].path,b)
}
},setupDesktopMusic:function(){
ig.music.add("media/audio/game/bgm1.*","bgm")
},setupJukebox:function(){
ig.ua.mobile&&(this.jukebox=new ig.Jukebox,this.pausePosition=this.jukebox.player.settings.spritemap.music.start)
},forceLoopBGM:function(){
if(!this.forceMuted&&this.bgmPlaying&&this.jukebox&&this.jukebox.player&&this.jukebox.player.settings.spritemap.music&&this.jukebox.player.settings.spritemap.music.loop){
if(0<=
this.prevTime)if(this.jukebox.player.getCurrentTime()===this.prevTime){
if(this.silentCounter||(this.silentCounter=0),this.silentCounter++,this.jukebox.player.getCurrentTime()>=this.jukebox.player.settings.spritemap.music.end||this.silentCounter>0.001*ig.soundHandler.jukebox.player.settings.timeout*ig.system.fps)this.jukebox.player.pause(),this.jukebox.player.play(this.jukebox.player.settings.spritemap.music.start,!0),this.silentCounter=null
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
}function isHidden(){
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
ig.main=function(b,c,d,j,f,r,t){
ig.system=new ig.System(b,d,j,f,r||1);
ig.input=new ig.Input;
ig.soundManager=new ig.SoundManager;
ig.music=new ig.Music;
ig.ready=!0;
ig.soundHandler=new ig.SoundHandler;
(new (t||ig.Loader)(c,ig.resources)).load()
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
var j=this.constructor.prototype;
this.pos.x=b;
this.pos.y=c;
this.last.x=b;
this.last.y=c;
this.vel.x=j.vel.x;
this.vel.y=j.vel.y;
this.accel.x=j.accel.x;
this.accel.y=j.accel.y;
this.health=j.health;
this._killed=j._killed;
this.standing=j.standing;
this.type=j.type;
this.checkAgainst=j.checkAgainst;
this.collides=j.collides;
ig.merge(this,d)
},addAnim:function(b,c,d,j){
if(!this.animSheet)throw"No animSheet to add the animation "+
b+" to.";
c=new ig.Animation(this.animSheet,c,d,j);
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
},getNewVelocity:function(b,c,d,j){
return c?(b+c*ig.system.tick).limit(-j,j):d?(c=d*ig.system.tick,0<b-c?b-c:0>b+c?b+c:0):b.limit(-j,j)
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
var j=b.pos.x+b.size.x-c.pos.x;
d?(d.vel.x=-d.vel.x*d.bounciness+(b===d?c:b).vel.x,c=ig.game.collisionMap.trace(d.pos.x,d.pos.y,d==b?-j:j,0,d.size.x,d.size.y),d.pos.x=c.pos.x):(d=(b.vel.x-c.vel.x)/2,b.vel.x=-d,c.vel.x=d,d=ig.game.collisionMap.trace(b.pos.x,b.pos.y,-j/2,0,b.size.x,b.size.y),b.pos.x=Math.floor(d.pos.x),b=ig.game.collisionMap.trace(c.pos.x,c.pos.y,j/2,0,c.size.x,c.size.y),c.pos.x=Math.ceil(b.pos.x))
};

ig.Entity.seperateOnYAxis=function(b,c,d){
var j=b.pos.y+b.size.y-c.pos.y;
if(d){
c=b===d?c:b;
d.vel.y=-d.vel.y*d.bounciness+c.vel.y;
var f=0;
d==b&&Math.abs(d.vel.y-c.vel.y)<d.minBounceVelocity&&(d.standing=!0,f=c.vel.x*ig.system.tick);
b=ig.game.collisionMap.trace(d.pos.x,d.pos.y,f,d==b?-j:j,d.size.x,d.size.y);
d.pos.y=b.pos.y;
d.pos.x=b.pos.x
}else ig.game.gravity&&(c.standing||0<b.vel.y)?(d=ig.game.collisionMap.trace(b.pos.x,b.pos.y,0,-(b.pos.y+b.size.y-c.pos.y),b.size.x,b.size.y),b.pos.y=d.pos.y,0<b.bounciness&&
b.vel.y>b.minBounceVelocity?b.vel.y*=-b.bounciness:(b.standing=!0,b.vel.y=0)):(d=(b.vel.y-c.vel.y)/2,b.vel.y=-d,c.vel.y=d,f=c.vel.x*ig.system.tick,d=ig.game.collisionMap.trace(b.pos.x,b.pos.y,f,-j/2,b.size.x,b.size.y),b.pos.y=d.pos.y,b=ig.game.collisionMap.trace(c.pos.x,c.pos.y,0,j/2,c.size.x,c.size.y),c.pos.y=b.pos.y)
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
var d=Math.floor(b/this.tilesize),j=Math.floor(c/this.tilesize);
return 0<=d&&d<this.width&&0<=j&&j<this.height?this.data[j][d]:0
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
for(var r in this.tiledef)r|0>this.lastSlope&&(this.lastSlope=r|0)
},trace:function(b,c,f,r,t,q){
var e={
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:b,y:c
},tile:{
x:0,y:0
}
},l=Math.ceil(Math.max(Math.abs(f),Math.abs(r))/this.tilesize);
if(1<l)for(var n=f/l,m=r/l,s=0;
s<l&&(n||m)&&!(this._traceStep(e,
b,c,n,m,t,q,f,r,s),b=e.pos.x,c=e.pos.y,e.collision.x&&(f=n=0),e.collision.y&&(r=m=0),e.collision.slope);
s++);
else this._traceStep(e,b,c,f,r,t,q,f,r,0);
return e
},_traceStep:function(b,c,f,r,t,q,e,l,n,m){
b.pos.x+=r;
b.pos.y+=t;
var s=0;
if(r){
var v=0<r?q:0,u=0>r?this.tilesize:0,s=Math.max(Math.floor(f/this.tilesize),0),B=Math.min(Math.ceil((f+e)/this.tilesize),this.height);
r=Math.floor((b.pos.x+v)/this.tilesize);
var G=Math.floor((c+v)/this.tilesize);
if(0<m||r==G||0>G||G>=this.width)G=-1;
if(0<=r&&r<this.width)for(var F=
s;
F<B&&!(-1!=G&&(s=this.data[F][G],1<s&&s<=this.lastSlope&&this._checkTileDef(b,s,c,f,l,n,q,e,G,F)));
F++)if(s=this.data[F][r],1==s||s>this.lastSlope||1<s&&this._checkTileDef(b,s,c,f,l,n,q,e,r,F)){
if(1<s&&s<=this.lastSlope&&b.collision.slope)break;
b.collision.x=!0;
b.tile.x=s;
c=b.pos.x=r*this.tilesize-v+u;
l=0;
break
}
}if(t){
v=0<t?e:0;
t=0>t?this.tilesize:0;
s=Math.max(Math.floor(b.pos.x/this.tilesize),0);
u=Math.min(Math.ceil((b.pos.x+q)/this.tilesize),this.width);
F=Math.floor((b.pos.y+v)/this.tilesize);

B=Math.floor((f+v)/this.tilesize);
if(0<m||F==B||0>B||B>=this.height)B=-1;
if(0<=F&&F<this.height)for(r=s;
r<u&&!(-1!=B&&(s=this.data[B][r],1<s&&s<=this.lastSlope&&this._checkTileDef(b,s,c,f,l,n,q,e,r,B)));
r++)if(s=this.data[F][r],1==s||s>this.lastSlope||1<s&&this._checkTileDef(b,s,c,f,l,n,q,e,r,F)){
if(1<s&&s<=this.lastSlope&&b.collision.slope)break;
b.collision.y=!0;
b.tile.y=s;
b.pos.y=F*this.tilesize-v+t;
break
}
}
},_checkTileDef:function(b,c,f,r,t,q,e,l,n,m){
var s=this.tiledef[c];
if(!s)return!1;
c=(s[2]-
s[0])*this.tilesize;
var v=(s[3]-s[1])*this.tilesize,u=s[4];
e=f+t+(0>v?e:0)-(n+s[0])*this.tilesize;
l=r+q+(0<c?l:0)-(m+s[1])*this.tilesize;
if(0<c*l-v*e){
if(0>t*-v+q*c)return u;
n=Math.sqrt(c*c+v*v);
m=v/n;
n=-c/n;
var B=e*m+l*n,s=m*B,B=n*B;
if(s*s+B*B>=t*t+q*q)return u||0.5>c*(l-q)-v*(e-t);
b.pos.x=f+t-s;
b.pos.y=r+q-B;
b.collision.slope={
x:c,y:v,nx:m,ny:n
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
trace:function(b,c,f,r){
return{
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:b+f,y:c+r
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
var d=Math.ceil(b/this.chunkSize),j=Math.ceil(c/this.chunkSize);
this.preRenderedChunks=[];
for(var f=0;
f<j;
f++){
this.preRenderedChunks[f]=[];
for(var r=0;
r<d;
r++)this.preRenderedChunks[f][r]=this.preRenderChunk(r,f,r==d-1?b-r*this.chunkSize:this.chunkSize,f==j-1?
c-f*this.chunkSize:this.chunkSize)
}
},preRenderChunk:function(b,c,d,j){
var f=d/this.tilesize/ig.system.scale+1,r=j/this.tilesize/ig.system.scale+1,t=b*this.chunkSize/ig.system.scale%this.tilesize,q=c*this.chunkSize/ig.system.scale%this.tilesize;
b=Math.floor(b*this.chunkSize/this.tilesize/ig.system.scale);
c=Math.floor(c*this.chunkSize/this.tilesize/ig.system.scale);
var e=ig.$new("canvas");
e.width=d;
e.height=j;
e.retinaResolutionEnabled=!1;
j=e.getContext("2d");
ig.System.scaleMode(e,j);
d=ig.system.context;

ig.system.context=j;
for(j=0;
j<f;
j++)for(var l=0;
l<r;
l++)if(j+b<this.width&&l+c<this.height){
var n=this.data[l+c][j+b];
n&&this.tiles.drawTile(j*this.tilesize-t,l*this.tilesize-q,n-1,this.tilesize)
}ig.system.context=d;
return e
},draw:function(){
this.tiles.loaded&&this.enabled&&(this.preRender?this.drawPreRendered():this.drawTiled())
},drawPreRendered:function(){
this.preRenderedChunks||this.preRenderMapToChunks();
var b=ig.system.getDrawPos(this.scroll.x),c=ig.system.getDrawPos(this.scroll.y);
if(this.repeat)var d=
this.width*this.tilesize*ig.system.scale,b=(b%d+d)%d,d=this.height*this.tilesize*ig.system.scale,c=(c%d+d)%d;
var d=Math.max(Math.floor(b/this.chunkSize),0),j=Math.max(Math.floor(c/this.chunkSize),0),f=Math.ceil((b+ig.system.realWidth)/this.chunkSize),r=Math.ceil((c+ig.system.realHeight)/this.chunkSize),t=this.preRenderedChunks[0].length,q=this.preRenderedChunks.length;
this.repeat||(f=Math.min(f,t),r=Math.min(r,q));
for(var e=0;
j<r;
j++){
for(var l=0,n=d;
n<f;
n++){
var m=this.preRenderedChunks[j%q][n%t],
s=-b+n*this.chunkSize-l,v=-c+j*this.chunkSize-e;
ig.system.context.drawImage(m,s,v);
ig.Image.drawCount++;
this.debugChunks&&(ig.system.context.strokeStyle="#f0f",ig.system.context.strokeRect(s,v,this.chunkSize,this.chunkSize));
this.repeat&&m.width<this.chunkSize&&s+m.width<ig.system.realWidth&&(l+=this.chunkSize-m.width,f++)
}this.repeat&&m.height<this.chunkSize&&v+m.height<ig.system.realHeight&&(e+=this.chunkSize-m.height,r++)
}
},drawTiled:function(){
for(var b=0,c=null,d=(this.scroll.x/this.tilesize).toInt(),
j=(this.scroll.y/this.tilesize).toInt(),f=this.scroll.x%this.tilesize,r=this.scroll.y%this.tilesize,t=-f-this.tilesize,f=ig.system.width+this.tilesize-f,q=ig.system.height+this.tilesize-r,e=-1,r=-r-this.tilesize;
r<q;
e++,r+=this.tilesize){
var l=e+j;
if(l>=this.height||0>l){
if(!this.repeat)continue;
l=(l%this.height+this.height)%this.height
}for(var n=-1,m=t;
m<f;
n++,m+=this.tilesize){
b=n+d;
if(b>=this.width||0>b){
if(!this.repeat)continue;
b=(b%this.width+this.width)%this.width
}if(b=this.data[l][b])(c=this.anims[b-
1])?c.draw(m,r):this.tiles.drawTile(m,r,b-1,this.tilesize)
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
var j=new ig.BackgroundMap(d.tilesize,d.data,d.tilesetName);
j.anims=this.backgroundAnims[d.tilesetName]||
{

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
},getEntitiesByType:function(b){
b=
"string"===typeof b?ig.global[b]:b;
for(var c=[],d=0;
d<this.entities.length;
d++){
var j=this.entities[d];
j instanceof b&&!j._killed&&c.push(j)
}return c
},spawnEntity:function(b,c,d,j){
var f="string"===typeof b?ig.global[b]:b;
if(!f)throw"Can't spawn entity of type "+b;
b=new f(c,d,j||{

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
if(!(d.type==ig.Entity.TYPE.NONE&&d.checkAgainst==ig.Entity.TYPE.NONE&&d.collides==ig.Entity.COLLIDES.NEVER))for(var j=
{

},f=Math.floor(d.pos.y/this.cellSize),r=Math.floor((d.pos.x+d.size.x)/this.cellSize)+1,t=Math.floor((d.pos.y+d.size.y)/this.cellSize)+1,q=Math.floor(d.pos.x/this.cellSize);
q<r;
q++)for(var e=f;
e<t;
e++)if(b[q])if(b[q][e]){
for(var l=b[q][e],n=0;
n<l.length;
n++)d.touches(l[n])&&!j[l[n].id]&&(j[l[n].id]=!0,ig.Entity.checkPair(d,l[n]));
l.push(d)
}else b[q][e]=[d];
else b[q]={

},b[q][e]=[d]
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
desktopCoverDIVID:"play-desktop",splashDesktop:new ig.Image("media/graphics/splash/desktop/cover.jpg"),splashMobile:new ig.Image("media/graphics/splash/mobile/cover.jpg"),loading:new ig.Image("media/graphics/game/props/loading-bar.png"),init:function(b,c){
this.parent(b,c);
ig.ua.mobile&&_SETTINGS.Ad.Mobile.Preroll.Enabled&&MobileAdInGamePreroll.Initialize()
},tapToStartDiv:function(b){
this.desktopCoverDIV=
document.createElement("div");
this.desktopCoverDIV.id=this.desktopCoverDIVID;
this.desktopCoverDIV.setAttribute("class","play");
this.desktopCoverDIV.setAttribute("style","position: absolute;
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
this.desktopCoverDIV.innerHTML=
"<div style='color:white;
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
'>"+_STRINGS.Splash.TapToStart+"</div></div>";
(document.getElementById("play").parentNode||document.getElementById("ajaxbar")).appendChild(this.desktopCoverDIV);
try{
"undefined"!==typeof ig.sizeHandler?"undefined"!==typeof ig.sizeHandler.coreDivsToResize&&
(ig.sizeHandler.coreDivsToResize.push("#"+this.desktopCoverDIVID),"function"===typeof ig.sizeHandler.reorient&&ig.sizeHandler.reorient()):"undefined"!==typeof coreDivsToResize&&(coreDivsToResize.push(this.desktopCoverDIVID),"function"===typeof sizeHandler&&sizeHandler())
}catch(c){
console.log(c)
}this.desktopCoverDIV.addEventListener("click",function(){
try{
"undefined"!==typeof ig.soundHandler?("undefined"!==typeof ig.soundHandler.bgmPlayer?"undefined"!==typeof ig.soundHandler.bgmPlayer.webaudio&&"undefined"!==
typeof ig.soundHandler.bgmPlayer.webaudio.context&&ig.soundHandler.bgmPlayer.webaudio.context.resume():(ig.soundHandler=null,ig.soundHandler="undefined"!==typeof ig.soundList?new ig.SoundHandler(ig.soundList):new ig.SoundHandler),"undefined"!==typeof ig.soundHandler.sfxPlayer?"function"===typeof ig.soundHandler.sfxPlayer.play&&ig.soundHandler.sfxPlayer.play("staticSound"):"undefined"!==typeof ig.soundHandler.staticSound?"function"===typeof ig.soundHandler.staticSound.play&&ig.soundHandler.staticSound.play():
"function"===typeof ig.soundHandler.playSound&&ig.soundHandler.playSound("staticSound")):"undefined"!==typeof Howl?(ig.global.staticSound=new Howl({
src:["media/audio/play/static.ogg","media/audio/play/static.mp3"]
}),ig.global.staticSound.play()):"undefined"!==typeof createjs&&"undefined"!==typeof createjs.Sound&&"function"===typeof createjs.Sound.play&&createjs.Sound.play("opening")
}catch(c){
console.log(c)
}this.setAttribute("style","visibility: hidden;
");
"function"===typeof b&&b();
ig.system.setGame(MyGame)
})
},
end:function(){
this.parent();
this.tapToStartDiv()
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
ig.ua.mobile?this.splashMobile.draw(0,0):this.splashDesktop.draw(0,0);
var b=ig.system.context;
b.drawImage(this.loading.data,0,0,407,41,ig.system.width/2-this.loading.width/2,ig.system.height-174,407,41);
0<this.loading.width*this._drawStatus&&0<=this._drawStatus&&b.drawImage(this.loading.data,0,this.loading.height/2,this.loading.width*this._drawStatus,this.loading.height/2,ig.system.width/2-this.loading.width/2,ig.system.height-170,this.loading.width*this._drawStatus,
this.loading.height/2)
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
var f={

},r={

},t={

},q=0,e=!1,l=!1,n=!1;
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
q=0;
-1==b.tweens.indexOf(this)&&b.tweens.push(this);
l=!0;
e=new ig.Timer;
for(var d in c)this.initEnd(d,c,r);
for(d in r)this.initStart(d,r,b,f),this.initDelta(d,t,b,r)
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
if(!l)return!1;
if(this.delay){
if(e.delta()<this.delay)return;
this.delay=0;
e.reset()
}if(this.paused||this.complete)return!1;
var c=(e.delta()+q)/this.duration,c=1<c?1:c,d=this.easing(c);
for(property in t)this.propUpdate(property,b,f,t,d);
if(1<=c){
if(0==this.loopNum||
!this.loop){
this.complete=!0;
if(this.onComplete)this.onComplete();
n&&n.start();
return!1
}if(this.loop==ig.Tween.Loop.Revert){
for(property in f)this.propSet(property,f,b);
q=0;
e.reset();
-1!=this.loopNum&&this.loopNum--
}else if(this.loop==ig.Tween.Loop.Reverse){
c={

};
d={

};
ig.merge(c,r);
ig.merge(d,f);
ig.merge(f,c);
ig.merge(r,d);
for(property in r)this.initDelta(property,t,b,r);
q=0;
e.reset();
-1!=this.loopNum&&this.loopNum--
}
}
};
this.pause=function(){
this.paused=!0;
q+=e.delta()
};
this.resume=function(){
this.paused=
!1;
e.reset()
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
resources:["media/audio/game/bgm1.mp3","media/audio/game/bgm1.ogg"],autoplay:!1,spritemap:{
music:{
start:0,end:28.65,loop:!0
}
},timeout:1E3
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

ig.module("plugins.shock").requires("impact.entity").defines(function(){
EntityShock=ig.Entity.extend({
zIndex:5E3,duration:0.7,strength:3,bgAlpha:0,bloodAlpha:1,blood:new ig.Image("media/graphics/game/props/blood.png"),init:function(b,c,d){
this.parent(b,c,d);
this.initShock()
},initShock:function(){
this.shockTimer=new ig.Timer;
this.shockTimer.set(this.duration);
this.flashTimer=new ig.Timer
},resetShock:function(){
ig.game.screen.x=0;
ig.game.screen.y=0;
0.05>=this.bloodAlpha&&(this.shockTimer=null,this.kill())
},
shock:function(){
var b=this.shockTimer.delta();
if(-0.2>b){
var c=this.strength*Math.pow(-b/this.duration,2);
0.5<c&&(ig.game.screen.x+=Math.random().map(0,1,-c,c),ig.game.screen.y+=Math.random().map(0,1,-c,c))
}-0.2<b&&(this.resetShock(),ig.game.crashPlay=!1,ig.game.hitted=!1)
},update:function(){
this.parent();
this.shock();
this.flashTimer&&0<this.flashTimer.delta()&&0.34>this.flashTimer.delta()&&(this.bgAlpha+=0.02);
this.flashTimer&&0.35<this.flashTimer.delta()&&0.02<this.bgAlpha&&(this.bgAlpha-=0.02);

this.flashTimer&&0.35<this.flashTimer.delta()&&(this.bloodAlpha-=0.01)
},draw:function(){
this.parent();
ig.system.context.fillStyle="rgba(255, 0, 0, "+this.bgAlpha+")";
ig.system.context.fillRect(0,0,ig.system.width,ig.system.height);
var b=ig.system.context;
b.save();
b.globalAlpha=this.bloodAlpha;
this.blood.draw(ig.system.width/2-this.blood.width/2,0);
b.restore()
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
var d=this.size.x,j=this.size.y;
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
this.pos.y+=(j-this.size.y)/2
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
},splash:new ig.Image("branding/splash1.png"),init:function(b,c,d){
this.parent(b,c,d);
320>=ig.system.width?(this.size.x=320,this.size.y=200):(this.size.x=480,this.size.y=240);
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
},createClickableLayer:function(){
console.log("Build clickable layer");
this.checkClickableLayer("branding-splash",_SETTINGS.Branding.Logo.Link,_SETTINGS.Branding.Logo.NewWindow)
},doesClickableLayerExist:function(b){
for(k in dynamicClickableEntityDivs)if(k==
b)return!0;
return!1
},checkClickableLayer:function(b,c,d){
"undefined"==typeof wm&&(this.doesClickableLayerExist(b)?(ig.game.showOverlay([b]),$("#"+b).find("[href]").attr("href",c)):this.createClickableOutboundLayer(b,c,"media/graphics/misc/invisible.png",d))
},createClickableOutboundLayer:function(b,c,d,j){
var f=ig.$new("div");
f.id=b;
document.body.appendChild(f);
$("#"+f.id).css("float","left");
$("#"+f.id).css("position","absolute");
if(ig.ua.mobile){
var r=window.innerHeight/mobileHeight,t=window.innerWidth/
mobileWidth;
$("#"+f.id).css("left",this.pos.x*t);
$("#"+f.id).css("top",this.pos.y*r);
$("#"+f.id).css("width",this.size.x*t);
$("#"+f.id).css("height",this.size.y*r)
}else r=w/2-destW/2,t=h/2-destH/2,console.log(r,t),$("#"+f.id).css("left",r+this.pos.x*multiplier),$("#"+f.id).css("top",t+this.pos.y*multiplier),$("#"+f.id).css("width",this.size.x*multiplier),$("#"+f.id).css("height",this.size.y*multiplier);
j?$("#"+f.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
height:100%' src='"+
d+"'></a>"):$("#"+f.id).html("<a href='"+c+"'><img style='width:100%;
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
ig.system.context.fillStyle=
"#000";
ig.system.context.font="12px Arial";
320>=ig.system.width?ig.system.context.this.parent();
this.splash&&ig.system.context.drawImage(this.splash.data,0,0,this.splash.data.width,this.splash.data.height,this.pos.x,this.pos.y,this.size.x,this.size.y)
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
_SETTINGS.Branding.Logo.LinkEnabled&&(console.log("logo link enabled"),this.checkClickableLayer(b,_SETTINGS.Branding.Logo.Link,_SETTINGS.Branding.Logo.NewWindow));
console.log("branding logo spawed ...")
},doesClickableLayerExist:function(b){
for(k in dynamicClickableEntityDivs)if(k==
b)return!0;
return!1
},checkClickableLayer:function(b,c,d){
"undefined"==typeof wm&&(this.doesClickableLayerExist(b)?(ig.game.showOverlay([b]),$("#"+b).find("[href]").attr("href",c)):this.createClickableOutboundLayer(b,c,"media/graphics/misc/invisible.png",d))
},createClickableOutboundLayer:function(b,c,d,j){
var f=ig.$new("div");
f.id=b;
document.body.appendChild(f);
$("#"+f.id).css("float","left");
$("#"+f.id).css("position","absolute");
if(ig.ua.mobile){
var r=window.innerHeight/mobileHeight,t=window.innerWidth/
mobileWidth;
$("#"+f.id).css("left",this.pos.x*t);
$("#"+f.id).css("top",this.pos.y*r);
$("#"+f.id).css("width",this.size.x*t);
$("#"+f.id).css("height",this.size.y*r)
}else r=w/2-destW/2,t=h/2-destH/2,console.log(r,t),$("#"+f.id).css("left",r+this.pos.x*multiplier),$("#"+f.id).css("top",t+this.pos.y*multiplier),$("#"+f.id).css("width",this.size.x*multiplier),$("#"+f.id).css("height",this.size.y*multiplier);
j?$("#"+f.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
height:100%' src='"+
d+"'></a>"):$("#"+f.id).html("<a href='"+c+"'><img style='width:100%;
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
gravityFactor:0,logo:new ig.AnimationSheet("media/graphics/sprites/btn_more_games.png",64,66),size:{
x:64,y:66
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
},createClickableOutboundLayer:function(b,c,d,j){
var f=ig.$new("div");
f.id=b;
document.body.appendChild(f);
$("#"+f.id).css("float","left");
$("#"+f.id).css("position","absolute");
if(ig.ua.mobile){
var r=window.innerHeight/mobileHeight,t=window.innerWidth/mobileWidth;
$("#"+f.id).css("left",this.pos.x*t);
$("#"+f.id).css("top",this.pos.y*r);
$("#"+f.id).css("width",this.size.x*t);
$("#"+f.id).css("height",this.size.y*r)
}else r=document.getElementById("game").offsetLeft,
t=document.getElementById("game").offsetTop,$("#"+f.id).css("left",r+this.pos.x*multiplier),$("#"+f.id).css("top",t+this.pos.y*multiplier),$("#"+f.id).css("width",this.size.x*multiplier),$("#"+f.id).css("height",this.size.y*multiplier);
j?$("#"+f.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>"):$("#"+f.id).html("<a href='"+c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>");
dynamicClickableEntityDivs[b]={

};
dynamicClickableEntityDivs[b].width=
this.size.x*multiplier;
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
for(var j=0,f=1;
48>=f;
f+=1)b.lineTo(0+800*Math.cos(2*f*Math.PI/48),0+800*Math.sin(2*f*Math.PI/48)),j++,2==j&&(j=0,b.lineTo(0,0));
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
type:ig.Entity.TYPE.A,checkAgainst:ig.Entity.TYPE.B,isClicking:!1,isHovering:!1,firstClick:!1,isReleased:!1,hoveringItem:null,objectArray:[],ignorePause:!0,zIndex:5E3,cursor:new ig.Image("media/graphics/game/props/cursor.png"),check:function(b){
this.objectArray.push(b)
},clickObject:function(b){
this.isClicking&&!this.firstClick&&"function"==typeof b.clicked&&(b.clicked(),this.firstClick=
!0);
this.firstClick&&!this.isReleased&&"function"==typeof b.clicking&&b.clicking();
this.firstClick&&this.isReleased&&"function"==typeof b.released&&(b.released(),this.firstClick=!1)
},update:function(){
this.zIndex=5E3;
if(ig.ua.mobile){
var b=window.innerHeight/mobileHeight;
this.pos.x=ig.input.mouse.x/(window.innerWidth/mobileWidth)-this.size.x/2+ig.game.screen.x;
this.pos.y=ig.input.mouse.y/b-this.size.y/2
}else this.pos.x=ig.input.mouse.x-this.size.x/2,this.pos.y=ig.input.mouse.y-this.size.y/2;
var b=
null,c=-1;
for(a=this.objectArray.length-1;
-1<a;
a--)this.objectArray[a].zIndex>c&&(c=this.objectArray[a].zIndex,b=this.objectArray[a]);
null!=b?("close"==b.name&&console.log(b),null!=this.hoveringItem&&"function"==typeof this.hoveringItem.idle&&this.hoveringItem!=b&&this.hoveringItem.idle(),this.hoveringItem=b,this.clickObject(b),this.objectArray=[]):null!=this.hoveringItem&&"function"==typeof this.hoveringItem.idle&&(this.hoveringItem.idle(),this.hoveringItem=null);
this.isClicking=ig.input.pressed("click");

this.isReleased=ig.input.released("click")
},draw:function(){
this.parent();
ig.game.director&&1<ig.game.director.currentLevel&&(3!=ig.game.director.currentLevel&&!ig.ua.mobile)&&this.cursor.draw(this.pos.x-23,this.pos.y-23)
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
},checkClickableLayer:function(b,c,
d){
"undefined"==typeof wm&&(this.doesClickableLayerExist(b)?(ig.game.showOverlay([b]),$("#"+b).find("[href]").attr("href",c)):this.createClickableOutboundLayer(b,c,"media/graphics/misc/invisible.png",d))
},createClickableOutboundLayer:function(b,c,d,j){
var f=ig.$new("div");
f.id=b;
document.body.appendChild(f);
$("#"+f.id).css("float","left");
$("#"+f.id).css("width",this.size.x*multiplier);
$("#"+f.id).css("height",this.size.y*multiplier);
$("#"+f.id).css("position","absolute");
var r=w/2-destW/2,t=h/2-
destH/2;
w==mobileWidth?($("#"+f.id).css("left",this.pos.x),$("#"+f.id).css("top",this.pos.y)):($("#"+f.id).css("left",r+this.pos.x*multiplier),$("#"+f.id).css("top",t+this.pos.y*multiplier));
j?$("#"+f.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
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

ig.module("game.entities.props.digging").requires("impact.entity").defines(function(){
EntityDigging=ig.Entity.extend({
zIndex:0,ignorePause:!0,size:{
x:150,y:50
},alpha:1,type:ig.Entity.TYPE.B,checkAgainst:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/game/characters/digging.png",150,50),init:function(b,c,d){
this.parent(b,c,d);
!0==this.big?(this.setScale(1.5,1.5),this.addAnim("idle",0.05,[100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,
100,100,100,100,100,100,100,100,100,0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,18,19,20,21,22,23,24,25,26,18,19,20,21,22,23,24,25,26,18,19,20,21,22,23,24,25,26,18,19,20,21,22,23,24,25,26,18,19,20,21,22,23,24,25,26,18,19,20,21,22,23,24,25,26,18,19,20,21,22,23,24,25,26,18,19,20,21,22,23,24,25,26,18,19,20,21,22,23,24,25,26,18,19,20,21,22,23,24,25,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26])):this.addAnim("idle",0.05,[0,1,2,3,4,5,6,7,8,9,10,11,12,13,
14,15,16,17,18,19,20,21,22,23,24,25,26,18,19,20,21,22,23,24,25,26,18,19,20,21,22,23,24,25,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26]);
this.addAnim("stop",0.15,[26])
},update:function(){
this.parent();
ig.game.sortEntitiesDeferred();
!0==this.big&&this.currentAnim&&(100>this.currentAnim.frame&&!this.playSound)&&(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.digging),this.playSound=!0);
this.currentAnim.loopCount&&(this.currentAnim=this.anims.stop);
this.currentAnim==this.anims.stop&&
(0.1<this.alpha?this.alpha-=0.02:this.kill());
this.currentAnim.alpha=ig.game.paused?0:this.alpha;
this.currentAnim&&(ig.game.paused?(this.currentAnim.timer.pause(),this.zIndex=0):this.currentAnim.timer.unpause())
},check:function(b){
b instanceof EntityDigging&&this.zIndex==b.zIndex&&this.id>b.id&&(this.zIndex-=5)
}
})
});
ig.baked=!0;

ig.module("game.entities.props.rabbit-head").requires("impact.entity","game.entities.props.digging").defines(function(){
EntityRabbitHead=ig.Entity.extend({
zIndex:200,size:{
x:72,y:93
},type:ig.Entity.TYPE.B,bodyX:72,bodyY:93,startY:93,diggingOut:0,shakeTimer:5,shakeStopTimer:6,head:new ig.Image("media/graphics/game/props/rabbit-head.png"),init:function(b,c,d){
this.parent(b,c,d);
this.timer=new ig.Timer;
ig.global.wm||(this.digging=ig.game.spawnEntity(EntityDigging,this.pos.x+this.size.x/2-75+5,this.pos.y+
this.size.y-30))
},update:function(){
this.parent();
this.timer&&!this.digOut&&this.diggingOut<this.size.y-2?1<this.timer.delta()&&(this.diggingOut+=2):(this.diggingOut=this.size.y,this.zIndex=900,ig.game.sortEntitiesDeferred(),this.digOut=!0);
!0==this.digOut&&!this.step1&&(this.startY>this.bodyY-10?(this.startY-=0.2,this.pos.y+=0.2):this.step2=this.step1=!0);
!0==this.step2&&(this.startY<this.bodyY?(this.startY+=0.2,this.pos.y-=0.2):this.step2=this.step1=!1)
},draw:function(){
this.parent();
ig.system.context.drawImage(this.head.data,
0,this.diggingOut,72,93,this.pos.x,this.pos.y,72,this.startY)
}
})
});
ig.baked=!0;

ig.module("game.entities.props.grass1").requires("impact.entity").defines(function(){
EntityGrass1=ig.Entity.extend({
zIndex:700,size:{
x:75,y:125
},type:ig.Entity.TYPE.B,bodyX:75,bodyY:125,shakeTimer:2,shakeStopTimer:3,grass:new ig.Image("media/graphics/game/props/grass1.png"),init:function(b,c,d){
this.parent(b,c,d);
this.timer=new ig.Timer
},update:function(){
this.parent();
this.timer&&this.timer.delta()>this.shakeTimer&&this.timer.delta()<this.shakeStopTimer?(this.step1||(100>this.bodyX?(this.bodyX+=
2,this.bodyY-=1,this.pos.y+=1,this.pos.x-=1):this.step2=this.step1=!0),this.step2&&(75<this.bodyX?(this.bodyX-=2,this.bodyY+=1,this.pos.y-=1,this.pos.x+=1):this.step2=this.step1=!1)):75<this.bodyX&&(this.bodyX-=2,this.bodyY+=1,this.pos.y-=1,this.pos.x+=1);
this.timer&&this.timer.delta()>this.shakeStopTimer&&this.timer.reset()
},draw:function(){
this.parent();
var b=ig.system.context;
0<this.bodyX&&0<this.bodyY&&b.drawImage(this.grass.data,0,0,75,125,this.pos.x,this.pos.y,this.bodyX,this.bodyY)
}
})
});

ig.baked=!0;

ig.module("game.entities.props.grass2").requires("impact.entity").defines(function(){
EntityGrass2=ig.Entity.extend({
zIndex:700,size:{
x:55,y:119
},type:ig.Entity.TYPE.B,bodyX:55,bodyY:119,shakeTimer:5,shakeStopTimer:6,grass:new ig.Image("media/graphics/game/props/grass2.png"),init:function(b,c,d){
this.parent(b,c,d);
this.timer=new ig.Timer
},update:function(){
this.parent();
this.timer&&this.timer.delta()>this.shakeTimer&&this.timer.delta()<this.shakeStopTimer?(this.step1||(80>this.bodyX?(this.bodyX+=2,
this.bodyY-=1,this.pos.y+=1,this.pos.x-=1):this.step2=this.step1=!0),this.step2&&(55<this.bodyX?(this.bodyX-=2,this.bodyY+=1,this.pos.y-=1,this.pos.x+=1):this.step2=this.step1=!1)):55<this.bodyX&&(this.bodyX-=2,this.bodyY+=1,this.pos.y-=1,this.pos.x+=1);
this.timer&&this.timer.delta()>this.shakeStopTimer&&this.timer.reset()
},draw:function(){
this.parent();
var b=ig.system.context;
0<this.bodyX&&0<this.bodyY&&b.drawImage(this.grass.data,0,0,55,119,this.pos.x,this.pos.y,this.bodyX,this.bodyY)
}
})
});

ig.baked=!0;

ig.module("game.entities.props.door").requires("impact.entity").defines(function(){
EntityDoor=ig.Entity.extend({
zIndex:2E3,size:{
x:320,y:640
},ignorePause:!0,animSheet:new ig.AnimationSheet("media/graphics/game/props/door.png",320,640),hold:new ig.Image("media/graphics/game/props/door-hold.png"),home:new ig.Image("media/graphics/game/buttons/btn-home.png"),reply:new ig.Image("media/graphics/game/buttons/btn-return.png"),weapon:new ig.Image("media/graphics/game/buttons/btn-weapon.png"),play:new ig.Image("media/graphics/game/buttons/btn-play.png"),
sound:new ig.Image("media/graphics/game/buttons/btn-sound.png"),soundAlpha:1,bar:new ig.Image("media/graphics/game/props/bar.png"),init:function(b,c,d){
this.parent(b,c,d);
this.tweenTimer=new ig.Timer;
this.different=ig.system.width/2-this.size.x;
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0];
this.opened&&(ig.game.spawnEntity(EntityDoor2,150,ig.system.height-this.size.y,{
mother:this
}),this.pos.x=-this.size.x,this.tweenClose());
this.closed?(this.door2=ig.game.spawnEntity(EntityDoor2,ig.system.width/
2,ig.system.height-this.size.y,{
mother:this
}),this.upgradeWeapon||(this.pos.x=this.different,1>=ig.game.level?this.tweenOpen():this.tweenOpenInGame())):ig.game.spawnEntity(EntityDoor2,ig.system.width/2,ig.system.height-this.size.y,{
mother:this
});
this.addAnim("idle",1,[0]);
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0]
},update:function(){
this.parent();
ig.game.sortEntitiesDeferred();
this.closed&&this.tweenTimer&&(0.5<this.tweenTimer.delta()&&!this.isOpening)&&(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.tomb),
this.isOpening=!0);
this.soundAlpha=ig.soundHandler&&!1==ig.soundHandler.muted?1:0.5
},tweenClose:function(){
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.tomb);
this.tween({
pos:{
x:this.different
}
},0.7,{
onComplete:function(){
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.doorClose);
this.paused?this.pausedTweenComplete=!0:this.upgradeWeapon?(!0==this.levelPlus&&(ig.game.level+=1),ig.game.director.jumpTo(LevelWeapon_desk)):this.backToHome?ig.ua.mobile?ig.game.director.jumpTo(LevelMenu_tablet):ig.game.director.jumpTo(LevelMenu_desk):
this.lose?(this.complete=!0,ig.game.spawnEntity(EntityWords,ig.system.width/2-184,ig.system.height/2-200)):ig.ua.mobile?ig.game.director.jumpTo(LevelGame_tablet):ig.game.director.jumpTo(LevelGame_desk)
}.bind(this),easing:ig.Tween.Easing.Circular.EaseOut,delay:0
}).start()
},tweenOpen:function(){
this.tween({
pos:{
x:-this.size.x-150
}
},0.7,{
onComplete:function(){
this.paused&&ig.game.paused&&(ig.game.paused=!ig.game.paused);
this.kill()
}.bind(this),easing:ig.Tween.Easing.Circular.EaseIn,delay:0.5
}).start()
},
tweenOpenInGame:function(){
this.tween({
pos:{
x:-this.size.x-150
}
},0.7,{
onComplete:function(){
this.paused&&ig.game.paused&&(ig.game.paused=!ig.game.paused);
this.kill()
}.bind(this),easing:ig.Tween.Easing.Circular.EaseIn,delay:1
}).start()
},tweenOpenWhenPaused:function(){
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.tomb);
this.tween({
pos:{
x:-this.size.x-150
}
},0.7,{
onComplete:function(){
this.paused&&ig.game.paused&&(ig.game.paused=!ig.game.paused);
this.kill()
}.bind(this),easing:ig.Tween.Easing.Circular.EaseIn,
delay:0
}).start()
},draw:function(){
this.parent();
this.hold.draw(this.pos.x+this.size.x-68,this.pos.y+this.size.y/2-67.5);
this.drawPaused();
if(this.lose&&this.complete){
this.bar.draw(ig.system.width/2-this.bar.width/2,ig.system.height/2-this.bar.height/2);
this.home.draw(ig.system.width/2-this.home.width/2,ig.system.height-200);
this.weapon.draw(ig.system.width/2-230,ig.system.height-200);
this.reply.draw(ig.system.width/2+this.home.width,ig.system.height-200);
ig.system.context.save();
ig.system.context.font=
"30px cloudy";
ig.system.context.fillStyle="#7FFF00";
ig.system.context.textAlign="center";
var b=ig.system.width/2,c=ig.system.height/2-20;
ig.system.context.fillText("Points : "+ig.game.killedZombie,b,c);
ig.system.context.restore();
this.saved||(this.saved=!0);
ig.system.context.save();
ig.system.context.font="30px cloudy";
ig.system.context.fillStyle="#FFD700";
ig.system.context.textAlign="center";
b=ig.system.width/2;
c=ig.system.height/2+40;
ig.game.localStorageSupport?ig.system.context.fillText("Total : "+
ig.game.storage.get("SD-RabbitPoints :"),b,c):(console.log("doesnt support local storage"),ig.system.context.fillText("Total : "+ig.game.savingVariable.RabbitPoints,b,c));
ig.system.context.restore();
ig.ua.mobile?ig.input.pressed("click")&&(5<=this.pointer.pos.x&&100>=this.pointer.pos.x&&435<=this.pointer.pos.y&&(ig.game.killedZombie=0,ig.game.director.jumpTo(LevelWeapon_desk),ig.soundHandler.playSound(ig.soundHandler.SOUNDID.click)),180<=this.pointer.pos.x&&268>=this.pointer.pos.x&&435<=this.pointer.pos.y&&
(ig.game.killedZombie=0,ig.game.life=3,ig.game.level=1,ig.game.bulletType=0,ig.game.director.jumpTo(LevelMenu_tablet),ig.soundHandler.playSound(ig.soundHandler.SOUNDID.click)),349<=this.pointer.pos.x&&436>=this.pointer.pos.x&&435<=this.pointer.pos.y&&(ig.game.continueLevel=!1,ig.game.killedZombie=0,ig.game.life=3,ig.game.level=1,ig.game.bulletType=0,ig.ua.mobile?ig.game.director.jumpTo(LevelGame_tablet):ig.game.director.jumpTo(LevelGame_desk),ig.soundHandler.playSound(ig.soundHandler.SOUNDID.click))):
ig.input.pressed("click")&&(91<=this.pointer.pos.x&&178>=this.pointer.pos.x&&this.pointer.pos.y>=ig.system.height-200&&(ig.game.killedZombie=0,ig.game.director.jumpTo(LevelWeapon_desk),ig.soundHandler.playSound(ig.soundHandler.SOUNDID.click)),258<=this.pointer.pos.x&&349>=this.pointer.pos.x&&this.pointer.pos.y>=ig.system.height-200&&(ig.game.life=3,ig.game.level=1,ig.game.bulletType=0,ig.game.killedZombie=0,ig.ua.mobile?ig.game.director.jumpTo(LevelMenu_tablet):ig.game.director.jumpTo(LevelMenu_desk),
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.click)),427<=this.pointer.pos.x&&518>=this.pointer.pos.x&&this.pointer.pos.y>=ig.system.height-200&&(ig.game.continueLevel=!1,ig.game.killedZombie=0,ig.game.life=3,ig.game.level=1,ig.game.bulletType=0,ig.ua.mobile?ig.game.director.jumpTo(LevelGame_tablet):ig.game.director.jumpTo(LevelGame_desk),ig.soundHandler.playSound(ig.soundHandler.SOUNDID.click)))
}!0==ig.game.continueLevel&&(ig.system.context.save(),ig.system.context.font="40px cloudy",ig.system.context.fillStyle=
"#666666",ig.system.context.textAlign="center",b=ig.system.width/2+5,c=ig.system.height/2+150,99>ig.game.level?this.opened?ig.system.context.fillText("Wave  "+ig.game.level+" cleared",b,c):ig.system.context.fillText("Wave  "+(ig.game.level-1)+" cleared",b,c):ig.system.context.fillText("All wave cleared",b,c-370),ig.system.context.restore(),ig.system.context.save(),ig.system.context.font="40px cloudy",ig.system.context.fillStyle="#FFCC66",ig.system.context.textAlign="center",b=ig.system.width/2,c=
ig.system.height/2+145,99>ig.game.level?this.opened?ig.system.context.fillText("Wave  "+ig.game.level+" cleared",b,c):ig.system.context.fillText("Wave  "+(ig.game.level-1)+" cleared",b,c):ig.system.context.fillText("All wave cleared",b,c-370),ig.system.context.restore())
},drawPaused:function(){
this.pausedTweenComplete&&(this.play.draw(ig.system.width/2-this.play.width/2,ig.system.height/2),this.home.draw(ig.system.width-this.home.width-10,ig.system.height-110),ig.system.context.save(),ig.system.context.globalAlpha=
this.soundAlpha,ig.system.context.drawImage(this.sound.data,0,this.sound.height/2,this.sound.width,this.sound.height/2,10,ig.system.height-110,this.sound.width,this.sound.height/2),ig.system.context.restore(),ig.input.pressed("click")&&(this.pointer.pos.x>ig.system.width/2-this.play.width/2&&this.pointer.pos.x<ig.system.width/2-this.play.width/2+this.play.width&&(this.pointer.pos.y>ig.system.height/2&&this.pointer.pos.y<ig.system.height/2+this.play.height)&&(this.pausedTweenComplete=!1,ig.game.getEntitiesByType(EntityDoor2)[0].tweenOpenWhenPaused(),
this.tweenOpenWhenPaused()),this.pointer.pos.x>ig.system.width-this.home.width-10&&this.pointer.pos.y>ig.system.height-110&&(ig.game.paused&&(ig.game.paused=!ig.game.paused),ig.game.killedZombie=0,ig.game.life=3,ig.game.level=1,ig.game.bulletType=0,ig.ua.mobile?ig.game.director.jumpTo(LevelMenu_tablet):ig.game.director.jumpTo(LevelMenu_desk)),this.pointer.pos.x<10+this.sound.width&&this.pointer.pos.y>ig.system.height-110&&(!1==ig.soundHandler.muted?ig.soundHandler.mute():ig.soundHandler.unmute())))
}
});

EntityDoor2=ig.Entity.extend({
zIndex:1900,size:{
x:320,y:640
},ignorePause:!0,animSheet:new ig.AnimationSheet("media/graphics/game/props/door.png",320,640),init:function(b,c,d){
this.parent(b,c,d);
0<ig.game.getEntitiesByType(EntityDoor2).length&&this.kill();
this.mother.opened&&(this.pos.x=ig.system.width,this.tweenClose());
this.mother.closed&&!this.mother.upgradeWeapon&&(this.pos.x=ig.system.width/2,1>=ig.game.level?this.tweenOpen():this.tweenOpenInGame());
this.addAnim("idle",1,[0])
},update:function(){
this.parent()
},
tweenClose:function(){
this.tween({
pos:{
x:ig.system.width/2
}
},0.7,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Circular.EaseOut,delay:0
}).start()
},tweenOpen:function(){
this.tween({
pos:{
x:ig.system.width+150
}
},0.7,{
onComplete:function(){
this.kill()
}.bind(this),easing:ig.Tween.Easing.Circular.EaseIn,delay:0.5
}).start()
},tweenOpenInGame:function(){
this.tween({
pos:{
x:ig.system.width+150
}
},0.7,{
onComplete:function(){
this.kill()
}.bind(this),easing:ig.Tween.Easing.Circular.EaseIn,delay:1
}).start()
},
tweenOpenWhenPaused:function(){
this.tween({
pos:{
x:ig.system.width+150
}
},0.7,{
onComplete:function(){
this.kill()
}.bind(this),easing:ig.Tween.Easing.Circular.EaseIn,delay:0
}).start()
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.btn-play").requires("impact.entity","game.entities.props.digging","game.entities.props.door").defines(function(){
EntityBtnPlay=ig.Entity.extend({
zIndex:700,size:{
x:147,y:103
},type:ig.Entity.TYPE.B,bodyY:0,play:new ig.Image("media/graphics/game/buttons/btn-play.png"),init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||(ig.game.spawnEntity(EntityDoor,ig.system.width/2,ig.system.height-640,{
closed:!0
}),this.digging=ig.game.spawnEntity(EntityDigging,this.pos.x+this.size.x/
2-75-5,this.pos.y+this.size.y-25),this.timer=new ig.Timer)
},update:function(){
this.parent();
0==ig.game.getEntitiesByType(EntityPointer).length&&(this.pointer=ig.game.spawnEntity(EntityPointer,0,0));
this.timer&&1<this.timer.delta()&&(this.bodyY=ig.ua.mobile?this.bodyY<this.size.y-4?this.bodyY+4:this.size.y:this.bodyY<this.size.y-2?this.bodyY+2:this.size.y)
},clicked:function(){
!(0<ig.game.getEntitiesByType(EntityDoor).length)&&0<=this.bodyY&&0==ig.game.getEntitiesByType(EntityDoor).length&&(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.click),
ig.game.spawnEntity(EntityDoor,-500,ig.system.height-640,{
opened:!0
}))
},released:function(){

},draw:function(){
this.parent();
ig.system.context.drawImage(this.play.data,0,this.bodyY,this.size.x,this.size.y,this.pos.x,this.pos.y,this.size.x,this.size.y)
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.btn-sound").requires("impact.entity","game.entities.props.digging").defines(function(){
EntityBtnSound=ig.Entity.extend({
zIndex:700,size:{
x:103,y:103
},type:ig.Entity.TYPE.B,bodyY:0,btnAlpha:1,play:new ig.Image("media/graphics/game/buttons/btn-sound.png"),init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||(this.digging=ig.game.spawnEntity(EntityDigging,this.pos.x+this.size.x/2-75-5,this.pos.y+this.size.y-25));
this.timer=new ig.Timer
},update:function(){
this.parent();

this.timer&&1<this.timer.delta()&&(this.bodyY=ig.ua.mobile?this.bodyY<this.size.y-4?this.bodyY+4:this.size.y:this.bodyY<this.size.y-2?this.bodyY+2:this.size.y);
this.btnAlpha=!1==ig.soundHandler.muted?1:0.5
},draw:function(){
this.parent();
var b=ig.system.context;
b.save();
b.globalAlpha=this.btnAlpha;
b.drawImage(this.play.data,0,this.bodyY,this.size.x,this.size.y,this.pos.x,this.pos.y,this.size.x,this.size.y);
b.restore();
ig.global.wm||(this.pointer=ig.game.getEntitiesByType(EntityPointer)[0]);
ig.input.pressed("click")&&
this.pointer&&this.pointer.pos.x>this.pos.x&&this.pointer.pos.x<this.pos.x+this.size.x&&(this.pointer.pos.y>this.pos.y&&this.pointer.pos.y<this.pos.y+this.size.y)&&this.click()
},click:function(){
1==this.btnAlpha?ig.soundHandler.mute():0.5==this.btnAlpha&&ig.soundHandler.unmute()
},released:function(){

}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.btn-info").requires("impact.entity","game.entities.props.digging").defines(function(){
EntityBtnInfo=ig.Entity.extend({
zIndex:700,size:{
x:103,y:103
},type:ig.Entity.TYPE.B,bodyY:0,info:new ig.Image("media/graphics/game/buttons/btn-info.png"),init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||(ig.game.localStorageSupport?ig.game.storage.isSet("SD-Weapon0Amount :")?this.digging=ig.game.spawnEntity(EntityDigging,this.pos.x+this.size.x/2-75-5,this.pos.y+this.size.y-25):
this.kill():ig.game.tutorial?this.kill():this.digging=ig.game.spawnEntity(EntityDigging,this.pos.x+this.size.x/2-75-5,this.pos.y+this.size.y-25));
this.timer=new ig.Timer
},update:function(){
this.parent();
this.timer&&1<this.timer.delta()&&(this.bodyY=this.bodyY<this.size.y-6?this.bodyY+2:this.size.y-6)
},draw:function(){
this.parent();
ig.system.context.drawImage(this.info.data,0,this.bodyY,this.size.x,this.size.y,this.pos.x,this.pos.y,this.size.x,this.size.y)
},clicked:function(){
0<ig.game.getEntitiesByType(EntityDoor).length||
(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.click),ig.game.spawnEntity(EntityDoor,-500,ig.system.height-640,{
opened:!0,upgradeWeapon:!0
}))
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.btn-more-games").requires("impact.entity").defines(function(){
EntityBtnMoreGames=ig.Entity.extend({
zIndex:700,size:{
x:156,y:96
},type:ig.Entity.TYPE.B,animation:!0,animSheet:new ig.AnimationSheet("media/graphics/game/buttons/more-games.png",156,96),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
"undefined"==typeof wm&&(_SETTINGS.MoreGames.Enabled?this.checkClickableLayer(d.div_layer_name?d.div_layer_name:"more-games",_SETTINGS.MoreGames.Link,_SETTINGS.MoreGames.NewWindow):
this.kill())
},ready:function(){
this.spawnDiv()
},spawnDiv:function(){
this.canSpawnDiv||(this.canSpawnDiv=!0,_SETTINGS.MoreGames.Enabled?this.checkClickableLayer(this.divLayerName?this.divLayerName:"more-games",_SETTINGS.MoreGames.Link,!0):this.kill())
},doesClickableLayerExist:function(b){
for(k in dynamicClickableEntityDivs)if(k==b)return!0;
return!1
},checkClickableLayer:function(b,c,d){
"undefined"==typeof wm&&(this.doesClickableLayerExist(b)?(ig.game.showOverlay([b]),$("#"+b).find("[href]").attr("href",
c)):this.createClickableOutboundLayer(b,c,"media/graphics/misc/invisible.png",d))
},createClickableOutboundLayer:function(b,c,d,j){
var f=ig.$new("div");
f.id=b;
document.body.appendChild(f);
$("#"+f.id).css("float","left");
$("#"+f.id).css("position","absolute");
if(ig.ua.mobile){
var r=window.innerHeight/mobileHeight,t=window.innerWidth/mobileWidth;
$("#"+f.id).css("left",this.pos.x*t);
$("#"+f.id).css("top",this.pos.y*r);
$("#"+f.id).css("width",this.size.x*t);
$("#"+f.id).css("height",this.size.y*r)
}else r=
document.getElementById("game").offsetLeft,t=document.getElementById("game").offsetTop,$("#"+f.id).css("left",r+this.pos.x*multiplier),$("#"+f.id).css("top",t+this.pos.y*multiplier),$("#"+f.id).css("width",this.size.x*multiplier),$("#"+f.id).css("height",this.size.y*multiplier);
j?$("#"+f.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>"):$("#"+f.id).html("<a href='"+c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>");
dynamicClickableEntityDivs[b]=
{

};
dynamicClickableEntityDivs[b].width=this.size.x*multiplier;
dynamicClickableEntityDivs[b].height=this.size.y*multiplier;
dynamicClickableEntityDivs[b].entity_pos_x=this.pos.x;
dynamicClickableEntityDivs[b].entity_pos_y=this.pos.y
},update:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.props.title").requires("impact.entity").defines(function(){
EntityTitle=ig.Entity.extend({
zIndex:900,size:{
x:219,y:214
},sizeX:346,sizeY:133,bodyY:0,type:ig.Entity.TYPE.B,title:new ig.Image("media/graphics/game/props/title.png"),zombie:new ig.Image("media/graphics/game/props/title-zombie.png"),init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||this.tweenIN()
},update:function(){
this.parent()
},tweenIN:function(){
this.tween({
pos:{
y:200
}
},1.5,{
onComplete:function(){
this.tweenComplete=
!0
}.bind(this),easing:ig.Tween.Easing.Circular.EaseOut,delay:0
}).start()
},draw:function(){
this.parent();
this.title.draw(this.pos.x,this.pos.y);
this.tweenComplete&&(this.complete||(this.bodyY<this.sizeY?this.bodyY+=2:this.step1=this.complete=!0),this.step1&&(this.bodyY<this.sizeY+20?(this.pos.y-=0.2,this.bodyY+=0.5):(this.step1=!1,this.step2=!0)),this.step2&&(this.bodyY>this.sizeY?(this.pos.y+=0.2,this.bodyY-=0.5):(this.step2=!1,this.step1=!0)))
}
})
});
ig.baked=!0;

ig.module("game.levels.menu_desk").requires("impact.image","game.entities.props.rabbit-head","game.entities.props.grass1","game.entities.props.grass2","game.entities.buttons.btn-play","game.entities.buttons.btn-sound","game.entities.buttons.btn-info","game.entities.buttons.btn-more-games","game.entities.props.title").defines(function(){
LevelMenu_desk={
entities:[{
type:"EntityRabbitHead",x:416,y:104
},{
type:"EntityGrass1",x:565,y:500
},{
type:"EntityGrass2",x:0,y:380
},{
type:"EntityBtnPlay",x:250,y:476
},
{
type:"EntityBtnSound",x:16,y:12
},{
type:"EntityBtnInfo",x:528,y:8
},{
type:"EntityBtnMoreGames",x:12,y:532
},{
type:"EntityTitle",x:100,y:-250
}],layer:[{
name:"menu_desktop",width:20,height:20,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/background/background-desk.png",repeat:!1,preRender:!0,distance:"1",tilesize:32,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20],[21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40],[41,42,43,44,45,46,47,48,49,50,51,
52,53,54,55,56,57,58,59,60],[61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80],[81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100],[101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140],[141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160],[161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180],[181,182,183,184,185,
186,187,188,189,190,191,192,193,194,195,196,197,198,199,200],[201,202,203,204,205,206,207,208,209,210,211,212,213,214,215,216,217,218,219,220],[221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260],[261,262,263,264,265,266,267,268,269,270,271,272,273,274,275,276,277,278,279,280],[281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300],[301,302,303,304,305,306,307,308,
309,310,311,312,313,314,315,316,317,318,319,320],[321,322,323,324,325,326,327,328,329,330,331,332,333,334,335,336,337,338,339,340],[341,342,343,344,345,346,347,348,349,350,351,352,353,354,355,356,357,358,359,360],[361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380],[381,382,383,384,385,386,387,388,389,390,391,392,393,394,395,396,397,398,399,400]]
}]
};
LevelMenu_deskResources=[new ig.Image("media/graphics/game/background/background-desk.png")]
});
ig.baked=!0;

ig.module("game.levels.menu_tablet").requires("impact.image","game.entities.props.rabbit-head","game.entities.buttons.btn-more-games","game.entities.buttons.btn-sound","game.entities.buttons.btn-info","game.entities.props.grass1","game.entities.props.grass2","game.entities.buttons.btn-play","game.entities.props.title").defines(function(){
LevelMenu_tablet={
entities:[{
type:"EntityRabbitHead",x:282,y:110
},{
type:"EntityBtnMoreGames",x:8,y:532
},{
type:"EntityBtnSound",x:8,y:12
},{
type:"EntityBtnInfo",x:368,
y:8
},{
type:"EntityGrass1",x:412,y:492
},{
type:"EntityGrass2",x:-12,y:288
},{
type:"EntityBtnPlay",x:172,y:456
},{
type:"EntityTitle",x:20,y:-232
}],layer:[{
name:"menu_tablet",width:15,height:20,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/background/background-tablet.png",repeat:!1,preRender:!0,distance:"1",tilesize:32,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15],[16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],[31,32,33,34,35,36,37,38,39,40,41,42,43,44,45],[46,47,48,49,50,
51,52,53,54,55,56,57,58,59,60],[61,62,63,64,65,66,67,68,69,70,71,72,73,74,75],[76,77,78,79,80,81,82,83,84,85,86,87,88,89,90],[91,92,93,94,95,96,97,98,99,100,101,102,103,104,105],[106,107,108,109,110,111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135],[136,137,138,139,140,141,142,143,144,145,146,147,148,149,150],[151,152,153,154,155,156,157,158,159,160,161,162,163,164,165],[166,167,168,169,170,171,172,173,174,175,176,177,178,179,180],[181,182,183,
184,185,186,187,188,189,190,191,192,193,194,195],[196,197,198,199,200,201,202,203,204,205,206,207,208,209,210],[211,212,213,214,215,216,217,218,219,220,221,222,223,224,225],[226,227,228,229,230,231,232,233,234,235,236,237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255],[256,257,258,259,260,261,262,263,264,265,266,267,268,269,270],[271,272,273,274,275,276,277,278,279,280,281,282,283,284,285],[286,287,288,289,290,291,292,293,294,295,296,297,298,299,300]]
}]
};
LevelMenu_tabletResources=
[new ig.Image("media/graphics/game/background/background-tablet.png")]
});
ig.baked=!0;

ig.module("game.entities.common.powerups").requires("impact.entity").defines(function(){
EntityPowerups=ig.Entity.extend({
size:{
x:69,y:69
},zIndex:200,gridSize:80,type:ig.Entity.TYPE.A,checkAgainst:ig.Entity.TYPE.A,bulletType:0,itemAlpha:1,ignorePause:!0,animSheet:new ig.AnimationSheet("media/graphics/game/props/bullets.png",69,69),init:function(b,c,d){
this.parent(b,c,d);
this.control=ig.game.getEntitiesByType(EntityGameControl)[0];
this.zIndex=this.zombies.zIndex+20;
this.timer=new ig.Timer;
this.tweenUP()
},
update:function(){
this.parent();
this.control.waveRest&&(this.zIndex=this.control.zIndex-1);
!0==this.mother.mother.tutorial?(this.addAnim("idle",1,[2]),this.addAnim("waiting",0.5,[2,3]),this.addAnim("disappear",1,[3]),this.bulletType=1):this.setType();
this.checkTimer()
},tweenUP:function(){
this.tween({
pos:{
y:this.pos.y-60
}
},0.3,{
onComplete:function(){
this.tweenDOWN()
}.bind(this),easing:ig.Tween.Easing.Circular.EaseOut,delay:0
}).start()
},tweenDOWN:function(){
this.tween({
pos:{
y:this.pos.y+80
}
},0.5,{
onComplete:function(){
this.tweenCompleted=
!0
}.bind(this),easing:ig.Tween.Easing.Circular.EaseIn,delay:0
}).start()
},checkTimer:function(){
!0!=this.mother.mother.tutorial&&this.currentAnim&&(this.timer&&4<this.timer.delta()&&this.currentAnim==this.anims.idle&&(this.currentAnim=this.anims.waiting),this.timer&&7<this.timer.delta()&&(this.currentAnim=this.anims.disappear,this.itemAlpha-=0.01),this.currentAnim.alpha=this.itemAlpha,0.01>=this.itemAlpha&&this.kill(),ig.game.paused&&this.timer?this.timer.pause():this.timer.unpause())
},setType:function(){
if(!this.currentAnim)switch(this.bulletType=
Math.floor(7*Math.random()),this.bulletType){
case 1:this.addAnim("idle",1,[2]);
this.addAnim("waiting",0.5,[2,3]);
this.addAnim("disappear",1,[3]);
break;
case 2:if(ig.game.localStorageSupport){
if(0>=ig.game.storage.get("SD-Weapon2Amount :"))break
}else if(console.log("not support storage powerups"),0>=ig.game.savingVariable.Weapon2Amount)break;
this.addAnim("idle",1,[4]);
this.addAnim("waiting",0.5,[4,5]);
this.addAnim("disappear",1,[5]);
break;
case 3:if(ig.game.localStorageSupport){
if(0>=ig.game.storage.get("SD-Weapon3Amount :"))break
}else if(console.log("not support storage powerups"),
0>=ig.game.savingVariable.Weapon3Amount)break;
this.addAnim("idle",1,[6]);
this.addAnim("waiting",0.5,[6,7]);
this.addAnim("disappear",1,[7]);
break;
case 4:if(ig.game.localStorageSupport){
if(0>=ig.game.storage.get("SD-Weapon4Amount :"))break
}else if(console.log("not support storage powerups"),0>=ig.game.savingVariable.Weapon4Amount)break;
this.addAnim("idle",1,[8]);
this.addAnim("waiting",0.5,[8,9]);
this.addAnim("disappear",1,[9]);
break;
case 5:if(ig.game.localStorageSupport){
if(0>=ig.game.storage.get("SD-Weapon5Amount :"))break
}else if(console.log("not support storage powerups"),
0>=ig.game.savingVariable.Weapon5Amount)break;
this.addAnim("idle",1,[10]);
this.addAnim("waiting",0.5,[10,11]);
this.addAnim("disappear",1,[11]);
break;
case 6:if(ig.game.localStorageSupport){
if(0>=ig.game.storage.get("SD-Weapon6Amount :"))break
}else if(console.log("not support storage powerups"),0>=ig.game.savingVariable.Weapon6Amount)break;
this.addAnim("idle",1,[12]);
this.addAnim("waiting",0.5,[12,13]);
this.addAnim("disappear",1,[13]);
break;
case 0:switch(Math.floor(2*Math.random())){
case 1:this.addAnim("idle",
1,[14]),this.addAnim("waiting",0.5,[14,15]),this.addAnim("disappear",1,[15])
}
}
},check:function(b){
b instanceof EntityPowerups&&this.zIndex==b.zIndex&&this.id>b.id&&(this.zIndex-=5);
if(this.tweenCompleted&&(b instanceof EntityBullets||b instanceof EntityTennis))ig.soundHandler.playSound(ig.soundHandler.SOUNDID.reload),!0==this.mother.mother.tutorial&&(this.mother.mother.tutorialBar.startFont=0,this.mother.mother.tutorialStage+=1),0==this.bulletType?ig.game.life+=1:(this.mother.actualAmount[this.bulletType]=
this.mother.initAmount[this.bulletType],this.mother.bulletType=this.bulletType),this.mother.bullet&&(this.mother.bullet.kill(),this.mother.bullet=null),this.kill()
},draw:function(){
var b=ig.system.context;
this.currentAnim!=this.anims.disappear&&(b.save(),b.fillStyle="rgba(255,255,255,1.0)",b.fillRect(this.pos.x+5,this.pos.y,this.size.x-10,this.size.y),b.restore(),this.parent())
}
})
});
ig.baked=!0;

ig.module("game.entities.characters.pink").requires("impact.entity","game.entities.props.digging","game.entities.common.powerups").defines(function(){
EntityPink=ig.Entity.extend({
zIndex:20,size:{
x:70,y:90
},bodysize:{
x:176,y:167
},type:ig.Entity.TYPE.B,spreadSheet:0,digOutDistance:0,duration:0.3,strength:10,zombiesAlpha:1,animationSpeed:0.1,slowTimeTimer:0,collides:ig.Entity.COLLIDES.PASSIVE,checkAgainst:ig.Entity.TYPE.B,movingSpeed:5,pushDistance:0,life:6,pink:new ig.Image("media/graphics/game/characters/pink_walk.png"),
purple:new ig.Image("media/graphics/game/characters/purple_walk.png"),init:function(b,c,d){
10>ig.game.level?this.isPink=!0:this.isPurple=!0;
this.parent(b,c,d);
19<ig.game.level&&29>ig.game.level?(this.animationSpeed=0.09,this.movingSpeed+=1):29<ig.game.level&&39>ig.game.level?(this.animationSpeed=0.07,this.movingSpeed+=2):39<ig.game.level&&(this.animationSpeed=0.05,this.movingSpeed+=3);
this.digOutDistance=this.regenerate?this.bodysize.y:-this.bodysize.y;
!ig.global.wm&&!this.regenerate&&(this.digging=
ig.game.spawnEntity(EntityDigging,this.pos.x+this.bodysize.x/2-130,this.pos.y+this.bodysize.y-80,{
mother:this
}));
this.timer=new ig.Timer
},ready:function(){
this.parent()
},update:function(){
this.parent();
this.shock();
this.slowDownFunction();
this.pushedBack&&(5>this.pushDistance?this.pushDistance+=1:(this.pushedBack=!1,this.pushDistance=0),this.pos.y-=this.pushDistance);
this.mother&&!0==this.mother.tutorial&&8!=this.mother.tutorialStage&&14!=this.mother.tutorialStage&&15!=this.mother.tutorialStage?(this.movingSpeed=
0,this.animationSpeed=200):this.mother&&!0==this.mother.tutorial&&14==this.mother.tutorialStage||this.mother&&8==this.mother.tutorialStage?this.movingSpeed=0:this.slowDown?(this.animationSpeed=0.2,this.movingSpeed=2):19<ig.game.level&&29>ig.game.level?(this.animationSpeed=0.09,this.movingSpeed=6):29<ig.game.level&&39>ig.game.level?(this.animationSpeed=0.07,this.movingSpeed=7):39<ig.game.level?(this.animationSpeed=0.05,this.movingSpeed=8):(this.animationSpeed=0.1,this.movingSpeed=5);
this.zIndex=this.pos.y+
this.bodysize.y;
ig.game.sortEntitiesDeferred();
this.timer&&this.timer.delta()>this.animationSpeed&&this.digOut&&(this.spreadSheet+=1,this.timer.reset(),5<this.spreadSheet&&8>this.spreadSheet&&(this.pos.y<ig.system.height-200?(this.pos.y+=this.movingSpeed,this.pos.x+=3):(this.isPink?ig.game.spawnEntity(EntityPinkDeath,this.pos.x-this.bodysize.x/2,this.pos.y-50,{
mother:this
}):ig.game.spawnEntity(EntityPurpleDeath,this.pos.x-this.bodysize.x/2,this.pos.y-50,{
mother:this,isPurple:!0
}),this.mother&&this.mother.stage!=
this.mother.stages.LOSE&&(ig.game.spawnEntity(EntityShock,0,0),ig.game.life-=1,ig.game.crashPlay=!1,ig.game.crashSound(),ig.game.hittedSound()),this.kill())),13<this.spreadSheet&&16>this.spreadSheet&&(this.pos.y<ig.system.height-200?(this.pos.y+=this.movingSpeed,this.pos.x-=3):(this.isPink?ig.game.spawnEntity(EntityPinkDeath,this.pos.x-this.bodysize.x/2,this.pos.y-50,{
mother:this
}):ig.game.spawnEntity(EntityPurpleDeath,this.pos.x-this.bodysize.x/2,this.pos.y-50,{
mother:this,isPurple:!0
}),this.mother&&
this.mother.stage!=this.mother.stages.LOSE&&(ig.game.spawnEntity(EntityShock,0,0),ig.game.life-=1,ig.game.crashPlay=!1,ig.game.crashSound(),ig.game.hittedSound()),this.kill())),16<this.spreadSheet&&(this.spreadSheet=0));
this.timer&&0<this.timer.delta()&&!this.digOut&&(ig.ua.mobile?this.digOutDistance<this.bodysize.y-4?this.digOutDistance+=4:(this.mother&&!0==this.mother.tutorial&&5==this.mother.tutorialStage&&(this.mother.tutorialBar.startFont=0,this.mother.tutorialStage+=1),this.digOutDistance=this.bodysize.y,
this.digOut=!0):this.digOutDistance<this.bodysize.y-2?this.digOutDistance+=2:(this.mother&&!0==this.mother.tutorial&&5==this.mother.tutorialStage&&(this.mother.tutorialBar.startFont=0,this.mother.tutorialStage+=1),this.digOutDistance=this.bodysize.y,this.digOut=!0));
this.pos.y>ig.system.height&&this.kill();
if(0>=this.life){
if(this.mother&&!0==this.mother.tutorial)this.mother.tutorialBar.startFont=0,this.mother.tutorialStage+=1,ig.game.spawnEntity(EntityPinkDeath,this.pos.x-this.bodysize.x/2,this.pos.y-
50,{
mother:this
}),this.spawnpowerups||(this.spawnpowerups=Math.floor(10*Math.random()),ig.game.spawnEntity(EntityPowerups,this.pos.x-this.bodysize.x/2-34.5,this.pos.y+80,{
zombies:this,mother:ig.game.getEntitiesByType(EntityRabbit)[0]
}));
else if(ig.game.killedZombie+=1,this.mother&&(this.mother.killedZombie+=1),this.isPink?ig.game.spawnEntity(EntityPinkDeath,this.pos.x-this.bodysize.x/2,this.pos.y-50,{
mother:this
}):ig.game.spawnEntity(EntityPurpleDeath,this.pos.x-this.bodysize.x/2,this.pos.y-50,{
mother:this,
isPurple:!0
}),!this.spawnpowerups)switch(this.spawnpowerups=Math.floor(10*Math.random()),this.spawnpowerups){
case 7:case 8:case 9:ig.game.spawnEntity(EntityPowerups,this.pos.x+this.bodysize.x/2-80,this.pos.y+50,{
zombies:this,mother:ig.game.getEntitiesByType(EntityRabbit)[0]
})
}ig.game.crashPlay=!1;
ig.game.crashSound();
this.kill()
}this.hitted&&(this.mother&&!0==this.mother.tutorial&&14==this.mother.tutorialStage&&(this.mother.tutorialBar.startFont=0,this.mother.tutorialStage+=1),(this.stopShake=!1)||
this.initShock(),this.isPink?ig.game.spawnEntity(EntityPinkHit,this.pos.x-this.bodysize.x/2,this.pos.y-20,{
mother:this
}):ig.game.spawnEntity(EntityPurpleHit,this.pos.x-this.bodysize.x/2,this.pos.y-20,{
mother:this,isPurple:!0
}),this.hitted=!1)
},slowDownFunction:function(){
this.slowDown&&(this.animationSpeed=0.2,this.movingSpeed=2,this.increase?0.95>this.zombiesAlpha?this.zombiesAlpha+=0.01:(this.slowTimeTimer+=1,this.increase=!1):0.85<this.zombiesAlpha?this.zombiesAlpha-=0.01:(this.slowTimeTimer+=
1,this.increase=!0),50<this.slowTimeTimer&&(this.animationSpeed=0.1,this.movingSpeed=5,this.zombiesAlpha=1,this.slowTimeTimer=0,this.slowDown=!1))
},draw:function(){
this.parent();
if(0<this.digOutDistance+this.bodysize.y*this.spreadSheet){
var b=ig.system.context;
b.save();
b.globalAlpha=this.zombiesAlpha;
this.isPink?b.drawImage(this.pink.data,0,this.digOutDistance+this.bodysize.y*this.spreadSheet,this.pink.width,167,this.pos.x-this.bodysize.x/2+20,this.pos.y-50,this.pink.width,167):b.drawImage(this.purple.data,
0,this.digOutDistance+this.bodysize.y*this.spreadSheet,this.purple.width,167,this.pos.x-this.bodysize.x/2+20,this.pos.y-50,this.pink.width,167);
b.restore()
}
},initShock:function(){
this.shockTimer=new ig.Timer;
this.shockTimer.set(this.duration)
},resetShock:function(){
this.stopShake=!0
},shock:function(){
if(this.shockTimer&&-0.2>this.shockTimer.delta()){
var b=this.shockTimer.delta(),c=this.strength*Math.pow(-b/this.duration,2);
0.5<c&&(this.pos.x+=Math.random().map(0,1,-c,c),this.pos.y-=0.5)
}-0.4<b&&(this.resetShock(),
this.pos.x=this.pos.x,this.pos.y=this.pos.y)
},check:function(b){
if((b instanceof EntityPink||b instanceof EntityGreen||b instanceof EntityBoss)&&this.zIndex==b.zIndex&&this.id>b.id)this.zIndex-=5
}
});
EntityPinkHit=ig.Entity.extend({
zIndex:20,size:{
x:201,y:135
},animSheet:new ig.AnimationSheet("media/graphics/game/characters/pink_hit.png",201,135),purple:new ig.AnimationSheet("media/graphics/game/characters/purple_hit.png",201,135),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("hit",0.05,[0,1,
2,3,4,5,6,7]);
this.currentAnim=this.anims.hit.rewind();
this.zIndex=this.mother.zIndex+10
},update:function(){
this.parent();
this.currentAnim.loopCount&&this.kill()
}
});
EntityPurpleHit=ig.Entity.extend({
zIndex:20,size:{
x:201,y:135
},animSheet:new ig.AnimationSheet("media/graphics/game/characters/purple_hit.png",201,135),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("hit",0.05,[0,1,2,3,4,5,6,7]);
this.currentAnim=this.anims.hit.rewind();
this.zIndex=this.mother.zIndex+10
},update:function(){
this.parent();

this.currentAnim.loopCount&&this.kill()
}
});
EntityPinkDeath=ig.Entity.extend({
zIndex:20,size:{
x:219,y:208
},animSheet:new ig.AnimationSheet("media/graphics/game/characters/pink_death.png",219,208),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("hit",0.05,[3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24]);
this.addAnim("idle",0.1,[24]);
this.currentAnim=this.anims.hit.rewind();
this.zIndex=this.mother.zIndex
},update:function(){
this.parent();
this.currentAnim.loopCount&&(this.currentAnim=
this.anims.idle);
this.currentAnim==this.anims.idle&&(0.05<this.currentAnim.alpha?this.currentAnim.alpha-=0.05:this.kill())
}
});
EntityPurpleDeath=ig.Entity.extend({
zIndex:20,size:{
x:219,y:208
},animSheet:new ig.AnimationSheet("media/graphics/game/characters/purple_death.png",219,208),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("hit",0.05,[3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24]);
this.addAnim("idle",0.1,[24]);
this.addAnim("recover",0.05,[24,23,22,21,20,19,18,17,16,15,14,13,
12,11,10,9,8,7,6,5,4,3]);
this.currentAnim=this.anims.hit.rewind();
this.zIndex=this.mother.zIndex
},update:function(){
this.parent();
this.currentAnim==this.anims.hit&&this.currentAnim.loopCount&&(this.currentAnim=this.anims.idle);
this.currentAnim==this.anims.recover&&this.currentAnim.loopCount&&(this.kill(),ig.game.spawnEntity(EntityPink,this.pos.x+88,this.pos.y+50,{
regenerate:!0,life:6,mother:ig.game.getEntitiesByType(EntityGameControl)[0]
}));
this.currentAnim==this.anims.idle&&(this.mother.regenerate?
0.05<this.currentAnim.alpha?this.currentAnim.alpha-=0.05:this.kill():this.currentAnim=this.anims.recover.rewind())
}
})
});
ig.baked=!0;

ig.module("game.entities.characters.green").requires("impact.entity","game.entities.props.digging").defines(function(){
EntityGreen=ig.Entity.extend({
zIndex:20,size:{
x:70,y:90
},bodysize:{
x:184,y:167
},type:ig.Entity.TYPE.B,spreadSheet:0,digOutDistance:0,duration:0.3,strength:10,zombiesAlpha:1,animationSpeed:0.05,slowTimeTimer:0,collides:ig.Entity.COLLIDES.PASSIVE,checkAgainst:ig.Entity.TYPE.B,movingSpeed:8,life:4,green:new ig.Image("media/graphics/game/characters/green_walk.png"),init:function(b,c,
d){
this.parent(b,c,d);
this.digOutDistance=-this.bodysize.y;
ig.global.wm||(this.digging=ig.game.spawnEntity(EntityDigging,this.pos.x+this.bodysize.x/2-130,this.pos.y+this.bodysize.y-75,{
mother:this
}));
this.timer=new ig.Timer
},update:function(){
this.parent();
this.shock();
this.slowDownFunction();
this.zIndex=this.pos.y+this.bodysize.y;
ig.game.sortEntitiesDeferred();
this.timer&&this.timer.delta()>this.animationSpeed&&this.digOut&&(this.spreadSheet+=1,this.timer.reset(),5<this.spreadSheet&&8>this.spreadSheet&&
(this.pos.y<ig.system.height-200?(this.pos.y+=this.movingSpeed,this.pos.x+=3):(ig.game.spawnEntity(EntityGreenDeath,this.pos.x-this.bodysize.x/2,this.pos.y-50,{
mother:this
}),this.mother.stage!=this.mother.stages.LOSE&&ig.game.spawnEntity(EntityShock,0,0),this.mother&&this.mother.stage!=this.mother.stages.LOSE&&(ig.game.life-=1,ig.game.crashPlay=!1,ig.game.crashSound(),ig.game.hittedSound()),this.kill())),13<this.spreadSheet&&16>this.spreadSheet&&(this.pos.y<ig.system.height-200?(this.pos.y+=this.movingSpeed,
this.pos.x-=3):(ig.game.spawnEntity(EntityGreenDeath,this.pos.x-this.bodysize.x/2,this.pos.y-50,{
mother:this
}),this.mother.stage!=this.mother.stages.LOSE&&ig.game.spawnEntity(EntityShock,0,0),ig.game.life-=1,ig.game.crashPlay=!1,ig.game.crashSound(),this.kill())),16<this.spreadSheet&&(this.spreadSheet=0));
this.timer&&0<this.timer.delta()&&!this.digOut&&(ig.ua.mobile?this.digOutDistance<this.bodysize.y-4?this.digOutDistance+=4:(this.digOutDistance=this.bodysize.y,this.digOut=!0):this.digOutDistance<
this.bodysize.y-2?this.digOutDistance+=2:(this.digOutDistance=this.bodysize.y,this.digOut=!0));
this.pos.y>ig.system.height&&this.kill();
if(0>=this.life){
ig.game.spawnEntity(EntityGreenDeath,this.pos.x-this.bodysize.x/2,this.pos.y-50,{
mother:this
});
ig.game.killedZombie+=1;
this.mother.killedZombie+=1;
if(!this.spawnpowerups)switch(this.spawnpowerups=Math.floor(10*Math.random()),this.spawnpowerups){
case 7:case 8:case 9:ig.game.spawnEntity(EntityPowerups,this.pos.x+this.bodysize.x/2-80,this.pos.y+50,{
zombies:this,
mother:ig.game.getEntitiesByType(EntityRabbit)[0]
})
}ig.game.crashPlay=!1;
ig.game.crashSound();
this.kill()
}this.hitted&&((this.stopShake=!1)||this.initShock(),ig.game.spawnEntity(EntityGreenHit,this.pos.x-this.bodysize.x/2,this.pos.y-20,{
mother:this
}),this.hitted=!1)
},slowDownFunction:function(){
this.slowDown&&(this.animationSpeed=0.2,this.movingSpeed=2,this.increase?0.95>this.zombiesAlpha?this.zombiesAlpha+=0.01:(this.slowTimeTimer+=1,this.increase=!1):0.85<this.zombiesAlpha?this.zombiesAlpha-=0.01:
(this.slowTimeTimer+=1,this.increase=!0),50<this.slowTimeTimer&&(this.animationSpeed=0.05,this.movingSpeed=5,this.zombiesAlpha=1,this.slowTimeTimer=0,this.slowDown=!1))
},draw:function(){
this.parent();
var b=ig.system.context;
b.save();
b.globalAlpha=this.zombiesAlpha;
0<this.digOutDistance+this.bodysize.y*this.spreadSheet&&(b.drawImage(this.green.data,0,this.digOutDistance+this.bodysize.y*this.spreadSheet,184,167,this.pos.x-this.bodysize.x/2+25,this.pos.y-50,184,167),b.restore())
},initShock:function(){
this.shockTimer=
new ig.Timer;
this.shockTimer.set(this.duration)
},resetShock:function(){
this.stopShake=!0
},shock:function(){
if(this.shockTimer&&-0.2>this.shockTimer.delta()){
var b=this.shockTimer.delta(),c=this.strength*Math.pow(-b/this.duration,2);
0.5<c&&(this.pos.x+=Math.random().map(0,1,-c,c),this.pos.y-=0.5)
}-0.4<b&&(this.resetShock(),this.pos.x=this.pos.x,this.pos.y=this.pos.y)
},check:function(b){
if((b instanceof EntityPink||b instanceof EntityGreen||b instanceof EntityBoss)&&this.zIndex==b.zIndex&&this.id>b.id)this.zIndex-=
5
}
});
EntityGreenHit=ig.Entity.extend({
zIndex:20,size:{
x:201,y:135
},animSheet:new ig.AnimationSheet("media/graphics/game/characters/green_hit.png",201,135),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("hit",0.05,[0,1,2,3,4,5,6,7]);
this.currentAnim=this.anims.hit.rewind();
this.zIndex=this.mother.zIndex+10
},update:function(){
this.parent();
this.currentAnim.loopCount&&this.kill()
}
});
EntityGreenDeath=ig.Entity.extend({
zIndex:20,size:{
x:225,y:208
},animSheet:new ig.AnimationSheet("media/graphics/game/characters/green_death.png",
225,208),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("hit",0.05,[3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24]);
this.addAnim("idle",0.1,[24]);
this.currentAnim=this.anims.hit.rewind();
this.zIndex=this.mother.zIndex
},update:function(){
this.parent();
this.currentAnim.loopCount&&(this.currentAnim=this.anims.idle);
this.currentAnim==this.anims.idle&&(0.05<this.currentAnim.alpha?this.currentAnim.alpha-=0.05:this.kill())
}
})
});
ig.baked=!0;

ig.module("game.entities.props.fireworks").requires("impact.entity").defines(function(){
EntityFireworks=ig.Entity.extend({
type:ig.Entity.TYPE.A,checkAgainst:ig.Entity.TYPE.B,zIndex:0,size:{
x:50,y:50
},offset:{
x:10,y:10
},animSheet:new ig.AnimationSheet("media/graphics/game/props/explode.png",64,64),init:function(b,c,d){
this.parent(b,c,d);
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.explore);
this.addAnim("idle",0.04,[12,13,14,15,8,9,10,11,4,5,6,7,0,0,1,1,2,2,3,3]);
this.currentAnim.angle=5*Math.random();

this.setScale(6,6);
this.zIndex=this.mother.zIndex
},update:function(){
this.parent();
this.currentAnim.loopCount&&this.kill()
},check:function(b){
if(b instanceof EntityPink||b instanceof EntityGreen){
if(10<this.currentAnim.frame||!b.digOut)return;
b.life-=this.mother.mother.bulletDamageTaken[this.mother.bulletNumber];
b.hitted=!0
}b instanceof EntityBoss&&!(10<this.currentAnim.frame)&&!this.hitted&&(b.life-=20,this.hitted=b.hitted=!0)
}
})
});
ig.baked=!0;

ig.module("game.entities.props.carrot-explore").requires("impact.entity").defines(function(){
EntityCarrotExplore=ig.Entity.extend({
zIndex:0,size:{
x:215,y:72
},offset:{
x:65,y:70
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/game/props/carrot_explore.png",215,72),init:function(b,c,d){
this.parent(b,c,d);
this.zIndex=this.mother.zIndex;
this.addAnim("idle",0.05,[0,1,2,3,4])
},update:function(){
this.parent();
this.currentAnim.loopCount&&this.kill()
}
})
});
ig.baked=!0;

ig.module("game.entities.props.banana-explore").requires("impact.entity").defines(function(){
EntityBananaExplore=ig.Entity.extend({
zIndex:0,size:{
x:185,y:83
},offset:{
x:70,y:70
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/game/props/banana_explore.png",185,83),init:function(b,c,d){
this.parent(b,c,d);
this.zIndex=this.mother.zIndex;
this.addAnim("idle",0.05,[0,1,2,3,4])
},update:function(){
this.parent();
this.currentAnim.loopCount&&this.kill()
}
})
});
ig.baked=!0;

ig.module("game.entities.props.tennis-explore").requires("impact.entity").defines(function(){
EntityTennisExplore=ig.Entity.extend({
zIndex:0,size:{
x:168,y:74
},offset:{
x:65,y:70
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/game/props/tennis_explore.png",168,74),init:function(b,c,d){
this.parent(b,c,d);
this.zIndex=this.mother.zIndex;
this.addAnim("idle",0.05,[0,1,2,3,4])
},update:function(){
this.parent();
this.currentAnim.loopCount&&this.kill()
}
})
});
ig.baked=!0;

ig.module("game.entities.props.baseball-explore").requires("impact.entity").defines(function(){
EntityBaseballExplore=ig.Entity.extend({
zIndex:0,size:{
x:185,y:86
},offset:{
x:70,y:70
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/game/props/baseball_explore.png",185,86),init:function(b,c,d){
this.parent(b,c,d);
this.zIndex=this.mother.zIndex;
this.addAnim("idle",0.05,[0,1,2,3,4])
},update:function(){
this.parent();
this.currentAnim.loopCount&&this.kill()
}
})
});
ig.baked=!0;

ig.module("game.entities.characters.bullets").requires("impact.entity","game.entities.props.fireworks","game.entities.props.carrot-explore","game.entities.props.banana-explore","game.entities.props.tennis-explore","game.entities.props.baseball-explore").defines(function(){
EntityBullets=ig.Entity.extend({
zIndex:10,size:{
x:15,y:15
},type:ig.Entity.TYPE.A,checkAgainst:ig.Entity.TYPE.B,gunPoint:30,bulletSizeX:41,bulletSizeY:86,bounciness:5,maxVel:{
x:1E3,y:1E3
},x1:0,x2:54,x3:567,x4:640,y1:0,y2:96,y3:186,
y4:274,y5:361,y6:447,y7:535,y8:640,bulletType:[{
animSheet:new ig.AnimationSheet("media/graphics/game/props/carrot.png",41,86),neededAmmo:1
},{
animSheet:new ig.AnimationSheet("media/graphics/game/props/banana.png",41,86),neededAmmo:1
},{
animSheet:new ig.AnimationSheet("media/graphics/game/props/tennis-ball.png",41,86),neededAmmo:1
},{
animSheet:new ig.AnimationSheet("media/graphics/game/props/dart.png",41,86),neededAmmo:1
},{
animSheet:new ig.AnimationSheet("media/graphics/game/props/plunger.png",41,86),
neededAmmo:20
},{
animSheet:new ig.AnimationSheet("media/graphics/game/props/baseball.png",41,86),neededAmmo:10
},{
animSheet:new ig.AnimationSheet("media/graphics/game/props/rocket.png",41,86),neededAmmo:100
}],init:function(b,c,d){
this.parent(b,c,d);
this.animSheet=this.bulletType[this.mother.bulletType].animSheet;
this.neededAmmo=this.bulletType[this.mother.bulletType].neededAmmo;
this.addAnim("empty",0,[0]);
this.addAnim("idle",1,[0]);
this.offset.x=this.bulletSizeX/2-this.size.x/2;
this.offset.y=this.bulletSizeY/
2-this.size.y/2;
this.zIndex=this.mother.zIndex-10;
ig.game.sortEntitiesDeferred()
},update:function(){
this.parent();
ig.game.paused?this.shooting&&this.shooting.pause():this.shooting&&!0==this.shooting.paused&&this.shooting.resume();
0>this.pos.y&&this.kill();
if(this.pos.y<ig.system.height-200||this.pos.x<ig.system.width/2-94||this.pos.x>ig.system.width/2+79)this.currentAnim=this.anims.idle,this.currentAnim.angle=this.setShotPoint
},shoot:function(b,c,d){
this.mother.bullet=null;
this.vel.x=1E3*Math.cos(d);

this.vel.y=1E3*Math.sin(d)
},shootRocket:function(){
this.mother.bullet=null;
this.shooting=this.tween({
pos:{
x:this.X,y:this.Y
}
},(800-this.mother.pointer.pos.y)/10/this.mother.bulletSpeed,{
onComplete:function(){
ig.game.spawnEntity(EntityFireworks,this.pos.x-30,this.pos.y-30,{
mother:this
});
this.kill()
}.bind(this),easing:ig.Tween.Easing.Linear.EaseNone,delay:0
});
this.shooting.start()
},check:function(b){
if(b instanceof EntityPink||b instanceof EntityGreen){
if(!b.digOut)return;
this.fired&&(6==this.bulletNumber?
ig.game.spawnEntity(EntityFireworks,this.pos.x-30,this.pos.y-30,{
mother:this
}):(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.hitted),b.life-=this.mother.bulletDamageTaken[this.bulletNumber],b.hitted=!0),0==this.bulletNumber&&ig.game.spawnEntity(EntityCarrotExplore,this.pos.x,this.pos.y,{
mother:this
}),1==this.bulletNumber&&ig.game.spawnEntity(EntityBananaExplore,this.pos.x,this.pos.y,{
mother:this
}),2==this.bulletNumber&&ig.game.spawnEntity(EntityTennisExplore,this.pos.x,this.pos.y,{
mother:this
}),
3==this.bulletNumber&&ig.game.spawnEntity(EntityBaseballExplore,this.pos.x,this.pos.y,{
mother:this
}),4==this.bulletNumber&&ig.game.spawnEntity(EntityBaseballExplore,this.pos.x,this.pos.y,{
mother:this
}),5==this.bulletNumber&&ig.game.spawnEntity(EntityFireworks,this.pos.x-30,this.pos.y-30,{
mother:this
}),1==this.bulletNumber&&(b.slowDown=!0),2==this.bulletNumber&&(b.pushedBack=!0),4!=this.bulletNumber&&this.kill())
}b instanceof EntityBoss&&b.digOut&&this.fired&&(0==this.bulletNumber&&ig.game.spawnEntity(EntityCarrotExplore,
this.pos.x,this.pos.y,{
mother:this
}),1==this.bulletNumber&&ig.game.spawnEntity(EntityBananaExplore,this.pos.x,this.pos.y,{
mother:this
}),2==this.bulletNumber&&ig.game.spawnEntity(EntityTennisExplore,this.pos.x,this.pos.y,{
mother:this
}),5==this.bulletNumber&&ig.game.spawnEntity(EntityBaseballExplore,this.pos.x,this.pos.y,{
mother:this
}),6==this.bulletNumber&&ig.game.spawnEntity(EntityFireworks,this.pos.x-30,this.pos.y-30,{
mother:this
}),5==this.bulletNumber&&(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.hitted),
b.life-=this.mother.bulletDamageTaken[this.bulletNumber]+3,b.hitted=!0),4==this.bulletNumber?(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.hitted),b.life-=this.mother.bulletDamageTaken[this.bulletNumber]-4):(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.hitted),b.life-=this.mother.bulletDamageTaken[this.bulletNumber]),b.hitted=!0,this.kill())
},draw:function(){
this.parent();
var b=ig.system.context;
this.mother.pointer.pos.y<ig.system.height-100&&(this.setTargetX=this.mother.pointer.pos.x+20-
ig.system.width/2-12.5,this.setTargetY=this.mother.pointer.pos.y+10-(ig.system.height-80));
var c=Math.atan2(this.setTargetY,this.setTargetX);
b.save();
this.fired||(this.setShotPoint=c+Math.PI/2);
this.currentAnim.angle=this.setShotPoint;
var b=this.mother.pointer.pos.x,d=this.mother.pointer.pos.y;
this.filling=this.bulletNumber==this.mother.bulletType&&this.mother.actualAmount[this.bulletNumber]<this.neededAmmo?!0:!1;
ig.input.state("click")&&!this.mother.mother.waveRest&&!this.fired&&this.mother.pointer.pos.y<
ig.system.height-100&&!this.mother.mother.lose&&0>=ig.game.getEntitiesByType(EntityDoor).length&&!(this.mother.pointer.pos.y>ig.system.height-140&&this.mother.pointer.pos.x>this.mother.pos.x-40&&this.mother.pointer.pos.x<this.mother.pos.x+this.mother.size.x+40)&&!(!0==this.mother.mother.tutorial&&8!=this.mother.mother.tutorialStage&&11!=this.mother.mother.tutorialStage&&14!=this.mother.mother.tutorialStage)&&(this.mother.shootingTime&&this.mother.shootingTime.delta()>this.mother.bulletShootingTime[this.bulletNumber]/
10&&0<this.mother.actualAmount[this.bulletNumber])&&(this.X=this.mother.pointer.pos.x,this.Y=this.mother.pointer.pos.y,ig.soundHandler.playSound(ig.soundHandler.SOUNDID.gun),4!=this.mother.bulletType&&6!=this.mother.bulletType&&5!=this.mother.bulletType?(this.mother.recoil=5,this.shoot(b,d,c),0!=this.bulletNumber&&(this.mother.actualAmount[this.mother.bulletType]-=1),this.fired=this.mother.SHOOT=!0):4==this.mother.bulletType?(this.shoot(b,d,c),this.mother.recoil=5,this.mother.SHOOT=!0,this.mother.actualAmount[this.bulletNumber]-=
10,this.fired=!0):5==this.bulletNumber?(this.shoot(b,d,c),this.mother.recoil=5,this.mother.SHOOT=!0,this.mother.actualAmount[this.bulletNumber]-=5,this.fired=!0):6==this.bulletNumber&&(this.shootRocket(),this.mother.recoil=10,this.mother.SHOOT=!0,this.mother.actualAmount[this.bulletNumber]-=50,this.fired=!0),this.mother.shootingTime.reset())
}
})
});
ig.baked=!0;

ig.module("game.entities.characters.tennis").requires("impact.entity","game.entities.props.fireworks","game.entities.props.carrot-explore","game.entities.props.banana-explore","game.entities.props.tennis-explore","game.entities.props.baseball-explore","game.entities.props.tennis-explore").defines(function(){
EntityTennis=ig.Entity.extend({
zIndex:10,size:{
x:15,y:15
},type:ig.Entity.TYPE.A,checkAgainst:ig.Entity.TYPE.B,collides:ig.Entity.COLLIDES.ACTIVE,gunPoint:30,bulletSizeX:41,bulletSizeY:86,life:4,
bounciness:5,maxVel:{
x:1200,y:1200
},x1:0,x2:54,x3:567,x4:640,y1:0,y2:96,y3:186,y4:274,y5:361,y6:447,y7:535,y8:640,animSheet:new ig.AnimationSheet("media/graphics/game/props/tennis-ball.png",41,86),neededAmmo:1,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("empty",0,[0]);
this.addAnim("idle",1,[0]);
this.offset.x=this.bulletSizeX/2-this.size.x/2;
this.offset.y=this.bulletSizeY/2-this.size.y/2;
this.zIndex=this.mother.zIndex-10;
ig.game.sortEntitiesDeferred()
},update:function(){
this.parent();
(0>this.pos.y||
0>this.pos.x||this.pos.x>ig.system.width||this.pos.y>ig.game.height)&&this.kill();
if(this.pos.y<ig.system.height-200||this.pos.x<ig.system.width/2-94||this.pos.x>ig.system.width/2+79)this.spawnNew||(this.mother.bullet=null,this.spawnNew=!0),this.currentAnim=this.anims.idle,this.currentAnim.angle=1==this.bulletNumber?this.currentAnim.angle+0.2:this.setShotPoint;
0>=this.life&&(this.kill(),ig.game.spawnEntity(EntityTennisExplore,this.pos.x,this.pos.y,{
mother:this
}))
},shoot:function(b,c,d){
this.vel.x=
1200*Math.cos(d);
this.vel.y=1200*Math.sin(d)
},collideWith:function(b){
this.parent();
if(b instanceof EntityPink||b instanceof EntityGreen)ig.soundHandler.playSound(ig.soundHandler.SOUNDID.bounce),b.life-=this.mother.bulletDamageTaken[this.bulletNumber],b.hitted=!0,b.vel.y=0,b.vel.x=0,this.life-=1;
b instanceof EntityBoss&&(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.bounce),b.life-=this.mother.bulletDamageTaken[this.bulletNumber],b.hitted=!0,b.vel.y=0,b.vel.x=0,this.life-=1)
},draw:function(){
this.parent();

var b=ig.system.context;
this.mother.pointer.pos.y<ig.system.height-100&&(this.setTargetX=this.mother.pointer.pos.x+20-ig.system.width/2-12.5,this.setTargetY=this.mother.pointer.pos.y+10-(ig.system.height-80));
var c=Math.atan2(this.setTargetY,this.setTargetX);
b.save();
this.fired||(this.setShotPoint=c+Math.PI/2);
this.animSheet&&1==this.bulletNumber?this.currentAnim.angle+=0.2:this.animSheet&&(this.currentAnim.angle=this.setShotPoint);
var b=this.mother.pointer.pos.x,d=this.mother.pointer.pos.y;
this.filling=
this.bulletNumber==this.mother.bulletType&&this.mother.actualAmount[this.bulletNumber]<this.neededAmmo?!0:!1;
ig.input.state("click")&&!this.mother.mother.waveRest&&!this.fired&&this.mother.pointer.pos.y<ig.system.height-100&&!this.mother.mother.lose&&0>=ig.game.getEntitiesByType(EntityDoor).length&&!this.fired&&!(this.mother.pointer.pos.y>ig.system.height-140&&this.mother.pointer.pos.x>this.mother.pos.x-40&&this.mother.pointer.pos.x<this.mother.pos.x+this.mother.size.x+40)&&!(!0==this.mother.mother.tutorial&&
8!=this.mother.mother.tutorialStage&&11!=this.mother.mother.tutorialStage&&14!=this.mother.mother.tutorialStage)&&(this.mother.shootingTime&&this.mother.shootingTime.delta()>this.mother.bulletShootingTime[this.bulletNumber]/10&&0<this.mother.actualAmount[this.bulletNumber])&&(this.X=this.mother.pointer.pos.x,this.Y=this.mother.pointer.pos.y,ig.soundHandler.playSound(ig.soundHandler.SOUNDID.gun),this.mother.recoil=5,this.shoot(b,d,c),this.mother.actualAmount[this.mother.bulletType]-=1,this.fired=this.mother.SHOOT=
!0,this.mother.shootingTime.reset())
}
})
});
ig.baked=!0;

ig.module("game.entities.characters.rabbit").requires("impact.entity","game.entities.characters.bullets","plugins.shock","game.entities.characters.tennis").defines(function(){
EntityRabbit=ig.Entity.extend({
size:{
x:113.5,y:150
},type:ig.Entity.TYPE.A,facingX:0,facingY:0,bodyY:150,bulletType:0,bulletSpeed:1E3,bulletDamage:1,bulletTime:10,bulletAmount:10,recoil:0,arraySpacePlus:0,pushDistance:[],effectDistance:0,gunEffect:0,rabbit:new ig.Image("media/graphics/game/characters/rabbit.png"),gun:new ig.Image("media/graphics/game/props/gun.png"),
defense:new ig.Image("media/graphics/game/props/defense.png"),carrot:new ig.Image("media/graphics/game/props/carrot.png"),banana:new ig.Image("media/graphics/game/props/banana.png"),baseball:new ig.Image("media/graphics/game/props/baseball.png"),dart:new ig.Image("media/graphics/game/props/dart.png"),plunger:new ig.Image("media/graphics/game/props/plunger.png"),rocket:new ig.Image("media/graphics/game/props/rocket.png"),tennisball:new ig.Image("media/graphics/game/props/tennis-ball.png"),weapons:new ig.Image("media/graphics/game/props/bullets.png"),
effect:new ig.Image("media/graphics/game/props/gun_effect.png"),levelBar:new ig.Image("media/graphics/game/props/level-bar.png"),heart:new ig.Image("media/graphics/game/props/heart.png"),init:function(b,c,d){
this.parent(b,c,d);
this.bulletType=ig.game.bulletType;
this.zIndex=this.pos.y+10*this.size.x;
0==ig.game.getEntitiesByType(EntityPointer).length&&(this.pointer=ig.game.spawnEntity(EntityPointer,-100,0));
this.shootingTime=new ig.Timer;
this.bulletGenerateTime=new ig.Timer;
this.effectTimer=new ig.Timer;

this.initiateBulletAmount();
this.initButtonSize=this.weapons.width;
ig.game.localStorageSupport&&(ig.game.storage.isSet("SD-RabbitPoints :")||ig.game.storage.set("SD-RabbitPoints :",500))
},update:function(){
this.parent();
this.setBulletSpeed();
this.setBulletDamage();
this.checkLife();
ig.input.pressed("click")&&this.pointer.update();
this.bullet||(this.bullet=ig.game.spawnEntity(EntityBullets,this.pos.x+this.size.x/2-8,this.pos.y+50,{
mother:this,bulletNumber:this.bulletType
}));
this.bulletMovingSpeed();

this.checkBulletAmount()
},checkLife:function(){
0>=ig.game.life&&(ig.game.life=0,this.mother.stage=this.mother.stages.LOSE)
},checkBulletAmount:function(){
0>=this.actualAmount[this.bulletType]&&(this.bullet&&(this.bullet.kill(),this.bullet=null),this.actualAmount[this.bulletType]=this.initAmount[this.bulletType],this.bulletType=0)
},bulletMovingSpeed:function(){
this.bulletSpeed=6==this.bulletType?150:1E3
},setBulletSpeed:function(){
this.bulletShootingTime=[];
this.bulletShootingTime[this.bulletType]=[];

ig.game.localStorageSupport?(ig.game.storage.isSet("SD-RabbitWeapon0-speed :")?this.bulletShootingTime[0]=ig.game.storage.getInt("SD-RabbitWeapon0-speed :"):(ig.game.storage.set("SD-RabbitWeapon0-speed :",this.bulletTime),this.bulletShootingTime[0]=this.bulletTime),ig.game.storage.isSet("SD-RabbitWeapon1-speed :")?this.bulletShootingTime[1]=ig.game.storage.getInt("SD-RabbitWeapon1-speed :"):(ig.game.storage.set("SD-RabbitWeapon1-speed :",5),this.bulletShootingTime[1]=this.bulletTime),ig.game.storage.isSet("SD-RabbitWeapon2-speed :")?
this.bulletShootingTime[2]=ig.game.storage.getInt("SD-RabbitWeapon2-speed :"):(ig.game.storage.set("SD-RabbitWeapon2-speed :",8),this.bulletShootingTime[2]=this.bulletTime),ig.game.storage.isSet("SD-RabbitWeapon3-speed :")?this.bulletShootingTime[3]=ig.game.storage.getInt("SD-RabbitWeapon3-speed :"):(ig.game.storage.set("SD-RabbitWeapon3-speed :",2.5),this.bulletShootingTime[3]=this.bulletTime),ig.game.storage.isSet("SD-RabbitWeapon4-speed :")?this.bulletShootingTime[4]=ig.game.storage.getInt("SD-RabbitWeapon4-speed :"):
(ig.game.storage.set("SD-RabbitWeapon4-speed :",this.bulletTime-3),this.bulletShootingTime[4]=this.bulletTime),ig.game.storage.isSet("SD-RabbitWeapon5-speed :")?this.bulletShootingTime[5]=ig.game.storage.getInt("SD-RabbitWeapon5-speed :"):(ig.game.storage.set("SD-RabbitWeapon5-speed :",4),this.bulletShootingTime[5]=this.bulletTime),ig.game.storage.isSet("SD-RabbitWeapon6-speed :")?this.bulletShootingTime[6]=ig.game.storage.getInt("SD-RabbitWeapon6-speed :"):(ig.game.storage.set("SD-RabbitWeapon6-speed :",
this.bulletTime),this.bulletShootingTime[6]=this.bulletTime)):(console.log("setting weapon speed information"),this.bulletShootingTime[0]=ig.game.savingVariable["RabbitWeapon0-speed"],this.bulletShootingTime[1]=ig.game.savingVariable["RabbitWeapon1-speed"],this.bulletShootingTime[2]=ig.game.savingVariable["RabbitWeapon2-speed"],this.bulletShootingTime[3]=ig.game.savingVariable["RabbitWeapon3-speed"],this.bulletShootingTime[4]=ig.game.savingVariable["RabbitWeapon4-speed"],this.bulletShootingTime[5]=
ig.game.savingVariable["RabbitWeapon5-speed"],this.bulletShootingTime[6]=ig.game.savingVariable["RabbitWeapon6-speed"])
},setBulletDamage:function(){
this.bulletDamageTaken=[];
this.bulletDamageTaken[this.bulletType]=[];
ig.game.localStorageSupport?(ig.game.storage.isSet("SD-RabbitWeapon0-damage :")?this.bulletDamageTaken[0]=ig.game.storage.getInt("SD-RabbitWeapon0-damage :"):ig.game.storage.set("SD-RabbitWeapon0-damage :",this.bulletDamage+1),ig.game.storage.isSet("SD-RabbitWeapon1-damage :")?this.bulletDamageTaken[1]=
ig.game.storage.getInt("SD-RabbitWeapon1-damage :"):ig.game.storage.set("SD-RabbitWeapon1-damage :",this.bulletDamage),ig.game.storage.isSet("SD-RabbitWeapon2-damage :")?this.bulletDamageTaken[2]=ig.game.storage.getInt("SD-RabbitWeapon2-damage :"):ig.game.storage.set("SD-RabbitWeapon2-damage :",this.bulletDamage),ig.game.storage.isSet("SD-RabbitWeapon3-damage :")?this.bulletDamageTaken[3]=ig.game.storage.getInt("SD-RabbitWeapon3-damage :"):ig.game.storage.set("SD-RabbitWeapon3-damage :",this.bulletDamage),
ig.game.storage.isSet("SD-RabbitWeapon4-damage :")?this.bulletDamageTaken[4]=ig.game.storage.getInt("SD-RabbitWeapon4-damage :"):ig.game.storage.set("SD-RabbitWeapon4-damage :",this.bulletDamage+3),ig.game.storage.isSet("SD-RabbitWeapon5-damage :")?this.bulletDamageTaken[5]=ig.game.storage.getInt("SD-RabbitWeapon5-damage :"):ig.game.storage.set("SD-RabbitWeapon5-damage :",10*this.bulletDamage),ig.game.storage.isSet("SD-RabbitWeapon6-damage :")?this.bulletDamageTaken[6]=ig.game.storage.getInt("SD-RabbitWeapon6-damage :"):
ig.game.storage.set("SD-RabbitWeapon6-damage :",10*this.bulletDamage)):(console.log("setting weapon damage information"),this.bulletDamageTaken[0]=ig.game.savingVariable["RabbitWeapon0-damage"],this.bulletDamageTaken[1]=ig.game.savingVariable["RabbitWeapon1-damage"],this.bulletDamageTaken[2]=ig.game.savingVariable["RabbitWeapon2-damage"],this.bulletDamageTaken[3]=ig.game.savingVariable["RabbitWeapon3-damage"],this.bulletDamageTaken[4]=ig.game.savingVariable["RabbitWeapon4-damage"],this.bulletDamageTaken[5]=
ig.game.savingVariable["RabbitWeapon5-damage"],this.bulletDamageTaken[6]=ig.game.savingVariable["RabbitWeapon6-damage"])
},draw:function(){
this.parent();
this.drawRabbit();
var b=ig.system.context;
b.save();
b.globalAlpha=0.2;
b.fillStyle="rgba(255,255,255,1.0)";
b.fillRect(ig.system.width-this.weapons.width+5,ig.system.height-this.weapons.height/8-7,59,63);
b.drawImage(this.weapons.data,0,0+this.bulletType*this.weapons.height/8,this.weapons.width/2,this.weapons.height/8,ig.system.width-this.weapons.width,
ig.system.height-this.weapons.height/8-10,this.weapons.width/2,this.weapons.height/8);
b.restore();
b.save();
b.fillStyle="rgba(255,255,255,1.0)";
b.fillRect(ig.system.width-this.weapons.width,ig.system.height-this.weapons.height/8-5,67*(this.actualAmount[this.bulletType]/this.initAmount[this.bulletType]),60);
b.drawImage(this.weapons.data,0,0+this.bulletType*this.weapons.height/8,this.weapons.width/2*(this.actualAmount[this.bulletType]/this.initAmount[this.bulletType]),this.weapons.height/8,ig.system.width-
this.weapons.width,ig.system.height-this.weapons.height/8-10,this.weapons.width/2*(this.actualAmount[this.bulletType]/this.initAmount[this.bulletType]),this.weapons.height/8);
b.restore()
},drawRabbit:function(){
this.drawLevel();
this.drawLife();
ig.ua.mobile?this.defense.draw(ig.system.width/2-114,ig.system.width):this.defense.draw(ig.system.width/2-114,ig.system.width-130);
var b=ig.system.context;
this.pointer||(this.pointer=ig.game.getEntitiesByType(EntityPointer)[0]);
this.pointer&&(this.facingX=this.pointer.pos.x<
ig.system.width/3?0:this.pointer.pos.x>2*(ig.system.width/3)?this.size.x+113.5:this.size.x,this.facingY=0);
this.step1||(this.bodyY>this.size.y-10?(this.pos.y+=0.2,this.bodyY-=0.2):this.step2=this.step1=!0);
this.step2&&(this.bodyY<this.size.y?(this.pos.y-=0.2,this.bodyY+=0.2):this.step2=this.step1=!1);
this.pointer.pos.y<ig.system.height-100&&(this.setTargetX=this.pointer.pos.x+20-ig.system.width/2-12.5,this.setTargetY=this.pointer.pos.y+10-(ig.system.height-80));
var c=Math.atan2(this.setTargetY,this.setTargetX);

0<this.recoil&&(this.recoil-=1);
b.save();
b.translate(ig.system.width/2-12.5+15,ig.system.height-80);
b.rotate(c+Math.PI/2);
this.SHOOT&&(this.effectTimer&&0.03<this.effectTimer.delta()&&6>this.gunEffect&&(this.gunEffect+=1,this.effectTimer.reset()),5<this.gunEffect&&(this.gunEffect=0,this.SHOOT=!1),b.drawImage(this.effect.data,0,73*this.gunEffect,this.effect.width,73,-this.effect.width/2+3,-160,this.effect.width,73));
b.drawImage(this.gun.data,0,0,this.gun.width,this.gun.height,-this.gun.width/2,-this.gun.height+
10+this.recoil,this.gun.width,this.gun.height);
b.restore();
b.drawImage(this.rabbit.data,this.facingX,this.facingY,this.size.x,this.size.y,this.pos.x,this.pos.y,this.size.x,this.bodyY)
},initiateBulletAmount:function(){
this.initAmount=[];
this.initAmount[this.bulletType]=[];
this.requiredAmount=[];
this.requiredAmount[this.bulletType]=[];
this.actualAmount=[];
this.actualAmount[this.bulletType]=[];
this.weaponAmount=[];
this.weaponAmount[this.bulletType]=[];
if(ig.game.localStorageSupport){
ig.game.storage.isSet("SD-Weapon0Amount :")||
ig.game.storage.set("SD-Weapon0Amount :",3E3);
this.weaponAmount[0]=ig.game.storage.getInt("SD-Weapon0Amount :");
ig.game.storage.isSet("SD-Weapon1Amount :")||ig.game.storage.set("SD-Weapon1Amount :",50);
this.weaponAmount[1]=ig.game.storage.getInt("SD-Weapon1Amount :");
ig.game.storage.isSet("SD-Weapon2Amount :")||ig.game.storage.set("SD-Weapon2Amount :",0);
this.weaponAmount[2]=ig.game.storage.getInt("SD-Weapon2Amount :");
ig.game.storage.isSet("SD-Weapon3Amount :")||ig.game.storage.set("SD-Weapon3Amount :",
0);
this.weaponAmount[3]=ig.game.storage.getInt("SD-Weapon3Amount :");
ig.game.storage.isSet("SD-Weapon4Amount :")||ig.game.storage.set("SD-Weapon4Amount :",0);
this.weaponAmount[4]=ig.game.storage.getInt("SD-Weapon4Amount :");
ig.game.storage.isSet("SD-Weapon5Amount :")||ig.game.storage.set("SD-Weapon5Amount :",0);
this.weaponAmount[5]=ig.game.storage.getInt("SD-Weapon5Amount :");
ig.game.storage.isSet("SD-Weapon6Amount :")||ig.game.storage.set("SD-Weapon6Amount :",0);
this.weaponAmount[6]=ig.game.storage.getInt("SD-Weapon6Amount :");

var b=0
}else console.log("info bullet rabbit"),this.weaponAmount[0]=ig.game.savingVariable.Weapon0Amount,this.weaponAmount[1]=ig.game.savingVariable.Weapon1Amount,this.weaponAmount[2]=ig.game.savingVariable.Weapon2Amount,this.weaponAmount[3]=ig.game.savingVariable.Weapon3Amount,this.weaponAmount[4]=ig.game.savingVariable.Weapon4Amount,this.weaponAmount[5]=ig.game.savingVariable.Weapon5Amount,this.weaponAmount[6]=ig.game.savingVariable.Weapon6Amount,b=0;
for(;
7>b;
b++)this.initAmount[b]=this.weaponAmount[b],
this.actualAmount[b]=this.weaponAmount[b];
this.requiredAmount[0]=1;
this.requiredAmount[1]=1;
this.requiredAmount[2]=1;
this.requiredAmount[3]=1;
this.requiredAmount[4]=10;
this.requiredAmount[5]=5;
this.requiredAmount[6]=50
},drawLife:function(){
ig.system.context.drawImage(this.levelBar.data,0,0,this.levelBar.width,this.levelBar.height/2,10,10,this.levelBar.width-40,this.levelBar.height/2);
this.heart.draw(25,20);
ig.system.context.save();
ig.system.context.font="32px cloudy";
ig.system.context.fillStyle="#FFFFFF";

ig.system.context.textAlign="left";
ig.system.context.fillText(ig.game.life,85,50);
ig.system.context.restore()
},drawLevel:function(){
var b=ig.system.context;
this.mother.levelTimer&&(b.drawImage(this.levelBar.data,0,0,this.levelBar.width,this.levelBar.height/2,ig.system.width-this.levelBar.width-20,10,this.levelBar.width,this.levelBar.height/2),0<this.levelBar.width*(this.mother.levelTimer.delta()/this.mother.levelTime)&&b.drawImage(this.levelBar.data,0,this.levelBar.height/2,this.levelBar.width*(this.mother.levelTimer.delta()/
this.mother.levelTime),this.levelBar.height/2,ig.system.width-this.levelBar.width-20,10,this.levelBar.width*(this.mother.levelTimer.delta()/this.mother.levelTime),this.levelBar.height/2),ig.system.context.save(),ig.system.context.font="28px cloudy",ig.system.context.fillStyle="#FFFFFF",ig.system.context.textAlign="left",ig.system.context.fillText("Wave : "+ig.game.level,ig.system.width-175,50),ig.system.context.restore())
},drawWeapon:function(){
var b=ig.system.context;
this.initButtonSize=this.initButtonSize<
this.weapons.width/2?this.initButtonSize+2:this.weapons.width/2;
for(var c=0;
7>c;
c++)this.setted||(0>=this.initAmount[c]&&this.pushDistance.push(c),6<=c&&(this.arraySpacePlus=this.weapons.width/2/2*this.pushDistance.length,this.setted=!0)),0<this.initAmount[c]&&(c!=this.bulletType?(b.save(),b.fillStyle="rgba(255,255,255,1.0)",b.fillRect(this.arraySpacePlus+(ig.system.width/2-3.5*this.weapons.width/2)+69*c+8,ig.system.height-69,this.weapons.width-85,this.weapons.width/2),b.restore(),b.save(),b.globalAlpha=
0.6,this.actualAmount[c]<this.requiredAmount[c]||(b.fillStyle="rgba(0,128,0,1.0)"),b.fillRect(this.arraySpacePlus+(ig.system.width/2-3.5*this.weapons.width/2)+69*c+8,ig.system.height-69,(this.weapons.width-85)*(this.actualAmount[c]/this.initAmount[c]),this.weapons.width/2),b.restore(),b.drawImage(this.weapons.data,0,69*c,69,69,this.arraySpacePlus+ig.system.width/2-3.5*this.weapons.width/2+69*c,ig.system.height-69,69,69)):(b.save(),b.fillStyle="rgba(255,255,255,1.0)",b.fillRect(this.arraySpacePlus+
(ig.system.width/2-3.5*this.weapons.width/2)+69*c+8,ig.system.height-69+(this.weapons.width/2-this.initButtonSize)/2,this.weapons.width-85,this.initButtonSize),b.restore(),b.save(),b.globalAlpha=1,this.actualAmount[c]<this.requiredAmount[c]||(b.fillStyle="rgba(255,0,0,0.7)"),b.fillRect(this.arraySpacePlus+(ig.system.width/2-3.5*this.weapons.width/2)+69*c+8,ig.system.height-69+(this.weapons.width/2-this.initButtonSize)/2,(this.weapons.width-85)*(this.actualAmount[c]/this.initAmount[c]),this.initButtonSize),
b.restore(),b.drawImage(this.weapons.data,0,69*c,69,69,this.arraySpacePlus+(ig.system.width/2-3.5*this.weapons.width/2)+69*c+(this.weapons.width/2-this.initButtonSize)/2,ig.system.height-69+(this.weapons.width/2-this.initButtonSize)/2,this.initButtonSize,this.initButtonSize)),ig.input.pressed("click")&&this.pointer.pos.x>this.arraySpacePlus+(ig.system.width/2-3.5*this.weapons.width/2)+69*c&&(this.pointer.pos.x<this.arraySpacePlus+(ig.system.width/2-3.5*this.weapons.width/2)+69*c+69&&this.pointer.pos.y>
ig.system.height-69)&&(this.bulletType=c,this.bullet&&(this.initButtonSize=50,this.bullet.kill(),this.bullet=null)))
}
})
});
ig.baked=!0;

ig.module("game.entities.props.words").requires("impact.entity").defines(function(){
EntityWords=ig.Entity.extend({
zIndex:3E3,ignorePause:!0,wordIm:new ig.Image("media/graphics/game/props/words.png"),wordIm1:new ig.Image("media/graphics/game/props/words.png"),wordIm2:new ig.Image("media/graphics/game/props/words.png"),init:function(b,c,d){
this.parent(b,c,d);
this.size.x=this.wordIm.width;
this.size.y=this.wordIm.height/3.2;
this.animSheet=new ig.AnimationSheet(this.wordIm.path,this.size.x,this.size.y+
2);
this.addAnim("go",1,[1]);
this.size.x=this.wordIm.width;
this.size.y=this.wordIm.height/3;
this.animSheet=new ig.AnimationSheet(this.wordIm1.path,this.size.x,this.size.y-5);
this.addAnim("ready",1,[0]);
this.size.x=this.wordIm.width;
this.size.y=this.wordIm.height/3;
this.animSheet=new ig.AnimationSheet(this.wordIm1.path,this.size.x,this.size.y);
this.addAnim("lose",1,[2]);
this.currentAnim=this.begin?this.anims.ready:this.anims.lose
},update:function(){
this.parent();
this.currentAnim==this.anims.ready&&
this.currentAnim.loopCount&&(this.currentAnim=this.anims.go.rewind());
this.currentAnim==this.anims.go&&this.currentAnim.loopCount&&this.kill();
ig.game.paused&&this.kill()
}
})
});
ig.baked=!0;

ig.module("game.entities.common.setZombiePosition").requires("impact.entity").defines(function(){
EntitySetZombiePosition=ig.Entity.extend({
size:{
x:10,y:10
},POSITION:[],init:function(b,c,d){
this.parent(b,c,d);
this.control=ig.game.getEntitiesByType(EntityGameControl)[0]
},update:function(){
this.parent();
this.setPositionPink();
this.setPositionGreen();
this.setPositionBoss()
},setPositionPink:function(){
if(!0==this.control.tutorial)this.POSITIONPINK=10>this.control.tutorialStage?[49]:[44];
else if(1>=ig.game.level)switch(Math.floor(7*
Math.random())){
case 0:this.POSITIONPINK=[18,29,13,51,35,8];
break;
case 1:this.POSITIONPINK=[49,39,29,19,9,41,33,25,17];
break;
case 2:this.POSITIONPINK=[49,40,31,22,13,14];
break;
case 3:this.POSITIONPINK=[45,37,29,19,13,23,32,51];
break;
case 4:this.POSITIONPINK=[36,38,40,42,44,11,15,58];
break;
case 5:this.POSITIONPINK=[47,33,21];
break;
case 6:this.POSITIONPINK=[26,0,36,57]
}else if(2<=ig.game.level)switch(Math.floor(11*Math.random())){
case 0:this.POSITIONPINK=[18,29,13,51,35,8];
break;
case 1:this.POSITIONPINK=
[49,39,29,19,9,41,33,25,17];
break;
case 2:this.POSITIONPINK=[49,40,31,22,13,14];
break;
case 3:this.POSITIONPINK=[45,37,29,19,13,23,32,51];
break;
case 4:this.POSITIONPINK=[36,38,40,42,44,11,15,58];
break;
case 5:this.POSITIONPINK=[46,28,18,1,3,71,43,32,25,15,67];
break;
case 6:this.POSITIONPINK=[55,47,37,29,19,10,8];
break;
case 7:this.POSITIONPINK=[36,46,38,48,31,23,24,34,26];
break;
case 8:this.POSITIONPINK=[45,47,49,50,51,53,27,29,31,33,35];
break;
case 9:this.POSITIONPINK=[54,46,36,28,18,10,14,24,32,42,50];

break;
case 10:this.POSITIONPINK=[67,49,29,33,25,12,18,43]
}
},setPositionGreen:function(){
if(3>=ig.game.level)switch(Math.floor(4*Math.random())){
case 0:this.POSITIONGREEN=[2,6];
break;
case 1:this.POSITIONGREEN=[19,25];
break;
case 2:this.POSITIONGREEN=[31,13];
break;
case 3:this.POSITIONGREEN=[9,19,25,16]
}else if(4>=ig.game.level)switch(Math.floor(5*Math.random())){
case 0:this.POSITIONGREEN=[46,52];
break;
case 1:this.POSITIONGREEN=[28,10,34,16];
break;
case 2:this.POSITIONGREEN=[2,4,6];
break;
case 3:this.POSITIONGREEN=
[0,8,22];
break;
case 4:this.POSITIONGREEN=[40,30,20,10,32,24,16]
}else switch(Math.floor(11*Math.random())){
case 0:this.POSITIONGREEN=[46,52];
break;
case 1:this.POSITIONGREEN=[28,10,34,16];
break;
case 2:this.POSITIONGREEN=[2,4,6];
break;
case 3:this.POSITIONGREEN=[0,8,22];
break;
case 4:this.POSITIONGREEN=[46,52];
break;
case 5:this.POSITIONGREEN=[28,10,34,16];
break;
case 6:this.POSITIONGREEN=[2,4,6];
break;
case 7:this.POSITIONGREEN=[0,8,22];
break;
case 8:this.POSITIONGREEN=[40,30,20,10,32,24,16];
break;
case 9:this.POSITIONGREEN=
[71];
break;
case 10:this.POSITIONGREEN=[46,55]
}
},setPositionBoss:function(){
if(10>=ig.game.level)switch(Math.floor(6*Math.random())){
case 0:this.POSITIONBOSS=[4];
break;
case 1:this.POSITIONBOSS=[10];
break;
case 3:this.POSITIONBOSS=[24];
break;
case 4:this.POSITIONBOSS=[7];
break;
case 5:this.POSITIONBOSS=[20]
}else if(15>=ig.game.level)switch(Math.floor(5*Math.random())){
case 0:this.POSITIONBOSS=[22,18];
break;
case 1:this.POSITIONBOSS=[11,15];
break;
case 2:this.POSITIONBOSS=[29,44];
break;
case 3:this.POSITIONBOSS=
[12,41];
break;
case 4:this.POSITIONBOSS=[28,7]
}else switch(Math.floor(9*Math.random())){
case 0:this.POSITIONBOSS=[0,4,8];
break;
case 1:this.POSITIONBOSS=[10,22,35];
break;
case 2:this.POSITIONBOSS=[46,31,19];
break;
case 3:this.POSITIONBOSS=[67];
break;
case 4:this.POSITIONBOSS=[22,18];
break;
case 5:this.POSITIONBOSS=[11,15];
break;
case 6:this.POSITIONBOSS=[29,44];
break;
case 7:this.POSITIONBOSS=[12,41];
break;
case 8:this.POSITIONBOSS=[28,7]
}
}
})
});
ig.baked=!0;

ig.module("game.entities.common.spawn-mechanic").requires("impact.entity","game.entities.common.setZombiePosition").defines(function(){
EntitySpawnMechanic=ig.Entity.extend({
size:{
x:10,y:10
},zIndex:1E3,gridSize:54,totalOfTile:71,init:function(b,c,d){
this.parent(b,c,d);
this.initPlaceX=ig.system.width/2-240;
this.posX=[];
this.posX[this]=[];
this.posY=[];
this.posY[this]=[];
this.pointX=[];
this.pointX[this]=[];
this.pointY=[];
this.pointY[this]=[]
},draw:function(){
this.parent();
for(var b=0;
9>b;
b++)for(var c=
0;
8>c;
c++)this.posX[b]=this.initPlaceX+b*this.gridSize,this.posY[c]=this.gridSize*c,0==b&&0==c&&(this.pointX[0]=[this.posX[b],this.posY[c]]),1==b&&0==c&&(this.pointX[1]=[this.posX[b],this.posY[c]]),2==b&&0==c&&(this.pointX[2]=[this.posX[b],this.posY[c]]),3==b&&0==c&&(this.pointX[3]=[this.posX[b],this.posY[c]]),4==b&&0==c&&(this.pointX[4]=[this.posX[b],this.posY[c]]),5==b&&0==c&&(this.pointX[5]=[this.posX[b],this.posY[c]]),6==b&&0==c&&(this.pointX[6]=[this.posX[b],this.posY[c]]),7==b&&0==c&&(this.pointX[7]=
[this.posX[b],this.posY[c]]),8==b&&0==c&&(this.pointX[8]=[this.posX[b],this.posY[c]]),0==b&&1==c&&(this.pointX[9]=[this.posX[b],this.posY[c]]),1==b&&1==c&&(this.pointX[10]=[this.posX[b],this.posY[c]]),2==b&&1==c&&(this.pointX[11]=[this.posX[b],this.posY[c]]),3==b&&1==c&&(this.pointX[12]=[this.posX[b],this.posY[c]]),4==b&&1==c&&(this.pointX[13]=[this.posX[b],this.posY[c]]),5==b&&1==c&&(this.pointX[14]=[this.posX[b],this.posY[c]]),6==b&&1==c&&(this.pointX[15]=[this.posX[b],this.posY[c]]),7==b&&1==c&&
(this.pointX[16]=[this.posX[b],this.posY[c]]),8==b&&1==c&&(this.pointX[17]=[this.posX[b],this.posY[c]]),0==b&&2==c&&(this.pointX[18]=[this.posX[b],this.posY[c]]),1==b&&2==c&&(this.pointX[19]=[this.posX[b],this.posY[c]]),2==b&&2==c&&(this.pointX[20]=[this.posX[b],this.posY[c]]),3==b&&2==c&&(this.pointX[21]=[this.posX[b],this.posY[c]]),4==b&&2==c&&(this.pointX[22]=[this.posX[b],this.posY[c]]),5==b&&2==c&&(this.pointX[23]=[this.posX[b],this.posY[c]]),6==b&&2==c&&(this.pointX[24]=[this.posX[b],this.posY[c]]),
7==b&&2==c&&(this.pointX[25]=[this.posX[b],this.posY[c]]),8==b&&2==c&&(this.pointX[26]=[this.posX[b],this.posY[c]]),0==b&&3==c&&(this.pointX[27]=[this.posX[b],this.posY[c]]),1==b&&3==c&&(this.pointX[28]=[this.posX[b],this.posY[c]]),2==b&&3==c&&(this.pointX[29]=[this.posX[b],this.posY[c]]),3==b&&3==c&&(this.pointX[30]=[this.posX[b],this.posY[c]]),4==b&&3==c&&(this.pointX[31]=[this.posX[b],this.posY[c]]),5==b&&3==c&&(this.pointX[32]=[this.posX[b],this.posY[c]]),6==b&&3==c&&(this.pointX[33]=[this.posX[b],
this.posY[c]]),7==b&&3==c&&(this.pointX[34]=[this.posX[b],this.posY[c]]),8==b&&3==c&&(this.pointX[35]=[this.posX[b],this.posY[c]]),0==b&&4==c&&(this.pointX[36]=[this.posX[b],this.posY[c]]),1==b&&4==c&&(this.pointX[37]=[this.posX[b],this.posY[c]]),2==b&&4==c&&(this.pointX[38]=[this.posX[b],this.posY[c]]),3==b&&4==c&&(this.pointX[39]=[this.posX[b],this.posY[c]]),4==b&&4==c&&(this.pointX[40]=[this.posX[b],this.posY[c]]),5==b&&4==c&&(this.pointX[41]=[this.posX[b],this.posY[c]]),6==b&&4==c&&(this.pointX[42]=
[this.posX[b],this.posY[c]]),7==b&&4==c&&(this.pointX[43]=[this.posX[b],this.posY[c]]),8==b&&4==c&&(this.pointX[44]=[this.posX[b],this.posY[c]]),0==b&&5==c&&(this.pointX[45]=[this.posX[b],this.posY[c]]),1==b&&5==c&&(this.pointX[46]=[this.posX[b],this.posY[c]]),2==b&&5==c&&(this.pointX[47]=[this.posX[b],this.posY[c]]),3==b&&5==c&&(this.pointX[48]=[this.posX[b],this.posY[c]]),4==b&&5==c&&(this.pointX[49]=[this.posX[b],this.posY[c]]),5==b&&5==c&&(this.pointX[50]=[this.posX[b],this.posY[c]]),6==b&&5==
c&&(this.pointX[51]=[this.posX[b],this.posY[c]]),7==b&&5==c&&(this.pointX[52]=[this.posX[b],this.posY[c]]),8==b&&5==c&&(this.pointX[53]=[this.posX[b],this.posY[c]]),0==b&&6==c&&(this.pointX[54]=[this.posX[b],this.posY[c]]),1==b&&6==c&&(this.pointX[55]=[this.posX[b],this.posY[c]]),2==b&&6==c&&(this.pointX[56]=[this.posX[b],this.posY[c]]),3==b&&6==c&&(this.pointX[57]=[this.posX[b],this.posY[c]]),4==b&&6==c&&(this.pointX[58]=[this.posX[b],this.posY[c]]),5==b&&6==c&&(this.pointX[59]=[this.posX[b],this.posY[c]]),
6==b&&6==c&&(this.pointX[60]=[this.posX[b],this.posY[c]]),7==b&&6==c&&(this.pointX[61]=[this.posX[b],this.posY[c]]),8==b&&6==c&&(this.pointX[62]=[this.posX[b],this.posY[c]]),0==b&&7==c&&(this.pointX[63]=[this.posX[b],this.posY[c]]),1==b&&7==c&&(this.pointX[64]=[this.posX[b],this.posY[c]]),2==b&&7==c&&(this.pointX[65]=[this.posX[b],this.posY[c]]),3==b&&7==c&&(this.pointX[66]=[this.posX[b],this.posY[c]]),4==b&&7==c&&(this.pointX[67]=[this.posX[b],this.posY[c]]),5==b&&7==c&&(this.pointX[68]=[this.posX[b],
this.posY[c]]),6==b&&7==c&&(this.pointX[69]=[this.posX[b],this.posY[c]]),7==b&&7==c&&(this.pointX[70]=[this.posX[b],this.posY[c]]),8==b&&7==c&&(this.pointX[71]=[this.posX[b],this.posY[c]]);
for(b=0;
b<=this.totalOfTile;
b++);
this.setLevel||(this.setLevel=ig.game.spawnEntity(EntitySetZombiePosition,0,0,{
mother:this
}))
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.btn-pause").requires("impact.entity").defines(function(){
EntityBtnPause=ig.Entity.extend({
zIndex:1500,ignorePause:!0,size:{
x:62,y:62
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/game/buttons/btn-pause.png",62,62),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0]
},update:function(){
this.parent();
ig.game.sortEntitiesDeferred();
ig.input.pressed("click")&&this.pointer.pos.x>
this.pos.x&&this.pointer.pos.x<this.pos.x+this.size.x&&(this.pointer.pos.y>this.pos.y&&this.pointer.pos.y<this.pos.y+this.size.y)&&this.clicked()
},clicked:function(){
this.mother.stage==this.mother.stages.INIT&&!(0<ig.game.getEntitiesByType(EntityDoor).length)&&(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.click),ig.game.spawnEntity(EntityDoor,-500,ig.system.height-640,{
opened:!0,paused:!0
}),ig.game.paused||(ig.game.paused=!ig.game.paused))
},released:function(){

}
})
});
ig.baked=!0;

ig.module("game.entities.characters.boss").requires("impact.entity","game.entities.props.digging","game.entities.common.powerups").defines(function(){
EntityBoss=ig.Entity.extend({
zIndex:20,size:{
x:100,y:150
},bodysize:{
x:230,y:232
},type:ig.Entity.TYPE.B,spreadSheet:0,digOutDistance:0,duration:0.3,strength:3,collides:ig.Entity.COLLIDES.PASSIVE,checkAgainst:ig.Entity.TYPE.B,movingSpeed:4,life:50,boss:new ig.Image("media/graphics/game/characters/boss.png"),init:function(b,c,d){
this.parent(b,c,d);
this.digOutDistance=
-this.bodysize.y;
ig.global.wm||(this.digging=ig.game.spawnEntity(EntityDigging,this.pos.x+this.bodysize.x/2-this.bodysize.x/2-20,this.pos.y+this.bodysize.y-75,{
mother:this,big:!0
}));
this.timer=new ig.Timer
},update:function(){
this.parent();
this.shock();
this.zIndex=this.pos.y+this.bodysize.y;
ig.game.sortEntitiesDeferred();
0==this.spreadSheet&&this.digOut||7==this.spreadSheet&&this.digOut?this.timer&&0.8<this.timer.delta()&&(this.pos.y>=ig.system.height-250&&this.mother.stage!=this.mother.stages.LOSE&&
(ig.game.spawnEntity(EntityShock,0,0),ig.game.life-=1,ig.game.hittedSound()),this.spreadSheet+=1,this.timer.reset()):this.timer&&0.15<this.timer.delta()&&this.digOut&&(this.spreadSheet+=1,this.timer.reset(),8<this.spreadSheet&&13>this.spreadSheet&&this.pos.y<ig.system.height-250&&(this.pos.y+=this.movingSpeed,this.pos.x-=2),1<this.spreadSheet&&6>this.spreadSheet&&this.pos.y<ig.system.height-250&&(this.pos.y+=this.movingSpeed,this.pos.x+=2),13<this.spreadSheet&&(this.spreadSheet=0));
this.timer&&0<
this.timer.delta()&&!this.digOut&&(ig.ua.mobile?this.digOutDistance<this.bodysize.y-4?this.digOutDistance+=2:(this.digOutDistance=this.bodysize.y,this.digOut=!0):this.digOutDistance<this.bodysize.y-2?this.digOutDistance+=1:(this.digOutDistance=this.bodysize.y,this.digOut=!0));
0>=this.life&&(ig.game.killedZombie+=20,this.mother.killedZombie+=20,ig.game.spawnEntity(EntityBossDeath,this.pos.x-140,this.pos.y-40,{
mother:this
}),this.spawnpowerups||(this.spawnpowerups=ig.game.spawnEntity(EntityPowerups,
this.pos.x+this.bodysize.x/2-100,this.pos.y+80,{
zombies:this,mother:ig.game.getEntitiesByType(EntityRabbit)[0]
})),ig.game.crashPlay=!1,ig.game.crashSound(),this.kill());
this.hitted&&((this.stopShake=!1)||this.initShock(),ig.game.spawnEntity(EntityBossHit,this.pos.x-40,this.pos.y,{
mother:this
}),this.hitted=!1)
},draw:function(){
this.parent();
var b=ig.system.context;
0<this.digOutDistance+this.bodysize.y*this.spreadSheet&&b.drawImage(this.boss.data,0,this.digOutDistance+this.bodysize.y*this.spreadSheet,
this.bodysize.x,this.bodysize.y,this.pos.x-this.bodysize.x/2+50,this.pos.y-50,this.bodysize.x,this.bodysize.y)
},initShock:function(){
this.shockTimer=new ig.Timer;
this.shockTimer.set(this.duration)
},resetShock:function(){
this.stopShake=!0
},shock:function(){
if(this.shockTimer&&-0.2>this.shockTimer.delta()){
var b=this.shockTimer.delta(),c=this.strength*Math.pow(-b/this.duration,2);
0.5<c&&(this.pos.x+=Math.random().map(0,1,-c,c),this.pos.y-=0)
}-0.4<b&&(this.resetShock(),this.pos.x=this.pos.x,this.pos.y=
this.pos.y)
},check:function(b){
if((b instanceof EntityPink||b instanceof EntityGreen||b instanceof EntityBoss)&&this.zIndex==b.zIndex&&this.id>b.id)this.zIndex-=5
}
});
EntityBossHit=ig.Entity.extend({
zIndex:20,size:{
x:201,y:135
},animSheet:new ig.AnimationSheet("media/graphics/game/characters/boss_hit.png",201,135),init:function(b,c,d){
this.parent(b,c,d);
this.setScale(1.2,1.2);
this.addAnim("hit",0.05,[0,1,2,3,4,5,6,7]);
this.currentAnim=this.anims.hit.rewind();
this.zIndex=this.mother.zIndex+10
},update:function(){
this.parent();

this.currentAnim.loopCount&&this.kill()
}
});
EntityBossDeath=ig.Entity.extend({
zIndex:20,size:{
x:303,y:270
},animSheet:new ig.AnimationSheet("media/graphics/game/characters/boss_death.png",303,270),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("hit",0.07,[0,1,2,3,4,5,6,7,8,9,10,11]);
this.addAnim("idle",0.2,[11]);
this.currentAnim=this.anims.hit.rewind();
this.zIndex=this.mother.zIndex
},update:function(){
this.parent();
this.currentAnim.loopCount&&(this.currentAnim=this.anims.idle);
this.currentAnim==
this.anims.idle&&(0.05<this.currentAnim.alpha?this.currentAnim.alpha-=0.05:this.kill())
}
})
});
ig.baked=!0;

ig.module("game.entities.common.tutorial-bar").requires("impact.entity").defines(function(){
EntityTutorialBar=ig.Entity.extend({
size:{
x:136,y:135
},zIndex:5E3,type:ig.Entity.TYPE.A,sizeBarX:0,startFont:0,animSheet:new ig.AnimationSheet("media/graphics/game/props/door-hold.png",136,135),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.fontTimer=new ig.Timer
},update:function(){
this.parent();
0<ig.game.getEntitiesByType(EntityDoor).length||(1==this.mother.tutorialStage&&!this.isTweenIN&&
1==ig.game.level&&(this.tweenIn(),this.isTweenIN=!0),ig.input.pressed("click")&&!0==this.mother.tutorial&&5!=this.mother.tutorialStage&&8!=this.mother.tutorialStage&&(11!=this.mother.tutorialStage&&14!=this.mother.tutorialStage&&19!=this.mother.tutorialStage)&&(7!=this.mother.tutorialStage&&10!=this.mother.tutorialStage&&13!=this.mother.tutorialStage&&(this.startFont=0),this.mother.tutorialStage+=1))
},tweenIn:function(){
this.tween({
pos:{
x:10
}
},1,{
onComplete:function(){
this.tweenComplete=!0
}.bind(this),
easing:ig.Tween.Easing.Elastic.EaseOut,delay:0
}).start()
},tweenOut:function(){
this.tween({
pos:{
x:-200
}
},1,{
onComplete:function(){
ig.game.tutorial=!1;
this.mother.tutorial=!1;
this.mother.tutorialStage=1
}.bind(this),easing:ig.Tween.Easing.Elastic.EaseOut,delay:0
}).start()
},draw:function(){
if(!1!=this.mother.tutorial){
this.tweenComplete&&(this.sizeBarX<ig.system.width-100&&!this.glow?this.sizeBarX+=30:(this.glow=!0,!0==this.glow&&19==this.mother.tutorialStage&&10<this.sizeBarX?this.sizeBarX-=30:10>=this.sizeBarX&&
!this.tweenBack&&(this.tweenOut(),this.tweenBack=!0)));
var b=ig.system.context;
b.save();
b.globalAlpha=0.3;
b.fillStyle="#1f9022";
b.fillRect(this.pos.x+this.size.x/2,this.pos.y,this.sizeBarX,this.size.y);
b.restore();
ig.system.context.save();
ig.system.context.font=ig.ua.mobile?"18px cloudy":"28px cloudy";
ig.system.context.fillStyle="#FFFFFF";
ig.system.context.textAlign="left";
this.wrapText(b);
ig.system.context.restore();
this.parent();
!0==this.mother.tutorial&&this.tweenComplete&&this.glow&&(ig.system.context.save(),
ig.system.context.font="28px cloudy",ig.system.context.fillStyle="#FFFFFF",ig.system.context.textAlign="left",ig.system.context.fillText("Skip",20,ig.system.height-40),ig.system.context.restore());
if((this.pointer=ig.game.getEntitiesByType(EntityPointer)[0])&&this.glow&&ig.input.pressed("click")&&18>this.mother.tutorialStage&&100>this.pointer.pos.x&&this.pointer.pos.y>ig.system.height-100)this.startFont=0,this.mother.tutorialStage=18
}
},wrapText:function(b){
var c=this.pos.x+150,d=this.pos.y+40;
this.maxLengthX=
ig.system.width-200;
var j=_STRINGS.TUTORIAL[this.mother.tutorialStage].split(" "),f="",r=ig.system.width-200,t=ig.ua.mobile?20:35;
this.tweenComplete&&this.fontTimer&&(0.1<this.fontTimer.delta()&&this.startFont<j.length)&&(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.typing),this.startFont+=1,this.fontTimer.reset());
for(var q=0;
q<this.startFont;
q++){
var e=f+j[q]+" ";
b.measureText(e).width>r&&0<q?(b.fillText(f,c,d),f=j[q]+" ",d+=t):f=e
}b.fillText(f,c,d)
}
})
});
ig.baked=!0;

ig.module("game.entities.common.game-control").requires("impact.entity","game.entities.characters.pink","game.entities.characters.green","game.entities.characters.rabbit","game.entities.props.door","game.entities.props.words","game.entities.common.spawn-mechanic","game.entities.buttons.btn-pause","game.entities.characters.boss","game.entities.common.tutorial-bar").defines(function(){
EntityGameControl=ig.Entity.extend({
zIndex:1,killedZombie:0,size:{
x:75,y:125
},levelTime:60,stage:1,stages:{
TUTORIAL:1,
INIT:2,LOSE:3
},tutorial:!1,tutorialStage:1,killedZombie:0,zombieTime:2,level:1,ignorePause:!0,roarTime:0,redAlpha:0,land:new ig.Image("media/graphics/game/props/land.png"),yes:new ig.Image("media/graphics/game/buttons/btn-yes.png"),weapon:new ig.Image("media/graphics/game/buttons/btn-info.png"),init:function(b,c,d){
this.tutorial=ig.game.tutorial;
this.parent(b,c,d);
this.timer=new ig.Timer;
this.wavePos=ig.system.width+400;
ig.global.wm||(this.grid=ig.game.spawnEntity(EntitySpawnMechanic,0,0),this.tutorialBar=
ig.game.spawnEntity(EntityTutorialBar,-150,100,{
mother:this
}),this.roarTimer=new ig.Timer,ig.game.spawnEntity(EntityWords,ig.system.width/2-184,ig.system.height/2+80,{
begin:!0
}),ig.game.spawnEntity(EntityDoor,ig.system.width/2,ig.system.height-640,{
closed:!0
}),this.rabbit||(this.rabbit=ig.game.spawnEntity(EntityRabbit,ig.system.width/2-56.75,ig.system.height-150,{
mother:this
})))
},update:function(){
!ig.global.wm&&!this.tutorial&&!this.pause&&(this.pause=ig.game.spawnEntity(EntityBtnPause,150,10,{
mother:this
}));

this.roarTimer&&(this.setRoarTimer||(this.roarTime=Math.floor(20*Math.random()),this.setRoarTimer=!0),this.roarTimer.delta()>this.roarTime&&(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.roar),this.setRoarTimer=!1,this.roarTimer.reset()));
this.parent();
switch(this.stage){
case this.stages.TUTORIAL:this.tutorial||(this.stage=this.stages.INIT);
1==ig.game.level?this.tutorialFunction():(this.tutorial=!1,this.stage=this.stages.INIT);
break;
case this.stages.INIT:this.spawnZombies();
break;
case this.stages.LOSE:this.levelTimer&&
this.levelTimer.pause(),this.lose||(ig.game.spawnEntity(EntityDoor,-150,ig.system.height-640,{
opened:!0,lose:!0,mother:this
}),this.lose=!0)
}
},spawnZombies:function(){
this.levelTimer||(this.levelTimer=new ig.Timer);
if(2>=ig.game.level&&!this.waveRest){
if(this.timer&&this.timer.delta()>this.zombieTime&&this.levelTimer.delta()<this.levelTime){
if(this.grid&&this.grid.setLevel&&0<this.grid.setLevel.POSITIONPINK.length&&0>=ig.game.getEntitiesByType(EntityPink).length){
for(var b=0;
b<this.grid.setLevel.POSITIONPINK.length;
b++)this.zombie=
ig.game.spawnEntity(EntityPink,this.grid.pointX[this.grid.setLevel.POSITIONPINK[b]][0],this.grid.pointX[this.grid.setLevel.POSITIONPINK[b]][1],{
mother:this
});
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.digging)
}this.timer.reset()
}
}else if(2<ig.game.level&&!this.waveRest&&this.levelTimer.delta()<this.levelTime&&this.timer&&this.timer.delta()>this.zombieTime){
if(this.grid&&this.grid.setLevel&&0<this.grid.setLevel.POSITIONPINK.length&&0>=ig.game.getEntitiesByType(EntityPink).length){
for(b=0;
b<
this.grid.setLevel.POSITIONPINK.length;
b++)this.zombie=ig.game.spawnEntity(EntityPink,this.grid.pointX[this.grid.setLevel.POSITIONPINK[b]][0],this.grid.pointX[this.grid.setLevel.POSITIONPINK[b]][1],{
mother:this
});
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.digging)
}if(this.grid&&this.grid.setLevel&&0<this.grid.setLevel.POSITIONGREEN.length&&0>=ig.game.getEntitiesByType(EntityGreen).length){
for(b=0;
b<this.grid.setLevel.POSITIONGREEN.length;
b++)this.zombie=ig.game.spawnEntity(EntityGreen,this.grid.pointX[this.grid.setLevel.POSITIONGREEN[b]][0],
this.grid.pointX[this.grid.setLevel.POSITIONGREEN[b]][1],{
mother:this
});
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.digging)
}if(5<=ig.game.level&&this.grid&&this.grid.setLevel&&0<this.grid.setLevel.POSITIONBOSS.length&&!this.bossComing)for(b=0;
b<this.grid.setLevel.POSITIONBOSS.length;
b++)this.boss=ig.game.spawnEntity(EntityBoss,this.grid.pointX[this.grid.setLevel.POSITIONBOSS[b]][0]-115,this.grid.pointX[this.grid.setLevel.POSITIONBOSS[b]][1]-150,{
mother:this
}),this.bossComing=!0;
this.timer.reset()
}this.gameWave()
},
gameWave:function(){
this.levelTimer.delta()>=this.levelTime&&99>this.level&&(0.6<this.zombieTime&&(this.zombieTime-=0.1),this.bossComing=!1,this.nextLevel?(ig.game.level+=1,this.levelTimer.reset(),this.nextLevel=!1):0>=ig.game.getEntitiesByType(EntityPink).length&&0>=ig.game.getEntitiesByType(EntityGreen).length&&(0>=ig.game.getEntitiesByType(EntityBoss).length&&0>=ig.game.getEntitiesByType(EntityPurpleDeath).length)&&(this.waveRest=!0));
ig.game.paused?this.levelTimer.pause():this.levelTimer.unpause()
},
tutorialFunction:function(){
if(!0==this.tutorial)switch(this.tutorialStage){
case 5:if(this.grid&&this.grid.setLevel&&this.grid.setLevel.POSITIONPINK&&0<this.grid.setLevel.POSITIONPINK.length&&!this.zombie)for(var b=0;
b<this.grid.setLevel.POSITIONPINK.length;
b++)ig.soundHandler.playSound(ig.soundHandler.SOUNDID.digging),this.zombie=ig.game.spawnEntity(EntityPink,this.grid.pointX[this.grid.setLevel.POSITIONPINK[b]][0]-92,this.grid.pointX[this.grid.setLevel.POSITIONPINK[b]][1]-100,{
mother:this
});
break;

case 13:if(this.grid&&this.grid.setLevel&&this.grid.setLevel.POSITIONPINK&&0<this.grid.setLevel.POSITIONPINK.length&&!this.zombie2)for(b=0;
b<this.grid.setLevel.POSITIONPINK.length;
b++)ig.soundHandler.playSound(ig.soundHandler.SOUNDID.digging),this.zombie2=ig.game.spawnEntity(EntityPink,this.grid.pointX[this.grid.setLevel.POSITIONPINK[b]][0]-92,this.grid.pointX[this.grid.setLevel.POSITIONPINK[b]][1]-100,{
mother:this
})
}
},draw:function(){
this.parent();
this.land.draw(ig.system.width/2-320,ig.system.height-
this.land.height);
if(4==this.tutorialStage){
0.95>this.redAlpha&&!this.stopGlow?this.redAlpha+=0.02:(this.stopGlow=!0,0.05<this.redAlpha&&this.stopGlow?this.redAlpha-=0.02:this.stopGlow=!1);
var b=ig.system.context;
b.save();
b.globalAlpha=this.redAlpha;
b.fillStyle="#ff0000";
b.fillRect(0,ig.system.height-100,ig.system.width,40);
b.restore()
}this.waveRest&&!ig.game.paused&&(this.saved||(ig.game.localStorageSupport?ig.game.storage.set("SD-RabbitPoints :",ig.game.storage.get("SD-RabbitPoints :")+this.killedZombie):
(console.log("this is not support localstorage  save game"),ig.game.savingVariable.RabbitPoints+=this.killedZombie),this.saved=!0),this.goNextLevel?-200<this.wavePos?this.wavePos-=10:(this.nextLevel=!0,this.goNextLevel=this.waveRest=!1,this.wavePos=ig.system.width+200):this.wavePos>ig.system.width/2?this.wavePos-=10:(ig.game.bulletType=this.rabbit.bulletType,ig.game.continueLevel=!0,this.closeDoor||(99>ig.game.level?ig.game.spawnEntity(EntityDoor,-500,ig.system.height-640,{
opened:!0,upgradeWeapon:!0,
levelPlus:!0
}):ig.game.spawnEntity(EntityDoor,-150,ig.system.height-640,{
opened:!0,lose:!0,mother:this
}),this.closeDoor=!0)))
}
})
});
ig.baked=!0;

ig.module("game.levels.game_desk").requires("impact.image","game.entities.common.game-control").defines(function(){
LevelGame_desk={
entities:[{
type:"EntityGameControl",x:12,y:8
}],layer:[{
name:"new_layer_0",width:20,height:20,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/background/background-desk.png",repeat:!1,preRender:!0,distance:"1",tilesize:32,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20],[21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40],
[41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60],[61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80],[81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100],[101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140],[141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160],[161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,
178,179,180],[181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200],[201,202,203,204,205,206,207,208,209,210,211,212,213,214,215,216,217,218,219,220],[221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260],[261,262,263,264,265,266,267,268,269,270,271,272,273,274,275,276,277,278,279,280],[281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300],
[301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320],[321,322,323,324,325,326,327,328,329,330,331,332,333,334,335,336,337,338,339,340],[341,342,343,344,345,346,347,348,349,350,351,352,353,354,355,356,357,358,359,360],[361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380],[381,382,383,384,385,386,387,388,389,390,391,392,393,394,395,396,397,398,399,400]]
},{
name:"collision",width:20,height:20,linkWithCollision:!1,visible:1,tilesetName:"",repeat:!1,
preRender:!1,distance:1,tilesize:30,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,12,12,12,12,12,12,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
}]
};
LevelGame_deskResources=[new ig.Image("media/graphics/game/background/background-desk.png")]
});

ig.baked=!0;

ig.module("game.levels.game_tablet").requires("impact.image","game.entities.common.game-control").defines(function(){
LevelGame_tablet={
entities:[{
type:"EntityGameControl",x:8,y:8
}],layer:[{
name:"new_layer_0",width:15,height:20,linkWithCollision:!1,visible:!0,tilesetName:"media/graphics/game/background/background-tablet.png",repeat:!1,preRender:!0,distance:"1",tilesize:32,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15],[16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],[31,32,33,34,35,36,37,
38,39,40,41,42,43,44,45],[46,47,48,49,50,51,52,53,54,55,56,57,58,59,60],[61,62,63,64,65,66,67,68,69,70,71,72,73,74,75],[76,77,78,79,80,81,82,83,84,85,86,87,88,89,90],[91,92,93,94,95,96,97,98,99,100,101,102,103,104,105],[106,107,108,109,110,111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135],[136,137,138,139,140,141,142,143,144,145,146,147,148,149,150],[151,152,153,154,155,156,157,158,159,160,161,162,163,164,165],[166,167,168,169,170,171,172,173,174,
175,176,177,178,179,180],[181,182,183,184,185,186,187,188,189,190,191,192,193,194,195],[196,197,198,199,200,201,202,203,204,205,206,207,208,209,210],[211,212,213,214,215,216,217,218,219,220,221,222,223,224,225],[226,227,228,229,230,231,232,233,234,235,236,237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255],[256,257,258,259,260,261,262,263,264,265,266,267,268,269,270],[271,272,273,274,275,276,277,278,279,280,281,282,283,284,285],[286,287,288,289,290,291,292,293,294,295,296,
297,298,299,300]]
},{
name:"collision",width:15,height:20,linkWithCollision:!1,visible:!0,tilesetName:"",repeat:!1,preRender:!1,distance:1,tilesize:32,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,12,12,12,12,12,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
}]
};
LevelGame_tabletResources=[new ig.Image("media/graphics/game/background/background-tablet.png")]
});
ig.baked=!0;

ig.module("game.entities.props.weapon-upgrade").requires("impact.entity","game.entities.props.door").defines(function(){
EntityWeaponUpgrade=ig.Entity.extend({
zIndex:2900,size:{
x:447,y:467
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/game/props/level-up.png",447,467),carrot:new ig.Image("media/graphics/game/props/carrot.png"),banana:new ig.Image("media/graphics/game/props/banana.png"),baseball:new ig.Image("media/graphics/game/props/baseball.png"),dart:new ig.Image("media/graphics/game/props/dart.png"),
plunger:new ig.Image("media/graphics/game/props/plunger.png"),rocket:new ig.Image("media/graphics/game/props/rocket.png"),tennisball:new ig.Image("media/graphics/game/props/tennis-ball.png"),weapons:new ig.Image("media/graphics/game/props/bullets2.png"),plus:new ig.Image("media/graphics/game/props/plus.png"),levelBar:new ig.Image("media/graphics/game/props/point-bar.png"),levelBar1:new ig.Image("media/graphics/game/props/lvl_1.png"),levelBar2:new ig.Image("media/graphics/game/props/lvl_2.png"),bulletType:0,
carrot2:new ig.Image("media/graphics/game/props/carrot-upgrade.png"),banana2:new ig.Image("media/graphics/game/props/banana-upgrade.png"),tennis2:new ig.Image("media/graphics/game/props/tennis-upgrade.png"),dart2:new ig.Image("media/graphics/game/props/dart-upgrade.png"),plunger2:new ig.Image("media/graphics/game/props/plunger-upgrade.png"),baseball2:new ig.Image("media/graphics/game/props/baseball-upgrade.png"),rocket2:new ig.Image("media/graphics/game/props/rocket-upgrade.png"),home:new ig.Image("media/graphics/game/buttons/btn-home.png"),
returnGame:new ig.Image("media/graphics/game/buttons/btn-return.png"),yes:new ig.Image("media/graphics/game/buttons/btn-yes.png"),init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||(this.pointer=ig.game.spawnEntity(EntityPointer,-100,0),this.door=ig.ua.mobile?ig.game.spawnEntity(EntityDoor,-80,ig.system.height-640,{
closed:!0,upgradeWeapon:!0
}):ig.game.spawnEntity(EntityDoor,0,ig.system.height-640,{
closed:!0,upgradeWeapon:!0
}));
this.pos.x=ig.system.width/2-this.size.x/2;
this.pos.y=-this.size.y;

this.addAnim("idle",1,[0]);
ig.global.wm||this.tweenIN()
},tweenIN:function(){
this.tween({
pos:{
y:5
}
},1.5,{
onComplete:function(){
this.tweenComplete=!0
}.bind(this),easing:ig.Tween.Easing.Circular.EaseOut,delay:0
}).start()
},draw:function(){
this.parent();
var b=ig.system.context;
ig.game.continueLevel?99>ig.game.level?b.drawImage(this.returnGame.data,0,0,this.returnGame.width,this.returnGame.height,ig.system.width-this.returnGame.width+35,ig.system.height-this.returnGame.height+35,this.returnGame.width-30,
this.returnGame.height-30):b.drawImage(this.home.data,0,0,this.home.width,this.home.height,ig.system.width-this.home.width+35,ig.system.height-this.home.height+35,this.home.width-30,this.home.height-30):b.drawImage(this.home.data,0,0,this.home.width,this.home.height,ig.system.width-this.home.width+35,ig.system.height-this.home.height+35,this.home.width-30,this.home.height-30);
ig.input.pressed("click")&&1==ig.game.getEntitiesByType(EntityDoor).length&&(this.door2=ig.game.getEntitiesByType(EntityDoor2)[0],
this.pointer.pos.x>ig.system.width-this.home.width+35&&this.pointer.pos.y>ig.system.height-this.home.height+35&&(ig.game.continueLevel?99>ig.game.level?(ig.game.continueLevel=!1,this.kill(),this.door.kill(),this.door2.kill(),ig.ua.mobile?ig.game.director.jumpTo(LevelGame_tablet):ig.game.director.jumpTo(LevelGame_desk),ig.game.spawnEntity(EntityDoor,0,ig.system.height-640,{
closed:!0
})):(ig.game.life=3,ig.game.level=1,ig.game.bulletType=0,ig.game.killedZombie=0,ig.game.continueLevel=!1,this.kill(),
this.door.kill(),this.door2.kill(),ig.ua.mobile?ig.game.director.jumpTo(LevelMenu_tablet):ig.game.director.jumpTo(LevelMenu_desk),ig.game.spawnEntity(EntityDoor,0,ig.system.height-640,{
closed:!0,backToHome:!0
})):(ig.game.life=3,ig.game.level=1,ig.game.bulletType=0,ig.game.killedZombie=0,this.kill(),this.door2.kill(),this.door.kill(),ig.ua.mobile?ig.game.director.jumpTo(LevelMenu_tablet):ig.game.director.jumpTo(LevelMenu_desk),ig.game.spawnEntity(EntityDoor,0,ig.system.height-640,{
closed:!0,backToHome:!0
})),
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.click)));
this.drawLevelUp();
this.initButtonSize=this.initButtonSize<this.weapons.width/2?this.initButtonSize+2:this.weapons.width/2;
for(var c=0;
7>c;
c++){
this.setAmount||(this.amount=[],this.amount[this]=[],this.setAmount=!0);
ig.game.localStorageSupport?(0==c&&(this.amount[c]=ig.game.storage.get("SD-Weapon0Amount :")),1==c&&(this.amount[c]=ig.game.storage.get("SD-Weapon1Amount :")),2==c&&(this.amount[c]=ig.game.storage.get("SD-Weapon2Amount :")),3==
c&&(this.amount[c]=ig.game.storage.get("SD-Weapon3Amount :")),4==c&&(this.amount[c]=ig.game.storage.get("SD-Weapon4Amount :")),5==c&&(this.amount[c]=ig.game.storage.get("SD-Weapon5Amount :")),6==c&&(this.amount[c]=ig.game.storage.get("SD-Weapon6Amount :"))):(console.log("doesnt support local storage"),0==c&&(this.amount[c]=ig.game.savingVariable.Weapon0Amount),1==c&&(this.amount[c]=ig.game.savingVariable.Weapon1Amount),2==c&&(this.amount[c]=ig.game.savingVariable.Weapon2Amount),3==c&&(this.amount[c]=
ig.game.savingVariable.Weapon3Amount),4==c&&(this.amount[c]=ig.game.savingVariable.Weapon4Amount),5==c&&(this.amount[c]=ig.game.savingVariable.Weapon5Amount),6==c&&(this.amount[c]=ig.game.savingVariable.Weapon6Amount));
if(c!=this.bulletType)4>c?(b.save(),b.fillStyle=1<c&&0>=this.amount[c]?"rgba(0,0,0,1)":"rgba(255,255,255,1.0)",b.fillRect(ig.system.width/2-175+100*c+8,ig.system.height-150,this.weapons.width-85,this.weapons.width/2),b.restore(),b.drawImage(this.weapons.data,69,69*c,69,69,ig.system.width/
2-175+100*c,ig.system.height-150,69,69)):(b.save(),b.fillStyle=1<c&&0>=this.amount[c]?"rgba(0,0,0,1)":"rgba(255,255,255,1.0)",b.fillRect(ig.system.width/2-175+100*c+8-400,ig.system.height-70,this.weapons.width-85,this.weapons.width/2),b.restore(),b.drawImage(this.weapons.data,69,69*c,69,69,ig.system.width/2-175+100*c-400,ig.system.height-70,69,69));
else if(2==c&&(this.unlockCost=200),3==c&&(this.unlockCost=200),4==c&&(this.unlockCost=300),5==c&&(this.unlockCost=300),6==c&&(this.unlockCost=500),4>
c){
b.save();
if(1<c&&0>=this.amount[c]){
b.fillStyle="rgba(255,0,0,0.6)";
ig.system.context.save();
ig.system.context.font="35px cloudy";
ig.system.context.fillStyle="#FFFFFF";
ig.system.context.textAlign="left";
var d=this.pos.x+170,j=this.pos.y+210;
ig.system.context.fillText("Unlock this? ",d,j);
ig.system.context.fillText(this.unlockCost+" Points",d+18,j+50);
ig.system.context.restore();
this.yes.draw(this.pos.x+245,this.pos.y+280);
ig.input.pressed("click")&&1==ig.game.getEntitiesByType(EntityDoor).length&&
this.pointer.pos.x>this.pos.x+245&&(this.pointer.pos.x<this.pos.x+245+this.yes.width&&this.pointer.pos.y>this.pos.y+280&&this.pointer.pos.y<this.pos.y+280+this.yes.height)&&(ig.game.localStorageSupport?ig.game.storage.get("SD-RabbitPoints :")>=this.unlockCost&&(2==c&&ig.game.storage.set("SD-Weapon2Amount :",ig.game.storage.get("SD-Weapon2Amount :")+50),3==c&&ig.game.storage.set("SD-Weapon3Amount :",ig.game.storage.get("SD-Weapon3Amount :")+50),4==c&&ig.game.storage.set("SD-Weapon4Amount :",ig.game.storage.get("SD-Weapon4Amount :")+
50),5==c&&ig.game.storage.set("SD-Weapon5Amount :",ig.game.storage.get("SD-Weapon5Amount :")+50),6==c&&ig.game.storage.set("SD-Weapon6Amount :",ig.game.storage.get("SD-Weapon6Amount :")+50),ig.soundHandler.playSound(ig.soundHandler.SOUNDID.reload),ig.game.storage.set("SD-RabbitPoints :",ig.game.storage.get("SD-RabbitPoints :")-this.unlockCost),this.amount[c]=50):(console.log("doesnt support localstorage"),ig.game.savingVariable.RabbitPoints>=this.unlockCost&&(2==c&&(ig.game.savingVariable.Weapon2Amount+=
50),3==c&&(ig.game.savingVariable.Weapon3Amount+=50),4==c&&(ig.game.savingVariable.Weapon4Amount+=50),5==c&&(ig.game.savingVariable.Weapon5Amount+=50),6==c&&(ig.game.savingVariable.Weapon6Amount+=50),ig.soundHandler.playSound(ig.soundHandler.SOUNDID.reload),ig.game.savingVariable.RabbitPoints-=this.unlockCost,this.amount[c]=50)))
}else b.fillStyle="rgba(0,128,0,1.0)";
b.fillRect(ig.system.width/2-175+100*c+8,ig.system.height-150+(this.weapons.width/2-this.initButtonSize)/2,this.weapons.width-85,this.initButtonSize);

b.restore();
b.drawImage(this.weapons.data,0,69*c,69,69,ig.system.width/2-175+100*c+(this.weapons.width/2-this.initButtonSize)/2,ig.system.height-150+(this.weapons.width/2-this.initButtonSize)/2,this.initButtonSize,this.initButtonSize)
}else b.save(),1<c&&0>=this.amount[c]?(b.fillStyle="rgba(255,0,0,0.6)",ig.system.context.save(),ig.system.context.font="35px cloudy",ig.system.context.fillStyle="#FFFFFF",ig.system.context.textAlign="left",d=this.pos.x+170,j=this.pos.y+210,ig.system.context.fillText("Unlock this? ",
d,j),ig.system.context.fillText(this.unlockCost+" Points",d+18,j+50),ig.system.context.restore(),this.yes.draw(this.pos.x+245,this.pos.y+280),ig.input.pressed("click")&&1==ig.game.getEntitiesByType(EntityDoor).length&&this.pointer.pos.x>this.pos.x+245&&(this.pointer.pos.x<this.pos.x+245+this.yes.width&&this.pointer.pos.y>this.pos.y+280&&this.pointer.pos.y<this.pos.y+280+this.yes.height)&&(ig.game.localStorageSupport?ig.game.storage.get("SD-RabbitPoints :")>=this.unlockCost&&(2==c&&ig.game.storage.set("SD-Weapon2Amount :",
ig.game.storage.get("SD-Weapon2Amount :")+50),3==c&&ig.game.storage.set("SD-Weapon3Amount :",ig.game.storage.get("SD-Weapon3Amount :")+50),4==c&&ig.game.storage.set("SD-Weapon4Amount :",ig.game.storage.get("SD-Weapon4Amount :")+50),5==c&&ig.game.storage.set("SD-Weapon5Amount :",ig.game.storage.get("SD-Weapon5Amount :")+50),6==c&&ig.game.storage.set("SD-Weapon6Amount :",ig.game.storage.get("SD-Weapon6Amount :")+50),ig.soundHandler.playSound(ig.soundHandler.SOUNDID.reload),ig.game.storage.set("SD-RabbitPoints :",
ig.game.storage.get("SD-RabbitPoints :")-this.unlockCost),this.amount[c]=50):(console.log("doesnt support local storage"),ig.game.savingVariable.RabbitPoints>=this.unlockCost&&(2==c&&(ig.game.savingVariable.Weapon2Amount+=50),3==c&&(ig.game.savingVariable.Weapon3Amount+=50),4==c&&(ig.game.savingVariable.Weapon4Amount+=50),5==c&&(ig.game.savingVariable.Weapon5Amount+=50),6==c&&(ig.game.savingVariable.Weapon6Amount+=50),ig.soundHandler.playSound(ig.soundHandler.SOUNDID.reload),ig.game.savingVariable.RabbitPoints-=
this.unlockCost,this.amount[c]=50)))):b.fillStyle="rgba(0,128,0,1.0)",b.fillRect(ig.system.width/2-175+100*c+8-400,ig.system.height-70+(this.weapons.width/2-this.initButtonSize)/2,this.weapons.width-85,this.initButtonSize),b.restore(),b.drawImage(this.weapons.data,0,69*c,69,69,ig.system.width/2-175+100*c-400+(this.weapons.width/2-this.initButtonSize)/2,ig.system.height-70+(this.weapons.width/2-this.initButtonSize)/2,this.initButtonSize,this.initButtonSize);
ig.input.pressed("click")&&1==ig.game.getEntitiesByType(EntityDoor).length&&
(this.pointer.pos.x>ig.system.width/2-175+100*c&&this.pointer.pos.x<ig.system.width/2-175+100*c+100&&this.pointer.pos.y>ig.system.height-150&&this.pointer.pos.y<ig.system.height-80?(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.click),this.bulletType=c,this.initButtonSize=50):this.pointer.pos.x>ig.system.width/2-175+100*c-400&&this.pointer.pos.x<ig.system.width/2-175+100*c-400+100&&(this.pointer.pos.y>ig.system.height-70&&3<c)&&(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.click),this.bulletType=
c,this.initButtonSize=50))
}
},drawLevelUp:function(){
ig.game.localStorageSupport?(0==this.bulletType&&ig.game.storage.isSet("SD-Weapon0Amount :")&&(this.weaponDamage=ig.game.storage.get("SD-RabbitWeapon0-damage :"),this.weaponSpeed=ig.game.storage.get("SD-RabbitWeapon0-speed :"),this.weaponAmount=ig.game.storage.get("SD-Weapon0Amount :"),this.initDamage1=2,this.initSpeed1=10,this.initAmount1=50),1==this.bulletType&&ig.game.storage.isSet("SD-Weapon1Amount :")&&(this.weaponDamage=ig.game.storage.get("SD-RabbitWeapon1-damage :"),
this.weaponSpeed=ig.game.storage.get("SD-RabbitWeapon1-speed :"),this.weaponAmount=ig.game.storage.get("SD-Weapon1Amount :"),this.initDamage1=1,this.initSpeed1=5,this.initAmount1=50),2==this.bulletType&&ig.game.storage.isSet("SD-Weapon2Amount :")&&(this.weaponDamage=ig.game.storage.get("SD-RabbitWeapon2-damage :"),this.weaponSpeed=ig.game.storage.get("SD-RabbitWeapon2-speed :"),this.weaponAmount=ig.game.storage.get("SD-Weapon2Amount :"),this.initDamage1=1,this.initSpeed1=8,this.initAmount1=50),3==
this.bulletType&&ig.game.storage.isSet("SD-Weapon3Amount :")&&(this.weaponDamage=ig.game.storage.get("SD-RabbitWeapon3-damage :"),this.weaponSpeed=ig.game.storage.get("SD-RabbitWeapon3-speed :"),this.weaponAmount=ig.game.storage.get("SD-Weapon3Amount :"),this.initDamage1=1,this.initSpeed1=3,this.initAmount1=50),4==this.bulletType&&ig.game.storage.isSet("SD-Weapon4Amount :")&&(this.weaponDamage=ig.game.storage.get("SD-RabbitWeapon4-damage :"),this.weaponSpeed=ig.game.storage.get("SD-RabbitWeapon4-speed :"),
this.weaponAmount=ig.game.storage.get("SD-Weapon4Amount :"),this.initDamage1=2,this.initSpeed1=10,this.initAmount1=50),5==this.bulletType&&ig.game.storage.isSet("SD-Weapon5Amount :")&&(this.weaponDamage=ig.game.storage.get("SD-RabbitWeapon5-damage :"),this.weaponSpeed=ig.game.storage.get("SD-RabbitWeapon5-speed :"),this.weaponAmount=ig.game.storage.get("SD-Weapon5Amount :"),this.initDamage1=5,this.initSpeed1=4,this.initAmount1=50),6==this.bulletType&&ig.game.storage.isSet("SD-Weapon6Amount :")&&(this.weaponDamage=
ig.game.storage.get("SD-RabbitWeapon6-damage :"),this.weaponSpeed=ig.game.storage.get("SD-RabbitWeapon6-speed :"),this.weaponAmount=ig.game.storage.get("SD-Weapon6Amount :"),this.initDamage1=1,this.initSpeed1=10,this.initAmount1=50)):(console.log("not support local storage"),0==this.bulletType&&(this.weaponDamage=ig.game.savingVariable["RabbitWeapon0-damage"],this.weaponSpeed=ig.game.savingVariable["RabbitWeapon0-speed"],this.weaponAmount=ig.game.savingVariable.Weapon0Amount,this.initDamage1=2,this.initSpeed1=
10,this.initAmount1=50),1==this.bulletType&&(this.weaponDamage=ig.game.savingVariable["RabbitWeapon1-damage"],this.weaponSpeed=ig.game.savingVariable["RabbitWeapon1-speed"],this.weaponAmount=ig.game.savingVariable.Weapon1Amount,this.initDamage1=1,this.initSpeed1=5,this.initAmount1=50),2==this.bulletType&&(this.weaponDamage=ig.game.savingVariable["RabbitWeapon2-damage"],this.weaponSpeed=ig.game.savingVariable["RabbitWeapon2-speed"],this.weaponAmount=ig.game.savingVariable.Weapon2Amount,this.initDamage1=
1,this.initSpeed1=8,this.initAmount1=50),3==this.bulletType&&(this.weaponDamage=ig.game.savingVariable["RabbitWeapon3-damage"],this.weaponSpeed=ig.game.savingVariable["RabbitWeapon3-speed"],this.weaponAmount=ig.game.savingVariable.Weapon3Amount,this.initDamage1=1,this.initSpeed1=3,this.initAmount1=50),4==this.bulletType&&(this.weaponDamage=ig.game.savingVariable["RabbitWeapon4-damage"],this.weaponSpeed=ig.game.savingVariable["RabbitWeapon4-speed"],this.weaponAmount=ig.game.savingVariable.Weapon4Amount,
this.initDamage1=2,this.initSpeed1=10,this.initAmount1=50),5==this.bulletType&&(this.weaponDamage=ig.game.savingVariable["RabbitWeapon5-damage"],this.weaponSpeed=ig.game.savingVariable["RabbitWeapon5-speed"],this.weaponAmount=ig.game.savingVariable.Weapon5Amount,this.initDamage1=5,this.initSpeed1=4,this.initAmount1=50),6==this.bulletType&&(this.weaponDamage=ig.game.savingVariable["RabbitWeapon6-damage"],this.weaponSpeed=ig.game.savingVariable["RabbitWeapon6-speed"],this.weaponAmount=ig.game.savingVariable.Weapon6Amount,
this.initDamage1=1,this.initSpeed1=10,this.initAmount1=50));
this.drawDamage();
this.drawSpeed();
this.drawAmount()
},drawDamage:function(){
var b=ig.system.context;
if(this.weaponDamage&&4!=this.bulletType&&5!=this.bulletType&&6!=this.bulletType&&this.weaponDamage<this.initDamage1+3&&0<this.weaponAmount){
if(b.save(),this.weaponDamage>this.initDamage1?this.levelBar1.draw(this.pos.x+200,this.pos.y+95):this.levelBar2.draw(this.pos.x+200,this.pos.y+95),b.restore(),b.save(),this.weaponDamage>this.initDamage1+
1?this.levelBar1.draw(this.pos.x+250,this.pos.y+95):this.levelBar2.draw(this.pos.x+250,this.pos.y+95),b.restore(),b.save(),this.weaponDamage>this.initDamage1+2?this.levelBar1.draw(this.pos.x+300,this.pos.y+95):this.levelBar2.draw(this.pos.x+300,this.pos.y+95),b.restore(),this.weaponDamage<this.initDamage1+3){
if(this.weaponDamage>this.initDamage1+1)this.weaponCost=300;
else if(this.weaponDamage>this.initDamage1)this.weaponCost=200;
else if(this.weaponDamage=this.initDamage1)this.weaponCost=100;
ig.system.context.save();

ig.system.context.font="20px cloudy";
ig.system.context.fillStyle="#FFFFFF";
ig.system.context.textAlign="left";
ig.system.context.fillText(this.weaponCost+" Points",this.pos.x+206,this.pos.y+170);
ig.system.context.restore();
this.plus.draw(this.pos.x+350,this.pos.y+83);
ig.input.pressed("click")&&1==ig.game.getEntitiesByType(EntityDoor).length&&(ig.game.localStorageSupport?this.pointer.pos.x>this.pos.x+350&&this.pointer.pos.y>this.pos.y+75&&(this.pointer.pos.y<this.pos.y+115&&ig.game.storage.get("SD-RabbitPoints :")>=
this.weaponCost)&&(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.reload),ig.game.storage.set("SD-RabbitPoints :",ig.game.storage.get("SD-RabbitPoints :")-this.weaponCost),0==this.bulletType&&ig.game.storage.set("SD-RabbitWeapon0-damage :",ig.game.storage.get("SD-RabbitWeapon0-damage :")+1),1==this.bulletType&&ig.game.storage.set("SD-RabbitWeapon1-damage :",ig.game.storage.get("SD-RabbitWeapon1-damage :")+1),2==this.bulletType&&ig.game.storage.set("SD-RabbitWeapon2-damage :",ig.game.storage.get("SD-RabbitWeapon2-damage :")+
1),3==this.bulletType&&ig.game.storage.set("SD-RabbitWeapon3-damage :",ig.game.storage.get("SD-RabbitWeapon3-damage :")+1)):(console.log("doesnt support local storage"),this.pointer.pos.x>this.pos.x+350&&this.pointer.pos.y>this.pos.y+75&&(this.pointer.pos.y<this.pos.y+115&&ig.game.savingVariable.RabbitPoints>=this.weaponCost)&&(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.reload),ig.game.savingVariable.RabbitPoints-=this.weaponCost,0==this.bulletType&&(ig.game.savingVariable["RabbitWeapon0-damage"]+=
1),1==this.bulletType&&(ig.game.savingVariable["RabbitWeapon1-damage"]+=1),2==this.bulletType&&(ig.game.savingVariable["RabbitWeapon2-damage"]+=1),3==this.bulletType&&(ig.game.savingVariable["RabbitWeapon3-damage"]+=1))))
}
}else 0<this.weaponAmount&&(this.levelBar1.draw(this.pos.x+200,this.pos.y+95),this.levelBar1.draw(this.pos.x+250,this.pos.y+95),this.levelBar1.draw(this.pos.x+300,this.pos.y+95))
},drawSpeed:function(){
var b=ig.system.context;
if(this.weaponSpeed&&4!=this.bulletType&&5!=this.bulletType&&
6!=this.bulletType&&3!=this.bulletType&&this.weaponSpeed>this.initSpeed1-3&&0<this.weaponAmount){
if(b.save(),this.weaponSpeed<this.initSpeed1?this.levelBar1.draw(this.pos.x+200,this.pos.y+210):this.levelBar2.draw(this.pos.x+200,this.pos.y+210),b.restore(),b.save(),this.weaponSpeed<this.initSpeed1-1?this.levelBar1.draw(this.pos.x+250,this.pos.y+210):this.levelBar2.draw(this.pos.x+250,this.pos.y+210),b.restore(),b.save(),this.weaponSpeed<this.initSpeed1-2?this.levelBar1.draw(this.pos.x+300,this.pos.y+
210):this.levelBar2.draw(this.pos.x+300,this.pos.y+210),b.restore(),this.weaponSpeed>this.initSpeed1-3){
if(this.weaponSpeed>this.initSpeed1+1)this.speedCost=300;
else if(this.weaponSpeed>this.initSpeed1)this.speedCost=200;
else if(this.speedCost=this.initSpeed1)this.speedCost=100;
ig.system.context.save();
ig.system.context.font="20px cloudy";
ig.system.context.fillStyle="#FFFFFF";
ig.system.context.textAlign="left";
ig.system.context.fillText(this.speedCost+" Points",this.pos.x+206,this.pos.y+284);
ig.system.context.restore();

this.plus.draw(this.pos.x+350,this.pos.y+198);
ig.input.pressed("click")&&1==ig.game.getEntitiesByType(EntityDoor).length&&(ig.game.localStorageSupport?this.pointer.pos.x>this.pos.x+350&&this.pointer.pos.y>this.pos.y+205&&(this.pointer.pos.y<this.pos.y+245&&ig.game.storage.get("SD-RabbitPoints :")>=this.speedCost)&&(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.reload),ig.game.storage.set("SD-RabbitPoints :",ig.game.storage.get("SD-RabbitPoints :")-this.speedCost),0==this.bulletType&&ig.game.storage.set("SD-RabbitWeapon0-speed :",
ig.game.storage.get("SD-RabbitWeapon0-speed :")-1),1==this.bulletType&&ig.game.storage.set("SD-RabbitWeapon1-speed :",ig.game.storage.get("SD-RabbitWeapon1-speed :")-1),2==this.bulletType&&ig.game.storage.set("SD-RabbitWeapon2-speed :",ig.game.storage.get("SD-RabbitWeapon2-speed :")-1)):(console.log("doesnt support local storage"),this.pointer.pos.x>this.pos.x+350&&this.pointer.pos.y>this.pos.y+205&&(this.pointer.pos.y<this.pos.y+245&&ig.game.savingVariable.RabbitPoints>=this.speedCost)&&(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.reload),
ig.game.savingVariable.RabbitPoints-=this.speedCost,0==this.bulletType&&(ig.game.savingVariable["RabbitWeapon0-speed"]-=1),1==this.bulletType&&(ig.game.savingVariable["RabbitWeapon1-speed"]-=1),2==this.bulletType&&(ig.game.savingVariable["RabbitWeapon2-speed"]-=1))))
}
}else 0<this.weaponAmount&&(this.levelBar1.draw(this.pos.x+200,this.pos.y+210),this.levelBar1.draw(this.pos.x+250,this.pos.y+210),this.levelBar1.draw(this.pos.x+300,this.pos.y+210))
},drawAmount:function(){
var b=ig.system.context;
if(this.weaponAmount&&
this.weaponAmount<this.initAmount1+150&&0<this.weaponAmount){
if(b.save(),this.weaponAmount>this.initAmount1?this.levelBar1.draw(this.pos.x+200,this.pos.y+325):this.levelBar2.draw(this.pos.x+200,this.pos.y+325),b.restore(),b.save(),this.weaponAmount>this.initAmount1+50?this.levelBar1.draw(this.pos.x+250,this.pos.y+325):this.levelBar2.draw(this.pos.x+250,this.pos.y+325),b.restore(),b.save(),this.weaponAmount>this.initAmount1+100?this.levelBar1.draw(this.pos.x+300,this.pos.y+325):this.levelBar2.draw(this.pos.x+
300,this.pos.y+325),b.restore(),this.weaponAmount<this.initAmount1+150){
if(this.weaponAmount>this.initAmount1+1)this.amountCost=300;
else if(this.weaponAmount>this.initAmount1)this.amountCost=200;
else if(this.weaponAmount=this.initAmount1)this.amountCost=100;
ig.system.context.save();
ig.system.context.font="20px cloudy";
ig.system.context.fillStyle="#FFFFFF";
ig.system.context.textAlign="left";
var b=this.pos.x+206,c=this.pos.y+401;
ig.system.context.fillText(this.amountCost+" Points",b,c);
ig.system.context.restore();

this.plus.draw(this.pos.x+350,this.pos.y+313);
ig.input.pressed("click")&&1==ig.game.getEntitiesByType(EntityDoor).length&&(ig.game.localStorageSupport?this.pointer.pos.x>this.pos.x+350&&this.pointer.pos.y>this.pos.y+340&&(this.pointer.pos.y<this.pos.y+380&&ig.game.storage.get("SD-RabbitPoints :")>=this.amountCost)&&(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.reload),ig.game.storage.set("SD-RabbitPoints :",ig.game.storage.get("SD-RabbitPoints :")-this.amountCost),0==this.bulletType&&ig.game.storage.set("SD-Weapon0Amount :",
ig.game.storage.get("SD-Weapon0Amount :")+50),1==this.bulletType&&ig.game.storage.set("SD-Weapon1Amount :",ig.game.storage.get("SD-Weapon1Amount :")+50),2==this.bulletType&&ig.game.storage.set("SD-Weapon2Amount :",ig.game.storage.get("SD-Weapon2Amount :")+50),3==this.bulletType&&ig.game.storage.set("SD-Weapon3Amount :",ig.game.storage.get("SD-Weapon3Amount :")+50),4==this.bulletType&&ig.game.storage.set("SD-Weapon4Amount :",ig.game.storage.get("SD-Weapon4Amount :")+50),5==this.bulletType&&ig.game.storage.set("SD-Weapon5Amount :",
ig.game.storage.get("SD-Weapon5Amount :")+50),6==this.bulletType&&ig.game.storage.set("SD-Weapon6Amount :",ig.game.storage.get("SD-Weapon6Amount :")+50)):(console.log("doesnt support local storage"),this.pointer.pos.x>this.pos.x+350&&this.pointer.pos.y>this.pos.y+340&&(this.pointer.pos.y<this.pos.y+380&&ig.game.savingVariable.RabbitPoints>=this.amountCost)&&(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.reload),ig.game.savingVariable.RabbitPoints-=this.amountCost,0==this.bulletType&&(ig.game.savingVariable.Weapon0Amount+=
50),1==this.bulletType&&(ig.game.savingVariable.Weapon1Amount+=50),2==this.bulletType&&(ig.game.savingVariable.Weapon2Amount+=50),3==this.bulletType&&(ig.game.savingVariable.Weapon3Amount+=50),4==this.bulletType&&(ig.game.savingVariable.Weapon4Amount+=50),5==this.bulletType&&(ig.game.savingVariable.Weapon5Amount+=50),6==this.bulletType&&(ig.game.savingVariable.Weapon6Amount+=50))))
}
}else 0<this.weaponAmount&&(this.levelBar1.draw(this.pos.x+200,this.pos.y+325),this.levelBar1.draw(this.pos.x+250,this.pos.y+
325),this.levelBar1.draw(this.pos.x+300,this.pos.y+325));
b=ig.system.context;
b.drawImage(this.levelBar.data,0,0,this.levelBar.width,this.levelBar.height,15,this.pos.y+5,this.levelBar.width,this.levelBar.height);
b.drawImage(this.levelBar.data,0,0,this.levelBar.width,this.levelBar.height,15,this.pos.y+5,this.levelBar.width,this.levelBar.height);
b.drawImage(this.levelBar.data,0,0,this.levelBar.width,this.levelBar.height,15,this.pos.y+5,this.levelBar.width,this.levelBar.height);
ig.system.context.restore();

ig.system.context.save();
ig.system.context.font="23px cloudy";
ig.system.context.fillStyle="#e60000";
ig.system.context.textAlign="left";
b=30;
c=this.pos.y+38;
ig.game.localStorageSupport?ig.system.context.fillText(ig.game.storage.get("SD-RabbitPoints :"),b,c):(console.log("doesnt support local storage"),ig.system.context.fillText(ig.game.savingVariable.RabbitPoints,b,c));
ig.system.context.restore();
0==this.bulletType&&(this.drawBackground=this.carrot2);
1==this.bulletType&&(this.drawBackground=this.banana2);

2==this.bulletType&&(this.drawBackground=this.tennis2);
3==this.bulletType&&(this.drawBackground=this.dart2);
4==this.bulletType&&(this.drawBackground=this.plunger2);
5==this.bulletType&&(this.drawBackground=this.baseball2);
6==this.bulletType&&(this.drawBackground=this.rocket2);
this.drawBackground&&this.drawBackground.draw(this.pos.x+30,this.pos.y+70)
}
})
});
ig.baked=!0;

ig.module("game.levels.weapon_desk").requires("impact.image","game.entities.props.weapon-upgrade").defines(function(){
LevelWeapon_desk={
entities:[{
type:"EntityWeaponUpgrade",x:88,y:20
}],layer:[{
name:"new_layer_0",width:20,height:20,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/background/background-desk.png",repeat:!1,preRender:!0,distance:"1",tilesize:32,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20],[21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,
38,39,40],[41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60],[61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80],[81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100],[101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140],[141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160],[161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,
176,177,178,179,180],[181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200],[201,202,203,204,205,206,207,208,209,210,211,212,213,214,215,216,217,218,219,220],[221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260],[261,262,263,264,265,266,267,268,269,270,271,272,273,274,275,276,277,278,279,280],[281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,
299,300],[301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320],[321,322,323,324,325,326,327,328,329,330,331,332,333,334,335,336,337,338,339,340],[341,342,343,344,345,346,347,348,349,350,351,352,353,354,355,356,357,358,359,360],[361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380],[381,382,383,384,385,386,387,388,389,390,391,392,393,394,395,396,397,398,399,400]]
}]
};
LevelWeapon_deskResources=[new ig.Image("media/graphics/game/background/background-desk.png")]
});

ig.baked=!0;

ig.module("game.main").requires("impact.game","plugins.splash-loader","plugins.tween","plugins.url-parameters","plugins.jukebox","plugins.director","plugins.impact-storage","plugins.shock","plugins.scale","plugins.branding.splash","game.entities.branding-logo-placeholder","game.entities.branding-logo","game.entities.button-more-games","game.entities.opening-shield","game.entities.opening-kitty","game.entities.pointer","game.entities.pointer-selector","game.entities.select","game.levels.opening","game.levels.test-desktop",
"game.levels.test-mobile","game.levels.menu_desk","game.levels.menu_tablet","game.levels.game_desk","game.levels.game_tablet","game.levels.weapon_desk").defines(function(){
this.START_OBFUSCATION;
this.FRAMEBREAKER;
MyGame=ig.Game.extend({
level:1,bulletType:0,continueLevel:!1,killedZombie:0,life:3,tutorial:!0,localStorageSupport:!1,savingVariable:{
Weapon0Amount:3E3,Weapon1Amount:50,Weapon2Amount:0,Weapon3Amount:0,Weapon4Amount:0,Weapon5Amount:0,Weapon6Amount:0,RabbitPoints:500,"RabbitWeapon0-speed":10,
"RabbitWeapon1-speed":5,"RabbitWeapon2-speed":8,"RabbitWeapon3-speed":2.5,"RabbitWeapon4-speed":7,"RabbitWeapon5-speed":4,"RabbitWeapon6-speed":10,"RabbitWeapon0-damage":2,"RabbitWeapon1-damage":1,"RabbitWeapon2-damage":1,"RabbitWeapon3-damage":1,"RabbitWeapon4-damage":4,"RabbitWeapon5-damage":10,"RabbitWeapon6-damage":10
},init:function(){
this.setupControls();
this.checkLocalCapability();
this.setupLocalStorage();
this.removeLoadingWheel();
this.injectMobileLink();
this.setupURLParameters();
this.finalize()
},
setupMarketJsGameCenter:function(){
_SETTINGS&&(_SETTINGS.MarketJSGameCenter?(_SETTINGS.MarketJSGameCenter.Activator.Enabled&&_SETTINGS.MarketJSGameCenter.Activator.Position&&(console.log("MarketJSGameCenter activator settings present ...."),$(".gamecenter-activator").css("top",_SETTINGS.MarketJSGameCenter.Activator.Position.Top),$(".gamecenter-activator").css("left",_SETTINGS.MarketJSGameCenter.Activator.Position.Left)),$(".gamecenter-activator").show()):console.log("MarketJSGameCenter settings not defined in game settings"))
},
initSfx:function(){

},checkLocalCapability:function(){
try{
return localStorage.setItem("test","test"),localStorage.removeItem("test"),this.localStorageSupport="localStorage"in window&&null!==window.localStorage
}catch(b){
return this.localStorageSupport
}
},crashSound:function(){
this.crashPlay||(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.crash),this.crashPlay=!0)
},hittedSound:function(){
this.hitted||(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.explore),this.hitted=!0)
},finalize:function(){
ig.ua.mobile?
ig.game.showOverlay(["play"]):ig.game.startGame();
sizeHandler()
},injectMobileLink:function(){
$("#play").attr("onclick","ig.game.pressPlay();
ig.soundHandler.staticSound.play();
")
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
},setupLocalStorage:function(){
this.storage=this.localStorageSupport?new ig.Storage:this.savingVariable
},startGame:function(){
this.resetPlayerStats();

this.director=ig.ua.mobile?new ig.Director(this,[LevelOpening,LevelMenu_tablet,LevelGame_tablet,LevelWeapon_desk]):new ig.Director(this,[LevelOpening,LevelMenu_desk,LevelGame_desk,LevelWeapon_desk]);
if(_SETTINGS.Branding.Splash.Enabled)try{
this.branding=new ig.BrandingSplash
}catch(b){
console.log(b),console.log("Loading original levels ..."),this.director.loadLevel(this.director.currentLevel)
}else this.director.loadLevel(this.director.currentLevel);
ig.soundHandler.playBackgroundMusic()
},fpsCount:function(){
this.fpsTimer||
(this.fpsTimer=new ig.Timer(1));
this.fpsTimer&&0>this.fpsTimer.delta()?null!=this.fpsCounter?this.fpsCounter++:this.fpsCounter=0:(ig.game.fps=this.fpsCounter,this.fpsCounter=0,this.fpsTimer.reset())
},endGame:function(){
console.log("End game");
ig.soundHandler.stopBackgroundMusic();
ig.ua.mobile&&_SETTINGS.Ad.Mobile.End.Enabled&&MobileAdInGameEnd.Initialize()
},resetPlayerStats:function(){
ig.log("resetting player stats ...");
this.playerStats={
id:this.playerStats?this.playerStats.id:null
}
},setupControls:function(){
ig.input.unbindAll();

ig.input.initMouse();
ig.input.bind(ig.KEY.MOUSE1,"click")
},setupURLParameters:function(){
this.setupURLParameters=new ig.UrlParameters
},pressPlay:function(){
this.hideOverlay(["play"]);
this.startGame();
ig.ua.mobile&&_SETTINGS.Ad.Mobile.Footer.Enabled&&MobileAdInGameFooter.Initialize();
ig.ua.mobile&&_SETTINGS.Ad.Mobile.Header.Enabled&&MobileAdInGameHeader.Initialize()
},pauseGame:function(){
ig.system.stopRunLoop.call(ig.system);
console.log("Game Paused")
},resumeGame:function(){
ig.system.startRunLoop.call(ig.system);

console.log("Game Resumed")
},showOverlay:function(b){
for(i=0;
i<b.length;
i++)$("#"+b[i])&&$("#"+b[i]).show(),document.getElementById(b[i])&&(document.getElementById(b[i]).style.visibility="visible")
},hideOverlay:function(b){
for(i=0;
i<b.length;
i++)$("#"+b[i])&&$("#"+b[i]).hide(),document.getElementById(b[i])&&(document.getElementById(b[i]).style.visibility="hidden")
},update:function(){
if(this.paused)for(var b=0;
b<this.entities.length;
b++)this.entities[b].ignorePause&&this.entities[b].update();
else this.parent(),
ig.ua.mobile&&ig.soundHandler&&ig.soundHandler.forceLoopBGM()
},draw:function(){
this.parent();
this.dctf()
},dctf:function(){
this.COPYRIGHT
},drawDebug:function(){
if(!ig.global.wm&&(this.debugEnable(),this.viewDebug&&(ig.system.context.fillStyle="#000000",ig.system.context.globalAlpha=0.35,ig.system.context.fillRect(0,0,ig.system.width/4,ig.system.height),ig.system.context.globalAlpha=1,this.debug&&0<this.debug.length)))for(i=0;
i<this.debug.length;
i++)ig.system.context.font="10px Arial",ig.system.context.fillStyle=
"#ffffff",ig.system.context.fillText(this.debugLine-this.debug.length+i+": "+this.debug[i],10,50+10*i)
},debugCL:function(b){
this.debug?(50>this.debug.length||this.debug.splice(0,1),this.debug.push(b),this.debugLine++):(this.debug=[],this.debugLine=1,this.debug.push(b));
console.log(b)
},debugEnable:function(){
ig.input.pressed("click")&&(this.debugEnableTimer=new ig.Timer(2));
this.debugEnableTimer&&0>this.debugEnableTimer.delta()?ig.input.released("click")&&(this.debugEnableTimer=null):this.debugEnableTimer&&
0<this.debugEnableTimer.delta()&&(this.debugEnableTimer=null,this.viewDebug=this.viewDebug?!1:!0)
}
});
var b=getQueryVariable("device");
if(b)switch(b){
case "mobile":console.log("serving mobile version ...");
ig.ua.mobile=!0;
break;
case "desktop":console.log("serving desktop version ...");
ig.ua.mobile=!1;
break;
default:console.log("serving universal version ...")
}else console.log("serving universal version ...");
if(b=getQueryVariable("force-rotate"))switch(b){
case "portrait":console.log("force rotate to portrait");

window.orientation=0;
break;
case "landscape":console.log("force rotate to horizontal");
window.orientation=90;
break;
default:alert("wrong command/type in param force-rotate. Defaulting value to portrait"),window.orientation=0
}ig.ua.mobile?(ig.Sound.enabled=!1,ig.main("#canvas",MyGame,60,mobileWidth,mobileHeight,1,ig.SplashLoader)):ig.main("#canvas",MyGame,60,desktopWidth,desktopHeight,1,ig.SplashLoader);
ig.ua.mobile&&orientationHandler();
sizeHandler();
fixSamsungHandler();
this.DOMAINLOCK_BREAKOUT_ATTEMPT;

this.END_OBFUSCATION
});

