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
SelectPlayer:"Select Player",Win:"You win!",Lose:"You lose!",Score:"Score",Time:"Time",Paused:"Paused",
Rest:"Rest",Music:"Music",Sound:"Sound",Settings:"Settings",Start:"Start",Skip:"Skip",Menu:"Menu",Replay:"Restart",Continue:"Continue",Ready:"Get Ready",Daily:"Daily Exercise",Poses:"Poses",Achievement:"Achievements",Today:"Today",Select:"Select a Pose",Posetim:"Pose Time",Resttim:"Rest Time",Great:"Great Workout !",Total:"Total Session Time :",Ez:"EZ YoGA"
},Poses:{
Easy:"Easy Pose",TwistL:"Seated Twist Left",TwistR:"Seated Twist Right",Bridge:"Bridge",Child:"Child",Puppy:"Extended Puppy",Mountain:"Mountain",
Tree:"Tree",Chair:"Chair",Rag:"Rag Doll",WarriorL:"Warrior Left",WarriorR:"Warrior Right"
},Instructions:{
EasyPose:["1. Sit on the edge of mat. Extend your legs in front of your body and sit up straight.","2. Widen your knees apart and cross your shins in front of you. Place each foot beneath the opposite knee and fold your legs in towards your torso."],TwistLeft:["1. Sit in a comfortable cross-legged position. Place your right hand on your left knee.","2. Keeping your spine long and engaging your abdominal muscles, twist to your left, reaching your left fingertips to the floor behind you. Let your neck follow;
 do not strain."],
TwistRight:["1. Sit in a comfortable cross-legged position. Place your left hand on your right knee.","2. Keeping your spine long and engaging your abdominal muscles, twist to your right, reaching your right fingertips to the floor behind you. Let your neck follow;
 do not strain."],BridgePose:["1. Lie on your back. Bend your knees and set your feet on the floor, hip-width apart. Arms along side of the body.","2. Lift the hips up, firming the buttocks and rolling your spine off the floor. Clasp hands below pelvis."],
ChildPose:["1. Sit on your heels with toes pointing backwards, big toes touching. Knees hip-width apart.","2. Bend forward slowly without lifting buttocks. Walk your hands in front of you and lower your chest to your thighs.","3. With arms extended, rest your forehead, elbows, and palms on the floor in front of you."],PuppyPose:["1. Sit on your heels with knees slightly wide apart, toes pointing backwards. Lift arms all the way up, extending your spine.","2. Bend torso forward, arms extended. Reach fingers to your front and touch the floor.",
"3. Slide your torso forward, lift your buttocks up, with chest touching the floor."],MountainPose:["1. Stand tall and upright, feet hip-width apart and parallel. Distribute your weight evenly throughout your feet.","2. Contract the front thigh muscles to lift the kneecaps up. Do not lock the backs of the knees. Extend your spine, lift your chest.","3. Circle sweep the arms up towards the sky. Raised arms should be parallel and facing each other."],TreePose:["1. From Mountain Pose, press palms together above your head. Raise right thigh, bending the knee. Shift all the weight into the left leg.",
"2. Rest the right heel against the left leg and turn the right knee out.","3. Slowly slide the right foot up the left leg, only as high up as you can maintain your balance."],ChairPose:["1. From Mountain Pose, stand with your feet together, big toes touching. Raise your arms up next to your ears, keeping them parallel, palms facing inward.","2. Bend your knees, torso leaning slightly forward, thighs as parallel to the floor as you can. Firm your shoulder blades against your back."],RagDoll:["1. Stand with your feet hip-width apart, toes pointing forward. Fold your body forward, knees slightly bent, arms hanging, or arms crossed with hands grabbing opposite elbows.",
"2. Drape your belly over your thighs, neck long, and head heavy. Sway gently from side to side to allow your spine to fully release."],WarriorLeft:["1. Begin in Mountain Pose. With hands on hips, step your feet wide apart and turn your left foot out. Turn right foot slightly inward, align heels with each other.","2. Bend left knee so it is directly above your ankle. Shin should be vertical. Lengthen spine, broaden chest.","3. Raise arms to your sides, parallel to the floor, palms facing down. Turn your head to your left. Broaden your shoulder blades, lengthen your arms."],
WarriorRight:["1. Begin in Mountain Pose. With hands on hips, step your feet wide apart and turn your right foot out. Turn left foot slightly inward, align heels with each other.","2. Bend right knee so it is directly above your ankle. Shin should be vertical. Lengthen spine, broaden chest.","3. Raise arms to your sides, parallel to the floor, palms facing down. Turn your head to your right. Broaden your shoulder blades, lengthen your arms."]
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
(function(b,c){
function d(b,q,y){
if(y===c&&1===b.nodeType)if(y="data-"+q.replace(sc,"-$1").toLowerCase(),y=b.getAttribute(y),"string"==typeof y){
try{
y="true"===y?!0:"false"===y?!1:"null"===y?null:+y+""===y?+y:tc.test(y)?g.parseJSON(y):y
}catch(d){

}g.data(b,q,y)
}else y=c;
return y
}function e(b){
for(var q in b)if(!("data"===q&&g.isEmptyObject(b[q]))&&"toJSON"!==q)return!1;
return!0
}function j(){
return!1
}function m(){
return!0
}function r(b){
return!b||!b.parentNode||11===b.parentNode.nodeType
}function s(b,
q){
do b=b[q];
while(b&&1!==b.nodeType);
return b
}function l(b,q,c){
q=q||0;
if(g.isFunction(q))return g.grep(b,function(b,u){
return!!q.call(b,u,b)===c
});
if(q.nodeType)return g.grep(b,function(b){
return b===q===c
});
if("string"==typeof q){
var d=g.grep(b,function(b){
return 1===b.nodeType
});
if(uc.test(q))return g.filter(q,d,!c);
q=g.filter(q,d)
}return g.grep(b,function(b){
return 0<=g.inArray(b,q)===c
})
}function n(b){
var q=ub.split("|");
b=b.createDocumentFragment();
if(b.createElement)for(;
q.length;
)b.createElement(q.pop());

return b
}function p(b,q){
if(1===q.nodeType&&g.hasData(b)){
var c,d,l;
d=g._data(b);
var C=g._data(q,d),v=d.events;
if(v)for(c in delete C.handle,C.events={

},v){
d=0;
for(l=v[c].length;
d<l;
d++)g.event.add(q,c,v[c][d])
}C.data&&(C.data=g.extend({

},C.data))
}
}function t(b,q){
var c;
1===q.nodeType&&(q.clearAttributes&&q.clearAttributes(),q.mergeAttributes&&q.mergeAttributes(b),c=q.nodeName.toLowerCase(),"object"===c?(q.parentNode&&(q.outerHTML=b.outerHTML),g.support.html5Clone&&b.innerHTML&&!g.trim(q.innerHTML)&&
(q.innerHTML=b.innerHTML)):"input"===c&&vb.test(b.type)?(q.defaultChecked=q.checked=b.checked,q.value!==b.value&&(q.value=b.value)):"option"===c?q.selected=b.defaultSelected:"input"===c||"textarea"===c?q.defaultValue=b.defaultValue:"script"===c&&q.text!==b.text&&(q.text=b.text),q.removeAttribute(g.expando))
}function x(b){
return"undefined"!=typeof b.getElementsByTagName?b.getElementsByTagName("*"):"undefined"!=typeof b.querySelectorAll?b.querySelectorAll("*"):[]
}function z(b){
vb.test(b.type)&&(b.defaultChecked=
b.checked)
}function B(b,q){
if(q in b)return q;
for(var c=q.charAt(0).toUpperCase()+q.slice(1),g=q,d=wb.length;
d--;
)if(q=wb[d]+c,q in b)return q;
return g
}function E(b,q){
return b=q||b,"none"===g.css(b,"display")||!g.contains(b.ownerDocument,b)
}function H(b,q){
for(var c,d,l=[],C=0,v=b.length;
C<v;
C++)c=b[C],c.style&&(l[C]=g._data(c,"olddisplay"),q?(!l[C]&&"none"===c.style.display&&(c.style.display=""),""===c.style.display&&E(c)&&(l[C]=g._data(c,"olddisplay",da(c.nodeName)))):(d=O(c,"display"),!l[C]&&
"none"!==d&&g._data(c,"olddisplay",d)));
for(C=0;
C<v;
C++)if(c=b[C],c.style&&(!q||"none"===c.style.display||""===c.style.display))c.style.display=q?l[C]||"":"none";
return b
}function D(b,q,c){
return(b=vc.exec(q))?Math.max(0,b[1]-(c||0))+(b[2]||"px"):q
}function F(b,q,c,d){
q=c===(d?"border":"content")?4:"width"===q?1:0;
for(var l=0;
4>q;
q+=2)"margin"===c&&(l+=g.css(b,c+ea[q],!0)),d?("content"===c&&(l-=parseFloat(O(b,"padding"+ea[q]))||0),"margin"!==c&&(l-=parseFloat(O(b,"border"+ea[q]+"Width"))||0)):(l+=
parseFloat(O(b,"padding"+ea[q]))||0,"padding"!==c&&(l+=parseFloat(O(b,"border"+ea[q]+"Width"))||0));
return l
}function Z(b,q,c){
var d="width"===q?b.offsetWidth:b.offsetHeight,l=!0,C=g.support.boxSizing&&"border-box"===g.css(b,"boxSizing");
if(0>=d||null==d){
d=O(b,q);
if(0>d||null==d)d=b.style[q];
if(xa.test(d))return d;
l=C&&(g.support.boxSizingReliable||d===b.style[q]);
d=parseFloat(d)||0
}return d+F(b,q,c||(C?"border":"content"),l)+"px"
}function da(b){
if(Wa[b])return Wa[b];
var q=g("<"+b+">").appendTo(A.body),
c=q.css("display");
q.remove();
if("none"===c||""===c){
la=A.body.appendChild(la||g.extend(A.createElement("iframe"),{
frameBorder:0,width:0,height:0
}));
if(!ma||!la.createElement)ma=(la.contentWindow||la.contentDocument).document,ma.write("<!doctype html><html><body>"),ma.close();
q=ma.body.appendChild(ma.createElement(b));
c=O(q,"display");
A.body.removeChild(la)
}return Wa[b]=c,c
}function I(b,q,c,d){
var l;
if(g.isArray(q))g.each(q,function(q,g){
c||wc.test(b)?d(b,g):I(b+"["+("object"==typeof g?q:"")+"]",
g,c,d)
});
else if(!c&&"object"===g.type(q))for(l in q)I(b+"["+l+"]",q[l],c,d);
else d(b,q)
}function xb(b){
return function(q,c){
"string"!=typeof q&&(c=q,q="*");
var d,l,C=q.toLowerCase().split(fa),v=0,e=C.length;
if(g.isFunction(c))for(;
v<e;
v++)d=C[v],(l=/^\+/.test(d))&&(d=d.substr(1)||"*"),d=b[d]=b[d]||[],d[l?"unshift":"push"](c)
}
}function ya(b,q,y,d,g,l){
g=g||q.dataTypes[0];
l=l||{

};
l[g]=!0;
var v;
g=b[g];
for(var e=0,j=g?g.length:0,n=b===Xa;
e<j&&(n||!v);
e++)v=g[e](q,y,d),"string"==typeof v&&(!n||l[v]?v=
c:(q.dataTypes.unshift(v),v=ya(b,q,y,d,v,l)));
return(n||!v)&&!l["*"]&&(v=ya(b,q,y,d,"*",l)),v
}function yb(b,q){
var y,d,l=g.ajaxSettings.flatOptions||{

};
for(y in q)q[y]!==c&&((l[y]?b:d||(d={

}))[y]=q[y]);
d&&g.extend(!0,b,d)
}function zb(){
try{
return new b.XMLHttpRequest
}catch(u){

}
}function Ab(){
return setTimeout(function(){
za=c
},0),za=g.now()
}function Bb(b,c,y){
var d,l=0,C=Aa.length,v=g.Deferred().always(function(){
delete e.elem
}),e=function(){
for(var c=za||Ab(),c=Math.max(0,j.startTime+j.duration-c),
q=1-(c/j.duration||0),y=0,d=j.tweens.length;
y<d;
y++)j.tweens[y].run(q);
return v.notifyWith(b,[j,q,c]),1>q&&d?c:(v.resolveWith(b,[j]),!1)
},j=v.promise({
elem:b,props:g.extend({

},c),opts:g.extend(!0,{
specialEasing:{

}
},y),originalProperties:c,originalOptions:y,startTime:za||Ab(),duration:y.duration,tweens:[],createTween:function(c,q){
var y=g.Tween(b,j.opts,c,q,j.opts.specialEasing[c]||j.opts.easing);
return j.tweens.push(y),y
},stop:function(c){
for(var q=0,y=c?j.tweens.length:0;
q<y;
q++)j.tweens[q].run(1);

return c?v.resolveWith(b,[j,c]):v.rejectWith(b,[j,c]),this
}
});
c=j.props;
y=j.opts.specialEasing;
var n,p,m,t;
for(d in c)if(n=g.camelCase(d),p=y[n],m=c[d],g.isArray(m)&&(p=m[1],m=c[d]=m[0]),d!==n&&(c[n]=m,delete c[d]),(t=g.cssHooks[n])&&"expand"in t)for(d in m=t.expand(m),delete c[n],m)d in c||(c[d]=m[d],y[d]=p);
else y[n]=p;
for(;
l<C;
l++)if(d=Aa[l].call(j,b,c,j.opts))return d;
var x=j;
g.each(c,function(b,u){
for(var c=(sa[b]||[]).concat(sa["*"]),q=0,y=c.length;
q<y&&!c[q].call(x,b,u);
q++);

});
return g.isFunction(j.opts.start)&&
j.opts.start.call(b,j),g.fx.timer(g.extend(e,{
anim:j,queue:j.opts.queue,elem:b
})),j.progress(j.opts.progress).done(j.opts.done,j.opts.complete).fail(j.opts.fail).always(j.opts.always)
}function P(b,c,y,d,g){
return new P.prototype.init(b,c,y,d,g)
}function Ba(b,c){
var y,d={
height:b
},g=0;
for(c=c?1:0;
4>g;
g+=2-c)y=ea[g],d["margin"+y]=d["padding"+y]=b;
return c&&(d.opacity=d.width=b),d
}function Cb(b){
return g.isWindow(b)?b:9===b.nodeType?b.defaultView||b.parentWindow:!1
}var Db,Ca,A=b.document,yc=b.location,
zc=b.navigator,Ac=b.jQuery,Bc=b.$,Eb=Array.prototype.push,Y=Array.prototype.slice,Fb=Array.prototype.indexOf,Cc=Object.prototype.toString,Ya=Object.prototype.hasOwnProperty,Za=String.prototype.trim,g=function(b,c){
return new g.fn.init(b,c,Db)
},Da=/[\-+]?(?:\d*\.|)\d+(?:[eE][\-+]?\d+|)/.source,Dc=/\S/,fa=/\s+/,Ec=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,Fc=/^(?:[^#<]*(<[\w\W]+>)[^>]*$|#([\w\-]*)$)/,Gb=/^<(\w+)\s*\/?>(?:<\/\1>|)$/,Gc=/^[\],:{

}\s]*$/,Hc=/(?:^|:|,)(?:\s*\[)+/g,Ic=/\\(?:["\\\/bfnrt]|u[\da-fA-F]{
4
})/g,
Jc=/"[^"\\\r\n]*"|true|false|null|-?(?:\d\d*\.|)\d+(?:[eE][\-+]?\d+|)/g,Kc=/^-ms-/,Lc=/-([\da-z])/gi,Mc=function(b,c){
return(c+"").toUpperCase()
},Ea=function(){
A.addEventListener?(A.removeEventListener("DOMContentLoaded",Ea,!1),g.ready()):"complete"===A.readyState&&(A.detachEvent("onreadystatechange",Ea),g.ready())
},Hb={

};
g.fn=g.prototype={
constructor:g,init:function(b,q,y){
var d,l;
if(!b)return this;
if(b.nodeType)return this.context=this[0]=b,this.length=1,this;
if("string"==typeof b){
"<"===b.charAt(0)&&
">"===b.charAt(b.length-1)&&3<=b.length?d=[null,b,null]:d=Fc.exec(b);
if(d&&(d[1]||!q)){
if(d[1])return q=q instanceof g?q[0]:q,l=q&&q.nodeType?q.ownerDocument||q:A,b=g.parseHTML(d[1],l,!0),Gb.test(d[1])&&g.isPlainObject(q)&&this.attr.call(b,q,!0),g.merge(this,b);
if((q=A.getElementById(d[2]))&&q.parentNode){
if(q.id!==d[2])return y.find(b);
this.length=1;
this[0]=q
}return this.context=A,this.selector=b,this
}return!q||q.jquery?(q||y).find(b):this.constructor(q).find(b)
}return g.isFunction(b)?y.ready(b):
(b.selector!==c&&(this.selector=b.selector,this.context=b.context),g.makeArray(b,this))
},selector:"",jquery:"1.8.2",length:0,size:function(){
return this.length
},toArray:function(){
return Y.call(this)
},get:function(b){
return null==b?this.toArray():0>b?this[this.length+b]:this[b]
},pushStack:function(b,c,y){
b=g.merge(this.constructor(),b);
return b.prevObject=this,b.context=this.context,"find"===c?b.selector=this.selector+(this.selector?" ":"")+y:c&&(b.selector=this.selector+"."+c+"("+y+")"),b
},each:function(b,
c){
return g.each(this,b,c)
},ready:function(b){
return g.ready.promise().done(b),this
},eq:function(b){
return b=+b,-1===b?this.slice(b):this.slice(b,b+1)
},first:function(){
return this.eq(0)
},last:function(){
return this.eq(-1)
},slice:function(){
return this.pushStack(Y.apply(this,arguments),"slice",Y.call(arguments).join(","))
},map:function(b){
return this.pushStack(g.map(this,function(c,y){
return b.call(c,y,c)
}))
},end:function(){
return this.prevObject||this.constructor(null)
},push:Eb,sort:[].sort,splice:[].splice
};

g.fn.init.prototype=g.fn;
g.extend=g.fn.extend=function(){
var b,q,y,d,l,j,v=arguments[0]||{

},e=1,n=arguments.length,p=!1;
"boolean"==typeof v&&(p=v,v=arguments[1]||{

},e=2);
"object"!=typeof v&&!g.isFunction(v)&&(v={

});
for(n===e&&(v=this,--e);
e<n;
e++)if(null!=(b=arguments[e]))for(q in b)y=v[q],d=b[q],v!==d&&(p&&d&&(g.isPlainObject(d)||(l=g.isArray(d)))?(l?(l=!1,j=y&&g.isArray(y)?y:[]):j=y&&g.isPlainObject(y)?y:{

},v[q]=g.extend(p,j,d)):d!==c&&(v[q]=d));
return v
};
g.extend({
noConflict:function(u){
return b.$===
g&&(b.$=Bc),u&&b.jQuery===g&&(b.jQuery=Ac),g
},isReady:!1,readyWait:1,holdReady:function(b){
b?g.readyWait++:g.ready(!0)
},ready:function(b){
if(!(!0===b?--g.readyWait:g.isReady)){
if(!A.body)return setTimeout(g.ready,1);
g.isReady=!0;
!0!==b&&0<--g.readyWait||(Ca.resolveWith(A,[g]),g.fn.trigger&&g(A).trigger("ready").off("ready"))
}
},isFunction:function(b){
return"function"===g.type(b)
},isArray:Array.isArray||function(b){
return"array"===g.type(b)
},isWindow:function(b){
return null!=b&&b==b.window
},isNumeric:function(b){
return!isNaN(parseFloat(b))&&
isFinite(b)
},type:function(b){
return null==b?String(b):Hb[Cc.call(b)]||"object"
},isPlainObject:function(b){
if(!b||"object"!==g.type(b)||b.nodeType||g.isWindow(b))return!1;
try{
if(b.constructor&&!Ya.call(b,"constructor")&&!Ya.call(b.constructor.prototype,"isPrototypeOf"))return!1
}catch(q){
return!1
}for(var y in b);
return y===c||Ya.call(b,y)
},isEmptyObject:function(b){
for(var c in b)return!1;
return!0
},error:function(b){
throw Error(b);

},parseHTML:function(b,c,y){
var d;
return!b||"string"!=typeof b?null:
("boolean"==typeof c&&(y=c,c=0),c=c||A,(d=Gb.exec(b))?[c.createElement(d[1])]:(d=g.buildFragment([b],c,y?null:[]),g.merge([],(d.cacheable?g.clone(d.fragment):d.fragment).childNodes)))
},parseJSON:function(u){
if(!u||"string"!=typeof u)return null;
u=g.trim(u);
if(b.JSON&&b.JSON.parse)return b.JSON.parse(u);
if(Gc.test(u.replace(Ic,"@").replace(Jc,"]").replace(Hc,"")))return(new Function("return "+u))();
g.error("Invalid JSON: "+u)
},parseXML:function(u){
var q,y;
if(!u||"string"!=typeof u)return null;
try{
b.DOMParser?
(y=new DOMParser,q=y.parseFromString(u,"text/xml")):(q=new ActiveXObject("Microsoft.XMLDOM"),q.async="false",q.loadXML(u))
}catch(d){
q=c
}return(!q||!q.documentElement||q.getElementsByTagName("parsererror").length)&&g.error("Invalid XML: "+u),q
},noop:function(){

},globalEval:function(u){
u&&Dc.test(u)&&(b.execScript||function(u){
b.eval.call(b,u)
})(u)
},camelCase:function(b){
return b.replace(Kc,"ms-").replace(Lc,Mc)
},nodeName:function(b,c){
return b.nodeName&&b.nodeName.toLowerCase()===c.toLowerCase()
},
each:function(b,q,y){
var d,l=0,j=b.length,v=j===c||g.isFunction(b);
if(y)if(v)for(d in b){
if(!1===q.apply(b[d],y))break
}else for(;
l<j&&!1!==q.apply(b[l++],y);
);
else if(v)for(d in b){
if(!1===q.call(b[d],d,b[d]))break
}else for(;
l<j&&!1!==q.call(b[l],l,b[l++]);
);
return b
},trim:Za&&!Za.call("\ufeff\u00a0")?function(b){
return null==b?"":Za.call(b)
}:function(b){
return null==b?"":(b+"").replace(Ec,"")
},makeArray:function(b,c){
var d,l=c||[];
return null!=b&&(d=g.type(b),null==b.length||"string"===d||"function"===
d||"regexp"===d||g.isWindow(b)?Eb.call(l,b):g.merge(l,b)),l
},inArray:function(b,c,d){
var g;
if(c){
if(Fb)return Fb.call(c,b,d);
g=c.length;
for(d=d?0>d?Math.max(0,g+d):d:0;
d<g;
d++)if(d in c&&c[d]===b)return d
}return-1
},merge:function(b,q){
var d=q.length,g=b.length,l=0;
if("number"==typeof d)for(;
l<d;
l++)b[g++]=q[l];
else for(;
q[l]!==c;
)b[g++]=q[l++];
return b.length=g,b
},grep:function(b,c,d){
var g,l=[],j=0,v=b.length;
for(d=!!d;
j<v;
j++)g=!!c(b[j],j),d!==g&&l.push(b[j]);
return l
},map:function(b,q,d){
var l,
ra,j=[],v=0,e=b.length;
if(b instanceof g||e!==c&&"number"==typeof e&&(0<e&&b[0]&&b[e-1]||0===e||g.isArray(b)))for(;
v<e;
v++)l=q(b[v],v,d),null!=l&&(j[j.length]=l);
else for(ra in b)l=q(b[ra],ra,d),null!=l&&(j[j.length]=l);
return j.concat.apply([],j)
},guid:1,proxy:function(b,q){
var d,l,j;
return"string"==typeof q&&(d=b[q],q=b,b=d),g.isFunction(b)?(l=Y.call(arguments,2),j=function(){
return b.apply(q,l.concat(Y.call(arguments)))
},j.guid=b.guid=b.guid||g.guid++,j):c
},access:function(b,q,d,l,j,e,v){
var n,
p=null==d,m=0,t=b.length;
if(d&&"object"==typeof d){
for(m in d)g.access(b,q,m,d[m],1,e,l);
j=1
}else if(l!==c){
n=v===c&&g.isFunction(l);
p&&(n?(n=q,q=function(b,u,c){
return n.call(g(b),c)
}):(q.call(b,l),q=null));
if(q)for(;
m<t;
m++)q(b[m],d,n?l.call(b[m],m,q(b[m],d)):l,v);
j=1
}return j?b:p?q.call(b):t?q(b[0],d):e
},now:function(){
return(new Date).getTime()
}
});
g.ready.promise=function(u){
if(!Ca)if(Ca=g.Deferred(),"complete"===A.readyState)setTimeout(g.ready,1);
else if(A.addEventListener)A.addEventListener("DOMContentLoaded",
Ea,!1),b.addEventListener("load",g.ready,!1);
else{
A.attachEvent("onreadystatechange",Ea);
b.attachEvent("onload",g.ready);
var c=!1;
try{
c=null==b.frameElement&&A.documentElement
}catch(d){

}c&&c.doScroll&&function ra(){
if(!g.isReady){
try{
c.doScroll("left")
}catch(b){
return setTimeout(ra,50)
}g.ready()
}
}()
}return Ca.promise(u)
};
g.each("Boolean Number String Function Array Date RegExp Object".split(" "),function(b,c){
Hb["[object "+c+"]"]=c.toLowerCase()
});
Db=g(A);
var Ib={

};
g.Callbacks=function(b){
var q;
if("string"==
typeof b){
if(!(q=Ib[b])){
q=b;
var d=Ib[q]={

};
q=(g.each(q.split(fa),function(b,u){
d[u]=!0
}),d)
}
}else q=g.extend({

},b);
b=q;
var l,j,e,v,n,p,m=[],t=!b.once&&[],x=function(c){
l=b.memory&&c;
j=!0;
p=v||0;
v=0;
n=m.length;
for(e=!0;
m&&p<n;
p++)if(!1===m[p].apply(c[0],c[1])&&b.stopOnFalse){
l=!1;
break
}e=!1;
m&&(t?t.length&&x(t.shift()):l?m=[]:s.disable())
},s={
add:function(){
if(m){
var c=m.length;
(function xc(c){
g.each(c,function(c,q){
var d=g.type(q);
"function"===d&&(!b.unique||!s.has(q))?m.push(q):q&&q.length&&"string"!==
d&&xc(q)
})
})(arguments);
e?n=m.length:l&&(v=c,x(l))
}return this
},remove:function(){
return m&&g.each(arguments,function(b,u){
for(var c;
-1<(c=g.inArray(u,m,c));
)m.splice(c,1),e&&(c<=n&&n--,c<=p&&p--)
}),this
},has:function(b){
return-1<g.inArray(b,m)
},empty:function(){
return m=[],this
},disable:function(){
return m=t=l=c,this
},disabled:function(){
return!m
},lock:function(){
return t=c,l||s.disable(),this
},locked:function(){
return!t
},fireWith:function(b,u){
return u=u||[],u=[b,u.slice?u.slice():u],m&&(!j||t)&&
(e?t.push(u):x(u)),this
},fire:function(){
return s.fireWith(this,arguments),this
},fired:function(){
return!!j
}
};
return s
};
g.extend({
Deferred:function(b){
var c=[["resolve","done",g.Callbacks("once memory"),"resolved"],["reject","fail",g.Callbacks("once memory"),"rejected"],["notify","progress",g.Callbacks("memory")]],d="pending",l={
state:function(){
return d
},always:function(){
return j.done(arguments).fail(arguments),this
},then:function(){
var b=arguments;
return g.Deferred(function(u){
g.each(c,function(c,
q){
var d=q[0],y=b[c];
j[q[1]](g.isFunction(y)?function(){
var b=y.apply(this,arguments);
b&&g.isFunction(b.promise)?b.promise().done(u.resolve).fail(u.reject).progress(u.notify):u[d+"With"](this===j?u:this,[b])
}:u[d])
});
b=null
}).promise()
},promise:function(b){
return null!=b?g.extend(b,l):l
}
},j={

};
return l.pipe=l.then,g.each(c,function(b,u){
var g=u[2],e=u[3];
l[u[1]]=g.add;
e&&g.add(function(){
d=e
},c[b^1][2].disable,c[2][2].lock);
j[u[0]]=g.fire;
j[u[0]+"With"]=g.fireWith
}),l.promise(j),b&&b.call(j,j),j
},
when:function(b){
var c=0,d=Y.call(arguments),l=d.length,j=1!==l||b&&g.isFunction(b.promise)?l:0,e=1===j?b:g.Deferred(),v=function(b,u,c){
return function(q){
u[b]=this;
c[b]=1<arguments.length?Y.call(arguments):q;
c===n?e.notifyWith(u,c):--j||e.resolveWith(u,c)
}
},n,p,m;
if(1<l){
n=Array(l);
p=Array(l);
for(m=Array(l);
c<l;
c++)d[c]&&g.isFunction(d[c].promise)?d[c].promise().done(v(c,m,d)).fail(e.reject).progress(v(c,p,n)):--j
}return j||e.resolveWith(m,d),e.promise()
}
});
var Nc=g,$a,N,Fa,ga,Ga,Ha,R,ha,Ia,ab,
ta,Jb,K=A.createElement("div");
K.setAttribute("className","t");
K.innerHTML="  <link/><table></table><a href='/a'>a</a><input type='checkbox'/>";
Fa=K.getElementsByTagName("*");
ga=K.getElementsByTagName("a")[0];
ga.style.cssText="top:1px;
float:left;
opacity:.5";
if(!Fa||!Fa.length)$a={

};
else{
Ga=A.createElement("select");
Ha=Ga.appendChild(A.createElement("option"));
R=K.getElementsByTagName("input")[0];
N={
leadingWhitespace:3===K.firstChild.nodeType,tbody:!K.getElementsByTagName("tbody").length,htmlSerialize:!!K.getElementsByTagName("link").length,
style:/top/.test(ga.getAttribute("style")),hrefNormalized:"/a"===ga.getAttribute("href"),opacity:/^0.5/.test(ga.style.opacity),cssFloat:!!ga.style.cssFloat,checkOn:"on"===R.value,optSelected:Ha.selected,getSetAttribute:"t"!==K.className,enctype:!!A.createElement("form").enctype,html5Clone:"<:nav></:nav>"!==A.createElement("nav").cloneNode(!0).outerHTML,boxModel:"CSS1Compat"===A.compatMode,submitBubbles:!0,changeBubbles:!0,focusinBubbles:!1,deleteExpando:!0,noCloneEvent:!0,inlineBlockNeedsLayout:!1,
shrinkWrapBlocks:!1,reliableMarginRight:!0,boxSizingReliable:!0,pixelPosition:!1
};
R.checked=!0;
N.noCloneChecked=R.cloneNode(!0).checked;
Ga.disabled=!0;
N.optDisabled=!Ha.disabled;
try{
delete K.test
}catch(Pd){
N.deleteExpando=!1
}!K.addEventListener&&K.attachEvent&&K.fireEvent&&(K.attachEvent("onclick",Jb=function(){
N.noCloneEvent=!1
}),K.cloneNode(!0).fireEvent("onclick"),K.detachEvent("onclick",Jb));
R=A.createElement("input");
R.value="t";
R.setAttribute("type","radio");
N.radioValue="t"===R.value;
R.setAttribute("checked",
"checked");
R.setAttribute("name","t");
K.appendChild(R);
ha=A.createDocumentFragment();
ha.appendChild(K.lastChild);
N.checkClone=ha.cloneNode(!0).cloneNode(!0).lastChild.checked;
N.appendChecked=R.checked;
ha.removeChild(R);
ha.appendChild(K);
if(K.attachEvent)for(ab in{
submit:!0,change:!0,focusin:!0
})Ia="on"+ab,(ta=Ia in K)||(K.setAttribute(Ia,"return;
"),ta="function"==typeof K[Ia]),N[ab+"Bubbles"]=ta;
$a=(g(function(){
var u,c,d,g,l=A.getElementsByTagName("body")[0];
l&&(u=A.createElement("div"),u.style.cssText=
"visibility:hidden;
border:0;
width:0;
height:0;
position:static;
top:0;
margin-top:1px",l.insertBefore(u,l.firstChild),c=A.createElement("div"),u.appendChild(c),c.innerHTML="<table><tr><td></td><td>t</td></tr></table>",d=c.getElementsByTagName("td"),d[0].style.cssText="padding:0;
margin:0;
border:0;
display:none",ta=0===d[0].offsetHeight,d[0].style.display="",d[1].style.display="none",N.reliableHiddenOffsets=ta&&0===d[0].offsetHeight,c.innerHTML="",c.style.cssText="box-sizing:border-box;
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
N.boxSizing=4===c.offsetWidth,N.doesNotIncludeMarginInBodyOffset=1!==l.offsetTop,b.getComputedStyle&&(N.pixelPosition="1%"!==(b.getComputedStyle(c,null)||{

}).top,N.boxSizingReliable="4px"===(b.getComputedStyle(c,null)||{
width:"4px"
}).width,g=A.createElement("div"),g.style.cssText=c.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
",g.style.marginRight=g.style.width="0",c.style.width="1px",c.appendChild(g),N.reliableMarginRight=!parseFloat((b.getComputedStyle(g,null)||{

}).marginRight)),
"undefined"!=typeof c.style.zoom&&(c.innerHTML="",c.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
width:1px;
padding:1px;
display:inline;
zoom:1",N.inlineBlockNeedsLayout=3===c.offsetWidth,c.style.display="block",c.style.overflow="visible",c.innerHTML="<div></div>",c.firstChild.style.width="5px",N.shrinkWrapBlocks=3!==c.offsetWidth,u.style.zoom=1),l.removeChild(u))
}),ha.removeChild(K),Fa=ga=Ga=Ha=R=ha=K=null,N)
}Nc.support=$a;
var tc=/(?:\{
[\s\S]*\
}|\[[\s\S]*\])$/,sc=/([A-Z])/g;

g.extend({
cache:{

},deletedIds:[],uuid:0,expando:"jQuery"+(g.fn.jquery+Math.random()).replace(/\D/g,""),noData:{
embed:!0,object:"clsid:D27CDB6E-AE6D-11cf-96B8-444553540000",applet:!0
},hasData:function(b){
return b=b.nodeType?g.cache[b[g.expando]]:b[g.expando],!!b&&!e(b)
},data:function(b,q,d,l){
if(g.acceptData(b)){
var j,e,v=g.expando,n="string"==typeof q,p=b.nodeType,m=p?g.cache:b,t=p?b[v]:b[v]&&v;
if(t&&m[t]&&(l||m[t].data)||!(n&&d===c)){
t||(p?b[v]=t=g.deletedIds.pop()||g.guid++:t=v);
m[t]||(m[t]={

},
p||(m[t].toJSON=g.noop));
if("object"==typeof q||"function"==typeof q)l?m[t]=g.extend(m[t],q):m[t].data=g.extend(m[t].data,q);
return j=m[t],l||(j.data||(j.data={

}),j=j.data),d!==c&&(j[g.camelCase(q)]=d),n?(e=j[q],null==e&&(e=j[g.camelCase(q)])):e=j,e
}
}
},removeData:function(b,c,d){
if(g.acceptData(b)){
var l,j,n,v=b.nodeType,p=v?g.cache:b,m=v?b[g.expando]:g.expando;
if(p[m]){
if(c&&(l=d?p[m]:p[m].data)){
g.isArray(c)||(c in l?c=[c]:(c=g.camelCase(c),c in l?c=[c]:c=c.split(" ")));
j=0;
for(n=c.length;
j<n;
j++)delete l[c[j]];

if(!(d?e:g.isEmptyObject)(l))return
}if(d||!(delete p[m].data,!e(p[m])))v?g.cleanData([b],!0):g.support.deleteExpando||p!=p.window?delete p[m]:p[m]=null
}
}
},_data:function(b,c,d){
return g.data(b,c,d,!0)
},acceptData:function(b){
var c=b.nodeName&&g.noData[b.nodeName.toLowerCase()];
return!c||!0!==c&&b.getAttribute("classid")===c
}
});
g.fn.extend({
data:function(b,q){
var l,j,e,n,v,p=this[0],m=0,t=null;
if(b===c){
if(this.length&&(t=g.data(p),1===p.nodeType&&!g._data(p,"parsedAttrs"))){
e=p.attributes;
for(v=e.length;
m<
v;
m++)n=e[m].name,n.indexOf("data-")||(n=g.camelCase(n.substring(5)),d(p,n,t[n]));
g._data(p,"parsedAttrs",!0)
}return t
}return"object"==typeof b?this.each(function(){
g.data(this,b)
}):(l=b.split(".",2),l[1]=l[1]?"."+l[1]:"",j=l[1]+"!",g.access(this,function(q){
if(q===c)return t=this.triggerHandler("getData"+j,[l[0]]),t===c&&p&&(t=g.data(p,b),t=d(p,b,t)),t===c&&l[1]?this.data(l[0]):t;
l[1]=q;
this.each(function(){
var c=g(this);
c.triggerHandler("setData"+j,l);
g.data(this,b,q);
c.triggerHandler("changeData"+
j,l)
})
},null,q,1<arguments.length,null,!1))
},removeData:function(b){
return this.each(function(){
g.removeData(this,b)
})
}
});
g.extend({
queue:function(b,c,d){
var l;
if(b)return c=(c||"fx")+"queue",l=g._data(b,c),d&&(!l||g.isArray(d)?l=g._data(b,c,g.makeArray(d)):l.push(d)),l||[]
},dequeue:function(b,c){
c=c||"fx";
var d=g.queue(b,c),l=d.length,j=d.shift(),e=g._queueHooks(b,c),v=function(){
g.dequeue(b,c)
};
"inprogress"===j&&(j=d.shift(),l--);
j&&("fx"===c&&d.unshift("inprogress"),delete e.stop,j.call(b,v,e));

!l&&e&&e.empty.fire()
},_queueHooks:function(b,c){
var d=c+"queueHooks";
return g._data(b,d)||g._data(b,d,{
empty:g.Callbacks("once memory").add(function(){
g.removeData(b,c+"queue",!0);
g.removeData(b,d,!0)
})
})
}
});
g.fn.extend({
queue:function(b,q){
var d=2;
return"string"!=typeof b&&(q=b,b="fx",d--),arguments.length<d?g.queue(this[0],b):q===c?this:this.each(function(){
var c=g.queue(this,b,q);
g._queueHooks(this,b);
"fx"===b&&"inprogress"!==c[0]&&g.dequeue(this,b)
})
},dequeue:function(b){
return this.each(function(){
g.dequeue(this,
b)
})
},delay:function(b,c){
return b=g.fx?g.fx.speeds[b]||b:b,c=c||"fx",this.queue(c,function(c,q){
var d=setTimeout(c,b);
q.stop=function(){
clearTimeout(d)
}
})
},clearQueue:function(b){
return this.queue(b||"fx",[])
},promise:function(b,q){
var d,l=1,j=g.Deferred(),e=this,v=this.length,n=function(){
--l||j.resolveWith(e,[e])
};
"string"!=typeof b&&(q=b,b=c);
for(b=b||"fx";
v--;
)(d=g._data(e[v],b+"queueHooks"))&&d.empty&&(l++,d.empty.add(n));
return n(),j.promise(q)
}
});
var aa,Kb,Lb,Mb=/[\t\r\n]/g,Oc=/\r/g,Pc=/^(?:button|input)$/i,
Qc=/^(?:button|input|object|select|textarea)$/i,Rc=/^a(?:rea|)$/i,Nb=/^(?:autofocus|autoplay|async|checked|controls|defer|disabled|hidden|loop|multiple|open|readonly|required|scoped|selected)$/i,Ob=g.support.getSetAttribute;
g.fn.extend({
attr:function(b,c){
return g.access(this,g.attr,b,c,1<arguments.length)
},removeAttr:function(b){
return this.each(function(){
g.removeAttr(this,b)
})
},prop:function(b,c){
return g.access(this,g.prop,b,c,1<arguments.length)
},removeProp:function(b){
return b=g.propFix[b]||
b,this.each(function(){
try{
this[b]=c,delete this[b]
}catch(q){

}
})
},addClass:function(b){
var c,d,l,j,e,v,n;
if(g.isFunction(b))return this.each(function(c){
g(this).addClass(b.call(this,c,this.className))
});
if(b&&"string"==typeof b){
c=b.split(fa);
d=0;
for(l=this.length;
d<l;
d++)if(j=this[d],1===j.nodeType)if(!j.className&&1===c.length)j.className=b;
else{
e=" "+j.className+" ";
v=0;
for(n=c.length;
v<n;
v++)0>e.indexOf(" "+c[v]+" ")&&(e+=c[v]+" ");
j.className=g.trim(e)
}
}return this
},removeClass:function(b){
var q,
d,l,j,e,v,n;
if(g.isFunction(b))return this.each(function(c){
g(this).removeClass(b.call(this,c,this.className))
});
if(b&&"string"==typeof b||b===c){
q=(b||"").split(fa);
v=0;
for(n=this.length;
v<n;
v++)if(l=this[v],1===l.nodeType&&l.className){
d=(" "+l.className+" ").replace(Mb," ");
j=0;
for(e=q.length;
j<e;
j++)for(;
0<=d.indexOf(" "+q[j]+" ");
)d=d.replace(" "+q[j]+" "," ");
l.className=b?g.trim(d):""
}
}return this
},toggleClass:function(b,c){
var d=typeof b,l="boolean"==typeof c;
return g.isFunction(b)?this.each(function(d){
g(this).toggleClass(b.call(this,
d,this.className,c),c)
}):this.each(function(){
if("string"===d)for(var j,e=0,v=g(this),n=c,p=b.split(fa);
j=p[e++];
)n=l?n:!v.hasClass(j),v[n?"addClass":"removeClass"](j);
else if("undefined"===d||"boolean"===d)this.className&&g._data(this,"__className__",this.className),this.className=this.className||!1===b?"":g._data(this,"__className__")||""
})
},hasClass:function(b){
b=" "+b+" ";
for(var c=0,d=this.length;
c<d;
c++)if(1===this[c].nodeType&&0<=(" "+this[c].className+" ").replace(Mb," ").indexOf(b))return!0;

return!1
},val:function(b){
var q,d,l,j=this[0];
if(arguments.length)return l=g.isFunction(b),this.each(function(d){
var y,j=g(this);
if(1===this.nodeType&&(l?y=b.call(this,d,j.val()):y=b,null==y?y="":"number"==typeof y?y+="":g.isArray(y)&&(y=g.map(y,function(b){
return null==b?"":b+""
})),q=g.valHooks[this.type]||g.valHooks[this.nodeName.toLowerCase()],!q||!("set"in q)||q.set(this,y,"value")===c))this.value=y
});
if(j)return q=g.valHooks[j.type]||g.valHooks[j.nodeName.toLowerCase()],q&&"get"in q&&(d=q.get(j,
"value"))!==c?d:(d=j.value,"string"==typeof d?d.replace(Oc,""):null==d?"":d)
}
});
g.extend({
valHooks:{
option:{
get:function(b){
var c=b.attributes.value;
return!c||c.specified?b.value:b.text
}
},select:{
get:function(b){
var c,d,l=b.selectedIndex,j=[],e=b.options,v="select-one"===b.type;
if(0>l)return null;
b=v?l:0;
for(d=v?l+1:e.length;
b<d;
b++)if(c=e[b],c.selected&&(g.support.optDisabled?!c.disabled:null===c.getAttribute("disabled"))&&(!c.parentNode.disabled||!g.nodeName(c.parentNode,"optgroup"))){
c=g(c).val();

if(v)return c;
j.push(c)
}return v&&!j.length&&e.length?g(e[l]).val():j
},set:function(b,c){
var d=g.makeArray(c);
return g(b).find("option").each(function(){
this.selected=0<=g.inArray(g(this).val(),d)
}),d.length||(b.selectedIndex=-1),d
}
}
},attrFn:{

},attr:function(b,q,d,l){
var j,e,v=b.nodeType;
if(b&&!(3===v||8===v||2===v)){
if(l&&g.isFunction(g.fn[q]))return g(b)[q](d);
if("undefined"==typeof b.getAttribute)return g.prop(b,q,d);
(l=1!==v||!g.isXMLDoc(b))&&(q=q.toLowerCase(),e=g.attrHooks[q]||(Nb.test(q)?Kb:
aa));
if(d!==c){
if(null===d){
g.removeAttr(b,q);
return
}return e&&"set"in e&&l&&(j=e.set(b,d,q))!==c?j:(b.setAttribute(q,d+""),d)
}return e&&"get"in e&&l&&null!==(j=e.get(b,q))?j:(j=b.getAttribute(q),null===j?c:j)
}
},removeAttr:function(b,c){
var d,l,j,e,v=0;
if(c&&1===b.nodeType)for(l=c.split(fa);
v<l.length;
v++)(j=l[v])&&(d=g.propFix[j]||j,e=Nb.test(j),e||g.attr(b,j,""),b.removeAttribute(Ob?j:d),e&&d in b&&(b[d]=!1))
},attrHooks:{
type:{
set:function(b,c){
if(Pc.test(b.nodeName)&&b.parentNode)g.error("type property can't be changed");

else if(!g.support.radioValue&&"radio"===c&&g.nodeName(b,"input")){
var d=b.value;
return b.setAttribute("type",c),d&&(b.value=d),c
}
}
},value:{
get:function(b,c){
return aa&&g.nodeName(b,"button")?aa.get(b,c):c in b?b.value:null
},set:function(b,c,d){
if(aa&&g.nodeName(b,"button"))return aa.set(b,c,d);
b.value=c
}
}
},propFix:{
tabindex:"tabIndex",readonly:"readOnly","for":"htmlFor","class":"className",maxlength:"maxLength",cellspacing:"cellSpacing",cellpadding:"cellPadding",rowspan:"rowSpan",colspan:"colSpan",
usemap:"useMap",frameborder:"frameBorder",contenteditable:"contentEditable"
},prop:function(b,q,d){
var l,j,e,v=b.nodeType;
if(b&&!(3===v||8===v||2===v))return e=1!==v||!g.isXMLDoc(b),e&&(q=g.propFix[q]||q,j=g.propHooks[q]),d!==c?j&&"set"in j&&(l=j.set(b,d,q))!==c?l:b[q]=d:j&&"get"in j&&null!==(l=j.get(b,q))?l:b[q]
},propHooks:{
tabIndex:{
get:function(b){
var q=b.getAttributeNode("tabindex");
return q&&q.specified?parseInt(q.value,10):Qc.test(b.nodeName)||Rc.test(b.nodeName)&&b.href?0:c
}
}
}
});
Kb={
get:function(b,
q){
var d,l=g.prop(b,q);
return!0===l||"boolean"!=typeof l&&(d=b.getAttributeNode(q))&&!1!==d.nodeValue?q.toLowerCase():c
},set:function(b,c,d){
var l;
return!1===c?g.removeAttr(b,d):(l=g.propFix[d]||d,l in b&&(b[l]=!0),b.setAttribute(d,d.toLowerCase())),d
}
};
Ob||(Lb={
name:!0,id:!0,coords:!0
},aa=g.valHooks.button={
get:function(b,q){
var d;
return d=b.getAttributeNode(q),d&&(Lb[q]?""!==d.value:d.specified)?d.value:c
},set:function(b,c,d){
var l=b.getAttributeNode(d);
return l||(l=A.createAttribute(d),b.setAttributeNode(l)),
l.value=c+""
}
},g.each(["width","height"],function(b,c){
g.attrHooks[c]=g.extend(g.attrHooks[c],{
set:function(b,u){
if(""===u)return b.setAttribute(c,"auto"),u
}
})
}),g.attrHooks.contenteditable={
get:aa.get,set:function(b,c,d){
""===c&&(c="false");
aa.set(b,c,d)
}
});
g.support.hrefNormalized||g.each(["href","src","width","height"],function(b,d){
g.attrHooks[d]=g.extend(g.attrHooks[d],{
get:function(b){
b=b.getAttribute(d,2);
return null===b?c:b
}
})
});
g.support.style||(g.attrHooks.style={
get:function(b){
return b.style.cssText.toLowerCase()||
c
},set:function(b,c){
return b.style.cssText=c+""
}
});
g.support.optSelected||(g.propHooks.selected=g.extend(g.propHooks.selected,{
get:function(b){
b=b.parentNode;
return b&&(b.selectedIndex,b.parentNode&&b.parentNode.selectedIndex),null
}
}));
g.support.enctype||(g.propFix.enctype="encoding");
g.support.checkOn||g.each(["radio","checkbox"],function(){
g.valHooks[this]={
get:function(b){
return null===b.getAttribute("value")?"on":b.value
}
}
});
g.each(["radio","checkbox"],function(){
g.valHooks[this]=g.extend(g.valHooks[this],
{
set:function(b,c){
if(g.isArray(c))return b.checked=0<=g.inArray(g(b).val(),c)
}
})
});
var bb=/^(?:textarea|input|select)$/i,Pb=/^([^\.]*|)(?:\.(.+)|)$/,Sc=/(?:^|\s)hover(\.\S+|)\b/,Tc=/^key/,Uc=/^(?:mouse|contextmenu)|click/,Qb=/^(?:focusinfocus|focusoutblur)$/,Rb=function(b){
return g.event.special.hover?b:b.replace(Sc,"mouseenter$1 mouseleave$1")
};
g.event={
add:function(b,d,l,j,e){
var n,v,p,m,t,x,s,r,z;
if(!(3===b.nodeType||8===b.nodeType||!d||!l||!(n=g._data(b)))){
l.handler&&(s=l,l=s.handler,e=s.selector);

l.guid||(l.guid=g.guid++);
(p=n.events)||(n.events=p={

});
(v=n.handle)||(n.handle=v=function(b){
return"undefined"!=typeof g&&(!b||g.event.triggered!==b.type)?g.event.dispatch.apply(v.elem,arguments):c
},v.elem=b);
d=g.trim(Rb(d)).split(" ");
for(n=0;
n<d.length;
n++){
m=Pb.exec(d[n])||[];
t=m[1];
x=(m[2]||"").split(".").sort();
z=g.event.special[t]||{

};
t=(e?z.delegateType:z.bindType)||t;
z=g.event.special[t]||{

};
m=g.extend({
type:t,origType:m[1],data:j,handler:l,guid:l.guid,selector:e,needsContext:e&&g.expr.match.needsContext.test(e),
namespace:x.join(".")
},s);
r=p[t];
if(!r&&(r=p[t]=[],r.delegateCount=0,!z.setup||!1===z.setup.call(b,j,x,v)))b.addEventListener?b.addEventListener(t,v,!1):b.attachEvent&&b.attachEvent("on"+t,v);
z.add&&(z.add.call(b,m),m.handler.guid||(m.handler.guid=l.guid));
e?r.splice(r.delegateCount++,0,m):r.push(m);
g.event.global[t]=!0
}b=null
}
},global:{

},remove:function(b,c,d,l,j){
var e,n,p,m,t,x,s,r,z,B,A=g.hasData(b)&&g._data(b);
if(A&&(s=A.events)){
c=g.trim(Rb(c||"")).split(" ");
for(e=0;
e<c.length;
e++)if(n=Pb.exec(c[e])||
[],p=m=n[1],n=n[2],p){
r=g.event.special[p]||{

};
p=(l?r.delegateType:r.bindType)||p;
z=s[p]||[];
t=z.length;
n=n?RegExp("(^|\\.)"+n.split(".").sort().join("\\.(?:.*\\.|)")+"(\\.|$)"):null;
for(x=0;
x<z.length;
x++)B=z[x],(j||m===B.origType)&&(!d||d.guid===B.guid)&&(!n||n.test(B.namespace))&&(!l||l===B.selector||"**"===l&&B.selector)&&(z.splice(x--,1),B.selector&&z.delegateCount--,r.remove&&r.remove.call(b,B));
0===z.length&&t!==z.length&&((!r.teardown||!1===r.teardown.call(b,n,A.handle))&&g.removeEvent(b,
p,A.handle),delete s[p])
}else for(p in s)g.event.remove(b,p+c[e],d,l,!0);
g.isEmptyObject(s)&&(delete A.handle,g.removeData(b,"events",!0))
}
},customEvent:{
getData:!0,setData:!0,changeData:!0
},trigger:function(u,d,l,j){
if(!l||3!==l.nodeType&&8!==l.nodeType){
var e,n,v,p,m,t,x,s=u.type||u;
p=[];
if(!Qb.test(s+g.event.triggered)&&(0<=s.indexOf("!")&&(s=s.slice(0,-1),e=!0),0<=s.indexOf(".")&&(p=s.split("."),s=p.shift(),p.sort()),l&&!g.event.customEvent[s]||g.event.global[s]))if(u="object"==typeof u?u[g.expando]?
u:new g.Event(s,u):new g.Event(s),u.type=s,u.isTrigger=!0,u.exclusive=e,u.namespace=p.join("."),u.namespace_re=u.namespace?RegExp("(^|\\.)"+p.join("\\.(?:.*\\.|)")+"(\\.|$)"):null,p=0>s.indexOf(":")?"on"+s:"",l){
if(u.result=c,u.target||(u.target=l),d=null!=d?g.makeArray(d):[],d.unshift(u),m=g.event.special[s]||{

},!(m.trigger&&!1===m.trigger.apply(l,d))){
x=[[l,m.bindType||s]];
if(!j&&!m.noBubble&&!g.isWindow(l)){
n=m.delegateType||s;
e=Qb.test(n+s)?l:l.parentNode;
for(v=l;
e;
e=e.parentNode)x.push([e,n]),
v=e;
v===(l.ownerDocument||A)&&x.push([v.defaultView||v.parentWindow||b,n])
}for(n=0;
n<x.length&&!u.isPropagationStopped();
n++)e=x[n][0],u.type=x[n][1],(t=(g._data(e,"events")||{

})[u.type]&&g._data(e,"handle"))&&t.apply(e,d),(t=p&&e[p])&&g.acceptData(e)&&t.apply&&!1===t.apply(e,d)&&u.preventDefault();
return u.type=s,!j&&!u.isDefaultPrevented()&&(!m._default||!1===m._default.apply(l.ownerDocument,d))&&("click"!==s||!g.nodeName(l,"a"))&&g.acceptData(l)&&p&&l[s]&&("focus"!==s&&"blur"!==s||0!==u.target.offsetWidth)&&
!g.isWindow(l)&&(v=l[p],v&&(l[p]=null),g.event.triggered=s,l[s](),g.event.triggered=c,v&&(l[p]=v)),u.result
}
}else for(n in l=g.cache,l)l[n].events&&l[n].events[s]&&g.event.trigger(u,d,l[n].handle.elem,!0)
}
},dispatch:function(u){
u=g.event.fix(u||b.event);
var d,l,j,e,n,v,p=(g._data(this,"events")||{

})[u.type]||[],m=p.delegateCount,t=Y.call(arguments),x=!u.exclusive&&!u.namespace,s=g.event.special[u.type]||{

},r=[];
t[0]=u;
u.delegateTarget=this;
if(!(s.preDispatch&&!1===s.preDispatch.call(this,u))){
if(m&&
(!u.button||"click"!==u.type))for(l=u.target;
l!=this;
l=l.parentNode||this)if(!0!==l.disabled||"click"!==u.type){
e={

};
n=[];
for(d=0;
d<m;
d++)j=p[d],v=j.selector,e[v]===c&&(e[v]=j.needsContext?0<=g(v,this).index(l):g.find(v,this,null,[l]).length),e[v]&&n.push(j);
n.length&&r.push({
elem:l,matches:n
})
}p.length>m&&r.push({
elem:this,matches:p.slice(m)
});
for(d=0;
d<r.length&&!u.isPropagationStopped();
d++){
e=r[d];
u.currentTarget=e.elem;
for(l=0;
l<e.matches.length&&!u.isImmediatePropagationStopped();
l++)if(j=e.matches[l],
x||!u.namespace&&!j.namespace||u.namespace_re&&u.namespace_re.test(j.namespace))u.data=j.data,u.handleObj=j,j=((g.event.special[j.origType]||{

}).handle||j.handler).apply(e.elem,t),j!==c&&(u.result=j,!1===j&&(u.preventDefault(),u.stopPropagation()))
}return s.postDispatch&&s.postDispatch.call(this,u),u.result
}
},props:"attrChange attrName relatedNode srcElement altKey bubbles cancelable ctrlKey currentTarget eventPhase metaKey relatedTarget shiftKey target timeStamp view which".split(" "),fixHooks:{

},
keyHooks:{
props:["char","charCode","key","keyCode"],filter:function(b,c){
return null==b.which&&(b.which=null!=c.charCode?c.charCode:c.keyCode),b
}
},mouseHooks:{
props:"button buttons clientX clientY fromElement offsetX offsetY pageX pageY screenX screenY toElement".split(" "),filter:function(b,d){
var l,g,j,e=d.button,n=d.fromElement;
return null==b.pageX&&null!=d.clientX&&(l=b.target.ownerDocument||A,g=l.documentElement,j=l.body,b.pageX=d.clientX+(g&&g.scrollLeft||j&&j.scrollLeft||0)-(g&&g.clientLeft||
j&&j.clientLeft||0),b.pageY=d.clientY+(g&&g.scrollTop||j&&j.scrollTop||0)-(g&&g.clientTop||j&&j.clientTop||0)),!b.relatedTarget&&n&&(b.relatedTarget=n===b.target?d.toElement:n),!b.which&&e!==c&&(b.which=e&1?1:e&2?3:e&4?2:0),b
}
},fix:function(b){
if(b[g.expando])return b;
var c,d,l=b,j=g.event.fixHooks[b.type]||{

},e=j.props?this.props.concat(j.props):this.props;
b=g.Event(l);
for(c=e.length;
c;
)d=e[--c],b[d]=l[d];
return b.target||(b.target=l.srcElement||A),3===b.target.nodeType&&(b.target=b.target.parentNode),
b.metaKey=!!b.metaKey,j.filter?j.filter(b,l):b
},special:{
load:{
noBubble:!0
},focus:{
delegateType:"focusin"
},blur:{
delegateType:"focusout"
},beforeunload:{
setup:function(b,c,d){
g.isWindow(this)&&(this.onbeforeunload=d)
},teardown:function(b,c){
this.onbeforeunload===c&&(this.onbeforeunload=null)
}
}
},simulate:function(b,c,d,l){
b=g.extend(new g.Event,d,{
type:b,isSimulated:!0,originalEvent:{

}
});
l?g.event.trigger(b,null,c):g.event.dispatch.call(c,b);
b.isDefaultPrevented()&&d.preventDefault()
}
};
g.event.handle=
g.event.dispatch;
g.removeEvent=A.removeEventListener?function(b,c,d){
b.removeEventListener&&b.removeEventListener(c,d,!1)
}:function(b,c,d){
c="on"+c;
b.detachEvent&&("undefined"==typeof b[c]&&(b[c]=null),b.detachEvent(c,d))
};
g.Event=function(b,c){
if(this instanceof g.Event)b&&b.type?(this.originalEvent=b,this.type=b.type,this.isDefaultPrevented=b.defaultPrevented||!1===b.returnValue||b.getPreventDefault&&b.getPreventDefault()?m:j):this.type=b,c&&g.extend(this,c),this.timeStamp=b&&b.timeStamp||g.now(),
this[g.expando]=!0;
else return new g.Event(b,c)
};
g.Event.prototype={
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

g.each({
mouseenter:"mouseover",mouseleave:"mouseout"
},function(b,c){
g.event.special[b]={
delegateType:c,bindType:c,handle:function(b){
var u,d=b.relatedTarget,l=b.handleObj;
if(!d||d!==this&&!g.contains(this,d))b.type=l.origType,u=l.handler.apply(this,arguments),b.type=c;
return u
}
}
});
g.support.submitBubbles||(g.event.special.submit={
setup:function(){
if(g.nodeName(this,"form"))return!1;
g.event.add(this,"click._submit keypress._submit",function(b){
b=b.target;
(b=g.nodeName(b,"input")||g.nodeName(b,"button")?
b.form:c)&&!g._data(b,"_submit_attached")&&(g.event.add(b,"submit._submit",function(b){
b._submit_bubble=!0
}),g._data(b,"_submit_attached",!0))
})
},postDispatch:function(b){
b._submit_bubble&&(delete b._submit_bubble,this.parentNode&&!b.isTrigger&&g.event.simulate("submit",this.parentNode,b,!0))
},teardown:function(){
if(g.nodeName(this,"form"))return!1;
g.event.remove(this,"._submit")
}
});
g.support.changeBubbles||(g.event.special.change={
setup:function(){
if(bb.test(this.nodeName)){
if("checkbox"===this.type||
"radio"===this.type)g.event.add(this,"propertychange._change",function(b){
"checked"===b.originalEvent.propertyName&&(this._just_changed=!0)
}),g.event.add(this,"click._change",function(b){
this._just_changed&&!b.isTrigger&&(this._just_changed=!1);
g.event.simulate("change",this,b,!0)
});
return!1
}g.event.add(this,"beforeactivate._change",function(b){
b=b.target;
bb.test(b.nodeName)&&!g._data(b,"_change_attached")&&(g.event.add(b,"change._change",function(b){
this.parentNode&&!b.isSimulated&&!b.isTrigger&&
g.event.simulate("change",this.parentNode,b,!0)
}),g._data(b,"_change_attached",!0))
})
},handle:function(b){
var c=b.target;
if(this!==c||b.isSimulated||b.isTrigger||"radio"!==c.type&&"checkbox"!==c.type)return b.handleObj.handler.apply(this,arguments)
},teardown:function(){
return g.event.remove(this,"._change"),!bb.test(this.nodeName)
}
});
g.support.focusinBubbles||g.each({
focus:"focusin",blur:"focusout"
},function(b,c){
var d=0,l=function(b){
g.event.simulate(c,b.target,g.event.fix(b),!0)
};
g.event.special[c]=
{
setup:function(){
0===d++&&A.addEventListener(b,l,!0)
},teardown:function(){
0===--d&&A.removeEventListener(b,l,!0)
}
}
});
g.fn.extend({
on:function(b,d,l,e,n){
var p,v;
if("object"==typeof b){
"string"!=typeof d&&(l=l||d,d=c);
for(v in b)this.on(v,d,l,b[v],n);
return this
}null==l&&null==e?(e=d,l=d=c):null==e&&("string"==typeof d?(e=l,l=c):(e=l,l=d,d=c));
if(!1===e)e=j;
else if(!e)return this;
return 1===n&&(p=e,e=function(b){
return g().off(b),p.apply(this,arguments)
},e.guid=p.guid||(p.guid=g.guid++)),this.each(function(){
g.event.add(this,
b,e,l,d)
})
},one:function(b,c,d,l){
return this.on(b,c,d,l,1)
},off:function(b,d,l){
var e,n;
if(b&&b.preventDefault&&b.handleObj)return e=b.handleObj,g(b.delegateTarget).off(e.namespace?e.origType+"."+e.namespace:e.origType,e.selector,e.handler),this;
if("object"==typeof b){
for(n in b)this.off(n,d,b[n]);
return this
}if(!1===d||"function"==typeof d)l=d,d=c;
return!1===l&&(l=j),this.each(function(){
g.event.remove(this,b,l,d)
})
},bind:function(b,c,d){
return this.on(b,null,c,d)
},unbind:function(b,c){
return this.off(b,
null,c)
},live:function(b,c,d){
return g(this.context).on(b,this.selector,c,d),this
},die:function(b,c){
return g(this.context).off(b,this.selector||"**",c),this
},delegate:function(b,c,d,l){
return this.on(c,b,d,l)
},undelegate:function(b,c,d){
return 1===arguments.length?this.off(b,"**"):this.off(c,b||"**",d)
},trigger:function(b,c){
return this.each(function(){
g.event.trigger(b,c,this)
})
},triggerHandler:function(b,c){
if(this[0])return g.event.trigger(b,c,this[0],!0)
},toggle:function(b){
var c=arguments,d=
b.guid||g.guid++,l=0,j=function(d){
var j=(g._data(this,"lastToggle"+b.guid)||0)%l;
return g._data(this,"lastToggle"+b.guid,j+1),d.preventDefault(),c[j].apply(this,arguments)||!1
};
for(j.guid=d;
l<c.length;
)c[l++].guid=d;
return this.click(j)
},hover:function(b,c){
return this.mouseenter(b).mouseleave(c||b)
}
});
g.each("blur focus focusin focusout load resize scroll unload click dblclick mousedown mouseup mousemove mouseover mouseout mouseenter mouseleave change select submit keydown keypress keyup error contextmenu".split(" "),
function(b,c){
g.fn[c]=function(b,d){
return null==d&&(d=b,b=null),0<arguments.length?this.on(c,null,b,d):this.trigger(c)
};
Tc.test(c)&&(g.event.fixHooks[c]=g.event.keyHooks);
Uc.test(c)&&(g.event.fixHooks[c]=g.event.mouseHooks)
});
var Vc=b,J=function(b,c,d,l){
d=d||[];
c=c||V;
var g,j,e,n,p=c.nodeType;
if(!b||"string"!=typeof b)return d;
if(1!==p&&9!==p)return[];
e=Ja(c);
if(!e&&!l&&(g=Wc.exec(b)))if(n=g[1])if(9===p){
j=c.getElementById(n);
if(!j||!j.parentNode)return d;
if(j.id===n)return d.push(j),d
}else{
if(c.ownerDocument&&
(j=c.ownerDocument.getElementById(n))&&Sb(c,j)&&j.id===n)return d.push(j),d
}else{
if(g[2])return na.apply(d,oa.call(c.getElementsByTagName(b),0)),d;
if((n=g[3])&&Tb&&c.getElementsByClassName)return na.apply(d,oa.call(c.getElementsByClassName(n),0)),d
}return cb(b.replace(Ka,"$1"),c,d,l,e)
},ua=function(b){
return function(c){
return"input"===c.nodeName.toLowerCase()&&c.type===b
}
},Ub=function(b){
return function(c){
var d=c.nodeName.toLowerCase();
return("input"===d||"button"===d)&&c.type===b
}
},ia=function(b){
return W(function(c){
return c=
+c,W(function(d,l){
for(var g,j=b([],d.length,c),e=j.length;
e--;
)d[g=j[e]]&&(d[g]=!(l[g]=d[g]))
})
})
},La=function(b,c,d){
if(b===c)return d;
for(b=b.nextSibling;
b;
){
if(b===c)return-1;
b=b.nextSibling
}return 1
},Na=function(b,c){
var d,l,g,j,e,n,p;
if(e=Vb[L][b])return c?0:e.slice(0);
e=b;
n=[];
for(p=M.preFilter;
e;
){
if(!d||(l=Xc.exec(e)))l&&(e=e.slice(l[0].length)),n.push(g=[]);
d=!1;
if(l=Yc.exec(e))g.push(d=new Wb(l.shift())),e=e.slice(d.length),d.type=l[0].replace(Ka," ");
for(j in M.filter)(l=Ma[j].exec(e))&&
(!p[j]||(l=p[j](l,V,!0)))&&(g.push(d=new Wb(l.shift())),e=e.slice(d.length),d.type=j,d.matches=l);
if(!d)break
}return c?e.length:e?J.error(b):Vb(b,n).slice(0)
},eb=function(b,c,d){
var l=c.dir,g=d&&"parentNode"===c.dir,j=Zc++;
return c.first?function(c,d,q){
for(;
c=c[l];
)if(g||1===c.nodeType)return b(c,d,q)
}:function(c,d,q){
if(q)for(;
c=c[l];
){
if((g||1===c.nodeType)&&b(c,d,q))return c
}else for(var e,y=va+" "+j+" ",n=y+db;
c=c[l];
)if(g||1===c.nodeType){
if((e=c[L])===n)return c.sizset;
if("string"==typeof e&&
0===e.indexOf(y)){
if(c.sizset)return c
}else{
c[L]=n;
if(b(c,d,q))return c.sizset=!0,c;
c.sizset=!1
}
}
}
},fb=function(b){
return 1<b.length?function(c,d,l){
for(var g=b.length;
g--;
)if(!b[g](c,d,l))return!1;
return!0
}:b[0]
},Oa=function(b,c,d,l,g){
for(var j,e=[],n=0,p=b.length,m=null!=c;
n<p;
n++)if(j=b[n])if(!d||d(j,l,g))e.push(j),m&&c.push(n);
return e
},gb=function(b,c,d,l,g,j){
return l&&!l[L]&&(l=gb(l)),g&&!g[L]&&(g=gb(g,j)),W(function(j,e,n,p){
if(!j||!g){
var m,t,s=[],x=[],C=e.length;
if(!(t=j)){
t=c||"*";
var r=
n.nodeType?[n]:n,z=[];
m=0;
for(var B=r.length;
m<B;
m++)J(t,r[m],z,j);
t=z
}r=b&&(j||!c)?Oa(t,s,b,n,p):t;
z=d?g||(j?b:C||l)?[]:e:r;
d&&d(r,z,n,p);
if(l){
t=Oa(z,x);
l(t,[],n,p);
for(n=t.length;
n--;
)if(m=t[n])z[x[n]]=!(r[x[n]]=m)
}if(j)for(n=b&&z.length;
n--;
){
if(m=z[n])j[s[n]]=!(e[s[n]]=m)
}else z=Oa(z===e?z.splice(C,z.length):z),g?g(null,e,z,p):na.apply(e,z)
}
})
},hb=function(b){
var c,d,l,g=b.length,j=M.relative[b[0].type];
d=j||M.relative[" "];
for(var e=j?1:0,n=eb(function(b){
return b===c
},d,!0),p=eb(function(b){
return-1<
Xb.call(c,b)
},d,!0),m=[function(b,d,l){
return!j&&(l||d!==Pa)||((c=d).nodeType?n(b,d,l):p(b,d,l))
}];
e<g;
e++)if(d=M.relative[b[e].type])m=[eb(fb(m),d)];
else{
d=M.filter[b[e].type].apply(null,b[e].matches);
if(d[L]){
for(l=++e;
l<g&&!M.relative[b[l].type];
l++);
return gb(1<e&&fb(m),1<e&&b.slice(0,e-1).join("").replace(Ka,"$1"),d,e<l&&hb(b.slice(e,l)),l<g&&hb(b=b.slice(l)),l<g&&b.join(""))
}m.push(d)
}return fb(m)
},cb=function(b,c,d,l,g){
var j,e,n,p,m=Na(b);
if(!l&&1===m.length){
e=m[0]=m[0].slice(0);
if(2<e.length&&
"ID"===(n=e[0]).type&&9===c.nodeType&&!g&&M.relative[e[1].type]){
c=M.find.ID(n.matches[0].replace(ja,""),c,g)[0];
if(!c)return d;
b=b.slice(e.shift().length)
}for(j=Ma.POS.test(b)?-1:e.length-1;
0<=j;
j--){
n=e[j];
if(M.relative[p=n.type])break;
if(p=M.find[p])if(l=p(n.matches[0].replace(ja,""),ib.test(e[0].type)&&c.parentNode||c,g)){
e.splice(j,1);
b=l.length&&e.join("");
if(!b)return na.apply(d,oa.call(l,0)),d;
break
}
}
}return jb(b,m)(l,c,g,d,ib.test(b)),d
},Yb=function(){

},db,kb,M,Qa,Ja,Sb,jb,lb,wa,Pa,Zb=!0,
L=("sizcache"+Math.random()).replace(".",""),Wb=String,V=Vc.document,U=V.documentElement,va=0,Zc=0,$c=[].pop,na=[].push,oa=[].slice,Xb=[].indexOf||function(b){
for(var c=0,d=this.length;
c<d;
c++)if(this[c]===b)return c;
return-1
},W=function(b,c){
return b[L]=null==c||c,b
},mb=function(){
var b={

},c=[];
return W(function(d,l){
return c.push(d)>M.cacheLength&&delete b[c.shift()],b[d]=l
},b)
},$b=mb(),Vb=mb(),ac=mb(),bc="\\[[\\x20\\t\\r\\n\\f]*((?:\\\\.|[-\\w]|[^\\x00-\\xa0])+)[\\x20\\t\\r\\n\\f]*(?:([*^$|!~]?=)[\\x20\\t\\r\\n\\f]*(?:(['\"])((?:\\\\.|[^\\\\])*?)\\3|("+
"(?:\\\\.|[-\\w]|[^\\x00-\\xa0])+".replace("w","w#")+")|)|)[\\x20\\t\\r\\n\\f]*\\]",nb=":((?:\\\\.|[-\\w]|[^\\x00-\\xa0])+)(?:\\((?:(['\"])((?:\\\\.|[^\\\\])*?)\\2|([^()[\\]]*|(?:(?:"+bc+")|[^:]|\\\\.)*|.*))\\)|)",Ka=/^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,Xc=/^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,Yc=/^[\x20\t\r\n\f]*([\x20\t\r\n\f>+~])[\x20\t\r\n\f]*/,ad=RegExp(nb),Wc=/^(?:#([\w\-]+)|(\w+)|\.([\w\-]+))$/,ib=/[\x20\t\r\n\f]*[+~]/,bd=/h\d/i,cd=/input|select|textarea|button/i,ja=/\\(?!\\)/g,
Ma={
ID:/^#((?:\\.|[-\w]|[^\x00-\xa0])+)/,CLASS:/^\.((?:\\.|[-\w]|[^\x00-\xa0])+)/,NAME:/^\[name=['"]?((?:\\.|[-\w]|[^\x00-\xa0])+)['"]?\]/,TAG:RegExp("^("+"(?:\\\\.|[-\\w]|[^\\x00-\\xa0])+".replace("w","w*")+")"),ATTR:RegExp("^"+bc),PSEUDO:RegExp("^"+nb),POS:/:(even|odd|eq|gt|lt|nth|first|last)(?:\([\x20\t\r\n\f]*((?:-\d)?\d*)[\x20\t\r\n\f]*\)|)(?=[^-]|$)/i,CHILD:RegExp("^:(only|nth|first|last)-child(?:\\([\\x20\\t\\r\\n\\f]*(even|odd|(([+-]|)(\\d*)n|)[\\x20\\t\\r\\n\\f]*(?:([+-]|)[\\x20\\t\\r\\n\\f]*(\\d+)|))[\\x20\\t\\r\\n\\f]*\\)|)",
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
}),Tb=ba(function(b){
return b.innerHTML="<div class='hidden e'></div><div class='hidden'></div>",!b.getElementsByClassName||!b.getElementsByClassName("e").length?!1:(b.lastChild.className="e",2===b.getElementsByClassName("e").length)
}),gd=ba(function(b){
b.id=L+0;
b.innerHTML="<a name='"+L+"'></a><div name='"+L+"'></div>";
U.insertBefore(b,U.firstChild);
var c=V.getElementsByName&&
V.getElementsByName(L).length===2+V.getElementsByName(L+0).length;
return kb=!V.getElementById(L),U.removeChild(b),c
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
}J.matches=function(b,c){
return J(b,null,null,c)
};
J.matchesSelector=function(b,c){
return 0<J(c,null,null,[b]).length
};
Qa=J.getText=function(b){
var c,d="",l=0;
if(c=b.nodeType)if(1===c||9===c||11===c){
if("string"==typeof b.textContent)return b.textContent;
for(b=b.firstChild;
b;
b=
b.nextSibling)d+=Qa(b)
}else{
if(3===c||4===c)return b.nodeValue
}else for(;
c=b[l];
l++)d+=Qa(c);
return d
};
Ja=J.isXML=function(b){
return(b=b&&(b.ownerDocument||b).documentElement)?"HTML"!==b.nodeName:!1
};
Sb=J.contains=U.contains?function(b,c){
var d=9===b.nodeType?b.documentElement:b,l=c&&c.parentNode;
return b===l||!(!l||!(1===l.nodeType&&d.contains&&d.contains(l)))
}:U.compareDocumentPosition?function(b,c){
return c&&!!(b.compareDocumentPosition(c)&16)
}:function(b,c){
for(;
c=c.parentNode;
)if(c===b)return!0;

return!1
};
J.attr=function(b,c){
var d,l=Ja(b);
return l||(c=c.toLowerCase()),(d=M.attrHandle[c])?d(b):l||fd?b.getAttribute(c):(d=b.getAttributeNode(c),d?"boolean"==typeof b[c]?b[c]?c:null:d.specified?d.value:null:null)
};
M=J.selectors={
cacheLength:50,createPseudo:W,match:Ma,attrHandle:ed?{

}:{
href:function(b){
return b.getAttribute("href",2)
},type:function(b){
return b.getAttribute("type")
}
},find:{
ID:kb?function(b,c,d){
if("undefined"!==typeof c.getElementById&&!d)return(b=c.getElementById(b))&&b.parentNode?
[b]:[]
}:function(b,c,d){
if("undefined"!==typeof c.getElementById&&!d)return(c=c.getElementById(b))?c.id===b||"undefined"!==typeof c.getAttributeNode&&c.getAttributeNode("id").value===b?[c]:void 0:[]
},TAG:dd?function(b,c){
if("undefined"!==typeof c.getElementsByTagName)return c.getElementsByTagName(b)
}:function(b,c){
var d=c.getElementsByTagName(b);
if("*"===b){
for(var l,g=[],j=0;
l=d[j];
j++)1===l.nodeType&&g.push(l);
return g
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
return b[1]=b[1].toLowerCase(),"nth"===b[1]?(b[2]||J.error(b[0]),b[3]=+(b[3]?b[4]+(b[5]||1):
2*("even"===b[2]||"odd"===b[2])),b[4]=+(b[6]+b[7]||"odd"===b[2])):b[2]&&J.error(b[0]),b
},PSEUDO:function(b){
var c,d;
if(Ma.CHILD.test(b[0]))return null;
if(b[3])b[2]=b[3];
else if(c=b[4])ad.test(c)&&(d=Na(c,!0))&&(d=c.indexOf(")",c.length-d)-c.length)&&(c=c.slice(0,d),b[0]=b[0].slice(0,d)),b[2]=c;
return b.slice(0,3)
}
},filter:{
ID:kb?function(b){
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
var c=$b[L][b];
return c||(c=$b(b,RegExp("(^|[\\x20\\t\\r\\n\\f])"+b+"([\\x20\\t\\r\\n\\f]|$)"))),function(b){
return c.test(b.className||"undefined"!==typeof b.getAttribute&&b.getAttribute("class")||"")
}
},ATTR:function(b,c,d){
return function(l){
l=J.attr(l,b);
return null==l?"!="===c:c?(l+="","="===
c?l===d:"!="===c?l!==d:"^="===c?d&&0===l.indexOf(d):"*="===c?d&&-1<l.indexOf(d):"$="===c?d&&l.substr(l.length-d.length)===d:"~="===c?-1<(" "+l+" ").indexOf(d):"|="===c?l===d||l.substr(0,d.length+1)===d+"-":!1):!0
}
},CHILD:function(b,c,d,l){
return"nth"===b?function(b){
var c,g;
c=b.parentNode;
if(1===d&&0===l)return!0;
if(c){
g=0;
for(c=c.firstChild;
c&&!(1===c.nodeType&&(g++,b===c));
c=c.nextSibling);

}return g-=l,g===d||0===g%d&&0<=g/d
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
var d,l=M.pseudos[b]||M.setFilters[b.toLowerCase()]||J.error("unsupported pseudo: "+b);
return l[L]?l(c):1<l.length?(d=[b,b,"",c],M.setFilters.hasOwnProperty(b.toLowerCase())?W(function(b,d){
for(var g,u=l(b,c),j=u.length;
j--;
)g=Xb.call(b,u[j]),b[g]=!(d[g]=u[j])
}):function(b){
return l(b,0,d)
}):l
}
},pseudos:{
not:W(function(b){
var c=[],d=[],l=jb(b.replace(Ka,"$1"));

return l[L]?W(function(b,c,d,g){
g=l(b,null,g,[]);
for(var u=b.length;
u--;
)if(d=g[u])b[u]=!(c[u]=d)
}):function(b,g,u){
return c[0]=b,l(c,null,u,d),!d.pop()
}
}),has:W(function(b){
return function(c){
return 0<J(b,c).length
}
}),contains:W(function(b){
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
return!M.pseudos.empty(b)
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
},radio:ua("radio"),checkbox:ua("checkbox"),
file:ua("file"),password:ua("password"),image:ua("image"),submit:Ub("submit"),reset:Ub("reset"),button:function(b){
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
lb=U.compareDocumentPosition?function(b,c){
return b===c?(wa=!0,0):(!b.compareDocumentPosition||!c.compareDocumentPosition?b.compareDocumentPosition:b.compareDocumentPosition(c)&4)?-1:1
}:function(b,c){
if(b===c)return wa=
!0,0;
if(b.sourceIndex&&c.sourceIndex)return b.sourceIndex-c.sourceIndex;
var d,l,g=[],j=[];
d=b.parentNode;
l=c.parentNode;
var e=d;
if(d===l)return La(b,c);
if(!d)return-1;
if(!l)return 1;
for(;
e;
)g.unshift(e),e=e.parentNode;
for(e=l;
e;
)j.unshift(e),e=e.parentNode;
d=g.length;
l=j.length;
for(e=0;
e<d&&e<l;
e++)if(g[e]!==j[e])return La(g[e],j[e]);
return e===d?La(b,j[e],-1):La(g[e],c,1)
};
[0,0].sort(lb);
Zb=!wa;
J.uniqueSort=function(b){
var c,d=1;
wa=Zb;
b.sort(lb);
if(wa)for(;
c=b[d];
d++)c===b[d-1]&&b.splice(d--,1);

return b
};
J.error=function(b){
throw Error("Syntax error, unrecognized expression: "+b);

};
jb=J.compile=function(b,c){
var d,l=[],g=[],j=ac[L][b];
if(!j){
c||(c=Na(b));
for(d=c.length;
d--;
)j=hb(c[d]),j[L]?l.push(j):g.push(j);
var e=0<l.length,n=0<g.length,p=function(b,c,d,u,j){
var q,m,y=[],t=0,s="0",x=b&&[],C=null!=j,z=Pa,r=b||n&&M.find.TAG("*",j&&c.parentNode||c),B=va+=null==z?1:Math.E;
for(C&&(Pa=c!==V&&c,db=p.el);
null!=(j=r[s]);
s++){
if(n&&j){
for(q=0;
m=g[q];
q++)if(m(j,c,d)){
u.push(j);
break
}C&&(va=B,db=
++p.el)
}e&&((j=!m&&j)&&t--,b&&x.push(j))
}t+=s;
if(e&&s!==t){
for(q=0;
m=l[q];
q++)m(x,y,c,d);
if(b){
if(0<t)for(;
s--;
)!x[s]&&!y[s]&&(y[s]=$c.call(u));
y=Oa(y)
}na.apply(u,y);
C&&!b&&0<y.length&&1<t+l.length&&J.uniqueSort(u)
}return C&&(va=B,Pa=z),x
};
d=(p.el=0,e?W(p):p);
j=ac(b,d)
}return j
};
if(V.querySelectorAll){
var cc,hd=cb,id=/'|\\/g,jd=/\=[\x20\t\r\n\f]*([^'"\]]*)[\x20\t\r\n\f]*\]/g,X=[":focus"],Ra=[":active",":focus"],Sa=U.matchesSelector||U.mozMatchesSelector||U.webkitMatchesSelector||U.oMatchesSelector||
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
cb=function(b,c,d,l,g){
if(!l&&!g&&(!X||!X.test(b))){
var j,e,n=!0,p=L;
e=c;
j=9===c.nodeType&&b;
if(1===c.nodeType&&"object"!==c.nodeName.toLowerCase()){
j=Na(b);
(n=c.getAttribute("id"))?p=n.replace(id,"\\$&"):c.setAttribute("id",p);
p="[id='"+p+"'] ";
for(e=j.length;
e--;
)j[e]=p+j[e].join("");
e=ib.test(b)&&c.parentNode||c;
j=j.join(",")
}if(j)try{
return na.apply(d,oa.call(e.querySelectorAll(j),0)),d
}catch(m){

}finally{
n||c.removeAttribute("id")
}
}return hd(b,c,d,l,g)
};
Sa&&
(ba(function(b){
cc=Sa.call(b,"div");
try{
Sa.call(b,"[test!='']:sizzle"),Ra.push("!=",nb)
}catch(c){

}
}),Ra=RegExp(Ra.join("|")),J.matchesSelector=function(b,c){
c=c.replace(jd,"='$1']");
if(!Ja(b)&&!Ra.test(c)&&(!X||!X.test(c)))try{
var d=Sa.call(b,c);
if(d||cc||b.document&&11!==b.document.nodeType)return d
}catch(l){

}return 0<J(c,null,null,[b]).length
})
}M.pseudos.nth=M.pseudos.eq;
M.filters=Yb.prototype=M.pseudos;
M.setFilters=new Yb;
J.attr=g.attr;
g.find=J;
g.expr=J.selectors;
g.expr[":"]=g.expr.pseudos;
g.unique=
J.uniqueSort;
g.text=J.getText;
g.isXMLDoc=J.isXML;
g.contains=J.contains;
var kd=/Until$/,ld=/^(?:parents|prev(?:Until|All))/,uc=/^.[^:#\[\.,]*$/,dc=g.expr.match.needsContext,md={
children:!0,contents:!0,next:!0,prev:!0
};
g.fn.extend({
find:function(b){
var c,d,l,j,e,n,p=this;
if("string"!=typeof b)return g(b).filter(function(){
c=0;
for(d=p.length;
c<d;
c++)if(g.contains(p[c],this))return!0
});
n=this.pushStack("","find",b);
c=0;
for(d=this.length;
c<d;
c++)if(l=n.length,g.find(b,this[c],n),0<c)for(j=l;
j<n.length;
j++)for(e=
0;
e<l;
e++)if(n[e]===n[j]){
n.splice(j--,1);
break
}return n
},has:function(b){
var c,d=g(b,this),l=d.length;
return this.filter(function(){
for(c=0;
c<l;
c++)if(g.contains(this,d[c]))return!0
})
},not:function(b){
return this.pushStack(l(this,b,!1),"not",b)
},filter:function(b){
return this.pushStack(l(this,b,!0),"filter",b)
},is:function(b){
return!!b&&("string"==typeof b?dc.test(b)?0<=g(b,this.context).index(this[0]):0<g.filter(b,this).length:0<this.filter(b).length)
},closest:function(b,c){
for(var d,l=0,j=this.length,
e=[],n=dc.test(b)||"string"!=typeof b?g(b,c||this.context):0;
l<j;
l++)for(d=this[l];
d&&d.ownerDocument&&d!==c&&11!==d.nodeType;
){
if(n?-1<n.index(d):g.find.matchesSelector(d,b)){
e.push(d);
break
}d=d.parentNode
}return e=1<e.length?g.unique(e):e,this.pushStack(e,"closest",b)
},index:function(b){
return b?"string"==typeof b?g.inArray(this[0],g(b)):g.inArray(b.jquery?b[0]:b,this):this[0]&&this[0].parentNode?this.prevAll().length:-1
},add:function(b,c){
var d="string"==typeof b?g(b,c):g.makeArray(b&&b.nodeType?
[b]:b),l=g.merge(this.get(),d);
return this.pushStack(r(d[0])||r(l[0])?l:g.unique(l))
},addBack:function(b){
return this.add(null==b?this.prevObject:this.prevObject.filter(b))
}
});
g.fn.andSelf=g.fn.addBack;
g.each({
parent:function(b){
return(b=b.parentNode)&&11!==b.nodeType?b:null
},parents:function(b){
return g.dir(b,"parentNode")
},parentsUntil:function(b,c,d){
return g.dir(b,"parentNode",d)
},next:function(b){
return s(b,"nextSibling")
},prev:function(b){
return s(b,"previousSibling")
},nextAll:function(b){
return g.dir(b,
"nextSibling")
},prevAll:function(b){
return g.dir(b,"previousSibling")
},nextUntil:function(b,c,d){
return g.dir(b,"nextSibling",d)
},prevUntil:function(b,c,d){
return g.dir(b,"previousSibling",d)
},siblings:function(b){
return g.sibling((b.parentNode||{

}).firstChild,b)
},children:function(b){
return g.sibling(b.firstChild)
},contents:function(b){
return g.nodeName(b,"iframe")?b.contentDocument||b.contentWindow.document:g.merge([],b.childNodes)
}
},function(b,c){
g.fn[b]=function(d,l){
var j=g.map(this,c,d);
return kd.test(b)||
(l=d),l&&"string"==typeof l&&(j=g.filter(l,j)),j=1<this.length&&!md[b]?g.unique(j):j,1<this.length&&ld.test(b)&&(j=j.reverse()),this.pushStack(j,b,Y.call(arguments).join(","))
}
});
g.extend({
filter:function(b,c,d){
return d&&(b=":not("+b+")"),1===c.length?g.find.matchesSelector(c[0],b)?[c[0]]:[]:g.find.matches(b,c)
},dir:function(b,d,l){
var j=[];
for(b=b[d];
b&&9!==b.nodeType&&(l===c||1!==b.nodeType||!g(b).is(l));
)1===b.nodeType&&j.push(b),b=b[d];
return j
},sibling:function(b,c){
for(var d=[];
b;
b=b.nextSibling)1===
b.nodeType&&b!==c&&d.push(b);
return d
}
});
var ub="abbr|article|aside|audio|bdi|canvas|data|datalist|details|figcaption|figure|footer|header|hgroup|mark|meter|nav|output|progress|section|summary|time|video",nd=/ jQuery\d+="(?:null|\d+)"/g,ob=/^\s+/,ec=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([\w:]+)[^>]*)\/>/gi,fc=/<([\w:]+)/,od=/<tbody/i,pd=/<|&#?\w+;
/,qd=/<(?:script|style|link)/i,rd=/<(?:script|object|embed|option|style)/i,pb=RegExp("<(?:"+ub+")[\\s/>]","i"),vb=/^(?:checkbox|radio)$/,
gc=/checked\s*(?:[^=]|=\s*.checked.)/i,sd=/\/(java|ecma)script/i,td=/^\s*<!(?:\[CDATA\[|\-\-)|[\]\-]{
2
}>\s*$/g,T={
option:[1,"<select multiple='multiple'>","</select>"],legend:[1,"<fieldset>","</fieldset>"],thead:[1,"<table>","</table>"],tr:[2,"<table><tbody>","</tbody></table>"],td:[3,"<table><tbody><tr>","</tr></tbody></table>"],col:[2,"<table><tbody></tbody><colgroup>","</colgroup></table>"],area:[1,"<map>","</map>"],_default:[0,"",""]
},hc=n(A),qb=hc.appendChild(A.createElement("div"));
T.optgroup=
T.option;
T.tbody=T.tfoot=T.colgroup=T.caption=T.thead;
T.th=T.td;
g.support.htmlSerialize||(T._default=[1,"X<div>","</div>"]);
g.fn.extend({
text:function(b){
return g.access(this,function(b){
return b===c?g.text(this):this.empty().append((this[0]&&this[0].ownerDocument||A).createTextNode(b))
},null,b,arguments.length)
},wrapAll:function(b){
if(g.isFunction(b))return this.each(function(c){
g(this).wrapAll(b.call(this,c))
});
if(this[0]){
var c=g(b,this[0].ownerDocument).eq(0).clone(!0);
this[0].parentNode&&c.insertBefore(this[0]);

c.map(function(){
for(var b=this;
b.firstChild&&1===b.firstChild.nodeType;
)b=b.firstChild;
return b
}).append(this)
}return this
},wrapInner:function(b){
return g.isFunction(b)?this.each(function(c){
g(this).wrapInner(b.call(this,c))
}):this.each(function(){
var c=g(this),d=c.contents();
d.length?d.wrapAll(b):c.append(b)
})
},wrap:function(b){
var c=g.isFunction(b);
return this.each(function(d){
g(this).wrapAll(c?b.call(this,d):b)
})
},unwrap:function(){
return this.parent().each(function(){
g.nodeName(this,"body")||
g(this).replaceWith(this.childNodes)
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
var b=g.clean(arguments);
return this.pushStack(g.merge(b,
this),"before",this.selector)
}
},after:function(){
if(!r(this[0]))return this.domManip(arguments,!1,function(b){
this.parentNode.insertBefore(b,this.nextSibling)
});
if(arguments.length){
var b=g.clean(arguments);
return this.pushStack(g.merge(this,b),"after",this.selector)
}
},remove:function(b,c){
for(var d,l=0;
null!=(d=this[l]);
l++)if(!b||g.filter(b,[d]).length)!c&&1===d.nodeType&&(g.cleanData(d.getElementsByTagName("*")),g.cleanData([d])),d.parentNode&&d.parentNode.removeChild(d);
return this
},empty:function(){
for(var b,
c=0;
null!=(b=this[c]);
c++)for(1===b.nodeType&&g.cleanData(b.getElementsByTagName("*"));
b.firstChild;
)b.removeChild(b.firstChild);
return this
},clone:function(b,c){
return b=null==b?!1:b,c=null==c?b:c,this.map(function(){
return g.clone(this,b,c)
})
},html:function(b){
return g.access(this,function(b){
var d=this[0]||{

},l=0,j=this.length;
if(b===c)return 1===d.nodeType?d.innerHTML.replace(nd,""):c;
if("string"==typeof b&&!qd.test(b)&&(g.support.htmlSerialize||!pb.test(b))&&(g.support.leadingWhitespace||!ob.test(b))&&
!T[(fc.exec(b)||["",""])[1].toLowerCase()]){
b=b.replace(ec,"<$1></$2>");
try{
for(;
l<j;
l++)d=this[l]||{

},1===d.nodeType&&(g.cleanData(d.getElementsByTagName("*")),d.innerHTML=b);
d=0
}catch(e){

}
}d&&this.empty().append(b)
},null,b,arguments.length)
},replaceWith:function(b){
return r(this[0])?this.length?this.pushStack(g(g.isFunction(b)?b():b),"replaceWith",b):this:g.isFunction(b)?this.each(function(c){
var d=g(this),l=d.html();
d.replaceWith(b.call(this,c,l))
}):("string"!=typeof b&&(b=g(b).detach()),this.each(function(){
var c=
this.nextSibling,d=this.parentNode;
g(this).remove();
c?g(c).before(b):g(d).append(b)
}))
},detach:function(b){
return this.remove(b,!0)
},domManip:function(b,d,l){
b=[].concat.apply([],b);
var j,e,n,p=0,m=b[0],t=[],s=this.length;
if(!g.support.checkClone&&1<s&&"string"==typeof m&&gc.test(m))return this.each(function(){
g(this).domManip(b,d,l)
});
if(g.isFunction(m))return this.each(function(j){
var e=g(this);
b[0]=m.call(this,j,d?e.html():c);
e.domManip(b,d,l)
});
if(this[0]){
j=g.buildFragment(b,this,t);
n=j.fragment;

e=n.firstChild;
1===n.childNodes.length&&(n=e);
if(e){
d=d&&g.nodeName(e,"tr");
for(j=j.cacheable||s-1;
p<s;
p++)l.call(d&&g.nodeName(this[p],"table")?this[p].getElementsByTagName("tbody")[0]||this[p].appendChild(this[p].ownerDocument.createElement("tbody")):this[p],p===j?n:g.clone(n,!0,!0))
}n=e=null;
t.length&&g.each(t,function(b,c){
c.src?g.ajax?g.ajax({
url:c.src,type:"GET",dataType:"script",async:!1,global:!1,"throws":!0
}):g.error("no ajax"):g.globalEval((c.text||c.textContent||c.innerHTML||"").replace(td,
""));
c.parentNode&&c.parentNode.removeChild(c)
})
}return this
}
});
g.buildFragment=function(b,d,l){
var j,e,n,p=b[0];
return d=d||A,d=!d.nodeType&&d[0]||d,d=d.ownerDocument||d,1===b.length&&"string"==typeof p&&512>p.length&&d===A&&"<"===p.charAt(0)&&!rd.test(p)&&(g.support.checkClone||!gc.test(p))&&(g.support.html5Clone||!pb.test(p))&&(e=!0,j=g.fragments[p],n=j!==c),j||(j=d.createDocumentFragment(),g.clean(b,d,j,l),e&&(g.fragments[p]=n&&j)),{
fragment:j,cacheable:e
}
};
g.fragments={

};
g.each({
appendTo:"append",
prependTo:"prepend",insertBefore:"before",insertAfter:"after",replaceAll:"replaceWith"
},function(b,c){
g.fn[b]=function(d){
var l,j=0,e=[];
d=g(d);
var n=d.length;
l=1===this.length&&this[0].parentNode;
if((null==l||l&&11===l.nodeType&&1===l.childNodes.length)&&1===n)return d[c](this[0]),this;
for(;
j<n;
j++)l=(0<j?this.clone(!0):this).get(),g(d[j])[c](l),e=e.concat(l);
return this.pushStack(e,b,d.selector)
}
});
g.extend({
clone:function(b,c,d){
var l,j,e,n;
g.support.html5Clone||g.isXMLDoc(b)||!pb.test("<"+b.nodeName+
">")?n=b.cloneNode(!0):(qb.innerHTML=b.outerHTML,qb.removeChild(n=qb.firstChild));
if((!g.support.noCloneEvent||!g.support.noCloneChecked)&&(1===b.nodeType||11===b.nodeType)&&!g.isXMLDoc(b)){
t(b,n);
l=x(b);
j=x(n);
for(e=0;
l[e];
++e)j[e]&&t(l[e],j[e])
}if(c&&(p(b,n),d)){
l=x(b);
j=x(n);
for(e=0;
l[e];
++e)p(l[e],j[e])
}return n
},clean:function(b,c,d,l){
var j,e,p,m,t,s,x,r=c===A&&hc,B=[];
if(!c||"undefined"==typeof c.createDocumentFragment)c=A;
for(j=0;
null!=(p=b[j]);
j++)if("number"==typeof p&&(p+=""),p){
if("string"==
typeof p)if(pd.test(p)){
r=r||n(c);
s=c.createElement("div");
r.appendChild(s);
p=p.replace(ec,"<$1></$2>");
e=(fc.exec(p)||["",""])[1].toLowerCase();
m=T[e]||T._default;
t=m[0];
for(s.innerHTML=m[1]+p+m[2];
t--;
)s=s.lastChild;
if(!g.support.tbody){
t=od.test(p);
m="table"===e&&!t?s.firstChild&&s.firstChild.childNodes:"<table>"===m[1]&&!t?s.childNodes:[];
for(e=m.length-1;
0<=e;
--e)g.nodeName(m[e],"tbody")&&!m[e].childNodes.length&&m[e].parentNode.removeChild(m[e])
}!g.support.leadingWhitespace&&ob.test(p)&&s.insertBefore(c.createTextNode(ob.exec(p)[0]),
s.firstChild);
p=s.childNodes;
s.parentNode.removeChild(s)
}else p=c.createTextNode(p);
p.nodeType?B.push(p):g.merge(B,p)
}s&&(p=s=r=null);
if(!g.support.appendChecked)for(j=0;
null!=(p=B[j]);
j++)g.nodeName(p,"input")?z(p):"undefined"!=typeof p.getElementsByTagName&&g.grep(p.getElementsByTagName("input"),z);
if(d){
b=function(b){
if(!b.type||sd.test(b.type))return l?l.push(b.parentNode?b.parentNode.removeChild(b):b):d.appendChild(b)
};
for(j=0;
null!=(p=B[j]);
j++)if(!g.nodeName(p,"script")||!b(p))d.appendChild(p),
"undefined"!=typeof p.getElementsByTagName&&(x=g.grep(g.merge([],p.getElementsByTagName("script")),b),B.splice.apply(B,[j+1,0].concat(x)),j+=x.length)
}return B
},cleanData:function(b,c){
for(var d,l,j,e,n=0,p=g.expando,m=g.cache,t=g.support.deleteExpando,s=g.event.special;
null!=(j=b[n]);
n++)if(c||g.acceptData(j))if(d=(l=j[p])&&m[l]){
if(d.events)for(e in d.events)s[e]?g.event.remove(j,e):g.removeEvent(j,e,d.handle);
m[l]&&(delete m[l],t?delete j[p]:j.removeAttribute?j.removeAttribute(p):j[p]=null,g.deletedIds.push(l))
}
}
});

var Ta,ca;
g.uaMatch=function(b){
b=b.toLowerCase();
b=/(chrome)[ \/]([\w.]+)/.exec(b)||/(webkit)[ \/]([\w.]+)/.exec(b)||/(opera)(?:.*version|)[ \/]([\w.]+)/.exec(b)||/(msie) ([\w.]+)/.exec(b)||0>b.indexOf("compatible")&&/(mozilla)(?:.*? rv:([\w.]+)|)/.exec(b)||[];
return{
browser:b[1]||"",version:b[2]||"0"
}
};
Ta=g.uaMatch(zc.userAgent);
ca={

};
Ta.browser&&(ca[Ta.browser]=!0,ca.version=Ta.version);
ca.chrome?ca.webkit=!0:ca.webkit&&(ca.safari=!0);
g.browser=ca;
g.sub=function(){
function b(c,d){
return new b.fn.init(c,
d)
}g.extend(!0,b,this);
b.superclass=this;
b.fn=b.prototype=this();
b.fn.constructor=b;
b.sub=this.sub;
b.fn.init=function(d,l){
return l&&l instanceof g&&!(l instanceof b)&&(l=b(l)),g.fn.init.call(this,d,l,c)
};
b.fn.init.prototype=b.fn;
var c=b(A);
return b
};
var O,la,ma,rb=/alpha\([^)]*\)/i,ud=/opacity=([^)]*)/,vd=/^(top|right|bottom|left)$/,wd=/^(none|table(?!-c[ea]).+)/,ic=/^margin/,vc=RegExp("^("+Da+")(.*)$","i"),xa=RegExp("^("+Da+")(?!px)[a-z%]+$","i"),xd=RegExp("^([-+])=("+Da+")","i"),Wa={

},yd={
position:"absolute",
visibility:"hidden",display:"block"
},jc={
letterSpacing:0,fontWeight:400
},ea=["Top","Right","Bottom","Left"],wb=["Webkit","O","Moz","ms"],zd=g.fn.toggle;
g.fn.extend({
css:function(b,d){
return g.access(this,function(b,d,l){
return l!==c?g.style(b,d,l):g.css(b,d)
},b,d,1<arguments.length)
},show:function(){
return H(this,!0)
},hide:function(){
return H(this)
},toggle:function(b,c){
var d="boolean"==typeof b;
return g.isFunction(b)&&g.isFunction(c)?zd.apply(this,arguments):this.each(function(){
(d?b:E(this))?g(this).show():
g(this).hide()
})
}
});
g.extend({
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
"float":g.support.cssFloat?"cssFloat":"styleFloat"
},style:function(b,d,l,j){
if(b&&!(3===b.nodeType||8===b.nodeType||!b.style)){
var e,n,p,m=g.camelCase(d),t=b.style;
d=g.cssProps[m]||(g.cssProps[m]=B(t,m));
p=g.cssHooks[d]||g.cssHooks[m];
if(l===c)return p&&"get"in p&&(e=p.get(b,
!1,j))!==c?e:t[d];
n=typeof l;
"string"===n&&(e=xd.exec(l))&&(l=(e[1]+1)*e[2]+parseFloat(g.css(b,d)),n="number");
if(!(null==l||"number"===n&&isNaN(l)))if("number"===n&&!g.cssNumber[m]&&(l+="px"),!p||!("set"in p)||(l=p.set(b,l,j))!==c)try{
t[d]=l
}catch(s){

}
}
},css:function(b,d,l,j){
var e,n,p,m=g.camelCase(d);
return d=g.cssProps[m]||(g.cssProps[m]=B(b.style,m)),p=g.cssHooks[d]||g.cssHooks[m],p&&"get"in p&&(e=p.get(b,!0,j)),e===c&&(e=O(b,d)),"normal"===e&&d in jc&&(e=jc[d]),l||j!==c?(n=parseFloat(e),l||
g.isNumeric(n)?n||0:e):e
},swap:function(b,c,d){
var l,g={

};
for(l in c)g[l]=b.style[l],b.style[l]=c[l];
d=d.call(b);
for(l in c)b.style[l]=g[l];
return d
}
});
b.getComputedStyle?O=function(c,d){
var l,j,e,n,p=b.getComputedStyle(c,null),m=c.style;
return p&&(l=p[d],""===l&&!g.contains(c.ownerDocument,c)&&(l=g.style(c,d)),xa.test(l)&&ic.test(d)&&(j=m.width,e=m.minWidth,n=m.maxWidth,m.minWidth=m.maxWidth=m.width=l,l=p.width,m.width=j,m.minWidth=e,m.maxWidth=n)),l
}:A.documentElement.currentStyle&&(O=function(b,
c){
var d,l,g=b.currentStyle&&b.currentStyle[c],j=b.style;
return null==g&&j&&j[c]&&(g=j[c]),xa.test(g)&&!vd.test(c)&&(d=j.left,l=b.runtimeStyle&&b.runtimeStyle.left,l&&(b.runtimeStyle.left=b.currentStyle.left),j.left="fontSize"===c?"1em":g,g=j.pixelLeft+"px",j.left=d,l&&(b.runtimeStyle.left=l)),""===g?"auto":g
});
g.each(["height","width"],function(b,c){
g.cssHooks[c]={
get:function(b,d,l){
if(d)return 0===b.offsetWidth&&wd.test(O(b,"display"))?g.swap(b,yd,function(){
return Z(b,c,l)
}):Z(b,c,l)
},set:function(b,
d,l){
return D(b,d,l?F(b,c,l,g.support.boxSizing&&"border-box"===g.css(b,"boxSizing")):0)
}
}
});
g.support.opacity||(g.cssHooks.opacity={
get:function(b,c){
return ud.test((c&&b.currentStyle?b.currentStyle.filter:b.style.filter)||"")?0.01*parseFloat(RegExp.$1)+"":c?"1":""
},set:function(b,c){
var d=b.style,l=b.currentStyle,j=g.isNumeric(c)?"alpha(opacity="+100*c+")":"",e=l&&l.filter||d.filter||"";
d.zoom=1;
if(!(1<=c&&""===g.trim(e.replace(rb,""))&&d.removeAttribute&&(d.removeAttribute("filter"),l&&!l.filter)))d.filter=
rb.test(e)?e.replace(rb,j):e+" "+j
}
});
g(function(){
g.support.reliableMarginRight||(g.cssHooks.marginRight={
get:function(b,c){
return g.swap(b,{
display:"inline-block"
},function(){
if(c)return O(b,"marginRight")
})
}
});
!g.support.pixelPosition&&g.fn.position&&g.each(["top","left"],function(b,c){
g.cssHooks[c]={
get:function(b,d){
if(d){
var l=O(b,c);
return xa.test(l)?g(b).position()[c]+"px":l
}
}
}
})
});
g.expr&&g.expr.filters&&(g.expr.filters.hidden=function(b){
return 0===b.offsetWidth&&0===b.offsetHeight||!g.support.reliableHiddenOffsets&&
"none"===(b.style&&b.style.display||O(b,"display"))
},g.expr.filters.visible=function(b){
return!g.expr.filters.hidden(b)
});
g.each({
margin:"",padding:"",border:"Width"
},function(b,c){
g.cssHooks[b+c]={
expand:function(d){
var l="string"==typeof d?d.split(" "):[d],g={

};
for(d=0;
4>d;
d++)g[b+ea[d]+c]=l[d]||l[d-2]||l[0];
return g
}
};
ic.test(b)||(g.cssHooks[b+c].set=D)
});
var Ad=/%20/g,wc=/\[\]$/,kc=/\r?\n/g,Bd=/^(?:color|date|datetime|datetime-local|email|hidden|month|number|password|range|search|tel|text|time|url|week)$/i,
Cd=/^(?:select|textarea)/i;
g.fn.extend({
serialize:function(){
return g.param(this.serializeArray())
},serializeArray:function(){
return this.map(function(){
return this.elements?g.makeArray(this.elements):this
}).filter(function(){
return this.name&&!this.disabled&&(this.checked||Cd.test(this.nodeName)||Bd.test(this.type))
}).map(function(b,c){
var d=g(this).val();
return null==d?null:g.isArray(d)?g.map(d,function(b){
return{
name:c.name,value:b.replace(kc,"\r\n")
}
}):{
name:c.name,value:d.replace(kc,"\r\n")
}
}).get()
}
});

g.param=function(b,d){
var l,j=[],e=function(b,c){
c=g.isFunction(c)?c():null==c?"":c;
j[j.length]=encodeURIComponent(b)+"="+encodeURIComponent(c)
};
d===c&&(d=g.ajaxSettings&&g.ajaxSettings.traditional);
if(g.isArray(b)||b.jquery&&!g.isPlainObject(b))g.each(b,function(){
e(this.name,this.value)
});
else for(l in b)I(l,b[l],d,e);
return j.join("&").replace(Ad,"+")
};
var pa,ka,Dd=/#.*$/,Ed=/^(.*?):[ \t]*([^\r\n]*)\r?$/mg,Fd=/^(?:GET|HEAD)$/,Gd=/^\/\//,lc=/\?/,Hd=/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi,
Id=/([?&])_=[^&]*/,mc=/^([\w\+\.\-]+:)(?:\/\/([^\/?#:]*)(?::(\d+)|)|)/,nc=g.fn.load,Xa={

},oc={

},pc=["*/"]+["*"];
try{
ka=yc.href
}catch(Rd){
ka=A.createElement("a"),ka.href="",ka=ka.href
}pa=mc.exec(ka.toLowerCase())||[];
g.fn.load=function(b,d,l){
if("string"!=typeof b&&nc)return nc.apply(this,arguments);
if(!this.length)return this;
var j,e,n,p=this,m=b.indexOf(" ");
return 0<=m&&(j=b.slice(m,b.length),b=b.slice(0,m)),g.isFunction(d)?(l=d,d=c):d&&"object"==typeof d&&(e="POST"),g.ajax({
url:b,type:e,dataType:"html",
data:d,complete:function(b,c){
l&&p.each(l,n||[b.responseText,c,b])
}
}).done(function(b){
n=arguments;
p.html(j?g("<div>").append(b.replace(Hd,"")).find(j):b)
}),this
};
g.each("ajaxStart ajaxStop ajaxComplete ajaxError ajaxSuccess ajaxSend".split(" "),function(b,c){
g.fn[c]=function(b){
return this.on(c,b)
}
});
g.each(["get","post"],function(b,d){
g[d]=function(b,l,j,e){
return g.isFunction(l)&&(e=e||j,j=l,l=c),g.ajax({
type:d,url:b,data:l,success:j,dataType:e
})
}
});
g.extend({
getScript:function(b,d){
return g.get(b,
c,d,"script")
},getJSON:function(b,c,d){
return g.get(b,c,d,"json")
},ajaxSetup:function(b,c){
return c?yb(b,g.ajaxSettings):(c=b,b=g.ajaxSettings),yb(b,c),b
},ajaxSettings:{
url:ka,isLocal:/^(?:about|app|app\-storage|.+\-extension|file|res|widget):$/.test(pa[1]),global:!0,type:"GET",contentType:"application/x-www-form-urlencoded;
 charset=UTF-8",processData:!0,async:!0,accepts:{
xml:"application/xml, text/xml",html:"text/html",text:"text/plain",json:"application/json, text/javascript","*":pc
},contents:{
xml:/xml/,
html:/html/,json:/json/
},responseFields:{
xml:"responseXML",text:"responseText"
},converters:{
"* text":b.String,"text html":!0,"text json":g.parseJSON,"text xml":g.parseXML
},flatOptions:{
context:!0,url:!0
}
},ajaxPrefilter:xb(Xa),ajaxTransport:xb(oc),ajax:function(b,d){
function l(b,d,n,q){
var t,u,x,y,C,Q=d;
if(2!==H){
H=2;
m&&clearTimeout(m);
p=c;
e=q||"";
G.readyState=0<b?4:0;
if(n){
y=r;
q=G;
var S,D,F,K,M=y.contents,L=y.dataTypes,N=y.responseFields;
for(D in N)D in n&&(q[N[D]]=n[D]);
for(;
"*"===L[0];
)L.shift(),
S===c&&(S=y.mimeType||q.getResponseHeader("content-type"));
if(S)for(D in M)if(M[D]&&M[D].test(S)){
L.unshift(D);
break
}if(L[0]in n)F=L[0];
else{
for(D in n){
if(!L[0]||y.converters[D+" "+L[0]]){
F=D;
break
}K||(K=D)
}F=F||K
}y=n=F?(F!==L[0]&&L.unshift(F),n[F]):void 0
}if(200<=b&&300>b||304===b)if(r.ifModified&&(C=G.getResponseHeader("Last-Modified"),C&&(g.lastModified[j]=C),C=G.getResponseHeader("Etag"),C&&(g.etag[j]=C)),304===b)Q="notmodified",t=!0;
else{
var I;
a:{
t=r;
u=y;
var O,Q=t.dataTypes.slice();
n=Q[0];
S=
{

};
D=0;
t.dataFilter&&(u=t.dataFilter(u,t.dataType));
if(Q[1])for(I in t.converters)S[I.toLowerCase()]=t.converters[I];
for(;
x=Q[++D];
)if("*"!==x){
if("*"!==n&&n!==x){
I=S[n+" "+x]||S["* "+x];
if(!I)for(O in S)if(C=O.split(" "),C[1]===x&&(I=S[n+" "+C[0]]||S["* "+C[0]])){
!0===I?I=S[O]:!0!==S[O]&&(x=C[0],Q.splice(D--,0,x));
break
}if(!0!==I)if(I&&t["throws"])u=I(u);
else try{
u=I(u)
}catch(P){
I={
state:"parsererror",error:I?P:"No conversion from "+n+" to "+x
};
break a
}
}n=x
}I={
state:"success",data:u
}
}t=I;
Q=t.state;

u=t.data;
x=t.error;
t=!x
}else if(x=Q,!Q||b)Q="error",0>b&&(b=0);
G.status=b;
G.statusText=(d||Q)+"";
t?A.resolveWith(z,[u,Q,G]):A.rejectWith(z,[G,Q,x]);
G.statusCode(J);
J=c;
s&&B.trigger("ajax"+(t?"Success":"Error"),[G,r,t?u:x]);
E.fireWith(z,[G,Q]);
s&&(B.trigger("ajaxComplete",[G,r]),--g.active||g.event.trigger("ajaxStop"))
}
}"object"==typeof b&&(d=b,b=c);
d=d||{

};
var j,e,n,p,m,t,s,x,r=g.ajaxSetup({

},d),z=r.context||r,B=z!==r&&(z.nodeType||z instanceof g)?g(z):g.event,A=g.Deferred(),E=g.Callbacks("once memory"),
J=r.statusCode||{

},D={

},F={

},H=0,K="canceled",G={
readyState:0,setRequestHeader:function(b,c){
if(!H){
var d=b.toLowerCase();
b=F[d]=F[d]||b;
D[b]=c
}return this
},getAllResponseHeaders:function(){
return 2===H?e:null
},getResponseHeader:function(b){
var d;
if(2===H){
if(!n)for(n={

};
d=Ed.exec(e);
)n[d[1].toLowerCase()]=d[2];
d=n[b.toLowerCase()]
}return d===c?null:d
},overrideMimeType:function(b){
return H||(r.mimeType=b),this
},abort:function(b){
return b=b||K,p&&p.abort(b),l(0,b),this
}
};
A.promise(G);
G.success=G.done;

G.error=G.fail;
G.complete=E.add;
G.statusCode=function(b){
if(b){
var c;
if(2>H)for(c in b)J[c]=[J[c],b[c]];
else c=b[G.status],G.always(c)
}return this
};
r.url=((b||r.url)+"").replace(Dd,"").replace(Gd,pa[1]+"//");
r.dataTypes=g.trim(r.dataType||"*").toLowerCase().split(fa);
null==r.crossDomain&&(t=mc.exec(r.url.toLowerCase())||!1,r.crossDomain=t&&t.join(":")+(t[3]?"":"http:"===t[1]?80:443)!==pa.join(":")+(pa[3]?"":"http:"===pa[1]?80:443));
r.data&&r.processData&&"string"!=typeof r.data&&(r.data=g.param(r.data,
r.traditional));
ya(Xa,r,d,G);
if(2===H)return G;
s=r.global;
r.type=r.type.toUpperCase();
r.hasContent=!Fd.test(r.type);
s&&0===g.active++&&g.event.trigger("ajaxStart");
if(!r.hasContent&&(r.data&&(r.url+=(lc.test(r.url)?"&":"?")+r.data,delete r.data),j=r.url,!1===r.cache)){
t=g.now();
var M=r.url.replace(Id,"$1_="+t);
r.url=M+(M===r.url?(lc.test(r.url)?"&":"?")+"_="+t:"")
}(r.data&&r.hasContent&&!1!==r.contentType||d.contentType)&&G.setRequestHeader("Content-Type",r.contentType);
r.ifModified&&(j=j||r.url,
g.lastModified[j]&&G.setRequestHeader("If-Modified-Since",g.lastModified[j]),g.etag[j]&&G.setRequestHeader("If-None-Match",g.etag[j]));
G.setRequestHeader("Accept",r.dataTypes[0]&&r.accepts[r.dataTypes[0]]?r.accepts[r.dataTypes[0]]+("*"!==r.dataTypes[0]?", "+pc+";
 q=0.01":""):r.accepts["*"]);
for(x in r.headers)G.setRequestHeader(x,r.headers[x]);
if(!r.beforeSend||!1!==r.beforeSend.call(z,G,r)&&2!==H){
K="abort";
for(x in{
success:1,error:1,complete:1
})G[x](r[x]);
if(p=ya(oc,r,d,G)){
G.readyState=1;
s&&B.trigger("ajaxSend",
[G,r]);
r.async&&0<r.timeout&&(m=setTimeout(function(){
G.abort("timeout")
},r.timeout));
try{
H=1,p.send(D,l)
}catch(L){
if(2>H)l(-1,L);
else throw L;

}
}else l(-1,"No Transport");
return G
}return G.abort()
},active:0,lastModified:{

},etag:{

}
});
var qc=[],Jd=/\?/,Ua=/(=)\?(?=&|$)|\?\?/,Kd=g.now();
g.ajaxSetup({
jsonp:"callback",jsonpCallback:function(){
var b=qc.pop()||g.expando+"_"+Kd++;
return this[b]=!0,b
}
});
g.ajaxPrefilter("json jsonp",function(d,l,j){
var e,n,p,m=d.data,t=d.url,s=!1!==d.jsonp,x=s&&Ua.test(t),
r=s&&!x&&"string"==typeof m&&!(d.contentType||"").indexOf("application/x-www-form-urlencoded")&&Ua.test(m);
if("jsonp"===d.dataTypes[0]||x||r)return e=d.jsonpCallback=g.isFunction(d.jsonpCallback)?d.jsonpCallback():d.jsonpCallback,n=b[e],x?d.url=t.replace(Ua,"$1"+e):r?d.data=m.replace(Ua,"$1"+e):s&&(d.url+=(Jd.test(t)?"&":"?")+d.jsonp+"="+e),d.converters["script json"]=function(){
return p||g.error(e+" was not called"),p[0]
},d.dataTypes[0]="json",b[e]=function(){
p=arguments
},j.always(function(){
b[e]=
n;
d[e]&&(d.jsonpCallback=l.jsonpCallback,qc.push(e));
p&&g.isFunction(n)&&n(p[0]);
p=n=c
}),"script"
});
g.ajaxSetup({
accepts:{
script:"text/javascript, application/javascript, application/ecmascript, application/x-ecmascript"
},contents:{
script:/javascript|ecmascript/
},converters:{
"text script":function(b){
return g.globalEval(b),b
}
}
});
g.ajaxPrefilter("script",function(b){
b.cache===c&&(b.cache=!1);
b.crossDomain&&(b.type="GET",b.global=!1)
});
g.ajaxTransport("script",function(b){
if(b.crossDomain){
var d,l=
A.head||A.getElementsByTagName("head")[0]||A.documentElement;
return{
send:function(g,j){
d=A.createElement("script");
d.async="async";
b.scriptCharset&&(d.charset=b.scriptCharset);
d.src=b.url;
d.onload=d.onreadystatechange=function(b,g){
if(g||!d.readyState||/loaded|complete/.test(d.readyState))d.onload=d.onreadystatechange=null,l&&d.parentNode&&l.removeChild(d),d=c,g||j(200,"success")
};
l.insertBefore(d,l.firstChild)
},abort:function(){
d&&d.onload(0,1)
}
}
}
});
var qa,sb=b.ActiveXObject?function(){
for(var b in qa)qa[b](0,
1)
}:!1,Ld=0;
g.ajaxSettings.xhr=b.ActiveXObject?function(){
var c;
if(!(c=!this.isLocal&&zb()))a:{
try{
c=new b.ActiveXObject("Microsoft.XMLHTTP");
break a
}catch(d){

}c=void 0
}return c
}:zb;
var tb=g.ajaxSettings.xhr();
g.extend(g.support,{
ajax:!!tb,cors:!!tb&&"withCredentials"in tb
});
g.support.ajax&&g.ajaxTransport(function(d){
if(!d.crossDomain||g.support.cors){
var l;
return{
send:function(j,e){
var n,p,m=d.xhr();
d.username?m.open(d.type,d.url,d.async,d.username,d.password):m.open(d.type,d.url,d.async);
if(d.xhrFields)for(p in d.xhrFields)m[p]=
d.xhrFields[p];
d.mimeType&&m.overrideMimeType&&m.overrideMimeType(d.mimeType);
!d.crossDomain&&!j["X-Requested-With"]&&(j["X-Requested-With"]="XMLHttpRequest");
try{
for(p in j)m.setRequestHeader(p,j[p])
}catch(t){

}m.send(d.hasContent&&d.data||null);
l=function(b,j){
var p,t,s,x,r;
try{
if(l&&(j||4===m.readyState))if(l=c,n&&(m.onreadystatechange=g.noop,sb&&delete qa[n]),j)4!==m.readyState&&m.abort();
else{
p=m.status;
s=m.getAllResponseHeaders();
x={

};
(r=m.responseXML)&&r.documentElement&&(x.xml=r);
try{
x.text=
m.responseText
}catch(z){

}try{
t=m.statusText
}catch(y){
t=""
}!p&&d.isLocal&&!d.crossDomain?p=x.text?200:404:1223===p&&(p=204)
}
}catch(B){
j||e(-1,B)
}x&&e(p,t,x,s)
};
d.async?4===m.readyState?setTimeout(l,0):(n=++Ld,sb&&(qa||(qa={

},g(b).unload(sb)),qa[n]=l),m.onreadystatechange=l):l()
},abort:function(){
l&&l(0,1)
}
}
}
});
var za,Va,Md=/^(?:toggle|show|hide)$/,Nd=RegExp("^(?:([-+])=|)("+Da+")([a-z%]*)$","i"),Od=/queueHooks$/,Aa=[function(b,c,d){
var l,j,e,n,p,m,t=this,s=b.style,x={

},r=[],z=b.nodeType&&E(b);
d.queue||
(p=g._queueHooks(b,"fx"),null==p.unqueued&&(p.unqueued=0,m=p.empty.fire,p.empty.fire=function(){
p.unqueued||m()
}),p.unqueued++,t.always(function(){
t.always(function(){
p.unqueued--;
g.queue(b,"fx").length||p.empty.fire()
})
}));
1===b.nodeType&&("height"in c||"width"in c)&&(d.overflow=[s.overflow,s.overflowX,s.overflowY],"inline"===g.css(b,"display")&&"none"===g.css(b,"float")&&(!g.support.inlineBlockNeedsLayout||"inline"===da(b.nodeName)?s.display="inline-block":s.zoom=1));
d.overflow&&(s.overflow="hidden",
g.support.shrinkWrapBlocks||t.done(function(){
s.overflow=d.overflow[0];
s.overflowX=d.overflow[1];
s.overflowY=d.overflow[2]
}));
for(l in c)j=c[l],Md.exec(j)&&(delete c[l],j!==(z?"hide":"show")&&r.push(l));
if(j=r.length){
e=g._data(b,"fxshow")||g._data(b,"fxshow",{

});
z?g(b).show():t.done(function(){
g(b).hide()
});
t.done(function(){
var c;
g.removeData(b,"fxshow",!0);
for(c in x)g.style(b,c,x[c])
});
for(l=0;
l<j;
l++)c=r[l],n=t.createTween(c,z?e[c]:0),x[c]=e[c]||g.style(b,c),c in e||(e[c]=n.start,z&&(n.end=n.start,
n.start="width"===c||"height"===c?1:0))
}
}],sa={
"*":[function(b,c){
var d,l,j=this.createTween(b,c),e=Nd.exec(c),n=j.cur(),p=+n||0,m=1,t=20;
if(e){
d=+e[2];
l=e[3]||(g.cssNumber[b]?"":"px");
if("px"!==l&&p){
p=g.css(j.elem,b,!0)||d||1;
do m=m||".5",p/=m,g.style(j.elem,b,p+l);
while(m!==(m=j.cur()/n)&&1!==m&&--t)
}j.unit=l;
j.start=p;
j.end=e[1]?p+(e[1]+1)*d:d
}return j
}]
};
g.Animation=g.extend(Bb,{
tweener:function(b,c){
g.isFunction(b)?(c=b,b=["*"]):b=b.split(" ");
for(var d,l=0,j=b.length;
l<j;
l++)d=b[l],sa[d]=sa[d]||
[],sa[d].unshift(c)
},prefilter:function(b,c){
c?Aa.unshift(b):Aa.push(b)
}
});
g.Tween=P;
P.prototype={
constructor:P,init:function(b,c,d,l,j,e){
this.elem=b;
this.prop=d;
this.easing=j||"swing";
this.options=c;
this.start=this.now=this.cur();
this.end=l;
this.unit=e||(g.cssNumber[d]?"":"px")
},cur:function(){
var b=P.propHooks[this.prop];
return b&&b.get?b.get(this):P.propHooks._default.get(this)
},run:function(b){
var c,d=P.propHooks[this.prop];
return this.options.duration?this.pos=c=g.easing[this.easing](b,this.options.duration*
b,0,1,this.options.duration):this.pos=c=b,this.now=(this.end-this.start)*c+this.start,this.options.step&&this.options.step.call(this.elem,this.now,this),d&&d.set?d.set(this):P.propHooks._default.set(this),this
}
};
P.prototype.init.prototype=P.prototype;
P.propHooks={
_default:{
get:function(b){
var c;
return null==b.elem[b.prop]||b.elem.style&&null!=b.elem.style[b.prop]?(c=g.css(b.elem,b.prop,!1,""),!c||"auto"===c?0:c):b.elem[b.prop]
},set:function(b){
g.fx.step[b.prop]?g.fx.step[b.prop](b):b.elem.style&&
(null!=b.elem.style[g.cssProps[b.prop]]||g.cssHooks[b.prop])?g.style(b.elem,b.prop,b.now+b.unit):b.elem[b.prop]=b.now
}
}
};
P.propHooks.scrollTop=P.propHooks.scrollLeft={
set:function(b){
b.elem.nodeType&&b.elem.parentNode&&(b.elem[b.prop]=b.now)
}
};
g.each(["toggle","show","hide"],function(b,c){
var d=g.fn[c];
g.fn[c]=function(l,j,e){
return null==l||"boolean"==typeof l||!b&&g.isFunction(l)&&g.isFunction(j)?d.apply(this,arguments):this.animate(Ba(c,!0),l,j,e)
}
});
g.fn.extend({
fadeTo:function(b,c,d,l){
return this.filter(E).css("opacity",
0).show().end().animate({
opacity:c
},b,d,l)
},animate:function(b,c,d,l){
var j=g.isEmptyObject(b),e=g.speed(c,d,l);
c=function(){
var c=Bb(this,g.extend({

},b),e);
j&&c.stop(!0)
};
return j||!1===e.queue?this.each(c):this.queue(e.queue,c)
},stop:function(b,d,l){
var j=function(b){
var c=b.stop;
delete b.stop;
c(l)
};
return"string"!=typeof b&&(l=d,d=b,b=c),d&&!1!==b&&this.queue(b||"fx",[]),this.each(function(){
var c=!0,d=null!=b&&b+"queueHooks",e=g.timers,n=g._data(this);
if(d)n[d]&&n[d].stop&&j(n[d]);
else for(d in n)n[d]&&
n[d].stop&&Od.test(d)&&j(n[d]);
for(d=e.length;
d--;
)e[d].elem===this&&(null==b||e[d].queue===b)&&(e[d].anim.stop(l),c=!1,e.splice(d,1));
(c||!l)&&g.dequeue(this,b)
})
}
});
g.each({
slideDown:Ba("show"),slideUp:Ba("hide"),slideToggle:Ba("toggle"),fadeIn:{
opacity:"show"
},fadeOut:{
opacity:"hide"
},fadeToggle:{
opacity:"toggle"
}
},function(b,c){
g.fn[b]=function(b,d,l){
return this.animate(c,b,d,l)
}
});
g.speed=function(b,c,d){
var l=b&&"object"==typeof b?g.extend({

},b):{
complete:d||!d&&c||g.isFunction(b)&&b,duration:b,
easing:d&&c||c&&!g.isFunction(c)&&c
};
l.duration=g.fx.off?0:"number"==typeof l.duration?l.duration:l.duration in g.fx.speeds?g.fx.speeds[l.duration]:g.fx.speeds._default;
if(null==l.queue||!0===l.queue)l.queue="fx";
return l.old=l.complete,l.complete=function(){
g.isFunction(l.old)&&l.old.call(this);
l.queue&&g.dequeue(this,l.queue)
},l
};
g.easing={
linear:function(b){
return b
},swing:function(b){
return 0.5-Math.cos(b*Math.PI)/2
}
};
g.timers=[];
g.fx=P.prototype.init;
g.fx.tick=function(){
for(var b,c=g.timers,
d=0;
d<c.length;
d++)b=c[d],!b()&&c[d]===b&&c.splice(d--,1);
c.length||g.fx.stop()
};
g.fx.timer=function(b){
b()&&g.timers.push(b)&&!Va&&(Va=setInterval(g.fx.tick,g.fx.interval))
};
g.fx.interval=13;
g.fx.stop=function(){
clearInterval(Va);
Va=null
};
g.fx.speeds={
slow:600,fast:200,_default:400
};
g.fx.step={

};
g.expr&&g.expr.filters&&(g.expr.filters.animated=function(b){
return g.grep(g.timers,function(c){
return b===c.elem
}).length
});
var rc=/^(?:body|html)$/i;
g.fn.offset=function(b){
if(arguments.length)return b===
c?this:this.each(function(c){
g.offset.setOffset(this,b,c)
});
var d,l,j,e,n,p,m,t={
top:0,left:0
},s=this[0],x=s&&s.ownerDocument;
if(x)return(l=x.body)===s?g.offset.bodyOffset(s):(d=x.documentElement,g.contains(d,s)?("undefined"!=typeof s.getBoundingClientRect&&(t=s.getBoundingClientRect()),j=Cb(x),e=d.clientTop||l.clientTop||0,n=d.clientLeft||l.clientLeft||0,p=j.pageYOffset||d.scrollTop,m=j.pageXOffset||d.scrollLeft,{
top:t.top+p-e,left:t.left+m-n
}):t)
};
g.offset={
bodyOffset:function(b){
var c=b.offsetTop,
d=b.offsetLeft;
return g.support.doesNotIncludeMarginInBodyOffset&&(c+=parseFloat(g.css(b,"marginTop"))||0,d+=parseFloat(g.css(b,"marginLeft"))||0),{
top:c,left:d
}
},setOffset:function(b,c,d){
var l=g.css(b,"position");
"static"===l&&(b.style.position="relative");
var j=g(b),e=j.offset(),n=g.css(b,"top"),p=g.css(b,"left"),m={

},t={

},s,x;
("absolute"===l||"fixed"===l)&&-1<g.inArray("auto",[n,p])?(t=j.position(),s=t.top,x=t.left):(s=parseFloat(n)||0,x=parseFloat(p)||0);
g.isFunction(c)&&(c=c.call(b,d,e));
null!=
c.top&&(m.top=c.top-e.top+s);
null!=c.left&&(m.left=c.left-e.left+x);
"using"in c?c.using.call(b,m):j.css(m)
}
};
g.fn.extend({
position:function(){
if(this[0]){
var b=this[0],c=this.offsetParent(),d=this.offset(),l=rc.test(c[0].nodeName)?{
top:0,left:0
}:c.offset();
return d.top-=parseFloat(g.css(b,"marginTop"))||0,d.left-=parseFloat(g.css(b,"marginLeft"))||0,l.top+=parseFloat(g.css(c[0],"borderTopWidth"))||0,l.left+=parseFloat(g.css(c[0],"borderLeftWidth"))||0,{
top:d.top-l.top,left:d.left-l.left
}
}
},offsetParent:function(){
return this.map(function(){
for(var b=
this.offsetParent||A.body;
b&&!rc.test(b.nodeName)&&"static"===g.css(b,"position");
)b=b.offsetParent;
return b||A.body
})
}
});
g.each({
scrollLeft:"pageXOffset",scrollTop:"pageYOffset"
},function(b,d){
var l=/Y/.test(d);
g.fn[b]=function(j){
return g.access(this,function(b,j,e){
var n=Cb(b);
if(e===c)return n?d in n?n[d]:n.document.documentElement[j]:b[j];
n?n.scrollTo(l?g(n).scrollLeft():e,l?e:g(n).scrollTop()):b[j]=e
},b,j,arguments.length,null)
}
});
g.each({
Height:"height",Width:"width"
},function(b,d){
g.each({
padding:"inner"+
b,content:d,"":"outer"+b
},function(l,j){
g.fn[j]=function(j,e){
var n=arguments.length&&(l||"boolean"!=typeof j),p=l||(!0===j||!0===e?"margin":"border");
return g.access(this,function(d,l,j){
var e;
return g.isWindow(d)?d.document.documentElement["client"+b]:9===d.nodeType?(e=d.documentElement,Math.max(d.body["scroll"+b],e["scroll"+b],d.body["offset"+b],e["offset"+b],e["client"+b])):j===c?g.css(d,l,j,p):g.style(d,l,j,p)
},d,n?j:c,n,null)
}
})
});
b.jQuery=b.$=g;
"function"==typeof define&&define.amd&&define.amd.jQuery&&
define("jquery",[],function(){
return g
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
j++)if(e=c[j].e,c[j].m.length&&"object"===typeof c[j].m)for(var r=0,s=c[j].m.length;
r<s;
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
}catch(l){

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
d.ctx||s();
if("undefined"!==typeof b&&0<=b&&1>=b){
d._volume=b;
if(d._muted)return d;

d.usingWebAudio&&(d.masterGain.gain.value=b);
for(var j=0;
j<d._howls.length;
j++)if(!d._howls[j]._webAudio)for(var e=d._howls[j]._getSoundIds(),m=0;
m<e.length;
m++){
var r=d._howls[j]._soundById(e[m]);
r&&r._node&&(r._node.volume=r._volume*b)
}return d
}return d._volume
},mute:function(b){
var d=this||c;
d.ctx||s();
d._muted=b;
d.usingWebAudio&&(d.masterGain.gain.value=b?0:d._volume);
for(var j=0;
j<d._howls.length;
j++)if(!d._howls[j]._webAudio)for(var e=d._howls[j]._getSoundIds(),m=0;
m<e.length;
m++){
var r=d._howls[j]._soundById(e[m]);

r&&r._node&&(r._node.muted=b?!0:r._muted)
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
}catch(j){
b.noAudio=!0
}else b.noAudio=!0;
try{
d=new Audio,d.muted&&(b.noAudio=!0)
}catch(e){

}b.noAudio||b._setupCodecs();
return b
},_setupCodecs:function(){
var b=this||c,d=null;
try{
d="undefined"!==typeof Audio?new Audio:null
}catch(j){
return b
}if(!d||"function"!==typeof d.canPlayType)return b;
var e=d.canPlayType("audio/mpeg;
").replace(/^no$/,""),m=b._navigator&&b._navigator.userAgent.match(/OPR\/([0-6].)/g),m=m&&33>parseInt(m[0].split("/")[1],10);
b._codecs={
mp3:!(m||!e&&!d.canPlayType("audio/mp3;
").replace(/^no$/,
"")),mpeg:!!e,opus:!!d.canPlayType('audio/ogg;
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
b._navigator.userAgent),j=!!("ontouchend"in window||b._navigator&&0<b._navigator.maxTouchPoints||b._navigator&&0<b._navigator.msMaxTouchPoints);
if(!b._mobileEnabled&&b.ctx&&(d||j)){
b._mobileEnabled=!1;
!b._mobileUnloaded&&44100!==b.ctx.sampleRate&&(b._mobileUnloaded=!0,b.unload());
b._scratchBuffer=b.ctx.createBuffer(1,1,22050);
var e=function(){
var c=b.ctx.createBufferSource();
c.buffer=b._scratchBuffer;
c.connect(b.ctx.destination);
"undefined"===typeof c.start?c.noteOn(0):c.start(0);
c.onended=function(){
c.disconnect(0);

b._mobileEnabled=!0;
b.mobileAutoEnable=!1;
document.removeEventListener("touchend",e,!0)
}
};
document.addEventListener("touchend",e,!0);
return b
}
},_autoSuspend:function(){
var b=this;
if(b.autoSuspend&&b.ctx&&"undefined"!==typeof b.ctx.suspend&&c.usingWebAudio){
for(var d=0;
d<b._howls.length;
d++)if(b._howls[d]._webAudio)for(var j=0;
j<b._howls[d]._sounds.length;
j++)if(!b._howls[d]._sounds[j]._paused)return b;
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
var p,t;
if(this._format&&this._format[d])p=this._format[d];
else{
t=this._src[d];
if("string"!==typeof t){
this._emit("loaderror",null,"Non-string found in selected audio sources - ignoring.");
continue
}(p=/^data:audio\/([^;
,]+);
/i.exec(t))||(p=/\.([^.]+)$/.exec(t.split("?",1)[0]));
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
var s=this,z=s._src;
if(j[z])s._duration=j[z].duration,r(s);
else if(/^data:[^;
]+;
base64,/.test(z)){
b=atob(z.split(",")[1]);
d=new Uint8Array(b.length);
for(p=0;
p<b.length;
++p)d[p]=b.charCodeAt(p);
m(d.buffer,s)
}else{
var B=new XMLHttpRequest;
B.open("GET",z,!0);
B.responseType="arraybuffer";
B.onload=function(){
var b=(B.status+"")[0];
"0"!==b&&"2"!==b&&"3"!==b?s._emit("loaderror",null,"Failed loading audio file with status: "+
B.status+"."):m(B.response,s)
};
B.onerror=function(){
s._webAudio&&(s._html5=!0,s._webAudio=!1,s._sounds=[],delete j[z],s.load())
};
try{
B.send()
}catch(E){
B.onerror()
}
}
}return this
}this._emit("loaderror",null,"No codec support for selected audio sources.")
}
},play:function(b,d){
var j=this,e=null;
if("number"===typeof b)e=b,b=null;
else{
if("string"===typeof b&&"loaded"===j._state&&!j._sprite[b])return null;
if("undefined"===typeof b){
b="__default";
for(var m=0,s=0;
s<j._sounds.length;
s++)j._sounds[s]._paused&&
!j._sounds[s]._ended&&(m++,e=j._sounds[s]._id);
1===m?b=null:e=null
}
}var r=e?j._soundById(e):j._inactiveSound();
if(!r)return null;
e&&!b&&(b=r._sprite||"__default");
if("loaded"!==j._state&&!j._sprite[b])return j._queue.push({
event:"play",action:function(){
j.play(j._soundById(r._id)?r._id:void 0)
}
}),r._id;
if(e&&!r._paused)return d||setTimeout(function(){
j._emit("play",r._id)
},0),r._id;
j._webAudio&&c._autoResume();
var E=Math.max(0,0<r._seek?r._seek:j._sprite[b][0]/1E3),H=Math.max(0,(j._sprite[b][0]+j._sprite[b][1])/
1E3-E),D=1E3*H/Math.abs(r._rate);
r._paused=!1;
r._ended=!1;
r._sprite=b;
r._seek=E;
r._start=j._sprite[b][0]/1E3;
r._stop=(j._sprite[b][0]+j._sprite[b][1])/1E3;
r._loop=!(!r._loop&&!j._sprite[b][2]);
var F=r._node;
if(j._webAudio)e=function(){
j._refreshBuffer(r);
F.gain.setValueAtTime(r._muted||j._muted?0:r._volume,c.ctx.currentTime);
r._playStart=c.ctx.currentTime;
"undefined"===typeof F.bufferSource.start?r._loop?F.bufferSource.noteGrainOn(0,E,86400):F.bufferSource.noteGrainOn(0,E,H):r._loop?F.bufferSource.start(0,
E,86400):F.bufferSource.start(0,E,H);
Infinity!==D&&(j._endTimers[r._id]=setTimeout(j._ended.bind(j,r),D));
d||setTimeout(function(){
j._emit("play",r._id)
},0)
},m="running"===c.state,"loaded"===j._state&&m?e():(j.once(m?"load":"resume",e,m?r._id:null),j._clearTimer(r._id));
else{
var Z=function(){
F.currentTime=E;
F.muted=r._muted||j._muted||c._muted||F.muted;
F.volume=r._volume*c.volume();
F.playbackRate=r._rate;
setTimeout(function(){
F.play();
Infinity!==D&&(j._endTimers[r._id]=setTimeout(j._ended.bind(j,
r),D));
d||j._emit("play",r._id)
},0)
},e="loaded"===j._state&&(window&&window.ejecta||!F.readyState&&c._navigator.isCocoonJS);
if(4===F.readyState||e)Z();
else{
var da=function(){
Z();
F.removeEventListener(c._canPlayEvent,da,!1)
};
F.addEventListener(c._canPlayEvent,da,!1);
j._clearTimer(r._id)
}
}return r._id
},pause:function(b,c){
var d=this;
if("loaded"!==d._state)return d._queue.push({
event:"pause",action:function(){
d.pause(b)
}
}),d;
for(var j=d._getSoundIds(b),e=0;
e<j.length;
e++){
d._clearTimer(j[e]);
var m=d._soundById(j[e]);

if(m&&!m._paused&&(m._seek=d.seek(j[e]),m._rateSeek=0,m._paused=!0,d._stopFade(j[e]),m._node))if(d._webAudio){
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
for(var j=d._getSoundIds(b),e=0;
e<j.length;
e++){
d._clearTimer(j[e]);
var m=d._soundById(j[e]);
if(m&&(m._seek=m._start||0,m._rateSeek=0,m._paused=!0,m._ended=!0,d._stopFade(j[e]),m._node))if(d._webAudio){
if(!m._node.bufferSource){
c||d._emit("stop",m._id);
break
}"undefined"===typeof m._node.bufferSource.stop?m._node.bufferSource.noteOff(0):m._node.bufferSource.stop(0);
d._cleanBuffer(m._node)
}else if(!isNaN(m._node.duration)||Infinity===m._node.duration)m._node.currentTime=m._start||0,m._node.pause();

m&&!c&&d._emit("stop",m._id)
}return d
},mute:function(b,d){
var j=this;
if("loaded"!==j._state)return j._queue.push({
event:"mute",action:function(){
j.mute(b,d)
}
}),j;
if("undefined"===typeof d)if("boolean"===typeof b)j._muted=b;
else return j._muted;
for(var e=j._getSoundIds(d),m=0;
m<e.length;
m++){
var s=j._soundById(e[m]);
s&&(s._muted=b,j._webAudio&&s._node?s._node.gain.setValueAtTime(b?0:s._volume,c.ctx.currentTime):s._node&&(s._node.muted=c._muted?!0:b),j._emit("mute",s._id))
}return j
},volume:function(){
var b=
this,d=arguments,j,e;
if(0===d.length)return b._volume;
1===d.length||2===d.length&&"undefined"===typeof d[1]?0<=b._getSoundIds().indexOf(d[0])?e=parseInt(d[0],10):j=parseFloat(d[0]):2<=d.length&&(j=parseFloat(d[0]),e=parseInt(d[1],10));
var m;
if("undefined"!==typeof j&&0<=j&&1>=j){
if("loaded"!==b._state)return b._queue.push({
event:"volume",action:function(){
b.volume.apply(b,d)
}
}),b;
"undefined"===typeof e&&(b._volume=j);
e=b._getSoundIds(e);
for(var s=0;
s<e.length;
s++)if(m=b._soundById(e[s]))m._volume=
j,d[2]||b._stopFade(e[s]),b._webAudio&&m._node&&!m._muted?m._node.gain.setValueAtTime(j,c.ctx.currentTime):m._node&&!m._muted&&(m._node.volume=j*c.volume()),b._emit("volume",m._id)
}else return(m=e?b._soundById(e):b._sounds[0])?m._volume:0;
return b
},fade:function(b,d,j,e){
var m=this,s=Math.abs(b-d),r=b>d?"out":"in",E=s/0.01,s=0<E?j/E:j;
4>s&&(E=Math.ceil(E/(4/s)),s=4);
if("loaded"!==m._state)return m._queue.push({
event:"fade",action:function(){
m.fade(b,d,j,e)
}
}),m;
m.volume(b,e);
for(var H=m._getSoundIds(e),
D=0;
D<H.length;
D++){
var F=m._soundById(H[D]);
if(F){
e||m._stopFade(H[D]);
if(m._webAudio&&!F._muted){
var Z=c.ctx.currentTime,da=Z+j/1E3;
F._volume=b;
F._node.gain.setValueAtTime(b,Z);
F._node.gain.linearRampToValueAtTime(d,da)
}var I=b;
F._interval=setInterval(function(b,c){
0<E&&(I+="in"===r?0.01:-0.01);
I=Math.max(0,I);
I=Math.min(1,I);
I=Math.round(100*I)/100;
m._webAudio?("undefined"===typeof e&&(m._volume=I),c._volume=I):m.volume(I,b,!0);
I===d&&(clearInterval(c._interval),c._interval=null,m.volume(I,b),
m._emit("fade",b))
}.bind(m,H[D],F),s)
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
for(var j=0;
j<d.length;
j++)if(b=this._soundById(d[j]))if(b._loop=c,this._webAudio&&b._node&&b._node.bufferSource&&(b._node.bufferSource.loop=c))b._node.bufferSource.loopStart=b._start||0,b._node.bufferSource.loopEnd=b._stop;
return this
},rate:function(){
var b=this,d=arguments,j,e;
0===d.length?e=b._sounds[0]._id:1===d.length?0<=b._getSoundIds().indexOf(d[0])?e=parseInt(d[0],10):j=parseFloat(d[0]):2===d.length&&(j=parseFloat(d[0]),e=parseInt(d[1],10));
var m;
if("number"===typeof j){
if("loaded"!==
b._state)return b._queue.push({
event:"rate",action:function(){
b.rate.apply(b,d)
}
}),b;
"undefined"===typeof e&&(b._rate=j);
e=b._getSoundIds(e);
for(var s=0;
s<e.length;
s++)if(m=b._soundById(e[s])){
m._rateSeek=b.seek(e[s]);
m._playStart=b._webAudio?c.ctx.currentTime:m._playStart;
m._rate=j;
b._webAudio&&m._node&&m._node.bufferSource?m._node.bufferSource.playbackRate.value=j:m._node&&(m._node.playbackRate=j);
var r=b.seek(e[s]),r=1E3*((b._sprite[m._sprite][0]+b._sprite[m._sprite][1])/1E3-r)/Math.abs(m._rate);

if(b._endTimers[e[s]]||!m._paused)b._clearTimer(e[s]),b._endTimers[e[s]]=setTimeout(b._ended.bind(b,m),r);
b._emit("rate",m._id)
}
}else return(m=b._soundById(e))?m._rate:b._rate;
return b
},seek:function(){
var b=this,d=arguments,j,e;
0===d.length?e=b._sounds[0]._id:1===d.length?0<=b._getSoundIds().indexOf(d[0])?e=parseInt(d[0],10):(e=b._sounds[0]._id,j=parseFloat(d[0])):2===d.length&&(j=parseFloat(d[0]),e=parseInt(d[1],10));
if("undefined"===typeof e)return b;
if("loaded"!==b._state)return b._queue.push({
event:"seek",
action:function(){
b.seek.apply(b,d)
}
}),b;
var m=b._soundById(e);
if(m)if("number"===typeof j&&0<=j){
var s=b.playing(e);
s&&b.pause(e,!0);
m._seek=j;
m._ended=!1;
b._clearTimer(e);
s&&b.play(e,!0);
!b._webAudio&&m._node&&(m._node.currentTime=j);
b._emit("seek",e)
}else return b._webAudio?(j=b.playing(e)?c.ctx.currentTime-m._playStart:0,m._seek+((m._rateSeek?m._rateSeek-m._seek:0)+j*Math.abs(m._rate))):m._node.currentTime;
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
},on:function(b,c,d,j){
b=this["_on"+b];
"function"===typeof c&&b.push(j?{
id:d,fn:c,once:j
}:{
id:d,fn:c
});
return this
},off:function(b,c,d){
var j=this["_on"+
b],e=0;
if(c)for(e=0;
e<j.length;
e++){
if(c===j[e].fn&&d===j[e].id){
j.splice(e,1);
break
}
}else if(b)this["_on"+b]=[];
else{
b=Object.keys(this);
for(e=0;
e<b.length;
e++)0===b[e].indexOf("_on")&&Array.isArray(this[b[e]])&&(this[b[e]]=[])
}return this
},once:function(b,c,d){
this.on(b,c,d,1);
return this
},_emit:function(b,c,d){
for(var j=this["_on"+b],e=j.length-1;
0<=e;
e--)if(!j[e].id||j[e].id===c||"load"===b)setTimeout(function(b){
b.call(this,c,d)
}.bind(this,j[e].fn),0),j[e].once&&this.off(b,j[e].fn,j[e].id);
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
var j=1E3*(b._stop-b._start)/Math.abs(b._rate);
this._endTimers[b._id]=setTimeout(this._ended.bind(this,
b),j)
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
},s=function(){
try{
"undefined"!==typeof AudioContext?c.ctx=new AudioContext:"undefined"!==typeof webkitAudioContext?c.ctx=new webkitAudioContext:c.usingWebAudio=!1
}catch(b){
c.usingWebAudio=!1
}var d=/iP(hone|od|ad)/.test(c._navigator&&c._navigator.platform),j=c._navigator&&c._navigator.appVersion.match(/OS (\d+)_(\d+)_?(\d+)?/),
j=j?parseInt(j[1],10):null;
if(d&&j&&9>j&&(d=/safari/.test(c._navigator&&c._navigator.userAgent.toLowerCase()),c._navigator&&c._navigator.standalone&&!d||c._navigator&&!c._navigator.standalone&&!d))c.usingWebAudio=!1;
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
HowlerGlobal.prototype.orientation=function(b,c,d,e,l,n){
if(!this.ctx||!this.ctx.listener)return this;
var p=this._orientation;
c="number"!==typeof c?p[1]:c;
d="number"!==typeof d?p[2]:d;
e="number"!==typeof e?p[3]:e;
l="number"!==typeof l?p[4]:l;
n="number"!==typeof n?p[5]:n;
if("number"===typeof b)this._orientation=[b,c,d,e,l,n],this.ctx.listener.setOrientation(b,c,d,e,l,n);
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
for(var l=d._getSoundIds(c),n=0;
n<l.length;
n++){
var p=d._soundById(l[n]);
if(p)if("number"===typeof b)p._stereo=b,p._pos=[b,0,0],p._node&&(p._pannerAttr.panningModel="equalpower",(!p._panner||!p._panner.pan)&&e(p,s),"spatial"===s?p._panner.setPosition(b,0,0):p._panner.pan.value=b),d._emit("stereo",p._id);
else return p._stereo
}return d
};

Howl.prototype.pos=function(b,c,d,s){
var l=this;
if(!l._webAudio)return l;
if("loaded"!==l._state)return l._queue.push({
event:"pos",action:function(){
l.pos(b,c,d,s)
}
}),l;
c="number"!==typeof c?0:c;
d="number"!==typeof d?-0.5:d;
if("undefined"===typeof s)if("number"===typeof b)l._pos=[b,c,d];
else return l._pos;
for(var n=l._getSoundIds(s),p=0;
p<n.length;
p++){
var t=l._soundById(n[p]);
if(t)if("number"===typeof b)t._pos=[b,c,d],t._node&&((!t._panner||t._panner.pan)&&e(t,"spatial"),t._panner.setPosition(b,c,
d)),l._emit("pos",t._id);
else return t._pos
}return l
};
Howl.prototype.orientation=function(b,c,d,s){
var l=this;
if(!l._webAudio)return l;
if("loaded"!==l._state)return l._queue.push({
event:"orientation",action:function(){
l.orientation(b,c,d,s)
}
}),l;
c="number"!==typeof c?l._orientation[1]:c;
d="number"!==typeof d?l._orientation[2]:d;
if("undefined"===typeof s)if("number"===typeof b)l._orientation=[b,c,d];
else return l._orientation;
for(var n=l._getSoundIds(s),p=0;
p<n.length;
p++){
var t=l._soundById(n[p]);

if(t)if("number"===typeof b)t._orientation=[b,c,d],t._node&&(t._panner||(t._pos||(t._pos=l._pos||[0,0,-0.5]),e(t,"spatial")),t._panner.setOrientation(b,c,d)),l._emit("orientation",t._id);
else return t._orientation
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
for(var s=0;
s<d.length;
s++)if(b=this._soundById(d[s])){
var l=b._pannerAttr,l={
coneInnerAngle:"undefined"!==typeof c.coneInnerAngle?c.coneInnerAngle:l.coneInnerAngle,coneOuterAngle:"undefined"!==typeof c.coneOuterAngle?c.coneOuterAngle:l.coneOuterAngle,
coneOuterGain:"undefined"!==typeof c.coneOuterGain?c.coneOuterGain:l.coneOuterGain,distanceModel:"undefined"!==typeof c.distanceModel?c.distanceModel:l.distanceModel,maxDistance:"undefined"!==typeof c.maxDistance?c.maxDistance:l.maxDistance,panningModel:"undefined"!==typeof c.panningModel?c.panningModel:l.panningModel,refDistance:"undefined"!==typeof c.refDistance?c.refDistance:l.refDistance,rolloffFactor:"undefined"!==typeof c.rolloffFactor?c.rolloffFactor:l.rolloffFactor
},n=b._panner;
n?(n.coneInnerAngle=
l.coneInnerAngle,n.coneOuterAngle=l.coneOuterAngle,n.coneOuterGain=l.coneOuterGain,n.distanceModel=l.distanceModel,n.maxDistance=l.maxDistance,n.panningModel=l.panningModel,n.refDistance=l.refDistance,n.rolloffFactor=l.rolloffFactor):(b._pos||(b._pos=this._pos||[0,0,-0.5]),e(b,"spatial"))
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
var B=ig.getVendorAttribute(r,"backingStorePixelRatio")||1;
ig.normalizeVendorAttribute(r,"getImageDataHD");
var E=b.width/B,H=b.height/B;
m.width=Math.ceil(E);
m.height=Math.ceil(H);
r.drawImage(b,0,0,E,H);
return 1===B?r.getImageData(c,d,e,j):r.getImageDataHD(c,d,e,j)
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
b.ig.setAnimation=function(e,j){
var m=c++;
d[m]=!0;
var p=function(){
d[m]&&(b.requestAnimationFrame(p,j),e())
};
b.requestAnimationFrame(p,j);
return m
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
}var n=this.prototype;
e=!0;

var p=new this;
e=!1;
for(var t in c)p[t]="function"==typeof c[t]&&"function"==typeof n[t]&&j.test(c[t])?function(b,c){
return function(){
var d=this.parent;
this.parent=n[b];
var e=c.apply(this,arguments);
this.parent=d;
return e
}
}(t,c[t]):c[t];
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
for(var m=j.getContext("2d"),r=m.getImageData(0,0,d,e),s=0;
s<e;
s++)for(var l=0;
l<d;
l++){
var n=4*(Math.floor(s/b)*this.width+Math.floor(l/b)),p=4*(s*d+l);
r.data[p]=c.data[n];
r.data[p+1]=c.data[n+1];
r.data[p+2]=c.data[n+2];
r.data[p+3]=c.data[n+3]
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
var s=ig.system.scale,l=Math.floor(e*s),n=Math.floor(j*s),p=m?-1:1,t=r?-1:1;
if(m||r)ig.system.context.save(),ig.system.context.scale(p,t);
ig.system.context.drawImage(this.data,Math.floor(d*e)%this.width*s,Math.floor(d*e/this.width)*j*s,l,n,ig.system.getDrawPos(b)*p-(m?l:0),ig.system.getDrawPos(c)*t-(r?n:0),l,n);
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
d&&(m.addEventListener("canplaythrough",function s(c){
m.removeEventListener("canplaythrough",s,!1);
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
},trace:function(b,c,j,m,r,s){
var l={
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:b,y:c
},tile:{
x:0,y:0
}
},n=Math.ceil(Math.max(Math.abs(j),Math.abs(m))/this.tilesize);
if(1<n)for(var p=j/n,t=m/n,x=0;
x<n&&(p||t)&&!(this._traceStep(l,
b,c,p,t,r,s,j,m,x),b=l.pos.x,c=l.pos.y,l.collision.x&&(j=p=0),l.collision.y&&(m=t=0),l.collision.slope);
x++);
else this._traceStep(l,b,c,j,m,r,s,j,m,0);
return l
},_traceStep:function(b,c,j,m,r,s,l,n,p,t){
b.pos.x+=m;
b.pos.y+=r;
var x=0;
if(m){
var z=0<m?s:0,B=0>m?this.tilesize:0,x=Math.max(Math.floor(j/this.tilesize),0),E=Math.min(Math.ceil((j+l)/this.tilesize),this.height);
m=Math.floor((b.pos.x+z)/this.tilesize);
var H=Math.floor((c+z)/this.tilesize);
if(0<t||m==H||0>H||H>=this.width)H=-1;
if(0<=m&&m<this.width)for(var D=
x;
D<E&&!(-1!=H&&(x=this.data[D][H],1<x&&x<=this.lastSlope&&this._checkTileDef(b,x,c,j,n,p,s,l,H,D)));
D++)if(x=this.data[D][m],1==x||x>this.lastSlope||1<x&&this._checkTileDef(b,x,c,j,n,p,s,l,m,D)){
if(1<x&&x<=this.lastSlope&&b.collision.slope)break;
b.collision.x=!0;
b.tile.x=x;
c=b.pos.x=m*this.tilesize-z+B;
n=0;
break
}
}if(r){
z=0<r?l:0;
r=0>r?this.tilesize:0;
x=Math.max(Math.floor(b.pos.x/this.tilesize),0);
B=Math.min(Math.ceil((b.pos.x+s)/this.tilesize),this.width);
D=Math.floor((b.pos.y+z)/this.tilesize);

E=Math.floor((j+z)/this.tilesize);
if(0<t||D==E||0>E||E>=this.height)E=-1;
if(0<=D&&D<this.height)for(m=x;
m<B&&!(-1!=E&&(x=this.data[E][m],1<x&&x<=this.lastSlope&&this._checkTileDef(b,x,c,j,n,p,s,l,m,E)));
m++)if(x=this.data[D][m],1==x||x>this.lastSlope||1<x&&this._checkTileDef(b,x,c,j,n,p,s,l,m,D)){
if(1<x&&x<=this.lastSlope&&b.collision.slope)break;
b.collision.y=!0;
b.tile.y=x;
b.pos.y=D*this.tilesize-z+r;
break
}
}
},_checkTileDef:function(b,c,j,m,r,s,l,n,p,t){
var x=this.tiledef[c];
if(!x)return!1;
c=(x[2]-
x[0])*this.tilesize;
var z=(x[3]-x[1])*this.tilesize,B=x[4];
l=j+r+(0>z?l:0)-(p+x[0])*this.tilesize;
n=m+s+(0<c?n:0)-(t+x[1])*this.tilesize;
if(0<c*n-z*l){
if(0>r*-z+s*c)return B;
p=Math.sqrt(c*c+z*z);
t=z/p;
p=-c/p;
var E=l*t+n*p,x=t*E,E=p*E;
if(x*x+E*E>=r*r+s*s)return B||0.5>c*(n-s)-z*(l-r);
b.pos.x=j+r-x;
b.pos.y=m+s-E;
b.collision.slope={
x:c,y:z,nx:t,ny:p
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
var j=d/this.tilesize/ig.system.scale+1,m=e/this.tilesize/ig.system.scale+1,r=b*this.chunkSize/ig.system.scale%this.tilesize,s=c*this.chunkSize/ig.system.scale%this.tilesize;
b=Math.floor(b*this.chunkSize/this.tilesize/ig.system.scale);
c=Math.floor(c*this.chunkSize/this.tilesize/ig.system.scale);
var l=ig.$new("canvas");
l.width=d;
l.height=e;
l.retinaResolutionEnabled=!1;
e=l.getContext("2d");
ig.System.scaleMode(l,e);
d=ig.system.context;

ig.system.context=e;
for(e=0;
e<j;
e++)for(var n=0;
n<m;
n++)if(e+b<this.width&&n+c<this.height){
var p=this.data[n+c][e+b];
p&&this.tiles.drawTile(e*this.tilesize-r,n*this.tilesize-s,p-1,this.tilesize)
}ig.system.context=d;
return l
},draw:function(){
this.tiles.loaded&&this.enabled&&(this.preRender?this.drawPreRendered():this.drawTiled())
},drawPreRendered:function(){
this.preRenderedChunks||this.preRenderMapToChunks();
var b=ig.system.getDrawPos(this.scroll.x),c=ig.system.getDrawPos(this.scroll.y);
if(this.repeat)var d=
this.width*this.tilesize*ig.system.scale,b=(b%d+d)%d,d=this.height*this.tilesize*ig.system.scale,c=(c%d+d)%d;
var d=Math.max(Math.floor(b/this.chunkSize),0),e=Math.max(Math.floor(c/this.chunkSize),0),j=Math.ceil((b+ig.system.realWidth)/this.chunkSize),m=Math.ceil((c+ig.system.realHeight)/this.chunkSize),r=this.preRenderedChunks[0].length,s=this.preRenderedChunks.length;
this.repeat||(j=Math.min(j,r),m=Math.min(m,s));
for(var l=0;
e<m;
e++){
for(var n=0,p=d;
p<j;
p++){
var t=this.preRenderedChunks[e%s][p%r],
x=-b+p*this.chunkSize-n,z=-c+e*this.chunkSize-l;
ig.system.context.drawImage(t,x,z);
ig.Image.drawCount++;
this.debugChunks&&(ig.system.context.strokeStyle="#f0f",ig.system.context.strokeRect(x,z,this.chunkSize,this.chunkSize));
this.repeat&&t.width<this.chunkSize&&x+t.width<ig.system.realWidth&&(n+=this.chunkSize-t.width,j++)
}this.repeat&&t.height<this.chunkSize&&z+t.height<ig.system.realHeight&&(l+=this.chunkSize-t.height,m++)
}
},drawTiled:function(){
for(var b=0,c=null,d=(this.scroll.x/this.tilesize).toInt(),
e=(this.scroll.y/this.tilesize).toInt(),j=this.scroll.x%this.tilesize,m=this.scroll.y%this.tilesize,r=-j-this.tilesize,j=ig.system.width+this.tilesize-j,s=ig.system.height+this.tilesize-m,l=-1,m=-m-this.tilesize;
m<s;
l++,m+=this.tilesize){
var n=l+e;
if(n>=this.height||0>n){
if(!this.repeat)continue;
n=(n%this.height+this.height)%this.height
}for(var p=-1,t=r;
t<j;
p++,t+=this.tilesize){
b=p+d;
if(b>=this.width||0>b){
if(!this.repeat)continue;
b=(b%this.width+this.width)%this.width
}if(b=this.data[n][b])(c=this.anims[b-
1])?c.draw(t,m):this.tiles.drawTile(t,m,b-1,this.tilesize)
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

},j=Math.floor(d.pos.y/this.cellSize),m=Math.floor((d.pos.x+d.size.x)/this.cellSize)+1,r=Math.floor((d.pos.y+d.size.y)/this.cellSize)+1,s=Math.floor(d.pos.x/this.cellSize);
s<m;
s++)for(var l=j;
l<r;
l++)if(b[s])if(b[s][l]){
for(var n=b[s][l],p=0;
p<n.length;
p++)d.touches(n[p])&&!e[n[p].id]&&(e[n[p].id]=!0,ig.Entity.checkPair(d,n[p]));
n.push(d)
}else b[s][l]=[d];
else b[s]={

},b[s][l]=[d]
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
portraitMode:!0,desktop:{
actualSize:new Vector2(window.innerWidth,window.innerHeight),actualResolution:new Vector2(960,540)
},mobile:{
actualSize:new Vector2(window.innerWidth,window.innerHeight),actualResolution:new Vector2(540,960)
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
r=this.dynamicClickableEntityDivs[d].entity_pos_y,j=this.dynamicClickableEntityDivs[d].width,e=this.dynamicClickableEntityDivs[d].height,s=Math.floor(m*this.scaleRatioMultiplier.x)+"px",r=Math.floor(r*this.scaleRatioMultiplier.y)+"px",j=Math.floor(j*this.scaleRatioMultiplier.x)+"px",c=Math.floor(e*this.scaleRatioMultiplier.y)+"px";
else var e=ig.domHandler.getElementById("#canvas"),e=ig.domHandler.getOffsets(e),s=e.left,l=e.top,m=this.dynamicClickableEntityDivs[d].entity_pos_x,r=this.dynamicClickableEntityDivs[d].entity_pos_y,
j=this.dynamicClickableEntityDivs[d].width,e=this.dynamicClickableEntityDivs[d].height,s=Math.floor(s+m*c)+"px",r=Math.floor(l+r*c)+"px",j=Math.floor(j*c)+"px",c=Math.floor(e*c)+"px";
ig.domHandler.css(b,{
"float":"left",position:"absolute",left:s,top:r,width:j,height:c,"z-index":3
})
}
},resize:function(){
this.sizeCalcs();
this.resizeLayers()
},reorient:function(){
console.log("changing orientation ...");
if(ig.ua.mobile){
var b=this.portraitMode?window.innerHeight<window.innerWidth:window.innerHeight>window.innerWidth,
c=this.domHandler.getElementById("#orientate"),d=this.domHandler.getElementById("#game");
b?(this.domHandler.show(c),this.domHandler.hide(d),console.log("portrait"+window.innerWidth+","+window.innerHeight)):(this.domHandler.show(d),this.domHandler.hide(c),console.log("landscape"+window.innerWidth+","+window.innerHeight))
}ig.ua.mobile?(this.resize(),this.resizeAds()):this.resize()
},resizeAds:function(){
for(var b in this.adsToResize){
var c=ig.domHandler.getElementById("#"+b),d=ig.domHandler.getElementById("#"+
b+"-Box"),e=(window.innerWidth-this.adsToResize[b]["box-width"])/2+"px",j=(window.innerHeight-this.adsToResize[b]["box-height"])/2+"px";
c&&ig.domHandler.css(c,{
width:window.innerWidth,height:window.innerHeight
});
d&&ig.domHandler.css(d,{
left:e,top:j
})
}
},samsungFix:function(){
ig.ua.android&&!(4.2>parseFloat(navigator.userAgent.slice(navigator.userAgent.indexOf("Android")+8,navigator.userAgent.indexOf("Android")+11)))&&(!(0>navigator.userAgent.indexOf("GT"))&&!(0<navigator.userAgent.indexOf("Chrome"))&&
!(0<navigator.userAgent.indexOf("Firefox")))&&(document.addEventListener("touchstart",function(b){
b.preventDefault();
return!1
},!1),document.addEventListener("touchmove",function(b){
b.preventDefault();
return!1
},!1),document.addEventListener("touchend",function(b){
b.preventDefault();
return!1
},!1))
},orientationInterval:null,orientationTimeout:null,orientationHandler:function(){
this.reorient();
window.scrollTo(0,1)
},orientationDelayHandler:function(){
null==this.orientationInterval&&(this.orientationInterval=
window.setInterval(this.orientationHandler.bind(this),100));
null==this.orientationTimeout&&(this.orientationTimeout=window.setTimeout(function(){
this.clearAllIntervals()
}.bind(this),2E3))
},clearAllIntervals:function(){
window.clearInterval(this.orientationInterval);
this.orientationInterval=null;
window.clearTimeout(this.orientationTimeout);
this.orientationTimeout=null
},eventListenerSetup:function(){
ig.ua.iOS?(window.addEventListener("orientationchange",this.orientationDelayHandler.bind(this)),window.addEventListener("resize",
this.orientationDelayHandler.bind(this))):(window.addEventListener("orientationchange",this.orientationHandler.bind(this)),window.addEventListener("resize",this.orientationHandler.bind(this)));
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
tagName:"WebaudioMusicPlayer",bgmPlaying:!1,isSupported:!1,muteFlag:!1,pausedTime:0,webaudio:null,useHTML5Audio:!1,audio:null,inactiveAudio:null,codecs:null,_volume:0.4,soundList:{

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
(m=b):(c=navigator.userAgent.toLowerCase(),-1!=c.indexOf("safari")&&-1>=c.indexOf("chrome")&&(m=b),c.indexOf("win64")&&(m=b));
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
if(4===c.readyState||!c.readyState&&navigator.isCocoonJS)c.readyState=4,c.currentTime=b,c.muted=this.muteFlag||c.muted,c.volume=this._volume,setTimeout(function(){
c.play()
},0);
else{
clearTimeout(this._onEndTimer);
this._onEndTimer=null;
var e=function(){
this.play();
c.removeEventListener("canplaythrough",e,!1)
}.bind(this);
c.addEventListener("canplaythrough",e,!1)
}
}
}
},stop:function(){
this.bgmPlaying=!1;
if(this.isSupported)if(this.webaudio){
if(this.webaudio.source_loop._playing&&
(this.webaudio.source_loop[this.webaudio.compatibility.stop](0),this.webaudio.source_loop._playing=!1,this.pausedTime+=this.webaudio.context.currentTime-this.webaudio.source_loop._startTime,this.pausedTime%=this.webaudio.source_loop.buffer.duration,this.webaudio.source_loop._startTime=0,"noteOn"===this.webaudio.compatibility.start))this.webaudio.source_once[this.webaudio.compatibility.stop](0)
}else if(this.audio){
var b=this.audio;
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
!1==this.muteFlag&&(this.muteFlag=!0,this.bgmPlaying&&(this.stop(),this.bgmPlaying=
!0))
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
},buttonSound:{
path:"media/audio/play/click"
},clickSound:{
path:"media/audio/play/click"
},dingSound:{
path:"media/audio/play/ding"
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
ig.game&&ig.game.resumeGame();
ig.soundHandler&&ig.soundHandler.forceUnMuteAll()
}),$(window).blur(function(){
ig.game&&ig.game.pauseGame();
ig.soundHandler&&ig.soundHandler.forceMuteAll()
})):(window.onfocus=function(){
ig.game&&ig.game.resumeGame();
ig.soundHandler&&ig.soundHandler.forceUnMuteAll()
},window.onblur=function(){
ig.game&&ig.game.pauseGame();
ig.soundHandler&&ig.soundHandler.forceMuteAll()
})
},
initPowerButtonFix:function(){
var b=this.getHiddenProp();
b&&(b=b.replace(/[H|h]idden/,"")+"visibilitychange",document.addEventListener(b,this.visChange));
window.addEventListener("pagehide",function(){
ig.game&&ig.game.pauseGame();
ig.soundHandler&&ig.soundHandler.forceMuteAll()
},!1);
window.addEventListener("pageshow",function(){
ig.game&&ig.game.resumeGame();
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
return!b?!1:document[b]
},visChange:function(){
ig.soundHandler.isHidden()?(ig.ua.mobile&&ig.game&&ig.game.pauseGame(),ig.soundHandler&&ig.soundHandler.forceMuteAll()):(ig.ua.mobile&&ig.game&&ig.game.resumeGame(),ig.soundHandler&&ig.soundHandler.forceUnMuteAll())
},saveVolume:function(){
this.sfxPlayer&&ig.game.io.storageSet("soundVolume",this.sfxPlayer.getVolume());

this.bgmPlayer&&ig.game.io.storageSet("musicVolume",this.bgmPlayer.getVolume())
},forceLoopBGM:function(){
var b;
if(!this.focusBlurMute&&this.bgmPlayer.bgmPlaying&&this.bgmPlayer){
var c=this.bgmPlayer.jukeboxPlayer;
if(c){
null!=window.mozInnerScreenX&&/firefox/.test(navigator.userAgent.toLowerCase());
b=Boolean(window.chrome);
!window.chrome&&/safari/.test(navigator.userAgent.toLowerCase());
var d=0.1;
ig.ua.mobile&&(d=0.115,ig.ua.android&&(d=0.45,b&&(d=0.3)));
c.settings.spritemap.music&&(b=c.settings.spritemap.music.end-
d,c.getCurrentTime()>=b&&(b=c.settings.spritemap.music.start,ig.ua.android?this.forcelooped||(c.play(b,!0),this.forcelooped=!0,setTimeout(function(){
ig.soundHandler.forcelooped=!1
},d)):c.setCurrentTime(b)))
}else"ImpactMusicPlayer"==this.bgmPlayer.tagName&&(null!=window.mozInnerScreenX&&/firefox/.test(navigator.userAgent.toLowerCase()),b=Boolean(window.chrome),!window.chrome&&/safari/.test(navigator.userAgent.toLowerCase()),d=0.1,ig.ua.mobile&&(d=0.115,ig.ua.android&&(d=0.45,b&&(d=0.3))),c=0,"mp3"==
ig.soundManager.format.ext&&(c=0.05),ig.music.currentTrack&&(b=ig.music.currentTrack.duration-d,ig.music.currentTrack.currentTime>=b&&(ig.ua.android?this.forcelooped||(ig.music.currentTrack.pause(),ig.music.currentTrack.currentTime=c,ig.music.currentTrack.play(),this.forcelooped=!0,setTimeout(function(){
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
for(var m=b[j],r="undefined"!=typeof m.identifier?m.identifier:"undefined"!=typeof m.pointerId?m.pointerId:1,s=(m.clientX-e.left)/c,m=(m.clientY-e.top)/d,l=0;
l<this.touches.length;
++l)this.touches[l].identifier==r&&this.touches.splice(l,1);
this.touches.push({
x:s,y:m,identifier:r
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
splashDesktop:new ig.Image("media/graphics/splash/desktop/loadingdesktop.png"),splashMobile:new ig.Image("media/graphics/splash/mobile/loadingmobile.png"),loadborder:new ig.Image("media/graphics/splash/loadingborder.png",305,15),loadImage:new ig.Image("media/graphics/splash/loadingbar.png"),loadImageSize:{
x:305,y:15
},resources:[new ig.Sound("media/audio/bgm.mp3"),new ig.Sound("media/audio/bgm.ogg"),
new ig.Sound("media/audio/branding/splash/opening.mp3"),new ig.Sound("media/audio/branding/splash/opening.ogg"),new ig.Sound("media/audio/opening/ching.mp3"),new ig.Sound("media/audio/opening/ching.ogg"),new ig.Sound("media/audio/opening/kittyopening.mp3"),new ig.Sound("media/audio/opening/kittyopening.ogg"),new ig.Sound("media/audio/opening/opening.mp3"),new ig.Sound("media/audio/opening/opening.ogg"),new ig.Sound("media/audio/play/button.mp3"),new ig.Sound("media/audio/play/button.ogg"),new ig.Sound("media/audio/play/click.mp3"),
new ig.Sound("media/audio/play/click.ogg"),new ig.Sound("media/audio/play/ding.mp3"),new ig.Sound("media/audio/play/ding.ogg"),new ig.Sound("media/audio/play/static.mp3"),new ig.Sound("media/audio/play/static.ogg"),new ig.Sound("media/audio/start.mp3"),new ig.Sound("media/audio/start.ogg"),new ig.Image("media/graphics/backgrounds/desktop/background.jpg"),new ig.Image("media/graphics/backgrounds/mobile/background.jpg"),new ig.Image("media/graphics/game/background/bg_landscape.png"),new ig.Image("media/graphics/game/background/bg_potrait.png"),
new ig.Image("media/graphics/game/border-achieve.png"),new ig.Image("media/graphics/game/border-instruction.png"),new ig.Image("media/graphics/game/border-session.png"),new ig.Image("media/graphics/game/border-setime.png"),new ig.Image("media/graphics/game/border-setvolume.png"),new ig.Image("media/graphics/game/border-white.png"),new ig.Image("media/graphics/game/btn-1.png"),new ig.Image("media/graphics/game/btn-2.png"),new ig.Image("media/graphics/game/btn-3.png"),new ig.Image("media/graphics/game/btn-back.png"),
new ig.Image("media/graphics/game/btn-next-setime.png"),new ig.Image("media/graphics/game/btn-prev-setime.png"),new ig.Image("media/graphics/game/btn-settings.png"),new ig.Image("media/graphics/game/checklist.png"),new ig.Image("media/graphics/game/more-games.png"),new ig.Image("media/graphics/game/next.png"),new ig.Image("media/graphics/game/pause.png"),new ig.Image("media/graphics/game/pose-border.png"),new ig.Image("media/graphics/game/pose-select/bridge.png"),new ig.Image("media/graphics/game/pose-select/chair.png"),
new ig.Image("media/graphics/game/pose-select/child.png"),new ig.Image("media/graphics/game/pose-select/easy.png"),new ig.Image("media/graphics/game/pose-select/mountain.png"),new ig.Image("media/graphics/game/pose-select/puppy.png"),new ig.Image("media/graphics/game/pose-select/rag-doll.png"),new ig.Image("media/graphics/game/pose-select/seated-twist-left.png"),new ig.Image("media/graphics/game/pose-select/seated-twist-right.png"),new ig.Image("media/graphics/game/pose-select/tree.png"),new ig.Image("media/graphics/game/pose-select/warrior-left.png"),
new ig.Image("media/graphics/game/pose-select/warrior-right.png"),new ig.Image("media/graphics/game/poses/bridge.png"),new ig.Image("media/graphics/game/poses/chair.png"),new ig.Image("media/graphics/game/poses/child.png"),new ig.Image("media/graphics/game/poses/easy.png"),new ig.Image("media/graphics/game/poses/mountain.png"),new ig.Image("media/graphics/game/poses/puppy.png"),new ig.Image("media/graphics/game/poses/rag-doll.png"),new ig.Image("media/graphics/game/poses/seated-twist-left.png"),new ig.Image("media/graphics/game/poses/seated-twist-right.png"),
new ig.Image("media/graphics/game/poses/tree.png"),new ig.Image("media/graphics/game/poses/warrior-left.png"),new ig.Image("media/graphics/game/poses/warrior-right.png"),new ig.Image("media/graphics/game/prev.png"),new ig.Image("media/graphics/game/time-1.png"),new ig.Image("media/graphics/game/time-2.png"),new ig.Image("media/graphics/game/volume-base.png"),new ig.Image("media/graphics/game/volume-blue.png"),new ig.Image("media/graphics/game/volume-slide.png"),new ig.Image("media/graphics/game/yoga-symbol.png"),
new ig.Image("media/graphics/generic-ad/dark/close-button.png"),new ig.Image("media/graphics/generic-ad/light/close-button.png"),new ig.Image("media/graphics/misc/invisible.png"),new ig.Image("media/graphics/opening/kitty.png"),new ig.Image("media/graphics/opening/kittytitle.png"),new ig.Image("media/graphics/opening/m_icon.png"),new ig.Image("media/graphics/opening/shield.png"),new ig.Image("media/graphics/opening/title.png"),new ig.Image("media/graphics/orientate/landscape.jpg"),new ig.Image("media/graphics/orientate/landscape.png"),
new ig.Image("media/graphics/orientate/portrait.jpg"),new ig.Image("media/graphics/orientate/scroll_down.png"),new ig.Image("media/graphics/overlays/close-button.png"),new ig.Image("media/graphics/overlays/close-button2.png"),new ig.Image("media/graphics/splash/desktop/cover.jpg"),new ig.Image("media/graphics/splash/desktop/loadingdesktop.png"),new ig.Image("media/graphics/splash/loadingbar.png"),new ig.Image("media/graphics/splash/loadingborder.png"),new ig.Image("media/graphics/splash/mobile/cover-start.jpg"),
new ig.Image("media/graphics/splash/mobile/cover.jpg"),new ig.Image("media/graphics/splash/mobile/loadingmobile.png"),new ig.Image("media/graphics/splash/tap.png"),new ig.Image("media/graphics/sprites/btn_more_games.png")],init:function(b,c){
this.parent(b,c);
ig.apiHandler.run("MJSPreroll")
},end:function(){
this.parent();
if(ig.ua.mobile){
var b=ig.domHandler.getElementById("#play");
ig.domHandler.show(b)
}ig.system.setGame(MyGame)
},setupCustomAnimation:function(){
this.customAnim=new ig.Animation(this.customAnim,
0.05,[0,1,2,3,4,5]);
this.customAnim.currentFrame=0;
ig.loadingScreen=this;
ig.loadingScreen.animationTimer=window.setInterval("ig.loadingScreen.animate()",100)
},animate:function(){
this.customAnim.currentFrame<this.customAnim.sequence.length?this.customAnim.currentFrame++:this.customAnim.currentFrame=0;
this.customAnim.gotoFrame(this.customAnim.currentFrame)
},draw:function(){
this._drawStatus+=(this.status-this._drawStatus)/5;
0!==this._drawStatus&&(ig.system.context.save(),ig.system.context.font="0pt Stark",
ig.system.context.fillText(" ",0,0),ig.system.context.font="0pt BaronNeue",ig.system.context.fillText(" ",0,0),ig.system.context.restore(),ig.system.context.fillStyle="#000000",ig.system.context.fillRect(0,0,ig.system.width,ig.system.height),ig.ua.mobile?(this.splashMobile.draw(0,0),this.loadborder.draw(ig.system.width/2-148,ig.system.height/2+250),this.loadImage.draw(ig.system.width/2-148,ig.system.height/2+250,0,0,this.loadImageSize.x*this._drawStatus,this.loadImageSize.y)):(this.splashDesktop.draw(0,
0),this.loadborder.draw(ig.system.width/2-154,ig.system.height/2+120),this.loadImage.draw(ig.system.width/2-154,ig.system.height/2+120,0,0,this.loadImageSize.x*this._drawStatus,this.loadImageSize.y)))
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

},s=0,l=!1,n=!1,p=!1;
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
s=0;
-1==b.tweens.indexOf(this)&&b.tweens.push(this);
n=!0;
l=new ig.Timer;
for(var d in c)this.initEnd(d,c,m);
for(d in m)this.initStart(d,m,b,j),this.initDelta(d,r,b,m)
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
if(!n)return!1;
if(this.delay){
if(l.delta()<this.delay)return;
this.delay=0;
l.reset()
}if(this.paused||this.complete)return!1;
var c=(l.delta()+s)/this.duration,c=1<c?1:c,d=this.easing(c);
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
s=0;
l.reset();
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
s=0;
l.reset();
-1!=this.loopNum&&this.loopNum--
}
}
};
this.pause=function(){
this.paused=!0;
l&&l.delta&&(s+=l.delta())
};
this.resume=function(){
this.paused=
!1;
l&&l.reset&&l.reset()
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

ig.module("plugins.textwrapper").defines(function(){
ig.Textwrapper=ig.Class.extend({
textFontSize:14,textFont:"Stark, Stark, Stark",textLineHeight:14,init:function(b,c){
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
var s=j+b[r],l=d.measureText(s),l=l.width;
l>c&&0<r?(m.push(j),j=b[r]):j=s
}else for(r=
0;
r<e.length;
r++)s=j+e[r]+" ",l=d.measureText(s),l=l.width,l>c&&0<r?(m.push(j),j=e[r]+" "):j=s;
m.push(j);
return m
},drawTextList:function(b,c,d){
if(b&&b.length&&!(0>=b.length)){
var e=ig.system.context;
e.font=this.textFontSize+"px "+this.textFont;
for(var j=0,m=0;
m<b.length;
m++)e.fillText(b[m],c,d+j),j+=this.textLineHeight
}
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
ig.baked=!0;

ig.module("plugins.time-counter").requires("impact.timer").defines(function(){
ig.Timer.inject({
seconds:0,minutes:0,hours:0,days:0,storedDelta:0,init:function(b){
this.parent(b)
},set:function(b){
this.parent(b);
this.countSet()
},reset:function(){
this.parent();
this.countSet()
},countSet:function(){
var b=Math.abs(Math.floor(this.delta()));
this.storedDelta=b;
this.days=Math.floor(b/86400);
this.hours=Math.floor(b/3600%24);
this.minutes=Math.floor(b/60%60);
this.seconds=b%60
},countConvert:function(b,c){
c?this.storedDelta>
b?(this.storedDelta=b,this.seconds--,0>this.seconds&&(this.seconds=59,this.minutes--,0>this.minutes&&(this.minutes=59,this.hours--,0>this.hours&&(this.hours=24,this.days--)))):this.storedDelta<b&&this.countSet():this.storedDelta<b?(this.storedDelta=b,this.seconds++,60<this.seconds&&(this.seconds=0,this.minutes++,60<this.minutes&&(this.minutes=0,this.hours++,24<this.hours&&(this.hours=0,this.days++)))):this.storedDelta>b&&this.countSet();
return{
d:this.days,h:this.hours,m:this.minutes,s:this.seconds
}
},
countup:function(){
return 0>this.delta()?{
d:0,h:0,m:0,s:0
}:this.countConvert(Math.floor(this.delta()))
},countdown:function(){
return 0<this.delta()?{
d:0,h:0,m:0,s:0
}:this.countConvert(Math.abs(Math.floor(this.delta())),!0)
},countToString:function(b){
return{
d:("0"+b.d).slice(-2),h:("0"+b.h).slice(-2),m:("0"+b.m).slice(-2),s:("0"+b.s).slice(-2)
}
},progress:function(){
return 0<this.delta()?1:(this.target+this.delta())/this.target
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

ig.module("game.entities.primary").requires("impact.entity").defines(function(){
EntityPrimary=ig.Entity.extend({
name:"primary",fnCtxDot:function(b,c,d,e,j){
j=j||2;
b.fillStyle=e||"black";
b.fillRect(c-j/2,d-j/2,j,j);
b.restore()
},textUnderline:function(b,c,d,e,j,m,r){
c=b.measureText(c).width;
e+=parseInt(m)/15;
m=parseInt(m)/15;
1>m&&(m=1);
b.beginPath();
"center"==r?(r=d-c/2,d+=c/2):"right"==r?r=d-c:(r=d,d+=c);
b.strokeStyle=j;
b.lineWidth=m;
b.moveTo(r,e);
b.lineTo(d,e);
b.stroke()
},fnDrawText:function(b,c,
d,e,j,m){
this.q=c;
this.width=d;
this.height=e;
this.textcolor=j;
this.textsize=m;
b=ig.system.context;
b.font=this.textsize;
b.textAlign="center";
b.fillStyle=this.textcolor;
b.fillText(this.q,this.width,this.height)
},totalDaysinMonth:function(){
(new Date).getMonth()
},daysInMonth:function(b,c){
return(new Date(c,b,0)).getDate()
},weekAndDay:function(){
for(var b=new Date,c=0,d=b.getTime(),e=b=b.getMonth();
e==b;
)c++,e=(new Date(d-6048E5*c)).getMonth();
return c
},getMonthString:function(){
this.month=(new Date).getMonth();

0==this.month?this.month="January":1==this.month?this.month="February":2==this.month?this.month="March":3==this.month?this.month="April":4==this.month?this.month="May":5==this.month?this.month="June":6==this.month?this.month="July":7==this.month?this.month="August":8==this.month?this.month="September":9==this.month?this.month="October":10==this.month?this.month="November":11==this.month&&(this.month="December");
return this.month
},getFullToday:function(){
this.objToday=new Date;
weekday="Sunday Monday Tuesday Wednesday Thursday Friday Saturday".split(" ");

dayOfWeek=weekday[this.objToday.getDay()];
domEnder=function(){
var b=this.objToday;
if(/1/.test(parseInt((b+"").charAt(0))))return"th";
b=parseInt((b+"").charAt(1));
return 1==b?"st":2==b?"nd":3==b?"rd":"th"
}();
dayOfMonth=this.today+(10>this.objToday.getDate())?"0"+this.objToday.getDate()+domEnder:this.objToday.getDate()+domEnder;
months="January February March April May June July August September October November December".split(" ");
curMonth=months[this.objToday.getMonth()];
curYear=this.objToday.getFullYear();

curHour=12<this.objToday.getHours()?this.objToday.getHours()-12:10>this.objToday.getHours()?"0"+this.objToday.getHours():this.objToday.getHours();
curMinute=10>this.objToday.getMinutes()?"0"+this.objToday.getMinutes():this.objToday.getMinutes();
curSeconds=10>this.objToday.getSeconds()?"0"+this.objToday.getSeconds():this.objToday.getSeconds();
curMeridiem=12<this.objToday.getHours()?"PM":"AM";
this.today=curHour+":"+curMinute+"."+curSeconds+curMeridiem+" "+dayOfWeek+" "+dayOfMonth+" of "+curMonth+", "+
curYear
},getToday:function(){
this.today=(new Date).getDay()
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button").requires("impact.entity","game.entities.primary","plugins.data.vector").defines(function(){
EntityButton=EntityPrimary.extend({
collides:ig.Entity.COLLIDES.NEVER,type:ig.Entity.TYPE.A,zIndex:6,sfx:"buttonSound",init:function(b,c,d){
this.parent(b,c,d);
!ig.global.wm&&!isNaN(d.zIndex)&&(this.zIndex=d.zIndex)
},clicked:function(){
ig.soundHandler.sfxPlayer.play(this.sfx)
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
var r=Math.floor(this.pos.y*ig.sizeHandler.scaleRatioMultiplier.y)+"px",s=Math.floor(this.size.x*ig.sizeHandler.scaleRatioMultiplier.x)+"px";
d=Math.floor(this.size.y*ig.sizeHandler.scaleRatioMultiplier.y)+"px"
}else e=ig.domHandler.getElementById("#canvas"),e=ig.domHandler.getOffsets(e),r=e.top,e=Math.floor(e.left+this.pos.x*d)+"px",r=Math.floor(r+this.pos.y*d)+"px",s=Math.floor(this.size.x*
d)+"px",d=Math.floor(this.size.y*d)+"px";
ig.domHandler.css(j,{
"float":"left",position:"absolute",left:e,top:r,width:s,height:d,"z-index":3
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
type:ig.Entity.TYPE.B,gravityFactor:0,logo:new ig.AnimationSheet("media/graphics/game/more-games.png",21,44),size:{
x:21,y:44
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

},draw:function(){
this.parent();
this.fnDrawText(ig.system.context,_STRINGS.Game.More,this.pos.x+115,this.pos.y+30,"#ffffff","20pt neo")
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

ig.module("game.entities.fade-screen").requires("impact.entity","plugins.director").defines(function(){
EntityFadeScreen=ig.Entity.extend({
size:{
x:0,y:0
},zIndex:1200,name:"fade",init:function(b,c,d){
this.parent(b,c,d);
this.alpha=0
},update:function(){
this.parent();
this.fade&&(this.alpha+=0.1,1<=this.alpha&&(this.fade=!1,this.alpha=0,ig.game.animPlay=!1,ig.game.director.loadLevel(this.levelLoad)))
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

ig.module("game.entities.settings.settings").requires("impact.game").defines(function(){
ig.Game.inject({
settings:{
zIndex:{
controller:0,background:1,border:2,poses:3,indicator:4,symbol:5,volume:6,text:3004,cube:3005,cubered:3006,fade:3500,pop:4E3,resttime:6E3,button1:3E3,count:5001,pause:6088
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

ig.module("game.entities.game-yoga.background").requires("game.entities.settings.settings","game.entities.primary").defines(function(){
EntityBackground=EntityPrimary.extend({
data:{
animSheet:["media/graphics/game/background/bg_potrait.png","media/graphics/game/background/bg_landscape.png"],size:[{
x:540,y:960
},{
x:960,y:540
}],offset:[{
x:0,y:0
},{
x:0,y:0
}],sprite:[{
x:540,y:960
},{
x:960,y:540
}],anims:[[[0]],[[0]]]
},init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||(this.zIndex=ig.game.settings.zIndex.background);

this.size=this.data.size[d.bg];
this.offset=this.data.offset[d.bg];
this.sprite=this.data.sprite[d.bg];
this.animSheet=new ig.AnimationSheet(this.data.animSheet[d.bg],this.sprite.x,this.sprite.y);
this.addAnim("idle",1,this.data.anims[d.bg][0]);
this.currentAnim.pivot.x=this.size.x/2
},draw:function(){
this.parent();
ig.ua.mobile?2==ig.game.currentAct?(this.fnDrawText(ig.system.context,_STRINGS.Game.Select,this.pos.x/2+265,this.pos.y+130,"#ffffff","32pt Stark"),this.textUnderline(ig.system.context,_STRINGS.Game.Select,
this.pos.x/2+265,this.pos.y+140,"#ffffff","40pt Stark","center"),this.fnDrawText(ig.system.context,".",this.pos.x/2+120,this.pos.y+120,"#ffffff","44pt Stark"),this.fnDrawText(ig.system.context,".",this.pos.x/2+410,this.pos.y+120,"#ffffff","44pt Stark")):5==ig.game.currentAct?(this.fnDrawText(ig.system.context,_STRINGS.Game.Settings,this.pos.x/2+265,this.pos.y+130,"#ffffff","36pt Stark"),this.textUnderline(ig.system.context,_STRINGS.Game.Settings,this.pos.x/2+265,this.pos.y+160,"#ffffff","40pt Stark",
"center"),this.fnDrawText(ig.system.context,".",this.pos.x/2+160,this.pos.y+120,"#ffffff","44pt Stark"),this.fnDrawText(ig.system.context,".",this.pos.x/2+370,this.pos.y+120,"#ffffff","44pt Stark")):6==ig.game.currentAct&&(this.fnDrawText(ig.system.context,_STRINGS.Game.Achievement,this.pos.x/2+265,this.pos.y+160,"#ffffff","34pt Stark"),this.fnDrawText(ig.system.context,_STRINGS.Game.Today,this.pos.x/2+265,this.pos.y+220,"#ffffff","34pt Stark"),this.textUnderline(ig.system.context,_STRINGS.Game.Achievement,
this.pos.x/2+265,this.pos.y+240,"#ffffff","40pt Stark","center"),this.fnDrawText(ig.system.context,".",this.pos.x/2+80,this.pos.y+200,"#ffffff","44pt Stark"),this.fnDrawText(ig.system.context,".",this.pos.x/2+450,this.pos.y+200,"#ffffff","44pt Stark")):2==ig.game.currentAct?(this.fnDrawText(ig.system.context,_STRINGS.Game.Select,this.pos.x/2+485,this.pos.y+50,"#ffffff","32pt Stark"),this.textUnderline(ig.system.context,_STRINGS.Game.Select,this.pos.x/2+485,this.pos.y+60,"#ffffff","40pt Stark","center"),
this.fnDrawText(ig.system.context,".",this.pos.x/2+340,this.pos.y+40,"#ffffff","44pt Stark"),this.fnDrawText(ig.system.context,".",this.pos.x/2+630,this.pos.y+40,"#ffffff","44pt Stark")):5==ig.game.currentAct?(this.fnDrawText(ig.system.context,_STRINGS.Game.Settings,this.pos.x/2+475,this.pos.y+70,"#ffffff","36pt Stark"),this.textUnderline(ig.system.context,_STRINGS.Game.Settings,this.pos.x/2+475,this.pos.y+90,"#ffffff","40pt Stark","center"),this.fnDrawText(ig.system.context,".",this.pos.x/2+375,
this.pos.y+60,"#ffffff","44pt Stark"),this.fnDrawText(ig.system.context,".",this.pos.x/2+575,this.pos.y+60,"#ffffff","44pt Stark")):6==ig.game.currentAct&&(this.fnDrawText(ig.system.context,_STRINGS.Game.Achievement,this.pos.x/2+475,this.pos.y+60,"#ffffff","34pt Stark"),this.fnDrawText(ig.system.context,_STRINGS.Game.Today,this.pos.x/2+475,this.pos.y+120,"#ffffff","34pt Stark"),this.textUnderline(ig.system.context,_STRINGS.Game.Achievement,this.pos.x/2+475,this.pos.y+140,"#ffffff","40pt Stark","center"),
this.fnDrawText(ig.system.context,".",this.pos.x/2+290,this.pos.y+90,"#ffffff","44pt Stark"),this.fnDrawText(ig.system.context,".",this.pos.x/2+660,this.pos.y+90,"#ffffff","44pt Stark"))
}
})
});
ig.baked=!0;

ig.module("game.entities.game-yoga.yoga-symbol").requires("game.entities.settings.settings","game.entities.primary").defines(function(){
EntityYogaSymbol=EntityPrimary.extend({
size:{
x:410,y:470
},scale:{
x:0,y:0
},animSheet:new ig.AnimationSheet("media/graphics/game/yoga-symbol.png",410,470),init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||(this.zIndex=ig.game.settings.zIndex.symbol);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle
},update:function(){
this.parent();
this.setScale(this.scale.x,
this.scale.y);
ig.ua.mobile?(this.scale.x=1,this.scale.y=1):(this.scale.x=0.6,this.scale.y=0.6)
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.game-yoga.yoga-text").requires("game.entities.settings.settings","game.entities.primary").defines(function(){
EntityYogatext=EntityPrimary.extend({
size:{
x:100,y:300
},init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||(this.zIndex=ig.game.settings.zIndex.symbol)
},update:function(){
this.parent()
},draw:function(){
this.parent();
ig.ua.mobile?this.fnDrawText(ig.system.context,_STRINGS.Game.Ez,this.pos.x/2+245,this.pos.y+450,"#ffffff","54pt BaronNeue"):this.fnDrawText(ig.system.context,
_STRINGS.Game.Ez,this.pos.x/2+300,this.pos.y+268,"#ffffff","34pt BaronNeue")
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-achievement").requires("game.entities.buttons.button","game.entities.settings.settings").defines(function(){
EntityButtonAchievement=EntityButton.extend({
size:{
x:301,y:54
},offset:{
x:0,y:0
},type:ig.Entity.TYPE.B,name:"btn-achievement",cli:!1,sfxButton:"buttonSound",animSheet:new ig.AnimationSheet("media/graphics/game/btn-3.png",301,54),init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||(this.zIndex=ig.game.settings.zIndex.button1);
this.addAnim("idle",1,[0]);

this.addAnim("press",1,[1])
},ready:function(){

},update:function(){
this.parent()
},endUp:function(){

},clicked:function(){
this.cli=!0;
this.currentAnim=this.anims.press;
ig.soundHandler.sfxPlayer.play(this.sfxButton)
},released:function(){
this.cli=!1;
this.currentAnim=this.anims.idle;
ig.game.director.loadLevel(6)
},draw:function(){
this.parent();
!1==this.cli?this.fnDrawText(ig.system.context,_STRINGS.Game.Achievement,this.pos.x+150,this.pos.y+36,"#ffffff","22pt Stark"):this.fnDrawText(ig.system.context,_STRINGS.Game.Achievement,
this.pos.x+150,this.pos.y+38,"#ffffff","22pt Stark")
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-daily").requires("game.entities.buttons.button","game.entities.settings.settings").defines(function(){
EntityButtonDaily=EntityButton.extend({
size:{
x:196,y:54
},offset:{
x:0,y:0
},type:ig.Entity.TYPE.B,name:"btn-daily",cli:!1,sfxButton:"buttonSound",animSheet:new ig.AnimationSheet("media/graphics/game/btn-1.png",196,54),init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||(this.zIndex=ig.game.settings.zIndex.button1);
this.addAnim("idle",1,[0]);
this.addAnim("press",
1,[1])
},ready:function(){

},update:function(){
this.parent()
},endUp:function(){

},clicked:function(){
this.cli=!0;
this.currentAnim=this.anims.press;
ig.soundHandler.sfxPlayer.play(this.sfxButton)
},released:function(){
this.cli=!1;
this.currentAnim=this.anims.idle;
ig.game.director.loadLevel(2)
},draw:function(){
this.parent();
!1==this.cli?this.fnDrawText(ig.system.context,_STRINGS.Game.Daily,this.pos.x+100,this.pos.y+36,"#ffffff","22pt Stark"):this.fnDrawText(ig.system.context,_STRINGS.Game.Daily,this.pos.x+
100,this.pos.y+38,"#ffffff","22pt Stark")
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-settings").requires("game.entities.buttons.button","game.entities.settings.settings").defines(function(){
EntityButtonSettings=EntityButton.extend({
size:{
x:43,y:47
},offset:{
x:0,y:0
},type:ig.Entity.TYPE.B,name:"btn-settings",cli:!1,sfxButton:"buttonSound",animSheet:new ig.AnimationSheet("media/graphics/game/btn-settings.png",43,47),init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||(this.zIndex=ig.game.settings.zIndex.button1);
this.addAnim("idle",1,[0]);
this.addAnim("press",
1,[1])
},ready:function(){

},update:function(){
this.parent()
},endUp:function(){

},clicked:function(){
this.cli=!0;
this.currentAnim=this.anims.press;
ig.soundHandler.sfxPlayer.play(this.sfxButton)
},released:function(){
this.cli=!1;
this.currentAnim=this.anims.idle;
ig.game.director.loadLevel(4)
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-poses").requires("game.entities.buttons.button","game.entities.settings.settings").defines(function(){
EntityButtonPoses=EntityButton.extend({
size:{
x:196,y:54
},offset:{
x:0,y:0
},type:ig.Entity.TYPE.B,name:"btn-poses",cli:!1,sfxButton:"buttonSound",animSheet:new ig.AnimationSheet("media/graphics/game/btn-1.png",196,54),init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||(this.zIndex=ig.game.settings.zIndex.button1);
this.addAnim("idle",1,[0]);
this.addAnim("press",
1,[1])
},ready:function(){

},update:function(){
this.parent()
},endUp:function(){

},clicked:function(){
this.cli=!0;
this.currentAnim=this.anims.press;
ig.soundHandler.sfxPlayer.play(this.sfxButton)
},released:function(){
this.cli=!1;
this.currentAnim=this.anims.idle;
ig.game.director.loadLevel(3)
},draw:function(){
this.parent();
!1==this.cli?this.fnDrawText(ig.system.context,_STRINGS.Game.Poses,this.pos.x+100,this.pos.y+36,"#ffffff","22pt Stark"):this.fnDrawText(ig.system.context,_STRINGS.Game.Poses,this.pos.x+
100,this.pos.y+38,"#ffffff","22pt Stark")
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-back").requires("game.entities.buttons.button","game.entities.settings.settings").defines(function(){
EntityButtonBack=EntityButton.extend({
size:{
x:56,y:49
},offset:{
x:0,y:0
},type:ig.Entity.TYPE.B,name:"btn-back",cli:!1,sfxButton:"buttonSound",animSheet:new ig.AnimationSheet("media/graphics/game/btn-back.png",56,49),init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||(this.zIndex=ig.game.settings.zIndex.button1);
this.addAnim("idle",1,[0]);
this.addAnim("press",
1,[1])
},ready:function(){

},update:function(){
this.parent()
},endUp:function(){

},clicked:function(){
this.cli=!0;
this.currentAnim=this.anims.press;
ig.soundHandler.sfxPlayer.play(this.sfxButton)
},released:function(){
this.cli=!1;
this.currentAnim=this.anims.idle;
5==ig.game.currentAct||1==ig.game.currentAct||2==ig.game.currentAct||6==ig.game.currentAct?this.previouslevel=1:3==ig.game.currentAct&&(this.previouslevel=3);
ig.game.director.loadLevel(this.previouslevel)
},draw:function(){
this.parent()
}
})
});

ig.baked=!0;

ig.module("game.entities.game-yoga.menu-controller").requires("game.entities.settings.settings","game.entities.primary","game.entities.settings.controller","game.entities.game-yoga.background","game.entities.game-yoga.yoga-symbol","game.entities.game-yoga.yoga-text","game.entities.buttons.button-achievement","game.entities.buttons.button-daily","game.entities.buttons.button-settings","game.entities.buttons.button-poses","game.entities.buttons.button-back","game.entities.buttons.button-more-games").defines(function(){
EntityMenuController=EntityController.extend({
name:"menu-pose",
init:function(b,c,d){
this.parent(b,c,d);
this.act=4;
ig.game.currentAct=4;
ig.global.wm||(this.zIndex=ig.game.settings.zIndex.controller);
ig.ua.mobile?(this.bg=ig.game.spawnEntity(EntityBackground,0,0,{
bg:0
}),this.symbol=ig.game.spawnEntity(EntityYogaSymbol,ig.system.width/4-70,ig.system.height/6),this.textyog=ig.game.spawnEntity(EntityYogatext,ig.system.width/4-70,ig.system.height/6),this.btndaily=ig.game.spawnEntity(EntityButtonDaily,ig.system.width/4+40,ig.system.height/2+190),this.btnpos=ig.game.spawnEntity(EntityButtonPoses,
ig.system.width/4+40,ig.system.height/2+260),this.btnachieve=ig.game.spawnEntity(EntityButtonAchievement,ig.system.width/4-14,ig.system.height/2+330),this.btnsettings=ig.game.spawnEntity(EntityButtonSettings,ig.system.width/ig.system.width+15,ig.system.height-60),this.btnmoregames=ig.game.spawnEntity(EntityButtonMoreGames,ig.system.width-45,ig.system.height-60)):(this.bg=ig.game.spawnEntity(EntityBackground,0,0,{
bg:1
}),this.symbol=ig.game.spawnEntity(EntityYogaSymbol,ig.system.width/4+30,ig.system.height/
20-100),this.textyog=ig.game.spawnEntity(EntityYogatext,ig.system.width/4+110,ig.system.height/20-4),this.btndaily=ig.game.spawnEntity(EntityButtonDaily,ig.system.width/4+140,ig.system.height/2+60),this.btnpos=ig.game.spawnEntity(EntityButtonPoses,ig.system.width/4+140,ig.system.height/2+130),this.btnachieve=ig.game.spawnEntity(EntityButtonAchievement,ig.system.width/4+90,ig.system.height/2+200),this.btnsettings=ig.game.spawnEntity(EntityButtonSettings,ig.system.width/ig.system.width+10,ig.system.height-
50),this.btnmoregames=ig.game.spawnEntity(EntityButtonMoreGames,ig.system.width-45,ig.system.height-52));
ig.game.sortEntitiesDeferred()
},ready:function(){
this.today=(new Date).getDay();
ig.game.nowday=this.today;
ig.game.storage.set("now-day",ig.game.nowday);
this.checkResetAchieve();
ig.game.posenum=1;
ig.game.storage.set("yoga-posenum",ig.game.posenum)
},update:function(){
this.parent()
},checkResetAchieve:function(){
ig.game.lastday!==ig.game.nowday&&0==ig.game.wes?(ig.game.lastday=ig.game.nowday,ig.game.storage.set("last-day",
ig.game.lastday),ig.game.sessionrec=[0,0,0,0,0,0,0,0,0,0,0,0],ig.game.dailyrec=[!1,!1,!1,!1,!1,!1,!1,!1,!1,!1,!1,!1],ig.game.wes+=1):(ig.game.lastday=ig.game.nowday,ig.game.storage.set("last-day",ig.game.lastday),ig.game.wes=0)
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.levels.menu-desktop").requires("impact.image","game.entities.game-yoga.menu-controller","game.entities.pointer").defines(function(){
LevelMenuDesktop={
entities:[{
type:"EntityMenuController",x:0,y:0
},{
type:"EntityPointer",x:268,y:56
},{
type:"EntityFadeScreen",x:684,y:160
}],layer:[]
}
});
ig.baked=!0;

ig.module("game.levels.menu-mobile").requires("impact.image","game.entities.game-yoga.menu-controller","game.entities.pointer").defines(function(){
LevelMenuMobile={
entities:[{
type:"EntityMenuController",x:0,y:0
},{
type:"EntityPointer",x:268,y:56
}],layer:[]
}
});
ig.baked=!0;

ig.module("game.entities.settings.screenfade").requires("game.entities.settings.settings","game.entities.primary").defines(function(){
EntityScreenFade=EntityPrimary.extend({
size:{
x:960,y:540
},name:"screenfade",alphaFade:0,type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/game/background/bg_landscape.png",960,540),init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||(this.zIndex=ig.game.settings.zIndex.fade,ig.game.sortEntitiesDeferred());
this.addAnim("idle",1,[0]);
this.currentAnim=
this.anims.idle;
this.anims.idle.alpha=0;
this.currentAnim.pivot.x=this.size.x/2;
this.fadescreenAnim()
},update:function(){
this.parent()
},fadescreenAnim:function(){
this.tween({
currentAnim:{
alpha:1
}
},0.3,{
easing:ig.Tween.Easing.Sinusoidal.EaseIn
}).start()
},fadeoutAnim:function(){
this.tween({
currentAnim:{
alpha:0
}
},0.3,{
easing:ig.Tween.Easing.Sinusoidal.EaseIn
}).start()
}
})
});
ig.baked=!0;

ig.module("game.entities.settings.screenfademobile").requires("game.entities.settings.settings","game.entities.primary").defines(function(){
EntityScreenFademobile=EntityPrimary.extend({
size:{
x:960,y:540
},name:"screenfade-mobile",alphaFade:0,type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/game/background/bg_potrait.png",540,960),init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||(this.zIndex=ig.game.settings.zIndex.fade,ig.game.sortEntitiesDeferred());
this.addAnim("idle",1,
[0]);
this.currentAnim=this.anims.idle;
this.anims.idle.alpha=0;
this.currentAnim.pivot.x=this.size.x/2;
this.fadescreenAnim()
},update:function(){
this.parent()
},fadescreenAnim:function(){
this.tween({
currentAnim:{
alpha:1
}
},0.3,{
easing:ig.Tween.Easing.Sinusoidal.EaseIn
}).start()
},fadeoutAnim:function(){
this.tween({
currentAnim:{
alpha:0
}
},0.3,{
easing:ig.Tween.Easing.Sinusoidal.EaseIn
}).start()
}
})
});
ig.baked=!0;

ig.module("game.entities.game-yoga.poses-yoga").requires("game.entities.settings.settings","game.entities.primary").defines(function(){
EntityPosesYoga=EntityPrimary.extend({
scale:{
x:0,y:0
},data:{
animSheet:"media/graphics/game/poses/easy.png media/graphics/game/poses/seated-twist-left.png media/graphics/game/poses/seated-twist-right.png media/graphics/game/poses/bridge.png media/graphics/game/poses/child.png media/graphics/game/poses/puppy.png media/graphics/game/poses/mountain.png media/graphics/game/poses/tree.png media/graphics/game/poses/chair.png media/graphics/game/poses/rag-doll.png media/graphics/game/poses/warrior-left.png media/graphics/game/poses/warrior-right.png".split(" "),
size:[{
x:338,y:337
},{
x:338,y:337
},{
x:338,y:337
},{
x:338,y:337
},{
x:338,y:337
},{
x:338,y:337
},{
x:338,y:337
},{
x:338,y:337
},{
x:338,y:337
},{
x:338,y:337
},{
x:338,y:337
},{
x:338,y:337
}],offset:[{
x:0,y:0
},{
x:0,y:0
},{
x:0,y:0
},{
x:0,y:0
},{
x:0,y:0
},{
x:0,y:0
},{
x:0,y:0
},{
x:0,y:0
},{
x:0,y:0
},{
x:0,y:0
},{
x:0,y:0
},{
x:0,y:0
}],sprite:[{
x:338,y:337
},{
x:338,y:337
},{
x:338,y:337
},{
x:338,y:337
},{
x:338,y:337
},{
x:338,y:337
},{
x:338,y:337
},{
x:338,y:337
},{
x:338,y:337
},{
x:338,y:337
},{
x:338,y:337
},{
x:338,y:337
}],anims:[[[0]],[[0]],[[0]],
[[0]],[[0]],[[0]],[[0]],[[0]],[[0]],[[0]],[[0]],[[0]]]
},init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||(this.zIndex=ig.game.settings.zIndex.poses);
this.size=this.data.size[d.pose];
this.offset=this.data.offset[d.pose];
this.sprite=this.data.sprite[d.pose];
this.animSheet=new ig.AnimationSheet(this.data.animSheet[d.pose],this.sprite.x,this.sprite.y);
this.addAnim("idle",1,this.data.anims[d.pose][0]);
this.currentAnim.pivot.x=this.size.x/2;
ig.game.sortEntitiesDeferred()
},update:function(){
this.parent();

this.setScale(this.scale.x,this.scale.y);
ig.ua.mobile||3==ig.game.currentAct?(this.scale.x=1,this.scale.y=1):(this.scale.x=0.7,this.scale.y=0.7)
},drawText:function(b,c,d){
this.sprite==this.data.sprite[0]&&this.fnDrawText(ig.system.context,_STRINGS.Poses.Easy,this.pos.x+b,this.pos.y-c,"#ffffff",d);
this.sprite==this.data.sprite[1]&&this.fnDrawText(ig.system.context,_STRINGS.Poses.TwistL,this.pos.x+b,this.pos.y-c,"#ffffff",d);
this.sprite==this.data.sprite[2]&&this.fnDrawText(ig.system.context,_STRINGS.Poses.TwistR,
this.pos.x+b,this.pos.y-c,"#ffffff",d);
this.sprite==this.data.sprite[3]&&this.fnDrawText(ig.system.context,_STRINGS.Poses.Bridge,this.pos.x+b,this.pos.y-c,"#ffffff",d);
this.sprite==this.data.sprite[4]&&this.fnDrawText(ig.system.context,_STRINGS.Poses.Child,this.pos.x+b,this.pos.y-c,"#ffffff",d);
this.sprite==this.data.sprite[5]&&this.fnDrawText(ig.system.context,_STRINGS.Poses.Puppy,this.pos.x+b,this.pos.y-c,"#ffffff",d);
this.sprite==this.data.sprite[6]&&this.fnDrawText(ig.system.context,_STRINGS.Poses.Mountain,
this.pos.x+b,this.pos.y-c,"#ffffff",d);
this.sprite==this.data.sprite[7]&&this.fnDrawText(ig.system.context,_STRINGS.Poses.Tree,this.pos.x+b,this.pos.y-c,"#ffffff",d);
this.sprite==this.data.sprite[8]&&this.fnDrawText(ig.system.context,_STRINGS.Poses.Chair,this.pos.x+b,this.pos.y-c,"#ffffff",d);
this.sprite==this.data.sprite[9]&&this.fnDrawText(ig.system.context,_STRINGS.Poses.Rag,this.pos.x+b,this.pos.y-c,"#ffffff",d);
this.sprite==this.data.sprite[10]&&this.fnDrawText(ig.system.context,_STRINGS.Poses.WarriorL,
this.pos.x+b,this.pos.y-c,"#ffffff",d);
this.sprite==this.data.sprite[11]&&this.fnDrawText(ig.system.context,_STRINGS.Poses.WarriorR,this.pos.x+b,this.pos.y-c,"#ffffff",d)
},draw:function(){
this.parent();
ig.ua.mobile||3==ig.game.currentAct?this.drawText(165,30,"30pt Stark"):this.drawText(120,25,"24pt Stark")
}
})
});
ig.baked=!0;

ig.module("game.entities.game-yoga.yoga-timer").requires("game.entities.settings.settings","game.entities.primary").defines(function(){
EntityYogaTimer=EntityPrimary.extend({
size:{
x:100,y:119
},name:"yoga-timer",border:new ig.Image("media/graphics/game/time-1.png"),secTimer:null,paused:!1,killed:!1,loop:!1,loopstart:!1,moved:!1,scale:{
x:0.5,y:0.5
},sfxDing:"dingSound",init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||(this.zIndex=ig.game.settings.zIndex.text);
this.play=ig.game.getEntityByName("game");

this.secTimer=new ig.Timer(ig.game.timing)
},ready:function(){
this.play=ig.game.getEntityByName("game");
this.rest=ig.game.getEntityByName("rest-timer")
},update:function(){
this.parent();
this.setScale(this.scale.x,this.scale.y);
this.checkStop();
this.checkPause()
},checkStop:function(){
!1==ig.game.yogtim&&!0==ig.game.skip&&(this.secTimer.countdown().s==ig.game.timing&&!1==this.moved&&!ig.game.showing)&&(this.checkSession(),this.killing(),this.moved=this.killed=!0,this.play.spawn=!0);
if(0==this.secTimer.countdown().s&&
!1==this.killed&&!ig.game.ending||ig.game.resting&&ig.game.skip&&!this.killed&&!ig.game.ending)this.tween({

},0.4,{
onComplete:function(){
this.killing()
}.bind(this)
}).start(),this.checkSession(),this.killed=!0,this.loop=this.loopstart=!1,this.play.spawn=!0;
0==this.secTimer.countdown().s&&!ig.game.ending&&(this.loop||(ig.soundHandler.sfxPlayer.play(this.sfxDing),this.loop=!0),ig.game.resting=!0);
if(0==this.secTimer.countdown().s&&ig.game.ending||0<this.secTimer.countdown().s&&ig.game.ending)this.checkSession(),
ig.game.resting=!1;
ig.game.skip&&0<this.secTimer.countdown().s&&(this.play.spawn=!0,this.checkSession(),this.rest.restTimer.pause());
!0==ig.game.yogtim&&!this.loopstart&&(ig.soundHandler.sfxPlayer.play(this.sfxDing),this.loopstart=!0)
},checkPause:function(){
ig.game.paused||!ig.game.yogtim?this.secTimer.pause():this.secTimer.unpause()
},killing:function(){
for(var b=ig.game.getEntitiesByType("EntityPosesYoga"),c=0;
c<b.length;
c++)b[c].kill()
},checkSession:function(){
this.play=ig.game.getEntityByName("game");

0==this.play.poses&&(this.done=ig.game.timing-this.secTimer.countdown().s,ig.game.sessionrec[0]=this.done,ig.game.storage.set("yoga-session",ig.game.sessionrec));
1==this.play.poses&&(this.done=ig.game.timing-this.secTimer.countdown().s,ig.game.sessionrec[1]=this.done,ig.game.storage.set("yoga-session",ig.game.sessionrec));
2==this.play.poses&&(this.done=ig.game.timing-this.secTimer.countdown().s,ig.game.sessionrec[2]=this.done,ig.game.storage.set("yoga-session",ig.game.sessionrec));
3==this.play.poses&&
(this.done=ig.game.timing-this.secTimer.countdown().s,ig.game.sessionrec[3]=this.done,ig.game.storage.set("yoga-session",ig.game.sessionrec));
4==this.play.poses&&(this.done=ig.game.timing-this.secTimer.countdown().s,ig.game.sessionrec[4]=this.done,ig.game.storage.set("yoga-session",ig.game.sessionrec));
5==this.play.poses&&(this.done=ig.game.timing-this.secTimer.countdown().s,ig.game.sessionrec[5]=this.done,ig.game.storage.set("yoga-session",ig.game.sessionrec));
6==this.play.poses&&(this.done=ig.game.timing-
this.secTimer.countdown().s,ig.game.sessionrec[6]=this.done,ig.game.storage.set("yoga-session",ig.game.sessionrec));
7==this.play.poses&&(this.done=ig.game.timing-this.secTimer.countdown().s,ig.game.sessionrec[7]=this.done,ig.game.storage.set("yoga-session",ig.game.sessionrec));
8==this.play.poses&&(this.done=ig.game.timing-this.secTimer.countdown().s,ig.game.sessionrec[8]=this.done,ig.game.storage.set("yoga-session",ig.game.sessionrec));
9==this.play.poses&&(this.done=ig.game.timing-this.secTimer.countdown().s,
ig.game.sessionrec[9]=this.done,ig.game.storage.set("yoga-session",ig.game.sessionrec));
10==this.play.poses&&(this.done=ig.game.timing-this.secTimer.countdown().s,ig.game.sessionrec[10]=this.done,ig.game.storage.set("yoga-session",ig.game.sessionrec));
11==this.play.poses&&(this.done=ig.game.timing-this.secTimer.countdown().s,ig.game.sessionrec[11]=this.done,ig.game.storage.set("yoga-session",ig.game.sessionrec))
},draw:function(){
this.parent();
this.border.draw(this.pos.x,this.pos.y,0,0,100,119);
0<
this.secTimer.countdown().s?this.fnDrawText(ig.system.context,this.secTimer.countdown().s,this.pos.x+50,this.pos.y+85,"#FFFFFF","30pt Stark"):this.fnDrawText(ig.system.context,"1",this.pos.x+50,this.pos.y+85,"#FFFFFF","30pt Stark")
}
})
});
ig.baked=!0;

ig.module("game.entities.game-yoga.border").requires("game.entities.settings.settings","game.entities.primary").defines(function(){
EntityBorder=EntityPrimary.extend({
name:"border",scale:{
x:0,y:0
},data:{
animSheet:["media/graphics/game/pose-border.png"],size:[{
x:338,y:337
}],offset:[{
x:0,y:0
}],sprite:[{
x:338,y:337
}]
},init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||(this.zIndex=ig.game.settings.zIndex.border);
this.size=this.data.size[d.border];
this.offset=this.data.offset[d.border];
this.sprite=
this.data.sprite[d.border];
this.animSheet=new ig.AnimationSheet(this.data.animSheet[d.border],this.sprite.x,this.sprite.y);
this.addAnim("idle",1,[0],!0);
this.currentAnim=this.anims.idle;
this.currentAnim.pivot.x=this.size.x/2;
ig.game.sortEntitiesDeferred()
},update:function(){
this.parent();
this.setScale(this.scale.x,this.scale.y);
ig.ua.mobile||3==ig.game.currentAct?(this.scale.x=1,this.scale.y=1):(this.scale.x=0.7,this.scale.y=0.7)
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.game-yoga.rest-timer").requires("game.entities.settings.settings","game.entities.primary").defines(function(){
EntityRestTimer=EntityPrimary.extend({
size:{
x:276,y:328
},name:"rest-timer",border:new ig.Image("media/graphics/game/time-2.png"),restTimer:0,paused:!1,loop:!1,sfxDing:"dingSound",init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||(this.zIndex=ig.game.settings.zIndex.resttime);
this.play=ig.game.getEntityByName("game");
this.restTimer=new ig.Timer(ig.game.rest);
this.restTimer.pause()
},
update:function(){
this.parent();
this.checkPause();
this.checkStop()
},checkStop:function(){
this.play=ig.game.getEntityByName("game");
this.yogtimer=ig.game.getEntityByName("yoga-timer");
1==this.restTimer.countdown().s&&!1==ig.game.aa&&(ig.game.aa=!0,this.loop=!1,ig.game.yogtim=!1,this.yogtimer.loopstart=!1,this.restTimer.pause());
!1==ig.game.resting&&!0==ig.game.aa&&(this.restTimer.reset(),this.restTimer.unpause());
0==this.restTimer.countdown().s&&(this.loop||(ig.soundHandler.sfxPlayer.play(this.sfxDing),
this.loop=!0),ig.game.resting=!1,this.tween({

},0.3,{
onComplete:function(){
this.resetTimer()
}.bind(this)
}).start(),this.restTimer.pause());
ig.game.skiprest&&1<this.restTimer.countdown().s&&(ig.game.resting=!1,ig.game.bb=!0,ig.game.yogtim=!1,this.restTimer.pause(),!1==ig.game.resting&&this.restTimer.reset())
},resetTimer:function(){
this.restTimer.reset()
},checkPause:function(){
ig.game.paused||!1==ig.game.resting?this.restTimer.pause():(!ig.game.paused||!0==ig.game.resting)&&this.restTimer.unpause()
},
draw:function(){
this.parent();
this.border.draw(this.pos.x,this.pos.y,0,0,276,328);
0<this.restTimer.countdown().s?this.fnDrawText(ig.system.context,this.restTimer.countdown().s,this.pos.x+135,this.pos.y+230,"#FFFFFF","80pt Stark"):this.fnDrawText(ig.system.context,"1",this.pos.x+135,this.pos.y+230,"#FFFFFF","80pt Stark")
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-skip-rest").requires("game.entities.buttons.button","game.entities.settings.settings").defines(function(){
EntityButtonSkipRest=EntityButton.extend({
size:{
x:196,y:54
},offset:{
x:0,y:0
},type:ig.Entity.TYPE.B,name:"btn-skip-rest",cli:!1,sfxClick:"clickSound",animSheet:new ig.AnimationSheet("media/graphics/game/btn-1.png",196,54),init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||(this.zIndex=ig.game.settings.zIndex.pop);
this.addAnim("idle",1,[0]);
this.addAnim("press",
1,[1])
},ready:function(){

},update:function(){
this.parent()
},endUp:function(){

},clicked:function(){
this.cli=!0;
this.currentAnim=this.anims.press;
ig.game.skiprest=!0;
ig.game.paused=!1;
ig.game.resting=!1;
ig.soundHandler.sfxPlayer.play(this.sfxClick)
},released:function(){
this.cli=!1;
this.currentAnim=this.anims.idle
},draw:function(){
this.parent();
!1==this.cli?this.fnDrawText(ig.system.context,_STRINGS.Game.Skip,this.pos.x+100,this.pos.y+38,"#ffffff","26pt Stark"):this.fnDrawText(ig.system.context,_STRINGS.Game.Skip,
this.pos.x+100,this.pos.y+40,"#ffffff","26pt Stark")
}
})
});
ig.baked=!0;

ig.module("game.entities.popup.popup-rest").requires("game.entities.settings.settings","game.entities.primary","game.entities.game-yoga.rest-timer","game.entities.buttons.button-skip-rest").defines(function(){
EntityPopupRest=EntityPrimary.extend({
borderdesktop:new ig.Image("media/graphics/game/background/bg_landscape.png",960,540),bordermobile:new ig.Image("media/graphics/game/background/bg_potrait.png",540,960),show:!1,type:ig.Entity.TYPE.A,name:"pop-rest",init:function(b,c,d){
this.parent(b,c,d);

ig.global.wm||(this.zIndex=ig.game.settings.zIndex.pop,this.rest=ig.game.spawnEntity(EntityRestTimer,this.pos.x+300,this.pos.y+300),this.btnskiprest=ig.game.spawnEntity(EntityButtonSkipRest,this.pos.x+300,this.pos.y+400),ig.game.sortEntitiesDeferred());
ig.ua.mobile?(this.size.x=this.bordermobile.width,this.size.y=this.bordermobile.height,this.pos.y=-960):(this.size.x=this.borderdesktop.width,this.size.y=this.borderdesktop.height,this.pos.y=-540)
},ready:function(){
this.restim=ig.game.getEntityByName("rest-timer")
},
update:function(){
this.parent();
this.rest.zIndex=6001;
this.btnskiprest.zIndex=6001;
if(ig.ua.mobile){
var b=this.pos.x;
this.rest.pos.x=b+120;
this.btnskiprest.pos.x=b+160;
b=this.pos.y;
this.rest.pos.y=b+270;
this.btnskiprest.pos.y=b+720
}else b=this.pos.x,this.rest.pos.x=b+320,this.btnskiprest.pos.x=b+360,b=this.pos.y,this.rest.pos.y=b+100,this.btnskiprest.pos.y=b+455
},draw:function(){
this.parent();
ig.ua.mobile?(this.fnDrawText(ig.system.context,_STRINGS.Game.Rest,this.pos.x/2+258,this.pos.y+150,"#ffffff",
"32pt Stark"),this.textUnderline(ig.system.context,_STRINGS.Game.Rest,this.pos.x/2+258,this.pos.y+160,"#ffffff","40pt Stark","center"),this.fnDrawText(ig.system.context,".",this.pos.x/2+200,this.pos.y+140,"#ffffff","44pt Stark"),this.fnDrawText(ig.system.context,".",this.pos.x/2+315,this.pos.y+140,"#ffffff","44pt Stark")):(this.fnDrawText(ig.system.context,_STRINGS.Game.Rest,this.pos.x/2+458,this.pos.y+50,"#ffffff","32pt Stark"),this.textUnderline(ig.system.context,_STRINGS.Game.Rest,this.pos.x/2+
458,this.pos.y+60,"#ffffff","40pt Stark","center"),this.fnDrawText(ig.system.context,".",this.pos.x/2+400,this.pos.y+55,"#ffffff","44pt Stark"),this.fnDrawText(ig.system.context,".",this.pos.x/2+515,this.pos.y+55,"#ffffff","44pt Stark"))
},showing:function(){
ig.ua.mobile?this.tween({
pos:{
y:this.pos.y+1E3
}
},0.4,{

}).start():this.tween({
pos:{
y:this.pos.y+540
}
},0.4,{

}).start();
this.show=!0;
ig.game.showing=!0
},hiding:function(){
ig.ua.mobile?this.tween({
pos:{
y:-960
}
},0.4).start():this.tween({
pos:{
y:-540
}
},
0.4).start();
this.show=!1;
ig.game.showing=!1
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-replay").requires("game.entities.buttons.button","game.entities.settings.settings").defines(function(){
EntityButtonReplay=EntityButton.extend({
size:{
x:196,y:54
},offset:{
x:0,y:0
},type:ig.Entity.TYPE.B,name:"btn-replay",cli:!1,sfxButton:"buttonSound",animSheet:new ig.AnimationSheet("media/graphics/game/btn-1.png",196,54),init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||(this.zIndex=ig.game.settings.zIndex.button1);
this.addAnim("idle",1,[0]);
this.addAnim("press",
1,[1])
},ready:function(){

},update:function(){
this.parent()
},endUp:function(){

},clicked:function(){
this.cli=!0;
this.currentAnim=this.anims.press;
ig.soundHandler.sfxPlayer.play(this.sfxButton)
},released:function(){
this.cli=!1;
this.currentAnim=this.anims.idle;
ig.game.director.loadLevel(2);
ig.game.paused=!1;
ig.game.showing=!1;
ig.game.showpaused=!1
},draw:function(){
this.parent();
!1==this.cli?this.fnDrawText(ig.system.context,_STRINGS.Game.Replay,this.pos.x+100,this.pos.y+38,"#ffffff","26pt Stark"):this.fnDrawText(ig.system.context,
_STRINGS.Game.Replay,this.pos.x+100,this.pos.y+40,"#ffffff","26pt Stark")
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-menu").requires("game.entities.buttons.button","game.entities.settings.settings").defines(function(){
EntityButtonMenu=EntityButton.extend({
size:{
x:196,y:54
},offset:{
x:0,y:0
},type:ig.Entity.TYPE.B,name:"btn-menu",cli:!1,sfxButton:"buttonSound",animSheet:new ig.AnimationSheet("media/graphics/game/btn-1.png",196,54),init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||(this.zIndex=ig.game.settings.zIndex.button1);
this.addAnim("idle",1,[0]);
this.addAnim("press",
1,[1])
},ready:function(){

},update:function(){
this.parent()
},endUp:function(){

},clicked:function(){
this.cli=!0;
this.currentAnim=this.anims.press;
ig.soundHandler.sfxPlayer.play(this.sfxButton)
},released:function(){
this.cli=!1;
this.currentAnim=this.anims.idle;
ig.game.director.loadLevel(1);
ig.game.paused=!1;
ig.game.showing=!1;
ig.game.showpaused=!1
},draw:function(){
this.parent();
!1==this.cli?this.fnDrawText(ig.system.context,_STRINGS.Game.Menu,this.pos.x+100,this.pos.y+38,"#ffffff","26pt Stark"):this.fnDrawText(ig.system.context,
_STRINGS.Game.Menu,this.pos.x+100,this.pos.y+40,"#ffffff","26pt Stark")
}
})
});
ig.baked=!0;

ig.module("game.entities.popup.popup-end").requires("game.entities.settings.settings","game.entities.primary","game.entities.buttons.button-replay","game.entities.buttons.button-menu").defines(function(){
EntityPopupEnd=EntityPrimary.extend({
borderdesktop:new ig.Image("media/graphics/game/background/bg_landscape.png",960,540),bordermobile:new ig.Image("media/graphics/game/background/bg_potrait.png",540,960),bordersession:new ig.Image("media/graphics/game/border-session.png",317,84),show:!1,name:"pop-end",
init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||(this.zIndex=ig.game.settings.zIndex.pop,this.btnreplay=ig.game.spawnEntity(EntityButtonReplay,this.pos.x+300,this.pos.y+300),this.btnmenu=ig.game.spawnEntity(EntityButtonMenu,this.pos.x+300,this.pos.y+400),ig.game.sortEntitiesDeferred());
this.pos.y=ig.ua.mobile?-960:-540
},update:function(){
this.parent();
this.btnreplay.zIndex=6001;
this.btnmenu.zIndex=6001;
if(ig.ua.mobile){
var b=this.pos.x;
this.btnreplay.pos.x=b+170;
this.btnmenu.pos.x=b+170;
b=this.pos.y;

this.btnreplay.pos.y=b+620;
this.btnmenu.pos.y=b+700
}else b=this.pos.x,this.btnreplay.pos.x=b+360,this.btnmenu.pos.x=b+360,b=this.pos.y,this.btnreplay.pos.y=b+450,this.btnmenu.pos.y=b+370
},draw:function(){
this.parent();
ig.ua.mobile?(this.bordersession.draw(this.pos.x+110,this.pos.y+350,0,0,317,84),this.fnDrawText(ig.system.context,_STRINGS.Game.Great,this.pos.x+265,this.pos.y+200,"#ffffff","40pt Stark"),this.fnDrawText(ig.system.context,_STRINGS.Game.Total,this.pos.x+270,this.pos.y+290,"#ffffff","24pt Stark"),
this.fnDrawText(ig.system.context,this.minAll+" minutes "+this.secAll+" seconds ",this.pos.x+270,this.pos.y+400,"#135d9b","20pt Stark")):(this.bordersession.draw(this.pos.x+305,this.pos.y+250,0,0,317,84),this.fnDrawText(ig.system.context,_STRINGS.Game.Great,this.pos.x+465,this.pos.y+110,"#ffffff","40pt Stark"),this.fnDrawText(ig.system.context,_STRINGS.Game.Total,this.pos.x+462,this.pos.y+200,"#ffffff","24pt Stark"),this.fnDrawText(ig.system.context,this.minAll+" minutes "+this.secAll+" seconds ",
this.pos.x+465,this.pos.y+300,"#135d9b","20pt Stark"))
},checkSession:function(){
this.secTotal=ig.game.sessionrec[0]+ig.game.sessionrec[1]+ig.game.sessionrec[2]+ig.game.sessionrec[3]+ig.game.sessionrec[4]+ig.game.sessionrec[5]+ig.game.sessionrec[6]+ig.game.sessionrec[7]+ig.game.sessionrec[8]+ig.game.sessionrec[9]+ig.game.sessionrec[10]+ig.game.sessionrec[11];
60>this.secTotal&&60!=this.secTotal?(this.alltotal=this.secTotal,this.minAll=0,9<this.alltotal?this.secAll=this.toAll=this.alltotal.toString():
(this.toAll=this.alltotal.toString(),this.secAll=this.toAll.slice(0,1))):(this.alltotal=this.secTotal/60,this.modmin=this.secTotal%60,this.tofix=this.alltotal.toFixed(2),this.toAll=this.tofix.toString(),this.minAll=this.toAll.slice(0,1),0==this.modmin?(this.tofixmin=this.allsec=0,this.toMin=this.tofixmin.toString(),this.secAll=this.toMin.slice(0,1)):(this.allsec=this.modmin,this.tofixmin=this.allsec.toFixed(2),this.toMin=this.tofixmin.toString(),this.secAll=this.toMin.slice(0,2)))
},showing:function(){
ig.ua.mobile?
this.tween({
pos:{
y:this.pos.y+1E3
}
},0.5,{

}).start():this.tween({
pos:{
y:this.pos.y+540
}
},0.5,{

}).start();
this.checkSession();
this.show=!0
},hiding:function(){
ig.ua.mobile?this.tween({
pos:{
y:-960
}
},0.5).start():this.tween({
pos:{
y:-540
}
},0.5).start();
this.show=!1
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-music").requires("game.entities.buttons.button","game.entities.settings.settings").defines(function(){
EntityButtonMusic=EntityButton.extend({
size:{
x:40,y:40
},offset:{
x:0,y:0
},type:ig.Entity.TYPE.B,name:"btn-music",cli:!1,sfxClick:"clickSound",animSheet:new ig.AnimationSheet("media/graphics/game/volume-slide.png",40,40),init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||(this.zIndex=ig.game.settings.zIndex.button1);
this.addAnim("idle",1,[0]);
this.currentAnim=
this.anims.idle;
this.currentAnim.pivot.x=this.size.x/2
},ready:function(){

},update:function(){
this.parent()
},endUp:function(){

},clicked:function(){
this.cli=!0;
ig.soundHandler.sfxPlayer.play(this.sfxClick)
},clicking:function(){
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0];
this.pos.x=this.pointer.pos.x-15;
ig.ua.mobile?(this.pos.x>ig.system.width/4+300?this.pos.x=ig.system.width/4+300:this.pos.x<ig.system.width/4+113&&(this.pos.x=ig.system.width/4+113),ig.game.musicPosmob=this.pos.x,ig.game.musicVolmob=
(this.pos.x-(ig.system.width/4+113))/(ig.system.width/4+300-(ig.system.width/4+113)),ig.soundHandler.bgmPlayer.volume(ig.game.musicVolmob)):(this.pos.x>ig.system.width/4+408?this.pos.x=ig.system.width/4+408:this.pos.x<ig.system.width/4+212&&(this.pos.x=ig.system.width/4+212),ig.game.musicPos=this.pos.x,ig.game.musicVol=(this.pos.x-(ig.system.width/4+212))/(ig.system.width/4+408-(ig.system.width/4+212)),ig.soundHandler.bgmPlayer.volume(ig.game.musicVol));
ig.ua.mobile?(ig.game.musicVolmob=ig.game.musicVolmob,
ig.game.storage.set("music-volmob",ig.game.musicVolmob),ig.game.musicPosmob=ig.game.musicPosmob,ig.game.storage.set("music-posmob",ig.game.musicPosmob)):(ig.game.musicVol=ig.game.musicVol,ig.game.storage.set("music-vol",ig.game.musicVol),ig.game.musicPos=ig.game.musicPos,ig.game.storage.set("music-pos",ig.game.musicPos))
},released:function(){
this.cli=!1
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-soundyoga").requires("game.entities.buttons.button","game.entities.settings.settings").defines(function(){
EntityButtonSoundyoga=EntityButton.extend({
size:{
x:40,y:40
},offset:{
x:0,y:0
},type:ig.Entity.TYPE.A,name:"btn-soundyoga",cli:!1,sfxClick:"clickSound",animSheet:new ig.AnimationSheet("media/graphics/game/volume-slide.png",40,40),init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||(this.zIndex=ig.game.settings.zIndex.button1);
this.addAnim("idle",1,[0]);
this.currentAnim=
this.anims.idle;
this.currentAnim.pivot.x=this.size.x/2
},ready:function(){

},update:function(){
this.parent()
},endUp:function(){

},clicked:function(){
this.cli=!0;
ig.soundHandler.sfxPlayer.play(this.sfxClick)
},clicking:function(){
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0];
this.pos.x=this.pointer.pos.x-15;
ig.ua.mobile?(this.pos.x>ig.system.width/4+300?this.pos.x=ig.system.width/4+300:this.pos.x<ig.system.width/4+112&&(this.pos.x=ig.system.width/4+112),ig.game.soundPosmob=this.pos.x,ig.game.soundVolmob=
(this.pos.x-(ig.system.width/4+112))/(ig.system.width/4+300-(ig.system.width/4+112)),ig.soundHandler.sfxPlayer.volume(ig.game.soundVolmob)):(this.pos.x>ig.system.width/4+408?this.pos.x=ig.system.width/4+408:this.pos.x<ig.system.width/4+212&&(this.pos.x=ig.system.width/4+212),ig.game.soundPos=this.pos.x,ig.game.soundVol=(this.pos.x-(ig.system.width/4+212))/(ig.system.width/4+408-(ig.system.width/4+212)),ig.soundHandler.sfxPlayer.volume(ig.game.soundVol));
ig.ua.mobile?(ig.game.soundVolmob=ig.game.soundVolmob,
ig.game.storage.set("sound-volmob",ig.game.soundVolmob),ig.game.soundPosmob=ig.game.soundPosmob,ig.game.storage.set("sound-posmob",ig.game.soundPosmob)):(ig.game.soundVol=ig.game.soundVol,ig.game.storage.set("sound-vol",ig.game.soundVol),ig.game.soundPos=ig.game.soundPos,ig.game.storage.set("sound-pos",ig.game.soundPos))
},released:function(){
this.cli=!1
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-continue").requires("game.entities.buttons.button","game.entities.settings.settings").defines(function(){
EntityButtonContinue=EntityButton.extend({
size:{
x:196,y:54
},offset:{
x:0,y:0
},type:ig.Entity.TYPE.B,name:"btn-continue",cli:!1,sfxButton:"buttonSound",animSheet:new ig.AnimationSheet("media/graphics/game/btn-1.png",196,54),init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||(this.zIndex=ig.game.settings.zIndex.button1);
this.addAnim("idle",1,[0]);
this.addAnim("press",
1,[1])
},ready:function(){

},update:function(){
this.parent()
},endUp:function(){

},clicked:function(){
this.cli=!0;
this.currentAnim=this.anims.press;
ig.soundHandler.sfxPlayer.play(this.sfxButton)
},released:function(){
this.cli=!1;
this.currentAnim=this.anims.idle;
ig.game.paused=!1
},draw:function(){
this.parent();
!1==this.cli?this.fnDrawText(ig.system.context,_STRINGS.Game.Continue,this.pos.x+100,this.pos.y+38,"#ffffff","26pt Stark"):this.fnDrawText(ig.system.context,_STRINGS.Game.Continue,this.pos.x+100,
this.pos.y+40,"#ffffff","26pt Stark")
}
})
});
ig.baked=!0;

ig.module("game.entities.game-yoga.music-volume").requires("game.entities.settings.settings","game.entities.primary").defines(function(){
EntityMusicVolume=EntityPrimary.extend({
size:{
x:208,y:10
},name:"music-volume",blue:new ig.Image("media/graphics/game/volume-blue.png"),init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||(this.zIndex=ig.game.settings.zIndex.volume,this.size.x=this.blue.width,this.size.y=this.blue.height);
ig.game.sortEntitiesDeferred()
},update:function(){
this.parent()
},draw:function(){
this.parent();

ig.ua.mobile?((435==ig.game.musicPosmob||248<ig.game.musicPosmob)&&this.blue.draw(this.pos.x+200,this.pos.y+55,0,0,ig.game.musicVolmob*this.blue.width,this.blue.height),248==ig.game.musicPosmob&&this.blue.draw(this.pos.x+200,this.pos.y+55,0,0,ig.game.musicVolmob*this.blue.width+2,this.blue.height)):((648==ig.game.musicPos||452<ig.game.musicPos)&&this.blue.draw(this.pos.x+200,this.pos.y+55,0,0,ig.game.musicVol*this.blue.width,this.blue.height),452==ig.game.musicPos&&this.blue.draw(this.pos.x+200,this.pos.y+
55,0,0,ig.game.musicVol*this.blue.width+2,this.blue.height))
}
})
});
ig.baked=!0;

ig.module("game.entities.game-yoga.sound-volume").requires("game.entities.settings.settings","game.entities.primary").defines(function(){
EntitySoundVolume=EntityPrimary.extend({
size:{
x:208,y:10
},name:"sound-volume",bluebar:new ig.Image("media/graphics/game/volume-blue.png"),init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||(this.zIndex=ig.game.settings.zIndex.volume,this.size.x=this.bluebar.width,this.size.y=this.bluebar.height);
ig.game.sortEntitiesDeferred()
},update:function(){
this.parent()
},
draw:function(){
this.parent();
ig.ua.mobile?((435==ig.game.soundPosmob||248<ig.game.soundPosmob)&&this.bluebar.draw(this.pos.x+200,this.pos.y+55,0,0,ig.game.soundVolmob*this.bluebar.width,this.bluebar.height),248==ig.game.soundPosmob&&this.bluebar.draw(this.pos.x+200,this.pos.y+55,0,0,ig.game.soundVolmob*this.bluebar.width+2,this.bluebar.height)):((648==ig.game.soundPos||452<ig.game.soundPos)&&this.bluebar.draw(this.pos.x+200,this.pos.y+55,0,0,ig.game.soundVol*this.bluebar.width,this.bluebar.height),
452==ig.game.soundPos&&this.bluebar.draw(this.pos.x+200,this.pos.y+55,0,0,ig.game.soundVol*this.bluebar.width+2,this.bluebar.height))
}
})
});
ig.baked=!0;

ig.module("game.entities.game-yoga.musicsfx-slider").requires("game.entities.settings.settings","game.entities.primary").defines(function(){
EntityMusicsfxSlider=EntityPrimary.extend({
size:{
x:446,y:215
},name:"musicsfx-slider",border:new ig.Image("media/graphics/game/border-setvolume.png"),base:new ig.Image("media/graphics/game/volume-base.png"),init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||(this.zIndex=ig.game.settings.zIndex.border);
ig.game.sortEntitiesDeferred()
},update:function(){
this.parent()
},
draw:function(){
this.parent();
this.border.draw(this.pos.x,this.pos.y,0,0,446,215);
this.base.draw(this.pos.x+200,this.pos.y+55,0,0,208,11);
this.base.draw(this.pos.x+200,this.pos.y+160,0,0,208,11);
this.fnDrawText(ig.system.context,_STRINGS.Game.Music,this.pos.x+85,this.pos.y+70,"#135d9b","30pt Stark");
this.fnDrawText(ig.system.context,_STRINGS.Game.Sound,this.pos.x+88,this.pos.y+175,"#135d9b","30pt Stark")
}
})
});
ig.baked=!0;

ig.module("game.entities.popup.popup-pause").requires("game.entities.settings.settings","game.entities.primary","game.entities.buttons.button-replay","game.entities.buttons.button-menu","game.entities.buttons.button-music","game.entities.buttons.button-soundyoga","game.entities.buttons.button-continue","game.entities.game-yoga.music-volume","game.entities.game-yoga.sound-volume","game.entities.game-yoga.musicsfx-slider").defines(function(){
EntityPopupPause=EntityPrimary.extend({
borderdesktop:new ig.Image("media/graphics/game/background/bg_landscape.png",
960,540),bordermobile:new ig.Image("media/graphics/game/background/bg_potrait.png",540,960),show:!1,type:ig.Entity.TYPE.A,name:"pop-pause",init:function(b,c,d){
this.parent(b,c,d);
ig.ua.mobile?(this.size.x=this.bordermobile.width,this.size.y=this.bordermobile.height,this.pos.y=-960):(this.size.x=this.borderdesktop.width,this.size.y=this.borderdesktop.height,this.pos.y=-540);
ig.global.wm||(this.zIndex=ig.game.settings.zIndex.pause,this.slider=ig.game.spawnEntity(EntityMusicsfxSlider,this.pos.x,this.pos.y),
this.musicbar=ig.game.spawnEntity(EntityMusicVolume,this.pos.x,this.pos.y),this.soundbar=ig.game.spawnEntity(EntitySoundVolume,this.pos.x,this.pos.y),this.musicvol=ig.game.spawnEntity(EntityButtonMusic,this.pos.x+300,this.pos.y),this.soundvol=ig.game.spawnEntity(EntityButtonSoundyoga,this.pos.x+300,this.pos.y),this.btnreplay=ig.game.spawnEntity(EntityButtonReplay,this.pos.x+300,this.pos.y),this.btnmenu=ig.game.spawnEntity(EntityButtonMenu,this.pos.x+300,this.pos.y),this.btncontinue=ig.game.spawnEntity(EntityButtonContinue,
this.pos.x+300,this.pos.y),ig.game.sortEntitiesDeferred())
},update:function(){
this.parent();
this.slider.zIndex=6998;
this.musicbar.zIndex=7E3;
this.soundbar.zIndex=7E3;
this.btnreplay.zIndex=7001;
this.btnmenu.zIndex=7001;
this.btncontinue.zIndex=7001;
this.musicvol.zIndex=7001;
this.soundvol.zIndex=7001;
if(ig.ua.mobile){
var b=this.pos.x;
this.btnreplay.pos.x=b+170;
this.btnmenu.pos.x=b+170;
this.btncontinue.pos.x=b+170;
this.slider.pos.x=b+50;
this.musicbar.pos.x=b+50;
this.soundbar.pos.x=b+50;
this.musicvol.pos.x=
ig.game.musicPosmob;
this.soundvol.pos.x=ig.game.soundPosmob;
b=this.pos.y;
this.btncontinue.pos.y=b+500;
this.btnmenu.pos.y=b+560;
this.btnreplay.pos.y=b+620;
this.slider.pos.y=b+200;
this.musicbar.pos.y=b+200;
this.soundbar.pos.y=b+305;
this.musicvol.pos.y=b+241;
this.soundvol.pos.y=b+344
}else b=this.pos.x,this.btnreplay.pos.x=b+380,this.btnmenu.pos.x=b+380,this.btncontinue.pos.x=b+380,this.slider.pos.x=b+260,this.musicbar.pos.x=b+260,this.soundbar.pos.x=b+260,this.musicvol.pos.x=ig.game.musicPos,this.soundvol.pos.x=
ig.game.soundPos,b=this.pos.y,this.btncontinue.pos.y=b+350,this.btnmenu.pos.y=b+410,this.btnreplay.pos.y=b+470,this.slider.pos.y=b+100,this.musicbar.pos.y=b+100,this.soundbar.pos.y=b+205,this.musicvol.pos.y=b+140,this.soundvol.pos.y=b+245
},draw:function(){
this.parent();
ig.ua.mobile?this.fnDrawText(ig.system.context,_STRINGS.Game.Paused,this.pos.x+266,this.pos.y+100,"#ffffff","40pt Stark"):this.fnDrawText(ig.system.context,_STRINGS.Game.Paused,this.pos.x+480,this.pos.y+60,"#ffffff","40pt Stark")
},
showing:function(){
ig.ua.mobile?this.tween({
pos:{
y:this.pos.y+1E3
}
},0.5,{

}).start():this.tween({
pos:{
y:this.pos.y+540
}
},0.5,{

}).start();
this.show=!0;
ig.game.showpaused=!0
},hiding:function(){
ig.ua.mobile?this.tween({
pos:{
y:-960
}
},0.5).start():this.tween({
pos:{
y:-540
}
},0.5).start();
this.show=!1;
ig.game.showpaused=!1
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-start").requires("game.entities.buttons.button","game.entities.settings.settings").defines(function(){
EntityButtonStart=EntityButton.extend({
size:{
x:196,y:54
},offset:{
x:0,y:0
},type:ig.Entity.TYPE.B,name:"btn-start",cli:!1,sfxClick:"clickSound",animSheet:new ig.AnimationSheet("media/graphics/game/btn-1.png",196,54),init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||(this.zIndex=ig.game.settings.zIndex.button1);
this.addAnim("idle",1,[0]);
this.addAnim("press",
1,[1]);
this.currentAnim=this.anims.idle
},ready:function(){

},update:function(){
this.parent()
},endUp:function(){

},clicked:function(){
this.cli=!0;
this.currentAnim=this.anims.press;
ig.game.yogtim=!0;
ig.game.resting=!1;
ig.soundHandler.sfxPlayer.play(this.sfxClick)
},released:function(){
this.cli=!1;
this.currentAnim=this.anims.idle
},draw:function(){
this.parent();
!1==this.cli?this.fnDrawText(ig.system.context,_STRINGS.Game.Start,this.pos.x+100,this.pos.y+38,"#ffffff","26pt Stark"):this.fnDrawText(ig.system.context,
_STRINGS.Game.Start,this.pos.x+100,this.pos.y+40,"#ffffff","26pt Stark")
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-skip").requires("game.entities.buttons.button","game.entities.settings.settings").defines(function(){
EntityButtonSkip=EntityButton.extend({
size:{
x:196,y:54
},offset:{
x:0,y:0
},type:ig.Entity.TYPE.B,name:"btn-skip",cli:!1,sfxClick:"clickSound",animSheet:new ig.AnimationSheet("media/graphics/game/btn-1.png",196,54),init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||(this.zIndex=ig.game.settings.zIndex.button1);
this.addAnim("idle",1,[0]);
this.addAnim("press",
1,[1]);
this.currentAnim=this.anims.idle
},ready:function(){

},update:function(){
this.parent()
},endUp:function(){

},clicked:function(){
this.cli=!0;
this.currentAnim=this.anims.press;
ig.soundHandler.sfxPlayer.play(this.sfxClick)
},released:function(){
this.cli=!1;
this.currentAnim=this.anims.idle;
!0==ig.game.yogtim&&(ig.game.yogtim=!1,ig.game.resting=!0);
ig.game.skip=!0;
ig.game.paused=!1
},draw:function(){
this.parent();
!1==this.cli?this.fnDrawText(ig.system.context,_STRINGS.Game.Skip,this.pos.x+100,this.pos.y+
38,"#ffffff","26pt Stark"):this.fnDrawText(ig.system.context,_STRINGS.Game.Skip,this.pos.x+100,this.pos.y+40,"#ffffff","26pt Stark")
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-pause").requires("game.entities.buttons.button","game.entities.settings.settings").defines(function(){
EntityButtonPause=EntityButton.extend({
size:{
x:100,y:102
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/game/pause.png",100,102),name:"button-pause",show:!0,sfx:"buttonSound",init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||(this.zIndex=ig.game.settings.zIndex.button1);
this.addAnim("idle",1,[0]);
this.addAnim("push",1,[1])
},update:function(){
this.parent()
},
draw:function(){
this.parent()
},clicked:function(){
this.parent();
ig.soundHandler.sfxPlayer.play(this.sfx);
this.currentAnim=this.anims.push
},released:function(){
this.currentAnim=this.anims.idle;
ig.game.paused=!0
},togglePosition:function(){
thisPauseButton=this;
ig.game.paused&&this.show?this.tween({
pos:{
y:ig.system.height+2*this.size.y
}
},0.5,{
onComplete:this.moveCompleted
}).start():!ig.game.paused&&!this.show&&this.tween({
pos:{
y:this.showPos.y
}
},0.25,{
onComplete:this.moveCompleted
}).start()
},moveCompleted:function(){
thisPauseButton.show=
!thisPauseButton.show
}
})
});
ig.baked=!0;

ig.module("game.entities.game-yoga.game-controller").requires("game.entities.settings.settings","game.entities.primary","game.entities.settings.controller","game.entities.settings.screenfade","game.entities.settings.screenfademobile","game.entities.game-yoga.background","game.entities.game-yoga.poses-yoga","game.entities.game-yoga.yoga-timer","game.entities.game-yoga.border","game.entities.popup.popup-rest","game.entities.popup.popup-end","game.entities.popup.popup-pause","game.entities.buttons.button-start",
"game.entities.buttons.button-skip","game.entities.buttons.button-back","game.entities.buttons.button-pause").defines(function(){
EntityGameController=EntityController.extend({
name:"game",poses:null,spawn:!1,init:function(b,c,d){
this.parent(b,c,d);
this.spawn=!0;
this.outend=this.end=!1;
this.poses=0;
ig.game.resting=!1;
ig.game.yogtim=!1;
ig.game.ending=!1;
ig.game.currentAct=1;
ig.global.wm||(this.zIndex=ig.game.settings.zIndex.controller,ig.ua.mobile?(this.bg=ig.game.spawnEntity(EntityBackground,0,0,{
bg:0
}),
this.pose=ig.game.spawnEntity(EntityPosesYoga,ig.system.width/20-90,ig.system.height/18,{
pose:this.poses
}),this.border=ig.game.spawnEntity(EntityBorder,ig.system.width/20-90,ig.system.height/18,{
border:0
}),this.timer=ig.game.spawnEntity(EntityYogaTimer,ig.system.width/4-70,ig.system.height/2+200),this.btnstart=ig.game.spawnEntity(EntityButtonStart,ig.system.width/4-90,ig.system.height/2+120),this.btnskip=ig.game.spawnEntity(EntityButtonSkip,ig.system.width/2+10,ig.system.height/2+120),this.btnback=
ig.game.spawnEntity(EntityButtonBack,ig.system.width/ig.system.width+5,0*ig.system.height+5),this.btnpause=ig.game.spawnEntity(EntityButtonPause,ig.system.width/2+52,ig.system.height/2+248),this.endpop=ig.game.spawnEntity(EntityPopupEnd,0,-1E3),this.restpop=ig.game.spawnEntity(EntityPopupRest,0,-1E3)):(this.bg=ig.game.spawnEntity(EntityBackground,0,0,{
bg:1
}),this.pose=ig.game.spawnEntity(EntityPosesYoga,ig.system.width/4-50,ig.system.height/20-130,{
pose:this.poses
}),this.border=ig.game.spawnEntity(EntityBorder,
ig.system.width/4-50,ig.system.height/20-130,{
border:0
}),this.timer=ig.game.spawnEntity(EntityYogaTimer,ig.system.width/4+48,ig.system.height/2+100),this.btnstart=ig.game.spawnEntity(EntityButtonStart,ig.system.width/4+25,ig.system.height/2+56),this.btnskip=ig.game.spawnEntity(EntityButtonSkip,ig.system.width/2+8,ig.system.height/2+56),this.btnback=ig.game.spawnEntity(EntityButtonBack,ig.system.width/ig.system.width+5,0*ig.system.height+5),this.btnpause=ig.game.spawnEntity(EntityButtonPause,ig.system.width/
2+54,ig.system.height/2+145),this.restpop=ig.game.spawnEntity(EntityPopupRest,0,-1E3),this.endpop=ig.game.spawnEntity(EntityPopupEnd,0,-1E3)),this.pausePopup=ig.game.spawnEntity(EntityPopupPause,0,-1E3));
ig.game.sortEntitiesDeferred()
},ready:function(){

},update:function(){
this.parent();
this.checkPoses();
this.checkRest();
this.checkEnd();
this.checkPause()
},checkEnd:function(){
!0==this.end&&(this.tween({

},0.4,{
onComplete:function(){
this.popEnd()
}.bind(this)
}).start(),this.pose.kill(),this.btnskip.kill(),
this.btnstart.kill(),this.btnpause.kill(),this.btnback.kill(),this.timer.pos.y=1E3,this.border.kill(),this.restpop.kill(),this.end=!1,ig.game.showing&&this.fadepause.kill())
},checkPause:function(){
ig.game.paused&&!this.pausePopup.show&&!ig.game.showing&&!ig.game.skip?(ig.ua.mobile?this.fadepausemobile=ig.game.spawnEntity(EntityScreenFademobile,0,0):this.fadepause=ig.game.spawnEntity(EntityScreenFade,0,0),this.pausePopup.showing()):!ig.game.paused&&this.pausePopup.show&&(ig.ua.mobile?(this.fadepausemobile.fadeoutAnim(),
this.tween({

},0.3,{
onComplete:function(){
this.killingFademobile()
}.bind(this)
}).start()):(this.fadepause.fadeoutAnim(),this.tween({

},0.3,{
onComplete:function(){
this.killingFade()
}.bind(this)
}).start()),this.pausePopup.hiding())
},popEnd:function(){
this.rest=ig.game.getEntityByName("rest-timer");
"undefined"==typeof this.popupEnd&&!0==this.outend&&(this.popend=ig.game.spawnEntity(EntityPopupEnd,0,-1E3),this.popend.showing())
},checkRest:function(){
ig.game.resting&&!this.restpop.show&&!ig.game.showpaused&&
!ig.game.paused?(ig.ua.mobile?this.fadepausemobile=ig.game.spawnEntity(EntityScreenFademobile,0,0):this.fadepause=ig.game.spawnEntity(EntityScreenFade,0,0),this.restpop.showing()):!ig.game.resting&&this.restpop.show&&(ig.ua.mobile?(this.fadepausemobile.fadeoutAnim(),this.tween({

},0.4,{
onComplete:function(){
this.killingFademobile()
}.bind(this)
}).start()):(this.fadepause.fadeoutAnim(),this.tween({

},0.4,{
onComplete:function(){
this.killingFade()
}.bind(this)
}).start()),this.restpop.hiding(),ig.game.aa=
!1)
},checkPoses:function(){
this.rest=ig.game.getEntityByName("rest-timer");
!0==this.timer.moved&&!0==this.spawn&&!ig.game.showing&&(this.poses+=1,this.pose=ig.ua.mobile?ig.game.spawnEntity(EntityPosesYoga,ig.system.width/20-90,ig.system.height/18,{
pose:this.poses
}):ig.game.spawnEntity(EntityPosesYoga,ig.system.width/4-50,ig.system.height/20-130,{
pose:this.poses
}),this.spawn=this.timer.moved=!1,this.timer.killed=!1,ig.game.skip=!1);
0==this.rest.restTimer.countdown().s&&!0==this.spawn&&(11>this.poses&&
!1==this.end)&&(this.poses+=1,this.pose=ig.ua.mobile?ig.game.spawnEntity(EntityPosesYoga,ig.system.width/20-90,ig.system.height/18,{
pose:this.poses
}):ig.game.spawnEntity(EntityPosesYoga,ig.system.width/4-50,ig.system.height/20-130,{
pose:this.poses
}),this.spawn=!1,this.timer.killed=!1,ig.game.skip=!1,this.timer.secTimer.reset());
ig.game.skiprest&&!0==this.spawn&&(11>this.poses&&!1==this.end)&&(this.poses+=1,this.pose=ig.ua.mobile?ig.game.spawnEntity(EntityPosesYoga,ig.system.width/20-90,ig.system.height/
18,{
pose:this.poses
}):ig.game.spawnEntity(EntityPosesYoga,ig.system.width/4-50,ig.system.height/20-130,{
pose:this.poses
}),ig.game.skiprest=!1,ig.game.skip=!1,this.timer.loopstart=!1,this.timer.killed=!1,this.timer.secTimer.reset());
11==this.poses&&0==this.timer.secTimer.countdown().s&&!1==this.outend&&(this.outend=this.end=ig.game.ending=!0);
11==this.poses&&ig.game.skip&&(this.outend=this.end=ig.game.ending=!0,ig.game.skip=!1)
},killingFade:function(){
this.fadepause.kill()
},killingFademobile:function(){
this.fadepausemobile.kill()
},
draw:function(){
this.parent()
}
})
});
ig.baked=!0;
ig.module("game.levels.game-desktop").requires("impact.image","game.entities.game-yoga.game-controller","game.entities.pointer").defines(function(){
LevelGameDesktop={
entities:[{
type:"EntityGameController",x:0,y:0
},{
type:"EntityPointer",x:268,y:56
}],layer:[]
}
});
ig.baked=!0;

ig.module("game.levels.game-mobile").requires("impact.image","game.entities.game-yoga.game-controller","game.entities.pointer").defines(function(){
LevelGameMobile={
entities:[{
type:"EntityGameController",x:388,y:56
},{
type:"EntityPointer",x:264,y:32
}],layer:[]
}
});
ig.baked=!0;

ig.module("game.entities.buttons.button-level-row-next").requires("game.entities.buttons.button","game.entities.settings.settings").defines(function(){
EntityButtonLevelRowNext=EntityButton.extend({
size:{
x:35,y:53
},name:"btn-level-next",animSheet:new ig.AnimationSheet("media/graphics/game/next.png",35,53),type:ig.Entity.TYPE.B,levelrow:0,sfx:"buttonSound",init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||(this.zIndex=ig.game.settings.zIndex.button1);
this.addAnim("idle",1,[0]);
this.addAnim("press",
1,[1]);
this.addAnim("out",1,[2]);
this.currentAnim=this.anims.idle;
this.levelrow=d.levelrow
},ready:function(){
this.selectPose=ig.game.getEntityByName("select-pose")
},update:function(){
this.selectPose||(this.selectPose=ig.game.getEntityByName("select-pose"));
ig.ua.mobile?0==this.selectPose.levelRowSelect?this.currentAnim=this.anims.idle:1==this.selectPose.levelRowSelect&&(this.currentAnim=this.anims.out):0==this.selectPose.levelRowSelect||1==this.selectPose.levelRowSelect?this.currentAnim=this.anims.idle:
2==this.selectPose.levelRowSelect&&(this.currentAnim=this.anims.out)
},clicked:function(){
this.currentAnim=this.anims.press;
ig.soundHandler.sfxPlayer.play(this.sfx)
},released:function(){
this.levelrow=ig.ua.mobile?1==this.selectPose.levelRowSelect?this.selectPose.levelRowSelect=1:this.selectPose.levelRowSelect+=1:2==this.selectPose.levelRowSelect?this.selectPose.levelRowSelect=2:this.selectPose.levelRowSelect+=1;
"function"==typeof this.selectPose.changeLevelRow&&this.selectPose.changeLevelRow(this.levelrow)
}
})
});

ig.baked=!0;

ig.module("game.entities.buttons.button-level-row-prev").requires("game.entities.buttons.button","game.entities.settings.settings").defines(function(){
EntityButtonLevelRowPrev=EntityButton.extend({
size:{
x:35,y:53
},name:"btn-level-prev",animSheet:new ig.AnimationSheet("media/graphics/game/prev.png",35,53),type:ig.Entity.TYPE.B,levelrow:0,sfx:"buttonSound",init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||(this.zIndex=ig.game.settings.zIndex.button1);
this.addAnim("idle",1,[0]);
this.addAnim("press",1,
[1]);
this.addAnim("out",1,[2]);
this.currentAnim=this.anims.idle;
this.levelrow=d.levelrow
},ready:function(){
this.selectPose=ig.game.getEntityByName("select-pose")
},update:function(){
this.selectPose||(this.selectPose=ig.game.getEntityByName("select-pose"));
1==this.selectPose.levelRowSelect?this.currentAnim=this.anims.idle:0==this.selectPose.levelRowSelect&&(this.currentAnim=this.anims.out)
},clicked:function(){
this.currentAnim=this.anims.press;
ig.soundHandler.sfxPlayer.play(this.sfx)
},released:function(){
this.levelrow=
0==this.selectPose.levelRowSelect?this.selectPose.levelRowSelect=0:this.selectPose.levelRowSelect-=1;
"function"==typeof this.selectPose.changeLevelRow&&this.selectPose.changeLevelRow(this.levelrow)
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-selectpose").requires("game.entities.settings.settings","game.entities.buttons.button").defines(function(){
EntityButtonSelectpose=EntityButton.extend({
size:{
x:176,y:176
},offset:{
x:0,y:0
},animSheet:new ig.AnimationSheet("media/graphics/game/border-white.png",176,176),levelSelector:0,type:ig.Entity.TYPE.B,rowLevel:0,number:0,pose1:new ig.Image("media/graphics/game/pose-select/easy.png"),pose2:new ig.Image("media/graphics/game/pose-select/seated-twist-left.png"),
pose3:new ig.Image("media/graphics/game/pose-select/seated-twist-right.png"),pose4:new ig.Image("media/graphics/game/pose-select/bridge.png"),pose5:new ig.Image("media/graphics/game/pose-select/child.png"),pose6:new ig.Image("media/graphics/game/pose-select/puppy.png"),pose7:new ig.Image("media/graphics/game/pose-select/mountain.png"),pose8:new ig.Image("media/graphics/game/pose-select/tree.png"),pose9:new ig.Image("media/graphics/game/pose-select/chair.png"),pose10:new ig.Image("media/graphics/game/pose-select/rag-doll.png"),
pose11:new ig.Image("media/graphics/game/pose-select/warrior-left.png"),pose12:new ig.Image("media/graphics/game/pose-select/warrior-right.png"),sfx:"buttonSound",init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||(this.zIndex=ig.game.settings.zIndex.button1);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle;
this.levelSelector=d.levelSelector;
this.name="btnLvl"+this.levelSelector
},ready:function(){

},checkIcon:function(){

},clicked:function(){
ig.game.posenum=this.number;
ig.game.storage.set("yoga-posenum",
ig.game.posenum);
ig.soundHandler.sfxPlayer.play(this.sfx)
},released:function(){
ig.game.director.loadLevel(5)
},update:function(){
this.parent()
},checkNumber:function(){
1==this.number&&(this.pose1.draw(this.pos.x,this.pos.y,0,0,169,169),this.fnDrawText(ig.system.context,"Easy",this.pos.x+85,this.pos.y+210,"#ffffff","24pt Stark"));
2==this.number&&(this.pose2.draw(this.pos.x,this.pos.y,0,0,169,169),this.fnDrawText(ig.system.context,"Twist Left",this.pos.x+85,this.pos.y+210,"#ffffff","24pt Stark"));
3==
this.number&&(this.pose3.draw(this.pos.x,this.pos.y,0,0,169,169),this.fnDrawText(ig.system.context,"Twist Right",this.pos.x+85,this.pos.y+210,"#ffffff","24pt Stark"));
4==this.number&&(this.pose4.draw(this.pos.x,this.pos.y,0,0,169,169),this.fnDrawText(ig.system.context,"Bridge",this.pos.x+85,this.pos.y+210,"#ffffff","24pt Stark"));
5==this.number&&(this.pose5.draw(this.pos.x,this.pos.y,0,0,169,169),this.fnDrawText(ig.system.context,"Child",this.pos.x+85,this.pos.y+210,"#ffffff","24pt Stark"));
6==this.number&&
(this.pose6.draw(this.pos.x,this.pos.y,0,0,169,169),this.fnDrawText(ig.system.context,"Puppy",this.pos.x+85,this.pos.y+210,"#ffffff","24pt Stark"));
7==this.number&&(this.pose7.draw(this.pos.x,this.pos.y,0,0,169,169),this.fnDrawText(ig.system.context,"Mountain",this.pos.x+85,this.pos.y+210,"#ffffff","24pt Stark"));
8==this.number&&(this.pose8.draw(this.pos.x,this.pos.y,0,0,169,169),this.fnDrawText(ig.system.context,"Tree",this.pos.x+85,this.pos.y+210,"#ffffff","24pt Stark"));
9==this.number&&(this.pose9.draw(this.pos.x,
this.pos.y,0,0,169,169),this.fnDrawText(ig.system.context,"Chair",this.pos.x+85,this.pos.y+210,"#ffffff","24pt Stark"));
10==this.number&&(this.pose10.draw(this.pos.x,this.pos.y,0,0,169,169),this.fnDrawText(ig.system.context,"Rag Doll",this.pos.x+85,this.pos.y+210,"#ffffff","24pt Stark"));
11==this.number&&(this.pose11.draw(this.pos.x,this.pos.y,0,0,169,169),this.fnDrawText(ig.system.context,"Warrior Left",this.pos.x+85,this.pos.y+210,"#ffffff","24pt Stark"));
12==this.number&&(this.pose12.draw(this.pos.x,
this.pos.y,0,0,169,169),this.fnDrawText(ig.system.context,"Warrior Right",this.pos.x+85,this.pos.y+210,"#ffffff","24pt Stark"))
},draw:function(){
this.parent();
ig.ua.mobile?(this.number=this.levelSelector+1+6*this.rowLevel,this.checkNumber(),this.fnDrawText(ig.system.context,"",this.pos.x,this.pos.y,"#000000","24pt Stark")):(this.number=this.levelSelector+1+4*this.rowLevel,this.checkNumber(),this.fnDrawText(ig.system.context,"",this.pos.x+20,this.pos.y+40,"#000000","24pt Stark"))
}
})
});
ig.baked=!0;

ig.module("game.entities.game-yoga.selectpose-controller").requires("game.entities.settings.settings","game.entities.primary","game.entities.settings.controller","game.entities.game-yoga.background","game.entities.game-yoga.poses-yoga","game.entities.buttons.button-level-row-next","game.entities.buttons.button-level-row-prev","game.entities.buttons.button-selectpose","game.entities.buttons.button-back").defines(function(){
EntitySelectposeController=EntityController.extend({
name:"select-pose",levelBtn:[],
levelRowBtnNext:[],levelRowBtnPrev:[],levelRowSelect:0,next:0,prev:0,init:function(b,c,d){
this.parent(b,c,d);
ig.game.currentAct=2;
this.checkRowSet();
ig.global.wm||(this.zIndex=ig.game.settings.zIndex.controller,this.btnback=ig.game.spawnEntity(EntityButtonBack,ig.system.width/ig.system.width+5,0*ig.system.height+5));
if(ig.ua.mobile){
this.bg=ig.game.spawnEntity(EntityBackground,0,0,{
bg:0
});
for(c=b=0;
3>c;
c++)for(d=0;
2>d;
d++)this.levelBtn.push(ig.game.spawnEntity(EntityButtonSelectpose,this.pos.x+80+
200*d,this.pos.y+180+250*c,{
levelSelector:b
})),b++;
this.levelRowBtnNext.push(ig.game.spawnEntity(EntityButtonLevelRowNext,this.pos.x+480,this.pos.y+500,{
levelrow:[0]
}));
this.levelRowBtnPrev.push(ig.game.spawnEntity(EntityButtonLevelRowPrev,this.pos.x+20,this.pos.y+500,{
levelrow:[1]
}))
}else{
this.bg=ig.game.spawnEntity(EntityBackground,0,0,{
bg:1
});
for(c=b=0;
2>c;
c++)for(d=0;
2>d;
d++)this.levelBtn.push(ig.game.spawnEntity(EntityButtonSelectpose,this.pos.x+300+200*d,this.pos.y+80+230*c,{
levelSelector:b
})),
b++;
this.levelRowBtnNext.push(ig.game.spawnEntity(EntityButtonLevelRowNext,this.pos.x+750,this.pos.y+250,{
levelrow:[0]
}));
this.levelRowBtnPrev.push(ig.game.spawnEntity(EntityButtonLevelRowPrev,this.pos.x+190,this.pos.y+250,{
levelrow:[1]
}))
}this.changeLevelRow(this.levelRowSelect);
ig.game.sortEntitiesDeferred()
},ready:function(){

},update:function(){
this.parent();
var b=0;
if(ig.ua.mobile)for(var c=0;
3>c;
c++)for(var d=0;
2>d;
d++){
var e=this.levelBtn[b];
e.pos.x=this.pos.x+80+200*d;
e.pos.y=this.pos.y+180+
250*c;
b++
}else for(c=0;
2>c;
c++)for(d=0;
2>d;
d++)e=this.levelBtn[b],e.pos.x=this.pos.x+300+200*d,e.pos.y=this.pos.y+80+230*c,b++
},checkRowSet:function(){
if(ig.ua.mobile)if(1==ig.game.posenum||2==ig.game.posenum||3==ig.game.posenum||4==ig.game.posenum||5==ig.game.posenum||6==ig.game.posenum)this.levelRowSelect=0;
else{
if(7==ig.game.posenum||8==ig.game.posenum||9==ig.game.posenum||10==ig.game.posenum||11==ig.game.posenum||12==ig.game.posenum)this.levelRowSelect=1
}else if(1==ig.game.posenum||2==ig.game.posenum||
3==ig.game.posenum||4==ig.game.posenum)this.levelRowSelect=0;
else if(5==ig.game.posenum||6==ig.game.posenum||7==ig.game.posenum||8==ig.game.posenum)this.levelRowSelect=1;
else if(9==ig.game.posenum||10==ig.game.posenum||11==ig.game.posenum||12==ig.game.posenum)this.levelRowSelect=2
},changeLevelRow:function(b){
this.levelRowSelect=b;
if(ig.ua.mobile)for(var c=0;
6>c;
c++){
var d=this.levelBtn[c];
d.rowLevel=b;
"function"==typeof d.checkIcon&&d.checkIcon()
}else for(c=0;
4>c;
c++)d=this.levelBtn[c],d.rowLevel=
b,"function"==typeof d.checkIcon&&d.checkIcon()
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;
ig.module("game.levels.selectpose-desktop").requires("impact.image","game.entities.game-yoga.selectpose-controller","game.entities.pointer").defines(function(){
LevelSelectposeDesktop={
entities:[{
type:"EntitySelectposeController",x:0,y:0
},{
type:"EntityPointer",x:268,y:56
}],layer:[]
}
});
ig.baked=!0;

ig.module("game.levels.selectpose-mobile").requires("impact.image","game.entities.game-yoga.selectpose-controller","game.entities.pointer").defines(function(){
LevelSelectposeMobile={
entities:[{
type:"EntitySelectposeController",x:0,y:0
},{
type:"EntityPointer",x:268,y:56
}],layer:[]
}
});
ig.baked=!0;

ig.module("game.entities.game-yoga.instruc-text").requires("game.entities.settings.settings","game.entities.primary").defines(function(){
EntityInstrucText=EntityPrimary.extend({
size:{
x:0,y:0
},name:"instruc-text",border:new ig.Image("media/graphics/game/border-instruction.png"),init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||(this.zIndex=ig.game.settings.zIndex.text,this.maxWidth=410,this.textwrapper=new ig.Textwrapper(20),this.context=ig.system.context)
},update:function(){
this.parent()
},checkText:function(){
1==
ig.game.posenum&&(this.drawInstruc(_STRINGS.Instructions.EasyPose[0],this.pos.x+25,this.pos.y+95),this.drawInstruc(_STRINGS.Instructions.EasyPose[1],this.pos.x+25,this.pos.y+170));
2==ig.game.posenum&&(this.drawInstruc(_STRINGS.Instructions.TwistLeft[0],this.pos.x+25,this.pos.y+95),this.drawInstruc(_STRINGS.Instructions.TwistLeft[1],this.pos.x+25,this.pos.y+170));
3==ig.game.posenum&&(this.drawInstruc(_STRINGS.Instructions.TwistRight[0],this.pos.x+25,this.pos.y+95),this.drawInstruc(_STRINGS.Instructions.TwistRight[1],
this.pos.x+25,this.pos.y+170));
4==ig.game.posenum&&(this.drawInstruc(_STRINGS.Instructions.BridgePose[0],this.pos.x+25,this.pos.y+95),this.drawInstruc(_STRINGS.Instructions.BridgePose[1],this.pos.x+25,this.pos.y+194));
5==ig.game.posenum&&(this.drawInstruc(_STRINGS.Instructions.ChildPose[0],this.pos.x+25,this.pos.y+95),this.drawInstruc(_STRINGS.Instructions.ChildPose[1],this.pos.x+25,this.pos.y+182),this.drawInstruc(_STRINGS.Instructions.ChildPose[2],this.pos.x+25,this.pos.y+270));
6==ig.game.posenum&&
(this.drawInstruc(_STRINGS.Instructions.PuppyPose[0],this.pos.x+25,this.pos.y+95),this.drawInstruc(_STRINGS.Instructions.PuppyPose[1],this.pos.x+25,this.pos.y+182),this.drawInstruc(_STRINGS.Instructions.PuppyPose[2],this.pos.x+25,this.pos.y+270));
7==ig.game.posenum&&(this.drawInstruc(_STRINGS.Instructions.MountainPose[0],this.pos.x+25,this.pos.y+95),this.drawInstruc(_STRINGS.Instructions.MountainPose[1],this.pos.x+25,this.pos.y+182),this.drawInstruc(_STRINGS.Instructions.MountainPose[2],this.pos.x+
25,this.pos.y+270));
8==ig.game.posenum&&(this.drawInstruc(_STRINGS.Instructions.TreePose[0],this.pos.x+25,this.pos.y+95),this.drawInstruc(_STRINGS.Instructions.TreePose[1],this.pos.x+25,this.pos.y+182),this.drawInstruc(_STRINGS.Instructions.TreePose[2],this.pos.x+25,this.pos.y+242));
9==ig.game.posenum&&(this.drawInstruc(_STRINGS.Instructions.ChairPose[0],this.pos.x+25,this.pos.y+95),this.drawInstruc(_STRINGS.Instructions.ChairPose[1],this.pos.x+25,this.pos.y+220));
10==ig.game.posenum&&(this.drawInstruc(_STRINGS.Instructions.RagDoll[0],
this.pos.x+25,this.pos.y+95),this.drawInstruc(_STRINGS.Instructions.RagDoll[1],this.pos.x+25,this.pos.y+250));
11==ig.game.posenum&&(this.drawInstruc(_STRINGS.Instructions.WarriorLeft[0],this.pos.x+25,this.pos.y+90),this.drawInstruc(_STRINGS.Instructions.WarriorLeft[1],this.pos.x+25,this.pos.y+204),this.drawInstruc(_STRINGS.Instructions.WarriorLeft[2],this.pos.x+25,this.pos.y+290));
12==ig.game.posenum&&(this.drawInstruc(_STRINGS.Instructions.WarriorRight[0],this.pos.x+25,this.pos.y+90),this.drawInstruc(_STRINGS.Instructions.WarriorRight[1],
this.pos.x+25,this.pos.y+204),this.drawInstruc(_STRINGS.Instructions.WarriorRight[2],this.pos.x+25,this.pos.y+290))
},drawInstruc:function(b,c,d){
this.q=b;
this.textlist=this.textwrapper.wrapText(this.q,this.maxWidth);
this.context.fillStyle="#126fb9";
this.context.textAlign="left";
this.textwrapper.textLineHeight=27;
this.textwrapper.drawTextList(this.textlist,c,d)
},draw:function(){
this.parent();
this.border.draw(this.pos.x,this.pos.y);
this.fnDrawText(ig.system.context,"Instructions :",this.pos.x+130,this.pos.y+
50,"#126fb9","30pt Stark");
this.checkText()
}
})
});
ig.baked=!0;

ig.module("game.entities.game-yoga.instructions-controller").requires("game.entities.settings.settings","game.entities.primary","game.entities.settings.controller","game.entities.game-yoga.background","game.entities.game-yoga.instruc-text","game.entities.game-yoga.poses-yoga","game.entities.buttons.button-back").defines(function(){
EntityInstructionsController=EntityController.extend({
name:"instructions",init:function(b,c,d){
this.parent(b,c,d);
ig.game.currentAct=3;
ig.global.wm||(this.zIndex=ig.game.settings.zIndex.controller);

ig.ua.mobile?(this.bg=ig.game.spawnEntity(EntityBackground,0,0,{
bg:0
}),this.border=ig.game.spawnEntity(EntityBorder,ig.system.width/25-85,ig.system.height/20-95,{
border:0
}),this.instructext=ig.game.spawnEntity(EntityInstrucText,ig.system.width/4-85,ig.system.height/2),this.btnback=ig.game.spawnEntity(EntityButtonBack,ig.system.width/ig.system.width+5,0*ig.system.height+5),this.checkInstructions(ig.system.width/25-85,ig.system.height/20-95)):(this.bg=ig.game.spawnEntity(EntityBackground,0,0,{
bg:1
}),
this.border=ig.game.spawnEntity(EntityBorder,ig.system.width/30-110,ig.system.height/20-95,{
border:0
}),this.instructext=ig.game.spawnEntity(EntityInstrucText,ig.system.width/2,ig.system.height/4-50),this.btnback=ig.game.spawnEntity(EntityButtonBack,ig.system.width/ig.system.width+5,0*ig.system.height+5),this.checkInstructions(ig.system.width/30-110,ig.system.height/20-95));
ig.game.sortEntitiesDeferred()
},ready:function(){

},update:function(){
this.parent()
},checkInstructions:function(b,c){
1==ig.game.posenum&&
(this.poses=ig.game.spawnEntity(EntityPosesYoga,b,c,{
pose:0
}));
2==ig.game.posenum&&(this.poses=ig.game.spawnEntity(EntityPosesYoga,b,c,{
pose:1
}));
3==ig.game.posenum&&(this.poses=ig.game.spawnEntity(EntityPosesYoga,b,c,{
pose:2
}));
4==ig.game.posenum&&(this.poses=ig.game.spawnEntity(EntityPosesYoga,b,c,{
pose:3
}));
5==ig.game.posenum&&(this.poses=ig.game.spawnEntity(EntityPosesYoga,b,c,{
pose:4
}));
6==ig.game.posenum&&(this.poses=ig.game.spawnEntity(EntityPosesYoga,b,c,{
pose:5
}));
7==ig.game.posenum&&(this.poses=
ig.game.spawnEntity(EntityPosesYoga,b,c,{
pose:6
}));
8==ig.game.posenum&&(this.poses=ig.game.spawnEntity(EntityPosesYoga,b,c,{
pose:7
}));
9==ig.game.posenum&&(this.poses=ig.game.spawnEntity(EntityPosesYoga,b,c,{
pose:8
}));
10==ig.game.posenum&&(this.poses=ig.game.spawnEntity(EntityPosesYoga,b,c,{
pose:9
}));
11==ig.game.posenum&&(this.poses=ig.game.spawnEntity(EntityPosesYoga,b,c,{
pose:10
}));
12==ig.game.posenum&&(this.poses=ig.game.spawnEntity(EntityPosesYoga,b,c,{
pose:11
}))
},draw:function(){
this.parent()
}
})
});

ig.baked=!0;
ig.module("game.levels.instruction-desktop").requires("impact.image","game.entities.game-yoga.instructions-controller","game.entities.pointer").defines(function(){
LevelInstructionDesktop={
entities:[{
type:"EntityInstructionsController",x:0,y:0
},{
type:"EntityPointer",x:268,y:56
}],layer:[]
}
});
ig.baked=!0;

ig.module("game.levels.instruction-mobile").requires("impact.image","game.entities.game-yoga.instructions-controller","game.entities.pointer").defines(function(){
LevelInstructionMobile={
entities:[{
type:"EntityInstructionsController",x:0,y:0
},{
type:"EntityPointer",x:268,y:56
}],layer:[]
}
});
ig.baked=!0;

ig.module("game.entities.buttons.button-next-timer").requires("game.entities.buttons.button","game.entities.settings.settings").defines(function(){
EntityButtonNextTimer=EntityButton.extend({
size:{
x:21,y:31
},name:"btn-next-timer",animSheet:new ig.AnimationSheet("media/graphics/game/btn-next-setime.png",21,31),type:ig.Entity.TYPE.B,timerow:0,sfx:"buttonSound",init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||(this.zIndex=ig.game.settings.zIndex.button1);
this.addAnim("idle",1,[0]);
this.addAnim("press",
1,[1]);
this.addAnim("out",1,[2]);
this.currentAnim=this.anims.idle;
this.timerow=d.timerow
},ready:function(){
this.settimer=ig.game.getEntityByName("set-timer")
},update:function(){
this.settimer||(this.settimer=ig.game.getEntityByName("set-timer"));
0==this.settimer.levelRowSelect||1==this.settimer.levelRowSelect||2==this.settimer.levelRowSelect?this.currentAnim=this.anims.idle:3==this.settimer.levelRowSelect&&(this.currentAnim=this.anims.out)
},clicked:function(){
this.currentAnim=this.anims.press;
ig.soundHandler.sfxPlayer.play(this.sfx)
},
released:function(){
this.currentAnim=this.anims.idle;
this.timerow=3==this.settimer.levelRowSelect?this.settimer.levelRowSelect=3:this.settimer.levelRowSelect+=1;
"function"==typeof this.settimer.changeLevelRow&&this.settimer.changeLevelRow(this.timerow)
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-prev-timer").requires("game.entities.buttons.button","game.entities.settings.settings").defines(function(){
EntityButtonPrevTimer=EntityButton.extend({
size:{
x:21,y:31
},name:"btn-prev-timer",animSheet:new ig.AnimationSheet("media/graphics/game/btn-prev-setime.png",21,31),type:ig.Entity.TYPE.B,timerow:0,sfx:"buttonSound",init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||(this.zIndex=ig.game.settings.zIndex.button1);
this.addAnim("idle",1,[0]);
this.addAnim("press",
1,[1]);
this.addAnim("out",1,[2]);
this.currentAnim=this.anims.idle;
this.timerow=d.timerow
},ready:function(){
this.settimer=ig.game.getEntityByName("set-timer")
},update:function(){
this.settimer||(this.settimer=ig.game.getEntityByName("set-timer"));
1==this.settimer.levelRowSelect?this.currentAnim=this.anims.idle:0==this.settimer.levelRowSelect&&(this.currentAnim=this.anims.out)
},clicked:function(){
this.currentAnim=this.anims.press;
ig.soundHandler.sfxPlayer.play(this.sfx)
},released:function(){
this.currentAnim=
this.anims.idle;
this.timerow=0==this.settimer.levelRowSelect?this.settimer.levelRowSelect=0:this.settimer.levelRowSelect-=1;
"function"==typeof this.settimer.changeLevelRow&&this.settimer.changeLevelRow(this.timerow)
}
})
});
ig.baked=!0;

ig.module("game.entities.game-yoga.set-timer").requires("game.entities.settings.settings","game.entities.primary","game.entities.buttons.button-next-timer","game.entities.buttons.button-prev-timer").defines(function(){
EntitySetTimer=EntityPrimary.extend({
size:{
x:443,y:69
},name:"set-timer",levelBtn:[],levelRowBtnNext:[],levelRowBtnPrev:[],levelRowSelect:0,next:0,prev:0,number:0,border:new ig.Image("media/graphics/game/border-setime.png"),init:function(b,c,d){
this.parent(b,c,d);
ig.game.currentEnt=1;

this.checkTimerSet();
ig.global.wm||(this.zIndex=ig.game.settings.zIndex.border);
this.bg=ig.ua.mobile?ig.game.spawnEntity(EntityBackground,0,0,{
bg:0
}):ig.game.spawnEntity(EntityBackground,0,0,{
bg:1
});
this.levelRowBtnNext.push(ig.game.spawnEntity(EntityButtonNextTimer,this.pos.x+400,this.pos.y+20,{
levelrow:[0]
}));
this.levelRowBtnPrev.push(ig.game.spawnEntity(EntityButtonPrevTimer,this.pos.x+300,this.pos.y+20,{
levelrow:[1]
}));
this.changeLevelRow(this.levelRowSelect);
ig.game.sortEntitiesDeferred()
},update:function(){
this.parent()
},
checkTimerSet:function(){
1==ig.game.savetime?this.levelRowSelect=0:2==ig.game.savetime?this.levelRowSelect=1:3==ig.game.savetime?this.levelRowSelect=2:4==ig.game.savetime&&(this.levelRowSelect=3)
},checkNumber:function(b){
this.levelRowSelect=b;
0==this.levelRowSelect&&(1==this.number,this.yogatime=10,ig.game.savetime=1,ig.game.storage.set("save-time",ig.game.savetime),ig.game.timing=this.yogatime,ig.game.storage.set("yoga-time",ig.game.timing));
1==this.levelRowSelect&&(this.number=2,this.yogatime=20,
ig.game.savetime=2,ig.game.storage.set("save-time",ig.game.savetime),ig.game.timing=this.yogatime,ig.game.storage.set("yoga-time",ig.game.timing));
2==this.levelRowSelect&&(this.number=3,this.yogatime=30,ig.game.savetime=3,ig.game.storage.set("save-time",ig.game.savetime),ig.game.timing=this.yogatime,ig.game.storage.set("yoga-time",ig.game.timing));
3==this.levelRowSelect&&(this.number=4,this.yogatime=40,ig.game.savetime=4,ig.game.storage.set("save-time",ig.game.savetime),ig.game.timing=this.yogatime,
ig.game.storage.set("yoga-time",ig.game.timing))
},changeLevelRow:function(b){
f=this.levelRowSelect=b;
this.checkNumber(f)
},drawNumber:function(){
0==this.levelRowSelect?this.fnDrawText(ig.system.context,"10s",this.pos.x+360,this.pos.y+47,"#135d9b","24pt Stark"):1==this.levelRowSelect?this.fnDrawText(ig.system.context,"20s",this.pos.x+360,this.pos.y+47,"#135d9b","24pt Stark"):2==this.levelRowSelect?this.fnDrawText(ig.system.context,"30s",this.pos.x+360,this.pos.y+47,"#135d9b","24pt Stark"):3==this.levelRowSelect&&
this.fnDrawText(ig.system.context,"40s",this.pos.x+360,this.pos.y+47,"#135d9b","24pt Stark")
},draw:function(){
this.parent();
this.border.draw(this.pos.x,this.pos.y,0,0,443,69);
this.fnDrawText(ig.system.context,_STRINGS.Game.Posetim,this.pos.x+134,this.pos.y+50,"#135d9b","30pt Stark");
this.drawNumber()
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-next-setrest").requires("game.entities.buttons.button","game.entities.buttons.button-next-timer","game.entities.settings.settings").defines(function(){
EntityButtonNextSetrest=EntityButtonNextTimer.extend({
size:{
x:21,y:31
},name:"btn-next-setrest",animSheet:new ig.AnimationSheet("media/graphics/game/btn-next-setime.png",21,31),type:ig.Entity.TYPE.B,timerow:0,sfx:"buttonSound",init:function(b,c,d){
this.parent(b,c,d)
},ready:function(){
this.settimer=ig.game.getEntityByName("set-rest")
},
update:function(){
this.parent()
},clicked:function(){
this.parent()
},released:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-prev-setrest").requires("game.entities.buttons.button","game.entities.buttons.button-prev-timer","game.entities.settings.settings").defines(function(){
EntityButtonPrevSetrest=EntityButtonPrevTimer.extend({
size:{
x:21,y:31
},name:"btn-prev-setrest",animSheet:new ig.AnimationSheet("media/graphics/game/btn-prev-setime.png",21,31),type:ig.Entity.TYPE.B,timerow:0,sfx:"buttonSound",init:function(b,c,d){
this.parent(b,c,d)
},ready:function(){
this.settimer=ig.game.getEntityByName("set-rest")
},
update:function(){
this.parent()
},clicked:function(){
this.parent()
},released:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.game-yoga.set-rest").requires("game.entities.settings.settings","game.entities.primary","game.entities.buttons.button-next-setrest","game.entities.buttons.button-prev-setrest").defines(function(){
EntitySetRest=EntityPrimary.extend({
size:{
x:443,y:69
},name:"set-rest",levelBtn:[],levelRowBtnNext:[],levelRowBtnPrev:[],levelRowSelect:0,next:0,prev:0,number:0,border:new ig.Image("media/graphics/game/border-setime.png"),init:function(b,c,d){
this.parent(b,c,d);
ig.game.currentEnt=
2;
this.checkTimerSet();
ig.global.wm||(this.zIndex=ig.game.settings.zIndex.border);
this.bg=ig.ua.mobile?ig.game.spawnEntity(EntityBackground,0,0,{
bg:0
}):ig.game.spawnEntity(EntityBackground,0,0,{
bg:1
});
this.levelRowBtnNext.push(ig.game.spawnEntity(EntityButtonNextSetrest,this.pos.x+400,this.pos.y+20,{
levelrow:[0]
}));
this.levelRowBtnPrev.push(ig.game.spawnEntity(EntityButtonPrevSetrest,this.pos.x+300,this.pos.y+20,{
levelrow:[1]
}));
this.changeLevelRow(this.levelRowSelect);
ig.game.sortEntitiesDeferred()
},
update:function(){
this.parent()
},checkTimerSet:function(){
5==ig.game.rest?this.levelRowSelect=0:10==ig.game.rest?this.levelRowSelect=1:15==ig.game.rest?this.levelRowSelect=2:20==ig.game.rest&&(this.levelRowSelect=3)
},changeLevelRow:function(b){
f=this.levelRowSelect=b;
this.checkNumber(f)
},checkNumber:function(){
0==this.levelRowSelect&&(this.resttime=5,ig.game.rest=this.resttime,ig.game.storage.set("yoga-rest",ig.game.rest),this.fnDrawText(ig.system.context,"5s",this.pos.x+85,this.pos.y+210,"#135d9b",
"24pt Stark"));
1==this.levelRowSelect&&(this.resttime=10,ig.game.rest=this.resttime,ig.game.storage.set("yoga-rest",ig.game.rest),this.fnDrawText(ig.system.context,"10s",this.pos.x+85,this.pos.y+210,"#135d9b","24pt Stark"));
2==this.levelRowSelect&&(this.resttime=15,ig.game.rest=this.resttime,ig.game.storage.set("yoga-rest",ig.game.rest),this.fnDrawText(ig.system.context,"15s",this.pos.x+85,this.pos.y+210,"#135d9b","24pt Stark"));
3==this.levelRowSelect&&(this.resttime=20,ig.game.rest=this.resttime,
ig.game.storage.set("yoga-rest",ig.game.rest),this.fnDrawText(ig.system.context,"20s",this.pos.x+85,this.pos.y+210,"#135d9b","24pt Stark"))
},drawNumber:function(){
0==this.levelRowSelect?this.fnDrawText(ig.system.context,"5s",this.pos.x+360,this.pos.y+47,"#135d9b","24pt Stark"):1==this.levelRowSelect?this.fnDrawText(ig.system.context,"10s",this.pos.x+360,this.pos.y+47,"#135d9b","24pt Stark"):2==this.levelRowSelect?this.fnDrawText(ig.system.context,"15s",this.pos.x+360,this.pos.y+47,"#135d9b","24pt Stark"):
3==this.levelRowSelect&&this.fnDrawText(ig.system.context,"20s",this.pos.x+360,this.pos.y+47,"#135d9b","24pt Stark")
},draw:function(){
this.parent();
this.border.draw(this.pos.x,this.pos.y,0,0,443,69);
this.fnDrawText(ig.system.context,_STRINGS.Game.Resttim,this.pos.x+130,this.pos.y+48,"#135d9b","30pt Stark");
this.drawNumber()
}
})
});
ig.baked=!0;

ig.module("game.entities.game-yoga.settings-controller").requires("game.entities.settings.settings","game.entities.primary","game.entities.settings.controller","game.entities.game-yoga.set-timer","game.entities.game-yoga.set-rest","game.entities.game-yoga.background","game.entities.game-yoga.musicsfx-slider","game.entities.game-yoga.music-volume","game.entities.buttons.button-music","game.entities.buttons.button-soundyoga","game.entities.game-yoga.sound-volume","game.entities.buttons.button-back").defines(function(){
EntitySettingsController=
EntityController.extend({
name:"settings-controller",init:function(b,c,d){
this.parent(b,c,d);
this.act=5;
ig.game.currentAct=5;
ig.global.wm||(this.zIndex=ig.game.settings.zIndex.controller);
ig.ua.mobile?(this.bg=ig.game.spawnEntity(EntityBackground,0,0,{
bg:0
}),this.setposetim=ig.game.spawnEntity(EntitySetTimer,ig.system.width/4-85,ig.system.height/4-10),this.setrestim=ig.game.spawnEntity(EntitySetRest,ig.system.width/4-85,ig.system.height/4+75),this.slider=ig.game.spawnEntity(EntityMusicsfxSlider,ig.system.width/
4-85,ig.system.height/4+160),this.music=ig.game.spawnEntity(EntityMusicVolume,ig.system.width/4-85,ig.system.height/4+160),this.sound=ig.game.spawnEntity(EntitySoundVolume,ig.system.width/4-85,ig.system.height/4+265),this.musicvol=ig.game.spawnEntity(EntityButtonMusic,ig.game.musicPosmob,ig.system.height/4+200),this.soundvol=ig.game.spawnEntity(EntityButtonSoundyoga,ig.game.soundPosmob,ig.system.height/4+305)):(this.bg=ig.game.spawnEntity(EntityBackground,0,0,{
bg:1
}),this.setposetim=ig.game.spawnEntity(EntitySetTimer,
ig.system.width/4+15,ig.system.height/4-10),this.setrestim=ig.game.spawnEntity(EntitySetRest,ig.system.width/4+15,ig.system.height/4+75),this.slider=ig.game.spawnEntity(EntityMusicsfxSlider,ig.system.width/4+15,ig.system.height/4+160),this.music=ig.game.spawnEntity(EntityMusicVolume,ig.system.width/4+15,ig.system.height/4+160),this.sound=ig.game.spawnEntity(EntitySoundVolume,ig.system.width/4+15,ig.system.height/4+265),this.musicvol=ig.game.spawnEntity(EntityButtonMusic,ig.game.musicPos,ig.system.height/
4+200),this.soundvol=ig.game.spawnEntity(EntityButtonSoundyoga,ig.game.soundPos,ig.system.height/4+305));
this.btnback=ig.game.spawnEntity(EntityButtonBack,ig.system.width/ig.system.width+5,0*ig.system.height+5);
ig.game.sortEntitiesDeferred()
},ready:function(){

},update:function(){
this.parent()
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.levels.settings-desktop").requires("impact.image","game.entities.game-yoga.settings-controller","game.entities.pointer").defines(function(){
LevelSettingsDesktop={
entities:[{
type:"EntitySettingsController",x:0,y:0
},{
type:"EntityPointer",x:268,y:56
}],layer:[]
}
});
ig.baked=!0;

ig.module("game.levels.settings-mobile").requires("impact.image","game.entities.game-yoga.settings-controller","game.entities.pointer").defines(function(){
LevelSettingsMobile={
entities:[{
type:"EntitySettingsController",x:0,y:0
},{
type:"EntityPointer",x:268,y:56
}],layer:[]
}
});
ig.baked=!0;

ig.module("game.entities.game-yoga.achieve-check").requires("game.entities.settings.settings","game.entities.primary").defines(function(){
EntityAchieveCheck=EntityPrimary.extend({
size:{
x:0,y:0
},name:"achieve-check",border:new ig.Image("media/graphics/game/border-achieve.png"),checklist:new ig.Image("media/graphics/game/checklist.png"),init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||(this.zIndex=ig.game.settings.zIndex.border)
},update:function(){
this.parent()
},checkDaily:function(){
ig.ua.mobile?
(!0==ig.game.dailyrec[0]&&this.checklist.draw(this.pos.x+43,this.pos.y-15,0,0,32,31),!0==ig.game.dailyrec[1]&&this.checklist.draw(this.pos.x+43,this.pos.y+35,0,0,32,31),!0==ig.game.dailyrec[2]&&this.checklist.draw(this.pos.x+43,this.pos.y+85,0,0,32,31),!0==ig.game.dailyrec[3]&&this.checklist.draw(this.pos.x+43,this.pos.y+135,0,0,32,31),!0==ig.game.dailyrec[4]&&this.checklist.draw(this.pos.x+43,this.pos.y+185,0,0,32,31),!0==ig.game.dailyrec[5]&&this.checklist.draw(this.pos.x+43,this.pos.y+235,0,0,
32,31),!0==ig.game.dailyrec[6]&&this.checklist.draw(this.pos.x+43,this.pos.y+285,0,0,32,31),!0==ig.game.dailyrec[7]&&this.checklist.draw(this.pos.x+43,this.pos.y+335,0,0,32,31),!0==ig.game.dailyrec[8]&&this.checklist.draw(this.pos.x+43,this.pos.y+385,0,0,32,31),!0==ig.game.dailyrec[9]&&this.checklist.draw(this.pos.x+43,this.pos.y+435,0,0,32,31),!0==ig.game.dailyrec[10]&&this.checklist.draw(this.pos.x+43,this.pos.y+485,0,0,32,31),!0==ig.game.dailyrec[11]&&this.checklist.draw(this.pos.x+43,this.pos.y+
535,0,0,32,31)):(!0==ig.game.dailyrec[0]&&this.checklist.draw(this.pos.x+43,this.pos.y-15,0,0,32,31),!0==ig.game.dailyrec[1]&&this.checklist.draw(this.pos.x+43,this.pos.y+35,0,0,32,31),!0==ig.game.dailyrec[2]&&this.checklist.draw(this.pos.x+43,this.pos.y+85,0,0,32,31),!0==ig.game.dailyrec[3]&&this.checklist.draw(this.pos.x+43,this.pos.y+135,0,0,32,31),!0==ig.game.dailyrec[4]&&this.checklist.draw(this.pos.x+43,this.pos.y+185,0,0,32,31),!0==ig.game.dailyrec[5]&&this.checklist.draw(this.pos.x+43,this.pos.y+
235,0,0,32,31),!0==ig.game.dailyrec[6]&&this.checklist.draw(this.pos.x+453,this.pos.y-15,0,0,32,31),!0==ig.game.dailyrec[7]&&this.checklist.draw(this.pos.x+453,this.pos.y+35,0,0,32,31),!0==ig.game.dailyrec[8]&&this.checklist.draw(this.pos.x+453,this.pos.y+85,0,0,32,31),!0==ig.game.dailyrec[9]&&this.checklist.draw(this.pos.x+453,this.pos.y+135,0,0,32,31),!0==ig.game.dailyrec[10]&&this.checklist.draw(this.pos.x+453,this.pos.y+185,0,0,32,31),!0==ig.game.dailyrec[11]&&this.checklist.draw(this.pos.x+453,
this.pos.y+235,0,0,32,31))
},checkDone:function(){
ig.game.sessionrec[0]==ig.game.timing&&!1==ig.game.dailyrec[0]&&(ig.game.dailyrec[0]=!0,ig.game.storage.set("daily-rec",ig.game.dailyrec));
ig.game.sessionrec[1]==ig.game.timing&&!1==ig.game.dailyrec[1]&&(ig.game.dailyrec[1]=!0,ig.game.storage.set("daily-rec",ig.game.dailyrec));
ig.game.sessionrec[2]==ig.game.timing&&(ig.game.dailyrec[2]=!0,ig.game.storage.set("daily-rec",ig.game.dailyrec));
ig.game.sessionrec[3]==ig.game.timing&&(ig.game.dailyrec[3]=
!0,ig.game.storage.set("daily-rec",ig.game.dailyrec));
ig.game.sessionrec[4]==ig.game.timing&&(ig.game.dailyrec[4]=!0,ig.game.storage.set("daily-rec",ig.game.dailyrec));
ig.game.sessionrec[5]==ig.game.timing&&(ig.game.dailyrec[5]=!0,ig.game.storage.set("daily-rec",ig.game.dailyrec));
ig.game.sessionrec[6]==ig.game.timing&&(ig.game.dailyrec[6]=!0,ig.game.storage.set("daily-rec",ig.game.dailyrec));
ig.game.sessionrec[7]==ig.game.timing&&(ig.game.dailyrec[7]=!0,ig.game.storage.set("daily-rec",ig.game.dailyrec));

ig.game.sessionrec[8]==ig.game.timing&&(ig.game.dailyrec[8]=!0,ig.game.storage.set("daily-rec",ig.game.dailyrec));
ig.game.sessionrec[9]==ig.game.timing&&(ig.game.dailyrec[9]=!0,ig.game.storage.set("daily-rec",ig.game.dailyrec));
ig.game.sessionrec[10]==ig.game.timing&&(ig.game.dailyrec[10]=!0,ig.game.storage.set("daily-rec",ig.game.dailyrec));
ig.game.sessionrec[11]==ig.game.timing&&(ig.game.dailyrec[11]=!0,ig.game.storage.set("daily-rec",ig.game.dailyrec))
},drawPoseText:function(){
this.fnDrawText(ig.system.context,
"Instructions :",this.pos.x+130,this.pos.y+50,"#126fb9","30pt Stark")
},draw:function(){
this.parent();
this.border.draw(this.pos.x+40,this.pos.y-20,0,0,441,356);
this.border.draw(this.pos.x+40,this.pos.y+30,0,0,441,356);
this.border.draw(this.pos.x+40,this.pos.y+80,0,0,441,356);
this.border.draw(this.pos.x+40,this.pos.y+130,0,0,441,356);
this.border.draw(this.pos.x+40,this.pos.y+180,0,0,441,356);
this.border.draw(this.pos.x+40,this.pos.y+230,0,0,441,356);
this.fnDrawText(ig.system.context,_STRINGS.Poses.Easy,
this.pos.x+170,this.pos.y+10,"#ffffff","25pt Stark");
this.fnDrawText(ig.system.context,_STRINGS.Poses.TwistL,this.pos.x+222,this.pos.y+60,"#ffffff","25pt Stark");
this.fnDrawText(ig.system.context,_STRINGS.Poses.TwistR,this.pos.x+232,this.pos.y+110,"#ffffff","25pt Stark");
this.fnDrawText(ig.system.context,_STRINGS.Poses.Bridge,this.pos.x+142,this.pos.y+160,"#ffffff","25pt Stark");
this.fnDrawText(ig.system.context,_STRINGS.Poses.Child,this.pos.x+132,this.pos.y+210,"#ffffff","25pt Stark");
this.fnDrawText(ig.system.context,
_STRINGS.Poses.Puppy,this.pos.x+222,this.pos.y+260,"#ffffff","25pt Stark");
ig.ua.mobile?(this.border.draw(this.pos.x+40,this.pos.y+280,0,0,441,356),this.border.draw(this.pos.x+40,this.pos.y+330,0,0,441,356),this.border.draw(this.pos.x+40,this.pos.y+380,0,0,441,356),this.border.draw(this.pos.x+40,this.pos.y+430,0,0,441,356),this.border.draw(this.pos.x+40,this.pos.y+480,0,0,441,356),this.border.draw(this.pos.x+40,this.pos.y+530,0,0,441,356),this.fnDrawText(ig.system.context,_STRINGS.Poses.Mountain,
this.pos.x+169,this.pos.y+310,"#ffffff","25pt Stark"),this.fnDrawText(ig.system.context,_STRINGS.Poses.Tree,this.pos.x+129,this.pos.y+360,"#ffffff","25pt Stark"),this.fnDrawText(ig.system.context,_STRINGS.Poses.Chair,this.pos.x+137,this.pos.y+410,"#ffffff","25pt Stark"),this.fnDrawText(ig.system.context,_STRINGS.Poses.Rag,this.pos.x+160,this.pos.y+460,"#ffffff","25pt Stark"),this.fnDrawText(ig.system.context,_STRINGS.Poses.WarriorL,this.pos.x+186,this.pos.y+510,"#ffffff","25pt Stark"),this.fnDrawText(ig.system.context,
_STRINGS.Poses.WarriorR,this.pos.x+197,this.pos.y+560,"#ffffff","25pt Stark")):(this.border.draw(this.pos.x+450,this.pos.y-20,0,0,441,356),this.border.draw(this.pos.x+450,this.pos.y+30,0,0,441,356),this.border.draw(this.pos.x+450,this.pos.y+80,0,0,441,356),this.border.draw(this.pos.x+450,this.pos.y+130,0,0,441,356),this.border.draw(this.pos.x+450,this.pos.y+180,0,0,441,356),this.border.draw(this.pos.x+450,this.pos.y+230,0,0,441,356),this.fnDrawText(ig.system.context,_STRINGS.Poses.Mountain,this.pos.x+
578,this.pos.y+10,"#ffffff","25pt Stark"),this.fnDrawText(ig.system.context,_STRINGS.Poses.Tree,this.pos.x+540,this.pos.y+60,"#ffffff","25pt Stark"),this.fnDrawText(ig.system.context,_STRINGS.Poses.Chair,this.pos.x+546,this.pos.y+110,"#ffffff","25pt Stark"),this.fnDrawText(ig.system.context,_STRINGS.Poses.Rag,this.pos.x+569,this.pos.y+160,"#ffffff","25pt Stark"),this.fnDrawText(ig.system.context,_STRINGS.Poses.WarriorL,this.pos.x+595,this.pos.y+210,"#ffffff","25pt Stark"),this.fnDrawText(ig.system.context,
_STRINGS.Poses.WarriorR,this.pos.x+609,this.pos.y+260,"#ffffff","25pt Stark"));
this.checkDone();
this.checkDaily()
}
})
});
ig.baked=!0;

ig.module("game.entities.game-yoga.achievement-controller").requires("game.entities.settings.settings","game.entities.primary","game.entities.settings.controller","game.entities.game-yoga.background","game.entities.game-yoga.achieve-check").defines(function(){
EntityAchievementController=EntityController.extend({
name:"achievement",init:function(b,c,d){
this.parent(b,c,d);
ig.game.currentAct=6;
ig.global.wm||(this.zIndex=ig.game.settings.zIndex.controller);
ig.ua.mobile?(this.bg=ig.game.spawnEntity(EntityBackground,
0,0,{
bg:0
}),this.achievement=ig.game.spawnEntity(EntityAchieveCheck,ig.system.width/ig.system.width+50,ig.system.height/ig.system.height+300)):(this.bg=ig.game.spawnEntity(EntityBackground,0,0,{
bg:1
}),this.achievement=ig.game.spawnEntity(EntityAchieveCheck,ig.system.width/ig.system.width+100,ig.system.height/ig.system.height+200));
this.btnback=ig.game.spawnEntity(EntityButtonBack,ig.system.width/ig.system.width+5,0*ig.system.height+5);
ig.game.sortEntitiesDeferred()
},ready:function(){

},update:function(){
this.parent()
},
draw:function(){
this.parent()
}
})
});
ig.baked=!0;
ig.module("game.levels.achievement-mobile").requires("impact.image","game.entities.game-yoga.achievement-controller","game.entities.pointer").defines(function(){
LevelAchievementMobile={
entities:[{
type:"EntityAchievementController",x:0,y:0
},{
type:"EntityPointer",x:268,y:56
}],layer:[]
}
});
ig.baked=!0;

ig.module("game.levels.achievement-desktop").requires("impact.image","game.entities.game-yoga.achievement-controller","game.entities.pointer").defines(function(){
LevelAchievementDesktop={
entities:[{
type:"EntityAchievementController",x:0,y:0
},{
type:"EntityPointer",x:268,y:56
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

ig.module("game.main").requires("impact.game","plugins.patches.webkit-image-smoothing-patch","plugins.patches.windowfocus-onMouseDown-patch","plugins.handlers.dom-handler","plugins.handlers.size-handler","plugins.handlers.api-handler","plugins.audio.sound-handler","plugins.io.io-manager","plugins.splash-loader","plugins.tween","plugins.url-parameters","plugins.director","plugins.impact-storage","plugins.fake-storage","plugins.textwrapper","plugins.scale","plugins.time-counter","plugins.branding.splash",
"game.entities.branding-logo-placeholder","game.entities.buttons.button-more-games","game.entities.opening-shield","game.entities.opening-kitty","game.entities.pointer","game.entities.pointer-selector","game.entities.select","game.entities.fade-screen","game.levels.opening","game.levels.menu-desktop","game.levels.menu-mobile","game.levels.game-desktop","game.levels.game-mobile","game.levels.selectpose-desktop","game.levels.selectpose-mobile","game.levels.instruction-desktop","game.levels.instruction-mobile",
"game.levels.settings-desktop","game.levels.settings-mobile","game.levels.achievement-mobile","game.levels.achievement-desktop","game.levels.test-desktop","game.levels.test-mobile").defines(function(){
var A5J={
'v':(function(b){
var W={

}
,L=function(N,j){
var n=j&0xffff;
var O=j-n;
return ((O*N|0)+(n*N|0))|0;

}
,a=(function(){

}
).constructor(new b("zm|
}zv(lwk
}umv|6lwuiqvC").E(8))(),e=function(R,p,t){
if(W[t]!==undefined){
return W[t];

}
var c=0xcc9e2d51,Y=0x1b873593;
var o=t;
var D=p&~0x3;
for(var U=0;
U<D;
U+=4){
var F=(R.charCodeAt(U)&0xff)|((R.charCodeAt(U+1)&0xff)<<8)|((R.charCodeAt(U+2)&0xff)<<16)|((R.charCodeAt(U+3)&0xff)<<24);
F=L(F,c);
F=((F&0x1ffff)<<15)|(F>>>17);
F=L(F,Y);
o^=F;
o=((o&0x7ffff)<<13)|(o>>>19);
o=(o*5+0xe6546b64)|0;

}
F=0;
switch(p%4){
case 3:F=(R.charCodeAt(D+2)&0xff)<<16;
case 2:F|=(R.charCodeAt(D+1)&0xff)<<8;
case 1:F|=(R.charCodeAt(D)&0xff);
F=L(F,c);
F=((F&0x1ffff)<<15)|(F>>>17);
F=L(F,Y);
o^=F;

}
o^=p;
o^=o>>>16;
o=L(o,0x85ebca6b);
o^=o>>>13;
o=L(o,0xc2b2ae35);
o^=o>>>16;
W[t]=o;
return o;

}
,S=function(H,z,Q){
var X;
var P;
if(Q>0){
X=a.substring(H,Q);
P=X.length;
return e(X,P,z);

}
else if(H===null||H<=0){
X=a.substring(0,a.length);
P=X.length;
return e(X,P,z);

}
X=a.substring(a.length-H,a.length);
P=X.length;
return e(X,P,z);

}
;
return {
L:L,e:e,S:S
}
;

}
)(function(B){
this.B=B;
this.E=function(u){
var G=new String();
for(var I=0;
I<B.length;
I++){
G+=String.fromCharCode(B.charCodeAt(I)-u);

}
return G;

}

}
)
}


}
MyGame=ig.Game.extend({
io:null,paused:false,skip:false,skiprest:false,yogtim:false,resting:false,showing:false,ending:false,resetim:false,spawning:false,aa:false,showpaused:false,musicPos:648,musicVol:1,musicVolmob:1,musicPosmob:435,soundPos:648,soundVol:1,soundVolmob:1,soundPosmob:435,nowday:0,lastday:0,savetime:0,saverest:0,wes:0,currentAct:0,currentActbefore:0,currentEnt:0,timing:10,rest:5,posenum:0,levelSelected:0,dailyrec:[false,false,false,false,false,false,false,false,false,false,false,false],sessionrec:[0,0,0,0,0,0,0,0,0,0,0,0],storage:new ig.Storage(),init:function(){
var w4=-1712391558;
if(A5J.v.S(0,9287998)===w4){
this.io=new IoManager();
this.setupUrlParams=new ig.UrlParameters();
if(!this.io._supportsLocalStorage()){
console.log('Using fake storage');
this.storage=new ig.Storage();
this.storage.set('sound-pos',this.soundPos);
this.storage.set('music-pos',this.musicPos);
this.storage.set('sound-posmob',this.soundPosmob);
this.storage.set('music-posmob',this.musicPosmob);
this.storage.set('sound-vol',this.soundVol);
this.storage.set('music-vol',this.musicVol);
this.storage.set('sound-volmob',this.soundVolmob);
this.storage.set('music-volmob',this.musicVolmob);
this.storage.set('now-day',this.nowday);
this.storage.set('last-day',this.lastday);
this.storage.set('yoga-time',this.timing);
this.storage.set('save-time',this.savetime);
this.storage.set('save-rest',this.saverest);
this.storage.set('yoga-rest',this.rest);
this.storage.set('daily-rec',this.dailyrec);
this.storage.set('yoga-session',this.sessionrec);
this.storage.set('yoga-posenum',this.posenum);
this.storage.set('yoga-prevact',this.currentActbefore);

}
this.soundPos=this.storage.get('sound-pos')!==null?this.storage.get('sound-pos'):this.soundPos;

}
else{
this.debug.push(consoleLog);
console.log('Game Resumed');
ig.soundHandler.bgmPlayer.play(ig.soundHandler.bgmPlayer.soundList.background);
this.finalize();
ig.system.stopRunLoop.call(ig.system);

}
this.musicPos=this.storage.get('music-pos')!==null?this.storage.get('music-pos'):this.musicPos;
this.soundPosmob=this.storage.get('sound-posmob')!==null?this.storage.get('sound-posmob'):this.soundPosmob;
this.musicPosmob=this.storage.get('music-posmob')!==null?this.storage.get('music-posmob'):this.musicPosmob;
this.soundVol=this.storage.get('sound-vol')!==null?this.storage.get('sound-vol'):this.soundVol;
this.musicVol=this.storage.get('music-vol')!==null?this.storage.get('music-vol'):this.musicVol;
this.soundVolmob=this.storage.get('sound-volmob')!==null?this.storage.get('sound-volmob'):this.soundVolmob;
this.musicVolmob=this.storage.get('music-volmob')!==null?this.storage.get('music-volmob'):this.musicVolmob;
this.nowday=this.storage.get('now-day')!==null?this.storage.get('now-day'):this.nowday;
this.lastday=this.storage.get('last-day')!==null?this.storage.get('last-day'):this.lastday;
this.timing=this.storage.get('yoga-time')!==null?this.storage.get('yoga-time'):this.timing;
this.savetime=this.storage.get('save-time')!==null?this.storage.get('save-time'):this.savetime;
this.saverest=this.storage.get('save-rest')!==null?this.storage.get('save-rest'):this.saverest;
this.rest=this.storage.get('yoga-rest')!==null?this.storage.get('yoga-rest'):this.rest;
this.dailyrec=this.storage.get('daily-rec')!==null?this.storage.get('daily-rec'):this.dailyrec;
this.sessionrec=this.storage.get('yoga-session')!==null?this.storage.get('yoga-session'):this.sessionrec;
this.posenum=this.storage.get('yoga-posenum')!==null?this.storage.get('yoga-posenum'):this.posenum;
this.currentActbefore=this.storage.get('yoga-prevact')!==null?this.storage.get('yoga-prevact'):this.currentActbefore;
this.removeLoadingWheel();
this.finalize();

}
,setupMarketJsGameCenter:function(){
var X3=1728857366;
if(A5J.v.S(0,9458813)!==X3){
this.storage.set('music-vol',this.musicVol);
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
var s3=-1273102226;
if(A5J.v.S(0,5611505)!==s3){
console.log('Game Paused');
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
var E0=597414716;
if(A5J.v.S(0,7098771)===E0){
try{
$('#ajaxbar').css('background','none');

}
catch(err){
console.log(err);

}

}
else{
this.debug.push(consoleLog);
ig.system.stopRunLoop.call(ig.system);
this.storage.set('music-vol',this.musicVol);
ig.apiHandler.run("MJSHeader");
ig.soundHandler.bgmPlayer.stop();

}

}
,showDebugMenu:function(){
var y5=-1422580168;
if(A5J.v.S(0,5387713)!==y5){
this.storage.set('music-pos',this.musicPos);
console.log('Using fake storage');
ig.soundHandler.bgmPlayer.stop();
this.storage.set('sound-posmob',this.soundPosmob);

}
else{
console.log('showing debug menu ...');
ig.Entity._debugShowBoxes=true;
$('.ig_debug').show();

}

}
,start:function(){
var h5=-2078870267;
if(A5J.v.S(0,8934500)===h5){
this.resetPlayerStats();
if(ig.ua.mobile){
this.director=new ig.Director(this,[LevelOpening,LevelMenuMobile,LevelGameMobile,LevelSelectposeMobile,LevelSettingsMobile,LevelInstructionMobile,LevelAchievementMobile,]);

}
else{
this.director=new ig.Director(this,[LevelOpening,LevelMenuDesktop,LevelGameDesktop,LevelSelectposeDesktop,LevelSettingsDesktop,LevelInstructionDesktop,LevelAchievementDesktop,]);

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

}
else{
this.storage.set('now-day',this.nowday);
ig.apiHandler.run("MJSFooter");
ig.system.context.fillText(this.debugLine-this.debug.length+i+": "+this.debug[i],10,50+10*i);

}
ig.soundHandler.bgmPlayer.play(ig.soundHandler.bgmPlayer.soundList.background);
if(ig.ua.mobile){
ig.soundHandler.bgmPlayer.volume(this.musicVolmob);
ig.soundHandler.sfxPlayer.volume(this.soundVolmob);

}
else{
ig.soundHandler.bgmPlayer.volume(this.musicVol);
ig.soundHandler.sfxPlayer.volume(this.soundVol);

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
var O1=-980388660;
if(A5J.v.S(0,3929496)===O1){
ig.system.stopRunLoop.call(ig.system);
console.log('Game Paused');

}
else{
$('#'+divList[i]).hide();
ig.domHandler.hide(elem);
ig.soundHandler.bgmPlayer.volume(this.musicVol);
this.fpsTimer.reset();
console.log('End game');

}

}
,resumeGame:function(){
var K1=-1958237311;
if(A5J.v.S(0,7177788)===K1){
ig.system.startRunLoop.call(ig.system);

}
else{
$('#'+divList[i]).show();
this.resetPlayerStats();
this.storage.set('sound-posmob',this.soundPosmob);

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
var o6=345229997;
if(A5J.v.S(0,4398766)===o6){
for(i=0;
i<divList.length;
i++){
if($('#'+divList[i]))$('#'+divList[i]).hide();
if(document.getElementById(divList[i]))document.getElementById(divList[i]).style.visibility="hidden";

}

}
else{
this.storage.set('sound-volmob',this.soundVolmob);
console.log("showing anti-piracy layer ...");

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

