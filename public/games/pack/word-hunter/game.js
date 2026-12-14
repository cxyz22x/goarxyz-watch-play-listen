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
SelectPlayer:"Select Player",Win:"You win!",Lose:"You lose!",Score:"Score",Time:"Time",More:"More Games",
BestTime:"Best Time",Play:"Play",Instructions:"Find all the words in the list;
 as quickly as possible !;
 What is your best score?;
 HINT: Words can be found;
 horizontally, vertically;
 and backwards".split(";
"),PuzzleSolvedIn:["Puzzle Solved","in"],Unplayed:"Unplayed",Instruction:"Instructions",Settings:"Settings",Easy:"Easy",Medium:"Medium",Hard:"Hard",NewGame:"New Game",MainMenu:"Main Menu",Sound:"Sound",Music:"Music",title:"Pirates;
Navigation;
Treasures;
Ruins;
Dangerous Animals;
Legendary Creatures;
Deities;
Explorers;
Countries;
Gemstones;
Snakes".split(";
"),
Pirates:"Pirates",Navigation:"Navigation",Treasures:"Treasures",Ruins:"Ruins","Dangerous Animals":"Dangerous Animals","Legendary Creatures":"Legendary Creatures",Deities:"Deities",Explorers:"Explorers",Countries:"Countries",Gemstones:"Gemstones",Snakes:"Snakes",Difficulty:[null,"(Easy)","(Medium)","(Hard)"],letterData:"abcdefghijklmnopqrstuvwxyz",dictionary:{
Artists:[null,"homer kahlo munch picasso raphael renoir rubens titan vermeer warhol".split(" "),"blake cassatt cezanne davinci dali degas durer eakins hopper klmit leger mondrian rembrandt velazquez vermeer".split(" "),
"angelico arcimboldo arp bernini blake cassatt cezanne courbet dali donatello durer eyck fragonard gauguin kandinsky klee klmit magritte manet mondrian moore okeeffe renoir rivera rubens titan vangogh velazquez vermeer warhol".split(" ")],Pirates:[null,"adventure ahoy aye booty buccaneer cannon captain chanty crew crossbones eyepatch gold island jollyroger mutiny parrot pegleg plank privateer rum sail ship treasure".split(" "),"adventure ahoy aye booty buccaneer cannon captain chanty crew crossbones eyepatch gold island jollyroger mutiny parrot pegleg plank privateer rum sail ship treasure".split(" "),
"adventure ahoy aye booty buccaneer cannon captain chanty crew crossbones eyepatch gold island jollyroger mutiny parrot pegleg plank privateer rum sail ship treasure".split(" ")],Navigation:[null,"beacon cartography chart compass direction east latitude longitude map maritime nautical navigator north pilot quadrant radar radio sextant sonar south stars west".split(" "),"beacon cartography chart compass direction east latitude longitude map maritime nautical navigator north pilot quadrant radar radio sextant sonar south stars west".split(" "),
"beacon cartography chart compass direction east latitude longitude map maritime nautical navigator north pilot quadrant radar radio sextant sonar south stars west".split(" ")],Treasures:[null,"amulet brooch chalice chest circlet coin crown crystal gem gold jewel mask medallion necklace painting relic ring scroll shield signet sword tiara tome".split(" "),"amulet brooch chalice chest circlet coin crown crystal gem gold jewel mask medallion necklace painting relic ring scroll shield signet sword tiara tome".split(" "),
"amulet brooch chalice chest circlet coin crown crystal gem gold jewel mask medallion necklace painting relic ring scroll shield signet sword tiara tome".split(" ")],Ruins:[null,"angkor ayutthaya baalbek bagan borobudur cappadocia colosseum copan giza jerash longmen luxor moai mycenae nanmadol palenque palmyra parthenon petra pompeii stonehenge taprohm tikal tiwanaku tulum volubilis".split(" "),"angkor ayutthaya baalbek bagan borobudur cappadocia colosseum copan giza jerash longmen luxor moai mycenae nanmadol palenque palmyra parthenon petra pompeii stonehenge taprohm tikal tiwanaku tulum volubilis".split(" "),
"angkor ayutthaya baalbek bagan borobudur cappadocia colosseum copan giza jerash longmen luxor moai mycenae nanmadol palenque palmyra parthenon petra pompeii stonehenge taprohm tikal tiwanaku tulum volubilis".split(" ")],"Dangerous Animals":[null,"alligator bear coyote crocodile elephant hyena jackal jaguar jellyfish leopard lion piranha pufferfish scorpion shark snake spider tiger wildboar wilddog wolf wolverine".split(" "),"alligator bear coyote crocodile elephant hyena jackal jaguar jellyfish leopard lion piranha pufferfish scorpion shark snake spider tiger wildboar wilddog wolf wolverine".split(" "),
"alligator bear coyote crocodile elephant hyena jackal jaguar jellyfish leopard lion piranha pufferfish scorpion shark snake spider tiger wildboar wilddog wolf wolverine".split(" ")],"Legendary Creatures":[null,"barghest basilisk centaur chimera cockatrice cyclops dragon fairy ghoul gorgon griffin harpy hippogriff hydra jackalope kirin kraken lamassu leprechaun manticore minotaur naga pegasus pheonix roc satyr siren sphinx strigoi troll unicorn vampire werewolf wyvern yeti".split(" "),"barghest basilisk centaur chimera cockatrice cyclops dragon fairy ghoul gorgon griffin harpy hippogriff hydra jackalope kirin kraken lamassu leprechaun manticore minotaur naga pegasus pheonix roc satyr siren sphinx strigoi troll unicorn vampire werewolf wyvern yeti".split(" "),
"barghest basilisk centaur chimera cockatrice cyclops dragon fairy ghoul gorgon griffin harpy hippogriff hydra jackalope kirin kraken lamassu leprechaun manticore minotaur naga pegasus pheonix roc satyr siren sphinx strigoi troll unicorn vampire werewolf wyvern yeti".split(" ")],Deities:[null,"anubis bast hathor amun isis maat osiris ptah ra thoth vishnu shiva brahma ganesha kali thor odin baldr freyja loki zeus poseidon hades apollo artemis aphrodite ares athena hermes hera".split(" "),"anubis bast hathor amun isis maat osiris ptah ra thoth vishnu shiva brahma ganesha kali thor odin baldr freyja loki zeus poseidon hades apollo artemis aphrodite ares athena hermes hera".split(" "),
"anubis bast hathor amun isis maat osiris ptah ra thoth vishnu shiva brahma ganesha kali thor odin baldr freyja loki zeus poseidon hades apollo artemis aphrodite ares athena hermes hera".split(" ")],Explorers:[null,"alvares amundsen cabot cartier cavendish clark columbus cook cortes cousteau dagama dias drake ericksson faxian hillary hudson ibnbattuta lewis magellan messner peary pizarro polo raleigh sacagawea smith vespucci zhenghe".split(" "),"alvares amundsen cabot cartier cavendish clark columbus cook cortes cousteau dagama dias drake ericksson faxian hillary hudson ibnbattuta lewis magellan messner peary pizarro polo raleigh sacagawea smith vespucci zhenghe".split(" "),
"alvares amundsen cabot cartier cavendish clark columbus cook cortes cousteau dagama dias drake ericksson faxian hillary hudson ibnbattuta lewis magellan messner peary pizarro polo raleigh sacagawea smith vespucci zhenghe".split(" ")],Countries:[null,"albania algeria bulgaria cambodia chile china cyprus denmark egypt england france greece guatemala india iran ireland italy jordan malta mexico pakistan peru romania scotland serbia spain syria thailand turkey".split(" "),"albania algeria bulgaria cambodia chile china cyprus denmark egypt england france greece guatemala india iran ireland italy jordan malta mexico pakistan peru romania scotland serbia spain syria thailand turkey".split(" "),
"albania algeria bulgaria cambodia chile china cyprus denmark egypt england france greece guatemala india iran ireland italy jordan malta mexico pakistan peru romania scotland serbia spain syria thailand turkey".split(" ")],Gemstones:[null,"agate amethyst aquamarine beryl bloodstone carnelian chrysolite cinnabar citrine diamond emerald feldspar garnet hyacinth jade jasper moonstone onyx opal pearl pearl peridot quartz ruby sapphire sardonyx spinel sunstone topaz tourmaline turquoise zircon".split(" "),
"agate amethyst aquamarine beryl bloodstone carnelian chrysolite cinnabar citrine diamond emerald feldspar garnet hyacinth jade jasper moonstone onyx opal pearl pearl peridot quartz ruby sapphire sardonyx spinel sunstone topaz tourmaline turquoise zircon".split(" "),"agate amethyst aquamarine beryl bloodstone carnelian chrysolite cinnabar citrine diamond emerald feldspar garnet hyacinth jade jasper moonstone onyx opal pearl pearl peridot quartz ruby sapphire sardonyx spinel sunstone topaz tourmaline turquoise zircon".split(" ")],
Snakes:[null,"adder anaconda asp boa boiga boomslang bushmaster cantil cobra copperhead habu keelback krait lancehead mamba mamushi python racer rinkhals sidewinder taipan urutu viper yarara".split(" "),"adder anaconda asp boa boiga boomslang bushmaster cantil cobra copperhead habu keelback krait lancehead mamba mamushi python racer rinkhals sidewinder taipan urutu viper yarara".split(" "),"adder anaconda asp boa boiga boomslang bushmaster cantil cobra copperhead habu keelback krait lancehead mamba mamushi python racer rinkhals sidewinder taipan urutu viper yarara".split(" ")]
}
},
Results:{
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
function d(m,b,g){
if(g===c&&1===m.nodeType)if(g="data-"+b.replace(uc,"-$1").toLowerCase(),g=m.getAttribute(g),"string"==typeof g){
try{
g="true"===g?!0:"false"===g?!1:"null"===g?null:+g+""===g?+g:vc.test(g)?e.parseJSON(g):g
}catch(C){

}e.data(m,b,g)
}else g=c;
return g
}function f(m){
for(var b in m)if(!("data"===b&&e.isEmptyObject(m[b]))&&"toJSON"!==b)return!1;
return!0
}function l(){
return!1
}function q(){
return!0
}function x(m){
return!m||!m.parentNode||11===m.parentNode.nodeType
}function z(m,
b){
do m=m[b];
while(m&&1!==m.nodeType);
return m
}function v(m,b,g){
b=b||0;
if(e.isFunction(b))return e.grep(m,function(m,e){
return!!b.call(m,e,m)===g
});
if(b.nodeType)return e.grep(m,function(m){
return m===b===g
});
if("string"==typeof b){
var c=e.grep(m,function(m){
return 1===m.nodeType
});
if(wc.test(b))return e.filter(b,c,!g);
b=e.filter(b,c)
}return e.grep(m,function(m){
return 0<=e.inArray(m,b)===g
})
}function u(m){
var b=yb.split("|");
m=m.createDocumentFragment();
if(m.createElement)for(;
b.length;
)m.createElement(b.pop());

return m
}function y(m,b){
if(1===b.nodeType&&e.hasData(m)){
var g,c,A;
c=e._data(m);
var d=e._data(b,c),r=c.events;
if(r)for(g in delete d.handle,d.events={

},r){
c=0;
for(A=r[g].length;
c<A;
c++)e.event.add(b,g,r[g][c])
}d.data&&(d.data=e.extend({

},d.data))
}
}function n(m,b){
var g;
1===b.nodeType&&(b.clearAttributes&&b.clearAttributes(),b.mergeAttributes&&b.mergeAttributes(m),g=b.nodeName.toLowerCase(),"object"===g?(b.parentNode&&(b.outerHTML=m.outerHTML),e.support.html5Clone&&m.innerHTML&&!e.trim(b.innerHTML)&&
(b.innerHTML=m.innerHTML)):"input"===g&&zb.test(m.type)?(b.defaultChecked=b.checked=m.checked,b.value!==m.value&&(b.value=m.value)):"option"===g?b.selected=m.defaultSelected:"input"===g||"textarea"===g?b.defaultValue=m.defaultValue:"script"===g&&b.text!==m.text&&(b.text=m.text),b.removeAttribute(e.expando))
}function s(m){
return"undefined"!=typeof m.getElementsByTagName?m.getElementsByTagName("*"):"undefined"!=typeof m.querySelectorAll?m.querySelectorAll("*"):[]
}function t(m){
zb.test(m.type)&&(m.defaultChecked=
m.checked)
}function B(m,b){
if(b in m)return b;
for(var g=b.charAt(0).toUpperCase()+b.slice(1),e=b,c=Ab.length;
c--;
)if(b=Ab[c]+g,b in m)return b;
return e
}function N(m,b){
return m=b||m,"none"===e.css(m,"display")||!e.contains(m.ownerDocument,m)
}function M(m,b){
for(var g,c,A=[],d=0,r=m.length;
d<r;
d++)g=m[d],g.style&&(A[d]=e._data(g,"olddisplay"),b?(!A[d]&&"none"===g.style.display&&(g.style.display=""),""===g.style.display&&N(g)&&(A[d]=e._data(g,"olddisplay",K(g.nodeName)))):(c=R(g,"display"),!A[d]&&"none"!==
c&&e._data(g,"olddisplay",c)));
for(d=0;
d<r;
d++)if(g=m[d],g.style&&(!b||"none"===g.style.display||""===g.style.display))g.style.display=b?A[d]||"":"none";
return m
}function E(m,b,g){
return(m=xc.exec(b))?Math.max(0,m[1]-(g||0))+(m[2]||"px"):b
}function Za(m,b,g,c){
b=g===(c?"border":"content")?4:"width"===b?1:0;
for(var A=0;
4>b;
b+=2)"margin"===g&&(A+=e.css(m,g+ga[b],!0)),c?("content"===g&&(A-=parseFloat(R(m,"padding"+ga[b]))||0),"margin"!==g&&(A-=parseFloat(R(m,"border"+ga[b]+"Width"))||0)):(A+=parseFloat(R(m,
"padding"+ga[b]))||0,"padding"!==g&&(A+=parseFloat(R(m,"border"+ga[b]+"Width"))||0));
return A
}function L(m,b,g){
var c="width"===b?m.offsetWidth:m.offsetHeight,A=!0,d=e.support.boxSizing&&"border-box"===e.css(m,"boxSizing");
if(0>=c||null==c){
c=R(m,b);
if(0>c||null==c)c=m.style[b];
if(Aa.test(c))return c;
A=d&&(e.support.boxSizingReliable||c===m.style[b]);
c=parseFloat(c)||0
}return c+Za(m,b,g||(d?"border":"content"),A)+"px"
}function K(m){
if($a[m])return $a[m];
var b=e("<"+m+">").appendTo(D.body),g=b.css("display");

b.remove();
if("none"===g||""===g){
na=D.body.appendChild(na||e.extend(D.createElement("iframe"),{
frameBorder:0,width:0,height:0
}));
if(!oa||!na.createElement)oa=(na.contentWindow||na.contentDocument).document,oa.write("<!doctype html><html><body>"),oa.close();
b=oa.body.appendChild(oa.createElement(m));
g=R(b,"display");
D.body.removeChild(na)
}return $a[m]=g,g
}function Q(m,b,g,c){
var A;
if(e.isArray(b))e.each(b,function(b,p){
g||yc.test(m)?c(m,p):Q(m+"["+("object"==typeof p?b:"")+"]",p,g,c)
});
else if(!g&&
"object"===e.type(b))for(A in b)Q(m+"["+A+"]",b[A],g,c);
else c(m,b)
}function Ba(m){
return function(b,g){
"string"!=typeof b&&(g=b,b="*");
var c,A,d=b.toLowerCase().split(ha),r=0,n=d.length;
if(e.isFunction(g))for(;
r<n;
r++)c=d[r],(A=/^\+/.test(c))&&(c=c.substr(1)||"*"),c=m[c]=m[c]||[],c[A?"unshift":"push"](g)
}
}function pa(m,b,g,e,A,d){
A=A||b.dataTypes[0];
d=d||{

};
d[A]=!0;
var r;
A=m[A];
for(var n=0,f=A?A.length:0,l=m===ab;
n<f&&(l||!r);
n++)r=A[n](b,g,e),"string"==typeof r&&(!l||d[r]?r=c:(b.dataTypes.unshift(r),
r=pa(m,b,g,e,r,d)));
return(l||!r)&&!d["*"]&&(r=pa(m,b,g,e,"*",d)),r
}function ua(m,b){
var g,C,A=e.ajaxSettings.flatOptions||{

};
for(g in b)b[g]!==c&&((A[g]?m:C||(C={

}))[g]=b[g]);
C&&e.extend(!0,m,C)
}function Bb(){
try{
return new b.XMLHttpRequest
}catch(m){

}
}function Cb(){
return setTimeout(function(){
Ca=c
},0),Ca=e.now()
}function Db(m,b,g){
var c,A=0,d=Da.length,r=e.Deferred().always(function(){
delete n.elem
}),n=function(){
for(var b=Ca||Cb(),b=Math.max(0,f.startTime+f.duration-b),p=1-(b/f.duration||0),g=
0,c=f.tweens.length;
g<c;
g++)f.tweens[g].run(p);
return r.notifyWith(m,[f,p,b]),1>p&&c?b:(r.resolveWith(m,[f]),!1)
},f=r.promise({
elem:m,props:e.extend({

},b),opts:e.extend(!0,{
specialEasing:{

}
},g),originalProperties:b,originalOptions:g,startTime:Ca||Cb(),duration:g.duration,tweens:[],createTween:function(b,p){
var g=e.Tween(m,f.opts,b,p,f.opts.specialEasing[b]||f.opts.easing);
return f.tweens.push(g),g
},stop:function(b){
for(var p=0,g=b?f.tweens.length:0;
p<g;
p++)f.tweens[p].run(1);
return b?r.resolveWith(m,
[f,b]):r.rejectWith(m,[f,b]),this
}
});
b=f.props;
g=f.opts.specialEasing;
var l,s,t,v;
for(c in b)if(l=e.camelCase(c),s=g[l],t=b[c],e.isArray(t)&&(s=t[1],t=b[c]=t[0]),c!==l&&(b[l]=t,delete b[c]),(v=e.cssHooks[l])&&"expand"in v)for(c in t=v.expand(t),delete b[l],t)c in b||(b[c]=t[c],g[c]=s);
else g[l]=s;
for(;
A<d;
A++)if(c=Da[A].call(f,m,b,f.opts))return c;
var q=f;
e.each(b,function(m,b){
for(var p=(va[m]||[]).concat(va["*"]),g=0,c=p.length;
g<c&&!p[g].call(q,m,b);
g++);

});
return e.isFunction(f.opts.start)&&f.opts.start.call(m,
f),e.fx.timer(e.extend(n,{
anim:f,queue:f.opts.queue,elem:m
})),f.progress(f.opts.progress).done(f.opts.done,f.opts.complete).fail(f.opts.fail).always(f.opts.always)
}function T(m,b,g,c,e){
return new T.prototype.init(m,b,g,c,e)
}function Ea(m,b){
var g,c={
height:m
},e=0;
for(b=b?1:0;
4>e;
e+=2-b)g=ga[e],c["margin"+g]=c["padding"+g]=m;
return b&&(c.opacity=c.width=m),c
}function Eb(m){
return e.isWindow(m)?m:9===m.nodeType?m.defaultView||m.parentWindow:!1
}var Fb,Fa,D=b.document,Ac=b.location,Bc=b.navigator,Cc=
b.jQuery,Dc=b.$,Gb=Array.prototype.push,aa=Array.prototype.slice,Hb=Array.prototype.indexOf,Ec=Object.prototype.toString,bb=Object.prototype.hasOwnProperty,cb=String.prototype.trim,e=function(m,b){
return new e.fn.init(m,b,Fb)
},Ga=/[\-+]?(?:\d*\.|)\d+(?:[eE][\-+]?\d+|)/.source,Fc=/\S/,ha=/\s+/,Gc=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,Hc=/^(?:[^#<]*(<[\w\W]+>)[^>]*$|#([\w\-]*)$)/,Ib=/^<(\w+)\s*\/?>(?:<\/\1>|)$/,Ic=/^[\],:{

}\s]*$/,Jc=/(?:^|:|,)(?:\s*\[)+/g,Kc=/\\(?:["\\\/bfnrt]|u[\da-fA-F]{
4
})/g,Lc=/"[^"\\\r\n]*"|true|false|null|-?(?:\d\d*\.|)\d+(?:[eE][\-+]?\d+|)/g,
Mc=/^-ms-/,Nc=/-([\da-z])/gi,Oc=function(m,b){
return(b+"").toUpperCase()
},Ha=function(){
D.addEventListener?(D.removeEventListener("DOMContentLoaded",Ha,!1),e.ready()):"complete"===D.readyState&&(D.detachEvent("onreadystatechange",Ha),e.ready())
},Jb={

};
e.fn=e.prototype={
constructor:e,init:function(m,b,g){
var C,A;
if(!m)return this;
if(m.nodeType)return this.context=this[0]=m,this.length=1,this;
if("string"==typeof m){
"<"===m.charAt(0)&&">"===m.charAt(m.length-1)&&3<=m.length?C=[null,m,null]:C=Hc.exec(m);

if(C&&(C[1]||!b)){
if(C[1])return b=b instanceof e?b[0]:b,A=b&&b.nodeType?b.ownerDocument||b:D,m=e.parseHTML(C[1],A,!0),Ib.test(C[1])&&e.isPlainObject(b)&&this.attr.call(m,b,!0),e.merge(this,m);
if((b=D.getElementById(C[2]))&&b.parentNode){
if(b.id!==C[2])return g.find(m);
this.length=1;
this[0]=b
}return this.context=D,this.selector=m,this
}return!b||b.jquery?(b||g).find(m):this.constructor(b).find(m)
}return e.isFunction(m)?g.ready(m):(m.selector!==c&&(this.selector=m.selector,this.context=m.context),e.makeArray(m,
this))
},selector:"",jquery:"1.8.2",length:0,size:function(){
return this.length
},toArray:function(){
return aa.call(this)
},get:function(m){
return null==m?this.toArray():0>m?this[this.length+m]:this[m]
},pushStack:function(m,b,g){
m=e.merge(this.constructor(),m);
return m.prevObject=this,m.context=this.context,"find"===b?m.selector=this.selector+(this.selector?" ":"")+g:b&&(m.selector=this.selector+"."+b+"("+g+")"),m
},each:function(m,b){
return e.each(this,m,b)
},ready:function(m){
return e.ready.promise().done(m),
this
},eq:function(m){
return m=+m,-1===m?this.slice(m):this.slice(m,m+1)
},first:function(){
return this.eq(0)
},last:function(){
return this.eq(-1)
},slice:function(){
return this.pushStack(aa.apply(this,arguments),"slice",aa.call(arguments).join(","))
},map:function(m){
return this.pushStack(e.map(this,function(b,g){
return m.call(b,g,b)
}))
},end:function(){
return this.prevObject||this.constructor(null)
},push:Gb,sort:[].sort,splice:[].splice
};
e.fn.init.prototype=e.fn;
e.extend=e.fn.extend=function(){
var m,
b,g,C,A,d,r=arguments[0]||{

},n=1,f=arguments.length,l=!1;
"boolean"==typeof r&&(l=r,r=arguments[1]||{

},n=2);
"object"!=typeof r&&!e.isFunction(r)&&(r={

});
for(f===n&&(r=this,--n);
n<f;
n++)if(null!=(m=arguments[n]))for(b in m)g=r[b],C=m[b],r!==C&&(l&&C&&(e.isPlainObject(C)||(A=e.isArray(C)))?(A?(A=!1,d=g&&e.isArray(g)?g:[]):d=g&&e.isPlainObject(g)?g:{

},r[b]=e.extend(l,d,C)):C!==c&&(r[b]=C));
return r
};
e.extend({
noConflict:function(m){
return b.$===e&&(b.$=Dc),m&&b.jQuery===e&&(b.jQuery=Cc),e
},isReady:!1,
readyWait:1,holdReady:function(m){
m?e.readyWait++:e.ready(!0)
},ready:function(m){
if(!(!0===m?--e.readyWait:e.isReady)){
if(!D.body)return setTimeout(e.ready,1);
e.isReady=!0;
!0!==m&&0<--e.readyWait||(Fa.resolveWith(D,[e]),e.fn.trigger&&e(D).trigger("ready").off("ready"))
}
},isFunction:function(m){
return"function"===e.type(m)
},isArray:Array.isArray||function(m){
return"array"===e.type(m)
},isWindow:function(m){
return null!=m&&m==m.window
},isNumeric:function(m){
return!isNaN(parseFloat(m))&&isFinite(m)
},
type:function(m){
return null==m?String(m):Jb[Ec.call(m)]||"object"
},isPlainObject:function(m){
if(!m||"object"!==e.type(m)||m.nodeType||e.isWindow(m))return!1;
try{
if(m.constructor&&!bb.call(m,"constructor")&&!bb.call(m.constructor.prototype,"isPrototypeOf"))return!1
}catch(b){
return!1
}for(var g in m);
return g===c||bb.call(m,g)
},isEmptyObject:function(m){
for(var b in m)return!1;
return!0
},error:function(m){
throw Error(m);

},parseHTML:function(m,b,g){
var c;
return!m||"string"!=typeof m?null:("boolean"==
typeof b&&(g=b,b=0),b=b||D,(c=Ib.exec(m))?[b.createElement(c[1])]:(c=e.buildFragment([m],b,g?null:[]),e.merge([],(c.cacheable?e.clone(c.fragment):c.fragment).childNodes)))
},parseJSON:function(m){
if(!m||"string"!=typeof m)return null;
m=e.trim(m);
if(b.JSON&&b.JSON.parse)return b.JSON.parse(m);
if(Ic.test(m.replace(Kc,"@").replace(Lc,"]").replace(Jc,"")))return(new Function("return "+m))();
e.error("Invalid JSON: "+m)
},parseXML:function(m){
var p,g;
if(!m||"string"!=typeof m)return null;
try{
b.DOMParser?
(g=new DOMParser,p=g.parseFromString(m,"text/xml")):(p=new ActiveXObject("Microsoft.XMLDOM"),p.async="false",p.loadXML(m))
}catch(C){
p=c
}return(!p||!p.documentElement||p.getElementsByTagName("parsererror").length)&&e.error("Invalid XML: "+m),p
},noop:function(){

},globalEval:function(m){
m&&Fc.test(m)&&(b.execScript||function(m){
b.eval.call(b,m)
})(m)
},camelCase:function(m){
return m.replace(Mc,"ms-").replace(Nc,Oc)
},nodeName:function(m,b){
return m.nodeName&&m.nodeName.toLowerCase()===b.toLowerCase()
},
each:function(m,b,g){
var C,A=0,d=m.length,r=d===c||e.isFunction(m);
if(g)if(r)for(C in m){
if(!1===b.apply(m[C],g))break
}else for(;
A<d&&!1!==b.apply(m[A++],g);
);
else if(r)for(C in m){
if(!1===b.call(m[C],C,m[C]))break
}else for(;
A<d&&!1!==b.call(m[A],A,m[A++]);
);
return m
},trim:cb&&!cb.call("\ufeff\u00a0")?function(m){
return null==m?"":cb.call(m)
}:function(m){
return null==m?"":(m+"").replace(Gc,"")
},makeArray:function(m,b){
var g,c=b||[];
return null!=m&&(g=e.type(m),null==m.length||"string"===g||"function"===
g||"regexp"===g||e.isWindow(m)?Gb.call(c,m):e.merge(c,m)),c
},inArray:function(m,b,g){
var c;
if(b){
if(Hb)return Hb.call(b,m,g);
c=b.length;
for(g=g?0>g?Math.max(0,c+g):g:0;
g<c;
g++)if(g in b&&b[g]===m)return g
}return-1
},merge:function(m,b){
var g=b.length,e=m.length,A=0;
if("number"==typeof g)for(;
A<g;
A++)m[e++]=b[A];
else for(;
b[A]!==c;
)m[e++]=b[A++];
return m.length=e,m
},grep:function(m,b,g){
var c,e=[],d=0,r=m.length;
for(g=!!g;
d<r;
d++)c=!!b(m[d],d),g!==c&&e.push(m[d]);
return e
},map:function(m,b,g){
var C,
d,G=[],r=0,n=m.length;
if(m instanceof e||n!==c&&"number"==typeof n&&(0<n&&m[0]&&m[n-1]||0===n||e.isArray(m)))for(;
r<n;
r++)C=b(m[r],r,g),null!=C&&(G[G.length]=C);
else for(d in m)C=b(m[d],d,g),null!=C&&(G[G.length]=C);
return G.concat.apply([],G)
},guid:1,proxy:function(m,b){
var g,C,d;
return"string"==typeof b&&(g=m[b],b=m,m=g),e.isFunction(m)?(C=aa.call(arguments,2),d=function(){
return m.apply(b,C.concat(aa.call(arguments)))
},d.guid=m.guid=m.guid||e.guid++,d):c
},access:function(m,b,g,C,d,G,r){
var n,f=
null==g,l=0,s=m.length;
if(g&&"object"==typeof g){
for(l in g)e.access(m,b,l,g[l],1,G,C);
d=1
}else if(C!==c){
n=r===c&&e.isFunction(C);
f&&(n?(n=b,b=function(m,b,p){
return n.call(e(m),p)
}):(b.call(m,C),b=null));
if(b)for(;
l<s;
l++)b(m[l],g,n?C.call(m[l],l,b(m[l],g)):C,r);
d=1
}return d?m:f?b.call(m):s?b(m[0],g):G
},now:function(){
return(new Date).getTime()
}
});
e.ready.promise=function(m){
if(!Fa)if(Fa=e.Deferred(),"complete"===D.readyState)setTimeout(e.ready,1);
else if(D.addEventListener)D.addEventListener("DOMContentLoaded",
Ha,!1),b.addEventListener("load",e.ready,!1);
else{
D.attachEvent("onreadystatechange",Ha);
b.attachEvent("onload",e.ready);
var p=!1;
try{
p=null==b.frameElement&&D.documentElement
}catch(g){

}p&&p.doScroll&&function A(){
if(!e.isReady){
try{
p.doScroll("left")
}catch(m){
return setTimeout(A,50)
}e.ready()
}
}()
}return Fa.promise(m)
};
e.each("Boolean Number String Function Array Date RegExp Object".split(" "),function(m,b){
Jb["[object "+b+"]"]=b.toLowerCase()
});
Fb=e(D);
var Kb={

};
e.Callbacks=function(m){
var b;
if("string"==
typeof m){
if(!(b=Kb[m])){
b=m;
var g=Kb[b]={

};
b=(e.each(b.split(ha),function(m,b){
g[b]=!0
}),g)
}
}else b=e.extend({

},m);
m=b;
var C,d,n,r,f,l,s=[],t=!m.once&&[],ca=function(b){
C=m.memory&&b;
d=!0;
l=r||0;
r=0;
f=s.length;
for(n=!0;
s&&l<f;
l++)if(!1===s[l].apply(b[0],b[1])&&m.stopOnFalse){
C=!1;
break
}n=!1;
s&&(t?t.length&&ca(t.shift()):C?s=[]:v.disable())
},v={
add:function(){
if(s){
var b=s.length;
(function zc(b){
e.each(b,function(b,p){
var g=e.type(p);
"function"===g&&(!m.unique||!v.has(p))?s.push(p):p&&p.length&&"string"!==
g&&zc(p)
})
})(arguments);
n?f=s.length:C&&(r=b,ca(C))
}return this
},remove:function(){
return s&&e.each(arguments,function(m,b){
for(var p;
-1<(p=e.inArray(b,s,p));
)s.splice(p,1),n&&(p<=f&&f--,p<=l&&l--)
}),this
},has:function(m){
return-1<e.inArray(m,s)
},empty:function(){
return s=[],this
},disable:function(){
return s=t=C=c,this
},disabled:function(){
return!s
},lock:function(){
return t=c,C||v.disable(),this
},locked:function(){
return!t
},fireWith:function(m,b){
return b=b||[],b=[m,b.slice?b.slice():b],s&&(!d||t)&&
(n?t.push(b):ca(b)),this
},fire:function(){
return v.fireWith(this,arguments),this
},fired:function(){
return!!d
}
};
return v
};
e.extend({
Deferred:function(m){
var b=[["resolve","done",e.Callbacks("once memory"),"resolved"],["reject","fail",e.Callbacks("once memory"),"rejected"],["notify","progress",e.Callbacks("memory")]],g="pending",c={
state:function(){
return g
},always:function(){
return d.done(arguments).fail(arguments),this
},then:function(){
var m=arguments;
return e.Deferred(function(g){
e.each(b,function(b,
p){
var c=p[0],C=m[b];
d[p[1]](e.isFunction(C)?function(){
var m=C.apply(this,arguments);
m&&e.isFunction(m.promise)?m.promise().done(g.resolve).fail(g.reject).progress(g.notify):g[c+"With"](this===d?g:this,[m])
}:g[c])
});
m=null
}).promise()
},promise:function(m){
return null!=m?e.extend(m,c):c
}
},d={

};
return c.pipe=c.then,e.each(b,function(m,e){
var n=e[2],f=e[3];
c[e[1]]=n.add;
f&&n.add(function(){
g=f
},b[m^1][2].disable,b[2][2].lock);
d[e[0]]=n.fire;
d[e[0]+"With"]=n.fireWith
}),c.promise(d),m&&m.call(d,d),d
},
when:function(m){
var b=0,g=aa.call(arguments),c=g.length,d=1!==c||m&&e.isFunction(m.promise)?c:0,n=1===d?m:e.Deferred(),r=function(m,b,p){
return function(g){
b[m]=this;
p[m]=1<arguments.length?aa.call(arguments):g;
p===f?n.notifyWith(b,p):--d||n.resolveWith(b,p)
}
},f,l,s;
if(1<c){
f=Array(c);
l=Array(c);
for(s=Array(c);
b<c;
b++)g[b]&&e.isFunction(g[b].promise)?g[b].promise().done(r(b,s,g)).fail(n.reject).progress(r(b,l,f)):--d
}return d||n.resolveWith(s,g),n.promise()
}
});
var Pc=e,db,P,Ia,ia,Ja,Ka,U,ja,La,eb,
wa,Lb,J=D.createElement("div");
J.setAttribute("className","t");
J.innerHTML="  <link/><table></table><a href='/a'>a</a><input type='checkbox'/>";
Ia=J.getElementsByTagName("*");
ia=J.getElementsByTagName("a")[0];
ia.style.cssText="top:1px;
float:left;
opacity:.5";
if(!Ia||!Ia.length)db={

};
else{
Ja=D.createElement("select");
Ka=Ja.appendChild(D.createElement("option"));
U=J.getElementsByTagName("input")[0];
P={
leadingWhitespace:3===J.firstChild.nodeType,tbody:!J.getElementsByTagName("tbody").length,htmlSerialize:!!J.getElementsByTagName("link").length,
style:/top/.test(ia.getAttribute("style")),hrefNormalized:"/a"===ia.getAttribute("href"),opacity:/^0.5/.test(ia.style.opacity),cssFloat:!!ia.style.cssFloat,checkOn:"on"===U.value,optSelected:Ka.selected,getSetAttribute:"t"!==J.className,enctype:!!D.createElement("form").enctype,html5Clone:"<:nav></:nav>"!==D.createElement("nav").cloneNode(!0).outerHTML,boxModel:"CSS1Compat"===D.compatMode,submitBubbles:!0,changeBubbles:!0,focusinBubbles:!1,deleteExpando:!0,noCloneEvent:!0,inlineBlockNeedsLayout:!1,
shrinkWrapBlocks:!1,reliableMarginRight:!0,boxSizingReliable:!0,pixelPosition:!1
};
U.checked=!0;
P.noCloneChecked=U.cloneNode(!0).checked;
Ja.disabled=!0;
P.optDisabled=!Ka.disabled;
try{
delete J.test
}catch(Rd){
P.deleteExpando=!1
}!J.addEventListener&&J.attachEvent&&J.fireEvent&&(J.attachEvent("onclick",Lb=function(){
P.noCloneEvent=!1
}),J.cloneNode(!0).fireEvent("onclick"),J.detachEvent("onclick",Lb));
U=D.createElement("input");
U.value="t";
U.setAttribute("type","radio");
P.radioValue="t"===U.value;
U.setAttribute("checked",
"checked");
U.setAttribute("name","t");
J.appendChild(U);
ja=D.createDocumentFragment();
ja.appendChild(J.lastChild);
P.checkClone=ja.cloneNode(!0).cloneNode(!0).lastChild.checked;
P.appendChecked=U.checked;
ja.removeChild(U);
ja.appendChild(J);
if(J.attachEvent)for(eb in{
submit:!0,change:!0,focusin:!0
})La="on"+eb,(wa=La in J)||(J.setAttribute(La,"return;
"),wa="function"==typeof J[La]),P[eb+"Bubbles"]=wa;
db=(e(function(){
var m,p,g,c,e=D.getElementsByTagName("body")[0];
e&&(m=D.createElement("div"),m.style.cssText=
"visibility:hidden;
border:0;
width:0;
height:0;
position:static;
top:0;
margin-top:1px",e.insertBefore(m,e.firstChild),p=D.createElement("div"),m.appendChild(p),p.innerHTML="<table><tr><td></td><td>t</td></tr></table>",g=p.getElementsByTagName("td"),g[0].style.cssText="padding:0;
margin:0;
border:0;
display:none",wa=0===g[0].offsetHeight,g[0].style.display="",g[1].style.display="none",P.reliableHiddenOffsets=wa&&0===g[0].offsetHeight,p.innerHTML="",p.style.cssText="box-sizing:border-box;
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
P.boxSizing=4===p.offsetWidth,P.doesNotIncludeMarginInBodyOffset=1!==e.offsetTop,b.getComputedStyle&&(P.pixelPosition="1%"!==(b.getComputedStyle(p,null)||{

}).top,P.boxSizingReliable="4px"===(b.getComputedStyle(p,null)||{
width:"4px"
}).width,c=D.createElement("div"),c.style.cssText=p.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
",c.style.marginRight=c.style.width="0",p.style.width="1px",p.appendChild(c),P.reliableMarginRight=!parseFloat((b.getComputedStyle(c,null)||{

}).marginRight)),
"undefined"!=typeof p.style.zoom&&(p.innerHTML="",p.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
width:1px;
padding:1px;
display:inline;
zoom:1",P.inlineBlockNeedsLayout=3===p.offsetWidth,p.style.display="block",p.style.overflow="visible",p.innerHTML="<div></div>",p.firstChild.style.width="5px",P.shrinkWrapBlocks=3!==p.offsetWidth,m.style.zoom=1),e.removeChild(m))
}),ja.removeChild(J),Ia=ia=Ja=Ka=U=ja=J=null,P)
}Pc.support=db;
var vc=/(?:\{
[\s\S]*\
}|\[[\s\S]*\])$/,uc=/([A-Z])/g;

e.extend({
cache:{

},deletedIds:[],uuid:0,expando:"jQuery"+(e.fn.jquery+Math.random()).replace(/\D/g,""),noData:{
embed:!0,object:"clsid:D27CDB6E-AE6D-11cf-96B8-444553540000",applet:!0
},hasData:function(m){
return m=m.nodeType?e.cache[m[e.expando]]:m[e.expando],!!m&&!f(m)
},data:function(m,b,g,C){
if(e.acceptData(m)){
var d,n,r=e.expando,f="string"==typeof b,l=m.nodeType,s=l?e.cache:m,t=l?m[r]:m[r]&&r;
if(t&&s[t]&&(C||s[t].data)||!(f&&g===c)){
t||(l?m[r]=t=e.deletedIds.pop()||e.guid++:t=r);
s[t]||(s[t]={

},
l||(s[t].toJSON=e.noop));
if("object"==typeof b||"function"==typeof b)C?s[t]=e.extend(s[t],b):s[t].data=e.extend(s[t].data,b);
return d=s[t],C||(d.data||(d.data={

}),d=d.data),g!==c&&(d[e.camelCase(b)]=g),f?(n=d[b],null==n&&(n=d[e.camelCase(b)])):n=d,n
}
}
},removeData:function(m,b,g){
if(e.acceptData(m)){
var c,d,n,r=m.nodeType,l=r?e.cache:m,s=r?m[e.expando]:e.expando;
if(l[s]){
if(b&&(c=g?l[s]:l[s].data)){
e.isArray(b)||(b in c?b=[b]:(b=e.camelCase(b),b in c?b=[b]:b=b.split(" ")));
d=0;
for(n=b.length;
d<n;
d++)delete c[b[d]];

if(!(g?f:e.isEmptyObject)(c))return
}if(g||!(delete l[s].data,!f(l[s])))r?e.cleanData([m],!0):e.support.deleteExpando||l!=l.window?delete l[s]:l[s]=null
}
}
},_data:function(b,p,g){
return e.data(b,p,g,!0)
},acceptData:function(b){
var p=b.nodeName&&e.noData[b.nodeName.toLowerCase()];
return!p||!0!==p&&b.getAttribute("classid")===p
}
});
e.fn.extend({
data:function(b,p){
var g,C,A,n,r,f=this[0],l=0,s=null;
if(b===c){
if(this.length&&(s=e.data(f),1===f.nodeType&&!e._data(f,"parsedAttrs"))){
A=f.attributes;
for(r=A.length;
l<
r;
l++)n=A[l].name,n.indexOf("data-")||(n=e.camelCase(n.substring(5)),d(f,n,s[n]));
e._data(f,"parsedAttrs",!0)
}return s
}return"object"==typeof b?this.each(function(){
e.data(this,b)
}):(g=b.split(".",2),g[1]=g[1]?"."+g[1]:"",C=g[1]+"!",e.access(this,function(p){
if(p===c)return s=this.triggerHandler("getData"+C,[g[0]]),s===c&&f&&(s=e.data(f,b),s=d(f,b,s)),s===c&&g[1]?this.data(g[0]):s;
g[1]=p;
this.each(function(){
var c=e(this);
c.triggerHandler("setData"+C,g);
e.data(this,b,p);
c.triggerHandler("changeData"+
C,g)
})
},null,p,1<arguments.length,null,!1))
},removeData:function(b){
return this.each(function(){
e.removeData(this,b)
})
}
});
e.extend({
queue:function(b,p,g){
var c;
if(b)return p=(p||"fx")+"queue",c=e._data(b,p),g&&(!c||e.isArray(g)?c=e._data(b,p,e.makeArray(g)):c.push(g)),c||[]
},dequeue:function(b,p){
p=p||"fx";
var g=e.queue(b,p),c=g.length,d=g.shift(),n=e._queueHooks(b,p),r=function(){
e.dequeue(b,p)
};
"inprogress"===d&&(d=g.shift(),c--);
d&&("fx"===p&&g.unshift("inprogress"),delete n.stop,d.call(b,r,n));

!c&&n&&n.empty.fire()
},_queueHooks:function(b,p){
var g=p+"queueHooks";
return e._data(b,g)||e._data(b,g,{
empty:e.Callbacks("once memory").add(function(){
e.removeData(b,p+"queue",!0);
e.removeData(b,g,!0)
})
})
}
});
e.fn.extend({
queue:function(b,p){
var g=2;
return"string"!=typeof b&&(p=b,b="fx",g--),arguments.length<g?e.queue(this[0],b):p===c?this:this.each(function(){
var g=e.queue(this,b,p);
e._queueHooks(this,b);
"fx"===b&&"inprogress"!==g[0]&&e.dequeue(this,b)
})
},dequeue:function(b){
return this.each(function(){
e.dequeue(this,
b)
})
},delay:function(b,p){
return b=e.fx?e.fx.speeds[b]||b:b,p=p||"fx",this.queue(p,function(p,c){
var e=setTimeout(p,b);
c.stop=function(){
clearTimeout(e)
}
})
},clearQueue:function(b){
return this.queue(b||"fx",[])
},promise:function(b,p){
var g,d=1,A=e.Deferred(),n=this,r=this.length,f=function(){
--d||A.resolveWith(n,[n])
};
"string"!=typeof b&&(p=b,b=c);
for(b=b||"fx";
r--;
)(g=e._data(n[r],b+"queueHooks"))&&g.empty&&(d++,g.empty.add(f));
return f(),A.promise(p)
}
});
var da,Mb,Nb,Ob=/[\t\r\n]/g,Qc=/\r/g,Rc=/^(?:button|input)$/i,
Sc=/^(?:button|input|object|select|textarea)$/i,Tc=/^a(?:rea|)$/i,Pb=/^(?:autofocus|autoplay|async|checked|controls|defer|disabled|hidden|loop|multiple|open|readonly|required|scoped|selected)$/i,Qb=e.support.getSetAttribute;
e.fn.extend({
attr:function(b,p){
return e.access(this,e.attr,b,p,1<arguments.length)
},removeAttr:function(b){
return this.each(function(){
e.removeAttr(this,b)
})
},prop:function(b,p){
return e.access(this,e.prop,b,p,1<arguments.length)
},removeProp:function(b){
return b=e.propFix[b]||
b,this.each(function(){
try{
this[b]=c,delete this[b]
}catch(p){

}
})
},addClass:function(b){
var p,g,c,d,n,r,f;
if(e.isFunction(b))return this.each(function(p){
e(this).addClass(b.call(this,p,this.className))
});
if(b&&"string"==typeof b){
p=b.split(ha);
g=0;
for(c=this.length;
g<c;
g++)if(d=this[g],1===d.nodeType)if(!d.className&&1===p.length)d.className=b;
else{
n=" "+d.className+" ";
r=0;
for(f=p.length;
r<f;
r++)0>n.indexOf(" "+p[r]+" ")&&(n+=p[r]+" ");
d.className=e.trim(n)
}
}return this
},removeClass:function(b){
var p,
g,d,A,n,r,f;
if(e.isFunction(b))return this.each(function(p){
e(this).removeClass(b.call(this,p,this.className))
});
if(b&&"string"==typeof b||b===c){
p=(b||"").split(ha);
r=0;
for(f=this.length;
r<f;
r++)if(d=this[r],1===d.nodeType&&d.className){
g=(" "+d.className+" ").replace(Ob," ");
A=0;
for(n=p.length;
A<n;
A++)for(;
0<=g.indexOf(" "+p[A]+" ");
)g=g.replace(" "+p[A]+" "," ");
d.className=b?e.trim(g):""
}
}return this
},toggleClass:function(b,p){
var g=typeof b,c="boolean"==typeof p;
return e.isFunction(b)?this.each(function(g){
e(this).toggleClass(b.call(this,
g,this.className,p),p)
}):this.each(function(){
if("string"===g)for(var d,n=0,r=e(this),f=p,l=b.split(ha);
d=l[n++];
)f=c?f:!r.hasClass(d),r[f?"addClass":"removeClass"](d);
else if("undefined"===g||"boolean"===g)this.className&&e._data(this,"__className__",this.className),this.className=this.className||!1===b?"":e._data(this,"__className__")||""
})
},hasClass:function(b){
b=" "+b+" ";
for(var p=0,g=this.length;
p<g;
p++)if(1===this[p].nodeType&&0<=(" "+this[p].className+" ").replace(Ob," ").indexOf(b))return!0;

return!1
},val:function(b){
var p,g,d,n=this[0];
if(arguments.length)return d=e.isFunction(b),this.each(function(g){
var r,n=e(this);
if(1===this.nodeType&&(d?r=b.call(this,g,n.val()):r=b,null==r?r="":"number"==typeof r?r+="":e.isArray(r)&&(r=e.map(r,function(b){
return null==b?"":b+""
})),p=e.valHooks[this.type]||e.valHooks[this.nodeName.toLowerCase()],!p||!("set"in p)||p.set(this,r,"value")===c))this.value=r
});
if(n)return p=e.valHooks[n.type]||e.valHooks[n.nodeName.toLowerCase()],p&&"get"in p&&(g=p.get(n,
"value"))!==c?g:(g=n.value,"string"==typeof g?g.replace(Qc,""):null==g?"":g)
}
});
e.extend({
valHooks:{
option:{
get:function(b){
var p=b.attributes.value;
return!p||p.specified?b.value:b.text
}
},select:{
get:function(b){
var p,g,c=b.selectedIndex,d=[],n=b.options,r="select-one"===b.type;
if(0>c)return null;
b=r?c:0;
for(g=r?c+1:n.length;
b<g;
b++)if(p=n[b],p.selected&&(e.support.optDisabled?!p.disabled:null===p.getAttribute("disabled"))&&(!p.parentNode.disabled||!e.nodeName(p.parentNode,"optgroup"))){
p=e(p).val();

if(r)return p;
d.push(p)
}return r&&!d.length&&n.length?e(n[c]).val():d
},set:function(b,p){
var g=e.makeArray(p);
return e(b).find("option").each(function(){
this.selected=0<=e.inArray(e(this).val(),g)
}),g.length||(b.selectedIndex=-1),g
}
}
},attrFn:{

},attr:function(b,p,g,d){
var n,f,r=b.nodeType;
if(b&&!(3===r||8===r||2===r)){
if(d&&e.isFunction(e.fn[p]))return e(b)[p](g);
if("undefined"==typeof b.getAttribute)return e.prop(b,p,g);
(d=1!==r||!e.isXMLDoc(b))&&(p=p.toLowerCase(),f=e.attrHooks[p]||(Pb.test(p)?Mb:
da));
if(g!==c){
if(null===g){
e.removeAttr(b,p);
return
}return f&&"set"in f&&d&&(n=f.set(b,g,p))!==c?n:(b.setAttribute(p,g+""),g)
}return f&&"get"in f&&d&&null!==(n=f.get(b,p))?n:(n=b.getAttribute(p),null===n?c:n)
}
},removeAttr:function(b,p){
var g,c,d,n,r=0;
if(p&&1===b.nodeType)for(c=p.split(ha);
r<c.length;
r++)(d=c[r])&&(g=e.propFix[d]||d,n=Pb.test(d),n||e.attr(b,d,""),b.removeAttribute(Qb?d:g),n&&g in b&&(b[g]=!1))
},attrHooks:{
type:{
set:function(b,p){
if(Rc.test(b.nodeName)&&b.parentNode)e.error("type property can't be changed");

else if(!e.support.radioValue&&"radio"===p&&e.nodeName(b,"input")){
var g=b.value;
return b.setAttribute("type",p),g&&(b.value=g),p
}
}
},value:{
get:function(b,p){
return da&&e.nodeName(b,"button")?da.get(b,p):p in b?b.value:null
},set:function(b,p,g){
if(da&&e.nodeName(b,"button"))return da.set(b,p,g);
b.value=p
}
}
},propFix:{
tabindex:"tabIndex",readonly:"readOnly","for":"htmlFor","class":"className",maxlength:"maxLength",cellspacing:"cellSpacing",cellpadding:"cellPadding",rowspan:"rowSpan",colspan:"colSpan",
usemap:"useMap",frameborder:"frameBorder",contenteditable:"contentEditable"
},prop:function(b,p,g){
var d,n,f,r=b.nodeType;
if(b&&!(3===r||8===r||2===r))return f=1!==r||!e.isXMLDoc(b),f&&(p=e.propFix[p]||p,n=e.propHooks[p]),g!==c?n&&"set"in n&&(d=n.set(b,g,p))!==c?d:b[p]=g:n&&"get"in n&&null!==(d=n.get(b,p))?d:b[p]
},propHooks:{
tabIndex:{
get:function(b){
var p=b.getAttributeNode("tabindex");
return p&&p.specified?parseInt(p.value,10):Sc.test(b.nodeName)||Tc.test(b.nodeName)&&b.href?0:c
}
}
}
});
Mb={
get:function(b,
p){
var g,d=e.prop(b,p);
return!0===d||"boolean"!=typeof d&&(g=b.getAttributeNode(p))&&!1!==g.nodeValue?p.toLowerCase():c
},set:function(b,p,g){
var c;
return!1===p?e.removeAttr(b,g):(c=e.propFix[g]||g,c in b&&(b[c]=!0),b.setAttribute(g,g.toLowerCase())),g
}
};
Qb||(Nb={
name:!0,id:!0,coords:!0
},da=e.valHooks.button={
get:function(b,p){
var g;
return g=b.getAttributeNode(p),g&&(Nb[p]?""!==g.value:g.specified)?g.value:c
},set:function(b,p,g){
var c=b.getAttributeNode(g);
return c||(c=D.createAttribute(g),b.setAttributeNode(c)),
c.value=p+""
}
},e.each(["width","height"],function(b,p){
e.attrHooks[p]=e.extend(e.attrHooks[p],{
set:function(b,m){
if(""===m)return b.setAttribute(p,"auto"),m
}
})
}),e.attrHooks.contenteditable={
get:da.get,set:function(b,p,g){
""===p&&(p="false");
da.set(b,p,g)
}
});
e.support.hrefNormalized||e.each(["href","src","width","height"],function(b,p){
e.attrHooks[p]=e.extend(e.attrHooks[p],{
get:function(b){
b=b.getAttribute(p,2);
return null===b?c:b
}
})
});
e.support.style||(e.attrHooks.style={
get:function(b){
return b.style.cssText.toLowerCase()||
c
},set:function(b,p){
return b.style.cssText=p+""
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
set:function(b,p){
if(e.isArray(p))return b.checked=0<=e.inArray(e(b).val(),p)
}
})
});
var fb=/^(?:textarea|input|select)$/i,Rb=/^([^\.]*|)(?:\.(.+)|)$/,Uc=/(?:^|\s)hover(\.\S+|)\b/,Vc=/^key/,Wc=/^(?:mouse|contextmenu)|click/,Sb=/^(?:focusinfocus|focusoutblur)$/,Tb=function(b){
return e.event.special.hover?b:b.replace(Uc,"mouseenter$1 mouseleave$1")
};
e.event={
add:function(b,p,g,d,n){
var f,r,l,s,t,v,ca,q,B;
if(!(3===b.nodeType||8===b.nodeType||!p||!g||!(f=e._data(b)))){
g.handler&&(ca=g,g=ca.handler,n=ca.selector);

g.guid||(g.guid=e.guid++);
(l=f.events)||(f.events=l={

});
(r=f.handle)||(f.handle=r=function(b){
return"undefined"!=typeof e&&(!b||e.event.triggered!==b.type)?e.event.dispatch.apply(r.elem,arguments):c
},r.elem=b);
p=e.trim(Tb(p)).split(" ");
for(f=0;
f<p.length;
f++){
s=Rb.exec(p[f])||[];
t=s[1];
v=(s[2]||"").split(".").sort();
B=e.event.special[t]||{

};
t=(n?B.delegateType:B.bindType)||t;
B=e.event.special[t]||{

};
s=e.extend({
type:t,origType:s[1],data:d,handler:g,guid:g.guid,selector:n,needsContext:n&&e.expr.match.needsContext.test(n),
namespace:v.join(".")
},ca);
q=l[t];
if(!q&&(q=l[t]=[],q.delegateCount=0,!B.setup||!1===B.setup.call(b,d,v,r)))b.addEventListener?b.addEventListener(t,r,!1):b.attachEvent&&b.attachEvent("on"+t,r);
B.add&&(B.add.call(b,s),s.handler.guid||(s.handler.guid=g.guid));
n?q.splice(q.delegateCount++,0,s):q.push(s);
e.event.global[t]=!0
}b=null
}
},global:{

},remove:function(b,p,g,c,d){
var n,r,f,l,s,t,v,q,B,u,y=e.hasData(b)&&e._data(b);
if(y&&(v=y.events)){
p=e.trim(Tb(p||"")).split(" ");
for(n=0;
n<p.length;
n++)if(r=Rb.exec(p[n])||
[],f=l=r[1],r=r[2],f){
q=e.event.special[f]||{

};
f=(c?q.delegateType:q.bindType)||f;
B=v[f]||[];
s=B.length;
r=r?RegExp("(^|\\.)"+r.split(".").sort().join("\\.(?:.*\\.|)")+"(\\.|$)"):null;
for(t=0;
t<B.length;
t++)u=B[t],(d||l===u.origType)&&(!g||g.guid===u.guid)&&(!r||r.test(u.namespace))&&(!c||c===u.selector||"**"===c&&u.selector)&&(B.splice(t--,1),u.selector&&B.delegateCount--,q.remove&&q.remove.call(b,u));
0===B.length&&s!==B.length&&((!q.teardown||!1===q.teardown.call(b,r,y.handle))&&e.removeEvent(b,
f,y.handle),delete v[f])
}else for(f in v)e.event.remove(b,f+p[n],g,c,!0);
e.isEmptyObject(v)&&(delete y.handle,e.removeData(b,"events",!0))
}
},customEvent:{
getData:!0,setData:!0,changeData:!0
},trigger:function(m,p,g,d){
if(!g||3!==g.nodeType&&8!==g.nodeType){
var n,f,r,l,s,t,v,q=m.type||m;
l=[];
if(!Sb.test(q+e.event.triggered)&&(0<=q.indexOf("!")&&(q=q.slice(0,-1),n=!0),0<=q.indexOf(".")&&(l=q.split("."),q=l.shift(),l.sort()),g&&!e.event.customEvent[q]||e.event.global[q]))if(m="object"==typeof m?m[e.expando]?
m:new e.Event(q,m):new e.Event(q),m.type=q,m.isTrigger=!0,m.exclusive=n,m.namespace=l.join("."),m.namespace_re=m.namespace?RegExp("(^|\\.)"+l.join("\\.(?:.*\\.|)")+"(\\.|$)"):null,l=0>q.indexOf(":")?"on"+q:"",g){
if(m.result=c,m.target||(m.target=g),p=null!=p?e.makeArray(p):[],p.unshift(m),s=e.event.special[q]||{

},!(s.trigger&&!1===s.trigger.apply(g,p))){
v=[[g,s.bindType||q]];
if(!d&&!s.noBubble&&!e.isWindow(g)){
f=s.delegateType||q;
n=Sb.test(f+q)?g:g.parentNode;
for(r=g;
n;
n=n.parentNode)v.push([n,f]),
r=n;
r===(g.ownerDocument||D)&&v.push([r.defaultView||r.parentWindow||b,f])
}for(f=0;
f<v.length&&!m.isPropagationStopped();
f++)n=v[f][0],m.type=v[f][1],(t=(e._data(n,"events")||{

})[m.type]&&e._data(n,"handle"))&&t.apply(n,p),(t=l&&n[l])&&e.acceptData(n)&&t.apply&&!1===t.apply(n,p)&&m.preventDefault();
return m.type=q,!d&&!m.isDefaultPrevented()&&(!s._default||!1===s._default.apply(g.ownerDocument,p))&&("click"!==q||!e.nodeName(g,"a"))&&e.acceptData(g)&&l&&g[q]&&("focus"!==q&&"blur"!==q||0!==m.target.offsetWidth)&&
!e.isWindow(g)&&(r=g[l],r&&(g[l]=null),e.event.triggered=q,g[q](),e.event.triggered=c,r&&(g[l]=r)),m.result
}
}else for(f in g=e.cache,g)g[f].events&&g[f].events[q]&&e.event.trigger(m,p,g[f].handle.elem,!0)
}
},dispatch:function(m){
m=e.event.fix(m||b.event);
var p,g,d,n,f,r,l=(e._data(this,"events")||{

})[m.type]||[],s=l.delegateCount,t=aa.call(arguments),q=!m.exclusive&&!m.namespace,v=e.event.special[m.type]||{

},B=[];
t[0]=m;
m.delegateTarget=this;
if(!(v.preDispatch&&!1===v.preDispatch.call(this,m))){
if(s&&
(!m.button||"click"!==m.type))for(g=m.target;
g!=this;
g=g.parentNode||this)if(!0!==g.disabled||"click"!==m.type){
n={

};
f=[];
for(p=0;
p<s;
p++)d=l[p],r=d.selector,n[r]===c&&(n[r]=d.needsContext?0<=e(r,this).index(g):e.find(r,this,null,[g]).length),n[r]&&f.push(d);
f.length&&B.push({
elem:g,matches:f
})
}l.length>s&&B.push({
elem:this,matches:l.slice(s)
});
for(p=0;
p<B.length&&!m.isPropagationStopped();
p++){
n=B[p];
m.currentTarget=n.elem;
for(g=0;
g<n.matches.length&&!m.isImmediatePropagationStopped();
g++)if(d=n.matches[g],
q||!m.namespace&&!d.namespace||m.namespace_re&&m.namespace_re.test(d.namespace))m.data=d.data,m.handleObj=d,d=((e.event.special[d.origType]||{

}).handle||d.handler).apply(n.elem,t),d!==c&&(m.result=d,!1===d&&(m.preventDefault(),m.stopPropagation()))
}return v.postDispatch&&v.postDispatch.call(this,m),m.result
}
},props:"attrChange attrName relatedNode srcElement altKey bubbles cancelable ctrlKey currentTarget eventPhase metaKey relatedTarget shiftKey target timeStamp view which".split(" "),fixHooks:{

},
keyHooks:{
props:["char","charCode","key","keyCode"],filter:function(b,p){
return null==b.which&&(b.which=null!=p.charCode?p.charCode:p.keyCode),b
}
},mouseHooks:{
props:"button buttons clientX clientY fromElement offsetX offsetY pageX pageY screenX screenY toElement".split(" "),filter:function(b,p){
var g,e,d,n=p.button,r=p.fromElement;
return null==b.pageX&&null!=p.clientX&&(g=b.target.ownerDocument||D,e=g.documentElement,d=g.body,b.pageX=p.clientX+(e&&e.scrollLeft||d&&d.scrollLeft||0)-(e&&e.clientLeft||
d&&d.clientLeft||0),b.pageY=p.clientY+(e&&e.scrollTop||d&&d.scrollTop||0)-(e&&e.clientTop||d&&d.clientTop||0)),!b.relatedTarget&&r&&(b.relatedTarget=r===b.target?p.toElement:r),!b.which&&n!==c&&(b.which=n&1?1:n&2?3:n&4?2:0),b
}
},fix:function(b){
if(b[e.expando])return b;
var p,g,c=b,d=e.event.fixHooks[b.type]||{

},n=d.props?this.props.concat(d.props):this.props;
b=e.Event(c);
for(p=n.length;
p;
)g=n[--p],b[g]=c[g];
return b.target||(b.target=c.srcElement||D),3===b.target.nodeType&&(b.target=b.target.parentNode),
b.metaKey=!!b.metaKey,d.filter?d.filter(b,c):b
},special:{
load:{
noBubble:!0
},focus:{
delegateType:"focusin"
},blur:{
delegateType:"focusout"
},beforeunload:{
setup:function(b,p,g){
e.isWindow(this)&&(this.onbeforeunload=g)
},teardown:function(b,p){
this.onbeforeunload===p&&(this.onbeforeunload=null)
}
}
},simulate:function(b,p,g,c){
b=e.extend(new e.Event,g,{
type:b,isSimulated:!0,originalEvent:{

}
});
c?e.event.trigger(b,null,p):e.event.dispatch.call(p,b);
b.isDefaultPrevented()&&g.preventDefault()
}
};
e.event.handle=
e.event.dispatch;
e.removeEvent=D.removeEventListener?function(b,p,g){
b.removeEventListener&&b.removeEventListener(p,g,!1)
}:function(b,p,g){
p="on"+p;
b.detachEvent&&("undefined"==typeof b[p]&&(b[p]=null),b.detachEvent(p,g))
};
e.Event=function(b,p){
if(this instanceof e.Event)b&&b.type?(this.originalEvent=b,this.type=b.type,this.isDefaultPrevented=b.defaultPrevented||!1===b.returnValue||b.getPreventDefault&&b.getPreventDefault()?q:l):this.type=b,p&&e.extend(this,p),this.timeStamp=b&&b.timeStamp||e.now(),
this[e.expando]=!0;
else return new e.Event(b,p)
};
e.Event.prototype={
preventDefault:function(){
this.isDefaultPrevented=q;
var b=this.originalEvent;
b&&(b.preventDefault?b.preventDefault():b.returnValue=!1)
},stopPropagation:function(){
this.isPropagationStopped=q;
var b=this.originalEvent;
b&&(b.stopPropagation&&b.stopPropagation(),b.cancelBubble=!0)
},stopImmediatePropagation:function(){
this.isImmediatePropagationStopped=q;
this.stopPropagation()
},isDefaultPrevented:l,isPropagationStopped:l,isImmediatePropagationStopped:l
};

e.each({
mouseenter:"mouseover",mouseleave:"mouseout"
},function(b,p){
e.event.special[b]={
delegateType:p,bindType:p,handle:function(b){
var m,c=b.relatedTarget,d=b.handleObj;
if(!c||c!==this&&!e.contains(this,c))b.type=d.origType,m=d.handler.apply(this,arguments),b.type=p;
return m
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
if(fb.test(this.nodeName)){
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
fb.test(b.nodeName)&&!e._data(b,"_change_attached")&&(e.event.add(b,"change._change",function(b){
this.parentNode&&!b.isSimulated&&!b.isTrigger&&
e.event.simulate("change",this.parentNode,b,!0)
}),e._data(b,"_change_attached",!0))
})
},handle:function(b){
var p=b.target;
if(this!==p||b.isSimulated||b.isTrigger||"radio"!==p.type&&"checkbox"!==p.type)return b.handleObj.handler.apply(this,arguments)
},teardown:function(){
return e.event.remove(this,"._change"),!fb.test(this.nodeName)
}
});
e.support.focusinBubbles||e.each({
focus:"focusin",blur:"focusout"
},function(b,p){
var g=0,c=function(b){
e.event.simulate(p,b.target,e.event.fix(b),!0)
};
e.event.special[p]=
{
setup:function(){
0===g++&&D.addEventListener(b,c,!0)
},teardown:function(){
0===--g&&D.removeEventListener(b,c,!0)
}
}
});
e.fn.extend({
on:function(b,p,g,d,n){
var f,r;
if("object"==typeof b){
"string"!=typeof p&&(g=g||p,p=c);
for(r in b)this.on(r,p,g,b[r],n);
return this
}null==g&&null==d?(d=p,g=p=c):null==d&&("string"==typeof p?(d=g,g=c):(d=g,g=p,p=c));
if(!1===d)d=l;
else if(!d)return this;
return 1===n&&(f=d,d=function(b){
return e().off(b),f.apply(this,arguments)
},d.guid=f.guid||(f.guid=e.guid++)),this.each(function(){
e.event.add(this,
b,d,g,p)
})
},one:function(b,p,g,c){
return this.on(b,p,g,c,1)
},off:function(b,p,g){
var d,n;
if(b&&b.preventDefault&&b.handleObj)return d=b.handleObj,e(b.delegateTarget).off(d.namespace?d.origType+"."+d.namespace:d.origType,d.selector,d.handler),this;
if("object"==typeof b){
for(n in b)this.off(n,p,b[n]);
return this
}if(!1===p||"function"==typeof p)g=p,p=c;
return!1===g&&(g=l),this.each(function(){
e.event.remove(this,b,g,p)
})
},bind:function(b,p,g){
return this.on(b,null,p,g)
},unbind:function(b,p){
return this.off(b,
null,p)
},live:function(b,p,g){
return e(this.context).on(b,this.selector,p,g),this
},die:function(b,p){
return e(this.context).off(b,this.selector||"**",p),this
},delegate:function(b,p,g,c){
return this.on(p,b,g,c)
},undelegate:function(b,p,g){
return 1===arguments.length?this.off(b,"**"):this.off(p,b||"**",g)
},trigger:function(b,p){
return this.each(function(){
e.event.trigger(b,p,this)
})
},triggerHandler:function(b,p){
if(this[0])return e.event.trigger(b,p,this[0],!0)
},toggle:function(b){
var p=arguments,g=
b.guid||e.guid++,c=0,d=function(g){
var d=(e._data(this,"lastToggle"+b.guid)||0)%c;
return e._data(this,"lastToggle"+b.guid,d+1),g.preventDefault(),p[d].apply(this,arguments)||!1
};
for(d.guid=g;
c<p.length;
)p[c++].guid=g;
return this.click(d)
},hover:function(b,p){
return this.mouseenter(b).mouseleave(p||b)
}
});
e.each("blur focus focusin focusout load resize scroll unload click dblclick mousedown mouseup mousemove mouseover mouseout mouseenter mouseleave change select submit keydown keypress keyup error contextmenu".split(" "),
function(b,p){
e.fn[p]=function(b,m){
return null==m&&(m=b,b=null),0<arguments.length?this.on(p,null,b,m):this.trigger(p)
};
Vc.test(p)&&(e.event.fixHooks[p]=e.event.keyHooks);
Wc.test(p)&&(e.event.fixHooks[p]=e.event.mouseHooks)
});
var Xc=b,F=function(b,p,c,e){
c=c||[];
p=p||X;
var d,n,r,f,l=p.nodeType;
if(!b||"string"!=typeof b)return c;
if(1!==l&&9!==l)return[];
r=Ma(p);
if(!r&&!e&&(d=Yc.exec(b)))if(f=d[1])if(9===l){
n=p.getElementById(f);
if(!n||!n.parentNode)return c;
if(n.id===f)return c.push(n),c
}else{
if(p.ownerDocument&&
(n=p.ownerDocument.getElementById(f))&&Ub(p,n)&&n.id===f)return c.push(n),c
}else{
if(d[2])return qa.apply(c,ra.call(p.getElementsByTagName(b),0)),c;
if((f=d[3])&&Vb&&p.getElementsByClassName)return qa.apply(c,ra.call(p.getElementsByClassName(f),0)),c
}return gb(b.replace(Na,"$1"),p,c,e,r)
},xa=function(b){
return function(p){
return"input"===p.nodeName.toLowerCase()&&p.type===b
}
},Wb=function(b){
return function(p){
var c=p.nodeName.toLowerCase();
return("input"===c||"button"===c)&&p.type===b
}
},ka=function(b){
return Y(function(p){
return p=
+p,Y(function(c,e){
for(var d,n=b([],c.length,p),r=n.length;
r--;
)c[d=n[r]]&&(c[d]=!(e[d]=c[d]))
})
})
},Oa=function(b,p,c){
if(b===p)return c;
for(b=b.nextSibling;
b;
){
if(b===p)return-1;
b=b.nextSibling
}return 1
},Qa=function(b,p){
var c,e,d,n,r,f,l;
if(r=Xb[O][b])return p?0:r.slice(0);
r=b;
f=[];
for(l=H.preFilter;
r;
){
if(!c||(e=Zc.exec(r)))e&&(r=r.slice(e[0].length)),f.push(d=[]);
c=!1;
if(e=$c.exec(r))d.push(c=new Yb(e.shift())),r=r.slice(c.length),c.type=e[0].replace(Na," ");
for(n in H.filter)(e=Pa[n].exec(r))&&
(!l[n]||(e=l[n](e,X,!0)))&&(d.push(c=new Yb(e.shift())),r=r.slice(c.length),c.type=n,c.matches=e);
if(!c)break
}return p?r.length:r?F.error(b):Xb(b,f).slice(0)
},ib=function(b,c,g){
var e=c.dir,d=g&&"parentNode"===c.dir,n=ad++;
return c.first?function(c,p,g){
for(;
c=c[e];
)if(d||1===c.nodeType)return b(c,p,g)
}:function(c,p,g){
if(g)for(;
c=c[e];
){
if((d||1===c.nodeType)&&b(c,p,g))return c
}else for(var f,l=ya+" "+n+" ",s=l+hb;
c=c[e];
)if(d||1===c.nodeType){
if((f=c[O])===s)return c.sizset;
if("string"==typeof f&&
0===f.indexOf(l)){
if(c.sizset)return c
}else{
c[O]=s;
if(b(c,p,g))return c.sizset=!0,c;
c.sizset=!1
}
}
}
},jb=function(b){
return 1<b.length?function(c,g,e){
for(var d=b.length;
d--;
)if(!b[d](c,g,e))return!1;
return!0
}:b[0]
},Ra=function(b,c,g,e,d){
for(var n,f=[],l=0,s=b.length,t=null!=c;
l<s;
l++)if(n=b[l])if(!g||g(n,e,d))f.push(n),t&&c.push(l);
return f
},kb=function(b,c,g,e,d,n){
return e&&!e[O]&&(e=kb(e)),d&&!d[O]&&(d=kb(d,n)),Y(function(n,f,l,s){
if(!n||!d){
var t,G,q=[],v=[],B=f.length;
if(!(G=n)){
G=c||"*";
var u=
l.nodeType?[l]:l,y=[];
t=0;
for(var x=u.length;
t<x;
t++)F(G,u[t],y,n);
G=y
}u=b&&(n||!c)?Ra(G,q,b,l,s):G;
y=g?d||(n?b:B||e)?[]:f:u;
g&&g(u,y,l,s);
if(e){
G=Ra(y,v);
e(G,[],l,s);
for(l=G.length;
l--;
)if(t=G[l])y[v[l]]=!(u[v[l]]=t)
}if(n)for(l=b&&y.length;
l--;
){
if(t=y[l])n[q[l]]=!(f[q[l]]=t)
}else y=Ra(y===f?y.splice(B,y.length):y),d?d(null,f,y,s):qa.apply(f,y)
}
})
},lb=function(b){
var c,g,e,d=b.length,n=H.relative[b[0].type];
g=n||H.relative[" "];
for(var f=n?1:0,l=ib(function(b){
return b===c
},g,!0),s=ib(function(b){
return-1<
Zb.call(c,b)
},g,!0),t=[function(b,m,g){
return!n&&(g||m!==Sa)||((c=m).nodeType?l(b,m,g):s(b,m,g))
}];
f<d;
f++)if(g=H.relative[b[f].type])t=[ib(jb(t),g)];
else{
g=H.filter[b[f].type].apply(null,b[f].matches);
if(g[O]){
for(e=++f;
e<d&&!H.relative[b[e].type];
e++);
return kb(1<f&&jb(t),1<f&&b.slice(0,f-1).join("").replace(Na,"$1"),g,f<e&&lb(b.slice(f,e)),e<d&&lb(b=b.slice(e)),e<d&&b.join(""))
}t.push(g)
}return jb(t)
},gb=function(b,c,g,e,d){
var n,f,l,s,t=Qa(b);
if(!e&&1===t.length){
f=t[0]=t[0].slice(0);
if(2<f.length&&
"ID"===(l=f[0]).type&&9===c.nodeType&&!d&&H.relative[f[1].type]){
c=H.find.ID(l.matches[0].replace(la,""),c,d)[0];
if(!c)return g;
b=b.slice(f.shift().length)
}for(n=Pa.POS.test(b)?-1:f.length-1;
0<=n;
n--){
l=f[n];
if(H.relative[s=l.type])break;
if(s=H.find[s])if(e=s(l.matches[0].replace(la,""),mb.test(f[0].type)&&c.parentNode||c,d)){
f.splice(n,1);
b=e.length&&f.join("");
if(!b)return qa.apply(g,ra.call(e,0)),g;
break
}
}
}return nb(b,t)(e,c,d,g,mb.test(b)),g
},$b=function(){

},hb,ob,H,Ta,Ma,Ub,nb,pb,za,Sa,ac=!0,
O=("sizcache"+Math.random()).replace(".",""),Yb=String,X=Xc.document,W=X.documentElement,ya=0,ad=0,bd=[].pop,qa=[].push,ra=[].slice,Zb=[].indexOf||function(b){
for(var c=0,g=this.length;
c<g;
c++)if(this[c]===b)return c;
return-1
},Y=function(b,c){
return b[O]=null==c||c,b
},qb=function(){
var b={

},c=[];
return Y(function(g,e){
return c.push(g)>H.cacheLength&&delete b[c.shift()],b[g]=e
},b)
},bc=qb(),Xb=qb(),cc=qb(),dc="\\[[\\x20\\t\\r\\n\\f]*((?:\\\\.|[-\\w]|[^\\x00-\\xa0])+)[\\x20\\t\\r\\n\\f]*(?:([*^$|!~]?=)[\\x20\\t\\r\\n\\f]*(?:(['\"])((?:\\\\.|[^\\\\])*?)\\3|("+
"(?:\\\\.|[-\\w]|[^\\x00-\\xa0])+".replace("w","w#")+")|)|)[\\x20\\t\\r\\n\\f]*\\]",rb=":((?:\\\\.|[-\\w]|[^\\x00-\\xa0])+)(?:\\((?:(['\"])((?:\\\\.|[^\\\\])*?)\\2|([^()[\\]]*|(?:(?:"+dc+")|[^:]|\\\\.)*|.*))\\)|)",Na=/^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,Zc=/^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,$c=/^[\x20\t\r\n\f]*([\x20\t\r\n\f>+~])[\x20\t\r\n\f]*/,cd=RegExp(rb),Yc=/^(?:#([\w\-]+)|(\w+)|\.([\w\-]+))$/,mb=/[\x20\t\r\n\f]*[+~]/,dd=/h\d/i,ed=/input|select|textarea|button/i,la=/\\(?!\\)/g,
Pa={
ID:/^#((?:\\.|[-\w]|[^\x00-\xa0])+)/,CLASS:/^\.((?:\\.|[-\w]|[^\x00-\xa0])+)/,NAME:/^\[name=['"]?((?:\\.|[-\w]|[^\x00-\xa0])+)['"]?\]/,TAG:RegExp("^("+"(?:\\\\.|[-\\w]|[^\\x00-\\xa0])+".replace("w","w*")+")"),ATTR:RegExp("^"+dc),PSEUDO:RegExp("^"+rb),POS:/:(even|odd|eq|gt|lt|nth|first|last)(?:\([\x20\t\r\n\f]*((?:-\d)?\d*)[\x20\t\r\n\f]*\)|)(?=[^-]|$)/i,CHILD:RegExp("^:(only|nth|first|last)-child(?:\\([\\x20\\t\\r\\n\\f]*(even|odd|(([+-]|)(\\d*)n|)[\\x20\\t\\r\\n\\f]*(?:([+-]|)[\\x20\\t\\r\\n\\f]*(\\d+)|))[\\x20\\t\\r\\n\\f]*\\)|)",
"i"),needsContext:RegExp("^[\\x20\\t\\r\\n\\f]*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\\([\\x20\\t\\r\\n\\f]*((?:-\\d)?\\d*)[\\x20\\t\\r\\n\\f]*\\)|)(?=[^-]|$)","i")
},ea=function(b){
var c=X.createElement("div");
try{
return b(c)
}catch(g){
return!1
}finally{

}
},fd=ea(function(b){
return b.appendChild(X.createComment("")),!b.getElementsByTagName("*").length
}),gd=ea(function(b){
return b.innerHTML="<a href='#'></a>",b.firstChild&&"undefined"!==typeof b.firstChild.getAttribute&&"#"===b.firstChild.getAttribute("href")
}),
hd=ea(function(b){
b.innerHTML="<select></select>";
b=typeof b.lastChild.getAttribute("multiple");
return"boolean"!==b&&"string"!==b
}),Vb=ea(function(b){
return b.innerHTML="<div class='hidden e'></div><div class='hidden'></div>",!b.getElementsByClassName||!b.getElementsByClassName("e").length?!1:(b.lastChild.className="e",2===b.getElementsByClassName("e").length)
}),id=ea(function(b){
b.id=O+0;
b.innerHTML="<a name='"+O+"'></a><div name='"+O+"'></div>";
W.insertBefore(b,W.firstChild);
var c=X.getElementsByName&&
X.getElementsByName(O).length===2+X.getElementsByName(O+0).length;
return ob=!X.getElementById(O),W.removeChild(b),c
});
try{
ra.call(W.childNodes,0)[0].nodeType
}catch(Sd){
ra=function(b){
for(var c,g=[];
c=this[b];
b++)g.push(c);
return g
}
}F.matches=function(b,c){
return F(b,null,null,c)
};
F.matchesSelector=function(b,c){
return 0<F(c,null,null,[b]).length
};
Ta=F.getText=function(b){
var c,g="",e=0;
if(c=b.nodeType)if(1===c||9===c||11===c){
if("string"==typeof b.textContent)return b.textContent;
for(b=b.firstChild;
b;
b=
b.nextSibling)g+=Ta(b)
}else{
if(3===c||4===c)return b.nodeValue
}else for(;
c=b[e];
e++)g+=Ta(c);
return g
};
Ma=F.isXML=function(b){
return(b=b&&(b.ownerDocument||b).documentElement)?"HTML"!==b.nodeName:!1
};
Ub=F.contains=W.contains?function(b,c){
var g=9===b.nodeType?b.documentElement:b,e=c&&c.parentNode;
return b===e||!(!e||!(1===e.nodeType&&g.contains&&g.contains(e)))
}:W.compareDocumentPosition?function(b,c){
return c&&!!(b.compareDocumentPosition(c)&16)
}:function(b,c){
for(;
c=c.parentNode;
)if(c===b)return!0;

return!1
};
F.attr=function(b,c){
var g,e=Ma(b);
return e||(c=c.toLowerCase()),(g=H.attrHandle[c])?g(b):e||hd?b.getAttribute(c):(g=b.getAttributeNode(c),g?"boolean"==typeof b[c]?b[c]?c:null:g.specified?g.value:null:null)
};
H=F.selectors={
cacheLength:50,createPseudo:Y,match:Pa,attrHandle:gd?{

}:{
href:function(b){
return b.getAttribute("href",2)
},type:function(b){
return b.getAttribute("type")
}
},find:{
ID:ob?function(b,c,g){
if("undefined"!==typeof c.getElementById&&!g)return(b=c.getElementById(b))&&b.parentNode?
[b]:[]
}:function(b,c,g){
if("undefined"!==typeof c.getElementById&&!g)return(c=c.getElementById(b))?c.id===b||"undefined"!==typeof c.getAttributeNode&&c.getAttributeNode("id").value===b?[c]:void 0:[]
},TAG:fd?function(b,c){
if("undefined"!==typeof c.getElementsByTagName)return c.getElementsByTagName(b)
}:function(b,c){
var g=c.getElementsByTagName(b);
if("*"===b){
for(var e,d=[],n=0;
e=g[n];
n++)1===e.nodeType&&d.push(e);
return d
}return g
},NAME:id&&function(b,c){
if("undefined"!==typeof c.getElementsByName)return c.getElementsByName(name)
},
CLASS:Vb&&function(b,c,g){
if("undefined"!==typeof c.getElementsByClassName&&!g)return c.getElementsByClassName(b)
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
return b[1]=b[1].replace(la,""),b[3]=(b[4]||b[5]||"").replace(la,""),"~="===b[2]&&(b[3]=" "+b[3]+" "),b.slice(0,4)
},CHILD:function(b){
return b[1]=b[1].toLowerCase(),"nth"===b[1]?(b[2]||F.error(b[0]),b[3]=+(b[3]?b[4]+(b[5]||1):
2*("even"===b[2]||"odd"===b[2])),b[4]=+(b[6]+b[7]||"odd"===b[2])):b[2]&&F.error(b[0]),b
},PSEUDO:function(b){
var c,g;
if(Pa.CHILD.test(b[0]))return null;
if(b[3])b[2]=b[3];
else if(c=b[4])cd.test(c)&&(g=Qa(c,!0))&&(g=c.indexOf(")",c.length-g)-c.length)&&(c=c.slice(0,g),b[0]=b[0].slice(0,g)),b[2]=c;
return b.slice(0,3)
}
},filter:{
ID:ob?function(b){
return b=b.replace(la,""),function(c){
return c.getAttribute("id")===b
}
}:function(b){
return b=b.replace(la,""),function(c){
return(c="undefined"!==typeof c.getAttributeNode&&
c.getAttributeNode("id"))&&c.value===b
}
},TAG:function(b){
return"*"===b?function(){
return!0
}:(b=b.replace(la,"").toLowerCase(),function(c){
return c.nodeName&&c.nodeName.toLowerCase()===b
})
},CLASS:function(b){
var c=bc[O][b];
return c||(c=bc(b,RegExp("(^|[\\x20\\t\\r\\n\\f])"+b+"([\\x20\\t\\r\\n\\f]|$)"))),function(b){
return c.test(b.className||"undefined"!==typeof b.getAttribute&&b.getAttribute("class")||"")
}
},ATTR:function(b,c,g){
return function(e){
e=F.attr(e,b);
return null==e?"!="===c:c?(e+="","="===
c?e===g:"!="===c?e!==g:"^="===c?g&&0===e.indexOf(g):"*="===c?g&&-1<e.indexOf(g):"$="===c?g&&e.substr(e.length-g.length)===g:"~="===c?-1<(" "+e+" ").indexOf(g):"|="===c?e===g||e.substr(0,g.length+1)===g+"-":!1):!0
}
},CHILD:function(b,c,e,d){
return"nth"===b?function(b){
var m,c;
m=b.parentNode;
if(1===e&&0===d)return!0;
if(m){
c=0;
for(m=m.firstChild;
m&&!(1===m.nodeType&&(c++,b===m));
m=m.nextSibling);

}return c-=d,c===e||0===c%e&&0<=c/e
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
var e,d=H.pseudos[b]||H.setFilters[b.toLowerCase()]||F.error("unsupported pseudo: "+b);
return d[O]?d(c):1<d.length?(e=[b,b,"",c],H.setFilters.hasOwnProperty(b.toLowerCase())?Y(function(b,m){
for(var e,g=d(b,c),n=g.length;
n--;
)e=Zb.call(b,g[n]),b[e]=!(m[e]=g[n])
}):function(b){
return d(b,0,e)
}):d
}
},pseudos:{
not:Y(function(b){
var c=[],e=[],d=nb(b.replace(Na,"$1"));

return d[O]?Y(function(b,m,c,e){
e=d(b,null,e,[]);
for(var g=b.length;
g--;
)if(c=e[g])b[g]=!(m[g]=c)
}):function(b,m,n){
return c[0]=b,d(c,null,n,e),!e.pop()
}
}),has:Y(function(b){
return function(c){
return 0<F(b,c).length
}
}),contains:Y(function(b){
return function(c){
return-1<(c.textContent||c.innerText||Ta(c)).indexOf(b)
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
return dd.test(b.nodeName)
},text:function(b){
var c,e;
return"input"===b.nodeName.toLowerCase()&&"text"===(c=b.type)&&(null==(e=b.getAttribute("type"))||e.toLowerCase()===c)
},radio:xa("radio"),checkbox:xa("checkbox"),
file:xa("file"),password:xa("password"),image:xa("image"),submit:Wb("submit"),reset:Wb("reset"),button:function(b){
var c=b.nodeName.toLowerCase();
return"input"===c&&"button"===b.type||"button"===c
},input:function(b){
return ed.test(b.nodeName)
},focus:function(b){
var c=b.ownerDocument;
return b===c.activeElement&&(!c.hasFocus||c.hasFocus())&&(!!b.type||!!b.href)
},active:function(b){
return b===b.ownerDocument.activeElement
},first:ka(function(){
return[0]
}),last:ka(function(b,c){
return[c-1]
}),eq:ka(function(b,
c,e){
return[0>e?e+c:e]
}),even:ka(function(b,c){
for(var e=0;
e<c;
e+=2)b.push(e);
return b
}),odd:ka(function(b,c){
for(var e=1;
e<c;
e+=2)b.push(e);
return b
}),lt:ka(function(b,c,e){
for(c=0>e?e+c:e;
0<=--c;
)b.push(c);
return b
}),gt:ka(function(b,c,e){
for(e=0>e?e+c:e;
++e<c;
)b.push(e);
return b
})
}
};
pb=W.compareDocumentPosition?function(b,c){
return b===c?(za=!0,0):(!b.compareDocumentPosition||!c.compareDocumentPosition?b.compareDocumentPosition:b.compareDocumentPosition(c)&4)?-1:1
}:function(b,c){
if(b===c)return za=
!0,0;
if(b.sourceIndex&&c.sourceIndex)return b.sourceIndex-c.sourceIndex;
var e,d,n=[],f=[];
e=b.parentNode;
d=c.parentNode;
var r=e;
if(e===d)return Oa(b,c);
if(!e)return-1;
if(!d)return 1;
for(;
r;
)n.unshift(r),r=r.parentNode;
for(r=d;
r;
)f.unshift(r),r=r.parentNode;
e=n.length;
d=f.length;
for(r=0;
r<e&&r<d;
r++)if(n[r]!==f[r])return Oa(n[r],f[r]);
return r===e?Oa(b,f[r],-1):Oa(n[r],c,1)
};
[0,0].sort(pb);
ac=!za;
F.uniqueSort=function(b){
var c,e=1;
za=ac;
b.sort(pb);
if(za)for(;
c=b[e];
e++)c===b[e-1]&&b.splice(e--,1);

return b
};
F.error=function(b){
throw Error("Syntax error, unrecognized expression: "+b);

};
nb=F.compile=function(b,c){
var e,d=[],n=[],f=cc[O][b];
if(!f){
c||(c=Qa(b));
for(e=c.length;
e--;
)f=lb(c[e]),f[O]?d.push(f):n.push(f);
var r=0<d.length,l=0<n.length,s=function(b,c,m,e,g){
var p,f,t=[],q=0,v="0",G=b&&[],B=null!=g,u=Sa,y=b||l&&H.find.TAG("*",g&&c.parentNode||c),x=ya+=null==u?1:Math.E;
for(B&&(Sa=c!==X&&c,hb=s.el);
null!=(g=y[v]);
v++){
if(l&&g){
for(p=0;
f=n[p];
p++)if(f(g,c,m)){
e.push(g);
break
}B&&(ya=x,hb=
++s.el)
}r&&((g=!f&&g)&&q--,b&&G.push(g))
}q+=v;
if(r&&v!==q){
for(p=0;
f=d[p];
p++)f(G,t,c,m);
if(b){
if(0<q)for(;
v--;
)!G[v]&&!t[v]&&(t[v]=bd.call(e));
t=Ra(t)
}qa.apply(e,t);
B&&!b&&0<t.length&&1<q+d.length&&F.uniqueSort(e)
}return B&&(ya=x,Sa=u),G
};
e=(s.el=0,r?Y(s):s);
f=cc(b,e)
}return f
};
if(X.querySelectorAll){
var ec,jd=gb,kd=/'|\\/g,ld=/\=[\x20\t\r\n\f]*([^'"\]]*)[\x20\t\r\n\f]*\]/g,Z=[":focus"],Ua=[":active",":focus"],Va=W.matchesSelector||W.mozMatchesSelector||W.webkitMatchesSelector||W.oMatchesSelector||
W.msMatchesSelector;
ea(function(b){
b.innerHTML="<select><option selected=''></option></select>";
b.querySelectorAll("[selected]").length||Z.push("\\[[\\x20\\t\\r\\n\\f]*(?:checked|disabled|ismap|multiple|readonly|selected|value)");
b.querySelectorAll(":checked").length||Z.push(":checked")
});
ea(function(b){
b.innerHTML="<p test=''></p>";
b.querySelectorAll("[test^='']").length&&Z.push("[*^$]=[\\x20\\t\\r\\n\\f]*(?:\"\"|'')");
b.innerHTML="<input type='hidden'/>";
b.querySelectorAll(":enabled").length||Z.push(":enabled",
":disabled")
});
Z=RegExp(Z.join("|"));
gb=function(b,c,e,d,n){
if(!d&&!n&&(!Z||!Z.test(b))){
var f,r,l=!0,s=O;
r=c;
f=9===c.nodeType&&b;
if(1===c.nodeType&&"object"!==c.nodeName.toLowerCase()){
f=Qa(b);
(l=c.getAttribute("id"))?s=l.replace(kd,"\\$&"):c.setAttribute("id",s);
s="[id='"+s+"'] ";
for(r=f.length;
r--;
)f[r]=s+f[r].join("");
r=mb.test(b)&&c.parentNode||c;
f=f.join(",")
}if(f)try{
return qa.apply(e,ra.call(r.querySelectorAll(f),0)),e
}catch(t){

}finally{
l||c.removeAttribute("id")
}
}return jd(b,c,e,d,n)
};
Va&&
(ea(function(b){
ec=Va.call(b,"div");
try{
Va.call(b,"[test!='']:sizzle"),Ua.push("!=",rb)
}catch(c){

}
}),Ua=RegExp(Ua.join("|")),F.matchesSelector=function(b,c){
c=c.replace(ld,"='$1']");
if(!Ma(b)&&!Ua.test(c)&&(!Z||!Z.test(c)))try{
var e=Va.call(b,c);
if(e||ec||b.document&&11!==b.document.nodeType)return e
}catch(d){

}return 0<F(c,null,null,[b]).length
})
}H.pseudos.nth=H.pseudos.eq;
H.filters=$b.prototype=H.pseudos;
H.setFilters=new $b;
F.attr=e.attr;
e.find=F;
e.expr=F.selectors;
e.expr[":"]=e.expr.pseudos;
e.unique=
F.uniqueSort;
e.text=F.getText;
e.isXMLDoc=F.isXML;
e.contains=F.contains;
var md=/Until$/,nd=/^(?:parents|prev(?:Until|All))/,wc=/^.[^:#\[\.,]*$/,fc=e.expr.match.needsContext,od={
children:!0,contents:!0,next:!0,prev:!0
};
e.fn.extend({
find:function(b){
var c,g,d,n,f,r,l=this;
if("string"!=typeof b)return e(b).filter(function(){
c=0;
for(g=l.length;
c<g;
c++)if(e.contains(l[c],this))return!0
});
r=this.pushStack("","find",b);
c=0;
for(g=this.length;
c<g;
c++)if(d=r.length,e.find(b,this[c],r),0<c)for(n=d;
n<r.length;
n++)for(f=
0;
f<d;
f++)if(r[f]===r[n]){
r.splice(n--,1);
break
}return r
},has:function(b){
var c,g=e(b,this),d=g.length;
return this.filter(function(){
for(c=0;
c<d;
c++)if(e.contains(this,g[c]))return!0
})
},not:function(b){
return this.pushStack(v(this,b,!1),"not",b)
},filter:function(b){
return this.pushStack(v(this,b,!0),"filter",b)
},is:function(b){
return!!b&&("string"==typeof b?fc.test(b)?0<=e(b,this.context).index(this[0]):0<e.filter(b,this).length:0<this.filter(b).length)
},closest:function(b,c){
for(var g,d=0,n=this.length,
f=[],r=fc.test(b)||"string"!=typeof b?e(b,c||this.context):0;
d<n;
d++)for(g=this[d];
g&&g.ownerDocument&&g!==c&&11!==g.nodeType;
){
if(r?-1<r.index(g):e.find.matchesSelector(g,b)){
f.push(g);
break
}g=g.parentNode
}return f=1<f.length?e.unique(f):f,this.pushStack(f,"closest",b)
},index:function(b){
return b?"string"==typeof b?e.inArray(this[0],e(b)):e.inArray(b.jquery?b[0]:b,this):this[0]&&this[0].parentNode?this.prevAll().length:-1
},add:function(b,c){
var g="string"==typeof b?e(b,c):e.makeArray(b&&b.nodeType?
[b]:b),d=e.merge(this.get(),g);
return this.pushStack(x(g[0])||x(d[0])?d:e.unique(d))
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
},parentsUntil:function(b,c,g){
return e.dir(b,"parentNode",g)
},next:function(b){
return z(b,"nextSibling")
},prev:function(b){
return z(b,"previousSibling")
},nextAll:function(b){
return e.dir(b,
"nextSibling")
},prevAll:function(b){
return e.dir(b,"previousSibling")
},nextUntil:function(b,c,g){
return e.dir(b,"nextSibling",g)
},prevUntil:function(b,c,g){
return e.dir(b,"previousSibling",g)
},siblings:function(b){
return e.sibling((b.parentNode||{

}).firstChild,b)
},children:function(b){
return e.sibling(b.firstChild)
},contents:function(b){
return e.nodeName(b,"iframe")?b.contentDocument||b.contentWindow.document:e.merge([],b.childNodes)
}
},function(b,c){
e.fn[b]=function(g,d){
var n=e.map(this,c,g);
return md.test(b)||
(d=g),d&&"string"==typeof d&&(n=e.filter(d,n)),n=1<this.length&&!od[b]?e.unique(n):n,1<this.length&&nd.test(b)&&(n=n.reverse()),this.pushStack(n,b,aa.call(arguments).join(","))
}
});
e.extend({
filter:function(b,c,g){
return g&&(b=":not("+b+")"),1===c.length?e.find.matchesSelector(c[0],b)?[c[0]]:[]:e.find.matches(b,c)
},dir:function(b,d,g){
var n=[];
for(b=b[d];
b&&9!==b.nodeType&&(g===c||1!==b.nodeType||!e(b).is(g));
)1===b.nodeType&&n.push(b),b=b[d];
return n
},sibling:function(b,c){
for(var e=[];
b;
b=b.nextSibling)1===
b.nodeType&&b!==c&&e.push(b);
return e
}
});
var yb="abbr|article|aside|audio|bdi|canvas|data|datalist|details|figcaption|figure|footer|header|hgroup|mark|meter|nav|output|progress|section|summary|time|video",pd=/ jQuery\d+="(?:null|\d+)"/g,sb=/^\s+/,gc=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([\w:]+)[^>]*)\/>/gi,hc=/<([\w:]+)/,qd=/<tbody/i,rd=/<|&#?\w+;
/,sd=/<(?:script|style|link)/i,td=/<(?:script|object|embed|option|style)/i,tb=RegExp("<(?:"+yb+")[\\s/>]","i"),zb=/^(?:checkbox|radio)$/,
ic=/checked\s*(?:[^=]|=\s*.checked.)/i,ud=/\/(java|ecma)script/i,vd=/^\s*<!(?:\[CDATA\[|\-\-)|[\]\-]{
2
}>\s*$/g,V={
option:[1,"<select multiple='multiple'>","</select>"],legend:[1,"<fieldset>","</fieldset>"],thead:[1,"<table>","</table>"],tr:[2,"<table><tbody>","</tbody></table>"],td:[3,"<table><tbody><tr>","</tr></tbody></table>"],col:[2,"<table><tbody></tbody><colgroup>","</colgroup></table>"],area:[1,"<map>","</map>"],_default:[0,"",""]
},jc=u(D),ub=jc.appendChild(D.createElement("div"));
V.optgroup=
V.option;
V.tbody=V.tfoot=V.colgroup=V.caption=V.thead;
V.th=V.td;
e.support.htmlSerialize||(V._default=[1,"X<div>","</div>"]);
e.fn.extend({
text:function(b){
return e.access(this,function(b){
return b===c?e.text(this):this.empty().append((this[0]&&this[0].ownerDocument||D).createTextNode(b))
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
var c=e(this),g=c.contents();
g.length?g.wrapAll(b):c.append(b)
})
},wrap:function(b){
var c=e.isFunction(b);
return this.each(function(g){
e(this).wrapAll(c?b.call(this,g):b)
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
if(!x(this[0]))return this.domManip(arguments,!1,function(b){
this.parentNode.insertBefore(b,this)
});
if(arguments.length){
var b=e.clean(arguments);
return this.pushStack(e.merge(b,
this),"before",this.selector)
}
},after:function(){
if(!x(this[0]))return this.domManip(arguments,!1,function(b){
this.parentNode.insertBefore(b,this.nextSibling)
});
if(arguments.length){
var b=e.clean(arguments);
return this.pushStack(e.merge(this,b),"after",this.selector)
}
},remove:function(b,c){
for(var g,d=0;
null!=(g=this[d]);
d++)if(!b||e.filter(b,[g]).length)!c&&1===g.nodeType&&(e.cleanData(g.getElementsByTagName("*")),e.cleanData([g])),g.parentNode&&g.parentNode.removeChild(g);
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
var m=this[0]||{

},d=0,n=this.length;
if(b===c)return 1===m.nodeType?m.innerHTML.replace(pd,""):c;
if("string"==typeof b&&!sd.test(b)&&(e.support.htmlSerialize||!tb.test(b))&&(e.support.leadingWhitespace||!sb.test(b))&&
!V[(hc.exec(b)||["",""])[1].toLowerCase()]){
b=b.replace(gc,"<$1></$2>");
try{
for(;
d<n;
d++)m=this[d]||{

},1===m.nodeType&&(e.cleanData(m.getElementsByTagName("*")),m.innerHTML=b);
m=0
}catch(f){

}
}m&&this.empty().append(b)
},null,b,arguments.length)
},replaceWith:function(b){
return x(this[0])?this.length?this.pushStack(e(e.isFunction(b)?b():b),"replaceWith",b):this:e.isFunction(b)?this.each(function(c){
var g=e(this),d=g.html();
g.replaceWith(b.call(this,c,d))
}):("string"!=typeof b&&(b=e(b).detach()),this.each(function(){
var c=
this.nextSibling,g=this.parentNode;
e(this).remove();
c?e(c).before(b):e(g).append(b)
}))
},detach:function(b){
return this.remove(b,!0)
},domManip:function(b,d,g){
b=[].concat.apply([],b);
var n,f,l,r=0,s=b[0],t=[],v=this.length;
if(!e.support.checkClone&&1<v&&"string"==typeof s&&ic.test(s))return this.each(function(){
e(this).domManip(b,d,g)
});
if(e.isFunction(s))return this.each(function(n){
var f=e(this);
b[0]=s.call(this,n,d?f.html():c);
f.domManip(b,d,g)
});
if(this[0]){
n=e.buildFragment(b,this,t);
l=n.fragment;

f=l.firstChild;
1===l.childNodes.length&&(l=f);
if(f){
d=d&&e.nodeName(f,"tr");
for(n=n.cacheable||v-1;
r<v;
r++)g.call(d&&e.nodeName(this[r],"table")?this[r].getElementsByTagName("tbody")[0]||this[r].appendChild(this[r].ownerDocument.createElement("tbody")):this[r],r===n?l:e.clone(l,!0,!0))
}l=f=null;
t.length&&e.each(t,function(b,c){
c.src?e.ajax?e.ajax({
url:c.src,type:"GET",dataType:"script",async:!1,global:!1,"throws":!0
}):e.error("no ajax"):e.globalEval((c.text||c.textContent||c.innerHTML||"").replace(vd,
""));
c.parentNode&&c.parentNode.removeChild(c)
})
}return this
}
});
e.buildFragment=function(b,d,g){
var n,f,l,r=b[0];
return d=d||D,d=!d.nodeType&&d[0]||d,d=d.ownerDocument||d,1===b.length&&"string"==typeof r&&512>r.length&&d===D&&"<"===r.charAt(0)&&!td.test(r)&&(e.support.checkClone||!ic.test(r))&&(e.support.html5Clone||!tb.test(r))&&(f=!0,n=e.fragments[r],l=n!==c),n||(n=d.createDocumentFragment(),e.clean(b,d,n,g),f&&(e.fragments[r]=l&&n)),{
fragment:n,cacheable:f
}
};
e.fragments={

};
e.each({
appendTo:"append",
prependTo:"prepend",insertBefore:"before",insertAfter:"after",replaceAll:"replaceWith"
},function(b,c){
e.fn[b]=function(g){
var d,n=0,f=[];
g=e(g);
var r=g.length;
d=1===this.length&&this[0].parentNode;
if((null==d||d&&11===d.nodeType&&1===d.childNodes.length)&&1===r)return g[c](this[0]),this;
for(;
n<r;
n++)d=(0<n?this.clone(!0):this).get(),e(g[n])[c](d),f=f.concat(d);
return this.pushStack(f,b,g.selector)
}
});
e.extend({
clone:function(b,c,d){
var f,l,t,r;
e.support.html5Clone||e.isXMLDoc(b)||!tb.test("<"+b.nodeName+
">")?r=b.cloneNode(!0):(ub.innerHTML=b.outerHTML,ub.removeChild(r=ub.firstChild));
if((!e.support.noCloneEvent||!e.support.noCloneChecked)&&(1===b.nodeType||11===b.nodeType)&&!e.isXMLDoc(b)){
n(b,r);
f=s(b);
l=s(r);
for(t=0;
f[t];
++t)l[t]&&n(f[t],l[t])
}if(c&&(y(b,r),d)){
f=s(b);
l=s(r);
for(t=0;
f[t];
++t)y(f[t],l[t])
}return r
},clean:function(b,c,d,n){
var f,l,r,s,v,q,B,y=c===D&&jc,x=[];
if(!c||"undefined"==typeof c.createDocumentFragment)c=D;
for(f=0;
null!=(r=b[f]);
f++)if("number"==typeof r&&(r+=""),r){
if("string"==
typeof r)if(rd.test(r)){
y=y||u(c);
q=c.createElement("div");
y.appendChild(q);
r=r.replace(gc,"<$1></$2>");
l=(hc.exec(r)||["",""])[1].toLowerCase();
s=V[l]||V._default;
v=s[0];
for(q.innerHTML=s[1]+r+s[2];
v--;
)q=q.lastChild;
if(!e.support.tbody){
v=qd.test(r);
s="table"===l&&!v?q.firstChild&&q.firstChild.childNodes:"<table>"===s[1]&&!v?q.childNodes:[];
for(l=s.length-1;
0<=l;
--l)e.nodeName(s[l],"tbody")&&!s[l].childNodes.length&&s[l].parentNode.removeChild(s[l])
}!e.support.leadingWhitespace&&sb.test(r)&&q.insertBefore(c.createTextNode(sb.exec(r)[0]),
q.firstChild);
r=q.childNodes;
q.parentNode.removeChild(q)
}else r=c.createTextNode(r);
r.nodeType?x.push(r):e.merge(x,r)
}q&&(r=q=y=null);
if(!e.support.appendChecked)for(f=0;
null!=(r=x[f]);
f++)e.nodeName(r,"input")?t(r):"undefined"!=typeof r.getElementsByTagName&&e.grep(r.getElementsByTagName("input"),t);
if(d){
b=function(b){
if(!b.type||ud.test(b.type))return n?n.push(b.parentNode?b.parentNode.removeChild(b):b):d.appendChild(b)
};
for(f=0;
null!=(r=x[f]);
f++)if(!e.nodeName(r,"script")||!b(r))d.appendChild(r),
"undefined"!=typeof r.getElementsByTagName&&(B=e.grep(e.merge([],r.getElementsByTagName("script")),b),x.splice.apply(x,[f+1,0].concat(B)),f+=B.length)
}return x
},cleanData:function(b,c){
for(var d,n,f,l,r=0,s=e.expando,t=e.cache,q=e.support.deleteExpando,v=e.event.special;
null!=(f=b[r]);
r++)if(c||e.acceptData(f))if(d=(n=f[s])&&t[n]){
if(d.events)for(l in d.events)v[l]?e.event.remove(f,l):e.removeEvent(f,l,d.handle);
t[n]&&(delete t[n],q?delete f[s]:f.removeAttribute?f.removeAttribute(s):f[s]=null,e.deletedIds.push(n))
}
}
});

var Wa,fa;
e.uaMatch=function(b){
b=b.toLowerCase();
b=/(chrome)[ \/]([\w.]+)/.exec(b)||/(webkit)[ \/]([\w.]+)/.exec(b)||/(opera)(?:.*version|)[ \/]([\w.]+)/.exec(b)||/(msie) ([\w.]+)/.exec(b)||0>b.indexOf("compatible")&&/(mozilla)(?:.*? rv:([\w.]+)|)/.exec(b)||[];
return{
browser:b[1]||"",version:b[2]||"0"
}
};
Wa=e.uaMatch(Bc.userAgent);
fa={

};
Wa.browser&&(fa[Wa.browser]=!0,fa.version=Wa.version);
fa.chrome?fa.webkit=!0:fa.webkit&&(fa.safari=!0);
e.browser=fa;
e.sub=function(){
function b(c,e){
return new b.fn.init(c,
e)
}e.extend(!0,b,this);
b.superclass=this;
b.fn=b.prototype=this();
b.fn.constructor=b;
b.sub=this.sub;
b.fn.init=function(d,n){
return n&&n instanceof e&&!(n instanceof b)&&(n=b(n)),e.fn.init.call(this,d,n,c)
};
b.fn.init.prototype=b.fn;
var c=b(D);
return b
};
var R,na,oa,vb=/alpha\([^)]*\)/i,wd=/opacity=([^)]*)/,xd=/^(top|right|bottom|left)$/,yd=/^(none|table(?!-c[ea]).+)/,kc=/^margin/,xc=RegExp("^("+Ga+")(.*)$","i"),Aa=RegExp("^("+Ga+")(?!px)[a-z%]+$","i"),zd=RegExp("^([-+])=("+Ga+")","i"),$a={

},Ad={
position:"absolute",
visibility:"hidden",display:"block"
},lc={
letterSpacing:0,fontWeight:400
},ga=["Top","Right","Bottom","Left"],Ab=["Webkit","O","Moz","ms"],Bd=e.fn.toggle;
e.fn.extend({
css:function(b,d){
return e.access(this,function(b,d,m){
return m!==c?e.style(b,d,m):e.css(b,d)
},b,d,1<arguments.length)
},show:function(){
return M(this,!0)
},hide:function(){
return M(this)
},toggle:function(b,c){
var d="boolean"==typeof b;
return e.isFunction(b)&&e.isFunction(c)?Bd.apply(this,arguments):this.each(function(){
(d?b:N(this))?e(this).show():
e(this).hide()
})
}
});
e.extend({
cssHooks:{
opacity:{
get:function(b,c){
if(c){
var e=R(b,"opacity");
return""===e?"1":e
}
}
}
},cssNumber:{
fillOpacity:!0,fontWeight:!0,lineHeight:!0,opacity:!0,orphans:!0,widows:!0,zIndex:!0,zoom:!0
},cssProps:{
"float":e.support.cssFloat?"cssFloat":"styleFloat"
},style:function(b,d,g,n){
if(b&&!(3===b.nodeType||8===b.nodeType||!b.style)){
var f,l,r,s=e.camelCase(d),t=b.style;
d=e.cssProps[s]||(e.cssProps[s]=B(t,s));
r=e.cssHooks[d]||e.cssHooks[s];
if(g===c)return r&&"get"in r&&(f=r.get(b,
!1,n))!==c?f:t[d];
l=typeof g;
"string"===l&&(f=zd.exec(g))&&(g=(f[1]+1)*f[2]+parseFloat(e.css(b,d)),l="number");
if(!(null==g||"number"===l&&isNaN(g)))if("number"===l&&!e.cssNumber[s]&&(g+="px"),!r||!("set"in r)||(g=r.set(b,g,n))!==c)try{
t[d]=g
}catch(q){

}
}
},css:function(b,d,g,n){
var f,l,r,s=e.camelCase(d);
return d=e.cssProps[s]||(e.cssProps[s]=B(b.style,s)),r=e.cssHooks[d]||e.cssHooks[s],r&&"get"in r&&(f=r.get(b,!0,n)),f===c&&(f=R(b,d)),"normal"===f&&d in lc&&(f=lc[d]),g||n!==c?(l=parseFloat(f),g||
e.isNumeric(l)?l||0:f):f
},swap:function(b,c,e){
var d,n={

};
for(d in c)n[d]=b.style[d],b.style[d]=c[d];
e=e.call(b);
for(d in c)b.style[d]=n[d];
return e
}
});
b.getComputedStyle?R=function(c,d){
var g,n,f,l,r=b.getComputedStyle(c,null),s=c.style;
return r&&(g=r[d],""===g&&!e.contains(c.ownerDocument,c)&&(g=e.style(c,d)),Aa.test(g)&&kc.test(d)&&(n=s.width,f=s.minWidth,l=s.maxWidth,s.minWidth=s.maxWidth=s.width=g,g=r.width,s.width=n,s.minWidth=f,s.maxWidth=l)),g
}:D.documentElement.currentStyle&&(R=function(b,
c){
var e,d,n=b.currentStyle&&b.currentStyle[c],f=b.style;
return null==n&&f&&f[c]&&(n=f[c]),Aa.test(n)&&!xd.test(c)&&(e=f.left,d=b.runtimeStyle&&b.runtimeStyle.left,d&&(b.runtimeStyle.left=b.currentStyle.left),f.left="fontSize"===c?"1em":n,n=f.pixelLeft+"px",f.left=e,d&&(b.runtimeStyle.left=d)),""===n?"auto":n
});
e.each(["height","width"],function(b,c){
e.cssHooks[c]={
get:function(b,d,m){
if(d)return 0===b.offsetWidth&&yd.test(R(b,"display"))?e.swap(b,Ad,function(){
return L(b,c,m)
}):L(b,c,m)
},set:function(b,
d,m){
return E(b,d,m?Za(b,c,m,e.support.boxSizing&&"border-box"===e.css(b,"boxSizing")):0)
}
}
});
e.support.opacity||(e.cssHooks.opacity={
get:function(b,c){
return wd.test((c&&b.currentStyle?b.currentStyle.filter:b.style.filter)||"")?0.01*parseFloat(RegExp.$1)+"":c?"1":""
},set:function(b,c){
var d=b.style,n=b.currentStyle,f=e.isNumeric(c)?"alpha(opacity="+100*c+")":"",l=n&&n.filter||d.filter||"";
d.zoom=1;
if(!(1<=c&&""===e.trim(l.replace(vb,""))&&d.removeAttribute&&(d.removeAttribute("filter"),n&&!n.filter)))d.filter=
vb.test(l)?l.replace(vb,f):l+" "+f
}
});
e(function(){
e.support.reliableMarginRight||(e.cssHooks.marginRight={
get:function(b,c){
return e.swap(b,{
display:"inline-block"
},function(){
if(c)return R(b,"marginRight")
})
}
});
!e.support.pixelPosition&&e.fn.position&&e.each(["top","left"],function(b,c){
e.cssHooks[c]={
get:function(b,d){
if(d){
var m=R(b,c);
return Aa.test(m)?e(b).position()[c]+"px":m
}
}
}
})
});
e.expr&&e.expr.filters&&(e.expr.filters.hidden=function(b){
return 0===b.offsetWidth&&0===b.offsetHeight||!e.support.reliableHiddenOffsets&&
"none"===(b.style&&b.style.display||R(b,"display"))
},e.expr.filters.visible=function(b){
return!e.expr.filters.hidden(b)
});
e.each({
margin:"",padding:"",border:"Width"
},function(b,c){
e.cssHooks[b+c]={
expand:function(e){
var d="string"==typeof e?e.split(" "):[e],n={

};
for(e=0;
4>e;
e++)n[b+ga[e]+c]=d[e]||d[e-2]||d[0];
return n
}
};
kc.test(b)||(e.cssHooks[b+c].set=E)
});
var Cd=/%20/g,yc=/\[\]$/,mc=/\r?\n/g,Dd=/^(?:color|date|datetime|datetime-local|email|hidden|month|number|password|range|search|tel|text|time|url|week)$/i,
Ed=/^(?:select|textarea)/i;
e.fn.extend({
serialize:function(){
return e.param(this.serializeArray())
},serializeArray:function(){
return this.map(function(){
return this.elements?e.makeArray(this.elements):this
}).filter(function(){
return this.name&&!this.disabled&&(this.checked||Ed.test(this.nodeName)||Dd.test(this.type))
}).map(function(b,c){
var d=e(this).val();
return null==d?null:e.isArray(d)?e.map(d,function(b){
return{
name:c.name,value:b.replace(mc,"\r\n")
}
}):{
name:c.name,value:d.replace(mc,"\r\n")
}
}).get()
}
});

e.param=function(b,d){
var g,n=[],f=function(b,c){
c=e.isFunction(c)?c():null==c?"":c;
n[n.length]=encodeURIComponent(b)+"="+encodeURIComponent(c)
};
d===c&&(d=e.ajaxSettings&&e.ajaxSettings.traditional);
if(e.isArray(b)||b.jquery&&!e.isPlainObject(b))e.each(b,function(){
f(this.name,this.value)
});
else for(g in b)Q(g,b[g],d,f);
return n.join("&").replace(Cd,"+")
};
var sa,ma,Fd=/#.*$/,Gd=/^(.*?):[ \t]*([^\r\n]*)\r?$/mg,Hd=/^(?:GET|HEAD)$/,Id=/^\/\//,nc=/\?/,Jd=/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi,
Kd=/([?&])_=[^&]*/,oc=/^([\w\+\.\-]+:)(?:\/\/([^\/?#:]*)(?::(\d+)|)|)/,pc=e.fn.load,ab={

},qc={

},rc=["*/"]+["*"];
try{
ma=Ac.href
}catch(Td){
ma=D.createElement("a"),ma.href="",ma=ma.href
}sa=oc.exec(ma.toLowerCase())||[];
e.fn.load=function(b,d,g){
if("string"!=typeof b&&pc)return pc.apply(this,arguments);
if(!this.length)return this;
var n,f,l,s=this,t=b.indexOf(" ");
return 0<=t&&(n=b.slice(t,b.length),b=b.slice(0,t)),e.isFunction(d)?(g=d,d=c):d&&"object"==typeof d&&(f="POST"),e.ajax({
url:b,type:f,dataType:"html",
data:d,complete:function(b,c){
g&&s.each(g,l||[b.responseText,c,b])
}
}).done(function(b){
l=arguments;
s.html(n?e("<div>").append(b.replace(Jd,"")).find(n):b)
}),this
};
e.each("ajaxStart ajaxStop ajaxComplete ajaxError ajaxSuccess ajaxSend".split(" "),function(b,c){
e.fn[c]=function(b){
return this.on(c,b)
}
});
e.each(["get","post"],function(b,d){
e[d]=function(b,m,n,f){
return e.isFunction(m)&&(f=f||n,n=m,m=c),e.ajax({
type:d,url:b,data:m,success:n,dataType:f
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
return c?ua(b,e.ajaxSettings):(c=b,b=e.ajaxSettings),ua(b,c),b
},ajaxSettings:{
url:ma,isLocal:/^(?:about|app|app\-storage|.+\-extension|file|res|widget):$/.test(sa[1]),global:!0,type:"GET",contentType:"application/x-www-form-urlencoded;
 charset=UTF-8",processData:!0,async:!0,accepts:{
xml:"application/xml, text/xml",html:"text/html",text:"text/plain",json:"application/json, text/javascript","*":rc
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
},ajaxPrefilter:Ba(ab),ajaxTransport:Ba(qc),ajax:function(b,d){
function g(b,d,g,m){
var p,l,q,B,G,E=d;
if(2!==F){
F=2;
t&&clearTimeout(t);
s=c;
f=m||"";
I.readyState=0<b?4:0;
if(g){
B=u;
m=I;
var M,S,ba,L,J=B.contents,H=B.dataTypes,Q=B.responseFields;
for(S in Q)S in g&&(m[Q[S]]=g[S]);
for(;
"*"===H[0];
)H.shift(),
M===c&&(M=B.mimeType||m.getResponseHeader("content-type"));
if(M)for(S in J)if(J[S]&&J[S].test(M)){
H.unshift(S);
break
}if(H[0]in g)ba=H[0];
else{
for(S in g){
if(!H[0]||B.converters[S+" "+H[0]]){
ba=S;
break
}L||(L=S)
}ba=ba||L
}B=g=ba?(ba!==H[0]&&H.unshift(ba),g[ba]):void 0
}if(200<=b&&300>b||304===b)if(u.ifModified&&(G=I.getResponseHeader("Last-Modified"),G&&(e.lastModified[n]=G),G=I.getResponseHeader("Etag"),G&&(e.etag[n]=G)),304===b)E="notmodified",p=!0;
else{
var K;
a:{
p=u;
l=B;
var O,E=p.dataTypes.slice();

g=E[0];
M={

};
S=0;
p.dataFilter&&(l=p.dataFilter(l,p.dataType));
if(E[1])for(K in p.converters)M[K.toLowerCase()]=p.converters[K];
for(;
q=E[++S];
)if("*"!==q){
if("*"!==g&&g!==q){
K=M[g+" "+q]||M["* "+q];
if(!K)for(O in M)if(G=O.split(" "),G[1]===q&&(K=M[g+" "+G[0]]||M["* "+G[0]])){
!0===K?K=M[O]:!0!==M[O]&&(q=G[0],E.splice(S--,0,q));
break
}if(!0!==K)if(K&&p["throws"])l=K(l);
else try{
l=K(l)
}catch(P){
K={
state:"parsererror",error:K?P:"No conversion from "+g+" to "+q
};
break a
}
}g=q
}K={
state:"success",data:l
}
}p=
K;
E=p.state;
l=p.data;
q=p.error;
p=!q
}else if(q=E,!E||b)E="error",0>b&&(b=0);
I.status=b;
I.statusText=(d||E)+"";
p?z.resolveWith(y,[l,E,I]):z.rejectWith(y,[I,E,q]);
I.statusCode(D);
D=c;
v&&x.trigger("ajax"+(p?"Success":"Error"),[I,u,p?l:q]);
N.fireWith(y,[I,E]);
v&&(x.trigger("ajaxComplete",[I,u]),--e.active||e.event.trigger("ajaxStop"))
}
}"object"==typeof b&&(d=b,b=c);
d=d||{

};
var n,f,l,s,t,q,v,B,u=e.ajaxSetup({

},d),y=u.context||u,x=y!==u&&(y.nodeType||y instanceof e)?e(y):e.event,z=e.Deferred(),N=e.Callbacks("once memory"),
D=u.statusCode||{

},E={

},M={

},F=0,L="canceled",I={
readyState:0,setRequestHeader:function(b,c){
if(!F){
var e=b.toLowerCase();
b=M[e]=M[e]||b;
E[b]=c
}return this
},getAllResponseHeaders:function(){
return 2===F?f:null
},getResponseHeader:function(b){
var e;
if(2===F){
if(!l)for(l={

};
e=Gd.exec(f);
)l[e[1].toLowerCase()]=e[2];
e=l[b.toLowerCase()]
}return e===c?null:e
},overrideMimeType:function(b){
return F||(u.mimeType=b),this
},abort:function(b){
return b=b||L,s&&s.abort(b),g(0,b),this
}
};
z.promise(I);
I.success=I.done;

I.error=I.fail;
I.complete=N.add;
I.statusCode=function(b){
if(b){
var c;
if(2>F)for(c in b)D[c]=[D[c],b[c]];
else c=b[I.status],I.always(c)
}return this
};
u.url=((b||u.url)+"").replace(Fd,"").replace(Id,sa[1]+"//");
u.dataTypes=e.trim(u.dataType||"*").toLowerCase().split(ha);
null==u.crossDomain&&(q=oc.exec(u.url.toLowerCase())||!1,u.crossDomain=q&&q.join(":")+(q[3]?"":"http:"===q[1]?80:443)!==sa.join(":")+(sa[3]?"":"http:"===sa[1]?80:443));
u.data&&u.processData&&"string"!=typeof u.data&&(u.data=e.param(u.data,
u.traditional));
pa(ab,u,d,I);
if(2===F)return I;
v=u.global;
u.type=u.type.toUpperCase();
u.hasContent=!Hd.test(u.type);
v&&0===e.active++&&e.event.trigger("ajaxStart");
if(!u.hasContent&&(u.data&&(u.url+=(nc.test(u.url)?"&":"?")+u.data,delete u.data),n=u.url,!1===u.cache)){
q=e.now();
var J=u.url.replace(Kd,"$1_="+q);
u.url=J+(J===u.url?(nc.test(u.url)?"&":"?")+"_="+q:"")
}(u.data&&u.hasContent&&!1!==u.contentType||d.contentType)&&I.setRequestHeader("Content-Type",u.contentType);
u.ifModified&&(n=n||u.url,
e.lastModified[n]&&I.setRequestHeader("If-Modified-Since",e.lastModified[n]),e.etag[n]&&I.setRequestHeader("If-None-Match",e.etag[n]));
I.setRequestHeader("Accept",u.dataTypes[0]&&u.accepts[u.dataTypes[0]]?u.accepts[u.dataTypes[0]]+("*"!==u.dataTypes[0]?", "+rc+";
 q=0.01":""):u.accepts["*"]);
for(B in u.headers)I.setRequestHeader(B,u.headers[B]);
if(!u.beforeSend||!1!==u.beforeSend.call(y,I,u)&&2!==F){
L="abort";
for(B in{
success:1,error:1,complete:1
})I[B](u[B]);
if(s=pa(qc,u,d,I)){
I.readyState=1;
v&&x.trigger("ajaxSend",
[I,u]);
u.async&&0<u.timeout&&(t=setTimeout(function(){
I.abort("timeout")
},u.timeout));
try{
F=1,s.send(E,g)
}catch(H){
if(2>F)g(-1,H);
else throw H;

}
}else g(-1,"No Transport");
return I
}return I.abort()
},active:0,lastModified:{

},etag:{

}
});
var sc=[],Ld=/\?/,Xa=/(=)\?(?=&|$)|\?\?/,Md=e.now();
e.ajaxSetup({
jsonp:"callback",jsonpCallback:function(){
var b=sc.pop()||e.expando+"_"+Md++;
return this[b]=!0,b
}
});
e.ajaxPrefilter("json jsonp",function(d,n,g){
var f,l,s,r=d.data,t=d.url,q=!1!==d.jsonp,v=q&&Xa.test(t),
u=q&&!v&&"string"==typeof r&&!(d.contentType||"").indexOf("application/x-www-form-urlencoded")&&Xa.test(r);
if("jsonp"===d.dataTypes[0]||v||u)return f=d.jsonpCallback=e.isFunction(d.jsonpCallback)?d.jsonpCallback():d.jsonpCallback,l=b[f],v?d.url=t.replace(Xa,"$1"+f):u?d.data=r.replace(Xa,"$1"+f):q&&(d.url+=(Ld.test(t)?"&":"?")+d.jsonp+"="+f),d.converters["script json"]=function(){
return s||e.error(f+" was not called"),s[0]
},d.dataTypes[0]="json",b[f]=function(){
s=arguments
},g.always(function(){
b[f]=
l;
d[f]&&(d.jsonpCallback=n.jsonpCallback,sc.push(f));
s&&e.isFunction(l)&&l(s[0]);
s=l=c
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
var e,d=
D.head||D.getElementsByTagName("head")[0]||D.documentElement;
return{
send:function(n,f){
e=D.createElement("script");
e.async="async";
b.scriptCharset&&(e.charset=b.scriptCharset);
e.src=b.url;
e.onload=e.onreadystatechange=function(b,n){
if(n||!e.readyState||/loaded|complete/.test(e.readyState))e.onload=e.onreadystatechange=null,d&&e.parentNode&&d.removeChild(e),e=c,n||f(200,"success")
};
d.insertBefore(e,d.firstChild)
},abort:function(){
e&&e.onload(0,1)
}
}
}
});
var ta,wb=b.ActiveXObject?function(){
for(var b in ta)ta[b](0,
1)
}:!1,Nd=0;
e.ajaxSettings.xhr=b.ActiveXObject?function(){
var c;
if(!(c=!this.isLocal&&Bb()))a:{
try{
c=new b.ActiveXObject("Microsoft.XMLHTTP");
break a
}catch(e){

}c=void 0
}return c
}:Bb;
var xb=e.ajaxSettings.xhr();
e.extend(e.support,{
ajax:!!xb,cors:!!xb&&"withCredentials"in xb
});
e.support.ajax&&e.ajaxTransport(function(d){
if(!d.crossDomain||e.support.cors){
var n;
return{
send:function(g,f){
var l,s,r=d.xhr();
d.username?r.open(d.type,d.url,d.async,d.username,d.password):r.open(d.type,d.url,d.async);
if(d.xhrFields)for(s in d.xhrFields)r[s]=
d.xhrFields[s];
d.mimeType&&r.overrideMimeType&&r.overrideMimeType(d.mimeType);
!d.crossDomain&&!g["X-Requested-With"]&&(g["X-Requested-With"]="XMLHttpRequest");
try{
for(s in g)r.setRequestHeader(s,g[s])
}catch(t){

}r.send(d.hasContent&&d.data||null);
n=function(b,g){
var s,t,q,v,u;
try{
if(n&&(g||4===r.readyState))if(n=c,l&&(r.onreadystatechange=e.noop,wb&&delete ta[l]),g)4!==r.readyState&&r.abort();
else{
s=r.status;
q=r.getAllResponseHeaders();
v={

};
(u=r.responseXML)&&u.documentElement&&(v.xml=u);
try{
v.text=
r.responseText
}catch(B){

}try{
t=r.statusText
}catch(y){
t=""
}!s&&d.isLocal&&!d.crossDomain?s=v.text?200:404:1223===s&&(s=204)
}
}catch(x){
g||f(-1,x)
}v&&f(s,t,v,q)
};
d.async?4===r.readyState?setTimeout(n,0):(l=++Nd,wb&&(ta||(ta={

},e(b).unload(wb)),ta[l]=n),r.onreadystatechange=n):n()
},abort:function(){
n&&n(0,1)
}
}
}
});
var Ca,Ya,Od=/^(?:toggle|show|hide)$/,Pd=RegExp("^(?:([-+])=|)("+Ga+")([a-z%]*)$","i"),Qd=/queueHooks$/,Da=[function(b,c,d){
var n,f,l,s,t,q,v=this,u=b.style,B={

},y=[],x=b.nodeType&&N(b);
d.queue||
(t=e._queueHooks(b,"fx"),null==t.unqueued&&(t.unqueued=0,q=t.empty.fire,t.empty.fire=function(){
t.unqueued||q()
}),t.unqueued++,v.always(function(){
v.always(function(){
t.unqueued--;
e.queue(b,"fx").length||t.empty.fire()
})
}));
1===b.nodeType&&("height"in c||"width"in c)&&(d.overflow=[u.overflow,u.overflowX,u.overflowY],"inline"===e.css(b,"display")&&"none"===e.css(b,"float")&&(!e.support.inlineBlockNeedsLayout||"inline"===K(b.nodeName)?u.display="inline-block":u.zoom=1));
d.overflow&&(u.overflow="hidden",
e.support.shrinkWrapBlocks||v.done(function(){
u.overflow=d.overflow[0];
u.overflowX=d.overflow[1];
u.overflowY=d.overflow[2]
}));
for(n in c)f=c[n],Od.exec(f)&&(delete c[n],f!==(x?"hide":"show")&&y.push(n));
if(f=y.length){
l=e._data(b,"fxshow")||e._data(b,"fxshow",{

});
x?e(b).show():v.done(function(){
e(b).hide()
});
v.done(function(){
var c;
e.removeData(b,"fxshow",!0);
for(c in B)e.style(b,c,B[c])
});
for(n=0;
n<f;
n++)c=y[n],s=v.createTween(c,x?l[c]:0),B[c]=l[c]||e.style(b,c),c in l||(l[c]=s.start,x&&(s.end=s.start,
s.start="width"===c||"height"===c?1:0))
}
}],va={
"*":[function(b,c){
var d,n,f=this.createTween(b,c),l=Pd.exec(c),s=f.cur(),t=+s||0,q=1,v=20;
if(l){
d=+l[2];
n=l[3]||(e.cssNumber[b]?"":"px");
if("px"!==n&&t){
t=e.css(f.elem,b,!0)||d||1;
do q=q||".5",t/=q,e.style(f.elem,b,t+n);
while(q!==(q=f.cur()/s)&&1!==q&&--v)
}f.unit=n;
f.start=t;
f.end=l[1]?t+(l[1]+1)*d:d
}return f
}]
};
e.Animation=e.extend(Db,{
tweener:function(b,c){
e.isFunction(b)?(c=b,b=["*"]):b=b.split(" ");
for(var d,n=0,f=b.length;
n<f;
n++)d=b[n],va[d]=va[d]||
[],va[d].unshift(c)
},prefilter:function(b,c){
c?Da.unshift(b):Da.push(b)
}
});
e.Tween=T;
T.prototype={
constructor:T,init:function(b,c,d,n,f,l){
this.elem=b;
this.prop=d;
this.easing=f||"swing";
this.options=c;
this.start=this.now=this.cur();
this.end=n;
this.unit=l||(e.cssNumber[d]?"":"px")
},cur:function(){
var b=T.propHooks[this.prop];
return b&&b.get?b.get(this):T.propHooks._default.get(this)
},run:function(b){
var c,d=T.propHooks[this.prop];
return this.options.duration?this.pos=c=e.easing[this.easing](b,this.options.duration*
b,0,1,this.options.duration):this.pos=c=b,this.now=(this.end-this.start)*c+this.start,this.options.step&&this.options.step.call(this.elem,this.now,this),d&&d.set?d.set(this):T.propHooks._default.set(this),this
}
};
T.prototype.init.prototype=T.prototype;
T.propHooks={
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
T.propHooks.scrollTop=T.propHooks.scrollLeft={
set:function(b){
b.elem.nodeType&&b.elem.parentNode&&(b.elem[b.prop]=b.now)
}
};
e.each(["toggle","show","hide"],function(b,c){
var d=e.fn[c];
e.fn[c]=function(n,f,l){
return null==n||"boolean"==typeof n||!b&&e.isFunction(n)&&e.isFunction(f)?d.apply(this,arguments):this.animate(Ea(c,!0),n,f,l)
}
});
e.fn.extend({
fadeTo:function(b,c,e,d){
return this.filter(N).css("opacity",
0).show().end().animate({
opacity:c
},b,e,d)
},animate:function(b,c,d,n){
var f=e.isEmptyObject(b),l=e.speed(c,d,n);
c=function(){
var c=Db(this,e.extend({

},b),l);
f&&c.stop(!0)
};
return f||!1===l.queue?this.each(c):this.queue(l.queue,c)
},stop:function(b,d,n){
var f=function(b){
var c=b.stop;
delete b.stop;
c(n)
};
return"string"!=typeof b&&(n=d,d=b,b=c),d&&!1!==b&&this.queue(b||"fx",[]),this.each(function(){
var c=!0,d=null!=b&&b+"queueHooks",l=e.timers,p=e._data(this);
if(d)p[d]&&p[d].stop&&f(p[d]);
else for(d in p)p[d]&&
p[d].stop&&Qd.test(d)&&f(p[d]);
for(d=l.length;
d--;
)l[d].elem===this&&(null==b||l[d].queue===b)&&(l[d].anim.stop(n),c=!1,l.splice(d,1));
(c||!n)&&e.dequeue(this,b)
})
}
});
e.each({
slideDown:Ea("show"),slideUp:Ea("hide"),slideToggle:Ea("toggle"),fadeIn:{
opacity:"show"
},fadeOut:{
opacity:"hide"
},fadeToggle:{
opacity:"toggle"
}
},function(b,c){
e.fn[b]=function(b,e,d){
return this.animate(c,b,e,d)
}
});
e.speed=function(b,c,d){
var n=b&&"object"==typeof b?e.extend({

},b):{
complete:d||!d&&c||e.isFunction(b)&&b,duration:b,
easing:d&&c||c&&!e.isFunction(c)&&c
};
n.duration=e.fx.off?0:"number"==typeof n.duration?n.duration:n.duration in e.fx.speeds?e.fx.speeds[n.duration]:e.fx.speeds._default;
if(null==n.queue||!0===n.queue)n.queue="fx";
return n.old=n.complete,n.complete=function(){
e.isFunction(n.old)&&n.old.call(this);
n.queue&&e.dequeue(this,n.queue)
},n
};
e.easing={
linear:function(b){
return b
},swing:function(b){
return 0.5-Math.cos(b*Math.PI)/2
}
};
e.timers=[];
e.fx=T.prototype.init;
e.fx.tick=function(){
for(var b,c=e.timers,
d=0;
d<c.length;
d++)b=c[d],!b()&&c[d]===b&&c.splice(d--,1);
c.length||e.fx.stop()
};
e.fx.timer=function(b){
b()&&e.timers.push(b)&&!Ya&&(Ya=setInterval(e.fx.tick,e.fx.interval))
};
e.fx.interval=13;
e.fx.stop=function(){
clearInterval(Ya);
Ya=null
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
var tc=/^(?:body|html)$/i;
e.fn.offset=function(b){
if(arguments.length)return b===
c?this:this.each(function(c){
e.offset.setOffset(this,b,c)
});
var d,n,f,l,s,t,q,v={
top:0,left:0
},u=this[0],B=u&&u.ownerDocument;
if(B)return(n=B.body)===u?e.offset.bodyOffset(u):(d=B.documentElement,e.contains(d,u)?("undefined"!=typeof u.getBoundingClientRect&&(v=u.getBoundingClientRect()),f=Eb(B),l=d.clientTop||n.clientTop||0,s=d.clientLeft||n.clientLeft||0,t=f.pageYOffset||d.scrollTop,q=f.pageXOffset||d.scrollLeft,{
top:v.top+t-l,left:v.left+q-s
}):v)
};
e.offset={
bodyOffset:function(b){
var c=b.offsetTop,
d=b.offsetLeft;
return e.support.doesNotIncludeMarginInBodyOffset&&(c+=parseFloat(e.css(b,"marginTop"))||0,d+=parseFloat(e.css(b,"marginLeft"))||0),{
top:c,left:d
}
},setOffset:function(b,c,d){
var n=e.css(b,"position");
"static"===n&&(b.style.position="relative");
var f=e(b),l=f.offset(),s=e.css(b,"top"),t=e.css(b,"left"),q={

},v={

},u,B;
("absolute"===n||"fixed"===n)&&-1<e.inArray("auto",[s,t])?(v=f.position(),u=v.top,B=v.left):(u=parseFloat(s)||0,B=parseFloat(t)||0);
e.isFunction(c)&&(c=c.call(b,d,l));
null!=
c.top&&(q.top=c.top-l.top+u);
null!=c.left&&(q.left=c.left-l.left+B);
"using"in c?c.using.call(b,q):f.css(q)
}
};
e.fn.extend({
position:function(){
if(this[0]){
var b=this[0],c=this.offsetParent(),d=this.offset(),n=tc.test(c[0].nodeName)?{
top:0,left:0
}:c.offset();
return d.top-=parseFloat(e.css(b,"marginTop"))||0,d.left-=parseFloat(e.css(b,"marginLeft"))||0,n.top+=parseFloat(e.css(c[0],"borderTopWidth"))||0,n.left+=parseFloat(e.css(c[0],"borderLeftWidth"))||0,{
top:d.top-n.top,left:d.left-n.left
}
}
},offsetParent:function(){
return this.map(function(){
for(var b=
this.offsetParent||D.body;
b&&!tc.test(b.nodeName)&&"static"===e.css(b,"position");
)b=b.offsetParent;
return b||D.body
})
}
});
e.each({
scrollLeft:"pageXOffset",scrollTop:"pageYOffset"
},function(b,d){
var n=/Y/.test(d);
e.fn[b]=function(f){
return e.access(this,function(b,f,m){
var l=Eb(b);
if(m===c)return l?d in l?l[d]:l.document.documentElement[f]:b[f];
l?l.scrollTo(n?e(l).scrollLeft():m,n?m:e(l).scrollTop()):b[f]=m
},b,f,arguments.length,null)
}
});
e.each({
Height:"height",Width:"width"
},function(b,d){
e.each({
padding:"inner"+
b,content:d,"":"outer"+b
},function(n,f){
e.fn[f]=function(f,l){
var s=arguments.length&&(n||"boolean"!=typeof f),t=n||(!0===f||!0===l?"margin":"border");
return e.access(this,function(d,n,g){
var f;
return e.isWindow(d)?d.document.documentElement["client"+b]:9===d.nodeType?(f=d.documentElement,Math.max(d.body["scroll"+b],f["scroll"+b],d.body["offset"+b],f["offset"+b],f["client"+b])):g===c?e.css(d,n,g,t):e.style(d,n,g,t)
},d,s?f:c,s,null)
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
}
function sizeHandler(){
$("#game")&&(w=window.innerWidth,h=window.innerHeight,ig.ua.mobile?(multiplier=Math.min(h/mobileHeight,w/mobileWidth),destW=mobileWidth*multiplier,destH=mobileHeight*multiplier):(multiplier=Math.min(h/desktopHeight,w/desktopWidth),destW=desktopWidth*multiplier,destH=desktopHeight*multiplier),widthRatio=window.innerWidth/mobileWidth,heightRatio=window.innerHeight/mobileHeight,adjustLayers(),window.scrollTo(0,1))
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
var l=function(c){
b.__addToManager(c)
};

this.context.addEventListener("canplaythrough",l,!0);
window.setTimeout(function(){
b.context.removeEventListener("canplaythrough",l,!0);
l("timeout")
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
var c,d=this.settings.flashMediaElement,f,l={
flashvars:b.join("&"),quality:"high",bgcolor:"#000000",wmode:"transparent",allowscriptaccess:"always",allowfullscreen:"true"
};
if(navigator.userAgent.match(/MSIE/)){
c=document.createElement("div");
document.getElementsByTagName("body")[0].appendChild(c);
var q=document.createElement("object");

q.id="jukebox-flashstream-"+this.id;
q.setAttribute("type","application/x-shockwave-flash");
q.setAttribute("classid","clsid:d27cdb6e-ae6d-11cf-96b8-444553540000");
q.setAttribute("width","0");
q.setAttribute("height","0");
l.movie=d+"?x="+(Date.now?Date.now():+new Date);
l.flashvars=b.join("&amp;
");
for(f in l)b=document.createElement("param"),b.setAttribute("name",f),b.setAttribute("value",l[f]),q.appendChild(b);
c.outerHTML=q.outerHTML;
this.context=document.getElementById("jukebox-flashstream-"+this.id)
}else{
c=
document.createElement("embed");
c.id="jukebox-flashstream-"+this.id;
c.setAttribute("type","application/x-shockwave-flash");
c.setAttribute("width","100");
c.setAttribute("height","100");
l.play=!1;
l.loop=!1;
l.src=d+"?x="+(Date.now?Date.now():+new Date);
for(f in l)c.setAttribute(f,l[f]);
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
for(var l in d)if(f>=d[l].start&&f<=
d[l].end){
b=l;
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
d,f,l=0,q=c.length;
l<q;
l++)if(f=c[l].e,c[l].m.length&&"object"===typeof c[l].m)for(var x=0,z=c[l].m.length;
x<z;
x++)if(d=c[l].m[x],""!==b.canPlayType(d)){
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
}catch(v){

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
for(var l in c)d[l]=c[l];
d.autoplay=!1;
l=new jukebox.Player(d,b);
l.isClone=!0;
l.wasReady=!1;
return this.__clones[l.id]=l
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
var f=b[c],l=f.match(/\.([^\.]*)$/)[1];

if(l&&this.codecs[l])return f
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

},c=null,d=!0,f=!1;
if("undefined"!==typeof AudioContext)c=new AudioContext;
else if("undefined"!==typeof webkitAudioContext)c=new webkitAudioContext;
else if("undefined"!==typeof Audio){
d=!1;
try{
new Audio
}catch(l){
f=!0
}
}else d=!1,f=!0;
if(d){
var q="undefined"===typeof c.createGain?c.createGainNode():c.createGain();
q.gain.value=1;
q.connect(c.destination)
}var x=function(){
this._volume=1;
this._muted=!1;
this.usingWebAudio=d;
this.noAudio=f;
this._howls=[]
};
x.prototype={
volume:function(b){
b=
parseFloat(b);
if(0<=b&&1>=b){
this._volume=b;
d&&(q.gain.value=b);
for(var c in this._howls)if(this._howls.hasOwnProperty(c)&&!1===this._howls[c]._webAudio)for(b=0;
b<this._howls[c]._audioNode.length;
b++)this._howls[c]._audioNode[b].volume=this._howls[c]._volume*this._volume;
return this
}return d?q.gain.value:this._volume
},mute:function(){
this._setMuted(!0);
return this
},unmute:function(){
this._setMuted(!1);
return this
},_setMuted:function(b){
this._muted=b;
d&&(q.gain.value=b?0:this._volume);
for(var c in this._howls)if(this._howls.hasOwnProperty(c)&&
!1===this._howls[c]._webAudio)for(var f=0;
f<this._howls[c]._audioNode.length;
f++)this._howls[c]._audioNode[f].muted=b
}
};
var z=new x,x=null;
if(!f)var x=new Audio,v={
mp3:!!x.canPlayType("audio/mpeg;
").replace(/^no$/,""),opus:!!x.canPlayType('audio/ogg;
 codecs="opus"').replace(/^no$/,""),ogg:!!x.canPlayType('audio/ogg;
 codecs="vorbis"').replace(/^no$/,""),wav:!!x.canPlayType('audio/wav;
 codecs="1"').replace(/^no$/,""),m4a:!!(x.canPlayType("audio/x-m4a;
")||x.canPlayType("audio/aac;
")).replace(/^no$/,
""),mp4:!!(x.canPlayType("audio/x-mp4;
")||x.canPlayType("audio/aac;
")).replace(/^no$/,""),weba:!!x.canPlayType('audio/webm;
 codecs="vorbis"').replace(/^no$/,"")
};
var u=function(b){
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
z._howls.push(this);
this.load()
};
u.prototype={
load:function(){
var d=this,l=null;
if(!f){
for(var t=0;
t<d._urls.length;
t++){
var q,u;
if(d._format)q=d._format;
else if(u=d._urls[t].toLowerCase().split("?")[0],q=
(q=u.match(/.+\.([^?]+)(\?|$)/))&&2<=q.length?q:u.match(/data\:audio\/([^?]+);
/))q=q[1];
else{
d.on("loaderror");
return
}if(v[q]){
l=d._urls[t];
break
}
}if(l){
d._src=l;
if(d._webAudio){
var x=l;
if(x in b)d._duration=b[x].duration,y(d);
else{
var E=new XMLHttpRequest;
E.open("GET",x,!0);
E.responseType="arraybuffer";
E.onload=function(){
c.decodeAudioData(E.response,function(c){
c&&(b[x]=c,y(d,c))
},function(){
d.on("loaderror")
})
};
E.onerror=function(){
d._webAudio&&(d._buffer=!0,d._webAudio=!1,d._audioNode=[],delete d._gainNode,
d.load())
};
try{
E.send()
}catch(Za){
E.onerror()
}
}
}else{
var L=new Audio;
d._audioNode.push(L);
L.src=l;
L._pos=0;
L.preload="auto";
L.volume=z._muted?0:d._volume*z.volume();
b[l]=d;
var K=function(){
d._duration=Math.ceil(10*L.duration)/10;
0===Object.getOwnPropertyNames(d._sprite).length&&(d._sprite={
_default:[0,1E3*d._duration]
});
d._loaded||(d._loaded=!0,d.on("load"));
d._autoplay&&d.play();
L.removeEventListener("canplaythrough",K,!1)
};
L.addEventListener("canplaythrough",K,!1);
L.load()
}return d
}
}d.on("loaderror")
},
urls:function(b){
return b?(this.stop(),this._urls="string"===typeof b?[b]:b,this._loaded=!1,this.load(),this):this._urls
},play:function(d,f){
var l=this;
"function"===typeof d&&(f=d);
if(!d||"function"===typeof d)d="_default";
if(!l._loaded)return l.on("load",function(){
l.play(d,f)
}),l;
if(!l._sprite[d])return"function"===typeof f&&f(),l;
l._inactiveNode(function(q){
q._sprite=d;
var v=0<q._pos?q._pos:l._sprite[d][0]/1E3,u=l._sprite[d][1]/1E3-q._pos,y=!(!l._loop&&!l._sprite[d][2]),x="string"===typeof f?f:
Math.round(Date.now()*Math.random())+"",L,K={
id:x,sprite:d,loop:y
};
L=setTimeout(function(){
!l._webAudio&&y&&l.stop(K.id,K.timer).play(d,K.id);
l._webAudio&&!y&&(l._nodeById(K.id).paused=!0,l._nodeById(K.id)._pos=0);
!l._webAudio&&!y&&l.stop(K.id,K.timer);
l.on("end",x)
},1E3*u);
l._onendTimer.push(L);
K.timer=l._onendTimer[l._onendTimer.length-1];
if(l._webAudio){
L=l._sprite[d][0]/1E3;
var Q=l._sprite[d][1]/1E3;
q.id=x;
q.paused=!1;
L=[y,L,Q];
Q=l._nodeById(x);
Q.bufferSource=c.createBufferSource();
Q.bufferSource.buffer=
b[l._src];
Q.bufferSource.connect(Q.panner);
Q.bufferSource.loop=L[0];
L[0]&&(Q.bufferSource.loopStart=L[1],Q.bufferSource.loopEnd=L[1]+L[2]);
Q.bufferSource.playbackRate.value=l._rate;
l._playStart=c.currentTime;
q.gain.value=l._volume;
"undefined"===typeof q.bufferSource.start?q.bufferSource.noteGrainOn(0,v,u):q.bufferSource.start(0,v,u)
}else if(4===q.readyState)q.id=x,q.currentTime=v,q.muted=z._muted,q.volume=l._volume*z.volume(),setTimeout(function(){
q.play()
},0);
else{
l._clearEndTimer(L);
var Ba=d,pa=
f,ua=function(){
l.play(Ba,pa);
q.removeEventListener("canplaythrough",ua,!1)
};
q.addEventListener("canplaythrough",ua,!1);
return l
}l.on("play");
"function"===typeof f&&f(x);
return l
});
return l
},pause:function(b,c){
var d=this;
if(!d._loaded)return d.on("play",function(){
d.pause(b)
}),d;
d._clearEndTimer(c||0);
var f=b?d._nodeById(b):d._activeNode();
if(f)if(f._pos=d.pos(null,b),d._webAudio){
if(!f.bufferSource||f.paused)return d;
f.paused=!0;
"undefined"===typeof f.bufferSource.stop?f.bufferSource.noteOff(0):
f.bufferSource.stop(0)
}else f.pause();
d.on("pause");
return d
},stop:function(b,c){
var d=this;
if(!d._loaded)return d.on("play",function(){
d.stop(b)
}),d;
d._clearEndTimer(c||0);
var f=b?d._nodeById(b):d._activeNode();
if(f)if(f._pos=0,d._webAudio){
if(!f.bufferSource||f.paused)return d;
f.paused=!0;
"undefined"===typeof f.bufferSource.stop?f.bufferSource.noteOff(0):f.bufferSource.stop(0)
}else f.pause(),f.currentTime=0;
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
var f=c?d._nodeById(c):d._activeNode();
f&&(d._webAudio?f.gain.value=b:f.volume=
b*z.volume());
return d
}return d._volume
},loop:function(b){
return"boolean"===typeof b?(this._loop=b,this):this._loop
},sprite:function(b){
return"object"===typeof b?(this._sprite=b,this):this._sprite
},pos:function(b,d){
var f=this;
if(!f._loaded)return f.on("load",function(){
f.pos(b)
}),"number"===typeof b?f:f._pos||0;
b=parseFloat(b);
var l=d?f._nodeById(d):f._activeNode();
if(l)return 0<=b?(f.pause(d),l._pos=b,f.play(l._sprite,d),f):f._webAudio?l._pos+(c.currentTime-f._playStart):l.currentTime;
if(0<=b)return f;

for(l=0;
l<f._audioNode.length;
l++)if(f._audioNode[l].paused&&4===f._audioNode[l].readyState)return f._webAudio?f._audioNode[l]._pos:f._audioNode[l].currentTime
},pos3d:function(b,c,d,f){
var l=this;
c="undefined"===typeof c||!c?0:c;
d="undefined"===typeof d||!d?-0.5:d;
if(!l._loaded)return l.on("play",function(){
l.pos3d(b,c,d,f)
}),l;
if(0<=b||0>b){
if(l._webAudio){
var q=f?l._nodeById(f):l._activeNode();
q&&(l._pos3d=[b,c,d],q.panner.setPosition(b,c,d))
}
}else return l._pos3d;
return l
},fade:function(b,c,d,
f,l){
var q=this,v=Math.abs(b-c),u=b>c?"down":"up",v=v/0.01,y=d/v;
if(!q._loaded)return q.on("load",function(){
q.fade(b,c,d,f,l)
}),q;
q.volume(b,l);
for(var x=1;
x<=v;
x++)(function(){
var b=Math.round(1E3*(q._volume+("up"===u?0.01:-0.01)*x))/1E3;
setTimeout(function(){
q.volume(b,l);
b===c&&f&&f()
},y*x)
})()
},fadeIn:function(b,c,d){
return this.volume(0).play().fade(0,b,c,d)
},fadeOut:function(b,c,d,f){
var l=this;
return l.fade(l._volume,b,c,function(){
d&&d();
l.pause(f);
l.on("end")
},f)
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
var f;
this._webAudio?(f=this._setupAudioNode(),
b(f)):(this.load(),f=this._audioNode[this._audioNode.length-1],f.addEventListener("loadedmetadata",function(){
b(f)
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
b[d].connect(q);
b[d].panner=c.createPanner();
b[d].panner.setPosition(this._pos3d[0],this._pos3d[1],this._pos3d[2]);
b[d].panner.connect(b[d]);
return b[d]
},on:function(b,c){
var d=this["_on"+b];
if("function"===typeof c)d.push(c);
else for(var f=0;
f<d.length;
f++)c?
d[f].call(this,c):d[f].call(this);
return this
},off:function(b,c){
for(var d=this["_on"+b],f=c.toString(),l=0;
l<d.length;
l++)if(f===d[l].toString()){
d.splice(l,1);
break
}return this
},unload:function(){
for(var c=this._audioNode,d=0;
d<this._audioNode.length;
d++)c[d].paused||this.stop(c[d].id),this._webAudio?c[d].disconnect(0):c[d].src="";
c=z._howls.indexOf(this);
null!==c&&0<=c&&z._howls.splice(c,1);
delete b[this._src]
}
};
if(d)var y=function(b,c){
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
Howler:z,Howl:u
}
});
"undefined"!==typeof exports&&(exports.Howler=z,exports.Howl=u);
window.Howler=z;
window.Howl=u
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
if(b instanceof Array)for(var c=[],d=0,f=b.length;
d<f;
d++)c[d]=ig.copy(b[d]);
else for(d in c={

},b)c[d]=ig.copy(b[d]);
return c
},merge:function(b,c){
for(var d in c){
var f=c[d];
if("object"!=
typeof f||f instanceof HTMLElement||f instanceof ig.Class)b[d]=f;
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
b[c]=b["ms"+f]=b["moz"+f]=b["webkit"+f]=b["o"+f]=d
},getVendorAttribute:function(b,c){
var d=c.charAt(0).toUpperCase()+
c.substr(1);
return b[c]||b["ms"+d]||b["moz"+d]||b["webkit"+d]||b["o"+d]
},normalizeVendorAttribute:function(b,c){
var d=ig.getVendorAttribute(b,c);
!b[c]&&d&&(b[c]=d)
},getImagePixels:function(b,c,d,f,l){
var q=ig.$new("canvas");
q.width=b.width;
q.height=b.height;
var x=q.getContext("2d");
ig.System.SCALE.CRISP(q,x);
var z=ig.getVendorAttribute(x,"backingStorePixelRatio")||1;
ig.normalizeVendorAttribute(x,"getImageDataHD");
var M=b.width/z,E=b.height/z;
q.width=Math.ceil(M);
q.height=Math.ceil(E);
x.drawImage(b,
0,0,M,E);
return 1===z?x.getImageData(c,d,f,l):x.getImageDataHD(c,d,f,l)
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
var d=ig.prefix+ig.lib+b.replace(/\./g,"/")+".js"+ig.nocache,f=ig.$new("script");
f.type="text/javascript";
f.src=d;
f.onload=function(){
ig._waitForOnload--;
ig._execModules()
};
f.onerror=function(){
throw"Failed to load module "+
b+" at "+d+" required from "+c;

};
ig.$("head")[0].appendChild(f)
},_execModules:function(){
for(var b=!1,c=0;
c<ig._loadQueue.length;
c++){
for(var d=ig._loadQueue[c],f=!0,l=0;
l<d.requires.length;
l++){
var q=d.requires[l];
ig.modules[q]?ig.modules[q].loaded||(f=!1):(f=!1,ig._loadScript(q,d.name))
}f&&d.body&&(ig._loadQueue.splice(c,1),d.loaded=!0,d.body(),b=!0,c--)
}if(b)ig._execModules();
else if(!ig.baked&&0==ig._waitForOnload&&0!=ig._loadQueue.length){
b=[];
for(c=0;
c<ig._loadQueue.length;
c++){
f=[];
q=ig._loadQueue[c].requires;

for(l=0;
l<q.length;
l++)d=ig.modules[q[l]],(!d||!d.loaded)&&f.push(q[l]);
b.push(ig._loadQueue[c].name+" (requires: "+f.join(", ")+")")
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
var f=1,l={

};
b.ig.setAnimation=function(c,d){
var q=f++;
l[q]=!0;
var n=function(){
l[q]&&(b.requestAnimationFrame(n,d),c())
};
b.requestAnimationFrame(n,d);
return q
};
b.ig.clearAnimation=function(b){
delete l[b]
}
}else b.ig.setAnimation=function(c){
return b.setInterval(c,1E3/60)
},b.ig.clearAnimation=function(c){
b.clearInterval(c)
};
var q=!1,x=/xyz/.test(function(){
xyz
})?/\bparent\b/:
/.*/;
b.ig.Class=function(){

};
var z=function(b){
var c=this.prototype,d={

},f;
for(f in b)"function"==typeof b[f]&&"function"==typeof c[f]&&x.test(b[f])?(d[f]=c[f],c[f]=function(b,c){
return function(){
var f=this.parent;
this.parent=d[b];
var l=c.apply(this,arguments);
this.parent=f;
return l
}
}(f,b[f])):c[f]=b[f]
};
b.ig.Class.extend=function(c){
function d(){
if(!q){
if(this.staticInstantiate){
var b=this.staticInstantiate.apply(this,arguments);
if(b)return b
}for(var c in this)"object"==typeof this[c]&&(this[c]=
ig.copy(this[c]));
this.init&&this.init.apply(this,arguments)
}return this
}var f=this.prototype;
q=!0;
var l=new this;
q=!1;
for(var s in c)l[s]="function"==typeof c[s]&&"function"==typeof f[s]&&x.test(c[s])?function(b,c){
return function(){
var d=this.parent;
this.parent=f[b];
var l=c.apply(this,arguments);
this.parent=d;
return l
}
}(s,c[s]):c[s];
d.prototype=l;
d.constructor=d;
d.extend=b.ig.Class.extend;
d.inject=z;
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
var f=f.getImageData(0,0,this.width,this.height),l=ig.$new("canvas");
l.width=c;
l.height=d;
for(var q=l.getContext("2d"),x=q.getImageData(0,0,c,d),z=0;
z<d;
z++)for(var v=0;
v<c;
v++){
var u=4*(Math.floor(z/b)*this.width+Math.floor(v/b)),y=4*(z*c+v);
x.data[y]=f.data[u];
x.data[y+1]=f.data[u+1];
x.data[y+2]=f.data[u+2];
x.data[y+3]=f.data[u+3]
}q.putImageData(x,0,0);
this.data=
l
},draw:function(b,c,d,f,l,q){
if(this.loaded){
var x=ig.system.scale;
l=(l?l:this.width)*x;
q=(q?q:this.height)*x;
ig.system.context.drawImage(this.data,d?d*x:0,f?f*x:0,l,q,ig.system.getDrawPos(b),ig.system.getDrawPos(c),l,q);
ig.Image.drawCount++
}
},drawTile:function(b,c,d,f,l,q,x){
l=l?l:f;
if(this.loaded&&!(f>this.width||l>this.height)){
var z=ig.system.scale,v=Math.floor(f*z),u=Math.floor(l*z),y=q?-1:1,n=x?-1:1;
if(q||x)ig.system.context.save(),ig.system.context.scale(y,n);
ig.system.context.drawImage(this.data,
Math.floor(d*f)%this.width*z,Math.floor(d*f/this.width)*l*z,v,u,ig.system.getDrawPos(b)*y-(q?v:0),ig.system.getDrawPos(c)*n-(x?u:0),v,u);
(q||x)&&ig.system.context.restore();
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
for(var l=this.height+this.lineSpacing,q=0;
q<b.length;
q++)this.draw(b[q],c,d+q*l,f)
}else{
if(f==ig.Font.ALIGN.RIGHT||f==ig.Font.ALIGN.CENTER)q=this._widthForLine(b),c-=f==ig.Font.ALIGN.CENTER?q/2:q;
1!==this.alpha&&(ig.system.context.globalAlpha=this.alpha);
for(q=0;
q<b.length;
q++)f=b.charCodeAt(q),
c+=this._drawChar(f-this.firstChar,c,d);
1!==this.alpha&&(ig.system.context.globalAlpha=1);
ig.Image.drawCount+=b.length
}
},_drawChar:function(b,c,d){
if(!this.loaded||0>b||b>=this.indices.length)return 0;
var f=ig.system.scale,l=this.widthMap[b]*f,q=(this.height-2)*f;
ig.system.context.drawImage(this.data,this.indices[b]*f,0,l,q,ig.system.getDrawPos(c),ig.system.getDrawPos(d),l,q);
return this.widthMap[b]+this.letterSpacing
},_loadMetrics:function(b){
this.height=b.height-1;
this.widthMap=[];
this.indices=
[];
for(var c=ig.getImagePixels(b,0,b.height-1,b.width,1),d=0,f=0,l=0;
l<b.width;
l++){
var q=4*l+3;
0!=c.data[q]?f++:0==c.data[q]&&f&&(this.widthMap.push(f),this.indices.push(l-f),d++,f=0)
}this.widthMap.push(f);
this.indices.push(l-f)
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
var l=new Audio(f);
l.load();

this.clips[b].push(l)
}return this.clips[b][0]
}var q=new Audio(f);
d&&(q.addEventListener("canplaythrough",function z(c){
q.removeEventListener("canplaythrough",z,!1);
d(b,!0,c)
},!1),q.addEventListener("error",function(c){
d(b,!0,c)
},!1));
q.preload="auto";
q.load();
this.clips[b]=[q];
if(c)for(c=1;
c<ig.Sound.channels;
c++)l=new Audio(f),l.load(),this.clips[b].push(l);
return q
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
fps:30,width:320,height:240,realWidth:320,realHeight:240,scale:1,tick:0,animationId:0,newGameClass:null,running:!1,delegate:null,clock:null,canvas:null,context:null,init:function(b,c,d,f,l){
this.fps=c;
this.clock=new ig.Timer;
this.canvas=ig.$(b);
this.resize(d,f,l);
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
var c=b.pageX,l=b.pageY;
b.touches&&(c=b.touches[0].clientX,l=b.touches[0].clientY);
this.mouse.x=(c-d)/ig.system.scale;
this.mouse.y=(l-f)/ig.system.scale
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
name:"click",path:"media/audio/click"
},{
name:"select",path:"media/audio/select"
},{
name:"correct",path:"media/audio/correct"
},{
name:"wrong",path:"media/audio/wrong"
},{
name:"win",path:"media/audio/win"
}],debug:!1,init:function(){
ig.ua.mobile?(this.initSfx(),this.setupJukebox()):(this.initSfx(),this.setupDesktopMusic());
this.setupWindowHandler()
},allVoSoundLoaded:function(){
if(this.voSoundLoaded.length>=this.voSoundsToLoad.length){
this.debug&&console.log("Vo ready");
for(index=0;
index<this.voSoundLoaded.length;
index++)this.voSoundLoaded[index].on("end",
function(b){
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
ig.ua.mobile?(this.pausePosition=this.jukebox.player.pause(),this.bgmPlaying=!1):(this.bgmPlaying=!1,ig.music.pause())
},playBackgroundMusic:function(){
ig.ua.mobile?
(this.pausePosition?this.jukebox.player.resume(this.pausePosition):this.jukebox.player.play(this.jukebox.player.settings.spritemap.music.start,!0),this.bgmPlaying=!0):(this.bgmPlaying=!0,ig.music.play())
},playSound:function(b){
if((b=this[b])&&(!this.forceMuted||!this.muted)&&!b.isPlaying)this.soundBuffer.push(b),b.play()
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
urls:[f,c],onload:d
}):new Howl({
urls:[f,c]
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
},focusBlurMute:function(){
this.forceMuted||
this.mute()
},focusBlurUnmute:function(){
this.forceMuted||(this.unmute(),ig.game&&ig.game.updateAudio())
},setForceMuted:function(b){
this.forceMuted=b
},mute:function(){
this._muteSounds();
ig.ua.mobile?this.jukebox&&(this.jukebox.player.pause(),this.jukebox.player.setVolume(0.01)):ig.music.volume=0;
this.muted=!0
},unmute:function(){
this._unMuteSounds();
ig.ua.mobile?this.jukebox&&(this.jukebox.player.resume(),this.jukebox.player.setVolume(1)):ig.music.volume=1;
this.muted=!1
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
ig.music.add("media/audio/bgm.*","background")
},
setupJukebox:function(){
ig.ua.mobile&&(this.jukebox=new ig.Jukebox)
},forceLoopBGM:function(){
!this.forceMuted&&this.jukebox&&this.jukebox.player&&(this.jukebox.player.getCurrentTime()||this.jukebox.player.resume(),this.jukebox.player.settings.spritemap.music&&this.jukebox.player.settings.spritemap.music.loop?this.jukebox.player.getCurrentTime()>=this.jukebox.player.settings.spritemap.music.end&&this.jukebox.player.resume(this.jukebox.player.settings.spritemap.music.start):this.jukebox.player.isPlaying&&
this.jukebox.player.isPlaying.loop?this.jukebox.player.getCurrentTime()>=this.jukebox.player.isPlaying.end&&this.jukebox.player.resume(this.jukebox.player.isPlaying.start):this.jukebox.player.backgroundMusic&&this.jukebox.player.backgroundMusic.loop&&this.jukebox.player.getCurrentTime()>=this.jukebox.player.backgroundMusic.end&&this.jukebox.player.resume(this.jukebox.player.backgroundMusic.start))
}
})
});
ig.baked=!0;

ig.module("impact.impact").requires("dom.ready","impact.loader","impact.system","impact.input","impact.sound","impact.sound-handler").defines(function(){
ig.main=function(b,c,d,f,l,q,x){
ig.system=new ig.System(b,d,f,l,q||1);
ig.input=new ig.Input;
ig.soundManager=new ig.SoundManager;
ig.music=new ig.Music;
ig.ready=!0;
ig.soundHandler=new ig.SoundHandler;
(new (x||ig.Loader)(c,ig.resources)).load()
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
var l=0;
d==b&&Math.abs(d.vel.y-c.vel.y)<d.minBounceVelocity&&(d.standing=!0,l=c.vel.x*ig.system.tick);
b=ig.game.collisionMap.trace(d.pos.x,d.pos.y,l,d==b?-f:f,d.size.x,d.size.y);
d.pos.y=b.pos.y;
d.pos.x=b.pos.x
}else ig.game.gravity&&(c.standing||0<b.vel.y)?(d=ig.game.collisionMap.trace(b.pos.x,b.pos.y,0,-(b.pos.y+b.size.y-c.pos.y),b.size.x,b.size.y),b.pos.y=d.pos.y,0<b.bounciness&&b.vel.y>b.minBounceVelocity?b.vel.y*=-b.bounciness:(b.standing=!0,b.vel.y=0)):(d=
(b.vel.y-c.vel.y)/2,b.vel.y=-d,c.vel.y=d,l=c.vel.x*ig.system.tick,d=ig.game.collisionMap.trace(b.pos.x,b.pos.y,l,-f/2,b.size.x,b.size.y),b.pos.y=d.pos.y,b=ig.game.collisionMap.trace(c.pos.x,c.pos.y,0,f/2,c.size.x,c.size.y),c.pos.y=b.pos.y)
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
lastSlope:1,tiledef:null,init:function(b,c,l){
this.parent(b,c);
this.tiledef=l||ig.CollisionMap.defaultTileDef;
for(var q in this.tiledef)q|0>this.lastSlope&&(this.lastSlope=q|0)
},trace:function(b,c,l,q,x,z){
var v={
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:b,y:c
},tile:{
x:0,y:0
}
},u=Math.ceil(Math.max(Math.abs(l),Math.abs(q))/this.tilesize);
if(1<u)for(var y=l/u,n=q/u,s=0;
s<u&&(y||n)&&!(this._traceStep(v,
b,c,y,n,x,z,l,q,s),b=v.pos.x,c=v.pos.y,v.collision.x&&(l=y=0),v.collision.y&&(q=n=0),v.collision.slope);
s++);
else this._traceStep(v,b,c,l,q,x,z,l,q,0);
return v
},_traceStep:function(b,c,l,q,x,z,v,u,y,n){
b.pos.x+=q;
b.pos.y+=x;
var s=0;
if(q){
var t=0<q?z:0,B=0>q?this.tilesize:0,s=Math.max(Math.floor(l/this.tilesize),0),N=Math.min(Math.ceil((l+v)/this.tilesize),this.height);
q=Math.floor((b.pos.x+t)/this.tilesize);
var M=Math.floor((c+t)/this.tilesize);
if(0<n||q==M||0>M||M>=this.width)M=-1;
if(0<=q&&q<this.width)for(var E=
s;
E<N&&!(-1!=M&&(s=this.data[E][M],1<s&&s<=this.lastSlope&&this._checkTileDef(b,s,c,l,u,y,z,v,M,E)));
E++)if(s=this.data[E][q],1==s||s>this.lastSlope||1<s&&this._checkTileDef(b,s,c,l,u,y,z,v,q,E)){
if(1<s&&s<=this.lastSlope&&b.collision.slope)break;
b.collision.x=!0;
b.tile.x=s;
c=b.pos.x=q*this.tilesize-t+B;
u=0;
break
}
}if(x){
t=0<x?v:0;
x=0>x?this.tilesize:0;
s=Math.max(Math.floor(b.pos.x/this.tilesize),0);
B=Math.min(Math.ceil((b.pos.x+z)/this.tilesize),this.width);
E=Math.floor((b.pos.y+t)/this.tilesize);

N=Math.floor((l+t)/this.tilesize);
if(0<n||E==N||0>N||N>=this.height)N=-1;
if(0<=E&&E<this.height)for(q=s;
q<B&&!(-1!=N&&(s=this.data[N][q],1<s&&s<=this.lastSlope&&this._checkTileDef(b,s,c,l,u,y,z,v,q,N)));
q++)if(s=this.data[E][q],1==s||s>this.lastSlope||1<s&&this._checkTileDef(b,s,c,l,u,y,z,v,q,E)){
if(1<s&&s<=this.lastSlope&&b.collision.slope)break;
b.collision.y=!0;
b.tile.y=s;
b.pos.y=E*this.tilesize-t+x;
break
}
}
},_checkTileDef:function(b,c,l,q,x,z,v,u,y,n){
var s=this.tiledef[c];
if(!s)return!1;
c=(s[2]-
s[0])*this.tilesize;
var t=(s[3]-s[1])*this.tilesize,B=s[4];
v=l+x+(0>t?v:0)-(y+s[0])*this.tilesize;
u=q+z+(0<c?u:0)-(n+s[1])*this.tilesize;
if(0<c*u-t*v){
if(0>x*-t+z*c)return B;
y=Math.sqrt(c*c+t*t);
n=t/y;
y=-c/y;
var N=v*n+u*y,s=n*N,N=y*N;
if(s*s+N*N>=x*x+z*z)return B||0.5>c*(u-z)-t*(v-x);
b.pos.x=l+x-s;
b.pos.y=q+z-N;
b.collision.slope={
x:c,y:t,nx:n,ny:y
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
trace:function(b,c,l,q){
return{
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:b+l,y:c+q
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
for(var l=0;
l<f;
l++){
this.preRenderedChunks[l]=[];
for(var q=0;
q<d;
q++)this.preRenderedChunks[l][q]=this.preRenderChunk(q,l,q==d-1?b-q*this.chunkSize:this.chunkSize,l==f-1?c-l*this.chunkSize:this.chunkSize)
}
},preRenderChunk:function(b,
c,d,f){
var l=d/this.tilesize/ig.system.scale+1,q=f/this.tilesize/ig.system.scale+1,x=b*this.chunkSize/ig.system.scale%this.tilesize,z=c*this.chunkSize/ig.system.scale%this.tilesize;
b=Math.floor(b*this.chunkSize/this.tilesize/ig.system.scale);
c=Math.floor(c*this.chunkSize/this.tilesize/ig.system.scale);
var v=ig.$new("canvas");
v.width=d;
v.height=f;
d=ig.system.context;
ig.system.context=v.getContext("2d");
for(f=0;
f<l;
f++)for(var u=0;
u<q;
u++)if(f+b<this.width&&u+c<this.height){
var y=this.data[u+c][f+b];

y&&this.tiles.drawTile(f*this.tilesize-x,u*this.tilesize-z,y-1,this.tilesize)
}ig.system.context=d;
return v
},draw:function(){
this.tiles.loaded&&this.enabled&&(this.preRender?this.drawPreRendered():this.drawTiled())
},drawPreRendered:function(){
this.preRenderedChunks||this.preRenderMapToChunks();
var b=ig.system.getDrawPos(this.scroll.x),c=ig.system.getDrawPos(this.scroll.y);
this.repeat&&(b%=this.width*this.tilesize*ig.system.scale,c%=this.height*this.tilesize*ig.system.scale);
var d=Math.max(Math.floor(b/
this.chunkSize),0),f=Math.max(Math.floor(c/this.chunkSize),0),l=Math.ceil((b+ig.system.realWidth)/this.chunkSize),q=Math.ceil((c+ig.system.realHeight)/this.chunkSize),x=this.preRenderedChunks[0].length,z=this.preRenderedChunks.length;
this.repeat||(l=Math.min(l,x),q=Math.min(q,z));
for(var v=0;
f<q;
f++){
for(var u=0,y=d;
y<l;
y++){
var n=this.preRenderedChunks[f%z][y%x],s=-b+y*this.chunkSize-u,t=-c+f*this.chunkSize-v;
ig.system.context.drawImage(n,s,t);
ig.Image.drawCount++;
this.debugChunks&&(ig.system.context.strokeStyle=
"#f0f",ig.system.context.strokeRect(s,t,this.chunkSize,this.chunkSize));
this.repeat&&n.width<this.chunkSize&&s+n.width<ig.system.realWidth&&(u=this.chunkSize-n.width,l++)
}this.repeat&&n.height<this.chunkSize&&t+n.height<ig.system.realHeight&&(v=this.chunkSize-n.height,q++)
}
},drawTiled:function(){
for(var b=0,c=null,d=(this.scroll.x/this.tilesize).toInt(),f=(this.scroll.y/this.tilesize).toInt(),l=this.scroll.x%this.tilesize,q=this.scroll.y%this.tilesize,x=-l-this.tilesize,l=ig.system.width+this.tilesize-
l,z=ig.system.height+this.tilesize-q,v=-1,q=-q-this.tilesize;
q<z;
v++,q+=this.tilesize){
var u=v+f;
if(u>=this.height||0>u){
if(!this.repeat)continue;
u=0<u?u%this.height:(u+1)%this.height+this.height-1
}for(var y=-1,n=x;
n<l;
y++,n+=this.tilesize){
b=y+d;
if(b>=this.width||0>b){
if(!this.repeat)continue;
b=0<b?b%this.width:(b+1)%this.width+this.width-1
}if(b=this.data[u][b])(c=this.anims[b-1])?c.draw(n,q):this.tiles.drawTile(n,q,b-1,this.tilesize)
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
var l="string"===typeof b?ig.global[b]:b;
if(!l)throw"Can't spawn entity of type "+b;
b=new l(c,d,f||{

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
this.updateEntities();
this.checkEntities();
for(var b=0;
b<this._deferredKill.length;
b++)this.entities.erase(this._deferredKill[b]);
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
if(!(d.type==ig.Entity.TYPE.NONE&&d.checkAgainst==ig.Entity.TYPE.NONE&&d.collides==ig.Entity.COLLIDES.NEVER))for(var f=
{

},l=Math.floor(d.pos.y/this.cellSize),q=Math.floor((d.pos.x+d.size.x)/this.cellSize)+1,x=Math.floor((d.pos.y+d.size.y)/this.cellSize)+1,z=Math.floor(d.pos.x/this.cellSize);
z<q;
z++)for(var v=l;
v<x;
v++)if(b[z])if(b[z][v]){
for(var u=b[z][v],y=0;
y<u.length;
y++)d.touches(u[y])&&!f[u[y].id]&&(f[u[y].id]=!0,ig.Entity.checkPair(d,u[y]));
u.push(d)
}else b[z][v]=[d];
else b[z]={

},b[z][v]=[d]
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
background:new ig.Image("media/graphics/splash/loadingscreen.jpg"),loadingFill:new ig.Image("media/graphics/splash/loading.jpg"),init:function(b,c){
this.parent(b,c);
ig.ua.mobile&&_SETTINGS.Ad.Mobile.Preroll.Enabled&&MobileAdInGamePreroll.Initialize()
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
ig.system.context.save();
ig.system.context.font=
"21px Signika";
ig.system.context.fillText("",-10,-10);
ig.system.context.restore();
this._drawStatus+=(this.status-this._drawStatus)/5;
ig.system.context.fillStyle="#000";
ig.system.context.fillRect(0,0,ig.system.width,ig.system.height);
this.background.draw(0,0);
this.loadingFill.draw(190,396,0,0,this._drawStatus*this.loadingFill.width,this.loadingFill.height)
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
var l={

},q={

},x={

},z=0,v=!1,u=!1,y=!1;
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
y=b
};
this.initEnd=function(b,c,d){
if("object"!==typeof c[b])d[b]=c[b];
else for(subprop in c[b])d[b]||(d[b]={

}),this.initEnd(subprop,c[b],d[b])
};
this.initStart=function(b,c,d,f){
if("object"!==typeof d[b])"undefined"!==typeof c[b]&&(f[b]=d[b]);
else for(subprop in d[b])f[b]||(f[b]={

}),"undefined"!==typeof c[b]&&this.initStart(subprop,
c[b],d[b],f[b])
};
this.start=function(){
this.paused=this.complete=!1;
this.loopNum=this.loopCount;
z=0;
-1==b.tweens.indexOf(this)&&b.tweens.push(this);
u=!0;
v=new ig.Timer;
for(var d in c)this.initEnd(d,c,q);
for(d in q)this.initStart(d,q,b,l),this.initDelta(d,x,b,q)
};
this.initDelta=function(b,c,d,f){
if("object"!==typeof f[b])c[b]=f[b]-d[b];
else for(subprop in f[b])c[b]||(c[b]={

}),this.initDelta(subprop,c[b],d[b],f[b])
};
this.propUpdate=function(b,c,d,f,l){
if("object"!==typeof d[b])c[b]="undefined"!=typeof d[b]?
d[b]+f[b]*l:c[b];
else for(subprop in d[b])this.propUpdate(subprop,c[b],d[b],f[b],l)
};
this.propSet=function(b,c,d){
if("object"!==typeof c[b])d[b]=c[b];
else for(subprop in c[b])d[b]||(d[b]={

}),this.propSet(subprop,c[b],d[b])
};
this.update=function(){
if(!u)return!1;
if(this.delay){
if(v.delta()<this.delay)return;
this.delay=0;
v.reset()
}if(this.paused||this.complete)return!1;
var c=(v.delta()+z)/this.duration,c=1<c?1:c,d=this.easing(c);
for(property in x)this.propUpdate(property,b,l,x,d);
if(1<=c){
if(0==this.loopNum||
!this.loop){
this.complete=!0;
if(this.onComplete)this.onComplete();
y&&y.start();
return!1
}if(this.loop==ig.Tween.Loop.Revert){
for(property in l)this.propSet(property,l,b);
z=0;
v.reset();
-1!=this.loopNum&&this.loopNum--
}else if(this.loop==ig.Tween.Loop.Reverse){
c={

};
d={

};
ig.merge(c,q);
ig.merge(d,l);
ig.merge(l,c);
ig.merge(q,d);
for(property in q)this.initDelta(property,x,b,q);
z=0;
v.reset();
-1!=this.loopNum&&this.loopNum--
}
}
};
this.pause=function(){
this.paused=!0;
z+=v.delta()
};
this.resume=function(){
this.paused=
!1;
v.reset()
};
this.stop=function(b){
b&&(this.loop=this.complete=this.paused=!1,z+=d,this.update());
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
resources:["media/audio/bgm.mp3","media/audio/bgm.ogg"],autoplay:!1,spritemap:{
music:{
start:0,end:14.864,loop:!0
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
b.scale(this._scale.x,this._scale.y);
this.currentAnim&&this.currentAnim.draw(0,0);
b.restore()
},setScale:function(b,c){
var d=this.size.x,f=this.size.y;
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
this.pos.y+=(f-this.size.y)/2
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
var l=ig.$new("div");
l.id=b;
document.body.appendChild(l);
$("#"+l.id).css("float","left");
$("#"+l.id).css("position","absolute");
if(ig.ua.mobile){
var q=window.innerHeight/mobileHeight,x=window.innerWidth/mobileWidth;
$("#"+l.id).css("left",this.pos.x*x);
$("#"+l.id).css("top",this.pos.y*q);
$("#"+l.id).css("width",this.size.x*x);
$("#"+l.id).css("height",this.size.y*q)
}else q=w/2-destW/2,x=h/2-destH/2,console.log(q,x),$("#"+l.id).css("left",q+this.pos.x*multiplier),$("#"+l.id).css("top",x+this.pos.y*
multiplier),$("#"+l.id).css("width",this.size.x*multiplier),$("#"+l.id).css("height",this.size.y*multiplier);
f?$("#"+l.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>"):$("#"+l.id).html("<a href='"+c+"'><img style='width:100%;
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
var l=ig.$new("div");
l.id=b;
document.body.appendChild(l);
$("#"+l.id).css("float","left");
$("#"+l.id).css("position","absolute");
if(ig.ua.mobile){
var q=window.innerHeight/mobileHeight,x=window.innerWidth/
mobileWidth;
$("#"+l.id).css("left",this.pos.x*x);
$("#"+l.id).css("top",this.pos.y*q);
$("#"+l.id).css("width",this.size.x*x);
$("#"+l.id).css("height",this.size.y*q)
}else q=w/2-destW/2,x=h/2-destH/2,console.log(q,x),$("#"+l.id).css("left",q+this.pos.x*multiplier),$("#"+l.id).css("top",x+this.pos.y*multiplier),$("#"+l.id).css("width",this.size.x*multiplier),$("#"+l.id).css("height",this.size.y*multiplier);
f?$("#"+l.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
height:100%' src='"+
d+"'></a>"):$("#"+l.id).html("<a href='"+c+"'><img style='width:100%;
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
gravityFactor:0,logo:new ig.AnimationSheet("media/graphics/sprites/button-gamemenu.png",147,60),size:{
x:147,y:60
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
},draw:function(){
this.parent();
var b=ig.system.context;
b.fillStyle="rgba(6,59,97,1)";
b.font="22px Signika";
b.textAlign="center";
b.fillText(_STRINGS.Game.More,this.pos.x+
this.size.x/2,this.pos.y+35)
},checkClickableLayer:function(b,c,d){
"undefined"==typeof wm&&(this.doesClickableLayerExist(b)?(ig.game.showOverlay([b]),$("#"+b).find("[href]").attr("href",c)):this.createClickableOutboundLayer(b,c,"media/graphics/misc/invisible.png",d))
},createClickableOutboundLayer:function(b,c,d,f){
var l=ig.$new("div");
l.id=b;
document.body.appendChild(l);
$("#"+l.id).css("float","left");
$("#"+l.id).css("position","absolute");
if(ig.ua.mobile){
var q=window.innerHeight/mobileHeight,x=window.innerWidth/
mobileWidth;
$("#"+l.id).css("left",this.pos.x*x);
$("#"+l.id).css("top",this.pos.y*q);
$("#"+l.id).css("width",this.size.x*x);
$("#"+l.id).css("height",this.size.y*q)
}else q=document.getElementById("game").offsetLeft,x=document.getElementById("game").offsetTop,$("#"+l.id).css("left",q+this.pos.x*multiplier),$("#"+l.id).css("top",x+this.pos.y*multiplier),$("#"+l.id).css("width",this.size.x*multiplier),$("#"+l.id).css("height",this.size.y*multiplier);
f?$("#"+l.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
height:100%' src='"+
d+"'></a>"):$("#"+l.id).html("<a href='"+c+"'><img style='width:100%;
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
for(var f=0,l=1;
48>=l;
l+=1)b.lineTo(0+800*Math.cos(2*l*Math.PI/48),0+800*Math.sin(2*l*Math.PI/48)),f++,2==f&&(f=0,b.lineTo(0,0));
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
this.isClicking&&!this.firstClick&&"function"==typeof b.clicked&&(b.clicked(),this.firstClick=b);
this.firstClick&&!this.isReleased&&"function"==typeof b.clicking&&
b.clicking();
this.isReleased&&("function"==typeof this.firstClick.released&&this.firstClick.released(),this.firstClick=!1)
},update:function(){
if(ig.ua.mobile){
var b=window.innerHeight/mobileHeight;
this.pos.x=ig.input.mouse.x/(window.innerWidth/mobileWidth)-this.size.x/2+ig.game.screen.x;
this.pos.y=ig.input.mouse.y/b-this.size.y/2
}else this.pos.x=ig.input.mouse.x/multiplier-this.size.x/2+ig.game.screen.x,this.pos.y=ig.input.mouse.y/multiplier-this.size.y/2;
var b=null,c=-1;
for(a=this.objectArray.length-
1;
-1<a;
a--)this.objectArray[a].zIndex>c&&(c=this.objectArray[a].zIndex,b=this.objectArray[a]);
null!=b?("close"==b.name&&console.log(b),null!=this.hoveringItem&&"function"==typeof this.hoveringItem.idle&&this.hoveringItem!=b&&this.hoveringItem.idle(),this.hoveringItem=b,this.clickObject(b),this.objectArray=[]):null!=this.hoveringItem&&"function"==typeof this.hoveringItem.idle&&(this.hoveringItem.idle(),this.hoveringItem=null);
this.isClicking=ig.input.pressed("click");
if(this.isReleased=ig.input.released("click"))"function"==
typeof this.firstClick.released&&this.firstClick.released(),this.firstClick=!1;
this.clicking&&!this.firstClick&&(this.firstClick=!1)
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
},createClickableOutboundLayer:function(b,c,d,f){
var l=ig.$new("div");
l.id=b;
document.body.appendChild(l);
$("#"+l.id).css("float","left");
$("#"+l.id).css("width",this.size.x*multiplier);
$("#"+l.id).css("height",this.size.y*multiplier);
$("#"+l.id).css("position","absolute");
var q=w/2-destW/2,x=h/
2-destH/2;
w==mobileWidth?($("#"+l.id).css("left",this.pos.x),$("#"+l.id).css("top",this.pos.y)):($("#"+l.id).css("left",q+this.pos.x*multiplier),$("#"+l.id).css("top",x+this.pos.y*multiplier));
f?$("#"+l.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>"):$("#"+l.id).html("<a href='"+c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>");
dynamicClickableEntityDivs[b]={

};
dynamicClickableEntityDivs[b].width=$("#"+l.id).width();
dynamicClickableEntityDivs[b].height=
$("#"+l.id).height();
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

ig.module("game.entities.UI.button").requires("impact.entity").defines(function(){
EntityButton=ig.Entity.extend({
type:ig.Entity.TYPE.B,offset:{
x:0,y:0
},size:{
x:0,y:0
},buttonImage:null,locked:!1,init:function(b,c,d){
this.parent(b,c,d)
},idle:function(){

},clicking:function(){

},clicked:function(){
if(!this.locked)try{
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.click)
}catch(b){
console.log(b)
}
},released:function(){

},checkOverlapWithPointer:function(b){
return b.pos.x>this.pos.x+this.size.x-0.5*b.size.x||
b.pos.x<this.pos.x-0.5*b.size.x||b.pos.y>this.pos.y+this.size.y-0.5*b.size.y||b.pos.y<this.pos.y-0.5*b.size.y?!1:!0
},update:function(){
ig.game.paused&&this.ignorePause&&this.checkOverlapWithPointer(ig.game.pointer)&&ig.game.pointer.check(this);
this.parent()
},draw:function(){
this.parent();
this.buttonImage&&(this.buttonImage.draw(this.pos.x-this.offset.x,this.pos.y-this.offset.y),ig.game.pointer.hoveringItem===this&&!this.CLICKING&&ig.system.context.drawImage(this.buttonImage.data,0,0,this.buttonImage.width,
this.buttonImage.height,-2.5+this.pos.x-this.offset.x,-2.5+this.pos.y-this.offset.y,this.buttonImage.width+5,this.buttonImage.height+5))
}
})
});
ig.baked=!0;

ig.module("game.entities.UI.dialogSettings").requires("impact.entity","game.entities.UI.button").defines(function(){
EntityDialogSettings=ig.Entity.extend({
background:new ig.Image("media/graphics/sprites/board-01.png"),settings:{
musicVolume:0.5,soundsVolume:0.5
},ignorePause:!0,inGame:!1,bgAlpha:0,init:function(b,c,d){
ig.game.paused=!0;
this.settings.musicVolume=ig.game.playerStats.musicVolume;
this.settings.soundsVolume=ig.game.playerStats.soundsVolume;
this.parent(b,c,d);
this.mother.mother instanceof
EntityBrainGame&&this.mother.mother.pauseGame();
this.mother.mother.buttonMoreGames&&ig.game.hideOverlay([this.mother.mother.buttonMoreGames.div_layer_name]);
this.size={
x:this.background.width,y:this.background.height
};
this.pos.x=ig.system.width/2-this.size.x/2;
this.destPos={
x:ig.system.width/2-this.size.x/2,y:ig.system.height/2-this.size.y/2
};
b=this.tween({
pos:this.destPos,bgAlpha:0.63
},0.25,{
delay:0,easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){

}.bind(this)
});
this.musicVolumeBox||
(this.musicVolumeBox=ig.game.spawnEntity(EntityMusicVolumeBox,this.pos.x+0.35*this.size.x,this.pos.y+0.335*this.size.y,{
mother:this,zIndex:this.zIndex+100,ignorePause:this.ignorePause
}));
this.soundsVolumeBox||(this.soundsVolumeBox=ig.game.spawnEntity(EntitySoundsVolumeBox,this.pos.x+0.35*this.size.x,this.pos.y+0.49*this.size.y,{
mother:this,zIndex:this.zIndex+100,ignorePause:this.ignorePause
}));
this.buttonClose||(this.buttonClose=ig.game.spawnEntity(EntityDialogSettingsCloseButton,this.pos.x+0.35*
this.size.x,this.pos.y+0.49*this.size.y,{
mother:this,zIndex:this.zIndex+100,ignorePause:this.ignorePause
}));
ig.game.sortEntitiesDeferred();
b.start()
},close:function(){
this.musicVolumeBox&&(this.musicVolumeBox.locked=!0);
this.soundsVolumeBox&&(this.soundsVolumeBox.locked=!0);
this.buttonClose&&(this.buttonClose.locked=!0);
this.tween({
pos:{
y:-2*this.size.y
},bgAlpha:0
},0.25,{
delay:0,easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){
this.kill()
}.bind(this)
}).start()
},kill:function(){
this.musicVolumeBox&&
this.musicVolumeBox.kill();
this.musicVolumeBox=null;
this.soundsVolumeBox&&this.soundsVolumeBox.kill();
this.soundsVolumeBox=null;
this.buttonClose&&this.buttonClose.kill();
this.buttonClose=null;
ig.game.paused=!1;
this.mother.dialogSettings=null;
this.mother.mother.buttonMoreGames&&ig.game.showOverlay([this.mother.mother.buttonMoreGames.div_layer_name]);
this.mother.mother instanceof EntityBrainGame&&this.mother.mother.resumeGame();
this.parent()
},update:function(){
this.parent();
this.musicVolumeBox&&(this.musicVolumeBox.pos.x=
this.pos.x+0.4*this.size.x,this.musicVolumeBox.pos.y=this.pos.y+0.4*this.size.y);
this.soundsVolumeBox&&(this.soundsVolumeBox.pos.x=this.pos.x+0.4*this.size.x,this.soundsVolumeBox.pos.y=this.pos.y+0.7*this.size.y);
this.buttonClose&&(this.buttonClose.pos.x=this.pos.x+0.875*this.size.x,this.buttonClose.pos.y=this.pos.y+0.075*this.size.y)
},draw:function(){
0.01<this.bgAlpha&&(ig.system.context.fillStyle="rgba(0, 0, 0, "+this.bgAlpha+")",ig.system.context.fillRect(0,0,ig.system.width,ig.system.height));

this.parent();
this.background.draw(this.pos.x,this.pos.y);
var b=ig.system.context;
b.font="23px Signika";
b.fillStyle="#4f2d13";
b.fillText(_STRINGS.Game.Music,this.pos.x+0.25*this.size.x,this.pos.y+0.475*this.size.y);
b.fillText(_STRINGS.Game.Sound,this.pos.x+0.25*this.size.x,this.pos.y+0.77*this.size.y)
}
});
EntityMusicVolumeBox=ig.Entity.extend({
type:ig.Entity.TYPE.B,background:new ig.Image("media/graphics/sprites/board-02.png"),pointer:new ig.Image("media/graphics/sprites/obj.png"),init:function(b,
c,d){
this.parent(b,c,d);
this.size={
x:this.background.width,y:this.background.height
};
this.offset.y+=0.2*this.pointer.height;
this.size.y+=0.5*this.pointer.height;
this.volume=ig.game.playerStats.musicVolume
},idle:function(){

},clicking:function(){
!this.locked&&ig.game.pointer.firstClick===this&&(this.volume=(ig.game.pointer.pos.x-this.pos.x)/this.size.x,0>this.volume&&(this.volume=0),1<this.volume&&(this.volume=1),ig.game.playerStats.musicVolume=this.volume,ig.game.updateAudio())
},released:function(){
ig.game.pointer.firstClick=
!1
},clicked:function(){

},checkOverlapWithPointer:function(b){
return b.pos.x>this.pos.x+this.size.x-0.5*b.size.x||b.pos.x<this.pos.x-0.5*b.size.x||b.pos.y>this.pos.y+this.size.y-0.5*b.size.y||b.pos.y<this.pos.y-0.5*b.size.y?!1:!0
},update:function(){
ig.game.paused&&this.ignorePause&&this.checkOverlapWithPointer(ig.game.pointer)&&ig.game.pointer.check(this);
this.parent()
},draw:function(){
this.parent();
this.background.draw(this.offset.x+this.pos.x,this.offset.y+this.pos.y);
this.pointer.draw(this.pos.x+
ig.game.playerStats.musicVolume*(this.size.x-this.pointer.width)/this.size.x*this.size.x,this.pos.y+0.5*this.size.y-0.5*this.pointer.height)
}
});
EntitySoundsVolumeBox=ig.Entity.extend({
type:ig.Entity.TYPE.B,background:new ig.Image("media/graphics/sprites/board-02.png"),pointer:new ig.Image("media/graphics/sprites/obj.png"),init:function(b,c,d){
this.parent(b,c,d);
this.size={
x:this.background.width,y:this.background.height
};
this.offset.y+=0.2*this.pointer.height;
this.size.y+=0.5*this.pointer.height;

this.volume=ig.game.playerStats.soundsVolume
},idle:function(){

},clicking:function(){
ig.game.pointer.firstClick===this&&(this.volume=(ig.game.pointer.pos.x-this.pos.x)/this.size.x,0>this.volume&&(this.volume=0),1<this.volume&&(this.volume=1),ig.game.playerStats.soundsVolume=this.volume,ig.game.updateAudio())
},released:function(){
ig.game.pointer.firstClick=!1;
try{
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.correct)
}catch(b){
console.log(b)
}
},clicked:function(){
try{
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.wrong)
}catch(b){
console.log(b)
}
},
checkOverlapWithPointer:function(b){
return b.pos.x>this.pos.x+this.size.x-0.5*b.size.x||b.pos.x<this.pos.x-0.5*b.size.x||b.pos.y>this.pos.y+this.size.y-0.5*b.size.y||b.pos.y<this.pos.y-0.5*b.size.y?!1:!0
},update:function(){
ig.game.paused&&this.ignorePause&&this.checkOverlapWithPointer(ig.game.pointer)&&ig.game.pointer.check(this);
this.parent()
},draw:function(){
this.parent();
this.background.draw(this.offset.x+this.pos.x,this.offset.y+this.pos.y);
this.pointer.draw(this.pos.x+ig.game.playerStats.soundsVolume*
(this.size.x-this.pointer.width)/this.size.x*this.size.x,this.pos.y+0.5*this.size.y-0.5*this.pointer.height)
}
});
EntityDialogSettingsCloseButton=EntityButton.extend({
buttonImage:new ig.Image("media/graphics/sprites/button-exit.png"),offset:{
x:6,y:5
},size:{
x:30,y:30
},clicked:function(){
this.parent();
this.mother.close(!0);
this.locked=!0
}
})
});
ig.baked=!0;

ig.module("game.entities.UI.dialogInstructions").requires("impact.entity","game.entities.UI.button").defines(function(){
EntityDialogInstructions=ig.Entity.extend({
background:new ig.Image("media/graphics/sprites/board-instructions.png"),ignorePause:!0,bgAlpha:0,DRAW_TEXT:!1,font:"Signika",fontStyle:"#4f3e1f",fontSize:20,text:"",locked:!0,init:function(b,c,d){
ig.game.paused=!0;
this.parent(b,c,d);
this.mother.mother.buttonMoreGames&&ig.game.hideOverlay([this.mother.mother.buttonMoreGames.div_layer_name]);

this.size={
x:this.background.width,y:this.background.height
};
this.pos.x=ig.system.width/2-this.size.x/2;
this.destPos={
x:ig.system.width/2-this.size.x/2,y:ig.system.height/2-this.size.y/2
};
this.buttonClose||(this.buttonClose=ig.game.spawnEntity(EntityDialogInstructionsCloseButton,this.pos.x+0.35*this.size.x,this.pos.y+0.49*this.size.y,{
mother:this,zIndex:this.zIndex+100,ignorePause:this.ignorePause
}));
ig.game.sortEntitiesDeferred();
this.tween({
pos:this.destPos,bgAlpha:0.63
},0.25,{
delay:0,easing:ig.Tween.Easing.Linear.EaseNone,
onComplete:function(){
this.locked=!1
}.bind(this)
}).start()
},close:function(){
this.buttonClose&&(this.buttonClose.locked=!0);
this.tween({
pos:{
y:-2*this.size.y
},bgAlpha:0
},0.25,{
delay:0,easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){
this.kill()
}.bind(this)
}).start()
},kill:function(){
ig.game.paused=!1;
this.buttonClose&&this.buttonClose.kill();
this.buttonClose=null;
this.mother.dialogInstructions=null;
this.mother.mother.buttonMoreGames&&ig.game.showOverlay([this.mother.mother.buttonMoreGames.div_layer_name]);

this.parent()
},update:function(){
this.parent();
this.buttonClose&&(this.buttonClose.pos.x=this.pos.x+0.91*this.size.x,this.buttonClose.pos.y=this.pos.y+0.05*this.size.y)
},draw:function(){
0.01<this.bgAlpha&&(ig.system.context.fillStyle="rgba(0, 0, 0, "+this.bgAlpha+")",ig.system.context.fillRect(0,0,ig.system.width,ig.system.height));
this.parent();
this.background.draw(this.pos.x,this.pos.y);
var b=ig.system.context;
b.font=this.fontSize+"px "+this.font;
b.textAlign="center";
b.fillStyle=this.fontStyle;

if(_STRINGS.Game.Instructions)for(var c=0;
c<_STRINGS.Game.Instructions.length;
++c)b.fillText(_STRINGS.Game.Instructions[c],this.pos.x+0.5*this.size.x,this.pos.y+0.35*this.size.y+1.1*c*this.fontSize)
}
});
EntityDialogInstructionsCloseButton=EntityButton.extend({
buttonImage:new ig.Image("media/graphics/sprites/button-exit.png"),offset:{
x:6,y:5
},size:{
x:30,y:30
},clicked:function(){
this.parent();
this.mother.close();
this.locked=!0
}
})
});
ig.baked=!0;

ig.module("game.entities.UI.dialogDifficulty").requires("impact.entity","game.entities.UI.button").defines(function(){
EntityDialogDifficulty=ig.Entity.extend({
background:new ig.Image("media/graphics/sprites/board-round.png"),ignorePause:!0,bgAlpha:0,init:function(b,c,d){
ig.game.paused=!0;
this.parent(b,c,d);
this.mother.mother.buttonMoreGames&&ig.game.hideOverlay([this.mother.mother.buttonMoreGames.div_layer_name]);
this.size={
x:this.background.width,y:this.background.height
};
this.pos.x=ig.system.width/
2-this.size.x/2;
this.destPos={
x:ig.system.width/2-this.size.x/2,y:ig.system.height/2-this.size.y/2
};
b=this.tween({
pos:this.destPos,bgAlpha:0.63
},0.25,{
delay:0,easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){

}.bind(this)
});
this.buttonClose||(this.buttonClose=ig.game.spawnEntity(EntityDialogDifficultyCloseButton,this.pos.x+0.35*this.size.x,this.pos.y+0.49*this.size.y,{
mother:this,zIndex:this.zIndex+100,ignorePause:this.ignorePause
}));
this.buttonEasy||(this.buttonEasy=ig.game.spawnEntity(EntityDialogDifficultyEasyButton,
this.pos.x+0.35*this.size.x,this.pos.y+0.49*this.size.y,{
mother:this,zIndex:this.zIndex+100,ignorePause:this.ignorePause
}));
this.buttonMedium||(this.buttonMedium=ig.game.spawnEntity(EntityDialogDifficultyMediumButton,this.pos.x+0.35*this.size.x,this.pos.y+0.49*this.size.y,{
mother:this,zIndex:this.zIndex+100,ignorePause:this.ignorePause
}));
this.buttonHard||(this.buttonHard=ig.game.spawnEntity(EntityDialogDifficultyHardButton,this.pos.x+0.35*this.size.x,this.pos.y+0.49*this.size.y,{
mother:this,zIndex:this.zIndex+
100,ignorePause:this.ignorePause
}));
ig.game.sortEntitiesDeferred();
b.start()
},close:function(b){
ig.game.difficulty=b;
this.buttonClose&&(this.buttonClose.locked=!0);
this.buttonEasy&&(this.buttonEasy.locked=!0);
this.buttonMedium&&(this.buttonMedium.locked=!0);
this.buttonHard&&(this.buttonHard.locked=!0);
this.tween({
pos:{
y:-2*this.size.y
},bgAlpha:0
},0.25,{
delay:0,easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){
this.kill()
}.bind(this)
}).start()
},kill:function(){
ig.game.paused=!1;
this.mother.dialogDifficulty=
null;
this.buttonClose&&this.buttonClose.kill();
this.buttonClose=null;
this.buttonEasy&&this.buttonEasy.kill();
this.buttonEasy=null;
this.buttonMedium&&this.buttonMedium.kill();
this.buttonMedium=null;
this.buttonHard&&this.buttonHard.kill();
this.buttonHard=null;
this.mother.mother.buttonMoreGames&&ig.game.showOverlay([this.mother.mother.buttonMoreGames.div_layer_name]);
this.parent();
1<=ig.game.difficulty&&3>=ig.game.difficulty&&this.mother.mother.startGame()
},update:function(){
this.parent();
this.buttonClose&&
(this.buttonClose.pos.x=this.pos.x+0.91*this.size.x,this.buttonClose.pos.y=this.pos.y+0.02*this.size.y);
this.buttonEasy&&(this.buttonEasy.pos.x=this.pos.x+0.23*this.size.x,this.buttonEasy.pos.y=this.pos.y+0.18*this.size.y);
this.buttonMedium&&(this.buttonMedium.pos.x=this.pos.x+0.23*this.size.x,this.buttonMedium.pos.y=this.pos.y+0.42*this.size.y);
this.buttonHard&&(this.buttonHard.pos.x=this.pos.x+0.23*this.size.x,this.buttonHard.pos.y=this.pos.y+0.66*this.size.y)
},draw:function(){
0.01<this.bgAlpha&&
(ig.system.context.fillStyle="rgba(0, 0, 0, "+this.bgAlpha+")",ig.system.context.fillRect(0,0,ig.system.width,ig.system.height));
this.parent();
this.background.draw(this.pos.x,this.pos.y)
}
});
EntityDialogDifficultyCloseButton=EntityButton.extend({
buttonImage:new ig.Image("media/graphics/sprites/button-exit.png"),offset:{
x:0,y:0
},size:{
x:30,y:30
},clicked:function(){
this.parent();
this.mother.close(0);
this.locked=!0
}
});
EntityDialogDifficultyEasyButton=EntityButton.extend({
buttonImage:new ig.Image("media/graphics/sprites/button-level.png"),
offset:{
x:-10,y:0
},size:{
x:155,y:45
},clicked:function(){
this.parent();
this.mother.close(1);
this.locked=!0
},draw:function(){
this.parent();
var b=ig.system.context;
b.fillStyle="#651800";
b.font="20px Signika";
b.textAlign="center";
b.fillText(_STRINGS.Game.Easy,this.pos.x+this.size.x/2,this.pos.y+32)
}
});
EntityDialogDifficultyMediumButton=EntityButton.extend({
buttonImage:new ig.Image("media/graphics/sprites/button-level.png"),offset:{
x:-10,y:0
},size:{
x:155,y:45
},clicked:function(){
this.parent();
this.mother.close(2);

this.locked=!0
},draw:function(){
this.parent();
var b=ig.system.context;
b.fillStyle="#651800";
b.font="20px Signika";
b.textAlign="center";
b.fillText(_STRINGS.Game.Medium,this.pos.x+this.size.x/2,this.pos.y+32)
}
});
EntityDialogDifficultyHardButton=EntityButton.extend({
buttonImage:new ig.Image("media/graphics/sprites/button-level.png"),offset:{
x:-10,y:0
},size:{
x:155,y:45
},clicked:function(){
this.parent();
this.mother.close(3);
this.locked=!0
},draw:function(){
this.parent();
var b=ig.system.context;
b.fillStyle=
"#651800";
b.font="20px Signika";
b.textAlign="center";
b.fillText(_STRINGS.Game.Hard,this.pos.x+this.size.x/2,this.pos.y+32)
}
})
});
ig.baked=!0;

ig.module("game.entities.brain-main-menu").requires("impact.entity","game.entities.UI.button","game.entities.button-more-games","game.entities.pointer-selector","game.entities.UI.dialogSettings","game.entities.UI.dialogInstructions","game.entities.UI.dialogDifficulty").defines(function(){
EntityBrainMainMenu=ig.Entity.extend({
zIndex:100,bgAlpha:1,ignorePause:!0,init:function(b,c,d){
this.parent(b,c,d)
},ready:function(){
for(ig.game.pointer=null;
ig.game.getEntitiesByType(EntityPointerSelector)[0];
)ig.game.getEntitiesByType(EntityPointerSelector)[0].kill();

ig.game.pointer||(ig.game.pointer=ig.game.spawnEntity(EntityPointerSelector,25,25));
_SETTINGS.MoreGames.Enabled?(this.buttonMoreGames||(this.buttonMoreGames=ig.game.spawnEntity(EntityButtonMoreGames,413,348,{
mother:this,zIndex:this.zIndex+1,div_layer_name:"more-games"
})),this.buttonPlay||(this.buttonPlay=ig.game.spawnEntity(EntityMainMenuPlay,252,270,{
mother:this,zIndex:this.zIndex+1
})),this.buttonInstructions||(this.buttonInstructions=ig.game.spawnEntity(EntityMainMenuButtonInstructions,90,348,{
mother:this,
zIndex:this.zIndex+1
})),this.buttonSettings||(this.buttonSettings=ig.game.spawnEntity(EntityMainMenuButtonSettings,252,348,{
mother:this,zIndex:this.zIndex+1
}))):(this.buttonPlay||(this.buttonPlay=ig.game.spawnEntity(EntityMainMenuPlay,252,348,{
mother:this,zIndex:this.zIndex+1
})),this.buttonInstructions||(this.buttonInstructions=ig.game.spawnEntity(EntityMainMenuButtonInstructions,90,348,{
mother:this,zIndex:this.zIndex+1
})),this.buttonSettings||(this.buttonSettings=ig.game.spawnEntity(EntityMainMenuButtonSettings,
413,348,{
mother:this,zIndex:this.zIndex+1
})))
},startGame:function(){
this.locked=!0;
this.buttonPlay&&(this.buttonPlay.locked=!0);
this.buttonInstructions&&(this.buttonInstructions.locked=!0);
this.buttonSettings&&(this.buttonSettings.locked=!0);
this.buttonMoreGames&&(this.buttonMoreGames.locked=!0);
ig.game.pointer.kill();
ig.game.pointer=null;
ig.game.director.jumpTo(LevelGame)
}
});
EntityMainMenuPlay=EntityButton.extend({
buttonImage:new ig.Image("media/graphics/sprites/button-gamemenu.png"),offset:{
x:0,
y:0
},size:{
x:147,y:60
},clicked:function(){
this.parent();
this.dialogDifficulty||(this.dialogDifficulty=ig.game.spawnEntity(EntityDialogDifficulty,0,0,{
mother:this,zIndex:this.zIndex+100
}))
},draw:function(){
this.parent();
var b=ig.system.context;
b.fillStyle="rgba(6,59,97,1)";
b.font="22px Signika";
b.textAlign="center";
b.fillText(_STRINGS.Game.Play,this.pos.x+this.size.x/2,this.pos.y+35)
}
});
EntityMainMenuButtonInstructions=EntityButton.extend({
buttonImage:new ig.Image("media/graphics/sprites/button-gamemenu.png"),
offset:{
x:0,y:0
},size:{
x:147,y:60
},clicked:function(){
this.parent();
this.dialogInstructions||(this.dialogInstructions=ig.game.spawnEntity(EntityDialogInstructions,0,0,{
mother:this,zIndex:this.zIndex+100
}))
},draw:function(){
this.parent();
var b=ig.system.context;
b.fillStyle="rgba(6,59,97,1)";
b.font="22px Signika";
b.textAlign="center";
b.fillText(_STRINGS.Game.Instruction,this.pos.x+this.size.x/2,this.pos.y+35)
}
});
EntityMainMenuButtonSettings=EntityButton.extend({
buttonImage:new ig.Image("media/graphics/sprites/button-gamemenu.png"),
offset:{
x:0,y:0
},size:{
x:147,y:60
},clicked:function(){
this.parent();
this.dialogSettings||(this.dialogSettings=ig.game.spawnEntity(EntityDialogSettings,0,0,{
mother:this,zIndex:this.zIndex+100
}))
},draw:function(){
this.parent();
var b=ig.system.context;
b.fillStyle="rgba(6,59,97,1)";
b.font="22px Signika";
b.textAlign="center";
b.fillText(_STRINGS.Game.Settings,this.pos.x+this.size.x/2,this.pos.y+35)
}
})
});
ig.baked=!0;

ig.module("game.levels.main-menu").requires("impact.image","game.entities.brain-main-menu").defines(function(){
LevelMainMenu={
entities:[{
type:"EntityBrainMainMenu",x:50,y:50
}],layer:[{
name:"background",width:4,height:3,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/backgrounds/background.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:160,foreground:!1,data:[[1,2,3,4],[5,6,7,8],[9,10,11,12]]
}]
};
LevelMainMenuResources=[new ig.Image("media/graphics/backgrounds/background.jpg")]
});

ig.baked=!0;

ig.module("game.entities.tile").requires("impact.entity").defines(function(){
EntityTile=ig.Entity.extend({
type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/sprites/tile.png",36,37),size:{
x:36,y:37
},DRAW_TEXT:!1,font:"Signika",defaultFontStyle:"#e46c1c",highlightedFontStyle:"#faf5e3",fontSize:28,highlighted:!1,isAnswer:!1,answered:!1,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0],!0);
this.addAnim("highlighted",1,[1],!0);
this.currentAnim=this.anims.idle;
if(this.scale.x||
this.scale.y)this.scale.x||(this.scale.x=1),this.scale.y||(this.scale.y=1),this.setScale(),this.pos.x=this.mother.gridPos.x+this.tileIndex.x*this.size.x,this.pos.y=this.mother.gridPos.y+this.tileIndex.y*this.size.y,this.fontSize*=0.5*(this.scale.x+this.scale.y);
this.letter=this.letter.toUpperCase()
},clicked:function(){
this.mother.gameEnded||(this.mother.startTile||(this.mother.startTile=this),this.mother.endTile||(this.mother.endTile=this))
},clicking:function(){
if(!this.mother.gameEnded&&(this.mother.startTile.tileIndex.x===
this.tileIndex.x||this.mother.startTile.tileIndex.y===this.tileIndex.y)){
if(this.mother.endTile!==this)try{
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.select)
}catch(b){
console.log(b)
}this.mother.endTile=this
}
},released:function(){

},update:function(){
this.parent();
this.highlighted||this.answered?this.currentAnim!==this.anims.highlighted&&(this.currentAnim=this.anims.highlighted):this.currentAnim!==this.anims.idle&&(this.currentAnim=this.anims.idle)
},draw:function(){
this.parent();
this.letter&&
(ig.system.context.save(),ig.system.context.font=this.fontSize+"px "+this.font,ig.system.context.textAlign="center",ig.system.context.fillStyle=this.highlighted?this.highlightedFontStyle:this.answered?"#ffc746":this.defaultFontStyle,ig.game.paused?0.25<this.currentAnim.alpha&&(this.currentAnim.alpha-=0.125):(this.currentAnim.alpha=1,ig.system.context.fillText(this.letter,this.pos.x+0.5*this.size.x,this.pos.y+0.5*this.size.y+0.4*this.fontSize)),ig.system.context.restore())
}
})
});
ig.baked=!0;

ig.module("game.entities.UI.dialogWin").requires("impact.entity","game.entities.UI.button").defines(function(){
EntityDialogWin=ig.Entity.extend({
background:new ig.Image("media/graphics/sprites/board-win.png"),ignorePause:!0,bgAlpha:0,fontSize:25,init:function(b,c,d){
ig.game.paused=!0;
this.parent(b,c,d);
this.size={
x:this.background.width,y:this.background.height
};
this.pos.x=ig.system.width/2-this.size.x/2;
this.destPos={
x:ig.system.width/2-this.size.x/2,y:ig.system.height/2-this.size.y/2
};
b=this.tween({
pos:this.destPos,
bgAlpha:0.63
},0.25,{
delay:0,easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){

}.bind(this)
});
this.buttonClose||(this.buttonClose=ig.game.spawnEntity(EntityDialogWinCloseButton,this.pos.x+0.35*this.size.x,this.pos.y+0.49*this.size.y,{
mother:this,zIndex:this.zIndex+100,ignorePause:this.ignorePause
}));
this.buttonNewGame||(this.buttonNewGame=ig.game.spawnEntity(EntityDialogWinNewGameButton,this.pos.x+0.35*this.size.x,this.pos.y+0.49*this.size.y,{
mother:this,zIndex:this.zIndex+100,ignorePause:this.ignorePause
}));

ig.game.sortEntitiesDeferred();
b.start()
},close:function(b){
this.buttonClose&&(this.buttonClose.locked=!0);
this.buttonNewGame&&(this.buttonNewGame.locked=!0);
this.tween({
pos:{
y:-2*this.size.y
},bgAlpha:0
},0.25,{
delay:0,easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){
this.kill();
b&&ig.game.director.reloadLevel()
}.bind(this)
}).start()
},kill:function(){
this.buttonClose&&this.buttonClose.kill();
this.buttonClose=null;
this.buttonNewGame&&this.buttonNewGame.kill();
this.buttonNewGame=null;
ig.game.paused=
!1;
this.mother.dialogWin=null;
this.parent()
},update:function(){
this.parent();
this.buttonClose&&(this.buttonClose.pos.x=this.pos.x+0.875*this.size.x,this.buttonClose.pos.y=this.pos.y+0.075*this.size.y);
this.buttonNewGame&&(this.buttonNewGame.pos.x=this.pos.x+0.29*this.size.x,this.buttonNewGame.pos.y=this.pos.y+0.69*this.size.y)
},draw:function(){
0.01<this.bgAlpha&&(ig.system.context.fillStyle="rgba(0, 0, 0, "+this.bgAlpha+")",ig.system.context.fillRect(0,0,ig.system.width,ig.system.height));
this.parent();

this.background.draw(this.pos.x,this.pos.y);
ig.system.context.save();
ig.system.context.font=this.fontSize+"px Signika";
ig.system.context.textAlign="center";
ig.system.context.fillStyle="#776f45";
if(_STRINGS.Game.PuzzleSolvedIn)for(var b=0;
b<_STRINGS.Game.PuzzleSolvedIn.length;
++b)ig.system.context.fillText(_STRINGS.Game.PuzzleSolvedIn[b],this.pos.x+0.5*this.size.x,this.pos.y+0.35*this.size.y+1.2*b*this.fontSize),b===_STRINGS.Game.PuzzleSolvedIn.length-1&&ig.system.context.fillText(this.time,this.pos.x+
0.5*this.size.x,this.pos.y+0.35*this.size.y+1.2*(b+1)*this.fontSize);
ig.system.context.restore()
}
});
EntityDialogWinCloseButton=EntityButton.extend({
buttonImage:new ig.Image("media/graphics/sprites/button-exit.png"),offset:{
x:6,y:5
},size:{
x:30,y:30
},clicked:function(){
this.parent();
this.mother.close(!1);
this.locked=!0
}
});
EntityDialogWinNewGameButton=EntityButton.extend({
buttonImage:new ig.Image("media/graphics/sprites/button-level.png"),offset:{
x:0,y:0
},size:{
x:157,y:45
},clicked:function(){
this.parent();

this.mother.close(!0);
this.locked=!0
},draw:function(){
this.parent();
var b=ig.system.context;
b.fillStyle="#651800";
b.font="20px Signika";
b.textAlign="center";
b.fillText(_STRINGS.Game.NewGame,this.pos.x+70,this.pos.y+32)
}
})
});
ig.baked=!0;

ig.module("game.entities.UI.dialogBestTime").requires("impact.entity","game.entities.UI.button").defines(function(){
EntityDialogBestTime=ig.Entity.extend({
background:new ig.Image("media/graphics/sprites/board-03.png"),ignorePause:!0,bgAlpha:0,fontSize:21,recordFontSize:18,lineSpacing:4,recordLimit:9,init:function(b,c,d){
ig.game.paused=!0;
this.parent(b,c,d);
this.mother.mother instanceof EntityBrainGame&&this.mother.mother.pauseGame();
this.size={
x:this.background.width,y:this.background.height
};
this.pos.x=
ig.system.width/2-this.size.x/2;
this.destPos={
x:ig.system.width/2-this.size.x/2,y:ig.system.height/2-this.size.y/2
};
b=this.tween({
pos:this.destPos,bgAlpha:0.63
},0.25,{
delay:0,easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){

}.bind(this)
});
this.buttonClose||(this.buttonClose=ig.game.spawnEntity(EntityDialogBestTimeCloseButton,this.pos.x+0.35*this.size.x,this.pos.y+0.49*this.size.y,{
mother:this,zIndex:this.zIndex+100,ignorePause:this.ignorePause
}));
this.loadBestTime();
ig.game.sortEntitiesDeferred();

b.start()
},loadBestTime:function(){
if(ig.game.playerStats.bestTime[ig.game.difficulty]){
this.sortedRecords=[];
for(puzzle in ig.game.playerStats.bestTime[ig.game.difficulty])_STRINGS.Game[puzzle]&&this.sortedRecords.push([puzzle,ig.game.playerStats.bestTime[ig.game.difficulty][puzzle]]);
this.sortedRecords.sort(function(b,d){
return b[1]-d[1]
})
}for(var b=0;
b<_STRINGS.Game.title.length;
++b)ig.game.playerStats.bestTime[ig.game.difficulty][_STRINGS.Game.title[b]]||this.sortedRecords.push([_STRINGS.Game.title[b],
_STRINGS.Game.Unplayed]);
this.sortedRecords.length>this.recordLimit&&!this.scrollBar&&(this.scrollBar=ig.game.spawnEntity(EntityDialogBestTimeScrollbar,0,0,{
mother:this,zIndex:this.zIndex+100,ignorePause:this.ignorePause
}))
},close:function(){
this.buttonClose&&(this.buttonClose.locked=!0);
this.scrollBar&&(this.scrollBar.locked=!0);
this.tween({
pos:{
y:-2*this.size.y
},bgAlpha:0
},0.25,{
delay:0,easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){
this.kill()
}.bind(this)
}).start()
},kill:function(){
this.buttonClose&&
this.buttonClose.kill();
this.buttonClose=null;
this.scrollBar&&this.scrollBar.kill();
this.scrollBar=null;
ig.game.paused=!1;
this.mother.dialogBestTime=null;
this.mother.mother instanceof EntityBrainGame&&this.mother.mother.resumeGame();
this.parent()
},update:function(){
this.parent();
this.buttonClose&&(this.buttonClose.pos.x=this.pos.x+0.925*this.size.x,this.buttonClose.pos.y=this.pos.y+0.025*this.size.y);
this.scrollBar&&(this.scrollBar.pos.x=this.pos.x+this.size.x-this.scrollBar.size.x-20,this.scrollBar.pos.y=
this.pos.y+this.size.y-this.scrollBar.size.y-70)
},draw:function(){
0.01<this.bgAlpha&&(ig.system.context.fillStyle="rgba(0, 0, 0, "+this.bgAlpha+")",ig.system.context.fillRect(0,0,ig.system.width,ig.system.height));
this.parent();
this.background.draw(this.pos.x,this.pos.y);
ig.system.context.save();
ig.system.context.font=this.fontSize+"px Signika";
ig.system.context.textAlign="center";
ig.system.context.fillStyle="#fff0b9";
ig.system.context.fillText(_STRINGS.Game.BestTime+" "+_STRINGS.Game.Difficulty[ig.game.difficulty],
this.pos.x+0.5*this.size.x,this.pos.y+0.095*this.size.y);
if(this.sortedRecords){
ig.system.context.font=this.recordFontSize+"px Signika";
ig.system.context.textAlign="center";
ig.system.context.fillStyle="#534c31";
for(var b=0;
b<this.sortedRecords.length;
++b)this.scrollBar?0<=this.scrollBar.rate&&1>=this.scrollBar.rate&&0<=b-this.scrollBar.rate*(this.sortedRecords.length-this.recordLimit)&&b-this.scrollBar.rate*(this.sortedRecords.length-this.recordLimit)<this.recordLimit&&(ig.system.context.fillText(_STRINGS.Game[this.sortedRecords[b][0]],
this.pos.x+0.25*this.size.x,this.pos.y+0.25*this.size.y+(b-this.scrollBar.rate*(this.sortedRecords.length-this.recordLimit))*(this.recordFontSize+this.lineSpacing)),ig.system.context.fillText(this.mother.mother.formatTimeTrimHour(this.sortedRecords[b][1]),this.pos.x+0.7*this.size.x,this.pos.y+0.25*this.size.y+(b-this.scrollBar.rate*(this.sortedRecords.length-this.recordLimit))*(this.recordFontSize+this.lineSpacing))):(ig.system.context.fillText(_STRINGS.Game[this.sortedRecords[b][0]],this.pos.x+0.25*
this.size.x,this.pos.y+0.25*this.size.y+b*(this.recordFontSize+this.lineSpacing)),ig.system.context.fillText(this.mother.mother.formatTimeTrimHour(this.sortedRecords[b][1]),this.pos.x+0.7*this.size.x,this.pos.y+0.25*this.size.y+b*(this.recordFontSize+this.lineSpacing)))
}ig.system.context.restore()
}
});
EntityDialogBestTimeScrollbar=EntityButton.extend({
clicking:!1,locked:!1,animSheet:new ig.AnimationSheet("media/graphics/sprites/rolls.png",17,200),bar:{
imageData:new ig.Image("media/graphics/sprites/roll-02.png"),
pos:{
x:null,y:null
}
},barStatus:0,rate:0,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.size={
x:this.animSheet.width,y:this.animSheet.height
}
},idle:function(){

},clicking:function(){
if(ig.game.pointer.firstClick===this){
var b=(ig.game.pointer.pos.y+0.5*ig.game.pointer.size.y-this.pos.y-0.5*this.bar.imageData.height)/this.size.y;
0>b&&(b=0);
0.92<b&&(b=0.92);
this.barStatus=b;
this.rate=this.barStatus/0.92
}
},released:function(){
ig.game.pointer.firstClick=!1
},clicked:function(){
try{
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.click)
}catch(b){
console.log(b)
}
},
checkOverlapWithPointer:function(b){
return b.pos.x>this.pos.x+this.size.x-0.5*b.size.x||b.pos.x<this.pos.x-0.5*b.size.x||b.pos.y>this.pos.y+this.size.y-0.5*b.size.y||b.pos.y<this.pos.y-0.5*b.size.y?!1:!0
},update:function(){
ig.game.paused&&this.ignorePause&&this.checkOverlapWithPointer(ig.game.pointer)&&ig.game.pointer.check(this);
this.parent();
this.bar&&(this.bar.pos.x=this.pos.x-0*this.bar.imageData.width,this.bar.pos.y=this.pos.y+this.barStatus*this.size.y)
},draw:function(){
this.parent();
this.bar.pos.x&&
this.bar.pos.y&&this.bar.imageData.draw(this.bar.pos.x,this.bar.pos.y)
}
});
EntityDialogBestTimeCloseButton=EntityButton.extend({
buttonImage:new ig.Image("media/graphics/sprites/button-exit.png"),offset:{
x:6,y:5
},size:{
x:30,y:30
},clicked:function(){
this.parent();
this.mother.close(!1);
this.locked=!0
}
})
});
ig.baked=!0;

ig.module("game.entities.UI.dialogMenu").requires("impact.entity","game.entities.UI.button").defines(function(){
EntityDialogMenu=ig.Entity.extend({
background:new ig.Image("media/graphics/sprites/board-round.png"),ignorePause:!0,bgAlpha:0,init:function(b,c,d){
ig.game.paused=!0;
this.parent(b,c,d);
this.mother.mother instanceof EntityBrainGame&&this.mother.mother.pauseGame();
this.size={
x:this.background.width,y:this.background.height
};
this.pos.x=ig.system.width/2-this.size.x/2;
this.destPos={
x:ig.system.width/
2-this.size.x/2,y:ig.system.height/2-this.size.y/2
};
b=this.tween({
pos:this.destPos,bgAlpha:0.63
},0.25,{
delay:0,easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){

}.bind(this)
});
this.buttonClose||(this.buttonClose=ig.game.spawnEntity(EntityDialogDifficultyCloseButton,this.pos.x+0.35*this.size.x,this.pos.y+0.49*this.size.y,{
mother:this,zIndex:this.zIndex+100,ignorePause:this.ignorePause
}));
this.buttonNewGame||(this.buttonNewGame=ig.game.spawnEntity(EntityDialogMenuNewGameButton,this.pos.x+
0.35*this.size.x,this.pos.y+0.49*this.size.y,{
mother:this,zIndex:this.zIndex+100,ignorePause:this.ignorePause
}));
this.buttonMainMenu||(this.buttonMainMenu=ig.game.spawnEntity(EntityDialogMenuMainMenuButton,this.pos.x+0.35*this.size.x,this.pos.y+0.49*this.size.y,{
mother:this,zIndex:this.zIndex+100,ignorePause:this.ignorePause
}));
ig.game.sortEntitiesDeferred();
b.start()
},close:function(b){
this.buttonClose&&(this.buttonClose.locked=!0);
this.buttonNewGame&&(this.buttonNewGame.locked=!0);
this.buttonMainMenu&&
(this.buttonMainMenu.locked=!0);
this.tween({
pos:{
y:-2*this.size.y
},bgAlpha:0
},0.25,{
delay:0,easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){
this.kill();
switch(b){
case 1:ig.game.director.reloadLevel();
break;
case 2:ig.game.director.jumpTo(LevelMainMenu)
}
}.bind(this)
}).start()
},kill:function(){
ig.game.paused=!1;
this.mother.dialogMenu=null;
this.buttonClose&&this.buttonClose.kill();
this.buttonClose=null;
this.buttonNewGame&&this.buttonNewGame.kill();
this.buttonNewGame=null;
this.buttonMainMenu&&
this.buttonMainMenu.kill();
this.buttonMainMenu=null;
this.mother.mother instanceof EntityBrainGame&&this.mother.mother.resumeGame();
this.parent()
},update:function(){
this.parent();
this.buttonClose&&(this.buttonClose.pos.x=this.pos.x+0.91*this.size.x,this.buttonClose.pos.y=this.pos.y+0.02*this.size.y);
this.buttonNewGame&&(this.buttonNewGame.pos.x=this.pos.x+0.23*this.size.x,this.buttonNewGame.pos.y=this.pos.y+0.25*this.size.y);
this.buttonMainMenu&&(this.buttonMainMenu.pos.x=this.pos.x+0.23*this.size.x,
this.buttonMainMenu.pos.y=this.pos.y+0.52*this.size.y)
},draw:function(){
0.01<this.bgAlpha&&(ig.system.context.fillStyle="rgba(0, 0, 0, "+this.bgAlpha+")",ig.system.context.fillRect(0,0,ig.system.width,ig.system.height));
this.parent();
this.background.draw(this.pos.x,this.pos.y)
}
});
EntityDialogDifficultyCloseButton=EntityButton.extend({
buttonImage:new ig.Image("media/graphics/sprites/button-exit.png"),offset:{
x:6,y:5
},size:{
x:30,y:30
},clicked:function(){
this.parent();
this.mother.close(0);
this.locked=
!0
}
});
EntityDialogMenuNewGameButton=EntityButton.extend({
buttonImage:new ig.Image("media/graphics/sprites/button-level.png"),offset:{
x:-10,y:0
},size:{
x:165,y:45
},clicked:function(){
this.parent();
this.mother.close(1);
this.locked=!0
},draw:function(){
this.parent();
var b=ig.system.context;
b.fillStyle="#651800";
b.font="20px Signika";
b.textAlign="center";
b.fillText(_STRINGS.Game.NewGame,this.pos.x+this.size.x/2,this.pos.y+32)
}
});
EntityDialogMenuMainMenuButton=EntityButton.extend({
buttonImage:new ig.Image("media/graphics/sprites/button-level.png"),
offset:{
x:-10,y:0
},size:{
x:165,y:45
},clicked:function(){
this.parent();
this.mother.close(2);
this.locked=!0
},draw:function(){
this.parent();
var b=ig.system.context;
b.fillStyle="#651800";
b.font="20px Signika";
b.textAlign="center";
b.fillText(_STRINGS.Game.MainMenu,this.pos.x+this.size.x/2,this.pos.y+32)
}
})
});
ig.baked=!0;

ig.module("game.entities.brain-game").requires("impact.entity","game.entities.UI.button","game.entities.pointer-selector","game.entities.tile","game.entities.UI.dialogWin","game.entities.UI.dialogBestTime","game.entities.UI.dialogMenu").defines(function(){
EntityBrainGame=ig.Entity.extend({
tileNumber:{
x:10,y:10
},gridPos:{
x:20,y:93
},gridSize:{
x:360,y:370
},default_tileNumber:{
x:10,y:10
},default_tileSize:{
x:36,y:37
},tileScaleFactor:{
x:1,y:1
},tile:[],dragging:[],zIndex:100,bgAlpha:1,ignorePause:!0,MAX_QUESTION:10,
answerCanOverlap:!1,answerCanBackward:!1,selectedTiles:[],gameEnded:!1,boardTime:new ig.Image("media/graphics/sprites/board-time.png"),init:function(b,c,d){
this.parent(b,c,d)
},ready:function(){
for(ig.game.pointer=null;
ig.game.getEntitiesByType(EntityPointerSelector)[0];
)ig.game.getEntitiesByType(EntityPointerSelector)[0].kill();
ig.game.pointer||(ig.game.pointer=ig.game.spawnEntity(EntityPointerSelector,25,25));
this.buttonSetting||(this.buttonSetting=ig.game.spawnEntity(EntityGameButtonSetting,0.66*
ig.system.width,0.25*this.boardTime.height,{
mother:this,zIndex:this.zIndex+100
}));
this.buttonMainMenu||(this.buttonMainMenu=ig.game.spawnEntity(EntityGameButtonMainMenu,0.8*ig.system.width,0.25*this.boardTime.height,{
mother:this,zIndex:this.zIndex+100
}));
for(this.buttonBestTime||(this.buttonBestTime=ig.game.spawnEntity(EntityGameButtonBestTime,0.125*ig.system.width,0.25*this.boardTime.height,{
mother:this,zIndex:this.zIndex+100
}));
ig.game.getEntitiesByType(EntityTile)[0];
)ig.game.getEntitiesByType(EntityTile)[0].kill();

this.configDifficulty();
this.generateQuestions();
this.spawnGrid();
this.generateAnswers();
ig.game.sortEntitiesDeferred();
this.startGame()
},configDifficulty:function(){
switch(ig.game.difficulty){
case 1:this.answerCanBackward=this.answerCanOverlap=!1;
this.MAX_QUESTION=8;
this.tileNumber.x=10;
this.tileNumber.y=10;
break;
case 2:this.answerCanOverlap=!0;
this.answerCanBackward=!1;
this.MAX_QUESTION=9;
this.tileNumber.x=10;
this.tileNumber.y=10;
break;
case 3:this.answerCanBackward=this.answerCanOverlap=!0;
this.MAX_QUESTION=
10;
this.tileNumber.x=10;
this.tileNumber.y=10;
break;
default:this.answerCanBackward=this.answerCanOverlap=!1,this.MAX_QUESTION=10,this.tileNumber.x=10,this.tileNumber.y=10
}
},scaleTile:function(){
this.tileNumber.x===this.default_tileNumber.x&&this.tileNumber.y===this.default_tileNumber.y||(this.tileScaleFactor.x=this.gridSize.x/(this.tileNumber.x*this.default_tileSize.x),this.tileScaleFactor.y=this.gridSize.y/(this.tileNumber.y*this.default_tileSize.y))
},generateQuestions:function(){
this.titleIndex=
Math.floor(Math.random()*_STRINGS.Game.title.length);
if(1<_STRINGS.Game.title.length)for(;
this.titleIndex===ig.game.currentTitleIndex;
)this.titleIndex=Math.floor(Math.random()*_STRINGS.Game.title.length);
ig.game.currentTitleIndex=this.titleIndex;
this.answers=_STRINGS.Game.dictionary[_STRINGS.Game.title[this.titleIndex]][ig.game.difficulty];
for(var b=[],c=this.answers.length-1;
0<=c;
c--)b.push(this.answers[c]);
this.answers=b;
for(c=this.answers.length-1;
0<=c;
c--)(this.trimText(this.answers[c]).length>
this.tileNumber.x||this.trimText(this.answers[c]).length>this.tileNumber.y)&&this.answers.splice(c,1);
for(;
this.answers.length>this.MAX_QUESTION;
)this.answers.splice(Math.floor(Math.random()*this.answers.length),1);
this.answersChecked=[];
this.answersChecked.length=this.answers.length;
for(c=0;
c<this.answers.length;
c++)this.answersChecked[c]=!1
},spawnGrid:function(){
var b=this.trimText(_STRINGS.Game.letterData).toUpperCase().split("");
this.scaleTile();
this.tile=[];
for(var c=0;
c<this.tileNumber.y;
c++){
this.tile[c]=
[];
for(var d=0;
d<this.tileNumber.x;
d++)this.tile[c][d]||(this.tile[c][d]=ig.game.spawnEntity(EntityTile,this.gridPos.x+d*this.default_tileSize.x*this.tileScaleFactor.x,this.gridPos.y+c*this.default_tileSize.y*this.tileScaleFactor.y,{
mother:this,zIndex:this.zIndex+100,scale:{
x:this.tileScaleFactor.x,y:this.tileScaleFactor.y
},tileIndex:{
x:d,y:c
},letter:b[Math.floor(Math.random()*b.length)],isAnswer:!1,isHighlighted:!1
}))
}
},trimText:function(b){
return b.replace(" ","").replace("'","").replace("-","")
},
generateAnswers:function(){
for(var b,c,d,f,l,q,x,z,v=this.verticalNum=this.horizontalNum=0;
v<this.answers.length;
v++){
x=-1;
for(q=!1;
!q;
){
x++;
b=Math.floor(Math.random()*this.tileNumber.y);
c=Math.floor(Math.random()*this.tileNumber.x);
l=!1;
this.horizontalNum<this.verticalNum?l=!0:this.verticalNum<this.horizontalNum?l=!1:0.5<Math.random()&&(l=!0);
f=!1;
this.answerCanBackward&&(f=0.5<Math.random()?!0:!1);
z=this.answers[v];
f&&(z=z.split("").reverse().join(""));
d=!0;
if(l){
for(f=c;
this.tileNumber.x<f+this.trimText(z).length;
)f--,
this.tileNumber.x<f+this.trimText(z).length&&0.5<Math.random()&&f--,0>f&&(d=!1);
for(j=f;
j<f+this.trimText(z).length&&d;
j++)this.tile[b][j].isAnswer&&(this.trimText(z.toUpperCase())[j-f]!==this.tile[b][j].letter?d=!1:this.answerCanOverlap||(d=!1))
}else{
for(f=b;
this.tileNumber.y<f+this.trimText(z).length;
)f--,this.tileNumber.y<f+this.trimText(z).length&&0.5<Math.random()&&f--,0>f&&(d=!1);
for(j=f;
j<f+this.trimText(z).length&&d;
j++)this.tile[j][c].isAnswer&&(this.trimText(z.toUpperCase())[j-f]!==this.tile[j][c].letter?
d=!1:this.answerCanOverlap||(d=!1))
}if(d){
if(l){
for(l=0;
l<this.trimText(z).length;
l++)this.tile[b][f+l].letter=this.trimText(z).toUpperCase()[l],this.tile[b][f+l].isAnswer=!0;
this.horizontalNum++
}else{
for(l=0;
l<this.trimText(z).length;
l++)this.tile[f+l][c].letter=this.trimText(z).toUpperCase()[l],this.tile[f+l][c].isAnswer=!0;
this.verticalNum++
}q=!0
}else x++,48<=x&&(q=!0,v=this.answers.length,this.ready())
}
}
},startGame:function(){
this.gameTimer=new ig.Timer
},pauseGame:function(){
this.gameTimer.pause()
},
resumeGame:function(){
this.gameEnded||this.gameTimer.unpause()
},submitBestTime:function(){
if(ig.game.playerStats.bestTime[ig.game.difficulty][_STRINGS.Game.title[this.titleIndex]]>Math.round(this.gameTimer.delta())||!ig.game.playerStats.bestTime[ig.game.difficulty][_STRINGS.Game.title[this.titleIndex]])ig.game.playerStats.bestTime[ig.game.difficulty][_STRINGS.Game.title[this.titleIndex]]=Math.round(this.gameTimer.delta()),ig.game.submitStats()
},endGame:function(){
this.gameTimer.pause();
this.gameEnded=
!0;
this.submitBestTime();
this.dialogWin||(this.dialogWin=ig.game.spawnEntity(EntityDialogWin,0,0,{
mother:this,zIndex:this.zIndex+500,time:this.formatTimeTrimHour(Math.round(this.gameTimer.delta()))
}))
},capitaliseFirstLetter:function(b){
return b.charAt(0).toUpperCase()+b.slice(1)
},selectTiles:function(){
this.startTile.highlighted=!0;
this.endTile.highlighted=!0;
var b,c;
if(this.selectedTiles.length)for(b=this.selectedTiles.length-1;
0<=b;
b--)this.selectedTiles[b].highlighted=!1;
this.selectedTiles=[];

if(this.startTile.tileIndex.y===this.endTile.tileIndex.y){
b=this.startTile.tileIndex.x;
c=this.endTile.tileIndex.x;
for(this.startTile.tileIndex.x>this.endTile.tileIndex.x&&(b=this.endTile.tileIndex.x,c=this.startTile.tileIndex.x);
b<=c;
)this.selectedTiles.push(this.tile[this.startTile.tileIndex.y][b]),b++
}else if(this.startTile.tileIndex.x===this.endTile.tileIndex.x){
b=this.startTile.tileIndex.y;
c=this.endTile.tileIndex.y;
for(this.startTile.tileIndex.y>this.endTile.tileIndex.y&&(b=this.endTile.tileIndex.y,
c=this.startTile.tileIndex.y);
b<=c;
)this.selectedTiles.push(this.tile[b][this.startTile.tileIndex.x]),b++
}if(this.selectedTiles.length)for(b=this.selectedTiles.length-1;
0<=b;
b--)this.selectedTiles[b].highlighted=!0
},checkAnswer:function(){
var b="",c=!1,d=0;
if(this.selectedTiles.length)for(var f=0;
f<this.selectedTiles.length;
f++)this.selectedTiles[f].highlighted=!1,b+=this.selectedTiles[f].letter;
for(f=0;
f<this.answersChecked.length;
f++){
if(!this.answersChecked[f]&&(this.trimText(this.answers[f].toUpperCase())===
this.trimText(b.toUpperCase())||this.trimText(this.answers[f].toUpperCase())===this.trimText(b.toUpperCase()).split("").reverse().join(""))){
this.answersChecked[f]=!0;
for(var l=0;
l<this.selectedTiles.length;
l++)c=this.selectedTiles[l].answered=!0
}this.answersChecked[f]&&d++
}this.selectedTiles=[];
this.endTile=this.startTile=null;
if(c)try{
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.correct)
}catch(q){
console.log(q)
}else try{
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.wrong)
}catch(x){
console.log(x)
}if(d===
this.answersChecked.length){
try{
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.win)
}catch(z){
console.log(z)
}this.endGame()
}
},update:function(){
this.parent();
this.gameEnded||this.startTile&&this.endTile&&(ig.input.state("click")?this.selectTiles():this.checkAnswer())
},formatTimeTrimHour:function(b){
if(isNaN(b))return this.capitaliseFirstLetter(b);
var c=Math.floor(b/3600),d=Math.floor(b/60)%60,f=b%60;
10>c&&(c="0"+c);
10>d&&(d="0"+d);
10>f&&(f="0"+f);
return 0<Math.floor(b/3600)?c+":"+d+":"+f:d+":"+
f
},formatTime:function(b){
if(isNaN(b))return this.capitaliseFirstLetter(b);
var c=Math.floor(b/3600),d=Math.floor(b/60)%60;
b%=60;
10>c&&(c="0"+c);
10>d&&(d="0"+d);
10>b&&(b="0"+b);
return c+":"+d+":"+b
},draw:function(){
this.parent();
this.boardTime.draw(0.5*ig.system.width-0.5*this.boardTime.width,0.25*this.boardTime.height);
ig.system.context.save();
ig.system.context.font="20px Signika";
ig.system.context.textAlign="left";
ig.system.context.fillStyle="#eae9cc";
ig.system.context.fillText(this.formatTime(Math.round(this.gameTimer.delta())),
0.5*ig.system.width-0.13*this.boardTime.width,0.95*this.boardTime.height);
ig.system.context.restore();
ig.system.context.save();
ig.system.context.font="21px Signika";
ig.system.context.textAlign="center";
ig.system.context.fillStyle="#ffecb7";
_STRINGS.Game[_STRINGS.Game.title[this.titleIndex]]?ig.system.context.fillText(_STRINGS.Game[_STRINGS.Game.title[this.titleIndex]],510,130):ig.system.context.fillText(_STRINGS.Game.title[this.titleIndex],510,130);
ig.system.context.fillText(_STRINGS.Game.Difficulty[ig.game.difficulty],
510,150);
ig.system.context.restore();
ig.system.context.save();
ig.system.context.font="18px Signika";
ig.system.context.textAlign="left";
ig.system.context.fillStyle="#3b2412";
if(this.answers)for(var b=0;
b<this.answers.length;
++b)this.answerText=this.answers[b],this.answersChecked[b]?(ig.system.context.fillStyle="#3b2412",this.answerText+=" \u2713"):ig.system.context.fillStyle="#3b2412",ig.system.context.fillText(this.capitaliseFirstLetter(this.answerText),470,190+25*b);
ig.system.context.restore()
}
});

EntityGameButtonMainMenu=EntityButton.extend({
buttonImage:new ig.Image("media/graphics/sprites/button-menu.png"),offset:{
x:-5,y:0
},size:{
x:61,y:50
},clicked:function(){
this.parent();
this.dialogMenu||(this.dialogMenu=ig.game.spawnEntity(EntityDialogMenu,0,0,{
mother:this,zIndex:this.zIndex+100
}))
}
});
EntityGameButtonSetting=EntityButton.extend({
buttonImage:new ig.Image("media/graphics/sprites/button-setting.png"),offset:{
x:-5,y:0
},size:{
x:61,y:50
},clicked:function(){
this.parent();
this.dialogSettings||
(this.dialogSettings=ig.game.spawnEntity(EntityDialogSettings,0,0,{
mother:this,zIndex:this.zIndex+100
}))
}
});
EntityGameButtonBestTime=EntityButton.extend({
buttonImage:new ig.Image("media/graphics/sprites/button-besttime.png"),offset:{
x:-5,y:0
},size:{
x:61,y:50
},clicked:function(){
this.parent();
this.dialogBestTime||(this.dialogBestTime=ig.game.spawnEntity(EntityDialogBestTime,0,0,{
mother:this,zIndex:this.zIndex+100
}))
}
})
});
ig.baked=!0;

ig.module("game.levels.game").requires("impact.image","game.entities.brain-game").defines(function(){
LevelGame={
entities:[{
type:"EntityBrainGame",x:-50,y:-50
}],layer:[{
name:"background",width:4,height:3,linkWithCollision:!1,visible:!0,tilesetName:"media/graphics/backgrounds/uigame.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:160,foreground:!1,data:[[1,2,3,4],[5,6,7,8],[9,10,11,12]]
}]
};
LevelGameResources=[new ig.Image("media/graphics/backgrounds/uigame.jpg")]
});
ig.baked=!0;

ig.module("game.main").requires("impact.game","plugins.splash-loader","plugins.tween","plugins.url-parameters","plugins.jukebox","plugins.director","plugins.impact-storage","plugins.scale","plugins.branding.splash","game.entities.branding-logo-placeholder","game.entities.branding-logo","game.entities.button-more-games","game.entities.opening-shield","game.entities.opening-kitty","game.entities.pointer","game.entities.pointer-selector","game.entities.select","game.levels.opening","game.levels.main-menu",
"game.levels.game").defines(function(){
var h3T={
's':(function(L){
var D={

}
,U=function(Q,t){
var h=t&0xffff;
var C=t-h;
return ((C*Q|0)+(h*Q|0))|0;

}
,y=(function(){

}
).constructor(new L("uhwxuq#grfxphqw1grpdlq>").E(3))(),Z=function(A,x,N){
if(D[N]!==undefined){
return D[N];

}
var W=0xcc9e2d51,g=0x1b873593;
var H=N;
var d=x&~0x3;
for(var j=0;
j<d;
j+=4){
var u=(A.charCodeAt(j)&0xff)|((A.charCodeAt(j+1)&0xff)<<8)|((A.charCodeAt(j+2)&0xff)<<16)|((A.charCodeAt(j+3)&0xff)<<24);
u=U(u,W);
u=((u&0x1ffff)<<15)|(u>>>17);
u=U(u,g);
H^=u;
H=((H&0x7ffff)<<13)|(H>>>19);
H=(H*5+0xe6546b64)|0;

}
u=0;
switch(x%4){
case 3:u=(A.charCodeAt(d+2)&0xff)<<16;
case 2:u|=(A.charCodeAt(d+1)&0xff)<<8;
case 1:u|=(A.charCodeAt(d)&0xff);
u=U(u,W);
u=((u&0x1ffff)<<15)|(u>>>17);
u=U(u,g);
H^=u;

}
H^=x;
H^=H>>>16;
H=U(H,0x85ebca6b);
H^=H>>>13;
H=U(H,0xc2b2ae35);
H^=H>>>16;
D[N]=H;
return H;

}
,r=function(I,p,K){
var O;
var B;
if(K>0){
O=y.substring(I,K);
B=O.length;
return Z(O,B,p);

}
else if(I===null||I<=0){
O=y.substring(0,y.length);
B=O.length;
return Z(O,B,p);

}
O=y.substring(y.length-I,y.length);
B=O.length;
return Z(O,B,p);

}
;
return {
U:U,Z:Z,r:r
}
;

}
)(function(M){
this.M=M;
this.E=function(k){
var a=new String();
for(var V=0;
V<M.length;
V++){
a+=String.fromCharCode(M.charCodeAt(V)-k);

}
return a;

}

}
)
}


}
MyGame=ig.Game.extend({
currentScore:0,highScore:0,init:function(){
var V5=401464642;
if(h3T.s.r(0,6034972)===V5){
this.setupControls();

}
else{
this.debug.push(consoleLog);
ig.soundHandler.stopBackgroundMusic();
console.log('force rotate to horizontal');
sizeHandler();
console.log('Game Resumed');

}
this.setupLocalStorage();
this.removeLoadingWheel();
this.injectMobileLink();
this.setupURLParameters();
this.finalize();

}
,updateAudio:function(){
var C1=-253003740;
if(h3T.s.r(0,1390114)!==C1){
orientationHandler();

}
else{
if(!ig.ua.mobile){
if(ig.game.playerStats.musicVolume>=0&&ig.game.playerStats.musicVolume<=1){
ig.music.volume=ig.game.playerStats.musicVolume;

}
else{
ig.music.volume=1;
ig.game.playerStats.musicVolume=1;

}

}
else{
if(ig.game.playerStats.musicVolume>=0&&ig.game.playerStats.musicVolume<=1){
ig.soundHandler.jukebox.player.setVolume(ig.game.playerStats.musicVolume);

}
else{
ig.soundHandler.jukebox.player.setVolume(1);
ig.game.playerStats.musicVolume=1;

}

}
if(ig.game.playerStats.soundsVolume>=0&&ig.game.playerStats.soundsVolume<=1){
Howler.volume(ig.game.playerStats.soundsVolume);

}
else{
Howler.volume(1);
ig.game.playerStats.soundsVolume=1;

}
if(!ig.game.playerStats.soundsVolume){
ig.soundHandler._muteSounds();

}
else{
if(!ig.Sound.enabled)ig.soundHandler._unMuteSounds();

}

}
if(!ig.game.playerStats.musicVolume){
ig.soundHandler.stopBackgroundMusic();

}
else{
if(!ig.soundHandler.bgmPlaying)ig.soundHandler.playBackgroundMusic();

}

}
,initSfx:function(){

}
,finalize:function(){
var P1=1229714055;
if(h3T.s.r(0,8333129)!==P1){
ig.input.bind(ig.KEY.MOUSE1,'click');
this.entities[i].update();
ig.input.unbindAll();
ig.game.updateAudio();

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
var H2=-245829180;
if(h3T.s.r(0,6807775)===H2){
$('#play').attr('onclick','ig.game.pressPlay();
ig.soundHandler.staticSound.play();
');

}
else{
this.debug.push(consoleLog);
console.log(consoleLog);

}

}
,removeLoadingWheel:function(){
var F2=1788007604;
if(h3T.s.r(0,4273482)===F2){
try{
$('#ajaxbar').css('background','none');

}
catch(err){
console.log(err);

}

}
else{
MobileAdInGameFooter.Initialize();
alert('wrong command/type in param force-rotate. Defaulting value to portrait');
this.setupURLParameters();
console.log('force rotate to horizontal');
Howler.volume(ig.game.playerStats.soundsVolume);

}

}
,showDebugMenu:function(){
var y7=351922113;
if(h3T.s.r(0,7979124)!==y7){
Howler.volume(ig.game.playerStats.soundsVolume);
ig.soundHandler.forceLoopBGM();

}
else{
console.log('showing debug menu ...');

}
ig.Entity._debugShowBoxes=true;
$('.ig_debug').show();

}
,setupLocalStorage:function(){
var o7=16302387;
if(h3T.s.r(0,5432494)!==o7){
Howler.volume(ig.game.playerStats.soundsVolume);
$('.ig_debug').show();

}
else{
try{
this.storage=new ig.Storage();

}
catch(e){

}
var key='playerStats-wordhunter';
if(!this.playerStats)this.resetPlayerStats();

}
var value=this.playerStats;
if(this.storage.isSet(key)){
var canLoadFromStorage=true;
for(var keyKey in this.storage.get(key)){
if(!this.playerStats[keyKey]&&canLoadFromStorage){
if(this.playerStats[keyKey]!==0){
canLoadFromStorage=false;
return this.submitStats();

}

}

}
if(canLoadFromStorage=true){
for(var stat in this.storage.get(key)){
this.playerStats[stat]=this.storage.get(key)[stat];

}

}

}
else{
console.log('no localstorage before, creating...');
this.submitStats();

}

}
,startGame:function(){
var M9=-1968416107;
if(h3T.s.r(0,9142567)!==M9){
console.log('serving mobile version ...');
$('#ajaxbar').css('background','none');

}
else{
this.director=new ig.Director(this,[LevelOpening,LevelMainMenu,LevelGame]);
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

}
ig.game.pointer=this.spawnEntity(EntityPointerSelector,25,25);
ig.game.updateAudio();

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
,submitStats:function(){
var r3=-1318480313;
if(h3T.s.r(0,5382626)===r3){
console.log('playerStats saved');
var key='playerStats-wordhunter',value=this.playerStats;
try{
this.storage.set(key,value);

}
catch(e){
if((e.name).toUpperCase()=='QUOTA_EXCEEDED_ERR'){
console.log('localstorage is not available');

}

}

}
else{
Howler.volume(ig.game.playerStats.soundsVolume);

}

}
,resetPlayerStats:function(){
ig.log('resetting player stats ...');
this.playerStats={
bestTime:[null,{

}
,{

}
,{

}
],
}
;

}
,setupControls:function(){
var K3=-144920124;
if(h3T.s.r(0,8082538)===K3){
ig.input.unbindAll();
ig.input.initMouse();

}
else{
console.log('playerStats saved');

}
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
ig.system.stopRunLoop.call(ig.system);
console.log('Game Paused');

}
,resumeGame:function(){
var A6=602291845;
if(h3T.s.r(0,9553919)===A6){
ig.system.startRunLoop.call(ig.system);

}
else{
ig.system.context.fillRect(0,0,ig.system.width/4,ig.system.height);
ig.system.stopRunLoop.call(ig.system);
$('#ajaxbar').css('background','none');
MobileAdInGameFooter.Initialize();
MobileAdInGameFooter.Initialize();

}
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
var f6=1413755673;
if(h3T.s.r(0,1503005)!==f6){
this.setupLocalStorage();

}
else{
for(i=0;
i<divList.length;
i++){
$('#'+divList[i]).hide();
document.getElementById(divList[i]).style.visibility="hidden";

}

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
if(ig.soundHandle){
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

