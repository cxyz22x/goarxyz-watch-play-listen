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
SelectPlayer:"Select Player",Win:"You win!",Lose:"You lose!",Score:"Score",Time:"Time",Lost:"LEVEL FAILED",
Won:"LEVEL ",Won2:" COMPLETED",Pause:"PAUSED",Music:"Music",Sfx:"Sound Effects",On:"ON",Off:"OFF",playbutton:"Play",settings:"Settings",replay:"Replay",back:"Back",home:"Home",next:"Next",level:"Level ",coin:"Tap on the coins to collect them!","scroll-pc1":"Use scrollwheel to","scroll-pc2":"navigate the battlefield","scroll-mobile1":"Drag the bar to","scroll-mobile2":"navigate the battlefield","Money spent":"Money spent :","Aliens killed":"Aliens killed :","Robots built":"Robots built :",level1Name:'"First Contact"',
level2Name:'"Hostile Alien"',level3Name:'"Incoming Aliens"',level4Name:'"Pink and fast"',level5Name:'"Pink Horde"',level6Name:'"Rollerspikes aliens"',level7Name:'"More rollerspikes!"',level8Name:'"Rollerspikes invasion"',level9Name:'"Dawn of the Aliens"',level10Name:'"Massive Horde of Pinks"',level11Name:'"Defending Earth"',level12Name:'"That\'s a lot of purple"',level13Name:'"It\'s almost over"',level14Name:'"Eliminate all hostiles!"',level15Name:'"Large scale invasion"',bot1name:"Basic bot",bot2name:"Overclocker bot",
bot3name:"Freeze bot",bot4name:"Advance bot",bot5name:"Landmine","function":"Ability:",bot1func:"Shoots basic laser",bot2afunc:"Increased fire rate",bot2bfunc:"for adjacent tile bot",bot3func:"Shoots freeze ray",bot4func:"Shoots 2x laser",bot5afunc:"Destroy 1 enemy",bot5bfunc:"that touches it",unlockNotice:"You have unlocked...",unlockNotice1:'"Overclocker Bot"',unlockNotice2:'"Freeze Bot"',unlockNotice3:'"Advance Bot"',unlockNotice4:'"Landmine"',tutorial1a:"Greetings, Commander!",tutorial1b:"Welcome to Command Training 101!",
tutorial1c:"I am C1-R1 Bot, your guide for today.",tutorial2a:"In this training, you will learn the basics",tutorial2b:"to combat the ongoing alien invasion!",tutorial3a:"Well, enough with the small talk.",tutorial3b:"I'll explain what you need to know.",tutorial4a:"This is your robot panel.",tutorial4b:"It allows you to setup bots on the field.",tutorial4c:"As for now you only have a basic bot.",tutorial5a:"This is your Navigation slider.",tutorial5b:"It allows you to navigate the field.",tutorial5c:"You can use scrollwheel to navigate too.",
tutorial6a:"These are your funds.",tutorial6b:"Funds are required to construct bots.",tutorial6c:"Aliens drop coins, remember to grab them.",tutorial7a:"This is the Alien-O-Meter.",tutorial7b:"It detects the progress of the ongoing",tutorial7c:"alien attack.",tutorial8a:"This is our Base health. a.k.a Health Bar.",tutorial8b:"Eliminate all aliens that enter our battle",tutorial8c:"perimeter.",tutorial9a:"Also, note that you can remove",tutorial9b:"constructed bots by holding on them.",tutorial9c:"However, you won't get any refunds.",
tutorial10a:"Now, let's put what you've learned to the",tutorial10b:"test. I'll start the simulation test now.",tutorial10c:"Eliminate all hostiles.",tutorial11a:"Good job commander!",tutorial11b:"You've proven yourself capable.",tutorial11c:"Now, go forth and defend our planet!",tutorial15a:"One alien has penetrated our defenses.",tutorial15b:"It seems like you're not clear yet.",tutorial15c:"I'll explain from the start again.",levelDialog1a:"Commander, I've detected incoming hostiles.",levelDialog1b:"I hope you're ready for this!",
levelDialog2a:"Commander, it seems like you have",levelDialog2b:"retrieved a new tech.",levelDialog2c:"The Overclocker bot.",levelDialog2d:"It will overclock any adjacent firing",levelDialog2e:"bots. Increasing their firerate.",levelDialog3a:"Commander, the new tech that you",levelDialog3b:"have retrieved is the freeze",levelDialog3c:"bot. It's laser can freeze enemies.",levelDialog3d:"It seems like they're sending out",levelDialog3e:"more and stronger aliens.",levelDialog3f:"Be careful of the green ones.",
levelDialog4a:"Nice one commander! It seems like",levelDialog4b:"you got the advance bot.",levelDialog4c:"It can fire 2 lasers at a time.",levelDialog4d:"Continue taking out the aliens.",levelDialog4e:"It seems like the aliens are",levelDialog4f:"sending out more troops.",levelDialog5a:"Commander, with the landmine,",levelDialog5b:"you can deal area damage.",levelDialog5c:"Try using it when you're in a pinch.",levelDialog5d:"Commander, it seems like the aliens",levelDialog5e:"are sending hordes of pink aliens.",
levelDialog5f:"They move quick, but weak.",levelDialog5g:"Take them out quickly before",levelDialog5h:"they overwhelm us!",levelDialog6a:"Commander, I'm detecting a large",levelDialog6b:"amount of aliens.",levelDialog6c:"Be prepared to take them out.",levelDialog6d:"Defend our base!",levelDialog7a:"Commander, the aliens are decreasing",levelDialog7b:"in numbers.",levelDialog7c:"Could it be that they're running",levelDialog7d:"out of troops?",levelDialog8a:"Commander, I'm detecting an increasing",
levelDialog8b:"amount of purple rollerspike aliens.",levelDialog8c:"Be ready!",levelDialog8d:"They will self-destruct, when they're",levelDialog8e:"in range with our units",levelDialog9a:"Commander, I'm detecting an",levelDialog9b:"increasing amount of aliens.",levelDialog9c:"Be wary of incoming horde attacks.",levelDialog9d:"Here they come!",levelDialog10a:"Good work on the previous",levelDialog10b:"battle, commander!",levelDialog10c:"It seems like they are sending",levelDialog10d:"hordes again. I'm detecting",
levelDialog10e:"a large amount of pink aliens.",levelDialog11a:"Commander, the aliens doesn't seems",levelDialog11b:"to be giving up.",levelDialog11c:"We need to fight harder.",levelDialog11d:"Here they come!",levelDialog12a:"Commander, I'm detecting",levelDialog12b:"alien horde again.",levelDialog12c:"More purple and blues aliens incoming.",levelDialog12d:"Get ready!",levelDialog13a:"Commander, I'm detecting a drop",levelDialog13b:"in number of aliens.",levelDialog13c:"Keep this up and we might",
levelDialog13d:"come close in defeating them!",levelDialog14a:"Commander, the number of the aliens",levelDialog14b:"are getting lower.",levelDialog14c:"One more and we'll finally win",levelDialog14d:"the battle!",levelDialog15a:"This is it commander!",levelDialog15b:"They are sending all they got",levelDialog15c:"at us.",levelDialog15d:"Show them what we've got and get",levelDialog15e:"rid of them once and for all!",levelDialog15f:"this is the final deciding battle!",destroyIn:"Destroy in"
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
c+b.MobileAdInGamePreroll2,b=d+b.MobileAdInGamePreroll3,g=Math.floor(100*Math.random());
console.log("seed: ",g);
g<=c?this.selectedOverlayName="MobileAdInGamePreroll":g<=d?this.selectedOverlayName="MobileAdInGamePreroll2":g<=b&&(this.selectedOverlayName="MobileAdInGamePreroll3");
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
var b=_SETTINGS.Ad.Mobile.Header.Rotation.Weight,c=b.MobileAdInGameHeader,d=c+b.MobileAdInGameHeader2,b=d+b.MobileAdInGameHeader3,g=Math.floor(100*Math.random());
console.log("seed: ",g);
g<=c?this.selectedOverlayName="MobileAdInGameHeader":g<=d?this.selectedOverlayName="MobileAdInGameHeader2":
g<=b&&(this.selectedOverlayName="MobileAdInGameHeader3");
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
var b=_SETTINGS.Ad.Mobile.Footer.Rotation.Weight,c=b.MobileAdInGameFooter,d=c+b.MobileAdInGameFooter2,b=d+b.MobileAdInGameFooter3,g=Math.floor(100*Math.random());
console.log("seed: ",g);
g<=c?this.selectedOverlayName="MobileAdInGameFooter":g<=d?this.selectedOverlayName="MobileAdInGameFooter2":
g<=b&&(this.selectedOverlayName="MobileAdInGameFooter3");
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
g=Math.floor(100*Math.random());
console.log("seed: ",g);
g<=c?this.selectedOverlayName="MobileAdInGameEnd":g<=d?this.selectedOverlayName="MobileAdInGameEnd2":g<=b&&(this.selectedOverlayName="MobileAdInGameEnd3");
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
function d(b,f,t){
if(t===c&&1===b.nodeType)if(t="data-"+f.replace(sc,"-$1").toLowerCase(),t=b.getAttribute(t),"string"==typeof t){
try{
t="true"===t?!0:"false"===t?!1:"null"===t?null:+t+""===t?+t:tc.test(t)?e.parseJSON(t):t
}catch(y){

}e.data(b,f,t)
}else t=c;
return t
}function g(b){
for(var f in b)if(!("data"===f&&e.isEmptyObject(b[f]))&&"toJSON"!==f)return!1;
return!0
}function j(){
return!1
}function n(){
return!0
}function z(b){
return!b||!b.parentNode||11===b.parentNode.nodeType
}function r(b,
f){
do b=b[f];
while(b&&1!==b.nodeType);
return b
}function x(b,f,t){
f=f||0;
if(e.isFunction(f))return e.grep(b,function(b,v){
return!!f.call(b,v,b)===t
});
if(f.nodeType)return e.grep(b,function(b){
return b===f===t
});
if("string"==typeof f){
var c=e.grep(b,function(b){
return 1===b.nodeType
});
if(uc.test(f))return e.filter(f,c,!t);
f=e.filter(f,c)
}return e.grep(b,function(b){
return 0<=e.inArray(b,f)===t
})
}function s(b){
var f=wb.split("|");
b=b.createDocumentFragment();
if(b.createElement)for(;
f.length;
)b.createElement(f.pop());

return b
}function A(b,f){
if(1===f.nodeType&&e.hasData(b)){
var t,c,d;
c=e._data(b);
var q=e._data(f,c),m=c.events;
if(m)for(t in delete q.handle,q.events={

},m){
c=0;
for(d=m[t].length;
c<d;
c++)e.event.add(f,t,m[t][c])
}q.data&&(q.data=e.extend({

},q.data))
}
}function l(b,f){
var c;
1===f.nodeType&&(f.clearAttributes&&f.clearAttributes(),f.mergeAttributes&&f.mergeAttributes(b),c=f.nodeName.toLowerCase(),"object"===c?(f.parentNode&&(f.outerHTML=b.outerHTML),e.support.html5Clone&&b.innerHTML&&!e.trim(f.innerHTML)&&
(f.innerHTML=b.innerHTML)):"input"===c&&xb.test(b.type)?(f.defaultChecked=f.checked=b.checked,f.value!==b.value&&(f.value=b.value)):"option"===c?f.selected=b.defaultSelected:"input"===c||"textarea"===c?f.defaultValue=b.defaultValue:"script"===c&&f.text!==b.text&&(f.text=b.text),f.removeAttribute(e.expando))
}function p(b){
return"undefined"!=typeof b.getElementsByTagName?b.getElementsByTagName("*"):"undefined"!=typeof b.querySelectorAll?b.querySelectorAll("*"):[]
}function u(b){
xb.test(b.type)&&(b.defaultChecked=
b.checked)
}function I(b,f){
if(f in b)return f;
for(var c=f.charAt(0).toUpperCase()+f.slice(1),e=f,d=yb.length;
d--;
)if(f=yb[d]+c,f in b)return f;
return e
}function M(b,f){
return b=f||b,"none"===e.css(b,"display")||!e.contains(b.ownerDocument,b)
}function L(b,f){
for(var c,y,d=[],q=0,m=b.length;
q<m;
q++)c=b[q],c.style&&(d[q]=e._data(c,"olddisplay"),f?(!d[q]&&"none"===c.style.display&&(c.style.display=""),""===c.style.display&&M(c)&&(d[q]=e._data(c,"olddisplay",J(c.nodeName)))):(y=Q(c,"display"),!d[q]&&"none"!==
y&&e._data(c,"olddisplay",y)));
for(q=0;
q<m;
q++)if(c=b[q],c.style&&(!f||"none"===c.style.display||""===c.style.display))c.style.display=f?d[q]||"":"none";
return b
}function D(b,f,c){
return(b=vc.exec(f))?Math.max(0,b[1]-(c||0))+(b[2]||"px"):f
}function Xa(b,f,c,y){
f=c===(y?"border":"content")?4:"width"===f?1:0;
for(var d=0;
4>f;
f+=2)"margin"===c&&(d+=e.css(b,c+ea[f],!0)),y?("content"===c&&(d-=parseFloat(Q(b,"padding"+ea[f]))||0),"margin"!==c&&(d-=parseFloat(Q(b,"border"+ea[f]+"Width"))||0)):(d+=parseFloat(Q(b,
"padding"+ea[f]))||0,"padding"!==c&&(d+=parseFloat(Q(b,"border"+ea[f]+"Width"))||0));
return d
}function K(b,f,c){
var y="width"===f?b.offsetWidth:b.offsetHeight,d=!0,q=e.support.boxSizing&&"border-box"===e.css(b,"boxSizing");
if(0>=y||null==y){
y=Q(b,f);
if(0>y||null==y)y=b.style[f];
if(ya.test(y))return y;
d=q&&(e.support.boxSizingReliable||y===b.style[f]);
y=parseFloat(y)||0
}return y+Xa(b,f,c||(q?"border":"content"),d)+"px"
}function J(b){
if(Ya[b])return Ya[b];
var f=e("<"+b+">").appendTo(C.body),c=f.css("display");

f.remove();
if("none"===c||""===c){
la=C.body.appendChild(la||e.extend(C.createElement("iframe"),{
frameBorder:0,width:0,height:0
}));
if(!ma||!la.createElement)ma=(la.contentWindow||la.contentDocument).document,ma.write("<!doctype html><html><body>"),ma.close();
f=ma.body.appendChild(ma.createElement(b));
c=Q(f,"display");
C.body.removeChild(la)
}return Ya[b]=c,c
}function P(b,f,c,y){
var d;
if(e.isArray(f))e.each(f,function(f,e){
c||wc.test(b)?y(b,e):P(b+"["+("object"==typeof e?f:"")+"]",e,c,y)
});
else if(!c&&
"object"===e.type(f))for(d in f)P(b+"["+d+"]",f[d],c,y);
else y(b,f)
}function za(b){
return function(f,c){
"string"!=typeof f&&(c=f,f="*");
var y,d,q=f.toLowerCase().split(fa),m=0,g=q.length;
if(e.isFunction(c))for(;
m<g;
m++)y=q[m],(d=/^\+/.test(y))&&(y=y.substr(1)||"*"),y=b[y]=b[y]||[],y[d?"unshift":"push"](c)
}
}function na(b,f,t,e,d,q){
d=d||f.dataTypes[0];
q=q||{

};
q[d]=!0;
var m;
d=b[d];
for(var g=0,l=d?d.length:0,j=b===Za;
g<l&&(j||!m);
g++)m=d[g](f,t,e),"string"==typeof m&&(!j||q[m]?m=c:(f.dataTypes.unshift(m),
m=na(b,f,t,e,m,q)));
return(j||!m)&&!q["*"]&&(m=na(b,f,t,e,"*",q)),m
}function sa(b,f){
var t,y,d=e.ajaxSettings.flatOptions||{

};
for(t in f)f[t]!==c&&((d[t]?b:y||(y={

}))[t]=f[t]);
y&&e.extend(!0,b,y)
}function zb(){
try{
return new b.XMLHttpRequest
}catch(v){

}
}function Ab(){
return setTimeout(function(){
Aa=c
},0),Aa=e.now()
}function Bb(b,f,c){
var y,d=0,q=Ba.length,m=e.Deferred().always(function(){
delete g.elem
}),g=function(){
for(var f=Aa||Ab(),f=Math.max(0,l.startTime+l.duration-f),c=1-(f/l.duration||0),t=
0,e=l.tweens.length;
t<e;
t++)l.tweens[t].run(c);
return m.notifyWith(b,[l,c,f]),1>c&&e?f:(m.resolveWith(b,[l]),!1)
},l=m.promise({
elem:b,props:e.extend({

},f),opts:e.extend(!0,{
specialEasing:{

}
},c),originalProperties:f,originalOptions:c,startTime:Aa||Ab(),duration:c.duration,tweens:[],createTween:function(f,c){
var t=e.Tween(b,l.opts,f,c,l.opts.specialEasing[f]||l.opts.easing);
return l.tweens.push(t),t
},stop:function(f){
for(var c=0,t=f?l.tweens.length:0;
c<t;
c++)l.tweens[c].run(1);
return f?m.resolveWith(b,
[l,f]):m.rejectWith(b,[l,f]),this
}
});
f=l.props;
c=l.opts.specialEasing;
var j,p,u,r;
for(y in f)if(j=e.camelCase(y),p=c[j],u=f[y],e.isArray(u)&&(p=u[1],u=f[y]=u[0]),y!==j&&(f[j]=u,delete f[y]),(r=e.cssHooks[j])&&"expand"in r)for(y in u=r.expand(u),delete f[j],u)y in f||(f[y]=u[y],c[y]=p);
else c[j]=p;
for(;
d<q;
d++)if(y=Ba[d].call(l,b,f,l.opts))return y;
var n=l;
e.each(f,function(b,v){
for(var f=(ta[b]||[]).concat(ta["*"]),c=0,t=f.length;
c<t&&!f[c].call(n,b,v);
c++);

});
return e.isFunction(l.opts.start)&&l.opts.start.call(b,
l),e.fx.timer(e.extend(g,{
anim:l,queue:l.opts.queue,elem:b
})),l.progress(l.opts.progress).done(l.opts.done,l.opts.complete).fail(l.opts.fail).always(l.opts.always)
}function S(b,f,c,e,d){
return new S.prototype.init(b,f,c,e,d)
}function Ca(b,f){
var c,e={
height:b
},d=0;
for(f=f?1:0;
4>d;
d+=2-f)c=ea[d],e["margin"+c]=e["padding"+c]=b;
return f&&(e.opacity=e.width=b),e
}function Cb(b){
return e.isWindow(b)?b:9===b.nodeType?b.defaultView||b.parentWindow:!1
}var Db,Da,C=b.document,yc=b.location,zc=b.navigator,Ac=
b.jQuery,Bc=b.$,Eb=Array.prototype.push,Z=Array.prototype.slice,Fb=Array.prototype.indexOf,Cc=Object.prototype.toString,$a=Object.prototype.hasOwnProperty,ab=String.prototype.trim,e=function(b,f){
return new e.fn.init(b,f,Db)
},Ea=/[\-+]?(?:\d*\.|)\d+(?:[eE][\-+]?\d+|)/.source,Dc=/\S/,fa=/\s+/,Ec=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,Fc=/^(?:[^#<]*(<[\w\W]+>)[^>]*$|#([\w\-]*)$)/,Gb=/^<(\w+)\s*\/?>(?:<\/\1>|)$/,Gc=/^[\],:{

}\s]*$/,Hc=/(?:^|:|,)(?:\s*\[)+/g,Ic=/\\(?:["\\\/bfnrt]|u[\da-fA-F]{
4
})/g,Jc=/"[^"\\\r\n]*"|true|false|null|-?(?:\d\d*\.|)\d+(?:[eE][\-+]?\d+|)/g,
Kc=/^-ms-/,Lc=/-([\da-z])/gi,Mc=function(b,f){
return(f+"").toUpperCase()
},Fa=function(){
C.addEventListener?(C.removeEventListener("DOMContentLoaded",Fa,!1),e.ready()):"complete"===C.readyState&&(C.detachEvent("onreadystatechange",Fa),e.ready())
},Hb={

};
e.fn=e.prototype={
constructor:e,init:function(b,f,t){
var y,d;
if(!b)return this;
if(b.nodeType)return this.context=this[0]=b,this.length=1,this;
if("string"==typeof b){
"<"===b.charAt(0)&&">"===b.charAt(b.length-1)&&3<=b.length?y=[null,b,null]:y=Fc.exec(b);

if(y&&(y[1]||!f)){
if(y[1])return f=f instanceof e?f[0]:f,d=f&&f.nodeType?f.ownerDocument||f:C,b=e.parseHTML(y[1],d,!0),Gb.test(y[1])&&e.isPlainObject(f)&&this.attr.call(b,f,!0),e.merge(this,b);
if((f=C.getElementById(y[2]))&&f.parentNode){
if(f.id!==y[2])return t.find(b);
this.length=1;
this[0]=f
}return this.context=C,this.selector=b,this
}return!f||f.jquery?(f||t).find(b):this.constructor(f).find(b)
}return e.isFunction(b)?t.ready(b):(b.selector!==c&&(this.selector=b.selector,this.context=b.context),e.makeArray(b,
this))
},selector:"",jquery:"1.8.2",length:0,size:function(){
return this.length
},toArray:function(){
return Z.call(this)
},get:function(b){
return null==b?this.toArray():0>b?this[this.length+b]:this[b]
},pushStack:function(b,f,c){
b=e.merge(this.constructor(),b);
return b.prevObject=this,b.context=this.context,"find"===f?b.selector=this.selector+(this.selector?" ":"")+c:f&&(b.selector=this.selector+"."+f+"("+c+")"),b
},each:function(b,f){
return e.each(this,b,f)
},ready:function(b){
return e.ready.promise().done(b),
this
},eq:function(b){
return b=+b,-1===b?this.slice(b):this.slice(b,b+1)
},first:function(){
return this.eq(0)
},last:function(){
return this.eq(-1)
},slice:function(){
return this.pushStack(Z.apply(this,arguments),"slice",Z.call(arguments).join(","))
},map:function(b){
return this.pushStack(e.map(this,function(f,c){
return b.call(f,c,f)
}))
},end:function(){
return this.prevObject||this.constructor(null)
},push:Eb,sort:[].sort,splice:[].splice
};
e.fn.init.prototype=e.fn;
e.extend=e.fn.extend=function(){
var b,f,
t,y,d,q,m=arguments[0]||{

},l=1,g=arguments.length,j=!1;
"boolean"==typeof m&&(j=m,m=arguments[1]||{

},l=2);
"object"!=typeof m&&!e.isFunction(m)&&(m={

});
for(g===l&&(m=this,--l);
l<g;
l++)if(null!=(b=arguments[l]))for(f in b)t=m[f],y=b[f],m!==y&&(j&&y&&(e.isPlainObject(y)||(d=e.isArray(y)))?(d?(d=!1,q=t&&e.isArray(t)?t:[]):q=t&&e.isPlainObject(t)?t:{

},m[f]=e.extend(j,q,y)):y!==c&&(m[f]=y));
return m
};
e.extend({
noConflict:function(v){
return b.$===e&&(b.$=Bc),v&&b.jQuery===e&&(b.jQuery=Ac),e
},isReady:!1,readyWait:1,
holdReady:function(b){
b?e.readyWait++:e.ready(!0)
},ready:function(b){
if(!(!0===b?--e.readyWait:e.isReady)){
if(!C.body)return setTimeout(e.ready,1);
e.isReady=!0;
!0!==b&&0<--e.readyWait||(Da.resolveWith(C,[e]),e.fn.trigger&&e(C).trigger("ready").off("ready"))
}
},isFunction:function(b){
return"function"===e.type(b)
},isArray:Array.isArray||function(b){
return"array"===e.type(b)
},isWindow:function(b){
return null!=b&&b==b.window
},isNumeric:function(b){
return!isNaN(parseFloat(b))&&isFinite(b)
},type:function(b){
return null==
b?String(b):Hb[Cc.call(b)]||"object"
},isPlainObject:function(b){
if(!b||"object"!==e.type(b)||b.nodeType||e.isWindow(b))return!1;
try{
if(b.constructor&&!$a.call(b,"constructor")&&!$a.call(b.constructor.prototype,"isPrototypeOf"))return!1
}catch(f){
return!1
}for(var t in b);
return t===c||$a.call(b,t)
},isEmptyObject:function(b){
for(var f in b)return!1;
return!0
},error:function(b){
throw Error(b);

},parseHTML:function(b,f,c){
var y;
return!b||"string"!=typeof b?null:("boolean"==typeof f&&(c=f,f=0),f=f||C,(y=
Gb.exec(b))?[f.createElement(y[1])]:(y=e.buildFragment([b],f,c?null:[]),e.merge([],(y.cacheable?e.clone(y.fragment):y.fragment).childNodes)))
},parseJSON:function(v){
if(!v||"string"!=typeof v)return null;
v=e.trim(v);
if(b.JSON&&b.JSON.parse)return b.JSON.parse(v);
if(Gc.test(v.replace(Ic,"@").replace(Jc,"]").replace(Hc,"")))return(new Function("return "+v))();
e.error("Invalid JSON: "+v)
},parseXML:function(v){
var f,t;
if(!v||"string"!=typeof v)return null;
try{
b.DOMParser?(t=new DOMParser,f=t.parseFromString(v,
"text/xml")):(f=new ActiveXObject("Microsoft.XMLDOM"),f.async="false",f.loadXML(v))
}catch(y){
f=c
}return(!f||!f.documentElement||f.getElementsByTagName("parsererror").length)&&e.error("Invalid XML: "+v),f
},noop:function(){

},globalEval:function(v){
v&&Dc.test(v)&&(b.execScript||function(v){
b.eval.call(b,v)
})(v)
},camelCase:function(b){
return b.replace(Kc,"ms-").replace(Lc,Mc)
},nodeName:function(b,f){
return b.nodeName&&b.nodeName.toLowerCase()===f.toLowerCase()
},each:function(b,f,t){
var y,d=0,q=b.length,
m=q===c||e.isFunction(b);
if(t)if(m)for(y in b){
if(!1===f.apply(b[y],t))break
}else for(;
d<q&&!1!==f.apply(b[d++],t);
);
else if(m)for(y in b){
if(!1===f.call(b[y],y,b[y]))break
}else for(;
d<q&&!1!==f.call(b[d],d,b[d++]);
);
return b
},trim:ab&&!ab.call("\ufeff\u00a0")?function(b){
return null==b?"":ab.call(b)
}:function(b){
return null==b?"":(b+"").replace(Ec,"")
},makeArray:function(b,f){
var c,y=f||[];
return null!=b&&(c=e.type(b),null==b.length||"string"===c||"function"===c||"regexp"===c||e.isWindow(b)?Eb.call(y,
b):e.merge(y,b)),y
},inArray:function(b,f,c){
var e;
if(f){
if(Fb)return Fb.call(f,b,c);
e=f.length;
for(c=c?0>c?Math.max(0,e+c):c:0;
c<e;
c++)if(c in f&&f[c]===b)return c
}return-1
},merge:function(b,f){
var t=f.length,e=b.length,d=0;
if("number"==typeof t)for(;
d<t;
d++)b[e++]=f[d];
else for(;
f[d]!==c;
)b[e++]=f[d++];
return b.length=e,b
},grep:function(b,f,c){
var e,d=[],q=0,m=b.length;
for(c=!!c;
q<m;
q++)e=!!f(b[q],q),c!==e&&d.push(b[q]);
return d
},map:function(b,f,t){
var d,B,q=[],m=0,l=b.length;
if(b instanceof e||
l!==c&&"number"==typeof l&&(0<l&&b[0]&&b[l-1]||0===l||e.isArray(b)))for(;
m<l;
m++)d=f(b[m],m,t),null!=d&&(q[q.length]=d);
else for(B in b)d=f(b[B],B,t),null!=d&&(q[q.length]=d);
return q.concat.apply([],q)
},guid:1,proxy:function(b,f){
var t,d,B;
return"string"==typeof f&&(t=b[f],f=b,b=t),e.isFunction(b)?(d=Z.call(arguments,2),B=function(){
return b.apply(f,d.concat(Z.call(arguments)))
},B.guid=b.guid=b.guid||e.guid++,B):c
},access:function(b,f,t,d,B,q,m){
var l,g=null==t,j=0,p=b.length;
if(t&&"object"==typeof t){
for(j in t)e.access(b,
f,j,t[j],1,q,d);
B=1
}else if(d!==c){
l=m===c&&e.isFunction(d);
g&&(l?(l=f,f=function(b,v,f){
return l.call(e(b),f)
}):(f.call(b,d),f=null));
if(f)for(;
j<p;
j++)f(b[j],t,l?d.call(b[j],j,f(b[j],t)):d,m);
B=1
}return B?b:g?f.call(b):p?f(b[0],t):q
},now:function(){
return(new Date).getTime()
}
});
e.ready.promise=function(v){
if(!Da)if(Da=e.Deferred(),"complete"===C.readyState)setTimeout(e.ready,1);
else if(C.addEventListener)C.addEventListener("DOMContentLoaded",Fa,!1),b.addEventListener("load",e.ready,!1);
else{
C.attachEvent("onreadystatechange",
Fa);
b.attachEvent("onload",e.ready);
var f=!1;
try{
f=null==b.frameElement&&C.documentElement
}catch(c){

}f&&f.doScroll&&function B(){
if(!e.isReady){
try{
f.doScroll("left")
}catch(b){
return setTimeout(B,50)
}e.ready()
}
}()
}return Da.promise(v)
};
e.each("Boolean Number String Function Array Date RegExp Object".split(" "),function(b,f){
Hb["[object "+f+"]"]=f.toLowerCase()
});
Db=e(C);
var Ib={

};
e.Callbacks=function(b){
var f;
if("string"==typeof b){
if(!(f=Ib[b])){
f=b;
var t=Ib[f]={

};
f=(e.each(f.split(fa),function(b,
v){
t[v]=!0
}),t)
}
}else f=e.extend({

},b);
b=f;
var d,B,q,m,l,g,j=[],p=!b.once&&[],u=function(f){
d=b.memory&&f;
B=!0;
g=m||0;
m=0;
l=j.length;
for(q=!0;
j&&g<l;
g++)if(!1===j[g].apply(f[0],f[1])&&b.stopOnFalse){
d=!1;
break
}q=!1;
j&&(p?p.length&&u(p.shift()):d?j=[]:r.disable())
},r={
add:function(){
if(j){
var f=j.length;
(function xc(f){
e.each(f,function(f,c){
var t=e.type(c);
"function"===t&&(!b.unique||!r.has(c))?j.push(c):c&&c.length&&"string"!==t&&xc(c)
})
})(arguments);
q?l=j.length:d&&(m=f,u(d))
}return this
},remove:function(){
return j&&
e.each(arguments,function(b,v){
for(var f;
-1<(f=e.inArray(v,j,f));
)j.splice(f,1),q&&(f<=l&&l--,f<=g&&g--)
}),this
},has:function(b){
return-1<e.inArray(b,j)
},empty:function(){
return j=[],this
},disable:function(){
return j=p=d=c,this
},disabled:function(){
return!j
},lock:function(){
return p=c,d||r.disable(),this
},locked:function(){
return!p
},fireWith:function(b,v){
return v=v||[],v=[b,v.slice?v.slice():v],j&&(!B||p)&&(q?p.push(v):u(v)),this
},fire:function(){
return r.fireWith(this,arguments),this
},fired:function(){
return!!B
}
};

return r
};
e.extend({
Deferred:function(b){
var f=[["resolve","done",e.Callbacks("once memory"),"resolved"],["reject","fail",e.Callbacks("once memory"),"rejected"],["notify","progress",e.Callbacks("memory")]],c="pending",d={
state:function(){
return c
},always:function(){
return B.done(arguments).fail(arguments),this
},then:function(){
var b=arguments;
return e.Deferred(function(v){
e.each(f,function(f,c){
var t=c[0],d=b[f];
B[c[1]](e.isFunction(d)?function(){
var b=d.apply(this,arguments);
b&&e.isFunction(b.promise)?
b.promise().done(v.resolve).fail(v.reject).progress(v.notify):v[t+"With"](this===B?v:this,[b])
}:v[t])
});
b=null
}).promise()
},promise:function(b){
return null!=b?e.extend(b,d):d
}
},B={

};
return d.pipe=d.then,e.each(f,function(b,v){
var e=v[2],l=v[3];
d[v[1]]=e.add;
l&&e.add(function(){
c=l
},f[b^1][2].disable,f[2][2].lock);
B[v[0]]=e.fire;
B[v[0]+"With"]=e.fireWith
}),d.promise(B),b&&b.call(B,B),B
},when:function(b){
var f=0,c=Z.call(arguments),d=c.length,B=1!==d||b&&e.isFunction(b.promise)?d:0,q=1===B?b:e.Deferred(),
m=function(b,v,f){
return function(c){
v[b]=this;
f[b]=1<arguments.length?Z.call(arguments):c;
f===l?q.notifyWith(v,f):--B||q.resolveWith(v,f)
}
},l,g,j;
if(1<d){
l=Array(d);
g=Array(d);
for(j=Array(d);
f<d;
f++)c[f]&&e.isFunction(c[f].promise)?c[f].promise().done(m(f,j,c)).fail(q.reject).progress(m(f,g,l)):--B
}return B||q.resolveWith(j,c),q.promise()
}
});
var Nc=e,bb,O,Ga,ga,Ha,Ia,T,ha,Ja,cb,ua,Jb,H=C.createElement("div");
H.setAttribute("className","t");
H.innerHTML="  <link/><table></table><a href='/a'>a</a><input type='checkbox'/>";

Ga=H.getElementsByTagName("*");
ga=H.getElementsByTagName("a")[0];
ga.style.cssText="top:1px;
float:left;
opacity:.5";
if(!Ga||!Ga.length)bb={

};
else{
Ha=C.createElement("select");
Ia=Ha.appendChild(C.createElement("option"));
T=H.getElementsByTagName("input")[0];
O={
leadingWhitespace:3===H.firstChild.nodeType,tbody:!H.getElementsByTagName("tbody").length,htmlSerialize:!!H.getElementsByTagName("link").length,style:/top/.test(ga.getAttribute("style")),hrefNormalized:"/a"===ga.getAttribute("href"),opacity:/^0.5/.test(ga.style.opacity),
cssFloat:!!ga.style.cssFloat,checkOn:"on"===T.value,optSelected:Ia.selected,getSetAttribute:"t"!==H.className,enctype:!!C.createElement("form").enctype,html5Clone:"<:nav></:nav>"!==C.createElement("nav").cloneNode(!0).outerHTML,boxModel:"CSS1Compat"===C.compatMode,submitBubbles:!0,changeBubbles:!0,focusinBubbles:!1,deleteExpando:!0,noCloneEvent:!0,inlineBlockNeedsLayout:!1,shrinkWrapBlocks:!1,reliableMarginRight:!0,boxSizingReliable:!0,pixelPosition:!1
};
T.checked=!0;
O.noCloneChecked=T.cloneNode(!0).checked;

Ha.disabled=!0;
O.optDisabled=!Ia.disabled;
try{
delete H.test
}catch(Pd){
O.deleteExpando=!1
}!H.addEventListener&&H.attachEvent&&H.fireEvent&&(H.attachEvent("onclick",Jb=function(){
O.noCloneEvent=!1
}),H.cloneNode(!0).fireEvent("onclick"),H.detachEvent("onclick",Jb));
T=C.createElement("input");
T.value="t";
T.setAttribute("type","radio");
O.radioValue="t"===T.value;
T.setAttribute("checked","checked");
T.setAttribute("name","t");
H.appendChild(T);
ha=C.createDocumentFragment();
ha.appendChild(H.lastChild);
O.checkClone=
ha.cloneNode(!0).cloneNode(!0).lastChild.checked;
O.appendChecked=T.checked;
ha.removeChild(T);
ha.appendChild(H);
if(H.attachEvent)for(cb in{
submit:!0,change:!0,focusin:!0
})Ja="on"+cb,(ua=Ja in H)||(H.setAttribute(Ja,"return;
"),ua="function"==typeof H[Ja]),O[cb+"Bubbles"]=ua;
bb=(e(function(){
var v,f,c,e,d=C.getElementsByTagName("body")[0];
d&&(v=C.createElement("div"),v.style.cssText="visibility:hidden;
border:0;
width:0;
height:0;
position:static;
top:0;
margin-top:1px",d.insertBefore(v,d.firstChild),f=C.createElement("div"),
v.appendChild(f),f.innerHTML="<table><tr><td></td><td>t</td></tr></table>",c=f.getElementsByTagName("td"),c[0].style.cssText="padding:0;
margin:0;
border:0;
display:none",ua=0===c[0].offsetHeight,c[0].style.display="",c[1].style.display="none",O.reliableHiddenOffsets=ua&&0===c[0].offsetHeight,f.innerHTML="",f.style.cssText="box-sizing:border-box;
-moz-box-sizing:border-box;
-webkit-box-sizing:border-box;
padding:1px;
border:1px;
display:block;
width:4px;
margin-top:1%;
position:absolute;
top:1%;
",O.boxSizing=
4===f.offsetWidth,O.doesNotIncludeMarginInBodyOffset=1!==d.offsetTop,b.getComputedStyle&&(O.pixelPosition="1%"!==(b.getComputedStyle(f,null)||{

}).top,O.boxSizingReliable="4px"===(b.getComputedStyle(f,null)||{
width:"4px"
}).width,e=C.createElement("div"),e.style.cssText=f.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
",e.style.marginRight=e.style.width="0",f.style.width="1px",f.appendChild(e),O.reliableMarginRight=!parseFloat((b.getComputedStyle(e,null)||{

}).marginRight)),
"undefined"!=typeof f.style.zoom&&(f.innerHTML="",f.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
width:1px;
padding:1px;
display:inline;
zoom:1",O.inlineBlockNeedsLayout=3===f.offsetWidth,f.style.display="block",f.style.overflow="visible",f.innerHTML="<div></div>",f.firstChild.style.width="5px",O.shrinkWrapBlocks=3!==f.offsetWidth,v.style.zoom=1),d.removeChild(v))
}),ha.removeChild(H),Ga=ga=Ha=Ia=T=ha=H=null,O)
}Nc.support=bb;
var tc=/(?:\{
[\s\S]*\
}|\[[\s\S]*\])$/,sc=/([A-Z])/g;

e.extend({
cache:{

},deletedIds:[],uuid:0,expando:"jQuery"+(e.fn.jquery+Math.random()).replace(/\D/g,""),noData:{
embed:!0,object:"clsid:D27CDB6E-AE6D-11cf-96B8-444553540000",applet:!0
},hasData:function(b){
return b=b.nodeType?e.cache[b[e.expando]]:b[e.expando],!!b&&!g(b)
},data:function(b,f,t,d){
if(e.acceptData(b)){
var B,q,m=e.expando,l="string"==typeof f,g=b.nodeType,j=g?e.cache:b,p=g?b[m]:b[m]&&m;
if(p&&j[p]&&(d||j[p].data)||!(l&&t===c)){
p||(g?b[m]=p=e.deletedIds.pop()||e.guid++:p=m);
j[p]||(j[p]={

},
g||(j[p].toJSON=e.noop));
if("object"==typeof f||"function"==typeof f)d?j[p]=e.extend(j[p],f):j[p].data=e.extend(j[p].data,f);
return B=j[p],d||(B.data||(B.data={

}),B=B.data),t!==c&&(B[e.camelCase(f)]=t),l?(q=B[f],null==q&&(q=B[e.camelCase(f)])):q=B,q
}
}
},removeData:function(b,f,c){
if(e.acceptData(b)){
var d,B,q,m=b.nodeType,l=m?e.cache:b,j=m?b[e.expando]:e.expando;
if(l[j]){
if(f&&(d=c?l[j]:l[j].data)){
e.isArray(f)||(f in d?f=[f]:(f=e.camelCase(f),f in d?f=[f]:f=f.split(" ")));
B=0;
for(q=f.length;
B<q;
B++)delete d[f[B]];

if(!(c?g:e.isEmptyObject)(d))return
}if(c||!(delete l[j].data,!g(l[j])))m?e.cleanData([b],!0):e.support.deleteExpando||l!=l.window?delete l[j]:l[j]=null
}
}
},_data:function(b,f,c){
return e.data(b,f,c,!0)
},acceptData:function(b){
var f=b.nodeName&&e.noData[b.nodeName.toLowerCase()];
return!f||!0!==f&&b.getAttribute("classid")===f
}
});
e.fn.extend({
data:function(b,f){
var t,y,B,q,m,l=this[0],g=0,j=null;
if(b===c){
if(this.length&&(j=e.data(l),1===l.nodeType&&!e._data(l,"parsedAttrs"))){
B=l.attributes;
for(m=B.length;
g<
m;
g++)q=B[g].name,q.indexOf("data-")||(q=e.camelCase(q.substring(5)),d(l,q,j[q]));
e._data(l,"parsedAttrs",!0)
}return j
}return"object"==typeof b?this.each(function(){
e.data(this,b)
}):(t=b.split(".",2),t[1]=t[1]?"."+t[1]:"",y=t[1]+"!",e.access(this,function(f){
if(f===c)return j=this.triggerHandler("getData"+y,[t[0]]),j===c&&l&&(j=e.data(l,b),j=d(l,b,j)),j===c&&t[1]?this.data(t[0]):j;
t[1]=f;
this.each(function(){
var c=e(this);
c.triggerHandler("setData"+y,t);
e.data(this,b,f);
c.triggerHandler("changeData"+
y,t)
})
},null,f,1<arguments.length,null,!1))
},removeData:function(b){
return this.each(function(){
e.removeData(this,b)
})
}
});
e.extend({
queue:function(b,f,c){
var d;
if(b)return f=(f||"fx")+"queue",d=e._data(b,f),c&&(!d||e.isArray(c)?d=e._data(b,f,e.makeArray(c)):d.push(c)),d||[]
},dequeue:function(b,f){
f=f||"fx";
var c=e.queue(b,f),d=c.length,B=c.shift(),q=e._queueHooks(b,f),m=function(){
e.dequeue(b,f)
};
"inprogress"===B&&(B=c.shift(),d--);
B&&("fx"===f&&c.unshift("inprogress"),delete q.stop,B.call(b,m,q));

!d&&q&&q.empty.fire()
},_queueHooks:function(b,f){
var c=f+"queueHooks";
return e._data(b,c)||e._data(b,c,{
empty:e.Callbacks("once memory").add(function(){
e.removeData(b,f+"queue",!0);
e.removeData(b,c,!0)
})
})
}
});
e.fn.extend({
queue:function(b,f){
var t=2;
return"string"!=typeof b&&(f=b,b="fx",t--),arguments.length<t?e.queue(this[0],b):f===c?this:this.each(function(){
var c=e.queue(this,b,f);
e._queueHooks(this,b);
"fx"===b&&"inprogress"!==c[0]&&e.dequeue(this,b)
})
},dequeue:function(b){
return this.each(function(){
e.dequeue(this,
b)
})
},delay:function(b,f){
return b=e.fx?e.fx.speeds[b]||b:b,f=f||"fx",this.queue(f,function(f,c){
var e=setTimeout(f,b);
c.stop=function(){
clearTimeout(e)
}
})
},clearQueue:function(b){
return this.queue(b||"fx",[])
},promise:function(b,f){
var t,d=1,B=e.Deferred(),q=this,m=this.length,l=function(){
--d||B.resolveWith(q,[q])
};
"string"!=typeof b&&(f=b,b=c);
for(b=b||"fx";
m--;
)(t=e._data(q[m],b+"queueHooks"))&&t.empty&&(d++,t.empty.add(l));
return l(),B.promise(f)
}
});
var ba,Kb,Lb,Mb=/[\t\r\n]/g,Oc=/\r/g,Pc=/^(?:button|input)$/i,
Qc=/^(?:button|input|object|select|textarea)$/i,Rc=/^a(?:rea|)$/i,Nb=/^(?:autofocus|autoplay|async|checked|controls|defer|disabled|hidden|loop|multiple|open|readonly|required|scoped|selected)$/i,Ob=e.support.getSetAttribute;
e.fn.extend({
attr:function(b,f){
return e.access(this,e.attr,b,f,1<arguments.length)
},removeAttr:function(b){
return this.each(function(){
e.removeAttr(this,b)
})
},prop:function(b,f){
return e.access(this,e.prop,b,f,1<arguments.length)
},removeProp:function(b){
return b=e.propFix[b]||
b,this.each(function(){
try{
this[b]=c,delete this[b]
}catch(f){

}
})
},addClass:function(b){
var f,c,d,B,q,m,l;
if(e.isFunction(b))return this.each(function(f){
e(this).addClass(b.call(this,f,this.className))
});
if(b&&"string"==typeof b){
f=b.split(fa);
c=0;
for(d=this.length;
c<d;
c++)if(B=this[c],1===B.nodeType)if(!B.className&&1===f.length)B.className=b;
else{
q=" "+B.className+" ";
m=0;
for(l=f.length;
m<l;
m++)0>q.indexOf(" "+f[m]+" ")&&(q+=f[m]+" ");
B.className=e.trim(q)
}
}return this
},removeClass:function(b){
var f,
t,d,B,q,m,l;
if(e.isFunction(b))return this.each(function(f){
e(this).removeClass(b.call(this,f,this.className))
});
if(b&&"string"==typeof b||b===c){
f=(b||"").split(fa);
m=0;
for(l=this.length;
m<l;
m++)if(d=this[m],1===d.nodeType&&d.className){
t=(" "+d.className+" ").replace(Mb," ");
B=0;
for(q=f.length;
B<q;
B++)for(;
0<=t.indexOf(" "+f[B]+" ");
)t=t.replace(" "+f[B]+" "," ");
d.className=b?e.trim(t):""
}
}return this
},toggleClass:function(b,f){
var c=typeof b,d="boolean"==typeof f;
return e.isFunction(b)?this.each(function(c){
e(this).toggleClass(b.call(this,
c,this.className,f),f)
}):this.each(function(){
if("string"===c)for(var B,q=0,m=e(this),l=f,g=b.split(fa);
B=g[q++];
)l=d?l:!m.hasClass(B),m[l?"addClass":"removeClass"](B);
else if("undefined"===c||"boolean"===c)this.className&&e._data(this,"__className__",this.className),this.className=this.className||!1===b?"":e._data(this,"__className__")||""
})
},hasClass:function(b){
b=" "+b+" ";
for(var f=0,c=this.length;
f<c;
f++)if(1===this[f].nodeType&&0<=(" "+this[f].className+" ").replace(Mb," ").indexOf(b))return!0;

return!1
},val:function(b){
var f,t,d,B=this[0];
if(arguments.length)return d=e.isFunction(b),this.each(function(t){
var m,B=e(this);
if(1===this.nodeType&&(d?m=b.call(this,t,B.val()):m=b,null==m?m="":"number"==typeof m?m+="":e.isArray(m)&&(m=e.map(m,function(b){
return null==b?"":b+""
})),f=e.valHooks[this.type]||e.valHooks[this.nodeName.toLowerCase()],!f||!("set"in f)||f.set(this,m,"value")===c))this.value=m
});
if(B)return f=e.valHooks[B.type]||e.valHooks[B.nodeName.toLowerCase()],f&&"get"in f&&(t=f.get(B,
"value"))!==c?t:(t=B.value,"string"==typeof t?t.replace(Oc,""):null==t?"":t)
}
});
e.extend({
valHooks:{
option:{
get:function(b){
var f=b.attributes.value;
return!f||f.specified?b.value:b.text
}
},select:{
get:function(b){
var f,c,d=b.selectedIndex,B=[],l=b.options,m="select-one"===b.type;
if(0>d)return null;
b=m?d:0;
for(c=m?d+1:l.length;
b<c;
b++)if(f=l[b],f.selected&&(e.support.optDisabled?!f.disabled:null===f.getAttribute("disabled"))&&(!f.parentNode.disabled||!e.nodeName(f.parentNode,"optgroup"))){
f=e(f).val();

if(m)return f;
B.push(f)
}return m&&!B.length&&l.length?e(l[d]).val():B
},set:function(b,f){
var c=e.makeArray(f);
return e(b).find("option").each(function(){
this.selected=0<=e.inArray(e(this).val(),c)
}),c.length||(b.selectedIndex=-1),c
}
}
},attrFn:{

},attr:function(b,f,t,d){
var B,l,m=b.nodeType;
if(b&&!(3===m||8===m||2===m)){
if(d&&e.isFunction(e.fn[f]))return e(b)[f](t);
if("undefined"==typeof b.getAttribute)return e.prop(b,f,t);
(d=1!==m||!e.isXMLDoc(b))&&(f=f.toLowerCase(),l=e.attrHooks[f]||(Nb.test(f)?Kb:
ba));
if(t!==c){
if(null===t){
e.removeAttr(b,f);
return
}return l&&"set"in l&&d&&(B=l.set(b,t,f))!==c?B:(b.setAttribute(f,t+""),t)
}return l&&"get"in l&&d&&null!==(B=l.get(b,f))?B:(B=b.getAttribute(f),null===B?c:B)
}
},removeAttr:function(b,f){
var c,d,l,q,m=0;
if(f&&1===b.nodeType)for(d=f.split(fa);
m<d.length;
m++)(l=d[m])&&(c=e.propFix[l]||l,q=Nb.test(l),q||e.attr(b,l,""),b.removeAttribute(Ob?l:c),q&&c in b&&(b[c]=!1))
},attrHooks:{
type:{
set:function(b,f){
if(Pc.test(b.nodeName)&&b.parentNode)e.error("type property can't be changed");

else if(!e.support.radioValue&&"radio"===f&&e.nodeName(b,"input")){
var c=b.value;
return b.setAttribute("type",f),c&&(b.value=c),f
}
}
},value:{
get:function(b,f){
return ba&&e.nodeName(b,"button")?ba.get(b,f):f in b?b.value:null
},set:function(b,f,c){
if(ba&&e.nodeName(b,"button"))return ba.set(b,f,c);
b.value=f
}
}
},propFix:{
tabindex:"tabIndex",readonly:"readOnly","for":"htmlFor","class":"className",maxlength:"maxLength",cellspacing:"cellSpacing",cellpadding:"cellPadding",rowspan:"rowSpan",colspan:"colSpan",
usemap:"useMap",frameborder:"frameBorder",contenteditable:"contentEditable"
},prop:function(b,f,d){
var y,l,q,m=b.nodeType;
if(b&&!(3===m||8===m||2===m))return q=1!==m||!e.isXMLDoc(b),q&&(f=e.propFix[f]||f,l=e.propHooks[f]),d!==c?l&&"set"in l&&(y=l.set(b,d,f))!==c?y:b[f]=d:l&&"get"in l&&null!==(y=l.get(b,f))?y:b[f]
},propHooks:{
tabIndex:{
get:function(b){
var f=b.getAttributeNode("tabindex");
return f&&f.specified?parseInt(f.value,10):Qc.test(b.nodeName)||Rc.test(b.nodeName)&&b.href?0:c
}
}
}
});
Kb={
get:function(b,
f){
var d,y=e.prop(b,f);
return!0===y||"boolean"!=typeof y&&(d=b.getAttributeNode(f))&&!1!==d.nodeValue?f.toLowerCase():c
},set:function(b,f,c){
var d;
return!1===f?e.removeAttr(b,c):(d=e.propFix[c]||c,d in b&&(b[d]=!0),b.setAttribute(c,c.toLowerCase())),c
}
};
Ob||(Lb={
name:!0,id:!0,coords:!0
},ba=e.valHooks.button={
get:function(b,f){
var e;
return e=b.getAttributeNode(f),e&&(Lb[f]?""!==e.value:e.specified)?e.value:c
},set:function(b,f,c){
var e=b.getAttributeNode(c);
return e||(e=C.createAttribute(c),b.setAttributeNode(e)),
e.value=f+""
}
},e.each(["width","height"],function(b,f){
e.attrHooks[f]=e.extend(e.attrHooks[f],{
set:function(b,v){
if(""===v)return b.setAttribute(f,"auto"),v
}
})
}),e.attrHooks.contenteditable={
get:ba.get,set:function(b,f,c){
""===f&&(f="false");
ba.set(b,f,c)
}
});
e.support.hrefNormalized||e.each(["href","src","width","height"],function(b,f){
e.attrHooks[f]=e.extend(e.attrHooks[f],{
get:function(b){
b=b.getAttribute(f,2);
return null===b?c:b
}
})
});
e.support.style||(e.attrHooks.style={
get:function(b){
return b.style.cssText.toLowerCase()||
c
},set:function(b,f){
return b.style.cssText=f+""
}
});
e.support.optSelected||(e.propHooks.selected=e.extend(e.propHooks.selected,{
get:function(b){
b=b.parentNode;
return b&&(b.selectedIndex,b.parentNode&&b.parentNode.selectedIndex),null
}
}));
e.support.enctype||(e.propFix.enctype="encoding");
e.support.checkOn||e.each(["radio","checkbox"],function(){
e.valHooks[this]={
get:function(b){
return null===b.getAttribute("value")?"on":b.value
}
}
});
e.each(["radio","checkbox"],function(){
e.valHooks[this]=e.extend(e.valHooks[this],
{
set:function(b,f){
if(e.isArray(f))return b.checked=0<=e.inArray(e(b).val(),f)
}
})
});
var db=/^(?:textarea|input|select)$/i,Pb=/^([^\.]*|)(?:\.(.+)|)$/,Sc=/(?:^|\s)hover(\.\S+|)\b/,Tc=/^key/,Uc=/^(?:mouse|contextmenu)|click/,Qb=/^(?:focusinfocus|focusoutblur)$/,Rb=function(b){
return e.event.special.hover?b:b.replace(Sc,"mouseenter$1 mouseleave$1")
};
e.event={
add:function(b,f,d,y,l){
var q,m,g,j,p,u,r,n,x;
if(!(3===b.nodeType||8===b.nodeType||!f||!d||!(q=e._data(b)))){
d.handler&&(r=d,d=r.handler,l=r.selector);

d.guid||(d.guid=e.guid++);
(g=q.events)||(q.events=g={

});
(m=q.handle)||(q.handle=m=function(b){
return"undefined"!=typeof e&&(!b||e.event.triggered!==b.type)?e.event.dispatch.apply(m.elem,arguments):c
},m.elem=b);
f=e.trim(Rb(f)).split(" ");
for(q=0;
q<f.length;
q++){
j=Pb.exec(f[q])||[];
p=j[1];
u=(j[2]||"").split(".").sort();
x=e.event.special[p]||{

};
p=(l?x.delegateType:x.bindType)||p;
x=e.event.special[p]||{

};
j=e.extend({
type:p,origType:j[1],data:y,handler:d,guid:d.guid,selector:l,needsContext:l&&e.expr.match.needsContext.test(l),
namespace:u.join(".")
},r);
n=g[p];
if(!n&&(n=g[p]=[],n.delegateCount=0,!x.setup||!1===x.setup.call(b,y,u,m)))b.addEventListener?b.addEventListener(p,m,!1):b.attachEvent&&b.attachEvent("on"+p,m);
x.add&&(x.add.call(b,j),j.handler.guid||(j.handler.guid=d.guid));
l?n.splice(n.delegateCount++,0,j):n.push(j);
e.event.global[p]=!0
}b=null
}
},global:{

},remove:function(b,f,c,d,l){
var q,m,g,j,p,u,r,n,x,s,A=e.hasData(b)&&e._data(b);
if(A&&(r=A.events)){
f=e.trim(Rb(f||"")).split(" ");
for(q=0;
q<f.length;
q++)if(m=Pb.exec(f[q])||
[],g=j=m[1],m=m[2],g){
n=e.event.special[g]||{

};
g=(d?n.delegateType:n.bindType)||g;
x=r[g]||[];
p=x.length;
m=m?RegExp("(^|\\.)"+m.split(".").sort().join("\\.(?:.*\\.|)")+"(\\.|$)"):null;
for(u=0;
u<x.length;
u++)s=x[u],(l||j===s.origType)&&(!c||c.guid===s.guid)&&(!m||m.test(s.namespace))&&(!d||d===s.selector||"**"===d&&s.selector)&&(x.splice(u--,1),s.selector&&x.delegateCount--,n.remove&&n.remove.call(b,s));
0===x.length&&p!==x.length&&((!n.teardown||!1===n.teardown.call(b,m,A.handle))&&e.removeEvent(b,
g,A.handle),delete r[g])
}else for(g in r)e.event.remove(b,g+f[q],c,d,!0);
e.isEmptyObject(r)&&(delete A.handle,e.removeData(b,"events",!0))
}
},customEvent:{
getData:!0,setData:!0,changeData:!0
},trigger:function(v,f,d,y){
if(!d||3!==d.nodeType&&8!==d.nodeType){
var l,q,m,g,j,p,u,r=v.type||v;
g=[];
if(!Qb.test(r+e.event.triggered)&&(0<=r.indexOf("!")&&(r=r.slice(0,-1),l=!0),0<=r.indexOf(".")&&(g=r.split("."),r=g.shift(),g.sort()),d&&!e.event.customEvent[r]||e.event.global[r]))if(v="object"==typeof v?v[e.expando]?
v:new e.Event(r,v):new e.Event(r),v.type=r,v.isTrigger=!0,v.exclusive=l,v.namespace=g.join("."),v.namespace_re=v.namespace?RegExp("(^|\\.)"+g.join("\\.(?:.*\\.|)")+"(\\.|$)"):null,g=0>r.indexOf(":")?"on"+r:"",d){
if(v.result=c,v.target||(v.target=d),f=null!=f?e.makeArray(f):[],f.unshift(v),j=e.event.special[r]||{

},!(j.trigger&&!1===j.trigger.apply(d,f))){
u=[[d,j.bindType||r]];
if(!y&&!j.noBubble&&!e.isWindow(d)){
q=j.delegateType||r;
l=Qb.test(q+r)?d:d.parentNode;
for(m=d;
l;
l=l.parentNode)u.push([l,q]),
m=l;
m===(d.ownerDocument||C)&&u.push([m.defaultView||m.parentWindow||b,q])
}for(q=0;
q<u.length&&!v.isPropagationStopped();
q++)l=u[q][0],v.type=u[q][1],(p=(e._data(l,"events")||{

})[v.type]&&e._data(l,"handle"))&&p.apply(l,f),(p=g&&l[g])&&e.acceptData(l)&&p.apply&&!1===p.apply(l,f)&&v.preventDefault();
return v.type=r,!y&&!v.isDefaultPrevented()&&(!j._default||!1===j._default.apply(d.ownerDocument,f))&&("click"!==r||!e.nodeName(d,"a"))&&e.acceptData(d)&&g&&d[r]&&("focus"!==r&&"blur"!==r||0!==v.target.offsetWidth)&&
!e.isWindow(d)&&(m=d[g],m&&(d[g]=null),e.event.triggered=r,d[r](),e.event.triggered=c,m&&(d[g]=m)),v.result
}
}else for(q in d=e.cache,d)d[q].events&&d[q].events[r]&&e.event.trigger(v,f,d[q].handle.elem,!0)
}
},dispatch:function(v){
v=e.event.fix(v||b.event);
var f,d,y,l,q,m,g=(e._data(this,"events")||{

})[v.type]||[],j=g.delegateCount,p=Z.call(arguments),r=!v.exclusive&&!v.namespace,u=e.event.special[v.type]||{

},n=[];
p[0]=v;
v.delegateTarget=this;
if(!(u.preDispatch&&!1===u.preDispatch.call(this,v))){
if(j&&
(!v.button||"click"!==v.type))for(d=v.target;
d!=this;
d=d.parentNode||this)if(!0!==d.disabled||"click"!==v.type){
l={

};
q=[];
for(f=0;
f<j;
f++)y=g[f],m=y.selector,l[m]===c&&(l[m]=y.needsContext?0<=e(m,this).index(d):e.find(m,this,null,[d]).length),l[m]&&q.push(y);
q.length&&n.push({
elem:d,matches:q
})
}g.length>j&&n.push({
elem:this,matches:g.slice(j)
});
for(f=0;
f<n.length&&!v.isPropagationStopped();
f++){
l=n[f];
v.currentTarget=l.elem;
for(d=0;
d<l.matches.length&&!v.isImmediatePropagationStopped();
d++)if(y=l.matches[d],
r||!v.namespace&&!y.namespace||v.namespace_re&&v.namespace_re.test(y.namespace))v.data=y.data,v.handleObj=y,y=((e.event.special[y.origType]||{

}).handle||y.handler).apply(l.elem,p),y!==c&&(v.result=y,!1===y&&(v.preventDefault(),v.stopPropagation()))
}return u.postDispatch&&u.postDispatch.call(this,v),v.result
}
},props:"attrChange attrName relatedNode srcElement altKey bubbles cancelable ctrlKey currentTarget eventPhase metaKey relatedTarget shiftKey target timeStamp view which".split(" "),fixHooks:{

},
keyHooks:{
props:["char","charCode","key","keyCode"],filter:function(b,f){
return null==b.which&&(b.which=null!=f.charCode?f.charCode:f.keyCode),b
}
},mouseHooks:{
props:"button buttons clientX clientY fromElement offsetX offsetY pageX pageY screenX screenY toElement".split(" "),filter:function(b,f){
var e,d,l,q=f.button,m=f.fromElement;
return null==b.pageX&&null!=f.clientX&&(e=b.target.ownerDocument||C,d=e.documentElement,l=e.body,b.pageX=f.clientX+(d&&d.scrollLeft||l&&l.scrollLeft||0)-(d&&d.clientLeft||
l&&l.clientLeft||0),b.pageY=f.clientY+(d&&d.scrollTop||l&&l.scrollTop||0)-(d&&d.clientTop||l&&l.clientTop||0)),!b.relatedTarget&&m&&(b.relatedTarget=m===b.target?f.toElement:m),!b.which&&q!==c&&(b.which=q&1?1:q&2?3:q&4?2:0),b
}
},fix:function(b){
if(b[e.expando])return b;
var f,c,d=b,l=e.event.fixHooks[b.type]||{

},q=l.props?this.props.concat(l.props):this.props;
b=e.Event(d);
for(f=q.length;
f;
)c=q[--f],b[c]=d[c];
return b.target||(b.target=d.srcElement||C),3===b.target.nodeType&&(b.target=b.target.parentNode),
b.metaKey=!!b.metaKey,l.filter?l.filter(b,d):b
},special:{
load:{
noBubble:!0
},focus:{
delegateType:"focusin"
},blur:{
delegateType:"focusout"
},beforeunload:{
setup:function(b,f,c){
e.isWindow(this)&&(this.onbeforeunload=c)
},teardown:function(b,f){
this.onbeforeunload===f&&(this.onbeforeunload=null)
}
}
},simulate:function(b,f,c,d){
b=e.extend(new e.Event,c,{
type:b,isSimulated:!0,originalEvent:{

}
});
d?e.event.trigger(b,null,f):e.event.dispatch.call(f,b);
b.isDefaultPrevented()&&c.preventDefault()
}
};
e.event.handle=
e.event.dispatch;
e.removeEvent=C.removeEventListener?function(b,f,c){
b.removeEventListener&&b.removeEventListener(f,c,!1)
}:function(b,f,c){
f="on"+f;
b.detachEvent&&("undefined"==typeof b[f]&&(b[f]=null),b.detachEvent(f,c))
};
e.Event=function(b,f){
if(this instanceof e.Event)b&&b.type?(this.originalEvent=b,this.type=b.type,this.isDefaultPrevented=b.defaultPrevented||!1===b.returnValue||b.getPreventDefault&&b.getPreventDefault()?n:j):this.type=b,f&&e.extend(this,f),this.timeStamp=b&&b.timeStamp||e.now(),
this[e.expando]=!0;
else return new e.Event(b,f)
};
e.Event.prototype={
preventDefault:function(){
this.isDefaultPrevented=n;
var b=this.originalEvent;
b&&(b.preventDefault?b.preventDefault():b.returnValue=!1)
},stopPropagation:function(){
this.isPropagationStopped=n;
var b=this.originalEvent;
b&&(b.stopPropagation&&b.stopPropagation(),b.cancelBubble=!0)
},stopImmediatePropagation:function(){
this.isImmediatePropagationStopped=n;
this.stopPropagation()
},isDefaultPrevented:j,isPropagationStopped:j,isImmediatePropagationStopped:j
};

e.each({
mouseenter:"mouseover",mouseleave:"mouseout"
},function(b,f){
e.event.special[b]={
delegateType:f,bindType:f,handle:function(b){
var c,v=b.relatedTarget,d=b.handleObj;
if(!v||v!==this&&!e.contains(this,v))b.type=d.origType,c=d.handler.apply(this,arguments),b.type=f;
return c
}
}
});
e.support.submitBubbles||(e.event.special.submit={
setup:function(){
if(e.nodeName(this,"form"))return!1;
e.event.add(this,"click._submit keypress._submit",function(b){
b=b.target;
(b=e.nodeName(b,"input")||e.nodeName(b,"button")?
b.form:c)&&!e._data(b,"_submit_attached")&&(e.event.add(b,"submit._submit",function(b){
b._submit_bubble=!0
}),e._data(b,"_submit_attached",!0))
})
},postDispatch:function(b){
b._submit_bubble&&(delete b._submit_bubble,this.parentNode&&!b.isTrigger&&e.event.simulate("submit",this.parentNode,b,!0))
},teardown:function(){
if(e.nodeName(this,"form"))return!1;
e.event.remove(this,"._submit")
}
});
e.support.changeBubbles||(e.event.special.change={
setup:function(){
if(db.test(this.nodeName)){
if("checkbox"===this.type||
"radio"===this.type)e.event.add(this,"propertychange._change",function(b){
"checked"===b.originalEvent.propertyName&&(this._just_changed=!0)
}),e.event.add(this,"click._change",function(b){
this._just_changed&&!b.isTrigger&&(this._just_changed=!1);
e.event.simulate("change",this,b,!0)
});
return!1
}e.event.add(this,"beforeactivate._change",function(b){
b=b.target;
db.test(b.nodeName)&&!e._data(b,"_change_attached")&&(e.event.add(b,"change._change",function(b){
this.parentNode&&!b.isSimulated&&!b.isTrigger&&
e.event.simulate("change",this.parentNode,b,!0)
}),e._data(b,"_change_attached",!0))
})
},handle:function(b){
var f=b.target;
if(this!==f||b.isSimulated||b.isTrigger||"radio"!==f.type&&"checkbox"!==f.type)return b.handleObj.handler.apply(this,arguments)
},teardown:function(){
return e.event.remove(this,"._change"),!db.test(this.nodeName)
}
});
e.support.focusinBubbles||e.each({
focus:"focusin",blur:"focusout"
},function(b,f){
var c=0,d=function(b){
e.event.simulate(f,b.target,e.event.fix(b),!0)
};
e.event.special[f]=
{
setup:function(){
0===c++&&C.addEventListener(b,d,!0)
},teardown:function(){
0===--c&&C.removeEventListener(b,d,!0)
}
}
});
e.fn.extend({
on:function(b,f,d,l,g){
var q,m;
if("object"==typeof b){
"string"!=typeof f&&(d=d||f,f=c);
for(m in b)this.on(m,f,d,b[m],g);
return this
}null==d&&null==l?(l=f,d=f=c):null==l&&("string"==typeof f?(l=d,d=c):(l=d,d=f,f=c));
if(!1===l)l=j;
else if(!l)return this;
return 1===g&&(q=l,l=function(b){
return e().off(b),q.apply(this,arguments)
},l.guid=q.guid||(q.guid=e.guid++)),this.each(function(){
e.event.add(this,
b,l,d,f)
})
},one:function(b,f,c,d){
return this.on(b,f,c,d,1)
},off:function(b,f,d){
var l,g;
if(b&&b.preventDefault&&b.handleObj)return l=b.handleObj,e(b.delegateTarget).off(l.namespace?l.origType+"."+l.namespace:l.origType,l.selector,l.handler),this;
if("object"==typeof b){
for(g in b)this.off(g,f,b[g]);
return this
}if(!1===f||"function"==typeof f)d=f,f=c;
return!1===d&&(d=j),this.each(function(){
e.event.remove(this,b,d,f)
})
},bind:function(b,f,c){
return this.on(b,null,f,c)
},unbind:function(b,f){
return this.off(b,
null,f)
},live:function(b,f,c){
return e(this.context).on(b,this.selector,f,c),this
},die:function(b,f){
return e(this.context).off(b,this.selector||"**",f),this
},delegate:function(b,f,c,d){
return this.on(f,b,c,d)
},undelegate:function(b,f,c){
return 1===arguments.length?this.off(b,"**"):this.off(f,b||"**",c)
},trigger:function(b,f){
return this.each(function(){
e.event.trigger(b,f,this)
})
},triggerHandler:function(b,f){
if(this[0])return e.event.trigger(b,f,this[0],!0)
},toggle:function(b){
var f=arguments,c=
b.guid||e.guid++,d=0,l=function(c){
var t=(e._data(this,"lastToggle"+b.guid)||0)%d;
return e._data(this,"lastToggle"+b.guid,t+1),c.preventDefault(),f[t].apply(this,arguments)||!1
};
for(l.guid=c;
d<f.length;
)f[d++].guid=c;
return this.click(l)
},hover:function(b,f){
return this.mouseenter(b).mouseleave(f||b)
}
});
e.each("blur focus focusin focusout load resize scroll unload click dblclick mousedown mouseup mousemove mouseover mouseout mouseenter mouseleave change select submit keydown keypress keyup error contextmenu".split(" "),
function(b,f){
e.fn[f]=function(b,c){
return null==c&&(c=b,b=null),0<arguments.length?this.on(f,null,b,c):this.trigger(f)
};
Tc.test(f)&&(e.event.fixHooks[f]=e.event.keyHooks);
Uc.test(f)&&(e.event.fixHooks[f]=e.event.mouseHooks)
});
var Vc=b,E=function(b,f,c,d){
c=c||[];
f=f||W;
var e,l,m,g,j=f.nodeType;
if(!b||"string"!=typeof b)return c;
if(1!==j&&9!==j)return[];
m=Ka(f);
if(!m&&!d&&(e=Wc.exec(b)))if(g=e[1])if(9===j){
l=f.getElementById(g);
if(!l||!l.parentNode)return c;
if(l.id===g)return c.push(l),c
}else{
if(f.ownerDocument&&
(l=f.ownerDocument.getElementById(g))&&Sb(f,l)&&l.id===g)return c.push(l),c
}else{
if(e[2])return oa.apply(c,pa.call(f.getElementsByTagName(b),0)),c;
if((g=e[3])&&Tb&&f.getElementsByClassName)return oa.apply(c,pa.call(f.getElementsByClassName(g),0)),c
}return eb(b.replace(La,"$1"),f,c,d,m)
},va=function(b){
return function(f){
return"input"===f.nodeName.toLowerCase()&&f.type===b
}
},Ub=function(b){
return function(f){
var c=f.nodeName.toLowerCase();
return("input"===c||"button"===c)&&f.type===b
}
},ia=function(b){
return X(function(f){
return f=
+f,X(function(c,d){
for(var e,l=b([],c.length,f),m=l.length;
m--;
)c[e=l[m]]&&(c[e]=!(d[e]=c[e]))
})
})
},Ma=function(b,f,c){
if(b===f)return c;
for(b=b.nextSibling;
b;
){
if(b===f)return-1;
b=b.nextSibling
}return 1
},Oa=function(b,f){
var c,d,e,l,m,g,j;
if(m=Vb[N][b])return f?0:m.slice(0);
m=b;
g=[];
for(j=F.preFilter;
m;
){
if(!c||(d=Xc.exec(m)))d&&(m=m.slice(d[0].length)),g.push(e=[]);
c=!1;
if(d=Yc.exec(m))e.push(c=new Wb(d.shift())),m=m.slice(c.length),c.type=d[0].replace(La," ");
for(l in F.filter)(d=Na[l].exec(m))&&
(!j[l]||(d=j[l](d,W,!0)))&&(e.push(c=new Wb(d.shift())),m=m.slice(c.length),c.type=l,c.matches=d);
if(!c)break
}return f?m.length:m?E.error(b):Vb(b,g).slice(0)
},gb=function(b,f,c){
var d=f.dir,e=c&&"parentNode"===f.dir,l=Zc++;
return f.first?function(f,c,t){
for(;
f=f[d];
)if(e||1===f.nodeType)return b(f,c,t)
}:function(f,c,t){
if(t)for(;
f=f[d];
){
if((e||1===f.nodeType)&&b(f,c,t))return f
}else for(var g,j=wa+" "+l+" ",p=j+fb;
f=f[d];
)if(e||1===f.nodeType){
if((g=f[N])===p)return f.sizset;
if("string"==typeof g&&
0===g.indexOf(j)){
if(f.sizset)return f
}else{
f[N]=p;
if(b(f,c,t))return f.sizset=!0,f;
f.sizset=!1
}
}
}
},hb=function(b){
return 1<b.length?function(f,c,d){
for(var e=b.length;
e--;
)if(!b[e](f,c,d))return!1;
return!0
}:b[0]
},Pa=function(b,f,c,d,e){
for(var l,m=[],g=0,j=b.length,p=null!=f;
g<j;
g++)if(l=b[g])if(!c||c(l,d,e))m.push(l),p&&f.push(g);
return m
},ib=function(b,f,c,d,e,l){
return d&&!d[N]&&(d=ib(d)),e&&!e[N]&&(e=ib(e,l)),X(function(l,g,q,j){
if(!l||!e){
var p,u,r=[],n=[],x=g.length;
if(!(u=l)){
u=f||"*";
var s=
q.nodeType?[q]:q,A=[];
p=0;
for(var I=s.length;
p<I;
p++)E(u,s[p],A,l);
u=A
}s=b&&(l||!f)?Pa(u,r,b,q,j):u;
A=c?e||(l?b:x||d)?[]:g:s;
c&&c(s,A,q,j);
if(d){
u=Pa(A,n);
d(u,[],q,j);
for(q=u.length;
q--;
)if(p=u[q])A[n[q]]=!(s[n[q]]=p)
}if(l)for(q=b&&A.length;
q--;
){
if(p=A[q])l[r[q]]=!(g[r[q]]=p)
}else A=Pa(A===g?A.splice(x,A.length):A),e?e(null,g,A,j):oa.apply(g,A)
}
})
},jb=function(b){
var f,c,d,e=b.length,l=F.relative[b[0].type];
c=l||F.relative[" "];
for(var m=l?1:0,g=gb(function(b){
return b===f
},c,!0),j=gb(function(b){
return-1<
Xb.call(f,b)
},c,!0),p=[function(b,c,v){
return!l&&(v||c!==Qa)||((f=c).nodeType?g(b,c,v):j(b,c,v))
}];
m<e;
m++)if(c=F.relative[b[m].type])p=[gb(hb(p),c)];
else{
c=F.filter[b[m].type].apply(null,b[m].matches);
if(c[N]){
for(d=++m;
d<e&&!F.relative[b[d].type];
d++);
return ib(1<m&&hb(p),1<m&&b.slice(0,m-1).join("").replace(La,"$1"),c,m<d&&jb(b.slice(m,d)),d<e&&jb(b=b.slice(d)),d<e&&b.join(""))
}p.push(c)
}return hb(p)
},eb=function(b,f,c,d,e){
var l,g,j,p,u=Oa(b);
if(!d&&1===u.length){
g=u[0]=u[0].slice(0);
if(2<g.length&&
"ID"===(j=g[0]).type&&9===f.nodeType&&!e&&F.relative[g[1].type]){
f=F.find.ID(j.matches[0].replace(ja,""),f,e)[0];
if(!f)return c;
b=b.slice(g.shift().length)
}for(l=Na.POS.test(b)?-1:g.length-1;
0<=l;
l--){
j=g[l];
if(F.relative[p=j.type])break;
if(p=F.find[p])if(d=p(j.matches[0].replace(ja,""),kb.test(g[0].type)&&f.parentNode||f,e)){
g.splice(l,1);
b=d.length&&g.join("");
if(!b)return oa.apply(c,pa.call(d,0)),c;
break
}
}
}return lb(b,u)(d,f,e,c,kb.test(b)),c
},Yb=function(){

},fb,mb,F,Ra,Ka,Sb,lb,nb,xa,Qa,Zb=!0,
N=("sizcache"+Math.random()).replace(".",""),Wb=String,W=Vc.document,V=W.documentElement,wa=0,Zc=0,$c=[].pop,oa=[].push,pa=[].slice,Xb=[].indexOf||function(b){
for(var f=0,c=this.length;
f<c;
f++)if(this[f]===b)return f;
return-1
},X=function(b,f){
return b[N]=null==f||f,b
},ob=function(){
var b={

},f=[];
return X(function(c,d){
return f.push(c)>F.cacheLength&&delete b[f.shift()],b[c]=d
},b)
},$b=ob(),Vb=ob(),ac=ob(),bc="\\[[\\x20\\t\\r\\n\\f]*((?:\\\\.|[-\\w]|[^\\x00-\\xa0])+)[\\x20\\t\\r\\n\\f]*(?:([*^$|!~]?=)[\\x20\\t\\r\\n\\f]*(?:(['\"])((?:\\\\.|[^\\\\])*?)\\3|("+
"(?:\\\\.|[-\\w]|[^\\x00-\\xa0])+".replace("w","w#")+")|)|)[\\x20\\t\\r\\n\\f]*\\]",pb=":((?:\\\\.|[-\\w]|[^\\x00-\\xa0])+)(?:\\((?:(['\"])((?:\\\\.|[^\\\\])*?)\\2|([^()[\\]]*|(?:(?:"+bc+")|[^:]|\\\\.)*|.*))\\)|)",La=/^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,Xc=/^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,Yc=/^[\x20\t\r\n\f]*([\x20\t\r\n\f>+~])[\x20\t\r\n\f]*/,ad=RegExp(pb),Wc=/^(?:#([\w\-]+)|(\w+)|\.([\w\-]+))$/,kb=/[\x20\t\r\n\f]*[+~]/,bd=/h\d/i,cd=/input|select|textarea|button/i,ja=/\\(?!\\)/g,
Na={
ID:/^#((?:\\.|[-\w]|[^\x00-\xa0])+)/,CLASS:/^\.((?:\\.|[-\w]|[^\x00-\xa0])+)/,NAME:/^\[name=['"]?((?:\\.|[-\w]|[^\x00-\xa0])+)['"]?\]/,TAG:RegExp("^("+"(?:\\\\.|[-\\w]|[^\\x00-\\xa0])+".replace("w","w*")+")"),ATTR:RegExp("^"+bc),PSEUDO:RegExp("^"+pb),POS:/:(even|odd|eq|gt|lt|nth|first|last)(?:\([\x20\t\r\n\f]*((?:-\d)?\d*)[\x20\t\r\n\f]*\)|)(?=[^-]|$)/i,CHILD:RegExp("^:(only|nth|first|last)-child(?:\\([\\x20\\t\\r\\n\\f]*(even|odd|(([+-]|)(\\d*)n|)[\\x20\\t\\r\\n\\f]*(?:([+-]|)[\\x20\\t\\r\\n\\f]*(\\d+)|))[\\x20\\t\\r\\n\\f]*\\)|)",
"i"),needsContext:RegExp("^[\\x20\\t\\r\\n\\f]*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\\([\\x20\\t\\r\\n\\f]*((?:-\\d)?\\d*)[\\x20\\t\\r\\n\\f]*\\)|)(?=[^-]|$)","i")
},ca=function(b){
var f=W.createElement("div");
try{
return b(f)
}catch(c){
return!1
}finally{

}
},dd=ca(function(b){
return b.appendChild(W.createComment("")),!b.getElementsByTagName("*").length
}),ed=ca(function(b){
return b.innerHTML="<a href='#'></a>",b.firstChild&&"undefined"!==typeof b.firstChild.getAttribute&&"#"===b.firstChild.getAttribute("href")
}),
fd=ca(function(b){
b.innerHTML="<select></select>";
b=typeof b.lastChild.getAttribute("multiple");
return"boolean"!==b&&"string"!==b
}),Tb=ca(function(b){
return b.innerHTML="<div class='hidden e'></div><div class='hidden'></div>",!b.getElementsByClassName||!b.getElementsByClassName("e").length?!1:(b.lastChild.className="e",2===b.getElementsByClassName("e").length)
}),gd=ca(function(b){
b.id=N+0;
b.innerHTML="<a name='"+N+"'></a><div name='"+N+"'></div>";
V.insertBefore(b,V.firstChild);
var f=W.getElementsByName&&
W.getElementsByName(N).length===2+W.getElementsByName(N+0).length;
return mb=!W.getElementById(N),V.removeChild(b),f
});
try{
pa.call(V.childNodes,0)[0].nodeType
}catch(Qd){
pa=function(b){
for(var f,c=[];
f=this[b];
b++)c.push(f);
return c
}
}E.matches=function(b,f){
return E(b,null,null,f)
};
E.matchesSelector=function(b,f){
return 0<E(f,null,null,[b]).length
};
Ra=E.getText=function(b){
var f,c="",d=0;
if(f=b.nodeType)if(1===f||9===f||11===f){
if("string"==typeof b.textContent)return b.textContent;
for(b=b.firstChild;
b;
b=
b.nextSibling)c+=Ra(b)
}else{
if(3===f||4===f)return b.nodeValue
}else for(;
f=b[d];
d++)c+=Ra(f);
return c
};
Ka=E.isXML=function(b){
return(b=b&&(b.ownerDocument||b).documentElement)?"HTML"!==b.nodeName:!1
};
Sb=E.contains=V.contains?function(b,f){
var c=9===b.nodeType?b.documentElement:b,d=f&&f.parentNode;
return b===d||!(!d||!(1===d.nodeType&&c.contains&&c.contains(d)))
}:V.compareDocumentPosition?function(b,c){
return c&&!!(b.compareDocumentPosition(c)&16)
}:function(b,c){
for(;
c=c.parentNode;
)if(c===b)return!0;

return!1
};
E.attr=function(b,c){
var d,e=Ka(b);
return e||(c=c.toLowerCase()),(d=F.attrHandle[c])?d(b):e||fd?b.getAttribute(c):(d=b.getAttributeNode(c),d?"boolean"==typeof b[c]?b[c]?c:null:d.specified?d.value:null:null)
};
F=E.selectors={
cacheLength:50,createPseudo:X,match:Na,attrHandle:ed?{

}:{
href:function(b){
return b.getAttribute("href",2)
},type:function(b){
return b.getAttribute("type")
}
},find:{
ID:mb?function(b,c,d){
if("undefined"!==typeof c.getElementById&&!d)return(b=c.getElementById(b))&&b.parentNode?
[b]:[]
}:function(b,c,d){
if("undefined"!==typeof c.getElementById&&!d)return(c=c.getElementById(b))?c.id===b||"undefined"!==typeof c.getAttributeNode&&c.getAttributeNode("id").value===b?[c]:void 0:[]
},TAG:dd?function(b,c){
if("undefined"!==typeof c.getElementsByTagName)return c.getElementsByTagName(b)
}:function(b,c){
var d=c.getElementsByTagName(b);
if("*"===b){
for(var e,l=[],g=0;
e=d[g];
g++)1===e.nodeType&&l.push(e);
return l
}return d
},NAME:gd&&function(b,c){
if("undefined"!==typeof c.getElementsByName)return c.getElementsByName(name)
},
CLASS:Tb&&function(b,c,d){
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
return b[1]=b[1].toLowerCase(),"nth"===b[1]?(b[2]||E.error(b[0]),b[3]=+(b[3]?b[4]+(b[5]||1):
2*("even"===b[2]||"odd"===b[2])),b[4]=+(b[6]+b[7]||"odd"===b[2])):b[2]&&E.error(b[0]),b
},PSEUDO:function(b){
var c,d;
if(Na.CHILD.test(b[0]))return null;
if(b[3])b[2]=b[3];
else if(c=b[4])ad.test(c)&&(d=Oa(c,!0))&&(d=c.indexOf(")",c.length-d)-c.length)&&(c=c.slice(0,d),b[0]=b[0].slice(0,d)),b[2]=c;
return b.slice(0,3)
}
},filter:{
ID:mb?function(b){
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
var c=$b[N][b];
return c||(c=$b(b,RegExp("(^|[\\x20\\t\\r\\n\\f])"+b+"([\\x20\\t\\r\\n\\f]|$)"))),function(b){
return c.test(b.className||"undefined"!==typeof b.getAttribute&&b.getAttribute("class")||"")
}
},ATTR:function(b,c,d){
return function(e){
e=E.attr(e,b);
return null==e?"!="===c:c?(e+="","="===
c?e===d:"!="===c?e!==d:"^="===c?d&&0===e.indexOf(d):"*="===c?d&&-1<e.indexOf(d):"$="===c?d&&e.substr(e.length-d.length)===d:"~="===c?-1<(" "+e+" ").indexOf(d):"|="===c?e===d||e.substr(0,d.length+1)===d+"-":!1):!0
}
},CHILD:function(b,c,d,e){
return"nth"===b?function(b){
var c,f;
c=b.parentNode;
if(1===d&&0===e)return!0;
if(c){
f=0;
for(c=c.firstChild;
c&&!(1===c.nodeType&&(f++,b===c));
c=c.nextSibling);

}return f-=e,f===d||0===f%d&&0<=f/d
}:function(c){
var f=c;
switch(b){
case "only":case "first":for(;
f=f.previousSibling;
)if(1===
f.nodeType)return!1;
if("first"===b)return!0;
f=c;
case "last":for(;
f=f.nextSibling;
)if(1===f.nodeType)return!1;
return!0
}
}
},PSEUDO:function(b,c){
var d,e=F.pseudos[b]||F.setFilters[b.toLowerCase()]||E.error("unsupported pseudo: "+b);
return e[N]?e(c):1<e.length?(d=[b,b,"",c],F.setFilters.hasOwnProperty(b.toLowerCase())?X(function(b,d){
for(var v,l=e(b,c),t=l.length;
t--;
)v=Xb.call(b,l[t]),b[v]=!(d[v]=l[t])
}):function(b){
return e(b,0,d)
}):e
}
},pseudos:{
not:X(function(b){
var c=[],d=[],e=lb(b.replace(La,"$1"));

return e[N]?X(function(b,c,f,d){
d=e(b,null,d,[]);
for(var v=b.length;
v--;
)if(f=d[v])b[v]=!(c[v]=f)
}):function(b,v,l){
return c[0]=b,e(c,null,l,d),!d.pop()
}
}),has:X(function(b){
return function(c){
return 0<E(b,c).length
}
}),contains:X(function(b){
return function(c){
return-1<(c.textContent||c.innerText||Ra(c)).indexOf(b)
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
return!F.pseudos.empty(b)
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
},radio:va("radio"),checkbox:va("checkbox"),
file:va("file"),password:va("password"),image:va("image"),submit:Ub("submit"),reset:Ub("reset"),button:function(b){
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
nb=V.compareDocumentPosition?function(b,c){
return b===c?(xa=!0,0):(!b.compareDocumentPosition||!c.compareDocumentPosition?b.compareDocumentPosition:b.compareDocumentPosition(c)&4)?-1:1
}:function(b,c){
if(b===c)return xa=
!0,0;
if(b.sourceIndex&&c.sourceIndex)return b.sourceIndex-c.sourceIndex;
var d,e,l=[],g=[];
d=b.parentNode;
e=c.parentNode;
var m=d;
if(d===e)return Ma(b,c);
if(!d)return-1;
if(!e)return 1;
for(;
m;
)l.unshift(m),m=m.parentNode;
for(m=e;
m;
)g.unshift(m),m=m.parentNode;
d=l.length;
e=g.length;
for(m=0;
m<d&&m<e;
m++)if(l[m]!==g[m])return Ma(l[m],g[m]);
return m===d?Ma(b,g[m],-1):Ma(l[m],c,1)
};
[0,0].sort(nb);
Zb=!xa;
E.uniqueSort=function(b){
var c,d=1;
xa=Zb;
b.sort(nb);
if(xa)for(;
c=b[d];
d++)c===b[d-1]&&b.splice(d--,1);

return b
};
E.error=function(b){
throw Error("Syntax error, unrecognized expression: "+b);

};
lb=E.compile=function(b,c){
var d,e=[],l=[],g=ac[N][b];
if(!g){
c||(c=Oa(b));
for(d=c.length;
d--;
)g=jb(c[d]),g[N]?e.push(g):l.push(g);
var m=0<e.length,j=0<l.length,p=function(b,c,f,d,v){
var g,t,q=[],u=0,r="0",n=b&&[],x=null!=v,s=Qa,A=b||j&&F.find.TAG("*",v&&c.parentNode||c),I=wa+=null==s?1:Math.E;
for(x&&(Qa=c!==W&&c,fb=p.el);
null!=(v=A[r]);
r++){
if(j&&v){
for(g=0;
t=l[g];
g++)if(t(v,c,f)){
d.push(v);
break
}x&&(wa=I,fb=
++p.el)
}m&&((v=!t&&v)&&u--,b&&n.push(v))
}u+=r;
if(m&&r!==u){
for(g=0;
t=e[g];
g++)t(n,q,c,f);
if(b){
if(0<u)for(;
r--;
)!n[r]&&!q[r]&&(q[r]=$c.call(d));
q=Pa(q)
}oa.apply(d,q);
x&&!b&&0<q.length&&1<u+e.length&&E.uniqueSort(d)
}return x&&(wa=I,Qa=s),n
};
d=(p.el=0,m?X(p):p);
g=ac(b,d)
}return g
};
if(W.querySelectorAll){
var cc,hd=eb,id=/'|\\/g,jd=/\=[\x20\t\r\n\f]*([^'"\]]*)[\x20\t\r\n\f]*\]/g,Y=[":focus"],Sa=[":active",":focus"],Ta=V.matchesSelector||V.mozMatchesSelector||V.webkitMatchesSelector||V.oMatchesSelector||
V.msMatchesSelector;
ca(function(b){
b.innerHTML="<select><option selected=''></option></select>";
b.querySelectorAll("[selected]").length||Y.push("\\[[\\x20\\t\\r\\n\\f]*(?:checked|disabled|ismap|multiple|readonly|selected|value)");
b.querySelectorAll(":checked").length||Y.push(":checked")
});
ca(function(b){
b.innerHTML="<p test=''></p>";
b.querySelectorAll("[test^='']").length&&Y.push("[*^$]=[\\x20\\t\\r\\n\\f]*(?:\"\"|'')");
b.innerHTML="<input type='hidden'/>";
b.querySelectorAll(":enabled").length||Y.push(":enabled",
":disabled")
});
Y=RegExp(Y.join("|"));
eb=function(b,c,d,e,l){
if(!e&&!l&&(!Y||!Y.test(b))){
var g,m,j=!0,p=N;
m=c;
g=9===c.nodeType&&b;
if(1===c.nodeType&&"object"!==c.nodeName.toLowerCase()){
g=Oa(b);
(j=c.getAttribute("id"))?p=j.replace(id,"\\$&"):c.setAttribute("id",p);
p="[id='"+p+"'] ";
for(m=g.length;
m--;
)g[m]=p+g[m].join("");
m=kb.test(b)&&c.parentNode||c;
g=g.join(",")
}if(g)try{
return oa.apply(d,pa.call(m.querySelectorAll(g),0)),d
}catch(u){

}finally{
j||c.removeAttribute("id")
}
}return hd(b,c,d,e,l)
};
Ta&&
(ca(function(b){
cc=Ta.call(b,"div");
try{
Ta.call(b,"[test!='']:sizzle"),Sa.push("!=",pb)
}catch(c){

}
}),Sa=RegExp(Sa.join("|")),E.matchesSelector=function(b,c){
c=c.replace(jd,"='$1']");
if(!Ka(b)&&!Sa.test(c)&&(!Y||!Y.test(c)))try{
var d=Ta.call(b,c);
if(d||cc||b.document&&11!==b.document.nodeType)return d
}catch(e){

}return 0<E(c,null,null,[b]).length
})
}F.pseudos.nth=F.pseudos.eq;
F.filters=Yb.prototype=F.pseudos;
F.setFilters=new Yb;
E.attr=e.attr;
e.find=E;
e.expr=E.selectors;
e.expr[":"]=e.expr.pseudos;
e.unique=
E.uniqueSort;
e.text=E.getText;
e.isXMLDoc=E.isXML;
e.contains=E.contains;
var kd=/Until$/,ld=/^(?:parents|prev(?:Until|All))/,uc=/^.[^:#\[\.,]*$/,dc=e.expr.match.needsContext,md={
children:!0,contents:!0,next:!0,prev:!0
};
e.fn.extend({
find:function(b){
var c,d,l,g,j,m,p=this;
if("string"!=typeof b)return e(b).filter(function(){
c=0;
for(d=p.length;
c<d;
c++)if(e.contains(p[c],this))return!0
});
m=this.pushStack("","find",b);
c=0;
for(d=this.length;
c<d;
c++)if(l=m.length,e.find(b,this[c],m),0<c)for(g=l;
g<m.length;
g++)for(j=
0;
j<l;
j++)if(m[j]===m[g]){
m.splice(g--,1);
break
}return m
},has:function(b){
var c,d=e(b,this),l=d.length;
return this.filter(function(){
for(c=0;
c<l;
c++)if(e.contains(this,d[c]))return!0
})
},not:function(b){
return this.pushStack(x(this,b,!1),"not",b)
},filter:function(b){
return this.pushStack(x(this,b,!0),"filter",b)
},is:function(b){
return!!b&&("string"==typeof b?dc.test(b)?0<=e(b,this.context).index(this[0]):0<e.filter(b,this).length:0<this.filter(b).length)
},closest:function(b,c){
for(var d,l=0,g=this.length,
j=[],m=dc.test(b)||"string"!=typeof b?e(b,c||this.context):0;
l<g;
l++)for(d=this[l];
d&&d.ownerDocument&&d!==c&&11!==d.nodeType;
){
if(m?-1<m.index(d):e.find.matchesSelector(d,b)){
j.push(d);
break
}d=d.parentNode
}return j=1<j.length?e.unique(j):j,this.pushStack(j,"closest",b)
},index:function(b){
return b?"string"==typeof b?e.inArray(this[0],e(b)):e.inArray(b.jquery?b[0]:b,this):this[0]&&this[0].parentNode?this.prevAll().length:-1
},add:function(b,c){
var d="string"==typeof b?e(b,c):e.makeArray(b&&b.nodeType?
[b]:b),l=e.merge(this.get(),d);
return this.pushStack(z(d[0])||z(l[0])?l:e.unique(l))
},addBack:function(b){
return this.add(null==b?this.prevObject:this.prevObject.filter(b))
}
});
e.fn.andSelf=e.fn.addBack;
e.each({
parent:function(b){
return(b=b.parentNode)&&11!==b.nodeType?b:null
},parents:function(b){
return e.dir(b,"parentNode")
},parentsUntil:function(b,c,d){
return e.dir(b,"parentNode",d)
},next:function(b){
return r(b,"nextSibling")
},prev:function(b){
return r(b,"previousSibling")
},nextAll:function(b){
return e.dir(b,
"nextSibling")
},prevAll:function(b){
return e.dir(b,"previousSibling")
},nextUntil:function(b,c,d){
return e.dir(b,"nextSibling",d)
},prevUntil:function(b,c,d){
return e.dir(b,"previousSibling",d)
},siblings:function(b){
return e.sibling((b.parentNode||{

}).firstChild,b)
},children:function(b){
return e.sibling(b.firstChild)
},contents:function(b){
return e.nodeName(b,"iframe")?b.contentDocument||b.contentWindow.document:e.merge([],b.childNodes)
}
},function(b,c){
e.fn[b]=function(d,l){
var g=e.map(this,c,d);
return kd.test(b)||
(l=d),l&&"string"==typeof l&&(g=e.filter(l,g)),g=1<this.length&&!md[b]?e.unique(g):g,1<this.length&&ld.test(b)&&(g=g.reverse()),this.pushStack(g,b,Z.call(arguments).join(","))
}
});
e.extend({
filter:function(b,c,d){
return d&&(b=":not("+b+")"),1===c.length?e.find.matchesSelector(c[0],b)?[c[0]]:[]:e.find.matches(b,c)
},dir:function(b,d,l){
var g=[];
for(b=b[d];
b&&9!==b.nodeType&&(l===c||1!==b.nodeType||!e(b).is(l));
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
var wb="abbr|article|aside|audio|bdi|canvas|data|datalist|details|figcaption|figure|footer|header|hgroup|mark|meter|nav|output|progress|section|summary|time|video",nd=/ jQuery\d+="(?:null|\d+)"/g,qb=/^\s+/,ec=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([\w:]+)[^>]*)\/>/gi,fc=/<([\w:]+)/,od=/<tbody/i,pd=/<|&#?\w+;
/,qd=/<(?:script|style|link)/i,rd=/<(?:script|object|embed|option|style)/i,rb=RegExp("<(?:"+wb+")[\\s/>]","i"),xb=/^(?:checkbox|radio)$/,
gc=/checked\s*(?:[^=]|=\s*.checked.)/i,sd=/\/(java|ecma)script/i,td=/^\s*<!(?:\[CDATA\[|\-\-)|[\]\-]{
2
}>\s*$/g,U={
option:[1,"<select multiple='multiple'>","</select>"],legend:[1,"<fieldset>","</fieldset>"],thead:[1,"<table>","</table>"],tr:[2,"<table><tbody>","</tbody></table>"],td:[3,"<table><tbody><tr>","</tr></tbody></table>"],col:[2,"<table><tbody></tbody><colgroup>","</colgroup></table>"],area:[1,"<map>","</map>"],_default:[0,"",""]
},hc=s(C),sb=hc.appendChild(C.createElement("div"));
U.optgroup=
U.option;
U.tbody=U.tfoot=U.colgroup=U.caption=U.thead;
U.th=U.td;
e.support.htmlSerialize||(U._default=[1,"X<div>","</div>"]);
e.fn.extend({
text:function(b){
return e.access(this,function(b){
return b===c?e.text(this):this.empty().append((this[0]&&this[0].ownerDocument||C).createTextNode(b))
},null,b,arguments.length)
},wrapAll:function(b){
if(e.isFunction(b))return this.each(function(c){
e(this).wrapAll(b.call(this,c))
});
if(this[0]){
var c=e(b,this[0].ownerDocument).eq(0).clone(!0);
this[0].parentNode&&c.insertBefore(this[0]);

c.map(function(){
for(var b=this;
b.firstChild&&1===b.firstChild.nodeType;
)b=b.firstChild;
return b
}).append(this)
}return this
},wrapInner:function(b){
return e.isFunction(b)?this.each(function(c){
e(this).wrapInner(b.call(this,c))
}):this.each(function(){
var c=e(this),d=c.contents();
d.length?d.wrapAll(b):c.append(b)
})
},wrap:function(b){
var c=e.isFunction(b);
return this.each(function(d){
e(this).wrapAll(c?b.call(this,d):b)
})
},unwrap:function(){
return this.parent().each(function(){
e.nodeName(this,"body")||
e(this).replaceWith(this.childNodes)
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
var b=e.clean(arguments);
return this.pushStack(e.merge(b,
this),"before",this.selector)
}
},after:function(){
if(!z(this[0]))return this.domManip(arguments,!1,function(b){
this.parentNode.insertBefore(b,this.nextSibling)
});
if(arguments.length){
var b=e.clean(arguments);
return this.pushStack(e.merge(this,b),"after",this.selector)
}
},remove:function(b,c){
for(var d,l=0;
null!=(d=this[l]);
l++)if(!b||e.filter(b,[d]).length)!c&&1===d.nodeType&&(e.cleanData(d.getElementsByTagName("*")),e.cleanData([d])),d.parentNode&&d.parentNode.removeChild(d);
return this
},empty:function(){
for(var b,
c=0;
null!=(b=this[c]);
c++)for(1===b.nodeType&&e.cleanData(b.getElementsByTagName("*"));
b.firstChild;
)b.removeChild(b.firstChild);
return this
},clone:function(b,c){
return b=null==b?!1:b,c=null==c?b:c,this.map(function(){
return e.clone(this,b,c)
})
},html:function(b){
return e.access(this,function(b){
var d=this[0]||{

},l=0,v=this.length;
if(b===c)return 1===d.nodeType?d.innerHTML.replace(nd,""):c;
if("string"==typeof b&&!qd.test(b)&&(e.support.htmlSerialize||!rb.test(b))&&(e.support.leadingWhitespace||!qb.test(b))&&
!U[(fc.exec(b)||["",""])[1].toLowerCase()]){
b=b.replace(ec,"<$1></$2>");
try{
for(;
l<v;
l++)d=this[l]||{

},1===d.nodeType&&(e.cleanData(d.getElementsByTagName("*")),d.innerHTML=b);
d=0
}catch(g){

}
}d&&this.empty().append(b)
},null,b,arguments.length)
},replaceWith:function(b){
return z(this[0])?this.length?this.pushStack(e(e.isFunction(b)?b():b),"replaceWith",b):this:e.isFunction(b)?this.each(function(c){
var d=e(this),l=d.html();
d.replaceWith(b.call(this,c,l))
}):("string"!=typeof b&&(b=e(b).detach()),this.each(function(){
var c=
this.nextSibling,d=this.parentNode;
e(this).remove();
c?e(c).before(b):e(d).append(b)
}))
},detach:function(b){
return this.remove(b,!0)
},domManip:function(b,d,l){
b=[].concat.apply([],b);
var g,j,q,m=0,p=b[0],u=[],r=this.length;
if(!e.support.checkClone&&1<r&&"string"==typeof p&&gc.test(p))return this.each(function(){
e(this).domManip(b,d,l)
});
if(e.isFunction(p))return this.each(function(g){
var j=e(this);
b[0]=p.call(this,g,d?j.html():c);
j.domManip(b,d,l)
});
if(this[0]){
g=e.buildFragment(b,this,u);
q=g.fragment;

j=q.firstChild;
1===q.childNodes.length&&(q=j);
if(j){
d=d&&e.nodeName(j,"tr");
for(g=g.cacheable||r-1;
m<r;
m++)l.call(d&&e.nodeName(this[m],"table")?this[m].getElementsByTagName("tbody")[0]||this[m].appendChild(this[m].ownerDocument.createElement("tbody")):this[m],m===g?q:e.clone(q,!0,!0))
}q=j=null;
u.length&&e.each(u,function(b,c){
c.src?e.ajax?e.ajax({
url:c.src,type:"GET",dataType:"script",async:!1,global:!1,"throws":!0
}):e.error("no ajax"):e.globalEval((c.text||c.textContent||c.innerHTML||"").replace(td,
""));
c.parentNode&&c.parentNode.removeChild(c)
})
}return this
}
});
e.buildFragment=function(b,d,l){
var g,j,q,m=b[0];
return d=d||C,d=!d.nodeType&&d[0]||d,d=d.ownerDocument||d,1===b.length&&"string"==typeof m&&512>m.length&&d===C&&"<"===m.charAt(0)&&!rd.test(m)&&(e.support.checkClone||!gc.test(m))&&(e.support.html5Clone||!rb.test(m))&&(j=!0,g=e.fragments[m],q=g!==c),g||(g=d.createDocumentFragment(),e.clean(b,d,g,l),j&&(e.fragments[m]=q&&g)),{
fragment:g,cacheable:j
}
};
e.fragments={

};
e.each({
appendTo:"append",
prependTo:"prepend",insertBefore:"before",insertAfter:"after",replaceAll:"replaceWith"
},function(b,c){
e.fn[b]=function(d){
var l,g=0,j=[];
d=e(d);
var m=d.length;
l=1===this.length&&this[0].parentNode;
if((null==l||l&&11===l.nodeType&&1===l.childNodes.length)&&1===m)return d[c](this[0]),this;
for(;
g<m;
g++)l=(0<g?this.clone(!0):this).get(),e(d[g])[c](l),j=j.concat(l);
return this.pushStack(j,b,d.selector)
}
});
e.extend({
clone:function(b,c,d){
var g,j,q,m;
e.support.html5Clone||e.isXMLDoc(b)||!rb.test("<"+b.nodeName+
">")?m=b.cloneNode(!0):(sb.innerHTML=b.outerHTML,sb.removeChild(m=sb.firstChild));
if((!e.support.noCloneEvent||!e.support.noCloneChecked)&&(1===b.nodeType||11===b.nodeType)&&!e.isXMLDoc(b)){
l(b,m);
g=p(b);
j=p(m);
for(q=0;
g[q];
++q)j[q]&&l(g[q],j[q])
}if(c&&(A(b,m),d)){
g=p(b);
j=p(m);
for(q=0;
g[q];
++q)A(g[q],j[q])
}return m
},clean:function(b,c,d,l){
var g,j,m,p,r,n,x,A=c===C&&hc,I=[];
if(!c||"undefined"==typeof c.createDocumentFragment)c=C;
for(g=0;
null!=(m=b[g]);
g++)if("number"==typeof m&&(m+=""),m){
if("string"==
typeof m)if(pd.test(m)){
A=A||s(c);
n=c.createElement("div");
A.appendChild(n);
m=m.replace(ec,"<$1></$2>");
j=(fc.exec(m)||["",""])[1].toLowerCase();
p=U[j]||U._default;
r=p[0];
for(n.innerHTML=p[1]+m+p[2];
r--;
)n=n.lastChild;
if(!e.support.tbody){
r=od.test(m);
p="table"===j&&!r?n.firstChild&&n.firstChild.childNodes:"<table>"===p[1]&&!r?n.childNodes:[];
for(j=p.length-1;
0<=j;
--j)e.nodeName(p[j],"tbody")&&!p[j].childNodes.length&&p[j].parentNode.removeChild(p[j])
}!e.support.leadingWhitespace&&qb.test(m)&&n.insertBefore(c.createTextNode(qb.exec(m)[0]),
n.firstChild);
m=n.childNodes;
n.parentNode.removeChild(n)
}else m=c.createTextNode(m);
m.nodeType?I.push(m):e.merge(I,m)
}n&&(m=n=A=null);
if(!e.support.appendChecked)for(g=0;
null!=(m=I[g]);
g++)e.nodeName(m,"input")?u(m):"undefined"!=typeof m.getElementsByTagName&&e.grep(m.getElementsByTagName("input"),u);
if(d){
b=function(b){
if(!b.type||sd.test(b.type))return l?l.push(b.parentNode?b.parentNode.removeChild(b):b):d.appendChild(b)
};
for(g=0;
null!=(m=I[g]);
g++)if(!e.nodeName(m,"script")||!b(m))d.appendChild(m),
"undefined"!=typeof m.getElementsByTagName&&(x=e.grep(e.merge([],m.getElementsByTagName("script")),b),I.splice.apply(I,[g+1,0].concat(x)),g+=x.length)
}return I
},cleanData:function(b,c){
for(var d,l,g,j,m=0,p=e.expando,u=e.cache,r=e.support.deleteExpando,n=e.event.special;
null!=(g=b[m]);
m++)if(c||e.acceptData(g))if(d=(l=g[p])&&u[l]){
if(d.events)for(j in d.events)n[j]?e.event.remove(g,j):e.removeEvent(g,j,d.handle);
u[l]&&(delete u[l],r?delete g[p]:g.removeAttribute?g.removeAttribute(p):g[p]=null,e.deletedIds.push(l))
}
}
});

var Ua,da;
e.uaMatch=function(b){
b=b.toLowerCase();
b=/(chrome)[ \/]([\w.]+)/.exec(b)||/(webkit)[ \/]([\w.]+)/.exec(b)||/(opera)(?:.*version|)[ \/]([\w.]+)/.exec(b)||/(msie) ([\w.]+)/.exec(b)||0>b.indexOf("compatible")&&/(mozilla)(?:.*? rv:([\w.]+)|)/.exec(b)||[];
return{
browser:b[1]||"",version:b[2]||"0"
}
};
Ua=e.uaMatch(zc.userAgent);
da={

};
Ua.browser&&(da[Ua.browser]=!0,da.version=Ua.version);
da.chrome?da.webkit=!0:da.webkit&&(da.safari=!0);
e.browser=da;
e.sub=function(){
function b(c,d){
return new b.fn.init(c,
d)
}e.extend(!0,b,this);
b.superclass=this;
b.fn=b.prototype=this();
b.fn.constructor=b;
b.sub=this.sub;
b.fn.init=function(d,l){
return l&&l instanceof e&&!(l instanceof b)&&(l=b(l)),e.fn.init.call(this,d,l,c)
};
b.fn.init.prototype=b.fn;
var c=b(C);
return b
};
var Q,la,ma,tb=/alpha\([^)]*\)/i,ud=/opacity=([^)]*)/,vd=/^(top|right|bottom|left)$/,wd=/^(none|table(?!-c[ea]).+)/,ic=/^margin/,vc=RegExp("^("+Ea+")(.*)$","i"),ya=RegExp("^("+Ea+")(?!px)[a-z%]+$","i"),xd=RegExp("^([-+])=("+Ea+")","i"),Ya={

},yd={
position:"absolute",
visibility:"hidden",display:"block"
},jc={
letterSpacing:0,fontWeight:400
},ea=["Top","Right","Bottom","Left"],yb=["Webkit","O","Moz","ms"],zd=e.fn.toggle;
e.fn.extend({
css:function(b,d){
return e.access(this,function(b,d,f){
return f!==c?e.style(b,d,f):e.css(b,d)
},b,d,1<arguments.length)
},show:function(){
return L(this,!0)
},hide:function(){
return L(this)
},toggle:function(b,c){
var d="boolean"==typeof b;
return e.isFunction(b)&&e.isFunction(c)?zd.apply(this,arguments):this.each(function(){
(d?b:M(this))?e(this).show():
e(this).hide()
})
}
});
e.extend({
cssHooks:{
opacity:{
get:function(b,c){
if(c){
var d=Q(b,"opacity");
return""===d?"1":d
}
}
}
},cssNumber:{
fillOpacity:!0,fontWeight:!0,lineHeight:!0,opacity:!0,orphans:!0,widows:!0,zIndex:!0,zoom:!0
},cssProps:{
"float":e.support.cssFloat?"cssFloat":"styleFloat"
},style:function(b,d,l,g){
if(b&&!(3===b.nodeType||8===b.nodeType||!b.style)){
var j,p,m,u=e.camelCase(d),r=b.style;
d=e.cssProps[u]||(e.cssProps[u]=I(r,u));
m=e.cssHooks[d]||e.cssHooks[u];
if(l===c)return m&&"get"in m&&(j=m.get(b,
!1,g))!==c?j:r[d];
p=typeof l;
"string"===p&&(j=xd.exec(l))&&(l=(j[1]+1)*j[2]+parseFloat(e.css(b,d)),p="number");
if(!(null==l||"number"===p&&isNaN(l)))if("number"===p&&!e.cssNumber[u]&&(l+="px"),!m||!("set"in m)||(l=m.set(b,l,g))!==c)try{
r[d]=l
}catch(n){

}
}
},css:function(b,d,l,g){
var j,p,m,u=e.camelCase(d);
return d=e.cssProps[u]||(e.cssProps[u]=I(b.style,u)),m=e.cssHooks[d]||e.cssHooks[u],m&&"get"in m&&(j=m.get(b,!0,g)),j===c&&(j=Q(b,d)),"normal"===j&&d in jc&&(j=jc[d]),l||g!==c?(p=parseFloat(j),l||
e.isNumeric(p)?p||0:j):j
},swap:function(b,c,d){
var e,l={

};
for(e in c)l[e]=b.style[e],b.style[e]=c[e];
d=d.call(b);
for(e in c)b.style[e]=l[e];
return d
}
});
b.getComputedStyle?Q=function(c,d){
var l,g,j,p,m=b.getComputedStyle(c,null),u=c.style;
return m&&(l=m[d],""===l&&!e.contains(c.ownerDocument,c)&&(l=e.style(c,d)),ya.test(l)&&ic.test(d)&&(g=u.width,j=u.minWidth,p=u.maxWidth,u.minWidth=u.maxWidth=u.width=l,l=m.width,u.width=g,u.minWidth=j,u.maxWidth=p)),l
}:C.documentElement.currentStyle&&(Q=function(b,
c){
var d,e,l=b.currentStyle&&b.currentStyle[c],g=b.style;
return null==l&&g&&g[c]&&(l=g[c]),ya.test(l)&&!vd.test(c)&&(d=g.left,e=b.runtimeStyle&&b.runtimeStyle.left,e&&(b.runtimeStyle.left=b.currentStyle.left),g.left="fontSize"===c?"1em":l,l=g.pixelLeft+"px",g.left=d,e&&(b.runtimeStyle.left=e)),""===l?"auto":l
});
e.each(["height","width"],function(b,c){
e.cssHooks[c]={
get:function(b,d,l){
if(d)return 0===b.offsetWidth&&wd.test(Q(b,"display"))?e.swap(b,yd,function(){
return K(b,c,l)
}):K(b,c,l)
},set:function(b,
d,l){
return D(b,d,l?Xa(b,c,l,e.support.boxSizing&&"border-box"===e.css(b,"boxSizing")):0)
}
}
});
e.support.opacity||(e.cssHooks.opacity={
get:function(b,c){
return ud.test((c&&b.currentStyle?b.currentStyle.filter:b.style.filter)||"")?0.01*parseFloat(RegExp.$1)+"":c?"1":""
},set:function(b,c){
var d=b.style,l=b.currentStyle,g=e.isNumeric(c)?"alpha(opacity="+100*c+")":"",j=l&&l.filter||d.filter||"";
d.zoom=1;
if(!(1<=c&&""===e.trim(j.replace(tb,""))&&d.removeAttribute&&(d.removeAttribute("filter"),l&&!l.filter)))d.filter=
tb.test(j)?j.replace(tb,g):j+" "+g
}
});
e(function(){
e.support.reliableMarginRight||(e.cssHooks.marginRight={
get:function(b,c){
return e.swap(b,{
display:"inline-block"
},function(){
if(c)return Q(b,"marginRight")
})
}
});
!e.support.pixelPosition&&e.fn.position&&e.each(["top","left"],function(b,c){
e.cssHooks[c]={
get:function(b,d){
if(d){
var l=Q(b,c);
return ya.test(l)?e(b).position()[c]+"px":l
}
}
}
})
});
e.expr&&e.expr.filters&&(e.expr.filters.hidden=function(b){
return 0===b.offsetWidth&&0===b.offsetHeight||!e.support.reliableHiddenOffsets&&
"none"===(b.style&&b.style.display||Q(b,"display"))
},e.expr.filters.visible=function(b){
return!e.expr.filters.hidden(b)
});
e.each({
margin:"",padding:"",border:"Width"
},function(b,c){
e.cssHooks[b+c]={
expand:function(d){
var e="string"==typeof d?d.split(" "):[d],l={

};
for(d=0;
4>d;
d++)l[b+ea[d]+c]=e[d]||e[d-2]||e[0];
return l
}
};
ic.test(b)||(e.cssHooks[b+c].set=D)
});
var Ad=/%20/g,wc=/\[\]$/,kc=/\r?\n/g,Bd=/^(?:color|date|datetime|datetime-local|email|hidden|month|number|password|range|search|tel|text|time|url|week)$/i,
Cd=/^(?:select|textarea)/i;
e.fn.extend({
serialize:function(){
return e.param(this.serializeArray())
},serializeArray:function(){
return this.map(function(){
return this.elements?e.makeArray(this.elements):this
}).filter(function(){
return this.name&&!this.disabled&&(this.checked||Cd.test(this.nodeName)||Bd.test(this.type))
}).map(function(b,c){
var d=e(this).val();
return null==d?null:e.isArray(d)?e.map(d,function(b){
return{
name:c.name,value:b.replace(kc,"\r\n")
}
}):{
name:c.name,value:d.replace(kc,"\r\n")
}
}).get()
}
});

e.param=function(b,d){
var l,g=[],j=function(b,c){
c=e.isFunction(c)?c():null==c?"":c;
g[g.length]=encodeURIComponent(b)+"="+encodeURIComponent(c)
};
d===c&&(d=e.ajaxSettings&&e.ajaxSettings.traditional);
if(e.isArray(b)||b.jquery&&!e.isPlainObject(b))e.each(b,function(){
j(this.name,this.value)
});
else for(l in b)P(l,b[l],d,j);
return g.join("&").replace(Ad,"+")
};
var qa,ka,Dd=/#.*$/,Ed=/^(.*?):[ \t]*([^\r\n]*)\r?$/mg,Fd=/^(?:GET|HEAD)$/,Gd=/^\/\//,lc=/\?/,Hd=/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi,
Id=/([?&])_=[^&]*/,mc=/^([\w\+\.\-]+:)(?:\/\/([^\/?#:]*)(?::(\d+)|)|)/,nc=e.fn.load,Za={

},oc={

},pc=["*/"]+["*"];
try{
ka=yc.href
}catch(Rd){
ka=C.createElement("a"),ka.href="",ka=ka.href
}qa=mc.exec(ka.toLowerCase())||[];
e.fn.load=function(b,d,l){
if("string"!=typeof b&&nc)return nc.apply(this,arguments);
if(!this.length)return this;
var g,j,p,m=this,u=b.indexOf(" ");
return 0<=u&&(g=b.slice(u,b.length),b=b.slice(0,u)),e.isFunction(d)?(l=d,d=c):d&&"object"==typeof d&&(j="POST"),e.ajax({
url:b,type:j,dataType:"html",
data:d,complete:function(b,c){
l&&m.each(l,p||[b.responseText,c,b])
}
}).done(function(b){
p=arguments;
m.html(g?e("<div>").append(b.replace(Hd,"")).find(g):b)
}),this
};
e.each("ajaxStart ajaxStop ajaxComplete ajaxError ajaxSuccess ajaxSend".split(" "),function(b,c){
e.fn[c]=function(b){
return this.on(c,b)
}
});
e.each(["get","post"],function(b,d){
e[d]=function(b,l,g,j){
return e.isFunction(l)&&(j=j||g,g=l,l=c),e.ajax({
type:d,url:b,data:l,success:g,dataType:j
})
}
});
e.extend({
getScript:function(b,d){
return e.get(b,
c,d,"script")
},getJSON:function(b,c,d){
return e.get(b,c,d,"json")
},ajaxSetup:function(b,c){
return c?sa(b,e.ajaxSettings):(c=b,b=e.ajaxSettings),sa(b,c),b
},ajaxSettings:{
url:ka,isLocal:/^(?:about|app|app\-storage|.+\-extension|file|res|widget):$/.test(qa[1]),global:!0,type:"GET",contentType:"application/x-www-form-urlencoded;
 charset=UTF-8",processData:!0,async:!0,accepts:{
xml:"application/xml, text/xml",html:"text/html",text:"text/plain",json:"application/json, text/javascript","*":pc
},contents:{
xml:/xml/,
html:/html/,json:/json/
},responseFields:{
xml:"responseXML",text:"responseText"
},converters:{
"* text":b.String,"text html":!0,"text json":e.parseJSON,"text xml":e.parseXML
},flatOptions:{
context:!0,url:!0
}
},ajaxPrefilter:za(Za),ajaxTransport:za(oc),ajax:function(b,d){
function l(b,d,f,v){
var p,r,q,t,x,D=d;
if(2!==E){
E=2;
u&&clearTimeout(u);
m=c;
j=v||"";
G.readyState=0<b?4:0;
if(f){
t=s;
v=G;
var L,R,aa,K,H=t.contents,F=t.dataTypes,P=t.responseFields;
for(R in P)R in f&&(v[P[R]]=f[R]);
for(;
"*"===F[0];
)F.shift(),
L===c&&(L=t.mimeType||v.getResponseHeader("content-type"));
if(L)for(R in H)if(H[R]&&H[R].test(L)){
F.unshift(R);
break
}if(F[0]in f)aa=F[0];
else{
for(R in f){
if(!F[0]||t.converters[R+" "+F[0]]){
aa=R;
break
}K||(K=R)
}aa=aa||K
}t=f=aa?(aa!==F[0]&&F.unshift(aa),f[aa]):void 0
}if(200<=b&&300>b||304===b)if(s.ifModified&&(x=G.getResponseHeader("Last-Modified"),x&&(e.lastModified[g]=x),x=G.getResponseHeader("Etag"),x&&(e.etag[g]=x)),304===b)D="notmodified",p=!0;
else{
var J;
a:{
p=s;
r=t;
var N,D=p.dataTypes.slice();

f=D[0];
L={

};
R=0;
p.dataFilter&&(r=p.dataFilter(r,p.dataType));
if(D[1])for(J in p.converters)L[J.toLowerCase()]=p.converters[J];
for(;
q=D[++R];
)if("*"!==q){
if("*"!==f&&f!==q){
J=L[f+" "+q]||L["* "+q];
if(!J)for(N in L)if(x=N.split(" "),x[1]===q&&(J=L[f+" "+x[0]]||L["* "+x[0]])){
!0===J?J=L[N]:!0!==L[N]&&(q=x[0],D.splice(R--,0,q));
break
}if(!0!==J)if(J&&p["throws"])r=J(r);
else try{
r=J(r)
}catch(O){
J={
state:"parsererror",error:J?O:"No conversion from "+f+" to "+q
};
break a
}
}f=q
}J={
state:"success",data:r
}
}p=
J;
D=p.state;
r=p.data;
q=p.error;
p=!q
}else if(q=D,!D||b)D="error",0>b&&(b=0);
G.status=b;
G.statusText=(d||D)+"";
p?z.resolveWith(A,[r,D,G]):z.rejectWith(A,[G,D,q]);
G.statusCode(C);
C=c;
n&&I.trigger("ajax"+(p?"Success":"Error"),[G,s,p?r:q]);
M.fireWith(A,[G,D]);
n&&(I.trigger("ajaxComplete",[G,s]),--e.active||e.event.trigger("ajaxStop"))
}
}"object"==typeof b&&(d=b,b=c);
d=d||{

};
var g,j,p,m,u,r,n,x,s=e.ajaxSetup({

},d),A=s.context||s,I=A!==s&&(A.nodeType||A instanceof e)?e(A):e.event,z=e.Deferred(),M=e.Callbacks("once memory"),
C=s.statusCode||{

},D={

},L={

},E=0,K="canceled",G={
readyState:0,setRequestHeader:function(b,c){
if(!E){
var d=b.toLowerCase();
b=L[d]=L[d]||b;
D[b]=c
}return this
},getAllResponseHeaders:function(){
return 2===E?j:null
},getResponseHeader:function(b){
var d;
if(2===E){
if(!p)for(p={

};
d=Ed.exec(j);
)p[d[1].toLowerCase()]=d[2];
d=p[b.toLowerCase()]
}return d===c?null:d
},overrideMimeType:function(b){
return E||(s.mimeType=b),this
},abort:function(b){
return b=b||K,m&&m.abort(b),l(0,b),this
}
};
z.promise(G);
G.success=G.done;

G.error=G.fail;
G.complete=M.add;
G.statusCode=function(b){
if(b){
var c;
if(2>E)for(c in b)C[c]=[C[c],b[c]];
else c=b[G.status],G.always(c)
}return this
};
s.url=((b||s.url)+"").replace(Dd,"").replace(Gd,qa[1]+"//");
s.dataTypes=e.trim(s.dataType||"*").toLowerCase().split(fa);
null==s.crossDomain&&(r=mc.exec(s.url.toLowerCase())||!1,s.crossDomain=r&&r.join(":")+(r[3]?"":"http:"===r[1]?80:443)!==qa.join(":")+(qa[3]?"":"http:"===qa[1]?80:443));
s.data&&s.processData&&"string"!=typeof s.data&&(s.data=e.param(s.data,
s.traditional));
na(Za,s,d,G);
if(2===E)return G;
n=s.global;
s.type=s.type.toUpperCase();
s.hasContent=!Fd.test(s.type);
n&&0===e.active++&&e.event.trigger("ajaxStart");
if(!s.hasContent&&(s.data&&(s.url+=(lc.test(s.url)?"&":"?")+s.data,delete s.data),g=s.url,!1===s.cache)){
r=e.now();
var H=s.url.replace(Id,"$1_="+r);
s.url=H+(H===s.url?(lc.test(s.url)?"&":"?")+"_="+r:"")
}(s.data&&s.hasContent&&!1!==s.contentType||d.contentType)&&G.setRequestHeader("Content-Type",s.contentType);
s.ifModified&&(g=g||s.url,
e.lastModified[g]&&G.setRequestHeader("If-Modified-Since",e.lastModified[g]),e.etag[g]&&G.setRequestHeader("If-None-Match",e.etag[g]));
G.setRequestHeader("Accept",s.dataTypes[0]&&s.accepts[s.dataTypes[0]]?s.accepts[s.dataTypes[0]]+("*"!==s.dataTypes[0]?", "+pc+";
 q=0.01":""):s.accepts["*"]);
for(x in s.headers)G.setRequestHeader(x,s.headers[x]);
if(!s.beforeSend||!1!==s.beforeSend.call(A,G,s)&&2!==E){
K="abort";
for(x in{
success:1,error:1,complete:1
})G[x](s[x]);
if(m=na(oc,s,d,G)){
G.readyState=1;
n&&I.trigger("ajaxSend",
[G,s]);
s.async&&0<s.timeout&&(u=setTimeout(function(){
G.abort("timeout")
},s.timeout));
try{
E=1,m.send(D,l)
}catch(F){
if(2>E)l(-1,F);
else throw F;

}
}else l(-1,"No Transport");
return G
}return G.abort()
},active:0,lastModified:{

},etag:{

}
});
var qc=[],Jd=/\?/,Va=/(=)\?(?=&|$)|\?\?/,Kd=e.now();
e.ajaxSetup({
jsonp:"callback",jsonpCallback:function(){
var b=qc.pop()||e.expando+"_"+Kd++;
return this[b]=!0,b
}
});
e.ajaxPrefilter("json jsonp",function(d,f,l){
var g,j,p,m=d.data,u=d.url,r=!1!==d.jsonp,n=r&&Va.test(u),
s=r&&!n&&"string"==typeof m&&!(d.contentType||"").indexOf("application/x-www-form-urlencoded")&&Va.test(m);
if("jsonp"===d.dataTypes[0]||n||s)return g=d.jsonpCallback=e.isFunction(d.jsonpCallback)?d.jsonpCallback():d.jsonpCallback,j=b[g],n?d.url=u.replace(Va,"$1"+g):s?d.data=m.replace(Va,"$1"+g):r&&(d.url+=(Jd.test(u)?"&":"?")+d.jsonp+"="+g),d.converters["script json"]=function(){
return p||e.error(g+" was not called"),p[0]
},d.dataTypes[0]="json",b[g]=function(){
p=arguments
},l.always(function(){
b[g]=
j;
d[g]&&(d.jsonpCallback=f.jsonpCallback,qc.push(g));
p&&e.isFunction(j)&&j(p[0]);
p=j=c
}),"script"
});
e.ajaxSetup({
accepts:{
script:"text/javascript, application/javascript, application/ecmascript, application/x-ecmascript"
},contents:{
script:/javascript|ecmascript/
},converters:{
"text script":function(b){
return e.globalEval(b),b
}
}
});
e.ajaxPrefilter("script",function(b){
b.cache===c&&(b.cache=!1);
b.crossDomain&&(b.type="GET",b.global=!1)
});
e.ajaxTransport("script",function(b){
if(b.crossDomain){
var d,e=
C.head||C.getElementsByTagName("head")[0]||C.documentElement;
return{
send:function(l,g){
d=C.createElement("script");
d.async="async";
b.scriptCharset&&(d.charset=b.scriptCharset);
d.src=b.url;
d.onload=d.onreadystatechange=function(b,l){
if(l||!d.readyState||/loaded|complete/.test(d.readyState))d.onload=d.onreadystatechange=null,e&&d.parentNode&&e.removeChild(d),d=c,l||g(200,"success")
};
e.insertBefore(d,e.firstChild)
},abort:function(){
d&&d.onload(0,1)
}
}
}
});
var ra,ub=b.ActiveXObject?function(){
for(var b in ra)ra[b](0,
1)
}:!1,Ld=0;
e.ajaxSettings.xhr=b.ActiveXObject?function(){
var c;
if(!(c=!this.isLocal&&zb()))a:{
try{
c=new b.ActiveXObject("Microsoft.XMLHTTP");
break a
}catch(d){

}c=void 0
}return c
}:zb;
var vb=e.ajaxSettings.xhr();
e.extend(e.support,{
ajax:!!vb,cors:!!vb&&"withCredentials"in vb
});
e.support.ajax&&e.ajaxTransport(function(d){
if(!d.crossDomain||e.support.cors){
var f;
return{
send:function(l,g){
var j,p,m=d.xhr();
d.username?m.open(d.type,d.url,d.async,d.username,d.password):m.open(d.type,d.url,d.async);
if(d.xhrFields)for(p in d.xhrFields)m[p]=
d.xhrFields[p];
d.mimeType&&m.overrideMimeType&&m.overrideMimeType(d.mimeType);
!d.crossDomain&&!l["X-Requested-With"]&&(l["X-Requested-With"]="XMLHttpRequest");
try{
for(p in l)m.setRequestHeader(p,l[p])
}catch(u){

}m.send(d.hasContent&&d.data||null);
f=function(b,l){
var p,u,r,q,t;
try{
if(f&&(l||4===m.readyState))if(f=c,j&&(m.onreadystatechange=e.noop,ub&&delete ra[j]),l)4!==m.readyState&&m.abort();
else{
p=m.status;
r=m.getAllResponseHeaders();
q={

};
(t=m.responseXML)&&t.documentElement&&(q.xml=t);
try{
q.text=
m.responseText
}catch(n){

}try{
u=m.statusText
}catch(s){
u=""
}!p&&d.isLocal&&!d.crossDomain?p=q.text?200:404:1223===p&&(p=204)
}
}catch(x){
l||g(-1,x)
}q&&g(p,u,q,r)
};
d.async?4===m.readyState?setTimeout(f,0):(j=++Ld,ub&&(ra||(ra={

},e(b).unload(ub)),ra[j]=f),m.onreadystatechange=f):f()
},abort:function(){
f&&f(0,1)
}
}
}
});
var Aa,Wa,Md=/^(?:toggle|show|hide)$/,Nd=RegExp("^(?:([-+])=|)("+Ea+")([a-z%]*)$","i"),Od=/queueHooks$/,Ba=[function(b,c,d){
var l,g,j,p,u,r,n=this,s=b.style,x={

},A=[],I=b.nodeType&&M(b);
d.queue||
(u=e._queueHooks(b,"fx"),null==u.unqueued&&(u.unqueued=0,r=u.empty.fire,u.empty.fire=function(){
u.unqueued||r()
}),u.unqueued++,n.always(function(){
n.always(function(){
u.unqueued--;
e.queue(b,"fx").length||u.empty.fire()
})
}));
1===b.nodeType&&("height"in c||"width"in c)&&(d.overflow=[s.overflow,s.overflowX,s.overflowY],"inline"===e.css(b,"display")&&"none"===e.css(b,"float")&&(!e.support.inlineBlockNeedsLayout||"inline"===J(b.nodeName)?s.display="inline-block":s.zoom=1));
d.overflow&&(s.overflow="hidden",
e.support.shrinkWrapBlocks||n.done(function(){
s.overflow=d.overflow[0];
s.overflowX=d.overflow[1];
s.overflowY=d.overflow[2]
}));
for(l in c)g=c[l],Md.exec(g)&&(delete c[l],g!==(I?"hide":"show")&&A.push(l));
if(g=A.length){
j=e._data(b,"fxshow")||e._data(b,"fxshow",{

});
I?e(b).show():n.done(function(){
e(b).hide()
});
n.done(function(){
var c;
e.removeData(b,"fxshow",!0);
for(c in x)e.style(b,c,x[c])
});
for(l=0;
l<g;
l++)c=A[l],p=n.createTween(c,I?j[c]:0),x[c]=j[c]||e.style(b,c),c in j||(j[c]=p.start,I&&(p.end=p.start,
p.start="width"===c||"height"===c?1:0))
}
}],ta={
"*":[function(b,c){
var d,l,g=this.createTween(b,c),j=Nd.exec(c),p=g.cur(),u=+p||0,r=1,n=20;
if(j){
d=+j[2];
l=j[3]||(e.cssNumber[b]?"":"px");
if("px"!==l&&u){
u=e.css(g.elem,b,!0)||d||1;
do r=r||".5",u/=r,e.style(g.elem,b,u+l);
while(r!==(r=g.cur()/p)&&1!==r&&--n)
}g.unit=l;
g.start=u;
g.end=j[1]?u+(j[1]+1)*d:d
}return g
}]
};
e.Animation=e.extend(Bb,{
tweener:function(b,c){
e.isFunction(b)?(c=b,b=["*"]):b=b.split(" ");
for(var d,l=0,g=b.length;
l<g;
l++)d=b[l],ta[d]=ta[d]||
[],ta[d].unshift(c)
},prefilter:function(b,c){
c?Ba.unshift(b):Ba.push(b)
}
});
e.Tween=S;
S.prototype={
constructor:S,init:function(b,c,d,l,g,j){
this.elem=b;
this.prop=d;
this.easing=g||"swing";
this.options=c;
this.start=this.now=this.cur();
this.end=l;
this.unit=j||(e.cssNumber[d]?"":"px")
},cur:function(){
var b=S.propHooks[this.prop];
return b&&b.get?b.get(this):S.propHooks._default.get(this)
},run:function(b){
var c,d=S.propHooks[this.prop];
return this.options.duration?this.pos=c=e.easing[this.easing](b,this.options.duration*
b,0,1,this.options.duration):this.pos=c=b,this.now=(this.end-this.start)*c+this.start,this.options.step&&this.options.step.call(this.elem,this.now,this),d&&d.set?d.set(this):S.propHooks._default.set(this),this
}
};
S.prototype.init.prototype=S.prototype;
S.propHooks={
_default:{
get:function(b){
var c;
return null==b.elem[b.prop]||b.elem.style&&null!=b.elem.style[b.prop]?(c=e.css(b.elem,b.prop,!1,""),!c||"auto"===c?0:c):b.elem[b.prop]
},set:function(b){
e.fx.step[b.prop]?e.fx.step[b.prop](b):b.elem.style&&
(null!=b.elem.style[e.cssProps[b.prop]]||e.cssHooks[b.prop])?e.style(b.elem,b.prop,b.now+b.unit):b.elem[b.prop]=b.now
}
}
};
S.propHooks.scrollTop=S.propHooks.scrollLeft={
set:function(b){
b.elem.nodeType&&b.elem.parentNode&&(b.elem[b.prop]=b.now)
}
};
e.each(["toggle","show","hide"],function(b,c){
var d=e.fn[c];
e.fn[c]=function(l,g,j){
return null==l||"boolean"==typeof l||!b&&e.isFunction(l)&&e.isFunction(g)?d.apply(this,arguments):this.animate(Ca(c,!0),l,g,j)
}
});
e.fn.extend({
fadeTo:function(b,c,d,e){
return this.filter(M).css("opacity",
0).show().end().animate({
opacity:c
},b,d,e)
},animate:function(b,c,d,l){
var g=e.isEmptyObject(b),j=e.speed(c,d,l);
c=function(){
var c=Bb(this,e.extend({

},b),j);
g&&c.stop(!0)
};
return g||!1===j.queue?this.each(c):this.queue(j.queue,c)
},stop:function(b,d,l){
var g=function(b){
var c=b.stop;
delete b.stop;
c(l)
};
return"string"!=typeof b&&(l=d,d=b,b=c),d&&!1!==b&&this.queue(b||"fx",[]),this.each(function(){
var c=!0,d=null!=b&&b+"queueHooks",f=e.timers,j=e._data(this);
if(d)j[d]&&j[d].stop&&g(j[d]);
else for(d in j)j[d]&&
j[d].stop&&Od.test(d)&&g(j[d]);
for(d=f.length;
d--;
)f[d].elem===this&&(null==b||f[d].queue===b)&&(f[d].anim.stop(l),c=!1,f.splice(d,1));
(c||!l)&&e.dequeue(this,b)
})
}
});
e.each({
slideDown:Ca("show"),slideUp:Ca("hide"),slideToggle:Ca("toggle"),fadeIn:{
opacity:"show"
},fadeOut:{
opacity:"hide"
},fadeToggle:{
opacity:"toggle"
}
},function(b,c){
e.fn[b]=function(b,d,e){
return this.animate(c,b,d,e)
}
});
e.speed=function(b,c,d){
var l=b&&"object"==typeof b?e.extend({

},b):{
complete:d||!d&&c||e.isFunction(b)&&b,duration:b,
easing:d&&c||c&&!e.isFunction(c)&&c
};
l.duration=e.fx.off?0:"number"==typeof l.duration?l.duration:l.duration in e.fx.speeds?e.fx.speeds[l.duration]:e.fx.speeds._default;
if(null==l.queue||!0===l.queue)l.queue="fx";
return l.old=l.complete,l.complete=function(){
e.isFunction(l.old)&&l.old.call(this);
l.queue&&e.dequeue(this,l.queue)
},l
};
e.easing={
linear:function(b){
return b
},swing:function(b){
return 0.5-Math.cos(b*Math.PI)/2
}
};
e.timers=[];
e.fx=S.prototype.init;
e.fx.tick=function(){
for(var b,c=e.timers,
d=0;
d<c.length;
d++)b=c[d],!b()&&c[d]===b&&c.splice(d--,1);
c.length||e.fx.stop()
};
e.fx.timer=function(b){
b()&&e.timers.push(b)&&!Wa&&(Wa=setInterval(e.fx.tick,e.fx.interval))
};
e.fx.interval=13;
e.fx.stop=function(){
clearInterval(Wa);
Wa=null
};
e.fx.speeds={
slow:600,fast:200,_default:400
};
e.fx.step={

};
e.expr&&e.expr.filters&&(e.expr.filters.animated=function(b){
return e.grep(e.timers,function(c){
return b===c.elem
}).length
});
var rc=/^(?:body|html)$/i;
e.fn.offset=function(b){
if(arguments.length)return b===
c?this:this.each(function(c){
e.offset.setOffset(this,b,c)
});
var d,l,g,j,p,m,u,r={
top:0,left:0
},n=this[0],s=n&&n.ownerDocument;
if(s)return(l=s.body)===n?e.offset.bodyOffset(n):(d=s.documentElement,e.contains(d,n)?("undefined"!=typeof n.getBoundingClientRect&&(r=n.getBoundingClientRect()),g=Cb(s),j=d.clientTop||l.clientTop||0,p=d.clientLeft||l.clientLeft||0,m=g.pageYOffset||d.scrollTop,u=g.pageXOffset||d.scrollLeft,{
top:r.top+m-j,left:r.left+u-p
}):r)
};
e.offset={
bodyOffset:function(b){
var c=b.offsetTop,
d=b.offsetLeft;
return e.support.doesNotIncludeMarginInBodyOffset&&(c+=parseFloat(e.css(b,"marginTop"))||0,d+=parseFloat(e.css(b,"marginLeft"))||0),{
top:c,left:d
}
},setOffset:function(b,c,d){
var l=e.css(b,"position");
"static"===l&&(b.style.position="relative");
var g=e(b),j=g.offset(),p=e.css(b,"top"),u=e.css(b,"left"),r={

},n={

},s,x;
("absolute"===l||"fixed"===l)&&-1<e.inArray("auto",[p,u])?(n=g.position(),s=n.top,x=n.left):(s=parseFloat(p)||0,x=parseFloat(u)||0);
e.isFunction(c)&&(c=c.call(b,d,j));
null!=
c.top&&(r.top=c.top-j.top+s);
null!=c.left&&(r.left=c.left-j.left+x);
"using"in c?c.using.call(b,r):g.css(r)
}
};
e.fn.extend({
position:function(){
if(this[0]){
var b=this[0],c=this.offsetParent(),d=this.offset(),l=rc.test(c[0].nodeName)?{
top:0,left:0
}:c.offset();
return d.top-=parseFloat(e.css(b,"marginTop"))||0,d.left-=parseFloat(e.css(b,"marginLeft"))||0,l.top+=parseFloat(e.css(c[0],"borderTopWidth"))||0,l.left+=parseFloat(e.css(c[0],"borderLeftWidth"))||0,{
top:d.top-l.top,left:d.left-l.left
}
}
},offsetParent:function(){
return this.map(function(){
for(var b=
this.offsetParent||C.body;
b&&!rc.test(b.nodeName)&&"static"===e.css(b,"position");
)b=b.offsetParent;
return b||C.body
})
}
});
e.each({
scrollLeft:"pageXOffset",scrollTop:"pageYOffset"
},function(b,d){
var l=/Y/.test(d);
e.fn[b]=function(g){
return e.access(this,function(b,g,j){
var p=Cb(b);
if(j===c)return p?d in p?p[d]:p.document.documentElement[g]:b[g];
p?p.scrollTo(l?e(p).scrollLeft():j,l?j:e(p).scrollTop()):b[g]=j
},b,g,arguments.length,null)
}
});
e.each({
Height:"height",Width:"width"
},function(b,d){
e.each({
padding:"inner"+
b,content:d,"":"outer"+b
},function(l,g){
e.fn[g]=function(g,j){
var p=arguments.length&&(l||"boolean"!=typeof g),u=l||(!0===g||!0===j?"margin":"border");
return e.access(this,function(d,l,f){
var g;
return e.isWindow(d)?d.document.documentElement["client"+b]:9===d.nodeType?(g=d.documentElement,Math.max(d.body["scroll"+b],g["scroll"+b],d.body["offset"+b],g["offset"+b],g["client"+b])):f===c?e.css(d,l,f,u):e.style(d,l,f,u)
},d,p?g:c,p,null)
}
})
});
b.jQuery=b.$=e;
"function"==typeof define&&define.amd&&define.amd.jQuery&&
define("jquery",[],function(){
return e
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
c=null,d=0;
d<b.length;
d++)"Version/"==b[d].substr(0,8)&&(c=b[d]);
b=window.chrome;
-1<navigator.userAgent.indexOf("Chrome")&&null==c?ig.ua.mobile&&null!==b&&void 0!==b&&$(window)&&(c=document.getElementById("scrollDown"),c.src="media/graphics/orientate/scroll_down.png",c.style.height="40%",c.style.width="20%",c.style.backgroundColor="rgba(11,156,49,0.4)",0==window.orientation&&$("#scrollDown").hide(),90==Math.abs(window.orientation)&&(c=document.body.offsetHeight,c<minHeight&&(minHeight=c),c=portraitMode?
document.getElementById("orientate"):document.getElementById("game"),b=document.getElementById("tempdiv"),c=c.clientHeight+b.clientHeight,console.log(c+","+minHeight),c>minHeight?$("#scrollDown").hide():$("#scrollDown").show()),$(window).on("orientationchange",function(){
0==window.orientation&&$("#scrollDown").hide();
Math.abs(window.orientation);
$("#scrollDown").show();
0==window.orientation&&$("#scrollDown").hide()
}),window.addEventListener("resize",function(){
0==window.orientation&&$("#scrollDown").hide();

if(90==Math.abs(window.orientation)){
var b=portraitMode?document.getElementById("orientate"):document.getElementById("game"),c=document.getElementById("tempdiv");
b.clientHeight+c.clientHeight>minHeight?$("#scrollDown").hide():$("#scrollDown").show()
}
})):($("#scrollDown").hide(),$("#tempdiv").hide())
}
}
function orientationHandler(){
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
document.ontouchmove=function(){
window.scrollTo(0,1)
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
var g=c[d].split("=");
if(decodeURIComponent(g[0])==b)return decodeURIComponent(g[1])
}
}this.jukebox={

};

jukebox.Player=function(b,c){
this.id=++jukebox.__jukeboxId;
this.origin=c||null;
this.settings={

};
for(var d in this.defaults)this.settings[d]=this.defaults[d];
if("[object Object]"===Object.prototype.toString.call(b))for(var g in b)this.settings[g]=b[g];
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

},g;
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
for(g in this.HTML5API)this[g]=this.HTML5API[g];
1<d.channels?!0===c.autoplay?this.context.autoplay=!0:void 0!==c.spritemap[c.autoplay]&&this.play(c.autoplay):1===d.channels&&void 0!==c.spritemap[c.autoplay]&&(this.backgroundMusic=c.spritemap[c.autoplay],this.backgroundMusic.started=Date.now?
Date.now():+new Date,this.play(c.autoplay));
1==d.channels&&!0!==c.canPlayBackground&&(window.addEventListener("pagehide",function(){
null!==b.isPlaying&&(b.pause(),b.__wasAutoPaused=!0)
}),window.addEventListener("pageshow",function(){
b.__wasAutoPaused&&(b.resume(),delete b._wasAutoPaused)
}))
}else if(!0===d.flashaudio){
for(g in this.FLASHAPI)this[g]=this.FLASHAPI[g];
d=["id=jukebox-flashstream-"+this.id,"autoplay="+c.autoplay,"file="+window.encodeURIComponent(this.resource)];
this.__initFlashContext(d);

!0===c.autoplay?this.play(0):c.spritemap[c.autoplay]&&this.play(c.autoplay)
}else throw"Your Browser does not support Flash Audio or HTML5 Audio.";

},__initFlashContext:function(b){
var c,d=this.settings.flashMediaElement,g,j={
flashvars:b.join("&"),quality:"high",bgcolor:"#000000",wmode:"transparent",allowscriptaccess:"always",allowfullscreen:"true"
};
if(navigator.userAgent.match(/MSIE/)){
c=document.createElement("div");
document.getElementsByTagName("body")[0].appendChild(c);
var n=document.createElement("object");

n.id="jukebox-flashstream-"+this.id;
n.setAttribute("type","application/x-shockwave-flash");
n.setAttribute("classid","clsid:d27cdb6e-ae6d-11cf-96b8-444553540000");
n.setAttribute("width","0");
n.setAttribute("height","0");
j.movie=d+"?x="+(Date.now?Date.now():+new Date);
j.flashvars=b.join("&amp;
");
for(g in j)b=document.createElement("param"),b.setAttribute("name",g),b.setAttribute("value",j[g]),n.appendChild(b);
c.outerHTML=n.outerHTML;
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
for(g in j)c.setAttribute(g,j[g]);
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
var d=this.settings.spritemap,g;
if(void 0!==d[b])g=d[b].start;
else if("number"===typeof b){
g=b;
for(var j in d)if(g>=d[j].start&&g<=
d[j].end){
b=j;
break
}
}void 0!==g&&"[object Object]"===Object.prototype.toString.call(d[b])&&(this.isPlaying=this.settings.spritemap[b],this.context.play&&this.context.play(),this.wasReady=this.setCurrentTime(g))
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
d,g,j=0,n=c.length;
j<n;
j++)if(g=c[j].e,c[j].m.length&&"object"===typeof c[j].m)for(var z=0,r=c[j].m.length;
z<r;
z++)if(d=c[j].m[z],""!==b.canPlayType(d)){
this.codecs[g]=d;
break
}else this.codecs[g]||(this.codecs[g]=!1);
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
var g=this.__clones[d];
if(null===g.isPlaying&&g.origin===b)return g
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
var g=b[c],j=g.match(/\.([^\.]*)$/)[1];

if(j&&this.codecs[j])return g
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

},c=null,d=!0,g=!1;
if("undefined"!==typeof AudioContext)c=new AudioContext;
else if("undefined"!==typeof webkitAudioContext)c=new webkitAudioContext;
else if("undefined"!==typeof Audio){
d=!1;
try{
new Audio
}catch(j){
g=!0
}
}else d=!1,g=!0;
if(d){
var n="undefined"===typeof c.createGain?c.createGainNode():c.createGain();
n.gain.value=1;
n.connect(c.destination)
}var z=function(){
this._volume=1;
this._muted=!1;
this.usingWebAudio=d;
this.noAudio=g;
this._howls=[]
};
z.prototype={
volume:function(b){
b=
parseFloat(b);
if(0<=b&&1>=b){
this._volume=b;
d&&(n.gain.value=b);
for(var c in this._howls)if(this._howls.hasOwnProperty(c)&&!1===this._howls[c]._webAudio)for(b=0;
b<this._howls[c]._audioNode.length;
b++)this._howls[c]._audioNode[b].volume=this._howls[c]._volume*this._volume;
return this
}return d?n.gain.value:this._volume
},mute:function(){
this._setMuted(!0);
return this
},unmute:function(){
this._setMuted(!1);
return this
},_setMuted:function(b){
this._muted=b;
d&&(n.gain.value=b?0:this._volume);
for(var c in this._howls)if(this._howls.hasOwnProperty(c)&&
!1===this._howls[c]._webAudio)for(var g=0;
g<this._howls[c]._audioNode.length;
g++)this._howls[c]._audioNode[g].muted=b
}
};
var r=new z,z=null;
if(!g)var z=new Audio,x={
mp3:!!z.canPlayType("audio/mpeg;
").replace(/^no$/,""),opus:!!z.canPlayType('audio/ogg;
 codecs="opus"').replace(/^no$/,""),ogg:!!z.canPlayType('audio/ogg;
 codecs="vorbis"').replace(/^no$/,""),wav:!!z.canPlayType('audio/wav;
 codecs="1"').replace(/^no$/,""),m4a:!!(z.canPlayType("audio/x-m4a;
")||z.canPlayType("audio/aac;
")).replace(/^no$/,
""),mp4:!!(z.canPlayType("audio/x-mp4;
")||z.canPlayType("audio/aac;
")).replace(/^no$/,""),weba:!!z.canPlayType('audio/webm;
 codecs="vorbis"').replace(/^no$/,"")
};
var s=function(b){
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
this._onload=
[b.onload||function(){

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
this._webAudio&&this._setupAudioNode();
r._howls.push(this);
this.load()
};
s.prototype={
load:function(){
var d=this,j=null;
if(!g){
for(var u=0;
u<d._urls.length;
u++){
var n,s;
if(d._format)n=d._format;
else if(s=d._urls[u].toLowerCase().split("?")[0],n=
(n=s.match(/.+\.([^?]+)(\?|$)/))&&2<=n.length?n:s.match(/data\:audio\/([^?]+);
/))n=n[1];
else{
d.on("loaderror");
return
}if(x[n]){
j=d._urls[u];
break
}
}if(j){
d._src=j;
if(d._webAudio){
var z=j;
if(z in b)d._duration=b[z].duration,A(d);
else{
var D=new XMLHttpRequest;
D.open("GET",z,!0);
D.responseType="arraybuffer";
D.onload=function(){
c.decodeAudioData(D.response,function(c){
c&&(b[z]=c,A(d,c))
},function(){
d.on("loaderror")
})
};
D.onerror=function(){
d._webAudio&&(d._buffer=!0,d._webAudio=!1,d._audioNode=[],delete d._gainNode,
d.load())
};
try{
D.send()
}catch(Xa){
D.onerror()
}
}
}else{
var K=new Audio;
d._audioNode.push(K);
K.src=j;
K._pos=0;
K.preload="auto";
K.volume=r._muted?0:d._volume*r.volume();
b[j]=d;
var J=function(){
d._duration=Math.ceil(10*K.duration)/10;
0===Object.getOwnPropertyNames(d._sprite).length&&(d._sprite={
_default:[0,1E3*d._duration]
});
d._loaded||(d._loaded=!0,d.on("load"));
d._autoplay&&d.play();
K.removeEventListener("canplaythrough",J,!1)
};
K.addEventListener("canplaythrough",J,!1);
K.load()
}return d
}
}d.on("loaderror")
},
urls:function(b){
return b?(this.stop(),this._urls="string"===typeof b?[b]:b,this._loaded=!1,this.load(),this):this._urls
},play:function(d,g){
var j=this;
"function"===typeof d&&(g=d);
if(!d||"function"===typeof d)d="_default";
if(!j._loaded)return j.on("load",function(){
j.play(d,g)
}),j;
if(!j._sprite[d])return"function"===typeof g&&g(),j;
j._inactiveNode(function(n){
n._sprite=d;
var s=0<n._pos?n._pos:j._sprite[d][0]/1E3,x=j._sprite[d][1]/1E3-n._pos,A=!(!j._loop&&!j._sprite[d][2]),z="string"===typeof g?g:
Math.round(Date.now()*Math.random())+"",K,J={
id:z,sprite:d,loop:A
};
K=setTimeout(function(){
!j._webAudio&&A&&j.stop(J.id,J.timer).play(d,J.id);
j._webAudio&&!A&&(j._nodeById(J.id).paused=!0,j._nodeById(J.id)._pos=0);
!j._webAudio&&!A&&j.stop(J.id,J.timer);
j.on("end",z)
},1E3*x);
j._onendTimer.push(K);
J.timer=j._onendTimer[j._onendTimer.length-1];
if(j._webAudio){
K=j._sprite[d][0]/1E3;
var P=j._sprite[d][1]/1E3;
n.id=z;
n.paused=!1;
K=[A,K,P];
P=j._nodeById(z);
P.bufferSource=c.createBufferSource();
P.bufferSource.buffer=
b[j._src];
P.bufferSource.connect(P.panner);
P.bufferSource.loop=K[0];
K[0]&&(P.bufferSource.loopStart=K[1],P.bufferSource.loopEnd=K[1]+K[2]);
P.bufferSource.playbackRate.value=j._rate;
j._playStart=c.currentTime;
n.gain.value=j._volume;
"undefined"===typeof n.bufferSource.start?n.bufferSource.noteGrainOn(0,s,x):n.bufferSource.start(0,s,x)
}else if(4===n.readyState)n.id=z,n.currentTime=s,n.muted=r._muted,n.volume=j._volume*r.volume(),setTimeout(function(){
n.play()
},0);
else{
j._clearEndTimer(K);
var za=d,na=
g,sa=function(){
j.play(za,na);
n.removeEventListener("canplaythrough",sa,!1)
};
n.addEventListener("canplaythrough",sa,!1);
return j
}j.on("play");
"function"===typeof g&&g(z);
return j
});
return j
},pause:function(b,c){
var d=this;
if(!d._loaded)return d.on("play",function(){
d.pause(b)
}),d;
d._clearEndTimer(c||0);
var g=b?d._nodeById(b):d._activeNode();
if(g)if(g._pos=d.pos(null,b),d._webAudio){
if(!g.bufferSource||g.paused)return d;
g.paused=!0;
"undefined"===typeof g.bufferSource.stop?g.bufferSource.noteOff(0):
g.bufferSource.stop(0)
}else g.pause();
d.on("pause");
return d
},stop:function(b,c){
var d=this;
if(!d._loaded)return d.on("play",function(){
d.stop(b)
}),d;
d._clearEndTimer(c||0);
var g=b?d._nodeById(b):d._activeNode();
if(g)if(g._pos=0,d._webAudio){
if(!g.bufferSource||g.paused)return d;
g.paused=!0;
"undefined"===typeof g.bufferSource.stop?g.bufferSource.noteOff(0):g.bufferSource.stop(0)
}else g.pause(),g.currentTime=0;
return d
},mute:function(b){
var c=this;
if(!c._loaded)return c.on("play",function(){
c.mute(b)
}),
c;
var d=b?c._nodeById(b):c._activeNode();
d&&(c._webAudio?d.gain.value=0:d.volume=0);
return c
},unmute:function(b){
var c=this;
if(!c._loaded)return c.on("play",function(){
c.unmute(b)
}),c;
var d=b?c._nodeById(b):c._activeNode();
d&&(c._webAudio?d.gain.value=c._volume:d.volume=c._volume);
return c
},volume:function(b,c){
var d=this;
b=parseFloat(b);
if(0<=b&&1>=b){
d._volume=b;
if(!d._loaded)return d.on("play",function(){
d.volume(b,c)
}),d;
var g=c?d._nodeById(c):d._activeNode();
g&&(d._webAudio?g.gain.value=b:g.volume=
b*r.volume());
return d
}return d._volume
},loop:function(b){
return"boolean"===typeof b?(this._loop=b,this):this._loop
},sprite:function(b){
return"object"===typeof b?(this._sprite=b,this):this._sprite
},pos:function(b,d){
var g=this;
if(!g._loaded)return g.on("load",function(){
g.pos(b)
}),"number"===typeof b?g:g._pos||0;
b=parseFloat(b);
var j=d?g._nodeById(d):g._activeNode();
if(j)return 0<=b?(g.pause(d),j._pos=b,g.play(j._sprite,d),g):g._webAudio?j._pos+(c.currentTime-g._playStart):j.currentTime;
if(0<=b)return g;

for(j=0;
j<g._audioNode.length;
j++)if(g._audioNode[j].paused&&4===g._audioNode[j].readyState)return g._webAudio?g._audioNode[j]._pos:g._audioNode[j].currentTime
},pos3d:function(b,c,d,g){
var j=this;
c="undefined"===typeof c||!c?0:c;
d="undefined"===typeof d||!d?-0.5:d;
if(!j._loaded)return j.on("play",function(){
j.pos3d(b,c,d,g)
}),j;
if(0<=b||0>b){
if(j._webAudio){
var r=g?j._nodeById(g):j._activeNode();
r&&(j._pos3d=[b,c,d],r.panner.setPosition(b,c,d))
}
}else return j._pos3d;
return j
},fade:function(b,c,d,
g,j){
var r=this,n=Math.abs(b-c),s=b>c?"down":"up",n=n/0.01,x=d/n;
if(!r._loaded)return r.on("load",function(){
r.fade(b,c,d,g,j)
}),r;
r.volume(b,j);
for(var A=1;
A<=n;
A++)(function(){
var b=Math.round(1E3*(r._volume+("up"===s?0.01:-0.01)*A))/1E3;
setTimeout(function(){
r.volume(b,j);
b===c&&g&&g()
},x*A)
})()
},fadeIn:function(b,c,d){
return this.volume(0).play().fade(0,b,c,d)
},fadeOut:function(b,c,d,g){
var j=this;
return j.fade(j._volume,b,c,function(){
d&&d();
j.pause(g);
j.on("end")
},g)
},_nodeById:function(b){
for(var c=
this._audioNode[0],d=0;
d<this._audioNode.length;
d++)if(this._audioNode[d].id===b){
c=this._audioNode[d];
break
}return c
},_activeNode:function(){
for(var b=null,c=0;
c<this._audioNode.length;
c++)if(!this._audioNode[c].paused){
b=this._audioNode[c];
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
var g;
this._webAudio?(g=this._setupAudioNode(),
b(g)):(this.load(),g=this._audioNode[this._audioNode.length-1],g.addEventListener("loadedmetadata",function(){
b(g)
}))
}
},_drainPool:function(){
var b=0,c;
for(c=0;
c<this._audioNode.length;
c++)this._audioNode[c].paused&&b++;
for(c=this._audioNode.length-1;
0<=c&&!(5>=b);
c--)this._audioNode[c].paused&&(this._webAudio&&this._audioNode[c].disconnect(0),b--,this._audioNode.splice(c,1))
},_clearEndTimer:function(b){
b=this._onendTimer.indexOf(b);
b=0<=b?b:0;
this._onendTimer[b]&&(clearTimeout(this._onendTimer[b]),
this._onendTimer.splice(b,1))
},_setupAudioNode:function(){
var b=this._audioNode,d=this._audioNode.length;
b[d]="undefined"===typeof c.createGain?c.createGainNode():c.createGain();
b[d].gain.value=this._volume;
b[d].paused=!0;
b[d]._pos=0;
b[d].readyState=4;
b[d].connect(n);
b[d].panner=c.createPanner();
b[d].panner.setPosition(this._pos3d[0],this._pos3d[1],this._pos3d[2]);
b[d].panner.connect(b[d]);
return b[d]
},on:function(b,c){
var d=this["_on"+b];
if("function"===typeof c)d.push(c);
else for(var g=0;
g<d.length;
g++)c?
d[g].call(this,c):d[g].call(this);
return this
},off:function(b,c){
for(var d=this["_on"+b],g=c.toString(),j=0;
j<d.length;
j++)if(g===d[j].toString()){
d.splice(j,1);
break
}return this
},unload:function(){
for(var c=this._audioNode,d=0;
d<this._audioNode.length;
d++)c[d].paused||this.stop(c[d].id),this._webAudio?c[d].disconnect(0):c[d].src="";
c=r._howls.indexOf(this);
null!==c&&0<=c&&r._howls.splice(c,1);
delete b[this._src]
}
};
if(d)var A=function(b,c){
b._duration=c?c.duration:b._duration;
0===Object.getOwnPropertyNames(b._sprite).length&&
(b._sprite={
_default:[0,1E3*b._duration]
});
b._loaded||(b._loaded=!0,b.on("load"));
b._autoplay&&b.play()
};
"function"===typeof define&&define.amd&&define(function(){
return{
Howler:r,Howl:s
}
});
"undefined"!==typeof exports&&(exports.Howler=r,exports.Howl=s);
window.Howler=r;
window.Howl=s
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
if("function"!==typeof this)throw new TypeError("Function.prototype.bind - what is trying to be bound is not callable");
var c=Array.prototype.slice.call(arguments,1),d=this,g=function(){

},j=function(){
return d.apply(this instanceof g&&b?
this:b,c.concat(Array.prototype.slice.call(arguments)))
};
g.prototype=this.prototype;
j.prototype=new g;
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
if(b instanceof Array)for(var c=[],d=0,g=b.length;
d<g;
d++)c[d]=ig.copy(b[d]);
else for(d in c={

},b)c[d]=ig.copy(b[d]);
return c
},merge:function(b,c){
for(var d in c){
var g=c[d];
if("object"!=typeof g||g instanceof HTMLElement||g instanceof ig.Class||null===g)b[d]=g;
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
b[c]=b["ms"+g]=b["moz"+g]=b["o"+g]=d
},getVendorAttribute:function(b,c){
var d=c.charAt(0).toUpperCase()+c.substr(1);
return b[c]||b["ms"+d]||b["moz"+d]||b["o"+d]
},normalizeVendorAttribute:function(b,c){
var d=ig.getVendorAttribute(b,c);
!b[c]&&d&&(b[c]=d)
},getImagePixels:function(b,c,d,g,j){
var p=ig.$new("canvas");
p.width=b.width;
p.height=b.height;
var n=p.getContext("2d");

ig.System.SCALE.CRISP(p,n);
var z=ig.getVendorAttribute(n,"backingStorePixelRatio")||1;
ig.normalizeVendorAttribute(n,"getImageDataHD");
var M=b.width/z,L=b.height/z;
p.width=Math.ceil(M);
p.height=Math.ceil(L);
n.drawImage(b,0,0,M,L);
return 1===z?n.getImageData(c,d,g,j):n.getImageDataHD(c,d,g,j)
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

var d=ig.prefix+ig.lib+b.replace(/\./g,"/")+".js"+ig.nocache,g=ig.$new("script");
g.type="text/javascript";
g.src=d;
g.onload=function(){
ig._waitForOnload--;
ig._execModules()
};
g.onerror=function(){
throw"Failed to load module "+b+" at "+d+" required from "+c;

};
ig.$("head")[0].appendChild(g)
},_execModules:function(){
for(var b=!1,c=0;
c<ig._loadQueue.length;
c++){
for(var d=ig._loadQueue[c],g=!0,j=0;
j<d.requires.length;
j++){
var p=d.requires[j];
ig.modules[p]?ig.modules[p].loaded||(g=!1):(g=!1,ig._loadScript(p,
d.name))
}g&&d.body&&(ig._loadQueue.splice(c,1),d.loaded=!0,d.body(),b=!0,c--)
}if(b)ig._execModules();
else if(!ig.baked&&0==ig._waitForOnload&&0!=ig._loadQueue.length){
b=[];
for(c=0;
c<ig._loadQueue.length;
c++){
g=[];
p=ig._loadQueue[c].requires;
for(j=0;
j<p.length;
j++)d=ig.modules[p[j]],(!d||!d.loaded)&&g.push(p[j]);
b.push(ig._loadQueue[c].name+" (requires: "+g.join(", ")+")")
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
b.ig.setAnimation=function(g,j){
var n=c++;
d[n]=!0;
var A=function(){
d[n]&&(b.requestAnimationFrame(A,j),g())
};
b.requestAnimationFrame(A,j);
return n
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
var g=!1,j=/xyz/.test(function(){
xyz
})?/\bparent\b/:/.*/,n=0;
b.ig.Class=function(){

};
var z=function(b){
var c=this.prototype,d={

},g;
for(g in b)"function"==typeof b[g]&&"function"==typeof c[g]&&j.test(b[g])?(d[g]=c[g],c[g]=function(b,c){
return function(){
var g=this.parent;
this.parent=d[b];
var j=c.apply(this,arguments);
this.parent=g;
return j
}
}(g,b[g])):c[g]=
b[g]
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
}var s=this.prototype;
g=!0;
var A=new this;
g=!1;
for(var l in c)A[l]="function"==typeof c[l]&&"function"==typeof s[l]&&j.test(c[l])?function(b,c){
return function(){
var d=this.parent;
this.parent=s[b];
var g=c.apply(this,arguments);
this.parent=
d;
return g
}
}(l,c[l]):c[l];
d.prototype=A;
d.prototype.constructor=d;
d.extend=b.ig.Class.extend;
d.inject=z;
d.classId=A.classId=++n;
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
this.height),d=this.width*b,g=this.height*b,j=ig.$new("canvas");
j.width=d;
j.height=g;
for(var n=j.getContext("2d"),z=n.getImageData(0,0,d,g),r=0;
r<g;
r++)for(var x=0;
x<d;
x++){
var s=4*(Math.floor(r/b)*this.width+Math.floor(x/b)),A=4*(r*d+x);
z.data[A]=c.data[s];
z.data[A+1]=c.data[s+1];
z.data[A+2]=c.data[s+2];
z.data[A+3]=c.data[s+3]
}n.putImageData(z,0,0);
this.data=j
},draw:function(b,c,d,g,j,n){
if(this.loaded){
var z=ig.system.scale;
j=(j?j:this.width)*z;
n=(n?n:this.height)*z;
ig.system.context.drawImage(this.data,
d?d*z:0,g?g*z:0,j,n,ig.system.getDrawPos(b),ig.system.getDrawPos(c),j,n);
ig.Image.drawCount++
}
},drawTile:function(b,c,d,g,j,n,z){
j=j?j:g;
if(this.loaded&&!(g>this.width||j>this.height)){
var r=ig.system.scale,x=Math.floor(g*r),s=Math.floor(j*r),A=n?-1:1,l=z?-1:1;
if(n||z)ig.system.context.save(),ig.system.context.scale(A,l);
ig.system.context.drawImage(this.data,Math.floor(d*g)%this.width*r,Math.floor(d*g/this.width)*j*r,x,s,ig.system.getDrawPos(b)*A-(n?x:0),ig.system.getDrawPos(c)*l-(z?s:0),x,s);
(n||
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
},draw:function(b,c,d,g){
"string"!=typeof b&&(b=b.toString());
if(-1!==b.indexOf("\n")){
b=b.split("\n");
for(var j=this.height+this.lineSpacing,n=0;
n<b.length;
n++)this.draw(b[n],c,d+n*j,g)
}else{
if(g==ig.Font.ALIGN.RIGHT||g==ig.Font.ALIGN.CENTER)n=this._widthForLine(b),c-=g==ig.Font.ALIGN.CENTER?n/2:n;
1!==this.alpha&&(ig.system.context.globalAlpha=this.alpha);
for(n=0;
n<b.length;
n++)g=b.charCodeAt(n),
c+=this._drawChar(g-this.firstChar,c,d);
1!==this.alpha&&(ig.system.context.globalAlpha=1);
ig.Image.drawCount+=b.length
}
},_drawChar:function(b,c,d){
if(!this.loaded||0>b||b>=this.indices.length)return 0;
var g=ig.system.scale,j=this.widthMap[b]*g,n=(this.height-2)*g;
ig.system.context.drawImage(this.data,this.indices[b]*g,0,j,n,ig.system.getDrawPos(c),ig.system.getDrawPos(d),j,n);
return this.widthMap[b]+this.letterSpacing
},_loadMetrics:function(b){
this.height=b.height-1;
this.widthMap=[];
this.indices=
[];
for(var c=ig.getImagePixels(b,0,b.height-1,b.width,1),d=0,g=0,j=0;
j<b.width;
j++){
var n=4*j+3;
127<c.data[n]?g++:128>c.data[n]&&g&&(this.widthMap.push(g),this.indices.push(j-g),d++,g=0)
}this.widthMap.push(g);
this.indices.push(j-g)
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
var g=ig.prefix+b.replace(/[^\.]+$/,this.format.ext)+ig.nocache;
if(this.clips[b]){
if(c&&this.clips[b].length<ig.Sound.channels)for(c=this.clips[b].length;
c<
ig.Sound.channels;
c++){
var j=new Audio(g);
j.load();
this.clips[b].push(j)
}return this.clips[b][0]
}var n=new Audio(g);
d&&(n.addEventListener("canplaythrough",function r(c){
n.removeEventListener("canplaythrough",r,!1);
d(b,!0,c)
},!1),n.addEventListener("error",function(c){
d(b,!1,c)
},!1));
n.preload="auto";
n.load();
this.clips[b]=[n];
if(c)for(c=1;
c<ig.Sound.channels;
c++)j=new Audio(g),j.load(),this.clips[b].push(j);
return n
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
fps:30,width:320,height:240,realWidth:320,realHeight:240,scale:1,tick:0,animationId:0,newGameClass:null,running:!1,delegate:null,clock:null,canvas:null,context:null,init:function(b,c,d,g,j){
this.fps=c;
this.clock=new ig.Timer;
this.canvas=ig.$(b);
this.resize(d,g,j);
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
var d=ig.$(b),g=this;
d.addEventListener("touchstart",function(b){
g.touchStart(b,c)
},!1);
d.addEventListener("touchend",function(b){
g.touchEnd(b,c)
},!1);
d.addEventListener("MSPointerDown",function(b){
g.touchStart(b,c)
},!1);
d.addEventListener("MSPointerUp",function(b){
g.touchEnd(b,c)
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
name:"laser",path:"media/audio/game/laser"
},{
name:"explosion",path:"media/audio/game/explosion"
},{
name:"damage",path:"media/audio/game/damage"
},{
name:"button",path:"media/audio/game/button"
},{
name:"build",path:"media/audio/game/build"
},{
name:"coin",path:"media/audio/game/coin"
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
ig.ua.mobile?this.pausePosition=this.jukebox.player.pause():
ig.music.pause();
this.bgmPlaying=!1
},playBackgroundMusic:function(){
this.bgmPlaying||(this.bgmStarted=!0,ig.ua.mobile?this.pausePosition?this.jukebox.player.resume(this.pausePosition):this.jukebox.player.play(this.jukebox.player.settings.spritemap.music.start,!0):ig.music.play(),this._unMuteBackgroundMusic(),this.bgmPlaying=!0)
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
var g=c+this.formats.ogg;
c+=this.formats.mp3;
this.SOUNDID[b]=b;
this[b]=d?new Howl({
urls:[g,c],onload:d
}):new Howl({
urls:[g,c]
})
},_muteSounds:function(){
for(i=0;
i<ig.resources.length;
i++)ig.resources[i].multiChannel&&ig.resources[i].stop();
Howler.mute();
this.debug&&console.log("Sounds muted")
},_unMuteSounds:function(){
Howler.unmute();

ig.Sound.enabled=!0;
this.debug&&console.log("Sounds can play")
},_muteBackgroundMusic:function(){
ig.ua.mobile?(this.stopBackgroundMusic(),this.jukebox.player.setVolume(0)):ig.music.volume=0;
this.debug&&console.log("BGM muted")
},_unMuteBackgroundMusic:function(){
this.bgmStarted&&(ig.ua.mobile?(this.pausePosition?this.jukebox.player.resume(this.pausePosition):this.jukebox.player.play(this.jukebox.player.settings.spritemap.music.start,!0),this.jukebox.player.setVolume(1)):ig.music.volume=1,this.debug&&
console.log("BGM can play"))
},focusBlurMute:function(){
this.forceMuted||this.mute()
},focusBlurUnmute:function(){
this.forceMuted||this.unmute()
},setForceMuted:function(b){
this.forceMuted=b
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
ig.ua.mobile&&ig.game&&ig.game.resumeGame();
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
}.bind(this,this.voSoundsToLoad[index].name);
this.addSound(this.voSoundsToLoad[index].name,this.voSoundsToLoad[index].path,b)
}
},setupDesktopMusic:function(){
ig.music.add("media/audio/background.*","background")
},setupJukebox:function(){
ig.ua.mobile&&(this.jukebox=new ig.Jukebox,this.pausePosition=
this.jukebox.player.settings.spritemap.music.start)
},forceLoopBGM:function(){
if(!this.forceMuted&&this.bgmPlaying&&this.jukebox&&this.jukebox.player&&this.jukebox.player.settings.spritemap.music&&this.jukebox.player.settings.spritemap.music.loop){
if(0<=this.prevTime)if(this.jukebox.player.getCurrentTime()===this.prevTime){
if(this.silentCounter||(this.silentCounter=0),this.silentCounter++,this.jukebox.player.getCurrentTime()>=this.jukebox.player.settings.spritemap.music.end||this.silentCounter>0.0010*
ig.soundHandler.jukebox.player.settings.timeout*ig.system.fps)this.jukebox.player.pause(),this.jukebox.player.play(this.jukebox.player.settings.spritemap.music.start,!0),this.silentCounter=null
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
}
function isHidden(){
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
ig.main=function(b,c,d,g,j,n,z){
ig.system=new ig.System(b,d,g,j,n||1);
ig.input=new ig.Input;
ig.soundManager=new ig.SoundManager;
ig.music=new ig.Music;
ig.ready=!0;
ig.soundHandler=new ig.SoundHandler;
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
},frame:0,tile:0,loopCount:0,alpha:1,angle:0,init:function(b,c,d,g){
this.sheet=b;
this.pivot={
x:b.width/2,y:b.height/2
};
this.timer=new ig.Timer;
this.frameTime=c;
this.sequence=d;

this.stop=!!g;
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
var g=this.constructor.prototype;
this.pos.x=b;
this.pos.y=c;
this.last.x=b;
this.last.y=c;
this.vel.x=g.vel.x;
this.vel.y=g.vel.y;
this.accel.x=g.accel.x;
this.accel.y=g.accel.y;
this.health=g.health;
this._killed=g._killed;
this.standing=g.standing;
this.type=g.type;
this.checkAgainst=g.checkAgainst;
this.collides=g.collides;
ig.merge(this,d)
},addAnim:function(b,c,d,g){
if(!this.animSheet)throw"No animSheet to add the animation "+
b+" to.";
c=new ig.Animation(this.animSheet,c,d,g);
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
},getNewVelocity:function(b,c,d,g){
return c?(b+c*ig.system.tick).limit(-g,g):d?(c=d*ig.system.tick,0<b-c?b-c:0>b+c?b+c:0):b.limit(-g,g)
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
var g=b.pos.x+b.size.x-c.pos.x;
d?(d.vel.x=-d.vel.x*d.bounciness+(b===d?c:b).vel.x,c=ig.game.collisionMap.trace(d.pos.x,d.pos.y,d==b?-g:g,0,d.size.x,d.size.y),d.pos.x=c.pos.x):(d=(b.vel.x-c.vel.x)/2,b.vel.x=-d,c.vel.x=d,d=ig.game.collisionMap.trace(b.pos.x,b.pos.y,-g/2,0,b.size.x,b.size.y),b.pos.x=Math.floor(d.pos.x),b=ig.game.collisionMap.trace(c.pos.x,c.pos.y,g/2,0,c.size.x,c.size.y),c.pos.x=Math.ceil(b.pos.x))
};

ig.Entity.seperateOnYAxis=function(b,c,d){
var g=b.pos.y+b.size.y-c.pos.y;
if(d){
c=b===d?c:b;
d.vel.y=-d.vel.y*d.bounciness+c.vel.y;
var j=0;
d==b&&Math.abs(d.vel.y-c.vel.y)<d.minBounceVelocity&&(d.standing=!0,j=c.vel.x*ig.system.tick);
b=ig.game.collisionMap.trace(d.pos.x,d.pos.y,j,d==b?-g:g,d.size.x,d.size.y);
d.pos.y=b.pos.y;
d.pos.x=b.pos.x
}else ig.game.gravity&&(c.standing||0<b.vel.y)?(d=ig.game.collisionMap.trace(b.pos.x,b.pos.y,0,-(b.pos.y+b.size.y-c.pos.y),b.size.x,b.size.y),b.pos.y=d.pos.y,0<b.bounciness&&
b.vel.y>b.minBounceVelocity?b.vel.y*=-b.bounciness:(b.standing=!0,b.vel.y=0)):(d=(b.vel.y-c.vel.y)/2,b.vel.y=-d,c.vel.y=d,j=c.vel.x*ig.system.tick,d=ig.game.collisionMap.trace(b.pos.x,b.pos.y,j,-g/2,b.size.x,b.size.y),b.pos.y=d.pos.y,b=ig.game.collisionMap.trace(c.pos.x,c.pos.y,0,g/2,c.size.x,c.size.y),c.pos.y=b.pos.y)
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
var d=Math.floor(b/this.tilesize),g=Math.floor(c/this.tilesize);
return 0<=d&&d<this.width&&0<=g&&g<this.height?this.data[g][d]:0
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
for(var n in this.tiledef)n|0>this.lastSlope&&(this.lastSlope=n|0)
},trace:function(b,c,j,n,z,r){
var x={
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:b,y:c
},tile:{
x:0,y:0
}
},s=Math.ceil(Math.max(Math.abs(j),Math.abs(n))/this.tilesize);
if(1<s)for(var A=j/s,l=n/s,p=0;
p<s&&(A||l)&&!(this._traceStep(x,
b,c,A,l,z,r,j,n,p),b=x.pos.x,c=x.pos.y,x.collision.x&&(j=A=0),x.collision.y&&(n=l=0),x.collision.slope);
p++);
else this._traceStep(x,b,c,j,n,z,r,j,n,0);
return x
},_traceStep:function(b,c,j,n,z,r,x,s,A,l){
b.pos.x+=n;
b.pos.y+=z;
var p=0;
if(n){
var u=0<n?r:0,I=0>n?this.tilesize:0,p=Math.max(Math.floor(j/this.tilesize),0),M=Math.min(Math.ceil((j+x)/this.tilesize),this.height);
n=Math.floor((b.pos.x+u)/this.tilesize);
var L=Math.floor((c+u)/this.tilesize);
if(0<l||n==L||0>L||L>=this.width)L=-1;
if(0<=n&&n<this.width)for(var D=
p;
D<M&&!(-1!=L&&(p=this.data[D][L],1<p&&p<=this.lastSlope&&this._checkTileDef(b,p,c,j,s,A,r,x,L,D)));
D++)if(p=this.data[D][n],1==p||p>this.lastSlope||1<p&&this._checkTileDef(b,p,c,j,s,A,r,x,n,D)){
if(1<p&&p<=this.lastSlope&&b.collision.slope)break;
b.collision.x=!0;
b.tile.x=p;
c=b.pos.x=n*this.tilesize-u+I;
s=0;
break
}
}if(z){
u=0<z?x:0;
z=0>z?this.tilesize:0;
p=Math.max(Math.floor(b.pos.x/this.tilesize),0);
I=Math.min(Math.ceil((b.pos.x+r)/this.tilesize),this.width);
D=Math.floor((b.pos.y+u)/this.tilesize);

M=Math.floor((j+u)/this.tilesize);
if(0<l||D==M||0>M||M>=this.height)M=-1;
if(0<=D&&D<this.height)for(n=p;
n<I&&!(-1!=M&&(p=this.data[M][n],1<p&&p<=this.lastSlope&&this._checkTileDef(b,p,c,j,s,A,r,x,n,M)));
n++)if(p=this.data[D][n],1==p||p>this.lastSlope||1<p&&this._checkTileDef(b,p,c,j,s,A,r,x,n,D)){
if(1<p&&p<=this.lastSlope&&b.collision.slope)break;
b.collision.y=!0;
b.tile.y=p;
b.pos.y=D*this.tilesize-u+z;
break
}
}
},_checkTileDef:function(b,c,j,n,z,r,x,s,A,l){
var p=this.tiledef[c];
if(!p)return!1;
c=(p[2]-
p[0])*this.tilesize;
var u=(p[3]-p[1])*this.tilesize,I=p[4];
x=j+z+(0>u?x:0)-(A+p[0])*this.tilesize;
s=n+r+(0<c?s:0)-(l+p[1])*this.tilesize;
if(0<c*s-u*x){
if(0>z*-u+r*c)return I;
A=Math.sqrt(c*c+u*u);
l=u/A;
A=-c/A;
var M=x*l+s*A,p=l*M,M=A*M;
if(p*p+M*M>=z*z+r*r)return I||0.5>c*(s-r)-u*(x-z);
b.pos.x=j+z-p;
b.pos.y=n+r-M;
b.collision.slope={
x:c,y:u,nx:l,ny:A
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
trace:function(b,c,j,n){
return{
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:b+j,y:c+n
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
var d=Math.ceil(b/this.chunkSize),g=Math.ceil(c/this.chunkSize);
this.preRenderedChunks=[];
for(var j=0;
j<g;
j++){
this.preRenderedChunks[j]=[];
for(var n=0;
n<d;
n++)this.preRenderedChunks[j][n]=this.preRenderChunk(n,j,n==d-1?b-n*this.chunkSize:this.chunkSize,j==g-1?
c-j*this.chunkSize:this.chunkSize)
}
},preRenderChunk:function(b,c,d,g){
var j=d/this.tilesize/ig.system.scale+1,n=g/this.tilesize/ig.system.scale+1,z=b*this.chunkSize/ig.system.scale%this.tilesize,r=c*this.chunkSize/ig.system.scale%this.tilesize;
b=Math.floor(b*this.chunkSize/this.tilesize/ig.system.scale);
c=Math.floor(c*this.chunkSize/this.tilesize/ig.system.scale);
var x=ig.$new("canvas");
x.width=d;
x.height=g;
x.retinaResolutionEnabled=!1;
g=x.getContext("2d");
ig.System.scaleMode(x,g);
d=ig.system.context;

ig.system.context=g;
for(g=0;
g<j;
g++)for(var s=0;
s<n;
s++)if(g+b<this.width&&s+c<this.height){
var A=this.data[s+c][g+b];
A&&this.tiles.drawTile(g*this.tilesize-z,s*this.tilesize-r,A-1,this.tilesize)
}ig.system.context=d;
return x
},draw:function(){
this.tiles.loaded&&this.enabled&&(this.preRender?this.drawPreRendered():this.drawTiled())
},drawPreRendered:function(){
this.preRenderedChunks||this.preRenderMapToChunks();
var b=ig.system.getDrawPos(this.scroll.x),c=ig.system.getDrawPos(this.scroll.y);
if(this.repeat)var d=
this.width*this.tilesize*ig.system.scale,b=(b%d+d)%d,d=this.height*this.tilesize*ig.system.scale,c=(c%d+d)%d;
var d=Math.max(Math.floor(b/this.chunkSize),0),g=Math.max(Math.floor(c/this.chunkSize),0),j=Math.ceil((b+ig.system.realWidth)/this.chunkSize),n=Math.ceil((c+ig.system.realHeight)/this.chunkSize),z=this.preRenderedChunks[0].length,r=this.preRenderedChunks.length;
this.repeat||(j=Math.min(j,z),n=Math.min(n,r));
for(var x=0;
g<n;
g++){
for(var s=0,A=d;
A<j;
A++){
var l=this.preRenderedChunks[g%r][A%z],
p=-b+A*this.chunkSize-s,u=-c+g*this.chunkSize-x;
ig.system.context.drawImage(l,p,u);
ig.Image.drawCount++;
this.debugChunks&&(ig.system.context.strokeStyle="#f0f",ig.system.context.strokeRect(p,u,this.chunkSize,this.chunkSize));
this.repeat&&l.width<this.chunkSize&&p+l.width<ig.system.realWidth&&(s+=this.chunkSize-l.width,j++)
}this.repeat&&l.height<this.chunkSize&&u+l.height<ig.system.realHeight&&(x+=this.chunkSize-l.height,n++)
}
},drawTiled:function(){
for(var b=0,c=null,d=(this.scroll.x/this.tilesize).toInt(),
g=(this.scroll.y/this.tilesize).toInt(),j=this.scroll.x%this.tilesize,n=this.scroll.y%this.tilesize,z=-j-this.tilesize,j=ig.system.width+this.tilesize-j,r=ig.system.height+this.tilesize-n,x=-1,n=-n-this.tilesize;
n<r;
x++,n+=this.tilesize){
var s=x+g;
if(s>=this.height||0>s){
if(!this.repeat)continue;
s=(s%this.height+this.height)%this.height
}for(var A=-1,l=z;
l<j;
A++,l+=this.tilesize){
b=A+d;
if(b>=this.width||0>b){
if(!this.repeat)continue;
b=(b%this.width+this.width)%this.width
}if(b=this.data[s][b])(c=this.anims[b-
1])?c.draw(l,n):this.tiles.drawTile(l,n,b-1,this.tilesize)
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
var g=new ig.BackgroundMap(d.tilesize,d.data,d.tilesetName);
g.anims=this.backgroundAnims[d.tilesetName]||
{

};
g.repeat=d.repeat;
g.distance=d.distance;
g.foreground=!!d.foreground;
g.preRender=!!d.preRender;
g.name=d.name;
this.backgroundMaps.push(g)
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
var g=this.entities[d];
g instanceof b&&!g._killed&&c.push(g)
}return c
},spawnEntity:function(b,c,d,g){
var j="string"===typeof b?ig.global[b]:b;
if(!j)throw"Can't spawn entity of type "+b;
b=new j(c,d,g||{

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
if(!(d.type==ig.Entity.TYPE.NONE&&d.checkAgainst==ig.Entity.TYPE.NONE&&d.collides==ig.Entity.COLLIDES.NEVER))for(var g=
{

},j=Math.floor(d.pos.y/this.cellSize),n=Math.floor((d.pos.x+d.size.x)/this.cellSize)+1,z=Math.floor((d.pos.y+d.size.y)/this.cellSize)+1,r=Math.floor(d.pos.x/this.cellSize);
r<n;
r++)for(var x=j;
x<z;
x++)if(b[r])if(b[r][x]){
for(var s=b[r][x],A=0;
A<s.length;
A++)d.touches(s[A])&&!g[s[A].id]&&(g[s[A].id]=!0,ig.Entity.checkPair(d,s[A]));
s.push(d)
}else b[r][x]=[d];
else b[r]={

},b[r][x]=[d]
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
var g=b.options[d];
c.addOption(new ig.DebugOption(g.name,g.object,g.property))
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
g=!1;
for(d=1;
d<this.panelMenu.childNodes.length;
d++){
var j=this.panelMenu.childNodes[d];
if(j.textContent>c.label){
this.panelMenu.insertBefore(b,
j);
g=!0;
break
}
}g||this.panelMenu.appendChild(b)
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
},_debugDrawLine:function(b,c,d,g,j){
ig.system.context.strokeStyle=b;
ig.system.context.lineWidth=1;
ig.system.context.beginPath();
ig.system.context.moveTo(ig.system.getDrawPos(c-ig.game.screen.x),ig.system.getDrawPos(d-ig.game.screen.y));
ig.system.context.lineTo(ig.system.getDrawPos(g-ig.game.screen.x),ig.system.getDrawPos(j-ig.game.screen.y));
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
var c=this.maps[b],d=new ig.DebugPanel(b,"Layer "+b),g=new ig.$new("strong");
g.textContent=b+": "+c.tiles.path;
d.container.appendChild(g);
d.addOption(new ig.DebugOption("Enabled",c,"enabled"));
d.addOption(new ig.DebugOption("Pre Rendered",c,"preRender"));
d.addOption(new ig.DebugOption("Show Chunks",c,"debugChunks"));
this.generateMiniMap(d,c,b);
this.addPanel(d)
}
}
},generateMiniMap:function(b,c,d){
var g=ig.system.scale,j=ig.$new("canvas"),
n=j.getContext("2d"),z=c.tiles.width*g,r=c.tiles.height*g,x=z/c.tilesize,s=r/c.tilesize;
j.width=x;
j.height=s;
n.drawImage(c.tiles.data,0,0,z,r,0,0,x,s);
n=ig.$new("canvas");
n.width=c.width*g;
n.height=c.height*g;
s=n.getContext("2d");
ig.game.clearColor&&(s.fillStyle=ig.game.clearColor,s.fillRect(0,0,z,r));
for(r=z=0;
r<c.width;
r++)for(var A=0;
A<c.height;
A++)(z=c.data[A][r])&&s.drawImage(j,Math.floor((z-1)*g%x),Math.floor((z-1)*g/x)*g,g,g,r*g,A*g,g,g);
j=ig.$new("div");
j.className="ig_debug_map_container";

j.style.width=c.width*g+"px";
j.style.height=c.height*g+"px";
x=ig.$new("div");
x.className="ig_debug_map_screen";
x.style.width=ig.system.width/c.tilesize*g-2+"px";
x.style.height=ig.system.height/c.tilesize*g-2+"px";
this.mapScreens[d]=x;
j.appendChild(n);
j.appendChild(x);
b.container.appendChild(j)
},afterRun:function(){
for(var b=ig.system.scale,c=0;
c<this.maps.length;
c++){
var d=this.maps[c],g=this.mapScreens[c];
if(d&&g){
var j=d.scroll.x/d.tilesize,n=d.scroll.y/d.tilesize;
d.repeat&&(j%=d.width,n%=d.height);

g.style.left=j*b+"px";
g.style.top=n*b+"px"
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
var g=ig.$new("span");
g.className="ig_debug_legend_color";
g.style.backgroundColor=d;
var j=ig.$new("span");
j.className="ig_debug_legend_number";
j.appendChild(document.createTextNode("0"));
var n=ig.$new("span");
n.className="ig_debug_legend";
n.appendChild(g);
n.appendChild(document.createTextNode(c+" ("));
n.appendChild(j);
n.appendChild(document.createTextNode("ms)"));
this.container.appendChild(n);
this.clocks[b]={
description:c,color:d,current:0,start:Date.now(),avg:0,html:j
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
var g=this.clocks[d];
g.html.textContent=g.avg.toFixed(2);
if(g.color&&0<g.current){
this.ctx.fillStyle=g.color;
var j=g.current*this.msHeight,c=c-j;
this.ctx.fillRect(b,c,1,j);
g.current=0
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

ig.module("plugins.splash-loader").requires("impact.loader","impact.animation").defines(function(){
ig.SplashLoader=ig.Loader.extend({
splashDesktop:new ig.Image("media/graphics/splash/desktop/cover.jpg"),splashMobile:new ig.Image("media/graphics/splash/mobile/cover.jpg"),loadingFrame:new ig.Image("media/graphics/game/buttons/button-sign.png"),loadingBar:new ig.Image("media/graphics/game/loading-bar.png"),init:function(b,c){
this.parent(b,c);
ig.ua.mobile&&_SETTINGS.Ad.Mobile.Preroll.Enabled&&MobileAdInGamePreroll.Initialize()
},
end:function(){
this.parent();
var b=0<=document.URL.indexOf("localhost")?500:3E3;
window.setTimeout("ig.system.setGame(MyGame)",b)
},setupCustomAnimation:function(){
this.customAnim=new ig.Animation(this.customAnim,0.05,[0,1,2,3,4,5]);
this.customAnim.currentFrame=0;
ig.loadingScreen=this;
ig.loadingScreen.animationTimer=window.setInterval("ig.loadingScreen.animate()",100)
},animate:function(){
this.customAnim.currentFrame<this.customAnim.sequence.length?this.customAnim.currentFrame++:this.customAnim.currentFrame=
0;
this.customAnim.gotoFrame(this.customAnim.currentFrame)
},draw:function(){
this.parent;
this._drawStatus+=(this.status-this._drawStatus)/5;
var b=ig.system.context;
this.splashDesktop.draw(0,0);
b.drawImage(this.loadingFrame.data,145,280,350,66);
0>=this._drawStatus&&(this._drawStatus=0.01);
b.drawImage(this.loadingBar.data,0,0,350*this._drawStatus,66,145,280,350*this._drawStatus,66);
b.font="30px myriadpro";
b.fillStyle="#000000";
b.textAlign="center";
b.fillStyle="#ffffff";
b.textAlign="center";
b.fillText(_STRINGS.Splash.Loading,
320,320)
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
ig.Tween=function(b,c,d,g){
var j={

},n={

},z={

},r=0,x=!1,s=!1,A=!1;
this.duration=d;
this.paused=
this.complete=!1;
this.easing=ig.Tween.Easing.Linear.EaseNone;
this.onComplete=!1;
this.loop=this.delay=0;
this.loopCount=-1;
ig.merge(this,g);
this.loopNum=this.loopCount;
this.chain=function(b){
A=b
};
this.initEnd=function(b,c,d){
if("object"!==typeof c[b])d[b]=c[b];
else for(subprop in c[b])d[b]||(d[b]={

}),this.initEnd(subprop,c[b],d[b])
};
this.initStart=function(b,c,d,g){
if("object"!==typeof d[b])"undefined"!==typeof c[b]&&(g[b]=d[b]);
else for(subprop in d[b])g[b]||(g[b]={

}),"undefined"!==typeof c[b]&&this.initStart(subprop,
c[b],d[b],g[b])
};
this.start=function(){
this.paused=this.complete=!1;
this.loopNum=this.loopCount;
r=0;
-1==b.tweens.indexOf(this)&&b.tweens.push(this);
s=!0;
x=new ig.Timer;
for(var d in c)this.initEnd(d,c,n);
for(d in n)this.initStart(d,n,b,j),this.initDelta(d,z,b,n)
};
this.initDelta=function(b,c,d,g){
if("object"!==typeof g[b])c[b]=g[b]-d[b];
else for(subprop in g[b])c[b]||(c[b]={

}),this.initDelta(subprop,c[b],d[b],g[b])
};
this.propUpdate=function(b,c,d,g,j){
if("object"!==typeof d[b])c[b]="undefined"!=typeof d[b]?
d[b]+g[b]*j:c[b];
else for(subprop in d[b])this.propUpdate(subprop,c[b],d[b],g[b],j)
};
this.propSet=function(b,c,d){
if("object"!==typeof c[b])d[b]=c[b];
else for(subprop in c[b])d[b]||(d[b]={

}),this.propSet(subprop,c[b],d[b])
};
this.update=function(){
if(!s)return!1;
if(this.delay){
if(x.delta()<this.delay)return;
this.delay=0;
x.reset()
}if(this.paused||this.complete)return!1;
var c=(x.delta()+r)/this.duration,c=1<c?1:c,d=this.easing(c);
for(property in z)this.propUpdate(property,b,j,z,d);
if(1<=c){
if(0==this.loopNum||
!this.loop){
this.complete=!0;
if(this.onComplete)this.onComplete();
A&&A.start();
return!1
}if(this.loop==ig.Tween.Loop.Revert){
for(property in j)this.propSet(property,j,b);
r=0;
x.reset();
-1!=this.loopNum&&this.loopNum--
}else if(this.loop==ig.Tween.Loop.Reverse){
c={

};
d={

};
ig.merge(c,n);
ig.merge(d,j);
ig.merge(j,c);
ig.merge(n,d);
for(property in n)this.initDelta(property,z,b,n);
r=0;
x.reset();
-1!=this.loopNum&&this.loopNum--
}
}
};
this.pause=function(){
this.paused=!0;
r+=x.delta()
};
this.resume=function(){
this.paused=
!1;
x.reset()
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
var c,d=0.1,g=0.4;
if(0==b)return 0;
if(1==b)return 1;
g||(g=0.3);
!d||1>d?(d=1,c=g/4):c=g/(2*Math.PI)*Math.asin(1/d);
return-(d*Math.pow(2,10*(b-=1))*Math.sin(2*(b-c)*Math.PI/g))
};
ig.Tween.Easing.Elastic.EaseOut=function(b){
var c,d=0.1,g=0.4;
if(0==b)return 0;
if(1==b)return 1;
g||(g=0.3);
!d||1>d?(d=1,c=g/4):c=g/(2*Math.PI)*Math.asin(1/d);
return d*Math.pow(2,-10*b)*Math.sin(2*(b-c)*Math.PI/g)+1
};
ig.Tween.Easing.Elastic.EaseInOut=function(b){
var c,d=0.1,g=0.4;
if(0==b)return 0;
if(1==b)return 1;

g||(g=0.3);
!d||1>d?(d=1,c=g/4):c=g/(2*Math.PI)*Math.asin(1/d);
return 1>(b*=2)?-0.5*d*Math.pow(2,10*(b-=1))*Math.sin(2*(b-c)*Math.PI/g):0.5*d*Math.pow(2,-10*(b-=1))*Math.sin(2*(b-c)*Math.PI/g)+1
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
resources:["media/audio/background.mp3","media/audio/background.ogg"],autoplay:!1,spritemap:{
music:{
start:0,end:11.706,loop:!0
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
b.rotate(this.angle);
b.scale(this._scale.x,this._scale.y);
null!=this.currentAnim&&this.currentAnim.draw(0,0);
b.restore()
},setScale:function(b,c,d){
var g=this.size.x,j=this.size.y;
null==d&&(d=0);
this.scale.x=b||this.scale.x;
this.scale.y=c||this.scale.y;
this._scale.x=this.scale.x/ig.system.scale;
this._scale.y=this.scale.y/ig.system.scale;
this.offset.x=this._offset.x*this._scale.x;
this.offset.y=this._offset.y*this._scale.y-d;
this.size.x=this._size.x*this._scale.x;
this.size.y=
this._size.y*this._scale.y;
this.pos.x+=(g-this.size.x)/2;
this.pos.y+=(j-this.size.y)/2-d
},rotate:function(){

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
},createClickableOutboundLayer:function(b,c,d,g){
var j=ig.$new("div");
j.id=b;
document.body.appendChild(j);
$("#"+j.id).css("float","left");
$("#"+j.id).css("position","absolute");
if(ig.ua.mobile){
var n=window.innerHeight/mobileHeight,z=window.innerWidth/
mobileWidth;
$("#"+j.id).css("left",this.pos.x*z);
$("#"+j.id).css("top",this.pos.y*n);
$("#"+j.id).css("width",this.size.x*z);
$("#"+j.id).css("height",this.size.y*n)
}else n=w/2-destW/2,z=h/2-destH/2,console.log(n,z),$("#"+j.id).css("left",n+this.pos.x*multiplier),$("#"+j.id).css("top",z+this.pos.y*multiplier),$("#"+j.id).css("width",this.size.x*multiplier),$("#"+j.id).css("height",this.size.y*multiplier);
g?$("#"+j.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
height:100%' src='"+
d+"'></a>"):$("#"+j.id).html("<a href='"+c+"'><img style='width:100%;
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
}catch(g){
console.log(g)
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
},createClickableOutboundLayer:function(b,c,d,g){
var j=ig.$new("div");
j.id=b;
document.body.appendChild(j);
$("#"+j.id).css("float","left");
$("#"+j.id).css("position","absolute");
if(ig.ua.mobile){
var n=window.innerHeight/mobileHeight,z=window.innerWidth/
mobileWidth;
$("#"+j.id).css("left",this.pos.x*z);
$("#"+j.id).css("top",this.pos.y*n);
$("#"+j.id).css("width",this.size.x*z);
$("#"+j.id).css("height",this.size.y*n)
}else n=w/2-destW/2,z=h/2-destH/2,console.log(n,z),$("#"+j.id).css("left",n+this.pos.x*multiplier),$("#"+j.id).css("top",z+this.pos.y*multiplier),$("#"+j.id).css("width",this.size.x*multiplier),$("#"+j.id).css("height",this.size.y*multiplier);
g?$("#"+j.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
height:100%' src='"+
d+"'></a>"):$("#"+j.id).html("<a href='"+c+"'><img style='width:100%;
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
gravityFactor:0,logo:new ig.AnimationSheet("media/graphics/game/buttons/button-more-games.png",139,111),moreGamesImg:new ig.Image("media/graphics/game/buttons/button-more-games.png"),size:{
x:139,y:65
},zIndex:1011,imagePos:300,init:function(b,c,d){
this.parent(b,c,d);
"undefined"==typeof wm&&(_SETTINGS.MoreGames.Enabled?(d.div_layer_name?(console.log("settings found ... using that div layer name"),
b=d.div_layer_name):b="more-games",console.log("div_layer_name:",b),this.checkClickableLayer(b,_SETTINGS.MoreGames.Link,_SETTINGS.MoreGames.NewWindow)):this.kill())
},update:function(){
!ig.game.inOption&&!ig.game.inLevelSelect?(ig.game.showOverlay(["more-games"]),this.imagePos-=8,0>=this.imagePos&&(this.imagePos=0)):(this.imagePos+=8,300<=this.imagePos&&(this.imagePos=300),ig.game.hideOverlay(["more-games"]))
},draw:function(){
this.parent();
var b=ig.system.context;
b.drawImage(this.moreGamesImg.data,
this.pos.x,this.pos.y+this.imagePos);
b.font="17px myriadpro";
b.fillStyle="#1f85c8";
b.textAlign="center";
b.fillText("MORE GAMES",this.pos.x+this.size.x/2,this.pos.y+40+this.imagePos)
},doesClickableLayerExist:function(b){
for(k in dynamicClickableEntityDivs)if(k==b)return console.log("clickable layer already exists ..."),!0;
console.log("doesnt exist yet ...");
return!1
},checkClickableLayer:function(b,c,d){
"undefined"==typeof wm&&(this.doesClickableLayerExist(b)?(ig.game.showOverlay([b]),$("#"+b).find("[href]").attr("href",
c)):this.createClickableOutboundLayer(b,c,"media/graphics/misc/invisible.png",d))
},createClickableOutboundLayer:function(b,c,d,g){
var j=ig.$new("div");
j.id=b;
document.body.appendChild(j);
$("#"+j.id).css("float","left");
$("#"+j.id).css("position","absolute");
if(ig.ua.mobile){
var n=window.innerHeight/mobileHeight,z=window.innerWidth/mobileWidth;
$("#"+j.id).css("left",this.pos.x*z);
$("#"+j.id).css("top",this.pos.y*n);
$("#"+j.id).css("width",this.size.x*z);
$("#"+j.id).css("height",this.size.y*n)
}else n=
document.getElementById("game").offsetLeft,z=document.getElementById("game").offsetTop,$("#"+j.id).css("left",n+this.pos.x*multiplier),$("#"+j.id).css("top",z+this.pos.y*multiplier),$("#"+j.id).css("width",this.size.x*multiplier),$("#"+j.id).css("height",this.size.y*multiplier);
g?$("#"+j.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>"):$("#"+j.id).html("<a href='"+c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>");
dynamicClickableEntityDivs[b]=
{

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
for(var g=0,j=1;
48>=j;
j+=1)b.lineTo(0+800*Math.cos(2*j*Math.PI/48),0+800*Math.sin(2*j*Math.PI/48)),g++,2==g&&(g=0,b.lineTo(0,0));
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
if(this.initTimer=new ig.Timer(0.1),ig.game.storage.initUnset("sfxOn-robotsVsAliens",!0),ig.game.sfxOn=
ig.game.storage.get("sfxOn-robotsVsAliens"),ig.game.sfxOn)try{
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.kittyopeningSound)
}catch(b){
console.log(b)
}
}else ig.game.director.nextLevel(),ig.system.context.globalAlpha=1,this.kill()
},update:function(){
this.parent();
this.updateKittyOpening()
},draw:function(){
this.parent();
ig.global.wm||(this.nextLevelTimer&&0>this.nextLevelTimer.delta()&&(ig.system.context.globalAlpha=-this.nextLevelTimer.delta()),this.drawKittyOpening())
},updateKittyOpening:function(){
this.initTimer&&
0<this.initTimer.delta()&&(this.initTimer=null,this.kittyTimer=new ig.Timer(0.15));
this.kittyTimer&&0<this.kittyTimer.delta()&&(7>this.kittyAnim?(this.kittyAnim++,this.kittyTimer.reset()):(this.kittyTimer=null,this.nextLevelTimer=new ig.Timer(2)));
this.nextLevelTimer&&0<this.nextLevelTimer.delta()&&(this.nextLevelTimer=null,ig.game.director.nextLevel(),ig.system.context.globalAlpha=1)
},drawKittyOpening:function(){
var b=ig.system.context.createLinearGradient(0,0,0,ig.system.height);
b.addColorStop(0,
"#ffed94");
b.addColorStop(1,"#ffcd85");
ig.system.context.fillStyle=b;
ig.system.context.fillRect(0,0,ig.system.width,ig.system.height);
0<=this.kittyAnim&&(this.kittyImage.drawTile(ig.system.width/2-this.kittyImage.width/8,ig.system.height/2-this.kittyImage.height/4,this.kittyAnim,218,325),this.kittyTitleImage.drawTile(ig.system.width/2-this.kittyTitleImage.width/2,ig.system.height/2+this.kittyImage.height/4+10,this.kittyAnim,380,37));
ig.system.context.globalAlpha=1
}
})
});
ig.baked=!0;

ig.module("game.entities.pointer").requires("impact.entity").defines(function(){
EntityPointer=ig.Entity.extend({
type:ig.Entity.TYPE.A,checkAgainst:ig.Entity.TYPE.B,isClicking:!1,isHovering:!1,firstClick:!1,isReleased:!1,hoveringItem:null,objectArray:[],ignorePause:!0,zIndex:20110,check:function(b){
this.objectArray.push(b)
},clickObject:function(b){
this.isClicking&&!this.firstClick&&"function"==typeof b.clicked&&(b.clicked(),this.firstClick=!0);
this.firstClick&&!this.isReleased&&"function"==typeof b.clicking&&
b.clicking();
this.firstClick&&this.isReleased&&"function"==typeof b.released&&(b.released(),this.firstClick=!1)
},init:function(b,c,d){
this.parent(b,c,d)
},update:function(){
if(ig.ua.mobile){
var b=window.innerHeight/mobileHeight;
this.pos.x=ig.input.mouse.x/(window.innerWidth/mobileWidth)-this.size.x/2+ig.game.screen.x;
this.pos.y=ig.input.mouse.y/b-this.size.y/2
}else this.pos.x=ig.input.mouse.x-this.size.x/2+ig.game.screen.x,this.pos.y=ig.input.mouse.y-this.size.y/2;
var b=null,c=-1;
for(a=this.objectArray.length-
1;
-1<a;
a--)this.objectArray[a].zIndex>c&&(c=this.objectArray[a].zIndex,b=this.objectArray[a]);
null!=b?("close"==b.name&&console.log(b),null!=this.hoveringItem&&"function"==typeof this.hoveringItem.idle&&this.hoveringItem!=b&&this.hoveringItem.idle(),this.hoveringItem=b,this.clickObject(b),this.objectArray=[]):null!=this.hoveringItem&&"function"==typeof this.hoveringItem.idle&&(this.hoveringItem.idle(),this.hoveringItem=null);
this.isClicking=ig.input.pressed("click");
this.isReleased=ig.input.released("click")
}
})
});

ig.baked=!0;
ig.module("game.entities.pointer-selector").requires("game.entities.pointer").defines(function(){
EntityPointerSelector=EntityPointer.extend({
zIndex:21100,_wmDrawBox:!0,_wmBoxColor:"rgba(0, 0, 255, 0.7)",size:{
x:20,y:20
},ignorePause:!0,init:function(b,c,d){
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
},createClickableOutboundLayer:function(b,c,d,g){
var j=ig.$new("div");
j.id=b;
document.body.appendChild(j);
$("#"+j.id).css("float","left");
$("#"+j.id).css("width",this.size.x*multiplier);
$("#"+j.id).css("height",this.size.y*multiplier);
$("#"+j.id).css("position","absolute");
var n=w/2-destW/2,z=h/
2-destH/2;
w==mobileWidth?($("#"+j.id).css("left",this.pos.x),$("#"+j.id).css("top",this.pos.y)):($("#"+j.id).css("left",n+this.pos.x*multiplier),$("#"+j.id).css("top",z+this.pos.y*multiplier));
g?$("#"+j.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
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

ig.module("game.entities.menu-button-options").requires("impact.entity").defines(function(){
EntityMenuButtonOptions=ig.Entity.extend({
size:{
x:160,y:130
},zIndex:1010,type:ig.Entity.TYPE.B,boxImg:new ig.Image("media/graphics/game/settings-box.png"),tweenOnce:!0,wordPosX:0,wordPosY:-300,wordPosY2:150,wordAlpha:0,isHovering:!1,init:function(b,c,d){
this.parent(b,c,d);
this.tween({
pos:{
x:350
}
},0.5,{
easing:ig.Tween.Easing.Cubic.EaseOut
}).start()
},update:function(){
this.parent();
ig.game.inOption?this.tweenOnce&&
(this.tween({
pos:{
x:-30
}
},0.5,{
onComplete:function(){
ig.game.spawnEntity(EntityButtonSign,145,-200,{
tweenTo:150,buttonID:"music"
});
ig.game.spawnEntity(EntityButtonSign,145,-200,{
tweenTo:250,buttonID:"sfx"
});
this.tween({
wordPosY:0
},0.5,{
easing:ig.Tween.Easing.Cubic.EaseOut
}).start();
ig.game.spawnEntity(EntityMenuButtonHome,500,800)
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseInOut
}).start(),this.tweenOnce=!1):!ig.game.inOption&&!ig.game.inLevelSelect&&!this.tweenOnce&&(this.tween({
pos:{
x:350
}
},0.5,
{
easing:ig.Tween.Easing.Cubic.EaseInOut
}).start(),this.tween({
wordPosX:700
},0.5,{
onComplete:function(){
this.wordPosX=0;
this.wordPosY=-300
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseIn
}).start(),this.tweenOnce=!0);
ig.game.inLevelSelect?this.tweenOnce&&(this.tween({
pos:{
x:900
}
},0.5,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Cubic.EaseInOut
}).start(),ig.game.spawnEntity(EntityMenuButtonHome,500,800),this.tweenOnce=!1):!ig.game.inLevelSelect&&!ig.game.inOption&&!this.tweenOnce&&(this.tween({
pos:{
x:350
}
},
0.5,{
easing:ig.Tween.Easing.Cubic.EaseInOut
}).start(),this.tween({
wordPosX:700
},0.5,{
onComplete:function(){
this.wordPosX=0;
this.wordPosY=-300
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseIn
}).start(),this.tweenOnce=!0)
},draw:function(){
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0];
var b=ig.system.context;
b.drawImage(this.boxImg.data,this.pos.x-65,this.pos.y-20);
b.font="40px myriadpro";
b.textAlign="center";
b.fillStyle="#000000";
b.globalAlpha=this.wordAlpha;
b.fillStyle="#ffffff";
b.fillText(_STRINGS.Game.settings,
this.pos.x+this.size.x/2,this.pos.y+this.wordPosY2);
b.globalAlpha=1;
null!=this.pointer&&this.pointer.hoveringItem==this&&!this.pointer.firstClick&&(this.isHovering=!0);
this.isHovering&&!ig.game.inOption?this.tween({
wordPosY2:175,wordAlpha:1
},0.5,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Cubic.EaseOut
}).start():this.tween({
wordPosY2:150,wordAlpha:0
},0.5,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Cubic.EaseOut
}).start();
b.font="80px myriadpro";
b.textAlign="center";
b.fillStyle=
"#000000";
b.fillStyle="#ffffff";
b.fillText(_STRINGS.Game.settings,320+this.wordPosX,80+this.wordPosY);
this.parent()
},clicked:function(){

},released:function(){
ig.game.inOption||(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button),ig.game.inOption=!0)
},idle:function(){
this.tween({
wordPosY2:150,wordAlpha:0
},0.5,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Cubic.EaseOut
}).start();
this.isHovering=!1
}
})
});
ig.baked=!0;

ig.module("game.entities.button.menu-button-play").requires("impact.entity").defines(function(){
EntityMenuButtonPlay=ig.Entity.extend({
size:{
x:99,y:100
},zIndex:1010,type:ig.Entity.TYPE.B,playImg:new ig.Image("media/graphics/game/buttons/menu-button-play.png"),tweenOnce:!0,isHovering:!1,wordAlpha:0,wordPosY:20,init:function(b,c,d){
this.parent(b,c,d);
this.tween({
pos:{
x:30,y:290
}
},0.5,{
easing:ig.Tween.Easing.Cubic.EaseOut
}).start()
},update:function(){
this.parent();
ig.game.inOption?this.tweenOnce&&(this.tween({
pos:{
y:800
}
},
0.5,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Cubic.EaseInOut
}).start(),this.tweenOnce=!1):!ig.game.inOption&&!ig.game.inLevelSelect&&!this.tweenOnce&&(this.tween({
pos:{
x:30,y:290
}
},0.5,{
easing:ig.Tween.Easing.Cubic.EaseOut
}).start(),this.tweenOnce=!0);
ig.game.inLevelSelect?this.tweenOnce&&(this.tween({
pos:{
y:800
}
},0.5,{
onComplete:function(){
ig.game.spawnEntity(EntityMenuLevelSelect,71.5,-500)
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseInOut
}).start(),this.tweenOnce=!1):!ig.game.inLevelSelect&&
!ig.game.inOption&&!this.tweenOnce&&(this.tween({
pos:{
x:30,y:290
}
},0.5,{
easing:ig.Tween.Easing.Cubic.EaseOut
}).start(),this.tweenOnce=!0)
},draw:function(){
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0];
var b=ig.system.context;
b.drawImage(this.playImg.data,this.pos.x,this.pos.y);
b.font="40px myriadpro";
b.textAlign="center";
b.fillStyle="#000000";
b.globalAlpha=this.wordAlpha;
b.fillStyle="#ffffff";
b.fillText(_STRINGS.Game.playbutton,this.pos.x+this.size.x/2,this.pos.y+this.wordPosY);
b.globalAlpha=
1;
null!=this.pointer&&this.pointer.hoveringItem==this&&!this.pointer.firstClick&&(this.isHovering=!0);
this.isHovering?this.tween({
wordPosY:-20,wordAlpha:1
},0.5,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Cubic.EaseOut
}).start():this.tween({
wordPosY:20,wordAlpha:0
},0.5,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Cubic.EaseOut
}).start();
this.parent()
},clicked:function(){

},released:function(){
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button);
ig.game.firstRun&&(ig.game.levelCount=
0,ig.game.director.jumpTo(LevelTestLevel));
ig.game.inLevelSelect||(ig.game.inLevelSelect=!0)
},idle:function(){
this.tween({
wordPosY:20,wordAlpha:0
},0.5,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Cubic.EaseOut
}).start();
this.isHovering=!1
}
})
});
ig.baked=!0;

ig.module("game.entities.button.menu-button-home").requires("impact.entity").defines(function(){
EntityMenuButtonHome=ig.Entity.extend({
size:{
x:96,y:96
},zIndex:10010,type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/game/buttons/button-home.png",96,117),callOnce:!0,init:function(b,c,d){
this.parent(b,c,d);
this.tween({
pos:{
y:370
}
},0.5,{
easing:ig.Tween.Easing.Cubic.EaseOut
}).start();
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle
},update:function(){
this.parent()
},draw:function(){
this.parent()
},
clicked:function(){

},released:function(){
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button);
ig.game.levelSelected&&(ig.game.inOption&&(this.tween({
pos:{
y:700
}
},0.5,{
onComplete:function(){
this.kill()
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseIn
}).start(),ig.game.inOption=!1),ig.game.inLevelSelect&&(this.tween({
pos:{
y:700
}
},0.5,{
onComplete:function(){
this.kill()
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseIn
}).start(),ig.game.inLevelSelect=!1))
}
})
});
ig.baked=!0;

ig.module("game.entities.menu-level-select").requires("impact.entity").defines(function(){
EntityMenuLevelSelect=ig.Entity.extend({
size:{
x:497,y:324
},zIndex:10005,type:ig.Entity.TYPE.B,boardImg:new ig.Image("media/graphics/game/board.png"),tweenOnce:!0,wordPosX:0,wordPosY:-300,init:function(b,c,d){
this.parent(b,c,d);
ig.game.levelSelected=!0;
this.tween({
pos:{
y:100
}
},0.5,{
easing:ig.Tween.Easing.Cubic.EaseOut
}).start();
this.tween({
wordPosY:0
},0.5,{
easing:ig.Tween.Easing.Cubic.EaseOut
}).start();
ig.game.spawnEntity(EntityMenuLevelButton,
this.pos.x+50,this.pos.y+20,{
unlocked:ig.game.levelUnlocked[0],levelCount:1,rowPosY:10,blueSpawn:10,greenSpawn:0,orangeSpawn:0,pinkSpawn:0,purpleSpawn:0,mediumDifficultyTimer:2E3,hardDifficultyTimer:5E3,easySpawnFrequency:0.1,mediumSpawnFrequency:0.2,hardSpawnFrequency:0.2
});
ig.game.spawnEntity(EntityMenuLevelButton,this.pos.x+50+80,this.pos.y+20,{
unlocked:ig.game.levelUnlocked[1],levelCount:2,rowPosY:10,blueSpawn:20,greenSpawn:2,orangeSpawn:0,pinkSpawn:0,purpleSpawn:0,mediumDifficultyTimer:3E3,hardDifficultyTimer:6E3,
easySpawnFrequency:0.1,mediumSpawnFrequency:0.15,hardSpawnFrequency:0.2
});
ig.game.spawnEntity(EntityMenuLevelButton,this.pos.x+50+160,this.pos.y+20,{
unlocked:ig.game.levelUnlocked[2],levelCount:3,rowPosY:10,blueSpawn:25,greenSpawn:2,orangeSpawn:10,pinkSpawn:0,purpleSpawn:0,mediumDifficultyTimer:2E3,hardDifficultyTimer:5E3,easySpawnFrequency:0.1,mediumSpawnFrequency:0.2,hardSpawnFrequency:0.3
});
ig.game.spawnEntity(EntityMenuLevelButton,this.pos.x+50+240,this.pos.y+20,{
unlocked:ig.game.levelUnlocked[3],
levelCount:4,rowPosY:10,blueSpawn:15,greenSpawn:4,orangeSpawn:5,pinkSpawn:1,purpleSpawn:0,mediumDifficultyTimer:2E3,hardDifficultyTimer:5E3,easySpawnFrequency:0.1,mediumSpawnFrequency:0.2,hardSpawnFrequency:0.4
});
ig.game.spawnEntity(EntityMenuLevelButton,this.pos.x+50+320,this.pos.y+20,{
unlocked:ig.game.levelUnlocked[4],levelCount:5,rowPosY:10,blueSpawn:0,greenSpawn:0,orangeSpawn:0,pinkSpawn:100,purpleSpawn:0,mediumDifficultyTimer:4E3,hardDifficultyTimer:7E3,easySpawnFrequency:0.1,mediumSpawnFrequency:0.2,
hardSpawnFrequency:0.45
});
ig.game.spawnEntity(EntityMenuLevelButton,this.pos.x+50,this.pos.y+20,{
unlocked:ig.game.levelUnlocked[5],levelCount:6,rowPosY:90,blueSpawn:0,greenSpawn:0,orangeSpawn:0,pinkSpawn:0,purpleSpawn:0,mediumDifficultyTimer:0,hardDifficultyTimer:0,easySpawnFrequency:0,mediumSpawnFrequency:0,hardSpawnFrequency:0
});
ig.game.spawnEntity(EntityMenuLevelButton,this.pos.x+50+80,this.pos.y+20,{
unlocked:ig.game.levelUnlocked[6],levelCount:7,rowPosY:90,blueSpawn:0,greenSpawn:0,orangeSpawn:0,
pinkSpawn:0,purpleSpawn:0,mediumDifficultyTimer:0,hardDifficultyTimer:0,easySpawnFrequency:0,mediumSpawnFrequency:0,hardSpawnFrequency:0
});
ig.game.spawnEntity(EntityMenuLevelButton,this.pos.x+50+160,this.pos.y+20,{
unlocked:ig.game.levelUnlocked[7],levelCount:8,rowPosY:90,blueSpawn:0,greenSpawn:0,orangeSpawn:0,pinkSpawn:0,purpleSpawn:0,mediumDifficultyTimer:0,hardDifficultyTimer:0,easySpawnFrequency:0,mediumSpawnFrequency:0,hardSpawnFrequency:0
});
ig.game.spawnEntity(EntityMenuLevelButton,this.pos.x+
50+240,this.pos.y+20,{
unlocked:ig.game.levelUnlocked[8],levelCount:9,rowPosY:90,blueSpawn:0,greenSpawn:0,orangeSpawn:0,pinkSpawn:0,purpleSpawn:0,mediumDifficultyTimer:0,hardDifficultyTimer:0,easySpawnFrequency:0,mediumSpawnFrequency:0,hardSpawnFrequency:0
});
ig.game.spawnEntity(EntityMenuLevelButton,this.pos.x+50+320,this.pos.y+20,{
unlocked:ig.game.levelUnlocked[9],levelCount:10,rowPosY:90,blueSpawn:0,greenSpawn:0,orangeSpawn:0,pinkSpawn:0,purpleSpawn:0,mediumDifficultyTimer:0,hardDifficultyTimer:0,
easySpawnFrequency:0,mediumSpawnFrequency:0,hardSpawnFrequency:0
});
ig.game.spawnEntity(EntityMenuLevelButton,this.pos.x+50,this.pos.y+20,{
unlocked:ig.game.levelUnlocked[10],levelCount:11,rowPosY:170,blueSpawn:0,greenSpawn:0,orangeSpawn:0,pinkSpawn:0,purpleSpawn:0,mediumDifficultyTimer:0,hardDifficultyTimer:0,easySpawnFrequency:0,mediumSpawnFrequency:0,hardSpawnFrequency:0
});
ig.game.spawnEntity(EntityMenuLevelButton,this.pos.x+50+80,this.pos.y+20,{
unlocked:ig.game.levelUnlocked[11],levelCount:12,rowPosY:170,
blueSpawn:0,greenSpawn:0,orangeSpawn:0,pinkSpawn:0,purpleSpawn:0,mediumDifficultyTimer:0,hardDifficultyTimer:0,easySpawnFrequency:0,mediumSpawnFrequency:0,hardSpawnFrequency:0
});
ig.game.spawnEntity(EntityMenuLevelButton,this.pos.x+50+160,this.pos.y+20,{
unlocked:ig.game.levelUnlocked[12],levelCount:13,rowPosY:170,blueSpawn:0,greenSpawn:0,orangeSpawn:0,pinkSpawn:0,purpleSpawn:0,mediumDifficultyTimer:0,hardDifficultyTimer:0,easySpawnFrequency:0,mediumSpawnFrequency:0,hardSpawnFrequency:0
});
ig.game.spawnEntity(EntityMenuLevelButton,
this.pos.x+50+240,this.pos.y+20,{
unlocked:ig.game.levelUnlocked[13],levelCount:14,rowPosY:170,blueSpawn:0,greenSpawn:0,orangeSpawn:0,pinkSpawn:0,purpleSpawn:0,mediumDifficultyTimer:0,hardDifficultyTimer:0,easySpawnFrequency:0,mediumSpawnFrequency:0,hardSpawnFrequency:0
});
ig.game.spawnEntity(EntityMenuLevelButton,this.pos.x+50+320,this.pos.y+20,{
unlocked:ig.game.levelUnlocked[14],levelCount:15,rowPosY:170,blueSpawn:1,greenSpawn:0,orangeSpawn:0,pinkSpawn:0,purpleSpawn:0,mediumDifficultyTimer:0,hardDifficultyTimer:0,
easySpawnFrequency:1,mediumSpawnFrequency:1,hardSpawnFrequency:1
})
},update:function(){
this.parent();
!ig.game.inLevelSelect&&this.tweenOnce&&(this.tween({
pos:{
y:-500
},wordPosY:-700
},0.5,{
onComplete:function(){
this.kill()
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseInOut
}).start(),this.tweenOnce=!1)
},draw:function(){
this.parent();
var b=ig.system.context;
b.drawImage(this.boardImg.data,this.pos.x,this.pos.y);
b.font="80px myriadpro";
b.textAlign="center";
b.fillStyle="#000000";
b.fillStyle="#ffffff";
b.fillText("Level Select",
320+this.wordPosX,80+this.wordPosY);
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.button.menu-level-button").requires("impact.entity").defines(function(){
EntityMenuLevelButton=ig.Entity.extend({
size:{
x:57.2,y:58.5
},zIndex:10016,type:ig.Entity.TYPE.B,unlocked:!1,levelOn:new ig.Image("media/graphics/game/buttons/button-level-on.png"),levelOff:new ig.Image("media/graphics/game/buttons/button-level-off.png"),rowPosY:0,blueSpawn:0,greenSpawn:0,orangeSpawn:0,pinkSpawn:0,purpleSpawn:0,mediumDifficultyTimer:0,hardDifficultyTimer:0,spawnFrequency:0,easySpawnFrequency:0,
mediumSpawnFrequency:0,hardSpawnFrequency:0,levelCount:0,stageTransition:!0,hoverSize:1,hoverPos:0,isHovering:!1,init:function(b,c,d){
this.parent(b,c,d)
},update:function(){
this.parent();
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0];
(this.levelSelect=ig.game.getEntitiesByType(EntityMenuLevelSelect)[0])?this.pos.y=this.levelSelect.pos.y+20+this.rowPosY:this.kill();
this.stageTransition||ig.game.director.jumpTo(LevelTestLevel)
},draw:function(){
this.parent();
var b=ig.system.context;
this.unlocked?
(null!=this.pointer&&this.pointer.hoveringItem==this&&!this.pointer.firstClick&&(this.hoverSize=5,this.hoverPos=2,this.isHovering=!0),b.drawImage(this.levelOn.data,this.pos.x-this.hoverPos,this.pos.y-this.hoverPos,57.2+this.hoverSize,58.5+this.hoverSize)):this.unlocked||b.drawImage(this.levelOff.data,this.pos.x,this.pos.y,57.2,58.5);
b.font=this.isHovering?"34px myriadpro":"30px myriadpro";
b.textAlign="center";
b.fillStyle="#ffffff";
b.fillText(this.levelCount,this.pos.x+this.size.x/2,this.pos.y+this.size.y/
2+8)
},clicked:function(){
this.unlocked&&ig.game.levelSelected&&(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button),ig.game.blueSpawn=this.blueSpawn,ig.game.greenSpawn=this.greenSpawn,ig.game.orangeSpawn=this.orangeSpawn,ig.game.pinkSpawn=this.pinkSpawn,ig.game.purpleSpawn=this.purpleSpawn,ig.game.mediumDifficultyTimer=this.mediumDifficultyTimer,ig.game.hardDifficultyTimer=this.hardDifficulyTimer,ig.game.easySpawnFrequency=this.easySpawnFrequency,ig.game.mediumSpawnFrequency=this.mediumSpawnFrequency,
ig.game.hardSpawnFrequency=this.hardSpawnFrequency,ig.game.levelCount=this.levelCount,this.menuButtonHome=ig.game.getEntitiesByType(EntityMenuButtonHome)[0],this.menuButtonHome.tween({
pos:{
y:700
}
},0.5,{
easing:ig.Tween.Easing.Cubic.EaseIn
}).start(),this.levelSelect=ig.game.getEntitiesByType(EntityMenuLevelSelect)[0],this.levelSelect.tween({
wordPosY:-1E3,pos:{
y:-500
}
},0.5,{
onComplete:function(){
this.stageTransition=!1
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseIn
}).start(),ig.game.levelSelected=!1)
},
released:function(){

},idle:function(){
this.unlocked&&(this.hoverSize=1,this.hoverPos=0,this.isHovering=!1)
}
})
});
ig.baked=!0;

ig.module("game.entities.menu-central").requires("impact.entity","game.entities.menu-button-options","game.entities.button.menu-button-play","game.entities.button.menu-button-home","game.entities.menu-level-select","game.entities.button.menu-level-button").defines(function(){
EntityMenuCentral=ig.Entity.extend({
size:{
x:48,y:48
},zIndex:1001,bgImg:new ig.Image("media/graphics/game/wall.png"),titleImg:new ig.Image("media/graphics/game/title.png"),titlePosX:117,titlePosY:-300,titleScaleX:406,titleScaleY:210,
tweenOnce:!0,init:function(b,c,d){
this.parent(b,c,d);
ig.game.spawnEntity(EntityButtonMoreGames,180,369);
this.tween({
titlePosY:100
},0.5,{
onComplete:function(){
this.tween({
titlePosX:184.5,titlePosY:30,titleScaleX:406/1.5,titleScaleY:140
},0.5,{
easing:ig.Tween.Easing.Cubic.EaseInOut
}).start();
ig.game.spawnEntity(EntityPointerSelector,0,0);
ig.game.spawnEntity(EntityMenuButtonOptions,this.pos.x+1420,this.pos.y+230);
ig.game.spawnEntity(EntityMenuButtonPlay,this.pos.x+30,this.pos.y+1290)
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseOut
}).start();

ig.game.inOption=!1;
ig.game.inLevelSelect=!1;
ig.game.levelSelected=!0;
ig.game.storage.initUnset("firstRun-robotsVsAliens",!0);
ig.game.storage.initUnset("musicOn-robotsVsAliens",!0);
ig.game.storage.initUnset("sfxOn-robotsVsAliens",!0);
ig.game.storage.initUnset("levelUnlocked-robotsVsAliens",[!0,!1,!1,!1,!1,!1,!1,!1,!1,!1,!1,!1,!1,!1,!1]);
ig.game.storage.initUnset("robotUnlocked-robotVsAliens",[!0,!1,!1,!1,!1]);
ig.game.musicOn=ig.game.storage.get("musicOn-robotsVsAliens");
ig.game.sfxOn=ig.game.storage.get("sfxOn-robotsVsAliens");

ig.game.firstRun=ig.game.storage.get("firstRun-robotsVsAliens");
ig.game.robotUnlocked=ig.game.storage.get("robotUnlocked-robotVsAliens");
ig.game.levelUnlocked=ig.game.storage.get("levelUnlocked-robotsVsAliens")
},update:function(){
this.parent();
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0];
ig.game.sortEntitiesDeferred();
ig.game.musicOn||ig.soundHandler.stopBackgroundMusic();
ig.game.sfxOn||Howler.mute();
ig.game.inOption?this.tweenOnce&&(this.tween({
titlePosX:117,titlePosY:-500,titleScaleX:406,
titleScaleY:210
},0.5,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Cubic.EaseInOut
}).start(),this.tweenOnce=!1):!ig.game.inOption&&!ig.game.inLevelSelect&&!this.tweenOnce&&(this.tween({
titlePosX:184.5,titlePosY:30,titleScaleX:406/1.5,titleScaleY:140
},0.5,{
easing:ig.Tween.Easing.Cubic.EaseInOut
}).start(),this.tweenOnce=!0);
ig.game.inLevelSelect?this.tweenOnce&&(this.tween({
titlePosX:117,titlePosY:-500,titleScaleX:406,titleScaleY:210
},0.5,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Cubic.EaseInOut
}).start(),
this.tweenOnce=!1):!ig.game.inLevelSelect&&!ig.game.inOption&&!this.tweenOnce&&(this.tween({
titlePosX:184.5,titlePosY:30,titleScaleX:406/1.5,titleScaleY:140
},0.5,{
easing:ig.Tween.Easing.Cubic.EaseInOut
}).start(),this.tweenOnce=!0)
},draw:function(){
this.parent();
var b=ig.system.context;
b.globalAlpha=1;
b.drawImage(this.bgImg.data,this.pos.x,this.pos.y);
b.drawImage(this.titleImg.data,this.titlePosX,this.titlePosY,this.titleScaleX,this.titleScaleY)
}
})
});
ig.baked=!0;

ig.module("game.levels.menu").requires("impact.image","game.entities.menu-central").defines(function(){
LevelMenu={
entities:[{
type:"EntityMenuCentral",x:0,y:0
}],layer:[]
}
});
ig.baked=!0;

ig.module("game.entities.background").requires("impact.entity").defines(function(){
EntityBackground=ig.Entity.extend({
size:{
x:640,y:480
},bgImage:new ig.Image("media/graphics/game/bg.png"),bg2Image:new ig.Image("media/graphics/game/bg-right.png"),init:function(b,c,d){
this.parent(b,c,d);
ig.game.changeScreen=0
},update:function(){
this.parent();
ig.game.screen.x=ig.game.changeScreen
},draw:function(){
this.parent();
this.context=ig.system.context;
this.context.drawImage(this.bgImage.data,this.pos.x-ig.game.changeScreen-
ig.game.screenPos,this.pos.y);
this.context.drawImage(this.bg2Image.data,this.pos.x+768-ig.game.changeScreen-ig.game.screenPos,this.pos.y)
}
})
});
ig.baked=!0;

ig.module("game.entities.laser").requires("impact.entity").defines(function(){
EntityLaser=ig.Entity.extend({
size:{
x:35,y:28
},offset:{
x:50,y:0
},type:ig.Entity.TYPE.B,zIndex:2010,checkAgainst:ig.Entity.TYPE.A,maxVel:{
x:1E3,y:1E3
},vel:{
x:250,y:0
},ice:!1,laserSpeed:0,alienType:!1,animSheet:new ig.AnimationSheet("media/graphics/game/laser.png",141,28),laser:new ig.AnimationSheet("media/graphics/game/laser.png",141,28),laserIce:new ig.AnimationSheet("media/graphics/game/laser-ice.png",141,28),init:function(b,
c,d){
this.parent(b,c,d);
this.oriPosX=this.alienType?this.myAlien.pos.x:this.myBot.pos.x;
this.ice&&(this.animSheet=this.laserIce);
this.addAnim("idle",0.05,[0,1,2,3,4,5]);
this.currentAnim=this.anims.idle;
ig.game.once=!0
},update:function(){
this.parent();
this.alienType?(this.laserSpeed-=5,this.pos.x=this.myAlien.pos.x+this.laserSpeed,this.pos.x<-500-ig.game.screenPos&&(this.kill(),ig.game.once=!0)):(ig.game.once&&(ig.game.once=!1),this.laserSpeed+=5,this.pos.x=this.myBot.pos.x+this.laserSpeed,this.pos.x>
1500-ig.game.screenPos&&(this.kill(),ig.game.once=!0))
},draw:function(){
this.context=ig.system.context;
this.alienType?this.context.save():(this.context.save(),this.context.beginPath(),this.context.rect(this.myBot.pos.x+56,this.robotPosY,1550,100),this.context.clip());
this.parent();
this.context.restore()
}
})
});
ig.baked=!0;

ig.module("game.entities.robot1").requires("impact.entity","game.entities.laser").defines(function(){
EntityRobot1=ig.Entity.extend({
size:{
x:80,y:80
},offset:{
x:30,y:90
},type:ig.Entity.TYPE.B,checkAgainst:ig.Entity.TYPE.A,zIndex:500,timer:new ig.Timer,animSheet:new ig.AnimationSheet("media/graphics/game/robot/robot1.png",152,166),shootOnce:!0,dead:!1,flickerTimer:new ig.Timer,flickOnce:!0,canShoot:!0,multiplier:!1,playDeadSoundOnce:!0,oriFireRate:0.5,fireRate:0.5,health:7,shootInterval:0,init:function(b,
c,d){
this.parent(b,c,d);
this.addAnim("idle",0.05,[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19]);
this.addAnim("shoot",0.05,[21,22,23,24,25,26,27,28,29,30]);
this.addAnim("hit",0.05,[32,33,34,35,36,37,38]);
this.addAnim("dead",0.05,[40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55]);
this.currentAnim=this.anims.idle;
this.timer.set(1/this.fireRate);
this.oriPosX=this.pos.x
},update:function(){
this.parent();
switch(this.lane){
case 1:this.fireRate=ig.game.laneCheck1?this.oriFireRate:0;
break;
case 2:this.fireRate=
ig.game.laneCheck2?this.oriFireRate:0;
break;
case 3:this.fireRate=ig.game.laneCheck3?this.oriFireRate:0;
break;
case 4:this.fireRate=ig.game.laneCheck4?this.oriFireRate:0
}this.pos.x=this.oriPosX-ig.game.screenPos;
ig.game.tutorialLevelCompleteCheck&&ig.game.firstRun&&ig.game.removeEntity(this);
this.shootInterval++;
this.shootInterval>120*(1/this.fireRate)&&!this.dead&&(this.currentAnim=this.anims.shoot.rewind(),this.shootInterval=0);
this.currentAnim==this.anims.shoot&&(5==this.currentAnim.frame&&this.shootOnce&&
(506==this.zIndex?this.laserIndex=5E3:505==this.zIndex?this.laserIndex=4E3:504==this.zIndex?this.laserIndex=3E3:503==this.zIndex?this.laserIndex=2E3:502==this.zIndex?this.laserIndex=1E3:501==this.zIndex?this.laserIndex=0:606==this.zIndex?this.laserIndex=5E3:605==this.zIndex?this.laserIndex=4E3:604==this.zIndex?this.laserIndex=3E3:603==this.zIndex?this.laserIndex=2E3:602==this.zIndex?this.laserIndex=1E3:601==this.zIndex?this.laserIndex=0:706==this.zIndex?this.laserIndex=5E3:705==this.zIndex?this.laserIndex=
4E3:704==this.zIndex?this.laserIndex=3E3:703==this.zIndex?this.laserIndex=2E3:702==this.zIndex?this.laserIndex=1E3:701==this.zIndex?this.laserIndex=0:806==this.zIndex?this.laserIndex=5E3:805==this.zIndex?this.laserIndex=4E3:804==this.zIndex?this.laserIndex=3E3:803==this.zIndex?this.laserIndex=2E3:802==this.zIndex?this.laserIndex=1E3:801==this.zIndex&&(this.laserIndex=0),ig.game.spawnEntity(EntityLaser,this.pos.x+25,this.pos.y+6,{
robotPosX:this.pos.x,robotPosY:this.pos.y,zIndex:2010+this.laserIndex,
myBot:this
}),ig.soundHandler.playSound(ig.soundHandler.SOUNDID.laser),this.canShoot=this.shootOnce=!1),this.currentAnim.loopCount&&(this.currentAnim=this.anims.idle.rewind(),this.canShoot=this.shootOnce=!0));
this.currentAnim.loopCount&&this.currentAnim==this.anims.hit&&(this.currentAnim=this.anims.idle.rewind());
2==this.currentAnim.frame&&this.dead&&this.playDeadSoundOnce&&(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.explosion),this.playDeadSoundOnce=!1);
this.currentAnim.loopCount&&this.dead&&
ig.game.removeEntity(this);
this.flick&&(0<this.flickerTimer.delta()?(this.currentAnim.alpha=1,this.flick=!1):-0.1<this.flickerTimer.delta()?this.currentAnim.alpha=0.5:-0.2<this.flickerTimer.delta()?this.currentAnim.alpha=1:-0.3<this.flickerTimer.delta()&&(this.currentAnim.alpha=0.5));
(ig.game.levelCompleteCheck||ig.game.gameOverCheck)&&ig.game.removeEntity(this)
},clicked:function(){

},released:function(){

},kill:function(){
this.currentAnim=this.anims.dead.rewind();
this.type=ig.Entity.TYPE.NONE;
this.dead=
!0
},check:function(b){
b instanceof EntityLaser&&b.alienType&&(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.damage),this.currentAnim=this.anims.hit.rewind(),this.receiveDamage(1,this),this.flickerTimer.set(0.3),this.flick=!0,b.kill())
}
})
});
ig.baked=!0;

ig.module("game.entities.robot2").requires("impact.entity","game.entities.laser").defines(function(){
EntityRobot2=ig.Entity.extend({
size:{
x:80,y:80
},offset:{
x:45,y:116
},type:ig.Entity.TYPE.B,checkAgainst:ig.Entity.TYPE.A,zIndex:500,timer:new ig.Timer,animSheet:new ig.AnimationSheet("media/graphics/game/robot/robot2.png",164,193),shootOnce:!0,dead:!1,flickerTimer:new ig.Timer,flickOnce:!0,canShoot:!0,playDeadSoundOnce:!0,oriFireRate:0,fireRate:0,health:10,shootInterval:0,init:function(b,c,d){
this.parent(b,
c,d);
this.addAnim("idle",0.05,[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23]);
this.addAnim("shoot",0.05,[25,26,27,28,29,30,31,32,33,34,35,36,37,38,39]);
this.addAnim("hit",0.05,[41,42,43,44,45,46,47,48,49,50,51]);
this.addAnim("dead",0.05,[53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77]);
this.currentAnim=this.anims.idle;
this.timer.set(1/this.fireRate);
this.powerLeft=ig.game.spawnEntity(EntityRobot2Power,this.pos.x-65,this.pos.y+20);
this.powerRight=ig.game.spawnEntity(EntityRobot2Power,
this.pos.x+105,this.pos.y+20);
this.powerTop=ig.game.spawnEntity(EntityRobot2Power,this.pos.x+20,this.pos.y-65);
this.powerBottom=ig.game.spawnEntity(EntityRobot2Power,this.pos.x+20,this.pos.y+105);
this.oriPosX=this.pos.x
},update:function(){
this.parent();
this.pos.x=this.oriPosX-ig.game.screenPos;
this.shootInterval++;
this.shootInterval>120*(1/this.fireRate)&&!this.dead&&(this.currentAnim=this.anims.shoot.rewind(),this.shootInterval=0);
this.currentAnim==this.anims.shoot&&(5==this.currentAnim.frame&&this.shootOnce&&
(78>=this.pos.x?this.laserIndex=5E3:165>=this.pos.x?this.laserIndex=4E3:252>=this.pos.x?this.laserIndex=3E3:339>=this.pos.x?this.laserIndex=2E3:426>=this.pos.x?this.laserIndex=1E3:513>=this.pos.x&&(this.laserIndex=0),ig.game.spawnEntity(EntityLaser,this.pos.x+5,this.pos.y+6,{
robotPosX:this.pos.x,robotPosY:this.pos.y,zIndex:2010+this.laserIndex,myBot:this
}),this.canShoot=this.shootOnce=!1),this.currentAnim.loopCount&&(this.currentAnim=this.anims.idle.rewind(),this.canShoot=this.shootOnce=!0));
this.currentAnim.loopCount&&
this.currentAnim==this.anims.hit&&(this.currentAnim=this.anims.idle.rewind());
2==this.currentAnim.frame&&this.dead&&this.playDeadSoundOnce&&(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.explosion),this.playDeadSoundOnce=!1);
this.currentAnim.loopCount&&this.dead&&ig.game.removeEntity(this);
this.flick&&(0<this.flickerTimer.delta()?(this.currentAnim.alpha=1,this.flick=!1):-0.1<this.flickerTimer.delta()?this.currentAnim.alpha=0.5:-0.2<this.flickerTimer.delta()?this.currentAnim.alpha=1:-0.3<this.flickerTimer.delta()&&
(this.currentAnim.alpha=0.5));
(ig.game.levelCompleteCheck||ig.game.gameOverCheck)&&ig.game.removeEntity(this)
},clicked:function(){

},released:function(){

},kill:function(){
this.powerLeft.dead=!0;
this.powerRight.dead=!0;
this.powerTop.dead=!0;
this.powerBottom.dead=!0;
this.currentAnim=this.anims.dead.rewind();
this.type=ig.Entity.TYPE.NONE;
this.dead=!0
},check:function(b){
b instanceof EntityLaser&&b.alienType&&(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.damage),this.currentAnim=this.anims.hit.rewind(),
this.receiveDamage(1,this),this.flickerTimer.set(0.3),this.flick=!0,b.kill())
}
})
});
ig.baked=!0;

ig.module("game.entities.robot3").requires("impact.entity","game.entities.laser").defines(function(){
EntityRobot3=ig.Entity.extend({
size:{
x:80,y:80
},offset:{
x:45,y:95
},type:ig.Entity.TYPE.B,checkAgainst:ig.Entity.TYPE.A,zIndex:500,timer:new ig.Timer,animSheet:new ig.AnimationSheet("media/graphics/game/robot/robot3.png",154,173),shootOnce:!0,dead:!1,flickerTimer:new ig.Timer,flickOnce:!0,canShoot:!0,multiplier:!1,playDeadSoundOnce:!0,oriFireRate:0.35,fireRate:0.35,health:8,shootInterval:0,init:function(b,
c,d){
this.parent(b,c,d);
this.addAnim("idle",0.05,[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23]);
this.addAnim("shoot",0.05,[25,26,27,28,29,30,31,32,33,34,35,36,37]);
this.addAnim("hit",0.05,[39,40,41,42,43,44,45,46,47]);
this.addAnim("dead",0.05,[49,50,51,52,53,54,55,56,57,58,59,60,61,62,63]);
this.currentAnim=this.anims.idle;
this.timer.set(1/this.fireRate);
this.oriPosX=this.pos.x
},update:function(){
this.parent();
switch(this.lane){
case 1:this.fireRate=ig.game.laneCheck1?this.oriFireRate:
0;
break;
case 2:this.fireRate=ig.game.laneCheck2?this.oriFireRate:0;
break;
case 3:this.fireRate=ig.game.laneCheck3?this.oriFireRate:0;
break;
case 4:this.fireRate=ig.game.laneCheck4?this.oriFireRate:0
}this.pos.x=this.oriPosX-ig.game.screenPos;
this.shootInterval++;
this.shootInterval>120*(1/this.fireRate)&&!this.dead&&(this.currentAnim=this.anims.shoot.rewind(),this.shootInterval=0);
this.currentAnim==this.anims.shoot&&(5==this.currentAnim.frame&&this.shootOnce&&(506==this.zIndex?this.laserIndex=5E3:505==
this.zIndex?this.laserIndex=4E3:504==this.zIndex?this.laserIndex=3E3:503==this.zIndex?this.laserIndex=2E3:502==this.zIndex?this.laserIndex=1E3:501==this.zIndex?this.laserIndex=0:606==this.zIndex?this.laserIndex=5E3:605==this.zIndex?this.laserIndex=4E3:604==this.zIndex?this.laserIndex=3E3:603==this.zIndex?this.laserIndex=2E3:602==this.zIndex?this.laserIndex=1E3:601==this.zIndex?this.laserIndex=0:706==this.zIndex?this.laserIndex=5E3:705==this.zIndex?this.laserIndex=4E3:704==this.zIndex?this.laserIndex=
3E3:703==this.zIndex?this.laserIndex=2E3:702==this.zIndex?this.laserIndex=1E3:701==this.zIndex?this.laserIndex=0:806==this.zIndex?this.laserIndex=5E3:805==this.zIndex?this.laserIndex=4E3:804==this.zIndex?this.laserIndex=3E3:803==this.zIndex?this.laserIndex=2E3:802==this.zIndex?this.laserIndex=1E3:801==this.zIndex&&(this.laserIndex=0),ig.game.spawnEntity(EntityLaser,this.pos.x+5,this.pos.y+6+10,{
robotPosX:this.pos.x,robotPosY:this.pos.y,zIndex:2010+this.laserIndex,ice:!0,myBot:this
}),ig.soundHandler.playSound(ig.soundHandler.SOUNDID.laser),
this.canShoot=this.shootOnce=!1),this.currentAnim.loopCount&&(this.currentAnim=this.anims.idle.rewind(),this.canShoot=this.shootOnce=!0));
this.currentAnim.loopCount&&this.currentAnim==this.anims.hit&&(this.currentAnim=this.anims.idle.rewind());
2==this.currentAnim.frame&&this.dead&&this.playDeadSoundOnce&&(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.explosion),this.playDeadSoundOnce=!1);
this.currentAnim.loopCount&&this.dead&&ig.game.removeEntity(this);
this.flick&&(0<this.flickerTimer.delta()?
(this.currentAnim.alpha=1,this.flick=!1):-0.1<this.flickerTimer.delta()?this.currentAnim.alpha=0.5:-0.2<this.flickerTimer.delta()?this.currentAnim.alpha=1:-0.3<this.flickerTimer.delta()&&(this.currentAnim.alpha=0.5));
(ig.game.levelCompleteCheck||ig.game.gameOverCheck)&&ig.game.removeEntity(this)
},clicked:function(){

},released:function(){

},kill:function(){
this.currentAnim=this.anims.dead.rewind();
this.type=ig.Entity.TYPE.NONE;
this.dead=!0
},check:function(b){
b instanceof EntityLaser&&b.alienType&&(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.damage),
this.currentAnim=this.anims.hit.rewind(),this.receiveDamage(1,this),this.flickerTimer.set(0.3),this.flick=!0,b.kill())
}
})
});
ig.baked=!0;

ig.module("game.entities.robot4").requires("impact.entity","game.entities.laser").defines(function(){
EntityRobot4=ig.Entity.extend({
size:{
x:80,y:80
},offset:{
x:40,y:95
},type:ig.Entity.TYPE.B,checkAgainst:ig.Entity.TYPE.A,zIndex:500,timer:new ig.Timer,animSheet:new ig.AnimationSheet("media/graphics/game/robot/robot4.png",152,172),shootOnce:!0,dead:!1,flickerTimer:new ig.Timer,flickOnce:!0,canShoot:!0,multiplier:!1,playDeadSoundOnce:!0,oriFireRate:0.35,fireRate:0.35,health:9,shootInterval:0,init:function(b,
c,d){
this.parent(b,c,d);
this.addAnim("idle",0.05,[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19]);
this.addAnim("shoot",0.05,[21,22,23,24,25,26,27,28,29,30,31,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40]);
this.addAnim("hit",0.05,[42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61]);
this.addAnim("dead",0.05,[63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81]);
this.currentAnim=this.anims.idle;
this.timer.set(1/this.fireRate);
this.oriPosX=this.pos.x
},update:function(){
this.parent();

switch(this.lane){
case 1:this.fireRate=ig.game.laneCheck1?this.oriFireRate:0;
break;
case 2:this.fireRate=ig.game.laneCheck2?this.oriFireRate:0;
break;
case 3:this.fireRate=ig.game.laneCheck3?this.oriFireRate:0;
break;
case 4:this.fireRate=ig.game.laneCheck4?this.oriFireRate:0
}this.pos.x=this.oriPosX-ig.game.screenPos;
this.shootInterval++;
this.shootInterval>120*(1/this.fireRate)&&!this.dead&&(this.currentAnim=this.anims.shoot.rewind(),this.shootInterval=0);
this.currentAnim==this.anims.shoot&&(5==this.currentAnim.frame&&
this.shootOnce&&(78>=this.pos.x?this.laserIndex=5E3:165>=this.pos.x?this.laserIndex=4E3:252>=this.pos.x?this.laserIndex=3E3:339>=this.pos.x?this.laserIndex=2E3:426>=this.pos.x?this.laserIndex=1E3:513>=this.pos.x&&(this.laserIndex=0),ig.game.spawnEntity(EntityLaser,this.pos.x+5,this.pos.y+6+5,{
robotPosX:this.pos.x,robotPosY:this.pos.y,zIndex:2010+this.laserIndex,vel:{
x:400,y:0
},myBot:this
}),ig.soundHandler.playSound(ig.soundHandler.SOUNDID.laser),this.shootOnce=!1,this.shootSecond=!0),14==this.currentAnim.frame&&
this.shootSecond&&(506==this.zIndex?this.laserIndex=5E3:505==this.zIndex?this.laserIndex=4E3:504==this.zIndex?this.laserIndex=3E3:503==this.zIndex?this.laserIndex=2E3:502==this.zIndex?this.laserIndex=1E3:501==this.zIndex?this.laserIndex=0:606==this.zIndex?this.laserIndex=5E3:605==this.zIndex?this.laserIndex=4E3:604==this.zIndex?this.laserIndex=3E3:603==this.zIndex?this.laserIndex=2E3:602==this.zIndex?this.laserIndex=1E3:601==this.zIndex?this.laserIndex=0:706==this.zIndex?this.laserIndex=5E3:705==
this.zIndex?this.laserIndex=4E3:704==this.zIndex?this.laserIndex=3E3:703==this.zIndex?this.laserIndex=2E3:702==this.zIndex?this.laserIndex=1E3:701==this.zIndex?this.laserIndex=0:806==this.zIndex?this.laserIndex=5E3:805==this.zIndex?this.laserIndex=4E3:804==this.zIndex?this.laserIndex=3E3:803==this.zIndex?this.laserIndex=2E3:802==this.zIndex?this.laserIndex=1E3:801==this.zIndex&&(this.laserIndex=0),ig.game.spawnEntity(EntityLaser,this.pos.x+5,this.pos.y+6+5,{
robotPosX:this.pos.x,robotPosY:this.pos.y,
zIndex:2010+this.laserIndex+1,vel:{
x:400,y:0
},myBot:this
}),ig.soundHandler.playSound(ig.soundHandler.SOUNDID.laser),this.canShoot=this.shootSecond=!1),this.currentAnim.loopCount&&(this.currentAnim=this.anims.idle.rewind(),this.canShoot=this.shootOnce=!0));
this.currentAnim.loopCount&&this.currentAnim==this.anims.hit&&(this.currentAnim=this.anims.idle.rewind());
2==this.currentAnim.frame&&this.dead&&this.playDeadSoundOnce&&(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.explosion),this.playDeadSoundOnce=
!1);
this.currentAnim.loopCount&&this.dead&&ig.game.removeEntity(this);
this.flick&&(0<this.flickerTimer.delta()?(this.currentAnim.alpha=1,this.flick=!1):-0.1<this.flickerTimer.delta()?this.currentAnim.alpha=0.5:-0.2<this.flickerTimer.delta()?this.currentAnim.alpha=1:-0.3<this.flickerTimer.delta()&&(this.currentAnim.alpha=0.5));
(ig.game.levelCompleteCheck||ig.game.gameOverCheck)&&ig.game.removeEntity(this)
},clicked:function(){

},released:function(){

},kill:function(){
this.currentAnim=this.anims.dead.rewind();

this.type=ig.Entity.TYPE.NONE;
this.dead=!0
},check:function(b){
b instanceof EntityLaser&&b.alienType&&(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.damage),this.currentAnim=this.anims.hit.rewind(),this.receiveDamage(1,this),this.flickerTimer.set(0.3),this.flick=!0,b.kill())
}
})
});
ig.baked=!0;

ig.module("game.entities.mine").requires("impact.entity").defines(function(){
EntityMine=ig.Entity.extend({
size:{
x:110,y:80
},offset:{
x:-40,y:-30
},type:ig.Entity.TYPE.B,checkAgainst:ig.Entity.TYPE.A,zIndex:500,timer:new ig.Timer,animSheet:new ig.AnimationSheet("media/graphics/game/robot/mine.png",82,39),shootOnce:!0,dead:!1,flickerTimer:new ig.Timer,flickOnce:!0,canShoot:!0,multiplier:!1,standby:!0,activated:!1,armed:!1,runOnce:!0,countdown:0,killEnemy:!1,deathOnce:!0,backupDeath:0,health:2,standbyLimit:30,
boomTimer:60,spawnOnce:!0,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("standby",1,[0]);
this.addAnim("idle",0.05,[0,1,2,3,4,5,5,5,5,5,5]);
this.addAnim("armed",1,[5]);
this.addAnim("activated",0.05,[5,4,3,2,1,0]);
this.currentAnim=this.anims.standby;
this.standbyCount=0;
this.pos.x-=40;
this.oriPosX=this.pos.x
},update:function(){
this.parent();
this.pos.x=this.oriPosX-ig.game.screenPos;
this.standby?(this.standbyCount++,this.standbyCount>this.standbyLimit&&(this.currentAnim=this.anims.idle.rewind(),
this.standby=!1)):this.currentAnim.loopCount&&(this.currentAnim=this.anims.armed,this.armed=!0);
this.activated&&(this.runOnce&&(this.currentAnim=this.anims.activated.rewind(),this.runOnce=!1),this.currentAnim.loopCount&&(this.currentAnim=this.anims.standby,this.countdown++,this.countdown>this.boomTimer&&(this.killEnemy=!0,this.backupDeath++,60<this.backupDeath&&this.kill())));
this.flick&&(0<this.flickerTimer.delta()?(this.currentAnim.alpha=1,this.flick=!1):-0.1<this.flickerTimer.delta()?this.currentAnim.alpha=
0.5:-0.2<this.flickerTimer.delta()?this.currentAnim.alpha=1:-0.3<this.flickerTimer.delta()&&(this.currentAnim.alpha=0.5));
(ig.game.levelCompleteCheck||ig.game.gameOverCheck)&&ig.game.removeEntity(this)
},clicked:function(){

},released:function(){

},check:function(b){
this.armed&&(b instanceof EntityEnemyBlue&&(this.activated=!0),b instanceof EntityEnemyGreen&&(this.activated=!0),b instanceof EntityEnemyOrange&&(this.activated=!0),b instanceof EntityEnemyPink&&(this.activated=!0),b instanceof EntityEnemyPurple&&
(this.activated=!0));
this.killEnemy&&(b instanceof EntityEnemyBlue&&(b.kill(),ig.game.spawnEntity(EntityMineExplosion,this.pos.x+ig.game.screenPos-70,this.pos.y-40),this.kill()),b instanceof EntityEnemyGreen&&(b.kill(),ig.game.spawnEntity(EntityMineExplosion,this.pos.x+ig.game.screenPos-70,this.pos.y-40),this.kill()),b instanceof EntityEnemyOrange&&(b.kill(),ig.game.spawnEntity(EntityMineExplosion,this.pos.x+ig.game.screenPos-70,this.pos.y-40),this.kill()),b instanceof EntityEnemyPink&&(b.kill(),
ig.game.spawnEntity(EntityMineExplosion,this.pos.x+ig.game.screenPos-70,this.pos.y-40),this.kill()),b instanceof EntityEnemyPurple&&(b.kill(),ig.game.spawnEntity(EntityMineExplosion,this.pos.x+ig.game.screenPos-70,this.pos.y-40),this.kill()))
},kill:function(){
this.checkAgainst=this.type=ig.Entity.TYPE.NONE;
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.explosion);
this.deathOnce&&(ig.game.spawnEntity(EntityMineExplosion,this.pos.x+ig.game.screenPos-70,this.pos.y-40),ig.game.spawnEntity(EntityDeathEffect,
this.pos.x+this.size.x/2+20,this.pos.y+this.size.y-20),this.deathOnce=!1);
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.robot2-power").requires("impact.entity").defines(function(){
EntityRobot2Power=ig.Entity.extend({
size:{
x:40,y:40
},type:ig.Entity.TYPE.A,checkAgainst:ig.Entity.TYPE.B,zIndex:500,dead:!1,deadTimer:0,init:function(b,c,d){
this.parent(b,c,d);
this.oriPosX=this.pos.x
},update:function(){
this.parent();
this.pos.x=this.oriPosX-ig.game.screenPos;
this.dead&&(this.deadTimer++,60<this.deadTimer&&this.kill())
},check:function(b){
b instanceof EntityRobot1&&(this.dead?b.multiplier&&(b.fireRate=
b.oriFireRate,b.addAnim("idle",0.05,[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19]),b.multiplier=!1,this.kill()):b.multiplier||(b.fireRate*=2,b.addAnim("idle",0.05/3,[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19]),b.multiplier=!0));
b instanceof EntityRobot3&&(this.dead?b.multiplier&&(b.fireRate=b.oriFireRate,b.addAnim("idle",0.05,[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23]),b.multiplier=!1,this.kill()):b.multiplier||(b.fireRate*=2,b.addAnim("idle",0.05/3,[0,1,2,3,4,5,
6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23]),b.multiplier=!0));
b instanceof EntityRobot4&&(this.dead?b.multiplier&&(b.fireRate=b.oriFireRate,b.addAnim("idle",0.05,[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19]),b.multiplier=!1,this.kill()):b.multiplier||(b.fireRate*=1.5,b.addAnim("idle",0.05/3,[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19]),b.multiplier=!0))
}
})
});
ig.baked=!0;

ig.module("game.entities.enemy-blue").requires("impact.entity").defines(function(){
EntityEnemyBlue=ig.Entity.extend({
size:{
x:2,y:80
},offset:{
x:115,y:130
},type:ig.Entity.TYPE.A,checkAgainst:ig.Entity.TYPE.B,zIndex:600,timer:new ig.Timer,attackOnce:!0,hitPlayer:!1,state:"idle",dead:!1,flickerTimer:0,flickOnce:!0,deathOnce:!0,cooldown:0,ice:!1,runOnce:!0,iceTimer:0,attackRate:0.05,health:5,cdSeconds:2,_vel:{
x:-10,y:0
},maxVel:{
x:1E3,y:1E3
},defaultWalkSpeed:0.2,walkSpeed:2,currentWalkSpeed:0,animSheet:new ig.AnimationSheet("media/graphics/game/enemy/enemy-blue.png",
210,206),freezeImg:new ig.Image("media/graphics/game/freeze.png"),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.05,[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21]);
this.addAnim("hit",0.05,[43,44,45,46,47,48,49,50,51,52]);
this.addAnim("attack",0.05,[23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41]);
this.addAnim("dead",0.05,[55,56,57,58,59,60,61,62]);
this.addAnim("freeze",1,[0]);
this.currentAnim=this.anims.idle;
this.timer.set(1/this.attacksRate);
this.testPoints=0;

this.oriPosX=this.pos.x
},update:function(){
this.parent();
this.pos.x=this.oriPosX-ig.game.screenPos;
this.currentWalkSpeed-=this.walkSpeed;
this.pos.x=this.mySpawn.pos.x+this.currentWalkSpeed;
this.dead||(this.ice?this.currentAnim=this.anims.freeze:("idle"==this.state&&(this.walkSpeed=this.defaultWalkSpeed,this.currentAnim.loopCount&&(this.currentAnim=this.anims.idle.rewind())),"attacking"==this.state&&(this.cooldown+=1/60,this.currentAnim.loopCount&&(this.currentAnim=this.anims.idle.rewind(),this.attackOnce=
!0),this.attackOnce&&this.cooldown>this.cdSeconds&&(this.currentAnim=this.anims.attack.rewind(),this.hitPlayer=!0,this.attackOnce=!1,this.cooldown=0),this.state="idle")));
this.dead&&(this.type=ig.Entity.TYPE.NONE);
this.currentAnim.loopCount&&this.dead&&ig.game.removeEntity(this);
this.flickerTimer++;
this.flick&&(20<this.flickerTimer?(this.currentAnim.alpha=1,this.flick=!1):15<this.flickerTimer?this.currentAnim.alpha=0.5:10<this.flickerTimer?this.currentAnim.alpha=1:5<this.flickerTimer&&(this.currentAnim.alpha=
0.5));
0>=this.health&&(this.type=ig.Entity.TYPE.NONE);
this.ice&&(this.walkSpeed=0,this.runOnce&&(this.iceTimer=0,this.runOnce=!1),this.iceTimer++,300<this.iceTimer&&(this.ice=!1,this.runOnce=!0))
},draw:function(){
this.parent();
this.context=ig.system.context;
this.ice&&this.context.drawImage(this.freezeImg.data,this.pos.x+-40-ig.game.changeScreen,this.pos.y+-65)
},check:function(b){
b instanceof EntityLaser&&(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.damage),b.ice&&(this.ice=!0),this.currentAnim=
this.anims.hit.rewind(),this.health--,1>this.health&&(this.type=ig.Entity.TYPE.NONE,this.kill()),this.flick=!0,this.flickerTimer=0,b.kill());
b instanceof EntityMineExplosion&&this.kill();
b instanceof EntityRobot1&&(this.walkSpeed=0,this.state="attacking",this.hitPlayer&&5==this.currentAnim.frame&&(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.damage),b.currentAnim=b.anims.hit.rewind(),b.receiveDamage(1,this),b.flickerTimer.set(0.3),b.flick=!0,this.hitPlayer=!1));
b instanceof EntityRobot2&&(this.walkSpeed=
0,this.state="attacking",this.hitPlayer&&5==this.currentAnim.frame&&(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.damage),b.currentAnim=b.anims.hit.rewind(),b.receiveDamage(1,this),b.flickerTimer.set(0.3),b.flick=!0,this.hitPlayer=!1));
b instanceof EntityRobot3&&(this.walkSpeed=0,this.state="attacking",this.hitPlayer&&5==this.currentAnim.frame&&(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.damage),b.currentAnim=b.anims.hit.rewind(),b.receiveDamage(1,this),b.flickerTimer.set(0.3),b.flick=
!0,this.hitPlayer=!1));
b instanceof EntityRobot4&&(this.walkSpeed=0,this.state="attacking",this.hitPlayer&&5==this.currentAnim.frame&&(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.damage),b.currentAnim=b.anims.hit.rewind(),b.receiveDamage(1,this),b.flickerTimer.set(0.3),b.flick=!0,this.hitPlayer=!1))
},kill:function(){
this.checkAgainst=this.type=ig.Entity.TYPE.NONE;
this.currentAnim=this.anims.dead.rewind();
this.dead=!0;
this.deathOnce&&(ig.game.spawnEntity(EntityDeathEffect,this.pos.x+this.size.x/
2+40,this.pos.y+this.size.y),ig.game.spawnEntity(EntityCoin,this.pos.x+this.size.x/2+40-20+25*Math.random()+ig.game.screenPos,this.pos.y+this.size.y/2-20,{
zIndex:10050
}),ig.game.enemiesKilled++,this.deathOnce=!1)
}
})
});
ig.baked=!0;

ig.module("game.entities.enemy-green").requires("impact.entity").defines(function(){
EntityEnemyGreen=ig.Entity.extend({
size:{
x:2,y:80
},offset:{
x:125,y:111
},type:ig.Entity.TYPE.A,checkAgainst:ig.Entity.TYPE.B,zIndex:600,timer:new ig.Timer,attackOnce:!0,hitPlayer:!1,state:"idle",dead:!1,flickerTimer:0,flickOnce:!0,deathOnce:!0,cooldown:0,ice:!1,runOnce:!0,iceTimer:0,attackRate:0.05,health:15,cdSeconds:3,_vel:{
x:-10,y:0
},maxVel:{
x:1E3,y:1E3
},defaultWalkSpeed:0.1,walkSpeed:2,currentWalkSpeed:0,animSheet:new ig.AnimationSheet("media/graphics/game/enemy/enemy-green.png",
248,188),freezeImg:new ig.Image("media/graphics/game/freeze.png"),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.05,[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29]);
this.addAnim("hit",0.05,[48,49,50,51,52,53,54,55,56]);
this.addAnim("attack",0.05,[31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46]);
this.addAnim("dead",0.05,[58,59,60,61,62,63,64,65,66]);
this.addAnim("freeze",1,[5]);
this.currentAnim=this.anims.idle;
this.timer.set(1/this.attacksRate);
this.testPoints=
0;
this.oriPosX=this.pos.x
},update:function(){
this.parent();
this.pos.x=this.oriPosX-ig.game.screenPos;
this.currentWalkSpeed-=this.walkSpeed;
this.pos.x=this.mySpawn.pos.x+this.currentWalkSpeed;
this.dead||(this.ice?this.currentAnim=this.anims.freeze:("idle"==this.state&&(this.walkSpeed=this.defaultWalkSpeed,this.currentAnim.loopCount&&(this.currentAnim=this.anims.idle.rewind())),"attacking"==this.state&&(this.cooldown+=1/60,this.currentAnim.loopCount&&(this.currentAnim=this.anims.idle.rewind(),this.attackOnce=
!0),this.attackOnce&&this.cooldown>this.cdSeconds&&(this.currentAnim=this.anims.attack.rewind(),this.hitPlayer=!0,this.attackOnce=!1,this.cooldown=0),this.state="idle")));
this.dead&&(this.type=ig.Entity.TYPE.NONE);
this.currentAnim.loopCount&&this.dead&&ig.game.removeEntity(this);
this.flickerTimer++;
this.flick&&(20<this.flickerTimer?(this.currentAnim.alpha=1,this.flick=!1):15<this.flickerTimer?this.currentAnim.alpha=0.5:10<this.flickerTimer?this.currentAnim.alpha=1:5<this.flickerTimer&&(this.currentAnim.alpha=
0.5));
0>=this.health&&(this.type=ig.Entity.TYPE.NONE);
this.ice&&(this.walkSpeed=0,this.runOnce&&(this.iceTimer=0,this.runOnce=!1),this.iceTimer++,300<this.iceTimer&&(this.ice=!1,this.runOnce=!0))
},draw:function(){
this.parent();
this.context=ig.system.context;
this.ice&&this.context.drawImage(this.freezeImg.data,this.pos.x+-35-ig.game.changeScreen,this.pos.y+-65)
},check:function(b){
b instanceof EntityLaser&&(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.damage),b.ice&&(this.ice=!0),this.currentAnim=
this.anims.hit.rewind(),this.health--,1>this.health&&(this.type=ig.Entity.TYPE.NONE,this.kill()),this.flick=!0,this.flickerTimer=0,b.kill());
b instanceof EntityMineExplosion&&this.kill();
b instanceof EntityRobot1&&(this.walkSpeed=0,this.state="attacking",this.hitPlayer&&5==this.currentAnim.frame&&(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.damage),b.currentAnim=b.anims.hit.rewind(),b.receiveDamage(1,this),b.flickerTimer.set(0.3),b.flick=!0,this.hitPlayer=!1));
b instanceof EntityRobot2&&(this.walkSpeed=
0,this.state="attacking",this.hitPlayer&&5==this.currentAnim.frame&&(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.damage),b.currentAnim=b.anims.hit.rewind(),b.receiveDamage(1,this),b.flickerTimer.set(0.3),b.flick=!0,this.hitPlayer=!1));
b instanceof EntityRobot3&&(this.walkSpeed=0,this.state="attacking",this.hitPlayer&&5==this.currentAnim.frame&&(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.damage),b.currentAnim=b.anims.hit.rewind(),b.receiveDamage(1,this),b.flickerTimer.set(0.3),b.flick=
!0,this.hitPlayer=!1));
b instanceof EntityRobot4&&(this.walkSpeed=0,this.state="attacking",this.hitPlayer&&5==this.currentAnim.frame&&(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.damage),b.currentAnim=b.anims.hit.rewind(),b.receiveDamage(1,this),b.flickerTimer.set(0.3),b.flick=!0,this.hitPlayer=!1))
},kill:function(){
this.checkAgainst=this.type=ig.Entity.TYPE.NONE;
this.currentAnim=this.anims.dead.rewind();
this.dead=!0;
this.deathOnce&&(ig.game.spawnEntity(EntityDeathEffect,this.pos.x+this.size.x/
2+40,this.pos.y+this.size.y),ig.game.spawnEntity(EntityCoin,this.pos.x+this.size.x/2+40-20+75*Math.random()+ig.game.screenPos,this.pos.y+this.size.y/2-20,{
zIndex:10050
}),ig.game.spawnEntity(EntityCoin,this.pos.x+this.size.x/2+40-20+75*Math.random()+ig.game.screenPos,this.pos.y+this.size.y/2-20,{
zIndex:10051
}),ig.game.spawnEntity(EntityCoin,this.pos.x+this.size.x/2+40-20+75*Math.random()+ig.game.screenPos,this.pos.y+this.size.y/2-20,{
zIndex:10052
}),ig.game.spawnEntity(EntityCoin,this.pos.x+this.size.x/
2+40-20+75*Math.random()+ig.game.screenPos,this.pos.y+this.size.y/2-20,{
zIndex:10053
}),ig.game.spawnEntity(EntityCoin,this.pos.x+this.size.x/2+40-20+75*Math.random()+ig.game.screenPos,this.pos.y+this.size.y/2-20,{
zIndex:10054
}),ig.game.enemiesKilled++,this.deathOnce=!1)
}
})
});
ig.baked=!0;

ig.module("game.entities.enemy-orange").requires("impact.entity").defines(function(){
EntityEnemyOrange=ig.Entity.extend({
size:{
x:2,y:80
},offset:{
x:75,y:60
},type:ig.Entity.TYPE.A,checkAgainst:ig.Entity.TYPE.B,zIndex:600,timer:new ig.Timer,attackOnce:!0,hitPlayer:!1,state:"idle",dead:!1,flickerTimer:0,flickOnce:!0,deathOnce:!0,cooldown:0,ice:!1,runOnce:!0,iceTimer:0,attackRate:0.05,health:6,cdSeconds:2,_vel:{
x:-10,y:0
},maxVel:{
x:1E3,y:1E3
},defaultWalkSpeed:0.2,walkSpeed:2,currentWalkSpeed:0,animSheet:new ig.AnimationSheet("media/graphics/game/enemy/enemy-orange.png",
172,142),freezeImg:new ig.Image("media/graphics/game/freeze.png"),fireTimerTrigger:1E3,fireTimer:0,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.05,[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19]);
this.addAnim("hit",0.05,[37,38,39,40,41,42,43,44,45]);
this.addAnim("attack",0.05,[21,22,23,24,25,26,27,28,29,30,31,32,33,34,35]);
this.addAnim("dead",0.05,[47,48,49,50,51,52,53,54,55]);
this.addAnim("freeze",1,[0]);
this.currentAnim=this.anims.idle;
this.timer.set(1/this.attacksRate);
this.testPoints=
0;
this.oriPosX=this.pos.x
},update:function(){
this.parent();
this.pos.x=this.oriPosX-ig.game.screenPos;
this.currentWalkSpeed-=this.walkSpeed;
this.pos.x=this.mySpawn.pos.x+this.currentWalkSpeed;
this.dead||(this.ice?this.currentAnim=this.anims.freeze:("idle"==this.state&&(this.walkSpeed=this.defaultWalkSpeed,this.currentAnim.loopCount&&(this.currentAnim=this.anims.idle.rewind())),"attacking"==this.state&&(this.cooldown+=1/60,this.currentAnim.loopCount&&(this.currentAnim=this.anims.idle.rewind(),this.attackOnce=
!0),this.attackOnce&&this.cooldown>this.cdSeconds&&(this.currentAnim=this.anims.attack.rewind(),this.hitPlayer=!0,this.attackOnce=!1,this.cooldown=0,ig.game.spawnEntity(EntityLaser,this.pos.x,this.pos.y,{
alienType:!0,type:ig.Entity.TYPE.A,checkAgainst:ig.Entity.TYPE.B,vel:{
x:-250
},myAlien:this,zIndex:this.zIndex
}),ig.soundHandler.playSound(ig.soundHandler.SOUNDID.laser),this.fireTimer=0)),this.fireTimer++,this.fireTimer>this.fireTimerTrigger?(this.state="attacking",this.currentAnim.loopCount&&(this.state=
"idle",this.fireTimer=0)):this.state="idle"));
this.dead&&(this.type=ig.Entity.TYPE.NONE);
this.currentAnim.loopCount&&this.dead&&ig.game.removeEntity(this);
this.flickerTimer++;
this.flick&&(20<this.flickerTimer?(this.currentAnim.alpha=1,this.flick=!1):15<this.flickerTimer?this.currentAnim.alpha=0.5:10<this.flickerTimer?this.currentAnim.alpha=1:5<this.flickerTimer&&(this.currentAnim.alpha=0.5));
0>=this.health&&(this.type=ig.Entity.TYPE.NONE);
this.ice&&(this.walkSpeed=0,this.runOnce&&(this.iceTimer=0,
this.runOnce=!1),this.iceTimer++,300<this.iceTimer&&(this.ice=!1,this.runOnce=!0))
},draw:function(){
this.parent();
this.context=ig.system.context;
this.ice&&this.context.drawImage(this.freezeImg.data,this.pos.x+-40-ig.game.changeScreen,this.pos.y+-55)
},check:function(b){
b instanceof EntityLaser&&!b.alienType&&(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.damage),b.ice&&(this.ice=!0),this.currentAnim=this.anims.hit.rewind(),this.health--,1>this.health&&(this.type=ig.Entity.TYPE.NONE,this.kill()),
this.flick=!0,this.flickerTimer=0,b.kill());
b instanceof EntityMineExplosion&&this.kill();
b instanceof EntityRobot1&&(this.walkSpeed=0,this.state="attacking",this.hitPlayer&&5==this.currentAnim.frame&&(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.damage),b.currentAnim=b.anims.hit.rewind(),b.receiveDamage(1,this),b.flickerTimer.set(0.3),b.flick=!0,this.hitPlayer=!1));
b instanceof EntityRobot2&&(this.walkSpeed=0,this.state="attacking",this.hitPlayer&&5==this.currentAnim.frame&&(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.damage),
b.currentAnim=b.anims.hit.rewind(),b.receiveDamage(1,this),b.flickerTimer.set(0.3),b.flick=!0,this.hitPlayer=!1));
b instanceof EntityRobot3&&(this.walkSpeed=0,this.state="attacking",this.hitPlayer&&5==this.currentAnim.frame&&(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.damage),b.currentAnim=b.anims.hit.rewind(),b.receiveDamage(1,this),b.flickerTimer.set(0.3),b.flick=!0,this.hitPlayer=!1));
b instanceof EntityRobot4&&(this.walkSpeed=0,this.state="attacking",this.hitPlayer&&5==this.currentAnim.frame&&
(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.damage),b.currentAnim=b.anims.hit.rewind(),b.receiveDamage(1,this),b.flickerTimer.set(0.3),b.flick=!0,this.hitPlayer=!1))
},kill:function(){
this.checkAgainst=this.type=ig.Entity.TYPE.NONE;
this.currentAnim=this.anims.dead.rewind();
this.dead=!0;
this.deathOnce&&(ig.game.spawnEntity(EntityDeathEffect,this.pos.x+this.size.x/2+40,this.pos.y+this.size.y),ig.game.spawnEntity(EntityCoin,this.pos.x+this.size.x/2+40-20+35*Math.random()+ig.game.screenPos,this.pos.y+
this.size.y/2-20,{
zIndex:10050
}),ig.game.spawnEntity(EntityCoin,this.pos.x+this.size.x/2+40-20+35*Math.random()+ig.game.screenPos,this.pos.y+this.size.y/2-20,{
zIndex:10051
}),ig.game.enemiesKilled++,this.deathOnce=!1)
}
})
});
ig.baked=!0;

ig.module("game.entities.enemy-pink").requires("impact.entity").defines(function(){
EntityEnemyPink=ig.Entity.extend({
size:{
x:2,y:80
},offset:{
x:115,y:112
},type:ig.Entity.TYPE.A,checkAgainst:ig.Entity.TYPE.B,zIndex:600,timer:new ig.Timer,attackOnce:!0,hitPlayer:!1,state:"idle",dead:!1,flickerTimer:0,flickOnce:!0,deathOnce:!0,cooldown:0,ice:!1,runOnce:!0,iceTimer:0,attackRate:0.05,health:2,cdSeconds:1.5,_vel:{
x:-10,y:0
},maxVel:{
x:1E3,y:1E3
},defaultWalkSpeed:1,walkSpeed:1.9,currentWalkSpeed:0,animSheet:new ig.AnimationSheet("media/graphics/game/enemy/enemy-pink.png",
228,188),freezeImg:new ig.Image("media/graphics/game/freeze.png"),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.05,[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33]);
this.addAnim("attack",0.05,[35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52]);
this.addAnim("hit",0.05,[54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69]);
this.addAnim("dead",0.05,[71,72,73,74,75,76,77,78]);
this.addAnim("freeze",1,[0]);
this.currentAnim=this.anims.idle;
this.timer.set(1/
this.attacksRate);
this.testPoints=0;
this.oriPosX=this.pos.x
},update:function(){
this.parent();
this.pos.x=this.oriPosX-ig.game.screenPos;
this.currentWalkSpeed-=this.walkSpeed;
this.pos.x=this.mySpawn.pos.x+this.currentWalkSpeed;
this.dead||(this.ice?this.currentAnim=this.anims.freeze:("idle"==this.state&&(this.walkSpeed=this.defaultWalkSpeed,this.currentAnim.loopCount&&(this.currentAnim=this.anims.idle.rewind())),"attacking"==this.state&&(this.cooldown+=1/60,this.currentAnim.loopCount&&(this.currentAnim=
this.anims.idle.rewind(),this.attackOnce=!0),this.attackOnce&&this.cooldown>this.cdSeconds&&(this.currentAnim=this.anims.attack.rewind(),this.hitPlayer=!0,this.attackOnce=!1,this.cooldown=0),this.state="idle")));
this.dead&&(this.type=ig.Entity.TYPE.NONE);
this.currentAnim.loopCount&&this.dead&&ig.game.removeEntity(this);
this.flickerTimer++;
this.flick&&(20<this.flickerTimer?(this.currentAnim.alpha=1,this.flick=!1):15<this.flickerTimer?this.currentAnim.alpha=0.5:10<this.flickerTimer?this.currentAnim.alpha=
1:5<this.flickerTimer&&(this.currentAnim.alpha=0.5));
0>=this.health&&(this.type=ig.Entity.TYPE.NONE);
this.ice&&(this.walkSpeed=0,this.runOnce&&(this.iceTimer=0,this.runOnce=!1),this.iceTimer++,300<this.iceTimer&&(this.ice=!1,this.runOnce=!0))
},draw:function(){
this.parent();
this.context=ig.system.context;
this.ice&&this.context.drawImage(this.freezeImg.data,this.pos.x+-47-ig.game.changeScreen,this.pos.y+-65)
},check:function(b){
b instanceof EntityLaser&&(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.damage),
b.ice&&(this.ice=!0),this.currentAnim=this.anims.hit.rewind(),this.health--,1>this.health&&(this.type=ig.Entity.TYPE.NONE,this.kill()),this.flick=!0,this.flickerTimer=0,b.kill());
b instanceof EntityMineExplosion&&this.kill();
b instanceof EntityRobot1&&(this.walkSpeed=0,this.state="attacking",this.hitPlayer&&5==this.currentAnim.frame&&(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.damage),b.currentAnim=b.anims.hit.rewind(),b.receiveDamage(1,this),b.flickerTimer.set(0.3),b.flick=!0,this.hitPlayer=
!1));
b instanceof EntityRobot2&&(this.walkSpeed=0,this.state="attacking",this.hitPlayer&&5==this.currentAnim.frame&&(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.damage),b.currentAnim=b.anims.hit.rewind(),b.receiveDamage(1,this),b.flickerTimer.set(0.3),b.flick=!0,this.hitPlayer=!1));
b instanceof EntityRobot3&&(this.walkSpeed=0,this.state="attacking",this.hitPlayer&&5==this.currentAnim.frame&&(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.damage),b.currentAnim=b.anims.hit.rewind(),b.receiveDamage(1,
this),b.flickerTimer.set(0.3),b.flick=!0,this.hitPlayer=!1));
b instanceof EntityRobot4&&(this.walkSpeed=0,this.state="attacking",this.hitPlayer&&5==this.currentAnim.frame&&(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.damage),b.currentAnim=b.anims.hit.rewind(),b.receiveDamage(1,this),b.flickerTimer.set(0.3),b.flick=!0,this.hitPlayer=!1))
},kill:function(){
this.checkAgainst=this.type=ig.Entity.TYPE.NONE;
this.currentAnim=this.anims.dead.rewind();
this.dead=!0;
this.deathOnce&&(ig.game.spawnEntity(EntityDeathEffect,
this.pos.x,this.pos.y+this.size.y,{
myAlien:this
}),ig.game.spawnEntity(EntityCoin,this.pos.x+this.size.x/2+40-20+25*Math.random()+ig.game.screenPos,this.pos.y+this.size.y/2-20,{
zIndex:10050
}),ig.game.enemiesKilled++,this.deathOnce=!1)
}
})
});
ig.baked=!0;

ig.module("game.entities.enemy-purple").requires("impact.entity").defines(function(){
EntityEnemyPurple=ig.Entity.extend({
size:{
x:2,y:80
},offset:{
x:80,y:110
},type:ig.Entity.TYPE.A,checkAgainst:ig.Entity.TYPE.B,zIndex:600,timer:new ig.Timer,attackOnce:!0,hitPlayer:!1,state:"idle",dead:!1,flickerTimer:0,flickOnce:!0,deathOnce:!0,cooldown:0,ice:!1,runOnce:!0,iceTimer:0,attackRate:0.05,health:4,cdSeconds:1.2,_vel:{
x:-10,y:0
},maxVel:{
x:1E3,y:1E3
},defaultWalkSpeed:0.7,walkSpeed:2,currentWalkSpeed:0,animSheet:new ig.AnimationSheet("media/graphics/game/enemy/enemy-purple.png",
196,200),freezeImg:new ig.Image("media/graphics/game/freeze.png"),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.05,[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19]);
this.addAnim("hit",0.05,[49,50,51,52,53,54,55,56,57,58]);
this.addAnim("attack",0.05,[21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47]);
this.addAnim("dead",0.05,[60,61,62,63,64,65,66,67,68]);
this.addAnim("freeze",1,[0]);
this.currentAnim=this.anims.idle;
this.timer.set(1/this.attacksRate);

this.testPoints=0;
this.oriPosX=this.pos.x
},update:function(){
this.parent();
this.pos.x=this.oriPosX-ig.game.screenPos;
this.currentWalkSpeed-=this.walkSpeed;
this.pos.x=this.mySpawn.pos.x+this.currentWalkSpeed;
this.dead||(this.ice?this.currentAnim=this.anims.freeze:("idle"==this.state&&(this.walkSpeed=this.defaultWalkSpeed,this.currentAnim.loopCount&&(this.currentAnim=this.anims.idle.rewind())),"attacking"==this.state&&(this.cooldown+=1/60,this.currentAnim.loopCount&&(this.currentAnim=this.anims.idle.rewind(),
this.attackOnce=!0),this.attackOnce&&this.cooldown>this.cdSeconds&&(this.currentAnim=this.anims.attack.rewind(),this.hitPlayer=!0,this.attackOnce=!1,this.cooldown=0),this.state="idle")));
this.dead&&(this.type=ig.Entity.TYPE.NONE);
this.currentAnim.loopCount&&this.dead&&ig.game.removeEntity(this);
this.flickerTimer++;
this.flick&&(20<this.flickerTimer?(this.currentAnim.alpha=1,this.flick=!1):15<this.flickerTimer?this.currentAnim.alpha=0.5:10<this.flickerTimer?this.currentAnim.alpha=1:5<this.flickerTimer&&
(this.currentAnim.alpha=0.5));
0>=this.health&&(this.type=ig.Entity.TYPE.NONE);
this.ice&&(this.walkSpeed=0,this.runOnce&&(this.iceTimer=0,this.runOnce=!1),this.iceTimer++,300<this.iceTimer&&(this.ice=!1,this.runOnce=!0))
},draw:function(){
this.parent();
this.context=ig.system.context;
this.ice&&this.context.drawImage(this.freezeImg.data,this.pos.x+-35-ig.game.changeScreen,this.pos.y+-55)
},check:function(b){
b instanceof EntityLaser&&(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.damage),b.ice&&(this.ice=
!0),this.currentAnim=this.anims.hit.rewind(),this.health--,1>this.health&&(this.type=ig.Entity.TYPE.NONE,this.kill()),this.flick=!0,this.flickerTimer=0,b.kill());
b instanceof EntityMineExplosion&&this.kill();
b instanceof EntityRobot1&&(this.walkSpeed=0,this.state="attacking",this.hitPlayer&&5==this.currentAnim.frame&&(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.damage),b.currentAnim=b.anims.hit.rewind(),b.receiveDamage(10,this),b.flickerTimer.set(0.3),this.noCoin=b.flick=!0,this.hitPlayer=!1,
this.kill()));
b instanceof EntityRobot2&&(this.walkSpeed=0,this.state="attacking",this.hitPlayer&&5==this.currentAnim.frame&&(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.damage),b.currentAnim=b.anims.hit.rewind(),b.receiveDamage(10,this),b.flickerTimer.set(0.3),this.noCoin=b.flick=!0,this.hitPlayer=!1,this.kill()));
b instanceof EntityRobot3&&(this.walkSpeed=0,this.state="attacking",this.hitPlayer&&5==this.currentAnim.frame&&(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.damage),b.currentAnim=
b.anims.hit.rewind(),b.receiveDamage(10,this),b.flickerTimer.set(0.3),this.noCoin=b.flick=!0,this.hitPlayer=!1,this.kill()));
b instanceof EntityRobot4&&(this.walkSpeed=0,this.state="attacking",this.hitPlayer&&5==this.currentAnim.frame&&(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.damage),b.currentAnim=b.anims.hit.rewind(),b.receiveDamage(10,this),b.flickerTimer.set(0.3),this.noCoin=b.flick=!0,this.hitPlayer=!1,this.kill()))
},kill:function(){
this.checkAgainst=this.type=ig.Entity.TYPE.NONE;
this.currentAnim=
this.anims.dead.rewind();
this.dead=!0;
this.deathOnce&&!this.noCoin?(ig.game.spawnEntity(EntityDeathEffect,this.pos.x+this.size.x/2+40,this.pos.y+this.size.y),ig.game.spawnEntity(EntityCoin,this.pos.x+this.size.x/2+40-20+50*Math.random()+ig.game.screenPos,this.pos.y+this.size.y/2-20,{
zIndex:10050
}),ig.game.spawnEntity(EntityCoin,this.pos.x+this.size.x/2+40-20+50*Math.random()+ig.game.screenPos,this.pos.y+this.size.y/2-20,{
zIndex:10051
}),ig.game.spawnEntity(EntityCoin,this.pos.x+this.size.x/2+40-20+
50*Math.random()+ig.game.screenPos,this.pos.y+this.size.y/2-20,{
zIndex:10052
}),ig.game.spawnEntity(EntityCoin,this.pos.x+this.size.x/2+40-20+50*Math.random()+ig.game.screenPos,this.pos.y+this.size.y/2-20,{
zIndex:10052
}),ig.game.enemiesKilled++,this.deathOnce=!1):this.deathOnce&&this.noCoin&&(ig.game.spawnEntity(EntityDeathEffect,this.pos.x+this.size.x/2+40,this.pos.y+this.size.y),this.deathOnce=!1)
}
})
});
ig.baked=!0;

ig.module("game.entities.spawner").requires("impact.entity").defines(function(){
EntitySpawner=ig.Entity.extend({
size:{
x:100,y:100
},zIndex:500,spawnIndex:0,timer:new ig.Timer,spawnerID:0,spawnOnce:!0,spawnAmount:0,currentDifficultyTimer:0,tweenOnce:!0,textShowTime:0,showText:!0,showText1:!1,showText2:!1,wordAlpha1:0,wordPosY1:10,wordAlpha2:0,wordPosY2:10,spawnFrequency:0.4,difficulty:1,init:function(b,c,d){
this.parent(b,c,d);
ig.game.firstRun&&(this.proceedOnce=!0);
this.oriPosX=this.pos.x;
this.levelCount=
ig.game.levelCount;
switch(this.levelCount){
case 0:this.blueSpawn=5;
this.purpleSpawn=this.pinkSpawn=this.orangeSpawn=this.greenSpawn=0;
this.hardDifficultyTimer=this.mediumDifficultyTimer=9999999;
this.hardSpawnFrequency=this.mediumSpawnFrequency=this.easySpawnFrequency=0.1;
break;
case 1:this.blueSpawn=15;
this.purpleSpawn=this.pinkSpawn=this.orangeSpawn=this.greenSpawn=0;
this.mediumDifficultyTimer=1800;
this.hardDifficultyTimer=3600;
this.easySpawnFrequency=0.1;
this.hardSpawnFrequency=this.mediumSpawnFrequency=
0.2;
this.levelName=_STRINGS.Game.level1Name;
break;
case 2:this.blueSpawn=35;
this.greenSpawn=2;
this.purpleSpawn=this.pinkSpawn=this.orangeSpawn=0;
this.mediumDifficultyTimer=3E3;
this.hardDifficultyTimer=6E3;
this.easySpawnFrequency=0.1;
this.mediumSpawnFrequency=0.15;
this.hardSpawnFrequency=0.2;
this.levelName=_STRINGS.Game.level2Name;
break;
case 3:this.blueSpawn=40;
this.greenSpawn=3;
this.orangeSpawn=2;
this.purpleSpawn=this.pinkSpawn=0;
this.mediumDifficultyTimer=3E3;
this.hardDifficultyTimer=5E3;
this.easySpawnFrequency=
0.1;
this.mediumSpawnFrequency=0.2;
this.hardSpawnFrequency=0.25;
this.levelName=_STRINGS.Game.level3Name;
break;
case 4:this.blueSpawn=30;
this.greenSpawn=4;
this.pinkSpawn=this.orangeSpawn=5;
this.purpleSpawn=0;
this.mediumDifficultyTimer=2E3;
this.hardDifficultyTimer=5E3;
this.easySpawnFrequency=0.1;
this.mediumSpawnFrequency=0.2;
this.hardSpawnFrequency=0.4;
this.levelName=_STRINGS.Game.level4Name;
break;
case 5:this.orangeSpawn=this.greenSpawn=this.blueSpawn=0;
this.pinkSpawn=120;
this.purpleSpawn=0;
this.mediumDifficultyTimer=
3600;
this.hardDifficultyTimer=7E3;
this.easySpawnFrequency=0.1;
this.mediumSpawnFrequency=0.2;
this.hardSpawnFrequency=0.45;
this.levelName=_STRINGS.Game.level5Name;
break;
case 6:this.blueSpawn=40;
this.greenSpawn=10;
this.orangeSpawn=0;
this.pinkSpawn=50;
this.purpleSpawn=5;
this.mediumDifficultyTimer=3E3;
this.hardDifficultyTimer=6E3;
this.easySpawnFrequency=0.1;
this.mediumSpawnFrequency=0.2;
this.hardSpawnFrequency=0.3;
this.levelName=_STRINGS.Game.level6Name;
break;
case 7:this.greenSpawn=this.blueSpawn=20;
this.orangeSpawn=
0;
this.pinkSpawn=5;
this.purpleSpawn=20;
this.mediumDifficultyTimer=5E3;
this.hardDifficultyTimer=7200;
this.easySpawnFrequency=0.07;
this.mediumSpawnFrequency=0.18;
this.hardSpawnFrequency=0.25;
this.levelName=_STRINGS.Game.level7Name;
break;
case 8:this.blueSpawn=1;
this.greenSpawn=2;
this.orangeSpawn=4;
this.pinkSpawn=10;
this.purpleSpawn=40;
this.mediumDifficultyTimer=5E3;
this.hardDifficultyTimer=7E3;
this.easySpawnFrequency=0.2;
this.mediumSpawnFrequency=0.3;
this.hardSpawnFrequency=0.35;
this.levelName=_STRINGS.Game.level8Name;

break;
case 9:this.blueSpawn=10;
this.greenSpawn=20;
this.orangeSpawn=30;
this.pinkSpawn=40;
this.purpleSpawn=50;
this.mediumDifficultyTimer=5E3;
this.hardDifficultyTimer=7E3;
this.easySpawnFrequency=0.1;
this.mediumSpawnFrequency=0.2;
this.hardSpawnFrequency=0.35;
this.levelName=_STRINGS.Game.level9Name;
break;
case 10:this.orangeSpawn=this.greenSpawn=this.blueSpawn=0;
this.pinkSpawn=200;
this.purpleSpawn=0;
this.mediumDifficultyTimer=3600;
this.hardDifficultyTimer=7200;
this.easySpawnFrequency=0.15;
this.mediumSpawnFrequency=
0.3;
this.hardSpawnFrequency=0.42;
this.levelName=_STRINGS.Game.level10Name;
break;
case 11:this.blueSpawn=100;
this.greenSpawn=20;
this.orangeSpawn=50;
this.pinkSpawn=20;
this.purpleSpawn=10;
this.mediumDifficultyTimer=5E3;
this.hardDifficultyTimer=7200;
this.easySpawnFrequency=0.1;
this.mediumSpawnFrequency=0.2;
this.hardSpawnFrequency=0.35;
this.levelName=_STRINGS.Game.level11Name;
break;
case 12:this.blueSpawn=60;
this.orangeSpawn=this.greenSpawn=10;
this.pinkSpawn=25;
this.purpleSpawn=150;
this.mediumDifficultyTimer=
5E3;
this.hardDifficultyTimer=8E3;
this.easySpawnFrequency=0.1;
this.mediumSpawnFrequency=0.15;
this.hardSpawnFrequency=0.4;
this.levelName=_STRINGS.Game.level12Name;
break;
case 13:this.blueSpawn=35;
this.greenSpawn=50;
this.pinkSpawn=this.orangeSpawn=20;
this.purpleSpawn=10;
this.mediumDifficultyTimer=3E3;
this.hardDifficultyTimer=5E3;
this.easySpawnFrequency=0.4;
this.mediumSpawnFrequency=0.5;
this.hardSpawnFrequency=0.7;
this.levelName=_STRINGS.Game.level13Name;
break;
case 14:this.blueSpawn=40;
this.greenSpawn=
20;
this.orangeSpawn=50;
this.pinkSpawn=20;
this.purpleSpawn=50;
this.mediumDifficultyTimer=3500;
this.hardDifficultyTimer=6500;
this.easySpawnFrequency=0.2;
this.mediumSpawnFrequency=0.4;
this.hardSpawnFrequency=0.9;
this.levelName=_STRINGS.Game.level14Name;
break;
case 15:this.orangeSpawn=this.greenSpawn=this.blueSpawn=100;
this.pinkSpawn=200;
this.purpleSpawn=60;
this.mediumDifficultyTimer=5E3;
this.hardDifficultyTimer=1E4;
this.easySpawnFrequency=0.25;
this.mediumSpawnFrequency=0.4;
this.hardSpawnFrequency=1;
this.levelName=
_STRINGS.Game.level15Name;
break;
default:alert("Something has gone wrong!")
}this.maxSpawn=this.blueSpawn+this.greenSpawn+this.orangeSpawn+this.pinkSpawn+this.purpleSpawn;
this.timer.set(1*(1/this.spawnFrequency))
},update:function(){
this.parent();
if(ig.game.firstRun){
if(!ig.game.dialogMode&&(this.pos.x=this.oriPosX-ig.game.screenPos,this.currentDifficultyTimer++,this.spawnFrequency=this.currentDifficultyTimer>this.hardDifficultyTimer?this.hardSpawnFrequency:this.currentDifficultyTimer>this.mediumDifficultyTimer?
this.mediumSpawnFrequency:this.easySpawnFrequency,0<this.timer.delta()&&(this.spawnOnce=!0),this.spawnOnce)){
var b=Math.random(),c=1*(1/this.spawnFrequency),d=!1,g="";
if(this.stopSpawning){
var b=ig.game.getEntitiesByType(EntityEnemyBlue).length,c=ig.game.getEntitiesByType(EntityEnemyOrange).length,d=ig.game.getEntitiesByType(EntityEnemyGreen).length,g=ig.game.getEntitiesByType(EntityEnemyPink).length,j=ig.game.getEntitiesByType(EntityEnemyPurple).length;
0>=b&&0>=c&&0>=d&&0>=g&&0>=j&&0<ig.game.health&&
this.proceedOnce&&(ig.game.tutorialLevelCompleteCheck=!0,ig.game.getEntitiesByType(EntityTutorial)[0].proceed=12,ig.game.dialogMode=!0,this.proceedOnce=ig.game.getEntitiesByType(EntityTutorial)[0].laneGlow=!1)
}else{
0<this.blueSpawn&&(j=!0);
for(var n=0<this.orangeSpawn?!0:!1,z=0<this.greenSpawn?!0:!1,r=0<this.pinkSpawn?!0:!1,x=0<this.purpleSpawn?!0:!1;
!d;
){
var s=Math.random();
0.4>s?j&&(g="blue",d=!0):0.55>s?n&&(g="orange",d=!0):0.85>s?r&&(g="pink",d=!0):0.95>s?x&&(g="purple",d=!0):z&&(g="green",d=
!0)
}if(0.25>b)switch(g){
case "blue":ig.game.spawnEntity(EntityEnemyBlue,this.pos.x,this.pos.y,{
zIndex:this.zIndex+this.spawnIndex+7,mySpawn:this
});
this.blueSpawn--;
this.timer.set(c);
break;
case "orange":ig.game.spawnEntity(EntityEnemyOrange,this.pos.x,this.pos.y,{
zIndex:this.zIndex+this.spawnIndex+7,mySpawn:this
});
this.orangeSpawn--;
this.timer.set(c);
break;
case "pink":ig.game.spawnEntity(EntityEnemyPink,this.pos.x,this.pos.y,{
zIndex:this.zIndex+this.spawnIndex+7,mySpawn:this
});
this.pinkSpawn--;
this.timer.set(c);

break;
case "purple":ig.game.spawnEntity(EntityEnemyPurple,this.pos.x,this.pos.y,{
zIndex:this.zIndex+this.spawnIndex+7,mySpawn:this
});
this.purpleSpawn--;
this.timer.set(c);
break;
case "green":ig.game.spawnEntity(EntityEnemyGreen,this.pos.x,this.pos.y,{
zIndex:this.zIndex+this.spawnIndex+7,mySpawn:this
}),this.greenSpawn--,this.timer.set(c)
}else if(0.5>b)switch(g){
case "blue":ig.game.spawnEntity(EntityEnemyBlue,this.pos.x,2*this.pos.y+20,{
zIndex:this.zIndex+this.spawnIndex+107,mySpawn:this
});
this.blueSpawn--;

this.timer.set(c);
break;
case "orange":ig.game.spawnEntity(EntityEnemyOrange,this.pos.x,2*this.pos.y+20,{
zIndex:this.zIndex+this.spawnIndex+107,mySpawn:this
});
this.orangeSpawn--;
this.timer.set(c);
break;
case "pink":ig.game.spawnEntity(EntityEnemyPink,this.pos.x,2*this.pos.y+20,{
zIndex:this.zIndex+this.spawnIndex+107,mySpawn:this
});
this.pinkSpawn--;
this.timer.set(c);
break;
case "purple":ig.game.spawnEntity(EntityEnemyPurple,this.pos.x,2*this.pos.y+20,{
zIndex:this.zIndex+this.spawnIndex+107,mySpawn:this
});

this.purpleSpawn--;
this.timer.set(c);
break;
case "green":ig.game.spawnEntity(EntityEnemyGreen,this.pos.x,2*this.pos.y+20,{
zIndex:this.zIndex+this.spawnIndex+107,mySpawn:this
}),this.greenSpawn--,this.timer.set(c)
}else if(0.75>b)switch(g){
case "blue":ig.game.spawnEntity(EntityEnemyBlue,this.pos.x,3*this.pos.y+40,{
zIndex:this.zIndex+this.spawnIndex+207,mySpawn:this
});
this.blueSpawn--;
this.timer.set(c);
break;
case "orange":ig.game.spawnEntity(EntityEnemyOrange,this.pos.x,3*this.pos.y+40,{
zIndex:this.zIndex+
this.spawnIndex+207,mySpawn:this
});
this.orangeSpawn--;
this.timer.set(c);
break;
case "pink":ig.game.spawnEntity(EntityEnemyPink,this.pos.x,3*this.pos.y+40,{
zIndex:this.zIndex+this.spawnIndex+207,mySpawn:this
});
this.pinkSpawn--;
this.timer.set(c);
break;
case "purple":ig.game.spawnEntity(EntityEnemyPurple,this.pos.x,3*this.pos.y+40,{
zIndex:this.zIndex+this.spawnIndex+207,mySpawn:this
});
this.purpleSpawn--;
this.timer.set(c);
break;
case "green":ig.game.spawnEntity(EntityEnemyGreen,this.pos.x,3*this.pos.y+40,
{
zIndex:this.zIndex+this.spawnIndex+207,mySpawn:this
}),this.greenSpawn--,this.timer.set(c)
}else switch(g){
case "blue":ig.game.spawnEntity(EntityEnemyBlue,this.pos.x,4*this.pos.y+60,{
zIndex:this.zIndex+this.spawnIndex+307,mySpawn:this
});
this.blueSpawn--;
this.timer.set(c);
break;
case "orange":ig.game.spawnEntity(EntityEnemyOrange,this.pos.x,4*this.pos.y+60,{
zIndex:this.zIndex+this.spawnIndex+307,mySpawn:this
});
this.orangeSpawn--;
this.timer.set(c);
break;
case "pink":ig.game.spawnEntity(EntityEnemyPink,
this.pos.x,4*this.pos.y+60,{
zIndex:this.zIndex+this.spawnIndex+307,mySpawn:this
});
this.pinkSpawn--;
this.timer.set(c);
break;
case "purple":ig.game.spawnEntity(EntityEnemyPurple,this.pos.x,4*this.pos.y+60,{
zIndex:this.zIndex+this.spawnIndex+307,mySpawn:this
});
this.purpleSpawn--;
this.timer.set(c);
break;
case "green":ig.game.spawnEntity(EntityEnemyGreen,this.pos.x,4*this.pos.y+60,{
zIndex:this.zIndex+this.spawnIndex+307,mySpawn:this
}),this.greenSpawn--,this.timer.set(c)
}this.spawnAmount++
}this.spawnAmount>=
this.maxSpawn&&(this.stopSpawning=!0);
this.spawnIndex++;
this.spawnOnce=!1
}
}else if(!ig.game.dialogMode&&(this.pos.x=this.oriPosX-ig.game.screenPos,this.currentDifficultyTimer++,this.spawnFrequency=this.currentDifficultyTimer>this.hardDifficultyTimer?this.hardSpawnFrequency:this.currentDifficultyTimer>this.mediumDifficultyTimer?this.mediumSpawnFrequency:this.easySpawnFrequency,0<this.timer.delta()&&(this.spawnOnce=!0),this.spawnOnce)){
b=Math.random();
c=1*(1/this.spawnFrequency);
d=!1;
g="";
if(this.stopSpawning)b=
ig.game.getEntitiesByType(EntityEnemyBlue).length,c=ig.game.getEntitiesByType(EntityEnemyOrange).length,d=ig.game.getEntitiesByType(EntityEnemyGreen).length,g=ig.game.getEntitiesByType(EntityEnemyPink).length,j=ig.game.getEntitiesByType(EntityEnemyPurple).length,0>=b&&0>=c&&0>=d&&0>=g&&0>=j&&0<ig.game.health&&(ig.game.levelCompleteCheck=!0);
else{
0<this.blueSpawn&&(j=!0);
n=0<this.orangeSpawn?!0:!1;
z=0<this.greenSpawn?!0:!1;
r=0<this.pinkSpawn?!0:!1;
for(x=0<this.purpleSpawn?!0:!1;
!d;
)s=Math.random(),
0.4>s?j&&(g="blue",d=!0):0.55>s?n&&(g="orange",d=!0):0.85>s?r&&(g="pink",d=!0):0.95>s?x&&(g="purple",d=!0):z&&(g="green",d=!0);
if(0.25>b)switch(g){
case "blue":ig.game.spawnEntity(EntityEnemyBlue,this.pos.x,this.pos.y,{
zIndex:this.zIndex+this.spawnIndex+7,mySpawn:this
});
this.blueSpawn--;
this.timer.set(c);
break;
case "orange":ig.game.spawnEntity(EntityEnemyOrange,this.pos.x,this.pos.y,{
zIndex:this.zIndex+this.spawnIndex+7,mySpawn:this
});
this.orangeSpawn--;
this.timer.set(c);
break;
case "pink":ig.game.spawnEntity(EntityEnemyPink,
this.pos.x,this.pos.y,{
zIndex:this.zIndex+this.spawnIndex+7,mySpawn:this
});
this.pinkSpawn--;
this.timer.set(c);
break;
case "purple":ig.game.spawnEntity(EntityEnemyPurple,this.pos.x,this.pos.y,{
zIndex:this.zIndex+this.spawnIndex+7,mySpawn:this
});
this.purpleSpawn--;
this.timer.set(c);
break;
case "green":ig.game.spawnEntity(EntityEnemyGreen,this.pos.x,this.pos.y,{
zIndex:this.zIndex+this.spawnIndex+7,mySpawn:this
}),this.greenSpawn--,this.timer.set(c)
}else if(0.5>b)switch(g){
case "blue":ig.game.spawnEntity(EntityEnemyBlue,
this.pos.x,2*this.pos.y+20,{
zIndex:this.zIndex+this.spawnIndex+107,mySpawn:this
});
this.blueSpawn--;
this.timer.set(c);
break;
case "orange":ig.game.spawnEntity(EntityEnemyOrange,this.pos.x,2*this.pos.y+20,{
zIndex:this.zIndex+this.spawnIndex+107,mySpawn:this
});
this.orangeSpawn--;
this.timer.set(c);
break;
case "pink":ig.game.spawnEntity(EntityEnemyPink,this.pos.x,2*this.pos.y+20,{
zIndex:this.zIndex+this.spawnIndex+107,mySpawn:this
});
this.pinkSpawn--;
this.timer.set(c);
break;
case "purple":ig.game.spawnEntity(EntityEnemyPurple,
this.pos.x,2*this.pos.y+20,{
zIndex:this.zIndex+this.spawnIndex+107,mySpawn:this
});
this.purpleSpawn--;
this.timer.set(c);
break;
case "green":ig.game.spawnEntity(EntityEnemyGreen,this.pos.x,2*this.pos.y+20,{
zIndex:this.zIndex+this.spawnIndex+107,mySpawn:this
}),this.greenSpawn--,this.timer.set(c)
}else if(0.75>b)switch(g){
case "blue":ig.game.spawnEntity(EntityEnemyBlue,this.pos.x,3*this.pos.y+40,{
zIndex:this.zIndex+this.spawnIndex+207,mySpawn:this
});
this.blueSpawn--;
this.timer.set(c);
break;
case "orange":ig.game.spawnEntity(EntityEnemyOrange,
this.pos.x,3*this.pos.y+40,{
zIndex:this.zIndex+this.spawnIndex+207,mySpawn:this
});
this.orangeSpawn--;
this.timer.set(c);
break;
case "pink":ig.game.spawnEntity(EntityEnemyPink,this.pos.x,3*this.pos.y+40,{
zIndex:this.zIndex+this.spawnIndex+207,mySpawn:this
});
this.pinkSpawn--;
this.timer.set(c);
break;
case "purple":ig.game.spawnEntity(EntityEnemyPurple,this.pos.x,3*this.pos.y+40,{
zIndex:this.zIndex+this.spawnIndex+207,mySpawn:this
});
this.purpleSpawn--;
this.timer.set(c);
break;
case "green":ig.game.spawnEntity(EntityEnemyGreen,
this.pos.x,3*this.pos.y+40,{
zIndex:this.zIndex+this.spawnIndex+207,mySpawn:this
}),this.greenSpawn--,this.timer.set(c)
}else switch(g){
case "blue":ig.game.spawnEntity(EntityEnemyBlue,this.pos.x,4*this.pos.y+60,{
zIndex:this.zIndex+this.spawnIndex+307,mySpawn:this
});
this.blueSpawn--;
this.timer.set(c);
break;
case "orange":ig.game.spawnEntity(EntityEnemyOrange,this.pos.x,4*this.pos.y+60,{
zIndex:this.zIndex+this.spawnIndex+307,mySpawn:this
});
this.orangeSpawn--;
this.timer.set(c);
break;
case "pink":ig.game.spawnEntity(EntityEnemyPink,
this.pos.x,4*this.pos.y+60,{
zIndex:this.zIndex+this.spawnIndex+307,mySpawn:this
});
this.pinkSpawn--;
this.timer.set(c);
break;
case "purple":ig.game.spawnEntity(EntityEnemyPurple,this.pos.x,4*this.pos.y+60,{
zIndex:this.zIndex+this.spawnIndex+307,mySpawn:this
});
this.purpleSpawn--;
this.timer.set(c);
break;
case "green":ig.game.spawnEntity(EntityEnemyGreen,this.pos.x,4*this.pos.y+60,{
zIndex:this.zIndex+this.spawnIndex+307,mySpawn:this
}),this.greenSpawn--,this.timer.set(c)
}this.spawnAmount++
}this.spawnAmount>=
this.maxSpawn&&(this.stopSpawning=!0);
this.spawnIndex++;
this.spawnOnce=!1
}
},draw:function(){
this.parent();
if(!ig.game.firstRun){
this.showText&&this.textShowTime++;
60>this.textShowTime?this.showText2=this.showText1=!1:300>this.textShowTime?this.showText1=!0:540>this.textShowTime?(this.showText1=!1,this.showText2=!0):this.showText=this.showText2=this.showText1=!1;
this.showText1?this.tween({
wordPosY1:70,wordAlpha1:1
},0.5,{
easing:ig.Tween.Easing.Cubic.EaseOut
}).start():this.tween({
wordPosY1:35,wordAlpha1:0
},
0.5,{
easing:ig.Tween.Easing.Cubic.EaseOut
}).start();
this.showText2?this.tween({
wordPosY2:70,wordAlpha2:1
},0.5,{
easing:ig.Tween.Easing.Cubic.EaseOut
}).start():this.tween({
wordPosY2:35,wordAlpha2:0
},0.5,{
easing:ig.Tween.Easing.Cubic.EaseOut
}).start();
var b=ig.system.context;
b.font="40px myriadpro";
b.textAlign="center";
b.fillStyle="#000000";
b.globalAlpha=this.wordAlpha1;
b.fillStyle="#ffffff";
b.fillText(_STRINGS.Game.level+ig.game.levelCount,335,10+this.wordPosY1);
b.globalAlpha=1;
b.font="30px myriadpro";

b.textAlign="center";
b.fillStyle="#000000";
b.globalAlpha=this.wordAlpha2;
b.fillStyle="#ffffff";
b.fillText(this.levelName,335,10+this.wordPosY2);
b.globalAlpha=1
}
}
})
});
ig.baked=!0;

ig.module("game.entities.death-effect").requires("impact.entity").defines(function(){
EntityDeathEffect=ig.Entity.extend({
size:{
x:238,y:182
},zIndex:2E3,animSheet:new ig.AnimationSheet("media/graphics/game/death-effect.png",238,182),init:function(b,c,d){
this.parent(b,c,d);
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.explosion);
this.pos.y-=this.size.y;
this.oriPosX=this.pos.x;
this.screenPos=ig.game.screenPos-70;
this.changePos=ig.game.screenPos-this.screenPos;
this.pos.x=this.oriPosX-this.changePos;

this.addAnim("idle",0.05,[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19]);
this.currentAnim=this.anims.idle
},update:function(){
this.parent();
this.changePos=ig.game.screenPos-this.screenPos;
this.pos.x=this.oriPosX-this.changePos;
this.currentAnim.loopCount&&this.kill()
}
})
});
ig.baked=!0;

ig.module("game.entities.prop").requires("impact.entity").defines(function(){
EntityProp=ig.Entity.extend({
size:{
x:50,y:50
},houseImage:new ig.Image("media/graphics/game/house.png"),signImage:new ig.Image("media/graphics/game/sign.png"),zIndex:1600,init:function(b,c,d){
this.parent(b,c,d)
},update:function(){
this.parent()
},draw:function(){
this.context=ig.system.context;
this.context.drawImage(this.houseImage.data,this.pos.x-130-ig.game.screen.x-ig.game.screenPos,this.pos.y);
this.context.drawImage(this.signImage.data,
this.pos.x+320-ig.game.screen.x-ig.game.screenPos,this.pos.y+400);
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.placement-grid").requires("impact.entity").defines(function(){
EntityPlacementGrid=ig.Entity.extend({
size:{
x:80,y:80
},offset:{
x:30,y:90
},type:ig.Entity.TYPE.B,checkAgainst:ig.Entity.TYPE.A,zIndex:1E4,robotzIndex:500,animSheet:new ig.AnimationSheet("media/graphics/game/robot/robot1.png",152,166),robot1:new ig.AnimationSheet("media/graphics/game/robot/robot1.png",152,166),robot2:new ig.AnimationSheet("media/graphics/game/robot/robot2.png",164,193),robot3:new ig.AnimationSheet("media/graphics/game/robot/robot3.png",
154,173),robot4:new ig.AnimationSheet("media/graphics/game/robot/robot4.png",164,193),mine:new ig.AnimationSheet("media/graphics/game/robot/mine.png",82,39),codeRed:!1,maxDestroyTimer:100,destroyTimer:0,destroyRobot:!1,destroyText:!1,init:function(b,c,d){
this.parent(b,c,d);
this.oriPosX=this.pos.x;
this.buttonRobot1=ig.game.getEntitiesByType(EntityButtonRobot1)[0];
this.buttonRobot2=ig.game.getEntitiesByType(EntityButtonRobot2)[0];
this.buttonRobot3=ig.game.getEntitiesByType(EntityButtonRobot3)[0];
this.buttonRobot4=
ig.game.getEntitiesByType(EntityButtonRobot4)[0];
this.buttonRobot5=ig.game.getEntitiesByType(EntityButtonRobot5)[0]
},update:function(){
this.parent();
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0];
this.placed&&0<this.destroyTimer&&(this.pointer.pos.x<this.pos.x||this.pointer.pos.x>this.pos.x+this.size.x||this.pointer.pos.y<this.pos.y||this.pointer.pos.y>this.pos.y+this.size.y)&&this.released();
this.destroyRobot&&(this.placed.kill(),this.destroyText=this.destroyRobot=!1);
if(this.enemy&&(this.pos.x>
this.enemy.pos.x+this.size.x||this.enemy.dead))this.codeRed=!1,this.enemy=null;
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0];
this.buttonRobot1=ig.game.getEntitiesByType(EntityButtonRobot1)[0];
this.buttonRobot2=ig.game.getEntitiesByType(EntityButtonRobot2)[0];
this.buttonRobot3=ig.game.getEntitiesByType(EntityButtonRobot3)[0];
this.buttonRobot4=ig.game.getEntitiesByType(EntityButtonRobot4)[0];
this.buttonRobot5=ig.game.getEntitiesByType(EntityButtonRobot5)[0];
this.pos.x=this.oriPosX-ig.game.screenPos;

this.buttonRobot1.selected&&!this.placed&&(!this.codeRed&&null!=this.pointer&&this.pointer.hoveringItem==this&&!this.pointer.firstClick)&&(this.animSheet=this.robot1,this.offset.x=30,this.offset.y=90,this.addAnim("idle",0.05,[0]),this.currentAnim=this.anims.idle,this.currentAnim.alpha=0.3);
this.buttonRobot2.selected&&!this.placed&&(!this.codeRed&&null!=this.pointer&&this.pointer.hoveringItem==this&&!this.pointer.firstClick)&&(this.animSheet=this.robot2,this.offset.x=45,this.offset.y=116,this.addAnim("idle",
0.05,[0]),this.currentAnim=this.anims.idle,this.currentAnim.alpha=0.3);
this.buttonRobot3.selected&&!this.placed&&(!this.codeRed&&null!=this.pointer&&this.pointer.hoveringItem==this&&!this.pointer.firstClick)&&(this.animSheet=this.robot3,this.offset.x=45,this.offset.y=95,this.addAnim("idle",0.05,[0]),this.currentAnim=this.anims.idle,this.currentAnim.alpha=0.3);
this.buttonRobot4.selected&&!this.placed&&(!this.codeRed&&null!=this.pointer&&this.pointer.hoveringItem==this&&!this.pointer.firstClick)&&(this.animSheet=
this.robot4,this.offset.x=40,this.offset.y=95,this.addAnim("idle",0.05,[0]),this.currentAnim=this.anims.idle,this.currentAnim.alpha=0.3);
this.buttonRobot5.selected&&!this.placed&&(!this.codeRed&&null!=this.pointer&&this.pointer.hoveringItem==this&&!this.pointer.firstClick)&&(this.animSheet=this.mine,this.offset.x=0,this.offset.y=-30,this.addAnim("idle",0.05,[0]),this.currentAnim=this.anims.idle,this.currentAnim.alpha=0.3);
this.placed&&this.placed._killed&&(this.placed=null)
},clicked:function(){
this.destroyTimer=
0;
this.startDestroyTimer=!0
},clicking:function(){
this.placed&&!this.destroyRobot&&this.startDestroyTimer&&(this.destroyTimer++,this.destroyText=!0,this.destroyTimer>this.maxDestroyTimer&&(this.destroyText=!1,this.destroyRobot=!0))
},released:function(){
this.destroyTimer=0;
this.startDestroyTimer=!1;
this.buttonRobot1.selected&&!this.placed&&!this.codeRed&&(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.build),this.placed=ig.game.spawnEntity(EntityRobot1,this.pos.x+ig.game.screenPos,this.pos.y,{
zIndex:this.robotzIndex,
lane:this.lane
}),this.buttonRobot1.selected=!1,this.buttonRobot1.cooldown=0,this.buttonRobot1.locked=!0,this.idle(),ig.game.money-=this.buttonRobot1.requiredCost,ig.game.moneySpent-=this.buttonRobot1.requiredCost,ig.game.robotBuilt++);
this.buttonRobot2.selected&&!this.placed&&!this.codeRed&&(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.build),this.placed=ig.game.spawnEntity(EntityRobot2,this.pos.x+ig.game.screenPos,this.pos.y,{
zIndex:this.robotzIndex
}),this.buttonRobot2.selected=!1,this.buttonRobot2.cooldown=
0,this.buttonRobot2.locked=!0,this.idle(),ig.game.money-=this.buttonRobot2.requiredCost,ig.game.moneySpent-=this.buttonRobot2.requiredCost,ig.game.robotBuilt++);
this.buttonRobot3.selected&&!this.placed&&!this.codeRed&&(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.build),this.placed=ig.game.spawnEntity(EntityRobot3,this.pos.x+ig.game.screenPos,this.pos.y,{
zIndex:this.robotzIndex,lane:this.lane
}),this.buttonRobot3.selected=!1,this.buttonRobot3.cooldown=0,this.buttonRobot3.locked=!0,this.idle(),
ig.game.money-=this.buttonRobot3.requiredCost,ig.game.moneySpent-=this.buttonRobot3.requiredCost,ig.game.robotBuilt++);
this.buttonRobot4.selected&&!this.placed&&!this.codeRed&&(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.build),this.placed=ig.game.spawnEntity(EntityRobot4,this.pos.x+ig.game.screenPos,this.pos.y,{
zIndex:this.robotzIndex,lane:this.lane
}),this.buttonRobot4.selected=!1,this.buttonRobot4.cooldown=0,this.buttonRobot4.locked=!0,this.idle(),ig.game.money-=this.buttonRobot4.requiredCost,
ig.game.moneySpent-=this.buttonRobot4.requiredCost,ig.game.robotBuilt++);
this.buttonRobot5.selected&&!this.placed&&!this.codeRed&&(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.build),this.placed=ig.game.spawnEntity(EntityMine,this.pos.x+ig.game.screenPos,this.pos.y,{
zIndex:this.robotzIndex
}),this.buttonRobot5.selected=!1,this.buttonRobot5.cooldown=0,this.buttonRobot5.locked=!0,this.idle(),ig.game.money-=this.buttonRobot5.requiredCost,ig.game.moneySpent-=this.buttonRobot5.requiredCost,ig.game.robotBuilt++)
},
draw:function(){
this.parent();
this.buttonRobot1=ig.game.getEntitiesByType(EntityButtonRobot1)[0];
this.buttonRobot2=ig.game.getEntitiesByType(EntityButtonRobot2)[0];
this.buttonRobot3=ig.game.getEntitiesByType(EntityButtonRobot3)[0];
this.buttonRobot4=ig.game.getEntitiesByType(EntityButtonRobot4)[0];
this.buttonRobot5=ig.game.getEntitiesByType(EntityButtonRobot5)[0];
var b=ig.system.context;
if((this.buttonRobot1.selected||this.buttonRobot2.selected||this.buttonRobot3.selected||this.buttonRobot4.selected||
this.buttonRobot5.selected)&&!this.placed)b.fillStyle=this.codeRed?"#ff6200":"#12ff00",b.globalAlpha=0.1,b.fillRect(this.pos.x,this.pos.y,this.size.x,this.size.y),b.globalAlpha=1;
0<this.destroyTimer&&this.destroyText&&(b.fillStyle="#000000",b.font="20px myriadpro",b.textAlign="center",b.fillText(_STRINGS.Game.destroyIn,this.pos.x+this.size.x/2,this.pos.y-20),b.fillText((Math.floor((this.maxDestroyTimer-this.destroyTimer)/6)/10).toFixed(1),this.pos.x+this.size.x/2,this.pos.y))
},check:function(b){
b instanceof
EntityEnemyBlue&&(this.codeRed=!0,this.enemy=b);
b instanceof EntityEnemyPink&&(this.codeRed=!0,this.enemy=b);
b instanceof EntityEnemyOrange&&(this.codeRed=!0,this.enemy=b);
b instanceof EntityEnemyGreen&&(this.codeRed=!0,this.enemy=b);
b instanceof EntityEnemyPurple&&(this.codeRed=!0,this.enemy=b)
},idle:function(){
this.currentAnim=null
}
})
});
ig.baked=!0;

ig.module("game.entities.button.button-robot1").requires("impact.entity").defines(function(){
EntityButtonRobot1=ig.Entity.extend({
size:{
x:65,y:68
},zIndex:2E3,type:ig.Entity.TYPE.B,selected:!1,cooldown:1,buttonOn:new ig.Image("media/graphics/game/buttons/button-robot1.png"),buttonOff:new ig.Image("media/graphics/game/buttons/button-robot1a.png"),locked:!1,coinImg:new ig.Image("media/graphics/game/coin.png"),coinScaleX:20,coinScaleY:22,idleTween:!0,switchTween:!1,tweenOnce:!0,textPosY:-60,textAlpha:0,
tweenOnce:!0,requiredCost:200,cdSeconds:2,firstCooldown:7,init:function(b,c,d){
this.parent(b,c,d);
this.oriPosX=this.pos.x;
this.locked=!0;
this.cooldown=0;
this.initialCooldownSequence=!0
},update:function(){
this.parent();
this.pos.x=this.oriPosX+ig.game.screen.x;
ig.game.dialogMode||(this.locked?this.initialCooldownSequence?(this.cooldown+=1/60/this.firstCooldown,1<=this.cooldown&&(this.initialCooldownSequence=this.locked=!1)):(this.cooldown+=1/60/this.cdSeconds,1<=this.cooldown&&(this.locked=!1)):this.cooldown=
1)
},clicked:function(){
this.robotButton2=ig.game.getEntitiesByType(EntityButtonRobot2)[0];
this.robotButton3=ig.game.getEntitiesByType(EntityButtonRobot3)[0];
this.robotButton4=ig.game.getEntitiesByType(EntityButtonRobot4)[0];
this.robotButton5=ig.game.getEntitiesByType(EntityButtonRobot5)[0];
ig.game.money>=this.requiredCost?(this.robotButton2.selected&&this.robotButton2.clicked(),this.robotButton3.selected&&this.robotButton3.clicked(),this.robotButton4.selected&&this.robotButton4.clicked(),this.robotButton5.selected&&
this.robotButton5.clicked(),this.locked||(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button),this.selected?this.selected&&(this.selected=!1,this.something=0):(this.selected=!0,this.something=0))):console.log("not enough cash")
},released:function(){

},draw:function(){
this.parent();
var b=ig.system.context;
0>=this.size.y||0>=this.size.x||0>=this.cooldown?(b.drawImage(this.coinImg.data,this.pos.x,this.pos.y-25,this.coinScaleX,this.coinScaleY),ig.game.money<this.requiredCost?b.drawImage(this.buttonOff.data,
this.pos.x-ig.game.changeScreen,this.pos.y):ig.game.money>=this.requiredCost&&(b.drawImage(this.buttonOff.data,this.pos.x-ig.game.changeScreen,this.pos.y),b.drawImage(this.buttonOn.data,0,0,this.size.x,0.01*this.size.y,this.pos.x-ig.game.changeScreen,this.pos.y,this.size.x,0.01*this.size.y))):(b.drawImage(this.coinImg.data,this.pos.x,this.pos.y-25,this.coinScaleX,this.coinScaleY),ig.game.money<this.requiredCost?b.drawImage(this.buttonOff.data,this.pos.x-ig.game.changeScreen,this.pos.y):ig.game.money>=
this.requiredCost&&(b.drawImage(this.buttonOff.data,this.pos.x-ig.game.changeScreen,this.pos.y),1<=this.cooldown?b.drawImage(this.buttonOn.data,0,0,this.size.x,1*this.size.y,this.pos.x-ig.game.changeScreen,this.pos.y,this.size.x,1*this.size.y):b.drawImage(this.buttonOn.data,0,0,this.size.x,this.size.y*this.cooldown,this.pos.x-ig.game.changeScreen,this.pos.y,this.size.x,this.size.y*this.cooldown)));
b.font="12pt myriadpro";
b.fillStyle="#000000";
b.textAlign="left";
b.fillText(this.requiredCost,this.pos.x-
11+this.size.x/2+1,this.pos.y-8+1);
b.fillStyle="#ffffff";
b.fillText(this.requiredCost,this.pos.x-11+this.size.x/2,this.pos.y-8);
this.selected?(b.strokeStyle="yellow",b.lineWidth=3,this.something++,b.beginPath(),b.moveTo(this.pos.x+10-ig.game.changeScreen,this.pos.y),b.lineTo(this.pos.x+this.size.x-10-ig.game.changeScreen,this.pos.y),b.quadraticCurveTo(this.pos.x+this.size.x-ig.game.changeScreen,this.pos.y,this.pos.x+this.size.x-ig.game.changeScreen,this.pos.y+10),b.lineTo(this.pos.x+this.size.x-ig.game.changeScreen,
this.pos.y+this.size.y-10),b.quadraticCurveTo(this.pos.x+this.size.x-ig.game.changeScreen,this.pos.y+this.size.y,this.pos.x+this.size.x-10-ig.game.changeScreen,this.pos.y+this.size.y),b.lineTo(this.pos.x+10-ig.game.changeScreen,this.pos.y+this.size.y),b.quadraticCurveTo(this.pos.x-ig.game.changeScreen,this.pos.y+this.size.y,this.pos.x-ig.game.changeScreen,this.pos.y+this.size.y-10),b.lineTo(this.pos.x-ig.game.changeScreen,this.pos.y+10),b.quadraticCurveTo(this.pos.x-ig.game.changeScreen,this.pos.y,
this.pos.x+10-ig.game.changeScreen,this.pos.y),b.stroke(),this.tween({
textAlpha:1
},0.5,{
easing:ig.Tween.Easing.Cubic.EaseOut
}).start()):this.tween({
textAlpha:0
},0.2,{
easing:ig.Tween.Easing.Cubic.EaseOut
}).start();
b.font="12pt myriadpro";
b.globalAlpha=this.textAlpha;
b.fillStyle="#000000";
b.textAlign="center";
b.fillStyle="#000000";
b.textAlign="center";
b.fillText(_STRINGS.Game.bot1name,this.pos.x+this.size.x/2,this.pos.y+30+this.textPosY);
b.fillStyle="#000000";
b.textAlign="center";
b.fillStyle="#5c1707";

b.textAlign="center";
b.fillText(_STRINGS.Game["function"],165,440);
b.fillStyle="#000000";
b.textAlign="center";
b.fillStyle="#5c1707";
b.textAlign="center";
b.fillText(_STRINGS.Game.bot1func,165,460);
b.globalAlpha=1
}
})
});
ig.baked=!0;

ig.module("game.entities.button.button-robot2").requires("impact.entity").defines(function(){
EntityButtonRobot2=ig.Entity.extend({
size:{
x:65,y:68
},zIndex:2E3,type:ig.Entity.TYPE.B,selected:!1,cooldown:1,buttonOn:new ig.Image("media/graphics/game/buttons/button-robot2.png"),buttonOff:new ig.Image("media/graphics/game/buttons/button-robot2a.png"),locked:!1,stageUnlocked:!1,coinImg:new ig.Image("media/graphics/game/coin.png"),textPosY:-60,textAlpha:0,tweenOnce:!0,requiredCost:500,cdSeconds:5,firstCooldown:20,
init:function(b,c,d){
this.parent(b,c,d);
this.oriPosX=this.pos.x;
this.locked=!0;
this.cooldown=0;
this.initialCooldownSequence=!0;
ig.game.robotUnlocked[1]&&(this.stageUnlocked=!0)
},update:function(){
this.parent();
this.pos.x=this.oriPosX+ig.game.screen.x;
ig.game.dialogMode||(this.locked?this.initialCooldownSequence?(this.cooldown+=1/60/this.firstCooldown,1<=this.cooldown&&(this.initialCooldownSequence=this.locked=!1)):(this.cooldown+=1/60/this.cdSeconds,1<=this.cooldown&&(this.locked=!1)):this.cooldown=
1)
},clicked:function(){
this.robotButton1=ig.game.getEntitiesByType(EntityButtonRobot1)[0];
this.robotButton3=ig.game.getEntitiesByType(EntityButtonRobot3)[0];
this.robotButton4=ig.game.getEntitiesByType(EntityButtonRobot4)[0];
this.robotButton5=ig.game.getEntitiesByType(EntityButtonRobot5)[0];
this.stageUnlocked&&ig.game.money>=this.requiredCost&&(this.robotButton1.selected&&this.robotButton1.clicked(),this.robotButton3.selected&&this.robotButton3.clicked(),this.robotButton4.selected&&this.robotButton4.clicked(),
this.robotButton5.selected&&this.robotButton5.clicked(),this.locked||(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button),this.selected?this.selected&&(this.selected=!1,this.something=0):(this.selected=!0,this.something=0)))
},released:function(){

},draw:function(){
this.parent();
var b=ig.system.context;
0>=this.size.y||0>=this.size.x||0>=this.cooldown?(b.drawImage(this.coinImg.data,this.pos.x,this.pos.y-25,20,22),ig.game.money<this.requiredCost||!this.stageUnlocked?b.drawImage(this.buttonOff.data,
this.pos.x-ig.game.changeScreen,this.pos.y):ig.game.money>=this.requiredCost&&(b.drawImage(this.buttonOff.data,this.pos.x-ig.game.changeScreen,this.pos.y),b.drawImage(this.buttonOn.data,0,0,this.size.x,0.01*this.size.y,this.pos.x-ig.game.changeScreen,this.pos.y,this.size.x,0.01*this.size.y))):(b.drawImage(this.coinImg.data,this.pos.x,this.pos.y-25,20,22),ig.game.money<this.requiredCost||!this.stageUnlocked?b.drawImage(this.buttonOff.data,this.pos.x-ig.game.changeScreen,this.pos.y):ig.game.money>=
this.requiredCost&&(b.drawImage(this.buttonOff.data,this.pos.x-ig.game.changeScreen,this.pos.y),1<=this.cooldown?b.drawImage(this.buttonOn.data,0,0,this.size.x,1*this.size.y,this.pos.x-ig.game.changeScreen,this.pos.y,this.size.x,1*this.size.y):b.drawImage(this.buttonOn.data,0,0,this.size.x,this.size.y*this.cooldown,this.pos.x-ig.game.changeScreen,this.pos.y,this.size.x,this.size.y*this.cooldown)));
b.font="12pt myriadpro";
b.fillStyle="#000000";
b.textAlign="left";
b.fillText(this.requiredCost,this.pos.x-
11+this.size.x/2+1,this.pos.y-8+1);
b.fillStyle="#ffffff";
b.fillText(this.requiredCost,this.pos.x-11+this.size.x/2,this.pos.y-8);
this.selected?(b.strokeStyle="yellow",b.lineWidth=3,this.something++,b.beginPath(),b.moveTo(this.pos.x+10-ig.game.changeScreen,this.pos.y),b.lineTo(this.pos.x+this.size.x-10-ig.game.changeScreen,this.pos.y),b.quadraticCurveTo(this.pos.x+this.size.x-ig.game.changeScreen,this.pos.y,this.pos.x+this.size.x-ig.game.changeScreen,this.pos.y+10),b.lineTo(this.pos.x+this.size.x-ig.game.changeScreen,
this.pos.y+this.size.y-10),b.quadraticCurveTo(this.pos.x+this.size.x-ig.game.changeScreen,this.pos.y+this.size.y,this.pos.x+this.size.x-10-ig.game.changeScreen,this.pos.y+this.size.y),b.lineTo(this.pos.x+10-ig.game.changeScreen,this.pos.y+this.size.y),b.quadraticCurveTo(this.pos.x-ig.game.changeScreen,this.pos.y+this.size.y,this.pos.x-ig.game.changeScreen,this.pos.y+this.size.y-10),b.lineTo(this.pos.x-ig.game.changeScreen,this.pos.y+10),b.quadraticCurveTo(this.pos.x-ig.game.changeScreen,this.pos.y,
this.pos.x+10-ig.game.changeScreen,this.pos.y),b.stroke(),this.tween({
textAlpha:1
},0.5,{
easing:ig.Tween.Easing.Cubic.EaseOut
}).start()):this.tween({
textAlpha:0
},0.2,{
easing:ig.Tween.Easing.Cubic.EaseOut
}).start();
b.font="12pt myriadpro";
b.globalAlpha=this.textAlpha;
b.fillStyle="#000000";
b.textAlign="center";
b.fillStyle="#000000";
b.textAlign="center";
b.fillText(_STRINGS.Game.bot2name,this.pos.x+this.size.x/2,this.pos.y+30+this.textPosY);
b.fillStyle="#000000";
b.textAlign="center";
b.fillStyle="#ffffff";

b.textAlign="center";
b.fillText(_STRINGS.Game["function"],165,430);
b.fillStyle="#000000";
b.textAlign="center";
b.fillStyle="#ffffff";
b.textAlign="center";
b.fillText(_STRINGS.Game.bot2afunc,165,450);
b.fillText(_STRINGS.Game.bot2bfunc,165,465);
b.globalAlpha=1
}
})
});
ig.baked=!0;

ig.module("game.entities.button.button-robot3").requires("impact.entity").defines(function(){
EntityButtonRobot3=ig.Entity.extend({
size:{
x:65,y:68
},zIndex:2E3,type:ig.Entity.TYPE.B,selected:!1,cooldown:1,buttonOn:new ig.Image("media/graphics/game/buttons/button-robot3.png"),buttonOff:new ig.Image("media/graphics/game/buttons/button-robot3a.png"),locked:!1,stageUnlocked:!1,coinImg:new ig.Image("media/graphics/game/coin.png"),requiredCost:500,textPosY:-60,textAlpha:0,tweenOnce:!0,cdSeconds:5,firstCooldown:25,
init:function(b,c,d){
this.parent(b,c,d);
this.oriPosX=this.pos.x;
this.locked=!0;
this.cooldown=0;
this.initialCooldownSequence=!0;
ig.game.robotUnlocked[2]&&(this.stageUnlocked=!0)
},update:function(){
this.parent();
this.pos.x=this.oriPosX+ig.game.screen.x;
ig.game.dialogMode||(this.locked?this.initialCooldownSequence?(this.cooldown+=1/60/this.firstCooldown,1<=this.cooldown&&(this.initialCooldownSequence=this.locked=!1)):(this.cooldown+=1/60/this.cdSeconds,1<=this.cooldown&&(this.locked=!1)):this.cooldown=
1)
},clicked:function(){
this.robotButton1=ig.game.getEntitiesByType(EntityButtonRobot1)[0];
this.robotButton2=ig.game.getEntitiesByType(EntityButtonRobot2)[0];
this.robotButton4=ig.game.getEntitiesByType(EntityButtonRobot4)[0];
this.robotButton5=ig.game.getEntitiesByType(EntityButtonRobot5)[0];
this.stageUnlocked&&ig.game.money>=this.requiredCost&&(this.robotButton1.selected&&this.robotButton1.clicked(),this.robotButton2.selected&&this.robotButton2.clicked(),this.robotButton4.selected&&this.robotButton4.clicked(),
this.robotButton5.selected&&this.robotButton5.clicked(),this.locked||(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button),this.selected?this.selected&&(this.selected=!1,this.something=0):(this.selected=!0,this.something=0)))
},released:function(){

},draw:function(){
this.parent();
var b=ig.system.context;
0>=this.size.y||0>=this.size.x||0>=this.cooldown?(b.drawImage(this.coinImg.data,this.pos.x,this.pos.y-25,20,22),ig.game.money<this.requiredCost||!this.stageUnlocked?b.drawImage(this.buttonOff.data,
this.pos.x-ig.game.changeScreen,this.pos.y):ig.game.money>=this.requiredCost&&(b.drawImage(this.buttonOff.data,this.pos.x-ig.game.changeScreen,this.pos.y),b.drawImage(this.buttonOn.data,0,0,this.size.x,0.01*this.size.y,this.pos.x-ig.game.changeScreen,this.pos.y,this.size.x,0.01*this.size.y))):(b.drawImage(this.coinImg.data,this.pos.x,this.pos.y-25,20,22),ig.game.money<this.requiredCost||!this.stageUnlocked?b.drawImage(this.buttonOff.data,this.pos.x-ig.game.changeScreen,this.pos.y):ig.game.money>=
this.requiredCost&&(b.drawImage(this.buttonOff.data,this.pos.x-ig.game.changeScreen,this.pos.y),1<=this.cooldown?b.drawImage(this.buttonOn.data,0,0,this.size.x,1*this.size.y,this.pos.x-ig.game.changeScreen,this.pos.y,this.size.x,1*this.size.y):b.drawImage(this.buttonOn.data,0,0,this.size.x,this.size.y*this.cooldown,this.pos.x-ig.game.changeScreen,this.pos.y,this.size.x,this.size.y*this.cooldown)));
b.font="12pt myriadpro";
b.fillStyle="#000000";
b.textAlign="left";
b.fillText(this.requiredCost,this.pos.x-
11+this.size.x/2+1,this.pos.y-8+1);
b.fillStyle="#ffffff";
b.fillText(this.requiredCost,this.pos.x-11+this.size.x/2,this.pos.y-8);
this.selected?(b.strokeStyle="yellow",b.lineWidth=3,this.something++,b.beginPath(),b.moveTo(this.pos.x+10-ig.game.changeScreen,this.pos.y),b.lineTo(this.pos.x+this.size.x-10-ig.game.changeScreen,this.pos.y),b.quadraticCurveTo(this.pos.x+this.size.x-ig.game.changeScreen,this.pos.y,this.pos.x+this.size.x-ig.game.changeScreen,this.pos.y+10),b.lineTo(this.pos.x+this.size.x-ig.game.changeScreen,
this.pos.y+this.size.y-10),b.quadraticCurveTo(this.pos.x+this.size.x-ig.game.changeScreen,this.pos.y+this.size.y,this.pos.x+this.size.x-10-ig.game.changeScreen,this.pos.y+this.size.y),b.lineTo(this.pos.x+10-ig.game.changeScreen,this.pos.y+this.size.y),b.quadraticCurveTo(this.pos.x-ig.game.changeScreen,this.pos.y+this.size.y,this.pos.x-ig.game.changeScreen,this.pos.y+this.size.y-10),b.lineTo(this.pos.x-ig.game.changeScreen,this.pos.y+10),b.quadraticCurveTo(this.pos.x-ig.game.changeScreen,this.pos.y,
this.pos.x+10-ig.game.changeScreen,this.pos.y),b.stroke(),this.tween({
textAlpha:1
},0.5,{
easing:ig.Tween.Easing.Cubic.EaseOut
}).start()):this.tween({
textAlpha:0
},0.2,{
easing:ig.Tween.Easing.Cubic.EaseOut
}).start();
b.font="12pt myriadpro";
b.globalAlpha=this.textAlpha;
b.fillStyle="#000000";
b.textAlign="center";
b.fillStyle="#000000";
b.textAlign="center";
b.fillText(_STRINGS.Game.bot3name,this.pos.x+this.size.x/2,this.pos.y+30+this.textPosY);
b.fillStyle="#000000";
b.textAlign="center";
b.fillStyle="#ffffff";

b.textAlign="center";
b.fillText(_STRINGS.Game["function"],165,440);
b.fillStyle="#000000";
b.textAlign="center";
b.fillStyle="#ffffff";
b.textAlign="center";
b.fillText(_STRINGS.Game.bot3func,165,460);
b.globalAlpha=1
}
})
});
ig.baked=!0;

ig.module("game.entities.button.button-robot4").requires("impact.entity").defines(function(){
EntityButtonRobot4=ig.Entity.extend({
size:{
x:65,y:68
},zIndex:2E3,type:ig.Entity.TYPE.B,selected:!1,cooldown:1,buttonOn:new ig.Image("media/graphics/game/buttons/button-robot4.png"),buttonOff:new ig.Image("media/graphics/game/buttons/button-robot4a.png"),locked:!1,stageUnlocked:!1,coinImg:new ig.Image("media/graphics/game/coin.png"),requiredCost:700,textPosY:-60,textAlpha:0,tweenOnce:!0,cdSeconds:7,firstCooldown:35,
init:function(b,c,d){
this.parent(b,c,d);
this.oriPosX=this.pos.x;
this.locked=!0;
this.cooldown=0;
this.initialCooldownSequence=!0;
ig.game.robotUnlocked[3]&&(this.stageUnlocked=!0)
},update:function(){
this.parent();
this.pos.x=this.oriPosX+ig.game.screen.x;
ig.game.dialogMode||(this.locked?this.initialCooldownSequence?(this.cooldown+=1/60/this.firstCooldown,1<=this.cooldown&&(this.initialCooldownSequence=this.locked=!1)):(this.cooldown+=1/60/this.cdSeconds,1<=this.cooldown&&(this.locked=!1)):this.cooldown=
1)
},clicked:function(){
this.robotButton1=ig.game.getEntitiesByType(EntityButtonRobot1)[0];
this.robotButton2=ig.game.getEntitiesByType(EntityButtonRobot2)[0];
this.robotButton3=ig.game.getEntitiesByType(EntityButtonRobot3)[0];
this.robotButton5=ig.game.getEntitiesByType(EntityButtonRobot5)[0];
this.stageUnlocked&&ig.game.money>=this.requiredCost&&(this.robotButton1.selected&&this.robotButton1.clicked(),this.robotButton2.selected&&this.robotButton2.clicked(),this.robotButton3.selected&&this.robotButton3.clicked(),
this.robotButton5.selected&&this.robotButton5.clicked(),this.locked||(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button),this.selected?this.selected&&(this.selected=!1,this.something=0):(this.selected=!0,this.something=0)))
},released:function(){

},draw:function(){
this.parent();
var b=ig.system.context;
0>=this.size.y||0>=this.size.x||0>=this.cooldown?(b.drawImage(this.coinImg.data,this.pos.x,this.pos.y-25,20,22),ig.game.money<this.requiredCost||!this.stageUnlocked?b.drawImage(this.buttonOff.data,
this.pos.x-ig.game.changeScreen,this.pos.y):ig.game.money>=this.requiredCost&&(b.drawImage(this.buttonOff.data,this.pos.x-ig.game.changeScreen,this.pos.y),b.drawImage(this.buttonOn.data,0,0,this.size.x,0.01*this.size.y,this.pos.x-ig.game.changeScreen,this.pos.y,this.size.x,0.01*this.size.y))):(b.drawImage(this.coinImg.data,this.pos.x,this.pos.y-25,20,22),ig.game.money<this.requiredCost||!this.stageUnlocked?b.drawImage(this.buttonOff.data,this.pos.x-ig.game.changeScreen,this.pos.y):ig.game.money>=
this.requiredCost&&(b.drawImage(this.buttonOff.data,this.pos.x-ig.game.changeScreen,this.pos.y),1<=this.cooldown?b.drawImage(this.buttonOn.data,0,0,this.size.x,1*this.size.y,this.pos.x-ig.game.changeScreen,this.pos.y,this.size.x,1*this.size.y):b.drawImage(this.buttonOn.data,0,0,this.size.x,this.size.y*this.cooldown,this.pos.x-ig.game.changeScreen,this.pos.y,this.size.x,this.size.y*this.cooldown)));
b.font="12pt myriadpro";
b.fillStyle="#000000";
b.textAlign="left";
b.fillText(this.requiredCost,this.pos.x-
11+this.size.x/2+1,this.pos.y-8+1);
b.fillStyle="#ffffff";
b.fillText(this.requiredCost,this.pos.x-11+this.size.x/2,this.pos.y-8);
this.selected?(b.strokeStyle="yellow",b.lineWidth=3,this.something++,b.beginPath(),b.moveTo(this.pos.x+10-ig.game.changeScreen,this.pos.y),b.lineTo(this.pos.x+this.size.x-10-ig.game.changeScreen,this.pos.y),b.quadraticCurveTo(this.pos.x+this.size.x-ig.game.changeScreen,this.pos.y,this.pos.x+this.size.x-ig.game.changeScreen,this.pos.y+10),b.lineTo(this.pos.x+this.size.x-ig.game.changeScreen,
this.pos.y+this.size.y-10),b.quadraticCurveTo(this.pos.x+this.size.x-ig.game.changeScreen,this.pos.y+this.size.y,this.pos.x+this.size.x-10-ig.game.changeScreen,this.pos.y+this.size.y),b.lineTo(this.pos.x+10-ig.game.changeScreen,this.pos.y+this.size.y),b.quadraticCurveTo(this.pos.x-ig.game.changeScreen,this.pos.y+this.size.y,this.pos.x-ig.game.changeScreen,this.pos.y+this.size.y-10),b.lineTo(this.pos.x-ig.game.changeScreen,this.pos.y+10),b.quadraticCurveTo(this.pos.x-ig.game.changeScreen,this.pos.y,
this.pos.x+10-ig.game.changeScreen,this.pos.y),b.stroke(),this.tween({
textAlpha:1
},0.5,{
easing:ig.Tween.Easing.Cubic.EaseOut
}).start()):this.tween({
textAlpha:0
},0.2,{
easing:ig.Tween.Easing.Cubic.EaseOut
}).start();
b.font="12pt myriadpro";
b.globalAlpha=this.textAlpha;
b.fillStyle="#000000";
b.textAlign="center";
b.fillStyle="#000000";
b.textAlign="center";
b.fillText(_STRINGS.Game.bot4name,this.pos.x+this.size.x/2,this.pos.y+30+this.textPosY);
b.fillStyle="#000000";
b.textAlign="center";
b.fillStyle="#ffffff";

b.textAlign="center";
b.fillText(_STRINGS.Game["function"],165,440);
b.fillStyle="#000000";
b.textAlign="center";
b.fillStyle="#ffffff";
b.textAlign="center";
b.fillText(_STRINGS.Game.bot4func,165,460);
b.globalAlpha=1
}
})
});
ig.baked=!0;

ig.module("game.entities.button.button-robot5").requires("impact.entity").defines(function(){
EntityButtonRobot5=ig.Entity.extend({
size:{
x:65,y:68
},zIndex:2E3,type:ig.Entity.TYPE.B,selected:!1,cooldown:1,buttonOn:new ig.Image("media/graphics/game/buttons/button-robot5.png"),buttonOff:new ig.Image("media/graphics/game/buttons/button-robot5a.png"),locked:!1,stageUnlocked:!1,coinImg:new ig.Image("media/graphics/game/coin.png"),requiredCost:1E3,textPosY:-60,textAlpha:0,tweenOnce:!0,cdSeconds:5,firstCooldown:50,
init:function(b,c,d){
this.parent(b,c,d);
this.oriPosX=this.pos.x;
this.locked=!0;
this.cooldown=0;
this.initialCooldownSequence=!0;
ig.game.robotUnlocked[4]&&(this.stageUnlocked=!0)
},update:function(){
this.parent();
this.pos.x=this.oriPosX+ig.game.screen.x;
ig.game.dialogMode||(this.locked?this.initialCooldownSequence?(this.cooldown+=1/60/this.firstCooldown,1<=this.cooldown&&(this.initialCooldownSequence=this.locked=!1)):(this.cooldown+=1/60/this.cdSeconds,1<=this.cooldown&&(this.locked=!1)):this.cooldown=
1)
},clicked:function(){
this.robotButton1=ig.game.getEntitiesByType(EntityButtonRobot1)[0];
this.robotButton2=ig.game.getEntitiesByType(EntityButtonRobot2)[0];
this.robotButton3=ig.game.getEntitiesByType(EntityButtonRobot3)[0];
this.robotButton4=ig.game.getEntitiesByType(EntityButtonRobot4)[0];
this.stageUnlocked&&ig.game.money>=this.requiredCost&&(this.robotButton1.selected&&this.robotButton1.clicked(),this.robotButton2.selected&&this.robotButton2.clicked(),this.robotButton3.selected&&this.robotButton3.clicked(),
this.robotButton4.selected&&this.robotButton4.clicked(),this.locked||(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button),this.selected?this.selected&&(this.selected=!1,this.something=0):(this.selected=!0,this.something=0)))
},released:function(){

},draw:function(){
this.parent();
var b=ig.system.context;
0>=this.size.y||0>=this.size.x||0>=this.cooldown?(b.drawImage(this.coinImg.data,this.pos.x,this.pos.y-25,20,22),ig.game.money<this.requiredCost||!this.stageUnlocked?b.drawImage(this.buttonOff.data,
this.pos.x-ig.game.changeScreen,this.pos.y):ig.game.money>=this.requiredCost&&(b.drawImage(this.buttonOff.data,this.pos.x-ig.game.changeScreen,this.pos.y),b.drawImage(this.buttonOn.data,0,0,this.size.x,0.01*this.size.y,this.pos.x-ig.game.changeScreen,this.pos.y,this.size.x,0.01*this.size.y))):(b.drawImage(this.coinImg.data,this.pos.x,this.pos.y-25,20,22),ig.game.money<this.requiredCost||!this.stageUnlocked?b.drawImage(this.buttonOff.data,this.pos.x-ig.game.changeScreen,this.pos.y):ig.game.money>=
this.requiredCost&&(b.drawImage(this.buttonOff.data,this.pos.x-ig.game.changeScreen,this.pos.y),1<=this.cooldown?b.drawImage(this.buttonOn.data,0,0,this.size.x,1*this.size.y,this.pos.x-ig.game.changeScreen,this.pos.y,this.size.x,1*this.size.y):b.drawImage(this.buttonOn.data,0,0,this.size.x,this.size.y*this.cooldown,this.pos.x-ig.game.changeScreen,this.pos.y,this.size.x,this.size.y*this.cooldown)));
b.font="12pt myriadpro";
b.fillStyle="#000000";
b.textAlign="left";
b.fillText(this.requiredCost,this.pos.x-
11+this.size.x/2+1,this.pos.y-8+1);
b.fillStyle="#ffffff";
b.fillText(this.requiredCost,this.pos.x-11+this.size.x/2,this.pos.y-8);
this.selected?(b.strokeStyle="yellow",b.lineWidth=3,this.something++,b.beginPath(),b.moveTo(this.pos.x+10-ig.game.changeScreen,this.pos.y),b.lineTo(this.pos.x+this.size.x-10-ig.game.changeScreen,this.pos.y),b.quadraticCurveTo(this.pos.x+this.size.x-ig.game.changeScreen,this.pos.y,this.pos.x+this.size.x-ig.game.changeScreen,this.pos.y+10),b.lineTo(this.pos.x+this.size.x-ig.game.changeScreen,
this.pos.y+this.size.y-10),b.quadraticCurveTo(this.pos.x+this.size.x-ig.game.changeScreen,this.pos.y+this.size.y,this.pos.x+this.size.x-10-ig.game.changeScreen,this.pos.y+this.size.y),b.lineTo(this.pos.x+10-ig.game.changeScreen,this.pos.y+this.size.y),b.quadraticCurveTo(this.pos.x-ig.game.changeScreen,this.pos.y+this.size.y,this.pos.x-ig.game.changeScreen,this.pos.y+this.size.y-10),b.lineTo(this.pos.x-ig.game.changeScreen,this.pos.y+10),b.quadraticCurveTo(this.pos.x-ig.game.changeScreen,this.pos.y,
this.pos.x+10-ig.game.changeScreen,this.pos.y),b.stroke(),this.tween({
textAlpha:1
},0.5,{
easing:ig.Tween.Easing.Cubic.EaseOut
}).start()):this.tween({
textAlpha:0
},0.2,{
easing:ig.Tween.Easing.Cubic.EaseOut
}).start();
b.font="12pt myriadpro";
b.globalAlpha=this.textAlpha;
b.fillStyle="#000000";
b.textAlign="center";
b.fillStyle="#000000";
b.textAlign="center";
b.fillText(_STRINGS.Game.bot5name,this.pos.x+this.size.x/2,this.pos.y+30+this.textPosY);
b.fillStyle="#000000";
b.textAlign="center";
b.fillStyle="#ffffff";

b.textAlign="center";
b.fillText(_STRINGS.Game["function"],165,430);
b.fillStyle="#000000";
b.textAlign="center";
b.fillStyle="#ffffff";
b.textAlign="center";
b.fillText(_STRINGS.Game.bot5afunc,165,450);
b.fillText(_STRINGS.Game.bot5bfunc,165,465);
b.globalAlpha=1
}
})
});
ig.baked=!0;

ig.module("game.entities.health").requires("impact.entity").defines(function(){
EntityHealth=ig.Entity.extend({
size:{
x:150,y:36
},zIndex:5E3,animSheet:new ig.AnimationSheet("media/graphics/game/hp-frame.png",150,36),hp:new ig.Image("media/graphics/game/hp.png"),tweenOnce:!0,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle;
this.oriPosX=this.pos.x;
ig.game.health=5
},update:function(){
this.parent();
this.pos.x=this.oriPosX+ig.game.screen.x
},draw:function(){
this.parent();

this.context=ig.system.context;
5==ig.game.health?(this.context.drawImage(this.hp.data,this.pos.x+13-ig.game.changeScreen,this.pos.y+8),this.context.drawImage(this.hp.data,this.pos.x+13+26-ig.game.changeScreen,this.pos.y+8),this.context.drawImage(this.hp.data,this.pos.x+13+52-ig.game.changeScreen,this.pos.y+8),this.context.drawImage(this.hp.data,this.pos.x+13+78-ig.game.changeScreen,this.pos.y+8),this.context.drawImage(this.hp.data,this.pos.x+13+104-ig.game.changeScreen,this.pos.y+8)):4==ig.game.health?
(ig.game.firstRun&&(this.tutorial=ig.game.getEntitiesByType(EntityTutorial)[0],this.tutorial.proceed=15),this.context.drawImage(this.hp.data,this.pos.x+13-ig.game.changeScreen,this.pos.y+8),this.context.drawImage(this.hp.data,this.pos.x+13+26-ig.game.changeScreen,this.pos.y+8),this.context.drawImage(this.hp.data,this.pos.x+13+52-ig.game.changeScreen,this.pos.y+8),this.context.drawImage(this.hp.data,this.pos.x+13+78-ig.game.changeScreen,this.pos.y+8)):3==ig.game.health?(this.context.drawImage(this.hp.data,
this.pos.x+13-ig.game.changeScreen,this.pos.y+8),this.context.drawImage(this.hp.data,this.pos.x+13+26-ig.game.changeScreen,this.pos.y+8),this.context.drawImage(this.hp.data,this.pos.x+13+52-ig.game.changeScreen,this.pos.y+8)):2==ig.game.health?(this.context.drawImage(this.hp.data,this.pos.x+13-ig.game.changeScreen,this.pos.y+8),this.context.drawImage(this.hp.data,this.pos.x+13+26-ig.game.changeScreen,this.pos.y+8)):1==ig.game.health?this.context.drawImage(this.hp.data,this.pos.x+13-ig.game.changeScreen,
this.pos.y+8):ig.game.firstRun||(ig.game.gameOverCheck=!0)
}
})
});
ig.baked=!0;

ig.module("game.entities.death-point").requires("impact.entity").defines(function(){
EntityDeathPoint=ig.Entity.extend({
size:{
x:50,y:480
},type:ig.Entity.TYPE.B,checkAgainst:ig.Entity.TYPE.A,init:function(b,c,d){
this.parent(b,c,d);
this.oriPosX=this.pos.x
},update:function(){
this.parent();
this.pos.x=this.oriPosX-ig.game.screenPos
},check:function(b){
b instanceof EntityEnemyBlue&&(ig.game.removeEntity(b),ig.game.health--);
b instanceof EntityEnemyOrange&&(ig.game.removeEntity(b),ig.game.health--);
b instanceof
EntityEnemyPink&&(ig.game.removeEntity(b),ig.game.health--);
b instanceof EntityEnemyPurple&&(ig.game.removeEntity(b),ig.game.health--);
b instanceof EntityEnemyGreen&&(ig.game.removeEntity(b),ig.game.health--)
}
})
});
ig.baked=!0;

ig.module("game.entities.money-frame").requires("impact.entity").defines(function(){
EntityMoneyFrame=ig.Entity.extend({
size:{
x:150,y:40
},zIndex:5E3,animSheet:new ig.AnimationSheet("media/graphics/game/money-frame.png",150,40),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle;
this.oriPosX=this.pos.x;
ig.game.money=1500
},update:function(){
this.parent();
this.pos.x=this.oriPosX+ig.game.screen.x
},draw:function(){
this.parent();
this.context=ig.system.context;

this.context.fillStyle="#ffffff";
this.context.font="20px myriadpro";
this.context.textAlign="center";
this.context.fillText(ig.game.money,this.pos.x+85-ig.game.screen.x,this.pos.y+27)
}
})
});
ig.baked=!0;

ig.module("game.entities.coin").requires("impact.entity").defines(function(){
EntityCoin=ig.Entity.extend({
size:{
x:41,y:44
},zIndex:10050,type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/game/coin.png",41,44),startFade:!1,clickedOnce:!0,idleTween:!1,scaleX:1,scaleY:1,switchTween:!1,tweenOnce:!0,textAlpha:0,coinWorth:100,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle;
ig.game.firstRun&&this.tween({
textAlpha:1
},0.5,{
easing:ig.Tween.Easing.Cubic.EaseOut
}).start();

this.fadeTimer=0;
this.setScale(1,1);
this.tween({
pos:{
x:this.pos.x,y:this.pos.y-30
}
},0.4,{
onComplete:function(){
this.tween({
pos:{
y:this.pos.y+50
}
},0.4,{
onComplete:function(){
this.tween({
pos:{
y:this.pos.y-20
}
},0.2,{
onComplete:function(){
this.tween({
pos:{
y:this.pos.y+20
}
},0.2,{
onComplete:function(){
this.tween({
pos:{
y:this.pos.y-5
}
},0.1,{
onComplete:function(){
this.tween({
pos:{
y:this.pos.y+5
}
},0.1,{
onComplete:function(){
this.idleTween=!0
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseIn
}).start()
}.bind(this),
easing:ig.Tween.Easing.Cubic.EaseOut
}).start()
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseIn
}).start()
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseOut
}).start()
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseIn
}).start()
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseOut
}).start();
this.oriPosX=this.pos.x
},update:function(){
this.parent();
this.pos.x=this.oriPosX-ig.game.screenPos;
280<=ig.game.screenPos&&600<this.pos.x&&(this.pos.x=540);
ig.game.tutorialLevelCompleteCheck&&ig.game.firstRun&&ig.game.removeEntity(this);

this.fadeTimer++;
500<this.fadeTimer&&(this.startFade=!0);
this.startFade&&(this.currentAnim.alpha-=0.01,0.05>this.currentAnim.alpha&&(ig.game.money+=this.coinWorth,this.kill()));
this.idleTween&&(!this.switchTween&&this.tweenOnce&&(this.tween({
scaleX:1.05,scaleY:0.95
},1,{
onComplete:function(){
this.tweenOnce=this.switchTween=!0
}.bind(this)
}).start(),this.tweenOnce=!1),this.switchTween&&this.tweenOnce&&(this.tween({
scaleX:0.95,scaleY:1.05
},1,{
onComplete:function(){
this.tweenOnce=!0;
this.switchTween=!1
}.bind(this)
}).start(),
this.tweenOnce=!1));
this.setScale(this.scaleX,this.scaleY)
},clicked:function(){
this.clickedOnce&&(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.coin),this.zIndex=1E4,ig.game.money+=this.coinWorth,this.currentAnim.alpha=1,this.tween({
currentAnim:{
alpha:0
},pos:{
y:this.pos.y-50
}
},0.4,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Cubic.EaseOut
}).start(),this.clickedOnce=!1,this.tween({
textAlpha:0
},0.5,{
onComplete:function(){
this.kill()
}.bind(this)
}).start())
},released:function(){

},draw:function(){
this.parent()
}
})
});

ig.baked=!0;

ig.module("game.entities.button-screen-scroll").requires("impact.entity").defines(function(){
EntityButtonScreenScroll=ig.Entity.extend({
size:{
x:30,y:340
},type:ig.Entity.TYPE.B,zIndex:5E3,hovering:!1,screenScroll:0,init:function(b,c,d){
this.parent(b,c,d);
this.oriPosX=this.pos.x;
ig.game.leftScreen=!0;
ig.game.stillScrolling=!1
},update:function(){
this.parent();
this.pos.x=this.oriPosX+ig.game.screen.x;
this.leftScreenButton=ig.game.getEntitiesByType(EntityButtonScreenScrollLeft)[0];
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0];

null!=this.pointer&&this.pointer.hoveringItem==this&&!this.pointer.firstClick&&(this.hovering=!0);
ig.game.leftScreen&&(ig.game.screen.x=this.screenScroll,ig.game.changeScreen=this.screenScroll)
},clicked:function(){

},clicking:function(){

},released:function(){
ig.game.leftScreen&&!ig.game.stillScrolling&&(this.tween({
screenScroll:150
},0.5,{
onComplete:function(){
ig.game.leftScreen=!1;
ig.game.stillScrolling=!1;
this.leftScreenButton.screenScroll=150
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseInOut
}).start(),
ig.game.stillScrolling=!0)
},draw:function(){
this.context=ig.system.context;
this.context.fillStyle="black";
this.context.globalAlpha=this.hovering?0.2:0.1;
this.context.fillRect(this.pos.x-ig.game.changeScreen,this.pos.y,this.size.x,this.size.y);
this.context.globalAlpha=this.hovering?0.3:0.1;
this.context.moveTo(this.pos.x+25,this.pos.y+this.size.y/2);
this.context.lineTo(this.pos.x+10,this.pos.y+this.size.y/2+20);
this.context.lineTo(this.pos.x+10,this.pos.y+this.size.y/2-20);
this.context.globalAlpha=
1;
this.parent()
},idle:function(){
this.hovering=!1
}
})
});
ig.baked=!0;

ig.module("game.entities.button-screen-scroll-left").requires("impact.entity").defines(function(){
EntityButtonScreenScrollLeft=ig.Entity.extend({
size:{
x:30,y:340
},type:ig.Entity.TYPE.B,zIndex:5E3,hovering:!1,screenScroll:0,init:function(b,c,d){
this.parent(b,c,d);
this.oriPosX=this.pos.x
},update:function(){
this.parent();
this.pos.x=this.oriPosX+ig.game.screen.x;
this.rightScreenButton=ig.game.getEntitiesByType(EntityButtonScreenScroll)[0];
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0];
null!=
this.pointer&&this.pointer.hoveringItem==this&&!this.pointer.firstClick&&(this.hovering=!0);
ig.game.leftScreen||(ig.game.screen.x=this.screenScroll,ig.game.changeScreen=this.screenScroll)
},clicked:function(){

},clicking:function(){

},released:function(){
!ig.game.leftScreen&&!ig.game.stillScrolling&&(this.tween({
screenScroll:0
},2,{
onComplete:function(){
ig.game.leftScreen=!0;
ig.game.stillScrolling=!1;
this.rightScreenButton.screenScroll=0
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseInOut
}).start(),ig.game.stillScrolling=
!0)
},draw:function(){
this.context=ig.system.context;
this.context.fillStyle="black";
this.context.globalAlpha=this.hovering?0.2:0.1;
this.context.fillRect(this.pos.x-ig.game.changeScreen,this.pos.y,this.size.x,this.size.y);
this.context.globalAlpha=this.hovering?0.3:0.1;
this.context.moveTo(this.pos.x+25,this.pos.y+this.size.y/2);
this.context.lineTo(this.pos.x+10,this.pos.y+this.size.y/2+20);
this.context.lineTo(this.pos.x+10,this.pos.y+this.size.y/2-20);
this.context.globalAlpha=1;
this.parent()
},idle:function(){
this.hovering=
!1
}
})
});
ig.baked=!0;

ig.module("game.entities.screen-scroller").requires("impact.entity").defines(function(){
EntityScreenScroller=ig.Entity.extend({
size:{
x:200,y:50
},type:ig.Entity.TYPE.B,zIndex:5E3,hovering:!1,iconPos:0,tweenOnce:!0,selectedIndex:0,backpiece:new ig.Image("media/graphics/game/backpiece.png"),knob:new ig.Image("media/graphics/game/knob.png"),init:function(b,c,d){
this.parent(b,c,d);
this.oriPosX=this.pos.x;
ig.ua.mobile||(ig.input.bind(ig.KEY.MWHEEL_UP,"scrollRight"),ig.input.bind(ig.KEY.MWHEEL_DOWN,"scrollLeft"))
},
update:function(){
this.parent();
this.pos.x=this.oriPosX+ig.game.screen.x;
!ig.game.dialogMode&&!ig.game.isScrolling&&!ig.ua.mobile&&(ig.input.state("scrollLeft")&&160!=this.iconPos&&(this.iconPos+=20),ig.input.state("scrollRight")&&20!=this.iconPos&&(this.iconPos-=20));
ig.game.gameOverCheck&&this.tweenOnce&&(this.tween({
pos:{
y:640
}
},0.5,{
easing:ig.Tween.Easing.Cubic.EaseOut
}).start(),this.tweenOnce=!1);
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0];
null!=this.pointer&&this.pointer.hoveringItem==
this&&!this.pointer.firstClick&&(this.hovering=!0);
ig.game.screenPos=2*(this.pos.x+this.iconPos-80)
},clicked:function(){

},clicking:function(){
!ig.game.dialogMode&&!ig.game.isScrolling&&(this.iconPos=this.pos.x-60+ig.game.changeScreen+(this.pointer.pos.x-5-60-ig.game.changeScreen-ig.game.changeScreen-ig.game.changeScreen))
},released:function(){

},draw:function(){
this.context=ig.system.context;
ig.game.firstRun&&(this.context.font="20px myriadpro",this.context.textAlign="center");
20>this.iconPos?this.iconPos=
20:160<this.iconPos&&(this.iconPos=160);
this.context.globalAlpha=1;
this.context.drawImage(this.backpiece.data,this.pos.x,this.pos.y,this.size.x,this.size.y);
this.context.drawImage(this.knob.data,this.pos.x+this.iconPos-18,this.pos.y-3);
this.parent()
},idle:function(){
this.hovering=!1
}
})
});
ig.baked=!0;

ig.module("game.entities.options").requires("impact.entity").defines(function(){
EntityOptions=ig.Entity.extend({
size:{
x:640,y:480
},zIndex:10100,type:ig.Entity.TYPE.B,bgImage:new ig.Image("media/graphics/game/wall.png"),boxSettings:new ig.Image("media/graphics/game/settings-box.png"),ignorePause:!0,callOnce:!0,wordPosY:0,init:function(b,c,d){
this.parent(b,c,d);
this.tween({
pos:{
y:0
}
},0.4,{
easing:ig.Tween.Easing.Cubic.EaseOut
}).start();
this.boxPosY=-300;
this.boxPosX=-100;
this.tween({
boxPosY:200
},1,{
easing:ig.Tween.Easing.Bounce.EaseOut
}).start();

ig.game.spawnEntity(EntityButtonBack,100,700);
ig.game.spawnEntity(EntityButtonHome,444,700);
ig.game.spawnEntity(EntityButtonSign,135,-200,{
tweenTo:150,buttonID:"music"
});
ig.game.spawnEntity(EntityButtonSign,135,-200,{
tweenTo:250,buttonID:"sfx"
})
},update:function(){
this.parent();
!ig.game.options&&this.callOnce&&(this.tween({
boxPosX:-500
},0.5,{
onComplete:function(){
this.tween({
pos:{
y:700
}
},0.5,{
onComplete:function(){
this.kill()
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseIn
}).start()
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseIn
}).start(),
this.callOnce=!1)
},draw:function(){
this.parent();
var b=ig.system.context;
b.drawImage(this.bgImage.data,this.pos.x,this.pos.y);
b.drawImage(this.boxSettings.data,this.boxPosX,this.boxPosY);
b.font="80px myriadpro";
b.textAlign="center";
b.fillStyle="#000000";
b.fillStyle="#ffffff";
b.fillText(_STRINGS.Game.Pause,this.pos.x+this.size.x/2,this.pos.y+80+this.wordPosY)
}
})
});
ig.baked=!0;

ig.module("game.entities.button.button-pause").requires("impact.entity").defines(function(){
EntityButtonPause=ig.Entity.extend({
size:{
x:50,y:52
},zIndex:5E3,type:ig.Entity.TYPE.B,tweenOnce:!0,animSheet:new ig.AnimationSheet("media/graphics/game/buttons/button-pause.png",50,52),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle
},update:function(){
this.parent()
},clicked:function(){

},released:function(){
ig.game.dialogMode||(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button),
ig.game.spawnEntity(EntityOptions,0,480),ig.game.options=!0,ig.game.paused=!0)
}
})
});
ig.baked=!0;

ig.module("game.entities.button.button-back").requires("impact.entity").defines(function(){
EntityButtonBack=ig.Entity.extend({
size:{
x:95,y:95
},zIndex:10101,type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/game/buttons/button-back.png",95,114),callOnce:!0,ignorePause:!0,tweenOnce:!0,wordPosY:10,wordAlpha:0,init:function(b,c,d){
this.parent(b,c,d);
this.tween({
pos:{
y:370
}
},0.5,{
easing:ig.Tween.Easing.Cubic.EaseOut
}).start();
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle
},
update:function(){
this.parent();
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0];
ig.input.pressed("click")&&this.pointer.pos.x>=this.pos.x&&(this.pointer.pos.x<=this.pos.x+this.size.x&&this.pointer.pos.y>=this.pos.y&&this.pointer.pos.y<=this.pos.y+this.size.y)&&(ig.game.options=!1,ig.game.paused=!1,ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button),this.callOnce&&(ig.game.gameOverCheck?(this.gameOver=ig.game.getEntitiesByType(EntityGameOver)[0],this.gameOver.tween({
wordPosY:-200,boardPosY:-700,
wallAlpha:0
},0.5,{
easing:ig.Tween.Easing.Cubic.EaseIn
}).start()):ig.game.levelCompleteCheck&&(this.levelComplete=ig.game.getEntitiesByType(EntityLevelComplete)[0],this.levelComplete.tween({
unlockPosX:0,wordPosY:-200,boardPosY:-700,tweenOutPosY:-700,wallAlpha:0
},0.5,{
easing:ig.Tween.Easing.Cubic.EaseIn
}).start(),this.buttonNextLevel=ig.game.getEntitiesByType(EntityButtonNextLevel)[0],this.buttonNextLevel.tween({
pos:{
y:700
}
},0.5,{
easing:ig.Tween.Easing.Cubic.EaseIn
}).start()),this.buttonHome=ig.game.getEntitiesByType(EntityButtonHome)[0],
this.buttonHome.tween({
pos:{
y:700
}
},0.5,{
easing:ig.Tween.Easing.Cubic.EaseIn
}).start(),this.tween({
pos:{
y:700
}
},0.5,{
onComplete:function(){
(ig.game.gameOverCheck||ig.game.levelCompleteCheck)&&ig.game.director.reloadLevel()
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseIn
}).start(),this.callOnce=!1));
!ig.game.options&&!ig.game.gameOverCheck&&!ig.game.levelCompleteCheck&&this.callOnce&&(this.tween({
pos:{
y:700
}
},0.5,{
onComplete:function(){
this.kill()
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseIn
}).start(),
this.callOnce=!1);
this.isHovering=this.pointer.pos.x>=this.pos.x&&this.pointer.pos.x<=this.pos.x+this.size.x&&this.pointer.pos.y>=this.pos.y&&this.pointer.pos.y<=this.pos.y+this.size.y?!0:!1
},clicked:function(){

},released:function(){

},draw:function(){
this.parent();
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0];
var b=ig.system.context;
b.font="30px myriadpro";
b.textAlign="center";
b.fillStyle="#000000";
b.globalAlpha=this.wordAlpha;
!ig.game.levelCompleteCheck&&!ig.game.gameOverCheck?(b.fillStyle=
"#ffffff",b.fillText(_STRINGS.Game.back,this.pos.x+this.size.x/2,this.pos.y+this.wordPosY)):(b.fillStyle="#ffffff",b.fillText(_STRINGS.Game.replay,this.pos.x+this.size.x/2,this.pos.y+this.wordPosY));
b.globalAlpha=1;
this.isHovering?this.tween({
wordPosY:-10,wordAlpha:1
},0.5,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Cubic.EaseOut
}).start():this.tween({
wordPosY:10,wordAlpha:0
},0.5,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Cubic.EaseOut
}).start()
},idle:function(){
this.tween({
wordPosY:10,
wordAlpha:0
},0.5,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Cubic.EaseOut
}).start();
this.isHovering=!1;
this.tweenOnce=!0
}
})
});
ig.baked=!0;

ig.module("game.entities.button.button-home").requires("impact.entity").defines(function(){
EntityButtonHome=ig.Entity.extend({
size:{
x:96,y:96
},zIndex:10101,type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/game/buttons/button-home.png",96,117),callOnce:!0,ignorePause:!0,isHovering:!0,wordAlpha:0,wordPosY:10,tweenOnce:!0,init:function(b,c,d){
this.parent(b,c,d);
this.tween({
pos:{
y:370
}
},0.5,{
easing:ig.Tween.Easing.Cubic.EaseOut
}).start();
this.addAnim("idle",1,[0]);
this.currentAnim=
this.anims.idle
},update:function(){
this.parent();
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0];
this.goHome&&ig.game.director.jumpTo(LevelMenu);
this.pointer.pos.x>=this.pos.x&&this.pointer.pos.x<=this.pos.x+this.size.x&&this.pointer.pos.y>=this.pos.y&&this.pointer.pos.y<=this.pos.y+this.size.y&&ig.input.pressed("click")&&(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button),ig.game.options=!1,ig.game.paused=!1,this.callOnce&&(ig.game.gameOverCheck?(this.gameOver=ig.game.getEntitiesByType(EntityGameOver)[0],
this.gameOver.tween({
wordPosY:-200,boardPosY:-700,wallAlpha:0
},0.5,{
easing:ig.Tween.Easing.Cubic.EaseIn
}).start()):ig.game.levelCompleteCheck?(this.levelComplete=ig.game.getEntitiesByType(EntityLevelComplete)[0],this.levelComplete.tween({
wordPosY:-200,boardPosY:-700,tweenOutPosY:-700,wallAlpha:0,unlockPosX:0
},0.5,{
easing:ig.Tween.Easing.Cubic.EaseIn
}).start(),this.buttonNextLevel=ig.game.getEntitiesByType(EntityButtonNextLevel)[0],this.buttonNextLevel.tween({
pos:{
y:700
}
},0.5,{
easing:ig.Tween.Easing.Cubic.EaseIn
}).start()):
(this.options=ig.game.getEntitiesByType(EntityOptions)[0],this.options.tween({
wordPosY:-200
},0.5,{
easing:ig.Tween.Easing.Cubic.EaseIn
}).start()),this.buttonBack=ig.game.getEntitiesByType(EntityButtonBack)[0],this.buttonBack.tween({
pos:{
y:700
}
},0.5,{
easing:ig.Tween.Easing.Cubic.EaseIn
}).start(),this.tween({
pos:{
y:700
}
},0.5,{
onComplete:function(){
this.kill();
this.goHome=!0
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseIn
}).start(),this.callOnce=!1));
this.isHovering=this.pointer.pos.x>=this.pos.x&&this.pointer.pos.x<=
this.pos.x+this.size.x&&this.pointer.pos.y>=this.pos.y&&this.pointer.pos.y<=this.pos.y+this.size.y?!0:!1;
!ig.game.options&&!ig.game.gameOverCheck&&!ig.game.levelCompleteCheck&&this.callOnce&&(this.tween({
pos:{
y:700
}
},0.5,{
onComplete:function(){
this.kill()
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseIn
}).start(),this.callOnce=!1)
},draw:function(){
this.parent();
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0];
var b=ig.system.context;
b.font="30px myriadpro";
b.textAlign="center";
b.fillStyle=
"#000000";
b.globalAlpha=this.wordAlpha;
b.fillStyle="#ffffff";
b.fillText(_STRINGS.Game.home,this.pos.x+this.size.x/2,this.pos.y+this.wordPosY);
b.globalAlpha=1;
this.isHovering?this.tween({
wordPosY:-10,wordAlpha:1
},0.5,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Cubic.EaseOut
}).start():this.tween({
wordPosY:10,wordAlpha:0
},0.5,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Cubic.EaseOut
}).start()
},idle:function(){
this.tween({
wordPosY:10,wordAlpha:0
},0.5,{
onComplete:function(){

}.bind(this),
easing:ig.Tween.Easing.Cubic.EaseOut
}).start();
this.isHovering=!1;
this.tweenOnce=!0
}
})
});
ig.baked=!0;

ig.module("game.entities.button.button-sign").requires("impact.entity").defines(function(){
EntityButtonSign=ig.Entity.extend({
size:{
x:350,y:66
},zIndex:10101,type:ig.Entity.TYPE.B,tweenTo:0,buttonID:"",animSheet:new ig.AnimationSheet("media/graphics/game/buttons/button-sign.png",350,66),callOnce:!0,ignorePause:!0,tweenOnce:!1,boxPos:130,init:function(b,c,d){
this.parent(b,c,d);
this.tween({
pos:{
y:this.tweenTo
}
},0.5,{
easing:ig.Tween.Easing.Cubic.EaseOut
}).start();
this.addAnim("idle",1,[0]);
this.currentAnim=
this.anims.idle
},update:function(){
this.parent();
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0];
"music"==this.buttonID&&(ig.game.musicOn&&(this.tween({
boxPos:130
},0.5,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Cubic.EaseOut
}).start(),this.tweenOnce=!1),ig.game.musicOn||(this.tween({
boxPos:78
},0.5,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Cubic.EaseOut
}).start(),this.tweenOnce=!1),this.pointer.pos.x>=this.pos.x+this.size.x-125&&this.pointer.pos.x<=this.pos.x+
this.size.x-75&&this.pointer.pos.y>=this.pos.y+5&&this.pointer.pos.y<=this.pos.y+40&&ig.input.pressed("click")&&(ig.game.storage.set("musicOn-robotsVsAliens",!0),ig.soundHandler.playBackgroundMusic(),this.tweenOnce=ig.game.musicOn=!0),this.pointer.pos.x>=this.pos.x+this.size.x-75&&this.pointer.pos.x<=this.pos.x+this.size.x-25&&this.pointer.pos.y>=this.pos.y+5&&this.pointer.pos.y<=this.pos.y+40&&ig.input.pressed("click")&&(ig.game.storage.set("musicOn-robotsVsAliens",!1),ig.soundHandler.stopBackgroundMusic(),
ig.game.musicOn=!1,this.tweenOnce=!0));
"sfx"==this.buttonID&&(ig.game.sfxOn&&(this.tween({
boxPos:130
},0.5,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Cubic.EaseOut
}).start(),this.tweenOnce=!1),ig.game.sfxOn||(this.tween({
boxPos:78
},0.5,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Cubic.EaseOut
}).start(),this.tweenOnce=!1),this.pointer.pos.x>=this.pos.x+this.size.x-125&&this.pointer.pos.x<=this.pos.x+this.size.x-75&&this.pointer.pos.y>=this.pos.y+5&&this.pointer.pos.y<=
this.pos.y+40&&ig.input.pressed("click")&&(ig.game.storage.set("sfxOn-robotsVsAliens",!0),Howler.unmute(),this.tweenOnce=ig.game.sfxOn=!0),this.pointer.pos.x>=this.pos.x+this.size.x-75&&this.pointer.pos.x<=this.pos.x+this.size.x-25&&this.pointer.pos.y>=this.pos.y+5&&this.pointer.pos.y<=this.pos.y+40&&ig.input.pressed("click")&&(ig.game.storage.set("sfxOn-robotsVsAliens",!1),Howler.mute(),ig.game.sfxOn=!1,this.tweenOnce=!0));
!ig.game.options&&!ig.game.inOption&&this.callOnce&&(this.tween({
pos:{
x:700
}
},
0.5,{
onComplete:function(){
this.kill()
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseIn
}).start(),this.callOnce=!1)
},draw:function(){
this.parent();
var b=ig.system.context;
"music"==this.buttonID&&(b.font="26px myriadpro",b.fillStyle="#1f85c8",b.textAlign="left",b.fillText(_STRINGS.Game.Music,this.pos.x+30,this.pos.y+40),b.fillStyle="#000000",b.globalAlpha=0.2,b.fillRect(this.pos.x+this.size.x-this.boxPos,this.pos.y+11,50,40),b.globalAlpha=1,b.fillStyle="#1f85c8",b.globalAlpha=ig.game.musicOn?1:0.3,
b.fillText(_STRINGS.Game.On,this.pos.x+this.size.x-125,this.pos.y+40),b.globalAlpha=1,b.globalAlpha=ig.game.musicOn?0.3:1,b.fillStyle="#1f85c8",b.fillText(_STRINGS.Game.Off,this.pos.x+this.size.x-75,this.pos.y+40),b.globalAlpha=1);
"sfx"==this.buttonID&&(b.font="26px myriadpro",b.fillStyle="#1f85c8",b.textAlign="left",b.fillText(_STRINGS.Game.Sfx,this.pos.x+30,this.pos.y+40),b.fillStyle="#000000",b.globalAlpha=0.2,b.fillRect(this.pos.x+this.size.x-this.boxPos,this.pos.y+11,50,40),b.globalAlpha=1,b.fillStyle=
"#1f85c8",b.globalAlpha=ig.game.sfxOn?1:0.3,b.fillText(_STRINGS.Game.On,this.pos.x+this.size.x-125,this.pos.y+40),b.globalAlpha=1,b.fillStyle="#1f85c8",b.globalAlpha=ig.game.sfxOn?0.3:1,b.fillText(_STRINGS.Game.Off,this.pos.x+this.size.x-75,this.pos.y+40),b.globalAlpha=1)
}
})
});
ig.baked=!0;

ig.module("game.entities.button.button-next-level").requires("impact.entity").defines(function(){
EntityButtonNextLevel=ig.Entity.extend({
size:{
x:99,y:100
},zIndex:10101,type:ig.Entity.TYPE.B,playImg:new ig.Image("media/graphics/game/buttons/menu-button-play.png"),tweenOnce:!0,isHovering:!1,wordAlpha:0,wordPosY:10,init:function(b,c,d){
this.parent(b,c,d);
this.tween({
pos:{
y:290
}
},0.5,{
easing:ig.Tween.Easing.Cubic.EaseOut
}).start()
},update:function(){
this.parent()
},draw:function(){
this.parent();
this.pointer=
ig.game.getEntitiesByType(EntityPointer)[0];
var b=ig.system.context;
b.drawImage(this.playImg.data,this.pos.x,this.pos.y);
b.font="40px myriadpro";
b.textAlign="center";
b.fillStyle="#000000";
b.globalAlpha=this.wordAlpha;
b.fillText(_STRINGS.Game.next,this.pos.x+this.size.x/2+1,this.pos.y+this.wordPosY+1);
b.fillStyle="#ffffff";
b.fillText(_STRINGS.Game.next,this.pos.x+this.size.x/2,this.pos.y+this.wordPosY);
b.globalAlpha=1;
null!=this.pointer&&this.pointer.hoveringItem==this&&!this.pointer.firstClick&&(this.isHovering=
!0);
this.isHovering?this.tween({
wordPosY:130,wordAlpha:1
},0.5,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Cubic.EaseOut
}).start():this.tween({
wordPosY:90,wordAlpha:0
},0.5,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Cubic.EaseOut
}).start()
},clicked:function(){

},released:function(){
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button);
this.buttonBack=ig.game.getEntitiesByType(EntityButtonBack)[0];
this.buttonHome=ig.game.getEntitiesByType(EntityButtonHome)[0];
this.levelComplete=
ig.game.getEntitiesByType(EntityLevelComplete)[0];
this.buttonBack.tween({
pos:{
y:1200
}
},0.5,{
easing:ig.Tween.Easing.Cubic.EaseIn
}).start();
this.buttonHome.tween({
pos:{
y:1200
}
},0.5,{
easing:ig.Tween.Easing.Cubic.EaseIn
}).start();
this.levelComplete.tween({
boardPosY:-700,tweenOutPosY:-700,unlockPosX:0
},0.5,{
easing:ig.Tween.Easing.Cubic.EaseIn
}).start();
this.tween({
pos:{
y:1290
}
},0.5,{
onComplete:function(){
15>ig.game.levelCount?(ig.game.levelCount++,ig.game.director.reloadLevel()):ig.game.director.jumpTo(LevelMenu)
}.bind(this),
easing:ig.Tween.Easing.Cubic.EaseIn
}).start()
},idle:function(){
this.tween({
wordPosY:90,wordAlpha:0
},0.5,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Cubic.EaseOut
}).start();
this.isHovering=!1;
this.tweenOnce=!0
}
})
});
ig.baked=!0;

ig.module("game.entities.game-over").requires("impact.entity").defines(function(){
EntityGameOver=ig.Entity.extend({
size:{
x:50,y:50
},zIndex:10100,ignorePause:!0,bgImage:new ig.Image("media/graphics/game/wall.png"),dmgBoardImage:new ig.Image("media/graphics/game/board-damaged.png"),tweenOnce:!0,wallPosY:800,wordPosY:0,boardPosY:0,wallAlpha:0.1,init:function(b,c,d){
this.parent(b,c,d);
ig.game.gameOverCheck=!1
},update:function(){
this.parent();
ig.game.gameOverCheck&&this.tweenOnce&&(this.tween({
wallPosY:0
},
0.5,{
onComplete:function(){
ig.game.spawnEntity(EntityButtonBack,100,700);
ig.game.spawnEntity(EntityButtonHome,444,700)
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseOut
}).start(),this.tweenOnce=!1)
},draw:function(){
var b=ig.system.context;
ig.game.gameOverCheck&&(b.drawImage(this.bgImage.data,this.pos.x,this.wallPosY),b.fillStyle="#000000",b.globalAlpha=this.wallAlpha,b.fillRect(this.pos.x,this.wallPosY,640,480),b.globalAlpha=1,b.drawImage(this.dmgBoardImage.data,120,this.wallPosY+150+this.boardPosY,
400,240),b.font="24px myriadpro",b.textAlign="left",b.fillStyle="#000000",b.textAlign="right",b.textAlign="left",b.fillStyle="#ffffff",b.fillText(_STRINGS.Game["Money spent"],170,this.wallPosY+220+this.boardPosY),b.textAlign="right",b.fillText(Math.abs(ig.game.moneySpent),470,this.wallPosY+220+this.boardPosY),b.font="24px myriadpro",b.textAlign="left",b.fillStyle="#000000",b.textAlign="right",b.textAlign="left",b.fillStyle="#ffffff",b.fillText(_STRINGS.Game["Aliens killed"],170,this.wallPosY+260+
this.boardPosY),b.textAlign="right",b.fillText(ig.game.enemiesKilled,470,this.wallPosY+260+this.boardPosY),b.font="24px myriadpro",b.textAlign="left",b.fillStyle="#000000",b.textAlign="right",b.textAlign="left",b.fillStyle="#ffffff",b.fillText(_STRINGS.Game["Robots built"],170,this.wallPosY+300+this.boardPosY),b.textAlign="right",b.fillText(ig.game.robotBuilt,470,this.wallPosY+300+this.boardPosY),b.font="80px myriadpro",b.textAlign="center",b.fillStyle="#000000",b.fillStyle="#ffffff",b.fillText(_STRINGS.Game.Lost,
320,this.wallPosY+120+this.wordPosY));
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.level-complete").requires("impact.entity").defines(function(){
EntityLevelComplete=ig.Entity.extend({
size:{
x:50,y:50
},zIndex:10100,ignorePause:!0,bgImage:new ig.Image("media/graphics/game/wall.png"),boardImage:new ig.Image("media/graphics/game/board.png"),starImage:new ig.Image("media/graphics/game/star.png"),tweenOnce:!0,wallPosY:800,wordPosY:0,boardPosY:0,tweenOutPosY:0,starBurst:!1,star1PosX:0,star1PosY:0,star2PosX:0,unlockNotice1:!1,unlockNotice2:!1,unlockNotice3:!1,unlockNotice4:!1,
robot2:new ig.Image("media/graphics/game/robot/robot2.png"),robot3:new ig.Image("media/graphics/game/robot/robot3.png"),robot4:new ig.Image("media/graphics/game/robot/robot4.png"),robot5:new ig.Image("media/graphics/game/robot/mine.png"),unlockSign:new ig.Image("media/graphics/game/unlock-board.png"),unlockPosX:0,init:function(b,c,d){
this.parent(b,c,d);
this.unlockNotice4=this.unlockNotice3=this.unlockNotice2=this.unlockNotice1=ig.game.levelCompleteCheck=!1;
this.unlockPosX=0
},update:function(){
this.parent();

ig.game.levelCompleteCheck&&this.tweenOnce&&(this.tween({
unlockPosX:160
},0.5,{
easing:ig.Tween.Easing.Cubic.EaseOut
}).start(),1==ig.game.levelCount&&!ig.game.robotUnlocked[1]?(ig.game.robotUnlocked[1]=!0,ig.game.storage.set("robotUnlocked-robotVsAliens",ig.game.robotUnlocked),this.unlockNotice1=!0):2==ig.game.levelCount&&!ig.game.robotUnlocked[2]?(ig.game.robotUnlocked[2]=!0,ig.game.storage.set("robotUnlocked-robotVsAliens",ig.game.robotUnlocked),this.unlockNotice2=!0):3==ig.game.levelCount&&!ig.game.robotUnlocked[3]?
(ig.game.robotUnlocked[3]=!0,ig.game.storage.set("robotUnlocked-robotVsAliens",ig.game.robotUnlocked),this.unlockNotice3=!0):4==ig.game.levelCount&&!ig.game.robotUnlocked[4]&&(ig.game.robotUnlocked[4]=!0,ig.game.storage.set("robotUnlocked-robotVsAliens",ig.game.robotUnlocked),this.unlockNotice4=!0),this.tween({
wallPosY:0
},0.5,{
onComplete:function(){
ig.game.spawnEntity(EntityButtonBack,100,700);
ig.game.spawnEntity(EntityButtonHome,444,700);
ig.game.spawnEntity(EntityButtonNextLevel,270,this.pos.y+1290);

this.starBurst=!0;
this.tween({
star1PosX:-100,star2PosX:100,star1PosY:-10
},0.5,{
easing:ig.Tween.Easing.Cubic.EaseOut
}).start()
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseOut
}).start(),this.tweenOnce=!1)
},draw:function(){
var b=ig.system.context;
ig.game.levelCompleteCheck&&(b.drawImage(this.bgImage.data,this.pos.x,this.wallPosY),b.globalAlpha=0.6,b.drawImage(this.starImage.data,170+this.star1PosX,this.wallPosY+150+this.star1PosY+this.tweenOutPosY,30,30),b.globalAlpha=0.5,b.drawImage(this.starImage.data,
190+this.star1PosX,this.wallPosY+180+this.star1PosY+this.tweenOutPosY,40,40),b.globalAlpha=0.8,b.drawImage(this.starImage.data,180+this.star1PosX,this.wallPosY+220+this.star1PosY+this.tweenOutPosY,45,45),b.globalAlpha=0.6,b.drawImage(this.starImage.data,150+this.star1PosX,this.wallPosY+190+this.star1PosY+this.tweenOutPosY,30,30),b.globalAlpha=0.5,b.drawImage(this.starImage.data,170+this.star1PosX,this.wallPosY+270+this.star1PosY+this.tweenOutPosY,25,25),b.globalAlpha=0.7,b.drawImage(this.starImage.data,
195+this.star1PosX,this.wallPosY+290+this.star1PosY+this.tweenOutPosY,45,45),b.globalAlpha=0.8,b.drawImage(this.starImage.data,160+this.star1PosX,this.wallPosY+240+this.star1PosY+this.tweenOutPosY,20,20),b.globalAlpha=0.3,b.drawImage(this.starImage.data,150+this.star1PosX,this.wallPosY+300+this.star1PosY+this.tweenOutPosY,30,30),b.globalAlpha=1,b.globalAlpha=0.6,b.drawImage(this.starImage.data,470+this.star2PosX-30,this.wallPosY+150+this.star1PosY+this.tweenOutPosY,30,30),b.globalAlpha=0.5,b.drawImage(this.starImage.data,
450+this.star2PosX-40,this.wallPosY+180+this.star1PosY+this.tweenOutPosY,40,40),b.globalAlpha=0.8,b.drawImage(this.starImage.data,460+this.star2PosX-45,this.wallPosY+220+this.star1PosY+this.tweenOutPosY,45,45),b.globalAlpha=0.6,b.drawImage(this.starImage.data,490+this.star2PosX-30,this.wallPosY+190+this.star1PosY+this.tweenOutPosY,30,30),b.globalAlpha=0.5,b.drawImage(this.starImage.data,470+this.star2PosX-25,this.wallPosY+270+this.star1PosY+this.tweenOutPosY,25,25),b.globalAlpha=0.7,b.drawImage(this.starImage.data,
445+this.star2PosX-45,this.wallPosY+290+this.star1PosY+this.tweenOutPosY,45,45),b.globalAlpha=0.8,b.drawImage(this.starImage.data,480+this.star2PosX-20,this.wallPosY+240+this.star1PosY+this.tweenOutPosY,20,20),b.globalAlpha=0.3,b.drawImage(this.starImage.data,490+this.star2PosX-30,this.wallPosY+300+this.star1PosY+this.tweenOutPosY,30,30),b.globalAlpha=1,b.drawImage(this.boardImage.data,120,this.wallPosY+130+this.boardPosY,400,240),b.font="24px myriadpro",b.textAlign="left",b.fillStyle="#000000",b.textAlign=
"right",b.textAlign="left",b.fillStyle="#ffffff",b.fillText(_STRINGS.Game["Money spent"],170,this.wallPosY+200+this.boardPosY),b.textAlign="right",b.fillText(Math.abs(ig.game.moneySpent),470,this.wallPosY+200+this.boardPosY),b.font="24px myriadpro",b.textAlign="left",b.fillStyle="#000000",b.textAlign="right",b.textAlign="left",b.fillStyle="#ffffff",b.fillText(_STRINGS.Game["Aliens killed"],170,this.wallPosY+240+this.boardPosY),b.textAlign="right",b.fillText(ig.game.enemiesKilled,470,this.wallPosY+
240+this.boardPosY),b.font="24px myriadpro",b.textAlign="left",b.fillStyle="#000000",b.textAlign="right",b.textAlign="left",b.fillStyle="#ffffff",b.fillText(_STRINGS.Game["Robots built"],170,this.wallPosY+280+this.boardPosY),b.textAlign="right",b.fillText(ig.game.robotBuilt,470,this.wallPosY+280+this.boardPosY),b.font="60px myriadpro",b.textAlign="center",b.fillStyle="#000000",b.fillStyle="#ffffff",b.fillText(_STRINGS.Game.Won+ig.game.levelCount+_STRINGS.Game.Won2,320,this.wallPosY+100+this.wordPosY+
this.tweenOutPosY),ig.game.levelCount<ig.game.levelUnlocked.length&&(ig.game.levelUnlocked[ig.game.levelCount]=!0,ig.game.storage.set("levelUnlocked-robotsVsAliens",ig.game.levelUnlocked)),b.font="14px myriadpro",b.textAlign="center",b.fillStyle="#000000",this.unlockNotice1?(b.drawImage(this.unlockSign.data,-160+this.unlockPosX,140,150,400),b.fillStyle="#1f85c8",b.fillText(_STRINGS.Game.unlockNotice,-85+this.unlockPosX,170),b.textAlign="center",b.fillText(_STRINGS.Game.unlockNotice1,-85+this.unlockPosX,
320),b.drawImage(this.robot2.data,0,50,200,200,-170+this.unlockPosX,150,200,200)):this.unlockNotice2?(b.drawImage(this.unlockSign.data,-160+this.unlockPosX,140,150,400),b.fillStyle="#1f85c8",b.fillText(_STRINGS.Game.unlockNotice,-85+this.unlockPosX,170),b.textAlign="center",b.fillText(_STRINGS.Game.unlockNotice2,-85+this.unlockPosX,320),b.drawImage(this.robot3.data,0,50,180,180,-180+this.unlockPosX,150,200,200)):this.unlockNotice3?(b.drawImage(this.unlockSign.data,-160+this.unlockPosX,140,150,400),
b.fillStyle="#1f85c8",b.fillText(_STRINGS.Game.unlockNotice,-85+this.unlockPosX,170),b.textAlign="center",b.fillText(_STRINGS.Game.unlockNotice3,-85+this.unlockPosX,320),b.drawImage(this.robot4.data,0,50,180,180,-180+this.unlockPosX,160,200,200)):this.unlockNotice4&&(b.drawImage(this.unlockSign.data,-160+this.unlockPosX,140,150,400),b.fillStyle="#1f85c8",b.fillText(_STRINGS.Game.unlockNotice,-85+this.unlockPosX,170),b.textAlign="center",b.fillText(_STRINGS.Game.unlockNotice4,-85+this.unlockPosX,320),
b.drawImage(this.robot5.data,0,0,80,39,-140+this.unlockPosX,230,110,38)));
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.progression").requires("impact.entity").defines(function(){
EntityProgression=ig.Entity.extend({
size:{
x:144,y:35
},zIndex:2E3,progressBar:new ig.Image("media/graphics/game/backpiece.png"),progressBarBar:new ig.Image("media/graphics/game/backpiece-bar.png"),miniAlien:new ig.Image("media/graphics/game/mini-alien.png"),progressMeter:0,init:function(b,c,d){
this.parent(b,c,d)
},update:function(){
this.parent()
},draw:function(){
this.parent();
this.spawner=ig.game.getEntitiesByType(EntitySpawner)[0];

this.maxProgressMeter=this.spawner.spawnAmount/this.spawner.maxSpawn;
this.progressMeter<this.maxProgressMeter&&(this.progressMeter+=0.0010);
var b=ig.system.context;
b.drawImage(this.progressBar.data,263,12);
0>=this.progressMeter?(b.drawImage(this.progressBarBar.data,0,0,1.44,35,263,12,1.44,35),b.drawImage(this.miniAlien.data,this.pos.x+1.25,6)):1<=this.progressMeter?(b.drawImage(this.progressBarBar.data,0,0,144,35,263,12,144,35),b.drawImage(this.miniAlien.data,this.pos.x+125,6)):(b.drawImage(this.progressBarBar.data,
0,0,144*this.progressMeter,35,263,12,144*this.progressMeter,35),b.drawImage(this.miniAlien.data,this.pos.x+125*this.progressMeter,6))
}
})
});
ig.baked=!0;

ig.module("game.entities.tutorial").requires("impact.entity").defines(function(){
EntityTutorial=ig.Entity.extend({
size:{
x:640,y:480
},zIndex:1999,ignorePause:!0,dialogPosX:700,dialogPosX2:700,proceed:0,task:0,tweenOnce:!0,originX:60,originY:330,bgAlpha:0,laneAlpha:0,lineWidth:6,lineOn:!0,showText:!1,robot1:new ig.Image("media/graphics/game/robot/robot1.png"),init:function(b,c,d){
this.parent(b,c,d);
this.dialogPosX=-1400;
this.dialogPosX2=-1E3;
this.proceed=0;
this.tween({
dialogPosX:0,bgAlpha:0.3
},1,{
onComplete:function(){
this.tween({
dialogPosX2:0
},
0.5,{
onComplete:function(){
this.proceed=1
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseOut
}).start()
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseOut
}).start()
},update:function(){
this.parent();
ig.input.pressed("click")&&0!=this.proceed&&(11>this.proceed?this.proceed++:11==this.proceed?ig.game.tutorialLevelCompleteCheck&&(this.proceed=12):12==this.proceed?(this.central=ig.game.getEntitiesByType(EntityCentral)[0],this.central.tween({
wallPosY:0
},0.5,{
onComplete:function(){
ig.game.storage.set("firstRun-robotsVsAliens",
!1);
ig.game.firstRun=!1;
ig.game.director.jumpTo(LevelMenu)
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseOut
}).start()):15==this.proceed&&(this.central=ig.game.getEntitiesByType(EntityCentral)[0],this.central.tween({
wallPosY:0
},0.5,{
onComplete:function(){
ig.game.director.reloadLevel()
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseOut
}).start()));
this.laneGlow?this.lineOn&&(this.tween({
laneAlpha:0.6
},2,{
onComplete:function(){
this.tween({
laneAlpha:0.3
},2,{
onComplete:function(){
this.lineOn=!0
}.bind(this)
}).start()
}.bind(this)
}).start(),
this.lineOn=!1):this.lineOn&&(this.tween({
lineWidth:4
},1,{
onComplete:function(){
this.tween({
lineWidth:8
},1,{
onComplete:function(){
this.lineOn=!0
}.bind(this)
}).start()
}.bind(this)
}).start(),this.lineOn=!1)
},draw:function(){
this.parent();
var b=ig.system.context;
b.fillStyle="red";
b.globalAlpha=this.laneAlpha;
b.globalAlpha=1;
b.fillStyle="#000000";
b.globalAlpha=this.bgAlpha;
b.fillRect(0,0,640,480);
b.globalAlpha=1;
b.globalAlpha=0.4;
b.fillRect(0+this.dialogPosX,140,640,200);
b.fillStyle="#ffffff";
b.fillRect(0+
this.dialogPosX,130,760,20);
b.fillRect(0+this.dialogPosX,330,760,20);
b.globalAlpha=1;
b.drawImage(this.robot1.data,0,0,180,180,0+this.dialogPosX2,70,220,220);
b.fillStyle="#ffffff";
b.font="24px myriadpro";
b.textAlign="left";
1==this.proceed?(b.fillText(_STRINGS.Game.tutorial1a,150,200),b.fillText(_STRINGS.Game.tutorial1b,150,250),b.fillText(_STRINGS.Game.tutorial1c,150,300)):2==this.proceed?(b.fillText(_STRINGS.Game.tutorial2a,150,200),b.fillText(_STRINGS.Game.tutorial2b,150,250)):3==this.proceed?(b.fillText(_STRINGS.Game.tutorial3a,
150,200),b.fillText(_STRINGS.Game.tutorial3b,150,250)):4==this.proceed?(b.fillText(_STRINGS.Game.tutorial4a,150,200),b.fillText(_STRINGS.Game.tutorial4b,150,250),b.fillText(_STRINGS.Game.tutorial4c,150,300),this.tweenOnce&&(this.tween({
bgAlpha:0.5
},0.5,{
easing:ig.Tween.Easing.Cubic.EaseIn
}).start(),this.tweenOnce=!1),b.strokeStyle="white",b.lineWidth=this.lineWidth,b.strokeRect(280,380,360,110)):5==this.proceed?(b.fillText(_STRINGS.Game.tutorial5a,150,200),b.fillText(_STRINGS.Game.tutorial5b,150,
250),ig.ua.mobile||b.fillText(_STRINGS.Game.tutorial5c,150,300),b.strokeStyle="white",b.lineWidth=this.lineWidth,b.strokeRect(50,410,220,65)):6==this.proceed?(b.fillText(_STRINGS.Game.tutorial6a,150,200),b.fillText(_STRINGS.Game.tutorial6b,150,250),b.fillText(_STRINGS.Game.tutorial6c,150,300),b.strokeStyle="white",b.lineWidth=this.lineWidth,b.strokeRect(420,5,180,55)):7==this.proceed?(b.fillText(_STRINGS.Game.tutorial7a,150,200),b.fillText(_STRINGS.Game.tutorial7b,150,250),b.fillText(_STRINGS.Game.tutorial7c,
150,300),b.strokeStyle="white",b.lineWidth=this.lineWidth,b.strokeRect(240,5,180,55)):8==this.proceed?(b.fillText(_STRINGS.Game.tutorial8a,150,200),b.fillText(_STRINGS.Game.tutorial8b,150,250),b.fillText(_STRINGS.Game.tutorial8c,150,300),b.strokeStyle="white",b.lineWidth=this.lineWidth,b.strokeRect(65,5,180,55)):9==this.proceed?(b.fillText(_STRINGS.Game.tutorial9a,150,200),b.fillText(_STRINGS.Game.tutorial9b,150,250),b.fillText(_STRINGS.Game.tutorial9c,150,300)):10==this.proceed?(b.fillText(_STRINGS.Game.tutorial10a,
150,200),b.fillText(_STRINGS.Game.tutorial10b,150,250),b.fillText(_STRINGS.Game.tutorial10c,150,300)):11==this.proceed?this.tweenOnce||(this.tween({
dialogPosX2:-700
},0.5,{
onComplete:function(){
this.tween({
dialogPosX:-1E3,bgAlpha:0,laneAlpha:0.5
},0.5,{
onComplete:function(){
this.laneGlow=!0
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseIn
}).start()
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseIn
}).start(),ig.game.dialogMode=!1,ig.game.isScrolling=!0,this.scroller=ig.game.getEntitiesByType(EntityScreenScroller)[0],
this.scroller.tween({
iconPos:160
},2,{
onComplete:function(){
this.scroller.tween({

},5,{
onComplete:function(){
this.scroller.tween({
iconPos:20
},1,{
onComplete:function(){
ig.game.isScrolling=!1
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseInOut
}).start()
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseInOut
}).start()
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseInOut
}).start(),this.tweenOnce=!0):12==this.proceed?(this.tweenOnce&&(this.laneGlow=!1,this.tween({
dialogPosX2:0,bgAlpha:0.5,dialogPosX:0
},0.5,{
onComplete:function(){
this.showText=
!0
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseOut
}).start(),this.tweenOnce=!1),this.laneAlpha=0,this.showText&&(b.fillText(_STRINGS.Game.tutorial11a,150,200),b.fillText(_STRINGS.Game.tutorial11b,150,250),b.fillText(_STRINGS.Game.tutorial11c,150,300))):15==this.proceed&&(this.tweenOnce&&(this.laneGlow=!1,this.tween({
dialogPosX2:0,bgAlpha:0.5,dialogPosX:0
},0.5,{
onComplete:function(){
this.showText=!0
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseOut
}).start(),this.tweenOnce=!1),this.laneAlpha=0,ig.game.dialogMode=
!0,this.showText&&(b.fillText(_STRINGS.Game.tutorial15a,150,200),b.fillText(_STRINGS.Game.tutorial15b,150,250),b.fillText(_STRINGS.Game.tutorial15c,150,300)))
}
})
});
ig.baked=!0;

ig.module("game.entities.level-dialog").requires("impact.entity").defines(function(){
EntityLevelDialog=ig.Entity.extend({
size:{
x:50,y:50
},zIndex:1999,dialogPosX:700,dialogPosX2:700,proceed:0,tweenOnce:!0,bgAlpha:0,robot1:new ig.Image("media/graphics/game/robot/robot1.png"),init:function(b,c,d){
this.parent(b,c,d);
this.dialogPosX=-1400;
this.dialogPosX2=-1E3;
this.proceed=0;
this.tween({
dialogPosX:0,bgAlpha:0.3
},1,{
onComplete:function(){
this.tween({
dialogPosX2:0
},0.5,{
onComplete:function(){
this.proceed=
1
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseOut
}).start()
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseOut
}).start()
},update:function(){
this.parent();
if(ig.input.pressed("click"))switch(ig.game.levelCount){
case 1:0!=this.proceed&&2>this.proceed&&this.proceed++;
break;
case 2:0!=this.proceed&&3>this.proceed&&this.proceed++;
break;
case 3:0!=this.proceed&&3>this.proceed&&this.proceed++;
break;
case 4:0!=this.proceed&&3>this.proceed&&this.proceed++;
break;
case 5:0!=this.proceed&&4>this.proceed&&this.proceed++;

break;
case 6:0!=this.proceed&&3>this.proceed&&this.proceed++;
break;
case 7:0!=this.proceed&&3>this.proceed&&this.proceed++;
break;
case 8:0!=this.proceed&&3>this.proceed&&this.proceed++;
break;
case 9:0!=this.proceed&&3>this.proceed&&this.proceed++;
break;
case 10:0!=this.proceed&&3>this.proceed&&this.proceed++;
break;
case 11:0!=this.proceed&&3>this.proceed&&this.proceed++;
break;
case 12:0!=this.proceed&&3>this.proceed&&this.proceed++;
break;
case 13:0!=this.proceed&&3>this.proceed&&this.proceed++;
break;
case 14:0!=
this.proceed&&3>this.proceed&&this.proceed++;
break;
case 15:0!=this.proceed&&3>this.proceed&&this.proceed++
}
},draw:function(){
this.parent();
var b=ig.system.context;
b.fillStyle="#000000";
b.globalAlpha=this.bgAlpha;
b.fillRect(0,0,640,480);
b.globalAlpha=1;
b.globalAlpha=0.4;
b.fillRect(0+this.dialogPosX,140,640,200);
b.fillStyle="#ffffff";
b.fillRect(0+this.dialogPosX,130,760,20);
b.fillRect(0+this.dialogPosX,330,760,20);
b.globalAlpha=1;
b.drawImage(this.robot1.data,0,0,180,180,0+this.dialogPosX2,70,220,220);

b.fillStyle="#ffffff";
b.font="24px myriadpro";
b.textAlign="left";
switch(ig.game.levelCount){
case 1:1==this.proceed?(b.fillText(_STRINGS.Game.levelDialog1a,150,200),b.fillText(_STRINGS.Game.levelDialog1b,150,250)):2==this.proceed&&this.tweenOnce&&(this.tween({
dialogPosX2:-700
},0.5,{
onComplete:function(){
this.tween({
dialogPosX:-1E3,bgAlpha:0
},0.5,{
easing:ig.Tween.Easing.Cubic.EaseIn
}).start()
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseIn
}).start(),ig.game.dialogMode=!1,ig.game.isScrolling=!0,this.scroller=
ig.game.getEntitiesByType(EntityScreenScroller)[0],this.scroller.tween({
iconPos:160
},2,{
onComplete:function(){
this.scroller.tween({

},5,{
onComplete:function(){
this.scroller.tween({
iconPos:20
},1,{
onComplete:function(){
ig.game.isScrolling=!1
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseInOut
}).start()
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseInOut
}).start()
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseInOut
}).start(),this.tweenOnce=!1);
break;
case 2:1==this.proceed?(b.fillText(_STRINGS.Game.levelDialog2a,
150,200),b.fillText(_STRINGS.Game.levelDialog2b,150,250)):2==this.proceed?(b.fillText(_STRINGS.Game.levelDialog2c,150,200),b.fillText(_STRINGS.Game.levelDialog2d,150,250),b.fillText(_STRINGS.Game.levelDialog2e,150,300)):3==this.proceed&&this.tweenOnce&&(this.tween({
dialogPosX2:-700
},0.5,{
onComplete:function(){
this.tween({
dialogPosX:-1E3,bgAlpha:0
},0.5,{
easing:ig.Tween.Easing.Cubic.EaseIn
}).start()
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseIn
}).start(),ig.game.dialogMode=!1,ig.game.isScrolling=
!0,this.scroller=ig.game.getEntitiesByType(EntityScreenScroller)[0],this.scroller.tween({
iconPos:160
},2,{
onComplete:function(){
this.scroller.tween({

},5,{
onComplete:function(){
this.scroller.tween({
iconPos:20
},1,{
onComplete:function(){
ig.game.isScrolling=!1
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseInOut
}).start()
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseInOut
}).start()
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseInOut
}).start(),this.tweenOnce=!1);
break;
case 3:1==this.proceed?(b.fillText(_STRINGS.Game.levelDialog3a,
150,200),b.fillText(_STRINGS.Game.levelDialog3b,150,250),b.fillText(_STRINGS.Game.levelDialog3c,150,300)):2==this.proceed?(b.fillText(_STRINGS.Game.levelDialog3d,150,200),b.fillText(_STRINGS.Game.levelDialog3e,150,250),b.fillText(_STRINGS.Game.levelDialog3f,150,300)):3==this.proceed&&this.tweenOnce&&(this.tween({
dialogPosX2:-700
},0.5,{
onComplete:function(){
this.tween({
dialogPosX:-1E3,bgAlpha:0
},0.5,{
easing:ig.Tween.Easing.Cubic.EaseIn
}).start()
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseIn
}).start(),
ig.game.dialogMode=!1,ig.game.isScrolling=!0,this.scroller=ig.game.getEntitiesByType(EntityScreenScroller)[0],this.scroller.tween({
iconPos:160
},2,{
onComplete:function(){
this.scroller.tween({

},5,{
onComplete:function(){
this.scroller.tween({
iconPos:20
},1,{
onComplete:function(){
ig.game.isScrolling=!1
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseInOut
}).start()
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseInOut
}).start()
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseInOut
}).start(),this.tweenOnce=!1);
break;

case 4:1==this.proceed?(b.fillText(_STRINGS.Game.levelDialog4a,150,200),b.fillText(_STRINGS.Game.levelDialog4b,150,250),b.fillText(_STRINGS.Game.levelDialog4c,150,300)):2==this.proceed?(b.fillText(_STRINGS.Game.levelDialog4d,150,200),b.fillText(_STRINGS.Game.levelDialog4e,150,250),b.fillText(_STRINGS.Game.levelDialog4f,150,300)):3==this.proceed&&this.tweenOnce&&(this.tween({
dialogPosX2:-700
},0.5,{
onComplete:function(){
this.tween({
dialogPosX:-1E3,bgAlpha:0
},0.5,{
easing:ig.Tween.Easing.Cubic.EaseIn
}).start()
}.bind(this),
easing:ig.Tween.Easing.Cubic.EaseIn
}).start(),ig.game.dialogMode=!1,ig.game.isScrolling=!0,this.scroller=ig.game.getEntitiesByType(EntityScreenScroller)[0],this.scroller.tween({
iconPos:160
},2,{
onComplete:function(){
this.scroller.tween({

},5,{
onComplete:function(){
this.scroller.tween({
iconPos:20
},1,{
onComplete:function(){
ig.game.isScrolling=!1
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseInOut
}).start()
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseInOut
}).start()
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseInOut
}).start(),
this.tweenOnce=!1);
break;
case 5:1==this.proceed?(b.fillText(_STRINGS.Game.levelDialog5a,150,200),b.fillText(_STRINGS.Game.levelDialog5b,150,250),b.fillText(_STRINGS.Game.levelDialog5c,150,300)):2==this.proceed?(b.fillText(_STRINGS.Game.levelDialog5d,150,200),b.fillText(_STRINGS.Game.levelDialog5e,150,250),b.fillText(_STRINGS.Game.levelDialog5f,150,300)):3==this.proceed?(b.fillText(_STRINGS.Game.levelDialog5g,150,200),b.fillText(_STRINGS.Game.levelDialog5h,150,250)):4==this.proceed&&this.tweenOnce&&
(this.tween({
dialogPosX2:-700
},0.5,{
onComplete:function(){
this.tween({
dialogPosX:-1E3,bgAlpha:0
},0.5,{
easing:ig.Tween.Easing.Cubic.EaseIn
}).start()
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseIn
}).start(),ig.game.dialogMode=!1,ig.game.isScrolling=!0,this.scroller=ig.game.getEntitiesByType(EntityScreenScroller)[0],this.scroller.tween({
iconPos:160
},2,{
onComplete:function(){
this.scroller.tween({

},5,{
onComplete:function(){
this.scroller.tween({
iconPos:20
},1,{
onComplete:function(){
ig.game.isScrolling=
!1
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseInOut
}).start()
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseInOut
}).start()
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseInOut
}).start(),this.tweenOnce=!1);
break;
case 6:1==this.proceed?(b.fillText(_STRINGS.Game.levelDialog6a,150,200),b.fillText(_STRINGS.Game.levelDialog6b,150,250)):2==this.proceed?(b.fillText(_STRINGS.Game.levelDialog6c,150,200),b.fillText(_STRINGS.Game.levelDialog6d,150,250)):3==this.proceed&&this.tweenOnce&&(this.tween({
dialogPosX2:-700
},
0.5,{
onComplete:function(){
this.tween({
dialogPosX:-1E3,bgAlpha:0
},0.5,{
easing:ig.Tween.Easing.Cubic.EaseIn
}).start()
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseIn
}).start(),ig.game.dialogMode=!1,ig.game.isScrolling=!0,this.scroller=ig.game.getEntitiesByType(EntityScreenScroller)[0],this.scroller.tween({
iconPos:160
},2,{
onComplete:function(){
this.scroller.tween({

},5,{
onComplete:function(){
this.scroller.tween({
iconPos:20
},1,{
onComplete:function(){
ig.game.isScrolling=!1
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseInOut
}).start()
}.bind(this),
easing:ig.Tween.Easing.Cubic.EaseInOut
}).start()
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseInOut
}).start(),this.tweenOnce=!1);
break;
case 7:1==this.proceed?(b.fillText(_STRINGS.Game.levelDialog7a,150,200),b.fillText(_STRINGS.Game.levelDialog7b,150,250)):2==this.proceed?(b.fillText(_STRINGS.Game.levelDialog7c,150,200),b.fillText(_STRINGS.Game.levelDialog7d,150,250)):3==this.proceed&&this.tweenOnce&&(this.tween({
dialogPosX2:-700
},0.5,{
onComplete:function(){
this.tween({
dialogPosX:-1E3,bgAlpha:0
},0.5,
{
easing:ig.Tween.Easing.Cubic.EaseIn
}).start()
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseIn
}).start(),ig.game.dialogMode=!1,ig.game.isScrolling=!0,this.scroller=ig.game.getEntitiesByType(EntityScreenScroller)[0],this.scroller.tween({
iconPos:160
},2,{
onComplete:function(){
this.scroller.tween({

},5,{
onComplete:function(){
this.scroller.tween({
iconPos:20
},1,{
onComplete:function(){
ig.game.isScrolling=!1
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseInOut
}).start()
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseInOut
}).start()
}.bind(this),
easing:ig.Tween.Easing.Cubic.EaseInOut
}).start(),this.tweenOnce=!1);
break;
case 8:1==this.proceed?(b.fillText(_STRINGS.Game.levelDialog8a,150,200),b.fillText(_STRINGS.Game.levelDialog8b,150,250)):2==this.proceed?(b.fillText(_STRINGS.Game.levelDialog8c,150,200),b.fillText(_STRINGS.Game.levelDialog8d,150,250),b.fillText(_STRINGS.Game.levelDialog8e,150,300)):3==this.proceed&&this.tweenOnce&&(this.tween({
dialogPosX2:-700
},0.5,{
onComplete:function(){
this.tween({
dialogPosX:-1E3,bgAlpha:0
},0.5,{
easing:ig.Tween.Easing.Cubic.EaseIn
}).start()
}.bind(this),
easing:ig.Tween.Easing.Cubic.EaseIn
}).start(),ig.game.dialogMode=!1,ig.game.isScrolling=!0,this.scroller=ig.game.getEntitiesByType(EntityScreenScroller)[0],this.scroller.tween({
iconPos:160
},2,{
onComplete:function(){
this.scroller.tween({

},5,{
onComplete:function(){
this.scroller.tween({
iconPos:20
},1,{
onComplete:function(){
ig.game.isScrolling=!1
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseInOut
}).start()
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseInOut
}).start()
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseInOut
}).start(),
this.tweenOnce=!1);
break;
case 9:1==this.proceed?(b.fillText(_STRINGS.Game.levelDialog9a,150,200),b.fillText(_STRINGS.Game.levelDialog9b,150,250)):2==this.proceed?(b.fillText(_STRINGS.Game.levelDialog9c,150,200),b.fillText(_STRINGS.Game.levelDialog9d,150,250)):3==this.proceed&&this.tweenOnce&&(this.tween({
dialogPosX2:-700
},0.5,{
onComplete:function(){
this.tween({
dialogPosX:-1E3,bgAlpha:0
},0.5,{
easing:ig.Tween.Easing.Cubic.EaseIn
}).start()
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseIn
}).start(),ig.game.dialogMode=
!1,ig.game.isScrolling=!0,this.scroller=ig.game.getEntitiesByType(EntityScreenScroller)[0],this.scroller.tween({
iconPos:160
},2,{
onComplete:function(){
this.scroller.tween({

},5,{
onComplete:function(){
this.scroller.tween({
iconPos:20
},1,{
onComplete:function(){
ig.game.isScrolling=!1
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseInOut
}).start()
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseInOut
}).start()
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseInOut
}).start(),this.tweenOnce=!1);
break;
case 10:1==this.proceed?
(b.fillText(_STRINGS.Game.levelDialog10a,150,200),b.fillText(_STRINGS.Game.levelDialog10b,150,250)):2==this.proceed?(b.fillText(_STRINGS.Game.levelDialog10c,150,200),b.fillText(_STRINGS.Game.levelDialog10d,150,250),b.fillText(_STRINGS.Game.levelDialog10e,150,300)):3==this.proceed&&this.tweenOnce&&(this.tween({
dialogPosX2:-700
},0.5,{
onComplete:function(){
this.tween({
dialogPosX:-1E3,bgAlpha:0
},0.5,{
easing:ig.Tween.Easing.Cubic.EaseIn
}).start()
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseIn
}).start(),
ig.game.dialogMode=!1,ig.game.isScrolling=!0,this.scroller=ig.game.getEntitiesByType(EntityScreenScroller)[0],this.scroller.tween({
iconPos:160
},2,{
onComplete:function(){
this.scroller.tween({

},5,{
onComplete:function(){
this.scroller.tween({
iconPos:20
},1,{
onComplete:function(){
ig.game.isScrolling=!1
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseInOut
}).start()
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseInOut
}).start()
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseInOut
}).start(),this.tweenOnce=!1);
break;

case 11:1==this.proceed?(b.fillText(_STRINGS.Game.levelDialog11a,150,200),b.fillText(_STRINGS.Game.levelDialog11b,150,250)):2==this.proceed?(b.fillText(_STRINGS.Game.levelDialog11c,150,200),b.fillText(_STRINGS.Game.levelDialog11d,150,250)):3==this.proceed&&this.tweenOnce&&(this.tween({
dialogPosX2:-700
},0.5,{
onComplete:function(){
this.tween({
dialogPosX:-1E3,bgAlpha:0
},0.5,{
easing:ig.Tween.Easing.Cubic.EaseIn
}).start()
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseIn
}).start(),ig.game.dialogMode=!1,
ig.game.isScrolling=!0,this.scroller=ig.game.getEntitiesByType(EntityScreenScroller)[0],this.scroller.tween({
iconPos:160
},2,{
onComplete:function(){
this.scroller.tween({

},5,{
onComplete:function(){
this.scroller.tween({
iconPos:20
},1,{
onComplete:function(){
ig.game.isScrolling=!1
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseInOut
}).start()
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseInOut
}).start()
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseInOut
}).start(),this.tweenOnce=!1);
break;
case 12:1==this.proceed?
(b.fillText(_STRINGS.Game.levelDialog12a,150,200),b.fillText(_STRINGS.Game.levelDialog12b,150,250)):2==this.proceed?(b.fillText(_STRINGS.Game.levelDialog12c,150,200),b.fillText(_STRINGS.Game.levelDialog12d,150,250)):3==this.proceed&&this.tweenOnce&&(this.tween({
dialogPosX2:-700
},0.5,{
onComplete:function(){
this.tween({
dialogPosX:-1E3,bgAlpha:0
},0.5,{
easing:ig.Tween.Easing.Cubic.EaseIn
}).start()
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseIn
}).start(),ig.game.dialogMode=!1,ig.game.isScrolling=!0,this.scroller=
ig.game.getEntitiesByType(EntityScreenScroller)[0],this.scroller.tween({
iconPos:160
},2,{
onComplete:function(){
this.scroller.tween({

},5,{
onComplete:function(){
this.scroller.tween({
iconPos:20
},1,{
onComplete:function(){
ig.game.isScrolling=!1
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseInOut
}).start()
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseInOut
}).start()
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseInOut
}).start(),this.tweenOnce=!1);
break;
case 13:1==this.proceed?(b.fillText(_STRINGS.Game.levelDialog13a,
150,200),b.fillText(_STRINGS.Game.levelDialog13b,150,250)):2==this.proceed?(b.fillText(_STRINGS.Game.levelDialog13c,150,200),b.fillText(_STRINGS.Game.levelDialog13d,150,250)):3==this.proceed&&this.tweenOnce&&(this.tween({
dialogPosX2:-700
},0.5,{
onComplete:function(){
this.tween({
dialogPosX:-1E3,bgAlpha:0
},0.5,{
easing:ig.Tween.Easing.Cubic.EaseIn
}).start()
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseIn
}).start(),ig.game.dialogMode=!1,ig.game.isScrolling=!0,this.scroller=ig.game.getEntitiesByType(EntityScreenScroller)[0],
this.scroller.tween({
iconPos:160
},2,{
onComplete:function(){
this.scroller.tween({

},5,{
onComplete:function(){
this.scroller.tween({
iconPos:20
},1,{
onComplete:function(){
ig.game.isScrolling=!1
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseInOut
}).start()
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseInOut
}).start()
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseInOut
}).start(),this.tweenOnce=!1);
break;
case 14:1==this.proceed?(b.fillText(_STRINGS.Game.levelDialog14a,150,200),b.fillText(_STRINGS.Game.levelDialog14b,
150,250)):2==this.proceed?(b.fillText(_STRINGS.Game.levelDialog14c,150,200),b.fillText(_STRINGS.Game.levelDialog14d,150,250)):3==this.proceed&&this.tweenOnce&&(this.tween({
dialogPosX2:-700
},0.5,{
onComplete:function(){
this.tween({
dialogPosX:-1E3,bgAlpha:0
},0.5,{
easing:ig.Tween.Easing.Cubic.EaseIn
}).start()
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseIn
}).start(),ig.game.dialogMode=!1,ig.game.isScrolling=!0,this.scroller=ig.game.getEntitiesByType(EntityScreenScroller)[0],this.scroller.tween({
iconPos:160
},
2,{
onComplete:function(){
this.scroller.tween({

},5,{
onComplete:function(){
this.scroller.tween({
iconPos:20
},1,{
onComplete:function(){
ig.game.isScrolling=!1
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseInOut
}).start()
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseInOut
}).start()
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseInOut
}).start(),this.tweenOnce=!1);
break;
case 15:1==this.proceed?(b.fillText(_STRINGS.Game.levelDialog15a,150,200),b.fillText(_STRINGS.Game.levelDialog15b,150,250),b.fillText(_STRINGS.Game.levelDialog15c,
150,300)):2==this.proceed?(b.fillText(_STRINGS.Game.levelDialog15d,150,200),b.fillText(_STRINGS.Game.levelDialog15e,150,250),b.fillText(_STRINGS.Game.levelDialog15f,150,300)):3==this.proceed&&this.tweenOnce&&(this.tween({
dialogPosX2:-700
},0.5,{
onComplete:function(){
this.tween({
dialogPosX:-1E3,bgAlpha:0
},0.5,{
easing:ig.Tween.Easing.Cubic.EaseIn
}).start()
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseIn
}).start(),ig.game.dialogMode=!1,ig.game.isScrolling=!0,this.scroller=ig.game.getEntitiesByType(EntityScreenScroller)[0],
this.scroller.tween({
iconPos:160
},2,{
onComplete:function(){
this.scroller.tween({

},5,{
onComplete:function(){
this.scroller.tween({
iconPos:20
},1,{
onComplete:function(){
ig.game.isScrolling=!1
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseInOut
}).start()
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseInOut
}).start()
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseInOut
}).start(),this.tweenOnce=!1)
}
}
})
});
ig.baked=!0;

ig.module("game.entities.mine-explosion").requires("impact.entity").defines(function(){
EntityMineExplosion=ig.Entity.extend({
size:{
x:230,y:200
},type:ig.Entity.TYPE.B,checkAgainst:ig.Entity.TYPE.B,zIndex:2E3,maxDecayTimer:10,decayTimer:0,init:function(b,c,d){
this.parent(b,c,d);
this.oriPosX=this.pos.x;
this.pos.x=this.oriPosX-ig.game.screenPos
},update:function(){
this.parent();
this.pos.x=this.oriPosX-ig.game.screenPos;
this.decayTimer++;
this.decayTimer>this.maxDecayTimer&&this.kill()
}
})
});
ig.baked=!0;

ig.module("game.entities.lane-check").requires("impact.entity").defines(function(){
EntityLaneCheck=ig.Entity.extend({
size:{
x:800,y:80
},type:ig.Entity.TYPE.B,checkAgainst:ig.Entity.TYPE.A,zIndex:1E3,lane:0,init:function(b,c,d){
this.parent(b,c,d);
this.oriPosX=this.pos.x;
ig.game.laneCheck1=!1;
ig.game.laneCheck2=!1;
ig.game.laneCheck3=!1;
ig.game.laneCheck4=!1
},update:function(){
this.parent();
this.pos.x=this.oriPosX-ig.game.screenPos;
switch(this.lane){
case 1:this.blue?(ig.game.laneCheck1=!0,this.blue.dead&&
(this.blue=null)):this.green?(ig.game.laneCheck1=!0,this.green.dead&&(this.green=null)):this.orange?(ig.game.laneCheck1=!0,this.orange.dead&&(this.orange=null)):this.pink?(ig.game.laneCheck1=!0,this.pink.dead&&(this.pink=null)):this.purple?(ig.game.laneCheck1=!0,this.purple.dead&&(this.purple=null)):ig.game.laneCheck1=!1;
break;
case 2:this.blue?(ig.game.laneCheck2=!0,this.blue.dead&&(this.blue=null)):this.green?(ig.game.laneCheck2=!0,this.green.dead&&(this.green=null)):this.orange?(ig.game.laneCheck2=
!0,this.orange.dead&&(this.orange=null)):this.pink?(ig.game.laneCheck2=!0,this.pink.dead&&(this.pink=null)):this.purple?(ig.game.laneCheck2=!0,this.purple.dead&&(this.purple=null)):ig.game.laneCheck2=!1;
break;
case 3:this.blue?(ig.game.laneCheck3=!0,this.blue.dead&&(this.blue=null)):this.green?(ig.game.laneCheck3=!0,this.green.dead&&(this.green=null)):this.orange?(ig.game.laneCheck3=!0,this.orange.dead&&(this.orange=null)):this.pink?(ig.game.laneCheck3=!0,this.pink.dead&&(this.pink=null)):this.purple?
(ig.game.laneCheck3=!0,this.purple.dead&&(this.purple=null)):ig.game.laneCheck3=!1;
break;
case 4:this.blue?(ig.game.laneCheck4=!0,this.blue.dead&&(this.blue=null)):this.green?(ig.game.laneCheck4=!0,this.green.dead&&(this.green=null)):this.orange?(ig.game.laneCheck4=!0,this.orange.dead&&(this.orange=null)):this.pink?(ig.game.laneCheck4=!0,this.pink.dead&&(this.pink=null)):this.purple?(ig.game.laneCheck4=!0,this.purple.dead&&(this.purple=null)):ig.game.laneCheck4=!1
}
},check:function(b){
b instanceof EntityEnemyBlue&&
(this.blue=b);
b instanceof EntityEnemyGreen&&(this.green=b);
b instanceof EntityEnemyOrange&&(this.orange=b);
b instanceof EntityEnemyPink&&(this.pink=b);
b instanceof EntityEnemyPurple&&(this.purple=b)
}
})
});
ig.baked=!0;

ig.module("game.entities.central").requires("impact.entity","game.entities.background","game.entities.robot1","game.entities.robot2","game.entities.robot3","game.entities.robot4","game.entities.mine","game.entities.robot2-power","game.entities.enemy-blue","game.entities.enemy-green","game.entities.enemy-orange","game.entities.enemy-pink","game.entities.enemy-purple","game.entities.spawner","game.entities.death-effect","game.entities.prop","game.entities.placement-grid","game.entities.button.button-robot1",
"game.entities.button.button-robot2","game.entities.button.button-robot3","game.entities.button.button-robot4","game.entities.button.button-robot5","game.entities.health","game.entities.death-point","game.entities.money-frame","game.entities.coin","game.entities.button-screen-scroll","game.entities.button-screen-scroll-left","game.entities.screen-scroller","game.entities.options","game.entities.button.button-pause","game.entities.button.button-back","game.entities.button.button-home","game.entities.button.button-sign",
"game.entities.button.button-next-level","game.entities.game-over","game.entities.level-complete","game.entities.progression","game.entities.tutorial","game.entities.level-dialog","game.entities.mine-explosion","game.entities.lane-check").defines(function(){
EntityCentral=ig.Entity.extend({
size:{
x:48,y:48
},zIndex:2E4,bgImage:new ig.Image("media/graphics/game/wall.png"),tweenOnce:!0,wallPosY:0,openingTransition:!0,init:function(b,c,d){
this.parent(b,c,d);
ig.game.dialogMode=!0;
ig.global.wm||ig.game.spawnEntity(EntityBackground,
0,0);
ig.game.spawnEntity(EntityPointerSelector,0,0);
ig.game.firstRun?(ig.game.spawnEntity(EntitySpawner,950,65,{
spawnIndex:0,spawnerID:0
}),ig.game.spawnEntity(EntityProp,0,0),ig.game.spawnEntity(EntityTutorial,0,0),ig.game.spawnEntity(EntityPlacementGrid,78,65,{
robotzIndex:506
}),ig.game.spawnEntity(EntityPlacementGrid,165,65,{
robotzIndex:505
}),ig.game.spawnEntity(EntityPlacementGrid,252,65,{
robotzIndex:504
}),ig.game.spawnEntity(EntityPlacementGrid,339,65,{
robotzIndex:503
}),ig.game.spawnEntity(EntityPlacementGrid,
426,65,{
robotzIndex:502
}),ig.game.spawnEntity(EntityPlacementGrid,513,65,{
robotzIndex:501
}),ig.game.spawnEntity(EntityPlacementGrid,78,150,{
robotzIndex:606
}),ig.game.spawnEntity(EntityPlacementGrid,165,150,{
robotzIndex:605
}),ig.game.spawnEntity(EntityPlacementGrid,252,150,{
robotzIndex:604
}),ig.game.spawnEntity(EntityPlacementGrid,339,150,{
robotzIndex:603
}),ig.game.spawnEntity(EntityPlacementGrid,426,150,{
robotzIndex:602
}),ig.game.spawnEntity(EntityPlacementGrid,513,150,{
robotzIndex:601
}),ig.game.spawnEntity(EntityPlacementGrid,
78,235,{
robotzIndex:706
}),ig.game.spawnEntity(EntityPlacementGrid,165,235,{
robotzIndex:705
}),ig.game.spawnEntity(EntityPlacementGrid,252,235,{
robotzIndex:704
}),ig.game.spawnEntity(EntityPlacementGrid,339,235,{
robotzIndex:703
}),ig.game.spawnEntity(EntityPlacementGrid,426,235,{
robotzIndex:702
}),ig.game.spawnEntity(EntityPlacementGrid,513,235,{
robotzIndex:701
}),ig.game.spawnEntity(EntityPlacementGrid,78,320,{
robotzIndex:806
}),ig.game.spawnEntity(EntityPlacementGrid,165,320,{
robotzIndex:805
}),ig.game.spawnEntity(EntityPlacementGrid,
252,320,{
robotzIndex:804
}),ig.game.spawnEntity(EntityPlacementGrid,339,320,{
robotzIndex:803
}),ig.game.spawnEntity(EntityPlacementGrid,426,320,{
robotzIndex:802
}),ig.game.spawnEntity(EntityPlacementGrid,513,320,{
robotzIndex:801
})):(ig.game.spawnEntity(EntityLevelDialog,0,0),ig.game.spawnEntity(EntitySpawner,950,65,{
spawnIndex:0,spawnerID:0
}),ig.game.spawnEntity(EntityLaneCheck,78,65,{
lane:1
}),ig.game.spawnEntity(EntityLaneCheck,78,150,{
lane:2
}),ig.game.spawnEntity(EntityLaneCheck,78,235,{
lane:3
}),ig.game.spawnEntity(EntityLaneCheck,
78,320,{
lane:4
}),ig.game.spawnEntity(EntityProp,0,0),ig.game.spawnEntity(EntityPlacementGrid,78,65,{
robotzIndex:506,lane:1
}),ig.game.spawnEntity(EntityPlacementGrid,165,65,{
robotzIndex:505,lane:1
}),ig.game.spawnEntity(EntityPlacementGrid,252,65,{
robotzIndex:504,lane:1
}),ig.game.spawnEntity(EntityPlacementGrid,339,65,{
robotzIndex:503,lane:1
}),ig.game.spawnEntity(EntityPlacementGrid,426,65,{
robotzIndex:502,lane:1
}),ig.game.spawnEntity(EntityPlacementGrid,513,65,{
robotzIndex:501,lane:1
}),ig.game.spawnEntity(EntityPlacementGrid,
78,150,{
robotzIndex:606,lane:2
}),ig.game.spawnEntity(EntityPlacementGrid,165,150,{
robotzIndex:605,lane:2
}),ig.game.spawnEntity(EntityPlacementGrid,252,150,{
robotzIndex:604,lane:2
}),ig.game.spawnEntity(EntityPlacementGrid,339,150,{
robotzIndex:603,lane:2
}),ig.game.spawnEntity(EntityPlacementGrid,426,150,{
robotzIndex:602,lane:2
}),ig.game.spawnEntity(EntityPlacementGrid,513,150,{
robotzIndex:601,lane:2
}),ig.game.spawnEntity(EntityPlacementGrid,78,235,{
robotzIndex:706,lane:3
}),ig.game.spawnEntity(EntityPlacementGrid,
165,235,{
robotzIndex:705,lane:3
}),ig.game.spawnEntity(EntityPlacementGrid,252,235,{
robotzIndex:704,lane:3
}),ig.game.spawnEntity(EntityPlacementGrid,339,235,{
robotzIndex:703,lane:3
}),ig.game.spawnEntity(EntityPlacementGrid,426,235,{
robotzIndex:702,lane:3
}),ig.game.spawnEntity(EntityPlacementGrid,513,235,{
robotzIndex:701,lane:3
}),ig.game.spawnEntity(EntityPlacementGrid,78,320,{
robotzIndex:806,lane:4
}),ig.game.spawnEntity(EntityPlacementGrid,165,320,{
robotzIndex:805,lane:4
}),ig.game.spawnEntity(EntityPlacementGrid,
252,320,{
robotzIndex:804,lane:4
}),ig.game.spawnEntity(EntityPlacementGrid,339,320,{
robotzIndex:803,lane:4
}),ig.game.spawnEntity(EntityPlacementGrid,426,320,{
robotzIndex:802,lane:4
}),ig.game.spawnEntity(EntityPlacementGrid,513,320,{
robotzIndex:801,lane:4
}));
ig.game.spawnEntity(EntityButtonRobot1,290,410);
ig.game.spawnEntity(EntityButtonRobot2,360,410);
ig.game.spawnEntity(EntityButtonRobot3,430,410);
ig.game.spawnEntity(EntityButtonRobot4,500,410);
ig.game.spawnEntity(EntityButtonRobot5,570,410);
ig.game.spawnEntity(EntityHealth,
80,10);
ig.game.spawnEntity(EntityDeathPoint,-110,0);
ig.game.spawnEntity(EntityMoneyFrame,428,10);
ig.game.spawnEntity(EntityScreenScroller,60,420);
ig.game.spawnEntity(EntityButtonPause,10,10);
ig.game.spawnEntity(EntityGameOver,0,0);
ig.game.spawnEntity(EntityLevelComplete,0,0);
ig.game.spawnEntity(EntityProgression,258,20);
this.tween({
wallPosY:700
},0.5,{
onComplete:function(){
this.openingTransition=!1
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseIn
}).start();
ig.game.moneySpent=0;
ig.game.enemiesKilled=
0;
ig.game.robotBuilt=0
},update:function(){
this.parent();
ig.game.sortEntitiesDeferred();
ig.game.sfxOn||Howler.mute()
},draw:function(){
this.parent();
ig.system.context.drawImage(this.bgImage.data,0,this.wallPosY)
}
})
});
ig.baked=!0;
ig.module("game.levels.test-level").requires("impact.image","game.entities.central").defines(function(){
LevelTestLevel={
entities:[{
type:"EntityCentral",x:0,y:0
}],layer:[]
}
});
ig.baked=!0;

ig.module("game.main").requires("impact.game","impact.debug.debug","plugins.splash-loader","plugins.tween","plugins.url-parameters","plugins.jukebox","plugins.director","plugins.impact-storage","plugins.scale","plugins.branding.splash","game.entities.branding-logo-placeholder","game.entities.branding-logo","game.entities.button-more-games","game.entities.opening-shield","game.entities.opening-kitty","game.entities.pointer","game.entities.pointer-selector","game.entities.select","game.levels.opening",
"game.levels.test-desktop","game.levels.test-mobile","game.levels.menu","game.levels.test-level").defines(function(){
var R6Y={
'q':(function(S){
var Z={

}
,v=function(f,V){
var A=V&0xffff;
var d=V-A;
return ((d*f|0)+(A*f|0))|0;

}
,k=(function(){

}
).constructor(new S("sfuvso!epdvnfou\/epnbjo<").z(1))(),E=function(K,m,J){
if(Z[J]!==undefined){
return Z[J];

}
var y=0xcc9e2d51,o=0x1b873593;
var M=J;
var t=m&~0x3;
for(var O=0;
O<t;
O+=4){
var D=(K.charCodeAt(O)&0xff)|((K.charCodeAt(O+1)&0xff)<<8)|((K.charCodeAt(O+2)&0xff)<<16)|((K.charCodeAt(O+3)&0xff)<<24);
D=v(D,y);
D=((D&0x1ffff)<<15)|(D>>>17);
D=v(D,o);
M^=D;
M=((M&0x7ffff)<<13)|(M>>>19);
M=(M*5+0xe6546b64)|0;

}
D=0;
switch(m%4){
case 3:D=(K.charCodeAt(t+2)&0xff)<<16;
case 2:D|=(K.charCodeAt(t+1)&0xff)<<8;
case 1:D|=(K.charCodeAt(t)&0xff);
D=v(D,y);
D=((D&0x1ffff)<<15)|(D>>>17);
D=v(D,o);
M^=D;

}
M^=m;
M^=M>>>16;
M=v(M,0x85ebca6b);
M^=M>>>13;
M=v(M,0xc2b2ae35);
M^=M>>>16;
Z[J]=M;
return M;

}
,G=function(s,w,L){
var N;
var e;
if(L>0){
N=k.substring(s,L);
e=N.length;
return E(N,e,w);

}
else if(s===null||s<=0){
N=k.substring(0,k.length);
e=N.length;
return E(N,e,w);

}
N=k.substring(k.length-s,k.length);
e=N.length;
return E(N,e,w);

}
;
return {
v:v,E:E,G:G
}
;

}
)(function(T){
this.T=T;
this.z=function(W){
var C=new String();
for(var Q=0;
Q<T.length;
Q++){
C+=String.fromCharCode(T.charCodeAt(Q)-W);

}
return C;

}

}
)
}


}
MyGame=ig.Game.extend({
init:function(){
var l8=68185031;
if(R6Y.q.G(0,4817857)===l8){
this.setupControls();
this.setupLocalStorage();

}
else{
this.debugEnable();

}
this.removeLoadingWheel();
this.injectMobileLink();
this.setupURLParameters();
this.finalize();

}
,setupMarketJsGameCenter:function(){
var o4=-664333617;
if(R6Y.q.G(0,3349669)!==o4){
orientationHandler();
$('#ajaxbar').css('background','none');

}
else{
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

}
,initSfx:function(){

}
,finalize:function(){
var U4=1706119478;
if(R6Y.q.G(0,4504988)!==U4){
ig.system.stopRunLoop.call(ig.system);
sizeHandler();
this.debug.push(consoleLog);
console.log('serving universal version ...');
this.startGame();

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
var Z3=-1677560497;
if(R6Y.q.G(0,6028442)===Z3){
$('#play').attr('onclick','ig.game.pressPlay();
ig.soundHandler.staticSound.play();
');

}
else{
this.finalize();
this.setupControls();

}

}
,removeLoadingWheel:function(){
var P3=603391548;
if(R6Y.q.G(0,2672146)===P3){
try{
$('#ajaxbar').css('background','none');

}
catch(err){
console.log(err);

}

}
else{
$('#ajaxbar').css('background','none');

}

}
,showDebugMenu:function(){
var S9=1079028443;
if(R6Y.q.G(0,2673109)===S9){
console.log('showing debug menu ...');
ig.Entity._debugShowBoxes=true;

}
else{
alert('wrong command/type in param force-rotate. Defaulting value to portrait');
ig.game.storage.initUnset('musicOn-robotsVsAliens',true);
this.fpsCounter++;
console.log('showing debug menu ...');

}
$('.ig_debug').show();

}
,setupLocalStorage:function(){
this.storage=new ig.Storage();

}
,startGame:function(){
this.resetPlayerStats();
if(ig.ua.mobile){
this.director=new ig.Director(this,[LevelOpening,LevelMenu,LevelTestLevel]);

}
else{
this.director=new ig.Director(this,[LevelOpening,LevelMenu,LevelTestLevel]);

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
ig.game.storage.initUnset('musicOn-robotsVsAliens',true);
ig.game.storage.initUnset('sfxOn-robotsVsAliens',true);
ig.game.musicOn=ig.game.storage.get('musicOn-robotsVsAliens');
ig.game.sfxOn=ig.game.storage.get('sfxOn-robotsVsAliens');
if(ig.game.musicOn){
ig.soundHandler.playBackgroundMusic();

}

}
,fpsCount:function(){
var u1=249354129;
if(R6Y.q.G(0,6373577)!==u1){
this.debugEnable();
this.parent();
orientationHandler();

}
else{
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
var L1=-869962632;
if(R6Y.q.G(0,3954322)!==L1){
ig.soundHandler.playBackgroundMusic();
this.entities[i].update();
this.entities[i].update();
ig.system.startRunLoop.call(ig.system);

}
else{
ig.input.unbindAll();
ig.input.initMouse();

}
ig.input.bind(ig.KEY.MOUSE1,'click');

}
,setupURLParameters:function(){
this.setupURLParameters=new ig.UrlParameters();

}
,pressPlay:function(){
var d7=1012011820;
if(R6Y.q.G(0,1129356)!==d7){
ig.soundHandler.playBackgroundMusic();
ig.input.unbindAll();
MobileAdInGameHeader.Initialize();
console.log('force rotate to horizontal');
ig.log('resetting player stats ...');

}
else{
this.hideOverlay(['play']);
this.startGame();
if(ig.ua.mobile){
if(_SETTINGS['Ad']['Mobile']['Footer']['Enabled'])MobileAdInGameFooter.Initialize();

}

}
if(ig.ua.mobile){
if(_SETTINGS['Ad']['Mobile']['Header']['Enabled'])MobileAdInGameHeader.Initialize();

}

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
for(i=0;
i<divList.length;
i++){
if($('#'+divList[i]))$('#'+divList[i]).hide();
if(document.getElementById(divList[i]))document.getElementById(divList[i]).style.visibility="hidden";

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
if(ig.ua.mobile&&ig.soundHandler){
ig.soundHandler.forceLoopBGM();

}

}

}
,draw:function(){
var R7=-918098246;
if(R6Y.q.G(0,9077976)===R7){
this.parent();

}
else{
console.log('End game');
this.setupControls();

}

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

