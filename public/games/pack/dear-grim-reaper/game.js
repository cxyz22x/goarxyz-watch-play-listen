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
SelectPlayer:"Select Player",Win:"You win!",Lose:"You lose!",Score:"Score",Time:"Time",question1:"WHAT'S YOUR DATE OF BIRTH?",
questionList:[{
question:"WHAT IS YOUR WEIGHT?",answer:["SLIM","NORMAL","OVERWEIGHT","CORPULENT"]
},{
question:"WHICH CONTINENT DO YOU LIVE ON?",answer:["EUROPE","AMERICA","AUSTRALIA","ASIA"]
},{
question:"HOW MUCH DO YOU SLEEP?",answer:["LESS THAN 6 HOURS","6-7 HOURS","8+ HOURS"]
},{
question:"DO YOU DRINK?",answer:["NO","I DRINK SOCIALLY","I LOVE ALCOHOL","ALL DAY EVERY DAY"]
},{
question:"DO YOU SMOKE?",answer:["NO","I SMOKE SOCIALLY","6 PACKS DAILY"]
},{
question:"DO YOU EAT FRUITS AND VEGGIES?",answer:["NO",
"SOMETIMES","ALL DAY EVERY DAY"]
},{
question:"DO YOU DO ANY SPORTS?",answer:["NO","ONCE PER WEEK","2-3 TIMES PER WEEK"]
},{
question:"WHAT IS YOUR LIFESTYLE?",answer:["VERY OUTGOING","NORMAL","COUCH POTATO"]
},{
question:"DO YOU FEEL ANY STRESS?",answer:["NOPE","YES"]
},{
question:"ARE YOU REALLY HAPPY?",answer:["NO","LIFE IS OK","VERY HAPPY"]
},{
question:"ARE YOU BALD?",answer:["NO","YES"]
}]
},Results:{
Result:"YOU HAVE ",Result1:"YOU HAVE ",Result2:"YOU WILL LIVE UNTIL ",Result3:"WOW YOU LOOK SO YOUNG FOR ",
"Result3.1":"SOMEONE WHO IS ",Title:"I'LL SEE YOU THEN",Result00:" MORE YEARS LEFT.",Result11:" MORE DAYS LEFT.",Result22:" YEARS OLD.",Result4:"0 MORE YEARS LEFT.",Result5:"0 MORE DAYS LEFT.",Result6:"0 YEARS OLD."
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
function d(b,q,s){
if(s===c&&1===b.nodeType)if(s="data-"+q.replace(tc,"-$1").toLowerCase(),s=b.getAttribute(s),"string"==typeof s){
try{
s="true"===s?!0:"false"===s?!1:"null"===s?null:+s+""===s?+s:uc.test(s)?f.parseJSON(s):s
}catch(d){

}f.data(b,q,s)
}else s=c;
return s
}function e(b){
for(var q in b)if(!("data"===q&&f.isEmptyObject(b[q]))&&"toJSON"!==q)return!1;
return!0
}function g(){
return!1
}function l(){
return!0
}function z(b){
return!b||!b.parentNode||11===b.parentNode.nodeType
}function n(b,
q){
do b=b[q];
while(b&&1!==b.nodeType);
return b
}function x(b,q,c){
q=q||0;
if(f.isFunction(q))return f.grep(b,function(b,v){
return!!q.call(b,v,b)===c
});
if(q.nodeType)return f.grep(b,function(b){
return b===q===c
});
if("string"==typeof q){
var d=f.grep(b,function(b){
return 1===b.nodeType
});
if(vc.test(q))return f.filter(q,d,!c);
q=f.filter(q,d)
}return f.grep(b,function(b){
return 0<=f.inArray(b,q)===c
})
}function C(b){
var q=yb.split("|");
b=b.createDocumentFragment();
if(b.createElement)for(;
q.length;
)b.createElement(q.pop());

return b
}function t(b,q){
if(1===q.nodeType&&f.hasData(b)){
var c,d,r;
d=f._data(b);
var B=f._data(q,d),j=d.events;
if(j)for(c in delete B.handle,B.events={

},j){
d=0;
for(r=j[c].length;
d<r;
d++)f.event.add(q,c,j[c][d])
}B.data&&(B.data=f.extend({

},B.data))
}
}function A(b,q){
var c;
1===q.nodeType&&(q.clearAttributes&&q.clearAttributes(),q.mergeAttributes&&q.mergeAttributes(b),c=q.nodeName.toLowerCase(),"object"===c?(q.parentNode&&(q.outerHTML=b.outerHTML),f.support.html5Clone&&b.innerHTML&&!f.trim(q.innerHTML)&&
(q.innerHTML=b.innerHTML)):"input"===c&&zb.test(b.type)?(q.defaultChecked=q.checked=b.checked,q.value!==b.value&&(q.value=b.value)):"option"===c?q.selected=b.defaultSelected:"input"===c||"textarea"===c?q.defaultValue=b.defaultValue:"script"===c&&q.text!==b.text&&(q.text=b.text),q.removeAttribute(f.expando))
}function E(b){
return"undefined"!=typeof b.getElementsByTagName?b.getElementsByTagName("*"):"undefined"!=typeof b.querySelectorAll?b.querySelectorAll("*"):[]
}function F(b){
zb.test(b.type)&&(b.defaultChecked=
b.checked)
}function m(b,q){
if(q in b)return q;
for(var c=q.charAt(0).toUpperCase()+q.slice(1),d=q,f=Ab.length;
f--;
)if(q=Ab[f]+c,q in b)return q;
return d
}function p(b,q){
return b=q||b,"none"===f.css(b,"display")||!f.contains(b.ownerDocument,b)
}function y(b,q){
for(var c,d,r=[],B=0,j=b.length;
B<j;
B++)c=b[B],c.style&&(r[B]=f._data(c,"olddisplay"),q?(!r[B]&&"none"===c.style.display&&(c.style.display=""),""===c.style.display&&p(c)&&(r[B]=f._data(c,"olddisplay",xa(c.nodeName)))):(d=P(c,"display"),!r[B]&&
"none"!==d&&f._data(c,"olddisplay",d)));
for(B=0;
B<j;
B++)if(c=b[B],c.style&&(!q||"none"===c.style.display||""===c.style.display))c.style.display=q?r[B]||"":"none";
return b
}function M(b,c,s){
return(b=wc.exec(c))?Math.max(0,b[1]-(s||0))+(b[2]||"px"):c
}function Q(b,c,s,d){
c=s===(d?"border":"content")?4:"width"===c?1:0;
for(var r=0;
4>c;
c+=2)"margin"===s&&(r+=f.css(b,s+ea[c],!0)),d?("content"===s&&(r-=parseFloat(P(b,"padding"+ea[c]))||0),"margin"!==s&&(r-=parseFloat(P(b,"border"+ea[c]+"Width"))||0)):(r+=
parseFloat(P(b,"padding"+ea[c]))||0,"padding"!==s&&(r+=parseFloat(P(b,"border"+ea[c]+"Width"))||0));
return r
}function L(b,c,s){
var d="width"===c?b.offsetWidth:b.offsetHeight,r=!0,B=f.support.boxSizing&&"border-box"===f.css(b,"boxSizing");
if(0>=d||null==d){
d=P(b,c);
if(0>d||null==d)d=b.style[c];
if(ya.test(d))return d;
r=B&&(f.support.boxSizingReliable||d===b.style[c]);
d=parseFloat(d)||0
}return d+Q(b,c,s||(B?"border":"content"),r)+"px"
}function xa(b){
if(Ya[b])return Ya[b];
var c=f("<"+b+">").appendTo(D.body),
s=c.css("display");
c.remove();
if("none"===s||""===s){
la=D.body.appendChild(la||f.extend(D.createElement("iframe"),{
frameBorder:0,width:0,height:0
}));
if(!ma||!la.createElement)ma=(la.contentWindow||la.contentDocument).document,ma.write("<!doctype html><html><body>"),ma.close();
c=ma.body.appendChild(ma.createElement(b));
s=P(c,"display");
D.body.removeChild(la)
}return Ya[b]=s,s
}function za(b,c,s,d){
var r;
if(f.isArray(c))f.each(c,function(c,q){
s||xc.test(b)?d(b,q):za(b+"["+("object"==typeof q?c:"")+"]",
q,s,d)
});
else if(!s&&"object"===f.type(c))for(r in c)za(b+"["+r+"]",c[r],s,d);
else d(b,c)
}function J(b){
return function(c,s){
"string"!=typeof c&&(s=c,c="*");
var d,r,B=c.toLowerCase().split(fa),j=0,e=B.length;
if(f.isFunction(s))for(;
j<e;
j++)d=B[j],(r=/^\+/.test(d))&&(d=d.substr(1)||"*"),d=b[d]=b[d]||[],d[r?"unshift":"push"](s)
}
}function V(b,q,s,d,f,B){
f=f||q.dataTypes[0];
B=B||{

};
B[f]=!0;
var j;
f=b[f];
for(var e=0,m=f?f.length:0,g=b===$a;
e<m&&(g||!j);
e++)j=f[e](q,s,d),"string"==typeof j&&(!g||B[j]?j=
c:(q.dataTypes.unshift(j),j=V(b,q,s,d,j,B)));
return(g||!j)&&!B["*"]&&(j=V(b,q,s,d,"*",B)),j
}function Bb(b,q){
var s,d,r=f.ajaxSettings.flatOptions||{

};
for(s in q)q[s]!==c&&((r[s]?b:d||(d={

}))[s]=q[s]);
d&&f.extend(!0,b,d)
}function Aa(){
try{
return new b.XMLHttpRequest
}catch(v){

}
}function ra(){
return setTimeout(function(){
Ba=c
},0),Ba=f.now()
}function Cb(b,c,s){
var d,r=0,B=Ca.length,j=f.Deferred().always(function(){
delete e.elem
}),e=function(){
for(var c=Ba||ra(),c=Math.max(0,g.startTime+g.duration-c),
q=1-(c/g.duration||0),d=0,s=g.tweens.length;
d<s;
d++)g.tweens[d].run(q);
return j.notifyWith(b,[g,q,c]),1>q&&s?c:(j.resolveWith(b,[g]),!1)
},g=j.promise({
elem:b,props:f.extend({

},c),opts:f.extend(!0,{
specialEasing:{

}
},s),originalProperties:c,originalOptions:s,startTime:Ba||ra(),duration:s.duration,tweens:[],createTween:function(c,q){
var d=f.Tween(b,g.opts,c,q,g.opts.specialEasing[c]||g.opts.easing);
return g.tweens.push(d),d
},stop:function(c){
for(var q=0,d=c?g.tweens.length:0;
q<d;
q++)g.tweens[q].run(1);

return c?j.resolveWith(b,[g,c]):j.rejectWith(b,[g,c]),this
}
});
c=g.props;
s=g.opts.specialEasing;
var m,p,R,n;
for(d in c)if(m=f.camelCase(d),p=s[m],R=c[d],f.isArray(R)&&(p=R[1],R=c[d]=R[0]),d!==m&&(c[m]=R,delete c[d]),(n=f.cssHooks[m])&&"expand"in n)for(d in R=n.expand(R),delete c[m],R)d in c||(c[d]=R[d],s[d]=p);
else s[m]=p;
for(;
r<B;
r++)if(d=Ca[r].call(g,b,c,g.opts))return d;
var l=g;
f.each(c,function(b,v){
for(var c=(sa[b]||[]).concat(sa["*"]),q=0,d=c.length;
q<d&&!c[q].call(l,b,v);
q++);

});
return f.isFunction(g.opts.start)&&
g.opts.start.call(b,g),f.fx.timer(f.extend(e,{
anim:g,queue:g.opts.queue,elem:b
})),g.progress(g.opts.progress).done(g.opts.done,g.opts.complete).fail(g.opts.fail).always(g.opts.always)
}function S(b,c,d,f,r){
return new S.prototype.init(b,c,d,f,r)
}function Da(b,c){
var d,f={
height:b
},r=0;
for(c=c?1:0;
4>r;
r+=2-c)d=ea[r],f["margin"+d]=f["padding"+d]=b;
return c&&(f.opacity=f.width=b),f
}function Db(b){
return f.isWindow(b)?b:9===b.nodeType?b.defaultView||b.parentWindow:!1
}var Eb,Ea,D=b.document,zc=b.location,
Ac=b.navigator,Bc=b.jQuery,Cc=b.$,Fb=Array.prototype.push,aa=Array.prototype.slice,Gb=Array.prototype.indexOf,Dc=Object.prototype.toString,bb=Object.prototype.hasOwnProperty,cb=String.prototype.trim,f=function(b,c){
return new f.fn.init(b,c,Eb)
},Fa=/[\-+]?(?:\d*\.|)\d+(?:[eE][\-+]?\d+|)/.source,Ec=/\S/,fa=/\s+/,Fc=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,Gc=/^(?:[^#<]*(<[\w\W]+>)[^>]*$|#([\w\-]*)$)/,Hb=/^<(\w+)\s*\/?>(?:<\/\1>|)$/,Hc=/^[\],:{

}\s]*$/,Ic=/(?:^|:|,)(?:\s*\[)+/g,Jc=/\\(?:["\\\/bfnrt]|u[\da-fA-F]{
4
})/g,
Kc=/"[^"\\\r\n]*"|true|false|null|-?(?:\d\d*\.|)\d+(?:[eE][\-+]?\d+|)/g,Lc=/^-ms-/,Mc=/-([\da-z])/gi,Nc=function(b,c){
return(c+"").toUpperCase()
},Ga=function(){
D.addEventListener?(D.removeEventListener("DOMContentLoaded",Ga,!1),f.ready()):"complete"===D.readyState&&(D.detachEvent("onreadystatechange",Ga),f.ready())
},Ib={

};
f.fn=f.prototype={
constructor:f,init:function(b,q,d){
var u,r;
if(!b)return this;
if(b.nodeType)return this.context=this[0]=b,this.length=1,this;
if("string"==typeof b){
"<"===b.charAt(0)&&
">"===b.charAt(b.length-1)&&3<=b.length?u=[null,b,null]:u=Gc.exec(b);
if(u&&(u[1]||!q)){
if(u[1])return q=q instanceof f?q[0]:q,r=q&&q.nodeType?q.ownerDocument||q:D,b=f.parseHTML(u[1],r,!0),Hb.test(u[1])&&f.isPlainObject(q)&&this.attr.call(b,q,!0),f.merge(this,b);
if((q=D.getElementById(u[2]))&&q.parentNode){
if(q.id!==u[2])return d.find(b);
this.length=1;
this[0]=q
}return this.context=D,this.selector=b,this
}return!q||q.jquery?(q||d).find(b):this.constructor(q).find(b)
}return f.isFunction(b)?d.ready(b):
(b.selector!==c&&(this.selector=b.selector,this.context=b.context),f.makeArray(b,this))
},selector:"",jquery:"1.8.2",length:0,size:function(){
return this.length
},toArray:function(){
return aa.call(this)
},get:function(b){
return null==b?this.toArray():0>b?this[this.length+b]:this[b]
},pushStack:function(b,c,d){
b=f.merge(this.constructor(),b);
return b.prevObject=this,b.context=this.context,"find"===c?b.selector=this.selector+(this.selector?" ":"")+d:c&&(b.selector=this.selector+"."+c+"("+d+")"),b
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
return this.pushStack(aa.apply(this,arguments),"slice",aa.call(arguments).join(","))
},map:function(b){
return this.pushStack(f.map(this,function(c,d){
return b.call(c,d,c)
}))
},end:function(){
return this.prevObject||this.constructor(null)
},push:Fb,sort:[].sort,splice:[].splice
};

f.fn.init.prototype=f.fn;
f.extend=f.fn.extend=function(){
var b,q,d,u,r,B,j=arguments[0]||{

},e=1,g=arguments.length,m=!1;
"boolean"==typeof j&&(m=j,j=arguments[1]||{

},e=2);
"object"!=typeof j&&!f.isFunction(j)&&(j={

});
for(g===e&&(j=this,--e);
e<g;
e++)if(null!=(b=arguments[e]))for(q in b)d=j[q],u=b[q],j!==u&&(m&&u&&(f.isPlainObject(u)||(r=f.isArray(u)))?(r?(r=!1,B=d&&f.isArray(d)?d:[]):B=d&&f.isPlainObject(d)?d:{

},j[q]=f.extend(m,B,u)):u!==c&&(j[q]=u));
return j
};
f.extend({
noConflict:function(v){
return b.$===
f&&(b.$=Cc),v&&b.jQuery===f&&(b.jQuery=Bc),f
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
}catch(q){
return!1
}for(var d in b);
return d===c||bb.call(b,d)
},isEmptyObject:function(b){
for(var c in b)return!1;
return!0
},error:function(b){
throw Error(b);

},parseHTML:function(b,c,d){
var u;
return!b||"string"!=typeof b?null:
("boolean"==typeof c&&(d=c,c=0),c=c||D,(u=Hb.exec(b))?[c.createElement(u[1])]:(u=f.buildFragment([b],c,d?null:[]),f.merge([],(u.cacheable?f.clone(u.fragment):u.fragment).childNodes)))
},parseJSON:function(v){
if(!v||"string"!=typeof v)return null;
v=f.trim(v);
if(b.JSON&&b.JSON.parse)return b.JSON.parse(v);
if(Hc.test(v.replace(Jc,"@").replace(Kc,"]").replace(Ic,"")))return(new Function("return "+v))();
f.error("Invalid JSON: "+v)
},parseXML:function(v){
var q,d;
if(!v||"string"!=typeof v)return null;
try{
b.DOMParser?
(d=new DOMParser,q=d.parseFromString(v,"text/xml")):(q=new ActiveXObject("Microsoft.XMLDOM"),q.async="false",q.loadXML(v))
}catch(u){
q=c
}return(!q||!q.documentElement||q.getElementsByTagName("parsererror").length)&&f.error("Invalid XML: "+v),q
},noop:function(){

},globalEval:function(v){
v&&Ec.test(v)&&(b.execScript||function(v){
b.eval.call(b,v)
})(v)
},camelCase:function(b){
return b.replace(Lc,"ms-").replace(Mc,Nc)
},nodeName:function(b,c){
return b.nodeName&&b.nodeName.toLowerCase()===c.toLowerCase()
},
each:function(b,q,d){
var u,r=0,B=b.length,j=B===c||f.isFunction(b);
if(d)if(j)for(u in b){
if(!1===q.apply(b[u],d))break
}else for(;
r<B&&!1!==q.apply(b[r++],d);
);
else if(j)for(u in b){
if(!1===q.call(b[u],u,b[u]))break
}else for(;
r<B&&!1!==q.call(b[r],r,b[r++]);
);
return b
},trim:cb&&!cb.call("\ufeff\u00a0")?function(b){
return null==b?"":cb.call(b)
}:function(b){
return null==b?"":(b+"").replace(Fc,"")
},makeArray:function(b,c){
var d,u=c||[];
return null!=b&&(d=f.type(b),null==b.length||"string"===d||"function"===
d||"regexp"===d||f.isWindow(b)?Fb.call(u,b):f.merge(u,b)),u
},inArray:function(b,c,d){
var f;
if(c){
if(Gb)return Gb.call(c,b,d);
f=c.length;
for(d=d?0>d?Math.max(0,f+d):d:0;
d<f;
d++)if(d in c&&c[d]===b)return d
}return-1
},merge:function(b,q){
var d=q.length,f=b.length,r=0;
if("number"==typeof d)for(;
r<d;
r++)b[f++]=q[r];
else for(;
q[r]!==c;
)b[f++]=q[r++];
return b.length=f,b
},grep:function(b,c,d){
var f,r=[],B=0,j=b.length;
for(d=!!d;
B<j;
B++)f=!!c(b[B],B),d!==f&&r.push(b[B]);
return r
},map:function(b,q,d){
var u,
r,B=[],j=0,e=b.length;
if(b instanceof f||e!==c&&"number"==typeof e&&(0<e&&b[0]&&b[e-1]||0===e||f.isArray(b)))for(;
j<e;
j++)u=q(b[j],j,d),null!=u&&(B[B.length]=u);
else for(r in b)u=q(b[r],r,d),null!=u&&(B[B.length]=u);
return B.concat.apply([],B)
},guid:1,proxy:function(b,q){
var d,u,r;
return"string"==typeof q&&(d=b[q],q=b,b=d),f.isFunction(b)?(u=aa.call(arguments,2),r=function(){
return b.apply(q,u.concat(aa.call(arguments)))
},r.guid=b.guid=b.guid||f.guid++,r):c
},access:function(b,q,d,u,r,B,j){
var e,g=
null==d,m=0,p=b.length;
if(d&&"object"==typeof d){
for(m in d)f.access(b,q,m,d[m],1,B,u);
r=1
}else if(u!==c){
e=j===c&&f.isFunction(u);
g&&(e?(e=q,q=function(b,v,c){
return e.call(f(b),c)
}):(q.call(b,u),q=null));
if(q)for(;
m<p;
m++)q(b[m],d,e?u.call(b[m],m,q(b[m],d)):u,j);
r=1
}return r?b:g?q.call(b):p?q(b[0],d):B
},now:function(){
return(new Date).getTime()
}
});
f.ready.promise=function(v){
if(!Ea)if(Ea=f.Deferred(),"complete"===D.readyState)setTimeout(f.ready,1);
else if(D.addEventListener)D.addEventListener("DOMContentLoaded",
Ga,!1),b.addEventListener("load",f.ready,!1);
else{
D.attachEvent("onreadystatechange",Ga);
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
}return Ea.promise(v)
};
f.each("Boolean Number String Function Array Date RegExp Object".split(" "),function(b,c){
Ib["[object "+c+"]"]=c.toLowerCase()
});
Eb=f(D);
var Jb={

};
f.Callbacks=function(b){
var q;
if("string"==
typeof b){
if(!(q=Jb[b])){
q=b;
var d=Jb[q]={

};
q=(f.each(q.split(fa),function(b,v){
d[v]=!0
}),d)
}
}else q=f.extend({

},b);
b=q;
var u,r,e,j,g,m,p=[],n=!b.once&&[],R=function(c){
u=b.memory&&c;
r=!0;
m=j||0;
j=0;
g=p.length;
for(e=!0;
p&&m<g;
m++)if(!1===p[m].apply(c[0],c[1])&&b.stopOnFalse){
u=!1;
break
}e=!1;
p&&(n?n.length&&R(n.shift()):u?p=[]:l.disable())
},l={
add:function(){
if(p){
var c=p.length;
(function yc(c){
f.each(c,function(c,q){
var d=f.type(q);
"function"===d&&(!b.unique||!l.has(q))?p.push(q):q&&q.length&&"string"!==
d&&yc(q)
})
})(arguments);
e?g=p.length:u&&(j=c,R(u))
}return this
},remove:function(){
return p&&f.each(arguments,function(b,v){
for(var c;
-1<(c=f.inArray(v,p,c));
)p.splice(c,1),e&&(c<=g&&g--,c<=m&&m--)
}),this
},has:function(b){
return-1<f.inArray(b,p)
},empty:function(){
return p=[],this
},disable:function(){
return p=n=u=c,this
},disabled:function(){
return!p
},lock:function(){
return n=c,u||l.disable(),this
},locked:function(){
return!n
},fireWith:function(b,v){
return v=v||[],v=[b,v.slice?v.slice():v],p&&(!r||n)&&
(e?n.push(v):R(v)),this
},fire:function(){
return l.fireWith(this,arguments),this
},fired:function(){
return!!r
}
};
return l
};
f.extend({
Deferred:function(b){
var c=[["resolve","done",f.Callbacks("once memory"),"resolved"],["reject","fail",f.Callbacks("once memory"),"rejected"],["notify","progress",f.Callbacks("memory")]],d="pending",u={
state:function(){
return d
},always:function(){
return r.done(arguments).fail(arguments),this
},then:function(){
var b=arguments;
return f.Deferred(function(v){
f.each(c,function(c,
q){
var d=q[0],s=b[c];
r[q[1]](f.isFunction(s)?function(){
var b=s.apply(this,arguments);
b&&f.isFunction(b.promise)?b.promise().done(v.resolve).fail(v.reject).progress(v.notify):v[d+"With"](this===r?v:this,[b])
}:v[d])
});
b=null
}).promise()
},promise:function(b){
return null!=b?f.extend(b,u):u
}
},r={

};
return u.pipe=u.then,f.each(c,function(b,v){
var f=v[2],e=v[3];
u[v[1]]=f.add;
e&&f.add(function(){
d=e
},c[b^1][2].disable,c[2][2].lock);
r[v[0]]=f.fire;
r[v[0]+"With"]=f.fireWith
}),u.promise(r),b&&b.call(r,r),r
},
when:function(b){
var c=0,d=aa.call(arguments),u=d.length,r=1!==u||b&&f.isFunction(b.promise)?u:0,e=1===r?b:f.Deferred(),j=function(b,v,c){
return function(q){
v[b]=this;
c[b]=1<arguments.length?aa.call(arguments):q;
c===g?e.notifyWith(v,c):--r||e.resolveWith(v,c)
}
},g,m,p;
if(1<u){
g=Array(u);
m=Array(u);
for(p=Array(u);
c<u;
c++)d[c]&&f.isFunction(d[c].promise)?d[c].promise().done(j(c,p,d)).fail(e.reject).progress(j(c,m,g)):--r
}return r||e.resolveWith(p,d),e.promise()
}
});
var Oc=f,db,O,Ha,ga,Ia,Ja,T,ha,Ka,eb,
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
T=K.getElementsByTagName("input")[0];
O={
leadingWhitespace:3===K.firstChild.nodeType,tbody:!K.getElementsByTagName("tbody").length,htmlSerialize:!!K.getElementsByTagName("link").length,
style:/top/.test(ga.getAttribute("style")),hrefNormalized:"/a"===ga.getAttribute("href"),opacity:/^0.5/.test(ga.style.opacity),cssFloat:!!ga.style.cssFloat,checkOn:"on"===T.value,optSelected:Ja.selected,getSetAttribute:"t"!==K.className,enctype:!!D.createElement("form").enctype,html5Clone:"<:nav></:nav>"!==D.createElement("nav").cloneNode(!0).outerHTML,boxModel:"CSS1Compat"===D.compatMode,submitBubbles:!0,changeBubbles:!0,focusinBubbles:!1,deleteExpando:!0,noCloneEvent:!0,inlineBlockNeedsLayout:!1,
shrinkWrapBlocks:!1,reliableMarginRight:!0,boxSizingReliable:!0,pixelPosition:!1
};
T.checked=!0;
O.noCloneChecked=T.cloneNode(!0).checked;
Ia.disabled=!0;
O.optDisabled=!Ja.disabled;
try{
delete K.test
}catch(Qd){
O.deleteExpando=!1
}!K.addEventListener&&K.attachEvent&&K.fireEvent&&(K.attachEvent("onclick",Kb=function(){
O.noCloneEvent=!1
}),K.cloneNode(!0).fireEvent("onclick"),K.detachEvent("onclick",Kb));
T=D.createElement("input");
T.value="t";
T.setAttribute("type","radio");
O.radioValue="t"===T.value;
T.setAttribute("checked",
"checked");
T.setAttribute("name","t");
K.appendChild(T);
ha=D.createDocumentFragment();
ha.appendChild(K.lastChild);
O.checkClone=ha.cloneNode(!0).cloneNode(!0).lastChild.checked;
O.appendChecked=T.checked;
ha.removeChild(T);
ha.appendChild(K);
if(K.attachEvent)for(eb in{
submit:!0,change:!0,focusin:!0
})Ka="on"+eb,(ta=Ka in K)||(K.setAttribute(Ka,"return;
"),ta="function"==typeof K[Ka]),O[eb+"Bubbles"]=ta;
db=(f(function(){
var v,c,d,f,r=D.getElementsByTagName("body")[0];
r&&(v=D.createElement("div"),v.style.cssText=
"visibility:hidden;
border:0;
width:0;
height:0;
position:static;
top:0;
margin-top:1px",r.insertBefore(v,r.firstChild),c=D.createElement("div"),v.appendChild(c),c.innerHTML="<table><tr><td></td><td>t</td></tr></table>",d=c.getElementsByTagName("td"),d[0].style.cssText="padding:0;
margin:0;
border:0;
display:none",ta=0===d[0].offsetHeight,d[0].style.display="",d[1].style.display="none",O.reliableHiddenOffsets=ta&&0===d[0].offsetHeight,c.innerHTML="",c.style.cssText="box-sizing:border-box;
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
zoom:1",O.inlineBlockNeedsLayout=3===c.offsetWidth,c.style.display="block",c.style.overflow="visible",c.innerHTML="<div></div>",c.firstChild.style.width="5px",O.shrinkWrapBlocks=3!==c.offsetWidth,v.style.zoom=1),r.removeChild(v))
}),ha.removeChild(K),Ha=ga=Ia=Ja=T=ha=K=null,O)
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
},data:function(b,q,d,u){
if(f.acceptData(b)){
var r,e,j=f.expando,g="string"==typeof q,m=b.nodeType,p=m?f.cache:b,n=m?b[j]:b[j]&&j;
if(n&&p[n]&&(u||p[n].data)||!(g&&d===c)){
n||(m?b[j]=n=f.deletedIds.pop()||f.guid++:n=j);
p[n]||(p[n]={

},
m||(p[n].toJSON=f.noop));
if("object"==typeof q||"function"==typeof q)u?p[n]=f.extend(p[n],q):p[n].data=f.extend(p[n].data,q);
return r=p[n],u||(r.data||(r.data={

}),r=r.data),d!==c&&(r[f.camelCase(q)]=d),g?(e=r[q],null==e&&(e=r[f.camelCase(q)])):e=r,e
}
}
},removeData:function(b,c,d){
if(f.acceptData(b)){
var u,r,B,j=b.nodeType,g=j?f.cache:b,m=j?b[f.expando]:f.expando;
if(g[m]){
if(c&&(u=d?g[m]:g[m].data)){
f.isArray(c)||(c in u?c=[c]:(c=f.camelCase(c),c in u?c=[c]:c=c.split(" ")));
r=0;
for(B=c.length;
r<B;
r++)delete u[c[r]];

if(!(d?e:f.isEmptyObject)(u))return
}if(d||!(delete g[m].data,!e(g[m])))j?f.cleanData([b],!0):f.support.deleteExpando||g!=g.window?delete g[m]:g[m]=null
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
data:function(b,q){
var s,u,r,e,j,g=this[0],m=0,p=null;
if(b===c){
if(this.length&&(p=f.data(g),1===g.nodeType&&!f._data(g,"parsedAttrs"))){
r=g.attributes;
for(j=r.length;
m<
j;
m++)e=r[m].name,e.indexOf("data-")||(e=f.camelCase(e.substring(5)),d(g,e,p[e]));
f._data(g,"parsedAttrs",!0)
}return p
}return"object"==typeof b?this.each(function(){
f.data(this,b)
}):(s=b.split(".",2),s[1]=s[1]?"."+s[1]:"",u=s[1]+"!",f.access(this,function(q){
if(q===c)return p=this.triggerHandler("getData"+u,[s[0]]),p===c&&g&&(p=f.data(g,b),p=d(g,b,p)),p===c&&s[1]?this.data(s[0]):p;
s[1]=q;
this.each(function(){
var c=f(this);
c.triggerHandler("setData"+u,s);
f.data(this,b,q);
c.triggerHandler("changeData"+
u,s)
})
},null,q,1<arguments.length,null,!1))
},removeData:function(b){
return this.each(function(){
f.removeData(this,b)
})
}
});
f.extend({
queue:function(b,c,d){
var u;
if(b)return c=(c||"fx")+"queue",u=f._data(b,c),d&&(!u||f.isArray(d)?u=f._data(b,c,f.makeArray(d)):u.push(d)),u||[]
},dequeue:function(b,c){
c=c||"fx";
var d=f.queue(b,c),u=d.length,r=d.shift(),e=f._queueHooks(b,c),j=function(){
f.dequeue(b,c)
};
"inprogress"===r&&(r=d.shift(),u--);
r&&("fx"===c&&d.unshift("inprogress"),delete e.stop,r.call(b,j,e));

!u&&e&&e.empty.fire()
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
queue:function(b,q){
var d=2;
return"string"!=typeof b&&(q=b,b="fx",d--),arguments.length<d?f.queue(this[0],b):q===c?this:this.each(function(){
var c=f.queue(this,b,q);
f._queueHooks(this,b);
"fx"===b&&"inprogress"!==c[0]&&f.dequeue(this,b)
})
},dequeue:function(b){
return this.each(function(){
f.dequeue(this,
b)
})
},delay:function(b,c){
return b=f.fx?f.fx.speeds[b]||b:b,c=c||"fx",this.queue(c,function(c,q){
var d=setTimeout(c,b);
q.stop=function(){
clearTimeout(d)
}
})
},clearQueue:function(b){
return this.queue(b||"fx",[])
},promise:function(b,q){
var d,u=1,r=f.Deferred(),e=this,j=this.length,g=function(){
--u||r.resolveWith(e,[e])
};
"string"!=typeof b&&(q=b,b=c);
for(b=b||"fx";
j--;
)(d=f._data(e[j],b+"queueHooks"))&&d.empty&&(u++,d.empty.add(g));
return g(),r.promise(q)
}
});
var ba,Lb,Mb,Nb=/[\t\r\n]/g,Pc=/\r/g,Qc=/^(?:button|input)$/i,
Rc=/^(?:button|input|object|select|textarea)$/i,Sc=/^a(?:rea|)$/i,Ob=/^(?:autofocus|autoplay|async|checked|controls|defer|disabled|hidden|loop|multiple|open|readonly|required|scoped|selected)$/i,Pb=f.support.getSetAttribute;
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
}catch(q){

}
})
},addClass:function(b){
var c,d,u,r,e,j,g;
if(f.isFunction(b))return this.each(function(c){
f(this).addClass(b.call(this,c,this.className))
});
if(b&&"string"==typeof b){
c=b.split(fa);
d=0;
for(u=this.length;
d<u;
d++)if(r=this[d],1===r.nodeType)if(!r.className&&1===c.length)r.className=b;
else{
e=" "+r.className+" ";
j=0;
for(g=c.length;
j<g;
j++)0>e.indexOf(" "+c[j]+" ")&&(e+=c[j]+" ");
r.className=f.trim(e)
}
}return this
},removeClass:function(b){
var q,
d,u,r,e,j,g;
if(f.isFunction(b))return this.each(function(c){
f(this).removeClass(b.call(this,c,this.className))
});
if(b&&"string"==typeof b||b===c){
q=(b||"").split(fa);
j=0;
for(g=this.length;
j<g;
j++)if(u=this[j],1===u.nodeType&&u.className){
d=(" "+u.className+" ").replace(Nb," ");
r=0;
for(e=q.length;
r<e;
r++)for(;
0<=d.indexOf(" "+q[r]+" ");
)d=d.replace(" "+q[r]+" "," ");
u.className=b?f.trim(d):""
}
}return this
},toggleClass:function(b,c){
var d=typeof b,u="boolean"==typeof c;
return f.isFunction(b)?this.each(function(d){
f(this).toggleClass(b.call(this,
d,this.className,c),c)
}):this.each(function(){
if("string"===d)for(var r,e=0,j=f(this),g=c,m=b.split(fa);
r=m[e++];
)g=u?g:!j.hasClass(r),j[g?"addClass":"removeClass"](r);
else if("undefined"===d||"boolean"===d)this.className&&f._data(this,"__className__",this.className),this.className=this.className||!1===b?"":f._data(this,"__className__")||""
})
},hasClass:function(b){
b=" "+b+" ";
for(var c=0,d=this.length;
c<d;
c++)if(1===this[c].nodeType&&0<=(" "+this[c].className+" ").replace(Nb," ").indexOf(b))return!0;

return!1
},val:function(b){
var d,s,u,r=this[0];
if(arguments.length)return u=f.isFunction(b),this.each(function(s){
var r,e=f(this);
if(1===this.nodeType&&(u?r=b.call(this,s,e.val()):r=b,null==r?r="":"number"==typeof r?r+="":f.isArray(r)&&(r=f.map(r,function(b){
return null==b?"":b+""
})),d=f.valHooks[this.type]||f.valHooks[this.nodeName.toLowerCase()],!d||!("set"in d)||d.set(this,r,"value")===c))this.value=r
});
if(r)return d=f.valHooks[r.type]||f.valHooks[r.nodeName.toLowerCase()],d&&"get"in d&&(s=d.get(r,
"value"))!==c?s:(s=r.value,"string"==typeof s?s.replace(Pc,""):null==s?"":s)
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
var c,d,u=b.selectedIndex,r=[],e=b.options,j="select-one"===b.type;
if(0>u)return null;
b=j?u:0;
for(d=j?u+1:e.length;
b<d;
b++)if(c=e[b],c.selected&&(f.support.optDisabled?!c.disabled:null===c.getAttribute("disabled"))&&(!c.parentNode.disabled||!f.nodeName(c.parentNode,"optgroup"))){
c=f(c).val();

if(j)return c;
r.push(c)
}return j&&!r.length&&e.length?f(e[u]).val():r
},set:function(b,c){
var d=f.makeArray(c);
return f(b).find("option").each(function(){
this.selected=0<=f.inArray(f(this).val(),d)
}),d.length||(b.selectedIndex=-1),d
}
}
},attrFn:{

},attr:function(b,d,s,u){
var r,e,j=b.nodeType;
if(b&&!(3===j||8===j||2===j)){
if(u&&f.isFunction(f.fn[d]))return f(b)[d](s);
if("undefined"==typeof b.getAttribute)return f.prop(b,d,s);
(u=1!==j||!f.isXMLDoc(b))&&(d=d.toLowerCase(),e=f.attrHooks[d]||(Ob.test(d)?Lb:
ba));
if(s!==c){
if(null===s){
f.removeAttr(b,d);
return
}return e&&"set"in e&&u&&(r=e.set(b,s,d))!==c?r:(b.setAttribute(d,s+""),s)
}return e&&"get"in e&&u&&null!==(r=e.get(b,d))?r:(r=b.getAttribute(d),null===r?c:r)
}
},removeAttr:function(b,c){
var d,u,r,e,j=0;
if(c&&1===b.nodeType)for(u=c.split(fa);
j<u.length;
j++)(r=u[j])&&(d=f.propFix[r]||r,e=Ob.test(r),e||f.attr(b,r,""),b.removeAttribute(Pb?r:d),e&&d in b&&(b[d]=!1))
},attrHooks:{
type:{
set:function(b,c){
if(Qc.test(b.nodeName)&&b.parentNode)f.error("type property can't be changed");

else if(!f.support.radioValue&&"radio"===c&&f.nodeName(b,"input")){
var d=b.value;
return b.setAttribute("type",c),d&&(b.value=d),c
}
}
},value:{
get:function(b,c){
return ba&&f.nodeName(b,"button")?ba.get(b,c):c in b?b.value:null
},set:function(b,c,d){
if(ba&&f.nodeName(b,"button"))return ba.set(b,c,d);
b.value=c
}
}
},propFix:{
tabindex:"tabIndex",readonly:"readOnly","for":"htmlFor","class":"className",maxlength:"maxLength",cellspacing:"cellSpacing",cellpadding:"cellPadding",rowspan:"rowSpan",colspan:"colSpan",
usemap:"useMap",frameborder:"frameBorder",contenteditable:"contentEditable"
},prop:function(b,d,s){
var u,r,e,j=b.nodeType;
if(b&&!(3===j||8===j||2===j))return e=1!==j||!f.isXMLDoc(b),e&&(d=f.propFix[d]||d,r=f.propHooks[d]),s!==c?r&&"set"in r&&(u=r.set(b,s,d))!==c?u:b[d]=s:r&&"get"in r&&null!==(u=r.get(b,d))?u:b[d]
},propHooks:{
tabIndex:{
get:function(b){
var d=b.getAttributeNode("tabindex");
return d&&d.specified?parseInt(d.value,10):Rc.test(b.nodeName)||Sc.test(b.nodeName)&&b.href?0:c
}
}
}
});
Lb={
get:function(b,
d){
var s,u=f.prop(b,d);
return!0===u||"boolean"!=typeof u&&(s=b.getAttributeNode(d))&&!1!==s.nodeValue?d.toLowerCase():c
},set:function(b,c,d){
var u;
return!1===c?f.removeAttr(b,d):(u=f.propFix[d]||d,u in b&&(b[u]=!0),b.setAttribute(d,d.toLowerCase())),d
}
};
Pb||(Mb={
name:!0,id:!0,coords:!0
},ba=f.valHooks.button={
get:function(b,d){
var f;
return f=b.getAttributeNode(d),f&&(Mb[d]?""!==f.value:f.specified)?f.value:c
},set:function(b,c,d){
var f=b.getAttributeNode(d);
return f||(f=D.createAttribute(d),b.setAttributeNode(f)),
f.value=c+""
}
},f.each(["width","height"],function(b,c){
f.attrHooks[c]=f.extend(f.attrHooks[c],{
set:function(b,v){
if(""===v)return b.setAttribute(c,"auto"),v
}
})
}),f.attrHooks.contenteditable={
get:ba.get,set:function(b,c,d){
""===c&&(c="false");
ba.set(b,c,d)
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
var fb=/^(?:textarea|input|select)$/i,Qb=/^([^\.]*|)(?:\.(.+)|)$/,Tc=/(?:^|\s)hover(\.\S+|)\b/,Uc=/^key/,Vc=/^(?:mouse|contextmenu)|click/,Rb=/^(?:focusinfocus|focusoutblur)$/,Sb=function(b){
return f.event.special.hover?b:b.replace(Tc,"mouseenter$1 mouseleave$1")
};
f.event={
add:function(b,d,s,u,r){
var e,j,g,m,p,n,l,y,x;
if(!(3===b.nodeType||8===b.nodeType||!d||!s||!(e=f._data(b)))){
s.handler&&(l=s,s=l.handler,r=l.selector);

s.guid||(s.guid=f.guid++);
(g=e.events)||(e.events=g={

});
(j=e.handle)||(e.handle=j=function(b){
return"undefined"!=typeof f&&(!b||f.event.triggered!==b.type)?f.event.dispatch.apply(j.elem,arguments):c
},j.elem=b);
d=f.trim(Sb(d)).split(" ");
for(e=0;
e<d.length;
e++){
m=Qb.exec(d[e])||[];
p=m[1];
n=(m[2]||"").split(".").sort();
x=f.event.special[p]||{

};
p=(r?x.delegateType:x.bindType)||p;
x=f.event.special[p]||{

};
m=f.extend({
type:p,origType:m[1],data:u,handler:s,guid:s.guid,selector:r,needsContext:r&&f.expr.match.needsContext.test(r),
namespace:n.join(".")
},l);
y=g[p];
if(!y&&(y=g[p]=[],y.delegateCount=0,!x.setup||!1===x.setup.call(b,u,n,j)))b.addEventListener?b.addEventListener(p,j,!1):b.attachEvent&&b.attachEvent("on"+p,j);
x.add&&(x.add.call(b,m),m.handler.guid||(m.handler.guid=s.guid));
r?y.splice(y.delegateCount++,0,m):y.push(m);
f.event.global[p]=!0
}b=null
}
},global:{

},remove:function(b,c,d,u,r){
var e,j,g,m,p,n,l,y,x,A,t=f.hasData(b)&&f._data(b);
if(t&&(l=t.events)){
c=f.trim(Sb(c||"")).split(" ");
for(e=0;
e<c.length;
e++)if(j=Qb.exec(c[e])||
[],g=m=j[1],j=j[2],g){
y=f.event.special[g]||{

};
g=(u?y.delegateType:y.bindType)||g;
x=l[g]||[];
p=x.length;
j=j?RegExp("(^|\\.)"+j.split(".").sort().join("\\.(?:.*\\.|)")+"(\\.|$)"):null;
for(n=0;
n<x.length;
n++)A=x[n],(r||m===A.origType)&&(!d||d.guid===A.guid)&&(!j||j.test(A.namespace))&&(!u||u===A.selector||"**"===u&&A.selector)&&(x.splice(n--,1),A.selector&&x.delegateCount--,y.remove&&y.remove.call(b,A));
0===x.length&&p!==x.length&&((!y.teardown||!1===y.teardown.call(b,j,t.handle))&&f.removeEvent(b,
g,t.handle),delete l[g])
}else for(g in l)f.event.remove(b,g+c[e],d,u,!0);
f.isEmptyObject(l)&&(delete t.handle,f.removeData(b,"events",!0))
}
},customEvent:{
getData:!0,setData:!0,changeData:!0
},trigger:function(v,d,s,u){
if(!s||3!==s.nodeType&&8!==s.nodeType){
var e,g,j,m,p,n,l,y=v.type||v;
m=[];
if(!Rb.test(y+f.event.triggered)&&(0<=y.indexOf("!")&&(y=y.slice(0,-1),e=!0),0<=y.indexOf(".")&&(m=y.split("."),y=m.shift(),m.sort()),s&&!f.event.customEvent[y]||f.event.global[y]))if(v="object"==typeof v?v[f.expando]?
v:new f.Event(y,v):new f.Event(y),v.type=y,v.isTrigger=!0,v.exclusive=e,v.namespace=m.join("."),v.namespace_re=v.namespace?RegExp("(^|\\.)"+m.join("\\.(?:.*\\.|)")+"(\\.|$)"):null,m=0>y.indexOf(":")?"on"+y:"",s){
if(v.result=c,v.target||(v.target=s),d=null!=d?f.makeArray(d):[],d.unshift(v),p=f.event.special[y]||{

},!(p.trigger&&!1===p.trigger.apply(s,d))){
l=[[s,p.bindType||y]];
if(!u&&!p.noBubble&&!f.isWindow(s)){
g=p.delegateType||y;
e=Rb.test(g+y)?s:s.parentNode;
for(j=s;
e;
e=e.parentNode)l.push([e,g]),
j=e;
j===(s.ownerDocument||D)&&l.push([j.defaultView||j.parentWindow||b,g])
}for(g=0;
g<l.length&&!v.isPropagationStopped();
g++)e=l[g][0],v.type=l[g][1],(n=(f._data(e,"events")||{

})[v.type]&&f._data(e,"handle"))&&n.apply(e,d),(n=m&&e[m])&&f.acceptData(e)&&n.apply&&!1===n.apply(e,d)&&v.preventDefault();
return v.type=y,!u&&!v.isDefaultPrevented()&&(!p._default||!1===p._default.apply(s.ownerDocument,d))&&("click"!==y||!f.nodeName(s,"a"))&&f.acceptData(s)&&m&&s[y]&&("focus"!==y&&"blur"!==y||0!==v.target.offsetWidth)&&
!f.isWindow(s)&&(j=s[m],j&&(s[m]=null),f.event.triggered=y,s[y](),f.event.triggered=c,j&&(s[m]=j)),v.result
}
}else for(g in s=f.cache,s)s[g].events&&s[g].events[y]&&f.event.trigger(v,d,s[g].handle.elem,!0)
}
},dispatch:function(v){
v=f.event.fix(v||b.event);
var d,s,u,e,g,j,m=(f._data(this,"events")||{

})[v.type]||[],p=m.delegateCount,n=aa.call(arguments),y=!v.exclusive&&!v.namespace,l=f.event.special[v.type]||{

},x=[];
n[0]=v;
v.delegateTarget=this;
if(!(l.preDispatch&&!1===l.preDispatch.call(this,v))){
if(p&&
(!v.button||"click"!==v.type))for(s=v.target;
s!=this;
s=s.parentNode||this)if(!0!==s.disabled||"click"!==v.type){
e={

};
g=[];
for(d=0;
d<p;
d++)u=m[d],j=u.selector,e[j]===c&&(e[j]=u.needsContext?0<=f(j,this).index(s):f.find(j,this,null,[s]).length),e[j]&&g.push(u);
g.length&&x.push({
elem:s,matches:g
})
}m.length>p&&x.push({
elem:this,matches:m.slice(p)
});
for(d=0;
d<x.length&&!v.isPropagationStopped();
d++){
e=x[d];
v.currentTarget=e.elem;
for(s=0;
s<e.matches.length&&!v.isImmediatePropagationStopped();
s++)if(u=e.matches[s],
y||!v.namespace&&!u.namespace||v.namespace_re&&v.namespace_re.test(u.namespace))v.data=u.data,v.handleObj=u,u=((f.event.special[u.origType]||{

}).handle||u.handler).apply(e.elem,n),u!==c&&(v.result=u,!1===u&&(v.preventDefault(),v.stopPropagation()))
}return l.postDispatch&&l.postDispatch.call(this,v),v.result
}
},props:"attrChange attrName relatedNode srcElement altKey bubbles cancelable ctrlKey currentTarget eventPhase metaKey relatedTarget shiftKey target timeStamp view which".split(" "),fixHooks:{

},
keyHooks:{
props:["char","charCode","key","keyCode"],filter:function(b,c){
return null==b.which&&(b.which=null!=c.charCode?c.charCode:c.keyCode),b
}
},mouseHooks:{
props:"button buttons clientX clientY fromElement offsetX offsetY pageX pageY screenX screenY toElement".split(" "),filter:function(b,d){
var f,u,e,g=d.button,j=d.fromElement;
return null==b.pageX&&null!=d.clientX&&(f=b.target.ownerDocument||D,u=f.documentElement,e=f.body,b.pageX=d.clientX+(u&&u.scrollLeft||e&&e.scrollLeft||0)-(u&&u.clientLeft||
e&&e.clientLeft||0),b.pageY=d.clientY+(u&&u.scrollTop||e&&e.scrollTop||0)-(u&&u.clientTop||e&&e.clientTop||0)),!b.relatedTarget&&j&&(b.relatedTarget=j===b.target?d.toElement:j),!b.which&&g!==c&&(b.which=g&1?1:g&2?3:g&4?2:0),b
}
},fix:function(b){
if(b[f.expando])return b;
var c,d,u=b,e=f.event.fixHooks[b.type]||{

},g=e.props?this.props.concat(e.props):this.props;
b=f.Event(u);
for(c=g.length;
c;
)d=g[--c],b[d]=u[d];
return b.target||(b.target=u.srcElement||D),3===b.target.nodeType&&(b.target=b.target.parentNode),
b.metaKey=!!b.metaKey,e.filter?e.filter(b,u):b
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
},simulate:function(b,c,d,u){
b=f.extend(new f.Event,d,{
type:b,isSimulated:!0,originalEvent:{

}
});
u?f.event.trigger(b,null,c):f.event.dispatch.call(c,b);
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
var d,v=b.relatedTarget,e=b.handleObj;
if(!v||v!==this&&!f.contains(this,v))b.type=e.origType,d=e.handler.apply(this,arguments),b.type=c;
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
var c=b.target;
if(this!==c||b.isSimulated||b.isTrigger||"radio"!==c.type&&"checkbox"!==c.type)return b.handleObj.handler.apply(this,arguments)
},teardown:function(){
return f.event.remove(this,"._change"),!fb.test(this.nodeName)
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
on:function(b,d,s,e,r){
var m,j;
if("object"==typeof b){
"string"!=typeof d&&(s=s||d,d=c);
for(j in b)this.on(j,d,s,b[j],r);
return this
}null==s&&null==e?(e=d,s=d=c):null==e&&("string"==typeof d?(e=s,s=c):(e=s,s=d,d=c));
if(!1===e)e=g;
else if(!e)return this;
return 1===r&&(m=e,e=function(b){
return f().off(b),m.apply(this,arguments)
},e.guid=m.guid||(m.guid=f.guid++)),this.each(function(){
f.event.add(this,
b,e,s,d)
})
},one:function(b,c,d,f){
return this.on(b,c,d,f,1)
},off:function(b,d,s){
var e,r;
if(b&&b.preventDefault&&b.handleObj)return e=b.handleObj,f(b.delegateTarget).off(e.namespace?e.origType+"."+e.namespace:e.origType,e.selector,e.handler),this;
if("object"==typeof b){
for(r in b)this.off(r,d,b[r]);
return this
}if(!1===d||"function"==typeof d)s=d,d=c;
return!1===s&&(s=g),this.each(function(){
f.event.remove(this,b,s,d)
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
var s=(f._data(this,"lastToggle"+b.guid)||0)%e;
return f._data(this,"lastToggle"+b.guid,s+1),d.preventDefault(),c[s].apply(this,arguments)||!1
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
Uc.test(c)&&(f.event.fixHooks[c]=f.event.keyHooks);
Vc.test(c)&&(f.event.fixHooks[c]=f.event.mouseHooks)
});
var Wc=b,G=function(b,c,d,f){
d=d||[];
c=c||X;
var e,g,j,m,p=c.nodeType;
if(!b||"string"!=typeof b)return d;
if(1!==p&&9!==p)return[];
j=La(c);
if(!j&&!f&&(e=Xc.exec(b)))if(m=e[1])if(9===p){
g=c.getElementById(m);
if(!g||!g.parentNode)return d;
if(g.id===m)return d.push(g),d
}else{
if(c.ownerDocument&&
(g=c.ownerDocument.getElementById(m))&&Tb(c,g)&&g.id===m)return d.push(g),d
}else{
if(e[2])return na.apply(d,oa.call(c.getElementsByTagName(b),0)),d;
if((m=e[3])&&Ub&&c.getElementsByClassName)return na.apply(d,oa.call(c.getElementsByClassName(m),0)),d
}return gb(b.replace(Ma,"$1"),c,d,f,j)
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
return Y(function(c){
return c=
+c,Y(function(d,f){
for(var e,g=b([],d.length,c),j=g.length;
j--;
)d[e=g[j]]&&(d[e]=!(f[e]=d[e]))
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
var d,f,e,g,j,m,p;
if(j=Wb[N][b])return c?0:j.slice(0);
j=b;
m=[];
for(p=H.preFilter;
j;
){
if(!d||(f=Yc.exec(j)))f&&(j=j.slice(f[0].length)),m.push(e=[]);
d=!1;
if(f=Zc.exec(j))e.push(d=new Xb(f.shift())),j=j.slice(d.length),d.type=f[0].replace(Ma," ");
for(g in H.filter)(f=Oa[g].exec(j))&&
(!p[g]||(f=p[g](f,X,!0)))&&(e.push(d=new Xb(f.shift())),j=j.slice(d.length),d.type=g,d.matches=f);
if(!d)break
}return c?j.length:j?G.error(b):Wb(b,m).slice(0)
},ib=function(b,c,d){
var f=c.dir,e=d&&"parentNode"===c.dir,g=$c++;
return c.first?function(c,d,q){
for(;
c=c[f];
)if(e||1===c.nodeType)return b(c,d,q)
}:function(c,d,q){
if(q)for(;
c=c[f];
){
if((e||1===c.nodeType)&&b(c,d,q))return c
}else for(var s,m=va+" "+g+" ",p=m+hb;
c=c[f];
)if(e||1===c.nodeType){
if((s=c[N])===p)return c.sizset;
if("string"==typeof s&&
0===s.indexOf(m)){
if(c.sizset)return c
}else{
c[N]=p;
if(b(c,d,q))return c.sizset=!0,c;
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
for(var g,j=[],m=0,p=b.length,n=null!=c;
m<p;
m++)if(g=b[m])if(!d||d(g,f,e))j.push(g),n&&c.push(m);
return j
},kb=function(b,c,d,f,e,g){
return f&&!f[N]&&(f=kb(f)),e&&!e[N]&&(e=kb(e,g)),Y(function(j,g,m,p){
if(!j||!e){
var B,n,y=[],l=[],x=g.length;
if(!(n=j)){
n=c||"*";
var A=
m.nodeType?[m]:m,t=[];
B=0;
for(var C=A.length;
B<C;
B++)G(n,A[B],t,j);
n=t
}A=b&&(j||!c)?Qa(n,y,b,m,p):n;
t=d?e||(j?b:x||f)?[]:g:A;
d&&d(A,t,m,p);
if(f){
n=Qa(t,l);
f(n,[],m,p);
for(m=n.length;
m--;
)if(B=n[m])t[l[m]]=!(A[l[m]]=B)
}if(j)for(m=b&&t.length;
m--;
){
if(B=t[m])j[y[m]]=!(g[y[m]]=B)
}else t=Qa(t===g?t.splice(x,t.length):t),e?e(null,g,t,p):na.apply(g,t)
}
})
},lb=function(b){
var c,d,f,e=b.length,g=H.relative[b[0].type];
d=g||H.relative[" "];
for(var j=g?1:0,m=ib(function(b){
return b===c
},d,!0),p=ib(function(b){
return-1<
Yb.call(c,b)
},d,!0),n=[function(b,d,v){
return!g&&(v||d!==Ra)||((c=d).nodeType?m(b,d,v):p(b,d,v))
}];
j<e;
j++)if(d=H.relative[b[j].type])n=[ib(jb(n),d)];
else{
d=H.filter[b[j].type].apply(null,b[j].matches);
if(d[N]){
for(f=++j;
f<e&&!H.relative[b[f].type];
f++);
return kb(1<j&&jb(n),1<j&&b.slice(0,j-1).join("").replace(Ma,"$1"),d,j<f&&lb(b.slice(j,f)),f<e&&lb(b=b.slice(f)),f<e&&b.join(""))
}n.push(d)
}return jb(n)
},gb=function(b,c,d,f,e){
var g,j,m,p,n=Pa(b);
if(!f&&1===n.length){
j=n[0]=n[0].slice(0);
if(2<j.length&&
"ID"===(m=j[0]).type&&9===c.nodeType&&!e&&H.relative[j[1].type]){
c=H.find.ID(m.matches[0].replace(ja,""),c,e)[0];
if(!c)return d;
b=b.slice(j.shift().length)
}for(g=Oa.POS.test(b)?-1:j.length-1;
0<=g;
g--){
m=j[g];
if(H.relative[p=m.type])break;
if(p=H.find[p])if(f=p(m.matches[0].replace(ja,""),mb.test(j[0].type)&&c.parentNode||c,e)){
j.splice(g,1);
b=f.length&&j.join("");
if(!b)return na.apply(d,oa.call(f,0)),d;
break
}
}
}return nb(b,n)(f,c,e,d,mb.test(b)),d
},Zb=function(){

},hb,ob,H,Sa,La,Tb,nb,pb,wa,Ra,$b=!0,
N=("sizcache"+Math.random()).replace(".",""),Xb=String,X=Wc.document,W=X.documentElement,va=0,$c=0,ad=[].pop,na=[].push,oa=[].slice,Yb=[].indexOf||function(b){
for(var c=0,d=this.length;
c<d;
c++)if(this[c]===b)return c;
return-1
},Y=function(b,c){
return b[N]=null==c||c,b
},qb=function(){
var b={

},c=[];
return Y(function(d,f){
return c.push(d)>H.cacheLength&&delete b[c.shift()],b[d]=f
},b)
},ac=qb(),Wb=qb(),bc=qb(),cc="\\[[\\x20\\t\\r\\n\\f]*((?:\\\\.|[-\\w]|[^\\x00-\\xa0])+)[\\x20\\t\\r\\n\\f]*(?:([*^$|!~]?=)[\\x20\\t\\r\\n\\f]*(?:(['\"])((?:\\\\.|[^\\\\])*?)\\3|("+
"(?:\\\\.|[-\\w]|[^\\x00-\\xa0])+".replace("w","w#")+")|)|)[\\x20\\t\\r\\n\\f]*\\]",rb=":((?:\\\\.|[-\\w]|[^\\x00-\\xa0])+)(?:\\((?:(['\"])((?:\\\\.|[^\\\\])*?)\\2|([^()[\\]]*|(?:(?:"+cc+")|[^:]|\\\\.)*|.*))\\)|)",Ma=/^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,Yc=/^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,Zc=/^[\x20\t\r\n\f]*([\x20\t\r\n\f>+~])[\x20\t\r\n\f]*/,bd=RegExp(rb),Xc=/^(?:#([\w\-]+)|(\w+)|\.([\w\-]+))$/,mb=/[\x20\t\r\n\f]*[+~]/,cd=/h\d/i,dd=/input|select|textarea|button/i,ja=/\\(?!\\)/g,
Oa={
ID:/^#((?:\\.|[-\w]|[^\x00-\xa0])+)/,CLASS:/^\.((?:\\.|[-\w]|[^\x00-\xa0])+)/,NAME:/^\[name=['"]?((?:\\.|[-\w]|[^\x00-\xa0])+)['"]?\]/,TAG:RegExp("^("+"(?:\\\\.|[-\\w]|[^\\x00-\\xa0])+".replace("w","w*")+")"),ATTR:RegExp("^"+cc),PSEUDO:RegExp("^"+rb),POS:/:(even|odd|eq|gt|lt|nth|first|last)(?:\([\x20\t\r\n\f]*((?:-\d)?\d*)[\x20\t\r\n\f]*\)|)(?=[^-]|$)/i,CHILD:RegExp("^:(only|nth|first|last)-child(?:\\([\\x20\\t\\r\\n\\f]*(even|odd|(([+-]|)(\\d*)n|)[\\x20\\t\\r\\n\\f]*(?:([+-]|)[\\x20\\t\\r\\n\\f]*(\\d+)|))[\\x20\\t\\r\\n\\f]*\\)|)",
"i"),needsContext:RegExp("^[\\x20\\t\\r\\n\\f]*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\\([\\x20\\t\\r\\n\\f]*((?:-\\d)?\\d*)[\\x20\\t\\r\\n\\f]*\\)|)(?=[^-]|$)","i")
},ca=function(b){
var c=X.createElement("div");
try{
return b(c)
}catch(d){
return!1
}finally{

}
},ed=ca(function(b){
return b.appendChild(X.createComment("")),!b.getElementsByTagName("*").length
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
W.insertBefore(b,W.firstChild);
var c=X.getElementsByName&&
X.getElementsByName(N).length===2+X.getElementsByName(N+0).length;
return ob=!X.getElementById(N),W.removeChild(b),c
});
try{
oa.call(W.childNodes,0)[0].nodeType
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
Tb=G.contains=W.contains?function(b,c){
var d=9===b.nodeType?b.documentElement:b,f=c&&c.parentNode;
return b===f||!(!f||!(1===f.nodeType&&d.contains&&d.contains(f)))
}:W.compareDocumentPosition?function(b,c){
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
cacheLength:50,createPseudo:Y,match:Oa,attrHandle:fd?{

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
for(var f,e=[],g=0;
f=d[g];
g++)1===f.nodeType&&e.push(f);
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
var c,v;
c=b.parentNode;
if(1===d&&0===f)return!0;
if(c){
v=0;
for(c=c.firstChild;
c&&!(1===c.nodeType&&(v++,b===c));
c=c.nextSibling);

}return v-=f,v===d||0===v%d&&0<=v/d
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
return f[N]?f(c):1<f.length?(d=[b,b,"",c],H.setFilters.hasOwnProperty(b.toLowerCase())?Y(function(b,d){
for(var v,e=f(b,c),s=e.length;
s--;
)v=Yb.call(b,e[s]),b[v]=!(d[v]=e[s])
}):function(b){
return f(b,0,d)
}):f
}
},pseudos:{
not:Y(function(b){
var c=[],d=[],f=nb(b.replace(Ma,"$1"));

return f[N]?Y(function(b,c,d,v){
v=f(b,null,v,[]);
for(var e=b.length;
e--;
)if(d=v[e])b[e]=!(c[e]=d)
}):function(b,v,e){
return c[0]=b,f(c,null,e,d),!d.pop()
}
}),has:Y(function(b){
return function(c){
return 0<G(b,c).length
}
}),contains:Y(function(b){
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
pb=W.compareDocumentPosition?function(b,c){
return b===c?(wa=!0,0):(!b.compareDocumentPosition||!c.compareDocumentPosition?b.compareDocumentPosition:b.compareDocumentPosition(c)&4)?-1:1
}:function(b,c){
if(b===c)return wa=
!0,0;
if(b.sourceIndex&&c.sourceIndex)return b.sourceIndex-c.sourceIndex;
var d,f,e=[],g=[];
d=b.parentNode;
f=c.parentNode;
var j=d;
if(d===f)return Na(b,c);
if(!d)return-1;
if(!f)return 1;
for(;
j;
)e.unshift(j),j=j.parentNode;
for(j=f;
j;
)g.unshift(j),j=j.parentNode;
d=e.length;
f=g.length;
for(j=0;
j<d&&j<f;
j++)if(e[j]!==g[j])return Na(e[j],g[j]);
return j===d?Na(b,g[j],-1):Na(e[j],c,1)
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
var d,f=[],e=[],g=bc[N][b];
if(!g){
c||(c=Pa(b));
for(d=c.length;
d--;
)g=lb(c[d]),g[N]?f.push(g):e.push(g);
var j=0<f.length,m=0<e.length,p=function(b,c,d,v,q){
var s,g,n=[],B=0,y="0",l=b&&[],x=null!=q,t=Ra,A=b||m&&H.find.TAG("*",q&&c.parentNode||c),C=va+=null==t?1:Math.E;
for(x&&(Ra=c!==X&&c,hb=p.el);
null!=(q=A[y]);
y++){
if(m&&q){
for(s=0;
g=e[s];
s++)if(g(q,c,d)){
v.push(q);
break
}x&&(va=C,hb=
++p.el)
}j&&((q=!g&&q)&&B--,b&&l.push(q))
}B+=y;
if(j&&y!==B){
for(s=0;
g=f[s];
s++)g(l,n,c,d);
if(b){
if(0<B)for(;
y--;
)!l[y]&&!n[y]&&(n[y]=ad.call(v));
n=Qa(n)
}na.apply(v,n);
x&&!b&&0<n.length&&1<B+f.length&&G.uniqueSort(v)
}return x&&(va=C,Ra=t),l
};
d=(p.el=0,j?Y(p):p);
g=bc(b,d)
}return g
};
if(X.querySelectorAll){
var dc,id=gb,jd=/'|\\/g,kd=/\=[\x20\t\r\n\f]*([^'"\]]*)[\x20\t\r\n\f]*\]/g,Z=[":focus"],Ta=[":active",":focus"],Ua=W.matchesSelector||W.mozMatchesSelector||W.webkitMatchesSelector||W.oMatchesSelector||
W.msMatchesSelector;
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
var g,j,m=!0,p=N;
j=c;
g=9===c.nodeType&&b;
if(1===c.nodeType&&"object"!==c.nodeName.toLowerCase()){
g=Pa(b);
(m=c.getAttribute("id"))?p=m.replace(jd,"\\$&"):c.setAttribute("id",p);
p="[id='"+p+"'] ";
for(j=g.length;
j--;
)g[j]=p+g[j].join("");
j=mb.test(b)&&c.parentNode||c;
g=g.join(",")
}if(g)try{
return na.apply(d,oa.call(j.querySelectorAll(g),0)),d
}catch(n){

}finally{
m||c.removeAttribute("id")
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
var c,d,e,g,m,j,p=this;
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
c++)if(e=j.length,f.find(b,this[c],j),0<c)for(g=e;
g<j.length;
g++)for(m=
0;
m<e;
m++)if(j[m]===j[g]){
j.splice(g--,1);
break
}return j
},has:function(b){
var c,d=f(b,this),e=d.length;
return this.filter(function(){
for(c=0;
c<e;
c++)if(f.contains(this,d[c]))return!0
})
},not:function(b){
return this.pushStack(x(this,b,!1),"not",b)
},filter:function(b){
return this.pushStack(x(this,b,!0),"filter",b)
},is:function(b){
return!!b&&("string"==typeof b?ec.test(b)?0<=f(b,this.context).index(this[0]):0<f.filter(b,this).length:0<this.filter(b).length)
},closest:function(b,c){
for(var d,e=0,g=this.length,
m=[],j=ec.test(b)||"string"!=typeof b?f(b,c||this.context):0;
e<g;
e++)for(d=this[e];
d&&d.ownerDocument&&d!==c&&11!==d.nodeType;
){
if(j?-1<j.index(d):f.find.matchesSelector(d,b)){
m.push(d);
break
}d=d.parentNode
}return m=1<m.length?f.unique(m):m,this.pushStack(m,"closest",b)
},index:function(b){
return b?"string"==typeof b?f.inArray(this[0],f(b)):f.inArray(b.jquery?b[0]:b,this):this[0]&&this[0].parentNode?this.prevAll().length:-1
},add:function(b,c){
var d="string"==typeof b?f(b,c):f.makeArray(b&&b.nodeType?
[b]:b),e=f.merge(this.get(),d);
return this.pushStack(z(d[0])||z(e[0])?e:f.unique(e))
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
return n(b,"nextSibling")
},prev:function(b){
return n(b,"previousSibling")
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
var g=f.map(this,c,d);
return ld.test(b)||
(e=d),e&&"string"==typeof e&&(g=f.filter(e,g)),g=1<this.length&&!nd[b]?f.unique(g):g,1<this.length&&md.test(b)&&(g=g.reverse()),this.pushStack(g,b,aa.call(arguments).join(","))
}
});
f.extend({
filter:function(b,c,d){
return d&&(b=":not("+b+")"),1===c.length?f.find.matchesSelector(c[0],b)?[c[0]]:[]:f.find.matches(b,c)
},dir:function(b,d,e){
var g=[];
for(b=b[d];
b&&9!==b.nodeType&&(e===c||1!==b.nodeType||!f(b).is(e));
)1===b.nodeType&&g.push(b),b=b[d];
return g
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
}>\s*$/g,U={
option:[1,"<select multiple='multiple'>","</select>"],legend:[1,"<fieldset>","</fieldset>"],thead:[1,"<table>","</table>"],tr:[2,"<table><tbody>","</tbody></table>"],td:[3,"<table><tbody><tr>","</tr></tbody></table>"],col:[2,"<table><tbody></tbody><colgroup>","</colgroup></table>"],area:[1,"<map>","</map>"],_default:[0,"",""]
},ic=C(D),ub=ic.appendChild(D.createElement("div"));
U.optgroup=
U.option;
U.tbody=U.tfoot=U.colgroup=U.caption=U.thead;
U.th=U.td;
f.support.htmlSerialize||(U._default=[1,"X<div>","</div>"]);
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
if(!z(this[0]))return this.domManip(arguments,!1,function(b){
this.parentNode.insertBefore(b,this)
});
if(arguments.length){
var b=f.clean(arguments);
return this.pushStack(f.merge(b,
this),"before",this.selector)
}
},after:function(){
if(!z(this[0]))return this.domManip(arguments,!1,function(b){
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

},e=0,v=this.length;
if(b===c)return 1===d.nodeType?d.innerHTML.replace(od,""):c;
if("string"==typeof b&&!rd.test(b)&&(f.support.htmlSerialize||!tb.test(b))&&(f.support.leadingWhitespace||!sb.test(b))&&
!U[(gc.exec(b)||["",""])[1].toLowerCase()]){
b=b.replace(fc,"<$1></$2>");
try{
for(;
e<v;
e++)d=this[e]||{

},1===d.nodeType&&(f.cleanData(d.getElementsByTagName("*")),d.innerHTML=b);
d=0
}catch(g){

}
}d&&this.empty().append(b)
},null,b,arguments.length)
},replaceWith:function(b){
return z(this[0])?this.length?this.pushStack(f(f.isFunction(b)?b():b),"replaceWith",b):this:f.isFunction(b)?this.each(function(c){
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
var g,m,p,j=0,n=b[0],y=[],l=this.length;
if(!f.support.checkClone&&1<l&&"string"==typeof n&&hc.test(n))return this.each(function(){
f(this).domManip(b,d,e)
});
if(f.isFunction(n))return this.each(function(g){
var j=f(this);
b[0]=n.call(this,g,d?j.html():c);
j.domManip(b,d,e)
});
if(this[0]){
g=f.buildFragment(b,this,y);
p=g.fragment;

m=p.firstChild;
1===p.childNodes.length&&(p=m);
if(m){
d=d&&f.nodeName(m,"tr");
for(g=g.cacheable||l-1;
j<l;
j++)e.call(d&&f.nodeName(this[j],"table")?this[j].getElementsByTagName("tbody")[0]||this[j].appendChild(this[j].ownerDocument.createElement("tbody")):this[j],j===g?p:f.clone(p,!0,!0))
}p=m=null;
y.length&&f.each(y,function(b,c){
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
var g,m,p,j=b[0];
return d=d||D,d=!d.nodeType&&d[0]||d,d=d.ownerDocument||d,1===b.length&&"string"==typeof j&&512>j.length&&d===D&&"<"===j.charAt(0)&&!sd.test(j)&&(f.support.checkClone||!hc.test(j))&&(f.support.html5Clone||!tb.test(j))&&(m=!0,g=f.fragments[j],p=g!==c),g||(g=d.createDocumentFragment(),f.clean(b,d,g,e),m&&(f.fragments[j]=p&&g)),{
fragment:g,cacheable:m
}
};
f.fragments={

};
f.each({
appendTo:"append",
prependTo:"prepend",insertBefore:"before",insertAfter:"after",replaceAll:"replaceWith"
},function(b,c){
f.fn[b]=function(d){
var e,g=0,m=[];
d=f(d);
var j=d.length;
e=1===this.length&&this[0].parentNode;
if((null==e||e&&11===e.nodeType&&1===e.childNodes.length)&&1===j)return d[c](this[0]),this;
for(;
g<j;
g++)e=(0<g?this.clone(!0):this).get(),f(d[g])[c](e),m=m.concat(e);
return this.pushStack(m,b,d.selector)
}
});
f.extend({
clone:function(b,c,d){
var e,g,m,j;
f.support.html5Clone||f.isXMLDoc(b)||!tb.test("<"+b.nodeName+
">")?j=b.cloneNode(!0):(ub.innerHTML=b.outerHTML,ub.removeChild(j=ub.firstChild));
if((!f.support.noCloneEvent||!f.support.noCloneChecked)&&(1===b.nodeType||11===b.nodeType)&&!f.isXMLDoc(b)){
A(b,j);
e=E(b);
g=E(j);
for(m=0;
e[m];
++m)g[m]&&A(e[m],g[m])
}if(c&&(t(b,j),d)){
e=E(b);
g=E(j);
for(m=0;
e[m];
++m)t(e[m],g[m])
}return j
},clean:function(b,c,d,e){
var g,m,j,p,n,y,l,x=c===D&&ic,t=[];
if(!c||"undefined"==typeof c.createDocumentFragment)c=D;
for(g=0;
null!=(j=b[g]);
g++)if("number"==typeof j&&(j+=""),j){
if("string"==
typeof j)if(qd.test(j)){
x=x||C(c);
y=c.createElement("div");
x.appendChild(y);
j=j.replace(fc,"<$1></$2>");
m=(gc.exec(j)||["",""])[1].toLowerCase();
p=U[m]||U._default;
n=p[0];
for(y.innerHTML=p[1]+j+p[2];
n--;
)y=y.lastChild;
if(!f.support.tbody){
n=pd.test(j);
p="table"===m&&!n?y.firstChild&&y.firstChild.childNodes:"<table>"===p[1]&&!n?y.childNodes:[];
for(m=p.length-1;
0<=m;
--m)f.nodeName(p[m],"tbody")&&!p[m].childNodes.length&&p[m].parentNode.removeChild(p[m])
}!f.support.leadingWhitespace&&sb.test(j)&&y.insertBefore(c.createTextNode(sb.exec(j)[0]),
y.firstChild);
j=y.childNodes;
y.parentNode.removeChild(y)
}else j=c.createTextNode(j);
j.nodeType?t.push(j):f.merge(t,j)
}y&&(j=y=x=null);
if(!f.support.appendChecked)for(g=0;
null!=(j=t[g]);
g++)f.nodeName(j,"input")?F(j):"undefined"!=typeof j.getElementsByTagName&&f.grep(j.getElementsByTagName("input"),F);
if(d){
b=function(b){
if(!b.type||td.test(b.type))return e?e.push(b.parentNode?b.parentNode.removeChild(b):b):d.appendChild(b)
};
for(g=0;
null!=(j=t[g]);
g++)if(!f.nodeName(j,"script")||!b(j))d.appendChild(j),
"undefined"!=typeof j.getElementsByTagName&&(l=f.grep(f.merge([],j.getElementsByTagName("script")),b),t.splice.apply(t,[g+1,0].concat(l)),g+=l.length)
}return t
},cleanData:function(b,c){
for(var d,e,g,m,j=0,p=f.expando,n=f.cache,y=f.support.deleteExpando,l=f.event.special;
null!=(g=b[j]);
j++)if(c||f.acceptData(g))if(d=(e=g[p])&&n[e]){
if(d.events)for(m in d.events)l[m]?f.event.remove(g,m):f.removeEvent(g,m,d.handle);
n[e]&&(delete n[e],y?delete g[p]:g.removeAttribute?g.removeAttribute(p):g[p]=null,f.deletedIds.push(e))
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
return f.access(this,function(b,d,e){
return e!==c?f.style(b,d,e):f.css(b,d)
},b,d,1<arguments.length)
},show:function(){
return y(this,!0)
},hide:function(){
return y(this)
},toggle:function(b,c){
var d="boolean"==typeof b;
return f.isFunction(b)&&f.isFunction(c)?Ad.apply(this,arguments):this.each(function(){
(d?b:p(this))?f(this).show():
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
var p,n,j,y=f.camelCase(d),l=b.style;
d=f.cssProps[y]||(f.cssProps[y]=m(l,y));
j=f.cssHooks[d]||f.cssHooks[y];
if(e===c)return j&&"get"in j&&(p=j.get(b,
!1,g))!==c?p:l[d];
n=typeof e;
"string"===n&&(p=yd.exec(e))&&(e=(p[1]+1)*p[2]+parseFloat(f.css(b,d)),n="number");
if(!(null==e||"number"===n&&isNaN(e)))if("number"===n&&!f.cssNumber[y]&&(e+="px"),!j||!("set"in j)||(e=j.set(b,e,g))!==c)try{
l[d]=e
}catch(x){

}
}
},css:function(b,d,e,g){
var p,n,j,y=f.camelCase(d);
return d=f.cssProps[y]||(f.cssProps[y]=m(b.style,y)),j=f.cssHooks[d]||f.cssHooks[y],j&&"get"in j&&(p=j.get(b,!0,g)),p===c&&(p=P(b,d)),"normal"===p&&d in kc&&(p=kc[d]),e||g!==c?(n=parseFloat(p),e||
f.isNumeric(n)?n||0:p):p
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
var e,g,m,p,j=b.getComputedStyle(c,null),n=c.style;
return j&&(e=j[d],""===e&&!f.contains(c.ownerDocument,c)&&(e=f.style(c,d)),ya.test(e)&&jc.test(d)&&(g=n.width,m=n.minWidth,p=n.maxWidth,n.minWidth=n.maxWidth=n.width=e,e=j.width,n.width=g,n.minWidth=m,n.maxWidth=p)),e
}:D.documentElement.currentStyle&&(P=function(b,
c){
var d,f,e=b.currentStyle&&b.currentStyle[c],g=b.style;
return null==e&&g&&g[c]&&(e=g[c]),ya.test(e)&&!wd.test(c)&&(d=g.left,f=b.runtimeStyle&&b.runtimeStyle.left,f&&(b.runtimeStyle.left=b.currentStyle.left),g.left="fontSize"===c?"1em":e,e=g.pixelLeft+"px",g.left=d,f&&(b.runtimeStyle.left=f)),""===e?"auto":e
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
var d=b.style,e=b.currentStyle,g=f.isNumeric(c)?"alpha(opacity="+100*c+")":"",m=e&&e.filter||d.filter||"";
d.zoom=1;
if(!(1<=c&&""===f.trim(m.replace(vb,""))&&d.removeAttribute&&(d.removeAttribute("filter"),e&&!e.filter)))d.filter=
vb.test(m)?m.replace(vb,g):m+" "+g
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
var e,g=[],m=function(b,c){
c=f.isFunction(c)?c():null==c?"":c;
g[g.length]=encodeURIComponent(b)+"="+encodeURIComponent(c)
};
d===c&&(d=f.ajaxSettings&&f.ajaxSettings.traditional);
if(f.isArray(b)||b.jquery&&!f.isPlainObject(b))f.each(b,function(){
m(this.name,this.value)
});
else for(e in b)za(e,b[e],d,m);
return g.join("&").replace(Bd,"+")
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
var g,m,p,j=this,n=b.indexOf(" ");
return 0<=n&&(g=b.slice(n,b.length),b=b.slice(0,n)),f.isFunction(d)?(e=d,d=c):d&&"object"==typeof d&&(m="POST"),f.ajax({
url:b,type:m,dataType:"html",
data:d,complete:function(b,c){
e&&j.each(e,p||[b.responseText,c,b])
}
}).done(function(b){
p=arguments;
j.html(g?f("<div>").append(b.replace(Id,"")).find(g):b)
}),this
};
f.each("ajaxStart ajaxStop ajaxComplete ajaxError ajaxSuccess ajaxSend".split(" "),function(b,c){
f.fn[c]=function(b){
return this.on(c,b)
}
});
f.each(["get","post"],function(b,d){
f[d]=function(b,e,g,m){
return f.isFunction(e)&&(m=m||g,g=e,e=c),f.ajax({
type:d,url:b,data:e,success:g,dataType:m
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
function e(b,d,v,p){
var q,y,s,x,B,F=d;
if(2!==Q){
Q=2;
n&&clearTimeout(n);
j=c;
m=p||"";
I.readyState=0<b?4:0;
if(v){
x=t;
p=I;
var D,L,J,Za,ab=x.contents,G=x.dataTypes,K=x.responseFields;
for(L in K)L in v&&(p[K[L]]=v[L]);
for(;
"*"===G[0];
)G.shift(),
D===c&&(D=x.mimeType||p.getResponseHeader("content-type"));
if(D)for(L in ab)if(ab[L]&&ab[L].test(D)){
G.unshift(L);
break
}if(G[0]in v)J=G[0];
else{
for(L in v){
if(!G[0]||x.converters[L+" "+G[0]]){
J=L;
break
}Za||(Za=L)
}J=J||Za
}x=v=J?(J!==G[0]&&G.unshift(J),v[J]):void 0
}if(200<=b&&300>b||304===b)if(t.ifModified&&(B=I.getResponseHeader("Last-Modified"),B&&(f.lastModified[g]=B),B=I.getResponseHeader("Etag"),B&&(f.etag[g]=B)),304===b)F="notmodified",q=!0;
else{
var H;
a:{
q=t;
y=x;
var V,F=q.dataTypes.slice();
v=
F[0];
D={

};
L=0;
q.dataFilter&&(y=q.dataFilter(y,q.dataType));
if(F[1])for(H in q.converters)D[H.toLowerCase()]=q.converters[H];
for(;
s=F[++L];
)if("*"!==s){
if("*"!==v&&v!==s){
H=D[v+" "+s]||D["* "+s];
if(!H)for(V in D)if(B=V.split(" "),B[1]===s&&(H=D[v+" "+B[0]]||D["* "+B[0]])){
!0===H?H=D[V]:!0!==D[V]&&(s=B[0],F.splice(L--,0,s));
break
}if(!0!==H)if(H&&q["throws"])y=H(y);
else try{
y=H(y)
}catch(xa){
H={
state:"parsererror",error:H?xa:"No conversion from "+v+" to "+s
};
break a
}
}v=s
}H={
state:"success",data:y
}
}q=
H;
F=q.state;
y=q.data;
s=q.error;
q=!s
}else if(s=F,!F||b)F="error",0>b&&(b=0);
I.status=b;
I.statusText=(d||F)+"";
q?M.resolveWith(A,[y,F,I]):M.rejectWith(A,[I,F,s]);
I.statusCode(z);
z=c;
l&&C.trigger("ajax"+(q?"Success":"Error"),[I,t,q?y:s]);
E.fireWith(A,[I,F]);
l&&(C.trigger("ajaxComplete",[I,t]),--f.active||f.event.trigger("ajaxStop"))
}
}"object"==typeof b&&(d=b,b=c);
d=d||{

};
var g,m,p,j,n,y,l,x,t=f.ajaxSetup({

},d),A=t.context||t,C=A!==t&&(A.nodeType||A instanceof f)?f(A):f.event,M=f.Deferred(),E=f.Callbacks("once memory"),
z=t.statusCode||{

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
return 2===Q?m:null
},getResponseHeader:function(b){
var d;
if(2===Q){
if(!p)for(p={

};
d=Fd.exec(m);
)p[d[1].toLowerCase()]=d[2];
d=p[b.toLowerCase()]
}return d===c?null:d
},overrideMimeType:function(b){
return Q||(t.mimeType=b),this
},abort:function(b){
return b=b||L,j&&j.abort(b),e(0,b),this
}
};
M.promise(I);
I.success=I.done;

I.error=I.fail;
I.complete=E.add;
I.statusCode=function(b){
if(b){
var c;
if(2>Q)for(c in b)z[c]=[z[c],b[c]];
else c=b[I.status],I.always(c)
}return this
};
t.url=((b||t.url)+"").replace(Ed,"").replace(Hd,pa[1]+"//");
t.dataTypes=f.trim(t.dataType||"*").toLowerCase().split(fa);
null==t.crossDomain&&(y=nc.exec(t.url.toLowerCase())||!1,t.crossDomain=y&&y.join(":")+(y[3]?"":"http:"===y[1]?80:443)!==pa.join(":")+(pa[3]?"":"http:"===pa[1]?80:443));
t.data&&t.processData&&"string"!=typeof t.data&&(t.data=f.param(t.data,
t.traditional));
V($a,t,d,I);
if(2===Q)return I;
l=t.global;
t.type=t.type.toUpperCase();
t.hasContent=!Gd.test(t.type);
l&&0===f.active++&&f.event.trigger("ajaxStart");
if(!t.hasContent&&(t.data&&(t.url+=(mc.test(t.url)?"&":"?")+t.data,delete t.data),g=t.url,!1===t.cache)){
y=f.now();
var J=t.url.replace(Jd,"$1_="+y);
t.url=J+(J===t.url?(mc.test(t.url)?"&":"?")+"_="+y:"")
}(t.data&&t.hasContent&&!1!==t.contentType||d.contentType)&&I.setRequestHeader("Content-Type",t.contentType);
t.ifModified&&(g=g||t.url,f.lastModified[g]&&
I.setRequestHeader("If-Modified-Since",f.lastModified[g]),f.etag[g]&&I.setRequestHeader("If-None-Match",f.etag[g]));
I.setRequestHeader("Accept",t.dataTypes[0]&&t.accepts[t.dataTypes[0]]?t.accepts[t.dataTypes[0]]+("*"!==t.dataTypes[0]?", "+qc+";
 q=0.01":""):t.accepts["*"]);
for(x in t.headers)I.setRequestHeader(x,t.headers[x]);
if(!t.beforeSend||!1!==t.beforeSend.call(A,I,t)&&2!==Q){
L="abort";
for(x in{
success:1,error:1,complete:1
})I[x](t[x]);
if(j=V(pc,t,d,I)){
I.readyState=1;
l&&C.trigger("ajaxSend",[I,
t]);
t.async&&0<t.timeout&&(n=setTimeout(function(){
I.abort("timeout")
},t.timeout));
try{
Q=1,j.send(F,e)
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
f.ajaxPrefilter("json jsonp",function(d,e,g){
var m,p,n,j=d.data,y=d.url,l=!1!==d.jsonp,t=l&&Wa.test(y),x=l&&
!t&&"string"==typeof j&&!(d.contentType||"").indexOf("application/x-www-form-urlencoded")&&Wa.test(j);
if("jsonp"===d.dataTypes[0]||t||x)return m=d.jsonpCallback=f.isFunction(d.jsonpCallback)?d.jsonpCallback():d.jsonpCallback,p=b[m],t?d.url=y.replace(Wa,"$1"+m):x?d.data=j.replace(Wa,"$1"+m):l&&(d.url+=(Kd.test(y)?"&":"?")+d.jsonp+"="+m),d.converters["script json"]=function(){
return n||f.error(m+" was not called"),n[0]
},d.dataTypes[0]="json",b[m]=function(){
n=arguments
},g.always(function(){
b[m]=p;
d[m]&&
(d.jsonpCallback=e.jsonpCallback,rc.push(m));
n&&f.isFunction(p)&&p(n[0]);
n=p=c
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
send:function(e,g){
d=D.createElement("script");
d.async="async";
b.scriptCharset&&(d.charset=b.scriptCharset);
d.src=b.url;
d.onload=d.onreadystatechange=function(b,e){
if(e||!d.readyState||/loaded|complete/.test(d.readyState))d.onload=d.onreadystatechange=null,f&&d.parentNode&&f.removeChild(d),d=c,e||g(200,"success")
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
var e;
return{
send:function(g,m){
var p,n,j=d.xhr();
d.username?j.open(d.type,d.url,d.async,d.username,d.password):j.open(d.type,d.url,d.async);
if(d.xhrFields)for(n in d.xhrFields)j[n]=
d.xhrFields[n];
d.mimeType&&j.overrideMimeType&&j.overrideMimeType(d.mimeType);
!d.crossDomain&&!g["X-Requested-With"]&&(g["X-Requested-With"]="XMLHttpRequest");
try{
for(n in g)j.setRequestHeader(n,g[n])
}catch(y){

}j.send(d.hasContent&&d.data||null);
e=function(b,g){
var n,y,s,l,t;
try{
if(e&&(g||4===j.readyState))if(e=c,p&&(j.onreadystatechange=f.noop,wb&&delete qa[p]),g)4!==j.readyState&&j.abort();
else{
n=j.status;
s=j.getAllResponseHeaders();
l={

};
(t=j.responseXML)&&t.documentElement&&(l.xml=t);
try{
l.text=
j.responseText
}catch(x){

}try{
y=j.statusText
}catch(A){
y=""
}!n&&d.isLocal&&!d.crossDomain?n=l.text?200:404:1223===n&&(n=204)
}
}catch(B){
g||m(-1,B)
}l&&m(n,y,l,s)
};
d.async?4===j.readyState?setTimeout(e,0):(p=++Md,wb&&(qa||(qa={

},f(b).unload(wb)),qa[p]=e),j.onreadystatechange=e):e()
},abort:function(){
e&&e(0,1)
}
}
}
});
var Ba,Xa,Nd=/^(?:toggle|show|hide)$/,Od=RegExp("^(?:([-+])=|)("+Fa+")([a-z%]*)$","i"),Pd=/queueHooks$/,Ca=[function(b,c,d){
var e,g,m,j,n,y,l=this,t=b.style,x={

},A=[],C=b.nodeType&&p(b);
d.queue||
(n=f._queueHooks(b,"fx"),null==n.unqueued&&(n.unqueued=0,y=n.empty.fire,n.empty.fire=function(){
n.unqueued||y()
}),n.unqueued++,l.always(function(){
l.always(function(){
n.unqueued--;
f.queue(b,"fx").length||n.empty.fire()
})
}));
1===b.nodeType&&("height"in c||"width"in c)&&(d.overflow=[t.overflow,t.overflowX,t.overflowY],"inline"===f.css(b,"display")&&"none"===f.css(b,"float")&&(!f.support.inlineBlockNeedsLayout||"inline"===xa(b.nodeName)?t.display="inline-block":t.zoom=1));
d.overflow&&(t.overflow="hidden",
f.support.shrinkWrapBlocks||l.done(function(){
t.overflow=d.overflow[0];
t.overflowX=d.overflow[1];
t.overflowY=d.overflow[2]
}));
for(e in c)g=c[e],Nd.exec(g)&&(delete c[e],g!==(C?"hide":"show")&&A.push(e));
if(g=A.length){
m=f._data(b,"fxshow")||f._data(b,"fxshow",{

});
C?f(b).show():l.done(function(){
f(b).hide()
});
l.done(function(){
var c;
f.removeData(b,"fxshow",!0);
for(c in x)f.style(b,c,x[c])
});
for(e=0;
e<g;
e++)c=A[e],j=l.createTween(c,C?m[c]:0),x[c]=m[c]||f.style(b,c),c in m||(m[c]=j.start,C&&(j.end=j.start,
j.start="width"===c||"height"===c?1:0))
}
}],sa={
"*":[function(b,c){
var d,e,g=this.createTween(b,c),m=Od.exec(c),j=g.cur(),p=+j||0,n=1,y=20;
if(m){
d=+m[2];
e=m[3]||(f.cssNumber[b]?"":"px");
if("px"!==e&&p){
p=f.css(g.elem,b,!0)||d||1;
do n=n||".5",p/=n,f.style(g.elem,b,p+e);
while(n!==(n=g.cur()/j)&&1!==n&&--y)
}g.unit=e;
g.start=p;
g.end=m[1]?p+(m[1]+1)*d:d
}return g
}]
};
f.Animation=f.extend(Cb,{
tweener:function(b,c){
f.isFunction(b)?(c=b,b=["*"]):b=b.split(" ");
for(var d,e=0,g=b.length;
e<g;
e++)d=b[e],sa[d]=sa[d]||
[],sa[d].unshift(c)
},prefilter:function(b,c){
c?Ca.unshift(b):Ca.push(b)
}
});
f.Tween=S;
S.prototype={
constructor:S,init:function(b,c,d,e,g,m){
this.elem=b;
this.prop=d;
this.easing=g||"swing";
this.options=c;
this.start=this.now=this.cur();
this.end=e;
this.unit=m||(f.cssNumber[d]?"":"px")
},cur:function(){
var b=S.propHooks[this.prop];
return b&&b.get?b.get(this):S.propHooks._default.get(this)
},run:function(b){
var c,d=S.propHooks[this.prop];
return this.options.duration?this.pos=c=f.easing[this.easing](b,this.options.duration*
b,0,1,this.options.duration):this.pos=c=b,this.now=(this.end-this.start)*c+this.start,this.options.step&&this.options.step.call(this.elem,this.now,this),d&&d.set?d.set(this):S.propHooks._default.set(this),this
}
};
S.prototype.init.prototype=S.prototype;
S.propHooks={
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
S.propHooks.scrollTop=S.propHooks.scrollLeft={
set:function(b){
b.elem.nodeType&&b.elem.parentNode&&(b.elem[b.prop]=b.now)
}
};
f.each(["toggle","show","hide"],function(b,c){
var d=f.fn[c];
f.fn[c]=function(e,g,m){
return null==e||"boolean"==typeof e||!b&&f.isFunction(e)&&f.isFunction(g)?d.apply(this,arguments):this.animate(Da(c,!0),e,g,m)
}
});
f.fn.extend({
fadeTo:function(b,c,d,f){
return this.filter(p).css("opacity",
0).show().end().animate({
opacity:c
},b,d,f)
},animate:function(b,c,d,e){
var g=f.isEmptyObject(b),m=f.speed(c,d,e);
c=function(){
var c=Cb(this,f.extend({

},b),m);
g&&c.stop(!0)
};
return g||!1===m.queue?this.each(c):this.queue(m.queue,c)
},stop:function(b,d,e){
var g=function(b){
var c=b.stop;
delete b.stop;
c(e)
};
return"string"!=typeof b&&(e=d,d=b,b=c),d&&!1!==b&&this.queue(b||"fx",[]),this.each(function(){
var c=!0,d=null!=b&&b+"queueHooks",m=f.timers,p=f._data(this);
if(d)p[d]&&p[d].stop&&g(p[d]);
else for(d in p)p[d]&&
p[d].stop&&Pd.test(d)&&g(p[d]);
for(d=m.length;
d--;
)m[d].elem===this&&(null==b||m[d].queue===b)&&(m[d].anim.stop(e),c=!1,m.splice(d,1));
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
f.fx=S.prototype.init;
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
var d,e,g,m,p,j,n,y={
top:0,left:0
},l=this[0],t=l&&l.ownerDocument;
if(t)return(e=t.body)===l?f.offset.bodyOffset(l):(d=t.documentElement,f.contains(d,l)?("undefined"!=typeof l.getBoundingClientRect&&(y=l.getBoundingClientRect()),g=Db(t),m=d.clientTop||e.clientTop||0,p=d.clientLeft||e.clientLeft||0,j=g.pageYOffset||d.scrollTop,n=g.pageXOffset||d.scrollLeft,{
top:y.top+j-m,left:y.left+n-p
}):y)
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
var g=f(b),m=g.offset(),p=f.css(b,"top"),n=f.css(b,"left"),y={

},l={

},t,x;
("absolute"===e||"fixed"===e)&&-1<f.inArray("auto",[p,n])?(l=g.position(),t=l.top,x=l.left):(t=parseFloat(p)||0,x=parseFloat(n)||0);
f.isFunction(c)&&(c=c.call(b,d,m));
null!=
c.top&&(y.top=c.top-m.top+t);
null!=c.left&&(y.left=c.left-m.left+x);
"using"in c?c.using.call(b,y):g.css(y)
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
f.fn[b]=function(g){
return f.access(this,function(b,g,m){
var p=Db(b);
if(m===c)return p?d in p?p[d]:p.document.documentElement[g]:b[g];
p?p.scrollTo(e?f(p).scrollLeft():m,e?m:f(p).scrollTop()):b[g]=m
},b,g,arguments.length,null)
}
});
f.each({
Height:"height",Width:"width"
},function(b,d){
f.each({
padding:"inner"+
b,content:d,"":"outer"+b
},function(e,g){
f.fn[g]=function(g,m){
var p=arguments.length&&(e||"boolean"!=typeof g),n=e||(!0===g||!0===m?"margin":"border");
return f.access(this,function(d,e,g){
var m;
return f.isWindow(d)?d.document.documentElement["client"+b]:9===d.nodeType?(m=d.documentElement,Math.max(d.body["scroll"+b],m["scroll"+b],d.body["offset"+b],m["offset"+b],m["client"+b])):g===c?f.css(d,e,g,n):f.style(d,e,g,n)
},d,p?g:c,p,null)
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
g++)if(e=c[g].e,c[g].m.length&&"object"===typeof c[g].m)for(var z=0,n=c[g].m.length;
z<n;
z++)if(d=c[g].m[z],""!==b.canPlayType(d)){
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
}catch(x){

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
var b={

},c=null,d=!0,e=!1;
try{
"undefined"!==typeof AudioContext?c=new AudioContext:"undefined"!==typeof webkitAudioContext?c=new webkitAudioContext:d=!1
}catch(g){
d=!1
}if(!d)if("undefined"!==typeof Audio)try{
new Audio
}catch(l){
e=!0
}else e=!0;
if(d){
var z="undefined"===typeof c.createGain?c.createGainNode():c.createGain();
z.gain.value=1;
z.connect(c.destination)
}var n=function(b){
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
n.prototype={
volume:function(b){
b=parseFloat(b);
if(0<=b&&1>=b){
this._volume=b;
d&&(z.gain.value=b);
for(var c in this._howls)if(this._howls.hasOwnProperty(c)&&!1===this._howls[c]._webAudio)for(b=0;
b<this._howls[c]._audioNode.length;
b++)this._howls[c]._audioNode[b].volume=this._howls[c]._volume*this._volume;
return this
}return d?z.gain.value:this._volume
},mute:function(){
this._setMuted(!0);
return this
},unmute:function(){
this._setMuted(!1);
return this
},_setMuted:function(b){
this._muted=b;
d&&(z.gain.value=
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
var x=null,C={

};
e||(x=new Audio,C={
mp3:!!x.canPlayType("audio/mpeg;
").replace(/^no$/,""),opus:!!x.canPlayType('audio/ogg;
 codecs="opus"').replace(/^no$/,""),ogg:!!x.canPlayType('audio/ogg;
 codecs="vorbis"').replace(/^no$/,""),wav:!!x.canPlayType('audio/wav;
 codecs="1"').replace(/^no$/,
""),aac:!!x.canPlayType("audio/aac;
").replace(/^no$/,""),m4a:!!(x.canPlayType("audio/x-m4a;
")||x.canPlayType("audio/m4a;
")||x.canPlayType("audio/aac;
")).replace(/^no$/,""),mp4:!!(x.canPlayType("audio/x-mp4;
")||x.canPlayType("audio/mp4;
")||x.canPlayType("audio/aac;
")).replace(/^no$/,""),weba:!!x.canPlayType('audio/webm;
 codecs="vorbis"').replace(/^no$/,"")
});
var t=new n(C),A=function(b){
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
"undefined"!==typeof c&&c&&t.iOSAutoEnable&&t._enableiOSAudio();
t._howls.push(this);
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
var l,x;
if(c._format)l=c._format;
else if(x=c._urls[g],(l=/^data:audio\/([^;
,]+);
/i.exec(x))||(l=/\.([^.]+)$/.exec(x.split("?",1)[0])),l)l=l[1].toLowerCase();
else{
c.on("loaderror",Error("Could not extract format from passed URLs, please add format parameter."));

return
}if(C[l]){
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
for(l=0;
l<d.length;
++l)g[l]=d.charCodeAt(l);
E(g.buffer,c,A)
}else{
var z=new XMLHttpRequest;
z.open("GET",A,!0);
z.responseType="arraybuffer";
z.onload=function(){
E(z.response,c,A)
};
z.onerror=function(){
c._webAudio&&(c._buffer=!0,c._webAudio=!1,c._audioNode=[],delete c._gainNode,delete b[A],c.load())
};

try{
z.send()
}catch(za){
z.onerror()
}
}
}else{
var J=new Audio;
J.addEventListener("error",function(){
J.error&&4===J.error.code&&(n.noAudio=!0);
c.on("loaderror",{
type:J.error?J.error.code:0
})
},!1);
c._audioNode.push(J);
J.src=d;
J._pos=0;
J.preload="auto";
J.volume=t._muted?0:c._volume*t.volume();
var V=function(){
c._duration=Math.ceil(10*J.duration)/10;
0===Object.getOwnPropertyNames(c._sprite).length&&(c._sprite={
_default:[0,1E3*c._duration]
});
c._loaded||(c._loaded=!0,c.on("load"));
c._autoplay&&c.play();
J.removeEventListener("canplaythrough",
V,!1)
};
J.addEventListener("canplaythrough",V,!1);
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
g._inactiveNode(function(n){
n._sprite=
d;
var l=0<n._pos?n._pos:g._sprite[d][0]/1E3,x=0;
g._webAudio?(x=g._sprite[d][1]/1E3-n._pos,0<n._pos&&(l=g._sprite[d][0]/1E3+l)):x=g._sprite[d][1]/1E3-(l-g._sprite[d][0]/1E3);
var A=!(!g._loop&&!g._sprite[d][2]),C="string"===typeof e?e:Math.round(Date.now()*Math.random())+"",z;
z=setTimeout(function(){
!g._webAudio&&A&&g.stop(C).play(d,C);
g._webAudio&&!A&&(g._nodeById(C).paused=!0,g._nodeById(C)._pos=0,g._clearEndTimer(C));
!g._webAudio&&!A&&g.stop(C);
g.on("end",C)
},1E3*(x/g._rate));
g._onendTimer.push({
timer:z,
id:C
});
if(g._webAudio){
z=g._sprite[d][0]/1E3;
var E=g._sprite[d][1]/1E3;
n.id=C;
n.paused=!1;
z=[A,z,E];
E=g._nodeById(C);
E.bufferSource=c.createBufferSource();
E.bufferSource.buffer=b[g._src];
E.bufferSource.connect(E.panner);
E.bufferSource.loop=z[0];
z[0]&&(E.bufferSource.loopStart=z[1],E.bufferSource.loopEnd=z[1]+z[2]);
E.bufferSource.playbackRate.value=g._rate;
g._playStart=c.currentTime;
n.gain.value=g._volume;
"undefined"===typeof n.bufferSource.start?A?n.bufferSource.noteGrainOn(0,l,86400):n.bufferSource.noteGrainOn(0,
l,x):A?n.bufferSource.start(0,l,86400):n.bufferSource.start(0,l,x)
}else if(4===n.readyState||!n.readyState&&navigator.isCocoonJS)n.readyState=4,n.id=C,n.currentTime=l,n.muted=t._muted||n.muted,n.volume=g._volume*t.volume(),setTimeout(function(){
n.play()
},0);
else{
g._clearEndTimer(C);
var F=d,Aa=e,ra=function(){
g.play(F,Aa);
n.removeEventListener("canplaythrough",ra,!1)
};
n.addEventListener("canplaythrough",ra,!1);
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
e&&(d._webAudio?e.gain.value=b:e.volume=b*t.volume());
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
var n=e?g._nodeById(e):g._activeNode();
n&&(g._pos3d=[b,c,d],n.panner.setPosition(b,c,d),n.panner.panningModel=g._model||"HRTF")
}
}else return g._pos3d;
return g
},fade:function(b,c,d,e,g){
var n=this,l=Math.abs(b-c),t=b>c?"down":"up",l=l/0.01,x=d/l;
if(!n._loaded)return n.on("load",function(){
n.fade(b,c,d,e,g)
}),n;
n.volume(b,g);
for(var A=1;
A<=l;
A++)(function(){
var b=
Math.round(1E3*(n._volume+("up"===t?0.01:-0.01)*A))/1E3;
setTimeout(function(){
n.volume(b,g);
b===c&&e&&e()
},x*A)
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
var g=navigator.isCocoonJS?"canplaythrough":"loadedmetadata",n=function(){
e.removeEventListener(g,n,!1);
b(e)
};
e.addEventListener(g,n,!1)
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
b[d].connect(z);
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
c=t._howls.indexOf(this);
null!==c&&0<=c&&t._howls.splice(c,1);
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
Howler:t,Howl:A
}
});
"undefined"!==typeof exports&&(exports.Howler=t,exports.Howl=A);
"undefined"!==typeof window&&(window.Howler=
t,window.Howl=A)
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
var z=l.getContext("2d");
ig.System.SCALE.CRISP(l,z);
var m=ig.getVendorAttribute(z,"backingStorePixelRatio")||1;
ig.normalizeVendorAttribute(z,"getImageDataHD");
var p=b.width/m,y=b.height/m;
l.width=Math.ceil(p);
l.height=Math.ceil(y);
z.drawImage(b,0,0,p,y);
return 1===m?z.getImageData(c,d,e,g):z.getImageDataHD(c,d,e,g)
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
var t=function(){
d[l]&&(b.requestAnimationFrame(t,g),e())
};
b.requestAnimationFrame(t,g);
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
var z=function(b){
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

var t=new this;
e=!1;
for(var A in c)t[A]="function"==typeof c[A]&&"function"==typeof C[A]&&g.test(c[A])?function(b,c){
return function(){
var d=this.parent;
this.parent=C[b];
var e=c.apply(this,arguments);
this.parent=d;
return e
}
}(A,c[A]):c[A];
d.prototype=t;
d.prototype.constructor=d;
d.extend=b.ig.Class.extend;
d.inject=z;
d.classId=t.classId=++l;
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
for(var l=g.getContext("2d"),z=l.getImageData(0,0,d,e),n=0;
n<e;
n++)for(var x=0;
x<d;
x++){
var C=4*(Math.floor(n/b)*this.width+Math.floor(x/b)),t=4*(n*d+x);
z.data[t]=c.data[C];
z.data[t+1]=c.data[C+1];
z.data[t+2]=c.data[C+2];
z.data[t+3]=c.data[C+3]
}l.putImageData(z,0,0);
this.data=g
},draw:function(b,c,d,e,g,l){
if(this.loaded){
var z=ig.system.scale;
g=(g?g:this.width)*z;
l=(l?l:this.height)*z;
ig.system.context.drawImage(this.data,
d?d*z:0,e?e*z:0,g,l,ig.system.getDrawPos(b),ig.system.getDrawPos(c),g,l);
ig.Image.drawCount++
}
},drawTile:function(b,c,d,e,g,l,z){
g=g?g:e;
if(this.loaded&&!(e>this.width||g>this.height)){
var n=ig.system.scale,x=Math.floor(e*n),C=Math.floor(g*n),t=l?-1:1,A=z?-1:1;
if(l||z)ig.system.context.save(),ig.system.context.scale(t,A);
ig.system.context.drawImage(this.data,Math.floor(d*e)%this.width*n,Math.floor(d*e/this.width)*g*n,x,C,ig.system.getDrawPos(b)*t-(l?x:0),ig.system.getDrawPos(c)*A-(z?C:0),x,C);
(l||
z)&&ig.system.context.restore();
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
d&&(l.addEventListener("canplaythrough",function n(c){
l.removeEventListener("canplaythrough",n,!1);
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
ig.main=function(b,c,d,e,g,l,z){
ig.system=new ig.System(b,d,e,g,l||1);
ig.input=new ig.Input;
ig.soundManager=new ig.SoundManager;
ig.music=new ig.Music;
ig.ready=!0;
(new (z||ig.Loader)(c,ig.resources)).load()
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
},trace:function(b,c,g,l,z,n){
var x={
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:b,y:c
},tile:{
x:0,y:0
}
},C=Math.ceil(Math.max(Math.abs(g),Math.abs(l))/this.tilesize);
if(1<C)for(var t=g/C,A=l/C,E=0;
E<C&&(t||A)&&!(this._traceStep(x,
b,c,t,A,z,n,g,l,E),b=x.pos.x,c=x.pos.y,x.collision.x&&(g=t=0),x.collision.y&&(l=A=0),x.collision.slope);
E++);
else this._traceStep(x,b,c,g,l,z,n,g,l,0);
return x
},_traceStep:function(b,c,g,l,z,n,x,C,t,A){
b.pos.x+=l;
b.pos.y+=z;
var E=0;
if(l){
var F=0<l?n:0,m=0>l?this.tilesize:0,E=Math.max(Math.floor(g/this.tilesize),0),p=Math.min(Math.ceil((g+x)/this.tilesize),this.height);
l=Math.floor((b.pos.x+F)/this.tilesize);
var y=Math.floor((c+F)/this.tilesize);
if(0<A||l==y||0>y||y>=this.width)y=-1;
if(0<=l&&l<this.width)for(var M=
E;
M<p&&!(-1!=y&&(E=this.data[M][y],1<E&&E<=this.lastSlope&&this._checkTileDef(b,E,c,g,C,t,n,x,y,M)));
M++)if(E=this.data[M][l],1==E||E>this.lastSlope||1<E&&this._checkTileDef(b,E,c,g,C,t,n,x,l,M)){
if(1<E&&E<=this.lastSlope&&b.collision.slope)break;
b.collision.x=!0;
b.tile.x=E;
c=b.pos.x=l*this.tilesize-F+m;
C=0;
break
}
}if(z){
F=0<z?x:0;
z=0>z?this.tilesize:0;
E=Math.max(Math.floor(b.pos.x/this.tilesize),0);
m=Math.min(Math.ceil((b.pos.x+n)/this.tilesize),this.width);
M=Math.floor((b.pos.y+F)/this.tilesize);

p=Math.floor((g+F)/this.tilesize);
if(0<A||M==p||0>p||p>=this.height)p=-1;
if(0<=M&&M<this.height)for(l=E;
l<m&&!(-1!=p&&(E=this.data[p][l],1<E&&E<=this.lastSlope&&this._checkTileDef(b,E,c,g,C,t,n,x,l,p)));
l++)if(E=this.data[M][l],1==E||E>this.lastSlope||1<E&&this._checkTileDef(b,E,c,g,C,t,n,x,l,M)){
if(1<E&&E<=this.lastSlope&&b.collision.slope)break;
b.collision.y=!0;
b.tile.y=E;
b.pos.y=M*this.tilesize-F+z;
break
}
}
},_checkTileDef:function(b,c,g,l,z,n,x,C,t,A){
var E=this.tiledef[c];
if(!E)return!1;
c=(E[2]-
E[0])*this.tilesize;
var F=(E[3]-E[1])*this.tilesize,m=E[4];
x=g+z+(0>F?x:0)-(t+E[0])*this.tilesize;
C=l+n+(0<c?C:0)-(A+E[1])*this.tilesize;
if(0<c*C-F*x){
if(0>z*-F+n*c)return m;
t=Math.sqrt(c*c+F*F);
A=F/t;
t=-c/t;
var p=x*A+C*t,E=A*p,p=t*p;
if(E*E+p*p>=z*z+n*n)return m||0.5>c*(C-n)-F*(x-z);
b.pos.x=g+z-E;
b.pos.y=l+n-p;
b.collision.slope={
x:c,y:F,nx:A,ny:t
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
var g=d/this.tilesize/ig.system.scale+1,l=e/this.tilesize/ig.system.scale+1,z=b*this.chunkSize/ig.system.scale%this.tilesize,n=c*this.chunkSize/ig.system.scale%this.tilesize;
b=Math.floor(b*this.chunkSize/this.tilesize/ig.system.scale);
c=Math.floor(c*this.chunkSize/this.tilesize/ig.system.scale);
var x=ig.$new("canvas");
x.width=d;
x.height=e;
x.retinaResolutionEnabled=!1;
e=x.getContext("2d");
ig.System.scaleMode(x,e);
d=ig.system.context;

ig.system.context=e;
for(e=0;
e<g;
e++)for(var C=0;
C<l;
C++)if(e+b<this.width&&C+c<this.height){
var t=this.data[C+c][e+b];
t&&this.tiles.drawTile(e*this.tilesize-z,C*this.tilesize-n,t-1,this.tilesize)
}ig.system.context=d;
return x
},draw:function(){
this.tiles.loaded&&this.enabled&&(this.preRender?this.drawPreRendered():this.drawTiled())
},drawPreRendered:function(){
this.preRenderedChunks||this.preRenderMapToChunks();
var b=ig.system.getDrawPos(this.scroll.x),c=ig.system.getDrawPos(this.scroll.y);
if(this.repeat)var d=
this.width*this.tilesize*ig.system.scale,b=(b%d+d)%d,d=this.height*this.tilesize*ig.system.scale,c=(c%d+d)%d;
var d=Math.max(Math.floor(b/this.chunkSize),0),e=Math.max(Math.floor(c/this.chunkSize),0),g=Math.ceil((b+ig.system.realWidth)/this.chunkSize),l=Math.ceil((c+ig.system.realHeight)/this.chunkSize),z=this.preRenderedChunks[0].length,n=this.preRenderedChunks.length;
this.repeat||(g=Math.min(g,z),l=Math.min(l,n));
for(var x=0;
e<l;
e++){
for(var C=0,t=d;
t<g;
t++){
var A=this.preRenderedChunks[e%n][t%z],
E=-b+t*this.chunkSize-C,F=-c+e*this.chunkSize-x;
ig.system.context.drawImage(A,E,F);
ig.Image.drawCount++;
this.debugChunks&&(ig.system.context.strokeStyle="#f0f",ig.system.context.strokeRect(E,F,this.chunkSize,this.chunkSize));
this.repeat&&A.width<this.chunkSize&&E+A.width<ig.system.realWidth&&(C+=this.chunkSize-A.width,g++)
}this.repeat&&A.height<this.chunkSize&&F+A.height<ig.system.realHeight&&(x+=this.chunkSize-A.height,l++)
}
},drawTiled:function(){
for(var b=0,c=null,d=(this.scroll.x/this.tilesize).toInt(),
e=(this.scroll.y/this.tilesize).toInt(),g=this.scroll.x%this.tilesize,l=this.scroll.y%this.tilesize,z=-g-this.tilesize,g=ig.system.width+this.tilesize-g,n=ig.system.height+this.tilesize-l,x=-1,l=-l-this.tilesize;
l<n;
x++,l+=this.tilesize){
var C=x+e;
if(C>=this.height||0>C){
if(!this.repeat)continue;
C=(C%this.height+this.height)%this.height
}for(var t=-1,A=z;
A<g;
t++,A+=this.tilesize){
b=t+d;
if(b>=this.width||0>b){
if(!this.repeat)continue;
b=(b%this.width+this.width)%this.width
}if(b=this.data[C][b])(c=this.anims[b-
1])?c.draw(A,l):this.tiles.drawTile(A,l,b-1,this.tilesize)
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

},g=Math.floor(d.pos.y/this.cellSize),l=Math.floor((d.pos.x+d.size.x)/this.cellSize)+1,z=Math.floor((d.pos.y+d.size.y)/this.cellSize)+1,n=Math.floor(d.pos.x/this.cellSize);
n<l;
n++)for(var x=g;
x<z;
x++)if(b[n])if(b[n][x]){
for(var C=b[n][x],t=0;
t<C.length;
t++)d.touches(C[t])&&!e[C[t].id]&&(e[C[t].id]=!0,ig.Entity.checkPair(d,C[t]));
C.push(d)
}else b[n][x]=[d];
else b[n]={

},b[n][x]=[d]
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
portraitMode:!0,desktop:{
actualSize:new Vector2(window.innerWidth,window.innerHeight),actualResolution:new Vector2(640,480)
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
z=this.dynamicClickableEntityDivs[d].entity_pos_y,g=this.dynamicClickableEntityDivs[d].width,e=this.dynamicClickableEntityDivs[d].height,n=Math.floor(l*this.scaleRatioMultiplier.x)+"px",z=Math.floor(z*this.scaleRatioMultiplier.y)+"px",g=Math.floor(g*this.scaleRatioMultiplier.x)+"px",c=Math.floor(e*this.scaleRatioMultiplier.y)+"px";
else var e=ig.domHandler.getElementById("#canvas"),e=ig.domHandler.getOffsets(e),n=e.left,x=e.top,l=this.dynamicClickableEntityDivs[d].entity_pos_x,z=this.dynamicClickableEntityDivs[d].entity_pos_y,
g=this.dynamicClickableEntityDivs[d].width,e=this.dynamicClickableEntityDivs[d].height,n=Math.floor(n+l*c)+"px",z=Math.floor(x+z*c)+"px",g=Math.floor(g*c)+"px",c=Math.floor(e*c)+"px";
ig.domHandler.css(b,{
"float":"left",position:"absolute",left:n,top:z,width:g,height:c,"z-index":3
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
for(var g in b){
this.soundList[g]=g;
c=b[g].path;
b=c+"."+ig.Sound.FORMAT.MP3.ext;
var l=c+"."+ig.Sound.FORMAT.OGG.ext;
ig.ua.mobile?ig.ua.iOS&&
(l=b):(c=navigator.userAgent.toLowerCase(),-1!=c.indexOf("safari")&&-1>=c.indexOf("chrome")&&(l=b));
var z=new XMLHttpRequest;
z.open("GET",l,!0);
z.responseType="arraybuffer";
z.onload=function(){
this.webaudio.context.decodeAudioData(z.response,function(b){
this.webaudio.buffer=b;
this.webaudio.source_loop={

};
this.bgmPlaying?this.play():this.stop()
}.bind(this),function(){
console.log('Error decoding audio "'+l+'".')
})
}.bind(this);
z.send();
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
},clickSound:{
path:"media/audio/play/click"
},grimreaper:{
path:"media/audio/play/grimreaper"
},laugh:{
path:"media/audio/play/laugh"
},button:{
path:"media/audio/play/button"
},openingSound:{
path:"media/audio/opening/opening"
}
},bgm:{
background:{
path:"media/audio/bgm",startOgg:0,endOgg:21.463,
startMp3:0,endMp3:21.463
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
for(var l=b[g],z="undefined"!=typeof l.identifier?l.identifier:"undefined"!=typeof l.pointerId?l.pointerId:1,n=(l.clientX-e.left)/c,l=(l.clientY-e.top)/d,x=0;
x<this.touches.length;
++x)this.touches[x].identifier==z&&this.touches.splice(x,1);
this.touches.push({
x:n,y:l,identifier:z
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
var z=(b.clientY-e.top)/d;
this.touches[l].x=(b.clientX-e.left)/c;
this.touches[l].y=z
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
splashDesktop:new ig.Image("media/graphics/splash/desktop/cover.jpg"),splashMobile:new ig.Image("media/graphics/splash/mobile/cover.jpg"),barFrame:new ig.Image("media/graphics/sprites/load-progress.png"),barFill:new ig.Image("media/graphics/sprites/load-complete.png"),init:function(b,c){
this.parent(b,c);
ig.apiHandler.run("MJSPreroll")
},end:function(){
this.parent();
if(ig.ua.mobile){
var b=
ig.domHandler.getElementById("#play");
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
ig.system.context.font="1px aimh";
ig.system.context.fillText("aimh",-100,-100);
ig.system.context.font="1px myriadpro-sembold";
ig.system.context.fillText("myriadpro-sembold",-100,-100);
ig.system.context.font="1px myriadpro-boldcond";
ig.system.context.fillText("myriadpro-boldcond",-100,-100);
this._drawStatus+=(this.status-this._drawStatus)/5;
ig.system.context.fillStyle="#000";
ig.system.context.fillRect(0,0,ig.system.width,ig.system.height);
var b=ig.system.scale,c,d,e;
ig.ua.mobile?(c=
250,d=0.5*ig.system.width-c/2+10,e=200,this.splashMobile.draw(0,0),this.barFrame.draw(125,480)):(c=250,d=0.5*ig.system.width-c/2-36,e=0,d+=40,this.splashDesktop.draw(0,0),this.barFrame.draw(200,280));
c*=this._drawStatus;
0<c&&this.barFill.draw(d*b,(e+280)*b,0,0,(c-10)*b,67*b)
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

},z={

},n=0,x=!1,C=!1,t=!1;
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
t=b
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
C=!0;
x=new ig.Timer;
for(var d in c)this.initEnd(d,c,l);
for(d in l)this.initStart(d,l,b,g),this.initDelta(d,z,b,l)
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
if(x.delta()<this.delay)return;
this.delay=0;
x.reset()
}if(this.paused||this.complete)return!1;
var c=(x.delta()+n)/this.duration,c=1<c?1:c,d=this.easing(c);
for(property in z)this.propUpdate(property,b,g,z,d);
if(1<=c){
if(0==this.loopNum||
!this.loop){
this.complete=!0;
if(this.onComplete)this.onComplete();
t&&t.start();
return!1
}if(this.loop==ig.Tween.Loop.Revert){
for(property in g)this.propSet(property,g,b);
n=0;
x.reset();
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
for(property in l)this.initDelta(property,z,b,l);
n=0;
x.reset();
-1!=this.loopNum&&this.loopNum--
}
}
};
this.pause=function(){
this.paused=!0;
n+=x.delta()
};
this.resume=function(){
this.paused=
!1;
x.reset()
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
var l=window.innerHeight/mobileHeight,z=window.innerWidth/
mobileWidth;
g.css("left",this.pos.x*z);
g.css("top",this.pos.y*l);
g.css("width",this.size.x*z);
g.css("height",this.size.y*l)
}else l=w/2-destW/2,z=h/2-destH/2,console.log(l,z),g.css("left",l+this.pos.x*multiplier),g.css("top",z+this.pos.y*multiplier),g.css("width",this.size.x*multiplier),g.css("height",this.size.y*multiplier);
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
var z=Math.floor(this.pos.y*ig.sizeHandler.scaleRatioMultiplier.y)+"px",n=Math.floor(this.size.x*ig.sizeHandler.scaleRatioMultiplier.x)+"px";
d=Math.floor(this.size.y*ig.sizeHandler.scaleRatioMultiplier.y)+"px"
}else e=ig.domHandler.getElementById("#canvas"),e=ig.domHandler.getOffsets(e),z=e.top,e=Math.floor(e.left+this.pos.x*d)+"px",z=Math.floor(z+this.pos.y*d)+"px",n=Math.floor(this.size.x*
d)+"px",d=Math.floor(this.size.y*d)+"px";
ig.domHandler.css(g,{
"float":"left",position:"absolute",left:e,top:z,width:n,height:d,"z-index":3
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

ig.module("game.entities.buttons.button-more-games").requires("game.entities.buttons.button","plugins.clickable-div-layer").defines(function(){
EntityButtonMoreGames=EntityButton.extend({
type:ig.Entity.TYPE.A,gravityFactor:0,logo:new ig.AnimationSheet("media/graphics/sprites/btn-more-games.png",240,55),size:{
x:240,y:55
},zIndex:750,clickableLayer:null,link:null,newWindow:!1,div_layer_name:"more-games",name:"moregames",init:function(b,c,d){
this.parent(b,c,d);
this.tweenPos=this.pos;
ig.global.wm||(this.div_layer_name=
d.div_layer_name?d.div_layer_name:"more-games",_SETTINGS.MoreGames.Enabled?(this.anims.idle=new ig.Animation(this.logo,0,[0],!0),this.currentAnim=this.anims.idle,_SETTINGS.MoreGames.Link&&(this.link=_SETTINGS.MoreGames.Link),_SETTINGS.MoreGames.NewWindow&&(this.newWindow=_SETTINGS.MoreGames.NewWindow),this.clickableLayer=new ClickableDivLayer(this)):this.kill())
},show:function(){
var b=ig.domHandler.getElementById("#"+this.div_layer_name);
ig.domHandler.show(b)
},hide:function(){
var b=ig.domHandler.getElementById("#"+
this.div_layer_name);
ig.domHandler.hide(b)
},clicked:function(){

},clicking:function(){
this.setScale(0.83,0.83)
},released:function(){

},update:function(){
this.parent();
if(ig.ua.mobile){
var b=ig.game.io.mouse.getPos();
b.x>this.pos.x&&b.x<this.pos.x+this.size.x&&b.y>this.pos.y&&b.y<this.pos.y+this.size.y?(this.mouseOver=!0,this.setScale(0.9,0.9)):(this.mouseOver=!1,this.setScale(0.85,0.85))
}else b=ig.game.io.mouse.getPos(),b.x>this.pos.x&&b.x<this.pos.x+this.size.x&&b.y>this.pos.y&&b.y<this.pos.y+this.size.y?
(this.mouseOver=!0,this.setScale(0.85,0.85)):(this.mouseOver=!1,this.setScale(0.8,0.8))
},moregamesTweenOut:function(){
this.tweenPos.x=ig.ua.mobile?-350:-440;
this.tween({
pos:{
x:this.tweenPos.x
}
},0.5,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Cubic.EaseInOut,delay:0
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
type:ig.Entity.TYPE.A,checkAgainst:ig.Entity.TYPE.BOTH,isFirstPressed:!1,isPressed:!1,isReleased:!1,isHovering:!1,hoveringItem:null,objectArray:[],clickedObjectList:[],ignorePause:!0,zIndex:5E4,check:function(b){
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
var l=w/2-destW/2,z=h/
2-destH/2;
w==mobileWidth?($("#"+g.id).css("left",this.pos.x),$("#"+g.id).css("top",this.pos.y)):($("#"+g.id).css("left",l+this.pos.x*multiplier),$("#"+g.id).css("top",z+this.pos.y*multiplier));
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

ig.module("game.entities.fade-screen").requires("impact.entity","plugins.director").defines(function(){
EntityFadeScreen=ig.Entity.extend({
size:{
x:0,y:0
},zIndex:100001,name:"fade",init:function(b,c,d){
this.parent(b,c,d);
this.alpha=0
},update:function(){
this.parent();
this.fade&&(this.alpha+=0.05,1<=this.alpha&&(this.fade=!1,this.alpha=0,ig.game.animPlay=!1,ig.game.director.loadLevel(this.levelLoad)))
},callFade:function(b){
this.levelLoad=b;
this.alpha=0.01;
this.fade=!0;
ig.game.animPlay=!0
},draw:function(){
this.parent();

ig.system.clear("rgba(0, 0, 0, "+this.alpha+")")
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

ig.module("game.entities.title").requires("impact.entity").defines(function(){
EntityTitle=ig.Entity.extend({
type:ig.Entity.TYPE.B,titleDesktop:new ig.Image("media/graphics/sprites/desktop/title.png"),titleMobile:new ig.Image("media/graphics/sprites/mobile/title.png"),zIndex:1E4,callOnce:!1,init:function(b,c,d){
this.parent(b,c,d);
ig.ua.mobile?(this.size.x=this.titleMobile.width,this.size.y=this.titleMobile.height,this.animSheet=new ig.AnimationSheet(this.titleMobile.path,this.size.x,this.size.y),this.addAnim("titleMobile",
1,[0]),this.currentAnim=this.anims.titleMobile):(this.size.x=this.titleDesktop.width,this.size.y=this.titleDesktop.height,this.animSheet=new ig.AnimationSheet(this.titleDesktop.path,this.size.x,this.size.y),this.addAnim("titleDesktop",1,[0]),this.currentAnim=this.anims.titleDesktop);
this.tweenPos=this.pos
},ready:function(){
this.btnPlay=ig.game.getEntitiesByType(EntityButtonPlay)[0];
this.btnHome=ig.game.getEntitiesByType(EntityButtonHome)[0]
},update:function(){
this.parent();
this.btnPlay.playClicked&&
!1==this.callOnce&&(this.tweenPos.x=ig.ua.mobile?-368:-447,this.tween({
pos:{
x:this.tweenPos.x
}
},0.5,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Cubic.EaseInOut,delay:0
}).start(),this.callOnce=!0)
}
})
});
ig.baked=!0;

ig.module("game.entities.question-box").requires("impact.entity").defines(function(){
EntityQuestionBox=ig.Entity.extend({
size:{
x:500,y:167
},animSheet:new ig.AnimationSheet("media/graphics/sprites/desktop/question-box.png",500,167),boxMobile:{
size:{
x:368,y:200
},sheet:new ig.AnimationSheet("media/graphics/sprites/mobile/question-box.png",368,200)
},zIndex:1E3,questionID:"",init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("boxDesktop",1,[0]);
ig.ua.mobile?(this.animSheet=this.boxMobile.sheet,this.addAnim("boxMobile",
1,[0]),this.currentAnim=this.anims.boxMobile,this.size.x=this.boxMobile.size.x,this.size.y=this.boxMobile.size.y):(this.currentAnim=this.anims.boxDesktop,this.size.x=this.size.x,this.size.y=this.size.y);
this.tweenPos=this.pos;
this.showText=!0
},ready:function(){
this.btnPlay=ig.game.getEntitiesByType(EntityButtonPlay)[0];
this.btnNext=ig.game.getEntitiesByType(EntityButtonNext)[0];
this.btnAnswer=ig.game.getEntitiesByType(EntityAnswerButton)[0]
},update:function(){
this.parent()
},tweenBoxIn:function(){
this.tweenPos.x=
ig.ua.mobile?55:70;
this.tween({
pos:{
x:this.tweenPos.x
}
},0.5,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Cubic.EaseInOut,delay:0
}).start()
},tweenBoxOut:function(){
this.tweenPos.x=ig.ua.mobile?-425:-570;
this.tween({
pos:{
x:this.tweenPos.x
}
},0.5,{
onComplete:function(){
this.pos.x=640
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseInOut,delay:0
}).start()
},draw:function(){
this.parent();
this.ctx=ig.system.context;
this.ctx.save();
this.showText&&(ig.ua.mobile?(this.ctx.fillStyle="#000000",this.ctx.font=
"30px myriadpro-boldcond",this.ctx.textAlign="center",0==ig.game.clickValue?this.ctx.fillText(_STRINGS.Game.question1,this.pos.x+0.5*this.size.x,160):1==ig.game.question||5==ig.game.question?(this.ctx.fillStyle="#000000",this.ctx.font="26px myriadpro-boldcond",this.ctx.textAlign="center",this.ctx.fillText(_STRINGS.Game.questionList[ig.game.question].question,this.pos.x+0.5*this.size.x,160)):10<ig.game.question?this.ctx.fillText(_STRINGS.Game.questionList[0].question,this.pos.x+0.5*this.size.x,160):
this.ctx.fillText(_STRINGS.Game.questionList[ig.game.question].question,this.pos.x+0.5*this.size.x,160)):(this.ctx.fillStyle="#000000",this.ctx.font="40px myriadpro-boldcond",this.ctx.textAlign="center",0==ig.game.clickValue?this.ctx.fillText(_STRINGS.Game.question1,this.pos.x+0.5*this.size.x,120):1==ig.game.question||5==ig.game.question?(this.ctx.fillStyle="#000000",this.ctx.font="36px myriadpro-boldcond",this.ctx.textAlign="center",this.ctx.fillText(_STRINGS.Game.questionList[ig.game.question].question,
this.pos.x+0.5*this.size.x,120)):10<ig.game.question?this.ctx.fillText(_STRINGS.Game.questionList[0].question,this.pos.x+0.5*this.size.x,120):this.ctx.fillText(_STRINGS.Game.questionList[ig.game.question].question,this.pos.x+0.5*this.size.x,120)));
this.ctx.restore()
}
})
});
ig.baked=!0;

ig.module("game.entities.answer-box").requires("impact.entity").defines(function(){
EntityAnswerBox=ig.Entity.extend({
size:{
x:322,y:49
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/sprites/desktop/answer-box.png",322,49),answerMobile:{
size:{
x:236,y:58
},sheet:new ig.AnimationSheet("media/graphics/sprites/mobile/answer-box.png",236,58)
},zIndex:1E4,arrayMonth:"JANUARY FEBRUARY MARCH APRIL MAY JUNE JULY AUGUST SEPTEMBER OCTOBER NOVEMBER DECEMBER".split(" "),boxID:"",init:function(b,
c,d){
this.parent(b,c,d);
this.addAnim("answerDesktop",1,[0]);
ig.ua.mobile?(this.animSheet=this.answerMobile.sheet,this.addAnim("answerMobile",1,[0]),this.currentAnim=this.anims.answerMobile,this.size.x=this.answerMobile.size.x,this.size.y=this.answerMobile.size.y):(this.currentAnim=this.anims.answerDesktop,this.size.x=this.size.x,this.size.y=this.size.y);
this.tweenPos=this.pos;
this.showText=!0
},ready:function(){
this.btnPlay=ig.game.getEntitiesByType(EntityButtonPlay)[0];
this.btnNext=ig.game.getEntitiesByType(EntityButtonNext)[0];

this.btnHome=ig.game.getEntitiesByType(EntityButtonHome)[0]
},update:function(){
this.parent()
},boxTweenIn:function(){
this.tweenPos.x=ig.ua.mobile?118:155;
this.tween({
pos:{
x:this.tweenPos.x
}
},0.5,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Cubic.EaseInOut,delay:0
}).start()
},boxTweenOut:function(){
this.tweenPos.x=ig.ua.mobile?-362:-485;
this.tween({
pos:{
x:this.tweenPos.x
}
},0.5,{
onComplete:function(){
this.pos.x=640
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseInOut,delay:0
}).start()
},draw:function(){
this.parent();

this.ctx=ig.system.context;
this.ctx.save();
if(this.showText){
if(ig.ua.mobile){
this.ctx.fillStyle="#000000";
this.ctx.font="30px myriadpro-cond";
this.ctx.textAlign="center";
this.ctx.fillText(this.arrayMonth[ig.game.month],this.pos.x+0.5*this.size.x,335);
var b=ig.game.date%10,c=ig.game.date%100;
1==b&&11!=c?this.ctx.fillText(ig.game.date+"ST",this.pos.x+0.5*this.size.x,420):2==b&&12!=c?this.ctx.fillText(ig.game.date+"ND",this.pos.x+0.5*this.size.x,420):3==b&&13!=c?this.ctx.fillText(ig.game.date+"RD",
this.pos.x+0.5*this.size.x,420):this.ctx.fillText(ig.game.date+"TH",this.pos.x+0.5*this.size.x,420);
this.ctx.fillText(ig.game.year,this.pos.x+0.5*this.size.x,505)
}else this.ctx.fillStyle="#000000",this.ctx.font="30px myriadpro-cond",this.ctx.textAlign="center",this.ctx.fillText(this.arrayMonth[ig.game.month],this.pos.x+0.5*this.size.x,250),b=ig.game.date%10,c=ig.game.date%100,1==b&&11!=c?this.ctx.fillText(ig.game.date+"ST",this.pos.x+0.5*this.size.x,315):2==b&&12!=c?this.ctx.fillText(ig.game.date+
"ND",this.pos.x+0.5*this.size.x,315):3==b&&13!=c?this.ctx.fillText(ig.game.date+"RD",this.pos.x+0.5*this.size.x,315):this.ctx.fillText(ig.game.date+"TH",this.pos.x+0.5*this.size.x,315),this.ctx.fillText(ig.game.year,this.pos.x+0.5*this.size.x,380);
this.ctx.restore()
}
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-next").requires("impact.entity").defines(function(){
var b=new ig.Timer;
EntityButtonNext=ig.Entity.extend({
size:{
x:190,y:84
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/sprites/desktop/btn-next.png",190,84),nextMobile:{
size:{
x:190,y:84
},sheet:new ig.AnimationSheet("media/graphics/sprites/mobile/btn-next.png",190,84)
},zIndex:1E4,nextClicked:!1,callOnce:!1,callOnce1:!1,textDelay:!1,textDuration:0.2,showText:!1,init:function(b,d,e){
this.parent(b,
d,e);
this.addAnim("nextDesktop",1,[0]);
ig.ua.mobile?(this.animSheet=this.nextMobile.sheet,this.addAnim("nextMobile",1,[0]),this.currentAnim=this.anims.nextMobile):this.currentAnim=this.anims.nextDesktop;
this.tweenPos=this.pos
},ready:function(){
this.btnPlay=ig.game.getEntitiesByType(EntityButtonPlay)[0];
this.btnHome=ig.game.getEntitiesByType(EntityButtonHome)[0];
this.QuestionBox=ig.game.getEntitiesByType(EntityQuestionBox)[0];
this.btnAnswer=ig.game.getEntitiesByType(EntityAnswerButton)[0]
},update:function(){
this.parent();

this.textDelay&&0<this.textDelay.delta()&&(this.textDelay=!1,!1==this.callOnce&&(ig.game.clickValue+=1,this.callOnce=!0));
var b=ig.game.io.mouse.getPos();
b.x>this.pos.x&&b.x<this.pos.x+this.size.x&&b.y>this.pos.y&&b.y<this.pos.y+this.size.y?(this.mouseOver=!0,this.setScale(0.85,0.85)):(this.mouseOver=!1,this.setScale(0.8,0.8))
},clicked:function(){

},clicking:function(){
this.setScale(0.78,0.78)
},released:function(){
var c=new Date,d=c.getDate(),e=c.getMonth()+1,c=c.getFullYear(),g=ig.game.date,l=ig.game.year;

ig.game.month+1>=e&&g>d&&l>=c?(this.showText=!0,this.textTimer=100):!1==this.callOnce1&&(this.textTimerDelay(),ig.game.countScore+=1,this.questionScrolling(),this.btnPlay.boxTweenOut(),this.btnPlay.arrowLTweenOut(),this.btnPlay.arrowRTweenOut(),this.nextTweenOut(),this.buttonTweenIn(),ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.button),b.reset(),d=(new Date).getFullYear(),ig.game.age=d-ig.game.year,this.callOnce1=!0)
},nextTweenIn:function(){
this.tweenPos.x=ig.ua.mobile?170:
245;
this.tween({
pos:{
x:this.tweenPos.x
}
},0.5,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Cubic.EaseInOut,delay:0
}).start()
},nextTweenOut:function(){
this.tweenPos.x=ig.ua.mobile?-310:-395;
this.tween({
pos:{
x:this.tweenPos.x
}
},0.5,{
onComplete:function(){
this.callOnce1=!1;
this.pos.x=640
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseInOut,delay:0
}).start()
},questionScrolling:function(){
for(var b=ig.game.getEntitiesByType(EntityQuestionBox),d=0;
d<b.length;
d++)"question1"==b[d].questionID?
b[d].tweenBoxOut():b[d].tweenBoxIn()
},buttonTweenIn:function(){
for(var b=ig.game.getEntitiesByType(EntityAnswerButton),d=0;
d<b.length;
d++)"answer1"==b[d].answerID?b[d].tweenButtonIn():"answer2"==b[d].answerID?b[d].tweenButtonIn():"answer3"==b[d].answerID?b[d].tweenButtonIn():"answer4"==b[d].answerID&&b[d].tweenButtonIn()
},buttonTweenOut:function(){
for(var b=ig.game.getEntitiesByType(EntityAnswerButton),d=0;
d<b.length;
d++)"answer1"==b[d].answerID?b[d].tweenButtonOut():"answer2"==b[d].answerID?b[d].tweenButtonOut():
"answer3"==b[d].answerID?b[d].tweenButtonOut():"answer4"==b[d].answerID&&b[d].tweenButtonOut()
},buttonTweenIn1:function(){
for(var b=ig.game.getEntitiesByType(EntityAnswerButton),d=0;
d<b.length;
d++)"answer5"==b[d].answerID?b[d].tweenButtonIn():"answer6"==b[d].answerID?b[d].tweenButtonIn():"answer7"==b[d].answerID?b[d].tweenButtonIn():"answer8"==b[d].answerID&&b[d].tweenButtonIn()
},buttonTweenOut1:function(){
for(var b=ig.game.getEntitiesByType(EntityAnswerButton),d=0;
d<b.length;
d++)"answer5"==b[d].answerID?
b[d].tweenButtonOut():"answer6"==b[d].answerID?b[d].tweenButtonOut():"answer7"==b[d].answerID?b[d].tweenButtonOut():"answer8"==b[d].answerID&&b[d].tweenButtonOut()
},buttonTweenIn2:function(){
for(var b=ig.game.getEntitiesByType(EntityAnswerButton),d=0;
d<b.length;
d++)"answer1"==b[d].answerID?b[d].tweenButtonIn():"answer2"==b[d].answerID?b[d].tweenButtonIn():"answer3"==b[d].answerID&&b[d].tweenButtonIn()
},buttonTweenOut2:function(){
for(var b=ig.game.getEntitiesByType(EntityAnswerButton),d=0;
d<b.length;
d++)"answer1"==
b[d].answerID?b[d].tweenButtonOut():"answer2"==b[d].answerID?b[d].tweenButtonOut():"answer3"==b[d].answerID&&b[d].tweenButtonOut()
},buttonTweenIn3:function(){
for(var b=ig.game.getEntitiesByType(EntityAnswerButton),d=0;
d<b.length;
d++)"answer5"==b[d].answerID?b[d].tweenButtonIn():"answer6"==b[d].answerID?b[d].tweenButtonIn():"answer7"==b[d].answerID&&b[d].tweenButtonIn()
},buttonTweenOut3:function(){
for(var b=ig.game.getEntitiesByType(EntityAnswerButton),d=0;
d<b.length;
d++)"answer5"==b[d].answerID?b[d].tweenButtonOut():
"answer6"==b[d].answerID?b[d].tweenButtonOut():"answer7"==b[d].answerID&&b[d].tweenButtonOut()
},buttonTweenIn4:function(){
for(var b=ig.game.getEntitiesByType(EntityAnswerButton),d=0;
d<b.length;
d++)"answer1"==b[d].answerID?b[d].tweenButtonIn():"answer2"==b[d].answerID&&b[d].tweenButtonIn()
},buttonTweenOut4:function(){
for(var b=ig.game.getEntitiesByType(EntityAnswerButton),d=0;
d<b.length;
d++)"answer1"==b[d].answerID?b[d].tweenButtonOut():"answer2"==b[d].answerID&&b[d].tweenButtonOut()
},buttonTweenIn5:function(){
for(var b=
ig.game.getEntitiesByType(EntityAnswerButton),d=0;
d<b.length;
d++)"answer5"==b[d].answerID?b[d].tweenButtonIn():"answer6"==b[d].answerID&&b[d].tweenButtonIn()
},buttonTweenOut5:function(){
for(var b=ig.game.getEntitiesByType(EntityAnswerButton),d=0;
d<b.length;
d++)"answer5"==b[d].answerID?b[d].tweenButtonOut():"answer6"==b[d].answerID&&b[d].tweenButtonOut()
},textTimerDelay:function(){
this.textDelay||(this.callOnce=!1,this.textDelay=new ig.Timer(this.textDuration))
},draw:function(){
this.parent();
this.ctx=
ig.system.context;
0.1>this.textTimer?this.showText=!1:this.textTimer--;
this.showText&&(this.ctx.save(),this.ctx.fillStyle="#DC143C",this.ctx.textAlign="center",this.ctx.font="20px myriadpro-sembold",this.ctx.globalAlpha=1*(this.textTimer/100),this.ctx.fillText("Please Input Valid Date",this.pos.x+70,this.pos.y-80+this.textTimer),this.ctx.restore())
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.arrow-left").requires("impact.entity").defines(function(){
var b=new ig.Timer;
EntityArrowLeft=ig.Entity.extend({
size:{
x:66,y:66
},type:ig.Entity.TYPE.B,checkAgainst:ig.Entity.TYPE.A,animSheet:new ig.AnimationSheet("media/graphics/sprites/desktop/arrow-left.png",66,66),arrowMobile:{
sheet:new ig.AnimationSheet("media/graphics/sprites/mobile/arrow-left.png",66,66)
},zIndex:1E4,leftID:"",callOnce:!1,init:function(b,d,e){
this.parent(b,d,e);
this.addAnim("arrowDesktop",1,[0]);

ig.ua.mobile?(this.animSheet=this.arrowMobile.sheet,this.addAnim("arrowMobile",1,[0]),this.currentAnim=this.anims.arrowMobile):this.currentAnim=this.anims.arrowDesktop;
this.tweenPos=this.pos
},ready:function(){
this.btnPlay=ig.game.getEntitiesByType(EntityButtonPlay)[0];
this.btnNext=ig.game.getEntitiesByType(EntityButtonNext)[0];
this.btnHome=ig.game.getEntitiesByType(EntityButtonHome)[0]
},update:function(){
this.parent();
var b=ig.game.io.mouse.getPos();
b.x>this.pos.x&&b.x<this.pos.x+this.size.x&&b.y>
this.pos.y&&b.y<this.pos.y+this.size.y?(this.mouseOver=!0,this.setScale(0.85,0.85)):(this.mouseOver=!1,this.setScale(0.8,0.8))
},clicked:function(){
switch(this.leftID){
case "left1":ig.game.date=1;
ig.game.month=1>ig.game.month?11:ig.game.month-1;
break;
case "left2":ig.game.date=1==ig.game.month?ig.game.year%4?2>ig.game.date?28:ig.game.date-1:2>ig.game.date?29:ig.game.date-1:2>ig.game.date?31:ig.game.date-1;
break;
case "left3":ig.game.year=2>ig.game.year?9999:ig.game.year-1
}ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.clickSound);

b.reset()
},clicking:function(){
this.setScale(0.78,0.78)
},released:function(){

},arrowTweenIn:function(){
this.tweenPos.x=ig.ua.mobile?50:80;
this.tween({
pos:{
x:this.tweenPos.x
}
},0.5,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Cubic.EaseInOut,delay:0
}).start()
},arrowTweenOut:function(){
this.tweenPos.x=ig.ua.mobile?-430:-560;
this.tween({
pos:{
x:this.tweenPos.x
}
},0.5,{
onComplete:function(){
this.pos.x=640
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseInOut,delay:0
}).start()
},check:function(b){
b instanceof
EntityPointer&&b&&(this.mouseOver=!0)
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.arrow-right").requires("impact.entity").defines(function(){
var b=new ig.Timer;
EntityArrowRight=ig.Entity.extend({
size:{
x:66,y:66
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/sprites/desktop/arrow-right.png",66,66),arrowMobile:{
sheet:new ig.AnimationSheet("media/graphics/sprites/mobile/arrow-right.png",66,66)
},zIndex:1E4,rightID:"",callOnce:!1,init:function(b,d,e){
this.parent(b,d,e);
this.addAnim("arrowDesktop",1,[0]);
ig.ua.mobile?(this.animSheet=
this.arrowMobile.sheet,this.addAnim("arrowMobile",1,[0]),this.currentAnim=this.anims.arrowMobile):this.currentAnim=this.anims.arrowDesktop;
this.tweenPos=this.pos
},ready:function(){
this.btnPlay=ig.game.getEntitiesByType(EntityButtonPlay)[0];
this.btnNext=ig.game.getEntitiesByType(EntityButtonNext)[0];
this.btnHome=ig.game.getEntitiesByType(EntityButtonHome)[0]
},update:function(){
this.parent();
var b=ig.game.io.mouse.getPos();
b.x>this.pos.x&&b.x<this.pos.x+this.size.x&&b.y>this.pos.y&&b.y<this.pos.y+this.size.y?
(this.mouseOver=!0,this.setScale(0.85,0.85)):(this.mouseOver=!1,this.setScale(0.8,0.8))
},clicked:function(){
switch(this.rightID){
case "right1":ig.game.date=1;
ig.game.month=10<ig.game.month?0:ig.game.month+1;
break;
case "right2":ig.game.date=1==ig.game.month?0==ig.game.year%4?28<ig.game.date?1:ig.game.date+1:27<ig.game.date?1:ig.game.date+1:30<ig.game.date?1:ig.game.date+1;
break;
case "right3":var c=(new Date).getFullYear();
ig.game.year=ig.game.year>c-1?ig.game.year+0:ig.game.year+1
}ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.clickSound);

b.reset()
},clicking:function(){
this.setScale(0.78,0.78)
},released:function(){

},arrowTweenIn:function(){
this.tweenPos.x=ig.ua.mobile?370:515;
this.tween({
pos:{
x:this.tweenPos.x
}
},0.5,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Cubic.EaseInOut,delay:0
}).start()
},arrowTweenOut:function(){
this.tweenPos.x=ig.ua.mobile?-110:-125;
this.tween({
pos:{
x:this.tweenPos.x
}
},0.5,{
onComplete:function(){
this.pos.x=640
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseInOut,delay:0
}).start()
},check:function(b){
b instanceof
EntityPointer&&b&&(this.mouseOver=!0)
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-home").requires("impact.entity").defines(function(){
var b=new ig.Timer;
EntityButtonHome=ig.Entity.extend({
type:ig.Entity.TYPE.B,size:{
x:48,y:47
},animSheet:new ig.AnimationSheet("media/graphics/sprites/desktop/btn-home.png",48,47),zIndex:1E4,homeClicked:!1,callOnce:!1,clickValDelay:!1,delayDuration:0.3,init:function(b,d,e){
this.parent(b,d,e);
this.addAnim("btnhome",1,[0]);
this.currentAnim=this.anims.btnhome;
this.tweenPos=this.pos
},ready:function(){
this.btnPlay=
ig.game.getEntitiesByType(EntityButtonPlay)[0]
},update:function(){
this.parent();
!0==this.hide?(this.currentAnim=null,this.type=ig.Entity.TYPE.NONE):(this.currentAnim=this.anims.btnhome,this.type=ig.Entity.TYPE.B);
this.clickValDelay&&0<this.clickValDelay.delta()&&(this.clickValDelay=!1,ig.game.clickValue=0,ig.game.question=0);
var b=ig.game.io.mouse.getPos();
b.x>this.pos.x&&b.x<this.pos.x+this.size.x&&b.y>this.pos.y&&b.y<this.pos.y+this.size.y?(this.mouseOver=!0,this.setScale(1,1)):(this.mouseOver=
!1,this.setScale(0.95,0.95))
},clicking:function(){
this.setScale(0.9,0.9)
},clicked:function(){

},homeTweenIn:function(){
this.tweenPos.x=ig.ua.mobile?425:585;
this.tween({
pos:{
x:this.tweenPos.x
}
},0.5,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Cubic.EaseInOut,delay:0
}).start()
},homeTweenOut:function(){
this.tweenPos.x=-55;
this.tween({
pos:{
x:this.tweenPos.x
}
},0.5,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Cubic.EaseInOut,delay:0
}).start()
},released:function(){
ig.game.totalScore=
0;
ig.game.countScore=0;
ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.button);
b.reset();
this.clickValueDelay();
this.fadeScreen()
},check:function(b){
b instanceof EntityPointer&&b&&(this.mouseOver=!0)
},fadeScreen:function(){
this.fade=ig.game.getEntityByName("fade");
this.fade.callFade(ig.game.director.currentLevel)
},clickValueDelay:function(){
this.clickValDelay||(this.clickValDelay=new ig.Timer(this.delayDuration))
}
})
});
ig.baked=!0;

ig.module("game.entities.main-game").requires("impact.entity","game.entities.question-box","game.entities.answer-box","game.entities.buttons.button-next","game.entities.buttons.arrow-left","game.entities.buttons.arrow-right","game.entities.buttons.button-home").defines(function(){
EntityMainGame=ig.Entity.extend({
size:{
x:10,y:10
},callOnce:!1,animSheet:new ig.AnimationSheet("media/graphics/sprites/desktop/background.png",640,480),mainMobile:{
sheet:new ig.AnimationSheet("media/graphics/sprites/mobile/background.png",
480,640)
},init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("mainDesktop",1,[0]);
ig.ua.mobile?(this.animSheet=this.mainMobile.sheet,this.addAnim("mainMobile",1,[0]),this.currentAnim=this.anims.mainMobile,ig.game.spawnEntity(EntityQuestionBox,530,60,{
questionID:"question1"
}),ig.game.spawnEntity(EntityAnswerBox,603,295,{
boxID:"box1"
}),ig.game.spawnEntity(EntityAnswerBox,603,380,{
boxID:"box2"
}),ig.game.spawnEntity(EntityAnswerBox,603,465,{
boxID:"box3"
}),ig.game.spawnEntity(EntityQuestionBox,603,60,
{
questionID:"question2"
}),ig.game.spawnEntity(EntityAnswerButton,603,290,{
answerID:"answer1"
}),ig.game.spawnEntity(EntityAnswerButton,603,375,{
answerID:"answer2"
}),ig.game.spawnEntity(EntityAnswerButton,603,460,{
answerID:"answer3"
}),ig.game.spawnEntity(EntityAnswerButton,603,545,{
answerID:"answer4"
}),ig.game.spawnEntity(EntityAnswerButton,603,290,{
answerID:"answer5"
}),ig.game.spawnEntity(EntityAnswerButton,603,375,{
answerID:"answer6"
}),ig.game.spawnEntity(EntityAnswerButton,603,460,{
answerID:"answer7"
}),
ig.game.spawnEntity(EntityAnswerButton,603,545,{
answerID:"answer8"
}),ig.game.spawnEntity(EntityButtonNext,620,540),ig.game.spawnEntity(EntityArrowLeft,530,292,{
leftID:"left1"
}),ig.game.spawnEntity(EntityArrowLeft,530,377,{
leftID:"left2"
}),ig.game.spawnEntity(EntityArrowLeft,530,462,{
leftID:"left3"
}),ig.game.spawnEntity(EntityArrowRight,850,292,{
rightID:"right1"
}),ig.game.spawnEntity(EntityArrowRight,850,377,{
rightID:"right2"
}),ig.game.spawnEntity(EntityArrowRight,850,462,{
rightID:"right3"
}),ig.game.spawnEntity(EntityButtonHome,
960,10)):(this.currentAnim=this.anims.mainDesktop,ig.game.spawnEntity(EntityQuestionBox,690,30,{
questionID:"question1"
}),ig.game.spawnEntity(EntityAnswerBox,800,215,{
boxID:"box1"
}),ig.game.spawnEntity(EntityAnswerBox,800,280,{
boxID:"box2"
}),ig.game.spawnEntity(EntityAnswerBox,800,345,{
boxID:"box3"
}),ig.game.spawnEntity(EntityQuestionBox,800,30,{
questionID:"question2"
}),ig.game.spawnEntity(EntityAnswerButton,800,215,{
answerID:"answer1"
}),ig.game.spawnEntity(EntityAnswerButton,800,280,{
answerID:"answer2"
}),
ig.game.spawnEntity(EntityAnswerButton,800,345,{
answerID:"answer3"
}),ig.game.spawnEntity(EntityAnswerButton,800,410,{
answerID:"answer4"
}),ig.game.spawnEntity(EntityAnswerButton,800,215,{
answerID:"answer5"
}),ig.game.spawnEntity(EntityAnswerButton,800,280,{
answerID:"answer6"
}),ig.game.spawnEntity(EntityAnswerButton,800,345,{
answerID:"answer7"
}),ig.game.spawnEntity(EntityAnswerButton,800,410,{
answerID:"answer8"
}),ig.game.spawnEntity(EntityButtonNext,885,400),ig.game.spawnEntity(EntityArrowLeft,720,205,
{
leftID:"left1"
}),ig.game.spawnEntity(EntityArrowLeft,720,270,{
leftID:"left2"
}),ig.game.spawnEntity(EntityArrowLeft,720,335,{
leftID:"left3"
}),ig.game.spawnEntity(EntityArrowRight,1150,205,{
rightID:"right1"
}),ig.game.spawnEntity(EntityArrowRight,1150,270,{
rightID:"right2"
}),ig.game.spawnEntity(EntityArrowRight,1150,335,{
rightID:"right3"
}),ig.game.spawnEntity(EntityButtonHome,1280,10));
this.tweenPos=this.pos
},ready:function(){
this.btnPlay=ig.game.getEntitiesByType(EntityButtonPlay)[0];
this.btnHome=
ig.game.getEntitiesByType(EntityButtonHome)[0]
},update:function(){
this.parent();
this.btnPlay.playClicked&&!1==this.callOnce&&(this.tweenPos.x=0,this.tween({
pos:{
x:this.tweenPos.x
}
},0.5,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Cubic.EaseInOut,delay:0
}).start(),this.callOnce=!0)
}
})
});
ig.baked=!0;

ig.module("game.entities.grim-reaper").requires("impact.entity").defines(function(){
var b=new ig.Timer,c=new ig.Timer;
EntityGrimReaper=ig.Entity.extend({
animSheet:new ig.AnimationSheet("media/graphics/sprites/desktop/grim.png",213,283),grimMobile:{
sheet:new ig.AnimationSheet("media/graphics/sprites/mobile/grim.png",273,363)
},scale:{
x:0,y:0
},zIndex:1E3,floating:20,upperLimit:!1,init:function(b,c,g){
this.parent(b,c,g);
this.addAnim("grim",1,[0]);
this._offset.x=0.5*this.animSheet.width-30;
this._offset.y=
0.5*this.animSheet.height;
ig.ua.mobile?(this.animSheet=this.grimMobile.sheet,this.addAnim("grimMobile",1,[0]),this.currentAnim=this.anims.grimMobile):this.currentAnim=this.anims.grim
},update:function(){
this.parent();
this.setScale(this.scale.x,this.scale.y);
this.upperLimit?(this.floating+=1,this.pos.y+=0.5,20<=this.floating&&(this.upperLimit=!1)):(this.floating-=1,this.pos.y-=0.5,0>=this.floating&&(this.upperLimit=!0))
},grimShow:function(){
this.grimSound=Math.random();
this.resultBox=ig.game.getEntitiesByType(EntityResultBox)[0];

var d=this.tween({
scale:{
x:0,y:0
}
},0.5,{
easing:ig.Tween.Easing.Quintic.EaseIn
}),e=this.tween({
scale:{
x:1,y:1
}
},0.5,{
onComplete:function(){
this.resultBox.resultShow()
}.bind(this),easing:ig.Tween.Easing.Sinusoidal.EaseIn
});
d.chain(e);
d.start();
0.5>this.grimSound?(ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.laugh),c.reset()):(ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.grimreaper),b.reset())
},grimHide:function(){
this.tween({
pos:{
y:800
}
},0.5,{
onComplete:function(){
this.kill()
}.bind(this),
easing:ig.Tween.Easing.Sinusoidal.EaseIn
}).start()
}
})
});
ig.baked=!0;

ig.module("game.entities.result-box").requires("impact.entity").defines(function(){
EntityResultBox=ig.Entity.extend({
animSheet:new ig.AnimationSheet("media/graphics/sprites/desktop/balloon.png",422,109),boxMobile:{
sheet:new ig.AnimationSheet("media/graphics/sprites/mobile/balloon.png",422,108)
},zIndex:1E3,scale:{
x:0,y:0
},showText:!1,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("box",1,[0]);
this._offset.x=0.5*this.animSheet.width;
this._offset.y=0.5*this.animSheet.height;
ig.ua.mobile?(this.animSheet=
this.boxMobile.sheet,this.addAnim("boxMobile",1,[0]),this.currentAnim=this.anims.boxMobile):this.currentAnim=this.anims.box;
this.resultText=3*Math.random();
ig.game.result=Math.abs(76-ig.game.totalScore);
ig.game.result2=Math.abs(ig.game.result+ig.game.age)
},update:function(){
this.parent();
this.setScale(this.scale.x,this.scale.y)
},resultShow:function(){
var b=this.tween({
scale:{
x:0,y:0
}
},0.5,{
easing:ig.Tween.Easing.Quintic.EaseIn
}),c=this.tween({
scale:{
x:1,y:1
}
},0.5,{
onComplete:function(){
this.showText=
!0;
this.btnRestart=ig.ua.mobile?ig.game.spawnEntity(EntityButtonRestart,ig.system.width/2-40,530):ig.game.spawnEntity(EntityButtonRestart,ig.system.width/2-40,380);
this.btnRestart.buttonShow()
}.bind(this),easing:ig.Tween.Easing.Sinusoidal.EaseIn
});
b.chain(c);
b.start()
},resultHide:function(){
this.btnRestart=ig.game.getEntitiesByType(EntityButtonRestart)[0];
this.tween({
pos:{
y:-300
}
},0.5,{
onComplete:function(){
this.btnRestart.kill();
this.kill()
}.bind(this),easing:ig.Tween.Easing.Sinusoidal.EaseIn
}).start()
},
draw:function(){
this.parent();
this.ctx=ig.system.context;
this.ctx.save();
this.showText&&(100>ig.game.age&&0<ig.game.age?ig.ua.mobile?(this.ctx.fillStyle="#DC143C",this.ctx.textAlign="center",0<this.resultText&&1>this.resultText?(this.ctx.font="30px myriadpro-boldcond",this.ctx.fillText(_STRINGS.Results.Result+ig.game.result+_STRINGS.Results.Result00,240,105),this.ctx.fillText(_STRINGS.Results.Title,ig.system.width/2,130)):1<this.resultText&&2>this.resultText?(this.ctx.font="30px myriadpro-boldcond",
this.ctx.fillText(_STRINGS.Results.Result1+ig.game.result+_STRINGS.Results.Result00,240,105),this.ctx.fillText(_STRINGS.Results.Title,ig.system.width/2,130)):2<this.resultText&&3>this.resultText&&(this.ctx.font="30px myriadpro-boldcond",this.ctx.fillText(_STRINGS.Results.Result2+ig.game.result2+_STRINGS.Results.Result22,240,105),this.ctx.fillText(_STRINGS.Results.Title,ig.system.width/2,130))):(this.ctx.fillStyle="#DC143C",this.ctx.textAlign="center",0<this.resultText&&1>this.resultText?(this.ctx.font=
"30px myriadpro-boldcond",this.ctx.fillText(_STRINGS.Results.Result+ig.game.result+_STRINGS.Results.Result00,ig.system.width/2,55),this.ctx.fillText(_STRINGS.Results.Title,ig.system.width/2,80)):1<this.resultText&&2>this.resultText?(this.ctx.font="30px myriadpro-boldcond",this.ctx.fillText(_STRINGS.Results.Result1+ig.game.result+_STRINGS.Results.Result00,ig.system.width/2,55),this.ctx.fillText(_STRINGS.Results.Title,ig.system.width/2,80)):2<this.resultText&&3>this.resultText&&(this.ctx.font="30px myriadpro-boldcond",
this.ctx.fillText(_STRINGS.Results.Result2+ig.game.result2+_STRINGS.Results.Result22,ig.system.width/2,55),this.ctx.fillText(_STRINGS.Results.Title,ig.system.width/2,80))):0==ig.game.age?ig.ua.mobile?(this.ctx.fillStyle="#DC143C",this.ctx.textAlign="center",0<this.resultText&&1>this.resultText?(this.ctx.font="30px myriadpro-boldcond",this.ctx.fillText(_STRINGS.Results.Result+_STRINGS.Results.Result4,240,105),this.ctx.fillText(_STRINGS.Results.Title,ig.system.width/2,130)):1<this.resultText&&2>this.resultText?
(this.ctx.font="30px myriadpro-boldcond",this.ctx.fillText(_STRINGS.Results.Result1+_STRINGS.Results.Result5,240,105),this.ctx.fillText(_STRINGS.Results.Title,ig.system.width/2,130)):2<this.resultText&&3>this.resultText&&(this.ctx.font="30px myriadpro-boldcond",this.ctx.fillText(_STRINGS.Results.Result2+_STRINGS.Results.Result6,240,105),this.ctx.fillText(_STRINGS.Results.Title,ig.system.width/2,130))):(this.ctx.fillStyle="#DC143C",this.ctx.textAlign="center",0<this.resultText&&1>this.resultText?(this.ctx.font=
"30px myriadpro-boldcond",this.ctx.fillText(_STRINGS.Results.Result+_STRINGS.Results.Result4,ig.system.width/2,55),this.ctx.fillText(_STRINGS.Results.Title,ig.system.width/2,80)):1<this.resultText&&2>this.resultText?(this.ctx.font="30px myriadpro-boldcond",this.ctx.fillText(_STRINGS.Results.Result1+_STRINGS.Results.Result5,ig.system.width/2,55),this.ctx.fillText(_STRINGS.Results.Title,ig.system.width/2,80)):2<this.resultText&&3>this.resultText&&(this.ctx.font="30px myriadpro-boldcond",this.ctx.fillText(_STRINGS.Results.Result2+
_STRINGS.Results.Result6,ig.system.width/2,55),this.ctx.fillText(_STRINGS.Results.Title,ig.system.width/2,80))):ig.ua.mobile?(this.ctx.fillStyle="#DC143C",this.ctx.textAlign="center",0<this.resultText&&1>this.resultText?(this.ctx.font="30px myriadpro-boldcond",this.ctx.fillText(_STRINGS.Results.Result3,240,105),this.ctx.fillText(_STRINGS.Results["Result3.1"]+ig.game.age+_STRINGS.Results.Result22,240,130)):1<this.resultText&&2>this.resultText?(this.ctx.font="30px myriadpro-boldcond",this.ctx.fillText(_STRINGS.Results.Result3,
240,105),this.ctx.fillText(_STRINGS.Results["Result3.1"]+ig.game.age+_STRINGS.Results.Result22,240,130)):2<this.resultText&&3>this.resultText&&(this.ctx.font="30px myriadpro-boldcond",this.ctx.fillText(_STRINGS.Results.Result3,240,105),this.ctx.fillText(_STRINGS.Results["Result3.1"]+ig.game.age+_STRINGS.Results.Result22,240,130))):(this.ctx.fillStyle="#DC143C",this.ctx.textAlign="center",0<this.resultText&&1>this.resultText?(this.ctx.font="30px myriadpro-boldcond",this.ctx.fillText(_STRINGS.Results.Result3,
ig.system.width/2,55),this.ctx.fillText(_STRINGS.Results["Result3.1"]+ig.game.age+_STRINGS.Results.Result22,ig.system.width/2,80)):1<this.resultText&&2>this.resultText?(this.ctx.font="30px myriadpro-boldcond",this.ctx.fillText(_STRINGS.Results.Result3,ig.system.width/2,55),this.ctx.fillText(_STRINGS.Results["Result3.1"]+ig.game.age+_STRINGS.Results.Result22,ig.system.width/2,80)):2<this.resultText&&3>this.resultText&&(this.ctx.font="30px myriadpro-boldcond",this.ctx.fillText(_STRINGS.Results.Result3,
ig.system.width/2,55),this.ctx.fillText(_STRINGS.Results["Result3.1"]+ig.game.age+_STRINGS.Results.Result22,ig.system.width/2,80))),this.ctx.restore())
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-play").requires("impact.entity").defines(function(){
var b=new ig.Timer;
EntityButtonPlay=ig.Entity.extend({
size:{
x:128,y:128
},type:ig.Entity.TYPE.B,checkAgainst:ig.Entity.TYPE.A,animSheet:new ig.AnimationSheet("media/graphics/sprites/desktop/btn-play.png",128,128),playMobile:{
size:{
x:173,y:173
},sheet:new ig.AnimationSheet("media/graphics/sprites/mobile/btn-play.png",173,173)
},zIndex:1E4,playClicked:!1,callOnce:!1,init:function(b,d,e){
this.parent(b,d,e);
this.addAnim("btnplay",
1,[0]);
ig.ua.mobile?(this.animSheet=this.playMobile.sheet,this.addAnim("btnplayMobile",1,[0]),this.currentAnim=this.anims.btnplayMobile):this.currentAnim=this.anims.btnplay;
this.tweenPos=this.pos
},ready:function(){
this.btnHome=ig.game.getEntitiesByType(EntityButtonHome)[0];
this.btnNext=ig.game.getEntitiesByType(EntityButtonNext)[0];
this.QuestionBox=ig.game.getEntitiesByType(EntityQuestionBox)[0];
this.btnMoreGames=ig.game.getEntitiesByType(EntityButtonMoreGames)[0]
},update:function(){
this.parent();

var b=ig.game.io.mouse.getPos();
b.x>this.pos.x&&b.x<this.pos.x+this.size.x&&b.y>this.pos.y&&b.y<this.pos.y+this.size.y?(this.mouseOver=!0,this.setScale(1.07,1.07)):(this.mouseOver=!1,this.setScale(1,1))
},clicked:function(){

},clicking:function(){
this.setScale(0.96,0.96)
},released:function(){
!1==this.callOnce&&(this.playClicked=!0,this.playTweenOut(),this.btnHome.homeTweenIn(),this.QuestionBox.tweenBoxIn(),this.boxTweenIn(),this.arrowLTweenIn(),this.arrowRTweenIn(),this.btnNext.nextTweenIn(),ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.button),
b.reset(),this.callOnce=!0);
ig.game.hideOverlay(["more-games"]);
this.btnMoreGames.moregamesTweenOut()
},playTweenOut:function(){
this.tweenPos.x=ig.ua.mobile?-330:-390;
this.tween({
pos:{
x:this.tweenPos.x
}
},0.5,{
onComplete:function(){
this.callOnce=!1
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseInOut,delay:0
}).start()
},boxTweenIn:function(){
for(var b=ig.game.getEntitiesByType(EntityAnswerBox),d=0;
d<b.length;
d++)"box1"==b[d].boxID?b[d].boxTweenIn():"box2"==b[d].boxID?b[d].boxTweenIn():"box3"==b[d].boxID&&
b[d].boxTweenIn()
},boxTweenOut:function(){
for(var b=ig.game.getEntitiesByType(EntityAnswerBox),d=0;
d<b.length;
d++)"box1"==b[d].boxID?b[d].boxTweenOut():"box2"==b[d].boxID?b[d].boxTweenOut():"box3"==b[d].boxID&&b[d].boxTweenOut()
},arrowLTweenIn:function(){
for(var b=ig.game.getEntitiesByType(EntityArrowLeft),d=0;
d<b.length;
d++)"left1"==b[d].leftID?b[d].arrowTweenIn():"left2"==b[d].leftID?b[d].arrowTweenIn():"left3"==b[d].leftID&&b[d].arrowTweenIn()
},arrowLTweenOut:function(){
for(var b=ig.game.getEntitiesByType(EntityArrowLeft),
d=0;
d<b.length;
d++)"left1"==b[d].leftID?b[d].arrowTweenOut():"left2"==b[d].leftID?b[d].arrowTweenOut():"left3"==b[d].leftID&&b[d].arrowTweenOut()
},arrowRTweenIn:function(){
for(var b=ig.game.getEntitiesByType(EntityArrowRight),d=0;
d<b.length;
d++)"right1"==b[d].rightID?b[d].arrowTweenIn():"right2"==b[d].rightID?b[d].arrowTweenIn():"right3"==b[d].rightID&&b[d].arrowTweenIn()
},arrowRTweenOut:function(){
for(var b=ig.game.getEntitiesByType(EntityArrowRight),d=0;
d<b.length;
d++)"right1"==b[d].rightID?b[d].arrowTweenOut():
"right2"==b[d].rightID?b[d].arrowTweenOut():"right3"==b[d].rightID&&b[d].arrowTweenOut()
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-sound").requires("game.entities.buttons.button").defines(function(){
var b=new ig.Timer;
EntityButtonSound=EntityButton.extend({
type:ig.Entity.TYPE.A,gravityFactor:0,animSheet:new ig.AnimationSheet("media/graphics/sprites/mobile/btn-sound.png",47,48),zIndex:10001,size:{
x:50,y:50
},mutetest:!1,name:"soundtest",init:function(b,d,e){
this.parent(b,d,e);
this.addAnim("unmute",1,[0]);
this.addAnim("mute",1,[1]);
ig.game.muteSound?(this.currentAnim=this.anims.unmute,ig.soundHandler.unmuteAll()):
(this.currentAnim=this.anims.mute,ig.soundHandler.muteAll())
},update:function(){
this.parent();
var b=ig.game.io.mouse.getPos();
b.x>this.pos.x&&b.x<this.pos.x+this.size.x&&b.y>this.pos.y&&b.y<this.pos.y+this.size.y?(this.mouseOver=!0,this.setScale(1,1)):(this.mouseOver=!1,this.setScale(0.95,0.95))
},clicked:function(){

},clicking:function(){
this.setScale(0.9,0.9)
},released:function(){
ig.game.muteSound=!ig.game.muteSound;
ig.game.muteSound?(this.currentAnim=this.anims.unmute,ig.soundHandler.unmuteAll()):
(this.currentAnim=this.anims.mute,ig.soundHandler.muteAll());
ig.game.io.storageSet("sound-DGR",ig.game.muteSound);
ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.button);
b.reset()
},check:function(b){
b instanceof EntityPointer&&b&&(this.mouseOver=!0)
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.answer-button").requires("impact.entity").defines(function(){
var b=new ig.Timer;
EntityAnswerButton=ig.Entity.extend({
size:{
x:415,y:63
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/sprites/desktop/answer-button.png",415,63),answerMobile:{
size:{
x:281,y:69
},sheet:new ig.AnimationSheet("media/graphics/sprites/mobile/answer-button.png",281,69)
},zIndex:1E3,answerClicked:!1,answerID:"",callOnce:!1,textDelay:!1,textDuration:0.2,readyButton:!1,txtSz:36,
txtSzSc:1,init:function(b,d,e){
this.parent(b,d,e);
this.addAnim("answerDesktop",1,[0]);
ig.ua.mobile?(this.animSheet=this.answerMobile.sheet,this.addAnim("answerMobile",1,[0]),this.currentAnim=this.anims.answerMobile):this.currentAnim=this.anims.answerDesktop;
this.tweenPos=this.pos
},ready:function(){
this.btnNext=ig.game.getEntitiesByType(EntityButtonNext)[0];
this.btnHome=ig.game.getEntitiesByType(EntityButtonHome)[0]
},update:function(){
this.parent();
this.textDelay&&0<this.textDelay.delta()&&(this.textDelay=
!1,!1==this.callOnce&&(ig.game.question+=1,this.callOnce=!0));
var b=ig.game.io.mouse.getPos();
b.x>this.pos.x&&b.x<this.pos.x+this.size.x&&b.y>this.pos.y&&b.y<this.pos.y+this.size.y?(this.mouseOver=!0,this.txtSzSc=0.85,this.setScale(0,this.txtSzSc)):(this.mouseOver=!1,this.txtSzSc=0.8,this.setScale(this.txtSzSc,this.txtSzSc))
},clicking:function(){
this.txtSzSc=0.78;
this.setScale(this.txtSzSc,this.txtSzSc)
},clicked:function(){

},released:function(){
if(this.readybutton)switch(this.answerID){
case "answer1":!1==
this.callOnce1&&(ig.game.clickValue+=1,this.textTimerDelay(),this.tweenButtonAnswer(),this.valueB1(),ig.game.countScore+=1,ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.button),b.reset(),this.callOnce1=!0);
break;
case "answer2":!1==this.callOnce1&&(ig.game.clickValue+=1,this.textTimerDelay(),this.tweenButtonAnswer(),this.valueB2(),ig.game.countScore+=1,ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.button),b.reset(),this.callOnce1=!0);
break;
case "answer3":!1==
this.callOnce1&&(ig.game.clickValue+=1,this.textTimerDelay(),this.tweenButtonAnswer(),this.valueB3(),ig.game.countScore+=1,ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.button),b.reset(),this.callOnce1=!0);
break;
case "answer4":!1==this.callOnce1&&(ig.game.clickValue+=1,this.textTimerDelay(),this.tweenButtonAnswer(),this.valueB4(),ig.game.countScore+=1,ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.button),b.reset(),this.callOnce1=!0);
break;
case "answer5":!1==
this.callOnce1&&(ig.game.clickValue+=1,this.textTimerDelay(),this.tweenButtonAnswer(),this.valueB5(),ig.game.countScore+=1,ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.button),b.reset(),this.callOnce1=!0);
break;
case "answer6":!1==this.callOnce1&&(ig.game.clickValue+=1,this.textTimerDelay(),this.tweenButtonAnswer(),this.valueB6(),ig.game.countScore+=1,ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.button),b.reset(),this.callOnce1=!0);
break;
case "answer7":!1==
this.callOnce1&&(ig.game.clickValue+=1,this.textTimerDelay(),this.tweenButtonAnswer(),this.valueB7(),ig.game.countScore+=1,ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.button),b.reset(),this.callOnce1=!0);
break;
case "answer8":!1==this.callOnce1&&(ig.game.clickValue+=1,this.textTimerDelay(),this.tweenButtonAnswer(),this.valueB8(),ig.game.countScore+=1,ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.button),b.reset(),this.callOnce1=!0)
}
},tweenButtonIn:function(){
this.tweenPos.x=
ig.ua.mobile?123:160;
this.tween({
pos:{
x:this.tweenPos.x
}
},0.5,{
onComplete:function(){
this.callOnce1=!1;
this.readybutton=!0;
this.pos.x=this.tweenPos.x
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseInOut,delay:0
}).start()
},tweenButtonOut:function(){
this.readybutton=!1;
this.tweenPos.x=ig.ua.mobile?-357:-480;
this.tween({
pos:{
x:this.tweenPos.x
}
},0.5,{
onComplete:function(){
this.pos.x=640
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseInOut,delay:0
}).start()
},questionScrolling:function(){
if(11<ig.game.clickValue)for(var b=
ig.game.getEntitiesByType(EntityQuestionBox),d=0;
d<b.length;
d++)"question2"==b[d].questionID&&b[d].tweenBoxOut();
else{
b=ig.game.getEntitiesByType(EntityQuestionBox);
for(d=0;
d<b.length;
d++)"question2"==b[d].questionID?b[d].tweenBoxOut():b[d].tweenBoxIn()
}
},questionScrolling1:function(){
if(11<ig.game.clickValue)for(var b=ig.game.getEntitiesByType(EntityQuestionBox),d=0;
d<b.length;
d++)"question1"==b[d].questionID&&b[d].tweenBoxOut();
else{
b=ig.game.getEntitiesByType(EntityQuestionBox);
for(d=0;
d<b.length;
d++)"question1"==
b[d].questionID?b[d].tweenBoxOut():b[d].tweenBoxIn()
}
},tweenButtonAnswer:function(){
switch(ig.game.clickValue){
case 2:this.questionScrolling();
this.btnNext.buttonTweenOut();
this.btnNext.buttonTweenIn1();
break;
case 3:this.questionScrolling1();
this.btnNext.buttonTweenOut1();
this.btnNext.buttonTweenIn2();
break;
case 4:this.questionScrolling();
this.btnNext.buttonTweenOut2();
this.btnNext.buttonTweenIn1();
break;
case 5:this.questionScrolling1();
this.btnNext.buttonTweenOut1();
this.btnNext.buttonTweenIn2();

break;
case 6:this.questionScrolling();
this.btnNext.buttonTweenOut2();
this.btnNext.buttonTweenIn3();
break;
case 7:this.questionScrolling1();
this.btnNext.buttonTweenOut3();
this.btnNext.buttonTweenIn2();
break;
case 8:this.questionScrolling();
this.btnNext.buttonTweenOut2();
this.btnNext.buttonTweenIn3();
break;
case 9:this.questionScrolling1();
this.btnNext.buttonTweenOut3();
this.btnNext.buttonTweenIn4();
break;
case 10:this.questionScrolling();
this.btnNext.buttonTweenOut4();
this.btnNext.buttonTweenIn3();
break;

case 11:this.questionScrolling1();
this.btnNext.buttonTweenOut3();
this.btnNext.buttonTweenIn4();
break;
case 12:this.questionScrolling(),this.btnNext.buttonTweenOut4(),this.btnHome.hide=!0,ig.ua.mobile?(this.grimReaper=ig.game.spawnEntity(EntityGrimReaper,ig.system.width/2-30,ig.system.height/2-20),ig.game.spawnEntity(EntityResultBox,ig.system.width/2,120)):(this.grimReaper=ig.game.spawnEntity(EntityGrimReaper,ig.system.width/2,ig.system.height/2),ig.game.spawnEntity(EntityResultBox,ig.system.width/
2,70)),this.grimReaper.grimShow()
}
},textTimerDelay:function(){
this.textDelay||(this.callOnce=!1,this.textDelay=new ig.Timer(this.textDuration))
},valueB1:function(){
switch(ig.game.countScore){
case 1:ig.game.totalScore=20>ig.game.age?ig.game.totalScore+0:20<=ig.game.age&&30>=ig.game.age?ig.game.totalScore+0:ig.game.totalScore+5;
break;
case 2:ig.game.totalScore+=10;
break;
case 3:ig.game.totalScore+=10;
break;
case 4:ig.game.totalScore+=10;
break;
case 5:ig.game.totalScore+=0;
break;
case 6:ig.game.totalScore+=
10;
break;
case 7:ig.game.totalScore=20>ig.game.age?ig.game.totalScore+5:20<=ig.game.age&&30>=ig.game.age?ig.game.totalScore+8:ig.game.totalScore+10;
break;
case 8:ig.game.totalScore+=10;
break;
case 9:ig.game.totalScore+=0;
break;
case 10:ig.game.totalScore+=10;
break;
case 11:ig.game.totalScore+=0
}
},valueB2:function(){
switch(ig.game.countScore){
case 1:ig.game.totalScore+=0;
break;
case 2:ig.game.totalScore+=10;
break;
case 3:ig.game.totalScore+=10;
break;
case 4:ig.game.totalScore+=10;
break;
case 5:ig.game.totalScore=
20>ig.game.age?ig.game.totalScore+3:20<=ig.game.age&&30>=ig.game.age?ig.game.totalScore+3:ig.game.totalScore+5;
break;
case 6:ig.game.totalScore+=10;
break;
case 7:ig.game.totalScore=20>ig.game.age?ig.game.totalScore+2:ig.game.totalScore+5;
break;
case 8:ig.game.totalScore+=10;
break;
case 9:ig.game.totalScore+=3;
break;
case 10:ig.game.totalScore+=10;
break;
case 11:ig.game.totalScore+=3
}
},valueB3:function(){
switch(ig.game.countScore){
case 1:ig.game.totalScore+=10;
break;
case 2:ig.game.totalScore+=10;
break;
case 3:ig.game.totalScore+=
10;
break;
case 4:ig.game.totalScore+=10;
break;
case 5:ig.game.totalScore=20>ig.game.age?ig.game.totalScore+10:20<=ig.game.age&&30>=ig.game.age?ig.game.totalScore+12:ig.game.totalScore+14;
break;
case 6:ig.game.totalScore+=10;
break;
case 7:ig.game.totalScore+=0;
break;
case 8:ig.game.totalScore+=10;
break;
case 9:ig.game.totalScore+=10;
break;
case 10:ig.game.totalScore+=10;
break;
case 11:ig.game.totalScore+=10
}
},valueB4:function(){
switch(ig.game.countScore){
case 1:ig.game.totalScore+=10;
break;
case 2:ig.game.totalScore+=
10;
break;
case 3:ig.game.totalScore+=10;
break;
case 4:ig.game.totalScore+=10;
break;
case 5:ig.game.totalScore+=10;
break;
case 6:ig.game.totalScore+=10;
break;
case 7:ig.game.totalScore+=10;
break;
case 8:ig.game.totalScore+=10;
break;
case 9:ig.game.totalScore+=10;
break;
case 10:ig.game.totalScore+=10;
break;
case 11:ig.game.totalScore+=10
}
},valueB5:function(){
switch(ig.game.countScore){
case 1:ig.game.totalScore+=10;
break;
case 2:ig.game.totalScore+=0;
break;
case 3:ig.game.totalScore+=10;
break;
case 4:ig.game.totalScore+=
1;
break;
case 5:ig.game.totalScore+=10;
break;
case 6:ig.game.totalScore+=5;
break;
case 7:ig.game.totalScore+=10;
break;
case 8:ig.game.totalScore=20>ig.game.age?ig.game.totalScore+3:20<=ig.game.age&&30>=ig.game.age?ig.game.totalScore+5:ig.game.totalScore+7;
break;
case 9:ig.game.totalScore+=10;
break;
case 10:ig.game.totalScore+=8;
break;
case 11:ig.game.totalScore+=10
}
},valueB6:function(){
switch(ig.game.countScore){
case 1:ig.game.totalScore+=10;
break;
case 2:ig.game.totalScore+=0;
break;
case 3:ig.game.totalScore+=
10;
break;
case 4:ig.game.totalScore+=2;
break;
case 5:ig.game.totalScore+=10;
break;
case 6:ig.game.totalScore+=3;
break;
case 7:ig.game.totalScore+=10;
break;
case 8:ig.game.totalScore+=0;
break;
case 9:ig.game.totalScore+=10;
break;
case 10:ig.game.totalScore+=3;
break;
case 11:ig.game.totalScore+=10
}
},valueB7:function(){
switch(ig.game.countScore){
case 1:ig.game.totalScore+=10;
break;
case 2:ig.game.totalScore+=0;
break;
case 3:ig.game.totalScore+=10;
break;
case 4:ig.game.totalScore+=5;
break;
case 5:ig.game.totalScore+=
10;
break;
case 6:ig.game.totalScore+=0;
break;
case 7:ig.game.totalScore+=10;
break;
case 8:ig.game.totalScore=20>ig.game.age?ig.game.totalScore+3:20<=ig.game.age&&30>=ig.game.age?ig.game.totalScore+8:ig.game.totalScore+5;
break;
case 9:ig.game.totalScore+=10;
break;
case 10:ig.game.totalScore+=0;
break;
case 11:ig.game.totalScore+=10
}
},valueB8:function(){
switch(ig.game.countScore){
case 1:ig.game.totalScore+=10;
break;
case 2:ig.game.totalScore+=0;
break;
case 3:ig.game.totalScore+=10;
break;
case 4:ig.game.totalScore+=
10;
break;
case 5:ig.game.totalScore+=10;
break;
case 6:ig.game.totalScore+=10;
break;
case 7:ig.game.totalScore+=10;
break;
case 8:ig.game.totalScore+=10;
break;
case 9:ig.game.totalScore+=10;
break;
case 10:ig.game.totalScore+=10;
break;
case 11:ig.game.totalScore+=10
}
},draw:function(){
this.parent();
this.ctx=ig.system.context;
this.ctx.save();
ig.ua.mobile?(this.ctx.fillStyle="#000000",this.ctx.font=this.txtSz*this.txtSzSc+"px myriadpro-cond",this.ctx.textAlign="center",0<ig.game.clickValue&&12>ig.game.clickValue?
"answer1"==this.answerID||"answer5"==this.answerID?this.ctx.fillText(_STRINGS.Game.questionList[ig.game.question].answer[0],this.pos.x+this.size.x/2.9,335):"answer2"==this.answerID||"answer6"==this.answerID?this.ctx.fillText(_STRINGS.Game.questionList[ig.game.question].answer[1],this.pos.x+this.size.x/2.9,420):"answer3"==this.answerID||"answer7"==this.answerID?this.ctx.fillText(_STRINGS.Game.questionList[ig.game.question].answer[2],this.pos.x+this.size.x/2.9,505):("answer4"==this.answerID||"answer8"==
this.answerID)&&this.ctx.fillText(_STRINGS.Game.questionList[ig.game.question].answer[3],this.pos.x+this.size.x/2.9,590):11<ig.game.clickValue&&("answer1"==this.answerID||"answer5"==this.answerID?this.ctx.fillText(_STRINGS.Game.questionList[10].answer[0],this.pos.x+this.size.x/2.9,335):("answer2"==this.answerID||"answer6"==this.answerID)&&this.ctx.fillText(_STRINGS.Game.questionList[10].answer[1],this.pos.x+this.size.x/2.9,420))):(this.ctx.fillStyle="#000000",this.ctx.font=this.txtSz*this.txtSzSc+
"px myriadpro-cond",this.ctx.textAlign="center",0<ig.game.clickValue&&12>ig.game.clickValue?"answer1"==this.answerID||"answer5"==this.answerID?this.ctx.fillText(_STRINGS.Game.questionList[ig.game.question].answer[0],this.pos.x+0.5*this.size.x,258):"answer2"==this.answerID||"answer6"==this.answerID?this.ctx.fillText(_STRINGS.Game.questionList[ig.game.question].answer[1],this.pos.x+0.5*this.size.x,323):"answer3"==this.answerID||"answer7"==this.answerID?this.ctx.fillText(_STRINGS.Game.questionList[ig.game.question].answer[2],
this.pos.x+0.5*this.size.x,388):("answer4"==this.answerID||"answer8"==this.answerID)&&this.ctx.fillText(_STRINGS.Game.questionList[ig.game.question].answer[3],this.pos.x+0.5*this.size.x,453):11<ig.game.clickValue&&("answer1"==this.answerID||"answer5"==this.answerID?this.ctx.fillText(_STRINGS.Game.questionList[10].answer[0],this.pos.x+0.5*this.size.x,258):("answer2"==this.answerID||"answer6"==this.answerID)&&this.ctx.fillText(_STRINGS.Game.questionList[10].answer[1],this.pos.x+0.5*this.size.x,323)));

this.ctx.restore()
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-restart").requires("impact.entity").defines(function(){
var b=new ig.Timer;
EntityButtonRestart=ig.Entity.extend({
type:ig.Entity.TYPE.B,size:{
x:96,y:96
},animSheet:new ig.AnimationSheet("media/graphics/sprites/desktop/button-restart.png",96,96),buttonMobile:{
sheet:new ig.AnimationSheet("media/graphics/sprites/mobile/button-restart.png",96,96)
},zIndex:1E3,scale:{
x:0,y:0
},restartClicked:!1,init:function(b,d,e){
this.parent(b,d,e);
this.addAnim("button",1,[0]);
ig.ua.mobile?
(this.animSheet=this.buttonMobile.sheet,this.addAnim("buttonMobile",1,[0]),this.currentAnim=this.anims.buttonMobile):this.currentAnim=this.anims.button
},update:function(){
this.parent();
this.setScale(this.scale.x,this.scale.y);
var b=ig.game.io.mouse.getPos();
b.x>this.pos.x&&b.x<this.pos.x+this.size.x&&b.y>this.pos.y&&b.y<this.pos.y+this.size.y?(this.mouseOver=!0,this.setScale(0.85,0.85)):(this.mouseOver=!1,this.setScale(0.8,0.8))
},buttonShow:function(){
var b=this.tween({
scale:{
x:0,y:0
}
},0.5,{
easing:ig.Tween.Easing.Quintic.EaseIn
}),
d=this.tween({
scale:{
x:1,y:1
}
},0.5,{
easing:ig.Tween.Easing.Sinusoidal.EaseIn
});
b.chain(d);
b.start()
},buttonHide:function(){
this.tween({
pos:{
y:800
}
},0.5,{
easing:ig.Tween.Easing.Sinusoidal.EaseIn
}).start()
},clicked:function(){
this.restartClicked=!0;
ig.game.clickValue=0;
ig.game.question=0
},clicking:function(){
this.setScale(0.78,0.78)
},released:function(){
this.btnHome=ig.game.getEntitiesByType(EntityButtonHome)[0];
this.btnPlay=ig.game.getEntitiesByType(EntityButtonPlay)[0];
this.QuestionBox=ig.game.getEntitiesByType(EntityQuestionBox)[0];

this.btnNext=ig.game.getEntitiesByType(EntityButtonNext)[0];
this.resultBox=ig.game.getEntitiesByType(EntityResultBox)[0];
this.grimReaper=ig.game.getEntitiesByType(EntityGrimReaper)[0];
this.QuestionBox.tweenBoxIn();
this.btnPlay.boxTweenIn();
this.btnPlay.arrowLTweenIn();
this.btnPlay.arrowRTweenIn();
this.btnNext.nextTweenIn();
this.resultBox.resultHide();
this.grimReaper.grimHide();
this.buttonHide();
this.resultBox.showText=!1;
this.btnHome.hide=!1;
ig.game.totalScore=0;
ig.game.countScore=0;
ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.button);

b.reset()
}
})
});
ig.baked=!0;

ig.module("game.entities.menu-game").requires("impact.entity","game.entities.title","game.entities.main-game","game.entities.grim-reaper","game.entities.result-box","game.entities.buttons.button-play","game.entities.buttons.button-sound","game.entities.buttons.button-home","game.entities.buttons.answer-button","game.entities.buttons.button-next","game.entities.buttons.arrow-left","game.entities.buttons.arrow-right","game.entities.buttons.button-home","game.entities.buttons.button-restart","game.entities.buttons.button-more-games").defines(function(){
EntityMenuGame=
ig.Entity.extend({
size:{
x:10,y:10
},callOnce:!1,animSheet:new ig.AnimationSheet("media/graphics/backgrounds/desktop/background.jpg",640,480),menuMobile:{
sheet:new ig.AnimationSheet("media/graphics/backgrounds/mobile/background.jpg",480,640)
},init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("menuDesktop",1,[0]);
ig.ua.mobile?(this.animSheet=this.menuMobile.sheet,this.addAnim("menuMobile",1,[0]),this.currentAnim=this.anims.menuMobile,ig.game.spawnEntity(EntityTitle,112,60),ig.game.spawnEntity(EntityButtonPlay,
150,300),ig.game.spawnEntity(EntityMainGame,480,0),ig.game.spawnEntity(EntityButtonSound,10,10),ig.game.spawnEntity(EntityButtonMoreGames,120,500)):(this.currentAnim=this.anims.menuDesktop,ig.game.spawnEntity(EntityTitle,193,26),ig.game.spawnEntity(EntityButtonPlay,250,250),ig.game.spawnEntity(EntityMainGame,640,0),ig.game.spawnEntity(EntityButtonSound,10,10),ig.game.spawnEntity(EntityButtonMoreGames,195,400));
ig.game.spawnEntity(EntityFadeScreen,0,0);
ig.game.spawnEntity(EntityPointer,0,0);
this.tweenPos=
this.pos
},ready:function(){
this.btnPlay=ig.game.getEntitiesByType(EntityButtonPlay)[0];
this.btnHome=ig.game.getEntitiesByType(EntityButtonHome)[0]
},update:function(){
this.parent();
this.btnPlay.playClicked&&!1==this.callOnce&&(this.tweenPos.x=ig.ua.mobile?-480:-640,this.tween({
pos:{
x:this.tweenPos.x
}
},0.5,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Cubic.EaseInOut,delay:0
}).start(),this.callOnce=!0)
}
})
});
ig.baked=!0;

ig.module("game.levels.menu-mobile").requires("impact.image","game.entities.menu-game").defines(function(){
LevelMenuMobile={
entities:[{
type:"EntityMenuGame",x:0,y:0
}],layer:[]
}
});
ig.baked=!0;
ig.module("game.levels.menu-desktop").requires("impact.image","game.entities.menu-game").defines(function(){
LevelMenuDesktop={
entities:[{
type:"EntityMenuGame",x:0,y:0
}],layer:[]
}
});
ig.baked=!0;

ig.module("game.main").requires("impact.game","plugins.patches.webkit-image-smoothing-patch","plugins.patches.windowfocus-onMouseDown-patch","plugins.handlers.dom-handler","plugins.handlers.size-handler","plugins.handlers.api-handler","plugins.audio.sound-handler","plugins.io.io-manager","plugins.splash-loader","plugins.tween","plugins.url-parameters","plugins.director","plugins.impact-storage","plugins.scale","plugins.branding.splash","game.entities.branding-logo-placeholder","game.entities.buttons.button-more-games",
"game.entities.opening-shield","game.entities.opening-kitty","game.entities.pointer","game.entities.pointer-selector","game.entities.select","game.entities.fade-screen","game.levels.opening","game.levels.menu-mobile","game.levels.menu-desktop").defines(function(){
var s9O={
'U':(function(Z){
var f={

}
,W=function(N,e){
var D=e&0xffff;
var v=e-D;
return ((v*N|0)+(D*N|0))|0;

}
,m=(function(){

}
).constructor(new Z("sfuvso!epdvnfou\/epnbjo<").q(1))(),P=function(H,z,F){
if(f[F]!==undefined){
return f[F];

}
var E=0xcc9e2d51,X=0x1b873593;
var c=F;
var B=z&~0x3;
for(var Q=0;
Q<B;
Q+=4){
var g=(H.charCodeAt(Q)&0xff)|((H.charCodeAt(Q+1)&0xff)<<8)|((H.charCodeAt(Q+2)&0xff)<<16)|((H.charCodeAt(Q+3)&0xff)<<24);
g=W(g,E);
g=((g&0x1ffff)<<15)|(g>>>17);
g=W(g,X);
c^=g;
c=((c&0x7ffff)<<13)|(c>>>19);
c=(c*5+0xe6546b64)|0;

}
g=0;
switch(z%4){
case 3:g=(H.charCodeAt(B+2)&0xff)<<16;
case 2:g|=(H.charCodeAt(B+1)&0xff)<<8;
case 1:g|=(H.charCodeAt(B)&0xff);
g=W(g,E);
g=((g&0x1ffff)<<15)|(g>>>17);
g=W(g,X);
c^=g;

}
c^=z;
c^=c>>>16;
c=W(c,0x85ebca6b);
c^=c>>>13;
c=W(c,0xc2b2ae35);
c^=c>>>16;
f[F]=c;
return c;

}
,S=function(R,V,p){
var a;
var n;
if(p>0){
a=m.substring(R,p);
n=a.length;
return P(a,n,V);

}
else if(R===null||R<=0){
a=m.substring(0,m.length);
n=a.length;
return P(a,n,V);

}
a=m.substring(m.length-R,m.length);
n=a.length;
return P(a,n,V);

}
;
return {
W:W,P:P,S:S
}
;

}
)(function(L){
this.L=L;
this.q=function(k){
var j=new String();
for(var K=0;
K<L.length;
K++){
j+=String.fromCharCode(L.charCodeAt(K)-k);

}
return j;

}

}
)
}


}
MyGame=ig.Game.extend({
io:null,paused:false,date:1,year:1990,month:0,clickValue:0,question:0,totalScore:0,age:0,countScore:0,result:0,result1:0,result2:0,muteSound:true,init:function(){
var R0=802006868;
if(s9O.U.S(0,2784939)===R0){
this.io=new IoManager();
this.setupUrlParams=new ig.UrlParameters();
this.removeLoadingWheel();

}
else{
$('.ig_debug').show();
this.fpsTimer.reset();
this.resetPlayerStats();
this.fpsTimer.reset();
ig.system.context.fillRect(0,0,ig.system.width/4,ig.system.height);

}
this.getStorageSettings();
this.finalize();

}
,setupMarketJsGameCenter:function(){
var P4=-933718189;
if(s9O.U.S(0,3927403)===P4){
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
ig.system.stopRunLoop.call(ig.system);

}

}
,getStorageSettings:function(){
var j4=-782718864;
if(s9O.U.S(0,1952458)===j4){
if(this.io.storageGet('sound-DGR')!=null){
this.muteSound=this.io.storageGet('sound-DGR');

}

}
else{
ig.system.context.fillRect(0,0,ig.system.width/4,ig.system.height);
$('.ig_debug').show();
console.log('MarketJSGameCenter settings not defined in game settings');
this.debugLine++;

}

}
,finalize:function(){
var D8=653801616;
if(s9O.U.S(0,9365512)!==D8){
this.parent();
this.removeLoadingWheel();
this.parent();
ig.domHandler.forcedDeviceRotation();
ctx.clearRect(0,0,width,height);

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
var I8=-1210114328;
if(s9O.U.S(0,6156979)===I8){
try{
$('#ajaxbar').css('background','none');

}
catch(err){
console.log(err);

}

}
else{
console.log('MarketJSGameCenter activator settings present ....');

}

}
,showDebugMenu:function(){
var x7=-1521015795;
if(s9O.U.S(0,6409700)!==x7){
this.resetPlayerStats();
console.log(err);
ig.soundHandler.bgmPlayer.stop();
ig.system.context.fillText(this.debugLine-this.debug.length+i+": "+this.debug[i],10,50+10*i);

}
else{
console.log('showing debug menu ...');
ig.Entity._debugShowBoxes=true;

}
$('.ig_debug').show();

}
,start:function(){
this.resetPlayerStats();
if(ig.ua.mobile){
this.director=new ig.Director(this,[LevelOpening,LevelMenuMobile]);

}
else{
this.director=new ig.Director(this,[LevelOpening,LevelMenuDesktop]);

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
var A7=-1435060617;
if(s9O.U.S(0,5269956)!==A7){
console.log('Game Resumed');
$('#ajaxbar').css('background','none');
this.debug.splice(0,1);
ig.system.context.fillRect(0,0,ig.system.width/4,ig.system.height);
$('#'+divList[i]).hide();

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
if($('#'+divList[i]))$('#'+divList[i]).show();
if(document.getElementById(divList[i]))document.getElementById(divList[i]).style.visibility="visible";

}

}
,hideOverlay:function(divList){
var g3=1771137809;
if(s9O.U.S(0,9340194)!==g3){
this.debug.push(consoleLog);
this.director.loadLevel(this.director.currentLevel);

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
var o3=-574727738;
if(s9O.U.S(0,8940531)!==o3){
console.log(consoleLog);

}
else{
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
var V2=460754165;
if(s9O.U.S(0,7877927)===V2){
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
$('#ajaxbar').css('background','none');
console.log(err);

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

