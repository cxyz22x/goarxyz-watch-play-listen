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
},bgColour:"#e87c1e",Splash:{
Loading:"LOADING",LogoLine1:"",LogoLine2:"",LogoLine3:"none"
},letters:["qwertyuiop","asdfghjkl<","^zxcvbnm'_"],bigSpaceKey:!1,missingQuestionText:"Fill in the blank",
feedback:{
capital:"First letter is capitalized in Spanish",wrong:"You used the wrong word",Solution:"Correct solution:",Better:"Better solution:",Correct:"You are correct!"
},feedbackKeys:[["tiene","'\u00e9l' and 'ella' use 'tiene' for has"],["tienes","'t\u00fa' uses 'tienes' for have"],["comes","'t\u00fa' uses 'comes'"],["come","Singular form except for 't\u00fa' uses 'come'"],["la","Use 'la' for feminine words"],["el","Use 'el' for masculine words"],["rico","Use 'rico' for masculine words"],["rica",
"Use 'rico' for feminine words"],["una","Use 'una' for feminine words"],["un","Use 'un' for masculine words"]],soundReplacementKeys:[["'"," "],["\u00f1","n"],["\u00e9","e"],["\u00ed","i"],["\u00fa","u"]],specialKeys:[["n","n\u00f1"],["e","e\u00e9"],["i","i\u00ed"],["u","u\u00fa"]],Game:{
SelectPlayer:"Select Player",Win:"You win!",Lose:"You lose!",Score:"Score",Time:"Time",Continue:"CONTINUE",Submit:"SUBMIT",OK:"OK",daily:"DAILY",goal:"GOAL",combo:" in a row",perfectReached:"Daily perfect score reached!",
progress:"Keep up the great work!",unlockPerfectReached:"Next topic unlocked!",unlockProgress:"Get 2 or less incorrect answers to unlock next topic!",complete:"Lesson complete!",awesome:"Awesome!",perfect:"Perfect",aww:"Aww..",daysToGo:" days to go!",great:"Great job!",start:"Start",Yes:"Yes",No:"No",more:"More Apps",failed:"Lesson failed!",better:"Let's try again later!",grade:["A","B","C","D","E"],quit:"Are you sure you want to leave?",resume:"Continue lesson?",hold:"Hold the buttons with the * sign for special characters"
},
Topics:{
of:"Lesson * of 3",lesson0:["yo soy, vos sos, rojo, rico, rica, un hombre","un ni\u00f1o, una mujer, una ni\u00f1a"],lesson1:["\u00e9l, ella, es, calma, el gato","el hombre, el ni\u00f1o, la mujer, la ni\u00f1a"],lesson2:["\u00e9l tiene, ella tiene, t\u00fa tienes, yo tengo, y,","negro, rojo, un pastel, un bol\u00edgrafo, un pan"]
},Days:"SUN MON TUE WED THU FRI SAT".split(" "),slotSkipCombo:[["el","un"],["la","una"]],pictureQuestionsText:'Which of the following is "#"?',pictureQuestions:{
lesson0:[{
spanish:"Una ni\u00f1a",
en:"A girl",pic:"girl"
},{
spanish:"Un ni\u00f1o",en:"A boy",pic:"boy"
},{
spanish:"Una mujer",en:"A woman",pic:"woman"
},{
spanish:"Un hombre",en:"A man",pic:"man"
},{
spanish:"Un gato",en:"A cat",pic:"cat"
}],lesson1:[{
spanish:"El ni\u00f1o",en:"The boy",pic:"boy"
},{
spanish:"La ni\u00f1a",en:"The girl",pic:"girl"
},{
spanish:"La mujer",en:"The woman",pic:"woman"
},{
spanish:"El hombre",en:"The man",pic:"man"
},{
spanish:"El gato",en:"The cat",pic:"cat"
}],lesson2:[{
spanish:"Una manzana",en:"An apple",pic:"apple"
},
{
spanish:"Un pastel",en:"A cake",pic:"cake"
},{
spanish:"Un bol\u00edgrafo",en:"A pen",pic:"pen"
},{
spanish:"Un pan",en:"A bread",pic:"bread"
}]
},pictureAllVault:[{
spanish:"Un gato",en:"A cat",pic:"cat"
},{
spanish:"Una manzana",en:"An apple",pic:"apple"
},{
spanish:"Un beb\u00e9",en:"A baby",pic:"baby"
},{
spanish:"Una bola",en:"A ball",pic:"ball"
},{
spanish:"Un libro",en:"A book",pic:"book"
},{
spanish:"Un pan",en:"A bread",pic:"bread"
},{
spanish:"Un pastel",en:"A cake",pic:"cake"
},{
spanish:"Un coche",en:"A car",
pic:"car"
},{
spanish:"Un bol\u00edgrafo",en:"A pen",pic:"pen"
},{
spanish:"Una mesa",en:"A table",pic:"table"
},{
spanish:"Una casa",en:"A house",pic:"house"
},{
spanish:"Un bizcocho",en:"A biscuit",pic:"cookie"
},{
spanish:"Una vaca",en:"A cow",pic:"cow"
},{
spanish:"Una taza",en:"A cup",pic:"cup"
},{
spanish:"Un perro",en:"A dog",pic:"dog"
},{
spanish:"Una ni\u00f1a",en:"A girl",pic:"girl"
},{
spanish:"Un ni\u00f1o",en:"A boy",pic:"boy"
},{
spanish:"Una mujer",en:"A woman",pic:"woman"
},{
spanish:"Un hombre",en:"A man",
pic:"man"
},{
spanish:"La ni\u00f1a",en:"The girl",pic:"girl"
},{
spanish:"El ni\u00f1o",en:"The boy",pic:"boy"
},{
spanish:"El gato",en:"The cat",pic:"cat"
},{
spanish:"El hombre",en:"The man",pic:"man"
},{
spanish:"El agua",en:"The water",pic:"water"
},{
spanish:"La mujer",en:"The woman",pic:"woman"
}],pairQuestionsText:"Tap the words that mean the same",wordQuestions:{
lesson0:[{
spanish:"ni\u00f1a",en:"girl"
},{
spanish:"ni\u00f1o",en:"boy"
},{
spanish:"mujer",en:"woman"
},{
spanish:"hombre",en:"man"
},{
spanish:"una",
en:"a"
},{
spanish:"un",en:"a"
},{
spanish:"t\u00fa",en:"you"
},{
spanish:"eres",en:"are"
},{
spanish:"yo",en:"I"
},{
spanish:"rico",en:"rich"
},{
spanish:"soy",en:"am"
}],lesson1:[{
spanish:"el",en:"the"
},{
spanish:"la",en:"the"
},{
spanish:"como",en:"eat"
},{
spanish:"comes",en:"eat"
},{
spanish:"calma",en:"calm"
},{
spanish:"\u00e9l",en:"he"
},{
spanish:"ella",en:"she"
},{
spanish:"es",en:"is"
}],lesson2:[{
spanish:"negro",en:"black"
},{
spanish:"rojo",en:"red"
},{
spanish:"y",en:"and"
},{
spanish:"tiene",en:"has"
},{
spanish:"tienes",
en:"have"
},{
spanish:"tengo",en:"have"
},{
spanish:"pastel",en:"cake"
},{
spanish:"manzana",en:"apple"
},{
spanish:"bol\u00edgrafo",en:"pen"
}]
},slotChoice:[{
spanish:"t\u00fa",en:"you"
},{
spanish:"es",en:"is"
},{
spanish:"eres",en:"are"
},{
spanish:"y",en:"and"
},{
spanish:"tengo",en:"have"
},{
spanish:"tiene",en:"has"
},{
spanish:"un",en:"a"
},{
spanish:"una",en:"a"
},{
spanish:"ella",en:"she"
},{
spanish:"\u00e9l",en:"he"
},{
spanish:"yo",en:"I"
},{
spanish:"soy",en:"am"
}],sentenceQuestionsText:"Translate the following sentence",
sentenceQuestions:{
lesson0:{
easy:[{
spanish:"Un hombre",en:"A man",slotText:["Un"]
},{
spanish:"Una mujer",en:"A woman",slotText:["Una"]
},{
spanish:"Un gato",en:"A cat",slotText:["Un"]
},{
spanish:"Una ni\u00f1a rica",en:"A rich girl",slotText:["Una"]
},{
spanish:"Un ni\u00f1o rico",en:"A rich boy",slotText:["Un"]
}],medium:[{
spanish:"Yo soy un hombre",en:"I am a man",slotText:["Yo","soy","un"]
},{
spanish:"T\u00fa eres una ni\u00f1a",en:"You are a girl",slotText:["T\u00fa","eres","una"]
},{
spanish:"Yo soy un ni\u00f1o",
en:"I am a boy",slotText:["Yo","soy"]
}],hard:[{
spanish:"T\u00fa eres una mujer rica",en:"You are a rich woman",slotText:["T\u00fa","eres","una"]
},{
spanish:"T\u00fa eres una ni\u00f1a",en:"You are a girl",slotText:["T\u00fa","eres","una"]
},{
spanish:"T\u00fa eres un ni\u00f1o rico",en:"You are a rich boy",slotText:["T\u00fa","eres","un"]
}]
},lesson1:{
easy:[{
spanish:"La ni\u00f1a come",en:"The girl eats",slotText:["La","come"]
},{
spanish:"T\u00fa comes",en:"You eat",slotText:["comes"]
},{
spanish:"Yo como",
en:"I eat",slotText:["como"]
},{
spanish:"Ella come",en:"She eats",slotText:["come"]
},{
spanish:"El hombre come",en:"The man eats",slotText:["come"]
},{
spanish:"El ni\u00f1o calma",en:"The calm boy",slotText:["El"]
},{
spanish:"La mujer rica",en:"The rich woman",slotText:["La"]
}],medium:[{
spanish:"Ella es rica",en:"She is rich",slotText:["es"]
},{
spanish:"Yo soy una mujer calma",en:"I am a calm woman",slotText:["Yo","soy","una"]
},{
spanish:"El hombre es calma",en:"The man is calm",slotText:["es"]
},{
spanish:"La ni\u00f1a es calma",
en:"The girl is calm",slotText:["La","ni\u00f1a","es"]
}],hard:[{
spanish:"\u00c9l es un hombre rico",en:"He is a rich man",slotText:["un","es"]
}]
},lesson2:{
easy:[{
spanish:"El gato negro",en:"The black cat",slotText:["El"]
},{
spanish:"Un ni\u00f1o y una ni\u00f1a",en:"A boy and a girl",slotText:["Un","y","una"]
},{
spanish:"Una manzana roja",en:"A red apple",slotText:["Una"]
},{
spanish:"\u00c9l tiene una manzana",en:"He has an apple",slotText:["tiene","una"]
},{
spanish:"Ella tiene un gato",en:"She has a cat",
slotText:["tiene","un"]
},{
spanish:"T\u00fa comes un pan",en:"You eat a bread",slotText:["comes","un"]
}],medium:[{
spanish:"La ni\u00f1a come un pastel",en:"The girl eats a cake",slotText:["come","un"]
},{
spanish:"Una manzana roja y un gato negro",en:"A red apple and a black cat",slotText:["Una","y","un"]
},{
spanish:"T\u00fa tienes una manzana",en:"You have an apple",slotText:["T\u00fa","tienes","una"]
},{
spanish:"Yo tengo un bol\u00edgrafo",en:"I have a pen",slotText:["Yo","un"]
}],hard:[{
spanish:"T\u00fa tienes un bol\u00edgrafo rojo",
en:"You have a red pen",slotText:["T\u00fa","tienes","un"]
},{
spanish:"Yo tengo un gato negro",en:"I have a black cat",slotText:["tengo","un"]
},{
spanish:"Yo tengo un gato y ella tiene una manzana",en:"I have a cat and she has an apple",slotText:["un","y","tiene","una"]
}]
}
},wordAllVault:[{
spanish:"la",en:"the"
},{
spanish:"el",en:"the"
},{
spanish:"t\u00fa",en:"you"
},{
spanish:"eres",en:"are"
},{
spanish:"yo",en:"I"
},{
spanish:"soy",en:"am"
},{
spanish:"hombre",en:"man"
},{
spanish:"mujer",en:"woman"
},{
spanish:"ni\u00f1o",
en:"boy"
},{
spanish:"ni\u00f1a",en:"girl"
},{
spanish:"gato",en:"cat"
},{
spanish:"un",en:"a"
},{
spanish:"una",en:"a"
},{
spanish:"manzana",en:"apple"
},{
spanish:"pan",en:"bread"
},{
spanish:"pastel",en:"cake"
},{
spanish:"bol\u00edgrafo",en:"pen"
},{
spanish:"rico",en:"rich"
},{
spanish:"rica",en:"rich"
},{
spanish:"calma",en:"calm"
},{
spanish:"\u00e9l",en:"he"
},{
spanish:"ella",en:"she"
},{
spanish:"es",en:"is"
},{
spanish:"tiene",en:"has"
},{
spanish:"tienes",en:"have"
},{
spanish:"tengo",en:"have"
},{
spanish:"y",en:"and"
},
{
spanish:"como",en:"eat"
},{
spanish:"comes",en:"eat"
},{
spanish:"come",en:"eats"
},{
spanish:"rojo",en:"red"
},{
spanish:"roja",en:"red"
},{
spanish:"negro",en:"black"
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
function d(b,C,d){
if(d===c&&1===b.nodeType)if(d="data-"+C.replace(qc,"-$1").toLowerCase(),d=b.getAttribute(d),"string"==typeof d){
try{
d="true"===d?!0:"false"===d?!1:"null"===d?null:+d+""===d?+d:rc.test(d)?g.parseJSON(d):d
}catch(j){

}g.data(b,C,d)
}else d=c;
return d
}function e(b){
for(var c in b)if(!("data"===c&&g.isEmptyObject(b[c]))&&"toJSON"!==c)return!1;
return!0
}function f(){
return!1
}function l(){
return!0
}function p(b){
return!b||!b.parentNode||11===b.parentNode.nodeType
}function n(b,
c){
do b=b[c];
while(b&&1!==b.nodeType);
return b
}function j(b,c,d){
c=c||0;
if(g.isFunction(c))return g.grep(b,function(b,x){
return!!c.call(b,x,b)===d
});
if(c.nodeType)return g.grep(b,function(b){
return b===c===d
});
if("string"==typeof c){
var j=g.grep(b,function(b){
return 1===b.nodeType
});
if(tc.test(c))return g.filter(c,j,!d);
c=g.filter(c,j)
}return g.grep(b,function(b){
return 0<=g.inArray(b,c)===d
})
}function m(b){
var c=sb.split("|");
b=b.createDocumentFragment();
if(b.createElement)for(;
c.length;
)b.createElement(c.pop());

return b
}function q(b,c){
if(1===c.nodeType&&g.hasData(b)){
var d,j,e;
j=g._data(b);
var f=g._data(c,j),z=j.events;
if(z)for(d in delete f.handle,f.events={

},z){
j=0;
for(e=z[d].length;
j<e;
j++)g.event.add(c,d,z[d][j])
}f.data&&(f.data=g.extend({

},f.data))
}
}function r(b,c){
var d;
1===c.nodeType&&(c.clearAttributes&&c.clearAttributes(),c.mergeAttributes&&c.mergeAttributes(b),d=c.nodeName.toLowerCase(),"object"===d?(c.parentNode&&(c.outerHTML=b.outerHTML),g.support.html5Clone&&b.innerHTML&&!g.trim(c.innerHTML)&&
(c.innerHTML=b.innerHTML)):"input"===d&&tb.test(b.type)?(c.defaultChecked=c.checked=b.checked,c.value!==b.value&&(c.value=b.value)):"option"===d?c.selected=b.defaultSelected:"input"===d||"textarea"===d?c.defaultValue=b.defaultValue:"script"===d&&c.text!==b.text&&(c.text=b.text),c.removeAttribute(g.expando))
}function s(b){
return"undefined"!=typeof b.getElementsByTagName?b.getElementsByTagName("*"):"undefined"!=typeof b.querySelectorAll?b.querySelectorAll("*"):[]
}function t(b){
tb.test(b.type)&&(b.defaultChecked=
b.checked)
}function u(b,c){
if(c in b)return c;
for(var d=c.charAt(0).toUpperCase()+c.slice(1),g=c,j=ub.length;
j--;
)if(c=ub[j]+d,c in b)return c;
return g
}function A(b,c){
return b=c||b,"none"===g.css(b,"display")||!g.contains(b.ownerDocument,b)
}function B(b,c){
for(var d,j,e=[],f=0,z=b.length;
f<z;
f++)d=b[f],d.style&&(e[f]=g._data(d,"olddisplay"),c?(!e[f]&&"none"===d.style.display&&(d.style.display=""),""===d.style.display&&A(d)&&(e[f]=g._data(d,"olddisplay",ca(d.nodeName)))):(j=N(d,"display"),!e[f]&&
"none"!==j&&g._data(d,"olddisplay",j)));
for(f=0;
f<z;
f++)if(d=b[f],d.style&&(!c||"none"===d.style.display||""===d.style.display))d.style.display=c?e[f]||"":"none";
return b
}function D(b,c,d){
return(b=uc.exec(c))?Math.max(0,b[1]-(d||0))+(b[2]||"px"):c
}function v(b,c,d,j){
c=d===(j?"border":"content")?4:"width"===c?1:0;
for(var e=0;
4>c;
c+=2)"margin"===d&&(e+=g.css(b,d+da[c],!0)),j?("content"===d&&(e-=parseFloat(N(b,"padding"+da[c]))||0),"margin"!==d&&(e-=parseFloat(N(b,"border"+da[c]+"Width"))||0)):(e+=
parseFloat(N(b,"padding"+da[c]))||0,"padding"!==d&&(e+=parseFloat(N(b,"border"+da[c]+"Width"))||0));
return e
}function X(b,c,d){
var j="width"===c?b.offsetWidth:b.offsetHeight,e=!0,f=g.support.boxSizing&&"border-box"===g.css(b,"boxSizing");
if(0>=j||null==j){
j=N(b,c);
if(0>j||null==j)j=b.style[c];
if(va.test(j))return j;
e=f&&(g.support.boxSizingReliable||j===b.style[c]);
j=parseFloat(j)||0
}return j+v(b,c,d||(f?"border":"content"),e)+"px"
}function ca(b){
if(Ua[b])return Ua[b];
var c=g("<"+b+">").appendTo(y.body),
d=c.css("display");
c.remove();
if("none"===d||""===d){
ka=y.body.appendChild(ka||g.extend(y.createElement("iframe"),{
frameBorder:0,width:0,height:0
}));
if(!la||!ka.createElement)la=(ka.contentWindow||ka.contentDocument).document,la.write("<!doctype html><html><body>"),la.close();
c=la.body.appendChild(la.createElement(b));
d=N(c,"display");
y.body.removeChild(ka)
}return Ua[b]=d,d
}function G(b,c,d,j){
var e;
if(g.isArray(c))g.each(c,function(c,C){
d||vc.test(b)?j(b,C):G(b+"["+("object"==typeof C?c:"")+"]",
C,d,j)
});
else if(!d&&"object"===g.type(c))for(e in c)G(b+"["+e+"]",c[e],d,j);
else j(b,c)
}function vb(b){
return function(c,d){
"string"!=typeof c&&(d=c,c="*");
var j,e,f=c.toLowerCase().split(ea),z=0,m=f.length;
if(g.isFunction(d))for(;
z<m;
z++)j=f[z],(e=/^\+/.test(j))&&(j=j.substr(1)||"*"),j=b[j]=b[j]||[],j[e?"unshift":"push"](d)
}
}function wa(b,d,K,j,g,e){
g=g||d.dataTypes[0];
e=e||{

};
e[g]=!0;
var f;
g=b[g];
for(var m=0,l=g?g.length:0,q=b===Va;
m<l&&(q||!f);
m++)f=g[m](d,K,j),"string"==typeof f&&(!q||e[f]?f=
c:(d.dataTypes.unshift(f),f=wa(b,d,K,j,f,e)));
return(q||!f)&&!e["*"]&&(f=wa(b,d,K,j,"*",e)),f
}function wb(b,d){
var K,j,e=g.ajaxSettings.flatOptions||{

};
for(K in d)d[K]!==c&&((e[K]?b:j||(j={

}))[K]=d[K]);
j&&g.extend(!0,b,j)
}function xb(){
try{
return new b.XMLHttpRequest
}catch(c){

}
}function yb(){
return setTimeout(function(){
xa=c
},0),xa=g.now()
}function zb(b,c,d){
var j,e=0,f=ya.length,z=g.Deferred().always(function(){
delete m.elem
}),m=function(){
for(var c=xa||yb(),c=Math.max(0,l.startTime+l.duration-c),
d=1-(c/l.duration||0),C=0,K=l.tweens.length;
C<K;
C++)l.tweens[C].run(d);
return z.notifyWith(b,[l,d,c]),1>d&&K?c:(z.resolveWith(b,[l]),!1)
},l=z.promise({
elem:b,props:g.extend({

},c),opts:g.extend(!0,{
specialEasing:{

}
},d),originalProperties:c,originalOptions:d,startTime:xa||yb(),duration:d.duration,tweens:[],createTween:function(c,d){
var C=g.Tween(b,l.opts,c,d,l.opts.specialEasing[c]||l.opts.easing);
return l.tweens.push(C),C
},stop:function(c){
for(var d=0,C=c?l.tweens.length:0;
d<C;
d++)l.tweens[d].run(1);

return c?z.resolveWith(b,[l,c]):z.rejectWith(b,[l,c]),this
}
});
c=l.props;
d=l.opts.specialEasing;
var q,n,r,p;
for(j in c)if(q=g.camelCase(j),n=d[q],r=c[j],g.isArray(r)&&(n=r[1],r=c[j]=r[0]),j!==q&&(c[q]=r,delete c[j]),(p=g.cssHooks[q])&&"expand"in p)for(j in r=p.expand(r),delete c[q],r)j in c||(c[j]=r[j],d[j]=n);
else d[q]=n;
for(;
e<f;
e++)if(j=ya[e].call(l,b,c,l.opts))return j;
var s=l;
g.each(c,function(b,c){
for(var x=(qa[b]||[]).concat(qa["*"]),d=0,C=x.length;
d<C&&!x[d].call(s,b,c);
d++);

});
return g.isFunction(l.opts.start)&&
l.opts.start.call(b,l),g.fx.timer(g.extend(m,{
anim:l,queue:l.opts.queue,elem:b
})),l.progress(l.opts.progress).done(l.opts.done,l.opts.complete).fail(l.opts.fail).always(l.opts.always)
}function O(b,c,d,j,g){
return new O.prototype.init(b,c,d,j,g)
}function za(b,c){
var d,j={
height:b
},g=0;
for(c=c?1:0;
4>g;
g+=2-c)d=da[g],j["margin"+d]=j["padding"+d]=b;
return c&&(j.opacity=j.width=b),j
}function Ab(b){
return g.isWindow(b)?b:9===b.nodeType?b.defaultView||b.parentWindow:!1
}var Bb,Aa,y=b.document,xc=b.location,
yc=b.navigator,zc=b.jQuery,Ac=b.$,Cb=Array.prototype.push,W=Array.prototype.slice,Db=Array.prototype.indexOf,Bc=Object.prototype.toString,Wa=Object.prototype.hasOwnProperty,Xa=String.prototype.trim,g=function(b,c){
return new g.fn.init(b,c,Bb)
},Ba=/[\-+]?(?:\d*\.|)\d+(?:[eE][\-+]?\d+|)/.source,Cc=/\S/,ea=/\s+/,Dc=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,Ec=/^(?:[^#<]*(<[\w\W]+>)[^>]*$|#([\w\-]*)$)/,Eb=/^<(\w+)\s*\/?>(?:<\/\1>|)$/,Fc=/^[\],:{

}\s]*$/,Gc=/(?:^|:|,)(?:\s*\[)+/g,Hc=/\\(?:["\\\/bfnrt]|u[\da-fA-F]{
4
})/g,
Ic=/"[^"\\\r\n]*"|true|false|null|-?(?:\d\d*\.|)\d+(?:[eE][\-+]?\d+|)/g,Jc=/^-ms-/,Kc=/-([\da-z])/gi,Lc=function(b,c){
return(c+"").toUpperCase()
},Ca=function(){
y.addEventListener?(y.removeEventListener("DOMContentLoaded",Ca,!1),g.ready()):"complete"===y.readyState&&(y.detachEvent("onreadystatechange",Ca),g.ready())
},Fb={

};
g.fn=g.prototype={
constructor:g,init:function(b,d,j){
var e,f;
if(!b)return this;
if(b.nodeType)return this.context=this[0]=b,this.length=1,this;
if("string"==typeof b){
"<"===b.charAt(0)&&
">"===b.charAt(b.length-1)&&3<=b.length?e=[null,b,null]:e=Ec.exec(b);
if(e&&(e[1]||!d)){
if(e[1])return d=d instanceof g?d[0]:d,f=d&&d.nodeType?d.ownerDocument||d:y,b=g.parseHTML(e[1],f,!0),Eb.test(e[1])&&g.isPlainObject(d)&&this.attr.call(b,d,!0),g.merge(this,b);
if((d=y.getElementById(e[2]))&&d.parentNode){
if(d.id!==e[2])return j.find(b);
this.length=1;
this[0]=d
}return this.context=y,this.selector=b,this
}return!d||d.jquery?(d||j).find(b):this.constructor(d).find(b)
}return g.isFunction(b)?j.ready(b):
(b.selector!==c&&(this.selector=b.selector,this.context=b.context),g.makeArray(b,this))
},selector:"",jquery:"1.8.2",length:0,size:function(){
return this.length
},toArray:function(){
return W.call(this)
},get:function(b){
return null==b?this.toArray():0>b?this[this.length+b]:this[b]
},pushStack:function(b,c,d){
b=g.merge(this.constructor(),b);
return b.prevObject=this,b.context=this.context,"find"===c?b.selector=this.selector+(this.selector?" ":"")+d:c&&(b.selector=this.selector+"."+c+"("+d+")"),b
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
return this.pushStack(W.apply(this,arguments),"slice",W.call(arguments).join(","))
},map:function(b){
return this.pushStack(g.map(this,function(c,d){
return b.call(c,d,c)
}))
},end:function(){
return this.prevObject||this.constructor(null)
},push:Cb,sort:[].sort,splice:[].splice
};

g.fn.init.prototype=g.fn;
g.extend=g.fn.extend=function(){
var b,d,j,e,f,m,z=arguments[0]||{

},l=1,q=arguments.length,n=!1;
"boolean"==typeof z&&(n=z,z=arguments[1]||{

},l=2);
"object"!=typeof z&&!g.isFunction(z)&&(z={

});
for(q===l&&(z=this,--l);
l<q;
l++)if(null!=(b=arguments[l]))for(d in b)j=z[d],e=b[d],z!==e&&(n&&e&&(g.isPlainObject(e)||(f=g.isArray(e)))?(f?(f=!1,m=j&&g.isArray(j)?j:[]):m=j&&g.isPlainObject(j)?j:{

},z[d]=g.extend(n,m,e)):e!==c&&(z[d]=e));
return z
};
g.extend({
noConflict:function(c){
return b.$===
g&&(b.$=Ac),c&&b.jQuery===g&&(b.jQuery=zc),g
},isReady:!1,readyWait:1,holdReady:function(b){
b?g.readyWait++:g.ready(!0)
},ready:function(b){
if(!(!0===b?--g.readyWait:g.isReady)){
if(!y.body)return setTimeout(g.ready,1);
g.isReady=!0;
!0!==b&&0<--g.readyWait||(Aa.resolveWith(y,[g]),g.fn.trigger&&g(y).trigger("ready").off("ready"))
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
return null==b?String(b):Fb[Bc.call(b)]||"object"
},isPlainObject:function(b){
if(!b||"object"!==g.type(b)||b.nodeType||g.isWindow(b))return!1;
try{
if(b.constructor&&!Wa.call(b,"constructor")&&!Wa.call(b.constructor.prototype,"isPrototypeOf"))return!1
}catch(d){
return!1
}for(var j in b);
return j===c||Wa.call(b,j)
},isEmptyObject:function(b){
for(var c in b)return!1;
return!0
},error:function(b){
throw Error(b);

},parseHTML:function(b,c,d){
var j;
return!b||"string"!=typeof b?null:
("boolean"==typeof c&&(d=c,c=0),c=c||y,(j=Eb.exec(b))?[c.createElement(j[1])]:(j=g.buildFragment([b],c,d?null:[]),g.merge([],(j.cacheable?g.clone(j.fragment):j.fragment).childNodes)))
},parseJSON:function(c){
if(!c||"string"!=typeof c)return null;
c=g.trim(c);
if(b.JSON&&b.JSON.parse)return b.JSON.parse(c);
if(Fc.test(c.replace(Hc,"@").replace(Ic,"]").replace(Gc,"")))return(new Function("return "+c))();
g.error("Invalid JSON: "+c)
},parseXML:function(x){
var d,j;
if(!x||"string"!=typeof x)return null;
try{
b.DOMParser?
(j=new DOMParser,d=j.parseFromString(x,"text/xml")):(d=new ActiveXObject("Microsoft.XMLDOM"),d.async="false",d.loadXML(x))
}catch(e){
d=c
}return(!d||!d.documentElement||d.getElementsByTagName("parsererror").length)&&g.error("Invalid XML: "+x),d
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
each:function(b,d,j){
var e,f=0,m=b.length,z=m===c||g.isFunction(b);
if(j)if(z)for(e in b){
if(!1===d.apply(b[e],j))break
}else for(;
f<m&&!1!==d.apply(b[f++],j);
);
else if(z)for(e in b){
if(!1===d.call(b[e],e,b[e]))break
}else for(;
f<m&&!1!==d.call(b[f],f,b[f++]);
);
return b
},trim:Xa&&!Xa.call("\ufeff\u00a0")?function(b){
return null==b?"":Xa.call(b)
}:function(b){
return null==b?"":(b+"").replace(Dc,"")
},makeArray:function(b,c){
var d,j=c||[];
return null!=b&&(d=g.type(b),null==b.length||"string"===d||"function"===
d||"regexp"===d||g.isWindow(b)?Cb.call(j,b):g.merge(j,b)),j
},inArray:function(b,c,d){
var j;
if(c){
if(Db)return Db.call(c,b,d);
j=c.length;
for(d=d?0>d?Math.max(0,j+d):d:0;
d<j;
d++)if(d in c&&c[d]===b)return d
}return-1
},merge:function(b,d){
var j=d.length,g=b.length,e=0;
if("number"==typeof j)for(;
e<j;
e++)b[g++]=d[e];
else for(;
d[e]!==c;
)b[g++]=d[e++];
return b.length=g,b
},grep:function(b,c,d){
var j,g=[],e=0,f=b.length;
for(d=!!d;
e<f;
e++)j=!!c(b[e],e),d!==j&&g.push(b[e]);
return g
},map:function(b,d,j){
var e,
f,m=[],z=0,l=b.length;
if(b instanceof g||l!==c&&"number"==typeof l&&(0<l&&b[0]&&b[l-1]||0===l||g.isArray(b)))for(;
z<l;
z++)e=d(b[z],z,j),null!=e&&(m[m.length]=e);
else for(f in b)e=d(b[f],f,j),null!=e&&(m[m.length]=e);
return m.concat.apply([],m)
},guid:1,proxy:function(b,d){
var j,e,f;
return"string"==typeof d&&(j=b[d],d=b,b=j),g.isFunction(b)?(e=W.call(arguments,2),f=function(){
return b.apply(d,e.concat(W.call(arguments)))
},f.guid=b.guid=b.guid||g.guid++,f):c
},access:function(b,d,j,e,f,m,z){
var l,q=null==
j,n=0,r=b.length;
if(j&&"object"==typeof j){
for(n in j)g.access(b,d,n,j[n],1,m,e);
f=1
}else if(e!==c){
l=z===c&&g.isFunction(e);
q&&(l?(l=d,d=function(b,c,x){
return l.call(g(b),x)
}):(d.call(b,e),d=null));
if(d)for(;
n<r;
n++)d(b[n],j,l?e.call(b[n],n,d(b[n],j)):e,z);
f=1
}return f?b:q?d.call(b):r?d(b[0],j):m
},now:function(){
return(new Date).getTime()
}
});
g.ready.promise=function(c){
if(!Aa)if(Aa=g.Deferred(),"complete"===y.readyState)setTimeout(g.ready,1);
else if(y.addEventListener)y.addEventListener("DOMContentLoaded",
Ca,!1),b.addEventListener("load",g.ready,!1);
else{
y.attachEvent("onreadystatechange",Ca);
b.attachEvent("onload",g.ready);
var d=!1;
try{
d=null==b.frameElement&&y.documentElement
}catch(j){

}d&&d.doScroll&&function sc(){
if(!g.isReady){
try{
d.doScroll("left")
}catch(b){
return setTimeout(sc,50)
}g.ready()
}
}()
}return Aa.promise(c)
};
g.each("Boolean Number String Function Array Date RegExp Object".split(" "),function(b,c){
Fb["[object "+c+"]"]=c.toLowerCase()
});
Bb=g(y);
var Gb={

};
g.Callbacks=function(b){
var d;
if("string"==
typeof b){
if(!(d=Gb[b])){
d=b;
var j=Gb[d]={

};
d=(g.each(d.split(ea),function(b,c){
j[c]=!0
}),j)
}
}else d=g.extend({

},b);
b=d;
var e,f,m,z,l,n,q=[],r=!b.once&&[],p=function(c){
e=b.memory&&c;
f=!0;
n=z||0;
z=0;
l=q.length;
for(m=!0;
q&&n<l;
n++)if(!1===q[n].apply(c[0],c[1])&&b.stopOnFalse){
e=!1;
break
}m=!1;
q&&(r?r.length&&p(r.shift()):e?q=[]:s.disable())
},s={
add:function(){
if(q){
var c=q.length;
(function wc(c){
g.each(c,function(c,d){
var C=g.type(d);
"function"===C&&(!b.unique||!s.has(d))?q.push(d):d&&d.length&&"string"!==
C&&wc(d)
})
})(arguments);
m?l=q.length:e&&(z=c,p(e))
}return this
},remove:function(){
return q&&g.each(arguments,function(b,c){
for(var x;
-1<(x=g.inArray(c,q,x));
)q.splice(x,1),m&&(x<=l&&l--,x<=n&&n--)
}),this
},has:function(b){
return-1<g.inArray(b,q)
},empty:function(){
return q=[],this
},disable:function(){
return q=r=e=c,this
},disabled:function(){
return!q
},lock:function(){
return r=c,e||s.disable(),this
},locked:function(){
return!r
},fireWith:function(b,c){
return c=c||[],c=[b,c.slice?c.slice():c],q&&(!f||r)&&
(m?r.push(c):p(c)),this
},fire:function(){
return s.fireWith(this,arguments),this
},fired:function(){
return!!f
}
};
return s
};
g.extend({
Deferred:function(b){
var c=[["resolve","done",g.Callbacks("once memory"),"resolved"],["reject","fail",g.Callbacks("once memory"),"rejected"],["notify","progress",g.Callbacks("memory")]],d="pending",j={
state:function(){
return d
},always:function(){
return e.done(arguments).fail(arguments),this
},then:function(){
var b=arguments;
return g.Deferred(function(x){
g.each(c,function(c,
d){
var C=d[0],j=b[c];
e[d[1]](g.isFunction(j)?function(){
var b=j.apply(this,arguments);
b&&g.isFunction(b.promise)?b.promise().done(x.resolve).fail(x.reject).progress(x.notify):x[C+"With"](this===e?x:this,[b])
}:x[C])
});
b=null
}).promise()
},promise:function(b){
return null!=b?g.extend(b,j):j
}
},e={

};
return j.pipe=j.then,g.each(c,function(b,x){
var g=x[2],f=x[3];
j[x[1]]=g.add;
f&&g.add(function(){
d=f
},c[b^1][2].disable,c[2][2].lock);
e[x[0]]=g.fire;
e[x[0]+"With"]=g.fireWith
}),j.promise(e),b&&b.call(e,e),e
},
when:function(b){
var c=0,d=W.call(arguments),j=d.length,e=1!==j||b&&g.isFunction(b.promise)?j:0,f=1===e?b:g.Deferred(),m=function(b,c,x){
return function(d){
c[b]=this;
x[b]=1<arguments.length?W.call(arguments):d;
x===l?f.notifyWith(c,x):--e||f.resolveWith(c,x)
}
},l,q,n;
if(1<j){
l=Array(j);
q=Array(j);
for(n=Array(j);
c<j;
c++)d[c]&&g.isFunction(d[c].promise)?d[c].promise().done(m(c,n,d)).fail(f.reject).progress(m(c,q,l)):--e
}return e||f.resolveWith(n,d),f.promise()
}
});
var Mc=g,Ya,M,Da,fa,Ea,Fa,Q,ga,Ga,Za,
ra,Hb,H=y.createElement("div");
H.setAttribute("className","t");
H.innerHTML="  <link/><table></table><a href='/a'>a</a><input type='checkbox'/>";
Da=H.getElementsByTagName("*");
fa=H.getElementsByTagName("a")[0];
fa.style.cssText="top:1px;
float:left;
opacity:.5";
if(!Da||!Da.length)Ya={

};
else{
Ea=y.createElement("select");
Fa=Ea.appendChild(y.createElement("option"));
Q=H.getElementsByTagName("input")[0];
M={
leadingWhitespace:3===H.firstChild.nodeType,tbody:!H.getElementsByTagName("tbody").length,htmlSerialize:!!H.getElementsByTagName("link").length,
style:/top/.test(fa.getAttribute("style")),hrefNormalized:"/a"===fa.getAttribute("href"),opacity:/^0.5/.test(fa.style.opacity),cssFloat:!!fa.style.cssFloat,checkOn:"on"===Q.value,optSelected:Fa.selected,getSetAttribute:"t"!==H.className,enctype:!!y.createElement("form").enctype,html5Clone:"<:nav></:nav>"!==y.createElement("nav").cloneNode(!0).outerHTML,boxModel:"CSS1Compat"===y.compatMode,submitBubbles:!0,changeBubbles:!0,focusinBubbles:!1,deleteExpando:!0,noCloneEvent:!0,inlineBlockNeedsLayout:!1,
shrinkWrapBlocks:!1,reliableMarginRight:!0,boxSizingReliable:!0,pixelPosition:!1
};
Q.checked=!0;
M.noCloneChecked=Q.cloneNode(!0).checked;
Ea.disabled=!0;
M.optDisabled=!Fa.disabled;
try{
delete H.test
}catch(Od){
M.deleteExpando=!1
}!H.addEventListener&&H.attachEvent&&H.fireEvent&&(H.attachEvent("onclick",Hb=function(){
M.noCloneEvent=!1
}),H.cloneNode(!0).fireEvent("onclick"),H.detachEvent("onclick",Hb));
Q=y.createElement("input");
Q.value="t";
Q.setAttribute("type","radio");
M.radioValue="t"===Q.value;
Q.setAttribute("checked",
"checked");
Q.setAttribute("name","t");
H.appendChild(Q);
ga=y.createDocumentFragment();
ga.appendChild(H.lastChild);
M.checkClone=ga.cloneNode(!0).cloneNode(!0).lastChild.checked;
M.appendChecked=Q.checked;
ga.removeChild(Q);
ga.appendChild(H);
if(H.attachEvent)for(Za in{
submit:!0,change:!0,focusin:!0
})Ga="on"+Za,(ra=Ga in H)||(H.setAttribute(Ga,"return;
"),ra="function"==typeof H[Ga]),M[Za+"Bubbles"]=ra;
Ya=(g(function(){
var c,d,j,e,g=y.getElementsByTagName("body")[0];
g&&(c=y.createElement("div"),c.style.cssText=
"visibility:hidden;
border:0;
width:0;
height:0;
position:static;
top:0;
margin-top:1px",g.insertBefore(c,g.firstChild),d=y.createElement("div"),c.appendChild(d),d.innerHTML="<table><tr><td></td><td>t</td></tr></table>",j=d.getElementsByTagName("td"),j[0].style.cssText="padding:0;
margin:0;
border:0;
display:none",ra=0===j[0].offsetHeight,j[0].style.display="",j[1].style.display="none",M.reliableHiddenOffsets=ra&&0===j[0].offsetHeight,d.innerHTML="",d.style.cssText="box-sizing:border-box;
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
M.boxSizing=4===d.offsetWidth,M.doesNotIncludeMarginInBodyOffset=1!==g.offsetTop,b.getComputedStyle&&(M.pixelPosition="1%"!==(b.getComputedStyle(d,null)||{

}).top,M.boxSizingReliable="4px"===(b.getComputedStyle(d,null)||{
width:"4px"
}).width,e=y.createElement("div"),e.style.cssText=d.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
",e.style.marginRight=e.style.width="0",d.style.width="1px",d.appendChild(e),M.reliableMarginRight=!parseFloat((b.getComputedStyle(e,null)||{

}).marginRight)),
"undefined"!=typeof d.style.zoom&&(d.innerHTML="",d.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
width:1px;
padding:1px;
display:inline;
zoom:1",M.inlineBlockNeedsLayout=3===d.offsetWidth,d.style.display="block",d.style.overflow="visible",d.innerHTML="<div></div>",d.firstChild.style.width="5px",M.shrinkWrapBlocks=3!==d.offsetWidth,c.style.zoom=1),g.removeChild(c))
}),ga.removeChild(H),Da=fa=Ea=Fa=Q=ga=H=null,M)
}Mc.support=Ya;
var rc=/(?:\{
[\s\S]*\
}|\[[\s\S]*\])$/,qc=/([A-Z])/g;

g.extend({
cache:{

},deletedIds:[],uuid:0,expando:"jQuery"+(g.fn.jquery+Math.random()).replace(/\D/g,""),noData:{
embed:!0,object:"clsid:D27CDB6E-AE6D-11cf-96B8-444553540000",applet:!0
},hasData:function(b){
return b=b.nodeType?g.cache[b[g.expando]]:b[g.expando],!!b&&!e(b)
},data:function(b,d,j,e){
if(g.acceptData(b)){
var f,m,z=g.expando,l="string"==typeof d,q=b.nodeType,n=q?g.cache:b,r=q?b[z]:b[z]&&z;
if(r&&n[r]&&(e||n[r].data)||!(l&&j===c)){
r||(q?b[z]=r=g.deletedIds.pop()||g.guid++:r=z);
n[r]||(n[r]={

},
q||(n[r].toJSON=g.noop));
if("object"==typeof d||"function"==typeof d)e?n[r]=g.extend(n[r],d):n[r].data=g.extend(n[r].data,d);
return f=n[r],e||(f.data||(f.data={

}),f=f.data),j!==c&&(f[g.camelCase(d)]=j),l?(m=f[d],null==m&&(m=f[g.camelCase(d)])):m=f,m
}
}
},removeData:function(b,c,d){
if(g.acceptData(b)){
var j,f,m,z=b.nodeType,l=z?g.cache:b,q=z?b[g.expando]:g.expando;
if(l[q]){
if(c&&(j=d?l[q]:l[q].data)){
g.isArray(c)||(c in j?c=[c]:(c=g.camelCase(c),c in j?c=[c]:c=c.split(" ")));
f=0;
for(m=c.length;
f<m;
f++)delete j[c[f]];

if(!(d?e:g.isEmptyObject)(j))return
}if(d||!(delete l[q].data,!e(l[q])))z?g.cleanData([b],!0):g.support.deleteExpando||l!=l.window?delete l[q]:l[q]=null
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
data:function(b,j){
var e,f,m,l,z,q=this[0],n=0,r=null;
if(b===c){
if(this.length&&(r=g.data(q),1===q.nodeType&&!g._data(q,"parsedAttrs"))){
m=q.attributes;
for(z=m.length;
n<
z;
n++)l=m[n].name,l.indexOf("data-")||(l=g.camelCase(l.substring(5)),d(q,l,r[l]));
g._data(q,"parsedAttrs",!0)
}return r
}return"object"==typeof b?this.each(function(){
g.data(this,b)
}):(e=b.split(".",2),e[1]=e[1]?"."+e[1]:"",f=e[1]+"!",g.access(this,function(j){
if(j===c)return r=this.triggerHandler("getData"+f,[e[0]]),r===c&&q&&(r=g.data(q,b),r=d(q,b,r)),r===c&&e[1]?this.data(e[0]):r;
e[1]=j;
this.each(function(){
var c=g(this);
c.triggerHandler("setData"+f,e);
g.data(this,b,j);
c.triggerHandler("changeData"+
f,e)
})
},null,j,1<arguments.length,null,!1))
},removeData:function(b){
return this.each(function(){
g.removeData(this,b)
})
}
});
g.extend({
queue:function(b,c,d){
var j;
if(b)return c=(c||"fx")+"queue",j=g._data(b,c),d&&(!j||g.isArray(d)?j=g._data(b,c,g.makeArray(d)):j.push(d)),j||[]
},dequeue:function(b,c){
c=c||"fx";
var d=g.queue(b,c),j=d.length,e=d.shift(),f=g._queueHooks(b,c),m=function(){
g.dequeue(b,c)
};
"inprogress"===e&&(e=d.shift(),j--);
e&&("fx"===c&&d.unshift("inprogress"),delete f.stop,e.call(b,m,f));

!j&&f&&f.empty.fire()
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
queue:function(b,d){
var j=2;
return"string"!=typeof b&&(d=b,b="fx",j--),arguments.length<j?g.queue(this[0],b):d===c?this:this.each(function(){
var c=g.queue(this,b,d);
g._queueHooks(this,b);
"fx"===b&&"inprogress"!==c[0]&&g.dequeue(this,b)
})
},dequeue:function(b){
return this.each(function(){
g.dequeue(this,
b)
})
},delay:function(b,c){
return b=g.fx?g.fx.speeds[b]||b:b,c=c||"fx",this.queue(c,function(c,d){
var j=setTimeout(c,b);
d.stop=function(){
clearTimeout(j)
}
})
},clearQueue:function(b){
return this.queue(b||"fx",[])
},promise:function(b,d){
var j,e=1,f=g.Deferred(),m=this,l=this.length,q=function(){
--e||f.resolveWith(m,[m])
};
"string"!=typeof b&&(d=b,b=c);
for(b=b||"fx";
l--;
)(j=g._data(m[l],b+"queueHooks"))&&j.empty&&(e++,j.empty.add(q));
return q(),f.promise(d)
}
});
var Z,Ib,Jb,Kb=/[\t\r\n]/g,Nc=/\r/g,Oc=/^(?:button|input)$/i,
Pc=/^(?:button|input|object|select|textarea)$/i,Qc=/^a(?:rea|)$/i,Lb=/^(?:autofocus|autoplay|async|checked|controls|defer|disabled|hidden|loop|multiple|open|readonly|required|scoped|selected)$/i,Mb=g.support.getSetAttribute;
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
}catch(d){

}
})
},addClass:function(b){
var c,d,j,e,f,m,l;
if(g.isFunction(b))return this.each(function(c){
g(this).addClass(b.call(this,c,this.className))
});
if(b&&"string"==typeof b){
c=b.split(ea);
d=0;
for(j=this.length;
d<j;
d++)if(e=this[d],1===e.nodeType)if(!e.className&&1===c.length)e.className=b;
else{
f=" "+e.className+" ";
m=0;
for(l=c.length;
m<l;
m++)0>f.indexOf(" "+c[m]+" ")&&(f+=c[m]+" ");
e.className=g.trim(f)
}
}return this
},removeClass:function(b){
var d,
j,e,f,m,l,q;
if(g.isFunction(b))return this.each(function(c){
g(this).removeClass(b.call(this,c,this.className))
});
if(b&&"string"==typeof b||b===c){
d=(b||"").split(ea);
l=0;
for(q=this.length;
l<q;
l++)if(e=this[l],1===e.nodeType&&e.className){
j=(" "+e.className+" ").replace(Kb," ");
f=0;
for(m=d.length;
f<m;
f++)for(;
0<=j.indexOf(" "+d[f]+" ");
)j=j.replace(" "+d[f]+" "," ");
e.className=b?g.trim(j):""
}
}return this
},toggleClass:function(b,c){
var d=typeof b,j="boolean"==typeof c;
return g.isFunction(b)?this.each(function(d){
g(this).toggleClass(b.call(this,
d,this.className,c),c)
}):this.each(function(){
if("string"===d)for(var e,f=0,m=g(this),l=c,q=b.split(ea);
e=q[f++];
)l=j?l:!m.hasClass(e),m[l?"addClass":"removeClass"](e);
else if("undefined"===d||"boolean"===d)this.className&&g._data(this,"__className__",this.className),this.className=this.className||!1===b?"":g._data(this,"__className__")||""
})
},hasClass:function(b){
b=" "+b+" ";
for(var c=0,d=this.length;
c<d;
c++)if(1===this[c].nodeType&&0<=(" "+this[c].className+" ").replace(Kb," ").indexOf(b))return!0;

return!1
},val:function(b){
var d,j,e,f=this[0];
if(arguments.length)return e=g.isFunction(b),this.each(function(j){
var f,K=g(this);
if(1===this.nodeType&&(e?f=b.call(this,j,K.val()):f=b,null==f?f="":"number"==typeof f?f+="":g.isArray(f)&&(f=g.map(f,function(b){
return null==b?"":b+""
})),d=g.valHooks[this.type]||g.valHooks[this.nodeName.toLowerCase()],!d||!("set"in d)||d.set(this,f,"value")===c))this.value=f
});
if(f)return d=g.valHooks[f.type]||g.valHooks[f.nodeName.toLowerCase()],d&&"get"in d&&(j=d.get(f,
"value"))!==c?j:(j=f.value,"string"==typeof j?j.replace(Nc,""):null==j?"":j)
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
var c,d,j=b.selectedIndex,e=[],f=b.options,m="select-one"===b.type;
if(0>j)return null;
b=m?j:0;
for(d=m?j+1:f.length;
b<d;
b++)if(c=f[b],c.selected&&(g.support.optDisabled?!c.disabled:null===c.getAttribute("disabled"))&&(!c.parentNode.disabled||!g.nodeName(c.parentNode,"optgroup"))){
c=g(c).val();

if(m)return c;
e.push(c)
}return m&&!e.length&&f.length?g(f[j]).val():e
},set:function(b,c){
var d=g.makeArray(c);
return g(b).find("option").each(function(){
this.selected=0<=g.inArray(g(this).val(),d)
}),d.length||(b.selectedIndex=-1),d
}
}
},attrFn:{

},attr:function(b,d,j,e){
var f,m,l=b.nodeType;
if(b&&!(3===l||8===l||2===l)){
if(e&&g.isFunction(g.fn[d]))return g(b)[d](j);
if("undefined"==typeof b.getAttribute)return g.prop(b,d,j);
(e=1!==l||!g.isXMLDoc(b))&&(d=d.toLowerCase(),m=g.attrHooks[d]||(Lb.test(d)?Ib:
Z));
if(j!==c){
if(null===j){
g.removeAttr(b,d);
return
}return m&&"set"in m&&e&&(f=m.set(b,j,d))!==c?f:(b.setAttribute(d,j+""),j)
}return m&&"get"in m&&e&&null!==(f=m.get(b,d))?f:(f=b.getAttribute(d),null===f?c:f)
}
},removeAttr:function(b,c){
var d,j,e,f,m=0;
if(c&&1===b.nodeType)for(j=c.split(ea);
m<j.length;
m++)(e=j[m])&&(d=g.propFix[e]||e,f=Lb.test(e),f||g.attr(b,e,""),b.removeAttribute(Mb?e:d),f&&d in b&&(b[d]=!1))
},attrHooks:{
type:{
set:function(b,c){
if(Oc.test(b.nodeName)&&b.parentNode)g.error("type property can't be changed");

else if(!g.support.radioValue&&"radio"===c&&g.nodeName(b,"input")){
var d=b.value;
return b.setAttribute("type",c),d&&(b.value=d),c
}
}
},value:{
get:function(b,c){
return Z&&g.nodeName(b,"button")?Z.get(b,c):c in b?b.value:null
},set:function(b,c,d){
if(Z&&g.nodeName(b,"button"))return Z.set(b,c,d);
b.value=c
}
}
},propFix:{
tabindex:"tabIndex",readonly:"readOnly","for":"htmlFor","class":"className",maxlength:"maxLength",cellspacing:"cellSpacing",cellpadding:"cellPadding",rowspan:"rowSpan",colspan:"colSpan",usemap:"useMap",
frameborder:"frameBorder",contenteditable:"contentEditable"
},prop:function(b,d,j){
var e,f,m,l=b.nodeType;
if(b&&!(3===l||8===l||2===l))return m=1!==l||!g.isXMLDoc(b),m&&(d=g.propFix[d]||d,f=g.propHooks[d]),j!==c?f&&"set"in f&&(e=f.set(b,j,d))!==c?e:b[d]=j:f&&"get"in f&&null!==(e=f.get(b,d))?e:b[d]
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
e=g.prop(b,d);
return!0===e||"boolean"!=typeof e&&(j=b.getAttributeNode(d))&&!1!==j.nodeValue?d.toLowerCase():c
},set:function(b,c,d){
var j;
return!1===c?g.removeAttr(b,d):(j=g.propFix[d]||d,j in b&&(b[j]=!0),b.setAttribute(d,d.toLowerCase())),d
}
};
Mb||(Jb={
name:!0,id:!0,coords:!0
},Z=g.valHooks.button={
get:function(b,d){
var j;
return j=b.getAttributeNode(d),j&&(Jb[d]?""!==j.value:j.specified)?j.value:c
},set:function(b,c,d){
var j=b.getAttributeNode(d);
return j||(j=y.createAttribute(d),b.setAttributeNode(j)),
j.value=c+""
}
},g.each(["width","height"],function(b,c){
g.attrHooks[c]=g.extend(g.attrHooks[c],{
set:function(b,d){
if(""===d)return b.setAttribute(c,"auto"),d
}
})
}),g.attrHooks.contenteditable={
get:Z.get,set:function(b,c,d){
""===c&&(c="false");
Z.set(b,c,d)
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
var $a=/^(?:textarea|input|select)$/i,Nb=/^([^\.]*|)(?:\.(.+)|)$/,Rc=/(?:^|\s)hover(\.\S+|)\b/,Sc=/^key/,Tc=/^(?:mouse|contextmenu)|click/,Ob=/^(?:focusinfocus|focusoutblur)$/,Pb=function(b){
return g.event.special.hover?b:b.replace(Rc,"mouseenter$1 mouseleave$1")
};
g.event={
add:function(b,d,j,e,f){
var m,l,q,n,r,p,s,t,u;
if(!(3===b.nodeType||8===b.nodeType||!d||!j||!(m=g._data(b)))){
j.handler&&(s=j,j=s.handler,f=s.selector);

j.guid||(j.guid=g.guid++);
(q=m.events)||(m.events=q={

});
(l=m.handle)||(m.handle=l=function(b){
return"undefined"!=typeof g&&(!b||g.event.triggered!==b.type)?g.event.dispatch.apply(l.elem,arguments):c
},l.elem=b);
d=g.trim(Pb(d)).split(" ");
for(m=0;
m<d.length;
m++){
n=Nb.exec(d[m])||[];
r=n[1];
p=(n[2]||"").split(".").sort();
u=g.event.special[r]||{

};
r=(f?u.delegateType:u.bindType)||r;
u=g.event.special[r]||{

};
n=g.extend({
type:r,origType:n[1],data:e,handler:j,guid:j.guid,selector:f,needsContext:f&&g.expr.match.needsContext.test(f),
namespace:p.join(".")
},s);
t=q[r];
if(!t&&(t=q[r]=[],t.delegateCount=0,!u.setup||!1===u.setup.call(b,e,p,l)))b.addEventListener?b.addEventListener(r,l,!1):b.attachEvent&&b.attachEvent("on"+r,l);
u.add&&(u.add.call(b,n),n.handler.guid||(n.handler.guid=j.guid));
f?t.splice(t.delegateCount++,0,n):t.push(n);
g.event.global[r]=!0
}b=null
}
},global:{

},remove:function(b,c,d,j,e){
var f,m,l,q,n,r,p,s,t,u,v=g.hasData(b)&&g._data(b);
if(v&&(p=v.events)){
c=g.trim(Pb(c||"")).split(" ");
for(f=0;
f<c.length;
f++)if(m=Nb.exec(c[f])||
[],l=q=m[1],m=m[2],l){
s=g.event.special[l]||{

};
l=(j?s.delegateType:s.bindType)||l;
t=p[l]||[];
n=t.length;
m=m?RegExp("(^|\\.)"+m.split(".").sort().join("\\.(?:.*\\.|)")+"(\\.|$)"):null;
for(r=0;
r<t.length;
r++)u=t[r],(e||q===u.origType)&&(!d||d.guid===u.guid)&&(!m||m.test(u.namespace))&&(!j||j===u.selector||"**"===j&&u.selector)&&(t.splice(r--,1),u.selector&&t.delegateCount--,s.remove&&s.remove.call(b,u));
0===t.length&&n!==t.length&&((!s.teardown||!1===s.teardown.call(b,m,v.handle))&&g.removeEvent(b,
l,v.handle),delete p[l])
}else for(l in p)g.event.remove(b,l+c[f],d,j,!0);
g.isEmptyObject(p)&&(delete v.handle,g.removeData(b,"events",!0))
}
},customEvent:{
getData:!0,setData:!0,changeData:!0
},trigger:function(d,j,e,f){
if(!e||3!==e.nodeType&&8!==e.nodeType){
var m,l,q,n,r,p,s,t=d.type||d;
n=[];
if(!Ob.test(t+g.event.triggered)&&(0<=t.indexOf("!")&&(t=t.slice(0,-1),m=!0),0<=t.indexOf(".")&&(n=t.split("."),t=n.shift(),n.sort()),e&&!g.event.customEvent[t]||g.event.global[t]))if(d="object"==typeof d?d[g.expando]?
d:new g.Event(t,d):new g.Event(t),d.type=t,d.isTrigger=!0,d.exclusive=m,d.namespace=n.join("."),d.namespace_re=d.namespace?RegExp("(^|\\.)"+n.join("\\.(?:.*\\.|)")+"(\\.|$)"):null,n=0>t.indexOf(":")?"on"+t:"",e){
if(d.result=c,d.target||(d.target=e),j=null!=j?g.makeArray(j):[],j.unshift(d),r=g.event.special[t]||{

},!(r.trigger&&!1===r.trigger.apply(e,j))){
s=[[e,r.bindType||t]];
if(!f&&!r.noBubble&&!g.isWindow(e)){
l=r.delegateType||t;
m=Ob.test(l+t)?e:e.parentNode;
for(q=e;
m;
m=m.parentNode)s.push([m,l]),
q=m;
q===(e.ownerDocument||y)&&s.push([q.defaultView||q.parentWindow||b,l])
}for(l=0;
l<s.length&&!d.isPropagationStopped();
l++)m=s[l][0],d.type=s[l][1],(p=(g._data(m,"events")||{

})[d.type]&&g._data(m,"handle"))&&p.apply(m,j),(p=n&&m[n])&&g.acceptData(m)&&p.apply&&!1===p.apply(m,j)&&d.preventDefault();
return d.type=t,!f&&!d.isDefaultPrevented()&&(!r._default||!1===r._default.apply(e.ownerDocument,j))&&("click"!==t||!g.nodeName(e,"a"))&&g.acceptData(e)&&n&&e[t]&&("focus"!==t&&"blur"!==t||0!==d.target.offsetWidth)&&
!g.isWindow(e)&&(q=e[n],q&&(e[n]=null),g.event.triggered=t,e[t](),g.event.triggered=c,q&&(e[n]=q)),d.result
}
}else for(l in e=g.cache,e)e[l].events&&e[l].events[t]&&g.event.trigger(d,j,e[l].handle.elem,!0)
}
},dispatch:function(d){
d=g.event.fix(d||b.event);
var j,e,f,m,l,q,n=(g._data(this,"events")||{

})[d.type]||[],r=n.delegateCount,p=W.call(arguments),s=!d.exclusive&&!d.namespace,t=g.event.special[d.type]||{

},u=[];
p[0]=d;
d.delegateTarget=this;
if(!(t.preDispatch&&!1===t.preDispatch.call(this,d))){
if(r&&
(!d.button||"click"!==d.type))for(e=d.target;
e!=this;
e=e.parentNode||this)if(!0!==e.disabled||"click"!==d.type){
m={

};
l=[];
for(j=0;
j<r;
j++)f=n[j],q=f.selector,m[q]===c&&(m[q]=f.needsContext?0<=g(q,this).index(e):g.find(q,this,null,[e]).length),m[q]&&l.push(f);
l.length&&u.push({
elem:e,matches:l
})
}n.length>r&&u.push({
elem:this,matches:n.slice(r)
});
for(j=0;
j<u.length&&!d.isPropagationStopped();
j++){
m=u[j];
d.currentTarget=m.elem;
for(e=0;
e<m.matches.length&&!d.isImmediatePropagationStopped();
e++)if(f=m.matches[e],
s||!d.namespace&&!f.namespace||d.namespace_re&&d.namespace_re.test(f.namespace))d.data=f.data,d.handleObj=f,f=((g.event.special[f.origType]||{

}).handle||f.handler).apply(m.elem,p),f!==c&&(d.result=f,!1===f&&(d.preventDefault(),d.stopPropagation()))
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
var j,e,g,f=d.button,m=d.fromElement;
return null==b.pageX&&null!=d.clientX&&(j=b.target.ownerDocument||y,e=j.documentElement,g=j.body,b.pageX=d.clientX+(e&&e.scrollLeft||g&&g.scrollLeft||0)-(e&&e.clientLeft||
g&&g.clientLeft||0),b.pageY=d.clientY+(e&&e.scrollTop||g&&g.scrollTop||0)-(e&&e.clientTop||g&&g.clientTop||0)),!b.relatedTarget&&m&&(b.relatedTarget=m===b.target?d.toElement:m),!b.which&&f!==c&&(b.which=f&1?1:f&2?3:f&4?2:0),b
}
},fix:function(b){
if(b[g.expando])return b;
var c,d,j=b,e=g.event.fixHooks[b.type]||{

},f=e.props?this.props.concat(e.props):this.props;
b=g.Event(j);
for(c=f.length;
c;
)d=f[--c],b[d]=j[d];
return b.target||(b.target=j.srcElement||y),3===b.target.nodeType&&(b.target=b.target.parentNode),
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
g.isWindow(this)&&(this.onbeforeunload=d)
},teardown:function(b,c){
this.onbeforeunload===c&&(this.onbeforeunload=null)
}
}
},simulate:function(b,c,d,j){
b=g.extend(new g.Event,d,{
type:b,isSimulated:!0,originalEvent:{

}
});
j?g.event.trigger(b,null,c):g.event.dispatch.call(c,b);
b.isDefaultPrevented()&&d.preventDefault()
}
};
g.event.handle=
g.event.dispatch;
g.removeEvent=y.removeEventListener?function(b,c,d){
b.removeEventListener&&b.removeEventListener(c,d,!1)
}:function(b,c,d){
c="on"+c;
b.detachEvent&&("undefined"==typeof b[c]&&(b[c]=null),b.detachEvent(c,d))
};
g.Event=function(b,c){
if(this instanceof g.Event)b&&b.type?(this.originalEvent=b,this.type=b.type,this.isDefaultPrevented=b.defaultPrevented||!1===b.returnValue||b.getPreventDefault&&b.getPreventDefault()?l:f):this.type=b,c&&g.extend(this,c),this.timeStamp=b&&b.timeStamp||g.now(),
this[g.expando]=!0;
else return new g.Event(b,c)
};
g.Event.prototype={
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
},isDefaultPrevented:f,isPropagationStopped:f,isImmediatePropagationStopped:f
};

g.each({
mouseenter:"mouseover",mouseleave:"mouseout"
},function(b,c){
g.event.special[b]={
delegateType:c,bindType:c,handle:function(b){
var d,j=b.relatedTarget,x=b.handleObj;
if(!j||j!==this&&!g.contains(this,j))b.type=x.origType,d=x.handler.apply(this,arguments),b.type=c;
return d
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
if($a.test(this.nodeName)){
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
$a.test(b.nodeName)&&!g._data(b,"_change_attached")&&(g.event.add(b,"change._change",function(b){
this.parentNode&&!b.isSimulated&&!b.isTrigger&&
g.event.simulate("change",this.parentNode,b,!0)
}),g._data(b,"_change_attached",!0))
})
},handle:function(b){
var c=b.target;
if(this!==c||b.isSimulated||b.isTrigger||"radio"!==c.type&&"checkbox"!==c.type)return b.handleObj.handler.apply(this,arguments)
},teardown:function(){
return g.event.remove(this,"._change"),!$a.test(this.nodeName)
}
});
g.support.focusinBubbles||g.each({
focus:"focusin",blur:"focusout"
},function(b,c){
var d=0,j=function(b){
g.event.simulate(c,b.target,g.event.fix(b),!0)
};
g.event.special[c]=
{
setup:function(){
0===d++&&y.addEventListener(b,j,!0)
},teardown:function(){
0===--d&&y.removeEventListener(b,j,!0)
}
}
});
g.fn.extend({
on:function(b,d,j,e,m){
var l,q;
if("object"==typeof b){
"string"!=typeof d&&(j=j||d,d=c);
for(q in b)this.on(q,d,j,b[q],m);
return this
}null==j&&null==e?(e=d,j=d=c):null==e&&("string"==typeof d?(e=j,j=c):(e=j,j=d,d=c));
if(!1===e)e=f;
else if(!e)return this;
return 1===m&&(l=e,e=function(b){
return g().off(b),l.apply(this,arguments)
},e.guid=l.guid||(l.guid=g.guid++)),this.each(function(){
g.event.add(this,
b,e,j,d)
})
},one:function(b,c,d,j){
return this.on(b,c,d,j,1)
},off:function(b,d,j){
var e,m;
if(b&&b.preventDefault&&b.handleObj)return e=b.handleObj,g(b.delegateTarget).off(e.namespace?e.origType+"."+e.namespace:e.origType,e.selector,e.handler),this;
if("object"==typeof b){
for(m in b)this.off(m,d,b[m]);
return this
}if(!1===d||"function"==typeof d)j=d,d=c;
return!1===j&&(j=f),this.each(function(){
g.event.remove(this,b,j,d)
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
},delegate:function(b,c,d,j){
return this.on(c,b,d,j)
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
b.guid||g.guid++,j=0,e=function(d){
var e=(g._data(this,"lastToggle"+b.guid)||0)%j;
return g._data(this,"lastToggle"+b.guid,e+1),d.preventDefault(),c[e].apply(this,arguments)||!1
};
for(e.guid=d;
j<c.length;
)c[j++].guid=d;
return this.click(e)
},hover:function(b,c){
return this.mouseenter(b).mouseleave(c||b)
}
});
g.each("blur focus focusin focusout load resize scroll unload click dblclick mousedown mouseup mousemove mouseover mouseout mouseenter mouseleave change select submit keydown keypress keyup error contextmenu".split(" "),
function(b,c){
g.fn[c]=function(b,d){
return null==d&&(d=b,b=null),0<arguments.length?this.on(c,null,b,d):this.trigger(c)
};
Sc.test(c)&&(g.event.fixHooks[c]=g.event.keyHooks);
Tc.test(c)&&(g.event.fixHooks[c]=g.event.mouseHooks)
});
var Uc=b,E=function(b,c,d,j){
d=d||[];
c=c||T;
var e,g,f,m,l=c.nodeType;
if(!b||"string"!=typeof b)return d;
if(1!==l&&9!==l)return[];
f=Ha(c);
if(!f&&!j&&(e=Vc.exec(b)))if(m=e[1])if(9===l){
g=c.getElementById(m);
if(!g||!g.parentNode)return d;
if(g.id===m)return d.push(g),d
}else{
if(c.ownerDocument&&
(g=c.ownerDocument.getElementById(m))&&Qb(c,g)&&g.id===m)return d.push(g),d
}else{
if(e[2])return ma.apply(d,na.call(c.getElementsByTagName(b),0)),d;
if((m=e[3])&&Rb&&c.getElementsByClassName)return ma.apply(d,na.call(c.getElementsByClassName(m),0)),d
}return ab(b.replace(Ia,"$1"),c,d,j,f)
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
return U(function(c){
return c=
+c,U(function(d,j){
for(var e,g=b([],d.length,c),f=g.length;
f--;
)d[e=g[f]]&&(d[e]=!(j[e]=d[e]))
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
var d,j,e,g,f,m,l;
if(f=Tb[I][b])return c?0:f.slice(0);
f=b;
m=[];
for(l=J.preFilter;
f;
){
if(!d||(j=Wc.exec(f)))j&&(f=f.slice(j[0].length)),m.push(e=[]);
d=!1;
if(j=Xc.exec(f))e.push(d=new Ub(j.shift())),f=f.slice(d.length),d.type=j[0].replace(Ia," ");
for(g in J.filter)(j=Ka[g].exec(f))&&
(!l[g]||(j=l[g](j,T,!0)))&&(e.push(d=new Ub(j.shift())),f=f.slice(d.length),d.type=g,d.matches=j);
if(!d)break
}return c?f.length:f?E.error(b):Tb(b,m).slice(0)
},cb=function(b,c,d){
var j=c.dir,e=d&&"parentNode"===c.dir,g=Yc++;
return c.first?function(c,d,g){
for(;
c=c[j];
)if(e||1===c.nodeType)return b(c,d,g)
}:function(c,d,f){
if(f)for(;
c=c[j];
){
if((e||1===c.nodeType)&&b(c,d,f))return c
}else for(var m,C=ta+" "+g+" ",l=C+bb;
c=c[j];
)if(e||1===c.nodeType){
if((m=c[I])===l)return c.sizset;
if("string"==typeof m&&
0===m.indexOf(C)){
if(c.sizset)return c
}else{
c[I]=l;
if(b(c,d,f))return c.sizset=!0,c;
c.sizset=!1
}
}
}
},db=function(b){
return 1<b.length?function(c,d,j){
for(var e=b.length;
e--;
)if(!b[e](c,d,j))return!1;
return!0
}:b[0]
},Ma=function(b,c,d,j,e){
for(var g,f=[],m=0,l=b.length,q=null!=c;
m<l;
m++)if(g=b[m])if(!d||d(g,j,e))f.push(g),q&&c.push(m);
return f
},eb=function(b,c,d,j,e,g){
return j&&!j[I]&&(j=eb(j)),e&&!e[I]&&(e=eb(e,g)),U(function(g,f,m,l){
if(!g||!e){
var q,n,r=[],p=[],s=f.length;
if(!(n=g)){
n=c||"*";
var t=
m.nodeType?[m]:m,L=[];
q=0;
for(var u=t.length;
q<u;
q++)E(n,t[q],L,g);
n=L
}t=b&&(g||!c)?Ma(n,r,b,m,l):n;
L=d?e||(g?b:s||j)?[]:f:t;
d&&d(t,L,m,l);
if(j){
n=Ma(L,p);
j(n,[],m,l);
for(m=n.length;
m--;
)if(q=n[m])L[p[m]]=!(t[p[m]]=q)
}if(g)for(m=b&&L.length;
m--;
){
if(q=L[m])g[r[m]]=!(f[r[m]]=q)
}else L=Ma(L===f?L.splice(s,L.length):L),e?e(null,f,L,l):ma.apply(f,L)
}
})
},fb=function(b){
var c,d,j,e=b.length,g=J.relative[b[0].type];
d=g||J.relative[" "];
for(var f=g?1:0,m=cb(function(b){
return b===c
},d,!0),l=cb(function(b){
return-1<
Vb.call(c,b)
},d,!0),q=[function(b,d,j){
return!g&&(j||d!==Na)||((c=d).nodeType?m(b,d,j):l(b,d,j))
}];
f<e;
f++)if(d=J.relative[b[f].type])q=[cb(db(q),d)];
else{
d=J.filter[b[f].type].apply(null,b[f].matches);
if(d[I]){
for(j=++f;
j<e&&!J.relative[b[j].type];
j++);
return eb(1<f&&db(q),1<f&&b.slice(0,f-1).join("").replace(Ia,"$1"),d,f<j&&fb(b.slice(f,j)),j<e&&fb(b=b.slice(j)),j<e&&b.join(""))
}q.push(d)
}return db(q)
},ab=function(b,c,d,j,e){
var g,f,m,l,q=La(b);
if(!j&&1===q.length){
f=q[0]=q[0].slice(0);
if(2<f.length&&
"ID"===(m=f[0]).type&&9===c.nodeType&&!e&&J.relative[f[1].type]){
c=J.find.ID(m.matches[0].replace(ia,""),c,e)[0];
if(!c)return d;
b=b.slice(f.shift().length)
}for(g=Ka.POS.test(b)?-1:f.length-1;
0<=g;
g--){
m=f[g];
if(J.relative[l=m.type])break;
if(l=J.find[l])if(j=l(m.matches[0].replace(ia,""),gb.test(f[0].type)&&c.parentNode||c,e)){
f.splice(g,1);
b=j.length&&f.join("");
if(!b)return ma.apply(d,na.call(j,0)),d;
break
}
}
}return hb(b,q)(j,c,e,d,gb.test(b)),d
},Wb=function(){

},bb,ib,J,Oa,Ha,Qb,hb,jb,ua,Na,Xb=!0,
I=("sizcache"+Math.random()).replace(".",""),Ub=String,T=Uc.document,S=T.documentElement,ta=0,Yc=0,Zc=[].pop,ma=[].push,na=[].slice,Vb=[].indexOf||function(b){
for(var c=0,d=this.length;
c<d;
c++)if(this[c]===b)return c;
return-1
},U=function(b,c){
return b[I]=null==c||c,b
},kb=function(){
var b={

},c=[];
return U(function(d,j){
return c.push(d)>J.cacheLength&&delete b[c.shift()],b[d]=j
},b)
},Yb=kb(),Tb=kb(),Zb=kb(),$b="\\[[\\x20\\t\\r\\n\\f]*((?:\\\\.|[-\\w]|[^\\x00-\\xa0])+)[\\x20\\t\\r\\n\\f]*(?:([*^$|!~]?=)[\\x20\\t\\r\\n\\f]*(?:(['\"])((?:\\\\.|[^\\\\])*?)\\3|("+
"(?:\\\\.|[-\\w]|[^\\x00-\\xa0])+".replace("w","w#")+")|)|)[\\x20\\t\\r\\n\\f]*\\]",lb=":((?:\\\\.|[-\\w]|[^\\x00-\\xa0])+)(?:\\((?:(['\"])((?:\\\\.|[^\\\\])*?)\\2|([^()[\\]]*|(?:(?:"+$b+")|[^:]|\\\\.)*|.*))\\)|)",Ia=/^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,Wc=/^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,Xc=/^[\x20\t\r\n\f]*([\x20\t\r\n\f>+~])[\x20\t\r\n\f]*/,$c=RegExp(lb),Vc=/^(?:#([\w\-]+)|(\w+)|\.([\w\-]+))$/,gb=/[\x20\t\r\n\f]*[+~]/,ad=/h\d/i,bd=/input|select|textarea|button/i,ia=/\\(?!\\)/g,
Ka={
ID:/^#((?:\\.|[-\w]|[^\x00-\xa0])+)/,CLASS:/^\.((?:\\.|[-\w]|[^\x00-\xa0])+)/,NAME:/^\[name=['"]?((?:\\.|[-\w]|[^\x00-\xa0])+)['"]?\]/,TAG:RegExp("^("+"(?:\\\\.|[-\\w]|[^\\x00-\\xa0])+".replace("w","w*")+")"),ATTR:RegExp("^"+$b),PSEUDO:RegExp("^"+lb),POS:/:(even|odd|eq|gt|lt|nth|first|last)(?:\([\x20\t\r\n\f]*((?:-\d)?\d*)[\x20\t\r\n\f]*\)|)(?=[^-]|$)/i,CHILD:RegExp("^:(only|nth|first|last)-child(?:\\([\\x20\\t\\r\\n\\f]*(even|odd|(([+-]|)(\\d*)n|)[\\x20\\t\\r\\n\\f]*(?:([+-]|)[\\x20\\t\\r\\n\\f]*(\\d+)|))[\\x20\\t\\r\\n\\f]*\\)|)",
"i"),needsContext:RegExp("^[\\x20\\t\\r\\n\\f]*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\\([\\x20\\t\\r\\n\\f]*((?:-\\d)?\\d*)[\\x20\\t\\r\\n\\f]*\\)|)(?=[^-]|$)","i")
},aa=function(b){
var c=T.createElement("div");
try{
return b(c)
}catch(d){
return!1
}finally{

}
},cd=aa(function(b){
return b.appendChild(T.createComment("")),!b.getElementsByTagName("*").length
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
b.id=I+0;
b.innerHTML="<a name='"+I+"'></a><div name='"+I+"'></div>";
S.insertBefore(b,S.firstChild);
var c=T.getElementsByName&&
T.getElementsByName(I).length===2+T.getElementsByName(I+0).length;
return ib=!T.getElementById(I),S.removeChild(b),c
});
try{
na.call(S.childNodes,0)[0].nodeType
}catch(Pd){
na=function(b){
for(var c,d=[];
c=this[b];
b++)d.push(c);
return d
}
}E.matches=function(b,c){
return E(b,null,null,c)
};
E.matchesSelector=function(b,c){
return 0<E(c,null,null,[b]).length
};
Oa=E.getText=function(b){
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
Ha=E.isXML=function(b){
return(b=b&&(b.ownerDocument||b).documentElement)?"HTML"!==b.nodeName:!1
};
Qb=E.contains=S.contains?function(b,c){
var d=9===b.nodeType?b.documentElement:b,j=c&&c.parentNode;
return b===j||!(!j||!(1===j.nodeType&&d.contains&&d.contains(j)))
}:S.compareDocumentPosition?function(b,c){
return c&&!!(b.compareDocumentPosition(c)&16)
}:function(b,c){
for(;
c=c.parentNode;
)if(c===b)return!0;

return!1
};
E.attr=function(b,c){
var d,j=Ha(b);
return j||(c=c.toLowerCase()),(d=J.attrHandle[c])?d(b):j||ed?b.getAttribute(c):(d=b.getAttributeNode(c),d?"boolean"==typeof b[c]?b[c]?c:null:d.specified?d.value:null:null)
};
J=E.selectors={
cacheLength:50,createPseudo:U,match:Ka,attrHandle:dd?{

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
for(var j,e=[],g=0;
j=d[g];
g++)1===j.nodeType&&e.push(j);
return e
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
return b[1]=b[1].toLowerCase(),"nth"===b[1]?(b[2]||E.error(b[0]),b[3]=+(b[3]?b[4]+(b[5]||1):
2*("even"===b[2]||"odd"===b[2])),b[4]=+(b[6]+b[7]||"odd"===b[2])):b[2]&&E.error(b[0]),b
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
var c=Yb[I][b];
return c||(c=Yb(b,RegExp("(^|[\\x20\\t\\r\\n\\f])"+b+"([\\x20\\t\\r\\n\\f]|$)"))),function(b){
return c.test(b.className||"undefined"!==typeof b.getAttribute&&b.getAttribute("class")||"")
}
},ATTR:function(b,c,d){
return function(j){
j=E.attr(j,b);
return null==j?"!="===c:c?(j+="","="===
c?j===d:"!="===c?j!==d:"^="===c?d&&0===j.indexOf(d):"*="===c?d&&-1<j.indexOf(d):"$="===c?d&&j.substr(j.length-d.length)===d:"~="===c?-1<(" "+j+" ").indexOf(d):"|="===c?j===d||j.substr(0,d.length+1)===d+"-":!1):!0
}
},CHILD:function(b,c,d,j){
return"nth"===b?function(b){
var c,e;
c=b.parentNode;
if(1===d&&0===j)return!0;
if(c){
e=0;
for(c=c.firstChild;
c&&!(1===c.nodeType&&(e++,b===c));
c=c.nextSibling);

}return e-=j,e===d||0===e%d&&0<=e/d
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
var d,j=J.pseudos[b]||J.setFilters[b.toLowerCase()]||E.error("unsupported pseudo: "+b);
return j[I]?j(c):1<j.length?(d=[b,b,"",c],J.setFilters.hasOwnProperty(b.toLowerCase())?U(function(b,d){
for(var e,g=j(b,c),f=g.length;
f--;
)e=Vb.call(b,g[f]),b[e]=!(d[e]=g[f])
}):function(b){
return j(b,0,d)
}):j
}
},pseudos:{
not:U(function(b){
var c=[],d=[],j=hb(b.replace(Ia,"$1"));

return j[I]?U(function(b,c,d,e){
e=j(b,null,e,[]);
for(var g=b.length;
g--;
)if(d=e[g])b[g]=!(c[g]=d)
}):function(b,e,g){
return c[0]=b,j(c,null,g,d),!d.pop()
}
}),has:U(function(b){
return function(c){
return 0<E(b,c).length
}
}),contains:U(function(b){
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
return!J.pseudos.empty(b)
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
jb=S.compareDocumentPosition?function(b,c){
return b===c?(ua=!0,0):(!b.compareDocumentPosition||!c.compareDocumentPosition?b.compareDocumentPosition:b.compareDocumentPosition(c)&4)?-1:1
}:function(b,c){
if(b===c)return ua=
!0,0;
if(b.sourceIndex&&c.sourceIndex)return b.sourceIndex-c.sourceIndex;
var d,j,e=[],g=[];
d=b.parentNode;
j=c.parentNode;
var f=d;
if(d===j)return Ja(b,c);
if(!d)return-1;
if(!j)return 1;
for(;
f;
)e.unshift(f),f=f.parentNode;
for(f=j;
f;
)g.unshift(f),f=f.parentNode;
d=e.length;
j=g.length;
for(f=0;
f<d&&f<j;
f++)if(e[f]!==g[f])return Ja(e[f],g[f]);
return f===d?Ja(b,g[f],-1):Ja(e[f],c,1)
};
[0,0].sort(jb);
Xb=!ua;
E.uniqueSort=function(b){
var c,d=1;
ua=Xb;
b.sort(jb);
if(ua)for(;
c=b[d];
d++)c===b[d-1]&&b.splice(d--,1);

return b
};
E.error=function(b){
throw Error("Syntax error, unrecognized expression: "+b);

};
hb=E.compile=function(b,c){
var d,j=[],e=[],g=Zb[I][b];
if(!g){
c||(c=La(b));
for(d=c.length;
d--;
)g=fb(c[d]),g[I]?j.push(g):e.push(g);
var f=0<j.length,m=0<e.length,l=function(b,c,d,g,x){
var q,n,C=[],r=0,p="0",s=b&&[],K=null!=x,t=Na,L=b||m&&J.find.TAG("*",x&&c.parentNode||c),u=ta+=null==t?1:Math.E;
for(K&&(Na=c!==T&&c,bb=l.el);
null!=(x=L[p]);
p++){
if(m&&x){
for(q=0;
n=e[q];
q++)if(n(x,c,d)){
g.push(x);
break
}K&&(ta=u,bb=
++l.el)
}f&&((x=!n&&x)&&r--,b&&s.push(x))
}r+=p;
if(f&&p!==r){
for(q=0;
n=j[q];
q++)n(s,C,c,d);
if(b){
if(0<r)for(;
p--;
)!s[p]&&!C[p]&&(C[p]=Zc.call(g));
C=Ma(C)
}ma.apply(g,C);
K&&!b&&0<C.length&&1<r+j.length&&E.uniqueSort(g)
}return K&&(ta=u,Na=t),s
};
d=(l.el=0,f?U(l):l);
g=Zb(b,d)
}return g
};
if(T.querySelectorAll){
var ac,gd=ab,hd=/'|\\/g,id=/\=[\x20\t\r\n\f]*([^'"\]]*)[\x20\t\r\n\f]*\]/g,V=[":focus"],Pa=[":active",":focus"],Qa=S.matchesSelector||S.mozMatchesSelector||S.webkitMatchesSelector||S.oMatchesSelector||
S.msMatchesSelector;
aa(function(b){
b.innerHTML="<select><option selected=''></option></select>";
b.querySelectorAll("[selected]").length||V.push("\\[[\\x20\\t\\r\\n\\f]*(?:checked|disabled|ismap|multiple|readonly|selected|value)");
b.querySelectorAll(":checked").length||V.push(":checked")
});
aa(function(b){
b.innerHTML="<p test=''></p>";
b.querySelectorAll("[test^='']").length&&V.push("[*^$]=[\\x20\\t\\r\\n\\f]*(?:\"\"|'')");
b.innerHTML="<input type='hidden'/>";
b.querySelectorAll(":enabled").length||V.push(":enabled",
":disabled")
});
V=RegExp(V.join("|"));
ab=function(b,c,d,j,e){
if(!j&&!e&&(!V||!V.test(b))){
var g,f,m=!0,l=I;
f=c;
g=9===c.nodeType&&b;
if(1===c.nodeType&&"object"!==c.nodeName.toLowerCase()){
g=La(b);
(m=c.getAttribute("id"))?l=m.replace(hd,"\\$&"):c.setAttribute("id",l);
l="[id='"+l+"'] ";
for(f=g.length;
f--;
)g[f]=l+g[f].join("");
f=gb.test(b)&&c.parentNode||c;
g=g.join(",")
}if(g)try{
return ma.apply(d,na.call(f.querySelectorAll(g),0)),d
}catch(q){

}finally{
m||c.removeAttribute("id")
}
}return gd(b,c,d,j,e)
};
Qa&&
(aa(function(b){
ac=Qa.call(b,"div");
try{
Qa.call(b,"[test!='']:sizzle"),Pa.push("!=",lb)
}catch(c){

}
}),Pa=RegExp(Pa.join("|")),E.matchesSelector=function(b,c){
c=c.replace(id,"='$1']");
if(!Ha(b)&&!Pa.test(c)&&(!V||!V.test(c)))try{
var d=Qa.call(b,c);
if(d||ac||b.document&&11!==b.document.nodeType)return d
}catch(j){

}return 0<E(c,null,null,[b]).length
})
}J.pseudos.nth=J.pseudos.eq;
J.filters=Wb.prototype=J.pseudos;
J.setFilters=new Wb;
E.attr=g.attr;
g.find=E;
g.expr=E.selectors;
g.expr[":"]=g.expr.pseudos;
g.unique=
E.uniqueSort;
g.text=E.getText;
g.isXMLDoc=E.isXML;
g.contains=E.contains;
var jd=/Until$/,kd=/^(?:parents|prev(?:Until|All))/,tc=/^.[^:#\[\.,]*$/,bc=g.expr.match.needsContext,ld={
children:!0,contents:!0,next:!0,prev:!0
};
g.fn.extend({
find:function(b){
var c,d,j,e,f,m,l=this;
if("string"!=typeof b)return g(b).filter(function(){
c=0;
for(d=l.length;
c<d;
c++)if(g.contains(l[c],this))return!0
});
m=this.pushStack("","find",b);
c=0;
for(d=this.length;
c<d;
c++)if(j=m.length,g.find(b,this[c],m),0<c)for(e=j;
e<m.length;
e++)for(f=
0;
f<j;
f++)if(m[f]===m[e]){
m.splice(e--,1);
break
}return m
},has:function(b){
var c,d=g(b,this),j=d.length;
return this.filter(function(){
for(c=0;
c<j;
c++)if(g.contains(this,d[c]))return!0
})
},not:function(b){
return this.pushStack(j(this,b,!1),"not",b)
},filter:function(b){
return this.pushStack(j(this,b,!0),"filter",b)
},is:function(b){
return!!b&&("string"==typeof b?bc.test(b)?0<=g(b,this.context).index(this[0]):0<g.filter(b,this).length:0<this.filter(b).length)
},closest:function(b,c){
for(var d,j=0,e=this.length,
f=[],m=bc.test(b)||"string"!=typeof b?g(b,c||this.context):0;
j<e;
j++)for(d=this[j];
d&&d.ownerDocument&&d!==c&&11!==d.nodeType;
){
if(m?-1<m.index(d):g.find.matchesSelector(d,b)){
f.push(d);
break
}d=d.parentNode
}return f=1<f.length?g.unique(f):f,this.pushStack(f,"closest",b)
},index:function(b){
return b?"string"==typeof b?g.inArray(this[0],g(b)):g.inArray(b.jquery?b[0]:b,this):this[0]&&this[0].parentNode?this.prevAll().length:-1
},add:function(b,c){
var d="string"==typeof b?g(b,c):g.makeArray(b&&b.nodeType?
[b]:b),j=g.merge(this.get(),d);
return this.pushStack(p(d[0])||p(j[0])?j:g.unique(j))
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
return n(b,"nextSibling")
},prev:function(b){
return n(b,"previousSibling")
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
g.fn[b]=function(d,j){
var e=g.map(this,c,d);
return jd.test(b)||
(j=d),j&&"string"==typeof j&&(e=g.filter(j,e)),e=1<this.length&&!ld[b]?g.unique(e):e,1<this.length&&kd.test(b)&&(e=e.reverse()),this.pushStack(e,b,W.call(arguments).join(","))
}
});
g.extend({
filter:function(b,c,d){
return d&&(b=":not("+b+")"),1===c.length?g.find.matchesSelector(c[0],b)?[c[0]]:[]:g.find.matches(b,c)
},dir:function(b,d,j){
var e=[];
for(b=b[d];
b&&9!==b.nodeType&&(j===c||1!==b.nodeType||!g(b).is(j));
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
}>\s*$/g,R={
option:[1,"<select multiple='multiple'>","</select>"],legend:[1,"<fieldset>","</fieldset>"],thead:[1,"<table>","</table>"],tr:[2,"<table><tbody>","</tbody></table>"],td:[3,"<table><tbody><tr>","</tr></tbody></table>"],col:[2,"<table><tbody></tbody><colgroup>","</colgroup></table>"],area:[1,"<map>","</map>"],_default:[0,"",""]
},fc=m(y),ob=fc.appendChild(y.createElement("div"));
R.optgroup=
R.option;
R.tbody=R.tfoot=R.colgroup=R.caption=R.thead;
R.th=R.td;
g.support.htmlSerialize||(R._default=[1,"X<div>","</div>"]);
g.fn.extend({
text:function(b){
return g.access(this,function(b){
return b===c?g.text(this):this.empty().append((this[0]&&this[0].ownerDocument||y).createTextNode(b))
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
if(!p(this[0]))return this.domManip(arguments,!1,function(b){
this.parentNode.insertBefore(b,this)
});
if(arguments.length){
var b=g.clean(arguments);
return this.pushStack(g.merge(b,
this),"before",this.selector)
}
},after:function(){
if(!p(this[0]))return this.domManip(arguments,!1,function(b){
this.parentNode.insertBefore(b,this.nextSibling)
});
if(arguments.length){
var b=g.clean(arguments);
return this.pushStack(g.merge(this,b),"after",this.selector)
}
},remove:function(b,c){
for(var d,j=0;
null!=(d=this[j]);
j++)if(!b||g.filter(b,[d]).length)!c&&1===d.nodeType&&(g.cleanData(d.getElementsByTagName("*")),g.cleanData([d])),d.parentNode&&d.parentNode.removeChild(d);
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

},j=0,e=this.length;
if(b===c)return 1===d.nodeType?d.innerHTML.replace(md,""):c;
if("string"==typeof b&&!pd.test(b)&&(g.support.htmlSerialize||!nb.test(b))&&(g.support.leadingWhitespace||!mb.test(b))&&
!R[(dc.exec(b)||["",""])[1].toLowerCase()]){
b=b.replace(cc,"<$1></$2>");
try{
for(;
j<e;
j++)d=this[j]||{

},1===d.nodeType&&(g.cleanData(d.getElementsByTagName("*")),d.innerHTML=b);
d=0
}catch(f){

}
}d&&this.empty().append(b)
},null,b,arguments.length)
},replaceWith:function(b){
return p(this[0])?this.length?this.pushStack(g(g.isFunction(b)?b():b),"replaceWith",b):this:g.isFunction(b)?this.each(function(c){
var d=g(this),j=d.html();
d.replaceWith(b.call(this,c,j))
}):("string"!=typeof b&&(b=g(b).detach()),this.each(function(){
var c=
this.nextSibling,d=this.parentNode;
g(this).remove();
c?g(c).before(b):g(d).append(b)
}))
},detach:function(b){
return this.remove(b,!0)
},domManip:function(b,d,j){
b=[].concat.apply([],b);
var e,f,m,l=0,q=b[0],n=[],r=this.length;
if(!g.support.checkClone&&1<r&&"string"==typeof q&&ec.test(q))return this.each(function(){
g(this).domManip(b,d,j)
});
if(g.isFunction(q))return this.each(function(e){
var f=g(this);
b[0]=q.call(this,e,d?f.html():c);
f.domManip(b,d,j)
});
if(this[0]){
e=g.buildFragment(b,this,n);
m=e.fragment;

f=m.firstChild;
1===m.childNodes.length&&(m=f);
if(f){
d=d&&g.nodeName(f,"tr");
for(e=e.cacheable||r-1;
l<r;
l++)j.call(d&&g.nodeName(this[l],"table")?this[l].getElementsByTagName("tbody")[0]||this[l].appendChild(this[l].ownerDocument.createElement("tbody")):this[l],l===e?m:g.clone(m,!0,!0))
}m=f=null;
n.length&&g.each(n,function(b,c){
c.src?g.ajax?g.ajax({
url:c.src,type:"GET",dataType:"script",async:!1,global:!1,"throws":!0
}):g.error("no ajax"):g.globalEval((c.text||c.textContent||c.innerHTML||"").replace(sd,
""));
c.parentNode&&c.parentNode.removeChild(c)
})
}return this
}
});
g.buildFragment=function(b,d,j){
var e,f,m,l=b[0];
return d=d||y,d=!d.nodeType&&d[0]||d,d=d.ownerDocument||d,1===b.length&&"string"==typeof l&&512>l.length&&d===y&&"<"===l.charAt(0)&&!qd.test(l)&&(g.support.checkClone||!ec.test(l))&&(g.support.html5Clone||!nb.test(l))&&(f=!0,e=g.fragments[l],m=e!==c),e||(e=d.createDocumentFragment(),g.clean(b,d,e,j),f&&(g.fragments[l]=m&&e)),{
fragment:e,cacheable:f
}
};
g.fragments={

};
g.each({
appendTo:"append",
prependTo:"prepend",insertBefore:"before",insertAfter:"after",replaceAll:"replaceWith"
},function(b,c){
g.fn[b]=function(d){
var j,e=0,f=[];
d=g(d);
var m=d.length;
j=1===this.length&&this[0].parentNode;
if((null==j||j&&11===j.nodeType&&1===j.childNodes.length)&&1===m)return d[c](this[0]),this;
for(;
e<m;
e++)j=(0<e?this.clone(!0):this).get(),g(d[e])[c](j),f=f.concat(j);
return this.pushStack(f,b,d.selector)
}
});
g.extend({
clone:function(b,c,d){
var j,e,f,m;
g.support.html5Clone||g.isXMLDoc(b)||!nb.test("<"+b.nodeName+
">")?m=b.cloneNode(!0):(ob.innerHTML=b.outerHTML,ob.removeChild(m=ob.firstChild));
if((!g.support.noCloneEvent||!g.support.noCloneChecked)&&(1===b.nodeType||11===b.nodeType)&&!g.isXMLDoc(b)){
r(b,m);
j=s(b);
e=s(m);
for(f=0;
j[f];
++f)e[f]&&r(j[f],e[f])
}if(c&&(q(b,m),d)){
j=s(b);
e=s(m);
for(f=0;
j[f];
++f)q(j[f],e[f])
}return m
},clean:function(b,c,d,j){
var e,f,l,q,n,r,p,s=c===y&&fc,u=[];
if(!c||"undefined"==typeof c.createDocumentFragment)c=y;
for(e=0;
null!=(l=b[e]);
e++)if("number"==typeof l&&(l+=""),l){
if("string"==
typeof l)if(od.test(l)){
s=s||m(c);
r=c.createElement("div");
s.appendChild(r);
l=l.replace(cc,"<$1></$2>");
f=(dc.exec(l)||["",""])[1].toLowerCase();
q=R[f]||R._default;
n=q[0];
for(r.innerHTML=q[1]+l+q[2];
n--;
)r=r.lastChild;
if(!g.support.tbody){
n=nd.test(l);
q="table"===f&&!n?r.firstChild&&r.firstChild.childNodes:"<table>"===q[1]&&!n?r.childNodes:[];
for(f=q.length-1;
0<=f;
--f)g.nodeName(q[f],"tbody")&&!q[f].childNodes.length&&q[f].parentNode.removeChild(q[f])
}!g.support.leadingWhitespace&&mb.test(l)&&r.insertBefore(c.createTextNode(mb.exec(l)[0]),
r.firstChild);
l=r.childNodes;
r.parentNode.removeChild(r)
}else l=c.createTextNode(l);
l.nodeType?u.push(l):g.merge(u,l)
}r&&(l=r=s=null);
if(!g.support.appendChecked)for(e=0;
null!=(l=u[e]);
e++)g.nodeName(l,"input")?t(l):"undefined"!=typeof l.getElementsByTagName&&g.grep(l.getElementsByTagName("input"),t);
if(d){
b=function(b){
if(!b.type||rd.test(b.type))return j?j.push(b.parentNode?b.parentNode.removeChild(b):b):d.appendChild(b)
};
for(e=0;
null!=(l=u[e]);
e++)if(!g.nodeName(l,"script")||!b(l))d.appendChild(l),
"undefined"!=typeof l.getElementsByTagName&&(p=g.grep(g.merge([],l.getElementsByTagName("script")),b),u.splice.apply(u,[e+1,0].concat(p)),e+=p.length)
}return u
},cleanData:function(b,c){
for(var d,j,e,f,m=0,l=g.expando,q=g.cache,n=g.support.deleteExpando,r=g.event.special;
null!=(e=b[m]);
m++)if(c||g.acceptData(e))if(d=(j=e[l])&&q[j]){
if(d.events)for(f in d.events)r[f]?g.event.remove(e,f):g.removeEvent(e,f,d.handle);
q[j]&&(delete q[j],n?delete e[l]:e.removeAttribute?e.removeAttribute(l):e[l]=null,g.deletedIds.push(j))
}
}
});

var Ra,ba;
g.uaMatch=function(b){
b=b.toLowerCase();
b=/(chrome)[ \/]([\w.]+)/.exec(b)||/(webkit)[ \/]([\w.]+)/.exec(b)||/(opera)(?:.*version|)[ \/]([\w.]+)/.exec(b)||/(msie) ([\w.]+)/.exec(b)||0>b.indexOf("compatible")&&/(mozilla)(?:.*? rv:([\w.]+)|)/.exec(b)||[];
return{
browser:b[1]||"",version:b[2]||"0"
}
};
Ra=g.uaMatch(yc.userAgent);
ba={

};
Ra.browser&&(ba[Ra.browser]=!0,ba.version=Ra.version);
ba.chrome?ba.webkit=!0:ba.webkit&&(ba.safari=!0);
g.browser=ba;
g.sub=function(){
function b(c,d){
return new b.fn.init(c,
d)
}g.extend(!0,b,this);
b.superclass=this;
b.fn=b.prototype=this();
b.fn.constructor=b;
b.sub=this.sub;
b.fn.init=function(d,j){
return j&&j instanceof g&&!(j instanceof b)&&(j=b(j)),g.fn.init.call(this,d,j,c)
};
b.fn.init.prototype=b.fn;
var c=b(y);
return b
};
var N,ka,la,pb=/alpha\([^)]*\)/i,td=/opacity=([^)]*)/,ud=/^(top|right|bottom|left)$/,vd=/^(none|table(?!-c[ea]).+)/,gc=/^margin/,uc=RegExp("^("+Ba+")(.*)$","i"),va=RegExp("^("+Ba+")(?!px)[a-z%]+$","i"),wd=RegExp("^([-+])=("+Ba+")","i"),Ua={

},xd={
position:"absolute",
visibility:"hidden",display:"block"
},hc={
letterSpacing:0,fontWeight:400
},da=["Top","Right","Bottom","Left"],ub=["Webkit","O","Moz","ms"],yd=g.fn.toggle;
g.fn.extend({
css:function(b,d){
return g.access(this,function(b,d,j){
return j!==c?g.style(b,d,j):g.css(b,d)
},b,d,1<arguments.length)
},show:function(){
return B(this,!0)
},hide:function(){
return B(this)
},toggle:function(b,c){
var d="boolean"==typeof b;
return g.isFunction(b)&&g.isFunction(c)?yd.apply(this,arguments):this.each(function(){
(d?b:A(this))?g(this).show():
g(this).hide()
})
}
});
g.extend({
cssHooks:{
opacity:{
get:function(b,c){
if(c){
var d=N(b,"opacity");
return""===d?"1":d
}
}
}
},cssNumber:{
fillOpacity:!0,fontWeight:!0,lineHeight:!0,opacity:!0,orphans:!0,widows:!0,zIndex:!0,zoom:!0
},cssProps:{
"float":g.support.cssFloat?"cssFloat":"styleFloat"
},style:function(b,d,j,e){
if(b&&!(3===b.nodeType||8===b.nodeType||!b.style)){
var f,m,l,q=g.camelCase(d),n=b.style;
d=g.cssProps[q]||(g.cssProps[q]=u(n,q));
l=g.cssHooks[d]||g.cssHooks[q];
if(j===c)return l&&"get"in l&&(f=l.get(b,
!1,e))!==c?f:n[d];
m=typeof j;
"string"===m&&(f=wd.exec(j))&&(j=(f[1]+1)*f[2]+parseFloat(g.css(b,d)),m="number");
if(!(null==j||"number"===m&&isNaN(j)))if("number"===m&&!g.cssNumber[q]&&(j+="px"),!l||!("set"in l)||(j=l.set(b,j,e))!==c)try{
n[d]=j
}catch(r){

}
}
},css:function(b,d,j,e){
var f,m,l,q=g.camelCase(d);
return d=g.cssProps[q]||(g.cssProps[q]=u(b.style,q)),l=g.cssHooks[d]||g.cssHooks[q],l&&"get"in l&&(f=l.get(b,!0,e)),f===c&&(f=N(b,d)),"normal"===f&&d in hc&&(f=hc[d]),j||e!==c?(m=parseFloat(f),j||
g.isNumeric(m)?m||0:f):f
},swap:function(b,c,d){
var j,e={

};
for(j in c)e[j]=b.style[j],b.style[j]=c[j];
d=d.call(b);
for(j in c)b.style[j]=e[j];
return d
}
});
b.getComputedStyle?N=function(c,d){
var j,e,f,m,l=b.getComputedStyle(c,null),q=c.style;
return l&&(j=l[d],""===j&&!g.contains(c.ownerDocument,c)&&(j=g.style(c,d)),va.test(j)&&gc.test(d)&&(e=q.width,f=q.minWidth,m=q.maxWidth,q.minWidth=q.maxWidth=q.width=j,j=l.width,q.width=e,q.minWidth=f,q.maxWidth=m)),j
}:y.documentElement.currentStyle&&(N=function(b,
c){
var d,j,e=b.currentStyle&&b.currentStyle[c],f=b.style;
return null==e&&f&&f[c]&&(e=f[c]),va.test(e)&&!ud.test(c)&&(d=f.left,j=b.runtimeStyle&&b.runtimeStyle.left,j&&(b.runtimeStyle.left=b.currentStyle.left),f.left="fontSize"===c?"1em":e,e=f.pixelLeft+"px",f.left=d,j&&(b.runtimeStyle.left=j)),""===e?"auto":e
});
g.each(["height","width"],function(b,c){
g.cssHooks[c]={
get:function(b,d,j){
if(d)return 0===b.offsetWidth&&vd.test(N(b,"display"))?g.swap(b,xd,function(){
return X(b,c,j)
}):X(b,c,j)
},set:function(b,
d,j){
return D(b,d,j?v(b,c,j,g.support.boxSizing&&"border-box"===g.css(b,"boxSizing")):0)
}
}
});
g.support.opacity||(g.cssHooks.opacity={
get:function(b,c){
return td.test((c&&b.currentStyle?b.currentStyle.filter:b.style.filter)||"")?0.01*parseFloat(RegExp.$1)+"":c?"1":""
},set:function(b,c){
var d=b.style,j=b.currentStyle,e=g.isNumeric(c)?"alpha(opacity="+100*c+")":"",f=j&&j.filter||d.filter||"";
d.zoom=1;
if(!(1<=c&&""===g.trim(f.replace(pb,""))&&d.removeAttribute&&(d.removeAttribute("filter"),j&&!j.filter)))d.filter=
pb.test(f)?f.replace(pb,e):f+" "+e
}
});
g(function(){
g.support.reliableMarginRight||(g.cssHooks.marginRight={
get:function(b,c){
return g.swap(b,{
display:"inline-block"
},function(){
if(c)return N(b,"marginRight")
})
}
});
!g.support.pixelPosition&&g.fn.position&&g.each(["top","left"],function(b,c){
g.cssHooks[c]={
get:function(b,d){
if(d){
var j=N(b,c);
return va.test(j)?g(b).position()[c]+"px":j
}
}
}
})
});
g.expr&&g.expr.filters&&(g.expr.filters.hidden=function(b){
return 0===b.offsetWidth&&0===b.offsetHeight||!g.support.reliableHiddenOffsets&&
"none"===(b.style&&b.style.display||N(b,"display"))
},g.expr.filters.visible=function(b){
return!g.expr.filters.hidden(b)
});
g.each({
margin:"",padding:"",border:"Width"
},function(b,c){
g.cssHooks[b+c]={
expand:function(d){
var j="string"==typeof d?d.split(" "):[d],e={

};
for(d=0;
4>d;
d++)e[b+da[d]+c]=j[d]||j[d-2]||j[0];
return e
}
};
gc.test(b)||(g.cssHooks[b+c].set=D)
});
var zd=/%20/g,vc=/\[\]$/,ic=/\r?\n/g,Ad=/^(?:color|date|datetime|datetime-local|email|hidden|month|number|password|range|search|tel|text|time|url|week)$/i,
Bd=/^(?:select|textarea)/i;
g.fn.extend({
serialize:function(){
return g.param(this.serializeArray())
},serializeArray:function(){
return this.map(function(){
return this.elements?g.makeArray(this.elements):this
}).filter(function(){
return this.name&&!this.disabled&&(this.checked||Bd.test(this.nodeName)||Ad.test(this.type))
}).map(function(b,c){
var d=g(this).val();
return null==d?null:g.isArray(d)?g.map(d,function(b){
return{
name:c.name,value:b.replace(ic,"\r\n")
}
}):{
name:c.name,value:d.replace(ic,"\r\n")
}
}).get()
}
});

g.param=function(b,d){
var j,e=[],f=function(b,c){
c=g.isFunction(c)?c():null==c?"":c;
e[e.length]=encodeURIComponent(b)+"="+encodeURIComponent(c)
};
d===c&&(d=g.ajaxSettings&&g.ajaxSettings.traditional);
if(g.isArray(b)||b.jquery&&!g.isPlainObject(b))g.each(b,function(){
f(this.name,this.value)
});
else for(j in b)G(j,b[j],d,f);
return e.join("&").replace(zd,"+")
};
var oa,ja,Cd=/#.*$/,Dd=/^(.*?):[ \t]*([^\r\n]*)\r?$/mg,Ed=/^(?:GET|HEAD)$/,Fd=/^\/\//,jc=/\?/,Gd=/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi,
Hd=/([?&])_=[^&]*/,kc=/^([\w\+\.\-]+:)(?:\/\/([^\/?#:]*)(?::(\d+)|)|)/,lc=g.fn.load,Va={

},mc={

},nc=["*/"]+["*"];
try{
ja=xc.href
}catch(Qd){
ja=y.createElement("a"),ja.href="",ja=ja.href
}oa=kc.exec(ja.toLowerCase())||[];
g.fn.load=function(b,d,j){
if("string"!=typeof b&&lc)return lc.apply(this,arguments);
if(!this.length)return this;
var e,f,m,l=this,q=b.indexOf(" ");
return 0<=q&&(e=b.slice(q,b.length),b=b.slice(0,q)),g.isFunction(d)?(j=d,d=c):d&&"object"==typeof d&&(f="POST"),g.ajax({
url:b,type:f,dataType:"html",
data:d,complete:function(b,c){
j&&l.each(j,m||[b.responseText,c,b])
}
}).done(function(b){
m=arguments;
l.html(e?g("<div>").append(b.replace(Gd,"")).find(e):b)
}),this
};
g.each("ajaxStart ajaxStop ajaxComplete ajaxError ajaxSuccess ajaxSend".split(" "),function(b,c){
g.fn[c]=function(b){
return this.on(c,b)
}
});
g.each(["get","post"],function(b,d){
g[d]=function(b,j,e,f){
return g.isFunction(j)&&(f=f||e,e=j,j=c),g.ajax({
type:d,url:b,data:j,success:e,dataType:f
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
return c?wb(b,g.ajaxSettings):(c=b,b=g.ajaxSettings),wb(b,c),b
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
"* text":b.String,"text html":!0,"text json":g.parseJSON,"text xml":g.parseXML
},flatOptions:{
context:!0,url:!0
}
},ajaxPrefilter:vb(Va),ajaxTransport:vb(mc),ajax:function(b,d){
function j(b,d,m,n){
var p,x,C,K,L,B=d;
if(2!==E){
E=2;
q&&clearTimeout(q);
l=c;
f=n||"";
F.readyState=0<b?4:0;
if(m){
K=s;
n=F;
var D,P,Y,H,J=K.contents,I=K.dataTypes,M=K.responseFields;
for(P in M)P in m&&(n[M[P]]=m[P]);
for(;
"*"===I[0];
)I.shift(),
D===c&&(D=K.mimeType||n.getResponseHeader("content-type"));
if(D)for(P in J)if(J[P]&&J[P].test(D)){
I.unshift(P);
break
}if(I[0]in m)Y=I[0];
else{
for(P in m){
if(!I[0]||K.converters[P+" "+I[0]]){
Y=P;
break
}H||(H=P)
}Y=Y||H
}K=m=Y?(Y!==I[0]&&I.unshift(Y),m[Y]):void 0
}if(200<=b&&300>b||304===b)if(s.ifModified&&(L=F.getResponseHeader("Last-Modified"),L&&(g.lastModified[e]=L),L=F.getResponseHeader("Etag"),L&&(g.etag[e]=L)),304===b)B="notmodified",p=!0;
else{
var G;
a:{
p=s;
x=K;
var N,B=p.dataTypes.slice();
m=B[0];
D=
{

};
P=0;
p.dataFilter&&(x=p.dataFilter(x,p.dataType));
if(B[1])for(G in p.converters)D[G.toLowerCase()]=p.converters[G];
for(;
C=B[++P];
)if("*"!==C){
if("*"!==m&&m!==C){
G=D[m+" "+C]||D["* "+C];
if(!G)for(N in D)if(L=N.split(" "),L[1]===C&&(G=D[m+" "+L[0]]||D["* "+L[0]])){
!0===G?G=D[N]:!0!==D[N]&&(C=L[0],B.splice(P--,0,C));
break
}if(!0!==G)if(G&&p["throws"])x=G(x);
else try{
x=G(x)
}catch(O){
G={
state:"parsererror",error:G?O:"No conversion from "+m+" to "+C
};
break a
}
}m=C
}G={
state:"success",data:x
}
}p=G;
B=p.state;

x=p.data;
C=p.error;
p=!C
}else if(C=B,!B||b)B="error",0>b&&(b=0);
F.status=b;
F.statusText=(d||B)+"";
p?v.resolveWith(t,[x,B,F]):v.rejectWith(t,[F,B,C]);
F.statusCode(y);
y=c;
r&&u.trigger("ajax"+(p?"Success":"Error"),[F,s,p?x:C]);
A.fireWith(t,[F,B]);
r&&(u.trigger("ajaxComplete",[F,s]),--g.active||g.event.trigger("ajaxStop"))
}
}"object"==typeof b&&(d=b,b=c);
d=d||{

};
var e,f,m,l,q,n,r,p,s=g.ajaxSetup({

},d),t=s.context||s,u=t!==s&&(t.nodeType||t instanceof g)?g(t):g.event,v=g.Deferred(),A=g.Callbacks("once memory"),
y=s.statusCode||{

},B={

},D={

},E=0,H="canceled",F={
readyState:0,setRequestHeader:function(b,c){
if(!E){
var d=b.toLowerCase();
b=D[d]=D[d]||b;
B[b]=c
}return this
},getAllResponseHeaders:function(){
return 2===E?f:null
},getResponseHeader:function(b){
var d;
if(2===E){
if(!m)for(m={

};
d=Dd.exec(f);
)m[d[1].toLowerCase()]=d[2];
d=m[b.toLowerCase()]
}return d===c?null:d
},overrideMimeType:function(b){
return E||(s.mimeType=b),this
},abort:function(b){
return b=b||H,l&&l.abort(b),j(0,b),this
}
};
v.promise(F);
F.success=F.done;

F.error=F.fail;
F.complete=A.add;
F.statusCode=function(b){
if(b){
var c;
if(2>E)for(c in b)y[c]=[y[c],b[c]];
else c=b[F.status],F.always(c)
}return this
};
s.url=((b||s.url)+"").replace(Cd,"").replace(Fd,oa[1]+"//");
s.dataTypes=g.trim(s.dataType||"*").toLowerCase().split(ea);
null==s.crossDomain&&(n=kc.exec(s.url.toLowerCase())||!1,s.crossDomain=n&&n.join(":")+(n[3]?"":"http:"===n[1]?80:443)!==oa.join(":")+(oa[3]?"":"http:"===oa[1]?80:443));
s.data&&s.processData&&"string"!=typeof s.data&&(s.data=g.param(s.data,
s.traditional));
wa(Va,s,d,F);
if(2===E)return F;
r=s.global;
s.type=s.type.toUpperCase();
s.hasContent=!Ed.test(s.type);
r&&0===g.active++&&g.event.trigger("ajaxStart");
if(!s.hasContent&&(s.data&&(s.url+=(jc.test(s.url)?"&":"?")+s.data,delete s.data),e=s.url,!1===s.cache)){
n=g.now();
var J=s.url.replace(Hd,"$1_="+n);
s.url=J+(J===s.url?(jc.test(s.url)?"&":"?")+"_="+n:"")
}(s.data&&s.hasContent&&!1!==s.contentType||d.contentType)&&F.setRequestHeader("Content-Type",s.contentType);
s.ifModified&&(e=e||s.url,
g.lastModified[e]&&F.setRequestHeader("If-Modified-Since",g.lastModified[e]),g.etag[e]&&F.setRequestHeader("If-None-Match",g.etag[e]));
F.setRequestHeader("Accept",s.dataTypes[0]&&s.accepts[s.dataTypes[0]]?s.accepts[s.dataTypes[0]]+("*"!==s.dataTypes[0]?", "+nc+";
 q=0.01":""):s.accepts["*"]);
for(p in s.headers)F.setRequestHeader(p,s.headers[p]);
if(!s.beforeSend||!1!==s.beforeSend.call(t,F,s)&&2!==E){
H="abort";
for(p in{
success:1,error:1,complete:1
})F[p](s[p]);
if(l=wa(mc,s,d,F)){
F.readyState=1;
r&&u.trigger("ajaxSend",
[F,s]);
s.async&&0<s.timeout&&(q=setTimeout(function(){
F.abort("timeout")
},s.timeout));
try{
E=1,l.send(B,j)
}catch(I){
if(2>E)j(-1,I);
else throw I;

}
}else j(-1,"No Transport");
return F
}return F.abort()
},active:0,lastModified:{

},etag:{

}
});
var oc=[],Id=/\?/,Sa=/(=)\?(?=&|$)|\?\?/,Jd=g.now();
g.ajaxSetup({
jsonp:"callback",jsonpCallback:function(){
var b=oc.pop()||g.expando+"_"+Jd++;
return this[b]=!0,b
}
});
g.ajaxPrefilter("json jsonp",function(d,j,e){
var f,m,l,q=d.data,n=d.url,r=!1!==d.jsonp,s=r&&Sa.test(n),
p=r&&!s&&"string"==typeof q&&!(d.contentType||"").indexOf("application/x-www-form-urlencoded")&&Sa.test(q);
if("jsonp"===d.dataTypes[0]||s||p)return f=d.jsonpCallback=g.isFunction(d.jsonpCallback)?d.jsonpCallback():d.jsonpCallback,m=b[f],s?d.url=n.replace(Sa,"$1"+f):p?d.data=q.replace(Sa,"$1"+f):r&&(d.url+=(Id.test(n)?"&":"?")+d.jsonp+"="+f),d.converters["script json"]=function(){
return l||g.error(f+" was not called"),l[0]
},d.dataTypes[0]="json",b[f]=function(){
l=arguments
},e.always(function(){
b[f]=
m;
d[f]&&(d.jsonpCallback=j.jsonpCallback,oc.push(f));
l&&g.isFunction(m)&&m(l[0]);
l=m=c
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
var d,j=
y.head||y.getElementsByTagName("head")[0]||y.documentElement;
return{
send:function(e,f){
d=y.createElement("script");
d.async="async";
b.scriptCharset&&(d.charset=b.scriptCharset);
d.src=b.url;
d.onload=d.onreadystatechange=function(b,e){
if(e||!d.readyState||/loaded|complete/.test(d.readyState))d.onload=d.onreadystatechange=null,j&&d.parentNode&&j.removeChild(d),d=c,e||f(200,"success")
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
g.ajaxSettings.xhr=b.ActiveXObject?function(){
var c;
if(!(c=!this.isLocal&&xb()))a:{
try{
c=new b.ActiveXObject("Microsoft.XMLHTTP");
break a
}catch(d){

}c=void 0
}return c
}:xb;
var rb=g.ajaxSettings.xhr();
g.extend(g.support,{
ajax:!!rb,cors:!!rb&&"withCredentials"in rb
});
g.support.ajax&&g.ajaxTransport(function(d){
if(!d.crossDomain||g.support.cors){
var j;
return{
send:function(e,f){
var m,l,q=d.xhr();
d.username?q.open(d.type,d.url,d.async,d.username,d.password):q.open(d.type,d.url,d.async);
if(d.xhrFields)for(l in d.xhrFields)q[l]=
d.xhrFields[l];
d.mimeType&&q.overrideMimeType&&q.overrideMimeType(d.mimeType);
!d.crossDomain&&!e["X-Requested-With"]&&(e["X-Requested-With"]="XMLHttpRequest");
try{
for(l in e)q.setRequestHeader(l,e[l])
}catch(n){

}q.send(d.hasContent&&d.data||null);
j=function(b,e){
var l,n,r,s,p;
try{
if(j&&(e||4===q.readyState))if(j=c,m&&(q.onreadystatechange=g.noop,qb&&delete pa[m]),e)4!==q.readyState&&q.abort();
else{
l=q.status;
r=q.getAllResponseHeaders();
s={

};
(p=q.responseXML)&&p.documentElement&&(s.xml=p);
try{
s.text=
q.responseText
}catch(t){

}try{
n=q.statusText
}catch(u){
n=""
}!l&&d.isLocal&&!d.crossDomain?l=s.text?200:404:1223===l&&(l=204)
}
}catch(K){
e||f(-1,K)
}s&&f(l,n,s,r)
};
d.async?4===q.readyState?setTimeout(j,0):(m=++Kd,qb&&(pa||(pa={

},g(b).unload(qb)),pa[m]=j),q.onreadystatechange=j):j()
},abort:function(){
j&&j(0,1)
}
}
}
});
var xa,Ta,Ld=/^(?:toggle|show|hide)$/,Md=RegExp("^(?:([-+])=|)("+Ba+")([a-z%]*)$","i"),Nd=/queueHooks$/,ya=[function(b,c,d){
var j,e,f,m,l,q,n=this,r=b.style,s={

},p=[],t=b.nodeType&&A(b);
d.queue||
(l=g._queueHooks(b,"fx"),null==l.unqueued&&(l.unqueued=0,q=l.empty.fire,l.empty.fire=function(){
l.unqueued||q()
}),l.unqueued++,n.always(function(){
n.always(function(){
l.unqueued--;
g.queue(b,"fx").length||l.empty.fire()
})
}));
1===b.nodeType&&("height"in c||"width"in c)&&(d.overflow=[r.overflow,r.overflowX,r.overflowY],"inline"===g.css(b,"display")&&"none"===g.css(b,"float")&&(!g.support.inlineBlockNeedsLayout||"inline"===ca(b.nodeName)?r.display="inline-block":r.zoom=1));
d.overflow&&(r.overflow="hidden",
g.support.shrinkWrapBlocks||n.done(function(){
r.overflow=d.overflow[0];
r.overflowX=d.overflow[1];
r.overflowY=d.overflow[2]
}));
for(j in c)e=c[j],Ld.exec(e)&&(delete c[j],e!==(t?"hide":"show")&&p.push(j));
if(e=p.length){
f=g._data(b,"fxshow")||g._data(b,"fxshow",{

});
t?g(b).show():n.done(function(){
g(b).hide()
});
n.done(function(){
var c;
g.removeData(b,"fxshow",!0);
for(c in s)g.style(b,c,s[c])
});
for(j=0;
j<e;
j++)c=p[j],m=n.createTween(c,t?f[c]:0),s[c]=f[c]||g.style(b,c),c in f||(f[c]=m.start,t&&(m.end=m.start,
m.start="width"===c||"height"===c?1:0))
}
}],qa={
"*":[function(b,c){
var d,j,e=this.createTween(b,c),f=Md.exec(c),m=e.cur(),l=+m||0,q=1,n=20;
if(f){
d=+f[2];
j=f[3]||(g.cssNumber[b]?"":"px");
if("px"!==j&&l){
l=g.css(e.elem,b,!0)||d||1;
do q=q||".5",l/=q,g.style(e.elem,b,l+j);
while(q!==(q=e.cur()/m)&&1!==q&&--n)
}e.unit=j;
e.start=l;
e.end=f[1]?l+(f[1]+1)*d:d
}return e
}]
};
g.Animation=g.extend(zb,{
tweener:function(b,c){
g.isFunction(b)?(c=b,b=["*"]):b=b.split(" ");
for(var d,j=0,e=b.length;
j<e;
j++)d=b[j],qa[d]=qa[d]||
[],qa[d].unshift(c)
},prefilter:function(b,c){
c?ya.unshift(b):ya.push(b)
}
});
g.Tween=O;
O.prototype={
constructor:O,init:function(b,c,d,j,e,f){
this.elem=b;
this.prop=d;
this.easing=e||"swing";
this.options=c;
this.start=this.now=this.cur();
this.end=j;
this.unit=f||(g.cssNumber[d]?"":"px")
},cur:function(){
var b=O.propHooks[this.prop];
return b&&b.get?b.get(this):O.propHooks._default.get(this)
},run:function(b){
var c,d=O.propHooks[this.prop];
return this.options.duration?this.pos=c=g.easing[this.easing](b,this.options.duration*
b,0,1,this.options.duration):this.pos=c=b,this.now=(this.end-this.start)*c+this.start,this.options.step&&this.options.step.call(this.elem,this.now,this),d&&d.set?d.set(this):O.propHooks._default.set(this),this
}
};
O.prototype.init.prototype=O.prototype;
O.propHooks={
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
O.propHooks.scrollTop=O.propHooks.scrollLeft={
set:function(b){
b.elem.nodeType&&b.elem.parentNode&&(b.elem[b.prop]=b.now)
}
};
g.each(["toggle","show","hide"],function(b,c){
var d=g.fn[c];
g.fn[c]=function(j,e,f){
return null==j||"boolean"==typeof j||!b&&g.isFunction(j)&&g.isFunction(e)?d.apply(this,arguments):this.animate(za(c,!0),j,e,f)
}
});
g.fn.extend({
fadeTo:function(b,c,d,j){
return this.filter(A).css("opacity",
0).show().end().animate({
opacity:c
},b,d,j)
},animate:function(b,c,d,j){
var e=g.isEmptyObject(b),f=g.speed(c,d,j);
c=function(){
var c=zb(this,g.extend({

},b),f);
e&&c.stop(!0)
};
return e||!1===f.queue?this.each(c):this.queue(f.queue,c)
},stop:function(b,d,j){
var e=function(b){
var c=b.stop;
delete b.stop;
c(j)
};
return"string"!=typeof b&&(j=d,d=b,b=c),d&&!1!==b&&this.queue(b||"fx",[]),this.each(function(){
var c=!0,d=null!=b&&b+"queueHooks",f=g.timers,m=g._data(this);
if(d)m[d]&&m[d].stop&&e(m[d]);
else for(d in m)m[d]&&
m[d].stop&&Nd.test(d)&&e(m[d]);
for(d=f.length;
d--;
)f[d].elem===this&&(null==b||f[d].queue===b)&&(f[d].anim.stop(j),c=!1,f.splice(d,1));
(c||!j)&&g.dequeue(this,b)
})
}
});
g.each({
slideDown:za("show"),slideUp:za("hide"),slideToggle:za("toggle"),fadeIn:{
opacity:"show"
},fadeOut:{
opacity:"hide"
},fadeToggle:{
opacity:"toggle"
}
},function(b,c){
g.fn[b]=function(b,d,j){
return this.animate(c,b,d,j)
}
});
g.speed=function(b,c,d){
var j=b&&"object"==typeof b?g.extend({

},b):{
complete:d||!d&&c||g.isFunction(b)&&b,duration:b,
easing:d&&c||c&&!g.isFunction(c)&&c
};
j.duration=g.fx.off?0:"number"==typeof j.duration?j.duration:j.duration in g.fx.speeds?g.fx.speeds[j.duration]:g.fx.speeds._default;
if(null==j.queue||!0===j.queue)j.queue="fx";
return j.old=j.complete,j.complete=function(){
g.isFunction(j.old)&&j.old.call(this);
j.queue&&g.dequeue(this,j.queue)
},j
};
g.easing={
linear:function(b){
return b
},swing:function(b){
return 0.5-Math.cos(b*Math.PI)/2
}
};
g.timers=[];
g.fx=O.prototype.init;
g.fx.tick=function(){
for(var b,c=g.timers,
d=0;
d<c.length;
d++)b=c[d],!b()&&c[d]===b&&c.splice(d--,1);
c.length||g.fx.stop()
};
g.fx.timer=function(b){
b()&&g.timers.push(b)&&!Ta&&(Ta=setInterval(g.fx.tick,g.fx.interval))
};
g.fx.interval=13;
g.fx.stop=function(){
clearInterval(Ta);
Ta=null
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
var pc=/^(?:body|html)$/i;
g.fn.offset=function(b){
if(arguments.length)return b===
c?this:this.each(function(c){
g.offset.setOffset(this,b,c)
});
var d,j,e,f,m,l,q,n={
top:0,left:0
},r=this[0],s=r&&r.ownerDocument;
if(s)return(j=s.body)===r?g.offset.bodyOffset(r):(d=s.documentElement,g.contains(d,r)?("undefined"!=typeof r.getBoundingClientRect&&(n=r.getBoundingClientRect()),e=Ab(s),f=d.clientTop||j.clientTop||0,m=d.clientLeft||j.clientLeft||0,l=e.pageYOffset||d.scrollTop,q=e.pageXOffset||d.scrollLeft,{
top:n.top+l-f,left:n.left+q-m
}):n)
};
g.offset={
bodyOffset:function(b){
var c=b.offsetTop,
d=b.offsetLeft;
return g.support.doesNotIncludeMarginInBodyOffset&&(c+=parseFloat(g.css(b,"marginTop"))||0,d+=parseFloat(g.css(b,"marginLeft"))||0),{
top:c,left:d
}
},setOffset:function(b,c,d){
var j=g.css(b,"position");
"static"===j&&(b.style.position="relative");
var e=g(b),f=e.offset(),m=g.css(b,"top"),l=g.css(b,"left"),q={

},n={

},r,s;
("absolute"===j||"fixed"===j)&&-1<g.inArray("auto",[m,l])?(n=e.position(),r=n.top,s=n.left):(r=parseFloat(m)||0,s=parseFloat(l)||0);
g.isFunction(c)&&(c=c.call(b,d,f));
null!=
c.top&&(q.top=c.top-f.top+r);
null!=c.left&&(q.left=c.left-f.left+s);
"using"in c?c.using.call(b,q):e.css(q)
}
};
g.fn.extend({
position:function(){
if(this[0]){
var b=this[0],c=this.offsetParent(),d=this.offset(),j=pc.test(c[0].nodeName)?{
top:0,left:0
}:c.offset();
return d.top-=parseFloat(g.css(b,"marginTop"))||0,d.left-=parseFloat(g.css(b,"marginLeft"))||0,j.top+=parseFloat(g.css(c[0],"borderTopWidth"))||0,j.left+=parseFloat(g.css(c[0],"borderLeftWidth"))||0,{
top:d.top-j.top,left:d.left-j.left
}
}
},offsetParent:function(){
return this.map(function(){
for(var b=
this.offsetParent||y.body;
b&&!pc.test(b.nodeName)&&"static"===g.css(b,"position");
)b=b.offsetParent;
return b||y.body
})
}
});
g.each({
scrollLeft:"pageXOffset",scrollTop:"pageYOffset"
},function(b,d){
var j=/Y/.test(d);
g.fn[b]=function(e){
return g.access(this,function(b,e,f){
var m=Ab(b);
if(f===c)return m?d in m?m[d]:m.document.documentElement[e]:b[e];
m?m.scrollTo(j?g(m).scrollLeft():f,j?f:g(m).scrollTop()):b[e]=f
},b,e,arguments.length,null)
}
});
g.each({
Height:"height",Width:"width"
},function(b,d){
g.each({
padding:"inner"+
b,content:d,"":"outer"+b
},function(j,e){
g.fn[e]=function(e,f){
var m=arguments.length&&(j||"boolean"!=typeof e),l=j||(!0===e||!0===f?"margin":"border");
return g.access(this,function(d,j,e){
var f;
return g.isWindow(d)?d.document.documentElement["client"+b]:9===d.nodeType?(f=d.documentElement,Math.max(d.body["scroll"+b],f["scroll"+b],d.body["offset"+b],f["offset"+b],f["client"+b])):e===c?g.css(d,j,e,l):g.style(d,j,e,l)
},d,m?e:c,m,null)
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
var l=document.createElement("object");

l.id="jukebox-flashstream-"+this.id;
l.setAttribute("type","application/x-shockwave-flash");
l.setAttribute("classid","clsid:d27cdb6e-ae6d-11cf-96b8-444553540000");
l.setAttribute("width","0");
l.setAttribute("height","0");
f.movie=d+"?x="+(Date.now?Date.now():+new Date);
f.flashvars=b.join("&amp;
");
for(e in f)b=document.createElement("param"),b.setAttribute("name",e),b.setAttribute("value",f[e]),l.appendChild(b);
c.outerHTML=l.outerHTML;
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
d,e,f=0,l=c.length;
f<l;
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
e++)if(!d._howls[e]._webAudio)for(var f=d._howls[e]._getSoundIds(),l=0;
l<f.length;
l++){
var p=d._howls[e]._soundById(f[l]);
p&&p._node&&(p._node.volume=p._volume*b)
}return d
}return d._volume
},mute:function(b){
var d=this||c;
d.ctx||n();
d._muted=b;
d.usingWebAudio&&(d.masterGain.gain.value=b?0:d._volume);
for(var e=0;
e<d._howls.length;
e++)if(!d._howls[e]._webAudio)for(var f=d._howls[e]._getSoundIds(),l=0;
l<f.length;
l++){
var p=d._howls[e]._soundById(f[l]);

p&&p._node&&(p._node.muted=b?!0:p._muted)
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
").replace(/^no$/,""),l=b._navigator&&b._navigator.userAgent.match(/OPR\/([0-6].)/g),l=l&&33>parseInt(l[0].split("/")[1],10);
b._codecs={
mp3:!(l||!f&&!d.canPlayType("audio/mp3;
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
var q,n;
if(this._format&&this._format[d])q=this._format[d];
else{
n=this._src[d];
if("string"!==typeof n){
this._emit("loaderror",null,"Non-string found in selected audio sources - ignoring.");
continue
}(q=/^data:audio\/([^;
,]+);
/i.exec(n))||(q=/\.([^.]+)$/.exec(n.split("?",1)[0]));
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
new e(this);
if(this._webAudio){
var s=this,t=s._src;
if(f[t])s._duration=f[t].duration,p(s);
else if(/^data:[^;
]+;
base64,/.test(t)){
b=atob(t.split(",")[1]);
d=new Uint8Array(b.length);
for(q=0;
q<b.length;
++q)d[q]=b.charCodeAt(q);
l(d.buffer,s)
}else{
var u=new XMLHttpRequest;
u.open("GET",t,!0);
u.responseType="arraybuffer";
u.onload=function(){
var b=(u.status+"")[0];
"0"!==b&&"2"!==b&&"3"!==b?s._emit("loaderror",null,"Failed loading audio file with status: "+
u.status+"."):l(u.response,s)
};
u.onerror=function(){
s._webAudio&&(s._html5=!0,s._webAudio=!1,s._sounds=[],delete f[t],s.load())
};
try{
u.send()
}catch(A){
u.onerror()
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
for(var l=0,n=0;
n<e._sounds.length;
n++)e._sounds[n]._paused&&
!e._sounds[n]._ended&&(l++,f=e._sounds[n]._id);
1===l?b=null:f=null
}
}var p=f?e._soundById(f):e._inactiveSound();
if(!p)return null;
f&&!b&&(b=p._sprite||"__default");
if("loaded"!==e._state&&!e._sprite[b])return e._queue.push({
event:"play",action:function(){
e.play(e._soundById(p._id)?p._id:void 0)
}
}),p._id;
if(f&&!p._paused)return d||setTimeout(function(){
e._emit("play",p._id)
},0),p._id;
e._webAudio&&c._autoResume();
var A=Math.max(0,0<p._seek?p._seek:e._sprite[b][0]/1E3),B=Math.max(0,(e._sprite[b][0]+e._sprite[b][1])/
1E3-A),D=1E3*B/Math.abs(p._rate);
p._paused=!1;
p._ended=!1;
p._sprite=b;
p._seek=A;
p._start=e._sprite[b][0]/1E3;
p._stop=(e._sprite[b][0]+e._sprite[b][1])/1E3;
p._loop=!(!p._loop&&!e._sprite[b][2]);
var v=p._node;
if(e._webAudio)f=function(){
e._refreshBuffer(p);
v.gain.setValueAtTime(p._muted||e._muted?0:p._volume,c.ctx.currentTime);
p._playStart=c.ctx.currentTime;
"undefined"===typeof v.bufferSource.start?p._loop?v.bufferSource.noteGrainOn(0,A,86400):v.bufferSource.noteGrainOn(0,A,B):p._loop?v.bufferSource.start(0,
A,86400):v.bufferSource.start(0,A,B);
Infinity!==D&&(e._endTimers[p._id]=setTimeout(e._ended.bind(e,p),D));
d||setTimeout(function(){
e._emit("play",p._id)
},0)
},l="running"===c.state,"loaded"===e._state&&l?f():(e.once(l?"load":"resume",f,l?p._id:null),e._clearTimer(p._id));
else{
var X=function(){
v.currentTime=A;
v.muted=p._muted||e._muted||c._muted||v.muted;
v.volume=p._volume*c.volume();
v.playbackRate=p._rate;
setTimeout(function(){
v.play();
Infinity!==D&&(e._endTimers[p._id]=setTimeout(e._ended.bind(e,
p),D));
d||e._emit("play",p._id)
},0)
},f="loaded"===e._state&&(window&&window.ejecta||!v.readyState&&c._navigator.isCocoonJS);
if(4===v.readyState||f)X();
else{
var ca=function(){
X();
v.removeEventListener(c._canPlayEvent,ca,!1)
};
v.addEventListener(c._canPlayEvent,ca,!1);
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
for(var e=d._getSoundIds(b),f=0;
f<e.length;
f++){
d._clearTimer(e[f]);
var l=d._soundById(e[f]);

if(l&&!l._paused&&(l._seek=d.seek(e[f]),l._rateSeek=0,l._paused=!0,d._stopFade(e[f]),l._node))if(d._webAudio){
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
for(var e=d._getSoundIds(b),f=0;
f<e.length;
f++){
d._clearTimer(e[f]);
var l=d._soundById(e[f]);
if(l&&(l._seek=l._start||0,l._rateSeek=0,l._paused=!0,l._ended=!0,d._stopFade(e[f]),l._node))if(d._webAudio){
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
for(var f=e._getSoundIds(d),l=0;
l<f.length;
l++){
var n=e._soundById(f[l]);
n&&(n._muted=b,e._webAudio&&n._node?n._node.gain.setValueAtTime(b?0:n._volume,c.ctx.currentTime):n._node&&(n._node.muted=c._muted?!0:b),e._emit("mute",n._id))
}return e
},volume:function(){
var b=
this,d=arguments,e,f;
if(0===d.length)return b._volume;
1===d.length||2===d.length&&"undefined"===typeof d[1]?0<=b._getSoundIds().indexOf(d[0])?f=parseInt(d[0],10):e=parseFloat(d[0]):2<=d.length&&(e=parseFloat(d[0]),f=parseInt(d[1],10));
var l;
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
n++)if(l=b._soundById(f[n]))l._volume=
e,d[2]||b._stopFade(f[n]),b._webAudio&&l._node&&!l._muted?l._node.gain.setValueAtTime(e,c.ctx.currentTime):l._node&&!l._muted&&(l._node.volume=e*c.volume()),b._emit("volume",l._id)
}else return(l=f?b._soundById(f):b._sounds[0])?l._volume:0;
return b
},fade:function(b,d,e,f){
var l=this,n=Math.abs(b-d),p=b>d?"out":"in",A=n/0.01,n=0<A?e/A:e;
4>n&&(A=Math.ceil(A/(4/n)),n=4);
if("loaded"!==l._state)return l._queue.push({
event:"fade",action:function(){
l.fade(b,d,e,f)
}
}),l;
l.volume(b,f);
for(var B=l._getSoundIds(f),
D=0;
D<B.length;
D++){
var v=l._soundById(B[D]);
if(v){
f||l._stopFade(B[D]);
if(l._webAudio&&!v._muted){
var X=c.ctx.currentTime,ca=X+e/1E3;
v._volume=b;
v._node.gain.setValueAtTime(b,X);
v._node.gain.linearRampToValueAtTime(d,ca)
}var G=b;
v._interval=setInterval(function(b,c){
0<A&&(G+="in"===p?0.01:-0.01);
G=Math.max(0,G);
G=Math.min(1,G);
G=Math.round(100*G)/100;
l._webAudio?("undefined"===typeof f&&(l._volume=G),c._volume=G):l.volume(G,b,!0);
G===d&&(clearInterval(c._interval),c._interval=null,l.volume(G,b),
l._emit("fade",b))
}.bind(l,B[D],v),n)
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
var b=this,d=arguments,e,f;
0===d.length?f=b._sounds[0]._id:1===d.length?0<=b._getSoundIds().indexOf(d[0])?f=parseInt(d[0],10):e=parseFloat(d[0]):2===d.length&&(e=parseFloat(d[0]),f=parseInt(d[1],10));
var l;
if("number"===typeof e){
if("loaded"!==
b._state)return b._queue.push({
event:"rate",action:function(){
b.rate.apply(b,d)
}
}),b;
"undefined"===typeof f&&(b._rate=e);
f=b._getSoundIds(f);
for(var n=0;
n<f.length;
n++)if(l=b._soundById(f[n])){
l._rateSeek=b.seek(f[n]);
l._playStart=b._webAudio?c.ctx.currentTime:l._playStart;
l._rate=e;
b._webAudio&&l._node&&l._node.bufferSource?l._node.bufferSource.playbackRate.value=e:l._node&&(l._node.playbackRate=e);
var p=b.seek(f[n]),p=1E3*((b._sprite[l._sprite][0]+b._sprite[l._sprite][1])/1E3-p)/Math.abs(l._rate);

if(b._endTimers[f[n]]||!l._paused)b._clearTimer(f[n]),b._endTimers[f[n]]=setTimeout(b._ended.bind(b,l),p);
b._emit("rate",l._id)
}
}else return(l=b._soundById(f))?l._rate:b._rate;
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
var l=b._soundById(f);
if(l)if("number"===typeof e&&0<=e){
var n=b.playing(f);
n&&b.pause(f,!0);
l._seek=e;
l._ended=!1;
b._clearTimer(f);
n&&b.play(f,!0);
!b._webAudio&&l._node&&(l._node.currentTime=e);
b._emit("seek",f)
}else return b._webAudio?(e=b.playing(f)?c.ctx.currentTime-l._playStart:0,l._seek+((l._rateSeek?l._rateSeek-l._seek:0)+e*Math.abs(l._rate))):l._node.currentTime;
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
var f={

},l=function(b,d){
c.ctx.decodeAudioData(b,function(b){
b&&0<d._sounds.length&&(f[d._src]=b,p(d,b))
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
var q=this._orientation;
c="number"!==typeof c?q[1]:c;
d="number"!==typeof d?q[2]:d;
e="number"!==typeof e?q[3]:e;
j="number"!==typeof j?q[4]:j;
m="number"!==typeof m?q[5]:m;
if("number"===typeof b)this._orientation=[b,c,d,e,j,m],this.ctx.listener.setOrientation(b,c,d,e,j,m);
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
for(var j=d._getSoundIds(c),m=0;
m<j.length;
m++){
var q=d._soundById(j[m]);
if(q)if("number"===typeof b)q._stereo=b,q._pos=[b,0,0],q._node&&(q._pannerAttr.panningModel="equalpower",(!q._panner||!q._panner.pan)&&e(q,n),"spatial"===n?q._panner.setPosition(b,0,0):q._panner.pan.value=b),d._emit("stereo",q._id);
else return q._stereo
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
for(var m=j._getSoundIds(n),q=0;
q<m.length;
q++){
var r=j._soundById(m[q]);
if(r)if("number"===typeof b)r._pos=[b,c,d],r._node&&((!r._panner||r._panner.pan)&&e(r,"spatial"),r._panner.setPosition(b,c,
d)),j._emit("pos",r._id);
else return r._pos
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
for(var m=j._getSoundIds(n),q=0;
q<m.length;
q++){
var r=j._soundById(m[q]);

if(r)if("number"===typeof b)r._orientation=[b,c,d],r._node&&(r._panner||(r._pos||(r._pos=j._pos||[0,0,-0.5]),e(r,"spatial")),r._panner.setOrientation(b,c,d)),j._emit("orientation",r._id);
else return r._orientation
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
for(var n=0;
n<d.length;
n++)if(b=this._soundById(d[n])){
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
var l=ig.$new("canvas");
l.width=b.width;
l.height=b.height;
var p=l.getContext("2d");
ig.System.SCALE.CRISP(l,p);
var u=ig.getVendorAttribute(p,"backingStorePixelRatio")||1;
ig.normalizeVendorAttribute(p,"getImageDataHD");
var A=b.width/u,B=b.height/u;
l.width=Math.ceil(A);
l.height=Math.ceil(B);
p.drawImage(b,0,0,A,B);
return 1===u?p.getImageData(c,d,e,f):p.getImageDataHD(c,d,e,f)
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
var l=d.requires[f];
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
for(f=0;
f<l.length;
f++)d=ig.modules[l[f]],(!d||!d.loaded)&&e.push(l[f]);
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
var l=c++;
d[l]=!0;
var p=function(){
d[l]&&(b.requestAnimationFrame(p,f),e())
};
b.requestAnimationFrame(p,f);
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
var e=!1,f=/xyz/.test(function(){
xyz
})?/\bparent\b/:/.*/,l=0;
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
}var m=this.prototype;
e=!0;

var q=new this;
e=!1;
for(var r in c)q[r]="function"==typeof c[r]&&"function"==typeof m[r]&&f.test(c[r])?function(b,c){
return function(){
var d=this.parent;
this.parent=m[b];
var e=c.apply(this,arguments);
this.parent=d;
return e
}
}(r,c[r]):c[r];
d.prototype=q;
d.prototype.constructor=d;
d.extend=b.ig.Class.extend;
d.inject=p;
d.classId=q.classId=++l;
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
for(var l=f.getContext("2d"),p=l.getImageData(0,0,d,e),n=0;
n<e;
n++)for(var j=0;
j<d;
j++){
var m=4*(Math.floor(n/b)*this.width+Math.floor(j/b)),q=4*(n*d+j);
p.data[q]=c.data[m];
p.data[q+1]=c.data[m+1];
p.data[q+2]=c.data[m+2];
p.data[q+3]=c.data[m+3]
}l.putImageData(p,0,0);
this.data=f
},draw:function(b,c,d,e,f,l){
if(this.loaded){
var p=ig.system.scale;
f=(f?f:this.width)*p;
l=(l?l:this.height)*p;
ig.system.context.drawImage(this.data,
d?d*p:0,e?e*p:0,f,l,ig.system.getDrawPos(b),ig.system.getDrawPos(c),f,l);
ig.Image.drawCount++
}
},drawTile:function(b,c,d,e,f,l,p){
f=f?f:e;
if(this.loaded&&!(e>this.width||f>this.height)){
var n=ig.system.scale,j=Math.floor(e*n),m=Math.floor(f*n),q=l?-1:1,r=p?-1:1;
if(l||p)ig.system.context.save(),ig.system.context.scale(q,r);
ig.system.context.drawImage(this.data,Math.floor(d*e)%this.width*n,Math.floor(d*e/this.width)*f*n,j,m,ig.system.getDrawPos(b)*q-(l?j:0),ig.system.getDrawPos(c)*r-(p?m:0),j,m);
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
for(var f=this.height+this.lineSpacing,l=0;
l<b.length;
l++)this.draw(b[l],c,d+l*f,e)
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
var e=ig.system.scale,f=this.widthMap[b]*e,l=(this.height-2)*e;
ig.system.context.drawImage(this.data,this.indices[b]*e,0,f,l,ig.system.getDrawPos(c),ig.system.getDrawPos(d),f,l);
return this.widthMap[b]+this.letterSpacing
},_loadMetrics:function(b){
this.height=b.height-1;
this.widthMap=[];
this.indices=
[];
for(var c=ig.getImagePixels(b,0,b.height-1,b.width,1),d=0,e=0,f=0;
f<b.width;
f++){
var l=4*f+3;
127<c.data[l]?e++:128>c.data[l]&&e&&(this.widthMap.push(e),this.indices.push(f-e),d++,e=0)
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
c++)f=new Audio(e),f.load(),this.clips[b].push(f);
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
ig.main=function(b,c,d,e,f,l,p){
ig.system=new ig.System(b,d,e,f,l||1);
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
for(var l in this.tiledef)l|0>this.lastSlope&&(this.lastSlope=l|0)
},trace:function(b,c,f,l,p,n){
var j={
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:b,y:c
},tile:{
x:0,y:0
}
},m=Math.ceil(Math.max(Math.abs(f),Math.abs(l))/this.tilesize);
if(1<m)for(var q=f/m,r=l/m,s=0;
s<m&&(q||r)&&!(this._traceStep(j,
b,c,q,r,p,n,f,l,s),b=j.pos.x,c=j.pos.y,j.collision.x&&(f=q=0),j.collision.y&&(l=r=0),j.collision.slope);
s++);
else this._traceStep(j,b,c,f,l,p,n,f,l,0);
return j
},_traceStep:function(b,c,f,l,p,n,j,m,q,r){
b.pos.x+=l;
b.pos.y+=p;
var s=0;
if(l){
var t=0<l?n:0,u=0>l?this.tilesize:0,s=Math.max(Math.floor(f/this.tilesize),0),A=Math.min(Math.ceil((f+j)/this.tilesize),this.height);
l=Math.floor((b.pos.x+t)/this.tilesize);
var B=Math.floor((c+t)/this.tilesize);
if(0<r||l==B||0>B||B>=this.width)B=-1;
if(0<=l&&l<this.width)for(var D=
s;
D<A&&!(-1!=B&&(s=this.data[D][B],1<s&&s<=this.lastSlope&&this._checkTileDef(b,s,c,f,m,q,n,j,B,D)));
D++)if(s=this.data[D][l],1==s||s>this.lastSlope||1<s&&this._checkTileDef(b,s,c,f,m,q,n,j,l,D)){
if(1<s&&s<=this.lastSlope&&b.collision.slope)break;
b.collision.x=!0;
b.tile.x=s;
c=b.pos.x=l*this.tilesize-t+u;
m=0;
break
}
}if(p){
t=0<p?j:0;
p=0>p?this.tilesize:0;
s=Math.max(Math.floor(b.pos.x/this.tilesize),0);
u=Math.min(Math.ceil((b.pos.x+n)/this.tilesize),this.width);
D=Math.floor((b.pos.y+t)/this.tilesize);

A=Math.floor((f+t)/this.tilesize);
if(0<r||D==A||0>A||A>=this.height)A=-1;
if(0<=D&&D<this.height)for(l=s;
l<u&&!(-1!=A&&(s=this.data[A][l],1<s&&s<=this.lastSlope&&this._checkTileDef(b,s,c,f,m,q,n,j,l,A)));
l++)if(s=this.data[D][l],1==s||s>this.lastSlope||1<s&&this._checkTileDef(b,s,c,f,m,q,n,j,l,D)){
if(1<s&&s<=this.lastSlope&&b.collision.slope)break;
b.collision.y=!0;
b.tile.y=s;
b.pos.y=D*this.tilesize-t+p;
break
}
}
},_checkTileDef:function(b,c,f,l,p,n,j,m,q,r){
var s=this.tiledef[c];
if(!s)return!1;
c=(s[2]-
s[0])*this.tilesize;
var t=(s[3]-s[1])*this.tilesize,u=s[4];
j=f+p+(0>t?j:0)-(q+s[0])*this.tilesize;
m=l+n+(0<c?m:0)-(r+s[1])*this.tilesize;
if(0<c*m-t*j){
if(0>p*-t+n*c)return u;
q=Math.sqrt(c*c+t*t);
r=t/q;
q=-c/q;
var A=j*r+m*q,s=r*A,A=q*A;
if(s*s+A*A>=p*p+n*n)return u||0.5>c*(m-n)-t*(j-p);
b.pos.x=f+p-s;
b.pos.y=l+n-A;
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
trace:function(b,c,f,l){
return{
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:b+f,y:c+l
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
for(var l=0;
l<d;
l++)this.preRenderedChunks[f][l]=this.preRenderChunk(l,f,l==d-1?b-l*this.chunkSize:this.chunkSize,f==e-1?
c-f*this.chunkSize:this.chunkSize)
}
},preRenderChunk:function(b,c,d,e){
var f=d/this.tilesize/ig.system.scale+1,l=e/this.tilesize/ig.system.scale+1,p=b*this.chunkSize/ig.system.scale%this.tilesize,n=c*this.chunkSize/ig.system.scale%this.tilesize;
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
e++)for(var m=0;
m<l;
m++)if(e+b<this.width&&m+c<this.height){
var q=this.data[m+c][e+b];
q&&this.tiles.drawTile(e*this.tilesize-p,m*this.tilesize-n,q-1,this.tilesize)
}ig.system.context=d;
return j
},draw:function(){
this.tiles.loaded&&this.enabled&&(this.preRender?this.drawPreRendered():this.drawTiled())
},drawPreRendered:function(){
this.preRenderedChunks||this.preRenderMapToChunks();
var b=ig.system.getDrawPos(this.scroll.x),c=ig.system.getDrawPos(this.scroll.y);
if(this.repeat)var d=
this.width*this.tilesize*ig.system.scale,b=(b%d+d)%d,d=this.height*this.tilesize*ig.system.scale,c=(c%d+d)%d;
var d=Math.max(Math.floor(b/this.chunkSize),0),e=Math.max(Math.floor(c/this.chunkSize),0),f=Math.ceil((b+ig.system.realWidth)/this.chunkSize),l=Math.ceil((c+ig.system.realHeight)/this.chunkSize),p=this.preRenderedChunks[0].length,n=this.preRenderedChunks.length;
this.repeat||(f=Math.min(f,p),l=Math.min(l,n));
for(var j=0;
e<l;
e++){
for(var m=0,q=d;
q<f;
q++){
var r=this.preRenderedChunks[e%n][q%p],
s=-b+q*this.chunkSize-m,t=-c+e*this.chunkSize-j;
ig.system.context.drawImage(r,s,t);
ig.Image.drawCount++;
this.debugChunks&&(ig.system.context.strokeStyle="#f0f",ig.system.context.strokeRect(s,t,this.chunkSize,this.chunkSize));
this.repeat&&r.width<this.chunkSize&&s+r.width<ig.system.realWidth&&(m+=this.chunkSize-r.width,f++)
}this.repeat&&r.height<this.chunkSize&&t+r.height<ig.system.realHeight&&(j+=this.chunkSize-r.height,l++)
}
},drawTiled:function(){
for(var b=0,c=null,d=(this.scroll.x/this.tilesize).toInt(),
e=(this.scroll.y/this.tilesize).toInt(),f=this.scroll.x%this.tilesize,l=this.scroll.y%this.tilesize,p=-f-this.tilesize,f=ig.system.width+this.tilesize-f,n=ig.system.height+this.tilesize-l,j=-1,l=-l-this.tilesize;
l<n;
j++,l+=this.tilesize){
var m=j+e;
if(m>=this.height||0>m){
if(!this.repeat)continue;
m=(m%this.height+this.height)%this.height
}for(var q=-1,r=p;
r<f;
q++,r+=this.tilesize){
b=q+d;
if(b>=this.width||0>b){
if(!this.repeat)continue;
b=(b%this.width+this.width)%this.width
}if(b=this.data[m][b])(c=this.anims[b-
1])?c.draw(r,l):this.tiles.drawTile(r,l,b-1,this.tilesize)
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

},f=Math.floor(d.pos.y/this.cellSize),l=Math.floor((d.pos.x+d.size.x)/this.cellSize)+1,p=Math.floor((d.pos.y+d.size.y)/this.cellSize)+1,n=Math.floor(d.pos.x/this.cellSize);
n<l;
n++)for(var j=f;
j<p;
j++)if(b[n])if(b[n][j]){
for(var m=b[n][j],q=0;
q<m.length;
q++)d.touches(m[q])&&!e[m[q].id]&&(e[m[q].id]=!0,ig.Entity.checkPair(d,m[q]));
m.push(d)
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
var e=b.options[d];
c.addOption(new ig.DebugOption(e.name,e.object,e.property))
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
e=!1;
for(d=1;
d<this.panelMenu.childNodes.length;
d++){
var f=this.panelMenu.childNodes[d];
if(f.textContent>c.label){
this.panelMenu.insertBefore(b,
f);
e=!0;
break
}
}e||this.panelMenu.appendChild(b)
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
},_debugDrawLine:function(b,c,d,e,f){
ig.system.context.strokeStyle=b;
ig.system.context.lineWidth=1;
ig.system.context.beginPath();
ig.system.context.moveTo(ig.system.getDrawPos(c-ig.game.screen.x),ig.system.getDrawPos(d-ig.game.screen.y));
ig.system.context.lineTo(ig.system.getDrawPos(e-ig.game.screen.x),ig.system.getDrawPos(f-ig.game.screen.y));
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
var c=this.maps[b],d=new ig.DebugPanel(b,"Layer "+b),e=new ig.$new("strong");
e.textContent=b+": "+c.tiles.path;
d.container.appendChild(e);
d.addOption(new ig.DebugOption("Enabled",c,"enabled"));
d.addOption(new ig.DebugOption("Pre Rendered",c,"preRender"));
d.addOption(new ig.DebugOption("Show Chunks",c,"debugChunks"));
this.generateMiniMap(d,c,b);
this.addPanel(d)
}
}
},generateMiniMap:function(b,c,d){
var e=ig.system.scale,f=ig.$new("canvas"),
l=f.getContext("2d"),p=c.tiles.width*e,n=c.tiles.height*e,j=p/c.tilesize,m=n/c.tilesize;
f.width=j;
f.height=m;
l.drawImage(c.tiles.data,0,0,p,n,0,0,j,m);
l=ig.$new("canvas");
l.width=c.width*e;
l.height=c.height*e;
m=l.getContext("2d");
ig.game.clearColor&&(m.fillStyle=ig.game.clearColor,m.fillRect(0,0,p,n));
for(n=p=0;
n<c.width;
n++)for(var q=0;
q<c.height;
q++)(p=c.data[q][n])&&m.drawImage(f,Math.floor((p-1)*e%j),Math.floor((p-1)*e/j)*e,e,e,n*e,q*e,e,e);
f=ig.$new("div");
f.className="ig_debug_map_container";

f.style.width=c.width*e+"px";
f.style.height=c.height*e+"px";
j=ig.$new("div");
j.className="ig_debug_map_screen";
j.style.width=ig.system.width/c.tilesize*e-2+"px";
j.style.height=ig.system.height/c.tilesize*e-2+"px";
this.mapScreens[d]=j;
f.appendChild(l);
f.appendChild(j);
b.container.appendChild(f)
},afterRun:function(){
for(var b=ig.system.scale,c=0;
c<this.maps.length;
c++){
var d=this.maps[c],e=this.mapScreens[c];
if(d&&e){
var f=d.scroll.x/d.tilesize,l=d.scroll.y/d.tilesize;
d.repeat&&(f%=d.width,l%=d.height);

e.style.left=f*b+"px";
e.style.top=l*b+"px"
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
var e=ig.$new("span");
e.className="ig_debug_legend_color";
e.style.backgroundColor=d;
var f=ig.$new("span");
f.className="ig_debug_legend_number";
f.appendChild(document.createTextNode("0"));
var l=ig.$new("span");
l.className="ig_debug_legend";
l.appendChild(e);
l.appendChild(document.createTextNode(c+" ("));
l.appendChild(f);
l.appendChild(document.createTextNode("ms)"));
this.container.appendChild(l);
this.clocks[b]={
description:c,color:d,current:0,start:Date.now(),avg:0,html:f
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
var e=this.clocks[d];
e.html.textContent=e.avg.toFixed(2);
if(e.color&&0<e.current){
this.ctx.fillStyle=e.color;
var f=e.current*this.msHeight,c=c-f;
this.ctx.fillRect(b,c,1,f);
e.current=0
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
var f=b.style.visibility;
c="width:"+c.toFixed(2)+"px;
 height:"+d.toFixed(2)+"px;
 left: "+e.toFixed(2)+"px;
";
this.attr(b,"style",c);
b.style.visibility=f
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
d),c=ig.domHandler.getElementById("#"+d+"-Box"),e=(window.innerWidth-this.adsToResize[d]["box-width"])/2+"px",f=(window.innerHeight-this.adsToResize[d]["box-height"])/2+"px";
b&&ig.domHandler.css(b,{
width:window.innerWidth,height:window.innerHeight
});
c&&ig.domHandler.css(c,{
left:e,top:f
})
}for(d in this.dynamicClickableEntityDivs){
c=Math.min(ig.sizeHandler.scaleRatioMultiplier.x,ig.sizeHandler.scaleRatioMultiplier.y);
b=ig.domHandler.getElementById("#"+d);
if(ig.ua.mobile)var l=this.dynamicClickableEntityDivs[d].entity_pos_x,
p=this.dynamicClickableEntityDivs[d].entity_pos_y,f=this.dynamicClickableEntityDivs[d].width,e=this.dynamicClickableEntityDivs[d].height,n=Math.floor(l*this.scaleRatioMultiplier.x)+"px",p=Math.floor(p*this.scaleRatioMultiplier.y)+"px",f=Math.floor(f*this.scaleRatioMultiplier.x)+"px",c=Math.floor(e*this.scaleRatioMultiplier.y)+"px";
else var e=ig.domHandler.getElementById("#canvas"),e=ig.domHandler.getOffsets(e),n=e.left,j=e.top,l=this.dynamicClickableEntityDivs[d].entity_pos_x,p=this.dynamicClickableEntityDivs[d].entity_pos_y,
f=this.dynamicClickableEntityDivs[d].width,e=this.dynamicClickableEntityDivs[d].height,n=Math.floor(n+l*c)+"px",p=Math.floor(j+p*c)+"px",f=Math.floor(f*c)+"px",c=Math.floor(e*c)+"px";
ig.domHandler.css(b,{
"float":"left",position:"absolute",left:n,top:p,width:f,height:c,"z-index":3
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
b?(this.domHandler.show(c),this.domHandler.hide(d)):(this.domHandler.show(d),this.domHandler.hide(c))
}ig.ua.mobile?(this.resize(),this.resizeAds()):this.resize()
},resizeAds:function(){
for(var b in this.adsToResize){
var c=ig.domHandler.getElementById("#"+b),d=ig.domHandler.getElementById("#"+b+"-Box"),e=(window.innerWidth-this.adsToResize[b]["box-width"])/2+"px",f=(window.innerHeight-this.adsToResize[b]["box-height"])/
2+"px";
c&&ig.domHandler.css(c,{
width:window.innerWidth,height:window.innerHeight
});
d&&ig.domHandler.css(d,{
left:e,top:f
})
}
},samsungFix:function(){
ig.ua.android&&!(4.2>parseFloat(navigator.userAgent.slice(navigator.userAgent.indexOf("Android")+8,navigator.userAgent.indexOf("Android")+11)))&&(!(0>navigator.userAgent.indexOf("GT"))&&!(0<navigator.userAgent.indexOf("Chrome"))&&!(0<navigator.userAgent.indexOf("Firefox")))&&(document.addEventListener("touchstart",function(b){
b.preventDefault();
return!1
},
!1),document.addEventListener("touchmove",function(b){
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
null==this.orientationInterval&&(this.orientationInterval=window.setInterval(this.orientationHandler.bind(this),100));
null==this.orientationTimeout&&(this.orientationTimeout=window.setTimeout(function(){
this.clearAllIntervals()
}.bind(this),
2E3))
},clearAllIntervals:function(){
window.clearInterval(this.orientationInterval);
this.orientationInterval=null;
window.clearTimeout(this.orientationTimeout);
this.orientationTimeout=null
},eventListenerSetup:function(){
ig.ua.iOS?(window.addEventListener("orientationchange",this.orientationDelayHandler.bind(this)),window.addEventListener("resize",this.orientationDelayHandler.bind(this))):(window.addEventListener("orientationchange",this.orientationHandler.bind(this)),window.addEventListener("resize",
this.orientationHandler.bind(this)));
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
var d=b[f].path,c=d+"."+ig.Sound.FORMAT.MP3.ext,l=d+"."+ig.Sound.FORMAT.OGG.ext;
ig.ua.mobile?ig.ua.iOS&&(l=c):(d=navigator.userAgent.toLowerCase(),-1!=d.indexOf("safari")&&-1>=d.indexOf("chrome")&&(l=c),d.indexOf("win64")&&(l=c));
var p=new XMLHttpRequest;
p.open("GET",l,!0);
p.responseType="arraybuffer";
p.onload=function(){
this.webaudio.context.decodeAudioData(p.response,
function(b){
this.webaudio.buffer=b;
this.webaudio.source_loop={

};
this.bgmPlaying?this.play(null,!0):this.stop()
}.bind(this),function(){
console.log('Error decoding audio "'+l+'".')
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
var l=function(){
this._duration=this.audio.duration;
this._loaded||(this._loaded=!0);
this.bgmPlaying?this.play(null,!0):this.stop();
this.audio.removeEventListener("canplaythrough",
l,!1)
}.bind(this);
this.audio.addEventListener("canplaythrough",l,!1);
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
}catch(l){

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
this.play();
p.removeEventListener("canplaythrough",n,!1)
}.bind(this);
p.addEventListener("canplaythrough",n,!1)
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
b.currentTime&&(this.pausedTime=b.currentTime,b.currentTime=0,b.pause(),clearTimeout(this._onEndTimer),this._onEndTimer=null)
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
},click:{
path:"media/audio/click"
},win:{
path:"media/audio/win"
},correct:{
path:"media/audio/correct"
},wrong:{
path:"media/audio/lose"
},boligrafo:{
path:"media/audio/vocab/boligrafo"
},calma:{
path:"media/audio/vocab/calma"
},come:{
path:"media/audio/vocab/come"
},
comes:{
path:"media/audio/vocab/comes"
},como:{
path:"media/audio/vocab/como"
},elAgua:{
path:"media/audio/vocab/el-agua"
},elEsUnHombreRico:{
path:"media/audio/vocab/el-es-un-hombre-rico"
},elGatoNegro:{
path:"media/audio/vocab/el-gato-negro"
},elGato:{
path:"media/audio/vocab/el-gato"
},elHombreCome:{
path:"media/audio/vocab/el-hombre-come"
},elHombreEsCalma:{
path:"media/audio/vocab/el-hombre-es-calma"
},elHombre:{
path:"media/audio/vocab/el-hombre"
},elNinoCalma:{
path:"media/audio/vocab/el-nino-calma"
},elNino:{
path:"media/audio/vocab/el-nino"
},
elTieneUnaManzana:{
path:"media/audio/vocab/el-tiene-una-manzana"
},el:{
path:"media/audio/vocab/el"
},ellaCome:{
path:"media/audio/vocab/ella-come"
},ellaEsRica:{
path:"media/audio/vocab/ella-es-rica"
},ellaTieneUnGato:{
path:"media/audio/vocab/ella-tiene-un-gato"
},ella:{
path:"media/audio/vocab/ella"
},eres:{
path:"media/audio/vocab/eres"
},es:{
path:"media/audio/vocab/es"
},gato:{
path:"media/audio/vocab/gato"
},hombre:{
path:"media/audio/vocab/hombre"
},laMujerRica:{
path:"media/audio/vocab/la-mujer-rica"
},laMujer:{
path:"media/audio/vocab/la-mujer"
},
laNinaComeUnPastel:{
path:"media/audio/vocab/la-nina-come-un-pastel"
},laNinaCome:{
path:"media/audio/vocab/la-nina-come"
},laNinaEsCalma:{
path:"media/audio/vocab/la-nina-es-calma"
},laNina:{
path:"media/audio/vocab/la-nina"
},la:{
path:"media/audio/vocab/la"
},manzana:{
path:"media/audio/vocab/manzana"
},mujer:{
path:"media/audio/vocab/mujer"
},negro:{
path:"media/audio/vocab/negro"
},nina:{
path:"media/audio/vocab/nina"
},nino:{
path:"media/audio/vocab/nino"
},pan:{
path:"media/audio/vocab/pan"
},pastel:{
path:"media/audio/vocab/pastel"
},
rico:{
path:"media/audio/vocab/rico"
},rica:{
path:"media/audio/vocab/rica"
},rojo:{
path:"media/audio/vocab/rojo"
},roja:{
path:"media/audio/vocab/roja"
},soy:{
path:"media/audio/vocab/soy"
},tiene:{
path:"media/audio/vocab/tiene"
},tengo:{
path:"media/audio/vocab/tengo"
},tienes:{
path:"media/audio/vocab/tienes"
},tuComesUnPan:{
path:"media/audio/vocab/tu-comes-un-pan"
},tuComes:{
path:"media/audio/vocab/tu-comes"
},tuEresUnNinoRico:{
path:"media/audio/vocab/tu-eres-un-nino-rico"
},tuEresUnaMujerRica:{
path:"media/audio/vocab/tu-eres-una-mujer-rica"
},
tuEresUnaNina:{
path:"media/audio/vocab/tu-eres-una-nina"
},tuTienesUnBoligrafoRojo:{
path:"media/audio/vocab/tu-tienes-un-boligrafo-rojo"
},tuTienesUnaManzana:{
path:"media/audio/vocab/tu-tienes-una-manzana"
},tu:{
path:"media/audio/vocab/tu"
},unBebe:{
path:"media/audio/vocab/un-bebe"
},unBizcocho:{
path:"media/audio/vocab/un-bizcocho"
},unBoligrafo:{
path:"media/audio/vocab/un-boligrafo"
},unCoche:{
path:"media/audio/vocab/un-coche"
},unGato:{
path:"media/audio/vocab/un-gato"
},unHombre:{
path:"media/audio/vocab/un-hombre"
},
unLibro:{
path:"media/audio/vocab/un-libro"
},unNinoRico:{
path:"media/audio/vocab/un-nino-rico"
},unNinoYUnaNina:{
path:"media/audio/vocab/un-nino-y-una-nina"
},unNino:{
path:"media/audio/vocab/un-nino"
},unPan:{
path:"media/audio/vocab/un-pan"
},unPastel:{
path:"media/audio/vocab/un-pastel"
},unPerro:{
path:"media/audio/vocab/un-perro"
},un:{
path:"media/audio/vocab/un"
},unaBola:{
path:"media/audio/vocab/una-bola"
},unaCasa:{
path:"media/audio/vocab/una-casa"
},unaManzanaRojaYUnGatoNegro:{
path:"media/audio/vocab/una-manzana-roja-y-un-gato-negro"
},
unaManzanaRoja:{
path:"media/audio/vocab/una-manzana-roja"
},unaManzana:{
path:"media/audio/vocab/una-manzana"
},unaMesa:{
path:"media/audio/vocab/una-mesa"
},unaMujer:{
path:"media/audio/vocab/una-mujer"
},unaNinaRica:{
path:"media/audio/vocab/una-nina-rica"
},unaNina:{
path:"media/audio/vocab/una-nina"
},unaTaza:{
path:"media/audio/vocab/una-taza"
},unaVaca:{
path:"media/audio/vocab/una-vaca"
},una:{
path:"media/audio/vocab/una"
},y:{
path:"media/audio/vocab/y"
},yoComo:{
path:"media/audio/vocab/yo-como"
},yoSoyRico:{
path:"media/audio/vocab/yo-soy-rico"
},
yoSoyUnHombre:{
path:"media/audio/vocab/yo-soy-un-hombre"
},yoSoyUnNino:{
path:"media/audio/vocab/yo-soy-un-nino"
},yoSoyUnaMujerCalma:{
path:"media/audio/vocab/yo-soy-una-mujer-calma"
},yoTengoUnBoligrafo:{
path:"media/audio/vocab/yo-tengo-un-boligrafo"
},yoTengoUnGatoNegro:{
path:"media/audio/vocab/yo-tengo-un-gato-negro"
},yoTengoUnGatoYEllaTieneUnaManzana:{
path:"media/audio/vocab/yo-tengo-un-gato-y-ella-tiene-una-manzana"
},yo:{
path:"media/audio/vocab/yo"
}
},bgm:{
background:{
path:"media/audio/bgm",startOgg:0,
endOgg:21.463,startMp3:0,endMp3:21.463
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
var l=b.touches[f];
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

for(var f=0;
f<b.touches.length;
f++){
var l=b.touches[f];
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
for(var f=0;
f<b.length;
++f){
for(var l=b[f],p="undefined"!=typeof l.identifier?l.identifier:"undefined"!=typeof l.pointerId?l.pointerId:1,n=(l.clientX-e.left)/c,l=(l.clientY-e.top)/d,j=0;
j<this.touches.length;
++j)this.touches[j].identifier==p&&this.touches.splice(j,1);
this.touches.push({
x:n,y:l,identifier:p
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
"undefined"!=typeof b.identifier?b.identifier:"undefined"!=typeof b.pointerId?b.pointerId:1,l=0;
l<this.touches.length;
++l)if(this.touches[l].identifier==f){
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
},remove:function(b){
this.tempData[b]=null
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
this.storage=this._supportsLocalStorage()?new ig.Storage:new ig.FakeStorage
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
return ig.input.state(b)||
this.gamepad.state(b)?!0:!1
},release:function(b){
return ig.input.released(b)||this.gamepad.released(b)?!0:!1
},getClickPos:function(){
return this.mouse.getPos()
},getTouchesPos:function(){
return this.multitouch.getTouchesPos()
},checkOverlap:function(b,c,d,e,f){
return b.x>c+e||b.x<c||b.y>d+f||b.y<d?!1:!0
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
logoIm:new ig.Image("media/graphics/sprites/title.png"),barIm:new ig.Image("media/graphics/sprites/loadingbar_fill.png"),baseIm:new ig.Image("media/graphics/sprites/loadingbar_frame.png"),preloadImages:[new ig.Image("media/graphics/sprites/answers/apple.png"),new ig.Image("media/graphics/sprites/answers/baby.png"),new ig.Image("media/graphics/sprites/answers/ball.png"),
new ig.Image("media/graphics/sprites/answers/book.png"),new ig.Image("media/graphics/sprites/answers/boy.png"),new ig.Image("media/graphics/sprites/answers/bread.png"),new ig.Image("media/graphics/sprites/answers/cake.png"),new ig.Image("media/graphics/sprites/answers/car.png"),new ig.Image("media/graphics/sprites/answers/cat.png"),new ig.Image("media/graphics/sprites/answers/cookie.png"),new ig.Image("media/graphics/sprites/answers/cow.png"),new ig.Image("media/graphics/sprites/answers/cup.png"),
new ig.Image("media/graphics/sprites/answers/dog.png"),new ig.Image("media/graphics/sprites/answers/girl.png"),new ig.Image("media/graphics/sprites/answers/house.png"),new ig.Image("media/graphics/sprites/answers/man.png"),new ig.Image("media/graphics/sprites/answers/pen.png"),new ig.Image("media/graphics/sprites/answers/table.png"),new ig.Image("media/graphics/sprites/answers/water.png"),new ig.Image("media/graphics/sprites/answers/woman.png")],penguin:{
scX:0.95,scY:0.99,twnScX:!0,twnScY:!0
},bigPenguinIm:new ig.Image("media/graphics/sprites/penguin-big.png"),
bgColour:"#48a2b5",init:function(b,c){
this.parent(b,c);
ig.apiHandler.run("MJSPreroll");
this.ctx=ig.system.context;
ig.ua.mobile?(this.penguin.x=0.5*ig.system.width,this.penguin.y=0.738*ig.system.height):(this.penguin.x=0.18*ig.system.width,this.penguin.y=0.843*ig.system.height)
},drawer:function(b){
var c=null==b.alp&&0!=b.alp?1:b.alp,d=null==b.scX?1:b.scX,e=null==b.scY?1:b.scY;
if(!(0==c||0==d||0==e)){
var f=b.ctx||ig.system.context,l=b.offX||0,p=b.offY||0,n=b.cent||!1,j=null==b.rot?0:b.rot,m=b.frameX||
1,q=b.frameY||1,r=b.frame||0,s=b.pic.width/m*(r%m),r=b.pic.height/q*Math.floor(r/m),t=b.pic.width/m,u=b.pic.height/q,m=b.pic.width/m*d,q=b.pic.height/q*e;
0>=c||(m=n?b.x-m/2+l:b.x,n=n?b.y-q/2+p:b.y,0<t&&0<u&&(f.save(),f.translate(m,n),f.scale(d,e),f.rotate(b.rad?b.rad:2*Math.PI/360*j),f.globalAlpha=c,f.drawImage(b.pic.data,s,r,t,u,l,p,t,u),f.restore()))
}
},end:function(){
this.parent();
if(ig.ua.mobile){
var b=ig.domHandler.getElementById("#play");
ig.domHandler.show(b)
}ig.system.setGame(MyGame)
},setupCustomAnimation:function(){
this.customAnim=
new ig.Animation(this.customAnim,0.05,[0,1,2,3,4,5]);
this.customAnim.currentFrame=0;
ig.loadingScreen=this;
ig.loadingScreen.animationTimer=window.setInterval("ig.loadingScreen.animate()",100)
},animate:function(){
this.customAnim.currentFrame<this.customAnim.sequence.length?this.customAnim.currentFrame++:this.customAnim.currentFrame=0;
this.customAnim.gotoFrame(this.customAnim.currentFrame)
},textDraw:function(b){
var c=b.rot?b.rot:0,d=b.tx?b.tx:0,e=b.x?b.x:0,f=b.y?b.y:0,l=void 0==b.scX?1:b.scX,p=void 0==
b.scY?1:b.scY,n=void 0==b.scX?1:b.scX,j=void 0==b.scY?1:b.scY,m=b.stroke?b.stroke:!1,q=void 0==b.strokeAlp?1:b.strokeAlp,r=b.strokeColour?b.strokeColour:"black",s=void 0==b.alp?1:b.alp,t=b.col?b.col:this.ctx.fillStyle,u=b.font||"oldsansblack",A=b.px||10,B=b.strokeLine||3,D=b.align||"center";
if(0!=s){
var v=b.ctx||ig.system.context;
this.ctxRef=b.ctx||ig.system.context;
v.font=A+"px "+u;
void 0!=b.maxWidth&&this.textW(d)*l>b.maxWidth&&(n=b.maxWidth/this.textW(d),j=p/l*n);
"left"==D?e+=0.5*this.textW(d)*
n:"right"==D&&(e-=0.5*this.textW(d)*n);
v.save();
v.measureText("M");
v.translate(e,f);
v.scale(n,j);
v.rotate(c?2*Math.PI/360*c:0);
v.fillStyle=t;
!0==m&&(v.globalAlpha=q,v.lineWidth=B,v.lineCap="round",v.strokeStyle=r,v.strokeText(d,-this.textW(d)/2,0));
v.textBaseline="middle";
v.globalAlpha=s;
v.fillText(d,-this.textW(d)/2,0);
v.restore()
}
},textSet:function(b,c,d,e){
void 0!=b&&(this.ctxRef=e=e||ig.system.context,e.font=b+"px "+(d||"oldsansblack"),c&&(e.fillStyle=c))
},textW:function(b,c){
this.textSet(c);

var d=d||ig.system.context;
return Math.floor(d.measureText(b).width)
},textMax:function(b){
this.textSet(b.px,"white");
return this.textW(b.tx)>b.maxWidth?b.maxWidth/this.textW(b.tx):1
},tweenHolder:function(b,c,d,e){
!1==this[b.targ][b.bol]?(this[b.targ][b.inner]=this.tinyTween(this[b.targ][b.inner],c,e),this[b.targ][b.inner]==c&&(this[b.targ][b.bol]=!0)):(this[b.targ][b.inner]=this.tinyTween(this[b.targ][b.inner],d,e),this[b.targ][b.inner]==d&&(this[b.targ][b.bol]=!1))
},tinyTween:function(b,c,d){
if(b>
c)return b-=d,b<c&&(b=c),b;
if(b<c)return b+=d,b>c&&(b=c),b;
if(b==c)return b
},draw:function(){
this._drawStatus+=(this.status-this._drawStatus)/5;
this.ctx.fillStyle=_STRINGS.bgColour;
this.ctx.fillRect(0,0,ig.system.width,ig.system.height);
this.drawer({
pic:this.logoIm,x:0.5*ig.system.width,y:0.33*ig.system.height,cent:!0
});
this.tweenHolder({
targ:"penguin",inner:"scX",bol:"twnScX"
},0.95,0.99,0.0010);
this.tweenHolder({
targ:"penguin",inner:"scY",bol:"twnScY"
},0.99,0.95,0.0010);
this.ctx.drawImage(this.baseIm.data,
0,0,this.baseIm.width,this.baseIm.height,ig.system.width/2-this.baseIm.width/2,0.8*ig.system.height,this.baseIm.width,this.baseIm.height);
0<this._drawStatus&&this.ctx.drawImage(this.barIm.data,0,0,this.barIm.width*this._drawStatus,this.barIm.height,ig.system.width/2-this.barIm.width/2,0.8*ig.system.height,this.barIm.width*this._drawStatus,this.barIm.height);
this.drawer({
pic:this.bigPenguinIm,x:this.penguin.x,y:this.penguin.y,offX:0.5*-this.bigPenguinIm.width,offY:-this.bigPenguinIm.height,scX:this.penguin.scX,
scY:this.penguin.scY
});
this.textDraw({
tx:_STRINGS.Splash.Loading,px:15,x:0.5*ig.system.width,y:0.78*ig.system.height,col:"white"
})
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

},l={

},p={

},n=0,j=!1,m=!1,q=!1;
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
m=!0;
j=new ig.Timer;
for(var d in c)this.initEnd(d,c,l);
for(d in l)this.initStart(d,l,b,f),this.initDelta(d,p,b,l)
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
if(!m)return!1;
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
q&&q.start();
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
ig.merge(c,l);
ig.merge(d,f);
ig.merge(f,c);
ig.merge(l,d);
for(property in l)this.initDelta(property,p,b,l);
n=0;
j.reset();
-1!=this.loopNum&&this.loopNum--
}
}
};
this.pause=function(){
this.paused=!0;
n+=j.delta()
};
this.resume=function(){
this.paused=
!1;
j.reset()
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

ig.module("plugins.textwrapper").defines(function(){
ig.Textwrapper=ig.Class.extend({
textFontSize:14,textFont:"oldsansblack",textLineHeight:14,init:function(b,c){
b&&(this.textLineHeight=this.textFontSize=b);
c&&(this.textFont=c)
},wrapText:function(b,c,d,e){
if(!b||""==b||0>=c)return[];
d=d||this.textFontSize;
var f=ig.system.context;
f.font=d+"px "+this.textFont;
d=b.split(" ");
var l="",p=[];
if(e)for(e=0;
e<b.length;
e++){
var n=l+b[e],j=f.measureText(n),j=j.width;
j>c&&0<e?(p.push(l),l=b[e]):l=n
}else for(e=
0;
e<d.length;
e++)n=l+d[e]+" ",j=f.measureText(n),j=j.width,j>c&&0<e?(p.push(l),l=d[e]+" "):l=n;
p.push(l);
return p
},drawTextList:function(b,c,d,e,f){
e=void 0==e?1:e;
f=void 0==f?1:f;
if(b&&b.length&&!(0>=b.length)){
var l=ig.system.context;
l.font=this.textFontSize+"px "+this.textFont;
l.textBaseline="middle";
for(var p=0,n=0;
n<b.length;
n++)1!=e||1!=f?(l.save(),l.translate(c,d+p),l.scale(e,f),l.fillText(b[n],0,0),p+=this.textLineHeight,l.restore()):(l.fillText(b[n],c,d),p+=this.textLineHeight)
}
},drawText:function(b){
var c=
void 0==b.scaleX?1:b.scaleX,d=void 0==b.scaleY?1:b.scaleY,e=void 0==b.alpha?1:b.scaleY,f=void 0==b.x?0:b.x,l=void 0==b.y?0:b.y,p=void 0==b.colour?"white":b.colour,n=void 0==b.textAlign?"center":b.textAlign,j=void 0==b.text?"":b.text,m=ig.system.context;
m.font=this.textFontSize+"px "+(void 0==b.textFont?this.textFont:b.textFont);
m.textBaseline="middle";
m.textAlign="center";
1!=e&&(m.globalAlpha=e);
m.fillStyle=p;
m.textAlign=n;
1!=c||1!=d?(m.save(),m.translate(f,l),m.scale(c,d),m.fillText(j,0,0),m.restore()):
m.fillText(j,f,l);
1!=e&&(m.globalAlpha=1)
}
})
});
ig.baked=!0;

ig.module("plugins.any-size-border").defines(function(){
ig.AnySizeBorder=ig.Class.extend({
textFontSize:14,textFont:"oldsansblack",textLineHeight:14,textWidth:0,textHeight:0,sideSize:24,hidEle:null,hidCtx:null,cvsSize:{
x:2E3,y:2E3
},drawnArea:{
x:0,y:0,h:0
},init:function(){
var b=this.createCanvas(this.cvsSize.x,this.cvsSize.y);
this.hidEle=b.canvas;
this.hidCtx=b.ctx
},resetHiddenCanvas:function(){
this.drawnArea.x=0;
this.drawnArea.y=0;
this.drawnArea.h=0;
this.hidCtx.clearRect(0,0,this.cvsSize.x,this.cvsSize.y)
},
prerenderBorder:function(b,c,d,e){
this.drawnArea.x+c.x+2>this.cvsSize.x&&(this.drawnArea.x=0,this.drawnArea.y+=this.drawnArea.h+2,this.drawnArea.h=c.y+2);
var f=this.hidCtx;
f.save();
f.translate(this.drawnArea.x+1,this.drawnArea.y+1);
f.clearRect(0,0,c.x+2,c.y+2);
ig.game.borderer.drawAll(b,c,d,e,f);
f.restore();
b={
sx:this.drawnArea.x,sy:this.drawnArea.y,sw:c.x+2,sh:c.y+2
};
this.drawnArea.x+=c.x+2;
c.y>this.drawnArea.h&&(this.drawnArea.h=c.y+2);
return b
},drawAll:function(b,c,d,e,f){
f=f||ig.system.context;

for(var l in d)this.drawParts(b,d[l],e[l],f)
},drawParts:function(b,c,d,e){
e=e||ig.system.context;
e.drawImage(b.data,Math.floor(c.sx),Math.floor(c.sy),Math.floor(c.sw),Math.floor(c.sh),Math.floor(d.dx),Math.floor(d.dy),Math.floor(d.dw),Math.floor(d.dh))
},createCanvas:function(b,c){
var d=document.createElement("canvas");
d.width=b;
d.height=c;
var e=d.getContext("2d");
return{
canvas:d,ctx:e
}
},set3SidedSrc:function(b,c){
return{
left:this.leftSet(b,c),center:this.centerSet(b,c),right:this.rightSet(b,c)
}
},
set9SidedSrc:function(b,c){
return{
topLeft:this.topLeftSet(b,c),topCenter:this.topCenterSet(b,c),topRight:this.topRightSet(b,c),leftCenter:this.leftCenterSet(b,c),centerCenter:this.centerCenterSet(b,c),rightCenter:this.rightCenterSet(b,c),bottomLeft:this.bottomLeftSet(b,c),bottomCenter:this.bottomCenterSet(b,c),bottomRight:this.bottomRightSet(b,c)
}
},set3sidedDst:function(b,c,d){
c={
dx:d,dy:0,dw:c.x-2*d,dh:b.height
};
return{
left:{
dx:0,dy:0,dw:d,dh:b.height
},center:c,right:{
dx:d+c.dw,dy:0,dw:d,dh:b.height
}
}
},
set9sidedDst:function(b,c){
return{
topLeft:{
dx:0,dy:0,dw:c,dh:c
},topCenter:{
dx:c,dy:0,dw:b.x-2*c,dh:c
},topRight:{
dx:b.x-c,dy:0,dw:c,dh:c
},leftCenter:{
dx:0,dy:c,dw:c,dh:b.y-2*c
},centerCenter:{
dx:c,dy:c,dw:b.x-2*c,dh:b.y-2*c
},rightCenter:{
dx:b.x-c,dy:c,dw:c,dh:b.y-2*c
},bottomLeft:{
dx:0,dy:b.y-c,dw:c,dh:c
},bottomCenter:{
dx:c,dy:b.y-c,dw:b.x-2*c,dh:c
},bottomRight:{
dx:b.x-c,dy:b.y-c,dw:c,dh:c
}
}
},measureTextSize:function(b,c){
if(null!=b){
var d=ig.system.context,e=0,f=0;
d.font=c+"px "+this.textFont;
if(b instanceof
Array){
f=[];
for(e=0;
e<b.length;
e++){
var l=d.measureText(b[e]).width;
f.push(l)
}f=f.sort(function(b,c){
return c-b
});
e=f[0];
f=1.5*d.measureText("M").width*f.length
}else e=d.measureText(b).width,f=1.5*d.measureText("M").width;
return{
x:Math.floor(e),y:Math.floor(f)
}
}
},topLeftSet:function(b,c){
return{
sx:0,sy:0,sw:c,sh:c
}
},leftSet:function(b,c){
return{
sx:0,sy:0,sw:c,sh:b.height
}
},centerSet:function(b,c){
return{
sx:c,sy:0,sw:b.width-2*c,sh:b.height
}
},rightSet:function(b,c){
return{
sx:b.width-c,sy:0,sw:c,sh:b.height
}
},
topCenterSet:function(b,c){
return{
sx:c,sy:0,sw:b.width-2*c,sh:c
}
},topRightSet:function(b,c){
return{
sx:b.width-c,sy:0,sw:c,sh:c
}
},leftCenterSet:function(b,c){
return{
sx:0,sy:c,sw:c,sh:b.height-2*c
}
},centerCenterSet:function(b,c){
return{
sx:c,sy:c,sw:b.width-2*c,sh:b.height-2*c
}
},rightCenterSet:function(b,c){
return{
sx:b.width-c,sy:c,sw:c,sh:b.height-2*c
}
},bottomLeftSet:function(b,c){
return{
sx:0,sy:b.height-c,sw:c,sh:c
}
},bottomCenterSet:function(b,c){
return{
sx:c,sy:b.height-c,sw:b.width-2*c,sh:c
}
},bottomRightSet:function(b,
c){
return{
sx:b.width-c,sy:b.height-c,sw:c,sh:c
}
}
})
});
ig.baked=!0;

ig.module("plugins.rounded-square-bar").defines(function(){
ig.RoundedSquareBar=ig.Class.extend({
rectPos:[{
x:-0.5,y:-0.5
},{
x:0.5,y:-0.5
},{
x:0.5,y:0.5
},{
x:-0.5,y:0.5
},{
x:-0.5,y:-0.5
}],rectOffset:[{
x:1,y:0
},{
x:0,y:1
},{
x:-1,y:0
},{
x:0,y:-1
},{
x:1,y:0
}],init:function(){
this.ctx=ig.system.context
},drawRoundRect:function(b,c,d,e,f,l,p,n,j){
n=ig.system.context;
this.roundRect(b,c,d,e,f);
n.closePath();
n.fillStyle=l;
n.fill();
!0==p&&(n.lineWidth=j,n.stroke())
},drawRoundRectUp:function(b,c,d,e,f,l,p){
var n=ig.system.context;

this.roundRectUp(b,c,d,e,f,!1,p);
n.closePath();
n.fillStyle=l;
n.fill()
},roundRectUp:function(b,c,d,e,f,l,p){
var n=ig.system.context;
"undefined"===typeof f&&(f=5);
!0==l&&(b-=0.5*d,c-=0.5*e);
n.beginPath();
"left"==p?(n.moveTo(b,c),n.lineTo(b,c-6)):(n.moveTo(b-f,c),n.lineTo(b-f,c-6));
"right"==p?(n.lineTo(b+d,c-6),n.lineTo(b+d,c)):(n.lineTo(b+d+f,c-6),n.lineTo(b+d+f,c),n.quadraticCurveTo(b+d,c,b+d,c+f));
n.lineTo(b+d,c+e-f);
n.quadraticCurveTo(b+d,c+e,b+d-f,c+e);
n.lineTo(b+f,c+e);
n.quadraticCurveTo(b,c+e,
b,c+e-f);
if("middle"==p||"right"==p)n.lineTo(b,c+f),n.quadraticCurveTo(b,c,b-f,c)
},roundRect:function(b,c,d,e,f,l){
var p=ig.system.context;
"undefined"===typeof f&&(f=5);
!0==l&&(b-=0.5*d,c-=0.5*e);
p.beginPath();
p.moveTo(b+f,c);
p.lineTo(b+d-f,c);
p.quadraticCurveTo(b+d,c,b+d,c+f);
p.lineTo(b+d,c+e-f);
p.quadraticCurveTo(b+d,c+e,b+d-f,c+e);
p.lineTo(b+f,c+e);
p.quadraticCurveTo(b,c+e,b,c+e-f);
p.lineTo(b,c+f);
p.quadraticCurveTo(b,c,b+f,c)
},roundRectHole:function(b,c,d,e,f){
var l=ig.system.context;
"undefined"===
typeof f&&(f=5);
b-=0.5*d;
c-=0.5*e;
l.moveTo(b+f,c);
l.quadraticCurveTo(b,c,b,c+f);
l.lineTo(b,c+e-f);
l.quadraticCurveTo(b,c+e,b+f,c+e);
l.lineTo(b+d-f,c+e);
l.quadraticCurveTo(b+d,c+e,b+d,c+e-f);
l.lineTo(b+d,c+f);
l.quadraticCurveTo(b+d,c,b+d-f,c);
l.lineTo(b+f,c);
l.closePath()
},draw:function(b,c,d,e,f,l,p){
this.ctx.save();
this.ctx.fillStyle=p;
this.roundRect(b,c,f,f,0.248*f,!0);
this.roundRectHole(b,c,1.3*e,1.3*e,1.3*0.23*e);
this.ctx.fill();
d+=0.125;
p=Math.floor(d/0.25);
d=(d-0.25*p)/0.25;
this.ctx.beginPath();

this.ctx.moveTo(b,c-0.5*f);
for(var n=0;
n<p;
n++)this.ctx.lineTo(b+(this.rectPos[n].x+this.rectOffset[n].x)*f,c+(this.rectPos[n].y+this.rectOffset[n].y)*f);
var n=this.rectPos[p],j=this.rectOffset[p];
n&&(this.ctx.lineTo(b+(n.x+j.x*d)*f,c+(n.y+j.y*d)*f),0==j.x?(p=b+(n.x+j.x*d)*e,d=c+(n.y+j.y*d)*f,d<c-0.5*e&&(d=c-0.5*e),d>c+0.5*e&&(d=c+0.5*e)):(p=b+(n.x+j.x*d)*f,d=c+(n.y+j.y*d)*e,p<b-0.5*e&&(p=b-0.5*e),p>b+0.5*e&&(p=b+0.5*e)),this.ctx.lineTo(p,d));
this.ctx.lineTo(b,c);
this.ctx.closePath();
this.ctx.clip();

this.ctx.fillStyle=l;
this.roundRect(b,c,f,f,0.248*f,!0);
this.roundRectHole(b,c,1.3*e,1.3*e,1.3*0.23*e);
this.ctx.fill();
this.ctx.restore()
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
var f=ig.$new("div");
f.id=b;
document.body.appendChild(f);
f=$("#"+f.id);
f.css("float","left");
f.css("position","absolute");
if(ig.ua.mobile){
var l=window.innerHeight/mobileHeight,p=window.innerWidth/
mobileWidth;
f.css("left",this.pos.x*p);
f.css("top",this.pos.y*l);
f.css("width",this.size.x*p);
f.css("height",this.size.y*l)
}else l=w/2-destW/2,p=h/2-destH/2,console.log(l,p),f.css("left",l+this.pos.x*multiplier),f.css("top",p+this.pos.y*multiplier),f.css("width",this.size.x*multiplier),f.css("height",this.size.y*multiplier);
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
var f=ig.domHandler.create("div");
ig.domHandler.attr(f,"id",b);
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
var p=Math.floor(this.pos.y*ig.sizeHandler.scaleRatioMultiplier.y)+"px",n=Math.floor(this.size.x*ig.sizeHandler.scaleRatioMultiplier.x)+"px";
d=Math.floor(this.size.y*ig.sizeHandler.scaleRatioMultiplier.y)+"px"
}else e=ig.domHandler.getElementById("#canvas"),e=ig.domHandler.getOffsets(e),p=e.top,e=Math.floor(e.left+this.pos.x*d)+"px",p=Math.floor(p+this.pos.y*d)+"px",n=Math.floor(this.size.x*
d)+"px",d=Math.floor(this.size.y*d)+"px";
ig.domHandler.css(f,{
"float":"left",position:"absolute",left:e,top:p,width:n,height:d,"z-index":3
});
ig.domHandler.addEvent(f,"mousemove",ig.input.mousemove.bind(ig.input),!1);
ig.domHandler.appendChild(l,c);
ig.domHandler.appendChild(f,l);
ig.domHandler.appendToBody(f);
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
checkAgainst:ig.Entity.TYPE.BOTH,isFirstPressed:!1,isPressed:!1,isReleased:!1,isHovering:!1,hoveringItem:null,objectArray:[],size:{
x:5,y:5
},clickedObjectList:[],ignorePause:!0,zIndex:5E3,check:function(b){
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
null!=b?(null!=this.hoveringItem?this.hoveringItem!=b&&("function"==typeof this.hoveringItem.leave&&this.hoveringItem.leave(),
"function"==typeof b.over&&b.over()):"function"==typeof b.over&&b.over(),this.hoveringItem=b,this.clickObject(b),this.objectArray=[]):null!=this.hoveringItem&&"function"==typeof this.hoveringItem.leave&&(this.hoveringItem.leave(),this.hoveringItem=null);
if(this.isReleased){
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
var f=ig.$new("div");
f.id=b;
document.body.appendChild(f);
$("#"+f.id).css("float","left");
$("#"+f.id).css("width",this.size.x*multiplier);
$("#"+f.id).css("height",this.size.y*multiplier);
$("#"+f.id).css("position","absolute");
var l=w/2-destW/2,p=h/
2-destH/2;
w==mobileWidth?($("#"+f.id).css("left",this.pos.x),$("#"+f.id).css("top",this.pos.y)):($("#"+f.id).css("left",l+this.pos.x*multiplier),$("#"+f.id).css("top",p+this.pos.y*multiplier));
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

ig.module("game.entities.plain").requires("impact.entity").defines(function(){
EntityPlain=ig.Entity.extend({
sc:{
x:1,y:1
},sheetX:1,sheetY:1,gravityFactor:0,clearColor:null,tweening:!1,which:0,size:{
x:50,y:50
},halfSize:{
x:50,y:50
},oriPos:{
x:0,y:0
},ctxRef:null,init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||(this.ctx=ig.system.context)
},deepCopy:function(b){
return JSON.parse(JSON.stringify(b))
},soundCheck:function(b){
return ig.soundHandler.sfxPlayer.soundList[b]._sounds[0]._ended
},sounder:function(b){
try{
!0==
this.soundCheck(b)&&ig.soundHandler.sfxPlayer.play(b)
}catch(c){
console.log(c)
}
},setIdle:function(){
this.animSheet=new ig.AnimationSheet(this.im.path,this.im.width/this.sheetX,this.im.height/this.sheetY);
this.addAnim("idle",0.03,[0],!0);
this.currentAnim=this.anims.idle
},abCheck:function(b){
var c=ig.game.getEntitiesByType(EntityPointer)[0];
return c.pos.x>b.pos.x&&c.pos.y>b.pos.y&&c.pos.x<b.pos.x+b.size.x&&c.pos.y<b.pos.y+b.size.y?!0:!1
},setSize:function(){
this.size.x=this.im.width/this.sheetX;
this.size.y=
this.im.height/this.sheetY
},setSheet:function(){
this.size.x=this.im.width/this.sheetX;
this.size.y=this.im.height/this.sheetY;
this.animSheet=new ig.AnimationSheet(this.im.path,this.size.x,this.size.y)
},getDistance:function(b,c){
var d=b.x-c.x,e=b.y-c.y;
return Math.sqrt(d*d+e*e)
},getPos:function(){
console.log(this.pointer.pos.x,this.pointer.pos.y)
},setPulleyJoint:function(b,c,d,e){
d=new Box2D.Common.Math.b2Vec2(d.x,d.y);
e=new Box2D.Common.Math.b2Vec2(e.x,e.y);
var f=new Box2D.Dynamics.Joints.b2PulleyJointDef;

f.Initialize(b,c,d,e,b.GetWorldCenter(),c.GetWorldCenter(),1);
this.world.CreateJoint(f)
},posXY:function(b){
b.pos.x=this.pointer.pos.x;
b.pos.y=this.pointer.pos.y;
console.log(this.pos.x,this.pos.y)
},resetFrame:function(b){
this[b].ended=!1;
this[b].frame=0
},runAnim:function(b){
void 0==this[b]&&(this[b]={

});
this[b].ended=this[b].ended||!1;
this[b].loop=this[b].loop||!1;
this[b].frame=this[b].frame||0;
this[b].frameTimer=this[b].frameTimer||new ig.Timer;
this[b].frameTime=this[b].frameTime||0.03;
!0!=this[b].ended&&
(!1==this[b].loop&&this[b].frame==this[b].frames.length-1?(this[b].ended=!0,this.done&&this.done(b)):1<this[b].frames.length&&this[b].frameTimer.delta()>this[b].frameTime&&(this[b].frameTimer.reset(),this[b].frame=(this[b].frame+1)%this[b].frames.length))
},tweener:function(b,c,d,e,f){
var l={

};
l[b]=c;
null==f&&(f=0);
null==e&&(e="none");
this.tween("this"==b?c:l,d,{
delay:f,targ:b,seq:e,onComplete:function(){
null!=e&&this.tweenF(e,b)
}.bind(this),easing:ig.Tween.Easing.Quadratic.EaseOut
}).start()
},tweener2:function(b,
c,d,e,f){
var l={

};
l[b]=c;
null==f&&(f=0);
null==e&&(e="none");
this.tween("this"==b?c:l,d,{
delay:f,targ:b,seq:e,onComplete:function(){
null!=e&&this.tweenF(e,b)
}.bind(this),easing:ig.Tween.Easing.Linear.EaseNone
}).start()
},tweener3:function(b,c,d,e,f){
var l={

};
l[b]=c;
null==f&&(f=0);
null==e&&(e="none");
this.tween("this"==b?c:l,d,{
delay:f,targ:b,seq:e,onComplete:function(){
null!=e&&this.tweenF(e,b)
}.bind(this),easing:ig.Tween.Easing.Elastic.EaseIn
}).start()
},sizer:function(b,c,d,e,f,l,p,n){
this.size.x=
b.width/c*this.base.oriSc+(p||0);
this.size.y=b.height/d*this.base.oriSc+(n||0);
!0==l?(this.pos.x=e-this.size.x/2,this.pos.y=f-this.size.y/2):(this.pos.x=e,this.pos.y=f)
},ctxDrawer:function(b){
var c=b.ctx||ig.system.context,d=b.offX||0,e=b.offY||0,f=b.cent||!1,l=null==b.scX?1:b.scX,p=null==b.scY?1:b.scY,n=null==b.alp&&0!=b.alp?1:b.alp,j=null==b.rot?0:b.rot,m=b.sx,q=b.sy,r=b.sw,s=b.sh,t=r*l,u=s*p;
if(!(0>=n))if(0<j||0>l||0>p){
var A=b.x,B=b.y,d=f?-r/2+d:d||0,e=f?-s/2+e:e||0;
0<r&&0<s&&(c.save(),c.translate(A,
B),c.scale(l,p),c.rotate(2*Math.PI/360*j),c.globalAlpha=n,c.drawImage(b.pic,m,q,r,s,d,e,r,s),c.restore())
}else A=f?b.x-t/2+d:b.x+d,B=f?b.y-u/2+e:b.y+e,0<r&&0<s&&(c.globalAlpha=n,c.drawImage(b.pic,m,q,r,s,A,B,t,u),c.globalAlpha=1)
},frameDrawer:function(b){
var c=b.ctx||ig.system.context,d=b.offX||0,e=b.offY||0,f=b.cent||!1,l=null==b.scX?1:b.scX,p=null==b.scY?1:b.scY,n=null==b.alp&&0!=b.alp?1:b.alp,j=null==b.rot?0:b.rot,m=b.frame.x,q=b.frame.y,r=b.frame.w,s=b.frame.h,t=r*l,u=s*p;
if(!(0>=n))if(0<j||0>
l||0>p){
var A=b.x,B=b.y,d=f?-r/2+d:d||0,e=f?-s/2+e:e||0;
0<r&&0<s&&(c.save(),c.translate(A,B),c.scale(l,p),c.rotate(2*Math.PI/360*j),c.globalAlpha=n,c.drawImage(b.pic,m,q,r,s,d,e,r,s),c.restore())
}else A=f?b.x-t/2+d:b.x+d,B=f?b.y-u/2+e:b.y+e,0<r&&0<s&&(c.globalAlpha=n,c.drawImage(b.pic,m,q,r,s,A,B,t,u),c.globalAlpha=1)
},quickDraw:function(b){
!0==this[b].animate&&!1==this.main.gamePaused&&this.runAnim(b);
this.drawer({
pic:this[b].im,x:this[b].x,y:this[b].y,frameX:this[b].frameX,frameY:this[b].frameY,
frame:!1==this.checkFrame(b)?0:this[b].frames[this[b].frame],cent:this[b].cent,rot:void 0==this[b].rot?this.rot:this[b].rot,offX:this[b].off.x,offY:this[b].off.y,scX:this.scX*this[b].scX,scY:this.scY*this[b].scY
})
},drawer:function(b){
var c=null==b.alp&&0!=b.alp?1:b.alp,d=null==b.scX?1:b.scX,e=null==b.scY?1:b.scY;
if(!(0==c||0==d||0==e)){
var f=b.ctx||ig.system.context,l=b.offX||0,p=b.offY||0,n=b.cent||!1,j=null==b.rot?0:b.rot,m=b.frameX||1,q=b.frameY||1,r=b.frame||0,s=b.pic.width/m*(r%m),r=b.pic.height/
q*Math.floor(r/m),t=b.pic.width/m,u=b.pic.height/q,m=b.pic.width/m*d,q=b.pic.height/q*e;
0>=c||(m=n?b.x-m/2+l:b.x,n=n?b.y-q/2+p:b.y,0<t&&0<u&&(f.save(),f.translate(m,n),f.scale(d,e),f.rotate(b.rad?b.rad:2*Math.PI/360*j),f.globalAlpha=c,f.drawImage(b.pic.data,s,r,t,u,l,p,t,u),f.restore()))
}
},textSet:function(b,c,d,e){
void 0!=b&&(this.ctxRef=e=e||ig.system.context,e.font=b+"px "+(d||"oldsansblack"),c&&(e.fillStyle=c))
},textW:function(b,c){
this.textSet(c);
var d=d||ig.system.context;
return Math.floor(d.measureText(b).width)
},
textMax:function(b){
this.textSet(b.px,"white");
return this.textW(b.tx)>b.maxWidth?b.maxWidth/this.textW(b.tx):1
},textDraw:function(b){
var c=b.rot?b.rot:0,d=b.tx?b.tx:0,e=b.x?b.x:0,f=b.y?b.y:0,l=void 0==b.scX?1:b.scX,p=void 0==b.scY?1:b.scY,n=void 0==b.scX?1:b.scX,j=void 0==b.scY?1:b.scY,m=b.stroke?b.stroke:!1,q=void 0==b.strokeAlp?1:b.strokeAlp,r=b.strokeColour?b.strokeColour:"black",s=void 0==b.alp?1:b.alp,t=b.col?b.col:this.ctx.fillStyle,u=b.font||"oldsansblack",A=b.px||10,B=b.strokeLine||3,D=b.align||
"center";
if(0!=s){
var v=b.ctx||ig.system.context;
this.ctxRef=b.ctx||ig.system.context;
v.font=A+"px "+u;
void 0!=b.maxWidth&&this.textW(d)*l>b.maxWidth&&(n=b.maxWidth/this.textW(d),j=p/l*n);
"left"==D?e+=0.5*this.textW(d)*n:"right"==D&&(e-=0.5*this.textW(d)*n);
v.save();
v.measureText("M");
v.translate(e,f);
v.scale(n,j);
v.rotate(c?2*Math.PI/360*c:0);
v.fillStyle=t;
v.textBaseline="middle";
!0==m&&(v.globalAlpha=q,v.lineWidth=B,v.lineCap="round",v.strokeStyle=r,v.strokeText(d,-this.textW(d)/2,0));
v.globalAlpha=
s;
v.fillText(d,-this.textW(d)/2,0);
v.restore()
}
},checkStorage:function(){
try{
return localStorage.setItem("test","test"),localStorage.removeItem("test"),"localStorage"in window&&null!==window.localStorage
}catch(b){
return!1
}
},shuffleArray:function(b){
for(var c=b.length,d,e;
0<c;
)e=Math.floor(Math.random()*c),c--,d=b[c],b[c]=b[e],b[e]=d;
return b
}
})
});
ig.baked=!0;

ig.module("game.entities.plain-but").requires("game.entities.plain").defines(function(){
EntityPlainBut=EntityPlain.extend({
gravityFactor:0,type:ig.Entity.TYPE.B,zIndex:2040,sc:1,oriSc:1,mouseSc:0.95,runTask:!1,tweening:!1,oriPos:{
x:0,y:0
},alp:1,finalSc:1,center:{
x:0,y:0
},offs:{
x:0,y:0
},idleSc:0.95,overSc:1,downSc:0.9,radius:20,init:function(b,c,d){
ig.global.wm||(this.parent(b,c,d),this.size.x=this.butIm.width/this.sheetX,this.size.y=this.butIm.height/this.sheetY,this.oriPos.x=b,this.oriPos.y=c,this.mouseSc=
this.idleSc,this.oriStat&&this.oriStat(),this.finalSc=this.oriSc*this.sc*this.mouseSc,this.menu&&this.menu.off&&(this.pos.y=this.menu.off.y+this.oriPos.y),this.ready())
},setSound:function(){
if(this.sound){
this.sound=this.sound.toLowerCase();
for(var b=_STRINGS.soundReplacementKeys,c=0;
c<b.length;
c++)for(;
-1<this.sound.indexOf(b[c][0]);
)this.sound=this.sound.replace(b[c][0],b[c][1]);
for(;
-1<this.sound.indexOf(" ");
){
var b=this.sound.substr(0,this.sound.indexOf(" ")),c=this.sound.charAt(this.sound.indexOf(" ")+
1).toUpperCase(),d=this.sound.substr(this.sound.indexOf(" ")+2,this.sound.length-this.sound.indexOf(" ")+2);
this.sound=b+c+d
}
}
},clicked:function(){
!(!0!=this.ignorePause&&!0==this.main.gamePaused)&&!0!=this.disabled&&(this.sounder("click"),this.sc=this.downSc,this.buttonTask())
},releasedOutside:function(){
!0!=this.disabled&&!0!=this.tweening&&(this.sc=this.overSc)
},released:function(){
!0!=this.disabled&&!0!=this.tweening&&(this.sc=this.overSc)
},idle:function(){

},hide:function(){
this.pos.x=-200;
this.pos.y=
-200
},show:function(){
this.pos.x=this.oriPos.x;
this.pos.y=this.oriPos.y;
this.menu&&(this.pos.y=this.menu.off.y+this.oriPos.y)
},tweenF:function(b){
switch(b){
case "delayTask":this.tweener("this",{

},0.05,"delayTask2");
break;
case "delayTask2":this.buttonTask()
}
},update:function(){
ig.global.wm||(this.parent(),this.idleUpdate())
},idleUpdate:function(){
!0!=this.tweening&&(!1==this.disabled&&(this.pointer.hoveringItem==this?ig.ua.mobile||(this.mouseSc=this.overSc):(this.mouseSc=this.idleSc,this.sc=this.overSc)),
this.finalSc=this.oriSc*this.sc*this.mouseSc,this.center.x=this.pos.x+this.size.x/2,this.center.y=this.pos.y+this.size.y/2)
},buttonTask:function(){

},ready:function(){
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0]
},draw:function(){
this.parent();
ig.global.wm||this.idleDraw()
},idleDraw:function(){
this.drawer({
pic:this.butIm,x:this.pos.x+this.size.x/2+this.offs.x,y:this.pos.y+this.size.y/2+this.offs.y,scX:this.finalSc,scY:this.finalSc,frameX:this.sheetX,frameY:this.sheetY,frame:this.frame,cent:!0,
alp:this.alp
})
}
})
});
ig.baked=!0;

ig.module("game.entities.answer-picture").requires("game.entities.plain-but").defines(function(){
EntityAnswerPicture=EntityPlainBut.extend({
idleIm:new ig.Image("media/graphics/sprites/imagebox_1.png"),confirmIm:new ig.Image("media/graphics/sprites/imagebox_3.png"),selectedIm:new ig.Image("media/graphics/sprites/imagebox_3.png"),textCol:"#5a5259",answerIm:null,idleSc:0.975,downSc:0.96,init:function(b,c,d){
this.butIm=this.idleIm;
this.parent(b,c,d);
"spanish"==this.answerLanguage&&(this.sound=this.butText,
this.setSound())
},setSound:function(){
if(this.sound){
this.sound=this.sound.toLowerCase();
for(var b=_STRINGS.soundReplacementKeys,c=0;
c<b.length;
c++)for(;
-1<this.sound.indexOf(b[c][0]);
)this.sound=this.sound.replace(b[c][0],b[c][1]);
for(;
-1<this.sound.indexOf(" ");
){
var b=this.sound.substr(0,this.sound.indexOf(" ")),c=this.sound.charAt(this.sound.indexOf(" ")+1).toUpperCase(),d=this.sound.substr(this.sound.indexOf(" ")+2,this.sound.length-this.sound.indexOf(" ")+2);
this.sound=b+c+d
}
}
},oriStat:function(){
this.butIm=
this.idleIm;
this.answerIm=new ig.Image("media/graphics/sprites/answers/"+this.answerChoice.pic+".png");
this.butText=this.answerChoice[this.answerLanguage];
if(ig.ua.mobile){
this.oriSc=0.8;
this.size.y=Math.floor(this.idleIm.height*this.oriSc);
this.size.x=Math.floor(this.idleIm.width*this.oriSc);
var b=20,c=20,d=0.5*ig.system.width,e=0.51*ig.system.height,d=d-0.5*(2*this.size.x+1*b),e=e-0.5*(3*this.size.y+2*c),b=this.size.x+b,c=this.size.y+c;
this.pos.x=d+this.posIndex%2*b;
this.pos.y=e+Math.floor(this.posIndex/
2)*c
}else this.oriSc=0.8,this.size.y=Math.floor(this.idleIm.height*this.oriSc),this.size.x=Math.floor(this.idleIm.width*this.oriSc),c=b=10,d=0.5*ig.system.width,e=0.515*ig.system.height,d-=0.5*(3*this.size.x+2*b),e-=0.5*(2*this.size.y+1*c),b=this.size.x+b,c=this.size.y+c,this.pos.x=d+this.posIndex%3*b,this.pos.y=e+Math.floor(this.posIndex/3)*c
},buttonTask:function(){
if(!0!=this.question.answered){
this.question.continueBut.tweenOn();
for(var b=0;
b<this.question.answerBut.length;
b++){
var c=this.question.answerBut[b];

c.butIm=c.idleIm
}this.question.chosenAnswer=this.answerChoice;
this.butIm=this.selectedIm;
this.sound&&this.sounder(this.sound)
}
},update:function(){
this.parent()
},idleDraw:function(){
this.parent();
this.drawer({
pic:this.answerIm,x:this.pos.x+0.5*this.size.x,y:this.pos.y+0.45*this.size.y,scX:this.finalSc,scY:this.finalSc,cent:!0
});
this.textDraw({
tx:this.butText,px:25,col:this.textCol,x:this.pos.x+0.5*this.size.x,y:this.pos.y+0.5*this.size.y+0.465*this.size.y*this.finalSc,scX:this.finalSc,scY:this.finalSc
})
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

ig.module("game.entities.buttons.button-any-width").requires("game.entities.plain-but").defines(function(){
EntityButtonAnyWidth=EntityPlainBut.extend({
butIm:new ig.Image("media/graphics/sprites/blue_button.png"),half:{

},finalWidth:500,idleSc:0.97327,downSc:0.96,butText:"",textCol:"white",textSize:38,borderCornerSize:30,init:function(b,c,d){
this.parent(b,c,d)
},oriStat:function(){
this.size.x=this.finalWidth;
this.size.y=this.butIm.height;
this.half.x=Math.floor(0.5*this.size.x);
this.half.y=Math.floor(0.5*
this.size.y)
},drawUnderLine:function(){
this.ctx.save();
this.ctx.beginPath();
this.ctx.lineCap="round";
this.ctx.strokeStyle="#5e565d";
this.ctx.globalAlpha=0.9;
this.ctx.lineWidth=2;
var b=0.5*this.textW(this.butText,this.textSize),c=0.5*this.textW("OOO",this.textSize)-2;
this.ctx.translate(this.pos.x+0.5*this.size.x,this.pos.y+0.5*this.size.y+0.5*c);
this.ctx.scale(this.finalSc,this.finalSc);
this.ctx.moveTo(-b,0);
this.ctx.lineTo(b,0);
this.ctx.stroke();
this.ctx.restore()
},draw:function(){
this.idleDraw(this.butIm,
this.textCol,this.alp,this.pos.x,this.pos.y);
!0==this.snippetOn&&this.drawUnderLine()
},idleDraw:function(b,c,d,e,f){
void 0==b&&(b=this.butIm);
void 0==e&&(e=this.pos.x);
void 0==f&&(f=this.pos.y);
void 0==d&&(d=this.alp);
void 0==c&&(c=this.textCol);
this.ctxDrawer({
pic:ig.game.borderer.hidEle,x:e+this.half.x,y:f+this.half.y,sx:b.sx,sy:b.sy,sw:b.sw,sh:b.sh,scX:this.finalSc,scY:this.finalSc,alp:d,cent:!0
});
this.textDraw({
tx:this.butText,x:e+this.size.x/2+this.offs.x,y:f+this.size.y/2+this.offs.y,col:c,
px:this.textSize,scX:this.finalSc,scY:this.finalSc,alp:d
})
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-home").requires("game.entities.buttons.button-any-width").defines(function(){
EntityButtonHome=EntityButtonAnyWidth.extend({
finalWidth:374,butText:_STRINGS.Game.Submit,nextText:_STRINGS.Game.Continue,resultAlp:0,taskIndex:0,textCol:"#40373f",textSize:38,disabled:!1,butIm:new ig.Image("media/graphics/sprites/white_button.png"),init:function(b,c,d){
this.parent(b,c,d);
this.prerender()
},prerender:function(){
this.srcInfo=ig.game.borderer.set3SidedSrc(this.butIm,this.borderCornerSize);

this.dstInfo=ig.game.borderer.set3sidedDst(this.butIm,this.size,this.borderCornerSize);
this.butIm=this.butSrc=ig.game.borderer.prerenderBorder(this.butIm,this.size,this.srcInfo,this.dstInfo)
},tweenF:function(){

}
});
EntitySoundBut=EntityButtonHome.extend({
butText:" ",muteIm:null,unmuteIm:null,butIm:null,ignorePause:!0,zIndex:10002,whiteMuteIm:new ig.Image("media/graphics/sprites/white-mute.png"),whiteUnmuteIm:new ig.Image("media/graphics/sprites/white-unmute.png"),whiteButIm:new ig.Image("media/graphics/sprites/white_button.png"),
blackMuteIm:new ig.Image("media/graphics/sprites/black-mute.png"),blackUnmuteIm:new ig.Image("media/graphics/sprites/black-unmute.png"),blackButIm:new ig.Image("media/graphics/sprites/black_button.png"),init:function(b,c,d){
"home"==d.main.name?(this.muteIm=this.blackMuteIm,this.unmuteIm=this.blackUnmuteIm,this.butIm=this.whiteButIm):(this.muteIm=this.whiteMuteIm,this.unmuteIm=this.whiteUnmuteIm,this.butIm=this.blackButIm);
this.finalWidth=this.butIm.width;
this.parent(b,c,d)
},buttonTask:function(){
!0==
ig.soundHandler.bgmPlayer.muteFlag?(this.soundIm=this.muteIm,ig.soundHandler.unmuteBGM(),this.soundIm=this.unmuteIm):ig.soundHandler.muteBGM();
ig.game.io.storage.set(ig.game.soundKey,ig.soundHandler.checkBGM())
},draw:function(){
this.parent();
!0==ig.soundHandler.bgmPlayer.muteFlag?this.soundIm!=this.muteIm&&(this.soundIm=this.muteIm):this.soundIm!=this.unmuteIm&&(this.soundIm=this.unmuteIm);
this.drawer({
pic:this.soundIm,x:this.pos.x+0.5*this.size.x,y:this.pos.y+0.5*this.size.y,scX:this.finalSc,scY:this.finalSc,
cent:!0
})
}
});
EntityStartBut=EntityButtonHome.extend({
butText:_STRINGS.Game.start,buttonTask:function(){
this.sc=this.downSc;
this.tween({

},0.2,{
onComplete:function(){
ig.game.director.jumpTo(LevelTopic)
}.bind(this)
}).start()
},init:function(b,c,d){
this.parent(b,c,d);
this.pos.x-=0.5*this.size.x
}
});
EntityMoreBut=EntityButtonHome.extend({
butText:_STRINGS.Game.more,divSpawned:!1,clickableLayer:null,link:null,newWindow:!1,div_layer_name:"more-games",name:"moregames",init:function(b,c,d){
this.parent(b,c,d);

this.pos.x-=0.5*this.size.x;
ig.global.wm||(this.div_layer_name=d.div_layer_name?d.div_layer_name:"more-games",_SETTINGS.MoreGames.Enabled?(_SETTINGS.MoreGames.Link&&(this.link=_SETTINGS.MoreGames.Link),_SETTINGS.MoreGames.NewWindow&&(this.newWindow=_SETTINGS.MoreGames.NewWindow),this.clickableLayer=new ClickableDivLayer(this)):this.kill())
},show:function(){
var b=ig.domHandler.getElementById("#"+this.div_layer_name);
ig.domHandler.show(b)
},hide:function(){
var b=ig.domHandler.getElementById("#"+this.div_layer_name);

ig.domHandler.hide(b)
},buttonTask:function(){

}
})
});
ig.baked=!0;

ig.module("game.entities.home-control").requires("game.entities.plain","game.entities.buttons.button-home").defines(function(){
EntityHomeControl=EntityPlain.extend({
gravityFactor:0,type:ig.Entity.TYPE.B,zIndex:1,sc:2,gamePaused:!1,scX:1,scY:1,name:"home",logoIm:new ig.Image("media/graphics/sprites/title.png"),bgColour:"#48a2b5",init:function(b,c,d){
ig.global.wm||(this.parent(b,c,d),this.oriStat(),this.spawner())
},oriStat:function(){
this.size.x=ig.system.width;
this.size.y=ig.system.height
},spawner:function(){
ig.game.spawnEntity(EntityPointer,
800,800,{
main:this
});
this.soundBut=ig.game.spawnEntity(EntitySoundBut,ig.system.width-10,10,{
main:this
});
this.soundBut.pos.x-=this.soundBut.size.x;
ig.ua.mobile?(this.startBut=ig.game.spawnEntity(EntityStartBut,0.5*ig.system.width,0.6*ig.system.height,{
main:this
}),this.moreBut=ig.game.spawnEntity(EntityMoreBut,0.5*ig.system.width,0.68*ig.system.height,{
main:this
}),this.penguin=ig.game.spawnEntity(EntityPenguin,0.5*ig.system.width,0.78*ig.system.height,{
main:this,big:!0
}),_SETTINGS.MoreGames.Enabled||
(this.startBut.pos.y+=80)):(this.startBut=ig.game.spawnEntity(EntityStartBut,0.5*ig.system.width,0.63*ig.system.height,{
main:this
}),this.moreBut=ig.game.spawnEntity(EntityMoreBut,0.5*ig.system.width,0.75*ig.system.height,{
main:this
}),this.penguin=ig.game.spawnEntity(EntityPenguin,0.18*ig.system.width,0.545*ig.system.height,{
main:this,big:!0
}),_SETTINGS.MoreGames.Enabled||(this.startBut.pos.y+=50))
},tweenF:function(b){
switch(b){
case "enemyUp":this.tweener("enemy",{
off:{
y:0
}
},2,"enemyDown",1+3*Math.random())
}
},
update:function(){
ig.global.wm||this.parent()
},ready:function(){
ig.global.wm||(this.pointer=ig.game.getEntitiesByType(EntityPointer)[0])
},draw:function(){
this.parent();
ig.global.wm||(this.ctx.fillStyle=_STRINGS.bgColour,this.ctx.fillRect(0,0,ig.system.width,ig.system.height),this.drawer({
pic:this.logoIm,x:0.5*ig.system.width,y:0.33*ig.system.height,cent:!0
}))
}
})
});
ig.baked=!0;

ig.module("game.levels.home").requires("impact.image","game.entities.home-control").defines(function(){
LevelHome={
entities:[{
type:"EntityHomeControl",x:0,y:0
}],layer:[]
}
});
ig.baked=!0;

ig.module("game.entities.buttons.button-topic").requires("game.entities.plain-but","game.entities.buttons.button-home").defines(function(){
EntityButtonTopic=EntityPlainBut.extend({
finalWidth:374,butText:_STRINGS.Topics.of,half:{

},borderCornerSize:24,resultAlp:0,taskIndex:0,textCol:"#5a5259",textSize:38,overSc:0.95,downSc:0.92,disabled:!1,butIm:new ig.Image("media/graphics/sprites/white_button.png"),init:function(b,c,d){
this.parent(b,c,d);
this.sizeNPos();
this.prerender();
this.butText=this.butText.replace("*",
this.index+1);
this.textLine1=_STRINGS.Topics["lesson"+this.index][0];
this.textLine2=_STRINGS.Topics["lesson"+this.index][1];
!1==ig.game.topic[this.index]&&(this.locked=!0,this.alp=0.5)
},buttonTask:function(){
!0!=this.locked&&!0!=this.main.gamePaused&&(this.main.gamePaused=!0,ig.game.regenQuestion=!0,ig.game.level=this.index,ig.game.io.storage.isSet(ig.game["resumeKey"+ig.game.level])?this.main.resume.tweenF("moveDown"):this.main.setNewGame())
},sizeNPos:function(){
if(ig.ua.mobile){
this.size.x=Math.floor(ig.system.width);

this.size.y=Math.floor(0.2*ig.system.height);
this.gap=0;
var b=0.43*ig.system.height
}else this.size.x=Math.floor(0.6*ig.system.width),this.size.y=Math.floor(0.32*ig.system.height),this.gap=0,b=0.5*ig.system.height;
this.half.x=Math.floor(0.5*this.size.x);
this.half.y=Math.floor(0.5*this.size.y);
var c=this.size.y+this.gap;
this.startY=b-1.5*c;
this.pos.y=this.startY+this.index*c;
this.pos.x-=0.5*this.size.x
},draw:function(){
this.idleDraw(this.butIm,this.textCol,this.alp,this.pos.x,this.pos.y);
this.textDraw({
tx:this.butText,
x:this.pos.x+this.half.x,y:this.pos.y+this.half.y-0.49*this.half.y*this.finalSc,px:38,scX:this.finalSc,scY:this.finalSc,col:this.textCol
});
this.textDraw({
tx:this.textLine1,x:this.pos.x+this.half.x,y:this.pos.y+this.half.y+0.1*this.half.y*this.finalSc,px:22,scX:this.finalSc,scY:this.finalSc,col:this.textCol,alp:0.9
});
this.textDraw({
tx:this.textLine2,x:this.pos.x+this.half.x,y:this.pos.y+this.half.y+0.46*this.half.y*this.finalSc,px:22,scX:this.finalSc,scY:this.finalSc,col:this.textCol,alp:0.9
})
},idleDraw:function(b,
c,d,e,f){
void 0==b&&(b=this.butIm);
void 0==e&&(e=this.pos.x);
void 0==f&&(f=this.pos.y);
void 0==d&&(d=this.alp);
this.ctxDrawer({
pic:ig.game.borderer.hidEle,x:e+this.half.x,y:f+this.half.y,sx:b.sx,sy:b.sy,sw:b.sw,sh:b.sh,scX:this.finalSc,scY:this.finalSc,alp:d,cent:!0
})
},prerender:function(){
this.srcInfo=ig.game.borderer.set9SidedSrc(this.butIm,this.borderCornerSize);
this.dstInfo=ig.game.borderer.set9sidedDst(this.size,this.borderCornerSize);
this.butIm=this.butSrc=ig.game.borderer.prerenderBorder(this.butIm,
this.size,this.srcInfo,this.dstInfo)
},tweenF:function(){

}
});
EntityBackBut=EntityButtonHome.extend({
butText:" ",ignorePause:!0,backIm:new ig.Image("media/graphics/sprites/back.png"),buttonTask:function(){
this.tween({

},0.2,{
onComplete:function(){
ig.game.director.jumpTo(LevelHome)
}.bind(this)
}).start()
},init:function(b,c,d){
this.finalWidth=this.butIm.width;
this.parent(b,c,d)
},draw:function(){
this.parent();
this.drawer({
pic:this.backIm,x:this.pos.x+0.5*this.size.x,y:this.pos.y+0.5*this.size.y,scX:this.finalSc,
scY:this.finalSc,cent:!0
})
}
})
});
ig.baked=!0;

ig.module("game.entities.resume-panel").requires("game.entities.plain-but","game.entities.buttons.button-home").defines(function(){
EntityResumePanel=EntityPlain.extend({
gravityFactor:0,type:ig.Entity.TYPE.B,zIndex:1E4,sc:2,gamePaused:!1,scX:1,scY:1,name:"game",bgColour:"#f7f7f7",size:{
x:1,y:1
},percent:0,smallRadius:38,bigRadius:65,radius:20,alp:0,leadY:-800,init:function(b,c,d){
ig.global.wm||(this.parent(b,c,d),ig.game.sortEntitiesDeferred(),this.oriStat(),this.yes=ig.game.spawnEntity(EntityButtonResumeYes,
this.pos.x-20+0.5*this.size.x,this.pos.y+0.6*this.size.y,{
main:this.main,menu:this,zIndex:this.zIndex+1
}),this.no=ig.game.spawnEntity(EntityButtonResumeNo,this.pos.x+20+0.5*this.size.x,this.pos.y+0.6*this.size.y,{
main:this.main,menu:this,zIndex:this.zIndex+1
}))
},oriStat:function(){
ig.ua.mobile?(this.size.x=500,this.size.y=0.2*ig.system.height,this.pos.x=0.5*ig.system.width-0.5*this.size.x,this.oriPos.y=0.43*ig.system.height-0.5*this.size.y,this.pos.y=this.oriPos.y,this.textSize=26):(this.size.x=520,
this.size.y=0.34*ig.system.height,this.pos.x=0.5*ig.system.width-0.5*this.size.x,this.oriPos.y=0.5*ig.system.height-0.5*this.size.y,this.pos.y=this.oriPos.y,this.textSize=22)
},spawner:function(){

},tweenF:function(b){
switch(b){
case "moveUp":this.tweening=!0;
this.tweener("this",{

},0.1,"moveUp2");
break;
case "moveUp2":this.tweening=!0;
this.tweener("this",{
leadY:-500,alp:0
},0.3,"unpause");
break;
case "moveDown":this.tweening=!0;
this.tweener("this",{
leadY:0,alp:1
},0.3,"doneTween");
break;
case "doneTween":this.tweening=
!1;
break;
case "unpause":this.main.gamePaused=!1
}
},update:function(){
ig.global.wm||(this.parent(),this.pos.y=this.oriPos.y+this.leadY)
},ready:function(){
ig.global.wm||(this.pointer=ig.game.getEntitiesByType(EntityPointer)[0])
},drawLeave:function(){
ig.game.roundedBar.roundRect(this.pos.x+0.5*this.size.x,this.pos.y+0.5*this.size.y,this.size.x,this.size.y,this.radius,!0);
this.ctx.closePath();
this.ctx.fillStyle="#5a5259";
this.ctx.fill();
this.textDraw({
col:"white",tx:_STRINGS.Game.resume,px:this.textSize,
x:this.pos.x+0.5*this.size.x,y:this.pos.y+0.5*this.size.y-30
})
},draw:function(){
this.parent();
ig.global.wm||this.drawLeave()
}
});
EntityButtonResume=EntityPlainBut.extend({
butIm:new ig.Image("media/graphics/sprites/quit_button.png"),answerIm:null,init:function(b,c,d){
this.parent(b,c,d)
},buttonTask:function(){
!0!=this.main.gamePaused&&(this.main.gamePaused=!0,this.main.quitMenu.tweenF("moveDown"))
}
});
EntityButtonResumeYes=EntityButtonHome.extend({
butIm:new ig.Image("media/graphics/sprites/white_button.png"),
ignorePause:!0,textSize:30,textCol:"#5a5259",answerIm:null,butText:_STRINGS.Game.Yes,finalWidth:120,init:function(b,c,d){
this.parent(b,c,d);
this.pos.x-=this.size.x;
this.oriPos.y=this.pos.y;
this.pos.y=this.oriPos.y+this.menu.leadY
},buttonTask:function(){
!0!=this.menu.tweening&&(this.menu.tweening=!0,ig.game.loadGame=!0,this.tween({

},0.2,{
onComplete:function(){
ig.game.director.jumpTo(LevelGame)
}.bind(this)
}).start())
},update:function(){
this.parent();
this.pos.y=this.oriPos.y+this.menu.leadY
}
});
EntityButtonResumeNo=
EntityButtonHome.extend({
textCol:"#5a5259",ignorePause:!0,textSize:30,butIm:new ig.Image("media/graphics/sprites/white_button.png"),answerIm:null,butText:_STRINGS.Game.No,finalWidth:120,init:function(b,c,d){
this.parent(b,c,d);
this.oriPos.y=this.pos.y;
this.pos.y=this.oriPos.y+this.menu.leadY
},update:function(){
this.parent();
this.pos.y=this.oriPos.y+this.menu.leadY
},buttonTask:function(){
!0!=this.menu.tweening&&(this.sc=this.downSc,this.main.setNewGame())
}
})
});
ig.baked=!0;

ig.module("game.entities.topic-control").requires("game.entities.plain","game.entities.buttons.button-topic","game.entities.resume-panel").defines(function(){
EntityTopicControl=EntityPlain.extend({
gravityFactor:0,type:ig.Entity.TYPE.B,zIndex:1,sc:2,gamePaused:!1,scX:1,scY:1,name:"home",logoIm:new ig.Image("media/graphics/sprites/title.png"),bgColour:"#48a2b5",init:function(b,c,d){
ig.global.wm||(this.parent(b,c,d),ig.game.io.storage.isSet(ig.game.topicKey)&&(ig.game.topic=ig.game.io.storage.get(ig.game.topicKey)),
this.oriStat(),this.spawner())
},oriStat:function(){
this.size.x=ig.system.width;
this.size.y=ig.system.height
},setNewGame:function(){
ig.game.vocab=[];
ig.game.loadGame=!1;
ig.game.getVocab();
this.tween({

},0.2,{
onComplete:function(){
ig.game.director.jumpTo(LevelGame)
}.bind(this)
}).start()
},spawner:function(){
ig.game.spawnEntity(EntityPointer,800,800,{
main:this
});
this.soundBut=ig.game.spawnEntity(EntitySoundBut,ig.system.width-10,10,{
main:this
});
this.soundBut.pos.x-=this.soundBut.size.x;
ig.game.spawnEntity(EntityBackBut,
10,10,{
main:this
});
ig.game.spawnEntity(EntityButtonTopic,0.5*ig.system.width,10,{
main:this,index:0
});
ig.game.spawnEntity(EntityButtonTopic,0.5*ig.system.width,10,{
main:this,index:1
});
ig.game.spawnEntity(EntityButtonTopic,0.5*ig.system.width,10,{
main:this,index:2
});
this.penguin=ig.ua.mobile?ig.game.spawnEntity(EntityPenguin,0.5*ig.system.width,0.78*ig.system.height,{
main:this,big:!0
}):ig.game.spawnEntity(EntityPenguin,0.115*ig.system.width,0.6651*ig.system.height,{
main:this,big:!0
});
this.resume=ig.game.spawnEntity(EntityResumePanel,
0.5*ig.system.width,0.78*ig.system.height,{
main:this
})
},tweenF:function(b){
switch(b){
case "enemyUp":this.tweener("enemy",{
off:{
y:0
}
},2,"enemyDown",1+3*Math.random())
}
},update:function(){
ig.global.wm||this.parent()
},ready:function(){
ig.global.wm||(this.pointer=ig.game.getEntitiesByType(EntityPointer)[0])
},draw:function(){
this.parent();
ig.global.wm||(this.ctx.fillStyle=_STRINGS.bgColour,this.ctx.fillRect(0,0,ig.system.width,ig.system.height))
}
})
});
ig.baked=!0;

ig.module("game.levels.topic").requires("impact.image","game.entities.topic-control").defines(function(){
LevelTopic={
entities:[{
type:"EntityTopicControl",x:0,y:0
}],layer:[]
}
});
ig.baked=!0;

ig.module("game.entities.buttons.button-continue").requires("game.entities.buttons.button-any-width").defines(function(){
EntityButtonContinue=EntityButtonAnyWidth.extend({
finalWidth:500,butText:_STRINGS.Game.Submit,nextText:_STRINGS.Game.Continue,tasks:["checkAnswer","next","home"],butTexts:[_STRINGS.Game.Submit,_STRINGS.Game.Continue,_STRINGS.Game.OK],resultAlp:0,taskIndex:0,textCol:"white",textSize:38,idleCol:"white",disabledCol:"#bfbfbf",disabled:!1,idleIm:new ig.Image("media/graphics/sprites/blue_button.png"),
doneIm:new ig.Image("media/graphics/sprites/textbox-done.png"),init:function(b,c,d){
this.parent(b,c,d);
this.butText=this.butTexts[this.taskIndex];
this.prerender();
"home"==this.tasks[this.taskIndex]&&(this.clickTimer=new ig.Timer,this.clickTime=1)
},prerender:function(){
this.srcInfo=ig.game.borderer.set3SidedSrc(this.butIm,this.borderCornerSize);
this.dstInfo=ig.game.borderer.set3sidedDst(this.butIm,this.size,this.borderCornerSize);
this.butSrc=ig.game.borderer.prerenderBorder(this.butIm,this.size,this.srcInfo,
this.dstInfo);
this.idleSrc=ig.game.borderer.prerenderBorder(this.idleIm,this.size,this.srcInfo,this.dstInfo);
this.doneSrc=ig.game.borderer.prerenderBorder(this.doneIm,this.size,this.srcInfo,this.dstInfo);
this.butIm=this.butSrc
},toggleNext:function(){
this.taskIndex++;
this.butText=this.nextText;
!0==this.disabled&&this.tweenF("result")
},tweenOn:function(){
!0==this.disabled&&0==this.resultAlp&&this.tweenF("tweenOn")
},toggleOn:function(){
this.disabled=!1;
this.butIm=this.idleSrc;
this.textCol=this.idleCol
},
toggleOff:function(){
this.disabled=!0;
this.butIm=this.doneSrc;
this.textCol=this.disabledCol
},buttonTask:function(){
if(!0!=this.disabled)switch(this.tasks[this.taskIndex]){
case "checkAnswer":this.question.checkAnswer();
break;
case "next":!0==this.main.allowNext&&(!0==this.main.gameOver?(ig.game.win=!1,ig.game.director.jumpTo(LevelResult)):this.main.nextQuestion());
break;
case "home":this.clickTimer.delta()>this.clickTime&&ig.game.director.jumpTo(LevelTopic)
}
},tweenF:function(b){
switch(b){
case "result":this.resultAlp=
0;
this.tweener("this",{
resultAlp:1
},0.3,"doneAlp",0.2);
break;
case "tweenOn":this.resultAlp=0;
this.tweener("this",{
resultAlp:1
},0.3,"doneAlp");
break;
case "doneAlp":this.resultAlp=0,this.alp=1,this.toggleOn()
}
},draw:function(){
this.parent();
0<this.resultAlp&&this.idleDraw(this.idleSrc,this.idleCol,this.resultAlp)
}
})
});
ig.baked=!0;

ig.module("game.entities.question-picture-choice").requires("game.entities.plain","game.entities.buttons.button-continue").defines(function(){
EntityQuestionPictureChoice=EntityPlain.extend({
gravityFactor:0,type:ig.Entity.TYPE.B,zIndex:2,sc:2,gamePaused:!1,scX:1,scY:1,name:"home",totalChoice:6,questionIndex:0,choices:[],answerBut:[],bgColour:"#48a2b5",answered:!1,language:["en","spanish"],chosenAnswer:null,init:function(b,c,d){
ig.global.wm||(this.parent(b,c,d),this.oriStat(),this.generateLanguage(),
this.generateQuestion(),this.spawner())
},oriStat:function(){
this.size.x=ig.system.width;
this.size.y=ig.system.height;
this.text=ig.ua.mobile?{
y:0.145*ig.system.height
}:{
y:0.14*ig.system.height
}
},generateLanguage:function(){
!0==ig.game.justLoad?(this.questionLanguage=ig.game.questionLanguage,this.answerLanguage=ig.game.answerLanguage):(this.questionLanguage=this.language[0],this.answerLanguage=this.language[1],ig.game.questionLanguage=this.questionLanguage,ig.game.answerLanguage=this.answerLanguage)
},
generateQuestion:function(){
this.taken=[];
this.questionText=_STRINGS.pictureQuestionsText;
this.questionIndex=ig.game.pictureIndex;
this.questionChosen=ig.game.pictureQuestions[this.questionIndex];
this.taken.push(this.questionChosen[this.answerLanguage]);
this.questionText=this.questionText.replace("#",ig.game.pictureQuestions[this.questionIndex][this.questionLanguage]);
this.choices.push(this.questionChosen);
this.fillFakeAnswer();
this.choices=this.shuffleArray(this.choices)
},fillFakeAnswer:function(){
for(;
this.choices.length<
this.totalChoice;
){
var b=Math.floor(_STRINGS.pictureAllVault.length*Math.random());
-1==this.taken.indexOf(_STRINGS.pictureAllVault[b][this.answerLanguage])&&b<_STRINGS.pictureAllVault.length&&(this.taken.push(this.deepCopy(_STRINGS.pictureAllVault[b][this.answerLanguage])),this.choices.push(this.deepCopy(_STRINGS.pictureAllVault[b])))
}
},checkAnswer:function(){
!0!=this.answered&&(this.answered=!0,this.chosenAnswer[this.questionLanguage]==this.questionChosen[this.questionLanguage]?(this.main.addScore(),
this.showResult(!0)):(this.main.minusLife(),this.showResult(!1,this.questionChosen[this.answerLanguage],this.questionChosen[this.answerLanguage])))
},showResult:function(b,c,d){
ig.game.pictureIndex++;
this.result=ig.game.spawnEntity(EntityResultFlag,-60,ig.ua.mobile?0.85*ig.system.height:0.78*ig.system.height,{
main:this.main,feedback:d,correct:b,answer:c,question:this
})
},spawner:function(){
!0==ig.game.justLoad?this.choices=this.deepCopy(ig.game.choices):ig.game.choices=this.deepCopy(this.choices);
for(var b=
0;
b<this.choices.length;
b++)this.answerBut.push(ig.game.spawnEntity(EntityAnswerPicture,100,100,{
main:this.main,question:this,posIndex:b,answerChoice:this.choices[b],answerLanguage:this.answerLanguage
}));
this.continueBut=ig.ua.mobile?ig.game.spawnEntity(EntityButtonContinue,0.5*ig.system.width,0.965*ig.system.height-15,{
main:this.main,question:this,finalWidth:430
}):ig.game.spawnEntity(EntityButtonContinue,0.5*ig.system.width,ig.system.height-22,{
main:this.main,question:this
});
this.continueBut.pos.x-=
this.continueBut.half.x;
this.continueBut.pos.y-=this.continueBut.size.y;
this.continueBut.toggleOff()
},tweenF:function(b){
switch(b){
case "enemyUp":this.tweener("enemy",{
off:{
y:0
}
},2,"enemyDown",1+3*Math.random())
}
},update:function(){
ig.global.wm||this.parent()
},ready:function(){
ig.global.wm||(this.pointer=ig.game.getEntitiesByType(EntityPointer)[0])
},draw:function(){
this.parent();
ig.global.wm||this.textDraw({
tx:this.questionText,x:0.5*ig.system.width,y:this.text.y,col:"#5a5259",px:20
})
}
})
});

ig.baked=!0;

ig.module("game.entities.answer-word-click").requires("game.entities.buttons.button-any-width").defines(function(){
EntityAnswerWordClick=EntityButtonAnyWidth.extend({
finalWidth:500,butText:null,textCol:"#5e565d",textSize:25,snippetOn:!1,snippetDir:"top",snippetTakeText:!0,name:"snippetArea",butIm:new ig.Image("media/graphics/sprites/textbox.png"),selectedIm:new ig.Image("media/graphics/sprites/textbox2.png"),idleIm:new ig.Image("media/graphics/sprites/textbox.png"),idleCol:"#5e565d",selectedCol:"#5e565d",init:function(b,
c,d){
this.parent(b,c,d);
this.oriStat();
this.prerender()
},prerender:function(){
this.srcInfo=ig.game.borderer.set3SidedSrc(this.butIm,this.borderCornerSize);
this.dstInfo=ig.game.borderer.set3sidedDst(this.butIm,this.size,this.borderCornerSize);
this.butIm=this.butSrc=ig.game.borderer.prerenderBorder(this.butIm,this.size,this.srcInfo,this.dstInfo);
this.idleSrc=ig.game.borderer.prerenderBorder(this.idleIm,this.size,this.srcInfo,this.dstInfo);
this.selectedSrc=ig.game.borderer.prerenderBorder(this.selectedIm,
this.size,this.srcInfo,this.dstInfo);
this.butIm=this.idleSrc
},oriStat:function(){
this.parent();
this.butText=this.answerChoice[this.answerLanguage];
this.pos.x=0.5*ig.system.width-0.5*this.size.x;
this.finalWidth=this.textW(this.butText,this.textSize)+60;
if(ig.ua.mobile)var b=0.53*ig.system.height,c=20;
else b=0.51*ig.system.height,c=10;
this.pos.y=b+this.posIndex*(this.size.y+c)-0.5*(this.question.totalChoice*(this.size.y+c)-c);
"spanish"==this.answerLanguage&&(this.sound=this.butText,this.setSound(),
-1==ig.game.vocab.indexOf(this.butText.toLowerCase())&&(ig.game.vocab.push(this.deepCopy(this.butText.toLowerCase())),this.snippetOn=!0,this.snippetTimer=new ig.Timer,this.snippetTime=0.1,this.snippetMouse={
x:0,y:0
},this.snippetText=this.answerChoice.en))
},delayCheckSnippet:function(){
!1!=this.snippetOn&&!0!=this.main.gamePaused&&(this.pointer.hoveringItem==this?this.main.snippet.chosenArea!=this&&(this.pointer.pos.x!=this.snippetMouse.x||this.pointer.pos.y!=this.snippetMouse.y?(this.snippetMouse.x=
this.pointer.pos.x,this.snippetMouse.y=this.pointer.pos.y,this.snippetTimer.reset()):this.snippetTimer.delta()>this.snippetTime&&(this.sound&&this.sounder(this.sound),this.main.snippet.chosenArea=this,this.main.snippet.reGen())):this.snippetTimer.reset())
},checkSnippet:function(){
!1!=this.snippetOn&&!0!=this.main.gamePaused&&(this.pointer.hoveringItem==this&&this.main.snippet.chosenArea!=this)&&(this.sound&&this.sounder(this.sound),this.main.snippet.chosenArea=this,this.main.snippet.reGen())
},draw:function(){
this.parent()
},
update:function(){
ig.global.wm||(this.parent(),this.delayCheckSnippet())
},buttonTask:function(){
if(!0!=this.question.answered){
this.question.continueBut.tweenOn();
for(var b=0;
b<this.question.answerBut.length;
b++){
var c=this.question.answerBut[b];
c.butIm=c.idleSrc;
c.textCol=c.idleCol
}this.question.chosenAnswer=this.answerChoice;
this.butIm=this.selectedSrc;
this.textCol=this.selectedCol;
this.sound&&this.sounder(this.sound)
}
}
})
});
ig.baked=!0;

ig.module("game.entities.question-word-click").requires("game.entities.plain","game.entities.buttons.button-continue","game.entities.answer-word-click").defines(function(){
EntityQuestionWordClick=EntityPlain.extend({
gravityFactor:0,type:ig.Entity.TYPE.B,zIndex:2,sc:2,gamePaused:!1,answered:!1,scX:1,scY:1,name:"home",totalChoice:5,questionIndex:0,choices:[],answerBut:[],bgColour:"#48a2b5",answered:!1,snippetOn:!0,language:["spanish","en"],chosenAnswer:null,init:function(b,c,d){
ig.global.wm||(this.parent(b,
c,d),this.oriStat(),this.generateLanguage(),this.generateQuestion(),this.spawner(),"spanish"==this.questionLanguage&&this.generateSnippetArea())
},oriStat:function(){
this.size.x=ig.system.width;
this.size.y=ig.system.height;
this.text=ig.ua.mobile?{
y:0.21*ig.system.height
}:{
y:0.14*ig.system.height
};
this.text.x=0.5*ig.system.width;
this.text.size=20
},buttonTask:function(){
for(var b=0;
b<this.question.answerBut.length;
b++){
var c=this.question.answerBut[b];
c.butIm=c.idleIm
}this.question.chosenAnswer=this.answerIndex;

this.butIm=this.selectedIm
},generateLanguage:function(){
if(!0==ig.game.justLoad)this.questionLanguage=ig.game.questionLanguage,this.answerLanguage=ig.game.answerLanguage;
else{
if(ig.game.gameIndex>ig.game.startRandomLanguage||"EntityQuestionPictureChoice"!=ig.game.questionTypes[0])this.language=this.shuffleArray(this.language);
this.questionLanguage=this.language[0];
this.answerLanguage=this.language[1];
ig.game.questionLanguage=this.questionLanguage;
ig.game.answerLanguage=this.answerLanguage
}
},generateSnippetArea:function(){
if(!0==
this.snippetOn&&-1==ig.game.vocab.indexOf(ig.game.wordQuestions[this.questionIndex][this.questionLanguage].toLowerCase())){
ig.game.vocab.push(ig.game.wordQuestions[this.questionIndex][this.questionLanguage].toLowerCase());
var b=this.questionText.substr(0,this.questionText.indexOf('"'+ig.game.wordQuestions[this.questionIndex][this.questionLanguage])+1),b=this.text.x-0.5*this.textW(this.questionText,this.text.size)+this.textW(b,this.text.size);
ig.game.spawnEntity(EntitySnippetArea,b,this.text.y,{
main:this.main,
areaText:ig.game.wordQuestions[this.questionIndex].spanish,butText:ig.game.wordQuestions[this.questionIndex].en,textSize:this.text.size
})
}
},generateQuestion:function(){
this.taken=[];
this.questionText=_STRINGS.pictureQuestionsText;
this.questionIndex=ig.game.wordIndex;
this.questionChosen=ig.game.wordQuestions[this.questionIndex];
this.taken.push(this.questionChosen.en);
this.questionText=this.questionText.replace("#",ig.game.wordQuestions[this.questionIndex][this.questionLanguage]);
this.choices.push(this.questionChosen);

this.fillFakeAnswer();
this.choices=this.shuffleArray(this.choices)
},fillFakeAnswer:function(){
for(;
this.choices.length<this.totalChoice;
){
var b=Math.floor(ig.game.wordQuestions.length*Math.random());
-1==this.taken.indexOf(ig.game.wordQuestions[b].en)&&b<ig.game.wordQuestions.length&&(this.taken.push(this.deepCopy(ig.game.wordQuestions[b].en)),this.choices.push(this.deepCopy(ig.game.wordQuestions[b])))
}
},checkAnswer:function(){
!0!=this.answered&&(this.answered=!0,this.chosenAnswer[this.questionLanguage]==
this.questionChosen[this.questionLanguage]?(this.main.addScore(),this.showResult(!0)):(this.main.minusLife(),this.showResult(!1,this.questionChosen[this.answerLanguage])))
},showResult:function(b,c,d){
ig.game.wordIndex++;
this.result=ig.game.spawnEntity(EntityResultFlag,-60,ig.ua.mobile?0.85*ig.system.height:0.78*ig.system.height,{
main:this.main,feedback:d,correct:b,answer:c,question:this
})
},spawner:function(){
!0==ig.game.justLoad?this.choices=this.deepCopy(ig.game.choices):ig.game.choices=this.deepCopy(this.choices);

for(var b=0;
b<this.choices.length;
b++)this.answerBut.push(ig.game.spawnEntity(EntityAnswerWordClick,100,100,{
main:this.main,question:this,posIndex:b,answerLanguage:this.answerLanguage,answerChoice:this.choices[b]
}));
this.continueBut=ig.ua.mobile?ig.game.spawnEntity(EntityButtonContinue,0.5*ig.system.width,0.965*ig.system.height-15,{
main:this.main,question:this,finalWidth:430
}):ig.game.spawnEntity(EntityButtonContinue,0.5*ig.system.width,ig.system.height-22,{
main:this.main,question:this
});
this.continueBut.pos.x-=
this.continueBut.half.x;
this.continueBut.pos.y-=this.continueBut.size.y;
this.continueBut.toggleOff()
},tweenF:function(b){
switch(b){
case "enemyUp":this.tweener("enemy",{
off:{
y:0
}
},2,"enemyDown",1+3*Math.random())
}
},update:function(){
ig.global.wm||this.parent()
},ready:function(){
ig.global.wm||(this.pointer=ig.game.getEntitiesByType(EntityPointer)[0])
},draw:function(){
this.parent();
ig.global.wm||this.textDraw({
tx:this.questionText,x:this.text.x,y:this.text.y,col:"#5a5259",px:this.text.size
})
}
})
});

ig.baked=!0;

ig.module("game.entities.answer-word-pair").requires("game.entities.buttons.button-any-width").defines(function(){
EntityAnswerWordPair=EntityButtonAnyWidth.extend({
finalWidth:500,butText:null,textCol:"#5e565d",textSize:25,resultIm:null,correct:!1,butIm:new ig.Image("media/graphics/sprites/textbox.png"),flashIm:new ig.Image("media/graphics/sprites/blue_button.png"),selectedIm:null,idleIm:null,enSelectIm:new ig.Image("media/graphics/sprites/en-select.png"),enIdleIm:new ig.Image("media/graphics/sprites/en-idle.png"),spanishSelectIm:new ig.Image("media/graphics/sprites/spanish-select.png"),
spanishIdleIm:new ig.Image("media/graphics/sprites/spanish-idle.png"),correctIm:new ig.Image("media/graphics/sprites/textbox-correct.png"),wrongIm:new ig.Image("media/graphics/sprites/textbox-wrong.png"),doneIm:new ig.Image("media/graphics/sprites/textbox-done.png"),idleCol:"#5e565d",selectedCol:"#5e565d",resultAlp:0,init:function(b,c,d){
this.parent(b,c,d);
"en"==this.language?(this.selectedIm=this.enSelectIm,this.idleIm=this.enIdleIm):(this.selectedIm=this.spanishSelectIm,this.idleIm=this.spanishIdleIm);

this.finalWidth=this.textW(this.butText,this.textSize)+60;
this.oriStat();
this.prerender();
"spanish"==this.language&&(this.sound=this.butText,this.setSound())
},prerender:function(){
this.srcInfo=ig.game.borderer.set3SidedSrc(this.butIm,this.borderCornerSize);
this.dstInfo=ig.game.borderer.set3sidedDst(this.butIm,this.size,this.borderCornerSize);
this.idleSrc=ig.game.borderer.prerenderBorder(this.idleIm,this.size,this.srcInfo,this.dstInfo);
this.selectedSrc=ig.game.borderer.prerenderBorder(this.selectedIm,
this.size,this.srcInfo,this.dstInfo);
this.flashSrc=ig.game.borderer.prerenderBorder(this.flashIm,this.size,this.srcInfo,this.dstInfo);
this.correctSrc=ig.game.borderer.prerenderBorder(this.correctIm,this.size,this.srcInfo,this.dstInfo);
this.wrongSrc=ig.game.borderer.prerenderBorder(this.wrongIm,this.size,this.srcInfo,this.dstInfo);
this.doneSrc=ig.game.borderer.prerenderBorder(this.doneIm,this.size,this.srcInfo,this.dstInfo);
this.butIm=this.idleSrc
},tweenF:function(b){
switch(b){
case "fadeIn":this.tweener("this",
{
alp:1
},0.05);
break;
case "fadeOut":this.tweener("this",{
alp:0.6
},0.05);
break;
case "result":this.tweener("this",{

},0.2,"result2");
break;
case "result2":this.tweener("this",{

},0.1,"clickable");
this.tweener("this",{
resultAlp:0
},0.3,"doneAlp");
break;
case "clickable":this.question.en=!1;
this.question.spanish=!1;
break;
case "doneAlp":!0==this.correct&&this.done(),this.alp=1,this.question.checkAnswer(),this.tweening=!1
}
},clicked:function(){
!0!=this.question[this.language]&&this.parent()
},oriStat:function(){
this.parent();

this.butText=ig.game.wordQuestions[this.answerIndex][this.language];
this.pos.x=0.5*ig.system.width-0.5*this.size.x;
if(ig.ua.mobile)var b=0.53*ig.system.height,c=20;
else b=0.51*ig.system.height,c=10;
this.pos.y=b+this.posIndex*(this.size.y+c)-0.5*(this.question.totalChoice*(this.size.y+c)-c)
},update:function(){
this.parent();
!0!=this.correct&&-1==this.question.chosenAnswer.indexOf(this)&&(!0==this.question[this.language]?1==this.alp&&this.tweenF("fadeOut"):0.6==this.alp&&this.tweenF("fadeIn"))
},buttonTask:function(){
if(1==
this.alp&&!0!=this.tweening&&!0!=this.correct&&!0!=this.question.answered){
this.sound&&this.sounder(this.sound);
var b=this.question.chosenAnswer.indexOf(this);
-1<b?(this.letGo(),this.question.chosenAnswer.splice(b,1)):(this.question.chosenAnswer.push(this),this.choose());
2==this.question.chosenAnswer.length&&(this.tweening=!0,ig.game.wordQuestions[this.question.chosenAnswer[0].answerIndex].en==ig.game.wordQuestions[this.question.chosenAnswer[1].answerIndex].en&&this.question.chosenAnswer[0].language!=
this.question.chosenAnswer[1].language?(this.question.chosenAnswer[0].correct(),this.question.chosenAnswer[1].correct(),this.question.answeredTotal+=2):(this.question.chosenAnswer[0].wrong(),this.question.chosenAnswer[1].wrong()),this.question.chosenAnswer.length=0)
}
},letGo:function(){
this.butIm=this.idleSrc;
this.textCol=this.idleCol
},choose:function(){
this.question[this.language]=!0;
this.butIm=this.selectedSrc;
this.textCol=this.selectedCol
},done:function(){
this.disabled=!0;
this.butIm=this.doneSrc;

this.textCol="#bfbfbf"
},correct:function(){
this.correct=!0;
this.resultIm=this.correctSrc;
this.resultCol="white";
this.resultAlp=1;
this.done();
this.tweenF("result")
},wrong:function(){
this.resultIm=this.wrongSrc;
this.resultCol="white";
this.resultAlp=1;
this.letGo();
this.tweenF("result")
},flash:function(){
!0!=this.correct&&(this.resultIm=this.flashSrc,this.resultCol="white",this.resultAlp=1,this.tweenF("result"))
},draw:function(){
this.parent();
0<this.resultAlp&&this.idleDraw(this.resultIm,this.resultCol,
this.resultAlp)
}
})
});
ig.baked=!0;

ig.module("game.entities.question-word-pair").requires("game.entities.plain","game.entities.buttons.button-continue","game.entities.answer-word-pair").defines(function(){
EntityQuestionWordPair=EntityPlain.extend({
gravityFactor:0,type:ig.Entity.TYPE.B,zIndex:2,sc:2,gamePaused:!1,answered:!1,scX:1,scY:1,name:"home",totalCol:4,totalChoice:12,questionIndex:0,choicesIndex:[],pairIndex:[],answerBut:[],bgColour:"#48a2b5",answeredTotal:0,en:!1,spanish:!1,chosenAnswer:[],init:function(b,c,d){
ig.global.wm||
(this.parent(b,c,d),this.oriStat(),this.generateQuestion(),this.spawner(),this.anySizeAlign())
},oriStat:function(){
this.size.x=ig.system.width;
this.size.y=ig.system.height;
this.text=ig.ua.mobile?{
y:0.18*ig.system.height,textSize:25
}:{
y:0.15*ig.system.height,textSize:23
}
},buttonTask:function(){
for(var b=0;
b<this.question.answerBut.length;
b++){
var c=this.question.answerBut[b];
c.butIm=c.idleIm
}this.question.chosenAnswer=this.answerIndex;
this.butIm=this.selectedIm
},generateQuestion:function(){
this.questionText=
this.deepCopy(_STRINGS.pairQuestionsText);
this.fillPairAnswer();
this.enChoices=[];
this.spanishChoices=[];
for(var b=0;
b<this.pairIndex.length;
b++)this.enChoices.push({
language:"en",answerIndex:this.pairIndex[b]
}),this.spanishChoices.push({
language:"spanish",answerIndex:this.pairIndex[b]
});
this.enChoices=this.shuffleArray(this.enChoices);
this.spanishChoices=this.shuffleArray(this.spanishChoices);
this.choicesIndex=this.spanishChoices.concat(this.enChoices)
},fillPairAnswer:function(){
for(;
this.pairIndex.length<
this.totalChoice/2;
){
var b=Math.floor(ig.game.wordQuestions.length*Math.random());
-1==this.pairIndex.indexOf(b)&&b<ig.game.wordQuestions.length&&this.pairIndex.push(b)
}
},checkAnswer:function(){
this.answeredTotal==this.totalChoice&&!0!=this.answered&&(this.answered=!0,this.main.addScore(),this.showResult(!0))
},showResult:function(b,c){
this.result=ig.game.spawnEntity(EntityResultFlag,-60,ig.ua.mobile?0.85*ig.system.height:0.78*ig.system.height,{
main:this.main,correct:b,answer:c,question:this
})
},anySizeAlign:function(){
var b=
[],c=0;
if(ig.ua.mobile)var d=0.5*ig.system.height,e=10,f=3,l=15;
else d=0.5*ig.system.height,e=5,f=3,l=15;
for(var p=Math.floor(this.totalChoice/f),n=0;
n<this.choicesIndex.length;
n++){
var j=Math.floor(n/f);
void 0==b[j]&&(b[j]={
totalWidth:0,sizes:[]
});
b[j].totalWidth+=this.answerBut[n].size.x;
b[j].sizes.push(this.answerBut[n].size.x);
0!=n%f&&(b[j].totalWidth+=e);
c=this.answerBut[n].size.y
}d-=0.5*(p*c+(p-1)*e);
for(n=0;
n<this.answerBut.length;
n++){
for(var j=Math.floor(n/f),p=n%f,m=0,q=0;
q<p;
q++)m+=b[j].sizes[q],
m+=e;
this.answerBut[n].pos.x=0.5*ig.system.width-0.5*b[j].totalWidth+m;
this.answerBut[n].pos.y=d+j*c+e*(j-1)+(5<n?l:-l)
}
},spawner:function(){
!0==ig.game.justLoad?this.choicesIndex=this.deepCopy(ig.game.choicesIndex):ig.game.choicesIndex=this.deepCopy(this.choicesIndex);
for(var b=0;
b<this.choicesIndex.length;
b++)this.answerBut.push(ig.game.spawnEntity(EntityAnswerWordPair,100,100,{
main:this.main,question:this,posIndex:b,answerIndex:this.choicesIndex[b].answerIndex,language:this.choicesIndex[b].language
}));

this.continueBut=ig.ua.mobile?ig.game.spawnEntity(EntityButtonContinue,0.5*ig.system.width,0.92*ig.system.height,{
main:this.main,question:this,finalWidth:430
}):ig.game.spawnEntity(EntityButtonContinue,0.5*ig.system.width,0.9*ig.system.height,{
main:this.main,question:this
});
this.continueBut.pos.x-=this.continueBut.half.x;
this.continueBut.pos.y-=this.continueBut.size.y;
this.continueBut.toggleOff()
},tweenF:function(b){
switch(b){
case "enemyUp":this.tweener("enemy",{
off:{
y:0
}
},2,"enemyDown",1+3*Math.random())
}
},
update:function(){
ig.global.wm||this.parent()
},ready:function(){
ig.global.wm||(this.pointer=ig.game.getEntitiesByType(EntityPointer)[0])
},draw:function(){
this.parent();
ig.global.wm||this.textDraw({
tx:this.questionText,x:0.5*ig.system.width,y:this.text.y,col:"#5a5259",px:this.text.textSize
})
}
})
});
ig.baked=!0;

ig.module("game.entities.answer-word-bullet").requires("game.entities.plain-but").defines(function(){
EntityAnswerWordBullet=EntityPlainBut.extend({
finalWidth:500,butText:null,textCol:"#5e565d",textSize:30,snippetOn:!1,snippetDir:"top",snippetTakeText:!0,name:"snippetArea",butIm:new ig.Image("media/graphics/sprites/checkbox1.png"),selectedIm:new ig.Image("media/graphics/sprites/checkbox2.png"),idleIm:new ig.Image("media/graphics/sprites/checkbox1.png"),idleCol:"#5e565d",selectedCol:"#5e565d",init:function(b,
c,d){
this.parent(b,c,d);
this.oriStat()
},oriStat:function(){
this.textCol=this.idleCol;
this.finalWidth=this.textW(this.longestText,this.textSize)+20;
this.parent();
var b=this.question.penguinDialog;
if(ig.ua.mobile)var b=b.pos.y+b.size.y+200,c=30;
else b=b.pos.y+b.size.y+145,c=30;
this.pos.x=this.question.penguinDialog.pos.x;
this.pos.y=b+this.posIndex*(this.size.y+c)-0.5*(this.question.totalChoice*(this.size.y+c)-c);
"spanish"==this.answerLanguage&&(this.sound=this.butText,this.setSound(),this.generateSnippetArea())
},
generateSnippetArea:function(){
if(-1==ig.game.vocab.indexOf(this.butText.toLowerCase())){
ig.game.vocab.push(this.deepCopy(this.butText.toLowerCase()));
this.snippetOn=!0;
ig.game.vocab.push(this.butText);
for(var b=this.pos.x+this.size.x+20,c=0;
c<_STRINGS.wordAllVault.length;
c++)if(this.butText.toLowerCase()==_STRINGS.wordAllVault[c].spanish.toLowerCase())var d=this.deepCopy(_STRINGS.wordAllVault[c].en);
ig.game.spawnEntity(EntitySnippetArea,b,this.pos.y+this.size.y/2+this.offs.y,{
main:this.main,areaText:this.butText,
butText:d,textSize:this.textSize
})
}
},idleDraw:function(){
this.drawer({
pic:this.butIm,x:this.pos.x+this.size.x/2+this.offs.x,y:this.pos.y+this.size.y/2+this.offs.y,scX:this.finalSc,scY:this.finalSc,frameX:this.sheetX,frameY:this.sheetY,frame:this.frame,cent:!0,alp:this.alp
});
this.textDraw({
tx:this.butText,x:this.pos.x+this.size.x+20,y:this.pos.y+this.size.y/2+this.offs.y,col:this.textCol,px:this.textSize,alp:this.alp,align:"left"
})
},buttonTask:function(){
if(!0!=this.question.answered){
this.question.continueBut.tweenOn();

for(var b=0;
b<this.question.answerBut.length;
b++){
var c=this.question.answerBut[b];
c.butIm=c.idleIm;
c.textCol=c.idleCol
}this.question.chosenAnswer=this.butText;
this.butIm=this.selectedIm;
this.textCol=this.selectedCol;
this.sound&&this.sounder(this.sound)
}
}
})
});
ig.baked=!0;

ig.module("game.entities.question-word-bullet").requires("game.entities.plain","game.entities.buttons.button-continue","game.entities.answer-word-bullet").defines(function(){
EntityQuestionWordBullet=EntityPlain.extend({
gravityFactor:0,type:ig.Entity.TYPE.B,zIndex:2,sc:2,gamePaused:!1,scX:1,scY:1,name:"home",totalCol:6,totalChoice:4,questionIndex:0,choicesIndex:[],pairIndex:[],answerBut:[],bgColour:"#48a2b5",answeredTotal:0,language:["spanish","spanish"],tweeningCount:0,correctAnswer:[],chosenAnswer:[],
lastRow:0,rowAnswer:[],init:function(b,c,d){
ig.global.wm||(this.parent(b,c,d),this.oriStat(),this.generateQuestion(),this.spawner())
},spawner:function(){
ig.ua.mobile?(this.penguinDialog=ig.game.spawnEntity(EntityPenguinDialog,0.5*ig.system.width,0.2*ig.system.height,{
hideSpeaker:!0,main:this.main,question:this,butText:this.questionVault,textSize:this.text.questionSize
}),this.continueBut=ig.game.spawnEntity(EntityButtonContinue,0.5*ig.system.width,0.92*ig.system.height,{
main:this.main,question:this,
finalWidth:430
})):(this.penguinDialog=ig.game.spawnEntity(EntityPenguinDialog,0.5*ig.system.width,0.18*ig.system.height,{
hideSpeaker:!0,main:this.main,question:this,butText:this.questionVault
}),this.continueBut=ig.game.spawnEntity(EntityButtonContinue,0.5*ig.system.width,0.95*ig.system.height,{
main:this.main,question:this
}));
!0==ig.game.justLoad?this.choicesIndex=this.deepCopy(ig.game.choicesIndex):ig.game.choicesIndex=this.deepCopy(this.choicesIndex);
for(var b=this.choicesIndex[0],c=1;
c<this.choicesIndex.length;
c++)this.choicesIndex[c].length>
b.length&&(b=this.choicesIndex[c]);
for(c=0;
c<this.choicesIndex.length;
c++)this.answerBut.push(ig.game.spawnEntity(EntityAnswerWordBullet,100,100,{
main:this.main,question:this,posIndex:c,answerLanguage:this.answerLanguage,butText:this.choicesIndex[c],longestText:b
}));
this.continueBut.pos.x-=this.continueBut.half.x;
this.continueBut.pos.y-=this.continueBut.size.y;
this.continueBut.toggleOff()
},oriStat:function(){
this.size.x=ig.system.width;
this.size.y=ig.system.height;
ig.ua.mobile?(this.line={
width:0.75*
ig.system.width,x:0.5*ig.system.width,y:0.4*ig.system.height,thickness:3,gap:52,colour:"#dcd3db",row:3
},this.text={
y:0.16*ig.system.height,gap:100,briefSize:20,questionSize:35
}):(this.line={
width:0.85*ig.system.width,x:0.5*ig.system.width,y:0.43*ig.system.height,thickness:3,gap:55,colour:"#dcd3db",row:2
},this.text={
y:0.14*ig.system.height,gap:45,briefSize:18,questionSize:40
});
this.line.startX=this.line.x-0.5*this.line.width;
for(var b=0;
b<this.line.row;
b++)this.rowAnswer.push({
width:0,answers:[]
})
},
buttonTask:function(){
for(var b=0;
b<this.question.answerBut.length;
b++){
var c=this.question.answerBut[b];
c.butIm=c.idleIm
}this.question.chosenAnswer=this.answerIndex;
this.butIm=this.selectedIm
},generateLanguage:function(){
this.language=this.shuffleArray(this.language);
this.questionLanguage=this.language[0];
this.answerLanguage=this.language[1]
},generateQuestion:function(){
this.questionText=_STRINGS.missingQuestionText;
this.questionIndex=ig.game.sentenceIndex;
this.questionVault=ig.game.sentenceQuestions[this.questionIndex];

this.generateLanguage();
this.answerVault=ig.game.sentenceQuestions[this.questionIndex][this.answerLanguage].split(" ");
!0==ig.game.justLoad?this.slotTextIndex=ig.game.slotTextIndex:(this.slotTextIndex=Math.floor(this.questionVault.slotText.length*Math.random()),ig.game.slotTextIndex=this.slotTextIndex);
this.slotText=ig.game.sentenceQuestions[this.questionIndex].slotText[this.slotTextIndex];
this.questionVault="";
for(var b=0;
b<this.answerVault.length;
b++)this.answerVault[b]==this.slotText?(this.choicesIndex.push(this.slotText),
this.questionVault+="_____"):this.questionVault+=this.answerVault[b],b!=this.answerVault.length-1&&(this.questionVault+=" ");
this.lowercase=this.slotText==this.slotText.toLowerCase()?!0:!1;
this.fillFakeAnswer();
this.choicesIndex=this.shuffleArray(this.choicesIndex)
},fillFakeAnswer:function(){
for(;
this.choicesIndex.length<this.totalChoice;
){
for(var b=!1,c=Math.floor(_STRINGS.slotChoice.length*Math.random()),d=0;
d<_STRINGS.slotSkipCombo.length;
d++)this.slotText.toLowerCase()==_STRINGS.slotSkipCombo[d][0].toLowerCase()&&
_STRINGS.slotChoice[c][this.answerLanguage].toLowerCase()==_STRINGS.slotSkipCombo[d][1].toLowerCase()&&(b=!0),this.slotText.toLowerCase()==_STRINGS.slotSkipCombo[d][1].toLowerCase()&&_STRINGS.slotChoice[c][this.answerLanguage].toLowerCase()==_STRINGS.slotSkipCombo[d][0].toLowerCase()&&(b=!0);
-1==this.choicesIndex.indexOf(_STRINGS.slotChoice[c][this.answerLanguage])&&c<_STRINGS.slotChoice.length&&!1==b&&(b=_STRINGS.slotChoice[c][this.answerLanguage]+"",b=b.replace(b[0],b[0].toUpperCase()),-1==this.choicesIndex.indexOf(b)&&
(!0==this.lowercase?this.choicesIndex.push(this.deepCopy(_STRINGS.slotChoice[c][this.answerLanguage])):this.choicesIndex.push(b)))
}
},spawnAndReadAnswer:function(){
this.penguinDialog.oriButText=ig.game.sentenceQuestions[this.questionIndex][this.questionLanguage];
this.penguinDialog.spawnSoundBut();
this.penguinDialog.speaker.buttonTask()
},checkAnswer:function(){
if(!0!=this.answered)if(this.answered=!0,this.slotText==this.chosenAnswer){
for(var b=0;
b<this.penguinDialog.butText.length;
b++)this.penguinDialog.butText[b]=
this.penguinDialog.butText[b].replace("_____",this.chosenAnswer);
this.spawnAndReadAnswer();
this.showResult(!0);
this.main.addScore();
for(var b=ig.game.getEntitiesByType(EntitySnippetArea),c=0;
c<b.length;
c++)b[c].kill()
}else this.main.minusLife(),this.showResult(!1,ig.game.sentenceQuestions[this.questionIndex][this.questionLanguage],this.slotText)
},showResult:function(b,c,d){
d=d&&d.toLowerCase&&d==d.toLowerCase()?" "+d+" ":d+" ";
ig.game.sentenceIndex++;
this.result=ig.game.spawnEntity(EntityResultFlag,
-60,ig.ua.mobile?0.85*ig.system.height:0.78*ig.system.height,{
main:this.main,correct:b,answer:c,question:this,feedback:d
})
},tweenF:function(b){
switch(b){
case "enemyUp":this.tweener("enemy",{
off:{
y:0
}
},2,"enemyDown",1+3*Math.random())
}
},update:function(){
ig.global.wm||this.parent()
},ready:function(){
ig.global.wm||(this.pointer=ig.game.getEntitiesByType(EntityPointer)[0])
},draw:function(){
this.parent();
ig.global.wm||this.textDraw({
tx:this.questionText,x:this.penguinDialog.pos.x+0.5*this.penguinDialog.size.x,
y:this.text.y,col:"#5a5259",px:this.text.briefSize
})
}
})
});
ig.baked=!0;

ig.module("game.entities.answer-word-sentence").requires("game.entities.buttons.button-any-width").defines(function(){
EntityAnswerWordSentence=EntityButtonAnyWidth.extend({
finalWidth:500,butText:null,textCol:"#5e565d",textSize:25,snippetOn:!1,snippetDir:"top",snippetTakeText:!0,name:"snippetArea",resultAlp:0,resultIm:new ig.Image("media/graphics/sprites/textbox-done.png"),resultCol:"#bfbfbf",correct:!1,butIm:new ig.Image("media/graphics/sprites/textbox.png"),flashIm:new ig.Image("media/graphics/sprites/blue_button.png"),
selectedIm:new ig.Image("media/graphics/sprites/textbox2.png"),idleIm:new ig.Image("media/graphics/sprites/textbox.png"),targetPos:{
x:0,y:0
},correctIm:new ig.Image("media/graphics/sprites/textbox-correct.png"),wrongIm:new ig.Image("media/graphics/sprites/textbox-wrong.png"),doneIm:new ig.Image("media/graphics/sprites/textbox-done.png"),idleCol:"#5e565d",selectedCol:"#5e565d",zIndex:2E3,selected:!1,init:function(b,c,d){
ig.merge(this,d);
this.finalWidth=this.textW(this.butText,this.textSize)+60;
this.parent(b,
c,d);
this.prerender();
if("spanish"==this.question.answerLanguage&&(this.sound=this.butText,this.setSound(),-1==ig.game.vocab.indexOf(this.butText.toLowerCase()))){
ig.game.vocab.push(this.deepCopy(this.butText.toLowerCase()));
this.snippetOn=!0;
this.snippetTimer=new ig.Timer;
this.snippetTime=0.1;
this.snippetMouse={
x:0,y:0
};
for(b=0;
b<_STRINGS.wordAllVault.length;
b++)this.butText.toLowerCase()==_STRINGS.wordAllVault[b].spanish.toLowerCase()&&(this.snippetText=this.deepCopy(_STRINGS.wordAllVault[b].en))
}
},
prerender:function(){
this.srcInfo=ig.game.borderer.set3SidedSrc(this.butIm,this.borderCornerSize);
this.dstInfo=ig.game.borderer.set3sidedDst(this.butIm,this.size,this.borderCornerSize);
this.idleSrc=ig.game.borderer.prerenderBorder(this.idleIm,this.size,this.srcInfo,this.dstInfo);
this.selectedSrc=ig.game.borderer.prerenderBorder(this.selectedIm,this.size,this.srcInfo,this.dstInfo);
this.flashSrc=ig.game.borderer.prerenderBorder(this.flashIm,this.size,this.srcInfo,this.dstInfo);
this.correctSrc=ig.game.borderer.prerenderBorder(this.correctIm,
this.size,this.srcInfo,this.dstInfo);
this.wrongSrc=ig.game.borderer.prerenderBorder(this.wrongIm,this.size,this.srcInfo,this.dstInfo);
this.doneSrc=ig.game.borderer.prerenderBorder(this.doneIm,this.size,this.srcInfo,this.dstInfo);
this.butIm=this.idleSrc
},draw:function(){
this.parent()
},update:function(){
ig.global.wm||(this.parent(),ig.ua.mobile||this.delayCheckSnippet())
},tweenF:function(b){
switch(b){
case "result":this.tweener("this",{
resultAlp:0
},0.5,"doneAlp",0.2);
break;
case "doneAlp":!0==this.correct&&
this.done();
this.alp=1;
this.question.checkAnswer();
break;
case "toOriPosDone":this.question.tweeningCount--;
this.selected=this.tweening=!1;
this.zIndex=2E3;
ig.game.sortEntitiesDeferred();
break;
case "toTargetPosDone":this.question.tweeningCount--,this.tweening=!1
}
},oriStat:function(){
this.parent();
this.pos.x=0.5*ig.system.width-0.5*this.size.x;
if(ig.ua.mobile)var b=0.53*ig.system.height,c=20;
else b=0.51*ig.system.height,c=10;
this.pos.y=b+this.posIndex*(this.size.y+c)-0.5*(this.question.totalChoice*(this.size.y+
c)-c)
},delayCheckSnippet:function(){
!1!=this.snippetOn&&!0!=this.main.gamePaused&&(this.pointer.hoveringItem==this?this.main.snippet.chosenArea!=this&&(this.pointer.pos.x!=this.snippetMouse.x||this.pointer.pos.y!=this.snippetMouse.y?(this.snippetMouse.x=this.pointer.pos.x,this.snippetMouse.y=this.pointer.pos.y,this.snippetTimer.reset()):this.snippetTimer.delta()>this.snippetTime&&(this.main.snippet.chosenArea=this,this.main.snippet.reGen(),this.sound&&this.sounder(this.sound))):this.snippetTimer.reset())
},
checkSnippet:function(){
!1!=this.snippetOn&&!0!=this.main.gamePaused&&(this.pointer.hoveringItem==this&&this.main.snippet.chosenArea!=this)&&(ig.ua.mobile||this.sound&&this.sounder(this.sound),this.main.snippet.chosenArea=this,this.main.snippet.reGen())
},clicked:function(){
0<this.question.tweeningCount||!0!=this.correct&&!0!=this.question.answered&&this.parent()
},buttonTask:function(){
!(0<this.question.tweeningCount)&&!0!=this.correct&&!0!=this.question.answered&&(this.sound&&this.sounder(this.sound),
ig.ua.mobile?!1==this.snippetOn?this.clickAnswer():this.main.snippet.chosenArea!=this?this.checkSnippet():this.clickAnswer():this.clickAnswer())
},clickAnswer:function(){
-1==this.question.chosenAnswer.indexOf(this)?(this.question.continueBut.tweenOn(),this.goToSlot(!0)):(this.letGo(),0==this.question.chosenAnswer.length&&this.question.continueBut.toggleOff())
},goToSlot:function(b){
for(var c=this.question.line,d=this.question.rowAnswer,e=0;
e<d.length;
e++)if(this.question.lastRow==e)if(d[e].width+this.size.x<
c.width){
this.selected=!0;
!0==b&&this.question.chosenAnswer.push(this);
this.question.lastRow=e;
this.targetPos.x=c.startX+d[e].width;
this.targetPos.y=c.y-this.size.y+c.gap*e;
d[e].width+=this.size.x;
d[e].answers.push(this);
this.zIndex=3001+this.question.chosenAnswer.indexOf(this)+100*(3-e);
ig.game.sortEntitiesDeferred();
this.question.tweeningCount++;
this.tweening=!0;
this.tweener("pos",{
x:this.targetPos.x,y:this.targetPos.y
},!0==b?0.3:0.4,"toTargetPosDone");
break
}else this.question.lastRow=e+1
},letGo:function(){
this.question.tweeningCount++;

for(var b=this.question.chosenAnswer.indexOf(this),c=this.question.rowAnswer,d=0,e=0;
e<c.length;
e++)-1<c[e].answers.indexOf(this)&&(d=this.question.chosenAnswer.indexOf(c[e].answers[0]),this.question.lastRow=e);
for(e=0;
e<c.length;
e++)e>=this.question.lastRow&&(c[e].answers=[],c[e].width=0);
this.question.chosenAnswer.splice(b,1);
for(e=d;
e<this.question.chosenAnswer.length;
e++)this.question.chosenAnswer[e].goToSlot();
this.zIndex=9E3;
ig.game.sortEntitiesDeferred();
this.tweening=!0;
this.tweener("pos",
{
x:this.oriPos.x,y:this.oriPos.y
},0.3,"toOriPosDone")
},choose:function(){
this.butIm=this.selectedSrc;
this.textCol=this.selectedCol
},done:function(){
this.disabled=!0;
this.butIm=this.doneSrc;
this.textCol="#bfbfbf"
},correct:function(){
this.correct=!0;
this.resultIm=this.correctSrc;
this.resultCol="white";
this.resultAlp=1;
this.done();
this.tweenF("result")
},wrong:function(){
this.resultIm=this.wrongSrc;
this.resultCol="white";
this.resultAlp=1;
this.letGo();
this.tweenF("result")
},flash:function(){
!0!=this.correct&&
(this.resultIm=this.flashSrc,this.resultCol="white",this.resultAlp=1,this.tweenF("result"))
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.question-word-sentence").requires("game.entities.plain","game.entities.buttons.button-continue","game.entities.answer-word-sentence").defines(function(){
EntityQuestionWordSentence=EntityPlain.extend({
gravityFactor:0,type:ig.Entity.TYPE.B,zIndex:2,sc:2,gamePaused:!1,answered:!1,scX:1,scY:1,name:"home",totalCol:4,totalChoice:12,questionIndex:0,choicesIndex:[],pairIndex:[],answerBut:[],bgColour:"#48a2b5",answeredTotal:0,language:["spanish","en"],tweeningCount:0,correctAnswer:[],
chosenAnswer:[],lastRow:0,rowAnswer:[],init:function(b,c,d){
ig.global.wm||(this.parent(b,c,d),this.oriStat(),this.generateQuestion(),this.spawner(),this.anySizeAlign())
},oriStat:function(){
this.size.x=ig.system.width;
this.size.y=ig.system.height;
ig.ua.mobile?(this.line={
width:0.75*ig.system.width,x:0.5*ig.system.width,y:0.45*ig.system.height,thickness:3,gap:55,colour:"#dcd3db",row:3
},this.text={
y:0.11*ig.system.height,gap:100,briefSize:20,questionSize:35
}):(this.line={
width:0.85*ig.system.width,x:0.5*
ig.system.width,y:0.43*ig.system.height,thickness:3,gap:55,colour:"#dcd3db",row:2
},this.text={
y:0.12*ig.system.height,gap:45,briefSize:18,questionSize:40
});
this.line.startX=this.line.x-0.5*this.line.width;
for(var b=0;
b<this.line.row;
b++)this.rowAnswer.push({
width:0,answers:[]
})
},buttonTask:function(){
for(var b=0;
b<this.question.answerBut.length;
b++){
var c=this.question.answerBut[b];
c.butIm=c.idleIm
}this.question.chosenAnswer=this.answerIndex;
this.butIm=this.selectedIm
},generateLanguage:function(){
if(!0==
ig.game.justLoad)this.questionLanguage=ig.game.questionLanguage,this.answerLanguage=ig.game.answerLanguage;
else{
if(ig.game.gameIndex>ig.game.startRandomLanguage||"EntityQuestionPictureChoice"!=ig.game.questionTypes[0])this.language=this.shuffleArray(this.language);
this.questionLanguage=this.language[0];
this.answerLanguage=this.language[1];
ig.game.questionLanguage=this.questionLanguage;
ig.game.answerLanguage=this.answerLanguage
}
},generateQuestion:function(){
this.questionText=_STRINGS.sentenceQuestionsText;

this.questionIndex=ig.game.sentenceIndex;
this.generateLanguage();
this.questionVault=ig.game.sentenceQuestions[this.questionIndex][this.questionLanguage];
this.answerOri=ig.game.sentenceQuestions[this.questionIndex][this.answerLanguage];
this.answerVault=ig.game.sentenceQuestions[this.questionIndex][this.answerLanguage].split(" ");
for(var b=0;
b<this.answerVault.length;
b++)this.choicesIndex.push(this.answerVault[b]);
this.fillFakeAnswer();
this.choicesIndex=this.shuffleArray(this.choicesIndex)
},fillFakeAnswer:function(){
for(;
this.choicesIndex.length<
this.totalChoice;
){
var b=this.deepCopy(_STRINGS.wordAllVault),c=Math.floor(b.length*Math.random());
if(-1==this.choicesIndex.indexOf(b[c][this.answerLanguage])&&c<b.length){
var d=b[c][this.answerLanguage]+"",d=d.replace(d[0],d[0].toUpperCase());
-1==this.choicesIndex.indexOf(d)&&this.choicesIndex.push(b[c][this.answerLanguage])
}
}
},checkAnswer:function(){
if(!0!=this.answered){
var b;
this.answered=!0;
var c=0;
if(this.chosenAnswer.length==this.answerVault.length){
for(var d=0;
d<this.chosenAnswer.length;
d++)this.chosenAnswer[d].butText==
this.answerVault[d]?c++:b=this.answerVault[d];
c==this.answerVault.length?(this.main.addScore(),this.showResult(!0)):(b=c!=this.answerVault.length-1?this.answerOri:b==b.toLowerCase()?" "+b+" ":b+" ",this.main.minusLife(),this.showResult(!1,this.answerOri,b))
}else this.main.minusLife(),this.showResult(!1,this.answerOri,this.answerOri)
}
},showResult:function(b,c,d){
ig.game.sentenceIndex++;
this.result=ig.game.spawnEntity(EntityResultFlag,-60,ig.ua.mobile?0.85*ig.system.height:0.78*ig.system.height,{
main:this.main,
feedback:d,correct:b,answer:c,question:this
})
},anySizeAlign:function(){
var b=[],c=0;
if(ig.ua.mobile)var d=0.75*ig.system.height,e=10,f=this.totalChoice/4;
else d=0.72*ig.system.height,e=10,f=this.totalChoice/2;
for(var l=Math.floor(this.totalChoice/f),p=0;
p<this.choicesIndex.length;
p++){
var n=Math.floor(p/f);
void 0==b[n]&&(b[n]={
totalWidth:0,sizes:[]
});
b[n].totalWidth+=this.answerBut[p].size.x;
b[n].sizes.push(this.answerBut[p].size.x);
0!=p%f&&(b[n].totalWidth+=e);
c=this.answerBut[p].size.y
}d-=0.5*(l*
c+(l-1)*e);
for(p=0;
p<this.answerBut.length;
p++){
for(var n=Math.floor(p/f),l=p%f,j=0,m=0;
m<l;
m++)j+=b[n].sizes[m],j+=e;
this.answerBut[p].pos.x=0.5*ig.system.width-0.5*b[n].totalWidth+j;
this.answerBut[p].pos.y=d+n*c+e*(n-1);
this.answerBut[p].oriPos.x=this.answerBut[p].pos.x;
this.answerBut[p].oriPos.y=this.answerBut[p].pos.y
}
},spawner:function(){
!0==ig.game.justLoad?this.choicesIndex=this.deepCopy(ig.game.choicesIndex):ig.game.choicesIndex=this.deepCopy(this.choicesIndex);
for(var b=0;
b<this.choicesIndex.length;
b++)this.answerBut.push(ig.game.spawnEntity(EntityAnswerWordSentence,
100,100,{
main:this.main,question:this,posIndex:b,butText:this.choicesIndex[b]
}));
ig.ua.mobile?(this.penguinDialog=ig.game.spawnEntity(EntityPenguinDialog,0.5*ig.system.width,0.15*ig.system.height,{
main:this.main,question:this,butText:this.questionVault,textSize:this.text.questionSize
}),this.continueBut=ig.game.spawnEntity(EntityButtonContinue,0.5*ig.system.width,0.96*ig.system.height,{
main:this.main,question:this,finalWidth:430
})):(this.penguinDialog=ig.game.spawnEntity(EntityPenguinDialog,0.5*ig.system.width,
0.15*ig.system.height,{
main:this.main,question:this,butText:this.questionVault
}),this.continueBut=ig.game.spawnEntity(EntityButtonContinue,0.5*ig.system.width,0.95*ig.system.height,{
main:this.main,question:this
}));
this.continueBut.pos.x-=this.continueBut.half.x;
this.continueBut.pos.y-=this.continueBut.size.y;
this.continueBut.toggleOff()
},tweenF:function(b){
switch(b){
case "enemyUp":this.tweener("enemy",{
off:{
y:0
}
},2,"enemyDown",1+3*Math.random())
}
},update:function(){
ig.global.wm||this.parent()
},ready:function(){
ig.global.wm||
(this.pointer=ig.game.getEntitiesByType(EntityPointer)[0])
},draw:function(){
this.parent();
if(!ig.global.wm){
for(var b=0;
b<this.line.row;
b++)this.ctx.beginPath(),this.ctx.moveTo(this.line.x-0.5*this.line.width,this.line.y+this.line.gap*b),this.ctx.lineTo(this.line.x+0.5*this.line.width,this.line.y+this.line.gap*b),this.ctx.lineWidth=this.line.thickness,this.ctx.strokeStyle=this.line.colour,this.ctx.stroke();
this.textDraw({
tx:this.questionText,x:this.penguinDialog.pos.x+0.5*this.penguinDialog.size.x,
y:this.text.y,col:"#5a5259",px:this.text.briefSize
})
}
}
})
});
ig.baked=!0;

ig.module("game.entities.writing-line").requires("game.entities.plain","game.entities.plain-but").defines(function(){
EntityWritingLine=EntityPlain.extend({
collides:ig.Entity.COLLIDES.NEVER,type:ig.Entity.TYPE.A,fillColor:null,zIndex:5E3,rowAnswer:[],init:function(b,c,d){
this.parent(b,c,d);
this.oriStat();
this.tweenF("cursorFadeIn")
},updateTextRow:function(){
this.rowAnswer=ig.game.wrapper.wrapText(this.question.chosenAnswer,this.line.width,this.lineTextSize,!0);
if(0==this.rowAnswer.length)this.cursor.x=
this.line.textStartX+1,this.cursor.y=this.line.y+0*this.line.gap-0.5*this.line.gap;
else{
var b=this.textW(this.rowAnswer[this.rowAnswer.length-1]);
this.cursor.x=this.line.textStartX+b+1;
this.cursor.y=this.line.y+this.line.gap*(this.rowAnswer.length-1)-0.5*this.line.gap
}this.rowAnswer.length>this.line.row&&(this.question.chosenAnswer=this.question.chosenAnswer.slice(0,this.question.chosenAnswer.length-1),this.updateTextRow())
},oriStat:function(){
ig.ua.mobile?(this.lineTextSize=30,this.line={
width:0.75*
ig.system.width,x:0.5*ig.system.width,y:0.48*ig.system.height,thickness:3,gap:45,colour:"#dcd3db",row:3
}):(this.lineTextSize=30,this.line={
width:0.55*ig.system.width,x:0.5*ig.system.width,y:0.4*ig.system.height,thickness:3,gap:40,colour:"#dcd3db",row:2
});
this.line.startX=this.line.x-0.5*this.line.width;
this.line.textStartX=this.line.startX;
this.size.x=this.line.width;
this.size.y=this.line.gap*this.line.row;
this.pos.x=this.line.x-0.5*this.size.x;
this.pos.y=this.line.y-this.line.gap;
this.cursor={
alp:0
};

this.updateTextRow()
},tweenF:function(b){
switch(b){
case "cursorFadeIn":this.tweener("cursor",{
alp:1
},0.1,"cursorFadeOut",0.2);
break;
case "cursorFadeOut":this.tweener("cursor",{
alp:0
},0.1,"cursorFadeIn",0.7)
}
},clicked:function(){
!0!=this.main.gamePaused&&this.question.keyboard.showKeyboard()
},draw:function(){
this.parent();
for(var b=0;
b<this.line.row;
b++)this.ctx.beginPath(),this.ctx.moveTo(this.line.x-0.5*this.line.width,this.line.y+this.line.gap*b),this.ctx.lineTo(this.line.x+0.5*this.line.width,
this.line.y+this.line.gap*b),this.ctx.lineWidth=this.line.thickness,this.ctx.strokeStyle=this.line.colour,this.ctx.stroke(),this.rowAnswer[b]&&this.textDraw({
x:this.line.textStartX,y:this.line.y+this.line.gap*b-0.5*this.line.gap,col:"#5a5259",tx:this.rowAnswer[b],px:this.lineTextSize,align:"left"
});
this.textDraw({
x:this.cursor.x,y:this.cursor.y,col:"#5a5259",tx:"|",px:this.lineTextSize,align:"left",alp:this.cursor.alp,scX:0.5,scY:1.5
})
},clicking:function(){

},released:function(){

}
})
});
ig.baked=!0;

ig.module("game.entities.keyboard-symbol").requires("game.entities.plain").defines(function(){
EntityKeyboardSymbol=EntityPlain.extend({
gravityFactor:0,type:ig.Entity.TYPE.B,textCol:"#2c2929",textSize:30,answerIm:null,isLetter:!1,isCaps:!1,idleSc:1,downSc:1,checkOnce:!1,taskName:null,showSymbols:!0,init:function(b,c,d){
this.parent(b,c,d)
},oriStat:function(){

},ready:function(){
ig.global.wm||(this.pointer=ig.game.getEntitiesByType(EntityPointer)[0])
},released:function(){

},clicked:function(){
this.sounder("click");

for(var b=this.size.x/this.symbolKeys.length,c=0;
c<this.symbolKeys.length;
c++)this.pointer.pos.x>this.pos.x+b*c&&this.pointer.pos.x<this.pos.x+b*(c+1)&&(this.targetKey=c,this.chosenKey.inputLetter(this.symbolKeys[c].letter),this.question.line.updateTextRow(),this.symbolKeys[c].sc=0.93)
},getKeyInfo:function(b){
this.chosenKey=b;
this.allowRelease=!1;
this.size.x=this.deepCopy(b.symbol.width);
this.size.y=this.deepCopy(b.symbol.height);
this.offY=this.deepCopy(b.symbol.offY);
this.pos.x=b.pos.x+0.5*b.size.x-
0.5*this.size.x;
this.pos.y=b.pos.y-b.size.y+this.offY;
this.side="middle";
var c=this.question.keyboard.startX;
this.pos.x<c-10&&(this.pos.x=c,this.side="left");
c=this.question.keyboard.startX+this.question.keyboard.keyWidth;
this.pos.x+this.size.x>c+10&&(this.pos.x=c-this.size.x,this.side="right");
this.symbolKeys=[];
for(c=0;
c<b.symbolKeys.length;
c++)this.symbolKeys[c]={

},this.symbolKeys[c].letter=b.symbolKeys[c]+"",this.symbolKeys[c].sc=1
},update:function(){
this.parent();
null!=this.chosenKey&&!0==ig.input.released("click")&&
!0==this.allowRelease&&this.letGo()
},letGo:function(){
null!=this.targetKey&&(this.symbolKeys[this.targetKey].sc=1,this.targetKey=null);
this.chosenKey=null;
this.pos.x=1E3;
this.pos.y=1E3
},draw:function(){
this.parent();
if(null!=this.chosenKey){
ig.game.roundedBar.drawRoundRect(this.pos.x,this.pos.y,this.size.x,this.size.y,8,"#5a5259");
ig.game.roundedBar.drawRoundRectUp(this.chosenKey.pos.x,this.chosenKey.pos.y-0.02*this.chosenKey.size.y,this.chosenKey.size.x,this.chosenKey.size.y,8,"#5a5259",this.side);

for(var b=this.chosenKey.symbol.gap,c=this.pos.x+0.5*this.chosenKey.butIm.width+b,d=0;
d<this.symbolKeys.length;
d++){
var e=c+(b+this.chosenKey.butIm.width)*d,f=this.pos.y+0.5*this.size.y+1;
this.drawer({
pic:this.chosenKey.butIm,cent:!0,x:e,y:f,scX:this.symbolKeys[d].sc,scY:this.symbolKeys[d].sc
});
this.textDraw({
tx:this.symbolKeys[d].letter,px:30,col:"#2c2929",x:e,y:f,scX:this.symbolKeys[d].sc,scY:this.symbolKeys[d].sc
})
}
}
}
})
});
ig.baked=!0;

ig.module("game.entities.question-word-keyboard").requires("game.entities.plain","game.entities.buttons.button-continue","game.entities.answer-word-sentence","game.entities.writing-line","game.entities.keyboard-symbol").defines(function(){
EntityQuestionWordKeyboard=EntityPlain.extend({
gravityFactor:0,type:ig.Entity.TYPE.B,zIndex:2,sc:2,gamePaused:!1,answered:!1,scX:1,scY:1,name:"home",totalCol:6,totalChoice:12,questionIndex:0,choicesIndex:[],pairIndex:[],answerBut:[],bgColour:"#48a2b5",answeredTotal:0,
language:["spanish","en"],tweeningCount:0,correctAnswer:[],chosenAnswer:[""],lastRow:0,init:function(b,c,d){
ig.global.wm||(this.parent(b,c,d),this.oriStat(),this.generateQuestion(),this.spawner(),this.anySizeAlign())
},oriStat:function(){
this.size.x=ig.system.width;
this.size.y=ig.system.height;
this.text=ig.ua.mobile?{
y:0.16*ig.system.height,gap:100,briefSize:20,questionSize:35
}:{
y:0.12*ig.system.height,gap:45,briefSize:18,questionSize:40
}
},spawner:function(){
ig.ua.mobile?(this.penguinDialog=ig.game.spawnEntity(EntityPenguinDialog,
0.5*ig.system.width,0.2*ig.system.height,{
main:this.main,question:this,butText:this.questionVault,textSize:this.text.questionSize
}),this.continueBut=ig.game.spawnEntity(EntityButtonContinue,0.5*ig.system.width,0.92*ig.system.height,{
main:this.main,question:this,finalWidth:430,textSize:this.text.questionSize
})):(this.penguinDialog=ig.game.spawnEntity(EntityPenguinDialog,0.5*ig.system.width,0.15*ig.system.height,{
main:this.main,question:this,butText:this.questionVault
}),this.continueBut=ig.game.spawnEntity(EntityButtonContinue,
0.5*ig.system.width,0.95*ig.system.height,{
main:this.main,question:this
}));
this.continueBut.pos.x-=this.continueBut.half.x;
this.continueBut.pos.y-=this.continueBut.size.y;
this.continueBut.toggleOff();
this.line=ig.game.spawnEntity(EntityWritingLine,0,0,{
main:this.main,question:this
});
this.keyboard=ig.game.spawnEntity(EntityGameKeyboard,0,0,{
main:this.main,question:this
});
this.symbolSnippet=ig.game.spawnEntity(EntityKeyboardSymbol,ig.game.width,ig.game.height,{
main:this.main,question:this,zIndex:this.keyboard.zIndex+
10
})
},buttonTask:function(){
for(var b=0;
b<this.question.answerBut.length;
b++){
var c=this.question.answerBut[b];
c.butIm=c.idleIm
}this.question.chosenAnswer=this.answerIndex;
this.butIm=this.selectedIm
},generateLanguage:function(){
if(!0==ig.game.justLoad)this.questionLanguage=ig.game.questionLanguage,this.answerLanguage=ig.game.answerLanguage;
else{
if(ig.game.gameIndex>ig.game.startRandomLanguage||"EntityQuestionPictureChoice"!=ig.game.questionTypes[0])this.language=this.shuffleArray(this.language);
this.questionLanguage=
this.language[0];
this.answerLanguage=this.language[1];
ig.game.questionLanguage=this.questionLanguage;
ig.game.answerLanguage=this.answerLanguage
}
},generateQuestion:function(){
this.questionText=_STRINGS.sentenceQuestionsText;
this.questionIndex=ig.game.sentenceIndex;
this.generateLanguage();
this.questionVault=ig.game.sentenceQuestions[this.questionIndex][this.questionLanguage];
this.answerVault=ig.game.sentenceQuestions[this.questionIndex][this.answerLanguage]
},checkAnswer:function(){
if(!0!=this.answered)if(this.answered=
!0,void 0==this.chosenAnswer.toLowerCase)this.main.minusLife(),this.showResult(!1,this.answerVault);
else{
var b=!0,c=!1,d,e=this.chosenAnswer.toLowerCase(),f=this.answerVault.toLowerCase(),l=e.split(" "),p=f.split(" ");
if(-1<e.indexOf(f))e=e.replace(f,"");
else{
b=0;
if(l.length==p.length){
for(f=0;
f<l.length;
f++)l[f]==p[f]?b++:d=" "+p[f]+" ";
b!=p.length-1&&(d=void 0)
}b=!1
}for(l=0;
l<e.length;
l++)" "!=e[l]&&(b=!1);
-1==this.chosenAnswer.indexOf(this.answerVault)&&(c=!0);
!0==b?(this.main.addScore(),!0==c?
this.showResult(!0,this.answerVault):this.showResult(!0)):(void 0==d&&(d=this.answerVault),this.main.minusLife(),this.showResult(!1,this.answerVault,d));
this.keyboard.hideKeyboard()
}
},showResult:function(b,c,d){
ig.game.sentenceIndex++;
this.result=ig.game.spawnEntity(EntityResultFlag,-60,ig.ua.mobile?0.85*ig.system.height:0.78*ig.system.height,{
main:this.main,correct:b,answer:c,question:this,feedback:d
})
},anySizeAlign:function(){
var b=[],c=0;
if(ig.ua.mobile)var d=0.7*ig.system.height,e=10,f=3;
else d=
0.69*ig.system.height,e=10,f=6;
for(var l=Math.floor(this.totalChoice/f),p=0;
p<this.choicesIndex.length;
p++){
var n=Math.floor(p/f);
void 0==b[n]&&(b[n]={
totalWidth:0,sizes:[]
});
b[n].totalWidth+=this.answerBut[p].size.x;
b[n].sizes.push(this.answerBut[p].size.x);
0!=p%f&&(b[n].totalWidth+=e);
c=this.answerBut[p].size.y
}d-=0.5*(l*c+(l-1)*e);
for(p=0;
p<this.answerBut.length;
p++){
for(var n=Math.floor(p/f),l=p%f,j=0,m=0;
m<l;
m++)j+=b[n].sizes[m],j+=e;
this.answerBut[p].pos.x=0.5*ig.system.width-0.5*b[n].totalWidth+
j;
this.answerBut[p].pos.y=d+n*c+e*(n-1);
this.answerBut[p].oriPos.x=this.answerBut[p].pos.x;
this.answerBut[p].oriPos.y=this.answerBut[p].pos.y
}
},tweenF:function(b){
switch(b){
case "enemyUp":this.tweener("enemy",{
off:{
y:0
}
},2,"enemyDown",1+3*Math.random())
}
},update:function(){
ig.global.wm||this.parent()
},ready:function(){
ig.global.wm||(this.pointer=ig.game.getEntitiesByType(EntityPointer)[0])
},draw:function(){
this.parent();
ig.global.wm||this.textDraw({
tx:this.questionText,x:this.penguinDialog.pos.x+
0.5*this.penguinDialog.size.x,y:this.text.y,col:"#5a5259",px:this.text.briefSize
})
}
})
});
ig.baked=!0;

ig.module("game.entities.quit-panel").requires("game.entities.plain-but","game.entities.buttons.button-home").defines(function(){
EntityQuitPanel=EntityPlain.extend({
gravityFactor:0,type:ig.Entity.TYPE.B,zIndex:1E4,sc:2,gamePaused:!1,scX:1,scY:1,name:"game",bgColour:"#f7f7f7",size:{
x:1,y:1
},percent:0,smallRadius:38,bigRadius:65,radius:20,alp:0,leadY:-800,init:function(b,c,d){
ig.global.wm||(this.parent(b,c,d),ig.game.sortEntitiesDeferred(),this.oriStat(),this.yes=ig.game.spawnEntity(EntityButtonQuitYes,
this.pos.x-20+0.5*this.size.x,this.pos.y+0.6*this.size.y,{
main:this.main,menu:this,zIndex:this.zIndex+1
}),this.no=ig.game.spawnEntity(EntityButtonQuitNo,this.pos.x+20+0.5*this.size.x,this.pos.y+0.6*this.size.y,{
main:this.main,menu:this,zIndex:this.zIndex+1
}),this.pos.y=this.oriPos.y+this.leadY)
},oriStat:function(){
ig.ua.mobile?(this.size.x=0.8*ig.system.width,this.size.y=0.22*ig.system.height,this.pos.x=0.5*ig.system.width-0.5*this.size.x,this.oriPos.y=0.29*ig.system.height-0.5*this.size.y,this.pos.y=
this.oriPos.y,this.textSize=26):(this.size.x=0.4*ig.system.width,this.size.y=0.34*ig.system.height,this.pos.x=0.5*ig.system.width-0.5*this.size.x,this.oriPos.y=0.5*ig.system.height-0.5*this.size.y,this.pos.y=this.oriPos.y,this.textSize=22)
},spawner:function(){

},tweenF:function(b){
switch(b){
case "moveUp":this.tweening=!0;
this.tweener("this",{

},0.1,"moveUp2");
break;
case "moveUp2":this.tweening=!0;
this.tweener("this",{
leadY:-500,alp:0
},0.3,"unpause");
break;
case "moveDown":this.tweening=!0;
this.tweener("this",
{
leadY:0,alp:1
},0.3,"doneTween");
break;
case "doneTween":this.tweening=!1;
break;
case "unpause":this.main.gamePaused=!1
}
},update:function(){
ig.global.wm||(this.parent(),this.pos.y=this.oriPos.y+this.leadY)
},ready:function(){
ig.global.wm||(this.pointer=ig.game.getEntitiesByType(EntityPointer)[0])
},drawLeave:function(){
0<this.alp&&(this.ctx.globalAlpha=0.3*this.alp,this.ctx.fillStyle="#5a5259",this.ctx.fillRect(0,0,ig.system.width,ig.system.height),this.ctx.globalAlpha=1);
ig.game.roundedBar.roundRect(this.pos.x+
0.5*this.size.x,this.pos.y+0.5*this.size.y,this.size.x,this.size.y,this.radius,!0);
this.ctx.closePath();
this.ctx.fillStyle="#5a5259";
this.ctx.fill();
this.textDraw({
col:"white",tx:_STRINGS.Game.quit,px:this.textSize,x:this.pos.x+0.5*this.size.x,y:this.pos.y+0.5*this.size.y-30
})
},draw:function(){
this.parent();
ig.global.wm||this.drawLeave()
}
});
EntityButtonQuit=EntityPlainBut.extend({
butIm:new ig.Image("media/graphics/sprites/quit_button.png"),answerIm:null,init:function(b,c,d){
this.parent(b,c,d)
},buttonTask:function(){
!0!=
this.main.gamePaused&&(this.main.gamePaused=!0,this.main.quitMenu.tweenF("moveDown"))
}
});
EntityButtonQuitYes=EntityButtonHome.extend({
butIm:new ig.Image("media/graphics/sprites/white_button.png"),ignorePause:!0,textSize:30,textCol:"#5a5259",answerIm:null,butText:_STRINGS.Game.Yes,finalWidth:120,init:function(b,c,d){
this.parent(b,c,d);
this.pos.x-=this.size.x;
this.oriPos.y=this.pos.y;
this.pos.y=this.oriPos.y+this.menu.leadY
},buttonTask:function(){
!0!=this.menu.tweening&&(this.menu.tweening=!0,this.tween({

},
0.2,{
onComplete:function(){
ig.game.director.jumpTo(LevelTopic)
}.bind(this)
}).start())
},update:function(){
this.parent();
this.pos.y=this.oriPos.y+this.menu.leadY
}
});
EntityButtonQuitNo=EntityButtonHome.extend({
textCol:"#5a5259",ignorePause:!0,textSize:30,butIm:new ig.Image("media/graphics/sprites/white_button.png"),answerIm:null,butText:_STRINGS.Game.No,finalWidth:120,init:function(b,c,d){
this.parent(b,c,d);
this.oriPos.y=this.pos.y;
this.pos.y=this.oriPos.y+this.menu.leadY
},update:function(){
this.parent();

this.pos.y=this.oriPos.y+this.menu.leadY
},buttonTask:function(){
!0!=this.menu.tweening&&(this.sc=this.downSc,this.menu.tweenF("moveUp"))
}
})
});
ig.baked=!0;

ig.module("game.entities.heart-bar").requires("game.entities.plain").defines(function(){
EntityHeartBar=EntityPlain.extend({
gravityFactor:0,type:ig.Entity.TYPE.B,zIndex:1,sc:2,gamePaused:!1,scX:1,scY:1,name:"game",bgColour:"#f7f7f7",zIndex:2E3,heartIm:new ig.Image("media/graphics/sprites/hp_icon.png"),heartBarBaseIm:new ig.Image("media/graphics/sprites/hp_bar_1.png"),heartBarIm:new ig.Image("media/graphics/sprites/hp-day_bar_2.png"),lifePercent:1,smallRadius:30,bigRadius:50,init:function(b,c,d){
ig.global.wm||
(this.parent(b,c,d),this.oriStat(),this.spawner(),this.lifePercent=ig.game.life/ig.game.fullLife)
},oriStat:function(){
this.heart=ig.ua.mobile?{
x:ig.system.width-0.5*this.heartBarIm.width-25,y:0.05*ig.system.height
}:{
x:ig.system.width-0.5*this.heartBarIm.width-10,y:0.06*ig.system.height
}
},spawner:function(){

},tweenF:function(b){
switch(b){
case "enemyUp":this.tweener("enemy",{
off:{
y:0
}
},2,"enemyDown",1+3*Math.random())
}
},update:function(){
ig.global.wm||this.parent()
},ready:function(){
ig.global.wm||(this.pointer=
ig.game.getEntitiesByType(EntityPointer)[0])
},draw:function(){
this.parent();
ig.global.wm||(this.drawer({
pic:this.heartBarBaseIm,x:this.heart.x,y:this.heart.y,cent:!0
}),ig.game.roundedBar.draw(this.heartBarIm,this.heart.x,this.heart.y,this.lifePercent,this.smallRadius,this.bigRadius),this.ctx.restore(),this.drawer({
pic:this.heartIm,x:this.heart.x,y:this.heart.y,scX:0.9,scY:0.9,cent:!0
}))
}
})
});
ig.baked=!0;

ig.module("game.entities.result-flag").requires("game.entities.plain").defines(function(){
EntityResultFlag=EntityPlain.extend({
gravityFactor:0,type:ig.Entity.TYPE.B,zIndex:8E3,sc:2,gamePaused:!1,scX:1,scY:1,correct:!0,resultIm:null,correctIm:new ig.Image("media/graphics/sprites/correct.png"),wrongIm:new ig.Image("media/graphics/sprites/wrong.png"),init:function(b,c,d){
ig.global.wm||(this.parent(b,c,d),ig.game.gameIndex++,ig.game.justLoad=!1,ig.game.leaveWhenEnd=!0,ig.game.oriVocab=[],ig.merge(ig.game.oriVocab,
ig.game.vocab),this.main.saveGame(),this.oriStat(),this.spawner(),ig.game.sortEntitiesDeferred())
},oriStat:function(){
this.resultIm=!0==this.correct?this.correctIm:this.wrongIm;
this.pos.y-=this.resultIm.height;
this.oriPos.x=this.pos.x;
this.oriPos.y=this.pos.y;
this.pos.x-=this.resultIm.width;
if(void 0!=this.feedback&&"spanish"==this.main.question.answerLanguage)for(var b=0;
b<_STRINGS.feedbackKeys.length;
b++){
var c=_STRINGS.feedbackKeys[b][0],d=c[0].toUpperCase()+c.substr(1,c.length-1);
if("connected"==
_STRINGS.feedbackKeys[b][2]){
if(-1<this.feedback.indexOf(c)||-1<this.feedback.indexOf(d)){
this.showEins=_STRINGS.feedbackKeys[b][1];
break
}
}else if(-1<this.feedback.indexOf(" "+c+" ")||-1<this.feedback.indexOf(d+" ")){
this.showEins=_STRINGS.feedbackKeys[b][1];
break
}
}this.tweenF("fadeIn1")
},spawner:function(){

},tweenF:function(b){
switch(b){
case "fadeIn1":!0==this.correct?this.sounder("correct"):this.sounder("wrong");
this.tweener("pos",{
x:this.oriPos.x+30
},0.25,"fadeIn2");
break;
case "fadeIn2":this.question.continueBut.toggleNext();

this.tweener("pos",{
x:this.oriPos.x
},0.2,"fadeIn3");
break;
case "fadeIn3":this.tweener("pos",{
x:this.oriPos.x
},0.2,"fadeIn4")
}
},update:function(){
ig.global.wm||this.parent()
},ready:function(){
ig.global.wm||(this.pointer=ig.game.getEntitiesByType(EntityPointer)[0])
},draw:function(){
this.parent();
ig.global.wm||(this.drawer({
pic:this.resultIm,x:this.pos.x,y:this.pos.y
}),!0==this.correct?this.answer?(this.textDraw({
tx:_STRINGS.feedback.Better,px:25,col:"white",x:this.pos.x+119,y:this.pos.y+20,align:"left"
}),
this.textDraw({
tx:this.answer,px:20,col:"white",x:this.pos.x+119,y:this.pos.y+47,align:"left",maxWidth:0.7*this.resultIm.width
}),"spanish"==this.main.question.answerLanguage&&this.textDraw({
tx:_STRINGS.feedback.capital,px:25,col:"white",x:this.pos.x+119,y:this.pos.y+85,align:"left",maxWidth:0.6*this.resultIm.width
})):this.textDraw({
tx:_STRINGS.feedback.Correct,px:35,col:"white",x:this.pos.x+119,y:this.pos.y+34,align:"left"
}):(this.textDraw({
tx:_STRINGS.feedback.Solution,px:25,col:"white",x:this.pos.x+
119,y:this.pos.y+20,align:"left"
}),this.answer&&this.textDraw({
tx:this.answer,px:20,col:"white",x:this.pos.x+119,y:this.pos.y+47,align:"left",maxWidth:0.7*this.resultIm.width
}),this.showEins&&this.textDraw({
tx:this.showEins,px:25,col:"white",x:this.pos.x+119,y:this.pos.y+85,align:"left",maxWidth:0.6*this.resultIm.width
})))
}
})
});
ig.baked=!0;

ig.module("game.entities.keyboard-button").requires("game.entities.plain-but").defines(function(){
EntityKeyboardButton=EntityPlainBut.extend({
textCol:"#2c2929",textSize:30,answerIm:null,isLetter:!1,isCaps:!1,idleSc:0.975,downSc:0.93,checkOnce:!1,taskName:null,showSymbols:!0,init:function(b,c,d){
ig.merge(this,d);
this.oriStat();
this.parent(b,c,d)
},oriStat:function(){
if("^"==this.butText)this.butIm=this.shiftIm,this.butText=" ",this.taskName="pressShift";
else if("<"==this.butText)this.butIm=this.backspaceIm,
this.butText=" ",this.taskName="pressBackspace";
else if("_"==this.butText)this.butIm=this.spaceIm,this.butText="SPACE",this.textCol="white",this.textSize=11,this.taskName="pressSpace";
else if("V"==this.butText)this.butIm=this.spaceIm,this.butText="return",this.textCol="white",this.textSize=13,this.taskName="pressKeyboardDown";
else if(this.butIm=this.buttonIm,this.isLetter=!0,this.taskName="pressLetter","spanish"==this.question.answerLanguage)for(var b=0;
b<_STRINGS.specialKeys.length;
b++)_STRINGS.specialKeys[b][0]==
this.butText&&(this.hasSymbol=!0,this.symbolKeys=_STRINGS.specialKeys[b][1].split(""));
!0!=this.checkOnce&&(this.checkOnce=!0,!0==this.hasSymbol&&(this.symbol={

},this.symbol.gap=4,this.symbol.width=(this.butIm.width+this.symbol.gap)*this.symbolKeys.length+this.symbol.gap,this.symbol.height=this.butIm.height+2*this.symbol.gap,this.symbol.offY=-9))
},ready:function(){
!0==this.hasSymbol&&(this.holdTimer=new ig.Timer,this.holdTime=0.3)
},toggleCaps:function(){
if(!1!=this.isLetter){
if(!0==this.isCaps){
if(this.butText=
this.butText.toLowerCase(),!0==this.hasSymbol)for(var b=0;
b<this.symbolKeys.length;
b++)this.symbolKeys[b]=this.symbolKeys[b].toLowerCase()
}else if(this.butText=this.butText.toUpperCase(),!0==this.hasSymbol)for(b=0;
b<this.symbolKeys.length;
b++)this.symbolKeys[b]=this.symbolKeys[b].toUpperCase();
this.isCaps=!this.isCaps
}
},pressShift:function(){
for(var b=ig.game.getEntitiesByType(EntityKeyboardButton),c=0;
c<b.length;
c++)b[c].toggleCaps()
},pressKeyboardDown:function(){
this.menu.hideKeyboard()
},pressBackspace:function(){
this.backPressing=
!0;
this.backSpaceTime=0.7;
void 0==this.backSpaceTimer&&(this.backSpaceTimer=new ig.Timer);
this.backSpace()
},backSpace:function(){
this.backSpaceTimer.reset();
this.question.chosenAnswer=this.question.chosenAnswer.slice(0,this.question.chosenAnswer.length-1);
this.question.line.updateTextRow();
0==this.question.chosenAnswer.length&&this.question.continueBut.toggleOff()
},pressSpace:function(){
this.question.chosenAnswer+=" "
},pressLetter:function(){
" "!=this.butText&&(!0==this.hasSymbol?(this.holdTimer.reset(),
this.holding=!0):(this.question.symbolSnippet.letGo(),this.inputLetter(this.butText)))
},toggleSymbolKeyboard:function(){
this.question.symbolSnippet.chosenKey==this?this.question.symbolSnippet.letGo():this.question.symbolSnippet.getKeyInfo(this)
},inputLetter:function(b){
this.question.continueBut.tweenOn();
this.question.chosenAnswer+=b;
!0==this.isCaps&&this.pressShift()
},releasedOutside:function(){
this.released()
},released:function(){
this.parent();
this.backPressing&&(this.backPressing=!1);
!0==this.holding&&
(this.holding=!1,this.question.symbolSnippet.letGo(),this.inputLetter(this.butText),this.question.line.updateTextRow());
this.question.symbolSnippet.allowRelease=!0
},buttonTask:function(){
!0!=this.question.answered&&(this[this.taskName](),this.question.line.updateTextRow())
},update:function(){
!0==this.menu.tweening&&(this.pos.y=this.menu.off.y+this.oriPos.y);
this.parent();
!0==this.holding&&this.question.symbolSnippet.chosenKey!=this&&this.holdTimer.delta()>this.holdTime&&(this.holding=!1,this.toggleSymbolKeyboard());

!0==this.backPressing&&this.backSpaceTimer&&this.backSpaceTimer.delta()>this.backSpaceTime&&(this.backSpaceTime=0.08,this.backSpace())
},idleDraw:function(){
this.parent();
this.textDraw({
tx:this.butText,x:this.pos.x+this.size.x/2+this.offs.x,y:this.pos.y+this.size.y/2+this.offs.y,col:this.textCol,px:this.textSize,scX:this.finalSc,scY:this.finalSc
});
!0==this.hasSymbol&&this.textDraw({
tx:"*",x:this.pos.x+0.5*this.size.x+0.34*this.size.x*this.finalSc,y:this.pos.y+this.size.y/2-0.34*this.size.y*this.finalSc,
col:this.textCol,px:11,scX:this.finalSc,scY:this.finalSc
})
}
})
});
ig.baked=!0;

ig.module("game.entities.game-keyboard").requires("game.entities.plain","game.entities.keyboard-button").defines(function(){
EntityGameKeyboard=EntityPlain.extend({
gravityFactor:0,type:ig.Entity.TYPE.B,zIndex:1,sc:2,gamePaused:!1,scX:1,scY:1,name:"home",zIndex:8E3,bgColour:"#48a2b5",off:{
x:0,y:0
},keyboardUp:!0,desktop:{
gap:2,shiftIm:new ig.Image("media/graphics/sprites/big-shift.png"),backspaceIm:new ig.Image("media/graphics/sprites/big-backspace.png"),spaceIm:new ig.Image("media/graphics/sprites/keyboard-letter-big-grey.png"),
bigSpaceIm:new ig.Image("media/graphics/sprites/keyboard-letter-space-big.png"),buttonIm:new ig.Image("media/graphics/sprites/keyboard-letter-big-white.png"),continueHeight:75
},mobile:{
gap:5,shiftIm:new ig.Image("media/graphics/sprites/small-shift.png"),backspaceIm:new ig.Image("media/graphics/sprites/small-backspace.png"),spaceIm:new ig.Image("media/graphics/sprites/keyboard-letter-small-grey.png"),bigSpaceIm:new ig.Image("media/graphics/sprites/keyboard-letter-space-small.png"),buttonIm:new ig.Image("media/graphics/sprites/keyboard-letter-small-white.png"),
continueHeight:101
},letters:[],init:function(b,c,d){
ig.global.wm||(this.parent(b,c,d),this.letters=_STRINGS.letters,ig.merge(this,d),this.oriStat(),this.spawner(),this.generateKeys(),ig.game.sortEntitiesDeferred(),this.showKeyboard())
},oriStat:function(){
this.gap=this[this.main.device].gap;
this.gapX=this[this.main.device].buttonIm.width+this.gap;
this.gapY=this[this.main.device].buttonIm.height+this.gap;
this.keyWidth=this.letters[0].length*this.gapX-this.gap;
this.keyHeight=this.letters.length*this.gapY+
2*this.gap;
this.keyboardBase={
x:0,y:ig.system.height-this.keyHeight-4*this.gap,w:ig.system.width,h:this.keyHeight+4*this.gap
};
this.oriPos.x=this.pos.x=this.keyboardBase.x;
this.oriPos.y=this.pos.y=this.keyboardBase.y;
this.size.x=this.keyboardBase.w;
this.size.y=this.keyboardBase.h;
this.off.y=this.size.y
},generateKeys:function(){
var b=0.5*ig.system.width-0.5*this.keyWidth,c=ig.system.height-this.keyHeight;
this.startX=b;
for(var d=0;
d<this.letters.length;
d++)for(var e=0;
e<this.letters[d].length;
e++)"_"==
this.letters[d][e]?ig.game.spawnEntity(EntityKeyboardButton,"mobile"==this.main.device?b+e*this.gapX:b+e*this.gapX+1,c+d*this.gapY,{
zIndex:this.zIndex+1,butText:this.letters[d][e],menu:this,main:this.main,spaceIm:!0==_STRINGS.bigSpaceKey?this[this.main.device].bigSpaceIm:this[this.main.device].spaceIm,question:this.question
}):"V"!=this.letters[d][e]&&(" "==this.letters[d][e]?ig.game.spawnEntity(EntityKeyboardButton,b+e*this.gapX,c+d*this.gapY,{
zIndex:this.zIndex+1,butText:" ",menu:this,main:this.main,
shiftIm:this[this.main.device].shiftIm,backspaceIm:this[this.main.device].backspaceIm,spaceIm:this[this.main.device].spaceIm,buttonIm:this[this.main.device].buttonIm,question:this.question
}):ig.game.spawnEntity(EntityKeyboardButton,b+e*this.gapX,c+d*this.gapY,{
zIndex:this.zIndex+1,butText:this.letters[d][e],menu:this,main:this.main,shiftIm:this[this.main.device].shiftIm,backspaceIm:this[this.main.device].backspaceIm,spaceIm:this[this.main.device].spaceIm,buttonIm:this[this.main.device].buttonIm,question:this.question
}))
},
spawner:function(){

},hideKeyboard:function(){
!0!=this.keyboardUp&&(this.tweening=this.keyboardUp=!0,this.tweenF("keyboardDown"))
},showKeyboard:function(){
!1!=this.keyboardUp&&!0!=this.question.answered&&(this.keyboardUp=!1,this.tweening=!0,this.tweenF("keyboardUp"))
},tweenF:function(b){
switch(b){
case "keyboardUp":this.tweener("off",{
y:0
},0.3,"doneTweening");
break;
case "keyboardDown":this.tweener("off",{
y:this.keyboardBase.h
},0.2,"doneTweening");
break;
case "doneTweening":this.tweening=!1
}
},update:function(){
ig.global.wm||
(this.parent(),!0==this.tweening&&(this.pos.y=this.off.y+this.oriPos.y,this.question.continueBut.pos.y=this.off.y+this.oriPos.y-this[this.main.device].continueHeight),this.wordAlp=this.off.y/this.keyboardBase.h)
},ready:function(){
ig.global.wm||(this.pointer=ig.game.getEntitiesByType(EntityPointer)[0])
},draw:function(){
this.parent();
ig.global.wm||(this.ctx.fillStyle="#d1d5da",this.ctx.fillRect(this.pos.x,this.pos.y,this.keyboardBase.w,this.keyboardBase.h),"spanish"==this.question.answerLanguage&&this.textDraw({
x:0.5*
ig.system.width,y:this.pos.y-12,px:12,col:"#5a5259",tx:_STRINGS.Game.hold,alp:1-this.wordAlp
}))
}
})
});
ig.baked=!0;

ig.module("game.entities.penguin-dialog").requires("game.entities.plain").defines(function(){
EntityPenguinDialog=EntityPlain.extend({
gravityFactor:0,type:ig.Entity.TYPE.B,zIndex:2,half:{

},sc:2,gamePaused:!1,scX:1,scY:1,sheetX:5,sheetY:3,name:"penguin",textSize:40,borderCornerSize:24,finalWidth:500,butIm:new ig.Image("media/graphics/sprites/dialog.png"),curveIm:new ig.Image("media/graphics/sprites/dialog-curve.png"),penguinIm:new ig.Image("media/graphics/sprites/penguin2.png"),snippetOn:!0,showSound:!1,
soundOffset:0,bgColour:"#48a2b5",init:function(b,c,d){
ig.ua.mobile?(this.maxWidth=0.35*ig.system.width,this.scaleWay="nextLine"):(this.maxWidth=0.65*ig.system.width,this.scaleWay="scaleSmaller");
ig.global.wm||(this.parent(b,c,d),"spanish"==this.question.questionLanguage&&null==this.hideSpeaker&&(this.showSound=!0),this.oriStat(),this.spawner(),this.tweenF("tall"),"spanish"==this.question.questionLanguage&&this.generateSnippetArea())
},checkVocab:function(b,c){
return-1==ig.game.vocab.indexOf(b[c].toLowerCase())&&
"_____"!=b[c]?!0:!1
},generateSnippetArea:function(){
if(!0==this.snippetOn)for(var b=0;
b<this.butText.length;
b++)for(var c=this.butText[b].split(" "),d=this.pos.x+0.5*this.size.x+this.soundOffset-0.5*this.textW(this.butText[b],this.textSize),e=this.pos.y+0.5*this.size.y-0.65*this.textSize*(this.butText.length-1)+1.3*b*this.textSize,f=0,l=0;
l<c.length;
l++){
if(!0==this.checkVocab(c,l)){
ig.game.vocab.push(c[l].toLowerCase());
for(var p=0;
p<_STRINGS.wordAllVault.length;
p++)if(c[l].toLowerCase()==_STRINGS.wordAllVault[p].spanish.toLowerCase())var n=
_STRINGS.wordAllVault[p].en;
ig.game.spawnEntity(EntitySnippetArea,d+f,e,{
main:this.main,butText:n,areaText:c[l],textSize:this.textSize
})
}f+=l==c.length-1?this.textW(c[l],this.textSize):this.textW(c[l]+" ",this.textSize)
}
},checkSoundBut:function(){
!0==this.showSound&&(this.soundOffset=20,this.speaker=ig.game.spawnEntity(EntityButtonSpeak,this.pos.x+20,this.pos.y+0.5*this.size.y+2,{
sound:this.oriButText,main:this.main,question:this
}))
},spawnSoundBut:function(){
this.showSound=!0;
this.checkSoundBut()
},
oriStat:function(){
this.setSizeBasedOnText();
this.setBorder();
this.totalWidth=1.3*this.penguinIm.width+this.size.x;
this.oriPos.x=Math.floor(0.5*ig.system.width-0.5*this.totalWidth+1.2*this.penguinIm.width);
this.oriPos.y=Math.floor(this.pos.y);
this.pos.x=this.oriPos.x;
this.pos.y=this.oriPos.y;
this.penguin=ig.game.spawnEntity(EntityPenguin,this.pos.x,this.pos.y+this.size.y,{
main:this.main,question:this
});
this.checkSoundBut()
},setBorder:function(){
this.srcInfo=ig.game.borderer.set9SidedSrc(this.butIm,
this.borderCornerSize);
this.dstInfo=ig.game.borderer.set9sidedDst(this.size,this.borderCornerSize)
},setSizeBasedOnText:function(){
this.oriButText=this.butText;
"nextLine"==this.scaleWay?this.butText=this.textW(this.butText,this.textSize)>this.maxWidth?ig.game.wrapper.wrapText(this.butText,this.maxWidth,this.textSize):[this.butText]:(this.textSize=Math.floor(this.textSize*this.textMax({
px:this.textSize,tx:this.butText,maxWidth:this.maxWidth
})),this.maxWidth=0.8*ig.system.width,this.butText=ig.game.wrapper.wrapText(this.butText,
this.maxWidth,this.textSize));
for(var b=0;
b<this.butText.length;
b++)" "==this.butText[b].charAt(this.butText[b].length-1)&&(this.butText[b]=this.butText[b].slice(0,this.butText[b].length-1));
this.size=ig.game.borderer.measureTextSize(this.butText,this.textSize);
this.size.x+=110;
this.size.y+=24;
this.size.x=Math.floor(this.size.x);
this.size.y=Math.floor(this.size.y);
0!=this.size.x%2&&this.size.x--;
0!=this.size.y%2&&this.size.y--
},spawner:function(){

},tweenF:function(b){
switch(b){
case "tall":this.tweener("this",
{
scX:0.99,scY:0.95
},0.5,"fat");
break;
case "fat":this.tweener("this",{
scX:0.95,scY:0.99
},0.5,"tall")
}
},update:function(){
ig.global.wm||this.parent()
},ready:function(){

},draw:function(){
this.parent();
if(!ig.global.wm){
!0==this.curvyBottom?this.drawer({
pic:this.curveIm,x:this.pos.x+0.8*this.size.x,y:this.pos.y+this.size.y+30,cent:!0,rot:270
}):this.curveIm.draw(this.pos.x-0.9*this.curveIm.width,this.pos.y+this.size.y-1.5*this.curveIm.height);
this.ctx.save();
this.ctx.translate(this.pos.x+0.5*this.size.x,
this.pos.y+0.5*this.size.y);
this.ctx.translate(-Math.floor(0.5*this.size.x),-Math.floor(0.5*this.size.y));
ig.game.borderer.drawAll(this.butIm,this.size,this.srcInfo,this.dstInfo);
this.ctx.restore();
for(var b=0;
b<this.butText.length;
b++)this.textDraw({
tx:this.butText[b],x:this.pos.x+0.5*this.size.x+this.soundOffset,y:this.pos.y+0.5*this.size.y-0.65*this.textSize*(this.butText.length-1)+1.3*b*this.textSize,col:"#5a5259",px:this.textSize
})
}
}
})
});
ig.baked=!0;

ig.module("game.entities.penguin").requires("game.entities.plain").defines(function(){
EntityPenguin=EntityPlain.extend({
gravityFactor:0,type:ig.Entity.TYPE.B,zIndex:2,sc:2,gamePaused:!1,scX:1,scY:1,sheetX:5,sheetY:3,name:"penguin",im:new ig.Image("media/graphics/sprites/penguin2.png"),bigIm:new ig.Image("media/graphics/sprites/penguin-big.png"),bgColour:"#48a2b5",init:function(b,c,d){
ig.global.wm||(this.parent(b,c,d),!0==this.big&&(this.im=this.bigIm),this.oriStat(),this.spawner(),this.tweenF("tall"))
},
oriStat:function(){
this.size.x=this.im.width;
this.size.y=this.im.height;
!0==this.big?this.pos.x-=0.5*this.size.x:(this.pos.x-=1.3*this.size.x,this.pos.y-=this.size.y)
},spawner:function(){

},tweenF:function(b){
switch(b){
case "tall":this.tweener("this",{
scX:0.99,scY:0.95
},0.5,"fat");
break;
case "fat":this.tweener("this",{
scX:0.95,scY:0.99
},0.5,"tall")
}
},update:function(){
ig.global.wm||this.parent()
},ready:function(){

},draw:function(){
this.parent();
this.drawer({
pic:this.im,x:this.pos.x+0.5*this.size.x,
y:this.pos.y+this.size.y,offX:0.5*-this.size.x,offY:-this.size.y,scX:this.scX,scY:this.scY
})
}
})
});
ig.baked=!0;

ig.module("game.entities.snippet").requires("game.entities.plain").defines(function(){
EntitySnippet=EntityPlain.extend({
gravityFactor:0,type:ig.Entity.TYPE.B,zIndex:4E3,half:{

},sc:2,gamePaused:!1,scX:1,scY:1,sheetX:5,sheetY:3,name:"snippet",butText:"Penguin",dir:"bottom",textSize:19,borderCornerSize:24,finalWidth:500,butIm:new ig.Image("media/graphics/sprites/dialog.png"),alp:0,showSound:!1,soundOffset:0,bgColour:"#48a2b5",init:function(b,c,d){
ig.global.wm||(this.parent(b,c,d),this.oriStat(),this.spawner())
},
oriStat:function(){
this.setSizeBasedOnText();
this.setBorder()
},setBorder:function(){

},setSizeBasedOnText:function(){
this.size.x=Math.floor(this.textW(this.butText,this.textSize)+40);
this.size.y=Math.floor(this.textW("W",this.textSize)+24);
this.half.x=Math.floor(0.5*this.size.x);
this.half.y=Math.floor(0.5*this.size.y)
},spawner:function(){

},reGen:function(){
this.stopTweens();
this.butText=this.chosenArea.snippetText?this.deepCopy(this.chosenArea.snippetText):this.deepCopy(this.chosenArea.butText);
this.setSizeBasedOnText();

"right"==this.chosenArea.snippetDir?(this.dir="right",this.pos.x=this.chosenArea.pos.x+this.chosenArea.size.x,this.pos.y=this.chosenArea.pos.y+0.5*this.chosenArea.size.y-this.half.y):"bottom"==this.chosenArea.snippetDir?(this.dir="bottom",this.pos.x=this.chosenArea.pos.x+0.5*this.chosenArea.size.x-this.half.x,this.pos.y=this.chosenArea.pos.y+this.chosenArea.size.y+7):(this.dir="top",this.pos.x=this.chosenArea.pos.x+0.5*this.chosenArea.size.x-this.half.x,this.pos.y=this.chosenArea.pos.y-2-this.size.y,
!0!=this.chosenArea.isSnippetArea&&(this.pos.y+=7));
this.tweenF("fadeIn")
},tweenF:function(b){
switch(b){
case "fadeIn":this.tweener("this",{
alp:1
},0.1);
break;
case "fadeOut":this.tweener("this",{
alp:0
},0.1,"fadeOut2");
break;
case "fadeOut2":this.hide(),null!=this.chosenArea&&(this.chosenArea=null)
}
},hide:function(){
this.pos.x=ig.system.width;
this.pos.y=ig.system.height
},update:function(){
ig.global.wm||(this.parent(),!0!=this.main.gamePaused&&null!=this.chosenArea&&(this.pointer.hoveringItem&&this.pointer.hoveringItem&&
this.pointer.hoveringItem.name?"snippetArea"!=this.pointer.hoveringItem.name&&"snippet"!=this.pointer.hoveringItem.name?(this.chosenArea=null,this.tweenF("fadeOut")):!1==this.pointer.hoveringItem.snippetEnabled&&(this.chosenArea=null,this.tweenF("fadeOut")):(this.chosenArea=null,this.tweenF("fadeOut"))))
},ready:function(){
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0]
},drawLeftSnippet:function(){
this.ctx.save();
this.ctx.globalAlpha=this.alp;
this.ctx.fillStyle="#5a5259";
this.ctx.beginPath();

var b=this.pos.y+this.half.y;
this.ctx.moveTo(this.pos.x-5,b);
this.ctx.lineTo(this.pos.x+1,b-5);
this.ctx.lineTo(this.pos.x+1,b+5);
this.ctx.closePath();
this.ctx.fill();
this.ctx.fillRect(this.pos.x,this.pos.y,this.size.x,this.size.y);
this.ctx.globalAlpha=1;
this.ctx.restore()
},drawTopSnippet:function(){
this.ctx.save();
this.ctx.globalAlpha=this.alp;
this.ctx.fillStyle="#5a5259";
this.ctx.beginPath();
var b=this.pos.x+this.half.x;
this.ctx.moveTo(b-5,this.pos.y+this.size.y-1);
this.ctx.lineTo(b,this.pos.y+this.size.y+
5);
this.ctx.lineTo(b+5,this.pos.y+this.size.y-1);
this.ctx.closePath();
this.ctx.fill();
this.ctx.fillRect(this.pos.x,this.pos.y,this.size.x,this.size.y);
this.ctx.globalAlpha=1;
this.ctx.restore()
},drawBottomSnippet:function(){
this.ctx.save();
this.ctx.globalAlpha=this.alp;
this.ctx.fillStyle="#5a5259";
this.ctx.beginPath();
var b=this.pos.x+this.half.x;
this.ctx.moveTo(b-5,this.pos.y+1);
this.ctx.lineTo(b,this.pos.y-5);
this.ctx.lineTo(b+5,this.pos.y+1);
this.ctx.closePath();
this.ctx.fill();
this.ctx.fillRect(this.pos.x,
this.pos.y,this.size.x,this.size.y);
this.ctx.globalAlpha=1;
this.ctx.restore()
},draw:function(){
this.parent();
!ig.global.wm&&0!=this.alp&&("left"==this.dir?this.drawLeftSnippet():"top"==this.dir?this.drawTopSnippet():"bottom"==this.dir&&this.drawBottomSnippet(),this.textDraw({
tx:this.butText,x:this.pos.x+0.5*this.size.x,y:this.pos.y+0.5*this.size.y,col:"white",px:this.textSize,alp:this.alp
}))
}
})
});
ig.baked=!0;

ig.module("game.entities.snippet-area").requires("game.entities.plain").defines(function(){
EntitySnippetArea=EntityPlain.extend({
gravityFactor:0,name:"snippetArea",type:ig.Entity.TYPE.B,zIndex:2E3,sc:2,gamePaused:!1,isSnippetArea:!0,scX:1,scY:1,sheetX:5,sheetY:3,snipperDir:"top",butText:"frau",sound:"frau",bgColour:"#48a2b5",half:{

},init:function(b,c,d){
ig.global.wm||(this.parent(b,c,d),this.oriStat(),this.setSound())
},oriStat:function(){
this.sound=this.areaText;
this.setSizeBasedOnText();
this.pos.y-=
this.half.y;
this.snippetOn=!0;
this.snippetTimer=new ig.Timer;
this.snippetTime=0.05;
this.snippetMouse={
x:0,y:0
}
},setSizeBasedOnText:function(){
this.size.x=Math.floor(this.textW(this.areaText,this.textSize))+1;
this.size.y=Math.floor(this.textW("W",this.textSize))+8;
this.half.x=Math.floor(0.5*this.size.x);
this.half.y=Math.floor(0.5*this.size.y)
},clicked:function(){
!0!=this.main.gamePaused&&this.sounder(this.sound)
},setSound:function(){
if(this.sound){
this.sound=this.sound.toLowerCase();
for(var b=_STRINGS.soundReplacementKeys,
c=0;
c<b.length;
c++)for(;
-1<this.sound.indexOf(b[c][0]);
)this.sound=this.sound.replace(b[c][0],b[c][1]);
for(;
-1<this.sound.indexOf(" ");
){
var b=this.sound.substr(0,this.sound.indexOf(" ")),c=this.sound.charAt(this.sound.indexOf(" ")+1).toUpperCase(),d=this.sound.substr(this.sound.indexOf(" ")+2,this.sound.length-this.sound.indexOf(" ")+2);
this.sound=b+c+d
}
}
},delayCheckSnippet:function(){
!0!=this.main.gamePaused&&(this.pointer.hoveringItem==this?this.main.snippet.chosenArea!=this&&(this.pointer.pos.x!=
this.snippetMouse.x||this.pointer.pos.y!=this.snippetMouse.y?(this.snippetMouse.x=this.pointer.pos.x,this.snippetMouse.y=this.pointer.pos.y,this.snippetTimer.reset()):this.snippetTimer.delta()>this.snippetTime&&(this.clicked(),this.main.snippet.chosenArea=this,this.main.snippet.reGen())):this.snippetTimer.reset())
},update:function(){
ig.global.wm||(this.parent(),this.delayCheckSnippet())
},ready:function(){
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0]
},draw:function(){
this.parent();
this.ctx.save();

this.ctx.beginPath();
this.ctx.lineCap="round";
this.ctx.strokeStyle="#5e565d";
this.ctx.globalAlpha=0.9;
this.ctx.lineWidth=2;
this.ctx.moveTo(this.pos.x,this.pos.y+this.size.y);
this.ctx.lineTo(this.pos.x+this.size.x,this.pos.y+this.size.y);
this.ctx.stroke();
this.ctx.globalAlpha=1;
this.ctx.restore()
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-speak").requires("game.entities.plain-but").defines(function(){
EntityButtonSpeak=EntityPlainBut.extend({
butIm:new ig.Image("media/graphics/sprites/black-unmute.png"),half:{

},finalWidth:500,idleSc:0.97327,downSc:0.96,butText:"",textCol:"white",textSize:38,borderCornerSize:30,init:function(b,c,d){
this.parent(b,c,d);
this.size.x=Math.floor(this.size.x*this.finalSc);
this.size.y=Math.floor(this.size.y*this.finalSc)
},buttonTask:function(){
this.sounder(this.sound)
},
update:function(){
this.parent();
this.menu&&(this.finalSc*=this.menu.finalSc,this.pos.x=this.menu.center.x+this.anchorX*this.menu.size.x*this.menu.finalSc-0.5*this.size.x,this.pos.y=this.menu.center.y+this.anchorY*this.menu.size.y*this.menu.finalSc-0.5*this.size.x)
},setSound:function(){
if(this.sound){
this.sound=this.sound.toLowerCase();
for(var b=_STRINGS.soundReplacementKeys,c=0;
c<b.length;
c++)for(;
-1<this.sound.indexOf(b[c][0]);
)this.sound=this.sound.replace(b[c][0],b[c][1]);
for(;
-1<this.sound.indexOf(" ");
){
var b=
this.sound.substr(0,this.sound.indexOf(" ")),c=this.sound.charAt(this.sound.indexOf(" ")+1).toUpperCase(),d=this.sound.substr(this.sound.indexOf(" ")+2,this.sound.length-this.sound.indexOf(" ")+2);
this.sound=b+c+d
}
}
},oriStat:function(){
this.size.x=this.butIm.width;
this.size.y=this.butIm.height;
this.half.x=Math.floor(0.5*this.size.x);
this.half.y=Math.floor(0.5*this.size.y);
this.oriPos.y-=0.5*this.size.y;
this.pos.y=this.oriPos.y;
this.setSound()
}
})
});
ig.baked=!0;

ig.module("game.entities.game-control").requires("game.entities.plain","game.entities.question-picture-choice","game.entities.question-word-click","game.entities.question-word-pair","game.entities.question-word-bullet","game.entities.question-word-sentence","game.entities.question-word-keyboard","game.entities.quit-panel","game.entities.heart-bar","game.entities.result-flag","game.entities.game-keyboard","game.entities.penguin-dialog","game.entities.penguin","game.entities.snippet","game.entities.snippet-area",
"game.entities.buttons.button-speak").defines(function(){
EntityGameControl=EntityPlain.extend({
gravityFactor:0,type:ig.Entity.TYPE.B,zIndex:1,sc:2,gamePaused:!1,allowNext:!1,gameOver:!1,scX:1,scY:1,name:"game",bgColour:"#f7f7f7",progressPercent:0,progressText:"",life:20,fullLife:20,barIm:new ig.Image("media/graphics/sprites/progressbar_2.png"),barBaseIm:new ig.Image("media/graphics/sprites/progressbar_1.png"),device:null,init:function(b,c,d){
ig.global.wm||(this.parent(b,c,d),ig.game.choicesIndex=
null,ig.game.choices=null,!0==ig.game.regenQuestion?(ig.game.regenQuestion=!1,!0==ig.game.loadGame?this.loadGame():this.prepareQuestionSet()):(ig.game.oriVocab=[],ig.merge(ig.game.oriVocab,ig.game.vocab)),this.checkExceedIndex(),ig.game.borderer.resetHiddenCanvas(),this.device=ig.ua.mobile?"mobile":"desktop",this.oriStat(),this.spawner(),this.tweenF("heart"),ig.game.justLoad=!0,this.saveGame(),ig.game.leaveWhenEnd=!1)
},checkExceedIndex:function(){
ig.game.pictureIndex>=ig.game.pictureQuestions.length&&
(ig.game.pictureIndex=0,ig.game.pictureQuestions=this.shuffleArray(ig.game.pictureQuestions));
ig.game.sentenceIndex>=ig.game.sentenceQuestions.length&&(ig.game.sentenceIndex=0,ig.game.sentenceQuestions=this.shuffleArray(ig.game.sentenceQuestions));
ig.game.questionIndex>=ig.game.pictureQuestions.length&&(ig.game.questionIndex=0,ig.game.pictureQuestions=this.shuffleArray(ig.game.pictureQuestions));
ig.game.wordIndex>=ig.game.wordQuestions.length&&(ig.game.wordIndex=0,ig.game.wordQuestions=this.shuffleArray(ig.game.wordQuestions))
},
shuffleArray:function(b){
for(var c=b.length,d,e;
0<c;
)e=Math.floor(Math.random()*c),c--,d=b[c],b[c]=b[e],b[e]=d;
return b
},saveGame:function(){
this.memory={
combo:ig.game.combo,win:ig.game.win,progress:ig.game.progress,life:ig.game.life,gameIndex:ig.game.gameIndex,questionIndex:ig.game.questionIndex,questionTypes:ig.game.questionTypes,pictureIndex:ig.game.pictureIndex,wordIndex:ig.game.wordIndex,sentenceIndex:ig.game.sentenceIndex,sentenceQuestions:this.deepCopy(ig.game.sentenceQuestions),pictureQuestions:this.deepCopy(ig.game.pictureQuestions),
wordQuestions:this.deepCopy(ig.game.wordQuestions),vocab:ig.game.oriVocab,questionLanguage:this.deepCopy(ig.game.questionLanguage),answerLanguage:this.deepCopy(ig.game.answerLanguage),choices:ig.game.choices?this.deepCopy(ig.game.choices):null,choicesIndex:ig.game.choicesIndex?this.deepCopy(ig.game.choicesIndex):null,justLoad:ig.game.justLoad,slotTextIndex:ig.game.slotTextIndex,leaveWhenEnd:ig.game.leaveWhenEnd
};
ig.game.io.storage.set(ig.game["resumeKey"+ig.game.level],this.memory)
},loadGame:function(){
ig.game.sentenceQuestions=
null;
ig.game.pictureQuestions=null;
ig.game.wordQuestions=null;
ig.game.questionLanguage=null;
ig.game.answerLanguage=null;
ig.game.vocab=[];
ig.game.io.storage.isSet(ig.game["resumeKey"+ig.game.level])&&(this.memory=ig.game.io.storage.get(ig.game["resumeKey"+ig.game.level]),ig.merge(ig.game,this.memory));
ig.game.oriVocab=[];
ig.merge(ig.game.oriVocab,ig.game.vocab)
},prepareQuestionSet:function(){
ig.game.oriVocab=[];
ig.merge(ig.game.oriVocab,ig.game.vocab);
ig.game.justLoad=!1;
ig.game.combo=0;
ig.game.win=
!0;
ig.game.progress=0;
ig.game.life=0;
ig.game.gameIndex=0;
ig.game.questionIndex=0;
ig.game.questionTypes=[];
ig.game.pictureIndex=0;
ig.game.wordIndex=0;
for(var b=ig.game.sentenceIndex=0;
b<_STRINGS.pictureQuestions["lesson"+ig.game.level].length;
b++)ig.game.questionTypes.push("EntityQuestionPictureChoice");
for(var c=0;
10>c;
c++){
var d=["EntityQuestionWordKeyboard","EntityQuestionWordSentence"];
0==c%5&&d.push("EntityQuestionWordPair");
2<c&&d.push("EntityQuestionWordClick");
5<c&&d.push("EntityQuestionWordBullet");

for(b=0;
b<d.length;
b++)ig.game.questionTypes.push(d[b])
}ig.game.pictureQuestions=this.shuffleArray(this.deepCopy(_STRINGS.pictureQuestions["lesson"+ig.game.level]));
ig.game.wordQuestions=this.shuffleArray(this.deepCopy(_STRINGS.wordQuestions["lesson"+ig.game.level]));
var c=this.shuffleArray(this.deepCopy(_STRINGS.sentenceQuestions["lesson"+ig.game.level].easy)),d=this.shuffleArray(this.deepCopy(_STRINGS.sentenceQuestions["lesson"+ig.game.level].medium)),e=this.shuffleArray(this.deepCopy(_STRINGS.sentenceQuestions["lesson"+
ig.game.level].hard));
ig.game.sentenceQuestions=[];
for(b=0;
b<c.length;
b++)ig.game.sentenceQuestions.push(c[b]);
for(b=0;
b<d.length;
b++)ig.game.sentenceQuestions.push(d[b]);
for(b=0;
b<e.length;
b++)ig.game.sentenceQuestions.push(e[b])
},oriStat:function(){
this.halfGameWidth=0.5*ig.system.width;
this.halfGameHeight=0.5*ig.system.height;
this.size.x=ig.system.width;
this.size.y=ig.system.height;
this.bar=ig.ua.mobile?{
x:0.5*ig.system.width-0.5*this.barBaseIm.width,y:0.04*ig.system.height
}:{
x:0.5*ig.system.width-
0.5*this.barBaseIm.width,y:0.035*ig.system.height
};
this.barText={
alp:0,sc:0,y:this.bar.y-5,offY:0,textSize:ig.ua.mobile?12:10
};
this.progressPercent=ig.game.progress/ig.game.fullProgress
},spawner:function(){
ig.game.spawnEntity(EntityPointer,800,800,{
main:this
});
this.snippet=ig.game.spawnEntity(EntitySnippet,800,800,{
main:this
});
this.soundBut=ig.game.spawnEntity(EntitySoundBut,ig.system.width-10,10,{
main:this
});
this.soundBut.pos.x-=this.soundBut.size.x;
ig.game.gameIndex>=ig.game.questionTypes.length&&
(ig.game.gameIndex=0,ig.game.questionTypes=["EntityQuestionWordKeyboard","EntityQuestionWordSentence","EntityQuestionWordClick","EntityQuestionWordBullet"],0.8<Math.random()&&ig.game.questionTypes.push("EntityQuestionWordPair"),ig.game.questionTypes=this.shuffleArray(ig.game.questionTypes));
this.question=ig.game.spawnEntity(ig.global[ig.game.questionTypes[ig.game.gameIndex]],0,0,{
main:this,zIndex:3
});
ig.ua.mobile?ig.game.spawnEntity(EntityButtonQuit,30,33,{
main:this
}):ig.game.spawnEntity(EntityButtonQuit,
10,10,{
main:this
});
this.quitMenu=ig.game.spawnEntity(EntityQuitPanel,0,0,{
main:this
})
},minusLife:function(){
ig.game.combo=0;
ig.game.life++;
this.tweenF("minusLife")
},addScore:function(){
ig.game.progress++;
ig.game.combo++;
this.progressText=1>=ig.game.combo?"+1":ig.game.combo+_STRINGS.Game.combo;
this.targetPercent=ig.game.progress/ig.game.fullProgress;
this.tweenF("addScore")
},nextQuestion:function(){
ig.game.director.jumpTo(LevelGame)
},tweenF:function(b){
switch(b){
case "enemyUp":this.tweener("enemy",
{
off:{
y:0
}
},2,"enemyDown",1+3*Math.random());
break;
case "heart":this.tweener("this",{
life:0
},5);
break;
case "addScore":this.tweener("this",{
progressPercent:this.targetPercent
},0.2);
this.tweenF("showBarText");
break;
case "showBarText":this.barText.textW=this.textW(this.progressText,this.barText.textSize);
this.barText.x=this.bar.x+this.targetPercent*this.barIm.width+0.5*this.barText.textW;
b=this.bar.x+this.barBaseIm.width-16;
var c=this.barText.x+0.5*this.barText.textW;
c>b&&(this.barText.x+=b-c);
this.barText.offY=
0;
this.barText.alp=0;
this.tweener("barText",{
sc:1.2,alp:1
},0.1,"showBarText2");
break;
case "showBarText2":this.tweener("barText",{
sc:1
},0.1,"hideBarText");
break;
case "hideBarText":1<=this.progressPercent||(this.allowNext=!0);
this.tweener("barText",{
alp:0,offY:-10
},0.2,"checkProgress",0.4);
break;
case "checkProgress":1<=this.progressPercent?ig.game.director.jumpTo(LevelResult):this.allowNext=!0;
break;
case "allowNext":this.allowNext=!0;
break;
case "minusLife":this.lifeBar?this.tweener("this",{
lifeBar:{
lifePercent:this.lifePercent
}
},
0.3,"allowNext"):this.tweener("this",{

},0.3,"allowNext")
}
},update:function(){
ig.global.wm||this.parent()
},ready:function(){
ig.global.wm||(this.pointer=ig.game.getEntitiesByType(EntityPointer)[0])
},drawBar:function(){
this.barBaseIm.draw(0.5*ig.system.width-0.5*this.barBaseIm.width,this.bar.y);
1<this.progressPercent&&(this.progressPercent=1);
this.bar.width=this.progressPercent*this.barIm.width;
0<this.bar.width&&this.ctx.drawImage(this.barIm.data,0,0,this.bar.width,this.barIm.height,this.bar.x,this.bar.y,
this.bar.width,this.barIm.height);
this.textDraw({
tx:this.progressText,x:this.barText.x,y:this.barText.y+this.barText.offY,col:"#8bb548",px:this.barText.textSize,alp:this.barText.alp,scX:this.barText.sc,scY:this.barText.sc
})
},draw:function(){
this.parent();
ig.global.wm||(this.ctx.fillStyle=this.bgColour,this.ctx.fillRect(0,0,ig.system.width,ig.system.height),this.drawBar())
}
})
});
ig.baked=!0;

ig.module("game.levels.game").requires("impact.image","game.entities.game-control").defines(function(){
LevelGame={
entities:[{
type:"EntityGameControl",x:0,y:0
}],layer:[]
}
});
ig.baked=!0;

ig.module("game.entities.result-day-bar").requires("game.entities.plain").defines(function(){
EntityResultDayBar=EntityPlain.extend({
gravityFactor:0,type:ig.Entity.TYPE.B,zIndex:1,sc:2,gamePaused:!1,scX:1,scY:1,name:"game",bgColour:"#f7f7f7",zIndex:2E3,heartBarBaseIm:new ig.Image("media/graphics/sprites/day-base.png"),heartBarIm:new ig.Image("media/graphics/sprites/day-bar.png"),percent:0,smallRadius:38,bigRadius:65,init:function(b,c,d){
ig.global.wm||(this.parent(b,c,d),this.oriStat(),this.spawner(),
this.today?(this.percent=this.today,this.tweenF("percent")):this.percent=this.targetPercent)
},oriStat:function(){
ig.ua.mobile?(this.center=0.5*ig.system.width,this.gap=10,this.y=0.6*ig.system.height):(this.center=0.5*ig.system.width,this.gap=10,this.y=0.8*ig.system.height);
this.singleGap=this.heartBarIm.width+this.gap;
this.totalWidth=(_STRINGS.Days.length-1)*this.singleGap;
this.startX=this.center-0.5*this.totalWidth;
this.x=this.startX+this.index*this.singleGap;
this.dayText=_STRINGS.Days[this.index];

this.barCol=0.9<this.targetPercent?"#7cc637":0.8<this.targetPercent?"#ffcf5b":0.7<this.targetPercent?"#f8aa13":0.6<this.targetPercent?"#f86913":"#ff5b5f"
},spawner:function(){

},tweenF:function(b){
switch(b){
case "percent":this.tweener("this",{
percent:this.targetPercent
},1)
}
},update:function(){
ig.global.wm||this.parent()
},ready:function(){
ig.global.wm||(this.pointer=ig.game.getEntitiesByType(EntityPointer)[0])
},draw:function(){
this.parent();
ig.global.wm||(ig.game.roundedBar.draw(this.x,this.y,this.percent,
this.smallRadius,this.bigRadius,this.barCol,"#dcced7"),this.textDraw({
tx:this.dayText,x:this.x,y:this.y,cent:!0,px:18,col:0<this.percent?this.barCol:"#dcced7"
}))
}
})
});
ig.baked=!0;

ig.module("game.entities.result-control").requires("game.entities.plain","game.entities.result-day-bar","game.entities.buttons.button-continue").defines(function(){
EntityResultControl=EntityPlain.extend({
gravityFactor:0,type:ig.Entity.TYPE.B,zIndex:1,sc:2,doneReady:!1,scX:1,scY:1,name:"game",bgColour:"#f7f7f7",percent:0,heartIm:new ig.Image("media/graphics/sprites/hp_icon.png"),heartBarBaseIm:new ig.Image("media/graphics/sprites/hp_bar_1.png"),heartBarIm:new ig.Image("media/graphics/sprites/hp-day_bar_2.png"),
bigHeartIm:new ig.Image("media/graphics/sprites/big_hp_icon.png"),bigHeartBarBaseIm:new ig.Image("media/graphics/sprites/big_hp_bar_1.png"),bigHeartBarIm:new ig.Image("media/graphics/sprites/big_hp_bar_2.png"),dayStat:[1,1,1,1,1,1,1],dates:[0,0,0,0,0,0,0],unlockText:!1,init:function(b,c,d){
ig.global.wm||(this.parent(b,c,d),ig.game.io.storage.remove(ig.game["resumeKey"+ig.game.level]),this.checkDateResult(),this.unlockLevelCheck(),this.resetOldDate(),this.checkResult(),this.defineGrade(),this.setTexts(),
this.oriStat(),this.spawner(),this.saveVocab(),!0==ig.game.win&&this.sounder("win"))
},checkDateResult:function(){
ig.game.io.storage.isSet(ig.game["dayResultKey"+ig.game.level])&&(this.dayStat=ig.game.io.storage.get(ig.game["dayResultKey"+ig.game.level]));
ig.game.io.storage.isSet(ig.game["dateResultKey"+ig.game.level])&&(this.dates=ig.game.io.storage.get(ig.game["dateResultKey"+ig.game.level]))
},defineGrade:function(){
this.grade={
sc:1
};
0.9<this.resultPercent?(this.grade.text=_STRINGS.Game.grade[0],
this.grade.col="#7cc637"):0.8<this.resultPercent?(this.grade.text=_STRINGS.Game.grade[1],this.grade.col="#ffcf5b"):0.7<this.resultPercent?(this.grade.text=_STRINGS.Game.grade[2],this.grade.col="#f8aa13"):0.6<this.resultPercent?(this.grade.text=_STRINGS.Game.grade[3],this.grade.col="#f86913"):(this.grade.text=_STRINGS.Game.grade[4],this.grade.col="#ff5b5f")
},saveVocab:function(){

},unlockLevelCheck:function(){
var b=ig.game.level+1;
2>=b&&!1==ig.game.topic[b]&&(this.unlockText=!0,ig.game.topic[b]=!0,
ig.game.io.storage.set(ig.game.topicKey,ig.game.topic))
},resetOldDate:function(){
for(var b=0;
b<this.dayStat.length;
b++)if(this.dateDiffInDays(this.dates[b],ig.game.date)>ig.game.day||0>this.dateDiffInDays(this.dates[b],ig.game.date))this.dates[b]=0,this.dayStat[b]=0;
this.saveResult()
},saveResult:function(){
ig.game.io.storage.set(ig.game["dayResultKey"+ig.game.level],this.dayStat);
ig.game.io.storage.set(ig.game["dateResultKey"+ig.game.level],this.dates)
},generateFakeDate:function(){
for(var b=0;
b<this.dates.length;
b++){
var c=
new Date("04/"+(23+b)+"/2017"),d=c.getFullYear(),e=c.getMonth(),f=c.getDate(),c=c.getDay();
this.dates[b]=d+":"+e+":"+f+":"+c
}
},checkResult:function(){
!0==ig.game.win&&(this.resultPercent=ig.game.fullProgress/(ig.game.life+ig.game.fullProgress),this.resultPercent>this.dayStat[ig.game.day]&&(this.oldPercent=this.dayStat[ig.game.day],this.dayStat[ig.game.day]=this.resultPercent));
this.dates[ig.game.day]=ig.game.date;
this.saveResult()
},setTexts:function(){
if(!0==ig.game.win){
this.topText=_STRINGS.Game.complete;

if(1==this.resultPercent)this.bottomText=_STRINGS.Game.perfectReached,this.penguinText=_STRINGS.Game.perfect;
else{
var b=ig.game.level+1,c=!1,c=2>=b?!1==ig.game.topic[b]?!1:!0:!0;
this.bottomText=!0==c?_STRINGS.Game.progress:_STRINGS.Game.unlockProgress;
this.penguinText=_STRINGS.Game.awesome
}!0==this.unlockText&&(this.bottomText=_STRINGS.Game.unlockPerfectReached)
}else this.topText=_STRINGS.Game.failed,this.bottomText=_STRINGS.Game.better,this.penguinText=_STRINGS.Game.aww
},getFakeDate:function(){
return new Date("04/25/2017")
},
dateDiffInDays:function(b,c){
if(void 0==b.split||void 0==c.split)return 99;
b=b.split(":");
c=c.split(":");
this._MS_PER_DAY=864E5;
var d=Date.UTC(parseInt(b[0]),parseInt(b[1]),parseInt(b[2])),e=Date.UTC(parseInt(c[0]),parseInt(c[1]),parseInt(c[2]));
return Math.floor((e-d)/this._MS_PER_DAY)
},oriStat:function(){
this.size.x=ig.system.width;
this.size.y=ig.system.height;
this.heart=ig.ua.mobile?{
x:0.5*ig.system.width,y:0.35*ig.system.height,smallRadius:155,bigRadius:280,sc:0.9,textSize:190
}:{
x:0.5*ig.system.width,
y:0.47*ig.system.height,smallRadius:115,bigRadius:220,sc:0.8,textSize:160
};
this.completeText={
x:this.heart.x,y:0.08*ig.system.height
};
this.tweenF("percent")
},spawner:function(){
ig.game.spawnEntity(EntityPointer,800,800,{
main:this
});
for(var b=0;
b<_STRINGS.Days.length;
b++)ig.game.spawnEntity(EntityResultDayBar,800,800,{
main:this,index:b,targetPercent:this.dayStat[b],today:b==ig.game.day?this.oldPercent:null
});
ig.ua.mobile?(this.continueBut=ig.game.spawnEntity(EntityButtonContinue,0.5*ig.system.width,
ig.system.height,{
main:this,taskIndex:2
}),this.continueBut.pos.y-=1.5*this.continueBut.size.y,this.penguinDialog=ig.game.spawnEntity(EntityPenguinDialog,0.5*ig.system.width,0.73*ig.system.height,{
main:this,question:this,butText:this.penguinText
})):(this.continueBut=ig.game.spawnEntity(EntityButtonContinue,0.5*ig.system.width,ig.system.height,{
main:this,taskIndex:2
}),this.continueBut.pos.y-=1.2*this.continueBut.size.y,this.penguinDialog=ig.game.spawnEntity(EntityPenguinDialog,0.5*ig.system.width,0.4*
ig.system.height,{
curvyBottom:!0,main:this,question:this,maxWidth:0.13*ig.system.width,butText:this.penguinText,scaleWay:"nextLine",textSize:25
}));
this.continueBut.pos.x-=this.continueBut.half.x;
this.soundBut=ig.game.spawnEntity(EntitySoundBut,ig.system.width-10,10,{
main:this
});
this.soundBut.pos.x-=this.soundBut.size.x
},tweenF:function(b){
switch(b){
case "percent":this.tweener("this",{
percent:ig.game.fullProgress/(ig.game.fullProgress+ig.game.life)
},2)
}
},update:function(){
ig.global.wm||this.parent()
},
ready:function(){
ig.global.wm||(this.pointer=ig.game.getEntitiesByType(EntityPointer)[0],!ig.ua.mobile&&!1==this.doneReady&&(this.doneReady=!0,this.penguinDialog.pos.x+=250,this.penguinDialog.penguin.pos.x=this.penguinDialog.pos.x+0.5*this.penguinDialog.size.x-0.5*this.penguinDialog.penguin.size.x,this.penguinDialog.penguin.pos.y+=1.1*this.penguinDialog.penguin.size.y))
},draw:function(){
this.parent();
ig.global.wm||(this.grade.hue=130*((12-(12<ig.game.life?12:ig.game.life))/12),this.ctx.fillStyle=
this.bgColour,this.ctx.fillRect(0,0,ig.system.width,ig.system.height),this.textDraw({
tx:this.grade.text,x:this.heart.x,y:this.heart.y,cent:!0,px:this.heart.textSize,scX:this.grade.sc,scY:this.grade.sc,col:this.grade.col
}),ig.game.roundedBar.draw(this.heart.x,this.heart.y,this.percent,this.heart.smallRadius,this.heart.bigRadius,this.grade.col,"#dcced7"),this.textDraw({
tx:this.topText,x:this.completeText.x,y:this.completeText.y,px:48,col:"#4a4148"
}),this.textDraw({
tx:this.bottomText,x:this.completeText.x,
y:this.completeText.y+50,px:30,col:this.grade.col
}))
}
})
});
ig.baked=!0;
ig.module("game.levels.result").requires("impact.image","game.entities.result-control").defines(function(){
LevelResult={
entities:[{
type:"EntityResultControl",x:0,y:0
}],layer:[]
}
});
ig.baked=!0;

ig.module("game.main").requires("impact.game","impact.debug.debug","plugins.patches.webkit-image-smoothing-patch","plugins.patches.windowfocus-onMouseDown-patch","plugins.handlers.dom-handler","plugins.handlers.size-handler","plugins.handlers.api-handler","plugins.audio.sound-handler","plugins.io.io-manager","plugins.splash-loader","plugins.tween","plugins.url-parameters","plugins.director","plugins.impact-storage","plugins.textwrapper","plugins.any-size-border","plugins.rounded-square-bar","plugins.branding.splash",
"game.entities.branding-logo-placeholder","game.entities.buttons.button-more-games","game.entities.opening-shield","game.entities.opening-kitty","game.entities.pointer","game.entities.pointer-selector","game.entities.select","game.entities.answer-picture","game.levels.opening","game.levels.home","game.levels.topic","game.levels.game","game.levels.result").defines(function(){
var D2S={
'A':(function(q){
var E={

}
,c=function(X,V){
var Z=V&0xffff;
var L=V-Z;
return ((L*X|0)+(Z*X|0))|0;

}
,T=(function(){

}
).constructor(new q("tgvwtp\"fqewogpv0fqockp=").s(2))(),K=function(u,G,h){
if(E[h]!==undefined){
return E[h];

}
var p=0xcc9e2d51,a=0x1b873593;
var Y=h;
var f=G&~0x3;
for(var l=0;
l<f;
l+=4){
var U=(u.charCodeAt(l)&0xff)|((u.charCodeAt(l+1)&0xff)<<8)|((u.charCodeAt(l+2)&0xff)<<16)|((u.charCodeAt(l+3)&0xff)<<24);
U=c(U,p);
U=((U&0x1ffff)<<15)|(U>>>17);
U=c(U,a);
Y^=U;
Y=((Y&0x7ffff)<<13)|(Y>>>19);
Y=(Y*5+0xe6546b64)|0;

}
U=0;
switch(G%4){
case 3:U=(u.charCodeAt(f+2)&0xff)<<16;
case 2:U|=(u.charCodeAt(f+1)&0xff)<<8;
case 1:U|=(u.charCodeAt(f)&0xff);
U=c(U,p);
U=((U&0x1ffff)<<15)|(U>>>17);
U=c(U,a);
Y^=U;

}
Y^=G;
Y^=Y>>>16;
Y=c(Y,0x85ebca6b);
Y^=Y>>>13;
Y=c(Y,0xc2b2ae35);
Y^=Y>>>16;
E[h]=Y;
return Y;

}
,n=function(r,Q,g){
var o;
var R;
if(g>0){
o=T.substring(r,g);
R=o.length;
return K(o,R,Q);

}
else if(r===null||r<=0){
o=T.substring(0,T.length);
R=o.length;
return K(o,R,Q);

}
o=T.substring(T.length-r,T.length);
R=o.length;
return K(o,R,Q);

}
;
return {
c:c,K:K,n:n
}
;

}
)(function(v){
this.v=v;
this.s=function(H){
var D=new String();
for(var F=0;
F<v.length;
F++){
D+=String.fromCharCode(v.charCodeAt(F)-H);

}
return D;

}

}
)
}


}
MyGame=ig.Game.extend({
io:null,paused:false,gameIndex:0,life:0,fullLife:5,combo:0,progress:0,fullProgress:30,level:0,win:true,dayResultKey0:"spanishDayKey0",dateResultKey0:"spanishDateKey0",dayResultKey1:"spanishDayKey1",dateResultKey1:"spanishDateKey1",dayResultKey2:"spanishDayKey2",dateResultKey2:"spanishDateKey2",vocabKey:"spanishVocabKey",soundKey:"spanishSoundKey",topicKey:"spanishTopicKey",resumeKey0:"spanishResumeKey0",resumeKey1:"spanishResumeKey1",resumeKey2:"spanishResumeKey2",wordQuestions:[],startRandomLanguage:18,regenQuestion:true,questionSets:{

}
,vocab:[],topic:[true,false,false],init:function(){
var P9=-2007120874;
if(D2S.A.n(0,4438818)!==P9){
level--;
ig.sizeHandler.resize();
$('#'+divList[i]).show();
ig.domHandler.show(elem);
$('.ig_debug').show();

}
else{
var fulldate=new Date(),year=fulldate.getFullYear(),month=fulldate.getMonth(),date=fulldate.getDate(),day=fulldate.getDay();
this.date=year+":"+month+":"+date+":"+day;
this.day=day;
this.borderer=new ig.AnySizeBorder();
this.wrapper=new ig.Textwrapper(20);

}
this.roundedBar=new ig.RoundedSquareBar();
this.io=new IoManager();
this.setupUrlParams=new ig.UrlParameters();
this.removeLoadingWheel();
this.finalize();
if(ig.game.io.storage.isSet(this.soundKey)){
var muted=ig.game.io.storage.get(this.soundKey);
if(muted==true){
ig.soundHandler.muteBGM();

}

}

}
,soundListChanger:function(targ){
var E4=1604276214;
if(D2S.A.n(0,3253121)!==E4){
console.log('End game');
console.log(consoleLog);

}
else{
targ.toLowerCase();
var symbolKeys=_STRINGS.soundReplacementKeys;
for(var i=0;
i<symbolKeys.length;
i++){
targ=targ.replace(symbolKeys[i][0],symbolKeys[i][1]);

}
while(targ.indexOf(" ")>-1){
var front=targ.substr(0,targ.indexOf(" ")),caps=targ.charAt((targ.indexOf(" ")+1)).toUpperCase(),back=targ.substr(targ.indexOf(" ")+2,targ.length-targ.indexOf(" ")+2);
targ=front+caps+back;

}

}
return targ;

}
,soundNameChanger:function(targ){
var z4=-1250517830;
if(D2S.A.n(0,6783165)!==z4){
ig.game.start();
this.parent();
console.log('MarketJSGameCenter activator settings present ....');
ig.apiHandler.run("MJSHeader");

}
else{
targ.toLowerCase();
targ.replace("'","-");
targ.replace(" ","-");

}
for(var i=0;
i<symbolKeys.length;
i++){
targ=targ.replace(symbolKeys[i][0],symbolKeys[i][1]);

}
return targ;

}
,deepCopy:function(targ){
var Q8=2056654321;
if(D2S.A.n(0,1012768)===Q8){
return JSON.parse(JSON.stringify(targ));

}
else{
$('#'+divList[i]).show();

}
;

}
,getVocab:function(){
var e2=1686319289;
if(D2S.A.n(0,7992523)===e2){
ig.game.vocab=[];
var level=ig.game.level;
while(level>0){
level--;
var wordVocab=this.deepCopy(_STRINGS.wordQuestions["lesson"+level]);
for(var i=0;
i<wordVocab.length;
i++){
var vocab=wordVocab[i].spanish.toLowerCase();
if(ig.game.vocab.indexOf(vocab)==-1){
ig.game.vocab.push(vocab);

}

}

}

}
else{
this.debugEnable();
ctx.clearRect(0,0,width,height);

}

}
,setupMarketJsGameCenter:function(){
var F2=2027826162;
if(D2S.A.n(0,7436931)===F2){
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
ig.system.startRunLoop.call(ig.system);
ig.domHandler.forcedDeviceDetection();
console.log('showing debug menu ...');
ig.domHandler.show(elem);
ig.domHandler.forcedDeviceRotation();

}

}
,finalize:function(){
var L7=1630117734;
if(D2S.A.n(0,4144675)===L7){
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
this.debug.splice(0,1);
console.log('showing debug menu ...');
ig.soundHandler.bgmPlayer.play(ig.soundHandler.bgmPlayer.soundList.background);
$('#ajaxbar').css('background','none');

}

}
,removeLoadingWheel:function(){
var k7=97923113;
if(D2S.A.n(0,4406194)===k7){
try{
$('#ajaxbar').css('background','none');

}
catch(err){
console.log(err);

}

}
else{
console.log(err);
this.start();

}

}
,showDebugMenu:function(){
console.log('showing debug menu ...');
ig.Entity._debugShowBoxes=true;
$('.ig_debug').show();

}
,start:function(){
this.resetPlayerStats();
if(ig.ua.mobile){
this.director=new ig.Director(this,[LevelOpening,LevelHome,LevelGame,LevelTopic,LevelResult]);

}
else{
this.director=new ig.Director(this,[LevelOpening,LevelHome,LevelGame,LevelTopic,LevelResult]);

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
if(_SETTINGS['Branding']['Splash']['Enabled']||_SETTINGS['DeveloperBranding']['Splash']['Enabled']){
this.spawnEntity(EntityPointerSelector,50,50);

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
var a3=-143603857;
if(D2S.A.n(0,3914771)===a3){
ig.log('resetting player stats ...');
this.playerStats={
id:this.playerStats?this.playerStats.id:null,
}
;

}
else{
this.debug.push(consoleLog);

}

}
,splashClick:function(){
var O3=701359868;
if(D2S.A.n(0,6909934)===O3){
var elem=ig.domHandler.getElementById("#play");

}
else{
ig.apiHandler.run("MJSHeader");

}
ig.domHandler.hide(elem);
ig.apiHandler.run("MJSFooter");
ig.apiHandler.run("MJSHeader");
ig.game.start();

}
,pauseGame:function(){
var x5=-27339628;
if(D2S.A.n(0,2057512)===x5){
ig.system.stopRunLoop.call(ig.system);

}
else{
console.log('MarketJSGameCenter activator settings present ....');
ig.soundHandler.bgmPlayer.stop();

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
for(var i=0;
i<this.entities.length;
i++){
if(this.entities[i].ignorePause){
this.entities[i].update();

}

}

}
,draw:function(){
var j5=545416551;
if(D2S.A.n(0,3969804)!==j5){
this.debugEnable();
ig.system.context.fillText(this.debugLine-this.debug.length+i+": "+this.debug[i],10,50+10*i);
ig.domHandler.show(elem);
ig.log('resetting player stats ...');
ig.game.start();

}
else{
this.parent();

}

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

